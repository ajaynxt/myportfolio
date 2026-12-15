/* Showcase workspace — local gallery first, optional public Firebase library. */
(()=>{"use strict";const $=id=>document.getElementById(id),grid=$("nx-ws-grid"),side=$("nx-ws-cats"),search=$("nx-ws-search"),sort=$("nx-ws-sort"),industry=$("nx-ws-industry"),dialog=$("nx-ws-preview");if(!grid||!side||!search||!dialog)return;
const reduce=matchMedia("(prefers-reduced-motion: reduce)"),key="ajaynxt-showcase-saved-v1";let saved=new Set();try{saved=new Set(JSON.parse(localStorage.getItem(key)||"[]"))}catch{}let category="all",filtered=[],current=null,lastTrigger=null,entries=[...grid.querySelectorAll(".nx-ws-card")];const esc=s=>String(s||"");
function make(tag,cls,txt){const el=document.createElement(tag);if(cls)el.className=cls;if(txt!=null)el.textContent=txt;return el}
function safeUrl(raw){if(!raw)return "";try{const u=new URL(raw,location.origin);if(u.protocol==="https:"||u.origin===location.origin)return u.href}catch{}return ""}
function request(title){return "https://wa.me/919929562585?text="+encodeURIComponent('Hi AJAYNXT, I like the "'+title+'" design. Please share details for a similar project.')}
function link(txt,url,cls){const a=make("a",cls,txt);a.href=url;return a}
function data(card){return {id:card.dataset.id,title:card.dataset.title,category:card.dataset.category,industry:card.dataset.industry,desc:card.dataset.desc,href:card.dataset.href||"",img:card.dataset.img||"",art:card.dataset.art||card.dataset.title,kind:card.dataset.kind||"Design concept"}}
function matches(card){let d=data(card),term=search.value.trim().toLowerCase();return (category==="all"||category==="saved"&&saved.has(d.id)||category===d.category)&&(!industry.value||industry.value===d.industry)&&(!term||[d.title,d.desc,d.category,d.industry,d.kind].join(" ").toLowerCase().includes(term))}
function paintLike(button,yes,title,preview=false){const heart=make("span","nx-like-heart",yes?"♥":"♡");heart.setAttribute("aria-hidden","true");const count=make("span","nx-like-count",String(Number(yes)));const label=preview?make("span","nx-like-label",yes?"Liked":"Like design"):null;button.replaceChildren(heart,...(label?[label]:[]),count);button.setAttribute("aria-pressed",String(yes));button.setAttribute("aria-label",(yes?"Remove like from ":"Like ")+title+". "+Number(yes)+" likes on this device");button.title="Likes on this device: "+Number(yes)}
function syncSaved(){entries.forEach(c=>{const b=c.querySelector(".nx-ws-save");if(b)paintLike(b,saved.has(c.dataset.id),c.dataset.title)});if(current)paintLike($("nx-ws-preview-save"),saved.has(current.dataset.id),current.dataset.title,true)}
window.addEventListener("storage",e=>{if(e.key!==key)return;try{saved=new Set(JSON.parse(e.newValue||"[]"))}catch{return}if(category==="saved")render(false);else{syncSaved();counts()}});
function toggle(card){const id=card.dataset.id;if(saved.has(id))saved.delete(id);else saved.add(id);try{localStorage.setItem(key,JSON.stringify([...saved]))}catch{}syncSaved();if(category==="saved"){render(false);if(current){const i=filtered.indexOf(current);$("nx-ws-preview-prev").disabled=i<=0;$("nx-ws-preview-next").disabled=i<0||i>=filtered.length-1}}else counts()}
function counts(){side.querySelectorAll("[data-category]").forEach(b=>{const k=b.dataset.category,n=k==="all"?entries.length:k==="saved"?entries.filter(c=>saved.has(c.dataset.id)).length:entries.filter(c=>c.dataset.category===k).length;const t=b.querySelector(".nx-ws-total");if(t)t.textContent=n==null?"":String(n);b.setAttribute("aria-pressed",String(category===k))})}
function refreshIndustries(){const old=industry.value,values=[...new Set(entries.map(c=>c.dataset.industry).filter(Boolean))].sort((a,b)=>a.localeCompare(b));industry.replaceChildren(new Option("All industries",""),...values.map(v=>new Option(v,v)));if(values.includes(old))industry.value=old}
const pageSize=12;
let pageIndex=0, lastQuery="";
for(const prefix of ["nx-ws-","nx-ws-bottom-"]){
  for(const [button,delta] of [["prev",-1],["next",1]]){
    $(prefix+button).addEventListener("click",()=>{
      pageIndex+=delta;render(false);
      grid.querySelector(".nx-ws-card:not([hidden]) .nx-ws-cover")?.focus();
    });
  }
}
function render(animate=true){
const gallery=category==="motion-gallery";
$("nx-ws-browser").hidden=false;
$("nx-ws-motion").hidden=!gallery;
const feature=$("interactive-3d");if(feature)feature.hidden=!gallery;
counts();
filtered=entries.filter(matches);
if(sort.value==="az")filtered.sort((a,b)=>a.dataset.title.localeCompare(b.dataset.title));
if(sort.value==="za")filtered.sort((a,b)=>b.dataset.title.localeCompare(a.dataset.title));
const groups=[
  ["client","Client projects"],["website","Website concepts"],["dashboard","Dashboards"],
  ["motion","Motion & 3D"],["motion-gallery","3D galleries"],["typography","Text animations"],
  ["effects","Backgrounds & effects"],["components","UI components"],["social","Social projects"]
];
const titles=new Map(groups), order=new Map(groups.map(([key],i)=>[key,i]));
if(category==="all"&&sort.value==="featured") filtered.sort((a,b)=>{const featured="ajay-retro-portfolio";if(a.dataset.id===featured)return -1;if(b.dataset.id===featured)return 1;return (order.get(a.dataset.category)??groups.length)-(order.get(b.dataset.category)??groups.length)});
const queryKey=JSON.stringify([category,search.value,sort.value,industry.value]);
if(queryKey!==lastQuery) pageIndex=0;
lastQuery=queryKey;
const pages=Math.ceil(filtered.length/pageSize);
pageIndex=Math.max(0,Math.min(pageIndex,pages-1));
const shown=filtered.slice(pageIndex*pageSize,(pageIndex+1)*pageSize);
const visibleSet=new Set(shown);
entries.forEach(card=>{card.hidden=!visibleSet.has(card)});
grid.querySelectorAll(".nx-ws-group-title").forEach(el=>el.remove());
let lastHeading="";
for(const card of shown){
  const title=titles.get(card.dataset.category)||"Other designs";
  if(category==="all"&&title!==lastHeading){lastHeading=title}
  grid.append(card);
}
$("nx-ws-count").textContent=filtered.length+" designs";
for(const prefix of ["nx-ws-","nx-ws-bottom-"]){
  $(prefix+"paging").hidden=pages<2;
  $(prefix+"prev").disabled=pageIndex===0;
  $(prefix+"next").disabled=pageIndex+1>=pages;
  $(prefix+"page").textContent=pages?"Page "+(pageIndex+1)+" of "+pages:"";
}
$("nx-ws-empty").hidden=filtered.length!==0;
const empty=$("nx-ws-empty");empty.querySelector("h2").textContent="No matching designs";empty.querySelector("p").textContent="Try a different search or category.";
$("nx-ws-browse-tip").textContent=filtered.length?(category==="all"?"Choose a category or browse the collection by page.":"Explore designs in this category."):"Try another category or search.";
syncSaved()
}
function select(k){category=k;search.value="";industry.value="";render()}
side.addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(b)select(b.dataset.category)});search.addEventListener("input",()=>{render(false)});industry.addEventListener("change",()=>{render()});sort.addEventListener("change",()=>{render()});$("nx-ws-reset").onclick=()=>select("all");
function preview(card,trigger){if(!card)return;current=card;if(trigger)lastTrigger=trigger;const d=data(card),visual=$("nx-ws-preview-visual");$("nx-ws-preview-title").textContent=d.title;$("nx-ws-preview-kind").textContent=d.kind+" · "+d.industry;$("nx-ws-preview-desc").textContent=d.desc;visual.classList.remove("nx-social-player");visual.replaceChildren();if(card.dataset.socialEmbed){socialPlayer(card,visual)}else if(d.img){const i=make("img");i.src=d.img;i.alt=d.title+" preview";i.decoding="async";visual.append(i)}else{const a=make("div","nx-ws-art");a.append(make("strong","",d.art),make("small","","Interactive demo · graphic cover"));visual.append(a)}const live=$("nx-ws-preview-open");live.hidden=!d.href;live.href=d.href||"#";live.textContent=card.dataset.socialPlatform?(card.classList.contains("nx-social-post")?"View on ":"Watch on ")+card.dataset.socialPlatform+" ↗":d.kind==="Client project"?"Visit client website ↗":"Open full experience ↗";const ask=$("nx-ws-preview-request");ask.href=request(d.title);const i=filtered.indexOf(card);$("nx-ws-preview-prev").disabled=i<=0;$("nx-ws-preview-next").disabled=i<0||i>=filtered.length-1;syncSaved();if(!dialog.open){if(typeof dialog.showModal==="function")dialog.showModal();else{if(d.href)location.href=d.href;else window.open(request(d.title),"_blank","noopener");return}}window.trackAJAYNXT?.("showcase_design_view",{design_id:d.id,design_category:d.category,industry:d.industry})}
grid.addEventListener("click",e=>{const card=e.target.closest(".nx-ws-card");if(!card)return;const save=e.target.closest(".nx-ws-save");if(save){e.preventDefault();toggle(card);return}const cover=e.target.closest(".nx-ws-cover");if(!cover||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();preview(card,cover)});
$("nx-ws-preview-close").onclick=()=>dialog.close();$("nx-ws-preview-save").onclick=()=>current&&toggle(current);$("nx-ws-preview-prev").onclick=()=>preview(filtered[filtered.indexOf(current)-1]);$("nx-ws-preview-next").onclick=()=>preview(filtered[filtered.indexOf(current)+1]);dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});dialog.addEventListener("close",()=>{$("nx-ws-preview-visual").querySelector(".nx-social-iframe")?.remove();current=null;if(lastTrigger?.isConnected&&!lastTrigger.closest("[hidden]"))lastTrigger.focus();else search.focus()});document.addEventListener("keydown",e=>{if(dialog.open)return;if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();if(category==="motion-gallery")select("all");search.focus()}});
function makePublic(doc){const item=doc.data(),title=esc(item.title).trim();if(!title)return null;const id="public-"+doc.id,cat=item.category==="Dashboards"?"dashboard":item.category==="Social"?"social":"website",kind=item.category==="Social"?"Social creative":item.category==="Dashboards"?"Dashboard concept":"Website concept",img=safeUrl(item.imageUrl||"");const card=make("article","nx-ws-card");Object.assign(card.dataset,{id,title,category:cat,industry:esc(item.industry||"General"),desc:esc(item.summary||"A published visual concept from the AJAYNXT library."),href:"",img,art:title,kind});const cover=link("",request(title),"nx-ws-cover");cover.setAttribute("aria-label","Preview "+title);if(img){const im=make("img");im.src=img;im.alt=title+" design preview";im.loading="lazy";im.decoding="async";cover.append(im)}else{const a=make("div","nx-ws-art");a.append(make("strong","",title),make("small","","Published concept"));cover.append(a)}cover.append(make("span","nx-ws-kind",kind));const save=make("button","nx-ws-save","♡");save.type="button";save.setAttribute("aria-pressed","false");const body=make("div","nx-ws-card-body");body.append(make("p","",card.dataset.industry),make("h2","",title));const foot=make("div","nx-ws-card-foot");foot.append(link("Request design ↗",request(title),"nx-ws-open"));body.append(foot);card.append(cover,save,body);return card}
refreshIndustries();const requested=new URLSearchParams(location.search).get("design");if(requested){const target=entries.find(c=>c.dataset.id===requested);if(target)search.value=target.dataset.title}render(false);
/* Rotate twelve-design pages without interrupting browsing or reduced motion. */
const autoButton=make("button","nx-ws-reset","Pause auto-scroll");
autoButton.type="button";autoButton.setAttribute("aria-pressed","false");
$("nx-ws-browse-tip").after(autoButton);
let autoPaused=false,autoVisible=false,autoHold=0;
autoButton.onclick=()=>{autoPaused=!autoPaused;autoButton.textContent=autoPaused?"Resume auto-scroll":"Pause auto-scroll";autoButton.setAttribute("aria-pressed",String(autoPaused))};
const browser=$("nx-ws-browser");
if("IntersectionObserver" in window)new IntersectionObserver(([e])=>{autoVisible=e.isIntersecting},{threshold:.1}).observe(grid);else autoVisible=true;
for(const event of ["pointerdown","keydown","wheel","touchstart"])browser.addEventListener(event,()=>{autoHold=Date.now()+15000},{passive:true});
setInterval(()=>{
 const pages=Math.ceil(filtered.length/pageSize);
 if(autoPaused||!autoVisible||reduce.matches||document.hidden||dialog.open||browser.matches(":hover")||browser.contains(document.activeElement)||Date.now()<autoHold||pages<2)return;
 pageIndex=(pageIndex+1)%pages;render(false);
 if(grid.animate)grid.animate([{transform:"translateX(14px)",opacity:.65},{transform:"translateX(0)",opacity:1}],{duration:350,easing:"ease-out"});
},6500);


/* Public social videos: approved platforms only; embeds are loaded after visitor clicks. */
function socialSource(raw){
  try{
    const u=new URL(String(raw||"").trim());if(u.protocol!=="https:"||u.username||u.password||u.port)return null;
    const host=u.hostname.toLowerCase().replace(/^www\./,""),parts=u.pathname.split("/").filter(Boolean);
    let id="";
    if(host==="youtu.be")id=parts[0]||"";
    else if(["youtube.com","m.youtube.com","youtube-nocookie.com"].includes(host))id=parts[0]==="watch"?u.searchParams.get("v")||"":["shorts","embed","live"].includes(parts[0])?parts[1]||"":"";
    if(/^[A-Za-z0-9_-]{11}$/.test(id))return {platform:"YouTube",url:"https://www.youtube.com/watch?v="+id,embed:"https://www.youtube-nocookie.com/embed/"+id+"?autoplay=1&playsinline=1&rel=0",thumb:"https://i.ytimg.com/vi/"+id+"/hqdefault.jpg"};
    if(host==="instagram.com"&&["reel","reels","p","tv"].includes(parts[0])&&/^[A-Za-z0-9_-]{3,80}$/.test(parts[1]||"")){
      const kind=parts[0]==="reels"?"reel":parts[0],url="https://www.instagram.com/"+kind+"/"+parts[1]+"/";
      return {platform:"Instagram",url,embed:url+"embed/",thumb:""};
    }
    if(["facebook.com","m.facebook.com","web.facebook.com","fb.watch"].includes(host)&&parts.length){
      const url=u.href;return {platform:"Facebook",url,embed:"https://www.facebook.com/plugins/video.php?href="+encodeURIComponent(url)+"&show_text=false&autoplay=true&width=560",thumb:""};
    }
    return null;
  }catch{return null}
}
function makeSocial(item,index){
  const src=socialSource(item.url);if(!src)return null;const title=esc(item.title||src.platform+" video").trim().slice(0,100);
  const isPost=item.type==="post"||(src.platform==="Instagram"&&new URL(src.url).pathname.startsWith("/p/"));const card=make("article","nx-ws-card nx-social-card"+(isPost?" nx-social-post":"")),id="social-"+src.platform.toLowerCase()+"-"+new URL(src.url).pathname.split("/").filter(Boolean).pop();
  const img=safeUrl(item.thumbnail||src.thumb||"");
  Object.assign(card.dataset,{id,title,category:"social",industry:src.platform,desc:esc(item.description||"Watch this social creative by AJAYNXT."),href:src.url,img,art:title,kind:src.platform+(isPost?" post":" video"),socialEmbed:isPost?"":src.embed,socialPlatform:src.platform});
  const cover=link("",src.url,"nx-ws-cover nx-social-cover");cover.setAttribute("aria-label",(isPost?"View ":"Play ")+title);
  if(img){const im=make("img");im.src=img;im.alt=title+" thumbnail";im.loading="lazy";im.decoding="async";im.addEventListener("error",()=>{im.remove();cover.classList.add("nx-social-no-thumb")},{once:true});cover.append(im)}else cover.classList.add("nx-social-no-thumb");
  cover.append(make("span","nx-social-platform",src.platform+(isPost?" · Post":" · Reel")),make("span","nx-social-play",isPost?"↗":"▶"));
  const save=make("button","nx-ws-save","♡");save.type="button";save.setAttribute("aria-pressed","false");
  const body=make("div","nx-ws-card-body");body.append(make("p","",src.platform),make("h2","",title));const foot=make("div","nx-ws-card-foot");
  const open=link((isPost?"View on ":"Watch on ")+src.platform+" ↗",src.url,"nx-ws-open");open.target="_blank";open.rel="noopener noreferrer";foot.append(open);body.append(foot);card.append(cover,save,body);return card;
}
function socialPlayer(card,visual){
  const src=socialSource(card.dataset.href);if(!src)return;
  visual.replaceChildren();visual.classList.add("nx-social-player");
  const launch=make("button","nx-social-launch","▶ Play "+src.platform+" video");launch.type="button";
  if(card.dataset.img){const img=make("img");img.src=card.dataset.img;img.alt=card.dataset.title+" thumbnail";img.addEventListener("error",()=>img.remove(),{once:true});visual.append(img)}
  visual.append(launch);
  launch.addEventListener("click",()=>{
    const frame=make("iframe","nx-social-iframe");frame.src=src.embed;frame.title=card.dataset.title+" — "+src.platform;frame.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";frame.allowFullscreen=true;frame.referrerPolicy="strict-origin-when-cross-origin";
    visual.replaceChildren(frame);
  },{once:true});
}
fetch("/social-creatives.json",{cache:"no-cache"}).then(r=>{if(!r.ok)throw Error("Video list unavailable");return r.json()}).then(items=>{
  if(!Array.isArray(items))return;const added=items.slice(0,200).map(makeSocial).filter(Boolean);for(const c of added){c.hidden=true;grid.append(c)}entries.push(...added);refreshIndustries();render(false);
}).catch(()=>{});

(async()=>{await new Promise(resolve=>{const defer=()=>{if("requestIdleCallback" in window)requestIdleCallback(resolve,{timeout:2500});else setTimeout(resolve,400)};if(document.readyState==="complete")defer();else addEventListener("load",defer,{once:true})});try{const f=await import("./firebase-client.js");if(!f.firebaseReady)throw Error("Not configured");const snap=await f.getDocs(f.query(f.collection(f.db,"showcase_public"),f.where("active","==",true)));const added=snap.docs.map(makePublic).filter(Boolean);for(const c of added){c.hidden=true;grid.append(c)}entries.push(...added);refreshIndustries();render(false);$("nx-ws-status").textContent=added.length?"Public design library synced · "+added.length+" additional designs.":""}catch(e){$("nx-ws-status").textContent="Local portfolio ready. Additional published designs are currently unavailable."}})();
const header=document.querySelector("body > header");if(header&&"ResizeObserver" in window)new ResizeObserver(()=>document.documentElement.style.setProperty("--nx-ws-header",header.offsetHeight+"px")).observe(header);
})();
