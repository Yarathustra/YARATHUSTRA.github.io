const $ = selector => document.querySelector(selector);
const menu = $('#menu');
const toggle = $('#nav-open');
const anchors = [...menu.querySelectorAll('a')];
const sections = anchors.map(a => $(a.hash));
let pinned = null;
let queued = false;
function setMenu(open) {
  menu.classList.toggle('expanded',open);
  toggle.setAttribute('aria-expanded',String(open));
  toggle.querySelector('use').setAttribute('href',open ? '#close' : '#toggle');
}
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('expanded')));
document.addEventListener('click',e => {
  if (!toggle.contains(e.target)) setMenu(false);
});
document.addEventListener('focusin',e => {
  if (!e.target.closest('header')) setMenu(false);
});
document.addEventListener('keydown',e => {
  if(e.key === 'Escape' && menu.classList.contains('expanded')){
    setMenu(false);toggle.focus();
  }
});
function markSection() {
  queued = false;
  let current = 0;
  const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
  const threshold = Math.max(110,Math.min(innerHeight*.25,240));
  sections.forEach((el,i) => {if(el.getBoundingClientRect().top <= threshold) current=i});
  if(atEnd && scrollY>1) current = sections.length-1;
  if(scrollY<2)current=0;
  if(pinned !== null && sections[pinned].getBoundingClientRect().top < innerHeight-8 && sections[pinned].getBoundingClientRect().bottom > 64) current=pinned;
  for(const [i,a] of anchors.entries()) {
    if(i===current) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  }
}
function queueUpdate(){
  if(!queued){queued=true;requestAnimationFrame(markSection)}
}
for (const [i,a] of anchors.entries()){
  a.addEventListener('click',()=>{
    pinned=i;
    if(menu.classList.contains('expanded')){
      setMenu(false);
      sections[i].tabIndex=-1;
      sections[i].focus({preventScroll:true});
    }
    queueUpdate();
  });
}
for(const event of ['wheel','touchstart','keydown','pointerdown']) {
  window.addEventListener(event,()=>{pinned=null},{passive:true});
}
window.addEventListener('scroll',queueUpdate,{passive:true});
window.addEventListener('resize',()=>{if(innerWidth > 785)setMenu(false);queueUpdate()});
window.addEventListener('hashchange',()=>{
  pinned=anchors.findIndex(a=>a.hash===location.hash);
  if(pinned<0)pinned=null;
  queueUpdate();
});
window.addEventListener('load',markSection);
const theme = $('#theme');
const isChinese = () => document.documentElement.lang === 'zh-CN';
function refreshTheme() {
  const dark=document.documentElement.dataset.theme==='dark';
  theme.setAttribute('aria-pressed',String(dark));
  theme.title=isChinese() ? (dark?'切换至浅色模式':'切换至深色模式') : (dark?'Switch to light mode':'Switch to dark mode');
}
theme.addEventListener('click',()=>{
  const root=document.documentElement;
  root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
  try{localStorage.setItem('zy-color',root.dataset.theme)}catch{}
  refreshTheme();
});
// Store the English labels once. Only replace text leaves so links, icons and
// expanded details stay mounted when the reader changes language.
const translations = [];
for (const [key,attr] of [['data-zh',null],['data-zh-alt','alt'],['data-zh-aria-label','aria-label']]) {
  for (const el of document.querySelectorAll('['+key+']')) {
    const en = attr ? el.getAttribute(attr) : el.textContent;
    const zh = el.getAttribute(key);
    translations.push(chinese => {
      const value = chinese ? zh : en;
      if (attr) el.setAttribute(attr,value);
      else el.textContent=value;
    });
  }
}
const englishTitle=document.title;
const description=$('meta[name="description"]');
const englishDescription=description.content;
const languages=document.querySelectorAll('[data-language]');
function setLanguage(lang,remember=false) {
  const chinese=lang==='zh';
  const anchor = remember && scrollY>80 && [...document.querySelectorAll('section,article,details,.exp-card,footer')]
    .filter(el=>el.getBoundingClientRect().top<=105).pop();
  const offset=anchor && anchor.getBoundingClientRect().top;
  document.documentElement.lang=chinese?'zh-CN':'en';
  document.title=chinese?'杨章睿 | 同济大学':englishTitle;
  description.content=chinese?'杨章睿，同济大学国豪书院本科生，研究兴趣为空间智能与三维生成建模。':englishDescription;
  for(const translate of translations) translate(chinese);
  for(const button of languages) button.setAttribute('aria-pressed',String(button.dataset.language===lang));
  refreshTheme();
  if(remember) {
    try { localStorage.setItem('zy-language',lang) } catch {}
    const url=new URL(location.href);
    url.searchParams.set('lang',lang);
    try { history.replaceState(history.state,'',url) } catch {}
    if(anchor) scrollBy({top:anchor.getBoundingClientRect().top-offset,behavior:'instant'});
    queueUpdate();
  }
}
for(const button of languages) button.addEventListener('click',()=>setLanguage(button.dataset.language,true));
setLanguage(initialLanguage);
for(const opener of document.querySelectorAll('[data-dialog]')){
  const dialog = document.getElementById(opener.dataset.dialog);
  opener.addEventListener('click',()=>{
    if(dialog.id==='figure' && !dialog.querySelector('img').hasAttribute('src')){
      dialog.querySelector('img').src=$('.results').src;
    }
    if(dialog.id==='citation') $('#copy').textContent=isChinese()?'复制 BibTeX':'Copy BibTeX';
    dialog.showModal();
  });
  dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{
    const box=dialog.getBoundingClientRect();
    if(e.target===dialog && (e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)) dialog.close();
  });
}
$('#copy').addEventListener('click',async()=>{
  const node=$('#bibtex');
  try{
    await navigator.clipboard.writeText(node.textContent);
    $('#copy').textContent=isChinese()?'已复制':'Copied!';
  }catch{
    const range=document.createRange();
    range.selectNodeContents(node);
    const selection=getSelection();
    selection.removeAllRanges();selection.addRange(range);
    $('#copy').textContent=isChinese()?'已选中，请按 Ctrl+C 或 ⌘C':'Selected · Press Ctrl+C or ⌘C';
  }
});
