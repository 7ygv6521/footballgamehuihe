import {isKeeper,shirtOf} from './world.js';
import {clamp,group,rating,years,club,random,memory,eventLog,note,retiring,keys,signature,skills,talentNames,hash} from './talent.js';
import {remember} from './honours.js';

export const COHESION_INIT=58;
export const MAX_SHORTLIST=12;

const TECH_KEYS=[[11,4,3,9],[7,10,3,4,9],[3,4,5,7,9],[6,4,10,5,9]];
const PHYS_POOL=[0,2,1,8];

export function computeLifecycle(p){
 if(!p)return {growthEnd:22,declineStart:30,retireAt:35,gRand:0,dRand:0,explosive:5,tech:5,durability:5};
 const posGroup=group(p);
 const posName=p.primaryPos||'';
 const isWing=/边|翼/.test(posName);
 const isCbDm=/中卫|后腰/.test(posName);
 const a=p.attributes||[];
 const pace=a[0]||5,carry=a[1]||5,stam=a[2]||5,pass=a[3]||5,ctrl=a[4]||5;
 const drib=a[5]||5,shot=a[6]||5,tack=a[7]||5,phys=a[8]||5,mental=a[9]||5;
 const head=a[10]||5,gk=a[11]||5;
 const obey=clamp(Number(p.preferences?.xObey)||0,-2,2);
 const explosive=(pace+drib+carry)/3;
 const tech=posGroup===0?(gk*0.7+pass*0.3):posGroup===1?(tack+pass+ctrl+head)/4:posGroup===3?(shot+ctrl+pass+head)/4:(pass+ctrl+shot+tack)/4;
 const durability=(stam+phys)/2;

 const lcSeed=Number.isInteger(p.lcSeed)?p.lcSeed:(hash('lc/'+(p.id||''))%1000);
 const uG=(hash('lcg/'+lcSeed+'/'+(p.id||''))%1000)/1000;
 const gRand=uG<0.12?-1:uG>=0.94?2:uG>=0.85?1:0;
 const uD=(hash('lcd/'+lcSeed+'/'+(p.id||''))%1000)/1000;
 const dRand=uD<0.13?-2:uD<0.32?-1:uD>=0.88?2:uD>=0.69?1:0;
 const uR=(hash('lcr/'+lcSeed+'/'+(p.id||''))%1000)/1000;
 const rRand=uR<0.25?-1:uR>=0.75?1:0;

 const baseG=posGroup===0?25:isCbDm?24:posGroup===3?22:isWing?22:23;
 const attrG=clamp((explosive-tech>=1.3?-1:0)+((tech>=7.2&&tech-explosive>=0.6)||mental>=8?1:0)+(obey>=1&&mental>=7?1:0),-1,2);
 const growthEnd=clamp(baseG+attrG+gRand+(p.lc?.gBonus||0),posGroup===0?23:20,posGroup===0?28:26);

 const baseD=posGroup===0?33:isCbDm?31:posGroup===3?29:isWing?29:30;
 const durD=durability>=8.5?2:durability>=7.5?1:durability<=5.0?-2:durability<=5.8?-1:0;
 const mindD=(mental>=8&&obey>=1)?2:((mental>=7&&obey>=1)||mental>=9)?1:(mental<=5&&obey<=-1)?-2:(mental<=4||obey<=-2)?-1:0;
 const speedPen=(posGroup!==0&&pace-(pass+ctrl)/2>=2.0)?-1:0;
 const attrD=clamp(durD+mindD+speedPen,-3,3);
 const declineStart=clamp(baseD+attrD+dRand+(p.lc?.dBonus||0),posGroup===0?31:27,posGroup===0?37:34);

 const healthTweak=(stam>=8&&mental>=8)?1:(stam<=4&&mental<=5)?-1:0;
 const minRetire=Math.min(posGroup===0?40:38,declineStart+2);
 const retireAt=Math.max(minRetire,clamp(declineStart+5+rRand+healthTweak+(p.lc?.rBonus||0),posGroup===0?34:31,posGroup===0?40:38));

 return {growthEnd,declineStart,retireAt,gRand,dRand,explosive,tech,durability};
}

export const isInGrowthPhase=(s,p)=>Boolean(p&&years(s,p)<=computeLifecycle(p).growthEnd);

export const maxSeasonBreaks=(s,p,c)=>(isInGrowthPhase(s,p)||(c===s.club&&Boolean(s.focusTraining?.[p.id])))?2:1;
export const seasonBreaksUsed=(s,p)=>p?.breakYear===s.season?(p.breakCount||1):0;
export const playerXp=p=>clamp(Number.isInteger(p?.xp)?p.xp:0,0,99);

export function agedResistChance(age,declineStart,docLevel=3){
 const over=Math.max(2,Math.round(age-declineStart));
 const base=over===2?0.34:over===3?0.18:0.07;
 const docBonus=clamp((docLevel-4)*0.015,0,0.08);
 const cap=over===2?0.42:over===3?0.25:0.12;
 return clamp(base+docBonus,0.05,cap);
}

export function applyDeterministicBreakthrough(s,p,c,why){
 if(!p||!why)return {ok:false};
 const maxB=maxSeasonBreaks(s,p,c);
 const usedB=seasonBreaksUsed(s,p);
 if(usedB>=maxB)return {ok:false};
 const rng=random(s,'xpbreak/'+p.id+'/'+s.season+'/'+(usedB+1));
 let detail;
 const item=signature(p);
 if(p.special==null&&item!=null&&rng()<0.28){
  p.special=item;
  detail='领悟「'+talentNames[item]+'」';
 }else{
  const g=group(p);
  const lc=computeLifecycle(p);
  const isPostGrowth=years(s,p)>lc.growthEnd;
  const canUp=i=>p.attributes[i]<(p.special===i?9:10);
  const techOpts=isPostGrowth?TECH_KEYS[g].filter(canUp):[];
  const options=techOpts.length?techOpts:keys[g].filter(canUp);
  if(!options.length){
   if(p.special==null&&item!=null){
    p.special=item;
    detail='领悟「'+talentNames[item]+'」';
   }else{
    return {ok:false};
   }
  }else{
   const i=options[Math.floor(rng()*options.length)];
   p.attributes[i]++;
   detail=skills[i]+'提升到 '+p.attributes[i];
  }
 }
 p.breakYear=s.season;
 p.breakCount=usedB+1;
 memory(s,p.id,why+'，'+detail);
 eventLog(s,c,'突破',p.id,why+'，'+detail);
 if(c===s.club){
  note(s,'break-'+s.season+'-'+p.id+'-'+p.breakCount,p.name+' · '+detail,why+'（实战成长满 100% 突破）。'+(p.special!=null?'招牌技能在上场时生效。':''),null,{uid:p.id});
 }
 return {ok:true,detail};
}

export function grantEventXp(s,p,c,deltaXp,why){
 if(!p||p.job!=='player'||!(deltaXp>0))return {ok:false,gained:0,broke:false,detail:''};
 const maxB=maxSeasonBreaks(s,p,c);
 const usedB=seasonBreaksUsed(s,p);
 if(usedB>=maxB)return {ok:true,gained:0,xp:playerXp(p),broke:false,detail:'',capped:true};
 const xpBefore=playerXp(p);
 const total=xpBefore+Math.round(deltaXp);
 let broke=false,detail='';
 if(total>=100){
  const res=applyDeterministicBreakthrough(s,p,c,why);
  if(res.ok){
   broke=true;detail=res.detail;
   p.xp=seasonBreaksUsed(s,p)>=maxB?0:clamp(total-100,0,95);
   if(c===s.club&&s.world.clubs[c]?.shirts?.includes(p.id)){
    s.growthAlerts??=[];
    const alertId='ga-'+s.season+'-ev-'+s.day+'-'+p.id+'-'+p.breakCount;
    if(!s.growthAlerts.some(a=>a.id===alertId)){
     s.growthAlerts.push({
      id:alertId,day:s.day,uid:p.id,name:p.name,
      num:shirtOf(s,c,p.id)||0,pos:p.primaryPos,rating:rating(p),detail,
      breaksUsed:seasonBreaksUsed(s,p),breaksMax:maxB,
     });
     if(s.growthAlerts.length>6)s.growthAlerts=s.growthAlerts.slice(-6);
    }
    if(rating(p)>=90)remember(s,'worldClass','在任内突破至位置评分 90 分');
   }
  }else{
   p.xp=99;
  }
 }else{
  p.xp=clamp(total,0,99);
 }
 return {ok:true,gained:broke?(100-xpBefore+p.xp):(p.xp-xpBefore),xp:playerXp(p),broke,detail,capped:false};
}

export function calcMatchXpGain(s,p,c,{goals=0,assists=0,cleanSheet=false}={}){
 if(!p||p.job!=='player')return 0;
 const a=years(s,p);
 const lc=computeLifecycle(p);
 const obey=clamp(Number(p.preferences?.xObey)||0,-2,2);
 const mental=p.attributes?.[9]??5;
 const focused=c===s.club&&Boolean(s.focusTraining?.[p.id]);
 let gain=0;
 if(a<=lc.growthEnd){
  gain=(a<=lc.growthEnd-2?5:3)+(mental>=7&&obey>=1?1:0);
 }else if(a<lc.declineStart){
  gain=a<=lc.growthEnd+2?2:1;
 }else{
  gain=0;
 }
 if(focused)gain+=7;
 const t=club(s,c);
 const trainer=t?.staff?.[2],asst=t?.staff?.[0];
 const eff=(trainer?.level||1)+(trainer?.trait==='academy'&&a<=lc.growthEnd?2:0);
 if(a<lc.declineStart||focused){
  if(eff>=7)gain+=2;
  else if(eff>=4)gain+=1;
 }
 if((trainer?.trait==='oldguard'||asst?.trait==='oldguard')&&a>=lc.declineStart-2&&(goals>0||assists>0||cleanSheet))gain+=1;
 const isVet=a>=lc.declineStart;
 if(goals>0)gain+=Math.min(10,goals*(isVet?2:5));
 if(assists>0)gain+=Math.min(6,assists*(isVet?1:3));
 if(cleanSheet&&group(p)<=1&&(a<lc.declineStart||focused))gain+=a<=lc.growthEnd?3:1;
 return Math.max(0,Math.round(gain));
}

function weightedPickAttr(pool,p,rng){
 const weights=pool.map(k=>Math.max(1,(p.attributes[k]||1)+(k===0||k===2?2:0)));
 const total=weights.reduce((a,b)=>a+b,0);
 let r=rng()*total;
 for(let i=0;i<pool.length;i++){
  r-=weights[i];
  if(r<=0)return pool[i];
 }
 return pool[pool.length-1];
}

export function calcOffseasonDecline(s,p,c,rng){
 if(!p||p.job!=='player')return [];
 const lc=computeLifecycle(p);
 const a=years(s,p);
 const over=a-lc.declineStart;
 if(over<0||p.lc?.shieldYear===s.season)return [];

 const baseChance=over===0?0.42:over===1?0.58:over===2?0.74:Math.min(0.94,0.84+(over-3)*0.05);
 const stam=p.attributes?.[2]||5,mental=p.attributes?.[9]||5;
 const obey=clamp(Number(p.preferences?.xObey)||0,-2,2);
 const resMod=(stam>=8?-0.07:stam<=5?0.09:0)+(mental>=8?-0.06:mental<=5?0.07:0)+(obey>=1?-0.06:obey<=-1?0.08:0);

 const t=club(s,c);
 const doc=t?.staff?.[3],fit=t?.staff?.[4];
 const avgStaff=((doc?.level||3)+(fit?.level||3))/2;
 const staffMod=clamp(-Math.max(0,avgStaff-4)*0.035-(doc?.trait==='academy'||doc?.trait==='oldguard'?0.025:0),-0.18,0);

 const riskMod=(p.lc?.riskYear===s.season?0.20:0)+(p.lc?.halfShieldYear===s.season?-0.20:0);
 const chance1=clamp(baseChance+resMod+staffMod+riskMod,0.08,0.96);
 if(rng()>chance1)return [];

 const pool=PHYS_POOL.filter(k=>(p.attributes[k]||1)>1);
 if(!pool.length)return [];
 const dropped=[];
 const j1=weightedPickAttr(pool,p,rng);
 dropped.push(j1);

 if(over>=2){
  const pool2=pool.filter(k=>k!==j1);
  if(pool2.length){
   const chance2=clamp((over-1)*0.20+resMod*0.5+staffMod*0.6+riskMod*0.5,0.05,0.70);
   if(rng()<chance2)dropped.push(weightedPickAttr(pool2,p,rng));
  }
 }
 return dropped;
}

export function cohesionToFamiliarity(val){
 const v=clamp(Math.round(Number.isFinite(Number(val))?Number(val):COHESION_INIT),0,100);
 if(v>=85)return 2;
 if(v>=70)return 1;
 if(v>=45)return 0;
 if(v>=25)return -1;
 return -2;
}

export function cohesionMeta(val){
 const value=clamp(Math.round(Number.isFinite(Number(val))?Number(val):COHESION_INIT),0,100);
 const fam=cohesionToFamiliarity(value);
 const table={
  2:{tierLabel:'默契纯熟',implPct:100},
  1:{tierLabel:'配合娴熟',implPct:80},
  0:{tierLabel:'磨合正常',implPct:60},
  '-1':{tierLabel:'略显生疏',implPct:40},
  '-2':{tierLabel:'阵脚生疏',implPct:0},
 };
 return {value,fam,...table[fam]};
}

export function previewLiveCohesion(s,clubId,formationIndex,starterIds=[]){
 const t=club(s,clubId);
 const base=clamp(Number.isInteger(t?.cohesion)?t.cohesion:COHESION_INIT,0,100);
 const hasPrevXI=Array.isArray(t?.lastStarters)&&t.lastStarters.length>=8;
 const changed=hasPrevXI?Math.max(0,starterIds.length-starterIds.filter(id=>t.lastStarters.includes(id)).length):0;
 const formChanged=Number.isInteger(t?.lastFormation)&&Number.isInteger(formationIndex)&&t.lastFormation!==formationIndex;
 const rotPenalty=changed<=2?0:(changed-2)*3;
 const formPenalty=formChanged?8:0;
 const effective=clamp(base-rotPenalty-formPenalty,0,100);
 return {
  base,effective,changed,formChanged,rotPenalty,formPenalty,
  ...cohesionMeta(effective),
  baseMeta:cohesionMeta(base),
 };
}

export function settleMatchProgression(s,w,f,day=0){
 if(!f?.result||!f.lineups)return;
 for(const c of [f.home,f.away]){
  const t=club(s,c);
  if(!t)continue;
  let usedForm,thisStarters;
  if(c===s.club){
   const activePlan=s.matchday?.key===w.kind+'-'+w.round?s.matchday:s.plan;
   usedForm=Number.isInteger(activePlan?.formation)?activePlan.formation:0;
   thisStarters=s.matchday?.key===w.kind+'-'+w.round&&Array.isArray(s.matchday.starters)
    ?s.matchday.starters.slice(0,11)
    :(f.lineups[c]||[]).slice(0,11).map(r=>r[0]);
  }else{
   const bossProf=s.world.people[t.boss]?.profile;
   usedForm=Number.isInteger(bossProf?.preferredFormation)?bossProf.preferredFormation:(t.persona?.formation??0);
   thisStarters=(f.lineups[c]||[]).slice(0,11).map(r=>r[0]);
  }
  const kept=Array.isArray(t.lastStarters)&&t.lastStarters.length>=8
   ?thisStarters.filter(id=>t.lastStarters.includes(id)).length
   :thisStarters.length;
  const changed=Math.max(0,thisStarters.length-kept);
  const sameForm=!Number.isInteger(t.lastFormation)||t.lastFormation===usedForm;
  const won=(f.home===c?f.result.home>f.result.away:f.result.away>f.result.home)||(w.kind==='cup'&&f.result.penaltyWinner===c);
  const stabDelta=changed<=1?5:changed===2?3:changed===3?1:changed===4?-2:-Math.min(12,2+(changed-4)*2);
  const formDelta=sameForm?(changed<=2?1:0):-4;
  const winDelta=won?1:0;
  const asstBonus=(stabDelta+formDelta>0&&(t.staff?.[0]?.level||1)>=6)?1:0;
  const cohBefore=clamp(Number.isInteger(t.cohesion)?t.cohesion:COHESION_INIT,0,100);
  const cohAfter=clamp(cohBefore+stabDelta+formDelta+winDelta+asstBonus,12,100);
  t.cohesion=cohAfter;
  t.lastFormation=usedForm;
  t.lastStarters=thisStarters.filter(Boolean).slice(0,11);

  const cleanSheet=(f.home===c?f.result.away:f.result.home)===0;
  const rows=[];
  for(const [uid,goals=0,assists=0,shirt=null] of (f.lineups[c]||[])){
   const p=s.world.people[uid];
   if(!p||p.job!=='player')continue;
   const maxB=maxSeasonBreaks(s,p,c);
   const usedB=seasonBreaksUsed(s,p);
   const xpBefore=playerXp(p);
   let gain=0,broke=false,breakDetail=null;
   if(usedB<maxB){
    const rawGain=calcMatchXpGain(s,p,c,{goals,assists,cleanSheet});
    const total=xpBefore+rawGain;
    if(total>=100){
     const why=goals>=2?'单场梅开二度实战突破':goals===1?'破门建功实战突破':assists>=1?'送出助攻实战突破':cleanSheet&&group(p)<=1?'零封防线实战突破':(c===s.club&&s.focusTraining?.[uid]?'重点培养实战突破':'持续实战历练突破');
     const res=applyDeterministicBreakthrough(s,p,c,why);
     if(res.ok){
      broke=true;
      breakDetail=res.detail;
      p.xp=seasonBreaksUsed(s,p)>=maxB?0:clamp(total-100,0,95);
     }else{
      p.xp=99;
     }
    }else{
     p.xp=clamp(total,0,99);
    }
    gain=broke?(100-xpBefore+p.xp):(p.xp-xpBefore);
   }
   rows.push({
    uid,name:p.name,num:Number.isInteger(shirt)?shirt:(shirtOf(s,c,uid)||0),
    gain,xpAfter:playerXp(p),broke,breakDetail,
   });
  }

  if(c===s.club){
   if(rows.some(x=>x.broke&&rating(s.world.people[x.uid])>=90)){
    remember(s,'worldClass','在任内突破至位置评分 90 分');
   }
   const top=rows
    .filter(x=>x.gain>0||x.broke)
    .sort((a,b)=>((b.broke?1000:0)+b.gain)-((a.broke?1000:0)+a.gain)||b.xpAfter-a.xpAfter)
    .slice(0,3);
   const breaks=rows
    .filter(x=>x.broke)
    .map(x=>({uid:x.uid,name:x.name,num:x.num,detail:x.breakDetail||'',rating:rating(s.world.people[x.uid])}));
   s.lastGrowth={
    fixtureId:f.id,day,
    cohesion:{
     before:cohBefore,after:cohAfter,delta:cohAfter-cohBefore,
     famBefore:cohesionToFamiliarity(cohBefore),famAfter:cohesionToFamiliarity(cohAfter),
    },
    top:top.map(x=>({uid:x.uid,name:x.name,num:x.num,gain:x.gain,xp:x.xpAfter,broke:x.broke,detail:x.breakDetail||''})),
    breaks,
   };
   for(const x of breaks){
    if(!t.shirts.includes(x.uid))continue;
    const p=s.world.people[x.uid];
    s.growthAlerts??=[];
    const alertId='ga-'+s.season+'-'+f.id+'-'+x.uid;
    if(!s.growthAlerts.some(a=>a.id===alertId)){
     s.growthAlerts.push({
      id:alertId,day,uid:x.uid,name:x.name,
      num:x.num||shirtOf(s,c,x.uid)||0,
      pos:p.primaryPos,rating:x.rating,detail:x.detail,
      breaksUsed:seasonBreaksUsed(s,p),
      breaksMax:maxSeasonBreaks(s,p,c),
     });
    }
   }
   if(Array.isArray(s.growthAlerts)&&s.growthAlerts.length>6){
    s.growthAlerts=s.growthAlerts.slice(-6);
   }
  }
 }
}

export function canShortlist(s,uid){
 const p=s?.world?.people?.[uid];
 if(!p||p.job!=='player')return false;
 if(s.world.clubs[s.club]?.shirts?.includes(uid))return false;
 if(s.world.clubs.some(t=>t.youth?.includes(uid)))return false;
 if((s.draft?.pool||[]).includes(uid))return false;
 if(retiring(s,p))return false;
 return true;
}

export function pruneShortlist(s){
 if(!Array.isArray(s.shortlist)){s.shortlist=[];return s.shortlist}
 const seen=new Set();
 s.shortlist=s.shortlist.filter(uid=>{
  if(seen.has(uid)||!canShortlist(s,uid))return false;
  seen.add(uid);return true;
 }).slice(0,MAX_SHORTLIST);
 return s.shortlist;
}

export function toggleShortlist(s,uid){
 pruneShortlist(s);
 const i=s.shortlist.indexOf(uid);
 if(i>=0){s.shortlist.splice(i,1);return {ok:true,added:false}}
 if(!canShortlist(s,uid))return {ok:false,reason:'该球员无法加入引援目标清单'};
 if(s.shortlist.length>=MAX_SHORTLIST)return {ok:false,reason:'引援目标清单最多收藏 '+MAX_SHORTLIST+' 人，请先移出旧目标'};
 s.shortlist.push(uid);
 return {ok:true,added:true};
}

export function defaultOutForTarget(s,targetId){
 const target=s?.world?.people?.[targetId];
 if(!target)return '';
 const t=s.world.clubs[s.club];
 const wantGk=isKeeper(target);
 const cands=t.shirts.map(id=>s.world.people[id]).filter(p=>p&&isKeeper(p)===wantGk).sort((a,b)=>rating(a)-rating(b));
 return cands[0]?.id||'';
}
