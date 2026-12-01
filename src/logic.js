const $=(s,r=document)=>r.querySelector(s);
const grid=$('#grid'),chips=$('#chips'),dlg=$('#dlg');
let cur='all',list=D.map((_,i)=>i),openAt=-1;
const count=c=>c==='all'?D.length:D.filter(d=>d.c===c).length;
chips.innerHTML=[['all','전체'],...Object.entries(CAT)].map(([k,v])=>`<button class="chip" type="button" data-c="${k}" aria-pressed="${k==='all'}">${v}<span>${count(k)}</span></button>`).join('');
function render(){
  list=D.map((d,i)=>i).filter(i=>cur==='all'||D[i].c===cur);
  grid.innerHTML=list.map(i=>cardHTML(D[i],i)).join('');
  watch();
}
chips.addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;cur=b.dataset.c;
  chips.querySelectorAll('.chip').forEach(x=>x.setAttribute('aria-pressed',x===b));render()});
grid.addEventListener('click',e=>{const c=e.target.closest('[data-i]');if(c)open(+c.dataset.i)});
document.addEventListener('click',e=>{const c=e.target.closest('[data-open]');if(c){e.preventDefault();open(+c.dataset.open)}});
function linkBtn(it){return it.url?`<a class="go" href="${escA(it.url)}" target="_blank" rel="noopener">바로 열기<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 11L11 5M6 5h5v5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></a>`:`<span class="go off">${it.st==='제작 중'?'공개 준비 중':'링크 준비 중'}</span>`}
function open(i){
  openAt=i;const it=D[i];
  $('.d-cv',dlg).innerHTML=cover(it,true);
  $('.d-meta',dlg).textContent=`${CAT[it.c]||''} · ${it.aud||''}`;
  $('.d-t',dlg).textContent=it.t;
  $('.d-l',dlg).textContent=it.l;
  $('.d-dl',dlg).innerHTML=`<div><dt>대상</dt><dd>${escA(it.aud)}</dd></div><div><dt>상태</dt><dd>${escA(it.st)}</dd></div><div><dt>도구</dt><dd>${escA((it.tools||[]).join(', '))}</dd></div>${it.s?`<div><dt>단축 주소</dt><dd>${escA(it.s)}</dd></div>`:''}`;
  $('.d-p',dlg).innerHTML=it.p?`<h3>제작에 쓴 프롬프트</h3><ol>${it.p.map(x=>`<li>${escA(x)}</li>`).join('')}</ol>`:'';
  $('.d-act',dlg).innerHTML=linkBtn(it);
  if(!dlg.open)dlg.showModal();
}
function step(n){if(openAt<0)return;const k=list.indexOf(openAt);const arr=k<0?D.map((_,i)=>i):list;const p=k<0?openAt:k;open(arr[(p+n+arr.length)%arr.length])}
$('.d-x',dlg).addEventListener('click',()=>dlg.close());
$('.d-prev',dlg).addEventListener('click',()=>step(-1));$('.d-next',dlg).addEventListener('click',()=>step(1));
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
dlg.addEventListener('keydown',e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
dlg.addEventListener('close',()=>{openAt=-1;$('.d-cv',dlg).innerHTML=''});
const touch=matchMedia('(hover: none)').matches;
const io=touch&&'IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('on',e.intersectionRatio>.6)),{threshold:[0,.6,1]}):null;
function watch(){if(io)grid.querySelectorAll('.cv').forEach(c=>io.observe(c))}
render();
