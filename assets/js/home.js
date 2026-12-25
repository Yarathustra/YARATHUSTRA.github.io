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
function refreshTheme() {
  const dark=document.documentElement.dataset.theme==='dark';
  theme.setAttribute('aria-pressed',String(dark));
  theme.title=dark?'Switch to light mode':'Switch to dark mode';
}
theme.addEventListener('click',()=>{
  const root=document.documentElement;
  root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
  try{localStorage.setItem('zy-color',root.dataset.theme)}catch{}
  refreshTheme();
});
refreshTheme();
for(const opener of document.querySelectorAll('[data-dialog]')){
  const dialog = document.getElementById(opener.dataset.dialog);
  opener.addEventListener('click',()=>{
    if(dialog.id==='figure' && !dialog.querySelector('img').hasAttribute('src')){
      dialog.querySelector('img').src=$('.results').src;
    }
    if(dialog.id==='citation') $('#copy').textContent='Copy BibTeX';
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
    $('#copy').textContent='Copied!';
  }catch{
    const range=document.createRange();
    range.selectNodeContents(node);
    const selection=getSelection();
    selection.removeAllRanges();selection.addRange(range);
    $('#copy').textContent='Selected · Press Ctrl+C or ⌘C';
  }
});
