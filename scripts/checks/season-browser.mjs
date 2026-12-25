import {createServer} from 'node:http';
import {spawn} from 'node:child_process';
import {readFileSync, mkdtempSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
async function capacity(){
 const tmp=mkdtempSync(join(tmpdir(),'season-save-'));
 const html=`<!doctype html><meta charset="utf-8"><script type=module>
 import {install,change,read,rawSave,checkpoint} from '/src/game/competition/save.js';
 const report=body=>fetch('/result',{method:'POST',body});
 async function trial(slots){
   localStorage.clear();
   let y=0,phase,slot;
   for(y=1;y<=80;y++){
     for(const suffix of ['-start','']){
       const r=await fetch('/snaps/'+y+suffix+'.json');
       if(!r.ok)return {slots,complete:y-1};
       const s=await r.json();
       for(slot=1;slot<=slots;slot++){
        phase=suffix?'new year':'finished';
        const was=rawSave(slot);
        try{
         if(!was)await install(slot,structuredClone(s));
         else await change(p=>({...s,session:p.session,revision:p.revision}),slot);
         if(read(slot).season!==y)throw Error('wrong season');
        }catch(err){
          return {slots,y,phase,slot,message:String(err),savedChars:was?.length,attemptedChars:JSON.stringify(s).length,priorPreserved:rawSave(slot)===was,previousReadable:!!read(slot),checkpoint:checkpoint()?.season};
        }
       }
     }
   }
   return {slots,complete:y-1};
 }
 try{const one=await trial(1),three=await trial(3);await report('SAVE '+JSON.stringify({one,three}))}catch(e){await report(e.stack)}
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
  if(url.pathname.startsWith('/src/'))console.log('missing module',url.pathname);
  res.writeHead(404);res.end()
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const child=spawn('google-chrome',['--headless','--disable-gpu','--disable-background-networking','--no-first-run','--user-data-dir='+tmp,'http://127.0.0.1:'+server.address().port+'/?career=1']);
 let err='';child.stderr.on('data',v=>err=(err+v).slice(-1200));child.on('error',e=>respond(e.message));child.on('exit',code=>respond('exit '+code+' '+err));
 const timer=setTimeout(()=>respond('timeout '+err),125000);
 const status=await done;clearTimeout(timer);server.closeAllConnections();server.close();
 if(child.exitCode===null&&child.pid){child.kill();await new Promise(r=>child.once('close',r))}
 rmSync(tmp,{recursive:true,force:true,maxRetries:3});
 if(!status.startsWith('SAVE '))throw Error(status);
 console.log('STORAGE',status);
}

await capacity();
