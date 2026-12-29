import { bearing, sine, cosine } from './world.mjs';
import { topSpeed, clamp, len, gap, wrap, dir, depth, pos, target, note, strike, obeyFactor, recordAceTrigger, wakeTeam } from './world.mjs';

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

export function gain(w, p, ctx = {}) {
  if (gap(p, w.ball) > 0.8) throw Error('control beyond reach');
  const b = w.ball;
  const inVx = b.vx || 0, inVz = b.vz || 0, inV = len(inVx, inVz), inY = b.y || 0.11;
  const friendlyAcePass = Boolean(w.flight && w.flight.s === p.s && ['through_pass', 'whipped_cross', 'set_piece'].includes(w.flight.aceId));
  // Track completed pass, assist candidate, and turnover counterattack window
  const turnover = (w.flight && w.flight.s !== p.s) || (w.last && w.last.s !== p.s);
  if (w.flight?.type === 'pass' && w.flight.s === p.s && w.flight.from !== p.id) {
    if (w.teamStats?.[p.s]) w.teamStats[p.s].passesOk++;
    w.lastPassBy[p.s] = { uid: w.flight.fromUid, num: w.flight.fromNum, toUid: p.uid, toId: p.id, t: w.t };
  } else if (turnover) {
    w.lastPassBy[1 - p.s] = null;
    if (w.counterWindowUntil) w.counterWindowUntil[p.s] = w.t + 4.5;
    if (w.teamStats?.[p.s] && depth(w, p.s, p.x) > 56) w.teamStats[p.s].highRegains++;
    // Instant attacking transition burst + realistic 0.17s reaction beat for dispossessed side!
    wakeTeam(w, p.s, 0.025);
    wakeTeam(w, 1 - p.s, 0.17);
  }
  w.deflected = null; w.own = p; w.last = p; w.flight = null; p.since = w.t; p.next = w.t + 0.045 + w.rand() * 0.045;
  p.lastContact = w.t; p.pending = null; p.idea = null; p.scrumSince = 0;

  let isHeavy = false;
  if (!p.i && ctx.catchHands) {
    // Goalkeeper clean catch into gloves
    b.vx = 0; b.vz = 0; b.vy = 0; b.spinY = 0; b.spinTop = 0;
    p.touch = w.t + 0.14;
    p.graceUntil = w.t + 0.20;
    w.claimUntil = w.t + 0.28;
  } else if (ctx.fromTackle && ctx.loser) {
    // Decisive tackle win: guide ball gently into the tackler's OWN stride & attacking half (never backwards behind their momentum!)
    const dTeam = dir(w, p.s);
    const pSpd = len(p.vx, p.vz);
    const vxDir = pSpd > 0.6 ? p.vx / pSpd : dTeam;
    const vzDir = pSpd > 0.6 ? p.vz / pSpd : (34 - p.z) * 0.03;
    // Slight lateral sidestep away from beaten opponent while preserving forward stride momentum
    const awayZ = Math.sign((p.z - ctx.loser.z) || (34 - p.z) || 1);
    let pushX = vxDir * 0.65 + dTeam * 0.45;
    let pushZ = vzDir * 0.65 + awayZ * 0.25;
    const pl = Math.max(0.01, len(pushX, pushZ));
    pushX /= pl; pushZ /= pl;
    const pushSpd = clamp(2.1 + pSpd * 0.36, 2.1, 3.6);
    b.vx = pushX * pushSpd;
    b.vz = pushZ * pushSpd;
    b.vy = 0; b.spinY = 0; b.spinTop = 0;
    p.touch = w.t + 0.24;
    p.graceUntil = w.t + 0.64;
    w.claimUntil = w.t + 0.66;
    p.face = bearing(pushX, pushZ);
    p.faceUntil = w.t + 0.20;
    const driveX = clamp(b.x + pushX * 3.8, 0.6, 104.4);
    const driveZ = clamp(b.z + pushZ * 3.8, 0.6, 67.4);
    const drivePace = clamp(Math.max(pSpd, pushSpd + 2.4), 5.2, 7.6);
    p.idea = { type: 'carry', x: driveX, z: driveZ, pace: drivePace };
    target(p, driveX, driveZ, drivePace, 'drive');
  } else {
    // Authentic dynamic First Touch: cushioned directional touch into stride, gentle aerial hop, or occasional heavy touch!
    const [opp, oppDist] = nearest(w, 1 - p.s, p);
    const pSpd = len(p.vx, p.vz);
    const dTeam = dir(w, p.s);
    const formBoost = 0.038 * clamp(p.formTier || 0, -2, 2);
    const aceTouchBoost = (friendlyAcePass ? 0.12 : 0) + (p.aceSkill === 'poacher' && depth(w, p.s, p.x) > 80 ? 0.10 : 0);
    const qTouch = clamp(
      0.46 + 0.064 * p.control + formBoost + aceTouchBoost
      - 0.017 * Math.max(0, inV - 8.5)
      - (inY > 0.52 ? 0.14 : inY > 0.30 ? 0.06 : 0)
      - (oppDist < 2.5 ? 0.07 : 0),
      0.16, 0.97
    );
    const hardBall = inV > 13.5 || inY > 0.58 || oppDist < 2.3;
    isHeavy = hardBall && w.rand() > clamp(qTouch + 0.15, 0.28, 0.965);

    // Choose realistic directional touch vector (into stride, or away from close presser)
    let dirX = pSpd > 0.9 ? p.vx / pSpd : dTeam * 0.82;
    let dirZ = pSpd > 0.9 ? p.vz / pSpd : (34 - p.z) * 0.018;
    if (opp && oppDist < 3.6) {
      const avX = p.x - opp.x, avZ = p.z - opp.z, avL = Math.max(0.05, len(avX, avZ));
      dirX = dirX * 0.35 + (avX / avL) * 0.65;
      dirZ = dirZ * 0.35 + (avZ / avL) * 0.65;
    }
    const dl = Math.max(0.01, len(dirX, dirZ));
    dirX /= dl; dirZ /= dl;

    if (inV > 3.2 || inY > 0.32) {
      const keepMom = isHeavy
        ? clamp(0.28 + (1 - qTouch) * 0.18, 0.26, 0.44)
        : clamp(0.11 + (1 - qTouch) * 0.09, 0.10, 0.20);
      // Scale clean cushion to player's running speed so stationary players don't accidentally kick ball out of reach!
      const leadSpd = isHeavy
        ? clamp(3.6 + pSpd * 0.35 + (1 - qTouch) * 2.0 + w.rand() * 0.6, 3.6, 6.0)
        : clamp(1.15 + pSpd * 0.54 + (inV > 14 ? 0.45 : 0.15), 1.15, 4.4);
      const jitter = isHeavy ? (w.rand() - 0.5) * 1.3 : (w.rand() - 0.5) * 0.28;
      let outVx = inVx * keepMom + dirX * leadSpd * (1 - keepMom * 0.65) - dirZ * jitter;
      let outVz = inVz * keepMom + dirZ * leadSpd * (1 - keepMom * 0.65) + dirX * jitter;
      const outSpd = len(outVx, outVz);
      const maxOut = isHeavy ? 6.0 : clamp(1.9 + pSpd * 0.62, 2.0, 4.8);
      if (outSpd > maxOut) { outVx *= maxOut / outSpd; outVz *= maxOut / outSpd; }
      b.vx = outVx;
      b.vz = outVz;
      // Gentle natural turf hop when cushioning a dropping aerial ball (no 1-frame dead glue!)
      b.vy = inY > 0.40
        ? clamp((isHeavy ? 0.72 : 0.36) + inY * (isHeavy ? 0.52 : 0.34) * (1.2 - qTouch * 0.45), 0.32, isHeavy ? 1.55 : 0.98)
        : (isHeavy ? 0.28 : 0);
      b.spinY *= 0.25;
      b.spinTop *= 0.25;
      p.touch = w.t + (isHeavy ? 0.28 : 0.17);
      p.graceUntil = w.t + (isHeavy ? 0.56 : 0.44);
      w.claimUntil = w.t + (isHeavy ? 0.18 : (turnover && oppDist < 2.4) ? 0.46 : oppDist < 1.5 ? 0.38 : 0.24);
    } else {
      // Slow rolling / loose ball recovery: steer smoothly away from any close opponent
      const recSpd = clamp(0.85 + pSpd * 0.58, 0.85, 3.0);
      b.vx = dirX * recSpd;
      b.vz = dirZ * recSpd;
      b.vy = 0; b.spinY = 0; b.spinTop = 0;
      p.touch = w.t + 0.15;
      p.graceUntil = w.t + 0.46;
      w.claimUntil = w.t + ((turnover && oppDist < 2.4) ? 0.48 : oppDist < 1.5 ? 0.40 : 0.24);
    }
  }
  note(w, 'trap', p, { heavy: isHeavy, inSpeed: +inV.toFixed(1), inY: +inY.toFixed(2) });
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

    // Team-combination balance: average players pass crisply after 1-2 touches instead of solo-dribbling 40m;
    // elite dribblers (dribble >= 7 / xBall > 0) and genuine open-field counters still drive boldly 1v1!
    const starDribBonus = Math.max(0, p.dribble - 6.0) * 0.52 + (p.pref.xBall > 0 ? p.pref.xBall * 0.75 * indWeight : p.pref.xBall * 0.55 * indWeight);
    const openRunBonus = (room > 4.4 && D > 32 && D < 82) ? 0.65 : 0;
    const carryDecay = (fastMode ? 1.32 : 0.92) * carryTime + 0.68 * Math.max(0, carryTime - 1.6);
    const wallPen = 2.8 * Math.max(0, 2.4 - room) + (room < 3.4 && D < 84 ? 0.85 : 0);
    const merit = 1.05 + Math.min(4.7, room) * 0.98 + cosine(turn) * 3.2 - wallPen
      + 0.55 + starDribBonus + openRunBonus - carryDecay - 1.40 * Math.max(0, 3.1 - pressure) + (deep && !inBox ? -3 : 0)
      + 0.15 * (p.dribble - 5) + carryOrderBias + (p.i === 0 ? -14 : 0);
    const paceAdd = (inCounter ? 0.95 : order === 'attack' ? 0.38 : order === 'possession' ? -0.32 : 0);
    offer('carry', x, z, merit, { pace: clamp((D < 63 ? 3.25 : 4.35) + 0.44 * room + 0.105 * p.carry + paceAdd, 3.3, 8.4) });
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
      if (length <= 18 && block < 0.25) orderBonus += 3.35 * obey;
      if (length > 25) orderBonus -= 2.85 * obey;
      if (left < 12.5) orderBonus += 1.35 * obey; // Possession works through central & half-space triangles
      else if (left > 16.5) orderBonus -= 0.95 * obey;
      if (progress < 0 && D < 68 && pressure < 3.5 && block < 0.15) orderBonus += 1.45 * obey; // Calm recycling in own/mid third
      if (D > 62 && slot && !cross) orderBonus += 2.8 * obey; // Ground central/half-space penetration!
      if (cross) orderBonus -= 1.6 * obey; // Possession works through the box instead of pumping crosses
      if (D > 60 && progress > 4 && block < 0.22) orderBonus += 0.095 * progress * obey;
      if (p.i === 0 && length <= 24) orderBonus += 3.2; // GK builds short from back
      longPenaltyMult = 1.42;
    } else if (order === 'wing') {
      if (D < 78 && left > 14.0) orderBonus += 2.95 * obey;
      if (D < 78 && Math.abs(z - p.z) > 19 && left > 14.5) orderBonus += 2.45 * obey; // Switch of play to flank
      if (u > 11 && progress > 4 && block < 0.25) orderBonus += 0.10 * progress * obey;
      if (cross) orderBonus += 5.8 * obey;
      if (u > 11 && slot) orderBonus += 3.0 * obey; // Cutback / early cross into danger zone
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
      if (D < 42 && block > 0.14) orderBonus -= 3.4 * obey;
      if (D < 58 && progress > 14) orderBonus += 2.65 * obey; // Direct vertical relief out of own half
      if (progress < 4 && D < 55) orderBonus -= 2.45 * obey; // Low block clears/plays direct instead of risky own-half tiki-taka
      longPenaltyMult = D < 58 ? 0.52 : 0.88;
    }

    const progW = fastMode ? 0.31 : 0.22;
    let acePassBonus = 0;
    if (p.aceSkill === 'whipped_cross' && (cross || (left > 14 && length >= 18))) acePassBonus += 1.85;
    if (p.aceSkill === 'through_pass' && !loft && progress >= 11 && block < 0.38) acePassBonus += 1.85;
    // Reward crisp combination passing in build-up & attacking runners; low-block defend stays direct!
    const comboJobBonus = (q.job === 'give-and-go' ? 2.15
      : q.job === 'triangle' ? (order === 'defend' ? 0.25 : D < 78 ? 1.35 : 0.65)
      : (q.job === 'break' || q.job === 'overlap' || q.job === 'near-post' || q.job === 'far-post' || q.job === 'cutback') ? 1.35
      : 0) * (block < 0.26 ? 1 : 0.2);
    const cleanComboBonus = (order !== 'defend' && D < 78 && length <= 21 && block < 0.18 && space >= 3.2) ? 1.25 : 0;
    const bouncePen = p.prev === q.id && carryTime < 1.4 ? (q.job === 'give-and-go' ? -0.6 : -2.2) : 0;
    const score = 2.95 + clamp(progress, -14, 25) * progW + 0.40 * Math.min(space, 8)
      - Math.max(0, length - 16) * (fastMode ? 0.16 : 0.23) * longPenaltyMult - (loft ? 3.8 : 9.4) * block
      - Math.max(0, 3.6 - space) * 1.42
      + 0.72 * Math.max(0, 3.5 - pressure) - 0.38 * p.pref.xBall * indWeight + 0.58 * Math.min(4, carryTime) + 0.58 * Math.max(0, 2.8 - pressure)
      + (cross ? 6.2 : slot && left < u ? 3.9 : 0) + (p.i === 0 ? 7 : 0) + bouncePen + comboJobBonus + cleanComboBonus
      + 0.052 * p.pref.xRisk * indWeight * progress + 0.052 * p.pref.xWidth * indWeight * (left - u) + laneBonus + orderBonus + acePassBonus + 0.35 * w.rand();
    offer('pass', x, z, score, { to: q.id, loft, cross, counterPass: inCounter && progress > 10 });
  }

  if (range < (fastMode ? 33 : 27) && g > 0.3) {
    let congestion = 0;
    const oppOrder = w.orders?.[1 - p.s] || 'balanced';
    const laneDiv = oppOrder === 'defend' ? 1.66 : oppOrder === 'counter' ? 1.62 : 1.48;
    for (const f of opposing) if (!f.out && f.i) {
      const [t, h] = aimLine(p, goal, f);
      if (t > 0 && t < 1) congestion += Math.max(0, 1 - h / laneDiv);
    }
    if (oppOrder === 'defend' && range > 18.5) congestion += 0.18;
    else if (oppOrder === 'counter' && range > 19) congestion += 0.12;
    const orderShot = order === 'attack' ? 0.90 * obey
      : order === 'possession' ? (range < 22 ? 1.35 * obey : range > 25 ? -0.75 * obey : 0.25)
      : order === 'counter' ? (inCounter ? 1.45 * obey : 0.35)
      : order === 'defend' ? -0.45 * obey
      : order === 'wing' ? (range < 21 ? 1.45 * obey : 0.25)
      : 0;
    const fastTempo = w.options?.tempoBoost || 0;
    const formShot = 0.28 * clamp(p.formTier || 0, -2, 2);
    const footShot = (invertedSide && u > 5) ? 0.45 : 0;
    const inOppBoxVal = (105 - D) <= 19 && u <= 20.16;
    const aceShotPref = p.aceSkill === 'long_shot' && !inOppBoxVal && range <= 33 ? 1.95
      : p.aceSkill === 'poacher' && inOppBoxVal ? 2.55
      : 0;
    // Decisive shooting against compact blocks (prevent endless passing around the edge of the box!)
    const score = 19.05 - (fastMode ? 0.35 : 0.54) * range - (fastMode ? 0.23 : 0.35) * u - (fastMode ? 1.28 : 3.2) * congestion - 3.8 * Math.max(0, u / Math.max(1, g) - 0.75)
      + 0.68 * p.pref.xFinish * indWeight + 0.34 * (p.shoot - 5) + orderShot + formShot + footShot + aceShotPref + fastTempo;
    const cornerAim = w.teams[1 - p.s][0].z > 34 ? -1 : 1;
    offer('shot', goal.x, 34 + cornerAim * (fastMode ? 2.85 : 2.5), score);
  }
  const defendClear = order === 'defend' && p.i && D < 38 && pressure < 4.2 && plan.score < 11.2;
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
  const formErrMult = clamp(1 - (shot ? 0.085 : 0.19) * formTier, 0.60, 1.42);
  const oneTouchErr = a.oneTouch && !shot ? clamp(1.0 - 0.12 * formTier, 0.76, 1.28) : 1.0;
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
    aceErrMult = shot ? 0.58 : 0.62;
    aceSpeedMult = shot ? 1.12 : 1.06;
    aceVyVarMult = 0.68;
    if (shot) gkMod = -0.13;
  } else if (shot && !a.restart && p.aceSkill === 'long_shot' && !inOppBox && dist <= 34) {
    aceInfo = recordAceTrigger(w, p, 'long_shot', '禁区外重炮');
    aceErrMult = 0.60;
    aceSpeedMult = 1.24;
    aceVyVarMult = 0.65;
    gkMod = -0.145;
  } else if (shot && !a.restart && p.aceSkill === 'poacher' && inOppBox) {
    aceInfo = recordAceTrigger(w, p, 'poacher', '禁区抢点');
    aceErrMult = 0.58;
    aceSpeedMult = 1.13;
    aceVyVarMult = 0.64;
    gkMod = -0.155;
  } else if (shot && a.aceAssist) {
    aceErrMult = 0.76;
    gkMod = -0.085;
  } else if (a.type === 'pass' && !a.restart && !loft && p.aceSkill === 'through_pass' && progressX >= 14) {
    aceInfo = recordAceTrigger(w, p, 'through_pass', '穿透直塞');
    aceErrMult = 0.62;
    aceSpeedMult = 1.16;
    slicePass = true;
  } else if (a.type === 'pass' && p.aceSkill === 'whipped_cross' && (a.cross || a.restart === 'corner' || (Math.abs(p.z - 34) > 15 && dist >= 22))) {
    aceInfo = recordAceTrigger(w, p, 'whipped_cross', a.cross || a.restart === 'corner' ? '精准弧线传中' : '大范围精准转移');
    aceErrMult = 0.62;
    aceSpeedMult = 1.09;
  }

  const isThrow = Boolean(a.throw);
  const isKickoff = a.restart === 'kickoff';
  const isCalmRestart = !shot && (a.restart === 'goalKick' || a.restart === 'free');
  const restartErrMult = isKickoff ? 0.16 : isThrow ? 0.22 : isCalmRestart ? 0.42 : 1.0;
  const err = (shot ? (0.56 + 0.13 * (10 - p.shoot)) * (0.48 + dist / 23) * errScale * footShotMult : (0.13 + 0.061 * (10 - p.pass)) * Math.min(2.1, dist / 15)) * formErrMult * oneTouchErr * aceErrMult * restartErrMult;
  const noise = () => w.rand() + w.rand() + w.rand() - 1.5;
  const formPassSpeed = !shot ? clamp(1 + 0.03 * formTier, 0.93, 1.07) : 1.0;
  let baseStrength;
  if (shot) {
    baseStrength = (fastMode ? 24.0 : 21.0) + p.shoot * (fastMode ? 0.74 : 0.62) + w.rand() * 2.5;
  } else if (isKickoff) {
    baseStrength = clamp(dist * 0.78 + 3.6, 7.2, 11.2);
  } else if (isThrow) {
    baseStrength = clamp(dist * 0.58 + 5.0, 7.4, 15.2);
  } else if (isCalmRestart && !loft && dist <= 22) {
    baseStrength = clamp(dist * 0.56 + 6.2, 8.8, 17.5) * formPassSpeed;
  } else {
    baseStrength = (loft ? clamp(dist * 0.55 + 3, 12, 25) : clamp((fastMode ? 12 : 10) + dist * 0.50, 12, 26)) * formPassSpeed;
  }
  const strength = clamp(baseStrength * aceSpeedMult, isKickoff || isThrow ? 7.0 : 12, shot ? 36 : 29);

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

  let vy;
  if (shot) {
    vy = (a.penalty ? 1.8 : fastMode ? 0.95 : 1.1) + dist * (fastMode ? 0.162 : 0.192) + noise() * (fastMode ? 1.15 : 2.1) * errScale * formErrMult * aceVyVarMult;
  } else if (isThrow) {
    // Low flat throw-in arc from 2.15m dropping to waist/feet (~0.50m) by 0.76*dist so stepping-in receivers trap cleanly instead of nodding!
    const tThrow = clamp((dist * 0.76) / Math.max(6.5, strength * 0.94), 0.28, 1.18);
    vy = clamp((0.50 - b.y + 4.905 * tThrow * tThrow) / tThrow, -2.0, 3.6);
  } else {
    vy = loft ? clamp(dist / strength * 4.9 - 1, 3, 9.4) : 0;
  }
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
  if (a.type === 'pass' && (dist > 17 || a.cross || a.counterPass || aceInfo)) wakeTeam(w, p.s, 0.025);
  if (w.onRelease) w.onRelease(w, p, a);
  return true;
}

function aShort(w, p, plan) { return gap(plan, p) < 17 && depth(w, p.s, p.x) < 66; }

function reposition(w, p, b, awayFrom = null) {
  let best = -Infinity, point;
  const baseAngle = awayFrom
    ? bearing(p.z - awayFrom.z, p.x - awayFrom.x)
    : bearing(b.z - p.z, b.x - p.x);
  for (let i = 0; i < 16; i++) {
    const a = baseAngle + i * Math.PI / 8, dx = cosine(a), dz = sine(a);
    const q = { x: b.x + dx * 3.1, z: b.z + dz * 3.1 };
    if (q.x < 0.3 || q.x > 104.7 || q.z < 0.3 || q.z > 67.7) continue;
    let room = 6;
    for (const f of w.players) if (f !== p && !f.out) {
      const [t, h] = aimLine(b, q, f);
      if (t > 0.025) room = Math.min(room, h + (1 - t) * 0.25);
    }
    const rank = Math.min(3.5, room) + 0.55 * cosine(a - baseAngle) + 0.35 * dx * dir(w, p.s);
    if (rank > best) { best = rank; point = q; }
  }
  if (!point) return;
  const spd = clamp(3.4 + best * 0.45, 3.2, 4.9);
  strike(b, point.x, point.z, spd);
  p.lastContact = w.t; p.touch = w.t + 0.26; p.graceUntil = w.t + 0.44;
  p.pending = null; p.idea = null; p.faceUntil = 0; p.next = w.t + 0.22; p.scrumSince = 0;
  w.claimUntil = Math.max(w.claimUntil || 0, w.t + 0.48);
  target(p, point.x, point.z, 5.4, 'escape'); note(w, 'drive', p, { escape: true });
  w.stats.escapes = (w.stats.escapes || 0) + 1;
}

export function control(w, p) {
  const b = w.ball;
  const rBall = gap(b, p);
  const bSpd = len(b.vx, b.vz);
  const notHands = !(p.hands && w.t < p.hands + 0.65);

  // Decisive 0.32s anti-scrum breakout: never let two players shuffle awkwardly over a trapped ball!
  // Respect w.claimUntil so a player who just cleanly won possession can complete their 1-step breakout first.
  const [nearOpp, oppBallDist] = nearest(w, 1 - p.s, b);
  if (notHands && w.t >= (w.claimUntil || 0) && rBall < 0.98 && bSpd < 1.85 && b.y < 0.38 && nearOpp && oppBallDist < 1.28) {
    if (!p.scrumSince) p.scrumSince = w.t;
    if (w.t - p.scrumSince >= 0.32) {
      const pPow = p.strength + p.dribble * 0.65 + p.energy * 2.8 + w.rand() * 3.4;
      const oPow = nearOpp.strength + nearOpp.press * 0.72 + nearOpp.energy * 2.8 + w.rand() * 3.4;
      p.scrumSince = 0;
      if (pPow >= oPow) {
        // Carrier wins physical duel: shrugs opponent off and bursts into open space!
        nearOpp.lock = w.t + 0.34;
        nearOpp.ready = w.t + 0.54;
        nearOpp.tryAt = w.t + 0.80;
        note(w, 'stagger', nearOpp, { from: p.id });
        reposition(w, p, b, nearOpp);
        return;
      }
      // Defender wins physical duel: cleanly pokes ball 4–6.5m out of the tangle into a real second-ball contest!
      const clearDirX = dir(w, nearOpp.s) * 0.72 + (b.x - p.x) * 0.65;
      const clearDirZ = (b.z < 34 ? -1 : 1) * (0.55 + w.rand() * 0.75) + (w.rand() - 0.5) * 0.8;
      const pokeSpd = 7.4 + w.rand() * 3.2;
      strike(b, b.x + clearDirX * 6, b.z + clearDirZ * 6, pokeSpd, 0.34 + w.rand() * 0.35);
      if (w.teamStats?.[nearOpp.s]) w.teamStats[nearOpp.s].tacklesWon++;
      w.own = null; w.last = nearOpp; w.off = null;
      p.pending = null; p.idea = null; p.lock = w.t + 0.36; p.ready = w.t + 0.58;
      nearOpp.lock = w.t + 0.16; nearOpp.ready = w.t + 0.32; nearOpp.tryAt = w.t + 0.68;
      note(w, 'stagger', p, { from: nearOpp.id });
      const pokeHit = note(w, 'poke', nearOpp, { victim: p.id, scrum: true });
      w.flight = { type: 'poke', from: nearOpp.id, s: nearOpp.s, time: w.t, ignore: w.t + 0.34, hit: pokeHit };
      return;
    }
  } else {
    p.scrumSince = 0;
  }

  // Solo stalled ball breakout (0.62s instead of awkward 1.18s freeze)
  if (w.t - (p.lastContact ?? p.since) > 0.62 && rBall <= 0.78 && bSpd < 0.68 && b.y < 0.35 && notHands) {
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
        const rawDelay = (fast ? 0.12 : 0.19) + scan + orderSpeedup + formSpeedup + (fast ? 0.022 : 0.03) * (10 - p.control) + 0.030 * Math.abs(wrap(bearing(chosen.x - p.x, chosen.z - p.z) - p.yaw));
        const inBoxZone = (105 - depth(w, p.s, p.x)) <= 19 && Math.abs(p.z - 34) <= 20.16;
        const aceQuick = (chosen.type === 'shot' && p.aceSkill === 'poacher' && inBoxZone) ? 0.68
          : (chosen.type === 'shot' && p.aceSkill === 'long_shot' && !inBoxZone) ? 0.76
          : (chosen.type === 'pass' && (p.aceSkill === 'through_pass' || p.aceSkill === 'whipped_cross')) ? 0.82
          : 1.0;
        const delay = Math.max(0.04, rawDelay * aceQuick);
        p.pending = { ...chosen, at: p.pending?.type === chosen.type ? w.t + Math.max(0.03, p.pending.at - w.t) : w.t + delay };
      } else p.pending = null;
    }
    p.next = w.t + 0.10 + 0.09 * w.rand();
  }
  const a = p.idea, r = gap(b, p);
  if (p.pending) {
    p.faceUntil = w.t + 0.1; p.face = bearing(a.x - p.x, a.z - p.z);
    if (r < 0.77 && len(b.vx, b.vz) > 0.92 && oppBallDist < 2.2 && w.t < p.pending.at) {
      const keep = w.t - p.since < 0.35 ? 0.61 : 0.22;
      b.vx *= keep; b.vz *= keep; p.lastContact = w.t; note(w, 'cushion', p);
    }
    const range = Math.max(0.1, gap(b, a)), fx = (a.x - b.x) / range, fz = (a.z - b.z) / range;
    const forward = (b.x - p.x) * fx + (b.z - p.z) * fz;
    const side = (b.x - p.x) * fz - (b.z - p.z) * fx;
    const close = r < 1.02;
    const lead = close ? 0.14 : 0.34;
    // Step cleanly to authentic striking distance (~0.38m behind ball) to eliminate air-gap kicking in slow-mo!
    target(p, b.x + b.vx * lead - 0.38 * fx, b.z + b.vz * lead - 0.38 * fz, close ? 4.4 : 8.7, 'windup');
    const maxKickReach = w.t > p.pending.at + 0.14 ? 0.79 : 0.69;
    const aligned = r <= maxKickReach && forward > 0.12 && Math.abs(side) < 0.66 && Math.abs(wrap(bearing(fx, fz) - p.yaw)) < 0.88;
    if (w.t >= p.pending.at && aligned) {
      if (p.pending.type === 'pass' && p.i && w.t - p.since < 2.7 && !stepClear(w, p, p.pending)) {
        const f = nearest(w, 1 - p.s, p)[0];
        p.idea = { type: 'shield', x: p.x + (p.x - f.x) * 1.6, z: p.z + (p.z - f.z) * 1.6, pace: 2.85 };
        p.pending = null; p.next = w.t + 0.24; p.faceUntil = 0;
      } else release(w, p, p.pending);
    } else if (w.t > p.pending.at + 0.32 && !aligned) { p.pending = null; p.next = w.t; p.idea = null; }
  } else if (a) {
    const v = a.pace || 4;
    const isShield = a.type === 'shield';
    if (isShield && nearOpp && gap(p, nearOpp) < 2.8) {
      // Authentic body shielding: put back/hip between defender and ball, tuck ball on far side!
      const awayX = p.x - nearOpp.x, awayZ = p.z - nearOpp.z;
      const al = Math.max(0.05, len(awayX, awayZ));
      const ux = awayX / al, uz = awayZ / al;
      p.face = bearing(ux, uz);
      p.faceUntil = w.t + 0.22;
      if (r >= 0.76) target(p, b.x + b.vx * 0.45, b.z + b.vz * 0.45, 7.6, 'pursue');
      else target(p, clamp(p.x + ux * 1.4, 0.5, 104.5), clamp(p.z + uz * 1.4, 0.5, 67.5), 2.5, 'shield');
      if (r < 0.76 && w.t >= p.touch && b.y < 0.35) {
        const tx = clamp(p.x + ux * 0.54, 0.4, 104.6), tz = clamp(p.z + uz * 0.54, 0.4, 67.6);
        strike(b, tx, tz, clamp(gap(b, { x: tx, z: tz }) / 0.22 + 0.4, 0.8, 3.6));
        p.lastContact = w.t; p.touch = w.t + 0.24;
        note(w, 'drive', p, { shield: true });
      }
    } else {
      if (r >= 0.76) target(p, b.x + b.vx * 0.55, b.z + b.vz * 0.55, 8.95, 'pursue');
      else target(p, a.x, a.z, v, 'drive');
      if (r < 0.76 && w.t >= p.touch && b.y < 0.35) {
        const speed = len(p.vx, p.vz);
        // Speed-adaptive big sprint touches in genuine open space vs tight close control in traffic!
        const bigTouch = clamp((speed - 4.95) / 2.6, 0, 1) * clamp((oppBallDist - 2.9) / 3.4, 0, 1);
        const dt = 0.19 + 0.016 * speed + bigTouch * 0.13;
        const scale = 1 / Math.max(0.05, gap(a, p)), ux = (a.x - p.x) * scale, uz = (a.z - p.z) * scale;
        const lead = 0.51 + 0.026 * speed + bigTouch * (0.58 + 0.028 * p.dribble);
        const pace = Math.min(v, speed + 0.45, topSpeed(p));
        const x = clamp(p.x + (p.vx * 0.76 + ux * pace * 0.24) * dt + ux * lead, 0.5, 104.5);
        const z = clamp(p.z + (p.vz * 0.76 + uz * pace * 0.24) * dt + uz * lead, 0.5, 67.5);
        const drive = clamp(gap(b, { x, z }) / dt + 0.23, 0, 9.6);
        strike(b, x, z, drive); p.lastContact = w.t; p.touch = w.t + dt;
        if (bigTouch > 0.18) p.graceUntil = Math.max(p.graceUntil || 0, w.t + dt + 0.22);
        if (w.teamStats?.[p.s]) w.teamStats[p.s].carries++;
        note(w, 'drive', p, { foot: p.foot, bigTouch: bigTouch > 0.35 });
      }
    }
  } else target(p, b.x + b.vx * 0.22, b.z + b.vz * 0.22, Math.max(4.4, len(p.vx, p.vz)), 'receive');
}
