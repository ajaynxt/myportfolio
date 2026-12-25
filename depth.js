/* Homepage depth: client screens turn as the page scrolls, and the hero, screens and cards follow the pointer. No library. */
(()=>{"use strict";
if(!matchMedia("(prefers-reduced-motion:no-preference)").matches||!("IntersectionObserver"in window))return;
const root=document.documentElement,clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
root.classList.add("depth");

/* Scroll: --p runs from 1 (just entering) to 0 (in the middle of the screen). Only screens in view are measured. */
const seen=new Set();let asked=false;
const turn=()=>{asked=false;const h=innerHeight,now=[...seen].map(el=>[el,el.parentElement.getBoundingClientRect()]);
  for(const [el,b] of now)el.style.setProperty("--p",clamp((b.top+b.height/2-h*.5)/(h*.6),0,1).toFixed(3));};
const ask=()=>{if(!asked){asked=true;requestAnimationFrame(turn);}};
const io=new IntersectionObserver(l=>{for(const e of l)e.isIntersecting?seen.add(e.target):seen.delete(e.target);ask();},{rootMargin:"15%"});
document.querySelectorAll(".work .screens").forEach(s=>io.observe(s));
addEventListener("scroll",ask,{passive:true});addEventListener("resize",ask,{passive:true});

/* Pointer: a mouse only. Touch keeps the scroll movement. */
if(!matchMedia("(hover:hover) and (pointer:fine)").matches)return;
document.querySelectorAll(".design,.plan.pick").forEach(c=>c.classList.add("leans"));
const follow=(el,x,y,over)=>{let raf=0,cx=0,cy=0;
  const paint=()=>{raf=0;const b=(over||el).getBoundingClientRect();el.style.setProperty(x,clamp((cx-b.left)/b.width*2-1,-1,1).toFixed(3));el.style.setProperty(y,clamp((cy-b.top)/b.height*2-1,-1,1).toFixed(3));};
  const zone=over||el;
  zone.addEventListener("pointermove",e=>{if(e.pointerType!=="mouse")return;cx=e.clientX;cy=e.clientY;el.classList.add("near");if(!raf)raf=requestAnimationFrame(paint);},{passive:true});
  zone.addEventListener("pointerleave",()=>{cancelAnimationFrame(raf);raf=0;el.classList.remove("near");el.style.setProperty(x,0);el.style.setProperty(y,0);});};
const hero=document.querySelector(".hero");if(hero)follow(hero,"--px","--py");
document.querySelectorAll(".work .project").forEach(p=>{const s=p.querySelector(".screens");if(s)follow(s,"--rx","--ry",p);});
document.querySelectorAll(".leans").forEach(c=>follow(c,"--rx","--ry"));
})();
