'use strict';
const pref=(k,d)=>{try{return localStorage.getItem('kms.'+k)||d}catch{return d}},
remember=(k,v)=>{try{localStorage.setItem('kms.'+k,v)}catch{}};
const night=matchMedia('(prefers-color-scheme:dark)')
function skin(){document.documentElement.classList.toggle('night',appearance.value==='dark'||appearance.value==='system'&&night.matches)}
appearance.value=pref('appearance','system');appearance.onchange=()=>{remember('appearance',appearance.value);skin()};night.onchange=skin;skin()
ratio.value=pref('ratio','1:1');ratio.addEventListener('change',()=>remember('ratio',ratio.value))
const dbReady=new Promise((ok,fail)=>{
 const req=indexedDB.open('KarnatakaMapStudio',1)
 req.onupgradeneeded=()=>req.result.createObjectStore('designs',{keyPath:'id'})
 req.onsuccess=()=>ok(req.result);req.onerror=()=>fail(req.error)
})
async function db(method,arg){
 const conn=await dbReady
 return new Promise((ok,fail)=>{
 const tx=conn.transaction('designs',method==='getAll'?'readonly':'readwrite')
 const req=tx.objectStore('designs')[method](arg)
 tx.oncomplete=()=>ok(req.result);tx.onabort=()=>fail(tx.error)
 })
}
const fieldsSaved=[...document.querySelectorAll('main input[id], main select[id]')].filter(el=>!el.closest('#list,#noteTools')&&!['file','search'].includes(el.type))
function controls(){return Object.fromEntries(fieldsSaved.map(el=>[el.id,el.type==='checkbox'?el.checked:el.value]))}
function putControls(obj){for(const el of fieldsSaved)if(el.id in obj)el[el.type==='checkbox'?'checked':'value']=obj[el.id]}
const factory=controls()
let project=null,historyStack=[],cursor=-1,restoreBusy=false,lastEdit=0,saveTimer,latestWrite=0,queue=Promise.resolve()
function capture(){
 saveCopy()
 return JSON.stringify({indiaScope:level==='India'||isIndiaDetail(level)?indiaScope:undefined,imdEra,level,key,mode,values,custom,demo,selection,theme,ground,artName,overrides,focusTitle,baseTitle,notes,lang,titles,copyByLang,extras,latinFonts,settings:controls(),marks:[...marks],local:localData[key]})
}
function historyButtons(){undoEdit.disabled=cursor<1;redoEdit.disabled=cursor<0||cursor===historyStack.length-1}
function attachProject(item){
 project=item||{id:crypto.randomUUID(),name:''}
 historyStack=[capture()];cursor=0;lastEdit=0;historyButtons()
 saveStatus.textContent=item?item.name:tr('Save project','ಉಳಿಸಿ')
}
function problem(){saveStatus.textContent=tr('Save failed · Retry','ಉಳಿಸಲಾಗಿಲ್ಲ');saveStatus.classList.add('error')}
function persist(){
 if(!project||cursor<0)return
 const item={...project,name:project.name||titleInput.value||models[level][0],data:historyStack[cursor],time:Date.now(),level}
 project.name=item.name
 const ticket=++latestWrite
 saveStatus.textContent=tr('Saving…','ಉಳಿಸಲಾಗುತ್ತಿದೆ')
 queue=queue.then(()=>db('put',item)).then(()=>{
 if(ticket===latestWrite&&project?.id===item.id){saveStatus.textContent='✓ '+tr('Saved','ಉಳಿಸಲಾಗಿದೆ');saveStatus.title=item.name;saveStatus.classList.remove('error')}
 if(editor.hidden)showProjects()
 }).catch(problem)
}
function checkpoint(){
 clearTimeout(saveTimer)
 if(restoreBusy||!key||!project||editor.hidden)return
 let s=capture()
 if(s===historyStack[cursor])return
 const now=Date.now()
 if(cursor>0&&cursor===historyStack.length-1&&lastEdit&&now-lastEdit<650&&document.activeElement===lastField&&lastField?.tagName==='INPUT'&&lastField.type!=='checkbox')historyStack[cursor]=s
 else{historyStack.splice(cursor+1);historyStack.push(s);if(historyStack.length>36)historyStack.shift();cursor=historyStack.length-1}
 lastField=document.activeElement;lastEdit=now;historyButtons();persist()
}
let lastField
function changed(){if(project&&!restoreBusy&&!editor.hidden){clearTimeout(saveTimer);saveTimer=setTimeout(checkpoint,150)}}
document.addEventListener('input',changed)
document.addEventListener('change',changed)
document.addEventListener('visibilitychange',()=>{if(document.hidden)checkpoint()})
addEventListener('pagehide',checkpoint)
function replaceObject(obj,src){for(let k of Object.keys(obj))delete obj[k];Object.assign(obj,src)}
function applyState(s){
 restoreBusy=true
 try{
 if(!('scaleState' in s.settings))$('scaleState').value=''
 lang=mapLanguage.value=s.lang;latinFonts=s.latinFonts
 replaceObject(titles,s.titles);replaceObject(copyByLang,s.copyByLang);replaceObject(extras,s.extras)
 if(s.local)localData[key]=s.local;else delete localData[key]
 overrides=s.overrides;focusTitle=s.focusTitle;baseTitle=s.baseTitle;notes=s.notes
 initSeries(s);values=s.values;demo=s.demo;selection=s.selection;custom=s.custom;marks=new Set(s.marks)
 if(adminMaps[level]){areaDistrict.value=s.settings.areaDistrict;areaChoices(features);areaTaluk.value=s.settings.areaTaluk;areaFocus(features,false)}
 if(level==='EduBlock'){eduFilter.value=s.settings.eduFilter;schoolOptions(features)}
 putControls(s.settings);mode=s.mode
 theme=record.theme=s.theme;ground=s.ground;backgrounds.Custom=[bg.value,bg.value];gradient(false)
 chooseBackground(s.artName);fontsForLang();putControls(s.settings)
 noteMenu();refreshLabels();localUI();syncControls();showSize();wmBox.oninput();opacityRead.value=artOpacity.value+'%'
 groundsUI();layout();table();draw();historyButtons()
 }finally{restoreBusy=false}
}
function travel(delta){checkpoint();if(historyStack[cursor+delta]){lastEdit=0;applyState(JSON.parse(historyStack[cursor+=delta]));historyStack[cursor]=capture();persist()}}
undoEdit.onclick=()=>travel(-1);redoEdit.onclick=()=>travel(1)
function askName(initial,save){
 popup(tr('Project name','ಯೋಜನೆಯ ಹೆಸರು'),'<input id="designName" maxlength="70"><button class="primary" id="storeDesign">'+tr('Save','ಉಳಿಸಿ')+'</button>')
 designName.value=initial;designName.select()
 storeDesign.onclick=()=>{let n=designName.value.trim();if(n){modal.close();save(n)}}
 designName.onkeydown=e=>{if(e.key==='Enter')storeDesign.click()}
}
saveStatus.onclick=()=>{checkpoint();if(project)askName(project.name||titleInput.value,n=>{project.name=n;persist()})}
async function reopen(item){
 const s=JSON.parse(item.data)
 await geography
 restoreBusy=true
 try{
 putControls(s.settings);setTaluks();taluk.value=s.settings.taluk
 await openMap(s.level,s.settings.eduFilter,s.settings.periodMap,s.indiaScope)
 if(key!==s.key)throw Error()
 applyState(s);attachProject(item)
 }catch(e){console.error(e);home();alert(tr('Unable to reopen this map.','ನಕ್ಷೆಯನ್ನು ತೆರೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.'))}
 finally{restoreBusy=false}
}
async function showProjects(){
 try{
 const items=await db('getAll');shelf.replaceChildren()
 for(let item of items.sort((a,b)=>b.time-a.time)){
 const row=document.createElement('div');row.className='savedRow'
 row.innerHTML='<button class="launch"><img alt="" src="'+(isIndiaDetail(item.level)?'India':['D1981','D1991','D2001','D2011'].includes(item.level)?'District':item.level)+'.svg"><span><b>'+esc(item.name)+'</b><small>'+new Date(item.time).toLocaleString()+'</small></span></button><button>'+tr('Rename','ಹೆಸರು ಬದಲಿಸಿ')+'</button><button>'+tr('Delete','ಅಳಿಸಿ')+'</button>'
 let [open,rename,del]=row.children
 open.onclick=()=>reopen(item)
 rename.onclick=()=>askName(item.name,n=>db('put',{...item,name:n}).then(showProjects).catch(problem))
 del.onclick=()=>{popup(tr('Delete project?','ಯೋಜನೆ ಅಳಿಸಬೇಕೆ?'),'<p>'+esc(item.name)+'</p><button id="confirmDelete">'+tr('Delete from device','ಸಾಧನದಿಂದ ಅಳಿಸಿ')+'</button>');confirmDelete.onclick=async()=>{await db('delete',item.id);modal.close();showProjects()}}
 shelf.append(row)
 }
 shelfCount.textContent=items.length
 }catch{shelf.textContent='Local storage unavailable'}
}
showProjects()
mapLanguage.addEventListener('change',()=>{if(editor.hidden)showProjects()})
let marks=new Set()
function mix(stops){
 return Array.from({length:6},(_,i)=>{
 let k=i*(stops.length-1)/5,j=Math.min(Math.floor(k),stops.length-2),t=k-j
 const rgb=s=>s.slice(1).match(/../g).map(x=>parseInt(x,16))
 let b=rgb(stops[j+1])
 return '#'+rgb(stops[j]).map((x,m)=>Math.round(x*(1-t)+b[m]*t).toString(16).padStart(2,'0')).join('')
 })
}
for(let [name,low,mid,high] of [
 ['Sapphire','eff6ff','4295f4','172554'],['Jade','edfff6','17b890','064b47'],['Chilli','fff4df','ff684d','82132c'],['Orchid','fff3fd','d466ee','421580'],['Mango','fffbd5','ffa922','922d0d'],['Rose','fff1f2','e84f84','770431'],['Indigo','eef2ff','7773fa','282169'],['Coast','ecfeff','12bcc7','123e73'],['Olive','f8fddb','a2c531','354819'],['Clay','fff4e6','be7049','532d2a'],['Slate','f6f9fc','798fa6','0b172d'],['Plum','fff3ff','ae679c','41183e'],['Sky','eefbfe','28b4ee','084875'],['Pine','f1ffe7','46b474','133725'],['Sunset','fff896','fa7262','662271']
]){
 for(let [type,colors] of [['', [low,mid,high]],[' pastel',['ffffff',low,mid]],[' night',[high,mid,'fcf5cb']],[' contrast',['163252','f9f8ec',mid]]])palettes[name+type]=mix(colors.map(v=>'#'+v))
}
function gradient(use=true){
 let inputs=[...ramp.querySelectorAll('input')]
 inputs.forEach((el,i)=>el.hidden=i>=+stops.value)
 palettes.Custom=mix(inputs.slice(0,+stops.value).map(el=>el.value))
 if(use){theme=record.theme='Custom';valueScale.useTheme()}

}
ramp.oninput=()=>gradient();gradient(false)
resetLook.onclick=()=>{
 let clean={}
 for(let el of document.querySelectorAll('#stylePanel [id],#textPanel [id],#artPanel [id]'))if(el.id in factory&&!el.closest('#noteTools')&&!['unit','titleInput','wmName','numPrefix','numSuffix'].includes(el.id))clean[el.id]=factory[el.id]
 putControls(clean);custom={};marks.clear();ground='Glacier';theme=record.theme=models[level][5];chooseBackground('None');gradient(false);fontsForLang();groundsUI();showSize();wmBox.oninput();opacityRead.value=artOpacity.value+'%';table();draw()
}
function highlight(a){
 let el=document.createElement('button')
 el.className='star';el.title=tr('Highlight','ಗುರುತಿಸಿ')+' '+labelFor(a);el.setAttribute('aria-label',el.title)
 function paint(){el.textContent=marks.has(a.c)?'★':'☆';el.setAttribute('aria-pressed',marks.has(a.c))}
 paint();el.onclick=()=>{marks.has(a.c)?marks.delete(a.c):marks.add(a.c);paint();draw()}
 return el
}
function outline(edge){
 return ' stroke-opacity="'+lineAlpha.value/100+'" stroke-linecap="round" '+(lineType.value==='solid'?'':'stroke-dasharray="'+(lineType.value==='dots'?'.01':4*edge)+' '+Math.max(1,edge*2.6)+'" ')
}
function valueDesign(row,tx,pen,size,col,spacing){
 const x=tx+row.dx*size,y=pen+row.up*size
 let start='',effect=''
 if(row.isValue){
 if(badge.checked){
 const w=(row.width+.24)*size
 start='<rect x="'+(tx-w/2)+'" y="'+(pen-size*.07)+'" width="'+w+'" height="'+(row.up+row.down+.14)*size+'" rx="'+size*rounding.value/100+'" fill="'+badgeFill.value+'" opacity="'+badgeOpacity.value/100+'"/>'
 if(numAuto.value==='auto'&&+badgeOpacity.value>55)col=ink(badgeFill.value)
 }
 if(numShadow.checked)start+=txt(x+size*.045,y+size*.06,row.str,size,'#111827',row.weight,'middle',Infinity,fontSelect.value).replace('<text ','<text opacity=".4" ')
 if(numOutline.checked)effect='stroke="'+outlineInk.value+'" stroke-width="'+size*.075+'" stroke-linejoin="round" paint-order="stroke"'
 }
 return start+txt(x,y,row.str,size,col,row.weight,'middle',Infinity,fontSelect.value).replace('<text ','<text '+effect+' ')
}
// Commit edits before a map selector replaces the active boundary data.
for(const el of [levels,districtEdition,periodMap,district,taluk,gpDistrict,eduSwitch]){
 el.addEventListener('pointerdown',checkpoint,true)
 el.addEventListener('focus',checkpoint,true)
}
