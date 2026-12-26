/* Puts days.json into the homepage: the date table in index.html's head, and the wishes in festive.js.
   Run from the repository root: node scripts/festivals/build.mjs */
import {readFileSync as r,writeFileSync as w} from "node:fs";
const days=JSON.parse(r("scripts/festivals/days.json","utf8"));
const DARK=/^(night|eid|lunar|diwali|leaf|gold|halloween|autumn|xmas|soon|flag:(usa|singapore|germany|uae))$/;
const look=d=>d.look.replace(":","-"),dark=d=>DARK.test(d.look)?1:0;
/* id.look.dark.region:yymmdd,yymmdd  region: i India, w world, b both */
const table=days.map(d=>`${d.id}.${look(d)}.${dark(d)}.${d.region==="India"?"i":d.region==="World"?"w":"b"}:${Object.values(d.dates).flat().map(x=>x.slice(2).replace(/-/g,"")).join()}`).join("|");
let h=r("index.html","utf8");
h=h.replace(/T="[^"]*"\/\*days\*\//,()=>`T="${table}"/*days*/`);if(!h.includes(table))throw Error("date table not found in index.html");w("index.html",h);
let f=r("festive.js","utf8");const o=Object.fromEntries(days.map(d=>[d.id,[look(d),dark(d),d.wish,d.line]]));
f=f.replace(/\/\*DAYS\*\/[\s\S]*?\/\*END\*\//,()=>`/*DAYS*/${JSON.stringify(o)}/*END*/`);w("festive.js",f);
console.log(days.length+" festivals written");
