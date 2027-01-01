import { guidePages } from './guides.mjs';
import { chromium, webkit } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { isListed, loadProjects, populatedCategories, kinds, issueLinks } from './catalog.mjs';
import { locales, loadLocale, localePath } from './i18n.mjs';
import { loadCovers, isGeneratedCover } from './covers.mjs';
const catalog = await loadProjects();
const covers = await loadCovers(catalog);
const total = catalog.length;
const purposes = ['all', ...populatedCategories(catalog).map(([key])=>key)];
const types = ['all', ...Object.keys(kinds).filter(key=>catalog.some(p=>p.kind===key))];
const base=(process.env.TEST_URL||'http://127.0.0.1:4387').replace(/\/$/,'');
const targetOrigin=new URL(base).origin;
const allowedThirdPartyOrigins=new Set(['https://fazier.com']);
const isUnexpectedThirdParty=(url,sameOrigin=targetOrigin)=>{const origin=new URL(url).origin;return origin!==sameOrigin&&!allowedThirdPartyOrigins.has(origin)};
const unexpectedThirdParty=url=>isUnexpectedThirdParty(url);
const consentKey='awesomerea.analytics-consent.v1';
const out=process.env.TEST_OUTPUT||'test-results/local';
await mkdir(out,{recursive:true});
const startTime=Date.now();
const report={base,startedAt:new Date().toISOString(),contexts:[],errors:[]};
const browsers={
 chromium:await chromium.launch({headless:true}),
 webkit:await webkit.launch({headless:true}),
};
let screenshotLock=Promise.resolve();
async function runWidth({browser,locale,t,lang,translated,expectedCards,home,other,localeOut,name,width}){
 const context=await browser.newContext({viewport:{width,height:950},reducedMotion:'reduce'});
 try {
  // Business/visual regressions decline analytics; never send test traffic to Google.
  await context.addInitScript(key=>{try{localStorage.setItem(key,JSON.stringify({version:1,choice:'rejected',at:Date.now()}));}catch{}},consentKey);
  const page=await context.newPage();
  const errors=[];const requests=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text());});
  page.on('request',req=>requests.push(req.url()));
  page.on('requestfailed',req=>errors.push(`${req.url()}: ${req.failure()?.errorText}`));
  const response=await page.goto(home,{waitUntil:'networkidle'});
  assert.equal(response.status(),200);
  assert.equal(await page.locator('.project-card:visible').count(),total);
  assert.equal(await page.locator('h1').count(),1);
  assert.equal(await page.locator('html').getAttribute('lang'),lang);
  assert.equal(await page.locator('h1').innerText(),t('hero.title1')+'\n'+t('hero.title2'));
  assert.equal(await page.locator('[data-language][aria-current="page"]').getAttribute('data-language'),locale);
  const cardErrors=await page.evaluate(items=>{
   const failures=[];
   for(const item of items){
    const card=document.getElementById(item.id);
    if(!card){failures.push(`${item.id}: missing card`);continue;}
    if(!item.listed){
     const notice=card.querySelector('.history-notice')?.textContent;
     if(notice!==item.notice)failures.push(`${item.id}: history notice ${JSON.stringify(notice)} !== ${JSON.stringify(item.notice)}`);
     const date=card.querySelector('.history-date time')?.textContent;
     if(date!==item.checked)failures.push(`${item.id}: history date ${date} !== ${item.checked}`);
     if(card.querySelectorAll('a[href^="https:"]').length!==0)failures.push(`${item.id}: unexpected https link on withdrawn card`);
    }else{
     const summary=card.querySelector('.summary')?.textContent;
     if(summary!==item.summary)failures.push(`${item.id}: summary mismatch`);
     const rel=card.querySelector('.evidence-label')?.textContent;
     if(rel!==item.relationship)failures.push(`${item.id}: relationship ${rel} !== ${item.relationship}`);
     const evidenceBody=card.querySelector('.evidence-body')?.textContent||'';
     if(!evidenceBody.includes(item.limitation))failures.push(`${item.id}: missing limitation`);
    }
    const imgs=card.querySelectorAll('.cover-image');
    if(imgs.length!==(item.cover?1:0))failures.push(`${item.id}: cover-image count ${imgs.length}`);
    if(card.querySelectorAll('.cover-fallback').length!==1)failures.push(`${item.id}: cover-fallback count mismatch`);
    if(item.cover){
     const img=imgs[0];
     if(img?.getAttribute('src')!==item.cover.src)failures.push(`${item.id}: cover src mismatch`);
     if(img?.getAttribute('loading')!=='lazy')failures.push(`${item.id}: cover loading !== lazy`);
     if(img?.getAttribute('alt')!==item.cover.alt)failures.push(`${item.id}: cover alt mismatch`);
     const source=card.querySelector('.cover-source');
     if(item.cover.generated){
      if(source?.getAttribute('href')!==null)failures.push(`${item.id}: generated cover must not have href`);
      if(source?.textContent!==item.cover.credit)failures.push(`${item.id}: generated cover credit mismatch`);
     }else if(source?.getAttribute('href')!==item.cover.readme){
      failures.push(`${item.id}: cover source href mismatch`);
     }
    }
   }
   return failures;
  },expectedCards);
  assert.deepEqual(cardErrors,[],`${locale} ${name} ${width}: ${cardErrors.slice(0,5).join('; ')}`);
  assert.equal(await page.locator('meta[name="robots"][content="noindex"]').count(),0);
  assert(await page.locator('link[rel="canonical"]').getAttribute('href'));
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`Overflow at ${name} ${width}`);
  const visual=await page.evaluate(()=>{
   const rect=selector=>{const r=document.querySelector(selector).getBoundingClientRect();return {top:r.top,bottom:r.bottom,height:r.height};};
   const metadata=['.category-label','.entry-kind','.target','.status','.card-bottom','.results-line','.review-date','.hero-note','.filters button','.filters button span','.terminal-bar','.flow-row div>span','.terminal-bottom'];
   const small=metadata.flatMap(selector=>[...document.querySelectorAll(selector)].filter(el=>el.getBoundingClientRect().width>0&&parseFloat(getComputedStyle(el).fontSize)<11).map(el=>({selector,size:getComputedStyle(el).fontSize})));
   return {small,search:rect('.search-wrap'),select:rect('#kind-filter'),directory:rect('#directory'),heading:rect('.section-heading h2'),date:rect('.section-heading>.review-date'),hero:rect('.hero'),title:rect('.hero h1')};
  });
  assert.deepEqual(visual.small,[],`Small metadata at ${locale} ${name} ${width}`);
  assert.equal(visual.search.height,46);
  assert.equal(visual.select.height,46);
  if(width>=768) assert(Math.abs(visual.search.top-visual.select.top)<=1,'Desktop toolbar alignment');
  if(width===1440) assert(visual.search.bottom<=950,`Search must fit in the first desktop screen: ${locale}/${name} ${JSON.stringify(visual)}`);
  if (width <= 390) assert(visual.search.bottom <= 568, 'Mobile search must be in view on arrival');
  if(width<=620) assert(visual.date.top>=visual.heading.bottom,'Mobile review date must not squeeze the heading');
  await page.keyboard.press(name === 'webkit' ? 'Alt+Tab' : 'Tab');
  assert.equal(await page.evaluate(()=>document.activeElement?.textContent),t('nav.skip'));
  await page.evaluate(()=>document.activeElement.blur());
  if(name==='chromium'&&(width===1440||width===390)){
   // Load offscreen previews for visual evidence, then restore the shipping lazy behavior.
   await page.locator('.cover-image').evaluateAll(images=>images.forEach(image=>{image.loading='eager';}));
   await page.waitForFunction(()=>[...document.querySelectorAll('.cover-image')].every(image=>image.complete&&image.naturalWidth>0));
   assert.equal(await page.locator('.project-cover.image-missing').count(),0);
   await page.locator('.cover-image').evaluateAll(images=>Promise.all(images.map(image=>image.decode())));
   const prevScreenshot=screenshotLock;
   let unlockScreenshot;
   screenshotLock=new Promise(resolve=>{unlockScreenshot=resolve;});
   try{
    await prevScreenshot;
    await page.screenshot({path:`${localeOut}/home-${width}.png`,fullPage:true,timeout:90000});
   }finally{unlockScreenshot();}
   await page.screenshot({path:`${localeOut}/first-screen-${width}.png`});
   await page.locator('.cover-image').evaluateAll(images=>images.forEach(image=>{image.loading='lazy';}));
  }
  const runFullMatrix = width === 1440 && name === 'chromium' || width === 390 && name === 'webkit';
  const runHomeA11y = (name === 'chromium' && (width === 1440 || width === 320)) || (name === 'webkit' && width === 390);
  const runTrustA11y = (name === 'chromium' && width === 1440) || (name === 'webkit' && width === 390);
  const runGuideChecks = (name === 'chromium' && (width === 1440 || width === 320)) || (name === 'webkit' && width === 390);
  const runGuideA11y = name === 'chromium' && width === 1440;
  if (runFullMatrix) {
   for(const purpose of purposes){
    await page.locator(`[data-filter="${purpose}"]`).click();
    for(const type of types){
     await page.locator('#kind-filter').selectOption(type);
     const expected=catalog.filter(p=>(purpose==='all'||p.category===purpose)&&(type==='all'||p.kind===type))
       .sort((a,b)=>Number(isListed(b))-Number(isListed(a))).map(p=>p.id);
     const actual=await page.locator('.project-card:visible').evaluateAll(nodes=>nodes.map(n=>n.id));
     assert.deepEqual(actual,expected,`${purpose} + ${type}`);
     assert.equal(await page.locator('#empty-results').isVisible(),expected.length===0);
     assert.equal(await page.locator('#result-count').textContent(),t('directory.count',{visible:expected.length,total}));
    }
    assert.equal(await page.locator('[data-filter][aria-pressed="true"]').count(),1);
   }
   await page.locator('[data-filter="all"]').click();
   await page.locator('#kind-filter').selectOption('all');
  }
  for (const [query, guide] of [
   ['Recomp status', 'status'], ['重编译进度', 'status'],
   ['Ｘｅｎｏｂｌａｄｅ Chronicles', 'xenoblade'], ['异度神剑', 'xenoblade'],
  ]) {
   await page.locator('#search').fill(query);
   const match = page.locator('#guide-links a:visible');
   assert.equal(await match.count(), 1, query);
   assert.equal(await match.getAttribute('href'), localePath(locale, guidePages[guide]));
   assert((await page.locator('#result-count').textContent()).includes(t('directory.guideCount', {guides: 1})));
   assert(!await page.locator('#empty-results').isVisible());
  }
  await page.locator('[data-filter="apps"]').click();
  assert(!await page.locator('#guide-links').isVisible());
  await page.locator('#reset-search').click();
  assert.equal(await page.evaluate(() => document.activeElement.id), 'search');
  const historical = translated.find(entry => entry.sourceUnavailableOn);
  if (historical) {
   await page.locator('#search').fill(historical.name);
   assert(await page.locator('#source-history #' + historical.id).isVisible());
   assert.equal(await page.locator('#guide-links a:visible').count(), 0);
  }
  await page.locator('#search').fill('NOTION');
  assert(!await page.locator('#source-history').isVisible());
  assert.equal(await page.locator('.project-card:visible').count(),1);
  assert(await page.locator('#notion').isVisible());
  if(locale==='zh-CN') {
   for(const [word,id] of [['剪贴板','notion'],['图元','cadcraft']]) {
    await page.locator('#search').fill(word);
    assert.deepEqual(await page.locator('.project-card:visible').evaluateAll(nodes=>nodes.map(n=>n.id)),[id]);
   }
  }
  await page.locator('#search').fill('unfindable <script>alert(1)</script>');
  assert.equal(await page.locator('.project-card:visible').count(),0);
  assert(await page.locator('#empty-results').isVisible());
  assert.equal(await page.locator('#empty-results h3').textContent(),t('directory.emptyTitle'));
  await page.locator('#reset-search').click();
  assert.equal(await page.locator('.project-card:visible').count(),total);
  assert.equal(await page.locator('#kind-filter').inputValue(),'all');
  await page.locator('[data-filter="dev-tools"]').click();
  await page.locator('#kind-filter').selectOption('analysis');
  await page.locator('#search').fill('Ghidra');
  assert.equal(await page.locator('.project-card:visible').count(),1);
  assert(await page.locator('#netcat').isVisible());
  await page.evaluate(()=>{location.hash='dx-ball';});
  await page.waitForFunction(()=>!document.querySelector('#dx-ball').hidden);
  assert.equal(await page.locator('.project-card:visible').count(),total);
  assert.equal(await page.locator('#kind-filter').inputValue(),'all');
  assert.equal(await page.locator('[data-filter="all"]').getAttribute('aria-pressed'),'true');
  assert.equal(await page.locator('.contribute a').getAttribute('href'),issueLinks.suggest);
  await page.locator('#dx-ball summary').click();
  assert(await page.locator('#dx-ball .evidence-body').isVisible());
  if (runHomeA11y) {
   const a11y=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
   await writeFile(`${localeOut}/axe-${name}-${width}.json`,JSON.stringify(a11y.violations,null,2));
   assert.equal(a11y.violations.length,0,JSON.stringify(a11y.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))));
  }
  assert.equal(requests.filter(unexpectedThirdParty).length,0,'Unexpected third-party network requests');
  assert.equal((await context.cookies()).length,0);
  assert.deepEqual(await page.evaluate(()=>Object.keys(localStorage)),[consentKey]);
  if (width === 390 && name === 'chromium') {
   for (const entry of translated.filter(p => p.reviewFirst || !isListed(p))) {
    await page.goto(base + localePath(locale, 'projects/' + entry.id + '/'));
    await page.evaluate(() => document.fonts.ready);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), entry.id + ' overflow');
    if (!isListed(entry)) {
     assert(await page.locator('.history-panel').isVisible());
     assert.equal(await page.locator('.detail-actions a').getAttribute('href'), localePath(locale,'method/') + '#corrections');
    } else {
     assert.equal(await page.locator('.review-reference a').getAttribute('href'), entry.evidence);
     assert.equal(await page.locator('.review-lead time').textContent(), entry.checked);
     assert.equal(await page.locator('.review-lead .detail-summary').textContent(), entry.summary);
    }
   }
  }
  if(name==='chromium'&&width===1440){
   await context.grantPermissions(['clipboard-read','clipboard-write']);
   await page.locator('#copy-command').click();
   assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),'npx rea-agents setup');
   assert.equal(await page.locator('#copy-status').textContent(),t('setup.success'));
   await page.evaluate(()=>{navigator.clipboard.writeText=()=>Promise.reject(new Error('denied'));});
   await page.locator('#copy-command').click();
   await page.waitForFunction(expected=>document.querySelector('#copy-status').textContent===expected,t('setup.failure'));
  }
  await page.goto(base+localePath(locale,'method/'),{waitUntil:'networkidle'});
  for(const link of Object.values(issueLinks)) assert(await page.locator(`a[href="${link}"]`).count()>0);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  if (runTrustA11y) {
   const methodA11y=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
   assert.equal(methodA11y.violations.length,0,JSON.stringify(methodA11y.violations.map(v=>v.id)));
  }
  for (const trust of ['about/', 'contact/', 'privacy/', 'terms/']) {
   await page.goto(base + localePath(locale, trust), {waitUntil:'load'});
   await page.evaluate(() => document.fonts.ready);
   assert.equal(await page.locator('h1').count(), 1, trust);
   assert.equal(await page.locator('meta[name="robots"][content="noindex"]').count(), 0, trust);
   assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), trust + ' overflow');
   if (runTrustA11y) {
    const results = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
    assert.deepEqual(results.violations.map(v => v.id), [], locale + '/' + trust + ' accessibility');
   }
  }
  if (runGuideChecks) {
   for (const guide of Object.values(guidePages)) {
    await page.goto(base + localePath(locale, guide), {waitUntil:'load'});
    await page.evaluate(() => document.fonts.ready);
    assert.equal(await page.locator('h1').count(), 1);
    if (guide.startsWith('guides/')) {
     await page.locator('main img').evaluateAll(imgs => imgs.forEach(img => { img.loading = 'eager'; }));
     await page.waitForFunction(() => [...document.querySelectorAll('main img')].every(img => img.complete && img.naturalWidth > 0));
    }
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), guide + ' overflow');
    if (runGuideA11y) {
     const results = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
     assert.deepEqual(results.violations.map(v => v.id), [], locale + '/' + guide + ' accessibility');
    }
   }
  }
  if (width === 320 || (name === 'webkit' && width === 390)) {
   for (const key of purposes.filter(key => key !== 'all')) {
    await page.goto(base + localePath(locale, 'categories/' + key + '/'));
    await page.evaluate(() => document.fonts.ready);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), key + ' category overflow');
    const current = translated.filter(p => p.category === key && isListed(p));
    assert((await page.locator('main .review-date').textContent()).includes(t('category.count', {count: current.length})));
   }
  }
  await page.goto(base+localePath(locale,'method/')+'?language-check=1#inclusion',{waitUntil:'networkidle'});
  await page.locator(`[data-language="${other}"]`).click();
  await page.waitForURL(base+localePath(other,'method/')+'?language-check=1#inclusion');
  assert.equal(await page.locator('html').getAttribute('lang'),locales[other].lang);
  await page.goto(home+'?language-check=1#photocraft',{waitUntil:'networkidle'});
  await page.locator(`[data-language="${other}"]`).click();
  await page.waitForURL(base+localePath(other)+'?language-check=1#photocraft');
  assert(await page.locator('#photocraft').isVisible());
  await page.locator(`[data-language="${locale}"]`).click();
  await page.waitForURL(home+'?language-check=1#photocraft');
  assert.equal(await page.locator('html').getAttribute('lang'),lang);
  assert.equal(await page.locator('.project-card:visible').count(),total);
  assert.equal((await context.cookies()).length,0);
  assert.deepEqual(await page.evaluate(()=>Object.keys(localStorage)),[consentKey]);
  assert.equal(requests.filter(unexpectedThirdParty).length,0);
  assert.equal(errors.length,0,errors.join('\n'));
  return {locale,engine:name,width,visual,languageRoundTrip:true,cards:total,purposeTypeCombinations:purposes.length*types.length,issueLinks:3,search:true,emptyReset:true,hashRecovery:true,details:true,axeScanned:runHomeA11y,...(runHomeA11y?{axeViolations:0}:{}),thirdPartyRequests:0,errors};
 } finally {await context.close();}
}
async function runLane(locale,name){
 const browser=browsers[name];
 const {t, lang, projects: translated}=await loadLocale(locale,catalog);
 const home=base+localePath(locale);
 const other=Object.keys(locales).find(code=>code!==locale);
 const localeOut=`${out}/${locale}`;
 await mkdir(localeOut,{recursive:true});
 const expectedCards=translated.map(entry=>({
  id:entry.id,
  listed:isListed(entry),
  notice:isListed(entry)?null:(entry.withdrawalReason||t('history.notice',{date:entry.sourceUnavailableOn})),
  checked:entry.checked,
  summary:entry.summary,
  relationship:t(`relationship.${entry.relationship}`),
  limitation:entry.limitation,
  cover:covers[entry.id]?{
   src:covers[entry.id].src,
   alt:isGeneratedCover(covers[entry.id])?t('card.coverAltGenerated',{name:entry.name}):t('card.coverAlt',{name:entry.name}),
   generated:isGeneratedCover(covers[entry.id]),
   credit:isGeneratedCover(covers[entry.id])?t('card.coverGenerated'):null,
   readme:covers[entry.id].readme,
  }:null,
 }));
 const widths=name==='chromium'?[1440,768,390,320]:[1440,390];
 const laneContexts=[];
 for(const width of widths){
  laneContexts.push(await runWidth({browser,locale,t,lang,translated,expectedCards,home,other,localeOut,name,width}));
 }
 const nojs=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});
 try {
  const p=await nojs.newPage();
  await p.goto(home);
  assert.equal(await p.locator('.project-card:visible').count(),total);
  assert.equal(await p.locator('.directory-tools:visible').count(),0);
  assert.equal(await p.locator('.filters:visible').count(),0);
  assert.equal(await p.locator('#guide-links a:visible').count(), Object.keys(guidePages).length);
  await p.locator('.category-links summary').click();
  assert.equal(await p.locator('.category-links a:visible').count(), purposes.length-1);
  await p.locator(`.category-links a[href="${localePath(locale, 'categories/games/')}"]`).click();
  await p.waitForURL(base+localePath(locale, 'categories/games/'));
  assert.equal(await p.locator('h1').textContent(), t('category.games'));
  await p.goto(home);
  assert.equal(await p.locator('.cover-image').count(),Object.keys(covers).length);
  await p.locator('#dx-ball .cover-image').scrollIntoViewIfNeeded();
  await p.waitForFunction(()=>document.querySelector('#dx-ball .cover-image').naturalWidth>0);
  await p.locator('#notion summary').click();
  assert(await p.locator('#notion .evidence-body').isVisible());
  await p.locator(`[data-language="${other}"]`).click();
  // A navigation can commit before its streamed catalog has finished parsing.
  await p.waitForURL(base+localePath(other),{waitUntil:'load'});
  assert.equal(await p.locator('html').getAttribute('lang'),locales[other].lang);
  assert.equal(await p.locator('.project-card:visible').count(),total);
  assert.equal((await p.goto(home+'missing-page-for-test')).status(),404);
  assert.equal(await p.locator('html').getAttribute('lang'),lang);
  assert.equal(await p.locator('h1').innerText(),t('notFound.title1')+'\n'+t('notFound.title2'));
  assert.equal(await p.locator('meta[name="robots"]').getAttribute('content'),'noindex');
  laneContexts.push({locale,engine:name,javascript:false,languageSwitch:true,cards:total,details:true,notFound:404});
 } finally {await nojs.close();}
 if(name==='chromium') {
  const failed=await browser.newContext({viewport:{width:390,height:950},reducedMotion:'reduce'});
  try {
   await failed.addInitScript(key=>localStorage.setItem(key,JSON.stringify({version:1,choice:'rejected',at:Date.now()})),consentKey);
   let release;const gate=new Promise(resolve=>{release=resolve;});
   await failed.route(base+covers['dx-ball'].src,async route=>{await gate;await route.fulfill({status:404,body:''});});
   const fallbackPage=await failed.newPage();const requests=[];
   fallbackPage.on('request',request=>requests.push(request.url()));
   await fallbackPage.goto(home,{waitUntil:'domcontentloaded'});
   const area=fallbackPage.locator('#dx-ball .project-cover');
   await area.scrollIntoViewIfNeeded();const before=await area.boundingBox();release();
   await fallbackPage.waitForFunction(()=>document.querySelector('#dx-ball .project-cover').classList.contains('image-missing'));
   assert.equal(await fallbackPage.locator('#dx-ball .cover-image').isVisible(),false);
   assert(await fallbackPage.locator('#dx-ball .cover-fallback').isVisible());
   const after=await area.boundingBox();assert(Math.abs(before.height-after.height)<1,'Failed image must not collapse its card');
   await fallbackPage.locator('#search').fill('DX-Ball 1.07');
   assert.deepEqual(await fallbackPage.locator('.project-card:visible').evaluateAll(nodes=>nodes.map(node=>node.id)),['dx-ball']);
   assert.equal(requests.filter(unexpectedThirdParty).length,0);
   await fallbackPage.screenshot({path:`${localeOut}/cover-fallback.png`,fullPage:false});
   laneContexts.push({locale,engine:name,width:390,coverFailure:true,layoutStable:true,search:true,thirdPartyRequests:0});
  } finally {await failed.close();}
 }
 laneContexts.push(await checkWarmCache(browser, name, locale, localeOut));
 return laneContexts;
}
try {
 const lanes=Object.keys(locales).flatMap(locale=>['chromium','webkit'].map(name=>runLane(locale,name)));
 report.contexts=(await Promise.all(lanes)).flat();
} finally {
 await Promise.all(Object.values(browsers).map(browser=>browser.close()));
}
// Use native HTTP caching, not Playwright routes (routing disables the cache).
async function checkWarmCache(browser, engine, locale, output) {
 const html = await readFile(`dist${localePath(locale)}index.html`, 'utf8');
 const css = await readFile('dist/styles.css', 'utf8');
 const oldCss = css.replace(/\/\* Locally hosted README previews;[\s\S]*?(?=\/\* Optional analytics:)/, '');
 assert.notEqual(oldCss, css, 'Legacy fixture must omit the cover rules');
 let upgraded = false; const cssRequests = [];
 const server = createServer(async (req, res) => {
  try {
   const url = new URL(req.url, 'http://localhost'); const path = url.pathname;
   const isPage = path === '/legacy' || path === localePath(locale);
   if (path === '/styles.css') cssRequests.push(req.url);
   const bytes = isPage ? (upgraded ? html : html.replace(/\?v=[a-f0-9]{12}/g, '')) : path === '/styles.css' && !upgraded ? oldCss : await readFile('dist' + path);
   const type = isPage ? 'text/html' : path.endsWith('.css') ? 'text/css' : path.endsWith('.js') ? 'text/javascript' : path.endsWith('.webp') ? 'image/webp' : 'image/svg+xml';
   res.writeHead(200, {'Content-Type': type, 'Cache-Control': isPage ? 'no-store' : 'public, max-age=14400, must-revalidate'}).end(bytes);
  } catch { res.writeHead(404).end(); }
 });
 await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
 const fixture = `http://127.0.0.1:${server.address().port}`;
 const context = await browser.newContext({viewport: {width: 1440, height: 950}});
 try {
  const page = await context.newPage(); const requests = []; page.on('request', req => requests.push(req.url()));
  await page.goto(fixture + '/legacy', {waitUntil: 'networkidle'});
  assert(await page.locator('#dx-ball .cover-symbol svg').evaluate(el => el.getBoundingClientRect().width > 100));
  await page.goto(fixture + '/legacy?return=1', {waitUntil: 'networkidle'});
  assert.deepEqual(cssRequests, ['/styles.css'], 'Must really reuse the browser HTTP cache');
  upgraded = true;
  await page.goto(fixture + localePath(locale), {waitUntil: 'networkidle'});
  const stylesheet = await page.locator('link[rel="stylesheet"]').getAttribute('href');
  assert.match(stylesheet, /^\/styles\.css\?v=[a-f0-9]{12}$/, 'Upgrade must bypass the native cached legacy URL');
  assert.deepEqual(cssRequests, ['/styles.css', stylesheet]);
  assert.equal(await page.locator('#dx-ball .cover-symbol svg').evaluate(el => getComputedStyle(el).width), '36px');
  assert(await page.locator('#dx-ball .cover-symbol svg').evaluate(el => el.getBoundingClientRect().width < 50), 'Rendered rotated icon must remain small');
  assert.equal(await page.locator('#dx-ball .cover-fallback').evaluate(el => getComputedStyle(el).opacity), '0');
  await page.locator('#dx-ball .cover-image').scrollIntoViewIfNeeded();
  await page.waitForFunction(() => document.querySelector('#dx-ball .cover-image').naturalWidth > 0);
  await page.locator('#dx-ball .cover-image').evaluate(image => image.decode());
  await page.locator('#search').fill('DX-Ball'); assert.equal(await page.locator('.project-card:visible').count(), 1);
  assert.equal(requests.filter(url => isUnexpectedThirdParty(url, fixture)).length, 0);
  await page.screenshot({path: `${output}/warm-cache-upgrade-${engine}.png`});
  return {locale, engine, warmCacheUpgrade: true, nativeHttpCache: true, legacyCssBypassed: true, cards: total, thirdPartyRequests: 0};
 } finally { await context.close(); server.closeAllConnections(); await new Promise(resolve => server.close(resolve)); }
}
report.completedAt=new Date().toISOString();
report.durationSeconds=Number(((Date.now()-startTime)/1000).toFixed(1));
await writeFile(`${out}/verification.json`,JSON.stringify(report,null,2));
console.log(`PASS: ${report.contexts.length} browser contexts; both locales, Chromium + WebKit, 320–1440px, filters/search, clipboard, language switching, no-JS, localized 404, zero axe violations (${report.durationSeconds}s)`);
