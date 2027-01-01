const privacyScreen=document.createElement('dialog')
privacyScreen.id='privacyScreen'
privacyScreen.setAttribute('aria-label','Privacy screen')
privacyScreen.innerHTML='<button type="button" autofocus><span>Privacy screen</span><strong>Click to keep looking.</strong><small>© Athul H // athulh2234@gmail.com</small></button>'
document.body.append(privacyScreen)
;(()=>{
 const timeout=60000
 let last=Date.now(),timer,held=false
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
  const print=/^(PrintScreen|PrintScrn|PrtSc|PrtScn|Snapshot)$/i.test(e.key)||e.code==='PrintScreen'||e.keyCode===44
  const chord=e.metaKey&&e.shiftKey&&(/^(Digit[345]|KeyS|KeyX)$/.test(e.code)||/^[345sx]$/i.test(e.key))
  const capture=print||chord
  if(e.type==='keyup'){
   if(capture&&!held)cover()
   if(capture||['Meta','Shift','Control'].includes(e.key))held=false
   return
  }
  if(!capture){active();return}
  held=true
  if(!e.repeat)cover()
 }
 for(const type of ['pointerdown','pointermove','wheel','touchstart','scroll','input']){
  document.addEventListener(type,active,{capture:true,passive:true})
 }
 document.addEventListener('keydown',shortcut,true)
 document.addEventListener('keyup',shortcut,true)
 // A native snipping overlay can take focus without sending a key event.
 // This also covers ordinary switches away from the portfolio.
 if(typeof window!=='undefined'){
  window.addEventListener('blur',cover)
  window.addEventListener('pageshow',check)
 }
 document.addEventListener('visibilitychange',()=>{
  held=false
  if(document.hidden)cover()
  else check()
 })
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
