const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];const log=[];
 const p=await b.newPage({viewport:{width:1200,height:820}});p.on('pageerror',e=>errs.push(String(e)));
 await p.route('**/config.js',r=>r.abort());await p.goto('file://'+process.cwd()+'/index.html');await p.waitForTimeout(300);
 // teacher makes room
 await p.click('[data-r=teacher]');await p.fill('#rn','4학년 1반');await p.click('#mk');await p.waitForTimeout(200);
 const room=await p.evaluate(()=>document.querySelector('#bc').textContent.trim());log.push('room '+room);
 await p.click('#nv-out');await p.waitForTimeout(200);
 await p.click('[data-r=student]');await p.fill('#rc',room.toLowerCase());await p.fill('#nk','바다탐험가');await p.click('#go');await p.waitForTimeout(300);
 await p.click('[data-a=play]');await p.waitForTimeout(200);await p.click('#ok');
 let steps=0,games=0;
 while(steps<600){steps++;await p.waitForTimeout(60);
  const st=await p.evaluate(()=>({fin:!!(SAVE.game&&SAVE.game.finished),end:!!document.querySelector('.end-stage'),ch:!!document.querySelector('.chapter'),go:!!document.querySelector('#go'),cont:!!document.querySelector('#cont'),choice:!!document.querySelector('#msg .ch'),plan:!!document.querySelector('#msg .plan'),jobs:!!document.querySelector('#msg .jobs'),click:!!document.querySelector('#msg.click'),mg:!!CUR&&!!CUR.ctx}));
  if(st.end)break;
  if(st.ch){await p.click('.chapter');continue}
  if(st.go){await p.click("#go");await p.waitForTimeout(2700);await p.evaluate(()=>CUR.ctx.done(Math.random()));games++;continue}
  if(st.cont){await p.click('#cont');continue}
  if(st.choice){await p.click("#msg .ch");continue}
  if(await p.$("#msg .pk")){await p.click("#ok");continue}
  if(st.plan){await p.click('#msg .pl');await p.waitForTimeout(1000);continue}
  if(st.jobs){await p.click('[data-r="2"]');await p.click('[data-h="1"]');await p.click('#nx');continue}
  if(st.click){await p.click('#msg');continue}
 }
 const G=await p.evaluate(()=>({turn:SAVE.game.turn,end:SAVE.game.ending,fin:SAVE.game.finished,st:SAVE.game.stats,hope:SAVE.game.hope,met:SAVE.game.met.length}));
 log.push('steps '+steps+' games '+games+' '+JSON.stringify(G));
 await p.screenshot({path:'shots/z_end.png'});
 await p.click('[data-a=code]');await p.waitForTimeout(200);const code=await p.evaluate(()=>document.querySelector('#cd').value);log.push(code);
 log.push('parse '+await p.evaluate(c=>parseCode(c).ok,code));
 await p.click('#nv-out');await p.click('[data-r=teacher]');await p.click('#rl button');await p.fill('#pt',code);await p.click('#ad');await p.waitForTimeout(200);
 log.push('teacher rows '+await p.evaluate(()=>document.querySelectorAll('#live tbody tr:not(.more)').length)+' msg '+await p.evaluate(()=>document.querySelector('#er').textContent));
 await p.screenshot({path:'shots/z_teacher.png',fullPage:true});
 console.log(log.join('\n'));console.log('ERRS',JSON.stringify(errs));await b.close()})();
