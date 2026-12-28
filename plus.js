'use strict';
const Studio=(()=>{
let S={},ids=new Set(),P,live=null,geo,back=menu,animate
const t=tr,el=(tag,parent,content,cls)=>{let a=document.createElement(tag);if(content!=null)a.textContent=content;if(cls)a.className=cls;parent?.append(a);return a}
const dlg=el('dialog',document.body);dlg.id='toolbox'
const bar=el('div',dlg,null,'bar'),box=el('div',dlg,null,'box')
function btn(p,label,fn,cls){let a=el('button',p,label,cls);a.type='button';a.onclick=async e=>{try{await fn(e)}catch(err){console.error(err);alert(t('Could not complete this action. Check your selection or file.','ಆಯ್ಕೆ ಅಥವಾ ಕಡತ ಪರಿಶೀಲಿಸಿ.'))}};return a}
const pair=(p=box)=>el('div',p,null,'pair'),hint=s=>el('small',box,s),stat=(l,v,p=box)=>{let d=el('div',p,null,'stat');el('span',d,l);el('b',d,v);return d}
function page(name,prev=menu){clearInterval(animate);animate=null;bar.replaceChildren();box.replaceChildren();if(prev)btn(bar,'‹',prev).ariaLabel=t('Back','ಹಿಂದೆ');el('strong',bar,name);btn(bar,'×',()=>dlg.close()).ariaLabel=t('Close','ಮುಚ್ಚಿ');if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
dlg.onclose=()=>clearInterval(animate)
function field(label,val,type='text',p=box){let d=label?el('label',p,label):p,a=el('input',d);a.type=type;if(type==='checkbox')a.checked=!!val;else if(val!=null)a.value=val;return a}
function pick(label,opts,v,p=box){let a=el('select',label?el('label',p,label):p);for(let [k,n] of Object.entries(opts))a.add(new Option(n,k));if(v!=null)a.value=v;return a}
function finish(fn){checkpoint();lastEdit=0;fn();dlg.close();layout();table();draw();checkpoint()}
const code=a=>String(a.c), subset=()=>live?.type!=='pick'&&!!ids.size&&!S.fade,allow=a=>!subset()||ids.has(code(a))
function clear(){ids.clear();delete S.ids;delete S.fade;delete S.seamless;live=null;strip.hidden=true}
function restore(s){S=s||{};ids=new Set(S.ids||[]);live=null;strip.hidden=true;if(mode||!features.some(a=>ids.has(code(a))))clear();}
const editSelection=btn(null,'',()=>choose(new Set(ids.size?ids:mode?shown().map(code):[]),S.fade),'studioBtn')
function loading(){editSelection.hidden=true;focusMap.classList.remove('filteredMap')}
function indiaContext(a){
 if(level==='India'||level==='India2011')return ''
 if(!isIndiaDetail(level))return a.b?place(a.b):''
 let state=indiaIndex.s.find(x=>x[0]===a.s)?.[1]
 return [a.t,a.b===a.n?'':a.b,indiaScope.s&&!indiaScope.extra?'':state].filter(Boolean).map(x=>place(x)).join(' · ')
}
editSelection.id='editSelection';editSelection.hidden=true;focusMap.before(editSelection)
function selectionStatus(){
 let national=indiaLayers.includes(level)
 if(national&&editSelection.parentNode!==inPanel)inNote.before(editSelection)
 if(!national&&editSelection.parentNode===inPanel)focusMap.before(editSelection)
 let active=ids.size?features.filter(a=>ids.has(code(a))):[]
 let custom=active.length>0
 editSelection.hidden=!custom&&!national&&level!=='India2011'&&level!=='World'
 focusMap.classList.toggle('filteredMap',custom)
 if(!custom){editSelection.textContent='+ '+customLabel();return}
 let label=active.length<=4?active.map(labelFor).join(' + '):active.length+t(' selected',' ಆಯ್ಕೆ')
 editSelection.textContent='✎ '+(S.fade?t('Highlighted','ಗುರುತಿಸಿದವು'):customLabel())+' · '+label
}
function projectMap(p){selectionStatus();P=p;P.mult=Math.abs(p.x)>1000?100000:1}
function screen([lon,lat]){let {x,y,h,s,fx,ox,oy,mult}=P;return [ox+(lon*mult-x)*s*fx,oy+(y+h-lat*mult)*s].map(x=>+x.toFixed(2))}
function coord(x,y){let p=P;return [(p.x+(x-p.ox)/p.fx/p.s)/p.mult,(p.y+p.h-(y-p.oy)/p.s)/p.mult]}
function fill(a,c){if(live?.type==='pick')return live.set.has(code(a))?'#11998a':'#d4dfed';if(S.fade&&ids.size&&!ids.has(code(a)))return '#dae2e9';return S.cats?.enabled?(S.cats.groups[S.cats.assigned[a.c]]?.color||'#dae2e9'):c}
function hide(a){return S.fade&&ids.size&&!ids.has(code(a))||S.onlyStars&&!marks.has(a.c)||S.minSize&&a.rect&&Math.min(...a.rect.slice(2))<S.minSize}
const strip=el('div');strip.id='tapstrip';strip.hidden=true;$('projectBar').after(strip)
function tap(type,set,done){dlg.close();live={type,set,pts:[],positions:{...S.positions}};strip.hidden=false;strip.replaceChildren();live.count=el('b',strip);btn(strip,t('Cancel','ರದ್ದು'),()=>end());btn(strip,t('Done','ಮುಗಿಸಿ'),()=>{let d=live;end();done(d)},'go');if(type==='pick')layout();update();function end(){live=null;strip.hidden=true;if(type==='pick')layout();draw()}}
function update(){if(live.type==='label'){live.count.textContent=t('Tap label position','ಸ್ಥಾನ ಆಯ್ಕೆ');draw();return}live.count.textContent=(live.type==='pick'?t('Tap areas','ಪ್ರದೇಶ ಆಯ್ಕೆ'):t('Tap points','ಬಿಂದು ಆಯ್ಕೆ'))+' · '+(live.set?.size??live.pts.length);draw()}
paper.addEventListener('click',e=>{if(!live)return;e.stopImmediatePropagation();let a=features[e.target.closest('[data-i]')?.dataset.i]
if(live.type==='label'){
if(!a||!a.rect)return;let svg=paper.querySelector('svg'),p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());live.positions[a.c]=coord(p.x,p.y);update();return}
if(live.type==='pick'){if(!a)return;let k=code(a);if(live.set.has(k))live.set.delete(k);else live.set.add(k)}
else{let svg=paper.querySelector('svg'),p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());live.pts.push(coord(p.x,p.y))}
update()},true)
const customLabel=()=>t('Custom map','ಆಯ್ದ ಪ್ರದೇಶಗಳು')
function addTaluk(set){
 const startKey=key,{s,d,t:sub,extra=[]}=indiaScope
 page(t('Add another taluk','ಮತ್ತೊಂದು ತಾಲೂಕು ಸೇರಿಸಿ'),()=>choose(set))
 const states=indiaIndex.s.filter(([k])=>indiaIndex.v[k])
 const state=pick(t('State / UT','ರಾಜ್ಯ / ಪ್ರದೇಶ'),Object.fromEntries(states.map(([k,n])=>[k,place(n)])),s)
 const dist=pick(t('District','ಜಿಲ್ಲೆ'),{}),tal=pick(t('Taluk','ತಾಲೂಕು'),{})
 const present=[[s,d,sub],...extra]
 hint(t('Your picks stay selected. The combined map opens as a new project.','ಆಯ್ಕೆಗಳು ಉಳಿಯುತ್ತವೆ. ಸಂಯೋಜಿತ ನಕ್ಷೆ ಹೊಸ ಯೋಜನೆಯಾಗಿ ತೆರೆಯುತ್ತದೆ.'))
 const add=btn(box,t('Load villages','ಗ್ರಾಮಗಳನ್ನು ತೋರಿಸಿ'),async()=>{
   if(!tal.value||key!==startKey)return
   const next=[state.value,dist.value,tal.value],oldValues={...values},oldCustom={...custom},existing=new Set(features.map(code)),prior=key
   checkpoint();dlg.close()
   await openMap('IndiaV','','',{s,d,t:sub,extra:[...extra,next]})
   if(!key||key===prior||level!=='IndiaV')return
   clear();values=oldValues;custom=oldCustom;demo=false
   if(set.size){ids=new Set(set);S.ids=[...set];S.fade=false}
   layout();table();draw();checkpoint()
   choose(new Set(set),false,new Set(features.filter(a=>!existing.has(code(a))).map(code)))
 },'go')
 function taluksFor(){
   const options=indiaIndex.v[state.value].filter(a=>a[0]===dist.value&&!present.some(([st,b,n])=>st===state.value&&b===a[0]&&n===a[1]))
   tal.replaceChildren(...options.map(a=>new Option(place(a[1])+' ('+a[2]+')',a[1])))
   add.disabled=!options.length
 }
 function districtsFor(){
  let names=[...new Set(indiaIndex.v[state.value].map(a=>a[0]))].sort()
  dist.replaceChildren(...names.map(n=>new Option(place(n),n)))
  if(state.value===s)dist.value=d
  taluksFor()
 }
 state.onchange=districtsFor;dist.onchange=taluksFor;districtsFor()
}
function choose(set=new Set(ids.size?ids:mode?shown().map(code):[]),fade=false,priority=null){
let startKey=key

page(customLabel()+(indiaLayers.includes(level)?' · '+t(...indiaNames[level]):''));let search=field('',null,'search');search.placeholder=t('Find a name or code','ಹೆಸರು ಅಥವಾ ಸಂಕೇತ ಹುಡುಕಿ')
let actions=pair(),section=el('div',box,null,'selectionBody'),roll=el('div',section,null,'roll'),sample=el('div',section,null,'selectionPreview'),count=el('b',box)
let selectedGeometry=new Map()
function preview(){
 let chosen=features.filter(a=>set.has(code(a)))
 sample.replaceChildren()
 if(!chosen.length){el('small',sample,t('Choose areas to preview','ಪ್ರದೇಶ ಆಯ್ಕೆ ಮಾಡಿ'));return}
 if(chosen.length>350){el('b',sample,chosen.length);el('small',sample,t('Selected areas','ಆಯ್ದ ಪ್ರದೇಶಗಳು'));return}
 let rects=[],paths=[]
 for(let a of chosen){
  if(!selectedGeometry.has(a)){
   let [x,y,w,h]=bounds(a.r.flat()),d=a.r.map(r=>'M'+r.map(([u,v])=>[u,-v].join(',')).join('L')+'Z').join('')
   selectedGeometry.set(a,{d,b:[[x,-y-h],[x+w,-y]]})
  }
  let {d,b}=selectedGeometry.get(a);rects.push(...b);paths.push('<path fill-rule="evenodd" d="'+d+'"/>')
 }
 let b=bounds(rects)
 sample.innerHTML='<svg aria-label="'+t('Selected areas','ಆಯ್ದ ಪ್ರದೇಶಗಳು')+'" viewBox="'+b.join(' ')+'" fill="#178e80" stroke="white" stroke-width="'+Math.max(b[2],b[3])*.007+'">'+paths.join('')+'</svg>'
 el('small',sample,chosen.slice(0,4).map(labelFor).join(' · ')+(chosen.length>4?' +'+(chosen.length-4):''))
}
let list=features.map(a=>{let context=indiaContext(a);return [a,[labelFor(a),a.n,a.b,a.t,a.c,context].join(' ').toLowerCase(),context]}),limit=120
if(priority)list.sort(([a],[b])=>Number(priority.has(code(b)))-Number(priority.has(code(a))))
let contextByArea=new Map(list.map(([a,,context])=>[a,context]))
function total(){preview();count.textContent=set.size+' / '+features.length+t(' selected',' ಆಯ್ಕೆ');apply.disabled=!set.size}
function filtered(){return list.filter(x=>x[1].includes(search.value.trim().toLowerCase())).map(x=>x[0])}
function render(){roll.replaceChildren();let f=filtered();for(let a of f.slice(0,limit)){let l=el('label',roll),i=field('',set.has(code(a)),'checkbox',l);el('span',l,labelFor(a)+(contextByArea.get(a)?' · '+contextByArea.get(a):''));i.onchange=()=>{i.checked?set.add(code(a)):set.delete(code(a));total()}}
if(f.length>limit)btn(roll,t('More','ಇನ್ನಷ್ಟು'),()=>{limit+=120;render()});total()}
search.oninput=()=>{limit=120;roll.scrollTop=0;render()}
for(let [n,f] of [[t('All','ಎಲ್ಲಾ'),()=>true],[t('Invert','ವಿಲೋಮ'),k=>!set.has(k)],[t('Clear','ತೆರವು'),()=>false]])btn(actions,n,()=>{for(let a of filtered())f(code(a))?set.add(code(a)):set.delete(code(a));render()})
if(!mode)btn(actions,t('Tap map','ನಕ್ಷೆಯಲ್ಲಿ'),()=>tap('pick',set,d=>{if(key!==startKey)return;if(d.set.size)applySet(d.set);else choose(d.set)}))
let storageKey='groups.'+key+(indiaLayers.includes(level)?'':imdEra),groups=JSON.parse(pref(storageKey,pref('groups.'+key+imdEra,'{}'))),options={}
if(['IMD','District'].includes(level))for(let [n,re] of [[t('Coast + Shivamogga','ಕರಾವಳಿ + ಶಿವಮೊಗ್ಗ'),/udupi|kannada|shivamogga/i],[t('Coast','ಕರಾವಳಿ'),/udupi|kannada/i],[t('Malnad','ಮಲೆನಾಡು'),/shivamogga|chikkamagaluru|kodagu|hassan/i],[t('Kalyana Karnataka','ಕಲ್ಯಾಣ ಕರ್ನಾಟಕ'),/bidar|yadgir|kalaburagi|raichur|koppal|ballari|vijayanagara/i]])options[n]=features.filter(a=>re.test(a.n)).map(code)
if(level==='World')for(let [name,codes] of [[t('India and neighbours','ಭಾರತ ಮತ್ತು ನೆರೆ ದೇಶಗಳು'),'356 004 586 156 524 064 050 104 144 462'],[t('South Asia','ದಕ್ಷಿಣ ಏಷ್ಯಾ'),'356 004 586 524 064 050 144 462'],[t('Southeast Asia','ಆಗ್ನೇಯ ಏಷ್ಯಾ'),'096 116 360 418 458 104 608 702 764 626 704']])options[name]=codes.split(' ')
Object.assign(options,groups)
if(Object.keys(options).length){let g=pick('',Object.fromEntries(['',...Object.keys(options)].map(n=>[n,n||t('Quick groups','ತ್ವರಿತ ಗುಂಪುಗಳು')])));g.ariaLabel=t('Quick groups','ತ್ವರಿತ ಗುಂಪುಗಳು');box.insertBefore(g,section);g.onchange=()=>{set=new Set(features.map(code).filter(k=>options[g.value]?.includes(k)));search.value='';render()}}
let show=pick(t('Display','ಪ್ರದರ್ಶನ'),{only:t('Selected only','ಆಯ್ಕೆ ಮಾತ್ರ'),fade:t('Fade others','ಇತರವು ಮಸುಕು')},fade?'fade':'only')
let seams=field(t('Hide borders','ಗಡಿ ಮರೆಮಾಡಿ'),S.seamless,'checkbox')
if(level==='IndiaV')btn(box,t('+ Add another taluk','+ ಮತ್ತೊಂದು ತಾಲೂಕು ಸೇರಿಸಿ'),()=>addTaluk(set))
let p=pair();btn(p,t('Save group','ಗುಂಪು ಉಳಿಸಿ'),()=>{if(!set.size)return;let n=prompt(t('Group name','ಗುಂಪಿನ ಹೆಸರು'));if(n?.trim()){groups[n.trim()]=[...set];remember(storageKey,JSON.stringify(groups));choose(set,show.value==='fade')}})
if(ids.size||mode)btn(p,t('Restore full map','ಪೂರ್ಣ ನಕ್ಷೆ ಮರಳಿ'),()=>applySet(new Set()))
function applySet(v){if(key!==startKey)return;let next=new Set(v);finish(()=>{clear();mode=focusMap.value=query.value='';if(adminMaps[level]){areaDistrict.value='';areaChoices(features);areaTaluk.value=''}if(level==='EduBlock')eduFilter.value='';if(adminMaps[level])areaFocus(features,false);if(level==='EduBlock')schoolOptions(features);focusMap.value=mode='';refreshLabels();if(next.size){ids=next;S.ids=[...next];S.fade=show.value==='fade';S.seamless=seams.checked}if(level==='District')remember('lastDistrictSelection',JSON.stringify([...next]));scale(1)});$('list').scrollTop=0;view.scrollTop=view.scrollLeft=0}
let apply=btn(box,t('Apply selection','ಆಯ್ಕೆ ಅನ್ವಯಿಸಿ'),()=>applySet(set),'go applySelection');render()
}
function number(v){if(v==null)return '';let x=formatResult(v)
if(S.format){let z=Math.abs(v),m=S.format,div=m==='compact'?(z>=1e7?1e7:z>=1e5?1e5:z>=1000?1000:1):m==='cm'?10:1
x=numPrefix.value+(m==='arrows'?(v>0?'↑ ':v<0?'↓ ':''):'')+(m==='arrows'?z:v/div).toLocaleString('en-IN',{maximumFractionDigits:S.dec??1,minimumFractionDigits:S.dec??1})+(m==='compact'?({1000:t('K',' ಸಾವಿರ'),100000:t('L',' ಲಕ್ಷ'),10000000:t('Cr',' ಕೋಟಿ')}[div]||''):m==='cm'?t(' cm',' ಸೆಂಮೀ'):m==='pct'?'%':'')+numSuffix.value}
return S.digits?x.replace(/[0-9]/g,n=>'೦೧೨೩೪೫೬೭೮೯'[n]):x}
function breaks(arr,n){
let xs=[],weights=[];for(let v of arr){if(xs.at(-1)===v)weights[weights.length-1]++;else{xs.push(v);weights.push(1)}}
if(xs.length>400){let x=[],w=[],step=Math.ceil(xs.length/400);for(let i=0;i<xs.length;i+=step){x.push(xs[Math.min(i+step,xs.length)-1]);w.push(weights.slice(i,i+step).reduce((a,b)=>a+b))}xs=x;weights=w}
let m=xs.length,k=Math.min(n,m),dp=Array(m+1).fill(Infinity),track=[];dp[0]=0
for(let j=1;j<=k;j++){let next=Array(m+1).fill(Infinity);track[j]=[];for(let i=j;i<=m;i++){let sum=0,q=0,w=0;for(let z=i-1;z>=j-1;z--){let u=xs[z],a=weights[z];w+=a;sum+=u*a;q+=a*u*u;let cost=dp[z]+q-sum*sum/w;if(cost<next[i]){next[i]=cost;track[j][i]=z}}}dp=next}
let cuts=[];while(k>1){m=track[k--][m];cuts.unshift(xs[m-1])}return cuts
}
function overlay(active){
let out=''
if(S.symbol){let max=Math.max(1,...active.map(a=>Math.abs(values[a.c]||0)))
for(let a of active){let v=values[a.c];if(v==null||!a.rect||!v)continue;let [l,j,b,h]=a.rect,r=Math.sqrt(Math.abs(v)/max)*Math.min(46,b*.46,h*.46),c=S.accent||'#182956'
out+='<g transform="translate('+l+' '+j+')" opacity=".66" fill="'+c+'" stroke="white">'+(S.symbol==='bar'?'<rect x="-5" width="10" y="'+(v>0?-r:0)+'" height="'+r+'"/>':S.symbol==='arrow'?'<path transform="scale('+r/12+' '+(v<0?-r:r)/12+')" d="M0 -12L9 0H4V12H-4V0H-9Z"/>':'<circle r="'+r+'"/>')+'</g>'}}
return '<g pointer-events="none">'+out+'</g>'}
function background(){return S.photo&&!transparentMap.checked?'<image href="'+S.photo+'" width="'+W+'" height="'+H+'" preserveAspectRatio="xMidYMid slice" opacity="'+S.alpha/100+'"/>':''}
function sorted(){return shown().filter(a=>Number.isFinite(values[a.c])).sort((a,b)=>values[b.c]-values[a.c])}
function widgets(active){
let out='',a=S.accent||'#134c60'
for(let line of [...(S.lines||[]),...(live?.pts?.length?[{pts:live.pts,color:a}]:[])]){
let pts=line.pts.map(screen);if(pts.length>1)out+='<polyline points="'+pts.join(' ')+'" stroke="'+line.color+'" stroke-width="3" fill="none" stroke-linejoin="round"/>'
for(let [x,y] of pts)out+='<circle cx="'+x+'" cy="'+y+'" r="5" fill="'+line.color+'" stroke="white" stroke-width="2"/>'
if(line.name)out+='<g stroke="white" stroke-width="3" paint-order="stroke">'+txt(pts[0][0],pts[0][1]-10,line.name,18,line.color,700,'middle',190)+'</g>'}
if(S.logo)out+='<image href="'+S.logo+'" x="'+(W-S.logoSize-22)+'" y="22" width="'+S.logoSize+'" height="'+S.logoSize+'"/>'
if(S.chart){let rows=sorted(),max=Math.max(...rows.map(f=>Math.abs(values[f.c])),1),n=Math.min(rows.length,S.chart==='five'?5:3),x=S.corner.includes('l')?24:W-284,y=S.corner.startsWith('t')?110:H-106-n*39
if(n){out+='<g transform="translate('+x+' '+y+')"><rect width="260" height="'+(n*39+44)+'" rx="14" fill="#ffffff" opacity=".95"/>'+txt(13,26,S.chart==='low'?t('Lowest','ಕನಿಷ್ಠ'):t('Highest','ಗರಿಷ್ಠ'),17,a,760,'start',228)
if(S.chart==='low')rows.reverse();rows.slice(0,n).forEach((f,i)=>{let j=53+i*39;out+=txt(13,j,labelFor(f),16,'#223048',620,'start',136)+txt(246,j,number(values[f.c]),16,a,750,'end',90)+'<rect x="13" y="'+(j+6)+'" height="5" rx="2" width="'+(234*Math.abs(values[f.c])/max)+'" fill="'+a+'"/>'});out+='</g>'}}
return '<g pointer-events="none">'+out+'</g>'}
function anchor(a){let p=(live?.type==='label'?live.positions:S.positions)?.[a.c];return p?screen(p):a.center}
function design(){page(t('Numbers & charts','ಅಂಕಿಗಳು ಮತ್ತು ಚಾರ್ಟ್'))
let fmt=pick(t('Map labels','ಮೌಲ್ಯಗಳು'),{'':t('Original','ಮೂಲ'),num:t('Decimal','ದಶಮಾಂಶ'),compact:t('K / lakh / crore','ಸಾವಿರ / ಲಕ್ಷ / ಕೋಟಿ'),cm:t('mm → cm','ಮಿಮೀ → ಸೆಂಮೀ'),arrows:t('Change arrows','ಬದಲಾವಣೆ ↑ ↓'),pct:t('Add %','ಶೇ. %')},S.format),dec=pick(t('Decimals','ದಶಮಾಂಶ ಸ್ಥಾನ'),[0,1,2,3],S.dec??1),digits=field('ಕನ್ನಡ ಅಂಕಿಗಳು',S.digits,'checkbox'),stars=field(t('Label starred only','ನಕ್ಷತ್ರದ ಹೆಸರನ್ನು ಮಾತ್ರ ತೋರಿಸಿ'),S.onlyStars,'checkbox'),sz=pick(t('Skip tiny labels','ಸಣ್ಣ ಹೆಸರು ಮರೆಮಾಡಿ'),{0:t('Off','ಬೇಡ'),15:15,25:25,40:40,60:60},S.minSize)
let off=t('Off','ಬೇಡ'),chart=pick(t('Ranking card','ಶ್ರೇಣಿ ಪಟ್ಟಿ'),{'':off,three:t('Top 3','ಮೊದಲ 3'),five:t('Top 5','ಮೊದಲ 5'),low:t('Lowest 3','ಕೊನೆಯ 3')},S.chart),corner=pick(t('Card position','ಸ್ಥಾನ'),{br:'↘',bl:'↙',tr:'↗',tl:'↖'},S.corner),sym=pick(t('Symbols','ಚಿಹ್ನೆಗಳು'),{'':off,bubble:t('Bubbles','ವೃತ್ತಗಳು'),bar:t('Bars','ಪಟ್ಟಿಗಳು'),arrow:t('Arrows','ಬಾಣಗಳು')},S.symbol),accent=field(t('Accent','ಬಣ್ಣ'),S.accent||'#14536d','color')
let pos=pair();btn(pos,t('Position labels','ಹೆಸರಿನ ಸ್ಥಾನ'),()=>tap('label',null,d=>finish(()=>S.positions=d.positions)));btn(pos,t('Auto centre','ಸ್ವಯಂ ಕೇಂದ್ರ'),()=>finish(()=>delete S.positions))
hint(t('Label formatting leaves the original data and colour scale unchanged. Symbols fit inside each area.','ಮೌಲ್ಯದ ಶೈಲಿ ಮೂಲ ದತ್ತಾಂಶ ಅಥವಾ ಬಣ್ಣಪಟ್ಟಿ ಬದಲಿಸುವುದಿಲ್ಲ.'))
btn(box,t('Apply','ಅನ್ವಯಿಸಿ'),()=>finish(()=>Object.assign(S,{format:fmt.value,dec:+dec.value,digits:digits.checked,onlyStars:stars.checked,minSize:+sz.value,chart:chart.value,corner:corner.value,symbol:sym.value,accent:accent.value})),'go')}
async function imageFile(inp,size){let f=inp.files[0];if(!f)return;let im=await createImageBitmap(f),k=Math.min(1,size/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);im.close();return c.toDataURL('image/webp',.88)}
function brandKit(){page(t('Brand & background','ಲೋಗೊ ಮತ್ತು ಹಿನ್ನೆಲೆ'));let p=pair()
btn(p,t('Save style','ಶೈಲಿ ಉಳಿಸಿ'),()=>{let n=prompt(t('Style name','ಶೈಲಿಯ ಹೆಸರು'));if(!n)return;let c=controls(),settings=Object.fromEntries(fieldsSaved.filter(i=>i.closest('#stylePanel,#artPanel')&&i.id!=='ratio').map(i=>[i.id,c[i.id]]));let kit={settings,theme,ground,artName,extras:Object.fromEntries(['gap','format','digits','dec','accent','logo','logoSize','alpha','photo'].map(k=>[k,S[k]??null]))};localStorage.setItem('kms.kit.'+n,JSON.stringify(kit));brandKit()})
let keys=Object.keys(localStorage).filter(k=>k.startsWith('kms.kit.'))
if(keys.length){let k=pick(t('Saved styles','ಉಳಿಸಿದ ಶೈಲಿಗಳು'),Object.fromEntries(keys.map(k=>[k,k.slice(8)]))),r=pair()
btn(r,t('Use style','ಬಳಸಿ'),()=>finish(()=>{let b=JSON.parse(localStorage.getItem(k.value));Object.assign(S,b.extras);putControls(b.settings);theme=record.theme=b.theme;ground=b.ground;backgrounds.Custom=[bg.value,bg.value];gradient(false);chooseBackground(b.artName);groundsUI();wmBox.oninput()}));btn(r,t('Delete style','ಅಳಿಸಿ'),()=>{localStorage.removeItem(k.value);brandKit()})}
let inputs=[]
for(let [k,l] of [['logo',t('Logo','ಲೋಗೊ')],['photo',t('Background','ಹಿನ್ನೆಲೆ')]]){el('b',box,l);let i=field('',null,'file');i.accept='image/png,image/jpeg,image/webp';let remove=S[k]?field(t('Remove','ತೆಗೆದುಹಾಕಿ'),false,'checkbox'):null;inputs.push({k,i,remove})}
let gap=pick(t('Watermark spacing','ವಾಟರ್‌ಮಾರ್ಕ್ ಅಂತರ'),{'0.7':'70%',1:'100%',1.5:'150%',2:'200%'},S.gap||1)
let size=field(t('Logo size','ಲೋಗೊ ಗಾತ್ರ'),S.logoSize||95,'range');size.max=230;size.min=30;let alpha=field(t('Photo opacity','ಚಿತ್ರದ ಅಪಾರದರ್ಶಕತೆ'),S.alpha??35,'range')
btn(box,t('Apply','ಅನ್ವಯಿಸಿ'),async()=>{let o={gap:+gap.value,logoSize:+size.value,alpha:+alpha.value};for(let {k,i,remove} of inputs)o[k]=remove?.checked?null:await imageFile(i,k==='logo'?600:2000)||S[k];finish(()=>Object.assign(S,o))},'go')}
let scripts={}
function script(n){return scripts[n]??=new Promise((resolve,reject)=>{let s=el('script',document.head);s.onload=resolve;s.onerror=()=>{delete scripts[n];reject(Error(n))};s.src=n+'.js'})}
const num=v=>v.toLocaleString('en-IN',{maximumFractionDigits:2})
function inspectMap(){page(t('Map check','ನಕ್ಷೆ ಪರಿಶೀಲನೆ'));let rows=sorted(),active=shown(),n=rows.length,missing=active.filter(a=>values[a.c]==null),v=rows.map(a=>values[a.c]),sum=v.reduce((a,b)=>a+b,0)
stat(t('Filled','ಮಾಹಿತಿ ಇದೆ'),n+' / '+active.length);stat(t('Zero','ಸೊನ್ನೆ'),v.filter(x=>x===0).length)
if(n){stat(t('Mean','ಸರಾಸರಿ'),num(sum/n));stat(t('Median','ಮಧ್ಯಕ'),num((v[Math.floor(n/2)]+v[Math.ceil(n/2)-1])/2));stat(t('Sum','ಮೊತ್ತ'),num(sum));hint(t('Unweighted across displayed areas.','ಪ್ರದರ್ಶಿತ ಪ್ರದೇಶಗಳ ಸರಳ ಸರಾಸರಿ.'))}
let placed=new Set([...paper.querySelectorAll('clipPath[id^=c]')].map(e=>features[+e.id.slice(1)]));let skipped=active.filter(a=>!placed.has(a))
for(let [l,r] of [[t('Missing values','ಮಾಹಿತಿ ಇಲ್ಲ'),missing],[t('Without an inside label','ಒಳಗೆ ಹೆಸರು ಅಥವಾ ಅಂಕಿ ಇಲ್ಲ'),skipped],[t('Manual colours','ಕೈಯಾರೆ ಬದಲಿಸಿದ ಬಣ್ಣಗಳು'),active.filter(a=>custom[a.c])]])if(r.length){let d=el('details',box);el('summary',d,l+' · '+r.length);el('small',d,r.map(labelFor).join(', '))}
let p=pair(),list=el('div',box,null,'roll');function ranking(rows){list.replaceChildren();let m=Math.max(...v.map(Math.abs),1);for(let a of rows.slice(0,100)){stat(labelFor(a),num(values[a.c]),list);let b=el('progress',list);b.max=m;b.value=Math.abs(values[a.c])}}
btn(p,t('Highest','ಗರಿಷ್ಠ'),()=>ranking(rows));btn(p,t('Lowest','ಕನಿಷ್ಠ'),()=>ranking([...rows].reverse()));ranking(rows)
btn(box,t('Save areas and values · GeoJSON','ಗಡಿ ಹಾಗೂ ಮೌಲ್ಯ ಉಳಿಸಿ · GeoJSON'),()=>{let obj={type:'FeatureCollection',features:active.map(a=>({...polygon(a.r),properties:{name:labelFor(a),code:a.c,value:values[a.c]??null}}))};download(new Blob([JSON.stringify(obj)],{type:'application/geo+json'}),Finish.named(Finish.filename(),'geojson'))})
btn(box,t('Star top 5','ಮೊದಲ 5 ಗುರುತಿಸಿ'),()=>finish(()=>{marks=new Set(rows.slice(0,5).map(a=>a.c))}))}
function applyData(data,label){customResults();values=data;custom={};demo=false;unit.value=label;saveCopy()}
function dataTools(){page(t('Calculate','ಲೆಕ್ಕಾಚಾರ'));let options={rank:t('Rank · highest first','ಶ್ರೇಣಿ'),mean:t('Difference from mean','ಸರಾಸರಿಯಿಂದ ವ್ಯತ್ಯಾಸ'),share:t('Share of total %','ಒಟ್ಟು ಪಾಲು %'),add:t('Add','ಕೂಡಿ'),multiply:t('Multiply','ಗುಣಿಸಿ'),round:t('Round','ಪೂರ್ಣಾಂಕ'),fill:t('Fill blanks','ಖಾಲಿ ತುಂಬಿ'),clip:t('Cap colours at 5–95%','ಬಣ್ಣ ಮಿತಿ 5–95%')}
if(real())Object.assign(options,{avg:t('Average across years','ವರ್ಷಗಳ ಸರಾಸರಿ'),change:t('Growth from year %','ವರ್ಷದಿಂದ ಬೆಳವಣಿಗೆ %'),delta:t('Change from year','ವರ್ಷದಿಂದ ವ್ಯತ್ಯಾಸ')})
let op=pick(t('Method','ವಿಧಾನ'),options),val=field(t('Value','ಮೌಲ್ಯ'),1,'number'),ys=years(),year=pick(t('Reference','ಹೋಲಿಕೆ'),Object.fromEntries(ys.map(v=>[v,v])),selection?.r||ys[0]);op.onchange=()=>{val.parentNode.hidden=!['fill','multiply','add'].includes(op.value);year.parentNode.hidden=!['change','delta'].includes(op.value)};op.onchange()
hint(t('Creates custom values for the displayed areas. Growth skips zero baselines. Year averages use available years with matching boundaries.','ಪ್ರದರ್ಶಿತ ಪ್ರದೇಶಗಳಿಗೆ ಸ್ವಂತ ಮೌಲ್ಯಗಳು. ಬೆಳವಣಿಗೆಗೆ ಶೂನ್ಯ ಆಧಾರ ಬಳಸುವುದಿಲ್ಲ. ಲಭ್ಯವಿರುವ ಒಂದೇ ಗಡಿಯ ವರ್ಷಗಳ ಸರಾಸರಿ.'))
btn(box,t('Apply','ಅನ್ವಯಿಸಿ'),()=>{let rows=sorted(),v=rows.map(a=>values[a.c]),sum=v.reduce((a,b)=>a+b,0),k=op.value,r=+val.value,out={}
if(!v.length&&k!=='fill'||k==='share'&&!sum)return alert(t('No usable values','ಮಾಹಿತಿ ಲಭ್ಯವಿಲ್ಲ'))
if(k==='clip')return finish(()=>{$('scaleState').value=JSON.stringify({...JSON.parse($('scaleState').value||'{}'),method:'smooth',floor:String(v[Math.floor(v.length*.95)]),ceil:String(v[Math.floor(v.length*.05)])})})
let ranks=new Map(v.map((x,i)=>[x,i+1]).reverse())
for(let a of shown()){let x=values[a.c],z
if(k==='avg'){let vs=ys.map(y=>byYear(y,a)).filter(Number.isFinite);z=vs.reduce((a,b)=>a+b,0)/vs.length}
else if(['change','delta'].includes(k)){let b=byYear(year.value,a),d=byYear(selection.y,a);if(b!=null&&d!=null)z=k==='change'?b?(d-b)/Math.abs(b)*100:NaN:d-b}
else if(k==='fill')z=x??r
else if(x!=null)z=({rank:ranks.get(x),mean:x-sum/v.length,share:x/sum*100,add:x+r,multiply:x*r,round:Math.round(x)})[k]
if(Number.isFinite(z))out[a.c]=+z.toFixed(5)}
if(!Object.keys(out).length)return alert(t('No matching data','ಮಾಹಿತಿ ಇಲ್ಲ'))
let label=['delta','change'].includes(k)?selection.y+' / '+year.value+(k==='change'?' (%)':' Δ'):k==='avg'?options[k]+' '+ys[0]+'–'+ys.at(-1):options[k]
finish(()=>applyData({...Object.fromEntries(features.filter(a=>!matches(a)&&values[a.c]!=null).map(a=>[a.c,values[a.c]])),...out},label))},'go')}
function years(){return real()?Object.keys(catalog[key][selection.name]).filter(y=>(key!=='IMD'||groupFor(y)===imdEra)&&Object.values(catalog[key][selection.name][y]).some(r=>r[selection.i]!=null)):[]}
function byYear(y,a){return catalog[key][selection.name][y]?.[a.c]?.[selection.i]}
function spreadsheet(){page(t('Spreadsheet','ಸ್ಪ್ರೆಡ್‌ಶೀಟ್'));hint(t('First row = headers. Choose a name or code and one numeric column. Blank cells stay empty.','ಮೊದಲ ಸಾಲು ಶೀರ್ಷಿಕೆ. ಹೆಸರು ಅಥವಾ ಕೋಡ್ ಮತ್ತು ಮೌಲ್ಯದ ಕಾಲಂ ಆರಿಸಿ.'))
let f=field('',null,'file');f.accept='.xlsx,.csv,.tsv';let body=el('div',box);f.onchange=async()=>{let file=f.files[0];if(!file)return
try{body.textContent='…';let sheets=[]
if(/xlsx$/i.test(file.name)){await script('exceljs.min');let wb=new ExcelJS.Workbook();await wb.xlsx.load(await file.arrayBuffer());for(let ws of wb.worksheets){let rows=[];ws.eachRow(r=>rows.push(r.values.slice(1).map(v=>v?.result??v?.text??v)));if(rows.length>1)sheets.push([ws.name,rows])}}
else{let rows=(await file.text()).replace(/^\uFEFF/,'').trim().split(/\r?\n/).map(s=>s.split(/\t|,(?=(?:[^"]*"[^"]*")*[^"]*$)/).map(x=>x.replace(/^"|"$/g,'').replaceAll('""','"')));sheets.push([file.name,rows])}
body.replaceChildren();let sheet=pick('',sheets.map(s=>s[0]),0,body),panel=el('div',body)
let dict=new Map();for(let a of features)for(let n of new Set([a.n,labelFor(a),a.c])){let k=String(n).trim().toLowerCase();dict.set(k,dict.has(k)&&dict.get(k)!==a?null:a)}
sheet.onchange=()=>{panel.replaceChildren();let [head,...data]=sheets[sheet.value][1],cols=Array.from(head,(n,i)=>String(n||'#'+(i+1))),id=pick(t('Name / code','ಹೆಸರು / ಕೋಡ್'),cols,0,panel),val=pick(t('Value','ಮೌಲ್ಯ'),cols,1,panel),preview=el('div',panel)
function check(){let out={},bad=[],dup=new Set();for(let row of data){let n=String(row[id.value]??'').trim(),a=dict.get(n.toLowerCase()),v=String(row[val.value]??'').trim().replaceAll(',','');if(!v)continue;if(!a||!Number.isFinite(+v)){bad.push(n);continue}if(a.c in out)dup.add(a.c);out[a.c]=+v}
for(let k of dup)delete out[k];preview.replaceChildren();let size=Object.keys(out).length;stat(t('Matched','ಹೊಂದಿಕೆ'),size,preview);stat(t('Duplicates skipped','ನಕಲು ಬಿಟ್ಟಿದೆ'),dup.size,preview);stat(t('Unmatched / invalid','ಹೊಂದದ ಸಾಲುಗಳು'),bad.length,preview);el('small',preview,bad.slice(0,8).join(', '));if(size)btn(preview,t('Replace data','ಮಾಹಿತಿ ಬದಲಿಸಿ'),()=>finish(()=>applyData(out,cols[val.value])),'go')}
id.onchange=val.onchange=check;check()};sheet.onchange()
}catch(e){body.textContent=t('Cannot read file. Try CSV.','ಕಡತ ಓದಲಾಗಿಲ್ಲ. CSV ಬಳಸಿ.')}}}
function polygon(r){let rings=r.map(line=>{let pts=line.map(([x,y])=>[x/P.mult,y/P.mult]);if(String(pts.at(-1))!==String(pts[0]))pts.push(pts[0]);return [pts]})
return {type:'Feature',properties:{},geometry:{type:'MultiPolygon',coordinates:rings}}}
function extract(g){if(!g)return [];let lines=g.type==='Polygon'?g.coordinates:g.type==='MultiPolygon'?g.coordinates.flat():[];return lines.map(l=>l.map(([x,y])=>[+x,+y])).filter(l=>{let b=bounds(l);return l.length>=3&&b[2]>0&&b[3]>0&&l.every(([x,y])=>Math.abs(x)<=180&&Math.abs(y)<=90)})}
async function newGeo(name,rows,data={}){
if(!rows.length||rows.length>15000)throw Error('geometry');checkpoint();geo={id:'custom-'+crypto.randomUUID(),name,rows};await openMap('CustomGeo');if(level==='CustomGeo'&&key===geo.id){values=data;demo=false;table();draw();checkpoint()}}
function importGeo(){page(t('Open boundaries','ಗಡಿ ಕಡತ'),null);hint(t('GeoJSON, KML or zipped shapefile · WGS84 polygons. Files stay in this browser.','GeoJSON, KML ಅಥವಾ ZIP ಶೇಪ್‌ಫೈಲ್ · WGS84 ಬಹುಭುಜಗಳು. ಕಡತ ನಿಮ್ಮ ಸಾಧನದಲ್ಲೇ ಇರುತ್ತದೆ.'))
let file=field('',null,'file');file.accept='.geojson,.json,.kml,.zip';let body=el('div',box)
file.onchange=async()=>{let f=file.files[0];if(!f)return;body.textContent='…';try{await script('geotools');let obj=/zip$/i.test(f.name)?await geoTools.shp(await f.arrayBuffer()):/kml$/i.test(f.name)?geoTools.kml(new DOMParser().parseFromString(await f.text(),'application/xml')):JSON.parse(await f.text())
let rows=[obj].flat().flatMap(o=>o.features||[o]).map(o=>({p:o.properties||{},r:extract(o.geometry||o)})).filter(a=>a.r.length);if(!rows.length)throw Error()
body.replaceChildren();let opts=['—',...Object.keys(rows[0].p)],n=pick(t('Name','ಹೆಸರು'),opts,Math.max(0,opts.findIndex(v=>/name/i.test(v))),body),v=pick(t('Value','ಮೌಲ್ಯ'),opts,0,body)
btn(body,t('Open','ತೆರೆಯಿರಿ')+' · '+rows.length,()=>{let out={},a=rows.map(({p,r},i)=>{let c='G'+(i+1),x=p[opts[v.value]];if(+v.value&&x!=null&&String(x).trim()&&Number.isFinite(+x))out[c]=+x;return {c,n:String(p[opts[n.value]]||c).slice(0,90),r}});dlg.close();return newGeo(f.name.replace(/\.[^.]+$/,''),a,out)},'go')}catch{body.textContent=t('No readable polygons. Check projection and file type.','ಬಹುಭುಜಗಳು ಸಿಗಲಿಲ್ಲ. ಕಡತ ಪರಿಶೀಲಿಸಿ.')}}}
function geometry(){page(t('Draw & combine','ಚಿತ್ರಿಸಿ ಮತ್ತು ಸೇರಿಸಿ'));let active=shown()
hint(t('Tap a pin or a sequence of points. Finish to add a line, or use the last line as a polygon.','ಬಿಂದುಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ. ಕೊನೆಯ ರೇಖೆಯನ್ನು ಬಹುಭುಜವಾಗಿಯೂ ಬಳಸಬಹುದು.'))
let name=field('');name.placeholder=t('Optional label','ಹೆಸರು');let color=field(t('Line colour','ರೇಖೆಯ ಬಣ್ಣ'),S.accent||'#b32148','color'),row=pair()
btn(row,t('Draw','ಚಿತ್ರಿಸಿ'),()=>tap('line',null,d=>{if(d.pts.length)finish(()=>{(S.lines??=[]).push({pts:d.pts,color:color.value,name:name.value})})}))
let last=S.lines?.at(-1)
if(last)btn(row,t('Remove last','ಕೊನೆಯದು ಅಳಿಸಿ'),()=>finish(()=>S.lines.pop()))
hint(t('Create an editable copy. Geometry is approximate. Merged and split areas start without values.','ಸಂಪಾದಿಸಬಹುದಾದ ಪ್ರತಿ ರಚಿಸಿ. ಅಂದಾಜು ಗಡಿಗಳು. ಹೊಸ ಪ್ರದೇಶಗಳಿಗೆ ಮೌಲ್ಯಗಳಿಲ್ಲ.'))
let op=pick(t('Action','ಕ್ರಿಯೆ'),{copy:t('Copy visible areas','ಪ್ರದೇಶಗಳ ಪ್ರತಿ'),merge:t('Merge visible areas','ಪ್ರದೇಶಗಳನ್ನು ಸೇರಿಸಿ'),buffer:t('Buffer one area','ಸುತ್ತಲಿನ ವಲಯ'),near:t('Find neighbours','ನೆರೆಯ ಪ್ರದೇಶಗಳು'),...(last?{radius:t('Radius from last pin','ಕೊನೆಯ ಬಿಂದುವಿನಿಂದ ತ್ರಿಜ್ಯ')}:{}),...(last?.pts.length>=3?{shape:t('Last drawing','ಕೊನೆಯ ಚಿತ್ರ'),split:t('Split by drawing','ಚಿತ್ರದಿಂದ ವಿಭಜಿಸಿ')}: {})})
let target=pick(t('Area','ಪ್ರದೇಶ'),active.map(labelFor),0),radius=field(t('Distance (km)','ದೂರ (ಕಿ.ಮೀ.)'),10,'number')
op.onchange=()=>{target.parentNode.hidden=!['buffer','near','split'].includes(op.value);radius.parentNode.hidden=!['buffer','radius'].includes(op.value)};op.onchange()
btn(box,t('Create copy','ಪ್ರತಿ ರಚಿಸಿ'),async()=>{await script('geotools');let g=geoTools,a=active[target.value],f=polygon(a.r),k=op.value,rows=[],out={},label=name.value||t('Custom map','ಸ್ವಂತ ನಕ್ಷೆ')
function add(r,n,v){if(!r.length)throw Error();let c='G'+(rows.length+1);rows.push({c,n,r});if(v!=null&&!demo)out[c]=v}
function collection(features){return {type:'FeatureCollection',features}}
function drawPoly(){return {type:'Feature',properties:{},geometry:{type:'Polygon',coordinates:[[...last.pts,last.pts[0]]]}}}
if(k==='copy'||k==='near'){for(let b of active)if(k==='copy'||a===b||g.booleanIntersects(f,polygon(b.r)))add(extract(polygon(b.r).geometry),labelFor(b),values[b.c])}
else if(k==='split'){let fc=collection([f,drawPoly()]);for(let [i,part] of [g.intersect(fc),g.difference(fc)].entries())add(extract(part?.geometry),labelFor(a)+' '+(i+1))}
else{if(k==='merge'&&active.length>500)return alert(t('Select up to 500 areas.','500 ಪ್ರದೇಶಗಳವರೆಗೆ ಆಯ್ಕೆ ಮಾಡಿ.'))
let part=k==='merge'?(active.length===1?f:g.union(collection(active.map(b=>polygon(b.r))))):k==='shape'?drawPoly():k==='radius'?g.circle(last.pts.at(-1),Math.abs(+radius.value)):g.buffer(f,+radius.value);add(extract(part?.geometry),label)}
dlg.close();await newGeo(label,rows,out)},'go')}
function projectRow(row,item){let star=pref('star.'+item.id,'0')==='1',b=row.querySelector('b');if(star)b.prepend('★ ');let folder=pref('folder.'+item.id,'');if(folder)row.querySelector('small').prepend(folder+' · ')
let last=row.lastElementChild,more=btn(row,'•••',()=>{page(item.name,null);btn(box,star?t('Unstar','ನಕ್ಷತ್ರ ತೆಗೆಯಿರಿ'):t('Favourite','ಮೆಚ್ಚಿನದು'),()=>{remember('star.'+item.id,star?'0':'1');dlg.close();showProjects()})
btn(box,t('Save project backup · ZIP','ಯೋಜನೆಯ ಪ್ರತಿ · ZIP'),async()=>{
 let name=prompt(t('Backup name','ಕಡತದ ಹೆಸರು'),item.name);if(!name)return
 await script('geotools')
 let bytes=geoTools.zipSync({'project.json':geoTools.strToU8(JSON.stringify({app:'Karnataka Map Studio',version:'1.5',name:item.name,project:JSON.parse(item.data)}))})
 download(new Blob([bytes],{type:'application/zip'}),Finish.named(name,'zip'))
})
btn(box,t('Duplicate','ಪ್ರತಿ ರಚಿಸಿ'),async()=>{await db('put',{...item,id:crypto.randomUUID(),time:Date.now(),name:item.name+t(' copy',' ಪ್ರತಿ')});dlg.close();showProjects()})
let fld=field(t('Folder','ಫೋಲ್ಡರ್'),folder);btn(box,t('Save folder','ಫೋಲ್ಡರ್ ಉಳಿಸಿ'),()=>{remember('folder.'+item.id,fld.value.trim());dlg.close();showProjects()})
btn(box,t('Delete','ಅಳಿಸಿ'),()=>{dlg.close();last.click()})});last.replaceWith(more);more.ariaLabel=t('Project options','ಯೋಜನೆಯ ಆಯ್ಕೆಗಳು')}
function categories(){
 const title=t('Category colours','ವರ್ಗದ ಬಣ್ಣಗಳು')
 page(title);checkpoint()
 const palette=['#167467','#ea9323','#7165c4','#ce4063','#157dbb','#92ae31','#a44118','#de77ba','#21487c','#058f9b','#69452d','#e7bb26','#51365e','#669ac9','#ff7051','#475d40']
 const group=i=>({name:t('Group ','ಗುಂಪು ')+(i+1),color:palette[i]})
 let draft=structuredClone(S.cats||{title:'',legend:true,groups:palette.slice(0,6).map((_,i)=>group(i)),assigned:{}}),{groups,assigned}=draft,at=Math.max(0,Math.min(draft.active||0,groups.length-1)),limit=120
 hint(t('Choose a group and tick its areas. Use your own language, religion or other labels. Values stay unchanged.','ಗುಂಪನ್ನು ಆರಿಸಿ ಪ್ರದೇಶಗಳನ್ನು ಗುರುತಿಸಿ. ಭಾಷೆ, ಧರ್ಮ ಅಥವಾ ಬೇರೆ ಹೆಸರು ಬಳಸಿ. ಮೌಲ್ಯಗಳು ಬದಲಾಗುವುದಿಲ್ಲ.'))
 let styles=groups.map((_,i)=>S.patterns?.['group'+i])
 let showKey=field(t('Show category legend','ವರ್ಗ ಸೂಚಿ ತೋರಿಸಿ'),draft.legend??legend.checked,'checkbox')
 let name=field(t('Legend title','ಸೂಚಿ ಶೀರ್ಷಿಕೆ'),categoryHeading(draft));name.maxLength=48
 name.placeholder=t('Optional · leave blank for no title','ಶೀರ್ಷಿಕೆ ಬೇಡವಾದರೆ ಖಾಲಿ ಬಿಡಿ')
 name.parentElement.hidden=!showKey.checked
 showKey.onchange=()=>{name.parentElement.hidden=!showKey.checked;commit()}
 let sel=pick(t('Group','ಗುಂಪು'),{},0),row=pair(),label=field(t('Name','ಹೆಸರು'),'','text',row),color=field(t('Colour','ಬಣ್ಣ'),'','color',row)
 color.dataset.category="1";label.maxLength=36
 let actions=pair(),add=btn(actions,t('+ Group','+ ಗುಂಪು'),()=>{at=groups.length;groups.push(group(at));sync();commit()}),remove=btn(actions,t('Remove group','ಗುಂಪು ತೆಗೆದುಹಾಕಿ'),()=>{
 styles.splice(at,1);groups.splice(at,1);for(let k in assigned)if(assigned[k]===at)delete assigned[k];else if(assigned[k]>at)assigned[k]--
 at=Math.min(at,groups.length-1);sync();commit()})
 let find=field('',null,'search');find.placeholder=t('Find an area','ಪ್ರದೇಶ ಹುಡುಕಿ')
 let tools=pair(),roll=el('div',box,null,'roll'),areas=shown().map(a=>[code(a),labelFor(a),indiaContext(a)||''])
 roll.style.maxHeight='32vh';roll.style.overflow='auto'
 const matches=()=>areas.filter(a=>a.join(' ').toLowerCase().includes(find.value.toLowerCase().trim()))
 btn(tools,t('Assign filtered','ಆಯ್ಕೆ ಸೇರಿಸಿ'),()=>{for(let [k] of matches())assigned[k]=at;render();commit()})
 btn(tools,t('Clear filtered','ಆಯ್ಕೆ ತೆರವು'),()=>{for(let [k] of matches())delete assigned[k];render();commit()})
 function render(){
  roll.replaceChildren();let f=matches()
  for(let [k,n,context] of f.slice(0,limit)){
   let l=el('label',roll),a=field('',assigned[k]===at,'checkbox',l),b=el('span',l,n+(context?' · '+context:''))
   function paint(){let g=groups[assigned[k]];b.style.borderLeft='8px solid '+(g?.color||'#dae2e9');b.style.paddingLeft='8px';b.textContent=n+(context?' · '+context:'')+(g?' · '+g.name:'')}
   a.onchange=()=>{if(a.checked)assigned[k]=at;else delete assigned[k];paint();commit()};paint()
  }
  if(f.length>limit)btn(roll,t('More','ಇನ್ನಷ್ಟು'),()=>{limit+=120;render()})
 }
 function sync(){sel.replaceChildren(...groups.map((g,i)=>new Option(g.name,i)));sel.value=at;label.value=groups[at].name;color.value=groups[at].color;add.disabled=groups.length===palette.length;remove.disabled=groups.length===1;render()}
 sel.onchange=()=>{at=+sel.value;sync()}
 label.oninput=()=>{sel.options[at].textContent=groups[at].name=label.value.trim()||group(at).name;commit()}
 name.oninput=()=>commit()
 label.onchange=render
 color.oninput=()=>{groups[at].color=color.value;groups[at].ramp=color.selectedRamp||null;color.selectedRamp=null;render();commit()}
 find.oninput=()=>{limit=120;render()}
 hint(t('Changes save automatically in My Projects.','ಬದಲಾವಣೆಗಳು ನನ್ನ ಯೋಜನೆಗಳಲ್ಲಿ ಸ್ವಯಂ ಉಳಿಯುತ್ತವೆ.'))
 let end=pair()
 function commit(enabled=true){
  draft.active=at;draft.enabled=enabled;draft.title=name.value.trim();draft.legend=showKey.checked;draft.customTitle=true
  S.cats=draft
  if(S.patterns)palette.forEach((_,i)=>{if(styles[i])S.patterns["group"+i]=styles[i];else delete S.patterns["group"+i]})
  draw();checkpoint()
 }
 function save(enabled){commit(enabled);dlg.close();table();draw()}
 btn(end,t('Use value colours','ಮೌಲ್ಯದ ಬಣ್ಣಗಳು'),()=>save(false))
 btn(end,t('Apply groups','ಗುಂಪು ಅನ್ವಯಿಸಿ'),()=>save(true),'primary')
 sync()
}
function menu(){if(!features.length)return;page(t('Tools','ಸಾಧನಗಳು'),null);let m=el('div',box,null,'menu')
for(let [title,fn] of [[customLabel(),()=>choose()],[t('Category colours','ವರ್ಗದ ಬಣ್ಣಗಳು'),categories],[t('Spreadsheet','ಸ್ಪ್ರೆಡ್‌ಶೀಟ್'),spreadsheet],[t('Map check','ನಕ್ಷೆ ಪರಿಶೀಲನೆ'),inspectMap],[t('Help & Feedback','ಸಹಾಯ ಮತ್ತು ಪ್ರತಿಕ್ರಿಯೆ'),()=>{dlg.close();Finish.feedback()}]])btn(m,title,fn)
let more=el('details',box,null,'fold');el('summary',more,t('Advanced','ಹೆಚ್ಚಿನ ಆಯ್ಕೆಗಳು'))
let items=el('div',more,null,'menu')
for(let [title,fn] of [[t('Numbers & charts','ಅಂಕಿ ಮತ್ತು ಚಾರ್ಟ್'),design],[t('Calculate','ಲೆಕ್ಕಾಚಾರ'),dataTools],[t('Draw & combine','ಚಿತ್ರಿಸಿ ಮತ್ತು ಸೇರಿಸಿ'),geometry]])btn(items,title,fn)}
models.World=['World','Natural Earth','#def8f0','#136861','Country','Lagoon'];mapKn.World='ವಿಶ್ವ'
models.CustomGeo=['Custom map','Local polygons','#def8f0','#136861','Area','Lagoon'];mapKn.CustomGeo='ಸ್ವಂತ ನಕ್ಷೆ'
levels.add(new Option('World','World'));let cOpt=new Option('Custom map','CustomGeo');cOpt.hidden=true;levels.add(cOpt)
let tools=btn($('projectBar'),'',menu);tools.id='toolBtn';$('saveStatus').before(tools)
let start=el('div');start.id='studioStart';$('cards').before(start)
let quick=btn(start,'',async()=>{await openMap('District');if(key==='District'){let recent=JSON.parse(pref('lastDistrictSelection','[]'));choose(new Set(ids.size?ids:features.map(code).filter(k=>recent.includes(k))))}},'studioBtn')
let extra=btn(start,'',()=>{page(t('More maps','ಮತ್ತಷ್ಟು ನಕ್ಷೆಗಳು'),null);btn(box,t('Open a boundary file','ಗಡಿ ಕಡತ ತೆರೆಯಿರಿ'),importGeo);btn(box,t('World · countries','ವಿಶ್ವ · ದೇಶಗಳು'),()=>{dlg.close();return openMap('World')});hint(t('India from Survey of India district boundaries. Other countries from Natural Earth.','ಭಾರತದ ಗಡಿಗಳು ಭಾರತೀಯ ಸರ್ವೇಕ್ಷಣ ಇಲಾಖೆಯಿಂದ. ಇತರ ದೇಶಗಳು ನ್ಯಾಚುರಲ್ ಅರ್ಥ್‌ನಿಂದ.'))},'studioBtn')
let bin=btn($('portfolio'),'',async()=>{page(t('Recently deleted','ಇತ್ತೀಚೆಗೆ ಅಳಿಸಿದ್ದು'),null);for(let i of (await db('getAll')).filter(i=>i.deleted)){let p=pair();el('span',p,i.name);btn(p,t('Restore','ಮರುಸ್ಥಾಪಿಸಿ'),async()=>{delete i.deleted;await db('put',i);dlg.close();showProjects()});btn(p,t('Erase','ಅಳಿಸಿ'),async()=>{if(confirm(t('Permanently erase this project?','ಶಾಶ್ವತವಾಗಿ ಅಳಿಸುವುದೇ?'))){await db('delete',i.id);dlg.close();showProjects()}})}},'studioBtn')
$('shelf').before(bin);bin.hidden=true
function countBin(count){bin.hidden=!count;bin.textContent=t('Recently deleted','ಇತ್ತೀಚೆಗೆ ಅಳಿಸಿದ್ದು')+' · '+count}
let filter=field('',null,'search',$('portfolio'));$('shelf').before(filter)
filter.oninput=()=>{for(let row of $('shelf').children)row.hidden=!row.textContent.toLowerCase().includes(filter.value.toLowerCase())}
function translate(){tools.textContent=t('Tools','ಸಾಧನಗಳು');quick.textContent='+ '+customLabel();extra.textContent=t('More maps','ಇನ್ನಷ್ಟು ನಕ್ಷೆಗಳು');filter.placeholder=t('Search projects or folders','ಯೋಜನೆಗಳು ಅಥವಾ ಫೋಲ್ಡರ್ ಹುಡುಕಿ');levels.querySelector('[value=World]').textContent=t('World','ವಿಶ್ವ');cOpt.textContent=customLabel()}
window.updateToolLanguage=translate;translate();mapLanguage.addEventListener('change',translate)
return {brandKit,categories,loading,selectionStatus,countBin,anchor,state:()=>S,restore,allow,clear,subset,project:projectMap,fill,hide,number,breaks,overlay,widgets,background,projectRow,get geo(){return geo},set geo(g){geo=g}}
})()
