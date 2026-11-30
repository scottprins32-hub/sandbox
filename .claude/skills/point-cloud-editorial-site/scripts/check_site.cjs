#!/usr/bin/env node
// Checks a point-cloud editorial page without a web server: Playwright answers http://site.test/ from ROOT.
//   node check_site.cjs ROOT PAGE OUTDIR        e.g. node check_site.cjs ./ index.html ./shots
// Writes screenshots (hero at three scroll points, every section, phone top and mid) and prints:
// console errors, the morph value at each scroll point (expects 0 -> ~0.5 -> 1), horizontal overflow at 390 px,
// and images that failed to load. Exit code 1 on any error, overflow, missing image or a morph that does not move.
// Needs the preinstalled Playwright and its Chromium (SwiftShader WebGL works headless).
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const [root,pagePath,out]=process.argv.slice(2);
if(!root||!pagePath||!out){console.error('usage: node check_site.cjs ROOT PAGE OUTDIR');process.exit(2);}
fs.mkdirSync(out,{recursive:true});
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp','.mp4':'video/mp4','.webm':'video/webm','.glb':'model/gltf-binary','.json':'application/json'};
(async()=>{const br=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});let bad=false;
async function open(w,h){const p=await br.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push('page: '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text());});
 await p.route('http://site.test/**',r=>{const f=path.join(root,decodeURIComponent(new URL(r.request().url()).pathname));if(!fs.existsSync(f)||fs.statSync(f).isDirectory())return r.fulfill({status:404});r.fulfill({status:200,contentType:types[path.extname(f).toLowerCase()]||'application/octet-stream',body:fs.readFileSync(f)});});
 await p.goto('http://site.test/'+pagePath);await p.waitForTimeout(3500);return [p,errs];}
const [p,errs]=await open(1440,900);const hasMorph=await p.evaluate(()=>!!(window.__pc||window.__mp));
const morph=()=>p.evaluate(()=>(window.__pc||window.__mp).morph());
const H=await p.evaluate(()=>{const h=document.getElementById('hero');return h?h.offsetHeight-innerHeight:0;});const ms=[];
for(const [name,f] of [['hero0',0],['hero1',.45],['hero2',.95]]){await p.evaluate(y=>scrollTo(0,y),H*f);await p.waitForTimeout(1400);if(hasMorph)ms.push(+(await morph()).toFixed(2));await p.screenshot({path:path.join(out,name+'.png')});}
const ids=await p.evaluate(()=>[...document.querySelectorAll('main section[id]')].map(s=>s.id).filter(id=>id!=='hero'));
for(const id of ids){await p.evaluate(id=>document.getElementById(id).scrollIntoView(),id);await p.waitForTimeout(400);await p.screenshot({path:path.join(out,'sec-'+id+'.png')});}
const broken=await p.evaluate(()=>[...document.images].filter(i=>!(i.complete&&i.naturalWidth)).map(i=>i.getAttribute('src').slice(0,80)));
console.log('morph at 0 / 45 / 95 % of the hero:',hasMorph?ms.join(' / '):'no window.__pc');
if(hasMorph&&!(ms[0]<.05&&ms[2]>.95)){console.log('FAIL morph does not run from 0 to 1');bad=true;}
if(broken.length){console.log('FAIL images not loaded:',broken);bad=true;}
const [q,errs2]=await open(390,844);await q.screenshot({path:path.join(out,'phone0.png')});
await q.evaluate(()=>{const h=document.getElementById('hero');scrollTo(0,h?h.offsetHeight*.9-innerHeight:innerHeight);});await q.waitForTimeout(1400);await q.screenshot({path:path.join(out,'phone1.png')});
const over=await q.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
if(over>0){console.log('FAIL horizontal overflow at 390 px:',over,'px');bad=true;}
const all=[...errs,...errs2];if(all.length){console.log('FAIL errors:\n  '+all.join('\n  '));bad=true;}
console.log(bad?'FAILED':'OK','· screenshots in',out);await br.close();process.exit(bad?1:0);})();
