// 표지 그림 모음 — 그리는 법은 COVERS.md. 도화지는 viewBox="0 0 400 300".
// ---------- 도우미 (이름은 모두 cv로 시작) ----------
const cvN=n=>+n.toFixed(1);
const cvR=(x,y,w,h,c,r=0,e='')=>`<rect x="${cvN(x)}" y="${cvN(y)}" width="${cvN(w)}" height="${cvN(h)}" rx="${r}" class="${c}" ${e}/>`; // 네모
const cvC=(x,y,r,c,e='')=>`<circle cx="${cvN(x)}" cy="${cvN(y)}" r="${r}" class="${c}" ${e}/>`; // 동그라미
const cvE=(x,y,a,b,c,e='')=>`<ellipse cx="${cvN(x)}" cy="${cvN(y)}" rx="${a}" ry="${b}" class="${c}" ${e}/>`; // 타원
const cvP=(d,c,e='')=>`<path d="${d}" class="${c}" ${e}/>`; // 면
const cvL=(d,c,w=4,e='')=>`<path d="${d}" class="${c}" stroke-width="${w}" ${e}/>`; // 선
const cvT=(x,y,s,t,c,e='')=>`<text x="${cvN(x)}" y="${cvN(y)}" font-size="${s}" class="${c}" ${e}>${t}</text>`; // 글자
const cvG=(s,c='',e='')=>`<g class="${c}" ${e}>${s}</g>`; // 묶음(움직임을 거는 곳)
const cvM=(x,y,s,t='')=>`<g transform="translate(${cvN(x)} ${cvN(y)}) ${t}" class="vb">${s}</g>`; // 자리 옮기기·돌리기
const cvW=s=>`style="animation-delay:${s}s"`; // 늦게 시작
const cvB=(x,y,w,h,c,r=10,d=5,k=c+'d')=>cvR(x,y+d,w,h,k,r)+cvR(x,y,w,h,c,r); // 두께 있는 판(k: 아래 옆면 색)
const cvPg=(a,c,e='')=>cvP('M'+a.map(p=>cvN(p[0])+' '+cvN(p[1])).join('L')+'Z',c,e); // 점 이어 면
// 비스듬히 본 3D: x는 오른쪽 아래, y는 왼쪽 아래, z는 위. o=[뒤쪽 모서리 x, y, 한 칸 크기]
const cvI=(o,x,y,z=0)=>[o[0]+(x-y)*o[2]*.866,o[1]+(x+y)*o[2]*.5-z*o[2]];
const cvX=(o,x,y,z,w,d,h,t,l=t+'d',r=l)=>{const q=(a,b,c)=>cvI(o,a,b,c),X=x+w,Y=y+d,Z=z+h,R=[q(X,y,Z),q(X,Y,Z),q(X,Y,z),q(X,y,z)];
 return cvPg([q(x,Y,Z),q(X,Y,Z),q(X,Y,z),q(x,Y,z)],l)+cvPg(R,r)+(r==l?cvPg(R,'sh'):'')+cvPg([q(x,y,Z),q(X,y,Z),q(X,Y,Z),q(x,Y,Z)],t)}; // 상자

// 위에서 본 자동차: 가운데(x,y), 칸 수, 방향(도)
const cvCar=(x,y,n,a,c,d=c+'d')=>{const L=n*36-8,H=26,t=a*Math.PI/180,o=(p,q)=>`transform="translate(${cvN(p*Math.cos(t)+q*Math.sin(t))} ${cvN(-p*Math.sin(t)+q*Math.cos(t))})"`;
 const f=L/2,wh=[-f+13,f-14,...(n>2?[f-46]:[])].map(q=>cvR(q-6,-H/2-3,12,H+6,'k',3)).join('');
 const top=n>2?cvR(-f,-H/2,L-36,H,c,5)+cvR(f-33,-H/2+1,33,H-2,c,8)+cvR(f-34,-H/2+2,3,H-4,d)+cvP(`M${f-12} -9q5 9 0 18l-8-2v-14z`,'k')+[0,1,2].map(i=>cvR(-f+10+i*17,-H/2+4,3,H-8,d,1.5)).join('')
  :cvR(-f,-H/2,L,H,c,9)+cvP(`M${-f+12} -9h32l8 4v10l-8 4h-32q-3-9 0-18z`,'k')+cvR(-f+19,-8,20,16,c,4)+cvR(-f+3,-3,6,2,'w',1)+cvR(-f+3,1,6,2,'w',1);
 return cvM(x,y,cvR(-f,-H/2,L,H,'sh',9,o(5,7))+wh+cvR(-f,-H/2,L,H,d,9,o(0,3))+top+cvR(f-4,-H/2+4,3,5,'w',1.5)+cvR(f-4,H/2-9,3,5,'w',1.5),`rotate(${a})`)};

// 개구리 직원: 발끝이 (0,0). c=옷 색, k=1이면 뒷모습
const cvFrog=(c,k=0)=>cvE(0,0,12,4.5,'sh')+cvR(-7,-6,5,6,'gd',2)+cvR(2,-6,5,6,'gd',2)+cvR(-9.5,-20,19,16,c,7)+cvR(1,-20,8.5,16,c+'d',6,'opacity=".55"')
 +cvC(-6.5,-34,5,'g')+cvC(6.5,-34,5,'g')+cvE(0,-26.5,13,9.5,'g')+(k?cvP('M-13-26.5a13 9.5 0 0 0 26 0a13 5 0 0 1-26 0z','gd'):
 cvC(-6.5,-34.5,3.4,'w')+cvC(6.5,-34.5,3.4,'w')+cvC(-6,-34,1.9,'k')+cvC(7,-34,1.9,'k')+cvL('M-5-24q5 4 10 0','sk',1.6));

// ---------- 표지 ----------
const COVERS={
'robodog':()=>{const H=[0,0x18,0x3C,0x66,0xC3,0x81,0,0],Z=[0,0,0,0,0x7E,0x7E,0,0]; // LED 눈: 웃는 눈, 조는 눈
 const eye=(x,a,c)=>{let o='';for(let r=0;r<8;r++)for(let q=0;q<8;q++)if(a[r]>>(7-q)&1)o+=cvC(x+q*8.4,69+r*8.4,c=='n2'?2.9:4,c);return o},two=(a,c)=>eye(171,a,c)+eye(276,a,c);
 const blk=(y,c,t,n)=>{const d=`M46 ${y}h112a6 6 0 0 1 6 6v20a6 6 0 0 1-6 6H86l-5 6H67l-5-6H46a6 6 0 0 1-6-6v-20a6 6 0 0 1 6-6z`;return cvG(cvP(d,c+'d'),'vb','transform="translate(0 4)"')+cvP(d,c)+(n?cvR(52,y+6,38,20,'w',10)+cvT(71,y+22,15,n,'k')+cvT(126,y+22.5,17,t,'k'):cvT(102,y+22.5,17,t,'k'))};
 return cvE(200,300,300,64,'n1')+cvE(254,257,92,8,'sh')+cvE(104,257,72,6,'sh')
 +cvG(cvL('M222 178L192 206L207 246M286 178L316 206L301 246','sn3',15)+cvC(207,247,10,'n4')+cvC(301,247,10,'n4')
 +cvR(232,142,44,24,'n3',6)+cvB(210,158,88,42,'n2',14,6,'n1')+cvR(238,172,32,12,'b',6)
 +cvC(219,180,10,'p')+cvC(289,180,10,'p')+cvC(192,206,8,'p')+cvC(316,206,8,'p')
 +cvB(148,46,212,106,'n4',44,6,'n3')+cvR(157,55,194,88,'k',36)+two(Array(8).fill(255),'n2')+cvC(253,88,7,'n3')+cvC(253,88,3,'b')+cvR(247,104,12,10,'n2',3)
 +cvG(two(H,'y'),'an cv-robodog-on')+cvG(two(Z,'n4'),'an cv-robodog-off','opacity="0"'),'an cv-robodog-hop')
 +blk(154,'g','앞으로','50')+blk(186,'y','초','2')+cvG(blk(218,'g','준비'),'an cv-robodog-blk')},

'rush':()=>{const X=60,Y=42,at=(c,r)=>[X+c*36,Y+r*36];let o=cvR(270,107,140,50,'n1')+cvL('M298 132H400','sn3',3,'stroke-dasharray="10 12"')+cvR(52,40,232,234,'sh',18)+cvB(52,34,232,232,'n3',18,6,'n2')+cvR(X-1,Y-1,218,218,'n1',10)+cvR(274,107,12,50,'n1');
 for(let r=0;r<6;r++)for(let c=0;c<6;c++)o+=cvR(X+c*36+2,Y+r*36+2,32,32,'n2',6);
 return o+cvR(X+4*36+2,Y+74,84,32,'r',6,'opacity=".28"')
 +cvCar(X+36,Y+18,2,180,'n4','n3')+cvCar(X+18,Y+4*36,2,-90,'g')+cvCar(X+4.5*36,Y+4*36,2,90,'n4','n3')+cvCar(X+2.5*36-18,Y+5.5*36,2,0,'p')
 +cvG(cvCar(X+5.5*36,Y+2*36,2,-90,'y'),'an cv-rush-yel')
 +cvG(cvCar(X+3.5*36,Y+1.5*36,3,90,'b'),'an cv-rush-truck')
 +cvG(cvCar(X+2*36,Y+2.5*36,2,0,'r'),'an cv-rush-red')+cvL('M320 122l10 10-10 10M338 122l10 10-10 10','sr',5)},

'chagok':()=>{const card=(x,y,w,c,k)=>cvB(x,y,w,28,'w',8,4,'n4')+cvP(`M${x+8} ${y}h6v28h-6a8 8 0 0 1-8-8v-12a8 8 0 0 1 8-8z`,c)+cvC(x+32,y+14,8,c)+cvL(`M${x+28} ${y+14}l3 3.500 5.500-6.500`,'sk',2.4)+cvR(x+50,y+7,w*.42,5,'n3',2.5)+cvR(x+50,y+17,w*.26,4,'n4',2)+cvR(x+w-50,y+8,38,12,c,6,'opacity=".55"');
 return cvB(44,40,312,116,'n1',14,5,'k')+cvR(150,52,112,92,'b',6,'opacity=".22"')+cvL('M150 52V144M262 52V144','sb',2,'stroke-dasharray="4 6"')
 +cvP('M88 128C136 34 262 34 312 128Z','p','opacity=".45"')+cvL('M58 143Q76 142 88 128M312 128Q324 142 342 143','sn3',4)+cvL('M58 128H342','sn3',2.5)+cvL('M88 128C136 34 262 34 312 128','sp',5)+cvC(88,128,5,'w')+cvC(312,128,5,'w')
 +cvG(cvM(243.3,65.7,cvC(0,0,22,'y','opacity=".28"')+cvC(0,0,14,'y')+cvP('M10-10A14 14 0 0 1-10 10A16 16 0 0 0 10-10Z','yd')),'an cv-chagok-sun')
 +cvE(200,268,150,7,'sh')
 +cvG(card(58,233,284,'g'),'an cv-chagok-c3')+cvG(card(68,199,264,'b'),'an cv-chagok-c2')+cvG(card(80,165,240,'r'),'an cv-chagok-c1')},

'circle':()=>{const r=68,n=12,s=2*Math.PI/n,cx=200,cy=110,y0=186,h=r*Math.cos(s/2),ch=2*r*Math.sin(s/2),x0=200-(n+1)*ch/4;
 // 꼭짓점이 위(0,0)이고 아래로 벌어진 부채꼴
 const wd=`M0 0L${cvN(-ch/2)} ${cvN(h)}A${r} ${r} 0 0 0 ${cvN(ch/2)} ${cvN(h)}Z`;let gh='',src='',mv='';
 for(let i=0;i<n;i++){const a=i*30+15,t=a*Math.PI/180,up=i%2==0,k=i==4?'p':up?'b':'bd',d=(i*.14).toFixed(2);
  const vx=x0+(i+1)*ch/2,vy=up?y0:y0+r,ra=up?0:180; // 아래 줄에서의 꼭짓점과 각도
  const c0=[vx,vy+(up?1:-1)*r/2],c1=[cx-Math.sin(t)*r/2,cy+Math.cos(t)*r/2];let da=a-ra;if(da>180)da-=360;if(da<-180)da+=360;
  gh+=cvM(cx,cy,cvP(wd,'n2'),`rotate(${a})`);
  src+=cvG(cvM(cx,cy,cvP(wd,k),`rotate(${a})`),'an cv-circle-src',cvW(d));
  mv+=`<g class="an cv-circle-mv" style="--x:${cvN(c1[0]-c0[0])}px;--y:${cvN(c1[1]-c0[1])}px;--a:${cvN(da)}deg;animation-delay:${d}s">${cvM(vx,vy,cvP(wd,k),`rotate(${ra})`)}</g>`}
 let ln='';for(let i=0;i<n/2;i++){const t=i*s;ln+=`M${cvN(cx-Math.sin(t)*r)} ${cvN(cy+Math.cos(t)*r)}L${cvN(cx+Math.sin(t)*r)} ${cvN(cy-Math.cos(t)*r)}`}
 const xl=x0,xr=x0+(n+1)*ch/2;
 return cvE(200,264,130,7,'sh')+cvC(cx,cy+6,r,'n1')+gh+src+cvL(ln,'sn1',2)+cvC(cx,cy,4,'w')
 +cvL(`M${cx+80} 92q46 26 38 82M${cx+108} 162l10 13 13-11`,'sn3',4)+cvL(`M${xl-14} ${y0}V${y0+r}M${xl-20} ${y0}h12M${xl-20} ${y0+r}h12`,'sw',3)+cvT(xl-34,y0+r/2+9,28,'r','w','font-style="italic"')
 +mv+cvT(xr+36,y0+r/2+9,28,'πr','w','font-style="italic"')},

'office':()=>{const o=[200,90,20],q=(x,y,z=0)=>cvI(o,x,y,z),B=(...a)=>cvX(o,...a),at=(x,y,s,z=0)=>{const p=q(x,y,z);return cvM(p[0],p[1],s)};
 const wallR=(x,z,w,h,c)=>cvPg([q(x,0,z+h),q(x+w,0,z+h),q(x+w,0,z),q(x,0,z)],c),wallL=(y,z,w,h,c)=>cvPg([q(0,y,z+h),q(0,y+w,z+h),q(0,y+w,z),q(0,y,z)],c);
 // 모니터: 화면이 왼쪽 아래(+y)를 봄
 const mon=(x,y,on)=>B(x+.35,y+.05,.9,.2,.12,.25,'n4','n3','n2')+B(x,y,1.12,.95,.12,.75,'n3',on?'b':'n2','n1');
 const desk=(x,y)=>B(x,y,0,.12,1.2,.8,'pd','pd')+B(x+2.2,y,0,.12,1.2,.8,'pd','pd')+B(x-.1,y-.05,.8,2.5,1.3,.14,'p');
 return cvE(200,254,150,14,'sh')+B(0,0,-.45,8,8,.45,'n2','n3','n1')
 +wallR(0,0,8,2.45,'n4')+wallL(0,0,8,2.45,'n3')+cvPg([q(-.25,-.25,2.45),q(8,-.25,2.45),q(8,0,2.45),q(0,0,2.45),q(0,8,2.45),q(-.25,8,2.45)],'w')
 +wallR(1,.8,2.1,1.2,'b')+wallR(3.5,.8,2.1,1.2,'b')+wallR(1.98,.8,.12,1.2,'w')+wallR(4.48,.8,.12,1.2,'w')
 +[0,1].map(i=>wallL(4.6,.35+i*.95,2.7,.8,'n1')+[['r',.6],['y',.5],['g',.65],['b',.55],['p',.6]].map(([c,h],j)=>wallL(4.75+((j*.48+i*.24)%2.4),.35+i*.95,.3,h,c)).join('')).join('')
 +wallL(1.2,.7,1.9,1.2,'w')+wallL(1.4,1.4,1.1,.2,'n4')+wallL(1.4,1.05,1.5,.2,'p')
 +at(7.2,.75,cvP('M-7-12h14l-2 12h-10z','w')+cvP('M0-12Q-16-18-13-34Q-3-28 0-12Q-4-32 4-42Q9-28 0-12Q4-28 15-30Q14-16 0-12Z','g'))
 +cvPg([q(3.1,5.4),q(7.4,5.4),q(7.4,7.4),q(3.1,7.4)],'bd','opacity=".35"')
 +at(2.3,1.35,cvG(cvFrog('b'),'an cv-office-type'))+desk(1.2,1.9)+mon(2.45,2.2,0)
 +at(5.7,1.35,cvG(cvFrog('r'),'an cv-office-type',cvW(.3)))+desk(4.6,1.9)+mon(5.85,2.2,0)
 +cvG(cvG(at(6.9,3.9,cvFrog('y')),'an cv-office-bob'),'an cv-office-walk')
 +desk(1.1,5)+mon(1.7,5.1,1)+at(2.2,6.75,cvG(cvFrog('p',1),'an cv-office-type',cvW(.15)))
 +desk(4.7,5.2)+mon(5.3,5.3,1)+at(5.8,6.95,cvG(cvFrog('b',1),'an cv-office-type',cvW(.45)))
 +cvM(q(2.3,1.35)[0]-34,q(2.3,1.35)[1]-74,cvP('M34 26l6 12 10-12z','w')+cvR(0,0,76,29,'w',12)+[0,1,2].map(i=>cvC(22+i*16,14.5,4.5,'bd',''.concat('')).replace('class="bd"',`class="bd an cv-office-dot" ${cvW(i*.18)}`)).join(''))},

'video-school':()=>{const pan=x=>cvB(x,46,158,204,'n2',14,6,'k'),bx=108.1,by=149.4;
 return pan(36)+pan(206)+[82,117,151,186].map(y=>cvL(`M50 ${y}H180`,'sn3',2,'opacity=".6"')).join('')+cvP('M64 186C116 186 116 82 168 82V186Z','b','opacity=".2"')+cvL('M64 186C116 186 116 82 168 82','sb',8)
 +cvM(64,186,cvR(-8,-8,16,16,'b',3),'rotate(45)')+cvM(168,82,cvR(-8,-8,16,16,'b',3),'rotate(45)')
 +[[78,184.300,.3],[93,174.600,.5],[138.900,95.300,.5],[153.900,83.800,.3]].map(p=>cvC(p[0],p[1],11,'p',`opacity="${p[2]}"`)).join('')+cvR(54,212,124,16,'n1',8)+cvL('M64 220H168','sn3',5)+[64,85,106,127,148,168].map(x=>cvR(x-1,208,2.5,6,'n4',1)).join('')+cvG(cvR(bx-3,209,6,22,'p',3),'an cv-video-school-head')
 +cvG(cvC(bx,by+2,15,'pd')+cvC(bx,by,15,'p')+cvC(bx-5,by-5,4.5,'w','opacity=".6"'),'an cv-video-school-ball')
 +cvC(285,146,64,'n1')+cvC(285,146,64,'sn4','stroke-width="3.5" stroke-dasharray="3 10.4"')+cvE(285,176,30,8,'sh')
 +`<g class="an vb cv-video-school-cam" style="transform-origin:285px 146px"><g transform="rotate(38 285 146)" class="vb">${cvP('M285 196L238 106Q285 78 332 106Z','b','opacity=".34"')+cvC(275,226,6,'n4')+cvC(295,226,6,'n4')+cvR(265,196,40,28,'b',7)+cvR(265,214,40,10,'bd',5)+cvP('M275 198l-6-13h32l-6 13z','bd')}</g></g>`
 +cvP('M260 174q0-30 25-30t25 30q-25 9-50 0z','pd')+cvC(285,128,19,'p')+cvC(278,121,5,'w','opacity=".55"')},

'oceaneer-maker':()=>{const w=(x,y,l,e)=>cvR(x,y,l,3.5,'b',2,e);
 return cvR(40,46,320,216,'sh',10)+cvR(36,38,328,222,'yd',8)+cvR(48,50,304,196,'n1')+cvR(48,96,304,60,'bd',0,'opacity=".45"')+cvR(48,124,304,32,'r',0,'opacity=".5"')+cvR(48,142,304,14,'p',0,'opacity=".75"')
 +[[160,62],[168,86],[214,64],[244,82],[84,104],[182,108]].map(p=>cvC(p[0],p[1],2,'w')).join('')+cvP('M128 62A17 17 0 1 0 136 92A19 19 0 0 1 128 62Z','y')
 +cvP('M48 118q18-12 34-2q20-8 30 8H48zM212 132q14-14 30-4q16-10 28 6z','rd','opacity=".7"')
 +cvR(48,154,304,92,'bd')+cvR(48,186,304,60,'n2',0,'opacity=".35"')
 +cvG(w(66,166,34)+w(150,170,46)+w(218,163,30)+w(92,194,26)+w(212,190,38)+w(236,214,28),'an cv-oceaneer-maker-wave','opacity=".75"')
 +cvP('M352 142Q320 146 306 162Q286 170 270 196Q258 222 250 246H352Z','n3')+cvP('M352 142Q328 145 314 158L322 190L300 246H352Z','n4','opacity=".45"')
 +`<g class="an vb cv-oceaneer-maker-beam" style="transform-origin:317px 84px">${cvP('M317 80L44 86V142L317 90Z','y','opacity=".34"')}</g>`
 +cvP('M306 154l4-58h14l4 58z','w')+cvP('M317 96h7l4 58h-11z','n4','opacity=".6"')+cvP('M308.800 112h16.500l1 14h-18.500zM307 138h20l1.200 16h-22.400z','r')+cvR(304,92,26,5,'rd',2)+cvR(309,77,16,15,'y',2)+cvP('M306 78q11-18 22 0z','rd')
 +cvG(cvP('M88 164h40q-4 12-12 12h-18q-8 0-10-12z','pd')+cvP('M106 122v38H84q16-14 22-38z','w')+cvP('M110 128q14 14 16 32h-16z','p'),'an cv-oceaneer-maker-boat')
 +cvP('M136 246q10-22 44-22t50 22z','n1')
 // 바다를 보는 아이 뒷모습
 +cvR(171,216,9,20,'n2',3)+cvR(185,216,9,20,'n2',3)+cvP('M160 220q0-38 22-38t23 38q-22 7-45 0z','r')+cvP('M182 182q23 0 23 38q-7 3-14 3.500q4-24-9-41.500z','rd')+cvR(170,190,24,25,'y',6)+cvR(170,204,24,11,'yd',5)
 +cvC(182,164,20,'pd')+cvP('M162 164a20 20 0 0 1 40 0q2 14-3 21q-17 6-34 0q-5-7-3-21z','pd')+cvP('M182 144a20 20 0 0 1 20 20q2 14-3 21q-6 2-11 2.500q8-20-6-43.500z','n1','opacity=".28"')+cvC(182,148,7,'r')+cvR(174,142,16,6,'r',3)
 +cvR(42,44,316,205,'sy',5,'stroke-width="12"')+cvR(49,51,302,191,'syd',2,'stroke-width="3"')+[[42,44],[358,44],[42,249],[358,249]].map(p=>cvM(p[0],p[1],cvR(-5,-5,10,10,'pd',2),'rotate(45)')).join('')},

'powerwash':()=>{const X=190,Y=48,H=192,e=y=>{const t=Math.max(0,Math.min(1,(y-Y)/H));return 82*Math.pow(1-Math.pow(t,2.6),.72)},lift=(x,y)=>(1-(y-Y)/H)*9*(1-Math.pow((x-X)/82,2)); // 아래에서 올려다본 토기: 반지름과 둥근 테
 const pot=[];for(let i=0;i<=16;i++){const x=X-82+i*10.25;pot.push([x,Y-lift(x,Y)])}for(let i=1;i<=20;i++){const y=Y+H*(1-Math.pow(1-i/20,1.5));pot.push([X+e(y),y])}for(let i=19;i>0;i--){const y=Y+H*(1-Math.pow(1-i/20,1.5));pot.push([X-e(y),y])}
 const ys=[...Array(15)].map((_,i)=>Y+H*(1-Math.pow(1-i/14,1.5)));ys[0]=Y-3;
 // 씻긴 자리 셋: [가운데 x, y, 가로, 세로, 물결]
 const S=[[150,92,58,32,1],[166,140,62,36,3],[186,184,40,30,5]],rr=(s,a)=>1+.07*Math.sin(3*a+s[4])+.05*Math.sin(5*a+s[4]*2),has=(s,p,m=.95)=>{const u=(p[0]-s[0])/s[2],v=(p[1]-s[1])/s[3];return Math.hypot(u,v)<rr(s,Math.atan2(v,u))*m&&Math.abs(p[0]-X)<e(p[1])-3};
 const st=[];for(let r=0;r<12;r++)for(let c=-7;c<8;c++){const x=X+c*13,y=66+r*14.5,k=r%2?1:-1,a=[x-4.5*k,y-5],b=[x+4.5*k,y+5];st.push([a,b].map(p=>[p[0],p[1]-lift(p[0],p[1])]))}
 const wash=S.map((s,k)=>{const o=[];for(let i=0;i<44;i++){const a=i*Math.PI/22,q=rr(s,a),y=s[1]+q*s[3]*Math.sin(a),m=e(y);o.push([Math.max(X-m,Math.min(X+m,s[0]+q*s[2]*Math.cos(a))),y])}
  const d=st.filter(l=>l.some(p=>has(s,p,1.05))&&l.every(p=>S.slice(0,k+1).some(z=>has(z,p)))).map(l=>'M'+l.map(p=>cvN(p[0])+' '+cvN(p[1])).join('L')).join('');
  return cvG(cvPg(o,'p')+cvL(d,'spd',4),'an cv-powerwash-w'+(k+1))}).join('');
 const tw=(x,y,w,h,c)=>cvR(x-w/2,y-h,w,h,c),kid=cvE(0,1,15,4,'sh')+cvR(-8,-8,6.5,9,'gd',2)+cvR(1.5,-8,6.5,9,'gd',2)+cvP('M-7-42h14l5 36h-24z','y')+cvP('M2-42h5l5 36h-9z','yd','opacity=".7"')+cvC(0,-49,9.5,'y')+cvC(2,-48,6.5,'p');
 return [[92,34],[80,22],[68,20],[56,18],[44,16]].map(([w,h],i)=>tw(338,(i?226:240)-i*27,w*.7,h,'n2')+tw(338,207-i*27,w+10,7,'n3')).join('')+cvR(334,68,8,24,'n3',3)
 +cvE(200,306,430,80,'n1')+cvE(200,306,430,80,'gd','opacity=".6"')
 +cvE(196,250,166,24,'n1')+cvE(196,246,166,24,'n3')+cvE(196,246,112,15,'sn4','stroke-width="2.5" opacity=".5"')+cvE(200,248,64,9,'sh')
 +cvR(48,72,5,170,'n4',2)+cvR(53,80,42,98,'gd',2)+cvR(53,80,42,6,'y')+cvR(53,172,42,6,'y')+cvT(74,121,31,'모','y')+cvT(74,157,31,'형','y')
 +cvL('M190 206V250','sn3',7)
 +cvPg(pot,'pd')+cvPg(pot,'sh')+cvPg([...ys.map(y=>[X+e(y),y]),...ys.map(y=>[X+e(y)*.62,y]).reverse()],'sh','opacity=".75"')
 +[[216,70,9,6],[248,92,7,9],[236,112,5,5],[240,176,6,8],[224,206,7,5]].map(a=>cvE(...a,'pd','opacity=".75"')).join('')+[[126,62,10,5],[196,64,13,6],[258,132,6,10]].map(a=>cvE(...a,'sh')).join('')
 +wash
 +cvL('M136 205L125 252M244 205L255 252','sn4',7)+cvL('M136 205Q190 226 244 205','sn4',8)
 +cvM(100,252,kid+cvL('M-9-34L-14-22','sy',6)+cvL('M9-35L20-50','sy',6)+cvC(21,-52,3.5,'p'))
 +`<g class="an vb cv-powerwash-jet" style="transform-origin:346px 262px">${cvP('M322 236L212 122Q196 142 206 168Z','b','opacity=".5"')+cvL('M318 232L216 138M318 234L220 152','sw',3.5,'opacity=".75"')
 +cvG([[212,126,9],[203,138,10],[202,152,10],[210,164,8],[214,146,12]].map(a=>cvC(...a,'w')).join('')+cvL('M206 118L200 106M192 132L180 126M190 154L178 158M202 172L196 184','sw',4.5)+cvC(222,104,4.5,'b')+cvC(172,140,4,'b')+cvC(182,176,4.5,'b')+cvC(216,184,4,'b'),'an cv-powerwash-spl')
 +cvM(346,262,cvR(-38,-13,200,26,'yd',8)+cvR(-38,-13,200,12,'y',6)+cvR(-52,-10,20,20,'yd',6)+cvR(-52,-10,20,9,'y',5)+cvR(-8,-17,14,34,'yd',5)+cvR(-8,-17,14,15,'w',5),'rotate(47)')}</g>`},

'quiz-fortress':()=>{const bl=(x,y,t,c)=>cvR(x,y+3,44,41,'pd',6)+cvR(x,y,44,41,'p',6)+cvR(x+5,y+5,34,31,'y',4,'opacity=".6"')+cvT(x+22,y+29,24,t,c),st=(x,y,r,c)=>{let d='';for(let i=0;i<10;i++){const a=i*Math.PI/5,q=i%2?r*.48:r;d+=(i?'L':'M')+cvN(x+q*Math.sin(a))+' '+cvN(y-q*Math.cos(a))}return cvP(d+'Z',c)};
 return cvP('M0 178L58 118L104 158L160 104L236 170L300 112L400 186V300H0Z','n1')+cvP('M0 236Q200 204 400 236V300H0Z','gd')+cvE(200,236,176,18,'g','opacity=".55"')
 +bl(138,180,'산','bd')+bl(182,180,'5','rd')+bl(226,180,'A','gd')+bl(160,136,'가','rd')+bl(204,136,'2','bd')+bl(182,92,'?','gd')
 +cvL('M128 121Q206 -34 272 158','sw',3.5,'stroke-dasharray="1 10" opacity=".8"')
 // 거북 대포
 +cvM(-9,0,cvE(94,236,58,8,'sh')+cvG(cvM(98,164,cvR(0,-11,44,22,'gd',5)+cvR(0,-11,44,9,'g',4)+cvR(36,-14,15,28,'yd',5)+cvR(36,-14,15,13,'y',5),'rotate(-48)'),'an cv-quiz-fortress-gun')
 +cvC(143,184,17,'g')+cvP('M160 184a17 17 0 0 1-30 11q18 2 30-11z','gd')+cvC(140,174,7.5,'w')+cvC(153,174,7.5,'w')+cvC(142,175,3.8,'k')+cvC(155,175,3.8,'k')
 +cvP('M42 206Q44 160 92 158Q138 160 142 206Z','g')+cvP('M142 206Q138 160 92 158Q122 170 122 206Z','gd')+cvC(74,182,8,'gd')+cvC(99,176,8,'gd','opacity=".8"')+cvC(58,196,6,'gd')+cvR(38,202,108,10,'gd',5)
 +cvR(42,210,100,24,'n3',11)+cvR(42,210,100,10,'n4',5)+[58,82,104,127].map(x=>cvC(x,223,8,'n1')+cvC(x,223,3,'n4')).join(''))
 // 토끼 대포
 +cvE(312,236,54,8,'sh')+cvG(cvM(326,162,cvE(0,-26,10,30,'w')+cvE(0,-24,5,21,'r'),'rotate(8)')+cvM(346,168,cvE(0,-26,10,30,'n4')+cvE(-1,-26,10,30,'w')+cvE(0,-24,5,21,'r'),'rotate(26)')
 +cvE(318,194,43,32,'w')+cvP('M361 194a43 32 0 0 1-82 13q54 22 82-13z','n4','opacity=".7"')+cvM(296,176,cvR(0,-11,40,22,'rd',5)+cvR(0,-1,40,12,'r',4)+cvR(32,-14,14,28,'yd',5)+cvR(32,1,14,13,'y',5),'rotate(-146)')
 +cvC(296,188,8,'w')+cvC(311,186,8,'w')+cvC(295,189,4.2,'k')+cvC(309,187,4.2,'k')+cvC(279,197,4.5,'r')+cvC(303,203,5,'r','opacity=".6"')
 +[290,340].map(x=>cvC(x,221,15,'yd')+cvC(x,220,11,'y')+cvL(`M${x-8} 220h16M${x} 212v16`,'syd',3.5)+cvC(x,220,3.5,'pd')).join(''),'an cv-quiz-fortress-rab')
 +cvG(st(272,160,34,'y')+st(272,160,19,'w'),'an cv-quiz-fortress-hit')
 +cvG(cvM(204,53.1,cvC(0,0,17,'n3')+cvC(-1.5,-1.5,14.5,'n4')+st(0,0,11,'y')+cvL('M11-13L16-18','sp',5)+cvC(17,-19,3.5,'r')),'an cv-quiz-fortress-bomb')},

'drops':()=>{let s='';for(let i=0;i<9;i++)s+=cvP(`M${i*64-110} 300L${i*64+60} 0h30L${i*64-80} 300Z`,'bd','opacity=".22"');
 const dr=(k,c,e='')=>cvP(`M0 ${-62*k}C${14*k} ${-36*k} ${46*k} ${-14*k} ${46*k} ${16*k}A${46*k} ${46*k} 0 0 1 ${-46*k} ${16*k}C${-46*k} ${-14*k} ${-14*k} ${-36*k} 0 ${-62*k}Z`,c,e);
 return s+[[202,58,.2,0],[24,150,.22,.8],[376,128,.24,1.6]].map(a=>cvG(cvM(a[0],a[1],dr(a[2],'b')),'an cv-drops-fall',cvW(a[3]))).join('')
 +cvB(40,58,152,188,'w',18,7,'n4')+cvB(208,58,152,188,'y',18,7)
 +cvE(116,200,38,6,'n4','opacity=".6"')+cvG(cvM(116,136,dr(1,'bd')+dr(.95,'b')
 +cvC(-17,-6,10,'rd')+cvC(17,-6,10,'rd')+cvC(-17,-6,5,'r')+cvC(17,-6,5,'r')+cvC(0,18,29,'r')+cvP('M29 18a29 29 0 0 1-54 14q36 8 54-14z','rd')+cvC(-10,12,8,'w')+cvC(10,12,8,'w')+cvC(-8,13,4.2,'k')+cvC(12,13,4.2,'k')+cvL('M-7 28q7 7 14 0','sk',3)+cvP('M-31 4q4-18 14-28q-4 16-8 30z','w','opacity=".75"')),'an cv-drops-bear')
 +cvT(116,232,25,'학생','k')
 +cvR(249,82,72,108,'n4',9)+cvR(247,78,72,108,'w',9)+cvR(265,70,36,18,'bd',6)+cvC(283,72,8,'bd')+cvC(283,72,3.5,'w')
 +[['g',102],['r',127],['b',152]].map(([c,y],i)=>cvR(256,y,16,16,c,4)+cvL(`M260 ${y+8}l3 3.500 5.500-6.500`,'sk',2.6)+cvG(cvR(279,y+4,[30,24,32][i],7,'n3',3.5),'an cv-drops-row',cvW(i*.35))).join('')
 +cvT(284,232,25,'선생님','k')},

'samguk':()=>{const f=(a,b)=>[56+(a-124)*28.5,52+(40.05-b)*33.6],pt=a=>a.map(p=>{const q=f(...p);return cvN(q[0])+' '+cvN(q[1])}).join('L');
 const land=[[124.3,40],[124.8,39.6],[125.4,39.5],[125.2,38.7],[124.8,38.1],[125.5,37.75],[126.2,37.75],[126.7,37.4],[126.8,37],[126.2,36.8],[126.5,36.4],[126.6,35.9],[126.4,35.4],[126.3,34.8],[126.5,34.4],[127.3,34.5],[127.8,34.75],[128.5,34.85],[129,35.1],[129.4,35.6],[129.5,36.1],[129.4,36.8],[129.2,37.4],[128.6,38.2],[128.2,38.75],[127.5,39.2],[127.7,39.7],[128.4,40.05]];
 const C={pn:[126.1,38.9],hs:[127,37.55],gs:[127.75,36.45],sb:[126.85,36.1],ws:[127,35.1],gy:[128.2,35.25],sr:[129.05,35.8],gr:[128.7,37.45]},rd=[['pn','hs'],['hs','sb'],['hs','gr'],['gr','sr'],['sr','gy'],['gy','gs'],['gs','sb'],['sb','ws'],['ws','gy'],['hs','gs']];
 const road=rd.map(([a,b])=>'M'+pt([C[a],C[b]])).join(''),dot=(k,c)=>{const q=f(...C[k]);return cvC(q[0],q[1],6.5,'k')+cvC(q[0],q[1],4.5,c)};
 const flag=(k,c,s=1,an='',m=1)=>{const q=f(...C[k]),h=30*s;return cvR(q[0]-1.5,q[1]-h,3,h,'w',1.5)+cvP(`M${cvN(q[0]+1.5*m)} ${cvN(q[1]-h)}h${cvN(26*s*m)}l${cvN(-6*s*m)} ${8*s}l${cvN(6*s*m)} ${8*s}h${cvN(-26*s*m)}z`,c+' '+an)};
 const row=(y,c,t)=>cvB(256,y,90,50,'n2',6,4,'k')+cvR(256,y,7,50,c,3)+cvT(305,y+33,21,t,c);
 return cvB(38,38,324,220,'n1',8,6,'k')+cvP(`M${pt(land.slice(2,29))}Z`,'k','transform="translate(3 6)" opacity=".5"')
 +[['yd',`M${pt(land.slice(0,7).concat([[126.700,37.950],[127.700,38.250],[128.450,38.450]],land.slice(24)))}V51H54V${cvN(f(124.3,40)[1])}Z`],['rd','M'+pt(land.slice(9,16).concat([[127.550,35.300],[127.450,36],[127.900,36.800],[127.200,36.900]]))+'Z'],['gd','M'+pt([[126.2,37.75],...land.slice(7,9),[127.200,36.900],[127.900,36.800],[127.450,36],[127.550,35.300],[127.3,34.5],...land.slice(16,24),[128.450,38.450],[127.700,38.250],[126.700,37.950]])+'Z']].map(([k,d])=>cvP(d,k,'opacity=".82"')+cvL(d,'sn1',3)).join('')
 +cvL(road,'sn1',5,'opacity=".55"')+cvL(road,'sw',2.5,'stroke-dasharray="1 6"')
 +dot('ws','r')+dot('gy','g')+dot('gr','g')+dot('hs','g')+dot('pn','y')+dot('sb','r')+dot('sr','g')+dot('gs','w')
 +flag('pn','y',1,'an cv-samguk-wave')+flag('sb','r',1,'',-1)+flag('sr','g',1,'an cv-samguk-wave')
 +cvG(cvC(182.6,208.1,7.5,'k')+cvC(182.6,208.1,6,'g')+cvC(182.6,208.1,2.8,'w'),'an cv-samguk-army')
 +cvG(flag('gs','r',1.2),'an cv-samguk-old')+cvG(flag('gs','g',1.2),'an cv-samguk-new')
 +row(60,'y','고구려')+row(119,'r','백제')+row(178,'g','신라')+cvR(43,43,314,210,'sy',5,'stroke-width="3.5"')+cvR(50,50,300,196,'syd',3,'stroke-width="2.5"')},

'raffle':()=>{let pin='',lamp='';for(let r=0;r<5;r++)for(let c=0;c<(r%2?7:8);c++){const x=88+c*32+(r%2?16:0),y=104+r*24;if(!(r==0&&(c==3||c==4)))pin+=cvC(x+1.5,y+2.5,4,'k','opacity=".5"')+cvC(x,y,4,'w')}
 const L=[];for(let i=0;i<10;i++)L.push([70+i*28.9,46.5]);for(let i=1;i<7;i++)L.push([70,46.5+i*29.5],[330,46.5+i*29.5]);
 L.forEach((p,i)=>{lamp+=cvC(p[0],p[1],4.5,'w',i%2?'class2=""':'').replace(' class2=""','').replace('class="w"',i%2?'class="w an cv-raffle-lamp"':'class="w"')});
 const bin=(x,c,t)=>cvR(x,212,57,42,c,3)+cvR(x,244,57,10,c+'d',3)+cvT(x+28.5,237,19,t,'k');
 return cvE(200,268,150,8,'sh')+cvB(60,37,280,222,'y',20,7)+cvR(79,56,242,198,'rd',8)+cvR(79,56,242,198,'k',8,'opacity=".5"')+lamp
 +pin+bin(82,'g','간식')+bin(143,'r','도서')+bin(204,'g','간식')+bin(265,'r','도서')+cvR(139.500,204,3,50,'y',1.5)+cvR(200.500,204,3,50,'y',1.5)+cvR(261.500,204,3,50,'y',1.5)
 +cvG(cvR(143,206,57,48,'w',3),'an cv-raffle-bin')
 +cvP('M154 50h92l-22 32h-48z','y')+cvP('M200 50h46l-22 32h-24z','yd')+cvC(200,66,11,'k')+cvC(200,66,7,'n3')
 +cvG(cvM(180.3,163.3,cvC(0,0,11,'bd')+cvC(-1,-1,9.5,'b')+cvC(-4,-4,3,'w')),'an cv-raffle-ball')},

'library':()=>{const bk=(x,y,w,h,c,k)=>{const d=c=='w'?'n4':c+'d',i=c=='w'?'bd':'w';return cvR(x+3,y+4,w,h,'k',4,'opacity=".45"')+cvR(x,y,w,h,c,4)+cvR(x,y,6,h,d,2)+(
  k==0?cvC(x+w/2+3,y+h*.62,w*.24,i)+cvR(x+14,y+12,w-24,6,i,3)+cvR(x+14,y+22,w-34,4,i,2):
  k==1?cvP(`M${x+6} ${y+h-4}l${w*.36}-${h*.4}l${w*.22} ${h*.2}l${w*.12}-${h*.1}l${w*.18} ${h*.3}z`,d)+cvC(x+w-15,y+20,7,'y')+cvR(x+14,y+12,w-38,6,i,3):
  k==2?cvR(x+14,y+14,w-22,h*.32,i,3)+cvR(x+18,y+20,w-32,5,d,2.5)+cvR(x+18,y+29,w-40,4,d,2)+cvR(x+14,y+h*.62,w-22,5,d,2.5)+cvR(x+14,y+h*.74,w-34,5,d,2.5):
  cvP(`M${x+w/2+3} ${y+h*.34}l${w*.26} ${h*.24}l-${w*.26} ${h*.24}l-${w*.26}-${h*.24}z`,i)+cvR(x+14,y+12,w-22,6,i,3))},
  row=(y,a)=>a.map((c,i)=>bk(62+i*57,y+(i%2?6:0),48,74-(i%2?6:0),c[0],c[1])).join('');
 return cvE(200,266,172,8,'sh')+cvR(36,38,328,226,'pd',12)+cvR(36,38,328,220,'p',12)+cvR(48,50,304,92,'n1',4)+cvR(48,158,304,90,'n1',4)+cvR(48,50,304,9,'k',0,'opacity=".5"')+cvR(48,158,304,9,'k',0,'opacity=".5"')
 +cvR(48,142,304,5,'pd')+row(68,[['b',0],['g',1],['w',2],['r',3],['b',2]])
 +bk(62,174,48,74,'g',3)+bk(290,174,48,74,'r',0)+bk(233,180,48,68,'b',1)+cvG(bk(119,180,48,68,'w',0),'an cv-library-next')
 +cvG(cvR(158,130,96,130,'k',8,'opacity=".5"')+cvR(150,118,96,134,'yd',7)+cvR(150,116,96,132,'y',7)+cvR(150,116,11,132,'yd',5)+cvR(172,132,62,10,'k',5)+cvR(172,148,40,7,'pd',3.500)+cvP('M203 172q-14-9-30-5v48q16-4 30 5q14-9 30-5v-48q-16-4-30 5z','w')+cvL('M203 173v46','sn4',3)+cvL('M181 180q8-1 14 2M181 192q8-1 14 2M211 182q6-3 14-2M211 194q6-3 14-2','sn4',3)+cvR(224,112,12,30,'r',2),'an cv-library-book')},

'menu':()=>{const X=286,Y=100,R=56,cs=['g','y','p','b','r','w'],w=cs.map((c,i)=>{const a=i*Math.PI/3,b=a+Math.PI/3;return cvP(`M${X} ${Y}L${cvN(X+R*Math.sin(a))} ${cvN(Y-R*Math.cos(a))}A${R} ${R} 0 0 1 ${cvN(X+R*Math.sin(b))} ${cvN(Y-R*Math.cos(b))}Z`,c)}).join('');
 const row=(y,c,l,k)=>cvR(204,y,156,24,'n2',7)+cvC(219,y+12,7,c)+cvR(233,y+9,l,6,'n4',3)+cvR(322,y+5,30,14,k,7);
 return cvE(112,262,74,8,'sh')+cvL('M124 92L140 44H162','sgd',11)+cvL('M122 92L138 43H162','sg',7)
 +cvP('M54 96H170L156 246Q154 258 142 258H82Q70 258 68 246Z','w','opacity=".3"')+cvP('M58 126H166L155.500 240Q154 252 142 252H82Q70 252 68.500 240Z','g')+cvP('M112 126H166L155.500 240Q154 252 142 252H112Z','gd','opacity=".45"')
 +cvP('M58 126H166L164 146Q140 158 112 148T60 148Z','w')
 +cvG(cvM(88,144,cvR(-13,-13,26,26,'w',6)+cvR(-13,-13,26,26,'b',6,'opacity=".35"'),'rotate(14)')+cvM(130,150,cvR(-13,-13,26,26,'w',6)+cvR(-13,-13,26,26,'b',6,'opacity=".45"'),'rotate(-18)'),'an cv-menu-ice')
 +cvR(72,176,80,48,'w',10)+cvP('M98 188h26v12a13 13 0 0 1-26 0zM124 190h5a7 7 0 0 1 0 14h-6v-4h5a3 3 0 0 0 0-6h-4z','gd')
 +cvR(46,88,132,14,'n4',7)+cvR(46,84,132,14,'w',7)+cvP('M60 86q4-18 18-18h68q14 0 18 18z','w')+cvP('M130 68h16q14 0 18 18h-20q0-12-14-18z','n4','opacity=".6"')
 +cvC(X,Y+6,R+5,'k')+cvC(X,Y,R+6,'n3')+cvG(w,'an cv-menu-wheel')+cvC(X,Y,12,'n1')+cvC(X,Y,6,'w')+cvP(`M${X} ${Y-R+12}l-10-20h20z`,'k')+cvP(`M${X} ${Y-R+8}l-9-18h18z`,'rd')
 +cvB(194,172,172,86,'n1',12,5,'k')+row(178,'p',54,'g')+row(205,'b',70,'g')+cvG(row(232,'y',46,'y'),'an cv-menu-new')},

'fifth':()=>{const cs=['p','b','y','r','g'],ls=[74,58,82,64,70];
 return cvE(200,260,168,9,'sh')+cvR(38,56,324,196,'gd',10)+cvR(38,56,324,196,'k',10,'opacity=".45"')
 +cvP('M200 62Q120 50 46 60V244Q120 234 200 246Z','gd')+cvP('M200 62Q120 50 46 60V244Q120 234 200 246Z','k','opacity=".28"')+cvP('M46 60l9-1v184l-9 1z','k','opacity=".35"')
 +cvP('M200 66Q280 54 356 64V248Q280 238 200 250Z','n4')+cvP('M200 62Q280 50 354 60V244Q280 234 200 246Z','w')+cvP('M200 62Q218 59 226 58.500V242.500Q212 243.500 200 246Z','n4','opacity=".35"')+cvP('M200 62Q184 60 176 59V243Q188 244 200 246Z','k','opacity=".3"')
 +cvT(122,184,112,'5','w','style="font-family:Georgia,serif;font-weight:700"')+cvR(78,84,60,5,'g',2.5)+cvR(78,212,90,5,'g',2.5,'opacity=".7"')+cvR(78,222,52,5,'g',2.5,'opacity=".7"')
 +cvP('M326 52h18v38l-9-8-9 8z','r')
 +cvR(238,74,48,9,'gd',4.5)+cs.map((c,i)=>{const y=106+i*28;return cvC(246,y,9.5,c)+cvR(262,y-5,72,10,'n4',5,'opacity=".35"')+cvG(cvR(262,y-5,ls[i]*.86,10,c,5),'an cv-fifth-bar',cvW(i*.42))+cvG(cvC(338,y,8.5,'gd')+cvL(`M334 ${y}l3 3 5-6`,'sw',2.6),'an cv-fifth-ok',cvW(i*.42))}).join('')},

'ai-training':()=>{const doc=(k=1)=>cvR(0,0,118,150,'w',8)+cvR(34,14,50,9,'k',4.5)+cvR(14,32,90,3,'n4',1.5)+[44,56,68,92,104].map((y,i)=>cvR(14,y,[90,78,86,62,82][i],6,'n4',3)).join('')+cvR(14,79,70,8,'p',4)+cvL('M81 116h18q5 0 5 5v18q0 5-5 5h-18q-5 0-5-5v-18q0-5 5-5z','sr',4)+cvL('M83 130h14M90 123v14','sr',4);
 return cvE(98,214,64,7,'sh')+cvM(42,58,cvR(3,5,118,150,'n4',8)+doc(),'rotate(-3)')
 +cvL('M166 96h24M182 86l10 10-10 10','sn4',5)
 +cvG(cvB(204,50,158,146,'n1',12,6,'k')+cvP('M204 62a12 12 0 0 1 12-12h134a12 12 0 0 1 12 12v12H204z','bd')+cvC(218,62,4,'w')+cvC(231,62,4,'w','opacity=".6"')+cvC(244,62,4,'w','opacity=".35"')
 +cvR(214,84,42,102,'n2',7)+[94,112,130,148].map((y,i)=>cvR(221,y,28,8,i?'n3':'b',4)).join('')
 +[['g',84],['y',120],['r',156]].map(([c,y])=>cvR(264,y,88,30,'w',7)+cvR(264,y,7,30,c,3)+cvR(279,y+8,48,5,'n3',2.5)+cvR(279,y+17,32,5,'n4',2.5)+cvC(340,y+15,6,c)).join(''),'an cv-ai-training-win')
 +cvM(42,58,cvG(doc(),'an cv-ai-training-mini'))
 +cvR(62,218,280,46,'k',23)+cvR(62,212,280,46,'n3',23)+cvR(65,215,274,40,'n2',20)+cvL('M88 227v16M80 235h16','sn4',4)+cvT(150,243,22,'요약해줘','w')+cvR(198,224,3,22,'b',1.5)
 +cvG(cvC(317,235,18,'b')+cvL('M317 244v-17M309 234l8-8 8 8','sk',4),'an cv-ai-training-send')},

'snorkl':()=>{const ink=(d,c='sk',i=0,a=0)=>cvL(d,c+(a?' an cv-snorkl-ink':''),6.5,`pathLength="100" ${a?`stroke-dasharray="100" ${cvW(i*.5)}`:''}`),fr=(x,n,d,c,a,i)=>ink(n,c,i,a)+ink(`M${x-15} 118h30`,c,i+1,a)+ink(d,c,i+2,a);
 return cvE(180,232,150,7,'sh')+cvR(38,48,300,176,'n3',14)+cvR(38,48,300,171,'n4',14)+cvR(46,56,284,155,'w',8)
 +fr(82,'M78 84l7-5v28','M72 134q2-8 11-7q9 3 3 12l-14 15h19')
 +ink('M112 118h20M122 108v20')
 +fr(160,'M156 84l7-5v28','M166 158v-30l-16 20h22')
 +ink('M191 112h20M191 124h20')
 +fr(246,'M236 84q4-6 12-5q8 4 0 11q11 2 7 12q-8 8-20 0','M252 158v-30l-16 20h22','sbd',1,0)
 +cvM(296,106,cvC(0,0,23,'n4','opacity=".4"')+cvP('M0 0V-23A23 23 0 1 1-23 0Z','b')+cvL('M0-23V23M-23 0H23','sw',3))
 +cvR(48,200,178,52,'k',26)+cvR(48,194,178,52,'b',26)+cvC(76,220,18,'w')+cvR(71,208,10,16,'bd',5)+cvL('M66 220q0 10 10 10t10-10M76 230v5','sbd',3.5)
 +[12,24,34,18,28,38,22,30,14,24,10].map((h,i)=>cvR(104+i*10,220-h/2,5,h,'w an cv-snorkl-wave',2.5,cvW((i*.13%.9).toFixed(2)))).join('')
 +cvG(cvR(242,180,122,78,'gd',16)+cvP('M250 226l-14 22 32-6z','gd')+cvR(242,174,122,78,'g',16)+cvP('M250 220l-14 22 32-6z','g')+cvC(268,200,13,'w')+cvL('M262 200l5 5 8-10','sgd',4.5)+cvR(290,192,58,7,'k',3.5,'opacity=".75"')+cvR(290,205,38,7,'k',3.5,'opacity=".45"')+cvR(258,224,90,7,'k',3.5,'opacity=".45"')+cvR(258,236,62,7,'k',3.5,'opacity=".45"'),'an cv-snorkl-fb')},

'kakao':()=>{const bb=(x,y,w,h,c,l,s=c+'d')=>cvR(x,y+3,w,h,s,11)+cvR(x,y,w,h,c,11)+l.map((q,i)=>cvR(x+13,y+11+i*11,q,5,'k',2.5,'opacity=".6"')).join('');
 return cvE(116,266,84,7,'sh')+cvE(302,232,62,8,'sh')
 +cvR(36,42,160,220,'k',20)+cvR(36,38,160,220,'n3',20)+cvR(43,45,146,206,'bd',14)+cvR(43,45,146,206,'k',14,'opacity=".25"')+cvP('M43 59a14 14 0 0 1 14-14h118a14 14 0 0 1 14 14v14H43z','n1')+cvL('M60 54l-6 6 6 6','sw',3.5)+cvR(84,56,62,8,'w',4)
 +bb(94,86,84,30,'y',[46])+cvC(62,142,10,'w')+bb(78,130,82,40,'w',[52,34],'n4')+bb(82,182,96,30,'y',[64])
 +cvG(cvC(62,232,10,'p')+bb(78,220,68,26,'p',[40]),'an cv-kakao-ans')
 +cvL('M200 128H240','sy',5,'stroke-dasharray="1 9"')
 // AI 비서
 +cvM(24,13,cvL('M302 74V56','spd',6)+cvC(302,50,9,'y')+cvR(236,112,14,36,'pd',7)+cvR(354,112,14,36,'pd',7)+cvR(246,76,112,98,'pd',30)+cvR(246,72,112,96,'p',30)+cvR(258,88,88,60,'k',20)
 +cvG(cvR(277,106,13,22,'y',6.5)+cvR(314,106,13,22,'y',6.5),'an cv-kakao-eye')+cvL('M293 134q9 6 18 0','sy',4)
 +cvP('M262 236q0-56 40-56t40 56q-40 10-80 0z','pd')+cvP('M262 230q0-52 40-52t40 52q-40 10-80 0z','p')+cvR(284,196,36,26,'w',6)+cvL('M291 205h22M291 213h14','sn4',3.5),'scale(.92)')
 +cvG(cvM(-1,0,cvR(204,117,30,24,'yd',8)+cvR(204,114,30,24,'y',8)+cvP('M210 134l-3 10 12-6z','y')+cvC(213,126,2.6,'k')+cvC(219.500,126,2.6,'k')+cvC(226,126,2.6,'k')),'an cv-kakao-go')},

'motion':()=>{const bars=[8,14,20,11,17,22,13,18,9,15,21,12,19,10,16,22,14,8,18,12,20,10,15,9];
 return cvB(66,38,268,110,'n2',12,5,'k')+cvR(73,45,254,96,'n1',8)+cvR(73,122,254,19,'n2',8,'opacity=".6"')
 +cvE(124,127,21,5,'sh')+cvG(cvC(124,94,25,'pd')+cvC(122.500,92,23.5,'p')+cvC(114,84,5,'w','opacity=".5"'),'an cv-motion-ball')
 +cvE(200,127,23,5,'sh')+cvG(cvR(178,74,44,46,'bd',9)+cvR(178,72,44,43,'b',9),'an cv-motion-sq')+cvE(276,127,25,5,'sh')+cvG(cvP('M276 68l28 50q-28 6-56 0z','gd')+cvP('M276 66l27 48h-54z','g'),'an cv-motion-tri')
 +cvB(36,156,328,102,'n1',12,5,'k')
 +[0,1,2].map(i=>cvR(42,162+i*31,316,28,'n2',7)+cvR(42,162+i*31,38,28,'n3',7)).join('')
 +cvL('M54 171l6 5-6 5M64 182h7','sw',3.5)+cvR(52,199,19,15,'w',3)+cvP('M54 212l6-8 4 5 2-2 4 5z','n3')+cvC(56,244,4,'w')+cvC(67,242,4,'w')+cvL('M60 243v-12l11-2v12','sw',3)
 +cvR(86,166,176,20,'p',5)+cvR(95,173,92,6,'k',3,'opacity=".6"')+cvR(194,173,38,6,'k',3,'opacity=".4"')+cvR(268,166,84,20,'pd',5,'opacity=".6"')
 +[['b',86],['g',142],['y',198]].map(([c,x])=>cvR(x,197,52,20,c,5)+cvP(`M${x+7} 214l12-12 8 8 6-5 10 9z`,'k','opacity=".45"')).join('')+cvR(254,197,98,20,'bd',5,'opacity=".6"')+cvP('M262 214l14-11 9 7 8-6 12 10zM312 214l12-10 14 10z','k','opacity=".35"')
 +bars.map((h,i)=>cvR(88+i*11,238-h/2,6,h,'r an cv-motion-note',3,cvW((i*.17%1).toFixed(2)))).join('')
 +cvG(cvR(214.500,156,4,102,'w',2)+cvP('M207 150h19v9l-9.500 9-9.500-9z','w'),'an cv-motion-head')},

'challenge':()=>{const st=(x,y,r,c)=>{let d='';for(let i=0;i<10;i++){const a=i*Math.PI/5,q=i%2?r*.48:r;d+=(i?'L':'M')+cvN(x+q*Math.sin(a))+' '+cvN(y-q*Math.cos(a))}return cvP(d+'Z',c)};
 const at=i=>[70+(i%5)*54,122+Math.floor(i/5)*53],seal=(i,a)=>{const [x,y]=at(i);return cvM(x,y,cvC(0,0,20,'p')+cvC(0,0,15.5,'sw','stroke-width="2.5"')+st(0,0,10,'w'),`rotate(${a})`)};let o='';
 for(let i=0;i<15;i++){const [x,y]=at(i);o+=cvR(x-24,y-23,48,47,i<9?'p':'n4',8,i<9?'opacity=".28"':'opacity=".22"')+(i<9?seal(i,[-12,8,-5,14,-8,6,-14,10,-4][i]):cvT(x,y+8,23,i+1,'n4'))}
 return cvE(178,270,150,7,'sh')+cvR(34,72,288,192,'n4',14)+cvR(34,66,288,192,'w',14)+cvP('M34 80a14 14 0 0 1 14-14h260a14 14 0 0 1 14 14v12H34z','pd')+[78,133,188,243,288].map(x=>cvR(x-4,58,8,20,'n4',4)).join('')
 +o+cvG(seal(9,-10),'an cv-challenge-new')
 +cvG(cvE(286,184,27,8,'k','opacity=".18"')+cvR(260,142,52,15,'bd',5)+cvR(260,138,52,14,'b',5)+cvP('M276 140q4-14 0-26h20q-4 12 0 26z','bd')+cvC(286,106,16,'bd')+cvC(284,104,14,'b')+cvC(279,99,4,'w','opacity=".6"'),'an cv-challenge-tool')
 +cvG(cvP('M312 84l-8 20 26-12z','yd')+cvR(296,45,72,46,'yd',14)+cvR(296,41,72,46,'y',14)+cvP('M312 82l-8 18 26-14z','y')+cvT(332,72,23,'15일','k'),'an cv-challenge-say')},

'vietnam':()=>{const f=(a,b)=>[132+(a-102)*18.5,40+(23.4-b)*15],pt=a=>a.map(p=>f(...p).map(cvN).join(' ')).join('L');
 const land=[[102.2,22.4],[103.2,22.8],[104.2,22.8],[105.3,23.3],[106.6,22.8],[106.8,22],[108,21.5],[107.2,21],[106.5,20.2],[105.9,19.6],[105.8,18.8],[106.5,17.8],[107.3,16.8],[108.3,16],[109,14.8],[109.3,13.4],[109.3,12.2],[108.8,11.4],[107.9,10.7],[107,10.3],[106.3,9.4],[104.9,8.7],[104.9,10],[105.7,10.9],[106.2,11.7],[107.3,12.2],[107.6,13.6],[107.5,14.8],[106.8,15.8],[106.4,16.6],[105.5,17.7],[104.4,18.8],[104.1,19.6],[104.3,20.5],[103.2,20.8],[102.8,21.6]];
 const wv=(x,y)=>cvL(`M${x} ${y}q6-6 12 0t12 0`,'sn3',3.5);
 const card=(x,y,c,ic,to,i)=>cvL(`M${x+(to>x?84:0)} ${y+28}L${to} ${y+28}`,'s'+c,4)+cvC(to,y+28,6,'w')+cvG(cvB(x,y,84,56,c,12,6)+ic(x+42,y+27),'an cv-vietnam-c',cvW(i));
 const bulb=(x,y)=>cvC(x,y-4,14,'w')+cvP(`M${x-8} ${y+5}h16l-2 8h-12z`,'w')+cvR(x-6,y+14,12,5,'yd',2)+cvL(`M${x-4} ${y-3}l4 5 4-5M${x} ${y+2}v8`,'syd',2.5),
 docu=(x,y)=>cvP(`M${x-13} ${y-18}h18l9 9v28h-27z`,'w')+cvP(`M${x+5} ${y-18}l9 9h-9z`,'n4')+cvL(`M${x-7} ${y-4}h14M${x-7} ${y+4}h14M${x-7} ${y+12}h8`,'sbd',3),
 app=(x,y)=>cvR(x-21,y-17,42,35,'w',5)+cvP(`M${x-21} ${y-8}v-4a5 5 0 0 1 5-5h32a5 5 0 0 1 5 5v4z`,'pd')+cvR(x-15,y-2,13,14,'p',3)+cvR(x+2,y-2,13,5,'n4',2.5)+cvR(x+2,y+7,9,5,'n4',2.5),
 play=(x,y)=>cvC(x,y,19,'w')+cvP(`M${x-6} ${y-10}l17 10-17 10z`,'rd');
 return [[56,124],[84,240],[296,52],[322,158],[126,262]].map(p=>wv(...p)).join('')+cvE(206,262,60,6,'sh')
 +cvP(`M${pt(land)}Z`,'gd','transform="translate(3 6)"')+cvP(`M${pt(land)}Z`,'g')
 +cvL('M203 74C190 88 188 100 199 113C212 128 232 140 242 158C254 178 264 196 248 212L220 230','sgd',9)+cvL('M203 74C190 88 188 100 199 113C212 128 232 140 242 158C254 178 264 196 248 212L220 230','sw',4,'stroke-dasharray="1 9"')
 +card(36,46,'y',bulb,203,2.7)+card(280,82,'b',docu,198,3.9)+card(36,146,'p',app,250,.1)+card(280,184,'r',play,248,1)
 +cvG(cvM(233.3,146,cvC(0,0,12,'k')+cvC(0,0,10,'rd')+cvC(0,0,4.5,'w')),'an cv-vietnam-go')},

'slides':()=>{const ln=[['r',112,44],['b',122,70],['y',122,52],['b',132,58],['g',132,40],['b',122,34],['r',112,26]];
 return cvE(196,262,160,8,'sh')+cvR(92,40,272,176,'n3',12)+cvR(92,40,272,172,'n4',12)+cvR(66,56,272,178,'bd',12)+cvR(66,56,272,173,'b',12)+cvR(38,74,276,186,'n4',12)+cvR(38,74,276,180,'w',12)
 +cvR(56,92,58,9,'bd',4.5)+cvR(54,108,118,134,'k',9)+cvP('M54 117a9 9 0 0 1 9-9h100a9 9 0 0 1 9 9v9H54z','n3')+cvC(66,117,3,'r')+cvC(76,117,3,'y')+cvC(86,117,3,'g')
 +ln.map(([c,x,w],i)=>cvG(cvR(x-44,136+i*14.5,w,7,c,3.5),'an cv-slides-code',cvW((i*.16).toFixed(2)))).join('')
 // 폼 → 시트 → 메일
 +cvL('M214 142l24 30M252 172l24-30','syd',5)+cvL('M229 172l10 1 1-10M266 143l10-2 2 10','syd',5)
 +cvG(cvC(209,125,23,'bd')+cvC(209,122,23,'b')+cvR(198,111,22,6,'w',3)+cvR(198,120,22,6,'w',3)+cvR(198,129,14,6,'w',3),'an cv-slides-ic')
 +cvG(cvC(245,199,25,'gd')+cvC(245,196,25,'g')+cvR(232,184,26,24,'w',4)+cvL('M232 192h26M232 200h26M245 184v24','sgd',2.5),'an cv-slides-ic',cvW(1))
 +cvG(cvC(281,125,23,'rd')+cvC(281,122,23,'r')+cvR(268,112,26,20,'w',4)+cvL('M270 115l11 9 11-9','srd',3),'an cv-slides-ic',cvW(2.1))
 +cvG(cvC(215,142,6,'y'),'an cv-slides-dot1')+cvG(cvC(248,172,6,'y'),'an cv-slides-dot2')},

'story':()=>{const W=76,X=i=>38+i*83,hd=(i,c)=>cvR(X(i),42,W,20,c,6)+cvR(X(i)+9,49,36,6,'k',3,'opacity=".6"')+[0,1,2].map(k=>cvC(X(i)+64,47+k*5,1.6,'k')).join('')+cvR(X(i),67,W,13,'n2',5)+cvL(`M${X(i)+34} 73.5h8M${X(i)+38} 69.5v8`,'sn4',2.5);
 // 카드: h=전체 높이, 그림 높이 ph
 const cd=(i,y,h,c,ph,k)=>{const x=X(i);let o=cvR(x,y+4,W,h,'k',8,'opacity=".6"')+cvR(x,y,W,h,'w',8)+cvC(x+13,y+13,5.5,c)+cvR(x+23,y+10,34,6,'n3',3);
  if(ph){o+=cvR(x+6,y+24,W-12,ph,c,5)+(k==1?cvP(`M${x+6} ${y+24+ph}l18-20 13 13 10-8 23 15z`,c+'d')+cvC(x+52,y+34,5,'w'):k==2?cvP(`M${x+32} ${y+24+ph/2-9}l15 9-15 9z`,'w'):k==3?cvR(x+14,y+32,20,ph-16,'w',3)+cvR(x+40,y+32,22,6,'w',3)+cvR(x+40,y+42,16,6,c+'d',3):cvC(x+38,y+24+ph/2,10,'w'))}
  for(let q=y+30+(ph?ph:-4),n=0;q<y+h-6;q+=9,n++)o+=cvR(x+8,q,[56,44,30][n%3],4.500,'n4',2.2);return o};
 return hd(0,'y')+hd(1,'p')+hd(2,'b')+hd(3,'g')
 +cd(0,268,60,'y',0,0)+cd(1,268,90,'p',44,1)+cd(0,86,62,'y',0,0)+cd(0,156,104,'y',52,1)
 +cd(1,86,94,'p',42,2)+cd(1,188,72,'p',0,0)
 +cvG(cd(2,154,96,'b',46,3)+cd(2,258,110,'b',40,1),'an cv-story-down')+cvG(cvR(X(2)-3,83,W+6,66,'y',10)+cd(2,86,60,'b',28,0),'an cv-story-new')
 +cd(3,86,112,'g',56,1)+cd(3,206,110,'g',56,2)
 +cvG(cvC(338,238,24,'k','opacity=".45"')+cvC(338,234,24,'pd')+cvC(338,231,24,'p')+cvL('M328 231h20M338 221v20','sk',5),'an cv-story-add')},

'anim3d':()=>{const T=20,sc=(x,y,c='w')=>cvE(x,y+2,7,5,'k','opacity=".35"')+cvE(x,y,7,5,c)+cvL(`M${x-3.5} ${y+1}l7-2`,'sn4',2.4);
 // 위에서 비스듬히 본 두꺼운 판: 점 목록(시계 방향)과 두께
 const slab=(a,c)=>cvPg([...a.map(p=>[p[0],p[1]+T])],c+'d')+a.map((p,i)=>{const q=a[(i+1)%a.length];return cvPg([p,q,[q[0],q[1]+T],[p[0],p[1]+T]],c+'d')}).join('')+cvPg(a,c);
 const man=(x,y,c,s=1)=>cvM(x,y,cvE(0,0,10,3.5,'sh')+cvR(-6,-7,5,7,'n1',2)+cvR(1,-7,5,7,'n1',2)+cvR(-7.5,-21,15,16,c,6)+cvR(3,-19,17,5,c+'d',2.5)+cvC(0,-27,8,'w')+cvC(3,-27,1.7,'k')+cvC(7,-27,1.4,'k')+cvP('M-10-28a10 10 0 0 1 20 0h4v3h-24z','y'),`scale(${s})`);
 const t=66,b=206,x0=138,B=212,s=88; // 직사각형 x0~x0+B, 기울기 s
 return cvE(200,240,172,13,'sh')+cvPg([[x0-s,b+T],[x0,t+T],[x0,b+T]],'n1')+cvL(`M${x0-4} ${t+6}L${x0-s+4} ${b}H${x0-6}`,'sg',3.5,'stroke-dasharray="2 9"')
 +slab([[x0,t],[x0+B,t],[x0+B-s,b],[x0,b]],'g')+cvPg([[x0,t],[x0+56,t],[x0,t+84]],'w','opacity=".18"')+cvR(x0,b,B-s,3,'w',0,'opacity=".25"')
 +cvL(`M${x0+12} ${b-14}h14v14`,'sgd',4)+cvL(`M${x0+2} ${t+18}V${b-4}`,'sgd',4,'stroke-dasharray="8 8"')+sc(x0+16,t+13)+sc(x0+B-28,t+13)+sc(x0+B-s-16,b-13)+sc(x0+42,b-13)
 +cvG(slab([[x0+B,t],[x0+B,b],[x0+B-s,b]],'p')+sc(x0+B-14,t+40)+sc(x0+B-14,b-13)+sc(x0+B-s+28,b-12)
 +cvG(man(x0+B-78,b-24,'b',1.55)+man(x0+B-46,b-78,'r',1.55),'an cv-anim3d-crew'),'an cv-anim3d-tri')},

'flower':()=>{const kid=(x,s,h,c,k,i,d)=>cvM(x,236,cvE(0,0,24,6,'sh')+cvG(cvR(-13,-22,11,22,'n3',4)+cvR(2,-22,11,22,'n2',4)+cvP('M-21-18q-1-44 21-44t21 44q-21 7-42 0z',c)+cvP('M6-61q15 6 15 43q-7 2.500-13 3.200q5-26-2-46.200z',c+'d')
  +(k==1?cvC(-22,-78,8,h)+cvC(22,-78,8,h):k==2?cvR(12,-88,14,40,h,7)+cvR(-26,-88,14,40,h,7):'')
  +cvC(0,-78,22,'p')+cvP('M-22-80a22 22 0 0 1 44 0q-6-8-14-9q-14 8-30 9z',h)+cvC(-10,-76,2.700,'k')+cvC(4,-76,2.700,'k')+cvL('M-7-68q4 4 8 0','sk',2.5)+cvC(-15,-70,3.500,'r')+cvC(10,-70,3.500,'r')
  +cvR(-34,-48,34,6,'n4',3)+cvR(-34,-51,34,6,'w',3)+cvC(-26,-54,4.500,'y')+cvR(-18,-58,12,7,'g',3)+cvR(-6,-50,18,8,'p',4),'an cv-flower-kid',cvW(d)),`scale(${s})`);
 let pt='';for(let i=0;i<8;i++)pt+=cvM(322,112,cvG(cvE(0,-29,14,22,i%2?'r':'rd'),'an cv-flower-petal',''),`rotate(${i*45})`);
 return cvR(0,234,400,70,'n1')+cvR(0,234,400,5,'n2')
 // 배식대
 +cvR(36,172,60,66,'n3',6)+cvR(30,164,72,12,'n4',5)+cvR(40,136,46,30,'bd',6)+cvR(36,132,54,8,'b',4)+cvG(cvL('M54 122q-6-7 0-14t0-14M72 122q-6-7 0-14t0-14','sn4',4),'an cv-flower-steam')
 +kid(136,1,'n1','b',0,0,0)+kid(192,1.06,'pd','y',1,1,.5)+kid(250,.96,'k','g',2,2,1)
 // 기다림꽃
 +cvE(322,238,34,7,'sh')+cvG(cvR(318,120,8,118,'gd',4)+cvP('M322 206q-32-2-36-30q32 0 36 30z','g')+cvP('M324 190q30-4 32-30q-30 2-32 30z','gd'),'an cv-flower-stem')
 +cvG(pt+cvC(322,113,17,'yd')+cvC(322,111,16,'y')+cvC(316,108,2.4,'k')+cvC(328,108,2.4,'k')+cvL('M317 116q5 5 10 0','sk',2.6),'an cv-flower-head')},

'city':()=>{const o=[200,72,15.6],hs=[[2.6,1.2,3.4,1.6,2.2,3],[1.4,3.8,1.8,4.6,2.8,1.4],[3.2,1.6,0,0,2.2,3.8],[1.2,2.4,0,0,1.4,4.4],[2.2,1.4,3.2,1.8,2.6,1.6]];let it=[];
 const tone=[['w','n4','n3'],['b','bd','bd'],['n4','n3','n2'],['b','bd','bd'],['p','pd','pd']];
 for(let i=0;i<6;i++)for(let k=0;k<6;k++){const h=([[1.8,3.2,1.4,4.4,2.4,3.4],[2.8,0,2.2,1.2,3.6,1.6],[1.2,3.6,4.8,2,0,2.8],[3,1.6,2.6,4,1.4,3.8],[0,2.4,1.4,3,2,1.2],[2,3.2,1.2,2.2,0,2.6]])[i][k];it.push([i,k,h])}
 let s=0;const seed=(i,k)=>(i*7+k*11+i*k*3)%15; // 솟는 차례(0이 가장 먼저)
 const bd=it.sort((a,b)=>a[0]+a[1]-b[0]-b[1]).map(([i,k,h])=>{const x=i*1.55+.3,y=k*1.55+.3,p=cvI(o,x+.55,y+.55);if(!h)return cvG(cvE(p[0],p[1]+2,8,4,'sh')+cvC(p[0],p[1]-6,8,'gd')+cvC(p[0]-2,p[1]-8,6,'g'),'an cv-city-up');
  const n=seed(i,k),t=n>12?tone[4]:n>7?tone[1]:n>4?tone[0]:tone[2];let g=cvX(o,x,y,0,1.1,1.1,h,...t);
  for(let z=.45;z<h-.35;z+=.62){const a=cvI(o,x+.18,y+1.1,z+.3),b=cvI(o,x+.92,y+1.1,z+.3),c=cvI(o,x+1.1,y+.92,z+.3),d=cvI(o,x+1.1,y+.18,z+.3),q=.24*o[2];g+=cvPg([a,b,[b[0],b[1]+q],[a[0],a[1]+q]],(n+Math.round(z*3))%4?'k':'y',(n+Math.round(z*3))%4?'opacity=".3"':'')+cvPg([c,d,[d[0],d[1]+q],[c[0],c[1]+q]],'k','opacity=".3"')}
  return cvG(g,'an cv-city-up'+(n<2.5?'':' cv-city-u'+Math.min(5,Math.floor(n/2.5))))}).join('');
 return cvE(200,226,166,12,'sh')+cvX(o,-.1,-.1,-.5,9.6,9.6,.5,'n2','n1','k')+[1,2,3,4,5].map(i=>{const a=i*1.55+.05;return cvL(`M${cvI(o,a,0).map(cvN).join(' ')}L${cvI(o,a,9.4).map(cvN).join(' ')}M${cvI(o,0,a).map(cvN).join(' ')}L${cvI(o,9.4,a).map(cvN).join(' ')}`,'sn3',2.5,'opacity=".7"')}).join('')
 +bd+cvR(56,246,288,16,'k',8)+cvR(56,243,288,16,'n2',8)+cvG(cvR(64,248,270,6,'p',3),'an cv-city-fill')+[64,118,172,226,280,334].map(x=>cvR(x-1.500,238,3,10,'n4',1.5)).join('')+cvG(cvC(334,251,11,'pd')+cvC(334,249.500,10.5,'p')+cvC(334,249.500,4,'w'),'an cv-city-head')},

'palette':()=>{const L=(s,x,y,d)=>`<g class="an cv-palette-l" style="--x:${x}px;--y:${y}px;animation-delay:${d}s">${s}</g>`;
 return cvB(36,40,328,176,'n1',14,6,'k')
 // 팔레트
 +cvP('M54 136C50 88 96 60 146 66C196 72 214 106 200 138C192 158 172 150 160 158C146 168 156 186 140 196C110 210 58 182 54 136Z','n4','transform="translate(3 7)"')+cvP('M54 136C50 88 96 60 146 66C196 72 214 106 200 138C192 158 172 150 160 158C146 168 156 186 140 196C110 210 58 182 54 136Z','w')
 +cvE(128,166,13,10,'n4')+cvE(129,168,12,9,'n1')
 +[[82,142,'r'],[84,110,'p'],[112,88,'y'],[146,88,'g'],[176,110,'b']].map(([x,y,c])=>cvC(x+1,y+2,14,c+'d')+cvC(x,y,14,c)+cvC(x-5,y-5,3.5,'w','opacity=".6"')).join('')
 // 도형 글자
 +L(cvP('M262 80L304 196H278L262 146L246 196H220Z','rd','transform="translate(3 5)"')+cvP('M262 80L304 196H278L262 146L246 196H220Z','r')+cvC(262,178,11,'y'),-178,2,0)
 +L(cvR(315,85,28,116,'bd',4)+cvR(312,80,28,116,'b',4),-150,-28,.35)+L(cvC(326,64,13,'gd')+cvC(325,62,12.5,'g'),-180,26,.7)
 +cvG(cvM(196,92,cvR(-5,-62,10,54,'pd',5)+cvR(-5,-62,5,54,'p',3)+cvR(-6,-14,12,12,'n4',2)+cvP('M-7-3h14q2 14-7 24q-9-10-7-24z','y'),'rotate(38)'),'an cv-palette-brush')
 // 재생 막대
 +cvR(36,230,328,32,'k',16)+cvR(36,227,328,32,'n2',16)+cvC(56,243,12,'w')+cvP('M52 236l11 7-11 7z','k')+cvR(80,240,264,6,'n3',3)+cvG(cvR(80,240,148,6,'y',3),'an cv-palette-fill')+cvG(cvC(228,243,9,'y'),'an cv-palette-head')},

// ---------- 분류별 기본 표지 (전용 표지가 생기기 전까지) ----------
'_game':()=>{const st=(x,y,r,c)=>{let d='';for(let i=0;i<10;i++){const a=i*Math.PI/5,q=i%2?r*.5:r;d+=(i?'L':'M')+cvN(x+q*Math.sin(a))+' '+cvN(y-q*Math.cos(a))}return cvP(d+'Z',c)},pl=(x,y,w,c)=>cvR(x,y+6,w,20,c+'d',8)+cvR(x,y,w,18,c,8);
 return cvC(300,86,34,'n1')+cvC(96,110,22,'n1')+cvP('M0 226l70-44 60 34 80-60 90 62 100-40v122H0z','n1')
 +pl(36,214,130,'g')+pl(176,172,84,'b')+pl(280,130,84,'p')+cvR(0,258,400,50,'gd')+cvR(0,254,400,10,'g')
 +cvG(st(218,136,20,'yd')+st(217,133,20,'y'),'an cv-_game-star')+cvR(318,70,5,60,'w',2.5)+cvP('M323 72h38l-9 13 9 13h-38z','r')
 +cvE(112,214,26,5,'sh')+cvG(cvR(88,162,50,52,'rd',14)+cvR(88,160,50,48,'r',14)+cvC(106,180,7,'w')+cvC(124,180,7,'w')+cvC(108,181,3.5,'k')+cvC(126,181,3.5,'k')+cvL('M108 194q7 6 14 0','sk',3),'an cv-_game-hop')},
'_web':()=>cvE(200,262,160,8,'sh')+cvB(40,44,320,206,'n1',14,7,'k')+cvP('M40 58a14 14 0 0 1 14-14h292a14 14 0 0 1 14 14v14H40z','n3')+cvC(58,58,5,'r')+cvC(74,58,5,'y')+cvC(90,58,5,'g')+cvR(112,51,170,14,'n2',7)
 +cvR(54,84,72,152,'n2',9)+[98,120,142,164].map((y,i)=>cvR(64,y,52,11,i?'n3':'b',5.5)).join('')
 +cvR(138,84,208,92,'w',10)+[[158,38,'b'],[190,58,'bd'],[222,46,'b'],[254,70,'p'],[286,52,'b'],[318,64,'bd']].map(([x,h,c],i)=>cvG(cvR(x-8,168-h,20,h,c,4),'an cv-_web-bar',cvW((i*.1).toFixed(1)))).join('')
 +cvR(138,186,98,50,'n2',9)+cvC(158,204,8,'g')+cvR(172,200,50,7,'n4',3.5)+cvR(150,218,66,6,'n3',3)+cvG(cvR(246,190,100,46,'bd',12)+cvR(246,186,100,46,'b',12)+cvR(270,205,52,8,'w',4),'an cv-_web-btn')
 +cvG(cvP('M322 222l4 40 10-9 8 16 9-5-8-15 14-1z','k','opacity=".5" transform="translate(3 4)"')+cvP('M322 222l4 40 10-9 8 16 9-5-8-15 14-1z','w'),'an cv-_web-cur'),
'_train':()=>{const hd=(x,c,h)=>cvP(`M${x-38} 300q0-58 38-58t38 58z`,c)+cvC(x,222,24,h)+cvP(`M${x+6} 199a24 24 0 0 1 0 46q12-22 0-46z`,'k','opacity=".22"');
 return cvR(56,38,288,164,'n3',12)+cvR(56,38,288,158,'n4',12)+cvR(64,46,272,142,'w',7)+cvR(192,196,16,40,'n3')
 +cvR(82,64,88,14,'bd',7)+[[92,'p',88],[118,'g',70],[144,'b',80]].map(([y,c,w],i)=>cvC(92,y+10,9,c)+cvL(`M88 ${y+10}l3 3 5-6`,'sk',2.5)+cvG(cvR(108,y+5,w,10,'n3',5),'an cv-_train-line',cvW(i*.35))).join('')
 +cvR(216,64,104,106,'k',8)+cvR(216,64,104,18,'n3',8)+cvC(226,73,3,'r')+cvC(235,73,3,'y')+cvP('M250 100l36 22-36 22z','p')
 +cvG(cvM(326,232,cvR(-9,-62,18,80,'pd',9)+cvR(-9,-28,18,46,'p',5),'rotate(9)'),'an cv-_train-hand')+hd(102,'b','pd')+hd(196,'g','n4')+hd(290,'p','pd')},
'_video':()=>cvE(200,264,160,8,'sh')+cvB(40,42,320,212,'n1',14,7,'k')+cvR(52,54,296,144,'bd',8)+cvR(52,126,296,50,'p',0,'opacity=".45"')+cvG(cvC(262,108,40,'y','opacity=".3"')+cvC(262,108,27,'y'),'an cv-_video-sun')
 +cvG(cvP('M62 180l62-72 50 52 46-34 64 54z','b'),'an cv-_video-far')+cvP('M52 198v-30q60-34 130-8t166-10v40a8 8 0 0 1-8 8H60a8 8 0 0 1-8-8z','gd')+cvP('M52 186q90-26 160-4t136-6v14a8 8 0 0 1-8 8H60a8 8 0 0 1-8-8z','g')
 +cvC(200,128,36,'k','opacity=".35"')+cvC(200,125,34,'w')+cvP('M189 107l30 18-30 18z','k')
 +cvP('M56 214l15 10-15 10z','w')+cvR(84,221,256,7,'n3',3.5)+cvG(cvR(84,221,126,7,'r',3.5),'an cv-_video-fill')+cvG(cvC(210,224.500,9,'r'),'an cv-_video-head')+cvR(84,238,46,5,'n3',2.5),
};
