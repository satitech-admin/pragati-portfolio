function glyph(name,brand=false){
 return '<i aria-hidden="true" class="fa-'+(brand?'brands':'solid')+' fa-'+name+'"></i>'
}
const techMarks={React:'react','Next.js':'code','TypeScript':'file-code','Node.js':'node-js',Python:'python',Laravel:'laravel',PostgreSQL:'database',AWS:'aws'}
const marks={Overview:'layer-group',Frontend:'desktop',Backend:'server',Cloud:'cloud',All:'border-all',Education:'graduation-cap',Sports:'futbol',Business:'briefcase',Retail:'bag-shopping',Hospitality:'utensils',Travel:'plane',Apps:'mobile-screen-button'}
const sources=["https://github.com/satitech-official/unique-school","https://github.com/satitech-official/Veena-vadini-scl","https://github.com/satitech-official/ysda-website",null,"https://github.com/satitech-official/satitech-showcase","https://github.com/satitech-admin/Aayat-integrated--solution-website","https://github.com/satitech-official/DS-Agro-website","https://github.com/satitech-official/mac-studio-website","https://github.com/satitech-official/roof-and-more-website","https://github.com/satitech-official/anamika-sarees-website","https://github.com/satitech-official/trioak-furniture-website","https://github.com/satitech-admin/celebrationPoint-cafe-website","https://github.com/satitech-official/chaat-adda-cafe-site","https://github.com/satitech-official/celebration-life-indore","https://github.com/satitech-official/cafe-pachmarhi","https://github.com/satitech-official/rr-tourism-website","https://github.com/satitech-official/panda-tour-travel","https://github.com/satitech-official/ASHWAMEDH--RESORT","https://github.com/satitech-official/luxury-catering-website","https://github.com/pragatipardhi03/gym-website","https://github.com/pragatipardhi03/mamaji-jeweller-website"],sites=["https://unique-school-preview.vercel.app/","https://www.veenavadinipublicschool.com/","https://ysdasports.com/","https://www.satitechnologies.com/","https://satitech-official.github.io/satitech-showcase","https://satitech-admin.github.io/Aayat-integrated--solution-website","https://satitech-official.github.io/DS-Agro-website","https://satitech-official.github.io/mac-studio-website","https://satitech-official.github.io/roof-and-more-website","https://satitech-official.github.io/anamika-sarees-website","https://satitech-official.github.io/trioak-furniture-website/","https://satitech-admin.github.io/celebrationPoint-cafe-website","https://satitech-official.github.io/chaat-adda-cafe-site","https://satitech-official.github.io/celebration-life-indore","https://satitech-official.github.io/cafe-pachmarhi","https://satitech-official.github.io/rr-tourism-website","https://satitech-official.github.io/panda-tour-travel","https://satitech-official.github.io/ASHWAMEDH--RESORT","https://satitech-official.github.io/luxury-catering-website",null,null]
const projects=[
['Unique Higher Secondary School','Education','school','Developed Next.js pages, enquiry API, ERP source files and styles.'],
['Veena Vadini Public School','Education','graduation-cap','Contributed school site code, configuration and documentation.'],
['YSDA Sports','Sports','futbol','Updated football pages and refined the sports photography.'],
['Maa Sati Technologies','Business','code','Contributed website source and deployment updates.'],
['Sati Tech Showcase','Business','laptop-code','Published the portfolio and fixed asset paths on GitHub Pages.'],
['Aayat Integrated Solutions','Business','industry','Contributed the website demo for an industrial supplier.'],
['DS Agro','Business','seedling','Set up the agricultural business site and updated its pages.'],
['MAC Studio','Business','palette','Contributed source code and updates for an art studio.'],
['Roof and More','Business','house','Prepared the initial site and updated the interiors demo.'],
['Anamika Sarees','Retail','bag-shopping','Contributed storefront code and deployment updates.'],
['Trioak Furniture','Retail','couch','Initialized the repository and uploaded the furniture website.'],
['Celebration Point Cafe','Hospitality','cake-candles','Supported deployment of the café website.'],
['Chaat Adda Cafe','Hospitality','utensils','Contributed source code for the café website.'],
['Celebration Life Indore','Hospitality','champagne-glasses','Set up the event décor website repository and source.'],
['Cafe Pachmarhi','Hospitality','mug-hot','Initialized the café site and updated its pages.'],
['RR Tourism','Travel','compass','Developed website features and documented travel services.'],
['Panda Tour & Travel','Travel','plane','Set up the repository and updated tour pages.'],
['Ashwamedh Resort','Travel','hotel','Set up the resort website and contributed development updates.'],
['Luxury Catering','Hospitality','bell-concierge','Initialized the catering website and contributed early builds.'],
['Gym Management Platform','Apps','dumbbell','Memberships, bookings and dashboards with Next.js, Express, MongoDB, JWT and Razorpay.'],
['Mamaji Jewellers','Retail','gem','Jewellery storefront demo using React, Next.js, TypeScript and Tailwind CSS.'],
['Cloud Media Processing','Apps','video','Media upload and video conversion APIs.','Node.js APIs handle media uploads to S3. Lambda and MediaConvert support video processing, with PostgreSQL for records and EC2 for application hosting.'],
['Cloud Task Management','Apps','list-check','Authenticated task management on AWS.','A React interface connects to a Node.js REST API for authentication and task operations. The application uses PostgreSQL for persistence and EC2 for hosting.'],
['ERP/CRM & Billing','Apps','receipt','Product management and PDF billing tools.','A Laravel and MySQL application with authenticated access. Users can add, edit and remove product records through JavaScript interfaces and generate PDF bills.']
]
const $=s=>document.querySelector(s),nav=$('nav'),menu=$('#menu'),dialog=$('dialog')
function toggle(v){nav.classList.toggle('open',v);menu.setAttribute('aria-expanded',v);menu.textContent=v?'×':'☰'}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
$('header').addEventListener('click',e=>{if(e.target.closest('a'))toggle(false)})
document.onkeydown=e=>{if(e.key==='Escape')toggle(false)}
const stack=['React','Next.js','TypeScript','Node.js','Python','Laravel','PostgreSQL','AWS']
$('#track').innerHTML=[0,1].map(i=>'<div aria-hidden="'+!!i+'">'+stack.map(s=>'<span>'+glyph(techMarks[s],['React','Node.js','Python','Laravel','AWS'].includes(s))+s+'</span>').join('')+'</div>').join('')
const filters=$('#filters'),more=$('#more')
let category='All',limit=6
function link(url,name){return url?'<a href="'+url+'" target="_blank" rel="noopener">'+(name==='GitHub'?glyph('github',true):glyph('arrow-up-right-from-square'))+name+'</a>':''}
const photos={"0":"https://unique-school-preview.vercel.app/school-media/campus/classroom-study.webp","6":"https://satitech-official.github.io/DS-Agro-website/resort/resort-aerial-three.webp","7":"https://images.pexels.com/photos/31280579/pexels-photo-31280579.jpeg?auto=compress&cs=tinysrgb&w=2200","8":"https://satitech-official.github.io/roof-and-more-website/images/official/commercial-office-project-01.jpg","9":"https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1400&q=88","10":"https://satitech-official.github.io/trioak-furniture-website/images/real/living-room.jpg","11":"https://satitech-admin.github.io/celebrationPoint-cafe-website/assets/cpcake3.jpeg","14":"https://satitech-official.github.io/cafe-pachmarhi/cafe-04.jpg","15":"https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=1200&q=80","16":"https://images.pexels.com/photos/33466692/pexels-photo-33466692.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=2000","17":"https://images.pexels.com/videos/30093012/pexels-photo-30093012.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1080&w=1920","18":"https://images.pexels.com/photos/36766850/pexels-photo-36766850.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=1600"}
const search=$('.search input')
function render(){
const order=[0,19,16,10,9,21]
const selected=[...order,...projects.map((_,i)=>i).filter(i=>!order.includes(i))].filter(i=>(category==='All'||projects[i][1]===category)&&projects[i].join(' ').toLowerCase().includes(search.value.trim().toLowerCase()))
$('#grid').innerHTML=selected.slice(0,limit).map(i=>{
const [name,type,icon,info]=projects[i]
const cover='<div class="cover"><i class="fa-solid fa-'+icon+'"></i>'+(photos[i]?'<img loading="lazy" alt="" src="'+photos[i]+'" onerror="this.remove()">':'')+'</div>'
return '<article>'+(sites[i]||sources[i]?'<a aria-label="Open '+name+'" target="_blank" rel="noopener" href="'+(sites[i]||sources[i])+'">'+cover+'</a>':cover)+'<small>'+type+'</small><h4>'+name+'</h4><p>'+info+'</p><div class="links">'+link(sites[i],'View site')+link(sources[i],'GitHub')+(projects[i][4]?'<button data-id="'+i+'">'+glyph('circle-info')+'Project details</button>':'')+'</div></article>'
}).join('')||'<p>No projects match. Try another search or category.</p>'
more.hidden=selected.length<=limit
more.textContent='Show all '+selected.length+' projects ↓'
}
search.oninput=()=>{limit=6;render()}
function buttons(container,items,action){
for(const s of items){
let btn=document.createElement('button');container.append(btn);btn.innerHTML=(marks[s]?glyph(marks[s]):'')+s
btn.onclick=()=>{for(const b of container.children)b.setAttribute('aria-pressed',b===btn);action(s)}
}
container.firstChild.click()
}
buttons(filters,new Set(['All',...projects.map(p=>p[1])]),s=>{category=s;limit=6;render()})
more.onclick=()=>{limit=24;render();$('#grid article:nth-child(7) a')?.focus()}
$('#grid').onclick=e=>{let p=projects[e.target.closest('button')?.dataset.id];if(p){$('dialog div').innerHTML='<h4>'+p[0]+'</h4><p>'+p[4]+'</p><a href="mailto:pragatipardhi03@gmail.com?subject='+encodeURIComponent(p[0])+'">Ask about this project ↗</a>';dialog.showModal()}}
$('dialog button').onclick=()=>dialog.close()
const skills={
Overview:['Full-stack development','I connect responsive interfaces to APIs and databases, then test and deploy the application.','React,Node.js,PostgreSQL,AWS'],
Frontend:['Web interfaces','I’ve built authentication screens, product filters and shopping carts that work across device sizes.','React,Next.js,TypeScript,JavaScript,HTML,CSS,Tailwind,Bootstrap,jQuery,Framer Motion,GSAP'],
Backend:['APIs and databases','I’ve worked on school enquiry APIs, membership bookings and PDF billing.','Express,Node.js,PHP,Laravel,Python,Django,FastAPI,REST,JWT,PostgreSQL,MySQL,MongoDB,Java (basic)'],
Cloud:['Cloud and tools','My media processing project uses AWS services to upload and convert video.','EC2,S3,Lambda,MediaConvert,Git,GitHub,Postman,VS Code']}
buttons($('#tabs'),Object.keys(skills),key=>{
const [name,desc,tech]=skills[key]
$('#panel').innerHTML='<h4>'+name+'</h4><p>'+desc+'</p>'+tech.split(',').map(t=>'<span>'+t+'</span>').join('')
})
$('#contactForm').onsubmit=e=>{
e.preventDefault()
const d=new FormData(e.target)
location.href='mailto:pragatipardhi03@gmail.com?subject='+encodeURIComponent('Portfolio enquiry from '+d.get('sender'))+'&body='+encodeURIComponent(d.get('message')+'\n\n'+d.get('sender')+'\n'+d.get('email'))
}
function highlight(){
let current='home'
document.querySelectorAll('nav a').forEach(a=>{if($(a.hash).getBoundingClientRect().top<=150)current=a.hash.slice(1)})
document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+current))
}
addEventListener('scroll',highlight,{passive:true});highlight()

const records = [
 [19,'Full-stack application','Booking a gym class','Members need to find an open class and reserve a spot. Trainers and administrators need different views of the same schedule.','I built a filterable schedule in Next.js and connected it to Express booking routes that check capacity. The platform also includes JWT authentication, member and trainer dashboards, and Razorpay checkout.','Next.js · Express · MongoDB · Razorpay','Try the booking demo','#demo'],
 [0,'Company contribution','School admissions','Parents need a way to enquire about admission while viewing the school website.','I contributed Next.js pages, styles and the enquiry API for Unique Higher Secondary School. My contribution also included ERP source files.','Next.js · API integration · CSS','Visit the school website',sites[0]],
 [21,'Cloud application','Processing video uploads','A media application needs to store original files and convert them into formats that can be played back.','I developed Node.js upload and conversion APIs. S3 stores the media, Lambda and MediaConvert handle processing, and PostgreSQL keeps the records. The application runs on EC2.','Node.js · PostgreSQL · AWS','Ask about this project','mailto:pragatipardhi03@gmail.com?subject=Media%20processing']
]
$('#cases').innerHTML=records.map(([id,type,title,problem,role,stack,cta,url],i)=>
'<details '+(i===0?'open':'')+'><summary><span>'+glyph(['dumbbell','school','cloud'][i])+'</span><strong>'+title+'</strong><span>'+type+'</span></summary><div class="detail"><div><small>Use case</small><p>'+problem+'</p></div><div><small>My contribution</small><p>'+role+'</p><strong>'+stack+'</strong><div class="links"><a href="'+url+'">'+cta+' ↗</a>'+link(sources[id],'GitHub')+'</div></div></div></details>').join('')

const week=['Mon','Tue','Wed','Thu','Fri','Sat','Sun']
let day=0
const reservations=new Set()
const sessions=['Strength','Yoga flow','Indoor cycling','Core training','Pilates','Boxing','Mobility']
function schedule(){
 Array.from($('#days').children).forEach((b,i)=>b.setAttribute('aria-pressed',i===day))
 $('#classes').innerHTML=['07:00 AM','10:30 AM','05:00 PM'].map((time,i)=>{
 const key=day+'-'+i,chosen=reservations.has(key),spots=[3,1,0,5,2,4,6][(day+i)%7]-Number(chosen)
 const title=sessions[(day+i)%7]
 return '<div class="session" style="--row:'+i+'"><time>'+time+'</time><div><strong>'+title+'</strong><span>'+(spots===0?'No spots left':spots+' spot'+(spots===1?'':'s')+' left')+'</span></div><button data-slot="'+i+'" aria-label="'+(chosen?'Cancel':spots?'Book':'Full')+' '+title+'" '+(chosen?'class="chosen"':spots?'':'disabled')+'>'+(chosen?'Cancel':spots?'Book +':'Full')+'</button></div>'
 }).join('')
}
week.forEach((name,i)=>{
 const b=document.createElement('button')
 b.textContent=name
 b.onclick=()=>{day=i;schedule();$('#feedback').textContent=name+' · Choose a class to try the booking flow.'}
 $('#days').append(b)
})
$('#classes').onclick=e=>{
 const slot=e.target.closest('button')?.dataset.slot
 if(slot===undefined||e.target.disabled)return
 const key=day+'-'+slot
 if(reservations.has(key))reservations.delete(key)
 else reservations.add(key)
 schedule()
 $('#feedback').textContent='Demo · '+sessions[(day+Number(slot))%7]+(reservations.has(key)?' booked for ':' cancelled for ')+week[day]+'.'
 $('#classes button[data-slot="'+slot+'"]').focus({preventScroll:true})
}
$('#reset').onclick=()=>{day=0;reservations.clear();schedule();$('#feedback').textContent='Demo reset. No real bookings are made.'}
schedule()

$('#view').onclick=()=>{
 const active=$('#grid').classList.toggle('rows')
 $('#view').setAttribute('aria-pressed',active)
 $('#view').innerHTML=active?glyph('table-cells-large')+'Grid view':glyph('list')+'List view'
}

// Particle planet, double helix and spiral galaxy in a shared 3D coordinate system.
const canvas=$('#visual canvas'),ctx=canvas.getContext('2d'),pause=$('#motion')
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),tau=Math.PI*2
const names=['Particle planet','Double helix','Spiral galaxy']
const count=3200
const dots=Array.from({length:count},(_,i)=>{
 const u=(i+.5)/count,y=2*u-1,r=Math.sqrt(1-y*y),a=i*2.39996323
 const spiral=Math.sqrt(u)*398,arm=7*u+i%3*tau/3+Math.sin(i*73)*.29
 const h=6*Math.PI*u+(i%2)*Math.PI,rad=145+Math.sin(i*29)*28
 return [
 [r*Math.cos(a)*298,y*298,r*Math.sin(a)*298],
 [Math.cos(h)*rad,y*374,Math.sin(h)*rad],
 [Math.cos(arm)*spiral,Math.sin(i*11)*33,Math.sin(arm)*spiral]
 ]
})
let moving=!reduce.matches,form=0,time=0,tilt=0,target=0,visible=false,frame=0,last=0
const weights=[1,0,0]
function circle(x,y,r,color){
 ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill()
}
function orbit(front){
 for(let i=0;i<3;i++){
  const angle=[-.47,.82,-.98][i]+tilt*.35
  const rx=[459,381,420][i],ry=[110,168,202][i],a=time*(.73+i*.14)+[.45,3.3,2.1][i]
  ctx.save();ctx.rotate(angle)
  ctx.lineWidth=i===0?2.3:1.25
  ctx.strokeStyle=front?'#30251Fe0':'#53643B77'
  ctx.beginPath();ctx.ellipse(0,0,rx,ry,0,front?0:Math.PI,front?Math.PI:tau);ctx.stroke()
  if((Math.sin(a)>=0)===front){
   const x=rx*Math.cos(a),y=ry*Math.sin(a),r=[23,13,17][i]
   const g=ctx.createRadialGradient(x-r*.35,y-r*.4,1,x,y,r)
   g.addColorStop(0,i===1?'#D6E8A5':'#829460');g.addColorStop(1,i===1?'#4D6035':'#30251F')
   circle(x,y,r+4,'#F5F5E9');circle(x,y,r,g)
  }
  ctx.restore()
 }
}
const palette=Array.from({length:80},(_,i)=>'hsl('+(72+i*.18)+' 32% '+(21+i*.46)+'%)')
function draw(){
 ctx.clearRect(0,0,1000,1000);ctx.save();ctx.translate(500,500)
 orbit(false)
 ctx.rotate(-.29+tilt*.3)
 const a=time*.44+tilt,ca=Math.cos(a),sa=Math.sin(a),pitch=.32+weights[2]*.31+tilt*.42
 const cp=Math.cos(pitch),sp=Math.sin(pitch),[w,b,c]=weights
 ctx.globalAlpha=w
 const glow=ctx.createRadialGradient(-128,-160,12,0,0,298)
 glow.addColorStop(0,'#D6E8A5');glow.addColorStop(.5,'#829460');glow.addColorStop(.85,'#4D6035');glow.addColorStop(1,'#3D482C')
 circle(0,0,296,glow);ctx.globalAlpha=1
 for(const [p,q,s] of dots){
  const X=p[0]*w+q[0]*b+s[0]*c,Y=p[1]*w+q[1]*b+s[1]*c,Z=p[2]*w+q[2]*b+s[2]*c
  const x=X*ca+Z*sa,d=Z*ca-X*sa,y=Y*cp-d*sp,z=Y*sp+d*cp
  if(z<0&&w>.98)continue
  const light=Math.max(0,Math.min(79,Math.floor((z+320-x*.35-y*.4)*.1)))
  const size=2.6+z*.004+1.6*w
  circle(x,y,size,w>.6?'rgba(245,245,233,.86)':palette[light])
 }
 ctx.restore();ctx.save();ctx.translate(500,500);orbit(true);ctx.restore()
}
function loop(now){
 const dt=Math.min(.06,(now-last)/1000)
 if(dt>=.03){
  time+=dt;last=now;tilt+=(target-tilt)*.1
  weights.forEach((v,i)=>weights[i]+=((i===form?1:0)-v)*.13)
  draw()
 }
 frame=requestAnimationFrame(loop)
}
function syncArt(){
 cancelAnimationFrame(frame);draw()
 pause.innerHTML=moving?glyph('pause')+'Pause motion':glyph('play')+'Play motion'
 if(visible&&moving&&!document.hidden)frame=requestAnimationFrame(loop)
}
$('#shape').onclick=()=>{
 form=(form+1)%3
 canvas.setAttribute('aria-label',names[form])
 if(!moving){weights.fill(0);weights[form]=1;draw()}
}
canvas.onpointermove=e=>target=(e.offsetX/canvas.clientWidth-.5)*1.35
canvas.onpointerleave=()=>target=0
document.addEventListener('visibilitychange',syncArt)
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;syncArt()}).observe(canvas)
syncArt()

// The hero control also stops decorative motion throughout the page.
const page=document.documentElement
setTimeout(()=>$(".loader")?.remove(),1000)
function applyMotion(){
 page.classList.toggle('still',!moving)
 if(!moving)document.getAnimations().forEach(a=>a.cancel())
 syncArt()
}
pause.onclick=()=>{moving=!moving;applyMotion()}
reduce.addEventListener('change',()=>{moving=!reduce.matches;applyMotion()})
applyMotion()
for(const region of [$('#home'),$('footer')]){
 const wave=document.createElementNS('http://www.w3.org/2000/svg','svg')
 wave.setAttribute('class','current')
 wave.setAttribute('aria-hidden','true')
 wave.setAttribute('viewBox','0 0 1440 800')
 wave.setAttribute('preserveAspectRatio','none')
 wave.innerHTML=[0,1].map(i=>'<g>'+Array.from({length:15},(_,n)=>{
 const k=n*7+i*3
 return '<path d="M -300 '+(440+k)+' C 150 '+(1270-k*2)+' 570 '+(570+k*2)+' 937 '+(480+k)+' S 1360 '+(40-k*3)+' 1770 '+(310+k)+'"/>'
 }).join('')+'</g>').join('')
 region.prepend(wave)
}
const revealObserver=new IntersectionObserver(entries=>{
 let stagger=0
 for(const entry of entries){
  if(!entry.isIntersecting)continue
  const el=entry.target
  revealObserver.unobserve(el)
  el.classList.add('seen')
  if(!moving||reduce.matches||el.contains(document.activeElement))continue
  if(window.motionReveal&&el.matches('h3'))window.motionReveal(el)
  else {
   const start=el.matches('#grid article')?'translateY(34px) scale(.96)':el.matches('#experience article,#skills')?'translateX(18px)':el.matches('summary,#cases details')?'translateX(-16px)':'translateY(24px)'
   el.animate([{opacity:.12,transform:start},{opacity:1,transform:'none'}],{duration:650,delay:Math.min(4,stagger++)*75,fill:'backwards',easing:'cubic-bezier(.22,1,.36,1)'})
  }
 }
},{threshold:0,rootMargin:'0px 0px -3% 0px'})
document.querySelectorAll('h3,.block small:first-child,#skills,#about p,#cases details,#demo>div,#experience article,#experience .repo,#contactForm label,#contactForm button,footer .social,footer .bar,.stats div,.tools,.search').forEach(el=>revealObserver.observe(el))
const observeCards=()=>document.querySelectorAll('#grid article').forEach(card=>revealObserver.observe(card))
new MutationObserver(changes=>{
 for(const change of changes)for(const el of change.removedNodes)if(el.nodeType===1)revealObserver.unobserve(el)
 observeCards()
}).observe($('#grid'),{childList:true})
observeCards()
function tagOrder(){document.querySelectorAll('#panel span').forEach((el,i)=>el.style.setProperty('--n',i))}
new MutationObserver(tagOrder).observe($('#panel'),{childList:true})
tagOrder()
const progress=$('.reading')
function updateProgress(){
 progress.style.transform='scaleX('+Math.min(1,Math.max(0,scrollY/Math.max(1,page.scrollHeight-innerHeight)))+')'
}
addEventListener('scroll',updateProgress,{passive:true})
new ResizeObserver(updateProgress).observe(document.body)
updateProgress()

const statObserver=new IntersectionObserver(entries=>{
 for(const entry of entries){
  if(!entry.isIntersecting)continue
  const el=entry.target
  statObserver.unobserve(el)
  if(!moving||reduce.matches)continue
  const original=el.textContent,goal=parseInt(original,10),start=performance.now()
  const tick=now=>{
   const t=Math.min(1,(now-start)/950)
   if(!moving||t>=1){el.textContent=original;return}
   el.textContent=Math.round(goal*(1-(1-t)**3))+(original.endsWith('+')?'+':'')
   requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
 }
},{threshold:.55})
document.querySelectorAll('.stats strong').forEach(s=>statObserver.observe(s))
const feedback=$('#feedback')
new MutationObserver(()=>{
 if(moving&&!reduce.matches)feedback.animate([{opacity:.25,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:320})
}).observe(feedback,{childList:true})
