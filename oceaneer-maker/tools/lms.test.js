/* 선생님·학생 여러 명이 동시에 쓰는 상황 시험:  node tools/lms.test.js */
const {chromium}=require('playwright'),mock=require('./mock'),fs=require('fs');fs.mkdirSync(__dirname+'/shots',{recursive:true});
let bad=0;const ok=(n,c,x)=>{if(!c)bad++;console.log((c?'ok   ':'FAIL ')+n+(c?'':' '+JSON.stringify(x)))};
(async()=>{const M=await mock(8123),U='http://localhost:8123/',b=await chromium.launch(),errs=[];
 const pg=async(vw=1200,vh=860)=>{const c=await b.newContext({viewport:{width:vw,height:vh}});const p=await c.newPage();p.on('pageerror',e=>errs.push(String(e)));await p.route(/googleapis/,r=>r.abort());await p.goto(U);await p.waitForSelector('[data-r=student]');return p};
 const shot=(p,n)=>p.screenshot({path:__dirname+'/shots/'+n+'.png',fullPage:true});
 const t=await pg();await shot(t,'title');await t.click('[data-r=teacher]');await t.fill('#rn','4학년 1반');await t.click('#mk');const code=(await t.textContent('#bc')).trim();
 await t.waitForFunction(()=>/10초/.test(document.querySelector('#upd').textContent));ok('학급 발급과 서버 등록',M.dump().rooms[code]===true);await shot(t,'t_empty');
 const join=async(nick,w,h)=>{const p=await pg(w,h);await p.click('[data-r=student]');await p.fill('#rc',code.toLowerCase());if(nick)await p.fill('#nk',nick);await p.click('#go');await p.waitForSelector('#lvc.on',{timeout:8000});return p};
 const s0=await pg(390,844);await s0.click('[data-r=student]');await shot(s0,'s_login_m');await s0.click('.priv summary');
 await s0.fill('#rc','ABCDE');await s0.click('#go');ok('틀린 코드 거절',/다시 확인/.test(await s0.textContent('#er')));
 const other=await s0.evaluate(()=>mkRoom());await s0.fill('#rc',other);await s0.click('#go');await s0.waitForFunction(()=>/학급이 없어요/.test(document.querySelector('#er').textContent));ok('없는 학급 거절',true);
 await s0.fill('#rc',code);await s0.fill('#nk','김민수');await s0.click('#go');ok('실명 같은 별명 주의',/진짜 이름/.test(await s0.textContent('#er')));
 const s1=await join('푸른고래'),s2=await join('반짝해마',390,844),s3=await join(null);await shot(s3,'s_lobby');
 await s1.evaluate(()=>{newGame();SAVE.look={c:"A"};SAVE.sec=1260;SAVE.game.turn=4;SAVE.game.log={0:"M01A210",1:"R",2:"E31A922"};persist();showMenu(lobby);play(GAMES.find(g=>g.id==="fish"),1)});
 await s2.evaluate(()=>{newGame();SAVE.look={c:"B"};SAVE.sec=2900;Object.assign(SAVE.game,{turn:10,ending:4,finished:true,log:{0:"M01A213"}});persist();lobby()});
 await t.waitForFunction(()=>/어선|조업/.test(document.querySelector('#live').textContent)&&/해양생물학자/.test(document.querySelector('#live').textContent),null,{timeout:25000});
 let tx=await t.textContent('#live');ok('진행도 표시',/4\/10턴/.test(tx)&&/10\/10턴/.test(tx),tx);ok('접속 3명',/3명지금 접속/.test(tx.replace(/\s/g,'').replace('지금접속','지금 접속')),tx.slice(0,80));ok('플레이 시간',/21분/.test(tx)&&/48분/.test(tx));
 await t.click('[data-m]');await shot(t,'t_live');await t.setViewportSize({width:390,height:844});await shot(t,'t_live_m');ok('휴대폰 가로 밀림 없음',await t.evaluate(()=>document.documentElement.scrollWidth)<=390);await t.setViewportSize({width:1200,height:860});
 const row=Object.values(M.dump().progress[code])[0];ok('서버에 저장되는 항목',Object.keys(row).sort().join('')==='acdelnstuw',Object.keys(row));
 // 권한
 const peek=await s1.evaluate(c=>LIVE.list(c).then(()=>'읽힘',e=>e.status),code);ok('학생은 학급 기록을 못 봄',peek===401,peek);
 const sid2=Object.entries(M.dump().progress[code]).find(([,x])=>x.n==='반짝해마')[0];ok('학생은 친구 기록을 못 지움',await s1.evaluate(([c,s])=>LIVE.drop(c,s).then(()=>1,e=>e.status),[code,sid2])===401);
 ok('학생은 학급을 못 가로챔',await s1.evaluate(c=>LIVE.claim({code:c,key:'A'.repeat(16)}).then(()=>1,e=>e.status),code)===401);
 // 다른 기기의 선생님
 await t.click('text=다른 기기에서 보기');await t.click('#tks');const key=(await t.textContent('#tk')).trim();
 const t2=await pg();await t2.click('[data-r=teacher]');await t2.click('text=다른 기기에서 만든');await t2.fill('#jc',code);await t2.fill('#jk','B'.repeat(16));await t2.click('#jn');await t2.waitForFunction(()=>/맞지 않아요/.test(document.querySelector('#je').textContent));ok('틀린 열쇠 거절',true);
 await t2.fill('#jk',key);await t2.click('#jn');await t2.waitForFunction(()=>/푸른고래/.test((document.querySelector('#live')||{}).textContent||''));ok('열쇠로 다른 기기에서 열기',/4학년 1반/.test(await t2.textContent('h2')));
 // 나가기, 끊김, 이어하기
 await s1.click('#nv-out');await t.waitForFunction(()=>/나감/.test(document.querySelector('#live').textContent),null,{timeout:15000});ok('나가면 표시됨',true);
 await s1.click('[data-r=student]');await s1.fill('#rc',code);await s1.click('#used [data-n]');await s1.click('#go');await s1.waitForSelector('#lvc.on');ok('같은 기기 이어하기, 줄이 늘지 않음',Object.keys(M.dump().progress[code]).length===3&&await s1.evaluate(()=>SAVE.game.turn)===4);
 M.down(true);await s2.evaluate(()=>{SAVE.game.log[1]="R"});await s2.waitForSelector('#lvc.bad',{timeout:12000});await t.waitForFunction(()=>/다시 시도/.test(document.querySelector('#upd').textContent),null,{timeout:15000});ok('끊겨도 화면 유지',/푸른고래/.test(await t.textContent('#live')));M.down(false);await s2.waitForSelector('#lvc.on',{timeout:40000});ok('다시 연결',true);
 // 게스트
 const g=await pg();const before=JSON.stringify(Object.keys(M.dump().progress[code]).sort());await g.click('[data-r=student]');await g.click('#guest');await g.waitForSelector('.menu-g');await g.waitForTimeout(3000);const after=JSON.stringify(Object.keys(M.dump().progress[code]).sort()),tk=await g.evaluate(()=>localStorage.getItem('om-auth-v1'));ok('게스트는 서버에 남지 않음',after===before&&!tk,[before,after,tk]);
 await g.click('#nv-out');await g.click('[data-r=student]');ok('게스트 이어하기',/이어하기/.test(await g.textContent('#guest')));
 // 지우기
 await t.click('summary:has-text("학급 지우기")');await t.click('#dl');await t.click('#dl');await t.waitForSelector('#mk');const d=M.dump()||{};ok('학급을 지우면 서버에서도 삭제',!(d.progress&&d.progress[code])&&!(d.rooms&&d.rooms[code])&&!(d.info&&d.info[code]),d);
 await s2.waitForFunction(()=>/닫힌/.test(document.querySelector('#lvc').textContent),null,{timeout:45000});ok('지운 학급에는 더 보내지 못함',!(M.dump().progress||{})[code]);
 ok('화면 오류 없음',!errs.length,errs);await b.close();M.close();console.log(bad?bad+'개 실패':'모두 통과');process.exit(bad?1:0)})().catch(e=>{console.error(e);process.exit(1)});
