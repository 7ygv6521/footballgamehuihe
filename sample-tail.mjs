import {createGame} from './src/game/runtime.js';
import {observe} from './probe.mjs';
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
const game = createGame({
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
});


game.applyFormation(0);game.startMatch();randomState=seed;
const o=observe(game,seed);
let frames=0;
for(;frames<160000&&game.state.phase!=='end';frames++){
 if(game.state.phase==='halftime')game.resumeSecondHalf();
 game.update(1/30);o.frame(1/30);
}
if(game.state.phase!=='end')throw Error('incomplete '+game.state.phase);
const r=o.report();console.log('HEADLESS_RESULT',JSON.stringify({...r,hits:r.hits.slice(0,6),count:r.hits.length}));