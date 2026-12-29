/* AJAYNXT studio pages: menu, process line, mobile WhatsApp bar, old section links and the enquiry form. */
(()=>{"use strict";
const $=(s,r=document)=>r.querySelector(s);

/* Sections that moved off the homepage keep working when someone opens an old #link. */
if(document.body.dataset.page==="home"){
  const moved={"social-posts":"/reels/#social-posts","instagram-posts":"/reels/#social-posts","creative-formats":"/services/social-media/","project-tools":"/project-tools.html",team:"#about",planning:"#services",locations:"/locations/worldwide/",expertise:"#services","work-expertise":"#services","industry-showcase":"#concepts","design-a-website":"#services","get-found-on-google":"#services","run-business-ads":"#services","design-branded-emails":"/services/email-design/"};
  const follow=()=>{const to=moved[location.hash.slice(1)];if(to)location.replace(to);};
  addEventListener("hashchange",follow);follow();
}

/* Menu */
const menu=$("#menu"),nav=$("#nav");
if(menu&&nav){
  const set=open=>{nav.classList.toggle("open",open);menu.setAttribute("aria-expanded",String(open));menu.textContent=open?"Close":"Menu";update();};
  menu.addEventListener("click",()=>set(!nav.classList.contains("open")));
  nav.addEventListener("click",e=>{if(e.target.closest("a"))set(false);});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&nav.classList.contains("open")){set(false);menu.focus();}});
  document.addEventListener("click",e=>{if(nav.classList.contains("open")&&!e.target.closest(".top"))set(false);});
}

/* Mobile WhatsApp bar: only when no other enquiry action is in view. */
const bar=$(".sticky"),busy=new Set();
function update(){if(bar)bar.classList.toggle("show",!busy.size&&!nav?.classList.contains("open"));}
if(bar&&"IntersectionObserver"in window){
  const io=new IntersectionObserver(list=>{for(const e of list)e.isIntersecting?busy.add(e.target):busy.delete(e.target);update();});
  document.querySelectorAll("[data-hides-bar]").forEach(el=>{busy.add(el);io.observe(el);});update();
}

/* Process line draws once when the steps come into view. */
const steps=$(".steps");
if(steps){if("IntersectionObserver"in window){const io=new IntersectionObserver(l=>{if(l.some(e=>e.isIntersecting)){steps.classList.add("seen");io.disconnect();}},{threshold:.35});io.observe(steps);}else steps.classList.add("seen");}

/* Sideways rails: swipe, arrow keys or the two buttons. They never move by themselves. */
for(const box of document.querySelectorAll("[data-rail]")){
  const rail=$(".rail",box),controls=$(".railnav",box),buttons=[...controls.children];
  const sync=()=>{const max=rail.scrollWidth-rail.clientWidth;controls.hidden=max<4;buttons[0].disabled=rail.scrollLeft<4;buttons[1].disabled=rail.scrollLeft>max-4;};
  controls.addEventListener("click",e=>{const b=e.target.closest("button");if(b)rail.scrollBy({left:b.dataset.dir*rail.clientWidth*.8,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});});
  rail.addEventListener("scroll",sync,{passive:true});addEventListener("resize",sync,{passive:true});sync();
}

/* A part opens together with its pictures, never as an empty frame. A slow file holds it back for under half a second. */
const ready=t=>Promise.race([Promise.all([...t.querySelectorAll("img")].slice(0,4).map(i=>{i.loading="eager";return i.decode().catch(()=>{});})),new Promise(f=>setTimeout(f,400))]);

/* Once the first screen is done, the rest of the pictures are fetched quietly, in page order, before anyone scrolls to them. */
addEventListener("load",()=>{
  const net=navigator.connection;if(net&&(net.saveData||/(^|-)2g$/.test(net.effectiveType||"")))return;
  const queue=[...document.querySelectorAll('img[loading="lazy"],video[data-poster]')].filter(e=>getComputedStyle(e.closest(".heroworks")||e).display!=="none");
  const one=async()=>{for(let e;(e=queue.shift());){
    if(e.tagName==="VIDEO"){const i=new Image();i.src=e.dataset.poster;await i.decode().catch(()=>{});if(!e.poster)e.poster=e.dataset.poster;}
    else{e.loading="eager";if(!e.complete)await Promise.race([e.decode().catch(()=>{}),new Promise(f=>setTimeout(f,4000))]);}
  }};
  setTimeout(()=>{for(let n=0;n<4;n++)one();},300);
});

/* Each part draws in once, when it first comes on screen. */
if("IntersectionObserver"in window&&matchMedia("(prefers-reduced-motion:no-preference)").matches){
  const io=new IntersectionObserver(list=>{for(const e of list)if(e.isIntersecting){const t=e.target;io.unobserve(t);ready(t).then(()=>t.classList.add("in"));}},{rootMargin:"0px 0px -6% 0px"});
  const parts=document.querySelectorAll("main :is(.head,.screens,.service,.rail,.founder)");
  /* Whatever is already on screen (a link straight to a section, say) is shown at once. */
  for(const p of parts){if(p.getBoundingClientRect().top<innerHeight*.9)p.classList.add("in");else io.observe(p);}
  document.documentElement.classList.add("motion");
  addEventListener("beforeprint",()=>parts.forEach(p=>p.classList.add("in")));
}

/* UI/UX lab. The large screen plays a recording of each design, then moves on to the next. Clips in the rows play only while they are on screen. */
const lab=$("[data-lab]");
if(lab&&"IntersectionObserver"in window){
  const screen=$(".screen",lab),film=$("video",screen),now=$("[data-now]",lab),picks=[...lab.querySelectorAll(".picks button")],pause=$("[data-lab-pause]",lab),clips=[...lab.querySelectorAll("video[data-move]")];
  const still=matchMedia("(prefers-reduced-motion:reduce)");
  let at=0,visible=false,paused=still.matches,timer=0;
  const src=()=>`/assets/ui-motion/${picks[at].dataset.id}.mp4`;
  const play=()=>{
    clearTimeout(timer);if(!visible||paused||document.hidden){film.pause();return;}
    if(film.getAttribute("src")!==src())film.src=src();
    film.play().catch(()=>{});
    /* If a clip cannot load, its picture stays for a few seconds and the next one is tried. */
    timer=setTimeout(()=>{if(film.readyState<3)show(at+1);},6000);
  };
  const show=n=>{
    at=(n+picks.length)%picks.length;const id=picks[at].dataset.id;
    film.pause();film.poster=`/assets/ui-motion/${id}.webp`;film.removeAttribute("src");film.load();
    screen.href=`/${id}.html`;now.textContent=picks[at].textContent;
    picks.forEach((b,i)=>b.setAttribute("aria-pressed",String(i===at)));play();
    new Image().src=`/assets/ui-motion/${picks[(at+1)%picks.length].dataset.id}.webp`;
  };
  film.addEventListener("ended",()=>show(at+1));
  picks.forEach((b,i)=>b.addEventListener("click",()=>show(i)));
  const seen=new Set(),run=v=>{seen.has(v)&&!paused&&!document.hidden?v.play().catch(()=>{}):v.pause();};
  const label=()=>{pause.textContent=paused?"Play the movement":"Pause the movement";lab.classList.toggle("paused",paused);clips.forEach(run);play();};
  pause.hidden=still.matches;pause.addEventListener("click",()=>{paused=!paused;label();});
  const io=new IntersectionObserver(l=>{for(const e of l){e.isIntersecting?seen.add(e.target):seen.delete(e.target);run(e.target);}},{threshold:.15});clips.forEach(v=>io.observe(v));
  new IntersectionObserver(([e],o)=>{if(e.isIntersecting){lab.querySelectorAll(".runrow img").forEach(i=>{i.loading="eager";});lab.querySelectorAll("video[data-poster]").forEach(v=>{if(!v.poster)v.poster=v.dataset.poster;});o.disconnect();}},{rootMargin:"900px 0px"}).observe(lab);
  lab.classList.add("away");new IntersectionObserver(([e])=>{lab.classList.toggle("away",!e.isIntersecting);}).observe(lab);
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;play();},{threshold:.3}).observe(screen);
  document.addEventListener("visibilitychange",()=>{clips.forEach(run);play();});
  label();
}

/* Inner pages: the clip in the page header and the design cards play while they are on screen, with a pause button. */
if("IntersectionObserver"in window){
  const still=matchMedia("(prefers-reduced-motion:reduce)").matches,off=new WeakSet();
  const io=new IntersectionObserver(l=>{for(const e of l){const v=e.target;if(e.isIntersecting&&!still&&!off.has(v))v.play().catch(()=>{});else v.pause();}},{threshold:.15});
  for(const v of document.querySelectorAll("[data-ivis] video,main>section:not([data-lab]) video[data-move]"))io.observe(v);
  for(const f of document.querySelectorAll("[data-ivis]")){
    if(still)continue;const v=$("video",f),b=document.createElement("button");b.type="button";
    const draw=()=>{const on=!off.has(v);b.setAttribute("aria-label",on?"Pause the recording":"Play the recording");b.innerHTML=`<svg class="ic" aria-hidden="true"><use href="/assets/icons.svg#${on?"pause":"play"}"/></svg>`;};
    b.addEventListener("click",()=>{if(off.has(v)){off.delete(v);v.play().catch(()=>{});}else{off.add(v);v.pause();}draw();});draw();f.append(b);
  }
}

/* The word band: one small button to hold it still. */
for(const r of document.querySelectorAll("[data-ribbon]")){
  if(matchMedia("(prefers-reduced-motion:reduce)").matches)break;
  const b=document.createElement("button");b.type="button";
  const draw=()=>{const on=!r.classList.contains("held");b.setAttribute("aria-label",on?"Pause the moving words":"Play the moving words");b.innerHTML=`<svg class="ic" aria-hidden="true"><use href="/assets/icons.svg#${on?"pause":"play"}"/></svg>`;};
  b.addEventListener("click",()=>{r.classList.toggle("held");draw();});draw();r.append(b);
}

/* Catalogue: search, category, order, likes and a step at a time. Every card is in the page without this. */
for(const box of document.querySelectorAll("[data-catalogue]")){
  const grid=$(".cat",box),all=[...grid.children],find=$("input[type=search]",box),sort=$("select",box),chips=[...box.querySelectorAll("[data-chip]")],more=$("[data-more]",box),count=$("[data-count]",box),none=$("[data-none]",box),step=+box.dataset.step,noun=box.dataset.noun,KEY="ajaynxt-showcase-saved-v1";
  let chip="all",limit=step,liked=new Set();try{liked=new Set(JSON.parse(localStorage.getItem(KEY)||"[]"));}catch{}
  const name=c=>$(".info :is(h2,h3)",c).textContent,text=new Map(all.map(c=>[c,(c.textContent+" "+c.dataset.c).toLowerCase()]));
  const draw=()=>{
    const words=find.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const hit=all.filter(c=>(chip==="all"||(chip==="liked"?liked.has(c.querySelector("[data-like]")?.dataset.like):c.dataset.c.split(" ").includes(chip)))&&words.every(w=>text.get(c).includes(w)));
    if(sort.value)hit.sort((a,b)=>name(a).localeCompare(name(b))*(sort.value==="az"?1:-1));
    const on=new Set(hit.slice(0,limit));for(const c of all)c.hidden=!on.has(c);
    if(sort.value)grid.append(...hit);else grid.append(...all);
    count.textContent=on.size<hit.length?`Showing ${on.size} of ${hit.length} ${noun}`:`${hit.length} ${hit.length===1?noun.slice(0,-1):noun}`;
    more.hidden=on.size>=hit.length;none.hidden=hit.length>0;return hit;
  };
  const pick=v=>{chip=v;limit=step;for(const b of chips)b.setAttribute("aria-pressed",b.dataset.chip===v);draw();};
  for(const b of chips)b.addEventListener("click",()=>pick(b.dataset.chip));
  find.addEventListener("input",()=>{limit=step;draw();});sort.addEventListener("change",draw);
  more.addEventListener("click",()=>{const from=limit;limit+=step;const next=draw()[from];next&&$(".go a",next).focus({preventScroll:true});});
  $("[data-reset]",box).addEventListener("click",()=>{find.value="";pick("all");find.focus();});
  for(const b of box.querySelectorAll("[data-like]")){
    const paint=()=>b.setAttribute("aria-pressed",liked.has(b.dataset.like));paint();
    b.addEventListener("click",()=>{const i=b.dataset.like;liked.has(i)?liked.delete(i):liked.add(i);paint();try{localStorage.setItem(KEY,JSON.stringify([...liked]));}catch{}});
  }
  const want=new URLSearchParams(location.search).get("design");
  if(want&&document.getElementById("design-"+want)){limit=all.length;draw();document.getElementById("design-"+want).scrollIntoView({block:"center"});}else draw();
}

/* Industries: show the picture for the name nearest the reading line, or the one pointed at. */
const trades=$("[data-trades]");
if(trades&&"IntersectionObserver"in window){
  const rows=[...trades.querySelectorAll("li")],shots=[...trades.querySelectorAll(".tradeshot img")];let on=0;
  const pick=i=>{if(i===on)return;shots.forEach(s=>s.classList.remove("was"));shots[on].classList.replace("on","was");rows[on].classList.remove("on");on=i;shots[i].classList.add("on");rows[i].classList.add("on");};
  rows.forEach((r,i)=>{r.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse")pick(i);});r.addEventListener("focusin",()=>pick(i));});
  const line=matchMedia("(min-width:900px)").matches?"-49% 0px -50%":"-62% 0px -37%";
  const io=new IntersectionObserver(l=>{for(const e of l)if(e.isIntersecting)pick(rows.indexOf(e.target));},{rootMargin:line});rows.forEach(r=>io.observe(r));
  new IntersectionObserver(([e],o)=>{if(e.isIntersecting){shots.forEach(s=>{s.loading="eager";});o.disconnect();}},{rootMargin:"700px 0px"}).observe(trades);
}

/* Enquiry form. It prepares a message in the visitor's own WhatsApp or email app. Nothing is sent from this page, so it never claims that it was. */
const form=$("#leadform");
if(!form)return;
form.noValidate=true;
const status=$("#enquiry-status"),budget=form.elements.budget,custom=$("#custom-budget-field"),val=n=>form.elements[n].value.trim();
const syncBudget=()=>{custom.hidden=budget.value!=="Custom amount";};
budget.addEventListener("change",syncBudget);syncBudget();
const emailOk=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v),phoneOk=v=>/^[+()\d\s.-]+$/.test(v)&&v.replace(/\D/g,"").length>=8&&v.replace(/\D/g,"").length<=15;
const rules={
  name:v=>v?"":"Enter your name.",
  contact:v=>!v?"Enter an email address or phone number.":emailOk(v)||phoneOk(v)?"":"Check this. Use an email like name@company.com or a phone number with area or country code.",
  service:v=>v?"":"Choose a service, or pick “Not sure yet”.",
  custom_budget:v=>budget.value==="Custom amount"&&!v?"Enter your budget, or choose a range.":"",
  message:v=>v?"":"Tell me what you need. One or two lines is enough."
};
function check(name){
  const el=form.elements[name],text=rules[name](el.value.trim()),box=$("#"+el.id+"-error");
  box.textContent=text;text?el.setAttribute("aria-invalid","true"):el.removeAttribute("aria-invalid");return !text;
}
for(const name in rules){const el=form.elements[name];el.addEventListener("blur",()=>{if(el.value.trim()||el.hasAttribute("aria-invalid"))check(name);});el.addEventListener("input",()=>{if(el.hasAttribute("aria-invalid"))check(name);});}
function message(){
  const amount=budget.value==="Custom amount"?val("custom_budget"):budget.value;
  const lines=[["Name",val("name")],["Business",val("business")],["Contact",val("contact")],["Service",val("service")],["Budget",amount],["Requirements",val("message")]];
  return "Hi, I want to discuss a project for my business.\n\n"+lines.filter(([,v])=>v).map(l=>l.join(": ")).join("\n");
}
form.addEventListener("submit",e=>{
  e.preventDefault();status.textContent="";
  const bad=Object.keys(rules).filter(n=>!check(n));
  if(bad.length){form.elements[bad[0]].focus();return;}
  if(form.elements.website.value)return;/* filled only by bots */
  const byEmail=e.submitter?.value==="email",text=message();
  window.trackAJAYNXT?.("enquiry_handoff",{contact_method:byEmail?"email":"whatsapp"});
  window.ajaynxtPinterestLead?.(byEmail?"Email enquiry handoff":"WhatsApp enquiry handoff");
  if(byEmail){
    status.textContent="Your email app should open with the enquiry filled in. It reaches me only after you press send there. If nothing opened, write to hello@ajaynxt.com.";
    location.href="mailto:hello@ajaynxt.com?subject="+encodeURIComponent("New AJAYNXT project enquiry")+"&body="+encodeURIComponent(text);
  }else{
    const url="https://wa.me/919929562585?text="+encodeURIComponent(text);
    status.textContent="WhatsApp should open with your enquiry filled in. It reaches me only after you press send there. If nothing opened, message +91 99295 62585.";
    const w=window.open(url,"_blank");if(w)w.opener=null;else location.href=url;
  }
});
})();
