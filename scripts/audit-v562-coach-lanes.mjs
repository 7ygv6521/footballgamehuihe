import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {createGame} from '../src/game/runtime.js';
import {PITCH,PITCH_CH,PITCH_CW} from '../src/game/config/pitch.default.js';
const [mode,seedArg]=process.argv.slice(2),seed=Number(seedArg);
let randomState=13579246;
const noop=()=>{};
const math=Object.create(Math);
math.random=()=>((randomState=(randomState*1664525+1013904223)>>>0)/4294967296);
Math.random=math.random;
const node={style:{},remove:noop,appendChild:noop,append:noop,replaceChildren:noop,addEventListener:noop,getContext:()=>({}),setAttribute:noop};
const game=createGame({headless:true,Math:math,crypto:globalThis.crypto,document:{createElement:()=>({...node}),getElementById:()=>({...node})},window:{},innerWidth:1920,innerHeight:1080,addEventListener:noop,Image:class{},Audio:class{play(){return Promise.resolve()}},requestAnimationFrame:noop,performance:{now:()=>0},location:{search:''},records:{update:noop,archive:noop,newMatch:noop},setTimeout:noop,clearTimeout:noop});

game.applyFormation(0);
game.startMatch();
game.state.focusLane[0]=mode;game.state.focusLane[1]='balanced';
const orders=[...game.state.coachOrders];
// The audit fixes the opponent's tactics for every treatment using its existing change budget.
game.state.aiTacticalPlan??={lastRound:1,lastScore:[...game.state.score],history:[]};
game.state.aiTacticalPlan.changes=999;
const roster=game.teams.map(t=>t.map(p=>[p.num,p.role,p.hx,p.hy,p.running,p.passing,p.shooting,p.mental,p.preferences]));
const id=createHash('sha256').update(JSON.stringify(roster)).digest('hex').slice(0,16);
randomState=seed;
const lane=p=>p.y<4*PITCH_CH?0:p.y>=9*PITCH_CH?2:1;
const front=p=>p.x>=14*PITCH_CW;
const rows=['start','pass','carry','advance','entry','entryPlan','widePass','wideCarry','widePassNoCross','inwardNoCross','passMatrix','carryMatrix'];
const m=Object.fromEntries(rows.map(k=>[k,Array(k.endsWith('Matrix')?9:3).fill(0)]));
let total=0,scenes=0,shots=0,cross=0,invalid=0,turns=0;
for(;turns<2000&&game.state.phase!=='end';turns++){
 if(game.state.phase==='halftime'){game.resumeSecondHalf();continue;}
 if(game.state.phase==='tactics')game.advanceRound();
 if(!game.state.event)game.chooseAutoAction(game.state.nextSide);
 const e=game.state.event;if(!e)continue;
 const r=e.result||{},d=e.decision||{},sel=d.selected||{};
 // Check the actual decision input, not just the requested setting on the UI.
 if(e.side===0&&d.scene?.focus){assert.deepEqual(d.scene.focus,[mode,'balanced']);assert.deepEqual(d.scene.orders,orders);scenes++;}
 const ok=e.side===0&&['pass','carry','shoot'].includes(e.type)&&!r.restart&&!e.v434Preparation&&!e.v513FormationReset&&!r.clearanceKind&&!sel.clearanceKind&&r.outletIntent!=='clearance'&&sel.outletIntent!=='clearance';
 const start=ok&&e.start?{...e.start}:null,target=ok?sel.target||r.requestedTarget||e.target:null;
 e.elapsed=e.duration;game.updateEventMotion(e);game.finishEvent();
 if(!ok)continue;
 if(!start||!target||![start.x,start.y,target.x,target.y].every(Number.isFinite)){invalid++;continue;}
 total++;const a=lane(start),b=lane(target);
 if(!front(start)){
  if(e.type!=='shoot'&&front(target))m.entryPlan[b]++;
  const c=game.state.carrier;
  if(e.type!=='shoot'&&c?.side===0&&front(c))m.entry[lane(c)]++;
  continue;
 }
 m.start[a]++;
 if(e.type==='shoot'){shots++;continue;}
 if(e.type==='pass'){
  m.pass[b]++;m.passMatrix[a*3+b]++;
  if(a!==1){m.widePass[b]++;const isCross=sel.tacticalIntent==='cross'||r.tacticalIntent==='cross'||sel.deliveryKind==='cross';
   if(isCross)cross++;else {m.widePassNoCross[b]++;if(b===1)m.inwardNoCross[a]++;}
  }
 }else if(Math.hypot((target.x-start.x)/PITCH_CW,(target.y-start.y)/PITCH_CH)>=.5){
  m.carry[b]++;m.carryMatrix[a*3+b]++;if(a!==1)m.wideCarry[b]++;if(target.x-start.x>=.5*PITCH_CW)m.advance[b]++;
 }
}
assert.equal(game.state.phase,'end');assert.equal(invalid,0);assert.ok(scenes>0);assert.equal(game.state.focusLane[0],mode);
console.log('LANE_MATCH '+JSON.stringify({mode,seed,id,orders,formation:game.state.formationIndex,total,scenes,shots,cross,m}));
