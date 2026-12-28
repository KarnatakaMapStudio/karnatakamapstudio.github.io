'use strict';
// Font bytes stay in this browser. Projects store stable family IDs only.
const FontLibrary=(()=>{
 const menu=[fontSelect,outerFont,$('fxvalueFont'),$('fxmarkFace'),$('fxlegendFont')]
 const items=new Map(),ext=/\.(ttf|otf|woff2?)$/i,limit=24*1024*1024
 const storage=new Promise((ok,fail)=>{
  const r=indexedDB.open('KMS-fonts',1)
  r.onupgradeneeded=()=>r.result.createObjectStore('files',{keyPath:'id'})
  r.onsuccess=()=>ok(r.result);r.onerror=()=>fail(r.error)
 })
 async function dbOp(method,value){
  const db=await storage
  return new Promise((ok,fail)=>{
   const tx=db.transaction('files',method==='getAll'?'readonly':'readwrite'),req=tx.objectStore('files')[method](value)
   tx.oncomplete=()=>ok(req.result);tx.onabort=()=>fail(tx.error)
  })
 }
 // Read only font entries from the central directory. Never extract paths to disk.
 async function* entries(file){
  if(file.size>96*1024*1024)throw Error()
  if(ext.test(file.name)){yield [file.name,file];return}
  const buf=await file.arrayBuffer(),view=new DataView(buf)
  const int=i=>view.getUint32(i,true),short=i=>view.getUint16(i,true)
  let end=buf.byteLength-22
  while(end>=0&&end>=buf.byteLength-65557&&int(end)!==0x06054b50)end--
  if(end<0||int(end)!==0x06054b50)throw Error()
  let p=int(end+16),total=0
  for(let j=0;j<short(end+10);j++){
   if(int(p)!==0x02014b50)throw Error()
   const n=short(p+28),path=new TextDecoder().decode(new Uint8Array(buf,p+46,n)),method=short(p+10),len=int(p+20),size=int(p+24),off=int(p+42),flag=short(p+8)
   p+=46+n+short(p+30)+short(p+32)
   if(!ext.test(path)||path.includes('__MACOSX')||path.split('/').pop().startsWith('._'))continue
   if((flag&1)||![0,8].includes(method)||size>limit||int(off)!==0x04034b50){yield [path,null];continue}
   const start=off+30+short(off+26)+short(off+28)
   if(start+len>end||(total+=size)>96*1024*1024)throw Error()
   let blob=file.slice(start,start+len)
   if(method===8){
    const reader=blob.stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader()
    let chunks=[],bytes=0
    for(;;){let {done,value}=await reader.read();if(done)break
     if((bytes+=value.length)>size){await reader.cancel();throw Error()}chunks.push(value)}
    blob=new Blob(chunks)
   }
   yield [path.split('/').pop(),blob.size===size?blob:null]
  }
 }
 async function register(record,save){
  const {id,name,blob}=record
  if(items.has(id))return false
  const face=await new FontFace(id,await blob.arrayBuffer(),{weight:'100 900'}).load()
  if(save)await dbOp('put',record)
  document.fonts.add(face);items.set(id,{name,face,blob})
  for(const select of menu)select.add(new Option(name,id))
  return true
 }
 async function css(id){
  const record=items.get(id)
  if(!record)return embedded('Anek')
  if(!fontCSS[id]){
   const url=await new Promise((ok,fail)=>{const reader=new FileReader();reader.onload=()=>ok(reader.result);reader.onerror=fail;reader.readAsDataURL(record.blob)})
   fontCSS[id]='@font-face{font-family:'+id+';src:url('+url+');font-weight:100 900}'
  }
  return fontCSS[id]
 }
 let unavailable=false
 const ready=(async()=>{try{for(const record of await dbOp('getAll'))try{await register(record,false)}catch{unavailable=true}}catch{unavailable=true}})()
 async function open(){
  await ready
  popup(tr('Manage fonts','ಅಕ್ಷರಶೈಲಿಗಳು'),'<input id="newFonts" type="file" multiple accept=".ttf,.otf,.woff,.woff2,.zip"><small>TTF · OTF · WOFF · WOFF2 · ZIP</small><p role="status" id="fontMsg"></p><div id="localFaces"></div>')
  const picker=$('newFonts'),msg=$('fontMsg'),list=$('localFaces')
  if(unavailable)msg.textContent=tr('Some saved fonts or browser storage are unavailable.','ಕೆಲವು ಅಕ್ಷರಶೈಲಿಗಳು ಲಭ್ಯವಿಲ್ಲ.')
  function render(){
   list.replaceChildren()
   for(const [id,{name}] of items){
    const row=document.createElement('div'),sample=document.createElement('p'),remove=document.createElement('button')
    row.textContent=name;sample.style.fontFamily=id+', Anek, sans-serif';sample.textContent='ಕರ್ನಾಟಕ • Udupi 1,234'
    remove.textContent=tr('Remove','ತೆಗೆದುಹಾಕಿ')
    remove.onclick=async()=>{
     if(!confirm(tr('Remove from this device? Projects using this font will use a fallback.','ಈ ಸಾಧನದಿಂದ ಅಳಿಸಬೇಕೇ? ಬದಲಿ ಅಕ್ಷರಶೈಲಿ ಬಳಸಲಾಗುತ್ತದೆ.')))return
     try{await dbOp('delete',id)}catch{msg.textContent=tr('Removal failed','ಅಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ');return}
     document.fonts.delete(items.get(id).face);items.delete(id);delete fontCSS[id]
     for(const select of menu){if(select.value===id)select.value=select===fontSelect||select===outerFont?(kn()?'Anek':'Inter'):'';[...select.options].find(x=>x.value===id)?.remove()}
     render();draw();checkpoint()
    }
    row.append(sample,remove);list.append(row)
   }
  }
  render()
  picker.onchange=async()=>{
   picker.disabled=true;let added=0,duplicate=0,failed=0;msg.textContent=tr('Importing…','ಸೇರಿಸಲಾಗುತ್ತಿದೆ…')
   for(const file of picker.files)try{
    let count=0
    for await(const [name,blob] of entries(file)){
     count++
     try{
      if(!blob||!blob.size||blob.size>limit)throw Error()
      const digest=await crypto.subtle.digest('SHA-256',await blob.arrayBuffer())
      const id='Local'+Array.from(new Uint8Array(digest),v=>v.toString(16).padStart(2,'0')).join('')
      const type='font/'+name.match(ext)[1].toLowerCase()
      if(await register({id,name:name.replace(ext,''),blob:blob.slice(0,blob.size,type)},true))added++
      else duplicate++
     }catch{failed++}
    }
    if(!count)failed++
   }catch{failed++}
   picker.disabled=false;picker.value='';render()
   msg.textContent=tr('Added ','ಸೇರಿಸಲಾಗಿದೆ ')+added+tr(' · Duplicates ',' · ನಕಲು ')+duplicate+tr(' · Failed ',' · ವಿಫಲ ')+failed
  }
 }
 return {open,ready,css}
})()

// Interface palette only. The artwork uses its own explicit SVG attributes.
;(()=>{
 const root=document.documentElement
 const keys=['primary','accent','background','panel','button','text','border']
 const themes={
  default:['Default','ಮೂಲ','4546ca 88eece f5f8ff ffffff eef1fa 18253a dce4ef'],
  teal:['Coastal Teal','ಕರಾವಳಿ','086961 87f0d6 e3f4f1 fbfffe d5f4ed 113b40 b9ddd7'],
  blue:['Ocean Blue','ಸಾಗರ ನೀಲಿ','154e98 92e0ff e7f2ff f9fcff d9ecff 112f55 bcd6f3'],
  lavender:['Lavender','ಲ್ಯಾವೆಂಡರ್','6840a5 e5cfff f4effe fffaff eee3ff 30224c ddd0f2'],
  forest:['Forest Green','ಕಾಡು ಹಸಿರು','255b36 c2ec9e e7f1e4 fdfff9 e2efda 193924 bcd4bd'],
  premium:['Premium Dark','ಗಾಢ','39385e c1b8ff 101020 1c1d33 2a2b48 f2f0ff 41405e'],
  black:['AMOLED Black','ಅಮೋಲೆಡ್ ಕಪ್ಪು','171717 70f4d6 000000 000000 171717 ffffff 373737'],
  ivory:['Warm Ivory','ದಂತವರ್ಣ','8a4c24 ffd695 f9f1df fffdf5 f8ead0 473224 e4cfad'],
  rose:['Rose Pink','ಗುಲಾಬಿ','98355d ffc3dc fdebf3 fffbfe faddea 4e233d ecc5d8'],
  custom:['Custom Theme','ಸ್ವಂತ ಥೀಮ್',''],edit:['Button & UI colours…','ಬಟನ್ ಮತ್ತು ಪರದೆಯ ಬಣ್ಣಗಳು…','']
 }
 const defaults=themes.default[2].split(' ').map(x=>'#'+x)
 let custom=defaults.slice()
 try{const saved=JSON.parse(pref('uiPalette','null'));if(saved?.length===7&&saved.every(v=>/^#[0-9a-f]{6}$/i.test(v)))custom=saved}catch{}
 const current=pref('appearance','system')
 for(const [k,v] of Object.entries(themes))appearance.add(new Option(tr(v[0],v[1]),k))
 function localise(){for(const option of appearance.options){const row=themes[option.value];if(row)option.textContent=tr(row[0],row[1])}}
 mapLanguage.addEventListener('change',localise)
 function apply(k){
  appearance.value=k;remember('appearance',k);skin()
  root.classList.toggle('tinted',!!themes[k]&&k!=='default')
  if(!root.classList.contains('tinted'))return
  const colors=k==='custom'?custom:themes[k][2].split(' ').map(x=>'#'+x)
  keys.forEach((key,i)=>root.style.setProperty('--ui-'+key,colors[i]))
  for(const i of [0,1,4])root.style.setProperty('--on-'+keys[i],ink(colors[i]))
  root.classList.toggle('night',ink(colors[3])==='#ffffff')
 }
 function edit(){
  popup(tr('Button & UI colours','ಬಟನ್ ಮತ್ತು ಪರದೆಯ ಬಣ್ಣಗಳು'),'<div id="uiPalette"></div>')
  const host=$('uiPalette')
  const names=['ಶೀರ್ಷಿಕೆ ಪಟ್ಟಿ','ಮುಖ್ಯ ಬಟನ್‌ಗಳು ಮತ್ತು ಆಯ್ಕೆಗಳು','ಪರದೆಯ ಹಿನ್ನೆಲೆ','ಫಲಕದ ಹಿನ್ನೆಲೆ','ಸಾಮಾನ್ಯ ಬಟನ್‌ಗಳು','ಪರದೆಯ ಪಠ್ಯ','ಅಂಚು']
  const english=['Header','Primary buttons & active tab','App background','Panel background','Regular buttons','Interface text','Borders']
  const tip=document.createElement('small')
  tip.textContent=tr('Tap a swatch or enter a HEX colour. Changes save automatically on this device.','ಬಣ್ಣ ಆಯ್ಕೆ ಮಾಡಿ ಅಥವಾ HEX ನಮೂದಿಸಿ. ಬದಲಾವಣೆಗಳು ಸ್ವಯಂ ಉಳಿಯುತ್ತವೆ.')
  host.append(tip)
  for(const i of [4,1,0,2,3,5,6]){
   const l=document.createElement('label'),a=document.createElement('input')
   const title=tr(english[i],names[i]),hex=document.createElement('input'),row=document.createElement('div')
   row.className='center';l.textContent=title;l.htmlFor=a.id='ui-'+keys[i];a.type='color';a.value=custom[i]
   hex.type='text';hex.value=custom[i];hex.maxLength=7;hex.autocomplete='off';hex.setAttribute('aria-label',title+' HEX')
   hex.oninput=()=>{const v=hex.value.trim().replace(/^#/,'');if(/^[a-f0-9]{6}$/i.test(v)){a.value='#'+v;a.oninput()}}
   hex.onblur=()=>hex.value=a.value
   a.oninput=()=>{hex.value=custom[i]=a.value;remember('uiPalette',JSON.stringify(custom));apply('custom')}
   row.append(l,hex,a);host.append(row)
  }
  let reset=document.createElement('button');reset.textContent=tr('Reset to default','ಮರುಹೊಂದಿಸಿ')
  reset.onclick=()=>{custom=defaults.slice();remember('uiPalette',JSON.stringify(custom));apply('default');modal.close()};host.append(reset)
 }
 const shortcut=document.createElement('button')
 shortcut.type='button';shortcut.className='studioBtn'
 function translateShortcut(){shortcut.textContent=tr(themes.edit[0],themes.edit[1])}
 translateShortcut();mapLanguage.addEventListener('change',translateShortcut)
 shortcut.onclick=()=>{localise();edit()}
 stylePanel.append(shortcut)
 appearance.onchange=()=>{const k=appearance.value;if(['custom','edit'].includes(k)){apply('custom');edit()}else apply(k)}
 night.onchange=()=>{if(appearance.value==='system')skin()}
 apply([...appearance.options].some(o=>o.value===current)?current:'system')
})()
