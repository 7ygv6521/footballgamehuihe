import { SPECIAL_MOVES_CATALOG, SPECIAL_TRIGGER_POLICY } from './config/special-moves.default.js';
import { PITCH } from './config/pitch.default.js';
import { playerAceSkill } from './ace-skills.js';

function ensureRuntime(state) {
  if (!state.specialMoveRuntime) {
    state.specialMoveRuntime = { mode: SPECIAL_TRIGGER_POLICY.mode, totalCount: 0, byPlayer: {} };
  }
  return state.specialMoveRuntime;
}

function activePolicy(state) {
  const mode = state?.specialMoveRuntime?.mode || SPECIAL_TRIGGER_POLICY.mode;
  return mode === 'official' ? SPECIAL_TRIGGER_POLICY.official : SPECIAL_TRIGGER_POLICY.preview;
}

function currentHalf(state, halftimeRound = 41) {
  return (state?.round || 1) >= halftimeRound ? 2 : 1;
}

function canPlayerTrigger(state, player, halftimeRound = 41) {
  const rt = ensureRuntime(state);
  const policy = activePolicy(state);
  if (rt.totalCount >= policy.maxPerMatch) return false;
  const pid = `${player.side}-${player.num}`;
  const rec = rt.byPlayer[pid];
  if (!rec) return true;
  if (policy.perHalfPerPlayer) {
    const half = currentHalf(state, halftimeRound);
    if ((rec.halfCounts?.[half] || 0) >= policy.perHalfPerPlayer) return false;
  }
  if (policy.minRoundGap && (state.round - (rec.lastRound ?? -99)) <= policy.minRoundGap) {
    return false;
  }
  return true;
}

function recordPlayerTrigger(state, player, moveId, halftimeRound = 41) {
  const rt = ensureRuntime(state);
  const pid = `${player.side}-${player.num}`;
  const half = currentHalf(state, halftimeRound);
  const prev = rt.byPlayer[pid] || { count: 0, lastRound: -99, halfCounts: { 1: 0, 2: 0 } };
  prev.count += 1;
  prev.lastRound = state.round;
  prev.lastMoveId = moveId;
  prev.halfCounts[half] = (prev.halfCounts[half] || 0) + 1;
  rt.byPlayer[pid] = prev;
  rt.totalCount += 1;
}

export function resetSpecialMoves(state) {
  state.specialMoveRuntime = { mode: SPECIAL_TRIGGER_POLICY.mode, totalCount: 0, byPlayer: {} };
}

export function tryTriggerShotSpecial(event, { state, playerPoint, isGoalkeeper, randomFor, halftimeRound = 41 }) {
  if (!event || event.v434Preparation || event.type !== 'shoot') return null;
  if (event.shotSpecialReward) return event.shotSpecialReward;
  const existing = (event.specialMoves || []).find(m => m.kind === 'shot');
  if (existing) {
    return {
      source: existing.id,
      sourceEvent: state.actionHistory.length + 1,
      policy: {
        shotOnTargetPoints: existing.shotOnTargetPoints,
        beatKeeperPoints: existing.beatKeeperPoints,
        shotBlockAttackMultiplier: existing.shotBlockAttackMultiplier,
        headerAttackMultiplier: 1.3,
      },
    };
  }
  const actor = event.actor;
  if (!actor || isGoalkeeper(actor)) return null;
  if (event.result?.restart?.kind === 'penalty') return null;
  if (event.result?.aerial?.mode === 'header') return null;

  const spec = SPECIAL_MOVES_CATALOG.S01;
  if (playerAceSkill(actor) !== spec.aceSkill) return null;
  if ((actor.currentStamina ?? 100) < spec.minStamina) return null;

  const pt = event.result?.aerial?.contactPoint || event.start || playerPoint(actor);
  const depth = event.side === 0 ? PITCH.width - pt.x : pt.x;
  if (depth < (spec.minDepth || 0) || depth > spec.maxDepth || depth <= 0) return null;
  if (!canPlayerTrigger(state, actor, halftimeRound)) return null;

  const policy = activePolicy(state);
  const roll = randomFor(`王牌重炮触发:${actor.side}-${actor.num}`, event);
  if (roll >= policy.shotProbability) return null;

  recordPlayerTrigger(state, actor, spec.id, halftimeRound);
  const entry = {
    id: spec.id,
    aceSkill: spec.aceSkill,
    name: spec.name,
    badge: spec.badge,
    kind: 'shot',
    side: actor.side,
    playerId: `${actor.side}-${actor.num}`,
    num: actor.num,
    displayName: actor.displayName || '',
    role: actor.role || '',
    color: spec.color,
    glow: spec.glow,
    shotOnTargetPoints: spec.shotOnTargetPoints,
    beatKeeperPoints: spec.beatKeeperPoints,
    shotBlockAttackMultiplier: spec.shotBlockAttackMultiplier,
    triggerRoll: Number(roll.toFixed(4)),
    succeeded: null,
  };
  event.specialMoves ??= [];
  event.specialMoves.push(entry);
  event.trace.specialMoves ??= [];
  event.trace.specialMoves.push(entry);
  event.aceTrigger = { id: spec.aceSkill, name: spec.name, side: actor.side, num: actor.num, player: actor.displayName || '' };

  const reward = {
    source: spec.id,
    sourceEvent: state.actionHistory.length + 1,
    policy: {
      shotOnTargetPoints: spec.shotOnTargetPoints,
      beatKeeperPoints: spec.beatKeeperPoints,
      shotBlockAttackMultiplier: spec.shotBlockAttackMultiplier,
      headerAttackMultiplier: 1.3,
    },
  };
  event.shotSpecialReward = reward;
  return reward;
}

export function tryTriggerSaveSpecial(event, keeper, { state, isGoalkeeper, randomFor, halftimeRound = 41 }) {
  if (!event || event.v434Preparation || event.type !== 'shoot' || !event.result?.onTarget) return null;
  if (!keeper || !isGoalkeeper(keeper) || keeper.side === event.side) return null;
  const existing = (event.specialMoves || []).find(m => m.kind === 'save');
  if (existing) return existing;

  const spec = SPECIAL_MOVES_CATALOG.S09;
  if (playerAceSkill(keeper) !== spec.aceSkill) return null;
  if ((keeper.currentStamina ?? 100) < spec.minStamina) return null;
  if (!canPlayerTrigger(state, keeper, halftimeRound)) return null;

  const policy = activePolicy(state);
  const shotSpecial = (event.specialMoves || []).find(m => m.kind === 'shot');
  const danger = event.result?.positionShotModel?.goalGivenOnTarget ?? 0;
  if (!shotSpecial && danger < policy.dangerThreshold) return null;

  const threshold = shotSpecial ? policy.saveVsSpecialProbability : policy.saveVsDangerProbability;
  const roll = randomFor(`门线神扑触发:${keeper.side}-${keeper.num}`, event);
  if (roll >= threshold) return null;

  recordPlayerTrigger(state, keeper, spec.id, halftimeRound);
  const entry = {
    id: spec.id,
    aceSkill: spec.aceSkill,
    name: spec.name,
    badge: spec.badge,
    kind: 'save',
    side: keeper.side,
    playerId: `${keeper.side}-${keeper.num}`,
    num: keeper.num,
    displayName: keeper.displayName || '',
    role: keeper.role || '门将',
    color: spec.color,
    glow: spec.glow,
    keeperSavePoints: spec.keeperSavePoints,
    catchBonus: spec.catchBonus,
    counteredShotId: shotSpecial ? shotSpecial.id : null,
    triggerRoll: Number(roll.toFixed(4)),
    succeeded: null,
  };
  event.specialMoves ??= [];
  event.specialMoves.push(entry);
  event.trace.specialMoves ??= [];
  event.trace.specialMoves.push(entry);
  if (shotSpecial) event.specialDuel = true;
  return entry;
}

export function finalizeSpecialMoveOutcome(event) {
  let moves = event?.specialMoves;
  if (!moves?.length) return;
  const outcome = event.result?.outcome || 'unknown';
  if (outcome !== 'goal' && outcome !== 'saved' && moves.some(m => m.kind === 'save')) {
    moves = moves.filter(m => m.kind !== 'save');
    event.specialMoves = moves;
    if (event.trace?.specialMoves) event.trace.specialMoves = event.trace.specialMoves.filter(m => m.kind !== 'save');
    if (!moves.length) { event.specialDuel = false; return; }
  }
  const shotMove = moves.find(m => m.kind === 'shot');
  const saveMove = moves.find(m => m.kind === 'save');
  event.specialDuel = !!(shotMove && saveMove);
  for (const m of moves) {
    if (m.kind === 'shot') m.succeeded = outcome === 'goal';
    else if (m.kind === 'save') m.succeeded = outcome === 'saved';
  }
  event.trace.specialMoveSummary = {
    duel: event.specialDuel,
    outcome,
    caught: !!event.result?.caught,
    moves: moves.map(m => ({
      id: m.id,
      name: m.name,
      kind: m.kind,
      side: m.side,
      playerId: m.playerId,
      succeeded: m.succeeded,
    })),
  };
}

export function formatSpecialMoveLog(event) {
  const moves = event?.specialMoves;
  if (!moves?.length) return null;
  const shotMove = moves.find(m => m.kind === 'shot');
  const saveMove = moves.find(m => m.kind === 'save');
  const outcome = event.result?.outcome;
  const labelOf = m => `${m.side === 0 ? '我方' : '对手'}${m.num}号${m.displayName || m.role}`;
  if (shotMove && saveMove) {
    const res = outcome === 'goal'
      ? `${shotMove.name}拼点轰破十指关！`
      : event.result?.caught
        ? `${saveMove.name}正面硬接没收重炮！`
        : `${saveMove.name}拼点神扑挡出底线/禁区！`;
    return `⚡ 必杀拼点：${labelOf(shotMove)}「${shotMove.name}」 VS ${labelOf(saveMove)}「${saveMove.name}」 → ${res}`;
  }
  if (shotMove) {
    const res = outcome === 'goal'
      ? '轰入球网！'
      : outcome === 'saved'
        ? '被门将扑出'
        : outcome === 'blocked'
          ? '被后卫奋勇封堵'
          : '擦柱偏出';
    return `🔥 必杀射门：${labelOf(shotMove)}发动「${shotMove.name}」 → ${res}`;
  }
  if (saveMove) {
    const res = outcome === 'saved'
      ? (event.result?.caught ? '单掌神扑稳稳摘下！' : '极限飞身扑救化险为夷！')
      : '未能阻止皮球入网';
    return `🛡️ 门将必杀：${labelOf(saveMove)}发动「${saveMove.name}」 → ${res}`;
  }
  return null;
}
