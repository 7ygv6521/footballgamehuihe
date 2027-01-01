import assert from 'node:assert/strict';
import { createSeason, currentWeek } from '../../src/game/competition/season.js';
import { answer, waiting } from '../../src/game/competition/calendar.js';
import { prepareCareerMatch3D } from '../../src/game/competition/career-bridge.js';
import { DT, strike, roll } from '../../src/game/match3d/sim/world.mjs';
import { match, tick, setup, fastFinish, resumeSecondHalf } from '../../src/game/match3d/sim/rules.mjs';
import { release } from '../../src/game/match3d/sim/onball.mjs';
import { createLiveStream } from '../../src/game/match3d/live-tape.js';

// 1. Direct Magnus physics + topspin dip + spin-aware turf bounce check
{
  const mkBall = () => ({ x: 50, y: 0.25, z: 34, vx: 0, vy: 0, vz: 0, spinY: 0, spinTop: 0 });
  const straight = mkBall();
  const curved = mkBall();
  strike(straight, 85, 34, 26, 6.2, 0, 0);
  strike(curved, 85, 34, 26, 6.2, 9.5, 0);
  for (let i = 0; i < 50; i++) { // 1.0s of flight
    roll(straight);
    roll(curved);
  }
  const lateralBend = Math.abs(curved.z - straight.z);
  assert(Number.isFinite(curved.x) && Number.isFinite(curved.z), 'curved ball finite');
  assert(lateralBend >= 0.70, `Magnus side-spin bend too weak: ${lateralBend.toFixed(3)}m`);

  const flatLob = mkBall();
  const dipShot = mkBall();
  strike(flatLob, 85, 34, 25, 7.6, 0, 0);
  strike(dipShot, 85, 34, 25, 7.6, 0, 11.5);
  let flatBounceAt = -1, dipBounceAt = -1;
  for (let i = 0; i < 90; i++) {
    roll(flatLob);
    roll(dipShot);
    if (flatBounceAt < 0 && flatLob.y <= 0.12 && flatLob.vy >= 0) flatBounceAt = i;
    if (dipBounceAt < 0 && dipShot.y <= 0.12 && dipShot.vy >= 0) dipBounceAt = i;
  }
  assert(dipBounceAt > 0 && flatBounceAt > 0 && dipBounceAt < flatBounceAt,
    `Topspin dip should bring ball down earlier (dip=${dipBounceAt}, flat=${flatBounceAt})`);

  // Spin-aware turf bounce check
  const bBounce = { x: 50, y: 0.14, z: 34, vx: 12, vy: -3.2, vz: 0, spinY: 8.5, spinTop: 9.0 };
  const vxBefore = bBounce.vx;
  roll(bBounce);
  assert(Math.abs(bBounce.vz) > 0.08, `spinY should kick laterally on bounce (vz=${bBounce.vz})`);
  assert(bBounce.vx > vxBefore * 0.79, `topspin should kick forward on bounce (vx=${bBounce.vx})`);

  console.log('TEST1_MAGNUS_PHYSICS_OK', {
    lateralBendM: Number(lateralBend.toFixed(2)),
    flatBounceTick: flatBounceAt,
    dipBounceTick: dipBounceAt,
    bounceKickVz: Number(bBounce.vz.toFixed(3)),
  });
}

// Build realistic career fixture config
const s = createSeason(0, Math.random, null, { mode: 'tiered', seed: 84301 });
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

// 2. Direct FK jumping wall + 4-role corner set-piece runs + live-tape telemetry check
{
  const w = match(84310, {
    rosters: cfg.rosters, benches: cfg.benches, shapes: cfg.shapes,
    orders: cfg.orders, lanes: cfg.lanes, duties: cfg.duties,
    authority: cfg.authority, aiSides: cfg.aiSides, halfSecs: 120, pauseAtHalftime: false,
  });
  const clip = createLiveStream(w);

  // Corner set-piece runs check
  setup(w, { kind: 'corner', s: hs, x: hs === 0 ? 105 : 0, z: 2 });
  const spCount = Object.keys(w.setPieceRuns?.map || {}).length;
  assert(spCount >= 3, `Corner must schedule >=3 set-piece runs, got ${spCount}`);

  // Direct FK jumping wall check (ensure taker shoots directly over wall)
  setup(w, { kind: 'free', s: hs, x: hs === 0 ? 83 : 22, z: 36 });
  w.resume.pick.aceSkill = 'set_piece';
  clip.recordFrame();
  assert(w.wallIds && w.wallIds.length >= 2, `Direct FK must populate >=2 wallIds, got ${w.wallIds?.length}`);
  const wallIds = [...w.wallIds];
  const wallSetupT = clip.duration;

  // Step through FK preparation & release
  let sawWallPose = false;
  let maxWallLift = 0;
  let sawCurvedSpin = false;
  for (let i = 0; i < 160; i++) {
    clip.stepOne();
    const f = clip.sample(clip.duration);
    for (const wid of wallIds) {
      const wp = f.p[wid];
      if (!wp) continue;
      if ((wp.wall || 0) > 0.35) sawWallPose = true;
      if ((wp.wallLift || 0) > maxWallLift) maxWallLift = wp.wallLift;
    }
    if (Math.abs(f.spinY || 0) > 1.2) sawCurvedSpin = true;
  }
  assert(sawWallPose, 'Direct FK wall defenders must adopt wall posture in live-tape');
  assert(clip.wallJumps.length >= 1, `Expected wallJump event on direct FK shot, got ${clip.wallJumps.length}`);
  assert(maxWallLift >= 0.25, `Wall defenders must visibly jump (maxWallLift=${maxWallLift.toFixed(3)})`);
  assert(sawCurvedSpin, 'Direct FK shot must impart visible Magnus side-spin (spinY)');

  console.log('TEST2_SETPIECE_WALL_CURVE_OK', {
    wallCount: wallIds.length,
    wallJumps: clip.wallJumps.length,
    maxWallLift: Number(maxWallLift.toFixed(2)),
    wallSetupT: Number(wallSetupT.toFixed(2)),
  });
}

// 3. 40 natural matches: verify volleys, spin telemetry, runArrows, fxEvents, celebs, zero NaNs
{
  let totalVolleys = 0;
  let totalWallJumps = 0;
  let totalRunArrowFrames = 0;
  let totalSpinFrames = 0;
  let totalFxAce = 0;
  let totalFxKick = 0;
  let totalFxSlide = 0;
  const celebKinds = new Set();

  for (let k = 0; k < 40; k++) {
    const w = match(84320 + k * 7, {
      rosters: cfg.rosters, benches: cfg.benches, shapes: cfg.shapes,
      orders: cfg.orders, lanes: cfg.lanes, duties: cfg.duties,
      authority: cfg.authority, aiSides: cfg.aiSides, halfSecs: 120, pauseAtHalftime: false,
    });
    if (k < 6) {
      // Sample full live-tape telemetry on first 6 matches
      const clip = createLiveStream(w);
      while (w.phase !== 'end') {
        if (w.phase === 'interval') { resumeSecondHalf(w); clip.recordFrame(); }
        if (!clip.stepOne() && w.phase !== 'interval') break;
      }
      totalWallJumps += clip.wallJumps.length;
      for (const ev of clip.fxEvents) {
        if (ev.type === 'ace') totalFxAce++;
        if (ev.type === 'kick') {
          totalFxKick++;
          if (ev.volley) totalVolleys++;
        }
        if (ev.type === 'slide') totalFxSlide++;
      }
      // Sample every 0.4s across match
      for (let ts = 0; ts <= clip.duration; ts += 0.4) {
        const f = clip.sample(ts);
        assert(Number.isFinite(f.ball[0]) && Number.isFinite(f.ball[1]) && Number.isFinite(f.ball[2]), 'ball NaN');
        if (f.runArrows?.length) totalRunArrowFrames++;
        if (Math.abs(f.spinY) > 0.8 || Math.abs(f.spinTop) > 0.8) totalSpinFrames++;
        for (const p of Object.values(f.p)) {
          assert(Number.isFinite(p.x) && Number.isFinite(p.z), 'player NaN');
          if (p.scorer && p.celebKind !== undefined) celebKinds.add(p.celebKind);
        }
      }
    } else {
      fastFinish(w);
      for (const e of w.log) {
        if (e.volley) totalVolleys++;
        if (e.type === 'wallJump') totalWallJumps++;
      }
    }
  }

  assert(totalVolleys >= 1, `Expected natural box volleys across 40 matches, got ${totalVolleys}`);
  assert(totalRunArrowFrames >= 30, `Expected genuine off-ball runArrow frames, got ${totalRunArrowFrames}`);
  assert(totalSpinFrames >= 40, `Expected nonzero Magnus spin frames in live-tape, got ${totalSpinFrames}`);
  assert(totalFxKick >= 20 && totalFxSlide >= 10, `Expected kick/slide fxEvents (kick=${totalFxKick}, slide=${totalFxSlide})`);
  assert(celebKinds.size >= 2, `Expected varied celebration kinds, got ${[...celebKinds]}`);

  console.log('TEST3_REALISM_TELEMETRY_OK', {
    totalVolleys,
    totalWallJumps,
    totalRunArrowFrames,
    totalSpinFrames,
    totalFxAce,
    totalFxKick,
    totalFxSlide,
    celebKinds: [...celebKinds],
  });
}

// 4. 60-match scoring realism & stability guardrail
{
  let totalGoals = 0;
  let sevenPlus = 0;
  let draws = 0;
  for (let k = 0; k < 60; k++) {
    const w = match(84400 + k * 13, {
      rosters: cfg.rosters, benches: cfg.benches, shapes: cfg.shapes,
      orders: cfg.orders, lanes: cfg.lanes, duties: cfg.duties,
      authority: cfg.authority, aiSides: cfg.aiSides, halfSecs: 120, pauseAtHalftime: false,
    });
    fastFinish(w);
    const g = w.score[0] + w.score[1];
    totalGoals += g;
    if (g >= 7) sevenPlus++;
    if (w.score[0] === w.score[1]) draws++;
    assert(Number.isFinite(w.ball.x) && Number.isFinite(w.ball.z), 'final ball finite');
  }
  const avgGoals = totalGoals / 60;
  const sevenPlusPct = (sevenPlus / 60) * 100;
  console.log('TEST4_60MATCH_BALANCE_OK', {
    avgGoals: Number(avgGoals.toFixed(2)),
    sevenPlusPct: Number(sevenPlusPct.toFixed(1)),
    draws,
  });
  assert(avgGoals >= 1.75 && avgGoals <= 3.35, `avgGoals out of realistic band [1.75, 3.35]: ${avgGoals.toFixed(2)}`);
  assert(sevenPlusPct <= 4.0, `7+ goal blowouts too frequent: ${sevenPlusPct.toFixed(1)}%`);
}

console.log('ALL_V84C_CHECKS_PASSED');
