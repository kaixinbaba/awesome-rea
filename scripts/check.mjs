import { articleGuides, articleGuideSlugs, guidePages, groups as guideGroups } from './guides.mjs';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { isListed, isAdEligibleProject, policySensitiveIds, loadProjects, issueLinks, populatedCategories, kinds, assertPolicySafe } from './catalog.mjs';
import { locales, loadLocale, localePath, displayFields } from './i18n.mjs';
import { loadCovers, isGeneratedCover } from './covers.mjs';
import { titleLimit, descriptionLimit } from './seo.mjs';
const data = await loadProjects();
const covers = await loadCovers(data);
const origin = new URL(process.env.SITE_URL || 'https://awesomerea.com').origin;
const headers = await readFile('dist/_headers', 'utf8');
// Cloudflare Pages ignores any _headers line longer than 2,000 characters (including the CSP line).
// The prose on each guide is specific to these upstream reports. Review it when the catalog changes.
const guideRevisions = {
 'b2recomp': 'bec514e9fd8e',
 'forza-horizon1-reimagined': '6dffcbcc98dd',
 'las-recomp': 'a6b4f03844ec',
 'mkw-recomp': '784a87d4ef71',
 'totk-recomp': 'ab1dee5bdb90',
 'xc2-recomp': 'cdd4af97b7da',
 'xcx-recomp': '0d1040fc14e0',
 'zelda-wwhd-recomp': '264f53ee0eca',
};
assert.deepEqual(Object.keys(guideRevisions), Object.values(guideGroups).flat().sort());
for (const [id, revision] of Object.entries(guideRevisions)) {
 const project = data.find(p => p.id === id);
 assert(project.evidence.includes('/blob/' + revision), `Recheck guide.note.${id} against the new evidence`);
}
for (const line of headers.split('\n')) assert(line.length <= 2000, `_headers line exceeds Cloudflare Pages 2,000-character limit (${line.length}): ${line.slice(0, 40)}`);
assert(/^  Content-Security-Policy: /m.test(headers), 'Missing enforced CSP');
const cspLine = headers.match(/^  Content-Security-Policy: (.+)$/m)[1];
const scriptSrc = cspLine.match(/script-src ([^;]+)/)?.[1] || '';
assert(!scriptSrc.includes('unsafe-'), 'script-src must not allow unsafe-*');
for (const host of ['https://www.pvuv.ai', 'https://in.pvuv.ai', 'https://pagead2.googlesyndication.com', 'https://googleads.g.doubleclick.net', 'https://fundingchoicesmessages.google.com', 'https://*.adtrafficquality.google']) {
 assert(cspLine.includes(host), `Missing PVUV/AdSense/CMP CSP host: ${host}`);
}
const adsTxt = await readFile('dist/ads.txt', 'utf8');
assert(adsTxt.includes('google.com, pub-4802329815278145, DIRECT, f08c47fec0942fa0'), 'Invalid dist/ads.txt');
for (const [docFile, prefix] of [['docs/development.md', '- Current list:'], ['docs/development.zh-CN.md', '- 当前名单：']]) {
 const docText = await readFile(docFile, 'utf8');
 const line = docText.split('\n').find(l => l.startsWith(prefix));
 assert(line, `${docFile}: missing policy-sensitive list line`);
 const docIds = [...line.matchAll(/`([a-z0-9-]+)`/g)].map(m => m[1]);
 assert.equal(docIds.length, policySensitiveIds.size, `${docFile}: policy-sensitive list count mismatch`);
 assert.deepEqual(new Set(docIds), policySensitiveIds, `${docFile}: policy-sensitive list out of sync with catalog.mjs`);
}
const trustPages = ['about/', 'contact/', 'privacy/', 'terms/'];
const allowedMailto = 'mailto:support@awesomerea.com';
const esc = value => value.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const historical = data.filter(p => !isListed(p));
function checkHistory(html, p, t) {
 assert(html.includes(esc(p.withdrawalReason || t('history.notice', { date: p.sourceUnavailableOn }))), p.id + ': missing reason for archival');
 assert(html.includes(`<time datetime="${p.checked}">${p.checked}</time>`), p.id + ': missing previous review');
 for (const url of [p.url, p.evidence, p.secondary, p.licenseUrl].filter(Boolean)) {
  assert(!html.includes(esc(url)) && !html.includes(url), p.id + ': withdrawn URL still public');
 }
}
for (const locale of Object.keys(locales)) {
 const { lang, projects, og, t } = await loadLocale(locale, data);
 const current = projects.filter(isListed);
 for (const page of ['', 'method/', ...trustPages, '404.html', ...Object.values(guidePages)]) {
  const pagePath = localePath(locale, page);
  const file = `dist${pagePath}${pagePath.endsWith('/') ? 'index.html' : ''}`;
  const html = await readFile(file, 'utf8');
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, `${file}: one h1`);
  assert(html.includes(`<html lang="${lang}">`));
  assert(html.includes('name="description"'));
  assert(html.includes('<meta name="google-adsense-account" content="ca-pub-4802329815278145">'), `${file}: missing AdSense account meta`);
  assert(!html.includes('adsbygoogle.js'), `${file}: AdSense loader must stay production-gated in analytics.js`);
  const expectsAds = Object.values(guidePages).includes(page);
  assert.equal(html.includes('data-adsense="true"'), expectsAds, `${file}: unexpected data-adsense`);
  assert.equal(html.includes('id="ads-privacy-settings"'), expectsAds, `${file}: unexpected ads-privacy-settings`);
  assert(html.includes(`rel="canonical" href="${origin}${pagePath}"`));
  assert(html.includes(`property="og:url" content="${origin}${pagePath}"`));
  assert(html.includes(`property="og:image" content="${origin}/${og}"`));
  for (const [code, l] of Object.entries(locales)) {
   assert(html.includes(`rel="alternate" hreflang="${l.lang}" href="${origin}${localePath(code, page)}"`));
   assert(html.includes(`data-language="${code}" lang="${l.lang}" hreflang="${l.lang}" href="${localePath(code, page)}"`));
  }
  assert(html.includes(`hreflang="x-default" href="${origin}${localePath('en', page)}"`));
  assert(!/https:\/\/(?:claude\.ai|(?:[^/]+\.)?anthropic\.com)/i.test(html));
  for (const match of html.matchAll(/(?:href|src)="(\/(?!\/)[^"#?]*)/g)) {
   const local = decodeURIComponent(match[1]);
   const target = 'dist' + local + (local.endsWith('/') ? 'index.html' : '');
   assert((await stat(target)).isFile(), `Missing internal asset: ${target}`);
  }
  // Content-derived URLs protect returning visitors with still-fresh old assets.
  for (const name of ['styles.css', 'locale.js', 'analytics.js', ...(page === '' ? ['app.js'] : [])]) {
   const hash = createHash('sha256').update(await readFile(`dist/${name}`)).digest('hex').slice(0, 12);
   assert(html.includes(`"/${name}?v=${hash}"`), `${file}: stale-cache-safe ${name} reference required`);
   assert(!html.includes(`"/${name}"`), `${file}: unversioned ${name} reference`);
  }
  assert.equal(html.includes('content="noindex"'), page === '404.html');
  if (page === '') {
   assert.equal((html.match(/class="project-card"/g) || []).length, projects.length);
   assert.equal((html.match(/class="cover-image"/g) || []).length, Object.keys(covers).length);
   assert.equal((html.match(/class="cover-fallback"/g) || []).length, projects.length);
   for (const p of projects) {
    if (covers[p.id]) {
     const c = covers[p.id];
     const alt = isGeneratedCover(c) ? t('card.coverAltGenerated', { name: p.name }) : t('card.coverAlt', { name: p.name });
     assert(html.includes(`src="${c.src}" width="${c.width}" height="${c.height}" alt="${esc(alt)}" loading="lazy" decoding="async"`));
     if (isGeneratedCover(c)) assert(html.includes(esc(t('card.coverGenerated'))), `${p.id}: generated credit missing`);
     else assert(html.includes(`href="${c.readme}"`), `${p.id}: image source credit missing`);
     assert(html.includes(`href="${localePath(locale, `projects/${p.id}/`)}"`), `${p.id}: detail permalink missing`);
    }
    assert(html.includes(`id="${p.id}" class="project-card" data-category="${p.category}" data-kind="${p.kind}"`));
    if (!isListed(p)) {
     checkHistory(html, p, t);
     continue;
    }
    assert(html.includes(p.evidence), `${p.id}: primary evidence missing`);
    for (const key of displayFields.filter(k => k !== 'listSummary' && Object.hasOwn(p, k))) assert(html.includes(esc(p[key])), `${locale}/${p.id}: missing ${key}`);
   }
   for (const [key] of populatedCategories(projects)) assert(html.includes(`data-filter="${key}"`));
   for (const key of Object.keys(kinds).filter(k => projects.some(p => p.kind === k))) assert(html.includes(`<option value="${key}">`));
   const json = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1];
   const structured = JSON.parse(json);
   const graph = structured['@graph'];
   assert(Array.isArray(graph), 'homepage JSON-LD must use @graph');
   const website = graph.find(n => n['@type'] === 'WebSite');
   const org = graph.find(n => n['@type'] === 'Organization');
   const itemList = graph.find(n => n['@type'] === 'ItemList');
   assert.equal(website?.name, 'Awesome REA');
   assert.equal(website?.alternateName, 'awesome-rea');
   assert.equal(website.url, origin + pagePath);
   assert.equal(website.sameAs, 'https://github.com/kaixinbaba/awesome-rea');
   assert.equal(org?.['@id'], `${origin}/#organization`);
   assert.equal(org?.name, 'Awesome REA');
   assert.equal(org?.url, `${origin}/`);
   assert.deepEqual(org?.sameAs, ['https://github.com/kaixinbaba/awesome-rea', `${origin}/`]);
   assert.equal(org?.founder?.url, 'https://github.com/kaixinbaba');
   assert(html.includes(esc(t('hero.eyebrow'))) && html.includes(`href="${website.sameAs}"`));
   for (const path of [...Object.values(guidePages), ...populatedCategories(projects).map(([key]) => `categories/${key}/`)]) {
    assert(html.includes(`href="${localePath(locale, path)}"`), `Missing homepage navigation: ${path}`);
   }
   assert.equal(website?.inLanguage, lang);
   assert.equal(itemList?.inLanguage, lang);
   assert.equal(itemList?.numberOfItems, current.length);
   assert.deepEqual(itemList.itemListElement.map(item => item.url), current.map(p => `${origin}${localePath(locale, `projects/${p.id}/`)}`));
   assert(html.includes(esc(t('hero.optional'))));
  }
  if (Object.values(guidePages).includes(page)) {
   if (articleGuideSlugs.includes(page)) {
    const [, article] = Object.entries(articleGuides).find(([, g]) => g.slug === page);
    const data = article.locales[locale];
    assert(html.includes(`<h1>${esc(data.h1)}</h1>`), `${file}: article h1`);
    assert(data.title.length <= titleLimit, `${file}: article title exceeds ${titleLimit}`);
    assert(data.description.length <= descriptionLimit, `${file}: article description exceeds ${descriptionLimit}`);
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph'];
    const tech = graph.find(n => n['@type'] === 'TechArticle');
    assert.equal(tech?.url, origin + pagePath, `${file}: TechArticle url`);
    const questions = data.sections.flatMap(section => section.questions || []);
    const faq = graph.find(n => n['@type'] === 'FAQPage');
    if (questions.length) {
     assert(questions.length >= 12 && questions.length <= 15, `${file}: FAQ size`);
     assert.equal(new Set(questions.map(([q]) => q)).size, questions.length);
     assert.deepEqual(faq?.mainEntity.map(q => [q.name, q.acceptedAnswer.text]), questions);
     for (const [q, a] of questions) assert(html.includes(`<summary>${esc(q)}<span aria-hidden="true">+</span></summary><p>${esc(a)}</p>`));
     for (const section of data.sections) for (const [href] of section.sources || []) {
      assert(/^https:\/\//.test(href) && html.includes(`href="${esc(href)}"`));
     }
    } else assert(!faq);
    assert.equal(tech?.inLanguage, lang, `${file}: TechArticle lang`);
    assert.equal(tech?.publisher?.['@id'], `${origin}/#organization`, `${file}: TechArticle publisher @id`);
    assert.deepEqual(tech?.publisher?.sameAs, ['https://github.com/kaixinbaba/awesome-rea', `${origin}/`], `${file}: TechArticle publisher sameAs`);
    for (const fig of Object.values(data.figures)) {
     assert(html.includes(`src="${fig.src}"`), `${file}: missing diagram ${fig.src}`);
     assert((await stat(`dist${fig.src}`)).isFile(), `Missing diagram asset: dist${fig.src}`);
    }
    for (const old of historical) assert(!html.includes(old.url), old.id + ': article must not link to a withdrawn project');
   } else {
   const series = page === 'guides/xenoblade-chronicles-recomp/';
   const key = series ? 'xenoblade' : 'status';
   const ids = series ? guideGroups.xenoblade : Object.values(guideGroups).flat();
   assert.equal(ids.length, series ? 2 : 8);
   assert(html.includes(`<h1>${esc(t(`guide.${key}.h1`))}</h1>`));
   assert(html.includes(esc(t(`guide.${key}.lead`))));
   for (const svg of [series ? `/guides/xenoblade-map-${locale === 'en' ? 'en' : 'zh'}.svg` : `/guides/recomp-ruler-${locale === 'en' ? 'en' : 'zh'}.svg`]) {
    assert(html.includes(`src="${svg}"`), `${file}: missing diagram ${svg}`);
    assert((await stat(`dist${svg}`)).isFile(), `Missing diagram asset: dist${svg}`);
   }
   const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph'];
   const collection = graph.find(n => n['@type'] === 'CollectionPage');
   assert.equal(collection.url, origin + pagePath);
   assert.equal(collection.inLanguage, lang);
   assert(t(`guide.${key}.title`).length <= titleLimit);
   assert(t(`guide.${key}.description`).length <= descriptionLimit);
   assert(html.includes(`<time datetime="${collection.dateModified}">${collection.dateModified}</time>`));
   assert.equal(collection.mainEntity.numberOfItems, ids.length);
   assert.deepEqual(collection.mainEntity.itemListElement.map(i => i.url), ids.map(id => origin + localePath(locale, `projects/${id}/`)));
   assert.equal(graph.find(n => n['@type'] === 'BreadcrumbList').itemListElement.at(-1).item, collection.url);
   assert.equal((html.match(/class="milestone"/g) || []).length, ids.length);
   for (const id of ids) {
    const project = projects.find(p => p.id === id);
    assert(html.includes(`id="${id}"`) && html.includes(esc(t('guide.note.' + id))));
    assert(html.includes(`href="${esc(project.evidence)}"`));
    assert(html.includes(`datetime="${project.checked}"`));
   }
   for (const old of historical) assert(!html.includes(old.url), old.id + ': guide must not link to a withdrawn project');
   if (!series) {
    const old = projects.find(p => p.id === 'savage-wind-recomp' && !isListed(p));
    if (old) assert(html.includes(`id="${old.id}"`) && html.includes(esc(t('guide.archived', { name: old.name }))));
   }
   if (series) {
    assert(html.includes('/products/xenoblade-chronicles-definitive-edition-110714/'));
    assert.equal((html.match(/www\.nintendo\.com\/us\/store\/products\//g) || []).length, 4);
    assert.deepEqual(data.filter(p => p.category === 'games' && /Xenoblade Chronicles/i.test(p.target)).map(p => p.id).sort(),
     [...guideGroups.xenoblade].sort(), 'Recheck the title comparison when catalog coverage changes');
   }
   }
  }
  if (page === 'method/') {
   const about = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
   assert.equal(about['@type'], 'AboutPage');
   assert.equal(about.isPartOf.url, origin + localePath(locale));
   assert.equal(about.mainEntity?.['@id'], `${origin}/#organization`);
   assert.deepEqual(about.mainEntity?.sameAs, ['https://github.com/kaixinbaba/awesome-rea', `${origin}/`]);
   assert(html.includes(esc(t('method.history'))));
   for (const name of ['awesomerea.org', 'awesome-rea.com', 'reacher-z/Awesome-REA']) assert(html.includes(name), `${file}: missing disambiguation for ${name}`);
   for (const url of Object.values(issueLinks)) assert(html.includes(url));
   assert(html.includes(esc(t('method.lead'))));
  }
  if (trustPages.includes(page)) {
   const ld = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
   const expectedType = page === 'about/' ? 'AboutPage' : page === 'contact/' ? 'ContactPage' : 'WebPage';
   assert.equal(ld['@type'], expectedType, `${file}: unexpected JSON-LD type`);
   assert.equal(ld.isPartOf.url, origin + localePath(locale));
   if (page === 'about/') {
    assert.equal(ld.mainEntity?.['@id'], `${origin}/#organization`);
    assert.deepEqual(ld.mainEntity?.sameAs, ['https://github.com/kaixinbaba/awesome-rea', `${origin}/`]);
    for (const name of ['awesomerea.org', 'awesome-rea.com', 'reacher-z/Awesome-REA']) assert(html.includes(name), `${file}: missing disambiguation for ${name}`);
   }
   if (page === 'privacy/') {
    assert(html.includes('https://adssettings.google.com/') && html.includes('https://www.aboutads.info/choices/'));
    assert(!/\bno ads\b|无广告/i.test(html), `${file}: outdated no-ads wording`);
   }
   if (page === 'contact/' || page === 'terms/') assert(html.includes(`href="${allowedMailto}"`), `${file}: missing support email`);
  }
  const mailtoMatches = html.match(/mailto:[^"'\s<>]+/g) || [];
  assert(mailtoMatches.every(href => href === allowedMailto), `${file}: unexpected mailto link: ${mailtoMatches.join(', ')}`);
 }
 assert((await stat(`dist/${og}`)).size > 0);
}
for (const url of Object.values(issueLinks)) {
 const file = new URL(url).searchParams.get('template');
 const form = await readFile(`.github/ISSUE_TEMPLATE/${file}`, 'utf8');
 assert(form.includes('body:') && form.includes('required: true') && form.includes('中文'));
}
const suggestionForm = await readFile('.github/ISSUE_TEMPLATE/1-project.yml', 'utf8');
assert(suggestionForm.includes('Independent reimplementation') && suggestionForm.includes('Compatibility project'));
assert(!suggestionForm.includes('with a verifiable REA connection'));
for (const locale of Object.keys(locales)) {
 const { projects, t } = await loadLocale(locale, data);
 for (const p of projects) {
  const page = `projects/${p.id}/`;
  const file = `dist${localePath(locale, page)}index.html`;
  const html = await readFile(file, 'utf8');
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, `${file}: one h1`);
  assert(html.includes(`rel="canonical" href="${origin}${localePath(locale, page)}"`));
  assert.equal(html.includes('content="noindex"'), !isListed(p), `${file}: historical pages must be noindex`);
  assert(!html.includes('adsbygoogle.js'), `${file}: AdSense loader must stay production-gated in analytics.js`);
  assert.equal(html.includes('data-adsense="true"'), isAdEligibleProject(p), `${file}: unexpected data-adsense`);
  assert.equal(html.includes('id="ads-privacy-settings"'), isAdEligibleProject(p), `${file}: unexpected ads-privacy-settings`);
  if (!isListed(p)) {
   checkHistory(html, p, t);
   assert(html.includes(esc(t('history.correct'))));
   if (p.withdrawalReason) assert(html.includes(esc(p.summary)) && !html.includes(esc(t('history.label'))));
  } else {
   assert(html.includes(esc(p.summary)));
   assert(html.includes(esc(p.evidenceScope)));
   assert(html.includes(esc(p.limitation)));
   assert(html.includes(p.evidence));
  }
  if (covers[p.id]) assert(html.includes(`src="${covers[p.id].src}"`));
  if (locale === 'en') {
   assert(html.match(/<title>(.*?)<\/title>/)[1].replace(/&[a-z#0-9]+;/g, 'x').length <= titleLimit, `${file}: title exceeds ${titleLimit} characters`);
   assert(html.match(/name="description" content="(.*?)"/)[1].replace(/&[a-z#0-9]+;/g, 'x').length <= descriptionLimit, `${file}: description exceeds ${descriptionLimit} characters`);
  }
  const relatedLinks = new Set([...(html.match(/<section class="related".*?<\/section>/s)?.[0] || '').matchAll(/href="([^"]+)"/g)].map(m => m[1]));
  for (const old of historical) assert(!relatedLinks.has(localePath(locale, `projects/${old.id}/`)));
  assert(relatedLinks.size >= 4 && [...relatedLinks].every(href => href.startsWith(localePath(locale, 'projects/')) && href !== localePath(locale, page)), `${file}: at least four related project links required`);
  if (guideGroups.xenoblade.includes(p.id)) assert(html.includes(`href="${localePath(locale, guidePages.xenoblade)}"`));
  if (Object.values(guideGroups).flat().includes(p.id)) assert(html.includes(`href="${localePath(locale, guidePages.status)}"`));
  if (['reaguide', 'rea-french-guide'].includes(p.id)) assert(html.includes(`href="${localePath(locale, 'projects/rea/')}"`));
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph'];
  assert.deepEqual(graph.find(n => n['@type'] === 'BreadcrumbList')?.itemListElement.at(-1).item, `${origin}${localePath(locale, page)}`, `${file}: breadcrumb JSON-LD required`);
  const webPage = graph.find(n => n['@type'] === 'WebPage');
  assert.equal(webPage.dateModified, p.sourceUnavailableOn || p.checked);
  assert.equal(!!webPage.about, isListed(p));
  if (p.reviewFirst && isListed(p)) {
   const lead = html.match(/<div class="review-lead">(.+?)<div class="detail-actions">/s)?.[1];
   assert(lead?.includes(esc(p.summary)) && lead.includes(esc(t('detail.authorReport'))), file);
   assert(lead.includes(`href="${esc(p.evidence)}"`) && lead.includes(`datetime="${p.checked}"`), file);
   assert.equal(webPage.description, p.summary);
   assert.equal(webPage.about.description, p.summary);
   assert(html.indexOf('class="review-lead"') < html.indexOf('class="project-cover detail-cover'), file);
  }
 }
 for (const [key] of populatedCategories(projects)) {
  const page = `categories/${key}/`;
  const file = `dist${localePath(locale, page)}index.html`;
  const html = await readFile(file, 'utf8');
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, `${file}: one h1`);
  assert(html.includes(`rel="canonical" href="${origin}${localePath(locale, page)}"`));
  assert.equal(html.includes('content="noindex"'), false, `${file}: category pages must stay indexable`);
  assert(!html.includes('adsbygoogle.js') && !html.includes('data-adsense="true"') && !html.includes('id="ads-privacy-settings"'), `${file}: category pages must stay ad-free`);
  if (key === 'games') for (const k of ['xenoblade', 'status', 'vet', 'routes', 'ports', 'recompia', 'gt', 'gta', 'fh1', 'handheld', 'meitouclient', 'nvrs', 'openyamm', 'redalert2', 'minishcap', 'wwhd', 'gow', 'opents', 'pvz', 'opensmash', 'horizon', 'sm64ds', 'totk', 'ruffle', 'mkw', 'smm2', 'gtavcs', 'openblack']) assert(html.includes(`href="${localePath(locale, guidePages[k])}"`));
  if (key === 'apps') for (const k of ['desktop', 'psd', 'drafts']) assert(html.includes(`href="${localePath(locale, guidePages[k])}"`));
  if (key === 'integrations') assert(html.includes(`href="${localePath(locale, guidePages.plugins)}"`));
  if (key === 'dev-tools') for (const k of ['toolchain', 'hermes', 'kunaghidra', 'hollowshunter']) assert(html.includes(`href="${localePath(locale, guidePages[k])}"`));
  if (key === 'hardware') for (const k of ['openghub']) assert(html.includes(`href="${localePath(locale, guidePages[k])}"`));
  assert.equal((html.match(/class="project-card"/g) || []).length, projects.filter(p => p.category === key).length);
  const list = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]).mainEntity;
  const current = projects.filter(p => p.category === key && isListed(p));
  assert.equal(list.numberOfItems, current.length);
  assert(html.includes(esc(t('category.count', {count: current.length}))));
  const previous = projects.filter(p => p.category === key && !isListed(p));
  if (previous.length) assert(html.includes(esc(t('category.history', {count: previous.length}))));
  assert.deepEqual(list.itemListElement.map(i => i.url), current.map(p => origin + localePath(locale, `projects/${p.id}/`)));
  for (const old of previous) checkHistory(html, old, t);
 }
}
const loadedBlurbs = JSON.parse(await readFile('src/project-detail-blurbs.json', 'utf8'));
for (const [id, byLocale] of Object.entries(loadedBlurbs)) {
 const project = data.find(p => p.id === id);
 assert(project, `${id}: blurb references unknown project`);
 assert(!byLocale.en?.includes(project.summary.trim().slice(0, 30)), `${id}: English blurb duplicates summary`);
 for (const [locale, text] of Object.entries(byLocale)) assertPolicySafe(`${id} blurb (${locale})`, text);
}
const sitemap = await readFile('dist/sitemap.xml', 'utf8');
assert(!sitemap.includes('404'));
const expectedLocs = Object.keys(locales).flatMap(locale => {
 const pages = ['', 'method/', ...trustPages, ...Object.values(guidePages), ...populatedCategories(data).map(([key]) => `categories/${key}/`), ...data.filter(isListed).map(p => `projects/${p.id}/`)];
 return pages.map(page => `${origin}${localePath(locale, page)}`);
});
assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]), expectedLocs);
assert.equal((sitemap.match(/hreflang="/g) || []).length, expectedLocs.length * 3);
assert((await readFile('dist/robots.txt', 'utf8')).includes(`Sitemap: ${origin}/sitemap.xml`));
const redirectLines = (await readFile('dist/_redirects', 'utf8')).split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#'));
assert(!redirectLines.some(l => l.split(/\s+/)[0].includes('*')), 'dist/_redirects must stay exact; no catch-all');
const redirectMap = new Map(redirectLines.map(l => { const [from, to, status] = l.split(/\s+/); return [from, { to, status }]; }));
for (const [from, to] of [
  ['/zh/projects/brawl/）via', '/zh/projects/brawl/'],
  ['/zh/projects/brawl/%EF%BC%89via', '/zh/projects/brawl/'],
  ['/zh/projects/brawl/%ef%bc%89via', '/zh/projects/brawl/'],
  ['/zh/projects/ac-decomp/）via', '/zh/projects/ac-decomp/'],
  ['/zh/projects/ac-decomp/%EF%BC%89via', '/zh/projects/ac-decomp/'],
  ['/zh/projects/ac-decomp/%ef%bc%89via', '/zh/projects/ac-decomp/'],
]) {
  assert.equal(redirectMap.get(from)?.to, to, `missing exact redirect for ${from}`);
  assert.equal(redirectMap.get(from)?.status, '308', `${from} must be a cacheable 308`);
}
console.log(`PASS: ${data.length} entries in both locales, detail+category pages, local assets, translation coverage, hreflang, JSON-LD/CSP, sitemap (${expectedLocs.length} locs) and exact typo redirects`);
