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
// A reserve may only influence a proposed switch in an eligible sub window.
{
 const make=(level)=>{
  const state={...s,round:1,score:[0,0],coachProfiles:[null,{level,style:1}],
    coachOrders:['possession','wing'],focusLane:['balanced','balanced'],subsUsed:[0,0]};
  const unavailable=new Proxy([], {get(){throw Error('Live review inspected the bench')}});
  const staff=createStaff({state,teams:g.teams,benches:[[],unavailable],swap(){throw Error('live swap')},
    apply(){},log(){},labels:{},lanes:{},presets:PLAYER_DATA.formations});
  staff.start();return {state,staff};
 };
 const {state,staff}=make(2);
 state.round=20;staff.round();
 const m=make(1),plan=m.state.touchline.plans[1];
 m.state.coachOrders[1]='counter';m.state.round=74;plan.lastChange=80;plan.lastReview=80;
 m.staff.round();
 assert.equal(m.state.coachOrders[1],'counter','82 minute review alone cannot undo a switch');
}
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
// Half-time adjustments are scoped to observed chances and the scoreboard.
{
 const medium={...high,level:1,lastChange:20,stalledAtBreak:true};
 const dry={...neutral,time:45,diff:-1,under:false,threat:false,opOrder:'defend',defenders:4,
  shortHanded:false,must:false,t:{...neutral.t,shots:0,close:0}};
 const order=(v,p=medium)=>recommend({...dry,...v},p,{...at,order:'attack'}).order;
 assert.equal(order({}), 'possession');
 assert.equal(order({under:true}), 'counter');
 const wide={...dry,opOrder:'wing',defenders:5},retreat={...at,order:'counter'};
 assert.equal(recommend(wide,medium,retreat).order,'wing');
 assert.equal(recommend({...wide,opOrder:'defend'},medium,retreat).order,'possession');
 const trapped={...dry,under:true,opOrder:'counter',t:{...dry.t,high:0}};
 assert.equal(recommend(trapped,medium,retreat).order,'attack');
 assert.equal(recommend({...trapped,time:54},{...medium,lastChange:45},retreat).order,'counter');
 assert.equal(order({time:63}), 'attack');
 assert.notEqual(order({diff:-2}), 'possession');
 assert.notEqual(order({time:45}, {...medium,stalledAtBreak:false}), 'possession');
 assert.equal(order({shortHanded:true}), 'counter');
 assert.equal(order({diff:0,t:{...dry.t,shots:3,close:2}}),'attack');
 assert.equal(order({t:{...dry.t,shots:3,close:2}}),'attack');
 assert.equal(recommend({...dry,time:55,under:true},{...medium,lastChange:45},at).order,'possession');
 function atBreak(level,score,shot=false,red=false,press=0,style=5,opponent="possession"){
  const z=build(),state=z.state;
  state.coachProfiles=[null,{level,style}];state.coachOrders=[opponent,'attack'];
  const changes=[];
  const staff=createStaff({state,teams:z.teams,benches:[[],[]],swap:()=>false,
   apply:(side,index,ids)=>{changes.push(index);assert.equal(new Set(ids).size,11)},
   log(){},labels:{},lanes:{},presets:PLAYER_DATA.formations});
  staff.start();changes.length=0;state.round=41;state.score=score;
  if(red)z.teams[1].pop();
  for(let i=0;i<Number(shot);i++)observe(state,{side:1,actorProfile:{number:10},action:'shoot',round:39,start:{x:8,y:40},result:{},eventFacts:[{key:'shots',count:1}]});
  for(let i=0;i<press;i++)observe(state,{side:0,actorProfile:{number:9},action:'shoot',round:38+i,start:{x:106,y:40},result:{},eventFacts:[{key:'shots',count:1}]});
  staff.half();
  if(level===1)assert.equal(state.aiTacticalPlan.stalledAtBreak,score[0]-score[1]===1&&!shot);
  return changes;
 }
 assert.deepEqual(atBreak(0,[0,0]),[]);
 assert.deepEqual(atBreak(1,[0,0]),[]);
 assert.deepEqual(atBreak(1,[0,0],true),[]);
 assert.deepEqual(atBreak(1,[1,0]),[1]);
 assert.deepEqual(atBreak(1,[1,0],true),[1]);
 assert.deepEqual(atBreak(1,[1,0],false,true),[]);
 assert.deepEqual(atBreak(1,[1,0],false,false,3),[]);
 assert.deepEqual(atBreak(1,[1,0],2),[]);
 assert.deepEqual(atBreak(1,[1,0],false,false,0,2),[]);
 assert.deepEqual(atBreak(1,[1,0],false,false,0,3),[]);
 assert.deepEqual(atBreak(1,[1,0],true,false,0,1),[]);
 assert.deepEqual(atBreak(1,[1,0],false,false,2,5,'attack'),[]);
 assert.deepEqual(atBreak(1,[1,0],false,false,0,5,'attack'),[1]);
 assert.deepEqual(atBreak(1,[0,1]),[]);
 assert.deepEqual(atBreak(1,[0,0],false,true),[]);
 assert.deepEqual(atBreak(2,[1,0],false,false,3),[3]);
 assert.deepEqual(atBreak(2,[1,0]),[6]);
 for(const level of [1,2]){
  assert.deepEqual(atBreak(level,[2,0]),level===1?[1]:[7]);
  assert.deepEqual(atBreak(level,[2,0],false,true),[]);
 }
 assert.deepEqual(atBreak(0,[2,0]),[]);
 console.log('COACH CHASE PASS');
}
let seed=170021;
Math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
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
 let pending=null;
 if((i%9===0||a.state.round===40||a.state.round===41)&&!a.state.rules?.pending){
  const cp=playbackCheckpoint(a);cp.history=compactPlaybackHistory(cp.history);
  const saved=seed;pending=preplanNextAction(b,cp,a.exportRoutineRuntime(structuredClone),172);seed=saved;
  probes++;
 }
 e.elapsed=e.duration;a.updateEventMotion(e);a.finishEvent();
 if(pending){
  assert.equal(playbackSignature(a),pending.signature);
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
