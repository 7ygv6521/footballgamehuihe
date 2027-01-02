// V6 Team Tactical Brain: Continuous Cohesion Spectrum (0.0 -> 1.0)
// - cohesion <= 0.55 (elite = 0.0): preserves exact V5.3 Top-Flight Mid-Table baseline.
// - cohesion -> 1.0 (elite = 1.0): unlocks Peak Tactical Machine (3-2-5 five-corridor siege,
//   CIRCULATE -> BREAK tempo shift, 2-ply Up-Back-Through wall combos, 4-4-2 compact chain shift,
//   collective 3-man Pressing Trap, synchronized offside step-up & 3-pass lightning counter).
import { clamp, depth, dir, gap, pos, bearing, wrap, cosine } from './world.mjs';
import { effectiveDNA, corridorDensity, playerAttackDrive, counterOutletGuard } from './spatial.mjs';

export const PHASE_CODE = {
  NONE: 0,
  BUILD: 1,
  CIRCULATE: 2,
  BREAK: 3,
  COUNTER: 4,
  BLOCK: 5,
  TRAP: 6,
};

/**
 * External hook: reads `w.teamCohesion[s]` (0.0..1.0, default 0.55 = mid-table pro baseline).
 */
export function getCohesion(w, s) {
  const raw = w.teamCohesion?.[s] ?? w.options?.teamCohesion?.[s] ?? 0.55;
  const cohesion = clamp(raw, 0, 1);
  const elite = clamp((cohesion - 0.55) / 0.45, 0, 1);
  const rust = clamp((0.50 - cohesion) / 0.50, 0, 1);
  return { cohesion, elite, rust };
}

function lineDist(a, b, q) {
  const dx = b.x - a.x, dz = b.z - a.z;
  const t = clamp(((q.x - a.x) * dx + (q.z - a.z) * dz) / Math.max(0.01, dx * dx + dz * dz));
  return [t, Math.hypot(q.x - a.x - dx * t, q.z - a.z - dz * t)];
}

/**
 * Assign 10 outfield players into a continuous 3-2-5 positional structure:
 * - back3 (3 rest-defense anchors strictly respecting speed-aware counterOutletGuard!)
 * - piv2  (2 central recycling/progression pivots bridging rest-defense and opponent midfield)
 * - front5 (CF & Wingers pin opponent backline/width; Half-Space #8/#10 float in live inter-line pockets!)
 */
function buildGrid325(w, s, dna, ballDepth, line, oppBackX, oppMidX, maxSafeBackDepth, carrierComposure) {
  const outfield = w.teams[s].filter(p => p.i && !p.out);
  if (outfield.length < 8) return null;

  // Law 3 (Rest Defense): speed-aware goal-side cushion behind opponent's highest counter-attacking outlet!
  const rawRest = clamp(Math.min(dna.attBackCap, ballDepth * 0.54 + 10.5), 31.0, 52.0);
  const restDepth = Math.min(rawRest, maxSafeBackDepth);
  const pivDepth = clamp(restDepth * 0.42 + Math.min(ballDepth + 2.0, oppMidX) * 0.58, restDepth + 6.5, Math.min(71.5, oppBackX - 7.5));
  const interLinePocket = oppMidX * (0.58 - 0.32 * carrierComposure) + oppBackX * (0.42 + 0.32 * carrierComposure);
  const hsDepth = clamp(Math.min(line - 0.90, interLinePocket), pivDepth + 5.5, 92.0);
  const wingDepth = clamp(Math.min(line - 0.75, oppBackX - 1.8 - (1 - carrierComposure) * 3.2), Math.max(48.0, pivDepth + 5.0), 94.5);
  const cfDepth = clamp(Math.min(line - 0.48, oppBackX - 0.35), Math.max(52.0, hsDepth + 1.5), 96.5);

  const rondoPull = clamp((dna.patience - 0.55) / 0.40, 0, 1);
  const ballZ = w.ball?.z ?? 34;
  const pivPullZ = (ballZ - 34) * (0.28 * rondoPull);
  const hsLeftPull = ballZ < 34 ? (ballZ - 19.6) * (0.24 * rondoPull) : (ballZ - 34) * (0.14 * rondoPull);
  const hsRightPull = ballZ >= 34 ? (ballZ - 48.4) * (0.24 * rondoPull) : (ballZ - 34) * (0.14 * rondoPull);

  const slots = [
    // Back 3 rest-defense horseshoe
    { kind: 'back3', x: restDepth, z: 18.5, prefBack: true, prefZ: 18.5 },
    { kind: 'back3', x: restDepth - 1.5, z: 34.0, prefBack: true, prefZ: 34.0 },
    { kind: 'back3', x: restDepth, z: 49.5, prefBack: true, prefZ: 49.5 },
    // Double pivot 2 (gravitates toward ball-side Rondo for high-patience possession teams)
    { kind: 'piv2', x: pivDepth, z: clamp(25.5 + pivPullZ, 15.0, 35.0), prefMid: true, prefZ: 25.5 },
    { kind: 'piv2', x: pivDepth, z: clamp(42.5 + pivPullZ, 33.0, 53.0), prefMid: true, prefZ: 42.5 },
    // Front 5 vertical corridors (LW & RW stay wide to stretch block; LHS & RHS compress slightly toward ball-side Rondo)
    { kind: 'front5', laneIdx: 0, x: wingDepth, z: 6.2, prefFront: true, prefWide: true, prefZ: 6.2 },
    { kind: 'front5', laneIdx: 1, x: hsDepth, z: clamp(19.6 + hsLeftPull, 12.0, 29.0), prefMid: true, prefZ: 19.6 },
    { kind: 'front5', laneIdx: 2, x: cfDepth, z: 34.0, prefFront: true, prefZ: 34.0 },
    { kind: 'front5', laneIdx: 3, x: hsDepth, z: clamp(48.4 + hsRightPull, 39.0, 56.0), prefMid: true, prefZ: 48.4 },
    { kind: 'front5', laneIdx: 4, x: wingDepth, z: 61.8, prefFront: true, prefWide: true, prefZ: 61.8 },
  ];

  // Greedy role-affinity + spatial-proximity matching (prevents cross-pitch thrashing!)
  const used = new Set();
  const map = new Map();
  const order = [1, 0, 2, 7, 5, 9, 6, 8, 3, 4];
  for (const si of order) {
    const sl = slots[si];
    let bestP = null, bestCost = 1e6;
    for (const p of outfield) {
      if (used.has(p)) continue;
      const pLaneZ = 34 + (p.lane || 0) * 26;
      const drive = playerAttackDrive(p);
      let roleCost = 0;
      if (sl.kind === 'back3') {
        roleCost = p.back ? (p.wide ? 4.5 - (1 - drive) * 3.0 : -8.0) : (!p.front && p.band < 0.45 ? 3.5 : 22.0);
      } else if (sl.kind === 'piv2') {
        roleCost = (!p.back && !p.front) ? (p.band * 6.0 - 4.0) : (p.back && p.wide ? 2.5 : 16.0);
      } else if (sl.laneIdx === 2) {
        roleCost = (p.front && !p.wide) ? -12.0 : p.front ? -4.0 : 12.0 - drive * 4.0;
      } else if (sl.laneIdx === 0 || sl.laneIdx === 4) {
        roleCost = (p.front && p.wide) ? -9.5 : (!p.back && p.wide) ? -6.5 : (p.back && p.wide) ? (1.0 - drive * 4.5) : 9.0;
      } else {
        // Half-space #8 / #10 pockets
        roleCost = (!p.back && !p.front) ? (-7.5 - drive * 5.0 - p.band * 4.0) : p.front ? -4.0 : (p.back && p.wide ? 5.0 - drive * 3.0 : 18.0);
      }
      const zCost = Math.abs(pLaneZ - sl.prefZ) * 0.24 + Math.abs(p.z - sl.prefZ) * 0.14;
      const c = roleCost + zCost;
      if (c < bestCost) { bestCost = c; bestP = p; }
    }
    if (bestP) {
      used.add(bestP);
      map.set(bestP.id, sl);
    }
  }
  return map;
}

/**
 * Compute or return cached Team Tactical Brain for team `s` at current tick `w.n`.
 */
export function getTeamBrain(w, s) {
  w.teamBrains ||= [null, null];
  const cached = w.teamBrains[s];
  if (cached && cached.n === w.n) return cached;

  const { cohesion, elite, rust } = getCohesion(w, s);
  const dna = effectiveDNA(w, s);
  const b = w.ball;
  const attSide = w.own?.s ?? w.flight?.s ?? w.last?.s ?? 0;
  const hasBall = attSide === s;
  const attDepth = depth(w, s, b.x); // from team s's attacking perspective (0 own goal -> 105 opp goal)

  // Opponent real defensive block geometry (pure geometry — NO oppOrder reading!)
  const oppPlayers = w.teams[1 - s].filter(q => q.i && !q.out);
  const oppBacks = oppPlayers.filter(q => q.back);
  const oppMids = oppPlayers.filter(q => !q.back && !q.front);
  const oppBackX = oppBacks.length
    ? oppBacks.reduce((acc, q) => acc + depth(w, s, q.x), 0) / oppBacks.length
    : 75;
  const oppMidX = oppMids.length
    ? oppMids.reduce((acc, q) => acc + depth(w, s, q.x), 0) / oppMids.length
    : Math.max(24, oppBackX - 11.5);
  const oppGoalSideCount = oppPlayers.filter(q => depth(w, s, q.x) >= attDepth - 2.0).length;

  let phase = 'NONE';
  let phaseCode = PHASE_CODE.NONE;
  let grid325 = null;
  let gridBlend = 0;
  let trapActive = false;
  let trapOutlets = [];
  let chainShiftZ = 0;
  let pivotShadows = [];
  let offsideStepUp = false;
  let gapSide = 0; // -1 left gap, +1 right gap

  if (hasBall) {
    const inCounterWindow = (w.counterWindowUntil?.[s] || 0) > w.t;
    const oppHighOrOpen = oppGoalSideCount <= 5 || (oppBackX < 74 && attDepth >= 24 && attDepth <= 74);
    const isCounter = elite > 0.12 && (
      (dna.inCounter && oppGoalSideCount <= 7)
      || (inCounterWindow && oppHighOrOpen && (dna.directness >= 0.45 || oppGoalSideCount <= 4))
    );

    const corr = corridorDensity(w, s);
    const leftDef = corr.def[0], rightDef = corr.def[2];
    const ballBin = corr.bin(b.z);
    const weakDef = ballBin === 0 ? rightDef : ballBin === 2 ? leftDef : Math.min(leftDef, rightDef);
    const strongDef = corr.def[ballBin];
    if (leftDef + 2 <= rightDef) gapSide = -1;
    else if (rightDef + 2 <= leftDef) gapSide = 1;

    // Detect if defensive block has genuinely been pulled off-balance or a clean central inter-line pocket has opened
    const patDiscipline = Math.max(0, dna.patience - 0.55);
    const blockPulled = (strongDef - weakDef >= 2) || (attDepth >= 80) || (oppGoalSideCount <= 5);
    const reqPocketSpace = 4.2 + patDiscipline * 3.2;
    const hasOpenPocket = attDepth >= 56 && w.teams[s].some(m => {
      if (!m.i || m.out || m === w.own) return false;
      const mD = depth(w, s, m.x);
      if (mD < attDepth + 6.0 || mD > oppBackX + 1.5 || Math.abs(m.z - 34) > 17.5 || gap(b, m) > 24.0) return false;
      let minO = 99;
      for (const o of oppPlayers) minO = Math.min(minO, gap(o, m));
      return minO >= reqPocketSpace;
    });

    if (isCounter) {
      phase = 'COUNTER';
      phaseCode = PHASE_CODE.COUNTER;
    } else if (elite > 0.12 && attDepth >= 54 && (blockPulled || hasOpenPocket || dna.directness >= 0.72)) {
      phase = 'BREAK';
      phaseCode = PHASE_CODE.BREAK;
    } else if (elite > 0.12 && attDepth >= 38 && attDepth < 84 && dna.patience >= 0.42) {
      phase = 'CIRCULATE';
      phaseCode = PHASE_CODE.CIRCULATE;
    } else {
      phase = 'BUILD';
      phaseCode = PHASE_CODE.BUILD;
    }

    // Smooth territorial settlement blend (0..1) instead of a rigid 92% override at 42m!
    gridBlend = elite > 0.15 && (phase === 'CIRCULATE' || phase === 'BREAK')
      ? clamp((attDepth - 45.0) / 18.0, 0, 1) * clamp((oppBackX - 58.0) / 16.0, 0.25, 1.0)
      : 0;
    if (gridBlend > 0.05) {
      let first = 0, second = 0;
      for (const q of w.teams[1 - s]) if (!q.out) {
        const dq = depth(w, s, q.x);
        if (dq > first) { second = first; first = dq; } else if (dq > second) second = dq;
      }
      const line = Math.max(52.5, second, attDepth);
      const d = dir(w, s);
      const carrier = w.own?.s === s ? w.own : null;
      let pressD = 99;
      const refPt = carrier || b;
      for (const o of oppPlayers) pressD = Math.min(pressD, gap(o, refPt));
      const facingFwd = carrier ? clamp((Math.sin(carrier.yaw) * d + 0.45) / 1.25, 0, 1) : 0.72;
      const carrierComposure = clamp((pressD - 1.6) / 3.4, 0, 1) * (0.42 + 0.58 * facingFwd);
      const guard = counterOutletGuard(w, s, dna.urgency);
      grid325 = buildGrid325(w, s, dna, attDepth, line, oppBackX, oppMidX, guard.maxSafeBackDepth, carrierComposure);
    }
  } else {
    // Defending team brain: BLOCK (4-4-2 compact horizontal chain) vs TRAP (collective 3-man pressing cage)
    const defX = depth(w, s, b.x); // 0 = own goal, 105 = opp goal
    const d = dir(w, s);
    const goal = pos(w, s, 0, 34);
    const carrier = w.own && w.own.s !== s ? w.own : null;
    const carrierFacingGoal = carrier
      ? cosine(wrap(bearing(goal.x - carrier.x, 34 - carrier.z) - carrier.yaw)) > 0.18
      : true;
    const sidelineTrap = Math.abs(b.z - 34) > 21.5 && defX >= 36 && defX < dna.pressTrigger + 8;
    const backToGoalTrap = Boolean(carrier && !carrierFacingGoal && defX >= 36 && defX < dna.pressTrigger + 6);
    const heavyTouchTrap = Boolean(carrier?.lastTrapHeavy && (w.t - (carrier.lastTrapAt ?? -99)) < 1.0 && defX >= 34);
    const gegenpressTrap = w.lastTurnoverSide === s && (w.t - (w.lastTurnoverAt ?? -99)) <= 3.5 && defX > 44 && dna.pressAppetite >= 0.85;
    const passInAirTrap = Boolean(!w.own && w.flight?.type === 'pass' && w.flight.s !== s && defX >= 38 && defX < dna.pressTrigger + 5 && Math.abs(b.z - 34) > 16);

    // Law 2: Collective 3-man TRAP respects tactical pressTrigger — mid/low-block counter teams hold compact BLOCK in opponent half!
    trapActive = elite > 0.15 && defX >= 34 && defX <= dna.pressTrigger + 4
      && (sidelineTrap || backToGoalTrap || heavyTouchTrap || gegenpressTrap || passInAirTrap)
      && (dna.pressAppetite >= 0.88 || (defX <= 48 && dna.pressAppetite >= 0.74));

    if (trapActive) {
      phase = 'TRAP';
      phaseCode = PHASE_CODE.TRAP;
      // Identify the 2-3 nearest short passing outlets of the carrier/ball so nearby teammates lock the cage!
      const refPt = carrier || b;
      const outlets = [];
      for (const opp of oppPlayers) {
        if (opp === carrier) continue;
        const gd = gap(opp, refPt);
        if (gd < 4.5 || gd > 22.0) continue;
        const oDefD = depth(w, s, opp.x);
        // Prioritize central pivots and backward/sideways escape valves!
        const centralBonus = Math.max(0, 18 - Math.abs(opp.z - 34)) * 0.45;
        const insideBonus = Math.abs(opp.z - 34) < Math.abs(refPt.z - 34) ? 4.5 : 0;
        const sc = 24 - gd + centralBonus + insideBonus + (oDefD < defX + 6 ? 2.5 : 0);
        outlets.push({ opp, sc, gd });
      }
      outlets.sort((a, b) => b.sc - a.sc);
      trapOutlets = outlets.slice(0, 3).map(o => o.opp);
    } else {
      phase = 'BLOCK';
      phaseCode = PHASE_CODE.BLOCK;
    }

    // Compact horizontal chain shift (4-4-2 ball-oriented accordion)
    chainShiftZ = clamp((b.z - 34) * (0.28 + 0.16 * elite), -12.5, 12.5);

    // Front-2 Cover-Shadow Pivot Targets: locate the 1-2 opponent central midfielders behind the ball so our front 2 seal them!
    if (elite > 0.15 && defX >= 28 && defX <= 84) {
      const oppPivots = oppPlayers
        .filter(q => q !== carrier && !q.front && Math.abs(q.z - 34) < 18 && depth(w, s, q.x) < defX - 2.0 && depth(w, s, q.x) > defX - 26.0)
        .sort((a, b) => Math.abs(a.z - 34) - Math.abs(b.z - 34))
        .slice(0, 2);
      const refPt = carrier || b;
      for (const piv of oppPivots) {
        // Stand 38% of the way from pivot toward ball (blocking the direct passing lane cleanly!)
        pivotShadows.push({
          x: clamp(piv.x * 0.62 + refPt.x * 0.38, 8.0, 97.0),
          z: clamp(piv.z * 0.62 + refPt.z * 0.38, 10.0, 58.0),
          pivId: piv.id,
        });
      }
    }

    // Synchronized offside step-up trigger: ONLY in midfield (defX >= 40m) when ball played backward away from our goal!
    const ballMovingAway = b.vx * d > 2.2;
    offsideStepUp = elite > 0.25 && ballMovingAway && defX >= 40 && defX <= 68 && (!w.own || !carrierFacingGoal);
  }

  const res = {
    n: w.n, s, cohesion, elite, rust, hasBall, phase, phaseCode,
    grid325, gridBlend, trapActive, trapOutlets, chainShiftZ, pivotShadows, offsideStepUp, gapSide,
    oppBackX, oppMidX, oppGoalSideCount,
  };
  w.teamBrains[s] = res;
  return res;
}

/**
 * 2-Ply Forward-Looking Combination Evaluator ("Up-Back-Through" / Third-Man Bounce).
 * Evaluates whether passing to `q` (at `qPos`) unlocks an immediate crisp 1-touch layoff or
 * penetrating vertical pass to a 3rd teammate `r`!
 */
export function evaluateTwoPly(w, p, q, qPos, line, d, elite) {
  if (elite <= 0.12 || !p.i || !q.i) return { bonus: 0, nextId: 0 };
  const pDepth = depth(w, p.s, p.x);
  const qDepth = depth(w, p.s, qPos.x);
  if (pDepth < 26 || pDepth > 88) return { bonus: 0, nextId: 0 };

  const opposing = w.teams[1 - p.s];
  let bestBonus = 0, bestNextId = 0;

  for (const r of w.teams[p.s]) {
    if (!r.i || r.out || r === p || r === q) continue;
    const distQR = gap(qPos, r);
    if (distQR < 5.5 || distQR > 26.0) continue;
    const rDepth = depth(w, p.s, r.x);
    if (rDepth > line + 0.9) continue;

    // Must advance meaningfully beyond the ORIGINAL carrier `p` (either up-back-through or box entry!)
    const netProg = rDepth - pDepth;
    const rInBox = rDepth > 85.0 && Math.abs(r.z - 34) < 18.0;
    const isWallBounce = qDepth > pDepth + 5.0 && rDepth < qDepth + 3.0 && rDepth > pDepth + 2.0 && r.vx * d > 1.2;
    const isThirdThrough = netProg >= 9.5 || (rInBox && netProg >= 4.0);
    if (!isThirdThrough && !isWallBounce) continue;

    // Check lane clarity from qPos -> r and receiver space around r
    let blk = false, minSp = 99;
    for (const o of opposing) {
      if (o.out) continue;
      const gd = gap(o, r);
      if (gd < minSp) minSp = gd;
      const [u, h] = lineDist(qPos, r, o);
      if (u > 0.08 && u < 0.94 && h < 1.65) { blk = true; break; }
    }
    if (blk || minSp < 2.2) continue;

    const runBonus = (r.job === 'third-man' || r.job === 'break' || r.job === 'channel-run' || r.job === 'overlap' || r.job === 'late-run' || r.job === 'cutback') ? 2.4 : 0;
    const raw = (rInBox ? 5.2 : clamp(netProg * 0.28, 1.5, 4.4))
      + clamp((minSp - 2.0) * 0.45, 0, 1.8)
      + runBonus
      + (isWallBounce ? 1.8 : 0);
    const sc = clamp(raw, 0, 8.2) * elite;
    if (sc > bestBonus) { bestBonus = sc; bestNextId = r.id; }
  }
  return { bonus: bestBonus, nextId: bestNextId };
}
