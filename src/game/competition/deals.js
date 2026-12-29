import {fmt} from './honours.js';
import {isKeeper,shirtOf} from './world.js';
import {club,price,fairWage,clamp,eventLog,sign,release,group,roster,years,bond,memory,link,retiring,note,rating,friends,scout} from './talent.js';
import {staffRoles,stay} from './people.js';
import {onPlayerSigned,onPlayerDeparted} from './life-game.js';
import {ensureJianghu,pushBuzz,isFormerPlayer} from './jianghu.js';
import {hireFromStaffPool,transitionRetiringPlayer} from './legends.js';
import {
 spendableCash,clubCash,canAffordWithWage,calcPayrollReserve,syncClubEconomyFields,
 creditClubCash,spendClubCash,transferClubCash,buyoutCost,contractRemainingRounds,
 previewBoardInject,staffWeeklyWage,ensureClubVault,
 playerTargetTier,playerTierWage,contractTier,tierLabel,
} from './economy.js';
import {divOfClub,divLabel} from './pyramid.js';
import {recordRivalryIncident} from './folklore.js';

export {roster};
export const isSummerWindow=s=>!s.draft.active&&s.day<0;
export const isWinterWindow=s=>!s.draft.active&&s.day===56&&Boolean(s.weeks.find(w=>w.kind==='league'&&w.round===9)?.games?.every(f=>f.result));
export const marketOpen=s=>isSummerWindow(s)||isWinterWindow(s);
export const budget=s=>spendableCash(s,s.club);
export const MAX_LISTED=4;

const labels={buy:'一口价引进',bosman:'冬窗免签预签',sell:'解约送走',keep:'一口价续约',replace:'更换职员',upgrade:'职员进修升级',retain:'职员确认留任',inject:'股东本季加拨'};
const rel5=(s,a,b)=>clamp(Math.round((bond(s,a,b)-50)/20),-2,2)||0;

export function isClubStar(s,clubId,uid){
 const t=club(s,clubId);
 if(!t)return false;
 const p=s.world.people[uid];
 const minR=divOfClub(s,clubId)===0?75:divOfClub(s,clubId)===1?67:60;
 if(!p||rating(p)<minR)return false;
 const top2=t.shirts.slice().sort((a,b)=>rating(s.world.people[b])-rating(s.world.people[a])).slice(0,2);
 return top2.includes(uid);
}

export function staffTransferBoost(s,buyerClub,sellerClub,playerId){
 const t=club(s,buyerClub);
 if(!t)return {discount:0,willBonus:0,note:''};
 const dir=s.world.people[t.staff?.[1]?.id]||t.staff?.[1];
 const dirHit=dir?.trait==='network'&&((sellerClub!=null&&dir.formerClubs?.includes(sellerClub))||bond(s,playerId,dir.id)>=65);
 if(dirHit){
  return {
   discount:0.12,willBonus:10,
   note:'转会主管'+dir.name+'动用江湖人脉（转会费 −12% · 球员意愿 +10）',
  };
 }
 const exStaff=sellerClub!=null?(t.staff||[]).map(m=>s.world.people[m.id]||m).find(m=>m?.trait==='exclub'&&m.formerClubs?.includes(sellerClub)):null;
 if(exStaff){
  return {
   discount:0.08,willBonus:7,
   note:exStaff.name+'曾任职'+club(s,sellerClub).name+'，熟人牵线（转会费 −8% · 球员意愿 +7）',
  };
 }
 return {discount:0,willBonus:0,note:''};
}

// Transparent deterministic one-price transfer fee (0 for free agents or Bosman pre-contracts)
export function calcTransferFee(s,p,buyerClub=s.club,{isBosman=false}={}){
 if(!p||isBosman)return 0;
 const a=s.world.contracts[p.id];
 const sellerClub=a?.club;
 if(sellerClub==null)return 0;
 const base=price(s,p);
 const remSeasons=(a.until??s.season)-s.season;
 const ctMult=remSeasons<=0?0.65:remSeasons===1?1.0:1.18;
 const seller=club(s,sellerClub);
 const isListed=Array.isArray(seller?.listed)&&seller.listed.includes(p.id);
 const roleMult=isListed?0.80:isClubStar(s,sellerClub,p.id)?1.25:1.0;
 const st=staffTransferBoost(s,buyerClub,sellerClub,p.id);
 const raw=base*ctMult*roleMult*(1-st.discount);
 return Math.max(200,Math.round(raw/10)*10);
}

// Strict 3-tier fixed wage player willingness evaluation (zero RNG, zero decimal wages, cross-tier aware!)
export function evalPlayerWillingness(s,p,buyerClub=s.club,tierBumpInput=0,{isBosman=false}={}){
 const w=s.world,a=w.contracts[p.id],sellerClub=a?.club;
 const buyer=club(s,buyerClub);
 const bossId=buyerClub===s.club?w.managerId:buyer.boss;
 const rel=rel5(s,p.id,bossId);
 const former=buyerClub===s.club&&isFormerPlayer(s,p.id);
 const targetTier=playerTargetTier(p);
 // +2 deep bond allows non-superstars (<84) to accept 1 tier lower (strictly within the 3 fixed tiers!)
 const baseTier=(buyerClub===s.club&&rel>=2&&rating(p)<84)?Math.min(3,targetTier+1):targetTier;
 const baseWage=playerTierWage(baseTier);
 const st=staffTransferBoost(s,buyerClub,sellerClub,p.id);
 const myAllies=friends(s,p.id,buyerClub).length;
 const sellerAllies=sellerClub==null?0:friends(s,p.id,sellerClub).length;
 const sellerTarget=sellerClub==null?9:club(s,sellerClub).target;
 const buyerDiv=divOfClub(s,buyerClub);
 const sellerDiv=sellerClub!=null?divOfClub(s,sellerClub):buyerDiv;
 const divDiff=buyerDiv-sellerDiv; // <0: higher buying lower; >0: lower buying higher
 const ageNow=years(s,p);
 const sellerListed=sellerClub!=null&&Array.isArray(club(s,sellerClub)?.listed)&&club(s,sellerClub).listed.includes(p.id);
 const isExpiring=sellerClub!=null&&((a?.until??s.season)<=s.season||isBosman);

 // Hard refusal conditions (explicit & transparent)
 if(buyerClub===s.club&&rel<=-2){
  return {status:'refuse',requiredBump:99,appliedBump:0,requiredBoost:999,appliedBoost:0,baseTier,offerTier:baseTier,baseWage,offerWage:baseWage,rel,former,myAllies,staffBoostNote:st.note,label:'⛔ 拒签',reason:p.name+'与你结有深怨（交情 −2），明确拒绝加盟',score:-99};
 }
 // Cross-tier step-down guard: prime higher-division players reject dropping divisions unless listed, >=32yo, expiring, or +2 deep bond!
 if(sellerClub!=null&&divDiff>0&&!sellerListed&&ageNow<32&&!isExpiring&&!(buyerClub===s.club&&rel>=2)){
  return {status:'refuse',requiredBump:99,appliedBump:0,requiredBoost:999,appliedBoost:0,baseTier,offerTier:baseTier,baseWage,offerWage:baseWage,rel,former,myAllies,staffBoostNote:st.note,label:'⛔ 拒签',reason:p.name+'正值当打之年，暂不愿从'+divLabel(sellerDiv)+'降级转投'+divLabel(buyerDiv)+'（除非母队挂牌、进入合同年、年满32岁或与你结下 +2 过命深交）',score:-75};
 }
 if(sellerClub!=null&&divDiff===0&&rating(p)>=78&&p.aim>=3&&(buyer.target-sellerTarget)>=3&&rel<1&&!former){
  return {status:'refuse',requiredBump:99,appliedBump:0,requiredBoost:999,appliedBoost:0,baseTier,offerTier:baseTier,baseWage,offerWage:baseWage,rel,former,myAllies,staffBoostNote:st.note,label:'⛔ 拒签',reason:p.name+'渴望争冠，不愿从'+club(s,sellerClub).name+'（目标前'+sellerTarget+'）转投目标更低的球队',score:-60};
 }

 const rep=buyerClub===s.club?(s.life?.rep||{youth:0,kind:0,trust:0,bold:0}):{youth:0,kind:0,trust:0,bold:0};
 let score=0;
 score+=(sellerTarget-buyer.target)*(p.aim+1)*4;
 if(divDiff<0)score+=(-divDiff)*18; // Lower-tier players eager to step up!
 else if(divDiff>0)score-=divDiff*12; // Step-down exceptions still need modest persuasion
 score+=rel*18+(former?8:0)+myAllies*6-sellerAllies*4+st.willBonus;
 if(rep.youth>=2&&ageNow<=23)score+=8;
 if(rep.trust>=2)score+=5;
 else if(rep.trust<=-2)score-=8;
 if(sellerClub==null)score+=24;
 if(isBosman)score+=10;
 if(a?.wageUnhappy)score+=18;
 if(sellerListed)score+=12;

 let status='willing',requiredBump=0,label='✅ '+tierLabel(baseTier)+'愿来',reason='';
 if(score>=0||(baseTier===1&&score>=-8)){
  status='willing';requiredBump=0;label='✅ '+tierLabel(baseTier)+'愿来';
 }else if(score>=-28&&baseTier>1){
  status='bump';requiredBump=1;label='💰 需提至'+tierLabel(baseTier-1)+'打动';
 }else{
  status='refuse';requiredBump=99;label='⛔ 暂不愿来';
  reason=baseTier===1
   ?'已属一档顶薪（15 万/轮），暂无法靠加薪跨档打动（需提升排名或通过江湖交情破冰）'
   :'球队排名与前景暂未打动他（提升排名或通过江湖交情破冰可降门槛）';
 }

 const wantsBump=Number(tierBumpInput)>0?1:0;
 const appliedBump=(status==='refuse'||baseTier<=1)?0:wantsBump;
 const offerTier=Math.max(1,baseTier-appliedBump);
 const offerWage=playerTierWage(offerTier);
 return {
  status,requiredBump,appliedBump,
  requiredBoost:requiredBump,appliedBoost:appliedBump,
  baseTier,offerTier,baseWage,offerWage,
  rel,former,myAllies,staffBoostNote:st.note,label,reason,score,
 };
}

export function evalRenewalWillingness(s,p,tierBumpInput=0){
 const a=s.world.contracts[p.id];
 const z=stay(s,p,s.club);
 const rel=rel5(s,p.id,s.world.managerId);
 const targetTier=playerTargetTier(p);
 const baseTier=(rel>=2&&rating(p)<84&&!a?.wageUnhappy)?Math.min(3,targetTier+1):targetTier;
 const baseWage=playerTierWage(baseTier);
 if(a?.leaveAtEnd===true){
  return {status:'refuse',requiredBump:99,appliedBump:0,requiredBoost:999,appliedBoost:0,baseTier,offerTier:baseTier,baseWage,offerWage:baseWage,rel,label:'⛔ 已定离队',reason:'该球员已在谈话中定下季末离队，无法强留',tenure:z.tenure,close:z.close};
 }
 const repTrust=s.life?.rep?.trust||0;
 const score=Math.round((z.chance-0.58)*100)+rel*12+(repTrust>=2?6:repTrust<=-2?-10:0);
 let status='willing',requiredBump=0,label='✅ 愿按'+tierLabel(baseTier)+'续约',reason='';
 if(score>=0||(baseTier===1&&score>=-12&&!a?.wageUnhappy)){status='willing';requiredBump=0;label='✅ 愿按'+tierLabel(baseTier)+'续约';}
 else if(score>=-28&&baseTier>1){status='bump';requiredBump=1;label='💰 需提至'+tierLabel(baseTier-1)+'留人';}
 else{status='refuse';requiredBump=99;label='⛔ 决意离队';reason=a?.wageUnhappy?'长期不满薪档且关系受损，暂拒绝续约':'球员对球队前景或更衣室关系不满，暂拒绝续约';}
 const wantsBump=Number(tierBumpInput)>0?1:0;
 const appliedBump=(status==='refuse'||baseTier<=1)?0:wantsBump;
 const offerTier=Math.max(1,baseTier-appliedBump);
 const offerWage=playerTierWage(offerTier);
 return {
  status,requiredBump,appliedBump,
  requiredBoost:requiredBump,appliedBoost:appliedBump,
  baseTier,offerTier,baseWage,offerWage,
  rel,label,reason,tenure:z.tenure,close:z.close,
 };
}

export function preview(s,action,id,bumpOrPts=0,out='',opts={}){
 const ignoreWindow=Boolean(opts?.ignoreWindow);
 const t=club(s),w=s.world,p=w.people[id];
 const staff=['upgrade','replace','retain'].includes(action);
 if(!p||!Object.hasOwn(labels,action)||s.draft.active)return {reason:'申请对象或状态无效'};
 if(s.cover?.length||s.weeks.at(-1).games[0]?.result)return {reason:'比赛日或季末结算阶段暂不能办理'};

 if(staff){
  if(!t.staff.some(m=>m.id===id))return {reason:'该职员已离任'};
  if(action==='retain'&&p.retained===s.season)return {reason:'已确认留任至下赛季'};
  if(action==='upgrade'&&p.level>=10)return {reason:'已达最高水平 10 级'};
  const floor=action==='retain'?80:450+p.level*75;
  const wageDelta=action==='upgrade'?(staffWeeklyWage({level:p.level+1})-staffWeeklyWage(p)):0;
  const afford=canAffordWithWage(s,s.club,floor,wageDelta);
  const reason=afford?'':'当前可自由支配资金不足（需 '+(floor/10).toFixed(1)+' 万，并须预留全季发薪）';
  return {reason,staff:true,offerFee:floor,fee:floor,buyout:0,totalCost:floor,offerWage:0,baseWage:0,wageDelta,willingness:{status:'willing',label:'✅ 一口价办理',requiredBump:0,appliedBump:0,requiredBoost:0,appliedBoost:0},rel:0,myAllies:0,outId:id,other:null,staffBoostNote:'',boardChance:1,sellerChance:null,playerChance:1};
 }

 const isBosman=action==='bosman';
 const outId=(action==='buy'||isBosman)?out:id;
 const inSquad=t.shirts.includes(outId);
 const outPlayer=w.people[outId];
 const a=w.contracts[id],other=a?.club;

 if(!inSquad||p.job!=='player'||(retiring(s,p)&&action!=='sell'))return {reason:'人选无效或即将退役'};
 if(action==='buy'&&!ignoreWindow&&!marketOpen(s))return {reason:'季前夏窗与第 9 轮后冬窗可办理即时转会'};
 if(isBosman&&!ignoreWindow&&!isWinterWindow(s))return {reason:'冬窗（第 9 轮结束后）方可发起下季免签预签'};
 if(isBosman&&(other==null||other===s.club))return {reason:'免签预签仅面向其他俱乐部合同年球员'};
 if(isBosman&&((a?.until??s.season)>s.season||retiring({season:s.season+1},p)))return {reason:'该球员非本季合同到期或下季即将退役'};
 if(isBosman&&(s.preContracts||[]).some(x=>x.id===id))return {reason:'该球员已签下下赛季预签协议'};
 if(isBosman&&(s.preContracts||[]).some(x=>x.toClub===s.club&&x.outId===outId))return {reason:outPlayer.name+'已被指定为另一笔预签的腾位人选'};
 if((action==='buy'||isBosman)&&(other===s.club||(action==='buy'&&other==null&&!w.free.includes(id))||isKeeper(p)!==isKeeper(outPlayer)))return {reason:'请选择相同门将资格的腾位人选'};
 if(action==='buy'&&s.requests.some(r=>r.ok&&(r.out===id||r.id===id&&r.action==='sell')))return {reason:'本季刚离队，不会立即回签'};
 if(action==='keep'&&a?.leaveAtEnd===true)return {reason:'该球员已在谈话中定下季末离队，无法强留'};
 if(action==='keep'&&retiring({season:s.season+1},p))return {reason:'该球员下赛季初即将退役'};
 if(action==='keep'&&a.until>=s.season+2&&!a.wageUnhappy)return {reason:'合约至少还有两个完整赛季，无需急于续约'};

 if(action==='sell'){
  const buyout=buyoutCost(s,id);
  const next=w.free.map(k=>w.people[k]).filter(v=>group(v)===group(p)&&!retiring(s,v)).sort((x,y)=>fairWage(s,x)-fairWage(s,y))[0];
  if(!next)return {reason:'自由市场暂无同位置替补可补齐 18 人名单'};
  const nextWage=fairWage(s,next);
  const oldWage=a?.wageK||0;
  const wageDelta=nextWage-oldWage;
  const afford=canAffordWithWage(s,s.club,buyout,wageDelta);
  const reason=!ignoreWindow&&!marketOpen(s)?'季前夏窗与冬窗方可办理离队':afford?'':'当前可自由支配资金不足以支付全额解约赔偿金（需 '+(buyout/10).toFixed(1)+' 万；建议先挂牌出售给外队免赔且赚转会费进留存专户）';
  return {reason,staff:false,fee:0,offerFee:0,buyout,totalCost:buyout,offerWage:nextWage,baseWage:nextWage,wageDelta,remRounds:contractRemainingRounds(s,id),fillName:next.name,willingness:{status:'willing',label:'解约买断',requiredBump:0,appliedBump:0,requiredBoost:0,appliedBoost:0},rel:rel5(s,id,w.managerId),myAllies:0,outId:id,other:s.club,staffBoostNote:'',boardChance:1,sellerChance:null,playerChance:1};
 }

 if(action==='keep'){
  const will=evalRenewalWillingness(s,p,bumpOrPts);
  const oldWage=a.wageK||0;
  const wageDelta=will.offerWage-oldWage;
  let reason='';
  if(will.status==='refuse')reason=will.reason;
  else if(will.appliedBump<will.requiredBump)reason='需选择跨档合同（'+tierLabel(will.baseTier-1)+'）才可打动球员续约';
  else if(!canAffordWithWage(s,s.club,0,wageDelta))reason='升档涨薪后将突破本季发薪预留红线（绝不欠钱），请先卖人腾薪或向股东申请威望加拨';
  return {reason,staff:false,fee:0,offerFee:0,buyout:0,totalCost:0,baseTier:will.baseTier,offerTier:will.offerTier,offerWage:will.offerWage,baseWage:will.baseWage,wageDelta,willingness:will,rel:will.rel,myAllies:will.close||0,outId:id,other:s.club,staffBoostNote:'',boardChance:1,sellerChance:null,playerChance:will.status==='refuse'?0:1};
 }

 // Buy or Winter Bosman Pre-contract (ZERO signing fee! Strict 3-tier fixed wage!)
 const fee=calcTransferFee(s,p,s.club,{isBosman});
 const buyout=buyoutCost(s,outId,{nextSeason:isBosman});
 const remRounds=contractRemainingRounds(s,outId,{nextSeason:isBosman});
 const will=evalPlayerWillingness(s,p,s.club,bumpOrPts,{isBosman});
 const oldWage=w.contracts[outId]?.wageK||0;
 const wageDelta=isBosman?0:(will.offerWage-oldWage);
 const totalCost=isBosman?0:(fee+buyout);
 const nextSeasonCost=isBosman?buyout:0;

 let reason='';
 if(will.status==='refuse'){
  reason=will.reason;
 }else if(will.appliedBump<will.requiredBump){
  reason='需选择跨档合同（'+tierLabel(will.baseTier-1)+'）才可满足球员加盟意愿';
 }else if(!isBosman&&!canAffordWithWage(s,s.club,totalCost,wageDelta)){
  const needCash=totalCost+Math.max(0,calcPayrollReserve(s,s.club,wageDelta)-calcPayrollReserve(s,s.club));
  reason='当前可自由支配资金不足（本笔共需占用 '+(needCash/10).toFixed(1)+' 万，其中转会费 '+(fee/10).toFixed(1)+' 万 + 解约赔偿 '+(buyout/10).toFixed(1)+' 万；可先挂牌卖人或用威望向股东申请本季加拨）';
 }
 const sellerListed=other!=null&&Array.isArray(club(s,other)?.listed)&&club(s,other).listed.includes(id);
 return {
  reason,isBosman,staff:false,fee,offerFee:fee,buyout,remRounds,totalCost,nextSeasonCost,
  baseTier:will.baseTier,offerTier:will.offerTier,offerWage:will.offerWage,baseWage:will.baseWage,wageDelta,
  willingness:will,rel:will.rel,myAllies:will.myAllies,outId,other,sellerListed,staffBoostNote:will.staffBoostNote,
  priority:1,boardChance:1,sellerChance:other==null||isBosman?null:1,
  playerChance:will.status==='refuse'?0:will.appliedBump>=will.requiredBump?1:0.5,
 };
}

export function requestBoardInject(s,points=0){
 const pv=previewBoardInject(s,points);
 if(pv.reason||pv.amount<=0||pv.points<=0)return {ok:false,reason:pv.reason||'加拨条件无效'};
 const t=ensureClubVault(s,s.club);
 s.points-=pv.points;
 t.boardInjectUsed+=pv.amount;
 creditClubCash(s,s.club,'inject','股东本季威望加拨（威望 '+fmt(pv.points)+' 点）',pv.amount);
 const row={
  id:s.world.managerId,action:'inject',points:pv.points,out:'',window:s.day<0?1:2,day:s.day,
  title:'股东本季威望加拨',ok:true,amount:0,
  detail:'投入 '+fmt(pv.points)+' 点威望说服股东加拨 '+(pv.amount/10).toFixed(1)+' 万进入本季日常余额（剩余加拨额度 '+((t.boardInjectCap-t.boardInjectUsed)/10).toFixed(1)+' 万，季末清零）',
 };
 s.requests.push(row);
 note(s,'inject-'+s.requests.length,row.title,row.detail+'。本季剩余威望 '+fmt(s.points)+' 点。');
 eventLog(s,s.club,'财务',s.world.managerId,'说服股东本季加拨 '+(pv.amount/10).toFixed(1)+' 万');
 return {ok:true,amount:pv.amount,points:pv.points,detail:row.detail,row};
}

export function toggleListing(s,uid){
 if(s.draft?.active)return {ok:false,reason:'请先完成新秀选秀'};
 const t=ensureClubVault(s,s.club),p=s.world.people[uid];
 if(!p||!t.shirts.includes(uid))return {ok:false,reason:'只能挂牌本队一线队球员'};
 if(retiring(s,p))return {ok:false,reason:'即将退役的球员无法挂牌出售'};
 t.listed=t.listed.filter(id=>t.shirts.includes(id));
 const idx=t.listed.indexOf(uid);
 if(idx>=0){
  t.listed.splice(idx,1);
  if(Array.isArray(s.offers))s.offers=s.offers.filter(o=>!(o.kind==='listed'&&o.uid===uid));
  return {ok:true,listed:false,detail:'已将 '+p.name+' 撤出挂牌出售名单'};
 }
 if(t.listed.length>=MAX_LISTED)return {ok:false,reason:'同时最多挂牌 '+MAX_LISTED+' 名球员'};
 t.listed.push(uid);
 return {ok:true,listed:true,detail:'已将 '+p.name+' 挂牌出售（转会窗开启时外队将按真实金库发出报价）'};
}

export function request(s,action,id,boostOrPts=0,out=''){
 if(action==='inject')return requestBoardInject(s,boostOrPts);
 const q=preview(s,action,id,boostOrPts,out);
 if(q.reason)return false;
 const w=s.world,t=ensureClubVault(s,s.club),p=w.people[id];
 const row={id,action,points:0,out,window:s.day<0?1:2,day:s.day,title:labels[action]+' · '+p.name,ok:true,amount:0};
 s.requests.push(row);

 function finish(detail,spentAmt=0){
  row.detail=detail;row.amount=spentAmt;
  if(spentAmt>0)t.spent=(t.spent||0)+spentAmt;
  syncClubEconomyFields(s,s.club);
  note(s,'request-'+s.requests.length,row.title,detail,null,{uid:id});
  eventLog(s,s.club,action==='buy'||action==='bosman'||action==='sell'?'转会':'董事会',id,detail);
  return row;
 }

 // Staff actions (instant deterministic cash payment)
 if(q.staff){
  const cost=q.fee;
  if(!spendClubCash(s,s.club,'staff_ops',row.title,cost).ok)return false;
  if(action==='retain'){
   p.retained=s.season;t.staff[p.role]=p;
   return finish('确认续留至下赛季，支付 '+(cost/10).toFixed(1)+' 万',cost);
  }
  if(action==='upgrade'){
   const oldLvl=p.level;
   p.level=Math.min(10,p.level+1);
   p.fame=(p.fame||30)+4;
   t.staff[p.role]=p;
   memory(s,id,'经俱乐部送往深造进修，'+staffRoles[p.role][0]+'水平升至 '+p.level);
   return finish(p.name+' 完成深造，'+staffRoles[p.role][0]+'水平 '+oldLvl+' → '+p.level+'（花费 '+(cost/10).toFixed(1)+' 万，新周薪 '+(staffWeeklyWage(p)/10).toFixed(1)+' 万）',cost);
  }
  const {cand}=hireFromStaffPool(s,s.club,p.role);
  memory(s,id,'俱乐部调整岗位，由'+cand.name+'接替');
  return finish(cand.name+' 由江湖待聘池接任'+staffRoles[p.role][0]+'（水平 '+cand.level+'），花费 '+(cost/10).toFixed(1)+' 万',cost);
 }

 // Instant one-price renewal (0 signing fee! Strict 3-tier fixed wage!)
 if(action==='keep'){
  const a=w.contracts[id];
  a.until=Math.max(s.season+2,a.until+2);
  a.wageK=q.offerWage;
  a.tier=contractTier(q.offerWage);
  a.signedSeason=s.season;
  delete a.wageUnhappy;delete a.wagePactSeason;
  if(Array.isArray(t.listed))t.listed=t.listed.filter(x=>x!==id);
  memory(s,id,'与'+t.name+'完成续约至第 '+a.until+' 季（'+tierLabel(a.tier)+'）');
  return finish('一口价续约至第 '+a.until+' 季（'+tierLabel(a.tier)+' · 周薪 '+(q.offerWage/10).toFixed(1)+' 万 · 0 签字费）',0);
 }

 // Direct termination with full remaining contract buyout compensation
 if(action==='sell'){
  const next=w.free.map(k=>w.people[k]).filter(v=>group(v)===group(p)&&!retiring(s,v)).sort((x,y)=>fairWage(s,x)-fairWage(s,y))[0];
  if(!next)return false;
  const buyout=q.buyout;
  if(buyout>0&&!spendClubCash(s,s.club,'buyout','解约赔偿 · '+p.name,buyout).ok)return false;
  const salary=fairWage(s,next);
  const oldNum=shirtOf(s,s.club,p.id);
  release(s,p);
  sign(s,s.club,id,next,salary,2,oldNum);
  t.listed=t.listed.filter(x=>x!==id);
  if(s.focusTraining)delete s.focusTraining[id];
  if(Array.isArray(s.offers))s.offers=s.offers.filter(o=>o.uid!==id);
  onPlayerDeparted(s,id);
  memory(s,id,'解约离开'+t.name+'（获剩余合同赔偿 '+(buyout/10).toFixed(1)+' 万）');
  memory(s,next.id,'自由加盟'+t.name+'接替'+p.name);
  pushBuzz(s,{kind:'media',author:'体坛风向标',tag:'转会动态',uid:id,club:s.club,text:'【官宣】'+t.name+'支付 '+(buyout/10).toFixed(1)+' 万解约赔偿金与'+p.name+'分手，免签'+next.name+'补缺。'});
  return finish('已支付全额剩余合同赔偿金 '+(buyout/10).toFixed(1)+' 万解约 '+p.name+'，'+next.name+'（周薪 '+(salary/10).toFixed(1)+' 万）自由加盟补缺',buyout);
 }

 // Winter Bosman Pre-contract (0 transfer fee, 0 signing fee, arrives start of next season!)
 if(action==='bosman'){
  s.preContracts??=[];
  const outPlayer=w.people[out];
  s.preContracts.push({
   id,fromClub:q.other,toClub:s.club,outId:out,wageK:q.offerWage,season:s.season+1,
  });
  if(Array.isArray(s.shortlist))s.shortlist=s.shortlist.filter(x=>x!==id);
  memory(s,id,'冬窗与'+t.name+'签下下赛季免签预签协议（0 转会费）');
  pushBuzz(s,{kind:'media',author:'足坛风向标',tag:'冬窗免签',uid:id,club:s.club,text:'【冬窗抢签】'+t.name+'与'+club(s,q.other).name+'合同年球员'+p.name+'达成下季免签预签协议，0 转会费锁定强援！'});
  if(q.other!=null&&rating(p)>=78)recordRivalryIncident(s,s.club,q.other,'poach_star','第'+s.season+'季冬窗免签挖走核心'+p.name);
  return finish('已与 '+p.name+' 达成下季免签预签（0 转会费 · 新周薪 '+(q.offerWage/10).toFixed(1)+' 万），将于第 '+(s.season+1)+' 季初接替 '+outPlayer.name+(q.nextSeasonCost>0?'（下季初需付 '+outPlayer.name+' 剩余合同赔偿 '+(q.nextSeasonCost/10).toFixed(1)+' 万）':'（合同到期无缝交接，0 赔偿金）'),0);
 }

 // Instant one-price Buy (conserved cash transfer + full buyout compensation for displaced player!)
 const old=w.people[out];
 const fee=q.fee,buyout=q.buyout;
 if(q.other!=null&&fee>0){
  const seller=club(s,q.other);
  if(!transferClubCash(s,s.club,q.other,'引进 '+p.name+'（转会费）','转出 '+p.name+'（卖给'+t.name+'）',fee))return false;
  const sellerNum=shirtOf(s,q.other,id);
  const fill=w.free.map(k=>w.people[k]).filter(v=>group(v)===group(p)&&!retiring(s,v)).sort((x,y)=>rating(y)-rating(x))[0]||scout(s,group(p));
  sign(s,q.other,id,fill,Math.min(w.contracts[id]?.wageK||fairWage(s,fill),fairWage(s,fill)),2,sellerNum);
  const wasListed=(seller.listed||[]).includes(id);
  if(Array.isArray(seller.listed))seller.listed=seller.listed.filter(x=>x!==id);
  if(rating(p)>=78&&!wasListed)recordRivalryIncident(s,s.club,q.other,'poach_star','第'+s.season+'季挖走主力核心'+p.name);
  memory(s,fill.id,'加盟'+seller.name+'接替'+p.name);
  syncClubEconomyFields(s,q.other);
  if(Array.isArray(s.shortlist)&&s.shortlist.includes(fill.id)){
   note(s,'sl-taken-'+s.season+'-'+fill.id,'引援目标动态 · '+fill.name,'你关注清单中的自由球员 '+fill.name+' 已被 '+seller.name+' 签下顶替空缺。',null,{uid:fill.id});
  }
 }
 if(buyout>0&&!spendClubCash(s,s.club,'buyout','解约赔偿 · '+old.name,buyout).ok)return false;
 const oldNum=shirtOf(s,s.club,old.id);
 release(s,old);
 sign(s,s.club,out,p,q.offerWage,3,oldNum);
 t.listed=t.listed.filter(x=>x!==out);
 if(Array.isArray(s.shortlist))s.shortlist=s.shortlist.filter(x=>x!==id);
 if(Array.isArray(s.offers))s.offers=s.offers.filter(o=>o.uid!==out);
 if(s.focusTraining)delete s.focusTraining[out];
 const L=ensureJianghu(s);
 if(L&&!L.everCoached.includes(id))L.everCoached.push(id);
 onPlayerDeparted(s,out);
 onPlayerSigned(s,id);
 memory(s,out,'为'+p.name+'腾出名额解约离队（获赔 '+(buyout/10).toFixed(1)+' 万）',id);
 memory(s,id,q.rel>=1?'念及与主教练的交情降薪加盟'+t.name:'一口价转会加盟'+t.name);
 pushBuzz(s,{kind:'media',author:'足坛风向标',tag:'重磅转会',uid:id,club:s.club,text:'【官宣】'+t.name+(fee>0?'以 '+(fee/10).toFixed(1)+' 万一口价签下':'自由签下')+p.name+'（周薪 '+(q.offerWage/10).toFixed(1)+' 万）！'});
 return finish('一口价签下 '+p.name+'（转会费 '+(fee/10).toFixed(1)+' 万 · 周薪 '+(q.offerWage/10).toFixed(1)+' 万'+(buyout>0?' · 解约赔偿 '+old.name+' '+(buyout/10).toFixed(1)+' 万':' · 0 解约赔偿')+'）',fee+buyout);
}

// Accept an incoming AI transfer bid (listed sale OR giant poaching bid -> 100% real cash, 0 buyout!)
export function acceptOffer(s,offerId){
 if(!marketOpen(s))return {ok:false,reason:'仅在转会窗口开启时可成交报价'};
 const idx=(s.offers||[]).findIndex(o=>o.id===offerId);
 if(idx<0)return {ok:false,reason:'该报价已过期或不存在'};
 const offer=s.offers[idx];
 const w=s.world,t=ensureClubVault(s,s.club),buyer=ensureClubVault(s,offer.buyerClub);
 const p=w.people[offer.uid];
 if(!p||!t.shirts.includes(offer.uid))return {ok:false,reason:'该球员已不在本队名单'};
 // Find who buyer displaces (prefer expiring/lowest-rating same-group player)
 const buyerOuts=roster(s,offer.buyerClub)
  .filter(x=>isKeeper(x)===isKeeper(p))
  .sort((a,b)=>(buyoutCost(s,a.id)-buyoutCost(s,b.id))||(rating(a)-rating(b)));
 const buyerOut=buyerOuts[0];
 if(!buyerOut)return {ok:false,reason:'买方暂无同资格位置可腾出'};
 const buyerBuyout=buyoutCost(s,buyerOut.id);
 const newWage=fairWage(s,p);
 const buyerWageDelta=newWage-(w.contracts[buyerOut.id]?.wageK||0);
 if(!canAffordWithWage(s,offer.buyerClub,offer.fee+buyerBuyout,buyerWageDelta)){
  s.offers.splice(idx,1);
  return {ok:false,reason:buyer.name+' 当前金库资金已变动，无力完成此笔报价（报价已撤回）'};
 }
 // User fills vacant slot with cheapest available matching free agent (0 fee, low wage)
 const fill=w.free.map(k=>w.people[k]).filter(v=>isKeeper(v)===isKeeper(p)&&!retiring(s,v)).sort((x,y)=>fairWage(s,x)-fairWage(s,y))[0]||scout(s,group(p));
 const fillWage=fairWage(s,fill);

 // 100% conserved real club-to-club transfer cashflow!
 if(!transferClubCash(s,offer.buyerClub,s.club,'引进 '+p.name+'（从'+t.name+'）','出售 '+p.name+'（转投'+buyer.name+'）',offer.fee)){
  return {ok:false,reason:'买方现金划转失败'};
 }
 if(buyerBuyout>0)spendClubCash(s,offer.buyerClub,'buyout','解约赔偿 · '+buyerOut.name,buyerBuyout);

 // Move players cleanly maintaining 18-man / 2-GK invariants on BOTH clubs
 const userNum=shirtOf(s,s.club,p.id);
 const buyerNum=shirtOf(s,offer.buyerClub,buyerOut.id);
 sign(s,s.club,p.id,fill,fillWage,2,userNum);
 release(s,buyerOut);
 sign(s,offer.buyerClub,buyerOut.id,p,newWage,3,buyerNum);
 t.listed=t.listed.filter(x=>x!==p.id);
 if(s.focusTraining)delete s.focusTraining[p.id];
 s.offers=s.offers.filter(o=>o.uid!==p.id);
 onPlayerDeparted(s,p.id);
 syncClubEconomyFields(s,s.club);
 syncClubEconomyFields(s,offer.buyerClub);

 memory(s,p.id,'以 '+(offer.fee/10).toFixed(1)+' 万转会费从'+t.name+'加盟'+buyer.name);
 memory(s,fill.id,'自由加盟'+t.name+'接替转出的'+p.name);
 eventLog(s,s.club,'转会',p.id,'以 '+(offer.fee/10).toFixed(1)+' 万出售给'+buyer.name+'，免签'+fill.name+'补缺');
 eventLog(s,offer.buyerClub,'转会',p.id,'以 '+(offer.fee/10).toFixed(1)+' 万从'+t.name+'签下'+p.name);
 pushBuzz(s,{kind:'media',author:'足坛风向标',tag:offer.kind==='poach'?'豪门挖角成交':'挂牌套现',uid:p.id,club:offer.buyerClub,text:'【官宣】'+buyer.name+'豪掷 '+(offer.fee/10).toFixed(1)+' 万从'+t.name+'挖走'+p.name+'，'+t.name+'金库大笔进账并腾出高薪空间！'});
 return {ok:true,fee:offer.fee,detail:'已以 '+(offer.fee/10).toFixed(1)+' 万将 '+p.name+' 出售给 '+buyer.name+'（0 赔偿金 · 真实入账金库），'+fill.name+' 自由加盟补缺'};
}

export function rejectOffer(s,offerId){
 const idx=(s.offers||[]).findIndex(o=>o.id===offerId);
 if(idx<0)return {ok:false,reason:'该报价已不存在'};
 const offer=s.offers[idx];
 s.offers.splice(idx,1);
 const p=s.world.people[offer.uid],buyer=club(s,offer.buyerClub),t=club(s);
 let moodNote='';
 if(offer.kind==='poach'&&p&&buyer&&buyer.target<t.target&&p.aim>=3){
  const cur=bond(s,p.id,s.world.managerId);
  link(s,p.id,s.world.managerId,Math.max(-20,-cur),'强硬拒绝'+buyer.name+'重金挖角');
  moodNote='；'+p.name+'渴望争冠，对被拦下豪门邀约略感遗憾（交情 −1）';
 }
 return {ok:true,detail:'已拒绝 '+buyer.name+' 对 '+p.name+' 的 '+(offer.fee/10).toFixed(1)+' 万报价'+moodNote};
}

// Execute winter Bosman pre-contracts cleanly at start of next season BEFORE draft queue!
export function applySeasonPreContracts(s,previous){
 const list=Array.isArray(previous?.preContracts)?previous.preContracts:[];
 if(!list.length)return [];
 const w=s.world,done=[];
 for(const pc of list){
  if(pc.season!==s.season)continue;
  const p=w.people[pc.id],outP=w.people[pc.outId];
  const toT=ensureClubVault(s,pc.toClub);
  const fromT=pc.fromClub!=null?ensureClubVault(s,pc.fromClub):null;
  if(!p||!outP||!toT||!toT.shirts.includes(pc.outId))continue;
  if(retiring(s,p)||isKeeper(p)!==isKeeper(outP))continue;
  const a=w.contracts[pc.id];
  // Only execute if player actually expired (still on fromClub or already in free market)
  if(a?.club!=null&&a.club!==pc.fromClub)continue;
  // Compute remaining buyout of outP in the NEW season (0 if outP is expiring/retiring!)
  const outA=w.contracts[pc.outId];
  const outRet=retiring(s,outP);
  const outNaturallyLeaving=!outA||outA.leaveAtEnd||outRet||outA.until<s.season;
  const buyout=outNaturallyLeaving?0:Math.max(0,(outA.until-s.season+1)*18*(outA.wageK||0));
  if(buyout>0&&!canAffordWithWage(s,pc.toClub,buyout,0)){
   if(pc.toClub===s.club){
    note(s,'bosman-cancel-'+pc.id,'免签预签取消 · '+p.name,'新赛季初金库不足以支付 '+outP.name+' 剩余合同赔偿金 '+(buyout/10).toFixed(1)+' 万，'+p.name+' 的免签预签协议已作废。',null,{uid:pc.id});
   }
   continue;
  }
  if(buyout>0)spendClubCash(s,pc.toClub,'buyout','免签腾位解约赔偿 · '+outP.name,buyout);
  // If p is still on fromClub, swap with an expiring placeholder so fromClub drafts naturally!
  if(fromT&&fromT.shirts.includes(pc.id)){
   const fNum=shirtOf(s,pc.fromClub,pc.id);
   const temp=w.free.map(k=>w.people[k]).find(v=>isKeeper(v)===isKeeper(p)&&!retiring(s,v))||scout(s,group(p));
   sign(s,pc.fromClub,pc.id,temp,fairWage(s,temp),1,fNum);
   w.contracts[temp.id].since=s.season-1;
   w.contracts[temp.id].until=s.season-1;
   w.contracts[temp.id].leaveAtEnd=true;
  }
  const toNum=shirtOf(s,pc.toClub,pc.outId);
  release(s,outP,outRet);
  sign(s,pc.toClub,pc.outId,p,pc.wageK||fairWage(s,p),3,toNum);
  if(outRet)transitionRetiringPlayer(s,outP,pc.toClub);
  if(pc.toClub===s.club){
   const L=ensureJianghu(s);
   if(L&&!L.everCoached.includes(pc.id))L.everCoached.push(pc.id);
   onPlayerSigned(s,pc.id);
   note(s,'bosman-arr-'+pc.id,'免签强援报到 · '+p.name,p.name+' 已按冬窗免签预签协议正式加盟'+toT.name+'（0 转会费 · 周薪 '+((pc.wageK||fairWage(s,p))/10).toFixed(1)+' 万），接替 '+outP.name+(buyout>0?'（支付剩余合同赔偿 '+(buyout/10).toFixed(1)+' 万）':'（0 赔偿金无缝交接）')+'。',null,{uid:pc.id});
  }
  memory(s,pc.id,'合同到期免签加盟'+toT.name);
  eventLog(s,pc.toClub,'免签',pc.id,'合同到期 0 转会费加盟，接替'+outP.name);
  syncClubEconomyFields(s,pc.toClub);
  done.push(pc);
 }
 return done;
}

// =========================================================================
// V7.9 Restrained Star Wage-Tier Ambition Mechanic
// Keeps low-wage wonderkid fun intact (1-season protection + ignores minor 1-tier bench bump)
// while preventing infinite Tier-3 superstar hoarding in late game!
// =========================================================================
export function findWageAskCandidate(s,clubId=s.club){
 const w=s.world,t=club(s,clubId);
 if(!t)return null;
 const cands=[];
 for(const uid of t.shirts){
  const p=w.people[uid],a=w.contracts[uid];
  if(!p||!a||retiring({season:s.season+1},p)||a.leaveAtEnd)continue;
  // 1 full season protection after signing/upgrading
  const signedAt=a.signedSeason??a.since??1;
  if(s.season-signedAt<1)continue;
  if(a.wagePactSeason===s.season||a.wageAskSeason===s.season)continue;
  const curTier=contractTier(a.wageK);
  const wantTier=playerTargetTier(p);
  if(curTier<=wantTier)continue;
  const r=rating(p);
  const recentHonor=(p.honours||[]).some(h=>h.season>=s.season-1);
  // Trigger ONLY on severe 2-tier underpay (Tier 3 -> Tier 1) OR Tier-2 superstar (>=80 or award/Best XI)!
  const severeJump=curTier===3&&wantTier===1;
  const superstarJump=curTier===2&&wantTier===1&&(r>=80||recentHonor);
  if(!severeJump&&!superstarJump)continue;
  cands.push({uid,p,a,curTier,wantTier,rating:r,severeJump});
 }
 cands.sort((x,y)=>(Number(y.severeJump)-Number(x.severeJump))||(y.rating-x.rating));
 return cands[0]||null;
}

export function promptWageAsk(s,timing='winter',rows=null){
 const cand=findWageAskCandidate(s,s.club);
 if(!cand)return null;
 const {uid,p,a,curTier,wantTier}=cand;
 const wantWage=playerTierWage(wantTier);
 const id='wage-ask-'+s.season+'-'+timing+'-'+uid;
 if(s.inbox.some(m=>m.id===id))return null;
 a.wageAskSeason=s.season;
 const myPlace=Array.isArray(rows)?(rows.findIndex(r=>r.club===s.club)+1):5;
 const rel=rel5(s,uid,s.world.managerId);
 const canSoothe=rel>=1||myPlace<=3;
 const choices=[
  ['upgrade','当场提档续约：升至「'+tierLabel(wantTier)+'（'+(wantWage/10).toFixed(0)+' 万/轮）」并延签 2 季（0 签字费 · 交情 +1）'],
  ['soothe','诚恳安抚：以交情/争冠前景稳住本季（'+(canSoothe?'当前交情/排名达标，可先按原薪拼完本季':'当前交情与排名偏弱，安抚可能收效有限')+'）'],
  ['hold','按原合同执行，暂不涨薪（交情 −1，球员将挂「渴望加薪」不满标记）'],
 ];
 const body=p.name+'（评分 '+rating(p)+' · 当前持 '+tierLabel(curTier)+' '+(a.wageK/10).toFixed(0)+' 万/轮合同）已成长为球队绝对核心，希望获得与其身价匹配的「'+tierLabel(wantTier)+'（'+(wantWage/10).toFixed(0)+' 万/轮）」合同。';
 s.inbox.unshift({
  day:s.day,id,story:'wage_ask',read:false,uid,wantTier,wantWage,canSoothe,choices,
  title:'核心薪档诉求 · '+p.name+'渴望匹配身价',
  body,
 });
 return id;
}

export function resolveWageAsk(s,item,key){
 const w=s.world,t=ensureClubVault(s,s.club);
 const uid=item.uid,p=w.people[uid],a=w.contracts[uid];
 if(!p||!a||!t.shirts.includes(uid)){
  item.resolution='该球员已不在本队名单，诉求自动关闭。';
  return true;
 }
 const wantTier=item.wantTier||1,wantWage=item.wantWage||playerTierWage(wantTier);
 if(key==='upgrade'){
  const wageDelta=wantWage-(a.wageK||0);
  if(!canAffordWithWage(s,s.club,0,wageDelta)){
   // Graceful fallback: cannot violate zero-debt payroll reserve -> mark unhappy & inform coach
   a.wageUnhappy=true;
   link(s,uid,w.managerId,-10,'球队发薪空间紧张，未能当场兑现提档加薪');
   item.resolution='当前本季发薪预留已逼近红线（绝不欠钱），暂无法直接升至'+tierLabel(wantTier)+'。可先挂牌腾薪或在董事会用威望申请加拨后再在球员档案为其续约；'+p.name+'暂感失落（交情 −1，挂「渴望加薪」标记）。';
   return true;
  }
  a.wageK=wantWage;
  a.tier=wantTier;
  a.until=Math.max(s.season+2,a.until+1);
  a.signedSeason=s.season;
  delete a.wageUnhappy;delete a.wagePactSeason;
  link(s,uid,w.managerId,14,'俱乐部主动提档加薪至'+tierLabel(wantTier));
  syncClubEconomyFields(s,s.club);
  memory(s,uid,'凭出色表现获'+t.name+'提档至'+tierLabel(wantTier)+'（'+(wantWage/10).toFixed(0)+' 万/轮）');
  eventLog(s,s.club,'续约',uid,'提档升至'+tierLabel(wantTier)+'并延签至第 '+a.until+' 季');
  item.resolution='已当场将 '+p.name+' 提档至「'+tierLabel(wantTier)+'（'+(wantWage/10).toFixed(0)+' 万/轮）」并延签至第 '+a.until+' 季（0 签字费 · 交情 +1），核心彻底稳住！';
  return true;
 }
 if(key==='soothe'){
  if(item.canSoothe){
   a.wagePactSeason=s.season;
   delete a.wageUnhappy;
   memory(s,uid,'主帅诚恳安抚后同意先按原合同全力踢完本季');
   item.resolution='你以交情与球队争冠前景诚恳安抚了 '+p.name+'，他点头同意先按原薪拼完本季（本季不再闹加薪）。';
  }else{
   a.wageUnhappy=true;
   link(s,uid,w.managerId,-12,'画饼安抚未能打动渴望匹配身价的核心');
   item.resolution='目前交情与球队排名尚不足以服众，'+p.name+'对暂缓涨薪感到失落（交情 −1，挂「渴望加薪」标记，若持续无视可能吸引豪门挖角或到期拒续）。';
  }
  return true;
 }
 // hold
 a.wageUnhappy=true;
 link(s,uid,w.managerId,-16,'俱乐部坚持按原低档合同执行，拒绝涨薪');
 memory(s,uid,'加薪诉求被拒，对当前薪档产生不满');
 item.resolution='你坚持按原合同执行。'+p.name+'心生不满（交情 −1，挂「渴望加薪」标记）；若后续持续无视，外队豪门将趁机发来挖角报价，到期也更可能拒绝续约。';
 return true;
}

// =========================================================================
// V8.1 Relegation Core Retention / Loyalty Pact (after dropping a division)
// =========================================================================
export function promptRelegationPacts(s){
 const w=s.world,t=ensureClubVault(s,s.club);
 if(!t||!s.relegatedThisSeason)return [];
 const newDiv=divOfClub(s,s.club);
 const highTierCut=newDiv>=2?2:1; // Div 1 checks Tier 1 (15w); Div 2 checks Tier 1 & 2 (15w/7w)
 const highCores=roster(s,s.club)
  .filter(p=>{
   const a=w.contracts[p.id];
   return a&&!retiring(s,p)&&!a.leaveAtEnd&&contractTier(a.wageK)<=highTierCut;
  })
  .sort((a,b)=>rating(b)-rating(a));
 if(!highCores.length)return [];
 const created=[];

 // 1. Loyal core (+2 bond >= 80): volunteers to take a 1-tier pay cut to stay and fight back!
 const loyal=highCores.find(p=>rel5(s,p.id,w.managerId)>=2);
 if(loyal){
  const a=w.contracts[loyal.id];
  const curTier=contractTier(a.wageK);
  const cutTier=Math.min(3,curTier+1);
  const cutWage=playerTierWage(cutTier);
  const id='rel-loyal-'+s.season+'-'+loyal.id;
  if(!s.inbox.some(m=>m.id===id)){
   s.inbox.unshift({
    day:s.day,id,story:'relegation_pact',kind:'loyal',uid:loyal.id,cutTier,cutWage,read:false,
    title:'患难见真情 · '+loyal.name+'主动请缨降薪留队',
    body:'球队降入'+divLabel(newDiv)+'后商业大盘缩水，'+loyal.name+'（当前'+tierLabel(curTier)+' '+(a.wageK/10).toFixed(0)+' 万/轮，与你交情 +2）主动敲开办公室门：“教练，降级不是终点！只要您还带着球队，我愿自降一档薪水至「'+tierLabel(cutTier)+'（'+(cutWage/10).toFixed(0)+' 万/轮）」，陪您把球队重新杀回上级联赛！”',
    choices:[
     ['accept_cut','感动接纳：降一档至「'+tierLabel(cutTier)+'（'+(cutWage/10).toFixed(0)+' 万/轮）」并肩冲级（立刻减薪 · 交情 +1）'],
     ['keep_full','谢绝好意：按原合同照常发薪（守信口碑 +1 · 薪资照旧）'],
    ],
   });
   created.push(id);
  }
 }

 // 2. Ambitious / non-loyal high-wage core: asks to be listed for a higher-tier move
 const rest=highCores.find(p=>p.id!==loyal?.id&&rel5(s,p.id,w.managerId)<2);
 if(rest){
  const a=w.contracts[rest.id];
  const id='rel-exit-'+s.season+'-'+rest.id;
  if(!s.inbox.some(m=>m.id===id)){
   s.inbox.unshift({
    day:s.day,id,story:'relegation_pact',kind:'exit',uid:rest.id,read:false,
    title:'降级去留抉择 · '+rest.name+'希望挂牌寻求顶级舞台',
    body:'降入'+divLabel(newDiv)+'后，队内高薪核心 '+rest.name+'（评分 '+rating(rest)+' · '+tierLabel(contractTier(a.wageK))+' '+(a.wageK/10).toFixed(0)+' 万/轮）向你坦诚：“我想继续在更高级别踢球，且俱乐部大盘缩水后我的高薪也是负担。若您同意将我挂牌，既能帮球队套现一笔可跨季留存的转会费，我也好聚好散。”',
    choices:[
     ['list_sell','顺水推舟：将其加入挂牌出售（保住交情 · 夏窗即收外队真金报价且免解约赔付）'],
     ['force_stay','强留带队冲级：拒绝挂牌，靠他降维打击（交情 −1 · 继续承担高薪）'],
    ],
   });
   created.push(id);
  }
 }
 return created;
}

export function resolveRelegationPact(s,item,key){
 const w=s.world,t=ensureClubVault(s,s.club);
 const uid=item.uid,p=w.people[uid],a=w.contracts[uid];
 if(!p||!a||!t.shirts.includes(uid)){
  item.resolution='该球员已不在本队名单，事项自动关闭。';
  return true;
 }
 if(item.kind==='loyal'){
  if(key==='accept_cut'){
   a.wageK=item.cutWage;
   a.tier=item.cutTier;
   a.signedSeason=s.season;
   delete a.wageUnhappy;delete a.wagePactSeason;
   link(s,uid,w.managerId,10,'降级后主动降档薪水共克时艰');
   syncClubEconomyFields(s,s.club);
   memory(s,uid,'球队降级后主动降薪至'+tierLabel(item.cutTier)+'，留队陪伴主帅重返顶级联赛');
   eventLog(s,s.club,'忠臣',uid,'降级后主动降薪至'+tierLabel(item.cutTier)+'留队共患难');
   pushBuzz(s,{kind:'squad',author:p.name,tag:t.name+' · 患难忠臣',uid,club:s.club,text:'球队一时低谷算什么？降薪我也跟教练干到底，咱们下赛季一起杀回去！'});
   item.resolution='已接纳 '+p.name+' 的赤诚：周薪立即降至「'+tierLabel(item.cutTier)+'（'+(item.cutWage/10).toFixed(0)+' 万/轮）」，大幅缓解次级联赛薪资压力，更衣室士气大振！';
  }else{
   if(s.life?.rep)s.life.rep.trust=clamp((s.life.rep.trust||0)+1,-10,10);
   link(s,uid,w.managerId,8,'主帅谢绝降薪坚持履行原合同');
   item.resolution='你拍着 '+p.name+' 的肩膀谢绝了降薪，坚持按原合同照常履约（口碑·守信 +1），全队更加敬服你的担当。';
  }
  return true;
 }
 // exit kind
 if(key==='list_sell'){
  t.listed=(t.listed||[]).filter(x=>t.shirts.includes(x));
  if(!t.listed.includes(uid)){
   if(t.listed.length>=MAX_LISTED)t.listed.pop();
   t.listed.push(uid);
  }
  memory(s,uid,'降级后与俱乐部达成体面分手协议，进入挂牌出售名单');
  eventLog(s,s.club,'挂牌',uid,'降级重整，同意挂牌出售换取重建资金');
  item.resolution='已将 '+p.name+' 列入挂牌出售名单（不伤交情）；请前往「转会与俱乐部 → 引援市场」查收高级别球队的真实现金报价，套现转会费将直接进入跨季卖人留存！';
 }else{
  a.wageUnhappy=true;
  link(s,uid,w.managerId,-14,'降级后强留核心拒绝挂牌');
  memory(s,uid,'降级后提出挂牌离队被主帅强硬挽留');
  item.resolution='你强硬留下 '+p.name+' 作为冲级王牌（交情 −1，暂挂「渴望加薪/离队情绪」），他虽有遗憾，但仍会在新赛季登场出力。';
 }
 return true;
}
