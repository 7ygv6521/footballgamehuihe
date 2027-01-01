import assert from 'node:assert/strict';
import * as T from 'three';
import { createSeason, currentWeek } from '../../src/game/competition/season.js';
import { answer, waiting } from '../../src/game/competition/calendar.js';
import { prepareCareerMatch3D } from '../../src/game/competition/career-bridge.js';
import { match, tick, resumeSecondHalf, setup } from '../../src/game/match3d/sim/rules.mjs';
import { DT, R, roll, gap, len, depth, dir, pos, wrap, bearing, strike } from '../../src/game/match3d/sim/world.mjs';
import { gain } from '../../src/game/match3d/sim/onball.mjs';
import { createLiveStream } from '../../src/game/match3d/live-tape.js';
import { createKitContext, player as make3DPlayer } from '../../src/game/match3d/players.js';

console.log('=== V8.4-C.10 Pure-Football 31-Item Verification Suite ===');

let _seed = 20260410;
const detRand = () => { _seed = (_seed * 1664525 + 1013904223) >>> 0; return _seed / 4294967296; };
const season = createSeason(0, detRand, null, { mode: 'tiered', seed: 20260410 });
let _msg, _guard = 0;
while ((_msg = waiting(season)) && _guard++ < 60) {
  if (!answer(season, _msg.id, _msg.choices[0][0])) break;
}
if (season.draft?.active) season.draft.active = false;
const wk = currentWeek(season);
const baseCfg = prepareCareerMatch3D(season, wk, wk.games[0]);

function makeRostersCopy(cfg) {
  return {
    rosters: structuredClone(cfg.rosters),
    benches: structuredClone(cfg.benches),
    shapes: [...cfg.shapes],
    orders: [...cfg.orders],
    lanes: [...cfg.lanes],
    duties: structuredClone(cfg.duties),
  };
}

// =========================================================================
// PART A: Physics Probes (U3, U4, U5, #6, #10, #18 head duel, #20 wall, #21 pen, #23 DOGSO)
// =========================================================================
{
  // U3: Turf rolling friction
  function rollStop(v0) {
    const b = { x: 0, z: 34, y: R, vx: v0, vz: 0, vy: 0, spinY: 0, spinTop: 0 };
    let t = 0;
    while (len(b.vx, b.vz) > 0.05 && t < 20) { roll(b); t += DT; }
    return +b.x.toFixed(1);
  }
  const d12 = rollStop(12);
  const d20 = rollStop(20);

  // U4: Turf bounce elasticity from 2.0m drop
  const dropB = { x: 52, z: 34, y: 2.0, vx: 6, vz: 0, vy: 0, spinY: 0, spinTop: 0 };
  const peaks = [];
  let prevVy = 0, bounced = 0;
  for (let i = 0; i < 200; i++) {
    prevVy = dropB.vy;
    roll(dropB);
    if (prevVy < 0 && dropB.vy > 0) bounced++;
    if (prevVy > 0 && dropB.vy <= 0 && bounced > 0) peaks.push(+dropB.y.toFixed(2));
  }

  // U5: Heavy first-touch strictly in forward ±65° cone, zero behind-heel leaks!
  let heavyTotal = 0, behindHeel = 0, heavyDistSum = 0;
  for (let i = 0; i < 80; i++) {
    const c = makeRostersCopy(baseCfg);
    const w = match(10100 + i, { ...c, halfSecs: 60, pauseAtHalftime: false });
    const p = w.teams[0][9];
    p.control = 3.0; p.formTier = -1;
    p.x = 52; p.z = 34; p.vx = 3.8; p.vz = 0; p.yaw = bearing(1, 0);
    w.own = null; w.last = w.teams[0][7];
    w.flight = { type: 'pass', from: w.teams[0][7].id, s: 0, to: p.id, time: w.t - 0.5, loft: false };
    w.ball.x = 52.3; w.ball.z = 34; w.ball.y = 0.14; w.ball.vx = 17.5; w.ball.vz = (i % 2 ? 1 : -1) * 4.5; w.ball.vy = 0;
    gain(w, p);
    const spd = len(w.ball.vx, w.ball.vz);
    if (spd > 3.6) {
      heavyTotal++;
      const outYaw = bearing(w.ball.vx, w.ball.vz);
      const diffDeg = Math.abs(wrap(outYaw - p.yaw)) * 180 / Math.PI;
      if (diffDeg > 70) behindHeel++;
      const tb = { ...w.ball };
      let step = 0;
      while (len(tb.vx, tb.vz) > 0.15 && step++ < 150) roll(tb);
      heavyDistSum += gap({ x: 52.3, z: 34 }, tb);
    }
  }
  const heavyAvgDist = +(heavyDistSum / Math.max(1, heavyTotal)).toFixed(2);

  // #6: Half-2 flank orientation check
  const wHalf = match(10201, { ...makeRostersCopy(baseCfg), halfSecs: 60, pauseAtHalftime: true });
  const h1Lanes = wHalf.teams[0].map(p => p.lane);
  wHalf.phase = 'interval';
  resumeSecondHalf(wHalf);
  const h2Lanes = wHalf.teams[0].map(p => p.lane);
  let flankFlipped = 0;
  for (let idx = 1; idx < h1Lanes.length; idx++) {
    if (Math.abs(h1Lanes[idx]) > 0.2 && Math.sign(h2Lanes[idx]) === -Math.sign(h1Lanes[idx])) flankFlipped++;
  }

  // #10: 3D cylindrical woodwork physics probe (upper bar bounce UP, lower bar bounce DOWN, inner post scores!)
  function probeWoodwork(zCross, hCross) {
    const w = match(10301, { ...makeRostersCopy(baseCfg), halfSecs: 60, pauseAtHalftime: false });
    w.phase = 'open'; w.own = null; w.last = w.teams[0][9];
    w.flight = { type: 'shot', from: w.teams[0][9].id, s: 0, time: w.t };
    const b = w.ball;
    b.x = 104.9; b.z = zCross; b.y = hCross;
    b.vx = 22; b.vz = 0; b.vy = 0;
    const ox = b.x, oz = b.z, oy = b.y;
    b.x = 105.25;
    w.outside(w, ox, oz, oy);
    return { score0: w.score[0], vy: +b.vy.toFixed(2), vx: +b.vx.toFixed(2), postEv: w.log.filter(e => e.type === 'post').at(-1) || null };
  }
  const barHigh = probeWoodwork(34, 2.55);
  const barLow = probeWoodwork(34, 2.38);
  const postIn = probeWoodwork(34 + 3.58, 1.2);
  const postOut = probeWoodwork(34 + 3.74, 1.2);

  // #18: Aerial duel `head` attribute dominance (head=9 vs head=3)
  let highHeadWins = 0, aerialTrials = 60;
  for (let i = 0; i < aerialTrials; i++) {
    const w = match(10400 + i, { ...makeRostersCopy(baseCfg), halfSecs: 60, pauseAtHalftime: false });
    w.phase = 'open'; w.own = null;
    for (const p of w.players) { p.x = 10; p.z = 10; p.ready = 0; p.lock = 0; }
    const a = w.teams[0][9], bDef = w.teams[1][4];
    a.head = 9.5; a.strength = 6.0; a.aceSkill = null;
    bDef.head = 3.0; bDef.strength = 6.0; bDef.aceSkill = null;
    a.x = 52; a.z = 34; bDef.x = 52.1; bDef.z = 34;
    w.ball.x = 52.05; w.ball.z = 34; w.ball.y = 1.78; w.ball.vx = 0; w.ball.vz = 0; w.ball.vy = -1;
    w.flight = { type: 'pass', from: w.teams[0][7].id, s: 0, time: w.t - 1, loft: true, ignore: 0 };
    tick(w);
    if (w.last === a) highHeadWins++;
  }

  // #20: FK wall composition (0 CBs), perpendicularity, tight ~0.54m spacing
  let fkWallsTested = 0, fkCbInWall = 0, fkSpacings = [];
  for (let i = 0; i < 12; i++) {
    const w = match(10500 + i, { ...makeRostersCopy(baseCfg), halfSecs: 60, pauseAtHalftime: false });
    const fz = 16 + i * 3.2;
    setup(w, { kind: 'free', s: 0, x: 83, z: fz });
    if (w.wallIds?.length >= 2) {
      fkWallsTested++;
      const wallPs = w.wallIds.map(id => w.by[id]);
      for (const wp of wallPs) if (wp.back && !wp.wide) fkCbInWall++;
      for (let k = 1; k < wallPs.length; k++) fkSpacings.push(gap(wallPs[k - 1], wallPs[k]));
    }
  }
  const avgWallSpacing = +(fkSpacings.reduce((a, b) => a + b, 0) / Math.max(1, fkSpacings.length)).toFixed(2);

  // #21: Penalty 4-style mix & GK guess-dive probe
  const penStyles = new Set();
  let penWrongWay = 0, penGoals = 0, penTotal = 40;
  for (let i = 0; i < penTotal; i++) {
    const w = match(10600 + i, { ...makeRostersCopy(baseCfg), halfSecs: 60, pauseAtHalftime: false });
    setup(w, { kind: 'penalty', s: 0, x: 94, z: 34 });
    for (let s = 0; s < 160; s++) tick(w);
    const shotEv = w.log.find(e => e.type === 'shot' && e.restart === 'penalty');
    if (shotEv?.shotStyle) penStyles.add(shotEv.shotStyle);
    if (w.log.some(e => e.type === 'dive' && e.penWrongWay)) penWrongWay++;
    if (w.score[0] > 0) penGoals++;
  }

  // #23: DOGSO last-man straight red probe
  let dogsoReds = 0;
  for (let i = 0; i < 20; i++) {
    const w = match(10700 + i, { ...makeRostersCopy(baseCfg), halfSecs: 60, pauseAtHalftime: false });
    for (const q of w.teams[1]) if (q.i) q.x = 55;
    const striker = w.teams[0][9], offender = w.teams[1][4];
    striker.x = 80; striker.z = 34; offender.x = 79; offender.z = 34.4;
    w.ball.x = 80; w.ball.z = 34;
    w.foul(w, offender, striker, true, true);
    if (w.log.some(e => e.type === 'red' && e.dogso)) dogsoReds++;
  }

  console.log('PART_A_PHYSICS_PROBES', {
    U3_rollStop: { d12, d20 },
    U4_drop2mPeaks: peaks.slice(0, 4),
    U5_heavyTouch: { heavyTotal, behindHeel, heavyAvgDist },
    H6_half2FlanksFlipped: flankFlipped,
    H10_woodwork: { barHighVy: barHigh.vy, barLowVy: barLow.vy, postInGoal: postIn.score0, postOutVx: postOut.vx },
    H18_highHeadWinRate: `${(100 * highHeadWins / aerialTrials).toFixed(1)}%`,
    H20_fkWall: { fkWallsTested, fkCbInWall, avgWallSpacing },
    H21_penalty: { styles: [...penStyles], penWrongWay, penGoalRate: `${(100 * penGoals / penTotal).toFixed(1)}%` },
    H23_dogsoStraightReds: `${dogsoReds}/20`,
  });

  assert(d12 >= 13.5 && d12 <= 19.5, `U3: d12 must be in [13.5, 19.5]m (got ${d12}m)`);
  assert(d20 >= 33 && d20 <= 46, `U3: d20 must be in [33, 46]m (got ${d20}m)`);
  assert(peaks.length >= 3 && peaks[0] >= 0.88 && peaks[0] <= 1.25, `U4: 2m drop must bounce >=3 times with 1st peak in [0.88, 1.25]m (got ${JSON.stringify(peaks)})`);
  assert(heavyTotal >= 20 && behindHeel === 0, `U5: heavy first touch must never leak behind heels (got ${behindHeel}/${heavyTotal})`);
  assert(flankFlipped >= 4, `#6: Half-2 wide/flank lanes must flip with orientation (got ${flankFlipped})`);
  assert(barHigh.vy > 0 && barLow.vy < 0 && postIn.score0 === 1 && postIn.postEv?.insideGoal && postOut.vx < 0, `#10: 3D cylindrical woodwork must bounce bar up/down & allow post-and-in`);
  assert(highHeadWins / aerialTrials >= 0.62, `#18: head=9.5 must clearly beat head=3.0 in aerial duels (got ${highHeadWins}/${aerialTrials})`);
  assert(fkWallsTested >= 10 && fkCbInWall === 0 && avgWallSpacing <= 0.62, `#20: FK wall must draft 0 CBs with tight <=0.62m spacing (cb=${fkCbInWall}, sp=${avgWallSpacing})`);
  assert(penStyles.size >= 3 && penWrongWay >= 5, `#21: Penalties must show >=3 styles & GK wrong-way dives (styles=${[...penStyles]}, wrong=${penWrongWay})`);
  assert(dogsoReds >= 8, `#23: DOGSO last-man fouls must trigger straight reds (got ${dogsoReds}/20)`);
}

// =========================================================================
// PART B: 16-Match Full Simulation Telemetry (U1, U2, #1-#5, #7-#10, #12-#23)
// =========================================================================
{
  const N = 16;
  let spdSum = 0, spdN = 0, sprintN = 0, jogN = 0;
  let possPushSum = 0, possPushN = 0, possCbSum = 0, possCbN = 0;
  let combos = { overlap: 0, cutback: 0, giveGo: 0 };
  let feints = 0, feintStaggers = 0;
  let squareBoxPasses = 0, lowCrosses = 0, openCrosses = 0, cbFwdCarries = 0;
  let shotStyles = { chip: 0, nearPost: 0, low: 0, finesse: 0, power: 0 };
  let totalGoals = 0, highGoals = 0, overBarBehind = 0, totalBehind = 0, woodworkHits = 0;
  let shotsTaken = 0, gkOutsideFrameAtShot = 0, concededShots = 0, concededWithDive = 0;
  let shotCatches = 0, shotSaves = 0, parryLive = 0, parryCorner = 0, crossClaims = 0, gkThrows = 0;
  let standTackles = 0, slideTackles = 0;
  let offsides = 0, advantages = 0, midShotWhistles = 0, totalWhistles = 0;
  let cornerCount = 0, cornerGoals = 0, shortCorners = 0, cornerIn = 0, cornerOut = 0;
  let cornerAttMarked = 0, cornerAttTotal = 0;
  let longThrows = 0, aerialCrossH = [], directedNods = 0, clearNods = 0;
  let followShotFrames = 0;

  for (let m = 0; m < N; m++) {
    const fx = wk.games[m % wk.games.length];
    const cfg = makeRostersCopy(prepareCareerMatch3D(season, wk, fx));
    // Alternate orders so possession / wing / counter / balanced / attack all run!
    const orderPairs = [
      ['possession', 'balanced'],
      ['wing', 'counter'],
      ['attack', 'defend'],
      ['balanced', 'possession'],
    ];
    cfg.orders = orderPairs[m % orderPairs.length];
    const w = match(11000 + m * 67, { ...cfg, halfSecs: 120, pauseAtHalftime: false });
    let lastCornerAt = -99, lastCornerSide = -1;
    let prevLogLen = 0;

    while (w.phase !== 'end') {
      if (w.phase === 'interval') resumeSecondHalf(w);
      const wasShotFlight = w.flight?.type === 'shot';
      const prevPhase = w.phase;
      tick(w);

      // Check stoppage whistle mid-shot (#23)
      if (prevPhase !== 'interval' && prevPhase !== 'end' && (w.phase === 'interval' || w.phase === 'end')) {
        totalWhistles++;
        if (wasShotFlight) midShotWhistles++;
      }

      // Sample player telemetry every 10 ticks (0.2s)
      if (w.phase === 'open' && w.n % 10 === 0) {
        for (const p of w.players) {
          if (p.out || !p.i) continue;
          const v = len(p.vx, p.vz);
          spdSum += v; spdN++;
          if (v >= 4.2) sprintN++;
          else if (v >= 1.5) jogN++;
          if (p.job === 'follow-shot') followShotFrames++;
        }
        // U2: Possession team attacking push when ball x >= 68m
        if (w.own && w.orders[w.own.s] === 'possession') {
          const s = w.own.s;
          if (depth(w, s, w.ball.x) >= 68) {
            const pastHalf = w.teams[s].filter(q => q.i && !q.out && depth(w, s, q.x) >= 52.5).length;
            possPushSum += pastHalf; possPushN++;
            const cbs = w.teams[s].filter(q => q.i && !q.out && q.back && !q.wide);
            if (cbs.length) {
              possCbSum += cbs.reduce((a, c) => a + depth(w, s, c.x), 0) / cbs.length;
              possCbN++;
            }
          }
        }
      }

      // Inspect new events
      while (prevLogLen < w.log.length) {
        const e = w.log[prevLogLen++];
        if (e.type === 'setup' && e.kind === 'corner') {
          const s = e.id > 100 ? 1 : 0;
          const boxAtts = w.teams[s].filter(q => q.i && !q.out && q.id !== e.id && depth(w, s, q.x) > 80 && Math.abs(q.z - 34) < 18);
          for (const att of boxAtts) {
            cornerAttTotal++;
            const minD = Math.min(...w.teams[1 - s].filter(d => d.i && !d.out).map(d => gap(d, att)));
            if (minD <= 3.6) cornerAttMarked++;
          }
        }
        if (e.type === 'pass') {
          if (e.comboKind === 'overlap') combos.overlap++;
          if (e.comboKind === 'cutback') combos.cutback++;
          if (e.comboKind === 'give-and-go') combos.giveGo++;
          if (e.comboKind === 'tap-in') squareBoxPasses++;
          if (e.cross && !e.restart) {
            openCrosses++;
            if (e.lowCross) lowCrosses++;
          }
          if (e.restart === 'corner') {
            cornerCount++; lastCornerAt = e.t; lastCornerSide = e.id > 100 ? 1 : 0;
            if (e.shortCorner) shortCorners++;
            if (e.cornerSwing === 'in') cornerIn++;
            if (e.cornerSwing === 'out') cornerOut++;
          }
          if (e.gkThrow) gkThrows++;
          if (e.longThrow) longThrows++;
        }
        if (e.type === 'drive') {
          if (e.feint) feints++;
          const dp = w.by[e.id];
          if (dp && dp.back && !dp.wide && depth(w, dp.s, dp.x) > 40) cbFwdCarries++;
        }
        if (e.type === 'stagger' && e.feint) feintStaggers++;
        if (e.type === 'shot') {
          shotsTaken++;
          if (e.shotStyle && e.shotStyle in shotStyles) shotStyles[e.shotStyle]++;
          const attS = e.id > 100 ? 1 : 0;
          const oppGk = w.teams[1 - attS][0];
          if (oppGk && !oppGk.out && Math.abs(oppGk.z - 34) > 3.75) gkOutsideFrameAtShot++;
        }
        if (e.type === 'goal') {
          totalGoals++;
          if ((e.goalH || 0) >= 1.55) highGoals++;
          if (e.team === lastCornerSide && e.t - lastCornerAt <= 5.5) cornerGoals++;
          // Check whether conceding GK dived within 1.2s before goal
          const oppGkId = e.team === 0 ? 101 : 1;
          const recentShot = w.log.slice(Math.max(0, prevLogLen - 20), prevLogLen - 1).reverse().find(x => (x.type === 'shot' || x.type === 'header') && e.t - x.t < 2.2);
          if (recentShot) {
            concededShots++;
            const gkDive = w.log.slice(Math.max(0, prevLogLen - 20), prevLogLen).some(x => (x.type === 'dive' || x.type === 'save') && x.id === oppGkId && e.t - x.t < 2.0);
            if (gkDive) concededWithDive++;
          }
        }
        if (e.type === 'behind') {
          totalBehind++;
          if (e.overBar) overBarBehind++;
        }
        if (e.type === 'post') woodworkHits++;
        if (e.type === 'catch') {
          if (e.shot) shotCatches++;
          if (e.crossClaim) crossClaims++;
        }
        if (e.type === 'save') {
          if (e.crossClaim) crossClaims++;
          if (e.shot) shotSaves++;
        }
        if (e.type === 'tackle') standTackles++;
        if (e.type === 'slide') slideTackles++;
        if (e.type === 'offside') offsides++;
        if (e.type === 'advantage') advantages++;
        if (e.type === 'header' || e.type === 'nod') {
          if (e.y > 0.8) aerialCrossH.push(e.y);
          if (e.directed) directedNods++;
          if (e.clearHead) clearNods++;
        }
      }
    }

    // Count parry live vs corner outcomes from log
    for (let k = 0; k < w.log.length; k++) {
      const e = w.log[k];
      if (e.type === 'save' && e.shot) {
        const nxt = w.log.slice(k + 1, k + 6).find(x => ['behind', 'trap', 'recover', 'shot', 'header', 'clear', 'catch', 'pass'].includes(x.type) && x.t - e.t < 3.0);
        if (nxt?.type === 'behind') parryCorner++;
        else if (nxt) parryLive++;
      }
    }
  }

  // #16: Goal kick long vs short tactic differentiation (defend vs possession)
  let defLongGk = 0, defTotGk = 0, possLongGk = 0, possTotGk = 0;
  for (let i = 0; i < 24; i++) {
    for (const [ord, isDef] of [['defend', true], ['possession', false]]) {
      const c = makeRostersCopy(baseCfg);
      c.orders = [ord, 'balanced'];
      const w = match(12000 + i * 19 + (isDef ? 0 : 1), { ...c, halfSecs: 60, pauseAtHalftime: false });
      setup(w, { kind: 'goalKick', s: 0, x: 5.5, z: 34 });
      for (let s = 0; s < 60; s++) tick(w);
      const gkPass = w.log.find(e => e.type === 'pass' && e.restart === 'goalKick');
      if (gkPass) {
        const isLong = Boolean(gkPass.loft);
        if (isDef) { defTotGk++; if (isLong) defLongGk++; }
        else { possTotGk++; if (isLong) possLongGk++; }
      }
    }
  }

  const avgOutfieldSpd = +(spdSum / Math.max(1, spdN)).toFixed(2);
  const sprintPct = +(100 * sprintN / Math.max(1, spdN)).toFixed(1);
  const jogPct = +(100 * jogN / Math.max(1, spdN)).toFixed(1);
  const avgPossPush = +(possPushSum / Math.max(1, possPushN)).toFixed(2);
  const avgPossCb = +(possCbSum / Math.max(1, possCbN)).toFixed(1);
  const lowCrossPct = +(100 * lowCrosses / Math.max(1, openCrosses)).toFixed(1);
  const highGoalPct = +(100 * highGoals / Math.max(1, totalGoals)).toFixed(1);
  const overBarPct = +(100 * overBarBehind / Math.max(1, totalBehind)).toFixed(1);
  const nearPostPct = +(100 * shotStyles.nearPost / Math.max(1, shotsTaken)).toFixed(1);
  const gkOutFramePct = +(100 * gkOutsideFrameAtShot / Math.max(1, shotsTaken)).toFixed(1);
  const concededDivePct = +(100 * concededWithDive / Math.max(1, concededShots)).toFixed(1);
  const shotCatchPct = +(100 * shotCatches / Math.max(1, shotCatches + shotSaves)).toFixed(1);
  const parryLivePct = +(100 * parryLive / Math.max(1, parryLive + parryCorner)).toFixed(1);
  const standTacklePct = +(100 * standTackles / Math.max(1, standTackles + slideTackles)).toFixed(1);
  const cornerGoalPct = +(100 * cornerGoals / Math.max(1, cornerCount)).toFixed(1);
  const cornerMarkedPct = +(100 * cornerAttMarked / Math.max(1, cornerAttTotal)).toFixed(1);
  const defLongGkPct = +(100 * defLongGk / Math.max(1, defTotGk)).toFixed(1);
  const possLongGkPct = +(100 * possLongGk / Math.max(1, possTotGk)).toFixed(1);
  const avgAerialH = +(aerialCrossH.reduce((a, b) => a + b, 0) / Math.max(1, aerialCrossH.length)).toFixed(2);

  console.log('PART_B_16MATCH_TELEMETRY', {
    U1_speed: { avgOutfieldSpd, sprintPct: `${sprintPct}%`, jogPct: `${jogPct}%` },
    U2_possessionPush: { avgPastHalfway: avgPossPush, avgCbDepth: avgPossCb },
    H1_combos: combos,
    H2_feints: { feints, feintStaggers },
    H3_squareTapIns: squareBoxPasses,
    H4_lowCrossPct: `${lowCrossPct}% (${lowCrosses}/${openCrosses})`,
    H5_cbFwdCarries: cbFwdCarries,
    H7_H8_H9_shots: { shotStyles, nearPostPct: `${nearPostPct}%`, highGoalPct: `${highGoalPct}%`, overBarPct: `${overBarPct}%`, woodworkHits },
    H12_rebounds: { parryLivePct: `${parryLivePct}%`, followShotFrames },
    H13_concededDivePct: `${concededDivePct}% (${concededWithDive}/${concededShots})`,
    H14_gkOutFramePct: `${gkOutFramePct}%`,
    H15_gkCatchAndClaim: { shotCatchPct: `${shotCatchPct}%`, crossClaims },
    H16_gkDist: { gkThrows, defLongGkPct: `${defLongGkPct}%`, possLongGkPct: `${possLongGkPct}%` },
    H17_tackles: { standTackles, slideTackles, standTacklePct: `${standTacklePct}%` },
    H18_aerial: { avgAerialH, directedNods, clearNods },
    H19_corners: { cornerCount, cornerGoals, cornerGoalPct: `${cornerGoalPct}%`, cornerMarkedPct: `${cornerMarkedPct}%`, shortCorners, cornerIn, cornerOut },
    H21_longThrows: longThrows,
    H22_offsides: `${offsides} (${(offsides / N).toFixed(2)}/m)`,
    H23_ref: { advantages, midShotWhistles, totalWhistles },
  });

  assert(avgOutfieldSpd >= 3.55 && avgOutfieldSpd <= 4.45, `U1: avg outfield speed must be ~3.6-4.4 m/s (was 4.95, got ${avgOutfieldSpd})`);
  assert(avgPossPush >= 5.6 && avgPossCb <= 59.5, `U2: possession must push >=5.6 outfielders past half with CBs <=59.5m (got ${avgPossPush}, CB=${avgPossCb})`);
  assert(combos.overlap + combos.cutback + combos.giveGo >= 8, `#1: classic combos must fire >=8 times in 16 matches (got ${JSON.stringify(combos)})`);
  assert(feints >= 6 && feintStaggers >= 6, `#2: 1v1 dribble feints must beat defenders >=6 times (got ${feints}/${feintStaggers})`);
  assert(lowCrossPct >= 20 && lowCrossPct <= 60, `#4: driven low cross share must be 20-60% (got ${lowCrossPct}%)`);
  assert(cbFwdCarries >= 15, `#5: CB forward carries into space must happen >=15 times (got ${cbFwdCarries})`);
  assert(highGoalPct >= 8 || highGoals >= 3, `#7: top-corner high goals (>1.55m) must occur (got ${highGoals}/${totalGoals})`);
  assert(overBarPct >= 4 || overBarBehind >= 3, `#7: realistic over-bar misses must occur (got ${overBarBehind}/${totalBehind})`);
  assert(nearPostPct >= 10, `#8: near-post shot variety must be >=10% (got ${nearPostPct}%)`);
  assert(parryLivePct >= 30 && followShotFrames >= 20, `#12: live parry rebounds >=30% & follow-shot crashers >=20 (got ${parryLivePct}%, ${followShotFrames})`);
  assert(concededDivePct >= 80, `#13: conceding GK must dive >=80% on beaten shots (was 50%, got ${concededDivePct}%)`);
  assert(gkOutFramePct <= 14, `#14: GK outside posts at shot time must be <=14% (was 35-42%, got ${gkOutFramePct}%)`);
  assert(shotCatchPct >= 18, `#15: GK clean shot catch rate must be >=18% (was 9%, got ${shotCatchPct}%)`);
  assert(gkThrows >= 4, `#16: GK quick hand-throws/rolls must occur >=4 times (got ${gkThrows})`);
  assert(defLongGkPct >= possLongGkPct + 25, `#16: defend long goal kicks (${defLongGkPct}%) must clearly beat possession (${possLongGkPct}%)`);
  assert(standTacklePct >= 62, `#17: standing tackles must be >=62% (was 15%, got ${standTacklePct}%)`);
  assert(avgAerialH >= 1.40 && (directedNods + clearNods) >= 10, `#18: aerial header height >=1.40m & directional headers >=10 (got ${avgAerialH}m, ${directedNods}/${clearNods})`);
  assert(cornerGoalPct <= 14 && cornerMarkedPct >= 65 && shortCorners >= 2 && cornerIn >= 2 && cornerOut >= 2, `#19: corners must be tightly marked (${cornerMarkedPct}%), conversion <=14% (${cornerGoalPct}%), short=${shortCorners}, in=${cornerIn}, out=${cornerOut}`);
  assert(offsides >= 8, `#22: realistic offsides must return >=8 in 16 matches (was 0, got ${offsides})`);
  assert(advantages >= 2 && midShotWhistles === 0, `#23: advantage must trigger (${advantages}) and 0 whistles mid-shot (${midShotWhistles})`);
}

// =========================================================================
// PART C: 3D Skeletal Hooks, Knockdown, Kick Footwork & Broadcast Camera (#24, #25, #26, #29)
// =========================================================================
{
  const noop = () => {};
  const mockCtx = {
    scale: noop, fillRect: noop, save: noop, restore: noop, translate: noop,
    fillText: noop, beginPath: noop, moveTo: noop, lineTo: noop, quadraticCurveTo: noop,
    closePath: noop, fill: noop, stroke: noop,
    getImageData: (x, y, w, h) => ({ data: new Uint8ClampedArray(Math.max(1, w * h * 4)) }),
  };
  const prevDoc = globalThis.document;
  globalThis.document = { createElement: () => ({ width: 0, height: 0, getContext: () => mockCtx }) };

  const hooks = {
    brace: 0, air: 0, trackSave: 0, gather: 0, plant: 0, flag: 0,
    intercept: 0, blockFoot: 0, knockdown: 0, gkThrowPose: 0,
    camHint1: 0, camHint2: 0,
  };
  const kickStylesSeen = new Set();
  let boneNaNs = 0;

  try {
    const kitCtx = createKitContext(baseCfg.kits, [
      [...baseCfg.rosters[0], ...baseCfg.benches[0]],
      [...baseCfg.rosters[1], ...baseCfg.benches[1]],
    ]);
    const scene = new T.Scene();
    const actors = new Map();

    // Run 3 full matches through live-tape + Three.js pose()
    for (let m = 0; m < 3; m++) {
      const cfg = makeRostersCopy(prepareCareerMatch3D(season, wk, wk.games[m % wk.games.length]));
      const w = match(13000 + m * 53, { ...cfg, halfSecs: 105, pauseAtHalftime: true });
      const clip = createLiveStream(w);
      while (w.phase !== 'interval' && w.phase !== 'end') clip.stepOne();
      if (w.phase === 'interval') {
        resumeSecondHalf(w);
        clip.recordFrame();
        while (w.phase !== 'end') clip.stepOne();
      }
      for (let ts = 0; ts <= clip.duration; ts += 0.08) {
        const f = clip.sample(ts);
        if (f.camHint === 1) hooks.camHint1++;
        if (f.camHint === 2) hooks.camHint2++;
        for (const id of clip.ids) {
          const p = f.p[id];
          if (!p) continue;
          if ((p.brace || 0) > 0.05) hooks.brace++;
          if ((p.air || 0) > 0.05) hooks.air++;
          if (Math.abs(p.trackSave || 0) > 0.05) hooks.trackSave++;
          if ((p.gather || 0) > 0.05) hooks.gather++;
          if (p.leftPlant || p.rightPlant) hooks.plant++;
          if ((p.flag || 0) > 0.05) hooks.flag++;
          if (p.trap?.kind === 'intercept') hooks.intercept++;
          if (p.block?.limb === 'foot') hooks.blockFoot++;
          if ((p.knockdown || 0) > 0.25) hooks.knockdown++;
          if (p.gkThrow) hooks.gkThrowPose++;
          if (p.hit?.style) kickStylesSeen.add(p.hit.style);

          let actor = actors.get(id);
          if (!actor) { actor = make3DPlayer(id, scene, p.keeper, kitCtx, p); actors.set(id, actor); }
          actor.pose(p, f.poseTime ?? ts);
          for (const bone of actor.mesh.skeleton.bones) {
            const bp = bone.position, br = bone.rotation;
            if (!Number.isFinite(bp.x) || !Number.isFinite(bp.y) || !Number.isFinite(bp.z)
              || !Number.isFinite(br.x) || !Number.isFinite(br.y) || !Number.isFinite(br.z)) {
              boneNaNs++;
            }
          }
        }
      }
    }

    // #26 Direct biomechanical verification: 'push' vs 'power' kick foot rotation differs cleanly, and knockdown/gkThrow pose cleanly with 0 NaNs
    const testActor = make3DPlayer(9, scene, false, kitCtx, baseCfg.rosters[0][8]);
    const basePose = { x: 52, z: 34, yaw: 0, speed: 3.0, phase: 0.25, energy: 0.9, keeper: false, uid: 't', num: 9, name: 'T' };
    testActor.pose({ ...basePose, hit: { point: { x: 0, y: 0.15, z: 0.4 }, time: 1.0, power: 0.9, header: false, kind: 'pass', side: -1, style: 'push' } }, 1.0);
    const pushFootQ = testActor.legs[0].foot.quaternion.clone();
    testActor.pose({ ...basePose, hit: { point: { x: 0, y: 0.15, z: 0.4 }, time: 1.0, power: 0.9, header: false, kind: 'shot', side: -1, style: 'power' } }, 1.0);
    const powerFootQ = testActor.legs[0].foot.quaternion.clone();
    const footAngleDiff = pushFootQ.angleTo(powerFootQ);

    // Direct knockdown & gkThrow NaN checks
    testActor.pose({ ...basePose, knockdown: 0.9, knockRoll: 0.7, knockUp: 0.1, knockSide: 1 }, 1.0);
    testActor.pose({ ...basePose, keeper: true, gkThrow: { time: 1.0, roll: false, side: -1 } }, 0.98);
    for (const bone of testActor.mesh.skeleton.bones) {
      if (!Number.isFinite(bone.quaternion.w) || !Number.isFinite(bone.position.y)) boneNaNs++;
    }

    console.log('PART_C_3D_ANIM_AND_CAMERA', {
      hooks,
      kickStylesSeen: [...kickStylesSeen],
      pushVsPowerFootRad: +footAngleDiff.toFixed(3),
      boneNaNs,
    });

    assert(boneNaNs === 0, `#24/#25/#26: Three.js skeleton must have 0 NaN bones (got ${boneNaNs})`);
    assert(hooks.brace >= 10 && hooks.air >= 5 && hooks.trackSave >= 5 && hooks.plant >= 20 && hooks.flag >= 10 && hooks.intercept >= 5,
      `#24: Dormant skeletal hooks must actively fire (got ${JSON.stringify(hooks)})`);
    assert(kickStylesSeen.has('push') && kickStylesSeen.has('power') && footAngleDiff > 0.35,
      `#26: Distinct kick styles must fire & rotate foot distinctly (diff=${footAngleDiff.toFixed(3)} rad)`);
    assert(hooks.camHint1 >= 50 && hooks.camHint2 >= 50,
      `#29: Broadcast camHint must distinguish attacking-third zoom (1) vs wide GK/corner (2) (${hooks.camHint1}/${hooks.camHint2})`);
  } finally {
    globalThis.document = prevDoc;
  }
}

console.log('ALL V8.4-C.10 PURE-FOOTBALL CHECKS PASSED!');
