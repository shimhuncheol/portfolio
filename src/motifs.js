const R=(x,y,w,h,c,rx=0,ex='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" class="${c}" ${ex}/>`;
const C=(x,y,r,c,ex='')=>`<circle cx="${x}" cy="${y}" r="${r}" class="${c}" ${ex}/>`;
const P=(d,c,ex='')=>`<path d="${d}" class="${c}" ${ex}/>`;
const dl=s=>`style="animation-delay:${s}s"`;
const M={
office:()=>{let o=R(96,58,208,190,'f3',8)+R(96,58,208,26,'f1',8)+R(96,72,208,12,'f1');
 for(let r=0;r<4;r++)for(let c=0;c<5;c++){const x=112+c*38,y=96+r*36;o+=R(x,y,28,24,'f4',3)+R(x,y,28,24,'f2 an x-fill',3,dl(((r*5+c)*7%20)*.18))}
 return o+R(184,218,32,30,'f1',4)+C(70,240,12,'f1','opacity=".5"')+C(330,240,12,'f1','opacity=".5"')},
pad:()=>R(110,104,180,100,'f3',50)+R(140,140,40,12,'f1',4)+R(154,126,12,40,'f1',4)+C(246,138,11,'f2 an x-pulse')+C(268,160,11,'f1 an x-pulse',dl(.4))+C(224,160,11,'f4')+C(246,182,11,'f4'),
browser:()=>{let o=R(80,56,240,184,'f3',12)+R(80,56,240,28,'f1',12)+R(80,72,240,12,'f1')+C(98,70,5,'f3')+C(114,70,5,'f3')+C(130,70,5,'f3');
 return o+R(100,104,120,16,'f4',4)+R(100,130,90,10,'f4',4)+R(236,104,64,116,'f2 an x-hl',8,'opacity=".8"')+R(100,152,120,68,'f1 an x-pop',8,'opacity=".7"')},
film:()=>{let o=R(70,70,260,160,'f1',10);for(let i=0;i<9;i++)o+=R(80+i*28,78,16,12,'f3',2)+R(80+i*28,210,16,12,'f3',2);
 return o+R(80,98,240,104,'f4',4)+`<g transform="translate(200 150)"><g class="an x-pulse">${C(0,0,32,'f2')}${P('M-10-15L18 0L-10 15Z','f3')}</g></g>`},
rush:()=>{let g='';for(let i=1;i<6;i++)g+=`M${110+i*30} 40V220M110 ${40+i*30}H290`;
 return R(104,34,192,192,'f1',20,'opacity=".12"')+R(110,40,180,180,'f3',14)+P(g,'s4')+P('M298 103l16 12-16 12z','f2')
 +R(143,43,24,54,'f4',6)+R(113,163,84,24,'f4',6)+R(263,133,24,84,'f4',6)
 +R(203,43,24,84,'f1 an x-rushy',6)+R(113,103,54,24,'f2 an x-rushx',6)},
drops:()=>{const d='M0-18C8-6 12 2 12 8A12 12 0 0 1-12 8C-12 2-8-6 0-18Z';let o=P('M0 244Q50 232 100 244T200 244T300 244T400 244V300H0Z','f1','opacity=".2"');
 [[130,'f1',0],[200,'f2',-.9],[270,'f1',-1.8]].forEach(([x,c,t])=>{o+=`<g transform="translate(${x} 40)">${P(d,c+' an x-drop',dl(t))}</g><ellipse cx="${x}" cy="240" rx="34" ry="7" class="s1 an x-rip" stroke-width="3" ${dl(t)}/>`});return o},
samguk:()=>{let o=C(318,72,22,'f2','opacity=".8"')+P('M0 232L80 150L150 210L230 128L320 200L400 150V300H0Z','f4')+R(140,172,120,60,'f1');
 for(let i=0;i<6;i++)o+=R(140+i*21.6,158,12,16,'f1',2);o+=P('M188 232v-26a12 12 0 0 1 24 0v26z','f3')+P('M160 158V96M200 158V82M240 158V96','s1','stroke-width="3"');
 [[160,96,'#D9443A',0],[200,82,'#2F6FD6',-.4],[240,96,'#E5A823',-.8]].forEach(([x,y,c,t])=>o+=`<path d="M${x+1} ${y}h36l-9 11 9 11h-36z" style="fill:${c};animation-delay:${t}s" class="an x-flag"/>`);return o},
ocean:()=>C(312,70,26,'f2')+`<g class="an x-wave">${P('M0 196q50-20 100 0t100 0t100 0t100 0t100 0t100 0V300H0Z','f1','opacity=".35"')}</g>`
 +`<g transform="translate(190 150)">${P('M-34 0c14-18 40-18 52 0-12 18-38 18-52 0zm52 0l18-13v26z','f2 an x-bob')}</g>`
 +C(150,140,5,'s1 an x-bub','stroke-width="2"')+C(240,150,4,'s1 an x-bub','stroke-width="2" '+dl(-1.2))
 +`<g class="an x-wave2">${P('M0 226q50-16 100 0t100 0t100 0t100 0t100 0t100 0V300H0Z','f1','opacity=".7"')}</g>`,
fortress:()=>{let o=P('M0 232Q100 204 200 224T400 214V300H0Z','f4');
 [70,140,210,280].forEach((x,i)=>o+=R(x,28,54,26,i==2?'f2 an x-pick':'f3',8));
 const tank=(x,c,s)=>`<g transform="translate(${x} 204) scale(${s} 1)">${R(-22,0,44,18,c,9)}${R(-12,-12,24,14,c,6)}${R(4,-15,28,6,c,3,'transform="rotate(-35 4 -12)"')}</g>`;
 return o+tank(92,'f1',1)+tank(308,'f2',-1)+C(0,0,7,'f1 an x-path',`style="offset-path:path('M118 186 Q200 40 292 190');animation-duration:2.8s"`)+C(292,196,22,'f2 an x-boom','opacity="0" style="animation-duration:2.8s"')},
marbles:()=>{let o='';for(let r=0;r<6;r++)for(let c=0;c<6;c++){const x=110+c*36+(r%2?18:0);if(x<=296)o+=C(x,74+r*26,4.5,'f1','opacity=".45"')}
 return o+R(108,236,84,34,'f1',8)+R(208,236,84,34,'f2',8)+C(0,0,10,'f2 an x-path',`style="offset-path:path('M200 36 L182 66 L218 92 L182 118 L218 144 L182 170 L200 196 L150 250');animation-duration:3.2s"`)},
stack:()=>{let o=R(120,44,74,24,'f1',12);[80,128,176].forEach((y,i)=>{o+=`<g class="an x-card" ${dl(i*.35)}>${R(120,y,170,40,'f3',10)}${C(142,y+20,8,'s1','stroke-width="2.5"')}${P(`M138 ${y+20}l3 3 6-6`,'s2','stroke-width="2.5"')}${R(160,y+13,96,6,'f4',3)}${R(160,y+23,60,6,'f4',3)}</g>`});return o},
books:()=>{let o=R(78,228,244,8,'f1',4),x=96;const w=[24,30,22,28,26,32,22,28],h=[110,140,96,128,150,118,104,136],c=['f1','f2','f4','f1','f3','f2','f1','f4'];
 w.forEach((ww,i)=>{o+=R(x,228-h[i],ww,h[i],c[i]+(i==4?' an x-pull':''),3)+R(x+4,228-h[i]+14,ww-8,4,'f3',2,'opacity=".5"');x+=ww+2});return o},
cup:()=>{let w='';['f1','f2','f4','f3'].forEach((c,i)=>w+=P('M0 0L58 0A58 58 0 0 1 0 58Z',c,`transform="rotate(${i*90})"`));
 return P('M108 112h92l-11 120h-70z','f3')+P('M114 152h80l-4 42h-72z','f1')+R(102,98,104,16,'f1',7)+P('M168 98l16-48','s1','stroke-width="7" stroke-linecap="round"')
 +`<g transform="translate(282 164)"><g class="an x-spin">${w}</g>${C(0,0,9,'f3')}</g>`+P('M282 98l-10-16h20z','f1')},
page:()=>{let l='';for(let i=0;i<6;i++)l+=R(118,108+i*16,62,4,'f4',2)+R(220,108+i*16,62,4,'f4',2);
 return P('M200 88Q150 74 98 84V222Q150 212 200 226Z','f3')+P('M200 88Q250 74 302 84V222Q250 212 200 226Z','f3')+l
 +P('M200 88Q250 74 302 84V222Q250 212 200 226Z','f3 an x-flip','style="stroke:var(--m4);stroke-width:1.5"')+P('M200 88V226','s1','stroke-width="2"')},
slides:()=>{let b='';[0,1,2,3].forEach(i=>b+=R(122+i*32,196-[30,52,40,70][i],22,[30,52,40,70][i],'f2',3));
 return R(140,62,200,124,'f4',10)+R(120,78,200,124,'f1',10,'opacity=".55"')+`<g class="an x-shuf">${R(100,96,200,124,'f3',10)}${R(118,112,100,10,'f1',5)}${R(118,128,60,6,'f4',3)}${b}</g>`},
board:()=>{let o=R(84,48,232,16,'f1',8);const c=['f2','f3','f1','f4','f3','f2','f4','f1'];
 c.forEach((cc,i)=>o+=R(92+(i%4)*56,82+Math.floor(i/4)*78,46,64,cc+' an x-pop',6,dl(i*.18)));return o},
chat:()=>R(138,26,124,248,'f3',22)+R(178,36,44,6,'f4',3)
 +R(152,66,74,24,'f4 an x-msg',12,dl(0))+R(176,102,72,24,'an x-msg',12,'style="fill:#FEE500;animation-delay:.6s"')
 +R(152,138,88,24,'f4 an x-msg',12,dl(1.2))+R(164,174,84,24,'an x-msg',12,'style="fill:#FEE500;animation-delay:1.8s"')
 +`<g class="an x-msg" ${dl(2.4)}>${R(152,210,54,24,'f4',12)}${C(166,222,3,'f1')}${C(179,222,3,'f1')}${C(192,222,3,'f1')}</g>`,
motion:()=>`<g class="an x-orbit">${C(200,62,20,'f2')}${R(250,130,38,38,'f1',9)}${P('M134 168l24-40 24 40z','f4')}</g>`+C(208,124,14,'f1 an x-pulse')
 +R(70,240,260,6,'f4',3)+R(70,230,5,26,'f2 an x-play',2),
easing:()=>R(70,240,260,6,'f4',3)+R(70,230,5,26,'f2 an x-play',2)+P('M90 196C200 196 200 74 310 74','s1','stroke-width="6"')
 +R(80,186,20,20,'f2',3,'transform="rotate(45 90 196)"')+R(300,64,20,20,'f2',3,'transform="rotate(45 310 74)"')
 +C(0,0,13,'f1 an x-path',`style="offset-path:path('M90 196C200 196 200 74 310 74');animation-duration:3s"`),
snorkl:()=>R(70,46,260,174,'f3',14)+P('M100 170C126 104 150 104 160 142S190 182 210 124S252 92 272 146','s1 an x-draw','stroke-width="6" stroke-linecap="round" style="stroke-dasharray:600"')
 +R(226,190,104,46,'f2',23)+C(258,213,5,'f3 an x-dots')+C(278,213,5,'f3 an x-dots',dl(.2))+C(298,213,5,'f3 an x-dots',dl(.4)),
admin:()=>{let o=R(120,36,160,226,'f3',10);[110,96,118,84,110,70,100].forEach((w,i)=>o+=R(142,64+i*22,w,8,'f4',4));
 return o+R(138,82,100,14,'f2 an x-hl',3,'opacity=".55"')+R(138,148,92,14,'f2 an x-hl',3,'opacity=".55" '+dl(.6))+C(252,226,20,'f1 an x-pulse')+P('M243 226l6 6 12-12','s3','stroke-width="3"')},
challenge:()=>{let o=R(88,46,224,208,'f3',14)+R(88,46,224,38,'f1',14)+R(88,70,224,14,'f1');
 for(let k=0;k<15;k++){const x=104+(k%5)*41,y=98+Math.floor(k/5)*50;o+=R(x,y,32,38,'f4',7)+R(x,y,32,38,'f2 an x-fill',7,dl(k*.22))}return o},
route:()=>P('M40 210c30-40 90-50 120-20s60 30 70 0','f4','opacity=".6"')+P('M240 150c20-50 80-70 120-40','f4','opacity=".6"')
 +P('M110 184Q196 30 300 112','s1','stroke-width="3" stroke-dasharray="7 9"')
 +`<g transform="translate(110 192)">${P('M0 0c-14-14-18-22-18-30a18 18 0 0 1 36 0c0 8-4 16-18 30z','f1')}${C(0,-30,6,'f3')}</g>`
 +`<g transform="translate(300 120)">${P('M0 0c-14-14-18-22-18-30a18 18 0 0 1 36 0c0 8-4 16-18 30z','f2')}${C(0,-30,6,'f3')}</g>`
 +C(0,0,7,'f2 an x-path',`style="offset-path:path('M110 184Q196 30 300 112');animation-duration:3.4s"`),
circle:()=>{let o='';const n=12,r=86,cx=200,cy=146;for(let i=0;i<n;i++){const a=i/n*2*Math.PI-Math.PI/2,b=(i+1)/n*2*Math.PI-Math.PI/2,m=(a+b)/2;
 const p=(t)=>`${(cx+r*Math.cos(t)).toFixed(1)} ${(cy+r*Math.sin(t)).toFixed(1)}`;
 o+=P(`M${cx} ${cy}L${p(a)}A${r} ${r} 0 0 1 ${p(b)}Z`,(i%2?'f4':'f2')+' an x-burst',`style="--dx:${(18*Math.cos(m)).toFixed(1)}px;--dy:${(18*Math.sin(m)).toFixed(1)}px"`)}
 return o+C(cx,cy,r,'s3','stroke-width="2"')},
cube:()=>`<ellipse cx="200" cy="238" rx="52" ry="10" class="f1 an x-shadow" opacity=".22"/>`+`<g class="an x-bounce">${P('M200 88L252 114L200 140L148 114Z','f2')}${P('M148 114L200 140V202L148 176Z','f1')}${P('M252 114L200 140V202L252 176Z','f1','opacity=".65"')}</g>`,
flower:()=>{let o=P('M0 240Q200 226 400 240V300H0Z','f4')+P('M262 238V140','s1','stroke-width="5"')+P('M262 200q-24-4-30-22q22 0 30 22z','f1');
 let pet='';for(let i=0;i<6;i++)pet+=`<ellipse cx="0" cy="-20" rx="11" ry="20" class="f2" transform="rotate(${i*60})"/>`;
 o+=`<g transform="translate(262 130)"><g class="an x-bloom">${pet}${C(0,0,11,'f1')}</g></g>`;
 [70,104,138,172].forEach((x,i)=>o+=C(x,176,10,'f1')+R(x-11,190,22,40,i%2?'f1':'f4',10,i%2?'opacity=".7"':''));return o},
city:()=>{let o=C(322,62,18,'f2');const h=[60,112,82,140,96,172,124,76,150,102,132,88];
 h.forEach((v,i)=>o+=R(48+i*26,240-v,22,v,(i%3==1?'f2':'f1')+' an x-rise',3,`style="animation-delay:${i*.12}s;opacity:${i%3==1?.9:.55+(i%2)*.35}"`));return o+R(40,240,320,4,'f1')},
palette:()=>{let o=P('M200 66c-74 0-124 42-124 94 0 40 40 62 72 52 20-6 32 10 28 26-4 22 10 36 42 36 72 0 128-48 128-104S272 66 200 66z','f3')+C(176,214,12,'f4');
 [[136,148,'#E4573D'],[168,108,'#F2B33D'],[220,100,'#3BA272'],[266,124,'#2F6FD6'],[276,170,'#8A5CD6']].forEach(([x,y,c],i)=>o+=C(x,y,15,'an x-pulse',`style="fill:${c};animation-delay:${i*.25}s"`));
 return o+`<g class="an x-brush">${R(298,150,12,92,'f1',6,'transform="rotate(28 304 242)"')}</g>`}
};
const DEFM={game:'pad',web:'browser',train:'slides',video:'film'};
const hueOf=it=>Number.isFinite(+it.h)&&it.h!==''&&it.h!=null?+it.h:[...String(it.id||it.t)].reduce((a,ch)=>(a*31+ch.charCodeAt(0))%360,7);
const isNew=it=>it.added&&(Date.now()-new Date(it.added).getTime())<30*864e5;
const escA=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cover=(it,on)=>{const art=it.img?`<img src="${escA(it.img)}" alt="" loading="lazy">`:`<svg viewBox="0 0 400 300" aria-hidden="true" preserveAspectRatio="xMidYMid slice">${(M[it.m]||M[DEFM[it.c]]||M.browser)()}</svg>`;
 return `<div class="cv${on?' on':''}" style="--h:${hueOf(it)}">${art}${it.st==='제작 중'?'<span class="wip">제작 중</span>':isNew(it)?'<span class="wip new">새 작품</span>':''}</div>`};
