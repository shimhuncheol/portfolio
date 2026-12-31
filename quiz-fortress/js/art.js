"use strict";
// 그림: 불러오기와 그리기. 파일은 assets/ 에 있고, 같은 이름으로 바꾸면 게임 전체에 적용됨
const ART_FILES={
  turtle:'tanks/turtle',rabbit:'tanks/rabbit',cloud:'tanks/cloud','turtle-gun':'tanks/turtle-gun','rabbit-gun':'tanks/rabbit-gun','cloud-gun':'tanks/cloud-gun',
  'bg-title':'scenes/title','bg-field':'scenes/field','bg-desert':'scenes/desert','bg-snow':'scenes/snow',
  'top-field':'ground/field-top','top-desert':'ground/desert-top','top-snow':'ground/snow-top','soil-field':'ground/field-soil','soil-desert':'ground/desert-soil','soil-snow':'ground/snow-soil',
  boom:'fx/boom','boom-gold':'fx/boom-gold',smoke:'fx/smoke',dust:'fx/dust',ball:'fx/ball','ball-gold':'fx/ball-gold','ball-warp':'fx/ball-warp','ball-stone':'fx/ball-stone',
  cloud1:'fx/cloud1',cloud2:'fx/cloud2',halo:'fx/halo',bubble:'fx/bubble',rain:'fx/rain',
  aim:'items/aim',double:'items/double',power:'items/power',shield:'items/shield',teleport:'items/teleport',wind:'items/wind',special:'items/special'
};
const ART={};
function loadArt(){
  return Promise.all(Object.entries(ART_FILES).map(([k,f])=>new Promise(done=>{
    const im=new Image(), src=`assets/${f}.webp`; let n=0;
    im.onload=()=>{ ART[k]=im; (im.decode?im.decode().catch(()=>{}):Promise.resolve()).then(done); };
    im.onerror=()=>{ if(n++<2) setTimeout(()=>{ im.src=`${src}?r=${n}`; },700); else done(); }; // 못 받으면 두 번 더 시도
    im.src=src;
  })));
}
// 가운데 맞춰 그리기
function art(c,k,x,y,w,rot=0,alpha=1){
  const im=ART[k]; if(!im) return; const h=w*im.height/im.width;
  c.save(); c.globalAlpha*=alpha; c.translate(x,y); if(rot) c.rotate(rot); c.drawImage(im,-w/2,-h/2,w,h); c.restore();
}
/* 탱크: w=게임 속 너비, cx=바퀴 가운데, px·py=포신이 달리는 곳(그림 비율), gl=포신 길이, gx=포신 그림에서 회전축 위치 */
const SPR={
  turtle:{w:98,cx:.41,px:.445,py:.07,gl:54,gx:.145},
  rabbit:{w:102,cx:.53,px:.53,py:.4,gl:54,gx:.145},
  cloud:{w:98,cx:.5,px:.578,py:.35,gl:51,gx:.145}
};
// 포신 끝이 화면에서 어디인지(포탄이 거기서 나오는 것처럼 보이게)
function muzzleAt(p){
  const T=SPR[p.key], im=ART[p.key]; if(!im) return null; const h=T.w*im.height/im.width, r=p.tilt*Math.PI/180, a=p.angle*Math.PI/180, x=(T.px-T.cx)*T.w*p.face, y=h*(1-T.py);
  return {x:p.x+x*Math.cos(r)-y*Math.sin(r)+Math.cos(a)*T.gl*.8,y:p.y-x*Math.sin(r)-y*Math.cos(r)-Math.sin(a)*T.gl*.8};
}
function drawTank(c,key,x,y,face,angle,scale=1,o={}){
  const T=SPR[key], im=ART[key], g=ART[key+'-gun'], tilt=o.tilt||0, sq=o.sq||0; if(!im) return;
  const w=T.w, h=w*im.height/im.width;
  c.save(); c.translate(x,y); c.scale(scale,scale); c.rotate(-tilt*Math.PI/180); if(o.flip){ c.translate(0,-h*.8); c.scale(1,-1); }
  c.scale(1-sq,1+sq);
  c.save(); c.scale(face,1); c.drawImage(im,-w*T.cx,-h,w,h); c.restore();
  if(g){ const gh=T.gl*g.height/g.width; c.translate((T.px-T.cx)*w*face,-h*(1-T.py)); c.rotate(-(angle-tilt)*Math.PI/180); c.scale(1,face); c.drawImage(g,-T.gl*T.gx-(o.kick||0)*7,-gh/2,T.gl,gh); }
  c.restore();
}
