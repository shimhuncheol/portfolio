"use strict";
// 탱크 3종의 능력치, 보상 아이템, 2D 대체 그림
/* ===================== 탱크 & 보상 ===================== */
const TANKS={
  turtle:{name:'거북 탱크',desc:'아주 튼튼해요. 대신 조금만 움직여요.',hp:130,dmg:34,rad:40,fuel:70,wind:1,speed:1,minA:10,maxA:60,stats:{체력:5,위력:3,이동:2,'바람 견딤':2}},
  rabbit:{name:'로켓 토끼',desc:'멀리 쏘고 많이 움직여요. 대신 약하고 각도가 좁아요.',hp:90,dmg:38,rad:34,fuel:150,wind:1,speed:1.12,minA:15,maxA:50,stats:{체력:2,위력:4,이동:5,'바람 견딤':2}},
  cloud:{name:'풍선 구름',desc:'바람을 덜 타고 각도가 넓어요. 대신 위력이 약해요.',hp:105,dmg:29,rad:42,fuel:110,wind:0.35,speed:1,minA:0,maxA:90,stats:{체력:3,위력:2,이동:4,'바람 견딤':5}}
};
// 보상 그림은 assets/items/<이름>.svg — 같은 이름으로 파일만 바꾸면 게임 전체에 적용돼요
const ITEMS={
  aim:{name:'조준선',desc:'이번 차례에 포탄이 날아갈 길을 끝까지 보여줘요.',kind:'instant',color:'#bdf0e8'},
  double:{name:'더블샷',desc:'같은 방향으로 포탄을 두 번 쏴요.',kind:'shot',color:'#ffd0c8'},
  power:{name:'파워업',desc:'이번 포탄의 위력이 1.5배가 돼요.',kind:'shot',color:'#ffe8a3'},
  shield:{name:'방어막',desc:'다음 공격을 한 번 막아줘요.',kind:'instant',color:'#cfe6ff'},
  teleport:{name:'순간이동',desc:'포탄이 떨어진 곳으로 내 탱크가 이동해요.',kind:'shot',color:'#e3d4ff'},
  wind:{name:'바람 뒤집기',desc:'지금 부는 바람의 방향을 반대로 바꿔요.',kind:'instant',color:'#d4f0ff'},
  special:{name:'필살탄',desc:'3문제 연속 정답 보상! 폭발이 크고 위력이 2배예요.',kind:'shot',color:'#ffd84d'}
};
const REWARD_POOL=['aim','aim','double','power','power','shield','teleport','wind'];
const MAX_INV=4;
const icon=k=>`<img class="ico" src="assets/items/${k}.svg" alt="">`;
const ITEM_IMG={};
for(const k of Object.keys(ITEMS)){ const img=new Image(); img.src=`assets/items/${k}.svg`; ITEM_IMG[k]=img; }
const BUFF={good:{dmg:1.3,rad:1.2,fuel:1},bad:{dmg:.7,rad:.85,fuel:.5}};
function rcard(k,i){
  return `<div class="crate${k==='special'?' gold':''}" style="animation-delay:${.1+i*.25}s"><span class="kicker">${k==='special'?'3연속 정답!':'보상'}</span>${icon(k)}<div><h4>${ITEMS[k].name}<span class="num">+1</span></h4><p>${ITEMS[k].desc}</p></div></div>`;
}
function confetti(host){
  const c=document.createElement('div'); c.className='confetti';
  const cols=['#ffc83a','#ff6a55','#10a395','#56b6f0','#a57cff','#22a04b'];
  for(let i=0;i<50;i++){ const s=document.createElement('i'); s.style.left=(Math.random()*100)+'%'; s.style.background=pick(cols); s.style.animationDelay=(Math.random()*.45)+'s'; s.style.animationDuration=(1.2+Math.random())+'s'; c.appendChild(s); }
  host.appendChild(c); setTimeout(()=>c.remove(),2800);
}

/* ===================== 그리기: 탱크 ===================== */
const INK='#33241c';
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function drawTank(c,key,x,y,face,angle,scale=1,opts={}){
  const tilt=opts.tilt||0;
  c.save(); c.translate(x,y); c.scale(scale,scale); c.rotate(-tilt*Math.PI/180);
  c.lineJoin='round'; c.lineCap='round'; c.strokeStyle=INK; c.lineWidth=2.5;
  const pivot={turtle:[0,-22],rabbit:[2*face,-20],cloud:[0,-18]}[key];
  const barrelCol={turtle:'#2d7a3f',rabbit:'#e5484d',cloud:'#4f7fe0'}[key];
  // 포신: angle은 화면 기준 각도, 몸체가 기울어진 만큼 빼서 그림
  c.save(); c.translate(pivot[0],pivot[1]); c.rotate(-(angle-tilt)*Math.PI/180);
  rr(c,0,-4.5,26,9,4); c.fillStyle=barrelCol; c.fill(); c.stroke();
  rr(c,22,-6,6,12,2); c.fillStyle=INK; c.fill();
  c.restore();
  c.save(); c.scale(face,1);
  if(key==='turtle'){
    rr(c,-23,-10,46,10,5); c.fillStyle='#4a4f63'; c.fill(); c.stroke();
    c.fillStyle='#8b91a8'; for(const wx of [-14,0,14]){c.beginPath();c.arc(wx,-5,3,0,7);c.fill();}
    c.beginPath(); c.arc(23,-14,6.5,0,7); c.fillStyle='#8fd47e'; c.fill(); c.stroke();
    c.fillStyle=INK; c.beginPath(); c.arc(25,-16,1.6,0,7); c.fill();
    c.beginPath(); c.arc(0,-10,20,Math.PI,0); c.closePath(); c.fillStyle='#3aa655'; c.fill(); c.stroke();
    c.strokeStyle='#2a7d3f'; c.lineWidth=2;
    c.beginPath(); c.moveTo(-7,-12);c.lineTo(-3,-22);c.lineTo(5,-22);c.lineTo(8,-12);c.closePath(); c.stroke();
    c.beginPath(); c.moveTo(-7,-12);c.lineTo(-17,-12); c.moveTo(8,-12);c.lineTo(18,-12); c.moveTo(-3,-22);c.lineTo(-10,-26); c.moveTo(5,-22);c.lineTo(11,-26); c.stroke();
    c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-8,-21,5,2.5,-.5,0,7); c.fill();
  } else if(key==='rabbit'){
    c.fillStyle='#4a4f63'; for(const wx of [-12,12]){c.beginPath();c.arc(wx,-5,5,0,7);c.fill();c.stroke();}
    c.save(); c.translate(-9,-30); c.rotate(-.25); c.beginPath(); c.ellipse(0,-6,4.5,12,0,0,7); c.fillStyle='#fff'; c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,-6,2,8,0,0,7); c.fillStyle='#ffb3c1'; c.fill(); c.restore();
    c.save(); c.translate(-1,-31); c.rotate(.1); c.beginPath(); c.ellipse(0,-6,4.5,12,0,0,7); c.fillStyle='#fff'; c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,-6,2,8,0,0,7); c.fillStyle='#ffb3c1'; c.fill(); c.restore();
    rr(c,-20,-28,40,22,11); c.fillStyle='#ffffff'; c.fill(); c.stroke();
    c.fillStyle=INK; c.beginPath(); c.arc(10,-19,2,0,7); c.fill();
    c.fillStyle='#ffb3c1'; c.beginPath(); c.arc(13,-14,2.6,0,7); c.fill();
    c.beginPath(); c.moveTo(-20,-14); c.lineTo(-27,-11); c.lineTo(-20,-9); c.closePath(); c.fillStyle='#ffc83a'; c.fill(); c.stroke();
  } else {
    c.fillStyle='rgba(31,42,68,.18)'; c.beginPath(); c.ellipse(0,-1,16,3,0,0,7); c.fill();
    c.beginPath(); c.moveTo(-11,-26); c.quadraticCurveTo(-20,-36,-17,-44); c.lineWidth=1.5; c.stroke(); c.lineWidth=2.5;
    c.beginPath(); c.ellipse(-17,-50,6.5,8,0,0,7); c.fillStyle='#ffc83a'; c.fill(); c.stroke();
    const blobs=[[-12,-14,9],[0,-21,12],[12,-14,9],[0,-10,10],[-5,-16,9]];
    c.lineWidth=5.5; for(const b of blobs){c.beginPath();c.arc(b[0],b[1],b[2],0,7);c.stroke();}
    c.fillStyle='#eaf6ff'; for(const b of blobs){c.beginPath();c.arc(b[0],b[1],b[2],0,7);c.fill();}
    c.fillStyle=INK; c.beginPath(); c.arc(4,-17,1.8,0,7); c.arc(10,-17,1.8,0,7); c.fill();
    c.fillStyle='#ffb3c1'; c.beginPath(); c.arc(13,-12,2.4,0,7); c.fill();
  }
  c.restore();
  if(opts.shield){ c.beginPath(); c.arc(0,-18,32,0,7); c.fillStyle='rgba(120,190,255,.22)'; c.fill(); c.strokeStyle='rgba(60,140,230,.9)'; c.lineWidth=2.5; c.stroke(); }
  c.restore();
}

