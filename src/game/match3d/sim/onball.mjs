import { bearing, sine, cosine } from './world.mjs';
import { topSpeed, clamp, len, gap, wrap, dir, depth, pos, target, note, strike, obeyFactor, recordAceTrigger } from './world.mjs';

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
  // Track completed pass, assist candidate, and turnover counterattack window
  const turnover = (w.flight && w.flight.s !== p.s) || (w.last && w.last.s !== p.s);
  if (w.flight?.type === 'pass' && w.flight.s === p.s && w.flight.from !== p.id) {
    if (w.teamStats?.[p.s]) w.teamStats[p.s].passesOk++;
    w.lastPassBy[p.s] = { uid: w.flight.fromUid, num: w.flight.fromNum, toUid: p.uid, toId: p.id, t: w.t };
  } else if (turnover) {
    w.lastPassBy[1 - p.s] = null;
    if (w.counterWindowUntil) w.counterWindowUntil[p.s] = w.t + 4.5;
    if (w.teamStats?.[p.s] && depth(w, p.s, p.x) > 56) w.teamStats[p.s].highRegains++;
  }
  w.deflected = null; w.own = p; w.last = p; w.flight = null; p.since = w.t; p.next = w.t + 0.045 + w.rand() * 0.045;
  p.lastContact = w.t; p.touch = w.t + 0.08; p.pending = null; p.idea = null; w.claimUntil = w.t + 0.12;
  const b = w.ball; b.vx = p.vx * 0.56; b.vz = p.vz * 0.56; b.vy = 0; b.spinY = 0; b.spinTop = 0;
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
  const obey = obeyFactor(w, p);
  const indWeight = clamp(1.32 - 0.32 * obey, 0.72, 1.38); // Maverick players lean harder on personal preferences
  const inCounter = order === 'counter' && w.t < (w.counterWindowUntil?.[p.s] || 0);
  const invertedSide = p.foot * Math.sign(p.z - 34 || 1) * d > 0;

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
    const zNew = Math.abs(z - 34);
    let carryOrderBias = 0;
    if (order === 'wing' && d * (x - p.x) > 1.8 && zNew > 13 && D < 84) carryOrderBias += 1.25 * obey;
    if (order === 'possession' && pressure > 2.4) carryOrderBias += 0.85 * obey;
    if (inCounter && d * (x - p.x) > 2.5) carryOrderBias += 1.35 * obey;
    if (order === 'defend' && D < 36) carryOrderBias -= 1.2 * obey;
    if (targetWingSign !== 0 && Math.sign(z - 34) === targetWingSign && zNew > 10) carryOrderBias += 1.25 * obey;
    else if (focusLane === 'center' && zNew < 14) carryOrderBias += 0.95 * obey;
    // Strong-foot cut-in vs touchline drive near final third
    if (D > 68 && u > 12) {
      if (invertedSide && zNew < u) carryOrderBias += 0.95;
      else if (!invertedSide && zNew >= u) carryOrderBias += 0.55;
    }

    const merit = 1.8 + Math.min(4.8, room) * 1.08 + cosine(turn) * 3.6 - 3.4 * Math.max(0, 2.1 - room)
      + 1.05 + 0.55 * p.pref.xBall * indWeight - (fastMode ? 0.92 : 0.57) * carryTime - 1.35 * Math.max(0, 3 - pressure) + (deep && !inBox ? -3 : 0)
      + 0.16 * (p.dribble - 5) + carryOrderBias + (p.i === 0 ? -14 : 0);
    const paceAdd = (inCounter ? 0.9 : order === 'attack' ? 0.35 : order === 'possession' ? -0.35 : 0);
    offer('carry', x, z, merit, { pace: clamp((D < 63 ? 2.65 : 3.8) + 0.43 * room + 0.1 * p.carry + paceAdd, 3, 8.2) });
  }
  if (p.i && pressure < 2.3 && carryTime < 0.85) {
    const f = nearest(w, 1 - p.s, p)[0], a = bearing(p.z - f.z, p.x - f.x);
    const shieldBonus = order === 'possession' ? 0.95 * obey : 0;
    offer('shield', clamp(p.x + cosine(a) * 1.8, 0.3, 104.7), clamp(p.z + sine(a) * 1.8, 0.3, 67.7), 5.5 + shieldBonus - carryTime * 3, { pace: 2.4 });
  }
  if (deep && !inBox && pressure > 3) offer('hold', p.x - d * 1.8, p.z + (34 - p.z) * 0.08, 9 - carryTime * 0.5, { pace: 1.25 });

  for (const q of w.teams[p.s]) {
    if (p === q || q.out || (!q.i && D > (order === 'possession' ? 44 : 35))) continue;
    const length = gap(p, q);
    if (length < 3.2 || length > (inCounter ? 56 : 48)) continue;
    const foot = depth(w, p.s, q.x);
    if (foot > line + 0.08) continue;
    const eta = clamp(length / (10 + length * 0.39), 0.25, 2);
    const x = clamp(q.x + q.vx * eta * 0.78, 0.9, 104.1), z = clamp(q.z + q.vz * eta * 0.78, 1.1, 66.9);
    const progress = d * (x - p.x), left = Math.abs(34 - z), slot = depth(w, p.s, x) > 85 && left < 16;
    const crossThreshU = order === 'wing' ? 11.5 : 15;
    const crossThreshD = order === 'wing' ? 68 : 78;
    const cross = u > crossThreshU && D > crossThreshD && slot;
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
    const loft = (cross && length > 12) || (length > 23 && block > 0.18) || (inCounter && length > 24 && progress > 15);

    // Focus Lane directional thinking (modulated by player obedience!)
    let laneBonus = 0;
    if (focusLane === 'center') {
      laneBonus = (left < 14 ? 2.25 : -0.75) * obey;
    } else if (targetWingSign !== 0) {
      laneBonus = (Math.sign(z - 34) === targetWingSign && left > 11 ? 2.45 : -0.75) * obey;
    }

    // 5 Real Tactical Orders pass-decision profiles
    let orderBonus = 0;
    let longPenaltyMult = 1.0;
    if (order === 'attack') {
      orderBonus += 0.10 * clamp(progress, -10, 24) * obey;
      if (progress < -4 && D > 45) orderBonus -= 1.1 * obey;
    } else if (order === 'possession') {
      if (length <= 18 && block < 0.25) orderBonus += 2.35 * obey;
      if (length > 25) orderBonus -= 2.45 * obey;
      if (progress < 0 && D < 66 && pressure < 3.5 && block < 0.15) orderBonus += 0.9 * obey; // Calm recycling in own/mid third
      if (D > 62 && slot && !cross) orderBonus += 2.8 * obey; // Ground central/half-space penetration!
      if (cross) orderBonus -= 1.6 * obey; // Possession works through the box instead of pumping crosses
      if (D > 60 && progress > 4 && block < 0.22) orderBonus += 0.095 * progress * obey;
      if (p.i === 0 && length <= 24) orderBonus += 3.2; // GK builds short from back
      longPenaltyMult = 1.32;
    } else if (order === 'wing') {
      if (D < 78 && left > 14.5) orderBonus += 2.55 * obey;
      if (D < 78 && Math.abs(z - p.z) > 20 && left > 15) orderBonus += 2.25 * obey; // Switch of play to flank
      if (u > 11 && progress > 4 && block < 0.25) orderBonus += 0.10 * progress * obey;
      if (cross) orderBonus += 5.4 * obey;
      if (u > 11 && slot) orderBonus += 2.8 * obey; // Cutback / early cross into danger zone
    } else if (order === 'counter') {
      if (inCounter) {
        if (progress > 10 && block < 0.36) orderBonus += 3.95 * obey;
        if (progress > 18 && foot > 58 && block < 0.32) orderBonus += 2.35 * obey;
        if (block > 0.34 && D < 48) orderBonus -= 2.0 * obey;
        longPenaltyMult = 0.50;
      } else {
        orderBonus += 0.065 * clamp(progress, -6, 22) * obey;
        if (D < 40 && block > 0.18) orderBonus -= 2.2 * obey;
      }
    } else if (order === 'defend') {
      if (D < 38 && block > 0.16) orderBonus -= 3.2 * obey;
      if (D < 52 && progress > 14) orderBonus += 1.75 * obey; // Direct vertical relief out of own half
      if (progress < 0 && D < 48) orderBonus -= 1.85 * obey; // Never waste time recycling near own box
      longPenaltyMult = D < 52 ? 0.62 : 0.92;
    }

    const progW = fastMode ? 0.29 : 0.21;
    let acePassBonus = 0;
    if (p.aceSkill === 'whipped_cross' && (cross || (left > 14 && length >= 18))) acePassBonus += 1.35;
    if (p.aceSkill === 'through_pass' && !loft && progress >= 11 && block < 0.35) acePassBonus += 1.15;
    const score = 1.81 + clamp(progress, -15, 25) * progW + 0.38 * Math.min(space, 8)
      - Math.max(0, length - 15) * (fastMode ? 0.16 : 0.23) * longPenaltyMult - (loft ? 3.7 : 9) * block
      - Math.max(0, 3.9 - space) * 1.45
      + 0.69 * Math.max(0, 3.2 - pressure) - 0.42 * p.pref.xBall * indWeight + 0.48 * Math.min(4, carryTime) + 0.58 * Math.max(0, 2.7 - pressure)
      + (cross ? 5.8 : slot && left < u ? 3.2 : 0) + (p.i === 0 ? 7 : 0) + (p.prev === q.id && carryTime < 1.4 ? -2.8 : 0)
      + 0.052 * p.pref.xRisk * indWeight * progress + 0.052 * p.pref.xWidth * indWeight * (left - u) + laneBonus + orderBonus + acePassBonus + 0.37 * w.rand();
    offer('pass', x, z, score, { to: q.id, loft, cross, counterPass: inCounter && progress > 10 });
  }

  if (range < (fastMode ? 32 : 27) && g > 0.3) {
    let congestion = 0;
    const oppOrder = w.orders?.[1 - p.s] || 'balanced';
    const laneDiv = oppOrder === 'defend' ? 1.66 : oppOrder === 'counter' ? 1.62 : 1.55;
    for (const f of opposing) if (!f.out && f.i) {
      const [t, h] = aimLine(p, goal, f);
      if (t > 0 && t < 1) congestion += Math.max(0, 1 - h / laneDiv);
    }
    if (oppOrder === 'defend' && range > 18.5) congestion += 0.16;
    else if (oppOrder === 'counter' && range > 19) congestion += 0.10;
    const orderShot = order === 'attack' ? 0.90 * obey
      : order === 'possession' ? (range < 22 ? 1.25 * obey : range > 25 ? -0.75 * obey : 0.25)
      : order === 'counter' ? (inCounter ? 1.35 * obey : 0.35)
      : order === 'defend' ? -0.45 * obey
      : order === 'wing' ? (range < 21 ? 1.35 * obey : 0.25)
      : 0;
    const fastTempo = w.options?.tempoBoost || 0;
    const formShot = 0.28 * clamp(p.formTier || 0, -2, 2);
    const footShot = (invertedSide && u > 5) ? 0.45 : 0;
    const inOppBoxVal = (105 - D) <= 19 && u <= 20.16;
    const aceShotPref = p.aceSkill === 'long_shot' && !inOppBoxVal && range <= 32 ? 0.95
      : p.aceSkill === 'poacher' && inOppBoxVal ? 1.45
      : 0;
    const score = 16.36 - (fastMode ? 0.36 : 0.54) * range - (fastMode ? 0.24 : 0.35) * u - (fastMode ? 1.85 : 3.6) * congestion - 4 * Math.max(0, u / Math.max(1, g) - 0.75)
      + 0.68 * p.pref.xFinish * indWeight + 0.32 * (p.shoot - 5) + orderShot + formShot + footShot + aceShotPref + fastTempo;
    const cornerAim = w.teams[1 - p.s][0].z > 34 ? -1 : 1;
    offer('shot', goal.x, 34 + cornerAim * (fastMode ? 2.85 : 2.5), score);
  }
  const defendClear = order === 'defend' && p.i && D < 34 && pressure < 3.4 && plan.score < 8.0;
  if (plan.score === -100 || (!p.i && pressure < 4 && plan.score < (order === 'possession' ? 3.5 : 6)) || defendClear)
    offer('clear', p.x + d * 42, clamp(34 + (p.z - 34) * 1.3, 3, 65), 20, { loft: true });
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
  const formTier = clamp(p.formTier || 0, -2, 2);
  const formErrMult = clamp(1 - (shot ? 0.085 : 0.13) * formTier, 0.72, 1.30);
  // Subtle strong-foot vs weak-foot accuracy factor on angled shots
  const d = dir(w, p.s);
  const footShotMult = shot && Math.abs(p.z - 34) > 6
    ? (p.foot * Math.sign(p.z - 34) * d > 0 ? 0.93 : 1.06)
    : 1.0;

  // V8.4-B: Check 5 on-ball Ace Skills (set_piece, long_shot, poacher, through_pass, whipped_cross)
  let aceInfo = null;
  let aceErrMult = 1.0;
  let aceSpeedMult = 1.0;
  let aceVyVarMult = 1.0;
  let gkMod = 0;
  let slicePass = false;
  const progressX = d * (a.x - p.x);
  const inOppBox = (105 - depth(w, p.s, p.x)) <= 19 && Math.abs(p.z - 34) <= 20.16;

  if (p.aceSkill === 'set_piece' && ['penalty', 'free', 'corner'].includes(a.restart)) {
    const label = a.restart === 'penalty' ? '点球主罚' : a.restart === 'corner' ? '精准角球' : shot ? '直接任意球' : '定位球传球';
    aceInfo = recordAceTrigger(w, p, 'set_piece', label);
    aceErrMult = shot ? 0.68 : 0.70;
    aceSpeedMult = shot ? 1.10 : 1.06;
    aceVyVarMult = 0.76;
    if (shot) gkMod = -0.08;
  } else if (shot && !a.restart && p.aceSkill === 'long_shot' && !inOppBox && dist <= 34) {
    aceInfo = recordAceTrigger(w, p, 'long_shot', '禁区外重炮');
    aceErrMult = 0.78;
    aceSpeedMult = 1.18;
    aceVyVarMult = 0.76;
    gkMod = -0.07;
  } else if (shot && !a.restart && p.aceSkill === 'poacher' && inOppBox) {
    aceInfo = recordAceTrigger(w, p, 'poacher', '禁区抢点');
    aceErrMult = 0.72;
    aceSpeedMult = 1.09;
    aceVyVarMult = 0.74;
    gkMod = -0.075;
  } else if (a.type === 'pass' && !a.restart && !loft && p.aceSkill === 'through_pass' && progressX >= 14) {
    aceInfo = recordAceTrigger(w, p, 'through_pass', '穿透直塞');
    aceErrMult = 0.74;
    aceSpeedMult = 1.15;
    slicePass = true;
  } else if (a.type === 'pass' && p.aceSkill === 'whipped_cross' && (a.cross || a.restart === 'corner' || (Math.abs(p.z - 34) > 15 && dist >= 22))) {
    aceInfo = recordAceTrigger(w, p, 'whipped_cross', a.cross || a.restart === 'corner' ? '精准弧线传中' : '大范围精准转移');
    aceErrMult = 0.72;
    aceSpeedMult = 1.08;
  }

  const err = (shot ? (0.56 + 0.13 * (10 - p.shoot)) * (0.48 + dist / 23) * errScale * footShotMult : (0.13 + 0.061 * (10 - p.pass)) * Math.min(2.1, dist / 15)) * formErrMult * aceErrMult;
  const noise = () => w.rand() + w.rand() + w.rand() - 1.5;
  const formPassSpeed = !shot ? clamp(1 + 0.03 * formTier, 0.93, 1.07) : 1.0;
  const baseStrength = shot
    ? (fastMode ? 24.0 : 21.0) + p.shoot * (fastMode ? 0.74 : 0.62) + w.rand() * 2.5
    : (loft ? clamp(dist * 0.55 + 3, 12, 25) : clamp((fastMode ? 12 : 10) + dist * 0.50, 12, 26)) * formPassSpeed;
  const strength = clamp(baseStrength * aceSpeedMult, 12, shot ? 36 : 29);

  // Compute authentic Magnus side-spin (spinY) & topspin dip (spinTop) based on kick type, Ace Skill & strong foot
  let spinY = 0, spinTop = 0;
  const footCurl = (p.foot || -1) * d; // right foot attacking +X curls toward -Z (left), left foot curls +Z
  if (shot && !a.penalty) {
    if (a.restart === 'free') {
      spinY = footCurl * (p.aceSkill === 'set_piece' ? 10.6 : 6.8);
      spinTop = p.aceSkill === 'set_piece' ? 7.2 : 4.2;
    } else if (aceInfo?.aceId === 'long_shot') {
      spinY = footCurl * (Math.abs(p.z - 34) > 5 ? 6.8 : 4.2);
      spinTop = 8.4; // Powerful knuckle/elevator dip under the crossbar
    } else if (dist > 18) {
      spinY = footCurl * (Math.abs(p.z - 34) > 7 ? 5.6 : 2.8);
      spinTop = 4.6;
    } else if (Math.abs(p.z - 34) > 6) {
      // Finesse curler from angle inside the box
      spinY = footCurl * 5.2;
      spinTop = 2.6;
    }
  } else if (a.type === 'pass' && !a.throw) {
    if (a.restart === 'corner') {
      const inswing = (b.z < 34 ? -1 : 1) * d;
      spinY = inswing * (p.aceSkill === 'set_piece' || p.aceSkill === 'whipped_cross' ? 10.2 : 6.4);
      spinTop = 2.8;
    } else if (a.cross || aceInfo?.aceId === 'whipped_cross') {
      const curlToGoal = (p.z < 34 ? -1 : 1) * d;
      spinY = curlToGoal * (aceInfo?.aceId === 'whipped_cross' ? 10.4 : 5.4);
      spinTop = aceInfo?.aceId === 'whipped_cross' ? 3.2 : 1.8;
    } else if (aceInfo?.aceId === 'through_pass') {
      spinY = footCurl * 4.2; // Subtle outside/inside-of-boot whip on killer through balls
    } else if (loft && dist > 20) {
      spinY = footCurl * 3.0;
      spinTop = 1.6;
    }
  }

  let vy = shot
    ? (a.penalty ? 1.8 : fastMode ? 0.95 : 1.1) + dist * (fastMode ? 0.162 : 0.192) + noise() * (fastMode ? 1.15 : 2.1) * errScale * formErrMult * aceVyVarMult
    : loft ? clamp(dist / strength * 4.9 - 1, 3, 9.4) : 0;
  let x = a.x + noise() * err, z = a.z + noise() * err * (shot ? (fastMode ? 2.1 : 2.95) : 1.25);

  // Aim compensation so skilled curlers/dippers intentionally bend AROUND defenders BACK INTO the target!
  if ((Math.abs(spinY) > 0.2 || Math.abs(spinTop) > 0.2) && (vy > 0.25 || b.y > 0.25)) {
    const aimDist = Math.max(1, len(x - b.x, z - b.z));
    const tF = clamp(aimDist / Math.max(8, strength), 0.18, 1.55);
    const fx = (x - b.x) / aimDist, fz = (z - b.z) / aimDist;
    const nx = -fz, nz = fx;
    const compLat = -0.37 * spinY * strength * 0.0155 * tF * tF;
    x += nx * compLat;
    z += nz * compLat;
    if (spinTop > 0.2) vy += 0.40 * spinTop * strength * 0.0115 * tF;
  }

  const isVolley = Boolean(shot && !a.restart && b.y >= 0.42);
  strike(b, x, z, strength, vy, spinY, spinTop);
  w.own = null; w.last = p; p.pending = null; p.idea = null; p.lock = w.t + 0.16; p.next = w.t + 0.06;
  p.face = bearing(x - b.x, z - b.z); p.faceUntil = w.t + 0.13;
  if (w.teamStats?.[p.s]) {
    const st = w.teamStats[p.s];
    if (shot) st.shots++;
    else if (a.type === 'pass') {
      st.passes++;
      if (a.cross) st.crosses++;
      if (dist <= 16) st.shortPasses++;
      else if (dist > 24) st.longPasses++;
      if (a.counterPass) st.counterPasses++;
      const lat = (a.z - 34) * d;
      if (lat < -11.3) st.lanePasses.left++;
      else if (lat > 11.3) st.lanePasses.right++;
      else st.lanePasses.center++;
    }
  }
  const hit = note(w, a.type, p, {
    restart: a.restart || null,
    to: a.to || 0,
    loft: !!loft,
    cross: !!a.cross,
    volley: isVolley,
    foot: p.foot,
    speed: +strength.toFixed(1),
    spinY: +spinY.toFixed(2),
    spinTop: +spinTop.toFixed(2),
    ...(aceInfo ? { aceId: aceInfo.aceId, aceName: aceInfo.aceName } : {}),
  });
  w.flight = {
    type: a.type, from: p.id, fromUid: p.uid, fromNum: p.num, s: p.s, to: a.to || 0, time: w.t, hit, loft, ignore: w.t + 0.23,
    cross: !!a.cross,
    ...(aceInfo ? { aceId: aceInfo.aceId, aceName: aceInfo.aceName } : {}),
    ...(gkMod ? { gkMod } : {}),
    ...(slicePass ? { slicePass: true } : {}),
  };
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
        const order = w.orders?.[p.s] || 'balanced';
        const orderSpeedup = order === 'attack' ? -0.035 : order === 'counter' && w.t < (w.counterWindowUntil?.[p.s] || 0) ? -0.045 : order === 'possession' ? 0.025 : 0;
        const formSpeedup = -0.014 * clamp(p.formTier || 0, -2, 2);
        const scan = chosen.type === 'pass' && nearest(w, 1 - p.s, p)[1] > 5.5 && aShort(w, p, chosen) ? (fast ? 0.12 : 0.21) : 0;
        const rawDelay = (fast ? 0.14 : 0.21) + scan + orderSpeedup + formSpeedup + (fast ? 0.022 : 0.03) * (10 - p.control) + 0.032 * Math.abs(wrap(bearing(chosen.x - p.x, chosen.z - p.z) - p.yaw));
        const poacherQuick = chosen.type === 'shot' && p.aceSkill === 'poacher' && (105 - depth(w, p.s, p.x)) <= 19 && Math.abs(p.z - 34) <= 20.16 ? 0.72 : 1.0;
        const delay = Math.max(0.04, rawDelay * poacherQuick);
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
