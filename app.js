const $=s=>document.querySelector(s),main=$('main'),scene=$('#scene'),card=$('#card'),focusBox=$('#focus'),detail=$('#detail'),modal=$('dialog'),motion=!matchMedia('(prefers-reduced-motion:reduce)').matches
let n=0,back=0,stepTime=0,serial=0
const compact=matchMedia('(pointer:coarse),(max-width:980px),(max-aspect-ratio:11/10)')
const narrow=matchMedia('(max-width:980px),(max-aspect-ratio:11/10)'),low=matchMedia('(max-height:490px) and (orientation:landscape)')
// Frame the selected tool and its pivot together.
function layout(){
 const w=innerWidth,h=innerHeight,phone=narrow.matches&&!low.matches
 let scale=Math.min(h*(phone?.352:.53),w*(phone?.78:.41)),x=(w-scale)/2,y=h*(phone?.105:.078)
 main.classList.toggle("landscape",low.matches)
 if(!phone)$("#shadow").style.top=""
 if(phone&&!n){
  const upper=$('header').getBoundingClientRect().bottom+6
  const lower=$('#welcome section').offsetTop-10
  const space=Math.max(0,lower-upper)
  scale=Math.min(scale,space/1.5)
  x=(w-scale)/2
  y=upper+(space-scale*1.5)/2
  $("#shadow").style.top=Math.min(lower-6,y+scale*1.49)+"px"
 }
 if(n){
  const [,,u,v,size]=layers[n-1],right=u>.7
  const headerBottom=$('header').getBoundingClientRect().bottom
  const footerTop=$('footer').getBoundingClientRect().top
  const top=headerBottom+6
  let bottom=footerTop-9,left=10,rightEdge=w-10
  if(phone){
   card.style.left=card.style.right=card.style.top=''
   bottom=card.getBoundingClientRect().top-10
  }else if(low.matches){
   card.style.left='3%';card.style.right='auto';card.style.top='auto'
   left=card.getBoundingClientRect().right+12
  }else{
   card.style.left=right?'auto':'4%'
   card.style.right=right?'4%':'auto'
   const nav=$('aside').getBoundingClientRect()
   const half=card.offsetHeight/2
   const limit=(right?nav.top-18:bottom)-half
   card.style.top=Math.max(top+half,Math.min(limit,h*(.28+.46*v)))+'px'
   const bounds=card.getBoundingClientRect()
   if(right)rightEdge=bounds.left-26
   else{left=bounds.right+26;rightEdge=nav.left-12}
  }
  const width=Math.max(1,rightEdge-left),height=Math.max(1,bottom-top)
  // The artwork is in scene coordinates. Only this camera frames a layer.
  const close=n<=3
  const zoom=[0,1.08,1.10,1.24,.91,.92,.745,.745][n]
  const gutter=w*.04+card.offsetWidth+26
  const room=phone||low.matches?width:Math.max(w*.55,w-gutter-Math.max(w*.12,126))
  scale=Math.min(room/(n===3?1.01:1.115),height*zoom)
  if(phone)scale=Math.min(height*(v>.6?.72:.753),width*(n===3?.975:.943))
  if(low.matches)scale=Math.min(scale,height*.84)
  if(!phone&&!low.matches){
   const drift=Math.max(0,gutter-(w-scale)/2)
   x=(w-scale)/2+(right?-drift:drift)
  }else x=left+(width-scale)/2
  // Preserve headroom on the lower layers without following the tool offscreen.
  y=close?top+scale*(n===3?.01:.09):Math.max(top*.65,top+height*.64-v*1.5*scale)
  if(!close)y=Math.min(y,top+height*.07)
  if(phone||low.matches){
   y=close?top+Math.max(scale*.045,(height-scale*1.31)*.48):Math.max(top+scale*.02,bottom-scale*1.47)
  }
  if(phone)$('#cameraClip').style.setProperty('--panelEdge',Math.floor(bottom+6)+'px')
  const side=Math.max(44,scale*size)
  const cx=Math.max(side/2+4,Math.min(w-side/2-4,x+u*scale))
  const cy=y+v*1.5*scale
  Object.assign(focusBox.style,{width:side+'px',height:side+'px',left:cx-side/2+'px',top:cy-side/2+'px'})
  const box=card.getBoundingClientRect(),dir=cx>box.right?1:-1
  const a=phone?cx:dir===1?box.right:box.left,b=phone?box.top:box.top+18
  const edge=cx<w/2?1:-1
  const rail=edge===1?5:w-5
  const targetX=cx-edge*side/2
  const route='M'+a+' '+b+'V'+(b-3)+'H'+rail+'V'+cy+'H'+targetX
  $('#wire').setAttribute('d',phone?route:'M'+a+' '+b+'H'+(cx-dir*(side/2+22))+'L'+(cx-dir*side/2)+' '+Math.min(cy+side*.4,Math.max(cy-side*.4,b+20)))
  const dot=$('#connector rect');dot.setAttribute('x',a-3);dot.setAttribute('y',b-3)
 }
 scene.style.transform='translate3d('+x+'px,'+y+'px,0) scale('+scale/1000+')'
}
function go(i){
const quick=!!(i&&n&&!main.hidden)
main.classList.toggle('quickLayer',quick)
const delay=quick?160:980

burst=performance.now();n=i;serial++;let id=serial
main.classList.toggle('active',!!i);$('#welcome').hidden=!!i;$('#scan').hidden=!i
if(i){
let [code,title,,,size,note,...fields]=layers[i-1]
card.removeAttribute('style')
card.innerHTML='<small>Layer // 0'+i+' / 07<span id=scanStatus aria-hidden=true></span></small><span class=chip>'+code+'　/　#2F6FE0</span><b>'+title+'</b>'+[0,2,4].map(j=>'<span class=field>'+fields[j]+'<span>'+fields[j+1]+'</span></span>').join('')+'<span class=note>'+note+'</span><em><kbd>Enter</kbd>　Open '+title+'</em>'
focusBox.dataset.code='Locked / '+code
$('#count').innerHTML='<em>0'+i+'</em> / 07'
$('aside nav').innerHTML=[-2,-1,0,1,2].map(k=>{let j=(i+6+k)%7;return '<button class="'+(!k?'selected':'')+'" onclick="'+(k?'go('+(j+1)+')':'openPage(n)')+'">0'+(j+1)+'　'+layers[j][1]+'</button>'}).join('')
if(compact.matches){
 $('#scanStatus').textContent='Locked / 100%'
}else if(motion){
card.getAnimations().forEach(a=>a.cancel())
const line=$("#wire");line.getAnimations().forEach(a=>a.cancel());line.animate([{strokeDashoffset:520},{strokeDashoffset:0}],{delay,duration:quick?300:480,fill:"backwards"})
card.animate([{clipPath:"inset(0 0 100% 0)"},{clipPath:"inset(0 0 0% 0)"}],{delay,duration:quick?300:450,easing:"cubic-bezier(.25,.72,.18,1)",fill:"backwards"})
for(let el of [card,focusBox,$('#connector')]){el.getAnimations().filter(a=>a.effect.getKeyframes().some(k=>k.opacity!=null)).forEach(a=>a.cancel());el.animate([{opacity:0},{opacity:1}],{delay,duration:quick?240:390,fill:'backwards'})}
let start=performance.now(),titleEl=$('#card b')
function decode(t){if(id!==serial)return;if(t<start+delay){requestAnimationFrame(decode);return}let p=(t-start-delay)/420;titleEl.textContent=Array.from(title,(c,k)=>p>k/title.length?c:'AFX9+_03'[Math.random()*8|0]).join('');if(p<1)requestAnimationFrame(decode)}
requestAnimationFrame(decode)
$('aside nav').animate([{transform:'translateY(24px)',opacity:.3},{transform:'none',opacity:1}],360)
}
}
layout()
}
function move(d){go(n===7&&d>0?1:Math.max(0,n+d))}
function render(i){
delete detail.dataset.project
main.hidden=true;detail.hidden=false;detail.dataset.layer=layers[i-1][0];$('#bar').dataset.code=detail.dataset.layer;detail.classList.remove('reading');let [code,title,,,,note,...f]=layers[i-1]
$('#bar nav').innerHTML=layers.map(([c,t],j)=>'<button class="'+(j===i-1?'selected':'')+'" onclick="openPage('+(j+1)+')"><b>'+c+'</b> '+t+'</button>').join('')
$('article').innerHTML='<span class=chip>'+code+'</span>　Layer 0'+i+' / 07<h1>'+title+'</h1><div id=stats><strong>'+note+'</strong>'+[0,2,4].map(j=>'<div><small>'+f[j]+'</small>'+f[j+1]+'</div>').join('')+'</div>'+pageBody(i)
$('#bar .selected').setAttribute('aria-current','page');if(i===6) bindBrief();if(i===3) revealPhotos();detail.scrollTop=0;$('#bar .selected').scrollIntoView({block:'nearest',inline:'center'})

}
function openPage(i){if(!i)return;if(history.state?.case!=null){history.back();window.addEventListener('popstate',()=>openPage(i),{once:true});return}if(detail.hidden){back=n;history.pushState({i,back},'','#'+layers[i-1][0])}else history.replaceState({i,back},'','#'+layers[i-1][0]);turn(()=>render(i))}
function closePage(){if(history.state?.case!=null)history.go(-2);else if(history.state?.i)history.back();else returnToCanvas()}
function returnToCanvas(){detail.querySelectorAll("video").forEach(v=>v.pause());detail.hidden=true;main.hidden=false;go(back);if(motion)main.animate([{opacity:0,transform:"scale(1.04)"},{opacity:1,transform:"none"}],440);if(back)card.focus({preventScroll:true})}
onpopstate=e=>turn(()=>{if(e.state?.i){back=e.state.back;render(e.state.i);if(e.state.case!=null)displayCase(e.state.case);else detail.scrollTop=e.state.scroll||0}else returnToCanvas()},true)
function ask(){
 const list=$('#qa')
 list.replaceChildren()
 const options=[
  ['What have you designed?', 'Mobile apps, web dashboards and a 3D city tour.', 'View projects', 1],
  ['Are you available?', 'Yes, for full-time product design roles in India.', 'View resume', 4],
  ['How do I reach you?', mail, 'Contact me', 6]
 ]
 for(const [question,answer,label,page] of options){
  const button=document.createElement('button')
  button.type='button'
  for(const [tag,value] of [['strong',question],['span',answer],['b',label+' →']]){
   const node=document.createElement(tag)
   node.textContent=value
   button.append(node)
  }
  button.onclick=()=>{modal.close();openPage(page)}
  list.append(button)
 }
 modal.showModal()
 modal.scrollTop=0
}
async function copyMail(b){try{await navigator.clipboard.writeText(mail);b.textContent='✓ Email copied'}catch{b.textContent='Select the email above'}}
card.onclick=focusBox.onclick=()=>openPage(n)
function theme(dark){document.body.classList.toggle('dark',dark);$('#theme').innerHTML='INDIA　/　IST<br><em>◆</em> '+(dark?'Dark':'Light')+' mode'}
$('#theme').onclick=()=>{theme(!document.body.classList.contains('dark'));try{localStorage.night=document.body.classList.contains('dark')}catch{}}
try{theme(localStorage.night==='true')}catch{}
onkeydown=e=>{if(document.querySelector('dialog[open]')||e.metaKey||e.ctrlKey||e.altKey)return
if(e.key==='Escape'){detail.hidden?go(0):closePage();return}
if(!detail.hidden)return
if(e.key==='Enter'&&e.target.tagName!=='BUTTON'){n?openPage(n):go(1)}
if(e.repeat)return
if(['ArrowDown','ArrowRight','PageDown'].includes(e.key))move(1)
if(['ArrowUp','ArrowLeft','PageUp'].includes(e.key))move(-1)}
let last=0,startY,startX
let travel=0
function stepCanvas(d,now){
 if((stepTime&&now-stepTime<410)||(!n&&d<0))return
 stepTime=now;move(d)
}
main.onwheel=e=>{
 if(e.ctrlKey||modal.open||Math.abs(e.deltaY)<1)return
 const now=performance.now(),delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1)
 if(now-last>150||Math.sign(delta)!==Math.sign(travel))travel=0
 last=now
 if(Math.abs(travel)>=32)return
 travel+=delta
 if(Math.abs(travel)>=32)stepCanvas(Math.sign(delta),now)
}
main.ontouchcancel=()=>{startY=null}
main.ontouchstart=e=>{
 startY=e.touches.length===1?e.touches[0].clientY:null
 startX=e.touches[0]?.clientX
}
main.ontouchend=e=>{if(startY==null)return;let d=startY-e.changedTouches[0].clientY;if(Math.abs(d)>32&&Math.abs(d)>Math.abs(startX-e.changedTouches[0].clientX)){if(e.cancelable)e.preventDefault();stepCanvas(Math.sign(d),performance.now())}startY=null}
const canvas=$('canvas'),ctx=canvas.getContext('2d'),particles=Array.from({length:380},()=>[Math.random(),Math.random(),Math.random()*3+1])
function resize(){
 if(canvas.width!==innerWidth)canvas.width=innerWidth
 if(canvas.height!==innerHeight)canvas.height=innerHeight
 if(!detail.hidden)return
 if(n&&narrow.matches){layout();return}
 scene.style.transition='none'
 layout()
 scene.getBoundingClientRect()
 scene.style.transition=''
}
new ResizeObserver(()=>{if(n&&detail.hidden)layout()}).observe(card)
let resizeFrame
onresize=()=>{cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(resize)}
// Browser chrome can resize the visual viewport repeatedly during one swipe.
// Only the layout viewport (window resize) determines the camera frame.
document.fonts.ready.then(resize)
let burst=0,painted=0
function draw(t){if(!main.hidden&&!privacyScreen.open&&t-painted>=(narrow.matches?49:32)&&!document.querySelector('body>canvas')){painted=t;ctx.clearRect(0,0,canvas.width,canvas.height);ctx.fillStyle='#3973d0'
const w=innerWidth,h=innerHeight,amount=Math.min(particles.length,Math.max(90,Math.round(w*h/3000)))
const pulse=Math.max(0,1-(t-burst)/1300)
for(let i=0;i<amount;i++){
 const [a,b,c]=particles[i],blue=i%5===0||n&&i%3===0
 const x=a*w+Math.sin(t/3600+b*7)*6,y=b*h+Math.cos(t/4200+a*7)*9
 const size=blue?2+c*.32:2+c
 ctx.fillStyle=blue?'#3973d0':'#8291ae'
 ctx.globalAlpha=blue?.48+.22*Math.sin(t/1800+c)+pulse*.15:.056+.045*Math.sin(t/2300+a*10)
 ctx.fillRect(Math.round(x),Math.round(y),size,size)
}
}if(motion)requestAnimationFrame(draw)}
scene.style.transition='none';resize();draw(500);go(0);scene.getBoundingClientRect();scene.style.visibility='visible';scene.style.transition=''
// Routes are restored by the reader.
;(()=>{
 const loader=$('#loader'),start=performance.now(),duration=1550
 let done=false,ready=false,lastMeter=-1
 if(!motion||location.hash){loader.remove();return}
 const rest=[...main.children].filter(el=>el!==loader)
 rest.forEach(el=>el.inert=true)
 function finish(skip){
  if(done)return
  done=true
  rest.forEach(el=>el.inert=false)
  window.removeEventListener('keydown',key,true)
  main.removeEventListener('wheel',skipIntro,true)
  main.removeEventListener('touchstart',skipIntro,true)
  loader.style.pointerEvents='none'
  loader.style.opacity=0
  setTimeout(()=>loader.remove(),360)
  resize()
  if(!skip&&!n){
   $('#figure').animate([{opacity:0,transform:'translateY(48px)'},{opacity:1,transform:'none'}],{duration:760,easing:'ease-out'})
   $('#welcome section').animate([{opacity:0,translate:'0 15px'},{opacity:1,translate:'0 0'}],{duration:500,delay:200,fill:'backwards'})
  }
 }
 function skipIntro(){finish(true)}
 function key(e){if(['Escape','Enter',' '].includes(e.key)){e.preventDefault();e.stopPropagation();skipIntro()}else if(e.key.startsWith('Arrow'))skipIntro()}
 $('#skip').onclick=skipIntro
 window.addEventListener('keydown',key,true)
 main.addEventListener('wheel',skipIntro,true)
 main.addEventListener('touchstart',skipIntro,true)
 Promise.allSettled([$('#hero').decode(),document.getElementById('portraitSource')?.decode().catch(()=>{}),$('#rig').decode(),document.fonts.ready]).then(()=>ready=true)
 function frame(now){
  if(done)return
  const elapsed=now-start,v=Math.min(ready||elapsed>3500?100:96,Math.floor(100*(1-(1-Math.min(1,elapsed/duration))**1.6)))
  if(v===lastMeter){requestAnimationFrame(frame);return}
  lastMeter=v
  $('progress').value=v
  if(typeof meter==='function')meter(v)
  $('#phase').textContent=v<45?'Sketching':v<100?'Rendering':'Ready'
  if(v===100)setTimeout(()=>finish(false),170)
  else requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
})()
