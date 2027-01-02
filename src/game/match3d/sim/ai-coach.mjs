// Living AI Coach Brain (Zone A — On-Pitch, zero Off-Pitch imports)
// Replaces fixed-minute clockwork timers with:
//   1. 5-dimensional coach personality & habits (philosophy, stubbornness, riskAppetite, temperament, subHabit)
//   2. Real-time rolling 15-minute on-pitch perception (ZERO opponent-order cheating — reads only physical pitch geometry & live match events!)
//   3. Mystery-preserving public tactical broadcasts (announces what changed, never spoils hidden coach reasoning)

import { clamp, depth, dir, note, wakeTeam } from './world.mjs';
import { roles } from './support.mjs';

const FORMATION_NAMES = ['4-3-3', '4-4-2', '3-5-2', '4-2-3-1', '4-1-4-1', '5-4-1', '4-2-2-2', '3-4-3', '3-4-2-1', '5-3-2'];
const ORDER_LABELS = {
  attack: '高位压迫',
  possession: '控球渗透',
  wing: '边路进攻',
  counter: '防守反击',
  defend: '低位固守',
  balanced: '均衡控制',
};
const LANE_LABELS = {
  left: '主攻左路',
  center: '主攻中路',
  right: '主攻右路',
  balanced: '均衡通道',
};

function mappedMin(w) {
  const half = Math.max(1, w.halfSecs || 120);
  return Math.max(1, Math.min(95, Math.ceil((w.t / (half * 2)) * 90)));
}

function resetSideLocks(w, side) {
  if (w.defLocks?.[side]) {
    w.defLocks[side].leadUntil = 0;
    w.defLocks[side].secondUntil = 0;
    w.defLocks[side].coverUntil = 0;
    w.defLocks[side].cover2Until = 0;
  }
  if (w.attLocks?.[side]) {
    w.attLocks[side].triUntil = 0;
    w.attLocks[side].pivUntil = 0;
    w.attLocks[side].widthUntil = 0;
    w.attLocks[side].pocketUntil = 0;
  }
  wakeTeam(w, side, 0.015, true);
}

function ensureCoachState(w) {
  if (w.coachBrain) return w.coachBrain;
  w.coachBrain = {
    lastSampleMin: -1,
    lastPossSide: -1,
    lastF3Side: -1,
    cumF3: [0, 0],
    cumOwn3Loss: [0, 0],
    // Per-minute rolling telemetry samples
    samples: [],
    // Per-side coach memory
    side: [0, 1].map(s => ({
      initOrder: w.orders[s],
      initShape: w.shapes[s],
      lastReviewMin: 0,
      lastTacticMin: -30,
      lastLaneMin: -30,
      lastShoutMin: -30,
      lastSubMin: 0,
      tacticChanges: 0,
      halfReviewed: false,
      targetedFlank: null,
    })),
  };
  return w.coachBrain;
}

/**
 * Lightweight per-tick / periodic pitch perception tracker.
 * Reads ONLY physically observable ball position, possession flips & defender coordinates (ZERO secret tactic peeking!).
 */
export function observePitchForCoach(w) {
  const cb = ensureCoachState(w);
  if (w.phase !== 'open') return;

  if (w.own) {
    const s = w.own.s;
    const dOwn = depth(w, s, w.own.x);
    if (cb.lastPossSide !== s) {
      if (cb.lastPossSide === 0 || cb.lastPossSide === 1) {
        const lostSide = cb.lastPossSide;
        const lostDepth = depth(w, lostSide, w.own.x);
        if (lostDepth < 35) cb.cumOwn3Loss[lostSide]++;
      }
      cb.lastPossSide = s;
    }
    if (dOwn >= 70 && cb.lastF3Side !== s) {
      cb.cumF3[s]++;
      cb.lastF3Side = s;
    } else if (dOwn < 62 && cb.lastF3Side === s) {
      cb.lastF3Side = -1;
    }
  }

  const min = mappedMin(w);
  if (min <= cb.lastSampleMin) return;
  cb.lastSampleMin = min;

  // Measure each team's physical backline depth (distance from their OWN goal, 0..105m)
  const backDepth = [0, 1].map(s => {
    const backs = w.teams[s].filter(p => p.i && !p.out && p.back);
    if (!backs.length) return 32;
    return backs.reduce((acc, p) => acc + depth(w, s, p.x), 0) / backs.length;
  });

  cb.samples.push({
    min,
    shots: [w.teamStats[0]?.shots || 0, w.teamStats[1]?.shots || 0],
    onTarget: [w.teamStats[0]?.onTarget || 0, w.teamStats[1]?.onTarget || 0],
    f3: [cb.cumF3[0], cb.cumF3[1]],
    own3Loss: [cb.cumOwn3Loss[0], cb.cumOwn3Loss[1]],
    backDepth,
  });
  if (cb.samples.length > 40) cb.samples.shift();
}

function readWindow(w, side, spanMins = 15) {
  const cb = ensureCoachState(w);
  const samples = cb.samples;
  const opp = 1 - side;
  const curShots = [w.teamStats[0]?.shots || 0, w.teamStats[1]?.shots || 0];
  const curF3 = cb.cumF3;
  const curOwn3 = cb.cumOwn3Loss;

  if (!samples.length) {
    return {
      myShots: curShots[side], oppShots: curShots[opp],
      myF3: curF3[side], oppF3: curF3[opp],
      myOwn3Loss: curOwn3[side], oppOwn3Loss: curOwn3[opp],
      oppAvgBackDepth: 32, oppHighLine: false, oppDeepBlock: false,
      totalMyShots: curShots[side], totalOppShots: curShots[opp],
    };
  }

  const nowMin = samples[samples.length - 1].min;
  const baseIdx = samples.findIndex(x => x.min >= nowMin - spanMins);
  const base = baseIdx > 0 ? samples[baseIdx - 1] : null;
  const slice = samples.slice(Math.max(0, baseIdx));
  const oppAvgBackDepth = slice.reduce((a, x) => a + x.backDepth[opp], 0) / Math.max(1, slice.length);

  return {
    myShots: curShots[side] - (base ? base.shots[side] : 0),
    oppShots: curShots[opp] - (base ? base.shots[opp] : 0),
    myF3: curF3[side] - (base ? base.f3[side] : 0),
    oppF3: curF3[opp] - (base ? base.f3[opp] : 0),
    myOwn3Loss: curOwn3[side] - (base ? base.own3Loss[side] : 0),
    oppOwn3Loss: curOwn3[opp] - (base ? base.own3Loss[opp] : 0),
    oppAvgBackDepth,
    // Physically observable opponent defensive height (distance from opponent's own goal)
    oppHighLine: oppAvgBackDepth >= 40.5,
    oppDeepBlock: oppAvgBackDepth <= 26.5,
    totalMyShots: curShots[side],
    totalOppShots: curShots[opp],
  };
}

/**
 * Inspect opponent's wide defenders for observable flank weakness (yellow card, fatigue, cold form, weak pressing).
 * Returns { lane: 'left' | 'right', score, targetNum } relative to `side`'s attacking direction, or null.
 */
function scoutWeakOppFlank(w, side, level) {
  if (level <= 0) return null;
  const d = dir(w, side);
  const oppBacks = w.teams[1 - side].filter(p => p.i && !p.out && p.back && p.wide);
  if (!oppBacks.length) return null;

  let best = null;
  for (const fb of oppBacks) {
    // Map opponent fullback's Z coordinate into our attacking left/right channel
    const zSign = Math.sign(fb.z - 34) || Math.sign(fb.lane || 0);
    if (!zSign) continue;
    // In onball.mjs/support.mjs: targetWingSign = focusLane === 'left' ? -d : focusLane === 'right' ? d : 0
    const attackLane = (zSign === -d) ? 'left' : 'right';
    let vuln = 0;
    if (fb.book > 0) vuln += 2.2;
    if (fb.energy < 0.64) vuln += 1.9;
    else if (fb.energy < 0.72 && level >= 2) vuln += 1.1;
    if ((fb.formTier || 0) < 0) vuln += 1.0;
    if ((fb.press || 6) <= 5.0 && level >= 2) vuln += 0.9;
    if ((fb.run || 6) <= 5.2 && level >= 2) vuln += 0.7;

    // Check if we actually have an energetic wide attacker on that flank to exploit it
    const myWinger = w.teams[side].find(m => m.i && !m.out && !m.back && m.wide && Math.sign(m.z - 34) === zSign);
    if (myWinger && myWinger.energy >= 0.62 && (myWinger.run + myWinger.dribble) >= 11.5) vuln += 0.8;

    const gate = level === 2 ? 2.1 : 2.9;
    if (vuln >= gate && (!best || vuln > best.score)) {
      best = { lane: attackLane, score: vuln, targetNum: fb.num };
    }
  }
  return best;
}

function getProfile(w, side) {
  return w.aiCoachProfiles?.[side] || {
    level: clamp(Math.round(Number(w.aiCoachLevels?.[side] ?? 1)), 0, 2),
    philosophy: 'pragmatic',
    stubbornness: 0.45,
    riskAppetite: 0.52,
    temperament: 0.50,
    subHabit: 'fitness_card',
    preferredFormation: w.shapes?.[side] ?? 0,
  };
}

function applyAiTacticMove(w, side, prof, mem, { nextOrder, nextShape, nextLane, aiReason }) {
  const min = mappedMin(w);
  let orderChanged = false;
  let shapeChanged = false;
  let laneChanged = false;

  if (nextOrder && w.orders[side] !== nextOrder) {
    w.orders[side] = nextOrder;
    orderChanged = true;
  }
  if (Number.isInteger(nextShape) && nextShape >= 0 && nextShape <= 9 && w.shapes[side] !== nextShape) {
    w.shapes[side] = nextShape;
    roles(w);
    shapeChanged = true;
  }
  if (nextLane && w.lanes[side] !== nextLane) {
    w.lanes[side] = nextLane;
    laneChanged = true;
  }

  if (!orderChanged && !shapeChanged && !laneChanged) return false;

  resetSideLocks(w, side);
  if (orderChanged || shapeChanged) {
    mem.lastTacticMin = min;
    mem.tacticChanges++;
  }
  if (laneChanged) {
    mem.lastLaneMin = min;
    mem.targetedFlank = nextLane === 'balanced' ? null : nextLane;
  }

  // Mystery-preserving public label (A1): announce WHAT changed, never reveal hidden coach diagnosis!
  const parts = [];
  if (shapeChanged) parts.push(`变阵 ${FORMATION_NAMES[w.shapes[side]] || ''}`);
  if (orderChanged) parts.push(`切换「${ORDER_LABELS[w.orders[side]] || w.orders[side]}」`);
  if (laneChanged && !shapeChanged && !orderChanged) parts.push(`调整为「${LANE_LABELS[w.lanes[side]] || w.lanes[side]}」`);
  else if (laneChanged && w.lanes[side] !== 'balanced') parts.push(`加强${LANE_LABELS[w.lanes[side]]}`);
  const label = parts.join('，');

  note(w, 'tactic', null, {
    team: side,
    kind: 'aiShift',
    coachLevel: prof.level,
    philosophy: prof.philosophy,
    order: w.orders[side],
    shape: w.shapes[side],
    lane: w.lanes[side],
    label,
    aiReason, // internal diagnostic field only — never shown in player UI
    minute: min,
  });
  return true;
}

/**
 * Evaluate tactical/formation/lane adjustments from real pitch state + coach personality.
 */
function evaluateAiTactics(w, side, isHalftime = false) {
  const cb = ensureCoachState(w);
  const mem = cb.side[side];
  const prof = getProfile(w, side);
  const min = mappedMin(w);

  // Review cadence based on coach reading sharpness (halftime always reviews!)
  const reviewCadence = prof.level === 2 ? 4 : prof.level === 1 ? 6 : 11;
  if (!isHalftime && (min < 18 || min - mem.lastReviewMin < reviewCadence)) return;
  mem.lastReviewMin = min;
  // Honor War Room scout report promise: Level-0 rookie coach sticks stubbornly to pre-match plan before 75'
  if (prof.level === 0 && min < 75) return;

  const diff = w.score[side] - w.score[1 - side];
  const targetDiff = Number(w.matchContext?.[side]?.targetDiff || 0);
  const mustWin = targetDiff >= 1;
  const ownActive = w.teams[side].filter(p => !p.out);
  const oppActive = w.teams[1 - side].filter(p => !p.out);
  const shortHanded = ownActive.length < oppActive.length;
  const avgEnergy = ownActive.filter(p => p.i > 0).reduce((a, p) => a + p.energy, 0) / Math.max(1, ownActive.length - 1);

  const win15 = readWindow(w, side, 16);
  const weakFlank = scoutWeakOppFlank(w, side, prof.level);
  const curOrder = w.orders[side];
  const curShape = w.shapes[side];
  const curLane = w.lanes[side];

  // Personality-driven cooldown prevents 68'->73' or 43'->45' self-contradictions!
  const baseCd = Math.round(11 + prof.stubbornness * 14); // 11..25 mins
  const sinceShift = min - mem.lastTacticMin;
  const emergency = (diff <= -2 && sinceShift >= 8) || shortHanded || (isHalftime && (sinceShift >= 8 || diff <= -2));
  const canShiftOrder = sinceShift >= baseCd || emergency;
  const canShiftLane = ((isHalftime && min - mem.lastLaneMin >= 8) || min - mem.lastLaneMin >= Math.max(10, baseCd - 4)) && prof.level >= 1;

  // Max tactical overhauls per match scaled by stubbornness & level
  const maxShifts = prof.level === 0 ? 1 : prof.stubbornness >= 0.72 ? 2 : 4;
  const overShiftCap = mem.tacticChanges >= maxShifts && !emergency;

  // Live pitch diagnoses (pure observable match flow)
  const sieging = win15.myShots >= 3 || (win15.myF3 >= 5 && win15.myShots >= 2);
  const suffocated = win15.myShots === 0 && (win15.myOwn3Loss >= 3 || win15.oppShots >= 3 || (min >= 26 && win15.myF3 <= 1));
  const underSiege = win15.oppShots >= 3 || win15.oppF3 >= 5 || win15.myOwn3Loss >= 4;

  // 1. Short-handed emergency
  if (shortHanded && canShiftOrder && !overShiftCap) {
    const nextOrder = diff > 0 ? 'defend' : (diff === 0 || min < 76 ? 'counter' : 'attack');
    const nextShape = (diff > 0 && prof.level >= 1 && ![5, 9].includes(curShape)) ? 5 : null;
    if (nextOrder !== curOrder || nextShape != null) {
      applyAiTacticMove(w, side, prof, mem, { nextOrder, nextShape, aiReason: 'short_handed' });
      return;
    }
  }

  // 2. First-half / Halftime genuine tactical response (NO waiting for 56' when getting battered!)
  if (min < 50 && canShiftOrder && !overShiftCap) {
    // Level-0 rookie coach sticks stubbornly to pre-match plan through the first 75 mins (honoring War Room scout promise!)
    if (prof.level === 0) return;
    const earlyCrisis = diff <= -2 || (diff < 0 && suffocated && (min >= 26 || isHalftime)) || (diff === 0 && suffocated && min >= 32 && prof.stubbornness < 0.55);
    if (earlyCrisis) {
      let nextOrder = curOrder;
      let nextShape = null;
      let nextLane = null;
      let aiReason = 'early_suffocated';

      if (win15.oppHighLine && (prof.philosophy === 'counter' || prof.philosophy === 'pragmatic' || (prof.philosophy === 'bus' && diff < 0))) {
        nextOrder = 'counter';
        aiReason = 'exploit_high_line_early';
      } else if (prof.philosophy === 'possession') {
        // Stubborn possession coach adjusts channel / widens rather than abandoning ball control early
        if (weakFlank && canShiftLane) nextLane = weakFlank.lane;
        if (diff <= -2 || (isHalftime && win15.oppDeepBlock)) {
          nextOrder = win15.oppDeepBlock ? 'wing' : 'attack';
        }
        aiReason = 'possession_early_tweak';
      } else if (win15.oppDeepBlock) {
        nextOrder = 'wing';
        if (weakFlank) nextLane = weakFlank.lane;
        aiReason = 'stretch_deep_block';
      } else if (diff <= -2 && isHalftime) {
        nextOrder = prof.philosophy === 'counter' && win15.oppHighLine ? 'counter' : 'attack';
        if (prof.stubbornness < 0.65 && ![0, 7].includes(curShape)) nextShape = 0; // 4-3-3
        aiReason = 'halftime_down_two';
      } else {
        nextOrder = curOrder === 'defend' ? 'counter' : curOrder === 'balanced' ? (prof.philosophy === 'wing' ? 'wing' : 'attack') : (prof.philosophy === 'counter' ? 'counter' : 'wing');
      }

      if (applyAiTacticMove(w, side, prof, mem, { nextOrder, nextShape, nextLane, aiReason })) return;
    }

    // Halftime proactive flank exploitation even if tied/ahead (level 2 sharp reading!)
    if (isHalftime && weakFlank && canShiftLane && curLane !== weakFlank.lane && diff <= 0) {
      if (applyAiTacticMove(w, side, prof, mem, { nextLane: weakFlank.lane, aiReason: `ht_target_flank_${weakFlank.targetNum}` })) return;
    }
    return;
  }

  // 3. Second half: Trailing (diff < 0)
  if (diff < 0) {
    // If we're already creating tons of chances ("围攻打铁"), don't tear up a working system — just tweak flank!
    if (sieging && curOrder !== 'defend' && curOrder !== 'counter' && min < 78) {
      if (weakFlank && canShiftLane && curLane !== weakFlank.lane) {
        applyAiTacticMove(w, side, prof, mem, { nextLane: weakFlank.lane, aiReason: `siege_target_flank_${weakFlank.targetNum}` });
      }
      return;
    }

    // Philosophy-dependent chase threshold (Level-0 rookie only shifts late >=76' and never morphs shape)
    const chaseGate = prof.level === 0
      ? 76
      : Math.round(52 + prof.stubbornness * 14 - prof.riskAppetite * 10 - (diff <= -2 ? 10 : 0) - (mustWin ? 5 : 0));

    if (min < chaseGate || !canShiftOrder || overShiftCap) {
      if (weakFlank && canShiftLane && curLane !== weakFlank.lane) {
        applyAiTacticMove(w, side, prof, mem, { nextLane: weakFlank.lane, aiReason: `chase_flank_${weakFlank.targetNum}` });
      }
      return;
    }

    let nextOrder = curOrder;
    let nextShape = null;
    let nextLane = weakFlank && canShiftLane ? weakFlank.lane : null;
    let aiReason = 'chase_goal';

    if (prof.philosophy === 'counter' && win15.oppHighLine && diff === -1 && min < Math.round(76 - prof.riskAppetite * 10)) {
      // Counter specialist stays lethal on the break against a high line instead of mindlessly mirroring press!
      nextOrder = 'counter';
      aiReason = 'counter_punish_high_line';
    } else if (prof.philosophy === 'possession' && min < Math.round(74 - prof.riskAppetite * 8) && diff === -1 && !suffocated) {
      nextOrder = win15.oppDeepBlock ? 'wing' : 'possession';
      aiReason = 'possession_patient_push';
    } else if (prof.philosophy === 'bus' && min < Math.round(72 - prof.riskAppetite * 10) && diff === -1) {
      nextOrder = win15.oppHighLine ? 'counter' : 'wing';
      aiReason = 'bus_measured_counter';
    } else if (win15.oppDeepBlock && min < 80 && curOrder !== 'wing') {
      nextOrder = 'wing';
      aiReason = 'break_deep_block_wide';
    } else if (avgEnergy < 0.57 && prof.level === 2 && min < 76 && curOrder === 'attack') {
      // Smart elite coach realizes dead legs can't press effectively — switches to wing/possession supply
      nextOrder = prof.philosophy === 'possession' ? 'possession' : 'wing';
      aiReason = 'tired_legs_shift_supply';
    } else {
      nextOrder = (min >= 74 || diff <= -2 || prof.philosophy === 'pressing') ? 'attack' : (curOrder === 'attack' ? 'wing' : 'attack');
    }

    // Formation morph (respects level & stubbornness!)
    const morphMin = Math.round(62 + prof.stubbornness * 16 - prof.riskAppetite * 8);
    const canMorph = prof.level >= 1 && (min >= morphMin || (diff <= -2 && min >= 58));
    if (canMorph && ![0, 7].includes(curShape)) {
      nextShape = (diff <= -2 || (min >= 76 && prof.riskAppetite >= 0.55) || prof.subHabit === 'gambler') ? 7 : 0; // 3-4-3 or 4-3-3
    }

    applyAiTacticMove(w, side, prof, mem, { nextOrder, nextShape, nextLane, aiReason });
    return;
  }

  // 4. Second half: Tied (diff === 0)
  if (diff === 0) {
    // Proactive counter-trap if opponent pushes high line & we're pragmatic/counter!
    if (win15.oppHighLine && canShiftOrder && !overShiftCap && prof.level >= 1
      && (prof.philosophy === 'counter' || (prof.philosophy === 'pragmatic' && win15.myOwn3Loss >= 2))
      && curOrder !== 'counter' && min >= 50 && min <= 78) {
      applyAiTacticMove(w, side, prof, mem, {
        nextOrder: 'counter',
        nextLane: weakFlank && canShiftLane ? weakFlank.lane : null,
        aiReason: 'tied_counter_high_line',
      });
      return;
    }

    // Low-risk / bus coach banks a draw late when under siege
    const bankDrawMin = Math.round(74 - (0.45 - prof.riskAppetite) * 18);
    if (!mustWin && prof.riskAppetite <= 0.36 && min >= bankDrawMin && (underSiege || prof.philosophy === 'bus') && canShiftOrder && !overShiftCap) {
      const nextOrder = underSiege && min >= 80 ? 'defend' : 'counter';
      const nextShape = (nextOrder === 'defend' && prof.level >= 1 && ![5, 9].includes(curShape)) ? 5 : null;
      applyAiTacticMove(w, side, prof, mem, { nextOrder, nextShape, aiReason: 'bank_draw_late' });
      return;
    }

    // Bold / must-win coach pushes for a winner (strictly gated by cooldown so NO 68'->73' flip-flop!)
    const pushWinMin = Math.round(62 + prof.stubbornness * 10 - prof.riskAppetite * 12 - (mustWin ? 8 : 0));
    if ((prof.riskAppetite >= 0.56 || mustWin) && min >= pushWinMin && canShiftOrder && !overShiftCap && !sieging) {
      if (prof.level === 0) return;
      let nextOrder = curOrder;
      if (prof.philosophy === 'possession') {
        nextOrder = win15.oppDeepBlock ? 'wing' : 'possession';
      } else if (prof.philosophy === 'counter' && win15.oppHighLine) {
        nextOrder = 'counter';
      } else if (prof.philosophy === 'wing' || win15.oppDeepBlock) {
        nextOrder = 'wing';
      } else {
        nextOrder = avgEnergy >= 0.62 ? 'attack' : 'wing';
      }
      const nextLane = weakFlank && canShiftLane ? weakFlank.lane : null;
      applyAiTacticMove(w, side, prof, mem, { nextOrder, nextLane, aiReason: 'push_for_winner' });
      return;
    }

    // Pure flank adjustment when tied & spotting a vulnerability
    if (weakFlank && canShiftLane && curLane !== weakFlank.lane && min >= 52) {
      applyAiTacticMove(w, side, prof, mem, { nextLane: weakFlank.lane, aiReason: `tied_flank_${weakFlank.targetNum}` });
    }
    return;
  }

  // 5. Second half: Leading (diff >= 1)
  if (diff >= 1) {
    if (prof.level === 0) return; // Rookie coach rarely manages game-state shutdown cleanly
    const protectStart = Math.round(62 + prof.riskAppetite * 18 + (prof.philosophy === 'bus' ? -6 : prof.philosophy === 'pressing' ? 6 : 0));
    if (min < protectStart || !canShiftOrder || overShiftCap) return;

    // Possession coach comfortably controlling the match keeps the ball instead of panicking into a bus!
    if (prof.philosophy === 'possession' && !underSiege && min < 83) {
      if (curOrder !== 'possession') {
        applyAiTacticMove(w, side, prof, mem, { nextOrder: 'possession', aiReason: 'lead_control_ball' });
      }
      return;
    }

    // High-risk / pressing coach prefers staying dangerous on the counter unless genuinely pinned late
    const parkBusMin = Math.round(80 + prof.riskAppetite * 8 - (prof.philosophy === 'bus' ? 8 : 0) - (underSiege ? 4 : 0));
    const shouldLockDefend = min >= parkBusMin && (underSiege || prof.philosophy === 'bus' || prof.riskAppetite <= 0.35 || diff >= 2);
    const nextOrder = shouldLockDefend ? 'defend' : (win15.oppHighLine || curOrder === 'attack' || curOrder === 'wing' ? 'counter' : curOrder);
    const nextShape = (shouldLockDefend && diff === 1 && min >= 80 && ![5, 9].includes(curShape)) ? 5 : null;
    if (nextOrder !== curOrder || nextShape != null) {
      applyAiTacticMove(w, side, prof, mem, { nextOrder, nextShape, aiReason: shouldLockDefend ? 'lock_lead_defend' : 'protect_lead_counter' });
    }
  }
}

/**
 * Personality-driven touchline shouts (identical rules & double-edge authority risk as human via applyShout!).
 */
function evaluateAiShout(w, side, applyShoutFn, canShoutFn, currentWinFn, isHalftime = false) {
  const cb = ensureCoachState(w);
  const mem = cb.side[side];
  const prof = getProfile(w, side);
  if (prof.level === 0 && prof.temperament < 0.65) return; // Passive rookie rarely motivates effectively
  const win = isHalftime ? 'half' : currentWinFn(w);
  if (!win || !canShoutFn(w, side)) return;

  const min = mappedMin(w);
  const diff = w.score[side] - w.score[1 - side];
  const team = w.teams[side].filter(p => !p.out);
  const outfield = team.filter(p => p.i > 0);
  const coldPlayers = outfield.filter(p => (p.formTier || 0) < 0);
  const bookedCount = team.filter(p => p.book > 0).length;
  const avgEnergy = outfield.reduce((a, p) => a + p.energy, 0) / Math.max(1, outfield.length);
  const win15 = readWindow(w, side, 16);

  if (win === 'h1') {
    // Only passionate coaches (high temperament) or level-2 coaches facing genuine first-half trouble shout in H1
    const h1Gate = Math.round(34 - prof.temperament * 12); // 22..34'
    if (min < h1Gate) return;
    const trigger = (diff <= -2) || (diff === -1 && prof.temperament >= 0.58) || (coldPlayers.length >= 3 && prof.level >= 1) || (bookedCount >= 3);
    if (!trigger) return;
    const mode = bookedCount >= 3 ? 'discipline'
      : (diff < 0 && prof.temperament >= 0.55 && avgEnergy >= 0.68) ? 'attack'
      : coldPlayers.length >= 1 && prof.temperament < 0.50 ? 'player'
      : 'calm';
    const targetUid = mode === 'player' ? (coldPlayers[0]?.uid || null) : null;
    if (applyShoutFn(w, side, mode, targetUid)?.ok) mem.lastShoutMin = min;
    return;
  }

  if (win === 'half') {
    // Genuine halftime locker-room talk (previously unreachable because interval paused tick!)
    const wantsTalk = diff < 0 || coldPlayers.length >= 2 || (diff === 0 && (prof.temperament >= 0.52 || win15.myShots === 0)) || (diff > 0 && (bookedCount >= 2 || win15.oppShots >= 3));
    if (!wantsTalk) return;
    let mode;
    let targetUid = null;
    if (diff < 0) {
      if (prof.temperament >= 0.54 && avgEnergy >= 0.62) mode = 'attack';
      else if (coldPlayers.length >= 1 && prof.temperament < 0.44) { mode = 'player'; targetUid = coldPlayers[0].uid; }
      else mode = 'calm';
    } else if (diff > 0) {
      mode = bookedCount >= 2 ? 'discipline' : 'calm';
    } else {
      mode = coldPlayers.length >= 2 ? 'calm' : prof.temperament >= 0.60 ? 'attack' : 'discipline';
    }
    if (applyShoutFn(w, side, mode, targetUid)?.ok) mem.lastShoutMin = Math.max(45, min);
    return;
  }

  if (win === 'h2') {
    const h2Min = Math.round(72 - prof.temperament * 14 - (prof.level === 2 ? 4 : 0)); // 54..72'
    if (min < h2Min || min - mem.lastShoutMin < 16) return;
    const underFire = diff > 0 && (win15.oppShots >= 2 || bookedCount >= 2 || coldPlayers.length >= 2);
    const trailingUrgent = diff < 0 && (min >= h2Min || diff <= -2);
    const tiedPush = diff === 0 && (prof.riskAppetite >= 0.58 || prof.temperament >= 0.66) && min >= h2Min + 4;
    if (!underFire && !trailingUrgent && !tiedPush) return;

    let mode;
    let targetUid = null;
    if (diff < 0) {
      if (avgEnergy < 0.55) {
        // Smart coach doesn't whip dead-tired legs with 'attack' (which backfires!)
        mode = coldPlayers.length ? 'player' : 'calm';
        targetUid = coldPlayers[0]?.uid || null;
      } else if (prof.temperament >= 0.46) {
        mode = 'attack';
      } else {
        mode = 'player';
        targetUid = (outfield.find(p => p.front && (p.formTier || 0) <= 0) || coldPlayers[0] || outfield[0])?.uid || null;
      }
    } else if (diff > 0) {
      mode = bookedCount >= 2 || prof.philosophy === 'bus' ? 'discipline' : 'calm';
    } else {
      mode = (prof.temperament >= 0.58 && avgEnergy >= 0.60) ? 'attack' : (coldPlayers.length ? 'player' : 'discipline');
      targetUid = mode === 'player' ? (coldPlayers[0]?.uid || null) : null;
    }
    if (applyShoutFn(w, side, mode, targetUid)?.ok) mem.lastShoutMin = min;
  }
}

/**
 * Personality-driven substitutions governed by subHabit, stamina, yellow cards, weak flank & game state.
 */
function evaluateAiSubs(w, side, queueSubFn, isHalftime = false) {
  const cb = ensureCoachState(w);
  const mem = cb.side[side];
  const prof = getProfile(w, side);
  const min = mappedMin(w);

  const usedTotal = w.subsUsed[side] + w.subQueue[side].length;
  const maxSubs = prof.level === 2 ? 4 : prof.level === 1 ? 3 : 2;
  if (usedTotal >= maxSubs) return;

  // Minimum spacing & opening window driven by coach's personal subHabit!
  const habitCfg = {
    early_impact: { firstMin: 50, spacing: 9,  energyGate: 0.72, cardGate: 0.78 },
    fitness_card: { firstMin: 55, spacing: 10, energyGate: 0.68, cardGate: 0.80 },
    trust_xi:     { firstMin: 68, spacing: 10, energyGate: 0.59, cardGate: 0.72 },
    gambler:      { firstMin: 54, spacing: 8,  energyGate: 0.70, cardGate: 0.76 },
  }[prof.subHabit] || { firstMin: 58, spacing: 10, energyGate: 0.68, cardGate: 0.76 };

  const diff = w.score[side] - w.score[1 - side];
  if (isHalftime) {
    // Only make a halftime sub if trailing by 2+, or a starter is already cooked/booked+cold
    const queuedSlots = new Set(w.subQueue[side].map(q => q.outSlot));
    const urgentOut = w.teams[side]
      .filter(p => p.i > 0 && !p.out && !queuedSlots.has(p.slot))
      .find(p => p.energy < 0.66 || (p.book > 0 && p.back && (p.formTier || 0) < 0) || (diff <= -2 && (p.formTier || 0) <= -1));
    if (!urgentOut) return;
  } else {
    const effFirstMin = diff <= -2 ? Math.max(48, habitCfg.firstMin - 8) : habitCfg.firstMin;
    if (min < effFirstMin) return;
    if (mem.lastSubMin > 0 && min - mem.lastSubMin < habitCfg.spacing) return;
  }

  const queuedSlots = new Set(w.subQueue[side].map(q => q.outSlot));
  const queuedBench = new Set(w.subQueue[side].map(q => q.benchUid));
  const availBench = w.benches[side].filter(b => !b.used && !b.isKeeper && !queuedBench.has(b.uid));
  if (!availBench.length) return;

  // Score each starter for coming off based on coach habit + real match state
  const starters = w.teams[side].filter(p => p.i > 0 && !p.out && !queuedSlots.has(p.slot));
  if (!starters.length) return;

  const offUrgency = p => {
    let sc = (1 - p.energy) * 10; // Tiredness
    if (p.book > 0) sc += (p.back ? 3.0 : 2.1) * (prof.subHabit === 'fitness_card' ? 1.35 : 1.0);
    if ((p.formTier || 0) < 0) sc += Math.abs(p.formTier) * 1.35;
    if (prof.subHabit === 'gambler' && diff < 0 && (p.back || (!p.front && p.band < 0.45))) sc += 2.2;
    if (prof.subHabit === 'early_impact' && diff <= 0 && (p.front || p.wide) && p.energy < 0.78) sc += 1.6;
    if (diff > 0 && min >= 72 && p.front && p.energy < 0.72) sc += 1.4;
    return sc;
  };

  starters.sort((a, b) => offUrgency(b) - offUrgency(a));
  const cand = starters[0];
  if (!cand) return;

  const needsSub = isHalftime
    || cand.energy <= habitCfg.energyGate
    || (cand.book > 0 && cand.energy <= habitCfg.cardGate)
    || (diff < 0 && min >= habitCfg.firstMin + 4)
    || (prof.subHabit === 'early_impact' && diff === 0 && min >= 58 && cand.energy <= 0.76);
  if (!needsSub) return;

  const weakFlank = scoutWeakOppFlank(w, side, prof.level);
  const wantFastWinger = Boolean(weakFlank && diff <= 0);
  const wantAttacker = diff < 0 || (diff === 0 && prof.riskAppetite >= 0.60 && min >= 62);
  const wantDefender = diff > 0 && min >= 70 && (prof.riskAppetite <= 0.55 || prof.philosophy === 'bus');

  const benchScore = b => {
    const posStr = String(b.primaryPos || '');
    const isAtk = /锋|边|翼|前腰/.test(posStr);
    const isWing = /边|翼/.test(posStr);
    const isDef = /卫|后腰/.test(posStr);
    const baseOvr = (b.attrs || []).slice(0, 11).reduce((x, y) => x + y, 0);
    const pace = b.attrs?.[0] ?? 6;
    let roleBonus = 0;
    if (wantAttacker && isAtk) roleBonus += prof.subHabit === 'gambler' ? 11 : 7;
    if (wantFastWinger && isWing) roleBonus += 4 + pace * 0.6;
    if (wantDefender && isDef) roleBonus += 8;
    // Like-for-like preference when not gambling
    if (prof.subHabit !== 'gambler') {
      if (cand.back && isDef) roleBonus += 4;
      if (cand.front && isAtk) roleBonus += 4;
    }
    return baseOvr + (b.energy ?? 1) * 14 + roleBonus + (b.formTier || 0) * 2.5;
  };

  availBench.sort((a, b) => benchScore(b) - benchScore(a));
  const sub = availBench[0];
  if (sub && queueSubFn(w, side, cand.slot, sub.uid)?.ok) {
    mem.lastSubMin = min;
  }
}

/**
 * Main live tick hook called from rules.mjs during open play.
 */
export function stepAiCoaches(w, deps) {
  observePitchForCoach(w);
  const aiSides = w.options?.aiSides;
  if (!aiSides) return;
  for (let side = 0; side < 2; side++) {
    if (!aiSides[side]) continue;
    evaluateAiTactics(w, side, false);
    evaluateAiShout(w, side, deps.applyShout, deps.canShout, deps.currentShoutWindow, false);
    evaluateAiSubs(w, side, deps.queueSubstitution, false);
  }
}

/**
 * Halftime locker-room hook called from resumeSecondHalf(w) BEFORE switching to half=2
 * so AI coaches get genuine halftime talks, halftime tactical tweaks, and urgent halftime subs!
 */
export function runAiCoachHalftime(w, deps) {
  const aiSides = w.options?.aiSides;
  if (!aiSides) return;
  const cb = ensureCoachState(w);
  for (let side = 0; side < 2; side++) {
    if (!aiSides[side]) continue;
    const mem = cb.side[side];
    if (mem.halfReviewed) continue;
    mem.halfReviewed = true;
    evaluateAiTactics(w, side, true);
    evaluateAiShout(w, side, deps.applyShout, deps.canShout, deps.currentShoutWindow, true);
    evaluateAiSubs(w, side, deps.queueSubstitution, true);
  }
}
