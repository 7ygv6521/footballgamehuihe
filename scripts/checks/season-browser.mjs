import {createServer} from 'node:http';
import {spawn} from 'node:child_process';
import {readFileSync, mkdtempSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
async function capacity(){
 const tmp=mkdtempSync(join(tmpdir(),'season-save-'));
 const html=`<!doctype html><meta charset="utf-8"><script type=module>
 import {prepareSaves,active,install,change,read,rawSave,checkpoint,decode,beginFixture} from '/src/game/competition/save.js';
 import {recordResult,currentWeek} from '/src/game/competition/season.js';
 const report=body=>fetch('/result',{method:'POST',body});
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 const rejected=async(fn)=>{try{await fn()}catch(e){return}throw Error('Expected rejection')};
 const snap=async y=>{const r=await fetch('/snaps/'+y+'.json');assert(r.ok,'Missing snapshot '+y);return r.json()};
 const eq=(x,y)=>JSON.stringify(x)===JSON.stringify(y);
 const key=n=>'football-v67-'+n;
 const get=async k=>new Promise((resolve,reject)=>{
  const op=indexedDB.open('football-v67-careers');
  op.onsuccess=()=>{
   const db=op.result,req=db.transaction('snapshots').objectStore('snapshots').get(key(k));
   req.onsuccess=()=>{resolve(req.result);db.close()};req.onerror=()=>reject(req.error);
  };
 });
 const legacy=await snap(0);
 const original=[1,2,3,'previous'].map(n=>[key(n),JSON.stringify({...legacy,session:'old-'+n})]);
 const preserved=()=>assert(original.every(([k,r])=>localStorage.getItem(k)===r),'Legacy keys changed');
 async function migrate(){
  for(const [k,r] of original)localStorage.setItem(k,r);
  localStorage.setItem(key('active'),'2');
  // Leave the old storage at its ceiling.
  const pad='q'.repeat(8192);
  for(let i=0;i<700;i++){try{localStorage.setItem('pad'+i,pad)}catch{break}}
  assert(!(await prepareSaves()),'migration');
  assert(active()===2&&checkpoint().session==='old-previous','active or checkpoint');
  for(const n of [1,2,3])assert(rawSave(n)===original[n-1][1],'copy '+n);
  const old=read(2);
  assert(eq(old.weeks,legacy.weeks),'redraw');
  const playing=await beginFixture(2,old);
  const result={home:3,away:1,cards:{},appearances:{}};
  const saved=await change(s=>{
   const f=currentWeek(s).games[1];
   assert(recordResult(s,f.id,result),'next result');
   return s;
  },2,playing);
  await rejected(()=>change(s=>s,2,old));
  assert(saved.revision===9&&read(2).revision===9,'stale edit');
  await rejected(()=>install(2,old,original[1][1]));
  const before=await get(2),backup=await get('previous');
  const put=IDBObjectStore.prototype.put;
  let aborted=false;
  IDBObjectStore.prototype.put=function(...args){
   const req=put.apply(this,args);
   if(args[1]===key(2)){aborted=true;this.transaction.abort()}
   return req;
  };
  try{await rejected(()=>install(2,old,rawSave(2)))}finally{IDBObjectStore.prototype.put=put}
  assert(aborted&&before.version===(await get(2)).version&&backup.version===(await get('previous')).version,'rollback');
  assert(read(2).revision===9&&checkpoint().session==='old-previous','cache before commit');
  preserved();
  location.replace('/?reloaded=1');
 }
 async function resume(){
  assert(!(await prepareSaves()),'reload');
  const r=read(2);
  assert(r.revision===9&&r.weeks[0].games[1].result.home===3,'lost result');
  assert(eq(r.weeks.slice(1),legacy.weeks.slice(1))&&eq(r.weeks[0].games[0],legacy.weeks[0].games[0]),'lost fixtures');
  const ui=document.createElement('iframe');
  ui.src='/game-v6-7-world/career.html';
  document.body.append(ui);
  const wait=async fn=>{for(let i=0;i<150;i++){if(fn())return;await new Promise(r=>setTimeout(r,100))}throw Error('office: '+ui.contentDocument.body.innerText.slice(0,200))};
  const btn=k=>ui.contentDocument.querySelector('[data-do="'+k+'"]');
  await wait(()=>btn('load/2'));
  assert(btn('legacy/2')&&btn('legacy/previous'),'original export');
  btn('load/2').click();
  await wait(()=>btn('go/save'));
  // Use a second browser context on this origin, with its own module cache.
  const peer=document.createElement('iframe');
  document.body.append(peer);
  const script=peer.contentDocument.createElement('script');
  script.type='module';
  script.textContent="import * as m from '/src/game/competition/save.js';await m.prepareSaves();window.saves=m";
  peer.contentDocument.body.append(script);
  await wait(()=>peer.contentWindow.saves);
  const b=peer.contentWindow.saves;
  const mine=read(3),theirs=b.read(3);
  const race=await Promise.allSettled([change(x=>x,3,mine),b.change(x=>x,3,theirs)]);
  assert(race.filter(t=>t.status==='fulfilled').length===1,'stale concurrent save');
  await prepareSaves();
  assert(read(3).revision===mine.revision+1,'revision conflict');
  peer.remove();
  const pre=await snap('00');
  await install(3,pre,rawSave(3));
  ui.src='/game-v6-7-world/career.html?return=3';
  await wait(()=>btn('play'));
  ui.contentWindow.confirm=()=>true;
  btn('play').click();
  await wait(()=>ui.contentDocument.querySelector('#restart-match')?.textContent==='返回办公室');
  await prepareSaves();
  assert(read(3).matchToken&&ui.contentWindow.location.search.includes(read(3).matchToken),'match session');
  ui.contentDocument.querySelector('#restart-match').click();
  await wait(()=>btn('go/save'));
  assert(ui.contentWindow.location.search.includes('return=3'),'wrong slot on return');
  ui.remove();
  await fetch('/step/office-match-return-race');
  const json=rawSave(2);
  await install(1,decode(json),rawSave(1));
  assert(checkpoint().session==='old-1'&&eq(read(1).weeks,r.weeks),'import or backup');
  await install(1,checkpoint(),rawSave(1));
  assert(eq(read(1).weeks,legacy.weeks),'restore');
  await rejected(()=>install(1,{schema:1},rawSave(1)));
  const cs=globalThis.CompressionStream;globalThis.CompressionStream=undefined;
  try{await change(x=>x,1)}finally{globalThis.CompressionStream=cs}
  assert((await get(1)).format==='text','fallback');
  const huge={...read(1),testOnly:'a'.repeat(4600000)};
  await install(1,huge,rawSave(1));
  assert(decode(rawSave(1)).testOnly.length===4600000,'large roundtrip');
  await fetch('/step/old-verified');
  let writes=0;
  for(const year of [1,2,10,20,21,22,23,35,50,51,52,53,65,79,80]){
   for(const suffix of ['-start','']){
    const s=await snap(year+suffix);
    for(const n of [1,2,3]){
     await change(p=>({...s,session:p.session,revision:p.revision}),n);writes++;
     const stored=read(n);
     assert(stored.season===year&&eq(stored.weeks,s.weeks)&&eq(stored.history,s.history),'progress '+year);
    }
   }
  }
  const rec=await get(3);
  assert(rec.format==='gzip'&&checkpoint().season===79,'recovery');
  preserved();
  await report('SAVE '+JSON.stringify({slots:3,year:80,writes,previous:79,bytes:rec.data.byteLength,json:new Blob([rawSave(3)]).size,legacy:true,rollback:true,office:true,match:true,twoWindows:true}));
 }
 try{if(location.search.includes('reloaded'))await resume();else await migrate()}catch(e){await report(e.stack||String(e))}
 </script>`;
 let respond;
 const done=new Promise(r=>respond=r);
 const server=createServer((req,res)=>{
  const url=new URL(req.url,'http://localhost');
  if(/^\/assets\/head-(angle-samples|team-[01])\.webp$/.test(url.pathname)){
   try{res.setHeader('content-type','image/webp');res.end(readFileSync('public/animation-v4'+url.pathname));return}catch{}
  }
  if(url.pathname.startsWith('/step/')){console.log('BROWSER STEP',url.pathname);res.end();return}
  if(url.pathname==='/result'){let t='';req.on('data',x=>t+=x);req.on('end',()=>{res.end('ok');respond(t)});return}
  if(/^\/snaps\/\d+(-start)?\.json$/.test(url.pathname)){try{res.end(readFileSync('.'+url.pathname))}catch{res.writeHead(404);res.end()}return}
  if(url.pathname==='/'){res.setHeader('content-type','text/html');res.end(html);return}
  if(/^\/src\/[a-z0-9_./-]+\.(js|json)$/i.test(url.pathname)&&!url.pathname.includes('..')){
   try{res.setHeader('content-type',url.pathname.endsWith('.json')?'application/json':'application/javascript');res.end(readFileSync('.'+url.pathname));return}catch{}
  }
  if(/^\/game-v6-7-world\/[a-z0-9_./-]+$/i.test(url.pathname)&&!url.pathname.includes('..')){
   const type=({html:'text/html',js:'text/javascript',css:'text/css',webp:'image/webp'})[url.pathname.split('.').pop()];
   try{res.setHeader('content-type',type||'application/octet-stream');res.end(readFileSync('public'+url.pathname));return}catch{}
  }
  if(url.pathname.startsWith('/src/'))console.log('missing module',url.pathname);
  res.writeHead(404);res.end()
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const child=spawn('google-chrome',['--headless','--disable-gpu','--disable-background-networking','--no-first-run','--user-data-dir='+tmp,'http://127.0.0.1:'+server.address().port+'/?career=1']);
 let err='';child.stderr.on('data',v=>err=(err+v).slice(-1200));child.on('error',e=>respond(e.message));child.on('exit',code=>respond('exit '+code+' '+err));
 const timer=setTimeout(()=>respond('timeout '+err),260000);
 const status=await done;clearTimeout(timer);server.closeAllConnections();server.close();
 if(child.exitCode===null&&child.pid){child.kill();await new Promise(r=>child.once('close',r))}
 rmSync(tmp,{recursive:true,force:true,maxRetries:3});
 if(!status.startsWith('SAVE '))throw Error(status);
 console.log('STORAGE',status);
}

await capacity();
