import {advanceLife,blocked,ensureLife} from './life-game.js';
import {choose} from './director.js';
import {scout,group,clamp,rating} from './talent.js';
import {resolveStory} from './stories.js';
import {powerRank} from './honours.js';
import {matchDiagnosis} from './reports.js';
import {isKeeper,personId,freeShirtNumber,age,strength} from './world.js';
import {settleJianghuReputation,publishRoundBuzz} from './jianghu.js';
import {detectMatchStakes} from './stakes.js';
import {
 BASE_BROADCAST_PER_ROUND,sponsorQuote,calcHomeGate,staffWeeklyWages,
 creditClubCash,spendClubCash,ensureClubVault,syncClubEconomyFields,
 spendableCash,calcPayrollReserve,
} from './economy.js';
import {openTransferWindow} from './market-ai.js';

export {sponsorQuote};
export const SPONSORS={
 steady:sponsorQuote('steady',60),
 style:sponsorQuote('style',60),
 glory:sponsorQuote('glory',60),
};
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
function target(s,c,choice){
 const team=s.world.clubs[c],rank=powerRank(s,c);
 team.target=Math.max(2,Math.min(8,rank+1)-(choice==='push'?1:0));
 team.operations=choice;
}
function recalcWageBudgets(s){
 for(const team of s.world.clubs){
  ensureClubVault(s,team.id);
  if(team.id!==s.club&&!team.sponsor){
   const rank=powerRank(s,team.id);
   const key=rank<=3?'glory':rank<=6?'style':'steady';
   const sp=sponsorQuote(key,team.fanHeat);
   team.sponsor=key;
   team.sponsorEarned=(team.sponsorEarned||0)+sp.upfront;
   creditClubCash(s,team.id,'sponsor',sp.label+'（首期保底）',sp.upfront);
  }
  syncClubEconomyFields(s,team.id);
 }
}
export function promptSeasonSponsor(s){
 recalcWageBudgets(s);
 ensureLife(s);
 if(s.inbox.some(m=>m.id==='season-sponsor'))return;
 const t=ensureClubVault(s,s.club);
 const qSteady=sponsorQuote('steady',t.fanHeat);
 const qStyle=sponsorQuote('style',t.fanHeat);
 const qGlory=sponsorQuote('glory',t.fanHeat);
 const choices=[
  ['steady','稳健固收赞助：首期一次到账 '+(qSteady.upfront/10).toFixed(0)+' 万（求稳首选）'],
  ['style','球风青春赞助：保底 '+(qStyle.upfront/10).toFixed(0)+' 万，赢球/进≥2球 +14 万、派≤23岁 +6 万'],
  ['glory','争冠对赌赞助：保底 '+(qGlory.upfront/10).toFixed(0)+' 万，杯赛每胜 +45 万，前三或杯冠分红 +240 万且球市 +8'],
 ];
 const resv=calcPayrollReserve(s,s.club);
 const spnd=spendableCash(s,s.club);
 s.inbox.unshift({
  day:s.day,id:'season-sponsor',story:'sponsor',read:false,choices,
  title:'年度赞助商 · 确认第 '+s.season+' 季商业合约',
  body:'当前俱乐部金库余额 '+(t.cash/10).toFixed(1)+' 万（跨季真实结转，绝不欠债），18 人球员+职员全季薪资约 '+(t.wageBill/10).toFixed(1)+' 万，扣除发薪安全预留 '+(resv/10).toFixed(1)+' 万后，当前可自由支配 '+(spnd/10).toFixed(1)+' 万（另有年度股东注资池 '+((t.boardInjectCap||0)/10).toFixed(0)+' 万可用威望申请）。请选择本季赞助商（常规目标：联赛前 '+t.target+' 名）：',
 });
}
function applySeasonSponsor(s,item,key){
 const t=ensureClubVault(s,s.club);
 const sp=sponsorQuote(key,t.fanHeat);
 if(!sp)return false;
 t.sponsor=key;
 t.sponsorEarned=(t.sponsorEarned||0)+sp.upfront;
 creditClubCash(s,s.club,'sponsor',sp.label+'（首期保底）',sp.upfront);
 item.resolution='已签约「'+sp.label+'」：首期保底 '+(sp.upfront/10).toFixed(0)+' 万已实打实入账金库（现余额 '+(t.cash/10).toFixed(1)+' 万 · 可自由支配 '+(spendableCash(s)/10).toFixed(1)+' 万）。'+sp.desc+'。';
 return true;
}
export function openYear(s,migrated=false){
 s.day=-7;s.inbox=[];s.prepared=null;s.cover=[];s.matchday=null;s.startBalance=[];s.offers=[];s.preContracts=[];
 for(const team of s.world.clubs){
  s.startBalance.push(team.cash??team.balance??0);team.ledger=[];team.moves=0;team.sponsor=null;team.sponsorEarned=0;delete team._gloryPaid;
 }
 if(!migrated)return;
 s.day=firstOpen(s)?matchDay(firstOpen(s)):122;
 message(s,'migration','旧生涯已接入','沿用已有赛果、战术、体能、停赛与履历。个人统计和真实金库流水从接入之日开始。');
 refreshGoals(s,true);
}
export function refreshGoals(s,migrated=false){
 for(const team of s.world.clubs){
  const rank=powerRank(s,team.id);
  target(s,team.id,rank>=3&&rank<=6&&team.fanHeat>=68?'push':'safe');
  if(team.id===s.club)target(s,team.id,'safe');
 }
}
export function answer(s,id,key){
 const item=waiting(s);
 if(item?.id!==id||!item.choices.some(([value])=>value===key))return false;
 const ok=item.story==='draft'?choose(s,key):item.story==='sponsor'?applySeasonSponsor(s,item,key):resolveStory(s,item,key);
 if(!ok)return false;
 if(item.story==='draft'){
  (s.draftMemory??=[]).push([key,...item.choices.map(v=>v[0]).filter(cid=>cid!==key)]);
  if(!s.draft.active)promptSeasonSponsor(s);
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
 // Close expired window offers cleanly once advancing onto matchday
 if(Array.isArray(s.offers)&&s.offers.length)s.offers=[];
 if(s.prepared!==w.kind+'-'+w.round)prepare(s,w);
 return true;
}
export function afterGame(s,w,f,table,next){
 s.day=matchDay(w);
 const self=s.club,r=f.result;
 const stakes=detectMatchStakes(s,w,f,{excludeFixtureId:f.id});
 for(const c of [f.home,f.away]){
  const t=ensureClubVault(s,c),win=c===f.home?r.home>r.away:r.away>r.home;
  const myGoals=c===f.home?r.home:r.away;
  const sp=t.sponsor?sponsorQuote(t.sponsor,t.fanHeat):null;
  if(c===f.home){
   const gate=calcHomeGate(s,f.home,f.away,stakes);
   creditClubCash(s,c,'gate','主场门票 · 对'+s.world.clubs[f.away].name,gate);
  }
  if(w.kind==='league'){
   creditClubCash(s,c,'broadcast','联赛转播分成 · 第 '+w.round+' 轮',BASE_BROADCAST_PER_ROUND);
   spendClubCash(s,c,'wage_player','一线队球员周薪 · 第 '+w.round+' 轮',wages(s,t),{allowEmergency:true});
   spendClubCash(s,c,'wage_staff','教练组与职员周薪 · 第 '+w.round+' 轮',staffWeeklyWages(s,c),{allowEmergency:true});
  }
  if(t.sponsor==='style'&&sp){
   let bonus=0;
   if(win||myGoals>=2)bonus+=sp.winBonus;
   if((f.lineups?.[c]||[]).some(([uid])=>s.world.people[uid]&&age(s.world.people[uid],s.season)<=23))bonus+=sp.youthBonus;
   if(bonus>0){
    t.sponsorEarned=(t.sponsorEarned||0)+bonus;
    creditClubCash(s,c,'sponsor','球风青春赞助激励',bonus);
   }
  }
  if(w.kind==='cup'&&(win||r.penaltyWinner===c)){
   const cupBase=[300,600,1100,2000][w.round]||300;
   creditClubCash(s,c,'prize','杯赛晋级奖金',cupBase);
   if(sp?.cupBonus){
    t.sponsorEarned=(t.sponsorEarned||0)+sp.cupBonus;
    creditClubCash(s,c,'sponsor','争冠对赌杯赛晋级奖',sp.cupBonus);
   }
   if(w.round===3&&t.sponsor==='glory'&&!t._gloryPaid&&sp?.goalBonus){
    t._gloryPaid=true;
    t.sponsorEarned=(t.sponsorEarned||0)+sp.goalBonus;
    creditClubCash(s,c,'sponsor','争冠对赌达标分红（杯赛夺冠）',sp.goalBonus);
   }
  }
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
 const rows=table(s);
 publishRoundBuzz(s,w,rows);
 if(w.kind==='league'&&w.round===9){
  settleJianghuReputation(s,'mid');
  openTransferWindow(s,'winter');
  s.strength=s.world.clubs.map(t=>strength(s,t.id));
 }
 if(w.kind==='league'&&w.round===18){
  rows.forEach((row,i)=>{
   const t=ensureClubVault(s,row.club);
   creditClubCash(s,row.club,'prize','联赛第 '+(i+1)+' 名排名分成',3800-i*350);
   if(i<3&&t.sponsor==='glory'&&!t._gloryPaid){
    const sp=sponsorQuote('glory',t.fanHeat);
    t._gloryPaid=true;
    t.sponsorEarned=(t.sponsorEarned||0)+sp.goalBonus;
    creditClubCash(s,row.club,'sponsor','争冠对赌达标分红（联赛前三）',sp.goalBonus);
   }
   const stars=t.shirts.filter(id=>s.world.people[id]&&rating(s.world.people[id])>=82).length;
   if(stars>0){
    creditClubCash(s,row.club,'prize','球星商业周边分红（'+stars+' 人）',stars*350);
   }
  });
  settleJianghuReputation(s,'end');
  const place=rows.findIndex(t=>t.club===self)+1;
  message(s,'summary','董事会赛季评估','联赛第 '+place+' 名，'+(place<=s.world.clubs[self].target?'已达成常规目标，下季股东注资额度将更宽裕。':'未完成本季常规目标，下季股东注资额度将适度收紧（不会下课）。')+' 俱乐部金库余额将 100% 结转至下季。年度最佳教练来自'+s.world.clubs[s.best].name+'。');
 }
}

export function restoreCover(s,w){
 s.cover=[];
 s.matchday=null;
}

