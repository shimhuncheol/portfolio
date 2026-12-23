/* 엔딩 축하 장면과 미니게임별 결과 시험 */
const {chromium}=require('playwright');const fs=require('fs');fs.mkdirSync(__dirname+'/shots',{recursive:true});
(async()=>{const b=await chromium.launch(),e=[];let bad=0;const ok=(n,c,x)=>{if(!c)bad++;console.log((c?'ok   ':'FAIL ')+n,c?'':x)};
for(const [w,h] of [[1200,900],[390,844]]){const p=await b.newPage({viewport:{width:w,height:h}});p.on('pageerror',x=>e.push(String(x)));await p.route('**/config.js',r=>r.abort());await p.goto('file://'+process.cwd()+'/index.html');
 await p.click('[data-r=student]');await p.click('#guest');await p.waitForSelector('.menu-g');
 await p.evaluate(()=>{newGame();SAVE.look={c:'A'};Object.assign(SAVE.game,{turn:10,finished:true,ending:4,log:{0:'A713',1:'A220',2:'A332'}});SAVE.game.stats.P=70;endScreen()});
 let seen='';for(let i=0;i<24;i++){await p.waitForTimeout(350);await p.click('#msg');seen+=await p.textContent('#msg')}
 ok(w+' 해루·마루 등장',await p.locator('.chr').count()===2);ok(w+' 기록에 맞춘 대사',/체력을 가장 많이/.test(seen)&&/대성공했을 때/.test(seen)&&/3번이나/.test(seen),seen.slice(-400));
 ok(w+' 가로 밀림 없음',await p.evaluate(()=>document.documentElement.scrollWidth)<=w);await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(500);await p.screenshot({path:__dirname+`/shots/end_${w}.png`});
 await p.click('[data-a=lob]');await p.waitForTimeout(400);await p.click('#nv-out');await p.click('[data-r=teacher]');await p.fill('#rn','시험');await p.click('#mk');
 await p.evaluate(()=>{const R=TD.rooms[0],mk=(n,l)=>R.entries[n]={nick:n,min:20,turn:6,ending:0,st:[0,0,0,0,0,0],dom:[10,20,30,40,50],cards:3,log:l,at:Date.now()};mk('가고래','0A713.1A220.2A332');mk('나고래','0A723.1A221.2A313');mk('다고래','0M01A712.1A230');teacherRoom(R.code)});
 await p.click('#gv summary');const t=await p.innerText('#gv');ok(w+' 어려운 게임이 맨 위',/어려워해요/.test(t)&&t.indexOf('0%')<t.indexOf('100%'),t);ok(w+' 선생님 화면 밀림 없음',await p.evaluate(()=>document.documentElement.scrollWidth)<=w);await p.locator('#gv').screenshot({path:__dirname+`/shots/gv_${w}.png`});await p.close()}
 ok('화면 오류 없음',!e.length,e);await b.close();process.exit(bad?1:0)})()
