"use strict";
// 전투: 지형, 차례, 발사, 컴퓨터, 화면 표시
/* ===================== 게임 상태 ===================== */
const W=1200,H=640,G=430,WIND_ACC=95,MAXV=860,TANK_R=20,DT=1/120,VOID=H+80;
const cv=$('#cv'), ctx=cv.getContext('2d');
let dpr=1, quality=1, terrainDirty=true;
// 화면에 보이는 크기에 맞춰 선명하게
function sizeCanvas(){ const d=clamp((cv.clientWidth||W)*(window.devicePixelRatio||1)/W,.6,2)*quality; if(Math.abs(d-dpr)<.02&&cv.width>400) return; dpr=d; cv.width=Math.round(W*dpr); cv.height=Math.round(H*dpr); terrainDirty=true; }
window.addEventListener('resize',()=>{ if(game) sizeCanvas(); });
const ground=new Float32Array(W+1);
const gAt=x=>{const i=Math.round(x); return (i<0||i>W)?VOID+100:ground[i];};
// 그림은 assets/scenes, assets/ground. line: 땅 표면 띠 그림에서 표면이 오는 높이
const THEMES={field:{sky:'#a8d9f5',line:.29},desert:{sky:'#a9e0ea',line:.18},snow:{sky:'#cfe3f6',line:.11}};
const TAG={turtle:118,rabbit:118,cloud:138}; // 이름표가 뜨는 높이
let game=null, clouds=[], curThemeKey='field';
function genTerrain(){
  const p=[rand(0,6),rand(0,6),rand(0,6)], base=H*0.64;
  for(let x=0;x<=W;x++){
    let y=base+55*Math.sin(x/190+p[0])+30*Math.sin(x/83+p[1])+12*Math.sin(x/37+p[2]);
    y-=95*Math.exp(-Math.pow((x-W/2)/170,2));
    ground[x]=clamp(y,190,H-60);
  }
}
function flatten(cx,half){
  let s=0,n=0; for(let x=cx-half;x<=cx+half;x++){ if(x>=0&&x<=W){s+=ground[x];n++;} }
  const avg=s/n; for(let x=cx-half-12;x<=cx+half+12;x++){ if(x<0||x>W)continue; const d=Math.abs(x-cx); const t=d<=half?1:1-(d-half)/12; ground[x]=ground[x]*(1-t)+avg*t; }
}
function carve(cx,cy,r){
  for(let x=Math.floor(cx-r);x<=Math.ceil(cx+r);x++){
    if(x<0||x>W) continue; const dx=x-cx; const h=Math.sqrt(Math.max(0,r*r-dx*dx));
    if(cy-h<ground[x]) ground[x]=Math.min(VOID,Math.max(ground[x],cy+h));
  }
  terrainDirty=true;
}
function makePlayer(i,key,ai){
  const t=TANKS[key];
  return {i,key,t,ai,label:i===0?'1P':(ai?'컴퓨터':'2P'),color:i===0?'#0d7f72':'#c9462f',
    x:0,y:0,vy:0,hp:t.hp,maxHp:t.hp,face:i===0?1:-1,tilt:0,rel:Math.round((t.minA+t.maxA)/2),angle:0,power:0,fuel:t.fuel,
    lastPower:null,lastRel:null,buff:null,fresh:[],
    inv:[],shield:false,streak:0,score:0,shown:0,correct:0,asked:0,wrongs:[],dead:false,fell:false};
}
const TURN_LIMIT=30, CHARGE_RATE=0.5;
// 몸체 기준 각도(rel) → 화면 기준 각도. 탱크가 비탈에 서면 몸체가 기울고 각도도 같이 기울어요(원작과 같음).
const worldAngle=(p,rel=p.rel,face=p.face,tilt=p.tilt)=>face>0?tilt+rel:180-rel+tilt;
function tiltAt(x){
  const a=gAt(x-10), b=gAt(x+10);
  if(a>=VOID-5||b>=VOID-5) return 0;
  return clamp(Math.atan2(a-b,20)*180/Math.PI,-35,35);
}
function startGame(){
  usedKeys=new Set();
  const themeKey=pick(Object.keys(THEMES)), th=THEMES[themeKey]; curThemeKey=themeKey;
  genTerrain();
  const players=[makePlayer(0,S.tank1,false),makePlayer(1,S.tank2,S.mode==='ai')];
  players[0].x=randi(110,240); players[1].x=randi(W-240,W-110);
  for(const p of players){ flatten(p.x,22); p.y=gAt(p.x); p.tilt=tiltAt(p.x); p.angle=worldAngle(p); }
  clouds=[0,1,2].map(i=>({x:rand(0,W),y:rand(120,230),s:rand(.6,1),k:i%2?'cloud1':'cloud2'}));
  game={players,cur:0,wind:0,theme:th,phase:'intro',proj:[],particles:[],popups:[],shake:0,
    turn:{aim:false,shot:null},banner:null,rewardFx:[],shotsLeft:0,shotQueueT:0,settleT:0,moveDir:0,angDir:0,charging:false,ai:null,turnNo:0,timer:0,turnTime:TURN_LIMIT};
  newWind();
  terrainDirty=true;
  $('#setup').hidden=true; $('#game').hidden=false; $('#endModal').hidden=true; S.played=true; saveOpt(); playMusic('battle');
  renderHUD(); renderControls(); fitHud(); sizeCanvas();
  game.banner={title:'대결 시작!',sub:'',kind:'start',life:1.3,max:1.3};
  setTimeout(()=>{ if(game&&game.phase==='intro') startTurn(); },1350);
  window.scrollTo({top:0});
}
// 점수: 정답 100, 연속 정답 보너스, 명중한 만큼 5배
function addScore(p,n,x,y){ if(n<=0) return; p.score+=n; if(x!=null) popup(x,y,'+'+comma(n),'#ffd23f',38,'score'); }
const comboBonus=s=>s>1?Math.min(s-1,5)*50:0;
const curP=()=>game.players[game.cur];
const foe=p=>game.players.find(q=>q!==p);
function newWind(){ const r=Math.random(); game.wind=Math.round((Math.random()<.5?-1:1)*(r<.15?0:rand(.1,1))*10)/10; }

/* ===================== 턴 흐름 ===================== */
function startTurn(){
  const p=curP();
  p.fuel=p.t.fuel; game.turn={aim:false,shot:null}; game.charging=false; game.moveDir=0; game.angDir=0; p.power=0; game.turnTime=TURN_LIMIT;
  game.phase='quiz'; renderHUD(); renderControls();
  const q=nextQuestion(); p.asked++;
  if(p.ai) aiQuiz(p,q); else showQuiz(p,q);
}
function grantReward(p){
  const got=[];
  if(p.inv.length<MAX_INV){ const k=pick(REWARD_POOL); p.inv.push(k); got.push(k); }
  if(p.streak>0 && p.streak%3===0){ if(p.inv.length>=MAX_INV) p.inv.shift(); p.inv.push('special'); got.push('special'); }
  return got;
}
function showQuiz(p,q){
  const n=4;
  const choices=shuffle([q.answer,...shuffle(q.wrongs.slice()).slice(0,n-1)]);
  $('#qHead').innerHTML=`<span class="tag" style="--c:${p.color}">${p.label}</span><b>${q.subject} 문제</b>`;
  setQuestion($('#qText'),q.q); const rare=rareHangul(q.q+choices.join('')); $('#qText').classList.toggle('alt',rare);
  const box=$('#qChoices'); box.className='choices'; const cc='choice t-answer'+(rare?' alt':''); box.innerHTML=''; duck(true); $('#qResult').innerHTML='';
  choices.forEach((ch,i)=>{
    const b=document.createElement('button'); b.className=cc; b.innerHTML=`<span class="n">${i+1}</span><span></span>`; b.lastChild.textContent=ch;
    b.onclick=()=>answer(i); box.appendChild(b);
  });
  let done=false;
  function answer(i){
    if(done) return; done=true;
    const btns=[...box.children]; btns.forEach(b=>b.disabled=true);
    const ok=choices[i]===q.answer;
    btns.forEach((b,j)=>{ if(choices[j]===q.answer){ b.classList.add('right'); b.firstChild.innerHTML='<img src="assets/ui/check.webp" alt="정답">'; } });
    box.classList.add('done'); box.classList.toggle('solo',ok); const res=$('#qResult');
    if(ok){
      p.correct++; p.streak++; p.buff='good'; sfx('ok'); const plus=comboBonus(p.streak); addScore(p,100+plus);
      const got=grantReward(p); p.fresh=got.slice();
      res.innerHTML=`<div class="verdict ok fx-pop">딩동댕!</div>
        <div class="gains"><span class="num gain fx-num">+100</span>${plus?`<span class="combo-in fx-pop">${p.streak} 콤보!<span class="num bonus">+${plus}</span></span>`:''}</div>
        <p class="effect good"><b>위력 130%</b> 이번 포탄은 황금탄!</p>
        ${got.length?`<div class="rewards">${got.map(rcard).join('')}</div>`:'<p class="note">보상 가방이 꽉 찼어요. 먼저 하나 써 보세요.</p>'}`;
      if(got.length){ confetti($('#quizModal .box')); setTimeout(()=>sfx('reward'),250); }
    } else {
      btns[i].classList.add('wrong'); btns[i].firstChild.innerHTML='<img src="assets/ui/cross.webp" alt="고른 답">'; p.streak=0; p.buff='bad'; p.fresh=[]; sfx('bad');
      p.wrongs.push({q:q.q,a:q.answer,mine:choices[i],exp:q.exp,subject:q.subject});
      res.innerHTML=`<div class="verdict no fx-pop">아쉬워요</div>
        <p class="note"><b class="ans"></b> <span class="exp"></span></p>
        <p class="effect bad"><b>위력 70%</b> 비구름 때문에 이동도 절반이에요.</p>`;
      res.querySelector('.ans').textContent='정답은 '+q.answer+'.'; res.querySelector('.exp').textContent=q.exp||'';
    }
    const go=document.createElement('div'); go.className='actions'; go.innerHTML='<button class="btn primary" id="qGo">쏘러 가기</button>';
    res.appendChild(go); const gb=$('#qGo'); gb.onclick=closeQuiz; gb.focus();
    renderHUD();
  }
  quizKey=(e)=>{ if(!done && /^[1-4]$/.test(e.key)){ const i=+e.key-1; if(i<choices.length) answer(i); } else if(done && e.key==='Enter'){ e.preventDefault(); closeQuiz(); } };
  $('#quizModal').hidden=false;
  setTimeout(()=>$('#qText').focus(),30); // 보기에 초점을 두면 정답 힌트처럼 보여서 문제에 둠
}
let quizKey=null;
function closeQuiz(){
  if($('#quizModal').hidden) return;
  $('#quizModal').hidden=true; quizKey=null; duck(false);
  const p=curP();
  game.phase='aim'; game.turnTime=TURN_LIMIT; turnFx(p); renderHUD(); renderControls();
  if(!S.tut) setTimeout(()=>{ if(game&&game.phase==='aim') tutorial(p); },2300);
}
// 정답/오답에 따른 이번 차례 효과를 화면에 크게 보여줌
function turnFx(p){
  const b=BUFF[p.buff]; if(b) p.fuel=p.t.fuel*b.fuel;
  if(p.buff==='good'){ game.banner=p.streak>1?{title:`${p.streak} 콤보!`,sub:'위력 130% 황금탄',kind:'good',tilt:-.07,life:1.6,max:1.6}:{title:'정답 버프!',sub:'위력 130% 황금탄',kind:'good',life:1.5,max:1.5}; burst(p.x,p.y-20,'#ffd84d',34,240); }
  else if(p.buff==='bad'){ game.banner={title:'비구름…',sub:'위력 70%, 이동 절반',kind:'bad',life:1.7,max:1.7}; sfx('rain'); }
  p.fresh.forEach((k,i)=>game.rewardFx.push({k,p,t:-1.35-i*.7}));
  if(p.fresh.length) setTimeout(()=>{ if(game&&p.fresh.length){ p.fresh=[]; renderControls(); } },7000);
}
function aiQuiz(p,q){
  const ok=Math.random()<(S.diff==='easy'?0.55:0.7);
  setTimeout(()=>{
    if(!game) return;
    if(ok){ p.correct++; p.streak++; p.buff='good'; p.fresh=grantReward(p); sfx('ok'); addScore(p,100+comboBonus(p.streak),p.x,p.y-175); }
    else { p.streak=0; p.buff='bad'; p.fresh=[]; sfx('bad'); }
    popup(p.x,p.y-130,ok?'컴퓨터 정답!':'컴퓨터 오답!',ok?'#7be08c':'#ffb3a3',26);
    game.phase='aim'; turnFx(p); renderHUD(); renderControls();
    const wait=1700+p.fresh.length*700;
    setTimeout(()=>{ if(game&&game.phase==='aim'&&curP()===p) aiPlan(p); },wait);
  },700);
}
function useItem(k){
  const p=curP(); if(game.phase!=='aim') return;
  const idx=p.inv.indexOf(k); if(idx<0) return;
  const it=ITEMS[k];
  const fi=p.fresh.indexOf(k); if(fi>=0) p.fresh.splice(fi,1);
  if(it.kind==='instant'){
    if(k==='aim'){ if(game.turn.aim) return; game.turn.aim=true; }
    if(k==='shield'){ if(p.shield) return; p.shield=true; popup(p.x,p.y-60,'방어막!','#8fe3ff',30); }
    if(k==='wind'){ game.wind=-game.wind; popup(W/2,hudPad+60,'바람이 뒤집혔어요!','#fff',30); }
    p.inv.splice(idx,1); sfx('item');
  } else {
    game.turn.shot=(game.turn.shot===k)?null:k; sfx('tick');
  }
  renderHUD(); renderControls();
}
function fire(){
  const p=curP(); if(game.phase!=='aim') return;
  const mod=game.turn.shot;
  if(mod){ const idx=p.inv.indexOf(mod); if(idx>=0) p.inv.splice(idx,1); }
  p.lastPower=p.power; p.lastRel=p.rel;
  game.phase='flying'; game.shotsLeft=mod==='double'?2:1; game.moveDir=0; game.angDir=0; game.charging=false;
  launch(); renderHUD(); renderControls();
}
function passTurn(msg){
  if(!game||game.phase!=='aim') return;
  const p=curP(); game.charging=false; game.moveDir=0; game.angDir=0; game.ai=null;
  popup(p.x,p.y-90,msg||'차례를 넘겼어요','#fff',26);
  game.phase='settle'; game.settleT=.5; renderHUD(); renderControls();
}
function startCharge(){ if(!humanAim()||game.charging) return; ac(); game.charging=true; curP().power=0; $('#fireBtn').classList.add('charging'); }
function releaseCharge(){ if(!game||!game.charging) return; game.charging=false; $('#fireBtn').classList.remove('charging'); if(humanAim()) fire(); }
function makeShot(p,angle,power,mod){
  const a=angle*Math.PI/180, sp=Math.max(.05,power)*MAXV*p.t.speed, tr=p.tilt*Math.PI/180;
  const px=p.x-Math.sin(tr)*18, py=p.y-Math.cos(tr)*18;
  return {x:px+Math.cos(a)*24,y:py-Math.sin(a)*24,vx:Math.cos(a)*sp,vy:-Math.sin(a)*sp,owner:p,mod,t:0,trail:[],hit:null};
}
function launch(){ const p=curP(); game.proj.push(makeShot(p,worldAngle(p),p.power,game.turn.shot)); game.shotsLeft--; p.kick=1; const s=game.proj[game.proj.length-1], m=muzzleAt(p); if(m){ s.ox=m.x-s.x; s.oy=m.y-s.y; fxArt('dust',m.x,m.y,40,.35); } sfx('fire'); }
function stepShot(s,dt){
  s.vy+=G*dt; s.vx+=game.wind*WIND_ACC*s.owner.t.wind*dt;
  s.x+=s.vx*dt; s.y+=s.vy*dt; s.t+=dt;
  if(s.x<-80||s.x>W+80||s.y>H+40) return 'out';
  for(const q of game.players){
    if(q.dead) continue; if(q===s.owner&&s.t<0.3) continue;
    if(Math.hypot(s.x-q.x,s.y-(q.y-16))<TANK_R+4){ s.hit=q; return 'tank'; }
  }
  if(s.y>=gAt(s.x)) return 'ground';
  return null;
}
function simulate(p,angle,power,max=1500,pts=null){
  const s=makeShot(p,angle,power,null);
  for(let i=0;i<max;i++){ const r=stepShot(s,DT); if(pts&&i%5===0) pts.push(s.x,s.y); if(r) return {x:s.x,y:s.y,r,hit:s.hit,t:s.t}; }
  return {x:s.x,y:s.y,r:'timeout',hit:null,t:s.t};
}
function resolveShot(s,res){
  if(res==='out'){ popup(clamp(s.x,60,W-60),clamp(s.y,60,H-40),'화면 밖으로!','#fff',28); return; }
  if(s.mod==='teleport'){
    const p=s.owner; if(s.x>15&&s.x<W-15&&gAt(s.x)<VOID-5){ p.x=s.x; p.y=gAt(s.x)-1; p.vy=0; burst(s.x,s.y,'#a57cff',18,120); popup(s.x,s.y-50,'순간이동!','#fff',30); sfx('item'); }
    return;
  }
  explode(s.x,s.y,s.owner,s.mod);
}
function explode(x,y,shooter,mod){
  let r=shooter.t.rad, dmg=shooter.t.dmg;
  if(mod==='power') dmg*=1.5;
  if(mod==='special'){ r*=1.7; dmg*=2; }
  const bf=BUFF[shooter.buff]; if(bf){ dmg*=bf.dmg; r*=bf.rad; }
  carve(x,y,r);
  if(shooter.buff==='good'){ burst(x,y,null,30+r/2,280); burst(x,y,'#ffd84d',24,320); ring(x,y,r,'#ffd84d'); ring(x,y,r*.6,'#ffffff'); }
  else if(shooter.buff==='bad'){ burst(x,y,'#8a93a6',14+r/3,180); ring(x,y,r,'#9aa3b5'); }
  else { burst(x,y,null,26+r/2,260); ring(x,y,r); }
  game.shake=Math.min(18,6+r/5); sfx('boom'); fxArt(shooter.buff==='good'||mod==='special'?'boom-gold':shooter.buff==='bad'?'smoke':'boom',x,y,r*3.1,.5); if(shooter.buff!=='bad') fxArt('smoke',x,y-r*.5,r*1.7,.95,-34,.12);
  let hit=null, blocked=false;
  for(const q of game.players){
    if(q.dead) continue;
    const d=Math.hypot(x-q.x,y-(q.y-16));
    if(d<r+TANK_R){
      if(q.shield){ q.shield=false; popup(q.x,q.y-60,'막았다!','#8fe3ff',38); sfx('block'); blocked=true; continue; }
      const f=1-clamp((d-TANK_R)/r,0,1); const amt=Math.max(1,Math.round(dmg*(0.35+0.65*f)));
      if(!hit||q!==shooter) hit=q;
      q.hp=Math.max(0,q.hp-amt); popup(q.x+(q===shooter?0:26),q.y-60,'-'+amt,'#ff5a3c',44,'dmg');
      if(q!==shooter) addScore(shooter,amt*5,shooter.x,shooter.y-104);
      if(q===shooter) popup(q.x,q.y-88,'앗, 내 탱크!','#fff',24);
    }
  }
  const foeQ=foe(shooter);
  if(hit){ sfx('hit'); if(hit===foeQ){ popup(hit.x,hit.y-158,shooter.buff==='good'?'황금 명중!':'명중!',shooter.buff==='good'?'#ffd23f':'#fff',46); burst(hit.x,hit.y-20,'#fcf3de',16,300); } $('#pc'+hit.i).classList.remove('hurt'); void $('#pc'+hit.i).offsetWidth; }
  else if(!blocked) popup(x,y-26,'빗나갔어요','#fff',28);
  renderHUD();
  if(hit) $('#pc'+hit.i).classList.add('hurt');
}
function endTurnCheck(){
  for(const p of game.players){ if(!p.dead && p.hp<=0){ p.dead=true; burst(p.x,p.y-16,'#ff9f43',30,260); } }
  const alive=game.players.filter(p=>!p.dead);
  if(alive.length<=1){ game.phase='over'; renderHUD(); renderControls(); setTimeout(()=>endGame(alive[0]||null),1100); return; }
  game.players.forEach(q=>{ q.buff=null; });
  game.cur=(game.cur+1)%2; game.turnNo++; newWind(); startTurn();
}

/* ===================== 컴퓨터 ===================== */
function aiPlan(p){
  const t=foe(p);
  if(p.inv.includes('shield')&&!p.shield&&p.hp<p.maxHp*.6) useItem('shield');
  if(p.inv.includes('wind')&&Math.sign(game.wind)===Math.sign(p.x-t.x)&&Math.abs(game.wind)>.4) useItem('wind');
  for(const k of ['special','power','double']) if(p.inv.includes(k)&&Math.random()<.75){ game.turn.shot=k; break; }
  const dir=t.x>p.x?1:-1;
  p.face=dir;
  let best=null;
  for(let rel=p.t.minA;rel<=p.t.maxA;rel+=1){
    const ang=worldAngle(p,rel);
    for(let pw=.15;pw<=1.001;pw+=.02){
      const r=simulate(p,ang,pw);
      let score;
      if(r.hit===t) score=0; else if(r.hit===p) score=1e6; else if(r.r==='out') score=5e5; else score=Math.hypot(r.x-t.x,r.y-(t.y-10));
      if(!best||score<best.s) best={s:score,rel,pw};
    }
  }
  const easy=S.diff==='easy';
  let rel=Math.round(best.rel+rand(-1,1)*(easy?6:2)), pw=best.pw+rand(-1,1)*(easy?.05:.025);
  if(easy&&Math.random()<.2) pw+=rand(-.1,.1);
  rel=clamp(rel,p.t.minA,p.t.maxA); pw=clamp(pw,.1,1);
  // 원작처럼: 먼저 각도를 맞추고, 그다음 파워 게이지를 모았다가 발사
  game.ai={stage:'angle',from:p.rel,to:rel,t:0,dur:Math.min(1.2,.25+Math.abs(rel-p.rel)*.03),target:pw};
  renderHUD(); renderControls();
}

/* ===================== 효과 ===================== */
// 그림 효과: 커지며 나타났다 사라짐
function fxArt(k,x,y,w,life,vy=0,wait=0){ game.particles.push({art:k,x,y,w,vy,rot:rand(-.4,.4),life:life+wait,max:life}); }
function burst(x,y,color,n,sp){
  const th=game.theme;
  for(let i=0;i<n;i++){ const a=rand(0,Math.PI*2), v=rand(sp*.3,sp);
    game.particles.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-sp*.3,life:rand(.5,1.1),max:1,r:rand(2,5),c:color||pick([th.dirt,th.dirtDot,'#ff9f43','#ffc83a']),g:true}); }
}
function ring(x,y,r,col='#ffc83a'){ game.particles.push({x,y,ring:true,r:4,R:r*1.15,life:.35,max:.35,col}); }
function sparkle(x,y){ game.particles.push({x:x+rand(-26,26),y:y+rand(-30,10),vx:rand(-10,10),vy:rand(-60,-30),life:rand(.5,.9),max:.9,r:rand(2.5,4.5),c:'#ffd84d',spark:true}); }
function popup(x,y,text,color='#fff',size=26,kind=''){ 
  if(kind!=='dmg') for(let i=0;i<4&&game.popups.some(q=>q.kind!=='dmg'&&q.life>.4&&Math.abs(q.x-x)<150*TS&&Math.abs(q.y-y)<(q.size+size)*.55*TS);i++) y-=size*1.05*TS; // 겹치면 위로 비켜섬
  game.popups.push({x,y,y0:y,text,color,size,kind,life:1.4}); }

/* ===================== 입력 ===================== */
const humanAim=()=>game&&game.phase==='aim'&&!curP().ai&&!talking;
function holdBtn(el,on,off){
  el.addEventListener('pointerdown',e=>{ e.preventDefault(); try{el.setPointerCapture(e.pointerId);}catch(_){} on(); });
  for(const ev of ['pointerup','pointercancel','lostpointercapture']) el.addEventListener(ev,off);
  el.addEventListener('contextmenu',e=>e.preventDefault());
}
holdBtn($('#mvL'),()=>{ if(humanAim()&&!game.charging) game.moveDir=-1; },()=>{ if(game&&game.moveDir===-1) game.moveDir=0; });
holdBtn($('#mvR'),()=>{ if(humanAim()&&!game.charging) game.moveDir=1; },()=>{ if(game&&game.moveDir===1) game.moveDir=0; });
holdBtn($('#angUp'),()=>{ if(humanAim()){ nudgeAngle(1); game.angDir=1; game.angHold=0; } },()=>{ if(game&&game.angDir===1) game.angDir=0; });
holdBtn($('#angDn'),()=>{ if(humanAim()){ nudgeAngle(-1); game.angDir=-1; game.angHold=0; } },()=>{ if(game&&game.angDir===-1) game.angDir=0; });
holdBtn($('#fireBtn'),startCharge,releaseCharge);
$('#passBtn').onclick=()=>{ if(humanAim()) passTurn(); };
function nudgeAngle(d){ const p=curP(); p.rel=clamp(p.rel+d,p.t.minA,p.t.maxA); sfx('tick'); }
document.addEventListener('keydown',e=>{
  if(quizKey&&!$('#quizModal').hidden){ quizKey(e); return; }
  if(!game||$('#game').hidden||!$('#menuModal').hidden||!$('#endModal').hidden) return;
  const keys=[' ','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'];
  if(keys.includes(e.key)) e.preventDefault();
  if(!humanAim()) return;
  if(e.key===' '){ if(!e.repeat) startCharge(); return; }
  if(game.charging) return; // 파워를 모으는 동안에는 각도·이동 잠금
  if(e.key==='ArrowLeft') game.moveDir=-1;
  else if(e.key==='ArrowRight') game.moveDir=1;
  else if(e.key==='ArrowUp') nudgeAngle(1);
  else if(e.key==='ArrowDown') nudgeAngle(-1);
});
document.addEventListener('keyup',e=>{
  if(!game) return;
  if((e.key==='ArrowLeft'&&game.moveDir===-1)||(e.key==='ArrowRight'&&game.moveDir===1)) game.moveDir=0;
  if(e.key===' '){ e.preventDefault(); releaseCharge(); }
});

/* ===================== HUD ===================== */
function renderHUD(){
  if(!game) return;
  game.players.forEach((p,i)=>{
    const el=$('#pc'+i); el.classList.toggle('active',i===game.cur&&game.phase!=='over'&&game.phase!=='intro');
    const pct=Math.round(p.hp/p.maxHp*100);
    el.innerHTML=`<div class="ptop"><span class="who">${p.label}</span><b>${p.t.name}</b><span class="score num fx-num" id="sc${i}" title="점수"></span></div>
      <div class="hpbar" role="meter" aria-label="${p.label} 체력" aria-valuemin="0" aria-valuemax="${p.maxHp}" aria-valuenow="${p.hp}"><i class="${pct<=30?'low':''}" style="width:${pct}%"></i><span class="num fx-num">${p.hp}/${p.maxHp}</span></div>
      <div class="pmeta"><span class="streak" title="연속 정답" role="img" aria-label="연속 정답 ${p.streak}">${[0,1,2].map(k=>`<i class="${k<p.streak%3||(p.streak>0&&p.streak%3===0)?'on':''}"></i>`).join('')}</span>${p.buff==='good'?'<span class="buff good">황금탄</span>':p.buff==='bad'?'<span class="buff bad">비구름</span>':''}<span class="inv">${i===0&&!p.ai&&S.mode==='ai'?'':p.inv.map(k=>icon(k)).join('')}</span>${p.shield?'<span class="buff" style="background:#a6e6ff">방어막</span>':''}</div>`;
    el.style.setProperty('--c',p.color); setNum($('#sc'+i),comma(p.shown));
  });
  const p=curP();
  $('#turnLabel').textContent=game.phase==='over'?'게임 끝!':`${p.label} 차례`;
  $('#phaseLabel').textContent={intro:'준비…',quiz:'문제 푸는 중',aim:p.ai?'조준하는 중':'조준하고 발사',flying:'발사!',settle:'결과 확인 중',over:''}[game.phase]||'';
  const w=game.wind, lvl=Math.round(Math.abs(w)*5);
  $('#windArrow').style.transform=`scaleX(${w<0?-1:1})`; $('#windArrow').style.opacity=lvl?1:.25; $('#windMill').style.animationDuration=lvl?(2.6-lvl*.45)+'s':'0s'; $('#windMill').style.animationDirection=w<0?'reverse':'normal';
  [...$('#windBars').children].forEach((b,i)=>b.classList.toggle('on',i<lvl));
}
function renderControls(){
  if(!game) return;
  const p=curP(), can=humanAim();
  for(const id of ['#mvL','#mvR','#angUp','#angDn','#fireBtn','#passBtn']) $(id).disabled=!can;
  if(!can) $('#fireBtn').classList.remove('charging');
  const box=$('#items'); box.innerHTML='';
  if(p.ai||!p.inv.length){ box.innerHTML=`<span class="noitems">${p.ai?'':'비어 있어요'}</span>`; }
  else { const fresh=p.fresh.slice(); p.inv.forEach(k=>{
    const b=document.createElement('button'); b.className='item'; b.innerHTML=icon(k)+ITEMS[k].name; b.title=ITEMS[k].desc;
    const fi=fresh.lastIndexOf(k); if(fi>=0){ fresh.splice(fi,1); b.classList.add('fresh'); }
    b.setAttribute('aria-pressed',String(game.turn.shot===k||(k==='aim'&&game.turn.aim)));
    b.disabled=!can||(k==='aim'&&game.turn.aim)||(k==='shield'&&p.shield);
    b.onclick=()=>useItem(k); box.appendChild(b);
  }); }
  const hints={aim:p.ai?'':game.turn.shot?`${ITEMS[game.turn.shot].name} 장전!`:p.lastPower!=null?'빨간 표시가 지난번 파워예요.':'길게 누를수록 멀리 날아가요.'};
  $('#hint').textContent=hints[game.phase]||'';
}
const dialCv=$('#dial'), dctx=dialCv.getContext('2d');
function drawDial(p){
  const c=dctx, w=240, h=150, cx=120, cy=128, R=100;
  c.setTransform(2.5,0,0,2.5,0,0); c.clearRect(0,0,w,h);
  const pt=(deg,r)=>[cx+Math.cos(deg*Math.PI/180)*r, cy-Math.sin(deg*Math.PI/180)*r];
  // 바탕 반원
  c.beginPath(); c.moveTo(cx-R,cy); c.arc(cx,cy,R,Math.PI,0); c.closePath(); c.fillStyle='#fcf5e6'; c.fill(); c.lineWidth=3; c.strokeStyle='#3b2a20'; c.stroke();
  // 쏠 수 있는 각도 범위(몸체 기준)
  const a1=worldAngle(p,p.t.minA), a2=worldAngle(p,p.t.maxA);
  const lo=Math.min(a1,a2), hi=Math.max(a1,a2);
  c.beginPath(); c.moveTo(cx,cy); c.arc(cx,cy,R-4,-hi*Math.PI/180,-lo*Math.PI/180); c.closePath(); c.fillStyle='rgba(255,200,58,.45)'; c.fill();
  // 눈금
  c.strokeStyle=INK; c.lineWidth=1.5;
  for(let d=0;d<=180;d+=10){ const [x1,y1]=pt(d,R); const [x2,y2]=pt(d,R-(d%30===0?12:6)); c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke(); }
  // 몸체 기울기(바닥선)
  const [bx1,by1]=pt(p.tilt+180,46), [bx2,by2]=pt(p.tilt,46);
  c.lineWidth=5; c.strokeStyle='#8b91a8'; c.beginPath(); c.moveTo(bx1,by1); c.lineTo(bx2,by2); c.stroke();
  // 지난번 각도
  if(p.lastRel!=null){ const [lx,ly]=pt(worldAngle(p,p.lastRel),R-4); c.setLineDash([5,5]); c.lineWidth=2; c.strokeStyle='#ff6a55'; c.beginPath(); c.moveTo(cx,cy); c.lineTo(lx,ly); c.stroke(); c.setLineDash([]); }
  // 현재 포신
  const [px,py]=pt(worldAngle(p),R-10);
  c.lineWidth=6; c.lineCap='round'; c.strokeStyle=p.color; c.beginPath(); c.moveTo(cx,cy); c.lineTo(px,py); c.stroke();
  c.fillStyle=INK; c.beginPath(); c.arc(cx,cy,6,0,7); c.fill();
  ctext(c,`${Math.round(p.rel)}°`,cx+3,cy-68,31,{font:'number',fill:INK,line:'#fcf5e6',w:.2});
  ctext(c,`${p.t.minA}~${p.t.maxA}°`,cx,cy-37,15,{font:'number',fill:'#6e5340',line:null});
}
function liveReadout(){
  const p=curP();
  setNum($('#readout'),Math.round(p.power*100));
  $('#powerFill').style.width=(p.power*100).toFixed(1)+'%';
  $('#fuelFill').style.width=Math.round(p.fuel/p.t.fuel*100)+'%';
  const pm=$('#prevMark');
  if(p.lastPower!=null){ pm.hidden=false; pm.style.left=(p.lastPower*100).toFixed(1)+'%'; } else pm.hidden=true;
  drawDial(p);
  const tm=$('#timer');
  if(game.phase==='aim'&&!p.ai){ const s=Math.max(0,Math.ceil(game.turnTime)); setNum(tm,String(s).padStart(2,'0')); tm.classList.toggle('hurry',s<=5); if(s<=5&&s>0&&s!==game.lastTick){ game.lastTick=s; sfx('tick'); } }
  else { setNum(tm,'--'); tm.classList.remove('hurry'); }
  game.players.forEach((q,i)=>{ const el=$('#sc'+i); if(!el) return; setNum(el,comma(q.shown)); el.classList.toggle('up',q.shown<q.score); });
}

/* ===================== 업데이트 ===================== */
function moveTank(p,dir,dt){
  if(p.fuel<=0) return;
  const step=dir*60*dt, nx=p.x+step; if(nx<12||nx>W-12) return;
  const ny=gAt(nx); if(p.y-ny>Math.abs(step)*1.8+.5) return;
  p.face=dir;
  p.x=nx; p.fuel=Math.max(0,p.fuel-Math.abs(step));
}
function settleTanks(dt){
  let moving=false;
  for(const p of game.players){
    if(p.dead&&p.fell) continue;
    const gy=gAt(p.x);
    if(p.y<gy-.5){ p.vy+=G*dt; p.y=Math.min(gy,p.y+p.vy*dt); if(p.y>=gy&&gy<VOID){ if(p.vy>320&&!p.dead){ const d=Math.round((p.vy-320)*.05); if(d>0){p.hp=Math.max(0,p.hp-d); popup(p.x,p.y-60,'-'+d,'#ff5a3c',34,'dmg'); renderHUD();} } p.vy=0; } moving=true; }
    else { p.y=gy; p.vy=0; }
    if(!p.dead){ const tt=tiltAt(p.x); p.tilt+=(tt-p.tilt)*Math.min(1,dt*12); p.angle=worldAngle(p); }
    if(p.y>=VOID-1&&!p.fell){ p.fell=true; p.dead=true; p.hp=0; popup(p.x,H-60,'낭떠러지로 떨어졌어요!','#fff',28); sfx('bad'); renderHUD(); }
  }
  return moving;
}
function update(dt){
  if(!game) return;
  game.timer+=dt;
  const p=curP();
  for(const q of game.players) if(q.shown<q.score) q.shown=Math.min(q.score,q.shown+Math.max(90,(q.score-q.shown)*5)*dt);
  // 구름
  for(const c of clouds){ c.x+=(6+game.wind*24)*dt*c.s; if(c.x>W+120)c.x=-120; if(c.x<-120)c.x=W+120; }
  if(game.phase==='aim'){
    if(!p.ai){
      if(game.charging) p.power=Math.min(1,p.power+CHARGE_RATE*dt);
      else {
        if(game.moveDir) moveTank(p,game.moveDir,dt);
        if(game.angDir){ game.angHold=(game.angHold||0)+dt; if(game.angHold>.35) p.rel=clamp(p.rel+game.angDir*20*dt,p.t.minA,p.t.maxA); }
      }
      if(!talking) game.turnTime-=dt;
      if(game.turnTime<=0){ if(game.charging) releaseCharge(); else passTurn('시간 초과!'); }
    } else if(game.ai){
      const a=game.ai; a.t+=dt;
      if(a.stage==='angle'){
        const k=clamp(a.t/a.dur,0,1), e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
        p.rel=a.from+(a.to-a.from)*e;
        if(a.t>=a.dur+.3){ p.rel=a.to; a.stage='charge'; a.t=0; p.power=0; game.charging=true; }
      } else if(a.stage==='charge'){
        p.power=Math.min(a.target,p.power+CHARGE_RATE*dt);
        if(p.power>=a.target){ game.charging=false; game.ai=null; fire(); }
      }
    }
  }
  // 포탄
  const steps=Math.round(dt/DT)||1;
  for(let s=0;s<steps;s++){
    for(let i=game.proj.length-1;i>=0;i--){
      const sh=game.proj[i]; const r=stepShot(sh,DT);
      if(s%3===0){ sh.trail.push(sh.x,sh.y); if(sh.trail.length>60) sh.trail.splice(0,2); }
      if(r){ game.proj.splice(i,1); resolveShot(sh,r); if(game.shotsLeft>0) game.shotQueueT=.55; else { game.phase='settle'; game.settleT=0; } renderHUD(); }
    }
  }
  if(game.phase==='flying'&&!game.proj.length&&game.shotsLeft>0){ game.shotQueueT-=dt; if(game.shotQueueT<=0) launch(); }
  const moving=settleTanks(dt);
  if(game.phase==='settle'){ game.settleT+=dt; if(game.settleT>.9&&!moving&&!game.proj.length){ game.phase='between'; endTurnCheck(); } }
  // 배너 · 보상 연출 · 반짝이
  if(game.banner){ game.banner.life-=dt; if(game.banner.life<=0) game.banner=null; }
  for(let i=game.rewardFx.length-1;i>=0;i--){
    const f=game.rewardFx[i]; const prev=f.t; f.t+=dt;
    if(prev<0&&f.t>=0) sfx('reward');
    if(f.t>=1.8){ game.rewardFx.splice(i,1); burst(f.p.x,f.p.y-60,'#ffd84d',24,220); ring(f.p.x,f.p.y-60,44,ITEMS[f.k].color); popup(f.p.x,f.p.y-112,ITEMS[f.k].name+' +1','#fff',30); sfx('item'); }
  }
  for(const q of game.players){ if(q.buff==='good'&&!q.dead&&Math.random()<dt*16) sparkle(q.x,q.y-18); }
  // 파티클
  for(let i=game.particles.length-1;i>=0;i--){ const q=game.particles[i]; q.life-=dt; if(q.life<=0){game.particles.splice(i,1);continue;}
    if(q.art){ if(q.life<q.max) q.y+=q.vy*dt; } else if(q.ring){ q.r+=(q.R-q.r)*Math.min(1,dt*14); } else if(q.spark){ q.x+=q.vx*dt; q.y+=q.vy*dt; } else { q.vy+=G*dt*.8; q.x+=q.vx*dt; q.y+=q.vy*dt; if(q.y>gAt(q.x)){ q.y=gAt(q.x); q.vx*=.5; q.vy*=-.25; } } }
  for(let i=game.popups.length-1;i>=0;i--){ const q=game.popups[i]; q.life-=dt; const a=1.4-q.life; q.y=q.y0-(q.kind==='dmg'?(a<.5?260*a-420*a*a:25):q.kind==='score'?75*(1-Math.pow(1-a/1.4,2)):26*a); if(q.life<=0) game.popups.splice(i,1); }
  game.shake=calm()?0:Math.max(0,game.shake-dt*40);
  liveReadout();
}

/* ===================== 렌더 ===================== */
// 땅은 모양이 바뀔 때만 다시 그려 둠: 흙 그림을 땅 모양으로 오리고, 윗면 띠(풀·모래·눈)를 따라 붙임
const land=document.createElement('canvas');
function drawLand(){
  terrainDirty=false; land.width=cv.width; land.height=cv.height;
  const c=land.getContext('2d'), soil=ART['soil-'+curThemeKey], top=ART['top-'+curThemeKey]; c.setTransform(dpr,0,0,dpr,0,0);
  const path=d=>{ c.beginPath(); c.moveTo(-4,H+60); for(let x=-4;x<=W+4;x+=2) c.lineTo(x,ground[clamp(x,0,W)]+d); c.lineTo(W+4,H+60); c.closePath(); };
  path(0); c.save(); c.clip();
  if(soil){ const p=c.createPattern(soil,'repeat'); if(p.setTransform) p.setTransform(new DOMMatrix().scale(.55)); c.fillStyle=p; } else c.fillStyle='#a87442';
  c.fillRect(0,0,W,H);
  c.fillStyle='rgba(48,24,10,.06)'; for(let d=40;d<340;d+=30){ path(d+5*Math.sin(d)); c.fill(); } // 깊을수록 어둡게
  c.restore();
  if(!top) return;
  const hh=46, k=top.height/hh, line=THEMES[curThemeKey].line;
  for(let x=0;x<W;x+=2){ const y=ground[x]; if(y>=VOID-2) continue; const sx=(x*k)%(top.width-2*k-1); c.drawImage(top,sx,0,2*k+1,top.height,x,y-hh*line,2.7,hh); }
}
function render(){
  if(!game) return;
  const c=ctx, th=game.theme;
  c.setTransform(dpr,0,0,dpr,0,0);
  const bg=ART['bg-'+curThemeKey]; if(bg) c.drawImage(bg,0,-10,W,W*bg.height/bg.width); else { c.fillStyle=th.sky; c.fillRect(0,0,W,H); }
  for(const k of clouds) art(c,k.k,k.x,k.y,(k.k==='cloud1'?150:96)*k.s,0,.92);
  const cb=curP().buff;
  if(cb==='bad'){ c.fillStyle='rgba(40,52,78,.28)'; c.fillRect(0,0,W,H); }
  else if(cb==='good'){ const cp=curP(); const gl=c.createRadialGradient(cp.x,cp.y-40,10,cp.x,cp.y-40,420); gl.addColorStop(0,'rgba(255,214,80,.38)'); gl.addColorStop(1,'rgba(255,214,80,0)'); c.fillStyle=gl; c.fillRect(0,0,W,H); }
  if(game.shake>0) c.translate(rand(-1,1)*game.shake,rand(-1,1)*game.shake);
  if(terrainDirty) drawLand(); c.drawImage(land,0,0,W,H);
  // 조준 미리보기
  const p=curP();
  // 조준선 보상(원작의 '궤도 예측'처럼): 모으는 중이면 지금 파워, 아니면 지난번 파워로 궤적을 보여줌
  if(game.phase==='aim'&&!p.dead&&game.turn.aim){
    const pw=game.charging?p.power:(p.lastPower??.5);
    const pts=[]; simulate(p,worldAngle(p),pw,1500,pts);
    c.fillStyle='rgba(31,42,68,.8)';
    for(let i=0;i<pts.length;i+=2){ c.beginPath(); c.arc(pts[i],pts[i+1],3,0,7); c.fill(); }
    if(pts.length){ const lx=pts[pts.length-2], ly=pts[pts.length-1]; c.strokeStyle='#e5484d'; c.lineWidth=3.5; c.beginPath(); c.moveTo(lx-8,ly-8);c.lineTo(lx+8,ly+8);c.moveTo(lx+8,ly-8);c.lineTo(lx-8,ly+8); c.stroke(); }
  }
  // 탱크
  for(const q of game.players){
    if(q.dead&&q.fell) continue;
    const t=game.timer+q.i*1.7, fly=q.key==='cloud'&&!q.dead?7+3*Math.sin(t*2.2):0; q.kick=Math.max(0,(q.kick||0)-.06);
    if(!q.dead){ // 발밑 그림자와 편 색 고리
      c.save(); c.translate(q.x,q.y+1); c.rotate(-q.tilt*Math.PI/180); c.beginPath(); c.ellipse(0,0,50,10,0,0,7); c.fillStyle='rgba(40,24,12,.35)'; c.fill(); c.lineWidth=6; c.strokeStyle=INK; c.stroke(); c.lineWidth=3.5; c.strokeStyle=q.color; c.stroke(); c.restore();
    }
    if(q.buff==='good'&&!q.dead) { const cy=q.y-38, g=c.createRadialGradient(q.x,cy,8,q.x,cy,92); g.addColorStop(0,'rgba(255,240,150,.95)'); g.addColorStop(1,'rgba(255,214,80,0)'); c.fillStyle=g; c.fillRect(q.x-92,cy-92,184,184); art(c,'halo',q.x,cy,164+6*Math.sin(t*4),calm()?0:game.timer*.8,.55); }
    drawTank(c,q.key,q.x,q.y-fly,q.face,q.angle,1,{tilt:q.tilt,sq:q.dead||calm()?0:.016*Math.sin(t*2.6)+q.kick*.07,kick:q.kick,flip:q.dead});
    if(q.shield&&!q.dead){ c.fillStyle='rgba(140,215,255,.25)'; c.beginPath(); c.arc(q.x,q.y-40,62,0,7); c.fill(); art(c,'bubble',q.x,q.y-40,140+3*Math.sin(t*3),0,.95); }
    if(q.buff==='bad'&&!q.dead) drawRainCloud(c,q);
    if(!q.dead){
      const ty=q.y-TAG[q.key]; c.font=`18px ${FONT.menu}`; c.textAlign='center'; c.textBaseline='middle';
      const tw=c.measureText(q.label).width+14; rr(c,q.x-tw/2,ty-14,tw,25,5); c.fillStyle=q.color; c.fill(); c.lineWidth=2; c.strokeStyle=INK; c.stroke();
      c.fillStyle='#fff'; c.fillText(q.label,q.x,ty-1);
      rr(c,q.x-22,ty+14,44,7,3.5); c.fillStyle='#fff'; c.fill(); c.stroke();
      const hw=40*q.hp/q.maxHp; if(hw>0){ rr(c,q.x-20,ty+16,Math.max(3,hw),3,1.5); c.fillStyle=q.hp/q.maxHp<=.3?'#e5484d':'#22a04b'; c.fill(); }
    }
  }
  // 차례 표시
  if(['quiz','aim'].includes(game.phase)&&!p.dead){ const by=p.y-TAG[p.key]-32+Math.sin(game.timer*5)*4; c.fillStyle='#ffc83a'; c.strokeStyle=INK; c.lineWidth=2.5; c.beginPath(); c.moveTo(p.x-9,by);c.lineTo(p.x+9,by);c.lineTo(p.x,by+11);c.closePath(); c.fill(); c.stroke(); }
  // 드래그 선
  if(game.phase==='aim'&&!p.dead){
    const txt=game.charging?`${Math.round(p.rel)}° 파워 ${Math.round(p.power*100)}`:`${Math.round(p.rel)}°`; c.font=`${20*TS}px ${FONT.menu}`; c.textAlign='center'; c.textBaseline='middle';
    const tx=clamp(p.x,80*TS,W-80*TS), ty=p.y+16+14*TS; const tw=c.measureText(txt).width+18; rr(c,tx-tw/2,ty-15*TS,tw,30*TS,5); c.fillStyle='#fff'; c.fill(); c.strokeStyle=INK; c.lineWidth=2; c.stroke(); c.fillStyle=INK; c.fillText(txt,tx,ty+1);
  }
  // 포탄
  for(const s of game.proj){
    const bf=s.owner.buff;
    if(bf==='good'){ for(let i=0;i<s.trail.length;i+=2){ const k=i/s.trail.length; c.globalAlpha=.25+.75*k; c.fillStyle=i%4?'#ffd84d':'#fff3a0'; drawStar(c,s.trail[i],s.trail[i+1],2+3*k,4,.45); } c.globalAlpha=1; }
    else { c.fillStyle=bf==='bad'?'rgba(110,120,140,.35)':'rgba(31,42,68,.25)'; for(let i=0;i<s.trail.length;i+=2){ c.beginPath(); c.arc(s.trail[i],s.trail[i+1],1.8,0,7); c.fill(); } }
    const col=s.mod==='special'?'#ffc83a':s.mod==='teleport'?'#a57cff':s.mod==='power'?'#ff6a55':bf==='good'?'#ffcf33':bf==='bad'?'#8a93a6':INK;
    const rad=(s.mod==='special'?9:6)*(bf==='good'?1.3:bf==='bad'?.8:1);
    if(bf==='good'&&s.y>=0){ const g=c.createRadialGradient(s.x,s.y,2,s.x,s.y,rad*3); g.addColorStop(0,'rgba(255,220,90,.7)'); g.addColorStop(1,'rgba(255,220,90,0)'); c.fillStyle=g; c.beginPath(); c.arc(s.x,s.y,rad*3,0,7); c.fill(); }
    if(s.y<0){ const ax=clamp(s.x,12,W-12); c.fillStyle=col; c.beginPath(); c.moveTo(ax,hudPad+6); c.lineTo(ax-8,hudPad+20); c.lineTo(ax+8,hudPad+20); c.closePath(); c.fill(); ctext(c,Math.round(-s.y)+'',ax,hudPad+36,22,{font:'number'}); continue; }
    const near=Math.max(0,1-s.t/.35), sx=s.x+(s.ox||0)*near, sy=s.y+(s.oy||0)*near; // 포신 끝에서 나와 실제 궤적으로
    if(s.mod==='power') art(c,'power',sx,sy,rad*4.6,Math.atan2(s.vy,s.vx)+Math.PI/2-.2);
    else art(c,s.mod==='special'?'special':s.mod==='teleport'?'ball-warp':bf==='good'?'ball-gold':bf==='bad'?'ball-stone':'ball',sx,sy,rad*(s.mod==='special'?4.6:3.4),s.t*7*Math.sign(s.vx||1));
  }
  // 파티클
  for(const q of game.particles){
    if(q.art){ if(q.life<=q.max){ const k=1-q.life/q.max; art(c,q.art,q.x,q.y,q.w*(calm()?1:.35+.75*(1-Math.pow(1-k,3))),q.rot,Math.min(1,(1-k)*2.4)); } continue; }
    if(q.ring){ c.globalAlpha=Math.max(0,q.life/q.max); c.strokeStyle=q.col||'#ffc83a'; c.lineWidth=6; c.beginPath(); c.arc(q.x,q.y,q.r,0,7); c.stroke(); c.fillStyle='rgba(255,159,67,.3)'; c.fill(); c.globalAlpha=1; continue; }
    c.globalAlpha=Math.min(1,q.life*2); c.fillStyle=q.c;
    if(q.spark) drawStar(c,q.x,q.y,q.r,4,.4); else { c.beginPath(); c.arc(q.x,q.y,q.r,0,7); c.fill(); }
    c.globalAlpha=1;
  }
  // 팝업 글자
  for(const q of game.popups){
    const a=1.4-q.life, num=q.kind==='dmg'||q.kind==='score', half=(num?70:q.text.length*q.size*.46+10)*TS, k=q.kind==='score'?1:q.kind==='dmg'&&!calm()?1+.7*Math.max(0,1-a/.22):spring(a,.4);
    c.globalAlpha=Math.min(1,q.life*(q.kind==='score'?1:2)); c.save(); c.translate(clamp(q.x,half,W-half),Math.max(q.y,hudPad+22*TS)); c.scale(k*TS,k*TS);
    ctext(c,q.text,0,0,q.size,{font:num?'number':'title',fill:q.color,w:q.size<34?.2:.16,drop:q.size*.07}); c.restore(); c.globalAlpha=1;
  }
  c.setTransform(dpr,0,0,dpr,0,0);
  for(const f of game.rewardFx) drawRewardFx(c,f);
  if(game.banner) drawBanner(c,game.banner);
  // 마지막 3초: 숫자가 크게 나왔다가 작아짐
  if(game.phase==='aim'&&!curP().ai&&!talking&&game.turnTime>0&&game.turnTime<=3){
    const n=Math.ceil(game.turnTime), a=n-game.turnTime, k=calm()?1:1+.9*Math.pow(1-Math.min(1,a/.35),2);
    c.save(); c.globalAlpha=Math.min(1,(1-a)*2.5); c.translate(W/2,hudPad+18+74*TS); c.scale(k*TS,k*TS); ctext(c,n+'',0,0,92,{font:'number',fill:'#ff5a3c',drop:6}); c.restore();
  }
}
function drawStar(c,x,y,r,n=5,inner=.5){
  c.beginPath();
  for(let i=0;i<n*2;i++){ const rr2=i%2?r*inner:r, a=-Math.PI/2+i*Math.PI/n; c.lineTo(x+Math.cos(a)*rr2,y+Math.sin(a)*rr2); }
  c.closePath(); c.fill();
}
function drawRainCloud(c,q){
  const cx=q.x, cy=q.y-TAG[q.key]-62, t=game.timer;
  c.strokeStyle='rgba(70,130,210,.9)'; c.lineWidth=3; c.lineCap='round';
  for(let i=0;i<8;i++){ const dx=-30+i*8.5, ph=((t*1.6+i*.37)%1), y0=cy+16+ph*118; c.globalAlpha=1-ph; c.beginPath(); c.moveTo(cx+dx,y0); c.lineTo(cx+dx-3,y0+10); c.stroke(); }
  c.globalAlpha=1; art(c,'rain',cx,cy+3*Math.sin(t*2),74);
}
function drawBanner(c,b){
  const age=b.max-b.life, sc=spring(age), al=Math.min(1,b.life/.35), still=calm();
  c.save(); c.globalAlpha=al; c.translate(W/2+(b.kind==='bad'&&!still&&age<.4?Math.sin(age*48)*12*(1-age/.4):0),hudPad+18+112*TS); c.scale(sc*TS,sc*TS); c.rotate(b.tilt||0);
  if(b.kind==='good'){
    c.fillStyle='#ff8a1f'; c.strokeStyle=INK; c.lineWidth=5;
    c.beginPath(); for(let i=0;i<32;i++){ const r=i%2?122:158, a=i*Math.PI/16; c.lineTo(Math.cos(a)*r*1.65,Math.sin(a)*r*.64); } c.closePath(); c.fill(); c.stroke();
  } else if(b.kind==='bad'){ rr(c,-240,-66,480,132,6); c.fillStyle='#5a6478'; c.fill(); c.strokeStyle=INK; c.lineWidth=5; c.stroke(); }
  const big=b.kind==='start'?96:66;
  ctext(c,b.title,0,b.sub?-14:0,big,{fill:b.kind==='bad'?'#eef2f8':'#ffd23f',w:.17,drop:6});
  if(b.sub) ctext(c,b.sub,0,37,27,{fill:'#fff',w:.22});
  c.restore();
}
function drawRewardFx(c,f){
  if(f.t<0) return;
  const t=f.t, sx=W/2, sy=H/2+20, ex=f.p.x, ey=f.p.y-60;
  let x=sx,y=sy,s;
  if(t<.4){ const k=t/.4; s=1.35*(1-Math.pow(1-k,3)); }
  else if(t<1.15){ s=1.35-.1*Math.sin((t-.4)*8)*.5; }
  else { const k=Math.min(1,(t-1.15)/.6), e=k*k*(3-2*k); x=sx+(ex-sx)*e; y=sy+(ey-sy)*e-Math.sin(e*Math.PI)*120; s=1.35-.85*e; }
  const R=46*s;
  if(t<1.15){
    c.save(); c.translate(x,y); c.rotate(t*1.4); c.fillStyle='rgba(255,216,77,.55)';
    for(let i=0;i<12;i++){ c.rotate(Math.PI/6); c.beginPath(); c.moveTo(0,0); c.lineTo(R*2.6,-R*.28); c.lineTo(R*2.6,R*.28); c.closePath(); c.fill(); }
    c.restore();
    ctext(c,f.k==='special'?'필살탄 획득!':'보상 획득!',x,y-R-28*TS,Math.max(8,34*s/1.35*TS),{drop:3});
    ctext(c,ITEMS[f.k].name+' +1',x,y+R+30*TS,Math.max(8,40*s/1.35*TS),{fill:'#ffd23f',drop:4});
  }
  c.beginPath(); c.arc(x,y,R,0,7); c.fillStyle=ITEMS[f.k].color; c.fill(); c.lineWidth=4; c.strokeStyle=INK; c.stroke();
  art(c,f.k,x,y,R*1.6);
}
/* ---------- 이름판이 장면 위에 걸려 있을 때, 그만큼 비켜서 그리기 ---------- */
let hudPad=0, TS=1; // TS: 작은 화면에서 장면 속 글자를 키우는 배율
function fitHud(){ const h=$('#hud'); TS=cv.clientWidth?clamp(720/cv.clientWidth,1,1.75):1; hudPad=getComputedStyle(h).position==='absolute'&&cv.clientHeight?Math.max(...[...h.children].map(e=>e.offsetTop+e.offsetHeight))*H/cv.clientHeight:0; }
window.addEventListener('resize',fitHud);
function tutorial(p){
  if(!game||game.phase!=='aim'||curP()!==p) return;
  const touch=matchMedia('(pointer:coarse)').matches;
  talk(p.key,[touch?'위아래 화살표로 포신 각도를 맞춰 봐.':'위아래 방향키로 포신 각도를 맞춰 봐.',touch?'발사 버튼을 길게 눌렀다가 떼면 날아가!':'스페이스를 길게 눌렀다가 떼면 날아가!','바람개비 옆 막대를 봐. 바람이 셀수록 많이 밀려나.'],()=>{ S.tut=true; saveOpt(); renderControls(); });
  renderControls();
}
