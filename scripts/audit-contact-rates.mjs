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

game.applyFormation(0);
game.startMatch();
game.state.focusLane[0] = mode;
game.state.focusLane[1] = 'balanced';
const orders = [...game.state.coachOrders];
// The audit fixes the opponent's tactics for every treatment using its existing change budget.
game.state.aiTacticalPlan ??= { lastRound: 1, lastScore: [...game.state.score], history: [] };
game.state.aiTacticalPlan.changes = 999;
const roster = game.teams.map((t) =>
  t.map((p) => [
    p.num,
    p.role,
    p.hx,
    p.hy,
    p.running,
    p.passing,
    p.shooting,
    p.mental,
    p.preferences,
  ]),
);
const id = createHash('sha256').update(JSON.stringify(roster)).digest('hex').slice(0, 16);
randomState = seed;

const {tackleApproach}=await import(pathToFileURL(path.resolve(process.argv[3],'src/game/phase-mechanics.js')));
const rows={},players={};
const zero=()=>({tries:0,wins:0,fouls:0,wonFouls:0});
const count=(dict,key,win,foul)=>{const row=dict[key]??=zero();row.tries++;row.wins+=Number(win);row.fouls+=Number(foul);row.wonFouls+=Number(win&&foul);};
const checks={};let fouls=0,events=0,otherFouls=0,covered=0;
for(let i=0;i<2000&&game.state.phase!=='end';i++){
 if(game.state.phase==='halftime'){game.resumeSecondHalf();continue;}
 if(game.state.phase==='tactics')game.advanceRound();
 if(!game.state.event)game.chooseAutoAction(game.state.nextSide);
 const e=game.state.event;if(!e)continue;
 const moments=[e.releaseTime,e.impactTime].filter(t=>Number.isFinite(t)&&t>=0&&t<=e.duration).sort((a,b)=>a-b);
 for(const t of moments){e.elapsed=t;game.updateEventMotion(e);}
 e.elapsed=e.duration;game.updateEventMotion(e);game.finishEvent();events++;
 const foul=e.rules?.verdict?.kind==='foul',offender=foul&&e.rules.verdict.offender;
 if(foul)fouls++;
 const duel=e.trace?.diceTackle,style=e.trace?.tackleStyle,c=e.contact;
 if(!duel||!style||!c||!e.result.contactOccurred){if(foul)otherFouls++;continue;}
 for(const p of [c.challenger,c.helper].filter(Boolean)){
  const isMain=p===c.challenger,slide=isMain?style.slide:c.helperSlide;
  // The preexisting baseline doesn't store the helper's sector. Recover its
  // contact geometry only for display; never run decision code or draw dice.
  let sector=isMain?style.sector:c.helperSector;
  if(!isMain&&slide&&!sector){
   const pos=e.initialPositions.get(c.carrier),target=e.type==='carry'?(e.result.requestedTarget||e.target):pos;
   const face=Math.hypot(target.x-pos.x,target.y-pos.y)>.1?{x:target.x-pos.x,y:target.y-pos.y}:c.carrier.lastLogicalFacing||{x:c.carrier.side===0?1:-1,y:0};
   sector=tackleApproach(c.helperAnchor,c.a,face);
  }
  const type=!slide?'standing':sector==='rear'?'rear':sector==='rear-side'?'rearSide':'front';
  const won=duel.winner===(p.side===0?'我方':'对手')+p.num+'号'+p.role,committed=offender===p;
  const name=(p.side===0?'我方':'对手')+p.num+'号'+p.role;
  const entries=e.rules?.foulChecks||[],ch=entries.find(v=>v.player===name);
  const key=[type,ch?'checked':'skipped',ch?.risk??'-',!ch?(e.rules?.verdict?.kind||'none'):'',e.type,isMain?'main':'helper'].join('/');
  const tally=checks[key]??=[0,0,0];tally[0]++;tally[1]+=Number(!!ch?.foul);tally[2]+=Number(committed);
  count(rows,type,won,committed);count(players,[p.side,p.num,p.displayName||'',p.role].join('|'),won,committed);
  if(committed)covered++;
 }
}
console.log('CHECKS '+JSON.stringify(checks));assert.equal(game.state.phase,'end');assert.equal(covered+otherFouls,fouls);
const disciplinary=game.state.rules;
assert.equal(fouls,disciplinary.decisions.filter(x=>x.kind==='foul').length);
const yellow=disciplinary.cards.reduce((a,b)=>a+b.yellow,0),red=disciplinary.cards.reduce((a,b)=>a+b.red,0);
const straight=disciplinary.sentOff.filter(p=>p.reason==='直接红牌').length;
const second=disciplinary.sentOff.filter(p=>p.reason==='两黄变红').length;
assert.equal(straight+second,red);
fs.writeFileSync(process.argv[4],JSON.stringify({seed,roster:id,events,score:game.state.score,fouls,yellow,red,straight,second,otherFouls,rows,players}));
