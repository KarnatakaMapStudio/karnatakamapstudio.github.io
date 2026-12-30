'use strict';
const Finish=(()=>{
const el=(tag,p,text)=>{let a=document.createElement(tag);if(p)p.append(a);if(text!=null)a.textContent=text;return a}
const t=tr,D=()=>Studio.state(),fonts={'':t('Same as name','ಹೆಸರಿನಂತೆ'),Manrope:'Manrope',Inter:'Inter',Jakarta:'Plus Jakarta Sans',Anek:'Anek Kannada'}
let labels=[],fields={},initial={},act,scaleObj,used=new Set(),lastTarget
function words(a,s){let [en,ka]=s.split('|');labels.push([a,en,ka||en]);a.textContent=t(en,ka||en)}
function group(p,s){let g=el('details',p);g.className='fine';words(el('summary',g),s);return g}
function input(p,id,label,v,opts,min,max,step=1){
 let l=el('label',p);l.className='center';words(el('span',l),label)
 let a=el(typeof opts==='object'?'select':'input',l);a.className='push'
 if(typeof opts==='object'){for(let [k,n] of Object.entries(opts)){let o=el('option',a);o.value=k;words(o,String(n))}}
 else{a.type=opts||'number';if(min!=null){a.min=min;a.max=max;a.step=step}}
 if(a.type==='checkbox')a.checked=v;else a.value=v
 if(id){a.id='fx'+id;fields[id]=a;initial[a.id]=v}
 return a
}
const read=a=>a.type==='checkbox'?a.checked:a.type==='number'||a.type==='range'?Math.min(+a.max,Math.max(+a.min,+a.value)):a.value
const get=id=>read(fields[id])
function button(p,s,fn){let a=el('button',p);a.className='studioBtn';a.type='button';words(a,s);a.onclick=fn;return a}
const lineOptions={solid:'Solid|ಘನ',dots:'Dotted|ಚುಕ್ಕೆ',dash:'Dashed|ಗೆರೆ',double:'Double|ಎರಡು ಗೆರೆ'}
Object.assign(lineOptions,{dashdot:'Dash and dot|ಗೆರೆ ಮತ್ತು ಚುಕ್ಕೆ',long:'Long dash|ಉದ್ದ ಗೆರೆ',none:'None|ಯಾವುದೂ ಇಲ್ಲ'})
for(let k of ['double','dashdot','long','none']){let o=el('option',lineType);o.value=k;words(o,lineOptions[k])}
let edges=group(stylePanel,'Boundary details|ಗಡಿಯ ವಿವರಗಳು')
lineType.closest('label').after(edges)
input(edges,'gap','Dot / dash spacing|ಅಂತರ',4,'number',.5,80,.5)
input(edges,'dash','Dash length|ಗೆರೆಯ ಉದ್ದ',7,'number',1,100)
let marksBox=group(starInk.closest('.soft'),'Highlight settings|ಗುರುತಿನ ವಿನ್ಯಾಸ')
input(marksBox,'auto','Automatic|ಸ್ವಯಂ','',{ '':'Off|ಬೇಡ',hi:'Highest|ಗರಿಷ್ಠ',lo:'Lowest|ಕನಿಷ್ಠ',both:'Both|ಎರಡೂ'})
input(marksBox,'markFace','Font|ಅಕ್ಷರಶೈಲಿ','',fonts)
input(marksBox,'markSize','Text size %|ಗಾತ್ರ %',100,'number',30,300)
input(marksBox,'markWeight','Weight|ದಪ್ಪ','',{'':'Default|ಮೂಲ',400:400,500:500,600:600,700:700,800:800,900:900})
input(marksBox,'markInk','Custom text colour|ಸ್ವಂತ ಬಣ್ಣ',false,'checkbox')
input(marksBox,'markColor','Text|ಪಠ್ಯ','#152334','color')
input(marksBox,'markEdge','Text outline|ಅಕ್ಷರ ಗಡಿ','#ffffff','color')
input(marksBox,'markHalo','Outline width|ಅಕ್ಷರ ಗಾತ್ರ',0,'number',0,5,.1)
input(marksBox,'markType','Boundary|ಗಡಿ','solid',lineOptions)
input(marksBox,'markWidth','Width|ಅಗಲ',3.5,'number',0,30,.25)
input(marksBox,'markOpacity','Boundary opacity %|ಗಡಿ ಅಪಾರದರ್ಶಕತೆ',100,'range',0,100)
input(marksBox,'markGap','Spacing|ಅಂತರ',4,'number',.5,80,.5)
input(marksBox,'markDash','Dash length|ಗೆರೆಯ ಉದ್ದ',8,'number',1,100)
input(marksBox,'markFill','Fill opacity %|ಬಣ್ಣದ ಅಪಾರದರ್ಶಕತೆ',100,'range',0,100)
let type=group(textPanel,'Label details|ಹೆಸರು ಮತ್ತು ಮೌಲ್ಯ')
$('insideControls').after(type)
 const manage=button(textPanel,'Import & manage fonts|ಅಕ್ಷರಶೈಲಿ ಸೇರಿಸಿ ಮತ್ತು ನಿರ್ವಹಿಸಿ',()=>FontLibrary.open())
 fontSelect.after(manage)
input(type,'fit','Auto-fit values|ಸ್ವಯಂ ಗಾತ್ರ',false,'checkbox')
input(type,'orient','Arrangement|ಜೋಡಣೆ','stack',{stack:'Vertical|ಲಂಬ',row:'Horizontal|ಅಡ್ಡ'})
input(type,'valueFont','Value font|ಅಂಕಿ ಶೈಲಿ','',fonts)
input(type,'valueWeight','Value weight|ಅಂಕಿ ದಪ್ಪ','',{'':'Default|ಮೂಲ',400:400,500:500,600:600,700:700,800:800,900:900})
input(type,'digits','Decimals|ದಶಮಾಂಶ','',{'':'Default|ಮೂಲ',0:0,1:1,2:2,3:3,4:4})
input(type,'group','Thousands separators|ಸಾವಿರ ವಿಭಜನೆ','',{'':'Default|ಮೂಲ',india:'1,23,456',global:'123,456',none:'123456'})
input(type,'unit','Unit|ಘಟಕ','',{'':'Default|ಮೂಲ',mm:'mm','%':'%','₹':'₹','°C':'°C'})
input(type,'line','Line spacing %|ಸಾಲಿನ ಅಂತರ',100,'number',20,400)
input(type,'valueDown','Value vertical position|ಮೌಲ್ಯದ ಲಂಬ ಸ್ಥಾನ',10,'range',-40,100)
for(let [k,n] of [['name','Names|ಹೆಸರು'],['val','Values|ಅಂಕಿಗಳು']]){
 let b=group(type,n)
 input(b,k+'Opacity','Opacity %|ಅಪಾರದರ್ಶಕತೆ',100,'range',0,100)
 input(b,k+'Space','Letter spacing (em)|ಅಕ್ಷರ ಅಂತರ',0,'number',-.05,.5,.01)
 input(b,k+'Rotate','Rotation °|ತಿರುಗಿಸಿ',0,'number',-180,180)
 if(k==='name'){input(b,'nameShadow','Shadow|ನೆರಳು',false,'checkbox');input(b,'nameOutline','Outline colour|ಗಡಿ ಬಣ್ಣ','#ffffff','color')}
 input(b,k+'Width','Outline width|ಗಡಿ ಅಗಲ',k==='name'?0:1,'number',0,6,.1)
}
function regionOptions(a,extra={}){
 a.replaceChildren()
 for(let [k,v] of Object.entries(extra))a.add(new Option(v,k))
 for(let f of shown())a.add(new Option(labelFor(f)+' · '+f.c,'r'+f.c))
}
let target=input(type,null,'Reset position|ಸ್ಥಾನ ಮರುಹೊಂದಿಸಿ','',{})
button(type,'Reset label position|ಸ್ಥಾನ ಮರುಹೊಂದಿಸಿ',()=>{if(!target.value)delete D().positions;else if(D().positions)delete D().positions[target.value.slice(1)];draw()})
let paintBox=group(stylePanel,'Region textures & opacity|ಪ್ರದೇಶದ ವಿನ್ಯಾಸ ಮತ್ತು ಅಪಾರದರ್ಶಕತೆ')
$('scaleBox').after(paintBox)
let paintTarget=input(paintBox,null,'Apply to|ಅನ್ವಯಿಸಿ','',{}),controls={}
const patterns=['None|ಯಾವುದೂ ಇಲ್ಲ','Diagonal|ಓರೆ','Horizontal|ಅಡ್ಡ','Vertical|ಲಂಬ','Dots|ಚುಕ್ಕೆ','Crosshatch|ಅಡ್ಡ ಗೆರೆಗಳು','Grid|ಜಾಲ','Zigzag|ಅಂಕುಡೊಂಕು','Waves|ಅಲೆ','Diamond|ವಜ್ರ','Honeycomb|ಜೇನುಗೂಡು','Brick|ಇಟ್ಟಿಗೆ','Grain|ಕಣ','Paper|ಕಾಗದ','Canvas|ಕ್ಯಾನ್ವಾಸ್','Geometric|ಜ್ಯಾಮಿತಿ']
patterns.forEach((name,i)=>{if(i&&i!==4){let o=el('option',texture);o.value='pattern'+i;words(o,name)}})
let wall=group(stylePanel,'Texture settings|ವಿನ್ಯಾಸ ಆಯ್ಕೆಗಳು')
texAlpha.closest('label').after(wall)
input(wall,'wallAuto','Auto colour|ಸ್ವಯಂ ಬಣ್ಣ',true,'checkbox')
input(wall,'wallInk','Texture colour|ವಿನ್ಯಾಸ ಬಣ್ಣ','#295477','color')
input(wall,'wallSize','Size|ಗಾತ್ರ',19,'range',5,96)
input(wall,'wallAngle','Rotation °|ತಿರುಗಿಸಿ °',0,'range',-180,180)
input(wall,'wallWidth','Thickness|ದಪ್ಪ',.65,'range',.2,4,.05)
function background(c){
 if(texture.value==='None')return ''
 let ink=get('wallAuto')?c:get('wallInk'),angle=get('wallAngle'),size=get('wallSize')
 if(texture.value==='Contours'){
 let r=angle*Math.PI/180,k=Math.max(1,size/19),w=(W*Math.abs(Math.cos(r))+H*Math.abs(Math.sin(r)))*k,h=(H*Math.abs(Math.cos(r))+W*Math.abs(Math.sin(r)))*k
 return '<g transform="rotate('+angle+' '+W/2+' '+H/2+')" color="'+ink+'" opacity="'+texAlpha.value/100+'">'+contour.replace('stroke-width=".72"','stroke-width="'+get('wallWidth')*1.1+'"').replace('<svg ','<svg x="'+(W-w)/2+'" y="'+(H-h)/2+'" width="'+w+'" height="'+h+'" ')+'</g>'}
 let kind=texture.value==='Dots'?4:+texture.value.slice(7)
 if(!patterns[kind])return ''
 return '<rect width="100%" height="100%" fill="'+painted('transparent','wall',null,{kind,opacity:+texAlpha.value,alpha:100,ink,size,angle,width:get('wallWidth'),space:0,density:100,mode:'mix'})+'"/>'
}
let rim=group(stylePanel,'Frame settings|ಅಂಚಿನ ಆಯ್ಕೆಗಳು')
frame.closest('label').after(rim)
input(rim,'rimType','Frame style|ಅಂಚಿನ ಶೈಲಿ','rounded',{rounded:'Rounded|ದುಂಡು',solid:'Square|ಚೌಕ',dots:'Dotted|ಚುಕ್ಕೆ',dash:'Dashed|ಗೆರೆ',double:'Double|ಎರಡು ಗೆರೆ',corners:'Corners|ಮೂಲೆಗಳು',diamond:'Diamond|ವಜ್ರ'})
input(rim,'rimAuto','Auto colour|ಸ್ವಯಂ ಬಣ್ಣ',true,'checkbox')
input(rim,'rimInk','Frame colour|ಅಂಚಿನ ಬಣ್ಣ','#17243c','color')
input(rim,'rimWidth','Thickness|ದಪ್ಪ',1.5,'range',.5,10,.5)
input(rim,'rimPad','Inset|ಒಳ ಅಂತರ',18,'range',6,48)
input(rim,'rimAlpha','Opacity %|ಅಪಾರದರ್ಶಕತೆ',20,'range',0,100)
rim.oninput=()=>frame.checked=true
function drawFrame(c){
 if(!frame.checked)return ''
 let type=get('rimType'),d=get('rimPad'),w=get('rimWidth'),out=''
 let box=(n,r=0)=>'<rect x="'+n+'" y="'+n+'" width="'+(W-2*n)+'" height="'+(H-2*n)+'" rx="'+r+'"/>'
 if(type!=='corners')out+=box(d,type==='rounded'?15:0)
 if(type==='double')out+=box(d+w+5)
 if(type==='corners'||type==='diamond')for(let x of [1,-1])for(let y of [1,-1])out+='<g transform="translate('+(x===1?d:W-d)+' '+(y===1?d:H-d)+') scale('+x+' '+y+')"><path d="'+(type==='corners'?'M0 70V0H70':'M0 14L14 0L28 14L14 28ZM0 28L28 0')+'"/></g>'
 return '<g pointer-events="none" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke="'+(get('rimAuto')?c:get('rimInk'))+'" opacity="'+get('rimAlpha')/100+'" stroke-width="'+w+'" stroke-dasharray="'+(type==='dots'?'.01 '+(w*2+3):type==='dash'?w*5+' '+(w*2+3):'none')+'">'+out+'</g>'
}
$('scaleBox').before(button(stylePanel,'Category colours|ವರ್ಗದ ಬಣ್ಣಗಳು',Studio.categories))
const props={kind:['Pattern|ವಿನ್ಯಾಸ','0',patterns],mode:['Fill|ಬಣ್ಣ','mix',{mix:'Colour + texture|ಬಣ್ಣ + ವಿನ್ಯಾಸ',plain:'Texture only|ವಿನ್ಯಾಸ ಮಾತ್ರ'}],ink:['Pattern colour|ವಿನ್ಯಾಸ ಬಣ್ಣ','#17243c','color'],base:['Background|ಹಿನ್ನೆಲೆ','#f6f8fc','color'],opacity:['Texture opacity %|ವಿನ್ಯಾಸ ಅಪಾರದರ್ಶಕತೆ',55,'range',0,100],density:['Density %|ಸಾಂದ್ರತೆ',100,'range',30,250],size:['Size|ಗಾತ್ರ',14,'number',3,120],angle:['Rotation °|ತಿರುಗಿಸಿ',0,'number',-180,180],space:['Spacing|ಅಂತರ',0,'number',0,50],width:['Line thickness|ಗೆರೆಯ ದಪ್ಪ',1.4,'number',.1,10,.1],alpha:['Region opacity %|ಪ್ರದೇಶ ಅಪಾರದರ್ಶಕತೆ',100,'range',0,100]}
for(let [k,p] of Object.entries(props))controls[k]=input(paintBox,null,...p)
function paintEdit(){let p=D().patterns?.[paintTarget.value]||D().patterns?.all
 for(let [k,a] of Object.entries(controls))a.value=p?.[k]??props[k][1]}
paintTarget.onchange=paintEdit
for(let a of Object.values(controls))a.oninput=()=>{if(paintTarget.value)(D().patterns??={})[paintTarget.value]=Object.fromEntries(Object.entries(controls).map(([k,a])=>[k,read(a)]))}
button(paintBox,'Reset this fill|ಈ ವಿನ್ಯಾಸ ತೆರವು',()=>{if(D().patterns)delete D().patterns[paintTarget.value];paintEdit();draw()})
const categoryKey=input(stylePanel,null,'Show category legend|ವರ್ಗ ಸೂಚಿ ತೋರಿಸಿ',true,'checkbox')
const valueRow=legend.closest('label'),categoryRow=categoryKey.closest('label')
valueRow.after(categoryRow)
categoryKey.oninput=()=>{if(D().cats?.enabled){D().cats.legend=categoryKey.checked;checkpoint()}}
function legendVisible(){
 const cats=D().cats
 valueRow.hidden=!!cats?.enabled
 categoryRow.hidden=!cats?.enabled
 if(!cats?.enabled)return legend.checked
 categoryKey.checked=cats.legend??legend.checked
 return categoryKey.checked
}
let ranges=group(stylePanel,'Legend labels & special values|ಬಣ್ಣಪಟ್ಟಿಯ ಹೆಸರುಗಳು')
input(ranges,'legendFont','Legend font|ಸೂಚಿಯ ಅಕ್ಷರಶೈಲಿ','',{...fonts,'':'Same as title|ಶೀರ್ಷಿಕೆಯಂತೆ'})
$('scaleBox').after(ranges)
$('scaleBox').closest('.fold').after(paintBox)
for(let item of [paintBox,artPanel.parentElement])item.name='styleOptions'
button(stylePanel,'Brand & background|ಲೋಗೊ ಮತ್ತು ಹಿನ್ನೆಲೆ',Studio.brandKit)
input(ranges,'zeroOn','Separate zero|ಶೂನ್ಯ ಪ್ರತ್ಯೇಕ',false,'checkbox')
input(ranges,'zero','Zero|ಶೂನ್ಯ','#ffffff','color')
input(ranges,'naOn','Custom missing colour|ಮಾಹಿತಿ ಇಲ್ಲದ ಬಣ್ಣ',false,'checkbox')
input(ranges,'na','No data|ಮಾಹಿತಿ ಇಲ್ಲ','#cbd1da','color')
let rangeNames=el('div',ranges)
let key='',lastLang
function updateLists(s,active){
 scaleObj=s
 let names=s?.names||[],fingerprint=JSON.stringify([level,active.length,active[0]?.c,active.at(-1)?.c,names,kn(),s?.mode,D().cats?.enabled&&D().cats.groups])
 if(fingerprint!==key||lastTarget!==D()){
  key=fingerprint;lastTarget=D()
  let opts={all:t('All areas','ಎಲ್ಲಾ ಪ್ರದೇಶಗಳು')}
  if(D().cats?.enabled)D().cats.groups.forEach((g,i)=>opts["group"+i]=g.name);else if(!s?.smooth)names.forEach((n,i)=>opts['b'+i]=n)
  opts.missing=t('No data','ಮಾಹಿತಿ ಇಲ್ಲ')
  if(get('zeroOn')||s?.split)opts.zero='0'
  let old=paintTarget.value
  regionOptions(paintTarget,opts);if([...paintTarget.options].some(o=>o.value===old))paintTarget.value=old
  regionOptions(target,{'':t('All positions','ಎಲ್ಲಾ ಸ್ಥಾನಗಳು')});paintEdit()
  rangeNames.replaceChildren()
  names.forEach((n,i)=>{let a=input(rangeNames,null,n,D().labels?.[s.mode]?.[i]||'','text');a.maxLength=36;a.oninput=()=>{let obj=D().labels??={};(obj[s.mode]??={})[i]=a.value}})
  if(lastLang!==kn()){for(let [a,en,ka] of labels)a.textContent=t(en,ka);lastLang=kn()}
 }
}
let defs='',tiles=new Map()
function painted(c,id,region,override){
 if(!override){
  const group=String(id).startsWith('group')?D().cats?.groups[+id.slice(5)]:null
  c=gradientURL(group?group.ramp:D().cats?.enabled?null:D().gradients?.[region||id],c)
 }
 let m=D().patterns,p=override||m?.[region]||m?.[id]||m?.all
 if(!p)return c
 if(id==='overlay')p={...p,alpha:100};let base=p.mode==='plain'&&+p.kind?p.base:c
 if(!+p.kind&&+p.alpha===100)return base
 let key=JSON.stringify([base,p]);if(tiles.has(key))return tiles.get(key)
 let i=tiles.size,n='tile'+i,url='url(#'+n+')',u=(p.size+p.space)*100/p.density
 let shape=['','M-3 3L3 -3M0 16L16 0M13 19L19 13','M0 8H16','M8 0V16','','M0 0L16 16M16 0L0 16','M8 0V16M0 8H16','M0 11L8 4L16 11','M0 8Q4 1 8 8T16 8','M8 0L16 8L8 16L0 8Z','M4 0H12L16 8L12 16H4L0 8Z M0 8H-4M16 8H20','M0 4H16M0 12H16M8 4V12M0 0V4M0 12V16M16 0V4M16 12V16','M2 4l1 1M8 2l1 0M14 9l-1 1M3 14l1 -1M7 9l1 -1M10 14l1 0','M1 2l4 1M10 5l4 -1M4 9l6 1M11 14l4 1M1 14l3 -1','M3 0V16M6 0V16M11 0V16M14 0V16M0 3H16M0 6H16M0 11H16M0 14H16','M0 0L16 16V0ZM0 8L8 16H0Z'][p.kind]
 let motif=+p.kind===4?'<circle cx="8" cy="8" r="'+Math.min(7,p.width*1.5)+'" fill="'+p.ink+'"/>':'<path d="'+shape+'" stroke="'+p.ink+'" stroke-width="'+(p.width*16/p.size)+'" fill="none"/>'
 defs+='<pattern id="'+n+'" width="'+u+'" height="'+u+'" patternUnits="userSpaceOnUse" patternTransform="rotate('+p.angle+')"><g opacity="'+p.alpha/100+'"><rect width="'+(u+.03)+'" height="'+(u+.03)+'" fill="'+base+'"/><g opacity="'+p.opacity/100+'" transform="scale('+(p.size/p.density*100/16)+')">'+motif+'</g></g></pattern>'
 tiles.set(key,url);return url
}
function begin(s,active){defs='';tiles.clear();updateLists(s,active)}
function special(v,c){return v===0&&get('zeroOn')?get('zero'):v==null&&get('naOn')?get('na'):c}
function fill(a,c){let cats=D().cats,i=cats?.assigned[a.c];return painted(c,cats?.enabled?(i==null?'missing':'group'+i):scaleObj?.bucket(values[a.c]),'r'+a.c)}
function swatch(c,i){return painted(c,i)}
function label(k,i,v){return D().labels?.[k]?.[i]||v}
function marked(a){let v=values[a.c],m=get('auto');return marks.has(a.c)||v!=null&&((m==='hi'||m==='both')&&v===hi||(m==='lo'||m==='both')&&v===lo)}
function stroke(w,star=false){let kind=star?get('markType'):lineType.value,g=get(star?'markGap':'gap'),d=get(star?'markDash':'dash')
 let pattern={dots:'.01 '+g,dash:d+' '+g,long:2*d+' '+g,dashdot:d+' '+g+' .01 '+g}[kind]
 return ' stroke-opacity="'+(kind==='none'?0:(star?get('markOpacity'):+lineAlpha.value)/100)+'" stroke-linecap="round" '+(pattern?'stroke-dasharray="'+pattern+'" ':'')}
function extra(i,w,star){

 let result=lineType.value==='double'&&w?'<path pointer-events="none" d="'+features[i].path+'" stroke="white" stroke-opacity="'+lineAlpha.value/100+'" stroke-width="'+w*.36+'" fill="none"/>':''
 if(star){let width=get('markWidth'),path='<path pointer-events="none" stroke-linejoin="round" fill="none" d="'+features[i].path+'" '
 result+=path+stroke(width,true)+'stroke="'+starInk.value+'" stroke-width="'+width+'"/>'
 if(get('markType')==='double')result+=path+'stroke="white" stroke-opacity="'+get('markOpacity')/100+'" stroke-width="'+width*.36+'"/>'}
 return result
}
function number(v,x){
 if(v==null)return ''
 let decimals=get('digits'),sep=get('group'),u=get('unit')
 if(!u&&decimals===''&&!sep)return x
 let n=decimals===''?numFormat.value==='fixed'||percent()?2:null:+decimals
 let fmt={useGrouping:sep?sep!=='none':numFormat.value!=='plain',minimumFractionDigits:n??0,maximumFractionDigits:n??4}
 let out=(real()&&selection.r&&v>0?'+':'')+v.toLocaleString(sep==='global'?'en-US':'en-IN',fmt)
 if(D().digits)out=out.replace(/[0-9]/g,i=>'೦೧೨೩೪೫೬೭೮೯'[i])
 return numPrefix.value+(u==='₹'?u:'')+out+(u==='₹'?'':u||(percent()?selection.r?' pp':'%':''))+numSuffix.value
}
function face(value,star){return (star&&get('markFace'))||(value&&get('valueFont'))||fontSelect.value}
function placeLabel(a,choices,show,v,limit,edge){
 let star=marked(a),factor=star?get('markSize')/100:1,side=get('orient')==='row'&&show&&choices[0].length
 let auto=get('fit')||uniform.value==='Off',base=Math.min(limit,limit===20?12:limit===22?15:limit*.74)*factor
 let valueSize=base*numberScale.value/100,nameSize=uniform.value==='On'?valueSize:base*fontSize.value/115
 const shared=equalLabels.checked
 if(shared){auto=true;valueSize=nameSize=limit;base=Math.min(base,nameSize)}
 let [cx,cy]=Studio.anchor(a),best=null,score=-Infinity
 function measure(str,value){
  let k=value?'val':'name',font=face(value,star),weight=+(star&&get('markWeight')||value&&get('valueWeight')||(value?boldNums.value==='Off'?450:boldNums.value==='On'?900:800:nameWeight.value))
  let row=measureLine(str,weight,value,font),space=get(k+'Space'),angle=get(k+'Rotate'),r=angle*Math.PI/180
  let width=Math.max(.2,row.width+space*Array.from(str).length)+(value&&badge.checked?.34:.09),height=Math.max(.36,row.up+row.down)+.18
  return {...row,star,font,space,angle,w:Math.abs(width*Math.cos(r))+Math.abs(height*Math.sin(r)),h:Math.abs(height*Math.cos(r))+Math.abs(width*Math.sin(r))}
 }
 let val=show?measure(String(v),true):null
 for(let words of side?[choices[0].length?[choices[0].join(' ')]:[]]:choices){
  let rows=words.map(s=>measure(s,false)),gap=base*Math.max(.025,.19*get('line')/100+(val&&words.length&&!side?get('valueDown')/100:0)),nw=Math.max(0,...rows.map(r=>r.w)),nh=rows.reduce((s,r)=>s+r.h,0)
  for(let [x,y,w,h] of a.rooms){
   let rw=w-edge-1,rh=h-edge-1;if(rw<=0||rh<=0)continue
   let vs=val?valueSize:0,ns=nameSize
   let roomGap=gap
   if(shared){
    const width=side?nw+(val?.w||0)+gap/nameSize:Math.max(nw,val?.w||0)
    const height=side?Math.max(nh,val?.h||0):nh+(val?.h||0)+gap/nameSize*Math.max(0,rows.length-(val?0:1))
    ns=Math.min(nameSize,rw/width,rh/height)
    if(val)vs=ns
    roomGap*=ns/nameSize
   }else if(auto&&val){let ratio=Math.min(1,rw/(side?nw*ns+gap+val.w*vs:Math.max(nw*ns,val.w*vs)),rh/(side?Math.max(nh*ns,val.h*vs):nh*ns+val.h*vs+gap*rows.length));vs*=ratio;ns*=ratio}
   let vw=val?val.w*vs:0,vh=val?val.h*vs:0
   if(vw>rw+.001||vh>rh+.001)continue
   let gaps=roomGap*Math.max(0,rows.length-(show?0:1))
   if(rows.length&&!shared)ns=Math.min(ns,(rw-(side?vw+gap:0))/nw,(rh-(side?0:vh+gaps))/nh)
   if(uniform.value==='On'&&val&&ns<vs-.001)continue
   let visible=(shared||ns>=Math.min(3,nameSize*.35))&&rows.length
   if(!visible&&!val)continue
   let tw=visible?nw*ns:0,th=visible?nh*ns+roomGap*(rows.length-1):0,join=visible&&val?roomGap:0
   let bw=side?tw+join+vw:Math.max(tw,vw),bh=side?Math.max(th,vh):th+join+vh
   let ax=Math.max(0,(rw-bw)/2),ay=Math.max(0,(rh-bh)/2)
   let tx=Math.min(x+ax,Math.max(x-ax,cx)),ty=Math.min(y+ay,Math.max(y-ay,cy))
   let s=(visible?1000+ns:0)+(val?vs:0)-Math.hypot(tx-cx,ty-cy)*1.8-rows.length*.08
   if(shared)s=ns*10000-Math.hypot(tx-cx,ty-cy)
   if(s<=score)continue
   score=s;let lines=[],pen=side?-th/2:-bh/2
   if(visible)for(let row of rows){lines.push({...row,size:ns,ox:side?-(vw+join)/2:0,oy:pen+ns*row.h/2});pen+=ns*row.h+roomGap}
   if(val)lines.push({...val,size:vs,ox:side?(tw+join)/2:0,oy:side?0:(th+join)/2})
   best={tx,ty,rows:lines,builtW:bw,builtH:bh,z:1}
  }
 }
 if(!best&&show&&choices[0].length)return placeLabel(a,[[]],true,v,limit,edge)||placeLabel(a,choices,false,'',limit,edge)
 return best
}
function drawLine(row,tx,ty,c){
 let k=row.isValue?'val':'name',s=row.size,px=tx+row.ox,py=ty+row.oy
 let col=row.isValue?(numAuto.value==='on'?numberInk.value:numAuto.value==='off'&&!nameAuto.checked?nameInk.value:ink(c)):(nameAuto.checked?ink(c):nameInk.value)
 let out='<g opacity="'+get(k+'Opacity')/100+'" transform="translate('+px+' '+py+') rotate('+row.angle+')" letter-spacing="'+row.space*s+'">'
 if(row.isValue&&badge.checked){let w=(row.width+.28+row.space*Array.from(row.str).length)*s,h=(row.up+row.down+.16)*s;out+='<rect x="'+(-w/2)+'" y="'+(-h/2)+'" width="'+w+'" height="'+h+'" rx="'+s*rounding.value/100+'" fill="'+badgeFill.value+'" opacity="'+badgeOpacity.value/100+'"/>';if(numAuto.value==='auto'&&+badgeOpacity.value>55)col=ink(badgeFill.value)}
 if(row.star&&get('markInk'))col=get('markColor')
 let x=row.dx*s,y=(row.up-row.down)*s/2,w=row.star&&get('markHalo')||(!row.isValue||numOutline.checked?get(k+'Width'):0),stroke=row.star&&get('markHalo')?get('markEdge'):row.isValue?outlineInk.value:get('nameOutline')
 if(row.isValue?numShadow.checked:get('nameShadow'))out+=txt(x+s*.055,y+s*.055,row.str,s,'#000000',row.weight,'middle',Infinity,row.font).replace('<text ','<text opacity=".38" ')
 return out+txt(x,y,row.str,s,col,row.weight,'middle',Infinity,row.font).replace('<text ','<text stroke="'+stroke+'" stroke-width="'+w+'" stroke-linejoin="round" paint-order="stroke" ')+'</g>'
}
function reset(){for(let k of ['patterns','labels','positions','gradients'])delete D()[k];key=''}
let recent=[],fav=[];try{recent=JSON.parse(localStorage.getItem('kms.lastColors')||'[]');fav=JSON.parse(localStorage.getItem('kms.favColors')||'[]')}catch{}
const blends=['ffea00 ff9700 d21028','ff8422 ffffff 138808','00b09b 9ada55 ffff90','0c4781 12b4c6 b3f9e5','581c87 e43f97 ffa94b','ed2455 fc835c ffd89b','3951d5 8888ff c9e4ff','012b46 186388 00cbbe','1a683b 9dce50 f3eb77','552092 0d95b9 fbed50','072666 8b3ba1 f89336','111827 64748b f1f5f9','ef3054 fffac9 13ba86','6c0079 f4bade ffffff','00624b e8fff0 443c99','985117 e5ae4a fffad1','01294e 1a8ffc 55ffdd','a70c28 ee4d29 ffdd00','431871 ad7dd3 72e1eb','14532d 3eae5b e5fbc2','d3f7ff 8aaeff 4746ae','fef0bd fa81a3 9142d1','341e18 a97148 f8dfbb','121212 373737 727272'].map(row=>row.split(' ').map(v=>'#'+v))
function colors(a){
 const host=a.closest('dialog')||document.body,dialog=el('dialog',host)
 dialog.className='paintPicker'
 const top=el('div',dialog),native=el('input',top),hex=el('input',top)
 top.className='pickerTop';native.type='color';native.value=hex.value=a.value;native.ariaLabel=t('Colour picker','ಬಣ್ಣ ಆಯ್ಕೆ')
 hex.maxLength=7;hex.ariaLabel='HEX';hex.spellcheck=false
 const action=(p,n,fn)=>{let b=el('button',p,n);b.type='button';b.onclick=fn;return b}
 const star=action(top,'☆',()=>{
  const v=native.value
  fav=fav.includes(v)?fav.filter(c=>c!==v):[v,...fav].slice(0,32)
  try{localStorage.setItem('kms.favColors',JSON.stringify(fav))}catch{}
  render()
 })
 star.ariaLabel=t('Favourite','ಮೆಚ್ಚಿನ')
 const close=action(top,'×',()=>dialog.close());close.ariaLabel=t('Close','ಮುಚ್ಚಿ')
 const tabs=el('div',dialog),body=el('div',dialog),footer=el('div',dialog)
 tabs.className='pickerTabs';body.className='pickerBody';footer.className='pickerFoot'
 let mode=0,rampChoice=null
 const isMap=a.closest('#ramp'),canBlend=isMap||a===bg||a===border||a.dataset.region||a.dataset.category
 const note=el('small',footer),apply=action(footer,t('Apply','ಬಳಸಿ'),()=>{
  if(!hex.checkValidity())return hex.reportValidity()
  const stopsSelected=rampChoice
  if(isMap&&stopsSelected){
   stops.value='3';[g1,g2,g3].forEach((input,i)=>input.value=stopsSelected[i]);gradient();checkpoint()
  }else{
   a.value=native.value
   if(canBlend&&!isMap){
    if(a.dataset.category)a.selectedRamp=stopsSelected
    else{
     const key=a.dataset.region?'r'+a.dataset.region:a.id
     const paints=D().gradients??={}
     if(stopsSelected)paints[key]=stopsSelected;else delete paints[key]
    }
   }
   a.dispatchEvent(new Event('input',{bubbles:true}));a.dispatchEvent(new Event('change',{bubbles:true}))
  }
  dialog.close()
 })
 apply.className='primary'
 function sync(){
  star.textContent=fav.includes(native.value)?'★':'☆'
  note.textContent=rampChoice?t('Gradient','ಗ್ರೇಡಿಯಂಟ್'):t('Tap square for picker','ಬಣ್ಣಕ್ಕೆ ಚೌಕ ಒತ್ತಿ')
  top.style.setProperty('--sample',rampChoice?'linear-gradient(100deg,'+rampChoice.join(',')+')':native.value)
  for(let b of body.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.title===(rampChoice?rampChoice.join(' '):native.value)))
 }
 function choose(v,gradient=null){hex.setCustomValidity('');rampChoice=gradient;hex.value=native.value=v;sync()}
 native.oninput=()=>choose(native.value)
 hex.oninput=()=>{let v=hex.value.trim().replace(/^#/,'');let valid=/^[0-9a-f]{6}$/i.test(v);hex.setCustomValidity(valid?'':'#RRGGBB');if(valid){native.value='#'+v;rampChoice=null;sync()}}
 hex.onkeydown=e=>{if(e.key==='Enter')apply.click()}
 function chip(p,v,gradient=null){
  const b=action(p,'',()=>choose(v,gradient));b.title=gradient?gradient.join(' '):v;b.ariaLabel=b.title
  b.style.setProperty('background',gradient?'linear-gradient(100deg,'+gradient.join(',')+')':v,'important')
  b.className='paintChip'
 }
 const grid=()=>{let row=el('div',body);row.className='chipGrid';return row}
 const shades=(h,s,l)=>{
  const f=n=>{let k=(n+h/30)%12;return Math.round(255*(l-s*Math.min(l,1-l)*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0')}
  return '#'+[0,8,4].map(f).join('')
 }
 function render(){
  body.replaceChildren()
  Array.from(tabs.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===mode)))
  if(mode===2){
   if(canBlend){const g=grid();g.classList.add('blendGrid');for(let ramp of blends)chip(g,ramp[1],ramp)}
   else{let g=grid();for(let ramp of blends)for(let v of mix(ramp))chip(g,v);g.classList.add('shadeGrid')}
  }else if(mode===3){
   for(let [n,arr] of [[t('Favourites','ಮೆಚ್ಚಿನವು'),fav],[t('Recent','ಇತ್ತೀಚಿನವು'),recent]])if(arr.length){el('small',body,n);let g=grid();for(let v of arr)chip(g,v)}
   if(!body.children.length)el('small',body,t('Tap ☆ to save a colour.','ಬಣ್ಣ ಉಳಿಸಲು ☆ ಒತ್ತಿ.'))
  }else{
   let g=grid()
   for(let j=0;j<10;j++)chip(g,shades(0,0,1-j/9))
   for(let l of [.94,.84,.73,.62,.5,.39,.29,.18])for(let h of [0,25,49,89,139,174,204,232,270,327])chip(g,shades(h+mode*12,mode?.48:.91,l))
  }
  body.scrollTop=0;sync()
 }
 ;[t('Bright','ಪ್ರಖರ'),t('Soft','ಮೃದು'),canBlend?t('Gradients','ಗ್ರೇಡಿಯಂಟ್'):t('Shades','ಛಾಯೆ'),t('Saved','ಉಳಿಸಿದ')].forEach((name,i)=>action(tabs,name,()=>{mode=i;render()}))
 render();dialog.onclose=()=>dialog.remove();dialog.showModal()
}
function gradientURL(stops,c){
 if(!Array.isArray(stops)||stops.length!==3||stops[1]!==c||!stops.every(v=>/^#[a-f0-9]{6}$/i.test(v)))return c
 let key='ramp'+stops.join('');if(tiles.has(key))return tiles.get(key)
 const id='blend'+tiles.size,url='url(#'+id+')'
 defs+='<linearGradient id="'+id+'" x2="100%" y2="100%">'+stops.map((v,i)=>'<stop offset="'+(i*50)+'%" stop-color="'+v+'"/>').join('')+'</linearGradient>'
 tiles.set(key,url);return url
}
document.addEventListener('change',e=>{if(e.target.type==='color'){let v=e.target.value;recent=[v,...recent.filter(c=>c!==v)].slice(0,14);try{localStorage.setItem('kms.lastColors',JSON.stringify(recent))}catch{}}},true)
document.addEventListener('click',e=>{
 let a=e.target;if(a.type!=='color')return
 if(a.dataset.picker==='native'){delete a.dataset.picker;return}
 if(a.closest('.paintPicker')||!a.closest('main, #toolbox, #uiPalette'))return
 e.preventDefault();colors(a)
},true)
function filename(){
 let title=titleInput.value.trim(),model=kn()?mapKn[level]:models[level][0]
 if(Studio.subset()&&shown().length===1)return labelFor(shown()[0])
 if(level==='India'&&!kn()&&title==='India')return 'India States'
 return (mode||Studio.subset()||title&&!['Karnataka','India','ಕರ್ನಾಟಕ','ಭಾರತ'].includes(title)?title:model)||model
}
function named(base,ext){
 let count=1,name
 let root=String(base||filename()).replace(/\.(svg|png|zip|geojson|csv|jpe?g|pdf)$/i,'').normalize('NFC').replace(/[^\p{L}\p{M}\p{N}_-]+/gu,'_').replace(/^_+|_+$/g,'').slice(0,52)||'Map'
 do{name=root+(count===1?'':'_'+count)+'.'+ext;count++}while(used.has(name))
 used.add(name);return name
}
function feedback(){
 popup(t('Help & Feedback','ಸಹಾಯ ಮತ್ತು ಪ್ರತಿಕ್ರಿಯೆ'),'<form id="mailForm"></form>')
 let form=$('mailForm'),cat=input(form,null,'Category|ವರ್ಗ','bug',{bug:'Report a Bug|ದೋಷ ವರದಿ',idea:'Request a Feature|ಹೊಸ ಸೌಲಭ್ಯ',contact:'Contact Developer|ಸಂಪರ್ಕ'}),n=input(form,null,'Name|ಹೆಸರು','','text'),subject=input(form,null,'Subject|ವಿಷಯ','','text')
 el('label',form,t('Message','ಸಂದೇಶ'));let msg=el('textarea',form);msg.rows=5;msg.required=subject.required=n.required=true
 el('small',form,t('Your email app opens for review. Attach screenshots there and press Send.','ಇಮೇಲ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ, ಚಿತ್ರಗಳನ್ನು ಸೇರಿಸಿ ಕಳುಹಿಸಿ.')+' · manojshetty471@gmail.com')
 el('button',form,t('Submit','ಸಲ್ಲಿಸಿ')).className='primary'
 form.onsubmit=e=>{e.preventDefault();location.href='mailto:manojshetty471@gmail.com?subject='+encodeURIComponent('Karnataka Map Studio · '+cat.selectedOptions[0].text+' · '+subject.value)+'&body='+encodeURIComponent(n.value+'\n\n'+msg.value)}
}
return {gradientURL,legendVisible,background,frame:drawFrame,refresh:()=>key='',initial,begin,fill,marked,stroke,extra,label,swatch,special,placeLabel,drawLine,number,filename,named,feedback,reset,get,defs:()=>'<defs>'+defs+'</defs>',patterned:()=>Object.keys(D().patterns||{}).some(k=>k==='all'||/^b\d/.test(k)),fonts:()=>[get('legendFont'),get('markFace'),get('valueFont')].filter(Boolean)}
})()
