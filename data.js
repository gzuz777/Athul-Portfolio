const projects=[['Tidalform','kochi.webp','tidalform'],['VitaLink','vl.webp','vitalink-ai-web-application'],['PharmEasy','pe.webp','pharmeasy-mobile-app-redesign'],['PaisaWise','figs/media_study-064.jpg.webp','paisawise-mobile-app-design'],['Kotak Banking','kotak.webp','kotak-banking-app'],['Daily UI Challenge','daily.png','daily-ui-challenge'],['Omen AI','omen.webp','omen-ai']]
const base='https://gzuz777.github.io/Athul-Portfolio/',resume='https://docs.google.com/document/d/19KamXg_JZWPMKT7a9J7WbNxSTmb9QOmow2_CqZ0NEMM/edit?usp=sharing',mail='athulh2234@gmail.com'
const layers=[
['PRJ','Projects',.128,.117,.287,'Seven projects across web, mobile and 3D.','Work','7 projects','Role','Product designer','Platform','Mobile / Web'],
['EXP','Experience',.823,.107,.29,'From freelance design to cybersecurity.','Track','3+ years','Roles','UI/UX / Product','Based','India'],
['ABT','About',.453,.104,.25,'I’m Athul H, an AI Product Designer.','Home','India','Off duty','Football / Bike rides','Camera','Travel photography'],
['RSM','Resume',.118,.498,.287,'My experience, skills and education on one page.','Track','Product design','Format','PDF · A4','Pages','01'],
['LAB','Experiments',.82,.478,.278,'A city in 3D and five everyday interfaces.','Focus','Interaction','Platform','Web / Mobile','Tools','Figma / Code'],
['CNT','Contact',.122,.704,.357,'Let’s talk about product design.','Channel','Email / LinkedIn','Status','Open for work','Based','India'],
['APP','Tools & Apps',.835,.697,.374,'How I move from a sketch to a prototype.','Design','Figma / FigJam','AI','Claude / ChatGPT','Visuals','Photoshop / Canva']]
const summaries=['Take a 3D tour of Kochi and prepare a city tile for printing.','A staffing dashboard for Swedish healthcare teams to review credentials and approve candidates.','A voice-first redesign to help older adults find and order medicine.','A UPI spending tracker that shows how much is left in today’s budget.','A mobile banking redesign for checking balances, sending money and finding statements.','Five interface studies, from a T-shirt product page to a hearing aid.','An AI assistant that accepts voice requests, photos and suggested prompts.']
const link=(label,url)=>'<a class="action" target="_blank" rel="noopener" href="'+url+'">'+label+' ↗</a>'
const row=(num,name,body,img='',actions='')=>'<div class="entry"><h2><small>'+num+'</small>'+name+'</h2><div class="'+(img?'pair':'')+'">'+(img?'<img loading="lazy" src="'+img+'" alt="'+name+'">':'')+'<div><div class="body">'+body+'</div>'+actions+'</div></div></div>'
const platformLabels=['3D web experience','Responsive web app','Mobile app · Android & iOS','Mobile app · Android & iOS','Mobile app','Mobile & web','Mobile app']
const platformTag=i=>'<span class="platformTag">'+platformLabels[i]+'</span>'
const project=i=>row('PRJ.0'+(i+1),projects[i][0],platformTag(i)+summaries[i],projects[i][1],'<button class=action onclick="readCase('+i+')">Open project →</button>')
const content=[
()=>projects.map((_,i)=>project(i)).join(''),
()=>experienceTimeline(),
()=>aboutProfile(),
()=>resumeSheet(),
()=>project(0)+project(5),
()=>contactPage(),
()=>toolShelf()]
const kit=[
 ['Figma','Product','Interfaces, prototypes and design systems'],
 ['FigJam','Product','User journeys and research notes'],
 ['Framer','Product','Responsive sites and transitions'],
 ['Penpot','Product','Wireframes and collaborative prototypes'],
 ['Photoshop','Design','Photo editing and image preparation'],
 ['Canva','Design','Mood boards and brand presentations'],
 ['Lunacy','Design','Vector graphics and interface layouts'],
 ['Sketch','Design','Wireframes and reusable interface elements'],
 ['Miro','Design','Collaborative workshops and journey maps'],
 ['Lottie','Motion','Lightweight interface animations'],
 ['HTML5','Code','Page structure and semantic markup'],
 ['CSS3','Code','Responsive layouts and transitions'],
 ['JavaScript','Code','Interactive prototypes and UI behaviour'],
 ['Angular','Code','Component-based web interfaces'],
 ['WordPress','Code','Content management and website builds'],
 ['Bootstrap','Code','Responsive grids and components'],
 ['Claude','AI','Design critique and product copy'],
 ['ChatGPT','AI','User flows and interactive prototypes'],
 ['Stitch','AI','Early interface concepts'],
 ['Figma Make','AI','Interactive prototypes from prompts and designs'],
 ['Gemini','AI','Research summaries and early concepts'],
 ['Midjourney','AI','Visual exploration and mood boards'],
 ['Perplexity','AI','Source discovery and research']
]
const kitGroups=['All',...new Set(kit.map(t=>t[1]))]
const kitNumber=n=>String(n).padStart(2,'0')
function toolIcon(name){if(name==='Figma Make')return 'figmamake.webp';return name.toLowerCase().replaceAll(' ','')+(['HTML5','Bootstrap','Lottie','CSS3','JavaScript','Angular','WordPress','Lunacy','Penpot','Sketch','Miro','Gemini','Midjourney','Perplexity'].includes(name)?'.svg':'.png')}
function toolShelf(about=false){
 const filters=kitGroups.map((group,i)=>{
  const count=kit.filter(t=>!i||t[1]===group).length
  return `<button type="button" aria-pressed="${!i}" onclick="filterToolkit(this,${i})">${group} <span>${kitNumber(count)}</span></button>`
 }).join('')
 const cards=kit.map(([name,group,description],i)=>{
  const file=toolIcon(name)
  const mark=name==='FigJam'?'<span class="figjamLogo"><img src="icons/figjam.png" alt=""></span>':`<img alt="" src="icons/${file}">`
  return `<div class="kitCard" role="listitem" data-kind="${kitGroups.indexOf(group)}"><div class="slot"><span>Slot.${kitNumber(i+1)}</span>${group}</div><div class="kitMark" aria-hidden="true">${mark}</div><h3>${name}</h3><p>${description}</p></div>`
 }).join('')
 return `<section class="toolkit" aria-label="The toolkit"><div class="kitLabel"><b>KIT</b> ${kit.length} instruments</div>${about?'<h2>The toolkit</h2><p>What I use to map a user journey, design the interface and build a working prototype.</p>':''}<div class="categories" role="group" aria-label="Filter the toolkit">${filters}</div><div class="kitGrid" role="list">${cards}</div></section>`
}
function filterToolkit(btn,index){
 const root=btn.closest('.toolkit')
 for(const b of btn.parentElement.children)b.setAttribute('aria-pressed',b===btn)
 let j=0
 for(const card of root.querySelectorAll('.kitCard')){
  card.hidden=index!==0&&+card.dataset.kind!==index
  if(motion&&!card.hidden)typeLabel(card.querySelector("h3"),100+j*22,560,false)
  if(motion&&!card.hidden)card.animate([{opacity:0,translate:'0 7px'},{opacity:1,translate:'none'}],{duration:210,delay:j++*22,fill:'backwards'})
 }
}
