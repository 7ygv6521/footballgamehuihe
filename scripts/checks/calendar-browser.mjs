import {createServer} from 'node:http';
import {spawn} from 'node:child_process';
import {readFileSync, mkdtempSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
async function capacity(){
 const tmp=mkdtempSync(join(tmpdir(),'season-save-'));
 const html=`<!doctype html><meta charset="utf-8"><script type=module>
 const report=body=>fetch('/result',{method:'POST',body});
 try{
  const legacy=await (await fetch('/snaps/0.json')).text();
  const key='football-v67-2';
  localStorage.setItem(key,legacy);
  const ui=document.createElement('iframe');
  ui.src='/game-v6-7-world/career.html';
  document.body.append(ui);
  const wait=async fn=>{for(let i=0;i<150;i++){if(fn())return;await new Promise(r=>setTimeout(r,100))}throw Error('office: '+ui.contentDocument.body.innerText.slice(0,200))};
  const btn=k=>ui.contentDocument.querySelector('[data-do="'+k+'"]');
  await wait(()=>btn('load/2'));btn('load/2').click();
  await wait(()=>btn('go/calendar'));btn('go/calendar').click();
  await wait(()=>ui.contentDocument.querySelector('[data-do="go/calendar"].chosen'));
  if(localStorage.getItem(key)!==legacy)throw Error('old season altered');
  await report('SAVE Original season calendar opened unchanged in Chrome');
 }catch(e){await report(e.stack||String(e))}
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
