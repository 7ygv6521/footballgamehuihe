import fs from 'node:fs';
import assert from 'node:assert/strict';
import {PITCH_CW as W,PITCH_CH as H} from './src/game/config/pitch.default.js';
import {createSeason,currentWeek,recordResult} from './src/game/competition/season.js';
import {measureMatch} from './src/game/competition/audit-fixture.mjs';
const seed=Number(process.argv[2]);let rng=seed;Math.random=()=>((rng=(Math.imul(1664525,rng)+1013904223)>>>0)/4294967296);
import {countMatchStatistics} from './src/game/match-statistics.js';
const hardRuns=new Set(['PRESS','DOUBLE_PRESS','FORWARD_RUN','WALL_RUN','OVERLAP','PENETRATE','CHALLENGE','INTERCEPT','CHASE','RECOVERY_RUN','BREAKAWAY','DRIBBLE','SECOND_BALL','REBOUND_READY','AERIAL_ATTACK','AERIAL_DEFEND']);
const id=p=>p.side+'-'+p.num;
function meter(g,e,half,rows){
 if(e.v434Preparation||e.v445Static||e.type==='preparation'){e.elapsed=e.duration;g.updateEventMotion(e);return}
 const ps=g.teams.flat(),pos=ps.map(p=>({...e.initialPositions.get(p)})),d=ps.map(()=>0);
 // Independent of wall-clock speed. Follow each trajectory up to its actual cut,
 // in grid units where one diagonal cell counts as one.
 const ticks=[0,e.duration];for(let i=1;i<8;i++)ticks.push(e.duration*i/8);
 for(const t of [e.releaseTime,e.impactTime,e.v437Collection?.touchAt,e.rules?.stop?.at])if(t>0&&t<e.duration)ticks.push(t);
 for(const t of [...new Set(ticks)].sort((a,b)=>a-b)){
   e.elapsed=t;g.updateEventMotion(e);
   ps.forEach((p,i)=>{if(t>0)d[i]+=Math.max(Math.abs(p.x-pos[i].x)/W,Math.abs(p.y-pos[i].y)/H);pos[i]={x:p.x,y:p.y}});
 }
 const touched=new Map();const mark=(p,v)=>{if(p)touched.set(p,Math.max(touched.get(p)||0,v))};
 const executed=!e.rules?.stop||e.rules.stop.at>=(e.releaseTime||0)-.0001;
 if(executed&&e.type==='pass')mark(e.actor,1);
 if(executed&&e.type==='shoot')mark(e.actor,2);
 if(e.result.contactOccurred&&e.contact){mark(e.contact.carrier,2);mark(e.contact.challenger,2);if(e.contact.helper&&e.trace.tackleAllowance?.attempts?.some(x=>x.player===e.contact.helper.displayName))mark(e.contact.helper,2)}
 if(!e.rules?.verdict)mark(e.v437Collection?.owner||e.gridPickup?.owner,e.result.aerial?2:1);
 if(e.type==='shoot'&&e.result.outcome==='saved')mark(ps.find(p=>p.side!==e.side&&p.role.includes('门将')),2);
 if(e.result.aerial&&executed)mark(e.actor,2);
 const moves=e.trace.movements||[];
 for(const [i,p] of ps.entries()){
  const row=rows.get(p);if(!row)continue;const a=row.h[half],m=moves.findLast(m=>m.playerId===id(p)&&m.pathSteps>0)||moves.find(m=>m.playerId===id(p));
  const resp=(e.responses||[]).find(r=>r.player===p)?.kind;
  const fast=!e.v513FormationReset&&d[i]>=1.95&&(m?.defensiveBurst||hardRuns.has(m?.duty)||hardRuns.has(resp)||e.type==='carry'&&p===e.actor);
  a[fast?1:0]+=d[i];if(touched.has(p))a[touched.get(p)===2?3:2]++;
 }
}

const columns=['goals','shots','shotsOnTarget','passAttempts','passesCompleted','carryActions','tackleDuels','tacklesWon','dribbleDuels','dribblesWon','fouls','yellowCards','redCards','penaltiesAwarded','cornersAwarded','offsides','slides','saves','passInterceptions','shotsBlocked'];
function opening(seed){
 const games=JSON.parse(fs.readFileSync('sample-'+(321+seed%8)+'.json','utf8'));
 const assigned=[],players=new Map();
 for(const [type,r,rows] of games){
  if(!(type==='league'&&r===2||type==='cup'&&r===0))continue;
  for(const [c,n,st,role,full,...x] of rows){
   const key=c+'-'+n;
   let loss=[.13,.20,.08,.20].reduce((s,k,i)=>s+k*(.75*x[i]+x[i+4]),0)*(1-.07*(st-5));
   players.set(key,Math.min(100,(players.get(key)??100)-loss+(type==='cup'?20:15)));
   if(type==='cup'&&!assigned.includes(c))assigned.push(c);
  }
 }
 return {clubs:assigned,players};
}
function play(index,mode){
 const startSeed=908173+index*7159; rng=startSeed;
 const busy=index%2===1,prior=opening(Math.floor(index/2)),club=prior.clubs[(index>>1)%4],s=createSeason(club);
 const w=s.weeks.find(x=>x.kind==='league'&&x.round===3),f=w.games.find(x=>x.home===club||x.away===club);
 s.plan.formation=Math.floor(index/2)%10;
 const rows=new Map();let metrics,second=0,tech=0,low=0,open=0,lateOpen=0;
 function start(g,ids){for(const p of g.teams.flat()){
   const value=busy&&prior.clubs.includes(ids[p.side])?(prior.players.get(ids[p.side]+'-'+p.num)??100):100;
   p.workloadFitness=mode?value:100;rows.set(p,{start:value,h:[[0,0,0,0],[0,0,0,0]]});
 }}
 function halftime(g){second=1}
 function observe(g,e){
  if(e.type==='shoot'&&!e.result.restart&&e.initialPositions?.has(e.actor)){
   const q=e.initialPositions.get(e.actor),dir=e.side===0?1:-1;
   if(Math.abs((e.side===0?116.05263158:0)-q.x)<=23&&Math.abs(q.y-40.1818)<=15&&
     ![...e.initialPositions].some(([p,v])=>p.side!==e.side&&!p.role.includes('门将')&&dir*(v.x-q.x)>=0&&Math.abs(v.y-q.y)<6.18)){
    open++;if(g.state.round>=68)lateOpen++;
   }
  }
  tech+=e.fatigueHits||0;
  meter(g,e,second,rows);
  if(mode)for(const [p,{start,h}]of rows){
   const used=a=>.13*a[0]+.20*a[1]+.08*a[2]+.20*a[3];
   p.workloadFitness=Math.max(0,start-(1-.07*(p.stamina-5))*((second?.75:1)*used(h[0])+used(h[1])));
   if(p.workloadFitness<90)low++;
  }
 }
 function finish(g){
  const read=list=>{const stat=countMatchStatistics(list).totals;return Object.fromEntries(columns.map(k=>[k,stat[k]]))};
  const all=read(g.state.actionHistory),late=read(g.state.actionHistory.filter(e=>e.round>=68));
  const score=g.state.score;metrics={...all,goals:score[0]+score[1],score,lateGoals:late.goals,lateShots:late.shots,lateFouls:late.fouls,open,lateOpen,tech,low,phase:g.state.phase};
  assert.equal(metrics.goals,all.goals);
 }
 measureMatch(s,w,f,observe,finish,start,halftime);return metrics;
}
for(let i=0;i<6;i++){
 const index=seed*6+i,pair=[];for(const mode of [false,true]){pair.push(play(index,mode));await new Promise(r=>setImmediate(r))}
 console.log('PAIR_DATA '+JSON.stringify({index,pair}));
}
