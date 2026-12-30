function categoryHeading(cats){
 const heading=cats.title?.trim()||''
 return !cats.customTitle&&['Categories','ವರ್ಗಗಳು','Category colours','ವರ್ಗದ ಬಣ್ಣಗಳು'].includes(heading)?'':heading
}
const valueScale=(()=>{
 const box=$('scaleBox'),field=$('scaleState')
 const rain=[100,500,1000,2000,3000,4000],rainColors=['#ffe332','#a3df75','#13834c','#77d6ff','#2166dd','#833bbc','#ef3434']
 const defaults=()=>({method:'classic',design:'auto',direction:'auto',place:'auto',lw:292,lh:20,gap:4,radius:6,fs:17,bold:true,heading:true,head:'',paper:false,paperInk:'#ffffff',alpha:85,autoInk:true,letter:'#17283c',lx:0,ly:100,palette:'theme',rangePalette:'own',round:true,reverse:false,split:false,count:6,ticks:4,showMissing:false,missing:'#cbd1da',zero:'#ffffff',limits:rain.slice(),colors:rainColors.slice(),labels:[],floor:'',ceil:''})
 let s=defaults(),last='',language=''
 const ramps={viridis:['#fde725','#7ad151','#22a884','#2a788e','#414487','#440154'],ocean:['#effaff','#96e1fa','#269bd4','#174d9e','#091f50'],forest:['#f2ffe5','#a7df80','#37a566','#00563e'],heat:['#1eae81','#ffec89','#ff9738','#cb2534'],balance:['#b02542','#ffbd85','#fff9ea','#8ac9ee','#2248a3'],cividis:['#00224e','#434e6c','#7d7c78','#bcae6c','#fee838']}
 function blend(p,t){
  const n=Math.max(0,Math.min(1,t))*(p.length-1),i=Math.min(p.length-2,Math.floor(n))
  return '#'+[1,3,5].map(k=>{let a=parseInt(p[i].slice(k,k+2),16),b=parseInt(p[i+1].slice(k,k+2),16);return Math.round(a+(b-a)*(n-i)).toString(16).padStart(2,'0')}).join('')
 }
 const names={
  Karnataka:'ಕರ್ನಾಟಕ',India:'ಭಾರತ','Green → Red':'ಹಸಿರು → ಕೆಂಪು','Red → Green':'ಕೆಂಪು → ಹಸಿರು',Monsoon:'ಮುಂಗಾರು',Peacock:'ನವಿಲು',Rosewood:'ಬೀಟೆ',Lagoon:'ಹಿನ್ನೀರು','Blue ink':'ನೀಲಿ ಶಾಯಿ',Iris:'ಐರಿಸ್',Sunset:'ಸೂರ್ಯಾಸ್ತ',Forest:'ಕಾಡು',Monochrome:'ಏಕವರ್ಣ',Custom:'ಸ್ವಂತ ಬಣ್ಣಗಳು',
  Sapphire:'ನೀಲಮಣಿ',Jade:'ಹಸಿರು ಮಣಿ',Chilli:'ಮೆಣಸಿನಕಾಯಿ',Orchid:'ಆರ್ಕಿಡ್',Mango:'ಮಾವು',Rose:'ಗುಲಾಬಿ',Indigo:'ಇಂಡಿಗೊ',Coast:'ಕರಾವಳಿ',Olive:'ಆಲಿವ್',Clay:'ಮಣ್ಣು',Slate:'ಕಲ್ಲು',Plum:'ಪ್ಲಮ್',Sky:'ಆಕಾಶ',Pine:'ಪೈನ್',pastel:'ಮೃದು',night:'ರಾತ್ರಿ',contrast:'ವೈವಿಧ್ಯ'
 }
 const extra=[
 ['Western Ghats','ಪಶ್ಚಿಮ ಘಟ್ಟಗಳು','fff6c7 a4da75 309564 006761 163457'],
 ['Arabian Sea','ಅರಬ್ಬೀ ಸಮುದ್ರ','e4fffa 68e3de 139cc9 235197 181945'],
 ['Mysuru silk','ಮೈಸೂರು ರೇಷ್ಮೆ','ffe9a3 ffab53 df4268 8c2266 3a1457'],
 ['Hampi','ಹಂಪಿ','fff4d8 f2c079 d07b4a a43c29 56202a'],
 ['Malnad','ಮಲೆನಾಡು','ffffd9 b8e699 43b89a 2478ab 142656'],
 ['Rain spectrum','ಮಳೆ ವರ್ಣಪಟ','ffdf32 82d366 148949 56ceff 295bdd 872cc4 ea283f'],
 ['Drought → Rain','ಬರ → ಮಳೆ','ac3426 f6a54c fff5da 70c9ce 1451a5'],
 ['Blue → White → Red','ನೀಲಿ → ಬಿಳಿ → ಕೆಂಪು','14398c 68bcf6 ffffff f47f67 a00d32'],
 ['Purple → White → Green','ನೇರಳೆ → ಬಿಳಿ → ಹಸಿರು','612275 b69cd8 ffffff 8fd2aa 006533'],
 ['Orange → White → Blue','ಕಿತ್ತಳೆ → ಬಿಳಿ → ನೀಲಿ','d75113 ffb251 ffffff 66b2e3 144573'],
 ['Yellow → Orange → Red','ಹಳದಿ → ಕಿತ್ತಳೆ → ಕೆಂಪು','ffffae ffce51 fe762d e52a23 960323'],
 ['Lime → Teal → Navy','ನಿಂಬೆ → ಹಸಿರು ನೀಲಿ → ಕಡು ನೀಲಿ','e9fc79 82db73 16b498 116687 142343'],
 ['Mint → Purple','ಪುದೀನಾ → ನೇರಳೆ','d9fff5 65ded2 4797df 694ac5 361057'],
 ['Pink → Gold','ಗುಲಾಬಿ → ಚಿನ್ನ','8d1452 dc3969 f87c61 ffc85a ffffab'],
 ['Ice → Fire','ಹಿಮ → ಬೆಂಕಿ','202070 138dd1 95e9eb fff2a5 ff832e b31c29'],
 ['Black → Gold','ಕಪ್ಪು → ಚಿನ್ನ','100e18 4d2539 a64931 e4922e ffdf60'],
 ['Plasma','ಪ್ಲಾಸ್ಮಾ','0d0887 7e03a8 cc4778 f89540 f0f921'],
 ['Inferno','ಇನ್ಫರ್ನೊ','000004 57106e bc3754 f98e09 fcffa4'],
 ['Magma','ಮ್ಯಾಗ್ಮಾ','000004 50127b b73779 fc8961 fcfdbf'],
 ['Viridis','ವಿರಿಡಿಸ್','440154 3b528b 21918c 5ec962 fde725']
 ]
 for(const [key,name,hex] of extra){
  names[key]=name
  const stops=hex.split(' ').map(v=>'#'+v)
  palettes[key]=Array.from({length:6},(_,i)=>blend(stops,i/5))
 }
 function translate(k){return !kn()?k:names[k]||k.split(' ').map(x=>names[x]||x).join(' ')}
 function choices(manual){
  const keys=[...(manual?['own']:[]),'Custom','Karnataka','India','Green → Red','Red → Green']
  const options={own:tr('Individual range colours','ಪ್ರತ್ಯೇಕ ವ್ಯಾಪ್ತಿಯ ಬಣ್ಣಗಳು'),viridis:tr('Yellow → Green → Purple','ಹಳದಿ → ಹಸಿರು → ನೇರಳೆ'),ocean:tr('Light to dark blue','ತಿಳಿ ನೀಲಿ → ಕಡು ನೀಲಿ'),forest:tr('Light to dark green','ತಿಳಿ ಹಸಿರು → ಕಡು ಹಸಿರು'),heat:tr('Green → Yellow → Red','ಹಸಿರು → ಹಳದಿ → ಕೆಂಪು'),balance:tr('Red → Cream → Blue','ಕೆಂಪು → ಕೆನೆ → ನೀಲಿ'),cividis:tr('Cividis • Blue → Yellow','ಸಿವಿಡಿಸ್ • ನೀಲಿ → ಹಳದಿ')}
  return Object.fromEntries([...keys,...Object.keys(ramps),...extra.map(a=>a[0]),...Object.keys(palettes)].map(k=>[k,options[k]||translate(k)]))
 }
 const ordered=(k,reverse=s.reverse)=>{
  const p=[...(k==='own'?s.colors:ramps[k]||palettes[k]||palettes[theme])]
  return reverse?p.reverse():p
 }
 const palette=()=>ordered(s.method==='ranges'?s.rangePalette:s.palette)
 const sample=(p,n)=>Array.from({length:n},(_,i)=>blend(p,n===1?.5:i/(n-1)))
 const lower=$('paletteTools')
 lower.oninput=e=>{
  if(e.target.dataset.key!=='reverse')return
  e.stopPropagation()
  s.reverse=e.target.checked
  save(s.method==='ranges')
 }
 let previous='',lastReverse,activeStrip
 function previews(n){
  const manual=s.method==='ranges',smooth=['rank','smooth','log','diverge'].includes(s.method)
  const current=manual?s.rangePalette:s.palette,selected=current==='theme'?theme:current
  function paint(strip,k){
   strip.replaceChildren()
   const stops=ordered(k,selected===k&&s.reverse)
   if(smooth)strip.style.background='linear-gradient(90deg,'+stops.join(',')+')'
   else for(const c of sample(stops,n)){
    const block=document.createElement('i');block.style.background=c;strip.append(block)
   }
  }
  const signature=JSON.stringify([kn(),s.method,selected,n,manual&&s.colors,palettes.Custom])
  if(signature===previous){
   if(lastReverse!==s.reverse){
    lastReverse=s.reverse
    lower.querySelector('input').checked=s.reverse
    if(activeStrip)paint(activeStrip,selected)
   }
   return
  }
  lastReverse=s.reverse
  activeStrip=null
  previous=signature
  lower.innerHTML=toggle('reverse',tr('Reverse colours','ಬಣ್ಣಗಳನ್ನು ತಿರುಗಿಸಿ'))
  const list=document.createDocumentFragment()
  for(const [k,name] of Object.entries(choices(manual))){
   const b=document.createElement('button'),title=document.createElement('span'),strip=document.createElement('span')
   b.type='button';b.className='theme'+(selected===k?' chosen':'');b.setAttribute('aria-pressed',selected===k)
   title.textContent=name;strip.className='swatch'
   paint(strip,k)
   if(selected===k)activeStrip=strip
   b.append(title,strip)
   b.onclick=()=>{
    if(palettes[k]){theme=record.theme=k;s.palette='theme';if(manual)s.rangePalette='theme'}
    else s[manual?'rangePalette':'palette']=k
    custom={};save()
   }
   list.append(b)
  }
  themes.replaceChildren(list)
 }
 function rangeFills(){
  const p=palette()
  return s.rangePalette==='own'?p:s.colors.map((_,i)=>blend(p,i/(s.colors.length-1)))
 }
 const num=n=>n.toLocaleString('en-IN',{maximumFractionDigits:4})
 const missing=()=>tr('No Value','ಮೌಲ್ಯ ಇಲ್ಲ')
 const pick=(name,opts)=>'<select data-key="'+name+'">'+Object.entries(opts).map(([k,v])=>'<option value="'+k+'" '+(s[name]==k?'selected':'')+'>'+v+'</option>').join('')+'</select>'
 const toggle=(k,t)=>'<label class=center>'+t+'<input class=push type=checkbox data-key="'+k+'" '+(s[k]?'checked':'')+'></label>'
 const chip=(k,c,t)=>'<input type=color data-key="'+k+'" value="'+c+'" aria-label="'+t+'">'
 const btn=(k,t)=>'<button type=button data-action="'+k+'">'+t+'</button>'
 function panel(){
  language=kn();last=field.value
  const custom=s.method==='ranges',classic=s.method==='classic'
  let h='<b>'+tr('Value colours','ಮೌಲ್ಯದ ಬಣ್ಣಗಳು')+'</b>'+pick('method',{classic:tr('Original • default','ಮೂಲ ಶೈಲಿ'),smooth:tr('Continuous gradient','ನಿರಂತರ ಬಣ್ಣ ಬದಲಾವಣೆ'),rank:tr('Balanced gradient • rank','ಶ್ರೇಣಿ ಆಧಾರಿತ ಬಣ್ಣ'),steps:tr('Equal intervals','ಸಮಾನ ಅಂತರಗಳು'),jenks:tr('Natural breaks','ಸ್ವಾಭಾವಿಕ ಗುಂಪುಗಳು'),log:tr('Logarithmic gradient','ಲಾಗರಿಥಮ್ ಬಣ್ಣ'),diverge:tr('Two sides of a midpoint','ಮಧ್ಯಬಿಂದುವಿನ ಎರಡೂ ಕಡೆ'),quant:tr('Quantiles • balanced groups','ಸಮಾನ ಸಂಖ್ಯೆಯ ಗುಂಪುಗಳು'),ranges:tr('Custom ranges','ಸ್ವಂತ ವ್ಯಾಪ್ತಿಗಳು')})
  h+='<div class="scaleActions">'+btn('example',tr('Rounded gradient','ದುಂಡಾದ ಬಣ್ಣಪಟ್ಟಿ'))+btn('rain',tr('Rainfall ranges','ಮಳೆ ವ್ಯಾಪ್ತಿಗಳು'))+'</div>'
  if(!classic){
   if(!custom){
    if(['steps','quant','jenks'].includes(s.method))h+='<label>'+tr('Number of groups','ಗುಂಪುಗಳ ಸಂಖ್ಯೆ')+pick('count',Object.fromEntries(Array.from({length:10},(_,i)=>[i+3,i+3])))+'</label>'
    else h+='<label>'+tr('Legend labels','ಬಣ್ಣಪಟ್ಟಿಯ ಅಂಕಿಗಳು')+pick('ticks',{2:2,3:3,4:4,5:5})+'</label>'
    if(s.method==='diverge')h+='<label>'+tr('Midpoint','ಮಧ್ಯಬಿಂದು')+'<input type=number step=any data-key="mid" value="'+(+s.mid||0)+'"></label>'
    if(['smooth','steps','log','diverge'].includes(s.method))h+='<div class=scaleActions>'+['floor','ceil'].map((k,i)=>'<label>'+(i?tr('Maximum','ಗರಿಷ್ಠ'):tr('Minimum','ಕನಿಷ್ಠ'))+'<input type=number step=any data-key="'+k+'" placeholder="'+tr('Auto','ಸ್ವಯಂ')+'" value="'+s[k]+'"></label>').join('')+'</div>'
    else h+='<small>'+tr('Colours follow rank. Equal values share a colour.','ಶ್ರೇಣಿಯ ಪ್ರಕಾರ ಬಣ್ಣ. ಸಮಾನ ಮೌಲ್ಯಗಳಿಗೆ ಒಂದೇ ಬಣ್ಣ.')+'</small>'
   }
   h+=toggle('split',tr('Separate zero','ಸೊನ್ನೆಗೆ ಪ್ರತ್ಯೇಕ ಬಣ್ಣ'))+(s.split?'<label>'+chip('zero',s.zero,'0')+' 0</label>':'')
   if(custom){
    h+='<small>'+tr('Each upper limit is included. Zero uses its own colour when enabled.','ಮೇಲಿನ ಮಿತಿ ಸೇರಿದೆ. ಆಯ್ಕೆ ಮಾಡಿದರೆ ಸೊನ್ನೆಗೆ ಪ್ರತ್ಯೇಕ ಬಣ್ಣ.')+'</small>'
    rangeFills().forEach((c,i)=>{h+='<div class=scaleRow>'+chip('colors:'+i,c,tr('Colour','ಬಣ್ಣ')+' '+(i+1))+(i<s.limits.length?'<input type=number step=any data-key="limits:'+i+'" aria-label="≤" value="'+s.limits[i]+'">':'<span>'+tr('Above','ಮೇಲೆ')+'</span>')+'<input type=text maxlength=30 placeholder="'+tr('Label','ಹೆಸರು')+'" data-key="labels:'+i+'" value="'+esc(s.labels[i]||'').replaceAll('"','&quot;')+'">'+(i<s.limits.length&&s.limits.length>1?btn('remove:'+i,'−'):'')+'</div>'})
    if(s.colors.length<12)h+=btn('add',tr('+ Add range','+ ವ್ಯಾಪ್ತಿ ಸೇರಿಸಿ'))
   }
   h+='<small role=status></small>'
  }
  h+=toggle('showMissing',tr('Show No Value','ಮೌಲ್ಯ ಇಲ್ಲ ತೋರಿಸಿ'))+'<label class=center>'+tr('No Value colour','ಮೌಲ್ಯ ಇಲ್ಲದ ಬಣ್ಣ')+chip('missing',s.missing,missing())+'</label>'
  const opened=box.querySelector('details')?.open
  const range=(k,t,a,b)=>'<label>'+t+'<input type=range data-key="'+k+'" min="'+a+'" max="'+b+'" value="'+s[k]+'"></label>'
  h+='<details class="legendSettings" '+(opened?'open':'')+'><summary>'+tr('Legend design','ಬಣ್ಣಪಟ್ಟಿ ವಿನ್ಯಾಸ')+'</summary><div>'
  h+=pick('design',{auto:tr('Default • compact','ಮೂಲ • ಚಿಕ್ಕದು'),gradient:tr('Straight gradient','ನೇರ ಬಣ್ಣಪಟ್ಟಿ'),pill:tr('Rounded gradient','ದುಂಡಾದ ಬಣ್ಣಪಟ್ಟಿ'),boxes:tr('Separate boxes','ಪ್ರತ್ಯೇಕ ಚೌಕಗಳು'),joined:tr('Joined boxes','ಜೋಡಿಸಿದ ಚೌಕಗಳು'),soft:tr('Rounded boxes','ದುಂಡಂಚಿನ ಚೌಕಗಳು'),dots:tr('Circles','ವೃತ್ತಗಳು'),list:tr('Vertical colour list','ಲಂಬ ಬಣ್ಣದ ಪಟ್ಟಿ')})
  h+=pick('direction',{auto:tr('Automatic orientation','ಸ್ವಯಂ ದಿಕ್ಕು'),h:tr('Horizontal','ಅಡ್ಡ'),v:tr('Vertical','ಲಂಬ')})
  h+=pick('place',{auto:tr('Automatic labels','ಸ್ವಯಂ ಗುರುತುಗಳು'),ends:tr('Minimum & maximum','ಕನಿಷ್ಠ ಮತ್ತು ಗರಿಷ್ಠ'),mid:tr('Min, middle & max','ಕನಿಷ್ಠ, ಮಧ್ಯ ಮತ್ತು ಗರಿಷ್ಠ'),below:tr('Below each colour','ಬಣ್ಣದ ಕೆಳಗೆ'),inside:tr('Inside each colour','ಬಣ್ಣದ ಒಳಗೆ'),beside:tr('Beside each colour','ಬಣ್ಣದ ಪಕ್ಕದಲ್ಲಿ')})
  h+=toggle('heading',tr('Show heading','ಶೀರ್ಷಿಕೆ ತೋರಿಸಿ'))+'<input type=text maxlength=55 data-key=head placeholder="'+tr('Optional legend title','ಬಣ್ಣಪಟ್ಟಿಯ ಶೀರ್ಷಿಕೆ')+'" value="'+esc(s.head)+'">'
  h+='<div class=scaleActions>'+range('lw',tr('Width','ಅಗಲ'),125,700)+range('lh',tr('Box height','ಎತ್ತರ'),10,60)+range('gap',tr('Spacing','ಅಂತರ'),0,20)+range('radius',tr('Corners','ಮೂಲೆಗಳು'),0,30)+range('lx',tr('Left → Right','ಎಡ → ಬಲ'),0,100)+range('ly',tr('Top → Bottom','ಮೇಲೆ → ಕೆಳಗೆ'),0,100)+'</div>'
  h+=range('fs',tr('Font size','ಅಕ್ಷರ ಗಾತ್ರ'),10,36)+toggle('bold',tr('Bold','ದಪ್ಪ'))+toggle('autoInk',tr('Automatic text colour','ಸ್ವಯಂ ಅಕ್ಷರ ಬಣ್ಣ'))
  if(!s.autoInk)h+='<label>'+chip('letter',s.letter,'Aa')+' '+tr('Text colour','ಅಕ್ಷರ ಬಣ್ಣ')+'</label>'
  h+=toggle('paper',tr('Background','ಹಿನ್ನೆಲೆ'))
  if(s.paper)h+=chip('paperInk',s.paperInk,tr('Background','ಹಿನ್ನೆಲೆ'))+range('alpha',tr('Opacity','ಅಪಾರದರ್ಶಕತೆ'),0,100)
  h+='<small>'+tr('Use Custom ranges to edit individual labels.','ಪ್ರತ್ಯೇಕ ಹೆಸರುಗಳನ್ನು ಬದಲಿಸಲು ಸ್ವಂತ ವ್ಯಾಪ್ತಿಗಳನ್ನು ಬಳಸಿ.')+'</small>'+btn('resetLegend',tr('Reset legend','ಬಣ್ಣಪಟ್ಟಿ ಮರುಹೊಂದಿಸಿ'))+'</div></details>'
  box.innerHTML=h
 }
 function save(rebuild=true){field.value=last=JSON.stringify(s);if(rebuild)panel();draw()}
 box.onclick=e=>{
  let a=e.target.dataset.action;if(!a)return
  if(a==='resetLegend'){delete Studio.state().labels;Finish.refresh();let d=defaults();for(let k of ['design','direction','place','lw','lh','gap','radius','fs','bold','heading','head','paper','paperInk','alpha','autoInk','letter','lx','ly'])s[k]=d[k];s.edited=false}
  if(a==='example')s={...defaults(),method:'smooth',palette:'viridis',floor:'0'}
  if(a==='rain')s={...defaults(),method:'ranges',split:true}
  if(a==='add'){let n=s.limits.at(-1);s.limits.push(n+Math.max(1,n-(s.limits.at(-2)??0)));s.colors.push('#701647')}
  if(a.startsWith('remove'))for(let k of ['colors','limits','labels'])s[k].splice(+a.split(':')[1],1)
  save()
 }
 box.oninput=e=>{
  const el=e.target;if(!el.dataset.key)return
  e.stopPropagation()
  let [k,i]=el.dataset.key.split(':'),v=el.type==='checkbox'?el.checked:el.value
  if(k==='colors'){
   const current=rangeFills();current[+i]=v
   s.colors=s.reverse?current.reverse():current;s.rangePalette='own'
   save(false);return
  }
  if(k==='limits'||k==='floor'||k==='ceil'){
   let fields=[...box.querySelectorAll('input[type=number]:not([data-key=mid])')],a=fields.map(f=>f.valueAsNumber)
   let ok=k==='limits'?a.every((x,j)=>Number.isFinite(x)&&(!j||x>a[j-1])):fields.every(f=>!f.validity.badInput)&&!(a[0]>=a[1])
   box.querySelector('[role=status]').textContent=ok?'':tr('Enter increasing limits. The last valid scale is still shown.','ಮಿತಿಗಳನ್ನು ಏರಿಕೆ ಕ್ರಮದಲ್ಲಿ ನಮೂದಿಸಿ. ಹಿಂದಿನ ಬಣ್ಣಪಟ್ಟಿ ಕಾಣುತ್ತಿದೆ.')
   if(!ok)return
   if(k==='limits')s.limits=a;else [s.floor,s.ceil]=fields.map(f=>f.value)
  }else if(i!=null)s[k][i]=v
  else s[k]=['ticks','count'].includes(k)||el.type==='range'?+v:v
  if(el.closest('.legendSettings'))s.edited=true
  if(k==='design'){s.direction=s.place='auto'}
  save(el.tagName==='SELECT'||['reverse','split','autoInk','paper'].includes(k))
 }
 function build(nums,total){
  if(last!==field.value){s={...defaults(),...JSON.parse(field.value||'{}')};panel()}
  if(language!==kn())panel()
  const classic=s.method==='classic';
  const p=classic?sample(palette(),6):palette()
  const list=nums.filter(x=>classic||!s.split||x!==0).sort((a,b)=>a-b),rank=s.method==='rank',quant=s.method==='quant',manual=s.method==='ranges',smooth=rank||['smooth','log','diverge'].includes(s.method)
  let min=list[0]??0,max=list.at(-1)??0
  if(!classic&&!rank&&!quant&&!manual&&s.method!=='jenks'){if(s.floor!=='')min=+s.floor;if(s.ceil!=='')max=+s.ceil;if(min>max){if(s.floor==='')min=max;else max=min}}
  const mid=+s.mid||0,div=s.method==='diverge',log=s.method==='log',lg=x=>Math.sign(x)*Math.log1p(Math.abs(x)),inv=x=>Math.sign(x)*Math.expm1(Math.abs(x))
  if(div){let span=Math.max(max-mid,mid-min);min=mid-span;max=mid+span}
  const distinct=[...new Set(list)],positions=new Map(distinct.map((x,i)=>[x,i/Math.max(1,distinct.length-1)]))
  const count=classic?6:s.count;let cuts=s.method==='jenks'?Studio.breaks(list,count):manual?s.limits:quant?[...new Set(Array.from({length:count-1},(_,i)=>list[Math.ceil(list.length*(i+1)/count)-1]).filter(x=>x<max))]:max===min?[]:Array.from({length:count-1},(_,i)=>min+(max-min)*(i+1)/count)
  previews(classic?6:smooth?0:!list.length&&!manual?count:cuts.length+1)
  let fills=manual?rangeFills():sample(p,cuts.length+1)
  const fraction=x=>max===min?.5:log?(lg(x)-lg(min))/(lg(max)-lg(min)):rank?positions.get(x)??0:(x-min)/(max-min)
  const baseFill=x=>x==null?s.missing:x===0?(s.split&&!classic?s.zero:s.missing):classic?color(x,p):smooth?blend(p,fraction(x)):fills[cuts.filter(b=>x>b).length]
  const fillFor=x=>x===0&&!Finish.get('zeroOn')&&(classic||!s.split)?Finish.special(null,s.missing):Finish.special(x,baseFill(x))
  const split=Finish.get('zeroOn')||!classic&&s.split
  function bucket(x){return x==null?'missing':x===0?(split?'zero':'missing'):smooth?'ramp':'b'+(classic?(hi===lo?0:Math.min(5,Math.max(0,Math.floor(6*(x-lo)/(hi-lo))))):cuts.filter(b=>x>b).length)}
  const rows=[]
  if(!smooth&&(manual||list.length))fills.forEach((c,i)=>rows.push([c,(manual&&s.labels[i])||(cuts.length?(i===0?(s.split&&cuts[0]>0&&list[0]>=0?'0 < x ≤ ':'≤ ')+num(cuts[0]):i===cuts.length?'> '+num(cuts[i-1]):num(cuts[i-1])+' < x ≤ '+num(cuts[i])):num(min))]))
  let exceptions=[]
  const hasZero=nums.some(x=>x===0),hasMissing=total>nums.length
  if(s.showMissing){
   if(split&&hasZero)exceptions.push([fillFor(0),'0','zero'])
   if(hasMissing||hasZero&&!split)exceptions.push([fillFor(null),missing(),'missing'])
  }
  let names=smooth?Array.from({length:5},(_,i)=>tr('Tick ','ಅಂಕಿ ')+(i+1)):rows.map(a=>a[1])
  if(classic)names=names.map((n,i)=>max===min?num(min):i===0?'< '+num(cuts[0]):i===cuts.length?'≥ '+num(cuts[i-1]):num(cuts[i-1])+' ≤ x < '+num(cuts[i]))
  const customHeading=s.heading?s.head.trim():''
  // Preserve the actual breaks. Classic fills include the lower bound, other groups include the upper.
  const simple=!smooth&&!manual&&!split&&list.length>0
  const edges=[min,...cuts]
  const bandLabels=simple?edges.map((x,i)=>{
   const n=String(+x.toFixed(2))
   return i===0?n:classic?n+(i===edges.length-1?'+':''):'>'+n
  }):null
  function render(fg,title){
   const cats=Studio.state().cats?.enabled?Studio.state().cats:null
   const style=s.design==='auto'?(smooth?(s.round?'pill':'gradient'):manual||quant?'list':'soft'):s.design
   const vertical=s.direction==='v'||s.direction==='auto'&&(cats||style==='list')
   const bar=!cats&&(style==='pill'||style==='gradient')&&(smooth||!Finish.patterned()),circle=style==='dots'
   const gap=s.gap,b=s.lh,w=s.lw,f=s.fs,weight=s.bold?700:500,line=Math.ceil(f*1.28)
   const inkColor=s.autoInk?(s.paper&&s.alpha>55?ink(s.paperInk):fg):s.letter
   const place=cats?'beside':s.place==='auto'?(vertical?'beside':manual?'below':smooth?'ticks':'ends'):s.place
   const at=t=>log?inv(lg(min)+(lg(max)-lg(min))*t):rank?distinct[Math.round(t*(distinct.length-1))]:min+(max-min)*t
   const ticks=place==='ends'?2:place==='mid'?3:place==='ticks'?s.ticks:6
   const points=!list.length?0:max===min?1:rank?Math.min(ticks,distinct.length):ticks
   const valuesAt=Array.from({length:points},(_,i)=>at(points===1?.5:i/(points-1)))
   const labels=valuesAt.map(v=>(v===min&&list[0]<min?'≤ ':v===max&&list.at(-1)>max?'≥ ':'')+num(v))
   let items=smooth?valuesAt.map((v,i)=>[fillFor(v),labels[i]]):rows.map(a=>a.slice())
   if(classic)items=items.map((a,i)=>[max===min?color(min,p):p[i],max===min?num(min):i===0?'< '+num(cuts[0]):i===cuts.length?'≥ '+num(cuts[i-1]):num(cuts[i-1])+' ≤ x < '+num(cuts[i])])
   if(!list.length&&!manual)items=[]
   if(!smooth&&['ends','mid'].includes(place)&&items.length>1&&list.length)items.forEach((a,i)=>a[1]=i===0?num(min):i===items.length-1?num(max):place==='mid'&&i===Math.floor(items.length/2)?num((min+max)/2):'')
   if(cats){
    items=cats.groups.map((g,i)=>[g.color,g.name,'group'+i])
    if(shown().some(a=>cats.assigned[a.c]==null))items.push(['#dae2e9',tr('Unassigned','ವರ್ಗವಿಲ್ಲ'),'missing'])
   }else items.forEach((it,i)=>{it[1]=Finish.label(s.method,i,it[1]);it[2]=smooth?'ramp':'b'+i})
   let out='',y=0
   const legendFace=Finish.get('legendFont')||outerFont.value
   const label=(x,yy,t,width,anchor='start',c=inkColor,size=f)=>t?txt(x,yy,t,size,c,weight,anchor,Math.max(1,width),legendFace):''
   const uniformSize=(data,width,cap)=>{ctx.font=weight+' '+cap+'px '+legendFace+',Anek';let max=Math.max(1,...data.map(v=>ctx.measureText(v[1]).width));return Math.min(cap,cap*Math.max(1,width)/max)}
   const slots=items.filter(v=>v[1]).length||1
   const rectangle=(x,yy,width,h,c,r=0,id)=>'<rect x="'+x+'" y="'+yy+'" width="'+width+'" height="'+h+'" rx="'+Math.min(r,h/2,width/2)+'" fill="'+(id?Finish.swatch(c,id):c)+'" stroke="'+inkColor+'" stroke-opacity=".14" stroke-width=".6"/>'
   const rect=(x,y,w,h,c,r,id)=>{
    const pat=Studio.state().patterns?.all
    if(id!=='ramp'||!pat||c!=='url(#kmsRamp)'||pat.mode==='plain'&&+pat.kind)return rectangle(x,y,w,h,c,r,id)
    return '<g opacity="'+pat.alpha/100+'">'+rectangle(x,y,w,h,c,r)+(+pat.kind?rectangle(x,y,w,h,'transparent',r,'overlay'):'')+'</g>'
   }
   if(!cats&&bandLabels&&s.design==='auto'&&s.direction==='auto'&&s.place==='auto'&&!Finish.patterned()&&!Studio.state().labels?.[s.method]){
    const paints=max===min?[fillFor(min)]:fills
    const cell=w/paints.length,sz=Math.min(f,cell*1.5/Math.max(...bandLabels.map(v=>v.length),1))
    const naW=Math.min(w*.46,Math.max(f*4.5,77)),top=line+gap
    const px=48+(W-96-w)*s.lx/100,py=36+(H-94-top-b-line-gap)*s.ly/100
    const showNA=exceptions.some(a=>a[2]==='missing');let html=label(0,f,customHeading,showNA?w-naW-8:w,'start',inkColor,f)
    if(showNA)html+=rectangle(w-naW,2,f*.88,f*.88,fillFor(null),3,'missing')+label(w-naW+f+4,f,missing(),naW-f-4,'start',inkColor,f*.87)
    html+='<defs><clipPath id="legendStrip"><rect x="0" y="'+top+'" width="'+w+'" height="'+b+'" rx="'+Math.min(b*.4,s.radius)+'"/></clipPath></defs><g clip-path="url(#legendStrip)">'
    paints.forEach((c,i)=>{html+='<rect x="'+i*cell+'" y="'+top+'" width="'+(cell+.2)+'" height="'+b+'" fill="'+Finish.swatch(c,'b'+i)+'"/>'})
    html+='</g>'
    bandLabels.forEach((t,i)=>{html+=label(i*cell,top+b+gap+sz,t,cell-2,'start',inkColor,sz)})
    if(Object.keys(custom).length)html+=label(0,-gap,tr('Custom fills excluded','ಸ್ವಂತ ಬಣ್ಣಗಳನ್ನು ಹೊರತುಪಡಿಸಿ'),w,'start',inkColor,f*.8)
    return '<g transform="translate('+px+' '+py+')" pointer-events="none">'+(s.paper?'<rect x="-12" y="-10" width="'+(w+24)+'" height="'+(top+b+line+gap+22)+'" rx="12" fill="'+s.paperInk+'" fill-opacity="'+s.alpha/100+'"/>':'')+html+'</g>'
   }
   if(cats?categoryHeading(cats):customHeading){out+=label(0,f,cats?categoryHeading(cats):s.head.trim()||title+(rank?tr(' · rank',' · ಶ್ರೇಣಿ'):''),w,'start',inkColor,f+1);y+=line+gap}
   if(bar&&items.length){
    const inside=place==='inside',length=vertical?Math.max(120,items.length*(line+gap)):w
    const ramp=smooth?(min===max?[fillFor(min),fillFor(min)]:p):items.map(a=>a[0])
    const stops=ramp.map((c,i)=>{let stop=t=>'<stop offset="'+t+'" stop-color="'+c+'"/>';return smooth?stop(i/(ramp.length-1)):stop(i/ramp.length)+stop((i+1)/ramp.length)}).join('')
    const thick=vertical&&inside?w:b
    out+='<defs><linearGradient id="kmsRamp" '+(vertical?'x2="0%" y2="100%"':'')+'>'+stops+'</linearGradient></defs>'+rect(0,y,vertical?thick:length,vertical?length:thick,'url(#kmsRamp)',style==='pill'?thick/2:0,'ramp')
    const available=vertical?(inside?w-12:w-thick-6):w/slots-4
    let commonSize=uniformSize(items,available,inside?Math.min(f,b*.8):f)
    items.forEach(([c,t],i)=>{
     let ratio=smooth?fraction(valuesAt[i]):(i+.5)/items.length
     if(!smooth&&['ends','mid'].includes(place)&&items.length>1)ratio=i===0?0:i===items.length-1?1:.5
     const tc=inside&&s.autoInk?ink(c):inkColor
     if(vertical)out+=label(inside?w/2:thick+6,y+f+ratio*(length-line),t,inside?w-12:w-thick-6,inside?'middle':'start',tc,commonSize)
     else out+=label(ratio===0?4:ratio===1?w-4:w*ratio,y+(inside?b*.5+Math.min(f,b*.8)*.34:b+f+4),t,available,ratio===0?'start':ratio===1?'end':'middle',tc,commonSize)
    })
    y+=vertical?length:b+(inside?0:line+4)
   }
   function blocks(data,isExtra){
    if(!data.length)return
    const beside=isExtra||place==='beside',inside=!isExtra&&place==='inside'
    const spacing=!isExtra&&style==='joined'?0:Math.min(gap,w/12)
    const cols=vertical?1:Math.min(data.length,beside?Math.max(1,Math.floor(w/132)):Math.max(1,Math.floor(w/(manual?88:38))))
    const cell=(w-spacing*(cols-1))/cols,size=Math.min(b,cell),bw=beside||circle?size:cell
    const rh=beside?Math.max(line,size):inside?size:size+line+2
    const commonSize=uniformSize(data,beside?cell-size-8:inside?bw-4:cell-1,inside?Math.min(f,size*.8):f)
    data.forEach(([c,t,id],i)=>{
     const x=i%cols*(cell+spacing),yy=y+Math.floor(i/cols)*(rh+spacing)
     const left=beside?x:x+(cell-bw)/2
     out+=rect(left,yy+(beside?(rh-size)/2:0),bw,size,c,circle?size/2:style==='soft'||style==='auto'?s.radius:0,id)
     if(beside)out+=label(x+size+6,yy+rh/2+f*.34,t,cell-size-8,'start',inkColor,commonSize)
     else if(inside)out+=label(x+cell/2,yy+size/2+Math.min(f,size*.8)*.34,t,bw-4,'middle',s.autoInk?ink(c):inkColor,commonSize)
     else out+=label(x+cell/2,yy+size+f+2,t,cell-1,'middle',inkColor,commonSize)
    })
    y+=Math.ceil(data.length/cols)*(rh+spacing)-spacing
   }
   if(!bar)blocks(items,false)
   if(!cats&&exceptions.length){y+=gap;blocks(exceptions,true)}
   const overrides=shown().filter(a=>Studio.state().patterns?.['r'+a.c])
   if(overrides.length&&overrides.length<=12){y+=gap;blocks(overrides.map(a=>[a.lastFill,labelFor(a),'r'+a.c]),true)}
   if(Object.keys(custom).length||overrides.length>12){out+=label(0,y+f,tr('Custom fills excluded','ಸ್ವಂತ ಬಣ್ಣಗಳನ್ನು ಹೊರತುಪಡಿಸಿ'),w,'start',inkColor,f*.8);y+=line}
   const z=Math.min(1,(H-116)/Math.max(1,y)),x=48+(W-96-w*z)*s.lx/100,top=36+(H-94-y*z)*s.ly/100
   return '<g transform="translate('+x+' '+top+') scale('+z+')" pointer-events="none">'+(s.paper?'<rect x="-12" y="-10" width="'+(w+24)+'" height="'+(y+22)+'" rx="12" fill="'+s.paperInk+'" fill-opacity="'+s.alpha/100+'"/>':'')+out+'</g>'
  }
  window.atlasScale={customHeading,bandLabels,min,max,cuts,fills,p,rows,exceptions,fillFor,smooth,manual};return {color:fillFor,render,bucket,names,mode:s.method,split,smooth}
 }
 function useTheme(){
  const k=s.method==='ranges'?'rangePalette':'palette'
  s.palette=s[k]='theme';field.value=last=JSON.stringify(s);panel()
 }
 return {build,useTheme,translate}
})()
