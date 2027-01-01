const privacyScreen=document.createElement('dialog')
privacyScreen.id='privacyScreen'
privacyScreen.setAttribute('aria-label','Privacy screen')
privacyScreen.innerHTML='<button type="button" autofocus><span>Privacy screen</span><strong>Click to keep looking.</strong><small>© Athul H // athulh2234@gmail.com</small></button>'
document.body.append(privacyScreen)
;(()=>{
 const timeout=60000
 let last=Date.now(),timer
 function active(){if(!privacyScreen.open)last=Date.now()}
 function check(){
  clearTimeout(timer)
  if(privacyScreen.open)return
  const left=timeout-(Date.now()-last)
  if(left>0){timer=setTimeout(check,left);return}
  if(document.fullscreenElement||Array.from(document.querySelectorAll('video')).some(v=>!v.paused&&v.controls&&!v.loop)){
   active();timer=setTimeout(check,timeout);return
  }
  privacyScreen.showModal()
  document.body.classList.add('screenIdle')
 }
 for(const type of ['pointerdown','pointermove','keydown','wheel','touchstart','scroll','input']){
  document.addEventListener(type,active,{capture:true,passive:true})
 }
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()})
 privacyScreen.onclick=()=>privacyScreen.close()
 privacyScreen.onclose=()=>{
  document.body.classList.remove('screenIdle')
  active();check()
 }
 check()
})()
