import {getFormMeta, shiftPlayerForm} from '../mental-form.js';
import {minute} from './policy.js';
import {relativeLane} from '../coach-influence.js';

const cleanText = v => String(v ?? '').replaceAll('<', '‹').replaceAll('>', '›');
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

const ORDER_LABELS = {
  attack: '高位压迫',
  wing: '边路进攻',
  defend: '低位固守',
  possession: '控球渗透',
  counter: '防守反击',
};
const LANE_LABELS = {
  left: '左路',
  right: '右路',
  center: '中路',
  balanced: '平衡',
};

const WINDOW_LABELS = {
  setup: '赛前喊话',
  h1: '上半场喊话',
  half: '中场训话',
  h2: '下半场喊话',
};

function readAttr(player, key, idx) {
  if (player && Number.isFinite(player[key])) return Number(player[key]);
  if (Array.isArray(player?.attributes) && Number.isFinite(player.attributes[idx])) {
    return Number(player.attributes[idx]);
  }
  return 5;
}

export function extractPlayerTraits(player, context = {}) {
  const prefs = player?.preferences || {};
  const isGk = Boolean(
    player?.role?.includes('门将') ||
    player?.primaryPos?.includes('门将') ||
    (Array.isArray(player?.attributes) && player.attributes[11] >= 6 && player.attributes[6] <= 3)
  );

  const axisCandidates = [
    ['xWidth', Number(prefs.xWidth) || 0, '内收肋部', '抱紧边线'],
    ['xRun', Number(prefs.xRun) || 0, '留守保护', '前插冲刺'],
    ['xBall', Number(prefs.xBall) || 0, '一脚出球', '粘球盘带'],
    ['xFinish', Number(prefs.xFinish) || 0, '无私做球', '果断攻门'],
    ['xRisk', Number(prefs.xRisk) || 0, '稳妥出球', '冒险直塞'],
    ['xDefense', Number(prefs.xDefense) || 0, '', '高位逼抢'],
    ['xTough', Number(prefs.xTough) || 0, '', '凶狠贴抢'],
  ];

  const styleTags = [];
  const rankedAxes = axisCandidates
    .map(([key, val, neg, pos]) => ({key, val, label: val < 0 ? neg : val > 0 ? pos : ''}))
    .filter(item => item.label)
    .sort((a, b) => Math.abs(b.val) - Math.abs(a.val));

  for (const item of rankedAxes) {
    if (!styleTags.includes(item.label)) styleTags.push(item.label);
    if (styleTags.length >= 2) break;
  }

  if (styleTags.length < 2) {
    const attrFill = isGk
      ? [
          readAttr(player, 'goalkeeping', 11) >= 8 ? '门线稳健' : '',
          readAttr(player, 'passing', 3) >= 7 ? '出球门将' : '',
        ]
      : [
          readAttr(player, 'running', 0) >= 8 ? '速度冲击' : '',
          readAttr(player, 'shooting', 6) >= 8 ? '重炮射门' : '',
          readAttr(player, 'passing', 3) >= 8 ? '精准传球' : '',
          readAttr(player, 'dribbling', 5) >= 8 ? '脚下突破' : '',
          readAttr(player, 'pressing', 7) >= 8 ? '拦截扫荡' : '',
          readAttr(player, 'heading', 10) >= 8 ? '高空争顶' : '',
          readAttr(player, 'stamina', 2) >= 9 ? '铁肺体能' : '',
        ];
    for (const label of attrFill) {
      if (label && !styleTags.includes(label)) styleTags.push(label);
      if (styleTags.length >= 2) break;
    }
  }
  if (!styleTags.length) styleTags.push('均衡工兵');

  const mindsetTags = [];
  const xObey = Math.round(Number(prefs.xObey) || 0);
  if (xObey >= 2) mindsetTags.push('铁律服从');
  else if (xObey === 1) mindsetTags.push('听从布置');
  else if (xObey === -1) mindsetTags.push('偏爱自主');
  else if (xObey <= -2) mindsetTags.push('我行我素');

  const mental = Math.round(readAttr(player, 'mental', 9));
  if (mental >= 8) mindsetTags.push('大心脏');
  else if (mental <= 4) mindsetTags.push('顺风型');

  const mergedCtx = {...(player?.careerContext || {}), ...(context || {})};
  const contextTags = [];
  if (mergedCtx.promise === 'active') contextTags.push('有约在身');
  else if (mergedCtx.promise === 'benched_final') contextTags.push('承诺待兑现');
  else if (mergedCtx.promise === 'rest') contextTags.push('医嘱轮休');
  if (mergedCtx.formerClub) contextTags.push('反戈旧主');
  if (mergedCtx.focus) contextTags.push('重点培养');
  if (mergedCtx.pressBacked) contextTags.push('主帅力挺');

  const allTags = [...styleTags, ...mindsetTags];
  const baseText = allTags.slice(0, 3).join(' · ');
  const summaryText = cleanText(
    contextTags.length ? `${baseText}｜${contextTags.join('·')}` : baseText
  );

  return {styleTags, mindsetTags, contextTags, allTags, summaryText};
}

export function currentMatchMetrics(game) {
  const s = game?.state || {};
  const shots = [0, 0];
  const onTarget = [0, 0];
  const passes = [0, 0];
  const passOk = [0, 0];
  for (const e of s.actionHistory || []) {
    const side = e?.side;
    if (side !== 0 && side !== 1) continue;
    if (e.action === 'shoot') {
      shots[side]++;
      if (e.result?.shotAccuracy === 'on_target' || ['goal', 'saved'].includes(e.result?.outcome)) {
        onTarget[side]++;
      }
    } else if (e.action === 'pass') {
      passes[side]++;
      if (e.passControl?.actualOwner && !e.passControl?.initialReceptionFailed) {
        passOk[side]++;
      }
    }
  }
  const round = s.round || 1;
  return {
    round,
    minute: Math.round(minute(round)),
    score: [...(s.score || [0, 0])],
    shots,
    onTarget,
    passes,
    passOk,
  };
}

export function ensureCoachLedger(game) {
  const s = game.state;
  if (!s.coachLedger) {
    s.coachLedger = {
      initial: {
        formation: s.formationIndex || 0,
        order: s.coachOrders?.[0] || 'possession',
        lane: s.focusLane?.[0] || 'balanced',
      },
      shoutsUsed: {setup: false, h1: false, half: false, h2: false},
      lastShoutFeedback: '',
      disciplineBoost: {untilRound: 0, bonus: 0},
      agitateRiskUntilRound: 0,
      snapshots: [],
      highlights: [],
      lastCalloutRound: -5,
      subbedInRounds: {},
      motivatedNums: {},
    };
  }
  return s.coachLedger;
}

export function recordCoachMove(game, kind, detail, meta = {}) {
  const ledger = ensureCoachLedger(game);
  const snap = {
    kind,
    detail: cleanText(detail),
    ...currentMatchMetrics(game),
    ...meta,
  };
  const last = ledger.snapshots.at(-1);
  if (
    game.state.phase === 'setup' &&
    last &&
    last.round === snap.round &&
    last.kind === snap.kind
  ) {
    ledger.snapshots[ledger.snapshots.length - 1] = snap;
  } else {
    ledger.snapshots.push(snap);
    if (ledger.snapshots.length > 40) ledger.snapshots.shift();
  }
  return snap;
}

export function currentShoutWindow(state) {
  if (!state) return null;
  if (state.phase === 'setup') return 'setup';
  if (state.phase === 'halftime') return 'half';
  if (['tactics', 'autoWait', 'resolving'].includes(state.phase)) {
    return (state.round || 1) <= 40 ? 'h1' : 'h2';
  }
  return null;
}

export function getShoutWindowLabel(win) {
  return WINDOW_LABELS[win] || '';
}

export function canShoutInWindow(game) {
  const win = currentShoutWindow(game?.state);
  if (!win) return false;
  const ledger = ensureCoachLedger(game);
  return !ledger.shoutsUsed[win];
}

export function applyCoachShout(game, mode, targetNum = null, rng = Math.random) {
  const s = game.state;
  const win = currentShoutWindow(s);
  const ledger = ensureCoachLedger(game);
  if (!win || ledger.shoutsUsed[win]) {
    return {ok: false, summary: '当前阶段已使用过喊话'};
  }
  const prestige = s.managerTraits?.[0]?.prestige ?? 40;
  const now = s.round || 1;
  const team = game.teams?.[0] || [];
  let summary = '';
  let targetPlayer = null;

  if (mode === 'attack') {
    const candidates = team.filter(
      p => !p.sentOff && ((p.mental ?? 5) >= 6 || /锋|翼|腰/.test(p.role || ''))
    );
    const picked = [];
    const chance = clamp(0.42 + Math.min(0.22, (prestige - 30) / 300), 0.35, 0.75);
    for (const p of candidates) {
      if (picked.length >= 3) break;
      if (rng() < chance) {
        const ok = shiftPlayerForm(p, 1, win === 'half' ? '中场激将' : '主帅激将');
        if (ok) {
          p.formUntil = now + 28;
          ledger.motivatedNums[p.num] = {round: now, delta: 1, mode: 'attack'};
          picked.push(`${p.num}号${p.displayName || ''}`);
        }
      }
    }
    ledger.agitateRiskUntilRound = now + 25;
    summary = picked.length
      ? `${WINDOW_LABELS[win]}·激将压上：${picked.join('、')}状态↑（留意先丢球时低精神球员波动）`
      : `${WINDOW_LABELS[win]}·激将压上：全队情绪调动一般（留意先丢球时低精神球员波动）`;
  } else if (mode === 'calm') {
    const negs = team.filter(p => !p.sentOff && (p.formTier || 0) < 0);
    const fragile = team.filter(
      p => !p.sentOff && (p.mental ?? 5) <= 4 && (p.formTier || 0) === 0
    );
    const pool = [...negs, ...fragile.slice(0, 1)];
    const lifted = [];
    const chance = clamp(0.58 + Math.min(0.25, (prestige - 30) / 250), 0.45, 0.88);
    for (const p of pool) {
      p.frustrationCount = 0;
      if (rng() < chance) {
        if (shiftPlayerForm(p, 1, '主帅稳心减压')) {
          p.formUntil = (p.formTier || 0) ? now + 28 : 0;
          lifted.push(`${p.num}号${p.displayName || ''}`);
        }
      }
    }
    if (!lifted.length) {
      const calmPick = team
        .filter(p => !p.sentOff && (p.formTier || 0) === 0)
        .sort((a, b) => (a.currentStamina ?? 100) - (b.currentStamina ?? 100))[0];
      if (calmPick && shiftPlayerForm(calmPick, 1, '主帅鼓劲稳住')) {
        calmPick.formUntil = now + 24;
        lifted.push(`${calmPick.num}号${calmPick.displayName || ''}`);
      }
    }
    summary = lifted.length
      ? `${WINDOW_LABELS[win]}·稳住心态：${lifted.join('、')}状态回升↑`
      : `${WINDOW_LABELS[win]}·稳住心态：全队情绪已稳妥`;
  } else if (mode === 'discipline') {
    const untilRound = win === 'setup' ? 34 : win === 'half' ? 74 : now + 26;
    ledger.disciplineBoost = {untilRound, bonus: 0.16};
    summary = `${WINDOW_LABELS[win]}·紧抓纪律：至第${untilRound}回合全队响应战术概率+16%`;
  } else if (mode === 'player') {
    const num = Number(targetNum);
    targetPlayer =
      team.find(p => !p.sentOff && p.num === num) ||
      (s.selectedPlayer?.side === 0 && !s.selectedPlayer.sentOff ? s.selectedPlayer : null) ||
      team.find(p => !p.sentOff && /锋/.test(p.role || '')) ||
      team.find(p => !p.sentOff);
    if (!targetPlayer) return {ok: false, summary: '没有可激励的场上球员'};
    const rel = targetPlayer.halfTalk?.relation ?? 50;
    const obey = targetPlayer.preferences?.xObey ?? 0;
    const m = targetPlayer.mental ?? 5;
    const pName = `${targetPlayer.num}号${targetPlayer.displayName || ''}`;
    if (rel <= 35 && obey <= -1 && rng() < 0.42) {
      const dropped = shiftPlayerForm(targetPlayer, -1, '抵触点名敲打');
      if (dropped) targetPlayer.formUntil = now + 24;
      ledger.motivatedNums[targetPlayer.num] = {
        round: now,
        delta: dropped ? -1 : 0,
        mode: 'player',
      };
      summary = dropped
        ? `${WINDOW_LABELS[win]}·点名${pName}：对方心有抵触，状态反而↓`
        : `${WINDOW_LABELS[win]}·点名${pName}：对方情绪已见底，勉强听过`;
    } else {
      const liftChance = clamp(
        0.52 + (rel - 50) * 0.008 + (prestige - 30) / 350 + (m - 5) * 0.03,
        0.28,
        0.92
      );
      if (rng() < liftChance) {
        const lifted = shiftPlayerForm(targetPlayer, 1, '受主帅点将激励');
        if (lifted) targetPlayer.formUntil = now + 32;
        ledger.motivatedNums[targetPlayer.num] = {
          round: now,
          delta: lifted ? 1 : 0,
          mode: 'player',
        };
        summary = lifted
          ? `${WINDOW_LABELS[win]}·点名${pName}：战意拉满，状态升至${getFormMeta(targetPlayer.formTier).short}`
          : `${WINDOW_LABELS[win]}·点名${pName}：已是满档↑↑火热，继续保持信心`;
      } else {
        targetPlayer.formReason = '听取主帅叮嘱';
        ledger.motivatedNums[targetPlayer.num] = {round: now, delta: 0, mode: 'player'};
        summary = `${WINDOW_LABELS[win]}·点名${pName}：点头领命，状态暂维持${getFormMeta(targetPlayer.formTier || 0).short}`;
      }
    }
  } else {
    return {ok: false, summary: '未知喊话类型'};
  }

  summary = cleanText(summary);
  ledger.shoutsUsed[win] = true;
  ledger.lastShoutFeedback = summary;
  s.shoutSerial = (s.shoutSerial || 0) + 1;
  recordCoachMove(game, 'shout', summary, {mode, targetNum: targetPlayer?.num ?? null});
  return {ok: true, summary, window: win};
}

export function isImmediateLineupPhase(state) {
  if (!state) return false;
  return (
    state.phase === 'setup' ||
    state.phase === 'halftime' ||
    (state.rules?.ballState === 'dead' && !state.event && state.phase !== 'resolving')
  );
}

function sortedField(game) {
  return (game.teams?.[0] || [])
    .slice()
    .sort((a, b) => (a.formationSlot ?? 99) - (b.formationSlot ?? 99));
}

function allHumanPlayers(game) {
  return [...(game.teams?.[0] || []), ...(game.benches?.[0] || [])];
}

function isGkPlayer(p) {
  return Boolean(p?.role?.includes('门将'));
}

function describePending(game, plan, presets) {
  const liveField = sortedField(game);
  const liveNums = liveField.map(p => p.num);
  const parts = [];
  if (plan.formationIndex !== game.state.formationIndex) {
    parts.push(`变阵 ${presets?.[plan.formationIndex]?.name || ''}`);
  }
  const subIns = plan.slotOrder.filter(n => !liveNums.includes(n));
  const subOuts = liveNums.filter(n => !plan.slotOrder.includes(n));
  if (subIns.length) {
    for (let i = 0; i < subIns.length; i++) {
      parts.push(`${subIns[i]}号换下${subOuts[i]}号`);
    }
  } else if (plan.slotOrder.some((n, i) => n !== liveNums[i])) {
    parts.push('调整场上站位');
  }
  return parts.join(' · ');
}

function ensurePendingSeed(game) {
  const s = game.state;
  if (!s.pendingHumanPlan) {
    s.pendingHumanPlan = {
      formationIndex: s.formationIndex || 0,
      slotOrder: sortedField(game).map(p => p.num),
      summary: '',
    };
  }
  return s.pendingHumanPlan;
}

export function getLineupPreview(game, presets) {
  const s = game.state;
  const plan = s.pendingHumanPlan;
  const all = allHumanPlayers(game);
  const byNum = new Map(all.map(p => [p.num, p]));
  const liveNums = new Set((game.teams?.[0] || []).map(p => p.num));
  if (!plan) {
    const field = sortedField(game).map((p, slot) => ({
      slot,
      player: p,
      pendingIn: false,
      pendingOut: false,
    }));
    const bench = (game.benches?.[0] || []).map((p, index) => ({
      index,
      player: p,
      pendingIn: false,
      pendingOut: false,
    }));
    return {
      formationIndex: s.formationIndex || 0,
      field,
      bench,
      pending: false,
      pendingSubs: 0,
      summary: '',
    };
  }
  const stagedSet = new Set(plan.slotOrder);
  const field = plan.slotOrder.map((num, slot) => {
    const player = byNum.get(num);
    return {
      slot,
      player,
      pendingIn: player ? !liveNums.has(player.num) : false,
      pendingOut: false,
    };
  }).filter(x => x.player);
  const bench = all
    .filter(p => !stagedSet.has(p.num))
    .map((player, index) => ({
      index,
      player,
      pendingIn: false,
      pendingOut: liveNums.has(player.num),
    }));
  const pendingSubs = plan.slotOrder.filter(n => !liveNums.has(n)).length;
  const summary = describePending(game, plan, presets);
  return {
    formationIndex: plan.formationIndex,
    field,
    bench,
    pending: Boolean(summary),
    pendingSubs,
    summary,
  };
}

export function clearPendingHumanPlan(game) {
  if (game?.state) game.state.pendingHumanPlan = null;
}

export function stageFormationChange(game, index, presets, applyImmediate) {
  const s = game.state;
  if (!Number.isInteger(index) || !presets?.[index]) {
    return {ok: false, reason: '阵型无效'};
  }
  if (isImmediateLineupPhase(s)) {
    applyImmediate(index);
    s.pendingHumanPlan = null;
    if (s.phase !== 'setup') {
      recordCoachMove(game, 'formation', `变阵 ${presets[index].name}`);
    }
    s.shoutSerial = (s.shoutSerial || 0) + 1;
    return {ok: true, immediate: true, summary: `已切换为 ${presets[index].name}`};
  }
  const plan = ensurePendingSeed(game);
  plan.formationIndex = index;
  const summary = describePending(game, plan, presets);
  if (!summary) {
    s.pendingHumanPlan = null;
    return {ok: true, immediate: false, summary: '已恢复当前阵型与站位'};
  }
  plan.summary = cleanText(summary);
  return {ok: true, immediate: false, summary: plan.summary};
}

export function stagePlayerExchange(game, refA, refB, presets, {swapWithBench, applyFormation, addLog}) {
  const s = game.state;
  if (!refA || !refB) return {ok: false, reason: '无效球员'};
  const immediate = isImmediateLineupPhase(s);
  if (immediate) {
    const fieldPlayers = game.teams[0];
    const at = slot => fieldPlayers.find((p, i) => (p.formationSlot ?? i) === slot);
    const pickPlayer = ref =>
      ref.kind === 'field' ? at(ref.index) : ref.kind === 'bench' ? game.benches[0]?.[ref.index] : null;
    const first = pickPlayer(refA);
    const second = pickPlayer(refB);
    if (!first || !second || first === second) return {ok: false, reason: '球员冲突'};
    if (refA.kind === refB.kind) {
      if (refA.kind !== 'field' || refA.index === 0 || refB.index === 0) {
        return {ok: false, reason: '门将位置固定'};
      }
      first.formationSlot = refB.index;
      second.formationSlot = refA.index;
      applyFormation(s.formationIndex);
      if (s.phase !== 'setup') {
        recordCoachMove(game, 'swap', `${first.num}号与${second.num}号互换位置`);
      }
      return {ok: true, immediate: true, summary: `${first.num}号与${second.num}号已换位`};
    }
    if (isGkPlayer(first) !== isGkPlayer(second)) {
      return {ok: false, reason: '替补门将只能替换门将'};
    }
    const fieldRef = refA.kind === 'field' ? refA : refB;
    const benchRef = refA.kind === 'bench' ? refA : refB;
    const outP = at(fieldRef.index);
    const inP = game.benches[0]?.[benchRef.index];
    const ok = swapWithBench(0, benchRef.index, fieldPlayers.indexOf(outP), {
      preMatch: s.phase === 'setup',
    });
    if (!ok) return {ok: false, reason: '换人失败（请检查剩余换人名额）'};
    if (s.phase === 'setup') {
      applyFormation(s.formationIndex);
    } else if (inP) {
      const ledger = ensureCoachLedger(game);
      ledger.subbedInRounds[inP.num] = s.round || 1;
      recordCoachMove(game, 'sub', `${inP.num}号${inP.displayName || ''}换下${outP.num}号${outP.displayName || ''}`, {
        inNum: inP.num,
        outNum: outP.num,
      });
    }
    s.pendingHumanPlan = null;
    s.shoutSerial = (s.shoutSerial || 0) + 1;
    return {
      ok: true,
      immediate: true,
      summary: `${inP.num}号${inP.displayName || ''}换下${outP.num}号${outP.displayName || ''}`,
    };
  }

  // Deferred live queue: applies automatically at the next dead ball
  const preview = getLineupPreview(game, presets);
  const plan = ensurePendingSeed(game);
  const entryA = refA.kind === 'field' ? preview.field[refA.index] : preview.bench[refA.index];
  const entryB = refB.kind === 'field' ? preview.field[refB.index] : preview.bench[refB.index];
  const pA = entryA?.player;
  const pB = entryB?.player;
  if (!pA || !pB || pA === pB || pA.sentOff || pB.sentOff) {
    return {ok: false, reason: '球员不可调整'};
  }
  const nextOrder = plan.slotOrder.slice();
  if (refA.kind === 'field' && refB.kind === 'field') {
    if (refA.index === 0 || refB.index === 0) return {ok: false, reason: '门将位置固定'};
    const tmp = nextOrder[refA.index];
    nextOrder[refA.index] = nextOrder[refB.index];
    nextOrder[refB.index] = tmp;
  } else if (refA.kind !== refB.kind) {
    if (isGkPlayer(pA) !== isGkPlayer(pB)) {
      return {ok: false, reason: '替补门将只能替换门将'};
    }
    const fIdx = refA.kind === 'field' ? refA.index : refB.index;
    const subP = refA.kind === 'bench' ? pA : pB;
    nextOrder[fIdx] = subP.num;
  } else {
    return {ok: false, reason: '不能互换两名替补'};
  }
  const liveNums = new Set((game.teams?.[0] || []).map(p => p.num));
  const queuedSubs = nextOrder.filter(n => !liveNums.has(n)).length;
  const subsLeft = Math.max(0, 5 - (s.subsUsed?.[0] || 0));
  if (queuedSubs > subsLeft) {
    return {ok: false, reason: `剩余换人名额仅 ${subsLeft} 个`};
  }
  plan.slotOrder = nextOrder;
  const summary = describePending(game, plan, presets);
  if (!summary) {
    s.pendingHumanPlan = null;
    return {ok: true, immediate: false, summary: '已撤回至当前场上阵容'};
  }
  plan.summary = cleanText(summary);
  if (addLog) addLog(`[临场挂起] 下次死球自动生效：${plan.summary}`);
  return {ok: true, immediate: false, summary: plan.summary};
}

export function commitPendingHumanPlan(game, {swapWithBench, applyFormation, addLog, presets}) {
  const s = game?.state;
  const plan = s?.pendingHumanPlan;
  if (!plan) return false;
  const liveField = sortedField(game);
  const liveNums = liveField.map(p => p.num);
  const summary = describePending(game, plan, presets);
  if (!summary) {
    s.pendingHumanPlan = null;
    return false;
  }

  const ledger = ensureCoachLedger(game);
  const targetSet = new Set(plan.slotOrder);
  const outs = game.teams[0].filter(p => !targetSet.has(p.num) && !p.sentOff);
  const ins = plan.slotOrder.filter(num => !liveNums.includes(num));

  for (const outP of outs) {
    const wantGk = isGkPlayer(outP);
    const inIdx = ins.findIndex(num => {
      const bp = game.benches[0].find(b => b.num === num);
      return bp && isGkPlayer(bp) === wantGk;
    });
    if (inIdx < 0) continue;
    const inNum = ins.splice(inIdx, 1)[0];
    const bIdx = game.benches[0].findIndex(b => b.num === inNum);
    const fIdx = game.teams[0].indexOf(outP);
    if (bIdx >= 0 && fIdx >= 0 && swapWithBench(0, bIdx, fIdx, {quiet: true})) {
      ledger.subbedInRounds[inNum] = s.round || 1;
    }
  }

  for (let slot = 0; slot < plan.slotOrder.length; slot++) {
    const p = game.teams[0].find(q => q.num === plan.slotOrder[slot]);
    if (p) p.formationSlot = slot;
  }
  if (presets?.[plan.formationIndex]) {
    applyFormation(plan.formationIndex);
  }
  s.pendingHumanPlan = null;
  s.shoutSerial = (s.shoutSerial || 0) + 1;
  const msg = cleanText(summary);
  recordCoachMove(game, 'live_adjust', msg);
  if (addLog) addLog(`[临场变招] 趁死球完成调整：${msg}`);
  return true;
}

export function detectCausalCallout(game, event, scoredSide, getResponse) {
  const s = game?.state;
  if (!event || s?.wholeFlowRehearsal) return null;
  const ledger = ensureCoachLedger(game);
  const now = s.round || 1;
  const isMyGoal = scoredSide === 0;
  if (!isMyGoal && now - (ledger.lastCalloutRound ?? -5) < 3) return null;

  const actor = event.actor;
  const r = event.result || {};
  const tackleWinner = event.v437TackleResult?.winner;
  const intercepter = r.intercepter;

  let subject = null;
  let kind = '';
  if (isMyGoal && actor?.side === 0) {
    subject = actor;
    kind = 'goal';
  } else if (
    event.type === 'shoot' &&
    actor?.side === 0 &&
    (r.shotAccuracy === 'on_target' || ['saved', 'blocked'].includes(r.outcome))
  ) {
    subject = actor;
    kind = 'shot';
  } else if (
    event.type === 'carry' &&
    actor?.side === 0 &&
    r.contactOccurred &&
    ['beaten', 'kept'].includes(r.outcome)
  ) {
    subject = actor;
    kind = 'dribble';
  } else if (tackleWinner?.side === 0) {
    subject = tackleWinner;
    kind = 'tackle';
  } else if (intercepter?.side === 0) {
    subject = intercepter;
    kind = 'intercept';
  } else if (
    actor?.side === 0 &&
    event.type === 'carry' &&
    ['won', 'tackled', 'loose'].includes(r.outcome) &&
    (actor.preferences?.xObey ?? 0) <= -1
  ) {
    const resp = typeof getResponse === 'function' ? getResponse(actor, event) : null;
    if (resp && !resp.heard) {
      const msg = `[独狼本色] ${actor.num}号${actor.displayName || ''}未跟全队节奏强行突破丢球`;
      ledger.lastCalloutRound = now;
      ledger.highlights.push({round: now, text: msg});
      if (ledger.highlights.length > 12) ledger.highlights.shift();
      return msg;
    }
    return null;
  }

  if (!subject) return null;
  const pName = `${subject.num}号${subject.displayName || ''}`;
  const subAt = ledger.subbedInRounds?.[subject.num];
  const mot = ledger.motivatedNums?.[subject.num];
  const ctx = subject.careerContext || {};
  const resp = typeof getResponse === 'function' ? getResponse(subject, event) : null;
  const lane = s.focusLane?.[0] || 'balanced';
  const order = s.coachOrders?.[0] || 'possession';
  const actionPoint = event.target || event.start || {x: subject.x || 58, y: subject.y || 40};
  const targetLane = relativeLane(actionPoint, 0);

  let tag = '';
  let verb =
    kind === 'goal'
      ? '破门得分'
      : kind === 'shot'
      ? '制造险情射门'
      : kind === 'dribble'
      ? '持球突破过人'
      : kind === 'tackle'
      ? '凶狠上抢夺回球权'
      : '关键拦截断球';

  if (event.aceTrigger && event.aceTrigger.side === 0 && (event.aceTrigger.num === subject.num || kind === 'goal')) {
    tag = event.aceTrigger.name;
  } else if (subAt != null && now >= subAt) {
    tag = '替补奇兵';
  } else if (mot && mot.delta > 0 && now - mot.round <= 32) {
    tag = '主帅点将';
  } else if (ctx.formerClub) {
    tag = '反戈旧主';
  } else if (ctx.promise === 'active') {
    tag = '兑现承诺';
  } else if (lane !== 'balanced' && targetLane === lane && resp?.heard && kind !== 'tackle') {
    tag = lane === 'right' ? '右路强攻' : lane === 'left' ? '左路强攻' : '中路渗透';
  } else if (order === 'counter' && kind !== 'intercept' && resp?.heard) {
    tag = '反击奏效';
  } else if (order === 'attack' && (kind === 'tackle' || kind === 'intercept') && resp?.heard) {
    tag = '高位逼抢';
  } else {
    return null;
  }

  const msg = cleanText(`[${tag}] ${pName}${verb}！`);
  ledger.lastCalloutRound = now;
  ledger.highlights.push({round: now, text: msg});
  if (ledger.highlights.length > 12) ledger.highlights.shift();
  return msg;
}

function windowStats(history, loRound, hiRound) {
  let myShots = 0;
  let oppShots = 0;
  let myPasses = 0;
  let myPassOk = 0;
  let myGoals = 0;
  let oppGoals = 0;
  let prevScore = null;
  for (const e of history || []) {
    const r = e.round || 1;
    const sc = e.scoreAfter;
    if (r >= loRound && r <= hiRound) {
      if (e.action === 'shoot') {
        if (e.side === 0) myShots++;
        else if (e.side === 1) oppShots++;
      } else if (e.action === 'pass' && e.side === 0) {
        myPasses++;
        if (e.passControl?.actualOwner && !e.passControl?.initialReceptionFailed) myPassOk++;
      }
      if (sc && prevScore) {
        if (sc[0] > prevScore[0]) myGoals += sc[0] - prevScore[0];
        if (sc[1] > prevScore[1]) oppGoals += sc[1] - prevScore[1];
      }
    }
    if (sc) prevScore = sc;
  }
  const passPct = myPasses > 0 ? Math.round((myPassOk * 100) / myPasses) : null;
  return {myShots, oppShots, myGoals, oppGoals, myPasses, passPct};
}

export function buildCoachingReview(game, presets = []) {
  const s = game?.state || {};
  const ledger = ensureCoachLedger(game);
  const history = s.actionHistory || [];
  const finalScore = [...(s.score || [0, 0])];
  const notes = [];
  let turnaround = false;

  const tacticalMoves = (ledger.snapshots || []).filter(
    m => ['live_adjust', 'formation', 'order', 'sub'].includes(m.kind) && m.round >= 2 && m.round <= 76
  );

  // 1) Tactical / Formation move before-vs-after comparison
  const keyMove =
    tacticalMoves.find(m => m.kind === 'live_adjust') ||
    tacticalMoves.find(m => m.kind === 'formation') ||
    tacticalMoves.find(m => m.kind === 'order') ||
    tacticalMoves[0];
  if (keyMove) {
    const before = windowStats(history, 1, Math.max(1, keyMove.round - 1));
    const after = windowStats(history, keyMove.round, 80);
    const diffAtMove = (keyMove.score?.[0] || 0) - (keyMove.score?.[1] || 0);
    const finalDiff = finalScore[0] - finalScore[1];
    if (diffAtMove <= 0 && finalDiff > diffAtMove && finalDiff >= 0) {
      turnaround = true;
    }
    let verdict = '';
    if (after.myGoals > after.oppGoals && after.myShots >= before.myShots) {
      verdict = '进攻效率抬升，直接改写走势';
    } else if (diffAtMove > 0 && after.oppGoals === 0) {
      verdict = '防守收紧稳住胜果';
    } else if (after.myShots >= before.myShots + 2 && after.myGoals >= 1) {
      verdict = '场面明显转活';
    } else if (after.myShots <= 1 && after.oppGoals > after.myGoals) {
      verdict = '调整后仍未破局，反被对手抓住空档丢球';
    } else if (after.myShots <= before.myShots && after.myGoals === 0) {
      verdict = '进攻端暂未见明显起色';
    } else {
      verdict = '攻防节奏趋于平稳';
    }
    notes.push(
      cleanText(
        `${keyMove.minute}′ 调整（${keyMove.detail}）后：射门 ${before.myShots}→${after.myShots} 次，期间比分 ${after.myGoals}:${after.oppGoals}，${verdict}`
      )
    );
  }

  // 2) Substitution or key starter selection note
  const subNums = Object.keys(ledger.subbedInRounds || {}).map(Number);
  if (subNums.length) {
    const subReports = [];
    let subImpact = false;
    for (const num of subNums) {
      const enterRound = ledger.subbedInRounds[num];
      let g = 0;
      let sh = 0;
      let tk = 0;
      let prev = null;
      let name = '';
      for (const e of history) {
        const sc = e.scoreAfter;
        const pNum = e.actorProfile?.number;
        if ((e.round || 1) >= enterRound && e.side === 0 && pNum === num) {
          if (!name) name = e.actorProfile?.name || '';
          if (e.action === 'shoot') sh++;
          if (sc && prev && sc[0] > prev[0]) g++;
        }
        if ((e.round || 1) >= enterRound && e.v437TackleResult?.winner?.side === 0 && e.v437TackleResult.winner.num === num) {
          tk++;
        }
        if (sc) prev = sc;
      }
      if (g > 0) {
        subImpact = true;
        subReports.push(`${num}号${name}替补破门（${g}球）`);
        if (finalScore[0] >= finalScore[1]) turnaround = true;
      } else if (sh >= 2 || tk >= 2) {
        subImpact = true;
        subReports.push(`${num}号${name}上场后贡献${sh ? sh + '射' : ''}${tk ? (sh ? '/' : '') + tk + '抢断' : ''}`);
      }
    }
    if (subReports.length) {
      notes.push(cleanText(`换人效果：${subReports.join('，')}。`));
    } else if (finalScore[0] < finalScore[1] || !subImpact) {
      notes.push(`换人效果：共换上 ${subNums.length} 名替补，但未制造进球或关键射门。`);
    }
  } else {
    const specialStarter = (game.teams?.[0] || []).find(
      p => p.careerContext?.formerClub || p.careerContext?.promise === 'active'
    );
    if (specialStarter) {
      const tag = specialStarter.careerContext.formerClub ? '反戈旧主' : '兑现承诺首发';
      notes.push(
        cleanText(
          `用人观察：${specialStarter.num}号${specialStarter.displayName || ''}（${tag}），终场状态${getFormMeta(specialStarter.formTier || 0).short}。`
        )
      );
    }
  }

  // 3) Shout & motivation note
  const motEntries = Object.entries(ledger.motivatedNums || {});
  if (motEntries.length) {
    const [numStr, info] = motEntries[0];
    const p = [...(game.teams?.[0] || []), ...(game.benches?.[0] || [])].find(
      x => x.num === Number(numStr)
    );
    const pName = p ? `${p.num}号${p.displayName || ''}` : `${numStr}号`;
    if (info.delta < 0) {
      notes.push(cleanText(`激励反馈：点名敲打${pName}引起抵触，状态曾掉档↓。`));
    } else if (info.delta > 0) {
      notes.push(
        cleanText(
          `激励反馈：激励${pName}后，球员以${getFormMeta(p?.formTier ?? 1).short}状态回应了教练信任。`
        )
      );
    }
  } else if (ledger.disciplineBoost?.bonus > 0) {
    const allStats = windowStats(history, 1, 80);
    notes.push(
      `纪律训话：全队强化战术执行期间${allStats.passPct != null ? `传球成功率 ${allStats.passPct}%` : '严格执行部署'}。`
    );
  }

  if (!notes.length) {
    const initName = presets?.[ledger.initial?.formation || 0]?.name || '';
    const initOrder = ORDER_LABELS[ledger.initial?.order] || '控球渗透';
    const initLane = LANE_LABELS[ledger.initial?.lane] || '平衡';
    notes.push(
      `全场沿用开场部署（${initName} · ${initOrder} · ${initLane}），未作额外临场调整。`
    );
  }

  return {
    notes: notes.slice(0, 3).map(cleanText),
    turnaround,
    highlights: (ledger.highlights || []).slice(-5),
  };
}
