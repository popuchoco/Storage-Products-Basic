import { glossary } from '../data/glossary.js';
import { validateGlossaryCatalog } from '../core/catalog.js';
import { byId, escapeHTML } from '../core/dom.js';
import { initNavigation } from './navigation.js';

validateGlossaryCatalog(glossary);

const search = byId('glossary-search');
const filters = byId('category-filters');
const list = byId('glossary-list');
const status = byId('glossary-status');
const categories = [...new Set(glossary.map(({ category }) => category))];
let activeCategory = '全部';

function renderFilters() {
  filters.innerHTML = ['全部', ...categories].map((category) => `
    <button type="button" class="category-filter" data-category="${escapeHTML(category)}"
      aria-pressed="${category === activeCategory}">${escapeHTML(category)}</button>`).join('');
}

function matchesTerm(item, query) {
  const searchable = [item.term, item.english, item.category, item.definition].join(' ').toLocaleLowerCase('zh-Hant');
  return searchable.includes(query);
}

function renderTerms() {
  const query = search.value.trim().toLocaleLowerCase('zh-Hant');
  const matches = glossary.filter((item) => (activeCategory === '全部' || item.category === activeCategory) && matchesTerm(item, query));
  const grouped = categories.map((category) => ({
    category,
    items: matches.filter((item) => item.category === category)
  })).filter(({ items }) => items.length > 0);

  list.innerHTML = grouped.length ? grouped.map(({ category, items }) => `
    <section class="term-group" id="group-${escapeHTML(items[0].category)}" aria-labelledby="heading-${escapeHTML(items[0].category)}">
      <header class="term-group-heading"><h3 id="heading-${escapeHTML(items[0].category)}">${escapeHTML(category)}</h3><span>${String(items.length).padStart(2, '0')} 個條目</span></header>
      <div class="term-entries">${items.map((item) => `
        <article class="term-entry" id="term-${escapeHTML(item.id)}">
          <header class="term-name"><h4>${escapeHTML(item.term)}</h4><p lang="en">${escapeHTML(item.english)}</p></header>
          <div class="term-definition"><p>${escapeHTML(item.definition)}</p><div class="term-links">${item.links.map(({ label, href }) => `<a href="${escapeHTML(href)}">前往 ${escapeHTML(label)} <span aria-hidden="true">↗</span></a>`).join('')}</div></div>
        </article>`).join('')}</div>
    </section>`).join('') : '<p class="empty-results">目前找不到符合的名詞。試試其他關鍵字，或切換主題。</p>';

  status.textContent = query ? `找到 ${matches.length} 個符合「${search.value.trim()}」的名詞` : `顯示 ${matches.length} 個名詞`;
  byId('glossary-total').textContent = String(glossary.length);
}

filters.addEventListener('click', (event) => {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  activeCategory = button.dataset.category;
  renderFilters();
  renderTerms();
  filters.querySelector(`[data-category="${CSS.escape(activeCategory)}"]`)?.focus();
});

search.addEventListener('input', renderTerms);
search.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && search.value) {
    search.value = '';
    renderTerms();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
    event.preventDefault();
    search.focus();
  }
});

initNavigation();
renderFilters();
renderTerms();
