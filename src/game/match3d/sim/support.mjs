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
  // Active attacking runs (support/width/break/overlap/give-and-go) move with Premier League urgency;
  // positional holding/screening jobs keep clean spacing with an alert jog (never granny-walking!).
  const shapeOnly = job === 'cover' || job === 'outlet' || job === 'protect' || job === 'screen';
  if (p.job === job && len(p.tx - q.x, p.tz - q.z) < (shapeOnly ? 0.65 : 0.45)) return;
  if (shapeOnly) {
    const h = gap(p, q), urgent = v > 7.6 && (job !== 'cover' || h > 13);
    if (!urgent) v = Math.min(v, 2.05 + 0.25 * h);
    else v = Math.min(v, 4.1 + 0.34 * h);
    if (h < 0.5 && !urgent) { target(p, p.x, p.z, 0, job); return; }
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
  const urgency = p => gap(p, net) - 9 * p.band + (p.wide ? 2 : 0) - (p.aceSkill === 'aerial_king' || p.aceSkill === 'poacher' ? 3.2 : 0) - (p.job === 'near-post' ? 5 : p.job === 'far-post' ? 2.2 : 0);
  const runners = box ? players.filter(p => !p.back).sort((a, b) => urgency(a) - urgency(b)) : null;
  // Find nearest central midfielder to form a dynamic passing triangle when carrier is pressed
  let triangleHelper = null;
  if (w.own?.s === s && nearest(w, 1 - s, w.own)[1] < 3.6) {
    let bestTri = 1e4;
    for (const p of players) {
      if (p.front && x < 55) continue;
      const g = gap(p, w.own);
      if (g >= 6 && g <= 22 && g < bestTri) { bestTri = g; triangleHelper = p; }
    }
  }
  return { x, b, d, side, box, runners, origin, line: offLine(w, s), triangleHelper };
}

export function support(w, s) {
  const a = attackMap(w, s), { x, b, d, side, box, runners, origin, line, triangleHelper } = a;
  const order = w.orders?.[s] || 'balanced';
  const focusLane = w.lanes?.[s] || 'balanced';
  const inCounter = order === 'counter' && w.t < (w.counterWindowUntil?.[s] || 0);
  const targetWingSign = focusLane === 'left' ? -d : focusLane === 'right' ? d : 0;
  const spRuns = w.setPieceRuns && w.setPieceRuns.side === s && w.t <= w.setPieceRuns.until ? w.setPieceRuns.map : null;
  const oppBacks = w.teams[1 - s].filter(q => !q.out && q.i && q.back);

  const baseDepth = order === 'attack' ? 7.8
    : order === 'wing' ? 4.2
    : order === 'possession' ? 3.0
    : order === 'counter' ? (inCounter ? 9.5 : -5.5)
    : order === 'defend' ? -9.5
    : 0;
  const basePace = order === 'attack' ? 0.22
    : order === 'wing' ? 0.12
    : order === 'possession' ? -0.15
    : order === 'counter' ? (inCounter ? 0.52 : -0.20)
    : order === 'defend' ? -0.34
    : 0;

  for (const p of w.teams[s]) {
    if (!p.i || p.out || p === w.own || p.lock > w.t || p.next > w.t) continue;
    if (p.runArrow && w.t > p.runArrow.until) p.runArrow = null;

    // 1. Structured Set-Piece Attacking Runs (near-post, central target, far-post, edge-box)
    if (spRuns && spRuns[p.id]) {
      const sp = spRuns[p.id];
      read(w, p, 0.13);
      const spPt = pos(w, s, sp.tx, sp.tz);
      p.runArrow = sp.kind !== 'edge' ? { tx: spPt.x, tz: spPt.z, kind: sp.kind, until: w.t + 1.15 } : null;
      go(p, spPt, sp.kind === 'edge' ? 6.6 : 8.65, sp.kind);
      continue;
    }

    const near = gap(p, b) < 21, sign = Math.sign(p.lane);
    const obey = obeyFactor(w, p);
    const depthBias = baseDepth * (0.55 + 0.45 * obey);
    const paceBoost = basePace + 0.13 * clamp(p.formTier || 0, -2, 2);
    const wingPull = targetWingSign * 6.8 * obey;
    const centerPinch = focusLane === 'center' ? 5.2 * obey : 0;
    const wingStretch = order === 'wing' ? 1.15 : order === 'possession' ? 0.90 : order === 'defend' ? 0.86 : 1.0;

    read(w, p, near ? 0.17 : 0.30);
    const rank = box ? runners.indexOf(p) : -1;
    const ownDepth = depth(w, s, p.x);
    let tx, tz, task = 'support', pace = (near ? 5.95 : 5.05) + paceBoost;
    let showArrow = false;

    if (box && rank >= 0 && rank < 4 && order !== 'defend') {
      tx = [98, 96, 88, 82][rank]; tz = 34 + side * [4.8, -6.2, 1.4, -1.5][rank];
      task = ['near-post', 'far-post', 'cutback', 'edge'][rank];
      pace = rank < 3 ? 8.65 : 7.15;
      if (rank < 2) showArrow = true;
    } else if (p.back) {
      const overlapX = order === 'attack' ? 40 : order === 'wing' ? 38 : (targetWingSign !== 0 && sign === targetWingSign) ? 40 : 48;
      const canOver = order !== 'defend' && order !== 'counter';
      const over = canOver && p.wide && sign === side && x > overlapX && x < 89 && gap(p, b) < 32 && Math.abs(b.z - 34) < 23;
      tx = over ? x + 10.5 : clamp(depth(w, s, w.center?.x ?? b.x) - 21 + (p.wide ? 7 : 0) + depthBias * 0.72, 10, p.wide ? (order === 'wing' || order === 'attack' ? 82 : 77) : 68);
      tz = over ? 34 + sign * 28.5 : 34 + p.lane * 22 * wingStretch + (b.z - 34) * 0.19 + wingPull * 0.32;
      task = over ? 'overlap' : 'protect'; pace = over ? 8.35 : gap(p, b) > 35 ? 6.2 : 5.0;
      if (over && x > 54) showArrow = true;
    } else if (p.front) {
      const available = line - ownDepth;
      const run = available > 0.7 && (inCounter ? x > 20 : x > (order === 'counter' ? 28 : 34));
      const possDrop = order === 'possession' && x < 64 && gap(p, b) > 17 ? -3.2 * obey : 0;
      tx = Math.max(x + (order === 'possession' ? 6 : 7), Math.min(x + (inCounter ? 27 : 23), line - 1.1)) + p.pref.xRun * 1.5 + depthBias * 0.55 + possDrop;
      const baseSpan = p.wide && x < 82 ? 24.5 * wingStretch : 14;
      tz = 34 + p.lane * baseSpan + (b.z - 34) * 0.12 + (centerPinch ? -(p.lane * centerPinch) : wingPull * 0.72);
      // Curved diagonal blindside run into CB/FB channel (bends along shoulder when tight, explodes behind when open!)
      if (run && x > 38 && x < 86) {
        let nearCb = null, cbDist = 99;
        for (const q of oppBacks) {
          const gd = gap(p, q);
          if (gd < cbDist) { cbDist = gd; nearCb = q; }
        }
        const diagSign = nearCb ? (p.z >= nearCb.z ? 1 : -1) : (p.z < 34 ? 1 : -1);
        if (available < 2.2) {
          // Bend laterally along the shoulder to stay cleanly onside before exploding
          tx = Math.min(line - 0.35, tx);
          tz = clamp(tz + diagSign * 4.2, 5.5, 62.5);
        } else {
          // Diagonal sprint into the blindside channel behind the line
          tx = Math.max(tx, line + 0.75);
          tz = clamp(tz + diagSign * 3.2, 6.0, 62.0);
        }
        showArrow = gap(p, b) < 38 && x > 46;
      } else if (run) {
        tx = Math.max(tx, line + 0.8);
      }
      // Natural vs inverted winger width near final third based on strong foot
      const inverted = p.wide && (p.foot * Math.sign(p.z - 34) * d > 0);
      if (p.wide && x > 68) {
        if (inverted) tz += (34 - tz) * 0.26;
        else if (order === 'wing' && x < 86) tz = clamp(34 + sign * 24.5, 5.5, 62.5);
      }
      if (p.wide && side === sign && Math.abs(b.z - 34) > 19 && x > 59 && order !== 'wing') tz = 34 + sign * 12;
      task = run ? 'break' : p.wide ? 'width' : 'break';
      pace = (run || x > 62 || inCounter ? 8.55 : 6.55) + paceBoost;
    } else if (p === triangleHelper && w.own) {
      // Dynamic passing triangle when carrier is pressed: shift into an open 11-15m support angle
      const sideSign = p.z >= w.own.z ? 1 : -1;
      tx = clamp(x + (x > 60 ? 5.5 : -2.5), 14, Math.min(92, line - 1.5));
      tz = clamp(w.own.z + sideSign * 11.5, 5, 63);
      task = 'support';
      pace = 7.2 + paceBoost;
    } else {
      const possPull = order === 'possession' && x < 72 && gap(p, b) > 11 && gap(p, b) < 26 ? 0.22 * obey : 0;
      tx = clamp(depth(w, s, w.center?.x ?? b.x) - 9 + 13 * (p.band - 0.42) + p.pref.xRun * 2.0 + ((p.i % 2) && x > (order === 'attack' ? 39 : 43) ? 9 : 0) + depthBias, 14, 91);
      tz = 34 + p.lane * (p.wide ? 23 * wingStretch : 15) + (b.z - 34) * (0.32 + possPull) + (centerPinch ? -(p.lane * (centerPinch * 0.8)) : wingPull * 0.78);
      if (possPull > 0) tx = tx + (x - tx) * 0.18;
      if (x > 69 && !p.wide && p.band >= 0.5 && order !== 'defend') tx = Math.max(tx, x - 1);
      if (sign === side && near && Math.abs(b.z - 34) > 21 && order !== 'wing') tz = 34 + side * 16;
      pace = (x > 68 || inCounter ? 7.2 : 5.95) + paceBoost;
    }

    // Give-and-go (撞墙二过一): passer sprints forward diagonally right after a short forward pass
    if (p === origin && w.flight && w.t - w.flight.time < 1.05) {
      const quickCombo = w.flight.type === 'pass' && !w.flight.loft && !p.back && x > 42;
      tx = ownDepth + (quickCombo ? 11.5 : p.back ? 2 : 6);
      tz = p.z + (34 - p.z) * (quickCombo ? 0.18 : 0.07);
      task = quickCombo ? 'give-and-go' : 'follow';
      pace = quickCombo ? 8.3 : 6.4;
      if (quickCombo && x > 50) showArrow = true;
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
    if (ownDepth > line + 0.1) { point.x = pos(w, s, line - 2, 34).x; pace = 7.6; task = 'onside'; showArrow = false; }
    if (showArrow && gap(p, point) >= 4.2) {
      p.runArrow = { tx: point.x, tz: point.z, kind: task, until: w.t + 0.95 };
    } else if (!showArrow && p.runArrow && w.t > p.runArrow.until - 0.3) {
      p.runArrow = null;
    }
    go(p, point, pace, task);
  }
}
