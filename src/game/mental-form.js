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
  return 1 + t * FORM_STEP_EFFECT;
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

// Match events are settled once in match-form.js.

// Halftime locker-room composure: high-mental veterans (精神 >= 7) shake off negative form (+1 toward 0).
export function applyHalftimeComposure(teams) {
  for (const team of teams) {
    for (const p of team) {
      p.frustrationCount = 0;
      if ((p.formTier || 0) < 0 && (p.mental ?? 5) >= 7) {
        shiftPlayerForm(p, 1, '中场平复心态');
      } else if (p.halfTalk && (p.formTier||0)<=0 && p.halfTalk.draw<Math.max(0,(p.halfTalk.relation-35+(p.mental??5)*3)/250)) {
        shiftPlayerForm(p, 1, '中场鼓励');
      }
    }
  }
}
