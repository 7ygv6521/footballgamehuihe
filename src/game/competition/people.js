import {clamp,random,hash,eventLog,roster,club,friends,bond,rating,years,memory,link,retiring,note} from './talent.js';
import {powerRank} from './honours.js';
import {ensureJianghuWorld,hireFromStaffPool,retireDisplacedCoach,pickNewHeadCoach} from './legends.js';
import {INIT_HEAT,openingClubCash,calcBoardInjectCap,clubWeeklyPayroll,syncClubEconomyFields,spendableCash} from './economy.js';
export const staffRoles=[['助教','提供适合本轮的首发建议，水平越高越能兼顾体能和位置'],['转会主管','协助洽谈转会与压价（人脉匹配可享买人折价或卖人抬价，全联盟名单默认公开）'],['培养师','提升全队每场实战成长进度涨速，年轻球员与重点培养受益更明显'],['队医','疲惫球员更容易在休整事件中恢复，并减缓老将身体下滑'],['体能教练','降低连续作战后出现额外疲劳的风险，并协助延长老将巅峰']];
export function staffMember(s,c,i,level){
 const id='staff-'+c+'-'+i+'-'+s.season+'-'+(s.requests?.length||0),h=hash(id+s.world.seed);
 const names=new Set(Object.values(s.world.people).map(p=>p.name));
 let name;
 for(let n=0;!name||names.has(name);n++){
  const k=h+n;
  name='徐吕吴殷谢郑陈童马刘杜钱沈周齐'[k%15]+['立','雨新','韦','琪','康','舟','毅','天宇','雨','乐','妍','向北','小松'][Math.floor(k/15)%13]+(n>=195?String(n):'');
 }
 const p={id,name,level,role:i,job:'staff',club:c,origin:'pro',formerClubs:[],trait:i===1?'network':'academy',honours:[],fame:26+level*5,life:[]};
 s.world.people[id]=p;
 return p;
}
export const clubBasePool=heat=>Math.max(16000,1500+clamp(Number(heat)||60,25,100)*480);
export function setup(s,t){
 if(!t.staff.length)t.staff=staffRoles.map((_,i)=>staffMember(s,t.id,i,2+hash(t.id+'s'+i+s.world.seed)%3));
 if(s.season>1)ensureJianghuWorld(s);
 t.staff=t.staff.map((m,i)=>{
  const current=s.world.people[m.id]||m;
  if(s.season===1||current.retained===s.season-1||random(s,'staff-turn/'+m.id)()>.17)return current;
  const {cand}=hireFromStaffPool(s,t.id,i);
  eventLog(s,t.id,'职员',cand.id,staffRoles[i][0]+' '+current.name+' 合约期满离任，由'+cand.name+'接任');
  return cand;
 });
 t.fanHeat=clamp(Number.isInteger(t.fanHeat)?t.fanHeat:(INIT_HEAT[t.id]??60),25,100);
 t.boardFactor=clamp(Number.isInteger(t.boardFactor)?t.boardFactor:100,80,125);
 // Real persistent cash vault: Season 1 initializes from club tier; Season 2+ carries over exact balance (zero reset, >= 0)!
 if(s.season===1&&!Number.isInteger(t.cash)){
  t.cash=openingClubCash(t.fanHeat);
 }else if(!Number.isInteger(t.cash)){
  t.cash=openingClubCash(t.fanHeat);
 }
 t.cash=clamp(Math.round(t.cash),0,500000);
 t.balance=t.cash;
 t.boardInjectCap=calcBoardInjectCap(t.fanHeat,t.boardFactor);
 t.boardInjectUsed=0;
 t.listed=(Array.isArray(t.listed)?t.listed:[]).filter(id=>t.shirts.includes(id)).slice(0,4);
 t.wageBill=clubWeeklyPayroll(s,t.id)*18;
 t.spent=0;
 t.sponsorEarned=0;
 syncClubEconomyFields(s,t.id);
 if(s.season===1&&!Number.isInteger(t.cohesion))t.cohesion=58;
 else if(s.season>1)t.cohesion=clamp(Math.round(52+((Number.isInteger(t.cohesion)?t.cohesion:58)-52)*0.55),38,74);
 else t.cohesion=clamp(t.cohesion,0,100);
}
export function stay(s,p,c){
 const t=club(s,c),a=s.world.contracts[p.id];
 const tenure=s.season-a.since,close=friends(s,p.id,c).length,relation=bond(s,p.id,t.boss);
 const appeal=(5-t.target)*(p.aim-2)*.022;
 return {tenure,close,relation,chance:clamp(.65+.04*Math.min(6,tenure)+.07*close+.006*(relation-50)+appeal,.12,.98)};
}
export function teamCare(s,c,ids){
 for(const id of ids){
  const p=s.world.people[id];if(!p||p.debut)continue;
  p.debut=s.season;memory(s,id,'首次代表'+club(s,c).name+'出战本生涯的正式比赛');
 }
}
export function seasonEnd(s,rows,cupChamp=null){
 const all=s.world.clubs;
 const dismissed=new Set();
 for(const [i,r] of rows.entries()){
  const t=all[r.club];if(t.id===s.club||i+1<t.target+3)continue;
  const old=s.world.people[t.boss];
  if(random(s,'dismiss'+r.club)()>.55)continue;
  retireDisplacedCoach(s,old.id,t.id);
  const nextCoach=pickNewHeadCoach(s,t.id,'dismiss'+r.club);
  dismissed.add(t.id);
  t.cohesion=Math.min(t.cohesion??58,46);delete t.lastFormation;delete t.lastStarters;
  s.world.changes.push({season:s.season,c:t.id,prior:old.id,name:old.name,detail:t.name+' 由'+nextCoach.name+'接替'+old.name});
  s.world.changes=s.world.changes.slice(-30);
  eventLog(s,t.id,'换帅',nextCoach.id,'联赛第 '+(i+1)+' 名，'+nextCoach.name+' 接替 '+old.name);
 }
 // Settle club business fundamentals (fanHeat & boardFactor) for all 10 clubs
 for(const [i,r] of rows.entries()){
  const c=r.club,t=all[c],place=i+1;
  const met=place<=t.target,gap=t.target-place;
  const nextFactor=met
   ?clamp(108+Math.max(0,gap)*3+(cupChamp===c?5:0),105,122)
   :clamp(90-Math.max(0,-gap-1)*3+(cupChamp===c?8:0),82,96);
  const heatBefore=Number.isInteger(t.fanHeat)?t.fanHeat:60;
  const heatDelta=Math.round((5.5-place)*1.2)
   +(r.gf>=26?3:r.gf<=14?-2:0)
   +(roster(s,c).some(p=>rating(p)>=82)?2:0)
   +(cupChamp===c?4:0)
   +(t.sponsor==='glory'&&(place<=3||cupChamp===c)?8:0);
  const heatAfter=clamp(heatBefore+heatDelta,25,100);
  const nextInjectCap=calcBoardInjectCap(heatAfter,nextFactor);
  t.lastAssessment={season:s.season,place,target:t.target,met,heatBefore,heatAfter,heatDelta,nextFactor,nextInjectCap,sponsorEarned:t.sponsorEarned||0,endingCash:t.cash||0};
  t.fanHeat=heatAfter;
  t.boardFactor=nextFactor;
 }
 const self=s.club,myT=all[self];
 const myPlace=rows.findIndex(r=>r.club===self)+1;
 const wonLeague=rows[0].club===self,wonCup=cupChamp===self;
 const as=myT.lastAssessment;
 const makeOffer=(cid,reason)=>({
  club:cid,reason,
  rank:rows.findIndex(r=>r.club===cid)+1,
  power:powerRank(s,cid),
  fanHeat:all[cid].fanHeat,
  budget:all[cid].cash??openingClubCash(all[cid].fanHeat),
 });
 const others=rows.map(r=>r.club).filter(cid=>cid!==self);
 const heatText='球市热度 '+as.heatBefore+' → '+as.heatAfter+'（'+(as.heatDelta>=0?'+':'')+as.heatDelta+'），下季股东注资额度调整为 '+(as.nextInjectCap/10).toFixed(0)+' 万（考核系数 '+as.nextFactor+'%）。';
 const baseNote='本季末金库余额 '+((myT.cash||0)/10).toFixed(1)+' 万将 100% 真实结转至下赛季（绝不清零，也不允欠债）。';
 if(wonLeague||wonCup||myPlace<=3||(myT.target-myPlace)>=2||s.best===self){
  const ranked=others.slice().sort((a,b)=>{
   const sa=(dismissed.has(a)?180:0)+(s.strength[a]>s.strength[self]?130:0)+all[a].fanHeat;
   const sb=(dismissed.has(b)?180:0)+(s.strength[b]>s.strength[self]?130:0)+all[b].fanHeat;
   return sb-sa;
  });
  const offers=ranked.slice(0,2).map(cid=>{
   const reason=powerRank(s,cid)<=3?'联赛顶尖豪门，诚邀你执掌争冠班底':dismissed.has(cid)?'刚刚换帅，希望由你带队重整旗鼓':'高度认可你本季带队表现与口碑，开出正式主帅邀约';
   return makeOffer(cid,reason);
  });
  s.offseason={
   status:'offers',canStay:true,place:myPlace,target:myT.target,
   heatBefore:as.heatBefore,heatAfter:as.heatAfter,heatDelta:as.heatDelta,nextFactor:as.nextFactor,nextInjectCap:as.nextInjectCap,met:as.met,
   summary:(as.met?'达成赛季目标，':'表现亮眼，')+heatText+baseNote+' 你收到 '+offers.length+' 份外队邀约，可继续留守'+myT.name+'，亦可自愿前往新球队闯江湖。',
   offers,
  };
  note(s,'end','赛季经营结算 · 金库结转预告','联赛第 '+myPlace+' 名（目标前 '+myT.target+' 名）。'+heatText+baseNote+' 另有 '+offers.map(o=>all[o.club].name).join('、')+' 发来可选邀约。');
 }else{
  s.offseason={
   status:'stay',canStay:true,place:myPlace,target:myT.target,
   heatBefore:as.heatBefore,heatAfter:as.heatAfter,heatDelta:as.heatDelta,nextFactor:as.nextFactor,nextInjectCap:as.nextInjectCap,met:as.met,
   summary:(as.met?'达成赛季目标，下季股东支持力度提升。':'虽未达标，董事会不会因此炒你鱿鱼，但下季股东注资额度将适度收紧。')+heatText+baseNote,
   offers:[],
  };
  note(s,'end','赛季经营结算 · 金库结转预告','联赛第 '+myPlace+' 名（目标前 '+myT.target+' 名）。'+heatText+baseNote);
 }
}

