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
  a[e.v513FormationReset?4:fast?1:0]+=d[i];if(touched.has(p))a[touched.get(p)===2?3:2]++;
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
   players.set(key,Math.min(100,(players.get(key)??100)-loss*1.5+(type==='cup'?30:22.5)));
   if(type==='cup'&&!assigned.includes(c))assigned.push(c);
  }
 }
 return {clubs:assigned,players};
}
function play(index,test){
 const mode=0,cost=['C','CT','E','X'].includes(test),technical=test!=='C'&&test!=='V2',equal=test==='E'||test==='X';
 const startSeed=908173+index*7159; rng=startSeed;
 const busy=index%2===1,prior=opening(Math.floor(index/2)),club=prior.clubs[(index>>1)%4],s=createSeason(club);
 const w=s.weeks.find(x=>x.kind==='league'&&x.round===3),f=w.games.find(x=>x.home===club||x.away===club);
 s.plan.formation=Math.floor(index/2)%10;

 if(test==='X'){s.plan.starters[8]=11;s.plan.starters[10]=9}
 const rows=new Map();let metrics,second=0,open=0,lateOpen=0,picks=[],target=[],snaps={},other=[];
 const curve=[[100,100,100,100],[90,100,100,100],[85,99,95,98],[80,98,85,95],[75,96,65,90],[70,93,45,82],[60,88,25,70],[50,82,10,60],[30,75,0,45],[0,75,0,45]];
 const pass=[100,100,99,98,95,90,82,72,55,55],shot=[100,100,100,99,97,94,88,80,65,65];
 curve.forEach((a,i)=>a.push(technical?pass[i]:a[3],technical?shot[i]:a[3]));
 function modifiers(v){
  const i=curve.findIndex((x,i)=>i&&v>=x[0]),a=curve[i-1],b=curve[i],t=(v-a[0])/(b[0]-a[0]);
  return [1,2,3,4,5].map(k=>(a[k]+(b[k]-a[k])*t)/100);
 }
 function update(p){
  const {start,h}=rows.get(p);
  const used=a=>cost ? .14*a[0]+.42*a[1]+.10*a[2]+.45*a[3]+.08*a[4]:.195*(a[0]+a[4])+.30*a[1]+.12*a[2]+.30*a[3];
  const v=Math.max(0,start-(1-.07*((equal?8:p.stamina)-5))*((second ? .75 : 1)*used(h[0])+used(h[1])));
  p.auditEnergy=v;p.auditModifiers=modifiers(v);
 }
 const field=g=>g.teams[0].filter(p=>!p.sentOff&&!p.role.includes('门将'));
 const vals=ps=>ps.map(p=>Math.round(p.auditEnergy*10));
 function snap(g,k){snaps[k]=vals(field(g));}
 function start(g,ids){
  for(const p of [...g.teams.flat(),...g.benches.flat()]){
   const value=busy&&prior.clubs.includes(ids[p.side])?(prior.players.get(ids[p.side]+'-'+p.num)??100):100;
   rows.set(p,{start:value,h:[[0,0,0,0,0],[0,0,0,0,0]]});update(p);
  }
  snap(g,'s');
 }
 function halftime(g){
  snap(g,'h');second=1;for(const p of g.teams.flat())update(p);snap(g,'r');
  picks=field(g).sort((a,b)=>a.auditEnergy-b.auditEnergy||a.num-b.num).slice(0,3);
  target=picks.map(p=>p.num);other=vals(picks);
  assert.equal(picks.length,3);
 }
 function observe(g,e){
  if(second&&g.state.round>=54&&!snaps.a)snap(g,'a');
  if(second&&g.state.round>=68&&!snaps.b){snap(g,'b');snaps.t=vals(picks)}
  if(e.type==='shoot'&&!e.result.restart&&e.initialPositions?.has(e.actor)){
   const q=e.initialPositions.get(e.actor),dir=e.side===0?1:-1;
   if(Math.abs((e.side===0?116.05263158:0)-q.x)<=23&&Math.abs(q.y-40.1818)<=15&&
     ![...e.initialPositions].some(([p,v])=>p.side!==e.side&&!p.role.includes('门将')&&dir*(v.x-q.x)>=0&&Math.abs(v.y-q.y)<6.18)){
    open++;if(g.state.round>=68)lateOpen++;
   }
  }

  meter(g,e,second,rows);for(const p of g.teams.flat())update(p);
 }
 function finish(g){
  snap(g,'z');snaps.u=vals(picks);
  const all=countMatchStatistics(g.state.actionHistory),late=countMatchStatistics(g.state.actionHistory.filter(e=>e.round>=68)),after=countMatchStatistics(g.state.actionHistory.filter(e=>e.round>=41));
  const score=g.state.score;
  assert.equal(score[0]+score[1],all.totals.goals);
  const stats=columns.map(k=>all.totals[k]);
  const own=q=>q.teams.map(t=>[t.goals,t.shots,t.fouls,t.tackleDuels,t.tacklesWon,t.passAttempts,t.passesCompleted,t.dribbleDuels,t.dribblesWon]);
  const wl=[...rows].filter(([p])=>p.num<=11&&p.num>1).map(([p,r])=>[p.side,p.num,p.formationSlot,p.stamina,...r.h.flat().map(x=>Math.round(x*100)/100),+!!p.sentOff]);
  metrics={stats,score,late:own(late),snaps,target,wl,club,formation:g.state.formationIndex};
 }
 measureMatch(s,w,f,observe,finish,start,halftime);return metrics;
}
const prev=JSON.parse(fs.readFileSync('rotation-raw.json','utf8')).pairs;
for(let i=0;i<6;i++){
 const index=seed*6+i;
 const list=index%2?['C','T','CT']:['C','T','CT','E','X'];
 if(index<2)list.unshift('V2');
 for(const test of list){
  const m=play(index,test);
  if(test==='V2'){assert.deepEqual(m.stats,prev[index][0].stats);assert.deepEqual(m.snaps,prev[index][0].snaps)}
  if(test!=='X')assert.deepEqual(m.snaps.s,prev[index][0].snaps.s);
  console.log('RUN_DATA '+JSON.stringify([index,test,m]));
  await new Promise(r=>setImmediate(r));
 }
}
