#!/usr/bin/env node
// Pre-launch check for a website: crawls internal pages and checks what an AI-built site most often ships without.
//   node launch_check.cjs SITE [--start index.html] [--max 25] [--out DIR] [--domain https://your-domain]
// SITE is a folder (served without a web server: Playwright answers http://site.test/ from it, and a missing path gets
// 404.html with status 404, as Netlify, Vercel and GitHub Pages do) or an http(s) URL of a live site.
// Prints PASS / WARN / FAIL per check, writes OUT/launch-report.json (and phone screenshots), exits 1 on any FAIL.
// Needs Node and Playwright with its Chromium.
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const args=process.argv.slice(2);const opt=(n,d)=>{const i=args.indexOf('--'+n);return i<0?d:args[i+1];};
const SITE=args[0];if(!SITE){console.error('usage: node launch_check.cjs SITE [--start index.html] [--max 25] [--out DIR]');process.exit(2);}
const LIVE=/^https?:\/\//.test(SITE),MAX=+opt('max',25),OUT=opt('out',null),DOMAIN=opt('domain',null);  // folder mode: --domain https://example.com maps that origin onto the folder
const ORIGIN=LIVE?new URL(SITE).origin:'http://site.test',START=LIVE?SITE:ORIGIN+'/'+opt('start','index.html');
const TYPES={'.html':'text/html','.htm':'text/html','.css':'text/css','.js':'text/javascript','.mjs':'text/javascript','.json':'application/json','.xml':'application/xml','.txt':'text/plain','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.avif':'image/avif','.gif':'image/gif','.ico':'image/x-icon','.woff2':'font/woff2','.webmanifest':'application/manifest+json','.mp4':'video/mp4','.webm':'video/webm'};
// Trackers that set cookies or identify visitors (need consent in the EU), and cookieless ones that usually do not.
const TRACKERS=[['Google Analytics / Tag Manager',/google-analytics\.com|googletagmanager\.com|gtag\/js/],['Meta Pixel',/connect\.facebook\.net|facebook\.com\/tr/],['Hotjar',/hotjar\.com/],['Microsoft Clarity',/clarity\.ms/],['TikTok Pixel',/analytics\.tiktok\.com/],['LinkedIn Insight',/snap\.licdn\.com|px\.ads\.linkedin\.com/],['Google Ads',/googleadservices\.com|doubleclick\.net/]];
const COOKIELESS=[['Plausible',/plausible\.io/],['Fathom',/usefathom\.com|cdn\.usefathom/],['Umami',/umami\.is|\/umami\.js/],['Simple Analytics',/simpleanalyticscdn\.com/],['Pirsch',/pirsch\.io/]];
const TRACK_COOKIES=/^(_ga|_gid|_gat|_gcl|_fbp|_fbc|_hj|_clck|_clsk|_tt_|_ttp|li_|lidc|bcookie|IDE|test_cookie)/;
const results=[];const add=(level,check,msg,where)=>results.push({level,check,msg,where:where||''});

(async()=>{const br=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const ctx=await br.newContext({viewport:{width:1440,height:900},ignoreHTTPSErrors:false});
const bytes={},external=new Set();
async function wire(page){
 if(!LIVE)await page.route('**/*',async r=>{const u=new URL(r.request().url());
   const own=u.origin===ORIGIN||(DOMAIN&&u.origin===new URL(DOMAIN).origin);   // --domain: the site's own absolute URLs come from the folder
   if(!own){external.add(u.href);return r.fulfill({status:204,body:""});}   // folder mode: record third parties, answer empty, never fetch
   let rel=decodeURIComponent(u.pathname);if(rel.endsWith('/'))rel+='index.html';let f=path.join(SITE,rel);
   if(!fs.existsSync(f)&&fs.existsSync(f+'.html'))f+='.html';
   if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){const nf=path.join(SITE,'404.html');
     return r.fulfill({status:404,contentType:'text/html',body:fs.existsSync(nf)?fs.readFileSync(nf):'Not Found'});}
   const body=fs.readFileSync(f);bytes[u.href]=body.length;r.fulfill({status:200,contentType:TYPES[path.extname(f).toLowerCase()]||'application/octet-stream',body});});
 else page.on('response',async res=>{try{const u=res.url();if(new URL(u).origin!==ORIGIN)external.add(u);const h=await res.headerValue('content-length');if(h)bytes[u]=+h;else if(res.request().resourceType()==='image'){const b=await res.body();bytes[u]=b.length;}}catch(e){}});}
const fetchText=async(u)=>{const p=await ctx.newPage();await wire(p);try{const r=await p.goto(u);const t=r?await r.text():'';const s=r?r.status():0;await p.close();return {status:s,text:t};}catch(e){await p.close();return {status:0,text:''};}};

// ---------- crawl ----------
const queue=[START],seen=new Set(),pages=[];
while(queue.length&&pages.length<MAX){const url=queue.shift().split('#')[0];if(seen.has(url))continue;seen.add(url);
 const p=await ctx.newPage();await wire(p);const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
 let res;try{res=await p.goto(url,{waitUntil:'load',timeout:30000});}catch(e){add('FAIL','page loads','could not load: '+e.message.split('\n')[0],url);await p.close();continue;}
 await p.waitForTimeout(600);const status=res?res.status():0;
 const info=await p.evaluate(()=>{const q=s=>document.querySelector(s),m=n=>q(`meta[name="${n}"]`)?.content?.trim()||'',og=n=>q(`meta[property="og:${n}"]`)?.content?.trim()||'';
  const imgs=[...document.images].map(i=>({src:i.currentSrc||i.src,alt:i.getAttribute('alt'),role:i.getAttribute('role'),hidden:i.closest('[aria-hidden="true"]')!=null,nw:i.naturalWidth,w:i.getBoundingClientRect().width,ok:i.complete&&i.naturalWidth>0}));
  const links=[...document.querySelectorAll('a[href]')].map(a=>({href:a.href,text:(a.textContent||'').trim().toLowerCase(),aria:(a.getAttribute('aria-label')||'').toLowerCase()}));
  const fields=[...document.querySelectorAll('input,select,textarea')].filter(e=>!['hidden','submit','button','reset','image'].includes(e.type));
  const unlabeled=fields.filter(e=>!(e.labels&&e.labels.length)&&!e.getAttribute('aria-label')&&!e.getAttribute('aria-labelledby')&&!e.title).map(e=>e.name||e.id||e.type);
  const icons=[...document.querySelectorAll('link[rel~="icon"],link[rel="apple-touch-icon"]')].map(l=>({rel:l.rel,href:l.href}));
  const vis=el=>{const r=el.getBoundingClientRect(),cs=getComputedStyle(el);return r.width>0&&r.height>0&&r.top<innerHeight&&r.bottom>0&&cs.visibility!=='hidden'&&+cs.opacity>0.05;};
  const ctas=[...document.querySelectorAll('a[href],button,[role="button"],input[type="submit"]')].filter(vis).filter(el=>{const cs=getComputedStyle(el);const bg=cs.backgroundColor;return (bg&&bg!=='rgba(0, 0, 0, 0)'&&bg!=='transparent')||parseFloat(cs.borderTopWidth)>0||/btn|button|cta/i.test(el.className);}).length;
  const text=document.body?document.body.innerText:'';
  return {title:document.title.trim(),desc:m('description'),ogTitle:og('title'),ogDesc:og('description'),ogImage:og('image'),canonical:q('link[rel="canonical"]')?.href||'',lang:document.documentElement.lang,
   viewport:m('viewport'),h1:document.querySelectorAll('h1').length,imgs,links,unlabeled,forms:document.forms.length,icons,ctas,
   mailto:!!q('a[href^="mailto:"]'),tel:!!q('a[href^="tel:"]'),email:/[\w.+-]+@[\w-]+\.[\w.]+/.test(text),address:!!q('address'),
   consent:/cookie|cookies|toestemming|consent|privacy settings|cookie settings/i.test(text)&&!!document.querySelector('button,[role="button"]'),
   mixed:location.protocol==='https:'?[...document.querySelectorAll('[src^="http:"],link[href^="http:"]')].map(e=>e.getAttribute('src')||e.getAttribute('href')).slice(0,3):[]};});
 const cookiesNow=(await ctx.cookies()).map(c=>c.name);
 // phone width: overflow and first-screen action
 await p.setViewportSize({width:390,height:844});await p.waitForTimeout(300);
 const phone=await p.evaluate(()=>({over:document.documentElement.scrollWidth-innerWidth,ctas:[...document.querySelectorAll('a[href],button,[role="button"],input[type="submit"]')].filter(el=>{const r=el.getBoundingClientRect(),cs=getComputedStyle(el);const bg=cs.backgroundColor;return r.width>0&&r.top<innerHeight&&r.bottom>0&&((bg&&bg!=='rgba(0, 0, 0, 0)')||parseFloat(cs.borderTopWidth)>0||/btn|button|cta/i.test(el.className));}).length}));
 if(OUT){fs.mkdirSync(OUT,{recursive:true});await p.screenshot({path:path.join(OUT,'phone-'+(pages.length+1)+'.png')});}
 pages.push({url,status,errs,info,phone,cookiesNow});
 for(const l of info.links){try{const u=new URL(l.href);if(u.origin===ORIGIN&&!/\.(pdf|zip|png|jpe?g|webp|svg|mp4)$/i.test(u.pathname)){const clean=u.origin+u.pathname;if(!seen.has(clean))queue.push(clean);}}catch(e){}}
 await p.close();}
if(!pages.length){console.log('No page could be loaded.');process.exit(1);}

// ---------- per-page checks ----------
const titles={},descs={};
const live=pages.filter(p=>p.status<400);
for(const pg of live){const i=pg.info,u=pg.url.replace(ORIGIN,'')||'/';
 if(!i.title)add('FAIL','meta title','missing <title>',u);else{if(i.title.length<10||i.title.length>65)add('WARN','meta title',`length ${i.title.length} (aim for 10 to 60)`,u);(titles[i.title]=titles[i.title]||[]).push(u);}
 if(!i.desc)add('FAIL','meta description','missing',u);else{if(i.desc.length<50||i.desc.length>165)add('WARN','meta description',`length ${i.desc.length} (aim for 50 to 160)`,u);(descs[i.desc]=descs[i.desc]||[]).push(u);}
 if(!i.ogImage)add('FAIL','open graph image','missing og:image',u);
 if(!i.ogTitle||!i.ogDesc)add('WARN','open graph text','og:title or og:description missing (shares fall back to the page title)',u);
 if(!i.viewport)add('FAIL','mobile viewport','missing <meta name="viewport">',u);
 if(!i.lang)add('FAIL','language','missing <html lang>',u);
 if(!i.canonical)add('WARN','canonical','no <link rel="canonical">',u);
 if(i.h1!==1)add('WARN','headings',`${i.h1} <h1> elements (one per page)`,u);
 if(!i.icons.length)add('FAIL','favicon','no <link rel="icon">',u);
 const noAlt=i.imgs.filter(m=>m.alt===null&&!m.hidden&&m.role!=='presentation');if(noAlt.length)add('FAIL','alt text',`${noAlt.length} image(s) without an alt attribute: ${noAlt.slice(0,3).map(m=>m.src.split('/').pop()).join(', ')}`,u);
 const emptyAlt=i.imgs.filter(m=>m.alt==='' && m.w>200);if(emptyAlt.length)add('WARN','alt text',`${emptyAlt.length} large image(s) with alt="" (fine only if purely decorative)`,u);
 const broken=i.imgs.filter(m=>!m.ok);if(broken.length)add('FAIL','images load',`${broken.length} image(s) did not load`,u);
 for(const m of i.imgs){const b=bytes[m.src];if(b>1024*1024)add('FAIL','image weight',`${m.src.split('/').pop()} is ${(b/1048576).toFixed(1)} MB`,u);else if(b>300*1024)add('WARN','image weight',`${m.src.split('/').pop()} is ${Math.round(b/1024)} KB (compress, or use WebP/AVIF)`,u);
   if(m.nw&&m.w&&m.nw>m.w*2.5&&m.nw>1200)add('WARN','image size',`${m.src.split('/').pop()} is ${m.nw}px wide, shown at ${Math.round(m.w)}px (serve srcset)`,u);}
 if(pg.phone.over>0)add('FAIL','mobile overflow',`scrolls sideways by ${pg.phone.over}px at 390px width`,u);
 if(i.ctas===0)add('WARN','CTA above the fold','no button-like link or button on the first desktop screen',u);
 if(pg.phone.ctas===0)add('WARN','CTA on mobile','no button-like action on the first phone screen',u);
 if(i.unlabeled.length)add('FAIL','form labels',`${i.unlabeled.length} field(s) without a label: ${i.unlabeled.slice(0,3).join(', ')}`,u);
 if(i.mixed.length)add('FAIL','mixed content',`http:// resources on an https page: ${i.mixed.join(', ')}`,u);
 if(pg.errs.length)add('FAIL','console errors',pg.errs.slice(0,2).join(' | '),u);}
const PAGE_CHECKS=['meta title','meta description','open graph image','mobile viewport','language','favicon','alt text','images load','image weight','mobile overflow','form labels','console errors','mixed content'];
for(const c of PAGE_CHECKS)if(!results.some(r=>r.check===c&&r.level==='FAIL'))add('PASS',c,`no failures on ${live.length} page(s)`+(results.some(r=>r.check===c)?' (see warnings)':''));
for(const [t,us] of Object.entries(titles))if(us.length>1)add('WARN','unique titles',`"${t.slice(0,40)}" used on ${us.length} pages`,us.join(' '));
for(const [d,us] of Object.entries(descs))if(us.length>1)add('WARN','unique descriptions',`same description on ${us.length} pages`,us.join(' '));

// ---------- site-level checks ----------
const nf=await fetchText(ORIGIN+'/this-page-should-not-exist-'+Date.now());
if(nf.status!==404)add('FAIL','404 page',`a missing page returns status ${nf.status}, not 404`);
else if(nf.text.length<300||/^not found$/i.test(nf.text.trim()))add('FAIL','404 page','missing pages get a bare server error, not a custom 404 page with a way back');
else add('PASS','404 page','custom page with status 404');
const robots=await fetchText(ORIGIN+'/robots.txt');
if(robots.status!==200)add('FAIL','robots.txt','missing');else{if(/^\s*Disallow:\s*\/\s*$/mi.test(robots.text)&&/User-agent:\s*\*/i.test(robots.text))add('FAIL','robots.txt','blocks the whole site (Disallow: /)');else add('PASS','robots.txt','present');if(!/sitemap:/i.test(robots.text))add('WARN','robots.txt','does not point to the sitemap');}
const sm=await fetchText(ORIGIN+'/sitemap.xml');
if(sm.status!==200)add('FAIL','sitemap.xml','missing');else{const locs=(sm.text.match(/<loc>/g)||[]).length;add(locs?'PASS':'FAIL','sitemap.xml',locs?`${locs} URL(s)`:'has no <loc> entries');}
const icon=pages[0].info.icons;if(icon.length){const apple=icon.some(i=>/apple-touch-icon/.test(i.rel));if(!apple)add('WARN','favicon set','no apple-touch-icon (home-screen icon on iPhone)');
 for(const i of icon.slice(0,3)){if(i.href.startsWith('data:')){if(/^data:,?$/.test(i.href))add('WARN','favicon set','the icon is an empty data: URL');continue;}const r=await fetchText(i.href);if(r.status!==200)add('FAIL','favicon set',`${i.href.replace(ORIGIN,'')} returns ${r.status}`);}}
const ogs=[...new Set(pages.map(p=>p.info.ogImage).filter(Boolean))];for(const o of ogs.slice(0,3)){const abs=new URL(o,ORIGIN).href;if(!/^https?:\/\//.test(o))add('WARN','open graph image',`og:image "${o}" is relative; use an absolute URL`);const r=await fetchText(abs);if(r.status!==200)add('FAIL','open graph image',`${o} returns ${r.status}`);}
const allLinks=pages.flatMap(p=>p.info.links);
const has=re=>allLinks.some(l=>re.test(l.href)||re.test(l.text)||re.test(l.aria));
add(has(/privacy|privacybeleid|privacyverklaring|datenschutz/i)?'PASS':'FAIL','privacy policy',has(/privacy|privacybeleid|privacyverklaring|datenschutz/i)?'linked':'no link to a privacy page found');
add(has(/terms|voorwaarden|conditions|agb/i)?'PASS':'WARN','terms page',has(/terms|voorwaarden|conditions|agb/i)?'linked':'no link to terms found (needed if you sell or take bookings)');
const contact=pages.some(p=>p.info.mailto||p.info.tel||p.info.email||p.info.address);add(contact?'PASS':'FAIL','contact details',contact?'email, phone or address present':'no email, phone or address found');
const internalBroken=[];for(const p of pages)if(p.status>=400)internalBroken.push(p.url.replace(ORIGIN,''));if(internalBroken.length)add('FAIL','broken links','internal links to: '+internalBroken.join(', '));
// tracking and consent: what loads and which cookies exist before anyone clicks anything
const ext=[...external];const trackers=TRACKERS.filter(([,re])=>ext.some(u=>re.test(u))).map(([n])=>n);const cookieless=COOKIELESS.filter(([,re])=>ext.some(u=>re.test(u))).map(([n])=>n);
const preCookies=[...new Set(pages.flatMap(p=>p.cookiesNow))].filter(n=>TRACK_COOKIES.test(n));
if(trackers.length||preCookies.length)add('FAIL','tracking before consent',`on first load, before any click: ${[...trackers,...preCookies.map(c=>'cookie '+c)].join(', ')}. In the EU this needs prior consent.`);
const analytics=trackers.length||cookieless.length;add(analytics?'PASS':'WARN','analytics',analytics?'found: '+[...trackers,...cookieless].join(', '):'no analytics found (fine if intentional)');
const banner=pages.some(p=>p.info.consent);if(trackers.length&&!banner)add('FAIL','cookie banner','trackers present and no consent controls found');else if(!trackers.length&&!preCookies.length)add('PASS','cookie banner',cookieless.length?'cookieless analytics only: a banner is usually not needed':'no tracking cookies before consent');
if(LIVE&&!/^https:/.test(START))add('FAIL','https','the site is served over http');

// ---------- report ----------
const order={FAIL:0,WARN:1,PASS:2};results.sort((a,b)=>order[a.level]-order[b.level]||a.check.localeCompare(b.check));
console.log(`\nLaunch check: ${pages.length} page(s) from ${START}${LIVE?'':' (folder; third-party requests recorded, not fetched)'}\n`);
for(const r of results)console.log(`${r.level.padEnd(4)}  ${r.check.padEnd(26)} ${r.msg}${r.where?'  ['+r.where+']':''}`);
const n=l=>results.filter(r=>r.level===l).length;console.log(`\n${n('FAIL')} fail · ${n('WARN')} warn · ${n('PASS')} pass. Not checked automatically: see the manual checklist in SKILL.md (form delivery, thank-you page, loading and error states, real phones, legal text).`);
if(OUT)fs.writeFileSync(path.join(OUT,'launch-report.json'),JSON.stringify({start:START,pages:pages.map(p=>p.url),results},null,1));
await br.close();process.exit(n('FAIL')?1:0);})();
