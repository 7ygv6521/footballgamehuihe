import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
const { createGame } = await import(
  pathToFileURL(path.resolve(process.argv[3], 'src/game/runtime.js'))
);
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
  headless: true, eventLab: true,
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


const stats={},examples=[];
function log(label,e,prep,owner,modeBefore,history){
 const r=e.result||{},id=p=>p&&p.side+'-'+p.num,hold=label==='keeper_hold',choice=r.restartChoice?.kind||r.outletIntent||e.type,actual=id(game.state.carrier);
 const key=[label,choice,prep,r.secureOutlet?'secure':'ordinary'].join('|');
 const x=stats[key]??={n:0,cut:0,other:0,intended:0,mate:0,loose:0};
 x.n++;const cut=game.state.carrier&&game.state.carrier.side!==e.side;
 if(cut)x.cut++;else if(game.state.carrier&&actual===id(r.receiver))x.intended++;else if(game.state.carrier)x.mate++;else x.loose++;
 if(r.outcome==='intercept')x.other++;
 if((cut||hold&&prep===0)&&examples.length<28)examples.push({label,choice,prep,secured:!!r.secureOutlet,outcome:r.outcome,from:e.start,to:e.target,receiver:id(r.receiver),actual,modeBefore,round:game.state.round,history,kind:e.decision?.type,flight:e.trace.passReception?.phase});
}
function finish(e){e.elapsed=e.duration;game.updateEventMotion(e);game.finishEvent();}
if(process.env.SCENARIO){
 const {makeScenario}=await import('../src/event-lab/scenarios.js');
 for(const kind of ['goal_kick','corner','direct_free','throw_in','kickoff','keeper_hold']){
 for(let i=0;i<40;i++){
 const seed=Math.imul(i+1,2654435761)>>>0;
 const sc=makeScenario(kind==='keeper_hold'?'goal_kick':kind,seed,game.teams);
 if(kind==='keeper_hold'){sc.kind=kind;}
 game.loadEventScenario(sc);let prep=0;
 for(let k=0;k<6;k++){game.chooseAutoAction(game.state.nextSide);const e=game.state.event;if(!e)throw Error('no event '+kind);
 if(e.v434Preparation){prep++;finish(e);continue;}
 const label=kind==='direct_free'?((sc.side===0?sc.point.x:116.052631578947-sc.point.x)<58.026?'deep_free':'attack_free'):kind;
 finish(e);log(label,e,prep,null,null,seed);break;}
 }}
}else{
 game.applyFormation(0);game.startMatch();randomState=seed;
 let prep=0;
 for(let k=0;k<2000&&game.state.phase!=='end';k++){
 if(game.state.phase==='halftime'){game.resumeSecondHalf();continue;}
 if(game.state.phase==='tactics')game.advanceRound();
 const mode=game.state.keeperBallMode,owner=game.state.carrier;
 if(!game.state.event)game.chooseAutoAction(game.state.nextSide);
 const e=game.state.event;if(!e)continue;
 if(e.v434Preparation){prep++;finish(e);continue;}
 const r=e.result,rs=r.restart;
 let kind=rs?.kind;
 if(kind==='direct_free')kind=(e.side===0?rs.point.x:116.052631578947-rs.point.x)<58.026?'deep_free':'attack_free';
 if(!kind&&owner?.num===1&&e.actor===owner&&e.type==='pass')kind=mode==='hands'?'keeper_hold':'keeper_feet';
 finish(e);
 if(kind)log(kind,e,prep,owner,mode,k);
 prep=0;
 }
 assert.equal(game.state.phase,'end');
}
console.log('DATA '+JSON.stringify({stats,examples}));
