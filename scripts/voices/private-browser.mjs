import {createServer} from 'node:http';
import {spawn} from 'node:child_process';
import {readFileSync, mkdtempSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
export async function browserProbe(samples){
 const tmp=mkdtempSync(join(tmpdir(),'career-test-'));
 const html=`<!doctype html><meta charset="UTF-8"><div id="app"></div><div id="notice"></div><input id="upload" type="file">
 <script type="module">
 localStorage.setItem('football-v63-warm','off');const input=await (await fetch('/test')).json(),key='football-v67-1';
 const result=msg=>fetch('/result',{method:'POST',body:msg});
 const check=(v,msg)=>{if(!v)throw Error(msg+' '+document.querySelector('#notice').textContent)};
 const get=()=>JSON.parse(localStorage.getItem(key));
 async function click(cmd){
  const b=document.querySelector('button[data-do="'+cmd+'"]');
  check(b&&!b.disabled,'missing '+cmd);
  b.click();
  for(let i=0;i<120&&document.querySelector('#app').hasAttribute('aria-busy');i++)await new Promise(r=>setTimeout(r,20));
  check(!document.querySelector('#notice').textContent.includes('未完成'),'click failed '+cmd);
 }
 try{
  for(const [index,name] of ['vignette','personal','club','report'].entries()){
   if(index!==Number(new URLSearchParams(location.search).get('i')||0))continue;
   await fetch('/step/'+name);
   const s=input[name==='report'?'report':index===0?'quiet':'choice'];
   const e=s.life.stage||s.life.history.at(-1);
   localStorage.setItem(key,JSON.stringify(s));
   await import('/src/game/competition/career.js?trial='+index);
   if(name==='report'){
    check(document.querySelector('.life-bar button[data-do="ackPrivate/'+e.id+'"]')?.closest('.life-bar')?.textContent.includes(e.answer)&&document.body.textContent.includes(e.follow),'missing report or original decision');
    await click('ackPrivate/'+e.id);
    check(!get().life.homeLife.reports.includes(e.id),'receipt lost');
    await click('go/journal');
    check(document.body.textContent.includes(e.follow),'journal lost');
   }else{
    const j=+(name==='club');
    check(document.querySelector('#life-scene[open]')?.textContent.includes(e.title),'missing scene');
    await click('chapter/'+e.id+'/'+j);
    const live=get().life;
    check(!live.stage&&live.history.at(-1).id===e.id,'save missing');
    if(index){
      check(live.homeLife.pending.at(-1)?.policy===name,'wrong policy');
      check(document.querySelector('#life-scene[open]')?.textContent.includes(e.choices[j]),'receipt text missing');
      await click('lifeOk');
      check(!get().life.note,'note stuck');
    }
   }
   // A fresh page clears all event listeners before another save is opened.
   if(index<3){location.href='/?career=1&i='+(index+1);break}
   await result('ok');
  }
 }catch(e){await result(String(e)+' '+e.stack)}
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
  if(url.pathname==='/test'){res.end(JSON.stringify(samples));return}
  if(url.pathname==='/'){res.setHeader('content-type','text/html');res.end(html);return}
  if(/^\/src\/[a-z0-9_./-]+\.(js|json)$/i.test(url.pathname)&&!url.pathname.includes('..')){
   try{res.setHeader('content-type',url.pathname.endsWith('.json')?'application/json':'application/javascript');res.end(readFileSync('.'+url.pathname));return}catch{}
  }
  if(url.pathname.startsWith('/src/'))console.log('missing module',url.pathname);
  res.writeHead(404);res.end()
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const child=spawn('google-chrome',['--headless','--disable-gpu','--disable-background-networking','--no-first-run','--user-data-dir='+tmp,'http://127.0.0.1:'+server.address().port+'/?career=1']);
 let err='';child.stderr.on('data',v=>err=(err+v).slice(-1200));child.on('error',e=>respond(e.message));child.on('exit',code=>respond('exit '+code+' '+err));
 const timer=setTimeout(()=>respond('timeout '+err),60000);
 const status=await done;clearTimeout(timer);server.closeAllConnections();server.close();
 if(child.exitCode===null&&child.pid){child.kill();await new Promise(r=>child.once('close',r))}
 rmSync(tmp,{recursive:true,force:true,maxRetries:3});
 if(status!=='ok')throw Error(status);
 console.log("BROWSER",status);
}
