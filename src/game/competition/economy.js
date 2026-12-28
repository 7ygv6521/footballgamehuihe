import {age} from './world.js';
import {computeLifecycle} from './progression.js';
import {powerRank} from './honours.js';
const clamp=(x,lo,hi)=>Math.max(lo,Math.min(hi,x));
const retiring=(s,p)=>Boolean(p&&age(p,s.season)>=computeLifecycle(p).retireAt);

export const BASE_BROADCAST_PER_ROUND=780; // 78 万/轮 (18 轮 = 1,404 万转播基本盘)
export const MAX_CASH_VAULT=500000; // 50,000 万合理上限防止极端溢出
export const PRESTIGE_FULL_CAP_POINTS=50; // 5.0 威望点可撬动本季 100% 股东注资池

export const LEDGER_CATS=Object.freeze({
 broadcast:{label:'联赛转播分成',dir:'in'},
 gate:{label:'主场门票收入',dir:'in'},
 sponsor:{label:'年度商业赞助',dir:'in'},
 prize:{label:'赛事奖金与球星分红',dir:'in'},
 transfer_in:{label:'卖人转会费收入',dir:'in'},
 inject:{label:'股东专项注资',dir:'in'},
 other_in:{label:'其他收入',dir:'in'},
 wage_player:{label:'一线队球员周薪',dir:'out'},
 wage_staff:{label:'教练组与职员周薪',dir:'out'},
 transfer_out:{label:'买人转会费支出',dir:'out'},
 buyout:{label:'解约赔偿金',dir:'out'},
 staff_ops:{label:'职员聘任与进修',dir:'out'},
 focus:{label:'重点培养专项费',dir:'out'},
 other_out:{label:'其他支出',dir:'out'},
});

export const INIT_HEAT=[82,76,70,66,64,60,56,54,72,52];

export function openingClubCash(heat){
 const h=clamp(Number(heat)||60,25,100);
 return clamp(Math.round(-1200+h*155),5200,13000);
}

export function calcBoardInjectCap(heat,boardFactor=100){
 const h=clamp(Number(heat)||60,25,100);
 const f=clamp(Number(boardFactor)||100,80,125);
 return Math.round((1500+h*32)*f/100/10)*10;
}

export function sponsorQuote(key,heat=60){
 const h=clamp(Number(heat)||60,25,100);
 if(key==='steady'){
  const upfront=Math.round((140+h*1.5))*10;
  return {
   key:'steady',label:'稳健固收赞助',upfront,winBonus:0,youthBonus:0,cupBonus:0,goalBonus:0,
   desc:'开季一次性到账 '+(upfront/10).toFixed(0)+' 万保底经费，赛季中无浮动奖金',
  };
 }
 if(key==='style'){
  const upfront=Math.round((60+h*0.8))*10;
  return {
   key:'style',label:'球风青春赞助',upfront,winBonus:140,youthBonus:60,cupBonus:0,goalBonus:0,
   desc:'开季保底 '+(upfront/10).toFixed(0)+' 万；赢球或进 ≥2 球 +14 万，有 ≤23 岁登场再 +6 万，实时入账金库',
  };
 }
 const upfront=Math.round((35+h*0.4))*10;
 return {
  key:'glory',label:'争冠对赌赞助',upfront,winBonus:0,youthBonus:0,cupBonus:450,goalBonus:2400,
  desc:'开季保底 '+(upfront/10).toFixed(0)+' 万；杯赛每赢一轮 +45 万，联赛前三或杯赛夺冠季末再分红 +240 万且下季球市 +8',
 };
}

export function staffWeeklyWage(m){
 const lvl=clamp(Number(m?.level)||2,1,10);
 return 12+lvl*6; // 1.8 万/轮 (lvl1) ~ 7.2 万/轮 (lvl10)
}

export function playerWeeklyWages(s,clubId=s.club){
 const t=s.world.clubs[clubId];
 if(!t)return 0;
 return t.shirts.reduce((sum,uid)=>sum+(s.world.contracts[uid]?.wageK||0),0);
}

export function staffWeeklyWages(s,clubId=s.club){
 const t=s.world.clubs[clubId];
 if(!t)return 0;
 return (t.staff||[]).reduce((sum,m)=>sum+staffWeeklyWage(s.world.people[m.id]||m),0);
}

export function clubWeeklyPayroll(s,clubId=s.club){
 return playerWeeklyWages(s,clubId)+staffWeeklyWages(s,clubId);
}

export function remainingLeagueRounds(s){
 if(!Array.isArray(s?.weeks))return 18;
 let rem=0;
 for(const w of s.weeks){
  if(w.kind==='league'&&w.games.some(f=>f.away!==null&&!f.result))rem++;
 }
 return rem;
}

export function remainingHomeLeagueGames(s,clubId=s.club){
 if(!Array.isArray(s?.weeks))return 9;
 let rem=0;
 for(const w of s.weeks){
  if(w.kind!=='league')continue;
  for(const f of w.games){
   if(f.home===clubId&&f.away!==null&&!f.result)rem++;
  }
 }
 return rem;
}

export function baseHomeGate(heat=60){
 const h=clamp(Number(heat)||60,25,100);
 return Math.round(180+h*10.2);
}

export function calcHomeGate(s,homeClub,awayClub,stakes=null){
 const ht=s.world.clubs[homeClub],at=s.world.clubs[awayClub];
 let mult=1.0;
 if(at&&((at.fanHeat||60)>=75||powerRank(s,awayClub)<=3))mult*=1.18;
 if(stakes?.kind==='cup_final')mult*=1.30;
 else if(stakes?.kind==='cup_semi'||stakes?.kind==='title_clinch'||stakes?.kind==='top_clash')mult*=1.20;
 else if(stakes?.kind)mult*=1.12;
 return Math.round(baseHomeGate(ht?.fanHeat??60)*mult);
}

export function calcPayrollReserve(s,clubId=s.club,extraWeeklyWage=0){
 const t=s.world.clubs[clubId];
 if(!t)return 0;
 const rem=remainingLeagueRounds(s);
 if(rem<=0)return 0;
 const wkPay=Math.max(0,clubWeeklyPayroll(s,clubId)+extraWeeklyWage);
 const remPayroll=rem*wkPay;
 const remHome=remainingHomeLeagueGames(s,clubId);
 const conservativeIncome=rem*BASE_BROADCAST_PER_ROUND+Math.round(remHome*baseHomeGate(t.fanHeat??60)*0.85);
 const shortfall=Math.max(0,remPayroll-conservativeIncome);
 const awayBuffer=Math.max(0,wkPay-BASE_BROADCAST_PER_ROUND)*Math.min(rem,2);
 return Math.max(shortfall,awayBuffer);
}

export function ensureClubVault(s,clubId){
 const t=s.world.clubs[clubId];
 if(!t)return null;
 if(!Number.isInteger(t.fanHeat))t.fanHeat=INIT_HEAT[t.id]??60;
 if(!Number.isInteger(t.boardFactor))t.boardFactor=100;
 if(!Number.isInteger(t.cash)){
  t.cash=Number.isInteger(t.balance)&&t.balance>=0&&t.balance<=MAX_CASH_VAULT
   ?Math.min(t.balance,openingClubCash(t.fanHeat)*2)
   :openingClubCash(t.fanHeat);
 }
 t.cash=clamp(Math.round(t.cash),0,MAX_CASH_VAULT);
 t.balance=t.cash;
 if(!Number.isInteger(t.boardInjectCap))t.boardInjectCap=calcBoardInjectCap(t.fanHeat,t.boardFactor);
 if(!Number.isInteger(t.boardInjectUsed))t.boardInjectUsed=0;
 t.boardInjectUsed=clamp(t.boardInjectUsed,0,t.boardInjectCap);
 if(!Array.isArray(t.ledger))t.ledger=[];
 if(!Array.isArray(t.listed))t.listed=[];
 t.wageBill=clubWeeklyPayroll(s,clubId)*18;
 return t;
}

export function clubCash(s,clubId=s.club){
 const t=ensureClubVault(s,clubId);
 return t?t.cash:0;
}

export function spendableCash(s,clubId=s.club){
 const t=ensureClubVault(s,clubId);
 if(!t)return 0;
 return Math.max(0,t.cash-calcPayrollReserve(s,clubId));
}

export function canAffordWithWage(s,clubId,cashCost,weeklyWageDelta=0){
 const t=ensureClubVault(s,clubId);
 if(!t||cashCost<0)return false;
 const cashAfter=t.cash-cashCost;
 if(cashAfter<0)return false;
 const reserveAfter=calcPayrollReserve(s,clubId,weeklyWageDelta);
 return cashAfter>=reserveAfter;
}

export function syncClubEconomyFields(s,clubId){
 const t=ensureClubVault(s,clubId);
 if(!t)return;
 t.cash=clamp(Math.round(t.cash),0,MAX_CASH_VAULT);
 t.balance=t.cash;
 t.wageBill=clubWeeklyPayroll(s,clubId)*18;
 t.pool=t.cash+t.wageBill;
 t.budget=t.cash;
}

export function creditClubCash(s,clubId,cat,reason,amount){
 const t=ensureClubVault(s,clubId);
 const val=Math.round(amount);
 if(!t||val<=0)return 0;
 t.cash=clamp(t.cash+val,0,MAX_CASH_VAULT);
 t.balance=t.cash;
 t.ledger.push({day:s.day??0,cat:LEDGER_CATS[cat]?cat:'other_in',reason,amount:val});
 syncClubEconomyFields(s,clubId);
 return val;
}

export function spendClubCash(s,clubId,cat,reason,amount,{allowEmergency=false}={}){
 const t=ensureClubVault(s,clubId);
 const val=Math.round(amount);
 if(!t||val<=0)return {ok:true,paid:0,covered:0};
 if(t.cash<val){
  if(!allowEmergency)return {ok:false,paid:0,covered:0};
  const covered=val-t.cash;
  t.cash=0;
  t.balance=0;
  t.ledger.push({day:s.day??0,cat:LEDGER_CATS[cat]?cat:'other_out',reason,amount:-val});
  t.ledger.push({day:s.day??0,cat:'inject',reason:'董事会应急垫薪（不欠债，冻结本季剩余注资额度）',amount:covered});
  t.boardInjectUsed=t.boardInjectCap;
  syncClubEconomyFields(s,clubId);
  return {ok:true,paid:val-covered,covered};
 }
 t.cash-=val;
 t.balance=t.cash;
 t.ledger.push({day:s.day??0,cat:LEDGER_CATS[cat]?cat:'other_out',reason,amount:-val});
 syncClubEconomyFields(s,clubId);
 return {ok:true,paid:val,covered:0};
}

export function transferClubCash(s,fromClubId,toClubId,reasonFrom,reasonTo,amount){
 const val=Math.round(amount);
 if(val<=0)return true;
 const fromT=ensureClubVault(s,fromClubId),toT=ensureClubVault(s,toClubId);
 if(!fromT||!toT||fromT.cash<val)return false;
 fromT.cash-=val;
 fromT.balance=fromT.cash;
 fromT.ledger.push({day:s.day??0,cat:'transfer_out',reason:reasonFrom,amount:-val});
 toT.cash=clamp(toT.cash+val,0,MAX_CASH_VAULT);
 toT.balance=toT.cash;
 toT.ledger.push({day:s.day??0,cat:'transfer_in',reason:reasonTo,amount:val});
 syncClubEconomyFields(s,fromClubId);
 syncClubEconomyFields(s,toClubId);
 return true;
}

export function contractRemainingRounds(s,uid,{nextSeason=false}={}){
 const a=s.world.contracts[uid],p=s.world.people[uid];
 if(!a||a.club==null||!p)return 0;
 if(nextSeason){
  if(a.leaveAtEnd||retiring({season:s.season+1},p)||a.until<=s.season)return 0;
  return Math.max(0,a.until-s.season)*18;
 }
 const futureSeasons=Math.max(0,(a.until??s.season)-s.season);
 return remainingLeagueRounds(s)+futureSeasons*18;
}

export function buyoutCost(s,uid,{nextSeason=false}={}){
 const a=s.world.contracts[uid];
 if(!a||a.club==null)return 0;
 const rounds=contractRemainingRounds(s,uid,{nextSeason});
 return Math.max(0,rounds*(a.wageK||0));
}

export function injectRemainingCap(s,clubId=s.club){
 const t=ensureClubVault(s,clubId);
 return t?Math.max(0,(t.boardInjectCap||0)-(t.boardInjectUsed||0)):0;
}

export function pointsNeededForFullInject(s,clubId=s.club){
 const t=ensureClubVault(s,clubId);
 const rem=injectRemainingCap(s,clubId);
 if(!t||!t.boardInjectCap||rem<=0)return 0;
 return Math.min(s.points||0,Math.ceil(rem*PRESTIGE_FULL_CAP_POINTS/t.boardInjectCap));
}

export function previewBoardInject(s,points=0){
 const t=ensureClubVault(s,s.club);
 const remCap=injectRemainingCap(s,s.club);
 const maxPts=pointsNeededForFullInject(s,s.club);
 const pts=clamp(Math.round(points||0),0,Math.min(s.points||0,maxPts||s.points||0));
 const amount=remCap<=0||pts<=0?0:Math.min(remCap,Math.round((t.boardInjectCap*pts/PRESTIGE_FULL_CAP_POINTS)/10)*10);
 return {
  points:pts,
  maxPoints:maxPts,
  amount,
  remCap,
  cap:t.boardInjectCap,
  used:t.boardInjectUsed,
  reason:s.draft?.active?'请先完成选秀':remCap<=0?'本季股东年度注资额度已用完':pts<=0?'请选择要投入的威望点':'',
 };
}

export function summarizeLedger(t){
 const inc={},exp={};
 let totalIn=0,totalOut=0;
 for(const row of (t?.ledger||[])){
  const amt=Number(row?.amount)||0;
  if(!amt)continue;
  let cat=row.cat;
  if(!cat||!LEDGER_CATS[cat]){
   const r=String(row.reason||'');
   if(amt>0){
    cat=r.includes('转播')||r.includes('分成')?'broadcast':r.includes('门票')?'gate':r.includes('赞助')?'sponsor':r.includes('奖金')||r.includes('分红')||r.includes('目标')?'prize':r.includes('转出')||r.includes('出售')?'transfer_in':r.includes('注资')||r.includes('垫薪')?'inject':'other_in';
   }else{
    cat=r.includes('职员周薪')?'wage_staff':r.includes('周薪')?'wage_player':r.includes('解约')||r.includes('赔偿')?'buyout':r.includes('重点培养')?'focus':r.includes('聘任')||r.includes('升级')||r.includes('留任')?'staff_ops':r.includes('转会')||r.includes('引进')||r.includes('买')?'transfer_out':'other_out';
   }
  }
  if(amt>0){inc[cat]=(inc[cat]||0)+amt;totalIn+=amt}
  else{exp[cat]=(exp[cat]||0)+(-amt);totalOut+=(-amt)}
 }
 return {inc,exp,totalIn,totalOut,net:totalIn-totalOut};
}
