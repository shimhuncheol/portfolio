"use strict";
// 탱크 3종의 능력치와 보상 아이템
/* ===================== 탱크 & 보상 ===================== */
const TANKS={
  turtle:{name:'거북 탱크',desc:'아주 튼튼해요. 대신 조금만 움직여요.',hp:130,dmg:34,rad:40,fuel:70,wind:1,speed:1,minA:10,maxA:60,stats:{체력:5,위력:3,이동:2,'바람 견딤':2}},
  rabbit:{name:'로켓 토끼',desc:'멀리 쏘고 많이 움직여요. 대신 약하고 각도가 좁아요.',hp:90,dmg:38,rad:34,fuel:150,wind:1,speed:1.12,minA:15,maxA:50,stats:{체력:2,위력:4,이동:5,'바람 견딤':2}},
  cloud:{name:'풍선 구름',desc:'바람을 덜 타고 각도가 넓어요. 대신 위력이 약해요.',hp:105,dmg:29,rad:42,fuel:110,wind:0.35,speed:1,minA:0,maxA:90,stats:{체력:3,위력:2,이동:4,'바람 견딤':5}}
};
// 보상 그림은 assets/items/<이름>.webp — 같은 이름으로 파일만 바꾸면 게임 전체에 적용돼요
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
const icon=k=>`<img class="ico" src="assets/items/${k}.webp" alt="">`;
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

/* ===================== 그리기 도우미 ===================== */
const INK='#33241c';
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
