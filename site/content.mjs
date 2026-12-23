// 这里只负责读取和检查内容。日常写作请改 content/ 里的 Markdown。
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { marked } from './vendor/marked.mjs';

export const labels = { projects: 'Selected Projects & Competitions', coursework: 'Course Notes', notes: 'Activity Log' };
export const read = path => readFileSync(path, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');

const profileFields = 'name discipline affiliation honours programmeGuide';
const articleFields = 'title date summary tags keywords context subtitle course repo url linkLabel award featured related topic draft';

// 文件头只支持单行字段。网址、标题里的后续冒号按原文保留。
function parseFile(file, allowed) {
  const source = read(file);
  const head = source.match(/^---[ \t]*\n([\s\S]*?)\n---[ \t]*(?:\n|$)/);
  if (!head) throw Error(`${file} 缺少文件头，请用两行 --- 包住字段`);
  const meta = Object.create(null);
  for (const [i, line] of head[1].split('\n').entries()) {
    if (!line.trim() || line.trimStart().startsWith('#')) continue;
    const match = line.match(/^([a-zA-Z]+):[ \t]*(.*)$/);
    if (!match) throw Error(`${file}:${i + 2} 请用“字段名: 内容”格式，每个字段一行`);
    const [, key, value] = match;
    if (!allowed.split(' ').includes(key)) throw Error(`${file}:${i + 2} 未知字段 ${key}`);
    if (key in meta) throw Error(`${file}:${i + 2} 重复字段 ${key}`);
    meta[key] = value.trim().replace(/^(["'])(.*)\1$/, '$2');
  }
  return { ...meta, file, body: source.slice(head[0].length).trim() };
}

function requireFields(item, keys) {
  for (const key of keys) {
    if (!item[key]) throw Error(`${item.file} 缺少 ${key}`);
  }
}

function checkLink(file, url) {
  if (!url) return;
  if (/^[a-z0-9-]+\.html(#[\w-]+)?$/.test(url)) return;
  let target;
  try { target = new URL(url); } catch {}
  if (target?.protocol !== 'https:') throw Error(`${file} 链接请使用 https:// 或站内 .html 路径`);
  if (/^(www\.)?github\.com$/.test(target.hostname) && target.pathname.split('/').filter(Boolean).length < 2) {
    throw Error(`${file} 请将 GitHub 链接指向具体仓库`);
  }
}

function validDate(value, allowYear = true) {
  if (allowYear && /^\d{4}$/.test(value)) return true;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(value);
  return !isNaN(parsed) && parsed.toISOString().slice(0, 10) === value;
}

// 一行一条，旧网址使用可选的 {#id}。普通笔记无需标题、标签或文件头。
function loadNotes(file) {
  const notes = [];
  let section = 'coursework';
  const keywords = new Map();
  const counts = new Map();
  for (const [i, raw] of read(file).split('\n').entries()) {
    const line = raw.trim();
    if (line === '## Course Notes') section = 'coursework';
    if (line === '## Activity Log') section = 'notes';
    if (!line || /^#+\s/.test(line)) continue;
    if (line.startsWith('<!--') && line.endsWith('-->')) {
      const meta = line.match(/^<!--\s*([a-z0-9-]+):\s*(.*?)\s*-->$/);
      if (meta) keywords.set(meta[1], meta[2]);
      continue;
    }
    const location = file + ':' + (i + 1);
    const row = line.replace(/^[-*+]\s+/, '').match(/^([^|｜]+)[|｜]([^|｜]*)[|｜](.*)$/);
    if (!row) throw Error(location + ' 请写成 - 日期 | 课程或活动 | 一句话心得');
    const [, date, course, text] = row.map(part => part.trim());
    if (!validDate(date)) throw Error(location + ' 日期无效，请写 YYYY 或 YYYY-MM-DD');
    const anchor = text.match(/\s*\{#([^}]*)\}$/);
    const summary = anchor ? text.slice(0, anchor.index).trim() : text;
    if (!course || !summary) throw Error(location + ' 请写完整课程或活动名称及一句心得');
    if (anchor && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(anchor[1])) {
      throw Error(location + ' 链接标识只用小写英文、数字和短横线，例如 {#cad}');
    }
    const count = (counts.get(date) || 0) + 1;
    counts.set(date, count);
    const slug = anchor ? anchor[1] : 'note-' + date + '-' + count;
    notes.push({
      file: location, section, courseNote: true, slug, date, course, summary,
      title: section === 'coursework' ? (summary.length > 72 ? summary.slice(0,69).trimEnd() + '…' : summary) : course + ' · ' + date, excerpt: summary, tags: [], featured: false
    });
  }
  for (const note of notes) note.keywords = keywords.get(note.slug);
  return notes;
}

function loadEntry(section, name) {
  const file = `content/${section}/${name}`;
  const item = parseFile(file, articleFields);
  for (const field of ['draft', 'featured']) {
    if (item[field] && !['true', 'false'].includes(item[field])) {
      throw Error(`${file} 的 ${field} 只能是 true 或 false`);
    }
  }
  if (item.draft === 'true') return null;
  const slug = name.slice(0, -3);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw Error(`${file} 文件名只用小写英文、数字和短横线`);
  requireFields(item, ['title', 'date']);
  if (section === 'coursework') requireFields(item, ['course']);
  // 课程短笔记只知道学年时可直接填写年份，不补造月日。
  const courseNote = (section === 'notes' || section === 'coursework') && !!item.course && !!item.summary && !item.body;
  if (!validDate(item.date, section !== 'notes' || courseNote)) {
    throw Error(`${file} 日期无效，请检查年份或 YYYY-MM-DD`);
  }
  if (item.repo && !/^[\w-]+\/[\w-][\w.-]*$/.test(item.repo)) {
    throw Error(`${file} repo 应为 用户名/仓库名`);
  }
  checkLink(file, item.url);
  if (item.related && section !== 'notes') throw Error(`${file} 只在笔记中使用 related`);

  const blocks = marked.lexer(item.body).filter(token => token.type !== 'space');
  const first = blocks.find(token => token.type === 'paragraph');
  if (!item.summary && !first) throw Error(`${file} 请填写 summary 或添加正文段落`);
  // 一段短笔记直接显示，长笔记和带正文的项目自动生成独立网页。
  const short = section === 'notes' && !item.summary && blocks.length === 1 && first;
  const page = item.body && !short ? slug + '.html' : '';
  return {
    ...item, section, slug, page, courseNote,
    featured: item.featured === 'true',
    tags: (item.tags || '').split(/[,，]/).map(tag => tag.trim()).filter(Boolean),
    excerpt: item.summary || first.text,
    repoUrl: item.repo ? 'https://github.com/' + item.repo : ''
  };
}

export function loadContent() {
  const profile = parseFile('content/profile.md', profileFields);
  requireFields(profile, ['name', 'discipline', 'body']);
  checkLink(profile.file, profile.programmeGuide);
  const entries = Object.keys(labels).flatMap(section => {
    // Keep the existing list alongside single-entry Markdown files.
    if (section === 'notes' && existsSync('content/notes.md')) {
      const log = existsSync('content/notes') ? readdirSync('content/notes')
        .filter(name => name.endsWith('.md')).map(name => loadEntry('notes', name)).filter(Boolean) : [];
      return [...loadNotes('content/notes.md'), ...log];
    }
    return readdirSync('content/' + section)
      .filter(name => name.endsWith('.md'))
      .map(name => loadEntry(section, name))
      .filter(Boolean);
  });
  const index = new Map();
  const reserved = ['index','cv','write','log','top','theme','projects','coursework','notes','list','course-list','entries','bio','name','copyright','affiliation','search'];
  for (const item of entries) {
    if (reserved.includes(item.slug) || index.has(item.slug)) {
      if (item.courseNote) throw Error(`${item.file} 标识 ${item.slug} 重复或已保留。新增笔记时请去掉复制的 {#标识}。`);
      throw Error(`${item.file} 名称重复或已保留，请更换文件名`);
    }
    index.set(item.slug, item);
  }
  entries.sort((a, b) => Number(b.featured) - Number(a.featured) ||
    b.date.localeCompare(a.date) || b.slug.localeCompare(a.slug));
  for (const note of entries.filter(item => item.related)) {
    const parent = index.get(note.related);
    if (!parent || parent.section === 'notes') {
      throw Error(`${note.file} 找不到已发布的项目或课程 ${note.related}，请检查 related`);
    }
    note.parent = parent;
    parent.firstNote ??= note.slug;
  }
  return { profile, entries, cv: read('content/cv.md') };
}
