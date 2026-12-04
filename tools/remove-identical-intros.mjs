#!/usr/bin/env node
// Narrow remediation: remove one exact repetition of a hero lead in the page body.
// No rewrite, location expansion, URL change, canonical or indexability change.
import fs from "node:fs";
import path from "node:path";
const ROOT=process.cwd();
const DOMAIN="https://floodedbasementremediationca.us";
const runDate="2026-12-04";
const isPage=p=>p==="index.html"||p.endsWith("/index.html");
const walk=p=>fs.readdirSync(p,{withFileTypes:true}).flatMap(e=>{
 if(e.name===".git"||e.name==="node_modules"||e.name===".seo-qa-results")return [];
 const f=path.join(p,e.name);return e.isDirectory()?walk(f):[f];
});
const pages=walk(ROOT).map(f=>path.relative(ROOT,f).split(path.sep).join("/")).filter(isPage);
const norm=s=>s.replace(/<[^>]*>/g," ").replace(/&amp;/g,"&").replace(/&nbsp;/g," ").replace(/\s+/g," ").trim();
const modified=[];
for(const file of pages){
 const original=fs.readFileSync(file,"utf8");
 const m=original.match(/(<main\b[^>]*>)([\s\S]*?)(<\/main>)/i);
 if(!m)continue;
 let body=m[2];
 const lead=body.match(/<p\b[^>]*class=["'][^"']*\blead\b[^"']*["'][^>]*>([\s\S]*?)<\/p>/i);
 if(!lead)continue;
 const text=norm(lead[1]);if(text.length<60)continue;
 const matches=[...body.matchAll(/<p\b([^>]*)>([\s\S]*?)<\/p>/gi)];
 const duplicates=matches.filter(x=>x.index>lead.index&&x.index-lead.index<6500&&!/\blead\b/i.test(x[1])&&norm(x[2])===text);
 if(!duplicates.length)continue;
 const first=duplicates[0];
 body=body.slice(0,first.index)+body.slice(first.index+first[0].length);
 const updated=original.replace(m[0],m[1]+body+m[3]);
 if(updated===original)throw Error("No source edit: "+file);
 fs.writeFileSync(file,updated,"utf8");
 modified.push(file);
}
const sm=fs.readFileSync("sitemap.xml","utf8");
let next=sm;
for(const file of modified){
 const route="/"+(file==="index.html"?"":file.slice(0,-"index.html".length));
 const u=DOMAIN+route;
 const escape=s=>s.replace(/[.*+?^$()|[\]{}\\]/g,"\\$&");
 const re=new RegExp("(<loc>"+escape(u)+"<\\/loc>)(?:<lastmod>[^<]+<\\/lastmod>)?");
 if(!re.test(next))throw Error("Sitemap URL missing: "+u);
 next=next.replace(re,"$1<lastmod>"+runDate+"</lastmod>");
}
if(modified.length)fs.writeFileSync("sitemap.xml",next,"utf8");
const report=["# Exact repeated page introductions removed","",
"Source cleanup date: "+runDate+". The script removes only a subsequent paragraph whose plain text exactly matches the same page's hero introduction and appears within its opening sections. It does not add or merge pages, change canonical tags, redirects, indexability, services, images or contact details.","",
"Page count: "+pages.length,
"Pages changed: "+modified.length,
"","## Changed HTML paths","",...modified.sort().map(p=>"- "+p),"",
"Unresolved issue: distinct location information, official evidence, shared body paragraphs and genuine business operations require separate research. Eliminating duplicate introductions does not close the scaled-content editorial audit.",""];
fs.mkdirSync(".github",{recursive:true});
fs.writeFileSync(".github/DUPLICATED_INTROS_REMEDIATED_2026-12-04.md",report.join("\n"),"utf8");
console.log("Identical lead/body paragraphs removed: "+modified.length+" of "+pages.length+" HTML pages.");
console.log("Sitemap lastmod updated for "+modified.length+" actual source edits.");
console.log("Sample paths: "+modified.slice(0,25).join(", "));
