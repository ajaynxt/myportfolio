/* AJAYNXT GA4: opt-in, sanitized page and UI measurement. Never collect form contents. */
(()=>{
"use strict";
if(window.ajaynxtGA4Initialized||window.top!==window.self)return;
window.ajaynxtGA4Initialized=true;
const id="G-YDCKPQYM3X",key="ajaynxt-analytics-consent-v1";
let choice=null,started=false;
try{choice=localStorage.getItem(key);}catch{}
window.dataLayer=window.dataLayer||[];
window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};
const consent=value=>({analytics_storage:value,ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
window.gtag("consent","default",consent("denied"));
const token=(s,max=80)=>typeof s==="string"&&s.length<=max&&/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(s)&&!/\d{7,}/.test(s)?s:"";
const safePath=p=>typeof p==="string"&&p.length<=150&&/^\/[a-z0-9_./-]*$/i.test(p)&&!/\d{7,}/.test(p)&&!p.includes("..")?p:"/";
const sourceSet=new Set(["instagram","facebook","linkedin","pinterest","threads","youtube","google","bing","newsletter","email","whatsapp","direct","chatgpt","gemini","perplexity"]);
const mediumSet=new Set(["social","organic","organic_social","referral","email","cpc","paid_social","video","bio","message"]);
const campaign=()=>{
 const q=new URLSearchParams(location.search),out={};
 const s=(q.get("utm_source")||"").toLowerCase(),m=(q.get("utm_medium")||"").toLowerCase(),n=(q.get("utm_campaign")||"").toLowerCase();
 if(sourceSet.has(s))out.campaign_source=s;
 if(mediumSet.has(m))out.campaign_medium=m;
 if(/^ajaynxt_[a-z0-9_-]{1,60}$/.test(n)&&!/\d{7,}/.test(n))out.campaign_name=n;
 return out;
};
const referrer=()=>{try{const u=new URL(document.referrer);return u.origin===location.origin?u.origin+safePath(u.pathname):u.origin;}catch{return "";}};
const socialHosts={instagram:["instagram.com"],facebook:["facebook.com","fb.com","fb.watch"],linkedin:["linkedin.com"],pinterest:["pinterest.com","pin.it"],youtube:["youtube.com","youtu.be"],threads:["threads.net","threads.com"],x:["x.com","twitter.com"],tiktok:["tiktok.com"],behance:["behance.net"],dribbble:["dribbble.com"]};
const socialEvents=Object.keys(socialHosts).map(k=>k+"_click");
function socialPlatform(host){const h=host.toLowerCase();return Object.keys(socialHosts).find(k=>socialHosts[k].some(d=>h===d||h.endsWith("."+d)))||"";}
const types=new Set([...socialEvents,"whatsapp_click","phone_click","email_click","enquiry_handoff","showcase_prompt_request","navigation_click","portfolio_item_click","related_service_click","contact_click","client_website_click","service_click","case_study_view","view_pricing","ui_click","section_view","scroll_depth"]);
const contactMethods=new Set(["whatsapp","email","phone"]);
const services=new Map([
 ["Website design & development","website_design"],["E-commerce website","ecommerce"],
 ["SEO / keyword research","seo"],["Digital marketing","digital_marketing"],
 ["Google Ads","google_ads"],["Google Ads / PPC","google_ads"],["Meta Ads","meta_ads"],["Meta Ads / Facebook & Instagram","meta_ads"],["Pinterest marketing / Ads","pinterest_marketing"],["Social media marketing","social_media"],["Social media & video editing","social_video"],["HTML email design & Gmail branding","email_design"],["UGC videos & Instagram reels","ugc"],["AI-assisted workflows","ai_workflows"],["White-label agency partnership","white_label"],
 ["AI workflows","ai_workflows"],["UGC video","ugc"],["Video editing","video_editing"],["Animation","animation"],
 ["Website or ecommerce","website_ecommerce"],["SEO and Google visibility","seo"],["Ads and growth","ads"],["Video and social content","video_social"],["Monthly marketing plan","monthly_marketing"],["Email marketing, Pinterest or AI","addons"],["White label for my agency","white_label"],["Not sure yet","unsure"]
]);
const clientSites=new Set(["diamondrestaurants.com","weddingshedding.in","safarsathi.in","anubhathakur.in"]);
const visibleSections=new Set(),depths=new Set();
let observer=null,scheduled=false;
const enabled=()=>started&&choice==="allow";
const emit=(name,params={})=>{
 if(!enabled()||!types.has(name))return;
 const safe={send_to:id,page_location:location.origin+safePath(location.pathname),page_referrer:referrer()};
 if(contactMethods.has(params.contact_method))safe.contact_method=params.contact_method;
 for(const key of ["ui_element","ui_section","service_type","destination_host"]){
   const v=params[key];
   if(key==="destination_host"){if(typeof v==="string"&&v.length<=100&&/^[a-z0-9.-]+$/i.test(v)&&!/\d{7,}/.test(v))safe[key]=v;}
   else if(token(v))safe[key]=v;
 }
 if(typeof params.target_path==="string"&&params.target_path.startsWith("/")){
   const [p,h]=params.target_path.split("#");safe.target_path=safePath(p)+(token(h)?"#"+h:"");
 }
 if([25,50,75,90].includes(params.scroll_percent))safe.scroll_percent=params.scroll_percent;
 window.gtag("event",name,safe);
};
window.trackAJAYNXT=(name,params={})=>{
 if(name==="enquiry_handoff"){
   const s=document.querySelector("#leadform select[name=service]");
   params={contact_method:params.contact_method,ui_section:"contact",ui_element:"enquiry_form",service_type:services.get(s?.value)||"other"};
 }
 emit(name,params);
};
function section(el){
 const s=el.closest("section[id],main[id],header,footer,nav,.nx-mobile-contact,.nx-mac-dock,dialog");
 if(!s)return "page";
 if(s.matches(".nx-mobile-contact"))return "mobile_contact";
 if(s.matches(".nx-mac-dock"))return "desktop_dock";
 if(s.matches("dialog"))return "dialog";
 return token(s.id)||s.tagName.toLowerCase();
}
function describe(el){
 const sec=section(el),out={ui_section:sec};
 const type=el.tagName.toLowerCase();
 // Fixed DOM identifiers only. Never read textContent, field values, or user-generated content.
 const explicit=token(el.getAttribute("data-track-id"))||token(el.id)||token(el.closest(".nx-ws-card")?.dataset.id);
 out.ui_element=explicit||type;
 const raw=el.getAttribute("href");
 if(raw){
   try{
     const u=new URL(raw,location.href);
     if(u.origin===location.origin){
       out.target_path=safePath(u.pathname)+(token(u.hash.slice(1))?u.hash:"");
     }else if(u.protocol==="https:"||u.protocol==="http:"){
       out.destination_host=u.hostname;
     }
     if(!explicit&&raw.startsWith("#")&&token(u.hash.slice(1)))out.ui_element=u.hash.slice(1);
   }catch{}
 }
 if(!explicit&&out.ui_element===type){
   const classes=["navcta","btn","service","work-card","project-card","design-card","nx-industry-media","nx-mobile-contact","menu","nx-consent-manage"];
   const match=classes.find(c=>el.classList.contains(c));
   if(match)out.ui_element=match;
   // Stable relative position distinguishes repeated buttons without collecting their text.
   const parent=el.closest("section,header,footer,nav,dialog")||document.body;
   const controls=parent.querySelectorAll("a[href],button,[role=button],[data-track-id]");
   const i=Array.prototype.indexOf.call(controls,el);
   if(i>=0)out.ui_element+="_"+(i+1);
 }
 return out;
}
document.addEventListener("click",event=>{
 if(!enabled()||!event.isTrusted)return;
 const el=event.target instanceof Element?event.target.closest("a[href],button,[role=button],[data-track-id]"):null;
 if(!el||el.closest(".nx-pinterest-consent,[contenteditable=true],.chat-messages,[role=log]"))return;
 const p=describe(el);let u;
 try{u=new URL(el.getAttribute("href")||"",location.href);}catch{return;}
 if(el.matches("[data-showcase-request]"))emit("showcase_prompt_request",p);
 else if((u.hostname==="wa.me"&&u.pathname.replace(/\/$/,"")==="/919929562585")||(u.hostname==="api.whatsapp.com"&&u.searchParams.get("phone")==="919929562585"))emit("whatsapp_click",{...p,contact_method:"whatsapp"});
 else if(u.protocol==="tel:"&&u.pathname.replace(/[^0-9]/g,"").endsWith("9929562585"))emit("phone_click",{...p,contact_method:"phone"});
 else if(u.protocol==="mailto:"&&["hello@ajaynxt.com","support@ajaynxt.com","ajayx3neha@gmail.com"].includes(u.pathname.toLowerCase()))emit("email_click",{...p,contact_method:"email"});
 else if(socialPlatform(u.hostname)&&["http:","https:"].includes(u.protocol))emit(socialPlatform(u.hostname)+"_click",p);
 else if(clientSites.has(u.hostname.replace(/^www\./,"")))emit("client_website_click",p);
 else if(el.closest(".nx-j-card"))emit("related_service_click",p);
 else if(el.closest("[data-service-card]")&&u.origin===location.origin&&u.pathname.startsWith("/services/"))emit("service_click",p);
 else if(u.origin===location.origin&&u.pathname==="/"&&u.hash==="#contact")emit("contact_click",p);
 else if(el.closest("nav,header,.nx-mac-dock,.nx-j-actions,.nx-return-home,.nx-pp-links"))emit("navigation_click",p);
 else if(el.closest(".project-card,.design-card,.work-card,.nx-pp-card,.nx-market-card,.nx-ws-card,.nx-crazy-demo,.nx-hero-photo-selection,.compact-media-card,.nx-social-photo-card,[data-project-item]"))emit("portfolio_item_click",p);
 else emit("ui_click",p);
},{capture:true,passive:true});
function onScroll(){
 if(!enabled()||scheduled)return;
 scheduled=true;requestAnimationFrame(()=>{
   scheduled=false;if(!enabled())return;
   const total=document.documentElement.scrollHeight-innerHeight;
   if(total<=100)return;
   const percent=100*Math.max(0,scrollY)/total;
   for(const d of [25,50,75,90])if(percent>=d&&!depths.has(d)){depths.add(d);emit("scroll_depth",{scroll_percent:d});}
 });
}
window.addEventListener("scroll",onScroll,{passive:true});
function observeSections(){
 if(!enabled()||!("IntersectionObserver" in window))return;
 if(!observer)observer=new IntersectionObserver(entries=>{
   if(!enabled())return;
   for(const e of entries){const s=token(e.target.id);if(e.isIntersecting&&s&&!visibleSections.has(s)){visibleSections.add(s);emit("section_view",{ui_section:s});if(s==="pricing")emit("view_pricing",{ui_section:s});}}
 },{rootMargin:"0px 0px -25% 0px",threshold:0});
 document.querySelectorAll("main section[id],body > section[id],section[id]").forEach(el=>{if(token(el.id))observer.observe(el);});
}
function start(){
 if(started||choice!=="allow")return;
 started=true;
 window.gtag("consent","update",consent("granted"));
 window.gtag("js",new Date());
 window.gtag("config",id,{send_page_view:true,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+safePath(location.pathname),page_referrer:referrer(),...campaign()});
 const study=location.pathname.match(/^\/case-studies\/([a-z-]+)\/(?:index\.html)?$/);if(study)emit("case_study_view",{ui_element:study[1]});
 const tag=document.createElement("script");tag.async=true;tag.src="https://www.googletagmanager.com/gtag/js?id="+id;document.head.appendChild(tag);
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",observeSections,{once:true});else observeSections();
}
window.addEventListener("ajaynxt-content-ready",observeSections);
window.addEventListener("ajaynxt-analytics-consent",event=>{
 choice=event.detail==="allow"?"allow":"deny";
 if(choice==="allow"){if(started){window.gtag("consent","update",consent("granted"));observeSections();}else start();}
 else if(started){window.gtag("consent","update",consent("denied"));observer?.disconnect();observer=null;}
});
start();
})();
