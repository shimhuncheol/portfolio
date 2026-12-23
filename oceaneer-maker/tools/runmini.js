const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file://'+process.cwd()+'/.test-mini.html');
await p.waitForSelector('#selftest',{timeout:300000});
const o=JSON.parse(await p.evaluate(()=>document.getElementById('selftest').textContent));
console.log('games',o.log.length,'fails',o.log.filter(x=>/FAIL/.test(x)).length,'errs',JSON.stringify(o.errs).slice(0,400),'pageerrs',JSON.stringify(errs).slice(0,300));await b.close()})();
