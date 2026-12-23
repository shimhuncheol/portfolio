/* config.js 가 비어 있거나 없을 때: 바깥으로 요청이 나가지 않고 결과 코드 방식이 되는지 */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844}}),e=[],net=[];p.on('pageerror',x=>e.push(String(x)));p.on('request',r=>/^https?:/.test(r.url())&&!/fonts\.g/.test(r.url())&&net.push(r.url()));
await p.route('**/config.js',r=>r.abort());await p.goto('file://'+process.cwd()+'/index.html');await p.click('[data-r=teacher]');await p.fill('#rn','시험반');await p.click('#mk');const t=await p.textContent('#live');await p.click('#sm');await p.click('#ad');const n=await p.locator('#live tbody tr:not(.more)').count();
const code=(await p.textContent('#bc')).trim();await p.click('#nv-out');await p.click('[data-r=student]');await p.fill('#rc',code);await p.click('#go');await p.waitForSelector('.menu-g');
const chip=await p.locator('#lvc').count(),w=await p.evaluate(()=>document.documentElement.scrollWidth);const ok=/설정되지 않았어요/.test(t)&&n===3&&!chip&&w<=390&&!e.length&&!net.length;console.log(ok?'모두 통과':'FAIL',{n,chip,w,e,net});await b.close();process.exit(ok?0:1)})()
