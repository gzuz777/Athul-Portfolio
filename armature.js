// Points in the illustration's 636 × 815 design space.
// A shoulder drives the entire linkage, a second bearing turns the held object.
;(async()=>{
 const src=$('#rig')
 try{await src.decode()}catch{return}
 // On small screens the bearings and tools share one pre-rendered surface.
 // Keep independent tap targets and the fine ink details in design coordinates.
 if(src.currentSrc.endsWith('/mobile-arms.webp')){
  const stage=document.createElement('div')
  stage.id='armature'
  stage.className='compactRig'
  const plate=new Image()
  plate.alt=''
  plate.src=src.currentSrc
  stage.append(plate)
  for(const [i,[,title,u,v,size]] of layers.entries()){
   const hit=document.createElement('button')
   hit.className='toolTarget'
   hit.setAttribute('aria-label','Scan '+title)
   Object.assign(hit.style,{width:size*88+'%',height:size*62+'%',left:(u-size*.44)*100+'%',top:(v-size*.31)*100+'%'})
   hit.onclick=()=>n===i+1?openPage(n):go(i+1)
   stage.append(hit)
  }
  figure.insertBefore(stage,src.closest('picture').nextSibling)
  main.classList.add('rigged')
  return
 }
 const W=636,H=815,r=src.naturalWidth/W
 const steady=matchMedia('(pointer:coarse), (max-width:980px), (max-aspect-ratio:11/10)')
 const stage=document.createElement('div')
 stage.id='armature'
 const base=document.createElement('canvas')
 base.width=src.naturalWidth;base.height=src.naturalHeight
 const pen=base.getContext('2d')
 pen.scale(r,r);pen.drawImage(src,0,0,W,H)
 pen.clearRect(0,214,20,46)
 // Keep translucent ink on its own plane so articulated edges stay clean.
 const ink=base.cloneNode(),art=base.cloneNode()
 const rgba=pen.getImageData(0,0,base.width,base.height),haze=pen.createImageData(rgba.width,rgba.height)
 for(let j=3;j<rgba.data.length;j+=4){
  const a=rgba.data[j]
  if(a<247){
   haze.data[j-3]=49;haze.data[j-2]=108;haze.data[j-1]=235
   const blue=rgba.data[j-1]-rgba.data[j-3]
   haze.data[j]=Math.min(Math.max(0,blue-42)*1.3,Math.max(0,a-76))
   rgba.data[j]=(a-217)*8.5
  }
 }
 ink.getContext('2d').putImageData(haze,0,0)
 art.getContext('2d').putImageData(rgba,0,0)
 pen.putImageData(rgba,0,0)
 ink.className='mist'
 
 const links=document.createElementNS('http://www.w3.org/2000/svg','svg')
 links.setAttribute('viewBox','0 0 636 815')
 links.setAttribute('preserveAspectRatio','none')
 links.style.cssText='position:absolute;inset:0;width:100%;height:100%'
 links.innerHTML=[[177,198,174],[420,198,174],[193,379,322],[410,379,322],[185,470,386],[407,480,386]].map(([x,y,v])=>
  '<g stroke-linecap="round">'+[ [20,'#161920'],[16,'#aab1b9'],[12,'#f2f5fa'],[8,'#275ec6'],[3,'#8acdff'] ].map(([w,c])=>'<path d="M300 '+v+' L'+x+' '+y+'" stroke="'+c+'" stroke-width="'+w+'"/>').join('')+
  '<circle cx="'+x+'" cy="'+y+'" r="14" stroke="#20232d" stroke-width="3" fill="#bec6d1"/><circle cx="'+x+'" cy="'+y+'" r="8" stroke="#fff" fill="#34373c"/></g>').join('')
 stage.append(ink,links)
 if(motion){
  // Follow the ink already painted above each palm in the 636 x 815 drawing.
  const wisps=links.cloneNode(false)
  wisps.setAttribute('aria-hidden','true')
  wisps.classList.add('palmInk')
  for(const d of ['M102 242 C122 222 79 211 51 214 S13 205 29 190 Q47 175 91 183','M483 253 C440 241 482 216 545 218 S608 191 574 186 Q537 179 507 201']){
   const path=document.createElementNS(links.namespaceURI,'path')
   path.setAttribute('d',d)
   path.setAttribute('pathLength','100')
   wisps.append(path)
  }
  stage.insertBefore(wisps,links)
 }
 const specs=[
 [1,177,198,90,164,'M0 25L125 49L166 118V142L111 148L102 173L89 184H0Z'],
 [2,420,198,506,166,'M470 0H636V172L518 182L495 175L493 151L439 140L430 48L456 46L465 6Z'],
 [4,193,379,132,413,'M0 320H82L127 365V397L139 402L144 416L132 432L150 473L125 486L95 484L66 469H0Z'],
 [5,410,379,450,419,'M454 354L511 312H605V460H462L440 427L455 409Z'],
 [6,185,470,115,565,'M0 478H75L100 488L100 549L115 551L127 570L137 584L143 631L109 689H0Z'],
 [7,407,480,474,574,'M460 485H533L545 461H636V687H458V592L465 560L478 548L458 498Z'],
 [3,292,142,292,142,null]
 ]
 // Both ends belong to the same rigid link. The hand pivots on the far bearing.
 function shaft(arm,id,x,y,wx,wy){
  const len=Math.hypot(wx-x,wy-y),deg=Math.atan2(wy-y,wx-x)*180/Math.PI
  const svg=links.cloneNode(false)
  svg.style.overflow='visible'
  const metal='url(#steel'+id+')',glass='url(#blue'+id+')'
  function gradient(name,colors){
   return '<linearGradient id="'+name+id+'" x2="0" y2="1">'+colors.map((c,i)=>'<stop offset="'+i/(colors.length-1)+'" stop-color="#'+c+'"/>').join('')+'</linearGradient>'
  }
  const bearing=u=>'<g transform="translate('+u+' 0)"><circle r="15" fill="'+metal+'"/><circle r="11" fill="#646973"/><circle r="8" fill="'+metal+'"/><circle r="4" fill="#878b90"/><path d="M-2 2L2 -2M-10 -8Q-4 -15 5 -12" stroke="white" stroke-width="1.2"/></g>'
  const band=u=>'<rect x="'+u+'" y="-13" rx="2" width="9" height="26" fill="'+metal+'"/><path d="M'+(u+3)+' -12v24" stroke-width=".9"/>'
  const cable='M8 1 Q'+len*.5+' '+(wx<x?-64:64)+' '+(len-8)+' 1'
  svg.innerHTML='<defs>'+gradient('steel',['35363c','fafafa','a2a3a5','f8f8f8','686973','303039','a8acb7'])+gradient('blue',['111f48','2570dc','bddfff','2c85ec','1353c4','23406c'])+'</defs>'+
   '<g transform="translate('+x+' '+y+') rotate('+deg+')" stroke="#24252b" stroke-width="1.8">'+
   '<path d="'+cable+'" stroke-width="5" fill="none"/><path d="'+cable+'" stroke="#bbb" stroke-width="3" stroke-dasharray="1 1" fill="none"/>'+
   '<rect x="0" y="-11" width="'+len+'" height="22" fill="'+metal+'"/><rect x="11" y="-8" width="'+(len-22)+'" height="16" fill="'+glass+'"/>'+
   '<path d="M16 4l10 -6 3 4 9 -6 -3 5 9 -2 6 -4" fill="none" stroke="#fff" stroke-width="1.4"/>'+
   band(10)+band(len-19)+bearing(0)+bearing(len)+'</g>'
  arm.prepend(svg)
 }
 function part(path,parent){
  const mask=new Path2D(path),piece=document.createElement('canvas')
  const pts=path.match(/[MLHVZ]|[0-9]+/g)
  let x=0,y=0,xs=[],ys=[]
  for(let j=0;j<pts.length;){
   const op=pts[j++]
   if(op==='Z')break
   if(op!=='V')x=Number(pts[j++])
   if(op!=='H')y=Number(pts[j++])
   xs.push(x);ys.push(y)
  }
  const l=Math.min(...xs),top=Math.min(...ys),w=Math.max(...xs)-l,h=Math.max(...ys)-top
  piece.width=Math.ceil(w*r);piece.height=Math.ceil(h*r)
  Object.assign(piece.style,{left:l/W*100+'%',top:top/H*100+'%',width:w/W*100+'%',height:h/H*100+'%'})
  const c=piece.getContext('2d');c.scale(piece.width/w,piece.height/h);c.translate(-l,-top)
  c.clip(mask)
  c.drawImage(art,0,0,W,H)
  parent.append(piece)
 }
 const group=(parent,x,y)=>{
  const el=document.createElement('div')
  el.style.transformOrigin=x/W*100+'% '+y/H*100+'%'
  parent.append(el);return el
 }
 // Local details stay registered to their rotating wrist.
 function details(id,wrist){
  const drawings={
   1:[5,32,133,90,'<clipPath id="displayCut"><path d="M19 44L113 59L121 105L30 108Z"/></clipPath><g clip-path="url(#displayCut)"><path class="shine" d="M-16 34L10 115" stroke="white" stroke-width="12" opacity=".59"/><path class="shine" d="M-4 34L22 115" stroke="white" stroke-width="2"/></g>'],
   2:[476,36,102,104,'<g class="tick"><path d="M526 96V48" stroke="#205dce" stroke-width="1.8"/><circle cx="526" cy="88" r="3.2" fill="#2858ab"/></g>'],
   4:[17,342,115,130,'<g transform="translate(36 356) rotate(-33)" stroke="#316bc4" stroke-width="1.6" opacity=".85"><path class="write" d="M-12 12h23m-23 5h17m-17 5h20m-20 6h12M-10 74h22m-22 6h16m-16 6h21"/></g>'],
   5:[458,313,107,132,'<clipPath id="flaskCut"><ellipse cx="512" cy="398" rx="41" ry="34"/></clipPath><g clip-path="url(#flaskCut)"><path fill="none" class="liquid" d="M427 399q20 -9 40 0t40 0t40 0t40 0" stroke="#70dafe" stroke-width="3"/>'+[488,498,505,516,526,536].map((x,i)=>'<circle class="bubble" cx="'+x+'" cy="412" r="'+(2+i%3)+'" fill="#84c6ff" stroke="white" style="animation-delay:-'+(i*.47)+'s"/>').join('')+'</g>'],
   6:[80,456,67,87,'<g fill="none" stroke="#3178df" stroke-width="2.6" stroke-linecap="round"><path class="ring" d="M98 491q11 9 1 23"/><path class="ring" style="animation-delay:.18s" d="M105 484q18 16 2 36"/><path class="ring" style="animation-delay:.36s" d="M113 477q25 23 2 50"/></g>'],
   7:[455,459,151,234,'<path class="draft" d="M467 663Q522 688 594 658" stroke="#3479eb" stroke-width="2" fill="none"/><circle class="pivot" cx="557" cy="506" r="6" stroke="#3282f5" stroke-width="2" fill="none"/>']
  }
  const [x,y,w,h,content]=drawings[id]
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
  svg.setAttribute('viewBox',[x,y,w,h].join(' '))
  svg.setAttribute('preserveAspectRatio','none')
  svg.setAttribute('aria-hidden','true')
  svg.style.cssText='position:absolute;left:'+100*x/W+'%;top:'+100*y/H+'%;width:'+100*w/W+'%;height:'+100*h/H+'%;pointer-events:none'
  svg.innerHTML=content
  wrist.append(svg)
 }
 const nodes=specs.map(([id,x,y,wx,wy,outline],index)=>{
  const arm=group(stage,x,y),wrist=group(arm,wx,wy)
  if(id&&id!==3){
   arm.className='mechanism'
   arm.style.setProperty('--lag',(index*46+80)+'ms')
  }
  if(outline){
   shaft(arm,id,x,y,wx,wy)
   part(outline,wrist)
   if(motion)details(id,wrist)
   const sign=index%2?1:-1
   arm.style.setProperty('--fold',sign*[100,100,78,78,-98,-98][index]+'deg')
   wrist.className='wrist'
  }
  let hit
  if(id){
   const [,title,u,v,size]=layers[id-1]
   hit=document.createElement('button')
   hit.className='toolTarget'
   hit.setAttribute('aria-label','Scan '+title)
   hit.dataset.hint=id===5?'My experiments':title
   Object.assign(hit.style,{width:size*88+'%',height:size*62+'%',left:(u-size*.44)*100+'%',top:(v-size*.31)*100+'%'})
   hit.onclick=()=>n===id?openPage(id):go(id)
   hit.onpointerenter=e=>{if(e.pointerType==='mouse')arm.classList.add('over')}
   hit.onpointerleave=()=>arm.classList.remove('over')
   wrist.append(hit)
  }
  return {id,arm,wrist,hit,amount:0,index}
 })
 figure.insertBefore(stage,src.closest('picture').nextSibling)
 main.classList.add('rigged')
 let scanDelay,readyWidth,readyHeight,px=0,py=0,dx=0,dy=0,stamp=0,previous=-1,from=0
 main.addEventListener('pointermove',e=>{
  if(e.pointerType==='mouse'){px=e.clientX/innerWidth*2-1;py=e.clientY/innerHeight*2-1}
 })
 main.addEventListener('pointerleave',()=>{px=py=0})
 const wire=$('#wire'),end=document.createElementNS('http://www.w3.org/2000/svg','rect')
 end.setAttribute('width',5);end.setAttribute('height',5);end.setAttribute('fill','var(--blue)')
 $('#connector').append(end)
 function update(time){
  requestAnimationFrame(update)
  if(privacyScreen.open||pendingWave||document.hidden)return
  if(main.hidden||!n){previous=-1;return}
  if(previous===serial&&readyWidth===innerWidth&&readyHeight===innerHeight&&
    (!motion||(steady.matches&&time-from>scanDelay+950)))return
  readyWidth=innerWidth;readyHeight=innerHeight
  const interval=1000/(steady.matches?30:60)
  if(time-stamp<interval-1)return
  stamp=Math.max(stamp+interval,time-1)
  const t=time*.001
  if(previous!==serial){
   previous=serial;from=time
   scanDelay=main.classList.contains('quickLayer')?160:980
   focusBox.style.translate='none';focusBox.style.width=focusBox.style.height=''
   layout()
   focusBox.querySelector('span')?.remove();const label=document.createElement('span');focusBox.append(label)
   for(const o of nodes){
    o.arm.classList.toggle('selectedTool',o.id===n)
    if(o.hit)o.hit.tabIndex=n===o.id?-1:0
    if(motion&&!steady.matches&&o.id===n&&n!==3){
     o.wrist.animate([{scale:1,rotate:'0deg'},{scale:1.015,rotate:(o.index%2?-2:2)+'deg',offset:.45},{scale:1,rotate:'0deg'}],{duration:970,easing:'ease-in-out'})
    }
   }
  }
  const elapsed=time-from
  if(motion&&elapsed<scanDelay-60)return
  const target=nodes.find(o=>o.id===n).hit.getBoundingClientRect()
  const phone=narrow.matches&&!low.matches
  const side=focusBox.offsetWidth
  const cx=Math.max(side*.5+8,Math.min(innerWidth-side*.5-8,target.left+target.width/2))
  const cy=Math.max(side*.5+50,Math.min(innerHeight-side*.5-30,target.top+target.height/2))
  const box=card.getBoundingClientRect(),dir=cx>box.right?1:-1
  const originX=focusBox.offsetLeft,originY=focusBox.offsetTop
  dx+=(px-dx)*.09;dy+=(py-dy)*.09
  if(motion&&!steady.matches){
   stage.style.transform='translate('+(3*Math.sin(t*.94)+dx*4)+'px,'+(5*Math.cos(t*1.04)+dy*4)+'px)'
   for(const o of nodes){
    const {arm,wrist,index:i,id}=o,sign=i%2?1:-1
    o.amount+=((arm.classList.contains('over')?1:0)-o.amount)*.1
    const phase=t*(1.48+.13*i)+i*2.17
    const swing=Math.sin(phase)*.69+Math.sin(phase*.53+.8)*.31
    const bend=Math.cos(phase*1.32)*.68+Math.sin(phase*.86)*.32
    if(id===3)continue
    const selected=n===id
    const a=sign*(swing*(selected?1.6:2.5)+dy*1.2-o.amount*1.8)+dx*1.3
    arm.style.transform='rotate('+a+'deg)'
    wrist.style.transform='rotate('+(bend*(selected?2.4:3.6)-a*.46+dx*1.3+(id===6?Math.sin(t*10)*.7*Math.max(0,Math.sin(t*2.6)):0))+'deg)'
   }
  }
  if(steady.matches&&stage.style.transform){
   stage.style.transform=''
   for(const {arm,wrist} of nodes){arm.style.transform='';wrist.style.transform=''}
  }
  focusBox.style.translate=(cx-side/2-originX)+'px '+(cy-side/2-originY)+'px'
  const a=phone?Math.min(box.right-10,Math.max(box.left+10,cx)):dir===1?box.right:box.left,b=phone?box.top:box.top+18
  const tx=phone?cx+(n===3?-1:cx<innerWidth/2?-1:1)*side*.5:cx-dir*side/2,ty=phone?cy+side*.28:Math.max(cy-side*.38,Math.min(cy+side*.38,b+21))
  wire.setAttribute('d',phone?'M'+a+' '+b+' V'+(b-10)+' H'+(n===3||cx<innerWidth/2?5:innerWidth-5)+' V'+ty+' H'+tx:'M'+a+' '+b+' H'+(tx-dir*24)+' L'+tx+' '+ty)
  const start=$('#connector rect');start.setAttribute('x',a-2.5);start.setAttribute('y',b-2.5)
  end.setAttribute('x',tx-2.5);end.setAttribute('y',ty-2.5)
  const progress=motion?Math.min(100,Math.max(0,Math.floor((elapsed-scanDelay)/(scanDelay===160?4.6:7)))):100
  if(focusBox.lastElementChild?.textContent===String(progress).padStart(3,'0')+'%')return
  const status=card.querySelector('#scanStatus')
  if(status)status.textContent=(progress===100?'Locked':'Scan')+' / '+String(progress).padStart(3,'0')+'%'
  if(focusBox.lastElementChild)focusBox.lastElementChild.textContent=String(progress).padStart(3,'0')+'%'
  if(progress===100)focusBox.dataset.code='Locked / '+layers[n-1][0]
 }
 requestAnimationFrame(update)
})()
