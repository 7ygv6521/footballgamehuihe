import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as T from 'three';
import { createSeason, currentWeek } from '../../src/game/competition/season.js';
import { answer, waiting } from '../../src/game/competition/calendar.js';
import { prepareCareerMatch3D } from '../../src/game/competition/career-bridge.js';
import { match, tick, fastFinish, resumeSecondHalf } from '../../src/game/match3d/sim/rules.mjs';
import { gap, len, depth, dir, bearing, wrap, cosine, roll, DT, R } from '../../src/game/match3d/sim/world.mjs';
import { gain } from '../../src/game/match3d/sim/onball.mjs';
import { freeContact } from '../../src/game/match3d/sim/contest.mjs';
import { createLiveStream } from '../../src/game/match3d/live-tape.js';
import { stadium } from '../../src/game/match3d/field.js';
import { createKitContext, player as make3DPlayer } from '../../src/game/match3d/players.js';
import { createMatchVFX } from '../../src/game/match3d/vfx.js';

let _seed = 84301;
const detRand = () => { _seed = (_seed * 1664525 + 1013904223) >>> 0; return _seed / 4294967296; };
const s = createSeason(0, detRand, null, { mode: 'tiered', seed: 84301 });
let m, guard = 0;
while ((m = waiting(s)) && guard++ < 60) {
  if (!answer(s, m.id, m.choices[0][0])) break;
}
if (s.draft?.active) s.draft.active = false;
const wk = currentWeek(s);
const fx = wk.games.find(g => g.home === s.club || g.away === s.club);
assert(fx, 'missing player fixture');
const cfg = prepareCareerMatch3D(s, wk, fx);

// 1. Dynamic First Touch: non-magnetic momentum + aerial hop + control=3 vs control=9 differentiation
{
  let lowMis = 0, highMis = 0, lowSumSpd = 0, highSumSpd = 0, aerialHops = 0;
  const N = 200;
  for (let i = 0; i < N; i++) {
    for (const [ctrl, isLow] of [[3, true], [9, false]]) {
      const w = match(95000 + i * 17 + (isLow ? 1 : 2), {
        rosters: cfg.rosters, benches: cfg.benches, shapes: cfg.shapes,
        orders: cfg.orders, lanes: cfg.lanes, duties: cfg.duties,
        halfSecs: 120, pauseAtHalftime: false,
      });
      w.phase = 'open'; w.own = null; w.off = null; w.t = 5.0;
      const p = w.teams[0][8];
      p.control = ctrl; p.formTier = 0; p.x = 60; p.z = 34; p.vx = 2.0; p.vz = 0; p.ready = 0; p.lock = 0;
      // Move other players away
      for (const q of w.players) if (q !== p) { q.x = q.s === 0 ? 15 : 90; q.z = 10 + (q.i % 6) * 8; }
      w.ball = { x: 60.2, y: 0.72, z: 34, vx: 19.5, vy: -2.2, vz: 0.5, spinY: 0, spinTop: 0 };
      w.flight = { from: w.teams[0][5].id, fromUid: w.teams[0][5].uid, fromNum: w.teams[0][5].num, type: 'pass', s: 0, to: p.id, time: 4.1, ignore: 4.3 };
      const preDef = w.stats.deflect || 0;
      freeContact(w);
      const deflected = (w.stats.deflect || 0) > preDef;
      const lastLog = w.log.at(-1);
      const heavy = Boolean(lastLog?.type === 'trap' && lastLog?.heavy);
      const postSpd = Math.hypot(w.ball.vx, w.ball.vz);
      if (isLow) {
        if (deflected || heavy) lowMis++;
        lowSumSpd += postSpd;
      } else {
        if (deflected || heavy) highMis++;
        highSumSpd += postSpd;
        if (!deflected && w.ball.vy > 0.25) aerialHops++;
      }
    }
  }
  const lowAvgSpd = lowSumSpd / N;
  const highAvgSpd = highSumSpd / N;
  console.log('TEST1_FIRST_TOUCH_CONTROL_OK', {
    lowControlMiscontrols: lowMis,
    highControlMiscontrols: highMis,
    lowAvgPostSpd: +lowAvgSpd.toFixed(2),
    highAvgPostSpd: +highAvgSpd.toFixed(2),
    aerialHops,
  });
  assert(highAvgSpd >= 1.8 && highAvgSpd <= 6.0, `First touch must preserve natural momentum (got ${highAvgSpd.toFixed(2)} m/s)`);
  assert(aerialHops >= N * 0.5, `Aerial receptions must exhibit natural turf hop (got ${aerialHops}/${N})`);
  assert(lowMis > highMis + 25, `Low control(3) must miscontrol/heavy-touch clearly more than elite control(9) (${lowMis} vs ${highMis})`);
}

// 2. Anti-Scrum Ping-Pong Measurement across 20 full matches (baseline before fix: 2.3/match, max 4 flips)
{
  let traps = 0, heavyTraps = 0, deflects = 0, loose = 0, scrums = 0, maxScrumFlips = 0, quickFlips = 0;
  let oneTouches = 0, bigTouches = 0, staggers = 0, totGoals = 0;
  for (let k = 0; k < 20; k++) {
    const w = match(91000 + k * 7, {
      rosters: cfg.rosters, benches: cfg.benches, shapes: cfg.shapes,
      orders: cfg.orders, lanes: cfg.lanes, duties: cfg.duties,
      halfSecs: 120, pauseAtHalftime: false,
    });
    fastFinish(w);
    totGoals += w.score[0] + w.score[1];
    traps += w.stats.trap || 0;
    deflects += w.stats.deflect || 0;
    loose += w.stats.loose || 0;
    oneTouches += w.stats.oneTouch || 0;
    staggers += w.stats.stagger || 0;
    for (const e of w.log) {
      if (e.type === 'trap' && e.heavy) heavyTraps++;
      if (e.type === 'drive' && e.bigTouch) bigTouches++;
    }
    const touches = w.log.filter(e => ['trap', 'won', 'poke', 'loose', 'deflect', 'block', 'intercept'].includes(e.type));
    let i = 0;
    while (i < touches.length) {
      let j = i + 1, flips = 0, prevSide = touches[i].id > 100 ? 1 : 0;
      while (j < touches.length && touches[j].t - touches[j - 1].t < 0.75 && Math.hypot(touches[j].x - touches[i].x, touches[j].z - touches[i].z) < 2.6) {
        const sd = touches[j].id > 100 ? 1 : 0;
        if (touches[j].id && sd !== prevSide) { flips++; prevSide = sd; }
        j++;
      }
      if (flips >= 2) { scrums++; if (flips > maxScrumFlips) maxScrumFlips = flips; i = j; }
      else i++;
    }
    // Count true 2-player back-and-forth ping-pongs (A -> B -> A within 1.2s inside 2.6m)
    const trapsOnly = w.log.filter(e => e.type === 'trap' || e.type === 'poke');
    for (let t = 2; t < trapsOnly.length; t++) {
      const a = trapsOnly[t - 2], b = trapsOnly[t - 1], c = trapsOnly[t];
      if (a.id && b.id && c.id === a.id && (a.id > 100) !== (b.id > 100) && c.t - a.t < 1.2 && Math.hypot(c.x - a.x, c.z - a.z) < 2.6) {
        quickFlips++;
      }
    }
  }
  const scrumsPerMatch = +(scrums / 20).toFixed(2);
  const pingPongsPerMatch = +(quickFlips / 20).toFixed(2);
  const oneTouchPerMatch = +(oneTouches / 20).toFixed(1);
  const heavyPct = +(heavyTraps * 100 / Math.max(1, traps)).toFixed(1);
  console.log('TEST2_ANTI_SCRUM_20MATCH_OK', {
    avgGoals: +(totGoals / 20).toFixed(2),
    trapsPerMatch: +(traps / 20).toFixed(1),
    heavyTouchPct: heavyPct + '%',
    deflectsPerMatch: +(deflects / 20).toFixed(1),
    loosePerMatch: +(loose / 20).toFixed(1),
    scrumsPerMatch,
    maxScrumFlips,
    pingPongsPerMatch,
    oneTouchPerMatch,
    bigTouchesTotal: bigTouches,
    staggersPerMatch: +(staggers / 20).toFixed(1),
  });
  assert(scrumsPerMatch <= 1.25, `Scrums per match must drop sharply from baseline 2.3 (got ${scrumsPerMatch})`);
  assert(maxScrumFlips <= 2, `Max scrum turnover chain must be <= 2 (got ${maxScrumFlips})`);
  assert(pingPongsPerMatch <= 0.15, `Same-pair A->B->A ping-pongs must be near zero <= 0.15/match (got ${pingPongsPerMatch})`);
  assert(oneTouchPerMatch >= 8, `Expected natural one-touch passes/shots >= 8/match (got ${oneTouchPerMatch})`);
  assert(bigTouches >= 15, `Expected natural sprint big-touch dribbles >= 15 across 20 matches (got ${bigTouches})`);
  assert(heavyTraps >= 20, `Expected natural heavy touches on hard balls (got ${heavyTraps})`);
}

// 3. Live-tape animation hook activation: outfield withdraw/shuffle, pivot, openChest, stumble, left-foot dribble
{
  let withdrawFrames = 0, shuffleFrames = 0, pivotFrames = 0, openChestFrames = 0, stumbleFrames = 0, leftDribFrames = 0;
  let outfieldSamples = 0, speedSum = 0, activeRunSamples = 0, sprintSamples = 0, jogSamples = 0, standingSamples = 0;
  for (let k = 0; k < 4; k++) {
    const w = match(92000 + k * 11, {
      rosters: cfg.rosters, benches: cfg.benches, shapes: cfg.shapes,
      orders: cfg.orders, lanes: cfg.lanes, duties: cfg.duties,
      halfSecs: 120, pauseAtHalftime: false,
    });
    const clip = createLiveStream(w);
    while (w.phase !== 'end') {
      if (w.phase === 'interval') { resumeSecondHalf(w); clip.recordFrame(); }
      if (!clip.stepOne() && w.phase !== 'interval') break;
    }
    for (let ts = 0; ts <= clip.duration; ts += 0.25) {
      const f = clip.sample(ts);
      for (const p of Object.values(f.p)) {
        if (p.keeper) continue;
        const spd = p.speed || 0;
        outfieldSamples++;
        speedSum += spd;
        if (spd >= 3.0) activeRunSamples++;
        if (spd >= 5.6) sprintSamples++;
        if (spd >= 1.8 && spd < 4.5) jogSamples++;
        if (spd < 0.8) standingSamples++;
        if ((p.withdraw || 0) > 0.25) withdrawFrames++;
        if (Math.abs(p.shuffle || 0) > 0.25) shuffleFrames++;
        if (p.pivot) pivotFrames++;
        if (Math.abs(p.openChest || 0) > 0.05) openChestFrames++;
        if ((p.stumble || 0) > 0.2) stumbleFrames++;
        if ((p.dribble || 0) > 0.1 && p.dribbleSide === 1) leftDribFrames++;
      }
    }
  }
  const avgOutfieldSpeed = +(speedSum / Math.max(1, outfieldSamples)).toFixed(2);
  const activeRunPct = +(activeRunSamples * 100 / Math.max(1, outfieldSamples)).toFixed(1);
  const sprintPct = +(sprintSamples * 100 / Math.max(1, outfieldSamples)).toFixed(1);
  const jogPct = +(jogSamples * 100 / Math.max(1, outfieldSamples)).toFixed(1);
  const standingPct = +(standingSamples * 100 / Math.max(1, outfieldSamples)).toFixed(1);
  console.log('TEST3_ANIMATION_AND_TEMPO_OK', {
    withdrawFrames, shuffleFrames, pivotFrames, openChestFrames, stumbleFrames, leftDribFrames,
    avgOutfieldSpeed, activeRunPct: `${activeRunPct}%`, sprintPct: `${sprintPct}%`,
    jogPct: `${jogPct}%`, standingPct: `${standingPct}%`,
  });
  assert(withdrawFrames >= 50, `Outfield backpedal withdraw must activate (got ${withdrawFrames})`);
  assert(shuffleFrames >= 50, `Outfield lateral shuffle must activate (got ${shuffleFrames})`);
  assert(pivotFrames >= 30, `Low-speed pivot footwork must activate (got ${pivotFrames})`);
  assert(openChestFrames >= 20, `Reception openChest posture must activate (got ${openChestFrames})`);
  assert(stumbleFrames >= 5, `Duel-loss stagger stumble must activate (got ${stumbleFrames})`);
  assert(leftDribFrames >= 5, `Left-footed players must dribble with left foot (got ${leftDribFrames})`);
  assert(avgOutfieldSpeed >= 3.45, `Premier League avg outfield speed must be energetic (got ${avgOutfieldSpeed} m/s)`);
  assert(activeRunPct >= 55, `Active running (>=3.0 m/s) share must be >=55% (got ${activeRunPct}%)`);
  assert(sprintPct >= 18, `High-intensity sprint (>=5.6 m/s) share must be >=18% (got ${sprintPct}%)`);
  assert(jogPct >= 20, `Alert cruise/jog rhythm band (1.8-4.5 m/s) must remain healthy >=20% (got ${jogPct}%)`);
  assert(standingPct <= 18, `Lazy standing (<0.8 m/s) share must stay <=18% (got ${standingPct}%)`);
}

// 4. V8.4-C.4 Collective Defending, Team Combination Passing & Safe Restart Retention (12 matches)
{
  const restartStats = {};
  let defFrames = 0, leadBehind = 0, multiPressFrames = 0;
  let blockWidthSum = 0, blockLenSum = 0, backMidGapSum = 0, backMidSamples = 0;
  let passesTot = 0, soloCarries = 0, maxCarry = 0;
  const seqPasses = [];

  for (let k = 0; k < 12; k++) {
    const w = match(93000 + k * 13, {
      rosters: cfg.rosters, benches: cfg.benches, shapes: cfg.shapes,
      orders: cfg.orders, lanes: cfg.lanes, duties: cfg.duties,
      halfSecs: 120, pauseAtHalftime: false,
    });
    let prevFlight = null, trackedR = null, curSide = -1, curSeq = 0, lastOwnId = 0, carry = null;
    while (w.phase !== 'end') {
      if (w.phase === 'interval') resumeSecondHalf(w);
      tick(w);
      if (w.phase !== 'open') continue;
      if (w.flight && w.flight !== prevFlight && w.flight.hit?.restart) {
        trackedR = { kind: w.flight.hit.restart, s: w.flight.s, t: w.t };
      }
      if (trackedR && (w.own || (!w.flight && w.t - trackedR.t > 0.1))) {
        const rk = trackedR.kind;
        restartStats[rk] ||= { total: 0, own: 0, opp: 0 };
        restartStats[rk].total++;
        if (w.own) { if (w.own.s === trackedR.s) restartStats[rk].own++; else restartStats[rk].opp++; }
        trackedR = null;
      }
      prevFlight = w.flight;

      if (w.own) {
        if (w.own.s !== curSide) {
          if (curSide >= 0) seqPasses.push(curSeq);
          curSide = w.own.s; curSeq = 0; lastOwnId = w.own.id;
        } else if (w.own.id !== lastOwnId) {
          curSeq++; lastOwnId = w.own.id;
        }
      }
      if (w.own && w.own.i) {
        if (!carry || carry.id !== w.own.id) {
          if (carry && (carry.dist >= 12 || carry.dur >= 2.2)) { soloCarries++; maxCarry = Math.max(maxCarry, carry.dist); }
          carry = { id: w.own.id, t0: w.t, x0: w.own.x, z0: w.own.z, dur: 0, dist: 0 };
        } else {
          carry.dur = w.t - carry.t0;
          carry.dist = len(w.own.x - carry.x0, w.own.z - carry.z0);
        }
      } else if (carry) {
        if (carry.dist >= 12 || carry.dur >= 2.2) { soloCarries++; maxCarry = Math.max(maxCarry, carry.dist); }
        carry = null;
      }

      if (w.n % 5 === 0 && w.own && w.own.i) {
        defFrames++;
        const c = w.own, defS = 1 - c.s, X = depth(w, defS, c.x);
        const defs = w.teams[defS].filter(p => p.i && !p.out);
        const zs = defs.map(p => p.z), xs = defs.map(p => depth(w, defS, p.x));
        blockWidthSum += Math.max(...zs) - Math.min(...zs);
        blockLenSum += Math.max(...xs) - Math.min(...xs);
        const backs = defs.filter(p => p.back).map(p => depth(w, defS, p.x));
        const mids = defs.filter(p => !p.back && !p.front).map(p => depth(w, defS, p.x));
        if (backs.length && mids.length) {
          backMidGapSum += mids.reduce((a, b) => a + b, 0) / mids.length - backs.reduce((a, b) => a + b, 0) / backs.length;
          backMidSamples++;
        }
        if (defs.filter(p => gap(p, c) <= 5.0).length >= 2) multiPressFrames++;
        const lead = defs.filter(p => p.job === 'press').sort((a, b) => gap(a, c) - gap(b, c))[0];
        if (lead && depth(w, defS, lead.x) > X + 1.2) leadBehind++;
      }
    }
    passesTot += w.teamStats[0].passes + w.teamStats[1].passes;
  }

  const avgBlockWidth = +(blockWidthSum / Math.max(1, defFrames)).toFixed(1);
  const avgBlockLen = +(blockLenSum / Math.max(1, defFrames)).toFixed(1);
  const avgBackMidGap = +(backMidGapSum / Math.max(1, backMidSamples)).toFixed(1);
  const multiPressPct = +(multiPressFrames * 100 / Math.max(1, defFrames)).toFixed(1);
  const leadBehindPct = +(leadBehind * 100 / Math.max(1, defFrames)).toFixed(1);
  const passesPerMatch = +(passesTot / 12).toFixed(1);
  const multiPassPct = +(seqPasses.filter(n => n >= 3).length * 100 / Math.max(1, seqPasses.length)).toFixed(1);
  const soloPerMatch = +(soloCarries / 12).toFixed(1);
  const throwRate = restartStats.throw ? +(restartStats.throw.opp * 100 / Math.max(1, restartStats.throw.total)).toFixed(1) : 0;
  const gkRate = restartStats.goalKick ? +(restartStats.goalKick.opp * 100 / Math.max(1, restartStats.goalKick.total)).toFixed(1) : 0;
  const koRate = restartStats.kickoff ? +(restartStats.kickoff.opp * 100 / Math.max(1, restartStats.kickoff.total)).toFixed(1) : 0;

  console.log('TEST4_COLLECTIVE_DEFENSE_AND_RESTARTS_OK', {
    avgBlockWidthM: avgBlockWidth,
    avgBlockLenM: avgBlockLen,
    avgBackMidGapM: avgBackMidGap,
    doubleTeam5mPct: `${multiPressPct}%`,
    leadBehindBallPct: `${leadBehindPct}%`,
    passesPerMatch,
    threePlusPassMovesPct: `${multiPassPct}%`,
    soloCarriesPerMatch: soloPerMatch,
    maxCarryM: +maxCarry.toFixed(1),
    throwTurnoverPct: `${throwRate}%`,
    goalKickTurnoverPct: `${gkRate}%`,
    kickoffTurnoverPct: `${koRate}%`,
  });
  assert(avgBlockWidth <= 32.5, `Collective defending width must stay compact <=32.5m (got ${avgBlockWidth}m)`);
  assert(avgBackMidGap <= 9.5, `Back-to-midfield vertical gap must stay compact <=9.5m (got ${avgBackMidGap}m)`);
  assert(multiPressPct >= 22, `Collective >=2 defenders within 5m must be >=22% (got ${multiPressPct}%)`);
  assert(leadBehindPct <= 21, `Frontal handoff must keep behind-ball lead pressing <=21% (got ${leadBehindPct}%)`);
  assert(passesPerMatch >= 70, `Team passing volume must be >=70/match (got ${passesPerMatch})`);
  assert(multiPassPct >= 11, `>=3-pass team moves must be >=11% (got ${multiPassPct}%)`);
  assert(throwRate <= 12, `Throw-in direct opponent turnover must be <=12% (got ${throwRate}%)`);
  assert(gkRate <= 10, `Goal-kick direct opponent turnover must be <=10% (got ${gkRate}%)`);
  assert(koRate <= 6, `Kickoff direct opponent turnover must be <=6% (got ${koRate}%)`);
}

// 5. V8.4-C.5 Real Football AI: Uncovered Backline Drop, 3-Tier Human Vision Passing, Lateral/GK Build-Up, Box Penetration & 3D Head-Scan
{
  function makeTieredRoster(side) {
    const tiers = [0, 1, 2, 0, 1, 2, 0, 1, 2, 0, 1];
    return Array.from({ length: 11 }, (_, i) => {
      const t = i === 0 ? 1 : (tiers[i] + side) % 3;
      const pass = t === 0 ? 8.8 : t === 1 ? 6.6 : 4.4;
      const ctrl = t === 0 ? 8.3 : t === 1 ? 6.6 : 4.8;
      return {
        uid: `v84c5-${side}-${i}`, num: i + 1, name: `P${i}`,
        attributes: [6.8, 6.5, 7, pass, ctrl, 6.5, 6.5, 6.8, 6.8, 6.5, 6.2, i === 0 ? 7.5 : 1],
        aceSkill: (i === 5 && t === 0) ? 'through_pass' : null,
      };
    });
  }

  let covSum = 0, covN = 0, uncovSum = 0, uncovN = 0, uncovGapSum = 0;
  let centralBreaks = 0, gkBackPasses = 0, gkSweeps = 0, gkRushes = 0, scanFrames = 0;
  let totPasses = 0, instBlind = 0, blindRel100 = 0, fwdP = 0, latP = 0, backP = 0;
  let inBoxShots = 0, outBoxShots = 0;
  const tierStats = {
    elite: { n: 0, ok: 0, hold: 0, ot: 0, inter: 0 },
    regular: { n: 0, ok: 0, hold: 0, ot: 0, inter: 0 },
    rough: { n: 0, ok: 0, hold: 0, ot: 0, inter: 0 },
  };

  const N = 12;
  for (let k = 0; k < N; k++) {
    const w = match(84500 + k * 17, {
      halfSecs: 105, pauseAtHalftime: false,
      rosters: [makeTieredRoster(k % 2), makeTieredRoster((k + 1) % 2)],
      orders: ['balanced', 'balanced'],
    });
    const clip = k === 0 ? createLiveStream(w) : null;
    let lastCBreak = [-10, -10], lastSweep = [-10, -10], lastRush = [-10, -10];
    let logCursor = 0, activePass = null, step = 0;
    const origRel = w.onRelease;
    w.onRelease = (ww, p, a) => {
      if (origRel) origRel(ww, p, a);
      if (a.type === 'pass' && !a.restart && !a.throw) {
        totPasses++;
        const d = dir(ww, p.s);
        const dx = (a.x - p.x) * d, dz = Math.abs(a.z - p.z);
        const angTrap = Math.abs(wrap(bearing(a.x - p.x, a.z - p.z) - (p.trapYaw ?? p.yaw)));
        const angNow = Math.abs(wrap(bearing(a.x - p.x, a.z - p.z) - p.yaw));
        const hold = a.oneTouch ? 0 : Math.max(0, ww.t - (p.since ?? ww.t));
        if (angTrap > 1.745 && hold < 0.45) instBlind++;
        if (angNow > 1.745) blindRel100++;
        if (dx > 5 && dx > dz * 0.65) fwdP++;
        else if (dx < -3.5) backP++;
        else latP++;
        const toP = ww.by[a.to];
        if (toP && !toP.i) gkBackPasses++;
      } else if (a.type === 'shot' && !a.restart) {
        const D = depth(ww, p.s, p.x), u = Math.abs(p.z - 34);
        if ((105 - D) <= 16.5 && u <= 20.16) inBoxShots++;
        else outBoxShots++;
      }
    };
    while (w.phase !== 'end') {
      if (clip) {
        if (w.phase === 'interval') { resumeSecondHalf(w); clip.recordFrame(); }
        else if (!clip.stepOne()) break;
      } else tick(w);
      step++;
      while (logCursor < w.log.length) {
        const e = w.log[logCursor++];
        if (e.type === 'pass' && !e.restart && e.passTier && tierStats[e.passTier]) {
          const ts = tierStats[e.passTier];
          ts.n++; ts.hold += (e.hold || 0); if (e.oneTouch) ts.ot++;
          activePass = { tier: e.passTier, from: e.id, s: e.id > 100 ? 1 : 0 };
        } else if (activePass) {
          if (e.type === 'complete' && e.from === activePass.from) {
            tierStats[activePass.tier].ok++; activePass = null;
          } else if (e.type === 'intercept' && e.from === activePass.from) {
            tierStats[activePass.tier].inter++; activePass = null;
          } else if (['pass', 'shot', 'clear', 'catch', 'save', 'recover', 'foul', 'offside', 'deflect', 'touchline', 'behind'].includes(e.type) && e.id !== activePass.from) {
            if (e.type === 'recover' && (e.id > 100 ? 1 : 0) === activePass.s) tierStats[activePass.tier].ok++;
            activePass = null;
          }
        }
      }
      if (step % 15 === 0 && w.phase === 'open') {
        for (const sd of [0, 1]) {
          const gk = w.teams[sd][0];
          if (gk.job === 'sweep' && w.t - lastSweep[sd] > 4) { gkSweeps++; lastSweep[sd] = w.t; }
          if (gk.job === 'rush' && w.t - lastRush[sd] > 4) { gkRushes++; lastRush[sd] = w.t; }
          if (w.own && w.own.s !== sd) {
            const bX = depth(w, sd, w.ball.x);
            const backs = w.teams[sd].filter(p => p.i && p.back && !p.out);
            if (backs.length && bX > 25 && bX < 80) {
              const avgBack = backs.reduce((a, p) => a + depth(w, sd, p.x), 0) / backs.length;
              let minP = 99;
              for (const p of w.teams[sd]) if (p.i && !p.out && depth(w, sd, p.x) <= bX + 2.2) minP = Math.min(minP, gap(p, w.own));
              const facing = cosine(wrap(bearing(depth(w, sd, 0) - w.own.x, 34 - w.own.z) - w.own.yaw)) > 0.2;
              if (minP > 3.05 && facing) { uncovSum += avgBack; uncovN++; uncovGapSum += (bX - avgBack); }
              else { covSum += avgBack; covN++; }
            }
            if (bX < 28 && Math.abs(w.ball.z - 34) < 13 && w.t - lastCBreak[sd] > 6) {
              const goalSideC = w.teams[sd].filter(p => p.i && !p.out && depth(w, sd, p.x) < bX - 0.5 && Math.abs(p.z - w.ball.z) < 9.5).length;
              if (goalSideC === 0) { centralBreaks++; lastCBreak[sd] = w.t; }
            }
          }
        }
      }
    }
    if (clip) {
      for (let ts = 0; ts <= clip.duration; ts += 0.25) {
        const f = clip.sample(ts);
        for (const p of Object.values(f.p)) if ((p.scanning || 0) > 0.2) scanFrames++;
      }
    }
  }

  const covDepth = +(covSum / Math.max(1, covN)).toFixed(1);
  const uncovDepth = +(uncovSum / Math.max(1, uncovN)).toFixed(1);
  const uncovGap = +(uncovGapSum / Math.max(1, uncovN)).toFixed(1);
  const centralBreaksPM = +(centralBreaks / N).toFixed(2);
  const gkBackPM = +(gkBackPasses / N).toFixed(2);
  const gkActionsPM = +((gkSweeps + gkRushes) / N).toFixed(2);
  const instBlindPct = +(100 * instBlind / Math.max(1, totPasses)).toFixed(1);
  const blindRelPct = +(100 * blindRel100 / Math.max(1, totPasses)).toFixed(1);
  const fwdPct = +(100 * fwdP / Math.max(1, totPasses)).toFixed(1);
  const latPct = +(100 * latP / Math.max(1, totPasses)).toFixed(1);
  const backPct = +(100 * backP / Math.max(1, totPasses)).toFixed(1);
  const inBoxPct = +(100 * inBoxShots / Math.max(1, inBoxShots + outBoxShots)).toFixed(1);
  const eliteOk = +(100 * tierStats.elite.ok / Math.max(1, tierStats.elite.n)).toFixed(1);
  const regOk = +(100 * tierStats.regular.ok / Math.max(1, tierStats.regular.n)).toFixed(1);
  const roughOk = +(100 * tierStats.rough.ok / Math.max(1, tierStats.rough.n)).toFixed(1);
  const eliteHold = +(tierStats.elite.hold / Math.max(1, tierStats.elite.n)).toFixed(2);
  const regHold = +(tierStats.regular.hold / Math.max(1, tierStats.regular.n)).toFixed(2);
  const roughHold = +(tierStats.rough.hold / Math.max(1, tierStats.rough.n)).toFixed(2);
  const roughInter = +(100 * tierStats.rough.inter / Math.max(1, tierStats.rough.n)).toFixed(1);
  const eliteInter = +(100 * tierStats.elite.inter / Math.max(1, tierStats.elite.n)).toFixed(1);

  console.log('TEST5_V84C5_REAL_FOOTBALL_AI_OK', {
    covDepthM: covDepth,
    uncovDepthM: uncovDepth,
    uncovBehindBallGapM: uncovGap,
    centralBreakawaysPerMatch: centralBreaksPM,
    instBlindPassPct: `${instBlindPct}%`,
    blindAtReleasePct: `${blindRelPct}%`,
    passDir: `${fwdPct}% / ${latPct}% / ${backPct}%`,
    gkBackPassesPerMatch: gkBackPM,
    gkSweeperActionsPerMatch: gkActionsPM,
    inBoxShotPct: `${inBoxPct}%`,
    scanAnimFrames1Match: scanFrames,
    tierPassOk: { elite: `${eliteOk}%`, regular: `${regOk}%`, rough: `${roughOk}%` },
    tierAvgHoldS: { elite: eliteHold, regular: regHold, rough: roughHold },
    tierInterPct: { elite: `${eliteInter}%`, rough: `${roughInter}%` },
  });

  assert(uncovDepth <= 39.5, `Uncovered backline must drop deep <=39.5m (was 43.9m, got ${uncovDepth}m)`);
  assert(uncovGap >= 12.5, `Uncovered backline must hold >=12.5m behind ball (was 8.4m, got ${uncovGap}m)`);
  assert(centralBreaksPM <= 1.2, `Central 1v1 breakaways must be <=1.2/match (got ${centralBreaksPM})`);
  assert(blindRelPct <= 2.0, `Blind >100deg pass at release must be near 0% (got ${blindRelPct}%)`);
  assert(instBlindPct <= 14.0, `Instant no-look <0.45s blind passes must be <=14% (got ${instBlindPct}%)`);
  assert(fwdPct <= 54.0 && latPct >= 28.0, `Pass mix must balance forward/lateral circulation (got ${fwdPct}%/${latPct}%/${backPct}%)`);
  assert(gkBackPM >= 0.8, `CB-to-GK back-pass build-up valve must activate >=0.8/match (was 0.0, got ${gkBackPM})`);
  assert(gkActionsPM >= 1.0, `Sweeper-keeper rush/sweep must activate >=1.0/match (got ${gkActionsPM})`);
  assert(inBoxPct >= 54.0, `Shot selection must prioritize inside penalty box >=54% (was 41.6%, got ${inBoxPct}%)`);
  assert(scanFrames >= 25, `3D head-lift scanning animation frames must activate >=25/match (got ${scanFrames})`);
  assert(eliteOk >= roughOk + 6.0, `Elite pass accuracy must clearly beat Rough (${eliteOk}% vs ${roughOk}%)`);
  assert(roughHold >= eliteHold + 0.18, `Rough passers must visibly take longer to control/aim than Elite (${roughHold}s vs ${eliteHold}s)`);
}

// 6. V8.4-C.6 Rendering Hardening (Zero Bone-NaN & Mobile 2nd-Half Protection), No Sustained Crab-Running, Natural Turf Friction, GK Carry & Passing Hesitation
{
  // 6a. Real turf rolling friction curve
  function rollStop(v0) {
    const b = { x: 0, z: 34, y: R, vx: v0, vz: 0, vy: 0, spinY: 0, spinTop: 0 };
    let t = 0;
    while (len(b.vx, b.vz) > 0.05 && t < 20) { roll(b); t += DT; }
    return { dist: +b.x.toFixed(1), t: +t.toFixed(2) };
  }
  const d12 = rollStop(12), d20 = rollStop(20);
  assert(d12.dist >= 13.5 && d12.dist <= 19.5, `12 m/s turf roll must stop in [13.5, 19.5]m (V8.4-C.10 U3 grass drag, got ${d12.dist}m)`);
  assert(d20.dist >= 33 && d20.dist <= 46, `20 m/s turf roll must stop in [33, 46]m (V8.4-C.10 U3 grass drag, got ${d20.dist}m)`);

  // 6b. Headless Three.js bone-NaN & mobile GPU rendering hardening audit across full 2-half matches (including halftime resume!)
  const noop = () => {};
  const mockCtx = {
    scale: noop, fillRect: noop, save: noop, restore: noop, translate: noop,
    fillText: noop, beginPath: noop, moveTo: noop, lineTo: noop, quadraticCurveTo: noop,
    closePath: noop, fill: noop, stroke: noop,
    getImageData: (x, y, w, h) => ({ data: new Uint8ClampedArray(Math.max(1, w * h * 4)) }),
  };
  const prevDoc = globalThis.document;
  globalThis.document = {
    createElement: () => ({ width: 0, height: 0, getContext: () => mockCtx }),
  };
  let boneNaNs = 0, missingPlayers = 0, scanChestFrames = 0;
  let kitCtx;
  try {
    kitCtx = createKitContext(cfg.kits, [
      [...cfg.rosters[0], ...cfg.benches[0]],
      [...cfg.rosters[1], ...cfg.benches[1]],
    ]);
    assert(kitCtx.atlas.isDataTexture === true, 'Kit atlas must be CPU-backed DataTexture (immune to mobile CanvasTexture purge)');
    assert(kitCtx.bodyMat.alphaTest === 0 && kitCtx.bodyMat.map === null, 'Player body material must be solid vertex-color with zero alphaTest');
    assert(kitCtx.printMat.alphaTest > 0, 'Player decal material must remain alpha-tested for jersey prints only');

    const scene = new T.Scene();
    const actors = new Map();
    for (let mIdx = 0; mIdx < 2; mIdx++) {
      const w = match(96100 + mIdx * 37, {
        rosters: cfg.rosters, benches: cfg.benches, shapes: cfg.shapes,
        orders: cfg.orders, lanes: cfg.lanes, duties: cfg.duties,
        halfSecs: 105, pauseAtHalftime: true,
      });
      const clip = createLiveStream(w);
      while (w.phase !== 'interval' && w.phase !== 'end') clip.stepOne();
      if (w.phase === 'interval') {
        resumeSecondHalf(w);
        clip.recordFrame();
        while (w.phase !== 'end') clip.stepOne();
      }
      for (let ts = 0; ts <= clip.duration; ts += 0.1) {
        const f = clip.sample(ts);
        for (const id of clip.ids) {
          const p = f.p[id];
          if (!p) { missingPlayers++; continue; }
          if (Math.abs(p.scanChest || 0) > 0.08) scanChestFrames++;
          let actor = actors.get(id);
          if (!actor) {
            actor = make3DPlayer(id, scene, p.keeper, kitCtx, p);
            actors.set(id, actor);
          }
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
  } finally {
    globalThis.document = prevDoc;
  }
  const match3dSrc = fs.readFileSync(new URL('../../src/game/match3d/match3d.js', import.meta.url), 'utf8');
  assert(match3dSrc.includes('webglcontextlost') && match3dSrc.includes('webglcontextrestored'), 'match3d.js must handle WebGL context loss/restore');
  assert(match3dSrc.includes('actor.mesh?.geometry?.dispose'), 'match3d.js must dispose replaced actor geometry');
  assert(boneNaNs === 0, `Three.js skeleton must produce 0 NaN bones across full 2-half matches (was 1723, got ${boneNaNs})`);
  assert(missingPlayers === 0, `Zero non-dismissed players may disappear from sampled frames (got ${missingPlayers})`);
  assert(scanChestFrames >= 20, `3D shoulder-check scanChest animation must activate >=20 frames (got ${scanChestFrames})`);

  // 6c. 10-match crab-running, GK carry-in-hands/clearance safety & passing hesitation audit
  let movF = 0, crabF = 0, gkCatch = 0, gkCarrySum = 0, gkCatchClose = 0, gkOpen = 0, gkOpenClose = 0, gkRestarts = 0, gkRestartInt = 0;
  let openPasses = 0, hesScans = 0;
  const streaks = [], holds = [];
  for (let i = 0; i < 10; i++) {
    const fx2 = wk.games[i % wk.games.length];
    const cfg2 = prepareCareerMatch3D(s, wk, fx2);
    const w = match(96401 + i * 71, {
      rosters: cfg2.rosters, benches: cfg2.benches, shapes: cfg2.shapes,
      orders: cfg2.orders, lanes: cfg2.lanes, duties: cfg2.duties,
      halfSecs: 105, pauseAtHalftime: false,
    });
    const curS = new Map(), catchStart = new Map();
    while (w.phase !== 'end') {
      if (w.phase === 'interval') resumeSecondHalf(w);
      tick(w);
      if (w.phase !== 'open') continue;
      for (const p of w.players) {
        if (p.out || !p.i) continue;
        const spd = len(p.vx, p.vz);
        if (spd > 1.35) {
          movF++;
          if (Math.abs(wrap(p.yaw - bearing(p.vx, p.vz))) > 0.72) {
            crabF++;
            curS.set(p.id, (curS.get(p.id) || 0) + 1);
          } else {
            const st = curS.get(p.id) || 0;
            if (st > 0) { streaks.push(st * DT); curS.set(p.id, 0); }
          }
        } else {
          const st = curS.get(p.id) || 0;
          if (st > 0) { streaks.push(st * DT); curS.set(p.id, 0); }
        }
      }
      for (const g of [w.teams[0][0], w.teams[1][0]]) {
        if (g.hands > w.t && !catchStart.has(g.id)) catchStart.set(g.id, { x: g.x, z: g.z, maxD: 0 });
        if (catchStart.has(g.id)) {
          const c = catchStart.get(g.id);
          c.maxD = Math.max(c.maxD, gap(g, c));
          if (g.hands <= w.t) { gkCatch++; gkCarrySum += c.maxD; catchStart.delete(g.id); }
        }
      }
    }
    for (let k = 0; k < w.log.length; k++) {
      const e = w.log[k];
      if (e.type === 'scan' && e.hesitate) hesScans++;
      if (e.type === 'pass' && !e.restart) {
        openPasses++;
        if (typeof e.hold === 'number') holds.push(e.hold);
      }
      const isGk = e.id === 1 || e.id === 101;
      if (isGk && (e.type === 'pass' || e.type === 'clear')) {
        const nextEv = w.log.slice(k + 1, k + 8).find(x =>
          (x.type === 'intercept' || x.type === 'block' || x.type === 'deflect' || x.type === 'trap')
          && x.t - e.t < 1.2 && Math.floor(x.id / 100) !== Math.floor(e.id / 100)
        );
        const closeHit = Boolean(nextEv && len(nextEv.x - e.x, nextEv.z - e.z) < 9.5);
        if (e.restart === 'goalKick') { gkRestarts++; if (closeHit) gkRestartInt++; }
        else {
          const prevCatch = w.log.slice(Math.max(0, k - 8), k).reverse().find(x => x.type === 'catch' && x.id === e.id && e.t - x.t < 5.5);
          if (prevCatch) { if (closeHit) gkCatchClose++; }
          else { gkOpen++; if (closeHit) gkOpenClose++; }
        }
      }
    }
  }
  streaks.sort((a, b) => a - b);
  holds.sort((a, b) => a - b);
  const crabPct = +(100 * crabF / Math.max(1, movF)).toFixed(2);
  const crabP90 = streaks.length ? +streaks[Math.min(streaks.length - 1, Math.floor(streaks.length * 0.9))].toFixed(2) : 0;
  const crabP99 = streaks.length ? +streaks[Math.min(streaks.length - 1, Math.floor(streaks.length * 0.99))].toFixed(2) : 0;
  const avgGkCarry = +(gkCarrySum / Math.max(1, gkCatch)).toFixed(2);
  const holdP50 = holds.length ? +holds[Math.floor(holds.length * 0.5)].toFixed(2) : 0;
  const hesPerMatch = +(hesScans / 10).toFixed(1);

  console.log('TEST6_V84C6_REALISM_AND_RENDER_OK', {
    boneNaNs,
    missingPlayers,
    scanChestFrames,
    turfRoll12m: d12.dist,
    turfRoll20m: d20.dist,
    crabPct: `${crabPct}%`,
    crabP90s: crabP90,
    crabP99s: crabP99,
    gkCatch,
    avgGkCarryM: avgGkCarry,
    gkCatchClose,
    gkOpen,
    gkOpenClose,
    gkRestarts,
    gkRestartInt,
    holdP50s: holdP50,
    hesitateScansPerMatch: hesPerMatch,
  });

  assert(crabPct <= 1.8, `Crab-running frame share must be <=1.8% (was 5.4%, got ${crabPct}%)`);
  assert(crabP90 <= 0.35, `Crab-running p90 duration must be <=0.35s (got ${crabP90}s)`);
  assert(crabP99 <= 0.72, `Crab-running p99 duration must be <=0.72s (got ${crabP99}s)`);
  if (gkCatch > 0) assert(avgGkCarry >= 2.0, `GK must actively carry ball in hands >=2.0m (was 0.26m, got ${avgGkCarry}m)`);
  assert(gkCatchClose === 0, `GK catch distribution must have 0 close blocked kicks (got ${gkCatchClose})`);
  assert(gkRestartInt === 0, `GK goal kicks must have 0 close interceptions (got ${gkRestartInt})`);
  assert(gkOpenClose <= Math.max(2, Math.ceil(gkOpen * 0.06)), `GK open-play close blocks too high (${gkOpenClose}/${gkOpen})`);
  assert(holdP50 >= 0.70, `Median open-play pass hold must reflect visible observation >=0.70s (got ${holdP50}s)`);
  assert(hesPerMatch >= 5.0, `Human double-look hesitation scans must activate >=5/match (got ${hesPerMatch})`);
}

// 7. V8.4-C.6.1 Cross-Device WebGL Hardening: 100% POT textures, Tablet/Safe LOD, 0 lite bone NaNs & self-healing guards
{
  const prevDoc = globalThis.document;
  const makeFakeCtx = (c) => new Proxy({
    canvas: c,
    createLinearGradient: () => ({ addColorStop() {} }),
    createRadialGradient: () => ({ addColorStop() {} }),
    createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4), width: w, height: h }),
    getImageData: (x, y, rw, rh) => ({ data: new Uint8ClampedArray(rw * rh * 4), width: rw, height: rh }),
    measureText: (txt) => ({ width: String(txt).length * 8 }),
  }, { get(t, k) { return k in t ? t[k] : () => {}; } });
  globalThis.document = {
    createElement: () => {
      const c = { width: 512, height: 512 };
      c.getContext = () => makeFakeCtx(c);
      return c;
    },
  };
  const isPot = n => n > 0 && (n & (n - 1)) === 0;
  const tierReport = {};
  let liteBoneNaNs = 0;
  try {
    for (const [tierName, opts] of [
      ['desktop', { lite: false, atlasSize: 1024, noShadow: false }],
      ['tablet',  { lite: true,  atlasSize: 1024, noShadow: false }],
      ['safe',    { lite: true,  atlasSize: 512,  noShadow: true  }],
    ]) {
      const scene = new T.Scene();
      stadium(scene, { openCameraBay: true, lite: opts.lite });
      const vfx = createMatchVFX(scene);
      const kitCtx = createKitContext(cfg.kits, [
        [...cfg.rosters[0], ...cfg.benches[0]],
        [...cfg.rosters[1], ...cfg.benches[1]],
      ], opts);
      const actors = [];
      for (let i = 1; i <= 11; i++) {
        actors.push(make3DPlayer(i, scene, i === 1, kitCtx, { uid: cfg.rosters[0][i - 1]?.uid || `h${i}`, isCaptain: i === 2 }));
        actors.push(make3DPlayer(100 + i, scene, i === 1, kitCtx, { uid: cfg.rosters[1][i - 1]?.uid || `a${i}`, isCaptain: i === 2 }));
      }
      if (tierName === 'tablet') {
        // Verify lite LOD skeleton has 0 bone NaNs across a full 2-half match
        const w = match(96901, {
          rosters: cfg.rosters, benches: cfg.benches, shapes: cfg.shapes,
          orders: cfg.orders, lanes: cfg.lanes, duties: cfg.duties,
          halfSecs: 90, pauseAtHalftime: true,
        });
        const clip = createLiveStream(w);
        while (w.phase !== 'interval' && w.phase !== 'end') clip.stepOne();
        if (w.phase === 'interval') { resumeSecondHalf(w); clip.recordFrame(); while (w.phase !== 'end') clip.stepOne(); }
        for (let ts = 0; ts <= clip.duration; ts += 0.25) {
          const f = clip.sample(ts);
          for (let ai = 0; ai < clip.ids.length && ai < actors.length; ai++) {
            const p = f.p[clip.ids[ai]];
            if (!p) continue;
            actors[ai].pose(p, f.poseTime ?? ts);
            for (const bone of actors[ai].mesh.skeleton.bones) {
              const bp = bone.position, br = bone.rotation;
              if (!Number.isFinite(bp.x) || !Number.isFinite(bp.y) || !Number.isFinite(bp.z)
                || !Number.isFinite(br.x) || !Number.isFinite(br.y) || !Number.isFinite(br.z)) {
                liteBoneNaNs++;
              }
            }
          }
        }
      }
      const texSet = new Set([kitCtx.atlas]);
      let tris = 0, shadowTris = 0;
      scene.traverse(o => {
        if (!o.isMesh) return;
        const g = o.geometry;
        const t = (g.index ? g.index.count / 3 : g.attributes.position.count / 3) * (o.isInstancedMesh ? o.count : 1);
        tris += t;
        if (o.castShadow) shadowTris += t;
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of mats) {
          if (m?.map) texSet.add(m.map);
          if (m?.userData?.extraTextures) for (const et of m.userData.extraTextures) texSet.add(et);
        }
      });
      let texMB = 0, npot = 0;
      for (const tex of texSet) {
        const w = tex.image?.width || 0, h = tex.image?.height || 0;
        if (!isPot(w) || !isPot(h)) npot++;
        texMB += (w * h * 4 * (tex.generateMipmaps ? 1.333 : 1)) / (1024 * 1024);
      }
      vfx.dispose();
      tierReport[tierName] = {
        tris: Math.round(tris),
        shadowTris: Math.round(shadowTris),
        totalPassTris: Math.round(tris + shadowTris),
        texCount: texSet.size,
        texMB: +texMB.toFixed(2),
        npot,
      };
    }
  } finally {
    globalThis.document = prevDoc;
  }
  const match3dSrc = fs.readFileSync(new URL('../../src/game/match3d/match3d.js', import.meta.url), 'utf8');
  const match3dHtml = fs.readFileSync(new URL('../../src/game/match3d/match3d.html', import.meta.url), 'utf8');
  assert(match3dSrc.includes('detectInitialTier') && match3dSrc.includes('inspectGpuInfo'), 'match3d.js must perform device & GPU tier detection');
  assert(match3dSrc.includes('createFallback2DRenderer') && match3dSrc.includes('createStageRenderer'), 'match3d.js must include self-healing 2D broadcast fallback');
  assert(match3dSrc.includes('BroadcastChannel') && match3dSrc.includes('pagehide') && match3dSrc.includes('deferredRebuild'), 'match3d.js must guard multi-tab GPU contention and dispose on pagehide');
  assert(match3dSrc.includes('setPixelRatio(1)') && match3dSrc.includes('stencil: false'), 'match3d.js must pin pixelRatio=1 and disable stencil buffer');
  assert(match3dHtml.includes('id="pitch2d"'), 'match3d.html must include #pitch2d fallback canvas');
  assert(tierReport.desktop.npot === 0 && tierReport.tablet.npot === 0 && tierReport.safe.npot === 0, `All tiers must have 0 NPOT textures (got ${JSON.stringify(tierReport)})`);
  assert(tierReport.tablet.texMB <= 13.0, `Tablet texture VRAM must be <=13MB (got ${tierReport.tablet.texMB}MB)`);
  assert(tierReport.tablet.totalPassTris <= tierReport.desktop.totalPassTris * 0.5, `Tablet total triangles must cut >=50% vs desktop (${tierReport.tablet.totalPassTris} vs ${tierReport.desktop.totalPassTris})`);
  assert(tierReport.safe.shadowTris === 0 && tierReport.safe.texMB <= 9.0, `Safe tier must disable shadows and keep VRAM <=9MB (got ${JSON.stringify(tierReport.safe)})`);
  assert(liteBoneNaNs === 0, `Lite LOD player skeleton must have 0 NaN bones (got ${liteBoneNaNs})`);
  console.log('TEST7_CROSS_DEVICE_RENDER_HARDENING_OK', { ...tierReport, liteBoneNaNs });
}

// 8. V8.4-C.7 Real Off-Ball Positioning, 4-Min Match Stats Realism & 90-Min Stamina Curve
{
  const N8 = 20, SP8 = 8;
  let shots = 0, saves = 0, corners = 0, goals = 0, passes = 0, passesOk = 0, inBox = 0, outBox = 0;
  const htAllE = [], htFwdE = [], ftAllE = [];
  let spFrames = 0, bankUnder5 = 0, attWidthSum = 0, wideBallF = 0, weakSide22 = 0;
  let deepFtF = 0, deepFtBoxSum = 0, steadySteps = 0, steadyRev = 0, steadyFlip = 0;
  const bankGaps = [], cbStaggers = [];

  for (let i = 0; i < N8; i++) {
    const fx8 = wk.games[i % wk.games.length];
    const cfg8 = prepareCareerMatch3D(s, wk, fx8);
    const w = match(98701 + i * 41, {
      rosters: cfg8.rosters, benches: cfg8.benches, shapes: cfg8.shapes,
      orders: cfg8.orders, lanes: cfg8.lanes, duties: cfg8.duties,
      halfSecs: 120, pauseAtHalftime: true,
    });
    const trackSp = i < SP8;
    const prevAng = new Map(), prevJob = new Map();
    let prevPoss = -1, prevOwnId = -1, possStartT = 0, capturedHT = false, step = 0;
    while (w.phase !== 'end') {
      if (w.phase === 'interval') {
        if (!capturedHT) {
          capturedHT = true;
          for (const p of w.players) {
            if (!p.i || p.out) continue;
            htAllE.push(p.energy);
            if (p.front) htFwdE.push(p.energy);
          }
        }
        resumeSecondHalf(w);
        prevPoss = -1; prevOwnId = -1;
      }
      tick(w);
      step++;
      if (!trackSp || step % 10 !== 0) continue;
      if (w.phase !== 'open' || !w.own) { prevPoss = -1; prevOwnId = -1; continue; }
      const attS = w.own.s, defS = 1 - attS, b = w.ball;
      const ballAttX = depth(w, attS, b.x);
      const attOut = w.teams[attS].filter(p => p.i && !p.out);
      const defOut = w.teams[defS].filter(p => p.i && !p.out);
      if (prevPoss !== attS) possStartT = w.t;
      spFrames++;
      const defBacks = defOut.filter(p => p.back), defCbs = defBacks.filter(p => !p.wide);
      const defMids = defOut.filter(p => !p.back && !p.front);
      if (defBacks.length && defMids.length) {
        const bAvg = defBacks.reduce((a, p) => a + depth(w, defS, p.x), 0) / defBacks.length;
        const mAvg = defMids.reduce((a, p) => a + depth(w, defS, p.x), 0) / defMids.length;
        const bg = mAvg - bAvg;
        bankGaps.push(bg);
        if (bg < 5.0) bankUnder5++;
      }
      if (defCbs.length >= 2) {
        const cbd = defCbs.map(p => depth(w, defS, p.x));
        cbStaggers.push(Math.max(...cbd) - Math.min(...cbd));
      }
      const attZs = attOut.map(p => p.z);
      attWidthSum += Math.max(...attZs) - Math.min(...attZs);
      if (Math.abs(b.z - 34) > 16) {
        wideBallF++;
        const bs = Math.sign(b.z - 34);
        if (attOut.some(p => p !== w.own && (p.z - 34) * bs < 0 && Math.abs(p.z - 34) >= 22)) weakSide22++;
      }
      if (ballAttX > 76) {
        deepFtF++;
        deepFtBoxSum += attOut.filter(p => p !== w.own && depth(w, attS, p.x) > 88.5 && Math.abs(p.z - 34) < 20.16).length;
      }
      if (prevPoss === attS && prevOwnId === w.own.id && (w.t - possStartT) >= 0.45) {
        steadySteps++;
        for (const p of w.players) {
          if (!p.i || p.out || p === w.own) continue;
          const pj = prevJob.get(p.id);
          if (pj && pj !== p.job) steadyFlip++;
          const dx = p.tx - p.x, dz = p.tz - p.z;
          const ang = len(dx, dz) > 1.2 ? Math.atan2(dz, dx) : null;
          const pa = prevAng.get(p.id);
          if (ang != null && pa != null && len(p.vx, p.vz) > 2.2) {
            let diff = Math.abs(ang - pa);
            if (diff > Math.PI) diff = 2 * Math.PI - diff;
            if (diff > 110 * Math.PI / 180) steadyRev++;
          }
        }
      }
      for (const p of w.players) {
        if (!p.i || p.out) continue;
        const dx = p.tx - p.x, dz = p.tz - p.z;
        prevAng.set(p.id, len(dx, dz) > 1.2 ? Math.atan2(dz, dx) : null);
        prevJob.set(p.id, p.job);
      }
      prevPoss = attS; prevOwnId = w.own.id;
    }
    const s0 = w.teamStats[0], s1 = w.teamStats[1];
    shots += s0.shots + s1.shots;
    saves += s0.saves + s1.saves;
    corners += s0.corners + s1.corners;
    goals += w.score[0] + w.score[1];
    passes += s0.passes + s1.passes;
    passesOk += s0.passesOk + s1.passesOk;
    for (const e of w.log) {
      if (e.type === 'shot' && !e.restart) {
        if (Math.min(e.x, 105 - e.x) <= 16.5 && Math.abs(e.z - 34) <= 20.16) inBox++;
        else outBox++;
      }
    }
    for (const p of w.players) if (p.i && !p.out) ftAllE.push(p.energy);
  }
  const med = arr => { const a = arr.slice().sort((x, y) => x - y); return a.length ? a[Math.floor(a.length * 0.5)] : 0; };
  const avgA = arr => arr.reduce((a, v) => a + v, 0) / Math.max(1, arr.length);
  const avgShots = +(shots / N8).toFixed(2);
  const avgSaves = +(saves / N8).toFixed(2);
  const avgCorners = +(corners / N8).toFixed(2);
  const avgGoals = +(goals / N8).toFixed(2);
  const goalPerShotPct = +(100 * goals / Math.max(1, shots)).toFixed(1);
  const inBoxPct8 = +(100 * inBox / Math.max(1, inBox + outBox)).toFixed(1);
  const passAccPct8 = +(100 * passesOk / Math.max(1, passes)).toFixed(1);
  const htAvgE = +(100 * avgA(htAllE)).toFixed(1);
  const htFwdMinE = +(100 * Math.min(...htFwdE)).toFixed(1);
  const ftAvgE = +(100 * avgA(ftAllE)).toFixed(1);
  const bankGapMed = +med(bankGaps).toFixed(2);
  const bankUnder5Pct = +(100 * bankUnder5 / Math.max(1, bankGaps.length)).toFixed(1);
  const cbStaggerMed = +med(cbStaggers).toFixed(2);
  const attWidthM = +(attWidthSum / Math.max(1, spFrames)).toFixed(1);
  const weakSide22Pct = +(100 * weakSide22 / Math.max(1, wideBallF)).toFixed(1);
  const deepFtBoxAvg = +(deepFtBoxSum / Math.max(1, deepFtF)).toFixed(2);
  const steadyMins = SP8 * 4;
  const steadyRevPM = +(steadyRev / steadyMins).toFixed(1);
  const steadyFlipPM = +(steadyFlip / steadyMins).toFixed(1);

  console.log('TEST8_V84C7_POSITIONING_AND_STATS_OK', {
    avgShots, avgSaves, avgCorners, avgGoals,
    goalPerShotPct: `${goalPerShotPct}%`,
    inBoxShotPct: `${inBoxPct8}%`,
    passAccPct: `${passAccPct8}%`,
    staminaPct: { htAvg: htAvgE, htFwdMin: htFwdMinE, ftAvg: ftAvgE },
    spatial: {
      bankGapMedM: bankGapMed,
      bankUnder5Pct: `${bankUnder5Pct}%`,
      cbStaggerMedM: cbStaggerMed,
      attWidthM,
      weakSide22Pct: `${weakSide22Pct}%`,
      deepFt76BoxAvg: deepFtBoxAvg,
      steadyRevPerMin: steadyRevPM,
      steadyFlipPerMin: steadyFlipPM,
    },
  });

  assert(avgShots >= 9.5 && avgShots <= 14.5, `4-min combined shots must be in [9.5, 14.5] (got ${avgShots})`);
  assert(avgSaves >= 3.0 && avgSaves <= 5.5, `4-min combined saves must be in [3.0, 5.5] (got ${avgSaves})`);
  assert(avgCorners >= 3.0 && avgCorners <= 5.5, `4-min combined corners must be in [3.0, 5.5] (got ${avgCorners})`);
  assert(avgGoals >= 1.85 && avgGoals <= 2.95, `4-min combined goals must be in [1.85, 2.95] (got ${avgGoals})`);
  assert(goalPerShotPct >= 15.0 && goalPerShotPct <= 24.5, `Goal conversion must stay realistic [15%, 24.5%] (got ${goalPerShotPct}%)`);
  assert(inBoxPct8 >= 54.0, `Career in-box shot share must be >=54% (got ${inBoxPct8}%)`);
  assert(passAccPct8 >= 80.0 && passAccPct8 <= 90.0, `Career pass accuracy must sit in [80%, 90%] (got ${passAccPct8}%)`);
  assert(htAvgE >= 75.0 && htAvgE <= 85.0 && htFwdMinE >= 64.0, `Halftime stamina must be realistic [75-85%] with FWD_min>=64% (got ${htAvgE}%, min ${htFwdMinE}%)`);
  assert(ftAvgE >= 50.0 && ftAvgE <= 66.0 && ftAvgE <= htAvgE - 12.0, `Fulltime stamina must drop authentically to [50-66%] (got ${ftAvgE}% vs HT ${htAvgE}%)`);
  assert(bankGapMed >= 7.0 && bankGapMed <= 10.5 && bankUnder5Pct <= 27.5, `Two-bank defensive gap must stay distinct (got med ${bankGapMed}m, <5m ${bankUnder5Pct}%)`);
  assert(cbStaggerMed <= 2.2, `Center-back pair must hold flat line <=2.2m (got ${cbStaggerMed}m)`);
  assert(attWidthM >= 45.5 && weakSide22Pct >= 48.0, `Attacking shape must hold width >=45.5m & weak-side >=48% (got ${attWidthM}m, ${weakSide22Pct}%)`);
  assert(deepFtBoxAvg >= 1.0, `Deep final-third (x>76) must average >=1.0 box runners (got ${deepFtBoxAvg})`);
  assert(steadyRevPM <= 22.0 && steadyFlipPM <= 68.0, `Off-ball hysteresis must cut steady reversals <=22/m & job flips <=68/m (got ${steadyRevPM}, ${steadyFlipPM})`);
}

console.log('ALL_V84C2_BALL_FEEL_CHECKS_PASSED');
