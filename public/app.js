const cards = [...document.querySelectorAll('.project-card')];
const tools = document.querySelector('.directory-tools');
const search = document.querySelector('#search');
const kind = document.querySelector('#kind-filter');
const filters = [...document.querySelectorAll('[data-filter]')];
const count = document.querySelector('#result-count');
const empty = document.querySelector('#empty-results');
const historySection = document.querySelector('#source-history');
const guideLinks = document.querySelector('#guide-links');
const reset = document.querySelector('#reset-search');
// Keep the reserved cover area and useful card content when an image is unavailable.
for (const image of document.querySelectorAll('.cover-image')) {
  const showFallback = () => image.closest('.project-cover').classList.add('image-missing');
  image.addEventListener('error', showFallback);
  if (image.complete && !image.naturalWidth) showFallback();
}
let category = 'all';
const normalize = value => value.normalize('NFKC').toLowerCase();
const haystacks = cards.map(card => normalize(card.textContent));
const guides = [...guideLinks.querySelectorAll('a')].map(link => ({
  link, text: normalize(link.textContent + ' ' + link.dataset.search),
}));

function render() {
  const words = normalize(search.value).trim().split(/\s+/).filter(Boolean);
  let visible = 0;
  cards.forEach((card, i) => {
    const matches = (category === 'all' || card.dataset.category === category) && (kind.value === 'all' || card.dataset.kind === kind.value) && words.every(word => haystacks[i].includes(word));
    card.hidden = !matches;
    if (matches) visible++;
  });
  filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === category)));
  count.textContent = count.dataset.template.replace('{visible}', String(visible)).replace('{total}', String(cards.length));
  const includeGuides = (category === 'all' || category === 'games') && (kind.value === 'all' || kind.value === 'reconstruction');
  let matchingGuides = 0;
  for (const {link, text} of guides) {
    link.hidden = !includeGuides || !words.every(word => text.includes(word));
    if (!link.hidden) matchingGuides++;
  }
  guideLinks.hidden = !matchingGuides;
  if (words.length && matchingGuides) {
    count.textContent += ' · ' + count.dataset.guides.replace('{guides}', String(matchingGuides));
  }
  empty.hidden = visible !== 0 || matchingGuides !== 0;
  reset.hidden = !search.value && category === 'all' && kind.value === 'all';
  if (historySection) historySection.hidden = !historySection.querySelector('.project-card:not([hidden])');
}
search.addEventListener('input', render);
kind.addEventListener('change', render);
filters.forEach(button => button.addEventListener('click', () => { category = button.dataset.filter; render(); }));
reset.addEventListener('click', () => { search.value = ''; category = 'all'; kind.value = 'all'; render(); search.focus(); });
tools.hidden = false;
document.querySelector('.filters').hidden = false;

// A bookmarked entry should not stay hidden behind a previous filter.
function revealHash() {
  const card = cards.find(item => `#${item.id}` === location.hash);
  if (!card) return;
  search.value = ''; category = 'all'; kind.value = 'all'; render();
  if (location.hash) card.scrollIntoView({ block: 'start', behavior: 'instant' });
}
window.addEventListener('hashchange', revealHash);
window.addEventListener('pageshow', () => { render(); revealHash(); });

const copy = document.querySelector('#copy-command');
const feedback = document.querySelector('#copy-status');
if (navigator.clipboard?.writeText && window.isSecureContext) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('npx rea-agents setup');
      feedback.textContent = feedback.dataset.success;
    } catch {
      feedback.textContent = feedback.dataset.failure;
    }
  });
}
