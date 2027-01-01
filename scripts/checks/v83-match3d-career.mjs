import assert from 'node:assert/strict';
import { createSeason, currentWeek, recordResult } from '../../src/game/competition/season.js';
import { answer, waiting } from '../../src/game/competition/calendar.js';
import { prepareCareerMatch3D, buildCareerResult3D } from '../../src/game/competition/career-bridge.js';
import { resolveMatchKits, CLUB_KITS } from '../../src/game/match3d/kits.js';
import {
  match, tick, resumeSecondHalf, queueSubstitution, cancelSubstitution,
  setFormation, setOrder, setLane, fastFinish,
} from '../../src/game/match3d/sim/rules.mjs';
import { formations } from '../../src/game/match3d/sim/support.mjs';
import { createLiveStream } from '../../src/game/match3d/live-tape.js';
import { PLAYER_DATA } from '../../src/game/data/player-data.js';
import { matchDiagnosis } from '../../src/game/competition/reports.js';

function hexDist(a, b) {
  const toRgb = h => { const n = parseInt(h.replace('#', ''), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const [r1, g1, b1] = toRgb(a), [r2, g2, b2] = toRgb(b), rm = (r1 + r2) * 0.5;
  return Math.sqrt((2 + rm / 256) * (r1 - r2) ** 2 + 4 * (g1 - g2) ** 2 + (2 + (255 - rm) / 256) * (b1 - b2) ** 2);
}

// 1. Verify all 30 club kits and clash resolver across all 870 ordered pairs
assert.equal(CLUB_KITS.length, 30, 'expected 30 clubs');
assert.equal(new Set(CLUB_KITS.map(k => k.code)).size, 30, 'club 3-letter codes must be unique');
let minDist = Infinity;
for (let h = 0; h < 30; h++) {
  for (let a = 0; a < 30; a++) {
    if (h === a) continue;
    const [hk, ak] = resolveMatchKits(h, a);
    const d = hexDist(hk.shirt, ak.shirt);
    if (d < minDist) minDist = d;
    assert(d >= 180, `Kit clash between ${h} and ${a}: ${hk.shirt} vs ${ak.shirt} (dist=${d.toFixed(1)})`);
  }
}
console.log('TEST1_KITS_30_OK', { pairs: 870, minKitDist: +minDist.toFixed(1) });

// 2. Verify 10 formations match 1:1 with PLAYER_DATA.formations
assert.equal(formations.length, PLAYER_DATA.formations.length, 'formation count mismatch');
for (let i = 0; i < formations.length; i++) {
  assert.equal(formations[i].join('-'), PLAYER_DATA.formations[i].name, `formation ${i} mismatch`);
}
console.log('TEST2_FORMATIONS_10_OK');

// 3. Prepare real career season (complete draft + opening inbox naturally)
const s = createSeason(0, Math.random, null, { mode: 'tiered', seed: 424242 });
let m, guard = 0;
while ((m = waiting(s)) && guard++ < 60) {
  if (!answer(s, m.id, m.choices[0][0])) break;
}
if (s.draft?.active) s.draft.active = false;
const wk = currentWeek(s);
const fx = wk.games.find(g => g.home === s.club || g.away === s.club);
assert(fx, 'missing player fixture');
const cfg = prepareCareerMatch3D(s, wk, fx);
const hs = cfg.humanSide;

// 4. Verify live stream, dead-ball queued substitution, cancel, formation/order/lane, mandatory halftime pause & resume
const w = match(cfg.seed, {
  rosters: cfg.rosters, benches: cfg.benches, shapes: cfg.shapes,
  orders: cfg.orders, lanes: cfg.lanes, aiSides: cfg.aiSides,
  halfSecs: 120, pauseAtHalftime: true,
});
const stream = createLiveStream(w);

// Cancel test
const b0 = w.benches[hs][1];
const b1 = w.benches[hs][2];
assert(queueSubstitution(w, hs, 8, b0.uid).ok, 'queue sub 1 failed');
assert(cancelSubstitution(w, hs, 8), 'cancel sub failed');
assert.equal(w.subQueue[hs].length, 0, 'queue should be empty after cancel');

// Re-queue and verify it waits until dead ball or halftime
assert(queueSubstitution(w, hs, 8, b0.uid).ok, 're-queue sub failed');
const oldUid = w.teams[hs][8].uid;
assert.equal(w.subsUsed[hs], 0, 'sub must NOT execute immediately before dead ball');
const nextForm = (w.shapes[hs] + 1) % 10;
const nextOrder = w.orders[hs] === 'attack' ? 'defend' : 'attack';
const nextLane = w.lanes[hs] === 'left' ? 'right' : 'left';
assert(setFormation(w, hs, nextForm), 'setFormation failed');
assert(setOrder(w, hs, nextOrder), 'setOrder failed');
assert(setLane(w, hs, nextLane), 'setLane failed');

// Step through first half until mandatory halftime pause
let sawInterval = false;
for (let k = 0; k < 12000; k++) {
  if (!stream.stepOne()) {
    if (w.phase === 'interval') { sawInterval = true; break; }
    break;
  }
}
assert(sawInterval, 'expected mandatory pause at halftime');
const tBeforeHold = w.t;
tick(w);
assert.equal(w.t, tBeforeHold, 'halftime must remain paused until resumeSecondHalf');

// Queue second sub at halftime
assert(queueSubstitution(w, hs, 9, b1.uid).ok, 'halftime sub queue failed');
assert(resumeSecondHalf(w), 'resumeSecondHalf failed');
stream.recordFrame();
assert.equal(w.half, 2, 'should be in 2nd half');
assert.equal(w.subsUsed[hs], 2, 'both queued subs should have executed by 2nd half kickoff');
assert.notEqual(w.teams[hs][8].uid, oldUid, 'slot 8 player should be replaced');
assert(w.subbedOut[hs][oldUid], 'outgoing player energy must be recorded');

// Verify backward replay sampling preserves outgoing player before sub and incoming after sub
const earlySample = stream.sample(0.2);
const lateSample = stream.sample(stream.duration);
const slotId = hs * 100 + 9;
assert.equal(earlySample.p[slotId].uid, oldUid, 'early replay frame must still show original starter');
assert.equal(lateSample.p[slotId].uid, b0.uid, 'post-sub frame must show substitute');

// Finish match and write back into V8.2 career save
fastFinish(w);
stream.recordFrame();
const res = buildCareerResult3D(w, cfg);
assert(recordResult(s, fx.id, res), 'recordResult must accept 3D match output');
const playedCount = Object.keys(res.appearances[cfg.clubIds[hs]]).length;
assert(playedCount >= 13, `expected >=13 appearances (11 starters + 2 subs), got ${playedCount}`);
const diag = matchDiagnosis(s, fx, s.club);
assert(diag.lines.length >= 1, 'matchDiagnosis must produce post-match analysis for 3D match');
console.log('TEST3_LIVE_SUB_HALFTIME_WRITEBACK_OK', {
  score: [res.home, res.away], subsUsed: w.subsUsed, playedCount, diagPills: diag.pills,
});

// 5. Verify Cup tiebreak penalty shootout writeback
const cupCfg = { ...cfg, weekKind: 'cup' };
w.score = [1, 1];
const cupRes = buildCareerResult3D(w, cupCfg);
assert(Array.isArray(cupRes.penalties) && cupRes.penalties.length === 2, 'cup draw must produce penalties');
assert(cupCfg.clubIds.includes(cupRes.penaltyWinner), 'cup draw must pick valid winner');
console.log('TEST4_CUP_SHOOTOUT_OK', { penalties: cupRes.penalties, winner: cupRes.penaltyWinner });

// 6. 120-match statistical calibration & Strong vs Weak realism check
const N = 120;
let totGoals = 0, totShots = 0, totSaves = 0, zeroZero = 0, big7 = 0, sumE = 0, cntE = 0;
for (let i = 0; i < N; i++) {
  const wm = match(5000 + i * 41, {
    rosters: cfg.rosters, benches: cfg.benches, shapes: [i % 10, (i * 3 + 1) % 10],
    orders: cfg.orders, lanes: cfg.lanes, aiSides: [true, true],
    halfSecs: 120, pauseAtHalftime: false,
  });
  fastFinish(wm);
  const g = wm.score[0] + wm.score[1];
  totGoals += g;
  totShots += wm.teamStats[0].shots + wm.teamStats[1].shots;
  totSaves += wm.teamStats[0].saves + wm.teamStats[1].saves;
  if (g === 0) zeroZero++;
  if (g >= 7) big7++;
  for (const p of wm.players) {
    assert(Number.isFinite(p.x) && Number.isFinite(p.z), 'NaN position');
    if (p.i > 0) { sumE += p.energy * 100; cntE++; }
  }
}
const avgGoals = totGoals / N, avgShots = totShots / N, avgSaves = totSaves / N, avgEndE = sumE / cntE;
console.log('TEST5_CALIBRATION_120_OK', {
  avgGoals: +avgGoals.toFixed(2),
  avgShots: +avgShots.toFixed(2),
  avgSaves: +avgSaves.toFixed(2),
  zeroZeroPct: +(zeroZero * 100 / N).toFixed(1) + '%',
  sevenPlusPct: +(big7 * 100 / N).toFixed(1) + '%',
  avgEndEnergy: +avgEndE.toFixed(1),
});
assert(avgGoals >= 1.6 && avgGoals <= 3.8, `avgGoals out of realistic range: ${avgGoals.toFixed(2)}`);
assert(avgEndE >= 45 && avgEndE <= 80, `avgEndEnergy out of realistic range: ${avgEndE.toFixed(1)}`);

// 7. Strong (Tier 0 club 0) vs Weak (Tier 2 club 29) sanity check (40 matches)
const strongRoster = prepareCareerMatch3D(s, wk, { id: 'svw', home: 0, away: 29 });
let strongW = 0, weakW = 0, drawSW = 0, sGF = 0, wGF = 0;
for (let i = 0; i < 40; i++) {
  const wm = match(9000 + i * 23, {
    rosters: strongRoster.rosters, benches: strongRoster.benches,
    shapes: [0, 1], orders: ['balanced', 'balanced'], lanes: ['balanced', 'balanced'],
    aiSides: [true, true], halfSecs: 120, pauseAtHalftime: false,
  });
  fastFinish(wm);
  sGF += wm.score[0]; wGF += wm.score[1];
  if (wm.score[0] > wm.score[1]) strongW++;
  else if (wm.score[1] > wm.score[0]) weakW++;
  else drawSW++;
}
console.log('TEST6_STRONG_VS_WEAK_OK', { strongW, drawSW, weakW, sGF, wGF });
assert(sGF > wGF, `Strong Tier 0 club should outscore Weak Tier 2 club (${sGF} vs ${wGF})`);
console.log('ALL_V83_MATCH3D_TESTS_PASSED');
