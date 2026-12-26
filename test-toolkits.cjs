// Run: node test-toolkits.cjs
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const read=p=>fs.readFileSync(path.join(__dirname,p),"utf8");
const html=read("toolkits.html"),src=html.match(/<script>([\s\S]*?)<\/script>/)[1],pieces=html.split("<script>")[0],manifest=JSON.parse(read("catalog.json"));
class Node {
 constructor(){this.textContent="";this.dataset={};this.events={};this.attributes={};this.hidden=true;this.open=false;this.value=""}
 setAttribute(k,v){this.attributes[k]=v} addEventListener(k,v){this.events[k]=v} showModal(){this.open=true} close(){this.open=false} select(){this.selected=true}
}
const buttons=["pl","en","de"].map(lang=>Object.assign(new Node(),{dataset:{lang}}));
const sections=new Map(),nodes=new Map();
for(const m of pieces.matchAll(/<article id="([^"]+)" class="pack">([\s\S]*?)<\/article>/g)){
 const heading=new Node(),desc=new Node(),status=new Node(),links=[...m[2].matchAll(/<li><a href="([^"]+)"/g)].map(()=>new Node());
 const bs=["html","text"].map(action=>Object.assign(new Node(),{dataset:{action}}));
 const n=new Node();n.querySelector=s=>s==="h2"?heading:s==="p"?desc:status;n.querySelectorAll=s=>s==="li a"?links:bs;sections.set(m[1],n);
}
const doc={documentElement:{lang:"pl"},querySelectorAll:()=>buttons,getElementById(id){if(sections.has(id))return sections.get(id);if(!nodes.has(id))nodes.set(id,new Node());return nodes.get(id)}};
const navigator={};const ctx=vm.createContext({document:doc,navigator});vm.runInContext(src,ctx);
const run=e=>vm.runInContext(e,ctx),packs=JSON.parse(JSON.stringify(run("PACKS")));
assert.equal(packs.length,9);assert.equal(sections.size,9);assert.equal(new Set(packs.flatMap(p=>p.tools.map(t=>t.id))).size,36);
assert.equal((pieces.match(/<li><a href=/g)||[]).length,36);
assert.ok(read("index.html").includes('href="toolkits.html"'));assert.ok(read("sitemap.xml").includes("/toolkits.html"));assert.ok(read("README.md").includes("/toolkits.html"));
for(const [i,l] of ["pl","en","de"].entries()){
 buttons[i].events.click();assert.equal(doc.documentElement.lang,l);
 for(const p of packs){
  const n=sections.get(p.id);assert.equal(n.querySelector("h2").textContent,p.title[i]);const links=n.querySelectorAll("li a");assert.equal(links.length,4);
  const arg=JSON.stringify(p)+","+JSON.stringify(l),snippet=run("listHTML("+arg+")"),text=run("listText("+arg+")"),credit=run("LABELS["+JSON.stringify(l)+"].credit");
  for(const out of [snippet,text]){assert.ok(out.includes("Powered by Ezostylia.com"));assert.ok(out.includes(credit));assert.ok(!out.includes("utm_"))}
  for(const [j,t] of p.tools.entries()){
   assert.deepEqual(t,manifest.tools.find(tool=>tool.id===t.id));assert.ok(snippet.includes('href="https://ezostylia.com'+t.paths[l]+'"'));assert.ok(text.includes("https://ezostylia.com"+t.paths[l]));assert.equal(links[j].textContent,t.title[l]);assert.equal(links[j].href,"https://ezostylia.com"+t.paths[l]+"?utm_source=github&utm_medium=referral&utm_campaign=ezostylia_connect&utm_content="+t.id);if(l==="pl")assert.ok(pieces.includes(links[j].href.replaceAll("&","&amp;")));
  }
  for(const b of n.querySelectorAll("button"))assert.equal(b.hidden,false);
 }
}
(async()=>{
 for(const [i,l] of ["pl","en","de"].entries()){
  buttons[i].events.click();
  for(const p of packs){const card=sections.get(p.id);for(const b of card.querySelectorAll("button")){
   let copied="";navigator.clipboard={writeText:async s=>{copied=s}};await b.events.click();assert.ok(copied.includes("Powered by Ezostylia.com"));assert.ok(copied.includes(run("LABELS["+JSON.stringify(l)+"].credit")));assert.equal(card.querySelector(".feedback").textContent,run("LABELS["+JSON.stringify(l)+"].done"));
   delete navigator.clipboard;await b.events.click();assert.equal(doc.getElementById("fallback").open,true);assert.equal(doc.getElementById("code").value,copied);doc.getElementById("close").events.click();assert.equal(doc.getElementById("fallback").open,false);
  }}
 }
 assert.ok(!/\bfetch\(|<script\s+src=|\.innerHTML\s*=/.test(html));console.log("PASS: nine toolkits, 36 manifest matches, all 108 localized links, credits in 54 HTML/text exports, locale switching, clipboard success and fallback.");
})().catch(err=>{console.error(err);process.exit(1)});
