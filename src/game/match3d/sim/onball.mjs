import { bearing, sine, cosine } from './world.mjs';
import { topSpeed, clamp, len, gap, wrap, dir, depth, pos, target, note, strike } from './world.mjs';

export function aimLine(a, b, q) {
  const dx = b.x - a.x, dz = b.z - a.z;
  const t = clamp(((q.x - a.x) * dx + (q.z - a.z) * dz) / Math.max(0.01, dx * dx + dz * dz));
  return [t, len(q.x - a.x - dx * t, q.z - a.z - dz * t)];
}

export function offLine(w, s) {
  let first = 0, second = 0;
  for (const q of w.teams[1 - s]) if (!q.out) {
    const d = depth(w, s, q.x);
    if (d > first) { second = first; first = d; } else if (d > second) second = d;
  }
  return Math.max(52.5, second, depth(w, s, w.ball.x));
}

export function nearest(w, s, b, fieldOnly = false) {
  let best = null, d = 1e4;
  for (const q of w.teams[s]) {
    if (q.out || (!q.i && fieldOnly)) continue;
    const g = gap(q, b);
    if (g < d) { d = g; best = q; }
  }
  return [best, d];
}

export function gain(w, p) {
  if (gap(p, w.ball) > 0.8) throw Error('control beyond reach');
  // Track completed pass and assist candidate
  if (w.flight?.type === 'pass' && w.flight.s === p.s && w.flight.from !== p.id) {
    if (w.teamStats?.[p.s]) w.teamStats[p.s].passesOk++;
    w.lastPassBy[p.s] = { uid: w.flight.fromUid, num: w.flight.fromNum, toUid: p.uid, toId: p.id, t: w.t };
  } else if (w.flight && w.flight.s !== p.s) {
    w.lastPassBy[1 - p.s] = null;
  }
  w.deflected = null; w.own = p; w.last = p; w.flight = null; p.since = w.t; p.next = w.t + 0.045 + w.rand() * 0.045;
  p.lastContact = w.t; p.touch = w.t + 0.08; p.pending = null; p.idea = null; w.claimUntil = w.t + 0.12;
  const b = w.ball; b.vx = p.vx * 0.56; b.vz = p.vz * 0.56; b.vy = 0;
  note(w, 'trap', p);
}

function value(w, p) {
  const d = dir(w, p.s), D = depth(w, p.s, p.x), g = 105 - D, u = Math.abs(p.z - 34);
  const opposing = w.teams[1 - p.s], pressure = nearest(w, 1 - p.s, p)[1];
  const goal = pos(w, p.s, 105, 34), range = gap(p, goal);
  const deep = D > 85 && u > 14, carryTime = w.t - p.since;
  const line = offLine(w, p.s);
  const order = w.orders?.[p.s] || 'balanced';
  const focusLane = w.lanes?.[p.s] || 'balanced';
  const targetWingSign = focusLane === 'left' ? -d : focusLane === 'right' ? d : 0;

  let plan = { score: -100 };
  function offer(type, x, z, score, extra = {}) {
    if (score > plan.score) plan = { type, x, z, score, ...extra };
  }
  let inBox = 0;
  for (const f of w.teams[p.s]) if (!f.out && p !== f && depth(w, p.s, f.x) > 86 && Math.abs(f.z - 34) < 17) inBox++;
  const forward = deep ? bearing(34 - p.z, Math.max(0.2, g - 5)) : bearing((34 - p.z) * 0.64, Math.max(3, g - 1));
  const fastMode = (w.halfSecs || 105) <= 140;
  for (const turn of [0, 0.42, -0.42, 0.86, -0.86, 1.33, -1.33, 2.08, -2.08]) {
    const a = forward + turn, x = p.x + d * 5.1 * cosine(a), z = p.z + 5.1 * sine(a);
    if (x < 0.55 || x > 104.45 || z < 0.6 || z > 67.4) continue;
    let room = 8;
    for (const q of opposing) if (!q.out) {
      const [t, h] = aimLine(p, { x, z }, { x: q.x + q.vx * 0.27, z: q.z + q.vz * 0.27 });
      room = Math.min(room, h + (1 - t) * 0.45);
    }
    const merit = 1.8 + Math.min(4.8, room) * 1.08 + cosine(turn) * 3.6 - 3.4 * Math.max(0, 2.1 - room)
      + 1.05 + 0.45 * p.pref.xBall - (fastMode ? 0.92 : 0.57) * carryTime - 1.35 * Math.max(0, 3 - pressure) + (deep && !inBox ? -3 : 0)
      + 0.16 * (p.dribble - 5) + (p.i === 0 ? -14 : 0);
    offer('carry', x, z, merit, { pace: clamp((D < 63 ? 2.65 : 3.8) + 0.43 * room + 0.1 * p.carry, 3, 7.7) });
  }
  if (p.i && pressure < 2.3 && carryTime < 0.85) {
    const f = nearest(w, 1 - p.s, p)[0], a = bearing(p.z - f.z, p.x - f.x);
    offer('shield', clamp(p.x + cosine(a) * 1.8, 0.3, 104.7), clamp(p.z + sine(a) * 1.8, 0.3, 67.7), 5.5 - carryTime * 3, { pace: 2.4 });
  }
  if (deep && !inBox && pressure > 3) offer('hold', p.x - d * 1.8, p.z + (34 - p.z) * 0.08, 9 - carryTime * 0.5, { pace: 1.25 });

  for (const q of w.teams[p.s]) {
    if (p === q || q.out || (!q.i && D > 35)) continue;
    const length = gap(p, q);
    if (length < 3.2 || length > 48) continue;
    const foot = depth(w, p.s, q.x);
    if (foot > line + 0.08) continue;
    const eta = clamp(length / (10 + length * 0.39), 0.25, 2);
    const x = clamp(q.x + q.vx * eta * 0.78, 0.9, 104.1), z = clamp(q.z + q.vz * eta * 0.78, 1.1, 66.9);
    const progress = d * (x - p.x), left = Math.abs(34 - z), slot = depth(w, p.s, x) > 86 && left < 15;
    const cross = u > 15 && D > 78 && slot;
    let block = 0, space = 12;
    const ballPath = { x, z };
    for (const f of opposing) {
      if (f.out) continue;
      const [t, h] = aimLine(w.ball, ballPath, f);
      const available = Math.max(0, t * eta - 0.15);
      const cover = len(f.x + f.vx * Math.min(0.34, available) - p.x - (x - p.x) * t, f.z + f.vz * Math.min(0.34, available) - p.z - (z - p.z) * t);
      if (t > 0 && h < 0.79) block = Math.max(block, clamp(1.3 - h * 0.7));
      if (t > 0.04 && t < 1) block = Math.max(block, clamp(1 - (cover - 0.55) / (0.85 + 4.7 * available)));
      if (t > 0.03 && t < 0.96) block = Math.max(block, clamp(1 - h / (1.04 + eta * t * 1.6)));
      space = Math.min(space, gap(f, ballPath));
    }
    const loft = (cross && length > 13) || (length > 23 && block > 0.18);
    let laneBonus = 0;
    if (focusLane === 'center') laneBonus = left < 14 ? 0.95 : -0.45;
    else if (targetWingSign !== 0) laneBonus = Math.sign(z - 34) === targetWingSign && left > 12 ? 1.15 : -0.35;
    const orderProg = (order === 'attack' || order === 'counter') ? 0.04 * clamp(progress, -10, 22) : order === 'defend' ? -0.025 * Math.max(0, progress) : 0;
    const progW = fastMode ? 0.30 : 0.21;
    const score = 1.81 + clamp(progress, -15, 25) * progW + 0.38 * Math.min(space, 8)
      - Math.max(0, length - 15) * (fastMode ? 0.16 : 0.23) - (loft ? 3.7 : 9) * block
      - Math.max(0, 3.9 - space) * 1.45
      + 0.69 * Math.max(0, 3.2 - pressure) - 0.37 * p.pref.xBall + 0.48 * Math.min(4, carryTime) + 0.58 * Math.max(0, 2.7 - pressure)
      + (cross ? 5.8 : slot && left < u ? 3.2 : 0) + (p.i === 0 ? 7 : 0) + (p.prev === q.id && carryTime < 1.4 ? -2.8 : 0)
      + 0.038 * p.pref.xRisk * progress + 0.038 * p.pref.xWidth * (left - u) + laneBonus + orderProg + 0.37 * w.rand();
    offer('pass', x, z, score, { to: q.id, loft, cross });
  }
  if (range < (fastMode ? 32 : 27) && g > 0.3) {
    let congestion = 0;
    for (const f of opposing) if (!f.out && f.i) {
      const [t, h] = aimLine(p, goal, f); if (t > 0 && t < 1) congestion += Math.max(0, 1 - h / 1.55);
    }
    const orderShot = order === 'attack' ? 0.85 : order === 'defend' ? -0.45 : 0;
    const fastTempo = w.options?.tempoBoost || 0;
    const score = 16.36 - (fastMode ? 0.36 : 0.54) * range - (fastMode ? 0.24 : 0.35) * u - (fastMode ? 1.85 : 3.6) * congestion - 4 * Math.max(0, u / Math.max(1, g) - 0.75)
      + 0.58 * p.pref.xFinish + 0.32 * (p.shoot - 5) + orderShot + fastTempo;
    const cornerAim = w.teams[1 - p.s][0].z > 34 ? -1 : 1;
    offer('shot', goal.x, 34 + cornerAim * (fastMode ? 2.85 : 2.5), score);
  }
  if (plan.score === -100 || !p.i && pressure < 4 && plan.score < 6)
    offer('clear', p.x + d * 39, clamp(34 + (p.z - 34) * 1.3, 3, 65), 20, { loft: true });
  return plan;
}

function stepClear(w, p, a) {
  const b = w.ball, dx = a.x - b.x, dz = a.z - b.z, L = Math.max(0.01, len(dx, dz));
  for (const q of w.teams[1 - p.s]) {
    if (q.out || q.lock > w.t || gap(q, b) > 2.4) continue;
    const x = q.x - b.x, z = q.z - b.z, proj = (x * dx + z * dz) / L;
    if (proj > -0.06 && proj < 1.85 && Math.abs(x * dz - z * dx) < L * 0.73) return false;
  }
  return true;
}

export function release(w, p, a) {
  const b = w.ball;
  if (gap(p, b) > 0.81 || b.y > 0.84 && !a.throw) return false;
  const dist = gap(b, a), shot = a.type === 'shot', loft = a.loft;
  const fastMode = (w.halfSecs || 105) <= 140;
  const errScale = shot ? (w.options?.shotErrScale ?? 1) : 1;
  const err = shot ? (0.56 + 0.13 * (10 - p.shoot)) * (0.48 + dist / 23) * errScale : (0.13 + 0.061 * (10 - p.pass)) * Math.min(2.1, dist / 15);
  const noise = () => w.rand() + w.rand() + w.rand() - 1.5;
  const strength = shot
    ? (fastMode ? 24.0 : 21.0) + p.shoot * (fastMode ? 0.74 : 0.62) + w.rand() * 2.5
    : loft ? clamp(dist * 0.55 + 3, 12, 25) : clamp((fastMode ? 12 : 10) + dist * 0.50, 12, 26);
  const vy = shot
    ? (a.penalty ? 1.8 : fastMode ? 0.95 : 1.1) + dist * (fastMode ? 0.162 : 0.192) + noise() * (fastMode ? 1.15 : 2.1) * errScale
    : loft ? clamp(dist / strength * 4.9 - 1, 3, 9.4) : 0;
  const x = a.x + noise() * err, z = a.z + noise() * err * (shot ? (fastMode ? 2.1 : 2.95) : 1.25);
  strike(b, x, z, strength, vy);
  w.own = null; w.last = p; p.pending = null; p.idea = null; p.lock = w.t + 0.16; p.next = w.t + 0.06;
  p.face = bearing(x - b.x, z - b.z); p.faceUntil = w.t + 0.13;
  if (w.teamStats?.[p.s]) {
    if (shot) w.teamStats[p.s].shots++;
    else if (a.type === 'pass') w.teamStats[p.s].passes++;
  }
  const hit = note(w, a.type, p, { restart: a.restart || null, to: a.to || 0, loft: !!loft, cross: !!a.cross });
  w.flight = { type: a.type, from: p.id, fromUid: p.uid, fromNum: p.num, s: p.s, to: a.to || 0, time: w.t, hit, loft, ignore: w.t + 0.23 };
  if (w.onRelease) w.onRelease(w, p, a);
  return true;
}

function aShort(w, p, plan) { return gap(plan, p) < 17 && depth(w, p.s, p.x) < 66; }

function reposition(w, p, b) {
  let best = -Infinity, point;
  const baseAngle = bearing(b.z - p.z, b.x - p.x);
  for (let i = 0; i < 16; i++) {
    const a = baseAngle + i * Math.PI / 8, dx = cosine(a), dz = sine(a);
    const q = { x: b.x + dx * 2.9, z: b.z + dz * 2.9 };
    if (q.x < 0.25 || q.x > 104.75 || q.z < 0.25 || q.z > 67.75) continue;
    let room = 6;
    for (const f of w.players) if (f !== p && !f.out) {
      const [t, h] = aimLine(b, q, f);
      if (t > 0.025) room = Math.min(room, h + (1 - t) * 0.2);
    }
    const rank = Math.min(3, room) + 0.48 * cosine(a - baseAngle) + 0.35 * dx * dir(w, p.s);
    if (rank > best) { best = rank; point = q; }
  }
  if (!point) return;
  strike(b, point.x, point.z, clamp(2.6 + best * 0.47, 2.5, 4.25));
  p.lastContact = w.t; p.touch = w.t + 0.26; p.pending = null; p.idea = null; p.faceUntil = 0; p.next = w.t + 0.21;
  target(p, point.x, point.z, 4.65, 'escape'); note(w, 'drive', p, { escape: true });
  w.stats.escapes = (w.stats.escapes || 0) + 1;
}

export function control(w, p) {
  const b = w.ball;
  if (w.t - (p.lastContact ?? p.since) > 1.18 && gap(b, p) <= 0.78 && len(b.vx, b.vz) < 0.68 && b.y < 0.35 && !(p.hands && w.t < p.hands + 0.65)) {
    reposition(w, p, b); return;
  }
  if (p.job === 'escape' && w.t < p.next) return;
  if (w.t >= p.next) {
    const chosen = value(w, p);
    const prev = p.idea;
    if (!p.pending || p.pending.at - w.t > 0.087) {
      if (prev && prev.type !== chosen.type) w.stats.reconsider = (w.stats.reconsider || 0) + 1;
      p.idea = chosen;
      const fire = ['shot', 'pass', 'clear'].includes(chosen.type);
      if (fire) {
        const fast = (w.halfSecs || 120) <= 140;
        const scan = chosen.type === 'pass' && nearest(w, 1 - p.s, p)[1] > 5.5 && aShort(w, p, chosen) ? (fast ? 0.12 : 0.21) : 0;
        const delay = (fast ? 0.14 : 0.21) + scan + (fast ? 0.022 : 0.03) * (10 - p.control) + 0.032 * Math.abs(wrap(bearing(chosen.x - p.x, chosen.z - p.z) - p.yaw));
        p.pending = { ...chosen, at: p.pending?.type === chosen.type ? w.t + Math.max(0.03, p.pending.at - w.t) : w.t + delay };
      } else p.pending = null;
    }
    p.next = w.t + 0.10 + 0.09 * w.rand();
  }
  const a = p.idea, r = gap(b, p);
  if (p.pending) {
    p.faceUntil = w.t + 0.1; p.face = bearing(a.x - p.x, a.z - p.z);
    if (r < 0.77 && len(b.vx, b.vz) > 0.92 && nearest(w, 1 - p.s, b)[1] < 2 && w.t < p.pending.at) {
      const keep = w.t - p.since < 0.35 ? 0.61 : 0.18;
      b.vx *= keep; b.vz *= keep; p.lastContact = w.t; note(w, 'cushion', p);
    }
    const range = Math.max(0.1, gap(b, a)), fx = (a.x - b.x) / range, fz = (a.z - b.z) / range;
    const forward = (b.x - p.x) * fx + (b.z - p.z) * fz;
    const side = (b.x - p.x) * fz - (b.z - p.z) * fx;
    const close = r < 1.02;
    const lead = close ? 0.16 : 0.36;
    target(p, b.x + b.vx * lead - 0.45 * fx, b.z + b.vz * lead - 0.45 * fz, close ? 4.2 : 8.7, 'windup');
    const aligned = forward > 0.16 && Math.abs(side) < 0.69 && Math.abs(wrap(bearing(fx, fz) - p.yaw)) < 0.85;
    if (w.t >= p.pending.at && aligned) {
      if (p.pending.type === 'pass' && p.i && w.t - p.since < 2.7 && !stepClear(w, p, p.pending)) {
        const f = nearest(w, 1 - p.s, p)[0];
        p.idea = { type: 'shield', x: p.x + (p.x - f.x) * 1.6, z: p.z + (p.z - f.z) * 1.6, pace: 2.85 };
        p.pending = null; p.next = w.t + 0.24; p.faceUntil = 0;
      } else release(w, p, p.pending);
    } else if (w.t > p.pending.at + 0.32 && !aligned) { p.pending = null; p.next = w.t; p.idea = null; }
  } else if (a) {
    const v = a.pace || 4;
    if (r >= 0.76) target(p, b.x + b.vx * 0.58, b.z + b.vz * 0.58, 8.9, 'pursue');
    else target(p, a.x, a.z, v, 'drive');
    if (r < 0.76 && w.t >= p.touch && b.y < 0.35) {
      const speed = len(p.vx, p.vz), dt = 0.195 + 0.018 * speed;
      const scale = 1 / Math.max(0.05, gap(a, p)), ux = (a.x - p.x) * scale, uz = (a.z - p.z) * scale;
      const lead = 0.55 + 0.022 * speed, pace = Math.min(v, speed + 0.4, topSpeed(p));
      const x = p.x + (p.vx * 0.78 + ux * pace * 0.22) * dt + ux * lead;
      const z = p.z + (p.vz * 0.78 + uz * pace * 0.22) * dt + uz * lead;
      const drive = clamp(gap(b, { x, z }) / dt + 0.23, 0, 9);
      strike(b, x, z, drive); p.lastContact = w.t; p.touch = w.t + dt;
      if (w.teamStats?.[p.s]) w.teamStats[p.s].carries++;
      note(w, 'drive', p);
    }
  } else target(p, b.x, b.z, 3, 'receive');
}
