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
const substitute=game.benches[0][0],outgoing=game.teams[0][5];
assert.equal(outgoing.currentStamina,82.5);assert.equal(substitute.currentStamina,97.5);
let energyAtBreak=null;
game.startMatch();
for(let i=0;i<3500 && game.state.phase!=='end';i++){
  if(game.state.phase==='halftime'){energyAtBreak=outgoing.currentStamina;
   assert(energyAtBreak<82.5&&outgoing.halftimeRested);
   game.teamCommands.exchange({kind:'field',index:game.teams[0].indexOf(outgoing)},{kind:'bench',index:0});
   assert(game.teams[0].includes(substitute));assert.equal(substitute.currentStamina,97.5);
   game.resumeSecondHalf();continue}
  if(game.state.phase==='tactics')game.advanceRound();
  if(!game.state.event)game.chooseAutoAction(game.state.nextSide);
  const e=game.state.event;
  if(e){e.elapsed=e.duration;game.updateEventMotion(e);game.finishEvent()}
}
const {totals}=countMatchStatistics(game.state.actionHistory);
 const r=fixtureResult(game,ids,w,f);
 console.log('ROTATION',energyAtBreak,substitute.currentStamina, r.energy[ids[0]][outgoing.num]);
 assert.equal(r.energy[ids[0]][outgoing.num],energyAtBreak);
 assert(r.energy[ids[0]][substitute.num]<97.5);
 const values=Object.values(r.energy).flatMap(t=>Object.values(t));
 assert.equal(values.length,32);
 assert(values.every(v=>v>=0&&v<=100)&&Math.min(...values)<85);
 const actual=game.teams[0].filter(p=>!p.sentOff&&!p.role.includes('门将')).map(p=>Math.round(p.currentStamina*10));
 console.log('FINAL',game.state.score,totals.shots,totals.fouls,actual.join(','));
 return {score:game.state.score,z:actual};
}


let seed=2753221;
Math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
const s=createSeason(0),w=s.weeks[2],f=w.games.find(x=>x.away!==null);s.club=f.home;
s.energy={};
for(let i=1;i<=16;i++)s.energy[s.club+'/'+i]={value:i<12?60:75,day:7};
simulate(s,w,f);