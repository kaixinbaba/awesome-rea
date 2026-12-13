import test from 'node:test';
import assert from 'node:assert/strict';
import { isListed, loadProjects, validateProjects, populatedCategories, relatedProjectIds } from './catalog.mjs';
import { renderCatalog, updateReadme } from './readme.mjs';
import { loadCovers, validateCovers } from './covers.mjs';
const projects = await loadProjects();
const covers = await loadCovers(projects);
const changed = modify => { const copy = structuredClone(projects); modify(copy); return copy; };

test('rechecking evidence preserves the related list while an unavailable source leaves it', () => {
  const records = [
    { id: 'a', target: 'example console', checked: '2026-01-01' },
    { id: 'b', target: 'other engine', checked: '2026-01-02' },
    { id: 'c', target: 'third project', checked: '2026-01-01' },
  ];
  const before = relatedProjectIds(records);
  Object.assign(records[2], { relatedDate: records[2].checked, relatedTarget: records[2].target,
    checked: '2026-01-03', target: 'example console' });
  assert.deepEqual(relatedProjectIds(records), before);
  records[1].sourceUnavailableOn = '2026-01-04';
  assert.deepEqual(relatedProjectIds(records).get('a'), ['c']);
});

test('purpose and output type stay independent; empty groups stay hidden', () => {
  assert.equal(projects.find(p => p.id === 'openbattlefield2').category, 'games');
  assert.equal(projects.find(p => p.id === 'openbattlefield2').relationship, 'REA tooling present');
  assert(!populatedCategories(projects.filter(p => p.category !== 'apps')).some(([key]) => key === 'apps'));
});
test('independent reimplementations and compatibility projects do not need REA provenance', () => {
  for (const relationship of ['Independent reimplementation', 'Compatibility project']) {
    const independent = changed(p => {
      p[0].relationship = relationship;
      p[0].evidenceScope = 'The author documents an independent implementation of a public file format.';
    });
    assert.doesNotThrow(() => validateProjects(independent));
  }
});
for (const [name, mutate] of [
  ['duplicate IDs', p => p[1].id = p[0].id],
  ['duplicate canonical project URLs', p => p[1].url = p[0].url + '#duplicate'],
  ['unknown purpose', p => p[0].category = 'reconstruction'],
  ['unknown type', p => p[0].kind = 'tooling'],
  ['unknown relationship', p => p[0].relationship = 'Definitely all built by REA'],
  ['attribute-like ID', p => p[0].id = 'bad" onclick="alert(1)'],
  ['piracy wording', p => p[0].limitation = 'Free download of the game included.'],
  ['crack wording', p => p[0].summary = 'Ships a crack for the license check.'],
  ['ROM-site link', p => { p[0].secondary = 'https://vimm.net/vault/1'; p[0].secondaryLabel = 'Mirror'; }],
  ['CSS injection', p => p[0].tone = 'mint" onclick="alert(1)'],
  ['non-HTTPS evidence', p => p[0].evidence = 'javascript:alert(1)'],
  ['credential-bearing source', p => p[0].evidence = 'https://secret@example.com/'],
  ['private source', p => p[0].evidence = 'https://localhost/private'],
  ['malformed source URL', p => p[0].evidence = 'https://example.com/" onclick='],
  ['control character', p => p[0].summary = 'first\nsecond'],
  ['empty list description', p => p[0].listSummary = ' '],
  ['non-string list description', p => p[0].listSummary = null],
  ['multiline list description', p => p[0].listSummary = 'first\nsecond'],
  ['overlong list description', p => p[0].listSummary = 'x'.repeat(161)],
  ['missing limitation', p => p[0].limitation = ''],
  ['missing software license', p => p[0].licenseUrl = null],
  ['invalid game review flag', p => p[0].reviewFirst = 'false'],
  ['related date after review', p => p[0].relatedDate = '2999-01-01'],
  ['related target without date', p => p[0].relatedTarget = 'example'],
  ['impossible failed review date', p => p[0].sourceUnavailableOn = '2026-02-31'],
  ['failed review before the last successful check', p => p[0].sourceUnavailableOn = '2000-01-01'],
  ['blank withdrawal reason', p => p[0].withdrawalReason = ' '],
  ['ambiguous history', p => {p[0].withdrawalReason = 'Other'; p[0].sourceUnavailableOn = p[0].checked;}],
  ['future failed review', p => p[0].sourceUnavailableOn = '2999-01-01'],
  ['future check date', p => p[0].checked = '2999-01-01'],
  ['invalid date', p => p[0].checked = '2026-02-30'],
  ['unlabeled supporting link', p => { p[0].secondary = 'https://example.com/'; p[0].secondaryLabel = ''; }],
]) test(`rejects ${name}`, () => assert.throws(() => validateProjects(changed(mutate))));

test('README generation is deterministic, project-linked and preserves surrounding prose', () => {
  const original = 'Before\n<!-- catalog:start -->\nstale\n<!-- catalog:end -->\nAfter\n';
  const result = updateReadme(original, projects);
  assert(result.startsWith('Before\n') && result.endsWith('\nAfter\n'));
  assert.equal(updateReadme(result, projects), result);
  const plain = result.replace(/\\([\\`*_{}\[\]<>|])/g, '$1');
  for (const p of projects) {
    assert.equal(result.includes(`(<${p.url}>)`), isListed(p), p.id);
    if (isListed(p)) assert(plain.includes(p.listSummary ?? p.summary));
  }
  assert.equal(result.split('\n').filter(line => line.startsWith('- ')).length, projects.filter(isListed).length);
  assert.equal(result.split('\n').filter(line => line.startsWith('### ')).length, populatedCategories(projects).length);
  assert(!/^[ \t]+- /m.test(result));
  assert(!result.includes('**Type:**') && !result.includes('**Limits:**'));
  assert.notEqual(updateReadme(result, changed(p => p[0].listSummary += ' Updated.')), result);
  assert.throws(() => updateReadme('no markers', projects));
  assert.throws(() => updateReadme(original + '<!-- catalog:start -->', projects));
});
test('covers are required, local, attributed and validated against their actual files', () => {
  assert(covers['dx-ball'], 'The requested DX-Ball README cover must be present');
  assert.equal(Object.keys(covers).length, projects.length, 'every project must have a cover');
  assert.throws(() => validateCovers({}, projects), /Missing required project covers/);
  assert.throws(() => {
    const copy = structuredClone(covers);
    delete copy['dx-ball'];
    validateCovers(copy, projects);
  }, /Missing required project covers/);
  assert.doesNotThrow(() => validateCovers(covers, projects));
});
for (const [name, mutate] of [
  ['unknown project', c => c['unknown-project'] = c['dx-ball']],
  ['remote image path', c => c['dx-ball'].src = 'https://example.com/track.webp'],
  ['path traversal', c => c['dx-ball'].src = '/covers/../private.webp'],
  ['invalid dimensions', c => c['dx-ball'].width = 0],
  ['unpinned provenance', c => c['dx-ball'].readme = 'https://github.com/N0zoM1z0/dx-ball/blob/main/README.md'],
  ['credential-bearing image source', c => c['dx-ball'].source = 'https://secret@raw.githubusercontent.com/image.png'],
  ['temporary signed image URL', c => c['dx-ball'].source += '?signature=temporary'],
  ['future cover review', c => c['dx-ball'].checked = '2999-01-01'],
]) test(`cover rejects ${name}`, () => {
  const copy = structuredClone(covers); mutate(copy);
  assert.throws(() => validateCovers(copy, projects));
});

test('README falls back to the full summary when no short description is provided', () => {
  const withoutShort = changed(p => { delete p[0].listSummary; });
  validateProjects(withoutShort);
  assert(renderCatalog(withoutShort).includes(withoutShort[0].summary));
});
test('README escapes Markdown syntax in both short and fallback descriptions', () => {
  for (const field of ['listSummary', 'summary']) {
    const rendered = renderCatalog(changed(p => {
      delete p[0].listSummary;
      p[0][field] = '[injected](https://example.com) <script> **bold**';
    }));
    assert(!rendered.includes('[injected](https://example.com)'));
    assert(!rendered.includes('<script>'));
    assert(rendered.includes('\\[injected\\]'));
  }
});
