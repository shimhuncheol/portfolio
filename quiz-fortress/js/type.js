"use strict";
// 글자 도우미: 글꼴은 design-system/design-tokens.css 의 값을 그대로 읽어 씀
const FONT=(()=>{ const s=getComputedStyle(document.documentElement), g=k=>s.getPropertyValue('--font-'+k).trim();
  const mix="'Bungee Mix',"; return {title:mix+g('title'),menu:mix+g('menu'),number:g('number'),block:g('title')}; })();
// 게임에 필요한 글꼴이 준비된 뒤 시작(최대 4초 기다리고, 안 되면 대체 글꼴로 진행)
function fontsReady(){
  if(!document.fonts) return Promise.resolve();
  const need=["40px 'Cafe24Ssurround'","24px 'Cafe24SsurroundAir'","700 32px 'SchoolSafetyRoundSmile'","20px 'SchoolSafetyRoundSmile'"].map(f=>document.fonts.load(f,'가나다'));
  need.push(document.fonts.load("40px 'Bungee'",'0123'),document.fonts.load("40px 'Bungee Mix'",'0123'));
  return Promise.race([Promise.allSettled(need),new Promise(r=>setTimeout(r,4000))]);
}
// 게임 숫자: 한 자리마다 폭을 고정
const comma=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,',');
const digits=v=>`<span aria-hidden="true">${String(v).replace(/\d/g,'<span class="d">$&</span>')}</span><span class="sr">${v}</span>`;
function setNum(el,v){ v=String(v); if(el.dataset.v!==v){ el.dataset.v=v; el.innerHTML=digits(v); } }
// 캔버스 글자: 외곽선은 글자 크기의 약 7%
function ctext(c,txt,x,y,size,{font='title',fill='#fff',line=INK,w=.14,drop=0}={}){
  c.font=`${size}px ${FONT[font]}`; c.textAlign='center'; c.textBaseline='middle'; c.lineJoin='round';
  if(line){ c.strokeStyle=line; c.lineWidth=size*w; if(drop) c.strokeText(txt,x,y+drop); c.strokeText(txt,x,y); }
  c.fillStyle=fill; c.fillText(txt,x,y);
}
// 등장 탄성: 0에서 1로 가며 살짝 넘쳤다가 돌아옴
const spring=(t,d=.6)=>{ if(calm()) return 1; const k=clamp(t/d,0,1); return k>=1?1:1-Math.pow(2,-9*k)*Math.cos(k*Math.PI*3.2); };
// 둥근미소에 그려져 있는 한글(완성형 2350자)인지
const HANGUL=(()=>{ const s=new Set(); try{ const d=new TextDecoder('euc-kr'); for(let a=0xb0;a<0xc9;a++) for(let b=0xa1;b<0xff;b++) s.add(d.decode(new Uint8Array([a,b]))); }catch(e){} return s; })();
const rareHangul=t=>HANGUL.size>2000&&[...t].some(c=>c>='가'&&c<='힣'&&!HANGUL.has(c));
// 문제의 핵심 낱말: 따옴표 낱말은 형광펜, '아닌 것' 같은 말은 밑줄, 계산식은 크게
function setQuestion(el,text){
  el.textContent='';
  const re=/(‘[^’]+’)|(\d[\d.,\/]*(?:\s*[+−×÷]\s*\d[\d.,\/]*)+(?:\s*=)?)|((?:아닌|않는|않은|없는|틀린|잘못된)(?=\s+\S*(?:것|낱말|문장|설명|사람|동물|식물|수|도형)(?:은|는)(?:\?|\s+(?:무엇|어느|누구|몇))))/g;
  let at=0, m; const add=(t,c)=>{ if(!t) return; const s=document.createElement(c&&c!=='expr'?'mark':'span'); if(c) s.className=c; s.textContent=t; el.appendChild(s); };
  while((m=re.exec(text))){ add(text.slice(at,m.index)); add(m[0],m[1]?'key':m[2]?'expr':'neg'); at=m.index+m[0].length; }
  add(text.slice(at));
}
