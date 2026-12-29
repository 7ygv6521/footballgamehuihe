import { dir, depth, pos, gap, clamp, target, len, obeyFactor } from './world.mjs';
import { offLine, nearest, aimLine } from './onball.mjs';

// Band and lateral fraction define a formation (matches PLAYER_DATA.formations indices 0..9 1-to-1).
export const formations = [
  [4, 3, 3],
  [4, 4, 2],
  [3, 5, 2],
  [4, 2, 3, 1],
  [4, 1, 4, 1],
  [5, 4, 1],
  [4, 2, 2, 2],
  [3, 4, 3],
  [3, 4, 2, 1],
  [5, 3, 2],
];

export function roles(w) {
  for (let s = 0; s < 2; s++) {
    const idx = w.shapes?.[s] ?? w.options.shapes?.[s] ?? 0;
    const bands = formations[idx] || formations[0];
    let n = 0;
    for (let i = 0; i < bands.length; i++) {
      const count = bands[i];
      for (let j = 0; j < count; j++) {
        const p = w.teams[s][++n];
        if (!p) continue;
        p.band = i / (bands.length - 1);
        p.lane = (j - (count - 1) / 2) * 2 / Math.max(1, count - 1) * (count === 2 ? 0.4 : 1) * (s ? -1 : 1);
        p.wide = Math.abs(p.lane) > 0.72;
        p.front = i === bands.length - 1;
        p.back = i === 0;
      }
    }
  }
}

export function read(w, p, interval) {
  p.next = w.t + interval * (0.78 + w.rand() * 0.44);
  w.stats.reads = (w.stats.reads || 0) + 1;
}

export function go(p, q, v, job) {
  const calm = job === 'cover' || job === 'outlet' || job === 'protect' || job === 'support' || job === 'width' || job === 'break' || job === 'screen';
  if (p.job === job && len(p.tx - q.x, p.tz - q.z) < (calm ? 1.12 : 0.52)) return;
  if (calm) {
    const h = gap(p, q), urgent = v > 7.8 && (job !== 'cover' || h > 15);
    if (!urgent) v = Math.min(v, 0.86 + 0.16 * h);
    else if (job === 'cover' || job === 'screen') v = Math.min(v, 2.6 + 0.25 * h);
    if (h < 1 && !urgent) { target(p, p.x, p.z, 0, job); return; }
  }
  target(p, q.x, q.z, v, job);
}

function originSpeed(w, s) { return w.own?.s === s ? w.own.vx * dir(w, s) : 0; }

function attackMap(w, s) {
  const b = w.ball, d = dir(w, s), x = depth(w, s, b.x), side = b.z < 34 ? -1 : 1;
  const lane = Math.abs(b.z - 34);
  const order = w.orders?.[s] || 'balanced';
  const wingBox = order === 'wing' ? (x > 60 && lane > 9) : false;
  const box = wingBox || ((x > 71 || x > 65 && originSpeed(w, s) > 3.8) && lane > 12);
  const origin = w.own || w.by[w.flight?.from];
  const players = w.teams[s].filter(p => p.i && !p.out && p !== origin);
  const net = pos(w, s, 95, 34 + side * 5);
  const urgency = p => gap(p, net) - 9 * p.band + (p.wide ? 2 : 0) - (p.job === 'near-post' ? 5 : p.job === 'far-post' ? 2.2 : 0);
  const runners = box ? players.filter(p => !p.back).sort((a, b) => urgency(a) - urgency(b)) : null;
  return { x, b, d, side, box, runners, origin, line: offLine(w, s) };
}

export function support(w, s) {
  const a = attackMap(w, s), { x, b, d, side, box, runners, origin, line } = a;
  const order = w.orders?.[s] || 'balanced';
  const focusLane = w.lanes?.[s] || 'balanced';
  const inCounter = order === 'counter' && w.t < (w.counterWindowUntil?.[s] || 0);
  const targetWingSign = focusLane === 'left' ? -d : focusLane === 'right' ? d : 0;

  const baseDepth = order === 'attack' ? 7.8
    : order === 'wing' ? 4.2
    : order === 'possession' ? 3.0
    : order === 'counter' ? (inCounter ? 9.5 : -5.5)
    : order === 'defend' ? -9.5
    : 0;
  const basePace = order === 'attack' ? 0.18
    : order === 'wing' ? 0.08
    : order === 'possession' ? -0.18
    : order === 'counter' ? (inCounter ? 0.48 : -0.22)
    : order === 'defend' ? -0.35
    : 0;

  for (const p of w.teams[s]) {
    if (!p.i || p.out || p === w.own || p.lock > w.t || p.next > w.t) continue;
    const near = gap(p, b) < 19, sign = Math.sign(p.lane);
    const obey = obeyFactor(w, p);
    const depthBias = baseDepth * (0.55 + 0.45 * obey);
    const paceBoost = basePace + 0.12 * clamp(p.formTier || 0, -2, 2);
    const wingPull = targetWingSign * 6.8 * obey;
    const centerPinch = focusLane === 'center' ? 5.2 * obey : 0;
    const wingStretch = order === 'wing' ? 1.15 : order === 'possession' ? 0.90 : order === 'defend' ? 0.86 : 1.0;

    read(w, p, near ? 0.21 : 0.42);
    const rank = box ? runners.indexOf(p) : -1;
    const ownDepth = depth(w, s, p.x);
    let tx, tz, task = 'support', pace = (near ? 5.3 : 4.4) + paceBoost;

    if (box && rank >= 0 && rank < 3 && order !== 'defend') {
      tx = [98, 96, 87][rank]; tz = 34 + side * [5, -6, 1][rank];
      task = ['near-post', 'far-post', 'cutback'][rank]; pace = 8.35;
    } else if (p.back) {
      const overlapX = order === 'attack' ? 40 : order === 'wing' ? 38 : (targetWingSign !== 0 && sign === targetWingSign) ? 40 : 48;
      const canOver = order !== 'defend' && order !== 'counter';
      const over = canOver && p.wide && sign === side && x > overlapX && x < 89 && gap(p, b) < 32 && Math.abs(b.z - 34) < 23;
      tx = over ? x + 9.5 : clamp(depth(w, s, w.center?.x ?? b.x) - 21 + (p.wide ? 7 : 0) + depthBias * 0.72, 10, p.wide ? (order === 'wing' || order === 'attack' ? 82 : 77) : 68);
      tz = over ? 34 + sign * 28.5 : 34 + p.lane * 22 * wingStretch + (b.z - 34) * 0.19 + wingPull * 0.32;
      task = over ? 'overlap' : 'protect'; pace = over ? 7.8 : gap(p, b) > 37 ? 5.8 : 4.3;
    } else if (p.front) {
      const available = line - ownDepth;
      const run = available > 0.8 && (inCounter ? x > 20 : x > (order === 'counter' ? 28 : 33)) && (inCounter || (origin && origin.vx * d > 1.3));
      const possDrop = order === 'possession' && x < 64 && gap(p, b) > 17 ? -3.2 * obey : 0;
      tx = Math.max(x + (order === 'possession' ? 6 : 7), Math.min(x + (inCounter ? 27 : 23), line - 1.1)) + p.pref.xRun * 1.5 + depthBias * 0.55 + possDrop;
      if (run) tx = Math.max(tx, line + 0.85);
      const baseSpan = p.wide && x < 82 ? 24.5 * wingStretch : 14;
      tz = 34 + p.lane * baseSpan + (b.z - 34) * 0.12 + (centerPinch ? -(p.lane * centerPinch) : wingPull * 0.72);
      // Natural vs inverted winger width near final third based on strong foot
      const inverted = p.wide && (p.foot * Math.sign(p.z - 34) * d > 0);
      if (p.wide && x > 68) {
        if (inverted) tz += (34 - tz) * 0.26;
        else if (order === 'wing' && x < 86) tz = clamp(34 + sign * 24.5, 5.5, 62.5);
      }
      if (p.wide && side === sign && Math.abs(b.z - 34) > 19 && x > 59 && order !== 'wing') tz = 34 + sign * 12;
      task = p.wide ? 'width' : 'break';
      pace = (run || x > 62 || inCounter ? 8.15 : 6.15) + paceBoost;
    } else {
      const possPull = order === 'possession' && x < 72 && gap(p, b) > 11 && gap(p, b) < 26 ? 0.22 * obey : 0;
      tx = clamp(depth(w, s, w.center?.x ?? b.x) - 9 + 13 * (p.band - 0.42) + p.pref.xRun * 2.0 + ((p.i % 2) && x > (order === 'attack' ? 39 : 43) ? 9 : 0) + depthBias, 14, 91);
      tz = 34 + p.lane * (p.wide ? 23 * wingStretch : 15) + (b.z - 34) * (0.32 + possPull) + (centerPinch ? -(p.lane * (centerPinch * 0.8)) : wingPull * 0.78);
      if (possPull > 0) tx = tx + (x - tx) * 0.18;
      if (x > 69 && !p.wide && p.band >= 0.5 && order !== 'defend') tx = Math.max(tx, x - 1);
      if (sign === side && near && Math.abs(b.z - 34) > 21 && order !== 'wing') tz = 34 + side * 16;
      pace = (x > 68 || inCounter ? 6.85 : 5.45) + paceBoost;
    }

    if (p === origin && w.flight && w.t - w.flight.time < 0.85) {
      tx = ownDepth + (p.back ? 2 : 6); tz = p.z + (34 - p.z) * 0.07; task = 'follow'; pace = 6;
    }
    const ceiling = Math.min(101, Math.max(ownDepth > line ? line - 1.3 : line - 0.35, 12));
    tx = clamp(tx, 4, ceiling); tz = clamp(tz, 3.2, 64.8);
    let point = pos(w, s, tx, tz);
    if (!p.back && rank < 0 && gap(p, b) < 32) {
      let best = -1e6;
      for (const lateral of [0, -3.7, 3.7]) {
        const test = pos(w, s, tx, clamp(tz + lateral, 2.4, 65.6));
        let score = -Math.abs(lateral) * 0.45;
        for (const f of w.teams[1 - s]) if (!f.out) {
          const [u, h] = aimLine(b, test, f);
          if (u > 0.14) score -= Math.max(0, 2.5 - h) * 1.38;
        }
        if (score > best) { point = test; best = score; }
      }
    }
    for (const f of w.teams[s]) {
      if (f === p || f.out) continue;
      const g = gap(f, point);
      if (g < 5) point.z += Math.sign(point.z - f.z || p.i - f.i) * (5 - g) * 0.71;
    }
    if (p === origin && w.flight && w.t - w.flight.time < 0.3) pace = 3;
    if (ownDepth > line + 0.1) { point.x = pos(w, s, line - 2, 34).x; pace = 7.6; task = 'onside'; }
    go(p, point, pace, task);
  }
}
