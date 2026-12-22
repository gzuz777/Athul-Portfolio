// Homepage sticker interactions. All temporary effects share one cleanup path.
(() => {
 const $ = s => document.querySelector(s);
 const p = $('#v1Photo'), photo = $('.portraitPhoto'), view = $('.azView');
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 const chips = [...p.querySelectorAll('.azChip')];
 const names = ['AI wireframe','UX prototype','UI button styles','Bike ride','Football shot','Video editing filmstrip'];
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
 #blue-site .ux-demo{
   --paper:#fff;--draw:#c4d1ed;--text:#112349;--active:#3456ed;
   position:absolute;z-index:8;container-type:inline-size;box-sizing:border-box;
   background:var(--paper);color:var(--text);border:1px solid var(--draw);
   border-radius:18px;padding:clamp(9px,1vw,16px);box-shadow:0 8px 24px #0b204512;
   font:600 clamp(12px,1vw,16px)/1.25 Inter,system-ui,sans-serif;
 }
 html[data-theme=dark] #blue-site .ux-demo{--paper:#14223c;--draw:#415881;--text:#f1f6ff;--active:#a8baff}
 #blue-site .ux-demo .ux-bars{display:flex;gap:5px;margin-bottom:9px}
 #blue-site .ux-bars i{height:3px;flex:1;border-radius:5px;background:var(--draw)}
 #blue-site .ux-bars i.lit{background:var(--active)}
 #blue-site .ux-demo .ux-head{display:flex;align-items:center;justify-content:space-between;color:var(--active);margin-bottom:9px}
 #blue-site .ux-demo .ux-head span{font-size:.86em;font-variant-numeric:tabular-nums}
 #blue-site .ux-demo .ux-grid{position:relative;height:65cqw}
 #blue-site .ux-demo .ux-tile{
   position:absolute;top:0;left:0;width:48%;height:100%;box-sizing:border-box;
   padding:4cqw;border:1px solid var(--draw);border-radius:10px;overflow:hidden;
   background:var(--paper);color:var(--text);text-decoration:none;display:block;
 }
 #blue-site .ux-demo .ux-tile:nth-child(2){left:52%}
 #blue-site .ux-demo .ux-img{position:relative;display:block;background:var(--draw);height:34cqw;border-radius:6px;overflow:hidden}
 #blue-site .ux-demo .ux-img img{width:100%;height:100%;object-fit:cover;opacity:0;display:block}
 #blue-site .ux-demo .ux-img:before,#blue-site .ux-demo .ux-img:after{content:"";position:absolute;inset:49% -22%;background:var(--paper);transform:rotate(40deg)}
 #blue-site .ux-demo .ux-img:after{transform:rotate(-40deg)}
 #blue-site .ux-demo .ux-line{display:block;height:4cqw;background:var(--draw);border-radius:10px;margin-top:5cqw}
 #blue-site .ux-demo .ux-line:last-child{width:64%;margin-top:3cqw}
 #blue-site .ux-demo .ux-name{display:none;font-size:clamp(11px,7cqw,18px);margin-top:6cqw;line-height:1.1;letter-spacing:-.03em}
 #blue-site .ux-demo.ready .ux-img:before,#blue-site .ux-demo.ready .ux-img:after,#blue-site .ux-demo.ready .ux-line{display:none}
 #blue-site .ux-demo.ready .ux-name{display:block}
 #blue-site .ux-demo.ready img{opacity:1}
 #blue-site .ux-demo .ux-hand{position:absolute;z-index:3;width:11cqw;height:15cqw;left:32%;top:45%;filter:drop-shadow(0 2px 3px #0718354a);pointer-events:none;opacity:0}
 #blue-site .ux-demo.opened .ux-tile:first-child{width:100%;border-color:var(--active)}
 #blue-site .ux-demo.opened .ux-tile:nth-child(2){opacity:0;pointer-events:none}
 #blue-site .ux-demo.opened .ux-img{height:41cqw}
 #blue-site .ux-demo.opened .ux-name{margin-top:3cqw}
 #blue-site .ux-demo .ux-link{
   display:flex;align-items:center;justify-content:space-between;margin-top:9px;
   padding:9px 10px;border-radius:10px;background:#304fe3;color:#fff;text-decoration:none;
   font-size:clamp(11px,6cqw,15px);line-height:1.3;white-space:nowrap;
 }
 #blue-site .ux-demo .ux-link:focus-visible{outline:3px solid var(--active);outline-offset:2px}
 #blue-site .ux-demo .ux-link:hover{background:#213dbd}
 #blue-site .ux-demo:not(.opened) .ux-link{visibility:hidden}
 @media(prefers-reduced-motion:no-preference){
   #blue-site .ux-demo .ux-tile{transition:width .52s cubic-bezier(.2,.8,.2,1),opacity .16s,border-color .2s}
   #blue-site .ux-demo .ux-img{transition:height .52s}
   #blue-site .ux-demo img{transition:opacity .38s}
 }
 `;
 document.head.append(style);
 p.removeAttribute('tabindex'); p.removeAttribute('role');
 photo.tabIndex=0; photo.setAttribute('role','button');photo.setAttribute('aria-label',p.getAttribute('aria-label'));p.removeAttribute('aria-label');
 let current=-1, panel, canvas, frame, timer;
 function reset(){
   clearTimeout(timer);clearTimeout(demo);p.classList.remove('filming','split');delete view.dataset.radius;view.style.removeProperty('--label');cancelAnimationFrame(frame);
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
 let c,mesh,startPoint,goal;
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
// Fit the path to the visible canvas in portrait coordinates. The helmet
// reaches 43 units beyond the wheels at 1.12x. Reserve extra room for shadow.
function bikePath(width,height,ox,oy,scale){
 const x=(ox+X*scale), y=(oy+Y*scale);
 const inset=50+8/scale;
 const radius=space=>Math.max(0,Math.min(212,space/scale-inset));
 const rx=radius(Math.min(x,width-x));
 const above=radius(y),below=radius(height-y);
 return angle=>{
   const ry=sin(angle)<0?above:below;
   return [X+rx*cos(angle),Y+ry*sin(angle),Math.atan2(ry*cos(angle),-rx*sin(angle))];
 };
}
function bike(t,path){
 let q=A(.58,1,t)*(1-A(4.19,4.63,t)),u=A(.75,4.5,t),a=PI+.08+T*u
 if(!q)return
 for(let j=46;j>=1;j--){
   const [x,y]=path(a-.019*j*sin(PI*u));
   fade((1-j/47)*q*.75,()=>dot(x,y,3,'#245eff'));
 }
 const [x,y,heading]=path(a);
 at(x,y,q*1.12,heading,()=>{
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
 // A short, self-contained prototype. The final link is a real project link.
 function ux(){
   const phone=small();
   if(phone)p.classList.add('split');
   const rect=stage.getBoundingClientRect(),cta=view.getBoundingClientRect();
   const w=phone?Math.min(rect.width*.48,214,p.offsetWidth*.85):Math.min(Math.max(196,cta.width),300,(cta.top-rect.top-100)*1.38);
   const projects=[$('#project-tidalform'),$('#project-vitalink-ai-web-application')];
   panel=document.createElement('div');
   panel.className='ux-demo';
   panel.setAttribute('role','group');
   panel.setAttribute('aria-label','From wireframe to case study');
   panel.innerHTML=`
     <div class="ux-bars" aria-hidden="true"><i></i><i></i><i></i></div>
     <div class="ux-head"><b>Wireframe</b><span>01 / 03</span></div>
     <div class="ux-grid" aria-hidden="true">
       <svg class="ux-hand" viewBox="0 0 26 34"><path d="M2 2 24 20 14 21 9 31Z" fill="#fff" stroke="#14264b" stroke-width="2" stroke-linejoin="round"/></svg>
     </div>
     <a class="ux-link">View case study <span aria-hidden="true">↗</span></a>`;
   const grid=panel.querySelector('.ux-grid'),link=panel.querySelector('a');
   link.href=projects[0].closest('a').href;
   link.setAttribute('aria-label','View Tidalform case study');
   projects.forEach((project,i)=>{
     const tile=document.createElement('div');
     tile.className='ux-tile';
     tile.innerHTML='<div class="ux-img"></div><b class="ux-name"></b><i class="ux-line"></i><i class="ux-line"></i>';
     const image=new Image();image.alt='';image.src=project.querySelector('img').src;
     tile.firstChild.append(image);
     tile.querySelector('b').textContent=i?'VitaLink':'Tidalform';
     grid.insertBefore(tile,grid.querySelector('svg'));
   });
   panel.style.width=w+'px';
   stage.append(panel);
   panel.style.left=(phone?rect.width*.742-w/2:cta.left-rect.left+(cta.width-w)/2)+'px';
   panel.style.top=Math.max(4,phone?p.offsetTop+p.offsetWidth*.52-panel.offsetHeight/2:cta.top-rect.top-panel.offsetHeight-20)+'px';
   function step(n){
     panel.querySelector('.ux-head b').textContent=['Wireframe','Prototype','Final design'][n];
     panel.querySelector('.ux-head span').textContent='0'+(n+1)+' / 03';
     panel.querySelectorAll('.ux-bars i').forEach((el,i)=>el.classList.toggle('lit',i<=n));
     if(n>=1)panel.classList.add('ready');
     if(n===2){
       panel.classList.add('opened');
       if(!reduced.matches)link.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{delay:320,duration:300,fill:'backwards'});
     }
   }
   if(reduced.matches){step(2);return}
   step(0);
   panel.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:280,easing:'ease-out'});
   timer=setTimeout(()=>{
     step(1);
     grid.querySelector('svg').animate([
       {opacity:0,transform:'translate(45cqw,28cqw)'},
       {opacity:1,transform:'translate(45cqw,28cqw)',offset:.18},
       {opacity:1,transform:'translate(0,0)',offset:.68},
       {opacity:1,transform:'scale(.76)',offset:.79},
       {opacity:0,transform:'scale(1)'}
     ],{duration:1360,easing:'ease-in-out'});
     timer=setTimeout(()=>{
       grid.firstElementChild.animate([{scale:1},{scale:.93},{scale:1}],{duration:260});
       step(2);
     },950);
   },1100);
 }
 function art(id){
   if(small() && id===4){
     p.classList.add('split');
   }
   const r=stage.getBoundingClientRect(),v=view.getBoundingClientRect(),f=photo.getBoundingClientRect();
   const chip=chips[id].getBoundingClientRect(),phone=small();
   let scale=f.width/354,ox=f.left+f.width/2-r.left-X*scale,oy=f.top+f.height/2-r.top-Y*scale;
   let left=Math.max(0,ox+335*scale),right=Math.min(r.width,ox+945*scale);
   const cx=chip.left+chip.width/2-r.left,cy=chip.top+chip.height/2-r.top;
   if(id===4){
     left=phone?0:Math.min(cx-55,r.width*.54);right=r.width;
     scale=phone?Math.min(.87,r.width/588,p.offsetWidth/340):Math.min(v.width/288,r.height/505);
     ox=left;oy=0;startPoint=[(cx-left)/scale,cy/scale];
     if(phone)startPoint=[r.width*.456/scale,(p.offsetTop+p.offsetWidth*.40)/scale];
     const targetX=phone?r.width*.741/scale:(v.left+v.width/2-r.left-left)/scale;
     goal=[targetX,phone?(p.offsetTop+p.offsetWidth*.54)/scale:(v.top-r.top)/scale-164];
   }
   if(id===0&&!mesh)buildMesh();
   if(id===5&&!imgs[4])preload();
   canvas=document.createElement('canvas');canvas.className='orbit-effect';canvas.setAttribute('aria-hidden','true');
   const dpr=Math.min(2,devicePixelRatio),w=right-left;
   canvas.width=Math.ceil(w*dpr);canvas.height=Math.ceil(r.height*dpr);
   Object.assign(canvas.style,{left:left+'px',top:'0',width:w+'px',height:r.height+'px'});
   stage.append(canvas);c=canvas.getContext('2d');
   const path=id===3?bikePath(w,r.height,ox-left,oy,scale):null;
   const draw=[wire,null,null,t=>bike(t,path),kick,strip][id];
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
     else if(id===1)ux();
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
})();
