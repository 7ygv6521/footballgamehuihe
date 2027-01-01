import assert from 'node:assert/strict';
import { match, tick, resumeSecondHalf } from '../../src/game/match3d/sim/rules.mjs';
import { roll, topSpeed, dribbleTopSpeed, len, depth, DT, R } from '../../src/game/match3d/sim/world.mjs';
import {
  TUNING_GROUPS,
  TUNING_SPECS,
  TUNING_DEFAULTS,
  normalizeTuning,
  countModifiedTuning,
  formatTuningSummary,
} from '../../src/game/match3d/sim/tuning.mjs';

function runSim(seed, tuning = undefined, halfSecs = 120) {
  const w = match(seed, { halfSecs, pauseAtHalftime: false, ...(tuning ? { tuning } : {}) });
  let spdSum = 0, spdN = 0, ownSpdSum = 0, ownSpdN = 0;
  let holds = [], ownLaunchV = [], frontLaunchV = [], heavyTraps = 0, traps = 0, tackles = 0, gkShorts = 0, gkClears = 0;
  while (w.phase !== 'end') {
    if (w.phase === 'interval') resumeSecondHalf(w);
    tick(w);
    if (w.phase === 'open' && w.n % 5 === 0) {
      const attSide = w.own ? w.own.s : (w.flight ? w.flight.s : -1);
      const attDepth = attSide >= 0 ? depth(w, attSide, w.ball.x) : 52.5;
      for (const p of w.players) {
        if (!p.i || p.out) continue;
        const v = len(p.vx, p.vz);
        spdSum += v; spdN++;
        if (attSide === p.s && attDepth < 35 && p !== w.own) { ownSpdSum += v; ownSpdN++; }
      }
    }
  }
  for (const e of w.log) {
    if (e.type === 'pass' && !e.restart) {
      if (typeof e.hold === 'number') holds.push(e.hold);
      const side = Math.floor(e.id / 100);
      const d = side === 0 ? e.x : 105 - e.x;
      if (!e.loft && typeof e.speed === 'number') {
        if (d < 38) ownLaunchV.push(e.speed);
        else frontLaunchV.push(e.speed);
      }
      if (e.id === 1 || e.id === 101) gkShorts++;
    }
    if (e.type === 'clear' && (e.id === 1 || e.id === 101)) gkClears++;
    if (e.type === 'trap') { traps++; if (e.heavy) heavyTraps++; }
    if (e.type === 'tackle' || e.type === 'slide') tackles++;
  }
  holds.sort((a, b) => a - b);
  const avg = arr => arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0;
  const totalPasses = w.teamStats[0].passes + w.teamStats[1].passes;
  const totalPassOk = w.teamStats[0].passesOk + w.teamStats[1].passesOk;
  return {
    w,
    score: [...w.score],
    logLen: w.log.length,
    ballPos: [w.ball.x, w.ball.z],
    avgSpd: +(spdSum / Math.max(1, spdN)).toFixed(3),
    ownBuildSpd: +(ownSpdSum / Math.max(1, ownSpdN)).toFixed(3),
    holdP50: holds.length ? +holds[Math.floor(holds.length * 0.5)].toFixed(3) : 0,
    ownLaunchV: +avg(ownLaunchV).toFixed(2),
    frontLaunchV: +avg(frontLaunchV).toFixed(2),
    passAccPct: +(100 * totalPassOk / Math.max(1, totalPasses)).toFixed(1),
    heavyTraps,
    traps,
    tackles,
    gkShorts,
    gkClears,
  };
}

// 1. Metadata & normalization checks
assert.equal(TUNING_GROUPS.length, 3, 'Must expose 3 collapsible groups');
assert.equal(TUNING_SPECS.length, 12, 'Must expose exactly 12 live parameters');
assert.equal(countModifiedTuning(TUNING_DEFAULTS), 0, 'Defaults must report 0 modified');
const clamped = normalizeTuning({ speedMult: 9.9, turfDrag: -5, scanDelayMult: 'bad' });
assert.equal(clamped.speedMult, 1.30);
assert.equal(clamped.turfDrag, 1.80);
assert.equal(clamped.scanDelayMult, 1.00);
assert.equal(countModifiedTuning(clamped), 2);
assert.ok(formatTuningSummary(clamped).includes('已调 2 项'));

// 2. Bit-for-bit parity check at default tuning
const baseRun = runSim(97001);
const defRun = runSim(97001, TUNING_DEFAULTS);
assert.deepEqual(defRun.score, baseRun.score, 'Default tuning must match untuned score bit-for-bit');
assert.equal(defRun.logLen, baseRun.logLen, 'Default tuning must match untuned log length bit-for-bit');
assert.deepEqual(defRun.ballPos, baseRun.ballPos, 'Default tuning must match untuned final ball pos bit-for-bit');
console.log('TEST1_BIT_EXACT_DEFAULT_PARITY_OK', { score: baseRun.score, logLen: baseRun.logLen });

// 3. Direct physics probes (speedMult, dribbleRatio, turfDrag, live mid-match mutation)
const wp = match(97002, { halfSecs: 90, pauseAtHalftime: false });
const p = wp.teams[0][9];
const baseTop = topSpeed(p);
const baseDrib = dribbleTopSpeed(p);
wp.tuning.speedMult = 1.24;
assert.ok(topSpeed(p) > baseTop * 1.23, 'Mutating w.tuning.speedMult must immediately raise topSpeed(p)');
wp.tuning.speedMult = 1.0;
wp.tuning.dribbleRatio = 0.92;
assert.ok(dribbleTopSpeed(p) > baseDrib * 1.05, 'Mutating w.tuning.dribbleRatio must immediately raise dribbleTopSpeed(p)');
const rollDist = (turfDrag) => {
  const b = { x: 20, z: 34, y: R, vx: 12, vz: 0, vy: 0, spinY: 0, spinTop: 0, _t: { turfDrag } };
  for (let i = 0; i < 400; i++) roll(b, DT);
  return +(b.x - 20).toFixed(2);
};
const dLow = rollDist(1.96), dDef = rollDist(3.08), dHigh = rollDist(4.20);
assert.ok(dLow > dDef + 4.0 && dDef > dHigh + 2.5, `turfDrag must monotonically shorten roll (${dLow} > ${dDef} > ${dHigh})`);
console.log('TEST2_DIRECT_LIVE_MUTATION_PROBES_OK', { baseTop: +baseTop.toFixed(2), dLow, dDef, dHigh });

// 4. Multi-match directional verification across all key tuning axes
const avgRuns = (tuning) => {
  const list = [97101, 97102, 97103, 97104].map(seed => runSim(seed, tuning, 105));
  const m = k => +(list.reduce((a, x) => a + x[k], 0) / list.length).toFixed(2);
  return {
    avgSpd: m('avgSpd'), ownBuildSpd: m('ownBuildSpd'), holdP50: m('holdP50'),
    ownLaunchV: m('ownLaunchV'), frontLaunchV: m('frontLaunchV'),
    passAccPct: m('passAccPct'), heavyTraps: m('heavyTraps'),
    tackles: m('tackles'), gkShorts: m('gkShorts'), gkClears: m('gkClears'),
  };
};

const ref = avgRuns(TUNING_DEFAULTS);
const snappy = avgRuns({
  buildUpPace: 0.72,
  agilityMult: 1.35,
  scanDelayMult: 0.35,
  ownPassSpeed: 10.85,
  frontPassSpeed: 11.65,
  passErrMult: 0.35,
  hardBallSpd: 20.0,
  tackleAggro: 0.50,
  gkShortPref: 1.80,
});

console.log('TEST3_DIRECTIONAL_EFFECTS_OK', { ref, snappy });
assert.ok(snappy.ownBuildSpd > ref.ownBuildSpd + 0.35, `buildUpPace must lift own-third speed (${snappy.ownBuildSpd} vs ${ref.ownBuildSpd})`);
assert.ok(snappy.holdP50 < ref.holdP50 - 0.25, `scanDelayMult must cut median hold time (${snappy.holdP50}s vs ${ref.holdP50}s)`);
assert.ok(snappy.ownLaunchV > ref.ownLaunchV + 1.5, `ownPassSpeed must raise own-third pass launch speed (${snappy.ownLaunchV} vs ${ref.ownLaunchV})`);
assert.ok(snappy.frontLaunchV > ref.frontLaunchV + 1.2, `frontPassSpeed must raise front pass launch speed (${snappy.frontLaunchV} vs ${ref.frontLaunchV})`);
assert.ok(snappy.passAccPct > ref.passAccPct + 2.0, `passErrMult must lift pass accuracy (${snappy.passAccPct}% vs ${ref.passAccPct}%)`);
assert.ok(snappy.heavyTraps < ref.heavyTraps, `hardBallSpd must reduce heavy traps (${snappy.heavyTraps} vs ${ref.heavyTraps})`);
assert.ok(snappy.tackles < ref.tackles * 0.75, `tackleAggro must cut tackle frequency (${snappy.tackles} vs ${ref.tackles})`);
assert.ok(snappy.gkClears <= ref.gkClears, `gkShortPref must keep GK clearances <= baseline (${snappy.gkClears} vs ${ref.gkClears})`);

console.log('ALL_LIVE_TUNER_CHECKS_PASSED');
