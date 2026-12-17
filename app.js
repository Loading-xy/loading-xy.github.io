const $ = selector => document.querySelector(selector);
const owner = profile.name || profile.github;
const account = 'https://github.com/' + profile.github;
$('#name').textContent = owner;
$('#affiliation').textContent = profile.affiliation || '';
$('#bio').textContent = profile.intro;
$('#github').href = account;
$('#copyright').textContent = '© ' + new Date().getFullYear() + ' ' + owner;
document.title = owner + ' | Aviation Engineering';
function theme(dark) {
  document.documentElement.classList.toggle('dark',dark);
  $('#theme').setAttribute('aria-label',dark?'Use light mode':'Use dark mode');
  $('#theme').innerHTML = '<svg viewBox="0 0 24 24">' + (dark
    ? '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/>'
    : '<path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z"/>')+'</svg>';
}
let darkMode = matchMedia('(prefers-color-scheme:dark)').matches;
try {darkMode = (localStorage.getItem('theme') || (darkMode?'dark':'light')) === 'dark'} catch {}
theme(darkMode);
$('#theme').onclick = () => {
  theme(darkMode = !darkMode);
  try {localStorage.setItem('theme',darkMode?'dark':'light')} catch {}
};

function node(tag,cls='',value='') {
  const el = document.createElement(tag);
  el.className = cls;
  el.textContent = value;
  return el;
}

const notes=projects.flatMap((p,index)=>p.notes.map(note=>({...note,index,p})))
  .concat(standaloneNotes)
  .sort((a,b)=>b.date.localeCompare(a.date));
function entry(date,title){
  const row=node('article'),body=node('div'),time=node('time','',date);
  if(date) time.dateTime=date;
  body.append(node('h3','',title));
  row.append(time,body);
  return {row,body};
}
function render(){
  const list=$('#list'),coursework=$('#course-list'),entries=$('#entries');
  coursework.replaceChildren();
  list.replaceChildren();
  entries.replaceChildren();
  const q=$('input').value.trim().toLowerCase();
  const matches=p=>[p.title,p.summary,p.award,p.course,p.year,p.terms,...p.tags].join(' ').toLowerCase().includes(q);
  const filtered=notes.filter(n=>matches(n.p)||[n.title,n.text,n.date].join(' ').toLowerCase().includes(q));
  const records=projects.map((p,index)=>({p,index,latest:p.year||notes.find(n=>n.index===index)?.date||''}));
  records.sort((a,b)=>(b.p.featured||0)-(a.p.featured||0)||b.latest.localeCompare(a.latest));
  for(const {p,index,latest} of records){
    const hasNotes=filtered.some(n=>n.index===index);
    if(!matches(p)&&!hasNotes)continue;
    const {row,body}=entry(latest.slice(0,4),p.title);
    if(p.course){
      const side=node('div');
      row.prepend(side);
      side.append(row.querySelector('time'),node('span','course-code',p.course));
    }
    if(p.award)body.append(node('p','award',p.award));
    body.append(node('p','',p.summary));
    const meta=node('div','meta');
    if(p.tags.length) meta.append(node('span','',p.tags.join(' · ')));
    if(p.status)meta.append(node('span','',p.status));
    if(p.article && /^[a-z0-9-]+\.html$/.test(p.article)){
      row.id=p.article.slice(0,-5);
      const a=node('a','source',p.course?'Read study':'Read article');
      a.href=p.article;
      meta.append(a);
      if(p.course){
        const titleLink=node('a','',p.title);
        titleLink.href=p.article;
        body.querySelector('h3').replaceChildren(titleLink);
      }
    }
    const url=p.url==='self'?account+'/'+profile.github.toLowerCase()+'.github.io':p.url;
    if(/^https:\/\//i.test(url)){
      const link=node('a','source',p.url==='self'?'Source code':(p.linkLabel||'Project page'));
      link.href=url;
      meta.append(link);
    }
    if(hasNotes&&!p.article){
      const link=node('a','source','Related notes');
      link.href='#note-'+index;
      meta.append(link);
    }
    body.append(meta);
    (p.course?coursework:list).append(row);
  }
  const seen=new Set();
  for(const n of filtered){
    const {row,body}=entry(new Date(n.date+'T00:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}),n.title);
    row.querySelector('time').dateTime=n.date;
    if(!seen.has(n.index)){
      row.id='note-'+n.index;
      seen.add(n.index);
    }
    if(projects.length>1)body.prepend(node('small','',n.p.title));
    body.append(node('p','',n.text));
    if(n.href||n.p.article==='sky-lte.html'){
      const a=node('a','source',n.href?'Internship details':'Read article');
      a.href=n.href||n.p.article;
      body.append(a);
    }
    entries.append(row);
  }
  for(const el of [list,coursework,entries]){
    if(!el.childElementCount)el.append(node('p','empty',q?'No matching entries.':'No entries yet.'));
  }
}
$('input').oninput=render;
render();
