"use strict";
// 시작 장면: 장난감 요새 앞 무대에서 탱크들과 이야기하며 고르기
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const OPT_KEY='quizfortress_opt_v1';
function saveOpt(){ try{ localStorage.setItem(OPT_KEY,JSON.stringify(S)); }catch(e){} }
(function loadOpt(){
  try{
    const o=JSON.parse(localStorage.getItem(OPT_KEY)||'null'); if(!o) return;
    const ok={mode:['ai','pvp'],diff:['easy','normal'],grade:['low','mid','high'],subject:['all',...SUBJECTS],tank1:Object.keys(TANKS),tank2:Object.keys(TANKS)};
    for(const k in ok) if(ok[k].includes(o[k])) S[k]=o[k];
    for(const k of ['customOnly','sound','music','tut','played']) if(typeof o[k]==='boolean') S[k]=o[k];
  }catch(e){}
})();

/* ---------- 대화: 한 글자씩 나오고, 다 나오면 다음 표시 ---------- */
let typing=null;
function typeInto(el,text,done){
  if(typing) clearInterval(typing.id);
  el.innerHTML='<span class="sr"></span><span aria-hidden="true"></span>'; el.children[0].textContent=text; const out=el.children[1];
  const fin=()=>{ if(!typing) return; clearInterval(typing.id); typing=null; out.textContent=text; if(done) done(); };
  if(calm()){ typing={id:0}; fin(); return fin; }
  let i=0; typing={id:setInterval(()=>{ i++; out.textContent=text.slice(0,i); if(i%2&&text[i-1]!==' ') sfx('talk'); if(i>=text.length) fin(); },34)};
  return fin;
}
let talking=null;
function talk(who,lines,done){
  const box=$('#talk'), tx=$('#talkText'); let i=0, finish=null;
  $('#talkName').textContent=TANKS[who].name; box.hidden=false;
  const show=()=>{ box.classList.remove('ready'); finish=typeInto(tx,lines[i],()=>box.classList.add('ready')); };
  talking={next(){ if(typing){ finish(); return; } if(++i<lines.length){ sfx('wood'); show(); } else { endTalk(); if(done) done(); } }};
  show();
}
function endTalk(){ talking=null; $('#talk').hidden=true; }
$('#talk').onclick=()=>{ if(talking) talking.next(); };
document.addEventListener('keydown',e=>{ if(talking&&(e.key==='Enter'||e.key===' ')&&$('#menuModal').hidden){ e.preventDefault(); e.stopImmediatePropagation(); if(!e.repeat) talking.next(); } },true);

/* ---------- 무대 ---------- */
const LX={turtle:-3.9,cloud:0,rabbit:3.9}, LF={turtle:1,cloud:1,rabbit:-1}, LK=Object.keys(LX);
const view={x:0,y:1.4,d:22,to:{x:0,hw:6.4,hh:3,shift:0}}, TAN=Math.tan(15*Math.PI/180);
let speaker=null, lobbyT=0; const hops={turtle:0,cloud:0,rabbit:0};
function hop(k){ hops[k]=1; }
// 캐릭터 한 명: 숨쉬기, 말할 때 들썩임, 뛰어오르기, 포신 까딱이기. u=한 칸의 화면 크기
function stageTank(c,k,x,gy,u,face,dt,size=3.3){
  const i=LK.indexOf(k), t=lobbyT, sp=speaker===k&&typing?1:0, q=hops[k]=Math.max(0,hops[k]-dt*1.9), up=Math.sin(q*Math.PI), still=calm();
  const sq=still?0:Math.sin(t*(sp?15:2.2)+i*1.3)*(sp?.03:.014)+(q>.85?-.1:up*.05), lift=(up*1.05+(k==='cloud'?.2+.09*Math.sin(still?0:t*1.7):0))*u;
  c.save(); c.globalAlpha=.32*(1-up*.5); c.fillStyle='#2c2412'; c.beginPath(); c.ellipse(x,gy,size*u*.43*(1-up*.25),size*u*.07,0,0,7); c.fill(); c.restore();
  const a=(k==='cloud'?34:30)+(still?0:5*Math.sin(t*.8+i*2))+up*14;
  drawTank(c,k,x,gy-lift,face,face>0?a:180-a,size*u/SPR[k].w,{sq});
}
function backdrop(c,w,h,gy,u,px){
  const im=ART['bg-title']; c.fillStyle='#8fcff5'; c.fillRect(0,0,w,h); if(!im) return;
  const r=im.width/im.height, bw=Math.max(25*u,w*1.04,(h-gy)/.31*r), bh=bw/r, foot=w<h?.69:.75; // 그림 속 모래밭이 캐릭터 발밑에 오게
  const side=Math.min(4.5*u,w*.28); // 성이 로고에 가리지 않게 왼쪽으로
  c.drawImage(im,clamp(w/2-bw/2-side-px*u*.6,w-bw,0),clamp(gy-bh*foot,h-bh,0),bw,bh);
}
function drawLobby(dt){
  const box=$('#setup'), w=box.clientWidth, h=box.clientHeight; if(!w||!h) return;
  const a=w/h, k=calm()?1:1-Math.exp(-dt*5), v=view.to, hw=a<.85?v.nw||v.hw:v.hw;
  const d=Math.max(v.hh/TAN,hw/(TAN*a)), ty=1.35-v.shift*2*d*TAN;
  view.x+=(v.x-view.x)*k; view.d+=(d-view.d)*k; view.y+=(ty-view.y)*k; lobbyT+=dt;
  const c0=$('#lobbyCv'), pr=Math.min(1.75,window.devicePixelRatio||1)*quality, cw=Math.round(w*pr), ch=Math.round(h*pr); if(c0.width!==cw||c0.height!==ch){ c0.width=cw; c0.height=ch; }
  const c=c0.getContext('2d'), u=h/(2*view.d*TAN), gy=h/2+view.y*u; c.setTransform(pr,0,0,pr,0,0);
  backdrop(c,w,h,gy,u,view.x);
  for(const q of ['turtle','rabbit','cloud']) stageTank(c,q,w/2+(LX[q]-view.x)*u,gy+(q==='cloud'?.3*u:0),u,LF[q],dt);
}
// 결과 화면의 주인공
function drawPortrait(dt){
  const e=$('#endCv'), w=e.width, h=e.height, c=e.getContext('2d'), k=END.key, u=h/4.7, gy=h*.84; END.t+=dt; lobbyT+=dt; speaker=null;
  if(END.won&&hops[k]<=0&&!calm()) hop(k);
  backdrop(c,w,h,gy,u,0);
  if(END.won) art(c,'halo',w/2,gy-1.4*u,5.6*u,calm()?0:END.t*.5);
  stageTank(c,k,w/2,gy,u,1,dt,2.9);
  if(!END.won) art(c,'rain',w/2-2.6*u,gy-2.6*u+4*Math.sin(END.t*2),1.7*u);
}

/* ---------- 이야기로 고르기 ---------- */
let step=-1;
const customHere=()=>customFor(null).length;
const STEPS=[
  {who:'turtle',say:'어서 와, 대장! 오늘은 누구랑 겨룰까?',opts:()=>[['컴퓨터, 쉽게',()=>{S.mode='ai';S.diff='easy';},S.mode==='ai'&&S.diff==='easy'],['컴퓨터, 제대로',()=>{S.mode='ai';S.diff='normal';},S.mode==='ai'&&S.diff==='normal'],['친구랑 둘이서',()=>{S.mode='pvp';},S.mode==='pvp']]},
  {who:'cloud',say:'몇 학년 문제를 띄워 줄까?',opts:()=>Object.entries(GRADE_LABEL).map(([k,n])=>[n,()=>{S.grade=k;},S.grade===k])},
  {who:'rabbit',say:'좋아! 포탄에 어떤 과목을 실을까?',opts:()=>[['전과목 섞기',()=>{S.subject='all';S.customOnly=false;},S.subject==='all'&&!S.customOnly],...SUBJECTS.map(n=>[n,()=>{S.subject=n;S.customOnly=false;},S.subject===n&&!S.customOnly]),...(custom.length?[['선생님 문제',()=>{S.subject='all';S.customOnly=true;},S.customOnly,!customHere()]]:[])]},
  {pick:'tank1'},{pick:'tank2'}
];
const SELF={turtle:'나는 아주 튼튼해. 대신 걸음이 느려.',rabbit:'나는 멀리 쏘고 빨리 달려! 맞으면 좀 아파.',cloud:'바람쯤은 끄떡없어. 대신 포탄이 살살 터져.'};
function look(v){ view.to=Object.assign({hw:6.4,hh:3,shift:0,x:0},v); }
function showTitle(){
  step=-1; speaker=null; if(typing){ clearInterval(typing.id); typing=null; }
  $('#setup').dataset.scene='title'; $('#brief').hidden=true; $('#titleMenu').hidden=false; $('#backBtn').hidden=true;
  look({nw:6.15,hh:4.5,shift:-.015}); refreshTitle();
}
function refreshTitle(){
  if(S.customOnly&&!customHere()) S.customOnly=false;
  const q=$('#quickBtn'); q.hidden=!S.played;
  const n=S.customOnly?'선생님 문제':S.subject==='all'?'전과목':S.subject;
  $('#quickInfo').textContent=`${S.mode==='ai'?'컴퓨터와':'둘이서'}, ${GRADE_LABEL[S.grade]} ${n}`;
}
function goStep(i){
  if(i<0){ showTitle(); return; }
  if(i>=STEPS.length){ launchGame(); return; }
  step=i; const s=STEPS[i]; $('#titleMenu').hidden=true; $('#brief').hidden=false; $('#backBtn').hidden=false;
  $('#setup').dataset.scene=s.pick?'pick':'talk'; const box=$('#briefOpts'); box.innerHTML=''; box.hidden=true; $('#pickBox').hidden=!s.pick;
  if(s.pick){ showPick(); return; }
  speaker=s.who; hop(s.who); look({x:LX[s.who]*.62,hw:5.4,nw:3.3,hh:3.2,shift:.14});
  $('#briefName').textContent=TANKS[s.who].name;
  s.opts().forEach(([label,set,on,off],j)=>{ const b=document.createElement('button'); b.className='btn'; b.textContent=label; b.setAttribute('aria-pressed',String(!!on)); b.style.setProperty('--r',[-.8,.6,-.4,.9][j%4]+'deg'); b.disabled=!!off; if(on) b.classList.add('last');
    b.onclick=()=>{ set(); saveOpt(); sfx('wood'); goStep(step+1); }; box.appendChild(b); });
  typeInto($('#briefText'),s.say,()=>{ box.hidden=false; const f=box.querySelector('.last')||box.querySelector('button'); if(f) f.focus({preventScroll:true}); });
}
function showPick(){
  const slot=STEPS[step].pick, k=S[slot], t=TANKS[k], two=slot==='tank2';
  speaker=k; hop(k); look({x:LX[k],hw:3.8,nw:2.3,hh:3,shift:.17});
  $('#briefName').textContent=t.name; $('#pickWho').textContent=!two?(S.mode==='ai'?'내가 탈 탱크':'1P가 탈 탱크'):(S.mode==='ai'?'컴퓨터가 탈 탱크':'2P가 탈 탱크');
  $('#pickWho').style.setProperty('--c',two?'var(--p2)':'var(--p1)');
  $('#pickStats').innerHTML=Object.entries(t.stats).map(([n,v])=>`<span>${n}</span><span class="pips" role="img" aria-label="5점 중 ${v}점">${[1,2,3,4,5].map(i=>`<i class="${i<=v?'on':''}"></i>`).join('')}</span>`).join('')+`<span>포신 각도</span><span>${t.minA}도에서 ${t.maxA}도</span>`;
  $('#pickOk').textContent=two?'출격!':'이 탱크로!';
  typeInto($('#briefText'),SELF[k]);
}
function turnPick(d){ const s=STEPS[step].pick, i=LK.indexOf(S[s]); S[s]=LK[(i+d+LK.length)%LK.length]; sfx('tick'); showPick(); }
function launchGame(){ saveOpt(); sfx('item'); shutter(startGame); }
$('#pickPrev').onclick=()=>turnPick(-1); $('#pickNext').onclick=()=>turnPick(1);
$('#pickOk').onclick=()=>{ sfx('wood'); saveOpt(); goStep(step+1); };
$('#playBtn').onclick=()=>{ sfx('wood'); goStep(0); };
$('#quickBtn').onclick=launchGame;
$('#backBtn').onclick=()=>{ sfx('wood'); goStep(step-1); };
$('#lobbyCv').addEventListener('click',e=>{
  if(typing&&step>=0&&!STEPS[step].pick){ const s=STEPS[step]; clearInterval(typing.id); typing=null; $('#briefText').lastChild.textContent=s.say; $('#briefOpts').hidden=false; return; }
  const r=e.target.getBoundingClientRect(), u=r.height/(2*view.d*TAN), x=view.x+(e.clientX-r.left-r.width/2)/u, k=LK.find(q=>Math.abs(LX[q]-x)<1.4); if(!k) return;
  if(step>=0&&STEPS[step].pick){ if(S[STEPS[step].pick]!==k){ S[STEPS[step].pick]=k; showPick(); } } else { hop(k); sfx('tick'); }
});
document.addEventListener('keydown',e=>{ if($('#setup').hidden||!$('#editorModal').hidden||step<0) return; if(e.key==='Escape') goStep(step-1); else if(STEPS[step].pick&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){ e.preventDefault(); turnPick(e.key==='ArrowLeft'?-1:1); } });
function boot(){ paintSound(); showTitle(); playMusic('lobby'); }
