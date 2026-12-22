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
  if(row.cost&&p.side!==e.side&&!p.role.includes('门将')&&['shoot','carry','pass','duel','tackle'].includes(e.type)){
   const isTry=(e.trace.executionDice||[]).filter(x=>x.key?.endsWith(':'+id(p))).map(x=>x.kind);
   const action=m?.duty||resp;
   const tackling=isTry.includes('tackle')||e.result.contactOccurred&&(p===e.contact?.challenger||p===e.contact?.helper&&touched.get(p)===2);
   let type=-1;
   if(tackling)type=(p===e.contact?.helper?e.contact?.helperSlide:e.result.slide)?2:1;
   else if(isTry.includes('block')||action==='BLOCK'&&d[i]>.1)type=3;
   else if(d[i]>.1&&(isTry.includes('intercept')||['INTERCEPT','CUT_LANE'].includes(action)))type=4;
   else if(d[i]>.1&&['APPROACH','PRESS','DOUBLE_PRESS','CHALLENGE'].includes(action))type=0;
   if(type>=0){
     row.count[type]++;
     const basic=touched.has(p)?touched.get(p)===2 ? .30:.12:0;
     a[4]+=[.15,Math.max(0,.45-basic),Math.max(0,.65-basic),Math.max(0,.35-basic),.20][type];
   }
  }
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
   players.set(key,Math.min(100,(players.get(key)??100)-loss*1.5+(type==='cup'?30:22.5)));
   if(type==='cup'&&!assigned.includes(c))assigned.push(c);
  }
 }
 return {clubs:assigned,players};
}
function play(index,variant,sub=false){
 const cost=['C','CR','D','A'].includes(variant),delay=['R','CR','D','A'].includes(variant),def=['D','A'].includes(variant),tech=variant==='A';let ht,chosen,at75,ft,last,clubIds;

 const startSeed=908173+index*7159; rng=startSeed;
 const busy=index%2===1,prior=opening(Math.floor(index/2)),club=prior.clubs[(index>>1)%4],s=createSeason(club);
 const w=s.weeks.find(x=>x.kind==='league'&&x.round===3),f=w.games.find(x=>x.home===club||x.away===club);
 s.plan.formation=Math.floor(index/2)%10;

 const rows=new Map();let calls=0,lateCalls=0,maxLag=0,moves=0,delays=0,defPaths=0;let metrics,second=0,open=0,lateOpen=0,picks=[],target=[],snaps={},other=[];
 const curve=[[100,100,100,100],[90,100,100,100],[85,99,95,98],[80,98,85,95],[75,96,65,90],[70,93,45,82],[60,88,25,70],[50,82,10,60],[30,75,0,45],[0,75,0,45]];
 const pass=[100,100,99,98,95,90,82,72,55,55],shot=[100,100,100,99,97,94,88,80,65,65],defend=[100,100,97,92,85,76,62,50,35,35],lag=[100,100,100,105,110,118,130,145,160,160];
 curve.forEach((a,i)=>a.push(tech?pass[i]:a[3],tech?shot[i]:a[3],def?defend[i]:a[3],delay?lag[i]:100));
 function modifiers(v){
  const i=curve.findIndex((x,i)=>i&&v>=x[0]),a=curve[i-1],b=curve[i],t=(v-a[0])/(b[0]-a[0]);
  return [1,2,3,4,5,6,7].map(k=>(a[k]+(b[k]-a[k])*t)/100);
 }
 function update(p){
  const {start,h}=rows.get(p);
  const used=a=>.195*a[0]+.30*a[1]+.12*a[2]+.30*a[3]+a[4];
  const v=Math.max(0,start-(1-.07*(p.stamina-5))*((second ? .75 : 1)*used(h[0])+used(h[1])));
  p.auditEnergy=v;p.auditModifiers=modifiers(v);assert.ok(p.auditModifiers.length===7&&p.auditModifiers[6]>=1&&p.auditModifiers[5]<=1);p.auditLag=p.role.includes("门将")?1:p.auditModifiers[6];
 }
 const field=g=>g.teams[0].filter(p=>!p.sentOff&&!p.role.includes('门将'));
 const vals=ps=>ps.map(p=>Math.round(p.auditEnergy*10));
 function snap(g,k){snaps[k]=vals(field(g));}
 function start(g,ids){clubIds=ids;
  for(const p of [...g.teams.flat(),...g.benches.flat()]){
   const value=busy&&prior.clubs.includes(ids[p.side])?(prior.players.get(ids[p.side]+'-'+p.num)??100):100;
   Object.defineProperty(p,'auditLag',{configurable:true,get(){if(this._lag>1){calls++;if(g.state.round>=68)lateCalls++;maxLag=Math.max(this._lag,maxLag)}return this._lag},set(v){this._lag=v}});
   rows.set(p,{start:value,cost,count:[0,0,0,0,0],h:[[0,0,0,0,0],[0,0,0,0,0]]});update(p);
  }
  snap(g,'s');
 }
 function halftime(g){
  snap(g,'h');second=1;for(const p of g.teams.flat())update(p);snap(g,'r');
  ht=[...g.state.score];
  const p=field(g).filter(p=>p.num>=2&&p.num<=5).sort((a,b)=>a.auditEnergy-b.auditEnergy||a.num-b.num)[0];
  chosen=p?.num;
  if(sub){
   const rank=b=>(b.primaryPos===p.primaryPos?6:0)+b.pressing+b.strength+b.running;
   const incoming=g.benches[0].filter(p=>p.num>=12&&p.num<=15).sort((a,b)=>rank(b)-rank(a))[0];
   assert.ok(g.teamCommands.exchange({kind:'field',index:p.formationSlot},{kind:'bench',index:g.benches[0].indexOf(incoming)}));
   assert.ok(g.teams[0].includes(incoming));assert.ok(!g.teams[0].includes(p));
   chosen=[p.num,incoming.num];
  }
 }
 function observe(g,e){
  if(second&&g.state.round>=68&&!snaps.b){snap(g,'b');at75=[...g.state.score];last=positions(g)}
  for(const m of e.trace.movements||[]){
  if(m.pathSteps<=0)continue;
  moves++;
  const p=g.teams[1-e.side]?.find(p=>p.displayName===m.player||id(p)===m.playerId);
  if(!p||!p._lag||p._lag<=1)continue;
  defPaths++;
  if(m.startTime>0&&((['PRESS','DOUBLE_PRESS','CHALLENGE','INTERCEPT','CUT_LANE','APPROACH','BLOCK'].includes(m.duty))||m.flightReaction))delays++;
  }
  meter(g,e,second,rows);for(const p of g.teams.flat())update(p);
 }
 function positions(g){return g.teams[0].filter(p=>!p.sentOff).map(p=>[p.num,Math.round(p.auditEnergy*10)])}
 function finish(g){
  snap(g,'z');ft=positions(g);
  const hist=g.state.actionHistory,all=countMatchStatistics(hist),late=countMatchStatistics(hist.filter(e=>e.round>=68));
  const score=g.state.score;
  assert.equal(score[0]+score[1],all.totals.goals);
  assert.ok(at75);
  const stats=q=>columns.map(k=>q.totals[k]);
  const extras=Array.from({length:5},(_,j)=>[...rows.values()].reduce((a,r)=>a+r.count[j],0));
  const loss=Array.from({length:11},(_,i)=>{const [p,r]=[...rows].find(([p])=>p.num===i+1&&p.side===0);return +((.75*r.h[0][4]+r.h[1][4])*(1-.07*(p.stamina-5))).toFixed(2)});
  metrics={calls,lateCalls,maxLag,moves,defPaths,delays,stats:stats(all),late:stats(late),score,ht,at75,chosen,snaps,last,ft,extras,loss};
 }
 measureMatch(s,w,f,observe,finish,start,halftime);return metrics;
}

const trial=play(seed,'R');
const old=JSON.parse(fs.readFileSync('rotation-raw.json','utf8')).pairs[seed][0];
console.log('CLOCK_PROBE '+JSON.stringify({seed,calls:trial.calls,late:trial.lateCalls,max:trial.maxLag,defPaths:trial.defPaths,delays:trial.delays,equal:JSON.stringify(old.stats)===JSON.stringify(trial.stats)}));
