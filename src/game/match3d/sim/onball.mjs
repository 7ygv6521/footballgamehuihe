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
      scanBase: 0.28,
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
  if (gap(p, w.ball) > (ctx.catchHands ? 2.65 : 0.8)) throw Error('control beyond reach');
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
    const hardBall = inV > 13.8 || inY > 0.54 || (oppDist < 2.3 && inV > 9.0);
    isHeavy = !friendlyAcePass && hardBall && w.rand() > clamp(qTouch + 0.10, 0.28, 0.955);

    // V8.4-C.10 U5: Authentic directional first touch — clamp HEAVY touches strictly inside forward ±62° cone (NEVER behind heel!),
    // while allowing CLEAN first touches (!isHeavy) to open body and half-turn toward goal like real Premier League attackers!
    const fwdYaw = pSpd > 0.85 ? bearing(p.vx, p.vz) : p.yaw;
    let dirX = pSpd > 0.9 ? p.vx / pSpd : dTeam * 0.82;
    let dirZ = pSpd > 0.9 ? p.vz / pSpd : (34 - p.z) * 0.018;
    if (opp && oppDist < 3.6) {
      const avX = p.x - opp.x, avZ = p.z - opp.z, avL = Math.max(0.05, len(avX, avZ));
      dirX = dirX * (isHeavy ? 0.45 : 0.35) + (avX / avL) * (isHeavy ? 0.55 : 0.65);
      dirZ = dirZ * (isHeavy ? 0.45 : 0.35) + (avZ / avL) * (isHeavy ? 0.55 : 0.65);
    }
    if (isHeavy) {
      const rawDirYaw = bearing(dirX, dirZ);
      const clampedYaw = fwdYaw + clamp(wrap(rawDirYaw - fwdYaw), -1.06, 1.06);
      dirX = sine(clampedYaw);
      dirZ = cosine(clampedYaw);
    } else {
      const dl = Math.max(0.01, len(dirX, dirZ));
      dirX /= dl; dirZ /= dl;
    }

    if (inV > 3.0 || inY > 0.30) {
      const keepMom = isHeavy
        ? clamp(0.18 + (1 - qTouch) * 0.14, 0.16, 0.30)
        : clamp(0.07 + (1 - qTouch) * 0.08, 0.06, 0.16);
      // Heavy touch pops 2.4-4.1m forward in front of feet (4.6-6.3m/s under C.10 turf drag) instead of leaking behind heel!
      const leadSpd = isHeavy
        ? clamp(4.55 + pSpd * 0.24 + (1 - qTouch) * 1.45 + w.rand() * 0.65, 4.5, 6.4)
        : clamp(0.75 + pSpd * 0.78 + (inV > 15 ? 0.35 : 0.08), 0.75, 6.0);
      const jitter = isHeavy ? (w.rand() - 0.5) * 0.95 : (w.rand() - 0.5) * 0.18;
      let outVx = inVx * keepMom + dirX * leadSpd * (1 - keepMom * (isHeavy ? 0.55 : 0.65)) - dirZ * jitter;
      let outVz = inVz * keepMom + dirZ * leadSpd * (1 - keepMom * (isHeavy ? 0.55 : 0.65)) + dirX * jitter;
      let outSpd = len(outVx, outVz);
      // Strictly re-project HEAVY touch exit velocity inside forward cone so incoming momentum NEVER leaks behind the receiver's heel!
      if (isHeavy) {
        const outYaw = outSpd > 0.05 ? bearing(outVx, outVz) : fwdYaw;
        const offFwd = wrap(outYaw - fwdYaw);
        if (Math.abs(offFwd) > 1.08) {
          const fixYaw = fwdYaw + Math.sign(offFwd) * 1.08;
          outVx = sine(fixYaw) * outSpd;
          outVz = cosine(fixYaw) * outSpd;
        }
        if (outSpd < 4.45 && outSpd > 0.01) { outVx *= 4.45 / outSpd; outVz *= 4.45 / outSpd; outSpd = 4.45; }
      }
      const maxOut = isHeavy ? 6.45 : clamp(1.50 + pSpd * 0.86, 1.55, 6.4);
      if (outSpd > maxOut && outSpd > 0.01) { outVx *= maxOut / outSpd; outVz *= maxOut / outSpd; }
      b.vx = outVx;
      b.vz = outVz;
      // Natural turf hop when cushioning a dropping aerial ball
      b.vy = inY > 0.40
        ? clamp((isHeavy ? 0.88 : 0.42) + inY * (isHeavy ? 0.56 : 0.36) * (1.2 - qTouch * 0.45), 0.36, isHeavy ? 1.75 : 1.10)
        : (isHeavy ? 0.32 : 0);
      b.spinY *= 0.22;
      b.spinTop *= 0.22;
      p.touch = w.t + (isHeavy ? 0.26 : 0.16);
      p.graceUntil = w.t + (isHeavy ? 0.56 : 0.48);
      w.claimUntil = Math.max(w.claimUntil || 0, w.t + (turnover ? 0.90 : isHeavy ? 0.16 : oppDist < 1.5 ? 0.44 : 0.26));
    } else {
      // Slow rolling / loose ball recovery: steer smoothly forward/away from any close opponent
      const recSpd = clamp(0.75 + pSpd * 0.54, 0.75, 2.7);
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
    const trapScale = aceShootReady ? 0.12 : friendlyAcePass ? 0.26 : inOppBoxNow ? 0.04 : curDTrap > 64 ? 0.16 : (oppDist < 2.8 ? 0.85 : 1.40);
    p.next = w.t + (vp.trapBeat + (isHeavy ? 0.13 : 0)) * trapScale + w.rand() * 0.045;
    if (!isHeavy) p.graceUntil = Math.max(p.graceUntil, p.next + 0.18);
  }
  p.giveGoUntil = 0;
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
    const starDribBonus = Math.max(0, p.dribble - 6.0) * 0.56 + (p.pref.xBall > 0 ? p.pref.xBall * 0.78 * indWeight : p.pref.xBall * 0.55 * indWeight);
    // V8.4-C.10 #5: Ball-playing center-back progressive carry when open grass (>5.4m from nearest opponent) sits ahead!
    const cbOpenCarryBonus = (p.back && !p.wide && D >= 15 && D <= 52 && pressure > 5.4 && room > 3.2 && d * (x - p.x) > 1.8 && carryTime < 2.2 && order !== 'defend')
      ? (7.4 + (p.carry - 5) * 0.50 + (order === 'possession' ? 1.5 : 0))
      : 0;
    const openRunBonus = (room > 2.6 && D >= 30 && D <= 88 && d * (x - p.x) > 1.5) ? 1.75 : (room > 4.2 && D > 26 && D < 84) ? 0.80 : 0;
    // Drive boldly into playable penalty-box space (tighter requirement against a packed low-block defend bus!)
    const minBoxRoom = oppOrder === 'defend' ? 1.28 : 0.92;
    const stepIntoBox = D >= 68 && D < 96.0 && d * (x - p.x) > 0.55 && zNew < 21.2 && room > minBoxRoom;
    const crossBoxLine = D >= 83.2 && D < 88.5 && depth(w, p.s, x) >= 88.7 && zNew < 19.6 && room > (oppOrder === 'defend' ? 1.55 : 1.35) && pressure > 2.0;
    const oppBoxDriveScale = oppOrder === 'defend' ? 0.52 : oppOrder === 'attack' ? 1.55 : 1.0;
    const boxDriveBonus = ((stepIntoBox ? (crossBoxLine ? 74.0 : 36.0)
      : (D > 58 && D < 96 && d * (x - p.x) > 0.65 && room > (minBoxRoom + 0.18) && zNew < 21.5) ? 16.5
      : 0)) * oppBoxDriveScale;
    const carryDecay = ((fastMode ? 1.32 : 0.88) * carryTime + 0.74 * Math.max(0, carryTime - 1.50)) * (D > 66 ? 0.68 : 1.0);
    const inFinalDrive = D > 66 && d * (x - p.x) > 0.7 && zNew < 21.0 && room > 1.15;
    const wallPen = (2.8 * Math.max(0, 2.4 - room) + (room < 3.4 && D < 84 ? 0.85 : 0)) * (inFinalDrive ? 0.54 : 1.0);
    const merit = 1.05 + Math.min(4.7, room) * 0.98 + cosine(turn) * 3.2 - wallPen
      + 0.66 + starDribBonus + cbOpenCarryBonus + openRunBonus + boxDriveBonus - carryDecay - 1.40 * Math.max(0, 3.1 - pressure) + (deep && !inBox ? -3 : 0)
      + 0.15 * (p.dribble - 5) + carryOrderBias + (p.i === 0 ? -14 : 0);
    const paceAdd = (inCounter ? 0.85 : order === 'attack' ? 0.35 : order === 'possession' ? -0.18 : 0);
    // V8.4-C.10 U1: Let world.mjs jog-vs-sprint contrast govern off-ball pace while carriers burst explosively into open lanes!
    offer('carry', x, z, merit, { pace: clamp((D < 32 ? 5.25 : D < 58 ? 6.15 : 6.85) + 0.45 * room + 0.11 * p.carry + paceAdd, 5.05, 8.58) });
  }
  // V8.4-C.10 #9: 1v1 Round-the-Keeper dribble when keeper rushes close and space opens to one side!
  const oppGkVal = opposing[0];
  const defsAheadOfP = opposing.filter(q => q.i && !q.out && depth(w, p.s, q.x) > D - 0.8 && Math.abs(q.z - p.z) < 7.5).length;
  const gkDistVal = oppGkVal && !oppGkVal.out ? gap(p, oppGkVal) : 99;
  const gkOffLineVal = oppGkVal && !oppGkVal.out ? depth(w, 1 - p.s, oppGkVal.x) : 0;
  const is1v1VsGk = Boolean(p.i && defsAheadOfP === 0 && D >= 74 && D <= 99 && u < 16 && oppGkVal && !oppGkVal.out && (gkOffLineVal > 3.6 || gkDistVal < 9.5));
  if (is1v1VsGk && gkDistVal >= 1.8 && gkDistVal <= 6.8 && p.dribble >= 5.5 && D < 97.5 && w.rand() < 0.42) {
    const roundSide = p.z >= oppGkVal.z ? 1 : -1;
    const rx = clamp(oppGkVal.x + d * 2.6, 2.0, 103.0);
    const rz = clamp(oppGkVal.z + roundSide * 3.1, 14.0, 54.0);
    offer('carry', rx, rz, 145 + p.dribble * 3.2, { pace: 6.40, roundGk: true });
  }
  if (p.i && pressure < 2.3 && carryTime < 0.85) {
    const f = nearest(w, 1 - p.s, p)[0], a = bearing(p.z - f.z, p.x - f.x);
    const shieldBonus = order === 'possession' ? 1.65 * obey : 0;
    offer('shield', clamp(p.x + cosine(a) * 1.8, 0.3, 104.7), clamp(p.z + sine(a) * 1.8, 0.3, 67.7), 5.5 + shieldBonus - carryTime * 3, { pace: 2.3 });
  }
  if (deep && !inBox && pressure > 3) offer('hold', p.x - d * 1.8, p.z + (34 - p.z) * 0.08, 9 - carryTime * 0.5, { pace: 1.25 });

  // Scan awareness widens gradually as carrier holds the ball and looks around
  const scanOpen = clamp((carryTime - 0.42) * 0.46, 0, 0.45);
  const effCone = vp.coneClear + scanOpen;

  // V8.4-C.10 #3: Detect genuinely wide-open central tap-in / cutback teammate when carrier is at an acute wide-box angle!
  let openTapInId = 0;
  if (p.i && D > 84 && u > 10.2) {
    let bestTap = 1e4;
    for (const m of w.teams[p.s]) {
      if (m === p || m.out || !m.i) continue;
      const mD = depth(w, p.s, m.x), mU = Math.abs(m.z - 34);
      if (mD < 89.0 || mU > 7.2 || mU + 3.6 >= u) continue;
      const mSpace = nearest(w, 1 - p.s, m)[1];
      if (mSpace < 2.25) continue;
      let laneBlk = false;
      for (const f of opposing) {
        if (f.out) continue;
        const [tL, hL] = aimLine(w.ball, m, f);
        if (tL > 0.08 && tL < 0.92 && hL < 0.95) { laneBlk = true; break; }
      }
      if (laneBlk) continue;
      const scTap = mU - mSpace * 0.8 - (m.job === 'cutback' ? 2.5 : 0);
      if (scTap < bestTap) { bestTap = scTap; openTapInId = m.id; }
    }
  }

  // V8.4-C.10 #22: Realistic human offside vision tolerance (allows authentic mistimed through-ball offsides ~0.8-1.1/match!)
  const offTol = vp.tier === 'elite' ? 1.70 : vp.tier === 'regular' ? 2.10 : 2.50;
  let hasOpenBoxPass = false;

  for (const q of w.teams[p.s]) {
    const gkMaxD = order === 'possession' ? 50 : order === 'defend' ? 42 : 45;
    if (p === q || q.out || (!q.i && D > gkMaxD)) continue;
    const length = gap(p, q);
    if (length < 3.2 || length > (inCounter ? 58 : 48)) continue;
    const foot = depth(w, p.s, q.x);
    if (foot > line + offTol) continue;
    const offsideRiskPen = foot > line + 1.85 ? (foot - line - 1.85) * 3.6 : 0;
    const eta = clamp(length / (8.4 + length * 0.34), 0.25, 2.15);
    // Imperfect human movement lead scaled by passer tier (rough passers misjudge runner pace!)
    const leadMult = vp.leadSkill * (1 + (w.rand() - 0.5) * vp.leadJitter);
    const highLineLead = (oppOrder === 'attack' && (q.job === 'break' || q.front || q.job === 'channel-run' || q.job === 'pin-cb') && foot > 42 && foot < 86 && q.vx * d > 1.0) ? d * 3.6 : 0;
    // V8.4-C.10 U3: Keep wing pass target 1.8m inside touchline so grass passes don't casually slide out!
    const x = clamp(q.x + q.vx * eta * leadMult + highLineLead, 1.0, 104.0), z = clamp(q.z + q.vz * eta * leadMult, 1.8, 66.2);
    const progress = d * (x - p.x), left = Math.abs(34 - z), slot = depth(w, p.s, x) > 81.5 && left < 19.0;
    const inBoxPass = depth(w, p.s, x) > 87.2 && left < 19.5;
    const tgtRange = gap({ x, z }, goal);
    const penetratesStep = tgtRange < range - 1.2 || (D < 87.2 && depth(w, p.s, x) > 88.5);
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
    // V8.4-C.10 #4: Authentic Low Driven Cross (低平快扫传门前) ~30-44% of open crosses!
    const wantLowCross = cross && q.job !== 'far-post' && length <= 29 && block < 0.64 && (q.job === 'cutback' || (D > 72 && w.rand() < 0.56) || w.rand() < 0.44);
    const loft = (cross && !wantLowCross && length > 11) || (!p.i && gkCloseBlock) || (length > 23 && block > 0.18) || (inCounter && length > 22 && progress > 14);

    // Human FOV Vision Cone: strongly prefer visible targets; wingers & playmakers know box landmarks on crosses/cutbacks!
    const targetAng = Math.abs(wrap(bearing(x - p.x, z - p.z) - p.yaw));
    const blindExcess = Math.max(0, targetAng - effCone);
    const boxSightMult = (cross || inBoxPass || (slot && D > 70) || q.job === 'overlap' || q.job === 'cutback' || q.job === 'give-and-go') ? 0.44 : 1.0;
    const visionPen = p.i === 0 ? 0
      : (blindExcess * vp.conePenPerRad + (targetAng > 2.05 ? (targetAng - 2.05) * 1.45 : 0)) * boxSightMult;

    // Focus Lane directional thinking (strongly felt when obeyed, visibly diluted by low-obedience mavericks!)
    const targetSideSign = Math.sign(z - 34);
    let laneBonus = 0;
    if (focusLane === 'center') {
      laneBonus = (left < 13.5 ? 4.4 : left > 18.0 ? -2.6 : -0.4) * tactObey;
    } else if (targetWingSign !== 0 && !inBoxPass) {
      if (targetSideSign === targetWingSign && left > 9.5) {
        const shiftToFocus = (Math.sign(p.z - 34) !== targetWingSign || u <= 11) ? 1.65 : 0;
        laneBonus = (6.4 + shiftToFocus) * tactObey;
      } else if (targetSideSign === -targetWingSign && left > 9.5) {
        laneBonus = -3.6 * tactObey;
      } else if (left <= 9.5) {
        laneBonus = -0.95 * tactObey;
      }
    }

    // 5 Real Tactical Orders pass-decision profiles (scaled cleanly by obedience!)
    let orderBonus = 0;
    let longPenaltyMult = 1.0;
    if (order === 'attack') {
      orderBonus += 0.13 * clamp(progress, -10, 24) * tactObey;
      if (progress < -4 && D > 42) orderBonus -= 1.65 * tactObey;
      if (D > 58 && (inBoxPass || slot) && penetratesStep && block < 0.42) orderBonus += 5.4 * tactObey;
    } else if (order === 'possession') {
      if (length <= 18 && block < 0.22) orderBonus += (D > 78 && progress < 1.5 ? 2.10 : 5.20) * tactObey;
      if (length > 24 && !(oppOrder === 'attack' && foot > 46 && space > 2.4)) orderBonus -= 4.75 * tactObey;
      if (left < 13.0) orderBonus += 1.95 * tactObey; // Possession works through central & half-space triangles
      else if (left > 17.5) orderBonus -= 1.35 * tactObey;
      if (progress <= 2 && D < 56 && pressure < 4.4 && block < 0.18) orderBonus += 1.55 * tactObey; // Calm recycling in build-up, not sterile midfield stalling
      if (D >= 48 && progress > 4 && length <= 19 && block < 0.24) orderBonus += 3.85 * tactObey; // Progressive short tiki-taka combinations into final third!
      if (D > 58 && slot && penetratesStep && !cross) orderBonus += 7.8 * tactObey; // Ground central/half-space penetration!
      if (D > 64 && inBoxPass && penetratesStep && block < 0.42) orderBonus += 9.5 * tactObey; // Slice final-third passes decisively into the penalty box!
      if (cross) orderBonus -= (wantLowCross ? 8.5 : 10.5) * tactObey; // Possession works through the box instead of pumping crosses
      if (D > 54 && progress > 4 && block < 0.22) orderBonus += 0.16 * progress * tactObey;
      if (p.i === 0 && length <= 24) orderBonus += 4.6; // GK builds short from back
      longPenaltyMult = 1.75;
    } else if (order === 'wing') {
      if (D < 82 && left > 13.5) orderBonus += 4.35 * tactObey;
      if (D < 80 && Math.abs(z - p.z) > 17 && left > 14.0) orderBonus += 3.45 * tactObey; // Switch of play to flank
      if (u > 11 && progress > 4 && block < 0.25) orderBonus += 0.12 * progress * tactObey;
      if (cross) orderBonus += 10.4 * tactObey;
      if (u > 10.5 && slot) orderBonus += 5.2 * tactObey; // Cutback / early cross into danger zone
    } else if (order === 'counter') {
      if (inCounter) {
        if (progress > 10 && block < 0.36) orderBonus += 5.75 * tactObey;
        if (progress > 18 && foot > 56 && block < 0.34) orderBonus += 3.55 * tactObey;
        if (block > 0.34 && D < 48) orderBonus -= 2.0 * tactObey;
        longPenaltyMult = 0.42;
      } else {
        orderBonus += 0.11 * clamp(progress, -6, 22) * tactObey;
        if (D < 42 && block > 0.18) orderBonus -= 2.4 * tactObey;
      }
    } else if (order === 'defend') {
      if (D < 48 && block > 0.10) orderBonus -= 5.2 * tactObey;
      if (D < 64 && progress > 15) orderBonus += 4.85 * tactObey; // Direct vertical relief out of own half
      if (progress < 6 && D < 60) orderBonus -= 4.40 * tactObey; // Low block clears/plays direct instead of risky own-half tiki-taka
      longPenaltyMult = D < 60 ? 0.42 : 0.85;
    }
    // Crisp vertical passes beating an opposing high-press line into open midfield/behind space!
    if (oppOrder === 'attack' && progress > 6 && block < 0.32 && space > 2.1) {
      orderBonus += foot > 46 ? 11.2 : 6.4;
      if (D < 74 && foot > 42) longPenaltyMult = Math.min(longPenaltyMult, 0.28);
    }

    // Authentic Pass Mix: balanced lateral circulation & switches in build-up with sharp final-third penetration!
    const progW = fastMode ? (D < 52 ? 0.162 : 0.215) : (D < 52 ? 0.145 : 0.180);
    const progressEff = !q.i ? Math.max(-5, progress) : progress;
    const latSpan = Math.abs(z - p.z);
    let switchBonus = 0;
    if (q.i && order !== 'defend' && block < 0.16 && space > 3.9) {
      if (latSpan > 14.2 && Math.abs(progress) < 15.5 && D > 22 && D < 84) {
        switchBonus += clamp((latSpan - 12.2) * 0.175, 1.20, 3.60) + (q.job === 'width' ? 1.75 : 0);
        if (targetWingSign !== 0 && targetSideSign === -targetWingSign) {
          switchBonus *= clamp(1.0 - 0.82 * tactObey, 0.14, 1.0);
        }
      } else if (oppOrder !== 'attack' && progress >= -6.5 && progress <= 5.0 && length <= 22 && pressure < 4.6 && D < 62) {
        switchBonus += (order === 'counter' ? 2.65 : 4.50);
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
    // V8.4-C.10 #1 & #3: Truly reward classic football combinations (overlap, cutback, give-and-go, and square tap-in passes!)
    const isBoxRunnerJob = q.job === 'near-post' || q.job === 'far-post' || q.job === 'cutback' || q.job === 'pin-cb' || q.job === 'channel-run' || q.job === 'back-post';
    const isCutbackPass = q.job === 'cutback' && D > 78 && u > 10 && block < 0.36;
    const isOverlapPass = q.job === 'overlap' && progress > 1.5 && block < 0.32 && space > 2.2;
    const isTapInPass = openTapInId && q.id === openTapInId;
    const comboJobBonus = (q.job === 'give-and-go' ? 4.00
      : isCutbackPass ? 15.50
      : isOverlapPass ? 8.60
      : q.job === 'pocket' ? (order === 'defend' ? 0.55 : 2.95)
      : q.job === 'triangle' ? (order === 'defend' ? 0.25 : D < 78 ? 1.45 : 0.65)
      : q.job === 'break' ? 3.10
      : isBoxRunnerJob ? 7.40
      : 0) * (block < 0.38 ? 1 : 0.28) + (isTapInPass ? 34.0 : 0);
    const cleanComboBonus = (q.i && order !== 'defend' && D < 78 && length <= 22 && block < 0.16 && space >= 3.0) ? 1.45 : 0;
    // Never penalize the return pass of a 1-2 give-and-go wall pass!
    const bouncePen = p.prev === q.id && carryTime < 1.4 ? (q.job === 'give-and-go' ? 0 : -2.2) : 0;
    const laneOpen = oppOrder === 'defend' ? block < 0.28 : block < 0.56;
    const boxMinSpace = oppOrder === 'defend' ? 1.65 : 0.82;
    const penetratesGoal = penetratesStep || isTapInPass || isCutbackPass;
    if (inBoxPass && penetratesGoal && block < (oppOrder === 'defend' ? 0.22 : 0.34) && space > 1.55) hasOpenBoxPass = true;
    const oppBoxPassScale = oppOrder === 'defend' ? 0.48 : oppOrder === 'attack' ? 1.75 : 1.0;
    const boxEntryBonus = ((inBoxPass && penetratesGoal && laneOpen && space > boxMinSpace) ? (left < u ? 82.0 : 76.0)
      : (cross && block < (oppOrder === 'defend' ? 0.34 : 0.66)) ? (wantLowCross ? 50.0 : 46.0)
      : (slot && penetratesGoal && laneOpen && space > (boxMinSpace + 0.08)) ? (left < u ? 42.0 : 38.0)
      : (D >= 34 && D <= 82 && progress > 5.0 && block < 0.20 && space > 2.1 && order !== 'defend') ? 4.35
      : 0) * oppBoxPassScale;
    const possSafeMult = (order === 'possession' && D < 56 && !inBoxPass && !cross) ? 1.28 : 1.0;
    const blockWeightEff = (cross ? 2.6 : inBoxPass ? vp.blockWeight * 0.60 : (D > 66 && slot) ? vp.blockWeight * 0.68 : (loft ? 3.8 : vp.blockWeight)) * possSafeMult;
    const spacePen = cross
      ? Math.max(0, 0.9 - space) * 0.45
      : inBoxPass ? Math.max(0, 1.30 - space) * 0.48
      : slot ? Math.max(0, 1.60 - space) * 0.55
      : Math.max(0, 3.6 - space) * 1.36;
    const score = 2.95 + clamp(progressEff, -14, 25) * progW + 0.40 * Math.min(space, 8)
      - Math.max(0, length - 16) * (fastMode ? (cross || isOverlapPass ? 0.04 : 0.12) : 0.22) * longPenaltyMult - blockWeightEff * block
      - spacePen - visionPen - offsideRiskPen
      + 0.72 * Math.max(0, 3.5 - pressure) - 0.38 * p.pref.xBall * indWeight + 0.58 * Math.min(4, carryTime) + 0.58 * Math.max(0, 2.8 - pressure)
      + boxEntryBonus + (p.i === 0 ? 7 : 0) + bouncePen + comboJobBonus + cleanComboBonus + switchBonus + gkResetBonus
      + 0.052 * p.pref.xRisk * indWeight * progress + 0.052 * p.pref.xWidth * indWeight * (left - u) + laneBonus + orderBonus + acePassBonus + 0.35 * w.rand();
    offer('pass', x, z, score, {
      to: q.id, loft, cross, lowCross: wantLowCross,
      comboKind: isCutbackPass ? 'cutback' : isOverlapPass ? 'overlap' : q.job === 'give-and-go' ? 'give-and-go' : isTapInPass ? 'tap-in' : null,
      counterPass: inCounter && progress > 10,
    });
  }

  if (range < (fastMode ? 33 : 27) && g > 0.3) {
    let congestion = 0;
    const laneDiv = oppOrder === 'defend' ? 1.82 : oppOrder === 'counter' ? 1.52 : 1.42;
    for (const f of opposing) if (!f.out && f.i) {
      const [t, h] = aimLine(p, goal, f);
      if (t > 0 && t < 1) {
        congestion += Math.max(0, 1 - h / laneDiv);
      }
    }
    if (oppOrder === 'defend') congestion += (range > 16.5 ? 1.15 : 0.36);
    else if (oppOrder === 'counter' && range > 19.0) congestion += 0.16;
    else if (oppOrder === 'attack') congestion *= 0.10;
    const oppOrderShot = oppOrder === 'defend' ? (congestion >= 1.22 ? -16.5 : -7.50) : oppOrder === 'attack' ? 78.0 : 0;
    const oppTempoMult = oppOrder === 'defend' ? 0.66 : oppOrder === 'attack' ? 2.45 : 1.0;
    const inOppBoxVal = (105 - D) <= 16.5 && u <= 20.16;
    const canDriveIntoBox = !inOppBoxVal && D >= 84.8 && D < 88.5 && u < 17.5 && pressure > 3.1 && defsAheadOfP === 0;
    const orderShot = order === 'attack' ? (inOppBoxVal ? 11.5 * tactObey : range < 21.5 ? 5.10 * tactObey : 1.05 * tactObey)
      : order === 'possession' ? (inOppBoxVal ? 13.5 * tactObey : range < 21.0 ? 5.30 * tactObey : -0.45 * tactObey)
      : order === 'counter' ? (inCounter ? 3.40 * tactObey : 1.55)
      : order === 'defend' ? -0.15 * tactObey
      : order === 'wing' ? (inOppBoxVal ? 11.5 * tactObey : range < 21.2 ? 4.10 * tactObey : 0.45)
      : (inOppBoxVal ? 6.2 : range < 20.8 ? 1.9 : 0);
    const fastTempo = w.options?.tempoBoost || 0;
    const formShot = 0.32 * clamp(p.formTier || 0, -2, 2);
    const footShot = (invertedSide && u > 5) ? 0.65 : 0;
    // V8.4-C.10 #3: Stop acute wide-box selfish shooting tyranny when a central teammate is wide open for a square tap-in or cutback!
    const wideBoxWithOpenMate = Boolean(inOppBoxVal && openTapInId && u > 12.8 && (105 - D) <= 11.5);
    const primeBoxAngle = inOppBoxVal && !wideBoxWithOpenMate;
    const clearBoxShot = primeBoxAngle && (oppOrder !== 'defend' ? true : (range < 16.2 && congestion < 1.78));
    const isLongAce = p.aceSkill === 'long_shot';
    const aceAssistNow = w.t < (p.aceAssistUntil || 0);
    const aceShotPref = (isLongAce && !inOppBoxVal && range <= 29.5 && congestion < 0.85 ? 3.80
      : p.aceSkill === 'poacher' && inOppBoxVal && u <= 14.0 && congestion < 1.05 ? 3.60
      : 0) + (aceAssistNow && (inOppBoxVal || range <= 18.5) && congestion < 1.05 ? 2.80 : 0);
    const shotDrought = (w.teamStats?.[p.s]?.shots || 0) === 0 && w.t > 92 && inBox < 1 && range <= 22.5 && u <= 14.5 && congestion < (oppOrder === 'defend' ? 0.90 : 1.62);
    const maxDZoneCong = oppOrder === 'defend' ? 0.76 : oppOrder === 'attack' ? 3.20 : 1.72;
    const edgeNoBoxPass = oppOrder !== 'defend' && !inOppBoxVal && !hasOpenBoxPass && !canDriveIntoBox && range <= 22.8 && u <= 14.6 && congestion < 1.75;
    const dZoneOpen = oppOrder === 'attack'
      ? (range <= 29.5 && u <= 18.5 && congestion < maxDZoneCong)
      : oppOrder === 'defend'
        ? (inBox <= 1 && !hasOpenBoxPass && range <= 19.2 && u <= 11.8 && congestion < maxDZoneCong)
        : ((inBox <= 1 && !hasOpenBoxPass && !canDriveIntoBox && range <= 22.4 && u <= 14.4 && congestion < maxDZoneCong) || edgeNoBoxPass);
    const boxFeedWait = (!inOppBoxVal && !isLongAce && (hasOpenBoxPass || canDriveIntoBox) && oppOrder !== 'attack' && range > 18.0) ? -9.5 : 0;
    const droughtBonus = shotDrought ? 5.2 : 0;
    const zoneTempo = (clearBoxShot ? fastTempo * 5.65
      : wideBoxWithOpenMate ? 0
      : (primeBoxAngle && congestion < 2.25) ? fastTempo * 2.10
      : edgeNoBoxPass ? fastTempo * 1.54
      : (dZoneOpen || shotDrought) ? fastTempo * (oppOrder === 'attack' ? 1.82 : 1.28)
      : isLongAce ? fastTempo * 1.54
      : fastTempo * 0.09) * oppTempoMult;
    const longShotDet = (!isLongAce && !inOppBoxVal && range > 17.6)
      ? ((range - 17.6) * 0.68 + Math.max(0, range - 21.8) * 2.15 + congestion * 1.18) * (oppOrder === 'attack' ? 0.12 : 1.0)
      : 0;
    const boxUrgency = (clearBoxShot ? 168.0
      : wideBoxWithOpenMate ? 0
      : primeBoxAngle ? 112.0
      : (oppOrder === 'attack' && dZoneOpen) ? 56.0
      : edgeNoBoxPass ? 56.0
      : (dZoneOpen || shotDrought) ? 38.0
      : isLongAce ? 28.5
      : 0) * oppTempoMult;
    const score = 29.65 - (fastMode ? 0.27 : 0.48) * range - (fastMode ? 0.14 : 0.30) * u - (fastMode ? 0.50 : 2.3) * congestion - 2.4 * Math.max(0, u / Math.max(1, g) - 0.86)
      - longShotDet + boxUrgency + boxFeedWait + droughtBonus + oppOrderShot
      + 0.72 * p.pref.xFinish * indWeight + 0.45 * (p.shoot - 5) + orderShot + formShot + footShot + aceShotPref + zoneTempo;

    // V8.4-C.10 #8 & #9: Rich shot choice — 1v1 chip over rushing GK, near-post surprise blast, low daisy-cutter, finesse curler, or top-bin drive!
    const gkZ = oppGkVal?.z ?? 34;
    const farSign = gkZ > 34 ? -1 : 1;
    const nearSign = -farSign;
    let shotStyle = 'finesse';
    let aimSign = farSign;
    const rollStyle = w.rand();
    const canChip = is1v1VsGk && gkOffLineVal >= 3.0 && gkDistVal >= 2.0 && gkDistVal <= 13.5 && (p.shoot + p.control) >= 10;
    if (canChip && rollStyle < 0.55) {
      shotStyle = 'chip';
      aimSign = farSign;
    } else if (u > 3.2 && u < 14.5 && rollStyle < 0.30) {
      // Catch shifting keeper off-guard at the near post!
      shotStyle = 'nearPost';
      aimSign = nearSign;
    } else if (rollStyle < 0.56) {
      shotStyle = 'low';
      aimSign = farSign;
    } else if (rollStyle < 0.78) {
      shotStyle = 'finesse';
      aimSign = farSign;
    } else {
      shotStyle = 'power';
      aimSign = w.rand() < 0.75 ? farSign : nearSign;
    }
    const cornerOffset = shotStyle === 'chip' ? (1.10 + w.rand() * 0.95)
      : (isLongAce || p.aceSkill === 'poacher' || aceAssistNow) ? (2.78 + w.rand() * 0.38)
      : shotStyle === 'nearPost' ? (2.34 + w.rand() * 0.52)
      : (2.28 + w.rand() * 0.56);
    offer('shot', goal.x, 34 + aimSign * cornerOffset, score, { shotStyle });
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
  const isGkThrow = Boolean(a.gkThrow);
  if (gap(p, b) > 0.85 || (b.y > 0.84 && !a.throw && !isGkThrow)) return false;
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
    aceSpeedMult = shot ? 1.16 : 1.07;
    aceVyVarMult = 0.46;
    if (shot) gkMod = -0.38;
  } else if (shot && !a.restart && p.aceSkill === 'long_shot' && !inOppBox && dist <= 34) {
    aceInfo = recordAceTrigger(w, p, 'long_shot', '禁区外重炮');
    aceErrMult = 0.18;
    aceSpeedMult = 1.22;
    aceVyVarMult = 0.24;
    gkMod = -0.52;
  } else if (shot && !a.restart && p.aceSkill === 'poacher' && inOppBox) {
    aceInfo = recordAceTrigger(w, p, 'poacher', '禁区抢点');
    aceErrMult = 0.18;
    aceSpeedMult = 1.16;
    aceVyVarMult = 0.24;
    gkMod = -0.52;
  } else if (a.type === 'pass' && !a.restart && !loft && !isGkThrow && p.aceSkill === 'through_pass' && progressX >= 11) {
    aceInfo = recordAceTrigger(w, p, 'through_pass', '穿透直塞');
    aceErrMult = 0.34;
    aceSpeedMult = 1.06;
    slicePass = true;
  } else if (a.type === 'pass' && !isGkThrow && p.aceSkill === 'whipped_cross' && (a.cross || a.restart === 'corner' || (Math.abs(p.z - 34) > 15 && dist >= 22))) {
    aceInfo = recordAceTrigger(w, p, 'whipped_cross', a.cross || a.restart === 'corner' ? '精准弧线传中' : '大范围精准转移');
    aceErrMult = 0.40;
    aceSpeedMult = 1.08;
    slicePass = true;
  }
  if (shot && fromAceAssist) {
    aceErrMult *= 0.34;
    aceSpeedMult *= 1.08;
    aceVyVarMult *= 0.40;
    gkMod -= 0.42;
  }

  const isThrow = Boolean(a.throw);
  const isLongThrow = isThrow && Boolean(a.longThrow);
  const isLowCross = Boolean(a.lowCross);
  const isShortCorner = Boolean(a.shortCorner);
  const isKickoff = a.restart === 'kickoff';
  const isCalmRestart = !shot && (a.restart === 'goalKick' || a.restart === 'free');
  const openPass = a.type === 'pass' && !a.restart && !isThrow && !isGkThrow;
  const vp = passVisionProfile(p);
  const passOppDist = openPass ? nearest(w, 1 - p.s, p)[1] : 99;
  const passTurnAng = openPass ? Math.abs(wrap(bearing(a.x - p.x, a.z - p.z) - p.yaw)) : 0;
  const holdDur = openPass ? (a.oneTouch ? 0 : +Math.max(0, w.t - (p.since ?? w.t)).toFixed(2)) : 0;
  let tierErrMult = openPass ? vp.passErrMult : 1.0;
  if (openPass && vp.tier === 'rough') {
    // Pro baseline: rough passers handle calm short passes reliably, but visibly spray under pressure, awkward angles, or long range!
    const stressed = passOppDist < 4.0 || dist > 13.5 || passTurnAng > 0.65;
    if (stressed) {
      tierErrMult *= 1.46 + (dist > 12 ? clamp((dist - 12) * 0.085, 0, 1.15) : 0) + (passTurnAng > 0.60 ? 0.40 : 0) + (passOppDist < 4.0 ? 0.52 : 0);
    } else {
      tierErrMult *= 0.88;
    }
  } else if (openPass && vp.tier === 'regular') {
    tierErrMult *= 1 + (passOppDist < 2.6 ? 0.16 : 0) + (passTurnAng > 0.85 ? 0.10 : 0) + (dist > 22 ? 0.14 : 0);
  }
  const shotStyle = shot ? (a.penalty ? (a.penStyle || 'low') : (a.shotStyle || 'finesse')) : null;
  const inCornerScrum = Boolean(shot && !a.penalty && inOppBox && (w.t - (w.lastCornerAt ?? -99)) < 4.5 && p.s === w.lastCornerSide);
  if (shot && formTier) gkMod -= 0.055 * formTier;
  if (inCornerScrum) gkMod = Math.max(gkMod + 0.30, 0.14);
  if (shotStyle === 'chip') gkMod = Math.min(gkMod, -0.34);
  if (a.penalty && shotStyle === 'panenka') gkMod = Math.min(gkMod, -0.22);

  const restartErrMult = isKickoff ? 0.16 : isGkThrow ? 0.28 : isThrow ? (isLongThrow ? 0.38 : 0.22) : isShortCorner ? 0.20 : isCalmRestart ? 0.42 : 1.0;
  const inBoxShotMult = inCornerScrum ? 1.68 : (shot && inOppBox && !a.penalty) ? 0.76 : (shot && !a.penalty && dist <= 22 ? 0.93 : 1.0);
  const cornerAceDamp = (inCornerScrum && aceErrMult < 0.60) ? (0.60 / Math.max(0.15, aceErrMult)) : 1.0;
  let err = (shot ? (0.54 + 0.125 * (10 - p.shoot)) * (0.48 + dist / 22) * errScale * footShotMult * inBoxShotMult : (0.088 + 0.044 * (10 - p.pass)) * Math.min(1.80, dist / 18.5) * tierErrMult) * formErrMult * oneTouchErr * aceErrMult * cornerAceDamp * restartErrMult;
  if (openPass && vp.tier === 'rough' && (dist > 13.5 || passTurnAng > 0.65 || passOppDist < 4.0)) {
    err = Math.max(err, 1.68 + 0.16 * Math.max(0, dist - 10.0));
  }
  const noise = () => w.rand() + w.rand() + w.rand() - 1.5;
  const formPassSpeed = !shot ? clamp(1 + 0.03 * formTier, 0.93, 1.07) : 1.0;
  const tierSpeedMult = openPass ? vp.passSpeedMult : 1.0;
  const weightVar = openPass ? clamp(1 + noise() * vp.weightJitter, 0.78, 1.20) : 1.0;
  let baseStrength;
  if (shot) {
    if (shotStyle === 'chip') {
      // V8.4-C.10 #9: Deft 1v1 chip over rushing goalkeeper
      baseStrength = clamp(dist * 0.84 + 4.8, 12.2, 17.6);
    } else if (a.penalty && shotStyle === 'panenka') {
      // V8.4-C.10 #21: Audacious Panenka chip down the center
      baseStrength = 12.6 + w.rand() * 1.4;
    } else {
      const styleZip = shotStyle === 'power' ? 2.0 : shotStyle === 'nearPost' ? 1.6 : shotStyle === 'low' ? 0.6 : 0;
      baseStrength = (fastMode ? 23.8 : 22.0) + p.shoot * (fastMode ? 0.72 : 0.66) + styleZip + formTier * 0.85 + w.rand() * 2.2;
    }
  } else if (isGkThrow) {
    // V8.4-C.10 #16: Quick goalkeeper hand roll-out or overarm counter-sling
    b.y = a.gkRoll ? 0.24 : 1.52;
    baseStrength = a.gkRoll
      ? clamp(dist * 0.58 + 6.2, 10.4, 16.0)
      : clamp(dist * 0.54 + 7.4, 13.8, 20.6);
  } else if (isKickoff) {
    baseStrength = clamp(dist * 0.84 + 5.2, 9.2, 13.4);
  } else if (isLongThrow) {
    // V8.4-C.10 #21: Long Delap-style attacking throw-in launched into the box
    baseStrength = clamp(dist * 0.46 + 7.8, 14.5, 20.5);
  } else if (isThrow) {
    baseStrength = clamp(dist * 0.62 + 5.2, 7.8, 15.2);
  } else if (isShortCorner) {
    // V8.4-C.10 #19: Crisp short tactical corner on the deck
    baseStrength = clamp(dist * 0.64 + 6.6, 10.4, 16.6) * formPassSpeed;
  } else if (isCalmRestart && !loft && dist <= 22) {
    baseStrength = clamp(dist * 0.62 + 8.0, 10.8, 20.4) * formPassSpeed;
  } else if (!p.i && a.gkClearHigh) {
    // High wide-angle goalkeeper clearance over close striker: deliberate steep loft away from blocker!
    baseStrength = clamp(dist * 0.40 + 6.0, 15.5, 20.5) * formPassSpeed;
  } else if (isLowCross) {
    // V8.4-C.10 #4: Fizzing driven low cross swept hard across the 6-yard box
    baseStrength = clamp(dist * 0.65 + 7.9, 16.5, 23.8) * formPassSpeed * tierSpeedMult * weightVar;
  } else if (a.cross && loft && !a.restart) {
    // V8.4-C.10 #18: Whipped lofted cross arriving at leaping header height
    baseStrength = clamp(dist * 0.60 + 5.8, 14.8, 25.0) * formPassSpeed * tierSpeedMult * weightVar;
  } else {
    // V8.4-C.10 U3 compensated turf pass: crisp build-up pace under stronger grass drag without overhit cannonballs!
    const curDPass = depth(w, p.s, p.x);
    const incisiveZip = (!loft && curDPass > 56 && progressX > 4) ? 2.20 : (!loft && progressX > 12) ? 1.15 : 0;
    baseStrength = (loft
      ? clamp(dist * 0.64 + 6.4, 15.2, 26.8)
      : clamp((fastMode ? 9.40 : 8.50) + dist * 0.51 + incisiveZip, 10.6, 26.5)
    ) * formPassSpeed * tierSpeedMult * weightVar;
  }
  const strength = clamp(baseStrength * aceSpeedMult, isKickoff || isThrow ? 7.8 : 10.0, shot ? 37.5 : 28.0);

  // Compute authentic Magnus side-spin (spinY) & topspin dip (spinTop) based on kick type, Ace Skill & strong foot
  let spinY = 0, spinTop = 0;
  let cornerSwing = null;
  const footCurl = (p.foot || -1) * d; // right foot attacking +X curls toward -Z (left), left foot curls +Z
  if (shot && !a.penalty) {
    if (shotStyle === 'chip') {
      spinY = 0;
      spinTop = 3.2; // Gentle dip under crossbar
    } else if (a.restart === 'free') {
      spinY = footCurl * (p.aceSkill === 'set_piece' ? 10.6 : 6.8);
      spinTop = p.aceSkill === 'set_piece' ? 7.4 : 4.6;
    } else if (aceInfo?.aceId === 'long_shot') {
      spinY = footCurl * (Math.abs(p.z - 34) > 5 ? 6.8 : 4.2);
      spinTop = 8.4; // Powerful knuckle/elevator dip under the crossbar
    } else if (shotStyle === 'finesse') {
      spinY = footCurl * (dist > 16 ? 7.2 : 6.2);
      spinTop = 4.2;
    } else if (shotStyle === 'power' || shotStyle === 'nearPost') {
      spinY = footCurl * 2.4;
      spinTop = dist > 18 ? 5.8 : 3.0;
    } else if (shotStyle === 'low') {
      spinY = footCurl * 2.2;
      spinTop = 1.4;
    } else if (dist > 18) {
      spinY = footCurl * (Math.abs(p.z - 34) > 7 ? 5.6 : 2.8);
      spinTop = 4.6;
    }
  } else if (a.type === 'pass' && !isThrow && !isGkThrow && !isShortCorner) {
    if (a.restart === 'corner') {
      // V8.4-C.10 #19: Authentic inswinging vs outswinging corner determined by taker's kicking foot!
      const inswingDir = (b.z < 34 ? -1 : 1) * d;
      spinY = footCurl * (p.aceSkill === 'set_piece' || p.aceSkill === 'whipped_cross' ? 9.2 : 6.4);
      cornerSwing = (footCurl * inswingDir > 0) ? 'in' : 'out';
      spinTop = 1.8;
    } else if (isLowCross) {
      const curlToGoal = (p.z < 34 ? -1 : 1) * d;
      spinY = curlToGoal * (aceInfo?.aceId === 'whipped_cross' ? 7.4 : 4.6);
      spinTop = 1.0;
    } else if (a.cross || aceInfo?.aceId === 'whipped_cross') {
      const curlToGoal = (p.z < 34 ? -1 : 1) * d;
      spinY = curlToGoal * (aceInfo?.aceId === 'whipped_cross' ? 8.4 : 5.4);
      spinTop = aceInfo?.aceId === 'whipped_cross' ? 1.8 : 1.6;
    } else if (aceInfo?.aceId === 'through_pass') {
      spinY = footCurl * 4.2; // Subtle outside/inside-of-boot whip on killer through balls
    } else if (loft && dist > 20) {
      spinY = footCurl * 3.0;
      spinTop = 1.6;
    }
  }

  let vy;
  if (shot) {
    // V8.4-C.10 #7, #8, #9, #21: Ballistic target-height solver producing genuine top-corner rockets, low daisies, chips, & realistic over-bar misses!
    const tG = clamp(dist / Math.max(10, strength * 0.94), 0.18, 1.65);
    let targetH;
    if (a.penalty) {
      targetH = shotStyle === 'panenka' ? 1.78
        : shotStyle === 'top' ? (1.84 + w.rand() * 0.28)
        : shotStyle === 'power' ? (1.05 + w.rand() * 0.45)
        : (0.28 + w.rand() * 0.32);
    } else if (shotStyle === 'chip') {
      targetH = 1.65 + w.rand() * 0.42;
    } else if (a.restart === 'free') {
      targetH = 1.42 + w.rand() * 0.56;
    } else if (shotStyle === 'low') {
      targetH = 0.22 + w.rand() * 0.38;
    } else if (shotStyle === 'nearPost') {
      targetH = 0.60 + w.rand() * 0.90;
    } else if (shotStyle === 'power') {
      targetH = 1.44 + w.rand() * 0.54;
    } else {
      targetH = 0.92 + w.rand() * 0.74;
    }
    // V8.4-C.10 #7: Occasional snatched / lean-back rising strike sailing over the crossbar (~6-10% of misses) while keeping genuine top-corner goals!
    let skiedShot = false;
    if (!a.penalty && shotStyle !== 'chip' && shotStyle !== 'low') {
      const skyProb = clamp((inOppBox ? 0.105 : 0.198) + 0.014 * Math.max(0, 7 - p.shoot) - 0.030 * formTier, 0.055, 0.28);
      if (w.rand() < skyProb) {
        skiedShot = true;
        targetH = 3.85 + w.rand() * 1.45;
        spinTop = 0; // Leaning back lifts the ball with backspin rather than topspin dip
      }
    }
    const vyBase = (targetH - b.y + 4.905 * tG * tG) / tG;
    const penNoiseScale = a.penalty ? 0.24 : (shotStyle === 'chip' ? 0.38 : inOppBox ? 0.70 : 1.00);
    const heightNoise = noise() * (0.56 + 0.08 * (10 - p.shoot)) * errScale * formErrMult * aceVyVarMult * penNoiseScale;
    vy = clamp(vyBase + (skiedShot ? Math.max(0, heightNoise) : heightNoise), 0.18, 15.2);
  } else if (isGkThrow) {
    if (a.gkRoll) {
      vy = 0;
    } else {
      const tGkt = clamp(dist / Math.max(11, strength * 0.94), 0.35, 1.45);
      vy = clamp((0.85 - b.y + 4.905 * tGkt * tGkt) / tGkt, 0.6, 5.2);
    }
  } else if (isLongThrow) {
    // V8.4-C.10 #21: High-arcing long throw arriving at header height inside the box
    const tLt = clamp((dist * 0.90) / Math.max(11, strength * 0.94), 0.70, 1.65);
    vy = clamp((1.72 - b.y + 4.905 * tLt * tLt) / tLt, 4.4, 8.6);
  } else if (isThrow) {
    // Low flat throw-in arc from 2.15m dropping to waist/feet (~0.50m) by 0.76*dist so stepping-in receivers trap cleanly instead of nodding!
    const tThrow = clamp((dist * 0.76) / Math.max(6.5, strength * 0.94), 0.28, 1.18);
    vy = clamp((0.50 - b.y + 4.905 * tThrow * tThrow) / tThrow, -2.0, 3.6);
  } else if (!p.i && a.gkClearHigh) {
    b.y = Math.max(b.y, 1.35);
    vy = clamp(dist / strength * 6.5, 13.5, 15.8);
  } else if (isLowCross) {
    // V8.4-C.10 #4: Low driven cross skimming 0.20–0.55m across the turf
    vy = 0.24 + w.rand() * 0.36;
  } else if (isShortCorner) {
    vy = 0;
  } else if (a.restart === 'corner') {
    // V8.4-C.10 #18: Corner delivery arriving at true leaping-header height (1.60–1.95m) under air drag!
    const tCorn = clamp(dist / Math.max(12, strength * 0.94), 0.70, 1.65);
    vy = clamp(4.905 * tCorn * 0.95 + (0.86 + w.rand() * 0.22) / tCorn, 4.85, 7.90);
  } else if (a.cross && loft && !a.restart) {
    // V8.4-C.10 #18: Open-play lofted cross arriving at true header height (1.55–1.92m) under air drag!
    const tCross = clamp(dist / Math.max(10, strength * 0.94), 0.50, 1.45);
    vy = clamp(4.905 * tCross * 0.85 + (0.52 + w.rand() * 0.20) / tCross, 3.45, 6.25);
  } else if (a.restart === 'goalKick' && loft) {
    // V8.4-C.10 #16: True ballistic arc for long goal kicks so ball lands right on target striker instead of falling short!
    const tGk = clamp((dist * 0.94) / Math.max(15, strength * 0.90), 0.85, 1.95);
    vy = clamp((1.55 - b.y + 4.905 * tGk * tGk) / tGk, 5.2, 10.6);
  } else if (loft) {
    const tLoft = clamp((dist * 0.92) / Math.max(12, strength * 0.88), 0.50, 1.85);
    vy = clamp((1.05 - b.y + 4.905 * tLoft * tLoft) / tLoft, !p.i ? 6.8 : 3.6, 10.4);
  } else {
    vy = 0;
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
  // V8.4-C.10 #26: Explicit kick biomechanics style for 3D skeletal rendering
  const kickStyle = (isGkThrow || isThrow) ? 'throw'
    : shot ? (shotStyle === 'chip' || shotStyle === 'panenka' ? 'chip' : shotStyle === 'finesse' ? 'finesse' : (shotStyle === 'power' || shotStyle === 'nearPost' || a.restart === 'free' || dist > 18) ? 'power' : 'push')
    : (loft || a.cross || isLowCross || a.type === 'clear' || dist > 23) ? 'power' : 'push';

  strike(b, x, z, strength, vy, spinY, spinTop);
  w.own = null; w.last = p; p.pending = null; p.idea = null; p.lock = w.t + 0.16; p.next = w.t + 0.06;
  p.face = bearing(x - b.x, z - b.z); p.faceUntil = w.t + 0.13;
  // V8.4-C.10 #1: Selectively trigger persistent give-and-go sprint in midfield/attacking-third linkup
  const pD = depth(w, p.s, p.x);
  if (a.type === 'pass' && !a.restart && !loft && !a.cross && !isThrow && !isGkThrow && dist <= 20 && progressX > 1.5 && p.i && !p.back && pD >= 40 && pD <= 78 && w.rand() < 0.45) {
    p.giveGoUntil = w.t + 1.65;
  }
  if (shot && w.lastShotAt) w.lastShotAt[p.s] = w.t;
  if (a.restart === 'corner') { w.lastCornerAt = w.t; w.lastCornerSide = p.s; }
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
    kickStyle,
    speed: +strength.toFixed(1),
    spinY: +spinY.toFixed(2),
    spinTop: +spinTop.toFixed(2),
    ...(shotStyle ? { shotStyle } : {}),
    ...(a.comboKind ? { comboKind: a.comboKind } : {}),
    ...(isLowCross ? { lowCross: true } : {}),
    ...(isShortCorner ? { shortCorner: true } : {}),
    ...(cornerSwing ? { cornerSwing } : {}),
    ...(isLongThrow ? { longThrow: true } : {}),
    ...(isGkThrow ? { gkThrow: true, gkRoll: !!a.gkRoll } : {}),
    ...(openPass ? { passTier: vp.tier, hold: holdDur, oneTouch: !!a.oneTouch } : {}),
    ...(aceInfo ? { aceId: aceInfo.aceId, aceName: aceInfo.aceName } : {}),
  });
  w.flight = {
    type: a.type, from: p.id, fromUid: p.uid, fromNum: p.num, fromName: p.name, s: p.s, to: a.to || 0, time: w.t, hit, loft, ignore: w.t + 0.23,
    cross: !!a.cross,
    lowCross: isLowCross,
    ...(a.comboKind ? { comboKind: a.comboKind } : {}),
    ...(shotStyle ? { shotStyle } : {}),
    ...(isGkThrow ? { gkThrow: true } : {}),
    ...(aceInfo ? { aceId: aceInfo.aceId, aceName: aceInfo.aceName } : {}),
    ...(gkMod ? { gkMod } : {}),
    ...(slicePass ? { slicePass: true } : {}),
    ...(shot && (aceInfo || fromAceAssist) ? { aceShot: true } : {}),
  };
  if (a.type === 'pass' && (dist > 17 || a.cross || a.counterPass || aceInfo)) wakeTeam(w, p.s, 0.025);
  // Throttled obedience transparency cue: when a low-obedience maverick clearly goes off-script, log it so UI can show it's obedience (not a bug!)
  if (p.i && !a.restart && !isThrow && !isGkThrow && obeyFactor(w, p) < 0.76) {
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
        const inFinalThird = curDepth > 58;
        let delay, hesitate = false, checkYaw = null;
        if (chosen.type === 'pass') {
          const oppOrdCtrl = w.orders?.[1 - p.s] || 'balanced';
          const beatHighPress = oppOrdCtrl === 'attack' && curDepth > 38;
          const passDist = gap(p, chosen);
          const longSight = passDist > 18 ? (vp.tier === 'elite' ? 0.04 : vp.tier === 'regular' ? 0.10 : 0.16) : 0;
          const pressRush = oppBallDist < 3.4 ? 0.58 : 1.0;
          const zoneRush = inBoxZone ? 0.07 : inFinalThird ? 0.10 : beatHighPress ? 0.30 : 1.14;
          // Genuine human hesitation / double-look in build-up & midfield when unpressured: check one side first, then pivot to real pass!
          if (p.i && !inFinalThird && !beatHighPress && oppBallDist >= 3.2 && w.rand() < vp.hesitateProb) {
            hesitate = true;
            const glanceSign = w.rand() < 0.5 ? -1 : 1;
            checkYaw = wrap(aimYaw + glanceSign * (0.68 + w.rand() * 0.45));
          }
          const hesAdd = hesitate ? ((vp.tier === 'elite' ? 0.16 : vp.tier === 'regular' ? 0.25 : 0.34) + w.rand() * 0.11) : 0;
          const rawPass = (vp.scanBase * (fast ? 0.86 : 1.0) + turnAng * vp.turnDelayScale + longSight + hesAdd + 0.013 * (10 - p.control) + orderSpeedup + formSpeedup) * pressRush * zoneRush;
          const aceQuick = (p.aceSkill === 'through_pass' || p.aceSkill === 'whipped_cross') ? 0.78 : 1.0;
          const lo = inFinalThird ? 0.02 : (vp.tier === 'elite' ? 0.08 : vp.tier === 'regular' ? 0.20 : 0.32);
          const hi = inFinalThird ? 0.11 : (vp.tier === 'elite' ? 0.42 : vp.tier === 'regular' ? 0.76 : 1.08);
          delay = clamp(rawPass * aceQuick, lo, hi);
        } else {
          const rawDelay = (fast ? 0.068 : 0.15) + orderSpeedup + formSpeedup + (fast ? 0.011 : 0.022) * (10 - p.control) + 0.036 * turnAng;
          const boxShotQuick = (chosen.type === 'shot' && strictInBox) ? 0.18 : (chosen.type === 'shot' && inBoxZone) ? 0.30 : 1.0;
          const aceQuick = (chosen.type === 'shot' && p.aceSkill === 'poacher' && inBoxZone) ? 0.65
            : (chosen.type === 'shot' && p.aceSkill === 'long_shot' && !inBoxZone) ? 0.74
            : 1.0;
          delay = clamp(rawDelay * boxShotQuick * aceQuick, 0.020, 0.19);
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
    p.next = w.t + (curDNext > 60 ? 0.035 : 0.070) + 0.040 * w.rand();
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
        target(p, b.x + b.vx * 0.32, b.z + b.vz * 0.32, 7.35, 'pursue');
      } else {
        const rangeS = Math.max(0.1, gap(b, a)), fxS = (a.x - b.x) / rangeS, fzS = (a.z - b.z) / rangeS;
        // Approach rolling ball briskly (4.1 m/s), then steady to composed 1.60-2.15 m/s scan/hesitate posture once poised on ball!
        const settlePace = r > 0.45 ? 4.1 : (p.pending.hesitate ? 1.60 : 2.15);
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
        strike(b, tx, tz, clamp(gap(b, { x: tx, z: tz }) / 0.22 + 0.66, 0.95, 4.1));
        p.lastContact = w.t; p.touch = w.t + 0.24;
        note(w, 'drive', p, { shield: true });
      }
    } else {
      if (r >= 0.76) target(p, b.x + b.vx * 0.55, b.z + b.vz * 0.55, 8.95, 'pursue');
      else target(p, a.x, a.z, v, 'drive');
      if (r < 0.76 && w.t >= p.touch && b.y < 0.35) {
        const speed = len(p.vx, p.vz);
        const scale = 1 / Math.max(0.05, gap(a, p)), ux = (a.x - p.x) * scale, uz = (a.z - p.z) * scale;
        // V8.4-C.10 #2 & #9: 1v1 body-feint / cut-past dribble (and rounding rushing GK!) that wrong-foots the defender!
        let didFeint = false;
        if (p.i && nearOpp && oppBallDist >= 1.15 && oppBallDist <= 3.65 && w.t >= (p.feintCd || 0) && depth(w, p.s, p.x) > 30) {
          const toOppX = nearOpp.x - p.x, toOppZ = nearOpp.z - p.z;
          const oppAhead = (toOppX * ux + toOppZ * uz) / Math.max(0.1, len(toOppX, toOppZ));
          if (oppAhead > 0.15) {
            const feintTryProb = clamp(0.12 + 0.048 * Math.max(0, p.dribble - 4) + (p.wide || p.front ? 0.09 : 0) + (a.roundGk ? 0.42 : 0), 0.08, 0.72);
            if (w.rand() < feintTryProb) {
              p.feintCd = w.t + 2.4;
              const winProb = clamp(0.40 + 0.056 * (p.dribble - nearOpp.press) + 0.024 * (p.run - nearOpp.run) + 0.04 * clamp((p.formTier || 0) - (nearOpp.formTier || 0), -3, 3) + (a.roundGk ? 0.14 : 0), 0.18, 0.82);
              if (w.rand() < winProb) {
                didFeint = true;
                // Cut sharply past defender's weak side (away from touchline and driving forward!)
                const crossZ = ux * toOppZ - uz * toOppX;
                let cutSign = crossZ >= 0 ? -1 : 1;
                if (p.z < 9) cutSign = 1;
                else if (p.z > 59) cutSign = -1;
                const cutAng = cutSign * (0.52 + w.rand() * 0.16);
                const ca = Math.cos(cutAng), sa = Math.sin(cutAng);
                const fx = ux * ca - uz * sa, fz = ux * sa + uz * ca;
                const burstX = clamp(p.x + fx * 2.6, 0.8, 104.2);
                const burstZ = clamp(p.z + fz * 2.6, 0.8, 67.2);
                const knockSpd = clamp(4.2 + 0.28 * p.run + w.rand() * 0.5, 4.4, 6.6);
                strike(b, burstX, burstZ, knockSpd);
                p.lastContact = w.t; p.touch = w.t + 0.24;
                p.graceUntil = Math.max(p.graceUntil || 0, w.t + 0.52);
                w.claimUntil = Math.max(w.claimUntil || 0, w.t + 0.44);
                nearOpp.lock = Math.max(nearOpp.lock, w.t + 0.24);
                nearOpp.ready = Math.max(nearOpp.ready, w.t + 0.44);
                nearOpp.tryAt = Math.max(nearOpp.tryAt || 0, w.t + 0.76);
                note(w, 'stagger', nearOpp, { from: p.id, feint: true });
                if (w.teamStats?.[p.s]) w.teamStats[p.s].carries++;
                note(w, 'drive', p, { foot: p.foot, feint: true, roundGk: !!a.roundGk, bigTouch: true });
                target(p, burstX, burstZ, Math.min(topSpeed(p), 7.6), 'feint');
              }
            }
          }
        }
        if (!didFeint) {
          // Speed-adaptive big sprint touches in genuine open space vs tight close control in traffic!
          const bigTouch = clamp((speed - 4.45) / 2.2, 0, 1) * clamp((oppBallDist - 2.9) / 3.4, 0, 1);
          const dt = 0.19 + 0.016 * speed + bigTouch * 0.13;
          const lead = 0.50 + 0.025 * speed + bigTouch * (0.55 + 0.026 * p.dribble);
          const pace = Math.min(v, speed + 0.45, topSpeed(p));
          const x = clamp(p.x + (p.vx * 0.76 + ux * pace * 0.24) * dt + ux * lead, 0.5, 104.5);
          const z = clamp(p.z + (p.vz * 0.76 + uz * pace * 0.24) * dt + uz * lead, 0.5, 67.5);
          // Compensate for authentic V8.4-C.10 U3 stronger grass rolling friction during dribble touches
          const drive = clamp(gap(b, { x, z }) / dt + 0.68, 0, 9.5);
          strike(b, x, z, drive); p.lastContact = w.t; p.touch = w.t + dt;
          if (bigTouch > 0.18) p.graceUntil = Math.max(p.graceUntil || 0, w.t + dt + 0.22);
          if (w.teamStats?.[p.s]) w.teamStats[p.s].carries++;
          note(w, 'drive', p, { foot: p.foot, bigTouch: bigTouch > 0.35 });
        }
      }
    }
  } else target(p, b.x + b.vx * 0.28, b.z + b.vz * 0.28, Math.max(7.4, len(p.vx, p.vz) + 1.4), 'receive');
}
