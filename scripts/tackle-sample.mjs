import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
const { createGame } = await import(
  pathToFileURL(path.resolve(process.argv[3], 'src/game/runtime.js'))
);
const totals={contacts:0,slides:0,rearSlides:0,rearStanding:0,slideWins:0,standingWins:0,slideFouls:0,standingFouls:0};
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
const digests = [];
const point = (p) => p && [p.x, p.y];
let i = 0;
for (; i < 2000 && game.state.phase !== 'end'; i++) {
  if (game.state.phase === 'halftime') {
    game.resumeSecondHalf();
    continue;
  }
  if (game.state.phase === 'tactics') game.advanceRound();
  if (!game.state.event) game.chooseAutoAction(game.state.nextSide);
  const e = game.state.event;
  if (!e) continue;
  const actor = e.actor && [e.actor.side, e.actor.num],
    touch = e.result?.receiver,
    choice = e.decision?.selected;
  const event = [
    game.state.round,
    game.state.actionsInRound,
    e.type,
    actor,
    point(e.start),
    point(e.target),
    choice?.candidateId,
    choice?.tacticalIntent,
    e.result?.outcome,
    touch && [touch.side, touch.num],
    e.releaseTime,
    e.duration,
  ];
  const style=e.trace?.tackleStyle;
  if(style&&e.result?.contactOccurred){
    const isSlide=!!style.slide;
    totals.contacts++;if(isSlide)totals.slides++;
    if(style.sector==='rear'||style.sector==='rear-side')totals[isSlide?'rearSlides':'rearStanding']++;
    const challenger=e.contact?.challenger;
    if(e.trace?.diceTackle?.winner===style.player)totals[isSlide?'slideWins':'standingWins']++;
    if(e.rules?.verdict?.kind==='foul'&&e.rules.verdict.offender===challenger)totals[isSlide?'slideFouls':'standingFouls']++;
  }
  const contacts = [];
  const moments = [e.releaseTime, e.impactTime]
    .filter((t) => Number.isFinite(t) && t >= 0 && t <= e.duration)
    .sort((a, b) => a - b);
  for (const t of moments) {
    e.elapsed = t;
    game.updateEventMotion(e);
    contacts.push([
      t,
      point(game.state.ball),
      game.state.ballZ,
      game.teams.flat().map((p) => point(game.samplePlayerMotion(e, p, t)?.point)),
    ]);
  }
  event.push(contacts);
  e.elapsed = e.duration;
  game.updateEventMotion(e);
  game.finishEvent();
  const final = [
    game.state.score,
    game.state.carrier && [game.state.carrier.side, game.state.carrier.num],
    point(game.state.ball),
    game.teams.map((t) => t.map((p) => [p.num, p.x, p.y, p.tx, p.ty])),
  ];
  digests.push(
    createHash('sha256')
      .update(JSON.stringify([event, final]))
      .digest('hex'),
  );
}
assert.equal(game.state.phase, 'end');
assert.equal(totals.rearStanding,0); console.log('ACTION_TOTALS',JSON.stringify({seed,events:digests.length,...totals}));
if (process.env.LEGACY_RECORD && seed === 451) {
  const r = game.buildMatchRecord();
  fs.writeFileSync(
    process.env.LEGACY_RECORD,
    JSON.stringify({
      ...r,
      events: r.events.slice(0, 3),
      preparationRounds: [],
      projectRecordId: 'legacy-v563-0000451',
    }),
  );
}
fs.writeFileSync(
  process.argv[4],
  JSON.stringify({ seed, roster: id, digests, score: game.state.score }),
);
