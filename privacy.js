const privacyScreen=document.createElement('dialog')
privacyScreen.id='privacyScreen'
privacyScreen.setAttribute('aria-label','Privacy screen')
privacyScreen.innerHTML='<button type="button" autofocus><span>Privacy screen</span><strong>Click to keep looking.</strong><small>© Athul H // athulh2234@gmail.com</small></button>'
document.body.append(privacyScreen)
;(()=>{
 const timeout=60000
 let last=Date.now(),timer,pressed=false
 const playing=new Set()
 function active(){if(!privacyScreen.open)last=Date.now()}
 function cover(){
  if(privacyScreen.open)return
  clearTimeout(timer)
  privacyScreen.showModal()
  document.body.classList.add('screenIdle')
  for(const video of document.querySelectorAll('video')){
   if(!video.paused){playing.add(video);video.pause()}
  }
 }
 function check(){
  clearTimeout(timer)
  if(privacyScreen.open)return
  const left=timeout-(Date.now()-last)
  if(left>0)timer=setTimeout(check,left)
  else cover()
 }
 // Some systems deliver only the release event. Never touch the clipboard.
 function shortcut(e){
  const print=e.key==='PrintScreen'||e.code==='PrintScreen'||e.keyCode===44
  const chord=e.metaKey&&e.shiftKey&&(/^(Digit[345]|KeyS)$/.test(e.code)||/^[345s]$/i.test(e.key))
  if(e.type==='keyup'){
   if(print&&!pressed)cover()
   if(print)pressed=false
   return
  }
  if(!print&&!chord){active();return}
  if(print)pressed=true
  if(!e.repeat)cover()
 }
 for(const type of ['pointerdown','pointermove','wheel','touchstart','scroll','input']){
  document.addEventListener(type,active,{capture:true,passive:true})
 }
 document.addEventListener('keydown',shortcut,true)
 document.addEventListener('keyup',shortcut,true)
 document.addEventListener('visibilitychange',()=>{pressed=false;if(!document.hidden)check()})
 privacyScreen.onclick=()=>privacyScreen.close()
 privacyScreen.onclose=()=>{
  if(privacyScreen.open)return
  document.body.classList.remove('screenIdle')
  for(const v of playing){
   if(!v.isConnected||!v.getClientRects().length)continue
   const r=v.getBoundingClientRect()
   if(r.bottom>0&&r.top<innerHeight)v.play().catch(()=>{})
  }
  playing.clear()
  active();check()
 }
 check()
})()
