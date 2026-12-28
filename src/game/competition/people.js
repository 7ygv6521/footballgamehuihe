import {clamp,random,hash,eventLog,roster,club,friends,bond,rating,years,memory,link,retiring,note} from './talent.js';
import {powerRank,remember} from './honours.js';
import {ensureJianghuWorld,hireFromStaffPool,retireDisplacedCoach,pickNewHeadCoach} from './legends.js';
import {
 INIT_HEAT,openingClubCash,calcBoardInjectCap,clubWeeklyPayroll,syncClubEconomyFields,
 clubBasePoolFixed,settleSeasonFiscalClose,computeMidPoolWeights,allocateMidPool,
 LEAGUE_MID_POOL,MAX_SALES_CARRY,
} from './economy.js';
import {
 DIV_SIZE,divOfClub,myDivOf,divPoolCfg,divLabel,allocateDivisionBasePools,
} from './pyramid.js';
export const staffRoles=[['助教','提供适合本轮的首发建议，水平越高越能兼顾体能和位置'],['转会主管','协助洽谈转会与压价（人脉匹配可享买人折价或卖人抬价，全联盟名单默认公开）'],['培养师','提升全队每场实战成长进度涨速，年轻球员与重点培养受益更明显'],['队医','疲惫球员更容易在休整事件中恢复，并减缓老将身体下滑'],['体能教练','降低连续作战后出现额外疲劳的风险，并协助延长老将巅峰']];
export function staffMember(s,c,i,level){
 const id='staff-'+c+'-'+i+'-'+s.season+'-'+(s.requests?.length||0),h=hash(id+s.world.seed);
 const names=new Set(Object.values(s.world.people).map(p=>p.name));
 let name;
 for(let n=0;!name||names.has(name);n++){
  const k=h+n;
  name='徐吕吴殷谢郑陈童马刘杜钱沈周齐魏韩宋秦姜罗冯曹彭'[k%24]+['立','雨新','韦','琪','康','舟','毅','天宇','雨','乐','妍','向北','小松','文博','志远','成蹊'][Math.floor(k/24)%16]+(n>=384?String(n):'');
 }
 const p={id,name,level,role:i,job:'staff',club:c,origin:'pro',formerClubs:[],trait:i===1?'network':'academy',honours:[],fame:26+level*5,life:[]};
 s.world.people[id]=p;
 return p;
}
export const clubBasePool=heat=>Math.max(16000,1500+clamp(Number(heat)||60,25,100)*480);
export function setup(s,t){
 const div=divOfClub(s,t.id);
 const cfg=divPoolCfg(div);
 const initLvlBase=div===0?2:div===1?2:1;
 if(!t.staff.length)t.staff=staffRoles.map((_,i)=>staffMember(s,t.id,i,initLvlBase+hash(t.id+'s'+i+s.world.seed)%(div===2?2:3)));
 if(s.season>1)ensureJianghuWorld(s);
 t.staff=t.staff.map((m,i)=>{
  const current=s.world.people[m.id]||m;
  if(s.season===1||current.retained===s.season-1||random(s,'staff-turn/'+m.id)()>.17)return current;
  const {cand}=hireFromStaffPool(s,t.id,i);
  eventLog(s,t.id,'职员',cand.id,staffRoles[i][0]+' '+current.name+' 合约期满离任，由'+cand.name+'接任');
  return cand;
 });
 t.fanHeat=clamp(Number.isInteger(t.fanHeat)?t.fanHeat:(INIT_HEAT[t.id]??cfg.heatTarget),25,100);
 t.boardFactor=clamp(Number.isInteger(t.boardFactor)?t.boardFactor:100,80,125);
 t.basePool=clubBasePoolFixed(t,div);
 // V7.9/V8.1 Fiscal-Year Closeout: unspent seasonal opCash returns to shareholders (0 carryover);
 // transfer salesCash carries over up to MAX_SALES_CARRY (2,500 万) uniformly across all 3 tiers!
 if(s.season>1){
  settleSeasonFiscalClose(s,t.id);
 }else{
  t.opCash=0;
  t.salesCash=0;
  t.cash=0;
  t.balance=0;
  t.basePaid=0;
  t.midPaid=0;
 }
 t.boardInjectCap=calcBoardInjectCap(t.fanHeat,t.boardFactor,div);
 t.boardInjectUsed=0;
 t.listed=(Array.isArray(t.listed)?t.listed:[]).filter(id=>t.shirts.includes(id)).slice(0,4);
 t.wageBill=clubWeeklyPayroll(s,t.id)*18;
 t.spent=0;
 t.sponsorEarned=0;
 t.stylePoints=0;
 t.seasonHonorsCount=0;
 syncClubEconomyFields(s,t.id);
 if(s.season===1&&!Number.isInteger(t.cohesion))t.cohesion=58;
 else if(s.season>1)t.cohesion=clamp(Math.round(52+((Number.isInteger(t.cohesion)?t.cohesion:58)-52)*0.55),38,74);
 else t.cohesion=clamp(t.cohesion,0,100);
}
export function stay(s,p,c){
 const t=club(s,c),a=s.world.contracts[p.id];
 const tenure=s.season-a.since,close=friends(s,p.id,c).length,relation=bond(s,p.id,t.boss);
 const appeal=(5-t.target)*(p.aim-2)*.022;
 const unhappyPenalty=a.wageUnhappy?-0.45:0;
 return {tenure,close,relation,chance:clamp(.65+.04*Math.min(6,tenure)+.07*close+.006*(relation-50)+appeal+unhappyPenalty,.08,.98)};
}
export function teamCare(s,c,ids){
 for(const id of ids){
  const p=s.world.people[id];if(!p||p.debut)continue;
  p.debut=s.season;memory(s,id,'首次代表'+club(s,c).name+'出战本生涯的正式比赛');
 }
}
export function seasonEnd(s,rows,cupChamp=null,allRows=null){
 const all=s.world.clubs;
 const hasPyramid=all.length>DIV_SIZE&&Array.isArray(allRows)&&allRows.length===3;
 const divTables=hasPyramid?allRows:[rows];
 const dismissed=new Set();
 const placeMap=new Map();

 // 1. Coach dismissals & heat/boardFactor settlement across ALL divisions
 for(let d=0;d<divTables.length;d++){
  const tb=divTables[d];
  const cfg=divPoolCfg(d);
  for(const [i,r] of tb.entries()){
   const c=r.club,t=all[c],place=i+1;
   placeMap.set(c,place);
   if(t.id!==s.club&&place>=t.target+3&&random(s,'dismiss'+c)()<=.55){
    const old=s.world.people[t.boss];
    retireDisplacedCoach(s,old.id,t.id);
    const nextCoach=pickNewHeadCoach(s,t.id,'dismiss'+c);
    dismissed.add(t.id);
    t.cohesion=Math.min(t.cohesion??58,46);delete t.lastFormation;delete t.lastStarters;
    s.world.changes.push({season:s.season,c:t.id,prior:old.id,name:old.name,detail:t.name+' 由'+nextCoach.name+'接替'+old.name});
    s.world.changes=s.world.changes.slice(-30);
    eventLog(s,t.id,'换帅',nextCoach.id,divLabel(d)+'第 '+place+' 名，'+nextCoach.name+' 接替 '+old.name);
   }
   const met=place<=t.target,gap=t.target-place;
   const nextFactor=met
    ?clamp(108+Math.max(0,gap)*3+(cupChamp===c?5:0),105,122)
    :clamp(90-Math.max(0,-gap-1)*3+(cupChamp===c?8:0),82,96);
   const heatBefore=Number.isInteger(t.fanHeat)?t.fanHeat:cfg.heatTarget;
   const cooling=-Math.round((heatBefore-cfg.heatTarget)*0.22);
   const promoBonus=hasPyramid&&d>0&&place<=2?5:0;
   const relPen=hasPyramid&&d<2&&place>=9?-6:0;
   const heatDelta=Math.round((5.5-place)*1.4)
    +cooling
    +(r.gf>=28?2:r.gf<=14?-2:0)
    +(roster(s,c).some(p=>rating(p)>=(d===0?82:d===1?73:65))?1:0)
    +(cupChamp===c?3:0)
    +(t.sponsor==='glory'&&(place<=3||cupChamp===c)?6:0)
    +promoBonus+relPen;
   const heatAfter=clamp(heatBefore+heatDelta,28,98);
   t.fanHeat=heatAfter;
   t.boardFactor=nextFactor;
   t._tmpAssess={div:d,place,target:t.target,met,heatBefore,heatAfter,heatDelta:heatAfter-heatBefore,nextFactor};
  }
 }

 // 2. Compute Pure 2-Up / 2-Down Promotion & Relegation Movements!
 const nextDivOf=new Map(all.map(t=>[t.id,divOfClub(s,t.id)]));
 if(hasPyramid){
  const promotedTo0=divTables[1].slice(0,2).map(r=>r.club);
  const relegatedTo1=divTables[0].slice(8,10).map(r=>r.club);
  const promotedTo1=divTables[2].slice(0,2).map(r=>r.club);
  const relegatedTo2=divTables[1].slice(8,10).map(r=>r.club);
  for(const c of promotedTo0)nextDivOf.set(c,0);
  for(const c of relegatedTo1)nextDivOf.set(c,1);
  for(const c of promotedTo1)nextDivOf.set(c,1);
  for(const c of relegatedTo2)nextDivOf.set(c,2);
  s.seasonMovements={promotedTo0,relegatedTo1,promotedTo1,relegatedTo2};
 }else{
  s.seasonMovements=null;
 }

 // 3. Re-slice next season's conserved Fixed Base + Mid Pools for each post-movement division!
 const mode=s.world.mode||'tiered';
 const divs=hasPyramid?[0,1,2]:[0];
 for(const d of divs){
  const cfg=divPoolCfg(d);
  const nextClubs=all.filter(t=>nextDivOf.get(t.id)===d);
  const nextBaseMap=allocateDivisionBasePools(nextClubs,d,mode);
  // Compute mid-pool weights for the 10 clubs that will inhabit division d next season
  const weights=nextClubs.map(t=>{
   const a=t._tmpAssess;
   const prevDiv=a?.div??d;
   // Promoted newcomers start with mid-low weight (~7th); relegated clubs keep higher heritage weight (~3rd)
   const effPlace=prevDiv>d?7:prevDiv<d?3:(a?.place??5);
   const rankW=Math.round(165-(effPlace-1)*12.5);
   const heatW=Math.round((t.fanHeat??cfg.heatTarget)*0.75);
   const starCut=d===0?79:d===1?71:63;
   const stars=t.shirts.filter(id=>s.world.people[id]&&rating(s.world.people[id])>=starCut).length;
   const starW=Math.min(28,stars*5);
   const cupW=cupChamp===t.id?32:0;
   let sponsorW=0;
   if(t.sponsor==='steady')sponsorW=10;
   else if(t.sponsor==='style')sponsorW=Math.min(30,(t.stylePoints||0)*3);
   else if(t.sponsor==='glory')sponsorW=((a?.place??10)<=3||cupChamp===t.id)?42:-12;
   const honorsW=Math.min(18,(t.seasonHonorsCount||0)*5);
   return Math.max(20,rankW+heatW+starW+cupW+sponsorW+honorsW);
  });
  const allocs=allocateMidPool(weights,d);
  nextClubs.forEach((t,idx)=>{
   const a=t._tmpAssess||{div:d,place:5,target:5,met:true,heatBefore:60,heatAfter:60,heatDelta:0,nextFactor:100};
   const oldCfg=divPoolCfg(a.div);
   const midBefore=t.midPool||Math.round(oldCfg.mid/10);
   const midNext=allocs[idx];
   const baseNext=nextBaseMap.get(t.id);
   t.nextMidPool=midNext;
   const nextInjectCap=calcBoardInjectCap(t.fanHeat,t.boardFactor,d);
   const carrySales=Math.min(t.salesCash||0,MAX_SALES_CARRY);
   const excessSales=Math.max(0,(t.salesCash||0)-MAX_SALES_CARRY);
   const clearedOp=Math.max(0,t.opCash||0);
   t.lastAssessment={
    season:s.season,div:a.div,nextDiv:d,place:a.place,target:a.target,met:a.met,
    heatBefore:a.heatBefore,heatAfter:a.heatAfter,heatDelta:a.heatDelta,
    nextFactor:a.nextFactor,nextInjectCap,
    basePool:baseNext,
    midBefore,midNext,
    midShareBefore:Math.round(midBefore*1000/oldCfg.mid)/10,
    midShareNext:Math.round(midNext*1000/cfg.mid)/10,
    clearedOp,carrySales,excessSales,
    sponsorEarned:t.sponsorEarned||0,endingCash:t.cash||0,
   };
   delete t._tmpAssess;
  });
 }

 const self=s.club,myT=all[self];
 const myDiv=myDivOf(s);
 const myNextDiv=nextDivOf.get(self)??myDiv;
 const myMovement=myNextDiv<myDiv?'promoted':myNextDiv>myDiv?'relegated':'stayed';
 const myPlace=rows.findIndex(r=>r.club===self)+1;
 const wonLeague=rows[0].club===self,wonCup=cupChamp===self;
 const as=myT.lastAssessment;

 // Push promotion milestone & celebratory/relegation ceremony card!
 if(myMovement==='promoted'){
  const promoTag=myNextDiv===0?'冲超成功':'冲甲成功';
  remember(s,'promote',divLabel(myDiv)+'第 '+myPlace+' 名，率'+myT.name+promoTag+'升入'+divLabel(myNextDiv));
  (s.ceremonies??=[]).unshift({
   id:'promo-'+s.season,kind:'promotion',season:s.season,club:self,
   fromDiv:myDiv,toDiv:myNextDiv,place:myPlace,
   nextPool:(as.basePool||0)+(as.midNext||0),
   headline:myT.name+'以'+divLabel(myDiv)+'第 '+myPlace+' 名直接升入'+divLabel(myNextDiv)+'！下季固定商业大盘跃升至 '+(((as.basePool||0)+(as.midNext||0))/10).toFixed(0)+' 万！',
  });
 }else if(myMovement==='relegated'){
  (s.ceremonies??=[]).unshift({
   id:'releg-'+s.season,kind:'relegation',season:s.season,club:self,
   fromDiv:myDiv,toDiv:myNextDiv,place:myPlace,
   nextPool:(as.basePool||0)+(as.midNext||0),
   headline:myT.name+'位列'+divLabel(myDiv)+'第 '+myPlace+' 名，下季将降入'+divLabel(myNextDiv)+'。董事会绝不炒你鱿鱼，下季可继续卧薪尝胆、携手忠臣重整旗鼓杀回来！',
  });
 }

 const makeOffer=(cid,reason)=>({
  club:cid,reason,
  div:nextDivOf.get(cid)??divOfClub(s,cid),
  rank:placeMap.get(cid)||5,
  power:powerRank(s,cid),
  fanHeat:all[cid].fanHeat,
  budget:(all[cid].lastAssessment?.basePool||clubBasePoolFixed(all[cid],nextDivOf.get(cid)))+(all[cid].nextMidPool||all[cid].midPool||12000),
 });
 const midDiff=as.midNext-as.midBefore;
 const moveBanner=myMovement==='promoted'
  ?'🎉 恭喜！本队已直接升入'+divLabel(myNextDiv)+'（下季商业大盘跃升至 '+((as.basePool+as.midNext)/10).toFixed(0)+' 万）！'
  :myMovement==='relegated'
   ?'本队不幸降入'+divLabel(myNextDiv)+'（下季商业大盘调整为 '+((as.basePool+as.midNext)/10).toFixed(0)+' 万），但董事会继续信任你带队重整（新赛季夏窗将触发高薪核心去留与忠臣降薪抉择）。'
   :'';
 const heatText='球市热度 '+as.heatBefore+' → '+as.heatAfter+'（'+(as.heatDelta>=0?'+':'')+as.heatDelta+'），下季'+divLabel(myNextDiv)+'中间盘份额 '+as.midShareNext+'%（'+(as.midNext/10).toFixed(0)+' 万，较本季 '+(midDiff>=0?'+':'')+(midDiff/10).toFixed(0)+' 万），下季固定大盘合计 '+((as.basePool+as.midNext)/10).toFixed(0)+' 万，股东威望加拨池 '+(as.nextInjectCap/10).toFixed(0)+' 万。';
 const closeNote='财年结账：本季日常未用余额 '+(as.clearedOp/10).toFixed(1)+' 万将上缴股东清零（绝不通胀）；卖人转会留存 '+(as.carrySales/10).toFixed(1)+' 万将结转下季（全联盟统一上限 2,500 万'+(as.excessSales>0?'，超额 '+(as.excessSales/10).toFixed(1)+' 万归股东分红':'')+'）。';

 // Cross-tier coaching offers: overachievers/promoted managers attract offers from the division ABOVE!
 const canGetOffers=wonLeague||wonCup||myMovement==='promoted'||myPlace<=3||(myT.target-myPlace)>=2||s.best===self;
 if(canGetOffers){
  const targetDiv=myDiv>0?myDiv-1:0;
  const offerPool=all.map(t=>t.id).filter(cid=>cid!==self&&(nextDivOf.get(cid)===targetDiv||nextDivOf.get(cid)===myNextDiv));
  const ranked=offerPool.slice().sort((a,b)=>{
   const divA=nextDivOf.get(a)===targetDiv&&myDiv>0?220:0;
   const divB=nextDivOf.get(b)===targetDiv&&myDiv>0?220:0;
   const sa=divA+(dismissed.has(a)?180:0)+(s.strength[a]>s.strength[self]?130:0)+all[a].fanHeat;
   const sb=divB+(dismissed.has(b)?180:0)+(s.strength[b]>s.strength[self]?130:0)+all[b].fanHeat;
   return sb-sa;
  });
  const offers=ranked.slice(0,2).map(cid=>{
   const oDiv=nextDivOf.get(cid)??0;
   const reason=oDiv<myDiv?divLabel(oDiv)+'球队跨级重金挖角，诚邀你登上更高舞台':powerRank(s,cid)<=3?divLabel(oDiv)+'争冠强队，诚邀你执掌班底':dismissed.has(cid)?'刚刚换帅，希望由你带队重整旗鼓':'高度认可你本季带队表现与口碑，开出正式主帅邀约';
   return makeOffer(cid,reason);
  });
  s.offseason={
   status:'offers',canStay:true,place:myPlace,target:myT.target,div:myDiv,nextDiv:myNextDiv,movement:myMovement,
   heatBefore:as.heatBefore,heatAfter:as.heatAfter,heatDelta:as.heatDelta,nextFactor:as.nextFactor,nextInjectCap:as.nextInjectCap,met:as.met,
   midShareBefore:as.midShareBefore,midShareNext:as.midShareNext,midNext:as.midNext,carrySales:as.carrySales,clearedOp:as.clearedOp,
   summary:(moveBanner?moveBanner+' ':'')+(as.met?'达成赛季目标，':'表现亮眼，')+heatText+closeNote+' 你收到 '+offers.length+' 份外队邀约，可继续留守'+myT.name+'，亦可自愿前往新球队闯江湖。',
   offers,
  };
  note(s,'end','财年经营结算 · 升降级与大盘重分',divLabel(myDiv)+'第 '+myPlace+' 名（目标前 '+myT.target+' 名）。'+moveBanner+heatText+closeNote+' 另有 '+offers.map(o=>all[o.club].name).join('、')+' 发来可选邀约。');
 }else{
  s.offseason={
   status:'stay',canStay:true,place:myPlace,target:myT.target,div:myDiv,nextDiv:myNextDiv,movement:myMovement,
   heatBefore:as.heatBefore,heatAfter:as.heatAfter,heatDelta:as.heatDelta,nextFactor:as.nextFactor,nextInjectCap:as.nextInjectCap,met:as.met,
   midShareBefore:as.midShareBefore,midShareNext:as.midShareNext,midNext:as.midNext,carrySales:as.carrySales,clearedOp:as.clearedOp,
   summary:(moveBanner?moveBanner+' ':'')+(as.met?'达成赛季目标，下季股东支持力度提升。':'虽未达标，董事会不会因此炒你鱿鱼，但下季股东威望加拨额度将适度收紧。')+heatText+closeNote,
   offers:[],
  };
  note(s,'end','财年经营结算 · 升降级与大盘重分',divLabel(myDiv)+'第 '+myPlace+' 名（目标前 '+myT.target+' 名）。'+moveBanner+heatText+closeNote);
 }
}

