/* Read-only responsive smoke audit, using the locally served portfolio. */
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const base = process.env.AUDIT_BASE || 'http://127.0.0.1:8765';
const widths = [{name:'small-phone',width:320,height:568},{name:'android',width:360,height:800},{name:'iphone',width:390,height:844},{name:'large-phone',width:430,height:932},{name:'landscape-phone',width:844,height:390},{name:'tablet',width:768,height:1024},{name:'laptop',width:1024,height:768},{name:'desktop',width:1440,height:900}];
function walk(dir='.') {
  return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>{
    if(e.name.startsWith('.') || ['node_modules','assets','scripts','concept-source'].includes(e.name)) return [];
    const p=path.join(dir,e.name);
    return e.isDirectory()?walk(p):e.name.endsWith('.html')?[p]:[];
  });
}
const files=walk().filter(p=>!['404.html','showcase-admin.html'].includes(p));
const routes=files.map(p=>p==='index.html'?'/':'/'+p.replace(/\/index\.html$/,'/'));
async function main(){
 const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
 const results=[];
 try{
 await Promise.all(widths.map(async v=>{
  const ctx=await browser.newContext({viewport:{width:v.width,height:v.height},deviceScaleFactor:1,hasTouch:v.name.includes('phone')||['android','iphone','tablet'].includes(v.name),reducedMotion:'reduce'});
  const page=await ctx.newPage();
  for(const route of routes){
   let errors=[],net=[],status=null;
   const onError=e=>errors.push(String(e.message||e).slice(0,180));
   const onResponse=r=>{if(r.status()>=400&&r.url().startsWith(base+'/'))net.push({status:r.status(),url:r.url().slice(base.length)})};
   page.on('pageerror',onError);page.on('response',onResponse);
   try{
    const response=await page.goto(base+route,{waitUntil:'domcontentloaded',timeout:18000});status=response?.status()??null;
    await page.waitForTimeout(350);
    const m=await page.evaluate(()=>{
      const w=document.documentElement.clientWidth;
      const docWidth=Math.max(document.documentElement.scrollWidth,document.body?.scrollWidth||0);
      const outside=[...document.querySelectorAll('h1,h2,main,header,nav,footer,button,a[href]')].filter(el=>{
        const r=el.getBoundingClientRect(),s=getComputedStyle(el);
        if(r.width<1||r.height<1||s.visibility==='hidden'||s.display==='none'||el.closest('[aria-hidden=true],[hidden]'))return false;
        for(let p=el.parentElement;p&&p!==document.body;p=p.parentElement){const o=getComputedStyle(p).overflowX;if(/auto|scroll|hidden|clip/.test(o))return false}
        return r.left<-8||r.right>w+8;
      }).slice(0,8).map(el=>({tag:el.tagName,cls:String(el.className).slice(0,90),label:(el.innerText||'').trim().slice(0,70)}));
      return {viewport:w,documentWidth:docWidth,horizontalOverflow:Math.max(0,docWidth-w),outside,viewportMeta:!!document.querySelector('meta[name=viewport]'),textLength:document.body?.innerText?.trim().length||0};
    });
    results.push({route,device:v.name,width:v.width,height:v.height,status,...m,errors:errors.slice(0,4),localFailures:net.slice(0,8)});
   }catch(e){results.push({route,device:v.name,width:v.width,height:v.height,status,error:String(e.message||e).slice(0,250)})}
   finally{page.off('pageerror',onError);page.off('response',onResponse)}
  }
  await ctx.close();
 }));
 }finally{await browser.close()}
 const flagged=results.filter(r=>r.error||r.status!==200||r.horizontalOverflow>8||r.outside?.length||!r.viewportMeta||r.errors?.length||r.localFailures?.length);
 const summary={routes:routes.length,devices:widths.length,checks:results.length,flagged:flagged.length,overflow:results.filter(r=>r.horizontalOverflow>8).length,navigationErrors:results.filter(r=>r.error||r.status!==200).length,missingViewport:results.filter(r=>!r.viewportMeta&&!r.error).length,localAssetFailures:results.filter(r=>r.localFailures?.length).length};
 fs.writeFileSync('responsive-audit.json',JSON.stringify({summary,results},null,2));
 console.log(JSON.stringify(summary));
 for(const r of flagged)console.log(JSON.stringify(r));
 if(process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,'## Responsive smoke audit\n\n'+JSON.stringify(summary,null,2)+'\n\nFlags require visual triage; intentionally clipped animation canvases can produce false positives.\n');
}
main().catch(e=>{console.error(e);process.exitCode=1});
