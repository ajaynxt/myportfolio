const palettes=[
['#4f7cff','#8b7cff','rgba(79,124,255,.18)'],
['#ff5e3a','#ff9d5a','rgba(255,94,58,.16)'],
['#c8ff56','#8cd94b','rgba(200,255,86,.14)'],
['#6be7ff','#4f7cff','rgba(107,231,255,.15)'],
['#f29cff','#8b7cff','rgba(242,156,255,.14)'],
['#ffc857','#ff7a45','rgba(255,200,87,.14)']
];
const sections=[...document.querySelectorAll('main>section')];
sections.forEach((s,i)=>{s.style.position=s.style.position||'relative';s.dataset.motionIndex=i;const wash=document.createElement('div');wash.className='motion-theme-wash';s.prepend(wash);});
const apply=(el)=>{const i=Number(el.dataset.motionIndex||0)%palettes.length;const [a,b,g]=palettes[i];document.documentElement.style.setProperty('--motion-accent',a);document.documentElement.style.setProperty('--motion-accent-2',b);document.documentElement.style.setProperty('--motion-glow',g);document.documentElement.style.setProperty('--hot',a);document.documentElement.style.setProperty('--violet',b);};
const activeObserver=new IntersectionObserver(entries=>entries.forEach(e=>{e.target.classList.toggle('motion-paused',!e.isIntersecting);if(e.isIntersecting&&e.intersectionRatio>.28){sections.forEach(s=>s.dataset.motionActive='false');e.target.dataset.motionActive='true';apply(e.target);}}),{threshold:[0,.28,.6],rootMargin:'120px 0px'});
sections.forEach(s=>activeObserver.observe(s));
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduced){let current=0,last=0;const tick=t=>{if(t-last>6200&&sections.length){last=t;current=(current+1)%palettes.length;const [a,b,g]=palettes[current];document.documentElement.style.setProperty('--motion-accent',a);document.documentElement.style.setProperty('--motion-accent-2',b);document.documentElement.style.setProperty('--motion-glow',g);}requestAnimationFrame(tick)};requestAnimationFrame(tick);}
document.addEventListener('visibilitychange',()=>{if(document.hidden)sections.forEach(s=>s.classList.add('motion-paused'));});
