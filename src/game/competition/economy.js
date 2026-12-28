import {age} from './world.js';
import {computeLifecycle} from './progression.js';
import {powerRank} from './honours.js';
import {DIV_POOLS,divOfClub,clubsInDiv,divPoolCfg,allocateDivisionBasePools} from './pyramid.js';
const clamp=(x,lo,hi)=>Math.max(lo,Math.min(hi,x));
const retiring=(s,p)=>Boolean(p&&age(p,s.season)>=computeLifecycle(p).retireAt);

// Pure rating helper (mirrors talent.js, keeps economy.js 100% acyclic)
const R_KEYS=[[11,11,11,11,11,4,3,8],[7,8,0,7,10,3,2,4],[3,4,0,5,7,3,2,1],[6,1,5,4,0,6,10,2]];
const pGroup=p=>/门将/.test(p?.primaryPos||'')?0:/卫/.test(p?.primaryPos||'')?1:/锋/.test(p?.primaryPos||'')?3:2;
export const calcRating=p=>p?.attributes?Math.round(R_KEYS[pGroup(p)].reduce((a,i)=>a+(p.attributes[i]||0),0)*10/8):60;

// =========================================================================
// V8.1 3-Tier Fixed Commercial Pools + Non-Carryover OpCash + Capped Sales Carryover
// + Widened 3-Tier Fixed Wages (Zero Inflation Forever across all 30 clubs!)
// =========================================================================
export const LEAGUE_BASE_POOL=DIV_POOLS[0].base;   // 16,000 万 (超联基本盘)
export const LEAGUE_MID_POOL=DIV_POOLS[0].mid;     // 12,000 万 (超联中间盘)
export const LEAGUE_TOTAL_POOL=DIV_POOLS[0].total; // 28,000 万 (超联 2.80 亿)
export const MIN_MID_SHARE=DIV_POOLS[0].minShare;  // 4%
export const MAX_MID_SHARE=DIV_POOLS[0].maxShare;  // 18%
export const MAX_SALES_CARRY=25000;     // 卖人转会留存全联盟统一跨季封顶 2,500 万
export const MAX_CASH_VAULT=200000;     // 极端安全上限 20,000 万
export const PRESTIGE_FULL_CAP_POINTS=50; // 5.0 威望点撬动本季 100% 股东加拨池
export const BASE_BROADCAST_PER_ROUND=780; // 保留导出名兼容旧检查

// Widened 3-Tier Fixed Weekly Wages (18 league rounds/season; Youth = 0)
export const PLAYER_TIER_WAGES=Object.freeze({1:150,2:70,3:20}); // 15 / 7 / 2 万/轮 (270 / 126 / 36 万/季)
export const STAFF_TIER_WAGES=Object.freeze({1:50,2:25,3:10});   // 5 / 2.5 / 1 万/轮 (90 / 45 / 18 万/季)
export const TIER_NAMES=Object.freeze({1:'一档·顶薪',2:'二档·主力',3:'三档·轮换'});
export const STAFF_TIER_NAMES=Object.freeze({1:'一档·名宿',2:'二档·资深',3:'三档·新锐'});

export const LEDGER_CATS=Object.freeze({
 base_pool:{label:'俱乐部基本盘（死忠保底）',dir:'in'},
 mid_pool:{label:'联赛中间盘（商业抢夺）',dir:'in'},
 broadcast:{label:'俱乐部基本盘（按轮到账）',dir:'in'},
 gate:{label:'联赛中间盘（主场到账）',dir:'in'},
 sponsor:{label:'赞助风格加权分红',dir:'in'},
 prize:{label:'荣誉与战绩商业分成',dir:'in'},
 transfer_in:{label:'卖人转会费（进留存专户）',dir:'in'},
 inject:{label:'股东本季威望加拨',dir:'in'},
 other_in:{label:'其他收入',dir:'in'},
 wage_player:{label:'一线队三档周薪',dir:'out'},
 wage_staff:{label:'教练与职员三档周薪',dir:'out'},
 transfer_out:{label:'买人转会费支出',dir:'out'},
 buyout:{label:'全额解约赔偿金',dir:'out'},
 staff_ops:{label:'职员聘任与进修',dir:'out'},
 focus:{label:'重点培养专项费',dir:'out'},
 other_out:{label:'其他支出',dir:'out'},
});

export const INIT_HEAT=[
 82,76,70,66,64,60,56,54,72,52,
 62,60,56,54,55,54,52,50,48,47,
 50,48,46,45,44,45,42,43,41,40,
];

// =========================================================================
// 1. Widened 3-Tier Fixed Wage Classification (Rating + Player Ambition)
// =========================================================================
export function playerTierScore(p){
 if(!p)return 60;
 const aim=Number.isInteger(p.aim)?p.aim:2;
 // aim: 0=看重收入(+4), 1=偏向收入(+2), 2=兼顾(0), 3=偏向争冠(-2), 4=渴望争冠(-4)
 return calcRating(p)+(2-aim)*2;
}
export function playerTargetTier(p){
 const eff=playerTierScore(p);
 if(eff>=78)return 1;
 if(eff>=69)return 2;
 return 3;
}
export function playerTierWage(tier){
 return PLAYER_TIER_WAGES[tier]??PLAYER_TIER_WAGES[3];
}
export function contractTier(wageK){
 const w=Number(wageK)||0;
 if(w>=110)return 1;
 if(w>=45)return 2;
 return 3;
}
export function tierLabel(tier){
 return TIER_NAMES[tier]||TIER_NAMES[3];
}
export function staffTier(m){
 const lvl=clamp(Number(m?.level)||2,1,10);
 if(lvl>=7)return 1;
 if(lvl>=4)return 2;
 return 3;
}
export function staffTierLabel(m){
 return STAFF_TIER_NAMES[staffTier(m)];
}
export function staffWeeklyWage(m){
 return STAFF_TIER_WAGES[staffTier(m)];
}

// =========================================================================
// 2. Fixed Per-Division Commercial Pools (Div 0: 2.80亿 / Div 1: 1.50亿 / Div 2: 0.92亿)
// =========================================================================
export function clubBasePoolFixed(t,divOverride=null){
 const div=divOverride!=null?divOverride:(Number.isInteger(t?.div)?t.div:Math.min(2,Math.floor((t?.id??0)/10)));
 const cfg=divPoolCfg(div);
 const key=t?.persona?.tierKey;
 if(key==='classic')return cfg.classicBase;
 const [hi,mid,lo]=cfg.baseTiers;
 if(div===0){
  if(key==='giant')return hi;
  if(key==='contender')return mid;
  if(key==='stubborn'||key==='underdog')return lo;
  const id=t?.id??0;
  if(id===0||id===2)return hi;
  if(id===1||id===4||id===5||id===8)return mid;
  return lo;
 }
 if(div===1){
  if(key==='giant'||key==='contender')return hi;
  if(key==='stubborn')return mid;
  return lo;
 }
 if(key==='giant'||key==='contender'||key==='stubborn')return hi;
 return lo;
}

// Exact water-filling projection: sums to EXACT DIV_POOLS[div].mid, every club within [minShare, maxShare]
export function allocateMidPool(weights,div=0){
 const cfg=divPoolCfg(div);
 const poolTotal=cfg.mid;
 const n=weights.length;
 const minAmt=Math.round(poolTotal*cfg.minShare);
 const maxAmt=Math.round(poolTotal*cfg.maxShare);
 const cleanW=weights.map(w=>Math.max(1,Number(w)||1));
 const locked=new Array(n).fill(null);
 let remPool=poolTotal;

 for(let iter=0;iter<n+2;iter++){
  let sumW=0;
  for(let i=0;i<n;i++)if(locked[i]==null)sumW+=cleanW[i];
  if(sumW<=0)break;
  let changed=false;
  for(let i=0;i<n;i++){
   if(locked[i]!=null)continue;
   const raw=remPool*(cleanW[i]/sumW);
   if(raw<minAmt){locked[i]=minAmt;remPool-=minAmt;changed=true}
   else if(raw>maxAmt){locked[i]=maxAmt;remPool-=maxAmt;changed=true}
  }
  if(!changed)break;
 }

 const out=new Array(n).fill(0);
 let sumW=0;
 const freeIdx=[];
 for(let i=0;i<n;i++){
  if(locked[i]!=null){out[i]=locked[i]}
  else{sumW+=cleanW[i];freeIdx.push(i)}
 }
 let used=out.reduce((a,b)=>a+b,0);
 for(const i of freeIdx){
  const v=sumW>0?clamp(Math.round((remPool*(cleanW[i]/sumW))/10)*10,minAmt,maxAmt):minAmt;
  out[i]=v;
  used+=v;
 }
 let diff=poolTotal-used;
 if(diff!==0){
  const order=(freeIdx.length?freeIdx:Array.from({length:n},(_,i)=>i)).slice().sort((a,b)=>cleanW[b]-cleanW[a]);
  for(const i of order){
   if(diff===0)break;
   const next=clamp(out[i]+diff,minAmt,maxAmt);
   diff-=(next-out[i]);
   out[i]=next;
  }
 }
 return out;
}

// Compute mid-pool weights for a single 10-club division (defaults to Div 0 for backwards compatibility)
export function computeMidPoolWeights(s,rows=null,cupChamp=null,div=0){
 const cids=clubsInDiv(s,div);
 const clubs=cids.map(id=>s.world.clubs[id]).filter(Boolean);
 const rankMap=new Map();
 if(Array.isArray(rows)&&rows.length===clubs.length){
  rows.forEach((r,i)=>rankMap.set(r.club,i+1));
 }
 return clubs.map(t=>{
  const place=rankMap.get(t.id)??powerRank(s,t.id);
  const rankW=Math.round(165-(place-1)*12.5);
  const heatW=Math.round((t.fanHeat??60)*0.75);
  const starCut=div===0?79:div===1?71:63;
  const stars=t.shirts.filter(id=>s.world.people[id]&&calcRating(s.world.people[id])>=starCut).length;
  const starW=Math.min(28,stars*5);
  const cupW=cupChamp===t.id?32:0;
  let sponsorW=0;
  if(t.sponsor==='steady')sponsorW=10;
  else if(t.sponsor==='style')sponsorW=Math.min(30,(t.stylePoints||0)*3);
  else if(t.sponsor==='glory'){
   sponsorW=(place<=3||cupChamp===t.id)?42:-12;
  }
  const honorsW=Math.min(18,(t.seasonHonorsCount||0)*5);
  return Math.max(20,rankW+heatW+starW+cupW+sponsorW+honorsW);
 });
}

export function allocateDivisionMidPools(s,div=0,rows=null,cupChamp=null){
 const cids=clubsInDiv(s,div);
 const weights=computeMidPoolWeights(s,rows,cupChamp,div);
 const allocs=allocateMidPool(weights,div);
 const out=new Map();
 cids.forEach((cid,idx)=>out.set(cid,allocs[idx]));
 return out;
}

export function allocateAllDivisionPools(s,allRows=null,cupChamp=null){
 const mode=s.world?.mode||'tiered';
 const baseMap=new Map();
 const midMap=new Map();
 const divs=s.world.clubs.length>10?[0,1,2]:[0];
 for(const d of divs){
  const cids=clubsInDiv(s,d);
  const divClubs=cids.map(id=>s.world.clubs[id]).filter(Boolean);
  const bMap=allocateDivisionBasePools(divClubs,d,mode);
  for(const [cid,v] of bMap)baseMap.set(cid,v);
  const rows=Array.isArray(allRows?.[d])?allRows[d]:null;
  const mMap=allocateDivisionMidPools(s,d,rows,cupChamp);
  for(const [cid,v] of mMap)midMap.set(cid,v);
 }
 return {baseMap,midMap};
}

export function openingClubCash(heat,t=null){
 const div=t!=null?(Number.isInteger(t.div)?t.div:Math.min(2,Math.floor((t.id??0)/10))):0;
 const cfg=divPoolCfg(div);
 const base=t?clubBasePoolFixed(t,div):cfg.classicBase;
 const h=clamp(Number(heat)||55,25,100);
 const lo=Math.round(cfg.mid*cfg.minShare),hi=Math.round(cfg.mid*cfg.maxShare);
 const frac=clamp((h-35)/55,0,1);
 const estMid=clamp(Math.round((lo+(hi-lo)*frac)/10)*10,lo,hi);
 return base+estMid;
}

export function calcBoardInjectCap(heat,boardFactor=100,div=0){
 const cfg=divPoolCfg(div);
 const h=clamp(Number(heat)||55,25,100);
 const f=clamp(Number(boardFactor)||100,80,125);
 return clamp(Math.round((cfg.injectBase+h*cfg.injectSlope)*f/100/10)*10,cfg.injectLo,cfg.injectHi);
}

// 3-pick-1 Sponsors: zero thin-air money! They shape your Mid-Pool weight & upfront advance liquidity!
export function sponsorQuote(key,heat=60,t=null){
 const div=t!=null?(Number.isInteger(t.div)?t.div:Math.min(2,Math.floor((t.id??0)/10))):0;
 const cfg=divPoolCfg(div);
 const base=t?.basePool||clubBasePoolFixed(t||{id:5,div},div);
 const mid=t?.midPool||Math.round(cfg.mid/10);
 const total=base+mid;
 if(key==='steady'){
  const advancePct=52;
  const advance=Math.round(total*advancePct/100/10)*10;
  return {
   key:'steady',label:'稳健商业伙伴',advancePct,upfront:advance,
   desc:'首期先拨本季大盘 '+advancePct+'%（'+(advance/10).toFixed(0)+' 万）提升夏窗现金流，并稳定锁定 +10 中间盘权重',
  };
 }
 if(key==='style'){
  const advancePct=46;
  const advance=Math.round(total*advancePct/100/10)*10;
  return {
   key:'style',label:'球风青春赞助',advancePct,upfront:advance,
   desc:'首期先拨 '+advancePct+'%（'+(advance/10).toFixed(0)+' 万）；赢球/进≥2球或派≤23岁新秀累加商业分，直接抬升下季中间盘份额（最高 +30 权重）',
  };
 }
 const advancePct=40;
 const advance=Math.round(total*advancePct/100/10)*10;
 return {
  key:'glory',label:'争冠对赌赞助',advancePct,upfront:advance,
  desc:'首期仅拨 '+advancePct+'%（'+(advance/10).toFixed(0)+' 万）；若进联赛前三或夺杯，下季中间盘权重暴涨 +42 且球市 +6；未达标则权重 −12',
 };
}

// =========================================================================
// 3. Payroll & Remaining Guaranteed Pool Cashflow
// =========================================================================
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

export function remainingGuaranteedIncome(s,clubId=s.club){
 const t=s.world.clubs[clubId];
 if(!t)return 0;
 const remBase=Math.max(0,(t.basePool||0)-(t.basePaid||0));
 const remMid=Math.max(0,(t.midPool||0)-(t.midPaid||0));
 return remBase+remMid;
}

// Exact mandatory payroll reserve needed from current cash on hand to stay >= 0 through Round 18
export function calcPayrollReserve(s,clubId=s.club,extraWeeklyWage=0){
 const t=s.world.clubs[clubId];
 if(!t)return 0;
 const rem=remainingLeagueRounds(s);
 if(rem<=0)return 0;
 const wkPay=Math.max(0,clubWeeklyPayroll(s,clubId)+extraWeeklyWage);
 const remPayroll=rem*wkPay;
 const remIncome=remainingGuaranteedIncome(s,clubId);
 const shortfall=Math.max(0,remPayroll-remIncome);
 const baseRound=Math.floor((t.basePool||16000)*0.6/18);
 const awayBuffer=Math.max(0,wkPay-baseRound)*Math.min(rem,2);
 return Math.max(shortfall,awayBuffer);
}

// =========================================================================
// 4. Two-Bucket Vault (opCash: seasonal non-carryover + salesCash: capped 2,500w carryover)
// =========================================================================
export function ensureClubVault(s,clubId){
 const t=s.world.clubs[clubId];
 if(!t)return null;
 const div=divOfClub(s,clubId);
 const cfg=divPoolCfg(div);
 if(!Number.isInteger(t.fanHeat))t.fanHeat=INIT_HEAT[t.id]??cfg.heatTarget;
 if(!Number.isInteger(t.boardFactor))t.boardFactor=100;
 if(!Number.isInteger(t.basePool)||t.basePool<=0)t.basePool=clubBasePoolFixed(t,div);
 if(!Number.isInteger(t.midPool)||t.midPool<=0)t.midPool=Math.round(cfg.mid/10);
 if(!Number.isInteger(t.basePaid))t.basePaid=0;
 if(!Number.isInteger(t.midPaid))t.midPaid=0;
 if(!Number.isInteger(t.salesCash)){
  t.salesCash=0;
 }
 if(!Number.isInteger(t.opCash)){
  const fallback=Number.isInteger(t.cash)&&t.cash>=0?t.cash:(Number.isInteger(t.balance)&&t.balance>=0?Math.min(t.balance,t.basePool+t.midPool):Math.round((t.basePool+t.midPool)*0.40));
  t.opCash=Math.max(0,fallback-t.salesCash);
 }
 t.opCash=clamp(Math.round(t.opCash),0,MAX_CASH_VAULT);
 t.salesCash=clamp(Math.round(t.salesCash),0,MAX_CASH_VAULT);
 t.cash=t.opCash+t.salesCash;
 t.balance=t.cash;
 if(!Number.isInteger(t.boardInjectCap))t.boardInjectCap=calcBoardInjectCap(t.fanHeat,t.boardFactor,div);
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
export function clubOpCash(s,clubId=s.club){
 const t=ensureClubVault(s,clubId);
 return t?t.opCash:0;
}
export function clubSalesCash(s,clubId=s.club){
 const t=ensureClubVault(s,clubId);
 return t?t.salesCash:0;
}

export function spendableCash(s,clubId=s.club){
 const t=ensureClubVault(s,clubId);
 if(!t)return 0;
 const reserve=calcPayrollReserve(s,clubId);
 return Math.max(0,t.cash-reserve);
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
 t.opCash=clamp(Math.round(t.opCash),0,MAX_CASH_VAULT);
 t.salesCash=clamp(Math.round(t.salesCash),0,MAX_CASH_VAULT);
 t.cash=t.opCash+t.salesCash;
 t.balance=t.cash;
 t.wageBill=clubWeeklyPayroll(s,clubId)*18;
 t.pool=(t.basePool||0)+(t.midPool||0);
 t.budget=spendableCash(s,clubId);
}

// Operating credit (goes into seasonal opCash -> cleared at fiscal year close)
export function creditClubCash(s,clubId,cat,reason,amount){
 const t=ensureClubVault(s,clubId);
 const val=Math.round(amount);
 if(!t||val<=0)return 0;
 t.opCash=clamp(t.opCash+val,0,MAX_CASH_VAULT);
 t.cash=t.opCash+t.salesCash;
 t.balance=t.cash;
 t.ledger.push({day:s.day??0,cat:LEDGER_CATS[cat]?cat:'other_in',reason,amount:val});
 syncClubEconomyFields(s,clubId);
 return val;
}

// Transfer sales credit (goes into salesCash -> carries over across seasons up to 2,500 万!)
export function creditTransferSales(s,clubId,reason,amount){
 const t=ensureClubVault(s,clubId);
 const val=Math.round(amount);
 if(!t||val<=0)return 0;
 t.salesCash=clamp(t.salesCash+val,0,MAX_CASH_VAULT);
 t.cash=t.opCash+t.salesCash;
 t.balance=t.cash;
 t.ledger.push({day:s.day??0,cat:'transfer_in',reason,amount:val});
 syncClubEconomyFields(s,clubId);
 return val;
}

// Spending priority:
// - Discretionary (preferOp=false): spends salesCash FIRST, then opCash! (Stops laundering & dead hoarding)
// - Mandatory payroll (preferOp=true): spends opCash FIRST, then salesCash!
export function spendClubCash(s,clubId,cat,reason,amount,{allowEmergency=false,preferOp=false}={}){
 const t=ensureClubVault(s,clubId);
 const val=Math.round(amount);
 if(!t||val<=0)return {ok:true,paid:0,covered:0,fromSales:0,fromOp:0};
 const isPayroll=preferOp||cat==='wage_player'||cat==='wage_staff';
 if(t.cash<val){
  if(!allowEmergency)return {ok:false,paid:0,covered:0,fromSales:0,fromOp:0};
  const covered=val-t.cash;
  const fromSales=t.salesCash,fromOp=t.opCash;
  t.opCash=0;
  t.salesCash=0;
  t.cash=0;
  t.balance=0;
  t.ledger.push({day:s.day??0,cat:LEDGER_CATS[cat]?cat:'other_out',reason,amount:-val});
  t.ledger.push({day:s.day??0,cat:'inject',reason:'股东紧急垫薪（不欠债，冻结本季剩余注资额度）',amount:covered});
  t.boardInjectUsed=t.boardInjectCap;
  syncClubEconomyFields(s,clubId);
  return {ok:true,paid:val-covered,covered,fromSales,fromOp};
 }
 let fromSales=0,fromOp=0;
 if(isPayroll){
  fromOp=Math.min(t.opCash,val);
  fromSales=val-fromOp;
 }else{
  fromSales=Math.min(t.salesCash,val);
  fromOp=val-fromSales;
 }
 t.salesCash-=fromSales;
 t.opCash-=fromOp;
 t.cash=t.opCash+t.salesCash;
 t.balance=t.cash;
 t.ledger.push({day:s.day??0,cat:LEDGER_CATS[cat]?cat:'other_out',reason,amount:-val});
 syncClubEconomyFields(s,clubId);
 return {ok:true,paid:val,covered:0,fromSales,fromOp};
}

// 100% conserved club-to-club transfer: buyer spends salesCash FIRST then opCash -> seller receives into salesCash!
export function transferClubCash(s,fromClubId,toClubId,reasonFrom,reasonTo,amount){
 const val=Math.round(amount);
 if(val<=0)return true;
 const fromT=ensureClubVault(s,fromClubId),toT=ensureClubVault(s,toClubId);
 if(!fromT||!toT||fromT.cash<val)return false;
 const fromSales=Math.min(fromT.salesCash,val);
 const fromOp=val-fromSales;
 fromT.salesCash-=fromSales;
 fromT.opCash-=fromOp;
 fromT.cash=fromT.opCash+fromT.salesCash;
 fromT.balance=fromT.cash;
 fromT.ledger.push({day:s.day??0,cat:'transfer_out',reason:reasonFrom,amount:-val});
 toT.salesCash=clamp(toT.salesCash+val,0,MAX_CASH_VAULT);
 toT.cash=toT.opCash+toT.salesCash;
 toT.balance=toT.cash;
 toT.ledger.push({day:s.day??0,cat:'transfer_in',reason:reasonTo,amount:val});
 syncClubEconomyFields(s,fromClubId);
 syncClubEconomyFields(s,toClubId);
 return true;
}

// Fiscal year closeout at start of new season:
// - ALL unspent opCash returns to shareholders (0 carryover -> ZERO operating inflation!)
// - salesCash carries over up to MAX_SALES_CARRY (2,500 万); any excess above 2,500 万 returns to shareholders!
export function settleSeasonFiscalClose(s,clubId){
 const t=s.world.clubs[clubId];
 if(!t)return {clearedOp:0,excessSales:0,keptSales:0};
 const prevOp=Math.max(0,Math.round(Number(t.opCash)||0));
 const prevSales=Math.max(0,Math.round(Number(t.salesCash)||0));
 const keptSales=Math.min(prevSales,MAX_SALES_CARRY);
 const excessSales=Math.max(0,prevSales-MAX_SALES_CARRY);
 t.opCash=0;
 t.salesCash=keptSales;
 t.cash=keptSales;
 t.balance=keptSales;
 t.basePaid=0;
 t.midPaid=0;
 t.lastFiscalClose={season:Math.max(1,(s.season||2)-1),clearedOp:prevOp,excessSales,keptSales};
 return t.lastFiscalClose;
}

// Credit opening tranche of fixed base+mid pool (never exceeds total pool!)
export function creditOpeningPoolAdvance(s,clubId,advancePct=36){
 const t=ensureClubVault(s,clubId);
 if(!t)return 0;
 const cfg=divPoolCfg(divOfClub(s,clubId));
 const targetBase=Math.min(t.basePool,Math.round(t.basePool*advancePct/100/10)*10);
 const targetMid=Math.min(t.midPool,Math.round(t.midPool*advancePct/100/10)*10);
 const addBase=Math.max(0,targetBase-(t.basePaid||0));
 const addMid=Math.max(0,targetMid-(t.midPaid||0));
 if(addBase>0){
  t.basePaid=(t.basePaid||0)+addBase;
  creditClubCash(s,clubId,'base_pool','本季基本盘首期拨付（占 '+advancePct+'%）',addBase);
 }
 if(addMid>0){
  t.midPaid=(t.midPaid||0)+addMid;
  creditClubCash(s,clubId,'mid_pool','本季中间盘首期拨付（占 '+Math.round((t.midPool/cfg.mid)*1000)/10+'% 份额）',addMid);
 }
 return addBase+addMid;
}

// =========================================================================
// 5. Remaining Contract Buyout & Boardroom Prestige Injection
// =========================================================================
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
  reason:s.draft?.active?'请先完成选秀':remCap<=0?'本季股东加拨额度已用完':pts<=0?'请选择要投入的威望点':'',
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
    cat=r.includes('基本盘')||r.includes('转播')?'base_pool':r.includes('中间盘')||r.includes('门票')?'mid_pool':r.includes('赞助')?'sponsor':r.includes('奖金')||r.includes('分红')?'prize':r.includes('转出')||r.includes('出售')?'transfer_in':r.includes('注资')||r.includes('加拨')||r.includes('垫薪')?'inject':'other_in';
   }else{
    cat=r.includes('职员周薪')?'wage_staff':r.includes('周薪')?'wage_player':r.includes('解约')||r.includes('赔偿')?'buyout':r.includes('重点培养')?'focus':r.includes('聘任')||r.includes('升级')||r.includes('留任')?'staff_ops':r.includes('转会')||r.includes('引进')||r.includes('买')?'transfer_out':'other_out';
   }
  }
  if(amt>0){inc[cat]=(inc[cat]||0)+amt;totalIn+=amt}
  else{exp[cat]=(exp[cat]||0)+(-amt);totalOut+=(-amt)}
 }
 return {inc,exp,totalIn,totalOut,net:totalIn-totalOut};
}
