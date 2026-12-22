// Search the static page. Keep the original links and keyboard focus intact.
const search = document.querySelector('#search');
const entries = [...document.querySelectorAll('main article')].map(element => ({
  element,
  id: element.id,
  parent: element.dataset.related,
  text: (element.textContent + ' ' + element.dataset.keywords).toLowerCase().replace(/\s+/g, ' ')
}));

function filterEntries() {
  const query = search.value.trim().toLowerCase();
  const matches = new Set(entries.filter(row => row.text.includes(query)).map(row => row.id));
  const parents = new Set(entries.filter(row => matches.has(row.id)).map(row => row.parent));

  for (const row of entries) {
    row.element.hidden = !(matches.has(row.id) || parents.has(row.id) || matches.has(row.parent));
  }

  for (const section of document.querySelectorAll('main section')) {
    section.querySelector('.empty').hidden = !!section.querySelector('article:not([hidden])');
  }
  for (const link of document.querySelectorAll('article a[href^="#"]')) {
    const target = document.getElementById(link.hash.slice(1));
    if (!target?.hidden) continue;
    const note = entries.find(row => row.parent === link.closest('article').id && !row.element.hidden);
    if (note) link.hash = note.id;
  }
}

search.addEventListener('input', filterEntries);
window.addEventListener('pageshow', filterEntries);
filterEntries();
