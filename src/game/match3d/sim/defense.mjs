import { bearing, topSpeed, gap, dir, depth, clamp, pos, obeyFactor, wrap, cosine } from './world.mjs';
import { go, read } from './support.mjs';

export function arrival(p, q) {
  const g = gap(p, q), r = Math.max(g, 0.001);
  const v = clamp((p.vx * (q.x - p.x) + p.vz * (q.z - p.z)) / r, -5, 8);
  return g / (0.918 * topSpeed(p)) + Math.min(0.46, g * 0.29) * clamp(1 - v * 0.138, 0, 1.9);
}

export function defend(w, s) {
  const b = w.ball, d = dir(w, s), X = depth(w, s, b.x), z = b.z;
  const goal = pos(w, s, 0, 34);
  const players = w.teams[s].filter(p => p.i && !p.out && p.lock <= w.t);
  if (!players.length) return;
  const order = w.orders?.[s] || 'balanced';
  const highPress = order === 'attack';
  const possPress = order === 'possession';
  const counterBlock = order === 'counter';
  const lowBlock = order === 'defend';

  // Persistent defensive role hysteresis (resets cleanly whenever ball carrier or possession side changes)
  w.defLocks ||= [{}, {}];
  const lock = w.defLocks[s];
  const curCarrierKey = w.own ? `${w.own.s}:${w.own.id}` : `free:${w.flight?.s ?? -1}`;
  if (lock.carrierKey !== curCarrierKey) {
    lock.carrierKey = curCarrierKey;
    lock.leadUntil = 0;
    lock.secondUntil = 0;
    lock.coverUntil = 0;
    lock.cover2Until = 0;
  }

  const threat = w.own || b;
  const seen = { x: clamp(b.x + threat.vx * 0.22, 0.5, 104.5), z: clamp(b.z + threat.vz * 0.22, 0.6, 67.4) };
  const seenX = depth(w, s, seen.x);

  // Real-time vertical anchor: never let a lagging w.center strand midfielders upfield during transitions!
  const pivot = depth(w, s, w.center?.x ?? b.x);
  const anchorX = Math.min(X, pivot * 0.35 + X * 0.65);

  // Authentic Defensive Line Principle (Ball Covered vs Uncovered + Deepest Threatening Runner):
  // If opponent carrier has time/space (>3.05m) AND faces our goal, back line MUST DROP to protect depth against through-balls!
  let ballPressure = 99;
  for (const p of players) {
    if (depth(w, s, p.x) <= X + 2.2) {
      const dist = gap(p, threat);
      if (dist < ballPressure) ballPressure = dist;
    }
  }
  const carrierFacingGoal = w.own
    ? cosine(wrap(bearing(goal.x - w.own.x, 34 - w.own.z) - w.own.yaw)) > 0.20
    : true;
  const ballUncovered = (ballPressure > 3.05 && carrierFacingGoal) || !w.own;

  // Track opposing attackers threatening to run in behind the defensive line (deep 0.88s projection inside own half <44m!)
  let deepestThreatX = 99;
  for (const opp of w.teams[1 - s]) {
    if (!opp.i || opp.out || opp === w.own) continue;
    const runAtGoal = Math.max(0, -opp.vx * d);
    const ownHalfRun = depth(w, s, opp.x) < 44;
    const projX = depth(w, s, opp.x + opp.vx * (runAtGoal > 1.3 ? (ownHalfRun ? 0.88 : 0.56) : 0.28));
    if (projX < X + 13 && projX < deepestThreatX) deepestThreatX = projX;
  }

  // Pre-compute shared baseline defensive line depth FIRST so back-four stays flat and midfield links cleanly!
  const carrierSprintAtGoal = w.own ? Math.max(0, -w.own.vx * d) : 0;
  const chargeDrop = (!highPress && carrierSprintAtGoal > 1.1) ? Math.min(6.4, (carrierSprintAtGoal - 0.8) * 1.45) : 0;
  const ownThirdDrop = (!highPress && X < 34) ? clamp((34 - X) * 0.34, 0, 4.6) : 0;
  const baseLineBias = highPress ? 15.5 : possPress ? 1.4 : order === 'wing' ? 0.8 : counterBlock ? -4.2 : lowBlock ? -4.2 : 0;
  const uncoveredShift = ballUncovered
    ? (highPress ? 0.0 : lowBlock ? -3.4 : counterBlock ? -4.4 : -4.2)
    : (highPress ? (X < 30 ? 1.6 : 3.4) : lowBlock ? 0.4 : (X < 30 ? 0.4 : 2.0));
  const refMinLine = X < 25
    ? Math.max(2.6, Math.min(highPress ? 9.5 : lowBlock ? 5.0 : 4.6, seenX - 2.6))
    : (lowBlock ? 11.4 : highPress ? 19.5 : counterBlock ? 7.3 : 6.3);
  const refMaxLine = highPress ? (ballUncovered ? 58 : 63) : lowBlock ? 34 : counterBlock ? 38 : (ballUncovered ? 39.5 : 46);
  let refLine = clamp(Math.min(anchorX, X + 1.5) - 10.4 + baseLineBias + uncoveredShift - chargeDrop - ownThirdDrop, refMinLine, refMaxLine);
  if (!highPress && deepestThreatX < 58) {
    const deepThreat = deepestThreatX < 44;
    const refShoulder = ballUncovered
      ? (lowBlock ? (deepThreat ? -2.0 : -1.4) : counterBlock ? (deepThreat ? -2.2 : -1.6) : (deepThreat ? -1.8 : -1.2))
      : (deepThreat ? -0.6 : 1.0);
    refLine = Math.min(refLine, Math.max(refMinLine, deepestThreatX + refShoulder));
  }

  // Check if at least one non-back or back defender is genuinely goal-side ahead of the ball
  const hasGoalSide = players.some(p => depth(w, s, p.x) <= seenX + 1.0 && gap(p, seen) < 28);
  const hasMidGoalSide = players.some(p => !p.back && depth(w, s, p.x) <= seenX + 1.4 && gap(p, seen) < 19);

  // Layer 1 (Frontal Handoff Presser with Hard Commitment Hysteresis):
  // Keep CBs glued in the flat back-four whenever midfielders/fullbacks can engage, and NEVER let both CBs charge at once!
  const deepestCb = players.filter(p => p.back && !p.wide).sort((a, b) => depth(w, s, a.x) - depth(w, s, b.x))[0] || null;
  const pressCost = p => {
    const pX = depth(w, s, p.x);
    const behind = pX - seenX;
    const behindPen = behind > 0.78
      ? (hasGoalSide ? (1.75 + behind * 0.30) : (0.48 + behind * 0.11))
      : 0;
    const isLockedLead = p.id === lock.leadId && w.t < (lock.leadUntil || 0) && behind <= 1.45 && gap(p, seen) < 11.5;
    const sticky = isLockedLead ? -2.20 : (p.job === 'press' && behind <= 1.1) ? -0.68 : 0;
    const cbHold = (p.back && !p.wide && X > 18 && hasMidGoalSide) ? (highPress ? 1.25 : 2.15) : (!highPress && p === deepestCb && X < 44 && X > 7) ? 2.25 : 0;
    const fbHold = (p.back && p.wide && X > 25 && hasMidGoalSide) ? 1.95 : 0;
    const frontLeadHigh = (p.front && X > 46) ? (X > 50 && !highPress ? -1.85 : -0.95) : (p.front && X < 34 && hasMidGoalSide) ? 0.50 : 0;
    const midHoldHigh = (!p.back && !p.front && X > 46 && !highPress) ? (possPress ? 2.55 : 3.35) : (!p.back && !p.front && X > 56) ? 1.25 : 0;
    const goalCorridor = behind <= 0.85 ? Math.abs(p.z - (seen.z + (34 - seen.z) * 0.14)) * 0.025 : 0;
    return arrival(p, seen) - 0.09 * p.pref.xDefense + sticky + behindPen + cbHold + fbHold + frontLeadHigh + midHoldHigh + goalCorridor;
  };

  let lead = players[0], minCost = pressCost(lead);
  for (const p of players) {
    const c = pressCost(p);
    if (c < minCost) { lead = p; minCost = c; }
  }
  if (lead) {
    if (lead.id !== lock.leadId) {
      lock.leadId = lead.id;
      lock.leadUntil = w.t + 1.05;
      if (lead.job !== 'press') lead.next = Math.min(lead.next, w.t);
    }
  }

  // FIFA Law 12: when opposing goalkeeper holds ball in hands (or is completing post-catch drop & release), attackers keep a respectful ~7m screen instead of obstructing!
  const gkHolding = Boolean(w.own && !w.own.i && w.own.hands && w.t < w.own.hands + 1.15);

  // Layer 2A (Selective 2v1 Pressing Trap — front-line pair above X>=40 keeps midfield bank compact; own-third trap below X<40!):
  const sidelineTrap = Math.abs(seen.z - 34) > 12.5 && X < 40 && X > 6 && !lowBlock && !highPress;
  const ownThirdTrap = !highPress && X < 36 && X > 6;
  const frontTrap = !lowBlock && X >= 40 && X < 82;
  const highTrap = highPress && X > 58;
  const allowDouble = !gkHolding && (highTrap || sidelineTrap || ownThirdTrap || frontTrap);
  let secondPress = null;
  if (allowDouble) {
    const maxDoubleDist = highTrap ? 12.0 : 12.8;
    const frontOnly = frontTrap && !highTrap && !sidelineTrap && !ownThirdTrap;
    let best2 = 1e4;
    for (const p of players) {
      if (p === lead) continue;
      if (p.back && !p.wide) continue; // Never pull a central defender out of goal-side cover as secondPress!
      if (frontOnly && !p.front) continue; // Above X>=40, ONLY forwards join the 2v1 trap — midfield bank stays compact!
      const dToSeen = gap(p, seen);
      if (dToSeen > maxDoubleDist) continue;
      const behind = depth(w, s, p.x) - seenX;
      const sticky2 = (p.id === lock.secondId && w.t < (lock.secondUntil || 0)) ? -1.45 : 0;
      const c = arrival(p, seen) + sticky2 + (behind > 1.5 ? 0.65 : 0) - 0.06 * p.pref.xDefense;
      if (c < best2) { best2 = c; secondPress = p; }
    }
    if (secondPress) {
      if (secondPress.id !== lock.secondId) {
        lock.secondId = secondPress.id;
        lock.secondUntil = w.t + 0.95;
        if (secondPress.job !== 'press') secondPress.next = Math.min(secondPress.next, w.t);
      }
    }
  } else {
    lock.secondId = 0;
    lock.secondUntil = 0;
  }

  // Track if a center-back stepped up to press so partner CB tucks slightly centrally without shattering line flatness!
  const cbSteppedOut = Boolean((lead?.back && !lead.wide) || (secondPress?.back && !secondPress.wide));
  const sweeperCb = ((!highPress || X < 24) && X > 2)
    ? players
        .filter(p => p.back && !p.wide && p !== lead && p !== secondPress)
        .sort((a, b) => depth(w, s, a.x) - depth(w, s, b.x))[0] || null
    : null;
  if (sweeperCb && X < 42 && Math.abs(z - 34) < 17 && (depth(w, s, sweeperCb.x) >= X - 1.2 || Math.abs(sweeperCb.z - seen.z) > 6.5)) {
    sweeperCb.next = Math.min(sweeperCb.next, w.t);
  }

  // Layer 2B (Disciplined Close Cover-Support behind Lead — stays linked inside 3.2-5.2m to the midfield bank across ALL X!):
  const goalDist = Math.max(1, gap(seen, goal));
  const coverDist = clamp(goalDist * (highPress ? 0.12 : 0.135), highPress ? 3.1 : 3.2, highPress ? 5.0 : 5.2);
  const rawCoverX = clamp(seen.x + (goal.x - seen.x) * (coverDist / goalDist), 3.0, 102.0);
  const safeCoverDepth = Math.min(
    depth(w, s, rawCoverX),
    Math.max(5.5, seenX - (highPress ? 2.4 : 3.1)),
    refLine + (highPress ? 6.6 : 4.9),
  );
  const coverPoint = pos(
    w,
    s,
    safeCoverDepth,
    clamp(seen.z + (34 - seen.z) * clamp(0.20 + (Math.abs(seen.z - 34) > 16 ? 0.08 : 0), 0.18, 0.30), 7, 61),
  );
  let cover = null, lowCover = 1e3;
  for (const p of players) {
    if (p === lead || p === secondPress || p === sweeperCb) continue;
    // Never yank a CB far out of the flat back four to screen upfield when ball is outside our box!
    if (p.back && !p.wide && safeCoverDepth > refLine + 4.2) continue;
    if (!highPress && cbSteppedOut && p.back && !p.wide && X > 20) continue;
    const pX = depth(w, s, p.x);
    const stickyC = (p.id === lock.coverId && w.t < (lock.coverUntil || 0)) ? -7.5 : (p.job === 'screen' ? -3.4 : 0);
    const backPen = p.back ? (p.wide ? 2.8 : 5.2) : 0;
    const frontAdj = (X > 56 && !highPress) ? (p.front ? -2.4 : 0) : (p.front ? 6.0 : 0);
    const c = gap(p, coverPoint) + stickyC + backPen + frontAdj + (pX > seenX + 1.5 ? 5.0 : 0);
    if (c < lowCover) { lowCover = c; cover = p; }
  }
  if (cover && cover.id !== lock.coverId) {
    lock.coverId = cover.id;
    lock.coverUntil = w.t + 1.15;
  }

  // Second central shot-blocker / D-zone protector ONLY for lowBlock/counterBlock deep inside own half
  const screen2Dist = clamp(goalDist * 0.30, 8.2, 12.2);
  const screen2Point = {
    x: clamp(seen.x + (goal.x - seen.x) * (screen2Dist / goalDist), 5.0, 100.0),
    z: clamp(seen.z + (34 - seen.z) * 0.36, 13, 55),
  };
  let cover2 = null;
  if ((lowBlock || counterBlock) && X < 44) {
    let bestC2 = 1e3;
    for (const p of players) {
      if (p === lead || p === secondPress || p === cover || p === sweeperCb || p.front || p.back) continue;
      const stickyC2 = (p.id === lock.cover2Id && w.t < (lock.cover2Until || 0)) ? -5.2 : 0;
      const c = gap(p, screen2Point) + stickyC2;
      if (c < bestC2 && c < 16) { bestC2 = c; cover2 = p; }
    }
    if (cover2 && cover2.id !== lock.cover2Id) {
      lock.cover2Id = cover2.id;
      lock.cover2Until = w.t + 1.15;
    }
  } else {
    lock.cover2Id = 0;
    lock.cover2Until = 0;
  }

  // Dangerous off-ball opponents to mark (entry threshold strict, retention threshold wide -> eliminates cover<->mark flicker!)
  const watchedIds = new Set();
  for (const p of players) if (p.watch && w.t < (p.markUntil || 0)) watchedIds.add(p.watch);
  const posts = w.teams[1 - s].filter(p => p.i && !p.out && p !== w.own).map(p => {
    const x = depth(w, s, p.x), u = Math.abs(p.z - 34), attack = Math.max(0, -p.vx * d);
    const breakThreat = (ballUncovered && attack > 1.0 && x < 46) ? 6.5 : 0;
    return { p, x, attack, watched: watchedIds.has(p.id), k: x + u * 0.34 - attack * 0.78 - breakThreat + (gap(p, b) > 36 ? 5.5 : 0) - p.shoot * 0.28 };
  }).filter(o => {
    const maxX = o.watched ? Math.min(X + 14, 48) : Math.min(X + 9, 38);
    const maxK = o.watched ? 46 : 36;
    return o.x < maxX && o.k < maxK && (o.watched || o.x < 26 || o.attack > 1.5 || Math.abs(o.p.z - z) < 20);
  }).sort((a, b) => a.k - b.k);

  const mark = new Map();
  for (const o of posts) {
    const q = o.p;
    let chosen, best = 1e4;
    for (const p of players) {
      if (p === lead || p === secondPress || p === cover || p === cover2 || (p === sweeperCb && X < 40) || mark.has(p)) continue;
      if (p.front && o.x > (lowBlock ? 28 : 19)) continue;
      const sameWatch = p.watch === q.id;
      const lockedWatch = sameWatch && w.t < (p.markUntil || 0);
      const tol = lockedWatch ? 3.5 : 0;
      if (p.back) {
        const pDepth = depth(w, s, p.x);
        if (pDepth > refLine + 6.0) continue; // Recovering fullback must sprint back to the line first!
        if (o.x > Math.min(X + 1.5 + tol, refLine + 2.8 + tol) || o.x < refLine - 5.0 - tol) continue;
        if (p === sweeperCb && o.x > Math.min(refLine + 2.2 + tol, X - 1.5)) continue;
      } else if (!p.front) {
        if (o.x < refLine + 3.8 - tol * 0.5 || o.x > Math.min(X + 2.0 + tol, refLine + 5.6 + tol)) continue;
      }
      const c = gap(p, q) - (lockedWatch ? 7.8 : sameWatch ? 4.2 : 0) + (p.back ? 0 : 1.2) + 0.11 * Math.abs(q.z - (34 + p.lane * 17));
      if (c < best) { best = c; chosen = p; }
    }
    const maxScore = (chosen && chosen.watch === q.id) ? Math.max(14, 26 - o.x * 0.20) : Math.max(9.5, 20 - o.x * 0.22);
    if (chosen && best < maxScore) {
      mark.set(chosen, q);
      if (chosen.watch !== q.id) chosen.markUntil = w.t + 1.15;
    }
  }

  // Only ONE fastest forward stays high as counter-outlet; all other forwards track back to compress midfield!
  const outletMan = players.filter(p => p.front).sort((a, b) => b.run - a.run)[0] || null;
  const fastMode = (w.halfSecs || 105) <= 140;

  // Bank separation: authentic compact two-bank spacing (mean ~8.6-9.2m <= 9.5m, <5m ~23%, zero 25m stretches!)
  const bankSep = highPress ? 4.5 : lowBlock ? 3.8 : counterBlock ? 4.0 : 4.25;

  for (const p of players) {
    if (p.next > w.t) continue;
    const obey = obeyFactor(w, p);
    const lineBias = baseLineBias * (0.55 + 0.45 * obey);
    const minLine = refMinLine;
    const maxLine = refMaxLine;
    let line = clamp(Math.min(anchorX, X + 1.5) - 10.4 + lineBias + uncoveredShift - chargeDrop - ownThirdDrop, minLine, maxLine);
    if (!highPress && deepestThreatX < 58) {
      const deepThreat = deepestThreatX < 44;
      const shoulderMargin = ballUncovered
        ? (lowBlock ? (deepThreat ? -2.0 : -1.4) : counterBlock ? (deepThreat ? -2.2 : -1.6) : (deepThreat ? -1.8 : -1.2))
        : (deepThreat ? -0.6 : 1.0);
      line = Math.min(line, Math.max(minLine, deepestThreatX + shoulderMargin));
    }

    const q = mark.get(p), r = gap(p, b);
    const close = p === lead || p === secondPress || p === cover || (q && gap(p, q) < 7);
    read(w, p, close ? 0.13 : r < 22 ? 0.20 : 0.30);
    p.watch = q?.id || 0;
    const formPace = 0.14 * clamp(p.formTier || 0, -2, 2);

    if (p === lead) {
      const step = clamp(gap(seen, goal), 0.1, 100);
      let buffer = gkHolding
        ? 7.2
        : X > 54 && r > 2.0 ? Math.min(2.8, 1.25 + 0.065 * r) : r < 2.8 ? 0.36 : Math.min(1.85, 0.55 + r * 0.085);
      if (!gkHolding) {
        if (highPress && X >= 48) buffer *= 0.72;
        else if (highPress && X < 44) buffer *= 1.65;
        else if (possPress && X > 40) buffer *= 0.94;
        else if (order === 'wing' && X > 34) buffer *= 0.92;
        else if (lowBlock && X < 44) buffer *= 0.48;
        else if (counterBlock && X < 48) buffer *= 0.70;
        else if (lowBlock && X >= 54) buffer *= 1.85;
        else if (counterBlock && X > 64) buffer *= 1.48;
      }
      const v = (gkHolding ? 4.4 : X > 66 && r > 3.5
        ? (highPress ? 7.65 : possPress ? 5.1 : lowBlock ? 3.0 : counterBlock ? 3.9 : 5.0)
        : r < 1.6 ? 6.2
        : X > 50 ? (highPress ? 8.05 : lowBlock ? 4.9 : 6.95)
        : (highPress ? 7.35 : lowBlock || counterBlock ? 9.15 : 8.65)) + formPace;
      const dest = { x: seen.x + (goal.x - seen.x) * buffer / step, z: seen.z + (34 - seen.z) * buffer / step };
      const goalSide = depth(w, s, p.x) <= X + 1.2;
      if (r >= 1.15 && r <= 4.4 && goalSide && gap(p, dest) < 2.2) {
        p.face = bearing(b.x - p.x, b.z - p.z);
        p.faceUntil = w.t + 0.16;
      }
      go(p, dest, v, 'press');
    } else if (p === secondPress) {
      const step = clamp(gap(seen, goal), 0.1, 100);
      const insideShift = seen.z < 34 ? 2.10 : -2.10;
      const cutZ = clamp(seen.z + insideShift + (34 - seen.z) * 0.12, 3.2, 64.8);
      const cutX = seen.x + (goal.x - seen.x) * Math.min(2.25, step * 0.22) / step;
      const cutDest = { x: cutX, z: cutZ };
      if (r <= 4.5 && depth(w, s, p.x) <= X + 1.5 && gap(p, cutDest) < 2.2) {
        p.face = bearing(b.x - p.x, b.z - p.z);
        p.faceUntil = w.t + 0.16;
      }
      go(p, cutDest, (X < 46 ? 8.55 : 7.85) + formPace, 'press');
    } else if (p === cover) {
      if (r <= 8.5 && depth(w, s, p.x) <= X + 1.5 && gap(p, coverPoint) < 2.4) {
        p.face = bearing(b.x - p.x, b.z - p.z);
        p.faceUntil = w.t + 0.16;
      }
      go(p, coverPoint, (gap(p, coverPoint) > 5 ? 8.45 : 7.25) + formPace, 'screen');
    } else if (p === cover2) {
      if (r <= 9.0 && depth(w, s, p.x) <= X + 1.5 && gap(p, screen2Point) < 2.4) {
        p.face = bearing(b.x - p.x, b.z - p.z);
        p.faceUntil = w.t + 0.16;
      }
      go(p, screen2Point, (gap(p, screen2Point) > 5 ? 8.25 : 6.95) + formPace, 'screen');
    } else if (q) {
      const g = Math.max(0.2, gap(q, goal));
      const tight = lowBlock ? -0.35 : counterBlock ? -0.28 : highPress ? 0.30 : 0;
      const qAttack = Math.max(0, -q.vx * d);
      const cushion = (ballUncovered && qAttack > 1.2 && g > 14) ? 0.95 : 0;
      const offset = Math.max(0.82, (g < 19 ? 1.42 : g < 32 ? 2.02 : 3.0) + (fastMode ? 0.16 : 0) + tight + cushion);
      let mx = q.x + (goal.x - q.x) / g * offset + q.vx * (qAttack > 1.2 ? 0.28 : 0.20);
      const mz = q.z + (34 - q.z) / g * offset + q.vz * 0.22;
      // Keep marking back-line defenders aligned within +/-2.2m of shared line depth (and strictly goal-side of ball inside own third!)
      if (p.back) {
        const cbMarkMax = (!p.wide && X < 40) ? Math.min(line + 1.0, Math.max(minLine, seenX - 2.0)) : (line + 2.2);
        const mDepth = clamp(depth(w, s, mx), Math.max(minLine, line - 2.0), cbMarkMax);
        mx = pos(w, s, mDepth, mz).x;
      }
      const mDest = { x: mx, z: clamp(mz, 3.2, 64.8) };
      if (r <= 10.5 && gap(p, q) < 3.5 && gap(p, mDest) < 2.2 && depth(w, s, p.x) <= depth(w, s, q.x) + 1.5) {
        p.face = bearing(b.x - p.x, b.z - p.z);
        p.faceUntil = w.t + 0.16;
      }
      go(p, mDest, (g < 30 || qAttack > 2.0 ? 8.65 : Math.min(7.6, 2.8 + gap(p, q) * 0.44)) + formPace, 'mark');
    } else {
      // Layer 3: Authentic Two-Bank Compact Shifting Block with Flat Back-Four + Central Sweeper Guard!
      const isOutlet = p === outletMan && (
        counterBlock ? X > 22
        : lowBlock ? X > 54
        : X > 28
      );
      const pX = depth(w, s, p.x);
      const isSweeperCb = p === sweeperCb || (cbSteppedOut && p.back && !p.wide);
      const centralDanger = isSweeperCb && X < 38 && Math.abs(z - 34) < 16;
      let tx;
      if (isOutlet) {
        tx = clamp(anchorX + (counterBlock ? 17 : 11) + p.pref.xRun * 1.4, 38, counterBlock ? 82 : 76);
      } else if (p.back) {
        // Flat Back-Four Law + Own-Third Central Corridor Lock against 1v1 central breakaways!
        const ballSideFb = p.wide && Math.sign(p.lane) === Math.sign(z - 34) && Math.abs(z - 34) > 10;
        const offset = isSweeperCb ? -1.25 : ballSideFb ? 0.5 : 0.0;
        tx = line + offset;
        if (centralDanger) tx = clamp(Math.min(tx, Math.min(seenX, X) - 3.2), 2.4, 32.0);
        else if (!p.wide && X < 40) tx = Math.min(tx, Math.max(minLine, seenX - (isSweeperCb ? 4.4 : 2.6)));
        else if (isSweeperCb) tx = Math.min(tx, Math.max(minLine, seenX - 3.4));
        tx = Math.max(centralDanger ? 2.4 : minLine, tx);
      } else if (p.front) {
        const dropBias = lowBlock ? -4.0 : counterBlock ? -2.0 : highPress ? 6.5 : 0;
        tx = clamp(Math.max(line + bankSep + 5.0, Math.min(X + 4.5, line + bankSep + 8.5)) + dropBias, lowBlock ? 22 : 24, highPress ? 72 : 64);
      } else {
        // Second Parallel Bank (Midfield Line): sits cleanly 3.6-4.5m ahead of back four (mean ~8.4-8.9m with presser!)
        const bandStagger = (p.band - 0.5) * 1.1;
        const desiredMid = line + bankSep + bandStagger + lineBias * 0.06;
        const minMidAhead = X < 26 ? line + 4.0 : line + 4.4;
        const maxMidX = highPress ? 55 : lowBlock ? 35 : counterBlock ? 39 : 44;
        const maxMidGap = line + (highPress ? 5.20 : 4.55);
        const ballLinkedCap = X < 64 ? Math.min(desiredMid, X - 0.6) : desiredMid;
        tx = clamp(Math.max(minMidAhead, ballLinkedCap), minMidAhead, Math.max(minMidAhead, Math.min(maxMidX, maxMidGap)));
      }

      const isWeakSide = (z - 34) * (p.lane || 0) < -4.0;
      const farWideBall = Math.abs(z - 34) > 14.0;
      const weakTuck = isWeakSide ? (farWideBall ? 0.86 : X < 30 ? 0.74 : 0.82) : 0.95;
      const tacticalW = lowBlock ? 0.79 : counterBlock ? 0.82 : order === 'wing' ? 0.89 : 0.83;
      const ownThirdCentral = X < 40 && Math.abs(z - 34) < 17;
      const backHalfSpan = (ownThirdCentral && !p.wide) ? 5.4 : X < 38 ? 12.2 : 14.5;
      const laneHalfSpan = (isSweeperCb ? (ownThirdCentral ? 2.2 : 3.0) : isOutlet ? 9.5 : p.back ? backHalfSpan : p.front ? 13.6 : 14.3) * tacticalW * weakTuck;
      const basePull = isSweeperCb ? (ownThirdCentral ? 0.84 : 0.72) : isOutlet ? 0.35 : p.back ? (ownThirdCentral && !p.wide ? 0.72 : X < 40 ? 0.58 : 0.46) : p.front ? 0.44 : 0.48;
      // On far-touchline balls (|z-34|>14), weak-side wide flank stays near the weak half-space instead of crossing 9m onto the ball side (keeps block <=31.5m AND unlocks instant counter-switch width!)
      const ballPull = (isWeakSide && farWideBall && p.wide && !isSweeperCb) ? Math.min(basePull, 0.28) : basePull;
      let tz = centralDanger
        ? clamp(seen.z + (34 - seen.z) * 0.16, 19.5, 48.5)
        : clamp(34 + (p.lane || 0) * laneHalfSpan + (z - 34) * ballPull, 4.5, 63.5);

      // If partner CB stepped up to press, weak-side fullback tucks inside slightly to seal the back-post lane!
      if (cbSteppedOut && p.back && p.wide && isWeakSide) {
        tz = clamp(tz + (34 - tz) * 0.22, 12.0, 56.0);
      }

      let dest = pos(w, s, tx, tz);
      // Cross-tick 2D Zonal Anti-Clumping (6.2m): never push central CBs off the goalmouth corridor inside own third!
      const lockSweeper = (isSweeperCb || (p.back && !p.wide)) && X < 40;
      if (!lockSweeper) {
        const myGroup = p.back ? 0 : p.front ? 2 : 1;
        for (const f of players) {
          if (f === p) continue;
          const fGroup = f.back ? 0 : f.front ? 2 : 1;
          const minG = fGroup === myGroup ? 6.2 : 4.5;
          const ox = f.tx ?? f.x, oz = f.tz ?? f.z;
          const dx = dest.x - ox, dz = dest.z - oz;
          const gd = Math.hypot(dx, dz);
          if (gd < minG && gd > 0.01) {
            const push = (minG - gd) * 0.65;
            dest.z = clamp(dest.z + (dz / gd) * push * 0.92, 4.2, 63.8);
            if (fGroup !== 0) dest.x = clamp(dest.x + (dx / gd) * push * 0.24, 3.0, 102.0);
          }
        }
        // Keep non-pressing zonal defenders >= 6.5m away from ball-side traffic when lead/cover already engage (eliminates 4+ bee-hive!)
        if (!p.back || X > 28) {
          const bdx = dest.x - seen.x, bdz = dest.z - seen.z;
          const bd = Math.hypot(bdx, bdz);
          if (bd < 6.8 && bd > 0.01) {
            const pushB = (6.8 - bd) * 0.62;
            dest.z = clamp(dest.z + (bdz / bd) * pushB * 0.84, 4.2, 63.8);
            if (!p.back) dest.x = clamp(dest.x + (bdx / bd) * pushB * 0.30, 4.0, 101.0);
          }
        }
      }

      const distDest = gap(p, dest);
      const sweeperUrgent = centralDanger && (pX > tx + 0.8 || Math.abs(p.z - tz) > 3.5);
      const fbCatchup = sweeperUrgent || (p.back && (pX > tx + 1.8 || (!p.wide && Math.abs(p.z - tz) > 7.5)));
      const midCatchup = !p.back && !p.front && pX > tx + 1.1;
      const outOfPosition = fbCatchup || midCatchup || pX > tx + 1.6 || distDest > 4.6 || (p.back && pX > seenX - 1.2) || (ballUncovered && p.back && pX > tx + 1.1);
      const v = (fbCatchup || midCatchup ? 9.85 : outOfPosition ? 8.95 : isOutlet ? 5.45 : 6.45) + formPace;
      if (!outOfPosition && distDest < 1.8 && r < 18) {
        p.face = bearing(b.x - p.x, b.z - p.z);
        p.faceUntil = w.t + 0.16;
      }
      go(p, dest, v, isOutlet ? 'outlet' : 'cover');
    }
  }
}
