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
$('#track').innerHTML=[0,1].map(i=>'<div aria-hidden="'+!!i+'">'+stack.map(s=>'<span>'+s+'</span>').join('')+'</div>').join('')
const filters=$('#filters'),more=$('#more')
let category='All',limit=6
function link(url,name){return url?'<a href="'+url+'" target="_blank" rel="noopener">'+name+' ↗</a>':''}
function render(){
const selected=[0,19,2,9,17,4,...projects.map((_,i)=>i).filter(i=>![0,19,2,9,17,4].includes(i))].filter(i=>category==='All'||projects[i][1]===category)
$('#grid').innerHTML=selected.slice(0,limit).map(i=>{
const [name,type,icon,info]=projects[i]
return '<article><small><i class="fa-solid fa-'+icon+'"></i>'+type+'</small><h4>'+name+'</h4><p>'+info+'</p><div>'+link(sites[i],'View site')+link(sources[i],'GitHub')+(projects[i][4]?'<button data-id="'+i+'">Project details +</button>':'')+'</div></article>'
}).join('')
more.hidden=selected.length<=limit
more.textContent='Show all '+selected.length+' projects ↓'
}
for(const s of new Set(['All',...projects.map(p=>p[1])])){
let btn=document.createElement('button');filters.append(btn);btn.textContent=s;btn.setAttribute('aria-pressed',s===category)
btn.onclick=()=>{category=s;limit=6;for(const b of filters.children)b.setAttribute('aria-pressed',b===btn);render()}
}
more.onclick=()=>{limit=24;render();$('#grid article:nth-child(7) a')?.focus()}
$('#grid').onclick=e=>{let p=projects[e.target.dataset.id];if(p){$('dialog div').innerHTML='<h4>'+p[0]+'</h4><p>'+p[4]+'</p><a href="mailto:pragatipardhi03@gmail.com?subject='+encodeURIComponent(p[0])+'">Ask about this project ↗</a>';dialog.showModal()}}
$('dialog button').onclick=()=>dialog.close()
render()
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id))}),{rootMargin:'-15% 0px -65%'})
document.querySelectorAll('main section').forEach(s=>observer.observe(s))
