// Mock-only privacy regression: no real Google traffic, including on the production origin.
import assert from 'node:assert/strict';
import { chromium, webkit } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { readFile, readdir, mkdir, writeFile } from 'node:fs/promises';
import { guidePages } from './guides.mjs';
import { isAdEligibleProject, isListed, loadProjects, policySensitiveIds } from './catalog.mjs';
import { loadCovers } from './covers.mjs';
const projects=await loadProjects();
const projectCount=projects.length;
const coverPaths=Object.values(await loadCovers(projects)).map(cover=>cover.src);
const guidePaths=Object.values(guidePages).flatMap(page=>['/'+page, '/zh/'+page]);
const trustPaths=['about/','contact/','privacy/','terms/'].flatMap(page=>['/'+page, '/zh/'+page]);
const fonts=(await readdir('dist/fonts')).filter(name=>name.endsWith('.woff2')).map(name=>'/fonts/'+name);
const eligibleProject=projects.find(isAdEligibleProject);
const projectPath=`/projects/${eligibleProject.id}/`, categoryPath=`/categories/${eligibleProject.category}/`;
const sensitiveProjectPath=`/projects/${projects.find(p=>isListed(p)&&policySensitiveIds.has(p.id)).id}/`;
const historicalProjectPath=`/projects/${projects.find(p=>!isListed(p)).id}/`;
const ADSENSE_CLIENT='ca-pub-4802329815278145', PVUV_SITE='6jZf7Lxc';
const ID='G-KFLGGK81K8', KEY='awesomerea.analytics-consent.v1', DAY=86400000;
const out=process.env.ANALYTICS_OUTPUT||'test-results/analytics-local';
await mkdir(out,{recursive:true});
const mockTag=`(() => {
 const original=window.gtag;
 window.gtag=function(...args){
  original(...args);
  if(args[0]==='event'&&args[1]==='page_view'&&!window['ga-disable-${ID}']){
   document.cookie='_ga=fixture; Path=/; Secure; SameSite=Lax';
   document.cookie='_ga_${ID.slice(2)}=fixture; Path=/; Domain=awesomerea.com; Secure; SameSite=Lax';
   void fetch('https://www.google-analytics.com/g/collect',{method:'POST',body:JSON.stringify(args[2])});
  }
 };
})();`;
// Records Clarity API calls queued before and after the tag "loads", and sets a Clarity cookie that withdrawal must clear.
const mockClarity=`(() => {
 const calls=((window.clarity&&window.clarity.q)||[]).map(a=>Array.from(a));
 window.clarityCalls=calls;
 window.clarity=function(...args){calls.push(args);};window.clarity.v='mock';
 document.cookie='_clck=fixture; Path=/; Domain=awesomerea.com; Secure; SameSite=Lax';
})();`;
const mockAdsense=`(() => {
 window.__adsenseLoaded=true;
 window.__adsenseRevocations=0;
 window.__dataLayerAtAdsenseLoad=Array.from(window.dataLayer||[]).map(a=>Array.from(a));
 if(!window.__mockCmp)return;
 window.__tcfapi=(cmd,version,cb)=>{
  if(cmd==='addEventListener'){window.__tcfCallback=cb;cb(window.__mockCmp,true);}
 };
 window.googlefc=window.googlefc||{};
 window.googlefc.showRevocationMessage=()=>{window.__adsenseRevocations++;};
 const queued=Array.isArray(window.googlefc.callbackQueue)?[...window.googlefc.callbackQueue]:[];
 window.googlefc.callbackQueue={push(entry){entry?.CONSENT_API_READY?.();}};
 for(const entry of queued)window.googlefc.callbackQueue.push(entry);
})();`;
const guideAssets=[
  '/guides/vet-recomp-flow-en.svg','/guides/vet-recomp-flow-zh.svg',
  '/guides/vet-recomp-signals-en.svg','/guides/vet-recomp-signals-zh.svg',
  '/guides/routes-matrix-en.svg','/guides/routes-matrix-zh.svg',
  '/guides/desktop-gaps-en.svg','/guides/desktop-gaps-zh.svg',
  '/guides/platforms-stack-en.svg','/guides/platforms-stack-zh.svg',
  '/guides/toolchain-layers-en.svg','/guides/toolchain-layers-zh.svg',
  '/guides/recomp-ruler-en.svg','/guides/recomp-ruler-zh.svg',
  '/guides/xenoblade-map-en.svg','/guides/xenoblade-map-zh.svg',
  '/guides/recompia-checklist-en.svg','/guides/recompia-checklist-zh.svg',
  '/guides/gt-comparison-en.svg','/guides/gt-comparison-zh.svg',
  '/guides/gta-family-map-en.svg','/guides/gta-family-map-zh.svg',
  '/guides/fh1-pc-guide-en.svg','/guides/fh1-pc-guide-zh.svg',
  '/guides/handheld-ports-matrix-en.svg','/guides/handheld-ports-matrix-zh.svg',
  '/guides/meitouclient-overview-en.svg','/guides/meitouclient-overview-zh.svg',
  '/guides/nvrs-comparison-en.svg','/guides/nvrs-comparison-zh.svg',
  '/guides/openyamm-overview-en.svg','/guides/openyamm-overview-zh.svg',
  '/guides/ra2-routes-en.svg','/guides/ra2-routes-zh.svg',
  '/guides/minish-cap-3ds-overview-en.svg','/guides/minish-cap-3ds-overview-zh.svg',
  '/guides/wwhd-recomp-map-en.svg','/guides/wwhd-recomp-map-zh.svg',
  '/guides/hermes-decomp-overview-en.svg','/guides/hermes-decomp-overview-zh.svg',
  '/guides/gow-recomp-editions-en.svg','/guides/gow-recomp-editions-zh.svg',
  '/guides/opents-family-map-en.svg','/guides/opents-family-map-zh.svg',
  '/guides/pvz-portable-overview-en.svg','/guides/pvz-portable-overview-zh.svg',
  '/guides/opensmash-overview-en.svg','/guides/opensmash-overview-zh.svg',
  '/guides/horizon-overview-en.svg','/guides/horizon-overview-zh.svg',
  '/guides/kuna-vs-ghidra-en.svg','/guides/kuna-vs-ghidra-zh.svg',
  '/guides/hollows-hunter-overview-en.svg','/guides/hollows-hunter-overview-zh.svg',
  '/guides/openghub-overview-en.svg','/guides/openghub-overview-zh.svg',
  '/guides/sm64ds-decomp-map-en.svg','/guides/sm64ds-decomp-map-zh.svg',
  '/guides/totk-recomp-overview-en.svg','/guides/totk-recomp-overview-zh.svg',
  '/guides/ruffle-overview-en.svg','/guides/ruffle-overview-zh.svg',
  '/guides/mkw-recomp-overview-en.svg','/guides/mkw-recomp-overview-zh.svg',
  '/guides/smm2recomp-overview-en.svg','/guides/smm2recomp-overview-zh.svg',
  '/guides/gta-vcs-recomp-overview-en.svg','/guides/gta-vcs-recomp-overview-zh.svg',
  '/guides/openblack-overview-en.svg','/guides/openblack-overview-zh.svg',
  '/guides/photocraft-psd-round-trip-en.svg','/guides/photocraft-psd-round-trip-zh.svg',
  '/guides/reacut-capcut-drafts-en.svg','/guides/reacut-capcut-drafts-zh.svg',
  '/guides/rea-plugins-mcp-en.svg','/guides/rea-plugins-mcp-zh.svg',
];
const fileCache=new Map();
async function readDist(file){
 if(!fileCache.has(file))fileCache.set(file,await readFile('dist'+file));
 return fileCache.get(file);
}
const allowedPaths=new Set(['/','/zh/','/method/','/zh/method/',...trustPaths,projectPath,categoryPath,'/zh'+projectPath,sensitiveProjectPath,'/zh'+sensitiveProjectPath,historicalProjectPath,'/zh'+historicalProjectPath,'/styles.css','/analytics.js','/locale.js','/app.js','/favicon.svg',...coverPaths,...guidePaths,...guideAssets,...fonts]);
const headers=Object.fromEntries((await readFile('dist/_headers','utf8')).split('\n').filter(l=>l.startsWith('  ')).map(l=>{const i=l.indexOf(':');return [l.slice(2,i),l.slice(i+1).trim()];}));
const startTime=Date.now();
async function fixture(browser,{origin='https://awesomerea.com',seed,signal,storageBlocked=false,blocked=false,gate,javascript=true,width=390,cmp}={}){
 const context=await browser.newContext({viewport:{width,height:950},reducedMotion:'reduce',javaScriptEnabled:javascript});
 const traffic={tags:0,clarity:0,adsense:0,pvuv:0,collect:[],unexpected:[]};
 await context.addInitScript(({key,seed,signal,storageBlocked,cmp})=>{
  if(cmp!==undefined)window.__mockCmp=cmp;
  if(seed!==undefined)localStorage.setItem(key,typeof seed==='string'?seed:JSON.stringify(seed));
  if(signal==='DNT')Object.defineProperty(navigator,'doNotTrack',{get:()=> '1'});
  if(signal==='GPC')Object.defineProperty(navigator,'globalPrivacyControl',{get:()=>true});
  if(storageBlocked){Storage.prototype.getItem=()=>{throw Error('blocked storage');};Storage.prototype.setItem=()=>{throw Error('blocked storage');};}
 },{key:KEY,seed,signal,storageBlocked,cmp});
 await context.route('**/*',async route=>{
  const url=new URL(route.request().url());
  if(url.origin===origin){
   const path=decodeURIComponent(url.pathname);
   const hit=allowedPaths.has(path);
   const file=hit?(path.endsWith('/')?path+'index.html':path):(path.startsWith('/zh/')?'/zh/404.html':'/404.html');
   const type=file.endsWith('.woff2')?'font/woff2':file.endsWith('.css')?'text/css':file.endsWith('.js')?'text/javascript':file.endsWith('.svg')?'image/svg+xml':file.endsWith('.webp')?'image/webp':'text/html';
   await route.fulfill({status:hit?200:404,headers:{...headers,'Content-Type':type},body:await readDist(file)});
  }else if(url.hostname==='www.googletagmanager.com'&&url.pathname==='/gtag/js'){
   traffic.tags++;assert.equal(url.searchParams.get('id'),ID);
   if(gate)await gate;
   if(blocked)await route.abort('blockedbyclient');else await route.fulfill({contentType:'text/javascript',body:mockTag});
  }else if(url.hostname==='www.google-analytics.com'&&url.pathname==='/g/collect'){
   traffic.collect.push(JSON.parse(route.request().postData()));await route.fulfill({status:204});
  }else if(url.hostname==='www.clarity.ms'&&url.pathname==='/tag/yy4tlvmg63'){
   // Consent-gated Clarity tag; mocked so tests never hit the real network.
   traffic.clarity++;
   if(blocked)await route.abort('blockedbyclient');else await route.fulfill({contentType:'text/javascript',body:mockClarity});
  }else if(url.hostname==='pagead2.googlesyndication.com'&&url.pathname==='/pagead/js/adsbygoogle.js'){
   // Production-gated AdSense Auto ads loader on eligible pages; always mocked in automated checks.
   traffic.adsense++;assert.equal(url.searchParams.get('client'),ADSENSE_CLIENT);
   if(blocked)await route.abort('blockedbyclient');else await route.fulfill({contentType:'text/javascript',body:mockAdsense});
  }else if(url.hostname==='www.pvuv.ai'&&url.pathname==='/f.js'){
   // Production-gated, cookieless PVUV loader; mocked so automated checks never hit the real network.
   traffic.pvuv++;
   if(blocked)await route.abort('blockedbyclient');else await route.fulfill({contentType:'text/javascript',body:'window.__pvuvLoaded=true;'});
  }else if(url.hostname==='in.pvuv.ai'){
   await route.fulfill({status:204});
  }else if(url.hostname==='analytics.murdoku.fans'){
   // Production-gated Umami loader is expected on the mocked production origin; never hit the real network.
   await route.abort();
  }else if(url.hostname==='fazier.com'&&url.pathname.includes('/public/badges/launch_badges.svg')){
   // Footer Fazier launch badge SVG; mock locally so analytics checks never hit the real network.
   await route.fulfill({contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="120" height="24"/>'});
  }else {traffic.unexpected.push(url.origin+url.pathname);await route.abort();}
 });
 const page=await context.newPage();return {context,page,traffic,origin};
}
const choice=(value,at=Date.now())=>({version:1,choice:value,at});
async function assertFits(f,label){
 const layout=await f.page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,overflow:[...document.querySelectorAll('*')].filter(x=>{const r=x.getBoundingClientRect();return r.width>0&&r.right>innerWidth+.1;}).slice(0,12).map(x=>{const r=x.getBoundingClientRect(),s=getComputedStyle(x);return {tag:x.tagName,id:x.id,className:x.className,right:r.right,width:r.width,minWidth:s.minWidth,whiteSpace:s.whiteSpace};})}));
 assert(layout.scrollWidth<=layout.width,`${label}: ${JSON.stringify(layout)}`);
}
async function gotoAndWaitCollect(f,url,referer,page=f.page){
 const before=f.traffic.collect.length;
 await Promise.all([
  page.waitForResponse(r=>r.url().includes('/g/collect')),
  page.goto(url,{waitUntil:'load',...(referer?{referer}:{})}),
 ]);
 await page.waitForFunction(()=>Array.isArray(window.clarityCalls));
 return before;
}
async function runEngine([engine,launcher]){
 const browser=await launcher.launch({headless:true});
 const stateful=[];
 const referrers=[];
 const locations=[];
 try{
  const runStateful=async()=>{
   for(const [locale,path]of [['en','/'],['zh-CN','/zh/']]){
    const f=await fixture(browser,{width:locale==='en'?1440:390});
    await f.context.addCookies([{name:'unrelated',value:'fixture',domain:'awesomerea.com',path:'/',secure:true}]);
    await f.page.goto(f.origin+path+'?q=private-search#private-fragment',{waitUntil:'networkidle',referer:'https://search.example/private?email=private'});
    await f.page.waitForFunction(()=>window.__pvuvLoaded===true);
    assert.equal(f.traffic.tags,0);assert.equal(f.traffic.collect.length,0);assert.equal(f.traffic.clarity,0,'Clarity must wait for consent');
    assert.equal(f.traffic.pvuv,1,'Cookieless PVUV loads on production');
    assert.deepEqual(await f.page.evaluate(()=>{const el=document.querySelector('#awesomerea-pvuv');return el?{site:el.getAttribute('data-site'),api:el.getAttribute('data-api'),cookieless:el.getAttribute('data-cookieless'),sensors:el.getAttribute('data-sensors'),downloads:el.getAttribute('data-downloads'),exitIntent:el.getAttribute('data-exit-intent'),adguard:el.getAttribute('data-adguard')}:null;}),{site:PVUV_SITE,api:'https://in.pvuv.ai',cookieless:'always',sensors:'off',downloads:'off',exitIntent:'off',adguard:'off'});
    assert.deepEqual((await f.context.cookies()).map(c=>c.name),['unrelated']);
    assert(await f.page.locator('#analytics-consent').isVisible());
    await assertFits(f,`${engine}/${locale}/initial-consent`);
    const viewport=f.page.viewportSize();
    for(const [width,height] of [[320,568],[375,667],[390,844]]){
     await f.page.setViewportSize({width,height});
     const positions=await f.page.evaluate(async()=>{
      await document.fonts.ready;
      const rect=selector=>document.querySelector(selector).getBoundingClientRect();
      return {search:rect('#search').bottom, panel:rect('#analytics-consent').top, buttons:rect('#analytics-accept').bottom};
     });
     assert(positions.search>0 && positions.search<=positions.panel && positions.buttons<=height,
      `${engine}/${locale}/${width} search or consent obscured: ${JSON.stringify(positions)}`);
    }
    await f.page.setViewportSize(viewport);
    const a11y=await new AxeBuilder({page:f.page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();assert.deepEqual(a11y.violations.map(v=>v.id),[]);
    await f.page.screenshot({path:`${out}/${engine}-${locale}-consent.png`});
    await Promise.all([f.page.waitForResponse(r=>r.url().includes('/g/collect')),f.page.locator('#analytics-accept').click()]);
    await f.page.waitForFunction(()=>!!window.dataLayer&&Array.from(window.dataLayer).some(a=>a[0]==='event'));
    assert.equal(f.traffic.tags,1);assert.equal(f.traffic.collect.length,1);
    await f.page.waitForFunction(()=>Array.isArray(window.clarityCalls));assert.equal(f.traffic.clarity,1);
    assert.deepEqual(await f.page.evaluate(()=>window.clarityCalls),[['consentv2',{ad_Storage:'denied',analytics_Storage:'granted'}]]);
    assert.equal(f.traffic.collect[0].page_location,f.origin+path);assert.equal(f.traffic.collect[0].page_referrer,'https://search.example');
    const config=await f.page.evaluate(()=>Array.from(window.dataLayer).map(a=>Array.from(a)).find(a=>a[0]==='config')[2]);
    assert.equal(config.send_page_view,false);assert.equal(config.allow_google_signals,false);assert.equal(config.allow_ad_personalization_signals,false);
    assert.equal(config.page_location,f.origin+path);assert.equal(config.cookie_expires,180*86400);
    await f.page.locator('#search').fill('NOTION');
    await f.page.locator('#analytics-settings').click();await f.page.locator('#analytics-reject').click();
    assert.equal(await f.page.evaluate(id=>window['ga-disable-'+id],ID),true);
    assert.deepEqual((await f.context.cookies()).map(c=>c.name),['unrelated']);
    assert.deepEqual((await f.page.evaluate(()=>window.clarityCalls)).slice(1),[['consentv2',{ad_Storage:'denied',analytics_Storage:'denied'}],['stop']]);
    assert.equal(await f.page.locator('#search').inputValue(),'NOTION');assert.equal(await f.page.locator('.project-card:visible').count(),1);
    await f.page.locator('#analytics-settings').click();await f.page.locator('#analytics-accept').click();
    assert.equal(f.traffic.tags,1);assert.equal(f.traffic.collect.length,1,'Reallowing must not duplicate the same document pageview');
    assert.equal(f.traffic.clarity,1);assert.deepEqual((await f.page.evaluate(()=>window.clarityCalls)).slice(3),[['start'],['consentv2',{ad_Storage:'denied',analytics_Storage:'granted'}]]);
    const second=await f.context.newPage();await gotoAndWaitCollect(f,f.origin+(locale==='en'?'/zh/':'/')+'?q=private',undefined,second);
    assert.equal(f.traffic.collect.length,2,'Saved consent works in the other language');
    await f.page.locator('#analytics-settings').click();await f.page.locator('#analytics-reject').click();
    await second.waitForFunction(id=>window['ga-disable-'+id]===true,ID);
    assert.deepEqual((await f.context.cookies()).map(c=>c.name),['unrelated']);
    assert.equal(f.traffic.collect.length,2);assert.deepEqual(f.traffic.unexpected,[]);
    stateful.push({engine,locale,case:'allow-withdraw-reallow-cross-tab',mockPageviews:2,axeViolations:0});await f.context.close();
   }
   for(const [name,options]of [
    ['declined',{seed:choice('rejected')}],['expired',{seed:choice('accepted',Date.now()-181*DAY)}],
    ['future',{seed:choice('accepted',Date.now()+DAY)}],['corrupt',{seed:'{bad'}],['missing-version',{seed:{choice:'accepted',at:Date.now()}}],
    ['DNT',{signal:'DNT',seed:choice('accepted')}],['GPC',{signal:'GPC',seed:choice('accepted')}],
    ['preview',{origin:'https://preview.awesomerea.pages.dev',seed:choice('accepted')}],['local',{origin:'http://127.0.0.1:4387',seed:choice('accepted')}],
   ]){
    const f=await fixture(browser,{...options,width:320});await f.page.goto(f.origin+'/',{waitUntil:'networkidle'});
    if(!options.signal&&!options.origin)await f.page.waitForFunction(()=>window.__pvuvLoaded===true);
    assert.equal(f.traffic.tags,0,name);assert.equal(f.traffic.collect.length,0,name);assert.equal(f.traffic.clarity,0,name);
    assert.equal(f.traffic.pvuv,(options.signal||options.origin)?0:1,`${name}: PVUV respects DNT/GPC and production origin`);
    assert.equal(await f.page.evaluate(id=>window['ga-disable-'+id],ID),true);
    await f.page.locator('#analytics-settings').click();assert(await f.page.locator('#analytics-consent').isVisible());
    await assertFits(f,`${engine}/${name}/settings-consent`);
    if(options.signal)assert(await f.page.locator('#analytics-accept').isDisabled());
    assert.deepEqual(f.traffic.unexpected,[]);stateful.push({engine,case:name,mockPageviews:0});await f.context.close();
   }
   {
    const f=await fixture(browser,{storageBlocked:true});await f.page.goto(f.origin+'/',{waitUntil:'networkidle'});assert.equal(f.traffic.tags,0);
    await Promise.all([f.page.waitForResponse(r=>r.url().includes('/g/collect')),f.page.locator('#analytics-accept').click()]);assert.equal(f.traffic.collect.length,1);
    await f.page.reload({waitUntil:'networkidle'});assert.equal(f.traffic.tags,1);assert(await f.page.locator('#analytics-consent').isVisible());
    stateful.push({engine,case:'unavailable-storage-page-only',mockPageviews:1});await f.context.close();
   }
   {
    let release;const gate=new Promise(r=>{release=r;});const f=await fixture(browser,{gate});await f.page.goto(f.origin+'/',{waitUntil:'networkidle'});
    await f.page.locator('#analytics-accept').click();await f.page.waitForFunction(()=>!!document.querySelector('#awesomerea-ga'));
    await f.page.locator('#analytics-settings').click();await f.page.locator('#analytics-reject').click();release();
    await f.page.waitForFunction(()=>document.querySelector('#awesomerea-ga')&&Array.from(window.dataLayer).some(a=>a[0]==='consent'&&a[2]?.analytics_storage==='denied'));
    await f.page.waitForLoadState('networkidle');assert.equal(f.traffic.collect.length,0);assert.equal(await f.page.evaluate(id=>window['ga-disable-'+id],ID),true);
    stateful.push({engine,case:'withdraw-during-script-load',mockPageviews:0});await f.context.close();
   }
   {
    const f=await fixture(browser,{blocked:true});await f.page.goto(f.origin+'/',{waitUntil:'networkidle'});await f.page.locator('#analytics-accept').click();
    await f.page.waitForLoadState('networkidle');await f.page.locator('#search').fill('NOTION');assert.equal(await f.page.locator('.project-card:visible').count(),1);
    assert.equal(f.traffic.collect.length,0);stateful.push({engine,case:'blocked-script-business-works',mockPageviews:0});await f.context.close();
   }
   {
    const f=await fixture(browser,{seed:choice('accepted')});await gotoAndWaitCollect(f,f.origin+'/');
    assert.equal(f.traffic.collect.length,1);await f.page.evaluate(day=>{const now=Date.now()+181*day;Date.now=()=>now;window.dispatchEvent(new Event('focus'));},DAY);
    assert.equal(await f.page.evaluate(id=>window['ga-disable-'+id],ID),true);assert.deepEqual((await f.context.cookies()).map(c=>c.name),[]);
    stateful.push({engine,case:'live-consent-expiry',mockPageviews:1});await f.context.close();
   }
   {
    const f=await fixture(browser,{javascript:false});await f.page.goto(f.origin+'/');assert.equal(await f.page.locator('.project-card:visible').count(),projectCount);
    assert.equal(await f.page.locator('#analytics-consent').isVisible(),false);assert.equal(f.traffic.tags,0);stateful.push({engine,case:'no-JS',mockPageviews:0});await f.context.close();
   }
   for(const [name,options,expectedCount] of [
    ['umami-outbound-allowed',{},1],
    ['umami-outbound-DNT',{signal:'DNT'},0],
    ['umami-outbound-GPC',{signal:'GPC'},0],
    ['umami-outbound-preview',{origin:'https://preview.awesomerea.pages.dev'},0],
    ['umami-outbound-local',{origin:'http://127.0.0.1:4387'},0],
   ]){
    const f=await fixture(browser,options);
    await f.page.goto(f.origin+projectPath+'?q=private#frag',{waitUntil:'networkidle'});
    await f.page.evaluate(()=>{
     window.umamiCalls=[];
     window.umami={track:(...args)=>window.umamiCalls.push(args)};
     document.addEventListener('click',e=>{if(e.target.closest('a'))e.preventDefault();});
    });
    await f.page.locator('footer a[href^="mailto:"]').click();
    await f.page.locator('.detail-nav a').first().click();
    await f.page.locator('.detail-actions a[target="_blank"]').click();
    const calls=await f.page.evaluate(()=>window.umamiCalls);
    assert.equal(calls.length,expectedCount,name);
    if(expectedCount){
     assert.equal(calls[0][0],'outbound_click');
     assert.equal(calls[0][1].page,projectPath);
     assert.equal(calls[0][1].area,'detail_visit');
     assert.ok(calls[0][1].host && !calls[0][1].host.includes('/'),name);
    }
    if(!options.origin)await f.page.waitForFunction(()=>window.__adsenseLoaded===true);
    assert.equal(f.traffic.collect.length,0,`${name}: GA4 must stay silent without consent`);
    assert.equal(f.traffic.adsense,options.origin?0:1,`${name}: AdSense must load only on production origin`);
    assert.deepEqual(f.traffic.unexpected,[]);
    stateful.push({engine,case:name,umamiEvents:calls.length,mockPageviews:0});
    await f.context.close();
   }
   {
    const f=await fixture(browser,{width:320});
    for(const adFreePath of ['/','/zh/',categoryPath,'/method/','/privacy/','/zh/privacy/',sensitiveProjectPath,'/zh'+sensitiveProjectPath,historicalProjectPath,'/projects/not-listed/']){
     await f.page.goto(f.origin+adFreePath,{waitUntil:'networkidle'});
     assert.equal(f.traffic.adsense,0,`Ad-free page loaded AdSense: ${adFreePath}`);
     assert.equal(await f.page.locator('#ads-privacy-settings').count(),0,adFreePath);
    }
    assert.deepEqual(f.traffic.unexpected,[]);
    stateful.push({engine,case:'adsense-excluded-pages',adsenseLoads:0,mockPageviews:0});
    await f.context.close();
   }
   for(const [label,targetOrigin] of [['adsense-preview-isolated','https://preview.awesomerea.pages.dev'],['adsense-local-isolated','http://127.0.0.1:4387']]){
    const f=await fixture(browser,{origin:targetOrigin});
    for(const eligible of [guidePaths[0],projectPath]){
     await f.page.goto(f.origin+eligible,{waitUntil:'networkidle'});
     assert.equal(f.traffic.adsense,0,`${label}: ${eligible}`);
    }
    assert.deepEqual(f.traffic.unexpected,[]);
    stateful.push({engine,case:label,adsenseLoads:0,mockPageviews:0});
    await f.context.close();
   }
   for(const [locale,targetPath] of [['en',guidePaths[0]],['zh-CN','/zh'+projectPath]]){
    const f=await fixture(browser,{width:320,cmp:{gdprApplies:true,eventStatus:'tcloaded'}});
    await f.page.goto(f.origin+targetPath,{waitUntil:'networkidle'});
    await f.page.waitForFunction(()=>window.__adsenseLoaded===true&&window.__pvuvLoaded===true);
    assert.equal(f.traffic.adsense,1,`${locale} eligible page AdSense load`);
    assert.equal(f.traffic.tags,0);assert.equal(f.traffic.clarity,0);assert.equal(f.traffic.collect.length,0);
    assert.equal(await f.page.evaluate(()=>window.gtag_enable_tcf_support),true);
    const preLoadDefaults=await f.page.evaluate(()=>(window.__dataLayerAtAdsenseLoad||[]).filter(a=>a[0]==='consent'&&a[1]==='default').map(a=>a[2]));
    assert.equal(preLoadDefaults.length,2,'Consent Mode defaults must queue before adsbygoogle.js executes');
    assert.equal(preLoadDefaults[0].ad_storage,'denied');assert.equal(preLoadDefaults[0].ad_user_data,'denied');assert.equal(preLoadDefaults[0].ad_personalization,'denied');assert.equal(preLoadDefaults[0].wait_for_update,500);assert(Array.isArray(preLoadDefaults[0].region)&&preLoadDefaults[0].region.includes('DE')&&preLoadDefaults[0].region.includes('GB')&&preLoadDefaults[0].region.includes('CH'));
    assert.deepEqual(preLoadDefaults[1],{analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted'});
    assert.equal(await f.page.locator('#analytics-consent').isVisible(),false,'Regulated CMP hides duplicate statistics banner');
    assert.equal(await f.page.locator('#ads-privacy-settings').isVisible(),true,'Regulated CMP shows footer ad privacy control');
    await assertFits(f,`${engine}/${locale}/adsense-cmp-footer`);
    const a11y=await new AxeBuilder({page:f.page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
    assert.deepEqual(a11y.violations.map(v=>v.id),[]);
    await f.page.locator('#ads-privacy-settings').click();
    assert.equal(await f.page.evaluate(()=>window.__adsenseRevocations),1);
    await f.page.evaluate(()=>window.__tcfCallback({gdprApplies:true,eventStatus:'useractioncomplete',purpose:{consents:{1:true}}},true));
    assert.equal(f.traffic.tags,0,'Google ad consent must never activate GA4');
    assert.equal(f.traffic.clarity,0,'Google ad consent must never activate Clarity');
    await f.page.locator('#analytics-settings').click();
    assert(await f.page.locator('#analytics-consent').isVisible());
    await f.page.evaluate(()=>{window.dispatchEvent(new Event('focus'));window.__tcfCallback({gdprApplies:true,eventStatus:'tcloaded'},true);});
    assert(await f.page.locator('#analytics-consent').isVisible(),'Explicitly opened statistics panel stays open across focus/TCF events');
    await Promise.all([f.page.waitForResponse(r=>r.url().includes('/g/collect')),f.page.locator('#analytics-accept').click()]);
    const updates=await f.page.evaluate(()=>Array.from(window.dataLayer).map(a=>Array.from(a)).filter(a=>a[0]==='consent'&&a[1]==='update').map(a=>a[2]));
    assert.deepEqual(updates,[{analytics_storage:'granted'}]);
    assert.deepEqual(f.traffic.unexpected,[]);
    stateful.push({engine,locale,case:'adsense-cmp-regulated-isolation',adsenseLoads:1,mockPageviews:1});
    await f.context.close();
   }
   {
    const f=await fixture(browser,{cmp:{gdprApplies:false,eventStatus:'tcloaded'}});
    await f.page.goto(f.origin+guidePaths[0],{waitUntil:'networkidle'});
    await f.page.waitForFunction(()=>window.__adsenseLoaded===true&&window.__pvuvLoaded===true);
    assert.equal(f.traffic.adsense,1);
    assert.equal(await f.page.locator('#ads-privacy-settings').isVisible(),false);
    assert.equal(await f.page.locator('#analytics-consent').isVisible(),true);
    assert.deepEqual(f.traffic.unexpected,[]);
    stateful.push({engine,case:'adsense-cmp-unregulated',adsenseLoads:1,mockPageviews:0});
    await f.context.close();
   }
  };
  // Reuse one accepted browser context per batch: analytics state resets on every full document navigation.
  const runReferrers=async()=>{
   const f=await fixture(browser,{seed:choice('accepted')});
   try{
    const guides=[...guidePaths,'/guides/private/','/zh/guides/recomp-status/unknown/'];
    for(const guide of guides){
     const detail=(guide.startsWith('/zh/')?'/zh':'')+projectPath;
     const before=await gotoAndWaitCollect(f,f.origin+detail+'?q=private#frag',f.origin+guide+'?q=private#frag');
     assert.equal(f.traffic.collect.length,before+1,guide);
     assert.equal(f.traffic.collect[before].page_referrer,f.origin+(guidePaths.includes(guide)?guide:''),guide);
     assert.equal(f.traffic.collect[before].page_location,f.origin+detail);
     assert.deepEqual(f.traffic.unexpected,[]);
     referrers.push({engine,case:'guide referrer '+guide,mockPageviews:1});
    }
    assert.equal(f.traffic.collect.length,guides.length,'referrer batch total pageviews');
    assert.deepEqual(f.traffic.unexpected,[]);
   }finally{await f.context.close();}
  };
  const runLocations=async()=>{
   const f=await fixture(browser,{seed:choice('accepted')});
   try{
    const targets=[[projectPath,projectPath],[categoryPath,categoryPath],['/zh'+projectPath,'/zh'+projectPath],...trustPaths.map(p=>[p,p]),...guidePaths.map(p=>[p,p]),['/projects/not-listed/','/404.html'],['/zh/projects/not-listed/','/zh/404.html']];
    for(const [path,expected]of targets){
     const before=await gotoAndWaitCollect(f,f.origin+path+'?q=private#frag');
     assert.equal(f.traffic.collect.length,before+1,path);assert.equal(f.traffic.collect[before].page_location,f.origin+expected,path);
     assert.deepEqual(f.traffic.unexpected,[]);
     locations.push({engine,case:`page-location ${path}`,mockPageviews:1});
    }
    assert.equal(f.traffic.collect.length,targets.length,'location batch total pageviews');
    assert.deepEqual(f.traffic.unexpected,[]);
   }finally{await f.context.close();}
  };
  await Promise.all([runStateful(),runReferrers(),runLocations()]);
  return [...stateful,...referrers,...locations];
 }finally{await browser.close();}
}
const results=(await Promise.all([['chromium',chromium],['webkit',webkit]].map(runEngine))).flat();
const durationSeconds=Number(((Date.now()-startTime)/1000).toFixed(1));
await writeFile(`${out}/verification.json`,JSON.stringify({mockOnly:true,realGoogleRequests:0,durationSeconds,contexts:results},null,2));
console.log(`PASS: ${results.length} mock-only analytics contexts; no real Google requests (${durationSeconds}s)`);
