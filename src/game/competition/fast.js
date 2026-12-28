// Only the main thread can commit results. Warm caches exclude the human fixture.
// Key by the actual AI squads, fixture, calendar, suspensions and kickoff energy.
import {availableEnergyById,banById,matchDay} from './calendar.js';
import {shirtOf} from './world.js';
export function solve(worker,season,week,fixture){
 return new Promise((resolve,reject)=>{
  const finish=(fn,msg)=>{clearTimeout(timeout);worker.onerror=worker.onmessage=null;fn(msg)};
  const timeout=setTimeout(()=>finish(reject,Error('单场计算超时，已完成的场次会保留。')),180000);
  worker.onerror=e=>finish(reject,Error(e.message||'单场计算中断'));
  worker.onmessage=e=>e.data.error?finish(reject,Error(e.data.error)):finish(resolve,e.data.result);
  try{worker.postMessage({season,week,fixture})}catch(e){finish(reject,e)}
 });
}
const storageKey=globalThis.location?.pathname?.includes('/preview/')?'football-v63-warm-preview':'football-v63-warm';
const eligible=(s,f)=>!f.result&&f.away!==null&&f.home!==s.club&&f.away!==s.club;
function stamp(s,w,f){
 return JSON.stringify([s.session,s.season,f.id,...[f.home,f.away].map(c=>{
  const t=s.world.clubs[c];
  const ids=[...t.shirts,...(s.cover||[]).filter(x=>x.c===c).map(x=>x.uid)];
  const duties=c===s.club?s.plan?.duties:t.duties;
  return [c,s.world.people[t.boss].profile,duties||null,s.weeks.some(k=>matchDay(k)>matchDay(w)&&matchDay(k)-matchDay(w)<=4&&k.games.some(g=>g.away!==null&&[g.home,g.away].includes(c))),
   ids.map(id=>{const p=s.world.people[id];return [id,shirtOf(s,c,id),p.aceSkill||null,p.attributes,p.preferences,p.tendency,banById(s,w.kind,id),availableEnergyById(s,w,id)]})];
 })]);
}
function readCache(){
 try{return JSON.parse(sessionStorage.getItem(storageKey))}catch{return null}
}
export function cached(s,f,w){
 if(!s.world.parallel||!eligible(s,f))return;
 const c=readCache(),entry=c?.entries?.[f.id];
 if(!entry||c.token&&c.token!==s.warmToken||entry.key!==stamp(s,w,f))return;
 return entry.result;
}
let work;
export function cancelWarm(){
 if(!work)return;
 work.stopped=true;
 for(const worker of work.workers){
  worker.onmessage?.({data:{error:'取消预演'}});worker.terminate();
 }
 work=null;
}
export function warm(s,w,token=null){
 if(!s?.world.parallel||!w||s.prepared!==w.kind+'-'+w.round||!s.session){cancelWarm();return}
 const jobs=w.games.filter(f=>eligible(s,f));
 const keys=jobs.map(f=>stamp(s,w,f)),version=JSON.stringify([token,keys]);
 if(work?.version===version){
  const el=document.querySelector('[data-warm]');
  if(el&&work.message)el.textContent=work.message;
  return;
 }
 cancelWarm();
 if(!jobs.length)return;
 const old=readCache();
 const cache={token,season:s.season,session:s.session,entries:{}};
 const save=()=>{try{sessionStorage.setItem(storageKey,JSON.stringify(cache))}catch{}};
 const state=work={version,pending:new Map(),workers:[],stopped:false};
 const update=()=>{
  const el=document.querySelector('[data-warm]');
  state.message='其他场次已演算 '+Object.keys(cache.entries).length+' / '+jobs.length+' · 确认后才保存';
  if(el)el.textContent=state.message;
 };
 const open=[];
 jobs.forEach((f,i)=>{
  const entry=old?.entries?.[f.id];
  if(entry?.key===keys[i]&&(!old.token||old.token===token||old.token===s.warmToken))cache.entries[f.id]=entry;
  else open.push(i);
 });
 save();update();
 const thin={...s,life:undefined,history:[],inbox:[],stats:{},news:[]};
 async function lane(){
  let worker;
  try{
   while(!state.stopped&&open.length){
    const i=open.shift(),f=jobs[i];
    worker??=new Worker(globalThis.careerEngineURL||'./career-worker.js');
    if(!state.workers.includes(worker))state.workers.push(worker);
    const pending=solve(worker,thin,w,f).catch(()=>null);
    state.pending.set(f.id,pending);
    const result=await pending;
    state.pending.delete(f.id);
    if(state.stopped||!result)return;
    cache.entries[f.id]={home:f.home,away:f.away,key:keys[i],result};save();update();
   }
  }finally{worker?.terminate()}
 }
 state.open=open;
 const lanes=1;
 for(let i=0;i<lanes;i++)lane().catch(()=>{});
}
export const warmBusy=()=>Boolean(work?.pending?.size);
export function takeWarm(s,w,games){
 // The foreground owns the queue from now on. Join in-flight jobs, never start two copies.
 if(work)work.open.length=0;
 return games.map(f=>cached(s,f,w)||(eligible(s,f)&&work?.pending.get(f.id))||null);
}
if(typeof window!=='undefined')window.addEventListener('pagehide',cancelWarm);
