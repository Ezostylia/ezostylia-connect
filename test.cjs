// Dependency-free smoke tests. Run: node test.cjs
const assert=require("node:assert/strict");
const fs=require("node:fs");
const vm=require("node:vm");
const path=require("node:path");
const markup=fs.readFileSync(path.join(__dirname,"index.html"),"utf8");
const manifest=JSON.parse(fs.readFileSync(path.join(__dirname,"catalog.json"),"utf8"));
const source=markup.match(/<script>([\s\S]*?)<\/script>/)[1];
const elements=new Map();
class Element {
  constructor(tag){this.tagName=tag;this.children=[];this.events={};this.attributes={};this.value="";this.dataset={};this.hidden=false;this.textContent="";this.open=false}
  append(...children){this.children.push(...children)}
  replaceChildren(...children){this.children=children}
  setAttribute(k,v){this.attributes[k]=v}
  addEventListener(type,fn){this.events[type]=fn}
  showModal(){this.open=true}
  close(){this.open=false}
  select(){}
}
const langButtons=["pl","en","de"].map(lang=>{const b=new Element("button");b.dataset.lang=lang;return b});
const document={
  documentElement:{lang:"pl"},
  getElementById(id){if(!elements.has(id))elements.set(id,new Element(id));return elements.get(id)},
  createElement(tag){return new Element(tag)},
  querySelectorAll(){return langButtons}
};
const ctx=vm.createContext({document,navigator:{}});
vm.runInContext(source,ctx);
const run=expression=>vm.runInContext(expression,ctx);
const el=id=>document.getElementById(id);
assert.equal(manifest.version,"0.1.7");
const gallery=fs.readFileSync(path.join(__dirname,"card-previews.html"),"utf8");
assert.ok(markup.includes('href="card-previews.html"'));
assert.ok(gallery.includes("Produkcja: Ezostylia · Właściciel: Ezostylia"));
for(const name of ["szeptuchy-mag.jpg","szeptuchy-gwiazda.jpg","szeptuchy-ksiezyc.jpg","wojownik-swiatla.jpg"]){assert.ok(gallery.includes("assets/card-previews/"+name));assert.ok(fs.statSync(path.join(__dirname,"assets/card-previews",name)).size<100000);}
assert.ok(fs.readFileSync(path.join(__dirname,"sitemap.xml"),"utf8").includes("/card-previews.html"));
assert.ok(gallery.includes('download>Pobierz JPG / Download'));
const expectedCredit={pl:"Produkcja: Ezostylia · Właściciel: Ezostylia",en:"Production: Ezostylia · Owner: Ezostylia",de:"Produktion: Ezostylia · Eigentümer: Ezostylia"};
assert.equal(manifest.tools.length,109);
assert.equal(new Set(manifest.tools.map(t=>t.id)).size,109);
assert.equal(JSON.stringify(run("TOOLS")),JSON.stringify(manifest.tools));
assert.equal(Object.keys(manifest.categories).length,12);
assert.equal(el("grid").children.length,109);
for(const tool of manifest.tools)for(const route of Object.values(tool.paths)){assert.match(route,/^\/[a-z0-9/-]+$/);assert.ok(!route.includes("//"));assert.ok(!route.startsWith("/admin"))}
langButtons[1].events.click();
assert.equal(document.documentElement.lang,"en");
el("filters").children[1].events.click();
assert.equal(el("grid").children.length,10);
el("search").value="Luna Live";el("search").events.input();
assert.equal(el("grid").children.length,1);
assert.equal(run('url(TOOLS[0],"en")'),"https://ezostylia.com/luna");
assert.equal(run('trackedUrl(TOOLS[0],"en")'),"https://ezostylia.com/luna?utm_source=github&utm_medium=referral&utm_campaign=ezostylia_connect&utm_content=luna");
assert.ok(!run('snippet(TOOLS[0],"en")').includes("utm_"));
const staticMarkup=markup.split("<script>")[0];
assert.equal((staticMarkup.match(/<article class="card">/g)||[]).length,109);
for(const tool of manifest.tools){const href=run("trackedUrl("+JSON.stringify(tool)+",\"pl\")").replaceAll("&","&amp;");assert.ok(staticMarkup.includes('href="'+href+'"'),"Missing static URL for "+tool.id);}
assert.ok(staticMarkup.includes('name="google-site-verification"'));
assert.ok(staticMarkup.includes('id="terms" href="https://github.com/Ezostylia/ezostylia-connect/blob/main/LICENSE.md"'));
assert.match(fs.readFileSync(path.join(__dirname,"LICENSE.md"),"utf8"),/Powered by Ezostylia\.com/);
for(const [i,language] of ["pl","en","de"].entries()){
  langButtons[i].events.click();
  el("filters").children[0].events.click();
  el("search").value="";el("search").events.input();
  assert.equal(el("grid").children.length,109);
  for(const [j,tool] of manifest.tools.entries()){
    const card=el("grid").children[j];const link=card.children[2].children[0];
    assert.equal(card.children[1].textContent,tool.title[language]);
    assert.equal(link.href,run("trackedUrl("+JSON.stringify(tool)+","+JSON.stringify(language)+")"));
    assert.ok(link.attributes["aria-label"].includes(tool.title[language]));
    const snippet=run("snippet("+JSON.stringify(tool)+","+JSON.stringify(language)+")");
    assert.ok(snippet.includes('href="https://ezostylia.com'+tool.paths[language]+'"'));
    assert.ok(snippet.includes("Powered by Ezostylia.com<br>"));
    assert.ok(snippet.endsWith(expectedCredit[language]+"</span></a>"));
    assert.ok(snippet.includes('rel="noopener noreferrer nofollow"'));
    assert.ok(!snippet.includes("utm_"));
  }
  assert.ok(el("seo").textContent.includes("Powered by Ezostylia.com"));
  assert.ok(el("terms").textContent.length>0);
  for(const [j,cat] of Object.keys(manifest.categories).entries()){
    el("filters").children[j+1].events.click();
    assert.equal(el("grid").children.length,manifest.tools.filter(t=>t.category===cat).length);
  }
}

assert.match(run('snippet(TOOLS[0],"en")'),/href="https:\/\/ezostylia.com\/luna"/);
assert.match(run('snippet(TOOLS[0],"en")'),/noopener noreferrer nofollow/);
assert.equal(run('escapeHTML("<&>")'),"&lt;&amp;&gt;");
el("search").value="not-a-result";el("search").events.input();
assert.equal(el("grid").children.length,0);assert.equal(el("empty").hidden,false);
el("search").value="";
langButtons[2].events.click();
el("filters").children[0].events.click();
assert.equal(el("grid").children.length,109);
assert.equal(document.documentElement.lang,"de");
(async()=>{await run('copyText(snippet(TOOLS[0],"pl"))');assert.equal(el("fallback").open,true);assert.match(el("fallbackCode").value,/Ezostylia/);el("closeDialog").events.click();assert.equal(el("fallback").open,false);assert.ok(!/\bfetch\(|<script\s+src=|\.innerHTML\s*=/.test(markup));console.log("PASS: 109 static cards, 327 language-specific links, 36 category filters, Google verification, source, producer and owner credits in all 327 snippets, localized reuse terms, search, labels, copy fallback, no network/innerHTML.")})().catch(err=>{console.error(err);process.exit(1)});
