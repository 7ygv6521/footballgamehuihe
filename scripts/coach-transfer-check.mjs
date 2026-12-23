import {copyForPlaybackTransfer,unpackPlaybackTransfer} from '../src/game/presentation/continuous-transfer.js';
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
const level=Number(process.argv[2]);let seed=170021+level*2737;
Math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
const a=build(),b=build();
a.state.coachProfiles=[null,{level,style:[2,3,0][level]}];a.startMatch();assert.equal(a.state.touchline.plans[0],null);
const old=[a.state.coachOrders[0],a.state.focusLane[0]];
// Compare committed result and worker signature from identical transferable snapshots.
let probes=0,hit=false;
for(let i=0;i<3000&&a.state.phase!=='end';i++){
 if(a.state.phase==='halftime'){a.resumeSecondHalf();continue}
 if(a.state.phase==='tactics')a.advanceRound();
 if(!a.state.event)a.chooseAutoAction(a.state.nextSide);
 const e=a.state.event;if(!e)continue;
 let pending=null;
 if((i%4===0||a.state.round===40||a.state.round===41)&&!a.state.rules?.pending){
  const cp=playbackCheckpoint(a,copyForPlaybackTransfer);cp.history=copyForPlaybackTransfer(compactPlaybackHistory(cp.history));
  const saved=seed;pending=preplanNextAction(b,unpackPlaybackTransfer(structuredClone(cp)),unpackPlaybackTransfer(structuredClone(a.exportRoutineRuntime(copyForPlaybackTransfer))),172);
  pending=unpackPlaybackTransfer(structuredClone(copyForPlaybackTransfer(pending)));
  if(pending.graph?.state.netMemory){
   const {state,teams,benches}=pending.graph;
   assert(state.netMemory.marks instanceof Map);
   for(const p of state.netMemory.marks.values())assert([...teams.flat(),...benches.flat()].includes(p)||p.sentOff);
  }seed=saved;
  probes++;
 }
 e.elapsed=e.duration;a.updateEventMotion(e);a.finishEvent();
 if(pending){
  assert.equal(playbackSignature(a),pending.signature,'R'+a.state.round+' '+i+' '+e.type+' '+e.result?.outcome);
  if(pending.graph)hit=true;
 }
}
assert.equal(a.state.phase,'end');assert(probes>=5&&hit);
assert.deepEqual(old,[a.state.coachOrders[0],a.state.focusLane[0]]);
assert.equal(a.state.subsUsed[0],0);assert.equal(a.state.touchline.plans[1],a.state.aiTacticalPlan);
assert(a.buildMatchRecord().coachReport[1].reviews>0);
console.log('COACH UNIT PASS, matched worker outcomes',probes);
