/* Festival wishes for any website: India and world, 26 December 2026 to 5 January 2030.
   Works on its own, no framework needed. Made by AJAYNXT.

   Ready-made strip at the top of the page:
     <script src="/festival-wishes.js" data-brand="Safar Sathi" defer></script>
   Optional: data-place="bottom", data-effects="off", data-link="/offers", data-link-text="See offers"

   Only the data, for your own design:
     FestivalWishes.today()                 the festival for the visitor's date, or null
     FestivalWishes.on(new Date(2027,9,29)) the festival for a given date
     FestivalWishes.list                    every festival with its dates

   To see one early, open any page with ?festival=diwali (use the id from the list). */
(function(){
  var DAYS=/*DAYS*/[];
  /* background, text, and falling colours for each look */
  var LOOKS={
    kites:["linear-gradient(100deg,#0B63B8,#2F8FE0)","#fff",["#FFC83D","#FF6B5E","#8CE0A0"]],
    tricolour:["linear-gradient(100deg,#FFB05C,#FFF7EA 38% 62%,#8FD09A)","#14204A",["#FF9933","#fff","#138808"]],
    lunar:["linear-gradient(100deg,#8E0A14,#C91F27)","#FFE9B8",["#F6C453","#FFE9B8"]],
    marigold:["linear-gradient(100deg,#FFC23D,#FF9A3C)","#4A1505",["#F0720F","#FFF0B8","#D6431C"]],
    love:["linear-gradient(100deg,#B3164A,#E0457B)","#fff",["#FFC2D4","#fff"]],
    night:["linear-gradient(100deg,#141A4A,#3B2A86)","#F7E7BE",["#F6D58F","#fff"]],
    eid:["linear-gradient(100deg,#06463F,#0E7263)","#FBEBC2",["#F3D48E","#fff"]],
    leaf:["linear-gradient(100deg,#0C5B38,#2C8C52)","#fff",["#B6EBA8","#F4F0A0"]],
    holi:["linear-gradient(100deg,#FFD0E6,#FFF1B8 50%,#C5ECFF)","#4B0F45",["#E5177B","#F5B700","#0EA5E9","#22B455"]],
    easter:["linear-gradient(100deg,#D8F3D2,#FFF3C4 50%,#FBD9EA)","#3B2450",["#F7A8C0","#9ED0F0","#FFE07A"]],
    gold:["linear-gradient(100deg,#13233F,#2C4470)","#F6DFA8",["#E9B75F","#fff"]],
    diwali:["linear-gradient(100deg,#3A0B3F,#8E1F3C)","#FFE2A6",["#FFC65A","#FF8A3D","#FFF1C9"]],
    halloween:["linear-gradient(100deg,#1C0F2A,#4A1D57)","#FFC078",["#F58320","#B98CF0"]],
    autumn:["linear-gradient(100deg,#7A2E0C,#B5571A)","#FFF0D2",["#F2A73B","#E2661F","#FFE0A3"]],
    xmas:["linear-gradient(100deg,#0B4230,#8E1F33)","#FFF3DA",["#fff","#F3D48E"]],
    soon:["linear-gradient(100deg,#1B0F4B,#6A1D6E)","#FFE6AE",["#F6D58F","#fff"]],
    newyear:["linear-gradient(100deg,#FFC14A,#FF8FA8)","#4A0E2A",["#E0457B","#8A63E6","#fff"]],
    "flag:canada":["linear-gradient(100deg,#D52B1E,#fff 32% 68%,#D52B1E)","#7A0D05",["#D52B1E","#fff"]],
    "flag:usa":["linear-gradient(100deg,#1D2F66,#2C4489)","#fff",["#D8303F","#fff"]],
    "flag:singapore":["linear-gradient(100deg,#C8102E,#E23A50)","#fff",["#fff","#FFD0D6"]],
    "flag:germany":["linear-gradient(100deg,#161616,#5A0C0C)","#FFD84A",["#DD2222","#FFCE00"]],
    "flag:uae":["linear-gradient(100deg,#00632B,#0B7F3E)","#fff",["#E11B22","#fff"]]
  };
  function key(d){return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)}
  function zone(){try{return Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch(e){return""}}
  function fill(f,d){
    if(!f)return null;var y=d.getFullYear(),o={};for(var k in f)o[k]=f[k];
    o.wish=f.wish.replace("{next}",y+1).replace("{year}",y);o.year=f.look==="soon"?y+1:y;o.colours=LOOKS[f.look];return o;
  }
  /* When two festivals share a day, a visitor in India sees the Indian one first and everyone else the world one. */
  function on(d,tz){
    var k=key(d),india=/^Asia\/(Kolkata|Calcutta)$/.test(tz||zone()),skip=india?"World":"India",first=null,i,f,y;
    for(i=0;i<DAYS.length;i++){f=DAYS[i];y=f.dates[d.getFullYear()];
      if(y&&y.indexOf(k)>-1){if(f.region!==skip)return fill(f,d);first=first||f;}}
    return fill(first,d);
  }
  function named(id){for(var i=0;i<DAYS.length;i++)if(DAYS[i].id===id)return fill(DAYS[i],new Date);return null}
  function today(){var m=/[?&]festival=([\w-]+)/.exec(location.search);return m&&named(m[1])||on(new Date)}
  window.FestivalWishes={list:DAYS,looks:LOOKS,on:on,today:today,named:named};

  var tag=document.currentScript,brand=tag&&tag.getAttribute("data-brand");if(!brand)return;
  function show(){
    var f=today();if(!f)return;var at=function(n){return tag.getAttribute("data-"+n)},store="festival-closed-"+f.id+"-"+f.year;
    try{if(sessionStorage.getItem(store)&&!/festival=/.test(location.search))return}catch(e){}
    var c=f.colours,bar=document.createElement("div"),low=at("place")==="bottom";
    bar.setAttribute("role","region");bar.setAttribute("aria-label","Festival greeting");
    bar.style.cssText="position:"+(low?"fixed;left:0;right:0;bottom:0;z-index:9000":"relative;z-index:5")+";overflow:hidden;box-sizing:border-box;padding:12px 56px;text-align:center;font:inherit;font-size:16px;line-height:1.4;color:"+c[1]+";background:"+c[0];
    var p=document.createElement("p"),b=document.createElement("strong");p.style.cssText="position:relative;margin:0;color:inherit";b.style.cssText="font-size:1.15em;color:inherit";
    b.textContent=f.wish;p.appendChild(b);p.appendChild(document.createTextNode(" from "+brand+". "+f.line+" "));
    if(at("link")){var a=document.createElement("a");a.href=at("link");a.textContent=at("link-text")||"See more";a.style.cssText="color:inherit;font-weight:700;text-decoration:underline";p.appendChild(a);}
    var x=document.createElement("button");x.type="button";x.setAttribute("aria-label","Close greeting");x.textContent="\u00D7";
    x.style.cssText="position:absolute;right:6px;top:50%;margin-top:-22px;width:44px;height:44px;border:0;background:none;color:inherit;font:400 26px/1 Arial,sans-serif;cursor:pointer";
    x.onclick=function(){bar.parentNode.removeChild(bar);try{sessionStorage.setItem(store,"1")}catch(e){}};
    if(at("effects")!=="off"&&!matchMedia("(prefers-reduced-motion:reduce)").matches&&bar.animate)for(var i=0;i<16;i++){
      var s=document.createElement("i"),z=4+Math.random()*5;s.setAttribute("aria-hidden","true");
      s.style.cssText="position:absolute;top:-12px;left:"+(Math.random()*100).toFixed(1)+"%;width:"+z+"px;height:"+z+"px;border-radius:"+(i%2?"50%":"2px")+";background:"+c[2][i%c[2].length]+";opacity:.85";
      s.animate([{transform:"translateY(0) rotate(0)"},{transform:"translate("+(Math.random()*40-20)+"px,110px) rotate(300deg)"}],{duration:3500+Math.random()*3500,delay:-Math.random()*6000,iterations:Infinity});bar.appendChild(s);}
    bar.appendChild(p);bar.appendChild(x);low?document.body.appendChild(bar):document.body.insertBefore(bar,document.body.firstChild);
  }
  document.readyState==="loading"?document.addEventListener("DOMContentLoaded",show):show();
})();
