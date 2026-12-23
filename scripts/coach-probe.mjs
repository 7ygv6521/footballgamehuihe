import assert from 'node:assert/strict';
import {observe,summarize,channel} from '../src/game/coach/observe.js';
import {inspect,recommend,profile} from '../src/game/coach/policy.js';
import {fit,assignRoles,substitution} from '../src/game/coach/squad.js';
import {createStaff} from '../src/game/coach/staff.js';
import {PLAYER_DATA} from '../src/game/data/player-data.js';
import {createGame} from '../src/game/runtime.js';
import {playbackCheckpoint,compactPlaybackHistory,preplanNextAction,playbackSignature} from '../src/game/presentation/continuous-preplan.js';
import {createSeason} from '../src/game/competition/season.js';
import {configureFixture,fixtureResult} from '../src/game/competition/fixture.js';
function build(){

const noop=()=>{};
const node = {
  style: {},
  remove: noop,
  appendChild: noop,
  append: noop,
  replaceChildren: noop,
  addEventListener: noop,
  getContext: () => ({}),
  setAttribute: noop,
};
const game = createGame({
  headless: true,
  Math,
  crypto: globalThis.crypto,
  document: { createElement: () => ({ ...node }), getElementById: () => ({ ...node }) },
  window: {},
  innerWidth: 1920,
  innerHeight: 1080,
  addEventListener: noop,
  Image: class {},
  Audio: class {
    play() {
      return Promise.resolve();
    }
  },
  requestAnimationFrame: noop,
  performance: { now: () => 0 },
  location: { search: '' },
  records: { update: noop, archive: noop, newMatch: noop },
  setTimeout: noop,
  clearTimeout: noop,
});



return game;
}
const g=build(),team=g.teams[1],starters=team.map(p=>({...p})),bench=g.benches[1];
assert.deepEqual(channel(5,1),'right');
assert.deepEqual(channel(5,0),'left');
const s={touchline:{recent:[]},score:[1,0],round:60,coachOrders:['attack','possession']};
for(let n=1;n<60;n++)observe(s,{round:n,side:1,action:'shoot',start:{x:7,y:40},actorProfile:{number:9},result:{},eventFacts:[{key:'shots',count:1}]});
assert.equal(s.touchline.recent.length,15);
assert.equal(summarize(s.touchline.recent,60,5)[1].shots,4);
const high={level:2,style:0,energyAt:45,energy:{},changes:0,lastChange:0,lastSub:-100,out:[],subs:[]};
const at={order:'possession',lane:'balanced'};
const decide=(p=high)=>recommend(inspect(s,g.teams,1,p),p,at);
assert.equal(decide().order,'possession');
s.touchline.recent=[];s.round=76;
assert.equal(decide().order,'attack');
s.score=[0,1];assert.equal(decide().order,'defend');
s.score=[0,0];s.mustNotLoseSide=1;assert.equal(decide().order,'defend');
s.mustNotLoseSide=null;s.round=32;s.coachOrders[0]='possession';
Object.assign(g.teams[0][1],{currentStamina:28,yellowCards:1});
const matchup=inspect(s,g.teams,1,high);
const tiredWing=starters.map(p=>({...p,currentStamina:p.role==='右边锋'?68:100}));
const conditioned=inspect(s,[g.teams[0],tiredWing],1,high,bench);
assert.equal(conditioned.weak.reserve,14);
for(const order of ['wing','counter','possession','attack']){
 const sub=substitution(high,tiredWing,bench,{...conditioned,time:63},decide(),order,'right');
 assert.equal(sub?.in,14);assert.equal(sub.target,2);assert.equal(sub.lane,'right');
}
const locked=inspect(s,[g.teams[0],tiredWing],1,{...high,out:[14]},bench);
assert.equal(locked.weak.reserve,null);
assert.equal(substitution(high,tiredWing,bench,{...locked,time:63},decide(),'wing','right')?.target,undefined);
assert.equal(substitution(high,tiredWing,bench,{...conditioned,time:63},decide(),'wing','left')?.target,undefined);
const exhausted=bench.map(p=>({...p,currentStamina:12}));
const weakBench=inspect(s,[g.teams[0],tiredWing],1,high,exhausted);
assert(!weakBench.weak?.reserve);
assert(!substitution(high,tiredWing,exhausted,{...weakBench,time:63},decide(),'wing','right')?.target);
const protect={chase:false,protect:true};
assert(!substitution(high,tiredWing,bench,{...conditioned,time:81},protect,'defend','right')?.target);
const neutral={...matchup,weak:null,under:false,diff:-2,time:65,defenders:5};
for(const level of [1,2]){
 const plan={...high,lastChange:45,level};
 const advice=recommend(neutral,plan,{...at,order:'wing'});
 assert.equal(advice.order,'attack');
 assert(advice.failedWing);
 const next={...plan,history:[{before:{order:'wing'},after:{order:'attack'},round:59,failedWing:true}],lastChange:65};
 assert.equal(recommend({...neutral,time:79},next,{...at,order:'attack'}).order,'attack');
 assert.equal(recommend({...neutral,t:{...neutral.t,shots:3}},plan,{...at,order:'wing'}).order,'wing');
}
const twoShots={...s,touchline:{recent:[]}};
for(const round of [25,26]){
 observe(twoShots,{round,side:0,action:'shoot',start:{x:101,y:40},actorProfile:{number:9},result:{},eventFacts:[{key:'shots',count:1}]});
}
const pressure=inspect(twoShots,g.teams,1,high);
assert.equal(pressure.opp.close,2);assert.equal(pressure.threat,false);
assert(!recommend(pressure,high,at).reason.includes('打到身后'));
console.log('COACH REGRESSION PASS: flanks, no forced swap, sterile width, close shots');
assert.equal(decide().lane,'right');assert.equal(decide().order,'wing');
assert.equal(decide({...high,level:0}).order,'possession');
s.score=[2,0];s.round=67;
const view=inspect(s,g.teams,1,high);
const p=starters[1];p.currentStamina=24;
const sub=substitution(high,starters,bench,view,decide(),'wing','right');
assert.equal(sub.in,15);assert.equal(sub.out,p.num);
assert.equal(substitution({...high,out:[15]},starters,bench,view,{chase:false,protect:false},'counter','balanced'),undefined);
assert.equal(assignRoles(team.slice(1),PLAYER_DATA.formations[0]),null);
for(const i of [0,1,3,4,6,7]){
 const role=assignRoles(team,PLAYER_DATA.formations[i]);
 assert.equal(new Set(role).size,11,'formation '+i);
 assert.equal(role[0],0);
}
assert.deepEqual(PLAYER_DATA.formations[0].roles,team.map(p=>p.role));
assert.equal(fit(bench[4],'中锋'),0);
let debug,seed=170021;
const sig=g=>g.teams.flat().map(p=>[p.side,p.num,p.role,p.x,p.y,p.tx,p.ty,p.currentStamina,p.formTier,p.slot]);
const snap=g=>JSON.parse(JSON.stringify({inputs:globalThis.inputs,draws:g.state.event?.trace.randomDraws,actor:g.state.event?.actor?.num,result:g.state.event?.result?.outcome,target:g.state.event?.target,sig:sig(g),rand:g.state.routineRandomState,orders:g.state.coachOrders,plans:g.state.touchline.plans,tiles:g.state.event?.trace?.movements?.map(m=>[m.playerId,m.path?.at(-1)])}));
const dump=(label,x,y)=>{const dif=(x,y,k='')=>{if(x===y)return;if(x&&y&&typeof x==='object'&&typeof y==='object'){for(let n of new Set([...Object.keys(x),...Object.keys(y)]))dif(x[n],y[n],k+'.'+n);}else console.log('DIFF',label,k,x,y);};dif(x,y)};
globalThis.snap=snap;

Math.random=()=>{if(debug)debug.push([seed,new Error().stack.split('\n').slice(2,6).map(s=>s.trim().split(' ')[1]).join(' ')]);return ((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)};
const a=build(),b=build();
a.startMatch();assert.equal(a.state.touchline.plans[0],null);
const old=[a.state.coachOrders[0],a.state.focusLane[0]];
// Compare committed result and worker signature from identical transferable snapshots.
let probes=0,hit=false;
for(let i=0;i<3000&&a.state.phase!=='end';i++){
 if(a.state.phase==='halftime'){a.resumeSecondHalf();continue}
 if(a.state.phase==='tactics')a.advanceRound();
 if(!a.state.event)a.chooseAutoAction(a.state.nextSide);
 const e=a.state.event;if(!e)continue;
 let pending=null;let log=[];if(i===144){globalThis.inputs=[];debug=log;}
 if((i%9===0||a.state.round===40||a.state.round===41)&&!a.state.rules?.pending){
  const cp=playbackCheckpoint(a);cp.history=compactPlaybackHistory(cp.history);
  const saved=seed;pending=preplanNextAction(b,cp,a.exportRoutineRuntime(structuredClone),172);seed=saved;if(i===144){globalThis.inputs=[];debug=[]}
  probes++;
 }
 e.elapsed=e.duration;a.updateEventMotion(e);a.finishEvent();
 if(pending){
  if(playbackSignature(a)!==pending.signature){dump('after',snap(a),globalThis.after);console.log('PROBE',log.length,debug?.length);dump('rng',log,debug);console.log('DELTA',JSON.stringify(log.slice(0,4)));}debug=null;
  if(pending.graph)hit=true;
 }
}
assert.equal(a.state.phase,'end');assert(probes>=5&&hit);
assert.deepEqual(old,[a.state.coachOrders[0],a.state.focusLane[0]]);
assert.equal(a.state.subsUsed[0],0);assert.equal(a.state.touchline.plans[1],a.state.aiTacticalPlan);
assert(a.buildMatchRecord().coachReport[1].reviews>0);
console.log('COACH UNIT PASS, matched worker outcomes',probes);
const season=createSeason(3);
const w=season.weeks.find(v=>v.kind==='league');
const f=w.games.find(m=>m.home!==3&&m.away!==3);
const cpu=build(),ids=configureFixture(cpu,season,w,f);
cpu.startMatch();
for(let i=0;i<3500&&cpu.state.phase!=='end';i++){
 if(cpu.state.phase==='halftime'){cpu.resumeSecondHalf();continue}
 if(cpu.state.phase==='tactics')cpu.advanceRound();
 if(!cpu.state.event)cpu.chooseAutoAction(cpu.state.nextSide);
 const e=cpu.state.event;if(!e)continue;
 e.elapsed=e.duration;cpu.updateEventMotion(e);cpu.finishEvent();
}
fixtureResult(cpu,ids,w,f);
for(const p of cpu.state.touchline.plans)assert(p.reviews>1);
console.log('COACH LEAGUE PASS',ids);
