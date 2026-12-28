import {age,seeded,member,keep,isKeeper,defaultPlayerSkills,freeShirtNumber} from './world.js';
import {clubPlayer} from './roster.js';
import {applyDeterministicBreakthrough,computeLifecycle} from './progression.js';
import {spendableCash,spendClubCash,playerTargetTier,playerTierWage,contractTier} from './economy.js';
import {migrateLegacySpecial,pickAceSkillForPlayer} from '../ace-skills.js';
export const clamp=(x,lo,hi)=>Math.max(lo,Math.min(hi,x));
export const grades=['门将','后卫','中场','前锋'];
export const skills=['跑动','带球','体能','传球','停球','盘带','射门','抢断','身体','精神','头球','守门'];
export const keys=[[11,11,11,11,11,4,3,8],[7,8,0,7,10,3,2,4],[3,4,0,5,7,3,2,1],[6,1,5,4,0,6,10,2]];
export const group=p=>/门将/.test(p.primaryPos)?0:/卫/.test(p.primaryPos)?1:/锋/.test(p.primaryPos)?3:2;
export const rating=p=>Math.round(keys[group(p)].reduce((a,i)=>a+p.attributes[i],0)*10/8);
export const years=(s,p)=>age(p,s.season);
export const club=(s,n=s.club)=>s.world.clubs[n];
export const wage=(s,p)=>s.world.contracts[p.id].wageK;
export function hash(str){
 let v=2166136261;
 for(let i=0;i<str.length;i++)v=Math.imul(v^str.charCodeAt(i),16777619);
 return v>>>0;
}
export function random(s,key){return seeded(hash(s.world.seed+'/'+s.season+'/'+key))}
export function note(s,code,title,body,choices=null,meta={}){
 if(s.inbox.some(m=>m.id===code))return;
 s.inbox.unshift({day:s.day,id:code,title,body,choices,read:false,...meta});
}
export function pay(t,day,reason,amount){
 if(!Number.isInteger(amount))throw Error('无效金额');
 t.balance+=amount;t.ledger.push({day,reason,amount});
}
export function eventLog(s,c,what,uid,detail){
 s.news.unshift({day:s.day,c,what,uid,detail,name:s.world.people[uid]?.name||''});
}
const familyNames='张顾林高周孙范贺李赵池谷秦江廖杜徐任安莫陆程曹陈段姚祝王谭曾吴傅宋杨鲁金彭易许可白蓝魏余简郑谢董蒋黎';
const first='云远明绍思景启安宁文致轩予宏博松之其清家亦一浩辰卓星仲旭修兴正如锦寒方靖哲立骏成知俊';
const final='飞远洋宁海诚尧航文帆扬阳超岩松伦风晨云轩东川锐维清乐洲野恒光泽辉茂翰然昊元桐霖廷';

export const roster=(s,c=s.club)=>club(s,c).shirts.map(id=>s.world.people[id]);
export const pair=(a,b)=>[a,b].sort().join('/');
export const bond=(s,a,b)=>s.world.bonds[pair(a,b)]??50;
export const friends=(s,id,c=s.club)=>roster(s,c).filter(p=>p.id!==id&&bond(s,id,p.id)>=65);
export const ambition=p=>['看重收入','偏向收入','兼顾两者','偏向争冠','渴望争冠'][p.aim];
export const talentNames={11:'门线反应',7:'抢断好手',3:'精准输送',6:'冷静终结',10:'制空专家',5:'盘带能手',4:'停球专家',8:'对抗高手'};
export const retireAge=p=>computeLifecycle(p).retireAt;
export const retiring=(s,p)=>years(s,p)>=retireAge(p);
export const price=(s,p)=>clamp(Math.round(((rating(p)-30)**2*2.3+95*Math.max(0,26-years(s,p))-150*Math.max(0,years(s,p)-28))/10)*10,450,12000);
export const fairWage=(s,p)=>playerTierWage(playerTargetTier(p));
export function memory(s,id,detail,peer=null){
 const p=s.world.people[id];if(!p)return;
 (p.life??=[]).push([s.season,s.day,detail,peer]);
}
export function link(s,a,b,delta,reason){
 if(!reason||a===b||!s.world.people[a]||!s.world.people[b])throw Error('人物事件无效');
 const before=bond(s,a,b),now=clamp(before+delta,0,100);
 s.world.bonds[pair(a,b)]=now;
 for(const [x,y] of [[a,b],[b,a]])memory(s,x,reason+' · 与'+s.world.people[y].name+'的关系 '+before+' → '+now,y);
 return now;
}
export function signature(p){
 return [[11,4],[7,8,10],[3,5,4],[6,10,5]][group(p)].find(i=>p.attributes[i]<10)??null;
}
export function initPlayer(s,p,c,i){
 const seed=hash(p.id+'/'+s.world.seed),contract=s.world.contracts[p.id];
 p.aim??=seed%5;p.life??=[];
 if(p.aceSkill===undefined){
  const migrated=migrateLegacySpecial(p);
  if(migrated){
   p.aceSkill=migrated;
  }else{
   const div=c!=null?(s.world.clubs[c]?.div??Math.floor(c/10)):1;
   const r=rating(p);
   const baseChance=div===0?0.26:div===1?0.15:0.095;
   const starBoost=div===2?(r>=62?0.05:0):(r>=78?0.18:r>=73?0.06:r<60?-0.04:0);
   const chance=clamp(baseChance+starBoost,0.06,0.50);
   const roll=(hash('ace/'+seed)%1000)/1000;
   p.aceSkill=roll<chance?pickAceSkillForPlayer(p,()=>((hash('acepick/'+seed)%1000)/1000)):null;
  }
 }
 p.special=null;
 p.xp??=(c!=null&&s.season===1)?(hash('xp/'+p.id+'/'+s.world.seed)%35):0;
 p.lcSeed??=hash('lc/'+p.id+'/'+s.world.seed)%1000;
 contract.since??=c==null?s.season:s.season-Math.min(Math.max(0,years(s,p)-18),seed%7);
 contract.until??=s.season+seed%3;
 // Snap initial club contracts to exact widened 3-tier fixed wage (15 / 7 / 2 万/轮)
 if(c!=null&&s.season===1&&contract.tier==null){
  contract.wageK=fairWage(s,p);
 }
 contract.tier=contractTier(contract.wageK);
 contract.signedSeason??=contract.since;
}
export function scout(s,g,kind='market',bonus=0,div=0){
 const world=s.world,n=++world.sequence,rng=random(s,kind+'/'+n),y=kind==='draft'||kind==='youth';
 const num=[[1,16],[2,3,4,5,15],[6,7,8,13],[9,10,11,12,14]][g];
 const pick=a=>a[Math.floor(rng()*a.length)];
 const tmpl=pick(num);
 const base=clubPlayer(Math.floor(rng()*10),tmpl);
 const ageNow=y?17+Math.floor(rng()*3):20+Math.floor(rng()*11);
 let name;
 let guard=0;
 do{name=pick(familyNames)+pick(first)+pick(final)+(guard++>40?String(n%100):'')}while(Object.values(world.people).some(p=>p.name===name));
 // In lower divisions, youth average slightly softer, but Div 2 has a 10% wild gem surprise!
 const wildGem=y&&div===2&&rng()<0.10;
 const tierShift=y?(wildGem?0:div===1?-1:div===2?-2:0):(div===1?-1:div===2?-2:0);
 const id='gen-'+n,attrs=base.attributes.map((x,i)=>{
  if(i===9)return clamp(x+pick([-1,0,0,1])+(div===2&&!wildGem?-1:0),1,10);
  return clamp(x+pick([-1,-1,0,0,1])-(y?1:0)+tierShift+(rng()<bonus*.1?1:0),1,10);
 });
 const style=Object.fromEntries(Object.entries(base.preferences).map(([k,x])=>[k,clamp(x+pick([-1,0,0,1]),-2,2)]));
 const p={...base,id,entityId:id,job:'player',name,born:(2025+s.season-ageNow)+'-01-01',nationality:'中国',attributes:attrs,preferences:style,
  portrait:[pick([0,1]),pick(num)],skills:defaultPlayerSkills(tmpl,g===0),aim:Math.floor(rng()*5)};
 p.primaryPos=p.primaryPos.replace('替补','');delete p.side;delete p.num;delete p.age;delete p.wageK;
 p.tendency={...p.tendency,coachability:[.15,.35,.55,.75,.92][style.xObey+2]};
 world.people[id]=p;
 const initWage=y?20:fairWage(s,p);
 world.contracts[id]={club:null,job:'player',wageK:initWage,tier:contractTier(initWage),until:s.season,signedSeason:s.season};
 initPlayer(s,p,null,0);return p;
}

export function breakthrough(s,p,c,why,force=false){
 if(force)return applyDeterministicBreakthrough(s,p,c,why).ok;
 if(p.breakYear===s.season||!why)return false;
 const rng=random(s,'turn/'+p.id+'/'+why),peak=19+hash('bloom/'+p.id)%7;
 const trainer=club(s,c).staff[2],asst=club(s,c).staff[0];
 const effLvl=(trainer?.level||1)+(trainer?.trait==='academy'?1:0);
 const oldguardBoost=(trainer?.trait==='oldguard'||asst?.trait==='oldguard')?0.035:0;
 const chance=(Math.abs(years(s,p)-peak)<=2 ? .64 : years(s,p)<29 ? .29 : .10)+effLvl*.025+oldguardBoost;
 if(rng()>chance)return false;
 return applyDeterministicBreakthrough(s,p,c,why).ok;
}
export const MAX_FOCUS_SLOTS=2;
export const FOCUS_COST=1600;
export function setFocusTraining(s,uid){
 if(s.draft?.active)return {ok:false,reason:'请先完成选秀再开启重点培养'};
 s.focusTraining??={};
 const t=club(s),p=s.world.people[uid];
 if(!p||!t.shirts.includes(uid))return {ok:false,reason:'只能重点培养本队一线队球员'};
 if(s.focusTraining[uid])return {ok:false,reason:'该球员本季已在重点培养名单中（本季锁定）'};
 if(Object.keys(s.focusTraining).length>=MAX_FOCUS_SLOTS)return {ok:false,reason:'本季最多重点培养 2 名球员'};
 if(spendableCash(s)<FOCUS_COST)return {ok:false,reason:'当前可自由支配资金不足（需 '+(FOCUS_COST/10).toFixed(0)+' 万，需先留出剩余发薪预留）'};
 const spRes=spendClubCash(s,s.club,'focus','重点培养 · '+p.name,FOCUS_COST);
 if(!spRes.ok)return {ok:false,reason:'金库现金不足'};
 t.spent=(t.spent||0)+FOCUS_COST;
 s.requests.push({
  id:uid,action:'focus',points:0,out:'',window:s.day<0?1:2,day:s.day,
  title:'重点培养 · '+p.name,ok:true,amount:FOCUS_COST,
  detail:'投入专项培养经费 '+(FOCUS_COST/10).toFixed(0)+' 万，本季实战将触发专属点拨对话',
 });
 s.focusTraining[uid]={apps:0,events:0,types:[]};
 memory(s,uid,'获俱乐部投入专项经费列为本季重点培养对象');
 eventLog(s,s.club,'培养',uid,'投入 '+(FOCUS_COST/10).toFixed(0)+' 万列为本季重点培养对象');
 s.buzz??=[];
 s.buzzSeq=(s.buzzSeq||0)+1;
 s.buzz.unshift({
  id:'bz-'+s.season+'-'+s.buzzSeq,day:s.day,kind:'squad',
  author:p.name,tag:t.name+' · 重点培养',uid,club:s.club,
  text:'感谢俱乐部和教练砸下专项经费重点培养！今晚先加练两组停传射，用表现说话。',
 });
 if(s.buzz.length>24)s.buzz=s.buzz.slice(0,24);
 if(s.life?.rep&&years(s,p)<=23)s.life.rep.youth=clamp((s.life.rep.youth||0)+1,-10,10);
 return {ok:true,reason:'已开启重点培养（从俱乐部金库扣除 '+(FOCUS_COST/10).toFixed(0)+' 万）'};
}
export function release(s,p,retired=false){
 if(s.focusTraining&&p?.id)delete s.focusTraining[p.id];
 if(s.injuries&&p?.id)delete s.injuries[p.id];
 if(retired&&Array.isArray(s.shortlist)&&p?.id)s.shortlist=s.shortlist.filter(id=>id!==p.id);
 const a=s.world.contracts[p.id];
 if(a?.club!=null){
  const oc=s.world.clubs[a.club];
  if(oc?.numbers)delete oc.numbers[p.id];
  if(Array.isArray(oc?.listed))oc.listed=oc.listed.filter(id=>id!==p.id);
 }
 if(retired){p.job='retired';p.retired=s.season;delete s.world.contracts[p.id]}
 else{a.club=null;delete a.youthClub;a.until=s.season;if(!s.world.free.includes(p.id))s.world.free.push(p.id)}
}
export function sign(s,c,outOrSlot,p,salary,term=2,preferredNum=null){
 const t=club(s,c);
 if(typeof outOrSlot==='string'&&Array.isArray(t.listed))t.listed=t.listed.filter(id=>id!==outOrSlot);
 const prevClub=s.world.contracts[p.id]?.club;
 if(prevClub!=null&&Array.isArray(s.world.clubs[prevClub]?.listed))s.world.clubs[prevClub].listed=s.world.clubs[prevClub].listed.filter(id=>id!==p.id);
 const idx=typeof outOrSlot==='string'?t.shirts.indexOf(outOrSlot):Number(outOrSlot)-1;
 if(idx<0||idx>=t.shirts.length)throw Error('签约名额无效');
 const oldId=t.shirts[idx];
 const oldNum=t.numbers[oldId];
 if(oldId&&oldId!==p.id)delete t.numbers[oldId];
 t.shirts[idx]=p.id;
 t.numbers[p.id]=freeShirtNumber(s,c,preferredNum??oldNum);
 s.world.contracts[p.id]={job:'player',club:c,wageK:salary,tier:contractTier(salary),until:s.season+term-1,since:s.season,signedSeason:s.season};
 s.world.free=s.world.free.filter(k=>k!==p.id);
 if(c===s.club&&Array.isArray(s.shortlist))s.shortlist=s.shortlist.filter(id=>id!==p.id);
 if(!s.draft?.active&&Number.isInteger(t.cohesion))t.cohesion=clamp(t.cohesion-4,15,100);
 if(c===s.club&&oldId&&oldId!==p.id){
  if(s.plan?.starters)s.plan.starters=s.plan.starters.map(uid=>uid===oldId?p.id:uid);
  if(s.matchday?.starters)s.matchday.starters=s.matchday.starters.map(uid=>uid===oldId?p.id:uid);
 }
 return t.numbers[p.id];
}
export function cleanPool(s){
 const w=s.world;
 const valid=w.free.filter(id=>w.people[id]&&!retiring(s,w.people[id])).slice(-48);
 for(const id of w.free)if(!valid.includes(id)){
  const p=w.people[id];
  if(!p){delete w.contracts[id];continue}
  if(retiring(s,p)&&(p.debut||(p.life?.length||0)>0)){
   p.job='retired_pending';
   delete w.contracts[id];
   continue;
  }
  if(p.life?.length||p.debut){w.alumni[id]={name:p.name,position:p.primaryPos,portrait:p.portrait,life:(p.life||[]).slice(-6),retired:retiring(s,p)?s.season:null}}
  if(Array.isArray(s.shortlist))s.shortlist=s.shortlist.filter(x=>x!==id);
  delete w.people[id];delete w.contracts[id];
 }
 w.free=valid;
 // Keep alumni bounded over 80-season 30-club careers
 const alumniKeys=Object.keys(w.alumni||{});
 if(alumniKeys.length>160){
  for(const k of alumniKeys.slice(0,alumniKeys.length-160))delete w.alumni[k];
 }
}
