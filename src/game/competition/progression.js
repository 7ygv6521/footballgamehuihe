import {isKeeper,shirtOf} from './world.js';
import {clamp,group,rating,years,club,random,memory,eventLog,note,retiring,keys,signature,skills,talentNames} from './talent.js';
import {remember} from './honours.js';

export const COHESION_INIT=58;
export const MAX_SHORTLIST=12;

export const maxSeasonBreaks=(s,p,c)=>(years(s,p)<=21||(c===s.club&&Boolean(s.focusTraining?.[p.id])))?2:1;
export const seasonBreaksUsed=(s,p)=>p?.breakYear===s.season?(p.breakCount||1):0;
export const playerXp=p=>clamp(Number.isInteger(p?.xp)?p.xp:0,0,99);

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
  const options=keys[group(p)].filter(i=>p.attributes[i]<(p.special===i?9:10));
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

export function calcMatchXpGain(s,p,c,{goals=0,assists=0,cleanSheet=false}={}){
 if(!p||p.job!=='player')return 0;
 const a=years(s,p);
 const focused=c===s.club&&Boolean(s.focusTraining?.[p.id]);
 let gain=a<=21?6:a<=25?2:a<=29?1:0;
 if(focused)gain+=7;
 const t=club(s,c);
 const trainer=t?.staff?.[2],asst=t?.staff?.[0];
 const eff=(trainer?.level||1)+(trainer?.trait==='academy'&&a<=22?2:0);
 if(eff>=7)gain+=2;
 else if(eff>=4)gain+=1;
 if((trainer?.trait==='oldguard'||asst?.trait==='oldguard')&&a>=27&&(goals>0||assists>0||cleanSheet))gain+=1;
 if(goals>0)gain+=Math.min(10,goals*(a>=30?2:5));
 if(assists>0)gain+=Math.min(6,assists*(a>=30?1:3));
 if(cleanSheet&&group(p)<=1)gain+=a<=25?3:1;
 return Math.max(0,Math.round(gain));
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
