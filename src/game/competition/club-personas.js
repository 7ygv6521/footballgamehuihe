import {PLAYER_DATA} from '../data/player-data.js';
import {fit} from '../coach/squad.js';
import {isKeeper,shirtOf} from './world.js';
import {clubPlayer} from './roster.js';

// Attribute order: [0:跑动,1:带球,2:体能,3:传球,4:停球,5:盘带,6:射门,7:抢断,8:身体,9:精神,10:头球,11:守门]
// Formations: 0:4-3-3, 1:4-4-2, 2:3-5-2, 3:4-2-3-1, 4:4-1-4-1, 5:5-4-1, 6:4-2-2-2, 7:3-4-3, 8:3-4-2-1, 9:5-3-2
export const CLUB_PERSONAS=Object.freeze([
 {
  club:0,name:'海港城',tierKey:'giant',tierLabel:'争冠豪门',
  formation:3,defaultOrder:'possession',defaultLane:'balanced',
  strengthText:'传停技术与精神稳定，中前场双核控制力强，阵容厚度靠前',
  weaknessText:'边后卫前插偏多，防高空对抗一般',
  tierDelta:0.0,benchDelta:0.05,
  attrBias:[0,0,0,1,1,1,0,0,0,1,-1,0],
  ageShift:0,mentalRange:[6,10],
  roleOverrides:{
   7:{primaryPos:'前腰',secondaryPos:'中场'},
   9:{primaryPos:'左攻击中场',secondaryPos:'左边锋'},
   11:{primaryPos:'右攻击中场',secondaryPos:'右边锋'},
   13:{primaryPos:'中场',secondaryPos:'前腰'},
  },
  prefOverrides:{all:{xBall:-1},def:{xRun:1}},
  starSlot:7,starBoost:{3:1,4:1,9:1},
 },
 {
  club:1,name:'江南联',tierKey:'contender',tierLabel:'特色劲旅',
  formation:1,defaultOrder:'counter',defaultLane:'balanced',
  strengthText:'两翼速度与带球冲击快，双前锋无球跑位积极',
  weaknessText:'阵地短传渗透与脚下停控偏普通',
  tierDelta:-0.05,benchDelta:-0.05,
  attrBias:[1,1,0,0,0,1,0,0,0,0,0,0],
  ageShift:-1,mentalRange:[5,8],
  roleOverrides:{
   9:{primaryPos:'左前卫',secondaryPos:'左边锋'},
   11:{primaryPos:'右前卫',secondaryPos:'右边锋'},
   12:{primaryPos:'前锋',secondaryPos:'中锋'},
  },
  prefOverrides:{att:{xRun:1,xRisk:1},def:{xRun:-1}},
  starSlot:9,starBoost:{0:1,1:1,5:1},
 },
 {
  club:2,name:'山城竞技',tierKey:'giant',tierLabel:'争冠豪门',
  formation:7,defaultOrder:'attack',defaultLane:'balanced',
  strengthText:'锋线射门与前场跑动凶悍，抢断压迫强度高',
  weaknessText:'三中卫边肋空间大，凶狠上抢易吃牌且客场偶有起伏',
  tierDelta:-0.05,benchDelta:0.0,
  attrBias:[1,0,0,0,0,0,1,1,1,0,0,0],
  ageShift:0,mentalRange:[5,9],
  roleOverrides:{
   2:{primaryPos:'中卫',secondaryPos:'左后卫'},
   5:{primaryPos:'中卫',secondaryPos:'右后卫'},
   9:{primaryPos:'左边锋',secondaryPos:'左前卫'},
   11:{primaryPos:'右边锋',secondaryPos:'右前卫'},
   14:{primaryPos:'左前卫',secondaryPos:'右边锋'},
   15:{primaryPos:'中卫',secondaryPos:'右前卫'},
  },
  prefOverrides:{all:{xDefense:1,xTough:1},def:{xDefense:1}},
  starSlot:10,starBoost:{6:1,8:1,10:1},
 },
 {
  club:3,name:'北川',tierKey:'stubborn',tierLabel:'硬骨头',
  formation:9,defaultOrder:'defend',defaultLane:'center',
  strengthText:'门将扑救稳、五后卫高大凶悍，高空球对抗硬',
  weaknessText:'中场短传出球偏弱，主帅盘中很少变阵',
  tierDelta:-0.52,benchDelta:-0.18,
  attrBias:[-1,-1,0,-1,-1,-1,0,1,1,0,1,1],
  ageShift:2,mentalRange:[5,8],
  roleOverrides:{
   12:{primaryPos:'前锋',secondaryPos:'中锋'},
   13:{primaryPos:'中场',secondaryPos:'后腰'},
   15:{primaryPos:'中卫',secondaryPos:'左后卫'},
  },
  prefOverrides:{all:{xRisk:-1,xDefense:-1},def:{xTough:1}},
  starSlot:1,starBoost:{11:2},
 },
 {
  club:4,name:'滨海蓝星',tierKey:'contender',tierLabel:'特色劲旅',
  formation:4,defaultOrder:'possession',defaultLane:'balanced',
  strengthText:'全联盟最年轻阵容，跑动速度与体能储备充沛',
  weaknessText:'整体精神偏嫩（5–7），逆风阶段较易急躁',
  tierDelta:-0.15,benchDelta:-0.05,
  attrBias:[1,1,1,0,0,1,0,0,-1,-1,-1,0],
  ageShift:-4,mentalRange:[5,7],
  roleOverrides:{
   9:{primaryPos:'左前卫',secondaryPos:'左边锋'},
   11:{primaryPos:'右前卫',secondaryPos:'右边锋'},
   14:{primaryPos:'左前卫',secondaryPos:'右前卫'},
  },
  prefOverrides:{all:{xRun:1,xObey:1}},
  starSlot:10,starBoost:{0:1,5:1,6:1},
 },
 {
  club:5,name:'松林',tierKey:'contender',tierLabel:'特色劲旅',
  formation:6,defaultOrder:'attack',defaultLane:'balanced',
  strengthText:'高级名帅临场变招极快，前场逼抢与无球跑动激进',
  weaknessText:'纸面天赋居中且基础体能偏薄，末段掉速明显',
  tierDelta:-0.51,benchDelta:-0.18,
  attrBias:[1,0,-2,0,0,0,0,1,0,0,0,0],
  ageShift:0,mentalRange:[5,8],
  roleOverrides:{
   6:{primaryPos:'后腰',secondaryPos:'中场'},
   7:{primaryPos:'后腰',secondaryPos:'中场'},
   9:{primaryPos:'左前卫',secondaryPos:'左边锋'},
   11:{primaryPos:'右前卫',secondaryPos:'右边锋'},
   12:{primaryPos:'前锋',secondaryPos:'中锋'},
  },
  prefOverrides:{all:{xDefense:2,xRun:1}},
  starSlot:8,starBoost:{0:1,7:1,3:1},
 },
 {
  club:6,name:'河西联',tierKey:'stubborn',tierLabel:'硬骨头',
  formation:8,defaultOrder:'attack',defaultLane:'balanced',
  strengthText:'前场攻击组射门与盘带亮眼，敢于大开大合对攻',
  weaknessText:'三中卫抢断与身体偏弱，后场抗压差',
  tierDelta:-0.58,benchDelta:-0.18,
  attrBias:[0,1,0,0,0,1,1,-1,-1,-1,0,0],
  ageShift:-1,mentalRange:[3,7],
  roleOverrides:{
   2:{primaryPos:'中卫',secondaryPos:'左后卫'},
   5:{primaryPos:'中卫',secondaryPos:'右后卫'},
   8:{primaryPos:'右攻击中场',secondaryPos:'中场'},
   9:{primaryPos:'左攻击中场',secondaryPos:'左前卫'},
   11:{primaryPos:'右前卫',secondaryPos:'右边锋'},
   12:{primaryPos:'左攻击中场',secondaryPos:'前锋'},
   14:{primaryPos:'左前卫',secondaryPos:'右前卫'},
   15:{primaryPos:'中卫',secondaryPos:'右后卫'},
  },
  prefOverrides:{att:{xFinish:1,xRisk:1},def:{xDefense:1}},
  starSlot:10,starBoost:{5:1,6:2},
 },
 {
  club:7,name:'南岭',tierKey:'stubborn',tierLabel:'硬骨头',
  formation:5,defaultOrder:'defend',defaultLane:'balanced',
  strengthText:'五后卫低位防线身体与头球强悍，中锋制空突出',
  weaknessText:'整体跑动与带球转身偏慢，反击推进点单一',
  tierDelta:-0.58,benchDelta:-0.18,
  attrBias:[-1,-1,0,-1,-1,-1,0,1,1,1,2,0],
  ageShift:1,mentalRange:[6,9],
  roleOverrides:{
   9:{primaryPos:'左前卫',secondaryPos:'左边锋'},
   11:{primaryPos:'右前卫',secondaryPos:'右边锋'},
   14:{primaryPos:'左前卫',secondaryPos:'右前卫'},
   15:{primaryPos:'中卫',secondaryPos:'左后卫'},
  },
  prefOverrides:{all:{xDefense:-2,xRisk:-1}},
  starSlot:3,starBoost:{7:1,8:1,10:1},
 },
 {
  club:8,name:'东湖城',tierKey:'contender',tierLabel:'特色劲旅',
  formation:0,defaultOrder:'possession',defaultLane:'center',
  strengthText:'中场传接球与脚下控制细腻，阵地组织流畅',
  weaknessText:'整体身体对抗偏软，头球争顶吃亏',
  tierDelta:-0.22,benchDelta:-0.05,
  attrBias:[0,0,0,1,1,1,0,0,-1,1,-1,0],
  ageShift:1,mentalRange:[6,9],
  roleOverrides:{},
  prefOverrides:{all:{xBall:-1,xWidth:-1}},
  starSlot:7,starBoost:{3:1,4:1,5:1},
 },
 {
  club:9,name:'西湾',tierKey:'underdog',tierLabel:'草根逆袭',
  formation:1,defaultOrder:'counter',defaultLane:'balanced',
  strengthText:'保级老帅精于防反周旋，队内拥有一名速度突出锋线核心',
  weaknessText:'整体板凳最薄、经费最紧，多位置能力偏低',
  tierDelta:-0.78,benchDelta:-0.28,
  attrBias:[-1,-1,0,-1,-1,-1,-1,0,0,0,0,-1],
  ageShift:1,mentalRange:[4,7],
  roleOverrides:{
   9:{primaryPos:'左前卫',secondaryPos:'左边锋'},
   11:{primaryPos:'右前卫',secondaryPos:'右边锋'},
   12:{primaryPos:'前锋',secondaryPos:'中锋'},
  },
  prefOverrides:{all:{xRisk:-1}},
  starSlot:10,starBoost:{0:2,1:2,6:2},
 },
]);

export function personaForClub(club){
 return CLUB_PERSONAS[club]||CLUB_PERSONAS[0];
}

export function personaPlayerData(personaClub,strengthClub,num,mode='tiered',rng=null,reserve=false){
 const tmpl=reserve?[2,4][num-17]:num;
 const src=clubPlayer(personaClub,tmpl);
 if(mode==='classic'){
  const attributes=src.attributes.map((x,i)=>i===9?x:Math.max(1,Math.min(10,x-(reserve?1:0))));
  return {
   src,tmpl,attributes,
   primaryPos:src.primaryPos,secondaryPos:src.secondaryPos,
   age:reserve?18+(num+personaClub)%4:src.age,
   preferences:{...src.preferences},
   wageK:reserve?Math.round(src.wageK*0.4):src.wageK,
  };
 }
 const rolePersona=CLUB_PERSONAS[personaClub]||CLUB_PERSONAS[0];
 const powerPersona=CLUB_PERSONAS[strengthClub]||rolePersona;
 const clamp10=v=>Math.max(1,Math.min(10,Math.round(v)));
 const isGk=num===1||num===16;
 const roleOvr=!reserve?rolePersona.roleOverrides[num]:null;
 const primaryPos=roleOvr?.primaryPos||src.primaryPos;
 const secondaryPos=roleOvr?.secondaryPos||src.secondaryPos;
 const isDef=!isGk&&/卫/.test(primaryPos);
 const isAtt=!isGk&&/锋|攻击中场/.test(primaryPos);
 const bias=powerPersona.attrBias||[];
 const starHit=!reserve&&num===rolePersona.starSlot;
 const benchHit=!reserve&&num>=12&&num<=15;
 const noise=(i)=>{
  if(!rng)return 0;
  return (personaClub*7+num*3+i*5)%3===0?(rng()<.5?0:(rng()<.5?1:-1)):0;
 };
 const attributes=src.attributes.map((base,i)=>{
  let v=base;
  if(i===9){
   const [lo,hi]=powerPersona.mentalRange||[4,8];
   v=Math.max(lo,Math.min(hi,base+(starHit&&powerPersona.starBoost?.[9]?powerPersona.starBoost[9]:0)));
   if(reserve)v=Math.max(3,v-1);
   return clamp10(v);
  }
  if(isGk&&i!==11){
   v=base+Math.round(powerPersona.tierDelta*0.4)+(reserve?-1:0);
   return clamp10(v);
  }
  if(!isGk&&i===11)return 1;
  const delta=powerPersona.tierDelta+(reserve?-0.9:benchHit?(powerPersona.benchDelta||0):0);
  v=base+delta+(bias[i]||0)*0.5+noise(i)*0.3;
  // Soften directional bias on opposite lines so defenders remain defendable and strikers remain dangerous
  if(isDef&&[6].includes(i))v=base+delta*0.5;
  if(isAtt&&[7].includes(i))v=base+delta*0.5;
  if(starHit&&rolePersona.starBoost?.[i])v+=rolePersona.starBoost[i]*0.8;
  return clamp10(v);
 });
 // Apply star boost on attack/defense regardless of persona swap
 if(starHit&&powerPersona.tierKey==='underdog'&&!isGk){
  attributes[0]=clamp10(Math.max(attributes[0],8));
  attributes[6]=clamp10(Math.max(attributes[6],8));
 }
 const preferences={...src.preferences};
 const po=rolePersona.prefOverrides||{};
 for(const group of [po.all,isDef?po.def:null,isAtt?po.att:null]){
  if(!group)continue;
  for(const [k,dv] of Object.entries(group)){
   preferences[k]=Math.max(-2,Math.min(2,(preferences[k]??0)+dv));
  }
 }
 const rawAge=reserve?18+(num+personaClub)%4:src.age+(rolePersona.ageShift||0);
 const years=Math.max(18,Math.min(34,rawAge));
 const ratingKeys=isGk?[11,11,11,11,11,4,3,8]:/卫/.test(primaryPos)?[7,8,0,7,10,3,2,4]:/锋/.test(primaryPos)?[6,1,5,4,0,6,10,2]:[3,4,0,5,7,3,2,1];
 const ovr=Math.round(ratingKeys.reduce((sum,k)=>sum+attributes[k],0)*10/8);
 const fairBase=49+(ovr-53)*2.1-Math.max(0,years-29)*2;
 const wageK=reserve?Math.max(25,Math.round(fairBase*0.42)):Math.max(28,Math.min(155,Math.round(fairBase+(starHit?10:0)+(powerPersona.tierKey==='giant'?5:0))));
 return {src,tmpl,attributes,primaryPos,secondaryPos,age:years,preferences,wageK};
}

export function selectXIForFormation(world,club,formationIndex,{banned=null,energyOf=null,respectFatigue=false}={}){
 const t=world.clubs[club],people=world.people;
 const preset=PLAYER_DATA.formations[formationIndex]||PLAYER_DATA.formations[0];
 const pool=t.shirts.filter(uid=>!banned||!banned(uid));
 const scorePlayer=(uid,role)=>{
  const p=people[uid];
  if(!p)return -999;
  const f=fit(p,role);
  const a=p.attributes;
  const gk=isKeeper(p);
  const ovr=gk?a[11]*10:(a.slice(0,9).reduce((s,x)=>s+x,0)+a[10]);
  const en=energyOf?energyOf(uid):100;
  const fatiguePen=respectFatigue&&en<80?(80-en)*0.9:0;
  return f*18+ovr*0.85+en*0.18-fatiguePen;
 };
 const picked=[];
 const used=new Set();
 for(let slot=0;slot<11;slot++){
  const wantGk=slot===0;
  const role=preset.roles[slot];
  const candidates=pool.filter(uid=>!used.has(uid)&&isKeeper(people[uid])===wantGk);
  candidates.sort((a,b)=>scorePlayer(b,role)-scorePlayer(a,role));
  const best=candidates[0]||pool.find(uid=>!used.has(uid));
  if(best){picked.push(best);used.add(best)}
 }
 return picked;
}

export function clubDisplayMeta(world,club){
 const t=world.clubs[club];
 const meta=t?.persona||CLUB_PERSONAS[club]||CLUB_PERSONAS[0];
 const formationName=PLAYER_DATA.formations[meta.formation]?.name||'4-3-3';
 return {...meta,formationName};
}

export function squadTop11Avg(sOrWorld,club){
 const w=sOrWorld.world||sOrWorld;
 const t=w.clubs[club];
 const people=w.people;
 const keyFn=p=>{
  const ks=isKeeper(p)?[11,11,11,11,11,4,3,8]:/卫/.test(p.primaryPos)?[7,8,0,7,10,3,2,4]:/锋/.test(p.primaryPos)?[6,1,5,4,0,6,10,2]:[3,4,0,5,7,3,2,1];
  return Math.round(ks.reduce((sum,i)=>sum+p.attributes[i],0)*10/8);
 };
 const gks=t.shirts.filter(id=>isKeeper(people[id])).map(id=>keyFn(people[id])).sort((a,b)=>b-a);
 const out=t.shirts.filter(id=>!isKeeper(people[id])).map(id=>keyFn(people[id])).sort((a,b)=>b-a);
 const vals=[gks[0]||0,...out.slice(0,10)];
 return Number((vals.reduce((a,b)=>a+b,0)/vals.length).toFixed(1));
}
