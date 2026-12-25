/* Homepage phones. The 3D file is fetched only when a phone scene is close, and each scene draws only while it is on screen.
   Without WebGL, with reduced motion or with data saving on, the still picture and all the text stay in place. */
(()=>{"use strict";
const scenes=[...document.querySelectorAll("[data-scene]")];
if(!scenes.length||!("IntersectionObserver"in window)||matchMedia("(prefers-reduced-motion:reduce)").matches||navigator.connection?.saveData)return;
try{if(!document.createElement("canvas").getContext("webgl2"))return;}catch{return;}
for(const s of scenes)s.classList.add("live");
const io=new IntersectionObserver(l=>{for(const e of l)if(e.isIntersecting){const s=e.target;io.unobserve(s);
  import("/home-phones.js?v=1").then(m=>m[s.dataset.scene](s)).then(()=>s.classList.add("ready")).catch(()=>s.classList.remove("live"));}},{rootMargin:"120% 0px"});
addEventListener("load",()=>setTimeout(()=>scenes.forEach(s=>io.observe(s)),200));
})();
