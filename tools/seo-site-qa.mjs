#!/usr/bin/env node
// Dependency-free source-level QA for the static California restoration website.
// Reports potential problems without changing, deleting or deindexing any page.
import fs from "node:fs";
import path from "node:path";

const ROOT=process.cwd();
const DOMAIN="https://floodedbasementremediationca.us";
const OUT=path.join(ROOT,".seo-qa-results");
const walk=(dir)=>fs.readdirSync(dir,{withFileTypes:true}).flatMap((e)=>{
  if(e.name===".git"||e.name==="node_modules"||e.name===".seo-qa-results")return [];
  const p=path.join(dir,e.name);
  return e.isDirectory()?walk(p):[p];
});
const allFiles=walk(ROOT).map(x=>path.relative(ROOT,x).split(path.sep).join("/"));
const files=new Set(allFiles);
const pages=allFiles.filter(x=>x==="index.html"||x.endsWith("/index.html")).sort();
const sitemap=fs.readFileSync("sitemap.xml","utf8");
const urls=Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g),x=>x[1]);
const urlSet=new Set(urls);

const coverage=JSON.parse(fs.readFileSync("assets/coverage-directory.json","utf8"));
const slugify=x=>x.normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/&/g," and ").replace(/[’']/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const knownCities=new Set(pages.filter(p=>p.startsWith("cities/")&&p!=="cities/index.html"));
const invalidCoverageUrls=coverage.filter(x=>x.url&&!knownCities.has(x.url.replace(/^\/+/,"")+"index.html")).map(x=>({name:x.name,url:x.url}));
const missingPublishedCoverage=coverage.filter(x=>!x.url&&knownCities.has("cities/"+(x.name==="Tulare"?"tulare-city":slugify(x.name))+"/index.html")).map(x=>x.name);
const approvedRoutes=new Set(coverage.map(x=>x.url).filter(Boolean).map(x=>x.replace(/^\/+/,"")+"index.html"));
const unapprovedCityPaths=[...knownCities].filter(p=>!approvedRoutes.has(p));
const coverageReport={approvedNames:coverage.length,approvedUniqueZips:new Set(coverage.flatMap(x=>x.zips)).size,linkedPublishedCount:coverage.filter(x=>x.url).length,unpublishedApprovedCount:coverage.filter(x=>!x.url).length,invalidCoverageUrls,missingPublishedCoverage,unapprovedCityPaths};

const decode=(s)=>s.replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&nbsp;/g," ").replace(/&lt;/g,"<").replace(/&gt;/g,">");
const strip=(s)=>decode(s.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi," ").replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi," ").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim());
const records=[];
const duplicatedParagraphs=new Map();
const issueTotals={};
const warningsTotals={};
const bump=(set,x)=>{set[x]=(set[x]||0)+1};
for(const file of pages){
  const html=fs.readFileSync(file,"utf8");
  const route="/"+(file==="index.html"?"":file.slice(0,-"index.html".length));
  const url=DOMAIN+route;
  const title=decode((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)||[])[1]||"").trim();
  const canonical=(html.match(/<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)/i)||html.match(/<link\b[^>]*href=["']([^"']+)["'][^>]*rel=["']canonical["']/i)||[])[1]||"";
  const metaDescription=(html.match(/<meta\b[^>]*name=["']description["'][^>]*content=["']([^"']+)/i)||html.match(/<meta\b[^>]*content=["']([^"']+)["'][^>]*name=["']description["']/i)||[])[1]||"";
  const main=(html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)||[])[1]||"";
  const heading=strip((html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)||[])[1]||"");
  const type=file==="index.html"?"homepage":file.split("/")[0];
  const words=strip(main).split(/\s+/).filter(Boolean).length;
  const issues=[],warnings=[],missingLinks=[];
  if((html.match(/<h1\b/gi)||[]).length!==1)issues.push("h1-count");
  if((html.match(/<main\b/gi)||[]).length!==1)issues.push("main-count");
  if(!title)issues.push("missing-title");
  if(!metaDescription)warnings.push("missing-description");
  if(!canonical||decode(canonical)!==url)issues.push("canonical-mismatch");
  if(!urlSet.has(url))issues.push("missing-from-sitemap");
  if(/<meta\b[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html))issues.push("noindex");
  if(!/<meta\b[^>]*name=["']viewport["']/i.test(html))warnings.push("missing-viewport");
  if(/\{services_block\(|\{[a-z_]+\([^}]*\)\}/i.test(main))issues.push("unrendered-template-code");
  if(html.includes("—"))warnings.push("em-dash");
  const scripts=Array.from(html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi),x=>x[1]);
  if(!scripts.length)warnings.push("no-json-ld");
  for(const s of scripts){try{JSON.parse(s)}catch{issues.push("invalid-json-ld")}}
  for(const link of html.matchAll(/\bhref=["']([^"'#]+)(?:#[^"']*)?["']/gi)){
    let target=decode(link[1]).split("?")[0];
    if(!target.startsWith("/")||target.startsWith("//"))continue;
    try{target=decodeURIComponent(target)}catch{}
    const relative=target.replace(/^\/+/,"");
    const candidate=relative===""?"index.html":(relative.endsWith("/")?relative+"index.html":relative);
    if(files.has(candidate)||files.has(candidate+"/index.html"))continue;
    missingLinks.push(target);
  }
  if(missingLinks.length){issues.push("broken-internal-link");}
  const localParagraphs=Array.from(main.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi),x=>strip(x[1])).filter(x=>x.length>=85);
  const distinct=new Set(localParagraphs);
  if(distinct.size<localParagraphs.length)warnings.push("repeated-paragraph-within-page");
  const lead=strip((main.match(/<p\b[^>]*class=["'][^"']*\blead\b[^"']*["'][^>]*>([\s\S]*?)<\/p>/i)||[])[1]||"");
  if(lead&&localParagraphs.filter(p=>p===lead).length>1)warnings.push("duplicated-intro");
  for(const p of distinct){if(p.length<115)continue;const key=p.replace(/\s+/g," ").trim();if(!duplicatedParagraphs.has(key))duplicatedParagraphs.set(key,[]);duplicatedParagraphs.get(key).push(route);}
  if((type==="cities"||type==="neighborhoods"||type==="counties")&&words<1000)warnings.push("short-local-page-review");
  if((type==="cities"||type==="neighborhoods")&&words>0&&/the remediation work is the same across california/i.test(main))warnings.push("generic-local-language");
  if(/in (?:Diego Bankers Hill|Angeles Pico Robertson)\b/i.test(main))warnings.push("location-name-artifact");
  if(/a (?:Acampo|El Cerrito|Eastside|Upland)\b/i.test(main))warnings.push("article-grammar-review");
  for(const i of new Set(issues))bump(issueTotals,i);
  for(const w of new Set(warnings))bump(warningsTotals,w);
  records.push({route,file,type,title,heading,canonical,words,issues:[...new Set(issues)],warnings:[...new Set(warnings)],missingLinks:[...new Set(missingLinks)]});
}
const sitemapDuplicates=urls.length-urlSet.size;
const sitemapOrphans=urls.filter(u=>!files.has(u===DOMAIN+"/"?"index.html":u.slice(DOMAIN.length).replace(/^\/+/,"")+"index.html"));
const repeats=[...duplicatedParagraphs.entries()].filter(([,v])=>v.length>=5).sort((a,b)=>b[1].length-a[1].length).slice(0,70).map(([text,routes])=>({pages:routes.length,text:text.slice(0,260),exampleRoutes:routes.slice(0,8)}));
const count=Object.values(issueTotals).reduce((a,b)=>a+b,0);
const summary={date:"2026-12-04",source:"GitHub checkout, static HTML only",pageCount:pages.length,sitemapUrlCount:urls.length,sitemapDuplicateCount:sitemapDuplicates,sitemapOrphans:sitemapOrphans.slice(0,100),criticalIssueInstances:count,issueTotals,warningsTotals,mostReusedParagraphs:repeats,coverageDirectory:coverageReport,records};
fs.mkdirSync(OUT,{recursive:true});
fs.writeFileSync(path.join(OUT,"report.json"),JSON.stringify(summary,null,2));
const csvEscape=x=>'"'+String(x).replace(/"/g,'""')+'"';
const header=["path","type","words","title","h1","issues","warnings","broken_links"];
const csv=[header.join(",")].concat(records.map(r=>[r.file,r.type,r.words,r.title,r.heading,r.issues.join(";"),r.warnings.join(";"),r.missingLinks.join(";")].map(csvEscape).join(","))).join("\n");
fs.writeFileSync(path.join(OUT,"pages.csv"),csv+"\n");
const markdown=["# California site source QA","", "This automated check reads static source files. It does not check deployed HTTP responses, live indexing, real business coverage, or text accuracy.","","- Pages checked: "+pages.length,"- Sitemap URLs: "+urls.length,"- Duplicate sitemap entries: "+sitemapDuplicates,"- Sitemap targets missing HTML files: "+sitemapOrphans.length,"- Critical issue instances: "+count,"","## Critical issue counts",...Object.entries(issueTotals).map(([k,v])=>"- "+k+": "+v),"","## Editorial review signals",...Object.entries(warningsTotals).map(([k,v])=>"- "+k+": "+v),"","## Repeated paragraphs across pages",...repeats.slice(0,20).map(x=>"- "+x.pages+" pages: "+x.text),"","## First affected pages",...records.filter(r=>r.issues.length||r.warnings.length).slice(0,120).map(r=>"- "+r.route+" ["+[...r.issues,...r.warnings].join(", ")+"]")];
fs.writeFileSync(path.join(OUT,"summary.md"),markdown.join("\n")+"\n");
console.log(markdown.slice(0,markdown.indexOf("## First affected pages")).join("\n"));
console.log("Coverage directory parity: "+JSON.stringify(coverageReport));
console.log("Potential unrendered templates: "+JSON.stringify(records.filter(r=>r.issues.includes("unrendered-template-code")).map(r=>r.file)));
console.log("Missing JSON-LD examples: "+JSON.stringify(records.filter(r=>r.warnings.includes("no-json-ld")).map(r=>r.file)));
console.log("Editorial grammar and punctuation examples: "+JSON.stringify(records.filter(r=>r.warnings.some(w=>["article-grammar-review","em-dash"].includes(w))).map(r=>({path:r.file,flags:r.warnings})).slice(0,40)));

if(sitemapDuplicates||sitemapOrphans.length||count||invalidCoverageUrls.length||missingPublishedCoverage.length){console.error("Source QA found critical issues; see uploaded report artifact.");process.exitCode=1;}
