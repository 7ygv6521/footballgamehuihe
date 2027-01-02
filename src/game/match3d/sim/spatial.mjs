// Unified Football Ecosystem Brain: TACTIC_DNA, Match-State Urgency Hook, Spatial Fields & Emergent Defense Allocator
// Single source of truth shared by onball.mjs, support.mjs, and defense.mjs.
// Eliminates scattered tactical if/else patch piles and zero-cheating (NEVER reads opponent's secret tactic label!).
import { dir, depth, gap, clamp, obeyFactor, playerStarThreat } from './world.mjs';

/**
 * Unified 6-Tactic Continuous Ecosystem DNA Table.
 * Every tactical style expresses itself through continuous physical/spatial tendencies:
 *  - lineBias / lineMin / lineMax: defensive back-line baseline & range
 *  - pressTrigger / pressAppetite: where & how aggressively pressing emerges
 *  - attBackCap / attDepthBias: attacking rest-defense & forward support height
 *  - bankSep: natural longitudinal elastic spacing between Back-Mid-Fwd lines (m)
 *  - width: horizontal pitch expansion (0.86..1.08)
 *  - directness: vertical through-ball / long-pass appetite (0..1)
 *  - crossBias: wide crossing appetite (0..1)
 *  - patience: short-pass retention & build-up composure (0..1)
 */
export const TACTIC_DNA = {
  attack: {
    lineBias: 4.8, lineMin: 16.0, lineMax: 49.5,
    pressTrigger: 88, pressAppetite: 1.13,
    attBackCap: 50.5, attDepthBias: 3.6, attPaceBoost: 0.12,
    bankSep: 10.0, maxBlockLen: 30.0, width: 1.00,
    directness: 0.66, crossBias: 0.55, patience: 0.46,
    overlapX: 50, overlapNeed: 0.42, midSurge: 0.86, lowDefClear: false,
  },
  possession: {
    lineBias: 3.2, lineMin: 12.5, lineMax: 47.0,
    pressTrigger: 90, pressAppetite: 1.14,
    attBackCap: 49.5, attDepthBias: 3.4, attPaceBoost: -0.06,
    bankSep: 9.2, maxBlockLen: 27.0, width: 1.00,
    directness: 0.28, crossBias: 0.16, patience: 0.95,
    overlapX: 52, overlapNeed: 0.46, midSurge: 0.84, lowDefClear: false,
  },
  wing: {
    lineBias: 1.4, lineMin: 11.0, lineMax: 44.0,
    pressTrigger: 70, pressAppetite: 1.00,
    attBackCap: 48.5, attDepthBias: 4.2, attPaceBoost: 0.14,
    bankSep: 9.5, maxBlockLen: 28.5, width: 1.08,
    directness: 0.56, crossBias: 0.78, patience: 0.58,
    overlapX: 44, overlapNeed: 0.34, midSurge: 0.84, lowDefClear: false,
  },
  balanced: {
    lineBias: 0.0, lineMin: 10.0, lineMax: 42.0,
    pressTrigger: 66, pressAppetite: 0.94,
    attBackCap: 47.0, attDepthBias: 0.0, attPaceBoost: 0.0,
    bankSep: 9.3, maxBlockLen: 28.5, width: 0.97,
    directness: 0.52, crossBias: 0.50, patience: 0.62,
    overlapX: 52, overlapNeed: 0.50, midSurge: 0.76, lowDefClear: false,
  },
  counter: {
    lineBias: -3.2, lineMin: 9.5, lineMax: 38.0,
    pressTrigger: 50, pressAppetite: 0.76,
    attBackCap: 43.5, attDepthBias: -1.5, attPaceBoost: 0.14,
    bankSep: 8.6, maxBlockLen: 25.5, width: 0.91,
    directness: 0.90, crossBias: 0.48, patience: 0.32,
    overlapX: 54, overlapNeed: 0.54, midSurge: 0.82, lowDefClear: false,
  },
  defend: {
    lineBias: -5.8, lineMin: 8.5, lineMax: 34.0,
    pressTrigger: 42, pressAppetite: 0.66,
    attBackCap: 39.5, attDepthBias: -5.5, attPaceBoost: -0.10,
    bankSep: 8.0, maxBlockLen: 23.0, width: 0.83,
    directness: 0.78, crossBias: 0.42, patience: 0.38,
    overlapX: 58, overlapNeed: 0.78, midSurge: 0.42, lowDefClear: true,
  },
};

/**
 * Individual player's natural attacking forward-surge drive (0..1) from personality, role band, attributes & stamina.
 * Allows aggressive B2B midfielders, attacking wing-backs, and ball-playing CBs to stand out organically!
 */
export function playerAttackDrive(p) {
  if (!p || !p.i) return 0;
  const xRun = p.pref?.xRun || 0;
  const xDef = p.pref?.xDefense || 0;
  const xCarry = p.pref?.xBall || 0;
  const band = p.band ?? 0.45;
  const paceNorm = clamp(((p.run || 5.5) - 4.0) / 5.0, 0, 1);
  const shootNorm = clamp(((p.shoot || 5.0) - 4.0) / 5.0, 0, 1);
  const fatigueMult = clamp(0.45 + (p.energy ?? 1) * 0.65, 0.45, 1.05);
  const raw = 0.28 + band * 0.24 + xRun * 0.20 - xDef * 0.14 + xCarry * 0.08 + paceNorm * 0.14 + shootNorm * 0.10;
  return clamp(raw * fatigueMult, 0.08, 1.0);
}

/**
 * Compute live speed-aware rest-defense ceiling behind the opponent's highest counter-attacking outlet.
 * Fast opposing strikers (e.g. Mbappé/Haaland/Saka) force a larger goal-side head-start cushion;
 * genuine late-deficit urgency shrinks the cushion organically when chasing a game.
 */
export function counterOutletGuard(w, s, urgencyVal = 0) {
  let oppOutletDepth = 95;
  let oppOutletRun = 6.0;
  for (const o of w.teams[1 - s]) {
    if (!o.i || o.out) continue;
    const od = depth(w, s, o.x);
    if (od < oppOutletDepth) {
      oppOutletDepth = od;
      oppOutletRun = o.run || 6.0;
    } else if (od < oppOutletDepth + 3.2 && (o.run || 6.0) > oppOutletRun) {
      oppOutletRun = o.run || 6.0;
    }
  }
  let cbRunSum = 0, cbCnt = 0;
  for (const m of w.teams[s]) {
    if (!m.i || m.out || !m.back || m.wide) continue;
    cbRunSum += (m.run || 6.0);
    cbCnt++;
  }
  const avgCbRun = cbCnt ? cbRunSum / cbCnt : 6.8;
  const paceGapM = Math.max(0, (oppOutletRun - avgCbRun) * 1.05);
  const cushion = clamp(4.4 + paceGapM - Math.max(0, urgencyVal) * 2.2 + Math.max(0, -urgencyVal) * 1.4, 1.8, 7.6);
  const maxSafeBackDepth = clamp(oppOutletDepth - cushion, 22.0, 56.0);
  return { oppOutletDepth, oppOutletRun, cushion, maxSafeBackDepth };
}

/**
 * Count how many outfield rest-defense teammates (backs + deep mids) remain genuinely goal-side
 * of BOTH the ball (`refDepth - 3.0`) AND the opponent's highest counter outlet!
 */
export function restDefenseCount(w, s, refDepth, excludePlayer = null) {
  const { urgency } = matchUrgency(w, s);
  const { maxSafeBackDepth } = counterOutletGuard(w, s, urgency);
  const coverLimit = Math.min(refDepth + 1.5, maxSafeBackDepth + 2.2);
  let cnt = 0;
  for (const m of w.teams[s]) {
    if (!m.i || m.out || m === excludePlayer) continue;
    const md = depth(w, s, m.x);
    if (md <= coverLimit && (m.back || (!m.front && (m.band ?? 0.5) < 0.50))) cnt++;
  }
  return cnt;
}

/**
 * External Match-Context & Ecological Psychological Urgency Model.
 * Reads optional `w.matchContext[s] = { targetDiff, stakes }` (defaults `{ targetDiff: 0, stakes: 0.5 }`),
 * coach profile (`riskAppetite`, `philosophy`), and live team energy.
 * NEVER uses a fake "minute 85 forced siege" switch:
 *  - Reachable deficit (1 goal behind, or 2 goals behind with enough time left) smoothly raises risk appetite;
 *  - Unreachable blowouts (>=3 behind late) cool into damage-control / energy conservation instead of suicidal rushing;
 *  - Acceptable draws in standard-stakes matches stay calm and composed;
 *  - Aggressive coaches push earlier (~65-72'), conservative coaches stay measured, tired teams press less wildly.
 */
export function matchUrgency(w, s) {
  const ctx = w.matchContext?.[s] || {};
  const targetDiff = Number.isFinite(Number(ctx.targetDiff)) ? Number(ctx.targetDiff) : 0;
  const stakes = clamp(Number(ctx.stakes ?? 0.5), 0, 1);
  const coach = w.aiCoachProfiles?.[s] || {};
  const coachRisk = clamp(Number(coach.riskAppetite ?? 0.55), 0.15, 0.95);
  const fullSecs = Math.max(60, (w.halfSecs || 120) * 2);
  const progress = clamp((w.t || 0) / fullSecs, 0, 1);
  const remFrac = 1 - progress;

  // Coach risk appetite shifts WHEN and HOW steeply the team begins trading safety for reward
  const rampStart = clamp(0.56 - (coachRisk - 0.52) * 0.18 - Math.max(0, stakes - 0.65) * 0.10, 0.44, 0.64);
  const midPt = Math.min(0.84, rampStart + 0.20);
  const timeWeight = progress < rampStart
    ? 0
    : progress < midPt
      ? ((progress - rampStart) / Math.max(0.08, midPt - rampStart)) * 0.40
      : 0.40 + ((progress - midPt) / Math.max(0.08, 1 - midPt)) * 0.60;

  // Average live outfield energy: exhausted legs naturally damp reckless late-game pressing
  let eSum = 0, eCnt = 0;
  const squad = w.teams?.[s] || [];
  for (let i = 0; i < squad.length; i++) {
    const q = squad[i];
    if (q && q.i && !q.out) { eSum += (q.energy ?? 1); eCnt++; }
  }
  const avgEnergy = eCnt ? eSum / eCnt : 0.85;
  const fatigueScale = clamp(0.70 + avgEnergy * 0.42, 0.72, 1.04);

  const curDiff = (w.score?.[s] || 0) - (w.score?.[1 - s] || 0);
  const relDiff = curDiff - targetDiff;
  let rawSignal = 0;
  let isGarbageTime = false;

  if (relDiff < 0) {
    const deficit = -relDiff;
    const riskMult = clamp(0.78 + coachRisk * 0.44, 0.82, 1.20);
    if (deficit === 1) {
      // 1-goal deficit is always reachable right up to the final whistle
      rawSignal = (0.62 + 0.38 * stakes) * riskMult * fatigueScale;
    } else if (deficit === 2) {
      // 2-goal deficit peaks with enough time left, then cools in the dying minutes when comeback is fading
      const reach2 = clamp(remFrac / 0.18, 0.22, 1.0);
      rawSignal = (0.58 + 0.36 * stakes) * reach2 * riskMult * fatigueScale;
    } else {
      // >=3-goal deficit late: real teams enter damage-control / leg-saving rather than throwing everyone forward!
      if (progress > 0.62) {
        isGarbageTime = true;
        rawSignal = -0.22 * clamp((progress - 0.62) / 0.22, 0, 1);
      } else {
        rawSignal = 0.28 * (0.55 + 0.45 * stakes) * riskMult;
      }
    }
  } else if (relDiff === 0) {
    // Acceptable draw: calm/slightly cautious in normal league games; gentle winner push only if high stakes + bold coach
    if (stakes > 0.70 && coachRisk > 0.56) {
      rawSignal = (stakes - 0.70) * (coachRisk - 0.45) * 1.45 * fatigueScale;
    } else if (stakes <= 0.58 && coachRisk < 0.48) {
      rawSignal = -0.16 * (0.55 - coachRisk);
    } else {
      rawSignal = 0;
    }
  } else if (relDiff === 1) {
    // Narrow 1-goal lead: protect value scales with stakes & coach caution
    const cautionMult = clamp(1.16 - coachRisk * 0.34, 0.84, 1.12);
    rawSignal = -(0.48 + 0.40 * stakes) * cautionMult;
  } else {
    // Comfortable >=2-goal lead: conserve energy & manage game calmly
    isGarbageTime = relDiff >= 3 && progress > 0.62;
    rawSignal = -(0.58 + 0.22 * stakes);
  }

  const urgency = clamp(rawSignal * timeWeight, -1, 1);
  return { urgency, timeWeight, relDiff, curDiff, targetDiff, stakes, coachRisk, avgEnergy, isGarbageTime };
}

/**
 * Compute Effective Continuous DNA for team `s` (optionally modulated by player `p`'s obedience & composure).
 * Bounds urgency shift so the manager's chosen tactic ALWAYS remains the primary chassis (no double-overshoot!).
 */
export function effectiveDNA(w, s, p = null) {
  const order = w.orders?.[s] || 'balanced';
  const base = TACTIC_DNA[order] || TACTIC_DNA.balanced;
  const remCounter = Math.max(0, (w.counterWindowUntil?.[s] || 0) - w.t);
  const inCounter = order === 'counter' && remCounter > 0;
  // V6.2.2: IQ/Cohesion-gated transition pulse (zero free buff for weak/low-IQ teams, moderated counter buff so counter never dominates!)
  const cohVal = clamp(Number(w.teamCohesion?.[s] ?? 0.55), 0, 1);
  const cohElite = clamp((cohVal - 0.65) / 0.35, 0, 1);
  const playerIQ = p ? clamp(((p.mental || 5.5) - 5.8) / 2.8, 0, 1) : cohElite;
  const skillGate = clamp(cohElite * 0.60 + playerIQ * 0.40, 0, 1);
  const nonCounterCap = order === 'attack' ? 0.48 : order === 'wing' ? 0.44 : order === 'balanced' ? 0.38 : order === 'possession' ? 0.32 : 0.22;
  const counterPulse = remCounter > 1.2 ? 0.76 : 0.76 * (remCounter / 1.2);
  const transPulse = inCounter ? counterPulse : (remCounter > 3.0 && skillGate > 0.15 ? skillGate * nonCounterCap : 0);
  const { urgency, relDiff, stakes, coachRisk, isGarbageTime } = matchUrgency(w, s);

  const obey = p ? obeyFactor(w, p) : 0.85;
  const mental = p ? (p.mental || 5.5) : 5.5;
  const anxietyMult = p ? clamp(1.15 - (mental - 5.5) * 0.08 + (1 - obey) * 0.35, 0.72, 1.42) : 1.0;
  const effU = clamp(urgency * anxietyMult, -1, 1);

  // Live territorial momentum for this side (+ when sustaining pressure on a compressed opponent block, - when pinned back)
  const rawMom = w.drama?.momentum || 0;
  const sideMomentum = s === 0 ? rawMom : -rawMom;
  // Emergent siege drive: boosts combination tempo & second-ball presence, while defensive backline risk responds strictly to genuine urgency!
  const siegeDrive = isGarbageTime ? 0 : clamp(Math.max(0, sideMomentum) * 0.52 + Math.max(0, effU) * 0.60, 0, 1.0);

  const lineShift = effU * 2.5;
  const pressShift = effU * 8.5 + Math.max(0, sideMomentum) * 1.4;
  const backCapShift = effU * 2.8 + Math.max(0, sideMomentum) * 0.6;

  return {
    order,
    inCounter,
    transPulse,
    urgency: effU,
    rawUrgency: urgency,
    relDiff,
    stakes,
    coachRisk,
    isGarbageTime,
    sideMomentum,
    siegeDrive,
    lineBias: clamp(base.lineBias + lineShift, -9.8, 6.2),
    lineMin: base.lineMin,
    lineMax: clamp(base.lineMax + lineShift * 0.65, 27.0, 50.0),
    pressTrigger: clamp(base.pressTrigger + pressShift, 44, 99),
    pressAppetite: clamp(base.pressAppetite + effU * 0.15 + Math.max(0, sideMomentum) * 0.03, 0.58, 1.30),
    attBackCap: clamp(base.attBackCap + backCapShift + 2.0 * transPulse, 37.5, 54.5),
    attDepthBias: base.attDepthBias + effU * 3.8 + siegeDrive * 1.6 + 8.5 * transPulse,
    attPaceBoost: base.attPaceBoost + Math.max(0, effU) * 0.16 + 0.52 * transPulse,
    bankSep: clamp(base.bankSep + effU * 0.35, 8.6, 10.4),
    maxBlockLen: clamp(base.maxBlockLen + effU * 1.2, 25.5, 31.5),
    width: clamp(base.width + (effU > 0.3 ? 0.03 : effU < -0.3 ? -0.03 : 0), 0.86, 1.10),
    directness: clamp(base.directness + effU * 0.24 + 0.22 * transPulse, 0.22, 0.96),
    crossBias: clamp(base.crossBias + Math.max(0, effU) * 0.24 + siegeDrive * 0.08, 0.14, 0.98),
    patience: clamp(base.patience - effU * 0.24 - 0.22 * transPulse, 0.18, 0.95),
    overlapX: clamp(base.overlapX - Math.max(0, effU) * 5.5 - siegeDrive * 2.0, 38, 62),
    overlapNeed: clamp(base.overlapNeed - effU * 0.16 - siegeDrive * 0.06 - 0.08 * transPulse, 0.24, 0.88),
    midSurge: clamp(base.midSurge + effU * 0.18 + siegeDrive * 0.10 + 0.16 * transPulse, 0.32, 1.16),
    lowDefClear: base.lowDefClear || (effU < -0.52 && base.patience < 0.52),
  };
}

/**
 * Evaluate local crowd density and numerical balance in the forward cone/corridor
 * from carrier `p` toward `(aimX, aimZ)`.
 */
export function crowdAhead(w, p, aimX, aimZ, coneLen = 11.5, coneHalfW = 6.2) {
  const dx0 = aimX - p.x, dz0 = aimZ - p.z;
  const dist0 = Math.max(0.01, Math.hypot(dx0, dz0));
  const ux = dx0 / dist0, uz = dz0 / dist0;
  let oppCnt = 0, mateCnt = 0, nearestOpp = 99;
  for (const o of w.teams[1 - p.s]) {
    if (!o.i || o.out) continue;
    const rx = o.x - p.x, rz = o.z - p.z;
    const fwd = rx * ux + rz * uz;
    const lat = Math.abs(rx * uz - rz * ux);
    if (fwd > -0.8 && fwd < coneLen && lat < coneHalfW) {
      oppCnt++;
      const d = Math.hypot(rx, rz);
      if (d < nearestOpp) nearestOpp = d;
    }
  }
  for (const m of w.teams[p.s]) {
    if (m === p || !m.i || m.out) continue;
    const rx = m.x - p.x, rz = m.z - p.z;
    const fwd = rx * ux + rz * uz;
    const lat = Math.abs(rx * uz - rz * ux);
    if (fwd > -0.8 && fwd < coneLen && lat < coneHalfW + 1.0) mateCnt++;
  }
  const netCrowd = oppCnt - mateCnt;
  const trapped = (oppCnt >= 3 && oppCnt > mateCnt + 1) || (oppCnt >= 2 && nearestOpp < 3.5 && mateCnt === 0);
  return { oppCnt, mateCnt, netCrowd, nearestOpp, trapped };
}

/**
 * Left / Center / Right corridor defensive density for weak-side switch detection.
 */
export function corridorDensity(w, attSide) {
  const def = [0, 0, 0];
  const att = [0, 0, 0];
  const bin = z => (z < 22.5 ? 0 : z > 45.5 ? 2 : 1);
  for (const o of w.teams[1 - attSide]) if (o.i && !o.out) def[bin(o.z)]++;
  for (const m of w.teams[attSide]) if (m.i && !m.out) att[bin(m.z)]++;
  return { def, att, bin };
}

/**
 * Universal Expected-Threat (xT) Pitch Value Surface (0..36).
 */
export function pitchXT(d, absZ) {
  const dn = clamp(d / 105, 0, 1);
  const baseDepth = 3.2 * dn + 11.5 * dn * dn + 18.0 * dn * dn * dn;
  const centerWeight = d > 68 ? clamp((18 - absZ) * 0.22, -1.6, 3.8)
    : d > 42 ? clamp((16 - absZ) * 0.05, -0.5, 0.8)
    : 0;
  return baseDepth + centerWeight;
}

/**
 * Unified Pure-Geometry Goal-Corridor Access Evaluator (`0..1`).
 * Measures how unobstructed a position/player `pt` is along its live corridor to the opponent goal:
 *  - `access` (0..1): ramps smoothly from 0 (packed wall / own half) -> 0.45 (open counter runway) -> 0.90+ (clean 1v1 on goal)
 *  - `clearRunM`: unobstructed forward runway (m) before the nearest goal-side blocker or penalty spot
 *  - `nearOpp`: distance (m) to nearest outfield defender
 *  - `blockers`: continuous threat sum of outfield defenders inside the goalward recovery cone
 * Shared by carry, pass, shot, and one-touch so ALL attacking actions compete on Net Marginal EV (ΔEV)!
 */
export function goalAccess(w, s, pt) {
  const D = depth(w, s, pt.x);
  const u = Math.abs(pt.z - 34);
  if (D < 44) return { access: 0, clearRunM: 0, nearOpp: 99, blockers: 9, gkCommitted: 0 };
  const g = Math.max(1, 105 - D);
  const gx = dir(w, s) > 0 ? 105 : 0;
  const gdx = gx - pt.x, gdz = 34 - pt.z;
  const gLen2 = Math.max(1, gdx * gdx + gdz * gdz);
  const gLen = Math.sqrt(gLen2);

  let blockers = 0;
  let nearOpp = 99;
  let frontNearOpp = 99;
  let rearNearOpp = 99;
  let clearRunM = Math.min(g, 24);
  const opp = w.teams[1 - s];
  for (const o of opp) {
    if (!o.i || o.out) continue;
    const od = gap(pt, o);
    if (od < nearOpp) nearOpp = od;
    const rx = o.x - pt.x, rz = o.z - pt.z;
    const t = (rx * gdx + rz * gdz) / gLen2;
    if (t >= -0.04) {
      if (od < frontNearOpp) frontNearOpp = od;
    } else {
      if (od < rearNearOpp) rearNearOpp = od;
    }
    if (t <= -0.04 || t >= 0.98) continue;
    const tc = clamp(t, 0, 1);
    const h = Math.hypot(rx - gdx * tc, rz - gdz * tc);
    const fwdDist = tc * gLen;
    // Narrowing/widening recovery cone: defenders further ahead have more time to step across, touchline defenders do not block central breakaways
    const maxReach = 2.25 + Math.min(fwdDist, 26) * 0.21;
    if (h < maxReach) {
      const wBlk = clamp(1 - h / maxReach, 0, 1) * (t < 0.04 ? 0.55 : 1.0);
      blockers += wBlk;
    }
    if (h < 3.4 && fwdDist > 0.2 && fwdDist < clearRunM) clearRunM = fwdDist;
  }

  // Detect rushing goalkeeper committing directly onto wide/acute carrier's line (preserves selfless 2v1 open-net squares!)
  let gkCommitted = 0;
  const gk = opp[0];
  if (gk && !gk.out && D >= 78) {
    const gkD = gap(pt, gk);
    if (gkD < 9.5) {
      const rx = gk.x - pt.x, rz = gk.z - pt.z;
      const t = clamp((rx * gdx + rz * gdz) / gLen2, 0, 1);
      const h = Math.hypot(rx - gdx * t, rz - gdz * t);
      if (t > 0.02 && h < 2.6) {
        gkCommitted = clamp((9.5 - gkD) / 6.0, 0, 1) * clamp(1 - h / 2.6, 0, 1);
      }
    }
  }

  const dFactor = clamp((D - 44) / 45, 0, 1);
  const angFactor = clamp(1 - Math.max(0, u - 5.5) / 17.5, 0.14, 1.0);
  const corridorClear = clamp(1 - blockers * 0.72, 0, 1);
  // Directional pressure physics: beaten chasers strictly behind the carrier only threaten inside tackling reach (<1.9m)!
  const frontClear = clamp((frontNearOpp - 1.40) / 2.65, 0.16, 1.0);
  const rearClear = clamp((rearNearOpp - 1.10) / 0.85, 0.42, 1.0);
  const pressClear = Math.min(frontClear, rearClear);
  const gkAngleShrink = 1 - 0.34 * gkCommitted * clamp((u - 4.2) / 9.5, 0, 1);
  const access = clamp(dFactor * (0.34 + 0.66 * angFactor) * corridorClear * pressClear * gkAngleShrink, 0, 1);
  return { access, clearRunM, nearOpp, frontNearOpp, blockers, gkCommitted };
}

/**
 * Conditional weak-side switch utility: ONLY earns positive score when ball-side is crowded
 * (>=2 more defenders) OR forward lanes are blocked — zero sterile own-third horizontal churn!
 */
export function weakSideSwitchValue(corr, fromZ, toZ, toSpace, toBlock, forwardBlocked = false) {
  const latSpan = Math.abs(toZ - fromZ);
  if (latSpan < 17 || toBlock > 0.22 || toSpace < 3.6) return 0;
  const fromBin = corr.bin(fromZ);
  const toBin = corr.bin(toZ);
  if (fromBin === toBin) return 0;
  const crowdDiff = corr.def[fromBin] - corr.def[toBin];
  if (crowdDiff < 2 && !forwardBlocked) return 0;
  const openRoom = clamp((toSpace - 3.6) * 0.45, 0, 2.6);
  const widthGain = clamp((latSpan - 17) * 0.11, 0, 2.4);
  const crowdGain = clamp(crowdDiff * 1.05, 0, 3.4) + (forwardBlocked ? 1.8 : 0);
  return (openRoom + widthGain + crowdGain) * (1 - toBlock * 2.0);
}

/**
 * Read opposing team's retreat depth in attacking team `s` coordinates (0 = own goal, 105 = opp goal).
 */
export function spaceAheadLine(w, s) {
  let oppFrontDepth = 100;
  let oppBackSum = 0, oppBackN = 0;
  for (const o of w.teams[1 - s]) {
    if (!o.i || o.out) continue;
    const od = depth(w, s, o.x);
    if (od < oppFrontDepth) oppFrontDepth = od;
    if (o.back) { oppBackSum += od; oppBackN++; }
  }
  const oppBackDepth = oppBackN ? oppBackSum / oppBackN : 75;
  return { oppFrontDepth, oppBackDepth };
}

/**
 * 5-Corridor Horizontal Occupancy Field:
 *   0: Left Wing (0..13.5), 1: Left Half-Space (13.5..25.5), 2: Center (25.5..42.5),
 *   3: Right Half-Space (42.5..54.5), 4: Right Wing (54.5..68).
 */
export const CORRIDOR_CENTERS = [7.0, 19.5, 34.0, 48.5, 61.0];
export function corridorBin5(z) {
  return z < 13.5 ? 0 : z < 25.5 ? 1 : z <= 42.5 ? 2 : z <= 54.5 ? 3 : 4;
}
export function corridorOccupancy5(w, side, excludePlayer = null, useTargets = true) {
  const counts = [0, 0, 0, 0, 0];
  for (const p of w.teams[side]) {
    if (!p.i || p.out || p === excludePlayer) continue;
    const pz = useTargets && typeof p.tz === 'number' ? (p.z * 0.45 + p.tz * 0.55) : p.z;
    counts[corridorBin5(pz)]++;
  }
  return counts;
}
export function balanceCorridorZ(counts, p, tz, { isBoxSlot = false, protectCenter = false } = {}) {
  if (isBoxSlot || protectCenter) return tz;
  const b = corridorBin5(tz);
  const centralThree = counts[1] + counts[2] + counts[3];
  const cap = b === 2 ? 2 : 1;
  const excess = counts[b] - cap;
  // Smooth central-strip relief: if 7+ outfielders pack the middle 3 lanes while wings are open, widen half-space holders naturally
  if (centralThree >= 7 && (b === 1 || b === 3)) {
    const wingIdx = b === 1 ? 0 : 4;
    if (counts[wingIdx] <= 1) {
      const pullOut = p.wide ? 0.62 : 0.36;
      return clamp(tz + (CORRIDOR_CENTERS[wingIdx] - tz) * pullOut, 2.8, 65.2);
    }
  }
  if (excess <= 0) return tz;
  const leftIdx = Math.max(0, b - 1);
  const rightIdx = Math.min(4, b + 1);
  let targetBin = b;
  if (b === 0) targetBin = counts[1] < counts[0] ? 1 : 0;
  else if (b === 4) targetBin = counts[3] < counts[4] ? 3 : 4;
  else {
    const lCnt = counts[leftIdx] + (b === 2 && (p.lane || 0) > 0.15 ? 0.35 : 0);
    const rCnt = counts[rightIdx] + (b === 2 && (p.lane || 0) < -0.15 ? 0.35 : 0);
    if (lCnt < counts[b] || rCnt < counts[b]) {
      targetBin = lCnt <= rCnt ? leftIdx : rightIdx;
    }
  }
  if (targetBin === b) return tz;
  const pull = clamp(0.35 + excess * 0.18, 0.35, 0.74);
  return clamp(tz + (CORRIDOR_CENTERS[targetBin] - tz) * pull, 2.8, 65.2);
}

/**
 * Attacking formation maturity / spread (0 = compressed fresh turnover/kickoff, 1 = spread & ready to accelerate).
 */
export function formationMaturity(w, s) {
  const possAge = (w.possState?.side === s) ? Math.max(0, w.t - (w.possState.startT ?? w.t)) : 0;
  const outs = w.teams[s].filter(p => p.i && !p.out);
  const bs = outs.filter(p => p.back);
  const fs = outs.filter(p => p.front);
  const bD = bs.length ? bs.reduce((u, p) => u + depth(w, s, p.x), 0) / bs.length : 30;
  const fD = fs.length ? fs.reduce((u, p) => u + depth(w, s, p.x), 0) / fs.length : 60;
  const spread = Math.max(0, fD - bD);
  const ageFactor = clamp(possAge / 2.6, 0, 1);
  const spreadFactor = clamp((spread - 13) / 14, 0, 1);
  const maturity = clamp(Math.max(ageFactor, spreadFactor * 0.75 + ageFactor * 0.45), 0, 1);
  return { possAge, spread, maturity };
}

/**
 * Smooth turnover danger curve (0..1) by attacking depth `d` (0=own goal, 105=opp goal).
 */
export function turnoverDanger(d) {
  return clamp(1.06 - d * 0.0112, 0.12, 1.0);
}

/**
 * Probabilistic Boltzmann/Softmax action picker among viable top options.
 */
export function softmaxPick(options, temp, rand) {
  if (!options.length) return null;
  if (options.length === 1 || temp <= 0.08) {
    let best = options[0];
    for (let i = 1; i < options.length; i++) if (options[i].score > best.score) best = options[i];
    return best;
  }
  const sorted = options.slice().sort((a, b) => b.score - a.score);
  const top = sorted[0].score;
  const maxGap = Math.max(2.6, temp * 2.25);
  const pool = sorted.filter(o => top - o.score <= maxGap).slice(0, 4);
  if (pool.length <= 1) return pool[0];
  let sum = 0;
  const weights = new Array(pool.length);
  for (let i = 0; i < pool.length; i++) {
    const wt = Math.exp((pool[i].score - top) / temp);
    weights[i] = wt;
    sum += wt;
  }
  let r = rand() * sum;
  for (let i = 0; i < pool.length; i++) {
    r -= weights[i];
    if (r <= 0) return pool[i];
  }
  return pool[0];
}

/**
 * Emergent Defensive Utility Allocator (NO hardcoded pressing counts, driven purely by `dna` + opportunity cost!).
 * Includes Midfield-Beaten CB Step-Out Law & True-Box vs Edge-of-Box Weak-Side Handover.
 */
export function allocateDefendersEmergent(w, s, players, ctx) {
  const {
    seen, seenX, X, goal, d, refLine, dna, gkHolding,
    ballUncovered, sweeperCb, lock, arrivalFn,
  } = ctx;

  // 1. Score all off-ball opposing threats with continuous Penalty-Box -> Edge-of-Box -> Danger-Zone gradient
  //    and explicit Weak-Side Blindspot Opportunity Cost so far-side runners aren't abandoned!
  const threats = [];
  for (const q of w.teams[1 - s]) {
    if (!q.i || q.out || q === w.own) continue;
    const qx = depth(w, s, q.x);
    if (qx > 62) continue;
    const gDist = gap(q, goal);
    const attackVel = Math.max(0, -q.vx * d);
    const isWideCrossDanger = X < 36 && Math.abs(seen.z - 34) > 15.0;
    const isBackPostCross = isWideCrossDanger && qx <= 23.0 && (q.z - 34) * (seen.z - 34) <= 4.0 && Math.abs(q.z - 34) <= 21.5;
    const inPenaltyBox = (qx <= 17.8 && Math.abs(q.z - 34) <= 21.0) || isBackPostCross;
    const inEdgeZone = qx <= 31.0 && Math.abs(q.z - 34) <= 24.5;
    const inDangerZone = qx <= 48.0 && Math.abs(q.z - 34) <= 28.0;
    const isWeakSideThreat = inEdgeZone && (q.z - 34) * (seen.z - 34) < 0 && Math.abs(q.z - seen.z) > 12.0;
    const nearOutletBonus = (gap(q, seen) >= 4.0 && gap(q, seen) <= 18.0 && qx <= X + 6.0) ? 2.6 : 0;
    const starOffThreat = playerStarThreat(q) * (inPenaltyBox || inEdgeZone ? 3.4 : 1.4);
    const baseThreat = (inPenaltyBox ? 22.5 : inEdgeZone ? 17.0 : inDangerZone ? 11.4 : 6.2)
      + clamp((54 - qx) * 0.22, 0, 10.6)
      + clamp((36 - gDist) * 0.16, 0, 5.4)
      + attackVel * 1.60
      + nearOutletBonus
      + starOffThreat
      + (isBackPostCross ? 9.5 : isWeakSideThreat ? 4.8 : 0)
      + (ballUncovered && attackVel > 1.2 && qx < 48 ? 3.2 : 0)
      - (Math.abs(q.z - 34) > 25 && qx > 26 ? 2.0 : 0);
    if (baseThreat > 4.2) {
      threats.push({ q, qx, gDist, attackVel, inPenaltyBox, inEdgeZone, inDangerZone, isWeakSideThreat, isBackPostCross, threat: baseThreat, markedBy: null });
    }
  }
  threats.sort((a, b) => b.threat - a.threat);

  // 2. Smooth DNA-driven pressing appetite + carrier advance urgency + Pressing Triggers (heavy touch / back-to-goal / ball travel)
  const carrierAtGoal = w.own ? Math.max(0, -w.own.vx * d) : 0;
  const carrierHold = w.own ? Math.max(0, w.t - (w.own.since || w.t)) : 0;
  const carrierStar = (w.own && w.own.s !== s && X < 38) ? playerStarThreat(w.own) : 0;
  const heavyTouchTrig = Boolean(w.own?.lastTrapHeavy && (w.t - (w.own.lastTrapAt ?? -99)) < 0.90);
  const flightPressTrig = Boolean(!w.own && w.flight?.type === 'pass' && w.flight.s !== s && (w.t - w.flight.time) >= 0.14);
  const distPastTrigger = Math.max(0, X - dna.pressTrigger);
  const triggerAtten = dna.pressTrigger >= 92 ? 1.0 : clamp(1.0 - distPastTrigger * 0.095, 0.14, 1.0);
  const sidelineFactor = (dna.pressAppetite >= 0.80 && Math.abs(seen.z - 34) > 15 && X > 10 && X < dna.pressTrigger + 4) ? 1.24 : 1.0;
  const triggerBoost = (heavyTouchTrig ? 0.34 : 0) + (flightPressTrig && X < dna.pressTrigger + 8 ? 0.22 : 0);
  const advanceUrgency = (X < 62 ? clamp((62 - X) * 0.013, 0, 0.45) : 0)
    + (X < 66 && carrierAtGoal > 1.6 ? 0.28 : 0)
    + (X < 68 && carrierHold > 0.95 ? clamp((carrierHold - 0.95) * 0.22, 0, 0.36) : 0)
    + triggerBoost;
  const boxUrgency = (X < 34 ? 1.42 : X < 48 ? 1.18 : 1.0) + advanceUrgency;

  const assigned = new Map();
  const pressers = [];
  const cbs = players.filter(p => p.back && !p.wide).sort((a, b) => depth(w, s, a.x) - depth(w, s, b.x));
  const deepestCb = cbs[0] || null;
  const hasGoalSide = players.some(p => depth(w, s, p.x) <= seenX + 1.0 && gap(p, seen) < 26);
  const midGoalSideNear = players.some(p => !p.back && depth(w, s, p.x) <= seenX + 1.2 && gap(p, seen) < 10.5);
  const hasPartnerBack = players.filter(p => p.back && depth(w, s, p.x) <= seenX + 2.0).length >= 2;
  const cbMustStepOut = !gkHolding && X < 48 && !midGoalSideNear && hasPartnerBack && (carrierAtGoal > 1.2 || carrierHold > 0.7 || X < 34);

  const unguardedLocalThreat = (p) => {
    let worst = 0;
    for (const t of threats) {
      if (t.markedBy || t.qx > 36) continue;
      const dPQ = gap(p, t.q);
      if (dPQ > 13.0) continue;
      let closerAvail = 0;
      for (const o of players) {
        if (o === p || assigned.has(o)) continue;
        if (gap(o, t.q) + 1.2 < dPQ) closerAvail++;
      }
      if (closerAvail === 0) {
        worst = Math.max(worst, t.threat * clamp(1.2 - dPQ * 0.06, 0.35, 1.0));
      }
    }
    return worst;
  };

  // 3. Emergent Press Commitments (marginal return diminishes naturally with pressers.length & local unguarded threat!)
  for (let pass = 0; pass < 3; pass++) {
    if (gkHolding && pressers.length >= 1) break;
    let bestP = null, bestU = 0;
    const dimPenalty = pressers.length === 0 ? 0 : pressers.length === 1 ? 9.5 : 26.0;
    for (const p of players) {
      if (assigned.has(p)) continue;
      const pX = depth(w, s, p.x);
      const behind = pX - seenX;
      if (pressers.length >= 1 && behind > 1.5) continue;
      if (pressers.length >= 1 && p.back && !p.wide && X > 14) continue;
      const arr = arrivalFn(p, seen);
      if (pressers.length >= 1 && gap(p, seen) > (dna.pressAppetite > 1.1 ? 13.5 : 11.8)) continue;

      const sticky = (p.id === lock.leadId && pressers.length === 0 && w.t < (lock.leadUntil || 0) && behind <= 0.8 && gap(p, seen) < 12)
        ? 2.4
        : (p.id === lock.secondId && pressers.length === 1 && w.t < (lock.secondUntil || 0) && gap(p, seen) < 10)
          ? 1.6
          : 0;
      const behindPen = behind > 0.6 ? (hasGoalSide ? 3.8 + behind * 0.62 : 0.7 + behind * 0.16) : 0;

      let cbProtectPen = 0;
      if (p.back && !p.wide) {
        if (cbMustStepOut && pressers.length === 0) {
          const otherCb = cbs.find(c => c !== p);
          const isCloserCb = !otherCb || gap(p, seen) <= gap(otherCb, seen) + 0.8;
          cbProtectPen = isCloserCb ? -2.2 : 6.0;
        } else if (p === deepestCb && X < 44 && X > 14 && pressers.length >= 1) {
          cbProtectPen = 6.2;
        } else if (p === deepestCb && X < 44 && X > 20) {
          cbProtectPen = 3.2;
        } else if (X > 26) {
          cbProtectPen = 2.4;
        }
      }

      const rolePref = (p.front && X > 46) ? 2.4 : (!p.back && !p.front && X > 56 && dna.pressAppetite < 0.96) ? -1.8 : 0;
      const persAgg = (p.pref.xDefense || 0) * 0.55 + (p.pref.xTough || 0) * 0.45 + ((p.press || 5.5) - 5.5) * 0.28 + ((p.style?.markTightness ?? 0.5) - 0.5) * 1.8;
      // Ecological Star Gravity: dangerous attacking star inside 36m naturally draws a nearby non-CB cover/double-team (organically opening weak-side space!)
      const starDoubleBoost = (pressers.length === 1 && carrierStar >= 0.52 && X < 36 && (!p.back || p.wide))
        ? (carrierStar - 0.48) * 6.8
        : 0;
      const oppCost = unguardedLocalThreat(p) * (pressers.length === 0 ? 0.26 : 1.10);
      const pressVal = (15.4 * dna.pressAppetite * triggerAtten * sidelineFactor * boxUrgency)
        - arr * 1.55
        - behindPen
        - cbProtectPen
        - dimPenalty
        - oppCost
        + rolePref + persAgg + sticky + starDoubleBoost;
      const netU = pressVal - 5.1;
      if (netU > bestU) { bestU = netU; bestP = p; }
    }
    if (!bestP) break;
    pressers.push(bestP);
    assigned.set(bestP, { kind: 'press', pressRank: pressers.length - 1 });
  }

  if (pressers[0]) {
    const newLead = pressers[0].id !== lock.leadId;
    if (newLead) {
      lock.leadId = pressers[0].id;
      lock.leadUntil = w.t + 0.80;
      if (pressers[0].job !== 'press') pressers[0].next = Math.min(pressers[0].next, w.t);
    }
    // Immediate reaction whenever ball switches carrier inside box/D-arc (<32m) so defenders never freeze 0.2s while shooter winds up!
    if (lock.carrierChanged && X < 32.0) {
      pressers[0].next = Math.min(pressers[0].next, w.t);
    }
  }
  if (pressers[1]) {
    if (pressers[1].id !== lock.secondId) {
      lock.secondId = pressers[1].id;
      lock.secondUntil = w.t + 0.55;
      if (pressers[1].job !== 'press') pressers[1].next = Math.min(pressers[1].next, w.t);
    }
  } else {
    lock.secondId = 0; lock.secondUntil = 0;
  }

  // 4. Emergent Danger-Zone & Attacking-Half Man-Marking Handover (covers box, edge, AND active midfield short outlets!)
  for (const t of threats) {
    const q = t.q;
    const inArcDanger = t.qx <= 25.5 && Math.abs(q.z - 34) <= 20.5;
    if (X >= 17.0 && pressers.length >= 1 && !t.inPenaltyBox && !inArcDanger && gap(q, seen) < 2.1) continue;
    let bestP = null, bestU = 0;
    for (const p of players) {
      if (assigned.has(p)) continue;
      if (p.front && t.qx > (dna.pressAppetite < 0.78 ? 36 : 28)) continue;
      if (p === sweeperCb && X < 44 && Math.abs(q.z - 34) > 20 && !t.inPenaltyBox) continue;

      const dPQ = gap(p, q);
      const maxReach = t.inPenaltyBox ? 27.0 : t.inEdgeZone ? 26.0 : t.inDangerZone ? 22.0 : 17.5;
      if (dPQ > maxReach) continue;

      const pLaneZ = 34 + (p.lane || 0) * 20;
      const laneDiff = Math.abs(q.z - pLaneZ);
      let roleFit = 0;
      if (p.back) {
        if (!p.wide && t.qx > refLine + 12.5 && !t.inPenaltyBox && !t.inEdgeZone) continue;
        roleFit = t.isBackPostCross ? 9.5 : t.inPenaltyBox ? 7.2 : (t.qx <= refLine + 11.0 ? 5.0 : -0.6);
      } else if (!p.front) {
        const behindBackLine = t.qx < refLine - 1.2 && !t.inPenaltyBox && !t.inEdgeZone;
        roleFit = behindBackLine ? -2.2
          : (t.qx >= refLine + 0.5 && t.qx <= refLine + dna.bankSep + 18.0) ? 5.6
          : (t.inPenaltyBox || t.inEdgeZone) ? 3.8 : 0.2;
      }
      const sameWatch = p.watch === q.id;
      const lockedWatch = sameWatch && w.t < (p.markUntil || 0);
      const stickyM = dPQ < 6.5 ? (lockedWatch ? 4.2 : sameWatch ? 2.2 : 0) : 0;
      const styleMarkBoost = (p.style?.markTightness ?? 0.5) * 3.0;

      const markU = t.threat + roleFit + stickyM + styleMarkBoost - dPQ * 0.72 - laneDiff * 0.06;
      const threshold = t.inPenaltyBox ? 0.05 : t.inEdgeZone ? 0.15 : t.inDangerZone ? 0.9 : 2.2;
      if (markU - threshold > bestU) {
        bestU = markU - threshold;
        bestP = p;
      }
    }
    if (bestP) {
      t.markedBy = bestP;
      assigned.set(bestP, { kind: 'mark', target: q, inBox: t.inPenaltyBox, inEdge: t.inEdgeZone });
      if (bestP.watch !== q.id) {
        bestP.markUntil = w.t + 1.0;
        if (t.inPenaltyBox || t.inEdgeZone) bestP.next = Math.min(bestP.next, w.t);
      } else if ((t.inPenaltyBox || t.inEdgeZone) && gap(bestP, q) > 3.2) {
        bestP.next = Math.min(bestP.next, w.t);
      }
    }
  }

  // 5. Emergent Passing-Lane Screen (at most 1 unassigned mid/fwd cuts the central forward lane)
  if (pressers.length <= 1 && X > 12) {
    const coverDist = X > dna.pressTrigger ? 10.8 : clamp(gap(seen, goal) * 0.20, 6.8, 9.5);
    const gDist = Math.max(1, gap(seen, goal));
    const sPt = {
      x: clamp(seen.x + (goal.x - seen.x) * (coverDist / gDist), 4.0, 101.0),
      z: clamp(seen.z + (34 - seen.z) * 0.24, 9.0, 59.0),
    };
    const sDepth = depth(w, s, sPt.x);
    let bestS = null, bestSU = 0;
    for (const p of players) {
      if (assigned.has(p)) continue;
      if (p.back && !p.wide && sDepth > refLine + 4.5) continue;
      if (p === sweeperCb && X < 44) continue;
      const dS = gap(p, sPt);
      if (dS > 14.5) continue;
      const stickyS = (p.id === lock.coverId && w.t < (lock.coverUntil || 0)) ? 2.5 : 0;
      const roleS = (!p.back && !p.front) ? 2.0 : (p.front && X > dna.pressTrigger) ? 3.4 : -2.2;
      const su = 9.5 + roleS + stickyS - dS * 0.72;
      if (su > bestSU) { bestSU = su; bestS = p; }
    }
    if (bestS) {
      assigned.set(bestS, { kind: 'screen', point: sPt });
      if (bestS.id !== lock.coverId) {
        lock.coverId = bestS.id;
        lock.coverUntil = w.t + 0.85;
      }
    }
  }

  for (const p of players) {
    if (!assigned.has(p)) assigned.set(p, { kind: 'zone' });
  }

  return { assigned, pressers, threats };
}

/**
 * Pure 2D Shooting-Cone Angle-Bisector Geometry for Goalkeeper Positioning.
 * Intersects the near-post-weighted angle bisector from ball `(ballDepth, ballZ)` to posts `(0, 30.34)` & `(0, 37.66)`
 * with `depth = gkDepth`, smoothly blending from central sweeping axis in midfield (`x >= 44m`) into 100% pure
 * shooting-cone bisector within `x <= 30m`. Zero artificial lateral `±3.05m` clamps!
 */
export function gkBisectorZ(ballDepth, ballZ, gkDepth, nearBias = 0.07) {
  const x = Math.max(0.55, ballDepth);
  const dGk = clamp(gkDepth, 0.35, Math.max(0.38, x - 0.30));
  const dz1 = 30.34 - ballZ;
  const dz2 = 37.66 - ballZ;
  const L1 = Math.max(0.4, Math.hypot(x, dz1));
  const L2 = Math.max(0.4, Math.hypot(x, dz2));
  const w1 = ballZ < 34 ? (1 + nearBias) : (1 - nearBias);
  const w2 = ballZ >= 34 ? (1 + nearBias) : (1 - nearBias);
  const rx = w1 * (-x / L1) + w2 * (-x / L2);
  const rz = w1 * (dz1 / L1) + w2 * (dz2 / L2);
  const sParam = (x - dGk) / Math.max(0.05, -rx);
  const pureBisZ = ballZ + sParam * rz;
  const bisectorBlend = clamp((44 - x) / 14, 0.22, 1.0);
  const sweepCenterZ = 34 + clamp((ballZ - 34) * 0.16, -3.2, 3.2);
  const z = sweepCenterZ + (pureBisZ - sweepCenterZ) * bisectorBlend;
  return { d: dGk, z: clamp(z, 15.5, 52.5), pureBisZ };
}

/**
 * Shooter's Live Angular Open-Window Reading of the Goal Mouth `[30.34, 37.66]` around the Goalkeeper's actual 2D body position.
 * Replaces blind `gkZ > 34 ? -1 : 1` heuristics so shooters naturally punish an off-bisector / out-of-position GK
 * and place shots into the genuinely larger uncovered angular window!
 */
export function goalWindowReading(w, attSide, pt) {
  const oppSide = 1 - attSide;
  const x = Math.max(0.6, 105 - depth(w, attSide, pt.x));
  const thetaL = Math.atan2(30.34 - pt.z, x);
  const thetaR = Math.atan2(37.66 - pt.z, x);
  const alphaGoal = Math.max(0.03, thetaR - thetaL);
  const gk = w.teams?.[oppSide]?.[0];
  if (!gk || gk.out) {
    const openSign = pt.z > 34 ? -1 : 1;
    return {
      openSign,
      altSign: -openSign,
      openZ: 34 + openSign * 2.35,
      altZ: 34 - openSign * 2.35,
      openShare: 0.72,
      exposureBoost: 0.24,
    };
  }
  const gkD = depth(w, oppSide, gk.x);
  const dxGk = Math.max(0.42, x - gkD);
  const thetaGk = Math.atan2(gk.z - pt.z, dxGk);
  const gkDist = Math.max(0.65, Math.hypot(dxGk, gk.z - pt.z));
  const gkHalfAng = Math.atan2(1.26, gkDist);
  const gapLow = Math.max(0, (thetaGk - gkHalfAng * 0.52) - thetaL);
  const gapHigh = Math.max(0, thetaR - (thetaGk + gkHalfAng * 0.52));
  const openSign = gapLow >= gapHigh ? -1 : 1;
  const maxGap = Math.max(gapLow, gapHigh);
  const openShare = clamp(maxGap / Math.max(0.015, gapLow + gapHigh), 0.50, 0.96);

  const zEdgeLow = clamp(pt.z + Math.tan(clamp(thetaGk - gkHalfAng * 0.44, -1.48, 1.48)) * x, 30.34, 37.66);
  const zEdgeHigh = clamp(pt.z + Math.tan(clamp(thetaGk + gkHalfAng * 0.44, -1.48, 1.48)) * x, 30.34, 37.66);
  const zAimLow = clamp(30.34 + clamp((zEdgeLow - 30.34) * 0.40, 0.54, 2.42), 30.80, 33.85);
  const zAimHigh = clamp(37.66 - clamp((37.66 - zEdgeHigh) * 0.40, 0.54, 2.42), 34.15, 37.20);

  const openFrac = maxGap / alphaGoal;
  const exposureBoost = clamp((openFrac - 0.45) * 0.62, -0.09, 0.26);
  return {
    openSign,
    altSign: -openSign,
    openZ: openSign < 0 ? zAimLow : zAimHigh,
    altZ: openSign < 0 ? zAimHigh : zAimLow,
    openShare,
    exposureBoost,
  };
}

