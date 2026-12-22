// Homepage sticker interactions. All temporary effects share one cleanup path.
(() => {
 const $ = s => document.querySelector(s);
 const p = $('#v1Photo'), photo = $('.portraitPhoto'), view = $('.azView'), work = $('#work-h');
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 const chips = [...p.querySelectorAll('.azChip')];
 const names = ['AI wireframe','UX visitor journey','UI button styles','Bike ride','Football shot','Video editing filmstrip'];
 const style = document.createElement('style');
 style.textContent = `
 #blue-site #v1Photo .azChip{pointer-events:auto;cursor:pointer;touch-action:manipulation;z-index:6}
 #blue-site #v1Photo .azChip:hover,#blue-site #v1Photo .azChip[aria-pressed=true]{box-shadow:0 0 0 3px #86aaff}
 #blue-site #v1Photo .azChip:focus-visible,#blue-site #v1Photo .portraitPhoto:focus-visible{outline:3px solid #358aff;outline-offset:4px}
 #blue-site #v1Photo:has(.azChip:hover) .azChip em,#blue-site #v1Photo.playing .azChip em{visibility:hidden}
 #blue-site .orbit-panel{position:absolute;z-index:10;padding:14px;background:#fff;color:#142448;border:1px solid #abbce5;border-radius:20px;box-shadow:0 10px 30px #04173b22;font:600 14px/1.4 system-ui;box-sizing:border-box}
 html[data-theme=dark] #blue-site .orbit-panel{background:#172743;color:#f2f7ff;border-color:#526e9f}
 #blue-site .orbit-panel.inline-tools{position:relative;inset:auto!important;margin:14px auto 0;width:min(100%,340px)!important}
 @media(min-width:701px){#blue-site .orbit-panel.inline-tools{position:absolute;inset:auto 2% 29% auto!important;width:200px!important}}
 #blue-site .orbit-panel.compact-path{width:154px!important;pointer-events:none;padding:7px;border-radius:15px}
 #blue-site .orbit-panel.compact-path .orbit-step{font-size:11px;padding:4px 5px}
 #blue-site .orbit-panel button{cursor:pointer;color:inherit;background:none;border:0;font:inherit;padding:0;width:30px;height:30px;border-radius:50%}
 #blue-site .orbit-panel button[aria-pressed=true]{outline:2px solid currentColor;outline-offset:2px}
 #blue-site .orbit-panel input{width:100%;accent-color:#526eff;margin:10px 0 0}
 #blue-site #top .azView.styled{background:var(--paint)!important;color:white!important;border-color:transparent!important;border-radius:var(--curve)!important}
 #blue-site #top .azView.styled strong{color:white!important}
 #blue-site #top .azView.styled i{background:#ffffff30!important;color:white!important}
 #blue-site .orbit-panel .orbit-step{border:1px solid #879bdc80;border-radius:12px;padding:6px 9px;font-size:13px}
 #blue-site .orbit-step+.orbit-step{margin-top:5px}
 #blue-site .orbit-step.done{background:#3155de;color:white}
 #blue-site #v1Photo canvas.orbit-effect{position:absolute;inset:0;width:100%;height:auto;pointer-events:none;z-index:4}
 #blue-site #v1Photo canvas.ride{z-index:8}
 body:has(.orbit-panel) .travel-light{visibility:hidden}
 .travel-light{position:fixed;left:0;top:0;width:11px;height:11px;pointer-events:none;border-radius:100%;background:white;box-shadow:0 0 4px 2px #67ceff,0 0 16px 6px #426dff;z-index:12}
 `;
 document.head.append(style);
 p.removeAttribute('tabindex'); p.removeAttribute('role');
 photo.tabIndex=0; photo.setAttribute('role','button');photo.setAttribute('aria-label',p.getAttribute('aria-label'));p.removeAttribute('aria-label');
 let current=-1, panel, canvas, frame, timer;
 function reset(){
   clearTimeout(timer);cancelAnimationFrame(frame);
   if(current>=0)chips[current].setAttribute('aria-pressed','false');
   if(panel?.contains(document.activeElement)) chips[current]?.focus({preventScroll:true});
   panel?.remove();canvas?.remove();panel=canvas=null;
   view.classList.remove('styled');view.style.removeProperty('--paint');view.style.removeProperty('--curve');p.classList.remove('playing');current=-1;
 }
 function place(){
   if(!panel)return;
   const scene=$('.azScene').getBoundingClientRect(), r=p.getBoundingClientRect(), v=view.getBoundingClientRect();
   const side=scene.width>=940 && v.top-scene.top>panel.offsetHeight+30;
   panel.classList.toggle('inline-tools',!side && current===2);
   panel.classList.toggle('compact-path',!side && current===1);
   panel.style.left=(side?v.left+(v.width-panel.offsetWidth)/2:r.left+(r.width-panel.offsetWidth)/2)-scene.left+'px';
   panel.style.top=(side?v.top-panel.offsetHeight-18:r.top+r.width*.51-panel.offsetHeight/2)-scene.top+'px';
 }
 function openPanel(html){
   panel=document.createElement('div');panel.className='orbit-panel';
   panel.style.width='min(240px, 72vw)';panel.innerHTML=html;
   view.before(panel);place();
 }
 function styles(){
   openPanel('<div style="display:flex;justify-content:space-between;align-items:center">Button styles<button aria-label="Close styles">✕</button></div><div style="display:flex;justify-content:space-between;margin:9px 0 14px"></div><label>Corner radius <output></output><input type="range" min="0" max="56" value="32"></label>');
   panel.querySelector('button').onclick=reset;
   const row=panel.children[1], slider=panel.querySelector('input');
   view.classList.add('styled');
   for(const [name,color] of Object.entries({Navy:'#142954',Purple:'#6739de',Teal:'#007467',Coral:'#bf4027',Gold:'#905904'})){
     const b=document.createElement('button');b.style.background=color;b.setAttribute('aria-label',name);
     b.onclick=()=>{for(const el of row.children)el.setAttribute('aria-pressed',String(el===b));view.style.setProperty('--paint',color)};
     row.append(b);
   }
   row.children[1].click();place();
   if(panel.classList.contains('inline-tools') && view.getBoundingClientRect().bottom>innerHeight)
     view.scrollIntoView({block:'nearest',behavior:reduced.matches?'instant':'smooth'});
   slider.oninput=()=>{view.style.setProperty('--curve',slider.value+'px');panel.querySelector('output').value=slider.value+' px'};
   slider.oninput();
 }
 function journey(){
   openPanel(['Discover the work','Choose a project','Explore decisions','Get in touch'].map(s=>'<div class="orbit-step">○　'+s+'</div>').join(''));
   [...panel.children].forEach((el,j)=>{
     if(!reduced.matches)el.animate([{opacity:.65,transform:'translateY(-3px)'},{opacity:1,transform:'none'}],{delay:540*j,duration:320,fill:'backwards'});
     setTimeout(()=>{el.classList.add('done');el.textContent='✓　'+el.textContent.slice(2)},reduced.matches?0:540*j+300);
   });
   timer=setTimeout(reset,4600);
 }
 const tau=2*Math.PI;
 function art(id){
   canvas=document.createElement('canvas');canvas.className='orbit-effect'+(id===3?' ride':'');
   canvas.width=canvas.height=Math.min(900,Math.round(p.offsetWidth*devicePixelRatio));
   canvas.setAttribute('aria-hidden','true');p.append(canvas);
   const c=canvas.getContext('2d'), scale=canvas.width/400;
   const circle=(x,y,r,color)=>{c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=color;c.fill()};
   const line=(x,y,a,b)=>{c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke()};
   const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
   function bike(t){
     const a=3.46+t*tau;
     c.translate(200,200);c.rotate(a);c.translate(186,0);c.rotate(Math.PI/2);
     c.strokeStyle='#92eaff';c.lineWidth=3;
     for(let j=1;j<=10;j++){c.globalAlpha=1-j/11;circle(-23-j*6,6+j*j*.16,3,'#abfaff')}
     c.globalAlpha=1;
     for(let x of [-18,18]){circle(x,7,11,'#081326');circle(x,7,7,'#e8f5ff');circle(x,7,4,'#152749')}
     line(-18,7,7,7);line(7,-14,18,7);line(-18,7,-5,-5);
     rect(-19,-8,19,6,'#101832');circle(0,0,10,'#2649eb');rect(-6,-10,15,8,'#ffc951');
     circle(15,-9,4,'#fff');line(-8,-18,7,-12);circle(-9,-21,9,'#112651');rect(-8,-24,9,5,'#affaff');
   }
   function shot(t){
     const u=Math.min(1,t*1.65),x=115+165*u+94*Math.sin(u*tau/2),y=305-171*u;
     rect(30,30,340,340,'#086653');c.strokeStyle='#b3ffee88';c.lineWidth=2;
     for(let j=0;j<9;j++)rect(30+40*j,30,20,340,'#ffffff0a');
     c.beginPath();c.arc(200,300,64,0,tau);c.stroke();line(60,300,340,300);
     for(let j=0;j<=12;j++)line(110+j*15,98,110+j*15,173);
     for(let j=0;j<=5;j++)line(110,98+j*15,290,98+j*15);
     c.lineWidth=6;c.strokeStyle='white';c.strokeRect(110,98,180,75);
     for(let j=0;j<u;j+=.04)circle(115+165*j+94*Math.sin(j*tau/2),305-171*j,3,'#deff74');
     if(u===1){
       for(let j=0;j<38;j++)rect(90+(j*79)%218,72+((t-.605)*510+j*17)%236,5,10,['#ffb860','#88ebff','#cbff44'][j%3]);
       c.fillStyle='#e0ff70';c.font='900 43px system-ui';c.textAlign='center';c.fillText('GOAL!',200,241)
     }
     c.translate(x,y);c.rotate(u*13);circle(0,0,19,'white');circle(0,0,7,'#111936');
     for(let i=0;i<5;i++){c.rotate(tau/5);circle(14,0,4,'#111936')}
   }
   function film(t){
     rect(25,25,350,350,'#101323');
     for(let j=-1;j<=2;j++){
       const x=45+j*282-((t*2)%1)*282;
       c.drawImage(photo,0,0,photo.naturalWidth,photo.naturalWidth,x,51,270,298);
       rect(x,51,270,298,['#fe906346','#335cff40','#ffe89129'][((j+Math.floor(t*2))+3)%3]);
     }
     for(let y of [38,354])for(let x=10-(t*564)%22;x<380;x+=22)rect(x,y,13,8,'#eff5ff');
     rect(137,309,126,25,'#081021dc');c.fillStyle='white';c.font='bold 14px monospace';c.textAlign='center';c.fillText('00:00:0'+Math.floor(t*3)+':'+String(Math.floor(t*90)%30).padStart(2,'0'),200,326);
   }
   function mesh(){
     const m=document.createElement('canvas');m.width=m.height=600;const g=m.getContext('2d');
     g.drawImage(photo,0,0,photo.naturalWidth,photo.naturalWidth,0,0,600,600);
     const data=g.getImageData(0,0,600,600).data;
     g.fillStyle='#051739dc';g.fillRect(0,0,600,600);
     for(let y=0;y<600;y+=9)for(let x=0;x<600;x+=9){
       const k=(y*600+x)*4,l=(data[k]+data[k+1]+data[k+2])/765;
       g.strokeStyle='rgba(91,235,255,'+(.08+l*.9)+')';g.beginPath();g.moveTo(x,y+9);g.lineTo(x,y);g.lineTo(x+9,y);g.lineTo(x,y+9);g.stroke();
       if(l>.36){g.fillStyle='#bdfaff';g.fillRect(x-1,y-1,2,2)}
     }
     return m;
   }
   const grid=id===0?mesh():null;
   function paint(t){
     c.save();c.scale(scale,scale);c.clearRect(0,0,400,400);
     if(!reduced.matches)c.globalAlpha=Math.min(1,t*10,(1-t)*8);
     if(id===3)bike(t);
     else {
       c.beginPath();c.arc(200,200,170,0,tau);c.clip();
       if(id===4)shot(t);
       if(id===5)film(t);
       if(id===0){
         const y=30+340*Math.min(1,t*3,(1-t)*3);
         c.beginPath();c.rect(30,30,340,y-30);c.clip();c.drawImage(grid,30,30,340,340);
         c.shadowBlur=16;c.shadowColor='cyan';rect(30,y-4,340,4,'#abffff');
       }
     }
     c.restore();
   }
   if(reduced.matches){paint(.72);timer=setTimeout(reset,2300);return}
   const start=performance.now();
   function tick(now){
     const t=Math.max(0,(now-start)/3100);
     if(t>=1){reset();return}
     paint(t);frame=requestAnimationFrame(tick);
   }
   frame=requestAnimationFrame(tick);
 }
 chips.forEach((el,id)=>{
   el.removeAttribute('aria-hidden');el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-label',names[id]);el.setAttribute('aria-pressed','false');
   el.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)el.click()}});
   el.addEventListener('click',e=>{
     e.stopPropagation();const close=current===id;reset();if(close)return;
     current=id;el.setAttribute('aria-pressed','true');p.classList.add('playing');
     if(id===2){styles();if(!e.detail)panel.querySelector('button').focus({preventScroll:true})}
     else if(id===1)journey();else if(photo.naturalWidth)art(id);else reset();
   });
 });
 document.addEventListener('pointerdown',e=>{if(current>=0&&!panel?.contains(e.target)&&!e.target.closest('.azChip,.azView'))reset()},true);
 document.addEventListener('keydown',e=>{if(e.key==='Escape')reset()});
 view.addEventListener('click',reset);
 window.addEventListener('resize',place);
 window.addEventListener('pagehide',reset);
 window.addEventListener('portrait-trip-start',reset);
 reduced.addEventListener('change',reset);
 // Hand off the existing orbit light to the scroll path. No idle animation loop.
 const source=p.querySelector('.portraitOrbit i'), light=document.createElement('div');
 light.className='travel-light';light.setAttribute('aria-hidden','true');document.body.append(light);
 let pending=false,origin;
 function travel(){
   pending=false;
   const h=work.getBoundingClientRect(), nav=$('.azNav').getBoundingClientRect();
   const distance=Math.max(1,h.top+scrollY-nav.height-70),u=Math.min(1,scrollY/distance);
   if(reduced.matches||u<=0||h.bottom<0){
     light.hidden=true;source.style.opacity='';origin=null;return;
   }
   if(!origin){const r=source.getBoundingClientRect();origin=[r.left+r.width/2,r.top+r.height/2+scrollY]}
   const w=document.documentElement.clientWidth;
   const end=Math.min(w-22,h.right+22);
   const x=(1-u)**2*origin[0]+2*u*(1-u)*(w-15)+u*u*end;
   const y=(1-u)*(origin[1]-scrollY)+u*(h.top-17)+Math.sin(u*Math.PI)*105;
   source.style.opacity='0';light.hidden=false;
   light.style.opacity=Math.min(1,Math.max(0,(h.top-nav.bottom)/28));
   light.style.transform='translate('+(x-6)+'px,'+(y-6)+'px)';
 }
 function queue(){if(!pending){pending=true;requestAnimationFrame(travel)}}
 window.addEventListener('scroll',queue,{passive:true});
 window.addEventListener('resize',()=>{origin=null;queue()});
 reduced.addEventListener('change',queue);window.addEventListener('pageshow',queue);travel();
})();
