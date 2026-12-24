const properties=[
 {name:"The Olive House",location:"Jaipur, Rajasthan",price:"₹ 4.85 Cr",facts:"4 BEDROOMS · 4 BATHROOMS · 2,850 SQ.FT.",image:"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85"},
 {name:"Mira Residence",location:"Mumbai, Maharashtra",price:"₹ 2.10 Cr",facts:"3 BEDROOMS · 3 BATHROOMS · 1,920 SQ.FT.",image:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85"},
 {name:"Skyline Penthouse",location:"Bengaluru, Karnataka",price:"₹ 6.40 Cr",facts:"4 BEDROOMS · 5 BATHROOMS · 3,400 SQ.FT.",image:"https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85"},
 {name:"Casa Sol",location:"Assagao, Goa",price:"₹ 3.75 Cr",facts:"3 BEDROOMS · 3 BATHROOMS · 2,400 SQ.FT.",image:"https://images.unsplash.com/photo-1613496272459-63159a3fefb5?auto=format&fit=crop&w=1400&q=85"},
 {name:"The Quietude",location:"New Delhi",price:"₹ 1.95 Cr",facts:"3 BEDROOMS · 3 BATHROOMS · 1,760 SQ.FT.",image:"https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1400&q=85"},
 {name:"Alto Terrace",location:"Hyderabad, Telangana",price:"₹ 5.25 Cr",facts:"4 BEDROOMS · 4 BATHROOMS · 3,100 SQ.FT.",image:"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85"}
];
window.addEventListener("load",()=>setTimeout(()=>document.querySelector(".preloader").classList.add("done"),1250));
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{document.querySelector(".filter.active").classList.remove("active");btn.classList.add("active");filterProperties()}));
document.getElementById("searchInput").addEventListener("input",filterProperties);
function filterProperties(){const type=document.querySelector(".filter.active").dataset.filter,query=document.getElementById("searchInput").value.toLowerCase();let count=0;document.querySelectorAll(".property-card").forEach(card=>{const matchType=type==="all"||card.dataset.type===type,matchText=card.dataset.search.includes(query);card.classList.toggle("hide",!(matchType&&matchText));if(matchType&&matchText)count++});document.getElementById("resultCount").textContent=String(count).padStart(2,"0");document.getElementById("noResults").classList.toggle("show",count===0)}
document.querySelectorAll(".save-btn").forEach(btn=>btn.addEventListener("click",()=>{btn.classList.toggle("saved");btn.textContent=btn.classList.contains("saved")?"♥":"♡"}));
const modal=document.getElementById("propertyModal");
document.querySelectorAll(".view-btn").forEach(btn=>btn.addEventListener("click",()=>{const p=properties[Number(btn.dataset.property)];document.getElementById("modalTitle").textContent=p.name;document.getElementById("modalLocation").textContent=p.location;document.getElementById("modalPrice").textContent=p.price;document.getElementById("modalFacts").textContent=p.facts;document.getElementById("modalImage").style.backgroundImage=`url("${p.image}")`;modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden"}));
function closeModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow=""}
document.querySelector(".modal-close").addEventListener("click",closeModal);document.querySelector(".modal-backdrop").addEventListener("click",closeModal);document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
document.querySelector(".theme-toggle").addEventListener("click",()=>{const button=document.querySelector(".theme-toggle");const active=document.body.classList.toggle("dark");button.textContent=active?"◐":"☼";button.setAttribute("aria-pressed",String(active));});
document.querySelector(".menu-toggle").addEventListener("click",()=>document.querySelector(".main-nav").classList.toggle("open"));
document.querySelectorAll(".main-nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".main-nav").classList.remove("open")));
document.getElementById("contactForm").addEventListener("submit",e=>{e.preventDefault();document.getElementById("formNote").textContent="Thanks! This is a frontend demo, so the enquiry has not been sent. Connect a form service to receive submissions.";e.target.querySelector("button").textContent="Enquiry noted ✓"});
// Animated count-up when stats enter the viewport.
const countObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){const el=entry.target,target=Number(el.dataset.count);let start=0;const step=Math.max(1,Math.ceil(target/55));const timer=setInterval(()=>{start=Math.min(target,start+step);el.textContent=start.toLocaleString("en-IN")+(target===840?"+":"");if(start>=target)clearInterval(timer)},24);countObserver.unobserve(el)}}),{threshold:.7});
document.querySelectorAll("[data-count]").forEach(el=>countObserver.observe(el));
// Subtle cursor glow on desktop.
const glow=document.querySelector(".cursor-glow");window.addEventListener("pointermove",e=>{glow.style.left=e.clientX+"px";glow.style.top=e.clientY+"px"});
