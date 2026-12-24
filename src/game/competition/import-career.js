// Explicit, one-way COPY of a finished 6.2 season. The original file is never touched.
import {createSeason,currentWeek} from './season.js';
import {seeded,validateWorld} from './world.js';
import {validateSeason} from './validate.js';
import {initPlayer,link,note,clamp,memory} from './talent.js';
import {setup} from './people.js';
export function copyFinished(s){
 if(!s||s.career62!==1||s.career63||s.schema!==6||s.world?.clubs?.length!==10||
   !Number.isInteger(s.season)||s.season<1||!Array.isArray(s.weeks)||s.weeks.length!==22||
   !Number.isInteger(s.club)||!s.world.clubs[s.club]||!Number.isInteger(s.world.sequence)||s.world.sequence<0)
  throw Error('请选择 V6.3 存档，或 V6.2 已完赛存档');
 validateSeason(s);
 if(currentWeek(s))throw Error('V6.2 只支持完赛后导入，请先在旧版完成杯赛决赛。');
 const source=s.world;
 const w=s.world={id:source.id,mode:source.mode,seed:source.seed,managerId:source.managerId,parallel:!!source.parallel,
  sequence:source.sequence,changes:source.changes||[],clubs:[],people:{},contracts:{},alumni:source.alumni||{},bonds:{},free:[]};
 s.career63=true;s.requests=[];
 const registered=new Set();
 for(const old of source.clubs){
  if(old.shirts?.length!==23)throw Error('旧注册名单不完整');
  for(const id of old.shirts){
   if(registered.has(id)||source.contracts[id]?.club!==old.id)throw Error('旧注册冲突');
   registered.add(id);
  }
  const {id,name,boss,balance,target,operations}=old;
  w.people[boss]=source.people[boss];
  w.clubs.push({id,name,boss,balance,target,operations,staff:[],ledger:[],shirts:old.shirts.slice(0,18)});
 }
 for(const [id,p] of Object.entries(source.people)){
  if(p.job==='coach'||p.job==='retired'){w.people[id]=p;if(source.contracts[id])w.contracts[id]=source.contracts[id];continue}
  if(p.job!=='player')continue;
  const old=source.contracts[id],c=old.club;
  const registered=c!=null&&w.clubs[c].shirts.includes(id);
  w.people[id]=p;
  w.contracts[id]={job:'player',club:registered?c:null,wageK:old.wageK,until:old.until??s.season,since:s.season};
  if(!registered)w.free.push(id);
  const trust=p.trust;
  if(p.drive==='求胜')p.aim=4;
  else if(p.drive==='务实')p.aim=0;
  for(const field of ['contacts','drive','trust','xp','room','academy','loyalty','work','influence','mentor','academySeason'])delete p[field];
  initPlayer(s,p,c,0);
  if(registered){
   memory(s,id,'从上一个版本继续效力于'+w.clubs[c].name);
   for(const h of [...s.history].reverse()){
    if(!h.stats?.some(([uid,k])=>uid===id&&k===c))break;
    w.contracts[id].since=h.season;
   }
   if(Number.isFinite(trust)&&trust!==50)link(s,w.clubs[c].boss,id,clamp(Math.round(trust),0,100)-50,'旧档关系接续');
  }
  if(s.stats[id]?.games)p.debut=s.season;
  if(s.stats[id]?.goals)p.firstGoal=s.season;
 }
 for(const t of w.clubs){
  setup(s,t);
  const crew=source.clubs[t.id].crew;
  for(const [i,m] of t.staff.entries())if(crew?.[i]){m.name=crew[i].name;m.level=clamp(crew[i].level*2,1,10)}
 }
 const c=s.manager;
 s.manager={prestige:c.prestige,awards:c.awards,journal:c.journal};
 for(const a of s.manager.awards)if(!a.choice){s.manager.prestige=Math.min(100,s.manager.prestige+a.amount);a.choice='prestige'}
 validateWorld(s);
 s.inbox=s.inbox.filter(m=>m.answer);
 const next=createSeason(s.club,seeded(w.seed+s.season*7381),s);
 note(next,'migrated','从 V6.2 接手','保留旧赛季成绩、教练、阵容前 18 人和战术，再结算合同、退役与选秀。19 至 23 号转为自由球员。旧信任转入唯一的关系值。');
 return next;
}
