import {initCoach,unlock,milestones} from './honours.js';
import {squadStrength} from './roster.js';
import {createSeasonSchedule} from './schedule.js';

export const CLUBS = ['海港城','江南联','山城竞技','北川','滨海蓝星','松林','河西联','南岭','东湖城','西湾'];
export const CUP = ['杯赛资格赛','杯赛八强','杯赛半决赛','杯赛决赛'];
export const STORE_KEY = 'football-career-v566-preview';
export const defaultPlan = () => ({formation:0, starters:Array.from({length:11},(_,i)=>i+1),order:'attack',lane:'balanced'});
const cupDates = new Map([[2,0],[6,1],[12,2],[18,3]]);
export function createSeason(club,random=Math.random,previous=null) {
  if (!Number.isInteger(club)||!CLUBS[club]||previous && (previous.club!==club || currentWeek(previous))) throw Error('教练与球队绑定');
  if(previous)ensureCareer(previous);
  const draw=createSeasonSchedule(CLUBS.map((_,i)=>i),random);
  const weeks=[];
  const make=(kind,round,pairs)=>({kind,round,games:pairs.map(([home,away],i)=>({id:kind+'-'+round+'-'+i,home,away,result:null}))});
  draw.leagueRounds.forEach((pairs,i)=>{
    weeks.push(make('league',i+1,pairs));
    if(cupDates.has(i+1)) weeks.push(make('cup',cupDates.get(i+1),i===1?draw.cupOpening:[]));
  });
  // A new career can coexist with a stale match tab from a former season.
  return {schema:1,strength:CLUBS.map((_,i)=>squadStrength(i)),manager:initCoach(previous?.manager),season:(previous?.season||0)+1,club,weeks,plan:previous?.plan||defaultPlan(),
    discipline:previous?Object.fromEntries(Object.entries(previous.discipline).filter(([,v])=>v.ban>0).map(([k,v])=>[k,{ban:v.ban,yellow:0}])):{},
    history:previous?[...previous.history,{season:previous.season,rank:table(previous).findIndex(t=>t.club===club)+1,league:table(previous)[0].club,cup:cupWinner(previous)}]:[]};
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
const key=(kind,club,num)=>[kind,club,num].join('/');
export const ban=(s,kind,club,num)=>s.discipline[key(kind,club,num)]?.ban||0;
// League fixtures are seven days apart, cup ties three days after the league.
export const matchDay=w=>w.kind==='league'?(w.round-1)*7:([2,6,12,18][w.round]-1)*7+3;
export function availableEnergy(s,w,club,num){
  const last=s.energy?.[club+'/'+num];
  if(!last)return 100; // Previous saves, new seasons and unused players.
  return Math.min(100,last.value+7.5*Math.max(0,matchDay(w)-last.day));
}
export function recordResult(s,id,result) {
  const w=currentWeek(s), f=w?.games.find(g=>g.id===id);
  if(!f||f.away===null||f.result) return false;
  if(![result.home,result.away].every(n=>Number.isInteger(n)&&n>=0))throw Error('比分无效');
  if(w.kind==='cup'&&result.home===result.away&&![f.home,f.away].includes(result.penaltyWinner))throw Error('杯赛需要决出胜负');
  for(const club of [f.home,f.away]){
    for(let num=1;num<=16;num++){
      const d=s.discipline[key(w.kind,club,num)];if(d?.ban)d.ban--;
    }
    for(const [n,card] of Object.entries(result.cards?.[club]||{})){
      const d=s.discipline[key(w.kind,club,n)]??={yellow:0,ban:0};
      if(['red','secondYellow','yellowAndRed'].includes(card))d.ban++;
      if((card==='yellow'||card==='yellowAndRed')&&w.kind==='league'&&++d.yellow===5){d.ban++;d.yellow=0}
    }
  }
  // Only commit completed fixtures. A bye or suspension retains the last played date.
  const {energy,...matchResult}=result;
  for(const club of [f.home,f.away]){
    for(const [num,value] of Object.entries(energy?.[club]??{})){
      if(Number.isFinite(value))(s.energy??={})[club+'/'+num]={day:matchDay(w),value:Math.max(0,Math.min(100,value))};
    }
  }
  f.result=matchResult;
  if(w.kind==='cup'&&w.round<3&&w.games.every(g=>g.away===null||g.result)){
    const next=s.weeks.find(n=>n.kind==='cup'&&n.round===w.round+1);
    const entrants=w.games.map(winner);
    next.games=[];
    for(let i=0;i<entrants.length;i+=2)next.games.push({id:'cup-'+next.round+'-'+i/2,home:entrants[i],away:entrants[i+1],result:null});
  }
  if([f.home,f.away].includes(s.club)||w.games.every(g=>g.away===null||g.result))settleHonours(s);
  return true;
}

// Older previews saved champions but not all the prior score sheets.
export function ensureCareer(s){
 if(!s)return s;
 s.strength??=CLUBS.map((_,i)=>squadStrength(i));
 if(!s.manager){
  s.manager=initCoach();
  const top=h=>h?.league===s.club||h?.rank<=3;
  for(const [i,h] of s.history.entries()){
   const last=s.history[i-1],older=s.history[i-2];
   const champ=h.league===s.club,cup=h.cup===s.club,retain=champ&&last?.league===s.club,defendCup=cup&&last?.cup===s.club;
   unlock(s.manager,h.season,{podium:top(h),champ,final:cup,cup,double:champ&&cup,retain,
    dynasty:retain&&older?.league===s.club,defendCup,both:retain&&defendCup,strong:top(h)&&top(last)&&top(older)});
  }
  settleHonours(s);
 }
 return s;
}
function settleHonours(s){
 if(!s.manager)return ensureCareer(s);
 const rows=table(s),flags=milestones(s,rows,cupWinner(s));
 const {streak,fort,goals,home,giant,final}=flags;
 unlock(s.manager,s.season,rows.every(r=>r.played===18)?flags:{streak,fort,goals,home,giant,final});
}
