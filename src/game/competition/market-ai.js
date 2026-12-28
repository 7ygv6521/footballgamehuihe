import {isKeeper,shirtOf} from './world.js';
import {club,price,fairWage,clamp,eventLog,sign,release,group,roster,random,years,retiring,note,rating,memory,scout} from './talent.js';
import {pushBuzz} from './jianghu.js';
import {
 ensureClubVault,canAffordWithWage,spendableCash,transferClubCash,spendClubCash,
 buyoutCost,syncClubEconomyFields,remainingLeagueRounds,remainingGuaranteedIncome,
 clubWeeklyPayroll,staffWeeklyWage,contractTier,playerTargetTier,playerTierWage,
} from './economy.js';
import {calcTransferFee,isClubStar} from './deals.js';

function pickAiReplacement(s,clubId,p){
 const w=s.world;
 return roster(s,clubId)
  .filter(x=>isKeeper(x)===isKeeper(p)&&w.contracts[x.id]?.since<s.season)
  .sort((a,b)=>(buyoutCost(s,a.id)-buyoutCost(s,b.id))||(rating(a)-rating(b)))[0]
  ||roster(s,clubId).filter(x=>isKeeper(x)===isKeeper(p)).sort((a,b)=>rating(a)-rating(b))[0];
}

// Mark surplus/aging players (and over-payroll Tier-1 stars when in wage deficit!) as AI transfer-listed (0.80x)
function refreshAiListings(s){
 const w=s.world;
 for(const t of w.clubs){
  if(t.id===s.club)continue;
  ensureClubVault(s,t.id);
  const remPay=remainingLeagueRounds(s)*clubWeeklyPayroll(s,t.id);
  const projected=t.cash+remainingGuaranteedIncome(s,t.id)-remPay;
  // Also handle AI underpaid stars (severe tier mismatch -> upgrade if affordable, else list for market!)
  for(const p of roster(s,t.id)){
   const a=w.contracts[p.id];
   if(!a||retiring(s,p)||s.season-(a.signedSeason??a.since??0)<1)continue;
   const curT=contractTier(a.wageK),wantT=playerTargetTier(p);
   if((curT===3&&wantT===1)||(curT===2&&wantT===1&&rating(p)>=80)){
    const wantW=playerTierWage(wantT);
    const delta=wantW-(a.wageK||0);
    if(canAffordWithWage(s,t.id,0,delta)){
     a.wageK=wantW;a.tier=wantT;a.signedSeason=s.season;a.until=Math.max(a.until,s.season+1);delete a.wageUnhappy;
    }else{
     a.wageUnhappy=true;
    }
   }
  }
  const cands=roster(s,t.id)
   .filter(p=>!isKeeper(p)&&!retiring(s,p)&&(projected<0||w.contracts[p.id]?.wageUnhappy||(!isClubStar(s,t.id,p.id)&&w.contracts[p.id]?.since<s.season)))
   .sort((a,b)=>{
    const uA=w.contracts[a.id]?.wageUnhappy?1:0,uB=w.contracts[b.id]?.wageUnhappy?1:0;
    if(uA!==uB)return uB-uA;
    if(projected<0)return (w.contracts[b.id].wageK-w.contracts[a.id].wageK)||(years(s,b)-years(s,a));
    return (w.contracts[b.id].wageK-rating(b)*1.3)-(w.contracts[a.id].wageK-rating(a)*1.3);
   });
  t.listed=cands.slice(0,2).map(p=>p.id);
 }
}

// Generate real affordable AI bids for user's listed players + 1-2 giant poaching bids + winter Bosman warnings
export function generateUserMarketOffers(s,windowKind='summer'){
 const w=s.world,myT=ensureClubVault(s,s.club);
 s.offers=(s.offers||[]).filter(o=>myT.shirts.includes(o.uid)&&o.window===windowKind);
 const rng=random(s,'user-offers/'+windowKind+'/'+(myT.listed?.length||0));
 const dir=w.people[myT.staff?.[1]?.id]||myT.staff?.[1];
 const dirBoost=dir?.trait==='network'?1.08:1.0;

 // 1. Bids for user's transfer-listed players (from genuinely wealthy & needing AI clubs!)
 for(const uid of (myT.listed||[])){
  const p=w.people[uid];
  if(!p||retiring(s,p))continue;
  if(s.offers.some(o=>o.uid===uid&&o.kind==='listed'))continue;
  const pR=rating(p);
  const suitors=[];
  for(const c of w.clubs){
   if(c.id===s.club)continue;
   ensureClubVault(s,c.id);
   const outP=pickAiReplacement(s,c.id,p);
   if(!outP||pR<=rating(outP))continue;
   const mult=(0.80+rng()*0.22)*dirBoost;
   const fee=Math.max(250,Math.round((price(s,p)*mult)/10)*10);
   const bBuyout=buyoutCost(s,outP.id);
   const wageDelta=fairWage(s,p)-(w.contracts[outP.id]?.wageK||0);
   if(canAffordWithWage(s,c.id,fee+bBuyout,wageDelta)){
    suitors.push({clubId:c.id,fee,need:pR-rating(outP)});
   }
  }
  suitors.sort((a,b)=>b.fee-a.fee||b.need-a.need);
  for(const st of suitors.slice(0,2)){
   const oid='off-list-'+s.season+'-'+windowKind+'-'+uid+'-'+st.clubId;
   if(s.offers.some(o=>o.id===oid))continue;
   s.offers.push({
    id:oid,kind:'listed',window:windowKind,uid,buyerClub:st.clubId,fee:st.fee,
    note:w.clubs[st.clubId].name+' 看中挂牌中的 '+p.name+'，愿以 '+(st.fee/10).toFixed(1)+' 万真金白银一口价求购（0 解约赔偿，入账可跨季卖人留存）。',
   });
  }
 }

 // 2. Giant poaching offers for top non-listed user players (wageUnhappy stars get top priority!)
 const existingPoach=s.offers.filter(o=>o.kind==='poach').length;
 if(existingPoach<2){
  const stars=roster(s,s.club)
   .filter(p=>!retiring(s,p)&&!(myT.listed||[]).includes(p.id)&&!s.offers.some(o=>o.uid===p.id))
   .filter(p=>w.contracts[p.id]?.wageUnhappy||rating(p)>=72||(s.stats?.[p.id]?.goals||0)>=4||(s.stats?.[p.id]?.assists||0)>=4)
   .sort((a,b)=>((w.contracts[b.id]?.wageUnhappy?12:0)+rating(b)+(s.stats?.[b.id]?.goals||0)*1.5)-((w.contracts[a.id]?.wageUnhappy?12:0)+rating(a)+(s.stats?.[a.id]?.goals||0)*1.5))
   .slice(0,3);

  let added=existingPoach;
  for(const p of stars){
   if(added>=2)break;
   const isUnhappy=Boolean(w.contracts[p.id]?.wageUnhappy);
   const buyers=w.clubs
    .filter(c=>c.id!==s.club&&(c.target<=5||spendableCash(s,c.id)>=price(s,p)*1.1))
    .sort((a,b)=>spendableCash(s,b.id)-spendableCash(s,a.id));
   for(const bClub of buyers){
    const outP=pickAiReplacement(s,bClub.id,p);
    if(!outP||rating(p)<rating(outP)+2)continue;
    const prem=(1.08+rng()*0.20)*dirBoost;
    const fee=Math.max(400,Math.round((price(s,p)*prem)/10)*10);
    const bBuyout=buyoutCost(s,outP.id);
    const wageDelta=fairWage(s,p)-(w.contracts[outP.id]?.wageK||0);
    if(!canAffordWithWage(s,bClub.id,fee+bBuyout,wageDelta))continue;
    if(!isUnhappy&&rng()>0.68)continue;
    const oid='off-poach-'+s.season+'-'+windowKind+'-'+p.id+'-'+bClub.id;
    s.offers.push({
     id:oid,kind:'poach',window:windowKind,uid:p.id,buyerClub:bClub.id,fee,
     note:bClub.name+(isUnhappy?' 获悉 '+p.name+' 对当前薪档不满，趁机开出 ':' 强势报价 ')+(fee/10).toFixed(1)+' 万溢价挖角核心 '+p.name+'！成交进卖人留存，强留可能影响心态。',
    });
    note(s,'poach-mail-'+oid,'豪门重金挖角 · '+p.name,bClub.name+' 向我方核心 '+p.name+' 发来 '+(fee/10).toFixed(1)+' 万溢价转会报价！请前往「转会与俱乐部 → 引援市场」决定接受套现或强硬留人。',null,{uid:p.id});
    pushBuzz(s,{kind:'media',author:'绿茵夜话',tag:'挖角传闻',uid:p.id,club:bClub.id,text:'【转会热闻】'+bClub.name+'盯上了'+myT.name+'大将'+p.name+'，已送上 '+(fee/10).toFixed(1)+' 万重金报价！'});
    added++;
    break;
   }
  }
 }

 // 3. Winter Bosman expiry alert for user's key expiring players!
 if(windowKind==='winter'){
  const expiring=roster(s,s.club).filter(p=>{
   const a=w.contracts[p.id];
   return a&&a.until<=s.season&&!a.leaveAtEnd&&!retiring({season:s.season+1},p)&&rating(p)>=68;
  });
  if(expiring.length){
   const names=expiring.slice(0,4).map(p=>p.name+'（'+rating(p)+'）').join('、');
   note(s,'bosman-warn-'+s.season,'冬窗合同年预警 · 外队接触免签',names+' 的合同将于本季末到期，已有多支外队开始试探免签。请趁冬窗在「阵容与战术」为其一口价续约，或挂牌折价套现进卖人留存，避免季末人财两空。',null,{uid:expiring[0].id});
  }
 }
 return s.offers;
}

// Live 9-club AI-to-AI real-cash transfer market (zero debt, 100% conserved club-to-club cash!)
export function runAiTransferWindow(s,windowKind='summer'){
 const w=s.world;
 refreshAiListings(s);
 const rng=random(s,'ai-market/'+windowKind);
 const aiIds=w.clubs.map(t=>t.id).filter(id=>id!==s.club);
 const buyers=aiIds.slice().sort((a,b)=>spendableCash(s,b)-spendableCash(s,a));
 const dealtPlayers=new Set();
 let clubToClubDeals=0;
 let freeDeals=0;
 let bosmanDeals=0;

 // Phase A: Real AI-to-AI cash transfers (up to 6 across 30 clubs, respecting division step-down realism!)
 const maxAiDeals=w.clubs.length>10?6:4;
 for(const buyerId of buyers){
  if(clubToClubDeals>=maxAiDeals)break;
  const buyer=ensureClubVault(s,buyerId);
  const buyerDiv=buyer.div??Math.floor(buyerId/10);
  if(spendableCash(s,buyerId)<(buyerDiv===2?700:buyerDiv===1?1100:1600))continue;
  if(rng()>0.68)continue;

  const outP=roster(s,buyerId)
   .filter(p=>!isKeeper(p)&&w.contracts[p.id]?.since<s.season)
   .sort((a,b)=>(rating(a)+buyoutCost(s,a.id)/220)-(rating(b)+buyoutCost(s,b.id)/220))[0];
  if(!outP)continue;

  const targetGroup=group(outP);
  const bBuyout=buyoutCost(s,outP.id);
  const cands=[];
  for(const sellerId of aiIds){
   if(sellerId===buyerId)continue;
   const seller=club(s,sellerId);
   const sellerDiv=seller.div??Math.floor(sellerId/10);
   for(const uid of seller.shirts){
    if(dealtPlayers.has(uid))continue;
    const p=w.people[uid];
    if(!p||group(p)!==targetGroup||retiring(s,p))continue;
    if(rating(p)<rating(outP)+3)continue;
    const listed=seller.listed?.includes(uid);
    // Lower-division AI clubs only buy listed/expiring/veteran players from higher divisions
    if(buyerDiv>sellerDiv&&!listed&&years(s,p)<32&&(w.contracts[uid]?.until??s.season)>s.season)continue;
    if(!listed&&buyerDiv===sellerDiv&&isClubStar(s,sellerId,uid)&&buyer.target>seller.target+1)continue;
    const fee=calcTransferFee(s,p,buyerId);
    const wageDelta=fairWage(s,p)-(w.contracts[outP.id]?.wageK||0);
    if(wageDelta>0&&((buyer.wageBill||0)+wageDelta*18)>((buyer.basePool||0)+(buyer.midPool||0))*0.90)continue;
    if(!canAffordWithWage(s,buyerId,fee+bBuyout,wageDelta))continue;
    cands.push({p,sellerId,fee,gain:rating(p)-rating(outP),listed});
   }
  }
  if(!cands.length)continue;
  cands.sort((a,b)=>(b.gain+(b.listed?2:0))-(a.gain+(a.listed?2:0))||a.fee-b.fee);
  const pick=cands[0];
  const {p,sellerId,fee}=pick;
  const seller=ensureClubVault(s,sellerId);
  const sellerFill=w.free.map(k=>w.people[k]).filter(v=>group(v)===group(p)&&!retiring(s,v)).sort((x,y)=>fairWage(s,x)-fairWage(s,y)||rating(y)-rating(x))[0]||scout(s,group(p),'market',0,seller.div??0);

  if(!transferClubCash(s,buyerId,sellerId,'引进 '+p.name+'（从'+seller.name+'）','转出 '+p.name+'（卖给'+buyer.name+'）',fee))continue;
  if(bBuyout>0)spendClubCash(s,buyerId,'buyout','解约赔偿 · '+outP.name,bBuyout);

  const buyerNum=shirtOf(s,buyerId,outP.id);
  const sellerNum=shirtOf(s,sellerId,p.id);
  sign(s,sellerId,p.id,sellerFill,fairWage(s,sellerFill),2,sellerNum);
  seller.listed=(seller.listed||[]).filter(x=>x!==p.id);

  release(s,outP);
  sign(s,buyerId,outP.id,p,fairWage(s,p),3,buyerNum);
  buyer.listed=(buyer.listed||[]).filter(x=>x!==outP.id);
  dealtPlayers.add(p.id);
  dealtPlayers.add(outP.id);
  syncClubEconomyFields(s,buyerId);
  syncClubEconomyFields(s,sellerId);

  memory(s,p.id,'以 '+(fee/10).toFixed(1)+' 万转会费从'+seller.name+'加盟'+buyer.name);
  memory(s,outP.id,'离开'+buyer.name+'进入自由市场');
  eventLog(s,buyerId,'转会',p.id,'以 '+(fee/10).toFixed(1)+' 万从'+seller.name+'签下'+p.name);
  eventLog(s,sellerId,'转会',p.id,'以 '+(fee/10).toFixed(1)+' 万将'+p.name+'出售给'+buyer.name);
  if(fee>=2200||rating(p)>=76){
   pushBuzz(s,{kind:'media',author:'足坛风向标',tag:'重磅转会',uid:p.id,club:buyerId,text:'【联盟官宣】'+buyer.name+'豪掷 '+(fee/10).toFixed(1)+' 万从'+seller.name+'签下'+p.name+'（'+rating(p)+'分），引爆本窗转会市场！'});
  }
  if(Array.isArray(s.shortlist)&&s.shortlist.includes(p.id)){
   note(s,'sl-move-'+s.season+'-'+windowKind+'-'+p.id,'引援目标动态 · '+p.name,'你引援目标清单中的 '+p.name+' 已被 '+buyer.name+' 以 '+(fee/10).toFixed(1)+' 万从 '+seller.name+' 买走（仍保留在清单中）。',null,{uid:p.id});
  }
  clubToClubDeals++;
 }

 // Phase B: AI free-agent bargains (must afford full buyout of displaced player!)
 const maxFreeDeals=w.clubs.length>10?6:3;
 for(const buyerId of aiIds){
  if(freeDeals>=maxFreeDeals)break;
  if(rng()>0.48)continue;
  const buyer=ensureClubVault(s,buyerId);
  const outP=roster(s,buyerId)
   .filter(p=>w.contracts[p.id]?.since<s.season)
   .sort((a,b)=>(buyoutCost(s,a.id)-buyoutCost(s,b.id))||(rating(a)-rating(b)))[0];
  if(!outP)continue;
  const fa=w.free.map(id=>w.people[id]).filter(p=>group(p)===group(outP)&&!retiring(s,p)&&rating(p)>=rating(outP)+5).sort((a,b)=>rating(b)-rating(a))[0];
  if(!fa)continue;
  const bBuyout=buyoutCost(s,outP.id);
  const salary=fairWage(s,fa);
  const wageDelta=salary-(w.contracts[outP.id]?.wageK||0);
  if(!canAffordWithWage(s,buyerId,bBuyout,wageDelta))continue;
  if(bBuyout>0)spendClubCash(s,buyerId,'buyout','解约赔偿 · '+outP.name,bBuyout);
  const oldNum=shirtOf(s,buyerId,outP.id);
  release(s,outP);
  sign(s,buyerId,outP.id,fa,salary,2,oldNum);
  syncClubEconomyFields(s,buyerId);
  memory(s,outP.id,'与'+buyer.name+'解约离队');
  memory(s,fa.id,'自由加盟'+buyer.name,outP.id);
  eventLog(s,buyerId,'签约',fa.id,'自由签下'+fa.name+'接替'+outP.name);
  if(Array.isArray(s.shortlist)&&s.shortlist.includes(fa.id)){
   note(s,'sl-taken-'+s.season+'-'+fa.id,'引援目标动态 · '+fa.name,'你引援目标清单中的自由球员 '+fa.name+' 已被 '+buyer.name+' 抢先签下。',null,{uid:fa.id});
   pushBuzz(s,{kind:'media',author:'体坛风向标',tag:'目标动态',uid:fa.id,club:buyerId,text:'【抢人动态】'+buyer.name+'抢先自由签下 '+fa.name+'。'});
  }
  freeDeals++;
 }

 // Phase C: Winter window AI Bosman pre-contracts (up to 4 across 30 clubs!)
 if(windowKind==='winter'){
  s.preContracts??=[];
  const maxBosman=w.clubs.length>10?4:2;
  for(const buyerId of buyers){
   if(bosmanDeals>=maxBosman)break;
   if(rng()>0.55)continue;
   const outExp=roster(s,buyerId).find(p=>!isKeeper(p)&&!retiring(s,p)&&(w.contracts[p.id]?.until??s.season)<=s.season&&!s.preContracts.some(x=>x.toClub===buyerId&&x.outId===p.id));
   if(!outExp)continue;
   const target=aiIds
    .filter(cid=>cid!==buyerId)
    .flatMap(cid=>roster(s,cid).map(p=>({p,fromClub:cid})))
    .filter(({p})=>group(p)===group(outExp)&&!retiring({season:s.season+1},p)&&(w.contracts[p.id]?.until??s.season)<=s.season&&rating(p)>=rating(outExp)+3&&!s.preContracts.some(x=>x.id===p.id))
    .sort((a,b)=>rating(b.p)-rating(a.p))[0];
   if(!target)continue;
   const targetWage=fairWage(s,target.p);
   const wageDelta=targetWage-(w.contracts[outExp.id]?.wageK||0);
   if(!canAffordWithWage(s,buyerId,0,wageDelta))continue;
   s.preContracts.push({
    id:target.p.id,fromClub:target.fromClub,toClub:buyerId,outId:outExp.id,wageK:targetWage,season:s.season+1,
   });
   pushBuzz(s,{kind:'media',author:'足坛风向标',tag:'冬窗免签',uid:target.p.id,club:buyerId,text:'【免签预订】'+club(s,buyerId).name+'冬窗提前免签锁定'+club(s,target.fromClub).name+'合同年大将'+target.p.name+'，下季 0 转会费报到！'});
   if(Array.isArray(s.shortlist)&&s.shortlist.includes(target.p.id)){
    note(s,'sl-bosman-'+s.season+'-'+target.p.id,'引援目标已被免签预签 · '+target.p.name,'你关注清单中的合同年球员 '+target.p.name+' 已被 '+club(s,buyerId).name+' 抢先完成下季免签预签。',null,{uid:target.p.id});
   }
   bosmanDeals++;
  }
 }

 // Phase D: Cash-rich AI clubs invest in upgrading backroom staff (with exact 3-tier staff wage check!)
 if(windowKind==='summer'){
  for(const cid of aiIds){
   const t=ensureClubVault(s,cid);
   if(spendableCash(s,cid)<1800)continue;
   const lowStaff=(t.staff||[]).map(m=>w.people[m.id]||m).filter(m=>m&&m.level<9).sort((a,b)=>a.level-b.level)[0];
   if(!lowStaff)continue;
   const cost=450+lowStaff.level*75;
   const wageDelta=staffWeeklyWage({level:lowStaff.level+1})-staffWeeklyWage(lowStaff);
   if(!canAffordWithWage(s,cid,cost,wageDelta))continue;
   if(spendClubCash(s,cid,'staff_ops','职员深造进修 · '+lowStaff.name,cost).ok){
    lowStaff.level=Math.min(10,lowStaff.level+1);
    lowStaff.fame=(lowStaff.fame||30)+4;
    t.staff[lowStaff.role]=lowStaff;
    syncClubEconomyFields(s,cid);
   }
  }
 }

 return {clubToClubDeals,freeDeals,bosmanDeals};
}

export function openTransferWindow(s,windowKind='summer'){
 const ai=runAiTransferWindow(s,windowKind);
 const offers=generateUserMarketOffers(s,windowKind);
 return {ai,offers};
}
