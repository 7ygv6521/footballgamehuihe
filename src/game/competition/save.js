import {validateLife,blocked} from './life-game.js';
import {copyFinished} from './import-career.js';
import {validateDirector,validateSeason} from './validate.js';
import {STORE_KEY,ensureCareer,CLUBS} from './season.js';
import {validateWorld,id,isKeeper} from './world.js';
export const slots=[1,2,3];
export const storagePrefix=globalThis.location?.pathname?.includes('/preview/')?'football-v67-preview-':'football-v67-';
const prefix=storagePrefix;
const key=n=>{if(!slots.includes(n))throw Error('存档位置无效');return prefix+n};
export const active=()=>slots.includes(+localStorage.getItem(prefix+'active'))?+localStorage.getItem(prefix+'active'):1;
export const select=n=>{key(n);localStorage.setItem(prefix+'active',n)};

export function read(n=active()){
 const raw=localStorage.getItem(key(n));
 return raw?decode(raw):null;
}
function validLineup(s,plan,allowCover=false){
 if(!plan||!Array.isArray(plan.starters)||new Set(plan.starters).size!==11)return false;
 if(!Number.isInteger(plan.formation)||plan.formation<0||plan.formation>9)return false;
 if(!['attack','possession','counter','wing','defend'].includes(plan.order)||!['balanced','left','center','right'].includes(plan.lane))return false;
 const t=s.world?.clubs?.[s.club];
 if(!t)return false;
 const allowed=new Set([...t.shirts,...(allowCover?(s.cover||[]).filter(x=>x.c===s.club).map(x=>x.uid):[])]);
 return plan.starters.every((uid,i)=>typeof uid==='string'&&allowed.has(uid)&&isKeeper(s.world.people[uid])===(i===0));
}
export function verify(s){
 if(s?.schema===6&&s?.career63&&(!s.world?.clubs?.[0]?.numbers||typeof s.plan?.starters?.[0]==='number'))
  throw Error('检测到早期 V6.7 存档（球衣号码分离前版本），暂无法直接导入；请使用 V6.8 及以上存档，或新建生涯');
 if(!s||![1,6].includes(s.schema)||!Number.isInteger(s.club)||!CLUBS[s.club]||!Number.isInteger(s.season)||s.season<1||
  !Array.isArray(s.history)||!Array.isArray(s.weeks)||![22,24].includes(s.weeks.length)||!s.discipline||
  !validLineup(s,s.plan,false)||(s.matchday&&!validLineup(s,s.matchday,true)))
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
   ![s.manager.prestige].every(v=>Number.isInteger(v)&&v>=30&&v<=99999)||
   (s.manager.trust!=null&&!(Number.isInteger(s.manager.trust)&&s.manager.trust>=0&&s.manager.trust<=100)))throw Error('教练数据不完整');
 return s;
}
export function decode(raw,allowCopy=false){
 if(typeof raw!=='string'||raw.length>4500000)throw Error('文件太大或不是文本存档');
 const data=JSON.parse(raw,(k,v)=>{
  if(['__proto__','constructor','prototype'].includes(k)||typeof v==='string'&&/[<>]/.test(v))throw Error('存档含无效字段');
  return v;
 });
 if(allowCopy&&data?.career62===1&&!data.career63)return verify(copyFinished(data));
 return verify(data);
}
// One recovery copy shared across the three slots. Never replace it with a damaged file.
const rescue=prefix+'previous';
export function checkpoint(){
 const raw=localStorage.getItem(rescue);
 if(!raw)return null;
 try{return decode(raw)}catch{return null}
}
function protect(raw){
 if(!raw)return;
 try{decode(raw)}catch{return}
 try{localStorage.setItem(rescue,raw)}
 catch{throw Error('无法保留回退点，已取消覆盖。请先导出存档，释放空间后重试。')}
}
function persist(s,n){
 s.savedAt=Date.now();s.revision=(s.revision||0)+1;
 try{localStorage.setItem(key(n),JSON.stringify(s))}
 catch{throw Error('无法保存，请检查浏览器存储空间。原存档未被替换。')}
 return s;
}
const lock=(n,fn)=>globalThis.navigator?.locks?navigator.locks.request(key(n),fn):Promise.resolve().then(fn);
export function install(n,s,expected=null){
 return lock(n,()=>{
  const old=localStorage.getItem(key(n));
  if(old!==expected)throw Error('存档刚刚发生变化，请刷新');
  verify(s);s.session=id();delete s.matchToken;delete s.warmToken;
  protect(old);
  persist(s,n);select(n);return s;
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
  if(s.season!==priorSeason)protect(rawSave(n));
  return persist(s,n);
 });
}
export function beginFixture(n,s){
 return change(live=>{if(blocked(live))throw Error('请先处理眼前的决定');live.matchToken=id();return live},n,s,true);
}
export const rawSave=n=>localStorage.getItem(key(n));
