(()=>{"use strict";
if(window.__AJAYNXT_LIVE_PREVIEWS__)return;window.__AJAYNXT_LIVE_PREVIEWS__=1;
const reduced=matchMedia("(prefers-reduced-motion: reduce)");
const coarse=matchMedia("(pointer:coarse), (max-width:760px)");
const slow=()=>!!navigator.connection?.saveData||["slow-2g","2g"].includes(navigator.connection?.effectiveType);
const states=new Map();
function eligible(el){return el.matches("[data-frame]")&&!el.closest("#demo-slider,#nx-ws-grid")&&!el.dataset.nxLivePreviewOff}
function fit(el,frame){const r=el.getBoundingClientRect();if(!r.width||!r.height)return;const w=Number(el.dataset.previewWidth)||1200,h=Number(el.dataset.previewHeight)||760;el.style.setProperty("--nx-live-scale",Math.min(r.width/w,r.height/h));frame.style.width=w+"px";frame.style.height=h+"px"}
function start(el){if(states.has(el)||reduced.matches||slow()||document.hidden)return;const src=el.dataset.frame;if(!src)return;const frame=document.createElement("iframe");frame.className="nx-global-live-frame";frame.title=(el.dataset.demo||"AJAYNXT UI")+" live preview";frame.tabIndex=-1;frame.setAttribute("aria-hidden","true");frame.setAttribute("allow","autoplay");frame.loading="eager";frame.referrerPolicy="same-origin";fit(el,frame);frame.src=src;el.append(frame);states.set(el,frame);el.classList.add("nx-live-opening");frame.addEventListener("load",()=>{if(states.get(el)!==frame)return;el.classList.add("nx-live-ready");el.classList.remove("nx-live-opening")},{once:true})}
function stop(el){const frame=states.get(el);if(!frame)return;states.delete(el);frame.remove();el.classList.remove("nx-live-ready","nx-live-opening")}
function scan(root=document){root.querySelectorAll?.("[data-frame]").forEach(el=>{if(!eligible(el)||el.dataset.nxLiveBound)return;el.dataset.nxLiveBound="1";observer.observe(el)})}
const max=()=>coarse.matches?1:3;
const visible=new Set();
function sync(){if(reduced.matches||slow()||document.hidden){[...states.keys()].forEach(stop);return}
const ordered=[...visible].filter(el=>el.isConnected).sort((a,b)=>a.getBoundingClientRect().top-b.getBoundingClientRect().top);
const keep=new Set(ordered.slice(0,max()));
for(const el of [...states.keys()])if(!keep.has(el))stop(el);
for(const el of keep)start(el)
}
const observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting&&e.intersectionRatio>.08)visible.add(e.target);else{visible.delete(e.target);stop(e.target)}}sync()},{rootMargin:"180px 0px",threshold:[0,.08,.35]});
const style=document.createElement("style");style.textContent='.nx-global-live-frame{position:absolute;left:50%;top:50%;max-width:none;border:0;pointer-events:none;transform:translate(-50%,-50%) scale(var(--nx-live-scale,.2));transform-origin:center;background:#fff;opacity:0;transition:opacity .28s ease}.nx-live-ready>.nx-global-live-frame{opacity:1}.nx-live-ready>.nx-industry-poster,.nx-live-ready>.nx-preview-poster{opacity:0!important}@media(prefers-reduced-motion:reduce){.nx-global-live-frame{display:none!important}}';document.head.append(style);
scan();new MutationObserver(m=>m.forEach(x=>x.addedNodes.forEach(n=>{if(n.nodeType===1){if(eligible(n))scan(n.parentElement||document);else scan(n)}}))).observe(document.documentElement,{subtree:true,childList:true});
addEventListener("resize",()=>{for(const [el,frame] of states)fit(el,frame)},{passive:true});document.addEventListener("visibilitychange",sync);reduced.addEventListener?.("change",sync);navigator.connection?.addEventListener?.("change",sync);
})();