const {chromium,devices}=require("playwright");const sharp=require("sharp");const fs=require("node:fs/promises");const path=require("node:path");const http=require("node:http");const os=require("node:os");const {execFileSync}=require("node:child_process");
const targets=[
  {
    "url": "https://weddingshedding.in/",
    "file": "assets/website-mobile-previews/weddingshedding-in.webp"
  },
  {
    "url": "https://safarsathi.in/",
    "file": "assets/website-mobile-previews/safarsathi-in.webp"
  },
  {
    "url": "https://anubhathakur.in/",
    "file": "assets/website-mobile-previews/anubhathakur-in.webp"
  },
  {
    "url": "https://jewellery.ajaynxt.com/",
    "file": "assets/website-mobile-previews/jewellery-ajaynxt-com.webp"
  },
  {
    "url": "https://hotel.ajaynxt.com/",
    "file": "assets/website-mobile-previews/hotel-ajaynxt-com.webp"
  },
  {
    "url": "https://diagnostic.ajaynxt.com/",
    "file": "assets/website-mobile-previews/diagnostic-ajaynxt-com.webp"
  },
  {
    "url": "https://construction.ajaynxt.com/",
    "file": "assets/website-mobile-previews/construction-ajaynxt-com.webp"
  },
  {
    "url": "https://furniture.ajaynxt.com/",
    "file": "assets/website-mobile-previews/furniture-ajaynxt-com.webp"
  },
  {
    "url": "https://solar.ajaynxt.com/",
    "file": "assets/website-mobile-previews/solar-ajaynxt-com.webp"
  },
  {
    "url": "https://stay.ajaynxt.com/",
    "file": "assets/website-mobile-previews/stay-ajaynxt-com.webp"
  },
  {
    "url": "https://health.ajaynxt.com/",
    "file": "assets/website-mobile-previews/health-ajaynxt-com.webp"
  },
  {
    "url": "https://realty.ajaynxt.com/",
    "file": "assets/website-mobile-previews/realty-ajaynxt-com.webp"
  },
  {
    "url": "https://shop.ajaynxt.com/",
    "file": "assets/website-mobile-previews/shop-ajaynxt-com.webp"
  },
  {
    "url": "https://academy.2.ajaynxt.com/",
    "file": "assets/website-mobile-previews/academy-2-ajaynxt-com.webp"
  },
  {
    "url": "https://food.ajaynxt.com/",
    "file": "assets/website-mobile-previews/food-ajaynxt-com.webp"
  },
  {
    "url": "https://auto.2.ajaynxt.com/",
    "file": "assets/website-mobile-previews/auto-2-ajaynxt-com.webp"
  },
  {
    "url": "https://estate.ajaynxt.com/",
    "file": "assets/website-mobile-previews/estate-ajaynxt-com.webp"
  },
  {
    "url": "https://wedding.ajaynxt.com/",
    "file": "assets/website-mobile-previews/wedding-ajaynxt-com.webp"
  },
  {
    "url": "https://salon.ajaynxt.com/",
    "file": "assets/website-mobile-previews/salon-ajaynxt-com.webp"
  },
  {
    "url": "https://travel.ajaynxt.com/",
    "file": "assets/website-mobile-previews/travel-ajaynxt-com.webp"
  },
  {
    "url": "https://interior.ajaynxt.com/",
    "file": "assets/website-mobile-previews/interior-ajaynxt-com.webp"
  },
  {
    "url": "https://store.ajaynxt.com/",
    "file": "assets/website-mobile-previews/store-ajaynxt-com.webp"
  },
  {
    "url": "https://saas.ajaynxt.com/",
    "file": "assets/website-mobile-previews/saas-ajaynxt-com.webp"
  },
  {
    "url": "https://restaurant.ajaynxt.com/",
    "file": "assets/website-mobile-previews/restaurant-ajaynxt-com.webp"
  },
  {
    "url": "https://fitness.ajaynxt.com/",
    "file": "assets/website-mobile-previews/fitness-ajaynxt-com.webp"
  },
  {
    "url": "https://clinic.ajaynxt.com/",
    "file": "assets/website-mobile-previews/clinic-ajaynxt-com.webp"
  },
  {
    "url": "https://legal.ajaynxt.com/",
    "file": "assets/website-mobile-previews/legal-ajaynxt-com.webp"
  },
  {
    "url": "https://eye.ajaynxt.com/",
    "file": "assets/website-mobile-previews/eye-ajaynxt-com.webp"
  }
];
const repos={"hotel.ajaynxt.com":"ajaynxt/hotel","construction.ajaynxt.com":"ajaynxt/construction","anubhathakur.in":"ajaynxt/anubha-thakur-gallery"};
const types={".html":"text/html; charset=utf-8",".css":"text/css",".js":"text/javascript",".mjs":"text/javascript",".json":"application/json",".webp":"image/webp",".png":"image/png",".jpg":"image/jpeg",".jpeg":"image/jpeg",".svg":"image/svg+xml",".woff2":"font/woff2",".woff":"font/woff",".mp4":"video/mp4"};
async function fallback(t,b){const repo=repos[new URL(t.url).hostname];if(!repo)throw Error("No verified source fallback");const root=await fs.mkdtemp(path.join(os.tmpdir(),"mobile-preview-"));let server;try{execFileSync("git",["clone","--depth","1","https://github.com/"+repo+".git",root],{timeout:60000,stdio:"ignore"});server=http.createServer(async(req,res)=>{try{const pathname=decodeURIComponent(new URL(req.url,"http://localhost").pathname);let file=path.resolve(root,"."+pathname);if(file!==root&&!file.startsWith(root+path.sep))throw Error("Invalid path");if((await fs.stat(file)).isDirectory())file=path.join(file,"index.html");const bytes=await fs.readFile(file);res.writeHead(200,{"Content-Type":types[path.extname(file)]||"application/octet-stream"});res.end(bytes);}catch{if(!res.headersSent)res.writeHead(404);res.end();}});await new Promise(r=>server.listen(0,"127.0.0.1",r));await capture(b,t,"http://127.0.0.1:"+server.address().port+"/",true);}finally{if(server)await new Promise(r=>server.close(r));await fs.rm(root,{recursive:true,force:true});}}
async function capture(browser,t,url=t.url,local=false){const context=await browser.newContext({...devices["Pixel 7"],viewport:{width:390,height:810},screen:{width:390,height:810},deviceScaleFactor:1,reducedMotion:"reduce"});try{const p=await context.newPage();const resp=await p.goto(url,{waitUntil:"domcontentloaded",timeout:28000});if(!resp?.ok())throw Error("HTTP "+(resp?.status()||"unknown"));if(!local){const end=new URL(p.url());if(end.protocol!=="https:"||end.hostname.replace(/^www\./,"")!==new URL(t.url).hostname.replace(/^www\./,""))throw Error("Unexpected redirect");}await p.waitForLoadState("load",{timeout:9000}).catch(()=>{});await p.evaluate(()=>Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,2000))])).catch(()=>{});for(const name of [/^(enter studio|enter website|continue to site|view website)$/i,/^(close|dismiss|not now|no thanks|skip|×)$/i]){const btn=p.getByRole("button",{name}).first();if(await btn.isVisible().catch(()=>false))await btn.click({timeout:1500}).catch(()=>{});}await p.waitForTimeout(1000);const info=await p.evaluate(()=>({title:document.title,body:document.body.innerText.trim().slice(0,600),width:innerWidth}));if(info.body.length<60||/^(just a moment|access denied|attention required|403 forbidden|404 not found|site not found|domain parked)/i.test(info.title.trim())||/^(checking your browser|verify you are human|access denied)/i.test(info.body)||info.width>450)throw Error("Invalid page or desktop-only viewport");await p.evaluate(()=>window.scrollTo(0,0));const bytes=await p.screenshot({type:"png",fullPage:false,animations:"disabled",timeout:12000});const webp=await sharp(bytes).webp({quality:81}).toBuffer();const stats=await sharp(webp).stats();const meta=await sharp(webp).metadata();if(stats.entropy<2||meta.width!==390||meta.height!==810)throw Error("Invalid screenshot");await fs.writeFile(t.file,webp);console.log("Real mobile viewport:",t.url,local?"(source)":"(live)");}finally{await context.close();}}
(async()=>{await fs.mkdir("assets/website-mobile-previews",{recursive:true});const b=await chromium.launch({headless:true});let i=0,ok=0;try{await Promise.all(Array.from({length:4},async()=>{for(;;){const t=targets[i++];if(!t)return;try{await fs.access(t.file);ok++;continue;}catch{}try{await capture(b,t);ok++;}catch(e){try{await fallback(t,b);ok++;}catch(f){console.warn("Mobile preview unavailable:",t.url,e.message,f.message);}}}}));}finally{await b.close();}console.log("Mobile captures:",ok,"/",targets.length);if(!ok)process.exitCode=1;})().catch(e=>{console.error(e);process.exitCode=1;});
