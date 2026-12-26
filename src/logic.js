const $=(s,r=document)=>r.querySelector(s);
const dlg=$('#dlg'),reel=$('.reel'),still=matchMedia('(prefers-reduced-motion: reduce)');
const rooms=ROOMS.map(r=>({...r,...roomOrder(D,r.c)})).filter(r=>r.items.length);
const seq=rooms.flatMap(r=>r.items),byId=new Map(seq.map(it=>[String(it.id),it]));

/* 화면 그리기 */
$('#n').textContent=seq.length;
$('#rooms').innerHTML=rooms.map((r,ri)=>{
  const k4=plan(r.items.length,r.leads,4),k2=plan(r.items.length,r.leads,2);
  return `<section class="room${ri%2?' flip':''}" id="room-${r.c}" aria-labelledby="t-${r.c}"><header class="r-head"><div><h2 id="t-${r.c}">${r.t}<span class="cnt">${r.items.length}<span class="sr">개 작품</span></span></h2><p>${r.d}</p></div>${r.more?`<a class="more" href="${r.more.u}">${r.more.t}<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></a>`:''}</header><div class="grid">${r.items.map((it,i)=>cardHTML(it,k4[i],k2[i],i<r.leads)).join('')}</div></section>`}).join('');
$('#chips').innerHTML=rooms.map(r=>`<a class="chip" href="#room-${r.c}">${r.t}<span>${r.items.length}</span></a>`).join('');

/* 작품 띠: 새 작품 → 대표작 → 나머지. 같은 묶음에서는 제작 중이 뒤 */
const rank=it=>(isNew(it)?0:it.f?2:4)+(isWip(it)?1:0);
const strip=[...seq].sort((a,b)=>rank(a)-rank(b)).slice(0,16);
const stripHTML=copy=>strip.map(it=>`<button type="button" data-id="${escA(it.id)}" ${copy?'tabindex="-1" aria-hidden="true"':`aria-label="${escA(it.t)} 자세히 보기"`}>${cover(it)}<span class="nm">${escA(it.t)}</span></button>`).join('');
$('#track').innerHTML=stripHTML(false)+stripHTML(true);
reel.addEventListener('focusout',e=>{if(!reel.contains(e.relatedTarget)&&!still.matches)reel.scrollLeft=0});

/* 표지 움직임: 띠는 화면에 보이는 것만, 마우스가 없는 기기는 화면 가운데 온 카드만 */
if('IntersectionObserver' in window){
  const on=opt=>new IntersectionObserver(es=>es.forEach(e=>e.target.querySelector('.cv')?.classList.toggle('on',e.isIntersecting&&!still.matches)),opt);
  const o1=on({threshold:.15});reel.querySelectorAll('button').forEach(x=>o1.observe(x));
  new IntersectionObserver(es=>es.forEach(e=>reel.classList.toggle('off',!e.isIntersecting))).observe(reel);
  if(matchMedia('(hover: none)').matches){const o2=on({rootMargin:'-49% 0px -49% 0px'});document.querySelectorAll('.card').forEach(x=>o2.observe(x))}
}
/* 대표작 설명은 남는 높이만큼만 줄 수를 맞춰 보여 줍니다 */
if('ResizeObserver' in window){
  const ro=new ResizeObserver(es=>es.forEach(e=>{const p=e.target.firstElementChild,lh=parseFloat(getComputedStyle(p).lineHeight);if(lh)p.style.webkitLineClamp=Math.max(1,Math.floor((e.contentRect.height+1)/lh))}));
  document.querySelectorAll('.lw').forEach(x=>ro.observe(x));
}
/* 표지 이미지를 못 불러오면 분류 기본 그림으로 */
document.addEventListener('error',e=>{const im=e.target;if(im.matches&&im.matches('.cv img'))im.outerHTML=svgOf('_'+im.dataset.c)},true);

/* 고정 막대: 지금 보는 방 켜기 */
const bar=$('.tabs'),chips=$('#chips'),links=[...chips.children],secs=[...document.querySelectorAll('.room')];
let lit=-2,tick=0;
function spy(){
  tick=0;const y=bar.offsetHeight+innerHeight*.22;let k=-1;
  secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<=y)k=i});
  if(k>=0&&secs[k].getBoundingClientRect().bottom<=(k===secs.length-1?innerHeight*.5:bar.offsetHeight))k=-1;
  if(k===lit)return;lit=k;
  links.forEach((a,i)=>i===k?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
  const a=links[Math.max(k,0)];
  if(a)chips.scrollTo({left:a.offsetLeft-(chips.clientWidth-a.offsetWidth)/2,behavior:still.matches?'auto':'smooth'});
}
const ask=()=>{if(!tick)tick=requestAnimationFrame(spy)};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);spy();

/* 자세히 보기 창. 주소 뒤 #w=작품id 와 짝을 이룹니다 */
const hashId=()=>{const m=/^#w=(.+)$/.exec(location.hash);try{return m&&decodeURIComponent(m[1])}catch{return null}};
let now=null,leaving=false,next=null,said=0;
function fill(it){
  now=it;const room=rooms.find(r=>r.c===it.c);
  $('.d-cv',dlg).innerHTML=cover(it,!still.matches);
  $('.d-meta',dlg).textContent=[room.t,it.aud].filter(Boolean).join(' · ');
  $('.d-t',dlg).textContent=it.t;$('.d-l',dlg).textContent=it.l||it.d||'';
  $('.d-go',dlg).innerHTML=linkBtn(it);
  $('.d-dl',dlg).innerHTML=[['대상',it.aud],['상태',it.st],['도구',(it.tools||[]).join(', ')],['단축 주소',it.s]].filter(x=>x[1]).map(([a,b])=>`<div><dt>${a}</dt><dd>${escA(b)}</dd></div>`).join('');
  $('.d-p',dlg).innerHTML=it.p&&it.p.length?`<h3>제작에 쓴 프롬프트</h3><ol>${it.p.map(x=>`<li>${escA(x)}</li>`).join('')}</ol>`:'';
  $('.d-pos',dlg).textContent=`${room.t} ${room.items.indexOf(it)+1} / ${room.items.length}`;
  say('');$('.d-in',dlg).scrollTop=0;
}
function show(it){fill(it);if(!dlg.open){dlg.showModal();$('.d-t',dlg).focus({preventScroll:true})}}
function setHash(id,push){try{history[push?'pushState':'replaceState'](push?{w:1}:history.state,'','#w='+encodeURIComponent(id))}catch{}}
function open(id){
  const it=byId.get(id);if(!it)return;
  if(leaving){next=id;return}
  setHash(id,hashId()===null);show(it);
}
function step(n){if(now)open(String(seq[(seq.indexOf(now)+n+seq.length)%seq.length].id))}
function sync(){
  leaving=false;
  if(next){const id=next;next=null;open(id);return}
  const it=byId.get(hashId());
  if(it){if(it!==now)show(it)}else if(dlg.open)dlg.close();
}
addEventListener('popstate',sync);addEventListener('hashchange',sync);
dlg.addEventListener('close',()=>{
  if(dlg.open)return; /* 닫자마자 다른 작품을 연 경우 */
  now=null;$('.d-cv',dlg).innerHTML='';
  if(hashId()===null)return;
  if(history.state&&history.state.w){leaving=true;history.back()}
  else try{history.replaceState(null,'',location.pathname+location.search)}catch{}
});
document.addEventListener('click',e=>{const c=e.target.closest('[data-id]');if(c&&!e.target.closest('a'))open(c.dataset.id)});
$('.d-x',dlg).addEventListener('click',()=>dlg.close());
$('.d-prev',dlg).addEventListener('click',()=>step(-1));$('.d-next',dlg).addEventListener('click',()=>step(1));
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
document.addEventListener('keydown',e=>{if(!dlg.open||e.altKey||e.ctrlKey||e.metaKey)return;if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});

/* 이 작품 주소 복사 */
function say(m){clearTimeout(said);$('.d-say',dlg).textContent=m;if(m)said=setTimeout(()=>say(''),4000)}
async function copy(text){
  try{await navigator.clipboard.writeText(text);return true}catch{}
  const t=document.createElement('textarea');t.value=text;t.style.cssText='position:fixed;opacity:0';dlg.append(t);t.select();
  let ok=false;try{ok=document.execCommand('copy')}catch{}
  t.remove();$('.d-copy',dlg).focus();return ok;
}
$('.d-copy',dlg).addEventListener('click',async()=>{
  const base=location.protocol.startsWith('http')?location.origin+location.pathname:$('link[rel=canonical]').href;
  const u=base+'#w='+encodeURIComponent(now.id);say(await copy(u)?'주소를 복사했어요.':'복사가 막혀 있어요. 이 주소를 직접 복사해 주세요: '+u);
});
sync();
/* #room-train, #about 처럼 자리로 바로 들어온 주소: 작품을 다 그린 뒤 그 자리로 */
if(/^#[a-z-]+$/.test(location.hash))document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'});
