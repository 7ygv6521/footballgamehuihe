import {createGame} from '../runtime.js';
import {configureFixture,fixtureResult} from './fixture.js';
export function simulate(s,w,f){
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
  if(game.state.phase==='halftime'){game.resumeSecondHalf();continue}
  if(game.state.phase==='tactics')game.advanceRound();
  if(!game.state.event)game.chooseAutoAction(game.state.nextSide);
  const e=game.state.event;
  if(e){e.elapsed=e.duration;game.updateEventMotion(e);game.finishEvent()}
}
return fixtureResult(game,ids,w,f);
}
