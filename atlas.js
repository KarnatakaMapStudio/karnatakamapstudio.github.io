;(()=>{
 const card=view.closest('.workspace')
 function el(tag,parent,cls=''){const n=document.createElement(tag);n.className=cls;parent.append(n);return n}
 const head=el('div',card,'atlasHead'),title=el('strong',head),layers=el('div',head,'atlasSwitch'),toggle=el('button',head,'posterSwitch')
 card.prepend(head)
 const compass=el('div',card,'compass')
 compass.innerHTML='<b>N</b><svg viewBox="0 0 20 25" aria-hidden="true">'+northShape()+'</svg>'

 const under=el('div',card,'atlasCanvas'),over=el('div',card,'atlasCanvas atlasTop')
 card.insertBefore(under,view)
 function paintBackground(){
  for(const [host,keys] of [[under,['bed']],[over,['front','widgets','rim']]]){
   const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
   svg.setAttribute('viewBox','0 0 '+W+' '+H);svg.setAttribute('preserveAspectRatio','none')
   for(const key of keys){
    const layer=paper.querySelector('g[data-'+key+']')
    if(!layer)continue
    const copy=layer.cloneNode(true)
    copy.querySelectorAll('defs').forEach(n=>n.remove())
    svg.append(copy)
   }
   host.replaceChildren(svg)
  }
  under.classList.toggle('checker',transparentMap.checked)
  compass.dataset.corner=northCorner.value
  compass.style.color=transparentMap.checked?'#152e49':ink(backgrounds[ground][1])
  compass.style.setProperty('--northLight',!transparentMap.checked&&ink(backgrounds[ground][1])==='#ffffff'?'#243b59':'#fff')
 }
 let atlas=true,box=null,lastLevel
 const buttons=['India','IndiaD'].map(k=>{
  const b=el('button',layers)
  b.type='button'
  b.onclick=()=>{if(level!==k&&!exportBtn.disabled){inLayer.value=k;inLayer.dispatchEvent(new Event('change',{bubbles:true}))}}
  return b
 })
 function setMode(on){
  atlas=on;card.classList.toggle('atlasMode',on)
  if(!on){box=null}
  scale(1);view.scrollTo(0,0);refresh()
 }
 toggle.type='button';toggle.onclick=()=>setMode(!atlas)
 const posterForEdit=()=>{if(atlas)setMode(false)}
 addText.addEventListener('click',posterForEdit)
 textPanel.addEventListener('input',e=>{if(e.target.closest('#noteTools'))posterForEdit()})
 window.fitAtlas=sizeMap
 function sizeMap(){
  pct.classList.toggle('zoomChanged',zoom!==1)
  if(!atlas||!box||!view.clientWidth)return
  if(card.classList.contains('withKey')){
   // Fit the original SVG page, with its actual legend coordinates and selected ratio.
   const fit=Math.min((view.clientWidth-8)/W,(view.clientHeight-8)/H)*zoom
   for(const [k,n] of Object.entries({mw:W*fit,mh:H*fit,sw:W*fit,sh:H*fit,sx:0,sy:0}))paper.style.setProperty('--'+k,n+'px')
   return
  }
  const [x,y,w,h]=box,sf=Math.min(view.clientWidth*.925/w,view.clientHeight*.91/h)*zoom
  for(const [k,n] of Object.entries({mw:w*sf,mh:h*sf,sw:W*sf,sh:H*sf,sx:-x*sf,sy:-y*sf}))paper.style.setProperty('--'+k,n+'px')

 }
 function refresh(){
  if(!paper.firstElementChild||!features.length){box=null;under.replaceChildren();over.replaceChildren();return}
  if(lastLevel!==level){
   lastLevel=level
   if(!atlas&&stylePanel.hidden&&textPanel.hidden&&$('tapstrip').hidden){setMode(true);return}
  }
  window.syncQuick?.()
  title.textContent=titleInput.value||brand.textContent;title.title=title.textContent
  layers.hidden=!atlas||!['India','IndiaD'].includes(level)
  buttons[0].textContent=tr('States','ರಾಜ್ಯಗಳು');buttons[1].textContent=tr('Districts','ಜಿಲ್ಲೆಗಳು')
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',level===(i?'IndiaD':'India')))
  toggle.textContent=atlas?tr('Poster','ಪೋಸ್ಟರ್'):tr('Map','ನಕ್ಷೆ')
  toggle.title=atlas?tr('Show export layout','ಪೋಸ್ಟರ್ ನೋಡಿ'):tr('Show map','ನಕ್ಷೆ ನೋಡಿ')
  compass.hidden=!atlas||!north.checked;compass.firstChild.textContent=tr('N','ಉ')
  const hasKey=!!paper.querySelector('g[data-value-key] :is(rect,text,path),g[data-map-heading] text,g[data-map-source] text')
  card.classList.toggle('withKey',hasKey)
  card.classList.toggle('clearPage',transparentMap.checked)
  if(!atlas)return
  if(hasKey){
   under.replaceChildren();over.replaceChildren()
   box=[0,0,W,H];sizeMap();return
  }
  paintBackground()
  let x=Infinity,y=Infinity,r=-Infinity,b=-Infinity
  const active=shown()
  for(const a of active){if(!a.box)continue;let [u,v,w,h]=a.box;x=Math.min(x,u);y=Math.min(y,v);r=Math.max(r,u+w);b=Math.max(b,v+h)}
  paper.classList.toggle('denseMap',active.length>100)
  box=r>x&&b>y?[x,y,r-x,b-y]:[0,0,W,H];sizeMap()
 }
 new MutationObserver(refresh).observe(paper,{childList:true})
 new MutationObserver(sizeMap).observe(pct,{childList:true})
 new ResizeObserver(()=>{if(atlas&&box){sizeMap()}}).observe(view)
 new MutationObserver(()=>{if(editor.hidden){atlas=true;card.classList.add('atlasMode');lastLevel='';box=null}}).observe(editor,{attributes:true,attributeFilter:['hidden']})
 card.classList.add('atlasMode');toggle.textContent=tr('Poster','ಪೋಸ್ಟರ್')
 compass.hidden=layers.hidden=true
})()
