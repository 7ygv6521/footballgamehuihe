import assert from 'node:assert/strict';
import fs from 'node:fs';
import {performance} from 'node:perf_hooks';
import {createSeason,currentWeek,recordResult,table,CLUBS,cupWinner} from '../../src/game/competition/season.js';
import {advanceDate,answer,waiting,ban} from '../../src/game/competition/calendar.js';
import {seeded,member} from '../../src/game/competition/world.js';
import {roster,rating,years,skills,group,grades,bond,link,hash,friends,clamp,wage,retiring} from '../../src/game/competition/talent.js';
import {simulate} from '../../src/game/competition/simulate.js';
import {decode} from '../../src/game/competition/save.js';
import {dayLife,afterMatch,prepareLife,closeLife,createLife,reviewLife} from '../../src/game/competition/life.js';
import {matchDay} from '../../src/game/competition/calendar.js';
import {summary} from './inspect.mjs';
let L=createLife();
const choose=e=>{
 const R=seeded(hash('choice/'+e.id+'/'+e.year+'/'+e.a)),j=R();
 return j<.42?0:j<.76?1:2;
};
const seed=Number(process.env.WORLD)||631217, pickR=seeded(180507), seasonR=seeded(seed);
const pick=(a,r)=>a[Math.floor(r()*a.length)];
const sample=JSON.parse(fs.readFileSync('trials/continuous.json')).s;
const library=sample.weeks.flatMap(w=>w.games.filter(f=>f.result));
assert.equal(library.length,99);
const ids=[],events=[],decisions=[],players={},stats=[],signals=[],ms=[],league=[],trace=[];
const begin=performance.now();
const get=p=>players[p.id]??={id:p.id,name:p.name,career:[],attempts:{},club:-1,mem:[],miss:0};
const sum=a=>a.reduce((x,y)=>x+y,0);
const median=a=>a.slice().sort((a,b)=>a-b)[Math.floor(a.length/2)];
let s,year,r,slot,allMatches=0,full=0,engine=0,banned=0,checked=0;
const rng=(...x)=>seeded(hash([seed,year,r,...x].join('|')));
const team=c=>s.world.clubs[c],person=id=>s.world.people[id];
function lineup(c,w,source,f,fixture){
 const R=rng('remap',c,w.kind,w.round),used=new Set(),nums=team(c).shirts.slice(0,18).map((_,i)=>i+1).filter(n=>!ban(s,w.kind,c,n));
 const skill=new Map(nums.map(n=>{
  const p=member(s,c,n),h=get(p),last=h.last?.slice(-3)||[];
  const score=rating(p)+(R()-.5)*25-2*sum(last.map(x=>x.g))+(L.people[p.id]?.chance?8:0)-(L.people[p.id]?.rest?10:0)-(L.people[p.id]?.out===fixture?1000:0);
  return [n,score];
 }));
 const out={},cards={};
 const rows=source.lineups[f].slice().sort((a,b)=>Number(group(sample.world.people[b[0]])===0)-Number(group(sample.world.people[a[0]])===0));
 const first=new Set();
 for(const [uid,goals,assists] of rows){
  const role=group(sample.world.people[uid]),pool=nums.filter(n=>!used.has(n)&&((n===1||n===16)===(role===0)));
  if(!pool.length)continue;
  const score=n=>skill.get(n)+(group(member(s,c,n))===role?18:0);
  const n=pool.sort((a,b)=>score(b)-score(a))[0];used.add(n);
  out[n]=[goals,assists];
  const srcNo=sample.world.clubs[f].shirts.indexOf(uid)+1;
  const card=source.result.cards?.[f]?.[srcNo];if(card)cards[n]=card;
 }
 assert(used.size>=11&&used.size<=16);
 return [out,cards];
}
function replay(w,f){
 const pool=library.filter(g=>w.kind==='league'||g.result.home!==g.result.away||g.result.penaltyWinner!=null);
 const seedGame=pick(pool,rng(w.kind,w.round,f.id));
 const [ah,ch]=lineup(f.home,w,seedGame,seedGame.home,f.id),[aa,ca]=lineup(f.away,w,seedGame,seedGame.away,f.id);
 const {home,away,penaltyWinner}=seedGame.result;
 const row={home,away,cards:{[f.home]:ch,[f.away]:ca},appearances:{[f.home]:ah,[f.away]:aa}};
 for(const [off,n] of [[ah,home],[aa,away]])assert.equal(sum(Object.values(off).map(x=>x[0])),n);
 if(home===away&&w.kind==='cup')row.penaltyWinner=penaltyWinner===seedGame.home?f.home:f.away;
 trace.push([year,f.id,seedGame.id]);return row;
}
function initYear(){
 const total=s.world.clubs.flatMap(t=>roster(s,t.id));
 assert.equal(total.length,180);
 if(year===1)for(let i=0;i<4;i++)ids.push(pick(total.filter(p=>group(p)===i),pickR).id);
 if(year===3){
  const rookies=s.draft.picks.filter(x=>!x.extra);
  if(rookies.length)ids.push(pick(rookies,pickR).id);
 }
 for(const t of s.world.clubs){
  t.nTalk=0;t.lastKind={};t.wins=[];
  for(const p of roster(s,t.id)){
   const a=get(p);
   if(a.club!==t.id||a.year!==year-1){a.last=[];a.pending=null;a.miss=0;a.oldFriend=null;a.lastBreak=null}
   a.year=year;a.club=t.id;a.gone=null;
   a.prevGoals=0;a.latest=-99;a.dry=0;a.streak=0;const marker={year,club:t.name,age:years(s,p),pos:p.primaryPos,skill:rating(p),played:0,goals:0,assists:0,miss:0};
   a.career.push(marker);a.now=marker;
  }
 }
 for(const a of Object.values(players)){
  if(a.year!==year){a.pending=null;continue}
  const gone=a.buddies?.find(id=>!team(a.club).shirts.includes(id));
  if(gone&&a.career.at(-2)?.club===a.now.club&&a.career.at(-2)?.year===year-1)a.gone=gone;
 }
}
function observe(w,f,c){
 const pre=performance.now(),line=f.lineups[c],t=team(c);
 for(const p of roster(s,c)){
  const h=get(p),row=line.find(a=>a[0]===p.id);
  if(row){
   const [,g,a]=row;
   h.now.played++;h.now.goals+=g;h.now.assists+=a;
    h.lastScoringGap=h.dry;h.prevGoals=g;h.latest=s.day;h.dry=g?0:h.dry+1;h.streak++;
   h.oppo=CLUBS[f.home===c?f.away:f.home];
  }else h.streak=0;
  if(!h.skip)h.last.push({g:row?1:0,goal:row?.[1]||0,a:row?.[2]||0});
  else {banned++;assert(!row)}
  if(h.last.length>5)h.last.shift();
  if(!h.skip)h.miss=row?0:h.miss+1;
  checked++;
 }
 stats.push(performance.now()-pre);
}
let saveSample=[],tape={seed,names:{},seasons:[]},yr,marks;
for(year=1;year<=10;year++){
 r=0;
 s=createSeason(0,seasonR,s||null,{worldId:'voices',seed,mode:'random'});
 s.trialLife=true;yr={y:year,draft:[],matches:[]};tape.seasons.push(yr);marks=L.history.length;
 while(waiting(s)){const m=waiting(s);assert.equal(m.story,'draft');yr.draft.push(m.choices.slice(0,6).map(v=>v[0]));assert(answer(s,m.id,m.choices[0][0]))}
 initYear();
 yr.all=Object.fromEntries(s.world.clubs.flatMap(t=>roster(s,t.id).map(p=>{tape.names[p.id]=p.name;return [p.id,[t.id,group(p),years(s,p),rating(p),retiring(s,p)?1:0]]})));
 yr.coach=team(0).boss;tape.names[team(0).boss]=person(team(0).boss).name;
 yr.staff=team(0).staff.map(v=>v.name);
 prepareLife(L,s);reviewLife(L,s);let today=-1;
 let count=0;
 while(currentWeek(s)){
  const w=currentWeek(s);
   while(today<matchDay(w)){
    const t=performance.now();
    dayLife(L,s,++today,players,choose);
    ms.push(performance.now()-t);
   }
   assert(advanceDate(s,table(s)));
  if(w.kind==='league'){r=w.round;slot=(year-1)*18+r}
  const ranks=table(s).map(t=>[t.club,t.pts]);
  for(const f of w.games.filter(g=>g.away!==null)){
   L.elig={};
   for(const c of [f.home,f.away])for(const [i,p] of roster(s,c).entries()){get(p).skip=!!ban(s,w.kind,c,i+1);L.elig[p.id]=!get(p).skip}
   const actual=!process.env.FAST&&w.kind==='league'&&r===1&&[f.home,f.away].includes(0);
   let result;
   if(actual){
    const a=performance.now();Math.random=rng('live');result=simulate(s,w,f);engine+=performance.now()-a;full++;
   }else result=replay(w,f);
   assert(recordResult(s,f.id,result));
   for(const c of [f.home,f.away]){
    observe(w,f,c);const ti=performance.now();afterMatch(L,s,c,f,s.day);stats.push(performance.now()-ti);
    trace.push({id:f.id,c,date:s.day,y:year,line:f.lineups[c],score:[f.result.home,f.result.away],eligible:Object.keys(L.elig).filter(id=>L.elig[id]&&team(c).shirts.includes(id)),team:[...team(c).shirts]});
   }
   if([f.home,f.away].includes(0)){
    const o=f.home||f.away,goals=f.home===0?[result.home,result.away]:[result.away,result.home];
    yr.matches.push({op:o,date:matchDay(w),kind:w.kind,r:w.round,pre:ranks,g:goals,pen:result.penaltyWinner,us:f.lineups[0],them:f.lineups[o]});
   }
   count++;allMatches++;
  }
  
 }
 assert.equal(count,99);closeLife(L,s);
 for(const t of s.world.clubs){
   for(const a of t.shirts){
    const A=L.people[a];
    if(A.release?.club===t.id&&A.release.end<=year){s.world.contracts[a].leaveAtEnd=true;delete A.release}
   }
 }
 for(const t of s.world.clubs){
  decisions.push(t.nTalk);
  for(const p of roster(s,t.id)){
   const h=get(p);
   h.now.end=rating(p);h.now.trophy=table(s)[0].club===t.id?'联赛冠军':'';
   if(cupWinner(s)===t.id)h.now.trophy+='杯赛冠军';
   h.buddies=friends(s,p.id,t.id).map(f=>f.id);
   assert(!h.pending);
  }
 }
 league.push({year,champion:CLUBS[table(s)[0].club],cup:CLUBS[cupWinner(s)],talks:team(0).nTalk});
 yr.ranks=table(s).map(t=>[t.club,t.pts]);yr.cup=cupWinner(s);
 yr.acts=L.history.slice(marks).filter(e=>!e.c).map(e=>[e.day,e.k,e.a,e.b,e.id,e.j,e.followDay,e.follow,e.item,e.effects.map(v=>v.now-v.was)]);
 s=decode(JSON.stringify(s));L=JSON.parse(JSON.stringify(L));
 console.log('YEAR',year,L.history.length,Math.round(performance.now()-begin));
}
console.log('TAPE',JSON.stringify(tape));
