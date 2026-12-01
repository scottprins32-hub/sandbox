#!/usr/bin/env node
// Does the first screen answer a recruiter's four questions? Checks elements marked data-hero="name|role|proof|next".
//   node check_hero.cjs ROOT PAGE [OUTDIR]        (no web server: Playwright answers http://hero.test/ from ROOT)
// For a desktop (1440x900) and a phone (390x844) viewport, each of the four must exist, be visible, lie within the first
// screen with at least 60% of its text fully visible, not be covered by something else, and be big enough to read (name >= 28 px desktop / 24 px phone, others >= 13 px).
// Also fails on console errors and horizontal overflow. Exit code 1 on any failure. Screenshots of the first screen.
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const [root,pagePath,out]=process.argv.slice(2);
if(!root||!pagePath){console.error('usage: node check_hero.cjs ROOT PAGE [OUTDIR]');process.exit(2);}
if(out)fs.mkdirSync(out,{recursive:true});
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp','.mp4':'video/mp4','.webm':'video/webm'};
const Q={name:'Who are you?',role:'What do you do?',proof:'What have you done?',next:'Why keep scrolling?'};
(async()=>{const br=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});let bad=false;
for(const [label,w,h,minName] of [['desktop',1440,900,28],['phone',390,844,24]]){
 const p=await br.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
 await p.route('http://hero.test/**',r=>{const f=path.join(root,decodeURIComponent(new URL(r.request().url()).pathname));if(!fs.existsSync(f)||fs.statSync(f).isDirectory())return r.fulfill({status:404});r.fulfill({status:200,contentType:types[path.extname(f).toLowerCase()]||'application/octet-stream',body:fs.readFileSync(f)});});
 await p.goto('http://hero.test/'+pagePath);await p.waitForTimeout(1500);
 const res=await p.evaluate(({minName})=>{const out={};for(const k of ['name','role','proof','next']){const el=document.querySelector('[data-hero="'+k+'"]');
   if(!el){out[k]={ok:false,why:'missing data-hero="'+k+'"'};continue;}
   const r=el.getBoundingClientRect(),cs=getComputedStyle(el);const vis=r.width>0&&r.height>0&&cs.visibility!=='hidden'&&+cs.opacity>0.05;
   const inView=r.top>=0&&r.top<innerHeight-12&&r.left<innerWidth&&r.right>0;
   // covered? sample a few points inside the element
   const pts=[[.5,.5],[.15,.3],[.85,.7]].map(([a,b])=>[r.left+r.width*a,Math.min(innerHeight-2,r.top+Math.min(r.height,innerHeight-r.top)*b)]);
   const covered=pts.filter(([x,y])=>{const hit=document.elementFromPoint(x,y);return hit&&!(el.contains(hit)||hit.contains(el));}).length===pts.length;
   const sizes=[el,...el.querySelectorAll('*')].filter(e=>[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())).map(e=>parseFloat(getComputedStyle(e).fontSize));
   const fs=sizes.length?Math.max(...sizes):0,minFs=k==='name'?minName:13;
   // how much of the element's text is fully on the first screen (a proof row cut off at the fold does not count)
   const texts=[el,...el.querySelectorAll('*')].filter(e=>[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()));
   const shown=texts.filter(e=>{const q=e.getBoundingClientRect();return q.bottom<=innerHeight&&q.top>=0;}).length,share=texts.length?shown/texts.length:0;
   const why=[!vis&&'not visible',vis&&!inView&&'below the first screen (top '+Math.round(r.top)+' px)',vis&&inView&&share<.6&&'only '+Math.round(share*100)+'% of its text is on the first screen',covered&&'covered by another element',fs&&fs<minFs&&'text '+fs+' px < '+minFs].filter(Boolean);
   out[k]={ok:!why.length,why:why.join(', '),top:Math.round(r.top),fs};}
  out._over=document.documentElement.scrollWidth-innerWidth;return out;},{minName});
 console.log('\n'+label+' '+w+'x'+h);for(const k of Object.keys(Q)){const r=res[k];console.log('  '+(r.ok?'ok  ':'FAIL')+' '+Q[k].padEnd(22)+(r.ok?'top '+r.top+' px, text '+r.fs+' px':r.why));if(!r.ok)bad=true;}
 if(res._over>0){console.log('  FAIL horizontal overflow '+res._over+' px');bad=true;}
 if(errs.length){console.log('  FAIL errors: '+errs.join(' | '));bad=true;}
 if(out)await p.screenshot({path:path.join(out,path.basename(pagePath,'.html')+'-'+label+'.png')});await p.close();}
console.log('\n'+(bad?'FAILED':'OK: all four questions are answered on the first screen'));await br.close();process.exit(bad?1:0);})();
