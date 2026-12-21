import { labels, read } from './content.mjs';
import { escape as esc, inline, markdown, renderCV } from './markdown.mjs';

function link(href, label, className = '') {
  if (!href) return '';
  const attr = className ? ` class="${className}"` : '';
  return `<a${attr} href="${esc(href)}">${esc(label)}</a>`;
}

function page(layout, title, description, body) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  ${read('site/templates/favicon.html').trim()}
  <link rel="stylesheet" href="assets/${layout}.css">
  <script src="assets/theme.js"></script>
  ${layout === 'home' ? '<script src="assets/search.js" defer></script>' : ''}
</head>
<body id="top">
${body}
</body>
</html>
`;
}

function byline(item) {
  if (item.section === 'notes') {
    const day = new Date(item.date).toLocaleDateString('en-GB', {
      day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC'
    });
    return [day, item.parent?.title || item.topic].filter(Boolean).join(' · ');
  }
  const year = item.date.slice(0, 4);
  return item.course ? [item.course, item.context, year].filter(Boolean).join(' · ')
    : [year, item.context].filter(Boolean).join(' · ');
}

function renderEntry(item) {
  const isNote = item.section === 'notes';
  const date = isNote ? byline(item).split(' · ')[0] : item.date.slice(0, 4);
  const topic = item.parent?.title || item.topic;
  const title = link(item.repoUrl || item.page, item.title) || esc(item.title);
  const details = [];
  if (item.tags.length && !isNote) details.push(`<span>${esc(item.tags.join(' · '))}</span>`);
  if (item.page) {
    const label = isNote ? 'Read note' : item.course ? 'Read study' : 'Read article';
    details.push(link(item.page, label, 'source'));
  } else if (item.parent?.page) {
    details.push(link(item.parent.page, 'Read article', 'source'));
  }
  if (item.repoUrl) details.push(link(item.repoUrl, 'GitHub', 'source'));
  if (item.url) details.push(link(item.url, item.linkLabel || 'Project page', 'source'));
  if (item.firstNote && !item.page) details.push(link('#' + item.firstNote, 'Related notes', 'source'));
  const time = `<time datetime="${item.date}">${esc(date)}</time>`;
  const info = [item.date, item.keywords, item.context, ...item.tags].filter(Boolean).join(' ');
  const excerpt = item.summary ? esc(item.summary) : inline(item.excerpt);
  return `<article id="${item.slug}" data-keywords="${esc(info)}" data-related="${esc(item.related)}">
    ${item.course ? `<div>${time}<span class="course-code">${esc(item.course)}</span></div>` : time}
    <div>
      ${topic ? `<small>${esc(topic)}</small>` : ''}
      <h3>${title}</h3>
      ${item.award ? `<p class="award">${esc(item.award)}</p>` : ''}
      <p>${excerpt}</p>
      ${details.length ? `<div class="meta">${details.join(' ')}</div>` : ''}
    </div>
  </article>`;
}

function renderSection(section, entries, profile) {
  const rows = entries.filter(item => item.section === section);
  const listId = { projects: 'list', coursework: 'course-list', notes: 'entries' }[section];
  const extra = {
    projects: `<label>
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
      <input id="search" aria-label="Search projects, coursework and notes" placeholder="Search this site" type="search">
    </label>`,
    coursework: link(profile.programmeGuide, 'Programme guide (PDF)', 'prd'),
    notes: ''
  };
  return `<section id="${section}" class="${section}">
    <div class="head"><h2>${labels[section]}</h2>${extra[section]}</div>
    <div id="${listId}" aria-live="polite">
      ${rows.map(renderEntry).join('\n')}
      <p class="empty"${rows.length ? ' hidden' : ''}>${rows.length ? 'No matching entries.' : 'No entries yet.'}</p>
    </div>
  </section>`;
}

function home(profile, entries) {
  const intro = markdown(profile.body);
  const navigation = Object.entries(labels).map(([id, title]) => link('#' + id, title)).join('\n');
  return page('home', profile.name + ' | ' + profile.discipline, intro.replace(/<[^>]*>/g, '').trim(), `
<header>
  <nav aria-label="Main navigation">${navigation}</nav>
  <button id="theme" aria-label="Switch theme" hidden></button>
</header>
<main>
  <div class="intro">
    <div>
      <h1 id="name">${esc(profile.name)}</h1>
      <p id="affiliation">${esc(profile.affiliation)}</p>
      <div id="bio">${intro}</div>
      ${profile.honours ? `<p class="honours">${esc(profile.honours)}</p>` : ''}
      <div class="links"><a href="cv.html">Curriculum vitae</a></div>
    </div>
    ${read('site/templates/dinosaur.svg')}
  </div>
  ${Object.keys(labels).map(section => renderSection(section, entries, profile)).join('\n')}
</main>
<footer><span id="copyright">© ${new Date().getFullYear()} ${esc(profile.name)}</span><a href="#top">Back to top ↑</a></footer>`);
}

function article(profile, item) {
  return page('article', item.title + ' | ' + profile.name, item.excerpt, `
<nav>${link('index.html#' + item.section, '← ' + labels[item.section])}<span>${esc(profile.name)}</span></nav>
<main>
  <article>
    <header>
      <p class="by">${esc(byline(item))}</p>
      <h1>${esc(item.title)}</h1>
      ${item.subtitle ? `<p>${inline(item.subtitle)}</p>` : ''}
    </header>
    ${markdown(item.body)}
    ${item.repoUrl ? `<p class="credits">${link(item.repoUrl, 'GitHub')}</p>` : ''}
    ${item.parent ? `<p class="credits">${link(item.parent.page || 'index.html#' + item.parent.slug, item.parent.title)}</p>` : ''}
  </article>
</main>
<footer>${link('index.html', profile.name)}<a href="#top">Back to top ↑</a></footer>`);
}

function curriculum(profile, cv) {
  return page('cv', 'Curriculum vitae | ' + profile.name, profile.name + ' · ' + profile.discipline, `
<nav><a href="index.html">← Home</a></nav>
<main>
  <header><h1>${esc(profile.name)}</h1><span>Curriculum vitae</span></header>
  ${renderCV(cv)}
</main>
<footer><a href="index.html#coursework">Coursework</a><a href="#top">Back to top ↑</a></footer>`);
}

export function renderPages({ profile, entries, cv }) {
  const pages = new Map([
    ['index.html', home(profile, entries)],
    ['cv.html', curriculum(profile, cv)]
  ]);
  for (const item of entries) {
    if (item.page) pages.set(item.page, article(profile, item));
  }
  return pages;
}
