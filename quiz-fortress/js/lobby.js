"use strict";
// 시작 장면: 장난감 상자 속 무대에서 탱크들과 이야기하며 고르기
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
const LX={turtle:-3.3,cloud:0,rabbit:3.3}, LF={turtle:1,cloud:1,rabbit:-1}, LK=Object.keys(LX);
let LB=null;
const view={x:0,y:1.4,d:22,to:{x:0,hw:6.4,hh:3,shift:0}};
function blockTex(ch,col){
  const c=document.createElement('canvas'); c.width=c.height=128; const x=c.getContext('2d'), t=new THREE.CanvasTexture(c);
  const draw=()=>{ x.fillStyle='#ecc58c'; x.fillRect(0,0,128,128); x.strokeStyle='#d9ab6c'; x.lineWidth=2; for(let i=0;i<9;i++){ x.beginPath(); x.moveTo(0,i*15+4); x.bezierCurveTo(40,i*15-3,80,i*15+12,128,i*15+3); x.stroke(); }
    x.strokeStyle=col; x.lineWidth=10; x.strokeRect(11,11,106,106); x.fillStyle=col; x.font='76px "QF Title", sans-serif'; x.textAlign='center'; x.textBaseline='middle'; x.fillText(ch,64,70); t.needsUpdate=true; };
  draw(); t.userData={draw}; return t;
}
function buildLobby(){
  if(!USE3D) return;
  let r; try{ r=new THREE.WebGLRenderer({canvas:$('#lobbyCv'),antialias:true}); }catch(e){ return; }
  r.setPixelRatio(Math.min(1.75,window.devicePixelRatio||1)); r.shadowMap.enabled=true; r.shadowMap.type=THREE.PCFSoftShadowMap;
  r.outputEncoding=THREE.LinearEncoding; r.toneMapping=THREE.NoToneMapping;
  const sc=new THREE.Scene(); sc.background=new THREE.Color('#9fd0e4'); sc.fog=new THREE.Fog('#cfe3df',30,90);
  sc.add(new THREE.HemisphereLight(0xf2f7ff,0xc79a62,.55));
  const sun=new THREE.DirectionalLight(0xfff0d2,.58); sun.position.set(-7,13,10); sun.castShadow=true; sun.shadow.mapSize.set(1024,1024); Object.assign(sun.shadow.camera,{left:-11,right:11,top:9,bottom:-6,near:1,far:50}); sun.shadow.bias=-.001; sc.add(sun);
  const mat=new THREE.Mesh(new THREE.PlaneGeometry(160,90),M3('#8fb26a',1)); mat.rotation.x=-Math.PI/2; mat.position.z=-14; mat.receiveShadow=true; sc.add(mat);
  // 모래 길
  const sand=new THREE.Mesh(new THREE.CircleGeometry(1,48),M3('#e6c48c',1)); sand.rotation.x=-Math.PI/2; sand.scale.set(7.2,2.7,1); sand.position.set(0,.01,.1); sand.receiveShadow=true; sc.add(sand);
  [[-17,-34,.95,.0],[9,-36,1.15,.05],[27,-33,.85,-.02]].forEach(([x,z,k,l])=>{ const m=paperMountain('#94bbc2',l); m.scale.setScalar(k*1.15); m.position.set(x,-.2,z); sc.add(m); });
  const clouds=[[-13,10.6,-24,1],[1,12.6,-28,1.25],[13,10.2,-22,.95]].map(([x,y,z,k])=>{ const g=paperCloud(); g.position.set(x,y,z); g.scale.setScalar(k); sc.add(g); return g; });
  // 숫자·글자 블록 요새
  const PAINT=['#c9402e','#2f7a5a','#2f6f96','#d08a16'], texs=[];
  const block=(ch,ci,x,y,z,ry=0,sz=1.3)=>{ const t=blockTex(ch,PAINT[ci]); texs.push(t); const g=new THREE.Group(), m=new THREE.Mesh(new THREE.BoxGeometry(sz,sz,sz),new THREE.MeshStandardMaterial({map:t,roughness:.75})); g.add(m); g.position.set(x,y+sz/2,z); g.rotation.y=ry; shadowAll(g); outline3D(g,.045); sc.add(g); return g; };
  const Z=-5.2, row=(s,y,x0)=>[...s].forEach((c,i)=>{ if(c!==' ') block(c,(i*3+y*2|0)%4,x0+i*1.34,y,Z,(i%3-1)*.05); });
  row('ㄱ7A국+3ㅎB9',0,-5.36); row('가2 ×ㅁ 5C',1.3,-5.36+.0); row('? ㅂ 8 나',2.6,-5.36); block('!',0,-5.36,3.9,Z,.12); block('10',2,6*1.34-5.36+1.34,2.6,Z,-.1);
  block('산',1,-6.7,0,-1.6,.5,1.1); block('6',3,6.9,0,-1.9,-.4,1.1);
  const flags=[[-5.36,5.2,'#c9402e'],[5.36,3.9,'#2f7a5a']].map(([x,y,c])=>{ const g=new THREE.Group(); const p=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,1.9,8),M3('#8a5a30')); p.position.y=.95; g.add(p);
    const s=new THREE.Shape(); s.moveTo(0,0); s.lineTo(1.35,.38); s.lineTo(0,.8); s.lineTo(0,0); const f=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:.05,bevelEnabled:false}),M3(c,.9)); f.position.y=1.05; g.add(f); g.position.set(x,y,Z); shadowAll(g); sc.add(g); g.userData.f=f; return g; });
  const tanks={}; for(const k of LK){ const t=makeTank3D(k,.075), z=k==='cloud'?.5:0; t.s=t.K*1.95; t.hop=0; t.g.position.set(LX[k],0,z); t.g.rotation.y=k==='rabbit'?.32:-.32; sc.add(t.g); t.blinkAt=rand(1,3); tanks[k]=t; }
  LB={r,sc,cam:new THREE.PerspectiveCamera(30,1,.1,300),clouds,flags,tanks,t:0,cv:$('#lobbyCv')};
  if(document.fonts) document.fonts.load('76px "QF Title"','ㄱ7A국+3ㅎB9가2×ㅁ5C?ㅂ8나!10산6').then(()=>texs.forEach(t=>t.userData.draw())).catch(()=>{});
}
let speaker=null, hop2d={};
function hop(k){ if(LB) LB.tanks[k].hop=1; hop2d[k]=1; }
function animTanks(dt,mood){
  LB.t+=dt; const t=LB.t;
  LK.forEach((k,i)=>{ const T=LB.tanks[k], sp=(speaker===k&&typing)?1:0; T.hop=Math.max(0,T.hop-dt*1.9);
    const h=Math.sin(T.hop*Math.PI), br=Math.sin(t*(sp?15:2.2)+i*1.3)*(sp?.035:.018)+(T.hop>.85?-.12:h*.05);
    T.g.scale.set(LF[k]*T.s*(1-br),T.s*(1+br),T.s*(1-br)); T.g.position.y=h*1.05+(k==='cloud'?.16+.09*Math.sin(t*1.7):0);
    T.pivot.rotation.z=(k==='cloud'?.62:.5)+.1*Math.sin(t*.8+i*2)+h*.25;
    if(t>T.blinkAt){ T.blinkAt=t+rand(2,5); T.blinkEnd=t+.13; } const bl=(T.blinkEnd&&t<T.blinkEnd)||mood==='sad'?.25:1; T.lids.forEach(l=>l.scale.y=bl); });
  LB.clouds.forEach((c,i)=>c.rotation.z=.04*Math.sin(t*.8+i*2)); LB.flags.forEach((f,i)=>{ f.userData.f.rotation.y=.35*Math.sin(t*2.4+i); });
}
function drawLobby(dt){
  const box=$('#setup'), w=box.clientWidth, h=box.clientHeight; if(!w||!h) return;
  const a=w/h, k=calm()?1:1-Math.exp(-dt*5), tn=Math.tan(15*Math.PI/180), v=view.to, hw=a<.85?v.nw||v.hw:v.hw;
  const d=Math.max(v.hh/tn,hw/(tn*a)), ty=1.35-v.shift*2*d*tn;
  view.x+=(v.x-view.x)*k; view.d+=(d-view.d)*k; view.y+=(ty-view.y)*k;
  if(!LB){ draw2DLobby(box,w,h,dt,tn); return; }
  const need=LB.r.getPixelRatio(); if(LB.cv.width!==Math.floor(w*need)||LB.cv.height!==Math.floor(h*need)) LB.r.setSize(w,h,false);
  LB.cam.aspect=a; LB.cam.updateProjectionMatrix(); LB.cam.position.set(view.x,view.y+view.d*.13,view.d); LB.cam.lookAt(view.x,view.y,0);
  LB.sc.fog.near=view.d+14; LB.sc.fog.far=view.d+75; animTanks(calm()?0:dt); for(const q of LK) LB.tanks[q].g.visible=true;
  LB.r.render(LB.sc,LB.cam);
}
function draw2DLobby(box,w,h,dt,tn){
  const c0=$('#lobbyCv'); if(c0.width!==w||c0.height!==h){ c0.width=w; c0.height=h; } const c=c0.getContext('2d'), u=h/(2*view.d*tn), X=x=>w/2+(x-view.x)*u, gy=h/2+view.y*u;
  c.fillStyle='#9fd0e4'; c.fillRect(0,0,w,h); c.fillStyle='#7fa7ae'; for(const m of [-9,0,9]){ c.beginPath(); c.moveTo(X(m-7),gy); c.lineTo(X(m),gy-5.5*u); c.lineTo(X(m+7),gy); c.fill(); }
  c.fillStyle='#8fb26a'; c.fillRect(0,gy-.9*u,w,h); c.fillStyle='#e6c48c'; c.beginPath(); c.ellipse(X(0),gy+.1*u,7.2*u,.8*u,0,0,7); c.fill();
  LK.forEach(k=>{ hop2d[k]=Math.max(0,(hop2d[k]||0)-dt*1.9); drawTank(c,k,X(LX[k]),gy-Math.sin(hop2d[k]*Math.PI)*u,LF[k],LF[k]>0?35:145,u*.042); });
}
// 결과 화면의 주인공
function drawPortrait(dt){
  const cv2=$('#endCv'), w=cv2.width, h=cv2.height, c=cv2.getContext('2d'); END.t+=dt;
  if(!LB){ c.fillStyle='#9fd0e4'; c.fillRect(0,0,w,h); c.fillStyle='#8fb26a'; c.fillRect(0,h*.78,w,h); drawTank(c,END.key,w/2,h*.84-(END.won?Math.abs(Math.sin(END.t*4))*30:0),1,40,h*.013); return; }
  if(LB.r.domElement.width!==w||LB.r.domElement.height!==h){ const p=LB.r.getPixelRatio(); LB.r.setSize(w/p,h/p,false); }
  const T=LB.tanks[END.key]; if(END.won&&T.hop<=0&&!calm()) T.hop=1; speaker=null;
  LB.cam.aspect=w/h; LB.cam.updateProjectionMatrix(); LB.cam.position.set(LX[END.key],2.3,11.5); LB.cam.lookAt(LX[END.key],1.75,0); LB.sc.fog.near=26; LB.sc.fog.far=90;
  animTanks(calm()?0:dt,END.won?'':'sad'); for(const q of LK) LB.tanks[q].g.visible=q===END.key; if(!END.won) T.g.scale.y*=.86;
  LB.r.render(LB.sc,LB.cam); c.drawImage(LB.r.domElement,0,0,w,h);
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
  look({nw:4.9,hh:4.5,shift:-.015}); refreshTitle();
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
  speaker=s.who; hop(s.who); look({x:LX[s.who]*.62,hw:5,nw:3.3,hh:2.7,shift:.15});
  $('#briefName').textContent=TANKS[s.who].name;
  s.opts().forEach(([label,set,on,off],j)=>{ const b=document.createElement('button'); b.className='btn'; b.textContent=label; b.style.setProperty('--r',[-.8,.6,-.4,.9][j%4]+'deg'); b.disabled=!!off; if(on) b.classList.add('last');
    b.onclick=()=>{ set(); saveOpt(); sfx('wood'); goStep(step+1); }; box.appendChild(b); });
  typeInto($('#briefText'),s.say,()=>{ box.hidden=false; const f=box.querySelector('.last')||box.querySelector('button'); if(f) f.focus({preventScroll:true}); });
}
function showPick(){
  const slot=STEPS[step].pick, k=S[slot], t=TANKS[k], two=slot==='tank2';
  speaker=k; hop(k); look({x:LX[k],hw:3.4,nw:2.1,hh:2.25,shift:.17});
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
  const r=e.target.getBoundingClientRect(), u=r.height/(2*view.d*Math.tan(15*Math.PI/180)), x=view.x+(e.clientX-r.left-r.width/2)/u, k=LK.find(q=>Math.abs(LX[q]-x)<1.4); if(!k) return;
  if(step>=0&&STEPS[step].pick){ if(S[STEPS[step].pick]!==k){ S[STEPS[step].pick]=k; showPick(); } } else { hop(k); sfx('tick'); }
});
document.addEventListener('keydown',e=>{ if($('#setup').hidden||!$('#editorModal').hidden||step<0) return; if(e.key==='Escape') goStep(step-1); else if(STEPS[step].pick&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){ e.preventDefault(); turnPick(e.key==='ArrowLeft'?-1:1); } });
function boot(){ buildLobby(); paintSound(); showTitle(); playMusic('lobby'); }
