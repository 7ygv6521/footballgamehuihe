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

export function passVisionProfile(p) {
  const isPassAce = p.aceSkill === 'through_pass' || p.aceSkill === 'whipped_cross' || p.aceSkill === 'set_piece';
  const mentalTerm = 0.35 * ((p.mental || 5.5) - 5.5);
  const formTerm = 0.32 * clamp(p.formTier || 0, -2, 2);
  const skill = (p.pass || 5) + mentalTerm + formTerm + (isPassAce ? 2.2 : 0);
  if (skill >= 7.85) {
    // Tier 1: Premier League Playmaker / Elite passer (quick head-up scan, composed rhythm, crisp delivery & low hesitation)
    return {
      tier: 'elite',
      skill,
      coneClear: 1.72,       // ~98 deg half-angle peripheral awareness
      conePenPerRad: 1.20,
      trapBeat: 0.08,
      scanBase: 0.15,
      turnDelayScale: 0.09,
      hesitateProb: 0.15,    // Occasional deliberate pause/disguise look
      leadSkill: 0.90,
      leadJitter: 0.07,
      blockWeight: 9.8,
      passErrMult: 0.48,
      passSpeedMult: 1.03,
      weightJitter: 0.028,
      oneTouchCone: 1.38,
      oneTouchMult: 0.78,
    };
  }
  if (skill >= 5.65) {
    // Tier 2: Regular pro (reliable routine ground passes, visibly slows to scan, realistic pressure sensitivity)
    return {
      tier: 'regular',
      skill,
      coneClear: 1.36,       // ~78 deg natural forward FOV
      conePenPerRad: 2.45,
      trapBeat: 0.16,
      scanBase: 0.27,
      turnDelayScale: 0.16,
      hesitateProb: 0.28,
      leadSkill: 0.78,
      leadJitter: 0.13,
      blockWeight: 8.6,
      passErrMult: 1.05,
      passSpeedMult: 1.00,
      weightJitter: 0.068,
      oneTouchCone: 1.10,
      oneTouchMult: 0.42,
    };
  }
  // Tier 3: Championship / Physical stopper (clean on calm short passes, noticeably slower to scan & sprays under pressure or range!)
  return {
    tier: 'rough',
    skill,
    coneClear: 1.14,         // ~65 deg narrower vision
    conePenPerRad: 3.25,
    trapBeat: 0.25,
    scanBase: 0.43,
    turnDelayScale: 0.24,
    hesitateProb: 0.42,
    leadSkill: 0.54,
    leadJitter: 0.26,
    blockWeight: 5.4,
    passErrMult: 1.95,
    passSpeedMult: 0.95,
    weightJitter: 0.145,
    oneTouchCone: 0.90,
    oneTouchMult: 0.14,
  };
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
    w.lastPassBy[p.s] = { uid: w.flight.fromUid, num: w.flight.fromNum, name: w.flight.fromName || w.names[w.flight.from] || '', toUid: p.uid, toId: p.id, t: w.t };
  } else if (turnover) {
    w.lastPassBy[1 - p.s] = null;
    if (w.counterWindowUntil) w.counterWindowUntil[p.s] = w.t + 6.0;
    if (w.teamStats?.[p.s] && depth(w, p.s, p.x) > 56) w.teamStats[p.s].highRegains++;
    // Instant attacking transition burst + immediate defensive reaction on own-half turnovers!
    const ownHalfLoss = depth(w, 1 - p.s, p.x) < 42;
    wakeTeam(w, p.s, 0.025);
    wakeTeam(w, 1 - p.s, ownHalfLoss ? 0.015 : 0.025);
  }
  const vp = passVisionProfile(p);
  w.deflected = null; w.own = p; w.last = p; w.flight = null; p.since = w.t;
  p.lastContact = w.t; p.pending = null; p.idea = null; p.scrumSince = 0; p.trapYaw = p.yaw; p.scannedThisPoss = false;
  p.aceAssistUntil = friendlyAcePass ? (w.t + 3.8) : 0;

  let isHeavy = false;
  if (!p.i && ctx.catchHands) {
    // Goalkeeper clean catch into gloves
    b.vx = 0; b.vz = 0; b.vy = 0; b.spinY = 0; b.spinTop = 0;
    p.touch = w.t + 0.14;
    p.graceUntil = w.t + 0.20;
    w.claimUntil = w.t + 0.28;
    p.next = w.t + 0.08;
  } else if (ctx.fromTackle && ctx.loser) {
    // Decisive tackle win: guide ball cleanly into the tackler's stride and complete a 2-step breakout before scanning!
    const dTeam = dir(w, p.s);
    const pSpd = len(p.vx, p.vz);
    const vxDir = pSpd > 0.6 ? p.vx / pSpd : dTeam;
    const vzDir = pSpd > 0.6 ? p.vz / pSpd : (34 - p.z) * 0.03;
    // Slight lateral sidestep away from beaten opponent while preserving forward stride momentum
    const awayZ = Math.sign((p.z - ctx.loser.z) || (34 - p.z) || 1);
    let pushX = vxDir * 0.65 + dTeam * 0.45;
    let pushZ = vzDir * 0.65 + awayZ * 0.30;
    const pl = Math.max(0.01, len(pushX, pushZ));
    pushX /= pl; pushZ /= pl;
    const pushSpd = clamp(2.4 + pSpd * 0.36, 2.4, 3.9);
    b.vx = pushX * pushSpd;
    b.vz = pushZ * pushSpd;
    b.vy = 0; b.spinY = 0; b.spinTop = 0;
    p.touch = w.t + 0.24;
    p.graceUntil = w.t + 0.68;
    w.claimUntil = Math.max(w.claimUntil || 0, w.t + 0.88);
    p.next = w.t + 0.36 + w.rand() * 0.06;
    p.face = bearing(pushX, pushZ);
    p.faceUntil = w.t + 0.22;
    const driveX = clamp(b.x + pushX * 4.2, 0.6, 104.4);
    const driveZ = clamp(b.z + pushZ * 4.2, 0.6, 67.4);
    const drivePace = clamp(Math.max(pSpd, pushSpd + 2.6), 5.6, 7.8);
    p.idea = { type: 'carry', x: driveX, z: driveZ, pace: drivePace };
    target(p, driveX, driveZ, drivePace, 'drive');
  } else {
    // Authentic Pro First Touch: crisp directional cushion into feet/stride; heavy touches only on genuinely fast, aerial, or tightly pressured deliveries!
    const [opp, oppDist] = nearest(w, 1 - p.s, p);
    const pSpd = len(p.vx, p.vz);
    const dTeam = dir(w, p.s);
    const formBoost = 0.038 * clamp(p.formTier || 0, -2, 2);
    const aceTouchBoost = (friendlyAcePass ? 0.12 : 0) + (p.aceSkill === 'poacher' && depth(w, p.s, p.x) > 80 ? 0.10 : 0);
    const qTouch = clamp(
      0.50 + 0.066 * p.control + formBoost + aceTouchBoost
      - 0.018 * Math.max(0, inV - 10.5)
      - (inY > 0.52 ? 0.16 : inY > 0.32 ? 0.06 : 0)
      - (oppDist < 2.4 ? 0.09 : 0),
      0.16, 0.98
    );
    const hardBall = inV > 15.2 || inY > 0.54 || (oppDist < 2.3 && inV > 9.5);
    isHeavy = !friendlyAcePass && hardBall && w.rand() > clamp(qTouch + 0.13, 0.28, 0.968);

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

    if (inV > 3.0 || inY > 0.30) {
      const keepMom = isHeavy
        ? clamp(0.28 + (1 - qTouch) * 0.18, 0.26, 0.44)
        : clamp(0.07 + (1 - qTouch) * 0.08, 0.06, 0.16);
      // Match clean cushion to runner velocity: stationary players trap tightly at feet (0.75-1.5m/s),
      // while sprinting receivers guide the ball smoothly into their stride instead of running past a stopped ball!
      const leadSpd = isHeavy
        ? clamp(3.4 + pSpd * 0.42 + (1 - qTouch) * 1.9 + w.rand() * 0.6, 3.4, 6.2)
        : clamp(0.75 + pSpd * 0.78 + (inV > 15 ? 0.35 : 0.08), 0.75, 6.2);
      const jitter = isHeavy ? (w.rand() - 0.5) * 1.25 : (w.rand() - 0.5) * 0.20;
      let outVx = inVx * keepMom + dirX * leadSpd * (1 - keepMom * 0.65) - dirZ * jitter;
      let outVz = inVz * keepMom + dirZ * leadSpd * (1 - keepMom * 0.65) + dirX * jitter;
      const outSpd = len(outVx, outVz);
      const maxOut = isHeavy ? 6.2 : clamp(1.48 + pSpd * 0.88, 1.55, 6.8);
      if (outSpd > maxOut) { outVx *= maxOut / outSpd; outVz *= maxOut / outSpd; }
      b.vx = outVx;
      b.vz = outVz;
      // Gentle natural turf hop when cushioning a dropping aerial ball (no 1-frame dead glue!)
      b.vy = inY > 0.40
        ? clamp((isHeavy ? 0.72 : 0.36) + inY * (isHeavy ? 0.52 : 0.34) * (1.2 - qTouch * 0.45), 0.32, isHeavy ? 1.55 : 0.98)
        : (isHeavy ? 0.26 : 0);
      b.spinY *= 0.22;
      b.spinTop *= 0.22;
      p.touch = w.t + (isHeavy ? 0.26 : 0.16);
      p.graceUntil = w.t + (isHeavy ? 0.56 : 0.48);
      w.claimUntil = Math.max(w.claimUntil || 0, w.t + (turnover ? 0.90 : isHeavy ? 0.18 : oppDist < 1.5 ? 0.44 : 0.26));
    } else {
      // Slow rolling / loose ball recovery: steer smoothly away from any close opponent
      const recSpd = clamp(0.75 + pSpd * 0.56, 0.75, 2.9);
      b.vx = dirX * recSpd;
      b.vz = dirZ * recSpd;
      b.vy = 0; b.spinY = 0; b.spinTop = 0;
      p.touch = w.t + 0.15;
      p.graceUntil = w.t + 0.48;
      w.claimUntil = Math.max(w.claimUntil || 0, w.t + (turnover ? 0.90 : oppDist < 1.5 ? 0.44 : 0.26));
    }
    // Tier-based post-trap control/settle beat before lifting head to pick a pass (elite pre-scans; rough settles slower!)
    const curDTrap = depth(w, p.s, p.x);
    const inOppBoxNow = curDTrap >= 88.5 && Math.abs(p.z - 34) <= 20.16;
    const aceShootReady = (p.aceSkill === 'poacher' && curDTrap >= 88.0) || (p.aceSkill === 'long_shot' && curDTrap > 68 && oppDist > 2.2) || (friendlyAcePass && curDTrap > 64);
    const trapScale = aceShootReady ? 0.16 : friendlyAcePass ? 0.30 : inOppBoxNow ? 0.10 : curDTrap > 64 ? 0.28 : (oppDist < 2.8 ? 0.85 : 1.32);
    p.next = w.t + (vp.trapBeat + (isHeavy ? 0.13 : 0)) * trapScale + w.rand() * 0.045;
    if (!isHeavy) p.graceUntil = Math.max(p.graceUntil, p.next + 0.18);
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
  const tactObey = obey >= 0.76 ? obey : clamp((obey - 0.56) * 0.35, 0, 0.08);
  const oppOrder = w.orders?.[1 - p.s] || 'balanced';
  const indWeight = clamp(1.32 - 0.32 * obey, 0.72, 1.38); // Maverick players lean harder on personal preferences
  const inCounter = order === 'counter' && w.t < (w.counterWindowUntil?.[p.s] || 0);
  const invertedSide = p.foot * Math.sign(p.z - 34 || 1) * d > 0;
  const vp = passVisionProfile(p);
  const facingGoalCos = cosine(wrap(bearing(goal.x - p.x, 34 - p.z) - p.yaw));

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
    if (order === 'wing' && d * (x - p.x) > 1.5 && zNew > 13 && D < 86) carryOrderBias += 2.25 * tactObey;
    if (order === 'possession' && pressure > 2.4) carryOrderBias += 1.05 * tactObey;
    if (inCounter && d * (x - p.x) > 2.2) carryOrderBias += 2.25 * tactObey;
    if (order === 'defend' && D < 38) carryOrderBias -= 1.65 * tactObey;
    if (targetWingSign !== 0) {
      if (Math.sign(z - 34) === targetWingSign && zNew > 9.5) carryOrderBias += 2.30 * tactObey;
      else if (Math.sign(z - 34) === -targetWingSign && zNew > 11) carryOrderBias -= 1.35 * tactObey;
    } else if (focusLane === 'center') {
      carryOrderBias += (zNew < 13.5 ? 1.85 : -0.95) * tactObey;
    }
    // Strong-foot cut-in vs touchline drive near final third
    if (D > 68 && u > 12) {
      if (invertedSide && zNew < u && order !== 'wing') carryOrderBias += 0.95;
      else if ((!invertedSide || order === 'wing') && zNew >= u) carryOrderBias += 0.70;
    }

    // Team-combination balance: average players pass crisply after 1-2 touches instead of solo-dribbling 40m;
    // elite dribblers (dribble >= 7 / xBall > 0) and genuine open-field counters still drive boldly 1v1!
    const starDribBonus = Math.max(0, p.dribble - 6.0) * 0.52 + (p.pref.xBall > 0 ? p.pref.xBall * 0.75 * indWeight : p.pref.xBall * 0.55 * indWeight);
    const openRunBonus = (room > 2.6 && D >= 30 && D <= 88 && d * (x - p.x) > 1.5) ? 1.75 : (room > 4.2 && D > 26 && D < 84) ? 0.80 : 0;
    // Drive boldly into playable penalty-box space (tighter requirement against a packed low-block defend bus!)
    const minBoxRoom = oppOrder === 'defend' ? 1.28 : 1.00;
    const stepIntoBox = D >= 65 && D < 95.8 && d * (x - p.x) > 0.60 && zNew < 21.5 && room > minBoxRoom;
    const oppBoxDriveScale = oppOrder === 'defend' ? 0.56 : oppOrder === 'attack' ? 1.32 : 1.0;
    const boxDriveBonus = (stepIntoBox ? 19.2
      : (D > 55 && D < 96 && d * (x - p.x) > 0.70 && room > (minBoxRoom + 0.20) && zNew < 21.5) ? 11.0
      : 0) * oppBoxDriveScale;
    const carryDecay = ((fastMode ? 1.32 : 0.88) * carryTime + 0.74 * Math.max(0, carryTime - 1.50)) * (D > 66 ? 0.68 : 1.0);
    const inFinalDrive = D > 66 && d * (x - p.x) > 0.7 && zNew < 21.0 && room > 1.15;
    const wallPen = (2.8 * Math.max(0, 2.4 - room) + (room < 3.4 && D < 84 ? 0.85 : 0)) * (inFinalDrive ? 0.56 : 1.0);
    const merit = 1.05 + Math.min(4.7, room) * 0.98 + cosine(turn) * 3.2 - wallPen
      + 0.66 + starDribBonus + openRunBonus + boxDriveBonus - carryDecay - 1.40 * Math.max(0, 3.1 - pressure) + (deep && !inBox ? -3 : 0)
      + 0.15 * (p.dribble - 5) + carryOrderBias + (p.i === 0 ? -14 : 0);
    const paceAdd = (inCounter ? 0.85 : order === 'attack' ? 0.35 : order === 'possession' ? -0.20 : 0);
    offer('carry', x, z, merit, { pace: clamp((D < 32 ? 5.1 : D < 58 ? 5.95 : 6.50) + 0.44 * room + 0.11 * p.carry + paceAdd, 4.9, 8.45) });
  }
  if (p.i && pressure < 2.3 && carryTime < 0.85) {
    const f = nearest(w, 1 - p.s, p)[0], a = bearing(p.z - f.z, p.x - f.x);
    const shieldBonus = order === 'possession' ? 1.65 * obey : 0;
    offer('shield', clamp(p.x + cosine(a) * 1.8, 0.3, 104.7), clamp(p.z + sine(a) * 1.8, 0.3, 67.7), 5.5 + shieldBonus - carryTime * 3, { pace: 2.4 });
  }
  if (deep && !inBox && pressure > 3) offer('hold', p.x - d * 1.8, p.z + (34 - p.z) * 0.08, 9 - carryTime * 0.5, { pace: 1.25 });

  // Scan awareness widens gradually as carrier holds the ball and looks around
  const scanOpen = clamp((carryTime - 0.42) * 0.46, 0, 0.45);
  const effCone = vp.coneClear + scanOpen;

  for (const q of w.teams[p.s]) {
    const gkMaxD = order === 'possession' ? 50 : order === 'defend' ? 42 : 45;
    if (p === q || q.out || (!q.i && D > gkMaxD)) continue;
    const length = gap(p, q);
    if (length < 3.2 || length > (inCounter ? 58 : 48)) continue;
    const foot = depth(w, p.s, q.x);
    if (foot > line + 0.08) continue;
    const eta = clamp(length / (8.4 + length * 0.34), 0.25, 2.15);
    // Imperfect human movement lead scaled by passer tier (rough passers misjudge runner pace!)
    const leadMult = vp.leadSkill * (1 + (w.rand() - 0.5) * vp.leadJitter);
    const highLineLead = (oppOrder === 'attack' && q.job === 'break' && foot > 44 && foot < 86 && q.vx * d > 1.5) ? d * 3.8 : 0;
    const x = clamp(q.x + q.vx * eta * leadMult + highLineLead, 0.9, 104.1), z = clamp(q.z + q.vz * eta * leadMult, 1.1, 66.9);
    const progress = d * (x - p.x), left = Math.abs(34 - z), slot = depth(w, p.s, x) > 81.5 && left < 19.0;
    const inBoxPass = depth(w, p.s, x) > 87.2 && left < 19.5;
    const crossThreshU = order === 'wing' ? 8.5 : 11.5;
    const crossThreshD = order === 'wing' ? 54 : 66;
    const cross = u > crossThreshU && D > crossThreshD && slot;
    let block = 0, space = 12, gkCloseBlock = false;
    const ballPath = { x, z };
    for (const f of opposing) {
      if (f.out) continue;
      const [t, h] = aimLine(w.ball, ballPath, f);
      const available = Math.max(0, t * eta - 0.15);
      const cover = len(f.x + f.vx * Math.min(0.34, available) - p.x - (x - p.x) * t, f.z + f.vz * Math.min(0.34, available) - p.z - (z - p.z) * t);
      if (t > 0 && h < 0.79) block = Math.max(block, clamp(1.3 - h * 0.7));
      if (t > 0.04 && t < 1) block = Math.max(block, clamp(1 - (cover - 0.55) / (0.85 + 4.7 * available)));
      if (t > 0.03 && t < 0.96) block = Math.max(block, clamp(1 - h / (1.04 + eta * t * 1.6)));
      if (!p.i && t > 0.01 && t < 0.88 && gap(p, f) < 10.8 && h < 2.8) gkCloseBlock = true;
      space = Math.min(space, gap(f, ballPath));
    }
    // Never risk a suicidal back-pass to GK if lane is blocked or GK is closely pressed!
    if (!q.i && (block > 0.14 || space < 4.5)) continue;
    // GK never drills a low ground ball straight through a pressing opponent standing in front — lift over or pick open lane!
    if (!p.i && gkCloseBlock && length < 16) continue;
    const loft = (cross && length > 11) || (!p.i && gkCloseBlock) || (length > 23 && block > 0.18) || (inCounter && length > 22 && progress > 14);

    // Human FOV Vision Cone: strongly prefer visible targets; wingers & playmakers know box landmarks on crosses/cutbacks!
    const targetAng = Math.abs(wrap(bearing(x - p.x, z - p.z) - p.yaw));
    const blindExcess = Math.max(0, targetAng - effCone);
    const boxSightMult = (cross || inBoxPass || (slot && D > 70)) ? 0.48 : 1.0;
    const visionPen = p.i === 0 ? 0
      : (blindExcess * vp.conePenPerRad + (targetAng > 2.05 ? (targetAng - 2.05) * 1.45 : 0)) * boxSightMult;

    // Focus Lane directional thinking (strongly felt when obeyed, visibly diluted by low-obedience mavericks!)
    const targetSideSign = Math.sign(z - 34);
    let laneBonus = 0;
    if (focusLane === 'center') {
      laneBonus = (left < 13.5 ? 4.4 : left > 18.0 ? -2.6 : -0.4) * tactObey;
    } else if (targetWingSign !== 0 && !inBoxPass) {
      if (targetSideSign === targetWingSign && left > 9.5) {
        const shiftToFocus = (Math.sign(p.z - 34) !== targetWingSign || u <= 11) ? 1.55 : 0;
        laneBonus = (5.6 + shiftToFocus) * tactObey;
      } else if (targetSideSign === -targetWingSign && left > 9.5) {
        laneBonus = -3.4 * tactObey;
      } else if (left <= 9.5) {
        laneBonus = -0.85 * tactObey;
      }
    }

    // 5 Real Tactical Orders pass-decision profiles (scaled cleanly by obedience!)
    let orderBonus = 0;
    let longPenaltyMult = 1.0;
    if (order === 'attack') {
      orderBonus += 0.12 * clamp(progress, -10, 24) * tactObey;
      if (progress < -4 && D > 42) orderBonus -= 1.65 * tactObey;
    } else if (order === 'possession') {
      if (length <= 18 && block < 0.22) orderBonus += 5.10 * tactObey;
      if (length > 24) orderBonus -= 4.65 * tactObey;
      if (left < 13.0) orderBonus += 1.95 * tactObey; // Possession works through central & half-space triangles
      else if (left > 17.5) orderBonus -= 1.35 * tactObey;
      if (progress <= 2 && D < 58 && pressure < 4.4 && block < 0.18) orderBonus += 1.65 * tactObey; // Calm recycling in build-up, not sterile midfield stalling
      if (D >= 52 && progress > 4 && length <= 18 && block < 0.22) orderBonus += 3.15 * tactObey; // Progressive short tiki-taka combinations into final third!
      if (D > 60 && slot && !cross) orderBonus += 5.8 * tactObey; // Ground central/half-space penetration!
      if (cross) orderBonus -= 8.4 * tactObey; // Possession works through the box instead of pumping crosses
      if (D > 58 && progress > 4 && block < 0.20) orderBonus += 0.14 * progress * tactObey;
      if (p.i === 0 && length <= 24) orderBonus += 4.6; // GK builds short from back
      longPenaltyMult = 1.75;
    } else if (order === 'wing') {
      if (D < 82 && left > 13.5) orderBonus += 4.35 * tactObey;
      if (D < 80 && Math.abs(z - p.z) > 17 && left > 14.0) orderBonus += 3.45 * tactObey; // Switch of play to flank
      if (u > 11 && progress > 4 && block < 0.25) orderBonus += 0.12 * progress * tactObey;
      if (cross) orderBonus += 9.8 * tactObey;
      if (u > 10.5 && slot) orderBonus += 4.4 * tactObey; // Cutback / early cross into danger zone
    } else if (order === 'counter') {
      if (inCounter) {
        if (progress > 10 && block < 0.36) orderBonus += 5.75 * tactObey;
        if (progress > 18 && foot > 56 && block < 0.34) orderBonus += 3.55 * tactObey;
        if (block > 0.34 && D < 48) orderBonus -= 2.0 * tactObey;
        longPenaltyMult = 0.42;
      } else {
        orderBonus += 0.085 * clamp(progress, -6, 22) * tactObey;
        if (D < 42 && block > 0.18) orderBonus -= 2.4 * tactObey;
      }
    } else if (order === 'defend') {
      if (D < 48 && block > 0.10) orderBonus -= 5.2 * tactObey;
      if (D < 64 && progress > 15) orderBonus += 4.85 * tactObey; // Direct vertical relief out of own half
      if (progress < 6 && D < 60) orderBonus -= 4.40 * tactObey; // Low block clears/plays direct instead of risky own-half tiki-taka
      longPenaltyMult = D < 60 ? 0.42 : 0.85;
    }
    // Crisp ground passes beating an opposing high-press line into open midfield/behind space!
    if (oppOrder === 'attack' && !loft && progress > 6 && block < 0.22 && space > 2.6) {
      orderBonus += foot > 48 ? 5.2 : 3.2;
    }

    // Authentic Pass Mix: balance crisp vertical progression with lateral switches, patient recycling & CB-to-GK safety valve!
    const progW = fastMode ? 0.210 : 0.17;
    const progressEff = !q.i ? Math.max(-5, progress) : progress;
    const latSpan = Math.abs(z - p.z);
    let switchBonus = 0;
    if (q.i && order !== 'defend' && block < 0.14 && space > 4.4) {
      // Wide switch of play into open weak-side space (attenuated when coach explicitly focuses the opposite wing!)
      if (latSpan > 14.5 && Math.abs(progress) < 16 && D > 24 && D < 84) {
        switchBonus += clamp((latSpan - 12.5) * 0.165, 1.05, 3.35) + (q.job === 'width' ? 1.65 : 0);
        if (targetWingSign !== 0 && targetSideSign === -targetWingSign) {
          switchBonus *= clamp(1.0 - 0.82 * tactObey, 0.14, 1.0);
        }
      } else if (progress >= -6 && progress <= 6 && length <= 22 && pressure < 4.5 && D < 74) {
        // Patient lateral/diagonal circulation to draw press out of shape
        switchBonus += 3.55;
      }
    }
    let gkResetBonus = 0;
    if (!q.i) {
      const underPress = pressure < 3.4 || facingGoalCos < 0.05;
      if (D < (order === 'possession' ? 46 : 38) && (underPress || order === 'possession')) {
        gkResetBonus = (underPress ? 2.9 : 1.3) + (pressure < 2.9 ? 2.0 : 0) + (facingGoalCos < 0.0 ? 1.8 : 0) + (p.back && underPress ? 1.2 : 0) + (order === 'possession' ? 1.3 : 0);
        if (p.prev === q.id && pressure > 2.2) gkResetBonus -= 5.8; // Avoid mindless GK-CB ping-pong
      } else {
        gkResetBonus = -2.8;
      }
    }

    const acePassBonus = 0;
    // Reward crisp combination passing in build-up, pocket link-up & box-matrix runners!
    const isBoxRunnerJob = q.job === 'near-post' || q.job === 'far-post' || q.job === 'cutback' || q.job === 'pin-cb' || q.job === 'channel-run' || q.job === 'back-post';
    const comboJobBonus = (q.job === 'give-and-go' ? 2.35
      : q.job === 'pocket' ? (order === 'defend' ? 0.55 : 2.95)
      : q.job === 'triangle' ? (order === 'defend' ? 0.25 : D < 78 ? 1.45 : 0.65)
      : (q.job === 'break' || q.job === 'overlap') ? 2.45
      : isBoxRunnerJob ? 6.40
      : 0) * (block < 0.36 ? 1 : 0.28);
    const cleanComboBonus = (q.i && order !== 'defend' && D < 78 && length <= 22 && block < 0.16 && space >= 3.0) ? 1.45 : 0;
    const bouncePen = p.prev === q.id && carryTime < 1.4 ? (q.job === 'give-and-go' ? -0.6 : -2.2) : 0;
    // Reward CLEAN crosses, playable in-box deliveries & vertical progression (tighter threshold vs packed low-block defend!)
    const laneOpen = oppOrder === 'defend' ? block < 0.30 : block < 0.43;
    const boxMinSpace = oppOrder === 'defend' ? 1.65 : 1.18;
    const oppBoxPassScale = oppOrder === 'defend' ? 0.60 : oppOrder === 'attack' ? 1.26 : 1.0;
    const boxEntryBonus = ((inBoxPass && laneOpen && space > boxMinSpace) ? (left < u ? 31.2 : 28.4)
      : (cross && block < (oppOrder === 'defend' ? 0.44 : 0.56)) ? 22.0
      : (slot && laneOpen && space > (boxMinSpace + 0.12)) ? (left < u ? 19.2 : 16.8)
      : (D >= 30 && D <= 82 && progress > 5.0 && block < 0.18 && space > 2.3 && order !== 'defend') ? 3.85
      : 0) * oppBoxPassScale;
    const possSafeMult = (order === 'possession' && D < 58 && !inBoxPass && !cross) ? 1.32 : 1.0;
    const blockWeightEff = (cross ? 3.2 : inBoxPass ? vp.blockWeight * 0.70 : (D > 66 && slot) ? vp.blockWeight * 0.76 : (loft ? 4.2 : vp.blockWeight)) * possSafeMult;
    const spacePen = cross
      ? Math.max(0, 0.9 - space) * 0.45
      : inBoxPass ? Math.max(0, 1.40 - space) * 0.52
      : slot ? Math.max(0, 1.70 - space) * 0.60
      : Math.max(0, 3.6 - space) * 1.36;
    const score = 2.95 + clamp(progressEff, -14, 25) * progW + 0.40 * Math.min(space, 8)
      - Math.max(0, length - 16) * (fastMode ? (cross ? 0.04 : 0.12) : 0.22) * longPenaltyMult - blockWeightEff * block
      - spacePen - visionPen
      + 0.72 * Math.max(0, 3.5 - pressure) - 0.38 * p.pref.xBall * indWeight + 0.58 * Math.min(4, carryTime) + 0.58 * Math.max(0, 2.8 - pressure)
      + boxEntryBonus + (p.i === 0 ? 7 : 0) + bouncePen + comboJobBonus + cleanComboBonus + switchBonus + gkResetBonus
      + 0.052 * p.pref.xRisk * indWeight * progress + 0.052 * p.pref.xWidth * indWeight * (left - u) + laneBonus + orderBonus + acePassBonus + 0.35 * w.rand();
    offer('pass', x, z, score, { to: q.id, loft, cross, counterPass: inCounter && progress > 10 });
  }

  if (range < (fastMode ? 33 : 27) && g > 0.3) {
    let congestion = 0;
    const laneDiv = oppOrder === 'defend' ? 1.76 : oppOrder === 'counter' ? 1.52 : 1.42;
    for (const f of opposing) if (!f.out && f.i) {
      const [t, h] = aimLine(p, goal, f);
      if (t > 0 && t < 1) {
        congestion += Math.max(0, 1 - h / laneDiv);
      }
    }
    if (oppOrder === 'defend') congestion += (range > 16.5 ? 1.15 : 0.70);
    else if (oppOrder === 'counter' && range > 19.0) congestion += 0.16;
    else if (oppOrder === 'attack') congestion *= 0.15;
    const oppOrderShot = oppOrder === 'defend' ? (congestion >= 0.92 ? -14.5 : -6.80) : oppOrder === 'attack' ? 24.0 : 0;
    const oppTempoMult = oppOrder === 'defend' ? 0.70 : oppOrder === 'attack' ? 1.58 : 1.0;
    const orderShot = order === 'attack' ? 0.65 * tactObey
      : order === 'possession' ? (range < 20.5 ? 6.80 * tactObey : range < 23.0 ? 3.10 * tactObey : -0.35 * tactObey)
      : order === 'counter' ? (inCounter ? 2.65 * tactObey : 1.25)
      : order === 'defend' ? -0.15 * tactObey
      : order === 'wing' ? (range < 21.0 ? 3.20 * tactObey : 0.75)
      : 0;
    const fastTempo = w.options?.tempoBoost || 0;
    const formShot = 0.32 * clamp(p.formTier || 0, -2, 2);
    const footShot = (invertedSide && u > 5) ? 0.65 : 0;
    const inOppBoxVal = (105 - D) <= 16.5 && u <= 20.16;
    const clearBoxShot = inOppBoxVal && (oppOrder !== 'defend' || congestion < 0.92);
    const isLongAce = p.aceSkill === 'long_shot';
    const aceAssistNow = w.t < (p.aceAssistUntil || 0);
    const aceShotPref = (isLongAce && !inOppBoxVal && range <= 29.5 && congestion < 0.85 ? 3.80
      : p.aceSkill === 'poacher' && inOppBoxVal && u <= 14.0 && congestion < 1.05 ? 3.60
      : 0) + (aceAssistNow && (inOppBoxVal || range <= 18.5) && congestion < 1.05 ? 2.80 : 0);
    // Zone-weighted tempo & Box-Penetration Priority: feed open box runners first when inBox>=1, require clean lane vs low-block defend, instant finish inside 16.5m!
    const shotDrought = (w.teamStats?.[p.s]?.shots || 0) === 0 && w.t > 92 && inBox < 1 && range <= 22.5 && u <= 14.5 && congestion < (oppOrder === 'defend' ? 0.95 : 1.45);
    const maxDZoneCong = oppOrder === 'defend' ? 0.45 : oppOrder === 'attack' ? 2.25 : 1.24;
    const dZoneOpen = oppOrder === 'attack'
      ? (range <= 26.2 && u <= 16.8 && congestion < maxDZoneCong)
      : (inBox === 0 && range <= 20.2 && u <= 12.4 && congestion < maxDZoneCong);
    const boxFeedWait = (!inOppBoxVal && !isLongAce && inBox >= 1 && range > 16.8) ? -10.5 : 0;
    const droughtBonus = shotDrought ? 4.8 : 0;
    const zoneTempo = (clearBoxShot ? fastTempo * 4.70
      : inOppBoxVal ? 0
      : (dZoneOpen || shotDrought) ? fastTempo * 0.56
      : isLongAce ? fastTempo * 1.48
      : fastTempo * 0.08) * oppTempoMult;
    const longShotDet = (!isLongAce && !inOppBoxVal && range > 16.8)
      ? ((range - 16.8) * 0.78 + Math.max(0, range - 20.8) * 2.35 + congestion * 1.40) * (oppOrder === 'attack' ? 0.22 : 1.0)
      : 0;
    const boxUrgency = (clearBoxShot ? 116.0
      : inOppBoxVal ? 0
      : (dZoneOpen || shotDrought) ? 8.6
      : isLongAce ? 19.0
      : 0) * oppTempoMult;
    const score = 24.90 - (fastMode ? 0.28 : 0.48) * range - (fastMode ? 0.14 : 0.30) * u - (fastMode ? 0.52 : 2.3) * congestion - 2.4 * Math.max(0, u / Math.max(1, g) - 0.86)
      - longShotDet + boxUrgency + boxFeedWait + droughtBonus + oppOrderShot
      + 0.72 * p.pref.xFinish * indWeight + 0.45 * (p.shoot - 5) + orderShot + formShot + footShot + aceShotPref + zoneTempo;
    const cornerAim = w.teams[1 - p.s][0].z > 34 ? -1 : 1;
    const cornerOffset = (isLongAce || p.aceSkill === 'poacher' || aceAssistNow) ? 2.86 : (fastMode ? 2.34 : 2.04);
    offer('shot', goal.x, 34 + cornerAim * cornerOffset, score);
  }
  const defendClear = order === 'defend' && ((p.i && D < 36 && pressure < 3.2 && plan.score < 11.4) || (!p.i && plan.score < 10.0));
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
  const fromAceAssist = Boolean(a.aceAssist || w.t < (p.aceAssistUntil || 0));

  if (p.aceSkill === 'set_piece' && ['penalty', 'free', 'corner'].includes(a.restart)) {
    const label = a.restart === 'penalty' ? '点球主罚' : a.restart === 'corner' ? '精准角球' : shot ? '直接任意球' : '定位球传球';
    aceInfo = recordAceTrigger(w, p, 'set_piece', label);
    aceErrMult = shot ? 0.34 : 0.44;
    aceSpeedMult = shot ? 1.18 : 1.07;
    aceVyVarMult = 0.48;
    if (shot) gkMod = -0.38;
  } else if (shot && !a.restart && p.aceSkill === 'long_shot' && !inOppBox && dist <= 34) {
    aceInfo = recordAceTrigger(w, p, 'long_shot', '禁区外重炮');
    aceErrMult = 0.18;
    aceSpeedMult = 1.24;
    aceVyVarMult = 0.26;
    gkMod = -0.52;
  } else if (shot && !a.restart && p.aceSkill === 'poacher' && inOppBox) {
    aceInfo = recordAceTrigger(w, p, 'poacher', '禁区抢点');
    aceErrMult = 0.18;
    aceSpeedMult = 1.18;
    aceVyVarMult = 0.26;
    gkMod = -0.52;
  } else if (a.type === 'pass' && !a.restart && !loft && p.aceSkill === 'through_pass' && progressX >= 11) {
    aceInfo = recordAceTrigger(w, p, 'through_pass', '穿透直塞');
    aceErrMult = 0.34;
    aceSpeedMult = 1.06;
    slicePass = true;
  } else if (a.type === 'pass' && p.aceSkill === 'whipped_cross' && (a.cross || a.restart === 'corner' || (Math.abs(p.z - 34) > 15 && dist >= 22))) {
    aceInfo = recordAceTrigger(w, p, 'whipped_cross', a.cross || a.restart === 'corner' ? '精准弧线传中' : '大范围精准转移');
    aceErrMult = 0.40;
    aceSpeedMult = 1.08;
    slicePass = true;
  }
  if (shot && fromAceAssist) {
    aceErrMult *= 0.34;
    aceSpeedMult *= 1.08;
    aceVyVarMult *= 0.42;
    gkMod -= 0.42;
  }

  const isThrow = Boolean(a.throw);
  const isKickoff = a.restart === 'kickoff';
  const isCalmRestart = !shot && (a.restart === 'goalKick' || a.restart === 'free');
  const openPass = a.type === 'pass' && !a.restart && !isThrow;
  const vp = passVisionProfile(p);
  const passOppDist = openPass ? nearest(w, 1 - p.s, p)[1] : 99;
  const passTurnAng = openPass ? Math.abs(wrap(bearing(a.x - p.x, a.z - p.z) - p.yaw)) : 0;
  const holdDur = openPass ? (a.oneTouch ? 0 : +Math.max(0, w.t - (p.since ?? w.t)).toFixed(2)) : 0;
  let tierErrMult = openPass ? vp.passErrMult : 1.0;
  if (openPass && vp.tier === 'rough') {
    // Pro baseline: rough passers handle calm short passes reliably, but visibly spray under pressure, awkward angles, or long range!
    const stressed = passOppDist < 3.6 || dist > 14.5 || passTurnAng > 0.72;
    if (stressed) {
      tierErrMult *= 1.32 + (dist > 13 ? clamp((dist - 13) * 0.075, 0, 1.00) : 0) + (passTurnAng > 0.65 ? 0.35 : 0) + (passOppDist < 3.6 ? 0.45 : 0);
    } else {
      tierErrMult *= 0.72;
    }
  } else if (openPass && vp.tier === 'regular') {
    tierErrMult *= 1 + (passOppDist < 2.6 ? 0.16 : 0) + (passTurnAng > 0.85 ? 0.10 : 0) + (dist > 22 ? 0.14 : 0);
  }
  const restartErrMult = isKickoff ? 0.16 : isThrow ? 0.22 : isCalmRestart ? 0.42 : 1.0;
  const inBoxShotMult = (shot && inOppBox && !a.penalty) ? 0.76 : (shot && !a.penalty && dist <= 22 ? 0.94 : 1.0);
  let err = (shot ? (0.54 + 0.125 * (10 - p.shoot)) * (0.48 + dist / 22) * errScale * footShotMult * inBoxShotMult : (0.088 + 0.044 * (10 - p.pass)) * Math.min(1.80, dist / 18.5) * tierErrMult) * formErrMult * oneTouchErr * aceErrMult * restartErrMult;
  if (openPass && vp.tier === 'rough' && (dist > 14.5 || passTurnAng > 0.72 || passOppDist < 3.6)) {
    err = Math.max(err, 1.50 + 0.15 * Math.max(0, dist - 10.5));
  }
  const noise = () => w.rand() + w.rand() + w.rand() - 1.5;
  const formPassSpeed = !shot ? clamp(1 + 0.03 * formTier, 0.93, 1.07) : 1.0;
  const tierSpeedMult = openPass ? vp.passSpeedMult : 1.0;
  const weightVar = openPass ? clamp(1 + noise() * vp.weightJitter, 0.78, 1.20) : 1.0;
  let baseStrength;
  if (shot) {
    baseStrength = (fastMode ? 24.0 : 22.0) + p.shoot * (fastMode ? 0.74 : 0.68) + w.rand() * 2.4;
  } else if (isKickoff) {
    baseStrength = clamp(dist * 0.78 + 4.8, 8.6, 12.6);
  } else if (isThrow) {
    baseStrength = clamp(dist * 0.56 + 4.8, 7.2, 14.8);
  } else if (isCalmRestart && !loft && dist <= 22) {
    baseStrength = clamp(dist * 0.56 + 7.4, 10.2, 19.6) * formPassSpeed;
  } else if (!p.i && a.gkClearHigh) {
    // High wide-angle goalkeeper clearance over close striker: deliberate steep loft away from blocker!
    baseStrength = clamp(dist * 0.40 + 6.0, 15.5, 20.5) * formPassSpeed;
  } else if (a.cross && loft && !a.restart) {
    // Crisp whipped cross with pace into the 6-yard / penalty-spot zone (arrives at volley/header height!)
    baseStrength = clamp(dist * 0.60 + 5.8, 14.5, 25.5) * formPassSpeed * tierSpeedMult * weightVar;
  } else {
    // Pro distance-weighted turf pass: smooth, crisp build-up passes that settle comfortably into feet,
    // with sharper attacking zip on incisive final-third entries & through-balls!
    const curDPass = depth(w, p.s, p.x);
    const incisiveZip = (!loft && curDPass > 56 && progressX > 4) ? 2.15 : (!loft && progressX > 12) ? 1.15 : 0;
    baseStrength = (loft
      ? clamp(dist * 0.56 + 3.6, 12.6, 25.2)
      : clamp((fastMode ? 9.3 : 8.4) + dist * 0.50 + incisiveZip, 10.6, 26.5)
    ) * formPassSpeed * tierSpeedMult * weightVar;
  }
  const strength = clamp(baseStrength * aceSpeedMult, isKickoff || isThrow ? 7.6 : 10.0, shot ? 37.5 : 28.0);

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
      spinY = inswing * (p.aceSkill === 'set_piece' || p.aceSkill === 'whipped_cross' ? 9.2 : 6.4);
      spinTop = 2.2;
    } else if (a.cross || aceInfo?.aceId === 'whipped_cross') {
      const curlToGoal = (p.z < 34 ? -1 : 1) * d;
      spinY = curlToGoal * (aceInfo?.aceId === 'whipped_cross' ? 8.4 : 5.4);
      spinTop = aceInfo?.aceId === 'whipped_cross' ? 2.0 : 1.8;
    } else if (aceInfo?.aceId === 'through_pass') {
      spinY = footCurl * 4.2; // Subtle outside/inside-of-boot whip on killer through balls
    } else if (loft && dist > 20) {
      spinY = footCurl * 3.0;
      spinTop = 1.6;
    }
  }

  let vy;
  if (shot) {
    const speedLiftComp = aceSpeedMult > 1.05 ? clamp(1 / aceSpeedMult, 0.80, 1.0) : 1.0;
    vy = ((a.penalty ? 1.8 : fastMode ? 0.90 : 1.05) + dist * (fastMode ? 0.158 : 0.188)) * speedLiftComp + noise() * (fastMode ? 1.05 : 1.95) * errScale * formErrMult * aceVyVarMult * inBoxShotMult;
  } else if (isThrow) {
    // Low flat throw-in arc from 2.15m dropping to waist/feet (~0.50m) by 0.76*dist so stepping-in receivers trap cleanly instead of nodding!
    const tThrow = clamp((dist * 0.76) / Math.max(6.5, strength * 0.94), 0.28, 1.18);
    vy = clamp((0.50 - b.y + 4.905 * tThrow * tThrow) / tThrow, -2.0, 3.6);
  } else if (!p.i && a.gkClearHigh) {
    b.y = Math.max(b.y, 1.35);
    vy = clamp(dist / strength * 6.5, 13.5, 15.8);
  } else if (a.restart === 'corner') {
    const tCorn = clamp(dist / Math.max(12, strength * 0.94), 0.70, 1.65);
    vy = clamp(4.905 * tCorn * 0.90 + 0.75 / tCorn, 4.6, 7.6);
  } else if (a.cross && loft && !a.restart) {
    const tCross = clamp(dist / Math.max(10, strength * 0.94), 0.50, 1.45);
    vy = clamp(4.905 * tCross * 0.78 + 0.35 / tCross, 3.0, 5.6);
  } else {
    vy = loft ? clamp(dist / strength * 4.9 - 1, !p.i ? 6.8 : 3, 9.8) : 0;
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
  if (shot && w.lastShotAt) w.lastShotAt[p.s] = w.t;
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
    ...(openPass ? { passTier: vp.tier, hold: holdDur, oneTouch: !!a.oneTouch } : {}),
    ...(aceInfo ? { aceId: aceInfo.aceId, aceName: aceInfo.aceName } : {}),
  });
  w.flight = {
    type: a.type, from: p.id, fromUid: p.uid, fromNum: p.num, fromName: p.name, s: p.s, to: a.to || 0, time: w.t, hit, loft, ignore: w.t + 0.23,
    cross: !!a.cross,
    ...(aceInfo ? { aceId: aceInfo.aceId, aceName: aceInfo.aceName } : {}),
    ...(gkMod ? { gkMod } : {}),
    ...(slicePass ? { slicePass: true } : {}),
    ...(shot && (aceInfo || fromAceAssist) ? { aceShot: true } : {}),
  };
  if (a.type === 'pass' && (dist > 17 || a.cross || a.counterPass || aceInfo)) wakeTeam(w, p.s, 0.025);
  // Throttled obedience transparency cue: when a low-obedience maverick clearly goes off-script, log it so UI can show it's obedience (not a bug!)
  if (p.i && !a.restart && !isThrow && obeyFactor(w, p) < 0.76) {
    w.lastMaverickAt ||= [-99, -99];
    if (w.t - w.lastMaverickAt[p.s] >= 24) {
      const fLane = w.lanes?.[p.s] || 'balanced';
      const ord = w.orders?.[p.s] || 'balanced';
      const tWing = fLane === 'left' ? -d : fLane === 'right' ? d : 0;
      let defiance = '';
      if (a.type === 'pass' && tWing !== 0 && Math.sign(a.z - 34) === -tWing && Math.abs(a.z - 34) > 13 && !inOppBox) {
        defiance = `无视主攻${fLane === 'left' ? '左路' : '右路'}，自行转移另侧`;
      } else if (shot && !inOppBox && dist > 21.5 && (ord === 'possession' || ord === 'defend') && (p.pref?.xFinish || 0) >= 0) {
        defiance = '按个人习惯强行远射，未听从阵地节奏';
      } else if (a.type === 'pass' && ord === 'possession' && dist > 27 && loft) {
        defiance = '未按控球渗透要求，直接大脚长传';
      }
      if (defiance) {
        w.lastMaverickAt[p.s] = w.t;
        note(w, 'maverick', p, { team: p.s, name: p.name, num: p.num, reason: defiance });
      }
    }
  }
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
  const notHands = !(p.hands && w.t < p.hands + 1.20);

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
      const pokeSpd = 9.0 + w.rand() * 3.4;
      strike(b, b.x + clearDirX * 6, b.z + clearDirZ * 6, pokeSpd, 0.36 + w.rand() * 0.35);
      if (w.teamStats?.[nearOpp.s]) w.teamStats[nearOpp.s].tacklesWon++;
      w.own = null; w.last = nearOpp; w.off = null;
      p.pending = null; p.idea = null; p.lock = w.t + 0.36; p.ready = w.t + 0.58;
      nearOpp.lock = w.t + 0.16; nearOpp.ready = w.t + 0.32; nearOpp.tryAt = w.t + 0.68;
      note(w, 'stagger', p, { from: nearOpp.id });
      const pokeHit = note(w, 'poke', nearOpp, { victim: p.id, scrum: true });
      w.flight = { type: 'poke', from: nearOpp.id, s: nearOpp.s, time: w.t, ignore: w.t + 0.36, hit: pokeHit };
      return;
    }
  } else {
    p.scrumSince = 0;
  }

  // Solo stalled ball breakout (allow active pass scanning & hesitation up to 1.65s without premature escape!)
  const stallLimit = (p.pending && p.pending.type === 'pass' && w.t < p.pending.at + 0.16) ? 1.65 : 0.62;
  if (w.t - (p.lastContact ?? p.since) > stallLimit && rBall <= 0.78 && bSpd < 0.68 && b.y < 0.35 && notHands) {
    reposition(w, p, b); return;
  }
  if (p.job === 'escape' && w.t < p.next) return;
  if (w.t >= p.next) {
    const chosen = value(w, p);
    const prev = p.idea;
    // Once a carrier has committed to scanning a valid pass target, keep the scan timer locked so 0.14s noise doesn't loop forever!
    let keepCommittedPass = false;
    if (p.pending && p.pending.type === 'pass' && w.t < p.pending.at + 0.12 && chosen.type !== 'shot' && chosen.type !== 'clear') {
      const toMate = w.by[p.pending.to];
      if (toMate && !toMate.out) {
        const vpKeep = passVisionProfile(p);
        const lenM = gap(p, toMate);
        const etaM = clamp(lenM / (10.4 + lenM * 0.36), 0.25, 2.0);
        const nx = clamp(toMate.x + toMate.vx * etaM * vpKeep.leadSkill, 0.9, 104.1);
        const nz = clamp(toMate.z + toMate.vz * etaM * vpKeep.leadSkill, 1.1, 66.9);
        if (lenM < 50) {
          p.pending.x = nx; p.pending.z = nz;
          p.idea = p.pending;
          keepCommittedPass = true;
        }
      }
    }
    if (!keepCommittedPass && (!p.pending || p.pending.at - w.t > 0.087)) {
      if (prev && prev.type !== chosen.type) w.stats.reconsider = (w.stats.reconsider || 0) + 1;
      p.idea = chosen;
      const fire = ['shot', 'pass', 'clear'].includes(chosen.type);
      if (fire) {
        const fast = (w.halfSecs || 120) <= 140;
        const order = w.orders?.[p.s] || 'balanced';
        const orderSpeedup = order === 'attack' ? -0.045 : order === 'counter' && w.t < (w.counterWindowUntil?.[p.s] || 0) ? -0.060 : order === 'possession' ? 0.035 : 0;
        const formSpeedup = -0.015 * clamp(p.formTier || 0, -2, 2);
        const vp = passVisionProfile(p);
        const aimYaw = bearing(chosen.x - p.x, chosen.z - p.z);
        const turnAng = Math.abs(wrap(aimYaw - p.yaw));
        const curDepth = depth(w, p.s, p.x);
        const strictInBox = (105 - curDepth) <= 16.5 && Math.abs(p.z - 34) <= 20.16;
        const inBoxZone = (105 - curDepth) <= 19 && Math.abs(p.z - 34) <= 20.16;
        const inFinalThird = curDepth > 64;
        let delay, hesitate = false, checkYaw = null;
        if (chosen.type === 'pass') {
          const passDist = gap(p, chosen);
          const longSight = passDist > 18 ? (vp.tier === 'elite' ? 0.04 : vp.tier === 'regular' ? 0.10 : 0.16) : 0;
          const pressRush = oppBallDist < 3.4 ? 0.58 : 1.0;
          const zoneRush = inBoxZone ? 0.14 : inFinalThird ? 0.18 : 1.04;
          // Genuine human hesitation / double-look in build-up & midfield when unpressured: check one side first, then pivot to real pass!
          if (p.i && !inFinalThird && oppBallDist >= 3.2 && w.rand() < vp.hesitateProb) {
            hesitate = true;
            const glanceSign = w.rand() < 0.5 ? -1 : 1;
            checkYaw = wrap(aimYaw + glanceSign * (0.68 + w.rand() * 0.45));
          }
          const hesAdd = hesitate ? (vp.tier === 'elite' ? 0.16 : vp.tier === 'regular' ? 0.25 : 0.34) + w.rand() * 0.11 : 0;
          const rawPass = (vp.scanBase * (fast ? 0.86 : 1.0) + turnAng * vp.turnDelayScale + longSight + hesAdd + 0.013 * (10 - p.control) + orderSpeedup + formSpeedup) * pressRush * zoneRush;
          const aceQuick = (p.aceSkill === 'through_pass' || p.aceSkill === 'whipped_cross') ? 0.78 : 1.0;
          const lo = inFinalThird ? 0.04 : (vp.tier === 'elite' ? 0.07 : vp.tier === 'regular' ? 0.18 : 0.31);
          const hi = inFinalThird ? 0.20 : (vp.tier === 'elite' ? 0.40 : vp.tier === 'regular' ? 0.74 : 1.06);
          delay = clamp(rawPass * aceQuick, lo, hi);
        } else {
          const rawDelay = (fast ? 0.075 : 0.15) + orderSpeedup + formSpeedup + (fast ? 0.012 : 0.022) * (10 - p.control) + 0.040 * turnAng;
          const boxShotQuick = (chosen.type === 'shot' && strictInBox) ? 0.52 : 1.0;
          const aceQuick = (chosen.type === 'shot' && p.aceSkill === 'poacher' && inBoxZone) ? 0.65
            : (chosen.type === 'shot' && p.aceSkill === 'long_shot' && !inBoxZone) ? 0.74
            : 1.0;
          delay = clamp(rawDelay * boxShotQuick * aceQuick, 0.035, 0.22);
        }
        const wasSameType = p.pending?.type === chosen.type;
        const atTime = wasSameType
          ? Math.min(w.t + delay, Math.max(w.t + 0.04, p.pending.at + (chosen.type === 'pass' ? 0.08 : 0)))
          : w.t + delay;
        p.pending = { ...chosen, at: atTime, scanStart: w.t, scanDur: Math.max(0.18, atTime - w.t), hesitate, checkYaw };
        // Emit 3D head-up scan & shoulder-check sweep once per possession when player observes the pitch!
        if (!p.scannedThisPoss && chosen.type === 'pass' && delay >= 0.16) {
          p.scannedThisPoss = true;
          note(w, 'scan', p, {
            yaw: +aimYaw.toFixed(3),
            ...(checkYaw != null ? { checkYaw: +checkYaw.toFixed(3), hesitate: true } : {}),
            dur: +clamp(delay, 0.26, 1.15).toFixed(2),
            tier: vp.tier,
          });
        }
      } else p.pending = null;
    }
    const curDNext = depth(w, p.s, p.x);
    p.next = w.t + (curDNext > 62 ? 0.05 : 0.075) + 0.045 * w.rand();
  }
  const a = p.idea, r = gap(b, p);
  if (p.pending) {
    const rem = p.pending.at - w.t;
    const isScanningPass = p.pending.type === 'pass' && rem > 0.18;
    // If an opponent closes in aggressively mid-scan, hurry the release instead of getting caught on the ball!
    if (isScanningPass && oppBallDist < 3.15) {
      p.pending.at = Math.min(p.pending.at, w.t + 0.09);
    }
    const aimYaw = bearing(a.x - p.x, a.z - p.z);
    if (isScanningPass) {
      // Authentic control-settle-hesitate-turn rhythm: visibly slow down to steady the ball, check glance direction first if hesitating, then pivot toward real target!
      if (r < 0.78 && bSpd > 0.75 && w.t >= p.touch) {
        b.vx *= 0.36; b.vz *= 0.36; p.lastContact = w.t; p.touch = w.t + 0.16;
        note(w, 'cushion', p);
      }
      const scanProg = clamp((w.t - (p.pending.scanStart || w.t)) / Math.max(0.18, p.pending.scanDur || 0.4));
      const lookYaw = (p.pending.hesitate && p.pending.checkYaw != null && scanProg < 0.46) ? p.pending.checkYaw : aimYaw;
      if (r < 0.85) {
        p.face = p.yaw + clamp(wrap(lookYaw - p.yaw), -0.92, 0.92);
        p.faceUntil = w.t + 0.12;
      }
      if (r >= 0.82) {
        target(p, b.x + b.vx * 0.32, b.z + b.vz * 0.32, 8.6, 'pursue');
      } else {
        const rangeS = Math.max(0.1, gap(b, a)), fxS = (a.x - b.x) / rangeS, fzS = (a.z - b.z) / rangeS;
        // Approach rolling ball briskly (4.4 m/s), then steady to composed 1.65-2.25 m/s scan/hesitate posture once poised on ball!
        const settlePace = r > 0.45 ? 4.4 : (p.pending.hesitate ? 1.65 : 2.25);
        target(p, b.x + b.vx * 0.12 - 0.36 * fxS, b.z + b.vz * 0.12 - 0.36 * fzS, settlePace, 'scan');
      }
    } else {
      if (r < 0.85) {
        p.faceUntil = w.t + 0.1; p.face = aimYaw;
      }
      if (r < 0.77 && len(b.vx, b.vz) > 0.92 && oppBallDist < 2.2 && w.t < p.pending.at) {
        const keep = w.t - p.since < 0.35 ? 0.65 : 0.30;
        const pSpdW = len(p.vx, p.vz);
        if (pSpdW > 3.2) {
          b.vx = b.vx * keep + p.vx * (1 - keep) * 0.75;
          b.vz = b.vz * keep + p.vz * (1 - keep) * 0.75;
        } else {
          b.vx *= keep; b.vz *= keep;
        }
        p.lastContact = w.t; note(w, 'cushion', p);
      }
      const range = Math.max(0.1, gap(b, a)), fx = (a.x - b.x) / range, fz = (a.z - b.z) / range;
      const forward = (b.x - p.x) * fx + (b.z - p.z) * fz;
      const side = (b.x - p.x) * fz - (b.z - p.z) * fx;
      const close = r < 1.02;
      const lead = close ? 0.14 : 0.34;
      // Step cleanly to authentic striking distance (~0.38m behind ball) to eliminate air-gap kicking in slow-mo!
      target(p, b.x + b.vx * lead - 0.38 * fx, b.z + b.vz * lead - 0.38 * fz, close ? 4.4 : 8.8, 'windup');
      const isQuickShot = p.pending.type === 'shot' && gap(p, pos(w, p.s, 105, 34)) < 25;
      const maxKickReach = (w.t > p.pending.at + 0.14 || isQuickShot) ? 0.79 : 0.69;
      const aligned = r <= maxKickReach
        && forward > (isQuickShot ? 0.02 : 0.12)
        && Math.abs(side) < (isQuickShot ? 0.72 : 0.66)
        && Math.abs(wrap(bearing(fx, fz) - p.yaw)) < (isQuickShot ? 1.18 : 0.88);
      if (w.t >= p.pending.at && aligned) {
        let gkBlocker = null;
        if (!p.i) {
          const afterCatch = Boolean(p.handsStart && w.t - p.handsStart < 5.5);
          const checkDist = afterCatch ? 16.5 : 13.5;
          const checkH = afterCatch ? 5.6 : 4.2;
          for (const q of w.teams[1 - p.s]) {
            if (q.out || gap(q, b) > checkDist) continue;
            const [tL, hL] = aimLine(b, p.pending, q);
            const qProj = { x: q.x + q.vx * 0.45, z: q.z + q.vz * 0.45 };
            const [tP, hP] = aimLine(b, p.pending, qProj);
            if ((tL > -0.05 && tL < 0.96 && hL < checkH) || (tP > -0.05 && tP < 0.96 && hP < checkH)) { gkBlocker = q; break; }
          }
          if (!gkBlocker && !stepClear(w, p, p.pending)) {
            gkBlocker = nearest(w, 1 - p.s, b)[0];
          }
        }
        if (gkBlocker) {
          // Goalkeeper NEVER drills into a pressing striker ahead: pick the clearest wide flank + steep high clearance!
          const clrX = clamp(p.x + dir(w, p.s) * 34, 6, 99);
          let bestZ = clamp(p.z + (gkBlocker.z >= p.z ? -32 : 32), 4, 64), bestMinH = -1;
          for (const candZ of [clamp(p.z - 32, 4, 64), clamp(p.z + 32, 4, 64), 4.5, 63.5]) {
            let minH = 99;
            for (const q of w.teams[1 - p.s]) {
              if (q.out || gap(q, b) > 15) continue;
              const [tC, hC] = aimLine(b, { x: clrX, z: candZ }, { x: q.x + q.vx * 0.3, z: q.z + q.vz * 0.3 });
              if (tC > 0 && tC < 0.95) minH = Math.min(minH, hC);
            }
            if (minH > bestMinH) { bestMinH = minH; bestZ = candZ; }
          }
          const safeLoft = {
            ...p.pending,
            type: 'clear',
            loft: true,
            gkClearHigh: true,
            x: clrX,
            z: bestZ,
          };
          release(w, p, safeLoft);
        } else if (p.pending.type === 'pass' && p.i && w.t - p.since < 2.7 && !stepClear(w, p, p.pending)) {
          const f = nearest(w, 1 - p.s, p)[0];
          p.idea = { type: 'shield', x: p.x + (p.x - f.x) * 1.6, z: p.z + (p.z - f.z) * 1.6, pace: 2.85 };
          p.pending = null; p.next = w.t + 0.24; p.faceUntil = 0;
        } else release(w, p, p.pending);
      } else if (w.t > p.pending.at + 0.34 && !aligned) { p.pending = null; p.next = w.t; p.idea = null; }
    }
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
        strike(b, tx, tz, clamp(gap(b, { x: tx, z: tz }) / 0.22 + 0.58, 0.9, 3.9));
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
        // Compensate for authentic natural grass rolling friction during dribble touches
        const drive = clamp(gap(b, { x, z }) / dt + 0.54, 0, 9.8);
        strike(b, x, z, drive); p.lastContact = w.t; p.touch = w.t + dt;
        if (bigTouch > 0.18) p.graceUntil = Math.max(p.graceUntil || 0, w.t + dt + 0.22);
        if (w.teamStats?.[p.s]) w.teamStats[p.s].carries++;
        note(w, 'drive', p, { foot: p.foot, bigTouch: bigTouch > 0.35 });
      }
    }
  } else target(p, b.x + b.vx * 0.28, b.z + b.vz * 0.28, Math.max(7.4, len(p.vx, p.vz) + 1.4), 'receive');
}
