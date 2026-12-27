import {advanceLife,blocked} from './life-game.js';
import {choose} from './director.js';
import {scout,group,clamp} from './talent.js';
import {resolveStory} from './stories.js';
import {powerRank} from './honours.js';
import {matchDiagnosis} from './reports.js';
import {isKeeper,personId,freeShirtNumber} from './world.js';

export const STANCE_LABELS={safe:'稳健保底',push:'进取争先',title:'豪赌争冠'};
export const matchDay=w=>w.kind==='league'?(w.round-1)*7:([2,6,12,18][w.round]-1)*7+3;
export function dateLabel(s,day=s.day){
 const d=new Date(Date.UTC(2025+s.season,7,8+day));
 return d.toISOString().slice(0,10).replaceAll('-','.')+' 周'+'日一二三四五六'[d.getUTCDay()];
}
export const wages=(s,t)=>t.shirts.reduce((n,p)=>n+s.world.contracts[p].wageK,0);
export const firstOpen=s=>s.weeks.find(w=>w.games.some(f=>f.away!==null&&!f.result));
export const mine=(s,w)=>w?.games.find(f=>f.away!==null&&!f.result&&[f.home,f.away].includes(s.club));
export const waiting=s=>s.inbox.find(m=>m.choices&&!m.answer);
function message(s,id,title,body,choices=null){
 if(s.inbox.some(m=>m.id===id))return;
 s.inbox.unshift({day:s.day,id,title,body,choices,read:false});
}
function pay(t,day,reason,amount){
 t.balance+=amount;t.ledger.push({day,reason,amount});
}
function target(s,c,choice){
 const team=s.world.clubs[c],rank=powerRank(s,c);
 team.target=Math.max(1,Math.min(8,rank+1)-(choice==='push'?2:0));
 team.operations=choice;
}
export function goalOptions(s,c=s.club){
 const rank=powerRank(s,c);
 const safeTarget=clamp(rank+1,3,8);
 const pushTarget=safeTarget<=3?2:safeTarget-2;
 const titleTarget=rank<=5?1:Math.max(2,pushTarget-2);
 return {
  safe:{key:'safe',label:'稳健保底',target:safeTarget,boostRate:0,minBoost:0,bonus:2000,hitTrust:6,missTrust:-8},
  push:{key:'push',label:'进取争先',target:pushTarget,boostRate:0.15,minBoost:1200,bonus:4500,hitTrust:12,missTrust:-14},
  title:{key:'title',label:titleTarget===1?'剑指冠军':'黑马冲锋',target:titleTarget,boostRate:0.30,minBoost:2500,bonus:7500,hitTrust:18,missTrust:-22},
 };
}
export function promptSeasonGoal(s){
 if(s.inbox.some(m=>m.id==='season-goal'))return;
 const t=s.world.clubs[s.club],rank=powerRank(s,s.club),opts=goalOptions(s,s.club);
 const extra=o=>o.boostRate>0?Math.min(15000,t.budget+Math.max(o.minBoost,Math.round(t.budget*o.boostRate)))-t.budget:0;
 const choices=[
  ['safe','稳健保底：联赛前 '+opts.safe.target+' 名（基础预算 · 达标奖 200 万 · 失利风险低）'],
  ['push','进取争先：联赛前 '+opts.push.target+' 名（预算 +'+Math.round(extra(opts.push)/10)+' 万 · 达标奖 450 万 · 风险中）'],
  ['title',opts.title.label+'：联赛'+(opts.title.target===1?'夺冠':'前 '+opts.title.target+' 名')+'（预算 +'+Math.round(extra(opts.title)/10)+' 万 · 达标奖 750 万 · 高风险）'],
 ];
 s.inbox.unshift({
  day:s.day,id:'season-goal',story:'goal',read:false,choices,
  title:'董事会 · 确认第 '+s.season+' 季目标策略',
  body:'开季阵容实力排名第 '+rank+' 名，基础转会预算 '+(t.budget/10).toFixed(1)+' 万。请选择本赛季目标：档位越高，董事会立即追加的转会预算与季末达标奖金越高，但未达标时的信任扣分也更重。',
 });
}
function applySeasonGoal(s,item,key){
 const opts=goalOptions(s,s.club),opt=opts[key];
 if(!opt)return false;
 const t=s.world.clubs[s.club];
 const extra=opt.boostRate>0?Math.min(15000,t.budget+Math.max(opt.minBoost,Math.round(t.budget*opt.boostRate)))-t.budget:0;
 t.target=opt.target;
 t.operations=key;
 t.budget=clamp(t.budget+extra,0,15000);
 item.resolution='已与董事会敲定「'+opt.label+'」策略：目标联赛'+(opt.target===1?'夺冠':'前 '+opt.target+' 名')+(extra>0?'，本季转会预算立即追加 '+(extra/10).toFixed(1)+' 万（现共 '+(t.budget/10).toFixed(1)+' 万）':'')+'，达标奖金 '+(opt.bonus/10).toFixed(0)+' 万。';
 return true;
}
export function openYear(s,migrated=false){
 s.day=-7;s.inbox=[];s.prepared=null;s.cover=[];s.matchday=null;s.startBalance=[];
 for(const team of s.world.clubs){
  s.startBalance.push(team.balance);team.ledger=[];team.moves=0;team.sponsor=null;
 }
 if(!migrated)return;
 s.day=firstOpen(s)?matchDay(firstOpen(s)):122;
 message(s,'migration','旧生涯已接入','沿用已有赛果、战术、体能、停赛与履历。个人统计和收支从接入之日开始。');
 refreshGoals(s,true);
}
export function refreshGoals(s,migrated=false){
 for(const team of s.world.clubs){
  const rank=powerRank(s,team.id);
  target(s,team.id,rank>=3&&rank<=6&&team.balance>20000?'push':'safe');
  if(team.id===s.club)target(s,team.id,'safe');
 }
}
export function answer(s,id,key){
 const item=waiting(s);
 if(item?.id!==id||!item.choices.some(([value])=>value===key))return false;
 const ok=item.story==='draft'?choose(s,key):item.story==='goal'?applySeasonGoal(s,item,key):resolveStory(s,item,key);
 if(!ok)return false;
 if(item.story==='draft'){
  (s.draftMemory??=[]).push([key,...item.choices.map(v=>v[0]).filter(cid=>cid!==key)]);
  if(!s.draft.active)promptSeasonGoal(s);
 }
 item.answer=item.choices.find(c=>c[0]===key)[1];item.read=true;
 return true;
}
export function availableEnergyById(s,w,uid){
 const last=s.energy?.[uid];
 if(!last)return 100;
 return Math.min(100,last.value+7.5*Math.max(0,(w?matchDay(w):s.day)-last.day));
}
export function availableEnergy(s,w,club,numOrUid){
 const uid=personId(s,club,numOrUid);
 if(!uid)return 100;
 return availableEnergyById(s,w,uid);
}
export function banById(s,kind,uid){
 if(!uid)return 0;
 if(s.life?.people?.[uid]?.out&&s.weeks.some(w=>w.kind===kind&&w.games.some(g=>g.id===s.life.people[uid].out&&!g.result)))return 1;
 return s.discipline[kind+'/'+uid]?.ban||0;
}
export function ban(s,kind,club,numOrUid){
 const uid=personId(s,club,numOrUid);
 return banById(s,kind,uid);
}
export function buildMatchdayStarters(s,w,club,preferred){
 const t=s.world.clubs[club],people=s.world.people;
 const covers=(s.cover||[]).filter(x=>x.c===club).map(x=>x.uid);
 const available=[...t.shirts,...covers].filter(uid=>!banById(s,w.kind,uid));
 const picked=[];
 for(let slot=0;slot<11;slot++){
  const choices=available.filter(uid=>!picked.includes(uid));
  const wantGk=slot===0;
  const pick=choices.find(uid=>uid===preferred[slot]&&isKeeper(people[uid])===wantGk)
   ??choices.filter(uid=>isKeeper(people[uid])===wantGk&&!preferred.includes(uid)).sort((a,b)=>availableEnergyById(s,w,b)-availableEnergyById(s,w,a))[0]
   ??choices.find(uid=>isKeeper(people[uid])===wantGk)
   ??choices[0];
  if(pick!=null)picked.push(pick);
 }
 return picked;
}
export function syncMatchday(s,w){
 const key=w.kind+'-'+w.round;
 s.matchday={
  key,
  formation:s.plan.formation,
  order:s.plan.order,
  lane:s.plan.lane,
  starters:buildMatchdayStarters(s,w,s.club,s.plan.starters),
 };
 return s.matchday;
}
// Emergency cover borrows from the 50-player youth squad (5 per club: 1 GK + 4 outfielders)
// without mutating senior jersey numbers or habitual lineups.
function prepare(s,w){
 s.cover=[];
 const usedYouth=new Set();
 const people=s.world.people;
 for(const f of w.games){
  if(f.result||f.away===null)continue;
  for(const c of [f.home,f.away]){
   const t=s.world.clubs[c];
   const availGK=t.shirts.filter(uid=>isKeeper(people[uid])&&!banById(s,w.kind,uid));
   const availOut=t.shirts.filter(uid=>!isKeeper(people[uid])&&!banById(s,w.kind,uid));
   const borrow=(needKeeper)=>{
    const ownPool=(t.youth||[]).filter(uid=>!usedYouth.has(uid)&&isKeeper(people[uid])===needKeeper&&!banById(s,w.kind,uid));
    let uid=ownPool[0],fromClub=c;
    if(!uid){
     for(const other of s.world.clubs){
      const found=(other.youth||[]).find(id=>!usedYouth.has(id)&&isKeeper(people[id])===needKeeper&&!banById(s,w.kind,id));
      if(found){uid=found;fromClub=other.id;break}
     }
    }
    if(!uid){
     const p=scout(s,needKeeper?0:2,'youth');
     s.world.contracts[p.id]={club:null,youthClub:c,job:'player',wageK:0,until:s.season};
     uid=p.id;fromClub=c;
    }
    usedYouth.add(uid);
    const num=freeShirtNumber(s,c,needKeeper?81:82);
    s.cover.push({c,uid,num,fromClub});
    if(c===s.club){
     const p=people[uid];
     message(s,'cover-'+f.id+'-'+uid,'青年队应急征调',p.name+'（'+num+'号，青年队）临时顶替本场'+(needKeeper?'门将':'外场')+'缺口，赛后自动归回青年队。');
    }
   };
   if(!availGK.length)borrow(true);
   let outCount=availOut.length;
   while(outCount<10){borrow(false);outCount++}
  }
 }
 syncMatchday(s,w);
 s.prepared=w.kind+'-'+w.round;
}
// Stops at a decision or at kickoff. No wall-clock timers or background time progression.
export function advanceDate(s,rows){
 const w=firstOpen(s);
 if(!w||waiting(s)||s.draft.active||blocked(s))return false;
 if(!s.trialLife&&!advanceLife(s,w))return false;
 s.day=matchDay(w);
 if(s.prepared!==w.kind+'-'+w.round)prepare(s,w);
 return true;
}
export function afterGame(s,w,f,table,next){
 s.day=matchDay(w);
 const self=s.club,r=f.result;
 for(const c of [f.home,f.away]){
  const t=s.world.clubs[c],win=c===f.home?r.home>r.away:r.away>r.home;
  if(c===f.home)pay(t,s.day,'主场门票',970);
  if(w.kind==='league'){
   pay(t,s.day,'联赛分成',1360);
   pay(t,s.day,'球员周薪',-wages(s,t));
   if(t.sponsor==='wins'&&win)pay(t,s.day,'胜场赞助',350);
  }else if(win||r.penaltyWinner===c)pay(t,s.day,'杯赛奖金',300*(w.round+1));
 }
 if([f.home,f.away].includes(self)){
  const teams=s.world.clubs;
  const details=teams[f.home].name+' '+r.home+'–'+r.away+' '+teams[f.away].name+(r.penalties?'（点球 '+r.penalties.join('–')+'）':'');
  const bans=Object.keys(r.cards?.[self]||{}).filter(uid=>banById(s,w.kind,uid)).map(uid=>s.world.people[uid]?.name||uid);
  const diag=matchDiagnosis(s,f,self);
  const diagLine=diag.lines[0]?' 赛后诊断：'+diag.lines[0]:'';
  message(s,f.id,w.kind==='league'?'联赛第 '+w.round+' 轮':'杯赛战报',details+(bans.length?'。下场同项赛事停赛　'+bans.join('、'):'')+diagLine);
 }
 if(!w.games.every(g=>g.away===null||g.result))return;
 if(w.kind==='league'&&w.round===18){
  const rows=table(s);
  rows.forEach((row,i)=>{
   const t=s.world.clubs[row.club];
   pay(t,s.day,'联赛排名奖金',(10-i)*250);
   if(i<t.target)pay(t,s.day,'达成赛季目标',t.operations==='title'?7500:t.operations==='push'?4500:2000);
   if(t.debt>0&&t.balance>3000){
    const due=Math.min(t.balance-3000,t.debt);
    t.debt-=due;pay(t,s.day,'归还董事会垫款',-due);
   }
   if(t.balance>32000)pay(t,s.day,'董事会提取超额结余的 60%',-Math.floor((t.balance-32000)*.6));
  });
  const place=rows.findIndex(t=>t.club===self)+1;
  message(s,'summary','董事会赛季评估','联赛第 '+place+' 名，'+(place<=s.world.clubs[self].target?'已达成目标，奖金已入账。':'未完成本赛季目标。')+' 年度最佳教练来自'+s.world.clubs[s.best].name+'。');
 }
}

export function restoreCover(s,w){
 s.cover=[];
 s.matchday=null;
}
