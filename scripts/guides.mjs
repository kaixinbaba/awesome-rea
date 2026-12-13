import assert from 'node:assert/strict';
import { localePath } from './i18n.mjs';
import { isListed } from './catalog.mjs';

// Curated reading lists. Keep project metadata and evidence in the catalog.
export const guidePages = {
  xenoblade: 'guides/xenoblade-chronicles-recomp/',
  status: 'guides/recomp-status/',
};
export const guideDate = '2026-12-13';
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
};

export function guideRenderer({ locale, lang, projects, origin, home, methodPath, detailHref, categoryHref, t, s, esc, ext }) {
  const catalog = new Map(projects.filter(isListed).map(p => [p.id, p]));
  const withdrawn = projects.find(p => p.id === 'savage-wind-recomp' && !isListed(p));
  for (const id of records) assert.equal(catalog.get(id)?.category, 'games', 'Review guide record: ' + id);
  const path = key => localePath(locale, guidePages[key]);
  const link = key => `<a href="${path(key)}">${s('guide.' + key + '.link')}</a>`;
  const links = keys => `<nav class="reading-links" aria-label="${s('guide.label')}">${keys.map(link).join('')}</nav>`;
  const directory = `<nav id="guide-links" aria-label="${s('guide.label')}">
    <strong>${s('guide.label')}</strong>
    ${['status', 'xenoblade'].map(key => `<a href="${path(key)}" data-search="${esc(searchTerms[key])}">${s('guide.' + key + '.link')}</a>`).join('')}
  </nav>`;
  function related(id) {
    if (['reaguide', 'rea-french-guide'].includes(id)) {
      return `<p class="reading-note">${s('guide.community')} <a href="${detailHref('rea')}">${s('guide.rea')}</a></p>`;
    }
    if (!records.includes(id)) return '';
    return links(groups.xenoblade.includes(id) ? ['xenoblade', 'status'] : ['status']);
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
  function render(key) {
    const isSeries = key === 'xenoblade';
    const sections = isSeries ? ['xenoblade'] : Object.keys(groups);
    const ids = sections.flatMap(k => groups[k]);
    const lastmod = [guideDate, ...ids.map(id => catalog.get(id).checked)].sort().at(-1);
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
    const body = `<main id="main" class="guide-page wrap">
    <nav class="detail-nav" aria-label="${s('guide.breadcrumb')}"><a class="text-link" href="${home}">Awesome REA</a><span aria-hidden="true">/</span><a class="text-link" href="${categoryHref('games')}">${s('category.games')}</a></nav>
    <header class="guide-intro"><p class="eyebrow">${s('guide.label')} · ${s('guide.updated')} <time datetime="${lastmod}">${lastmod}</time></p><h1>${s('guide.' + key + '.h1')}</h1>
    <p>${s('guide.' + key + '.lead')}</p></header>
    ${isSeries ? editions() : `<nav class="guide-jumps" aria-label="${s('guide.jump')}">${sections.map(k => `<a href="#group-${k}">${s('guide.group.' + k)} <span>${groups[k].length}</span></a>`).join('')}</nav>`}
    <aside class="guide-scope"><strong>${s('guide.scope')}</strong> ${s('guide.dates')} <a href="${methodPath}">${s('nav.method')}</a></aside>
    ${sections.map(k => `<section class="guide-group" aria-labelledby="group-${k}">
      <h2 id="group-${k}">${s('guide.group.' + k)}</h2>
      <div class="record-grid">${groups[k].map(projectNote).join('')}</div>
      </section>`).join('')}
    ${!isSeries && withdrawn ? `<p id="${withdrawn.id}" class="reading-note">${s('guide.archived', {name: withdrawn.name})} <a href="${detailHref(withdrawn.id)}">${s('history.record')}</a></p>` : ''}
    <section class="guide-question"><h2>${s('guide.' + key + '.question')}</h2><p>${s('guide.' + key + '.answer')}</p></section>
    ${links([isSeries ? 'status' : 'xenoblade'])}
    </main>`;
    return { headData: { title, description, extraJsonLd }, body, lastmod };
  }
  return { related, links, render, directory };
}
