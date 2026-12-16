const $ = selector => document.querySelector(selector);
const account = profile.github || location.hostname.match(/^([\w-]+)\.github\.io$/i)?.[1];
const owner = profile.name || account || 'Project Log';
$('#owner').textContent = owner;
$('#intro').textContent = profile.intro;
$('#copyright').textContent = '© ' + new Date().getFullYear() + ' ' + owner;
document.title = owner + ' · 我的项目手记';
if (account) $('#github').href = 'https://github.com/' + account;
else $('#github').remove();

function theme(dark) {
  document.documentElement.classList.toggle('dark',dark);
  $('#theme').setAttribute('aria-label',dark?'切换浅色模式':'切换深色模式');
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
function tags(p) {
  const box=node('div','tags');
  for(const name of p.tags) box.append(node('span','',name));
  return box;
}
function cover() {
  const art=node('div','cover');
  art.setAttribute('aria-hidden','true');
  art.innerHTML = '<svg viewBox="0 0 180 120"><rect x="36" y="22" width="118" height="87" rx="9" fill="#6276f3"/><rect x="29" y="14" width="118" height="87" rx="9" fill="#fff"/><path d="M29 32h118"/><circle cx="40" cy="23" r="2.6" fill="#ff906d"/><circle cx="49" cy="23" r="2.6" fill="#ffd267"/><circle cx="58" cy="23" r="2.6" fill="#6cdf9c"/><rect x="41" y="43" width="40" height="45" rx="4" fill="#c9d6ff"/><path d="m42 77 14-17 9 11 5-5 10 12v7q0 2-3 2H45q-3 0-3-2Z" fill="#74d6aa"/><circle cx="69" cy="54" r="5" fill="#ffd766"/><path d="M93 49h36m-36 10h26M93 69h32" stroke-width="3"/><rect x="93" y="78" width="20" height="7" rx="3" fill="#687aff"/><path d="m124 75 32 13-13 4 9 13-7 4-9-13-7 10Z" fill="#ffd364"/><path d="m19 44 2 7 8 3-8 2-2 8-3-8-7-2 7-3Z" fill="#ffdc60"/></svg>';
  return art;
}
const arrow='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>';
const byDate=(a,b)=>b.date.localeCompare(a.date);
const notes=projects.flatMap(p=>p.notes.map(n=>({...n,p}))).sort(byDate);
const latest=p=>notes.find(n=>n.p===p)?.date||'';
$('#projectTab b').textContent=projects.length;
$('#logTab b').textContent=notes.length;
const dialog=$('dialog');
$('.close').onclick=()=>dialog.close();
dialog.onclick=e=>{
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
};
function openDetail(p,n) {
  const box=$('#detail');
  const title=node('h2','',n?n.title:p.title);
  title.id='detailTitle';
  $('#kind').textContent=n?'更新日志':'项目详情';
  box.replaceChildren(title,node('p','',n?p.title:p.summary),tags(p));
  for(const note of n?[n]:notes.filter(item=>item.p===p)) {
    const section=node('div','note');
    section.append(node('time','',note.date));
    if(!n)section.append(node('h3','',note.title));
    section.append(node('p','',note.text));
    box.append(section);
  }
  const url=p.url==='self'?(account?'https://github.com/'+account+'/'+account.toLowerCase()+'.github.io':''):p.url;
  if(/^https:\/\//i.test(url)){
    const link=node('a','source',p.url==='self'?'查看源码 ↗':'访问项目 ↗');
    link.href=url;
    link.target='_blank';
    link.rel='noopener';
    box.append(link);
  }
  dialog.showModal();
  dialog.scrollTop=0;
}
let logs=false;
function render() {
  const q=$('#query').value.trim().toLowerCase();
  const list=$('#items');
  list.replaceChildren();
  for(const item of logs?notes:[...projects].sort((a,b)=>latest(b).localeCompare(latest(a)))){
    const p=logs?item.p:item;
    const match=[p.title,p.summary,p.status,...p.tags,...(logs?[item.title,item.text,item.date]:[])];
    if(!match.join(' ').toLowerCase().includes(q)) continue;
    const btn=node('button',logs?'entry':'card');
    const info=node('div','info');
    if(logs){
      info.append(node('small','',p.title),node('h3','',item.title));
      btn.append(node('time','',item.date),info);
      btn.insertAdjacentHTML('beforeend',arrow);
      btn.onclick=()=>openDetail(p,item);
    }else{
      const head=node('div','heading');
      head.append(node('h2','',p.title));
      if(p.status)head.append(node('span','status',p.status));
      info.append(head,node('p','',p.summary),tags(p));
      const end=node('div','end');
      end.innerHTML=arrow;
      end.append(node('time','',latest(p)));
      btn.append(cover(),info,end);
      btn.onclick=()=>openDetail(p);
    }
    list.append(btn);
  }
  if(!list.childElementCount)list.append(node('p','empty',q?'没有匹配的结果，试试其他关键词。':'暂时没有记录。'));
}
function selectTab(value) {
  logs=value;
  for(const [tab,active] of [[$('#projectTab'),!logs],[$('#logTab'),logs]]){
    tab.classList.toggle('active',active);
    tab.setAttribute('aria-pressed',active);
  }
  $('#query').value='';
  $('#query').placeholder=logs?'搜索日志':'搜索项目或标签';
  render();
}
$('#projectTab').onclick=$('.action').onclick=()=>selectTab(false);
$('#logTab').onclick=()=>selectTab(true);
$('#query').oninput=render;
render();
