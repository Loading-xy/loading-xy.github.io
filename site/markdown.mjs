import { marked } from './vendor/marked.mjs';
import { read } from './content.mjs';

export const escape = (text = '') => String(text)
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;').replaceAll("'", '&#39;');

export const inline = text => marked.parseInline(text || '');

// 文章来自仓库作者，可以包含 HTML。代码块中的示例不作为图表指令处理。
export function markdown(text) {
  let title = 'Data';
  const html = marked.parse(text);
  return html
    .replace(/<!-- figure: ([a-z0-9-]+) -->/g, (_, name) => read(`site/figures/${name}.html`))
    .replace(/<h([2-6])>(.*?) \{#([\w-]+)\}<\/h\1>/g, '<h$1 id="$3">$2</h$1>')
    .replace(/(<h[2-6]\b[^>]*>)(.*?)<\/h[2-6]>|<table>[\s\S]*?<\/table>/g, (block, heading, label) => {
      if (heading) {
        title = label.replace(/<[^>]*>/g, '');
        return block;
      }
      const table = block.replace('<table>', `<table aria-label="${escape(title)}">`)
        .replace(/<th(?=[ >])/g, '<th scope="col"');
      return `<div class="table-wrap">${table}</div>`;
    })
    .replaceAll('src="../images/', 'src="images/');
}

// CV 中 ## 是栏目，### 是条目，竖线右侧是可选日期。
export function renderCV(source) {
  const sections = source.trim().split(/^## /m);
  if (sections.shift().trim() || !sections.length) throw Error('content/cv.md 请用 ## 开始一个栏目');
  return sections.map(section => {
    const [heading, ...items] = section.trim().split(/^### /m);
    const [, label, id] = heading.trim().match(/^(.+?)(?: \{#([\w-]+)\})?$/) || [];
    if (!label || !items.length) throw Error(`content/cv.md 请检查栏目和 ### 条目：${heading.trim()}`);
    const rows = items.map(item => {
      const [firstLine, ...body] = item.trim().split('\n');
      const [title, date] = firstLine.split(' | ');
      return `<article>
        <div><h3>${inline(title)}</h3>${date ? '<span>' + escape(date) + '</span>' : ''}</div>
        ${markdown(body.join('\n'))}
      </article>`;
    });
    return `<section${id ? ' id="' + id + '"' : ''}>
      <h2>${inline(label)}</h2>
      ${rows.join('\n')}
    </section>`;
  }).join('\n');
}
