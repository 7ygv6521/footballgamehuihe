// Mental attribute (精神 1..10) -> 5-tier Form/State (状态 -2..+2) -> Execution Rating Multiplier.
// ARCHITECTURAL INVARIANT: Form NEVER enters decision-model.js or team-duties.js.
// It ONLY scales execution capability (effectiveRating & execution dice), affecting success rate, never intent.

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export const FORM_LEVELS = Object.freeze([-2, -1, 0, 1, 2]);
export const FORM_STEP_EFFECT = 0.06; // -12%, -6%, 0%, +6%, +12% execution rating modifier

export const FORM_META = Object.freeze({
  '-2': Object.freeze({ tier: -2, arrow: '↓↓', short: '↓↓极差', label: '极差 (−2 · 执行−12%)', tone: 'bad2' }),
  '-1': Object.freeze({ tier: -1, arrow: '↓', short: '↓低迷', label: '低迷 (−1 · 执行−6%)', tone: 'bad1' }),
  '0': Object.freeze({ tier: 0, arrow: '→', short: '→正常', label: '正常 (0 · 执行±0%)', tone: 'neutral' }),
  '1': Object.freeze({ tier: 1, arrow: '↑', short: '↑良好', label: '良好 (+1 · 执行+6%)', tone: 'good1' }),
  '2': Object.freeze({ tier: 2, arrow: '↑↑', short: '↑↑火热', label: '火热 (+2 · 执行+12%)', tone: 'good2' }),
});

export function getFormMeta(tier = 0) {
  const t = clamp(Math.round(Number(tier) || 0), -2, 2);
  return FORM_META[String(t)];
}

export function formMultiplier(player) {
  const t = clamp(Math.round(Number(player?.formTier) || 0), -2, 2);
  return 1 + t * (globalThis.trialStep??FORM_STEP_EFFECT);
}

// High mental (8..10) acts as a psychological shield against adversity;
// low mental (1..4) collapses quickly when trailing, on a losing streak, or frustrated.
export function mentalDropProbability(mental = 5, severity = 1.0) {
  const m = clamp(Number(mental) || 5, 1, 10);
  const resilience = (m - 1) / 9; // 0.0 at mental 1 -> 1.0 at mental 10
  return clamp(severity * (0.88 - 0.78 * resilience), 0.04, 0.94);
}

export function mentalBoostProbability(mental = 5, baseBoost = 0.42) {
  const m = clamp(Number(mental) || 5, 1, 10);
  return clamp(baseBoost + (m - 5) * 0.04, 0.18, 0.85);
}

export function shiftPlayerForm(player, delta, reason = '') {
  if (!player || !delta) return false;
  const prev = clamp(Math.round(Number(player.formTier) || 0), -2, 2);
  const next = clamp(prev + delta, -2, 2);
  if (next === prev) return false;
  player.formTier = next;
  if (reason) player.formReason = reason;
  return true;
}

// Apply pre-match external context (e.g. losing streak 连败阴影 or winning streak 连胜高昂).
export function applyPreMatchContext(players, context = 'normal', nextRand = Math.random) {
  for (const p of players) {
    p.formTier = 0;
    p.frustrationCount = 0;
    p.formReason = '平稳开局';
    if (context === 'losing_streak') {
      const m = p.mental ?? 5;
      const p1 = mentalDropProbability(m, 1.15);
      if (nextRand() < p1) {
        const severe = m <= 4 && nextRand() < mentalDropProbability(m, 0.85);
        p.formTier = severe ? -2 : -1;
        p.formReason = severe ? '连败崩盘' : '连败低迷';
      } else {
        p.formReason = '大心脏抗压';
      }
    } else if (context === 'winning_streak') {
      if (nextRand() < mentalBoostProbability(p.mental ?? 5, 0.55)) {
        p.formTier = 1;
        p.formReason = '连胜自信';
      }
    }
  }
}

// Settle in-match psychological shocks after an event's outcome is already finalized.
export function updateFormAfterEvent(event, teams, score, nextRand = Math.random) {
  if (!event || event.type === 'preparation') return [];
  const changes = [];
  const { side, type, result, actor } = event;

  // 1. Goal scored / conceded: major psychological shock
  if (type === 'shoot' && result?.outcome === 'goal') {
    const scoringSide = side;
    const concedingSide = 1 - side;
    const deficit = Math.max(0, (score?.[scoringSide] || 0) - (score?.[concedingSide] || 0));

    // Scorer & scoring teammates get morale lift
    if (actor && shiftPlayerForm(actor, 1, '破门提振')) {
      actor.frustrationCount = 0;
      changes.push({ player: actor, delta: 1, reason: '破门提振' });
    }
    for (const mate of teams[scoringSide] || []) {
      if (mate === actor) continue;
      const recoverBias = (mate.formTier || 0) < 0 ? 0.25 : 0;
      if (nextRand() < mentalBoostProbability(mate.mental, 0.30 + recoverBias)) {
        if (shiftPlayerForm(mate, 1, '进球鼓舞')) {
          mate.frustrationCount = 0;
          changes.push({ player: mate, delta: 1, reason: '进球鼓舞' });
        }
      }
    }

    // Conceding team checks mental resilience (harsher when falling behind!)
    const severity = deficit >= 2 ? 1.22 : deficit === 1 ? 1.0 : 0.65;
    const label = deficit >= 2 ? '大比分落后受挫' : deficit === 1 ? '比分落后急躁' : '丢球动摇';
    for (const defender of teams[concedingSide] || []) {
      const prob = mentalDropProbability(defender.mental, severity);
      if (nextRand() < prob) {
        if (shiftPlayerForm(defender, -1, label)) {
          changes.push({ player: defender, delta: -1, reason: label });
        }
      }
    }
    return changes;
  }

  // 2. Individual repeated frustration vs clutch execution moments
  const checkFrustration = (p, reason) => {
    if (!p) return;
    p.frustrationCount = (p.frustrationCount || 0) + 1;
    if (p.frustrationCount >= 2) {
      p.frustrationCount = 0;
      if (nextRand() < mentalDropProbability(p.mental, 0.85)) {
        if (shiftPlayerForm(p, -1, reason)) changes.push({ player: p, delta: -1, reason });
      }
    }
  };
  const checkClutchBoost = (p, reason, baseChance = 0.26) => {
    if (!p) return;
    p.frustrationCount = 0;
    const bonus = (p.formTier || 0) < 0 ? 0.22 : 0;
    if (nextRand() < clamp(baseChance + bonus, 0.1, 0.65)) {
      if (shiftPlayerForm(p, 1, reason)) changes.push({ player: p, delta: 1, reason });
    }
  };

  if (type === 'carry' && result?.outcome === 'tackled') {
    checkFrustration(actor, '连续被断急躁');
    checkClutchBoost(result.turnoverPlayer, '关键抢断提振', 0.24);
  } else if (type === 'duel') {
    const carrier = result?.carrier || actor;
    if (result?.outcome === 'won') {
      checkFrustration(carrier, '突破受挫');
      checkClutchBoost(result.turnoverPlayer || result.challenger, '单防赢球提振', 0.24);
    } else if (result?.outcome === 'beaten') {
      checkClutchBoost(carrier, '过人得手自信', 0.22);
    }
  } else if (type === 'pass' && result?.outcome === 'intercept') {
    checkFrustration(actor, '传球被断受挫');
    checkClutchBoost(result.intercepter, '精准拦截提振', 0.20);
  } else if (type === 'shoot') {
    if (result?.outcome === 'saved') {
      const keeper = (teams[1 - side] || []).find((p) => p.role?.includes('门将'));
      checkClutchBoost(keeper, '神勇扑救提振', 0.34);
    } else if (result?.outcome === 'high' || result?.outcome === 'wide') {
      checkFrustration(actor, '错失射门急躁');
    }
  }

  return changes;
}

// Halftime locker-room composure: high-mental veterans (精神 >= 7) shake off negative form (+1 toward 0).
export function applyHalftimeComposure(teams) {
  for (const team of teams) {
    for (const p of team) {
      p.frustrationCount = 0;
      if ((p.formTier || 0) < 0 && (p.mental ?? 5) >= 7) {
        shiftPlayerForm(p, 1, '中场平复心态');
      }
    }
  }
}
