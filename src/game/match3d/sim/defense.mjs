import { bearing, topSpeed, gap, dir, depth, clamp, pos, obeyFactor } from './world.mjs';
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

  // Check if at least one non-back or back defender is genuinely goal-side ahead of the ball
  const hasGoalSide = players.some(p => depth(w, s, p.x) <= seenX + 1.0 && gap(p, seen) < 28);
  const hasMidGoalSide = players.some(p => !p.back && depth(w, s, p.x) <= seenX + 1.0 && gap(p, seen) < 18);

  // Layer 1 (Frontal Handoff Presser): strongly prefer a goal-side defender stepping UP to confront the carrier!
  // If the current presser gets beaten (dx > 0.9m behind ball), drop sticky bonus and hand off immediately!
  const pressCost = p => {
    const pX = depth(w, s, p.x);
    const behind = pX - seenX; // <=0 = goal-side (in front of carrier), >0 = chasing from behind!
    const behindPen = behind > 0.85
      ? (hasGoalSide ? (1.45 + behind * 0.28) : (0.45 + behind * 0.10))
      : 0;
    const sticky = (p.job === 'press' && behind <= 0.9) ? -0.22 : 0;
    const backHold = (p.back && X > 50 && hasMidGoalSide) ? 0.38 : 0;
    const frontLazy = (p.front && X < 34 && hasMidGoalSide) ? 0.45 : 0;
    // Slight bonus for being directly between carrier and goal (central blocking corridor)
    const goalCorridor = behind <= 0.85 ? Math.abs(p.z - (seen.z + (34 - seen.z) * 0.14)) * 0.025 : 0;
    return arrival(p, seen) - 0.09 * p.pref.xDefense + sticky + behindPen + backHold + frontLazy + goalCorridor;
  };

  let lead = players[0], minCost = pressCost(lead);
  for (const p of players) {
    const c = pressCost(p);
    if (c < minCost) { lead = p; minCost = c; }
  }
  // Instant frontal handoff: the moment pressing duty switches to a frontal defender, wake them immediately (0ms lag)!
  if (lead && lead.job !== 'press') lead.next = Math.min(lead.next, w.t);

  // Layer 2A (Situational 2v1 Double-Team / Pressing Trap):
  // High press squeezes aggressively in opponent half (X > 36); other tactics double-team in own half traps (X < 48 / X < 36)
  const sidelineTrap = Math.abs(seen.z - 34) > 20.5 && X < 48 && !lowBlock;
  const boxTrap = X < 36 && (!lowBlock || X < 28);
  const highTrap = highPress && X > 36;
  const allowDouble = highTrap || sidelineTrap || boxTrap;
  let secondPress = null;
  if (allowDouble) {
    const maxDoubleDist = highTrap ? 19.0 : boxTrap ? 12.0 : 13.5;
    let best2 = 1e4;
    for (const p of players) {
      if (p === lead) continue;
      if (p.back && !p.wide && X > 26) continue;
      const dToSeen = gap(p, seen);
      if (dToSeen > maxDoubleDist) continue;
      const behind = depth(w, s, p.x) - seenX;
      const c = arrival(p, seen) + (behind > 1.5 ? 0.55 : 0) - 0.06 * p.pref.xDefense;
      if (c < best2) { best2 = c; secondPress = p; }
    }
    if (secondPress && secondPress.job !== 'press') secondPress.next = Math.min(secondPress.next, w.t);
  }

  // Layer 2B (Permanent Close Cover-Support behind Lead):
  // Sits 4.5-6.8m goal-side & tucked inside lead so if lead gets beaten 1v1, cover steps up instantly!
  const goalDist = Math.max(1, gap(seen, goal));
  const coverDist = clamp(goalDist * 0.17, 4.6, 7.0);
  const coverPoint = {
    x: clamp(seen.x + (goal.x - seen.x) * (coverDist / goalDist), 2.5, 102.5),
    z: clamp(seen.z + (34 - seen.z) * clamp(0.18 + (Math.abs(seen.z - 34) > 16 ? 0.09 : 0), 0.16, 0.30), 6, 62),
  };
  let cover = null, lowCover = 1e3;
  for (const p of players) {
    if (p === lead || p === secondPress) continue;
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
      if (p === lead || p === secondPress || p === cover || p.front) continue;
      const c = gap(p, screen2Point) + (p.back && !p.wide ? 2.5 : 0);
      if (c < bestC2 && c < 18) { bestC2 = c; cover2 = p; }
    }
  }

  // Dangerous off-ball opponents to mark (skip irrelevant far-side touchline players outside the box so our block stays compact!)
  const posts = w.teams[1 - s].filter(p => p.i && !p.out && p !== w.own).map(p => {
    const x = depth(w, s, p.x), u = Math.abs(p.z - 34), attack = Math.max(0, -p.vx * d);
    return { p, x, k: x + u * 0.36 - attack * 0.56 + (gap(p, b) > 36 ? 5.5 : 0) - p.shoot * 0.28 };
  }).filter(o => o.x < Math.min(X + 14, 48) && o.k < 48 && (o.x < 24 || Math.abs(o.p.z - z) < 28)).sort((a, b) => a.k - b.k);

  const mark = new Map();
  for (const o of posts) {
    const q = o.p;
    let chosen, best = 1e4;
    for (const p of players) {
      if (p === lead || p === secondPress || p === cover || p === cover2 || mark.has(p)) continue;
      if (p.front && o.x > (lowBlock ? 34 : 24)) continue;
      const c = gap(p, q) - Number(p.watch === q.id) * 2.5 + (p.back ? 0 : 1.1) + 0.075 * Math.abs(q.z - (34 + p.lane * 15));
      if (c < best) { best = c; chosen = p; }
    }
    if (chosen && best < Math.max(12, 28 - o.x * 0.24)) mark.set(chosen, q);
  }

  // Only ONE fastest forward stays high as counter-outlet; all other forwards track back to compress midfield!
  const outletMan = players.filter(p => p.front).sort((a, b) => b.run - a.run)[0] || null;

  const baseLineBias = highPress ? 12.2 : possPress ? 2.2 : order === 'wing' ? 1.6 : counterBlock ? -3.5 : lowBlock ? -5.8 : 0;
  const fastMode = (w.halfSecs || 105) <= 140;

  for (const p of players) {
    if (p.next > w.t) continue;
    const obey = obeyFactor(w, p);
    const lineBias = baseLineBias * (0.55 + 0.45 * obey);
    const minLine = lowBlock ? 8.0 : counterBlock ? 8.2 : 6.0;
    // Compact vertical block: back line sits 12.5m behind real anchorX (never leaving 20m gaps!)
    const line = clamp(Math.min(anchorX, X + 2) - 12.8 + lineBias, minLine, highPress ? 66 : lowBlock ? 43 : 54);
    const q = mark.get(p), r = gap(p, b);
    const close = p === lead || p === secondPress || p === cover || (q && gap(p, q) < 7);
    read(w, p, close ? 0.12 : r < 22 ? 0.19 : 0.29);
    p.watch = q?.id || 0;
    const formPace = 0.14 * clamp(p.formTier || 0, -2, 2);

    if (p === lead) {
      const step = clamp(gap(seen, goal), 0.1, 100);
      // Tight, purposeful frontal engagement (close enough to force passes/1v1s without piling into scrums!)
      let buffer = X > 54 && r > 2.0 ? Math.min(2.8, 1.25 + 0.065 * r) : r < 2.8 ? 0.36 : Math.min(1.85, 0.55 + r * 0.085);
      if (highPress && X >= 40) buffer *= 0.54;
      else if (highPress && X < 38) buffer *= 1.18;
      else if (possPress && X > 40) buffer *= 0.94;
      else if (order === 'wing' && X > 34) buffer *= 0.92;
      else if (lowBlock && X < 48) buffer *= 0.64;
      else if (counterBlock && X < 48) buffer *= 0.70;
      else if (lowBlock && X >= 54) buffer *= 1.85; // Real low block holds shape behind halfway
      else if (counterBlock && X > 64) buffer *= 1.48;
      const v = (X > 66 && r > 3.5
        ? (highPress ? 8.35 : possPress ? 5.1 : lowBlock ? 3.0 : counterBlock ? 3.9 : 5.0)
        : r < 1.6 ? 6.2
        : X > 50 ? (highPress ? 8.75 : lowBlock ? 4.9 : 6.95)
        : (lowBlock || counterBlock ? 9.0 : 8.65)) + formPace;
      const dest = { x: seen.x + (goal.x - seen.x) * buffer / step, z: seen.z + (34 - seen.z) * buffer / step };
      const goalSide = depth(w, s, p.x) <= X + 1.2;
      if (r >= 1.15 && r <= 7.2 && goalSide) {
        p.face = bearing(b.x - p.x, b.z - p.z);
        p.faceUntil = w.t + 0.22;
      }
      go(p, dest, v, 'press');
    } else if (p === secondPress) {
      // Squeeze from inside-cut angle (2.5-3.2m off carrier) to seal passing/cut-in lane without scrum-piling onto lead!
      const step = clamp(gap(seen, goal), 0.1, 100);
      const insideShift = seen.z < 34 ? 2.45 : -2.45;
      const cutZ = clamp(seen.z + insideShift + (34 - seen.z) * 0.14, 3.2, 64.8);
      const cutX = seen.x + (goal.x - seen.x) * Math.min(2.65, step * 0.24) / step;
      if (r <= 6.5 && depth(w, s, p.x) <= X + 1.5) {
        p.face = bearing(b.x - p.x, b.z - p.z);
        p.faceUntil = w.t + 0.20;
      }
      go(p, { x: cutX, z: cutZ }, (X < 40 ? 8.15 : 7.55) + formPace, 'press');
    } else if (p === cover) {
      if (r <= 11 && depth(w, s, p.x) <= X + 1.5) {
        p.face = bearing(b.x - p.x, b.z - p.z);
        p.faceUntil = w.t + 0.20;
      }
      go(p, coverPoint, (gap(p, coverPoint) > 5 ? 8.65 : 7.45) + formPace, 'screen');
    } else if (p === cover2) {
      if (r <= 12 && depth(w, s, p.x) <= X + 1.5) {
        p.face = bearing(b.x - p.x, b.z - p.z);
        p.faceUntil = w.t + 0.20;
      }
      go(p, screen2Point, (gap(p, screen2Point) > 5 ? 8.45 : 7.15) + formPace, 'screen');
    } else if (q) {
      const g = Math.max(0.2, gap(q, goal));
      const tight = lowBlock ? -0.38 : counterBlock ? -0.32 : highPress ? 0.30 : 0;
      const offset = Math.max(0.78, (g < 19 ? 1.38 : g < 32 ? 1.98 : 3.0) + (fastMode ? 0.20 : 0) + tight);
      const x = q.x + (goal.x - q.x) / g * offset + q.vx * 0.20;
      const zz = q.z + (34 - q.z) / g * offset + q.vz * 0.22;
      if (r <= 13 && gap(p, q) < 4.5 && depth(w, s, p.x) <= depth(w, s, q.x) + 1.5) {
        p.face = bearing(b.x - p.x, b.z - p.z);
        p.faceUntil = w.t + 0.20;
      }
      go(p, { x, z: zz }, (g < 28 ? 8.75 : Math.min(7.9, 2.8 + gap(p, q) * 0.45)) + formPace, 'mark');
    } else {
      // Layer 3: Compact Ball-Side Shifting Block!
      // Only 1 designated outlet striker stays high; all other forwards track back into the midfield/half-space press!
      const isOutlet = p === outletMan && (
        counterBlock ? X > 22
        : lowBlock ? X > 54
        : X > 28
      );
      const pX = depth(w, s, p.x);
      let tx;
      if (isOutlet) {
        tx = clamp(anchorX + (counterBlock ? 17 : 11) + p.pref.xRun * 1.4, 38, counterBlock ? 82 : 76);
      } else if (p.back) {
        tx = line + (p.wide && Math.sign(p.lane) === Math.sign(z - 34) ? 2.2 : p.wide ? 0.8 : 0);
      } else if (p.front) {
        const dropBias = lowBlock ? -5.0 : counterBlock ? -2.5 : highPress ? 6.5 : 0;
        tx = clamp(Math.min(X + 4.5, line + 18.5) + dropBias, lowBlock ? 22 : 24, highPress ? 78 : 72);
      } else {
        const midLine = line + 8.8 + (p.band - 0.38) * 8.0 + lineBias * 0.22;
        tx = clamp(Math.min(midLine, X + 2.5), lowBlock ? 14.5 : 13.0, highPress ? 72 : 64);
      }

      // True Premier League Horizontal Ball-Side Compression (total team width ~29-32m instead of 43m!)
      const isWeakSide = (z - 34) * (p.lane || 0) < -3.5;
      const weakTuck = isWeakSide ? (X < 34 ? 0.65 : 0.72) : 0.90;
      const tacticalW = lowBlock ? 0.72 : counterBlock ? 0.76 : order === 'wing' ? 0.88 : 0.80;
      const laneHalfSpan = (isOutlet ? 7.5 : p.back ? 12.2 : p.front ? 12.6 : 12.4) * tacticalW * weakTuck;
      const ballPull = isOutlet ? 0.48 : p.back ? 0.56 : p.front ? 0.54 : 0.60;
      const tz = clamp(34 + (p.lane || 0) * laneHalfSpan + (z - 34) * ballPull, 5.5, 62.5);

      const dest = pos(w, s, tx, tz);
      const outOfPosition = pX > tx + 2.5 || gap(p, dest) > 5.5;
      const v = (outOfPosition ? 8.55 : isOutlet ? 5.65 : 6.55) + formPace;
      if (!outOfPosition && r < 24) {
        p.face = bearing(b.x - p.x, b.z - p.z);
        p.faceUntil = w.t + 0.18;
      }
      go(p, dest, v, isOutlet ? 'outlet' : 'cover');
    }
  }
}
