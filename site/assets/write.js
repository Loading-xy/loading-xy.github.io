const $=id=>document.getElementById(id);
const form=$('editor'), root='https://github.com/Loading-xy/loading-xy.github.io/';
const kinds={
 note:['coursework','课程编号','AAE3008','课堂笔记','从哪个假设出发？推导出了什么结论？'],
 course:['coursework','课程编号','AAE4203','首页摘要','用一两句话介绍课程项目、方法与结果。'],
 project:['projects','','','首页摘要','你解决了什么问题？具体负责什么？'],
 log:['notes','活动类别','Internship / Workshop','活动记录','在哪里参加了什么活动？有什么收获？']
};
const dates=new Date();$('day').value=new Date(dates-dates.getTimezoneOffset()*60000).toISOString().slice(0,10);
const newToken=()=>Array.from(crypto.getRandomValues(new Uint8Array(4)),x=>x.toString(16).padStart(2,'0')).join('');
let token=newToken(), exported=null;
const clean=id=>$(id).value.replace(/\s+/g,' ').trim();
let kind='',drafts={};
function update(){
 const next=form.elements.kind.value;
 if(kind!==next){
   const fields=['code','title','summary','body'];
   if(kind)drafts[kind]=fields.map(id=>$(id).value);
   kind=next;
   fields.forEach((id,i)=>$(id).value=drafts[kind]?.[i]||'');
   $('status').textContent='';
 }
 const [dir,label,example,prompt,hint]=kinds[kind];
 const full=kind==='course'||kind==='project',project=kind==='project';
 $('category').hidden=project;$('code').required=!project;$('projectType').hidden=!project;
 $('categoryName').textContent=label;$('code').placeholder=example;
 $('heading').hidden=$('long').hidden=$('media').hidden=!full;
 $('title').required=$('body').required=full;
 $('body').placeholder=project?'## Overview\n\n## My contribution\n\n## Results':'## Question\n\n## Method\n\n## Results';
 $('prompt').textContent=prompt;$('summary').placeholder=hint;
 const state=JSON.stringify([kind,...['day','code','title','summary','body','type'].map(id=>$(id).value)]);
 if(exported!==null&&state!==exported){token=newToken();exported=null}
 const day=$('day').value,code=clean('code'),title=full?clean('title'):code+' · '+day;
 const slug=(full?title:code).toLowerCase().replace(/[^a-z0-9]+/g,'-').slice(0,40).replace(/^-+|-+$/g,'');
 const filename=[kind,day,slug,token].filter(Boolean).join('-')+'.md';
 const lines=['---','title: '+title,'date: '+day];
 if(!project)lines.push('course: '+code);
 else lines.push('context: '+$('type').value,'featured: true');
 lines.push('summary: '+clean('summary'),'---','');
 if(full) lines.push($('body').value.trim(),'');
 const md=lines.join('\n'),path='content/'+dir;
 $('source').value=md;$('path').textContent=path+'/'+filename;
 $('upload').href=root+'upload/main/'+path;
 const url=new URL(root+'new/main/'+path);url.searchParams.set('filename',filename);
 const empty=url.href;url.searchParams.set('value',md);
 const large=url.href.length>1750;
 $('hint').textContent=large?'长文将尝试复制到剪贴板，请在 GitHub 编辑框粘贴并核对。也可下载后上传文件。':'短文会随 GitHub 链接传递，可能保留在浏览历史中。仅填写可公开内容。';
 $('submit').textContent=large?'复制并打开 GitHub ↗':'在 GitHub 中继续 ↗';
 for(const id of ['code','title','summary','body']){
 const field=$(id);field.setCustomValidity(field.required&&(!field.value.trim()||(/^["']{2}$/.test(field.value.trim())&&id!=='body'))?'请填写有效内容':'');
 }
 return {state,filename,md,href:large?empty:url.href,large};
}
async function copy(md){
 try{await navigator.clipboard.writeText(md);$('status').textContent='已复制，请在 GitHub 核对内容后选择 Commit changes。'}
 catch{$('source').closest('details').open=true;$('source').select();$('status').textContent='浏览器未允许自动复制。请手动复制选中的 Markdown，或下载文件。'}
}
form.addEventListener('input',()=>{$('status').textContent='';update()});
form.addEventListener('submit',e=>{
 e.preventDefault();const x=update();if(!form.reportValidity())return;
 if(x.large)copy(x.md);
 else $('status').textContent='请在 GitHub 核对文件名和正文并确认提交。如登录后内容为空，请回此页复制或下载。';
 exported=x.state;
 window.open(x.href,'_blank','noopener,noreferrer');
});
$('copy').onclick=()=>{const x=update();if(form.reportValidity())copy(x.md)};
$('save').onclick=()=>{const x=update();if(!form.reportValidity())return;
 const a=document.createElement('a');a.download=x.filename;a.href=URL.createObjectURL(new Blob([x.md],{type:'text/markdown;charset=utf-8'}));exported=x.state;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
 $('status').textContent='下载后，点下方“上传已有文件”，选择这份 .md 文件并确认提交。'
};
window.addEventListener('pageshow',update);update();