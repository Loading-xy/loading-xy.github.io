import { labels, read } from './content.mjs';
import { escape as esc, inline, markdown, renderCV } from './markdown.mjs';

function link(href, label, className = '') {
  if (!href) return '';
  const attr = className ? ` class="${className}"` : '';
  return `<a${attr} href="${esc(href)}">${esc(label)}</a>`;
}

// 保持 V2 的配色和布局。下列小调整只用于索引和详情页。
const styles = {
  home: `
    .intro { padding-block: 35px 28px }
    main section { margin-bottom: 34px }
    main article { padding-top: 15px }
    main article + article { margin-top: 14px }
    main article p { margin-top: 3px; font-size: 15px; line-height: 1.55; color: var(--secondary) }
    main h3 a { display: inline; text-decoration: underline; text-underline-offset: 4px;
      text-decoration-thickness: 1px; text-decoration-color: var(--rule) }
    main h3 a:is(:hover,:focus-visible) { color: var(--accent); text-decoration-color: currentColor }
    .course-note p { margin: 0; color: var(--text); line-height: 1.65 }
    .course-note:target p { box-shadow: -3px 0 var(--accent); padding-left: 12px }
    @media (max-width: 680px) {
      .course-note .note-date { display: flex; align-items: baseline; gap: 12px }
      .intro { padding-block: 31px 28px }
      main article { gap: 2px }
    }`,
  article: `
    .article-resources { margin: 14px 0 0; display: flex; flex-wrap: wrap; gap: 4px 18px; font-size: 15px }
    .article-tags { margin: 12px 0 0; font: 14px/1.5 "Segoe UI",sans-serif }
    header .award { font-size: 17px; color: var(--accent); margin-top: 8px }
    article > hr ~ p { overflow-wrap: anywhere }`
};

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
  ${styles[layout] ? `<style>${styles[layout]}</style>` : ''}
  <script src="assets/theme.js"></script>
  ${layout === 'home' ? '<script src="assets/search.js" defer></script>' : ''}
</head>
<body id="top">
${body}
</body>
</html>
`;
}

function displayDate(item) {
  if (item.date.length === 4) return item.date;
  return new Date(item.date).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC'
  });
}

function byline(item) {
  const date = displayDate(item);
  const parts = item.section === 'notes'
    ? [date, item.parent?.title || item.topic]
    : item.course ? [item.course, item.context, date] : [date, item.context];
  return parts.filter(Boolean).join(' · ');
}

// Activity log redirects retain their original URLs.
const notePath = item => 'index.html#' + item.slug;
const detailPath = item => item.slug + '.html';

// 首页和 CV 只取第一句。完整说明、图表、奖项和项目链接留在详情页。
const sentences = new Intl.Segmenter('en', { granularity: 'sentence' });
function shortText(item) {
  const text = item.summary || inline(item.excerpt)
    .replace(/<[^>]+>/g, '').replaceAll('&lt;', '<').replaceAll('&gt;', '>')
    .replaceAll('&#39;', "'").replaceAll('&quot;', '"').replaceAll('&amp;', '&');
  const line = text.replace(/\s+/g, ' ').trim();
  const first = sentences.segment(line)[Symbol.iterator]().next().value?.segment.trim() || '';
  if ([...first].length <= 160) return first;
  const start = [...first].slice(0, 157).join('');
  return start.replace(/\s+\S{1,22}$/, '').trimEnd() + '…';
}

function renderEntry(item) {
  const time = `<time datetime="${item.date}">${esc(displayDate(item))}</time>`;
  const info = [item.date, item.keywords, item.context, item.award, item.excerpt,
    item.parent?.title, item.topic, ...item.tags].filter(Boolean).join(' ');
  if (item.courseNote && item.section === 'notes') {
    return `<article class="course-note" id="${item.slug}" aria-label="${esc(item.title)}" data-related="${esc(item.related)}" data-keywords="${esc(item.title + ' ' + info)}">
    <div class="note-date">${time}<span class="course-code">${esc(item.course)}</span></div>
    <p>${esc(item.summary)}${item.slug === 'sky-lte-update' ? ' ' + link('sky-lte.html#recognition', 'Sky-LTE ↗') : ''}</p>
  </article>`;
  }
  const summary = item.section === 'coursework' ? (item.title === item.summary ? '' : item.summary || shortText(item)) : shortText(item);
  return `<article class="${item.section === 'coursework' ? 'course-card' : 'entry'}" id="${item.slug}" data-keywords="${esc(info)}" data-related="${esc(item.related)}">
    <div>${time}<span class="course-code">${esc(item.course || (item.context === 'Competition' || item.award || item.slug === 'sky-lte' ? 'Competition' : 'Research project'))}</span></div>
    <div>
      <h3>${link(detailPath(item), item.title)}</h3>
      ${summary ? `<p>${esc(summary)}</p>` : ''}
    </div>
  </article>`;
}

function renderSection(section, entries) {
  const rows = entries.filter(item => item.section === section);
  const listId = { projects: 'list', coursework: 'course-list', notes: 'entries' }[section];
  const extra = {
    projects: `<label>
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
      <input id="search" aria-label="Search projects, course notes and activities" placeholder="Search this site" type="search">
    </label>`,
    coursework: '',
    notes: ''
  };
  return `<section id="${section === 'notes' ? 'log' : section}" class="${section}">
    ${section === 'coursework' ? '<span id="notes" class="anchor"></span>' : ''}
    <div class="head"><h2>${esc(labels[section])}</h2>${extra[section]}</div>
    <div id="${listId}" aria-live="polite">
      ${rows.map(renderEntry).join('\n')}
      <p class="empty"${rows.length ? ' hidden' : ''}>${rows.length ? 'No matching entries.' : 'No entries yet.'}</p>
    </div>
  </section>`;
}

function home(profile, entries) {
  const intro = markdown(profile.body);
  const navigation = Object.entries({projects:'Projects', coursework:'Course Notes', log:'Activity Log'}).map(([id, title]) => link('#' + id, title)).join('\n');
  return page('home', profile.name + ' | ' + profile.discipline, intro.replace(/<[^>]*>/g, '').trim(), `
<header>
  <nav aria-label="Main navigation">${navigation}</nav>
  <div class="tools"><a href="write.html" title="Create a new entry" aria-label="New entry">+ New</a><button id="theme" aria-label="Switch theme" hidden></button></div>
</header>
<main>
  <div class="intro">
    <div>
      <h1 id="name">${esc(profile.name)}</h1>
      <p id="affiliation">${esc(profile.affiliation)}</p>
      <div id="bio">${intro}</div>
      ${profile.honours ? `<p class="honours">${esc(profile.honours)}</p>` : ''}
      <div class="links"><a href="cv.html">Curriculum vitae (CV) ↗</a></div>
    </div>
    ${read('site/templates/dinosaur.svg')}
  </div>
  ${Object.keys(labels).map(section => renderSection(section, entries)).join('\n')}
</main>
<footer><span><span id="copyright">© ${new Date().getFullYear()} ${esc(profile.name)}</span><small style="display:block;margin-top:4px;line-height:1.5">This website was designed and developed with assistance from ChatGPT.</small></span><a href="#top">Back to top ↑</a></footer>`);
}

function article(profile, item) {
  const resources = [
    link(item.repoUrl, 'GitHub'),
    link(item.url, item.linkLabel || 'Project page'),
    item.parent && link(detailPath(item.parent), item.parent.title),
    item.firstNote && link(detailPath({slug: item.firstNote}), 'Related note'),
    item.section === 'coursework' && link(profile.programmeGuide, 'Programme guide (PDF)')
  ].filter(Boolean);
  const subtitle = item.subtitle ? inline(item.subtitle) : '';
  // 比赛文章有时把同一奖项写进了副标题和 award，优先保留完整奖项。
  const duplicateAward = item.award && subtitle.replace(/<[^>]+>/g, '').split(' · ')
    .every(part => item.award.includes(part));
  const content = item.body ? markdown(item.body) : `<p>${esc(item.excerpt)}</p>`;

  return page('article', item.title + ' | ' + profile.name, item.excerpt, `
<nav>${link('index.html#' + (item.section === 'notes' ? 'log' : item.section), '← ' + labels[item.section])}<span>${esc(profile.name)}</span></nav>
<main>
  <article>
    <header>
      <p class="by">${esc(byline(item))}</p>
      <h1>${esc(item.title)}</h1>
      ${subtitle && !duplicateAward ? `<p>${subtitle}</p>` : ''}
      ${item.award ? `<p class="award">${esc(item.award)}</p>` : ''}
      ${item.tags.length ? `<p class="article-tags">${esc(item.tags.join(' · '))}</p>` : ''}
      ${resources.length ? `<div class="article-resources">${resources.join(' ')}</div>` : ''}
    </header>
    ${content}
  </article>
</main>
<footer>${link('index.html', profile.name)}<a href="#top">Back to top ↑</a></footer>`);
}

// 可选简写：在 content/cv.md 的栏目下写 ### @sky-lte。
// 原来的手写条目原样保留。简写后另起一段可自定义个人贡献。
function curriculum(profile, cv, entries) {
  const projects = new Map(entries.filter(item => item.section !== 'notes')
    .map(item => [item.slug, item]));
  const source = cv.replace(/^### @([a-z0-9-]+)[ \t]*$([\s\S]*?)(?=^#{2,3} |(?![\s\S]))/gm,
    (block, slug, custom) => {
      const item = projects.get(slug);
      if (!item) throw Error(`content/cv.md 找不到项目或课程：${slug}。请检查文件名和 draft。`);
      const title = esc(item.title).replace(/([\\\[\]*_`|])/g, '\\$1');
      const description = custom?.trim() || esc(shortText(item)).replace(/([\\\[\]*_`])/g, '\\$1');
      return `### [${title}](${detailPath(item)}) | ${item.date.slice(0, 4)}\n\n${description}\n\n`;
    });

  // 保留原来的简历源文件，将已转成笔记的技能链接直达首页对应位置。
  const noteLinks = new Map(entries.filter(item => item.courseNote && item.section === 'notes')
    .map(item => [detailPath(item), notePath(item)]));
  const cvBody = renderCV(source).replace(/href="([^"]+)"/g, (attr, href) =>
    noteLinks.has(href) ? `href="${noteLinks.get(href)}"` : attr);
  return page('cv', 'Curriculum vitae | ' + profile.name, profile.name + ' · ' + profile.discipline, `
<nav><a href="index.html">← Home</a></nav>
<main>
  <header><h1>${esc(profile.name)}</h1><span>Curriculum vitae</span></header>
  ${cvBody}
</main>
<footer><a href="index.html#coursework">Course Notes</a><a href="#top">Back to top ↑</a></footer>`);
}

export function renderPages({ profile, entries, cv }) {
  const pages = new Map([
    ['index.html', home(profile, entries)],
    ['write.html', read('site/templates/write.html')],
    ['cv.html', curriculum(profile, cv, entries)]
  ]);
  for (const item of entries) {
    if (item.courseNote && item.section === 'notes') {
      const target = notePath(item);
      pages.set(detailPath(item), `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(item.title)} | ${esc(profile.name)}</title>
<meta http-equiv="refresh" content="0;url=${target}">
<link rel="canonical" href="${target}"></head>
<body>${link(target, 'View note · ' + item.title)}</body></html>`);
      continue;
    }
    pages.set(detailPath(item), article(profile, item));
  }
  return pages;
}
