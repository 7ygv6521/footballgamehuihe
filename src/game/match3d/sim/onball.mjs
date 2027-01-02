import { bearing, sine, cosine } from './world.mjs';
import { topSpeed, dribbleTopSpeed, clamp, len, gap, wrap, dir, depth, pos, target, note, strike, obeyFactor, recordAceTrigger, hasSkill, wakeTeam } from './world.mjs';
import { crowdAhead, corridorDensity, pitchXT, goalAccess, weakSideSwitchValue, turnoverDanger, softmaxPick, formationMaturity, effectiveDNA, playerAttackDrive, restDefenseCount, goalWindowReading } from './spatial.mjs';
import { getCohesion, getTeamBrain, evaluateTwoPly } from './team-brain.mjs';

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
  const isPassAce = hasSkill(p, 'through_pass') || hasSkill(p, 'whipped_cross') || hasSkill(p, 'set_piece') || hasSkill(p, 'trivela_switch');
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
      trapBeat: 0.16,
      scanBase: 0.34,
      turnDelayScale: 0.09,
      hesitateProb: 0.17,    // Occasional deliberate pause/disguise look
      leadSkill: 0.86,
      leadJitter: 0.02,
      blockWeight: 12.2,
      passErrMult: 0.22,
      passSpeedMult: 1.00,
      weightJitter: 0.012,
      oneTouchCone: 1.38,
      oneTouchMult: 0.78,
    };
  }
  if (skill >= 5.65) {
    // Tier 2: Regular pro (reliable routine ground passes, visibly slows to scan, realistic pressure sensitivity)
    return {
      tier: 'regular',
      skill,
      coneClear: 1.38,       // ~79 deg natural forward FOV
      conePenPerRad: 2.35,
      trapBeat: 0.24,
      scanBase: 0.48,
      turnDelayScale: 0.15,
      hesitateProb: 0.26,
      leadSkill: 0.82,
      leadJitter: 0.10,
      blockWeight: 8.6,
      passErrMult: 0.94,
      passSpeedMult: 1.00,
      weightJitter: 0.055,
      oneTouchCone: 1.12,
      oneTouchMult: 0.45,
    };
  }
  // Tier 3: Championship / Physical stopper (sound pro fundamentals on calm short passes; noticeably rougher under tight pressure, awkward turns, or long range!)
  return {
    tier: 'rough',
    skill,
    coneClear: 1.18,         // ~68 deg narrower vision
    conePenPerRad: 2.95,
    trapBeat: 0.29,
    scanBase: 0.60,
    turnDelayScale: 0.20,
    hesitateProb: 0.36,
    leadSkill: 0.65,
    leadJitter: 0.20,
    blockWeight: 5.6,
    passErrMult: 1.62,
    passSpeedMult: 0.96,
    weightJitter: 0.105,
    oneTouchCone: 0.94,
    oneTouchMult: 0.20,
  };
}

export function gain(w, p, ctx = {}) {
  if (gap(p, w.ball) > (ctx.catchHands ? 2.65 : ctx.chestTrap ? 0.92 : 0.8)) throw Error('control beyond reach');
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
    w.lastTurnoverAt = w.t;
    w.lastTurnoverSide = 1 - p.s;
    if (w.counterWindowUntil) w.counterWindowUntil[p.s] = w.t + 6.0;
    if (w.teamStats?.[p.s] && depth(w, p.s, p.x) > 56) w.teamStats[p.s].highRegains++;
    // Instant attacking transition burst + immediate defensive reaction on own-half turnovers!
    const ownHalfLoss = depth(w, 1 - p.s, p.x) < 42;
    wakeTeam(w, p.s, 0.025);
    wakeTeam(w, 1 - p.s, ownHalfLoss ? 0.015 : 0.025);
  }
  const vp = passVisionProfile(p);
  const st = p.style || { tempoIQ: 0.5, dribbleDrive: 0.4, surgeDrive: 0.35, holdUpPower: 0.45, markTightness: 0.5, offballSlip: 0.48 };
  w.deflected = null; w.own = p; w.last = p; w.flight = null; p.since = w.t;
  p.lastContact = w.t; p.pending = null; p.idea = null; p.scrumSince = 0; p.trapYaw = p.yaw; p.scannedThisPoss = false;
  p.carryStartX = p.x; p.carryStartZ = p.z; p.surgeAnnounced = false;
  p.aceAssistUntil = friendlyAcePass ? (w.t + 3.8) : 0;

  let isHeavy = false;
  let isChest = false;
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
    const pushSpd = clamp(2.2 + pSpd * 0.34, 2.2, 3.6);
    b.vx = pushX * pushSpd;
    b.vz = pushZ * pushSpd;
    b.vy = 0; b.spinY = 0; b.spinTop = 0;
    p.touch = w.t + 0.22;
    p.graceUntil = w.t + 0.62;
    w.claimUntil = Math.max(w.claimUntil || 0, w.t + 0.56);
    p.next = w.t + 0.30 + w.rand() * 0.06;
    p.face = bearing(pushX, pushZ);
    p.faceUntil = w.t + 0.22;
    const driveX = clamp(b.x + pushX * 3.8, 0.6, 104.4);
    const driveZ = clamp(b.z + pushZ * 3.8, 0.6, 67.4);
    const drivePace = clamp(Math.max(pSpd, pushSpd + 2.2), 5.0, dribbleTopSpeed(p));
    p.idea = { type: 'carry', x: driveX, z: driveZ, pace: drivePace };
    target(p, driveX, driveZ, drivePace, 'drive');
  } else if (ctx.chestTrap && p.i && inY >= 0.78) {
    // Authentic Two-Phase Chest Cushion: ball absorbs impact off the chest, pops gently forward & slightly upward,
    // then drops cleanly 0.9–1.8m ahead onto grass so the receiver steps smoothly into hold-up, scan, or burst!
    isChest = true;
    const [opp, oppDist] = nearest(w, 1 - p.s, p);
    const pSpd = len(p.vx, p.vz);
    const dTeam = dir(w, p.s);
    const qChest = clamp(0.42 + 0.055 * p.control + 0.22 * st.holdUpPower + 0.035 * clamp(p.formTier || 0, -2, 2) - 0.016 * Math.max(0, inV - 14.5) - (oppDist < 2.2 ? 0.12 : 0), 0.24, 0.97);
    isHeavy = w.rand() > clamp(qChest + 0.14, 0.45, 0.96);

    let dirX = pSpd > 0.85 ? p.vx / pSpd : dTeam * 0.88;
    let dirZ = pSpd > 0.85 ? p.vz / pSpd : clamp((34 - p.z) * 0.025, -0.35, 0.35);
    if (opp && oppDist < 4.0) {
      const avX = p.x - opp.x, avZ = p.z - opp.z, avL = Math.max(0.05, len(avX, avZ));
      dirX = dirX * 0.45 + (avX / avL) * 0.55;
      dirZ = dirZ * 0.45 + (avZ / avL) * 0.55;
    } else if (oppDist >= 4.0) {
      dirX = dirX * 0.52 + dTeam * 0.48;
      dirZ = dirZ * 0.65 + clamp((34 - p.z) * 0.025, -0.32, 0.32) * 0.35;
    }
    const dl = Math.max(0.01, len(dirX, dirZ));
    dirX /= dl; dirZ /= dl;
    const dropSpd = isHeavy
      ? clamp(3.3 + (1 - qChest) * 1.65 + w.rand() * 0.45, 3.2, 5.1)
      : clamp(1.55 + pSpd * 0.42 + (1 - qChest) * 1.15, 1.5, 3.6);
    b.y = clamp(inY, 1.02, 1.54);
    b.vx = dirX * dropSpd + inVx * 0.05;
    b.vz = dirZ * dropSpd + inVz * 0.05;
    b.vy = clamp((isHeavy ? 1.65 : 0.95) + (1 - qChest) * 0.85, 0.85, 2.35);
    b.spinY *= 0.15;
    b.spinTop *= 0.15;
    p.face = bearing(dirX, dirZ);
    p.faceUntil = w.t + 0.32;
    p.touch = w.t + 0.34;
    p.graceUntil = w.t + 0.68;
    w.claimUntil = Math.max(w.claimUntil || 0, w.t + (isHeavy ? 0.24 : 0.52));
    const curDChest = depth(w, p.s, p.x);
    const inBoxChest = curDChest >= 87.5 && Math.abs(p.z - 34) <= 20.16;
    p.next = w.t + (inBoxChest ? 0.24 : (0.30 + (1 - st.tempoIQ) * 0.22 + (isHeavy ? 0.12 : 0)));
    const stepX = clamp(p.x + dirX * 1.4, 0.6, 104.4);
    const stepZ = clamp(p.z + dirZ * 1.4, 0.6, 67.4);
    target(p, stepX, stepZ, clamp(Math.max(2.6, dropSpd * 1.12), 2.6, dribbleTopSpeed(p)), 'receive');
  } else {
    // V8.4-C.10.1 Authentic Pro First Touch: sound fundamentals on routine unpressured passes;
    // heavy touches occur ONLY on genuinely fizzing passes (>15.6m/s), aerial drops (>0.56m), or tightly pressured receptions!
    const [opp, oppDist] = nearest(w, 1 - p.s, p);
    const pSpd = len(p.vx, p.vz);
    const dTeam = dir(w, p.s);
    const formBoost = 0.038 * clamp(p.formTier || 0, -2, 2);
    const aceTouchBoost = (friendlyAcePass ? 0.14 : 0) + (hasSkill(p, 'poacher') && depth(w, p.s, p.x) > 80 ? 0.10 : 0) + (hasSkill(p, 'press_resist') ? 0.08 : 0);
    const qTouch = clamp(
      0.52 + 0.064 * p.control + formBoost + aceTouchBoost
      - 0.022 * Math.max(0, inV - 11.2)
      - (inY > 0.46 ? 0.20 : inY > 0.32 ? 0.06 : 0)
      - (oppDist < 2.25 ? 0.12 : 0),
      0.20, 0.98
    );
    const hbSpd = w.tuning?.hardBallSpd ?? 13.0;
    const hardBall = inV > hbSpd || inY > 0.44 || (oppDist < 2.25 && inV > (hbSpd === 13.0 ? 8.6 : hbSpd * (8.6 / 13.0)));
    isHeavy = !friendlyAcePass && hardBall && w.rand() > clamp(qTouch + 0.07, 0.30, 0.955);

    // V5.3 Half-Turn Reception IQ: when space ahead is open (>4.2m) & touch is clean, high-IQ players open their body
    // on the half-turn toward goal instead of trapping dead back-to-goal!
    const fwdYaw = pSpd > 0.85 ? bearing(p.vx, p.vz) : p.yaw;
    let dirX = pSpd > 0.9 ? p.vx / pSpd : dTeam * 0.82;
    let dirZ = pSpd > 0.9 ? p.vz / pSpd : (34 - p.z) * 0.018;
    const openHalfTurn = !isHeavy && p.i && oppDist >= 4.2 && (p.mental || 5.5) >= 4.2 && depth(w, p.s, p.x) >= 24 && depth(w, p.s, p.x) <= 86;
    if (openHalfTurn) {
      const turnWeight = clamp(((p.mental || 5.5) - 3.8) / 4.8, 0.35, 0.88);
      dirX = dirX * (1 - turnWeight) + dTeam * turnWeight;
      dirZ = dirZ * (1 - turnWeight) + clamp((34 - p.z) * 0.03, -0.35, 0.35) * turnWeight;
      const halfYaw = bearing(dirX, dirZ);
      p.yaw = wrap(p.yaw + clamp(wrap(halfYaw - p.yaw), -1.45, 1.45) * clamp(0.55 + turnWeight * 0.42, 0.65, 0.95));
      p.face = halfYaw;
      p.faceUntil = w.t + 0.28;
    } else if (opp && oppDist < 3.6) {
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
        ? clamp(0.16 + (1 - qTouch) * 0.12, 0.14, 0.26)
        : clamp(0.05 + (1 - qTouch) * 0.06, 0.04, 0.12);
      // Heavy touch pops 1.9-3.4m forward in front of feet (3.9-5.6m/s under turf drag) instead of leaking behind heel;
      // clean touch cushions snugly into feet/stride so carrier controls immediately without losing reach!
      const leadSpd = isHeavy
        ? clamp(3.95 + pSpd * 0.22 + (1 - qTouch) * 1.25 + w.rand() * 0.50, 3.9, 5.6)
        : clamp(0.65 + pSpd * 0.68 + (inV > 14 ? 0.25 : 0.05), 0.65, 4.9);
      const jitter = isHeavy ? (w.rand() - 0.5) * 0.85 : (w.rand() - 0.5) * 0.14;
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
        if (outSpd < 3.95 && outSpd > 0.01) { outVx *= 3.95 / outSpd; outVz *= 3.95 / outSpd; outSpd = 3.95; }
      }
      const maxOut = isHeavy ? 5.65 : clamp(1.35 + pSpd * 0.76, 1.40, 5.2);
      if (outSpd > maxOut && outSpd > 0.01) { outVx *= maxOut / outSpd; outVz *= maxOut / outSpd; }
      b.vx = outVx;
      b.vz = outVz;
      // Natural turf hop when cushioning a dropping aerial ball
      b.vy = inY > 0.40
        ? clamp((isHeavy ? 0.82 : 0.38) + inY * (isHeavy ? 0.52 : 0.32) * (1.2 - qTouch * 0.45), 0.34, isHeavy ? 1.65 : 1.05)
        : (isHeavy ? 0.28 : 0);
      b.spinY *= 0.22;
      b.spinTop *= 0.22;
      p.touch = w.t + (isHeavy ? 0.24 : 0.14);
      p.graceUntil = w.t + (isHeavy ? 0.54 : 0.52);
      w.claimUntil = Math.max(w.claimUntil || 0, w.t + (turnover ? 0.82 : isHeavy ? 0.16 : oppDist < 1.8 ? 0.44 : 0.28));
    } else {
      // Slow rolling / loose ball recovery: steer smoothly forward/away from any close opponent
      const recSpd = clamp(0.70 + pSpd * 0.50, 0.70, 2.4);
      b.vx = dirX * recSpd;
      b.vz = dirZ * recSpd;
      b.vy = 0; b.spinY = 0; b.spinTop = 0;
      p.touch = w.t + 0.14;
      p.graceUntil = w.t + 0.50;
      w.claimUntil = Math.max(w.claimUntil || 0, w.t + (turnover ? 0.82 : oppDist < 1.8 ? 0.44 : 0.28));
    }
    // Style-driven post-trap settle & observation beat (no longer "everyone is Xavi" 0.03s instant pass after D>64m!)
    const curDTrap = depth(w, p.s, p.x);
    const inOppBoxNow = curDTrap >= 88.5 && Math.abs(p.z - 34) <= 20.16;
    const aceShootReady = (hasSkill(p, 'poacher') && curDTrap >= 88.0) || ((hasSkill(p, 'long_shot') || hasSkill(p, 'finesse_curler')) && curDTrap > 70 && oppDist > 2.4) || (friendlyAcePass && curDTrap > 76);
    const styleSettle = clamp(1.38 - st.tempoIQ * 0.72 + st.dribbleDrive * 0.20, 0.50, 1.52);
    const trapScale = inOppBoxNow ? 0.08
      : aceShootReady ? 0.24
      : curDTrap > 72 ? (0.48 * styleSettle)
      : (oppDist < 2.6 ? 0.68 * styleSettle : 1.05 * styleSettle);
    const scanMultTrap = w.tuning?.scanDelayMult ?? 1;
    const cohGain = getCohesion(w, p.s);
    const cohTrapMult = 1 - 0.18 * cohGain.elite + 0.14 * cohGain.rust;
    const minSettle = (inOppBoxNow || aceShootReady) ? 0.04 : (0.12 + (1 - st.tempoIQ) * 0.24) * scanMultTrap;
    p.next = w.t + Math.max(minSettle, (vp.trapBeat * scanMultTrap * cohTrapMult + (isHeavy ? 0.13 : 0)) * trapScale) + w.rand() * 0.05;
    if (!isHeavy) p.graceUntil = Math.max(p.graceUntil, p.next + 0.18);
  }
  p.lastTrapHeavy = isHeavy;
  p.lastTrapAt = w.t;
  p.giveGoUntil = 0;
  // Track team possession momentum so sterile own-half horizontal cycling naturally escalates into forward progression!
  const gainD = depth(w, p.s, p.x);
  if (!w.possState || w.possState.side !== p.s) {
    w.possState = { side: p.s, startT: w.t, maxDepth: gainD, stallPasses: 0 };
  } else if (gainD > w.possState.maxDepth + 7.5) {
    w.possState.maxDepth = gainD;
    w.possState.stallPasses = 0;
  }
  note(w, 'trap', p, { chest: isChest, heavy: isHeavy, inSpeed: +inV.toFixed(1), inY: +inY.toFixed(2) });
}

function value(w, p) {
  const d = dir(w, p.s), D = depth(w, p.s, p.x), g = 105 - D, u = Math.abs(p.z - 34);
  const opposing = w.teams[1 - p.s], pressure = nearest(w, 1 - p.s, p)[1];
  const goal = pos(w, p.s, 105, 34), range = gap(p, goal);
  const deep = D > 85 && u > 14, carryTime = w.t - p.since;
  const line = offLine(w, p.s);
  const dna = effectiveDNA(w, p.s, p);
  const brain = getTeamBrain(w, p.s);
  const focusLane = w.lanes?.[p.s] || 'balanced';
  const targetWingSign = focusLane === 'left' ? -d : focusLane === 'right' ? d : 0;
  const obey = obeyFactor(w, p);
  const tactObey = obey >= 0.76 ? obey : clamp((obey - 0.56) * 0.35, 0, 0.08);
  const indWeight = clamp(1.32 - 0.32 * obey, 0.72, 1.38);
  const invertedSide = p.foot * Math.sign(p.z - 34 || 1) * d > 0;
  const vp = passVisionProfile(p);
  const facingGoalCos = cosine(wrap(bearing(goal.x - p.x, 34 - p.z) - p.yaw));

  // Shared Ecological Perception (ZERO oppOrder cheating — reads ONLY real pitch geometry & players!)
  const danger = turnoverDanger(D);
  const corr = corridorDensity(w, p.s);
  const curXT = pitchXT(D, u);
  const { possAge, maturity } = formationMaturity(w, p.s);
  const freshUnspread = maturity < 0.68 && possAge < 2.8 && D >= 32 && D <= 58;
  const stallCount = (w.possState?.side === p.s) ? (w.possState.stallPasses || 0) : 0;
  const fwdLaneProbe = p.i ? crowdAhead(w, p, p.x + d * 12.0, p.z, 12.0, 3.8) : { oppCnt: 0, nearestOpp: 99, trapped: false };
  const fwdCrowdProbe = p.i ? crowdAhead(w, p, p.x + d * 11.5, p.z, 11.5, 6.0) : { oppCnt: 0, nearestOpp: 99, trapped: false };
  const frontOppDist = fwdLaneProbe.nearestOpp;
  const hasOpenGrassAhead = Boolean(p.i && !dna.lowDefClear && fwdLaneProbe.oppCnt === 0 && pressure >= 3.8 && D < 84);
  const forwardBlocked = fwdLaneProbe.oppCnt >= 1 && frontOppDist < 6.5 || fwdCrowdProbe.oppCnt >= 2 || pressure < 3.2;
  const recklessCarry = clamp(((p.pref.xBall || 0) * 0.22 + (p.dribble - 6.8) * 0.07 + (6.0 - (p.mental || 5.5)) * 0.07 + Math.max(0, dna.urgency) * 0.08), 0, 0.42);
  const defsAheadOfP = opposing.filter(q => q.i && !q.out && depth(w, p.s, q.x) > D - 0.8 && Math.abs(q.z - p.z) < 7.5).length;
  // Unified Ecological Goal-Corridor Access (0..1): shared by carry, pass & shot so ALL actions compete on Marginal EV (ΔEV)!
  const myGoalAcc = p.i ? goalAccess(w, p.s, p) : { access: 0, clearRunM: 0, nearOpp: 99, blockers: 9, gkCommitted: 0 };
  const myAccess = myGoalAcc.access;
  const goalDirAng = bearing(goal.x - p.x, 34 - p.z);

  const oppGkVal = opposing[0];
  const gkDistVal = oppGkVal && !oppGkVal.out ? gap(p, oppGkVal) : 99;
  const gkOffLineVal = oppGkVal && !oppGkVal.out ? depth(w, 1 - p.s, oppGkVal.x) : 0;
  const isLongAce = hasSkill(p, 'long_shot');
  const isPoacherAce = hasSkill(p, 'poacher');
  const isFinesseAce = hasSkill(p, 'finesse_curler');
  const aceAssistNow = w.t < (p.aceAssistUntil || 0);
  const shootSkill = clamp(((p.shoot || 5) - 4.0) / 5.2 + 0.04 * clamp(p.formTier || 0, -2, 2) + (aceAssistNow ? 0.12 : 0), 0.12, 1.18);

  // Shared Goal-Mouth Solid-Angle & Flight-Reaction Shot Valuation (used both for immediate Shot and 1s Carry Continuation!)
  function evaluateShotEV(ptX, ptZ, yawNow, pressNow, futureDt = 0) {
    const ptD = depth(w, p.s, ptX);
    const ptG = Math.max(0.35, 105 - ptD);
    const ptU = Math.abs(ptZ - 34);
    const ptRange = Math.hypot(ptG, ptU);
    if (ptRange >= 32 || ptG <= 0.3) return { score: -50, pGoal: 0, inCurlZone: false, gw: null, congestion: 9 };
    const pt = { x: ptX, z: ptZ };
    let congestion = 0;
    for (const f of opposing) {
      if (!f.out && f.i) {
        const fx = futureDt > 0 ? clamp(f.x + f.vx * Math.min(0.45, futureDt * 0.55), 0.5, 104.5) : f.x;
        const fz = futureDt > 0 ? clamp(f.z + f.vz * Math.min(0.45, futureDt * 0.55), 0.5, 67.5) : f.z;
        const [t, h] = aimLine(pt, goal, { x: fx, z: fz });
        if (t > 0 && t < 1) congestion += Math.max(0, 1 - h / 1.52);
      }
    }
    const inCurl = isFinesseAce && ptD >= 78 && ptU >= 4.2 && ptU <= 18.5 && ptRange <= 25.0 && congestion < 1.25;
    const alphaGoal = Math.atan2(7.32 * ptG, Math.max(0.5, ptG * ptG + ptU * ptU - 13.3956));
    const effAlpha = alphaGoal * (1 + (inCurl ? 0.28 : 0) + (isPoacherAce && ptRange <= 16.5 ? 0.20 : 0) + (invertedSide && ptU > 4.5 ? 0.07 : 0));
    const pLane = Math.exp(-0.34 * congestion);
    // Physical GK flight-time & sightline reaction decay: an unsighted GK behind traffic reacts later than a GK with a 100% clear 24m 1v1 sightline!
    const excessR = Math.max(0, ptRange - 11.2);
    const farR = Math.max(0, ptRange - 15.6);
    const clearSight = Math.exp(-congestion * 2.2);
    const flightSaveDecay = Math.exp(
      -excessR * (isLongAce || inCurl ? 0.028 : 0.045)
      - farR * (isLongAce ? 0.033 : inCurl ? 0.043 : (0.086 + 0.030 * clearSight))
    );

    const ptGoalAng = bearing(goal.x - ptX, 34 - ptZ);
    const shotTurnAng = Math.abs(wrap(ptGoalAng - yawNow));
    const turnRateShot = 4.0 + 0.30 * (p.control || 5.5) + (hasSkill(p, 'press_resist') ? 0.55 : 0);
    const tauTurnShot = Math.max(0, shotTurnAng - 0.62) / turnRateShot;
    const pTurnSafe = clamp(1 - tauTurnShot * (0.36 + Math.max(0, 2.6 - pressNow) * 0.45), 0.22, 1.0);
    const offBalancePen = Math.max(0, shotTurnAng - 1.25) * (4.6 + Math.max(0, 2.8 - pressNow) * 2.5);

    const gw = goalWindowReading(w, p.s, pt);
    // GK is only exposed to a non-chip drive when standing disproportionately high relative to shot distance (not at 5m vs a 24m shot!)
    const gkOverStep = gkOffLineVal - ptRange * 0.36;
    const gkExposedBonus = ((oppGkVal && !oppGkVal.out && gkOverStep > 0.4 && defsAheadOfP <= 1) ? clamp(gkOverStep * 0.045, 0, 0.18) : 0)
      + Math.max(0, gw.exposureBoost) * (ptRange <= 17.5 ? 0.55 : 0.22);
    const pGoal = clamp((1 - Math.exp(-2.85 * effAlpha)) * flightSaveDecay * pLane * pTurnSafe * (0.76 + 0.46 * shootSkill + gkExposedBonus), 0.005, 0.96);

    const evGoal = pGoal * 114.0;
    const evRebound = pLane * pTurnSafe * clamp(effAlpha * 0.95, 0.10, 0.48) * (ptRange <= 17.5 ? 9.5 : 4.5);
    const blockRiskCost = (1 - pLane * pTurnSafe) * clamp((ptRange - 15.0) * 0.62, 1.0, 6.8)
      + (pressNow < 2.05 && ptRange > 16.5 ? (2.05 - pressNow) * clamp((ptRange - 15.0) * 0.55, 1.0, 4.8) : 0)
      + offBalancePen;
    const aceShotDrive = (isLongAce && ptRange > 16.5 && ptRange <= 28.5 && congestion < 1.0 ? 4.2 : 0)
      + (inCurl ? 3.5 : 0)
      + (isPoacherAce && ptRange <= 16.0 && congestion < 1.25 ? 2.8 : 0);
    const lateUrgencyShot = dna.urgency > 0.35 && ptRange < 24.0 && congestion < 1.6
      ? dna.urgency * (2.6 + Math.max(0, 6.2 - (p.mental || 5.5)) * 0.65)
      : 0;
    const personalShotBias = 0.80 * p.pref.xFinish * indWeight + (dna.directness - 0.48) * 1.8;
    const score = evGoal + evRebound - blockRiskCost + aceShotDrive + lateUrgencyShot + personalShotBias;
    return { score, pGoal, inCurlZone: inCurl, gw, congestion };
  }

  let plan = { score: -100 };
  const candidates = [];
  function offer(type, x, z, score, extra = {}) {
    const item = { type, x, z, score, ...extra };
    candidates.push(item);
    if (score > plan.score) plan = item;
  }

  let inBox = 0;
  for (const f of w.teams[p.s]) if (!f.out && p !== f && depth(w, p.s, f.x) > 86 && Math.abs(f.z - 34) < 17) inBox++;
  const forward = deep ? bearing(34 - p.z, Math.max(0.2, g - 5)) : bearing((34 - p.z) * 0.64, Math.max(3, g - 1));

  // 1. CARRY OPTIONS (unified ΔEV: Bellman multi-step sprint continuation + open-grass progression + isolated 1v1 take-ons - crowd turnover cost)
  for (const turn of [0, 0.42, -0.42, 0.86, -0.86, 1.33, -1.33, 2.08, -2.08]) {
    const a = forward + turn, x = p.x + d * 5.1 * cosine(a), z = p.z + 5.1 * sine(a);
    if (x < 0.55 || x > 104.45 || z < 0.6 || z > 67.4) continue;
    let room = 8, rayFreeM = 15.0;
    const rux = (x - p.x) / 5.1, ruz = (z - p.z) / 5.1;
    for (const q of opposing) if (!q.out) {
      const qpx = q.x + q.vx * 0.27, qpz = q.z + q.vz * 0.27;
      const [t, h] = aimLine(p, { x, z }, { x: qpx, z: qpz });
      room = Math.min(room, h + (1 - t) * 0.45);
      if (q.i) {
        const fwdM = (qpx - p.x) * rux + (qpz - p.z) * ruz;
        const latM = Math.abs((qpx - p.x) * ruz - (qpz - p.z) * rux);
        if (fwdM > -0.4 && latM < 3.4 + Math.max(0, fwdM) * 0.16 && fwdM < rayFreeM) {
          rayFreeM = Math.max(0, fwdM);
        }
      }
    }
    const zNew = Math.abs(z - 34);
    const dxFwd = d * (x - p.x);

    // Smooth DNA & lane directional preference
    let carryBias = 0;
    if (dxFwd > 1.5 && zNew > 13 && D < 86) carryBias += (dna.width - 0.96) * 14.0 * tactObey;
    if (pressure > 2.8 && dxFwd > 1.0) carryBias += (dna.patience - 0.55) * 1.8 * tactObey;
    if (dna.inCounter && dxFwd > 2.0) carryBias += 2.2 * tactObey;
    if (dna.lowDefClear && D < 38) carryBias -= 1.6 * tactObey;
    if (targetWingSign !== 0) {
      if (Math.sign(z - 34) === targetWingSign && zNew > 9.5) carryBias += 2.30 * tactObey;
      else if (Math.sign(z - 34) === -targetWingSign && zNew > 11) carryBias -= 1.35 * tactObey;
    } else if (focusLane === 'center') {
      carryBias += (zNew < 13.5 ? 1.85 : -0.95) * tactObey;
    }
    if (D > 68 && u > 12) {
      if (invertedSide && zNew < u && dna.crossBias < 0.75) carryBias += 0.95;
      else if ((!invertedSide || dna.crossBias >= 0.75) && zNew >= u) carryBias += 0.70;
    }
    if (dna.urgency < -0.35 && D >= 48 && zNew > 15 && room > 2.6 && carryTime < 1.5) {
      carryBias += (-dna.urgency) * 1.6;
    }

    const crowd = p.i ? crowdAhead(w, p, x, z, 10.5, 5.4) : { oppCnt: 0, mateCnt: 0, netCrowd: 0, nearestOpp: 99, trapped: false };
    const crowdDivePen = (D < 86 && crowd.trapped)
      ? (8.4 + 9.2 * danger + Math.max(0, crowd.netCrowd - 1) * 2.5) * (1 - recklessCarry * 0.7)
      : (D < 82 && crowd.oppCnt >= 2 && (crowd.netCrowd >= 1 || crowd.nearestOpp < 3.4))
        ? (3.8 + 4.4 * danger) * (1 - recklessCarry * 0.6)
        : 0;
    const unspreadCarryPen = (freshUnspread && crowd.oppCnt >= 1 && dxFwd > 1.2) ? (3.6 * (1 - maturity)) : 0;

    // Multi-step runway lookahead: unobstructed forward carries evaluate the real xT they reach as they eat open grass!
    const goalAlign = dxFwd > 0.4 ? clamp(cosine(wrap(bearing(x - p.x, z - p.z) - goalDirAng)), 0, 1) : 0;
    const openStepLook = (dxFwd > 1.2 && rayFreeM >= 7.0 && !crowd.trapped) ? clamp((rayFreeM - 5.0) * 0.48 * (dxFwd / 5.1), 0, 5.5) : 0;
    const runwayExtra = Math.max(openStepLook, (myAccess > 0.14 && goalAlign > 0.55 && room > 1.7 && !crowd.trapped)
      ? clamp(myGoalAcc.clearRunM * 0.45 * goalAlign, 0, 8.5)
      : 0);
    const lookD = clamp(depth(w, p.s, x) + runwayExtra, 0, 102);
    const lookU = runwayExtra > 0 ? Math.max(0, zNew - runwayExtra * 0.18) : zNew;
    const carryNextXT = pitchXT(lookD, lookU);
    const xtCarryGain = (carryNextXT - curXT) * (crowd.oppCnt === 0 ? 2.55 : crowd.trapped ? 0.18 : 0.95);

    // Universal Open-Grass Progression Utility: ANY outfielder with empty grass ahead carries forward to gain territory & draw a defender out of shape!
    const cbCoverOk = !p.back || p.wide || restDefenseCount(w, p.s, D, p) >= 2;
    const openSpaceFactor = (p.i && cbCoverOk && !dna.lowDefClear && dxFwd > 1.4 && room >= 2.6 && !crowd.trapped)
      ? clamp((rayFreeM - 5.2) / 7.8, 0, 1) * clamp((pressure - 3.3) / 2.2, 0, 1)
      : 0;
    const openFieldAdvance = openSpaceFactor > 0
      ? openSpaceFactor * (7.6 + 3.4 * clamp(dxFwd / 5.1, 0, 1) + Math.max(0, (p.carry || 5) - 5) * 0.30 + Math.min(2.6, stallCount * 0.9)) * clamp(1.16 - carryTime * 0.30, 0.32, 1.12)
      : 0;

    // Continuous Open-Corridor Goal Drive
    const st = p.style || { tempoIQ: 0.5, dribbleDrive: 0.4, surgeDrive: 0.35, holdUpPower: 0.45, markTightness: 0.5, offballSlip: 0.48 };
    const pAnkleBreaker = hasSkill(p, 'ankle_breaker');
    const pTurboSurge = hasSkill(p, 'turbo_surge');
    const carryWilling = Boolean(p.i && (st.dribbleDrive >= 0.24 || st.surgeDrive >= 0.28 || (p.dribble || 5) >= 6.5 || pAnkleBreaker || pTurboSurge || hasSkill(p, 'poacher')));
    const near1v1Runway = Boolean(p.i && D >= 50 && D < 95.5 && myGoalAcc.clearRunM >= 7.5 && myGoalAcc.blockers <= 1.18 && myAccess >= 0.14 && room > 1.65 && crowd.nearestOpp > 2.6);
    const corridorDrive = ((myAccess > 0.20 || (near1v1Runway && carryWilling)) && goalAlign > (near1v1Runway ? 0.44 : 0.54) && dxFwd > 0.65 && room > 1.65 && !crowd.trapped && D < 96.0)
      ? (myAccess * Math.max(0.55, goalAlign) * (11.0 + clamp((D - 50) / 36, 0, 1) * 15.5) + (near1v1Runway && carryWilling ? (6.2 + myAccess * 11.5) : 0))
      : 0;

    // Style-Driven 1v1 Take-On (strictly isolated 1v1 for true flair dribblers — never diving into 2+ defenders in own/mid third!)
    const freshLegs = clamp((p.energy - 0.48) / 0.32, 0.20, 1.0);
    const takeOnBoxFade = clamp((84 - D) / 9.0, 0, 1);
    const is1v1TakeOn = p.i && D >= 42 && D < 84 && dxFwd > 0.45 && !crowd.trapped && crowd.oppCnt === 1 && room >= 1.05 && pressure >= 1.45 && pressure <= 5.6;
    const takeOn1v1 = (is1v1TakeOn && (st.dribbleDrive >= 0.54 || pAnkleBreaker))
      ? Math.min(11.0, (Math.max(st.dribbleDrive, pAnkleBreaker ? 0.64 : 0) - 0.46) * 23.0 + (pAnkleBreaker ? 2.2 : 0)) * takeOnBoxFade * (0.65 + 0.35 * freshLegs) * (carryTime < 1.9 ? 1.0 : 0.34)
      : 0;
    const openRunwayAhead = p.i && cbCoverOk && dxFwd >= 1.85 && rayFreeM >= 9.5 && crowd.oppCnt === 0 && room >= 2.8 && !crowd.trapped && !dna.lowDefClear;
    const flankCorridorSurge = (openRunwayAhead && (st.surgeDrive >= 0.56 || st.dribbleDrive >= 0.66 || pTurboSurge))
      ? (Math.max(st.surgeDrive - 0.48, (st.dribbleDrive - 0.56) * 0.85, pTurboSurge ? 0.24 : 0) * 18.5 + (pTurboSurge ? 2.8 : 0) + (dna.inCounter ? 2.2 : 0)) * freshLegs * (carryTime < 3.4 ? 1.0 : 0.35)
      : 0;
    const holdAndCarryPace = (p.i && dxFwd > 0.45 && room >= 2.4 && rayFreeM >= 6.0 && !crowd.trapped && carryTime < 1.05 && pressure >= 2.8)
      ? (clamp(0.66 - st.tempoIQ * 0.56 + st.dribbleDrive * 0.46, 0, 0.95) * 4.4)
      : 0;

    // Proportionate final-third box break
    const clearBreakIntoBox = D >= 76 && D < 95.0 && dxFwd > 0.70 && zNew < 20.5 && room > 1.40 && pressure > 2.05 && defsAheadOfP <= 1 && !crowd.trapped;
    const crossBoxLine = clearBreakIntoBox && D >= 81.5 && D < 88.5 && depth(w, p.s, x) >= 88.7;
    const boxDriveBonus = clearBreakIntoBox ? (crossBoxLine ? 14.5 : 9.8)
      : (D >= 68 && D < 92 && dxFwd > 0.85 && room > 2.05 && zNew < 21.0 && !crowd.trapped && carryTime < 1.45) ? 3.8
      : 0;

    const starDribBonus = (crowd.oppCnt <= 1 ? 1.0 : 0.35) * (Math.max(0, p.dribble - 5.8) * 0.52 + (st.dribbleDrive - 0.42) * 3.6 + (p.pref.xBall > 0 ? p.pref.xBall * 0.75 * indWeight : p.pref.xBall * 0.50 * indWeight));
    const openDecayRelief = openSpaceFactor > 0.35 ? clamp(1 - openSpaceFactor * 0.55, 0.42, 1.0) : 1.0;
    const surgeDecayRelief = flankCorridorSurge > 3.2 ? clamp(1 - st.surgeDrive * 0.70 - (pTurboSurge ? 0.12 : 0), 0.25, 0.75) : 1.0;
    const accessDecayRelief = ((myAccess > 0.20 || (near1v1Runway && carryWilling)) && goalAlign > 0.54 && dxFwd > 0.65 && room > 1.65)
      ? clamp(1 - myAccess * 0.85, 0.16, 1.0)
      : 1.0;
    const decayRelief = Math.min(openDecayRelief, accessDecayRelief, surgeDecayRelief);
    const carryDecay = (1.30 * carryTime + 2.75 * Math.max(0, carryTime - 1.20) + 3.85 * Math.max(0, carryTime - 1.95)) * decayRelief;
    const wallPen = (3.0 * Math.max(0, 2.45 - room) + (room < 3.4 && D < 84 ? 0.95 : 0)) * (clearBreakIntoBox || corridorDrive > 6 ? 0.58 : takeOn1v1 > 2.5 ? 0.52 : 1.0);
    // Continuous crowd-turnover security cost: scales smoothly with opponent crowding & pitch turnover danger!
    const crowdSecurityPen = p.i && !near1v1Runway && takeOn1v1 < 2.5
      ? (crowd.oppCnt >= 2 ? (2.6 + danger * 4.2 + Math.max(0, 3.4 - pressure) * 2.0) : pressure < 2.35 && crowd.oppCnt >= 1 ? (2.35 - pressure) * (2.4 + danger * 1.8) : 0)
      : 0;
    const pressCarryPen = 1.60 * Math.max(0, 3.1 - pressure) * (takeOn1v1 > 2.5 ? 0.50 : 1.0) + crowdSecurityPen;

    const paceAdd = (dna.inCounter ? 0.75 : dna.attPaceBoost) + (openSpaceFactor > 0.4 || corridorDrive > 8 || flankCorridorSurge > 3.5 ? 0.55 : 0) + (pTurboSurge && room > 2.5 ? 0.50 : 0);
    const topDribCap = dribbleTopSpeed(p) + (pTurboSurge && room > 2.6 ? 0.55 : 0);
    const carryPace = clamp((D < 32 ? 4.45 : D < 58 ? 5.35 : 6.45) + 0.42 * room + 0.14 * p.carry + paceAdd, 4.25, topDribCap);

    // Bellman Multi-Step Sprint Horizon Valuation: projects along the unobstructed open runway (up to 11.2m toward the 11.5-14m 1v1 zone)
    // so breakaway carriers drive into the box instead of settling for low-xG 22-27m outside-the-box potshots!
    let bellmanShotCarryVal = -100;
    if (p.i && D >= 66 && D < 96.5 && dxFwd > 0.85 && goalAlign > 0.36 && room > 1.50 && !crowd.trapped) {
      const horizonM = (rayFreeM >= 7.0 && goalAlign >= 0.56 && g > 13.0)
        ? clamp(Math.min(rayFreeM - 1.0, g - 11.8), 5.1, 11.2)
        : 5.1;
      const hx = clamp(p.x + rux * horizonM, 1.0, 104.0);
      const hz = clamp(p.z + ruz * horizonM, 2.0, 66.0);
      const dtCarry = horizonM / Math.max(4.6, carryPace);
      const destPt = { x: hx, z: hz };
      let minPBeat = 1.0;
      let futureNearest = 9.0;
      for (const q of opposing) {
        if (!q.i || q.out) continue;
        const dDest = gap(q, destPt);
        if (dDest > 15.5) continue;
        const vDef = topSpeed(q);
        const toDestX = hx - q.x, toDestZ = hz - q.z, toDestL = Math.max(0.1, dDest);
        const alignVel = ((q.vx || 0) * toDestX + (q.vz || 0) * toDestZ) / (toDestL * Math.max(1.5, vDef));
        const turnLag = clamp(0.24 - alignVel * 0.11, 0.08, 0.36);
        const effCloseM = Math.max(0, dtCarry - turnLag) * vDef;
        const remDist = Math.max(0.3, dDest - effCloseM * 0.62);
        if (remDist < futureNearest) futureNearest = remDist;
        const isTrailingBehind = ((q.x - p.x) * rux + (q.z - p.z) * ruz) < -0.40 && gap(p, q) >= 1.85;
        const tackleRad = isTrailingBehind ? 0.86 : 1.15;
        const etaMargin = (dDest - tackleRad) / Math.max(5.2, vDef) - (dtCarry - turnLag);
        const pBeat = 1 / (1 + Math.exp(-etaMargin * 5.4));
        if (pBeat < minPBeat) minPBeat = pBeat;
      }
      let pNoGkSmother = 1.0;
      if (oppGkVal && !oppGkVal.out) {
        const gkAdvance = (defsAheadOfP === 0 ? 3.5 : 1.2) * dtCarry;
        const gkFutureDist = Math.max(0.4, gap(oppGkVal, destPt) - gkAdvance);
        pNoGkSmother = clamp((gkFutureDist - 1.45) / 2.85, 0.08, 1.0);
      }
      const carryYaw = bearing(hx - p.x, hz - p.z);
      const futureShot = evaluateShotEV(hx, hz, carryYaw, futureNearest, dtCarry);
      if (futureShot.score > 0) {
        const gammaCarry = clamp(0.93 + (st.dribbleDrive - 0.40) * 0.10 - (isLongAce && !carryWilling ? 0.08 : 0), 0.82, 0.98);
        bellmanShotCarryVal = minPBeat * pNoGkSmother * gammaCarry * futureShot.score;
      }
    }

    const baseMerit = 1.55 + Math.min(4.7, room) * 0.95 + cosine(turn) * 3.0 - wallPen - crowdDivePen - unspreadCarryPen
      + starDribBonus + takeOn1v1 + flankCorridorSurge + holdAndCarryPace + openFieldAdvance + xtCarryGain + Math.max(boxDriveBonus, corridorDrive) + Math.min(boxDriveBonus, corridorDrive) * 0.35 - carryDecay
      - pressCarryPen + (deep && !inBox ? -3 : 0) + 0.15 * (p.dribble - 5) + carryBias + (p.i === 0 ? -14 : 0);
    const merit = Math.max(baseMerit, bellmanShotCarryVal);

    offer('carry', x, z, merit, { pace: carryPace, turboSurge: Boolean(pTurboSurge && flankCorridorSurge > 4.0) });
  }

  // 1v1 Round-the-Keeper dribble when keeper rushes close and space opens
  const is1v1VsGk = Boolean(p.i && defsAheadOfP === 0 && D >= 74 && D <= 99 && u < 16 && oppGkVal && !oppGkVal.out && (gkOffLineVal > 3.6 || gkDistVal < 9.5));
  if (is1v1VsGk && gkDistVal >= 1.8 && gkDistVal <= 6.8 && p.dribble >= 5.5 && D < 97.5 && w.rand() < 0.42) {
    const roundSide = p.z >= oppGkVal.z ? 1 : -1;
    offer('carry', clamp(oppGkVal.x + d * 2.6, 2.0, 103.0), clamp(oppGkVal.z + roundSide * 3.1, 14.0, 54.0), 44 + p.dribble * 1.5, { pace: 6.40, roundGk: true });
  }

  // Back-to-Goal Hold-Up Shield (scaled by personal holdUpPower & press_resist so target-men/pivots hold off pressers!) & Corner-Flag Hold
  const stHold = p.style?.holdUpPower ?? 0.45;
  const pPressRes = hasSkill(p, 'press_resist');
  const maxShieldT = 0.78 + stHold * 1.05 + (pPressRes ? 0.35 : 0);
  if (p.i && pressure < (2.3 + stHold * 0.45 + (pPressRes ? 0.30 : 0)) && carryTime < maxShieldT) {
    const f = nearest(w, 1 - p.s, p)[0], a = bearing(p.z - f.z, p.x - f.x);
    const backToGoalBoost = (D >= 42 && D <= 88 && facingGoalCos < 0.28 && (stHold >= 0.54 || pPressRes)) ? (2.8 + stHold * 4.5 + (pPressRes ? 2.4 : 0)) : 0;
    offer('shield', clamp(p.x + cosine(a) * 1.8, 0.3, 104.7), clamp(p.z + sine(a) * 1.8, 0.3, 67.7), 5.5 + stHold * 3.4 + backToGoalBoost + dna.patience * 1.8 * obey - carryTime * (2.8 - stHold * 1.15), { pace: 2.3 });
  }
  if (deep && !inBox && pressure > 3) {
    const holdLeadBonus = dna.urgency < -0.35 ? (-dna.urgency) * 3.8 : 0;
    offer('hold', p.x - d * 1.8, p.z + (34 - p.z) * 0.08, 9.0 + holdLeadBonus - carryTime * 0.55, { pace: 1.25 });
  }

  // V6.2.3 Attribute-Driven Human FOV: vision cone scales smoothly with pass & mental IQ (never 291deg omni-vision; elite playmakers keep rare disguised/blind pass flair!)
  const visionIQ = clamp(((p.pass || 5) * 0.45 + (p.mental || 5.5) * 0.55 - 3.8) / 5.2 + ((hasSkill(p, 'through_pass') || hasSkill(p, 'whipped_cross') || hasSkill(p, 'trivela_switch')) ? 0.15 : 0), 0, 1);
  const baseCone = 1.06 + visionIQ * 0.42; // 61 deg (rough) -> 85 deg (elite) half-angle
  const preScanBonus = visionIQ * 0.16;    // up to +9 deg pre-scan memory
  const effCone = baseCone + preScanBonus + clamp((carryTime - 0.35) * 0.28, 0, 0.24);

  // Detect genuinely wide-open central tap-in / cutback teammate when carrier is at an acute wide-box angle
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

  // 2. PASS OPTIONS (unified xT * maturity * pComplete + DNA tendencies + combinations — ZERO oppOrder hacks!)
  const offTol = vp.tier === 'elite' ? 1.15 : vp.tier === 'regular' ? 1.50 : 1.90;
  let hasOpenBoxPass = false;
  const ownPS = w.tuning?.ownPassSpeed ?? 7.40;
  const frontPS = w.tuning?.frontPassSpeed ?? 8.35;
  const psMult = w.tuning?.passSpeedMult ?? 1;
  const loftBias = w.tuning?.loftBias ?? 1;
  const etaScale = (D >= 38 ? (frontPS === 8.35 ? 1 : frontPS / 8.35) : (ownPS === 7.40 ? 1 : ownPS / 7.40)) * psMult;
  const gkMaxD = 42 + dna.patience * 10;
  const crossThreshU = 15.2 - dna.crossBias * 6.4;
  const crossThreshD = 78.0 - dna.crossBias * 11.0;
  const gkSp = w.tuning?.gkShortPref ?? 1;
  const safeSideIQ = clamp(((p.mental || 5.5) - 3.8) / 4.8, 0.20, 1.0);

  for (const q of w.teams[p.s]) {
    if (p === q || q.out || (!q.i && D > gkMaxD)) continue;
    const length = gap(p, q);
    const gkAfterCatch = !p.i && Boolean(p.handsStart && w.t - p.handsStart < 6.0);
    if (length < (gkAfterCatch ? 10.2 : 3.2) || length > (dna.inCounter || dna.directness > 0.72 ? 56 : 48)) continue;
    const foot = depth(w, p.s, q.x);
    if (foot > line + offTol) continue;
    const offsideRiskPen = foot > line + 0.85 ? (foot - line - 0.85) * 4.2 : 0;

    const eta = clamp(length / ((D >= 38 ? (7.65 + length * 0.30) : (6.75 + length * 0.27)) * etaScale), 0.23, 2.10);
    const leadMult = vp.leadSkill * (1 + (w.rand() - 0.5) * vp.leadJitter);
    // Natural through-ball lead when target is genuinely sprinting into empty space behind opponent back line
    const oppLineSpace = 105 - line;
    const isPenetratingRunner = q.job === 'break' || q.job === 'channel-run' || q.job === 'third-man' || q.job === 'late-run';
    const highLineBreakRun = isPenetratingRunner && oppLineSpace >= 20 && foot >= 34 && foot < 86 && q.vx * d > 1.0 && pressure >= 1.9;
    const breakRunLead = highLineBreakRun
      ? d * clamp(3.4 + (oppLineSpace - 20) * 0.18, 3.4, 7.2)
      : (isPenetratingRunner && foot > 44 && foot < 88 && q.vx * d > 1.5 && line - foot < 10) ? d * 2.6 : 0;
    // Safe-Side Pass IQ: bias pass target 0.5-0.9m away from a closely marking defender ("pass to the safe foot")!
    let safeOffX = 0, safeOffZ = 0;
    if (q.i && !isPenetratingRunner) {
      const [qMark, qMarkD] = nearest(w, 1 - p.s, q, true);
      if (qMark && qMarkD >= 1.2 && qMarkD <= 4.8) {
        const ax = q.x - qMark.x, az = q.z - qMark.z, al = Math.max(0.1, len(ax, az));
        const shift = clamp((0.52 + 0.44 * safeSideIQ) * clamp((5.0 - qMarkD) / 3.0, 0.4, 1.0), 0.35, 0.96);
        safeOffX = (ax / al) * shift;
        safeOffZ = (az / al) * shift;
      }
    }
    let x = clamp(q.x + q.vx * eta * leadMult + breakRunLead + safeOffX, 1.0, 104.0);
    let z = clamp(q.z + q.vz * eta * leadMult + safeOffZ, 1.8, 66.2);
    let tgtDepth = depth(w, p.s, x);
    let progress = d * (x - p.x), left = Math.abs(34 - z);
    const slot = tgtDepth > 81.5 && left < 19.0;
    const inBoxPass = tgtDepth > 87.2 && left < 19.5;
    const penetratesStep = gap({ x, z }, goal) < range - 1.2 || (D < 87.2 && tgtDepth > 88.5);
    const cross = u > crossThreshU && D > crossThreshD && slot;

    const evalLane = (tx, tz) => {
      let blk = 0, sp = 12, gkBlk = false, worstF = null, worstT = 0, worstB = 0;
      const pt = { x: tx, z: tz };
      for (const f of opposing) {
        if (f.out) continue;
        const [t, h] = aimLine(w.ball, pt, f);
        const available = Math.max(0, t * eta - 0.15);
        const fpx = f.x + f.vx * Math.min(0.34, available);
        const fpz = f.z + f.vz * Math.min(0.34, available);
        const cover = len(fpx - w.ball.x - (tx - w.ball.x) * t, fpz - w.ball.z - (tz - w.ball.z) * t);
        let fb = 0;
        if (t > 0 && h < 0.79) fb = Math.max(fb, clamp(1.3 - h * 0.7));
        if (t > 0.04 && t < 1) fb = Math.max(fb, clamp(1 - (cover - 0.55) / (0.85 + 4.7 * available)));
        if (t > 0.03 && t < 0.96) fb = Math.max(fb, clamp(1 - h / (1.04 + eta * t * 1.6)));
        if (fb > worstB && t > 0.06 && t < 0.92) { worstB = fb; worstF = f; worstT = t; }
        if (fb > blk) blk = fb;
        if (!p.i && t > 0.01 && t < 0.85 && gap(p, f) < 6.4 && h < 1.85) gkBlk = true;
        sp = Math.min(sp, gap(f, pt));
      }
      return { blk, sp, gkBlk, worstF, worstT };
    };

    let laneRes = evalLane(x, z);
    let chosenCurveSign = 0;
    let leftCandBlk = laneRes.blk, rightCandBlk = laneRes.blk;
    // Bilateral 3D Pass-Corridor Solver: test BOTH +n and -n lateral curve arcs and pick the genuinely open corridor!
    if (p.i && q.i && !cross && length >= 5.5 && length <= 34 && safeSideIQ >= 0.16 && laneRes.blk >= 0.14 && laneRes.blk <= 0.95) {
      const ldx = x - w.ball.x, ldz = z - w.ball.z, ll = Math.max(0.1, len(ldx, ldz));
      const pNx = -ldz / ll, pNz = ldx / ll;
      const bypassShift = clamp(0.72 + 0.68 * safeSideIQ, 0.72, 1.44);
      const baseGapQ = gap(q, { x, z });
      let bestRes = laneRes, bestX = x, bestZ = z, bestSign = 0;
      for (const sgn of [1, -1]) {
        const candX = clamp(x + pNx * sgn * bypassShift, 1.2, 103.8);
        const candZ = clamp(z + pNz * sgn * bypassShift, 2.0, 66.0);
        if (gap(q, { x: candX, z: candZ }) > baseGapQ + 1.65) continue;
        const candRes = evalLane(candX, candZ);
        if (sgn === 1) leftCandBlk = candRes.blk; else rightCandBlk = candRes.blk;
        if (candRes.blk < bestRes.blk - 0.10 && candRes.sp >= Math.min(laneRes.sp, 1.85)) {
          bestRes = candRes; bestX = candX; bestZ = candZ; bestSign = sgn;
        }
      }
      if (bestSign !== 0) {
        x = bestX; z = bestZ;
        tgtDepth = depth(w, p.s, x);
        progress = d * (x - p.x); left = Math.abs(34 - z);
        laneRes = bestRes;
        chosenCurveSign = bestSign;
      }
    }
    const ballPath = { x, z };
    const block = laneRes.blk, space = laneRes.sp, gkCloseBlock = laneRes.gkBlk;
    if (!q.i && (block > 0.14 || space < 4.5)) continue;
    if (!p.i && gkCloseBlock && length < 12) continue;

    // V6.2.3 + V1.3 Authentic 3D Aerial & Corridor Routing: ~70% lofted whipped crosses, 3D chip when both ground corridors are pinched AND receiver has landing cushion!
    const lowCrossP1 = clamp(0.24 / loftBias, 0.08, 0.62);
    const lowCrossP2 = clamp(0.16 / loftBias, 0.05, 0.50);
    const wantLowCross = cross && q.job !== 'far-post' && length <= 26 && block < 0.55 && (q.job === 'cutback' || (D > 86 && length < 17 && w.rand() < lowCrossP1) || w.rand() < lowCrossP2);
    const chipSkilled = p.pass >= 6.8 || hasSkill(p, 'through_pass') || hasSkill(p, 'whipped_cross') || hasSkill(p, 'trivela_switch');
    const shinBlocked = opposing.some(f => {
      if (!f.i || f.out) return false;
      const gf = gap(p, f);
      if (gf > 2.0) return false;
      const [uF, hF] = aimLine(w.ball, ballPath, f);
      return uF > 0 && uF < 0.25 && hF < 0.95;
    });
    const patHold = Math.max(0, dna.patience - 0.55); // 0..0.40 continuous ball-retention discipline
    const groundPinched = laneRes.blk >= 0.28 && Math.min(leftCandBlk, rightCandBlk) >= 0.24;
    const corridorChipLoft = !wantLowCross && !shinBlocked && q.i && groundPinched && chipSkilled && length >= (19.5 + patHold * 8.0) && length <= 34.0 && space >= (3.8 + patHold * 3.4) && (progress >= 6.0 || Math.abs(z - p.z) >= 16.0);
    const highLineChip = !wantLowCross && !shinBlocked && highLineBreakRun && (chipSkilled || oppLineSpace >= 27) && length >= clamp(18.0 / Math.sqrt(loftBias), 14.5, 23) && progress >= 10.0 && block >= (chipSkilled ? 0.09 : 0.16);
    const latSpan = Math.abs(z - p.z);
    const switchLoft = !wantLowCross && !shinBlocked && q.i && block >= (patHold * 0.32) && space >= (3.2 + patHold * 1.8) && latSpan >= clamp(20.5 - (loftBias - 1) * 3.0 + patHold * 3.5, 15.5, 27) && length >= clamp(24.5 - (loftBias - 1) * 3.0 + patHold * 4.5, 18.5, 32);
    const longLoft = !wantLowCross && !shinBlocked && space >= (3.0 + patHold * 2.4) && ((length >= clamp(27.5 - (loftBias - 1) * 4.0 + patHold * 6.0, 21, 36) && block > (0.08 + patHold * 0.18)) || (length >= clamp(23.0 - (loftBias - 1) * 3.5 + patHold * 5.5, 18, 33) && block > clamp(0.20 - (loftBias - 1) * 0.08 + patHold * 0.20, 0.05, 0.42)));
    const loft = (cross && !wantLowCross && length > 11) || (!p.i && gkCloseBlock) || corridorChipLoft || highLineChip || switchLoft || longLoft || (!wantLowCross && !shinBlocked && dna.inCounter && length > 23 && progress > 15 && space >= 3.0);

    // Continuous Human FOV + Biomechanical Torso-Pivot Time Cost (short <=7.2m flicks/layoffs stay fluid; medium/long passes behind hip price in real turn time!)
    const isCleanSwitch = q.i && latSpan >= 18.0 && block < 0.18 && space >= 3.8 && Math.abs(progress) < 22;
    const targetAng = Math.abs(wrap(bearing(x - p.x, z - p.z) - p.yaw));
    const blindExcess = Math.max(0, targetAng - effCone);
    const shortFlick = q.i && length <= 7.2;
    const peripheralDiscount = targetAng <= 1.72 ? (isCleanSwitch ? 0.50 : (cross || inBoxPass || q.job === 'cutback' || q.job === 'give-and-go') ? 0.58 : 1.0) : 1.0;
    const blindSlope = (3.8 - visionIQ * 1.8) * peripheralDiscount;
    const turnRate = 3.6 + 0.30 * (p.control || 5.5) + (hasSkill(p, 'press_resist') ? 0.65 : 0);
    const tauTurn = Math.max(0, targetAng - 0.52) / turnRate;
    const turnPressCost = p.i === 0 ? 0 : tauTurn * (1.35 + Math.max(0, 3.6 - pressure) * 1.45) * (shortFlick ? 0.32 : clamp(length / 10.5, 0.80, 2.15));
    const hipBehind = Math.max(0, targetAng - 1.24);
    const behindLongCost = (p.i === 0 || shortFlick) ? 0 : hipBehind * clamp((length - 6.4) / 7.5, 0, 2.35) * (6.2 - visionIQ * 1.3);
    const visionPen = p.i === 0 ? 0 : (blindExcess * blindSlope + turnPressCost + behindLongCost);

    // Focus Lane (left / center / right)
    const targetSideSign = Math.sign(z - 34);
    let laneBonus = 0;
    if (focusLane === 'center') {
      laneBonus = (left < 13.5 ? 4.4 : left > 18.0 ? -2.6 : -0.4) * tactObey;
    } else if (targetWingSign !== 0 && !inBoxPass) {
      if (targetSideSign === targetWingSign && left > 9.5) {
        laneBonus = (7.8 + ((Math.sign(p.z - 34) !== targetWingSign || u <= 11) ? 1.65 : 0)) * tactObey;
      } else if (targetSideSign === -targetWingSign && left > 9.5) {
        laneBonus = -3.6 * tactObey;
      } else if (left <= 9.5) {
        laneBonus = -0.95 * tactObey;
      }
    }

    // Continuous DNA Pass Profile (never subsidize sterile sideways passes when open grass lies directly ahead of carrier!)
    const sterileLateralInOpenGrass = hasOpenGrassAhead && progress < 3.2 && latSpan < 17.5 && !inBoxPass && !cross;
    const stallAllowance = Math.round(clamp(1.5 + dna.patience * 5.2, 2, 7));
    let dnaBonus = 0;
    if (progress > 6 && block < 0.34) {
      dnaBonus += clamp(progress, 0, 28) * (dna.directness - 0.45) * 0.32 * tactObey;
    }
    if (dna.directness > 0.68 && !forwardBlocked && q.i && D < 66 && progress < 2.5 && pressure > 2.6 && !isCleanSwitch) {
      dnaBonus -= (dna.directness - 0.62) * 4.6 * tactObey;
    }
    if (dna.patience > 0.55) {
      const pat = (dna.patience - 0.50) * 2.0; // 0..0.9
      const techLink = clamp(((p.pass || 5.5) + (q.control || 5.5) - 10.5) / 6.5, 0.20, 1.0);
      const isRondoTriangle = q.i && !loft && length >= 4.0 && length <= 14.8 && block < 0.14 && space >= 2.0 && progress >= -5.5;
      const progOrBlocked = progress >= 1.8 || forwardBlocked || pressure < 4.5 || isCleanSwitch || q.job === 'triangle' || q.job === 'give-and-go' || q.job === 'pocket' || q.job === 'support';
      if (isRondoTriangle && progOrBlocked && !sterileLateralInOpenGrass && stallCount < stallAllowance) {
        dnaBonus += (4.4 + 3.0 * techLink + (q.job === 'triangle' || q.job === 'give-and-go' ? 2.0 : 0)) * pat * tactObey;
      } else if (length <= 20 && !loft && block < 0.18 && progOrBlocked && !sterileLateralInOpenGrass && stallCount < stallAllowance) {
        dnaBonus += 3.8 * pat * tactObey;
      }
      if (length > 23 && !isCleanSwitch && !(foot > 48 && space > 3.8 && block < 0.12)) dnaBonus -= 4.8 * pat * tactObey;
      if (D >= 48 && progress > 3.5 && length <= 19 && !loft && block < 0.20) dnaBonus += 3.4 * pat * tactObey;
      if (p.i === 0 && length <= 24) dnaBonus += 4.5 * pat;
    }
    if (sterileLateralInOpenGrass) {
      dnaBonus -= clamp((fwdLaneProbe.nearestOpp - 7.5) * 0.48, 1.2, 3.6);
    }
    if (dna.width > 1.0 && D < 82 && left > 13.5 && !sterileLateralInOpenGrass) {
      dnaBonus += (dna.width - 0.96) * 32.0 * tactObey;
    }
    if (dna.lowDefClear && D < 48 && block > 0.12) {
      dnaBonus -= 4.2 * tactObey;
    }
    if (dna.urgency < -0.35 && D >= 40 && block < 0.14 && space >= 3.4 && length <= 22) {
      dnaBonus += (-dna.urgency) * (dna.patience > 0.55 ? 3.2 : 1.6);
    }
    const longPenaltyMult = isCleanSwitch ? 0.50 : highLineBreakRun ? 0.35 : clamp(1.45 - dna.directness * 1.05, 0.42, 1.55);

    // Unified Expected-Threat (xT) * Maturity * Completion + Conditional Switch + Stall Urgency
    const passNextXT = pitchXT(tgtDepth, left);
    const effBlockForComp = corridorChipLoft ? block * 0.42 : block;
    const pComplete = clamp((1 - effBlockForComp) * clamp(space / 3.4, 0.25, 1.0), 0.10, 1.0);
    const xtPassGain = q.i ? (passNextXT - curXT) * (D < 54 ? 2.35 : 1.75) * pComplete * (freshUnspread ? (0.45 + 0.55 * maturity) : 1.0) : 0;
    let spaceVal = xtPassGain + (q.i && !dna.lowDefClear ? weakSideSwitchValue(corr, p.z, z, space, effBlockForComp, forwardBlocked) : 0);

    // Formation-Maturity Stabilization (kickoffs & compressed turnovers naturally take 1 calm opening pass before accelerating)
    if (q.i && freshUnspread) {
      if (progress > 2.0 && (block > 0.12 || space < 3.4)) {
        spaceVal -= 5.8 * (1 - maturity);
      } else if (stallCount === 0 && !sterileLateralInOpenGrass && space >= 4.0 && block < 0.10 && length <= 25 && (q.back || !q.front)) {
        spaceVal += 5.4 * (1 - maturity) + (p.prev === q.id ? -4.0 : 0);
      }
    }

    // Target crowd-trap avoidance
    if (q.i && !inBoxPass && !cross) {
      let oppAroundTarget = 0;
      for (const f of opposing) if (f.i && !f.out && gap(f, ballPath) < 6.8) oppAroundTarget++;
      if (oppAroundTarget >= 3 && space < 3.4) spaceVal -= (4.2 + 5.2 * danger);
      else if (D < 42 && progress > 4.0 && space < 3.2) spaceVal -= (3.2 - space) * 2.2;
    }

    // Purposeful circulation under pressure & progressive diagonals into open outlets
    if (q.i && !dna.lowDefClear && block < 0.16 && space >= 3.0) {
      if (forwardBlocked && D < 56 && latSpan >= 6.5 && progress >= -4.5 && progress <= 6.5 && length <= 28 && stallCount < stallAllowance) {
        spaceVal += 3.0 + (p.prev === q.id ? -4.5 : 0);
      } else if (D < 48 && latSpan >= 5.5 && progress >= 5.0 && progress <= 18.0 && length <= 28 && space >= 3.2) {
        spaceVal += 3.4 + ((q.job === 'support' || q.job === 'width' || q.job === 'triangle') ? 1.4 : 0) + (p.prev === q.id ? -3.0 : 0);
      }
    }

    // Possession Stall Urgency (continuous with dna.patience: Rondo teams build 5-6 passes before forcing; direct teams go vertical after 2!)
    if (q.i && stallCount >= stallAllowance && D < 68) {
      const urg = Math.min(4, stallCount - stallAllowance + 1) * (1 + Math.max(0, dna.urgency) * 0.45);
      if (progress < 4.0 && pressure > 2.8) spaceVal -= 2.4 * urg;
      else if (progress >= 5.5 && block < 0.22 && space >= 2.8) spaceVal += 2.2 * urg;
    }

    // GK reset under genuine pressure
    let gkResetBonus = 0;
    if (!q.i) {
      const underPress = pressure < 3.0 || facingGoalCos < -0.10;
      if (D < (34 + dna.patience * 8) && underPress) {
        gkResetBonus = 2.4 + (pressure < 2.4 ? 2.0 : 0) + (facingGoalCos < -0.10 ? 1.4 : 0) + (p.back ? 0.8 : 0) + (p.prev === q.id && pressure > 2.2 ? -6.0 : 0);
      } else {
        gkResetBonus = -4.2;
      }
    }

    // Classic Football Combinations & Final-Third Penetration (harmonized 0-60 scale, ZERO oppOrder hacks!)
    const isBoxRunnerJob = q.job === 'near-post' || q.job === 'far-post' || q.job === 'cutback' || q.job === 'pin-cb' || q.job === 'channel-run' || q.job === 'back-post';
    const isCutbackPass = q.job === 'cutback' && D > 78 && u > 10 && block < 0.36;
    const isOverlapPass = q.job === 'overlap' && progress > 1.5 && block < 0.32 && space > 2.2;
    const isThirdManPass = (q.job === 'third-man' || q.job === 'late-run') && progress > 4.0 && block < 0.24 && space > 2.3;
    const isThroughSplit = q.i && progress > 10.5 && tgtDepth > 56 && block < 0.20 && space > 2.4 && q.vx * d > 1.2;
    const isHighLineBreakPass = q.i && highLineBreakRun && progress >= 10.0 && tgtDepth >= line - 2.5 && block < 0.34 && space >= 1.9;
    const isTapInPass = openTapInId && q.id === openTapInId;
    const comboJobBonus = (q.job === 'give-and-go' ? 4.6
      : isCutbackPass ? 12.5
      : isThirdManPass ? (q.job === 'third-man' ? 6.6 : 4.8)
      : isOverlapPass ? 8.0
      : q.job === 'pocket' ? (dna.lowDefClear ? 0.8 : 4.2)
      : q.job === 'triangle' ? (dna.lowDefClear ? 0.4 : D < 78 ? 2.2 : 1.0)
      : q.job === 'break' ? 5.6
      : isBoxRunnerJob ? 7.6
      : 0) * (block < 0.42 ? 1 : 0.30)
      + (isThroughSplit ? (4.8 + dna.directness * 3.4) : 0)
      + (isHighLineBreakPass ? (6.8 + dna.directness * 5.0 + (dna.inCounter ? 4.4 : 0)) : 0)
      + (isTapInPass ? 22.0 : 0);
    const cleanComboBonus = (q.i && !dna.lowDefClear && !sterileLateralInOpenGrass && D < 78 && length <= 22 && block < 0.16 && space >= 3.0) ? 1.55 : 0;
    const bouncePen = p.prev === q.id ? (q.job === 'give-and-go' ? 0 : pressure > 4.2 ? -6.8 : carryTime < 1.4 ? -2.6 : -1.4) : 0;

    const laneOpen = block < 0.56;
    const penetratesGoal = penetratesStep || isTapInPass || isCutbackPass;
    if (inBoxPass && penetratesGoal && block < 0.28 && space > 1.55) hasOpenBoxPass = true;
    const boxLaneQuality = clamp((1 - block * 1.12) * clamp(space / 2.35, 0.38, 1.0), 0.22, 1.0);
    const earlyRunwayCrossDisc = (cross && hasOpenGrassAhead && D < 84.5 && fwdLaneProbe.nearestOpp >= 8.0)
      ? clamp(1 - (85.0 - D) * 0.055, 0.50, 1.0)
      : 1.0;
    const crossScore = (6.0 + dna.crossBias * 18.0) * (wantLowCross ? 1.08 : 1.0) * earlyRunwayCrossDisc;
    const boxEntryBonus = (inBoxPass && penetratesGoal && laneOpen && space > 0.85) ? (left < u ? 31.0 : 27.0) * boxLaneQuality
      : (cross && block < 0.68) ? crossScore
      : (slot && penetratesGoal && laneOpen && space > 0.95) ? (left < u ? 18.5 : 16.0) * boxLaneQuality
      : (D >= 50 && D <= 86 && progress > 5.0 && block < 0.28 && space > 1.7 && !dna.lowDefClear) ? 6.2
      : 0;

    const possSafeMult = (D < 56 && !inBoxPass && !cross) ? (1.0 + Math.max(0, dna.patience - 0.60) * 0.95) : 1.0;
    const groundBootRespect = (!loft && !cross) ? (1.05 + 0.14 * safeSideIQ + (block > 0.42 ? 0.18 : 0)) : 1.0;
    const loftPatienceMult = (loft && !cross && q.i) ? (1.0 + patHold * 1.65) : 1.0;
    const blockWeightEff = (cross ? 2.6 : inBoxPass ? vp.blockWeight * 0.70 : (D > 66 && slot) ? vp.blockWeight * 0.74 : (loft ? 4.2 * loftPatienceMult : vp.blockWeight * 1.12 * groundBootRespect)) * possSafeMult;
    // Continuous Ball-Retention Opportunity Cost V_keep(patience, urgency): high-patience teams refuse 50/50 aerial & risky low-percentage turnovers!
    const vKeep = clamp((dna.patience - 0.38) * 10.2 - Math.max(0, dna.urgency) * 3.4, 0.35, 6.0) * tactObey;
    const pRetain = !q.i ? 0.98 : (loft && !cross)
      ? clamp((1 - effBlockForComp * 0.55) * clamp(0.38 + (space - 2.4) * 0.14 + ((q.head || 6) - 6.5) * 0.05, 0.24, 0.95), 0.08, 0.95)
      : clamp((1 - block * 0.94) * clamp(space / 2.85, 0.36, 1.0), 0.08, 0.99);
    const retentionCost = q.i ? (1 - pRetain) * (vKeep + danger * 2.1) * ((inBoxPass && penetratesGoal) ? 0.40 : cross ? 0.55 : 1.0) : 0;
    // Smart aerial selection: non-cross lofted switches/long balls need genuine landing space — elite passers do NOT float hospital balls onto tightly marked teammates!
    const loftTightSpacePen = (loft && !cross && !inBoxPass && q.i && space < 4.6)
      ? Math.max(0, 4.6 - space) * (1.8 + safeSideIQ * 1.6 + patHold * 2.5)
      : 0;
    const spacePen = (cross ? Math.max(0, 0.9 - space) * 0.45
      : inBoxPass ? Math.max(0, 1.45 - space) * 0.75
      : slot ? Math.max(0, 1.65 - space) * 0.65
      : (Math.max(0, 3.6 - space) * 1.48 + (space < 2.0 ? (2.0 - space) * 2.4 : 0))) + loftTightSpacePen;
    const openKillerBonus = (q.i && !cross && block < 0.14 && space >= 3.4 && progress >= 9.5 && D >= 28 && D <= 86)
      ? clamp((progress - 8.5) * 0.24 + (space - 3.2) * 0.42, 0, 5.4) * (0.65 + 0.55 * safeSideIQ)
      : 0;
    const gkShortTuning = !p.i ? (length <= 28 ? (gkSp - 1) * 7.5 : (1 - gkSp) * 4.5) : 0;

    // V6 Team Tactical Brain: 2-Ply Up-Back-Through Lookahead + Phase Tempo (CIRCULATE / BREAK / COUNTER), gated strictly by brain.elite!
    const twoPly = (brain.elite > 0.12 && q.i && block < 0.24 && !cross)
      ? evaluateTwoPly(w, p, q, ballPath, line, d, brain.elite)
      : { bonus: 0, nextId: 0 };
    let phaseBonus = 0;
    if (brain.elite > 0.12 && q.i) {
      if (brain.phase === 'CIRCULATE') {
        // Man City / Barca patient lateral pulling: crisp safe circulation & side-to-side switching, refuse blind hero balls into packed walls!
        if (!sterileLateralInOpenGrass && block < 0.14 && space >= 3.2 && latSpan >= 7.5 && progress >= -5.5 && progress <= 12.0 && p.prev !== q.id) {
          phaseBonus += (3.8 + (isCleanSwitch ? 2.4 : 0)) * brain.elite;
        } else if (block > 0.22 && progress > 6.0 && !inBoxPass) {
          phaseBonus -= 5.0 * brain.elite;
        }
      } else if (brain.phase === 'BREAK') {
        // Sudden tempo acceleration into the opened gap / half-space / weak flank!
        const attacksGap = brain.gapSide !== 0 && Math.sign(z - 34) === brain.gapSide && left > 10;
        if ((progress >= 7.0 || inBoxPass || attacksGap) && block < 0.24 && space >= 2.2) {
          phaseBonus += (4.4 + (attacksGap ? 2.6 : 0) + (q.job === 'third-man' ? 2.2 : 0)) * brain.elite;
        } else if (progress < -2.0 && !forwardBlocked && D >= 54) {
          phaseBonus -= 3.2 * brain.elite;
        }
      } else if (brain.phase === 'COUNTER') {
        // Real Madrid 3-pass lightning vertical counter behind high backline!
        if (progress >= 10.0 && block < 0.28 && space >= 2.0) {
          phaseBonus += (6.2 + (q.job === 'break' ? 2.8 : 0)) * brain.elite;
        } else if (progress < -1.0 && !forwardBlocked) {
          phaseBonus -= 5.0 * brain.elite;
        }
      }
    }

    const transP = dna.transPulse || 0;
    const counterSurgeBonus = (transP >= 0.35 && progress >= 8.5 && block < 0.30 && space >= 1.8)
      ? (4.2 + (q.job === 'break' ? 2.6 : 0)) * transP
      : (transP >= 0.40 && progress < -3.0 && !forwardBlocked && D >= 30 && q.i)
        ? -2.2 * transP
      : (w.orders?.[p.s] === 'possession' && q.i && block < 0.14 && length <= 19 && space >= 2.1 && progress > -7)
        ? 1.15 : 0;

    // Unified Marginal EV Modulation (time-symmetric!): compare carrier's real goalAccess vs receiver's real current goalAccess
    // V1.1: Also suppress sideways/back passes on open near-1v1 breakaway runways (myAccess >= 0.14, clearRunM >= 7.5m, blockers <= 1.25)
    // whenever the carrier is willing to carry — while ALWAYS preserving genuine central tap-in upgrades!
    let marginalKeep = 1.0, accessTransferPen = 0, squareTapBonus = 0;
    const stPass = p.style || { dribbleDrive: 0.4, surgeDrive: 0.35 };
    const passCarryWilling = Boolean(p.i && (stPass.dribbleDrive >= 0.24 || stPass.surgeDrive >= 0.28 || (p.dribble || 5) >= 6.5 || hasSkill(p, 'turbo_surge') || hasSkill(p, 'ankle_breaker') || hasSkill(p, 'poacher')));
    const near1v1RunwayPass = Boolean(p.i && D >= 50 && D < 95.5 && myGoalAcc.clearRunM >= 7.5 && myGoalAcc.blockers <= 1.25 && myAccess >= 0.14);
    const inStrikeWindowPass = Boolean(p.i && D >= 79 && u < 16.5 && myGoalAcc.blockers <= 1.25 && myAccess >= 0.14);
    if (p.i && q.i && (myAccess > 0.14 || inStrikeWindowPass || (near1v1RunwayPass && passCarryWilling))) {
      const tgtNowAcc = goalAccess(w, p.s, q);
      const qCurD = depth(w, p.s, q.x);
      const qCurU = Math.abs(q.z - 34);
      // Only allow modest lead-point credit if receiver is ALREADY ahead or nearly level with carrier (not trailing 6m behind!)
      let tgtEffAccess = tgtNowAcc.access;
      if (qCurD >= D - 2.0 && block < 0.32) {
        const tgtPathAcc = goalAccess(w, p.s, ballPath);
        tgtEffAccess = Math.min(tgtPathAcc.access, tgtNowAcc.access + 0.16);
      }
      // Discount pass destination by real pass-lane risk (passing takes travel time & invites interception/bad touch)
      tgtEffAccess *= clamp(1 - block * 1.15, 0.15, 1.0);
      const accessDiff = tgtEffAccess - myAccess;
      const isTrueSquareUpgrade = (isTapInPass && qCurU + 2.5 < u && tgtEffAccess >= myAccess + 0.05)
        || (accessDiff >= 0.12 && qCurD >= D - 1.5 && tgtDepth >= 86.5 && qCurU + 2.0 < u);
      if (isTrueSquareUpgrade) {
        squareTapBonus = clamp(accessDiff, 0.05, 0.55) * (myGoalAcc.gkCommitted > 0.25 ? 15.0 : 7.0);
      } else {
        const isBylineCross = Boolean(cross && D >= 84.5 && u >= 17.5);
        const upgradeRelief = clamp(Math.max(0, accessDiff) * 5.0, 0, 0.85);
        const realProg = qCurD - D;
        const lateralOrBack = realProg < 4.5;
        const suppressLateral = (near1v1RunwayPass && passCarryWilling || inStrikeWindowPass) && lateralOrBack && !isBylineCross;
        marginalKeep = suppressLateral
          ? Math.min(0.08, clamp(1 - Math.max(0, myAccess - 0.10) * 1.70 * (1 - upgradeRelief), 0.03, 1.0))
          : clamp(1 - Math.max(0, myAccess - 0.12) * 1.55 * (1 - upgradeRelief), 0.04, 1.0);
        const finishDrive = clamp(((p.shoot || 5) - 4.5) / 4.5 + (p.pref.xFinish || 0) * 0.25 + (hasSkill(p, 'poacher') ? 0.28 : 0), 0.15, 1.25);
        const deficit = Math.max(0, myAccess - Math.max(0, tgtEffAccess) - 0.01);
        const runwayLateralBoost = (near1v1RunwayPass && passCarryWilling && lateralOrBack && !isBylineCross)
          ? (18.5 + clamp((myGoalAcc.clearRunM - 7.5) * 0.85, 0, 8.5) + (stPass.dribbleDrive + stPass.surgeDrive) * 3.5)
          : (inStrikeWindowPass && lateralOrBack && !isBylineCross && accessDiff < 0.04)
            ? (13.5 + finishDrive * 5.0)
            : 0;
        accessTransferPen = deficit * (lateralOrBack ? 32.0 : 12.0) * (0.85 + 0.30 * finishDrive) + runwayLateralBoost;
      }
    }
    const effBoxEntry = boxEntryBonus * marginalKeep;
    const effOpenKiller = openKillerBonus * marginalKeep;
    const effTwoPly = twoPly.bonus * marginalKeep;
    const effPhase = phaseBonus > 0 ? phaseBonus * marginalKeep : phaseBonus;
    const effDna = dnaBonus > 0 ? dnaBonus * marginalKeep : dnaBonus;
    const effComboJob = comboJobBonus * (isTapInPass ? 1.0 : (0.35 + 0.65 * marginalKeep));
    const effCleanCombo = cleanComboBonus * marginalKeep;

    const progressEff = !q.i ? Math.max(-5, progress) : progress;
    const score = 2.95 + clamp(progressEff, -14, 25) * (D < 48 ? 0.14 : 0.26) + 0.42 * Math.min(space, 8)
      - Math.max(0, length - 16) * (cross || isOverlapPass ? 0.04 : 0.12) * longPenaltyMult
      - blockWeightEff * effBlockForComp - spacePen - visionPen - offsideRiskPen - accessTransferPen - retentionCost
      + 0.72 * Math.max(0, 3.5 - pressure) - 0.38 * p.pref.xBall * indWeight + 0.88 * Math.min(4, carryTime) * marginalKeep + 0.58 * Math.max(0, 2.8 - pressure)
      + effBoxEntry + effOpenKiller + effTwoPly + effPhase + counterSurgeBonus + squareTapBonus + (p.i === 0 ? 7 : 0) + gkShortTuning + bouncePen + effComboJob + effCleanCombo + spaceVal + gkResetBonus
      + 0.052 * p.pref.xRisk * indWeight * progress + 0.052 * p.pref.xWidth * indWeight * (left - u) + laneBonus + effDna + 0.28 * w.rand();

    offer('pass', x, z, score, {
      to: q.id, loft, cross, lowCross: wantLowCross,
      ...(chosenCurveSign ? { curveSign: chosenCurveSign } : {}),
      planNextId: twoPly.nextId || 0,
      comboKind: isCutbackPass ? 'cutback' : isOverlapPass ? 'overlap' : q.job === 'give-and-go' ? 'give-and-go' : twoPly.nextId ? 'up-back-through' : isTapInPass ? 'tap-in' : null,
      counterPass: (dna.inCounter || brain.phase === 'COUNTER' || isHighLineBreakPass) && progress > 10,
    });
  }

  // 3. SHOT OPTIONS (Unified evaluateShotEV + Live Open-Window Goal Reading — ZERO +167 tempoBoost, ZERO shotDrought timer!)
  if (p.i && range < 32 && g > 0.3) {
    const shotEv = evaluateShotEV(p.x, p.z, p.yaw, pressure, 0);
    const inCurlZone = shotEv.inCurlZone;
    const gw = shotEv.gw || goalWindowReading(w, p.s, p);
    const rollStyle = w.rand();
    const canChip = p.i && defsAheadOfP <= 1 && D >= 76 && D <= 98 && u < 15 && oppGkVal && !oppGkVal.out
      && gkOffLineVal >= 2.2 && gkDistVal >= 2.0 && gkDistVal <= 12.8 && (p.shoot + p.control) >= 10;
    const openPref = clamp(0.50 + gw.openShare * 0.44, 0.70, 0.95);
    const pickOpen = w.rand() < openPref;
    let shotStyle = 'finesse';
    if (inCurlZone && rollStyle < 0.76) { shotStyle = 'finesse'; }
    else if (canChip && rollStyle < 0.42) { shotStyle = 'chip'; }
    else if (!pickOpen && u > 2.8 && u < 15.5) { shotStyle = 'nearPost'; }
    else if (rollStyle < 0.56) { shotStyle = 'low'; }
    else if (rollStyle < 0.78) { shotStyle = 'finesse'; }
    else { shotStyle = 'power'; }
    const baseAimZ = shotStyle === 'chip'
      ? clamp((gw.openZ * 0.65 + 34 * 0.35) + (w.rand() - 0.5) * 0.70, 31.6, 36.4)
      : (pickOpen ? gw.openZ : gw.altZ) + (w.rand() - 0.5) * ((isLongAce || isPoacherAce || inCurlZone || aceAssistNow) ? 0.36 : 0.54);
    offer('shot', goal.x, clamp(baseAimZ, 30.72, 37.28), shotEv.score, { shotStyle });
  }

  // 4. CLEARANCE FALLBACK (Smart Defender Relief: clears decisively under tight siege/lead-protection, aiming toward an upfield outlet striker when available!)
  const gkClrPress = 2.8 + (1 - gkSp) * 2.2;
  const gkClrScore = (2.6 - dna.patience * 1.8) + (1 - gkSp) * 4.5;
  const isCalmTechnician = p.i && (hasSkill(p, 'press_resist') || ((p.mental || 5.5) >= 7.8 && dna.patience >= 0.72));
  const siegeOrLeadStress = !isCalmTechnician && p.i && D < 26 && pressure < 2.05
    && ((dna.urgency < -0.45 && plan.score < 5.2) || ((dna.sideMomentum || 0) < -0.42 && (p.energy ?? 1) < 0.68 && plan.score < 4.4));
  // V6.1: Only emergency-clear in low block / stressed siege under genuine tight pressure inside own 26m
  const defendClear = (dna.lowDefClear && ((p.i && D < 26 && pressure < 1.85 && plan.score < 5.5) || (!p.i && pressure < (4.8 + (1 - gkSp) * 1.8) && plan.score < (4.8 + (1 - gkSp) * 2.6)))) || siegeOrLeadStress;
  if (plan.score === -100 || (!p.i && pressure < gkClrPress && plan.score < gkClrScore) || defendClear) {
    // Smart defender checks if a fast outlet forward is waiting upfield to turn a clearance into a counter-attack!
    let clrX = clamp(p.x + d * 40, 10, 95);
    let clrZ = !p.i ? clamp(34 + (p.z - 34) * 0.65, 14, 54) : clamp(34 + (p.z - 34) * 1.15, 7, 61);
    if (p.i && pressure >= 1.15) {
      let bestOutlet = null, bestOutScore = 0;
      for (const m of w.teams[p.s]) {
        if (!m.i || m.out || m === p || !m.front) continue;
        const md = depth(w, p.s, m.x);
        if (md < 38 || md > 78) continue;
        const outSc = md * 0.4 + (m.run || 5.5) * 2.0 - Math.abs(m.z - p.z) * 0.15;
        if (outSc > bestOutScore) { bestOutScore = outSc; bestOutlet = m; }
      }
      if (bestOutlet) {
        clrX = clamp(bestOutlet.x + d * 5.5, 12, 93);
        clrZ = clamp(bestOutlet.z + (bestOutlet.z >= 34 ? 2.5 : -2.5), 8, 60);
      }
    }
    offer('clear', clrX, clrZ, 20, { loft: true });
  }

  // 5. PROBABILISTIC BOLTZMANN SELECTION (continuous softmax across all scores — zero plan.score < 50 hard cutoff!)
  if (p.i && candidates.length > 1 && plan.type !== 'clear') {
    const anxiousTemp = Math.abs(dna.urgency) > 0.35 && (p.mental || 5.5) < 6.0 ? Math.abs(dna.urgency) * 0.25 : 0;
    const temp = clamp(0.90 - ((p.mental || 5.5) - 5.5) * 0.13 + (p.energy < 0.58 ? 0.32 : 0) + anxiousTemp, 0.36, 1.50);
    return softmaxPick(candidates, temp, w.rand) || plan;
  }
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

  // V1.1 Authentic Late Box-Lunge Penalty: when an aggressive/tired/beaten defender lunges desperately within 2.15m
  // as a striker winds up an open-play shot inside the penalty box, occasional mistimed clip -> Penalty!
  const strictInOppBoxRel = (105 - depth(w, p.s, p.x)) <= 16.5 && Math.abs(p.z - 34) <= 20.16;
  if (shot && !a.restart && p.i && strictInOppBoxRel && w.foul) {
    let closeDef = null, closeD = 2.15;
    for (const q of w.teams[1 - p.s]) {
      if (!q.i || q.out || q.lock > w.t) continue;
      const gq = gap(q, p);
      if (gq < closeD) { closeD = gq; closeDef = q; }
    }
    if (closeDef) {
      const defBite = closeDef.style?.markTightness ?? 0.5;
      const defTough = clamp(closeDef.pref?.xTough || 0, -2, 2);
      const defTired = Math.max(0, 0.74 - closeDef.energy);
      const defRash = Math.max(0, 6.4 - (closeDef.mental || 5.5));
      const calmD = (w.calmUntil?.[closeDef.s] || 0) > w.t;
      const agitateD = (w.agitateUntil?.[closeDef.s] || 0) > w.t;
      const cleanDefMult = hasSkill(closeDef, 'iron_wall') ? 0.55 : hasSkill(closeDef, 'slide_reaper') ? 0.70 : 1.0;
      const attDraw = (hasSkill(p, 'poacher') || hasSkill(p, 'ankle_breaker') ? 1.25 : 1.0) * (closeD < 1.35 ? 1.28 : 0.88);
      const lateBoxClipProb = clamp(
        (0.068 + Math.max(0, defBite - 0.42) * 0.085 + defTough * 0.022 + defTired * 0.12 + defRash * 0.015)
        * cleanDefMult * attDraw * (calmD ? 0.70 : agitateD ? 1.32 : 1.0) * (closeDef.book ? 0.72 : 1.0),
        0.020, 0.22
      );
      if (w.rand() < lateBoxClipProb) {
        const isSlideClip = closeD > 1.25;
        note(w, isSlideClip ? 'slide' : 'tackle', closeDef, { victim: p.id, rear: false, boxClip: true });
        w.foul(w, closeDef, p, isSlideClip, false, { boxClip: true });
        return false;
      }
    }
  }

  // V8.4-B + V1.1: Check on-ball skills (set_piece, finesse_curler, long_shot, poacher, through_pass, trivela_switch, whipped_cross)
  let aceInfo = null;
  let aceErrMult = 1.0;
  let aceSpeedMult = 1.0;
  let aceVyVarMult = 1.0;
  let gkMod = 0;
  let slicePass = false;
  const progressX = d * (a.x - p.x);
  const inOppBox = (105 - depth(w, p.s, p.x)) <= 19 && Math.abs(p.z - 34) <= 20.16;
  const fromAceAssist = Boolean(a.aceAssist || w.t < (p.aceAssistUntil || 0));

  if (hasSkill(p, 'set_piece') && ['penalty', 'free', 'corner'].includes(a.restart)) {
    const label = a.restart === 'penalty' ? '点球主罚' : a.restart === 'corner' ? '精准角球' : shot ? '直接任意球' : '定位球传球';
    aceInfo = recordAceTrigger(w, p, 'set_piece', label);
    aceErrMult = shot ? 0.50 : 0.52;
    aceSpeedMult = shot ? 1.10 : 1.06;
    aceVyVarMult = 0.56;
    if (shot) gkMod = -0.18;
  } else if (shot && !a.restart && hasSkill(p, 'finesse_curler') && a.shotStyle === 'finesse' && Math.abs(p.z - 34) >= 4.2 && dist <= 26) {
    aceInfo = recordAceTrigger(w, p, 'finesse_curler', '内切兜射');
    aceErrMult = 0.48;
    aceSpeedMult = 1.04;
    aceVyVarMult = 0.52;
    gkMod = -0.16;
  } else if (shot && !a.restart && hasSkill(p, 'long_shot') && !inOppBox && dist <= 34) {
    aceInfo = recordAceTrigger(w, p, 'long_shot', '禁区外重炮');
    aceErrMult = 0.42;
    aceSpeedMult = 1.12;
    aceVyVarMult = 0.46;
    gkMod = -0.22;
  } else if (shot && !a.restart && hasSkill(p, 'poacher') && inOppBox) {
    aceInfo = recordAceTrigger(w, p, 'poacher', '禁区抢点');
    aceErrMult = 0.56;
    aceSpeedMult = 1.05;
    aceVyVarMult = 0.54;
    gkMod = -0.12;
  } else if (a.type === 'pass' && !a.restart && !loft && !isGkThrow && hasSkill(p, 'through_pass') && progressX >= 11) {
    aceInfo = recordAceTrigger(w, p, 'through_pass', '穿透直塞');
    aceErrMult = 0.46;
    aceSpeedMult = 1.05;
    slicePass = true;
  } else if (a.type === 'pass' && !a.restart && !isGkThrow && hasSkill(p, 'trivela_switch') && dist >= 16 && (Math.abs(a.z - p.z) >= 12 || progressX >= 11)) {
    aceInfo = recordAceTrigger(w, p, 'trivela_switch', Math.abs(a.z - p.z) >= 14 ? '外脚背大转移' : '外脚背斜传');
    aceErrMult = 0.48;
    aceSpeedMult = 1.06;
    slicePass = true;
  } else if (a.type === 'pass' && !isGkThrow && hasSkill(p, 'whipped_cross') && (a.cross || a.restart === 'corner' || (Math.abs(p.z - 34) > 15 && dist >= 22))) {
    aceInfo = recordAceTrigger(w, p, 'whipped_cross', a.cross || a.restart === 'corner' ? '精准弧线传中' : '大范围精准转移');
    aceErrMult = 0.48;
    aceSpeedMult = 1.06;
    slicePass = true;
  }
  if (shot && fromAceAssist) {
    aceErrMult = Math.max(0.40, aceErrMult * 0.78);
    aceSpeedMult = Math.min(1.12, aceSpeedMult * 1.03);
    aceVyVarMult = Math.max(0.44, aceVyVarMult * 0.76);
    gkMod = Math.max(-0.22, gkMod - 0.08);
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
  const curPassDepth = depth(w, p.s, p.x);
  const calmOwnShort = openPass && vp.tier === 'rough' && curPassDepth < 30 && dist <= 10.5 && passOppDist >= 3.6 && passTurnAng <= 0.60;
  if (openPass && vp.tier === 'elite' && !loft && dist >= 10) slicePass = true;
  let tierErrMult = openPass ? vp.passErrMult : 1.0;
  if (openPass && hasSkill(p, 'press_resist') && passOppDist < 3.0) {
    tierErrMult *= 0.68;
    if (!aceInfo && passOppDist < 2.2) aceInfo = recordAceTrigger(w, p, 'press_resist', '脱压出球');
  }
  if (openPass && vp.tier === 'rough') {
    // V8.4-C.10.1 Pro fundamentals: calm own-third short build-up passes stay reliable; rough passers visibly separate from Super League on midfield progression, pressure, awkward turns, or range!
    const stressed = !calmOwnShort && (passOppDist < 4.2 || dist > 11.5 || passTurnAng > 0.55 || curPassDepth >= 36);
    if (stressed) {
      tierErrMult *= 1.98 + (dist > 10 ? clamp((dist - 10) * 0.12, 0, 1.45) : 0) + (passTurnAng > 0.55 ? 0.55 : 0) + (passOppDist < 4.2 ? 0.65 : 0);
    } else {
      tierErrMult *= 0.68;
    }
  } else if (openPass && vp.tier === 'regular') {
    tierErrMult *= 1 + (passOppDist < 2.4 ? 0.16 : 0) + (passTurnAng > 0.90 ? 0.10 : 0) + (dist > 22 ? 0.14 : 0);
  }
  const shotStyle = shot ? (a.penalty ? (a.penStyle || 'low') : (a.shotStyle || 'finesse')) : null;
  const inCornerScrum = Boolean(shot && !a.penalty && inOppBox && (w.t - (w.lastCornerAt ?? -99)) < 4.5 && p.s === w.lastCornerSide);
  if (shot && formTier) gkMod -= 0.055 * formTier;
  if (inCornerScrum) gkMod = Math.max(gkMod + 0.30, 0.14);
  if (shotStyle === 'chip') gkMod = Math.min(gkMod, -0.34);
  if (a.penalty && shotStyle === 'panenka') gkMod = Math.min(gkMod, -0.22);

  const cohRel = getCohesion(w, p.s);
  const cohErrMult = shot ? (1 - 0.08 * cohRel.elite + 0.10 * cohRel.rust) : (1 - 0.24 * cohRel.elite + 0.18 * cohRel.rust);
  if (shot && !a.penalty && cohRel.elite > 0) gkMod -= 0.02 * cohRel.elite;
  if (shot && !a.penalty && cohRel.rust > 0) gkMod += 0.05 * cohRel.rust;

  // V6.1 Pure physical shot-pressure & shot-lane congestion: crowded compact blocks hurry shots naturally (zero tactic cheating!)
  let shotCrowdErr = 1.0;
  if (shot && !a.restart) {
    const [, pressDist] = nearest(w, 1 - p.s, p);
    let laneBlockers = 0;
    for (const opp of w.teams[1 - p.s]) {
      if (opp.out || !opp.i) continue;
      const [u2, h2] = aimLine(b, a, opp);
      if (u2 > 0.04 && u2 < 0.86 && h2 < 1.35) laneBlockers++;
    }
    const closePen = pressDist < 2.3 ? (2.3 - pressDist) * 0.18 : 0;
    shotCrowdErr = 1 + clamp(laneBlockers * 0.20 + closePen, 0, 0.65);
  }

  const restartErrMult = isKickoff ? 0.16 : isGkThrow ? 0.28 : isThrow ? (isLongThrow ? 0.38 : 0.22) : isShortCorner ? 0.20 : isCalmRestart ? 0.42 : 1.0;
  const inBoxShotMult = inCornerScrum ? 1.68 : (shot && inOppBox && !a.penalty) ? 0.86 : (shot && !a.penalty && dist <= 22 ? 0.96 : 1.0);
  const cornerAceDamp = (inCornerScrum && aceErrMult < 0.60) ? (0.60 / Math.max(0.15, aceErrMult)) : 1.0;
  const passErrTune = !shot ? (w.tuning?.passErrMult ?? 1) : 1;
  const longPassPrec = !shot ? clamp(w.tuning?.longPassPrec ?? 1.0, 0.40, 2.00) : 1.0;
  const isLongOrLoft = Boolean(openPass && (loft || dist >= 17));
  const elitePassCraft = openPass ? clamp(((p.pass || 5) - 7.1) / 2.2 + ((hasSkill(p, 'trivela_switch') || hasSkill(p, 'through_pass') || hasSkill(p, 'whipped_cross')) ? 0.22 : 0), 0, 1) : 0;
  const longPrecErrMult = isLongOrLoft
    ? clamp(1.0 - elitePassCraft * 0.58 - cohRel.elite * 0.16, 0.30, 1.0) / longPassPrec
    : 1.0;
  const effTierErr = (!shot && passErrTune > 1.0 && tierErrMult < 0.75)
    ? tierErrMult + (1 - tierErrMult) * clamp((passErrTune - 1) * 0.45, 0, 0.85)
    : tierErrMult;
  const openBodyKick = Boolean(p.i && !a.restart && !isThrow && !isGkThrow);
  const kickTurnAng = openBodyKick ? Math.abs(wrap(bearing(a.x - p.x, a.z - p.z) - p.yaw)) : 0;
  const torsoExcess = clamp((kickTurnAng - 0.58) / 2.20, 0, 1);
  const etaTorso = 1 - 0.80 * torsoExcess * torsoExcess * (3 - 2 * torsoExcess);
  const torsoErrScale = openBodyKick ? (1 + Math.max(0, 1 - etaTorso) * (shot ? 1.45 : dist > 7.4 ? 1.25 : 0.32)) : 1.0;

  let err = (shot ? (0.54 + 0.125 * (10 - p.shoot)) * (0.48 + dist / 22) * errScale * footShotMult * inBoxShotMult * shotCrowdErr : (0.072 + 0.038 * (10 - p.pass)) * Math.min(1.65, dist / 19.0) * effTierErr) * formErrMult * oneTouchErr * aceErrMult * cornerAceDamp * restartErrMult * passErrTune * longPrecErrMult * cohErrMult * torsoErrScale;
  if (openPass && vp.tier === 'rough' && !calmOwnShort && (dist > 11.0 || passOppDist < 4.2 || passTurnAng > 0.55 || curPassDepth >= 36)) {
    err = Math.max(err, (3.15 + 0.22 * Math.max(0, dist - 8.5)) * passErrTune * cohErrMult);
  }
  const noise = () => w.rand() + w.rand() + w.rand() - 1.5;
  const formPassSpeed = !shot ? clamp(1 + 0.03 * formTier, 0.93, 1.07) : 1.0;
  const cohSpeedMult = openPass ? (1 + 0.045 * cohRel.elite - 0.035 * cohRel.rust) : 1.0;
  const tierSpeedMult = (openPass ? vp.passSpeedMult : 1.0) * cohSpeedMult;
  const effWeightJitter = isLongOrLoft ? vp.weightJitter * clamp(1 - elitePassCraft * 0.62, 0.30, 1.0) / Math.sqrt(longPassPrec) : vp.weightJitter;
  const weightVar = openPass ? clamp(1 + noise() * effWeightJitter, isLongOrLoft ? 0.92 : 0.84, isLongOrLoft ? 1.08 : 1.16) : 1.0;
  const psMultRel = !shot ? (w.tuning?.passSpeedMult ?? 1) : 1;
  const loftSpdScale = psMultRel === 1 ? 1.0 : clamp(0.45 + 0.55 * psMultRel, 0.72, 1.15);
  const recOpenSpace = (loft && p.i && !a.restart && !a.cross) ? nearest(w, 1 - p.s, a, true)[1] : 0;
  const chestArrivalBlend = (loft && p.i && !a.restart && !a.cross) ? clamp((recOpenSpace - 3.1) / 3.2, 0, 1) : 0;
  let baseStrength;
  if (shot) {
    if (shotStyle === 'chip') {
      // V8.4-C.10 #9: Deft 1v1 chip over rushing goalkeeper
      baseStrength = clamp(dist * 0.84 + 4.8, 12.2, 17.6);
    } else if (a.penalty && shotStyle === 'panenka') {
      // V8.4-C.10 #21: Audacious Panenka chip down the center
      baseStrength = 12.6 + w.rand() * 1.4;
    } else {
      const styleZip = shotStyle === 'power' ? 1.8 : shotStyle === 'nearPost' ? 1.3 : shotStyle === 'low' ? 0.5 : 0;
      baseStrength = (fastMode ? 23.0 : 21.8) + p.shoot * (fastMode ? 0.52 : 0.48) + styleZip + formTier * 0.60 + w.rand() * 1.8;
    }
  } else if (isGkThrow) {
    // V8.4-C.10 #16: Quick goalkeeper hand roll-out or overarm counter-sling
    b.y = a.gkRoll ? 0.24 : 1.52;
    baseStrength = a.gkRoll
      ? clamp(dist * 0.54 + 5.8, 9.6, 15.0)
      : clamp(dist * 0.50 + 7.0, 13.0, 19.6);
  } else if (isKickoff) {
    baseStrength = clamp(dist * 0.78 + 4.8, 8.8, 12.6);
  } else if (isLongThrow) {
    // V8.4-C.10 #21: Long Delap-style attacking throw-in launched into the box
    baseStrength = clamp(dist * 0.46 + 7.8, 14.5, 20.5);
  } else if (isThrow) {
    baseStrength = clamp(dist * 0.58 + 4.8, 7.6, 14.2);
  } else if (isShortCorner) {
    // V8.4-C.10 #19: Crisp short tactical corner on the deck
    baseStrength = clamp(dist * 0.58 + 5.8, 9.4, 15.0) * formPassSpeed;
  } else if (isCalmRestart && !loft && dist <= 22) {
    baseStrength = clamp(dist * 0.52 + 7.2, 9.6, 18.2) * formPassSpeed * (psMultRel === 1 ? 1 : psMultRel);
  } else if (!p.i && a.gkClearHigh) {
    // High wide-angle goalkeeper clearance over close striker: deliberate steep loft away from blocker!
    baseStrength = clamp(dist * 0.40 + 6.0, 15.5, 20.5) * formPassSpeed;
  } else if (isLowCross) {
    // V8.4-C.10 #4: Fizzing driven low cross swept hard across the 6-yard box
    baseStrength = clamp(dist * 0.62 + 7.2, 15.5, 22.8) * formPassSpeed * tierSpeedMult * weightVar * (psMultRel === 1 ? 1 : psMultRel);
  } else if (a.cross && loft && !a.restart) {
    // V8.4-C.10 #18: Whipped lofted cross arriving at leaping header height
    baseStrength = clamp(dist * 0.56 + 5.4, 14.0, 23.6) * formPassSpeed * tierSpeedMult * weightVar * loftSpdScale;
  } else {
    // V6.2.3 Authentic FIFA/Premier League ground pass weight: 8m -> ~11.0m/s, 15m -> ~14.9m/s, 24m -> ~19.0m/s (smooth wet-turf roll, no 26m/s laser beams!)
    const curDPass = depth(w, p.s, p.x);
    const vsAtkHigh = w.orders?.[1 - p.s] === 'attack' && progressX > 8;
    const incisiveZip = vsAtkHigh ? 2.25 : (!loft && curDPass > 54 && progressX > 4) ? 1.85 : (!loft && progressX > 11) ? 1.05 : 0;
    const ownPSVal = w.tuning?.ownPassSpeed ?? 7.40;
    const frontPSVal = w.tuning?.frontPassSpeed ?? 8.35;
    const gBase = curDPass < 38 ? (fastMode ? ownPSVal : ownPSVal - 0.45) : (fastMode ? frontPSVal : frontPSVal - 0.65);
    const gSlope = curDPass < 38 ? 0.40 : 0.44;
    const gRaw = clamp(gBase + dist * gSlope + incisiveZip, 8.8, 23.5);
    if (loft && p.i && !a.restart) {
      // Exact aerodynamic ballistic horizontal speed (~28-34° loft arc): descending arc passes through receiver's chest (~1.02m) at ~0.87*dist and touches down softly right behind their feet!
      const loftPaceScale = clamp(0.72 + 0.28 * psMultRel, 0.85, 1.12);
      const tFlight = clamp((0.86 + dist * 0.029 - elitePassCraft * 0.06 * clamp(longPassPrec, 0.8, 1.35)) / loftPaceScale, 0.88, 2.02);
      const dragFactor = (1 - Math.exp(-0.068 * tFlight)) / 0.068;
      const carryReachRatio = 0.91 - chestArrivalBlend * 0.045;
      const exactV0 = (dist * carryReachRatio) / Math.max(0.50, dragFactor);
      baseStrength = clamp(exactV0, 10.2, 22.8) * weightVar;
    } else {
      baseStrength = (loft
        ? clamp(dist * 0.50 + 5.0, 13.5, 22.4) * clamp(0.65 + 0.35 * psMultRel, 0.82, 1.12)
        : (psMultRel === 1 ? gRaw : clamp(gRaw * psMultRel, 5.8, 26.0))
      ) * formPassSpeed * tierSpeedMult * weightVar;
    }
  }
  const minStr = isKickoff || isThrow ? 7.6 : (!shot && !loft ? Math.max(5.8, 8.6 * Math.min(1, psMultRel)) : 9.2);
  const rawStrength = clamp(baseStrength * (loft && p.i && !a.restart && !a.cross ? 1.0 : aceSpeedMult), minStr, shot ? 32.5 : 26.4);
  const strength = (openBodyKick && etaTorso < 0.92)
    ? clamp(6.0 + (rawStrength - 6.0) * Math.pow(etaTorso, shot ? 1.25 : 1.15), 5.6, shot ? 32.5 : 26.4)
    : rawStrength;

  // Compute authentic Magnus side-spin (spinY) & topspin dip (spinTop) based on kick type, Ace Skill & strong foot
  let spinY = 0, spinTop = 0;
  let cornerSwing = null;
  const footCurl = (p.foot || -1) * d; // right foot attacking +X curls toward -Z (left), left foot curls +Z
  if (shot && !a.penalty) {
    if (shotStyle === 'chip') {
      spinY = 0;
      spinTop = 3.2; // Gentle dip under crossbar
    } else if (a.restart === 'free') {
      spinY = footCurl * (hasSkill(p, 'set_piece') ? 10.6 : 6.8);
      spinTop = hasSkill(p, 'set_piece') ? 7.4 : 4.6;
    } else if (aceInfo?.aceId === 'finesse_curler') {
      // Signature Robben/Saka/Foden far-post bending curler!
      const curlInward = (p.z > 34 ? -1 : 1) * d;
      spinY = curlInward * 10.8;
      spinTop = 5.4;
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
      spinY = footCurl * (hasSkill(p, 'set_piece') || hasSkill(p, 'whipped_cross') ? 9.2 : 6.4);
      cornerSwing = (footCurl * inswingDir > 0) ? 'in' : 'out';
      spinTop = 1.8;
    } else if (aceInfo?.aceId === 'trivela_switch') {
      spinY = -footCurl * clamp(8.4 * Math.sqrt(longPassPrec), 6.0, 10.8); // Authentic outside-of-boot reverse curl!
      spinTop = 0.8;
    } else if (isLowCross) {
      const curlToGoal = (p.z < 34 ? -1 : 1) * d;
      spinY = curlToGoal * (aceInfo?.aceId === 'whipped_cross' ? 7.4 : 4.6);
      spinTop = 1.0;
    } else if (a.cross || aceInfo?.aceId === 'whipped_cross') {
      const curlToGoal = (p.z < 34 ? -1 : 1) * d;
      spinY = curlToGoal * (aceInfo?.aceId === 'whipped_cross' ? 8.4 : 5.4);
      spinTop = aceInfo?.aceId === 'whipped_cross' ? 1.8 : 1.6;
    } else if (aceInfo?.aceId === 'through_pass') {
      spinY = footCurl * clamp(5.6 * Math.sqrt(longPassPrec), 4.0, 8.2); // Whip on killer through balls
    } else if (loft && dist > 16) {
      spinY = footCurl * clamp((3.4 + elitePassCraft * 4.2) * Math.sqrt(longPassPrec), 2.5, 8.8);
      spinTop = 0.7;
    }
    // Bilateral obstacle-avoiding bend: check BOTH +n and -n clearances so banana passes bend strictly through the genuinely open corridor!
    // (+spinY bows trajectory through -n corridor; -spinY bows trajectory through +n corridor)
    if (!a.restart && !a.cross && (loft || dist >= 14) && (elitePassCraft >= 0.18 || aceInfo?.aceId === 'trivela_switch' || aceInfo?.aceId === 'through_pass')) {
      const ldx = a.x - b.x, ldz = a.z - b.z, lLen = Math.max(0.5, len(ldx, ldz));
      const nx = -ldz / lLen, nz = ldx / lLen;
      let clearPos = 6.5, clearNeg = 6.5;
      for (const opp of w.teams[1 - p.s]) {
        if (!opp.i || opp.out) continue;
        const [uO, hO] = aimLine(b, a, opp);
        if (uO > 0.12 && uO < 0.88 && hO < 5.6) {
          const sideDot = (opp.x - b.x) * nx + (opp.z - b.z) * nz;
          if (sideDot >= 0) clearPos = Math.min(clearPos, hO);
          else clearNeg = Math.min(clearNeg, hO);
        }
      }
      if (Math.min(clearPos, clearNeg) < 5.2) {
        if (clearPos < 1.55 && clearNeg < 1.55 && !loft) {
          // Both ground flanks pinched tightly: don't bow wide into a second defender!
          spinY *= 0.35;
        } else if (Math.abs(clearNeg - clearPos) >= 0.30) {
          const bowTowardNeg = clearNeg > clearPos;
          const avoidSign = bowTowardNeg ? 1 : -1;
          const bendMag = clamp((5.2 + elitePassCraft * 4.6) * Math.sqrt(longPassPrec), 4.0, 10.2);
          spinY = avoidSign * Math.max(Math.abs(spinY), bendMag);
        } else if (a.curveSign) {
          // Pre-selected bypass corridor from value(): bow toward the chosen open side
          const avoidSign = a.curveSign > 0 ? -1 : 1;
          spinY = avoidSign * Math.max(Math.abs(spinY), 4.4);
        }
      }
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
      targetH = 1.56 + w.rand() * 0.48;
    } else {
      targetH = 0.98 + w.rand() * 0.76;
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
    // V1.1 Whipped corner trajectory sweeping cleanly through 1.35-2.10m leaping-header band across the box!
    const tCorn = clamp((dist * 0.86) / Math.max(12.5, strength * 0.95), 0.56, 1.28);
    vy = clamp(4.65 * tCorn + (1.42 + w.rand() * 0.42) / tCorn, 4.65, 6.95);
  } else if (a.cross && loft && !a.restart) {
    // V1.1 Whipped open-play cross sweeping through 1.20-2.05m leaping & diving header band (never 4m skyballs or 0.3m shin-rollers!)
    const tCross = clamp((dist * 0.86) / Math.max(11.5, strength * 0.95), 0.46, 1.18);
    vy = clamp(4.60 * tCross + (1.30 + w.rand() * 0.42) / tCross, 4.15, 6.45);
  } else if (a.restart === 'goalKick' && loft) {
    // V8.4-C.10 #16: True ballistic arc for long goal kicks so ball lands right on target striker instead of falling short!
    const tGk = clamp((dist * 0.94) / Math.max(15, strength * 0.90), 0.85, 1.95);
    vy = clamp((1.55 - b.y + 4.905 * tGk * tGk) / tGk, 5.2, 10.6);
  } else if (loft) {
    // Coupled ballistic drop: drops to boot (~0.45m) in tight traffic, or glides smoothly through chest-cushion height (~1.02m) when receiver is wide open!
    const loftPaceScale = clamp(0.72 + 0.28 * psMultRel, 0.85, 1.12);
    const tLoft = p.i && !a.restart
      ? clamp((0.86 + dist * 0.029 - elitePassCraft * 0.06 * clamp(longPassPrec, 0.8, 1.35)) / loftPaceScale, 0.88, 2.02)
      : clamp((dist * 0.94) / Math.max(11.5, strength * 0.90), 0.58, 1.95);
    const footDropH = 0.42 + (1 - elitePassCraft) * 0.16;
    const dropH = !p.i ? 1.10 : (footDropH * (1 - chestArrivalBlend) + 1.02 * chestArrivalBlend);
    vy = clamp((dropH - b.y + 4.905 * tLoft * tLoft) / tLoft, !p.i ? 6.8 : 5.4, 10.8);
  } else {
    vy = 0;
  }
  const latErrScale = shot ? (fastMode ? 2.1 : 2.95) : isLongOrLoft ? 0.74 : 1.18;
  let x = a.x + noise() * err, z = a.z + noise() * err * latErrScale;
  // Keep goalkeeper kicks AND outfield lofted switches safely inboard so air-time + bounce never gifts cheap touchline outs!
  if (!p.i && (loft || a.type === 'clear') && dist > 20) {
    z = clamp(z, 14, 54);
  } else if (p.i && openPass && (loft || dist >= 18) && !a.cross) {
    x = clamp(x, 3.8, 101.2);
    z = clamp(z, 5.2, 62.8);
  }

  // Aim compensation so skilled curlers/dippers intentionally bend AROUND defenders BACK INTO the target!
  if ((Math.abs(spinY) > 0.2 || Math.abs(spinTop) > 0.2) && (vy > 0.25 || b.y > 0.25)) {
    const aimDist = Math.max(1, len(x - b.x, z - b.z));
    const tF = clamp(aimDist / Math.max(8, strength * 0.94), 0.18, 1.85);
    const fx = (x - b.x) / aimDist, fz = (z - b.z) / aimDist;
    const nx = -fz, nz = fx;
    const compLat = -0.37 * spinY * strength * 0.0155 * tF * tF;
    x += nx * compLat;
    z += nz * compLat;
    if (spinTop > 0.2) vy += 0.40 * spinTop * strength * 0.0115 * tF;
  }

  // Human hip-swing anatomical envelope: lateral aim scatter on close-range shots or >7.8m passes cannot hyper-extend behind the hip socket!
  // (Intentional short <=7.8m heel flicks/layoffs remain completely free to use the heel.)
  if (openBodyKick) {
    const exitDist = Math.max(0.4, len(x - b.x, z - b.z));
    if (shot || (a.type === 'pass' && exitDist > 7.8)) {
      const maxHipSwing = shot ? (a.oneTouch ? 1.22 : 1.10) : 1.44;
      const exitYaw = bearing(x - b.x, z - b.z);
      const exitOff = wrap(exitYaw - p.yaw);
      if (Math.abs(exitOff) > maxHipSwing) {
        const clampedExit = p.yaw + Math.sign(exitOff) * maxHipSwing;
        x = b.x + sine(clampedExit) * exitDist;
        z = b.z + cosine(clampedExit) * exitDist;
      }
    }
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
  if (a.type === 'pass' && !a.restart && p.i && w.possState && w.possState.side === p.s) {
    const tgtD = depth(w, p.s, x);
    if (tgtD > w.possState.maxDepth + 6.0) {
      w.possState.maxDepth = tgtD;
      w.possState.stallPasses = 0;
    } else if (tgtD <= w.possState.maxDepth + 4.0) {
      w.possState.stallPasses = (w.possState.stallPasses || 0) + 1;
    }
  }
  const isPossOrder = w.orders?.[p.s] === 'possession';
  const giveGoAllowed = p.i && (!p.back || (p.wide && pD >= 52)) && pD >= 36 && pD <= 86
    && ((dist <= 14.5 && progressX >= -2.2 && isPossOrder) || (dist <= 20 && progressX > 1.2));
  const giveGoProb = clamp(0.32 + ((p.style?.tempoIQ ?? 0.5) - 0.4) * 0.36 + (isPossOrder && dist <= 14.5 ? 0.18 : 0), 0.28, 0.76);
  if (a.type === 'pass' && !a.restart && !loft && !a.cross && !isThrow && !isGkThrow && giveGoAllowed && w.rand() < giveGoProb) {
    p.giveGoUntil = w.t + (isPossOrder && dist <= 13.5 ? 1.45 : 1.65);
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
    vx: +b.vx.toFixed(2),
    vz: +b.vz.toFixed(2),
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
    ...(a.planNextId ? { planNextId: a.planNextId } : {}),
    ...(a.oneTouch ? { oneTouch: true } : {}),
    ...(shotStyle ? { shotStyle } : {}),
    ...(isGkThrow ? { gkThrow: true } : {}),
    ...(aceInfo ? { aceId: aceInfo.aceId, aceName: aceInfo.aceName } : {}),
    ...(gkMod ? { gkMod } : {}),
    ...(slicePass ? { slicePass: true } : {}),
    ...(shot ? {
      shotDist: +dist.toFixed(1),
      shotCombo: Boolean(!a.restart && (a.oneTouch || isVolley || (w.lastPassBy?.[p.s] && w.lastPassBy[p.s].toId === p.id && (w.t - w.lastPassBy[p.s].t) <= 1.65))),
    } : {}),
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
      const pPow = p.strength + p.dribble * 0.65 + p.energy * 2.8 + (hasSkill(p, 'press_resist') ? 2.4 : 0) + w.rand() * 3.4;
      const oPow = nearOpp.strength + nearOpp.press * 0.72 + nearOpp.energy * 2.8 + (hasSkill(nearOpp, 'iron_wall') ? 1.2 : 0) + w.rand() * 3.4;
      p.scrumSince = 0;
      if (pPow >= oPow) {
        // Carrier wins physical duel: shrugs opponent off and bursts into open space!
        if (hasSkill(p, 'press_resist')) recordAceTrigger(w, p, 'press_resist', '背身脱压');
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
        const curDPKeep = depth(w, p.s, p.x);
        const ownPSK = w.tuning?.ownPassSpeed ?? 7.40;
        const frontPSK = w.tuning?.frontPassSpeed ?? 8.35;
        const psMultK = w.tuning?.passSpeedMult ?? 1;
        const etaScaleK = (curDPKeep >= 38 ? (frontPSK === 8.35 ? 1 : frontPSK / 8.35) : (ownPSK === 7.40 ? 1 : ownPSK / 7.40)) * psMultK;
        const etaM = clamp(lenM / ((curDPKeep >= 38 ? (7.65 + lenM * 0.30) : (6.75 + lenM * 0.27)) * etaScaleK), 0.23, 2.10);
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
        const remC = Math.max(0, (w.counterWindowUntil?.[p.s] || 0) - w.t);
        const orderSpeedup = (order === 'counter' && remC > 0) ? -0.045
          : (remC > 3.0 && (p.mental || 5.5) >= 7.2) ? -0.032
          : order === 'attack' ? -0.045
          : order === 'possession' ? 0.035 : 0;
        const formSpeedup = -0.015 * clamp(p.formTier || 0, -2, 2);
        const vp = passVisionProfile(p);
        const aimYaw = bearing(chosen.x - p.x, chosen.z - p.z);
        const turnAng = Math.abs(wrap(aimYaw - p.yaw));
        const curDepth = depth(w, p.s, p.x);
        const strictInBox = (105 - curDepth) <= 16.5 && Math.abs(p.z - 34) <= 20.16;
        const inBoxZone = (105 - curDepth) <= 19 && Math.abs(p.z - 34) <= 20.16;
        const inFinalThird = curDepth > 66;
        let delay, hesitate = false, checkYaw = null;
        if (chosen.type === 'pass') {
          const scanMult = w.tuning?.scanDelayMult ?? 1;
          const stCtrl = p.style || { tempoIQ: 0.5, dribbleDrive: 0.4 };
          const oppOrdCtrl = w.orders?.[1 - p.s] || 'balanced';
          const beatHighPress = oppOrdCtrl === 'attack' && curDepth > 38;
          const passDist = gap(p, chosen);
          const ownThirdBuild = curDepth < 42 && passDist <= 30;
          const heldSoFar = Math.max(0, w.t - (p.since || w.t));
          // Continuous Pitch Awareness: a player who has already carried/held the ball for >=0.45s has already scanned while moving!
          const awareDiscount = clamp(1.0 - Math.max(0, heldSoFar - 0.22) * 1.05, 0.30, 1.0);
          const longSight = passDist > 18 ? (0.04 + (1 - stCtrl.tempoIQ) * 0.14) : 0;
          const pressRush = oppBallDist < 3.4 ? 0.58 : 1.0;
          // Style-driven tempo cadence (NO MORE universal 0.04s Xavi crush after D>66m!):
          // Orchestrators (high tempoIQ) still release crisply; non-metronomes visibly settle, lift their head, and observe!
          const styleScanScale = clamp(1.42 - stCtrl.tempoIQ * 0.78, 0.54, 1.44);
          const zoneRush = inBoxZone ? 0.14
            : inFinalThird ? clamp(0.56 - stCtrl.tempoIQ * 0.26, 0.28, 0.58)
            : beatHighPress ? 0.48
            : ownThirdBuild ? 0.72
            : 0.96;
          const hesRate = (oppBallDist > 6.5 || heldSoFar > 0.42 || inBoxZone) ? 0
            : vp.hesitateProb * (ownThirdBuild ? 0.45 : inFinalThird ? 0.40 : 0.95) * (1.28 - stCtrl.tempoIQ * 0.55) * scanMult;
          if (p.i && !inBoxZone && !beatHighPress && oppBallDist >= 3.3 && w.rand() < hesRate) {
            hesitate = true;
            const glanceSign = w.rand() < 0.5 ? -1 : 1;
            checkYaw = wrap(aimYaw + glanceSign * (0.68 + w.rand() * 0.45));
          }
          const hesAdd = hesitate ? ((0.14 + (1 - stCtrl.tempoIQ) * 0.18) + w.rand() * 0.08) : 0;
          const rawPass = (vp.scanBase * (fast ? 0.88 : 0.98) * styleScanScale + turnAng * vp.turnDelayScale * (ownThirdBuild ? 0.70 : 0.92) + longSight + hesAdd + 0.012 * (10 - p.control) + orderSpeedup + formSpeedup) * pressRush * zoneRush * awareDiscount * scanMult;
          const aceQuick = (hasSkill(p, 'through_pass') || hasSkill(p, 'whipped_cross') || hasSkill(p, 'trivela_switch') || hasSkill(p, 'press_resist')) ? 0.80 : 1.0;
          const baseLo = inBoxZone ? 0.05
            : heldSoFar >= 0.65 ? 0.07
            : inFinalThird ? (0.14 + (1 - stCtrl.tempoIQ) * 0.24)
            : ownThirdBuild ? (0.18 + (1 - stCtrl.tempoIQ) * 0.24)
            : (0.20 + (1 - stCtrl.tempoIQ) * 0.30);
          const baseHi = inBoxZone ? 0.18
            : heldSoFar >= 0.65 ? 0.32
            : inFinalThird ? (0.40 + (1 - stCtrl.tempoIQ) * 0.38)
            : ownThirdBuild ? (0.56 + (1 - stCtrl.tempoIQ) * 0.38)
            : (0.58 + (1 - stCtrl.tempoIQ) * 0.52);
          const lo = baseLo * scanMult;
          const hi = baseHi * (scanMult > 1 ? scanMult : 1);
          delay = clamp(rawPass * aceQuick, lo, hi);
        } else {
          const rawDelay = (fast ? 0.068 : 0.15) + orderSpeedup + formSpeedup + (fast ? 0.011 : 0.022) * (10 - p.control) + 0.036 * turnAng;
          const boxShotQuick = (chosen.type === 'shot' && strictInBox) ? 0.18 : (chosen.type === 'shot' && inBoxZone) ? 0.30 : 1.0;
          const aceQuick = (chosen.type === 'shot' && hasSkill(p, 'poacher') && inBoxZone) ? 0.65
            : (chosen.type === 'shot' && (hasSkill(p, 'long_shot') || hasSkill(p, 'finesse_curler')) && !inBoxZone) ? 0.74
            : 1.0;
          delay = clamp(rawDelay * boxShotQuick * aceQuick, 0.020, 0.19);
        }
        const wasSameType = p.pending?.type === chosen.type;
        const atTime = wasSameType
          ? Math.min(w.t + delay, Math.max(w.t + 0.04, p.pending.at + (chosen.type === 'pass' ? 0.08 : 0)))
          : w.t + delay;
        p.pending = { ...chosen, at: atTime, scanStart: w.t, scanDur: Math.max(0.18, atTime - w.t), hesitate, checkYaw };
        // Emit 3D head-up scan & shoulder-check sweep once per possession when player observes the pitch!
        if (!p.scannedThisPoss && chosen.type === 'pass' && delay >= 0.15) {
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
    const isScanningPass = p.pending.type === 'pass' && rem > 0.10;
    // Only panic-hurry a scan when an opponent is genuinely tackling-close (<2.15m); at 2.2-3.6m keep composed observation!
    if (isScanningPass && oppBallDist < 2.15) {
      p.pending.at = Math.min(p.pending.at, w.t + 0.06);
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
        // Approach rolling ball briskly (4.6 m/s), then steady to composed 1.9-2.5 m/s scan posture once poised on ball!
        const settlePace = r > 0.45 ? 4.6 : (p.pending.hesitate ? 1.85 : 2.50);
        target(p, b.x + b.vx * 0.12 - 0.34 * fxS, b.z + b.vz * 0.12 - 0.34 * fzS, settlePace, 'scan');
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
      const close = r < 1.05;
      const lead = close ? 0.12 : 0.30;
      // Step crisply to authentic striking distance (~0.34m behind ball) and brake into plant posture so hips pivot naturally onto target!
      p.face = bearing(fx, fz);
      p.faceUntil = w.t + 0.14;
      const windupPace = !close ? 8.0 : r > 0.68 ? 4.6 : 2.35;
      target(p, b.x + b.vx * lead - 0.34 * fx, b.z + b.vz * lead - 0.34 * fz, windupPace, 'windup');
      const isQuickShot = p.pending.type === 'shot' && gap(p, pos(w, p.s, 105, 34)) < 25;
      const isShortPass = p.pending.type === 'pass' && range <= 16;
      const isShortFlick = p.pending.type === 'pass' && range <= 7.2;
      const passVisIQ = clamp(((p.pass || 5) * 0.45 + (p.mental || 5.5) * 0.55 - 3.8) / 5.2 + ((hasSkill(p, 'through_pass') || hasSkill(p, 'whipped_cross') || hasSkill(p, 'trivela_switch')) ? 0.15 : 0), 0, 1);
      const overdue = w.t > p.pending.at + (isShortPass ? 0.12 : 0.17);
      const maxKickReach = (overdue || isQuickShot) ? 0.92 : isShortPass ? 0.86 : 0.78;
      const yawErr = Math.abs(wrap(bearing(fx, fz) - p.yaw));
      const shortFlickOk = isShortFlick && yawErr < (1.48 + passVisIQ * 0.68);
      const passYawCap = isShortPass
        ? (overdue ? (1.02 + passVisIQ * 0.12) : (0.88 + passVisIQ * 0.14))
        : (overdue ? (0.88 + passVisIQ * 0.10) : (0.76 + passVisIQ * 0.12));
      const yawOk = p.pending.type === 'shot'
        ? yawErr < (overdue ? 0.98 : 0.86)
        : p.pending.type === 'clear'
          ? yawErr < (overdue ? 1.42 : 1.15)
          : (yawErr < passYawCap || shortFlickOk);
      const aligned = r <= maxKickReach && yawOk && (
        (overdue && r <= 0.92)
        || (
          forward > (isQuickShot ? -0.06 : isShortPass ? -0.20 : 0.02)
          && Math.abs(side) < (isQuickShot ? 0.80 : isShortPass ? 0.86 : 0.74)
        )
      );
      if (w.t >= p.pending.at && aligned) {
        let gkBlocker = null;
        if (!p.i) {
          const afterCatch = Boolean(p.handsStart && w.t - p.handsStart < 6.0);
          // V8.4-C.10.1: Authentic foot-front blocker corridor paired with open-teammate short-pass reroute!
          const checkDist = afterCatch ? 15.0 : 6.4;
          const checkH = afterCatch ? 3.20 : 1.85;
          for (const q of w.teams[1 - p.s]) {
            if (q.out || gap(q, b) > checkDist) continue;
            const [tL, hL] = aimLine(b, p.pending, q);
            const qProj = { x: q.x + q.vx * 0.30, z: q.z + q.vz * 0.30 };
            const [tP, hP] = aimLine(b, p.pending, qProj);
            const [tP2, hP2] = afterCatch
              ? aimLine(b, p.pending, { x: q.x + q.vx * 0.55, z: q.z + q.vz * 0.55 })
              : [-1, 99];
            const [tP3, hP3] = afterCatch
              ? aimLine(b, p.pending, { x: q.x + q.vx * 0.85, z: q.z + q.vz * 0.85 })
              : [-1, 99];
            if ((tL > -0.05 && tL < 0.94 && hL < checkH)
              || (tP > -0.05 && tP < 0.94 && hP < checkH)
              || (afterCatch && tP2 > -0.05 && tP2 < 0.96 && hP2 < checkH)
              || (afterCatch && tP3 > -0.05 && tP3 < 0.96 && hP3 < checkH)) { gkBlocker = q; break; }
          }
          if (!gkBlocker && !stepClear(w, p, p.pending)) {
            gkBlocker = nearest(w, 1 - p.s, b)[0];
          }
        }
        if (gkBlocker) {
          // V8.4-C.10.1: Before hoofing a long clearance, FIRST check if another open teammate has a completely safe short-pass lane!
          const afterCatchNow = Boolean(p.handsStart && w.t - p.handsStart < 6.0);
          const minAltH = afterCatchNow ? 3.20 : 2.25;
          let altPass = null, altScore = -1e4;
          if (w.orders?.[p.s] !== 'defend') {
            for (const m of w.teams[p.s]) {
              if (!m.i || m.out || m.id === p.pending.to) continue;
              const mDist = gap(p, m);
              if (mDist < (afterCatchNow ? 10.2 : 7.5) || mDist > 34.0) continue;
              const mSpace = nearest(w, 1 - p.s, m)[1];
              if (mSpace < (afterCatchNow ? 4.8 : 3.4)) continue;
              const mAim = { x: clamp(m.x + m.vx * 0.35, 1.5, 103.5), z: clamp(m.z + m.vz * 0.35, 2.2, 65.8) };
              if (!stepClear(w, p, mAim)) continue;
              let laneMinH = 99;
              for (const q of w.teams[1 - p.s]) {
                if (q.out) continue;
                const [t0, h0] = aimLine(b, mAim, q);
                if (t0 > -0.05 && t0 < 0.96) laneMinH = Math.min(laneMinH, h0);
                const [tA, hA] = aimLine(b, mAim, { x: q.x + q.vx * 0.30, z: q.z + q.vz * 0.30 });
                if (tA > -0.05 && tA < 0.96) laneMinH = Math.min(laneMinH, hA);
                if (afterCatchNow) {
                  const [tB, hB] = aimLine(b, mAim, { x: q.x + q.vx * 0.55, z: q.z + q.vz * 0.55 });
                  if (tB > -0.05 && tB < 0.96) laneMinH = Math.min(laneMinH, hB);
                  const [tC, hC] = aimLine(b, mAim, { x: q.x + q.vx * 0.85, z: q.z + q.vz * 0.85 });
                  if (tC > -0.05 && tC < 0.96) laneMinH = Math.min(laneMinH, hC);
                }
              }
              if (laneMinH < minAltH) continue;
              const scA = Math.min(mSpace, 10) * 1.4 + Math.min(laneMinH, 6) * 0.8 - Math.abs(mDist - 16) * 0.15;
              if (scA > altScore) {
                altScore = scA;
                altPass = { ...p.pending, type: 'pass', to: m.id, x: mAim.x, z: mAim.z, loft: false };
              }
            }
          }
          if (altPass) {
            p.yaw = bearing(altPass.x - p.x, altPass.z - p.z);
            release(w, p, altPass);
          } else {
            // V6.2.2: Safe interior corridor GK clearance (prefer open central/half-space aerial target; NEVER aim at Z=4/64 touchline!)
            const clrX = clamp(p.x + dir(w, p.s) * 36, 12, 93);
            const aerialTarget = w.teams[p.s]
              .filter(m => m.i && !m.out && depth(w, p.s, m.x) >= 30 && gap(p, m) >= 22 && m.z >= 12 && m.z <= 56)
              .sort((u, v) => (v.head + v.strength + Math.min(8, nearest(w, 1 - p.s, v)[1]) * 1.4) - (u.head + u.strength + Math.min(8, nearest(w, 1 - p.s, u)[1]) * 1.4))[0];
            let bestX = clrX;
            let bestZ = clamp(p.z + (gkBlocker.z >= p.z ? -14 : 14), 16, 52);
            if (aerialTarget) {
              bestX = clamp(aerialTarget.x - dir(w, p.s) * 1.5, 12, 93);
              bestZ = clamp(aerialTarget.z, 14, 54);
            } else {
              let bestMinH = -1;
              for (const candZ of [16, 25, 34, 43, 52]) {
                let minH = 99;
                for (const q of w.teams[1 - p.s]) {
                  if (q.out || gap(q, b) > 15) continue;
                  const [tC, hC] = aimLine(b, { x: clrX, z: candZ }, { x: q.x + q.vx * 0.3, z: q.z + q.vz * 0.3 });
                  if (tC > 0 && tC < 0.95) minH = Math.min(minH, hC);
                }
                const edgeBias = 0.08 * (18 - Math.abs(candZ - 34));
                if (minH + edgeBias > bestMinH) { bestMinH = minH + edgeBias; bestZ = candZ; }
              }
            }
            const safeLoft = {
              ...p.pending,
              type: 'clear',
              to: aerialTarget?.id || 0,
              loft: true,
              gkClearHigh: true,
              gkThrow: false,
              gkRoll: false,
              x: bestX,
              z: bestZ,
            };
            release(w, p, safeLoft);
          }
        } else if (p.pending.type === 'pass' && p.i && oppBallDist <= 2.3 && w.t - p.since < 1.8 && !stepClear(w, p, p.pending)) {
          const f = nearest(w, 1 - p.s, p)[0];
          p.idea = { type: 'shield', x: p.x + (p.x - f.x) * 1.6, z: p.z + (p.z - f.z) * 1.6, pace: 2.85 };
          p.pending = null; p.next = w.t + 0.16; p.faceUntil = 0;
        } else release(w, p, p.pending);
      } else if (w.t > p.pending.at + 0.30 && !aligned) {
        if (r <= 0.96 && yawOk) {
          release(w, p, p.pending);
        } else {
          p.pending = null; p.next = w.t; p.idea = null;
        }
      }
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
        const tx = clamp(p.x + ux * 0.50, 0.4, 104.6), tz = clamp(p.z + uz * 0.50, 0.4, 67.6);
        strike(b, tx, tz, clamp(gap(b, { x: tx, z: tz }) / 0.22 + 0.42, 0.85, 3.6));
        p.lastContact = w.t; p.touch = w.t + 0.22;
        note(w, 'drive', p, { shield: true });
      }
    } else {
      if (r >= 0.76) target(p, b.x + b.vx * 0.50, b.z + b.vz * 0.50, Math.min(topSpeed(p), 8.2), 'pursue');
      else target(p, a.x, a.z, v, 'drive');
      const stDribPre = p.style || { dribbleDrive: 0.4, surgeDrive: 0.35 };
      const pAnkle = hasSkill(p, 'ankle_breaker');
      const pTurbo = hasSkill(p, 'turbo_surge');
      const urgentFeintReady = p.i && nearOpp && oppBallDist >= 0.88 && oppBallDist <= 3.85 && (stDribPre.dribbleDrive >= 0.50 || pAnkle) && w.t >= (p.feintCd || 0) && w.t >= p.touch - 0.10;
      if (r < 0.76 && (w.t >= p.touch || urgentFeintReady) && b.y < 0.35) {
        const speed = len(p.vx, p.vz);
        const scale = 1 / Math.max(0.05, gap(a, p)), ux = (a.x - p.x) * scale, uz = (a.z - p.z) * scale;
        const stDrib = stDribPre;
        // Style-Driven 1v1 Body-Feint: ONLY flair dribblers (high dribbleDrive or ankle_breaker) regularly attempt take-ons!
        let didFeint = false;
        const canFeintNow = p.i && nearOpp && oppBallDist >= 0.88 && oppBallDist <= 4.55 && w.t >= (p.feintCd || 0) && depth(w, p.s, p.x) > 24;
        if (canFeintNow) {
          const toOppX = nearOpp.x - p.x, toOppZ = nearOpp.z - p.z;
          const oppAhead = (toOppX * ux + toOppZ * uz) / Math.max(0.1, len(toOppX, toOppZ));
          if (oppAhead > -0.22) {
            const fatigueEdge = clamp((p.energy - nearOpp.energy) * 0.45, -0.14, 0.18);
            const feintTryProb = (stDrib.dribbleDrive < 0.48 && !pAnkle && !a.roundGk)
              ? 0.015
              : clamp(0.24 + Math.max(0, stDrib.dribbleDrive - 0.48) * 1.75 + (pAnkle ? 0.24 : 0) + (a.roundGk ? 0.42 : 0) + fatigueEdge * 0.30, 0.20, 0.92);
            if (w.rand() < feintTryProb) {
              p.feintCd = w.t + (pAnkle ? 1.35 : stDrib.dribbleDrive >= 0.66 ? 1.55 : 2.35);
              const winProb = clamp(
                0.46 + 0.052 * (p.dribble - nearOpp.press) + 0.024 * (p.run - nearOpp.run)
                + (stDrib.dribbleDrive - 0.45) * 0.34
                + (pAnkle ? 0.14 : 0)
                - (hasSkill(nearOpp, 'iron_wall') ? 0.08 : 0)
                + fatigueEdge
                + 0.04 * clamp((p.formTier || 0) - (nearOpp.formTier || 0), -3, 3)
                + (a.roundGk ? 0.14 : 0),
                0.22, 0.90
              );
              if (w.rand() < winProb) {
                // V1.1 Personality × Opponent-Position Beaten-Defender Fouls:
                // - Boring midfield (<62m): almost never whistle-grab unless cynical breakaway!
                // - Danger FK zone (64–88.5m): gritty/tired/outpaced defenders commit realistic tactical trips!
                // - Penalty Box (>88.5m): rare authentic panicked clip when wrong-footed inside box -> real penalties (~0.25/match)!
                const pAttD = depth(w, p.s, p.x);
                const defInOwnBox = pAttD >= 88.5 && Math.abs(p.z - 34) <= 20.16;
                const defBite = nearOpp.style?.markTightness ?? 0.5;
                const defTough = clamp(nearOpp.pref?.xTough || 0, -2, 2);
                const defTiredRash = Math.max(0, 0.72 - nearOpp.energy) * 0.22 + Math.max(0, 6.2 - (nearOpp.mental || 5.5)) * 0.025;
                const inDangerFkZone = !defInOwnBox && pAttD >= 64.0 && pAttD < 88.5 && Math.abs(p.z - 34) <= 23.0;
                const inMidfieldZone = pAttD < 62.0;
                let tactFoulProb = 0;
                if (nearOpp.i && w.foul) {
                  if (defInOwnBox) {
                    const ironCalm = hasSkill(nearOpp, 'iron_wall') ? 0.58 : 1.0;
                    tactFoulProb = clamp((0.055 + Math.max(0, defBite - 0.42) * 0.12 + defTough * 0.022 + defTiredRash + (pAnkle ? 0.045 : 0)) * ironCalm * (nearOpp.book ? 0.65 : 1.0), 0.025, 0.17);
                  } else if (inDangerFkZone && !nearOpp.book) {
                    tactFoulProb = clamp(0.16 + Math.max(0, defBite - 0.40) * 0.28 + defTough * 0.035 + defTiredRash + (pAnkle ? 0.07 : 0), 0.10, 0.46);
                  } else if (inMidfieldZone && !nearOpp.book) {
                    const cynicalBreak = (w.counterWindowUntil?.[p.s] || 0) > w.t && pAttD >= 44;
                    tactFoulProb = cynicalBreak ? clamp(0.08 + defTough * 0.03, 0.04, 0.18) : 0.025;
                  } else if (!nearOpp.book) {
                    tactFoulProb = clamp(0.06 + Math.max(0, defBite - 0.45) * 0.15 + defTough * 0.02, 0.03, 0.18);
                  }
                }
                if (tactFoulProb > 0 && w.rand() < tactFoulProb) {
                  note(w, 'tackle', nearOpp, { victim: p.id, rear: true, tactical: !defInOwnBox, boxTrip: defInOwnBox });
                  w.foul(w, nearOpp, p, false, true, { tactical: !defInOwnBox });
                  return;
                }
                didFeint = true;
                const ankleAce = pAnkle ? recordAceTrigger(w, p, 'ankle_breaker', '变向过人') : null;
                // Cut sharply past defender's weak side (away from touchline and driving forward!)
                const crossZ = ux * toOppZ - uz * toOppX;
                let cutSign = crossZ >= 0 ? -1 : 1;
                if (p.z < 9) cutSign = 1;
                else if (p.z > 59) cutSign = -1;
                const cutAng = cutSign * (0.50 + w.rand() * 0.16);
                const ca = Math.cos(cutAng), sa = Math.sin(cutAng);
                const fx = ux * ca - uz * sa, fz = ux * sa + uz * ca;
                const burstDist = pAnkle ? 3.35 : 3.05;
                const burstX = clamp(p.x + fx * burstDist, 0.8, 104.2);
                const burstZ = clamp(p.z + fz * burstDist, 0.8, 67.2);
                const knockSpd = clamp(4.6 + 0.28 * p.run + (pAnkle ? 0.35 : 0) + w.rand() * 0.45, 4.7, 7.2);
                strike(b, burstX, burstZ, knockSpd);
                p.lastContact = w.t; p.touch = w.t + 0.24;
                p.graceUntil = Math.max(p.graceUntil || 0, w.t + (pAnkle ? 0.50 : 0.42));
                p.energy = Math.max(0.22, p.energy - 0.008);
                // Wrong-foot beaten defender realistically (~0.36s; +0.12s vs ankle_breaker!) AND wake nearest covering teammate!
                nearOpp.lock = Math.max(nearOpp.lock, w.t + (pAnkle ? 0.46 : 0.34));
                nearOpp.ready = Math.max(nearOpp.ready, w.t + (pAnkle ? 0.58 : 0.46));
                nearOpp.tryAt = Math.max(nearOpp.tryAt || 0, w.t + (pAnkle ? 0.74 : 0.62));
                let coverDef = null, coverDist = 18;
                for (const cd of w.teams[1 - p.s]) {
                  if (!cd.i || cd.out || cd === nearOpp || cd.lock > w.t) continue;
                  const gd = gap(cd, p);
                  if (gd < coverDist) { coverDist = gd; coverDef = cd; }
                }
                if (coverDef) {
                  const wakeLag = 0.04 + clamp((8.5 - (coverDef.mental || 5.5)) * 0.025, 0, 0.14);
                  coverDef.next = Math.min(coverDef.next, w.t + wakeLag);
                }
                note(w, 'stagger', nearOpp, { from: p.id, feint: true });
                if (w.teamStats?.[p.s]) w.teamStats[p.s].carries++;
                note(w, 'drive', p, { foot: p.foot, feint: true, roundGk: !!a.roundGk, bigTouch: true, ...(ankleAce ? { aceId: ankleAce.aceId, aceName: ankleAce.aceName } : {}) });
                target(p, burstX, burstZ, Math.min(dribbleTopSpeed(p) + (pAnkle ? 0.70 : 0.45), 8.5), 'feint');
              } else {
                // Failed feint: defender reads the drop of the shoulder and gets an immediate tackle window!
                nearOpp.tryAt = Math.min(nearOpp.tryAt || w.t, w.t);
                p.touch = w.t + 0.28;
              }
            }
          }
        }
        if (!didFeint) {
          // V8.4-C.10.1: Snug close-control dribbling scaled by dribble attribute; big sprint knocks ONLY in genuine open space (>4.1m from opponents)!
          const bigTouch = clamp((speed - 4.65) / 2.2, 0, 1) * clamp((oppBallDist - (pTurbo ? 3.2 : 4.1)) / 3.2, 0, 1);
          const dt = 0.18 + 0.014 * speed + bigTouch * 0.12;
          const tightCtrl = clamp((p.dribble - 5) * 0.016, -0.05, 0.08);
          const lead = 0.41 + 0.018 * speed - tightCtrl + bigTouch * (0.46 + 0.022 * p.dribble);
          const topCap = dribbleTopSpeed(p) + (pTurbo && oppBallDist > 2.6 ? 0.55 : 0);
          const pace = Math.min(v, speed + (pTurbo ? 0.55 : 0.42), topCap);
          const x = clamp(p.x + (p.vx * 0.78 + ux * pace * 0.22) * dt + ux * lead, 0.5, 104.5);
          const z = clamp(p.z + (p.vz * 0.78 + uz * pace * 0.22) * dt + uz * lead, 0.5, 67.5);
          // Calibrated grass drag compensation so the ball stays right in stride (never launches >1.2m out of control in traffic!)
          const drive = clamp(gap(b, { x, z }) / dt + (bigTouch > 0.2 ? 0.52 : 0.34), 0, 8.8);
          strike(b, x, z, drive); p.lastContact = w.t; p.touch = w.t + dt;
          if (bigTouch > 0.18) p.graceUntil = Math.max(p.graceUntil || 0, w.t + dt + 0.24);
          const carryProg = p.carryStartX != null ? dir(w, p.s) * (p.x - p.carryStartX) : 0;
          const isLongSurge = carryProg >= 17.5 && speed >= 5.2;
          let turboAce = null;
          if (pTurbo && carryProg >= 12.0 && speed >= 5.0 && (w.t - (p.lastTurboAt || -99)) >= 5.0) {
            p.lastTurboAt = w.t;
            turboAce = recordAceTrigger(w, p, 'turbo_surge', '边路超车');
          }
          if (isLongSurge) p.energy = Math.max(0.22, p.energy - (pTurbo ? 0.002 : 0.004));
          if (w.teamStats?.[p.s]) w.teamStats[p.s].carries++;
          note(w, 'drive', p, { foot: p.foot, bigTouch: bigTouch > 0.35, surge: isLongSurge, ...(turboAce ? { aceId: turboAce.aceId, aceName: turboAce.aceName } : {}) });
        }
      }
    }
  } else target(p, b.x + b.vx * 0.28, b.z + b.vz * 0.28, Math.max(6.8, len(p.vx, p.vz) + 1.2), 'receive');
}
