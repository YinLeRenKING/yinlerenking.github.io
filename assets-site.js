(()=>{
document.querySelectorAll('[data-year]').forEach(e=>e.textContent=new Date().getFullYear());
const filters=[...document.querySelectorAll('[data-filter]')],cards=[...document.querySelectorAll('[data-article]')],search=document.querySelector('#article-search');let category='all';
function filter(){
 let q=(search?.value||'').trim().toLowerCase(),n=0;
 cards.forEach(c=>{const match=(category==='all'||c.dataset.category===category)&&(!q||c.textContent.toLowerCase().includes(q));c.hidden=!match;if(match)n++});
 const empty=document.querySelector('#no-results');if(empty)empty.hidden=n>0;
 const count=document.querySelector('#article-count');if(count)count.textContent=n;
}
filters.forEach(b=>b.addEventListener('click',()=>{category=b.dataset.filter;filters.forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});filter()}));
search?.addEventListener('input',filter);document.addEventListener('yinlr-language-change',filter);
const readers=[...document.querySelectorAll('.reader[data-reader]')];
if(location.pathname.endsWith('/articles.html')&&/^#article-0[1-4](?:-section-\d+)?$/.test(location.hash)){const id=location.hash.slice(1,11);location.replace(id+'.html'+(location.hash.includes('-section-')?location.hash:''));}
function showReader(target){if(!target)return;readers.forEach(r=>r.hidden=r!==target);target.scrollIntoView({behavior:'smooth',block:'start'});target.querySelector('h2')?.focus({preventScroll:true})}
document.querySelectorAll('[data-open-reader]').forEach(b=>b.addEventListener('click',()=>showReader(readers.find(r=>r.dataset.reader===b.dataset.openReader))));
document.querySelectorAll('[data-close-reader]').forEach(b=>b.addEventListener('click',()=>{b.closest('.reader').hidden=true;document.querySelector('#article-list')?.scrollIntoView({behavior:'smooth'})}));
if(location.hash&&readers.length){const target=document.getElementById(location.hash.slice(1));if(target){const r=target.closest('.reader');if(r){r.hidden=false;target.scrollIntoView()}}}
const tr=(t)=>window.yinlrText?window.yinlrText(t):t;
document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{
 const kind=b.dataset.copy,value=kind==='wechat'?'yinlerenktj':'yinlrrktj@gmail.com',status=document.querySelector('#copy-status');
 try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(value)}else{const i=document.createElement('textarea');i.value=value;i.style.position='fixed';i.style.opacity='0';document.body.append(i);i.select();const ok=document.execCommand('copy');i.remove();if(!ok)throw new Error()}
 if(status)status.textContent=tr(kind==='wechat'?'已复制微信号。':'已复制邮箱。');
 }catch{if(status)status.textContent=tr('请手动复制上方信息。')}
}));
document.querySelectorAll('.original-figure a').forEach(a=>a.addEventListener('click',e=>{
 e.preventDefault();const i=a.querySelector('img'),d=document.createElement('dialog');d.className='picture-dialog';
 const img=document.createElement('img');img.src=i.src;img.alt=i.alt;
 const btn=document.createElement('button');btn.textContent=tr('关闭');btn.className='btn secondary';btn.addEventListener('click',()=>d.close());
 d.append(btn,img);document.body.append(d);d.addEventListener('close',()=>d.remove());d.showModal();
}));
})();