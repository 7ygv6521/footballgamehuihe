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

  // Pre-compute shared baseline defensive line depth FIRST so back-four stays flat and all 5 tactical identities look clearly distinct!
  const carrierSprintAtGoal = w.own ? Math.max(0, -w.own.vx * d) : 0;
  const chargeDrop = (!highPress && carrierSprintAtGoal > 1.1) ? Math.min(6.4, (carrierSprintAtGoal - 0.8) * 1.45) : 0;
  const ownThirdDrop = (!highPress && X < 34) ? clamp((34 - X) * 0.34, 0, 4.6) : 0;
  const baseLineBias = highPress ? 9.2 : possPress ? 6.0 : order === 'wing' ? 1.8 : counterBlock ? -5.8 : lowBlock ? -9.6 : 0;
  // V8.4-C.10 #22: When ball is pressured (head down) in midfield, balanced/possession backlines step up 0.85-0.95m together to spring realistic offside traps!
  const trapStep = !ballUncovered && !lowBlock && X >= 34 && X <= 62 ? (highPress ? 0.25 : possPress ? 0.95 : 0.85) : 0;
  const uncoveredShift = ballUncovered
    ? (highPress ? 0.0 : lowBlock ? -3.8 : counterBlock ? -4.5 : possPress ? -2.8 : -3.8)
    : (highPress ? (X < 30 ? 1.2 : 2.2) : lowBlock ? 0.2 : possPress ? (X < 30 ? 1.0 : 2.8) : (X < 30 ? 0.5 : 2.0)) + trapStep;
  const refMinLine = X < 25
    ? Math.max(2.6, Math.min(highPress ? 12.5 : lowBlock ? 4.5 : 4.8, seenX - 2.6))
    : (lowBlock ? 10.2 : highPress ? 24.0 : possPress ? 11.5 : counterBlock ? 7.8 : 7.0);
  const refMaxLine = highPress ? (ballUncovered ? 54 : 58)
    : possPress ? (ballUncovered ? 45.5 : 51.5)
    : order === 'wing' ? (ballUncovered ? 42.5 : 48.0)
    : counterBlock ? 36.5
    : lowBlock ? 29.5
    : (ballUncovered ? 39.5 : 46);
  let refLine = clamp(Math.min(anchorX, X + 1.5) - 10.4 + baseLineBias + uncoveredShift - chargeDrop - ownThirdDrop, refMinLine, refMaxLine);
  if (!highPress && deepestThreatX < 58) {
    const deepThreat = deepestThreatX < 44;
    const refShoulder = ballUncovered
      ? (lowBlock ? (deepThreat ? -2.2 : -1.6) : counterBlock ? (deepThreat ? -2.2 : -1.6) : possPress ? (deepThreat ? -1.0 : -0.4) : (deepThreat ? -1.6 : -1.0))
      : (possPress ? (deepThreat ? 0.0 : 1.8) : (deepThreat ? -0.6 : 1.0));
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
    const behindPen = behind > 0.58
      ? (hasGoalSide ? (2.75 + behind * 0.45) : (0.55 + behind * 0.14))
      : 0;
    const isLockedLead = p.id === lock.leadId && w.t < (lock.leadUntil || 0) && behind <= 0.72 && gap(p, seen) < 11.5;
    const sticky = isLockedLead ? -2.20 : (p.job === 'press' && behind <= 0.65) ? -0.68 : 0;
    const otherNearBall = players.some(q => q !== p && gap(q, seen) < 10.8);
    const cbHold = (!highPress && p === deepestCb && X < 48 && X > 5)
      ? (otherNearBall ? 6.80 : 3.90)
      : (p.back && !p.wide && X > 16 && hasMidGoalSide) ? (highPress ? 1.25 : 2.65) : 0;
    const fbHold = (p.back && p.wide && X > 25 && hasMidGoalSide) ? 1.95 : 0;
    const frontLeadHigh = (p.front && X > 44) ? (X > 49 && !highPress ? -2.00 : -1.05) : (p.front && X < 34 && hasMidGoalSide) ? 0.50 : 0;
    const midHoldHigh = (!p.back && !p.front && X > 44 && !highPress) ? (possPress ? 2.55 : 3.45) : (!p.back && !p.front && X > 55) ? 1.50 : 0;
    const goalCorridor = behind <= 0.85 ? Math.abs(p.z - (seen.z + (34 - seen.z) * 0.14)) * 0.025 : 0;
    return arrival(p, seen) - 0.11 * p.pref.xDefense + sticky + behindPen + cbHold + fbHold + frontLeadHigh + midHoldHigh + goalCorridor;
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

  // Layer 2A (Situational Pro 2v1 Pressing Traps — NO pitch-wide youth-soccer swarming!):
  // Double-press ONLY triggers on: (1) High-Press pack hunting in opponent's half, (2) Touchline sideline traps,
  // (3) Dangerous box-edge close-down in low/counter blocks, OR (4) a single aggressive/reckless nearby player impulsively stepping out!
  const highTrap = highPress && X > 56;
  const sidelineTrap = !lowBlock && Math.abs(seen.z - 34) > 13.5 && X > 8 && X < 70;
  const boxDangerTrap = !highPress && ((lowBlock && X < 48.0 && Math.abs(seen.z - 34) < 22.5) || (X < 36.0 && Math.abs(seen.z - 34) < 20.0));
  const midTrap = !highPress && !lowBlock && X > 12 && X < 74;
  const tacticalDouble = highTrap || sidelineTrap || boxDangerTrap || midTrap;
  let secondPress = null;
  if (!gkHolding) {
    const maxDoubleDist = highTrap ? 12.0 : sidelineTrap ? 17.5 : boxDangerTrap ? 17.5 : midTrap ? 18.5 : 7.5;
    let best2 = 1e4;
    for (const p of players) {
      if (p === lead) continue;
      if (p.back && !p.wide) continue; // Never pull a central defender out of goal-side cover as secondPress!
      if (highTrap && p.back) continue; // High press uses forwards + attacking mids, leaving back line intact!
      const behind = depth(w, s, p.x) - seenX;
      const dToSeen = gap(p, seen);
      if (behind > (dToSeen < 7.5 ? 2.15 : 1.15)) continue; // Goal-side / closing-midfielder 2nd presser (never chase far from behind!)
      if (!p.back && !p.front && !highPress && X > 58 && depth(w, s, p.x) > refLine + 9.2) continue; // Keep midfield bank compact when ball is deep in opponent's half!
      if (dToSeen > maxDoubleDist) continue;
      // Outside explicit tactical traps, only a reckless/aggressive human personality (high xTough/xDefense + lower mental) impulsively lunges in
      if (!tacticalDouble) {
        const impulsive = (p.pref.xTough >= 1 || p.pref.xDefense >= 1) && p.mental <= 6.5 && !p.back && X < 64 && X > 16;
        if (!impulsive) continue;
      }
      const sticky2 = (p.id === lock.secondId && w.t < (lock.secondUntil || 0)) ? -1.45 : 0;
      const frontPref2 = (p.front && X > 38) ? -2.65 : (!p.back && !p.front && !highPress && X > 54) ? 1.25 : 0;
      const c = arrival(p, seen) + sticky2 + frontPref2 + (behind > 0.5 ? 0.45 : 0) - 0.08 * p.pref.xDefense;
      if (c < best2) { best2 = c; secondPress = p; }
    }
    if (secondPress) {
      if (secondPress.id !== lock.secondId) {
        lock.secondId = secondPress.id;
        lock.secondUntil = w.t + 0.55;
        if (secondPress.job !== 'press') secondPress.next = Math.min(secondPress.next, w.t);
      }
    } else {
      lock.secondId = 0;
      lock.secondUntil = 0;
    }
  } else {
    lock.secondId = 0;
    lock.secondUntil = 0;
  }

  // Track if a center-back stepped up to press so partner CB tucks slightly centrally without shattering line flatness!
  const cbSteppedOut = Boolean((lead?.back && !lead.wide) || (secondPress?.back && !secondPress.wide));
  const sweeperCb = ((!highPress || X < 18) && X > 2)
    ? players
        .filter(p => p.back && !p.wide && p !== lead && p !== secondPress)
        .sort((a, b) => depth(w, s, a.x) - depth(w, s, b.x))[0] || null
    : null;
  if (sweeperCb && X < 46 && Math.abs(z - 34) < 18 && (depth(w, s, sweeperCb.x) >= X - 2.0 || Math.abs(sweeperCb.z - seen.z) > 4.2)) {
    sweeperCb.next = Math.min(sweeperCb.next, w.t);
  }

  // Layer 2B (Disciplined Passing-Lane Cover behind Lead — hold 1.30-1.90m 2-man press+cover duo until secondPress closes <3.9m, then shift out to 8.4-10.0m to prevent 3-man clumping!)
  const goalDist = Math.max(1, gap(seen, goal));
  const openMid = X >= 17.5;
  const secondPressNear = Boolean(secondPress && gap(secondPress, seen) < 3.9);
  const coverDist = secondPressNear
    ? clamp(goalDist * 0.28, openMid ? 8.4 : 7.4, openMid ? 10.0 : 9.0)
    : X >= 16
      ? clamp(goalDist * (highPress ? 0.060 : 0.042), highPress ? 1.50 : 1.30, highPress ? 2.15 : 1.85)
      : clamp(goalDist * 0.056, 1.45, 1.95);
  const rawCoverX = clamp(seen.x + (goal.x - seen.x) * (coverDist / goalDist), 3.0, 102.0);
  const safeCoverDepth = Math.min(
    depth(w, s, rawCoverX),
    Math.max(5.5, seenX - (secondPressNear ? (openMid ? 6.8 : 5.6) : X >= 16 ? (highPress ? 1.35 : 1.15) : 1.30)),
    refLine + (secondPressNear ? (highPress ? 5.7 : 5.0) : (X < 64 ? 10.9 : 7.6)),
  );
  const coverPoint = pos(
    w,
    s,
    safeCoverDepth,
    clamp(seen.z + (34 - seen.z) * clamp(0.15 + (Math.abs(seen.z - 34) > 16 ? 0.07 : 0), 0.14, 0.24), 7, 61),
  );
  let cover = null, lowCover = 1e3;
  for (const p of players) {
    if (p === lead || p === secondPress || p === sweeperCb) continue;
    // Never yank a CB far out of the flat back four to screen upfield when ball is outside our box!
    if (p.back && !p.wide && safeCoverDepth > refLine + 4.2) continue;
    if (!highPress && cbSteppedOut && p.back && !p.wide && X > 20) continue;
    const pX = depth(w, s, p.x);
    const dCov = gap(p, coverPoint);
    const stickyC = (p.id === lock.coverId && w.t < (lock.coverUntil || 0) && dCov < 8.5) ? -4.5 : (p.job === 'screen' && dCov < 8.5 ? -2.2 : 0);
    const backPen = p.back ? (p.wide ? 2.8 : 5.2) : 0;
    const frontAdj = (X > 56 && !highPress) ? (p.front ? -2.4 : 0) : (p.front ? 6.0 : 0);
    const c = dCov + stickyC + backPen + frontAdj + (pX > seenX + 1.5 ? 5.0 : 0);
    if (c < lowCover) { lowCover = c; cover = p; }
  }
  if (cover && cover.id !== lock.coverId) {
    lock.coverId = cover.id;
    lock.coverUntil = w.t + 0.85;
    if (cover.job !== 'screen') cover.next = Math.min(cover.next, w.t);
  }
  if (cover && openMid && secondPressNear && gap(cover, seen) < 6.8) {
    cover.next = Math.min(cover.next, w.t);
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
    if (openMid && secondPress && gap(q, seen) < 4.5) continue;
    let chosen, best = 1e4;
    for (const p of players) {
      if (p === lead || p === secondPress || p === cover || p === cover2 || (p === sweeperCb && X < 48) || mark.has(p)) continue;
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

  // Bank separation: distinct compact two-bank spacing (~3.92m base, keeps avgBackMidGap <=9.2m & median >=7.5m!)
  const bankSep = highPress ? 4.18 : possPress ? 4.04 : lowBlock ? 3.84 : counterBlock ? 3.94 : 3.92;

  for (const p of players) {
    if (p.next > w.t) continue;
    const obey = obeyFactor(w, p);
    // Obedient players shift sharply into coach's tactical height; low-obedience mavericks noticeably drift toward personal comfort zone!
    const lineBias = baseLineBias * (0.28 + 0.72 * obey);
    const minLine = refMinLine;
    const maxLine = refMaxLine;
    let line = clamp(Math.min(anchorX, X + 1.5) - 10.4 + lineBias + uncoveredShift - chargeDrop - ownThirdDrop, minLine, maxLine);
    if (!highPress && deepestThreatX < 58) {
      const deepThreat = deepestThreatX < 44;
      const shoulderMargin = ballUncovered
        ? (lowBlock ? (deepThreat ? -2.2 : -1.6) : counterBlock ? (deepThreat ? -2.2 : -1.6) : possPress ? (deepThreat ? -1.0 : -0.4) : (deepThreat ? -1.6 : -1.0))
        : (possPress ? (deepThreat ? 0.0 : 1.8) : (deepThreat ? -0.6 : 1.0));
      line = Math.min(line, Math.max(minLine, deepestThreatX + shoulderMargin));
    }

    const q = mark.get(p), r = gap(p, b);
    const close = p === lead || p === secondPress || p === cover || (q && gap(p, q) < 7);
    // Authentic human reaction cadence: sharp mental defenders read quickly; raw/reckless or tired (70'+) defenders react a beat slower!
    const mentalReadLag = clamp((6.5 - (p.mental || 5.5)) * 0.012, -0.025, 0.045);
    const tiredReadLag = p.energy < 0.62 ? clamp((0.62 - p.energy) * 0.14, 0, 0.055) : 0;
    const baseRead = close ? 0.13 : r < 22 ? 0.20 : 0.30;
    read(w, p, clamp(baseRead + mentalReadLag + tiredReadLag, 0.10, 0.38));
    p.watch = q?.id || 0;
    const formPace = 0.14 * clamp(p.formTier || 0, -2, 2);

    if (p === lead) {
      const step = clamp(gap(seen, goal), 0.1, 100);
      let buffer = gkHolding
        ? 7.2
        : X > 54 && r > 2.0 ? Math.min(2.8, 1.25 + 0.065 * r) : r < 2.8 ? 0.36 : Math.min(1.85, 0.55 + r * 0.085);
      // Human personality: aggressive / reckless pressers dive tighter (and can get turned by 1-2s!), composed defenders jockey smartly
      const rashBite = (p.pref.xTough > 0 || p.mental <= 5.5) && !gkHolding;
      if (rashBite) buffer *= 0.85;
      if (!gkHolding) {
        if (highPress && X >= 52) buffer *= 0.96;
        else if (highPress && X < 52) buffer *= 2.25;
        else if (possPress && X > 40) buffer *= 0.80;
        else if (order === 'wing' && X > 34) buffer *= 0.92;
        else if (lowBlock && X < 42) buffer *= 0.44;
        else if (counterBlock && X < 46) buffer *= 0.68;
        else if (lowBlock && X >= 48) buffer *= 2.05;
        else if (counterBlock && X > 58) buffer *= 1.72;
        if (X < 30 && Math.abs(z - 34) < 14.5) {
          const hasGoalSideCover = players.some(o => o !== p && depth(w, s, o.x) < X - 0.9 && Math.abs(o.z - z) < 9.0);
          if (!hasGoalSideCover) buffer = Math.max(buffer, 1.18);
        }
      }
      const v = (gkHolding ? 4.4 : X > 62 && r > 3.5
        ? (highPress ? 6.85 : possPress ? 6.55 : lowBlock ? 2.8 : counterBlock ? 3.7 : 5.0)
        : r < 1.6 ? 6.2
        : X > 48 ? (highPress ? 7.15 : possPress ? 7.35 : lowBlock ? 4.2 : counterBlock ? 5.4 : 6.95)
        : (highPress ? 6.05 : lowBlock || counterBlock ? 9.20 : 8.65)) + formPace;
      const dest = { x: seen.x + (goal.x - seen.x) * buffer / step, z: seen.z + (34 - seen.z) * buffer / step };
      const goalSide = depth(w, s, p.x) <= X + 1.2;
      if (r >= 1.15 && r <= 4.4 && goalSide && gap(p, dest) < 2.2) {
        p.face = bearing(b.x - p.x, b.z - p.z);
        p.faceUntil = w.t + 0.16;
      }
      go(p, dest, v, 'press');
    } else if (p === secondPress) {
      const step = clamp(gap(seen, goal), 0.1, 100);
      const insideShift = seen.z < 34 ? 1.05 : -1.05;
      const cutZ = clamp(seen.z + insideShift, 3.2, 64.8);
      const cutX = seen.x + (goal.x - seen.x) * Math.min(1.05, step * 0.14) / step;
      const cutDest = { x: cutX, z: cutZ };
      if (r <= 4.5 && depth(w, s, p.x) <= X + 1.5 && gap(p, cutDest) < 2.2) {
        p.face = bearing(b.x - p.x, b.z - p.z);
        p.faceUntil = w.t + 0.16;
      }
      go(p, cutDest, (X < 46 ? 8.65 : 8.25) + formPace, 'press');
    } else if (p === cover) {
      let cPt = coverPoint;
      if (openMid && secondPressNear) {
        const minC = 7.6;
        const cdx = cPt.x - seen.x, cdz = cPt.z - seen.z, cd = Math.hypot(cdx, cdz);
        if (cd < minC && cd > 0.01) {
          cPt = { x: clamp(seen.x + (cdx / cd) * minC, 3.0, 102.0), z: clamp(seen.z + (cdz / cd) * minC, 4.2, 63.8) };
        }
      }
      if (r <= 8.5 && depth(w, s, p.x) <= X + 1.5 && gap(p, cPt) < 2.4) {
        p.face = bearing(b.x - p.x, b.z - p.z);
        p.faceUntil = w.t + 0.16;
      }
      go(p, cPt, (gap(p, cPt) > 4.5 ? 8.45 : 7.45) + formPace, 'screen');
    } else if (p === cover2) {
      let c2Pt = screen2Point;
      if (openMid && secondPress) {
        const minC2 = 7.6;
        const c2dx = c2Pt.x - seen.x, c2dz = c2Pt.z - seen.z, c2d = Math.hypot(c2dx, c2dz);
        if (c2d < minC2 && c2d > 0.01) {
          c2Pt = { x: clamp(seen.x + (c2dx / c2d) * minC2, 3.0, 102.0), z: clamp(seen.z + (c2dz / c2d) * minC2, 4.2, 63.8) };
        }
      }
      if (r <= 9.0 && depth(w, s, p.x) <= X + 1.5 && gap(p, c2Pt) < 2.4) {
        p.face = bearing(b.x - p.x, b.z - p.z);
        p.faceUntil = w.t + 0.16;
      }
      go(p, c2Pt, (gap(p, c2Pt) > 5 ? 7.95 : 6.75) + formPace, 'screen');
    } else if (q) {
      // Human-like marking precision: high-mental/high-press defenders read runs tightly; raw, attack-minded, or tired 70'+ defenders leave natural pockets!
      // Keep last-line CBs disciplined inside own 28m so the goalmouth doesn't gift cheap 1v1 breakaways!
      const g = Math.max(0.2, gap(q, goal));
      const markSkill = clamp(((p.mental || 5.5) * 0.45 + (p.press || 5.5) * 0.40 + (p.pref.xDefense || 0) * 0.75) / 8.5, 0.50, 1.16);
      const fatigueSlack = p.energy < 0.62 ? (0.62 - p.energy) * 2.2 : 0;
      const cbBoxClamp = (p.back && !p.wide && X < 30) ? 0.25 : 1.0;
      const humanSlack = (Math.max(0, (1.0 - markSkill) * 1.10) + fatigueSlack) * cbBoxClamp;
      const tight = lowBlock ? -0.45 : counterBlock ? -0.28 : (highPress && X < 56) ? 1.15 : highPress ? 0.42 : 0;
      const qAttack = Math.max(0, -q.vx * d);
      const cbGoalSidePad = (p.back && !p.wide && g < 32) ? 0.48 : 0;
      const cushion = ((ballUncovered && qAttack > 1.2 && g > 14) ? 0.95 : 0) + cbGoalSidePad;
      const offset = Math.max(0.95, (g < 19 ? 1.40 : g < 32 ? 2.02 : 3.0) + (fastMode ? 0.16 : 0) + tight + cushion + humanSlack * 0.65);
      const projT = clamp(0.11 + markSkill * 0.16 - fatigueSlack * 0.08, 0.08, 0.28);
      let mx = q.x + (goal.x - q.x) / g * offset + q.vx * (qAttack > 1.2 ? projT : projT * 0.78);
      let mz = q.z + (34 - q.z) / g * offset + q.vz * (projT * 0.80);
      // Far-weak-side marking defender pinches inside goal-side instead of hugging the opposite touchline >22m from the ball!
      if (!highPress && Math.abs(q.z - z) > 22) {
        mz += (34 - mz) * 0.40;
      }
      // Keep marking back-line defenders aligned within +/-2.2m of shared line depth (and strictly goal-side of ball inside own third!)
      if (p.back) {
        const cbMarkMax = (!p.wide && X < 40) ? Math.min(line + 1.0, Math.max(minLine, seenX - 2.2)) : (line + 2.2);
        const mDepth = clamp(depth(w, s, mx), Math.max(minLine, line - 2.0), cbMarkMax);
        mx = pos(w, s, mDepth, mz).x;
      }
      const mDest = { x: mx, z: clamp(mz, 3.2, 64.8) };
      if (openMid && secondPress) {
        const minM = 7.2;
        const mdx = mDest.x - seen.x, mdz = mDest.z - seen.z, md = Math.hypot(mdx, mdz);
        if (md < minM && md > 0.01) {
          mDest.x = clamp(seen.x + (mdx / md) * minM, 3.0, 102.0);
          mDest.z = clamp(seen.z + (mdz / md) * minM, 3.2, 64.8);
        }
      }
      if (r <= 10.5 && gap(p, q) < 3.5 && gap(p, mDest) < 2.2 && depth(w, s, p.x) <= depth(w, s, q.x) + 1.5) {
        p.face = bearing(b.x - p.x, b.z - p.z);
        p.faceUntil = w.t + 0.16;
      }
      const highMarkDrag = (highPress && X < 56) ? 0.84 : 1.0;
      const trackPace = (g < 30 || qAttack > 1.8 ? 8.25 : Math.min(7.2, 2.7 + gap(p, q) * 0.42)) * clamp(0.92 + markSkill * 0.09, 0.90, 1.04) * highMarkDrag + formPace;
      go(p, mDest, trackPace, 'mark');
    } else {
      // Layer 3: Disciplined Two-Bank Positional Shifting Block (no youth ball-chasing, with authentic player workrate differences!)
      const isOutlet = (p === outletMan && (
        counterBlock ? X > 18
        : lowBlock ? X > 66
        : X > 30
      )) || (counterBlock && p.front && p.pref.xRun >= 1 && X > 28 && obey >= 0.80);
      const pX = depth(w, s, p.x);
      const isSweeperCb = p === sweeperCb || (cbSteppedOut && p.back && !p.wide);
      const centralDanger = isSweeperCb && X < 46 && Math.abs(z - 34) < 18.5;
      let tx;
      if (isOutlet) {
        tx = clamp(anchorX + (counterBlock ? 20 : 11) + p.pref.xRun * 1.6, 40, counterBlock ? 82 : 76);
      } else if (p.back) {
        // Flat Back-Four Law + Own-Third Central Corridor Lock against 1v1 central breakaways!
        const ballSideFb = p.wide && Math.sign(p.lane) === Math.sign(z - 34) && Math.abs(z - 34) > 10;
        const offset = isSweeperCb ? -1.35 : ballSideFb ? 0.5 : 0.0;
        tx = line + offset;
        if (centralDanger) tx = clamp(Math.min(tx, Math.min(seenX, X) - 4.6), 2.4, 36.0);
        else if (!p.wide && X < 44) tx = Math.min(tx, Math.max(minLine, seenX - (isSweeperCb ? 4.8 : 3.2)));
        else if (isSweeperCb) tx = Math.min(tx, Math.max(minLine, seenX - 3.6));
        tx = Math.max(centralDanger ? 2.4 : minLine, tx);
      } else if (p.front) {
        const dropBias = lowBlock ? -7.5 * obey : counterBlock ? -2.8 * obey : highPress ? 8.0 * obey : possPress ? 3.5 * obey : 0;
        tx = clamp(Math.max(line + bankSep + 4.8, Math.min(X + 4.5, line + bankSep + 8.5)) + dropBias, lowBlock ? 19 : 24, highPress ? 75 : possPress ? 68 : 64);
      } else {
        // Second Parallel Bank (Midfield Line): clearly tracks tactical height across all 5 orders while staying compactly linked!
        const bandStagger = (p.band - 0.5) * 1.1;
        const desiredMid = line + bankSep + bandStagger + lineBias * 0.08;
        const minMidAhead = X < 26 ? line + 4.02 : line + 4.16;
        const maxMidX = highPress ? 48.4 : possPress ? 42.2 : order === 'wing' ? 40.2 : counterBlock ? 33.6 : lowBlock ? 28.8 : 38.2;
        const maxMidGap = line + (highPress ? 4.42 : possPress ? 4.32 : lowBlock ? 4.16 : 4.28);
        const ballLinkedCap = X < 64 ? Math.min(desiredMid, X - 0.6) : desiredMid;
        tx = clamp(Math.max(minMidAhead, ballLinkedCap), minMidAhead, Math.max(minMidAhead, Math.min(maxMidX, maxMidGap)));
      }

      const isWeakSide = (z - 34) * (p.lane || 0) < -4.0;
      const farWideBall = Math.abs(z - 34) > 14.0;
      const weakTuck = isWeakSide ? (farWideBall ? 0.60 : X < 30 ? 0.58 : 0.61) : 0.85;
      const tacticalW = lowBlock ? 0.68 : counterBlock ? 0.73 : order === 'wing' ? 0.81 : 0.75;
      const ownThirdCentral = !highPress && X < 40 && Math.abs(z - 34) < 17;
      const backHalfSpan = (ownThirdCentral && !p.wide) ? 5.4 : X < 38 ? 12.2 : 14.5;
      const laneHalfSpan = (isSweeperCb ? (ownThirdCentral ? 2.2 : 3.0) : isOutlet ? 10.2 : p.back ? backHalfSpan : p.front ? 13.6 : 14.2) * tacticalW * weakTuck;
      // Calmer zonal shifting: hold positional lanes compactly while keeping central CBs tight in own third
      const basePull = isSweeperCb ? (ownThirdCentral ? 0.84 : 0.70) : isOutlet ? 0.30 : p.back ? (ownThirdCentral && !p.wide ? 0.74 : X < 40 ? 0.56 : 0.42) : p.front ? 0.36 : 0.42;
      const ballPull = (isWeakSide && farWideBall && p.wide && !isSweeperCb) ? Math.min(basePull, 0.25) : basePull;
      let tz = centralDanger
        ? clamp(seen.z + (34 - seen.z) * 0.14, 20.0, 48.0)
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
          const minG = fGroup === myGroup ? 6.2 : 4.6;
          const ox = f.tx ?? f.x, oz = f.tz ?? f.z;
          const dx = dest.x - ox, dz = dest.z - oz;
          const gd = Math.hypot(dx, dz);
          if (gd < minG && gd > 0.01) {
            const push = (minG - gd) * 0.65;
            dest.z = clamp(dest.z + (dz / gd) * push * 0.92, 4.2, 63.8);
            if (fGroup !== 0) dest.x = clamp(dest.x + (dx / gd) * push * 0.24, 3.0, 102.0);
          }
        }
        // Keep non-pressing zonal defenders >= 8.0m away from ball-side traffic in open field (X>=21.5) while staying compact inside own box!
        if (openMid) {
          const bdx = dest.x - seen.x, bdz = dest.z - seen.z;
          const bd = Math.hypot(bdx, bdz);
          const minBallSep = secondPressNear ? 8.5 : (p.back && X < 27 ? 6.8 : 7.4);
          if (bd < minBallSep && bd > 0.01) {
            const pushB = (minBallSep - bd) * 0.85;
            dest.z = clamp(dest.z + (bdz / bd) * pushB * 0.90, 4.2, 63.8);
            dest.x = clamp(dest.x + (bdx / bd) * pushB * (p.back ? 0.25 : 0.34), 4.0, 101.0);
          }
        }
      } else if (!isSweeperCb && openMid && secondPress) {
        // Non-sweeper CB keeps goalmouth lane without drifting inside the 5m ball circle when 2 pressers are already engaged (never push upfield past ball)!
        const bdx = dest.x - seen.x, bdz = dest.z - seen.z;
        const bd = Math.hypot(bdx, bdz);
        const minCbSep = 6.8;
        if (bd < minCbSep && bd > 0.01) {
          const pushB = (minCbSep - bd) * 0.75;
          dest.z = clamp(dest.z + (bdz / bd) * pushB * 0.80, 16.0, 52.0);
          const safeGoalSideX = pos(w, s, Math.max(2.4, Math.min(depth(w, s, dest.x), seenX - 2.4)), dest.z).x;
          dest.x = safeGoalSideX;
        }
      }

      const distDest = gap(p, dest);
      const sweeperUrgent = centralDanger && (pX > tx + 0.35 || Math.abs(p.z - tz) > 2.2);
      const fbCatchup = sweeperUrgent || (p.back && (pX > tx + 1.8 || (!p.wide && Math.abs(p.z - tz) > 7.5)));
      const midCatchup = !p.back && !p.front && pX > tx + 1.6;
      const outOfPosition = fbCatchup || midCatchup || pX > tx + 2.2 || distDest > 5.5 || (p.back && pX > seenX - 1.2) || (ballUncovered && p.back && pX > tx + 1.4);
      // Human workrate differentiation: attack-minded/low-defense wingers & forwards recover a beat slower than disciplined workhorses!
      const lazyRecovery = ((p.front || p.wide) && !p.back && ((p.pref.xDefense || 0) < 0 || ((p.pref.xRun || 0) > 0 && (p.pref.xObey || 0) <= 0))) ? 0.88 : 1.0;
      const catchupV = highPress ? 7.45 : 8.95;
      const cruiseV = X > 66 ? 3.55 : isOutlet ? 3.85 : 4.45;
      const v = (fbCatchup || midCatchup ? catchupV : outOfPosition ? (highPress ? 6.65 : 7.35) * lazyRecovery : cruiseV) + formPace;
      if (!outOfPosition && distDest < 1.8 && r < 14) {
        p.face = bearing(b.x - p.x, b.z - p.z);
        p.faceUntil = w.t + 0.16;
      }
      go(p, dest, v, isOutlet ? 'outlet' : 'cover');
    }
  }

  // Open-field 3rd-man anti-swarm discipline (X >= 17.5): 2 closest defenders press/double freely; 3rd+ defender immediately peels out to >=7.6m passing-lane cover instead of piling into a 3-man scrum!
  if (openMid && !gkHolding) {
    const byBall = players.slice().sort((a, c) => gap(a, b) - gap(c, b));
    for (let k = 2; k < byBall.length; k++) {
      const p = byBall[k];
      const curD = gap(p, b);
      const tgtD = Math.hypot((p.tx ?? p.x) - b.x, (p.tz ?? p.z) - b.z);
      if (curD < 5.8 || tgtD < 6.8) {
        const rx = (curD > 0.1 ? (p.x - b.x) : (goal.x - b.x));
        const rz = (curD > 0.1 ? (p.z - b.z) : (p.lane || 1) * 4);
        const rLen = Math.max(0.1, Math.hypot(rx, rz));
        const gx = (goal.x - b.x) / Math.max(1, gap(b, goal));
        const dirX = (rx / rLen) * 0.65 + gx * 0.35;
        const dirZ = (rz / rLen) * 0.85;
        const dLen = Math.max(0.1, Math.hypot(dirX, dirZ));
        const safePt = {
          x: clamp(b.x + (dirX / dLen) * 7.8, 3.0, 102.0),
          z: clamp(b.z + (dirZ / dLen) * 7.8, 3.6, 64.4),
        };
        go(p, safePt, Math.max(p.pace || 6.5, 7.8), p.job === 'mark' ? 'mark' : 'screen');
        p.next = Math.min(p.next, w.t + 0.10);
      }
    }
  }
}
