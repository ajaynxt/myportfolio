const {chromium}=require("playwright-core");
const {execFileSync}=require("node:child_process");
const assert=require("node:assert/strict");
(async()=>{
 const browser=await chromium.launch({channel:"chrome",headless:true});
 const files=execFileSync("git",["ls-files","*.html"],{encoding:"utf8"}).trim().split("\n").filter(p=>!p.startsWith(".")&&!p.startsWith("concept-source/")&&!p.includes("admin")&&!["crazy/index.html","uiux-crazy.html"].includes(p));
 const widths=[320,390,768,1440];
 const queue=widths.flatMap(width=>files.map(file=>({width,file})));
 const bad=[],errors=[];
 let count=0;
 await Promise.all(Array.from({length:3},async()=>{
  const page=await browser.newPage({reducedMotion:"reduce"});
  await page.route("**/*",r=>r.request().url().startsWith("http://127.0.0.1:8175/")&&!["media"].includes(r.request().resourceType())?r.continue():r.abort());
  let row;
  while((row=queue.shift())){
    try{
     const {width,file}=row;await page.setViewportSize({width,height:850});
     await page.goto("http://127.0.0.1:8175/"+file,{waitUntil:"domcontentloaded",timeout:12000});
     let data=await page.evaluate(()=>{const v=document.documentElement.clientWidth,sw=document.documentElement.scrollWidth;let els=[];
      if(sw>v+2)els=[...document.querySelectorAll("main,main *,body>*,header *")].filter(e=>{const r=e.getBoundingClientRect();if(!r.width||r.right<=v+2||e.closest("svg"))return false;let p=e.parentElement;while(p&&p!==document.body){if(["auto","scroll","hidden","clip"].includes(getComputedStyle(p).overflowX))return false;p=p.parentElement}return true}).slice(0,5).map(e=>[e.tagName,String(e.className).slice(0,55)]);
      return {v,sw,els}});
     if(data.sw>data.v+2)bad.push({...row,...data});
     count++;
     if(file==="showcase.html"&&width===390){
       const label=page.locator("#nx-ws-page"),cards=page.locator("#nx-ws-grid .nx-ws-card:visible");
       await page.locator("#nx-ws-next").waitFor({state:"visible"});assert.equal(await cards.count(),9);
       await page.locator("#nx-ws-next").evaluate(el=>el.click());assert.match(await label.innerText(),/Page 2 of/);
       await page.locator("#nx-ws-search").fill("Diamond");assert.ok(await cards.count()>0);assert.ok(!(await page.locator("#nx-ws-paging").isVisible()));
       console.log("PASS gallery page 2, search, page reset");
     }
     if(file==="index.html"&&width===390){
       await page.locator("#home .project-slide img").first().waitFor();
       console.log("mobile hero height",await page.locator("#home").evaluate(e=>e.offsetHeight));console.log("hero image",await page.locator("#home .project-slide img").first().evaluate(el=>[el.currentSrc,el.naturalWidth]));
     }
    }catch(e){errors.push({...row,error:e.message.slice(0,240)})}
  }
  await page.close();
 }));
 console.log("RESULT",JSON.stringify({pages:files.length,count,bad,errors}));await browser.close();if(bad.length||errors.length)process.exitCode=1;
})().catch(e=>{console.error(e);process.exit(1)});
