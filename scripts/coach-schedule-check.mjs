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

import {selectXI,liveShape} from '../src/game/coach/selection.js';
import {matchDay} from '../src/game/competition/season.js';

import {recordResult,availableEnergy,ban} from '../src/game/competition/season.js';
let seed=645210;
Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const season=createSeason(0);
const tie=season.weeks[2].games.find(f=>f.away!==null&&f.away!==0&&f.home!==0);
const club=[tie.home,tie.away].find(c=>[1,3].every(i=>!season.weeks[i].games.some(m=>[m.home,m.away].includes(0)&&[m.home,m.away].includes(c))))||tie.home;
let count=0;
// Play the tracked team's league-cup-league stretch. Other scores are
// fixtures for the test, keeping ordinary season bookkeeping in charge.
for(const [i,w] of season.weeks.slice(0,4).entries()){
 for(const f of w.games){
  if(f.away===null)continue;
  let result={home:1,away:0};
  if(i>0&&[f.home,f.away].includes(club)){
   const g=build(),ids=configureFixture(g,season,w,f),s=g.state,side=ids.indexOf(club);
   g.startMatch();const p=s.touchline.plans[side];assert(p);
   const all=[...g.teams[side],...g.benches[side]];
   for(const q of all){
    assert(!ban(season,w.kind,club,q.num));
    assert.equal(q.currentStamina,availableEnergy(season,w,club,q.num));
   }
   assert.equal(s.subsUsed[side],0);
   console.log('CALENDAR',JSON.stringify({day:matchDay(w),level:p.level,club,context:s.selectionCalendar[side],
    rotation:p.lineup.changes,energy:g.teams[side].map(q=>[q.num,Math.round(q.currentStamina)])}));
   for(let j=0;j<3500&&s.phase!=='end';j++){
    if(s.phase==='halftime'){g.resumeSecondHalf();continue}
    if(s.phase==='tactics')g.advanceRound();
    if(!s.event)g.chooseAutoAction(s.nextSide);
    const e=s.event;if(e){e.elapsed=e.duration;g.updateEventMotion(e);g.finishEvent()}
   }
   result=fixtureResult(g,ids,w,f);
   assert(s.subsUsed[side]<=5);assert.equal(s.phase,'end');count++;
  }
  assert(recordResult(season,f.id,result));
 }
}
assert.equal(count,3);
console.log('SCHEDULE PASS');