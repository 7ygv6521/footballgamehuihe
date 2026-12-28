import {chapters,checkEligible,finishFixture,endLifeYear,blocked} from './life-game.js';
import {seasonEnd,teamCare} from './people.js';

import {beginCareer,experience,closeRound} from './director.js';
import {waiting,restoreCover} from './calendar.js';
import {refreshGoals,openYear,afterGame,matchDay,ban,banById,availableEnergy,availableEnergyById,promptSeasonSponsor} from './calendar.js';
export {matchDay,ban,banById,availableEnergy,availableEnergyById};
import {buildWorld,isKeeper,personId,shirtOf,strength,seeded} from './world.js';
import {profile} from '../coach/policy.js';
import {archive,enterStats} from './reports.js';
import {initCoach,remember,powerRank,coachOfYear} from './honours.js';
import {squadStrength} from './roster.js';
import {createSeasonSchedule} from './schedule.js';
import {retireDisplacedCoach,pickNewHeadCoach,updateClubMatchRecords,settleSeasonHonours,ensureJianghuWorld} from './legends.js';
import {settleMatchProgression,pruneShortlist,COHESION_INIT} from './progression.js';
import {hash} from './talent.js';
import {ensureJianghu} from './jianghu.js';
import {
 openingClubCash,calcBoardInjectCap,syncClubEconomyFields,
 clubBasePoolFixed,allocateMidPool,computeMidPoolWeights,
 contractTier,playerTargetTier,playerTierWage,LEAGUE_MID_POOL,
} from './economy.js';

import {CLUB_PERSONAS,selectXIForFormation} from './club-personas.js';
export const CLUBS = ['海港城','江南联','山城竞技','北川','滨海蓝星','松林','河西联','南岭','东湖城','西湾'];
export const CUP = ['杯赛资格赛','杯赛八强','杯赛半决赛','杯赛决赛'];
export const STORE_KEY = 'football-career-v566-preview';
export const defaultPlan = (world,club) => {
  const t=world.clubs[club],people=world.people;
  if(world.mode&&world.mode!=='classic'){
   const persona=t.persona||CLUB_PERSONAS[club]||CLUB_PERSONAS[0];
   const formation=Number.isInteger(persona.formation)?persona.formation:0;
   const starters=selectXIForFormation(world,club,formation);
   if(starters.length===11){
    return {formation,starters,order:persona.defaultOrder||'attack',lane:persona.defaultLane||'balanced'};
   }
  }
  const gks=t.shirts.filter(uid=>isKeeper(people[uid]));
  const out=t.shirts.filter(uid=>!isKeeper(people[uid]));
  return {formation:0,starters:[gks[0],...out.slice(0,10)],order:'attack',lane:'balanced'};
};
const cupDates = new Map([[2,0],[6,1],[12,2],[18,3]]);
export function createSeason(club,random=Math.random,previous=null,options={}) {
  if (!Number.isInteger(club)||!CLUBS[club]||previous&&currentWeek(previous)) throw Error('教练与球队绑定');
  if(previous&&(blocked(previous)||waiting(ensureCareer(previous))))throw Error('请先处理收件箱');
  const draw=createSeasonSchedule(CLUBS.map((_,i)=>i),random);
  const weeks=[];
  const make=(kind,round,pairs)=>({kind,round,games:pairs.map(([home,away],i)=>({id:kind+'-'+round+'-'+i,home,away,result:null}))});
  draw.leagueRounds.forEach((pairs,i)=>{
    weeks.push(make('league',i+1,pairs));
    if(cupDates.has(i+1)) weeks.push(make('cup',cupDates.get(i+1),i===1?draw.cupOpening:[]));
  });
  // A new career can coexist with a stale match tab from a former season.
  const world=previous?structuredClone(previous.world):buildWorld(CLUBS,club,options);
  const manager=initCoach(previous?.manager);
  const switched=Boolean(previous&&club!==previous.club);
 if(switched){
  const oldClub=previous.club,managerId=world.managerId;
  const oldTeam=world.clubs[oldClub],newTeam=world.clubs[club];
  const displacedId=newTeam.boss,displaced=world.people[displacedId];
  const tmpS={world,season:previous.season+1,club,day:-7};
  if(displaced&&!displaced.human)retireDisplacedCoach(tmpS,displacedId,club);
  newTeam.boss=managerId;
  newTeam.cohesion=46;delete newTeam.lastFormation;delete newTeam.lastStarters;
  oldTeam.cohesion=46;delete oldTeam.lastFormation;delete oldTeam.lastStarters;
  world.contracts[managerId]={club,wageK:0,job:'coach'};
  const repCoach=pickNewHeadCoach(tmpS,oldClub,'switch'+previous.season);
  const fromYear=manager.stints.length?manager.stints.at(-1).to+1:1;
  manager.stints.push({club:oldClub,from:fromYear,to:previous.season,reason:'接受执教邀约换队'});
  manager.clubStreak=0;
  (world.people[managerId].life??=[]).push([previous.season,125,'接受邀约转投'+newTeam.name,null]);
  world.changes=(world.changes||[]).concat([
   {season:previous.season,c:oldClub,prior:managerId,name:world.people[managerId].name,detail:oldTeam.name+' 由'+repCoach.name+'接任主帅'},
   {season:previous.season,c:club,prior:displacedId,name:displaced?.name||'',detail:newTeam.name+' 签约'+world.people[managerId].name},
  ]).slice(-30);
 }
  const s={schema:6,session:previous?.session,revision:previous?.revision||0,world,stats:{},strength:CLUBS.map((_,i)=>strength({world},i)),manager,season:(previous?.season||0)+1,club,weeks,plan:previous&&!switched?structuredClone(previous.plan):defaultPlan(world,club),matchday:null,cover:[],focusTraining:{},buzz:[],buzzSeq:0,ceremonies:[],offseason:null,shortlist:(previous?.shortlist||[]).slice(0,12),lastGrowth:null,growthAlerts:[],offers:[],preContracts:[],
    discipline:previous?Object.fromEntries(Object.entries(previous.discipline).filter(([,v])=>v.ban>0).map(([k,v])=>[k,{ban:v.ban,yellow:0}])):{},
    history:previous?[...previous.history,archive(previous,table(previous),cupWinner(previous))]:[]};
  if(previous?.life)s.life=structuredClone(previous.life);
  openYear(s);refreshGoals(s);beginCareer(s,previous);
  pruneShortlist(s);
  for(const t of world.clubs){
   if(!Number.isInteger(t.lastFormation)){
    t.lastFormation=t.id===s.club?s.plan.formation:(world.people[t.boss]?.profile?.preferredFormation??t.persona?.formation??0);
   }
   if(!Array.isArray(t.lastStarters)||t.lastStarters.length<8){
    t.lastStarters=t.id===s.club?[...s.plan.starters]:selectXIForFormation(world,t.id,t.lastFormation);
   }
  }
  s.strength=CLUBS.map((_,i)=>strength(s,i));
  if(!s.draft.active)promptSeasonSponsor(s);
  return s;
}
export const label=w=>w.kind==='cup'?CUP[w.round]:'联赛第 '+w.round+' 轮';
export const currentWeek=s=>s.weeks.find(w=>!w.games.length||w.games.some(f=>f.away!==null&&!f.result));
export const winner=f=>f.away===null?f.home:(f.result.home===f.result.away?f.result.penaltyWinner:(f.result.home>f.result.away?f.home:f.away));
export const cupWinner=s=>{const f=s.weeks.at(-1).games[0];return f?.result?winner(f):null};
function standingsRow(club) {
  return {club,played:0,w:0,d:0,l:0,gf:0,ga:0,pts:0};
}
function tally(row,scored,conceded) {
  row.played++;
  row.gf+=scored;
  row.ga+=conceded;
  if(scored>conceded){row.w++;row.pts+=3}
  else if(scored===conceded){row.d++;row.pts++}
  else row.l++;
}
function compareRecord(a,b) {
  return b.pts-a.pts || (b.gf-b.ga)-(a.gf-a.ga) || b.gf-a.gf;
}
export function table(s) {
  const played=s.weeks.filter(w=>w.kind==='league').flatMap(w=>w.games.filter(f=>f.result));
  const rows=CLUBS.map((_,club)=>standingsRow(club));
  for(const {home,away,result} of played){
    tally(rows[home],result.home,result.away);
    tally(rows[away],result.away,result.home);
  }
  rows.sort(compareRecord);
  const ranked=[];
  for(let start=0;start<rows.length;){
    let end=start+1;
    while(end<rows.length && compareRecord(rows[start],rows[end])===0)end++;
    const group=rows.slice(start,end);
    if(group.length>1){
      // Keep the same group for all three head-to-head criteria, including circular ties.
      const peers=new Map(group.map(r=>[r.club,standingsRow(r.club)]));
      for(const {home,away,result} of played){
        if(!peers.has(home)||!peers.has(away))continue;
        tally(peers.get(home),result.home,result.away);
        tally(peers.get(away),result.away,result.home);
      }
      group.sort((a,b)=>compareRecord(peers.get(a.club),peers.get(b.club)) || b.w-a.w || a.club-b.club);
    }
    ranked.push(...group);
    start=end;
  }
  return ranked;
}
export function recordResult(s,id,result) {
  const w=currentWeek(s), f=w?.games.find(g=>g.id===id);
  if(blocked(s)||waiting(s)||s.draft?.active||!f||f.away===null||f.result) return false;
  if(![result.home,result.away].every(n=>Number.isInteger(n)&&n>=0))throw Error('比分无效');
  if(w.kind==='cup'&&result.home===result.away&&![f.home,f.away].includes(result.penaltyWinner))throw Error('杯赛需要决出胜负');
  ensureCareer(s);checkEligible(s,w,f);
  for(const club of [f.home,f.away]){
    const clubIds=new Set([...s.world.clubs[club].shirts,...(s.cover||[]).filter(x=>x.c===club).map(x=>x.uid)]);
    for(const uid of clubIds){
      const d=s.discipline[w.kind+'/'+uid];if(d?.ban)d.ban--;
    }
    for(const [k,card] of Object.entries(result.cards?.[club]||{})){
      const uid=personId(s,club,k);if(!uid)continue;
      const d=s.discipline[w.kind+'/'+uid]??={yellow:0,ban:0};
      if(['red','secondYellow','yellowAndRed'].includes(card))d.ban++;
      if((card==='yellow'||card==='yellowAndRed')&&w.kind==='league'&&++d.yellow===5){d.ban++;d.yellow=0}
    }
  }
  // Only commit completed fixtures. A bye or suspension retains the last played date.
  const {energy,appearances,...matchResult}=result;
  enterStats(s,f,result);
  for(const club of [f.home,f.away]){
    for(const [k,value] of Object.entries(energy?.[club]??{})){
      const uid=personId(s,club,k);
      if(uid&&Number.isFinite(value))(s.energy??={})[uid]={day:matchDay(w),value:Math.max(0,Math.min(100,value))};
    }
  }
  if(matchResult.report){
    const {goals,counts,metrics,coachNotes,turnaround}=matchResult.report;
    f.report={counts,goals:goals.map(([r,c,uidOrNum,a,b,kind,shirtOrActor])=>{
      const uid=typeof uidOrNum==='string'&&s.world.people[uidOrNum]?uidOrNum:(uidOrNum?personId(s,shirtOrActor,uidOrNum):null);
      const shirt=Number.isInteger(shirtOrActor)&&shirtOrActor>=1&&shirtOrActor<=99?shirtOrActor:(uid?shirtOf(s,c,uid):null);
      return [r,c,uid,a,b,kind,shirt];
    }),...(metrics?{metrics}:{}),...(Array.isArray(coachNotes)&&coachNotes.length?{coachNotes}:{}),...(turnaround?{turnaround:1}:{})};
    delete matchResult.report;
  }
  f.result=matchResult;
  f.lineups={};
  for(const c of [f.home,f.away]){
    f.lineups[c]=Object.entries(appearances?.[c]||{}).map(([k,v])=>{
      const uid=personId(s,c,k);
      const shirt=Number.isInteger(v[2])?v[2]:(shirtOf(s,c,uid)||null);
      return [uid,v[0]||0,v[1]||0,shirt];
    }).filter(row=>row[0]);
    experience(s,c,f.lineups[c].map(row=>row[0]));
    teamCare(s,c,f.lineups[c].map(row=>row[0]));
  }
  settleMatchProgression(s,w,f,matchDay(w));
  updateClubMatchRecords(s,w,f);
  if(w.kind==='cup'&&w.round<3&&w.games.every(g=>g.away===null||g.result)){
    const next=s.weeks.find(n=>n.kind==='cup'&&n.round===w.round+1);
    const entrants=w.games.map(winner);
    next.games=[];
    for(let i=0;i<entrants.length;i+=2)next.games.push({id:'cup-'+next.round+'-'+i/2,home:entrants[i],away:entrants[i+1],result:null});
  }
  noteMatch(s,w,f);
  if(w.kind==='league'&&w.round===18&&w.games.every(g=>g.result))closeLeague(s);
  if(w.kind==='cup'&&w.round===3)closeCup(s);
  finishFixture(s,w,f);afterGame(s,w,f,table,currentWeek(s));
  if(currentWeek(s)!==w){restoreCover(s,w);closeRound(s,w);chapters(s,w,table(s))}
  if(!currentWeek(s)){endLifeYear(s);settleSeasonHonours(s,table(s),cupWinner(s));seasonEnd(s,table(s),cupWinner(s))}
  return true;
}

function noteMatch(s,w,f){
 if(!f.result||![f.home,f.away].includes(s.club))return;
 const home=f.home===s.club,opponent=home?f.away:f.home;
 const r=f.result,a=home?r.home:r.away,b=home?r.away:r.home;
 const deficit=home?r.homeDeficit:r.awayDeficit;
 if(a>b&&deficit>=3)remember(s,'turnaround',
  label(w)+'，一度落后 '+deficit+' 球，最终 '+a+'–'+b+' 击败'+CLUBS[opponent],f.id);
}
function closeLeague(s){
 const rows=table(s);
 if(rows.some(r=>r.played!==18))return;
 const i=rows.findIndex(r=>r.club===s.club),me=rows[i],rank=powerRank(s,s.club);
 const half=table({weeks:s.weeks.filter(w=>w.kind==='league'&&w.round<=9)});
 const mid=half.findIndex(r=>r.club===s.club)+1;
 if(mid>=9&&i<5)remember(s,'recovery','半程第 '+mid+' 名，最终升至第 '+(i+1)+' 名');
 if(i===0){
  remember(s,'champ',me.pts+' 分，'+me.w+' 胜 '+me.d+' 平 '+me.l+' 负');
  if(rank>=8)remember(s,'dark','开季阵容实力第 '+rank+' 名，赛季末登顶');
  if(!me.l)remember(s,'unbeaten','18 轮联赛保持不败');
 }
 s.best=coachOfYear(s,rows);s.bestName=s.world.people[s.world.clubs[s.best].boss].name;
 if(s.best===s.club)remember(s,'best','开季实力第 '+rank+' 名，联赛第 '+(i+1)+' 名');
}
function closeCup(s){
 if(cupWinner(s)!==s.club)return;
 const f=s.weeks.at(-1).games[0],r=f.result;
 const final='决赛 '+CLUBS[f.home]+' '+r.home+'–'+r.away+' '+CLUBS[f.away];
 remember(s,'cup',final+(r.penalties?'，点球 '+r.penalties.join('–'):''));
 if(table(s)[0].club===s.club)remember(s,'double','同一赛季赢得联赛和杯赛');
}

export const MIGRATED_SAVE=Symbol('migratedSave');
export function migrateCareerSave(s){
 if(!s?.career63||!s?.world||!Array.isArray(s.world.clubs)||s.world.clubs.length!==10)return false;
 const w=s.world;
 let touched=false;
 if(!w.figuresSeeded||!Array.isArray(w.pundits)||!Array.isArray(w.staffPool)||!Array.isArray(w.coachPool))touched=true;
 if(s.shortlist==null){s.shortlist=[];touched=true}
 if(s.growthAlerts==null){s.growthAlerts=[];touched=true}
 if(s.focusTraining==null){s.focusTraining={};touched=true}
 if(s.buzz==null){s.buzz=[];touched=true}
 if(s.buzzSeq==null){s.buzzSeq=0;touched=true}
 if(s.ceremonies==null){s.ceremonies=[];touched=true}
 if(s.lastGrowth===undefined){s.lastGrowth=null;touched=true}
 if(!Array.isArray(s.offers)){s.offers=[];touched=true}
 if(!Array.isArray(s.preContracts)){s.preContracts=[];touched=true}
 const needMidAlloc=w.clubs.some(t=>!Number.isInteger(t.midPool)||t.midPool<4800||t.midPool>21600)||w.clubs.reduce((a,t)=>a+(t.midPool||0),0)!==LEAGUE_MID_POOL;
 const midAllocs=needMidAlloc?allocateMidPool(computeMidPoolWeights(s)):null;
 for(const t of w.clubs){
  if(t.cohesion==null){t.cohesion=COHESION_INIT;touched=true}
  if(t.fanHeat==null){t.fanHeat=60;touched=true}
  if(t.boardFactor==null){t.boardFactor=100;touched=true}
  if(!Number.isInteger(t.basePool)||t.basePool<=0){t.basePool=clubBasePoolFixed(t);touched=true}
  if(midAllocs){t.midPool=midAllocs[t.id];touched=true}
  if(!Number.isInteger(t.basePaid)){t.basePaid=Math.round(t.basePool*0.40);touched=true}
  if(!Number.isInteger(t.midPaid)){t.midPaid=Math.round(t.midPool*0.40);touched=true}
  if(!Number.isInteger(t.salesCash)){t.salesCash=0;touched=true}
  if(!Number.isInteger(t.opCash)){
   const legacyCash=Number.isInteger(t.cash)&&t.cash>=0?Math.min(t.cash,t.basePool+t.midPool):Math.round((t.basePool+t.midPool)*0.40);
   t.opCash=Math.max(0,legacyCash-t.salesCash);
   t.cash=t.opCash+t.salesCash;
   t.balance=t.cash;
   touched=true;
  }
  if(!Number.isInteger(t.boardInjectCap)){
   t.boardInjectCap=calcBoardInjectCap(t.fanHeat,t.boardFactor);
   t.boardInjectUsed=0;
   touched=true;
  }
  if(!Array.isArray(t.listed)){t.listed=[];touched=true}
  else{const clean=t.listed.filter(id=>t.shirts.includes(id)).slice(0,4);if(clean.length!==t.listed.length){t.listed=clean;touched=true}}
  if(t.pool==null){t.pool=t.basePool+t.midPool;touched=true}
  if(t.wageBill==null){t.wageBill=0;touched=true}
  if(!t.records||!Array.isArray(t.legends))touched=true;
  if(!Number.isInteger(t.lastFormation)){
   t.lastFormation=t.id===s.club?(s.plan?.formation??0):(w.people[t.boss]?.profile?.preferredFormation??t.persona?.formation??0);
   touched=true;
  }
  if(!Array.isArray(t.lastStarters)||t.lastStarters.length<8){
   t.lastStarters=t.id===s.club&&Array.isArray(s.plan?.starters)?[...s.plan.starters]:selectXIForFormation(w,t.id,t.lastFormation);
   touched=true;
  }
  for(const uid of t.shirts){
   const a=w.contracts[uid],p=w.people[uid];
   if(a&&p&&a.tier==null){
    a.wageK=playerTierWage(playerTargetTier(p));
    a.tier=contractTier(a.wageK);
    a.signedSeason??=a.since??s.season;
    touched=true;
   }
  }
  for(const yid of (t.youth||[])){
   const ya=w.contracts[yid];
   if(ya&&(ya.wageK!==0||ya.tier==null)){ya.wageK=0;ya.tier=3;touched=true}
  }
  syncClubEconomyFields(s,t.id);
 }
 for(const p of Object.values(w.people||{})){
  if(!p||p.job!=='player')continue;
  if(p.xp==null){p.xp=0;touched=true}
  if(p.lcSeed==null){p.lcSeed=hash('lc/'+p.id+'/'+(w.seed||1))%1000;touched=true}
 }
 ensureJianghuWorld(s);
 if(s.life?.v===2)ensureJianghu(s);
 if(touched)s[MIGRATED_SAVE]=true;
 return touched;
}
export function ensureCareer(s){
 if(!s?.career63)throw Error('请使用 V6.3 的生涯存档。旧生涯可在原版继续，进度不会被覆盖。');
 migrateCareerSave(s);
 return s;
}
