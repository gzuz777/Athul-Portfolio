const labels=['Artboard','Typefaces','Ink','Case studies','Character']
function scramble(s,p){
 return [...s].map((c,i)=>i<s.length*p||c===' '?c:'AE>1+/0#7'[(Math.random()*9)|0]).join('')
}
function meter(v){
 $('#percent').textContent=String(v).padStart(3,'0')
 $('#pixels').textContent=Math.floor(innerWidth*v/100)+' PX'
 $('.segments').style.setProperty('--done',v+'%')
 $('.log').innerHTML=labels.map((s,i)=>'<div>'+scramble(s,(v-i*16)/24)+'<i></i><em>'+(v>=i*16+20?['OK','4/4','#2F6FE0','07','Ready'][i]:'...')+'</em></div>').join('')
}
// Render just the moving band, in low-resolution pixel cells.
let pendingWave
function turn(change,reverse=false){
 pendingWave?.finish()
 if(!motion)return change()
 const sheet=document.createElement('canvas')
 sheet.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:5000;pointer-events:auto;image-rendering:pixelated'
 sheet.setAttribute('aria-hidden','true')
 const tile=innerWidth<680?18:30,cols=Math.ceil(innerWidth/tile),rows=Math.ceil(innerHeight/tile)
 const unit=8,w=sheet.width=cols*unit,h=sheet.height=rows*unit,c=sheet.getContext('2d')
 const style=getComputedStyle(document.body),paper=style.getPropertyValue('--paper'),ink=style.getPropertyValue('--ink')
 const cells=[]
 for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
  const q=reverse?i:cols-1-i
  cells.push({x:i*unit,y:j*unit,edge:.68*q/cols+.19*Math.random()+.06*j/rows,color:Math.random()<.74?'#2f6fe0':ink,spark:Math.random()<.48})
 }
 document.body.append(sheet)
 const start=performance.now(),duration=innerWidth<680?360:460
 let switched=false,raf
 function swap(){if(!switched){switched=true;change()}}
 function finish(){cancelAnimationFrame(raf);sheet.remove();pendingWave=null;swap()}
 function draw(now){
  const t=(now-start)/duration
  if(t>=1)return finish()
  const reveal=t>=.5,phase=reveal?t*2-1:t*2
  if(reveal)swap()
  c.clearRect(0,0,w,h);c.fillStyle=paper
  for(const cell of cells)if((phase>=cell.edge)!==reveal)c.fillRect(cell.x,cell.y,unit,unit)
  for(const cell of cells){
   if(!cell.spark)continue
   const k=Math.round(8-72*Math.abs(phase-cell.edge))
   if(k<1)continue
   const pad=(unit-k)>>1
   c.fillStyle=cell.color;c.fillRect(cell.x+pad,cell.y+pad,k,k)
  }
  raf=requestAnimationFrame(draw)
 }
 pendingWave={finish};raf=requestAnimationFrame(draw)
}
const figure=$('#figure')
const pilot=document.createElement('button')
pilot.id='pilot';pilot.setAttribute('aria-label','Activate sketch and explore projects')
figure.append(pilot)

let touchPreview=false
function showTools(on){
 figure.classList.toggle('charged',on)
 if(!on)touchPreview=false
}
pilot.onpointerenter=e=>{if(e.pointerType==='mouse')showTools(true)}
pilot.onpointerleave=e=>{if(e.pointerType==='mouse')showTools(false)}
pilot.onfocus=()=>{if(pilot.matches(':focus-visible'))showTools(true)}
pilot.onblur=()=>showTools(false)
pilot.onclick=e=>{
 if((e.pointerType==='touch'||e.pointerType==='pen'||e.sourceCapabilities?.firesTouchEvents)&&!touchPreview){
  touchPreview=true
  showTools(true)
  return
 }
 showTools(false)
 go(1)
}
document.addEventListener('pointerdown',e=>{if(e.target!==pilot)showTools(false)})
new MutationObserver(()=>{if(n)showTools(false)}).observe(main,{attributes:true,attributeFilter:['class']})
const trails=document.createElement('div')
trails.id='trails'
trails.setAttribute('aria-hidden','true')
trails.innerHTML=[0,1].map(side=>'<div class="stream"><svg viewBox="0 0 210 420" fill="none"><path d="M106 417 C 213 310, -31 310, 93 221 S 195 122, 88 87 Q 30 61, 112 4" stroke="#2f6fe0" stroke-width="6" stroke-linecap="round"/><path d="M106 417 C 213 310, -31 310, 93 221 S 195 122, 88 87 Q 30 61, 112 4" stroke="#2467ed" stroke-width="15" stroke-linecap="round"/></svg>'+kit.slice(4*side,4*side+4).map(item=>item[0]==='FigJam'?kit.find(([name])=>name==='Miro'):item).map(([name],i)=>'<span style="--i:'+i+'" title="'+name+'"><img alt="" src="icons/'+toolIcon(name)+'"></span>').join('')+'</div>').join('')
figure.append(trails)
{
 const joints=document.createElement('div')
 joints.id='joints';joints.setAttribute('aria-hidden','true')
 joints.innerHTML='<div class=west></div><div class=east></div><div class=boot></div><div class=face></div>'
 $('#hero').after(joints)
 $('#hero').classList.add('articulated')
 const parts=[...joints.children]
 // Local arm canvases use the same source coordinates as the original sketch.
 let drawHands=[]
 if(motion){
  const atlas=new Image(),hero=$('#hero')
  atlas.src='hands.webp?v=42'
  Promise.all([atlas.decode(),hero.decode()]).then(()=>{
   drawHands=[0,1].map(side=>{
    const canvas=document.createElement('canvas')
    const left=side?630:0,w=side?311:240,dx=side?w-180:0
    canvas.width=w;canvas.height=340
    Object.assign(canvas.style,{position:'absolute',inset:'auto',left:left/941*100+'%',top:340/1670*100+'%',width:w/941*100+'%',height:340/1670*100+'%',pointerEvents:'none'})
    const ctx=canvas.getContext('2d')
    ctx.drawImage(hero,left,340,w,340,0,0,w,340)
    parts[side].append(canvas)
    parts[side].style.backgroundImage='none'
    let lastFrame=-1
    return frame=>{
     if(lastFrame===frame)return
     lastFrame=frame
     ctx.clearRect(dx,45,180,160)
     ctx.drawImage(atlas,frame%8*180,(side*8+Math.floor(frame/8))*160,180,160,dx,45,180,160)
    }
   })
  }).catch(()=>{}) // Keep the original arm art if decoding fails.
 }
 let aim=0,pitch=0,x=0,y=0,charge=0,lastTime=0
 function track(e){
  if(e.pointerType!=='mouse')return
  aim=e.clientX/innerWidth*2-1;pitch=e.clientY/innerHeight*2-1
 }
 main.addEventListener('pointermove',track)
 main.addEventListener('pointerleave',()=>{aim=pitch=0})
 function steadyPose(){return narrow.matches||n>0}
 function pose(t){
  requestAnimationFrame(pose)
  if(main.hidden||pendingWave||privacyScreen.open||document.hidden)return
  if(t-lastTime<(steadyPose()?32:16))return
  const dt=Math.min(40,t-lastTime)
  lastTime=t
  const ease=1-Math.exp(-dt/125)
  x+=(aim-x)*ease;y+=(pitch-y)*ease
  charge+=((!n&&figure.classList.contains('charged')?1:0)-charge)*ease
  const cycle=t/730
  for(let side=0;side<2;side++){
   const sign=side?1:-1
   const flex=handFlex(t/1000,side,x,y,charge)
   drawHands[side]?.(Math.round(flex*63))
   const lift=2.3*Math.sin(cycle+side*.85)+3.6*(flex-.4)+charge*2-y
   parts[side].style.transform='skewY('+(-sign*lift-1.5*x)+'deg)'
  }
  parts[2].style.rotate=(1.5*Math.sin(cycle*.75)-charge*2)+'deg'
  parts[3].style.rotate=(x*2+y*1.2+0.8*Math.sin(cycle))+'deg'
 }
 if(motion)requestAnimationFrame(pose)
 if(motion)new MutationObserver(()=>{
  if(!n||compact.matches)return
  focusBox.innerHTML='<i></i>'
  let token=serial,code=layers[n-1][0],begin=performance.now()
  focusBox.dataset.code='Scanning '+code
  const fields=[...card.querySelectorAll('.field span,.note')].map(el=>[el,el.textContent])
  function tick(t){
   if(token!==serial)return
   const dt=t-begin-(main.classList.contains("quickLayer")?-225:610)
   if(dt<400){requestAnimationFrame(tick);return}
   for(let [i,[el,s]] of fields.entries())el.textContent=scramble(s,(dt-420-i*35)/380)
   if(dt<980)requestAnimationFrame(tick)
   else{focusBox.dataset.code='Locked / '+code;layout()}
  }
  requestAnimationFrame(tick)
 }).observe($('#count'),{childList:true})
}
restore()
// Separate breathing rhythm, finger flex and delayed wrist response.
function handFlex(seconds,side,aim,pitch,charge){
 const t=seconds*(side?1.09:1)+side*1.34
 const wave=Math.sin(1.78*t+.52*Math.sin(.89*t))
 const accent=Math.sin(3.32*t+.6)
 const near=Math.max(0,aim*(side?1:-1))
 const flex=.43+.27*wave+.085*accent+.05*Math.sin(.61*t)+.13*near-.09*pitch+.1*charge
 return Math.min(1,Math.max(0,flex))
}
