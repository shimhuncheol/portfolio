/* ---------------- 퍼즐 데이터 (모두 풀이 검증 완료, min = 최소 밀기 횟수) ----------------
   cars: [행, 열, 길이, 가로(1)/세로(0)], 첫 번째 차가 빨간 자동차(3번째 줄) */
const LEVELS = {"normal":[{"min":5,"cars":[[2,2,2,1],[3,2,2,1],[1,4,2,0],[0,4,2,1],[1,1,3,1],[2,1,2,0],[4,3,2,0],[4,1,2,0],[4,2,2,0],[4,4,2,0],[0,0,3,0],[3,4,2,1],[0,2,2,1]]},{"min":6,"cars":[[2,1,2,1],[0,4,2,0],[1,0,2,1],[3,3,2,0],[0,2,2,1],[3,4,2,0],[5,3,3,1],[2,5,3,0],[4,0,2,1],[5,1,2,1],[3,0,2,1],[1,3,2,0]]},{"min":7,"cars":[[2,1,2,1],[0,0,3,1],[5,4,2,1],[2,4,2,0],[5,1,3,1],[3,0,2,0],[3,2,2,1],[1,0,3,1],[0,3,3,0],[3,5,2,0],[4,1,3,1]]},{"min":8,"cars":[[2,0,2,1],[0,1,2,1],[1,3,2,1],[3,0,3,1],[4,3,2,1],[1,2,2,0],[2,3,2,0],[2,4,2,0],[2,5,3,0],[5,0,3,1],[4,0,2,1]]},{"min":8,"cars":[[2,0,2,1],[1,4,3,0],[4,1,2,1],[3,1,2,1],[3,0,3,0],[0,3,2,0],[5,4,2,1],[0,0,2,0],[0,2,2,0],[2,3,2,0],[1,5,3,0],[5,1,2,1]]},{"min":9,"cars":[[2,2,2,1],[0,3,2,1],[1,1,2,1],[4,1,2,1],[5,2,2,1],[3,3,2,0],[1,4,2,0],[5,0,2,1],[3,0,2,1],[1,5,2,0],[4,4,2,1],[0,0,3,1],[3,4,2,1]]},{"min":10,"cars":[[2,1,2,1],[1,2,3,1],[1,5,3,0],[2,3,2,0],[4,3,2,0],[2,0,2,0],[0,2,3,1],[4,4,2,1],[0,0,2,0]]},{"min":11,"cars":[[2,0,2,1],[0,2,2,0],[4,1,2,0],[2,2,2,0],[1,4,3,0],[4,2,2,1],[3,5,2,0],[0,5,2,0],[0,0,2,0],[2,3,2,0]]},{"min":12,"cars":[[2,2,2,1],[0,4,3,0],[2,5,2,0],[5,4,2,1],[0,0,2,1],[5,1,2,1],[4,3,2,0],[3,1,3,1],[1,1,2,1],[4,0,2,0],[4,4,2,1],[2,0,2,0],[0,5,2,0]]},{"min":12,"cars":[[2,1,2,1],[5,1,3,1],[0,2,2,0],[1,5,2,0],[4,5,2,0],[4,4,2,0],[0,3,2,1],[1,3,3,0],[3,1,2,1],[4,1,2,1],[1,4,2,0],[1,0,3,0]]},{"min":12,"cars":[[2,1,2,1],[0,4,2,1],[3,3,2,1],[1,4,2,0],[3,0,2,1],[2,5,3,0],[1,0,2,0],[5,2,2,1],[1,3,2,0],[3,2,2,0],[0,2,2,1],[4,3,2,1]]},{"min":12,"cars":[[2,0,2,1],[3,0,2,0],[0,4,2,0],[0,0,2,1],[1,2,2,1],[1,5,2,0],[4,3,2,1],[2,3,2,0],[4,1,2,1],[2,2,2,0],[1,0,2,1],[5,4,2,1],[0,2,2,1]]},{"min":13,"cars":[[2,2,2,1],[2,1,3,0],[2,4,2,0],[5,0,2,1],[3,0,2,0],[4,4,2,1],[5,2,3,1],[1,1,2,1],[1,0,2,0],[0,3,2,1],[1,5,2,0],[1,3,2,1],[4,2,2,1],[3,2,2,1],[0,0,3,1]]},{"min":13,"cars":[[2,1,2,1],[1,4,2,0],[0,2,2,1],[4,2,2,1],[0,4,2,1],[2,0,3,0],[0,1,2,0],[0,0,2,0],[2,3,2,0],[3,4,2,0],[1,5,2,0],[3,1,2,1],[5,3,2,1],[3,5,2,0],[1,2,2,1],[5,0,3,1]]},{"min":13,"cars":[[2,1,2,1],[1,4,3,0],[0,2,2,1],[5,3,2,1],[2,5,2,0],[3,2,2,1],[4,2,2,0],[3,1,2,0],[4,3,2,1],[0,1,2,0],[1,3,2,0],[5,0,2,1],[3,0,2,0]]},{"min":14,"cars":[[2,0,2,1],[0,3,2,1],[1,5,2,0],[4,5,2,0],[2,2,3,0],[4,4,2,0],[5,1,3,1],[3,4,2,1],[1,2,3,1],[3,0,2,0]]},{"min":14,"cars":[[2,1,2,1],[1,4,2,0],[5,3,3,1],[5,1,2,1],[3,4,2,0],[2,3,2,0],[0,3,2,0],[0,4,2,1],[2,0,2,0],[2,5,3,0],[0,2,2,0],[1,0,2,1],[4,0,2,1]]},{"min":15,"cars":[[2,1,2,1],[4,3,2,1],[1,4,2,1],[0,1,2,0],[3,1,2,1],[4,5,2,0],[4,1,2,1],[5,3,2,1],[2,0,2,0],[2,4,2,0],[0,0,2,0],[1,2,2,1],[2,3,2,0],[0,3,2,1],[5,1,2,1]]},{"min":15,"cars":[[2,1,2,1],[3,3,2,1],[1,4,2,0],[3,0,2,1],[2,5,3,0],[1,0,2,0],[5,2,2,1],[1,3,2,0],[3,2,2,0],[0,2,2,1],[4,3,2,1],[1,1,2,1],[4,1,2,0],[0,0,2,1]]},{"min":16,"cars":[[2,1,2,1],[4,3,3,1],[3,1,2,0],[2,3,2,0],[5,1,2,1],[1,5,3,0],[5,3,3,1],[1,4,2,0],[1,2,2,1],[0,0,2,1],[4,0,2,0],[3,2,2,0],[1,0,2,1]]}],"hard":[{"min":15,"cars":[[2,0,2,1],[2,2,2,0],[1,4,2,0],[2,3,2,0],[5,0,2,1],[3,4,2,0],[1,2,2,1],[0,1,2,1],[4,2,2,0],[0,0,2,0]]},{"min":16,"cars":[[2,0,2,1],[4,4,2,1],[4,3,2,0],[3,0,2,1],[2,3,2,0],[4,0,2,0],[5,1,2,1],[0,2,3,1],[1,2,2,0],[4,1,2,1],[0,5,2,0]]},{"min":17,"cars":[[2,0,2,1],[1,2,2,0],[3,0,2,1],[4,4,2,0],[1,4,2,0],[5,2,2,1],[0,1,2,0],[2,5,2,0],[0,2,3,1],[4,0,2,0],[4,1,2,1],[0,5,2,0],[3,3,2,1]]},{"min":18,"cars":[[2,0,2,1],[1,4,2,0],[0,1,2,1],[2,3,2,0],[3,0,2,0],[0,3,2,1],[4,2,2,1],[2,5,3,0],[1,2,3,0],[4,1,2,0]]},{"min":19,"cars":[[2,0,2,1],[3,1,2,0],[0,0,2,0],[1,4,2,0],[5,3,2,1],[1,3,3,0],[3,4,2,1],[1,2,2,0],[3,2,2,0],[5,1,2,1],[0,4,2,1],[4,5,2,0],[3,0,3,0]]},{"min":20,"cars":[[2,0,2,1],[3,1,2,0],[1,5,3,0],[1,3,2,0],[1,2,2,0],[4,4,2,1],[5,1,2,1],[3,2,2,0],[0,3,3,1],[3,3,2,1],[4,0,2,0]]},{"min":21,"cars":[[2,1,2,1],[0,0,3,1],[3,2,3,1],[0,5,2,0],[0,4,3,0],[4,2,2,0],[4,3,2,1],[0,3,2,0],[3,5,2,0],[2,0,3,0]]},{"min":22,"cars":[[2,1,2,1],[3,1,2,0],[0,0,2,1],[1,0,2,0],[4,3,2,1],[3,5,2,0],[3,2,2,0],[0,3,2,0],[1,5,2,0],[0,2,2,0],[5,2,2,1],[0,4,3,0],[5,4,2,1]]},{"min":25,"cars":[[2,0,2,1],[2,4,3,0],[5,3,2,1],[4,1,2,1],[0,2,2,1],[1,2,2,0],[0,1,2,0],[3,3,2,0],[4,5,2,0],[2,5,2,0],[1,4,2,1],[3,1,2,1],[3,0,2,0],[0,4,2,1]]},{"min":28,"cars":[[2,1,2,1],[0,0,3,1],[0,3,2,1],[2,3,2,0],[2,5,2,0],[5,3,3,1],[2,4,2,0],[5,1,2,1],[3,2,2,0],[3,0,2,1],[4,0,2,0],[0,5,2,0],[1,2,2,1],[4,3,2,1]]},{"min":23,"cars":[[2,0,2,1],[2,2,3,0],[5,1,2,1],[4,0,2,0],[0,2,3,1],[3,0,2,1],[0,5,2,0],[2,4,2,0],[3,3,2,0],[4,4,2,1],[5,3,2,1],[2,5,2,0],[0,1,2,0]]},{"min":24,"cars":[[2,2,2,1],[1,4,2,0],[0,3,3,1],[4,4,2,1],[4,2,2,0],[5,3,2,1],[1,0,2,1],[3,0,2,0],[0,2,2,0],[3,3,2,0],[1,5,2,0],[3,4,2,1],[2,1,2,0]]},{"min":25,"cars":[[2,0,2,1],[2,5,3,0],[4,3,2,1],[3,3,2,1],[0,0,3,1],[4,2,2,0],[0,3,2,0],[0,5,2,0],[5,4,2,1],[2,2,2,0],[4,0,2,0],[1,1,2,1]]},{"min":26,"cars":[[2,1,2,1],[1,2,2,1],[4,3,2,0],[0,4,2,1],[3,2,3,0],[0,0,2,1],[2,3,2,0],[1,5,2,0],[4,4,2,1],[4,0,2,0],[3,4,2,1],[5,4,2,1]]},{"min":27,"cars":[[2,2,2,1],[0,4,3,0],[0,0,3,0],[2,1,3,0],[3,2,2,1],[5,0,2,1],[4,2,2,0],[4,4,2,1],[2,5,2,0],[5,3,2,1],[1,1,2,1],[0,5,2,0],[0,1,3,1]]},{"min":28,"cars":[[2,0,2,1],[3,2,2,0],[5,4,2,1],[4,0,2,0],[4,4,2,1],[2,5,2,0],[4,3,2,0],[0,1,3,1],[3,3,2,1],[1,3,2,0],[1,1,2,1],[0,5,2,0]]},{"min":29,"cars":[[2,2,2,1],[0,0,3,1],[0,5,3,0],[4,3,2,1],[4,2,2,0],[2,0,3,0],[1,4,3,0],[5,3,2,1],[3,1,2,1],[1,1,2,0],[0,3,2,0],[5,0,2,1]]},{"min":31,"cars":[[2,2,2,1],[0,0,3,1],[4,3,2,1],[4,2,2,0],[1,4,3,0],[5,3,2,1],[0,3,2,0],[5,0,2,1],[1,1,2,0],[2,0,3,0],[4,5,2,0],[1,5,2,0]]},{"min":33,"cars":[[2,1,2,1],[4,2,2,0],[0,1,2,0],[0,0,3,0],[4,3,2,1],[1,4,3,0],[0,4,2,1],[5,3,2,1],[1,3,2,0],[3,2,2,1],[5,0,2,1],[0,2,2,1],[1,5,3,0]]},{"min":36,"cars":[[2,0,2,1],[1,3,3,0],[3,0,2,1],[1,4,2,1],[4,1,3,1],[5,2,2,1],[4,4,2,0],[4,5,2,0],[2,5,2,0],[0,1,2,1],[1,2,2,0],[4,0,2,0],[2,4,2,0]]}]};
const DIFF_NAME = {normal:'보통', hard:'어려움', both:'보통 + 어려움'};
const N = 6, STUCK_SEC = 300;
// 자동차 색과 이름 (교과서처럼 "○○ 자동차를 ○쪽으로 ○칸 밀기"로 말할 수 있게)
const PAINT = [['#f1b40c','노란'],['#0e5dc7','파란'],['#289d40','초록'],['#683894','보라'],['#f57792','분홍'],['#058688','청록'],['#f87013','주황'],['#878485','회색'],['#9bd31f','연두'],['#a71f61','자주'],['#2a3c6c','남색'],['#8a4729','갈색'],['#5fbae8','하늘색']];
const RED = ['#de2f27','빨간'];   // 빨간 자동차만 가장 진하게
const paint = i => i===0 ? RED : PAINT[(i-1)%PAINT.length];
const carName = (car,i) => `${paint(i)[1]} ${car.len===3?'트럭':'자동차'}`;
const josa = (w,a,b) => { const c=w.charCodeAt(w.length-1)-0xAC00; return w+(c>=0&&c<11172&&c%28?a:b); };
const carObj = (car,i) => josa(carName(car,i),'을','를');
const dirWord = (h,step) => h ? (step>0?'오른쪽':'왼쪽') : (step>0?'아래쪽':'위쪽');

/* ---------------- 공통 유틸 ---------------- */
const $ = s => document.querySelector(s);
const fmt = sec => { sec = Math.max(0, Math.round(sec||0)); const m = Math.floor(sec/60), s = sec%60; return m>=60 ? `${Math.floor(m/60)}:${String(m%60).padStart(2,'0')}:${String(s).padStart(2,'0')}` : `${m}:${String(s).padStart(2,'0')}`; };
const key = (d,i) => `${d}_${i+1}`;
function go(name){
  const next=$('#s-'+name), cur=document.querySelector('.screen.on'); if(!next) return;
  const anim = cur && cur!==next && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const w=$('#wipe'); if(anim){ w.className='cover'; }
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('on')); next.classList.add('on'); window.scrollTo(0,0);
  if(anim) requestAnimationFrame(()=>requestAnimationFrame(()=>{ w.className='reveal'; clearTimeout(go._t); go._t=setTimeout(()=>{ w.className=''; },460); }));
  onScreen(name);
}
function toast(msg){ const t=$('#toast'); t.textContent=msg; t.style.display='block'; clearTimeout(toast._t); toast._t=setTimeout(()=>t.style.display='none',2400); }
function esc(s){ return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
const tsMs = t => t ? (t.toMillis ? t.toMillis() : (t.seconds ? t.seconds*1000 : +t)) : 0;
const rnd = n => Math.floor(Math.random()*n);
const pick = a => a[rnd(a.length)];
function shuffle(a){ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=rnd(i+1); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function shade(hex,p){ const n=parseInt(hex.slice(1),16); let r=n>>16,g=n>>8&255,b=n&255; const f=v=>Math.max(0,Math.min(255,Math.round(p<0?v*(1+p):v+(255-v)*p))); return '#'+[f(r),f(g),f(b)].map(v=>v.toString(16).padStart(2,'0')).join(''); }
const store = { get(k,d){ try{ const v=localStorage.getItem(k); return v==null?d:JSON.parse(v); }catch(e){ return d; } }, set(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} } };

/* ---------------- 소리 (Web Audio로 직접 합성) ---------------- */
const SND = { ctx:null, on: store.get('rh_sound', true), eng:null };
function actx(){
  if(!SND.ctx){ const C=window.AudioContext||window.webkitAudioContext; if(!C) return null; SND.ctx=new C(); }
  if(SND.ctx.state==='suspended') SND.ctx.resume();
  return SND.ctx;
}
function ac(){ return SND.on ? actx() : null; }
function toggleSound(){ SND.on=!SND.on; store.set('rh_sound',SND.on); renderToggles(); if(!SND.on) engineStop(); }
function noiseBuf(c,dur){ const b=c.createBuffer(1,c.sampleRate*dur,c.sampleRate), d=b.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1; return b; }
function engineStart(){
  const c=ac(); if(!c||SND.eng) return;
  const o=c.createOscillator(), o2=c.createOscillator(), f=c.createBiquadFilter(), g=c.createGain();
  o.type='sawtooth'; o2.type='square'; o.frequency.value=58; o2.frequency.value=29;
  f.type='lowpass'; f.frequency.value=420; g.gain.value=0;
  o.connect(f); o2.connect(f); f.connect(g); g.connect(c.destination);
  o.start(); o2.start(); g.gain.linearRampToValueAtTime(0.05,c.currentTime+0.08);
  SND.eng={o,o2,f,g};
}
function engineSet(speed){ const e=SND.eng; if(!e) return; const c=SND.ctx, t=c.currentTime, s=Math.min(Math.abs(speed),12);
  e.o.frequency.setTargetAtTime(58+s*9,t,0.05); e.o2.frequency.setTargetAtTime(29+s*4.5,t,0.05); e.f.frequency.setTargetAtTime(420+s*70,t,0.05); e.g.gain.setTargetAtTime(0.045+s*0.004,t,0.05); }
function engineStop(){ const e=SND.eng; if(!e) return; SND.eng=null; const t=SND.ctx.currentTime; e.g.gain.setTargetAtTime(0,t,0.05); e.o.stop(t+0.3); e.o2.stop(t+0.3); }
function sClick(){ const c=ac(); if(!c) return; const t=c.currentTime, o=c.createOscillator(), g=c.createGain(); o.type='triangle'; o.frequency.setValueAtTime(520,t); o.frequency.exponentialRampToValueAtTime(260,t+0.08); g.gain.setValueAtTime(0.12,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.12); o.connect(g).connect(c.destination); o.start(t); o.stop(t+0.13); }
function sThud(){ const c=ac(); if(!c) return; const t=c.currentTime, o=c.createOscillator(), g=c.createGain(); o.type='sine'; o.frequency.setValueAtTime(150,t); o.frequency.exponentialRampToValueAtTime(45,t+0.18); g.gain.setValueAtTime(0.35,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.25); o.connect(g).connect(c.destination); o.start(t); o.stop(t+0.26);
  const n=c.createBufferSource(), ng=c.createGain(), nf=c.createBiquadFilter(); n.buffer=noiseBuf(c,0.12); nf.type='lowpass'; nf.frequency.value=900; ng.gain.setValueAtTime(0.18,t); ng.gain.exponentialRampToValueAtTime(0.001,t+0.1); n.connect(nf).connect(ng).connect(c.destination); n.start(t); }
function sVroom(){ // 부릉부릉!
  const c=ac(); if(!c) return; const t=c.currentTime;
  const out=c.createGain(); out.gain.value=0.0001; out.connect(c.destination);
  const f=c.createBiquadFilter(); f.type='lowpass'; f.Q.value=6; f.connect(out);
  const o1=c.createOscillator(), o2=c.createOscillator(); o1.type='sawtooth'; o2.type='sawtooth';
  const lfo=c.createOscillator(), lg=c.createGain(); lfo.type='square'; lfo.frequency.value=26; lg.gain.value=0.11; lfo.connect(lg).connect(out.gain);
  o1.connect(f); o2.connect(f);
  const rev=[[0,42],[0.22,125],[0.45,62],[0.75,150],[1.05,70],[1.45,190],[2.2,80]];
  rev.forEach(([dt,hz])=>{ o1.frequency.linearRampToValueAtTime(hz,t+dt); o2.frequency.linearRampToValueAtTime(hz*1.505,t+dt); f.frequency.linearRampToValueAtTime(hz*7,t+dt); });
  [[0,0.0001],[0.06,0.22],[0.4,0.14],[0.5,0.24],[1.0,0.16],[1.1,0.26],[1.8,0.18],[2.3,0.0001]].forEach(([dt,v])=>out.gain.linearRampToValueAtTime(v,t+dt));
  [o1,o2,lfo].forEach(o=>{ o.start(t); o.stop(t+2.35); });
}
function sChime(ok){ const c=ac(); if(!c) return; const t=c.currentTime; (ok?[523,659,784,1047]:[392,311]).forEach((hz,i)=>{ const o=c.createOscillator(), g=c.createGain(); o.type=ok?'triangle':'sine'; o.frequency.value=hz; const s=t+i*0.09; g.gain.setValueAtTime(0.0001,s); g.gain.linearRampToValueAtTime(0.16,s+0.02); g.gain.exponentialRampToValueAtTime(0.001,s+0.35); o.connect(g).connect(c.destination); o.start(s); o.stop(s+0.4); }); }

/* ---------------- 자동차 그림 (img/car_*.webp, 나무 장난감) ---------------- */
const TILT=Math.cos(38*Math.PI/180), CM=0.16, CTOP=0.44;      // 비스듬히 본 판의 세로 비율, 그림 여백(칸)
const carImg=(i,car,view)=>`img/car_${i===0?'red':(i-1)%PAINT.length}_${car.h?'h':'v'}${car.len}_${view}.webp`;
const isTilt=()=>VIEW==='3d', KY=()=>isTilt()?TILT:1;

/* ---------------- Firebase ---------------- */
const FB_READY = !!(FIREBASE_CONFIG.apiKey && FIREBASE_CONFIG.projectId && window.firebase);
let auth=null, db=null;
if (FB_READY){ firebase.initializeApp(FIREBASE_CONFIG); auth=firebase.auth(); db=firebase.firestore(); }
else { $('#cfgWarn1').style.display='block'; $('#cfgWarn2').style.display='block'; $('#jBtn').disabled=true; }
const ERR = {
  'auth/invalid-email':'이메일 형식이 올바르지 않아요.','auth/missing-password':'비밀번호를 입력해 주세요.',
  'auth/weak-password':'비밀번호는 6자 이상이어야 해요.','auth/email-already-in-use':'이미 가입된 이메일이에요. 로그인해 주세요.',
  'auth/invalid-credential':'이메일 또는 비밀번호가 맞지 않아요.','auth/wrong-password':'이메일 또는 비밀번호가 맞지 않아요.',
  'auth/user-not-found':'가입되지 않은 이메일이에요.','auth/too-many-requests':'시도가 너무 많아요. 잠시 후 다시 해 주세요.',
  'auth/operation-not-allowed':'Firebase에서 이 로그인 방식이 꺼져 있어요. (설정 안내 참고)','auth/unauthorized-domain':'이 주소가 Firebase 승인 도메인에 없어요. (설정 안내 참고)',
  'permission-denied':'권한이 없어요. 보안 규칙을 확인해 주세요.'
};
const errMsg = e => ERR[e?.code] || (e?.message || '오류가 났어요.');
const SV = () => firebase.firestore.FieldValue.serverTimestamp();

/* ---------------- 교사 ---------------- */
let teacher=null, roomsUnsub=null, dashUnsub=null, roomUnsub=null, curRoom=null, students=[], dashTick=null;

$('#teacherEnter').onclick = () => { if(auth&&auth.currentUser&&!auth.currentUser.isAnonymous) enterTeacher(auth.currentUser); else go('t-login'); };
async function teacherLogin(){ if(!FB_READY) return; $('#tErr').textContent='';
  try{ const c=await auth.signInWithEmailAndPassword($('#tEmail').value.trim(),$('#tPw').value); enterTeacher(c.user); }catch(e){ $('#tErr').textContent=errMsg(e); } }
async function teacherSignup(){ if(!FB_READY) return; $('#tErr').textContent='';
  try{ const c=await auth.createUserWithEmailAndPassword($('#tEmail').value.trim(),$('#tPw').value); enterTeacher(c.user); }catch(e){ $('#tErr').textContent=errMsg(e); } }
async function resetPw(){ if(!FB_READY) return; const em=$('#tEmail').value.trim(); if(!em){ $('#tErr').textContent='이메일을 먼저 입력해 주세요.'; return; }
  try{ await auth.sendPasswordResetEmail(em); $('#tErr').textContent=''; toast('비밀번호 재설정 메일을 보냈어요.'); }catch(e){ $('#tErr').textContent=errMsg(e); } }
async function logout(){ cleanupTeacher(); if(auth) await auth.signOut(); go('home'); }
function cleanupTeacher(){ [roomsUnsub,dashUnsub,roomUnsub].forEach(u=>u&&u()); roomsUnsub=dashUnsub=roomUnsub=null; clearInterval(dashTick); }

function enterTeacher(user){
  teacher=user; $('#tWho').textContent=user.email; go('t-home');
  roomsUnsub && roomsUnsub();
  roomsUnsub = db.collection('rooms').where('teacherUid','==',user.uid).onSnapshot(snap=>{
    const rooms = snap.docs.map(d=>d.data()).sort((a,b)=>tsMs(b.createdAt)-tsMs(a.createdAt));
    const el=$('#roomList');
    if(!rooms.length){ el.innerHTML='<div class="empty">아직 만든 수업방이 없어요.</div>'; return; }
    el.innerHTML = rooms.map(r=>`<div class="room ${r.active?'':'closed'}">
      <div class="pin">${esc(r.pin)}</div>
      <div class="meta"><b>${esc(r.title)}</b><span class="muted">${DIFF_NAME[r.difficulty]}, 퀴즈 ${r.quiz===false?'없음':'있음'}, ${r.active?'진행 중':'종료'} (${new Date(tsMs(r.createdAt)||Date.now()).toLocaleDateString('ko-KR')})</span></div>
      <button class="btn green sm" onclick="openDash('${r.pin}')">열어 보기</button>
      <button class="textbtn" onclick="deleteRoom('${r.pin}')">삭제</button></div>`).join('');
  }, e=>{ $('#roomList').innerHTML=`<div class="empty">${esc(errMsg(e))}</div>`; });
}
async function createRoom(){
  $('#rErr').textContent='';
  const title=$('#rTitle').value.trim()||'평면도형의 이동 - 밀기', difficulty=$('#rDiff').value, quiz=$('#rQuiz').checked;
  try{
    let pin=null;
    for(let i=0;i<10&&!pin;i++){ const p=String(100000+rnd(900000)); const s=await db.collection('rooms').doc(p).get(); if(!s.exists) pin=p; }
    if(!pin) throw new Error('핀 번호를 만들지 못했어요. 다시 눌러 주세요.');
    await db.collection('rooms').doc(pin).set({pin,title,difficulty,quiz,teacherUid:teacher.uid,active:true,createdAt:SV()});
    $('#rTitle').value=''; openDash(pin);
  }catch(e){ $('#rErr').textContent=errMsg(e); }
}
async function deleteRoom(pin){
  if(!confirm(`수업방 ${pin}과 학생 기록을 모두 삭제할까요? 되돌릴 수 없어요.`)) return;
  try{ const ss=await db.collection('rooms').doc(pin).collection('students').get();
    const b=db.batch(); ss.docs.forEach(d=>b.delete(d.ref)); b.delete(db.collection('rooms').doc(pin)); await b.commit(); toast('삭제했어요.'); }
  catch(e){ toast(errMsg(e)); }
}
function openDash(pin){
  go('t-room'); students=[]; renderDash();
  roomUnsub && roomUnsub(); dashUnsub && dashUnsub();
  roomUnsub = db.collection('rooms').doc(pin).onSnapshot(s=>{
    if(!s.exists){ leaveDash(); return; }
    curRoom=s.data();
    $('#dTitle').textContent=curRoom.title; $('#dPin').textContent=curRoom.pin;
    $('#dDiff').textContent=curRoom.active?DIFF_NAME[curRoom.difficulty]:'종료한 수업';
    $('#dToggle').textContent=curRoom.active?'수업 종료':'수업 다시 열기';
    $('#dToggle').className='btn sm '+(curRoom.active?'red':'green');
    $('#dQuiz').textContent= curRoom.quiz===false ? '퀴즈 켜기' : '퀴즈 끄기';
    renderDash();
  });
  dashUnsub = db.collection('rooms').doc(pin).collection('students').onSnapshot(snap=>{
    students = snap.docs.map(d=>({id:d.id, ...d.data()})); renderDash();
  }, e=>toast(errMsg(e)));
  clearInterval(dashTick); dashTick=setInterval(renderDash,5000);
}
function leaveDash(){ roomUnsub&&roomUnsub(); dashUnsub&&dashUnsub(); roomUnsub=dashUnsub=null; clearInterval(dashTick); curRoom=null; go('t-home'); }
async function toggleRoom(){ if(!curRoom) return; try{ await db.collection('rooms').doc(curRoom.pin).update({active:!curRoom.active}); }catch(e){ toast(errMsg(e)); } }
async function toggleQuiz(){ if(!curRoom) return; try{ await db.collection('rooms').doc(curRoom.pin).update({quiz: curRoom.quiz===false}); }catch(e){ toast(errMsg(e)); } }

function roomDiffs(r){ return r.difficulty==='both'?['normal','hard']:[r.difficulty]; }
function studentStats(st){
  const diffs = curRoom?roomDiffs(curRoom):['normal'];
  const res = st.results||{}, qz = st.quiz||{};
  let cleared=0,total=0,sumSec=0,sumMin=0,sumMoves=0;
  diffs.forEach(d=>LEVELS[d].forEach((_,i)=>{ total++; const r=res[key(d,i)]; if(r){cleared++; sumSec+=r.sec; sumMin+=r.min; sumMoves+=r.moves;} }));
  const qv=Object.values(qz).map(qStat), qOk=qv.reduce((a,v)=>a+v.c,0), qNum=qv.reduce((a,v)=>a+v.n,0);
  const cur = st.current;
  const curSec = cur && cur.startAt && !(res[key(cur.diff,cur.idx)]) ? (Date.now()-tsMs(cur.startAt))/1000 : 0;
  return {cleared,total,sumSec,eff: sumMoves? Math.round(sumMin/sumMoves*100):null, curSec, stuck: curSec>=STUCK_SEC, done: cleared===total, qOk, qN:qNum};
}
function renderDash(){
  if(!$('#s-t-room').classList.contains('on')) return;
  const rows = students.map(s=>({s, x:studentStats(s)})).sort((a,b)=> b.x.cleared-a.x.cleared || a.x.sumSec-b.x.sumSec);
  const qN=rows.reduce((a,r)=>a+r.x.qN,0), qOk=rows.reduce((a,r)=>a+r.x.qOk,0), stuck=rows.filter(r=>r.x.stuck).length, done=rows.filter(r=>r.x.done).length;
  const line=$('#dLine'), tb=$('#dBody');
  if(!rows.length){ line.textContent=''; tb.innerHTML='<div class="empty">핀 번호를 알려 주면 학생들의 자동차가 여기에 나타나요.</div>'; return; }
  line.innerHTML=`<b>${rows.length}명</b>이 달리는 중, 평균 <b>${(rows.reduce((a,r)=>a+r.x.cleared,0)/rows.length).toFixed(1)}단계</b> 통과${qN?`, 퀴즈 정답률 <b id="sumQuiz">${Math.round(qOk/qN*100)}%</b>`:''}${done?`, 모두 통과 <b>${done}명</b>`:''}${stuck?`. <mark>${stuck}명은 도움이 필요해 보여요</mark>`:''}`;
  tb.innerHTML = rows.map(({s,x})=>{
    const c=s.current; const now = x.done?'모두 통과': c? `${DIFF_NAME[c.diff]} ${c.idx+1}단계`:'단계 고르는 중';
    let hue=0; for(const ch of String(s.id)) hue=(hue*31+ch.charCodeAt(0))%PAINT.length;
    return `<button class="lanerow ${x.stuck?'stuck':''}" onclick="showDetail('${esc(s.id)}')">
      <span class="nick">${esc(s.nickname)}</span>
      <span class="lane"><img src="img/car_${hue}_h2_top.webp" alt="" style="left:calc((100% - 74px)*${(x.cleared/x.total).toFixed(3)})"></span>
      <span class="facts"><b>${x.cleared}/${x.total}</b> ${now}${x.curSec?` ${fmt(x.curSec)}째`:''}${x.stuck?'<img src="img/cone_oops.webp" alt="도움 필요">':''}<small>${fmt(x.sumSec)}${x.eff==null?'':`, 효율 ${x.eff}%`}${x.qN?`, 퀴즈 ${x.qOk}/${x.qN}`:''}</small></span></button>`;
  }).join('');
}
function quizCell(q){ const st=qStat(q); const list = Array.isArray(q.items) ? q.items : [{type:q.type,ok:!!q.ok}];
  return `<b>${st.c} / ${st.n}</b> <span class="muted" style="white-space:normal">${list.map(it=>(it.ok?'<i class="qm ok"></i>':'<i class="qm no"></i>')+esc(QUIZ_LABEL[it.type]||'')).join(', ')}</span>`; }
function showDetail(id){
  const s=students.find(v=>v.id===id); if(!s) return;
  $('#xTitle').textContent=`${s.nickname} 학생의 기록`;
  const res=s.results||{}, qz=s.quiz||{}; let html='';
  roomDiffs(curRoom).forEach(d=>LEVELS[d].forEach((L,i)=>{ const k=key(d,i), r=res[k], q=qz[k];
    html+=`<tr><td>${DIFF_NAME[d]} ${i+1}</td><td>${r?fmt(r.sec):'-'}</td><td>${r?r.moves:'-'}</td><td>${L.min}</td><td>${r?Math.round(L.min/r.moves*100)+'%':'-'}</td><td>${q?quizCell(q):'-'}</td></tr>`; }));
  $('#xBody').innerHTML=html;
  $('#xDel').onclick=async()=>{ if(!confirm(`${s.nickname} 학생의 기록을 삭제할까요?`)) return;
    try{ await db.collection('rooms').doc(curRoom.pin).collection('students').doc(id).delete(); $('#detailBox').classList.remove('on'); }catch(e){ toast(errMsg(e)); } };
  $('#detailBox').classList.add('on');
}
function exportCSV(){
  if(!curRoom) return;
  const diffs=roomDiffs(curRoom);
  const head=['별명','통과 단계','전체 단계','총 걸린 시간(초)','밀기 효율(%)','퀴즈 정답 수','퀴즈 푼 문제 수'];
  diffs.forEach(d=>LEVELS[d].forEach((_,i)=>head.push(`${DIFF_NAME[d]}${i+1} 시간(초)`,`${DIFF_NAME[d]}${i+1} 밀기`,`${DIFF_NAME[d]}${i+1} 퀴즈`)));
  const lines=[head];
  students.forEach(s=>{ const x=studentStats(s); const row=[s.nickname,x.cleared,x.total,Math.round(x.sumSec),x.eff??'',x.qOk,x.qN];
    diffs.forEach(d=>LEVELS[d].forEach((_,i)=>{ const k=key(d,i), r=(s.results||{})[k], q=(s.quiz||{})[k]; row.push(r?r.sec:'',r?r.moves:'',q?(st=>`${st.c}/${st.n}문제`)(qStat(q)):''); })); lines.push(row); });
  const csv='﻿'+lines.map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(',')).join('\r\n');
  const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));
  a.download=`러시아워_${curRoom.title}_${curRoom.pin}.csv`; a.click();
}

/* ---------------- 학생 ---------------- */
let S = {mode:null, pin:null, nickname:null, uid:null, diffs:['normal','hard'], diff:'normal', results:{}, quiz:{}, quizOn:true, roomUnsub:null, roomActive:true};

function startPractice(){
  S={...S, mode:'practice', pin:null, nickname:null, diffs:['normal','hard'], diff:'normal',
     results:store.get('rh_practice',{}), quiz:store.get('rh_quiz',{}), quizOn:store.get('rh_quizOn',true)};
  $('#lTitle').textContent='혼자 연습'; $('#lWho').textContent='';
  $('#lQuizNote').innerHTML=`<label class="tick"><input type="checkbox" ${S.quizOn?'checked':''} onchange="S.quizOn=this.checked;store.set('rh_quizOn',S.quizOn)"><span>퀴즈 풀기</span></label>`;
  renderLevels(); go('levels');
}
async function joinRoom(){
  $('#jErr').textContent='';
  const pin=$('#jPin').value.replace(/\D/g,''), nick=$('#jNick').value.trim();
  if(pin.length!==6){ $('#jErr').textContent='핀 번호 6자리를 입력해 주세요.'; return; }
  if(!nick){ $('#jErr').textContent='별명을 입력해 주세요.'; return; }
  $('#jBtn').disabled=true;
  try{
    if(!auth.currentUser || !auth.currentUser.isAnonymous){ if(auth.currentUser) await auth.signOut(); await auth.signInAnonymously(); }
    const uid=auth.currentUser.uid;
    const rs=await db.collection('rooms').doc(pin).get();
    if(!rs.exists) throw {message:'그런 핀 번호의 수업방이 없어요. 다시 확인해 주세요.'};
    const room=rs.data(); if(!room.active) throw {message:'이 수업은 종료되었어요.'};
    const ref=db.collection('rooms').doc(pin).collection('students').doc(uid);
    const me=await ref.get(); const prev = me.exists ? me.data() : null;   // 같은 기기로 다시 들어오면 이어서
    await ref.set({nickname:nick, lastActive:SV(), ...(prev?{}:{results:{},quiz:{},joinedAt:SV()})},{merge:true});
    const diffs=roomDiffs(room);
    S={...S, mode:'class', pin, nickname:nick, uid, diffs, diff:diffs[0], results:(prev&&prev.results)||{}, quiz:(prev&&prev.quiz)||{}, quizOn:room.quiz!==false, roomActive:true};
    S.roomUnsub && S.roomUnsub();
    S.roomUnsub = db.collection('rooms').doc(pin).onSnapshot(s=>{ if(!s.exists){S.roomActive=false;return;} const d=s.data(); const was=S.roomActive; S.roomActive=d.active; S.quizOn=d.quiz!==false; if(was&&!d.active) toast('선생님이 수업을 종료했어요. 이제 기록이 저장되지 않아요.'); });
    $('#lTitle').textContent=room.title; $('#lWho').textContent=nick; $('#lQuizNote').textContent='';
    renderLevels(); go('levels');
  }catch(e){ $('#jErr').textContent=errMsg(e); }
  finally{ $('#jBtn').disabled=false; }
}
function exitLevels(){ if(S.mode==='class'){ S.roomUnsub&&S.roomUnsub(); S.roomUnsub=null; } go('s-choose'); }
const stars = (min,moves) => moves<=min?3 : moves<=Math.ceil(min*1.5)?2 : 1;

/* ---------------- 게임 ---------------- */
let G=null, timer=null, VIEW=store.get('rh_view','2d');
function freshCars(diff,idx){ return LEVELS[diff][idx].cars.map(c=>({r:c[0],c:c[1],len:c[2],h:!!c[3]})); }
function startLevel(diff,idx){
  const L=LEVELS[diff][idx];
  G={diff, idx, min:L.min, cars:freshCars(diff,idx), moves:0, hist:[], log:[], start:Date.now(), won:false};
  $('#gTitle').textContent=`${idx+1}단계`; $('#gDiff').textContent=DIFF_NAME[diff]; $('#gPlate').className='sign'+(diff==='hard'?' redsign':'');
  $('#gMin').textContent=L.min; $('#gMoves').textContent=0; $('#movesChip').classList.remove('over'); clearTimeout(moodT);
  setTip('빨간 자동차를 출구로!','idle'); renderLog();
  go('game'); applyView(); tick(); clearInterval(timer); timer=setInterval(tick,500);
  showBanner(diff,idx,L.min); sWhistle(); const g0=G; setTimeout(()=>{ if(G===g0) maybeTutorial(); },1500);
  if(S.mode==='class' && S.roomActive){
    db.collection('rooms').doc(S.pin).collection('students').doc(S.uid).set({current:{diff,idx,startAt:SV()},lastActive:SV()},{merge:true}).catch(()=>{});
  }
}
function tick(){ if(G&&!G.won) $('#gTime').textContent=fmt((Date.now()-G.start)/1000); }
function backToLevels(){ clearInterval(timer); engineStop(); killTutorial(); hideBanner(); renderLevels(); go('levels'); }
function nextLevel(){
  const L=LEVELS[G.diff];
  if(G.idx+1<L.length) startLevel(G.diff,G.idx+1);
  else { const di=S.diffs.indexOf(G.diff); if(di+1<S.diffs.length){ S.diff=S.diffs[di+1]; startLevel(S.diff,0);} else backToLevels(); }
}
function setView(v){ VIEW=v; store.set('rh_view',v); applyView(); }
function applyView(){
  $('#s-game').classList.toggle('tilt',isTilt()); $('#viewBtn').textContent=isTilt()?'위에서 보기':'비스듬히 보기';
  if(G) drawBoard();
}
function setTip(html,mood){ const t=$('#moveTip'); t.innerHTML=html; t.classList.remove('pop'); void t.offsetWidth; t.classList.add('pop'); if(mood) setMood(mood); }
function renderLog(){
  const el=$('#moveLog');
  if(!G||!G.log.length){ el.innerHTML=''; return; }
  el.innerHTML='<h3>밀기 기록</h3>'+G.log.map((m,n)=>`<div><span class="no">${n+1}</span><i style="background:${paint(m.i)[0]}"></i>${m.undo?'<span class="muted">되돌리기</span>':`${carObj(G.cars[m.i],m.i)} ${dirWord(G.cars[m.i].h,m.step)}으로 ${Math.abs(m.step)}칸`}</div>`).join('');
  el.scrollTop=el.scrollHeight;
}

const cellSize = () => $('#board').clientWidth/N;
function drawBoard(){
  const b=$('#board'), cs=cellSize(), ky=KY(), view=isTilt()?'tilt':'top'; b.innerHTML=''; tutEl=null;
  [[0,0],[N,0],[N,N],[0,N]].forEach(([x,y],k)=>{ const m=document.createElement('div'); m.className='corner'; m.id='cn'+k; m.style.left=x*cs+'px'; m.style.top=y*cs*ky+'px'; b.appendChild(m); });
  const bm=document.createElement('div'); bm.className='boom'+(G.won?' open':''); bm.id='boom'; b.appendChild(bm);
  G.cars.forEach((car,i)=>{
    const el=document.createElement('div'); el.className='car'; el.dataset.i=i;
    const W=car.h?car.len:1, H=(car.h?1:car.len)*ky, up=isTilt()?CTOP:CM;
    el.innerHTML=`<div class="lift"><img draggable="false" alt="" src="${carImg(i,car,view)}" style="left:${-CM*cs}px;top:${-up*cs}px;width:${(W+2*CM)*cs}px;height:${(H+up+CM)*cs}px"></div>`;
    place(el,car); b.appendChild(el);
    el.addEventListener('pointerdown',e=>dragStart(e,i,el));
  });
}
function place(el,car,offset=0){
  const cs=cellSize(), ky=KY(), r=car.r+(car.h?0:offset);
  el.style.width=(car.h?car.len:1)*cs+'px'; el.style.height=(car.h?1:car.len)*cs*ky+'px';
  el.style.left=(car.c+(car.h?offset:0))*cs+'px'; el.style.top=r*cs*ky+'px';
  el.style.zIndex=10+Math.round((r+(car.h?1:car.len))*4);      // 아래쪽 자동차가 앞에 보이게
}
function grid(except){
  const g=Array.from({length:N},()=>Array(N).fill(-1));
  G.cars.forEach((c,i)=>{ if(i===except) return; for(let k=0;k<c.len;k++) c.h? g[c.r][c.c+k]=i : g[c.r+k][c.c]=i; });
  return g;
}
// 이 자동차가 앞뒤로 밀 수 있는 칸 수와, 막고 있는 것(벽/자동차)
function range(i, cars=G.cars){
  const saved=G.cars; G.cars=cars; const c=cars[i], g=grid(i); G.cars=saved;
  let lo=0, hi=0, loBy='벽', hiBy='벽';
  if(c.h){ while(c.c+lo-1>=0 && g[c.r][c.c+lo-1]<0) lo--; if(c.c+lo-1>=0) loBy=g[c.r][c.c+lo-1];
           while(c.c+c.len+hi<N && g[c.r][c.c+c.len+hi]<0) hi++; if(c.c+c.len+hi<N) hiBy=g[c.r][c.c+c.len+hi]; }
  else   { while(c.r+lo-1>=0 && g[c.r+lo-1][c.c]<0) lo--; if(c.r+lo-1>=0) loBy=g[c.r+lo-1][c.c];
           while(c.r+c.len+hi<N && g[c.r+c.len+hi][c.c]<0) hi++; if(c.r+c.len+hi<N) hiBy=g[c.r+c.len+hi][c.c]; }
  // 빨간 자동차는 출구 쪽으로 나갈 수 있음
  if(i===0 && c.h && c.c+c.len+hi===N) hiBy='출구';
  return {lo,hi,loBy,hiBy};
}

/* 화면 좌표 ↔ 판 좌표 (3D로 기울여도 정확히 끌리도록 원근 변환을 직접 계산) */
function solveH(src,dst){ // src: 판, dst: 화면, 4점
  const A=[],B=[];
  for(let k=0;k<4;k++){ const [x,y]=src[k],[u,v]=dst[k];
    A.push([x,y,1,0,0,0,-u*x,-u*y]); B.push(u); A.push([0,0,0,x,y,1,-v*x,-v*y]); B.push(v); }
  for(let c=0;c<8;c++){ let p=c; for(let r=c+1;r<8;r++) if(Math.abs(A[r][c])>Math.abs(A[p][c])) p=r;
    [A[c],A[p]]=[A[p],A[c]]; [B[c],B[p]]=[B[p],B[c]];
    for(let r=0;r<8;r++){ if(r===c) continue; const f=A[r][c]/A[c][c]; for(let k=c;k<8;k++) A[r][k]-=f*A[c][k]; B[r]-=f*B[c]; } }
  const h=B.map((v,k)=>v/A[k][k]); return [[h[0],h[1],h[2]],[h[3],h[4],h[5]],[h[6],h[7],1]];
}
function inv3(m){ const [a,b,c]=m[0],[d,e,f]=m[1],[g,h,i]=m[2]; const A=e*i-f*h,B=-(d*i-f*g),C=d*h-e*g, det=a*A+b*B+c*C;
  return [[A/det,-(b*i-c*h)/det,(b*f-c*e)/det],[B/det,(a*i-c*g)/det,-(a*f-c*d)/det],[C/det,-(a*h-b*g)/det,(a*e-b*d)/det]]; }
function screenMap(){
  const cs=cellSize(), src=[[0,0],[N*cs,0],[N*cs,N*cs],[0,N*cs]];
  const dst=[0,1,2,3].map(k=>{ const r=$('#cn'+k).getBoundingClientRect(); return [r.left,r.top]; });
  const Hi=inv3(solveH(src,dst));
  return (x,y)=>{ const w=Hi[2][0]*x+Hi[2][1]*y+Hi[2][2]; return [(Hi[0][0]*x+Hi[0][1]*y+Hi[0][2])/w,(Hi[1][0]*x+Hi[1][1]*y+Hi[1][2])/w]; };
}

let D=null;
function dragStart(e,i,el){
  if(G.won || D) return; e.preventDefault(); ac(); killTutorial();
  el.setPointerCapture(e.pointerId); el.classList.remove('anim'); el.classList.add('drag');
  const toB=screenMap(), p=toB(e.clientX,e.clientY);
  D={i,el,toB,p0:p,off:0,last:0,lastT:performance.now(),vel:0,bumped:false,puffT:0,id:e.pointerId,rg:range(i)};
  setLift(el,true,0);
  el.onpointermove=dragMove; el.onpointerup=el.onpointercancel=dragEnd;
  engineStart();
}
function setLift(el,on,vel){
  const lift=el.querySelector('.lift'), car=G.cars[+el.dataset.i], lean=Math.max(-7,Math.min(7,vel*1.4));
  if(!on){ lift.style.transform=''; return; }
  lift.style.transform = isTilt() ? `translateY(${-cellSize()*0.1}px) ${car.h?`rotate(${-lean*.25}deg)`:`skewX(${lean*.15}deg)`}` : `scale(1.05) ${car.h?`skewX(${-lean*.6}deg)`:`skewY(${-lean*.6}deg)`}`;
}
function dragMove(e){
  if(!D||e.pointerId!==D.id) return;
  const c=G.cars[D.i], cs=cellSize(), p=D.toB(e.clientX,e.clientY);
  const want=(c.h? p[0]-D.p0[0] : p[1]-D.p0[1])/cs;
  const off=Math.max(D.rg.lo,Math.min(D.rg.hi,want));
  // 막힌 쪽으로 더 밀면 "쿵!"
  const over = want>D.rg.hi+0.25 ? 1 : want<D.rg.lo-0.25 ? -1 : 0;
  if(over && !D.bumped){ D.bumped=true; bonk(D.i, over>0?D.rg.hi:D.rg.lo, over>0?D.rg.hiBy:D.rg.loBy, over); }
  if(!over) D.bumped=false;
  const now=performance.now(), dt=Math.max(1,now-D.lastT);
  D.vel = D.vel*0.6 + ((off-D.last)/dt*1000)*0.4; D.last=off; D.lastT=now; D.off=off;
  place(D.el,c,off); setLift(D.el,true,D.vel); engineSet(D.vel);
  if(Math.abs(D.vel)>1.2 && now-D.puffT>70){ D.puffT=now; puffAt(c,off,D.vel>0?-1:1); }
}
function puffAt(c,off,side){ // side: -1이면 뒤쪽(왼쪽/위쪽) 끝
  const cs=cellSize(); let x,y;
  if(c.h){ x=(c.c+off+(side<0?0.05:c.len-0.05))*cs; y=(c.r+0.5+(Math.random()-.5)*0.5)*cs; }
  else   { y=(c.r+off+(side<0?0.05:c.len-0.05))*cs; x=(c.c+0.5+(Math.random()-.5)*0.5)*cs; }
  const p=document.createElement('div'); p.className='puff'; p.style.left=x+'px'; p.style.top=y*KY()+'px';
  $('#board').appendChild(p); setTimeout(()=>p.remove(),650);
}
function bonk(i,edgeOff,by,dir){
  const c=G.cars[i], cs=cellSize(); sThud();
  const el=D.el; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake');
  let x,y; if(c.h){ x=(c.c+edgeOff+(dir>0?c.len:0))*cs; y=(c.r+0.5)*cs; } else { y=(c.r+edgeOff+(dir>0?c.len:0))*cs; x=(c.c+0.5)*cs; }
  const t=document.createElement('div'); t.className='bonk'; t.textContent='쿵!'; t.style.left=x+'px'; t.style.top=y*KY()+'px';
  $('#board').appendChild(t); setTimeout(()=>t.remove(),950);
  if(typeof by==='number'){ const be=document.querySelector(`.car[data-i="${by}"]`); if(be){ be.classList.remove('flash'); void be.offsetWidth; be.classList.add('flash'); }
    setTip(`쿵! <b>${carName(G.cars[by],by)}</b>에 가로막혔어요`,'oops'); }
  else if(by==='벽') setTip('쿵! <b>벽</b>에 가로막혔어요','oops');
}
function floatNum(c,html){
  const cs=cellSize(), f=document.createElement('div'); f.className='floatnum'; f.innerHTML=html;
  f.style.left=(c.c+(c.h?c.len:1)/2)*cs+'px'; f.style.top=(c.r+(c.h?1:c.len)/2)*cs*KY()+'px';
  $('#board').appendChild(f); setTimeout(()=>f.remove(),950);
}
function dragEnd(e){
  if(!D) return; const {i,el}=D; const c=G.cars[i]; const step=Math.round(D.off);
  el.classList.remove('drag'); el.classList.add('anim'); el.onpointermove=el.onpointerup=el.onpointercancel=null;
  setLift(el,false); engineStop(); D=null;
  if(step!==0){
    G.hist.push({i,r:c.r,c:c.c}); G.log.push({i,step,before:G.cars.map(o=>({...o}))});
    if(c.h) c.c+=step; else c.r+=step; G.moves++; $('#gMoves').textContent=G.moves; $('#movesChip').classList.toggle('over',G.moves>G.min); sClick();
    setTip(`<b>${carObj(c,i)}</b> <b>${dirWord(c.h,step)}으로 ${Math.abs(step)}칸</b> 밀었어요`);
    floatNum(c, `${arrowSVG(dirWord(c.h,step))}<span>${Math.abs(step)}칸</span>`);
    renderLog();
  }
  place(el,c);
  if(i===0 && c.c+c.len===N) win(el);
}
function undo(){ if(!G||G.won||!G.hist.length) return; const h=G.hist.pop(); Object.assign(G.cars[h.i],{r:h.r,c:h.c}); G.moves++; $('#gMoves').textContent=G.moves; $('#movesChip').classList.toggle('over',G.moves>G.min); G.log.push({i:h.i,undo:true}); renderLog(); drawBoard(); setTip('한 번 되돌렸어요. 이것도 밀기 1번!'); }
function restart(){ if(!G||G.won) return; G.cars=freshCars(G.diff,G.idx); G.hist=[]; drawBoard(); setTip('처음 자리로 돌아왔어요'); }

/* 성공 연출: 부릉부릉 + 출구로 질주 + 꽃가루 */
async function win(el){
  G.won=true; clearInterval(timer);
  const sec=Math.round((Date.now()-G.start)/1000), cs=cellSize(), car=G.cars[0];
  sVroom(); setTip('<b>부릉부릉!</b> 나간다!','yay'); setTimeout(()=>{ const bm=$('#boom'); if(bm){ bm.classList.add('open'); sGate(); } },250);
  // 제자리에서 부르릉 떨다가 출발
  el.classList.add('shake'); setTimeout(()=>el.classList.remove('shake'),400);
  let pf=0; const puffs=setInterval(()=>{ puffAt(car,(parseFloat(el.style.left)/cs)-car.c,-1); if(++pf>22) clearInterval(puffs); },60);
  setTimeout(()=>{ el.classList.remove('anim'); el.classList.add('exiting'); setLift(el,true,6); el.style.left=(N+1.6)*cs+'px'; },650);
  setTimeout(confetti,1300);
  const st=stars(G.min,G.moves), k=key(G.diff,G.idx);
  const prev=S.results[k], rec={sec,moves:G.moves,min:G.min};
  if(!prev || (S.mode==='practice' && (rec.moves<prev.moves || (rec.moves===prev.moves && rec.sec<prev.sec)))) S.results[k]=rec;
  if(S.mode==='practice') store.set('rh_practice',S.results);
  else if(!prev && S.roomActive){
    try{ await db.collection('rooms').doc(S.pin).collection('students').doc(S.uid).set({results:{[k]:{...rec,at:SV()}},current:null,lastActive:SV()},{merge:true}); }
    catch(e){ toast('기록 저장에 실패했어요: '+errMsg(e)); }
  }
  const qrec = S.quiz[k];
  const quizDue = S.quizOn && !(qrec && (typeof qrec.n!=='number' || qrec.n>=QN));
  const last = G.idx+1>=LEVELS[G.diff].length && S.diffs.indexOf(G.diff)+1>=S.diffs.length;
  setTimeout(()=>showTicket({st,sec,prev,quizDue,last}),1900);
}
function closeWin(){ $('#winBox').classList.remove('on'); }
function confetti(){
  const cv=$('#confetti'), x=cv.getContext('2d'); cv.width=innerWidth; cv.height=innerHeight;
  const cols=['#de2f27','#f5b91a','#3a9c48','#f07a1c','#fff1d4','#c98d4e'];
  const ps=Array.from({length:140},()=>({x:innerWidth/2+(Math.random()-.5)*200,y:innerHeight*0.45,vx:(Math.random()-.5)*14,vy:-Math.random()*14-4,r:Math.random()*6+4,c:pick(cols),a:Math.random()*6,va:(Math.random()-.5)*.4}));
  let f=0; (function step(){ x.clearRect(0,0,cv.width,cv.height);
    ps.forEach(p=>{ p.vy+=0.38; p.x+=p.vx; p.y+=p.vy; p.vx*=0.99; p.a+=p.va; x.save(); x.translate(p.x,p.y); x.rotate(p.a); x.fillStyle=p.c; x.fillRect(-p.r/2,-p.r/4,p.r,p.r/2); x.restore(); });
    if(++f<120) requestAnimationFrame(step); else x.clearRect(0,0,cv.width,cv.height); })();
}
window.addEventListener('resize',()=>{ if(G && !G.won && $('#s-game').classList.contains('on')) drawBoard(); });

/* =====================================================================
   수학 쏙! 퀴즈 — 4-2 6. 평면도형의 이동 (점의 이동, 밀기, 뒤집기·돌리기 구별)
   ===================================================================== */
const QN = 3;   // 단계마다 퀴즈 문제 수
const QUIZ_PLAN = {   // 단계마다 3문제 (같은 유형이 연달아 나오지 않게 배치)
  normal:[['concept','myMove','conceptOX'],['point','redCount','myMove'],['countCells','life','shapeChoice'],['myMove','point2','whichMove'],['carRule','countCells','conceptOX'],
          ['slideShape','myMove','pointBack'],['whichMove','point2','carRule'],['myMove','shapeChoice','multiPoint'],['pointReverse','redCount','countCells'],['slideShape','whichMove','myMove'],
          ['countCells','myMove','pointBack'],['conceptOX','myMove','whichMove'],['redCount','point2','myMove'],['carRule','myMove','multiPoint'],['slideShape','myMove','life'],['shapeChoice','pointReverse','myMove'],['countCells','myMove','pointBack'],['conceptOX','myMove','whichMove'],['redCount','point2','myMove'],['carRule','myMove','multiPoint']],
  hard:[['carRule','myMove','slideShape'],['order','multiPoint','myMove'],['flipRotate','pointBack','carRule'],['myMove','slideShape','whichMove'],['pointReverse','multiPoint','order'],
        ['myMove','flipRotate','pointBack'],['shapeChoice','carRule','slideShape'],['multiPoint','myMove','whichMove'],['pointBack','order','myMove'],['slideShape','flipRotate','multiPoint'],
        ['myMove','order','whichMove'],['pointBack','myMove','carRule'],['flipRotate','countCells','myMove'],['slideShape','myMove','pointReverse'],['shapeChoice','myMove','multiPoint'],['order','whichMove','myMove'],['pointBack','myMove','carRule'],['flipRotate','myMove','countCells'],['slideShape','pointReverse','myMove'],['shapeChoice','myMove','multiPoint']]
};
const QUIZ_LABEL = {concept:'밀기의 뜻',myMove:'내가 민 방법 설명',point:'점의 이동',point2:'점의 이동(2번)',pointReverse:'점의 이동 설명',shapeChoice:'민 도형 찾기',life:'생활 속 밀기',slideShape:'민 방법 설명',carRule:'밀 수 있을까?',order:'밀기 순서',flipRotate:'뒤집기·돌리기 구별',
  conceptOX:'밀기 O/X',redCount:'빨간 자동차 칸 수',countCells:'민 칸 수 세기',whichMove:'밀기·뒤집기·돌리기 고르기',multiPoint:'여러 번 이동한 점',pointBack:'처음 점 거꾸로 찾기'};
// 퀴즈 기록: 새 형식 {c:정답 수, n:푼 문제 수, items:[{type,ok}]}, 예전 형식 {ok,type}도 읽음
const qStat = v => !v ? {c:0,n:0} : (typeof v.n==='number' ? {c:v.c||0,n:v.n} : {c:v.ok?1:0,n:1});
const DIR = {R:[1,0,'오른쪽'],L:[-1,0,'왼쪽'],U:[0,-1,'위쪽'],D:[0,1,'아래쪽']};
const OPP = {R:'L',L:'R',U:'D',D:'U'};
function numOpts(n){ const o=[n]; for(const v of [n+1,n-1,n+2,n-2,n+3]) if(v>=1&&!o.includes(v)&&o.length<4) o.push(v); return o; }

// --- 그림 도우미 ---
function gridSVG(cols,rows,u,inner,extra=''){
  let g=''; for(let x=0;x<=cols;x++) g+=`<line x1="${x*u}" y1="0" x2="${x*u}" y2="${rows*u}" stroke="#c9d6c0" stroke-width="1"/>`;
  for(let y=0;y<=rows;y++) g+=`<line x1="0" y1="${y*u}" x2="${cols*u}" y2="${y*u}" stroke="#c9d6c0" stroke-width="1"/>`;
  return `<svg viewBox="-2 -2 ${cols*u+4} ${rows*u+4}" width="${cols*u+4}" ${extra}><rect x="0" y="0" width="${cols*u}" height="${rows*u}" fill="#fffef8"/>${g}${inner}</svg>`;
}
const polyPts = (pts,ox,oy,u) => pts.map(([x,y])=>`${(x+ox)*u},${(y+oy)*u}`).join(' ');
const SHAPES = {
  tri:{pts:[[0,0],[0,3],[3,3]],w:3,h:3,name:'삼각형'},
  rect:{pts:[[0,0],[3,0],[3,2],[0,2]],w:3,h:2,name:'사각형'},
  L:{pts:[[0,0],[1,0],[1,2],[2,2],[2,3],[0,3]],w:2,h:3,name:'도형'},
  flag:{pts:[[0,0],[3,0],[2,1],[3,2],[1,2],[1,3],[0,3]],w:3,h:3,name:'도형'}
};
function xform(sh,t){ const {w,h}=sh; const f={same:([x,y])=>[x,y],flipH:([x,y])=>[w-x,y],flipV:([x,y])=>[x,h-y],rot90:([x,y])=>[h-y,x],rot180:([x,y])=>[w-x,h-y]}[t];
  return {pts:sh.pts.map(f), w: t==='rot90'?h:w, h: t==='rot90'?w:h}; }
function miniBoard(cars,{hi=-1,ghost=null,u=36}={}){
  let s=`<rect x="-7" y="-7" width="${N*u+14}" height="${N*u+14}" fill="#c98d4e"/><rect x="0" y="0" width="${N*u}" height="${N*u}" fill="#64686e"/><rect x="${N*u-1}" y="${2*u}" width="34" height="${u}" fill="#64686e"/>`;
  for(let k=1;k<N;k++) s+=`<path d="M${k*u} 0V${N*u}M0 ${k*u}H${N*u}" stroke="#f3ead6" stroke-opacity=".6" stroke-width="1.4" stroke-dasharray="5 4"/>`;
  s+=`<text x="${N*u+17}" y="${2.5*u+4}" text-anchor="middle" font-size="12" fill="#f5b91a" font-family="var(--f-title)">출구</text>`;
  const W=c=>(c.h?c.len:1)*u, H=c=>(c.h?1:c.len)*u, pic=(c,i,op)=>`<image href="${carImg(i,c,'top')}" x="${(c.c-CM)*u}" y="${(c.r-CM)*u}" width="${W(c)+2*CM*u}" height="${H(c)+2*CM*u}" opacity="${op}"/>`;
  const tag=(c,t)=>`<g transform="translate(${c.c*u+W(c)/2},${c.r*u+H(c)/2})"><rect x="-10" y="-9" width="20" height="18" fill="#fffaf0"/><text y="5" text-anchor="middle" font-size="13" fill="#3a2414" font-weight="700">${t}</text></g>`;
  if(ghost) s+=`<rect x="${ghost.car.c*u+3}" y="${ghost.car.r*u+3}" width="${W(ghost.car)-6}" height="${H(ghost.car)-6}" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="4 3"/>`+pic(ghost.car,ghost.i,.35);
  cars.forEach((c,i)=>{ s+=pic(c,i, hi>=0&&i!==hi ? .5 : 1); });
  if(hi>=0){ const c=cars[hi]; s+=`<rect x="${c.c*u-1}" y="${c.r*u-1}" width="${W(c)+2}" height="${H(c)+2}" fill="none" stroke="#fff1d4" stroke-width="3"/>`; }
  if(ghost){ s+=tag(ghost.car,'전')+tag(cars[ghost.i],'후'); }
  return `<svg viewBox="-9 -9 ${N*u+44} ${N*u+18}" width="${N*u+44}">${s}</svg>`;
}

// --- 문제 만들기 ---
function makeQuiz(type){
  const lvCars = freshCars(G.diff,G.idx);
  const q = {type};
  const choice=(opts,ans)=>{ const o=shuffle(opts.map((t,k)=>({t,k}))); q.mode='choice'; q.options=o.map(v=>v.t); q.answer=o.findIndex(v=>v.k===ans); };
  if(type==='concept'){
    q.card={title:'밀기란 무엇일까요?', text:'도형을 위쪽, 아래쪽, 왼쪽, 오른쪽으로 옮기는 것을 <b>밀기</b>라고 해요. 자동차 탈출 놀이에서 자동차를 민 것도 밀기예요!',
      vis: gridSVG(10,5,22, `<polygon points="${polyPts(SHAPES.tri.pts,1,1,22)}" fill="#fbe3cb" stroke="#c96a1c" stroke-width="2" stroke-dasharray="5 4"/><polygon points="${polyPts(SHAPES.tri.pts,6,1,22)}" fill="#f07a1c" opacity=".85"/><path d="M${4.6*22} ${2.5*22}h${1.2*22}" stroke="#3a2414" stroke-width="4" marker-end="url(#ah)"/><defs><marker id="ah" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8z" fill="#3a2414"/></marker></defs>`)};
    q.q='도형을 밀면 어떻게 될까요?';
    choice(['모양은 그대로이고, 위치만 바뀌어요','모양과 위치가 모두 바뀌어요','모양만 바뀌고, 위치는 그대로예요','도형의 크기가 커져요'],0);
    q.explain='도형을 어느 쪽으로 밀어도 <b>모양과 크기는 변하지 않고 위치만 바뀌어요.</b>';
  }
  else if(type==='life'){
    q.card={title:'생활 속 밀기', text:'문을 열고 닫을 때, 걸레로 바닥을 닦을 때, 마트에서 카트를 밀 때도 밀기를 볼 수 있어요. 컬링 경기에서 스톤을 미는 것도 밀기와 관련 있어요.'};
    q.q='다음 중 <b>밀기</b>와 가장 관련 있는 것은 무엇일까요?';
    choice(['마트에서 카트를 앞으로 밀어요','팽이가 제자리에서 빙글빙글 돌아요','거울에 내 모습이 좌우가 바뀌어 비쳐요','시계의 바늘이 돌아가요'],0);
    q.explain='카트는 모양이 그대로인 채 앞으로 옮겨지니 <b>밀기</b>예요. 팽이와 시계 바늘은 <b>돌리기</b>, 거울은 <b>뒤집기</b>와 비슷해요.';
  }
  else if(type==='myMove'){
    const moves=G.log.filter(m=>!m.undo); const big=moves.filter(m=>Math.abs(m.step)>=2);
    const m = pick(big.length?big:moves);
    const before=m.before[m.i], after={...before}; if(before.h) after.c+=m.step; else after.r+=m.step;
    const cars=m.before.map((c,k)=>k===m.i?after:c);
    const name=carName(before,m.i), n=Math.abs(m.step), d=dirWord(before.h,m.step), od=dirWord(before.h,-m.step);
    q.q=`방금 게임에서 <b>${josa(name,'을','를')}</b> 이렇게 밀었어요. 어떻게 밀었는지 바르게 설명한 것은?`;
    q.vis=miniBoard(cars,{hi:m.i,ghost:{car:before,i:m.i}});
    const opts=[`${d}으로 ${n}칸 밀었어요`,`${od}으로 ${n}칸 밀었어요`,`${d}으로 ${n+1}칸 밀었어요`, n>1?`${d}으로 ${n-1}칸 밀었어요`:`${od}으로 ${n+1}칸 밀었어요`];
    choice(opts,0);
    q.explain=`'전'에서 '후'까지 <b>${d}으로 ${n}칸</b> 움직였어요. 방향과 칸 수를 함께 말하면 정확하게 설명할 수 있어요.`;
  }
  else if(type==='carRule'){
    // 처음 판에서 한 자동차를 골라 "○쪽으로 n칸 밀 수 있을까?" (O/X)
    let tries=0, i, c, rg, dirS, n, ok, reason;
    do{ i=1+rnd(lvCars.length-1); c=lvCars[i]; rg=range(i,lvCars); tries++; }while(rg.lo===0&&rg.hi===0&&tries<30);
    const perp = Math.random()<0.2;
    if(perp){ dirS=c.h?pick([-1,1]):pick([-1,1]); n=1; ok=false;
      const pd = c.h ? (dirS>0?'아래쪽':'위쪽') : (dirS>0?'오른쪽':'왼쪽');
      q.q=`<b>${carObj(c,i)}</b> <b>${pd}으로 1칸</b> 밀 수 있을까요?`;
      reason=`자동차는 <b>놓인 방향으로만</b> 밀 수 있어요. ${josa(carName(c,i),'은','는')} ${c.h?'가로':'세로'}로 놓여 있어서 ${c.h?'왼쪽·오른쪽':'위쪽·아래쪽'}으로만 밀려요.`;
    } else {
      const sides=[]; if(rg.hi>0||rg.hiBy!=='출구') sides.push(1); sides.push(-1); dirS=pick(sides);
      const m = dirS>0?rg.hi:-rg.lo, by = dirS>0?rg.hiBy:rg.loBy;
      ok = m>0 && Math.random()<0.5; n = ok ? 1+rnd(m) : m+1;
      if(!ok && n>N) { n=m+1; }
      const d=dirWord(c.h,dirS);
      q.q=`<b>${carObj(c,i)}</b> <b>${d}으로 ${n}칸</b> 밀 수 있을까요?`;
      const byTxt = typeof by==='number' ? carName(lvCars[by],by) : '벽';
      reason = ok ? `${d}으로 ${m}칸까지 비어 있어서 ${n}칸 밀 수 있어요.` : (m===0?`${d}에 바로 <b>${josa(byTxt,'이','가')}</b> 있어서 쿵! 밀 수 없어요.`:`${d}으로는 ${m}칸까지만 밀 수 있어요. 그다음은 <b>${byTxt}</b>에 가로막혀 쿵!`);
    }
    q.vis=miniBoard(lvCars,{hi:i}); q.mode='ox'; q.answer= ok?0:1; q.explain=reason;
  }
  else if(type==='point'||type==='point2'){
    const cols=9, rows=7; let sx,sy,steps,tx,ty;
    do{ sx=rnd(cols); sy=rnd(rows); steps=[]; tx=sx; ty=sy;
      const k=type==='point2'?2:1; const axes=shuffle(['h','v']).slice(0,k);
      axes.forEach(a=>{ const d=a==='h'?pick(['R','L']):pick(['U','D']); const n=1+rnd(4); steps.push([d,n]); tx+=DIR[d][0]*n; ty+=DIR[d][1]*n; });
    }while(tx<0||ty<0||tx>=cols||ty>=rows);
    q.q=`점 ㄱ을 ${steps.map(([d,n])=>`<b>${DIR[d][2]}으로 ${n}칸</b>`).join(', ')} 이동한 곳을 눌러 보세요.`;
    q.mode='tap'; q.answer=[tx,ty]; q.tap={cols,rows,u:34,marks:[[sx,sy,'ㄱ','#3a2414']]};
    q.explain=`점 ㄱ에서 ${steps.map(([d,n])=>`${DIR[d][2]}으로 ${n}칸`).join(', 그다음 ')} 세어 가면 돼요. 한 칸씩 손가락으로 짚으며 세어 보세요.`;
    if(type==='point') q.card={title:'점의 이동', text:'점을 이동할 때는 <b>어느 방향으로 몇 칸</b> 움직였는지 말해요. 예) "점을 위쪽으로 2칸 이동했어요."'};
  }
  else if(type==='pointReverse'){
    const cols=9, rows=7, u=30; let sx,sy,a,b,tx,ty;
    do{ sx=rnd(cols); sy=rnd(rows); a=[pick(['R','L']),1+rnd(4)]; b=[pick(['U','D']),1+rnd(3)]; tx=sx+DIR[a[0]][0]*a[1]; ty=sy+DIR[b[0]][1]*b[1]; }while(tx<0||ty<0||tx>=cols||ty>=rows||a[1]===b[1]);
    const dot=(x,y,l,c)=>`<circle cx="${(x+.5)*u}" cy="${(y+.5)*u}" r="9" fill="${c}"/><text x="${(x+.5)*u}" y="${(y+.5)*u+4.5}" text-anchor="middle" font-size="12" fill="#fff" font-weight="700">${l}</text>`;
    q.vis=gridSVG(cols,rows,u, dot(sx,sy,'ㄱ','#3a2414')+dot(tx,ty,'★','#de2f27'));
    q.q='점 ㄱ을 ★ 자리로 이동했어요. 어떻게 이동했는지 바르게 설명한 것은?';
    const opp={R:'L',L:'R',U:'D',D:'U'}, t=(d,n)=>`${DIR[d][2]}으로 ${n}칸`;
    choice([`${t(a[0],a[1])}, ${t(b[0],b[1])} 이동했어요`,`${t(opp[a[0]],a[1])}, ${t(b[0],b[1])} 이동했어요`,`${t(a[0],b[1])}, ${t(b[0],a[1])} 이동했어요`,`${t(a[0],a[1])}, ${t(opp[b[0]],b[1])} 이동했어요`],0);
    q.explain=`가로로 <b>${t(a[0],a[1])}</b>, 세로로 <b>${t(b[0],b[1])}</b> 움직였어요. 순서를 바꿔 "${t(b[0],b[1])}, ${t(a[0],a[1])}"라고 말해도 맞아요.`;
  }
  else if(type==='slideShape'){
    const sh=SHAPES[pick(['tri','rect'])], cols=12, rows=8, u=24; let ox,oy,dx,dy;
    do{ ox=rnd(cols-sh.w); oy=rnd(rows-sh.h); dx=(1+rnd(5))*pick([1,-1]); dy=(1+rnd(4))*pick([1,-1]); }while(ox+dx<0||oy+dy<0||ox+dx+sh.w>cols||oy+dy+sh.h>rows||Math.abs(dx)===Math.abs(dy));
    q.vis=gridSVG(cols,rows,u, `<polygon points="${polyPts(sh.pts,ox,oy,u)}" fill="#f4ecd9" stroke="#a08c6c" stroke-width="2" stroke-dasharray="5 4"/><text x="${(ox+.35)*u}" y="${(oy+sh.h-.3)*u}" font-size="13" fill="#7c6a4e" font-weight="700">전</text><polygon points="${polyPts(sh.pts,ox+dx,oy+dy,u)}" fill="#f07a1c" opacity=".85"/><text x="${(ox+dx+.35)*u}" y="${(oy+dy+sh.h-.3)*u}" font-size="13" fill="#fff" font-weight="700">후</text>`);
    const H=n=>`${n>0?'오른쪽':'왼쪽'}으로 ${Math.abs(n)}칸`, V=n=>`${n>0?'아래쪽':'위쪽'}으로 ${Math.abs(n)}칸`;
    q.q=`${josa(sh.name,'을','를')} 어떻게 밀었는지 바르게 설명한 것은?`;
    choice([`${H(dx)} 밀고, ${V(dy)} 밀었어요`,`${H(-dx)} 밀고, ${V(dy)} 밀었어요`,`${H(dx)} 밀고, ${V(-dy)} 밀었어요`,`${H(Math.sign(dx)*Math.abs(dy))} 밀고, ${V(Math.sign(dy)*Math.abs(dx))} 밀었어요`],0);
    q.explain=`'전'의 한 꼭짓점을 골라 '후'의 같은 꼭짓점까지 세어 보면 <b>${H(dx)}, ${V(dy)}</b>이에요. 모양은 그대로이고 위치만 바뀌었어요.`;
  }
  else if(type==='shapeChoice'){
    const sh=SHAPES[pick(['L','flag'])], n=2+rnd(3), u=22;
    const one=(t)=>{ const x=xform(sh,t); return gridSVG(x.w+2,x.h+2,u,`<polygon points="${polyPts(x.pts,1,1,u)}" fill="#f6c234" stroke="#b38710" stroke-width="2"/>`,'style="width:100%;max-width:110px"'); };
    q.vis = `<div style="text-align:center"><div class="muted" style="font-size:13px;margin-bottom:4px">처음 도형</div>${gridSVG(sh.w+2,sh.h+2,u,`<polygon points="${polyPts(sh.pts,1,1,u)}" fill="#f6c234" stroke="#b38710" stroke-width="2"/>`)}</div>`;
    q.q=`이 도형을 <b>오른쪽으로 ${n}칸</b> 밀었을 때의 모양은 어느 것일까요?`;
    const o=shuffle(['same','flipH','rot90','flipV']); q.mode='choice'; q.grid=true; q.options=o.map(one); q.answer=o.indexOf('same');
    q.explain='밀기를 하면 <b>모양이 변하지 않아요.</b> 다른 것들은 뒤집거나 돌린 모양이에요.';
  }
  else if(type==='order'){
    let a,b; do{ a=1+rnd(5); b=1+rnd(5); }while(a===b);
    q.card={title:'밀기 순서를 바꾸면?', text:'사각형을 <b>오른쪽으로 4칸 밀고 위쪽으로 4칸</b> 민 것과, <b>위쪽으로 4칸 밀고 오른쪽으로 4칸</b> 민 것은 같은 곳에 도착해요. 이동 방법은 여러 가지로 설명할 수 있어요.'};
    q.q=`<b>오른쪽으로 ${a}칸</b> 밀고 <b>아래쪽으로 ${b}칸</b> 민 것과 같은 곳에 도착하는 방법은?`;
    choice([`아래쪽으로 ${b}칸 밀고, 오른쪽으로 ${a}칸 밀기`,`아래쪽으로 ${a}칸 밀고, 오른쪽으로 ${b}칸 밀기`,`왼쪽으로 ${a}칸 밀고, 아래쪽으로 ${b}칸 밀기`,`위쪽으로 ${b}칸 밀고, 오른쪽으로 ${a}칸 밀기`],0);
    q.explain=`미는 <b>방향과 칸 수가 같으면 순서를 바꿔도</b> 같은 곳에 도착해요. 그래서 "아래쪽으로 ${b}칸, 오른쪽으로 ${a}칸"도 정답이에요.`;
  }
  else if(type==='flipRotate'){
    const sh=SHAPES.L, u=22, draw=(t,c)=>{ const x=xform(sh,t); return gridSVG(x.w+2,x.h+2,u,`<polygon points="${polyPts(x.pts,1,1,u)}" fill="${c}" stroke="#555" stroke-width="1.5"/>`); };
    q.card={title:'뒤집기와 돌리기는 달라요', text:'도형을 움직이는 방법에는 밀기 말고도 <b>뒤집기</b>(한 직선을 기준으로 위·아래·왼쪽·오른쪽으로 뒤집기)와 <b>돌리기</b>(한 점을 중심으로 시계 방향이나 시계 반대 방향으로 돌리기)가 있어요.'};
    q.vis=`<div style="text-align:center">${draw('same','#f6c234')}</div>`;
    q.q='이 도형을 <b>아래쪽으로 뒤집은 모양</b>과 <b>시계 방향으로 180°만큼 돌린 모양</b>은 같을까요?';
    q.mode='ox'; q.answer=1;
    q.explain=`두 모양은 <b>서로 달라요.</b> 뒤집기와 돌리기는 다른 이동 방법이에요.<div style="display:flex;gap:16px;justify-content:center;margin-top:8px;text-align:center"><div>${draw('flipV','#a8cb34')}<div style="font-size:13px">아래쪽으로 뒤집기</div></div><div>${draw('rot180','#f3b183')}<div style="font-size:13px">시계 방향 180° 돌리기</div></div></div>`;
  }
  else if(type==='conceptOX'){
    const st=pick([['도형을 밀면 모양이 바뀌어요.',false,'밀기를 해도 <b>모양과 크기는 그대로</b>이고 위치만 바뀌어요.'],
      ['도형을 밀어도 크기는 그대로예요.',true,'밀기는 <b>위치만</b> 바꿔요. 크기와 모양은 변하지 않아요.'],
      ['도형을 왼쪽으로 3칸 민 다음 오른쪽으로 3칸 밀면 처음 자리로 돌아와요.',true,'반대 방향으로 같은 칸 수만큼 밀면 <b>처음 자리</b>로 돌아와요.'],
      ['점을 위쪽으로 2칸 이동한 뒤 아래쪽으로 2칸 이동하면 처음 자리와 달라져요.',false,'위쪽 2칸과 아래쪽 2칸은 서로 반대라서 <b>처음 자리</b>로 돌아와요.'],
      ['밀기를 설명할 때는 방향과 칸 수를 함께 말해야 해요.',true,'"오른쪽으로 3칸"처럼 <b>방향과 칸 수</b>를 함께 말해야 정확해요.'],
      ['자동차를 밀면 자동차의 모양이 바뀌어요.',false,'밀어도 자동차의 <b>모양은 그대로</b>예요. 자리만 바뀌어요.']]);
    q.card={title:'밀기 O/X', text:'맞으면 O, 틀리면 X를 골라요.'};
    q.q=st[0]; q.mode='ox'; q.answer=st[1]?0:1; q.explain=st[2];
  }
  else if(type==='redCount'){
    const red=lvCars[0], n=N-red.len-red.c;
    q.q='막고 있는 자동차가 없다고 생각해 봐요. <b>빨간 자동차</b>가 출구에 닿으려면 오른쪽으로 몇 칸 밀어야 할까요?';
    q.vis=miniBoard(lvCars,{hi:0});
    choice(numOpts(n).map(v=>`오른쪽으로 ${v}칸`),0);
    q.explain=`빨간 자동차의 앞쪽 끝에서 출구까지 빈칸을 세면 <b>${n}칸</b>이에요. 차의 길이는 빼고, 앞쪽 끝부터 세어야 해요.`;
  }
  else if(type==='countCells'){
    const sh=SHAPES[pick(['tri','rect','L'])], horiz=Math.random()<0.6, u=24, cols=horiz?12:6, rows=horiz?5:10;
    let ox,oy,n,dir;
    do{ n=2+rnd(5); dir=pick([1,-1]); ox=rnd(cols-sh.w+1); oy=rnd(rows-sh.h+1); }
    while(horiz ? (ox+dir*n<0||ox+dir*n+sh.w>cols) : (oy+dir*n<0||oy+dir*n+sh.h>rows));
    const tx=horiz?ox+dir*n:ox, ty=horiz?oy:oy+dir*n;
    q.vis=gridSVG(cols,rows,u, `<polygon points="${polyPts(sh.pts,ox,oy,u)}" fill="#f4ecd9" stroke="#a08c6c" stroke-width="2" stroke-dasharray="5 4"/><text x="${(ox+.3)*u}" y="${(oy+sh.h-.3)*u}" font-size="13" fill="#7c6a4e" font-weight="700">전</text><polygon points="${polyPts(sh.pts,tx,ty,u)}" fill="#f5b91a" stroke="#a87508" stroke-width="2"/><text x="${(tx+.3)*u}" y="${(ty+sh.h-.3)*u}" font-size="13" fill="#20232b" font-weight="700">후</text>`);
    const dname = horiz?(dir>0?'오른쪽':'왼쪽'):(dir>0?'아래쪽':'위쪽');
    q.q=`${josa(sh.name,'을','를')} <b>${dname}으로</b> 몇 칸 밀었을까요?`;
    choice(numOpts(n).map(v=>`${v}칸`),0);
    q.explain=`'전'의 한 꼭짓점에서 '후'의 <b>같은 꼭짓점</b>까지 세면 <b>${n}칸</b>이에요. 두 도형 사이의 빈칸만 세면 틀리기 쉬워요.`;
  }
  else if(type==='whichMove'){
    const sh=SHAPES[pick(['L','flag'])], t=pick(['same','same','flipH','flipV','rot90']), u=22;
    const draw=(tt,c,st)=>{ const x=xform(sh,tt); return gridSVG(x.w+2,x.h+2,u,`<polygon points="${polyPts(x.pts,1,1,u)}" fill="${c}" stroke="${st}" stroke-width="2"/>`); };
    q.vis=`<div style="display:flex;gap:18px;justify-content:center;align-items:center;text-align:center"><div>${draw('same','#ffe27a','#b38710')}<div class="muted" style="font-size:13px">처음</div></div><div style="width:38px">${arrowSVG('오른쪽')}</div><div>${draw(t,'#a8cb34','#6f8a1c')}<div class="muted" style="font-size:13px">움직인 뒤</div></div></div>`;
    q.q='처음 도형을 어떤 방법으로 움직였을까요?';
    q.mode='choice'; q.options=['밀기','뒤집기','돌리기']; q.answer = t==='same'?0 : t==='rot90'?2 : 1;
    q.explain = q.answer===0 ? '모양과 방향이 그대로이고 자리만 바뀌었으니 <b>밀기</b>예요.'
      : q.answer===1 ? '거울에 비친 것처럼 방향이 반대로 바뀌었으니 <b>뒤집기</b>예요.'
      : '한 점을 중심으로 시계 방향으로 90°만큼 돌아갔으니 <b>돌리기</b>예요.';
  }
  else if(type==='multiPoint'||type==='pointBack'){
    const cols=9, rows=7, k=type==='multiPoint'?3:2; let sx,sy,tx,ty,steps;
    do{ sx=rnd(cols); sy=rnd(rows); tx=sx; ty=sy; steps=[];
      while(steps.length<k){ const d=pick(['R','L','U','D']); if(steps.length&&(steps[steps.length-1][0]===d||OPP[steps[steps.length-1][0]]===d)) continue;
        const n=1+rnd(3); steps.push([d,n]); tx+=DIR[d][0]*n; ty+=DIR[d][1]*n; }
    }while(tx<0||ty<0||tx>=cols||ty>=rows||(tx===sx&&ty===sy));
    const desc=steps.map(([d,n])=>`<b>${DIR[d][2]}으로 ${n}칸</b>`).join(', ');
    q.mode='tap'; q.tap={cols,rows,u:34,marks:[]};
    if(type==='multiPoint'){
      q.q=`점 ㄱ을 ${desc} 차례로 이동했어요. 도착한 곳을 눌러 보세요.`;
      q.tap.marks=[[sx,sy,'ㄱ','#3a2414']]; q.answer=[tx,ty];
      q.explain=`한 번에 하나씩 차례로 세어요: ${steps.map(([d,n])=>`${DIR[d][2]}으로 ${n}칸`).join(' → ')}.`;
    } else {
      q.card={title:'거꾸로 생각하기', text:'도착한 자리에서 <b>반대 방향</b>으로, <b>거꾸로 된 순서</b>대로 이동하면 처음 자리를 찾을 수 있어요.'};
      q.q=`어떤 점을 ${desc} 이동했더니 ★ 자리에 왔어요. 처음 점의 자리를 눌러 보세요.`;
      q.tap.marks=[[tx,ty,'★','#de2f27']]; q.answer=[sx,sy];
      q.explain=`★에서 거꾸로 ${steps.slice().reverse().map(([d,n])=>`${DIR[OPP[d]][2]}으로 ${n}칸`).join(' → ')} 이동하면 처음 자리예요.`;
    }
  }
  return q;
}

let Q=null, QS=null;   // Q: 지금 문제, QS: 이번 단계의 퀴즈 3문제
function openQuiz(){
  const k=key(G.diff,G.idx), prev=S.quiz[k];
  const items = prev && typeof prev.n==='number' && Array.isArray(prev.items) && prev.n<QN ? prev.items.slice() : [];
  QS={k, types:QUIZ_PLAN[G.diff][G.idx], items};
  showQuestion();
}
function showQuestion(){
  const no=QS.items.length, type=QS.types[no];
  Q={...makeQuiz(type), done:false};
  const m=$('#quizModal');
  let h=`<div class="qhead"><h2>수학 쏙!</h2><span class="qprog" aria-label="${no+1}번째 문제">${QS.types.map((_,n)=>`<i class="qno ${n<no?(QS.items[n].ok?'ok':'no'):n===no?'now':''}">${n+1}${n<no?gradeSVG(QS.items[n].ok):''}</i>`).join('')}</span><img class="qcone" id="qCone" src="img/cone_think.webp" alt=""></div>`;
  if(Q.card) h+=`<div class="qcard"><h3>${Q.card.title}</h3>${Q.card.text}${Q.card.vis?`<div class="qvis">${Q.card.vis}</div>`:''}</div>`;
  h+=`<div class="qq">${Q.q}</div>`;
  if(Q.vis) h+=`<div class="qvis">${Q.vis}</div>`;
  if(Q.mode==='choice') h+=`<div class="qopts ${Q.grid?'grid2':''}">${Q.options.map((o,n)=>`<button class="qopt" data-n="${n}" onclick="answerQuiz(${n})"><i class="num">${n+1}</i><span>${o}</span></button>`).join('')}</div>`;
  else if(Q.mode==='ox') h+=`<div class="ox"><button class="oxb o" data-n="0" onclick="answerQuiz(0)" aria-label="맞아요">${oxSVG(true)}</button><button class="oxb x" data-n="1" onclick="answerQuiz(1)" aria-label="틀려요">${oxSVG(false)}</button></div>`;
  else if(Q.mode==='tap'){ const {cols,rows,u,marks}=Q.tap; let cells='';
    for(let y=0;y<rows;y++) for(let x=0;x<cols;x++) cells+=`<rect class="tapcell" data-x="${x}" data-y="${y}" x="${x*u}" y="${y*u}" width="${u}" height="${u}" fill="transparent" onclick="answerQuiz([${x},${y}])"/>`;
    const mk=marks.map(([x,y,l,c])=>`<circle cx="${(x+.5)*u}" cy="${(y+.5)*u}" r="11" fill="${c}"/><text x="${(x+.5)*u}" y="${(y+.5)*u+5}" text-anchor="middle" font-size="13" fill="#fff" font-weight="700">${l}</text>`).join('');
    h+=`<div class="qvis" id="tapWrap">${gridSVG(cols,rows,u,`${mk}${cells}<g id="tapMarks"></g>`)}</div>`; }
  h+=`<div class="qfb" id="qfb"></div><div class="qnext" id="qNext" style="display:none"></div>`;
  m.innerHTML=h; $('#quizBox').classList.add('on'); $('#quizBox').scrollTop=0;
}
async function answerQuiz(a){
  if(!Q||Q.done) return; Q.done=true;
  const ok = Q.mode==='tap' ? (a[0]===Q.answer[0]&&a[1]===Q.answer[1]) : a===Q.answer;
  sChime(ok);
  if(Q.mode==='tap'){ const u=Q.tap.u, at=(p,good)=>`<g transform="translate(${(p[0]+.5)*u-17},${(p[1]+.5)*u-17})">${gradeSVG(good,34)}</g>`;
    $('#tapMarks').innerHTML=(ok?'':at(a,false))+`<circle cx="${(Q.answer[0]+.5)*u}" cy="${(Q.answer[1]+.5)*u}" r="7" fill="#3a2414"/>`+at(Q.answer,true); }
  else document.querySelectorAll('#quizModal [data-n]').forEach(b=>{ const n=+b.dataset.n; b.disabled=true; if(n===Q.answer){ b.classList.add('ok'); b.insertAdjacentHTML('beforeend',gradeSVG(true)); } else if(n===a){ b.classList.add('no'); b.insertAdjacentHTML('beforeend',gradeSVG(false)); } });
  QS.items.push({type:Q.type,ok}); { const dd=document.querySelectorAll('#quizModal .qno')[QS.items.length-1]; if(dd){ dd.className='qno '+(ok?'ok':'no'); dd.insertAdjacentHTML('beforeend',gradeSVG(ok)); } }
  const c=QS.items.filter(x=>x.ok).length, n=QS.items.length, rec={c,n,items:QS.items.slice()};
  S.quiz[QS.k]=rec;
  if(S.mode==='practice') store.set('rh_quiz',S.quiz);
  else if(S.roomActive){ db.collection('rooms').doc(S.pin).collection('students').doc(S.uid).set({quiz:{[QS.k]:{...rec,at:SV()}},lastActive:SV()},{merge:true}).catch(e=>toast('퀴즈 저장 실패: '+errMsg(e))); }
  const fb=$('#qfb'); fb.className='qfb on '+(ok?'good':'bad');
  $('#qCone').src=`img/cone_${ok?'yay':'oops'}.webp`; $('#qCone').classList.add(ok?'hop':'wobble');
  fb.innerHTML=`<b class="t">${ok?'맞았어요!':'다시 살펴봐요'}</b>${Q.explain}`+
    (n>=QN?`<div class="qsum">${QN}문제 중 <b>${c}문제</b>를 맞혔어요</div>`:'');
  const last = G.idx+1>=LEVELS[G.diff].length && S.diffs.indexOf(G.diff)+1>=S.diffs.length;
  const nx=$('#qNext'); nx.style.display='flex';
  nx.innerHTML = n<QN ? `<button class="btn yellow" onclick="showQuestion()">다음 문제</button>`
    : `<button class="btn" onclick="closeQuiz();backToLevels()">지도로</button>${last?'':'<button class="btn yellow" onclick="closeQuiz();nextLevel()">다음 단계</button>'}`;
  nx.scrollIntoView({behavior:'smooth',block:'end'});
}
function closeQuiz(){ $('#quizBox').classList.remove('on'); Q=null; QS=null; }
