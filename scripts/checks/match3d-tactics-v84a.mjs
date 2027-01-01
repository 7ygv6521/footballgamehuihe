import assert from 'node:assert/strict';
import { createSeason, currentWeek } from '../../src/game/competition/season.js';
import { answer, waiting } from '../../src/game/competition/calendar.js';
import { prepareCareerMatch3D } from '../../src/game/competition/career-bridge.js';
import {
  match, tick, fastFinish, resumeSecondHalf, applyShout, canShout, currentShoutWindow,
  setOrder, setLane,
} from '../../src/game/match3d/sim/rules.mjs';

const s = createSeason(0, Math.random, null, { mode: 'tiered', seed: 84001 });
let m, guard = 0;
while ((m = waiting(s)) && guard++ < 60) {
  if (!answer(s, m.id, m.choices[0][0])) break;
}
if (s.draft?.active) s.draft.active = false;
const wk = currentWeek(s);
const fx = wk.games.find(g => g.home === s.club || g.away === s.club);
const baseCfg = prepareCareerMatch3D(s, wk, { id: 'even', home: 0, away: 1 });

function cloneRosters(rosters, mutator) {
  return rosters.map((team, side) => team.map((p, idx) => {
    const c = { ...p, attributes: p.attributes.slice(), preferences: { ...p.preferences } };
    if (mutator) mutator(c, side, idx);
    return c;
  }));
}

// 1. Controlled 5-Order Tactical Contrast (24 matches per order = 120 matches)
const ORDERS = ['attack', 'possession', 'wing', 'counter', 'defend'];
const orderReport = {};
for (const ord of ORDERS) {
  const N = 24;
  let possSum = 0, shots = 0, oppShots = 0, gf = 0, ga = 0, passes = 0, shortP = 0, crosses = 0, wideP = 0, highReg = 0, counterP = 0, tackles = 0, endE = 0, cntE = 0;
  for (let i = 0; i < N; i++) {
    const w = match(10000 + i * 37, {
      rosters: cloneRosters(baseCfg.rosters),
      benches: cloneRosters(baseCfg.benches),
      shapes: [0, 1],
      orders: [ord, 'balanced'],
      lanes: ['balanced', 'balanced'],
      aiSides: [false, false],
      halfSecs: 120,
      pauseAtHalftime: false,
    });
    fastFinish(w);
    const s0 = w.teamStats[0], s1 = w.teamStats[1];
    possSum += s0.possession / Math.max(1, s0.possession + s1.possession);
    shots += s0.shots; oppShots += s1.shots;
    gf += w.score[0]; ga += w.score[1];
    passes += s0.passes; shortP += s0.shortPasses; crosses += s0.crosses;
    wideP += s0.lanePasses.left + s0.lanePasses.right;
    highReg += s0.highRegains; counterP += s0.counterPasses; tackles += s0.tacklesWon;
    for (const p of w.teams[0]) if (p.i > 0) { endE += p.energy * 100; cntE++; }
  }
  orderReport[ord] = {
    possPct: +(possSum * 100 / N).toFixed(1),
    shots: +(shots / N).toFixed(2),
    oppShots: +(oppShots / N).toFixed(2),
    gf: +(gf / N).toFixed(2),
    ga: +(ga / N).toFixed(2),
    shortPct: +(shortP * 100 / Math.max(1, passes)).toFixed(1),
    widePct: +(wideP * 100 / Math.max(1, passes)).toFixed(1),
    crosses: +(crosses / N).toFixed(2),
    highReg: +(highReg / N).toFixed(2),
    counterP: +(counterP / N).toFixed(2),
    tackles: +(tackles / N).toFixed(2),
    endEnergy: +(endE / cntE).toFixed(1),
  };
}
console.log('TEST1_FIVE_ORDERS_120_MATCHES', orderReport);

assert(orderReport.possession.possPct > orderReport.counter.possPct + 2.5, 'possession must hold significantly more ball than counter');
assert(orderReport.possession.possPct > orderReport.defend.possPct + 2.5, 'possession must hold significantly more ball than defend');
assert(orderReport.possession.shortPct > orderReport.counter.shortPct + 4, 'possession must play higher short-pass share than counter');
assert(orderReport.wing.widePct > orderReport.possession.widePct + 4, 'wing must play noticeably wider than possession');
assert(orderReport.wing.crosses >= orderReport.possession.crosses * 1.15, 'wing must produce more crosses than possession');
assert(orderReport.attack.highReg > orderReport.defend.highReg * 1.25, 'high press attack must win significantly more high regains than defend');
assert(orderReport.attack.endEnergy < orderReport.defend.endEnergy - 2.0, 'high press attack must burn more stamina than low block defend');
assert(orderReport.defend.oppShots < orderReport.attack.oppShots, 'low block defend must concede fewer opponent shots than high press attack');
assert(orderReport.counter.counterP > orderReport.possession.counterP * 1.5, 'counter must fire markedly more counterattack passes');

// 2. Controlled Focus Lane Contrast (left vs center vs right, 16 matches each)
const laneReport = {};
for (const lane of ['left', 'center', 'right']) {
  const N = 16;
  let L = 0, C = 0, R = 0;
  for (let i = 0; i < N; i++) {
    const w = match(20000 + i * 29, {
      rosters: cloneRosters(baseCfg.rosters),
      benches: cloneRosters(baseCfg.benches),
      shapes: [0, 0],
      orders: ['balanced', 'balanced'],
      lanes: [lane, 'balanced'],
      aiSides: [false, false],
      halfSecs: 120,
      pauseAtHalftime: false,
    });
    fastFinish(w);
    const lp = w.teamStats[0].lanePasses;
    L += lp.left; C += lp.center; R += lp.right;
  }
  const tot = Math.max(1, L + C + R);
  laneReport[lane] = {
    leftPct: +(L * 100 / tot).toFixed(1),
    centerPct: +(C * 100 / tot).toFixed(1),
    rightPct: +(R * 100 / tot).toFixed(1),
  };
}
console.log('TEST2_FOCUS_LANES_48_MATCHES', laneReport);
assert(laneReport.left.leftPct > laneReport.right.leftPct + 14, 'left focus must sharply raise left-wing pass share');
assert(laneReport.right.rightPct > laneReport.left.rightPct + 14, 'right focus must sharply raise right-wing pass share');
assert(laneReport.center.centerPct > laneReport.left.centerPct + 8, 'center focus must sharply raise central pass share');
assert(laneReport.center.centerPct > laneReport.right.centerPct + 8, 'center focus must exceed right focus in center');

// 3. formTier (+2 vs -2) & xObey (+2 vs -2) Controlled Checks
const formStats = { hot: { shots: 0, onT: 0, pass: 0, ok: 0, gf: 0 }, cold: { shots: 0, onT: 0, pass: 0, ok: 0, gf: 0 } };
for (const [label, tier] of [['hot', 2], ['cold', -2]]) {
  for (let i = 0; i < 20; i++) {
    const w = match(30000 + i * 19, {
      rosters: cloneRosters(baseCfg.rosters, (p, side) => { if (side === 0) p.formTier = tier; }),
      benches: cloneRosters(baseCfg.benches),
      shapes: [0, 0], orders: ['balanced', 'balanced'], lanes: ['balanced', 'balanced'],
      aiSides: [false, false], halfSecs: 120, pauseAtHalftime: false,
    });
    fastFinish(w);
    const s0 = w.teamStats[0];
    formStats[label].shots += s0.shots; formStats[label].onT += s0.onTarget;
    formStats[label].pass += s0.passes; formStats[label].ok += s0.passesOk;
    formStats[label].gf += w.score[0];
  }
}
const hotPassPct = formStats.hot.ok * 100 / Math.max(1, formStats.hot.pass);
const coldPassPct = formStats.cold.ok * 100 / Math.max(1, formStats.cold.pass);
const hotAcc = formStats.hot.onT * 100 / Math.max(1, formStats.hot.shots);
const coldAcc = formStats.cold.onT * 100 / Math.max(1, formStats.cold.shots);
console.log('TEST3_FORM_TIER_OK', {
  hotGF: formStats.hot.gf, coldGF: formStats.cold.gf,
  hotPassPct: +hotPassPct.toFixed(1), coldPassPct: +coldPassPct.toFixed(1),
  hotAcc: +hotAcc.toFixed(1), coldAcc: +coldAcc.toFixed(1),
});
assert(formStats.hot.gf > formStats.cold.gf, 'hot form (+2) squad must outscore cold (-2) squad');
assert(hotPassPct > coldPassPct, 'hot form (+2) squad must complete higher pass %');

// xObey (+2 vs -2) adherence to focusLane='right'
let highObeyRight = 0, highObeyTot = 0, lowObeyRight = 0, lowObeyTot = 0;
for (let i = 0; i < 16; i++) {
  const wh = match(35000 + i * 17, {
    rosters: cloneRosters(baseCfg.rosters, (p, side) => { if (side === 0) p.preferences.xObey = 2; }),
    benches: cloneRosters(baseCfg.benches),
    shapes: [0, 0], orders: ['balanced', 'balanced'], lanes: ['right', 'balanced'],
    aiSides: [false, false], halfSecs: 120, pauseAtHalftime: false,
  });
  fastFinish(wh);
  const lpH = wh.teamStats[0].lanePasses;
  highObeyRight += lpH.right; highObeyTot += lpH.left + lpH.center + lpH.right;

  const wl = match(35000 + i * 17, {
    rosters: cloneRosters(baseCfg.rosters, (p, side) => { if (side === 0) p.preferences.xObey = -2; }),
    benches: cloneRosters(baseCfg.benches),
    shapes: [0, 0], orders: ['balanced', 'balanced'], lanes: ['right', 'balanced'],
    aiSides: [false, false], halfSecs: 120, pauseAtHalftime: false,
  });
  fastFinish(wl);
  const lpL = wl.teamStats[0].lanePasses;
  lowObeyRight += lpL.right; lowObeyTot += lpL.left + lpL.center + lpL.right;
}
const highObeyPct = highObeyRight * 100 / Math.max(1, highObeyTot);
const lowObeyPct = lowObeyRight * 100 / Math.max(1, lowObeyTot);
console.log('TEST4_OBEDIENCE_OK', { highObeyRightPct: +highObeyPct.toFixed(1), lowObeyRightPct: +lowObeyPct.toFixed(1) });
assert(highObeyPct > lowObeyPct + 3.5, `high xObey (+2) must follow right-lane order more closely (${highObeyPct.toFixed(1)}% vs ${lowObeyPct.toFixed(1)}%)`);

// 4. Shout Realism: Good timing + High authority vs Bad timing / Low authority / Rebellious stars (200 trials each)
function runShoutTrials({ mode, auth, score, energy, xObey, relation, half = 2, minuteSim = 190 }) {
  let good = 0, mixed = 0, bad = 0, flat = 0, lifts = 0, drops = 0;
  for (let i = 0; i < 200; i++) {
    const w = match(40000 + i * 13, {
      rosters: cloneRosters(baseCfg.rosters, (p, side) => {
        if (side === 0) {
          p.energy = energy;
          p.preferences.xObey = xObey;
          p.relation = relation;
          p.formTier = 0;
        }
      }),
      benches: cloneRosters(baseCfg.benches),
      authority: [auth, 0.55],
      halfSecs: 120,
      pauseAtHalftime: true,
    });
    w.score = [...score];
    w.half = half;
    w.t = minuteSim;
    const targetUid = mode === 'player' ? w.teams[0][9].uid : null;
    const res = applyShout(w, 0, mode, targetUid);
    assert(res.ok, 'shout should succeed');
    if (res.tone === 'good') good++;
    else if (res.tone === 'mixed') mixed++;
    else if (res.tone === 'bad') bad++;
    else flat++;
    lifts += res.lifted.length;
    drops += res.dropped.length;
  }
  return { good, mixed, bad, flat, lifts, drops };
}

const shoutGoodCtx = runShoutTrials({ mode: 'attack', auth: 0.85, score: [0, 1], energy: 0.82, xObey: 1, relation: 72, half: 2, minuteSim: 165 });
const shoutBadCtx = runShoutTrials({ mode: 'attack', auth: 0.22, score: [3, 0], energy: 0.44, xObey: -2, relation: 34, half: 2, minuteSim: 210 });
const shoutCalmWrong = runShoutTrials({ mode: 'calm', auth: 0.28, score: [0, 2], energy: 0.72, xObey: -1, relation: 42, half: 2, minuteSim: 195 });
const shoutPlayerRebel = runShoutTrials({ mode: 'player', auth: 0.22, score: [0, 1], energy: 0.72, xObey: -2, relation: 28, half: 2, minuteSim: 170 });
const shoutPlayerLoyal = runShoutTrials({ mode: 'player', auth: 0.85, score: [0, 0], energy: 0.78, xObey: 2, relation: 78, half: 1, minuteSim: 60 });

console.log('TEST5_SHOUT_REALISM_OK', { shoutGoodCtx, shoutBadCtx, shoutCalmWrong, shoutPlayerRebel, shoutPlayerLoyal });
assert(shoutGoodCtx.lifts > shoutGoodCtx.drops * 3, 'good timing + high authority attack shout should be heavily net positive');
assert(shoutBadCtx.drops > shoutBadCtx.lifts, 'bad timing + low authority + tired legs attack shout must backfire more than lift');
assert(shoutCalmWrong.bad + shoutCalmWrong.mixed >= 55, 'calming a frustrated team trailing 0-2 must trigger realistic backlash');
assert(shoutPlayerRebel.bad >= 65 && shoutPlayerRebel.bad > shoutPlayerRebel.good, 'singling out resentful rebellious player with low authority must frequently backfire');
assert(shoutPlayerLoyal.good >= 120 && shoutPlayerLoyal.good > shoutPlayerLoyal.bad * 5, 'singling out loyal player with high authority should reliably inspire');

// Window enforcement check: h1 -> blocked -> half -> blocked -> h2 -> blocked
{
  const w = match(77777, {
    rosters: cloneRosters(baseCfg.rosters), benches: cloneRosters(baseCfg.benches),
    authority: [0.6, 0.6], halfSecs: 120, pauseAtHalftime: true,
  });
  assert.equal(currentShoutWindow(w), 'h1');
  assert(canShout(w, 0));
  assert(applyShout(w, 0, 'discipline').ok);
  assert(!canShout(w, 0));
  assert(!applyShout(w, 0, 'calm').ok, 'must not allow second h1 shout');
  while (w.phase !== 'interval') tick(w);
  assert.equal(currentShoutWindow(w), 'half');
  assert(canShout(w, 0));
  assert(applyShout(w, 0, 'attack').ok);
  assert(!applyShout(w, 0, 'calm').ok, 'must not allow second halftime shout');
  resumeSecondHalf(w);
  assert.equal(currentShoutWindow(w), 'h2');
  assert(canShout(w, 0));
  assert(applyShout(w, 0, 'calm').ok);
  assert(!applyShout(w, 0, 'attack').ok, 'must not allow second h2 shout');
}
console.log('TEST6_SHOUT_WINDOWS_OK');

// 5. AI Opponent Live Tactical Shifts + Full Mixed-Order Calibration (60 matches)
let aiShifts = 0, totGoals = 0, zeroZero = 0, big7 = 0;
for (let i = 0; i < 60; i++) {
  const o0 = ORDERS[i % ORDERS.length];
  const o1 = ORDERS[(i * 2 + 1) % ORDERS.length];
  const w = match(50000 + i * 43, {
    rosters: cloneRosters(baseCfg.rosters),
    benches: cloneRosters(baseCfg.benches),
    shapes: [i % 10, (i * 3 + 2) % 10],
    orders: [o0, o1],
    lanes: [['left', 'center', 'right', 'balanced'][i % 4], 'balanced'],
    aiSides: [true, true],
    halfSecs: 120,
    pauseAtHalftime: false,
  });
  fastFinish(w);
  aiShifts += w.log.filter(e => e.type === 'tactic' && e.kind === 'aiShift').length;
  const g = w.score[0] + w.score[1];
  totGoals += g;
  if (g === 0) zeroZero++;
  if (g >= 7) big7++;
  for (const p of w.players) {
    assert(Number.isFinite(p.x) && Number.isFinite(p.z), 'NaN player coordinate');
  }
}
const avgGoals = totGoals / 60;
console.log('TEST7_MIXED_CALIBRATION_60_OK', {
  avgGoals: +avgGoals.toFixed(2),
  zeroZeroPct: +(zeroZero * 100 / 60).toFixed(1) + '%',
  sevenPlusPct: +(big7 * 100 / 60).toFixed(1) + '%',
  aiShifts,
});
assert(aiShifts >= 12, `expected AI coaches to shift tactics reactively across 60 matches, got ${aiShifts}`);
assert(avgGoals >= 1.8 && avgGoals <= 3.4, `mixed-order avgGoals out of realistic range: ${avgGoals.toFixed(2)}`);

console.log('ALL_V84A_TACTICS_AND_SHOUT_TESTS_PASSED');
