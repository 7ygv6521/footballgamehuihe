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
 sponsorQuote,staffWeeklyWages,
 creditClubCash,spendClubCash,ensureClubVault,syncClubEconomyFields,
 spendableCash,calcPayrollReserve,creditOpeningPoolAdvance,
 clubOpCash,clubSalesCash,
} from './economy.js';
import {openTransferWindow} from './market-ai.js';
import {promptWageAsk,resolveWageAsk,promptRelegationPacts,resolveRelegationPact} from './deals.js';
import {myDivOf,divPoolCfg,divLabel} from './pyramid.js';
import {isInjured,fitnessStats,tickAndSettleWeekInjuries} from './injuries.js';

export {sponsorQuote};
export const SPONSORS={
 steady:sponsorQuote('steady',60),
 style:sponsorQuote('style',60),
 glory:sponsorQuote('glory',60),
};
export const matchDay=w=>w.kind==='league'?(w.round-1)*7:(((w.afterRound??[2,6,12,18][w.round]??18)-1)*7+3);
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
   const sp=sponsorQuote(key,team.fanHeat,team);
   team.sponsor=key;
   // Zero thin-air cash: sponsor only sets opening advance % from club's OWN fixed pool + next mid-pool weight!
   creditOpeningPoolAdvance(s,team.id,sp.advancePct);
   team.sponsorEarned=sp.advancePct;
  }
  syncClubEconomyFields(s,team.id);
 }
}
export function promptSeasonSponsor(s){
 recalcWageBudgets(s);
 ensureLife(s);
 if(s.inbox.some(m=>m.id==='season-sponsor'))return;
 const t=ensureClubVault(s,s.club);
 const div=myDivOf(s),cfg=divPoolCfg(div);
 const qSteady=sponsorQuote('steady',t.fanHeat,t);
 const qStyle=sponsorQuote('style',t.fanHeat,t);
 const qGlory=sponsorQuote('glory',t.fanHeat,t);
 const choices=[
  ['steady','稳健商业伙伴：首期拨付本季大盘 52%（'+(qSteady.upfront/10).toFixed(0)+' 万），稳定锁 +10 中间盘权重'],
  ['style','球风青春赞助：首期拨付 46%（'+(qStyle.upfront/10).toFixed(0)+' 万），进攻/新秀达标累积商业分（最高 +30 权重并提前解锁中间盘）'],
  ['glory','争冠对赌赞助：首期仅拨 40%（'+(qGlory.upfront/10).toFixed(0)+' 万），进前三或夺杯下季中间盘权重 +42 且球市 +6'],
 ];
 const totalPool=(t.basePool||0)+(t.midPool||0);
 const midPct=Math.round((t.midPool||0)*1000/cfg.mid)/10;
 const spnd=spendableCash(s,s.club);
 s.inbox.unshift({
  day:s.day,id:'season-sponsor',story:'sponsor',read:false,choices,
  title:'年度赞助风格 · 确认第 '+s.season+' 季'+divLabel(div)+'大盘策略',
  body:'本季征战'+divLabel(div)+'（全级大盘 '+(cfg.total/100000).toFixed(2)+' 亿），本队固定大盘合计 '+(totalPool/10).toFixed(0)+' 万（基本盘 '+(t.basePool/10).toFixed(0)+' 万 + 中间盘 '+(t.midPool/10).toFixed(0)+' 万，占 '+midPct+'%），另有跨季卖人留存 '+(clubSalesCash(s)/10).toFixed(1)+' 万（上限 2,500 万）。全队三档季薪合计 '+(t.wageBill/10).toFixed(0)+' 万，当前可自由支配 '+(spnd/10).toFixed(1)+' 万（常规目标：'+divLabel(div)+'前 '+t.target+' 名）。赞助不再凭空印钱，而是决定本季首期到账比例与下季中间盘份额权重：',
 });
 // If player's club was relegated from the division above, trigger loyal pay-cut & ambitious listing pacts right away!
 if(Array.isArray(s.relegatedThisSeason)&&s.relegatedThisSeason.includes(s.club)){
  promptRelegationPacts(s);
 }
}
function applySeasonSponsor(s,item,key){
 const t=ensureClubVault(s,s.club);
 const sp=sponsorQuote(key,t.fanHeat,t);
 if(!sp)return false;
 t.sponsor=key;
 const added=creditOpeningPoolAdvance(s,s.club,sp.advancePct);
 t.sponsorEarned=(t.sponsorEarned||0)+added;
 item.resolution='已选定「'+sp.label+'」：本季大盘首期已拨付至 '+sp.advancePct+'%'+(added>0?'（追加到账 '+(added/10).toFixed(1)+' 万）':'')+'，当前可自由支配 '+(spendableCash(s)/10).toFixed(1)+' 万（日常余额 '+(clubOpCash(s)/10).toFixed(1)+' 万 + 卖人留存 '+(clubSalesCash(s)/10).toFixed(1)+' 万）。'+sp.desc+'。';
 return true;
}
export function openYear(s,migrated=false){
 s.day=-7;s.inbox=[];s.prepared=null;s.cover=[];s.matchday=null;s.startBalance=[];s.offers=[];s.preContracts=[];
 for(const team of s.world.clubs){
  s.startBalance.push(team.cash??team.balance??0);team.ledger=[];team.moves=0;team.sponsor=null;team.sponsorEarned=0;team.stylePoints=0;team.seasonHonorsCount=0;delete team._gloryPaid;
 }
 if(!migrated)return;
 s.day=firstOpen(s)?matchDay(firstOpen(s)):122;
 message(s,'migration','旧生涯已接入','沿用已有赛果、战术、体能、停赛与履历。个人统计与三级固定大盘/三档工资账本从接入之日开始。');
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
 const ok=item.story==='draft'
  ?choose(s,key)
  :item.story==='sponsor'
   ?applySeasonSponsor(s,item,key)
   :item.story==='wage_ask'
    ?resolveWageAsk(s,item,key)
    :item.story==='relegation_pact'
     ?resolveRelegationPact(s,item,key)
     :resolveStory(s,item,key);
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
 const cid=s.world?.contracts?.[uid]?.club;
 const rate=cid!=null?fitnessStats(s.world.clubs[cid]).recoveryPerDay:7.5;
 return Math.min(100,last.value+rate*Math.max(0,(w?matchDay(w):s.day)-last.day));
}
export function availableEnergy(s,w,club,numOrUid){
 const uid=personId(s,club,numOrUid);
 if(!uid)return 100;
 return availableEnergyById(s,w,uid);
}
export function banById(s,kind,uid){
 if(!uid)return 0;
 if(isInjured(s,uid))return s.injuries[uid].rounds;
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
  duties:s.plan.duties?{...s.plan.duties}:null,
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
     s.world.contracts[p.id]={club:null,youthClub:c,job:'player',wageK:0,tier:3,until:s.season,signedSeason:s.season};
     uid=p.id;fromClub=c;
    }
    usedYouth.add(uid);
    const num=freeShirtNumber(s,c,needKeeper?81:82);
    s.cover.push({c,uid,num,fromClub});
    if(c===s.club){
     const p=people[uid];
     message(s,'cover-'+f.id+'-'+uid,'青年队应急征调',p.name+'（'+num+'号，青年队 · 0 工资）临时顶替本场'+(needKeeper?'门将':'外场')+'缺口，赛后自动归回青年队。');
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
export function settleClubMatchEconomy(s,w,f){
 const r=f.result;
 if(!r)return;
 for(const c of [f.home,f.away]){
  const t=ensureClubVault(s,c),win=c===f.home?r.home>r.away:r.away>r.home;
  const myGoals=c===f.home?r.home:r.away;
  if(w.kind==='league'){
   // Disburse club's FIXED Base Pool & FIXED Mid Pool smoothly across 18 rounds (exact sum === basePool + midPool!)
   const remBase=Math.max(0,(t.basePool||0)-(t.basePaid||0));
   const baseSlice=w.round===18?remBase:Math.min(remBase,Math.round((t.basePool||0)*0.64/18));
   if(baseSlice>0){
    t.basePaid=(t.basePaid||0)+baseSlice;
    creditClubCash(s,c,'base_pool','基本盘按轮到账 · 第 '+w.round+' 轮',baseSlice);
   }
   if(c===f.home){
    const remMid=Math.max(0,(t.midPool||0)-(t.midPaid||0));
    const midSlice=Math.min(remMid,Math.round((t.midPool||0)*0.64/9));
    if(midSlice>0){
     t.midPaid=(t.midPaid||0)+midSlice;
     creditClubCash(s,c,'mid_pool','中间盘主场到账 · 对'+s.world.clubs[f.away].name,midSlice);
    }
   }
   // Mandatory 3-tier weekly wages (deducted from opCash FIRST, never thin-air!)
   spendClubCash(s,c,'wage_player','一线队三档周薪 · 第 '+w.round+' 轮',wages(s,t),{allowEmergency:true,preferOp:true});
   spendClubCash(s,c,'wage_staff','教练与职员三档周薪 · 第 '+w.round+' 轮',staffWeeklyWages(s,c),{allowEmergency:true,preferOp:true});
  }
  // Style sponsor earns mid-pool weight points & accelerates club's OWN mid-pool release (0 thin-air money!)
  if(t.sponsor==='style'){
   let pts=0;
   if(win||myGoals>=2)pts++;
   if((f.lineups?.[c]||[]).some(([uid])=>s.world.people[uid]&&age(s.world.people[uid],s.season)<=23))pts++;
   if(pts>0){
    t.stylePoints=Math.min(12,(t.stylePoints||0)+pts);
    const remMid=Math.max(0,(t.midPool||0)-(t.midPaid||0));
    const accel=Math.min(remMid,pts*75);
    if(accel>0){
     t.midPaid=(t.midPaid||0)+accel;
     t.sponsorEarned=(t.sponsorEarned||0)+accel;
     creditClubCash(s,c,'sponsor','球风青春达标 · 提前释放中间盘',accel);
    }
   }
  }
 }
}
export function afterGame(s,w,f,table,next){
 s.day=matchDay(w);
 const self=s.club,r=f.result;
 detectMatchStakes(s,w,f,{excludeFixtureId:f.id});
 settleClubMatchEconomy(s,w,f);
 if([f.home,f.away].includes(self)){
  const teams=s.world.clubs;
  const details=teams[f.home].name+' '+r.home+'–'+r.away+' '+teams[f.away].name+(r.penalties?'（点球 '+r.penalties.join('–')+'）':'');
  const bans=Object.keys(r.cards?.[self]||{}).filter(uid=>banById(s,w.kind,uid)).map(uid=>s.world.people[uid]?.name||uid);
  const diag=matchDiagnosis(s,f,self);
  const diagLine=diag.lines[0]?' 赛后诊断：'+diag.lines[0]:'';
  message(s,f.id,w.kind==='league'?'联赛第 '+w.round+' 轮':'杯赛战报',details+(bans.length?'。下场同项赛事停赛　'+bans.join('、'):'')+diagLine);
 }
 if(!w.games.every(g=>g.away===null||g.result))return;
 tickAndSettleWeekInjuries(s,w);
 const rows=table(s);
 publishRoundBuzz(s,w,rows);
 if(w.kind==='league'&&w.round===9){
  settleJianghuReputation(s,'mid');
  openTransferWindow(s,'winter');
  promptWageAsk(s,'winter',rows);
  s.strength=s.world.clubs.map(t=>strength(s,t.id));
 }
 if(w.kind==='league'&&w.round===18){
  // Exact end-of-season reconciliation so every club across ALL 3 divisions receives 100.00% of its fixed Base + Mid Pool!
  for(const t of s.world.clubs){
   ensureClubVault(s,t.id);
   const remBase=Math.max(0,(t.basePool||0)-(t.basePaid||0));
   if(remBase>0){
    t.basePaid=(t.basePaid||0)+remBase;
    creditClubCash(s,t.id,'base_pool','基本盘季末尾款结清',remBase);
   }
   const remMid=Math.max(0,(t.midPool||0)-(t.midPaid||0));
   if(remMid>0){
    t.midPaid=(t.midPaid||0)+remMid;
    creditClubCash(s,t.id,'mid_pool','中间盘季末尾款结清',remMid);
   }
   syncClubEconomyFields(s,t.id);
  }
  settleJianghuReputation(s,'end');
  promptWageAsk(s,'end',rows);
  const myDiv=myDivOf(s);
  const place=rows.findIndex(t=>t.club===self)+1;
  const moveNote=myDiv>0&&place<=2
   ?' 本队斩获'+divLabel(myDiv)+'第 '+place+' 名，直接升入'+divLabel(myDiv-1)+'！'
   :myDiv<2&&place>=9
    ?' 本队位列'+divLabel(myDiv)+'第 '+place+' 名，下季将降入'+divLabel(myDiv+1)+'（董事会不会解雇你，可继续带队重整杀回）。'
    :'';
  message(s,'summary','董事会赛季评估',divLabel(myDiv)+'第 '+place+' 名，'+(place<=s.world.clubs[self].target?'已达成常规目标，下季股东加拨池与中间盘权重提升。':'未完成本季常规目标，下季股东加拨池适度收紧（不会下课）。')+moveNote+' 本季日常未用余额将于财年末上缴股东清零，卖人转会留存（封顶 2,500 万）可跨季结转。年度最佳教练来自'+s.world.clubs[s.best].name+'。');
 }
}

export function restoreCover(s,w){
 s.cover=[];
 s.matchday=null;
}

