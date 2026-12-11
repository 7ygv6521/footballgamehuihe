import fs from 'node:fs';
import assert from 'node:assert/strict';
import {PITCH_CW as W,PITCH_CH as H} from './src/game/config/pitch.default.js';
import {createSeason,currentWeek,recordResult} from './src/game/competition/season.js';
import {measureMatch} from './src/game/competition/audit-fixture.mjs';
const seed=Number(process.argv[2]);let rng=seed;Math.random=()=>((rng=(Math.imul(1664525,rng)+1013904223)>>>0)/4294967296);
const season=createSeason(seed%10);const games=[];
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

for(let cycle=0;cycle<3;cycle++){
 const season=createSeason((seed+cycle)%10);season.plan.formation=(seed+cycle)%10;season.plan.lane=['balanced','left','right'][(seed+cycle)%3];const w=season.weeks.find(w=>w.kind==='league'&&w.round===2),cup=season.weeks.find(w=>w.kind==='cup');
 // Both cup qualifiers, plus all five preceding league matches. Three clubs/seed and others
 // can receive different formation and coaching settings across these independent draws.
 const samples=[];
 for(const [week,fixtures] of [[w,w.games],[cup,cup.games.filter(f=>f.away!==null)]]){
  for(const f of fixtures){
   let rows=new Map();
   measureMatch(season,week,f,(g,e,ids)=>{
    if(!rows.size)for(const p of g.teams.flat())rows.set(p,{c:ids[p.side],n:p.num,s:p.stamina,role:p.role,h:[[0,0,0,0],[0,0,0,0]]});
    meter(g,e,+(g.state.round>=41),rows);
   },g=>{const active=new Set(g.teams.flat());samples.push([week.kind,week.round,[...rows].map(([p,r])=>[r.c,r.n,r.s,r.role,+active.has(p),...r.h.flat().map(x=>Math.round(x*100)/100)])])});
   await new Promise(resolve=>setImmediate(resolve));
  }
 }
 console.log('CYCLE_DATA '+JSON.stringify({key:seed*10+cycle,samples}));
}
