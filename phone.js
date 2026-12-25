/* Homepage phone scene: scroll turns the phone from its back to its front, moves through four websites, then brings six kinds of work out of the screen. No library. */
(()=>{"use strict";
const scene=document.querySelector(".pscene");
if(!scene||!matchMedia("(prefers-reduced-motion:no-preference)").matches||!("IntersectionObserver"in window)||!CSS.supports("transform-style","preserve-3d"))return;
const phone=scene.querySelector(".phone"),shine=scene.querySelector(".shine"),jobs=[...scene.querySelectorAll(".job")],home=scene.querySelector(".home"),rail=scene.querySelector(".steps5"),sites=[...scene.querySelectorAll(".site")],dots=[...scene.querySelectorAll(".steps5 i")];
const words=[scene.querySelector(".words>div"),...scene.querySelectorAll(".lines li")];
const glow=["#7a1a2c","#a3121d","#8a6a34","#40609c","#8c2f3a","#8f1d33","#a3622a"];
const small=matchMedia("(max-width:899px)");
scene.classList.add("play");

/* Where the phone stands at each point of the scroll: [progress, turn, lean, size, sideways]. */
const keys=[[0,196,10,.84,0],[.04,186,8,.86,0],[.16,-22,4,.95,0],[.27,-16,3,.95,0],[.33,20,3,.95,0],[.42,16,3,.95,0],[.48,-20,3,.95,0],[.56,-15,3,.95,0],[.63,0,0,.8,0],[1,0,1,.8,0]];
const ease=t=>t*t*(3-2*t),mix=(a,b,t)=>a+(b-a)*t;
const at=p=>{let i=1;while(i<keys.length-1&&keys[i][0]<p)i++;const a=keys[i-1],b=keys[i],t=ease(Math.max(0,Math.min(1,(p-a[0])/(b[0]-a[0]))));return a.map((v,n)=>mix(v,b[n],t));};
/* Resting place of each card: sideways, up or down, towards you, turn. */
const wide=[[-19,-18,4,24],[-21,1,8,26],[-18,20.5,5,22],[18,-18,4,-24],[19,2,8,-26],[17.5,20,5,-22]],narrow=[[-13.5,-21,2,14],[-14.5,-1,5,16],[-13.5,18,3,14],[13.5,-21,2,-14],[14.5,-1,5,-16],[13.5,18,3,-14]];

let goal=0,now=-1,raf=0,last=0,step=-1,site=-1,live=false;
const read=()=>{const b=scene.getBoundingClientRect(),h=b.height-innerHeight;goal=Math.max(0,Math.min(1,-b.top/h));};
const set=(list,n)=>list.forEach((e,i)=>{e.classList.toggle("now",i===n);e.classList.toggle(e.matches(".site")?"gone":"was",i<n);});
const draw=t=>{raf=0;read();const dt=last&&t?Math.min(120,t-last):16;last=t||0;now=now<0?goal:mix(now,goal,1-Math.exp(-dt/95));if(Math.abs(goal-now)<.0004)now=goal;
  const [,yaw,lean,size]=at(now);
  phone.style.transform=`rotateX(${lean.toFixed(2)}deg) rotateY(${yaw.toFixed(2)}deg) scale(${size.toFixed(3)})`;
  shine.style.setProperty("--s",(yaw*-1.1).toFixed(1)+"%");
  /* On a phone the cards step aside at the end, so the enquiries can be read. */
  const out=(small.matches?.62:.05)*ease(Math.max(0,Math.min(1,(now-.88)/.07)));
  const rest=small.matches?narrow:wide;
  jobs.forEach((c,i)=>{const [x0,y,z,r]=rest[i],x=x0*(1+out),o=ease(Math.max(0,Math.min(1,(now-.645-i*.033)/.06)));c.style.opacity=Math.min(1,o*2.5).toFixed(2);c.style.transform=`translate3d(${(x*o).toFixed(2)}em,${(y*o).toFixed(2)}em,${(z*o).toFixed(2)}em) rotateY(${(r*o+(1-o)*(x<0?70:-70)).toFixed(1)}deg) scale(${mix(.25,1,o).toFixed(3)})`;});
  const n=now<.13?0:now<.27?1:now<.385?2:now<.5?3:now<.61?4:now<.89?5:6;
  if(n!==step){step=n;set(words,n);dots.forEach((d,i)=>d.classList.toggle("now",i===n));scene.style.setProperty("--glow",glow[n]);home.classList.toggle("ring",n>5);rail.classList.toggle("off",n>4);}
  const v=Math.max(0,Math.min(4,n-1));if(v!==site){site=v;set(sites,v);}
  if(live&&now!==goal)raf=requestAnimationFrame(draw);else last=0;};
/* The phone and its cards are sized to the space left beside or under the words. */
const rig=scene.querySelector(".rig");
const fit=()=>{rig.style.setProperty("--u",Math.min(rig.clientHeight/60,rig.clientWidth/(small.matches?42.5:57),13.4).toFixed(2)+"px");ask();};
const ask=()=>{if(live&&!raf)raf=requestAnimationFrame(draw);};
new IntersectionObserver(([e])=>{live=e.isIntersecting;if(live){scene.querySelectorAll("img").forEach(i=>{i.loading="eager";});ask();}},{rootMargin:"60% 0px"}).observe(scene);
addEventListener("scroll",ask,{passive:true});addEventListener("resize",fit,{passive:true});draw();fit();document.fonts.ready.then(fit);
})();
