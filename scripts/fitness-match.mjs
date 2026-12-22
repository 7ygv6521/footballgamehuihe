import assert from 'node:assert/strict';
import {createSeason} from '../src/game/competition/season.js';
import {countMatchStatistics} from '../src/game/match-statistics.js';
import {createGame} from '../src/game/runtime.js';
import {configureFixture,fixtureResult} from '../src/game/competition/fixture.js';
function simulate(s,w,f){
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


const ids=configureFixture(game,s,w,f);
game.startMatch();
for(let i=0;i<3500 && game.state.phase!=='end';i++){
  if(game.state.phase==='halftime'){console.log("HALF",game.teams[0].map(p=>Math.round(p.currentStamina*10)).join(","));game.resumeSecondHalf();continue}
  if(game.state.phase==='tactics')game.advanceRound();
  if(!game.state.event)game.chooseAutoAction(game.state.nextSide);
  const e=game.state.event;
  if(e){e.elapsed=e.duration;game.updateEventMotion(e);game.finishEvent()}
}
const {totals}=countMatchStatistics(game.state.actionHistory);
 const r=fixtureResult(game,ids,w,f);
 const values=Object.values(r.energy).flatMap(t=>Object.values(t));
 assert.equal(values.length,32);
 assert(values.every(v=>v>=0&&v<=100)&&Math.min(...values)<85);
 const actual=game.teams[0].filter(p=>!p.sentOff&&!p.role.includes('门将')).map(p=>Math.round(p.currentStamina*10));
 console.log('FINAL',game.state.score,totals.shots,totals.fouls,actual.join(','));
 return {score:game.state.score,z:actual};
}

const expected=[{"score":[3,4],"z":[737,772,769,767,735,729,742,605,711,723]},{"score":[1,2],"z":[731,821,796,751,788,754,778,695,715,765]},{"score":[2,1],"z":[697,808,790,736,807,739,813,645,678,744]}];
for(let i=0;i<expected.length;i++){
 let seed=2753221+i*16381;
 Math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
 const s=createSeason(i),w=s.weeks[0],f=w.games.find(x=>[x.home,x.away].includes(i));
 s.plan.formation=i;
 const result=simulate(s,w,f);
 console.log('CALIBRATION',i,JSON.stringify(expected[i]),JSON.stringify(expected[i])===JSON.stringify(result));
}
