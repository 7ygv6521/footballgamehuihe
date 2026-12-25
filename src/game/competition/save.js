import {contents,legacy,prepare,refresh,serial,replace,observe} from './career-storage.js';
import {validateLife,blocked} from './life-game.js';
import {copyFinished} from './import-career.js';
import {validateDirector,validateSeason} from './validate.js';
import {STORE_KEY,ensureCareer,CLUBS} from './season.js';
import {validateWorld,id} from './world.js';
export const slots=[1,2,3];
const prefix='football-v67-';
const key=n=>{if(!slots.includes(n))throw Error('存档位置无效');return prefix+n};
let selected=1;
export function active(){
 try{const n=+localStorage.getItem(prefix+'active');if(slots.includes(n))return n}catch{}
 return selected;
}
export function select(n){
 key(n);selected=n;
 try{localStorage.setItem(prefix+'active',n)}catch{}
}
const rescue=prefix+'previous', keys=[...slots.map(key),rescue];
export function prepareSaves(){return prepare(keys)}
export function watchSaves(update){
 const check=()=>serial(async()=>{
  const changes=await Promise.allSettled(keys.map(refresh));
  if(changes.some(c=>c.status==='rejected'))update(null);
  else if(changes.some(c=>c.value))update(true);
 });
 observe(check);
 window.addEventListener('pageshow',e=>{if(e.persisted)check()});
 window.addEventListener('focus',check);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()});
}
export const rawSave=n=>contents(key(n));
export function original(n){
 try{return legacy(n==='previous'?rescue:key(n))}catch{return null}
}
export function read(n=active()){
 const raw=rawSave(n);
 return raw?decode(raw):null;
}
export const fileLimit=64*1024*1024;
export function verify(s){
 if(!s||![1,6].includes(s.schema)||!Number.isInteger(s.club)||!CLUBS[s.club]||!Number.isInteger(s.season)||s.season<1||
  !Array.isArray(s.history)||!Array.isArray(s.weeks)||s.weeks.length!==22||!s.discipline||
  !Array.isArray(s.plan?.starters)||new Set(s.plan.starters).size!==11||s.plan.starters.some(n=>!Number.isInteger(n)||n<1||n>16)||
  !Number.isInteger(s.plan.formation)||s.plan.formation<0||s.plan.formation>9||
  !['attack','possession','counter','wing','defend'].includes(s.plan.order)||!['balanced','left','center','right'].includes(s.plan.lane))
  throw Error('存档格式不符，请选择生涯存档');
 const fixtures=new Set();let leagues=0;
 for(const w of s.weeks){
  if(!['cup','league'].includes(w.kind)||!Array.isArray(w.games)||!Number.isInteger(w.round))throw Error('赛历损坏');
  const clubs=new Set();
  if(w.kind==='league'){leagues++;if(w.games.length!==5)throw Error('联赛场次无效')}
  for(const f of w.games){
   if(!/^((league)|(cup))-\d+-\d+$/.test(f.id)||fixtures.has(f.id))throw Error('赛程重复');
   fixtures.add(f.id);
   for(const c of [f.home,f.away]){
    if(c===null&&w.kind==='cup')continue;
    if(!Number.isInteger(c)||!CLUBS[c]||clubs.has(c))throw Error('赛程冲突');
    clubs.add(c);
   }
   const r=f.result;
   if(r&&(![r.home,r.away].every(n=>Number.isInteger(n)&&n>=0)||w.kind==='cup'&&r.home===r.away&&![f.home,f.away].includes(r.penaltyWinner)))throw Error('比赛记录不完整');
  }
 }
 if(leagues!==18||s.schema===6&&!s.world)throw Error('存档数据不完整');
 validateLife(s);validateSeason(s);ensureCareer(s);validateWorld(s);validateDirector(s);
 if(!Array.isArray(s.inbox)||!s.stats||!Number.isFinite(s.day)||!Array.isArray(s.manager.awards)||
   ![s.manager.prestige].every(v=>Number.isInteger(v)&&v>=30&&v<=100))throw Error('教练数据不完整');
 return s;
}
export function decode(raw,allowCopy=false){
 if(typeof raw!=='string'||raw.length>fileLimit||(raw.length>fileLimit/3&&new Blob([raw]).size>fileLimit))throw Error('文件太大或不是文本存档');
 const data=JSON.parse(raw,(k,v)=>{
  if(['__proto__','constructor','prototype'].includes(k)||typeof v==='string'&&/[<>]/.test(v))throw Error('存档含无效字段');
  return v;
 });
 if(allowCopy&&data?.career62===1&&!data.career63)return verify(copyFinished(data));
 // Retire obsolete bookkeeping only. Shared relationships, real loans,
 // historical dialogue, and decisions already on screen stay intact.
 const L=data?.life,dir=L?.book?.stagecraft;
 if(L?.homeLife)delete L.homeLife.bonds;
 if(Array.isArray(dir?.log))dir.log=dir.log.filter(v=>v.type!=='favor');
 const e=L?.stage;
 if(e&&!e.follow&&['favor','network'].includes(e.family)&&e.plan){
  const name=L.people[e.a].name,other=L.people[e.b].name;
  e.title='确认活动安排';
  e.recall=e.contextText=e.reminder='';
  e.lines=[name+'原定参加“'+(e.plan.job?.[0]||'俱乐部活动')+'”，和个人安排撞了时间。助教来确认出席名单。'];
  e.paras=[...e.lines];
  e.options=[{code:'keep',text:'按原名单出席',result:'助教会通知活动方。'},
   {code:'request',text:'询问'+other+'是否愿意代班',result:'双方愿意并经主办方确认后才能更改。'}];
  e.choices=e.options.map(t=>t.text);
  delete e.plan.reminder;
 }else if(e&&!e.follow&&e.family==='private'&&(e.issue?.oldFavor||e.issue?.paid||e.issue?.newFavor||['return','third'].includes(e.issue?.variant))){
  // A legacy vignette with no outstanding choice can close without a ledger.
  if(!e.choices.length){
   e.title='队友近况';e.lines=[L.people[e.a].name+'和'+L.people[e.b].name+'聊起上回一起处理的私事。两人确认各自的安排后，回到了队里。'];
   e.paras=[...e.lines];e.issue={variant:'legacy',channel:'legacy'};e.recall=e.contextText='';
  }
 }
 return verify(data);
}
// One recovery copy shared across the three slots. Never replace it with a damaged file.
export function checkpoint(){
 try{const raw=contents(rescue);return raw?decode(raw):null}catch{return null}
}
async function persist(s,n,protect){
 const next={...s,savedAt:Date.now(),revision:(s.revision||0)+1};
 const raw=JSON.stringify(next);
 if(raw.length>fileLimit/3&&new Blob([raw]).size>fileLimit)throw Error('文件超过 64 MB，请先导出原存档。');
 let backup=null;
 if(protect&&rawSave(n)){
  try{decode(rawSave(n));backup=rescue}catch{}
 }
 await replace(key(n),raw,backup);
 return next;
}
function lock(n,fn){
 const save=()=>serial(async()=>{
  try{await refresh(key(n));return await fn()}
  catch(e){
   if(e instanceof DOMException||!globalThis.indexedDB)throw Error('存档写入失败。原进度和回退点已保留，请检查浏览器存储空间和权限后重试。');
   throw e;
  }
 });
 return globalThis.navigator?.locks?navigator.locks.request(key(n),save):save();
}
export function install(n,s,expected=null){
 return lock(n,async()=>{
  if(rawSave(n)!==expected)throw Error('存档刚刚发生变化，请刷新');
  const next={...verify(s),session:id()};delete next.matchToken;delete next.warmToken;
  const saved=await persist(next,n,true);select(n);return saved;
 });
}
export function change(edit,n=active(),expected=null,match=false){
 return lock(n,()=>{
  const before=read(n);
  if(expected&&(!before||expected.session!==before.session||expected.revision!==before.revision))throw Error('另一页面已修改此存档，请刷新后继续');
  const priorSeason=before?.season;
  const s=edit(before);
  if(!s)return null;
  if(!match)delete s.matchToken;
  verify(s);
  return persist(s,n,s.season!==priorSeason);
 });
}
export function beginFixture(n,s){
 return change(live=>{if(blocked(live))throw Error('请先处理眼前的决定');live.matchToken=id();return live},n,s,true);
}
