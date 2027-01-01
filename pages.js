function pageBody(i){
 const count={1:'07 projects',5:'02 prototypes in the lab'}[i]
 return (count?'<div class="indexLine">'+count+'</div>':'')+content[i-1]()+(i===3?toolShelf(true):"")
}
function resumeSheet(){
 return `<div class="cvReader">
 <div class="cvMain">
 <div class="cvBar"><span>Athul-H-Resume.pdf</span><a href="Athul-H-Resume.pdf" download>Download PDF ↓</a></div>
 <div class="cvBar"><span>P.01 / 01</span><div class="cvZoom"><button aria-label="Zoom out" disabled onclick="scaleResume(-25)">−</button><output aria-live="polite">100%</output><button aria-label="Zoom in" onclick="scaleResume(25)">+</button><button onclick="scaleResume(0)">Fit</button></div></div>
 <div class="cvView" tabindex="0" role="region" aria-label="Scrollable resume preview" onscroll="this.parentElement.style.setProperty('--read',this.scrollTop/Math.max(1,this.scrollHeight-this.clientHeight))"><img src="resume-page.png" width="1768" height="2500" alt="Athul H, Product Designer. Open the PDF or Google Docs for the full text."></div></div>
 <div class="cvProfile"><small>PROFILE / 01</small><h2>Athul H</h2><strong>Product Designer (UI/UX)</strong>
 <p>Over the last 3+ years, I’ve designed dashboards for teams and mobile apps for everyday use. I use interviews and prototypes to find where people get stuck and test simpler ways through.</p>
 <dl><dt>Based in</dt><dd>India</dd><dt>Focus</dt><dd>Interaction design, design systems and AI-assisted prototyping</dd><dt>Available for</dt><dd>Full-time roles</dd></dl>
 <a href="Athul-H-Resume.pdf" target="_blank" rel="noopener">Open PDF in new tab ↗</a>
 <a href="${resume}" target="_blank" rel="noopener">View in Google Docs ↗</a>
 <button onclick="openPage(2)">Explore experience →</button></div></div>`
}
function scaleResume(delta){
 const view=document.querySelector('.cvView'),bar=document.querySelector('.cvZoom')
 const zoom=delta?Math.max(100,Math.min(300,Number(view.dataset.zoom||100)+delta)):100
 view.dataset.zoom=zoom
 view.querySelector('img').style.width=zoom+'%'
 bar.querySelector('output').value=zoom+'%'
 const buttons=bar.querySelectorAll('button')
 buttons[0].disabled=zoom===100
 buttons[1].disabled=zoom===300
 if(zoom===100)view.scrollLeft=0
 view.onscroll?.()
}
function contactPage(){
 const profiles=[['LinkedIn','https://www.linkedin.com/in/athul-h-523a52242/'],['GitHub','https://github.com/gzuz777'],['Notion','https://app.notion.com/p/athulh/UI-UX-PORTFOLIO-67858a0ee9974299897755cb49ba6fbb']]
 const options=[['Project type','Full-time role','Product / UI','Website','Mobile app','3D / motion','Other'],['Budget','Under ₹50k','₹50k – ₹1L','₹1L – ₹5L','₹5L+','Undecided'],['Timeline','As soon as possible','1–3 months','3–6 months','Flexible']]
 return `<div class="contactGrid">
 <section class="terminal"><div class="strip"><span>▣ □ □　 Contact.artboard</span>Open for work</div>
 <div class="consoleText"><div>$　whoami</div><p>Athul H // AI Product Designer</p>
 <h3>Availability</h3><div class="status">Open for work</div>
 <p>I’m open to full-time product design roles in India.</p>
 <h3>Email</h3><a href="mailto:${mail}">${mail}</a> <button type="button" onclick="copyMail(this)" aria-live="polite">[ Copy ]</button>
 <br><a target="_blank" rel="noopener" href="https://mail.google.com/mail/?view=cm&fs=1&to=${mail}">Compose in Gmail ↗</a>
 <h3>Portfolios and profiles</h3>${profiles.map(([name,url])=>`<div><a target="_blank" rel="noopener" href="${url}">${name} ↗</a></div>`).join('')}
 <div class="prompt">&gt; <i></i></div></div></section>
 <form id="brief"><div class="strip"><span>Brief.form</span><output>▪ Ready</output></div>
 <div class="fields"><label>Name<input name="Name" autocomplete="name" required maxlength="90"></label><label>Email<input type="email" name="Email" autocomplete="email" required maxlength="180"></label>
 <label>Company <small>Optional</small><input name="Company" autocomplete="organization" maxlength="100"></label>
 ${options.map(([label,...values])=>`<label>${label} <small>Optional</small><select name="${label}"><option value="">Choose</option>${values.map(v=>'<option>'+v+'</option>').join('')}</select></label>`).join('')}
 <label>Message <small id="length">0 / 4000</small><textarea required name="Message" maxlength="4000" placeholder="Tell me about the role or project and what you’d like to achieve."></textarea></label>
 <div class="sendRow"><button type="submit">Prepare email →</button><button type="button" id="copyBrief">Copy brief</button><span role="status">Review and send in your mail app.</span></div></div></form></div>`
}
function bindBrief(){
 const f=$('#brief'),msg=f.elements.Message,info=f.querySelector('[role=status]')
 function body(){return Array.from(new FormData(f)).filter(([,v])=>v.trim()).map(([k,v])=>k+': '+v.trim()).join('\n')}
 function update(){
  $('#length').textContent=msg.value.length+' / 4000'
  for(const field of [msg,f.elements.Name])field.setCustomValidity(field.value&&!field.value.trim()?'Please enter text.':'')
  f.querySelector('output').textContent='▪ Editing'
 }
 f.oninput=update
 f.onsubmit=e=>{
  e.preventDefault()
  const url='mailto:'+mail+'?subject='+encodeURIComponent('Design enquiry from '+f.elements.Name.value.trim())+'&body='+encodeURIComponent(body())
  info.textContent='If your mail app doesn’t open, copy the brief and paste it into Gmail.'
  f.querySelector('output').textContent='▪ Draft ready'
  location.href=url
 }
 $('#copyBrief').onclick=async()=>{
  if(!f.reportValidity())return
  try{await navigator.clipboard.writeText(body());info.textContent='Brief copied.'}
  catch{let box=document.createElement('textarea');box.readOnly=true;box.value=body();info.replaceChildren(box);box.select()}
 }
}
// Draw in a coarse grid. Only run while the footer is visible.
;(()=>{
 const field=document.querySelector('.pixelEnd .bits')
 if(!field?.getContext)return
 const pen=field.getContext('2d')
 let frame=0,last=-100,visible=false
 function paint(now){
  if(!visible)return
  if(motion)frame=requestAnimationFrame(paint)
  if(privacyScreen.open||document.hidden||(now-last<65&&motion))return
  last=now
  const w=field.clientWidth,h=field.clientHeight
  if(w<1||h<1)return
  if(field.width!==w||field.height!==h){field.width=w;field.height=h}
  pen.clearRect(0,0,w,h)
  const t=now/1100,step=w<600?6:8
  pen.fillStyle='#4278cc'
  for(let x=0;x<w;x+=step){
   const u=x/step
   for(let y=0;y<h;y+=step){
    const v=y/step
    const cloud=y<h*.5?0:Math.sin(u*.145+t)+.72*Math.sin(v*.43-u*.26+t*.77)+.53*Math.cos(u*.31+v*.38-t*1.4)+.2*Math.sin(u*1.5+v-t)
    const seed=Math.sin(u*47.1+v*13.7)*1234
    const spark=seed-Math.floor(seed)
    if(cloud>1.1+4*(1-y/h)){
     pen.globalAlpha=.16+.22*y/h
     pen.fillRect(x,y,step,step)
    }else if(spark>.955){
     pen.globalAlpha=.045+(.5+.5*Math.sin(t*2+seed))*(spark>.994?.49:.14)
     pen.fillRect(x,y,step,step)
    }
   }
  }
 }
 new IntersectionObserver(([e])=>{
  visible=e.isIntersecting
  cancelAnimationFrame(frame)
  if(visible)paint(performance.now())
 },{root:document.querySelector('#detail')}).observe(field)
 new ResizeObserver(()=>{if(visible&&!motion)paint(0)}).observe(field)
})()


function experienceTimeline(){
 const roles=[
  {start:'2026.03',end:'Now',location:'Chennai, India',title:'UI/UX Designer',company:'Pinaca Technologies',
   summary:'I designed more than 60 screens across 11 workflows for two cybersecurity platforms.',
   projects:[
    ['ULTRASCAN · B2G',[
     'Designed 30+ screens across six workflows for face detection, CCTV monitoring, crime detection and bank fraud tracking.',
     'Organised live alerts and investigation details for analysts, administrators and executives. In internal reviews, users identified priority incidents up to 25% faster.',
     'Used Figma prototypes to cut the steps in alert triage and incident review by 20–30%.']],
    ['BLACKFENCE · B2B',[
     'Designed 30+ screens across five workflows to help analysts identify bot activity, propaganda and coordinated inauthentic accounts.',
     'Standardised content flagging, account verification and threat reporting across three user roles.',
     'Worked with product managers and developers to deliver six features over six Agile sprints.']]]},
  {start:'2024.06',end:'2026.02',title:'UI/UX Designer',company:'Suhora Technologies',
   summary:'I designed consumer experiences for SPADE and helped clients place and track satellite data orders in SUNSHINE.',
   projects:[
    ['SPADE',[
     'Led user research, interface design, prototyping and usability testing. Customer satisfaction rose by 30%.',
     'Used usability tests to find where people dropped off and added prompts at those steps. Platform engagement rose by 25%.',
     'Built a Figma design system to speed up developer handoff. Engagement among new users increased by 20%.']],
    ['SUNSHINE',[
     'Worked with clients to map satellite ordering requirements. Designed dashboards and data tables that shortened order processing time.',
     'Redesigned the interface for different screen sizes. Drop-off fell by 20%, retention rose by 30% and client satisfaction increased by 25%.']]]},
  {start:'2022',end:'2023',title:'Freelance UI/UX Designer',company:'Upwork',
   summary:'I worked independently with clients on responsive websites, mobile interfaces and brand identities.',
   projects:[['',[
    'Created mood boards, logos and brand assets to establish a visual direction for each client.',
    'Defined typography, colour palettes and grids to keep layouts consistent across mobile and desktop.']]]}
 ]
 return `<section class="career" aria-label="Experience timeline"><div class="careerCount"><b>${kitNumber(roles.length)}</b> Roles on the timeline</div>
 <ol>${roles.map((r,i)=>`<li class="careerRow">
 <div class="years">${r.start}<span class="srDates"> to </span><span>${r.end}</span></div>
 <div class="roleText"><div class="roleMeta"><b>Role.${kitNumber(roles.length-i)}</b><span>${r.end==='Now'?'◆ Now':'Wrapped'}</span>${r.location||''}</div>
 <h3>${r.title}</h3><div class="employer">${r.company}</div><p>${r.summary}</p>
 ${r.projects.map(([label,items])=>`${label?`<h4>${label}</h4>`:''}<ul>${items.map(item=>`<li>${item}</li>`).join('')}</ul>`).join('')}</div></li>`).join('')}</ol>
 <a class="action" target="_blank" rel="noopener" href="${resume}">View full resume ↗</a></section>`
}
function trackCareer(){
 const list=detail.querySelector('.career ol')
 if(!list)return
 const rect=list.getBoundingClientRect()
 const y=Math.max(0,Math.min(rect.height,innerHeight*.56-rect.top))
 const rows=[...list.children],reached=rows.map(row=>row.offsetTop+44<=y)
 list.style.setProperty('--travel',y+'px')
 rows.forEach((row,i)=>row.classList.toggle('reached',reached[i]))
}
detail.addEventListener('scroll',trackCareer,{passive:true})
window.addEventListener('resize',trackCareer)
new MutationObserver(()=>requestAnimationFrame(trackCareer)).observe(article,{childList:true})

function revealPhotos(){
 if(!motion || !window.IntersectionObserver)return
 document.querySelectorAll('.scanPhoto').forEach((frame,index)=>{
  const img=frame.querySelector('img'),canvas=document.createElement('canvas')
  const ctx=canvas.getContext('2d')
  if(!ctx)return
  const tag=document.createElement('span')
  tag.className='scanLabel'
  for(const el of [canvas,tag])el.setAttribute('aria-hidden','true')
  frame.append(canvas,tag)
  let busy=false
  function paint(size){
   canvas.width=Math.ceil(img.naturalWidth/size)
   canvas.height=Math.ceil(img.naturalHeight/size)
   ctx.drawImage(img,0,0,canvas.width,canvas.height)
   tag.textContent='IMG 0'+(index+1)+' / 02   RES '+String(size).padStart(3,'0')
  }
  function run(){
   if(busy||!frame.isConnected)return
   busy=true
   frame.classList.add('scanning')
   const levels=[64,48,32,24,16,12,8,6,4,3,2,1]
   let step=0
   function next(){
    if(!frame.isConnected)return
    if(step<levels.length){
     paint(levels[step++])
     setTimeout(next,110)
    }else{
     frame.classList.remove('scanning')
     canvas.width=1
     busy=false
    }
   }
   next()
  }
  function init(){
   if(!img.naturalWidth||!frame.isConnected)return
   paint(64)
   frame.classList.add('scanReady')
   const observer=new IntersectionObserver(entries=>{
    if(!entries.some(e=>e.isIntersecting))return
    observer.disconnect()
    setTimeout(()=>{frame.classList.remove('scanReady');run()},350)
   },{threshold:0.08})
   observer.observe(frame)
   frame.onpointerenter=e=>{if(e.pointerType==='mouse'&&!frame.classList.contains('scanReady'))run()}
   frame.onpointerup=e=>{if(e.pointerType==='touch')run()}
  }
  if(img.complete)init()
  else img.addEventListener('load',init,{once:true})
 })
}
function aboutProfile(){
 return `<div class="aboutStory">
 <div class="profileRow">
 <div class="scanPhoto"><img class="aboutPortrait" src="me.webp" width="850" height="1106" alt="Athul H wearing glasses and a white polo shirt"></div>
 <div><div class="aboutTag">01 / Background</div>
 <h2>Hi, I’m Athul.</h2>
 <p>I’m a product designer based in India with 3+ years of freelance and full-time experience. I started out designing websites and mobile apps for clients. Today I also design software that people use at work.</p>
 <p>When I sit down to design a screen, I ask myself one question. What does the person using it need to decide next?</p>
 <p>I enjoy figuring out which details people need at a glance and which can wait until they want a closer look. That’s often where a change in layout or a few words on a button can make a task feel easier.</p>
 <div class="aboutLinks"><button class="action" onclick="openPage(2)">View experience →</button><button class="action" onclick="openPage(1)">Explore projects →</button></div>
 </div></div>
 ${uxProcess()}
 <div class="offDuty"><div><div class="aboutTag">03 / Off the clock</div>
 <h2>Sunday football and long rides</h2>
 <p>Sunday football is a ritual for me. On a bike ride, I like to stop for a photo when the light changes. Back home, I edit the clips into a short story about the trip.</p></div>
 <img loading="lazy" width="1200" height="1600" src="bike.webp" alt="A motorbike ride through green hills">
 <div class="sunsetCrop scanPhoto"><img loading="lazy" width="736" height="952" src="sun.webp" alt="Photographing the sunset by the water"></div></div></div>`
}

function uxProcess(){
 const steps=[
 ['Research','Understand','I watch how people work and where they pause.','A workflow map and key pain points.','Group interview notes by theme.',['Interviews','Task analysis','Competitor review'],'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6'],
 ['Problem','Define','I narrow the research down to one user need.','A clear problem and a measure of success.','Check for overlooked explanations.',['Journey maps','User flows','Prioritisation'],'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M11 12h2'],
 ['Screens','Design','I turn rough flows into responsive Figma screens.','A clickable prototype and reusable components.','Compare layouts and microcopy.',['Wireframes','Figma','Design systems'],'M4 16 16 4a2.8 2.8 0 0 1 4 4L8 20l-5 1zM14 6l4 4'],
 ['Tests','Test','I watch users try the prototype and revise tricky steps.','Tested flows and a record of fixes.','Draft unbiased test scenarios.',['Usability tests','Prototypes','Iteration'],'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2M7 12l3 3 7-7'],
 ['Handoff','Deliver','I review the build with developers across screen sizes.','Responsive specs and key interface states.','Flag edge cases for review.',['Specs','Handoff','Design QA'],'M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5M12 12v10']
 ]
 return `<div class="uxFlow"><div class="aboutTag">02 / How I work</div><h2>UX process</h2>
 <div class="uxSteps" role="group" aria-label="Jump to a design step">${steps.map(([label],i)=>`<button type="button" aria-pressed="${i===0}" aria-controls="uxStep${i}" onclick="jumpToStep(this)"><span>0${i+1}</span> ${label}</button>`).join('')}</div>
 <div class="uxCards">${steps.map(([label,name,intro,outcome,ai,tags,path],i)=>`<div class="uxCard" data-selected="${i===0}" id="uxStep${i}" tabindex="-1" role="group" aria-label="${name}">
 <div class="uxTop"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg><i>0${i+1} ${label}</i></div>
 <h3>${name}</h3><p>${intro}</p><dl><dt>You get</dt><dd>${outcome}</dd><dt>AI support</dt><dd>${ai}</dd></dl>
 <ul>${tags.map(tag=>`<li>${tag}</li>`).join('')}</ul></div>`).join('')}</div></div>`
}
function jumpToStep(button){
 const target=document.getElementById(button.getAttribute('aria-controls'))
 if(!target)return
 button.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===button))
 target.parentElement.querySelectorAll('.uxCard').forEach(card=>card.dataset.selected=String(card===target))
 target.focus({preventScroll:true})
 target.scrollIntoView({behavior:motion?'smooth':'instant',block:'nearest'})
}
