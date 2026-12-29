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
  const deepBlock = lowBlock || counterBlock;

  const threat = w.own || b;
  const seen = { x: clamp(b.x + threat.vx * 0.27, 0.5, 104.5), z: clamp(b.z + threat.vz * 0.27, 0.6, 67.4) };
  const cost = p => arrival(p, seen) - 0.09 * p.pref.xDefense - (p.job === 'press' ? 0.36 : 0)
    + (X < 32 && p.x * d > b.x * d + 1 ? 0.26 : 0) + (p.back && X > 49 ? 0.64 : 0);
  let lead = players[0], min = cost(lead);
  for (const p of players) { const c = cost(p); if (c < min) { lead = p; min = c; } }

  // High press sends a 2nd nearby presser when squeezing in midfield / opponent half
  let secondPress = null;
  if (highPress && X > 40) {
    let best2 = 1e4;
    for (const p of players) {
      if (p === lead || (p.back && !p.wide)) continue;
      const c = cost(p);
      if (c < best2 && gap(p, seen) < 19) { best2 = c; secondPress = p; }
    }
  }

  const posts = w.teams[1 - s].filter(p => p.i && !p.out && p !== w.own).map(p => {
    const x = depth(w, s, p.x), u = Math.abs(p.z - 34), attack = Math.max(0, -p.vx * d);
    return { p, x, k: x + u * 0.39 - attack * 0.51 + (gap(p, b) > 40 ? 4 : 0) - p.shoot * 0.29 };
  }).filter(o => o.x < Math.min(X + 17, 52) && o.k < 52).sort((a, b) => a.k - b.k);

  const mark = new Map();
  for (const o of posts) {
    const q = o.p;
    let chosen, best = 1e4;
    for (const p of players) {
      if (p === lead || p === secondPress || mark.has(p) || (p.front && o.x > (lowBlock ? 32 : 21))) continue;
      const c = gap(p, q) - Number(p.watch === q.id) * 2.7 + (p.back ? 0 : 1.3) + 0.076 * Math.abs(q.z - (34 + p.lane * 20));
      if (c < best) { best = c; chosen = p; }
    }
    if (chosen && best < Math.max(14, 34 - o.x * 0.27)) mark.set(chosen, q);
  }

  const screen = { x: seen.x + (goal.x - seen.x) * 0.22, z: seen.z + (34 - seen.z) * 0.28 };
  let cover = null, low = 1e3;
  for (const p of players) if (p !== lead && p !== secondPress && !mark.has(p) && X < (lowBlock ? 68 : 60)) {
    const c = gap(p, screen) - (p.job === 'screen' ? 3 : 0) + (p.front ? 4 : 0);
    if (c < low) { low = c; cover = p; }
  }
  // Low block & counter assign a second central shot-blocker directly in the shooting lane
  const screen2Point = { x: seen.x + (goal.x - seen.x) * 0.30, z: seen.z + (34 - seen.z) * 0.34 };
  let cover2 = null;
  if ((lowBlock || counterBlock) && X < 52) {
    let bestC2 = 1e3;
    for (const p of players) {
      if (p === lead || p === cover || mark.has(p) || p.back) continue;
      const c = gap(p, screen2Point);
      if (c < bestC2) { bestC2 = c; cover2 = p; }
    }
  }

  // In counter block, keep only 1 fastest front player resting high when ball isn't in own box (X > 22)
  const counterOutlet = counterBlock
    ? players.filter(p => p.front).sort((a, b) => b.run - a.run)[0] || null
    : null;

  const pivot = depth(w, s, w.center?.x ?? b.x);
  const baseLineBias = highPress ? 11.0 : possPress ? 4.0 : order === 'wing' ? 2.4 : counterBlock ? -3.4 : lowBlock ? -5.8 : 0;

  const fastMode = (w.halfSecs || 105) <= 140;
  for (const p of players) {
    if (p.next > w.t) continue;
    const obey = obeyFactor(w, p);
    const lineBias = baseLineBias * (0.55 + 0.45 * obey);
    const minLine = lowBlock ? 8.5 : counterBlock ? 8.5 : 5.5;
    const line = clamp(Math.min(pivot, X + 4) - 16 + lineBias, minLine, highPress ? 64 : lowBlock ? 46 : 56);
    const q = mark.get(p), r = gap(p, b), close = p === lead || p === secondPress || (q && gap(p, q) < 7);
    read(w, p, close ? 0.135 : r < 21 ? 0.22 : 0.35);
    p.watch = q?.id || 0;
    const formPace = 0.14 * clamp(p.formTier || 0, -2, 2);

    if (p === lead) {
      const step = clamp(gap(seen, goal), 0.1, 100);
      let buffer = X > 44 && r > 1.5 ? Math.min(4.3, 1.65 + 0.105 * r) : r < 3 ? 0.4 : Math.min(2.5, r * 0.112);
      if (fastMode && X < 38) buffer += 0.22;
      if (highPress && X >= 42) buffer *= 0.68;
      else if (highPress && X < 42) buffer *= 1.18; // High press leaves real space when broken into own half
      else if (possPress && X > 40) buffer *= 0.82;
      else if (order === 'wing' && X > 34) buffer *= 0.88;
      else if (lowBlock && X < 48) buffer *= 0.66; // Disciplined low block once opponent crosses midfield
      else if (counterBlock && X < 48) buffer *= 0.72;
      else if (lowBlock && X >= 54) buffer *= 1.62; // Real low block holds shape behind halfway instead of chasing CBs
      else if (counterBlock && X > 64) buffer *= 1.38;
      const v = (X > 64 && r > 3 ? (highPress ? 6.85 : possPress ? 5.2 : lowBlock ? 3.1 : counterBlock ? 3.7 : 4.25) : r < 1.5 ? 5.8 : X > 48 ? (highPress ? 7.65 : lowBlock ? 5.1 : 6.25) : (lowBlock || counterBlock ? 8.95 : 8.5)) + formPace;
      const dest = { x: seen.x + (goal.x - seen.x) * buffer / step, z: seen.z + (34 - seen.z) * buffer / step };
      // Authentic jockeying stance: when goal-side and within 1.2–7.8m of carrier, stay facing the ball instead of turning back!
      const goalSide = depth(w, s, p.x) <= X + 1.5;
      if (r >= 1.15 && r <= 7.8 && goalSide) {
        p.face = bearing(b.x - p.x, b.z - p.z);
        p.faceUntil = w.t + 0.24;
      }
      go(p, dest, v, 'press');
    } else if (p === secondPress) {
      const step = clamp(gap(seen, goal), 0.1, 100);
      const cutZ = clamp(seen.z + (34 - seen.z) * 0.24 + (p.z < seen.z ? -1.4 : 1.4), 3, 65);
      const cutX = seen.x + (goal.x - seen.x) * Math.min(2.6, step * 0.25) / step;
      if (r <= 6.5 && depth(w, s, p.x) <= X + 1.8) {
        p.face = bearing(b.x - p.x, b.z - p.z);
        p.faceUntil = w.t + 0.22;
      }
      go(p, { x: cutX, z: cutZ }, 7.35 + formPace, 'press');
    } else if (q) {
      const g = Math.max(0.2, gap(q, goal));
      const tight = lowBlock ? -0.45 : counterBlock ? -0.38 : highPress ? 0.34 : 0;
      const offset = Math.max(0.80, (g < 19 ? 1.5 : g < 32 ? 2.15 : 3.4) + (fastMode ? 0.42 : 0) + tight);
      const x = q.x + (goal.x - q.x) / g * offset + q.vx * 0.19;
      const zz = q.z + (34 - q.z) / g * offset + q.vz * 0.22;
      if (r <= 12 && gap(p, q) < 4.5 && depth(w, s, p.x) <= depth(w, s, q.x) + 1.5) {
        p.face = bearing(b.x - p.x, b.z - p.z);
        p.faceUntil = w.t + 0.22;
      }
      go(p, { x, z: zz }, (g < 26 ? 8.55 : Math.min(7.3, 2.1 + gap(p, q) * 0.40)) + formPace, 'mark');
    } else if (p === cover) {
      go(p, screen, 8.15 + formPace, 'screen');
    } else if (p === cover2) {
      go(p, screen2Point, 8.05 + formPace, 'screen');
    } else {
      const rest = counterBlock
        ? (p === counterOutlet && X > 24) || (p.front && X > 50)
        : lowBlock ? (p.front && X > 72)
        : (p.front && X > 19);
      const tx = rest
        ? clamp(pivot + (counterBlock ? 15 : 8) + p.pref.xRun * 1.6, 42, counterBlock ? 86 : 82)
        : p.back ? line + (p.wide ? 1.9 : 0) : clamp(pivot - 3 + 5 * p.band + lineBias * 0.72, lowBlock ? 13 : 8.5, highPress ? 74 : 68);
      const farPostTuck = p.back && p.wide && X < 26 && (z - 34) * (p.lane || 0) < -4 ? 0.88 : 1.0;
      const compactW = (lowBlock ? 0.74 : counterBlock ? 0.78 : order === 'wing' ? 0.98 : 1.0) * farPostTuck;
      const tz = 34 + (p.lane || 0) * (p.back ? 16 : 18) * compactW + (z - 34) * (p.back ? 0.32 : 0.39);
      go(p, pos(w, s, tx, clamp(tz, 5, 63)), (depth(w, s, p.x) > tx + 3 ? 8.35 : 5.95) + formPace, rest ? 'outlet' : 'cover');
    }
  }
}
