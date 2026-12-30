import {chapters,checkEligible,finishFixture,endLifeYear,blocked} from './life-game.js';
import {seasonEnd,teamCare,setup} from './people.js';

import {beginCareer,experience,closeRound,populateYouth} from './director.js';
import {waiting,restoreCover,settleClubMatchEconomy} from './calendar.js';
import {refreshGoals,openYear,afterGame,matchDay,ban,banById,availableEnergy,availableEnergyById,promptSeasonSponsor} from './calendar.js';
export {matchDay,ban,banById,availableEnergy,availableEnergyById};
import {buildWorld,buildClubEntry,isKeeper,personId,shirtOf,strength,seeded} from './world.js';
import {profile} from '../coach/policy.js';
import {archive,enterStats} from './reports.js';
import {initCoach,remember,powerRank,coachOfYear} from './honours.js';
import {squadStrength} from './roster.js';
import {createDivisionRounds,createSeededCupDraw,pairCupNextRound} from './schedule.js';
import {retireDisplacedCoach,pickNewHeadCoach,updateClubMatchRecords,settleSeasonHonours,ensureJianghuWorld} from './legends.js';
import {settleMatchProgression,pruneShortlist,COHESION_INIT} from './progression.js';
import {hash,rating,initPlayer,note,bond,link,years,clamp} from './talent.js';
import {ensureJianghu,pushBuzz} from './jianghu.js';
import {migrateLegacySpecial,pickAceSkillForPlayer,resolveClubDuties,isValidAceSkill} from '../ace-skills.js';
import {ensureInjuries,rehabOffseasonInjuries} from './injuries.js';
import {
 openingClubCash,calcBoardInjectCap,syncClubEconomyFields,
 clubBasePoolFixed,allocateMidPool,computeMidPoolWeights,
 contractTier,playerTargetTier,playerTierWage,
 sponsorQuote,creditOpeningPoolAdvance,
} from './economy.js';
import {
 DIV_COUNT,DIV_SIZE,TOTAL_CLUBS,ALL_CLUBS,
 CUP_SEEDED_LABELS,CUP_LEGACY_LABELS,CUP_SEEDED_AFTER_ROUND,
 divOfClub,clubsInDiv,myDivOf,divPoolCfg,divLabel,
 isSeededCup,cupFinalRound,cupLabelFor,allocateDivisionBasePools,fastSimulateMatch,
} from './pyramid.js';
import {CLUB_PERSONAS,selectXIForFormation} from './club-personas.js';
import {detectMatchStakes} from './stakes.js';
import {
 ensureFolkloreState,evolveRivalriesOffseason,settleRivalryMatch,getMatchRivalry,
 planFarewellMatches,settleFarewellMatch,evaluateMatchNicknames,evaluateSeasonNicknames,
 syncAchievements,clubName,
} from './folklore.js';

export const CLUBS = ALL_CLUBS;
export const CUP = CUP_SEEDED_LABELS;
export {isSeededCup,cupFinalRound,cupLabelFor,divOfClub,clubsInDiv,myDivOf,divLabel};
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

function commitMatchStatsAndCards(s,w,f,result){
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
  const {energy,appearances,...matchResult}=result;
  enterStats(s,f,result);
  for(const club of [f.home,f.away]){
    for(const [k,value] of Object.entries(energy?.[club]??{})){
      const uid=personId(s,club,k);
      if(uid&&Number.isFinite(value))(s.energy??={})[uid]={day:matchDay(w),value:Math.max(0,Math.min(100,value))};
    }
  }
  if(matchResult.report){
    const {is3d,goals,counts,metrics,coachNotes,turnaround,subScorers}=matchResult.report;
    f.report={...(is3d?{is3d:1}:{}),counts,goals:goals.map(([r,c,uidOrNum,a,b,kind,shirtOrActor])=>{
      const uid=typeof uidOrNum==='string'&&s.world.people[uidOrNum]?uidOrNum:(uidOrNum?personId(s,shirtOrActor,uidOrNum):null);
      const shirt=Number.isInteger(shirtOrActor)&&shirtOrActor>=1&&shirtOrActor<=99?shirtOrActor:(uid?shirtOf(s,c,uid):null);
      return [r,c,uid,a,b,kind,shirt];
    }),...(metrics?{metrics}:{}),...(Array.isArray(coachNotes)&&coachNotes.length?{coachNotes}:{}),...(turnaround?{turnaround:1}:{}),...(Array.isArray(subScorers)&&subScorers.length?{subScorers}:{})};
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
}

function fastSimFixture(s,w,f){
  return fastSimulateMatch(s,w,f,{
    selectXIForFormation,isKeeper,shirtOf,banById,availableEnergyById,rating,seeded,hash,
  });
}

function simOtherDivsForWeek(s,w){
  if(w.kind!=='league'||!w.otherDivs)return;
  for(const list of Object.values(w.otherDivs)){
    for(const f of list){
      if(f.result)continue;
      const res=fastSimFixture(s,w,f);
      commitMatchStatsAndCards(s,w,f,res);
      settleClubMatchEconomy(s,w,f);
    }
  }
}

function advanceCupBracket(s,w){
  const finalR=cupFinalRound(s);
  if(w.kind!=='cup'||w.round>=finalR||!w.games.every(g=>g.away===null||g.result))return;
  const next=s.weeks.find(n=>n.kind==='cup'&&n.round===w.round+1);
  if(!next)return;
  const winners=w.games.map(winner);
  if(isSeededCup(s)){
    const incoming=w.round===0?(s.cupSeeds?.q2Byes||[]):w.round===1?(s.cupSeeds?.r16Byes||[]):[];
    const rng=seeded(hash(s.world.seed+'/cup-draw/'+s.season+'/'+next.round));
    const pairs=pairCupNextRound(winners,incoming,rng,{lowerHome:w.round<=1});
    next.games=pairs.map(([home,away],i)=>({id:'cup-'+next.round+'-'+i,home,away,result:null}));
  }else{
    next.games=[];
    for(let i=0;i<winners.length;i+=2)next.games.push({id:'cup-'+next.round+'-'+i/2,home:winners[i],away:winners[i+1],result:null});
  }
}

// Automatically fast-resolve Cup Q1 / Q2 when the player's club has a bye (Super League or Top-4 Div-1),
// so Super League players never face dead clicks before entering at R16!
export function autoResolveByeCupWeeks(s){
  if(!isSeededCup(s))return false;
  let ran=false;
  while(true){
    const w=currentWeek(s);
    if(!w||w.kind!=='cup'||w.round>1||!w.games.length)break;
    const playerInRound=w.games.some(g=>g.home===s.club||g.away===s.club);
    if(playerInRound)break;
    const prevDay=s.day;
    s.day=Math.max(prevDay??-7,matchDay(w));
    for(const f of w.games){
      if(f.result)continue;
      const res=fastSimFixture(s,w,f);
      commitMatchStatsAndCards(s,w,f,res);
      settleClubMatchEconomy(s,w,f);
    }
    advanceCupBracket(s,w);
    closeRound(s,w);
    const upsets=w.games.filter(g=>{
      const win=winner(g),lose=win===g.home?g.away:g.home;
      return divOfClub(s,win)>divOfClub(s,lose);
    });
    const rName=cupLabelFor(s,w.round);
    const entryHint=w.round===0&&s.cupSeeds?.q2Byes?.includes(s.club)?'本队将于资格赛二登场':'本队本轮轮空，静候十六强正式亮相';
    const upsetNote=upsets.length?`爆出 ${upsets.length} 场下克上冷门（${upsets.slice(0,2).map(g=>s.world.clubs[winner(g)].name+'淘汰'+s.world.clubs[winner(g)===g.home?g.away:g.home].name).join('、')}）！`:'各路高阶球队稳健过关。';
    pushBuzz(s,{kind:'media',author:'足协杯快讯',tag:rName,text:`【${rName}战罢】${upsetNote}${entryHint}。`});
    ran=true;
  }
  return ran;
}

export function createSeason(club,random=Math.random,previous=null,options={}) {
  if (!Number.isInteger(club)||!CLUBS[club]||previous&&currentWeek(previous)) throw Error('教练与球队绑定');
  if(previous&&(blocked(previous)||waiting(ensureCareer(previous))))throw Error('请先处理收件箱');
  const world=previous?structuredClone(previous.world):buildWorld(CLUBS,club,options);
  // Apply pure 2-up / 2-down promotion & relegation from previous season BEFORE building schedules & pools!
  let promotedThisSeason=[],relegatedThisSeason=[];
  if(previous?.seasonMovements){
    const mv=previous.seasonMovements;
    for(const c of mv.promotedTo0||[]){if(world.clubs[c])world.clubs[c].div=0}
    for(const c of mv.relegatedTo1||[]){if(world.clubs[c])world.clubs[c].div=1}
    for(const c of mv.promotedTo1||[]){if(world.clubs[c])world.clubs[c].div=1}
    for(const c of mv.relegatedTo2||[]){if(world.clubs[c])world.clubs[c].div=2}
    promotedThisSeason=[...(mv.promotedTo0||[]),...(mv.promotedTo1||[])];
    relegatedThisSeason=[...(mv.relegatedTo1||[]),...(mv.relegatedTo2||[])];
  }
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

  // Build 3-division schedules + 6-round seeded FA Cup
  const myDiv=divOfClub(world,club);
  const divClubs=[0,1,2].map(d=>clubsInDiv(world,d));
  const divRounds=divClubs.map(cids=>createDivisionRounds(cids,random));
  const initStrengths=world.clubs.map((_,i)=>strength({world},i));
  // Rank Div 1 clubs to seed top 4 into Cup Q2 (relegated from Div 0 first, then higher previous finish / strength)
  const prevDiv1Table=previous?.world?.clubs?.length>DIV_SIZE?table(previous,1):null;
  const prevDiv1Rank=new Map((prevDiv1Table||[]).map((r,i)=>[r.club,i+1]));
  const div1Ranked=divClubs[1].slice().sort((a,b)=>{
    const relA=relegatedThisSeason.includes(a)?0:promotedThisSeason.includes(a)?2:1;
    const relB=relegatedThisSeason.includes(b)?0:promotedThisSeason.includes(b)?2:1;
    if(relA!==relB)return relA-relB;
    if(relA===1&&prevDiv1Rank.size)return (prevDiv1Rank.get(a)??5)-(prevDiv1Rank.get(b)??5)||a-b;
    return initStrengths[b]-initStrengths[a]||a-b;
  });
  const div1Top4=div1Ranked.slice(0,4);
  const div1Bot6=div1Ranked.slice(4);
  const cupDraw=createSeededCupDraw({div0:divClubs[0],div1Top4,div1Bot6,div2:divClubs[2]},random);

  const weeks=[];
  const make=(kind,round,pairs,extra={})=>({kind,round,...extra,games:pairs.map(([home,away],i)=>({id:kind+'-'+round+'-'+i,home,away,result:null}))});
  for(let i=0;i<18;i++){
    const r=i+1;
    const otherDivs={};
    for(const d of [0,1,2]){
      if(d===myDiv)continue;
      otherDivs[d]=divRounds[d][i].map(([home,away],j)=>({id:'d'+d+'-league-'+r+'-'+j,home,away,result:null}));
    }
    weeks.push(make('league',r,divRounds[myDiv][i],{div:myDiv,otherDivs}));
    const cr=CUP_SEEDED_AFTER_ROUND.indexOf(r);
    if(cr>=0){
      weeks.push(make('cup',cr,cr===0?cupDraw.q1Pairs:[],{afterRound:r}));
    }
  }

  const nextHistory=previous?[...previous.history.map((h,idx,arr)=>idx<arr.length-24?{...h,matches:[],news:[],decisions:[],tables:undefined}:h),archive(previous,table(previous),cupWinner(previous),allTables(previous))]:[];
  const s={schema:6,session:previous?.session,revision:previous?.revision||0,world,stats:{},strength:initStrengths,manager,season:(previous?.season||0)+1,club,weeks,cupFormat:'seeded6',cupSeeds:{q2Byes:cupDraw.q2Byes,r16Byes:cupDraw.r16Byes},promotedThisSeason,relegatedThisSeason,seasonMovements:null,plan:previous&&!switched?structuredClone(previous.plan):defaultPlan(world,club),matchday:null,cover:[],focusTraining:{},buzz:[],buzzSeq:0,ceremonies:[],offseason:null,shortlist:(previous?.shortlist||[]).slice(0,12),lastGrowth:null,growthAlerts:[],offers:[],preContracts:[],injuries:previous?.injuries?structuredClone(previous.injuries):{},
    rivalries:previous?.rivalries?structuredClone(previous.rivalries):{},
    farewell:[],
    achievements:previous?.achievements?structuredClone(previous.achievements):{},
    folkloreMeta:previous?.folkloreMeta?structuredClone(previous.folkloreMeta):{startedDiv:myDiv,totalWins:0,derbyWins:0,derbyStreak:0,retiredShirtsCount:0,torchPassedCount:0,torchBreakCount:0,cupUpsets:0,youthAwardsCount:0},
    discipline:previous?Object.fromEntries(Object.entries(previous.discipline).filter(([,v])=>v.ban>0).map(([k,v])=>[k,{ban:v.ban,yellow:0}])):{},
    history:nextHistory};
  ensureFolkloreState(s);
  if(s.folkloreMeta.startedDiv==null)s.folkloreMeta.startedDiv=myDiv;
  if(previous)evolveRivalriesOffseason(s);
  if(previous?.life)s.life=structuredClone(previous.life);
  rehabOffseasonInjuries(s);
  openYear(s);refreshGoals(s);beginCareer(s,previous);
  pruneShortlist(s);
  s.plan.duties=resolveClubDuties(s,s.club,s.plan.starters,s.plan.duties);
  for(const t of world.clubs){
    if(!Number.isInteger(t.lastFormation)){
      t.lastFormation=t.id===s.club?s.plan.formation:(world.people[t.boss]?.profile?.preferredFormation??t.persona?.formation??0);
    }
    if(!Array.isArray(t.lastStarters)||t.lastStarters.length<8){
      t.lastStarters=t.id===s.club?[...s.plan.starters]:selectXIForFormation(world,t.id,t.lastFormation);
    }
  }
  s.strength=world.clubs.map((_,i)=>strength(s,i));
  syncAchievements(s);
  if(!s.draft.active)promptSeasonSponsor(s);
  return s;
}

export function setClubDuty(s,kind,uid){
  if(!['penalty','freeKick','corner','captain'].includes(kind))return {ok:false,reason:'无效职责类型'};
  const t=s.world.clubs[s.club],p=s.world.people[uid];
  if(!t||!p||!t.shirts.includes(uid))return {ok:false,reason:'只能指定本队一线队球员'};
  if(kind!=='captain'&&isKeeper(p))return {ok:false,reason:'门将无法担任该定位球主罚手'};
  const prevCaptain=s.plan?.duties?.captain||null;
  s.plan.duties=resolveClubDuties(s,s.club,s.plan.starters,{...(s.plan.duties||{}),[kind]:uid});
  s.plan.duties[kind]=uid;
  if(s.matchday){
    s.matchday.duties={...(s.matchday.duties||s.plan.duties),[kind]:uid};
  }
  let feedback='已指定 '+p.name+' 担任'+({penalty:'点球手',freeKick:'任意球手',corner:'角球手',captain:'场上队长'})[kind];
  if(kind==='captain'&&prevCaptain&&prevCaptain!==uid&&t.shirts.includes(prevCaptain)){
    const prevP=s.world.people[prevCaptain];
    if(prevP&&years(s,prevP)>=26&&bond(s,s.world.managerId,prevCaptain)>=55){
      link(s,s.world.managerId,prevCaptain,-4,'撤换队长袖标');
      feedback+='（原队长 '+prevP.name+' 对交出袖标略感失落，关系 −4）';
    }
  }
  return {ok:true,reason:feedback};
}

export const label=(w,s=null)=>w.kind==='cup'?(s?cupLabelFor(s,w.round):(w.afterRound!=null?CUP_SEEDED_LABELS[w.round]:CUP_LEGACY_LABELS[w.round])||CUP_SEEDED_LABELS[w.round]):'联赛第 '+w.round+' 轮';
export const currentWeek=s=>s.weeks.find(w=>!w.games.length||w.games.some(f=>f.away!==null&&!f.result));
export const winner=f=>f.away===null?f.home:(f.result.home===f.result.away?f.result.penaltyWinner:(f.result.home>f.result.away?f.home:f.away));
export const cupWinner=s=>{const f=s.weeks.at(-1)?.games?.[0];return f?.result?winner(f):null};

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
export function table(s,div=null) {
  const hasWorld=Boolean(s?.world?.clubs?.length);
  const myDiv=hasWorld?myDivOf(s):0;
  const targetDiv=div==null?myDiv:div;
  const isMyDiv=!hasWorld||targetDiv===myDiv||s.world.clubs.length<=DIV_SIZE;
  const leagueWeeks=(s.weeks||[]).filter(w=>w.kind==='league');
  const played=isMyDiv
    ?leagueWeeks.flatMap(w=>w.games.filter(f=>f.result))
    :leagueWeeks.flatMap(w=>(w.otherDivs?.[targetDiv]||[]).filter(f=>f.result));
  let cids;
  if(hasWorld){
    cids=s.world.clubs.length>DIV_SIZE?clubsInDiv(s,targetDiv):s.world.clubs.map(t=>t.id);
  }else{
    const set=new Set(leagueWeeks.flatMap(w=>w.games.flatMap(g=>[g.home,g.away])).filter(Number.isInteger));
    cids=set.size===DIV_SIZE?[...set].sort((a,b)=>a-b):Array.from({length:DIV_SIZE},(_,i)=>i);
  }
  const rowMap=new Map(cids.map(c=>[c,standingsRow(c)]));
  for(const {home,away,result} of played){
    const rh=rowMap.get(home),ra=rowMap.get(away);
    if(rh&&ra){
      tally(rh,result.home,result.away);
      tally(ra,result.away,result.home);
    }
  }
  const rows=[...rowMap.values()];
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
export function allTables(s){
  if(!s?.world?.clubs||s.world.clubs.length<=DIV_SIZE)return [table(s,0)];
  return [table(s,0),table(s,1),table(s,2)];
}

export function recordResult(s,id,result) {
  const w=currentWeek(s), f=w?.games.find(g=>g.id===id);
  if(blocked(s)||waiting(s)||s.draft?.active||!f||f.away===null||f.result) return false;
  if(![result.home,result.away].every(n=>Number.isInteger(n)&&n>=0))throw Error('比分无效');
  if(w.kind==='cup'&&result.home===result.away&&![f.home,f.away].includes(result.penaltyWinner))throw Error('杯赛需要决出胜负');
  ensureCareer(s);checkEligible(s,w,f);
  const rowsBefore=(w.kind==='league'&&w.round>=16&&(f.home===s.club||f.away===s.club))?table(s):null;
  const preStakes=detectMatchStakes(s,w,f);
  const preRiv=getMatchRivalry(s,f.home,f.away);
  commitMatchStatsAndCards(s,w,f,result);
  settleRivalryMatch(s,w,f,rowsBefore);
  settleFarewellMatch(s,w,f);
  evaluateMatchNicknames(s,w,f,preStakes,preRiv);
  // When the last match of a league round finishes, fast-simulate the other 2 divisions in parallel (<1ms)!
  const weekDone=w.games.every(g=>g.away===null||g.result);
  if(w.kind==='league'&&weekDone)simOtherDivsForWeek(s,w);
  if(w.kind==='league'&&w.round===15&&weekDone)planFarewellMatches(s,w);
  advanceCupBracket(s,w);
  noteMatch(s,w,f);
  if(w.kind==='league'&&w.round===18&&weekDone)closeLeague(s);
  if(w.kind==='cup'&&w.round===cupFinalRound(s)&&weekDone)closeCup(s);
  finishFixture(s,w,f);afterGame(s,w,f,table,currentWeek(s));
  if(currentWeek(s)!==w){
    restoreCover(s,w);closeRound(s,w);
    autoResolveByeCupWeeks(s);
    chapters(s,w,table(s));
  }
  if(!currentWeek(s)){
    const tables=allTables(s);
    const myRows=table(s);
    const champ=cupWinner(s);
    endLifeYear(s);
    settleSeasonHonours(s,myRows,champ,tables);
    evaluateSeasonNicknames(s,myRows,champ,tables);
    seasonEnd(s,myRows,champ,tables);
  }
  syncAchievements(s);
  return true;
}

function noteMatch(s,w,f){
 if(!f.result||![f.home,f.away].includes(s.club))return;
 const home=f.home===s.club,opponent=home?f.away:f.home;
 const r=f.result,a=home?r.home:r.away,b=home?r.away:r.home;
 const deficit=home?r.homeDeficit:r.awayDeficit;
 if(a>b&&deficit>=3)remember(s,'turnaround',
  label(w,s)+'，一度落后 '+deficit+' 球，最终 '+a+'–'+b+' 击败'+clubName(s,opponent),f.id);
}
function closeLeague(s){
 const rows=table(s);
 if(rows.some(r=>r.played!==18))return;
 const i=rows.findIndex(r=>r.club===s.club),me=rows[i],rank=powerRank(s,s.club);
 const half=table({world:s.world,club:s.club,weeks:s.weeks.filter(w=>w.kind==='league'&&w.round<=9)});
 const mid=half.findIndex(r=>r.club===s.club)+1;
 if(mid>=9&&i<5)remember(s,'recovery','半程第 '+mid+' 名，最终升至第 '+(i+1)+' 名');
 if(i===0){
  remember(s,'champ',divLabel(myDivOf(s))+' '+me.pts+' 分，'+me.w+' 胜 '+me.d+' 平 '+me.l+' 负');
  if(rank>=8)remember(s,'dark','开季阵容实力第 '+rank+' 名，赛季末登顶');
  if(!me.l)remember(s,'unbeaten','18 轮联赛保持不败');
 }
 s.best=coachOfYear(s,rows);s.bestName=s.world.people[s.world.clubs[s.best].boss].name;
 if(s.best===s.club)remember(s,'best','开季实力第 '+rank+' 名，'+divLabel(myDivOf(s))+'第 '+(i+1)+' 名');
}
function closeCup(s){
 if(cupWinner(s)!==s.club)return;
 const f=s.weeks.at(-1).games[0],r=f.result;
 const final='决赛 '+clubName(s,f.home)+' '+r.home+'–'+r.away+' '+clubName(s,f.away);
 remember(s,'cup',final+(r.penalties?'，点球 '+r.penalties.join('–'):''));
 if(table(s)[0].club===s.club)remember(s,'double','同一赛季赢得联赛和杯赛');
}

export const MIGRATED_SAVE=Symbol('migratedSave');
export function migrateCareerSave(s){
 if(!s?.career63||!s?.world||!Array.isArray(s.world.clubs)||![10,30].includes(s.world.clubs.length))return false;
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
 if(!s.cupFormat){
  s.cupFormat=s.weeks.filter(wk=>wk.kind==='cup').length===6?'seeded6':'legacy4';
  touched=true;
 }

 // Seamless V8.0/V6.9 10-club -> V8.1 30-club 3-division migration!
 if(w.clubs.length===10){
  for(const t of w.clubs)t.div=0;
  const rng=seeded(hash((w.seed||12345)+'/pyramid-migrate/'+s.season));
  const newClubs=[];
  for(let c=10;c<TOTAL_CLUBS;c++){
   const team=buildClubEntry(c,ALL_CLUBS[c],c,{club:s.club,mode:w.mode||'tiered',rng,people:w.people,contracts:w.contracts,season:s.season});
   w.clubs.push(team);
   newClubs.push(team);
   for(let i=0;i<team.shirts.length;i++){
    const uid=team.shirts[i],p=w.people[uid];
    if(p){
     initPlayer(s,p,c,i);
     const a=w.contracts[uid];
     if(a){
      a.wageK=playerTierWage(playerTargetTier(p));
      a.tier=contractTier(a.wageK);
      a.since=a.since??s.season;
      a.until=a.until??(s.season+1+(i%3));
      a.signedSeason=a.signedSeason??a.since;
     }
    }
   }
  }
  s.strength=w.clubs.map((_,i)=>strength(s,i));
  for(const t of newClubs){
   setup(s,t);
   t.lastFormation=w.people[t.boss]?.profile?.preferredFormation??t.persona?.formation??0;
   t.lastStarters=selectXIForFormation(w,t.id,t.lastFormation);
   const rnk=powerRank(s,t.id);
   t.target=Math.max(2,Math.min(8,rnk+1));
   t.operations='safe';
  }
  const newShirtSet=new Set(newClubs.flatMap(t=>t.shirts));
  if(Array.isArray(w.free))w.free=w.free.filter(id=>!newShirtSet.has(id));
  populateYouth(s,newClubs);
  // Allocate exact conserved base & mid pools for Div 1 & Div 2 and credit 40% opening advance
  for(const d of [1,2]){
   const dClubs=w.clubs.filter(t=>t.div===d);
   const baseMap=allocateDivisionBasePools(dClubs,d,w.mode||'tiered');
   for(const t of dClubs)t.basePool=baseMap.get(t.id);
   const midAllocs=allocateMidPool(computeMidPoolWeights(s,null,d),d);
   dClubs.forEach((t,idx)=>{
    t.midPool=midAllocs[idx];
    const rnk=powerRank(s,t.id);
    t.sponsor=rnk<=3?'glory':rnk<=6?'style':'steady';
    const sp=sponsorQuote(t.sponsor,t.fanHeat,t);
    t.opCash=0;t.salesCash=0;t.cash=0;t.balance=0;t.basePaid=0;t.midPaid=0;
    creditOpeningPoolAdvance(s,t.id,sp.advancePct);
    t.sponsorEarned=sp.advancePct;
    syncClubEconomyFields(s,t.id);
    if(Array.isArray(s.startBalance))s.startBalance.push(t.cash);
   });
  }
  // Attach Div 1 & Div 2 league rounds to every league week, and fast-sim already completed rounds!
  const d1Rounds=createDivisionRounds(clubsInDiv(w,1),rng);
  const d2Rounds=createDivisionRounds(clubsInDiv(w,2),rng);
  for(const wk of s.weeks){
   if(wk.kind!=='league')continue;
   wk.div=0;
   wk.otherDivs={
    1:d1Rounds[wk.round-1].map(([home,away],j)=>({id:'d1-league-'+wk.round+'-'+j,home,away,result:null})),
    2:d2Rounds[wk.round-1].map(([home,away],j)=>({id:'d2-league-'+wk.round+'-'+j,home,away,result:null})),
   };
   if(wk.games.every(g=>g.result)){
    simOtherDivsForWeek(s,wk);
   }
  }
  s.promotedThisSeason??=[];
  s.relegatedThisSeason??=[];
  note(s,'pyramid-v81','三级 30 队金字塔正式扩容','已保留原超级联赛 10 队全部数据，同步生成甲级联赛 10 队与乙级联赛 10 队。本季剩余旧赛制杯赛将顺利打完，下季起自动启用 6 轮分级保送足协杯与纯 2 升 2 降！');
  touched=true;
 }

 // Validate per-division pools and fields across all clubs
 const divs=w.clubs.length>DIV_SIZE?[0,1,2]:[0];
 for(const d of divs){
  const cfg=divPoolCfg(d);
  const dClubs=w.clubs.filter(t=>divOfClub(w,t.id)===d);
  const minMid=Math.round(cfg.mid*cfg.minShare);
  const maxMid=Math.round(cfg.mid*cfg.maxShare);
  const needMid=dClubs.some(t=>!Number.isInteger(t.midPool)||t.midPool<minMid||t.midPool>maxMid)||dClubs.reduce((a,t)=>a+(t.midPool||0),0)!==cfg.mid;
  const midAllocs=needMid?allocateMidPool(computeMidPoolWeights(s,null,d),d):null;
  const needBase=dClubs.some(t=>!Number.isInteger(t.basePool)||t.basePool<=0)||dClubs.reduce((a,t)=>a+(t.basePool||0),0)!==cfg.base;
  const baseMap=needBase?allocateDivisionBasePools(dClubs,d,w.mode||'tiered'):null;
  dClubs.forEach((t,idx)=>{
   if(!Number.isInteger(t.div)){t.div=d;touched=true}
   if(t.cohesion==null){t.cohesion=COHESION_INIT;touched=true}
   if(t.fanHeat==null){t.fanHeat=cfg.heatTarget;touched=true}
   if(t.boardFactor==null){t.boardFactor=100;touched=true}
   if(baseMap){t.basePool=baseMap.get(t.id);touched=true}
   if(midAllocs){t.midPool=midAllocs[idx];touched=true}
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
    t.boardInjectCap=calcBoardInjectCap(t.fanHeat,t.boardFactor,d);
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
  });
 }
 if(!Array.isArray(s.strength)||s.strength.length!==w.clubs.length){
  s.strength=w.clubs.map((_,i)=>strength(s,i));
  touched=true;
 }
 for(const p of Object.values(w.people||{})){
  if(!p||p.job!=='player')continue;
  if(p.xp==null){p.xp=0;touched=true}
  if(p.lcSeed==null){p.lcSeed=hash('lc/'+p.id+'/'+(w.seed||1))%1000;touched=true}
  if(p.aceSkill===undefined){
   const mig=migrateLegacySpecial(p);
   if(mig){
    p.aceSkill=mig;
   }else{
    const cid=w.contracts?.[p.id]?.club;
    const div=cid!=null?(w.clubs[cid]?.div??Math.floor(cid/DIV_SIZE)):1;
    const r=rating(p);
    const chance=clamp((div===0?0.28:div===1?0.15:0.09)+(r>=78?0.18:r>=73?0.06:r<60?-0.04:0),0.04,0.52);
    const seed=hash(p.id+'/'+(w.seed||1));
    p.aceSkill=((hash('ace/'+seed)%1000)/1000)<chance?pickAceSkillForPlayer(p,()=>((hash('acepick/'+seed)%1000)/1000)):null;
   }
   p.special=null;
   touched=true;
  }else if(p.aceSkill!==null&&!isValidAceSkill(p.aceSkill)){
   p.aceSkill=migrateLegacySpecial(p);
   p.special=null;
   touched=true;
  }
 }
 if(!s.injuries||typeof s.injuries!=='object'||Array.isArray(s.injuries)){
  ensureInjuries(s);
  touched=true;
 }
 if(s.plan&&!s.plan.duties){
  s.plan.duties=resolveClubDuties(s,s.club,s.plan.starters);
  touched=true;
 }
 if(!s.rivalries||!s.achievements||!s.folkloreMeta||!Array.isArray(s.farewell)||!w.usedNicknames||w.clubs.some(t=>!t.retiredNumbers)){
  ensureFolkloreState(s);
  if(s.folkloreMeta.startedDiv==null)s.folkloreMeta.startedDiv=myDivOf(s);
  syncAchievements(s);
  touched=true;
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
