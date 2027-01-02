import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

export const categories = {
  'dev-tools': 'Developer & security tools',
  games: 'Games & game engines',
  apps: 'Desktop & productivity apps',
  hardware: 'Audio, hardware & drivers',
  integrations: 'REA plugins, integrations & packaging',
  learning: 'Tutorials, case studies & resources',
};
export const kinds = {
  tool: 'Analysis tool', reconstruction: 'Reconstruction', interoperability: 'Interoperability',
  integration: 'Integration / packaging', analysis: 'Case study', resource: 'Learning resource',
};
export const relationships = ['Independent reimplementation', 'Compatibility project', 'Upstream REA project', 'Author documents REA use', 'REA maintainer case study', 'REA tooling present', 'REA integration / packaging', 'REA learning resource'];
export const repository = 'https://github.com/kaixinbaba/awesome-rea';
// A failed availability check must not advance the last successful source review.
export const isListed = p => !p.sourceUnavailableOn && !p.withdrawalReason;
export const modifiedOn = p => p.sourceUnavailableOn ?? p.checked;
// Entries documented under "Policy-sensitive entries" in docs/development*.md never load AdSense.
export const policySensitiveIds = new Set([
  'opensmash-ultimate', 'kartpad', 'dusklight', 'totk-recomp', 'savage-wind-recomp', 'las-recomp',
  'sm64ds-decomp', 'khdays-decomp', 'khdays-port', 'battleship', 'oracles-decomp', 'goldeneye-pc-port',
  'sotn-decomp', 'sotc-decomp', 'downhill-revived', 'lain-psx-decompiled', 'zelda-wwhd-recomp', 'b2recomp',
  'metroid-prime-port', 'conker-recompiled', 'mariokart64-recomp', 'nsmb', 'sly1', 'gow-psp-recomp',
  'cogbox', 'redalert2-recomp', 'ff7-decomp', 'bfm-decomp', 'god-hand-decomp', 'vandal-hearts-pc-port',
  'ac-decomp', 'marathon-recomp', 'af', 'rood-reverse', 'brawl', 'fable-2-recomp', 'xcx-recomp',
  'xc2-recomp', 'alienrerecomp', 'srw64-recomp', 'recompia', 'fefw-recomp', 'mkw-recomp', 'gt3-revisited',
  'smm2recomp', 'banjorecomp', 'dk64-recompiled', 'redriver2', 'sdlpal', 'minish-cap-3ds', 'ac6recomp',
  'downpourrecomp', 'gb-recompiled', 'dino-recomp', 'goemon64recomp', 'simpsons-game-recomp', 'aegis', 'rook',
]);
export const isAdEligibleProject = p => isListed(p) && !policySensitiveIds.has(p.id);

// A new evidence date or revised platform list shouldn't promote a project
// across unrelated pages. Retain the prior ranking inputs on editorial refreshes.
export function relatedProjectIds(projects) {
  const words = new Map(projects.map(p => [
    p.id, new Set((p.relatedTarget ?? p.target).toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(word => word.length >= 4)),
  ]));
  const current = projects.filter(isListed);
  return new Map(projects.map(p => {
    const ranked = current.filter(o => o.id !== p.id).map(o => ({
      id: o.id, date: o.relatedDate ?? o.checked, same: Number(o.category === p.category),
      shared: [...words.get(o.id)].filter(word => words.get(p.id).has(word)).length,
    })).sort((a, b) => b.same - a.same || b.shared - a.shared || b.date.localeCompare(a.date) || a.id.localeCompare(b.id));
    return [p.id, ranked.slice(0, 6).map(o => o.id)];
  }));
}
export const issueLinks = {
  suggest: `${repository}/issues/new?template=1-project.yml`,
  correction: `${repository}/issues/new?template=2-correction.yml`,
  bug: `${repository}/issues/new?template=3-website.yml`,
};
// Wording and hosts that read as piracy, cracking or DRM removal. Entries describe reviewed projects; they never point
// readers at game files, keys or cracks (also an ad-network policy requirement). Negative statements such as
// "no keys redistributed" stay allowed; only these phrases and hosts fail.
export const policyBlocked = /prod\.keys|title\.keys|keygen|\bcrack(?:ed|s|ing)?\b|\bwarez\b|\b(?:rom|iso)s?\s+downloads?\b|\bfree\s+downloads?\b|破解|注册机|免费下载/iu;
export const policyBlockedHosts = ['vimm.net', 'romsfun.com', 'cdromance.org', 'romspure.cc', 'nopaystation.com', 'hshop.erista.me', 'wowroms.com', 'coolrom.com.au', 'emuparadise.me'];
export const assertPolicySafe = (label, value) => assert(!policyBlocked.test(value), `${label}: policy-blocked wording`);
export function validateProjects(projects) {
  assert(Array.isArray(projects) && projects.length, 'Catalog must be a nonempty array');
  const ids = new Set(), urls = new Set();
  for (const p of projects) {
    for (const key of ['id','name','initial','category','kind','tag','tone','target','summary','relationship','evidenceScope','status','limitation','license','url','evidence','checked']) {
      assert(typeof p[key] === 'string' && p[key].trim(), `${p.id || 'entry'}: missing ${key}`);
      assert(!/[\u0000-\u001f\u007f]/u.test(p[key]), `${p.id}: control character in ${key}`);
    }
    for (const [key, value] of Object.entries(p)) if (typeof value === 'string') assertPolicySafe(`${p.id}.${key}`, value);
    if (Object.hasOwn(p, 'listSummary')) {
      assert(typeof p.listSummary === 'string' && p.listSummary.trim() && p.listSummary.length <= 160, `${p.id}: listSummary must be 1–160 characters`);
      assert(!/[\u0000-\u001f\u007f]/u.test(p.listSummary), `${p.id}: control character in listSummary`);
    }
    assert(/^[a-z][a-z0-9-]*$/.test(p.id) && !ids.has(p.id), `Invalid/duplicate ID: ${p.id}`); ids.add(p.id);
    assert(Object.hasOwn(categories, p.category), `${p.id}: unknown category`);
    assert(Object.hasOwn(kinds, p.kind), `${p.id}: unknown kind`);
    assert(relationships.includes(p.relationship), `${p.id}: unknown project relationship`);
    assert(['mint','peach','lavender','sand'].includes(p.tone), `${p.id}: invalid tone`);
    assert(/^\d{4}-\d{2}-\d{2}$/.test(p.checked) && new Date(p.checked).toISOString().slice(0,10) === p.checked, `${p.id}: invalid date`);
    assert(p.checked <= new Date().toISOString().slice(0,10), `${p.id}: future source-review date`);
    if (Object.hasOwn(p, 'reviewFirst')) {
      assert(p.reviewFirst === true && p.category === 'games', `${p.id}: reviewFirst requires a game review`);
    }
    if (Object.hasOwn(p, 'relatedDate')) {
      const day = p.relatedDate;
      assert(typeof day === 'string' && /^\d{4}-\d\d-\d\d$/.test(day) && !Number.isNaN(Date.parse(day)) &&
        new Date(day).toISOString().slice(0, 10) === day && day <= p.checked, `${p.id}: invalid related date`);
    }
    if (Object.hasOwn(p, 'relatedTarget')) {
      assert(p.relatedDate && typeof p.relatedTarget === 'string' && p.relatedTarget.trim() &&
        !/[\u0000-\u001f\u007f]/u.test(p.relatedTarget), `${p.id}: invalid related target`);
    }
    if (Object.hasOwn(p, 'withdrawalReason')) {
      assert(typeof p.withdrawalReason === 'string' && p.withdrawalReason.trim() &&
        !/[\u0000-\u001f\u007f]/u.test(p.withdrawalReason) && !p.sourceUnavailableOn,
        `${p.id}: invalid or ambiguous withdrawal reason`);
    }
    if (Object.hasOwn(p, 'sourceUnavailableOn')) {
      const day = p.sourceUnavailableOn;
      assert(typeof day === 'string' && /^\d{4}-\d\d-\d\d$/.test(day) &&
        !Number.isNaN(Date.parse(day)) && new Date(day).toISOString().slice(0, 10) === day &&
        day >= p.checked && day <= new Date().toISOString().slice(0, 10), `${p.id}: invalid source availability date`);
    }
    for (const key of ['url','evidence','secondary','licenseUrl']) if (p[key]) {
      const u = new URL(p[key]);
      assert(u.protocol === 'https:' && !u.username && !u.password, `${p.id}: unsafe ${key}`);
      assert(!/[\s<>"'`\\]/.test(p[key]), `${p.id}: malformed ${key}`);
      assert(!/^(localhost|127\.|0\.|\[|.*\.local$)/.test(u.hostname), `${p.id}: nonpublic ${key}`);
      assert(!policyBlockedHosts.some(host => u.hostname === host || u.hostname.endsWith(`.${host}`)), `${p.id}: policy-blocked host in ${key}`);
    }
    const normalized = new URL(p.url); normalized.hash = '';
    assert(!urls.has(normalized.href), `${p.id}: duplicate project URL`); urls.add(normalized.href);
    assert(!p.secondary || p.secondaryLabel, `${p.id}: secondary link needs a label`);
    assert(p.licenseUrl === null || typeof p.licenseUrl === 'string', `${p.id}: explicit license URL or null required`);
    if (!p.licenseUrl) assert(p.kind === 'analysis' || p.kind === 'resource', `${p.id}: software entries require a license source`);
  }
  for (const id of policySensitiveIds) assert(ids.has(id), `Unknown policy-sensitive ID: ${id}`);
  return projects;
}
export async function loadProjects() { return validateProjects(JSON.parse(await readFile(new URL('../src/projects.json', import.meta.url), 'utf8'))); }
export function populatedCategories(projects) { return Object.entries(categories).filter(([key]) => projects.some(p => p.category === key)); }
