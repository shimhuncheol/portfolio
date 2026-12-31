"use strict";
// 결과 화면, 문제 넣기, 화면 전환
/* ===================== 게임 끝 ===================== */
function endGame(winner){
  if(!game) return;
  const won=!!winner&&!winner.ai; stopMusic(); sfx(won?'win':'lose');
  const t=$('#endTitle');
  t.textContent=!winner?'무승부!':won?`${winner.label} 승리!`:'졌지만 잘했어!';
  t.className='fx-pop '+(won?'win-in':'lose-in'); $('#endModal .box').classList.toggle('lost',!won);
  const left=won?winner.hp*5:0; if(winner) winner.score+=winner.hp*5;
  const star=won?winner:game.players[0];
  END={key:star.key,won,t:0};
  const rate=star.asked?star.correct/star.asked:0, medals=(won?1:0)+(rate>=.5?1:0)+(rate>=.8?1:0);
  $('#endMedals').innerHTML=[0,1,2].map(i=>`<img src="assets/ui/medal-${i<medals?'on':'off'}.webp" alt="" class="${i<medals?'on':''}" style="animation-delay:${.35+i*.3}s">`).join('');
  $('#endMedals').setAttribute('aria-label',`메달 3개 중 ${medals}개`);
  for(let i=0;i<medals;i++) setTimeout(()=>sfx('medal'),500+i*300);
  const mine=game.players.filter(p=>!p.ai), key=S.mode==='ai'?S.diff:'pvp', top=Math.max(...mine.map(p=>p.score)), old=bestOf(key);
  $('#endScores').innerHTML=mine.map(p=>`<div class="final"><span class="tag" style="--c:${p.color}">${p.label}</span><span class="num fx-num" data-to="${p.score}"></span><small>${p.asked}문제 중 ${p.correct}문제 정답${p===winner&&left?`, 남은 체력 보너스 +${left}`:''}</small></div>`).join('');
  document.querySelectorAll('#endScores [data-to]').forEach(countUp);
  const bb=$('#endBest'), fresh=top>old&&top>0; if(fresh) saveBest(key,top);
  bb.className=fresh?'record fx-pop':''; bb.textContent=fresh?'최고 기록!':`최고 기록 ${comma(old)}`; if(fresh) setTimeout(()=>{ if(END) sfx('reward'); },1000);
  const humans=game.players.filter(p=>!p.ai);
  const wb=$('#endWrongs'); wb.innerHTML='';
  const all=humans.flatMap(p=>p.wrongs.map(w=>({...w,who:p})));
  const h=document.createElement('h3'); h.className='t-menu'; h.textContent=all.length?'다시 볼 문제':'틀린 문제가 하나도 없어요!'; wb.appendChild(h);
  for(const w of all){
    const d=document.createElement('div'); d.className='wr';
    d.innerHTML=`<small></small><b></b><span class="a"></span><br><small class="e"></small>`;
    d.children[0].textContent=`${humans.length>1?w.who.label+' · ':''}${w.subject} · 고른 답 ${w.mine}`;
    d.children[1].textContent=w.q; d.children[2].textContent='정답: '+w.a; d.querySelector('.e').textContent=w.exp||'';
    wb.appendChild(d);
  }
  $('#endModal').hidden=false; if(won) confetti($('#endModal .box')); setTimeout(()=>$('#endAgain').focus(),50);
}
let END=null;
const BEST_KEY='quizfortress_best_v1';
function bestAll(){ try{ return JSON.parse(localStorage.getItem(BEST_KEY)||'{}')||{}; }catch(e){ return {}; } }
const bestOf=k=>+bestAll()[k]||0;
function saveBest(k,v){ try{ localStorage.setItem(BEST_KEY,JSON.stringify({...bestAll(),[k]:v})); }catch(e){} }
// 점수가 0에서 차오름
function countUp(el){ const to=+el.dataset.to; if(calm()){ setNum(el,comma(to)); return; } const t0=performance.now(); (function go(){ const k=Math.min(1,(performance.now()-t0)/1100); setNum(el,comma(to*(1-Math.pow(1-k,3)))); if(k<1&&el.isConnected) requestAnimationFrame(go); })(); }
function goHome(){ game=null; END=null; endTalk(); $('#quizModal').hidden=true; $('#endModal').hidden=true; $('#menuModal').hidden=true; $('#game').hidden=true; $('#setup').hidden=false; showTitle(); playMusic('lobby'); window.scrollTo({top:0}); }
$('#endAgain').onclick=()=>shutter(()=>{ END=null; startGame(); });
$('#endHome').onclick=()=>shutter(goHome);
$('#menuBtn').onclick=()=>{ $('#menuModal').hidden=false; $('#menuBack').focus(); };
$('#menuBack').onclick=()=>{ $('#menuModal').hidden=true; last=performance.now(); };
$('#menuHome').onclick=()=>shutter(goHome);

/* ===================== 문제 편집 ===================== */
function renderCounts(){
  const box=$('#edCounts'); box.innerHTML='';
  if(!custom.length){ box.innerHTML='<span class="fmt">아직 없어요. 위에 붙여넣고 ‘문제 추가하기’를 눌러 주세요.</span>'; return; }
  const map={}; for(const c of custom){ const k=`${c.subject} · ${c.grade==='all'?'전체':GRADE_LABEL[c.grade]}`; map[k]=(map[k]||0)+1; }
  for(const [k,v] of Object.entries(map)){ const s=document.createElement('span'); s.className='pill'; s.textContent=`${k} ${v}개`; box.appendChild(s); }
}
$('#openEditor').onclick=()=>{ $('#editorModal').hidden=false; $('#edMsg').textContent=''; renderCounts(); $('#edText').focus(); };
$('#edClose').onclick=()=>{ $('#editorModal').hidden=true; refreshTitle(); };
$('#edSample').onclick=()=>{
  $('#edText').value=['과학\t3~4\t자석에 붙는 것은?\t철못\t유리컵\t고무공\t나무젓가락\t철로 만든 물체는 자석에 붙어요.',
    '사회\t5~6\t한글날은 몇 월 며칠일까요?\t10월 9일\t3월 1일\t8월 15일\t10월 3일\t한글날은 10월 9일이에요.',
    '국어\t1~2\t‘크다’의 반대말은?\t작다\t넓다\t길다\t\t크다 ↔ 작다'].join('\n');
};
$('#edAdd').onclick=()=>{
  const lines=$('#edText').value.split(/\r?\n/).map(l=>l.trim()).filter(Boolean);
  let added=0; const bad=[];
  lines.forEach((l,i)=>{
    const f=(l.includes('\t')?l.split('\t'):l.split('|')).map(s=>s.trim());
    const grade=parseGrade(f[1]);
    const wr=[f[4],f[5],f[6]].filter(Boolean);
    if(f.length<6||!f[0]||!grade||!f[2]||!f[3]||wr.length<2){ bad.push(i+1); return; }
    custom.push({subject:f[0],grade,q:f[2],answer:f[3],wrongs:wr,exp:f[7]||''}); added++;
  });
  saveCustom(); renderCounts(); refreshTitle();
  const m=$('#edMsg');
  if(added&&!bad.length){ m.className='ok'; m.textContent=`${added}문제를 넣었어요.`; $('#edText').value=''; }
  else if(added){ m.className='no'; m.textContent=`${added}문제를 넣었어요. ${bad.join(', ')}번째 줄은 칸이 모자라서 건너뛰었어요.`; }
  else { m.className='no'; m.textContent=lines.length?'칸 순서를 확인해 주세요. 과목, 학년, 문제, 정답, 오답 2개 이상이 필요해요.':'붙여넣은 문제가 없어요.'; }
};
let clearArmed=false;
$('#edClear').onclick=()=>{
  if(!custom.length) return;
  if(!clearArmed){ clearArmed=true; $('#edClear').textContent='정말 지울까요? 한 번 더 누르세요'; setTimeout(()=>{ clearArmed=false; $('#edClear').textContent='내 문제 모두 지우기'; },3000); return; }
  custom=[]; saveCustom(); clearArmed=false; $('#edClear').textContent='내 문제 모두 지우기'; renderCounts(); refreshTitle();
  $('#edMsg').className='ok'; $('#edMsg').textContent='모두 지웠어요.';
};

/* ===================== 화면 전환: 나무 덧문 ===================== */
let shutBusy=false;
function shutter(fn){
  const el=$('#shutter');
  if(shutBusy) return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||!el){ fn(); return; }
  shutBusy=true; el.hidden=false; el.classList.remove('open'); void el.offsetWidth; el.classList.add('close');
  setTimeout(()=>{ fn(); el.classList.remove('close'); el.classList.add('open'); setTimeout(()=>{ el.hidden=true; el.classList.remove('open'); shutBusy=false; },420); },430);
}
