// Only other clubs' fixtures can be warmed. Results are never written by a worker.
// The match token binds a tab-local, disposable cache to the completed human game.
export function solve(worker,season,week,fixture){
 return new Promise((resolve,reject)=>{
  const timeout=setTimeout(()=>reject(Error('单场计算超时，请重试本轮。已完成的场次会保留。')),180000);
  const finish=(fn,msg)=>{clearTimeout(timeout);worker.onerror=worker.onmessage=null;fn(msg)};
  worker.onerror=e=>finish(reject,Error(e.message||'单场计算中断'));
  worker.onmessage=e=>e.data.error?finish(reject,Error(e.data.error)):finish(resolve,e.data.result);
  worker.postMessage({season,week,fixture});
 });
}
const storageKey='football-v62-warm';
export function warm(s,w,token){
 if(!s.world.parallel||!token)return;
 const jobs=w.games.filter(f=>!f.result&&f.away!==null&&f.home!==s.club&&f.away!==s.club);
 if(!jobs.length)return;
 const worker=new Worker(globalThis.careerEngineURL||'./career-worker.js');
 let closed=false;
 const stop=()=>{closed=true;worker.terminate()};
 window.addEventListener('pagehide',stop,{once:true});
 const cache={token,season:s.season,session:s.session,entries:{}};
 (async()=>{
  for(const f of jobs){
   if(closed)break;
   const result=await solve(worker,s,w,f);
   if(closed)break;
   cache.entries[f.id]={home:f.home,away:f.away,result};
   sessionStorage.setItem(storageKey,JSON.stringify(cache));
  }
 })().catch(()=>{}).finally(stop);
}
export function cached(s,f){
 try{
  if(!s.warmToken||[f.home,f.away].includes(s.club))return;
  const c=JSON.parse(sessionStorage.getItem(storageKey));
  if(!c||c.token!==s.warmToken||c.session!==s.session||c.season!==s.season)return;
  const entry=c.entries[f.id];
  if(entry&&entry.home===f.home&&entry.away===f.away)return entry.result;
 }catch{}
}
