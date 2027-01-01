const article=$('#detail article'), zoom=$('#zoom'),hint=$('#hint')
let watch=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(target.tagName==='VIDEO'){
 if(!isIntersecting||!target.isConnected||detail.hidden||privacyScreen.open)target.pause()
 else if(motion&&!privacyScreen.open&&target.muted)target.play().catch(()=>{})
 }else if(isIntersecting){target.classList.add('visible');watch.unobserve(target)}
}),{root:detail,threshold:0})
const revealWatch=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries)if(isIntersecting){
  target.classList.add('visible')
  revealWatch.unobserve(target)
 }
},{root:detail,rootMargin:'180px 0px'})
function flourish(){
 revealWatch.disconnect()
 watch.disconnect()
 if(detail.hidden)return
 article.querySelectorAll('.entry').forEach(item=>{
 let btn=item.querySelector('[onclick^="readCase"]')
 if(!btn)return
 for(let el of item.querySelectorAll('img,h2')){
 if(el.tagName==='IMG'){el.tabIndex=0;el.setAttribute('role','button');el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();btn.click()}}}
 el.dataset.hint='Open project'
 el.onclick=()=>btn.click()
 }
 })
 for(const el of article.querySelectorAll('.entry,.s-step,.s-frame,.s-block>h2,.s-phase,video')){
 if(el.tagName==='VIDEO')watch.observe(el)
 else if(motion&&!el.closest('.s-step,.s-phase')){
  el.classList.add('rise')
  revealWatch.observe(el)
 }
 }
 if(motion){
  headingWatch.disconnect()
  typeLabel(article.querySelector('h1'),90,1550)
  typeLabel($('#bar .selected'),40,630)
  for(const heading of article.querySelectorAll('h2,h3,.roleText h4,.sheetHead,#stats strong,.reading article>strong'))headingWatch.observe(heading)
 }
}
const headingWatch=new IntersectionObserver(entries=>{
 for(const entry of entries)if(entry.isIntersecting){
  headingWatch.unobserve(entry.target)
  typeLabel(entry.target,50,650)
 }
},{root:detail,threshold:.12})
const typingNow=new WeakMap()
function typeLabel(el,delay=0,duration=650,blank=true){
 if(!el||!motion||typingNow.has(el))return
 if(el.closest('#study')&&el.textContent.length>64)return
 const home=!!el.closest('#welcome')
 const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT)
 const texts=[]
 while(walker.nextNode()){
  const node=walker.currentNode
  if(node.data.trim()&&!node.parentElement.closest('small,button b,button span,[aria-hidden=true]'))texts.push(node)
 }
 if(!texts.length)return
 const cells=[],runs=[]
 for(const text of texts){
  const holder=document.createElement('type-run')
  holder.className='typingRun'
  for(const letter of Array.from(text.data)){
   if(/\s/.test(letter)){holder.append(letter);continue}
   const cell=document.createElement('type-cell')
   cell.className='typingCell'
   cell.textContent=letter
   cell.style.opacity='0'
   cells.push(cell)
   holder.append(cell)
  }
  text.replaceWith(holder)
  runs.push([holder,text])
 }
 let start=null,shown=0,raf,finished=false
 function done(){
  if(finished)return
  finished=true
  cancelAnimationFrame(raf)
  for(const [holder,text] of runs)holder.replaceWith(text)
  typingNow.delete(el)
 }
 typingNow.set(el,done)
 function frame(now){
  if(!el.isConnected||(home?(main.hidden||$('#welcome').hidden):detail.hidden))return done()
  if(document.hidden||(typeof pendingWave!=="undefined"&&pendingWave)||$('#loader')){
   start=null
   raf=requestAnimationFrame(frame)
   return
  }
  if(start===null)start=now+delay
  if(now>=start){
   const progress=(now-start)/duration
   const count=Math.min(cells.length,1+Math.floor(progress*cells.length))
   if(count>shown){
    if(shown)cells[shown-1].removeAttribute('data-caret')
    while(shown<count)cells[shown++].style.opacity='1'
    cells[shown-1].setAttribute('data-caret','')
   }
   if(progress>=1.12)return done()
  }
  raf=requestAnimationFrame(frame)
 }
 raf=requestAnimationFrame(frame)
}
function typeHome(){
 if(!main.hidden&&!$('#welcome').hidden)typeLabel($('#welcome h1'),120,1450)
}
new MutationObserver(typeHome).observe($('#welcome'),{attributes:true,attributeFilter:['hidden']})
if(!location.hash)typeHome()
function animateTab(e){
 const button=e.target.closest('#bar nav button,.categories button,.s-tabs button')
 if(button&&!button.contains(e.relatedTarget))typeLabel(button,0,520)
}
detail.addEventListener('pointerover',animateTab)
detail.addEventListener('focusin',animateTab)
new MutationObserver(changes=>{if(changes.some(c=>[...c.addedNodes].some(el=>el.tagName==='H1')))flourish()}).observe(article,{childList:true})
function readCase(i){
 history.replaceState({...history.state,scroll:detail.scrollTop},'',location.href)
 history.pushState({...history.state,case:i},'','#project/'+projects[i][2])
 turn(()=>displayCase(i))
}
function nextCase(i){history.replaceState({...history.state,case:i},'','#project/'+projects[i][2]);turn(()=>displayCase(i))}
const projectSizes={"figs/tidal_180.webp.webp": [1280, 720], "figs/tidal_l1.webp.webp": [960, 540], "figs/tidal_l4.webp.webp": [960, 540], "figs/tidal_1190.webp.webp": [1280, 720], "figs/media_study-007.jpg.webp": [1500, 950], "figs/media_study-009.jpg.webp": [1700, 1063], "figs/media_study-011.jpg.webp": [1700, 1063], "figs/media_study-013.jpg.webp": [1700, 1063], "figs/media_study-015.jpg.webp": [1700, 834], "figs/media_study-017.jpg.webp": [1700, 1063], "figs/media_study-019.jpg.webp": [1700, 1063], "figs/media_study-021.jpg.webp": [1700, 833], "figs/media_study-023.jpg.webp": [1700, 1063], "figs/media_study-025.jpg.webp": [1700, 950], "figs/media_study-027.jpg.webp": [1700, 815], "figs/media_study-029.jpg.webp": [1500, 950], "figs/media_study-005.jpg.webp": [1500, 950], "figs/media_study-031.jpg.webp": [1500, 950], "figs/media_study-033.jpg.webp": [1500, 950], "figs/media_study-035.jpg.webp": [1500, 950], "figs/media_study-037.jpg.webp": [1500, 950], "figs/media_study-039.jpg.webp": [1500, 950], "figs/media_study-041.jpg.webp": [1500, 950], "figs/media_study-043.jpg.webp": [1500, 950], "figs/media_study-046.jpg.webp": [1700, 1416], "figs/media_study-048.jpg.webp": [1700, 1131], "figs/media_study-050.jpg.webp": [1700, 1124], "figs/media_study-052.jpg.webp": [1700, 1091], "figs/media_study-054.jpg.webp": [1700, 1647], "figs/media_study-056.jpg.webp": [1700, 796], "figs/media_study-058.jpg.webp": [1700, 1186], "figs/pe-menu.png.webp": [420, 896], "figs/media_study-060.jpg.webp": [360, 764], "figs/pe-confirmation.png.webp": [420, 896], "figs/pe-summary.png.webp": [420, 896], "figs/pe-tracking.png.webp": [420, 896], "figs/media_study-061.jpg.webp": [400, 907], "figs/media_study-062.jpg.webp": [400, 907], "figs/media_study-063.jpg.webp": [400, 907], "figs/media_study-065.jpg.webp": [1700, 940], "figs/media_study-066.jpg.webp": [1700, 1036], "figs/media_study-067.jpg.webp": [1700, 797], "figs/media_study-068.jpg.webp": [1700, 816], "figs/media_study-069.jpg.webp": [1700, 872], "figs/media_study-070.jpg.webp": [1700, 959], "figs/media_study-071.jpg.webp": [1700, 862], "figs/media_study-072.jpg.webp": [1700, 619], "figs/media_study-074.jpg.webp": [1700, 956], "figs/media_study-075.jpg.webp": [1700, 956], "figs/media_study-076.jpg.webp": [1700, 956], "figs/media_study-077.jpg.webp": [1700, 956], "figs/kotak_3.png.webp": [1700, 1182], "figs/kotak_4.png.webp": [1700, 1168], "figs/kotak_5.png.webp": [1700, 1407], "figs/kotak_6.png.webp": [1700, 1407], "figs/kotak_7.png.webp": [1700, 1101], "figs/kotak_8.png.webp": [1700, 1083], "figs/kotak_9.png.webp": [1700, 1136], "figs/kotak_10.png.webp": [1700, 1158], "figs/kotak_11.png.webp": [1700, 976], "figs/kotak_14.png.webp": [1700, 759], "figs/daily-ui_about.png.webp": [1700, 956], "figs/daily-ui_shop.png.webp": [1700, 956], "figs/daily-ui_collection.png.webp": [1700, 1002], "figs/daily-ui_product-front.png.webp": [1700, 1002], "figs/daily-ui_product-back.png.webp": [1700, 1002], "figs/daily-ui_yoga.png.webp": [1700, 1167], "figs/daily-ui_signup.png.webp": [1700, 1166], "figs/daily-ui_bank.png.webp": [1700, 1166], "figs/daily-ui_music.png.webp": [1700, 1165], "figs/daily-ui_lyrics.png.webp": [1700, 1165], "figs/daily-ui_hearing.png.webp": [1700, 1166], "figs/daily-ui_controls.png.webp": [1700, 1165], "figs/omen_features.png.webp": [1700, 1006], "figs/omen_comparison.png.webp": [1700, 980]}
function displayCase(i){
 let s=studies[i],p=projects[i],next=(i+1)%projects.length
 detail.classList.add('reading')
 detail.dataset.project=String(i)
 detail.querySelectorAll('video').forEach(v=>v.pause())
 let cover=i===0?'<video src="figs/tour.mp4" poster="kochi.webp" muted loop playsinline controls></video>':i===2?'<div class="phones">'+['menu','home','tracking'].map(x=>'<img alt="PharmEasy '+x+'" src="figs/pe-'+x+'.png.webp">').join('')+'</div>':'<img alt="'+p[0]+' cover" src="'+(s.cover||p[1])+'">'
 article.innerHTML='<button class="backlist" onclick="history.back()">← '+(history.state.i===5?'Experiments':'All projects')+'</button><div><span class="chip">PRJ</span>　Project 0'+(i+1)+' / 07 '+platformTag(i)+'</div><h1>'+p[0]+'</h1><strong>'+s.lead+'</strong><div class="metadata">'+s.meta.map(([k,v])=>'<div><small>'+k+'</small>'+v+'</div>').join('')+'</div><p class="credit">'+s.note+'</p><div id="study"><div class="cover">'+cover+'</div>'+s.body+'</div><div class="end"><button onclick="history.back()">← Return to list</button><button class="action" onclick="nextCase('+next+')">Next / '+projects[next][0]+' →</button></div>'
 for(const section of article.querySelectorAll('.s-kotak-section,.s-daily-section,.s-bld-grid')){
  for(const first of section.querySelectorAll(':scope > .s-frame')){
   if(first.parentElement!==section||!first.nextElementSibling?.matches('.s-frame'))continue
   const group=document.createElement('div')
   group.className='projectGallery'
   first.before(group)
   while(group.nextElementSibling?.matches('.s-frame'))group.append(group.nextElementSibling)
  }
 }
 detail.scrollTop=0

 for(let img of article.querySelectorAll('img')){
 const size=projectSizes[img.getAttribute('src')]
 if(size){img.width=size[0];img.height=size[1]}
 if(!img.closest('.cover')&&!img.hasAttribute('loading'))img.loading='lazy'
 img.decoding='async';img.tabIndex=0;img.setAttribute('role','button');img.dataset.hint='Zoom +'
 img.onclick=()=>{zoom.querySelector('img').src=img.src;zoom.querySelector('img').alt=img.alt;zoom.showModal();zoom.scrollTop=0}
 img.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();img.click()}}
 }
 for(let a of article.querySelectorAll('a[href^="#cs-"]'))a.onclick=e=>{e.preventDefault();document.getElementById(a.hash.slice(1))?.scrollIntoView({behavior:motion?'smooth':'instant'})}
 for(const link of article.querySelectorAll('a[target="_blank"]'))link.rel='noopener noreferrer'
 const buttons=[...article.querySelectorAll('.s-tabs button')], panels=article.querySelectorAll('.s-tp')
 buttons.forEach((b,j)=>b.onclick=()=>{
 buttons.forEach((t,k)=>{t.setAttribute('aria-pressed',k===j);panels[k].hidden=k!==j})
 if(motion)panels[j].animate([{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],360)})
 buttons[0]?.click()
 if(i===0){
 let slider=$('#cs-size')
 function update(){let v=+slider.value;$('#cs-mm').textContent=v+' mm';$('.s-tile').style.width=v/1.8+'%';$('.s-bed output').textContent=v<=170?'Fits the printable area.':'Exceeds the printable area by '+(v-170)+' mm.'}
 slider.oninput=update;$('#cs-fit').onclick=()=>{slider.value=170;update()};update()
 let controls=article.querySelectorAll('.s-controls button')
 controls.forEach((b,j)=>b.onclick=()=>{controls.forEach(t=>t.setAttribute('aria-pressed',t===b));$('#cs-scene').src='figs/tidal_l'+(j+1)+'.webp.webp';$('#cs-scene').alt=b.textContent;$('#cs-detail').textContent=['The elevated line establishes the route through the scene.','Roads trace the approach to the station.','Buildings give the station its scale.','People and cars bring the street to life.'][j]})
 }
}
zoom.onclick=e=>{if(e.target===zoom)zoom.close();else if(e.target.tagName==='IMG')zoom.classList.toggle('full')}
zoom.onclose=()=>zoom.classList.remove('full')
// One compositor update per frame, only while the pointer is moving.
{
 const trail=document.createElement('div')
 trail.id='pointerTrace'
 trail.hidden=true
 trail.setAttribute('aria-hidden','true')
 document.body.append(trail)
 const points=Array.from({length:6},()=>trail.appendChild(document.createElement('i')))
 let x,y,frame=0,active=false,label='',hot=false
 function stop(){
  cancelAnimationFrame(frame);frame=0;active=false
  trail.hidden=true;hint.textContent=''
 }
 function paint(){
  frame=0
  if(privacyScreen.open)return stop()
  if(hint.textContent!==label)hint.textContent=label
  if(label)hint.style.transform='translate3d('+Math.max(4,Math.min(innerWidth-136,x+21))+'px,'+(y>innerHeight-52?y-42:y+20)+'px,0)'
  if(!motion)return
  trail.hidden=false
  trail.classList.toggle('hot',hot)
  let tx=x,ty=y
  for(const p of points){
   p.x+=(tx-p.x)*.47;p.y+=(ty-p.y)*.47
   tx=p.x;ty=p.y
   p.style.transform='translate3d('+tx+'px,'+ty+'px,0)'
  }
  if(Math.abs(tx-x)+Math.abs(ty-y)>.25)frame=requestAnimationFrame(paint)
 }
 document.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||privacyScreen.open)return
  x=e.clientX;y=e.clientY
  label=e.target.closest('[data-hint]')?.dataset.hint||''
  hot=!!e.target.closest('button,a,[role=button],[data-hint]')
  if(!active){for(const p of points){p.x=x;p.y=y}active=true}
  if(!frame)frame=requestAnimationFrame(paint)
 },{passive:true})
 document.documentElement.addEventListener('pointerleave',stop)
 window.addEventListener('blur',stop)
 document.addEventListener('click',stop,true)
 document.addEventListener('scroll',()=>{label='';hint.textContent=''},true)
}
function restore(){if(history.state?.i){back=history.state.back;render(history.state.i);if(history.state.case!=null)displayCase(history.state.case)}
else if(layers.some(l=>'#'+l[0]===location.hash)){let i=1+layers.findIndex(l=>'#'+l[0]===location.hash);history.replaceState(null,'',location.pathname+location.search);go(i);openPage(i)}
else if(location.hash.startsWith('#project/')){let i=projects.findIndex(p=>p[2]===location.hash.slice(9));if(i>=0){history.replaceState(null,'',location.pathname);go(1);openPage(1);readCase(i)}}}
const progressBar=$('#bar')
let progressFrame
detail.addEventListener('scroll',()=>{
 if(progressFrame)return
 progressFrame=requestAnimationFrame(()=>{
  progressFrame=0
  progressBar.style.setProperty('--progress',(100*detail.scrollTop/Math.max(1,detail.scrollHeight-detail.clientHeight)).toFixed(1)+'%')
 })
},{passive:true})
if(motion){
 const fine=matchMedia('(pointer:fine)')
 main.addEventListener('pointermove',e=>{
 if(!fine.matches||n||e.pointerType!=='mouse')return
 $('#figure').style.translate=(e.clientX/innerWidth-.5)*24+'px '+(e.clientY/innerHeight-.5)*16+'px'
 })
 document.addEventListener('pointerdown',e=>{
 if(compact.matches||privacyScreen.open)return
 const pulse=document.createElement('i')
 pulse.style.cssText='pointer-events:none;position:fixed;z-index:999;border:1px solid var(--blue);width:12px;height:12px;left:'+(e.clientX-6)+'px;top:'+(e.clientY-6)+'px'
 document.body.append(pulse)
 pulse.animate([{transform:'rotate(45deg)',opacity:1},{transform:'rotate(135deg) scale(3)',opacity:0}],400).onfinish=()=>pulse.remove()
 })
 new MutationObserver(()=>{
 if(main.hidden)return
 $('#figure').style.translate='0px 0px'
 if(!n||compact.matches)return
 $('#focus').animate([{scale:'1.08'},{scale:'1'}],{delay:main.classList.contains("quickLayer")?160:980,duration:330,easing:'ease-out'})
 }).observe($('#count'),{childList:true})
}
if(motion){
 const fx=document.createElement('canvas')
 fx.width=500;fx.height=750;fx.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none'
 $('#figure').append(fx)
 const brush=fx.getContext('2d')
 function reveal(){
 const stamp=performance.now()
 function frame(t){
 const v=Math.min(1,(t-stamp)/1180)
 brush.clearRect(0,0,500,750)
 if(v>=1||!n||main.hidden)return
 for(let y=0;y<580;y+=6){
 for(let sign of [-1,1]){
 let x=250+sign*(v*294+Math.sin(y*.05)*12+Math.random()*32-16)
 brush.fillStyle=Math.random()<.5?'#3367da':'#708098'
 brush.globalAlpha=(1-v)*Math.random()*.8
 brush.fillRect(x,y,5,5)
 }}
 requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
 }
 new MutationObserver(()=>{if(n===1&&!compact.matches)reveal()}).observe(main,{attributes:true,attributeFilter:['class']})
}
if(motion){
 const endTitle=document.querySelector('.pixelEnd strong')
 const endWatch=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(!entry.isIntersecting)typingNow.get(endTitle)?.()
   else if(entry.intersectionRatio>=.35)typeLabel(endTitle,60,1250)
  }
 },{root:detail,threshold:[0,.35]})
 endWatch.observe(endTitle)
}
