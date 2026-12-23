"use strict";
// 3D 장난감 세계: 탱크 모형, 지형, 종이 소품
/* ===================== 3D 렌더링 (게임 판정은 2D 평면 그대로) ===================== */
// 게임 좌표(px, 아래로 +y) → 3D 좌표(단위, 위로 +y). 화면 평면 z=0 이 캔버스와 정확히 겹치도록 카메라를 맞춰요.
const S3=40, EYE=13, CAMD=40, TZ=-0.7, DEPTH3=10, BOT3=-0.6, TSEG=300, TZS=6;
const X3=px=>px/S3-15, Y3=py=>(H-py)/S3;
let USE3D=false, R3=null, S3D=null, terrainDirty=true;
const glCanvas=$('#gl');
try{
  if(window.THREE){
    R3=new THREE.WebGLRenderer({canvas:glCanvas,antialias:true,alpha:true,powerPreference:'high-performance'});
    R3.setPixelRatio(Math.min(1.75,window.devicePixelRatio||1));
    R3.shadowMap.enabled=true; R3.shadowMap.type=THREE.PCFSoftShadowMap;
    R3.outputEncoding=THREE.LinearEncoding; R3.toneMapping=THREE.NoToneMapping; // 색 그대로(이중 감마로 뿌옇게 바래는 문제 해결)
    USE3D=true;
  }
}catch(e){ USE3D=false; R3=null; }
if(!USE3D) glCanvas.hidden=true; else $('#stage').classList.add('d3');

const THEME3={
  field:{sky:'linear-gradient(#5aaee8 0%,#a8d9f5 55%,#e8f3e4 100%)',top:['#b5cf8e','#a3c27c'],bands:[[0,'#8fb86a'],[.14,'#a8723f'],[.7,'#95603a'],[1.5,'#7d4f2f'],[2.6,'#654027'],[12,'#523320']],tuft:'#93b26a',tufts:60,rocks:18,mtn:'#8ea8c8',cap:null,floor:'#a5cf85',fog:'#d6ecf3',mesa:null},
  desert:{sky:'linear-gradient(#4fa7e6 0%,#9fd3f3 50%,#f3e3c4 100%)',top:['#e2bd84','#cfa66b'],bands:[[0,'#c99a5e'],[.35,'#b8743f'],[.9,'#a35f34'],[1.6,'#8c4f2d'],[2.6,'#6f3f26'],[12,'#5a3320']],tuft:'#d2ad62',tufts:55,rocks:18,mtn:'#9c93b8',cap:null,floor:'#d8b98a',fog:'#ecdfc6',mesa:null},
  snow:{sky:'linear-gradient(#6fa6d8 0%,#b7d6ef 55%,#f1f6fb 100%)',top:['#ffffff','#e3ecf6'],bands:[[0,'#f2f6fb'],[.22,'#9a8a7a'],[.8,'#837362'],[1.6,'#6c5d50'],[2.6,'#574a40'],[12,'#463b33']],tuft:'#cfdbe7',tufts:0,rocks:30,mtn:'#a9b9d2',cap:'#ffffff',floor:'#eef3f9',fog:'#e4edf6',mesa:null}
};
const P3=(c,r=.32,cc=.7)=>new THREE.MeshPhysicalMaterial({color:c,roughness:r,metalness:0,clearcoat:cc,clearcoatRoughness:.22});
const M3=(c,r=.85)=>new THREE.MeshStandardMaterial({color:c,roughness:r});
function shadowAll(o){ o.traverse(m=>{ if(m.isMesh){ m.castShadow=true; m.receiveShadow=true; } }); return o; }


/* ---------- 외곽선(카툰 테두리)과 발밑 그림자 ---------- */
const OUTLINE_COL=INK;
function outlineMat(t){
  const m=new THREE.MeshBasicMaterial({color:OUTLINE_COL,side:THREE.BackSide});
  m.onBeforeCompile=sh=>{ sh.uniforms.uOT={value:t}; sh.vertexShader='uniform float uOT;\n'+sh.vertexShader.replace('#include <begin_vertex>','vec3 transformed = position + normalize(normal) * uOT;'); };
  m.customProgramCacheKey=()=>'qf-outline';
  return m;
}
function outline3D(root,T){
  root.updateMatrixWorld(true);
  const inv=new THREE.Matrix4().copy(root.matrixWorld).invert(), rel=new THREE.Matrix4(), sc=new THREE.Vector3(), q0=new THREE.Quaternion(), p0=new THREE.Vector3();
  const list=[]; root.traverse(o=>{ if(o.isMesh&&!o.userData.noOutline) list.push(o); });
  for(const o of list){
    const type=o.geometry.type;
    if(type==='CircleGeometry'||type==='TubeGeometry'||o.material.isMeshBasicMaterial||o.material.side===THREE.BackSide) continue;
    rel.multiplyMatrices(inv,o.matrixWorld); rel.decompose(p0,q0,sc);
    const k=(Math.abs(sc.x)+Math.abs(sc.y)+Math.abs(sc.z))/3||1;
    let ol;
    if(type==='BoxGeometry'){
      const pr=o.geometry.parameters; ol=new THREE.Mesh(o.geometry,new THREE.MeshBasicMaterial({color:OUTLINE_COL,side:THREE.BackSide}));
      ol.scale.set(1+2*T/(pr.width*Math.abs(sc.x)),1+2*T/(pr.height*Math.abs(sc.y)),1+2*T/(pr.depth*Math.abs(sc.z)));
    } else ol=new THREE.Mesh(o.geometry,outlineMat(T/k));
    ol.userData.noOutline=true; ol.castShadow=false; ol.receiveShadow=false; o.add(ol);
  }
}
let blobTex=null;
function getBlobTex(){
  if(blobTex) return blobTex;
  const c=document.createElement('canvas'); c.width=c.height=128; const x=c.getContext('2d');
  const g=x.createRadialGradient(64,64,4,64,64,64); g.addColorStop(0,'rgba(20,24,36,.85)'); g.addColorStop(.55,'rgba(20,24,36,.35)'); g.addColorStop(1,'rgba(20,24,36,0)');
  x.fillStyle=g; x.fillRect(0,0,128,128); blobTex=new THREE.CanvasTexture(c); return blobTex;
}
/* ---------- 장난감 탱크 부품 ---------- */
function eyes3D(){
  const g=new THREE.Group(), lids=[];
  [.3,-.3].forEach((z,i)=>{
    const eg=new THREE.Group(); eg.position.z=z;
    eg.add(new THREE.Mesh(new THREE.SphereGeometry(.34,32,24),P3('#fbfbf6',.25,.9)));
    const pu=new THREE.Mesh(new THREE.SphereGeometry(.17,24,18),P3('#151a22',.15,1)); pu.position.set(.23,.03,i===0?.12:.05); eg.add(pu);
    const gl=new THREE.Mesh(new THREE.SphereGeometry(.045,10,8),new THREE.MeshBasicMaterial({color:'#ffffff'})); gl.position.set(.34,.11,i===0?.18:.11); eg.add(gl);
    g.add(eg); lids.push(eg);
  });
  return {g,lids};
}
function wheel3D(r,woodCol='#a8602e'){
  const g=new THREE.Group();
  g.add(new THREE.Mesh(new THREE.TorusGeometry(r*.8,r*.26,16,40),P3(woodCol,.55,.3)));
  const disc=new THREE.Mesh(new THREE.CylinderGeometry(r*.68,r*.68,r*.2,32),P3('#7c4422',.7,.1)); disc.rotation.x=Math.PI/2; g.add(disc);
  for(let k=0;k<2;k++){ const sp=new THREE.Mesh(new THREE.BoxGeometry(r*.22,r*1.3,r*.26),P3('#f4b733')); sp.rotation.z=Math.PI/4+k*Math.PI/2; sp.position.z=r*.06; g.add(sp); }
  const hub=new THREE.Mesh(new THREE.CylinderGeometry(r*.25,r*.28,r*.7,20),P3('#3f93bf')); hub.rotation.x=Math.PI/2; g.add(hub);
  return g;
}
function barrel3D(len,r,col,band){
  const g=new THREE.Group();
  const tube=new THREE.Mesh(new THREE.CylinderGeometry(r*1.12,r,len,40,1,true),P3(col)); tube.rotation.z=-Math.PI/2; tube.position.x=len/2; g.add(tube);
  const rear=new THREE.Mesh(new THREE.SphereGeometry(r,24,16),P3(col)); g.add(rear);
  const lip=new THREE.Mesh(new THREE.TorusGeometry(r*1.15,r*.28,16,40),P3(col)); lip.rotation.y=Math.PI/2; lip.position.x=len; g.add(lip);
  const hole=new THREE.Mesh(new THREE.CircleGeometry(r*1.08,32),M3('#0b1f2d',1)); hole.rotation.y=Math.PI/2; hole.position.x=len-.08; g.add(hole);
  const b=new THREE.Mesh(new THREE.CylinderGeometry(r*1.2,r*1.2,len*.16,32),P3(band)); b.rotation.z=-Math.PI/2; b.position.x=len*.62; g.add(b);
  return g;
}
// 모든 탱크는 +x(오른쪽)를 보고, 바닥이 y=0. 반환: {g, body, pivot, lids, shield}
function makeTank3D(key,line=.16){
  const g=new THREE.Group(), body=new THREE.Group(); g.add(body);
  let pivot=new THREE.Group(), lids=[], K=.44;
  if(key==='turtle'){
    const tread=new THREE.Mesh(new THREE.BoxGeometry(2.7,.52,1.3),P3('#4a4f63',.5,.4)); tread.position.y=.32; body.add(tread);
    for(const x of [-.9,0,.9]) for(const z of [.66,-.66]){ const w=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,.1,20),P3('#9aa0b5',.4)); w.rotation.x=Math.PI/2; w.position.set(x,.32,z); body.add(w); }
    const shell=new THREE.Mesh(new THREE.SphereGeometry(1.15,40,24,0,Math.PI*2,0,Math.PI/2),P3('#46b35c')); shell.scale.set(1.12,.88,.86); shell.position.y=.56; body.add(shell);
    [[0,1.0,.55],[-.6,.85,.5],[.6,.85,.5],[-.25,1.05,-.1],[.35,.6,.82],[-.45,.55,.85]].forEach(([x,y,z])=>{ const s=new THREE.Mesh(new THREE.SphereGeometry(.26,20,12),P3('#86da74',.35)); s.scale.set(1,1,.42); s.position.set(x,y+.05,z*.86); s.lookAt(x*2,(y-.56)*2+.56,z*2); body.add(s); });
    const head=new THREE.Mesh(new THREE.SphereGeometry(.42,28,20),P3('#9be07f')); head.position.set(1.5,.82,0); body.add(head);
    const e=eyes3D(); e.g.scale.setScalar(.62); e.g.position.set(1.6,1.12,0); body.add(e.g); lids=e.lids;
    const tail=new THREE.Mesh(new THREE.SphereGeometry(.16,16,12),P3('#9be07f')); tail.position.set(-1.38,.55,0); body.add(tail);
    pivot.position.set(.05,1.22,0); pivot.add(barrel3D(1.55,.24,'#2f8a48','#f4b733')); K=.44;
  } else if(key==='rabbit'){
    for(const x of [-.72,.72]) for(const z of [.56,-.56]){ const w=wheel3D(.42); w.position.set(x,.42,z); body.add(w); }
    const torso=new THREE.Mesh(new THREE.SphereGeometry(1,40,28),P3('#fff1e2',.3)); torso.scale.set(1.22,.82,.8); torso.position.y=1.12; body.add(torso);
    [[-.42,2.2,.2,.38],[-.08,2.25,-.16,.14]].forEach(([x,y,z,rz])=>{
      const ear=new THREE.Group(); ear.position.set(x,y,z); ear.rotation.z=rz;
      const o=new THREE.Mesh(new THREE.SphereGeometry(1,24,16),P3('#fff1e2',.3)); o.scale.set(.25,.9,.16); ear.add(o);
      const i2=new THREE.Mesh(new THREE.SphereGeometry(1,20,12),P3('#ffb3c1',.4)); i2.scale.set(.13,.68,.08); i2.position.z=.09; ear.add(i2);
      body.add(ear);
    });
    const e=eyes3D(); e.g.scale.setScalar(.82); e.g.position.set(.72,1.42,0); body.add(e.g); lids=e.lids;
    const nose=new THREE.Mesh(new THREE.SphereGeometry(.09,12,10),P3('#ff8fa3')); nose.position.set(1.2,1.08,.18); body.add(nose);
    const tail=new THREE.Mesh(new THREE.SphereGeometry(.26,18,14),P3('#ffffff',.6,.1)); tail.position.set(-1.25,1.1,0); body.add(tail);
    pivot.position.set(.3,.98,0); pivot.add(barrel3D(1.65,.25,'#e5484d','#ffffff'));
    [.24,-.24].forEach(z=>{ const fin=new THREE.Mesh(new THREE.BoxGeometry(.42,.06,.3),P3('#f4b733')); fin.position.set(.15,0,z*1.4); fin.rotation.y=z>0?.3:-.3; pivot.add(fin); });
    K=.42;
  } else {
    const puff=new THREE.Group(); body.add(puff);
    [[-.75,1.12,0,.6],[0,1.38,0,.76],[.72,1.12,0,.6],[0,.9,.2,.62],[-.32,1.2,.38,.5],[.36,1.2,.38,.5],[0,1.2,-.35,.6]].forEach(([x,y,z,r])=>{ const m=new THREE.Mesh(new THREE.SphereGeometry(r,28,20),P3('#d9e9ff',.45,.5)); m.position.set(x,y,z); puff.add(m); });
    const e=eyes3D(); e.g.scale.setScalar(.7); e.g.position.set(.5,1.42,.42); body.add(e.g); lids=e.lids;
    const cheek=new THREE.Mesh(new THREE.SphereGeometry(.1,12,10),P3('#ffb3c1',.5)); cheek.position.set(.86,1.15,.55); body.add(cheek);
    const curve=new THREE.CatmullRomCurve3([new THREE.Vector3(-.55,1.75,0),new THREE.Vector3(-.85,2.1,0),new THREE.Vector3(-.95,2.32,0)]);
    body.add(new THREE.Mesh(new THREE.TubeGeometry(curve,16,.025,6),M3('#5a5a66',.6)));
    const bal=new THREE.Mesh(new THREE.SphereGeometry(.36,24,18),P3('#ffc83a',.25,.9)); bal.scale.y=1.18; bal.position.set(-.98,2.72,0); body.add(bal);
    pivot.position.set(.55,1.02,0); pivot.add(barrel3D(1.45,.24,'#4f7fe0','#f4b733')); K=.42;
  }
  body.add(pivot);
  const shield=new THREE.Mesh(new THREE.SphereGeometry(1.9,32,24),new THREE.MeshPhysicalMaterial({color:'#9fd0ff',transparent:true,opacity:.22,roughness:.1,clearcoat:1,depthWrite:false}));
  shield.position.y=1.2; shield.visible=false; g.add(shield);
  shadowAll(body);
  outline3D(body,line);
  g.userData.K=K;
  return {g,body,pivot,lids,shield,K};
}

/* ---------- 황금 오라 텍스처 ---------- */
let auraTex=null;
function getAuraTex(){
  if(auraTex) return auraTex;
  const c=document.createElement('canvas'); c.width=c.height=256; const x=c.getContext('2d');
  const g=x.createRadialGradient(128,128,8,128,128,128); g.addColorStop(0,'rgba(255,240,160,1)'); g.addColorStop(.35,'rgba(255,210,70,.55)'); g.addColorStop(1,'rgba(255,200,60,0)');
  x.fillStyle=g; x.fillRect(0,0,256,256);
  x.translate(128,128); x.fillStyle='rgba(255,220,90,.45)';
  for(let i=0;i<12;i++){ x.rotate(Math.PI/6); x.beginPath(); x.moveTo(0,0); x.lineTo(126,-10); x.lineTo(126,10); x.closePath(); x.fill(); }
  auraTex=new THREE.CanvasTexture(c); return auraTex;
}

/* ---------- 종이 오림 소품: 장난감 상자 무대의 하늘과 산 ---------- */
function paperCut(shape,face,depth=.3){ const m=new THREE.Mesh(new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:false,curveSegments:10}),[new THREE.MeshBasicMaterial({color:face,fog:false}),new THREE.MeshBasicMaterial({color:'#b98d5c',fog:false})]); m.userData.noOutline=true; return m; }
function paperCloud(){
  const s=new THREE.Shape(); s.moveTo(-2.6,0); s.bezierCurveTo(-3.6,0,-3.5,1.25,-2.4,1.2); s.bezierCurveTo(-2.4,2.4,-.9,2.5,-.6,1.75); s.bezierCurveTo(0,3,1.9,2.6,1.8,1.3); s.bezierCurveTo(3.2,1.4,3.2,0,2.4,0); s.lineTo(-2.6,0);
  const g=new THREE.Group(); g.add(paperCut(s,'#fffaf0',.22));
  for(const x of [-1.5,1.1]){ const r=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,14,5),new THREE.MeshBasicMaterial({color:'#8a6a48'})); r.position.set(x,8.6,.1); g.add(r); }
  return g;
}
function paperMountain(col,light=0,snow=false){
  const g=new THREE.Group(), c=new THREE.Color(col).offsetHSL(0,0,light);
  const s=new THREE.Shape(); s.moveTo(-14,0); s.lineTo(-7.5,6.2); s.lineTo(-5.2,4.6); s.lineTo(0,10.4); s.lineTo(4.2,5.8); s.lineTo(6.6,7.6); s.lineTo(14,0); s.lineTo(-14,0);
  g.add(paperCut(s,c,.5));
  const t=new THREE.Shape(); t.moveTo(0,10.4); t.lineTo(-2.7,7.4); t.lineTo(-1.5,7.9); t.lineTo(-.5,6.8); t.lineTo(.7,7.9); t.lineTo(2.4,7.75); t.lineTo(0,10.4);
  const cap=paperCut(t,snow?'#ffffff':new THREE.Color(c).offsetHSL(0,0,.1),.1); cap.position.z=.52; g.add(cap);
  return g;
}

/* ---------- 장면 만들기 ---------- */
function makeCam(){
  const cam=new THREE.PerspectiveCamera(30,W/H,1,500); cam.position.set(0,EYE,CAMD);
  const n=1; cam.projectionMatrix.makePerspective(-15*n/CAMD,15*n/CAMD,(16-EYE)*n/CAMD,(0-EYE)*n/CAMD,n,500);
  cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
  return cam;
}
function disposeScene(sc){ sc.traverse(o=>{ if(o.geometry) o.geometry.dispose(); if(o.material){ (Array.isArray(o.material)?o.material:[o.material]).forEach(m=>m.dispose()); } }); }
function build3D(){
  if(S3D) disposeScene(S3D.scene);
  const th=THEME3[curThemeKey]||THEME3.field;
  $('#stage').style.background=th.sky;
  const scene=new THREE.Scene(); scene.fog=new THREE.Fog(th.fog,46,135);
  const cam=makeCam();
  scene.add(new THREE.HemisphereLight(0xeaf4ff,0xc79a62,.6));
  const sun=new THREE.DirectionalLight(0xfff1d6,.6); sun.position.set(-10,24,22); sun.target.position.set(0,6,0);
  sun.castShadow=true; sun.shadow.mapSize.set(2048,2048); Object.assign(sun.shadow.camera,{left:-18,right:18,top:14,bottom:-6,near:1,far:80}); sun.shadow.bias=-.0008; sun.shadow.radius=3;
  scene.add(sun,sun.target);
  const rim=new THREE.DirectionalLight(0xffffff,.22); rim.position.set(6,10,-24); scene.add(rim);
  const flash=new THREE.PointLight(0xffb347,0,14,2); flash.position.set(0,5,2); scene.add(flash);

  // 원경
  [[-36,-94,1.6,.1],[4,-96,1.85,.12],[42,-93,1.6,.1],[-17,-80,1.1,.03],[24,-78,1.2,.02]].forEach(([x,z,k,l])=>{ const m=paperMountain(th.mtn,l,!!th.cap); m.scale.setScalar(k*.8); m.position.set(x,2.2,z); scene.add(m); });
  if(th.mesa){ const ms=new THREE.Mesh(new THREE.CylinderGeometry(3,3.8,4.5,9),M3(th.mesa)); ms.position.set(-20,5.5,-40); scene.add(ms); }
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(300,160),M3(th.floor,1)); floor.rotation.x=-Math.PI/2; floor.position.set(0,3.5,-90); scene.add(floor);
  const sunBall=new THREE.Mesh(new THREE.SphereGeometry(3.2,24,16),new THREE.MeshBasicMaterial({color:'#ffe27a',fog:false})); sunBall.position.set(-30,27,-80); scene.add(sunBall);
  const cl=[];
  [[-22,15.5,-40,1.5],[-2,17.2,-48,1.8],[18,15,-42,1.35],[34,16.8,-50,1.6]].forEach(([x,y,z,sc])=>{ const g=paperCloud(); g.position.set(x,y,z); g.scale.setScalar(sc); scene.add(g); cl.push(g); });

  // 지형: 윗면 + 앞 단면
  const nT=(TSEG+1)*(TZS+1), tPos=new Float32Array(nT*3), tCol=new Float32Array(nT*3), tIdx=[], tNoise=new Float32Array(nT);
  const cA=new THREE.Color(th.top[0]), cB=new THREE.Color(th.top[1]), tc=new THREE.Color();
  let sd=11; const rnd=()=>{ sd=(sd*16807)%2147483647; return sd/2147483647; };
  for(let j=0;j<=TZS;j++) for(let i=0;i<=TSEG;i++){
    const k=j*(TSEG+1)+i, x=i*4;
    tNoise[k]=j===0?0:(rnd()-.5)*.1;
    tc.copy(cA).lerp(cB,.5+.5*Math.sin(x*.05+j*1.3)*Math.cos(j*.9+x*.013)); tc.offsetHSL(0,-.04*j/TZS,(rnd()-.5)*.03+.07*j/TZS);
    tCol.set([tc.r,tc.g,tc.b],k*3);
  }
  for(let j=0;j<TZS;j++) for(let i=0;i<TSEG;i++){ const a=j*(TSEG+1)+i,b=a+1,c2=a+TSEG+1,d=c2+1; tIdx.push(a,b,c2,b,d,c2); }
  const topGeo=new THREE.BufferGeometry(); topGeo.setAttribute('position',new THREE.BufferAttribute(tPos,3)); topGeo.setAttribute('color',new THREE.BufferAttribute(tCol,3)); topGeo.setIndex(tIdx);
  const top=new THREE.Mesh(topGeo,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.95})); top.receiveShadow=true; scene.add(top);
  // 흙 층은 번지지 않게 경계를 또렷이: 층마다 위·아래 꼭짓점을 따로 둠
  const strata=[]; th.bands.forEach((b,i)=>{ strata.push([b[0],b[1],i]); strata.push([i+1<th.bands.length?th.bands[i+1][0]:14,b[1],i+1]); });
  const RB=strata.length, fPos=new Float32Array((TSEG+1)*RB*3), fCol=new Float32Array((TSEG+1)*RB*3), fIdx=[];
  for(let i=0;i<=TSEG;i++) for(let r=0;r<RB;r++){ tc.set(strata[r][1]); fCol.set([tc.r,tc.g,tc.b],(i*RB+r)*3); }
  for(let i=0;i<TSEG;i++) for(let r=0;r<RB-1;r++){ const a=i*RB+r,b=a+1,c2=(i+1)*RB+r,d=c2+1; fIdx.push(a,b,c2,b,d,c2); }
  const frontGeo=new THREE.BufferGeometry(); frontGeo.setAttribute('position',new THREE.BufferAttribute(fPos,3)); frontGeo.setAttribute('color',new THREE.BufferAttribute(fCol,3)); frontGeo.setIndex(fIdx);
  const front=new THREE.Mesh(frontGeo,new THREE.MeshBasicMaterial({vertexColors:true})); scene.add(front);

  // 풀 · 돌
  const blade=new THREE.ConeGeometry(.04,.6,4); blade.translate(0,.3,0);
  const tufts=[];
  for(let k=0;k<th.tufts;k++){ const cx=rnd()*W, cz=-3.2-rnd()*(DEPTH3-4); const n=8+Math.floor(rnd()*9); for(let j=0;j<n;j++) tufts.push({px:clamp(cx+(rnd()-.5)*18,0,W),z:cz+(rnd()-.5)*.5,rx:(rnd()-.5)*.9,rz:(rnd()-.5)*.9,s:.45+rnd()*.6,l:(rnd()-.5)*.1}); }
  let grass=null;
  if(tufts.length){ grass=new THREE.InstancedMesh(blade,M3(th.tuft,.85),tufts.length); grass.castShadow=true; tufts.forEach((t,i)=>{ tc.set(th.tuft).offsetHSL(0,0,t.l); grass.setColorAt(i,tc); }); scene.add(grass); }
  const rocks=[]; const rockGeo=new THREE.IcosahedronGeometry(.3,1);
  for(let k=0;k<th.rocks;k++){ const r=new THREE.Mesh(rockGeo,M3(rnd()<.5?'#a9a49b':'#8f8a82',.8)); const sc=.4+rnd()*1.2; r.scale.set(sc,sc*.55,sc*.8); r.rotation.y=rnd()*3; r.castShadow=r.receiveShadow=true; r.userData={px:rnd()*W,z:-3-rnd()*(DEPTH3-3.6),h:.05*sc}; scene.add(r); rocks.push(r); }

  // 탱크
  const tanks=game.players.map(p=>{ const t=makeTank3D(p.key); scene.add(t.g);
    const aura=new THREE.Mesh(new THREE.PlaneGeometry(3.6,3.6),new THREE.MeshBasicMaterial({map:getAuraTex(),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false})); aura.visible=false; scene.add(aura); t.aura=aura;
    const foot=new THREE.Group();
    const blob=new THREE.Mesh(new THREE.PlaneGeometry(4.2,2.2),new THREE.MeshBasicMaterial({map:getBlobTex(),transparent:true,depthWrite:false,opacity:.55}));
    blob.rotation.x=-Math.PI/2; foot.add(blob);
    const ring=new THREE.Mesh(new THREE.TorusGeometry(1.25,.09,10,48),new THREE.MeshStandardMaterial({color:p.color,emissive:p.color,emissiveIntensity:.55,roughness:.4}));
    ring.rotation.x=-Math.PI/2; ring.scale.set(1,.55,1); ring.position.y=.04; foot.add(ring);
    scene.add(foot); t.foot=foot;
    t.blinkAt=rand(1,4); return t; });

  S3D={scene,cam,top,topGeo,tPos,tNoise,front,frontGeo,fPos,bands:strata,grass,tufts,rocks,tanks,flash,clouds:cl,proj:[],projMats:{},projGeo:new THREE.SphereGeometry(.16,20,14)};
  terrainDirty=true; updateTerrain3D(); resize3D();
}
function gClamp(px){ const i=clamp(Math.round(px),0,W); return Math.min(ground[i],H+24); }
function updateTerrain3D(){
  const s=S3D; if(!s) return;
  const tp=s.tPos;
  for(let j=0;j<=TZS;j++) for(let i=0;i<=TSEG;i++){
    const k=j*(TSEG+1)+i, gy=gClamp(i*4), y=Math.max(BOT3,Y3(gy)+(gy>=H?0:s.tNoise[k]));
    tp[k*3]=X3(i*4); tp[k*3+1]=y; tp[k*3+2]=-DEPTH3*j/TZS;
  }
  s.topGeo.attributes.position.needsUpdate=true; s.topGeo.computeVertexNormals();
  const RB=s.bands.length, fp=s.fPos;
  for(let i=0;i<=TSEG;i++){
    const gy=gClamp(i*4), t=Math.max(BOT3,Y3(gy));
    for(let r=0;r<RB;r++){ const n=s.bands[r][2], d=s.bands[r][0]+(n>0&&n<RB/2?.12*Math.sin(i*.13+n*2)+.05*Math.sin(i*.41+n):0); const k=(i*RB+r)*3; fp[k]=X3(i*4); fp[k+1]=Math.max(BOT3,t-d); fp[k+2]=0; }
  }
  s.frontGeo.attributes.position.needsUpdate=true; s.frontGeo.computeBoundingSphere();
  const m=new THREE.Matrix4(), q=new THREE.Quaternion(), e=new THREE.Euler(), sc=new THREE.Vector3(), p=new THREE.Vector3();
  if(s.grass){ s.tufts.forEach((t,i)=>{ const gy=gClamp(t.px); const hole=gy>=H; e.set(t.rx,0,t.rz); q.setFromEuler(e); sc.set(hole?0:1,hole?0:t.s,hole?0:1); p.set(X3(t.px),Y3(gy)-.03,t.z); m.compose(p,q,sc); s.grass.setMatrixAt(i,m); }); s.grass.instanceMatrix.needsUpdate=true; }
  s.rocks.forEach(r=>{ const gy=gClamp(r.userData.px); r.visible=gy<H; r.position.set(X3(r.userData.px),Y3(gy)+r.userData.h,r.userData.z); });
  terrainDirty=false;
}
function resize3D(){
  if(!R3) return; const w=glCanvas.clientWidth, h=glCanvas.clientHeight; if(!w||!h) return;
  if(glCanvas.width!==Math.round(w*R3.getPixelRatio())||glCanvas.height!==Math.round(h*R3.getPixelRatio())) R3.setSize(w,h,false);
}
window.addEventListener('resize',()=>{ if(USE3D) resize3D(); });
function flash3D(x,y,buff,r){ if(!S3D) return; S3D.flash.position.set(X3(x),Y3(y)+.4,1.5); S3D.flash.color.set(buff==='good'?'#ffd84d':buff==='bad'?'#9aa3b5':'#ffb347'); S3D.flash.intensity=buff==='bad'?1.2:3.2; S3D.flash.distance=r/S3*5; }
function projMat(key,col,glow){
  const s=S3D; if(s.projMats[key]) return s.projMats[key];
  const m=new THREE.MeshPhysicalMaterial({color:col,roughness:.25,clearcoat:1,emissive:glow?col:'#000000',emissiveIntensity:glow?.8:0});
  return (s.projMats[key]=m);
}
function render3D(){
  const s=S3D; if(!s||!game) return;
  resize3D();
  if(terrainDirty) updateTerrain3D();
  const t=game.timer;
  // 카메라 흔들림
  const sh=game.shake/S3*.5; s.cam.position.set(sh?rand(-1,1)*sh:0,EYE+(sh?rand(-1,1)*sh:0),CAMD);
  // 탱크
  game.players.forEach((p,i)=>{
    const T=s.tanks[i]; if(!T) return;
    T.g.visible=!(p.dead&&p.fell);
    const K=T.K;
    T.g.position.set(X3(p.x),Y3(p.y)-.03,TZ);
    T.g.scale.set(p.face*K,K,K);
    T.g.rotation.z=(p.dead?Math.PI:0)+p.tilt*Math.PI/180;
    if(p.dead) T.g.position.y+=1.1;
    T.pivot.rotation.z=p.rel*Math.PI/180;
    T.body.position.y=p.key==='cloud'?.12+.06*Math.sin(t*2.4+i):0;
    if(t>T.blinkAt){ T.blinkAt=t+rand(2.5,5); T.blinkEnd=t+.13; }
    const bl=(T.blinkEnd&&t<T.blinkEnd)?.12:1; T.lids.forEach(l=>l.scale.y=bl);
    T.shield.visible=!!p.shield&&!p.dead;
    T.foot.visible=!p.dead&&!(p.fell);
    if(T.foot.visible){ T.foot.position.set(X3(p.x),Y3(p.y)+.03,TZ); T.foot.rotation.z=p.tilt*Math.PI/180; }
    const au=T.aura; au.visible=p.buff==='good'&&!p.dead;
    if(au.visible){ au.position.set(X3(p.x),Y3(p.y)+.55,TZ-1.2); au.rotation.z=t*.8; const pu=1+.06*Math.sin(t*4); au.scale.set(pu,pu,1); }
  });
  // 포탄
  while(s.proj.length<game.proj.length){ const m=new THREE.Mesh(s.projGeo,projMat('n',INK,false)); m.castShadow=true; const ol=new THREE.Mesh(s.projGeo,new THREE.MeshBasicMaterial({color:INK,side:THREE.BackSide})); ol.scale.setScalar(1.32); m.add(ol); s.scene.add(m); s.proj.push(m); }
  s.proj.forEach((m,i)=>{
    const sh2=game.proj[i]; m.visible=!!sh2&&sh2.y>-4000;
    if(!sh2) return;
    const bf=sh2.owner.buff;
    const key=sh2.mod==='special'?'sp':sh2.mod==='teleport'?'tp':sh2.mod==='power'?'pw':bf==='good'?'gd':bf==='bad'?'bd':'n';
    const col={sp:'#ffc83a',tp:'#a57cff',pw:'#ff6a55',gd:'#ffcf33',bd:'#8a93a6',n:'#2b3a55'}[key];
    m.material=projMat(key,col,key==='sp'||key==='gd'||key==='tp');
    const sc=(sh2.mod==='special'?1.5:1)*(bf==='good'?1.3:bf==='bad'?.8:1); m.scale.setScalar(sc);
    m.position.set(X3(sh2.x),Y3(sh2.y),TZ);
  });
  // 폭발 빛
  if(s.flash.intensity>0) s.flash.intensity=Math.max(0,s.flash.intensity-0.12);
  // 구름
  s.clouds.forEach((c,i)=>{ c.rotation.z=.03*Math.sin(t*.9+i*1.7); c.position.x+=(.004+game.wind*.01)*(1+i*.2); if(c.position.x>48) c.position.x=-48; if(c.position.x<-48) c.position.x=48; });
  R3.render(s.scene,s.cam);
}

