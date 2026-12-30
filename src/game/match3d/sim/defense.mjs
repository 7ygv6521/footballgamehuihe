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

  const threat = w.own || b;
  const seen = { x: clamp(b.x + threat.vx * 0.25, 0.5, 104.5), z: clamp(b.z + threat.vz * 0.25, 0.6, 67.4) };
  const seenX = depth(w, s, seen.x);

  // Real-time vertical anchor: never let a lagging w.center strand midfielders upfield during transitions!
  const pivot = depth(w, s, w.center?.x ?? b.x);
  const anchorX = Math.min(X, pivot * 0.35 + X * 0.65);

  // Authentic Defensive Line Principle (Ball Covered vs Uncovered + Deepest Threatening Runner):
  // If opponent carrier has time/space (>3.0m) AND faces our goal, back line MUST DROP to protect depth against through-balls!
  // Only when carrier is tightly covered/pressed or facing backwards can the back line squeeze up!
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

  // Track opposing attackers threatening to run in behind the defensive line (0.58s velocity projection)
  let deepestThreatX = 99;
  for (const opp of w.teams[1 - s]) {
    if (!opp.i || opp.out || opp === w.own) continue;
    const oX = depth(w, s, opp.x);
    const runAtGoal = Math.max(0, -opp.vx * d);
    const projX = depth(w, s, opp.x + opp.vx * (runAtGoal > 1.2 ? 0.62 : 0.28));
    if (projX < X + 12 && projX < deepestThreatX) deepestThreatX = projX;
  }

  // Check if at least one non-back or back defender is genuinely goal-side ahead of the ball
  const hasGoalSide = players.some(p => depth(w, s, p.x) <= seenX + 1.0 && gap(p, seen) < 28);
  const hasMidGoalSide = players.some(p => !p.back && depth(w, s, p.x) <= seenX + 1.0 && gap(p, seen) < 18);

  // Layer 1 (Frontal Handoff Presser): strongly prefer a goal-side defender stepping UP to confront the carrier!
  // In the opponent's half (X > 50), forwards lead the first pressing wave so midfielders stay compactly linked with the back four!
  const pressCost = p => {
    const pX = depth(w, s, p.x);
    const behind = pX - seenX;
    const behindPen = behind > 0.85
      ? (hasGoalSide ? (1.45 + behind * 0.28) : (0.45 + behind * 0.10))
      : 0;
    const sticky = (p.job === 'press' && behind <= 0.9) ? -0.22 : 0;
    const backHold = (p.back && X > 44 && hasMidGoalSide) ? 0.55 : 0;
    const frontLeadHigh = (p.front && X > 50) ? -0.62 : (p.front && X < 34 && hasMidGoalSide) ? 0.45 : 0;
    const midHoldHigh = (!p.back && !p.front && X > 58) ? 0.48 : 0;
    const goalCorridor = behind <= 0.85 ? Math.abs(p.z - (seen.z + (34 - seen.z) * 0.14)) * 0.025 : 0;
    return arrival(p, seen) - 0.09 * p.pref.xDefense + sticky + behindPen + backHold + frontLeadHigh + midHoldHigh + goalCorridor;
  };

  let lead = players[0], minCost = pressCost(lead);
  for (const p of players) {
    const c = pressCost(p);
    if (c < minCost) { lead = p; minCost = c; }
  }
  if (lead && lead.job !== 'press') lead.next = Math.min(lead.next, w.t);

  // FIFA Law 12: when opposing goalkeeper holds ball in hands, attackers drop to a respectful ~7m screen instead of obstructing!
  const gkHolding = Boolean(w.own && !w.own.i && w.own.hands > w.t);

  // Layer 2A (Situational 2v1 Double-Team / Pressing Trap):
  const sidelineTrap = Math.abs(seen.z - 34) > 20.5 && X < 48 && !lowBlock;
  const boxTrap = X < 36 && (!lowBlock || X < 34);
  const highTrap = highPress && X > 54;
  const allowDouble = !gkHolding && (highTrap || sidelineTrap || boxTrap);
  let secondPress = null;
  if (allowDouble) {
    const maxDoubleDist = highTrap ? 13.0 : boxTrap ? (lowBlock ? 12.5 : 12.0) : 13.5;
    let best2 = 1e4;
    for (const p of players) {
      if (p === lead) continue;
      if (p.back && !p.wide && X > 24) continue; // Keep central defenders protecting breakaway depth!
      const dToSeen = gap(p, seen);
      if (dToSeen > maxDoubleDist) continue;
      const behind = depth(w, s, p.x) - seenX;
      const c = arrival(p, seen) + (behind > 1.5 ? 0.55 : 0) - 0.06 * p.pref.xDefense;
      if (c < best2) { best2 = c; secondPress = p; }
    }
    if (secondPress && secondPress.job !== 'press') secondPress.next = Math.min(secondPress.next, w.t);
  }

  // Track if a center-back stepped up to press so partner CB tucks centrally & drops deeper to sweep breakaways!
  const cbSteppedOut = Boolean((lead?.back && !lead.wide) || (secondPress?.back && !secondPress.wide));

  // Permanent Anchor Sweeper CB: keep the deepest central defender protecting goal-side depth against 1v1 breakaways!
  // High Press (attack) intentionally pushes the whole back line up (high-risk, high-reward), whereas other shapes lock a sweeper CB!
  const sweeperCb = (!highPress && X > 14)
    ? players
        .filter(p => p.back && !p.wide && p !== lead && p !== secondPress)
        .sort((a, b) => depth(w, s, a.x) - depth(w, s, b.x))[0] || null
    : null;

  // Layer 2B (Permanent Close Cover-Support behind Lead, strictly goal-side of the ball):
  const goalDist = Math.max(1, gap(seen, goal));
  const coverDist = clamp(goalDist * (highPress ? 0.15 : 0.21), highPress ? 4.4 : 5.4, highPress ? 6.8 : 8.8);
  const rawCoverX = clamp(seen.x + (goal.x - seen.x) * (coverDist / goalDist), 2.5, 102.5);
  const safeCoverDepth = Math.min(depth(w, s, rawCoverX), Math.max(5.5, seenX - (highPress ? 2.6 : 4.2)));
  const coverPoint = pos(
    w,
    s,
    safeCoverDepth,
    clamp(seen.z + (34 - seen.z) * clamp(0.18 + (Math.abs(seen.z - 34) > 16 ? 0.09 : 0), 0.16, 0.30), 6, 62),
  );
  let cover = null, lowCover = 1e3;
  for (const p of players) {
    if (p === lead || p === secondPress || p === sweeperCb) continue;
    // Don't pull central defenders away from central depth if partner CB already stepped out!
    if (!highPress && cbSteppedOut && p.back && !p.wide && X > 22) continue;
    const pX = depth(w, s, p.x);
    const c = gap(p, coverPoint) - (p.job === 'screen' ? 2.4 : 0) + (p.front ? 5.5 : 0) + (pX > seenX + 1.5 ? 5.0 : 0);
    if (c < lowCover) { lowCover = c; cover = p; }
  }

  // Second central shot-blocker / D-zone protector in own half (lowBlock / counterBlock)
  const screen2Dist = clamp(goalDist * 0.29, 7.5, 11.5);
  const screen2Point = {
    x: clamp(seen.x + (goal.x - seen.x) * (screen2Dist / goalDist), 4.0, 101.0),
    z: clamp(seen.z + (34 - seen.z) * 0.36, 12, 56),
  };
  let cover2 = null;
  if ((lowBlock || counterBlock) && X < 52) {
    let bestC2 = 1e3;
    for (const p of players) {
      if (p === lead || p === secondPress || p === cover || p === sweeperCb || p.front) continue;
      const c = gap(p, screen2Point) + (p.back && !p.wide ? 2.5 : 0);
      if (c < bestC2 && c < 18) { bestC2 = c; cover2 = p; }
    }
  }

  // Pre-compute baseline defensive line depth so back-line defenders NEVER get dragged upfield ahead of the ball by mark!
  const baseLineBias = highPress ? 16.5 : possPress ? 1.6 : order === 'wing' ? 1.0 : counterBlock ? -4.2 : lowBlock ? -4.2 : 0;
  const uncoveredShift = ballUncovered
    ? (highPress ? 0.0 : lowBlock ? -3.4 : counterBlock ? -4.4 : -4.2)
    : (highPress ? 3.6 : lowBlock ? 0.8 : 2.2);
  const refMinLine = lowBlock ? 12.2 : highPress ? 14.5 : counterBlock ? 7.2 : 6.0;
  const refMaxLine = highPress ? (ballUncovered ? 60 : 65) : lowBlock ? 34 : counterBlock ? 38 : (ballUncovered ? 40 : 47);
  let refLine = clamp(Math.min(anchorX, X + 1.5) - 10.2 + baseLineBias + uncoveredShift, refMinLine, refMaxLine);
  if (!highPress && deepestThreatX < 58) {
    const refShoulder = ballUncovered ? (lowBlock ? -1.4 : -1.2) : 1.0;
    refLine = Math.min(refLine, Math.max(refMinLine, deepestThreatX + refShoulder));
  }

  // Dangerous off-ball opponents to mark (prioritize runners attacking behind the last line!)
  const posts = w.teams[1 - s].filter(p => p.i && !p.out && p !== w.own).map(p => {
    const x = depth(w, s, p.x), u = Math.abs(p.z - 34), attack = Math.max(0, -p.vx * d);
    const breakThreat = (ballUncovered && attack > 1.0 && x < 56) ? 6.5 : 0;
    return { p, x, attack, k: x + u * 0.34 - attack * 0.78 - breakThreat + (gap(p, b) > 40 ? 5.0 : 0) - p.shoot * 0.28 };
  }).filter(o => o.x < Math.min(X + 16, 56) && o.k < 52 && (o.x < 30 || o.attack > 1.2 || Math.abs(o.p.z - z) < 28)).sort((a, b) => a.k - b.k);

  const mark = new Map();
  for (const o of posts) {
    const q = o.p;
    let chosen, best = 1e4;
    for (const p of players) {
      if (p === lead || p === secondPress || p === cover || p === cover2 || mark.has(p)) continue;
      if (p.front && o.x > (lowBlock ? 34 : 24)) continue;
      // Anchor sweeper CB only marks an attacker already threatening behind/at the last line (never pulled upfield!)
      if (p === sweeperCb && o.x > Math.min(refLine + 3.5, X - 1.5)) continue;
      // Back-line defenders NEVER step past the ball + refLine to mark an upfield decoy leaving empty space behind!
      if (p.back && o.x > Math.min(X + 2.0, refLine + 6.5)) continue;
      // Midfielders stay compactly linked with the dropping backline instead of leaving a chasm between lines!
      if (!p.back && !p.front && o.x > Math.min(X + 1.0, refLine + 5.0)) continue;
      const c = gap(p, q) - Number(p.watch === q.id) * 2.5 + (p.back ? 0 : 1.1) + 0.075 * Math.abs(q.z - (34 + p.lane * 15));
      if (c < best) { best = c; chosen = p; }
    }
    if (chosen && best < Math.max(12, 28 - o.x * 0.24)) mark.set(chosen, q);
  }

  // Only ONE fastest forward stays high as counter-outlet; all other forwards track back to compress midfield!
  const outletMan = players.filter(p => p.front).sort((a, b) => b.run - a.run)[0] || null;
  const fastMode = (w.halfSecs || 105) <= 140;

  for (const p of players) {
    if (p.next > w.t) continue;
    const obey = obeyFactor(w, p);
    const lineBias = baseLineBias * (0.55 + 0.45 * obey);
    const minLine = refMinLine;
    const maxLine = refMaxLine;
    // Authentic defensive line depth: protect behind when ball is uncovered; squeeze up when ball is covered!
    let line = clamp(Math.min(anchorX, X + 1.5) - 10.2 + lineBias + uncoveredShift, minLine, maxLine);
    // Striker-shoulder protection: never leave a fast forward unguarded behind the back four (except bold high-press attack)!
    if (!highPress && deepestThreatX < 58) {
      const shoulderMargin = ballUncovered
        ? (lowBlock ? -1.4 : counterBlock ? -1.6 : -1.2)
        : 1.0;
      line = Math.min(line, Math.max(minLine, deepestThreatX + shoulderMargin));
    }

    const q = mark.get(p), r = gap(p, b);
    const close = p === lead || p === secondPress || p === cover || (q && gap(p, q) < 7);
    read(w, p, close ? 0.12 : r < 22 ? 0.19 : 0.29);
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
        : (lowBlock || counterBlock ? 9.15 : 8.65)) + formPace;
      const dest = { x: seen.x + (goal.x - seen.x) * buffer / step, z: seen.z + (34 - seen.z) * buffer / step };
      const goalSide = depth(w, s, p.x) <= X + 1.2;
      if (r >= 1.15 && r <= 4.4 && goalSide && gap(p, dest) < 2.2) {
        p.face = bearing(b.x - p.x, b.z - p.z);
        p.faceUntil = w.t + 0.16;
      }
      go(p, dest, v, 'press');
    } else if (p === secondPress) {
      const step = clamp(gap(seen, goal), 0.1, 100);
      const insideShift = seen.z < 34 ? 2.45 : -2.45;
      const cutZ = clamp(seen.z + insideShift + (34 - seen.z) * 0.14, 3.2, 64.8);
      const cutX = seen.x + (goal.x - seen.x) * Math.min(2.65, step * 0.24) / step;
      const cutDest = { x: cutX, z: cutZ };
      if (r <= 4.5 && depth(w, s, p.x) <= X + 1.5 && gap(p, cutDest) < 2.2) {
        p.face = bearing(b.x - p.x, b.z - p.z);
        p.faceUntil = w.t + 0.16;
      }
      go(p, cutDest, (X < 40 ? 8.15 : 7.55) + formPace, 'press');
    } else if (p === cover) {
      if (r <= 8.5 && depth(w, s, p.x) <= X + 1.5 && gap(p, coverPoint) < 2.4) {
        p.face = bearing(b.x - p.x, b.z - p.z);
        p.faceUntil = w.t + 0.16;
      }
      go(p, coverPoint, (gap(p, coverPoint) > 5 ? 8.65 : 7.45) + formPace, 'screen');
    } else if (p === cover2) {
      if (r <= 9.0 && depth(w, s, p.x) <= X + 1.5 && gap(p, screen2Point) < 2.4) {
        p.face = bearing(b.x - p.x, b.z - p.z);
        p.faceUntil = w.t + 0.16;
      }
      go(p, screen2Point, (gap(p, screen2Point) > 5 ? 8.45 : 7.15) + formPace, 'screen');
    } else if (q) {
      const g = Math.max(0.2, gap(q, goal));
      const tight = lowBlock ? -0.38 : counterBlock ? -0.32 : highPress ? 0.30 : 0;
      // When ball is uncovered and opponent is sprinting toward our goal, stay slightly deeper goal-side so they can't spin past on 1 through-ball!
      const qAttack = Math.max(0, -q.vx * d);
      const cushion = (ballUncovered && qAttack > 1.2 && g > 14) ? 0.95 : 0;
      const offset = Math.max(0.78, (g < 19 ? 1.38 : g < 32 ? 1.98 : 3.0) + (fastMode ? 0.16 : 0) + tight + cushion);
      const x = q.x + (goal.x - q.x) / g * offset + q.vx * (qAttack > 1.2 ? 0.28 : 0.20);
      const zz = q.z + (34 - q.z) / g * offset + q.vz * 0.22;
      const mDest = { x, z: zz };
      if (r <= 10.5 && gap(p, q) < 3.5 && gap(p, mDest) < 2.2 && depth(w, s, p.x) <= depth(w, s, q.x) + 1.5) {
        p.face = bearing(b.x - p.x, b.z - p.z);
        p.faceUntil = w.t + 0.16;
      }
      go(p, mDest, (g < 30 || qAttack > 2.0 ? 8.85 : Math.min(7.9, 2.8 + gap(p, q) * 0.45)) + formPace, 'mark');
    } else {
      // Layer 3: Compact Ball-Side Shifting Block with Central Sweeper Depth!
      const isOutlet = p === outletMan && (
        counterBlock ? X > 22
        : lowBlock ? X > 54
        : X > 28
      );
      const pX = depth(w, s, p.x);
      const isSweeperCb = p === sweeperCb || (cbSteppedOut && p.back && !p.wide);
      let tx;
      if (isOutlet) {
        tx = clamp(anchorX + (counterBlock ? 17 : 11) + p.pref.xRun * 1.4, 38, counterBlock ? 82 : 76);
      } else if (p.back) {
        tx = line + (isSweeperCb ? -1.6 : p.wide && Math.sign(p.lane) === Math.sign(z - 34) ? 1.4 : p.wide ? 0.5 : 0);
        if (isSweeperCb) tx = Math.min(tx, Math.max(minLine, seenX - 3.6));
        tx = Math.max(minLine, tx);
      } else if (p.front) {
        const dropBias = lowBlock ? -5.0 : counterBlock ? -2.5 : highPress ? 6.5 : 0;
        tx = clamp(Math.min(X + 4.5, line + 14.0) + dropBias, lowBlock ? 18 : 20, highPress ? 72 : 64);
      } else {
        // Midfield band moves as a compact accordion 2.3-4.5m ahead of the back four!
        const midLine = line + 2.3 + (p.band - 0.38) * 2.0 + lineBias * 0.12;
        tx = clamp(Math.min(midLine, X < 64 ? X - 1.2 : X + 1.0), lowBlock ? 11.0 : 10.0, highPress ? 62 : 52);
      }

      const isWeakSide = (z - 34) * (p.lane || 0) < -3.5;
      const weakTuck = isWeakSide ? (X < 34 ? 0.65 : 0.72) : 0.90;
      const tacticalW = lowBlock ? 0.72 : counterBlock ? 0.76 : order === 'wing' ? 0.88 : 0.80;
      const laneHalfSpan = (isSweeperCb ? 4.8 : isOutlet ? 7.5 : p.back ? 12.2 : p.front ? 12.6 : 12.4) * tacticalW * weakTuck;
      const ballPull = isSweeperCb ? 0.42 : isOutlet ? 0.48 : p.back ? 0.56 : p.front ? 0.54 : 0.60;
      const tz = clamp(34 + (p.lane || 0) * laneHalfSpan + (z - 34) * ballPull, 5.5, 62.5);

      const dest = pos(w, s, tx, tz);
      const distDest = gap(p, dest);
      const outOfPosition = pX > tx + 1.4 || distDest > 4.6 || (p.back && pX > seenX - 1.2) || (ballUncovered && p.back && pX > tx + 0.9);
      const v = (outOfPosition ? 9.05 : isOutlet ? 5.65 : 6.75) + formPace;
      // Only face ball while already settled in position (<1.6m micro-step); otherwise open hips and run forward!
      if (!outOfPosition && distDest < 1.6 && r < 18) {
        p.face = bearing(b.x - p.x, b.z - p.z);
        p.faceUntil = w.t + 0.16;
      }
      go(p, dest, v, isOutlet ? 'outlet' : 'cover');
    }
  }
}
