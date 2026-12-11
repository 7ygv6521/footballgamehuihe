import assert from 'node:assert/strict';
import {createGame} from './src/game/runtime.js';
import {resolveTurnExecution} from './src/game/turn-execution.js';
import {PITCH_CW as W,PITCH_CH as H} from './src/game/config/pitch.default.js';
const mode = 'balanced',
  seed = Number(process.argv[2]);
let randomState = 13579246;
const noop = () => {};
const math = Object.create(Math);
math.random = () => (randomState = (randomState * 1664525 + 1013904223) >>> 0) / 4294967296;
Math.random = math.random;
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
const host = {
  headless: true,
  Math: math,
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
};

const at=(c,r,dx=0)=>({x:(c+.5)*W+dx,y:(r+.5)*H}),pos=(p,v)=>Object.assign(p,v,{tx:v.x,ty:v.y}),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const counts={trials:0,byStayer:0,byLeaver:0,absentStayer:0,farTouch:0,wrongStart:0};
for(let run=0;run<64;run++)for(const present of [true,false]){
 randomState=137+run;
 const g=createGame({...host});g.applyFormation(run%10);g.startMatch();
 g.state.event=null;g.state.phase='autoWait';g.state.v434Preparation=null;g.state.pendingAerial=null;
 const rules=g.v415Rules();rules.pending=null;rules.ballState='live';
 const side=run%2,dir=side?-1:1;
 for(const p of g.teams.flat())pos(p,at(p.side?18:2,p.num));
 const pass=g.teams[side][6],receiver=g.teams[side][8],leaver=g.teams[1-side][3],guard=g.teams[1-side][4];
 const shared=at(10,6,.4),other=at(10,6,-.4),left=at(10,7);
 // The move starts with both defenders in cell (10,6) and releases only the mover's occupancy.
 const plan=resolveTurnExecution({actors:[{id:'mover',side:1-side,from:other,intent:{kind:'MARK',target:left},maxSteps:1}],stationary:[{id:'guard',...shared}]});
 assert(plan.checks.finalCellsUnique);
 pos(leaver,plan.movements[0].to);pos(guard,present?plan.objectPositions.guard:at(17,11));
 pos(pass,at(10-2*dir,6));pos(receiver,at(10+dir,6));
 g.setPossession(pass);Object.assign(g.state.ball,{x:pass.x+dir*.9,y:pass.y,tx:pass.x+dir*.9,ty:pass.y});
 const startGuard={x:guard.x,y:guard.y},startLeaver={x:leaver.x,y:leaver.y};
 g.vNextBegin({side,actor:pass,type:'pass',target:{x:receiver.x,y:receiver.y},result:{receiver,mode:'feet',loft:false,receiveSpot:{x:receiver.x,y:receiver.y}},description:'验收短传',decision:{type:'pass'}});
 const e=g.state.event;
 counts.trials++;
 if(dist(e.initialPositions.get(guard),startGuard)>.001||dist(e.initialPositions.get(leaver),startLeaver)>.001)counts.wrongStart++;
 const c=e.v437Collection;
 if(e.result.outcome==='intercept'&&c){
  if(c.owner===guard){if(present)counts.byStayer++;else counts.absentStayer++;}
  if(c.owner===leaver)counts.byLeaver++;
  e.elapsed=c.touchAt;g.updateEventMotion(e);
  if(dist(c.owner,g.state.ball)>3.5)counts.farTouch++;
 }
}
console.log('INTERCEPT_FIXTURES',JSON.stringify(counts));
assert(counts.byStayer>0);assert.equal(counts.absentStayer+counts.farTouch+counts.wrongStart,0);
