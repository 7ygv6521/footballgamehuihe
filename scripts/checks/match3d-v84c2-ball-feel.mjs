import assert from 'node:assert/strict';
import { createSeason, currentWeek } from '../../src/game/competition/season.js';
import { answer, waiting } from '../../src/game/competition/calendar.js';
import { prepareCareerMatch3D } from '../../src/game/match3d/career-bridge.js';
import { match, tick, fastFinish, resumeSecondHalf } from '../../src/game/match3d/sim/rules.mjs';
import { gap, len, depth } from '../../src/game/match3d/sim/world.mjs';
import { gain } from '../../src/game/match3d/sim/onball.mjs';
import { freeContact } from '../../src/game/match3d/sim/contest.mjs';
import { createLiveStream } from '../../src/game/match3d/live-tape.js';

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

console.log('ALL_V84C2_BALL_FEEL_CHECKS_PASSED');
