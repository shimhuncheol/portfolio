"use strict";
// 게임 루프와 시작
let last=performance.now();
// 느린 기기에서는 3D 해상도를 한 단계씩 낮춰 움직임을 부드럽게 유지
const Q={n:0,sum:0,lv:0};
function watchSpeed(ms){
  if(Q.lv>=3||ms>250||document.hidden) return; // 250ms 넘는 간격은 창이 가려진 것으로 봄
  Q.n++; Q.sum+=ms; if(Q.n<40) return;
  const avg=Q.sum/Q.n; Q.n=Q.sum=0; if(avg<30) return;
  Q.lv++; const pr=[0,1,.75,.55][Q.lv]*Math.min(1,window.devicePixelRatio||1);
  for(const r of [R3,LB&&LB.r]) if(r){ r.setPixelRatio(pr); if(Q.lv>1) r.shadowMap.autoUpdate=Q.lv<3; }
}
function loop(now){
  watchSpeed(now-last);
  const dt=Math.min(.05,(now-last)/1000); last=now;
  if(game&&$('#menuModal').hidden&&$('#endModal').hidden){ update(dt); }
  if(game&&!$('#game').hidden){ if(USE3D) render3D(); render(); }
  if(!$('#setup').hidden) drawLobby(dt); else if(END) drawPortrait(dt);
  requestAnimationFrame(loop);
}
// 상자 뚜껑이 닫힌 채 글꼴을 기다렸다가 열림
fontsReady().then(()=>{
  boot(); last=performance.now(); requestAnimationFrame(loop);
  const el=$('#shutter'); requestAnimationFrame(()=>requestAnimationFrame(()=>{ el.classList.add('open'); el.classList.remove('close'); setTimeout(()=>{ if(!shutBusy){ el.hidden=true; el.classList.remove('open'); } },calm()?0:450); }));
});
