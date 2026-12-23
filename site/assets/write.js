const $=id=>document.getElementById(id);
const form=$('editor'), root='https://github.com/Loading-xy/loading-xy.github.io/';
const kinds={
 note:['coursework','Course code','AAE3008','Summary','What did you derive or learn? Write a short overview.'],
 course:['coursework','Course code','AAE4203','Summary','Describe the question, method and result in one or two sentences.'],
 project:['projects','','','Summary','What problem did you address and what did you contribute?'],
 log:['notes','Activity type','Internship / Workshop','Log entry','What did you do and what did you learn?']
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
 const full=kind!=='log',project=kind==='project';
 $('category').hidden=project;$('code').required=!project;$('projectType').hidden=!project;
 $('categoryName').textContent=label;$('code').placeholder=example;
 $('heading').hidden=$('long').hidden=$('media').hidden=!full;
 $('title').required=full;
 $('body').required=full&&kind!=='note';
 $('bodyLabel').textContent=kind==='note'?'Details in Markdown (optional)':'Details in Markdown';
 $('title').placeholder=kind==='note'?'Why steady flow can still accelerate':'Project title';
 $('body').placeholder=kind==='note'?'## Assumptions\n\n## Derivation\n\n## Takeaway':project?'## Overview\n\n## My contribution\n\n## Results':'## Question\n\n## Method\n\n## Results';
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
 $('hint').textContent=large?'This draft is long. Paste the copied Markdown into GitHub, or download the file and upload it.':'Short drafts are included in the GitHub URL and may remain in browser history. Only enter public information.';
 $('submit').textContent=large?'Copy and open GitHub ↗':'Continue to GitHub ↗';
 for(const id of ['code','title','summary','body']){
 const field=$(id);field.setCustomValidity(field.required&&(!field.value.trim()||(/^["']{2}$/.test(field.value.trim())&&id!=='body'))?'Enter a valid value.':'');
 }
 return {state,filename,md,href:large?empty:url.href,large};
}
async function copy(md){
 try{await navigator.clipboard.writeText(md);$('status').textContent='Copied. Paste into GitHub and review before choosing Commit changes.'}
 catch{$('source').closest('details').open=true;$('source').select();$('status').textContent='Clipboard unavailable. Copy the selected Markdown manually or download the file.'}
}
form.addEventListener('input',()=>{$('status').textContent='';update()});
form.addEventListener('submit',e=>{
 e.preventDefault();const x=update();if(!form.reportValidity())return;
 if(x.large)copy(x.md);
 else $('status').textContent='Check the file name and contents on GitHub. If the editor is empty after sign-in, return here and copy the Markdown.';
 exported=x.state;
 window.open(x.href,'_blank','noopener,noreferrer');
});
$('copy').onclick=()=>{const x=update();if(form.reportValidity())copy(x.md)};
$('save').onclick=()=>{const x=update();if(!form.reportValidity())return;
 const a=document.createElement('a');a.download=x.filename;a.href=URL.createObjectURL(new Blob([x.md],{type:'text/markdown;charset=utf-8'}));exported=x.state;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
 $('status').textContent='Select Upload a file below and choose the downloaded .md file. Review the changes on GitHub.'
};
window.addEventListener('pageshow',update);update();