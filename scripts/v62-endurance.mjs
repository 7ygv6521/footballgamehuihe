import {hire} from '../src/game/competition/people.js';
import {bid,proposal} from '../src/game/competition/deals.js';
import assert from 'node:assert/strict';
import {createSeason,recordResult,currentWeek,table} from '../src/game/competition/season.js';
import {seeded,validateWorld} from '../src/game/competition/world.js';
import {waiting,answer,advanceDate} from '../src/game/competition/calendar.js';
import {validateDirector,validateSeason} from '../src/game/competition/validate.js';
import {renew,project,recruit,roster,focusPlayer,quote,payroll} from '../src/game/competition/deals.js';
import {rating,years} from '../src/game/competition/talent.js';
import {decode} from '../src/game/competition/save.js';
// Synthetic fixtures exercise longevity, NOT match performance or competitive balance.
for(const strategy of ['retain','academy']){
 const rows=[],samples=Number(process.env.SAMPLES||4),yearsToPlay=Number(process.env.YEARS||24);
 let games=0,maxBytes=0,overdrawn=0,negative=0,maxDebt=0,maxAI=-Infinity,minAI=Infinity;
 for(let seed=1;seed<=samples;seed++){
  const rng=seeded(4453*seed);let old;
  for(let year=1;year<=yearsToPlay;year++){
   let s=createSeason((seed+4)%10,rng,old,{seed:56*seed,mode:seed%2?'random':'classic'});
   const c=s.club;
   for(let i=0;i<5;i++)hire(s,i,3);
   if(strategy==='retain')for(const id of Object.keys(s.bids)){
    const p=roster(s,c).find(p=>!proposal(s,id,p.id,1).reason);
    if(p)bid(s,id,p.id,1);
   }
   if(strategy==='academy'){
    project(s,['academy','training','stand'][(year-1)%3]);
    for(const uid of [...s.prospects].reverse()){
     const out=roster(s,c).filter(p=>!quote(s,c,uid,p.id).reason).sort((a,b)=>rating(a)-rating(b))[0];
     if(out&&recruit(s,uid,out.id))focusPlayer(s,uid,0);
    }
   }
   if(strategy==='retain')for(const p of roster(s,c).sort((a,b)=>rating(b)-rating(a))){
    renew(s,p.id);focusPlayer(s,p.id,0);
   }
   let guard=0;
   while(currentWeek(s)){
    assert(guard++<70);
    if(waiting(s)){
     const m=waiting(s);assert(answer(s,m.id,m.choices[strategy==='passive'?1:0][0]));continue;
    }
    assert(advanceDate(s,table(s)));if(waiting(s))continue;
    const w=currentWeek(s);
    for(const f of w.games.filter(f=>f.away!==null&&!f.result)){
     const appearances={};
     for(const i of [f.home,f.away])appearances[i]=Object.fromEntries(Array.from({length:11},(_,n)=>[n+1,[0,0]]));
     assert(recordResult(s,f.id,{home:Math.floor(rng()*4),away:Math.floor(rng()*4),penaltyWinner:f.home,appearances}));games++;
    }
   }
   const raw=JSON.stringify(s);maxBytes=Math.max(maxBytes,Buffer.byteLength(raw));s=decode(raw);old=s;
   validateWorld(s);validateDirector(s);validateSeason(s);
   const t=s.world.clubs[c];
   for(const team of s.world.clubs){
    if(team.balance<0)negative++;
    if(team.debt>0)overdrawn++;
    maxDebt=Math.max(maxDebt,team.debt||0);
    if(team.id!==c){maxAI=Math.max(maxAI,team.balance);minAI=Math.min(minAI,team.balance)}
   }
   if(year===yearsToPlay)rows.push({cash:t.balance,pay:payroll(s,t),squad:s.strength[c],youth:roster(s,c).filter(p=>years(s,p)<22).length,players:Object.keys(s.world.people).length});
  }
 }
 assert.equal(games,99*yearsToPlay*samples);
 console.log('STRESS PASS',strategy,JSON.stringify({games,clubYears:10*yearsToPlay*samples,maxBytes,negative,overdrawn,maxDebt,minAI,maxAI,rows}));
}
