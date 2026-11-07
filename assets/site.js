'use strict';
const toggle=document.querySelector('[data-mobile-toggle]');
if(toggle)toggle.addEventListener('click',()=>{
 const nav=document.querySelector('[data-nav]');const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));
});
for(const field of document.querySelectorAll('[data-directory-search]')){
 field.addEventListener('input',()=>{
 const term=field.value.trim().toLowerCase();let count=0;
 for(const el of document.querySelectorAll('[data-directory-item]')){let show=el.textContent.toLowerCase().includes(term);el.classList.toggle('hide',!show);if(show)count++;}
 const counter=document.querySelector('[data-directory-count]');if(counter)counter.textContent=count+' locations';
 });
}

// Client-side location finder: the visible directories remain crawlable HTML.
let _coverageCache=null;
async function coverageSearch(widget){
 const input=widget.querySelector('[data-coverage-input]');const result=widget.querySelector('[data-coverage-result]');
 const q=input.value.trim().toLowerCase();if(!q){result.textContent='Enter a California city or five-digit ZIP code.';return;}
 try{if(!_coverageCache){const r=await fetch('/assets/coverage-directory.json');if(!r.ok)throw new Error('Directory unavailable');_coverageCache=await r.json();}
 const matches=_coverageCache.filter(x=>x.name.toLowerCase().includes(q)||x.zips.some(z=>z.includes(q))).slice(0,12);
 if(!matches.length){result.textContent='No matching city or ZIP was found in the approved client list. Call to check your address.';return;}
 result.replaceChildren();for(const x of matches){const line=document.createElement('div');line.className='lookup-result-line';const a=document.createElement(x.url?'a':'span');a.textContent=x.name+' — '+x.county+' County';if(x.url)a.href=x.url;line.append(a);const z=document.createElement('small');z.textContent=' ZIP '+x.zips.join(', ')+(x.url?' • View location guide':' • Planned for a later batch; call for address verification');line.append(z);result.append(line);}
 }catch(e){result.textContent='The directory could not load. Browse the city list or call the number above.';}
}
for(const el of document.querySelectorAll('[data-coverage-widget]')){const input=el.querySelector('[data-coverage-input]');const button=el.querySelector('[data-coverage-button]');button.addEventListener('click',()=>coverageSearch(el));input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();coverageSearch(el);}});}
for(const field of document.querySelectorAll('[data-directory-enhanced-item]')){field.setAttribute('title','Open local service-area guide');}
