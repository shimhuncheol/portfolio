/* 테스트용 가짜 Firebase: database.rules.json 을 targaryen 으로 실제 평가한다 */
const http=require('http'),fs=require('fs'),path=require('path'),T=require('targaryen');
const root=path.join(__dirname,'..');
module.exports=port=>{const rules=JSON.parse(fs.readFileSync(root+'/database.rules.json'));let db=T.database(rules,{}),n=0;const users={},denied=[];let down=false;
 const get=(o,p)=>p.reduce((a,k)=>a==null?null:a[k],o);const sv=(x,t)=>x&&typeof x==='object'?(x['.sv']==='timestamp'?t:Object.fromEntries(Object.entries(x).map(([k,v])=>[k,sv(v,t)]))):x;
 const srv=http.createServer((q,r)=>{let b='';q.on('data',c=>b+=c);q.on('end',()=>{const u=new URL(q.url,'http://x'),send=(s,o)=>{r.writeHead(s,{'content-type':'application/json'});r.end(JSON.stringify(o))};
  if(u.pathname.startsWith('/id/')){const uid='u'+(++n)+'Abc';users['t'+uid]=uid;return send(200,{idToken:'t'+uid,refreshToken:'r'+uid,localId:uid,expiresIn:'3600'})}
  if(u.pathname.startsWith('/tk/')){const uid=new URLSearchParams(b).get('refresh_token').slice(1);return send(200,{id_token:'t'+uid,refresh_token:'r'+uid,user_id:uid,expires_in:'3600'})}
  if(u.pathname.startsWith('/db/')){if(down)return r.destroy();const p=decodeURIComponent(u.pathname.slice(4).replace(/\.json$/,'')),ks=p.split('/').filter(Boolean),uid=users[u.searchParams.get('auth')],now=Date.now(),d=db.with({now}).as(uid?{uid}:null);
   if(q.method==='GET'){const x=d.read(p);if(!x.allowed){denied.push('R '+p);return send(401,{error:'denied'})}return send(200,get(db.root.$value(),ks)??null)}
   const val=q.method==='DELETE'?null:sv(JSON.parse(b),now),x=d.write(p,val,undefined,now);if(!x.allowed){denied.push('W '+p+' '+b);return send(401,{error:'denied'})}
   db=x.newDatabase;return send(200,val)}
  if(u.pathname==='/config.js'){r.writeHead(200,{'content-type':'text/javascript'});return r.end(`window.OM_FIREBASE={apiKey:"k",databaseURL:"http://localhost:${port}/db",idURL:"http://localhost:${port}/id",tokenURL:"http://localhost:${port}/tk"}`)}
  const f=path.join(root,u.pathname==='/'?'index.html':decodeURIComponent(u.pathname));if(!f.startsWith(root)||!fs.existsSync(f)){r.writeHead(404);return r.end()}
  r.writeHead(200,{'content-type':{'.html':'text/html;charset=utf-8','.webp':'image/webp','.png':'image/png','.js':'text/javascript'}[path.extname(f)]||'application/octet-stream'});r.end(fs.readFileSync(f))})});
 return new Promise(ok=>srv.listen(port,()=>ok({close:()=>srv.close(),dump:()=>db.root.$value(),denied,down:v=>down=v})))};
