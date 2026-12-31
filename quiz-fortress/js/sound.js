"use strict";
// 효과음과 배경음악 — 모두 브라우저가 직접 연주해요(음원 파일 없음). 곡을 바꾸려면 TUNES만 고치면 돼요.
let AC=null, musicBus=null;
function ac(){
  if(!AC){ try{ AC=new (window.AudioContext||window.webkitAudioContext)(); musicBus=AC.createGain(); musicBus.gain.value=1; musicBus.connect(AC.destination); }catch(e){ AC=null; } }
  if(AC&&AC.state==='suspended') AC.resume(); return AC;
}
function note(a,out,f,t0,dur,type,vol,slide=0){
  const o=a.createOscillator(), g=a.createGain(); o.type=type; o.frequency.setValueAtTime(f,t0);
  if(slide) o.frequency.exponentialRampToValueAtTime(Math.max(40,f+slide),t0+dur);
  g.gain.setValueAtTime(vol,t0); g.gain.exponentialRampToValueAtTime(.001,t0+dur); o.connect(g); g.connect(out); o.start(t0); o.stop(t0+dur+.02);
}
function tone(f,dur,type='sine',vol=.12,slide=0,delay=0){ if(!S.sound) return; const a=ac(); if(a) note(a,a.destination,f,a.currentTime+delay,dur,type,vol,slide); }
function noise(dur,vol,cut=700,delay=0){
  if(!S.sound) return; const a=ac(); if(!a) return;
  const len=Math.floor(a.sampleRate*dur), buf=a.createBuffer(1,len,a.sampleRate), d=buf.getChannelData(0);
  for(let i=0;i<len;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2);
  const src=a.createBufferSource(); src.buffer=buf; const f=a.createBiquadFilter(); f.type='lowpass'; f.frequency.value=cut; const g=a.createGain(); g.gain.value=vol;
  src.connect(f); f.connect(g); g.connect(a.destination); src.start(a.currentTime+delay);
}
const SFX={
  fire(){ noise(.18,.35,1400); tone(300,.2,'square',.05,-180); },
  boom(){ noise(.55,.5); tone(110,.4,'sine',.18,-60); },
  hit(){ tone(880,.09,'square',.05,0,.08); tone(1175,.2,'triangle',.13,0,.16); },
  block(){ tone(1400,.3,'triangle',.12,-300); tone(2100,.2,'sine',.06,-500); },
  ok(){ tone(660,.12,'triangle',.14); tone(990,.24,'triangle',.14,0,.12); },
  bad(){ tone(260,.28,'triangle',.12,-90); },
  item(){ tone(880,.08,'sine',.1); tone(1320,.14,'sine',.1,0,.08); },
  tick(){ tone(1200,.04,'square',.03); },
  wood(){ noise(.07,.4,900); tone(210,.08,'triangle',.12,-60); },
  talk(){ tone(420+Math.random()*120,.035,'triangle',.035); },
  medal(){ noise(.06,.3,2000); tone(1568,.35,'triangle',.12); tone(2349,.3,'sine',.05,0,.04); },
  reward(){ [784,988,1175,1568].forEach((f,i)=>tone(f,.18,'triangle',.11,0,i*.07)); tone(2093,.35,'sine',.06,0,.3); },
  rain(){ noise(.9,.12); tone(330,.5,'sine',.08,-140,.1); },
  win(){ [523,523,523,698,880,784,880,1047].forEach((f,i)=>tone(f,i===7?.6:.18,'triangle',.13,0,[0,.12,.24,.36,.6,.84,.96,1.08][i])); },
  lose(){ [440,415,392,330].forEach((f,i)=>tone(f,.3,'triangle',.11,0,i*.24)); }
};
function sfx(k){ if(SFX[k]) SFX[k](); }

/* 배경음악: 숫자는 음높이(MIDI), 0은 쉼. 한 줄이 한 마디(여덟 박) */
const TUNES={
  lobby:{bpm:100,wave:'triangle',vol:.05,drum:0,
    lead:[72,0,76,0,79,0,76,0, 76,0,72,0,69,0,72,0, 77,0,76,77,81,0,77,0, 79,0,77,0,74,0,71,0, 72,76,79,0,84,0,79,0, 81,0,79,0,76,0,72,0, 77,76,74,0,77,0,81,0, 79,0,74,0,72,0,0,0],
    bass:[48,45,41,43,48,45,41,43]},
  battle:{bpm:132,wave:'square',vol:.02,drum:.05,
    lead:[69,0,69,71,72,0,76,0, 74,0,71,0,67,0,71,0, 69,0,72,0,77,0,76,74, 76,0,71,0,68,0,71,0, 72,0,72,74,76,0,81,0, 79,0,74,0,71,0,74,0, 72,0,69,0,77,76,74,72, 71,0,76,0,68,0,0,0],
    bass:[45,43,41,40,45,43,41,40]}
};
const hz=m=>440*Math.pow(2,(m-69)/12);
let bgm=null, wantTune=null;
function playMusic(name){
  wantTune=name; if(bgm&&bgm.name===name) return; haltMusic();
  if(!S.music||!name||!AC) return;
  bgm={name,i:0,next:AC.currentTime+.15,id:setInterval(pump,90)};
}
function pump(){
  if(!bgm||AC.state!=='running') return; const t=TUNES[bgm.name], step=30/t.bpm;
  if(bgm.next<AC.currentTime) bgm.next=AC.currentTime+.05;
  while(bgm.next<AC.currentTime+.3){
    const i=bgm.i%t.lead.length, b=t.bass[i>>3], k=i%8, at=bgm.next;
    if(t.lead[i]) note(AC,musicBus,hz(t.lead[i]),at,step*1.7,t.wave,t.vol);
    if(k%4===0) note(AC,musicBus,hz(b),at,step*3,'triangle',.075); else if(k%4===2) note(AC,musicBus,hz(b+7),at,step*1.6,'triangle',.045);
    if(t.drum&&k%2===0) note(AC,musicBus,k%4===0?130:760,at,.06,'triangle',k%4===0?t.drum*1.6:t.drum*.5,k%4===0?-70:-200);
    bgm.i++; bgm.next+=step;
  }
}
function haltMusic(){ if(bgm){ clearInterval(bgm.id); bgm=null; } }
function stopMusic(){ wantTune=null; haltMusic(); }
function duck(on){ if(musicBus) musicBus.gain.setTargetAtTime(on?.3:1,AC.currentTime,.2); } // 문제를 읽는 동안은 작게
document.addEventListener('visibilitychange',()=>{ if(!AC) return; if(document.hidden) AC.suspend(); else AC.resume(); });
// 브라우저는 첫 손길 이후에만 소리를 허락해요
document.addEventListener('pointerdown',()=>{ ac(); if(wantTune&&!bgm) playMusic(wantTune); },true);
document.addEventListener('keydown',()=>{ ac(); if(wantTune&&!bgm) playMusic(wantTune); },true);
function paintSound(){
  document.querySelectorAll('[data-toggle]').forEach(b=>{ const k=b.dataset.toggle, on=S[k], n=k==='sound'?'효과음':'배경음악';
    b.innerHTML=`<img src="assets/ui/${k}-${on?'on':'off'}.webp" alt="">`; b.setAttribute('aria-pressed',String(on)); b.setAttribute('aria-label',`${n} ${on?'끄기':'켜기'}`); b.title=`${n} ${on?'켜짐':'꺼짐'}`; });
}
document.querySelectorAll('[data-toggle]').forEach(b=>b.addEventListener('click',()=>{
  const k=b.dataset.toggle; S[k]=!S[k]; saveOpt(); paintSound(); ac();
  if(k==='music'){ if(S.music){ const w=wantTune; if(w) playMusic(w); } else { const w=wantTune; haltMusic(); wantTune=w; } } else if(S.sound) sfx('tick');
}));
