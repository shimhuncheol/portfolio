/* =====================================================================
   책상 위 나무 장난감 주차장: 그림 표시 · 마스코트 · 화면 전환 · 도로 매트 지도 · 메뉴 · 주차권 · 표지판 · 튜토리얼 · 소리
   ===================================================================== */
/* 손으로 오린 듯한 화살표, 빨간 색연필 채점 표시, 붓으로 칠한 O/X */
const ARROW_ROT={'오른쪽':0,'아래쪽':90,'왼쪽':180,'위쪽':270};
const arrowSVG=dir=>`<svg class="arr" viewBox="0 0 40 40" aria-hidden="true"><path transform="rotate(${ARROW_ROT[dir]||0} 20 20)" d="M3 14.6l17.4-.8-.5-8.6L37.6 20.3 20.6 35l.2-9L3.6 25.4z"/></svg>`;
const gradeSVG=(ok,s=0)=> ok
  ? `<svg class="grade ok" viewBox="0 0 40 40" ${s?`width="${s}" height="${s}"`:''} aria-hidden="true"><path d="M27 4.5C15 1.5 4 9 4 20.500 4 31 13 37 22 36c10-1 15.500-9 14-18C34.500 8.500 26 3 16 5.500"/></svg>`
  : `<svg class="grade no" viewBox="0 0 40 40" ${s?`width="${s}" height="${s}"`:''} aria-hidden="true"><path d="M33 4C26 14 16 26 6 36.500"/></svg>`;
const oxSVG=o=>`<svg viewBox="0 0 60 60" aria-hidden="true">${o?'<path d="M31 9C17 8 9 18 9.500 30.500 10 43 19 51.500 31 51c12-.5 20-10 19.500-21.500C50 17 42 9.500 28 10"/>':'<path d="M12 11c12 13 24 25 37 38M48 10C37 23 25 36 11 50"/>'}</svg>`;

/* 마스코트 꼬깔이 */
let moodT=null;
const cone=m=>`img/cone_${m}.webp`;
function setMood(m){ const el=$('#gMascot'); if(!el) return; el.src=cone(m); el.classList.remove('hop','wobble'); void el.offsetWidth;
  if(m==='yay') el.classList.add('hop'); if(m==='oops') el.classList.add('wobble');
  clearTimeout(moodT); if(m==='oops') moodT=setTimeout(()=>{ if(!G||!G.won) setMood('idle'); },1500); }

function onScreen(name){
  if(name!=='game'){ killTutorial(); hideBanner(); }
  if(name==='levels') requestAnimationFrame(scrollMapToNext);
}

/* ---------- 단계 지도: 펠트 도로 매트 ---------- */
function catmull(p){ const r=v=>Math.round(v*10)/10; let d=`M${r(p[0][0])},${r(p[0][1])}`;
  for(let i=0;i<p.length-1;i++){ const p0=p[i-1]||p[i], p1=p[i], p2=p[i+1], p3=p[i+2]||p2;
    const c1=[p1[0]+(p2[0]-p0[0])/6, p1[1]+(p2[1]-p0[1])/6], c2=[p2[0]-(p3[0]-p1[0])/6, p2[1]-(p3[1]-p1[1])/6];
    d+=` C${r(c1[0])},${r(c1[1])} ${r(c2[0])},${r(c2[1])} ${r(p2[0])},${r(p2[1])}`; }
  return d; }
function seeded(s){ return ()=>{ s=(s*16807)%2147483647; return (s-1)/2147483646; }; }
function renderLevels(){
  $('#diffTabs').innerHTML = S.diffs.map(d=>{ const L=LEVELS[d], c=L.filter((_,i)=>S.results[key(d,i)]).length, on=d===S.diff;
    return `<button class="btn sm ${on?(d==='hard'?'red':'green')+' down':''}" ${on?'aria-pressed="true"':''} onclick="S.diff='${d}';renderLevels();scrollMapToNext()">${DIFF_NAME[d]} ${c}/${L.length}</button>`; }).join('');
  const L=LEVELS[S.diff], n=L.length, W=Math.min(900, document.documentElement.clientWidth), wide=W>640;
  const gap=wide?118:122, top=170, bottom=170, H=top+(n-1)*gap+bottom, cx=W/2, amp=wide?W*0.33:W*0.28, f=wide?0.62:0.9;
  const X=i=>cx+amp*Math.sin(i*f+0.4), Y=i=>top+(n-1-i)*gap;
  const pts=L.map((_,i)=>[X(i),Y(i)]);
  const all=[[X(-1),Y(-1)+80],...pts,[X(n),Y(n)-60]];
  const d=catmull(all), rnd2=seeded(S.diff==='hard'?97:31), placed=[];
  let deco='';
  const side=i=>pts[i][0]<W/2?1:-1;   // 넓은 쪽에 나란히
  const nx=L.findIndex((_,i)=>!S.results[key(S.diff,i)]); if(nx>=0) placed.push([pts[nx][0]+side(nx)*106,pts[nx][1]-20]);   // 꼬깔이가 설 자리
  const far=(x,y)=>pts.concat(all).every(([px,py],i,a)=>Math.hypot(px-x,py-y)>104 && (!a[i+1]||Math.hypot((px+a[i+1][0])/2-x,(py+a[i+1][1])/2-y)>96)) && placed.every(([px,py])=>Math.hypot(px-x,py-y)>92);
  for(let k=0;k<n*14;k++){ const x=46+rnd2()*(W-92), y=60+rnd2()*(H-120); if(!far(x,y)) continue; placed.push([x,y]);
    const t=rnd2(), w=t<0.74?64+rnd2()*22:104; deco+=`<img class="prop" src="img/${t<0.74?'tree':'house'}.webp" alt="" style="left:${x-w/2}px;top:${y-w/2}px;width:${w}px">`; }
  let nextSet=false, nodes='', pin='';
  L.forEach((lv,i)=>{
    const r=S.results[key(S.diff,i)], unlocked = i===0 || !!S.results[key(S.diff,i-1)], tiltR=((i*37)%11)-5;
    let cls='node'; if(r) cls+=' done'; else if(!unlocked) cls+=' lock'; else if(!nextSet){ cls+=' next'; nextSet=true; pin=`<img class="pin idle" src="${cone('wave')}" alt="" style="left:${pts[i][0]+(side(i)<0?-166:52)}px;top:${pts[i][1]}px">`; }
    const st = r? stars(lv.min,r.moves) : 0;
    nodes+=`<button class="${cls}" style="left:${pts[i][0]}px;top:${pts[i][1]}px;--r:${tiltR}deg" ${unlocked?`onclick="startLevel('${S.diff}',${i})"`:'disabled'} aria-label="${i+1}단계${r?` 통과, 별 ${st}개`:unlocked?'':' 아직 잠김'}"><b>${i+1}</b>${r?`<span class="nst">${[0,1,2].map(k=>`<img src="img/star_${k<st?'on':'off'}.webp" alt="">`).join('')}</span>`:''}</button>`;
  });
  const g=$('#levelGrid'); g.style.height=H+'px'; g.style.width=W+'px';
  g.innerHTML = `<svg class="road" viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs><pattern id="feltRoad" width="256" height="256" patternUnits="userSpaceOnUse"><image href="img/felt_gray.webp" width="256" height="256"/></pattern></defs>
    <path d="${d}" stroke="#3d5a22" stroke-opacity=".45" stroke-width="80" transform="translate(4,6)"/><path d="${d}" stroke="url(#feltRoad)" stroke-width="78"/>
    <path d="${d}" stroke="#f3ead6" stroke-width="69" stroke-dasharray="9 7"/><path d="${d}" stroke="url(#feltRoad)" stroke-width="64"/><path d="${d}" stroke="#f2b62b" stroke-width="4" stroke-dasharray="17 13"/></svg>` + deco + nodes + pin;
}
function scrollMapToNext(){ const sc=$('#mapScroll'); if(!sc||!$('#s-levels').classList.contains('on')) return;
  const nd=document.querySelector('.node.next')||[...document.querySelectorAll('.node.done')].pop()||document.querySelector('.node');
  if(nd) sc.scrollTop = nd.offsetTop - sc.clientHeight*0.55; }

/* ---------- 멈춤 메뉴 ---------- */
function renderToggles(){ $('#sndBtn').textContent=SND.on?'효과음 끄기':'효과음 켜기'; $('#musBtn').textContent=MUS.on?'음악 끄기':'음악 켜기'; }
function openMenu(){ renderToggles(); renderLog(); $('#menuBox').classList.add('on'); }
function closeMenu(){ $('#menuBox').classList.remove('on'); }
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){ if($('#menuBox').classList.contains('on')) closeMenu(); else if($('#detailBox').classList.contains('on')) $('#detailBox').classList.remove('on'); else if($('#s-game').classList.contains('on')&&!$('.overlay.on')) openMenu(); }
  if($('#s-game').classList.contains('on') && !$('.overlay.on') && !e.ctrlKey && !e.metaKey){
    if(e.key==='z'||e.key==='Z'||e.key==='Backspace'){ e.preventDefault(); undo(); }
    else if(e.key==='r'||e.key==='R') restart();
  }
});

/* ---------- 줄에 매달려 내려오는 단계 표지판 ---------- */
let bannerT=null;
function showBanner(diff,idx,min){
  const b=$('#banner'), s=$('#bannerSign');
  s.className='sign'+(diff==='hard'?' redsign':''); s.innerHTML=`<b>${idx+1}단계</b><small>${min}번 만에 나가 봐요</small>`;
  b.classList.remove('on'); void b.offsetWidth; b.classList.add('on');
  clearTimeout(bannerT); bannerT=setTimeout(hideBanner,1600);
}
function hideBanner(){ clearTimeout(bannerT); $('#banner').classList.remove('on'); }

/* ---------- 첫 단계 손가락 시범 ---------- */
let tutEl=null;
function maybeTutorial(){
  if(!G||G.won||G.moves>0||D||store.get('rh_tut',false)||!$('#s-game').classList.contains('on')) return;
  let pickI=-1, dir=0;
  for(let i=1;i<G.cars.length;i++){ const rg=range(i); if(rg.hi>0){ pickI=i; dir=1; break; } if(rg.lo<0){ pickI=i; dir=-1; break; } }
  if(pickI<0) return;
  const c=G.cars[pickI], cs=cellSize(), ky=KY(), x=(c.c+(c.h?c.len:1)/2)*cs, y=(c.r+(c.h?1:c.len)/2)*cs*ky;
  tutEl=document.createElement('div'); tutEl.className='hand';
  tutEl.innerHTML=`<svg viewBox="0 0 56 60"><path d="M15.500 8.500a4.800 4.800 0 0 1 9.500 0V25c3-1.800 6-.8 6.800 1.300 2.500-1.200 5.200-.3 6 1.700 2.600-.8 5 .6 5.300 3.200l.9 9.300c.4 5-1.500 9-4.500 11.300V59H20.500v-6.500c-2-1-3.800-2.500-5-4.600L8.800 36.700c-1.200-2.100-.5-4.600 1.400-5.600 1.800-.9 3.700-.2 4.700 1.300l.6.9z" fill="#f6c9a0" stroke="#7a4a2a" stroke-width="2.4" stroke-linejoin="round"/></svg>`;
  tutEl.style.left=(x-18)+'px'; tutEl.style.top=(y-6)+'px'; $('#board').appendChild(tutEl);
  const dx=c.h?dir*cs:0, dy=c.h?0:dir*cs*ky;
  tutEl.animate([{transform:'translate(0,0)'},{transform:'translate(0,0) scale(.88)',offset:.2},{transform:`translate(${dx}px,${dy}px) scale(.88)`,offset:.75},{transform:`translate(${dx}px,${dy}px)`}],{duration:1500,iterations:Infinity,easing:'ease-in-out'});
  setTip(`<b>${carObj(c,pickI)}</b> 끌어 봐요!`,'wave');
}
function killTutorial(){ if(tutEl){ tutEl.remove(); tutEl=null; store.set('rh_tut',true); } }

/* ---------- 성공: 주차권에 별 붙이기 ---------- */
function showTicket({st,sec,prev,quizDue,last}){
  $('#wStars').innerHTML=[0,1,2].map(k=>`<span class="tstar"><img src="img/star_off.webp" alt="">${k<st?`<img class="on" src="img/star_on.webp" alt="" style="animation-delay:${.25+k*.3}s">`:''}</span>`).join('');
  $('#wStars').setAttribute('aria-label',`별 ${st}개`);
  for(let k=0;k<st;k++) setTimeout(sStamp,(250+k*300)+180);
  $('#wRows').innerHTML=`<div><dt>걸린 시간</dt><dd>${fmt(sec)}</dd></div><div><dt>밀기</dt><dd>${G.moves}번</dd></div><div><dt>목표</dt><dd>${G.min}번</dd></div>`;
  $('#wText').textContent = S.mode==='class'&&prev ? '선생님께는 처음 기록이 보여요.' : G.moves<=G.min ? '가장 적게 밀었어요!' : '';
  const two=`<div class="two"><button class="btn sm" onclick="closeWin();startLevel(G.diff,G.idx)">다시 하기</button><button class="btn sm" onclick="closeWin();backToLevels()">지도로</button></div>`;
  $('#wRow').innerHTML = (quizDue ? `<button class="btn yellow" onclick="closeWin();openQuiz()">수학 쏙! 퀴즈</button>` : last ? '' : `<button class="btn yellow" onclick="closeWin();nextLevel()">다음 단계</button>`)+two;
  $('#winBox').classList.add('on');
}

/* ---------- 효과음 더하기 ---------- */
function tone(c,hz,t,dur,type='sine',vol=0.12){ const o=c.createOscillator(), g=c.createGain(); o.type=type; o.frequency.setValueAtTime(hz,t);
  g.gain.setValueAtTime(0.0001,t); g.gain.linearRampToValueAtTime(vol,t+0.015); g.gain.exponentialRampToValueAtTime(0.001,t+dur); o.connect(g).connect(c.destination); o.start(t); o.stop(t+dur+0.02); return o; }
function sWood(){ const c=ac(); if(!c) return; const t=c.currentTime; const o=tone(c,520,t,0.07,'triangle',0.16); o.frequency.exponentialRampToValueAtTime(260,t+0.06); tone(c,1250,t,0.03,'sine',0.05); }   // 나무 버튼 '톡'
function sWhistle(){ const c=ac(); if(!c) return; const t=c.currentTime;
  [[0,0.12],[0.16,0.3]].forEach(([d,len])=>{ const o=tone(c,2300,t+d,len,'sine',0.07); const l=c.createOscillator(), lg=c.createGain(); l.frequency.value=28; lg.gain.value=90; l.connect(lg).connect(o.frequency); l.start(t+d); l.stop(t+d+len); }); }
function sStamp(){ const c=ac(); if(!c) return; const t=c.currentTime; const o=tone(c,220,t,0.16,'triangle',0.22); o.frequency.exponentialRampToValueAtTime(90,t+0.14); tone(c,1320,t,0.08,'square',0.03); }
function sGate(){ const c=ac(); if(!c) return; const t=c.currentTime; const o=tone(c,180,t,0.45,'square',0.035); o.frequency.linearRampToValueAtTime(320,t+0.4); tone(c,880,t+0.42,0.1,'triangle',0.06); }
document.addEventListener('click',e=>{ if(e.target.closest('.btn,.back,.node,.oxb')) sWood(); },true);

/* ---------- 배경 음악 (직접 합성, 기본은 꺼짐) ---------- */
const MUS={on:store.get('rh_music',false), timer:null, step:0, next:0};
const MEL=[72,null,76,79,81,79,76,null,74,null,76,74,72,null,67,null,72,null,76,79,81,84,81,79,76,74,72,74,76,null,null,null];
const BAS=[48,55,48,55,50,57,43,50,48,55,48,55,45,52,43,50];
const mhz=m=>440*Math.pow(2,(m-69)/12);
function musicTick(){ const c=SND.ctx; if(!c) return;
  while(MUS.next < c.currentTime+0.25){ const s=MUS.step, t=MUS.next;
    if(MEL[s]) tone(c,mhz(MEL[s]),t,0.22,'triangle',0.035);
    if(s%2===0) tone(c,mhz(BAS[s/2]),t,0.3,'sine',0.05);
    if(s%4===2) tone(c,mhz(MEL[s]?MEL[s]+12:84),t,0.05,'square',0.006);
    MUS.next+=0.25; MUS.step=(s+1)%MEL.length; } }
function musicStart(){ const c=actx(); if(!c||MUS.timer) return; MUS.next=c.currentTime+0.12; MUS.step=0; MUS.timer=setInterval(musicTick,60); }
function musicStop(){ clearInterval(MUS.timer); MUS.timer=null; }
function toggleMusic(){ MUS.on=!MUS.on; store.set('rh_music',MUS.on); MUS.on?musicStart():musicStop(); renderToggles(); }
document.addEventListener('pointerdown',()=>{ if(MUS.on) musicStart(); },{once:true});

/* ---------- 시작 ---------- */
function preload(){ const l=['idle','think','wave','yay','oops'].map(cone); ['top','tilt'].forEach(v=>{ l.push(`img/car_red_h2_${v}.webp`,`img/board_${v}.webp`); for(let i=0;i<PAINT.length;i++) for(const h of 'hv') for(const n of [2,3]) l.push(`img/car_${i}_${h}${n}_${v}.webp`); });
  ['plain','yellow','green','red'].forEach(c=>l.push(`img/btn_${c}_down.webp`)); preload.keep=l.map(s=>{ const i=new Image(); i.src=s; return i; }); }
window.addEventListener('load',()=>setTimeout(preload,300));
window.addEventListener('resize',()=>{ if($('#s-levels').classList.contains('on')) renderLevels(); });
renderToggles(); applyView();
