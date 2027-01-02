import assert from 'node:assert/strict';
import { localePath } from './i18n.mjs';
import { isListed } from './catalog.mjs';
import { vetRecompGuide } from '../src/guides/how-to-vet-a-recomp-repo.mjs';
import { routesGuide } from '../src/guides/recomp-vs-decomp-vs-reimplementation.mjs';
import { desktopReaGuide } from '../src/guides/rea-desktop-app-alternatives.mjs';
import { classicPortsGuide } from '../src/guides/classic-game-ports-pc-browser.mjs';
import { toolchainGuide } from '../src/guides/open-source-re-toolchain-map.mjs';
import { recompiaFaqGuide } from '../src/guides/recompia-faq-setup-steam-deck.mjs';
import { gtGuide } from '../src/guides/gran-turismo-3-4-pc-decomp-status.mjs';
import { gtaGuide } from '../src/guides/open-source-gta-engines-compared.mjs';
import { fh1Guide } from '../src/guides/forza-horizon-1-pc-guide.mjs';
import { handheldPortsGuide } from '../src/guides/android-steam-deck-game-ports-guide.mjs';
import { meitouClientGuide } from '../src/guides/meitouclient-kenshi-guide.mjs';
import { nvRsGuide } from '../src/guides/nv-rs-fallout-new-vegas-guide.mjs';
import { openYammGuide } from '../src/guides/openyamm-guide.mjs';
import { redAlert2RecompGuide } from '../src/guides/redalert2-recomp-guide.mjs';
import { minishCap3dsGuide } from '../src/guides/minish-cap-3ds-guide.mjs';
import { zeldaWwhdRecompGuide } from '../src/guides/zelda-wwhd-recomp-guide.mjs';
import { hermesDecompGuide } from '../src/guides/hermes-decomp-guide.mjs';
import { godOfWarRecompGuide } from '../src/guides/god-of-war-recomp-guide.mjs';
import { openTsGuide } from '../src/guides/opents-guide.mjs';
import { pvzPortableGuide } from '../src/guides/pvz-portable-guide.mjs';
import { openSmashUltimateGuide } from '../src/guides/opensmash-ultimate-guide.mjs';
import { horizonMinecraftRustGuide } from '../src/guides/horizon-minecraft-rust-guide.mjs';
import { kunaVsGhidraGuide } from '../src/guides/kuna-vs-ghidra.mjs';
import { hollowsHunterGuide } from '../src/guides/hollows-hunter-guide.mjs';
import { openGHubGuide } from '../src/guides/openghub-guide.mjs';
import { sm64dsDecompGuide } from '../src/guides/sm64ds-decomp-guide.mjs';
import { totkRecompGuide } from '../src/guides/totk-recomp-guide.mjs';
import { ruffleGuide } from '../src/guides/ruffle-guide.mjs';
import { mkwRecompGuide } from '../src/guides/mkw-recomp-guide.mjs';
import { smm2RecompGuide } from '../src/guides/smm2recomp-guide.mjs';
import { gtaVcsRecompGuide } from '../src/guides/gta-vcs-recomp-guide.mjs';
import { openblackGuide } from '../src/guides/openblack-guide.mjs';
import { psdGuide } from '../src/guides/photocraft-psd-round-trip.mjs';
import { draftsGuide } from '../src/guides/reacut-capcut-drafts.mjs';
import { pluginsGuide } from '../src/guides/rea-plugins-mcp.mjs';
import { existingGuideExtras } from '../src/guides/existing-guide-extras.mjs';

// Curated reading lists and long-form illustrated editorial articles.
export const articleGuides = {
  vet: vetRecompGuide,
  routes: routesGuide,
  desktop: desktopReaGuide,
  ports: classicPortsGuide,
  toolchain: toolchainGuide,
  recompia: recompiaFaqGuide,
  gt: gtGuide,
  gta: gtaGuide,
  fh1: fh1Guide,
  handheld: handheldPortsGuide,
  meitouclient: meitouClientGuide,
  nvrs: nvRsGuide,
  openyamm: openYammGuide,
  redalert2: redAlert2RecompGuide,
  minishcap: minishCap3dsGuide,
  wwhd: zeldaWwhdRecompGuide,
  hermes: hermesDecompGuide,
  gow: godOfWarRecompGuide,
  opents: openTsGuide,
  pvz: pvzPortableGuide,
  opensmash: openSmashUltimateGuide,
  horizon: horizonMinecraftRustGuide,
  kunaghidra: kunaVsGhidraGuide,
  hollowshunter: hollowsHunterGuide,
  openghub: openGHubGuide,
  sm64ds: sm64dsDecompGuide,
  totk: totkRecompGuide,
  ruffle: ruffleGuide,
  mkw: mkwRecompGuide,
  smm2: smm2RecompGuide,
  gtavcs: gtaVcsRecompGuide,
  openblack: openblackGuide,
  psd: psdGuide,
  drafts: draftsGuide,
  plugins: pluginsGuide,
};
export const guidePages = {
  xenoblade: 'guides/xenoblade-chronicles-recomp/',
  status: 'guides/recomp-status/',
  vet: vetRecompGuide.slug,
  routes: routesGuide.slug,
  desktop: desktopReaGuide.slug,
  ports: classicPortsGuide.slug,
  toolchain: toolchainGuide.slug,
  recompia: recompiaFaqGuide.slug,
  gt: gtGuide.slug,
  gta: gtaGuide.slug,
  fh1: fh1Guide.slug,
  handheld: handheldPortsGuide.slug,
  meitouclient: meitouClientGuide.slug,
  nvrs: nvRsGuide.slug,
  openyamm: openYammGuide.slug,
  redalert2: redAlert2RecompGuide.slug,
  minishcap: minishCap3dsGuide.slug,
  wwhd: zeldaWwhdRecompGuide.slug,
  hermes: hermesDecompGuide.slug,
  gow: godOfWarRecompGuide.slug,
  opents: openTsGuide.slug,
  pvz: pvzPortableGuide.slug,
  opensmash: openSmashUltimateGuide.slug,
  horizon: horizonMinecraftRustGuide.slug,
  kunaghidra: kunaVsGhidraGuide.slug,
  hollowshunter: hollowsHunterGuide.slug,
  openghub: openGHubGuide.slug,
  sm64ds: sm64dsDecompGuide.slug,
  totk: totkRecompGuide.slug,
  ruffle: ruffleGuide.slug,
  mkw: mkwRecompGuide.slug,
  smm2: smm2RecompGuide.slug,
  gtavcs: gtaVcsRecompGuide.slug,
  openblack: openblackGuide.slug,
  psd: psdGuide.slug,
  drafts: draftsGuide.slug,
  plugins: pluginsGuide.slug,
};
export const articleGuideSlugs = Object.values(articleGuides).map(g => g.slug);
export const guideDate = '2026-12-21';
export const groups = {
  xenoblade: ['xc2-recomp', 'xcx-recomp'],
  zelda: ['totk-recomp', 'las-recomp', 'zelda-wwhd-recomp'],
  racing: ['forza-horizon1-reimagined', 'mkw-recomp'],
  action: ['b2recomp'],
};
const editionNames = [
  ['original', 'xenoblade-chronicles-definitive-edition-110714', null],
  ['x', 'xenoblade-chronicles-x-definitive-edition-switch', 'xcx-recomp'],
  ['two', 'xenoblade-chronicles-2-switch', 'xc2-recomp'],
  ['three', 'xenoblade-chronicles-3-switch', null],
];
const records = Object.values(groups).flat();
assert.equal(records.length, new Set(records).size, 'Duplicate guide record');

// Readers use both the original titles and localized names in either language.
const searchTerms = {
  xenoblade: 'Xenoblade Chronicles recomp XC2 XCX editions comparison 异度神剑 异度之刃 重编译版本对照',
  status: 'game recomp status recompilation progress playability playable 游戏重编译进度 可玩性 能玩到哪',
  vet: vetRecompGuide.searchTerms,
  routes: routesGuide.searchTerms,
  desktop: desktopReaGuide.searchTerms,
  ports: classicPortsGuide.searchTerms,
  toolchain: toolchainGuide.searchTerms,
  recompia: recompiaFaqGuide.searchTerms,
  gt: gtGuide.searchTerms,
  gta: gtaGuide.searchTerms,
  fh1: fh1Guide.searchTerms,
  handheld: handheldPortsGuide.searchTerms,
  meitouclient: meitouClientGuide.searchTerms,
  nvrs: nvRsGuide.searchTerms,
  openyamm: openYammGuide.searchTerms,
  redalert2: redAlert2RecompGuide.searchTerms,
  minishcap: minishCap3dsGuide.searchTerms,
  wwhd: zeldaWwhdRecompGuide.searchTerms,
  hermes: hermesDecompGuide.searchTerms,
  gow: godOfWarRecompGuide.searchTerms,
  opents: openTsGuide.searchTerms,
  pvz: pvzPortableGuide.searchTerms,
  opensmash: openSmashUltimateGuide.searchTerms,
  horizon: horizonMinecraftRustGuide.searchTerms,
  kunaghidra: kunaVsGhidraGuide.searchTerms,
  hollowshunter: hollowsHunterGuide.searchTerms,
  openghub: openGHubGuide.searchTerms,
  sm64ds: sm64dsDecompGuide.searchTerms,
  totk: totkRecompGuide.searchTerms,
  ruffle: ruffleGuide.searchTerms,
  mkw: mkwRecompGuide.searchTerms,
  smm2: smm2RecompGuide.searchTerms,
  gtavcs: gtaVcsRecompGuide.searchTerms,
  openblack: openblackGuide.searchTerms,
  psd: psdGuide.searchTerms,
  drafts: draftsGuide.searchTerms,
  plugins: pluginsGuide.searchTerms,
};

export function guideRenderer({ locale, lang, projects, covers = {}, origin, home, methodPath, detailHref, categoryHref, organizationLd, t, s, esc, ext }) {
  const catalog = new Map(projects.filter(isListed).map(p => [p.id, p]));
  const withdrawn = projects.find(p => p.id === 'savage-wind-recomp' && !isListed(p));
  for (const id of records) assert.equal(catalog.get(id)?.category, 'games', 'Review guide record: ' + id);
  for (const article of Object.values(articleGuides)) {
    for (const id of article.featuredProjects) assert(catalog.has(id), 'Article references unlisted project: ' + id);
  }
  const path = key => localePath(locale, guidePages[key]);
  const guideLabel = key => articleGuides[key] ? esc(articleGuides[key].locales[locale].link) : s('guide.' + key + '.link');
  const link = key => `<a href="${path(key)}">${guideLabel(key)}</a>`;
  const links = keys => `<nav class="reading-links" aria-label="${s('guide.label')}">${keys.map(link).join('')}</nav>`;
  const directory = `<nav id="guide-links" aria-label="${s('guide.label')}">
    <strong>${s('guide.label')}</strong>
    ${['status', 'xenoblade', 'vet', 'routes', 'desktop', 'ports', 'toolchain', 'recompia', 'gt', 'gta', 'fh1', 'handheld', 'meitouclient', 'nvrs', 'openyamm', 'redalert2', 'minishcap', 'wwhd', 'hermes', 'gow', 'opents', 'pvz', 'opensmash', 'horizon', 'kunaghidra', 'hollowshunter', 'openghub', 'sm64ds', 'totk', 'ruffle', 'mkw', 'smm2', 'gtavcs', 'openblack', 'psd', 'drafts', 'plugins'].map(key => `<a href="${path(key)}" data-search="${esc(searchTerms[key])}">${guideLabel(key)}</a>`).join('')}
  </nav>`;
  function related(id) {
    if (['reaguide', 'rea-french-guide'].includes(id)) {
      return `<p class="reading-note">${s('guide.community')} <a href="${detailHref('rea')}">${s('guide.rea')}</a></p>`;
    }
    const keys = [];
    if (groups.xenoblade.includes(id)) keys.push('xenoblade');
    if (records.includes(id)) keys.push('status');
    for (const [key, article] of Object.entries(articleGuides)) {
      if (article.featuredProjects.includes(id)) keys.push(key);
    }
    return keys.length ? links(keys) : '';
  }
  function editions() {
    return `<section class="edition-list" aria-labelledby="edition-heading">
      <h2 id="edition-heading">${s('guide.editions')}</h2>
      <p>${s('guide.editionHelp')}</p>
      <dl>${editionNames.map(([key, slug, id]) => `<div>
        <dt>${ext('https://www.nintendo.com/us/store/products/' + slug + '/', t('guide.edition.' + key))}</dt>
        <dd>${id ? `<a href="#${id}">${esc(catalog.get(id).name)} ↓</a>` : s('guide.unlisted')}</dd>
      </div>`).join('')}</dl>
    </section>`;
  }
  function projectNote(id) {
    const p = catalog.get(id);
    return `<article class="milestone" id="${id}">
      <div class="record-top"><h3><a href="${detailHref(id)}">${esc(p.name)}</a></h3>
      <span>${s('guide.dated')} <time datetime="${p.checked}">${p.checked}</time></span></div>
      <p class="record-target">${esc(p.target.split(/\s*·\s*/)[0])}</p>
      <p>${s('guide.note.' + id)}</p>
      <div class="record-sources">${ext(p.evidence, t('guide.evidence'))}<a href="${detailHref(id)}">${s('guide.limits')} →</a></div>
    </article>`;
  }
  function articleCard(item) {
    const p = catalog.get(item.id);
    const img = covers[item.id];
    const generated = img && img.kind === 'generated';
    const alt = generated ? s('card.coverAltGenerated', { name: p.name }) : s('card.coverAlt', { name: p.name });
    const thumb = img ? `<div class="guide-card-media"><img src="${img.src}" width="${img.width}" height="${img.height}" alt="${alt}" loading="lazy" decoding="async"></div>` : '';
    return `<article class="guide-card" id="example-${p.id}">
      ${thumb}
      <div class="guide-card-body">
        <div class="record-top"><h3><a href="${detailHref(p.id)}">${esc(p.name)}</a></h3></div>
        <p class="guide-card-meta">${esc(p.license)} · ${s('guide.dated')} <time datetime="${p.checked}">${p.checked}</time></p>
        <p>${esc(item.note)}</p>
        <div class="record-sources">${ext(p.evidence, t('guide.evidence'))}<a href="${detailHref(p.id)}">${s('guide.limits')} →</a></div>
      </div>
    </article>`;
  }
  function renderArticle(key) {
    const article = articleGuides[key];
    const data = article.locales[locale];
    const url = origin + path(key);
    const lastmod = article.dateModified;
    const firstFigure = Object.values(data.figures)[0];
    const cat = article.category || 'games';
    const graph = [
      { '@type': 'BreadcrumbList', itemListElement: [
        ['Awesome REA', home], [t(`category.${cat}`), categoryHref(cat)], [data.link, path(key)],
      ].map(([name, href], i) => ({ '@type': 'ListItem', position: i + 1, name, item: origin + href })) },
      {
        '@type': 'TechArticle', '@id': url + '#article', url, headline: data.h1, description: data.description,
        inLanguage: lang, datePublished: article.datePublished, dateModified: lastmod,
        mainEntityOfPage: url,
        author: { '@type': 'Person', name: article.author, url: 'https://github.com/kaixinbaba' },
        publisher: organizationLd || { '@type': 'Organization', name: 'Awesome REA', url: origin + home },
        image: firstFigure ? [origin + firstFigure.src] : undefined,
      },
    ];
    const questions = data.sections.flatMap(section => section.questions || []);
    if (questions.length) graph.push({
      '@type': 'FAQPage', '@id': url + '#questions', inLanguage: lang,
      mainEntity: questions.map(([name, text]) => ({
        '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text },
      })),
    });
    const extraJsonLd = `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c')}</script>`;
    const renderFigure = figKey => {
      const fig = data.figures[figKey];
      return `<figure class="guide-figure"><img src="${fig.src}" width="${fig.width}" height="${fig.height}" alt="${esc(fig.alt)}" loading="lazy" decoding="async"><figcaption>${esc(fig.caption)}</figcaption></figure>`;
    };
    const renderTable = (table, label) => `<div class="table-scroll" tabindex="0" role="region" aria-label="${esc(label)}"><table class="guide-table"><thead><tr>${table.headers.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${table.rows.map(row => `<tr>${row.map((cell, i) => i === 0 ? `<th scope="row">${esc(cell)}</th>` : `<td data-label="${esc(table.headers[i])}">${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    const renderQuestions = items => `<div class="faq-list">${items.map(([q, a]) =>
      `<details><summary>${esc(q)}<span aria-hidden="true">+</span></summary><p>${esc(a)}</p></details>`).join('')}</div>`;
    const body = `<main id="main" class="guide-page guide-article wrap">
    <nav class="detail-nav" aria-label="${s('guide.breadcrumb')}"><a class="text-link" href="${home}">Awesome REA</a><span aria-hidden="true">/</span><a class="text-link" href="${categoryHref(cat)}">${s(`category.${cat}`)}</a></nav>
    <article>
      <header class="guide-intro">
        <p class="eyebrow">${esc(data.eyebrow)} · ${esc(data.readTime)}</p>
        <h1>${esc(data.h1)}</h1>
        <p>${esc(data.lead)}</p>
        <p class="guide-meta"><span>${esc(data.authorLabel)}: <a href="https://github.com/kaixinbaba" target="_blank" rel="noopener noreferrer">${esc(article.author)}</a></span><span>${esc(data.updatedLabel)}: <time datetime="${lastmod}">${lastmod}</time></span></p>
      </header>
      <aside class="guide-scope"><strong>${esc(data.scopeStrong)}</strong> ${esc(data.scopeText)} <a href="${methodPath}">${s('nav.method')}</a></aside>
      <nav class="guide-toc" aria-label="${esc(data.tocLabel)}"><strong>${esc(data.tocLabel)}</strong><ol>${data.sections.map(sec => `<li><a href="#${sec.id}">${esc(sec.heading)}</a></li>`).join('')}</ol></nav>
      ${data.sections.map(sec => `<section class="article-section" id="${sec.id}" aria-labelledby="h-${sec.id}">
        <h2 id="h-${sec.id}">${esc(sec.heading)}</h2>
        ${sec.paragraphs.map(p => `<p>${esc(p)}</p>`).join('')}
        ${sec.cards ? `<div class="guide-card-grid">${sec.cards.map(articleCard).join('')}</div>` : ''}
        ${sec.afterParagraphs ? sec.afterParagraphs.map(p => `<p>${esc(p)}</p>`).join('') : ''}
        ${sec.table ? renderTable(sec.table, sec.table.label || sec.heading) : ''}
        ${sec.figure ? renderFigure(sec.figure) : ''}${sec.questions ? renderQuestions(sec.questions) : ''}${sec.sources ? `<div class="record-sources">${sec.sources.map(([href, label]) => ext(href, label)).join('')}</div>` : ''}
      </section>`).join('')}
      <section class="guide-question" aria-labelledby="related-reading-heading">
        <h2 id="related-reading-heading">${esc(data.relatedHeading)}</h2>
        <nav class="reading-links" aria-label="${esc(data.relatedHeading)}">${data.relatedLinks.map(l => `<a href="${l.href}">${esc(l.label)}</a>`).join('')}</nav>
      </section>
    </article>
    </main>`;
    return { headData: { title: data.title, description: data.description, extraJsonLd }, body, lastmod };
  }
  function render(key) {
    if (articleGuides[key]) return renderArticle(key);
    const isSeries = key === 'xenoblade';
    const sections = isSeries ? ['xenoblade'] : Object.keys(groups);
    const ids = sections.flatMap(k => groups[k]);
    const lastmod = [guideDate, ...ids.map(id => catalog.get(id).checked)].sort().at(-1);
    const extra = existingGuideExtras[key][locale];
    const url = origin + path(key);
    const title = t('guide.' + key + '.title');
    const description = t('guide.' + key + '.description');
    const label = t('guide.' + key + '.link');
    const graph = [
      { '@type': 'BreadcrumbList', itemListElement: [
        ['Awesome REA', home], [t('category.games'), categoryHref('games')], [label, path(key)],
      ].map(([name, href], i) => ({ '@type': 'ListItem', position: i + 1, name, item: origin + href })) },
      { '@type': 'CollectionPage', '@id': url, url, name: title, description, inLanguage: lang, dateModified: lastmod,
        mainEntity: { '@type': 'ItemList', numberOfItems: ids.length,
          itemListElement: ids.map((id, i) => ({ '@type': 'ListItem', position: i + 1, name: catalog.get(id).name, url: origin + detailHref(id) })) } },
    ];
    const extraJsonLd = `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c')}</script>`;
    const extraSection = `<figure class="guide-figure"><img src="${extra.figure.src}" width="${extra.figure.width}" height="${extra.figure.height}" alt="${esc(extra.figure.alt)}" loading="lazy" decoding="async"><figcaption>${esc(extra.figure.caption)}</figcaption></figure>
    <section class="article-section"><h2>${esc(extra.heading)}</h2>${extra.paragraphs.map(p => `<p>${esc(p)}</p>`).join('')}</section>`;
    const body = `<main id="main" class="guide-page wrap">
    <nav class="detail-nav" aria-label="${s('guide.breadcrumb')}"><a class="text-link" href="${home}">Awesome REA</a><span aria-hidden="true">/</span><a class="text-link" href="${categoryHref('games')}">${s('category.games')}</a></nav>
    <header class="guide-intro"><p class="eyebrow">${s('guide.label')} · ${s('guide.updated')} <time datetime="${lastmod}">${lastmod}</time></p><h1>${s('guide.' + key + '.h1')}</h1>
    <p>${s('guide.' + key + '.lead')}</p></header>
    ${isSeries ? editions() : `<nav class="guide-jumps" aria-label="${s('guide.jump')}">${sections.map(k => `<a href="#group-${k}">${s('guide.group.' + k)} <span>${groups[k].length}</span></a>`).join('')}</nav>`}
    <aside class="guide-scope"><strong>${s('guide.scope')}</strong> ${s('guide.dates')} <a href="${methodPath}">${s('nav.method')}</a></aside>
    ${extraSection}
    ${sections.map(k => `<section class="guide-group" aria-labelledby="group-${k}">
      <h2 id="group-${k}">${s('guide.group.' + k)}</h2>
      <div class="record-grid">${groups[k].map(projectNote).join('')}</div>
      </section>`).join('')}
    ${!isSeries && withdrawn ? `<p id="${withdrawn.id}" class="reading-note">${s('guide.archived', {name: withdrawn.name})} <a href="${detailHref(withdrawn.id)}">${s('history.record')}</a></p>` : ''}
    <section class="guide-question"><h2>${s('guide.' + key + '.question')}</h2><p>${s('guide.' + key + '.answer')}</p></section>
    ${links([isSeries ? 'status' : 'xenoblade', 'vet', 'routes', 'ports'])}
    </main>`;
    return { headData: { title, description, extraJsonLd }, body, lastmod };
  }
  return { related, links, render, directory };
}
