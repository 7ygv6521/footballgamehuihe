import {isKeeper,shirtOf} from './world.js';
import {clamp,years,club,random,memory,eventLog,note,rating} from './talent.js';
import {grantEventXp} from './progression.js';

export const MAX_INJURY_ROUNDS=6;
export const MAX_CLUB_INJURIES=3;

const INJURY_CATALOG={
 light:[
  {name:'肌肉疲劳',kind:'light'},
  {name:'脚踝轻微硬伤',kind:'light'},
  {name:'小腿拉扯酸痛',kind:'light'},
  {name:'大腿硬伤撞击',kind:'light'},
 ],
 mild:[
  {name:'大腿后侧轻度拉伤',kind:'mild'},
  {name:'腹股沟拉伤',kind:'mild'},
  {name:'脚踝轻度扭伤',kind:'mild'},
  {name:'小腿肌肉拉伤',kind:'mild'},
 ],
 moderate:[
  {name:'腘绳肌中度拉伤',kind:'moderate'},
  {name:'膝盖内侧副韧带轻扭',kind:'moderate'},
  {name:'脚踝中度扭伤',kind:'moderate'},
 ],
};

export function ensureInjuries(s){
 if(!s.injuries||typeof s.injuries!=='object'||Array.isArray(s.injuries))s.injuries={};
 return s.injuries;
}

export function injuryOf(s,uid){
 if(!uid||!s?.injuries)return null;
 const rec=s.injuries[uid];
 return rec&&rec.rounds>0?rec:null;
}

export function isInjured(s,uid){
 return Boolean(injuryOf(s,uid));
}

export function clubInjuries(s,clubId){
 const t=s?.world?.clubs?.[clubId];
 if(!t||!s?.injuries)return [];
 return t.shirts
  .map(uid=>s.injuries[uid]?.rounds>0?{uid,...s.injuries[uid]}:null)
  .filter(Boolean);
}

export function clearPlayerInjury(s,uid){
 if(s?.injuries&&uid&&s.injuries[uid])delete s.injuries[uid];
}

export function doctorStats(team){
 const doc=team?.staff?.[3];
 const lvl=clamp(Number(doc?.level)||1,1,10);
 const traitBonus=(doc?.trait==='academy'||doc?.trait==='oldguard')?0.05:0;
 const reduction=clamp((lvl-1)*0.043+traitBonus,0,0.35);
 const earlyHeal=clamp(0.06+(lvl-1)*0.032+(doc?.trait==='academy'?0.04:0),0.06,0.34);
 return {
  level:lvl,
  reduction,
  reductionPct:Math.round(reduction*100),
  earlyHeal,
  earlyHealPct:Math.round(earlyHeal*100),
 };
}

export function fitnessStats(team){
 const fit=team?.staff?.[4];
 const lvl=clamp(Number(fit?.level)||1,1,10);
 const traitBonus=fit?.trait==='academy'?0.2:0;
 const extraPerDay=clamp((lvl-1)*0.22+traitBonus,0,1.8);
 return {
  level:lvl,
  recoveryPerDay:Number((7.5+extraPerDay).toFixed(2)),
  extraPerWeek:Math.round(extraPerDay*7),
 };
}

export function preMatchRisk(energy){
 const e=Number.isFinite(Number(energy))?Number(energy):100;
 if(e<62)return {level:'high',badge:'🔴 拉伤高危',short:'高危',desc:'体能逼近红线（'+Math.round(e)+'），本场硬上拉伤风险高'};
 if(e<76)return {level:'warn',badge:'⚠ 疲劳风险',short:'疲劳',desc:'连续出战略显疲惫（'+Math.round(e)+'），建议酌情轮换'};
 return {level:'safe',badge:'',short:'',desc:''};
}

export function calcInjuryChance(s,clubId,p,postEnergy){
 const e=clamp(Number.isFinite(Number(postEnergy))?Number(postEnergy):75,0,100);
 let base;
 if(e>=65){
  base=0.005;
 }else if(e>=45){
  base=0.045+((65-e)/20)*0.025;
 }else{
  base=0.14+Math.min(1,(45-e)/25)*0.08;
 }
 const pAge=years(s,p);
 const stam=p.attributes?.[2]??5;
 const ageMod=pAge>=31?1.12:pAge<=21?0.92:1.0;
 const durMod=stam>=8?0.85:stam<=4?1.18:1.0;
 const gkMod=isKeeper(p)?0.50:1.0;
 const doc=doctorStats(club(s,clubId));
 return clamp(base*ageMod*durMod*gkMod*(1-doc.reduction),0.001,0.28);
}

function rollInjuryDetail(postEnergy,rng){
 let rounds,tier;
 if(postEnergy>=65){
  rounds=rng()<0.92?1:2;
  tier='light';
 }else if(postEnergy>=45){
  const r=rng();
  rounds=r<0.42?1:r<0.78?2:3;
  tier=rounds<=2?'light':'mild';
 }else{
  const r=rng();
  rounds=r<0.22?2:r<0.55?3:r<0.78?4:r<0.92?5:6;
  tier=rounds<=2?'light':rounds<=4?'mild':'moderate';
 }
 rounds=clamp(rounds,1,MAX_INJURY_ROUNDS);
 const list=INJURY_CATALOG[tier];
 const picked=list[Math.floor(rng()*list.length)];
 return {rounds,total:rounds,name:picked.name,kind:picked.kind};
}

function pushBuzz(s,item){
 s.buzz??=[];
 s.buzzSeq=(s.buzzSeq||0)+1;
 s.buzz.unshift({id:'bz-'+s.season+'-'+s.buzzSeq,day:s.day,...item});
 if(s.buzz.length>24)s.buzz=s.buzz.slice(0,24);
}

export function tickAndSettleWeekInjuries(s,w){
 const injMap=ensureInjuries(s);
 const playedClubs=new Set();
 const playedFixtureByClub=new Map();
 for(const f of w.games||[]){
  if(!f.result||f.away===null)continue;
  playedClubs.add(f.home);playedClubs.add(f.away);
  playedFixtureByClub.set(f.home,f);playedFixtureByClub.set(f.away,f);
 }
 // Also include clubs in other divisions that finished fast-sim games this week
 if(w.otherDivs&&typeof w.otherDivs==='object'){
  for(const list of Object.values(w.otherDivs)){
   for(const extra of list||[]){
    if(!extra.result||extra.away===null)continue;
    playedClubs.add(extra.home);playedClubs.add(extra.away);
    playedFixtureByClub.set(extra.home,extra);playedFixtureByClub.set(extra.away,extra);
   }
  }
 }

 // 1. Tick recovery for all injured players whose club just completed a match week
 for(const [uid,rec] of Object.entries(injMap)){
  const p=s.world.people[uid];
  if(!p||p.job!=='player'){delete injMap[uid];continue;}
  const cid=s.world.contracts[uid]?.club;
  if(cid==null){delete injMap[uid];continue;}
  if(!playedClubs.has(cid))continue;
  rec.rounds=Math.max(0,(rec.rounds||1)-1);
  // Doctor early-recovery chance on 3–6 round injuries (once per injury)
  if(rec.rounds>=2&&rec.total>=3&&!rec.healedEarly){
   const doc=doctorStats(club(s,cid));
   const rngHeal=random(s,'injheal/'+w.kind+'/'+w.round+'/'+uid);
   if(rngHeal()<doc.earlyHeal){
    rec.rounds=Math.max(1,rec.rounds-1);
    rec.healedEarly=true;
    if(cid===s.club){
     const docName=s.world.people[club(s,cid)?.staff?.[3]?.id]?.name||'队医组';
     note(s,'heal-'+s.season+'-'+w.kind+'-'+w.round+'-'+uid,
      '队医妙手回春 · '+p.name+' 提前 1 轮复出',
      docName+'（Lv'+doc.level+'）针对'+p.name+'的「'+rec.name+'」制定了专项理疗方案，恢复速度超出预期，伤停缩短 1 轮（现剩余 '+rec.rounds+' 轮）。',
      null,{uid});
     eventLog(s,cid,'医疗',uid,'队医 '+docName+' 理疗奏效，'+p.name+' 提前 1 轮康复');
    }
   }
  }
  if(rec.rounds<=0){
   delete injMap[uid];
   if(cid===s.club){
    eventLog(s,cid,'康复',uid,p.name+' 伤愈归队，恢复合练');
   }
  }
 }

 // 2. Check Substitute Hero (临危受命) for user's club when a regular was injured (>=2 rounds total)
 const userInjuredBefore=clubInjuries(s,s.club).filter(x=>x.total>=2);
 const userFix=playedFixtureByClub.get(s.club);
 if(userInjuredBefore.length&&userFix?.result&&userFix.lineups?.[s.club]){
  const r=userFix.result;
  const userGoals=userFix.home===s.club?r.home:r.away;
  const oppGoals=userFix.home===s.club?r.away:r.home;
  if(userGoals>=oppGoals){
   const heroes=(userFix.lineups[s.club]||[]).filter(([uid,goals=0,assists=0])=>{
    const p=s.world.people[uid];
    if(!p||isInjured(s,uid))return false;
    const isYoungOrBench=years(s,p)<=23||!s.plan.starters.includes(uid);
    return isYoungOrBench&&(goals>0||assists>0);
   }).map(([uid])=>uid);
   if(heroes.length){
    const heroUid=heroes[0];
    const hero=s.world.people[heroUid];
    const injuredRef=s.world.people[userInjuredBefore[0].uid];
    const xpRes=grantEventXp(s,hero,s.club,18,'临危受命顶替伤员表现亮眼');
    pushBuzz(s,{
     kind:'squad',
     author:hero.name,
     tag:club(s).name+' · 临危受命',
     uid:heroUid,
     club:s.club,
     text:(injuredRef?injuredRef.name+' 伤缺期间，':'主力伤缺期间，')+hero.name+' 临危受命贡献关键表现帮助球队拿分，更衣室士气大振'+(xpRes.broke?'并顺势突破！':'（额外成长 +18%）。'),
    });
    memory(s,heroUid,'在队友伤停期间临危受命立功');
   }
  }
 }

 // 3. Roll post-match injuries across all clubs that played this week (strict caps: <=3 per club, <=6 rounds)
 for(const cid of playedClubs){
  const t=club(s,cid);
  if(!t)continue;
  let activeCount=clubInjuries(s,cid).length;
  if(activeCount>=MAX_CLUB_INJURIES)continue;
  const f=playedFixtureByClub.get(cid);
  let participants=[];
  if(f?.lineups?.[cid]?.length){
   participants=f.lineups[cid].map(([uid])=>{
    const rec=s.energy?.[uid];
    const postE=Number.isFinite(rec?.value)?rec.value:72;
    return {uid,stamina:postE};
   });
  }else{
   const healthy=t.shirts.filter(uid=>!isInjured(s,uid));
   const gks=healthy.filter(uid=>isKeeper(s.world.people[uid])).slice(0,1);
   const outs=healthy.filter(uid=>!isKeeper(s.world.people[uid])).slice(0,10);
   participants=[...gks,...outs].map(uid=>{
    const prev=s.energy?.[uid];
    const preE=prev?Math.min(100,prev.value+fitnessStats(t).recoveryPerDay*Math.max(0,(s.day||0)-prev.day)):95;
    const drain=isKeeper(s.world.people[uid])?10:28;
    return {uid,stamina:clamp(Math.round(preE-drain),28,95)};
   });
  }
  for(const {uid,stamina} of participants){
   if(activeCount>=MAX_CLUB_INJURIES)break;
   const p=s.world.people[uid];
   if(!p||p.job!=='player'||!t.shirts.includes(uid)||isInjured(s,uid))continue;
   const chance=calcInjuryChance(s,cid,p,stamina);
   const rng=random(s,'injroll/'+w.kind+'/'+w.round+'/'+cid+'/'+uid);
   if(rng()<chance){
    const detail=rollInjuryDetail(stamina,rng);
    injMap[uid]={...detail,sinceDay:s.day||0,club:cid,healedEarly:false};
    activeCount++;
    memory(s,uid,'赛后遭遇'+detail.name+'，休战 '+detail.rounds+' 轮');
    if(cid===s.club){
     const num=shirtOf(s,cid,uid)||0;
     eventLog(s,cid,'伤病',uid,p.name+'（'+num+'号）'+detail.name+'，预计缺阵 '+detail.rounds+' 轮');
     note(s,'inj-'+s.season+'-'+w.kind+'-'+w.round+'-'+uid,
      '医疗报告 · '+p.name+' '+detail.name+'（休 '+detail.rounds+' 轮）',
      p.name+'（'+num+'号，终场体能 '+Math.round(stamina)+'）在赛后医疗检查中确诊「'+detail.name+'」，将休战 '+detail.rounds+' 轮（队医 Lv'+doctorStats(t).level+' 已介入理疗'+(detail.rounds>=3?'，有 '+doctorStats(t).earlyHealPct+'% 几率提前 1 轮复出':'')+'）。伤停期间无法强行出战，请安排替补或小将顶班。',
      null,{uid});
     if(rating(p)>=76||detail.rounds>=4){
      pushBuzz(s,{
       kind:'media',
       author:'队报伤情快讯',
       tag:t.name+' · 医疗室',
       uid,
       club:cid,
       text:t.name+' '+p.name+' 确诊「'+detail.name+'」将缺阵 '+detail.rounds+' 轮，替补席深度迎来考验。',
      });
     }
    }
   }
  }
 }
}

export function rehabOffseasonInjuries(s){
 const injMap=ensureInjuries(s);
 for(const [uid,rec] of Object.entries(injMap)){
  const p=s.world.people[uid];
  if(!p||p.job!=='player'||s.world.contracts[uid]?.club==null){
   delete injMap[uid];
   continue;
  }
  rec.rounds=Math.max(0,(rec.rounds||0)-2);
  if(rec.rounds<=0)delete injMap[uid];
 }
}
