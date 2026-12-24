import {seasonEnd,teamCare} from './people.js';
import {mandate,review} from './digest.js';
import {beginCareer,experience,closeRound} from './director.js';
import {storyRound} from './stories.js';
import {waiting} from './calendar.js';
import {refreshGoals,openYear,afterGame,matchDay,ban,availableEnergy} from './calendar.js';
export {matchDay,ban,availableEnergy};
import {buildWorld,personId,strength} from './world.js';
import {archive,enterStats} from './reports.js';
import {initCoach,remember,powerRank,coachOfYear} from './honours.js';
import {squadStrength} from './roster.js';
import {createSeasonSchedule} from './schedule.js';

export const CLUBS = ['海港城','江南联','山城竞技','北川','滨海蓝星','松林','河西联','南岭','东湖城','西湾'];
export const CUP = ['杯赛资格赛','杯赛八强','杯赛半决赛','杯赛决赛'];
export const STORE_KEY = 'football-career-v566-preview';
export const defaultPlan = () => ({formation:0, starters:Array.from({length:11},(_,i)=>i+1),order:'attack',lane:'balanced'});
const cupDates = new Map([[2,0],[6,1],[12,2],[18,3]]);
export function createSeason(club,random=Math.random,previous=null,options={}) {
  if (!Number.isInteger(club)||!CLUBS[club]||previous && (previous.club!==club || currentWeek(previous))) throw Error('教练与球队绑定');
  if(previous&&waiting(ensureCareer(previous)))throw Error('请先处理收件箱');
  const draw=createSeasonSchedule(CLUBS.map((_,i)=>i),random);
  const weeks=[];
  const make=(kind,round,pairs)=>({kind,round,games:pairs.map(([home,away],i)=>({id:kind+'-'+round+'-'+i,home,away,result:null}))});
  draw.leagueRounds.forEach((pairs,i)=>{
    weeks.push(make('league',i+1,pairs));
    if(cupDates.has(i+1)) weeks.push(make('cup',cupDates.get(i+1),i===1?draw.cupOpening:[]));
  });
  // A new career can coexist with a stale match tab from a former season.
  const world=previous?structuredClone(previous.world):buildWorld(CLUBS,club,options);
  const s={schema:6,session:previous?.session,revision:previous?.revision||0,world,stats:{},strength:CLUBS.map((_,i)=>strength({world},i)),manager:initCoach(previous?.manager),season:(previous?.season||0)+1,club,weeks,plan:previous?structuredClone(previous.plan):defaultPlan(),
    discipline:previous?Object.fromEntries(Object.entries(previous.discipline).filter(([,v])=>v.ban>0).map(([k,v])=>[k,{ban:v.ban,yellow:0}])):{},
    history:previous?[...previous.history,archive(previous,table(previous),cupWinner(previous))]:[]};
  if(!previous)mandate(s,options.scenario||"free");
  openYear(s);beginCareer(s,previous);
  s.strength=CLUBS.map((_,i)=>strength(s,i));
  refreshGoals(s);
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
const key=(s,kind,club,num)=>kind+'/'+personId(s,club,num);
const card=(s,kind,club,num)=>s.discipline[key(s,kind,club,num)]??s.discipline[[kind,club,num].join('/')];
export function recordResult(s,id,result) {
  const w=currentWeek(s), f=w?.games.find(g=>g.id===id);
  if(!f||f.away===null||f.result) return false;
  if(![result.home,result.away].every(n=>Number.isInteger(n)&&n>=0))throw Error('比分无效');
  if(w.kind==='cup'&&result.home===result.away&&![f.home,f.away].includes(result.penaltyWinner))throw Error('杯赛需要决出胜负');
  ensureCareer(s);
  for(const club of [f.home,f.away]){
    for(let num=1;num<=23;num++){
      const d=card(s,w.kind,club,num);if(d?.ban)d.ban--;
    }
    for(const [n,card] of Object.entries(result.cards?.[club]||{})){
      const d=s.discipline[key(s,w.kind,club,n)]??={yellow:0,ban:0};
      if(['red','secondYellow','yellowAndRed'].includes(card))d.ban++;
      if((card==='yellow'||card==='yellowAndRed')&&w.kind==='league'&&++d.yellow===5){d.ban++;d.yellow=0}
    }
  }
  // Only commit completed fixtures. A bye or suspension retains the last played date.
  const {energy,appearances,...matchResult}=result;
  enterStats(s,f,result);
  for(const club of [f.home,f.away]){
    for(const [num,value] of Object.entries(energy?.[club]??{})){
      if(Number.isFinite(value))(s.energy??={})[personId(s,club,num)]={day:matchDay(w),value:Math.max(0,Math.min(100,value))};
    }
  }
  if(matchResult.report){
    const {goals,counts}=matchResult.report;
    f.report={counts,goals:goals.map(([r,c,n,a,b,kind,actor])=>[r,c,n?personId(s,actor,n):null,a,b,kind])};
    delete matchResult.report;
  }
  f.result=matchResult;
  f.lineups={};
  for(const c of [f.home,f.away]){
    f.lineups[c]=Object.entries(appearances?.[c]||{}).map(([n,v])=>[personId(s,c,+n),...v]);
    experience(s,c,f.lineups[c].map(row=>row[0]));
    teamCare(s,c,f.lineups[c].map(row=>row[0]));
  }
  if(w.kind==='cup'&&w.round<3&&w.games.every(g=>g.away===null||g.result)){
    const next=s.weeks.find(n=>n.kind==='cup'&&n.round===w.round+1);
    const entrants=w.games.map(winner);
    next.games=[];
    for(let i=0;i<entrants.length;i+=2)next.games.push({id:'cup-'+next.round+'-'+i/2,home:entrants[i],away:entrants[i+1],result:null});
  }
  noteMatch(s,w,f);
  if(w.kind==='league'&&w.round===18&&w.games.every(g=>g.result))closeLeague(s);
  if(w.kind==='cup'&&w.round===3)closeCup(s);
  afterGame(s,w,f,table,currentWeek(s));
  if(currentWeek(s)!==w){closeRound(s,w);storyRound(s,w,table(s))}
  if(!currentWeek(s)){review(s,table(s),cupWinner(s));seasonEnd(s,table(s))}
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

// Preserve earned amounts, including pending partial rewards from the old system.
// Only reconstruct past events that can be proven from the saved data.
export function ensureCareer(s){
 if(!s)return s;
 if(!s.world){
  delete s.directorVersion;delete s.career62;
  s.world=buildWorld(CLUBS,s.club,{worldId:'legacy-'+s.club+'-'+s.season});
  s.schema=6;s.stats={};
  const byId={};
  for(const [k,d] of Object.entries(s.discipline||{})){
   const [kind,c,n]=k.split('/');byId[key(s,kind,c,n)]=d;
  }
  s.discipline=byId;
  s.energy=Object.fromEntries(Object.entries(s.energy||{}).map(([k,d])=>[personId(s,...k.split('/')),d]));
  openYear(s,true);
 }
 beginCareer(s,null,true);
 s.strength??=CLUBS.map((_,i)=>squadStrength(i));
 if(Array.isArray(s.manager?.journal))return s;
 const c=s.manager=initCoach(s.manager);
 for(const h of s.history){
  const past={manager:c,season:h.season};
  if(h.league===s.club)remember(past,'champ');
  if(h.cup===s.club)remember(past,'cup');
  if(h.league===s.club&&h.cup===s.club)remember(past,'double');
  if(h.best===s.club)remember(past,'best');
 }
 for(const w of s.weeks)for(const f of w.games)noteMatch(s,w,f);
 closeLeague(s);
 closeCup(s);
 for(const a of c.awards){
  const entry=c.journal.find(e=>e.season===a.season&&e.id===a.id);
  if(entry)entry.first=true;
  else if(a.amount||['unbeaten','dark'].includes(a.id))
   c.journal.push({season:a.season,id:a.id,first:true,legacy:true});
 }
 return s;
}
