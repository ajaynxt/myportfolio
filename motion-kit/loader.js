(()=>{if(window.__AJAYNXT_MOTION_LOADER__)return;window.__AJAYNXT_MOTION_LOADER__=1;
const load=()=>{if(window.__AJAYNXT_MOTION_RUNTIME__)return;window.__AJAYNXT_MOTION_RUNTIME__=1;
const css=document.createElement('link');css.rel='stylesheet';css.href='/motion-kit/runtime.css';document.head.appendChild(css);
import('/motion-kit/runtime.js').catch(()=>{window.__AJAYNXT_MOTION_RUNTIME__=0;});};
const target=document.querySelector('main');if(!target)return;
if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){io.disconnect();load();}},{rootMargin:'500px 0px'});io.observe(target);}else{load();}
})();