import {clubPlayer} from './roster.js';
import {CLUB_PERSONAS,personaPlayerData} from './club-personas.js';
import {profile} from '../coach/policy.js';
import {playerAceSkill} from '../ace-skills.js';
export const id=()=>globalThis.crypto?.randomUUID?.()??Date.now().toString(36)+'-'+Math.floor(performance.now()*1000);
export const keep=n=>n===1||n===16;
export const isKeeper=p=>Boolean(p&&/门将/.test(p.primaryPos||''));
const SCENE_BASIC=['C04','C07','C11','C26','N01','N02'];
const SCENE_ADV=['C01','C02','C04','C05','C06','C07','C10','C11','C12','C18','C19','C26','A05','N01','N02','N03','N04'];
const COMBO_BY_TMPL={2:['defence_follow'],3:['defence_follow'],7:['receive_follow','escape_follow'],9:['receive_finish','dribble_follow'],10:['receive_finish','dribble_follow']};
export function defaultPlayerSkills(templateNum,goalie=false){
 const n=Number(templateNum)||0;
 const gk=goalie||n===1||n===16;
 return {
  combination:[...(COMBO_BY_TMPL[n]||[])],
  offballRun:[7,9,10].includes(n),
  defensiveBurst:[2,3].includes(n),
  scene:gk?['S05']:n>=9?[...SCENE_ADV]:[...SCENE_BASIC],
 };
}
export function seeded(seed){
 let v=seed>>>0;
 return ()=>((v=(Math.imul(v,1664525)+1013904223)>>>0)/4294967296);
}
import {ALL_CLUBS,COACH_NAMES,DIV_SIZE} from './pyramid.js';
const surnames='陶魏秦潘唐高熊曹许姜韩贺邓傅严董范石崔吕丁任袁薛雷田韦葛焦彭';
const given=['森','浩晨','泽','清源','子谦','彦霖','晟','启航','明远','子豪','志远','修齐'];
export function shirtOf(s,club,uid){
 const t=s.world.clubs[club];
 if(t?.numbers&&Number.isInteger(t.numbers[uid]))return t.numbers[uid];
 const cover=s.cover?.find(x=>x.c===club&&x.uid===uid);
 if(cover)return cover.num;
 const i=t?.shirts?.indexOf(uid);
 return i>=0?i+1:null;
}
export function uidByShirt(s,club,num){
 const n=Number(num),t=s.world.clubs[club];
 if(!t||!Number.isInteger(n))return null;
 if(t.numbers){
  const found=t.shirts.find(uid=>t.numbers[uid]===n);
  if(found)return found;
 }else if(n>=1&&n<=t.shirts.length)return t.shirts[n-1];
 const cover=s.cover?.find(x=>x.c===club&&x.num===n);
 return cover?cover.uid:null;
}
export function freeShirtNumber(s,club,preferred=null,extraUsed=[]){
 const t=s.world.clubs[club];
 const retired=Object.keys(t?.retiredNumbers||{}).map(Number);
 const used=new Set([...Object.values(t?.numbers||{}),...retired,...(s.cover||[]).filter(x=>x.c===club).map(x=>x.num),...extraUsed]);
 if(Number.isInteger(preferred)&&preferred>=1&&preferred<=99&&!used.has(preferred))return preferred;
 for(let n=1;n<=99;n++)if(!used.has(n))return n;
 return 99;
}
export function setShirtNumber(s,club,uid,newNum){
 const t=s.world.clubs[club],n=Number(newNum);
 if(!t||!t.shirts.includes(uid)||!Number.isInteger(n)||n<1||n>99)return false;
 if(t.retiredNumbers?.[n])return false;
 if(s.cover?.some(x=>x.c===club&&x.num===n))return false;
 const oldNum=t.numbers[uid];
 if(oldNum===n)return true;
 const other=t.shirts.find(id=>id!==uid&&t.numbers[id]===n);
 if(other)t.numbers[other]=oldNum;
 t.numbers[uid]=n;
 return true;
}
export const personId=(s,club,numOrUid)=>typeof numOrUid==='string'&&s.world.people[numOrUid]?numOrUid:uidByShirt(s,club,numOrUid);
export const member=(s,club,numOrUid)=>s.world.people[personId(s,club,numOrUid)];
export const age=(person,season)=>2025+season-Number(person.born.slice(0,4));
export function strength(s,club){
 const slots=s.world.clubs[club].shirts;
 const rank=goalie=>slots.flatMap(id=>{
  const p=s.world.people[id];
  if(isKeeper(p)!==goalie)return [];
  const a=p.attributes;
  return [goalie?a[11]*10:a.slice(0,9).reduce((v,x)=>v+x,0)+a[10]];
 }).sort((a,b)=>b-a);
 return (rank(true)[0]||0)+rank(false).slice(0,10).reduce((a,b)=>a+b,0);
}
const INIT_HEAT_30=[
 82,76,70,66,64,60,56,54,72,52,
 62,60,56,54,55,54,52,50,48,47,
 50,48,46,45,44,45,42,43,41,40,
];
const TIERED_HEAT_30=[
 86,72,84,58,69,66,55,57,73,46,
 64,62,58,56,57,55,53,51,48,47,
 52,50,47,46,45,47,43,44,42,38,
];
export function buildClubEntry(c,name,strengthClub,{club=0,coach='林教练',mode='tiered',rng,people,contracts,season=1}){
 const classic=mode==='classic';
 const div=Math.min(2,Math.floor(c/DIV_SIZE));
 const boss='coach-'+c,shirts=[],numbers={};
 const persona=CLUB_PERSONAS[c]||CLUB_PERSONAS[c%10]||CLUB_PERSONAS[0];
 const powerMeta=CLUB_PERSONAS[strengthClub]||persona;
 people[boss]={
  id:boss,job:'coach',
  name:c===club?coach.trim().slice(0,18)||'林教练':(COACH_NAMES[c]||'主帅'+c),
  born:(1980-(c%15))+'-01-01',nationality:'中国',
  profile:profile(c%10),human:c===club,
 };
 contracts[boss]={club:c,wageK:0,job:'coach'};
 const heatBase=classic?(INIT_HEAT_30[c]??50):(TIERED_HEAT_30[strengthClub]??50);
 const teamPersona=classic
  ?{tierKey:'classic',tierLabel:div===0?'超联经典':div===1?'甲级经典':'乙级经典',formation:0,defaultOrder:'attack',defaultLane:'balanced',strengthText:'沿用均衡名单模板',weaknessText:'同级各队整体实力接近'}
  :{tierKey:powerMeta.tierKey,tierLabel:powerMeta.tierLabel,formation:persona.formation,defaultOrder:persona.defaultOrder,defaultLane:persona.defaultLane,strengthText:persona.strengthText,weaknessText:persona.weaknessText};
 const team={id:c,name:name||ALL_CLUBS[c]||('球队'+c),div,boss,shirts,numbers,retiredNumbers:{},youth:[],balance:30000,ledger:[],staff:[],target:5,operations:'normal',fanHeat:heatBase,boardFactor:100,pool:30000,wageBill:18000,persona:teamPersona};
 for(let n=1;n<=18;n++){
  const reserve=n>16;
  const pd=personaPlayerData(c,strengthClub,n,mode,rng,reserve);
  const src=pd.src;
  const {side,num,wageK:_legacyWage,age:_legacyAge,...raw}=src;
  const uid=reserve?'reserve-'+c+'-'+n:src.entityId;
  const birth=2025+season-pd.age;
  people[uid]={...raw,id:uid,entityId:uid,job:'player',born:birth+'-01-01',nationality:'中国',
   primaryPos:pd.primaryPos,secondaryPos:pd.secondaryPos,
   attributes:pd.attributes,
   preferences:pd.preferences,tendency:{...src.tendency},portrait:[c%2,num],
   skills:defaultPlayerSkills(reserve?0:n,isKeeper({...src,primaryPos:pd.primaryPos})),
   name:reserve?surnames[c%surnames.length]+given[(n-17+(c>=10?2+c%10:0))%given.length]:src.name};
  contracts[uid]={club:c,wageK:pd.wageK,job:'player'};
  shirts.push(uid);
  numbers[uid]=n;
 }
 return team;
}
export function buildWorld(names,club,{coach='林教练',seed=12345,mode='tiered',worldId=id(),customClub=null}={}){
 const rng=seeded(seed),people={},contracts={},clubs=[],random=mode==='random';
 const strengthOrder=Array.from({length:names.length},(_,i)=>i);
 if(random){
  // Shuffle strength tiers WITHIN each 10-club division so Div 0 > Div 1 > Div 2 stays coherent!
  for(let start=0;start<strengthOrder.length;start+=DIV_SIZE){
   const end=Math.min(strengthOrder.length,start+DIV_SIZE);
   for(let i=end-1;i>start;i--){
    const j=start+Math.floor(rng()*(i-start+1));
    [strengthOrder[i],strengthOrder[j]]=[strengthOrder[j],strengthOrder[i]];
   }
  }
 }
 for(let c=0;c<names.length;c++){
  const team=buildClubEntry(c,names[c],strengthOrder[c],{club,coach,mode,rng,people,contracts,season:1});
  if(c===club&&customClub?.name){
   team.name=customClub.name;
   team.customKit={...customClub};
  }
  clubs.push(team);
 }
 return {id:worldId,mode,seed,people,contracts,clubs,managerId:clubs[club].boss,usedNicknames:{}};
}
export function matchEntityById(s,club,uid,numOverride=null){
 const p=s.world.people[uid];
 if(!p)throw Error('找不到球员 '+uid);
 const attributes=p.attributes.slice();
 const num=numOverride??shirtOf(s,club,uid)??1;
 const skills=p.skills??defaultPlayerSkills(num,isKeeper(p));
 return {...p,attributes,aceSkill:playerAceSkill(p),num,skills,age:age(p,s.season),wageK:s.world.contracts[p.id]?.wageK??0};
}
export function matchEntity(s,club,numOrUid){
 const uid=personId(s,club,numOrUid);
 const num=typeof numOrUid==='number'?numOrUid:shirtOf(s,club,uid);
 return matchEntityById(s,club,uid,num);
}
// Changes club registration or swaps jersey numbers; never alters player identity.
export function exchange(s,c,a,d,b){
 const nClubs=s.world?.clubs?.length||10;
 if(![c,d].every(x=>Number.isInteger(x)&&x>=0&&x<nClubs))return false;
 const uidA=personId(s,c,a),uidB=personId(s,d,b);
 if(!uidA||!uidB||uidA===uidB)return false;
 const {clubs,contracts,people}=s.world;
 if(isKeeper(people[uidA])!==isKeeper(people[uidB]))return false;
 if(c===d)return setShirtNumber(s,c,uidA,clubs[c].numbers[uidB]);
 const iA=clubs[c].shirts.indexOf(uidA),iB=clubs[d].shirts.indexOf(uidB);
 if(iA<0||iB<0)return false;
 const numA=clubs[c].numbers[uidA],numB=clubs[d].numbers[uidB];
 clubs[c].shirts[iA]=uidB;clubs[d].shirts[iB]=uidA;
 delete clubs[c].numbers[uidA];delete clubs[d].numbers[uidB];
 clubs[c].numbers[uidB]=freeShirtNumber(s,c,numA);clubs[d].numbers[uidA]=freeShirtNumber(s,d,numB);
 contracts[uidA].club=d;contracts[uidB].club=c;
 if(c===s.club&&s.plan?.starters)s.plan.starters=s.plan.starters.map(id=>id===uidA?uidB:id);
 if(d===s.club&&s.plan?.starters)s.plan.starters=s.plan.starters.map(id=>id===uidB?uidA:id);
 return true;
}
export function validateWorld(s){
 const {clubs,people,contracts,managerId}=s.world,known=new Set();
 if(![10,30].includes(clubs.length)||clubs[s.club]?.boss!==managerId||!people[managerId]?.human)throw Error('执教关系无效');
 for(const [i,t] of clubs.entries()){
  if(t.id!==i||t.shirts.length!==18||!Number.isFinite(t.balance)||!t.numbers||typeof t.numbers!=='object')throw Error('球队资料无效');
  const seenNums=new Set();let gkCount=0;
  for(const [j,uid] of [t.boss,...t.shirts].entries()){
   const p=people[uid],contract=contracts[uid];
   if(!p||p.id!==uid||known.has(uid)||contract?.club!==i||p.job!==(j?'player':'coach')||typeof p.name!=='string')throw Error('人员或合同冲突');
   if(j){
    if(p.attributes?.length!==12||p.attributes.some(v=>!Number.isFinite(v)||v<1||v>10)||!p.preferences||!Number.isFinite(contract.wageK))throw Error('球员资料无效');
    const num=t.numbers[uid];
    if(!Number.isInteger(num)||num<1||num>99||seenNums.has(num))throw Error('球衣号码无效或重复');
    seenNums.add(num);
    if(isKeeper(p))gkCount++;
   }
   known.add(uid);
  }
  if(gkCount!==2||Object.keys(t.numbers).length!==18)throw Error('球队门将或号码配置无效');
  if(Array.isArray(t.youth)&&t.youth.length){
   if(t.youth.length!==5)throw Error('青年队人数无效');
   let yGk=0;
   for(const yid of t.youth){
    const yp=people[yid],yc=contracts[yid];
    if(!yp||yp.id!==yid||known.has(yid)||yp.job!=='player'||yc?.club!==null||yc?.youthClub!==i)throw Error('青年队成员冲突');
    if(isKeeper(yp))yGk++;
    known.add(yid);
   }
   if(yGk!==1)throw Error('青年队门将数量无效');
  }
 }
 return true;
}
