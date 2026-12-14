'use strict';
const one=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
const nav=one('#nav'),menu=one('#menu'),viewer=one('#viewer');
let mode='ios',slide=0;
const labels={ios:'iPhone',android:'Android',night:'夜色'};
const topics=['今天','本週規劃','快速記帳'];
function toggle(open){
 nav.classList.toggle('open',open);
 menu.setAttribute('aria-expanded',String(open));
}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',event=>{if(!menu.contains(event.target))toggle(false)});
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}
 if(viewer.open&&['ArrowLeft','ArrowRight'].includes(event.key))step(event.key==='ArrowLeft'?-1:1);
});
function redraw(){
 const src='images/'+mode+'-'+(slide+1)+'.png',label=labels[mode]+' · '+topics[slide];
 for(const btn of all('[data-mode]'))btn.setAttribute('aria-pressed',String(btn.dataset.mode===mode));
 for(const btn of all('[data-slide]'))btn.setAttribute('aria-pressed',String(+btn.dataset.slide===slide));
 one('.stage').dataset.scenery=mode;
 one('.counter').textContent=(slide+1)+' / 3';
 one('.caption').textContent=label;
 for(const img of all('#screen, #large')){img.src=src;img.alt=label+'預覽'}
}
function step(dx){slide=(slide+dx+3)%3;redraw()}
function openViewer(){redraw();viewer.showModal()}
for(const btn of all('[data-mode]'))btn.onclick=()=>{mode=btn.dataset.mode;redraw()};
for(const btn of all('[data-slide]'))btn.onclick=()=>{slide=Number(btn.dataset.slide);redraw()};
for(const btn of all('[data-open]'))btn.onclick=()=>{mode='ios';slide=Number(btn.dataset.open);openViewer()};
for(const btn of all('.prev,.next'))btn.onclick=()=>step(btn.classList.contains('next')?1:-1);
one('#enlarge').onclick=one('#zoom').onclick=openViewer;
one('#dismiss').onclick=()=>viewer.close();
viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
for(const element of [one('#zoom'),one('#large')]){
 let start;
 element.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
 element.addEventListener('touchend',e=>{
  if(!start)return;
  const end=e.changedTouches[0],dx=end.clientX-start.clientX,dy=end.clientY-start.clientY;
  if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.75)step(dx<0?1:-1);
  start=null;
 },{passive:true});
}
