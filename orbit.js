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
 #blue-site .orbit-panel button{cursor:pointer;color:inherit;background:none;border:0;font:inherit;padding:0;width:30px;height:30px;border-radius:50%}
 #blue-site .orbit-panel button[aria-pressed=true]{outline:2px solid currentColor;outline-offset:2px}
 #blue-site .orbit-panel input{width:100%;accent-color:#526eff;margin:10px 0 0}
 #blue-site #top .azView.styled{background:var(--paint)!important;color:white!important;border-color:transparent!important;border-radius:var(--curve)!important}


 #blue-site #top .azView.styled{outline:1.5px solid #395bfa;outline-offset:8px;box-shadow:0 0 0 8px #edf3ff;transition:background .25s,border-radius .3s}
 #blue-site #top .azView.styled strong{color:var(--label)!important}
 #blue-site #top .azView.styled i{background:white!important;color:#142954!important}
 #blue-site .azView.styled:before{content:"BUTTON";position:absolute;left:-9px;right:-9px;top:-42px;padding:8px 14px 12px;background:#edf3ff;border:1.5px solid #395bfa;border-bottom:none;border-radius:14px 14px 0 0;font:bold 12px system-ui;color:#102656;text-align:left}
 #blue-site .azView.styled:after{content:attr(data-radius);position:absolute;right:10px;top:-34px;font:bold 13px system-ui;color:#102656}
 #blue-site .orbit-panel button[aria-pressed=true]:after{content:'✓';color:white;text-shadow:0 1px 3px #000}
 #blue-site .orbit-panel button{box-shadow:inset 0 0 0 1px #8591b480}
 #blue-site .orbit-panel button[aria-label="Close styles"]{box-shadow:none}
 #blue-site .orbit-panel{font-size:clamp(14px,1.6vw,20px);padding:clamp(12px,1.7vw,24px)}
 #blue-site .orbit-panel input{margin-top:20px}
 #blue-site .orbit-panel.inline-tools{width:min(100%,320px)!important;margin-bottom:40px}
 #blue-site .azScene canvas.orbit-effect{position:absolute;pointer-events:none;z-index:8;max-width:none}
 #blue-site #v1Photo.filming .portraitPhoto{opacity:0}
 @media(max-width:700px){
   #blue-site #v1Photo.split .azChip{animation:none;transition:none}
   #blue-site #v1Photo.split{transform-origin:50% 43%;transform:translateX(-35%) scale(.55)}
 }
 @media(prefers-reduced-motion:reduce){
   #blue-site #top .azView.styled{transition:none}
 }
 #blue-site #v1Photo.playing .azChip{margin:0}
 #blue-site .journey-target{outline:3px solid #395bfa;outline-offset:4px}
 body:has(.orbit-panel) .travel-light{visibility:hidden}
 .travel-light{position:fixed;left:0;top:0;width:11px;height:11px;pointer-events:none;border-radius:100%;background:white;box-shadow:0 0 4px 2px #67ceff,0 0 16px 6px #426dff;z-index:12}
 `;
 document.head.append(style);
 p.removeAttribute('tabindex'); p.removeAttribute('role');
 photo.tabIndex=0; photo.setAttribute('role','button');photo.setAttribute('aria-label',p.getAttribute('aria-label'));p.removeAttribute('aria-label');
 let current=-1, panel, canvas, frame, timer;
 function reset(){
   clearTimeout(timer);clearTimeout(demo);p.classList.remove('filming','split');view.classList.remove('journey-target');delete view.dataset.radius;view.style.removeProperty('--label');cancelAnimationFrame(frame);
   if(current>=0)chips[current].setAttribute('aria-pressed','false');
   if(panel?.contains(document.activeElement)) chips[current]?.focus({preventScroll:true});
   panel?.remove();canvas?.remove();panel=canvas=null;
   view.classList.remove('styled');view.style.removeProperty('--paint');view.style.removeProperty('--curve');p.classList.remove('playing');current=-1;
 }

 const stage=$('.azScene'), small=()=>matchMedia('(max-width:700px)').matches;
 let demo;
 function styles(){
   panel=document.createElement('div');panel.className='orbit-panel';
   panel.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center">Button styles<button aria-label="Close styles">✕</button></div><div style="display:flex;justify-content:space-between;margin:16px 0 4px"></div><input aria-label="Corner radius" type="range" min="0" max="34" value="10">';
   view.before(panel);view.classList.add('styled');
   panel.querySelector('button').onclick=reset;
   const row=panel.children[1], slider=panel.querySelector('input');
   const colors={Navy:'#102656',Purple:'#7945ec',Teal:'#00705c',Coral:'#ff9462',Gold:'#f6c341'};
   function paint(i,r){
     [...row.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
     view.style.setProperty('--paint',Object.values(colors)[i]);
     view.style.setProperty('--label',i>2?'#102656':'white');
     slider.value=r;slider.oninput();
   }
   slider.oninput=()=>{view.style.setProperty('--curve',slider.value+'px');view.dataset.radius='Radius  '+slider.value+' px'};
   for(const [name,col] of Object.entries(colors)){
     const b=document.createElement('button');b.style.background=col;b.setAttribute('aria-label',name);
     b.onclick=()=>paint(Object.keys(colors).indexOf(name),slider.value);row.append(b);
   }
   paint(0,10);
   for(const event of ['pointerdown','keydown'])panel.addEventListener(event,()=>clearTimeout(demo));
   if(!reduced.matches){
     panel.animate([{opacity:0,scale:'.65'},{opacity:1,scale:'1'}],{duration:450,easing:'ease-out'});
     demo=setTimeout(()=>{paint(1,31);demo=setTimeout(()=>paint(2,22),1260)},1290);
   }
   if(small()){
     panel.classList.add('inline-tools');
     if(view.getBoundingClientRect().bottom>innerHeight-15)view.scrollIntoView({block:'nearest',behavior:reduced.matches?'instant':'smooth'});
   }else{
     const v=view.getBoundingClientRect(),r=stage.getBoundingClientRect(),w=Math.max(200,v.width);
     panel.style.width=w+'px';panel.style.left=v.left-r.left+(v.width-w)/2+'px';
     panel.style.top=Math.max(3,v.top-r.top-panel.offsetHeight-68)+'px';
   }
 }
 // Original motion paths use the preview's 1280 x 720 coordinate system.
 const {sin,cos,PI,exp}=Math,T=2*PI,X=640,Y=308,blue='#395bfa',ink='#0c1220',white='#f5f8ff';
 let c,mesh,startPoint,goal,points,phoneScale;
 const imgs=[,,,photo];
 function loadFrame(n,url){const im=new Image();im.decoding='async';im.fetchPriority='low';im.src=url;imgs[n]=im}
 function preload(){
   loadFrame(4,'media/bike-rides-hillside.webp');loadFrame(5,'media/orbit-sunset.webp');loadFrame(6,'tidal/1030.webp');
 }
 if(!navigator.connection?.saveData)window.addEventListener('load',preload,{once:true});
function box(x,y,w,h,r,color,b){c.beginPath();c.roundRect(x,y,w,h,r);if(color){c.fillStyle=color;c.fill()}if(b){c.strokeStyle=b;c.lineWidth=1.4;c.stroke()}}
function tx(s,x,y,z,col=ink,a='left',f='700 '+z+'px Inter,system-ui'){c.font=f;c.fillStyle=col;c.textAlign=a;c.textBaseline='middle';c.fillText(s,x,y)}
function ease(t){t=Math.min(1,Math.max(t,0));return t*t*(3-2*t)}
const A=(a,b,t)=>ease((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u
function at(x,y,scale,r,draw){if(scale<=0)return;c.save();c.translate(x,y);c.scale(scale,scale);c.rotate(r);draw();c.restore()}
function fade(q,f){if(q<=0)return;c.save();c.globalAlpha*=Math.min(q,1);f();c.restore()}
function dot(x,y,r,col){c.beginPath();c.arc(x,y,r,0,T);c.fillStyle=col;c.fill()}
function line(pts,col,w=2){c.beginPath();pts.forEach(([x,y])=>c.lineTo(x,y));c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke()}
const clamp=x=>Math.min(1,Math.max(0,x))
function wheel(x,y,t){
 dot(x,y,11,ink);dot(x,y,7.5,'#c7d8ff');dot(x,y,6,'#1c335e')
 for(let i=0;i<5;i++)line([[x,y],[x+6*cos(t*22+i*T/5),y+6*sin(t*22+i*T/5)]],'#caeaff',1)
 dot(x,y,2,'#fff')
}
function bike(t){
 let q=A(.58,1,t)*(1-A(4.19,4.63,t)),u=A(.75,4.5,t),a=PI+.08+T*u
 if(!q)return
 for(let j=46;j>=1;j--){let b=a-.019*j*sin(PI*u);fade((1-j/47)*q*.75,()=>dot(X+212*cos(b),Y+212*sin(b),3,'#245eff'))}
 at(X+212*cos(a),Y+212*sin(a),q*1.12,a+PI/2,()=>{
 c.shadowColor='#12254a77';c.shadowBlur=7;dot(0,-13,25,'#f7faff');c.shadowColor='transparent'
 wheel(-21,0,t);wheel(21,0,t)
 line([[-21,0],[-4,-3],[10,-17],[21,0]],ink,4);line([[-21,0],[-13,-12],[0,-1],[9,-13]],'#3168fc',4)
 box(-10,-11,18,13,5,ink);box(-4,-19,17,10,5,'#ff742b');box(-24,-16,20,6,3,ink)
 line([[-10,-20],[0,-12],[-7,0]],'#0a1934',6);line([[-11,-20],[-3,-31],[6,-20],[13,-20]],'#173674',7)
 dot(0,-34,9,ink);box(0,-38,10,6,2,'#53dfff')
 line([[10,-19],[15,-11]],ink,4);dot(17,-13,4,'#ffba3a');dot(17,-13,2,white)
 box(-28,-16,5,4,2,'#ff4661')
 })
}
function strip(t){
 const q=A(.53,1.13,t)*(1-A(4.04,4.67,t));if(!q)return
 at(X,Y,1,-.125*q,()=>{
 let w=354+155*q,h=354-86*q
 c.save();box(-w/2,-h/2,w,h,177-160*q,ink);c.clip()
 for(let j=-3;j<8;j++){
 let x=-110+j*227-454*A(.94,4.12,t)
 let im=imgs[[3,4,5,6][(j+4)%4]];if(!im?.naturalWidth)im=photo;let s=Math.min(im.naturalWidth,im.naturalHeight)
 c.drawImage(im,(im.naturalWidth-s)/2,(im.naturalHeight-s)*(j===0?.07:.57),s,s,x,-108,219,216)
 }
 for(let i=-15;i<18;i++)for(let y of [-125,114])box(i*21-21*((t*3)%1),y,12,10,2,'#e7edfb')
 fade(1-q,()=>c.drawImage(photo,0,0,photo.naturalWidth,photo.naturalWidth,-177,-177,354,354));c.restore()
 fade(q,()=>{box(-111,-110,222,220,3,null,'#ffbe58');line([[0,-143],[0,143]],'#ffa951',2);box(-93,149,186,31,15,ink);tx('REC    00:00:0'+Math.floor(t)+':'+String(Math.floor(t*30)%30).padStart(2,'0'),0,164,14,white,'center');dot(-79,164,4,'#fe5554')})
 })
}
function buildMesh(){
 let ctx=c;mesh=document.createElement('canvas');mesh.width=mesh.height=354;c=mesh.getContext('2d')
 c.drawImage(photo,0,0,photo.naturalWidth,photo.naturalWidth,0,0,354,354);let data=c.getImageData(0,0,354,354).data
 box(0,0,354,354,0,'#051329')
 let last=[]
 for(let j=0;j<48;j++){
 let row=[]
 for(let i=0;i<48;i++){
 let x=i*8+(j%2)*4,y=j*7.75,k=4*(Math.min(353,Math.round(y))*354+Math.min(353,x))
 let l=(data[k]*.36+data[k+1]*.53+data[k+2]*.11)/255
 let pt=[x,y-l*4];row.push(pt)
 c.globalAlpha=.16+.8*l
 if(j&&i){let a=last[i],b=row[i-1];c.beginPath();c.moveTo(...pt);c.lineTo(...a);c.lineTo(...b);c.closePath();c.fillStyle='rgba(20,134,233,'+l*.6+')';c.fill();c.strokeStyle=l>.45?'#a0faff':'#3789ec';c.lineWidth=.8;c.stroke()}
 if(l>.48)dot(...pt,1,white)
 }
 last=row
 }c=ctx
}
function wire(t){
 let u=A(.55,1.72,t)-A(3.12,4.5,t);if(!u)return
 c.save();dot(X,Y,177,'#091122');c.clip();c.drawImage(photo,0,0,photo.naturalWidth,photo.naturalWidth,463,130,354,354)
 c.save();c.beginPath();c.rect(463,130,354,355*u);c.clip();c.drawImage(mesh,463,130)
 c.globalCompositeOperation='lighter';c.globalAlpha=.22;c.drawImage(photo,0,0,photo.naturalWidth,photo.naturalWidth,463,130,354,354);c.restore()
 let y=130+354*u; if(u>.99)y=130+354*A(1.72,3.12,t)
 let g=c.createLinearGradient(0,y-32,0,y+32);g.addColorStop(0,'#12aeff00');g.addColorStop(.5,'#47ecff88');g.addColorStop(1,'#12aeff00');box(460,y-32,360,64,0,g);line([[461,y],[818,y]],'#bcffff',2)
 c.restore()
}
const center='center',navy='#102656'
function soccer(x,y,k,r){
at(x,y,k,r,()=>{
c.shadowColor='#12235466';c.shadowBlur=10;dot(0,0,23,white);c.shadowBlur=0;c.clip()
function patch(x,y,a){c.beginPath();for(let i=0;i<5;i++)c.lineTo(x+8*cos(a+i*T/5),y+8*sin(a+i*T/5));c.fillStyle=ink;c.fill()}
for(let i=0;i<5;i++){let a=T*i/5;line([[0,0],[24*cos(a),24*sin(a)]],ink,1.5);patch(23*cos(a),23*sin(a),a+PI)}
patch(0,0,0);let g=c.createRadialGradient(-7,-10,3,0,0,23);g.addColorStop(0,'#ffffff30');g.addColorStop(.66,'#a3b0c400');g.addColorStop(1,'#14255177');dot(0,0,23,g)
})}
function kick(s){
let u=A(.6,1.25,s),end=1-A(4.13,4.84,s),hit=2.76
let bend=30*exp(-5*Math.max(0,s-hit))*sin(15*Math.max(0,s-hit))
at(goal[0],goal[1],u*end,0,()=>{
box(-115,-103,230,208,22,'#102656');box(-102,-88,204,176,14,'#139676')
for(let j=-4;j<=4;j++)line([[j*21,-87],[j*21,88]],'#ffffff16',10)
line([[-87,69],[-87,-65],[87,-65],[87,69]],white,6)
for(let j=-6;j<=6;j++)line([[j*14,-62],[j*14+5,2+bend],[j*14,67]],'#ffffff70',1.2)
for(let j=-4;j<=4;j++)line([[-85,j*15],[0,j*15+bend*(1-Math.abs(j)/5)],[85,j*15]],'#ffffff70',1.2)
})
function pos(t){let a=clamp((t-.62)/1.12),b=clamp((t-1.74)/1.02),d=clamp((t-hit)/.65);return [mix(startPoint[0],goal[0]+23,(84*a+210*b)/294)+12*d,
 mix(startPoint[1],goal[1]+103,a)-590*a*(1-a)-126*b-460*b*(1-b)+76*d*d-8*sin(PI*d)]}
for(let j=23;j>0;j--){let [x,y]=pos(s-j*.012);fade(u*end*(1-j/24)*.45,()=>dot(x,y,6,blue))}
soccer(...pos(s),A(.6,.91,s)*end*(1+.46*sin(PI*clamp((s-.6)/2.16))),s*6)
let d=Math.max(0,s-hit)
if(d>0){for(let j=0;j<54;j++){let a=j*2.4,b=125+(j*53%139);at(goal[0]+cos(a)*b*d*.58,goal[1]-29+sin(a)*b*d-134*d+166*d*d,end,d*6+j,()=>box(-3,-6,6,12,1,[blue,'#ffb83f','#22cf97','#f95a91'][j%4]))}
at(goal[0],goal[1]-125,A(0,.21,d)*end,-.08,()=>{box(-86,-29,172,58,29,'#dbff67');tx('GOAL!',0,0,32,ink,center)})}}
function ux(s){
let end=1-A(4.42,4.98,s)
const pts=points
for(let i=1;i<6;i++){
let [x,y]=pts[i-1],[u,v]=pts[i],k=A(.57+(i-1)*.61,1.18+(i-1)*.61,s)
if(i===5&&small()){
  const edge=(stage.clientWidth-8)/phoneScale;
  const path=[[x,y],[edge,y],[edge,v],[u,v]];
  fade(end,()=>{for(let j=0;j<3;j++){
    const z=clamp(k*3-j),a=path[j],b=path[j+1];
    if(z>0)line([a,[mix(a[0],b[0],z),mix(a[1],b[1],z)]],blue,3);
  }});
  continue;
}
if(k>0)fade(end,()=>{let a=mix(x,u,k),b=mix(y,v,k);line([[x,y],[a,b]],blue,3);dot(a,b,8,blue);dot(a,b,4,white)})
}
for(let i=1;i<5;i++){
let q=A(.9+(i-1)*.61,1.26+(i-1)*.61,s),[x,y]=pts[i]
at(x,y,q*end,0,()=>{let on=s<1.65+(i-1)*.61;box(-133,-30,266,60,16,on?blue:white,on?blue:'#a5b9e2');dot(-102,0,17,on?white:'#dff8ef');tx(on?String(i):'✓',-102,0,18,on?blue:'#007560',center);tx(['','Discover the work','Choose a project','Explore decisions','Get in touch'][i],-73,0,17,on?white:ink)})
}
view.classList.toggle('journey-target',s>3.52 && s<4.7)
}

 function art(id){
   if(small() && (id===1||id===4)){
     p.classList.add('split');
   }
   const r=stage.getBoundingClientRect(),v=view.getBoundingClientRect(),f=photo.getBoundingClientRect();
   const chip=chips[id].getBoundingClientRect(),phone=small();
   let scale=f.width/354,ox=f.left+f.width/2-r.left-X*scale,oy=f.top+f.height/2-r.top-Y*scale;
   let left=Math.max(0,ox+335*scale),right=Math.min(r.width,ox+945*scale);
   const cx=chip.left+chip.width/2-r.left,cy=chip.top+chip.height/2-r.top;
   if(id===4||id===1){
     left=phone?0:Math.min(cx-55,r.width*.54);right=r.width;
     scale=phone?Math.min(.87,r.width/588,p.offsetWidth/340):Math.min(v.width/288,r.height/505);
     phoneScale=scale;ox=left;oy=0;startPoint=[(cx-left)/scale,cy/scale];
     if(phone)startPoint=[r.width*.456/scale,(p.offsetTop+p.offsetWidth*(id===4?.40:.29))/scale];
     const targetX=phone?r.width*.741/scale:(v.left+v.width/2-r.left-left)/scale;
     goal=[targetX,phone?(p.offsetTop+p.offsetWidth*.54)/scale:(v.top-r.top)/scale-164];
     const top=phone?(p.offsetTop+p.offsetWidth*.17)/scale:Math.max(42,(v.top-r.top)/scale-330);
     const gap=phone?76:88;
     points=[startPoint,...[0,1,2,3].map(j=>[targetX,top+gap*j]),[phone?(v.right-left-r.left-28)/scale:targetX+70,(v.top+v.height/2-r.top)/scale]];
   }
   if(id===0&&!mesh)buildMesh();
   if(id===5&&!imgs[4])preload();
   canvas=document.createElement('canvas');canvas.className='orbit-effect';canvas.setAttribute('aria-hidden','true');
   const dpr=Math.min(2,devicePixelRatio),w=right-left;
   canvas.width=Math.ceil(w*dpr);canvas.height=Math.ceil(r.height*dpr);
   Object.assign(canvas.style,{left:left+'px',top:'0',width:w+'px',height:r.height+'px'});
   stage.append(canvas);c=canvas.getContext('2d');
   const draw=[wire,ux,null,bike,kick,strip][id];
   const start=performance.now();
   function tick(now){
     const t=reduced.matches?3.65:.56+Math.max(0,now-start)/1000;
     if(t>=5){reset();return}
     c.clearRect(0,0,canvas.width,canvas.height);
     c.save();c.scale(dpr,dpr);c.translate(ox-left,oy);c.scale(scale,scale);
     if(id===5)p.classList.toggle('filming',t>.65&&t<4.55);
     draw(t);c.restore();
     if(reduced.matches)timer=setTimeout(reset,3000);
     else frame=requestAnimationFrame(tick);
   }
   tick(start);
 }
 chips.forEach((el,id)=>{
   el.removeAttribute('aria-hidden');el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-label',names[id]);el.setAttribute('aria-pressed','false');
   el.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)el.click()}});
   el.addEventListener('click',e=>{
     e.stopPropagation();const close=current===id;reset();if(close)return;
     current=id;el.setAttribute('aria-pressed','true');p.classList.add('playing');
     if(id===2){styles();if(!e.detail)panel.querySelector('button').focus({preventScroll:true})}
     else if(photo.naturalWidth)art(id);else reset();
   });
 });
 document.addEventListener('pointerdown',e=>{if(current>=0&&!panel?.contains(e.target)&&!e.target.closest('.azChip,.azView'))reset()},true);
 document.addEventListener('keydown',e=>{if(e.key==='Escape')reset()});
 view.addEventListener('click',reset);
 let width=innerWidth;window.addEventListener('resize',()=>{if(width!==innerWidth){width=innerWidth;reset()}});
 window.addEventListener('pagehide',reset);
 window.addEventListener('portrait-trip-start',reset);
 reduced.addEventListener('change',reset);
 // Hand off the existing orbit light to the scroll path. No idle animation loop.
 const source=p.querySelector('.portraitOrbit i'), light=document.createElement('div');
 light.className='travel-light';light.setAttribute('aria-hidden','true');document.body.append(light);
 let pending=false,origin,lastX,lastY,docked=false;
 function travel(){
   pending=false;
   const h=work.getBoundingClientRect(), nav=$('.azNav').getBoundingClientRect();
   const distance=Math.max(1,h.top+scrollY-nav.height-70),u=Math.min(1,scrollY/distance);
   if(reduced.matches||u<=0||h.bottom<0||scrollY<1){
     light.hidden=true;source.style.opacity='';origin=null;lastX=0;docked=false;return;
   }
   if(!origin){const r=source.getBoundingClientRect();origin=[r.left+r.width/2,r.top+r.height/2+scrollY]}
   const w=document.documentElement.clientWidth;
   const card=$(small()?'#project-tidalform':'#project-vitalink-ai-web-application').getBoundingClientRect();
   const end=card.left+card.width*.165;
   const finishY=card.top-6;
   const k=1-u;
   const x=k**3*origin[0]+3*k*k*u*w*.9375+3*k*u*u*w*.60+u**3*end;
   const y=k**3*origin[1]+3*k*k*u*(nav.bottom+18)+3*k*u*u*Math.min(innerHeight*.86,finishY+340)+u**3*finishY;
   const dx=x-lastX,dy=y-lastY;
   if(lastX && u<1 && Math.hypot(dx,dy)>1 && !panel){
     const trail=light.cloneNode();
     trail.setAttribute('aria-hidden','true');trail.hidden=false;
     document.body.append(trail);
     const motion=trail.animate([{opacity:.65,scale:'.74'},{opacity:0,scale:'.15'}],{duration:225});
     trail.style.transformOrigin='center';
     trail.style.left=lastX-5+'px';trail.style.top=lastY-5+'px';trail.style.transform='none';
     motion.onfinish=()=>trail.remove();
   }
   if(u===1&&!docked){docked=true;light.animate([{scale:'1'},{scale:'2.3'},{scale:'1'}],{duration:620})}
   if(u<1)docked=false;
   lastX=x;lastY=y;
   source.style.opacity='0';light.hidden=false;
   light.style.opacity=Math.min(1,Math.max(0,(h.top-nav.bottom)/28));
   light.style.left=x-6+'px';light.style.top=y-6+'px';
 }
 function queue(){if(!pending){pending=true;requestAnimationFrame(travel)}}
 window.addEventListener('scroll',queue,{passive:true});
 window.addEventListener('resize',()=>{origin=null;queue()});
 reduced.addEventListener('change',queue);window.addEventListener('pageshow',queue);travel();
})();
