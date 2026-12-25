import {advanceLife,blocked} from './life-game.js';
import {choose} from './director.js';
import {scout,group,sign,release} from './talent.js';
import {resolveStory} from './stories.js';
import {powerRank} from './honours.js';
import {member,exchange} from './world.js';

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
export function openYear(s,migrated=false){
 s.day=-7;s.inbox=[];s.prepared=null;s.startBalance=[];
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
 const team=s.world.clubs[s.club];
 if(migrated)return;
 message(s,'board','董事会赛季目标','联赛前 '+team.target+' 名。达标后俱乐部获得奖金，下季预算会参考本季结余。');
}
export function answer(s,id,key){
 const item=waiting(s),t=s.world.clubs[s.club];
 if(item?.id!==id||!item.choices.some(([value])=>value===key))return false;
 if(item.story==='draft'?!choose(s,key):!resolveStory(s,item,key))return false;
 if(item.story==='draft')(s.draftMemory??=[]).push([key,...item.choices.map(v=>v[0]).filter(id=>id!==key)]);
 item.answer=item.choices.find(c=>c[0]===key)[1];item.read=true;
 return true;
}
export function availableEnergy(s,w,club,num,day=s.day){
 const uid=s.world.clubs[club].shirts[num-1];
 const last=s.energy?.[uid]??s.energy?.[club+'/'+num];
 if(!last)return 100;
 return Math.min(100,last.value+7.5*Math.max(0,(w?matchDay(w):day)-last.day));
}
export function ban(s,kind,club,n){
 const uid=s.world.clubs[club].shirts[n-1];
 if(s.life?.people?.[uid]?.out&&s.weeks.some(w=>w.kind===kind&&w.games.some(g=>g.id===s.life.people[uid].out&&!g.result)))return 1;
 return (s.discipline[kind+'/'+uid]??s.discipline[[kind,club,n].join('/')])?.ban||0;
}
// At most one discretionary change per club per date. Eligibility repairs come first.
function prepare(s,w){
 for(const f of w.games){
  if(f.result||f.away===null)continue;
  for(const c of [f.home,f.away]){
   const t=s.world.clubs[c],banned=n=>ban(s,w.kind,c,n);
   const replace=(a,b)=>{
    exchange(s,c,a,c,b);t.moves++;
    if(c===s.club)message(s,'fill-'+f.id+'-'+a,'补足可用阵容',member(s,c,a).name+' 临时补入比赛名单，接替 '+a+' 号。可在球队页调整。');
   };
   function cover(n,g){
    const old=t.shirts[n-1],pool=s.world.free;
    const id=pool.find(id=>group(s.world.people[id])===g&&!s.discipline[w.kind+'/'+id]?.ban);
    const p=id?s.world.people[id]:scout(s,g);
    (s.cover??=[]).push({c,n,old,contract:s.world.contracts[p.id],id:p.id});
    sign(s,c,n,p,0,1);
    if(c===s.club)message(s,'cover-'+f.id+'-'+n,'停赛应急借调',p.name+' 仅替补本场缺口，赛后自动归还。');
   }
   if(banned(1)&&banned(16))cover(16,0);
   const out=Array.from({length:14},(_,i)=>i+2);
   const bench=[17,18].filter(n=>!banned(n));
   let count=0;
   for(const n of out.filter(banned)){
    if(!bench.length)break;
    if(c===s.club&&out.filter(k=>!banned(k)).length>=10)break;
    replace(n,bench.shift());count++;
   }
   while(out.filter(n=>!banned(n)).length<10)cover(out.find(banned),2);
   if(c===s.club||!bench.length||count)continue;
   const energy=n=>availableEnergy(s,w,c,n);
   const tired=out.filter(n=>!banned(n)&&energy(n)<(t.operations==='push'?45:55)).sort((a,b)=>energy(a)-energy(b))[0];
   if(!tired)continue;
   const score=n=>member(s,c,n).attributes.reduce((a,b)=>a+b,0)+energy(n)*.4;
   const fresh=bench.filter(n=>energy(n)>85).sort((a,b)=>score(b)-score(a))[0];
   if(fresh&&score(fresh)>score(tired))replace(tired,fresh);
  }
 }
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
  const bans=Object.keys(r.cards?.[self]||{}).filter(n=>ban(s,w.kind,self,n)).map(n=>member(s,self,n).name);
  message(s,f.id,w.kind==='league'?'联赛第 '+w.round+' 轮':'杯赛战报',details+(bans.length?'。下场同项赛事停赛　'+bans.join('、'):''));
 }
 if(!w.games.every(g=>g.away===null||g.result))return;
 if(w.kind==='league'&&w.round===18){
  const rows=table(s);
  rows.forEach((row,i)=>{
   const t=s.world.clubs[row.club];
   pay(t,s.day,'联赛排名奖金',(10-i)*250);
   if(i<t.target)pay(t,s.day,'达成赛季目标',t.operations==='push'?5000:2000);
   if(t.debt>0&&t.balance>3000){
    const due=Math.min(t.balance-3000,t.debt);
    t.debt-=due;pay(t,s.day,'归还董事会垫款',-due);
   }
   if(t.balance>32000)pay(t,s.day,'董事会提取超额结余的 60%',-Math.floor((t.balance-32000)*.6));
  });
  const place=rows.findIndex(t=>t.club===self)+1;
  message(s,'summary','董事会赛季评估','联赛第 '+place+' 名，'+(place<=s.world.clubs[self].target?'已达成目标，奖金已入账。':'未完成本赛季目标。')+' 年度最佳教练来自'+s.world.clubs[s.best].name+'。');
 }
 if(!next)message(s,'end','本赛季结束','成绩和收支已结算。进入新赛季后，仍将执教当前球队。');
}

export function restoreCover(s,w){
 for(const {c,n,old,id,contract} of s.cover||[]){
  const t=s.world.clubs[c];t.shirts[n-1]=old;
  const d=s.discipline[w.kind+'/'+old];if(d?.ban)d.ban--;
  s.world.contracts[id]=contract;s.world.free.push(id);
 }
 s.cover=[];
}
