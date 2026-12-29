/* These parts of the homepage now live on their own page, so old links to them still arrive. */
if(["#people","#industries","#month","#places","#resources"].includes(location.hash)&&!document.querySelector(location.hash))location.replace("/explore/"+location.hash);
/* Homepage phones. The 3D file is fetched only when a phone scene is close, and each scene draws only while it is on screen.
   Without WebGL, with reduced motion or with data saving on, the still picture and all the text stay in place. */
(()=>{"use strict";
const scenes=[...document.querySelectorAll("[data-scene]")];
if(!scenes.length||!("IntersectionObserver"in window)||matchMedia("(prefers-reduced-motion:reduce)").matches||navigator.connection?.saveData)return;
try{if(!document.createElement("canvas").getContext("webgl2"))return;}catch{return;}
for(const s of scenes)s.classList.add("live");
const io=new IntersectionObserver(l=>{for(const e of l)if(e.isIntersecting){const s=e.target;io.unobserve(s);
  import("/home-phones.js?v=3").then(m=>m[s.dataset.scene](s)).then(()=>s.classList.add("ready")).catch(()=>s.classList.remove("live"));}},{rootMargin:"120% 0px"});
/* Start on the first scroll or touch, or once the first screen has been quiet for a while. */
let begun=false;const begin=()=>{if(!begun){begun=true;scenes.forEach(s=>io.observe(s));}};
addEventListener("load",()=>{for(const t of["scroll","touchstart","keydown"])addEventListener(t,begin,{passive:true,once:true});if(scrollY>0)begin();setTimeout(begin,2500);});
})();
/* Four pillars. They rise once, then each one plays its little scene in turn. Without scripts or with less motion, all four show finished. */
(()=>{
  const box=document.querySelector("[data-pillars]");
  if(!box||!("IntersectionObserver"in window)||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
  const all=[...box.querySelectorAll("li")],hold=box.querySelector(".hold"),fine=matchMedia("(hover:hover)").matches;
  let at=-1,held=false;
  const show=n=>{at=n%all.length;all.forEach((l,i)=>{l.classList.toggle("on",i===at);if(i<=at)l.classList.remove("next");});};
  const off=v=>box.classList.toggle("off",v||document.hidden);
  let near=false;
  all.forEach((l,i)=>{
    l.classList.add("next");
    l.querySelector(".tide").addEventListener("animationend",()=>{if(i===at)show(at+1);});
    if(fine)l.addEventListener("pointerenter",()=>{if(at>=0&&!held&&i!==at&&!box.querySelector(".next"))show(i);});
  });
  box.classList.add("wait");hold.hidden=false;
  hold.addEventListener("click",()=>{held=!held;box.classList.toggle("held",held);hold.textContent=held?"Play the movement":"Pause the movement";});
  const io=new IntersectionObserver(l=>{for(const e of l)near=e.isIntersecting;off(!near);
    if(near&&at<0){box.classList.remove("wait");box.classList.add("go");show(0);}},{threshold:.12});
  io.observe(box);
  document.addEventListener("visibilitychange",()=>off(!near));
})();
/* Lay out the whole page once the first screen is done, or at once when someone moves. */
(()=>{const root=document.documentElement,full=()=>root.classList.remove("lite");
if(!root.classList.contains("lite"))return;
for(const t of["scroll","pointerdown","keydown"])addEventListener(t,full,{passive:true,once:true,capture:true});
addEventListener("load",()=>setTimeout(()=>(window.requestIdleCallback||setTimeout)(full,{timeout:1500}),500));
})();
