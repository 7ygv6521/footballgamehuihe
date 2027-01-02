// Unified Off-Ball Defensive Brain: driven purely by TACTIC_DNA, matchUrgency, Emergent Allocation & Elastic 3-Line Block.
// ZERO scattered highPress/lowBlock cliffs, ZERO hardcoded press counts, continuous Engage-Delay-Cover + 5-Corridor Width Balance.
import { bearing, topSpeed, gap, dir, depth, clamp, pos, obeyFactor, wrap, cosine, playerStarThreat } from './world.mjs';
import { go, read } from './support.mjs';
import { allocateDefendersEmergent, corridorOccupancy5, balanceCorridorZ, effectiveDNA } from './spatial.mjs';
import { getTeamBrain } from './team-brain.mjs';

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

  const dna = effectiveDNA(w, s);
  const brain = getTeamBrain(w, s);
  const pressHighFactor = clamp((dna.pressAppetite - 0.70) / 0.52, 0, 1); // 0 = defend, ~0.5 = balanced, 1 = attack

  // Persistent defensive role hysteresis
  w.defLocks ||= [{}, {}];
  const lock = w.defLocks[s];
  const curCarrierKey = w.own ? `${w.own.s}:${w.own.id}` : `free:${w.flight?.s ?? -1}`;
  lock.carrierChanged = lock.carrierKey !== curCarrierKey;
  if (lock.carrierChanged) {
    lock.carrierKey = curCarrierKey;
    lock.leadUntil = 0; lock.secondUntil = 0; lock.coverUntil = 0;
  }

  // V5.3 Ball-Travel Anticipation: while an opposing pass is flying (>0.14s human beat), read the receiver's landing point!
  const flightRec = (!w.own && w.flight?.type === 'pass' && w.flight.s !== s && w.flight.to && (w.t - w.flight.time) >= 0.14)
    ? w.by[w.flight.to]
    : null;
  const threat = w.own || b;
  const rawSeenX = clamp(b.x + threat.vx * 0.22, 0.5, 104.5);
  const rawSeenZ = clamp(b.z + threat.vz * 0.22, 0.6, 67.4);
  const seen = (flightRec && flightRec.i && !flightRec.out)
    ? {
        x: clamp(flightRec.x * 0.72 + rawSeenX * 0.28 + flightRec.vx * 0.18, 0.5, 104.5),
        z: clamp(flightRec.z * 0.72 + rawSeenZ * 0.28 + flightRec.vz * 0.18, 0.6, 67.4),
      }
    : { x: rawSeenX, z: rawSeenZ };
  const seenX = depth(w, s, seen.x);
  const pivot = depth(w, s, w.center?.x ?? b.x);
  const anchorX = Math.min(X, pivot * 0.35 + X * 0.65);

  // Authentic Ball-Covered vs Ball-Uncovered + Deepest Threatening Runner perception
  let ballPressure = 99;
  for (const p of players) {
    if (depth(w, s, p.x) <= X + 2.2) {
      const dist = gap(p, threat);
      if (dist < ballPressure) ballPressure = dist;
    }
  }
  const carrierFacingGoal = w.own ? cosine(wrap(bearing(goal.x - w.own.x, 34 - w.own.z) - w.own.yaw)) > 0.20 : true;
  const ballUncovered = (ballPressure > 3.05 && carrierFacingGoal) || !w.own;
  const inTransition = w.lastTurnoverSide === s && (w.t - (w.lastTurnoverAt ?? -99)) <= 3.0 && X < 78;

  let deepestThreatX = 99;
  for (const opp of w.teams[1 - s]) {
    if (!opp.i || opp.out || opp === w.own) continue;
    const runAtGoal = Math.max(0, -opp.vx * d);
    const ownHalfRun = depth(w, s, opp.x) < 44;
    const projX = depth(w, s, opp.x + opp.vx * (runAtGoal > 1.3 ? (ownHalfRun ? 0.85 : 0.54) : 0.28));
    if (projX < X + 13 && projX < deepestThreatX) deepestThreatX = projX;
  }

  // Smooth DNA-driven Back-Line Baseline + Continuous Own-Half Protective Cushion (ZERO 24m air-wall cliff!)
  const carrierSprintAtGoal = w.own ? Math.max(0, -w.own.vx * d) : 0;
  const dropScale = 1 - pressHighFactor * 0.32;
  const chargeDrop = carrierSprintAtGoal > 1.1 ? Math.min(5.6, (carrierSprintAtGoal - 0.8) * 1.35) * dropScale : 0;
  const ownThirdDrop = X < 38 ? clamp((38 - X) * 0.28, 0, 4.8) * dropScale : 0;
  const uncoveredShift = ballUncovered
    ? -(4.6 - pressHighFactor * 1.4)
    : (0.3 + pressHighFactor * 1.3);
  // Midfield-only elite step-up / trap push: NEVER push defenders forward when ball is already in own third (<36m)!
  const eliteZoneScale = clamp((X - 36.0) / 14.0, 0, 1);
  const eliteLinePush = ((brain.offsideStepUp ? 2.6 * brain.elite : 0) + (brain.trapActive ? 1.8 * brain.elite : 0)) * eliteZoneScale;

  // Smooth continuous drop floor from midfield down into the penalty box (eliminates the old X<24m cliff!)
  const approachFrac = clamp((X - 18.0) / 30.0, 0, 1);
  const boxFloor = Math.max(2.6, Math.min(7.5, seenX - 5.0));
  const refMinLine = boxFloor + (dna.lineMin - boxFloor) * approachFrac;
  const refMaxLine = dna.lineMax - (ballUncovered ? 4.2 * (0.45 + 0.55 * pressHighFactor) : 0) + (brain.offsideStepUp ? 2.0 * brain.elite * eliteZoneScale : 0);

  // Dampen positive high-line bias smoothly as the ball penetrates our own half so back-4 never stands flat with the ball!
  const ownHalfBiasDamp = X < 58 ? clamp((X - 15.0) / 43.0, 0.14, 1.0) : 1.0;
  const minOwnHalfCushion = 7.4 + (1 - pressHighFactor) * 2.6 + (ballUncovered ? 1.5 : 0);
  const validMidStepUp = brain.offsideStepUp && X >= 44 && !ballUncovered;

  const computeLine = (lineBiasEff) => {
    const effBias = lineBiasEff > 0 ? lineBiasEff * ownHalfBiasDamp : lineBiasEff;
    let ln = clamp(Math.min(anchorX, X + 1.5) - 10.2 + effBias + uncoveredShift + eliteLinePush - chargeDrop - ownThirdDrop, refMinLine, refMaxLine);
    // Guarantee realistic goal-side defensive depth cushion as ball approaches & enters our half (<56m)
    if (X < 56) {
      const cushionBlend = clamp((56 - X) / 14.0, 0, 1);
      const safeCap = X - minOwnHalfCushion * cushionBlend;
      ln = Math.min(ln, Math.max(refMinLine, safeCap));
    }
    // Universal Deepest-Threat Tracking (ALL tactics, including attack & elite cohesion — never ignore a sprinting striker!)
    if (deepestThreatX < 58 && !validMidStepUp) {
      const deepThreat = deepestThreatX < 44;
      const shoulder = ballUncovered
        ? (deepThreat ? -2.4 : -1.6)
        : (deepThreat ? -1.0 : (0.2 + pressHighFactor * 0.5));
      ln = Math.min(ln, Math.max(refMinLine, deepestThreatX + shoulder));
    }
    return ln;
  };
  const refLine = computeLine(dna.lineBias);

  const gkHolding = Boolean(w.own && !w.own.i && w.own.hands && w.t < w.own.hands + 1.15);
  // Deep sweeper / cover CB activates in own-third central danger (<34m) so one CB always protects behind!
  const sweeperCb = (X > 2 && X < 34 && Math.abs(z - 34) < 19)
    ? players.filter(p => p.back && !p.wide).sort((a, b) => depth(w, s, a.x) - depth(w, s, b.x))[0] || null
    : null;
  if (sweeperCb && (depth(w, s, sweeperCb.x) >= X - 2.4 || Math.abs(sweeperCb.z - seen.z) > 4.2)) {
    sweeperCb.next = Math.min(sweeperCb.next, w.t);
  }
  if (validMidStepUp) {
    for (const p of players) if (p.back) p.next = Math.min(p.next, w.t);
  }

  // Emergent Opportunity-Cost Defensive Allocator (Press / Mark / Screen / Zone)
  const { assigned, pressers } = allocateDefendersEmergent(w, s, players, {
    seen, seenX, X, goal, d, refLine, dna, gkHolding,
    ballUncovered, sweeperCb, lock, arrivalFn: arrival,
  });

  // V6 Collective Pressing Trap Cage (Arsenal/Pep 3-man synchronized outlet lock) & Front-2 Pivot Cover-Shadow!
  const trapLockMap = new Map();
  const pivotShadowMap = new Map();
  if (brain.elite > 0.15 && !gkHolding) {
    if (brain.trapActive && brain.trapOutlets.length) {
      const taken = new Set();
      for (const outlet of brain.trapOutlets) {
        let bestP = null, bestD = 16.5;
        for (const p of players) {
          if (taken.has(p)) continue;
          const rCur = assigned.get(p);
          if (rCur && (rCur.kind === 'press' || (rCur.kind === 'mark' && (rCur.inBox || rCur.inEdge)))) continue;
          if (p.back && !p.wide && X > 26) continue;
          const gd = gap(p, outlet);
          if (gd < bestD) { bestD = gd; bestP = p; }
        }
        if (bestP) {
          taken.add(bestP);
          trapLockMap.set(bestP.id, outlet);
          bestP.next = Math.min(bestP.next, w.t);
        }
      }
    } else if (brain.phase === 'BLOCK' && brain.pivotShadows.length) {
      const freeFwds = players.filter(p => p.front && (assigned.get(p)?.kind === 'zone' || !assigned.has(p)));
      for (let i = 0; i < Math.min(freeFwds.length, brain.pivotShadows.length); i++) {
        pivotShadowMap.set(freeFwds[i].id, brain.pivotShadows[i]);
      }
    }
  }

  const secondPress = pressers[1] || null;
  const cbSteppedOut = pressers.some(p => p.back && !p.wide);
  // Protect box AND D-arc (up to 27.5m): never repel zonal defenders 7.4m away from a shooter standing at the D-arc!
  const openMid = X >= 27.5;
  const secondPressNear = Boolean(secondPress && gap(secondPress, seen) < 4.2);
  const outletMan = players.filter(p => p.front).sort((a, b) => b.run - a.run)[0] || null;

  // If an attacker gets the ball uncontested inside 28m (box/D-arc), wake the closest defender immediately!
  if (!gkHolding && X < 28.0 && ballPressure > 2.8 && pressers[0]) {
    pressers[0].next = Math.min(pressers[0].next, w.t);
  }

  for (const p of players) {
    if (p.next > w.t) continue;
    const role = assigned.get(p) || { kind: 'zone' };
    const obey = obeyFactor(w, p);
    const line = computeLine(dna.lineBias * (0.28 + 0.72 * obey));

    // Global Elastic 3-Line Spine (works identically in high press, low block, AND when opposing GK holds the ball!)
    const maxMidX = clamp(refMaxLine + dna.bankSep + 3.5, 38.0, 70.0);
    const minMidAhead = X < 18 ? line + 7.4 : line + 8.6;
    const desiredMid = line + dna.bankSep;
    const ballPullMid = (X < 64 && !gkHolding) ? (desiredMid * 0.74 + Math.max(minMidAhead, X - 1.2) * 0.26) : desiredMid;
    const sharedMidX = clamp(Math.max(minMidAhead, ballPullMid), minMidAhead, Math.max(minMidAhead, Math.min(maxMidX, line + dna.bankSep + 2.6)));

    const q = role.kind === 'mark' ? role.target : null;
    const r = gap(p, b);
    const tightMark = Boolean(q && (role.inBox || role.inEdge));
    const close = role.kind === 'press' || role.kind === 'screen' || tightMark || (q && gap(p, q) < 8);
    // V6.2.2 Low-Tier Defender Differentiation: anchored at >=7.2 (elite unchanged), lower-tier defenders read slower & leave slightly looser marking gaps!
    const defIQScore = (p.mental || 5.5) * 0.55 + (p.press || 5.5) * 0.45;
    const defGap = Math.max(0, 7.2 - defIQScore);
    const readLag = (tightMark ? defGap * 0.018 : (clamp((6.5 - (p.mental || 5.5)) * 0.012, -0.025, 0.045) + defGap * 0.026)) + (p.energy < 0.62 ? clamp((0.62 - p.energy) * 0.14, 0, 0.055) : 0);
    read(w, p, clamp((tightMark ? 0.09 : close ? 0.10 : r < 22 ? 0.18 : 0.26) + readLag, 0.09, 0.40));
    p.watch = q?.id || 0;
    const formPace = 0.14 * clamp(p.formTier || 0, -2, 2);

    if (role.kind === 'press' && role.pressRank === 0) {
      // 1. Lead Presser: Curved Cover-Shadow Press + Wide Show-Outside + Active Box-Approach Challenge (scaled by mental IQ!)
      const step = clamp(gap(seen, goal), 0.1, 100);
      const pressIQ = clamp(((p.mental || 5.5) - 3.6) / 4.8, 0.25, 1.0);
      const hasGoalSideCover = players.some(o => o !== p && depth(w, s, o.x) < X - 1.0 && Math.abs(o.z - z) < 12.0);
      const carrierHold = w.own ? Math.max(0, w.t - (w.own.since || w.t)) : 0;
      const inPressZone = X <= dna.pressTrigger + 3.0;
      const rashBite = (p.pref.xTough > 0 || p.mental <= 5.5) && !gkHolding;
      const heavyTouchTrig = Boolean(w.own?.lastTrapHeavy && (w.t - (w.own.lastTrapAt ?? -99)) < 0.90);
      const backToGoalTrig = Boolean(w.own && !carrierFacingGoal);
      const touchlineTrig = Math.abs(seen.z - 34) > 24.5;
      const isLowBlock = w.orders?.[s] === 'defend' || w.orders?.[s] === 'counter';
      const boxDangerTrig = X < (isLowBlock ? 41 : 38);
      const anyTrigger = heavyTouchTrig || backToGoalTrig || touchlineTrig || Boolean(flightRec) || inTransition;

      let engageU = 0;
      if (!gkHolding) {
        if (boxDangerTrig) engageU = 1.0;
        else if (inPressZone || anyTrigger) engageU = clamp(0.62 + (hasGoalSideCover ? 0.26 : 0) + (X < 52 ? 0.20 : 0) + (anyTrigger ? 0.24 : 0) + clamp((carrierHold - 0.55) * 0.30, 0, 0.34), 0.48, 1.0);
        else engageU = clamp(0.28 + (carrierHold > 1.0 ? 0.32 : 0) + (hasGoalSideCover ? 0.18 : 0), 0.20, 0.78);
        if (!hasGoalSideCover && !boxDangerTrig && X >= 38 && carrierSprintAtGoal > 2.5 && carrierHold < 1.2) {
          engageU = Math.min(engageU, 0.55);
        }
      }
      let buffer;
      if (gkHolding) buffer = 7.2;
      else if (boxDangerTrig || engageU >= 0.72) buffer = r < 4.5 ? clamp(0.02 + (1 - engageU) * 0.14, 0.02, 0.14) : clamp(0.10 + r * 0.012, 0.10, 0.34);
      else if (engageU >= 0.52) buffer = r < 4.0 ? clamp(0.10 + (1 - engageU) * 0.30, 0.10, 0.28) : clamp(0.24 + r * 0.02, 0.24, 0.62);
      else buffer = clamp(0.64 + (1 - engageU) * 0.58 + Math.min(0.28, r * 0.02), 0.56, 1.24);
      if (isLowBlock && boxDangerTrig && !gkHolding) buffer *= (w.orders?.[s] === 'defend' ? 0.72 : 0.84);
      if (rashBite) buffer *= 0.80;
      if (!gkHolding && defGap > 0.4) buffer += defGap * 0.09;

      const farShadowV = 6.0 + pressHighFactor * 2.1;
      const engageV = boxDangerTrig ? 9.65 : X < 58 ? 9.35 : 8.75;
      const v = (gkHolding ? 4.4 : (farShadowV + (engageV - farShadowV) * clamp(engageU, 0, 1))) + formPace;
      // Predictive velocity lead on moving ball carrier so presser intercepts their path instead of chasing stale 0.15s-old coords!
      const leadT = (!gkHolding && w.own && (boxDangerTrig || engageU >= 0.58)) ? clamp(r / 15.0, 0.06, 0.24) : 0;
      const aimX = clamp(seen.x + (w.own?.vx || 0) * leadT, 1.4, 103.6);
      const aimZ = clamp(seen.z + (w.own?.vz || 0) * leadT, 2.2, 65.8);
      const aimStep = clamp(Math.hypot(goal.x - aimX, 34 - aimZ), 0.1, 100);
      let dxPress = (goal.x - aimX) / aimStep;
      let dzPress = (34 - aimZ) / aimStep;

      // Curved Cover-Shadow Angle: screen primary central progressive lane while closing down (fade shadow out inside 3.6m so presser attacks the ball!)
      if (!gkHolding && X >= 18 && X <= 82 && r > 3.2) {
        let coverTgt = null, bestC = -99;
        for (const opp of w.teams[1 - s]) {
          if (!opp.i || opp.out || opp === w.own) continue;
          const oD = depth(w, s, opp.x);
          if (oD < seenX - 4.5 && oD > seenX - 27.0 && Math.abs(opp.z - 34) < 18.5) {
            const sc = (seenX - oD) * 0.6 - Math.abs(opp.z - 34) * 0.55 - gap(opp, seen) * 0.15;
            if (sc > bestC) { bestC = sc; coverTgt = opp; }
          }
        }
        if (coverTgt) {
          const cd = Math.max(0.5, gap(seen, coverTgt));
          const cx = (coverTgt.x - seen.x) / cd, cz = (coverTgt.z - seen.z) / cd;
          const wShadow = clamp((r > 4.2 ? 0.62 : 0.30) * pressIQ, 0.18, 0.68);
          dxPress = dxPress * (1 - wShadow) + cx * wShadow;
          dzPress = dzPress * (1 - wShadow) + cz * wShadow;
          const dl = Math.max(0.01, Math.hypot(dxPress, dzPress));
          dxPress /= dl; dzPress /= dl;
        }
      }
      const shadowDist = (!gkHolding && r > 4.2 && !boxDangerTrig) ? Math.max(buffer, clamp(r * 0.16, 0.45, 1.35)) : buffer;
      let destX = clamp(aimX + dxPress * shadowDist, 1.8, 103.2);
      let destZ = clamp(aimZ + dzPress * shadowDist, 2.6, 65.4);
      // Wide 1v1 Show-Outside IQ: protect inside cut-in channel when approaching (>2.4m), then close directly onto ball inside tackle window!
      if (!gkHolding && Math.abs(seen.z - 34) > 14.5 && X < 55 && r > 2.4) {
        const wingSign = Math.sign(seen.z - 34);
        const maxWideZ = 34 + wingSign * Math.max(0, Math.abs(seen.z - 34) - (0.75 + 0.40 * pressIQ));
        if (wingSign > 0) destZ = Math.min(destZ, maxWideZ);
        else destZ = Math.max(destZ, maxWideZ);
      }
      const dest = { x: destX, z: clamp(destZ, 2.6, 65.4) };
      if (r >= 1.25 && r <= 3.6 && depth(w, s, p.x) <= X + 1.2 && gap(p, dest) < 1.8 && !boxDangerTrig) {
        p.face = bearing(b.x - p.x, b.z - p.z); p.faceUntil = w.t + 0.12;
      }
      go(p, dest, v, 'press');
    } else if (role.kind === 'press') {
      // 2. Emergent 2nd Presser: cuts inside escape angle
      const step = clamp(gap(seen, goal), 0.1, 100);
      const cutDest = {
        x: seen.x + (goal.x - seen.x) * Math.min(0.85, step * 0.12) / step,
        z: clamp(seen.z + (seen.z < 34 ? 1.05 : -1.05), 3.2, 64.8),
      };
      if (r <= 4.2 && depth(w, s, p.x) <= X + 1.5 && gap(p, cutDest) < 2.0) {
        p.face = bearing(b.x - p.x, b.z - p.z); p.faceUntil = w.t + 0.14;
      }
      go(p, cutDest, (X < 46 ? 8.85 : 8.35) + formPace, 'press');
    } else if (role.kind === 'screen') {
      // 3. Emergent Passing-Lane Screener
      let cPt = role.point;
      if (openMid && pressers.length >= 1) {
        const minC = secondPressNear ? 7.8 : 6.6;
        const cdx = cPt.x - seen.x, cdz = cPt.z - seen.z, cd = Math.hypot(cdx, cdz);
        if (cd < minC && cd > 0.01) {
          cPt = { x: clamp(seen.x + (cdx / cd) * minC, 3.0, 102.0), z: clamp(seen.z + (cdz / cd) * minC, 4.2, 63.8) };
        }
      }
      if (r <= 9.5 && depth(w, s, p.x) <= X + 1.5 && gap(p, cPt) < 2.8) {
        p.face = bearing(b.x - p.x, b.z - p.z); p.faceUntil = w.t + 0.16;
      }
      go(p, cPt, (gap(p, cPt) > 4.5 ? 8.15 : 6.65) + formPace, 'screen');
    } else if (q) {
      // 4. Emergent Danger-Zone & Attacking-Half Man-Marker (scaled by personal style.markTightness + fatigue!)
      const g = Math.max(0.2, gap(q, goal));
      const qDepth = depth(w, s, q.x);
      const tightZone = Boolean(role.inBox || role.inEdge);
      const stMark = p.style?.markTightness ?? 0.5;
      const markSkill = clamp(((p.mental || 5.5) * 0.42 + (p.press || 5.5) * 0.36 + stMark * 2.2 + (p.pref.xDefense || 0) * 0.65) / 8.8, 0.48, 1.24);
      const eliteMarkDiscipline = clamp(1 - Math.max(0, markSkill - 0.84) * 1.15, 0.54, 1.0);
      const fatigueSlack = p.energy < 0.62 ? (0.62 - p.energy) * 1.9 : 0;
      const styleTightAdj = (0.52 - stMark) * (role.inBox ? 0.55 : role.inEdge ? 0.85 : 1.15) * (tightZone ? eliteMarkDiscipline : 1.0);
      const humanSlack = ((Math.max(0, (1.0 - markSkill) * 0.72) + fatigueSlack) * (role.inBox ? 0.20 : role.inEdge ? 0.38 : 0.90) + defGap * (role.inBox ? 0.20 : role.inEdge ? 0.26 : 0.30)) * (tightZone ? eliteMarkDiscipline : 1.0);
      const tight = role.inBox ? -0.62 : role.inEdge ? -0.48 : (pressHighFactor < 0.35 ? -0.32 : -0.14);
      const qAttack = Math.max(0, -q.vx * d);
      const cushion = (ballUncovered && qAttack > 1.2 && g > 14 && !tightZone) ? 0.56 : 0;
      const offset = clamp((role.inBox ? 0.58 : role.inEdge ? 0.78 : g < 26 ? 1.00 : g < 38 ? 1.22 : 1.52) + tight + cushion + styleTightAdj + humanSlack * 0.34, 0.42, 2.55);
      const projT = clamp(0.18 + markSkill * 0.18 - fatigueSlack * 0.06, 0.12, 0.34);
      let mx = q.x + (goal.x - q.x) / g * offset + q.vx * (qAttack > 1.2 ? projT : projT * 0.82);
      let mz = q.z + (34 - q.z) / g * offset + q.vz * (projT * 0.84);
      if (pressHighFactor < 0.8 && !tightZone && Math.abs(q.z - z) > 28) mz += (34 - mz) * 0.12;
      if (p.back && !tightZone) {
        const cbMarkMax = (!p.wide && X < 32) ? Math.min(line + 3.8, Math.max(refMinLine, seenX - 1.2)) : (line + 7.2);
        mx = pos(w, s, clamp(depth(w, s, mx), Math.max(refMinLine, line - 2.4), cbMarkMax), mz).x;
      } else if (!p.back && !p.front && !tightZone && qDepth > 32.0) {
        const midMarkMin = Math.min(qDepth - 0.8, line + 2.0);
        if (depth(w, s, mx) < midMarkMin) mx = pos(w, s, midMarkMin, mz).x;
      }
      const mDest = { x: clamp(mx, 2.2, 102.8), z: clamp(mz, 3.0, 65.0) };
      // Lightweight anti-pileup only (2.6m for non-tight markers so they stay attached to nearby #10 outlets!)
      if (openMid && pressers.length >= 2 && !tightZone && qDepth > 32.0) {
        const mdx = mDest.x - seen.x, mdz = mDest.z - seen.z, md = Math.hypot(mdx, mdz);
        if (md < 2.6 && md > 0.01) {
          mDest.x = clamp(seen.x + (mdx / md) * 2.6, 3.0, 102.0);
          mDest.z = clamp(seen.z + (mdz / md) * 2.6, 3.2, 64.8);
        }
      }
      if (r <= 11.5 && gap(p, q) < 3.5 && gap(p, mDest) < 2.2 && depth(w, s, p.x) <= qDepth + 1.5) {
        p.face = bearing(b.x - p.x, b.z - p.z); p.faceUntil = w.t + 0.16;
      }
      const trackPace = (tightZone || g < 42 || qAttack > 1.0 ? 9.65 : Math.min(8.8, 4.8 + gap(p, q) * 0.70)) * clamp(0.95 + markSkill * 0.08, 0.92, 1.08) + formPace;
      go(p, mDest, trackPace, 'mark');
    } else if (trapLockMap.has(p.id)) {
      // 4b. V6 Collective Pressing Trap Outlet Lock: snap onto the passing lane of carrier's short escape valve!
      const outOpp = trapLockMap.get(p.id);
      const tPt = {
        x: clamp(outOpp.x * 0.72 + seen.x * 0.28 + outOpp.vx * 0.16, 3.0, 102.0),
        z: clamp(outOpp.z * 0.72 + seen.z * 0.28 + outOpp.vz * 0.16, 3.5, 64.5),
      };
      p.watch = outOpp.id;
      go(p, tPt, (8.65 + brain.elite * 0.45) + formPace, 'mark');
    } else if (pivotShadowMap.has(p.id)) {
      // 4c. V6 Front-2 Central Pivot Cover-Shadow: seal opponent's #6/#8 pivots and force ball wide into our TRAP!
      const shPt = pivotShadowMap.get(p.id);
      const sPt = { x: clamp(shPt.x, 8.0, 97.0), z: clamp(shPt.z, 10.0, 58.0) };
      if (gap(p, sPt) < 2.2) { p.face = bearing(b.x - p.x, b.z - p.z); p.faceUntil = w.t + 0.16; }
      go(p, sPt, (gap(p, sPt) > 4.5 ? 7.85 : 5.65) + formPace, 'screen');
    } else {
      // 5. Zonal Shape Holders: Global Elastic 3-Line Compact Block + V6 4-4-2 Ball-Oriented Chain Shift!
      const isOutlet = (p === outletMan && X > (dna.pressAppetite < 0.85 ? 18 : 26));
      const pX = depth(w, s, p.x);
      const isSweeperCb = p === sweeperCb || (cbSteppedOut && p.back && !p.wide);
      const centralDanger = isSweeperCb && X < 34 && Math.abs(z - 34) < 19.0;

      // Unified DNA-driven maxBlockLen spring (prevents low-block & post-dead-ball >36m stretch!)
      const elasticFwdCap = Math.min(clamp(refMaxLine + dna.maxBlockLen - 3.5, 42.0, 82.0), line + dna.maxBlockLen - 1.5);
      let tx;
      if (isOutlet) {
        const minOutlet = Math.max(sharedMidX + 7.8, Math.min(elasticFwdCap, X < 20 ? 24.0 : 28.0));
        tx = clamp(sharedMidX + dna.bankSep + 1.0 + p.pref.xRun * 0.35, minOutlet, Math.max(minOutlet, elasticFwdCap));
      } else if (p.back) {
        const ballSideFb = p.wide && Math.sign(p.lane) === Math.sign(z - 34) && Math.abs(z - 34) > 10;
        const flatTol = 1 - brain.elite * 0.55;
        tx = line + (isSweeperCb ? -1.45 * flatTol : ballSideFb ? 0.5 * flatTol : 0.0);
        if (centralDanger) tx = clamp(Math.min(tx, Math.min(seenX, X) - 3.6), 2.4, Math.max(2.4, line - 2.2));
        else if (cbSteppedOut && !p.wide && X < 52) {
          // Law 2 (Pressure-Cover Triangle): when one CB steps out at 28-52m, partner CB drops 4.5-5.5m goal-side to seal behind!
          tx = Math.min(tx, Math.max(refMinLine, Math.min(line - 3.8, seenX - 5.2)));
        }
        tx = Math.max(centralDanger ? 2.4 : refMinLine, tx);
      } else if (p.front) {
        const minFwd = sharedMidX + (X < 18 ? 7.6 : 8.6);
        const maxFwd = Math.max(minFwd, Math.min(elasticFwdCap, gkHolding ? elasticFwdCap : Math.max(minFwd, X + 6.5)));
        tx = clamp(sharedMidX + dna.bankSep + 0.5 + p.pref.xRun * 0.30, minFwd, maxFwd);
      } else {
        tx = clamp(sharedMidX + (p.band - 0.5) * 1.4, minMidAhead - 0.4, Math.max(minMidAhead, Math.min(maxMidX + 1.0, line + dna.bankSep + 3.0)));
      }

      // Horizontal pitch coverage + V6 4-4-2 compact horizontal chain shift (elite cohesion slides as one unit!)
      const isWeakSide = (z - 34) * (p.lane || 0) < -4.0;
      const farWideBall = Math.abs(z - 34) > 16.0;
      const weakTuck = isWeakSide ? (farWideBall ? 0.80 : X < 26 ? 0.82 : 0.88) : 0.98;
      const ownThirdCentral = pressHighFactor < 0.8 && X < 34 && Math.abs(z - 34) < 16;
      const chainCompact = brain.elite > 0.15 && !isOutlet ? (1 - 0.18 * brain.elite) : 1.0;
      const baseSpan = (isSweeperCb ? (ownThirdCentral ? 2.6 : 4.4)
        : isOutlet ? (p.wide ? 22.5 : 14.0)
        : p.back ? (!p.wide ? (ownThirdCentral ? 8.0 : 11.4) : (X < 34 ? 24.4 : 26.0))
        : p.front ? (p.wide ? 25.4 : 17.6)
        : (p.wide ? 26.4 : 19.6)) * chainCompact;
      const laneHalfSpan = baseSpan * clamp(dna.width * 0.96, 0.86, 1.02) * weakTuck;
      const basePull = isSweeperCb ? (ownThirdCentral ? 0.76 : 0.56) : isOutlet ? 0.20 : p.back ? (ownThirdCentral && !p.wide ? 0.58 : p.wide ? 0.24 : 0.36) : p.front ? 0.24 : (p.wide ? 0.22 : 0.30);
      const ballPull = (isWeakSide && farWideBall && p.wide && !isSweeperCb) ? Math.min(basePull, 0.16) : basePull;
      // Ecological Star Gravity: nearby defenders shade 1.4-2.2m tighter toward a dangerous star carrier inside 38m, naturally freeing weak-side space
      const carrierStar = (w.own && w.own.s !== s && X < 38) ? playerStarThreat(w.own) : 0;
      const starShadeZ = (!isOutlet && !isSweeperCb && carrierStar >= 0.56 && gap(p, seen) < 18.0)
        ? clamp(seen.z - (34 + (p.lane || 0) * laneHalfSpan), -10, 10) * (carrierStar - 0.50) * 0.42
        : 0;
      let tz = centralDanger
        ? clamp(seen.z + (34 - seen.z) * 0.14, 20.0, 48.0)
        : clamp(34 + (p.lane || 0) * laneHalfSpan + (z - 34) * ballPull + starShadeZ + (!isOutlet ? brain.chainShiftZ * brain.elite * 0.38 : 0), 4.0, 64.0);

      // 5-Corridor occupancy balance: prevent 8-10 defenders cramming into the narrow center strip (even down to X>=10 for non-CBs!)
      const protectCenter = centralDanger || (isSweeperCb && X < 38) || (p.back && !p.wide && X < 26);
      if (!protectCenter && X >= 10) {
        const occ5 = corridorOccupancy5(w, s, p, true);
        tz = balanceCorridorZ(occ5, p, tz, { isBoxSlot: false, protectCenter });
      }
      if (cbSteppedOut && p.back && p.wide && isWeakSide) {
        tz = clamp(tz + (34 - tz) * 0.18, 11.0, 57.0);
      }

      let dest = pos(w, s, tx, tz);
      // V6.2.5 Local Zonal Shadowing: if an opposing attacker stands inside our zone (<=10.5m of zonal anchor) in our half,
      // gravitate goal-side toward them instead of guarding empty grass!
      let zoneShadowOpp = null;
      if (!isOutlet && !centralDanger && !gkHolding) {
        let bestZD = 10.6;
        for (const opp of w.teams[1 - s]) {
          if (!opp.i || opp.out || opp === w.own) continue;
          const oppD = depth(w, s, opp.x);
          if (oppD > 56) continue;
          const dAnchor = gap(dest, opp);
          if (dAnchor < bestZD) { bestZD = dAnchor; zoneShadowOpp = opp; }
        }
        if (zoneShadowOpp) {
          const gO = Math.max(0.5, gap(zoneShadowOpp, goal));
          const shOff = clamp(1.25 - ((p.style?.markTightness ?? 0.5) - 0.5) * 0.65, 0.78, 1.75);
          const shX = clamp(zoneShadowOpp.x + (goal.x - zoneShadowOpp.x) / gO * shOff, 2.4, 102.6);
          const shZ = clamp(zoneShadowOpp.z + (34 - zoneShadowOpp.z) / gO * shOff, 3.0, 65.0);
          const blend = clamp(0.64 + (p.style?.markTightness ?? 0.5) * 0.26, 0.62, 0.88);
          dest = { x: dest.x * (1 - blend) + shX * blend, z: dest.z * (1 - blend) + shZ * blend };
        }
      }
      const lockSweeper = (isSweeperCb || (p.back && !p.wide)) && X < 40;
      if (!lockSweeper) {
        const myGroup = p.back ? 0 : p.front ? 2 : 1;
        for (const f of players) {
          if (f === p) continue;
          const fGroup = f.back ? 0 : f.front ? 2 : 1;
          const minG = fGroup === myGroup ? 5.6 : 4.2;
          const dx = dest.x - (f.tx ?? f.x), dz = dest.z - (f.tz ?? f.z);
          const gd = Math.hypot(dx, dz);
          if (gd < minG && gd > 0.01) {
            const push = (minG - gd) * 0.58;
            dest.z = clamp(dest.z + (dz / gd) * push * 0.92, 4.0, 64.0);
            if (fGroup !== 0) dest.x = clamp(dest.x + (dx / gd) * push * 0.24, 3.0, 102.0);
          }
        }
        if (openMid && !zoneShadowOpp) {
          const bdx = dest.x - seen.x, bdz = dest.z - seen.z, bd = Math.hypot(bdx, bdz);
          const minBallSep = secondPressNear ? 7.2 : (p.back && X < 27 ? 5.8 : 6.2);
          if (bd < minBallSep && bd > 0.01) {
            const pushB = (minBallSep - bd) * 0.78;
            dest.z = clamp(dest.z + (bdz / bd) * pushB * 0.90, 4.0, 64.0);
            dest.x = clamp(dest.x + (bdx / bd) * pushB * (p.back ? 0.25 : 0.34), 4.0, 101.0);
          }
        }
      } else if (!isSweeperCb && openMid && secondPress) {
        const bdx = dest.x - seen.x, bdz = dest.z - seen.z, bd = Math.hypot(bdx, bdz);
        if (bd < 6.0 && bd > 0.01) {
          const pushB = (6.0 - bd) * 0.70;
          dest.z = clamp(dest.z + (bdz / bd) * pushB * 0.80, 16.0, 52.0);
          dest.x = pos(w, s, Math.max(2.4, Math.min(depth(w, s, dest.x), seenX - 2.4)), dest.z).x;
        }
      }

      const distDest = gap(p, dest);
      const sweeperUrgent = centralDanger && (pX > tx + 0.35 || Math.abs(p.z - tz) > 2.2);
      const backCatchup = sweeperUrgent || (p.back && (pX > tx + 1.8 || (!p.wide && Math.abs(p.z - tz) > 7.5)));
      const midCatchup = !p.back && !p.front && pX > tx + 1.6;
      const fwdElasticBack = p.front && pX > elasticFwdCap + 3.0;
      const transitionSprint = inTransition && pX > X + 1.5 && distDest > 2.4;
      const outOfPosition = transitionSprint || backCatchup || midCatchup || fwdElasticBack || pX > tx + 2.2 || distDest > 5.5 || (p.back && pX > seenX - 1.2) || (ballUncovered && p.back && pX > tx + 1.4);
      const lazyRecovery = (!transitionSprint && (p.front || p.wide) && !p.back && ((p.pref.xDefense || 0) < 0 || ((p.pref.xRun || 0) > 0 && (p.pref.xObey || 0) <= 0))) ? 0.88 : 1.0;
      const highPressTired = (w.orders?.[s] === 'attack' && p.energy < 0.68 && ballUncovered && X > 24 && (p.back || !p.front))
        ? clamp(0.84 + (p.energy - 0.48) * 0.80, 0.84, 1.0)
        : 1.0;
      const v = ((backCatchup || midCatchup ? 8.85 : transitionSprint ? 8.65 : fwdElasticBack ? 8.35 : (outOfPosition || zoneShadowOpp) ? 7.55 * lazyRecovery : (X > 66 ? 3.55 : isOutlet ? 3.85 : 4.45)) * highPressTired) + formPace;
      if (!outOfPosition && distDest < 1.8 && r < 14) {
        p.face = bearing(b.x - p.x, b.z - p.z); p.faceUntil = w.t + 0.16;
      }
      go(p, dest, v, isOutlet ? 'outlet' : 'cover');
    }
  }

  // Open-field 3rd-man anti-swarm discipline (outside own 18m box): peel idle zonal players out, NEVER shove active man-markers off their assigned target!
  if (openMid && !gkHolding) {
    const byBall = players.slice().sort((a, c) => gap(a, b) - gap(c, b));
    for (let k = 2; k < byBall.length; k++) {
      const p = byBall[k];
      if (p.job === 'mark' || assigned.get(p)?.kind === 'mark' || trapLockMap.has(p.id)) continue;
      const curD = gap(p, b), tgtD = Math.hypot((p.tx ?? p.x) - b.x, (p.tz ?? p.z) - b.z);
      if (curD < 5.0 || tgtD < 5.8) {
        const rx = curD > 0.1 ? (p.x - b.x) : (goal.x - b.x);
        const rz = curD > 0.1 ? (p.z - b.z) : (p.lane || 1) * 4;
        const rLen = Math.max(0.1, Math.hypot(rx, rz));
        const gx = (goal.x - b.x) / Math.max(1, gap(b, goal));
        const dirX = (rx / rLen) * 0.65 + gx * 0.35, dirZ = (rz / rLen) * 0.85;
        const dLen = Math.max(0.1, Math.hypot(dirX, dirZ));
        go(p, { x: clamp(b.x + (dirX / dLen) * 6.8, 3.0, 102.0), z: clamp(b.z + (dirZ / dLen) * 6.8, 3.6, 64.4) }, Math.max(p.pace || 6.5, 7.6), 'screen');
        p.next = Math.min(p.next, w.t + 0.10);
      }
    }
  }
}
