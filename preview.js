(()=>{
 const rail=document.querySelector('.workspace .tools'),ratioBox=ratio.parentElement,group=plus.parentElement
 group.prepend(plus);group.append(minus,fit)
 ratioBox.classList.add('ratioTile')
 const readout=document.createElement('output')
 readout.setAttribute('aria-hidden','true')
 ratioBox.append(readout)
 const labels=document.createElement('div')
 labels.className='labelTile'
 rail.append(labels)
 const switches=[[showValues,'123','Values','ಮೌಲ್ಯಗಳು'],[showNames,'Aa','Names','ಹೆಸರುಗಳು']].map(([field,text,en,ka])=>{
  const b=document.createElement('button')
  b.type='button';b.textContent=text;b.setAttribute('aria-controls',field.id)
  b.onclick=()=>{field.click();sync()}
  labels.append(b)
  return {b,field,en,ka}
 })
 function sync(){
  readout.value=ratio.value
  ratioBox.title=tr('Aspect ratio','ಅನುಪಾತ')+' · '+ratio.value
  ratio.setAttribute('aria-label',tr('Aspect ratio','ಅನುಪಾತ'))
  for(const {field,b,en,ka} of switches){
   b.setAttribute('aria-pressed',field.checked)
   b.setAttribute('aria-label',b.title=tr(en,ka));b.disabled=field.disabled
  }
 }
 new MutationObserver(sync).observe(paper,{childList:true})
 new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 ratio.addEventListener('change',sync)
 sync()
 // Zoom around a viewport point, including the centre for the toolbar buttons.
 const middle=()=>{let r=view.getBoundingClientRect();return [r.left+view.clientWidth/2,r.top+view.clientHeight/2]}
 function anchor(x,y){let r=paper.getBoundingClientRect();return [(x-r.left)/r.width,(y-r.top)/r.height]}
 function magnify(z,[x,y],[u,v]){
  scale(z)
  let r=paper.getBoundingClientRect()
  view.scrollBy(r.left+u*r.width-x,r.top+v*r.height-y)
 }
 for(const [button,factor] of [[plus,1.25],[minus,.8]])button.onclick=()=>{let p=middle();magnify(zoom*factor,p,anchor(...p))}
 fit.onclick=()=>{scale(1);view.scrollTo(0,0)}
 const updateZoom=()=>view.classList.toggle('magnified',zoom>1)
 new MutationObserver(updateZoom).observe(pct,{childList:true})
 updateZoom()
 let drag=null,moved=false
 view.addEventListener('pointerdown',e=>{
  moved=false
  if(e.pointerType!=='mouse'||e.button!==0||zoom<=1||e.target.closest('[data-note]'))return
  drag=[e.clientX,e.clientY,view.scrollLeft,view.scrollTop]
 })
 view.addEventListener('pointermove',e=>{
  if(!drag||!e.buttons)return
  const [x,y,l,t]=drag
  if(!moved&&Math.hypot(e.clientX-x,e.clientY-y)<5)return
  if(!moved){view.setPointerCapture(e.pointerId);view.classList.add('dragging');moved=true}
  tip.hidden=true;view.scrollTo(l+x-e.clientX,t+y-e.clientY)
 })
 function release(){drag=null;view.classList.remove('dragging')}
 for(const type of ['pointerup','pointercancel','lostpointercapture'])view.addEventListener(type,release)
 view.addEventListener('click',e=>{if(moved){e.stopPropagation();moved=false}},true)
 let pinch
 function pair(t){let a=t[0],b=t[1];return {p:[(a.clientX+b.clientX)/2,(a.clientY+b.clientY)/2],d:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)}}
 view.addEventListener('touchstart',e=>{
  if(e.touches.length!==2||dragNote)return
  const {p,d}=pair(e.touches)
  if(d){e.preventDefault();pinch={a:anchor(...p),z:zoom/d};tip.hidden=true}
 },{passive:false})
 view.addEventListener('touchmove',e=>{
  if(!pinch||e.touches.length!==2)return
  e.preventDefault();const {p,d}=pair(e.touches);magnify(pinch.z*d,p,pinch.a)
 },{passive:false})
 for(const type of ['touchend','touchcancel'])view.addEventListener(type,()=>pinch=null)
})()
