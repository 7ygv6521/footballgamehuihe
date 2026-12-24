// Resample score lines for attainment estimates only. Never loaded in the game.
import fs from 'node:fs';
import {CLUBS,table,winner} from '../src/game/competition/season.js';
import {createSeasonSchedule} from '../src/game/competition/schedule.js';
import {goals,maxReward,initCoach,unlock,milestones} from '../docs/manager-v567/honours-snapshot.mjs';
import {squadStrength} from '../src/game/competition/roster.js';
function forecast(samples,cohort,count){
 let seed=907801+cohort;
 const rng=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
 const strength=Array.from({length:10},(_,i)=>squadStrength(i));
 const years=[1,3,5,10],results=years.map(()=>[]),hits={},first={},diffs={};
 let games=0,wins=0,titles=0;
 for(let k=0;k<count;k++){
  const club=k%10,coach=initCoach(),history=[];
  for(let season=1;season<=10;season++){
   const {leagueRounds,cupOpening}=createSeasonSchedule(CLUBS.map((_,i)=>i),rng);
   const draw=()=>{const [a,b]=samples[Math.floor(rng()*samples.length)];return rng()<.5?[a,b]:[b,a]};
   function play([home,away]){
    if(away===null)return {home,away};
    let [a,b]=draw();
    if(club===home||club===away){
     const sign=club===home?1:-1;
     if(cohort>0&&(cohort===2||rng()<.5)){
      const [x,y]=draw();if(sign*(x-y)>sign*(a-b)){a=x;b=y}
     }
     games++;if(sign*(a-b)>0)wins++;
    }
    return {home,away,result:{home:a,away:b,penaltyWinner:a===b?(rng()<.5?home:away):null}};
   }
   const weeks=leagueRounds.map(row=>({kind:'league',games:row.map(play)}));
   let ties=cupOpening,champion;
   for(let j=0;j<4;j++){
    const games=ties.map(play);weeks.push({kind:'cup',games});
    const next=games.map(winner);champion=next[0];ties=[];
    for(let i=0;i<next.length;i+=2)ties.push([next[i],next[i+1]]);
   }
   const s={weeks,history,strength,club},rows=table(s),flags=milestones(s,rows,champion);
   if(flags.champ)titles++;
   unlock(coach,season,flags);
   for(const id in flags)if(flags[id])hits[id]=(hits[id]||0)+1;
   history.push({rank:1+rows.findIndex(t=>t.club===club),league:rows[0].club,cup:champion});
   if(years.includes(season))results[years.indexOf(season)].push(coach.awards.reduce((t,a)=>t+a.amount,0)/10);
  }
 }
 const pct=x=>+(100*x).toFixed(2);
 const summary=results.map((a,i)=>{a.sort((x,y)=>x-y);return {year:years[i],avg:+(a.reduce((t,x)=>t+x,0)/count).toFixed(2),median:a[Math.floor(count*.5)],p90:a[Math.floor(count*.9)],none:pct(a.filter(v=>v===0).length/count),over7:pct(a.filter(v=>v>=7).length/count)}});
 return {cohort,count,maxReward,win:pct(wins/games),titles:pct(titles/(count*10)),summary,seasonPct:Object.fromEntries(goals.map(g=>[g.id,pct((hits[g.id]||0)/(count*10))]))};
}
const samples=fs.readFileSync('docs/coach-v5664/matches.jsonl','utf8').trim().split('\n').map(JSON.parse)
 .filter(g=>g.scenario===0&&!g.suite.startsWith('shape')&&['final64','unseen64'].includes(g.trial)).map(g=>g.ft);
console.log(JSON.stringify([0,1,2].map(i=>forecast(samples,i,1000)),null,2));
