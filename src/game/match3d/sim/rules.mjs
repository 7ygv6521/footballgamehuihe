import { bearing, sine, cosine } from './world.mjs';
import { DT, R, clamp, world, pos, gap, depth, len, note, dir, strike, advance, roll, target, applyPlayerSpec, normalizeOrder, shiftLiveForm, syncCaptains, recordAceTrigger, hasSkill, wakeTeam, playerStarThreat } from './world.mjs';
import { gain, release, offLine, nearest, aimLine } from './onball.mjs';
import { liveStep, spur } from './contest.mjs';
import { roles, go, read } from './support.mjs';
import { arrival } from './defense.mjs';
import { matchUrgency, pitchXT, gkBisectorZ } from './spatial.mjs';
import { stepAiCoaches, runAiCoachHalftime, observePitchForCoach } from './ai-coach.mjs';

const inbox = (w, s, o) => depth(w, s, o.x) < 16.5 && Math.abs(o.z - 34) < 20.16;
const end = (w, s) => dir(w, s) === 1 ? 105 : 0;

export const ORDER_LABELS = {
  attack: '高位压迫',
  possession: '控球渗透',
  wing: '边路进攻',
  counter: '防守反击',
  defend: '低位固守',
  balanced: '均衡控制',
};

export function mappedMinute(w, t = w.t) {
  const half = Math.max(1, w.halfSecs || 105);
  return Math.max(1, Math.min(95, Math.ceil((t / (half * 2)) * 90)));
}

function matchMinsToSim(w, mins) {
  const half = Math.max(1, w.halfSecs || 120);
  return (mins / 90) * (half * 2);
}

export function currentShoutWindow(w) {
  if (!w || w.phase === 'end') return null;
  if (w.phase === 'interval') return 'half';
  return w.half === 2 ? 'h2' : 'h1';
}

export function canShout(w, side) {
  const win = currentShoutWindow(w);
  if (!win) return false;
  return !w.shoutsUsed?.[side]?.[win];
}

const WIN_LABELS = { h1: '上半场喊话', half: '中场训话', h2: '下半场喊话' };

export function applyShout(w, side, mode, targetUid = null) {
  const win = currentShoutWindow(w);
  if (!win) return { ok: false, summary: '比赛已结束，无法喊话' };
  if (w.shoutsUsed[side][win]) return { ok: false, summary: `${WIN_LABELS[win]}本阶段已用过` };
  if (!['attack', 'calm', 'discipline', 'player'].includes(mode)) {
    return { ok: false, summary: '未知喊话方式' };
  }

  const team = w.teams[side].filter(p => !p.out);
  const outfield = team.filter(p => p.i > 0);
  if (!team.length) return { ok: false, summary: '场上无可用球员' };

  const diff = w.score[side] - w.score[1 - side];
  const min = mappedMinute(w);
  const auth = clamp(Number(w.authority?.[side] ?? 0.55), 0.1, 1); // 0.1 rookie .. 1.0 legend
  const priorShouts = w.shoutCount[side] || 0;
  const fatiguePen = priorShouts >= 2 ? 0.10 : priorShouts === 1 ? 0.03 : 0;
  const avgEnergy = outfield.reduce((a, p) => a + p.energy, 0) / Math.max(1, outfield.length);
  const coldCount = team.filter(p => (p.formTier || 0) < 0).length;
  const bookedCount = team.filter(p => p.book > 0).length;

  const lifted = [];
  const dropped = [];
  let targetPlayer = null;
  let extraNote = '';

  if (mode === 'attack') {
    // Context fit: strong when trailing or late tie; risky when cruising ahead or legs are dead
    let ctx = 0;
    if (diff <= -2) ctx = 0.24;
    else if (diff === -1) ctx = 0.20;
    else if (diff === 0) ctx = (win === 'half' || min >= 50) ? 0.10 : -0.02;
    else if (diff === 1) ctx = min >= 68 ? -0.16 : -0.06;
    else ctx = -0.32;
    if (avgEnergy < 0.56) ctx -= 0.14;
    else if (avgEnergy < 0.65) ctx -= 0.05;

    const dur = w.t + matchMinsToSim(w, win === 'half' ? 26 : 22);
    w.agitateUntil[side] = Math.max(w.agitateUntil[side] || 0, dur);
    const pool = outfield
      .slice()
      .sort((a, b) => ((b.mental + (b.pref.xTough || 0) + (b.front ? 2 : 0)) - (a.mental + (a.pref.xTough || 0) + (a.front ? 2 : 0))));

    for (const p of pool) {
      if (lifted.length >= 3 && dropped.length >= 2) break;
      const relTerm = ((p.relation ?? 50) - 50) * 0.004;
      const obeyTerm = (p.pref.xObey || 0) * 0.045;
      const toughTerm = (p.pref.xTough || 0) * 0.04;
      const mentalTerm = (p.mental - 5.5) * 0.032;
      const tiredPen = p.energy < 0.50 ? 0.14 : p.energy < 0.62 ? 0.05 : 0;

      const posProb = clamp(0.30 + (auth - 0.5) * 0.34 + ctx + relTerm + obeyTerm + toughTerm + mentalTerm - tiredPen - fatiguePen, 0.06, 0.78);
      const negProb = clamp(0.14 - (auth - 0.5) * 0.22 - ctx * 0.72 - relTerm * 1.1 - obeyTerm * 0.9 - mentalTerm * 0.8 + tiredPen + fatiguePen, 0.03, 0.58);
      const r = w.rand();
      if (r < posProb && lifted.length < 3) {
        if (shiftLiveForm(p, 1, dur, '主帅激将') > 0) lifted.push(`#${p.num} ${p.name}`);
      } else if (r >= 1 - negProb && dropped.length < 2) {
        const dForm = shiftLiveForm(p, -1, w.t + matchMinsToSim(w, 18), '激将受挫');
        p.obeyMod = -0.18;
        p.obeyModUntil = w.t + matchMinsToSim(w, 16);
        if (dForm < 0) dropped.push(`#${p.num} ${p.name}`);
      }
    }
    extraNote = '（全队攻抢提速，但若短时间失球易引发心态波动）';
  } else if (mode === 'calm') {
    // Context fit: great when protecting lead or steadying rattled/booked team; bad when trailing late
    let ctx = 0;
    if (diff >= 2) ctx = 0.24;
    else if (diff === 1) ctx = 0.20;
    else if (diff === 0) ctx = 0.04;
    else if (diff === -1) ctx = min >= 62 ? -0.20 : -0.06;
    else ctx = -0.34;
    if (coldCount >= 2) ctx += 0.14;
    else if (coldCount === 1) ctx += 0.06;
    if (bookedCount >= 2) ctx += 0.08;

    const dur = w.t + matchMinsToSim(w, win === 'half' ? 24 : 20);
    w.calmUntil[side] = Math.max(w.calmUntil[side] || 0, dur);
    const pool = team.slice().sort((a, b) => (a.formTier || 0) - (b.formTier || 0) || a.mental - b.mental);

    for (const p of pool) {
      if (lifted.length >= 3 && dropped.length >= 2) break;
      const relTerm = ((p.relation ?? 50) - 50) * 0.004;
      const obeyTerm = (p.pref.xObey || 0) * 0.04;
      const fiery = Math.max(0, (p.pref.xTough || 0) + (p.pref.xFinish || 0) - (p.pref.xObey || 0)) * 0.032;
      const needsCalm = (p.formTier || 0) < 0 ? 0.16 : p.book > 0 ? 0.08 : 0;

      const posProb = clamp(0.32 + (auth - 0.5) * 0.30 + ctx + relTerm + obeyTerm + needsCalm - fatiguePen, 0.06, 0.80);
      const negProb = clamp(0.11 - (auth - 0.5) * 0.18 - ctx * 0.78 - relTerm + (diff < 0 ? fiery * 1.4 : fiery * 0.4) + fatiguePen, 0.02, 0.56);
      const r = w.rand();
      if (r < posProb && lifted.length < 3) {
        if (shiftLiveForm(p, 1, dur, '稳住心态') > 0) lifted.push(`#${p.num} ${p.name}`);
      } else if (r >= 1 - negProb && dropped.length < 2) {
        if (shiftLiveForm(p, -1, w.t + matchMinsToSim(w, 16), '压抑不满') < 0) dropped.push(`#${p.num} ${p.name}`);
      }
    }
    extraNote = '（动作趋于冷静，减少鲁莽犯规）';
  } else if (mode === 'discipline') {
    // Context fit: good when holding shape / leading / tied; bad when trailing late or low authority lecturing mavericks
    let ctx = 0;
    if (diff >= 1) ctx = 0.18;
    else if (diff === 0) ctx = 0.08;
    else if (diff === -1) ctx = min >= 65 ? -0.20 : -0.04;
    else ctx = -0.28;

    const durMins = clamp(Math.round(16 + auth * 14 + ctx * 12), 10, 30);
    const dur = w.t + matchMinsToSim(w, durMins);
    const authGate = clamp(0.42 + (auth - 0.45) * 0.65 + ctx - fatiguePen, 0.18, 0.94);
    const teamLocked = w.rand() < authGate;
    if (teamLocked) {
      w.disciplineUntil[side] = Math.max(w.disciplineUntil[side] || 0, dur);
    }

    for (const p of outfield) {
      if (lifted.length >= 2 && dropped.length >= 2) break;
      const relTerm = ((p.relation ?? 50) - 50) * 0.0045;
      const obey = p.pref.xObey || 0;
      if (obey >= 1 && teamLocked && lifted.length < 2) {
        if (w.rand() < clamp(0.32 + auth * 0.30 + ctx + relTerm - fatiguePen, 0.08, 0.72)) {
          p.obeyMod = 0.22;
          p.obeyModUntil = dur;
          if (shiftLiveForm(p, 1, dur, '铁腕纪律') > 0) lifted.push(`#${p.num} ${p.name}`);
        }
      } else if ((obey <= -1 || (p.relation ?? 50) < 44) && dropped.length < 2) {
        const resistProb = clamp(0.24 - (auth - 0.5) * 0.38 - ctx * 0.65 - relTerm * 1.3 + Math.abs(Math.min(0, obey)) * 0.09 + fatiguePen, 0.04, 0.68);
        if (w.rand() < resistProb) {
          p.obeyMod = -0.26;
          p.obeyModUntil = w.t + matchMinsToSim(w, 18);
          if (shiftLiveForm(p, -1, w.t + matchMinsToSim(w, 18), '纪律抵触') < 0) dropped.push(`#${p.num} ${p.name}`);
        }
      }
    }
    extraNote = teamLocked
      ? `（约 ${durMins} 分钟内全队战术与通道执行力显著收紧）`
      : '（威信不足或时机欠佳，未能完全统一全队阵型纪律）';
  } else {
    // mode === 'player': single targeted player based on relation, authority, personality, current form & match context
    targetPlayer = team.find(p => p.uid === targetUid)
      || outfield.find(p => (p.formTier || 0) < 0)
      || outfield.find(p => p.front)
      || outfield[0];
    if (!targetPlayer) return { ok: false, summary: '未找到可点名的场上球员' };

    const p = targetPlayer;
    const relTerm = ((p.relation ?? 50) - 50) * 0.0085;
    const obeyTerm = (p.pref.xObey || 0) * 0.065;
    const mentalTerm = (p.mental - 5.5) * 0.032;
    const alreadyHotPen = (p.formTier || 0) >= 2 ? -0.22 : (p.formTier || 0) === 1 ? -0.06 : 0;
    const coldNeed = (p.formTier || 0) < 0 ? 0.14 : 0;
    const trailingStress = diff <= -2 && p.mental <= 5 ? -0.12 : 0;

    const posProb = clamp(0.44 + (auth - 0.5) * 0.42 + relTerm + obeyTerm + mentalTerm + coldNeed + alreadyHotPen + trailingStress - fatiguePen, 0.10, 0.86);
    const negProb = clamp(0.16 - (auth - 0.5) * 0.30 - relTerm * 1.25 - obeyTerm * 1.15 - mentalTerm * 0.7 - alreadyHotPen * 0.65 - trailingStress + fatiguePen, 0.04, 0.64);

    const dur = w.t + matchMinsToSim(w, 26);
    const r = w.rand();
    if (r < posProb) {
      const ch = shiftLiveForm(p, 1, dur, '点名激励');
      p.obeyMod = 0.20;
      p.obeyModUntil = dur;
      if (ch > 0) lifted.push(`#${p.num} ${p.name}`);
      else extraNote = `（#${p.num} ${p.name} 已在巅峰脚感，继续保持专注）`;
    } else if (r >= 1 - negProb) {
      const ch = shiftLiveForm(p, -1, w.t + matchMinsToSim(w, 20), '点名紧张');
      p.obeyMod = -0.24;
      p.obeyModUntil = w.t + matchMinsToSim(w, 18);
      if (ch < 0) dropped.push(`#${p.num} ${p.name}`);
      else extraNote = `（#${p.num} ${p.name} 情绪偏紧，略显抵触）`;
    } else {
      extraNote = `（#${p.num} ${p.name} 点头示意，状态暂稳）`;
    }
  }

  w.shoutsUsed[side][win] = true;
  w.shoutCount[side] = priorShouts + 1;

  const modeLabel = { attack: '激将压上', calm: '稳住心态', discipline: '紧抓纪律', player: '点名激励' }[mode];
  const parts = [];
  if (lifted.length) parts.push(`${lifted.join('、')} 战意提振↑`);
  if (dropped.length) parts.push(`${dropped.join('、')} 心态波动/抵触↓`);
  if (!parts.length) parts.push(extraNote ? extraNote.replace(/^（|）$/g, '') : '全队反应平淡');
  const tone = lifted.length && !dropped.length ? 'good'
    : dropped.length && !lifted.length ? 'bad'
    : lifted.length && dropped.length ? 'mixed'
    : (mode === 'discipline' && w.disciplineUntil[side] > w.t) ? 'good' : 'flat';

  const summary = `${WIN_LABELS[win]}·${modeLabel}：${parts.join('；')}${parts.length && extraNote && (lifted.length || dropped.length) ? extraNote : ''}`;
  const ev = note(w, 'shout', targetPlayer, {
    team: side, win, mode, tone, summary,
    targetUid: targetPlayer?.uid || null,
    lifted: lifted.slice(), dropped: dropped.slice(),
    minute: min,
  });
  w.shoutLogs.push({ minute: min, side, win, mode, tone, summary, targetUid: targetPlayer?.uid || null, lifted, dropped });
  return { ok: true, tone, summary, win, lifted, dropped, event: ev };
}

const FORMATION_NAMES = ['4-3-3', '4-4-2', '3-5-2', '4-2-3-1', '4-1-4-1', '5-4-1', '4-2-2-2', '3-4-3', '3-4-2-1', '5-3-2'];
const LANE_LABELS = { left: '主攻左路', center: '主攻中路', right: '主攻右路', balanced: '均衡通道' };

function recordTacticSnapshot(w, side, moveDesc) {
  if ((w.t || 0) <= 0.05) return; // Ignore initial kickoff setup
  w.tacticSnapshots ??= [];
  const min = mappedMinute(w);
  const last = w.tacticSnapshots[w.tacticSnapshots.length - 1];
  if (last && last.side === side && Math.abs(w.t - last.t) <= 8) {
    if (!last.moves.includes(moveDesc)) last.moves.push(moveDesc);
    last.shape = w.shapes[side];
    last.order = w.orders[side];
    last.lane = w.lanes[side];
    return;
  }
  w.tacticSnapshots.push({
    side,
    minute: min,
    t: w.t,
    moves: [moveDesc],
    shape: w.shapes[side],
    order: w.orders[side],
    lane: w.lanes[side],
    score: [...w.score],
    shots: [w.teamStats[0]?.shots || 0, w.teamStats[1]?.shots || 0],
    onTarget: [w.teamStats[0]?.onTarget || 0, w.teamStats[1]?.onTarget || 0],
  });
}

function resetSideLocksAndWake(w, side) {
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

export function setFormation(w, side, formIndex) {
  const idx = clamp(Math.round(Number(formIndex) || 0), 0, 9);
  if (w.shapes[side] === idx) return false;
  w.shapes[side] = idx;
  roles(w);
  resetSideLocksAndWake(w, side);
  recordTacticSnapshot(w, side, `变阵 ${FORMATION_NAMES[idx] || idx}`);
  note(w, 'tactic', null, { team: side, kind: 'formation', value: idx, minute: mappedMinute(w) });
  return true;
}

export function setOrder(w, side, order) {
  const ok = normalizeOrder(order);
  if (w.orders[side] === ok) return false;
  w.orders[side] = ok;
  resetSideLocksAndWake(w, side);
  recordTacticSnapshot(w, side, ORDER_LABELS[ok] || ok);
  note(w, 'tactic', null, { team: side, kind: 'order', value: ok, label: ORDER_LABELS[ok] || ok, minute: mappedMinute(w) });
  return true;
}

export function setLane(w, side, lane) {
  const ok = ['left', 'center', 'right', 'balanced'].includes(lane) ? lane : 'balanced';
  if (w.lanes[side] === ok) return false;
  w.lanes[side] = ok;
  resetSideLocksAndWake(w, side);
  recordTacticSnapshot(w, side, LANE_LABELS[ok] || ok);
  note(w, 'tactic', null, { team: side, kind: 'lane', value: ok, minute: mappedMinute(w) });
  return true;
}

export function queueSubstitution(w, side, outSlot, benchUid) {
  if (w.phase === 'end') return { ok: false, reason: '比赛已结束' };
  const usedPlusQueued = w.subsUsed[side] + w.subQueue[side].length;
  if (usedPlusQueued >= 5) return { ok: false, reason: '本场 5 个换人名额已用满' };
  const targetPlayer = w.teams[side]?.[outSlot];
  if (!targetPlayer || targetPlayer.out) return { ok: false, reason: '该场上球员已被罚下或不可换下' };
  if (w.subQueue[side].some(q => q.outSlot === outSlot)) return { ok: false, reason: '该位置已有待换人安排' };
  const benchEntry = w.benches[side]?.find(b => b.uid === benchUid && !b.used);
  if (!benchEntry) return { ok: false, reason: '该替补已登场或不可用' };
  if (w.subQueue[side].some(q => q.benchUid === benchUid)) return { ok: false, reason: '该替补已在待换队列中' };
  // Prevent swapping outfield into GK slot if GK bench exists, unless intentional; allow GK->GK or outfield->outfield freely
  if (outSlot === 0 && !benchEntry.isKeeper && w.benches[side].some(b => !b.used && b.isKeeper)) {
    return { ok: false, reason: '门将位置请优先换上替补门将' };
  }
  w.subQueue[side].push({
    outSlot,
    outUid: targetPlayer.uid,
    outNum: targetPlayer.num,
    outName: targetPlayer.name,
    benchUid: benchEntry.uid,
    inNum: benchEntry.num,
    inName: benchEntry.name,
  });
  return { ok: true };
}

export function cancelSubstitution(w, side, outSlot) {
  const idx = w.subQueue[side].findIndex(q => q.outSlot === outSlot);
  if (idx < 0) return false;
  w.subQueue[side].splice(idx, 1);
  return true;
}

export function flushSubstitutions(w) {
  const executed = [];
  for (let side = 0; side < 2; side++) {
    if (!w.subQueue[side].length) continue;
    const pending = w.subQueue[side].splice(0);
    for (const item of pending) {
      if (w.subsUsed[side] >= 5) continue;
      const p = w.teams[side][item.outSlot];
      const bench = w.benches[side].find(b => b.uid === item.benchUid && !b.used);
      if (!p || p.out || !bench) continue;
      // Record outgoing player's final energy
      w.subbedOut[side][p.uid] = { energy: p.energy, num: p.num, name: p.name };
      const outUid = p.uid, outNum = p.num, outName = p.name;
      bench.used = true;
      applyPlayerSpec(p, bench, w);
      w.subsUsed[side]++;
      if (!w.played[side].has(p.uid)) {
        w.played[side].set(p.uid, { num: p.num, goals: 0, assists: 0, subbedIn: true });
      }
      const ev = note(w, 'sub', p, {
        team: side,
        slot: item.outSlot,
        outUid, outNum, outName,
        inUid: p.uid, inNum: p.num, inName: p.name,
        minute: mappedMinute(w),
      });
      executed.push(ev);
    }
    if (executed.some(e => e.team === side)) roles(w);
  }
  if (executed.length) syncCaptains(w, true);
  return executed;
}

export function triggerCaptainTalk(w, side, reason = 'crunch') {
  const halfKey = w.half === 2 ? 'h2' : 'h1';
  if (w.captainTalksUsed?.[side]?.[halfKey]) return { ok: false, reason: 'already_used' };
  const active = w.teams[side].filter(p => !p.out);
  const cap = active.find(p => p.isCaptain);
  if (!cap) return { ok: false, reason: 'no_captain' };

  const mentalTerm = ((cap.mental || 5) - 5.5) * 0.055;
  const obeyTerm = (cap.pref?.xObey || 0) * 0.045;
  const ageTerm = clamp(((cap.age || 25) - 24) * 0.015, -0.05, 0.10);
  const capFormTerm = (cap.formTier || 0) < 0 ? -0.18 : (cap.formTier || 0) > 0 ? 0.08 : 0;
  const bookPen = cap.book > 0 ? -0.08 : 0;
  const vicePen = w.captainIsVice?.[side] ? -0.11 : 0;
  const reasonBonus = reason === 'conceded' ? 0.06 : reason === 'crunch' ? 0.04 : 0.02;
  const effProb = clamp(0.46 + mentalTerm + obeyTerm + ageTerm + capFormTerm + bookPen + vicePen + reasonBonus, 0.14, 0.84);

  w.captainTalksUsed[side][halfKey] = true;
  const min = mappedMinute(w);
  const effective = w.rand() < effProb;
  const lifted = [];
  const roleTitle = w.captainIsVice?.[side] ? '代理队长' : '队长';
  let summary;

  if (effective) {
    const dur = w.t + matchMinsToSim(w, 16);
    const mates = active
      .filter(p => p !== cap)
      .sort((a, b) => (a.formTier || 0) - (b.formTier || 0) || (b.pref?.xObey || 0) - (a.pref?.xObey || 0));
    for (const q of mates) {
      if (lifted.length >= 2) break;
      if ((q.formTier || 0) <= 0 && shiftLiveForm(q, 1, dur, '队长鼓舞') > 0) {
        lifted.push(`#${q.num} ${q.name}`);
      }
    }
    if (!lifted.length) {
      w.disciplineUntil[side] = Math.max(w.disciplineUntil[side] || 0, w.t + matchMinsToSim(w, 12));
    }
    const callPhrase = reason === 'conceded' ? '拍手大喊稳住军心'
      : reason === 'rattled' ? '大声招呼队友集中注意力'
      : '高举双臂鼓舞全队';
    summary = lifted.length
      ? `${roleTitle} #${cap.num} ${cap.name}${callPhrase}，${lifted.join('、')} 状态回暖↑`
      : `${roleTitle} #${cap.num} ${cap.name}${callPhrase}，全队防线纪律短时收紧`;
  } else {
    summary = `${roleTitle} #${cap.num} ${cap.name}在场上大声呼喊队友，但场上响应寥寥`;
  }

  const entry = {
    team: side, side, minute: min, reason, effective,
    uid: cap.uid, num: cap.num, name: cap.name,
    isVice: Boolean(w.captainIsVice?.[side]),
    lifted, summary,
  };
  if (w.captainLogs) w.captainLogs.push(entry);
  const ev = note(w, 'captainTalk', cap, entry);
  return { ok: true, effective, lifted, summary, event: ev };
}

function maybeCaptainTalk(w) {
  const halfKey = w.half === 2 ? 'h2' : 'h1';
  const min = mappedMinute(w);
  for (let side = 0; side < 2; side++) {
    if (w.captainTalksUsed?.[side]?.[halfKey]) continue;
    const active = w.teams[side].filter(p => !p.out);
    const cap = active.find(p => p.isCaptain);
    if (!cap) continue;
    const diff = w.score[side] - w.score[1 - side];
    const sinceConceded = w.t - (w.lastConcededAt?.[side] ?? -999);
    const coldCount = active.filter(p => (p.formTier || 0) < 0).length;

    let reason = null;
    if (sinceConceded >= 3.0 && sinceConceded <= 14.0) reason = 'conceded';
    else if (coldCount >= 2 && diff <= 0 && min >= 16) reason = 'rattled';
    else if (min >= 70 && Math.abs(diff) === 1 && w.rand() < 0.25) reason = 'crunch';

    if (reason) triggerCaptainTalk(w, side, reason);
  }
}

const aiCoachDeps = {
  applyShout,
  canShout,
  currentShoutWindow,
  queueSubstitution,
};

function onRelease(w, p, a) {
  w.off = null;
  if (['throw', 'corner', 'goalKick', 'kickoff'].includes(a.restart)) return;
  const line = offLine(w, p.s);
  w.off = new Set(w.teams[p.s].filter(q => !q.out && q !== p && depth(w, p.s, q.x) > line + 0.015).map(q => q.id));
}

export function stop(w, kind, s, x, z, delay = null) {
  if (delay == null) delay = (w.halfSecs || 105) <= 140 ? 0.34 : 0.86;
  if (w.halfSecs >= 1200) delay += ({ throw: 13, goalKick: 19, free: 21, penalty: 42, corner: 23, kickoff: 36 }[kind] || 12) * (0.68 + w.rand() * 0.64);
  w.phase = 'dead'; w.resume = { kind, s, x: clamp(x, 0, 105), z: clamp(z, 0, 68), at: w.t + delay };
  w.off = null; w.own = null; w.flight = null; w.race = null;
  for (const p of w.players) { p.pending = null; p.idea = null; target(p, p.x, p.z, 0, 'watch'); }
}

function offside(w, p) {
  note(w, 'offside', p); stop(w, 'free', 1 - p.s, p.x, p.z);
}

function foul(w, p, v, slide, rear, extra = {}) {
  const penalty = inbox(w, p.s, w.ball);
  if (w.teamStats?.[p.s]) w.teamStats[p.s].fouls++;
  // V8.4-C.10 #23 + V6.2.5: Detect DOGSO (last-man breakaway foul outside box -> straight red) + tactical counter/beat fouls
  const vDepth = depth(w, v.s, v.x);
  const aheadDefs = w.teams[p.s].filter(q => q.i && !q.out && q !== p && depth(w, v.s, q.x) > vDepth - 1.5 && Math.abs(q.z - v.z) < 12.5).length;
  const isDogso = !penalty && vDepth > 58 && Math.abs(v.z - 34) < 22 && aheadDefs === 0;
  const isCounterFoul = (w.counterWindowUntil?.[v.s] || 0) > w.t && vDepth > 42;
  const isTactical = Boolean(extra?.tactical || isCounterFoul);
  note(w, 'foul', p, { victim: v.id, penalty, slide: !!slide, rear: !!rear, dogso: isDogso, tactical: isTactical });

  const r = w.rand();
  // V6.2.5: Realistic card rates calibrated for 4.5-7.5 fouls/match (~1.3-2.2 yellows, rare reds unless DOGSO)
  const baseYellowGate = isDogso ? 0.96
    : (slide && rear) ? 0.28
    : isTactical ? 0.26
    : slide ? 0.16
    : 0.095;
  const yellowGate = (p.book >= 1 && !isDogso) ? baseYellowGate * 0.56 : baseYellowGate;
  let directRed = false;
  let issuedCard = null;
  if (r < yellowGate) {
    directRed = isDogso ? (w.rand() < 0.68) : (slide && rear && w.rand() < 0.022);
    if (directRed || ++p.book >= 2) {
      if (w.teams[p.s].filter(q => !q.out).length > 7) {
        p.out = true;
        w.cards[p.s][p.uid] = directRed ? 'red' : 'secondYellow';
        issuedCard = directRed ? 'red' : 'secondYellow';
        note(w, 'red', p, { dogso: isDogso && directRed });
        if (!p.i) {
          const team = w.teams[p.s], q = team.filter(a => !a.out).sort((a, b) => b.keep - a.keep)[0];
          const j = team.indexOf(q); team[j] = p; team[0] = q; p.i = q.i; q.i = 0;
          note(w, 'emergencyKeeper', q);
        }
        syncCaptains(w, true);
      }
    } else {
      if (!w.cards[p.s][p.uid]) w.cards[p.s][p.uid] = 'yellow';
      issuedCard = 'yellow';
      note(w, 'yellow', p);
    }
  }

  // V6.2.5: Selective Advantage Rule — NEVER swallow fouls in dangerous direct/delivery FK zone (16.5-39m from goal)
  // unless an open teammate is already clear ahead; elsewhere only play advantage on genuine forward openings (~28%)!
  const inDangerousFkZone = vDepth >= 66 && vDepth <= 88.5;
  if (!penalty && !directRed && issuedCard !== 'secondYellow') {
    const ballDepth = depth(w, v.s, w.ball.x);
    const advMate = w.teams[v.s]
      .filter(m => m.i && !m.out && m !== v && gap(m, w.ball) >= 1.2 && gap(m, w.ball) <= 12.5 && depth(w, v.s, m.x) >= ballDepth - 1.5)
      .sort((a, b) => gap(a, w.ball) - gap(b, w.ball))
      .find(m => nearest(w, p.s, m)[1] >= 3.2);
    const clearBreakawayAdv = inDangerousFkZone && advMate && depth(w, v.s, advMate.x) >= vDepth + 3.5 && nearest(w, p.s, advMate)[1] >= 4.6;
    const advProb = clearBreakawayAdv ? 0.16 : inDangerousFkZone ? 0.0 : 0.28;
    if (advMate && ballDepth > 24 && w.rand() < advProb) {
      w.pendingAdvantage = { team: v.s, foulSide: p.s, x: w.ball.x, z: w.ball.z, until: w.t + 3.2 };
      note(w, 'advantage', p, { team: v.s, victim: v.id, to: advMate.id });
      // Release fouled carrier cleanly into knockdown/stagger while ball rolls smoothly on to advantage runner
      if (w.own === v) w.own = null;
      v.pending = null; v.idea = null;
      v.lock = Math.max(v.lock, w.t + (slide ? 0.85 : 0.42));
      v.ready = Math.max(v.ready, w.t + (slide ? 1.05 : 0.62));
      p.lock = Math.max(p.lock, w.t + 0.50);
      p.ready = Math.max(p.ready, w.t + 0.72);
      const dToM = gap(w.ball, advMate);
      strike(w.ball, advMate.x + advMate.vx * 0.25, advMate.z + advMate.vz * 0.25, clamp(dToM * 1.15 + 3.2, 4.2, 10.5));
      w.last = v;
      w.flight = { type: 'pass', from: v.id, s: v.s, to: advMate.id, time: w.t, ignore: w.t + 0.25 };
      target(advMate, advMate.x + dir(w, v.s) * 2.5, advMate.z, 7.2, 'receive-run');
      spur(w);
      return;
    }
  }
  stop(w, penalty ? 'penalty' : 'free', v.s, penalty ? depth(w, v.s, 94) : w.ball.x, penalty ? 34 : w.ball.z, 1.2);
}

function pullBackAdvantage(w, adv) {
  note(w, 'advantageBack', null, { team: adv.team });
  stop(w, 'free', adv.team, adv.x, adv.z, 0.9);
}

function outside(w, x, z, y) {
  const b = w.ball;
  if (b.x >= -R && b.x <= 105 + R && b.z >= -R && b.z <= 68 + R) return false;
  const dx = b.x - x, dz = b.z - z;
  const ex = b.x < -R ? -R : b.x > 105 + R ? 105 + R : null, ez = b.z < -R ? -R : b.z > 68 + R ? 68 + R : null;
  const tx = ex == null ? Infinity : (ex - x) / dx, tz = ez == null ? Infinity : (ez - z) / dz;
  const last = w.last?.s ?? 0;
  if (tz < tx) {
    note(w, 'touchline', w.last); stop(w, 'throw', 1 - last, x + dx * tz, ez); return true;
  }
  const s = ex === 105 + R ? (w.orientation > 0 ? 0 : 1) : (w.orientation > 0 ? 1 : 0);
  const cross = z + tx * dz, h = y + tx * (b.y - y), width = Math.abs(cross - 34);
  const goalLineX = ex === 105 + R ? 105 : 0;
  const legalGoal = w.flight?.hit?.restart !== 'throw' && !(w.flight?.hit?.restart && last !== s);

  // V8.4-C.10 #10: Real 3D cylindrical goalpost (z = 34 ± 3.66) & crossbar (y = 2.44) collision physics!
  const hitCrossbar = width <= 3.74 && Math.abs(h - 2.44) <= 0.21;
  const hitUpright = h <= 2.58 && Math.abs(width - 3.66) <= 0.21;
  const innerBarIn = legalGoal && width < 3.55 && h >= 2.27 && h < 2.34;
  const innerPostIn = legalGoal && h < 2.33 && width >= 3.53 && width < 3.61;

  if (legalGoal && ((width < 3.66 - R && h < 2.44 - R && !hitCrossbar && !hitUpright) || innerBarIn || innerPostIn)) {
    if (innerBarIn || innerPostIn) {
      note(w, 'post', w.last, { insideGoal: true, bar: innerBarIn });
    }
    const scorer = w.last?.s === s ? w.last : w.deflected?.s === s ? w.deflected : null;
    const goalAceId = w.flight?.aceId && scorer && w.flight.from === scorer.id ? w.flight.aceId : null;
    const goalAceName = goalAceId ? w.flight.aceName : null;
    w.score[s]++;
    if (w.teamStats?.[s]) w.teamStats[s].onTarget++;
    w.maxDeficit[0] = Math.max(w.maxDeficit[0], w.score[1] - w.score[0]);
    w.maxDeficit[1] = Math.max(w.maxDeficit[1], w.score[0] - w.score[1]);
    let assisterUid = null, assisterNum = null, assisterName = null;
    if (scorer) {
      const rec = w.played[s].get(scorer.uid);
      if (rec) rec.goals++;
      shiftLiveForm(scorer, 1, w.t + matchMinsToSim(w, 18), '进球自信');
      const lp = w.lastPassBy[s];
      if (lp && lp.uid && lp.uid !== scorer.uid && w.t - lp.t <= 6.5) {
        assisterUid = lp.uid;
        assisterNum = lp.num || null;
        assisterName = lp.name || null;
        const aRec = w.played[s].get(lp.uid);
        if (aRec) aRec.assists++;
      }
    }
    // Track concession timestamp for autonomous captain rally, agitate risk & mental resilience (顺风型 vs 大心脏)
    const concededSide = 1 - s;
    if (w.lastConcededAt) w.lastConcededAt[concededSide] = w.t;
    if ((w.agitateUntil?.[concededSide] || 0) > w.t) {
      let rattled = 0;
      for (const q of w.teams[concededSide]) {
        if (q.out || !q.i || rattled >= 2) continue;
        if (q.mental <= 5 && w.rand() < 0.65) {
          if (shiftLiveForm(q, -1, w.t + matchMinsToSim(w, 18), '激将失球受挫') < 0) rattled++;
        }
      }
      w.agitateUntil[concededSide] = 0;
    } else if (w.score[s] - w.score[concededSide] >= 2) {
      // Falling >=2 behind tests low-mental (顺风型 mental<=4) outfielders while 大心脏 (mental>=8) stay immune
      for (const q of w.teams[concededSide]) {
        if (q.out || !q.i) continue;
        if (q.mental <= 4 && (q.formTier || 0) >= 0 && w.rand() < 0.40) {
          shiftLiveForm(q, -1, w.t + matchMinsToSim(w, 22), '逆风受挫');
          break;
        }
      }
    }
    w.lastPassBy[0] = null; w.lastPassBy[1] = null;
    const min = mappedMinute(w);
    w.goalRecords.push({
      minute: min,
      side: s,
      scorerUid: scorer?.uid || null,
      scorerNum: scorer?.num || null,
      scorerName: scorer?.name || null,
      assisterUid,
      assisterNum,
      assisterName,
      ownGoal: !scorer,
      score: [...w.score],
      ...(goalAceId ? { aceId: goalAceId, aceName: goalAceName } : {}),
    });
    note(w, 'goal', scorer, {
      team: s, ownGoal: !scorer, score: [...w.score], minute: min,
      goalH: +clamp(h, 0.1, 2.44).toFixed(2),
      assisterUid, assisterNum, assisterName,
      ...(goalAceId ? { aceId: goalAceId, aceName: goalAceName } : {}),
    });
    stop(w, 'kickoff', 1 - s, 52.5, 34, 3.65); w.celebrate = w.t;
    if (w.drama) {
      w.drama.siegeClock[0] = 0; w.drama.siegeClock[1] = 0;
      w.drama.siegeWaves[0] = 0; w.drama.siegeWaves[1] = 0;
      w.drama.setPieceStare = null;
      w.drama.tension = 1.0;
    }
    if (scorer) {
      const to = pos(w, s, 99, scorer.z > 34 ? 58 : 10); target(scorer, to.x, to.z, 5.8, 'celebrate');
      for (const q of w.teams[s]) if (q !== scorer && !q.out && q.i && gap(q, scorer) < 26)
        target(q, to.x + (q.i % 3 - 1) * 1.8, to.z + (q.z > 34 ? -3 : 3), 5.3, 'celebrate');
    }
    return true;
  }
  if (hitCrossbar) {
    // True 3D cylindrical crossbar reflection in (x, y) plane: upper face pops UP, lower face slams DOWN into box!
    const inSign = Math.sign(dx || (goalLineX > 50 ? 1 : -1));
    let nx = -inSign, ny = clamp((h - 2.44) / 0.21, -0.86, 0.86);
    const nL = Math.max(0.01, len(nx, ny)); nx /= nL; ny /= nL;
    const dot = b.vx * nx + b.vy * ny;
    if (dot < 0) {
      b.vx = (b.vx - 2 * dot * nx) * 0.74;
      b.vy = (b.vy - 2 * dot * ny) * 0.74;
    } else {
      b.vx *= -0.68; b.vy = ny > 0 ? Math.abs(b.vy) * 0.72 + 2.2 : -Math.abs(b.vy) * 0.65 - 1.4;
    }
    b.vz *= 0.84;
    b.x = clamp(goalLineX - inSign * 0.18, 0.18, 104.82);
    w.flight = null; note(w, 'post', w.last, { bar: true, bounceUp: b.vy > 0 }); spur(w); return true;
  }
  if (hitUpright) {
    // True 3D cylindrical upright reflection in (x, z) plane!
    const inSign = Math.sign(dx || (goalLineX > 50 ? 1 : -1));
    const postZ = 34 + (cross >= 34 ? 3.66 : -3.66);
    let nx = -inSign, nz = clamp((cross - postZ) / 0.21, -0.88, 0.88);
    const nL = Math.max(0.01, len(nx, nz)); nx /= nL; nz /= nL;
    const dot = b.vx * nx + b.vz * nz;
    if (dot < 0) {
      b.vx = (b.vx - 2 * dot * nx) * 0.74;
      b.vz = (b.vz - 2 * dot * nz) * 0.74;
    } else {
      b.vx *= -0.68; b.vz *= 0.82;
    }
    b.vy *= 0.82;
    b.x = clamp(goalLineX - inSign * 0.18, 0.18, 104.82);
    w.flight = null; note(w, 'post', w.last, { bar: false }); spur(w); return true;
  }
  note(w, 'behind', w.last, { overBar: width < 4.5 && h >= 2.44, crossH: +h.toFixed(2) });
  if (s === last) stop(w, 'goalKick', 1 - s, depth(w, 1 - s, 5.5), cross < 34 ? 28 : 40);
  else {
    if (w.teamStats?.[s]) w.teamStats[s].corners++;
    stop(w, 'corner', s, ex, clamp(cross < 34 ? 0 : 68, 0, 68));
  }
  return true;
}

function keepers(w) {
  for (const squad of w.teams) {
    const g = squad.find(p => !p.out && !p.i); if (!g || g === w.own || w.t < g.lock || w.t < g.next) continue;
    const b = w.ball, s = g.s, d = dir(w, s), x = depth(w, s, b.x), dist = gap(g, b);
    const isMiracle = hasSkill(g, 'miracle_save');
    const isSweeperSkill = hasSkill(g, 'sweeper_gk');
    const isSweeper = isSweeperSkill || g.styleTag === '清道夫门将';
    read(w, g, x < 36 ? (isMiracle || isSweeperSkill ? 0.06 : 0.075) : (isMiracle ? 0.16 : 0.22));
    if (x < 36) { g.face = bearing(b.x - g.x, b.z - g.z); g.faceUntil = w.t + 0.26; }

    // Continuous Direct-Shot Solid Angle vs Central Cutback Threat -> Pure Angle-Bisector Stance
    const uBall = Math.abs(b.z - 34);
    const alphaBall = Math.atan2(7.32 * Math.max(0.8, x), Math.max(0.5, x * x + uBall * uBall - 13.3956));
    const wideFactor = clamp((uBall - 7.0) / 10.5, 0, 1);
    let cutbackThreat = 0;
    if (x < 32 && wideFactor > 0.05) {
      for (const opp of w.teams[1 - s]) {
        if (!opp.i || opp.out || opp === w.own) continue;
        if (depth(w, s, opp.x) < 18.5 && Math.abs(opp.z - 34) < 11.8) {
          const [, defGap] = nearest(w, s, opp, true);
          cutbackThreat += wideFactor * clamp((defGap - 0.9) / 3.4, 0.22, 1.0);
        }
      }
    }
    const sweepGkD = isSweeper ? clamp(x * (isSweeperSkill ? 0.27 : 0.25), 2.8, isSweeperSkill ? 19.2 : 17.8) : clamp(x * 0.17, 1.6, 12.2);
    const shotStanceD = clamp(
      (0.68 + x * (isSweeper ? 0.20 : 0.155)) * clamp(0.46 + alphaBall * 1.35, 0.46, 1.16) / (1 + cutbackThreat * 0.88),
      0.55,
      isSweeper ? 7.8 : 5.6
    );
    const attackBlend = clamp((32 - x) / 6.0, 0, 1);
    const baseGkD = sweepGkD + (shotStanceD - sweepGkD) * attackBlend;
    const baseBis = gkBisectorZ(x, b.z, baseGkD, 0.075);
    let to = pos(w, s, baseBis.d, baseBis.z);
    let job = 'keeper';
    let pace = x < 26 ? (isSweeperSkill ? 6.45 : isSweeper ? 6.10 : 5.65) : (isSweeperSkill ? 5.65 : isSweeper ? 5.2 : 4.6);

    // 1. Receiving intentional back-pass from teammate
    if (!w.own && w.flight?.to === g.id) {
      const t = clamp(((g.x - b.x) * b.vx + (g.z - b.z) * b.vz) / Math.max(1, b.vx * b.vx + b.vz * b.vz), 0, 2.8);
      go(g, { x: b.x + b.vx * t, z: b.z + b.vz * t }, 7.4, 'receive-run'); g.next = w.t + 0.056; continue;
    }
    // 2. Own-possession build-up support: step off goal line (sweepers push to edge of box to act as +1 outlet!)
    if (w.own && w.own.s === s && x < 68) {
      const buildX = isSweeper ? clamp(6.4 + x * 0.21, 8.2, isSweeperSkill ? 19.8 : 18.6) : clamp(4.8 + x * 0.18, 6.0, 12.8);
      const buildZ = 34 + clamp((b.z - 34) * 0.16, -3.4, 3.4);
      to = pos(w, s, buildX, buildZ);
      job = 'keeper-build';
      pace = isSweeper ? 5.6 : 5.0;
    }
    // 3. Shot-stopping perpendicular ray intercept (preserves angle-cutting stance outside posts without pulling back to z=37.35!)
    if (!w.own && w.flight?.type === 'shot' && w.flight?.s !== s && b.vx * d < -0.5) {
      const tLine = x / Math.max(0.5, -b.vx * d);
      if (tLine > 0 && tLine < 1.85) {
        const meetAtLine = b.z + b.vz * tLine;
        if (Math.abs(meetAtLine - 34) < 5.6) {
          const v2 = Math.max(1, b.vx * b.vx + b.vz * b.vz);
          const tPerp = clamp(((g.x - b.x) * b.vx + (g.z - b.z) * b.vz) / v2, 0.02, Math.min(1.75, tLine));
          const ix = b.x + b.vx * tPerp;
          const iz = b.z + b.vz * tPerp;
          const iDepth = clamp(depth(w, s, ix), 0.35, 16.2);
          to = pos(w, s, iDepth, clamp(iz, 17.5, 50.5));
          job = 'save';
          pace = isMiracle ? 8.4 : 7.9;
        }
      }
    }
    // 3b. Aggressive goalkeeper aerial cross / corner / attacking-FK claim into the box (high deliveries only)!
    if (job !== 'save' && !w.own && w.flight && w.flight.s !== s && !w.flight.lowCross
      && (w.flight.cross || w.flight.hit?.restart === 'corner' || w.flight.hit?.restart === 'free' || w.flight.hit?.longThrow) && b.y >= 0.56) {
      const tAir = clamp(0.44 + Math.max(0, b.vy) * 0.11, 0.36, 0.90);
      const meetX = clamp(b.x + b.vx * tAir, 0.8, 104.2);
      const meetZ = clamp(b.z + b.vz * tAir, 20.5, 47.5);
      const maxClaimD = isSweeperSkill ? 15.6 : isSweeper ? 14.8 : 12.4;
      const maxClaimR = isSweeperSkill ? 16.4 : isSweeper ? 15.6 : 13.4;
      if (depth(w, s, meetX) < maxClaimD && Math.abs(meetZ - 34) < 13.4 && gap(g, { x: meetX, z: meetZ }) < maxClaimR) {
        to = { x: meetX, z: meetZ };
        job = 'claim';
        pace = isMiracle ? 8.5 : isSweeperSkill ? 8.7 : isSweeper ? 8.4 : 8.0;
      }
    }
    // 4. Sweeper-Keeper: collect loose balls in box, sweep through-balls behind backline, or advance along angle-bisector on 1v1s!
    if (job !== 'save' && job !== 'claim') {
      if (!w.own && inbox(w, s, b) && dist < 15.2 && len(b.vx, b.vz) < 16.5 && w.flight?.from !== g.id) {
        to = { x: clamp(b.x + b.vx * 0.24, 0.6, 104.4), z: clamp(b.z + b.vz * 0.24, 14.0, 54.0) };
        job = 'collect';
        pace = isSweeperSkill ? 8.65 : isSweeper ? 8.3 : 7.8;
      } else if (!w.own && w.flight?.s !== s && w.flight?.type !== 'shot' && x < (isSweeperSkill ? 44 : isSweeper ? 42 : 32) && uBall < 25) {
        const leadT = clamp(0.42 + ((g.mental || 5.5) - 5.0) * 0.05 + (isSweeper ? 0.10 : 0) + (isSweeperSkill ? 0.05 : 0), 0.38, 0.86);
        const meet = { x: clamp(b.x + b.vx * leadT, 1, 104), z: clamp(b.z + b.vz * leadT, 6, 62) };
        const meetD = depth(w, s, meet.x);
        const maxSweepD = isSweeperSkill ? 31.5 : isSweeper ? 29.5 : 21.0;
        if (meetD < maxSweepD) {
          let oppArr = 99;
          for (const opp of w.teams[1 - s]) {
            if (!opp.i || opp.out) continue;
            const a = arrival(opp, meet);
            if (a < oppArr) oppArr = a;
          }
          let defArr = 99;
          for (const q of squad) {
            if (!q.i || q.out) continue;
            const a = arrival(q, meet);
            if (a < defArr) defArr = a;
          }
          const gkArr = arrival(g, meet);
          const defComfortablyFirst = defArr < oppArr - 0.18 && defArr < gkArr + 0.12;
          const sweepEdge = isSweeperSkill ? 0.38 : isSweeper ? 0.28 : 0.14;
          if (!defComfortablyFirst && (gkArr < oppArr + sweepEdge || (meetD < 17.5 && gkArr < oppArr + 0.38))) {
            to = meet; job = 'sweep'; pace = isMiracle ? 8.8 : isSweeperSkill ? 9.05 : isSweeper ? 8.75 : 8.2;
          }
        }
      } else if (w.own && w.own.s !== s && x < (isSweeperSkill ? 31.0 : isSweeper ? 29.5 : 25.0) && uBall < 25.5) {
        const ownGoalCenter = pos(w, s, 0, 34);
        const goalSideDef = squad.filter(q => {
          if (!q.i || q.out || depth(w, s, q.x) >= x - 0.35) return false;
          const [tL, hL] = aimLine(b, ownGoalCenter, q);
          return tL > 0.02 && tL < 0.98 && hL < 3.9;
        }).length;
        const tightFrontDef = squad.some(q => q.i && !q.out && depth(w, s, q.x) < x - 0.3 && gap(q, b) < 3.0);
        const heavyTouchLoose = Boolean(w.own.lastTrapHeavy && (w.t - (w.own.lastTrapAt ?? -99)) < 0.85 && x < 21.5);
        const clean1v1 = goalSideDef === 0 && x < (isSweeperSkill ? 30.0 : isSweeper ? 28.5 : 24.5);
        const boxFreeShot = x < 16.5 && uBall < 17.5 && !tightFrontDef;
        if (clean1v1 || boxFreeShot || heavyTouchLoose) {
          const projX = clamp(b.x + (w.own.vx || 0) * 0.24, 0.8, 104.2);
          const projZ = clamp(b.z + (w.own.vz || 0) * 0.24, 9.0, 59.0);
          const pD = depth(w, s, projX);
          const curGkD = depth(w, s, g.x);
          if (heavyTouchLoose || (pD <= 14.5 && cutbackThreat < 0.65 && dist < 10.5)) {
            const smD = clamp(pD - 0.55, 0.85, 14.2);
            const smBis = gkBisectorZ(pD, projZ, smD, 0.06);
            to = pos(w, s, smBis.d, smBis.z);
            job = 'rush';
            pace = isMiracle ? 8.7 : isSweeperSkill ? 8.95 : isSweeper ? 8.6 : 8.15;
          } else {
            const rushRatio = clamp(0.60 - cutbackThreat * 0.20, 0.26, 0.60);
            const maxRushD = (isSweeperSkill ? 16.5 : isSweeper ? 15.5 : 13.0) / (1 + cutbackThreat * 0.45);
            const cutD = clamp(Math.max(curGkD + 0.55, pD * rushRatio), 1.25, maxRushD);
            const cutBis = gkBisectorZ(pD, projZ, cutD, 0.075);
            to = pos(w, s, cutBis.d, cutBis.z);
            job = 'rush';
            pace = isMiracle ? 8.5 : isSweeperSkill ? 8.80 : isSweeper ? 8.45 : 7.95;
          }
        } else if (dist < 15.5 && x < 19.5) {
          const setD = clamp(Math.max(depth(w, s, g.x) * 0.85, (x * 0.34) / (1 + cutbackThreat * 0.85)), 0.90, 7.2);
          const setBis = gkBisectorZ(x, b.z, setD, 0.08);
          to = pos(w, s, setBis.d, setBis.z);
          job = 'rush';
          pace = 7.4;
        }
      }
    }
    go(g, to, pace, job);
  }
}

function keeperTouch(w) {
  const b = w.ball;
  for (const team of w.teams) {
    const g = team[0]; if (w.flight?.s === g.s && w.flight.type === 'pass') continue;
    if (g.out || !inbox(w, g.s, b) || g.ready > w.t || w.flight?.from === g.id && w.t < w.flight.ignore) continue;
    const dist = gap(g, b), v = len(b.vx, b.vz);
    const incoming = -b.vx * dir(w, g.s);
    const crossAtLine = incoming > 2 ? (b.z + b.vz * depth(w, g.s, b.x) / incoming) : b.z;
    const inLine = incoming > 3 && Math.abs(crossAtLine - 34) < 4.25;
    const isMiracleGk = hasSkill(g, 'miracle_save');
    const isSweeperSkill = hasSkill(g, 'sweeper_gk');
    const shot = w.flight?.type === 'shot' || !!w.flight && inLine;

    // V8.4-C.10 #21: Penalty kick goalkeeper pre-dive guess (commits early; wrong-way guess dives opposite, stay-center catches Panenka!)
    if (shot && w.flight?.hit?.restart === 'penalty' && w.penGuess && w.penGuess.side === g.s && w.t <= w.penGuess.until) {
      const shotSide = Math.abs(crossAtLine - 34) < 0.85 ? 0 : (crossAtLine > 34 ? 1 : -1);
      if (w.penGuess.dir !== 0 && shotSide !== 0 && w.penGuess.dir !== shotSide) {
        if (g.didDive !== w.flight && depth(w, g.s, b.x) < 6.5) {
          g.didDive = w.flight;
          note(w, 'dive', g, { dist: 2.3, dx: 0, dz: w.penGuess.dir * 2.4, y: 0.95, fullStretch: true, penWrongWay: true });
          g.lock = w.t + 0.48; g.ready = w.t + 0.56;
        }
        continue;
      }
      if (w.flight.shotStyle === 'panenka' && w.penGuess.dir !== 0 && g.didDive !== w.flight && depth(w, g.s, b.x) < 7.5) {
        // Goalkeeper dived early out of the way of an audacious Panenka down the middle!
        g.didDive = w.flight;
        note(w, 'dive', g, { dist: 2.4, dx: 0, dz: w.penGuess.dir * 2.4, y: 0.85, fullStretch: true, penWrongWay: true });
        g.lock = w.t + 0.52; g.ready = w.t + 0.60;
        continue;
      }
    }

    // V8.4-C.10 #15 + V6.2.6 + V1.1: Goalkeeper aerial cross / corner / attacking-FK / long-throw claim OR two-fist punch (high aerial balls only — low driven crosses flash past!)
    const isSweeperGk = isSweeperSkill || g.styleTag === '清道夫门将';
    const isCrossBall = Boolean(w.flight && w.flight.s !== g.s && w.flight.type !== 'shot' && !w.flight.lowCross && (w.flight.cross || w.flight.hit?.restart === 'corner' || w.flight.hit?.restart === 'free' || w.flight.hit?.longThrow));
    if (isCrossBall && b.y >= 0.56 && depth(w, g.s, b.x) < (isSweeperGk ? 15.2 : 14.0) && Math.abs(b.z - 34) < 13.8 && dist <= Math.min(2.60, 2.24 + 0.044 * g.keep + (isSweeperGk ? 0.14 : 0) + (isMiracleGk ? 0.14 : 0)) && b.y <= (3.08 + 0.045 * g.keep)) {
      const crowdOpps = w.teams[1 - g.s].filter(q => !q.out && gap(q, b) < 2.5).length;
      const claimProb = clamp(0.54 + 0.032 * g.keep + (isMiracleGk ? 0.14 : 0) + (isSweeperSkill ? 0.12 : 0) - crowdOpps * 0.24, 0.20, 0.92);
      const swAce = isSweeperSkill ? recordAceTrigger(w, g, 'sweeper_gk', '出击摘球') : null;
      if (crowdOpps <= 1 && w.rand() < claimProb) {
        note(w, 'catch', g, { dist, shot: false, crossClaim: true, y: +b.y.toFixed(2), dx: b.x - g.x, dz: b.z - g.z, ...(swAce ? { aceId: swAce.aceId, aceName: swAce.aceName } : {}) });
        w.off = null;
        gain(w, g, { catchHands: true });
        g.handsStart = w.t;
        g.hands = w.t + 1.25 + 0.55 * w.rand();
        g.next = g.hands; g.touch = g.hands;
        const carryTo = pos(w, g.s, clamp(depth(w, g.s, g.x) + 2.4, 6.0, 12.0), clamp(g.z, 20, 48));
        target(g, carryTo.x, carryTo.z, 2.5, 'hands');
        g.handsMoveAt = w.t + 0.22;
        b.vx = b.vz = b.vy = 0;
        spur(w); return true;
      } else {
        // Crowded 6-yard box: decisive two-fist punch 14–21m outward toward the flank!
        const outWide = (b.z >= 34 ? 1 : -1) * (8.5 + w.rand() * 7.5);
        const outFwd = 13.5 + w.rand() * 6.5;
        strike(b, b.x + dir(w, g.s) * outFwd, b.z + outWide, clamp(14.8 + w.rand() * 4.5, 14.5, 19.8), 3.2 + w.rand() * 1.4);
        const pHit = note(w, 'save', g, { dist, shot: false, punch: true, crossClaim: true, y: +b.y.toFixed(2), dx: b.x - g.x, dz: b.z - g.z, ...(swAce ? { aceId: swAce.aceId, aceName: swAce.aceName } : {}) });
        w.last = g; g.ready = w.t + 0.36; g.lock = w.t + 0.26;
        w.flight = { type: 'deflect', from: g.id, s: g.s, time: w.t, ignore: w.t + 0.34, hit: pHit };
        spur(w); return true;
      }
    }

    // Do not dive-parry clearly wide shots (>1m outside the post) into unnecessary corners or box rebounds
    if (shot && incoming > 2 && Math.abs(crossAtLine - 34) > 4.65 && dist > 0.72) continue;
    // V6.2.2 Low-Tier GK Differentiation: anchored at keep>=8.2 (elite unchanged), lower-tier GKs have shorter dive reach, slower reaction, and spill more rebounds!
    const keepGap = Math.max(0, 8.2 - g.keep);
    const reach = shot ? (1.94 + 0.032 * g.keep - keepGap * 0.042 + (isMiracleGk ? 0.18 : 0)) : 1.04;

    // V8.4-C.10 #13: ALWAYS launch a desperate full-stretch dive on beaten corner shots passing GK's plane (eliminates 50% statue-watching goals!)
    if (shot && incoming > 2 && Math.abs(crossAtLine - 34) <= 4.35 && b.y <= 2.95 && dist > reach && dist <= 5.4 && g.didDive !== w.flight) {
      const dxD = b.x - g.x, dzD = b.z - g.z, rvxD = b.vx - g.vx, rvzD = b.vz - g.vz;
      const spdD = Math.max(1, len(rvxD, rvzD)), alongD = -(dxD * rvxD + dzD * rvzD) / spdD;
      if (alongD <= 0.65 + spdD * DT * 1.8 || depth(w, g.s, b.x) <= 2.8) {
        g.didDive = w.flight;
        note(w, 'dive', g, { dist: +dist.toFixed(2), dx: dxD, dz: dzD, y: +b.y.toFixed(2), fullStretch: true });
        g.lock = Math.max(g.lock, w.t + 0.30);
      }
    }

    if (dist > reach || b.y > 2.42 + 0.042 * g.keep + (isMiracleGk ? 0.16 : 0)) continue;
    if (dist > 0.79 && v < 6) continue;
    if (shot) {
      const dx = b.x - g.x, dz = b.z - g.z, rvx = b.vx - g.vx, rvz = b.vz - g.vz;
      const speed = Math.max(1, len(rvx, rvz)), along = -(dx * rvx + dz * rvz) / speed;
      if (along > 0.27 + speed * DT * 0.68 && depth(w, g.s, b.x) > speed * DT) continue;
      const lateral = Math.abs(dx * rvz - dz * rvx) / speed;
      if (lateral > reach - 0.61 * Math.max(0, b.y - 1.57) - 0.105 * Math.max(0, 0.6 - b.y) || b.y > 2.50 + (isMiracleGk ? 0.16 : 0)) continue;
    }
    const shotAcePen = Number(w.flight?.gkMod || 0);
    const shotDist = Number(w.flight?.shotDist ?? 16);
    const isComboShot = Boolean(w.flight?.shotCombo);
    const gkLatSpd = Math.abs(g.vz || 0);
    // V6.2.2 3-Zone Physical GK Reaction Curve:
    //  - Long shots (>=17.5m): ample flight time -> GK steadier (+0.05..+0.115), stops blind long-shot spam;
    //  - Solo straight-line counter 1v1 (no recent combo & GK set): 0.0 penalty (counter never becomes OP);
    //  - Box combination / cutback / lateral-shift close finish (<=15.8m): short reaction + lateral weight shift -> realistic finishing reward!
    const reactAdj = shotDist >= 17.5
      ? clamp(0.045 + (shotDist - 17.5) * 0.011, 0.045, 0.125)
      : (shotDist <= 15.8 && (isComboShot || gkLatSpd >= 1.7))
        ? (-clamp((16.2 - shotDist) / 9.0, 0.28, 1.0) * (isComboShot ? 0.22 : 0.14) - clamp((gkLatSpd - 1.5) * 0.025, 0, 0.05))
        : 0;
    const autoBodyDist = (shotAcePen < -0.10 || reactAdj <= -0.11 || keepGap >= 2.0) ? 0.26 : 0.54;
    if (shot && dist > autoBodyDist && g.testShot !== w.flight) {
      g.testShot = w.flight;
      const gkSaveBias = w.options?.gkSaveBias || 0;
      const gkForm = 0.025 * clamp(g.formTier || 0, -2, 2);
      const gkAce = isMiracleGk ? 0.115 : 0;
      const lowGkSavePen = -keepGap * 0.032;
      g.missed = w.rand() > clamp(0.735 + 0.018 * g.keep + lowGkSavePen + gkForm + gkAce + shotAcePen + reactAdj - 0.178 * dist - 0.013 * Math.max(0, v - 16) + gkSaveBias, 0.12, 0.986);
    }
    if (shot && g.testShot === w.flight && g.missed && dist > autoBodyDist) {
      if (g.didDive !== w.flight) { g.didDive = w.flight; note(w, 'dive', g, { dist, dx: b.x - g.x, dz: b.z - g.z, y: +b.y.toFixed(2), fullStretch: true }); }
      continue;
    }
    // V8.4-C.10 #15 + V6.2.2: Clean shot catch rate scales down for lower-tier GKs (more live rebounds & box scrambles!)
    const takeProb = clamp((isMiracleGk ? 0.48 : 0.40) - keepGap * 0.068, 0.12, 0.48);
    const take = dist < 1.38 && b.y < 2.08 && (!shot || (v < 34.5 && w.rand() < takeProb));
    if (shot && w.teamStats) {
      w.teamStats[g.s].saves++;
      w.teamStats[1 - g.s].onTarget++;
    }
    const miracleHit = shot && isMiracleGk && (dist > 0.45 || v > 15 || Boolean(w.flight?.aceId));
    const gkAceInfo = miracleHit ? recordAceTrigger(w, g, 'miracle_save', take ? '神扑没收' : '门线神扑') : null;
    note(w, take ? 'catch' : 'save', g, {
      dist, shot, dx: b.x - g.x, dz: b.z - g.z, y: +b.y.toFixed(2),
      ...(gkAceInfo ? { aceId: gkAceInfo.aceId, aceName: gkAceInfo.aceName } : {}),
    });
    if (take) {
      w.off = null;
      gain(w, g, { catchHands: true });
      g.handsStart = w.t;
      g.hands = w.t + 1.35 + 0.65 * w.rand();
      g.next = g.hands;
      g.touch = g.hands;
      // Actively carry ball in hands 2-4 natural strides away from nearest pressing opponent toward clean box space!
      const [nearOpp, nearOppD] = nearest(w, 1 - g.s, g);
      const curD = depth(w, g.s, g.x);
      const carryD = clamp(curD + 2.8, 6.2, 12.6);
      const awaySide = nearOpp && nearOppD < 12
        ? (g.z >= nearOpp.z ? 1 : -1)
        : (g.z < 34 ? -1 : 1);
      const carryZ = clamp(g.z + awaySide * (nearOpp && nearOppD < 9 ? 3.8 : 1.8), 19.0, 49.0);
      const carryTo = pos(w, g.s, carryD, carryZ);
      target(g, carryTo.x, carryTo.z, 2.75, 'hands');
      g.handsMoveAt = w.t + 0.22;
      g.face = bearing(dir(w, g.s), (34 - g.z) * 0.04);
      g.faceUntil = w.t + 0.35;
      b.vx = b.vz = 0;
    } else {
      if (w.flight?.type === 'shot') w.deflected = w.by[w.flight.from];
      // Always push parries AWAY from goal center (z=34) so a keeper never palms a save across the goalmouth or into own net!
      const awaySide = Math.abs(b.z - 34) > 0.35 ? (b.z >= 34 ? 1 : -1) : (b.z >= g.z ? 1 : -1);
      const stretch = clamp(Math.abs(b.z - g.z) / 1.55 + 0.17 * Math.abs(b.y - 1.15) + 0.035 * Math.max(0, v - 18));
      // V8.4-C.10 #12: Balance live rebounds (~39-46%) vs fingertip tips over post for corners (~54-61%)!
      const edge = shot && w.rand() < (isMiracleGk ? (0.46 + 0.11 * stretch) : (0.47 + 0.11 * stretch));
      if (edge) {
        // Fingertip tip cleanly outside the far side of the goalpost (|z-34| >= 5.6m at goal line -> corner, zero own-net parries!)
        const curDepth = depth(w, g.s, b.x);
        const goalLineX = pos(w, g.s, -1.8, 34).x;
        const safePostZ = 34 + awaySide * (5.6 + w.rand() * 2.8 + Math.max(0, curDepth - 1.5) * 0.65);
        const tipSpd = clamp(v * (isMiracleGk ? 0.72 : 0.66), 13.0, 20.5);
        strike(b, goalLineX, safePostZ, tipSpd, 2.2 + w.rand() * 2.1);
      } else {
        // Live playable parry into the box flank for authentic follow-up rebounds & double saves!
        const outFwd = (isMiracleGk ? 6.2 : 3.0) + w.rand() * (isMiracleGk ? 4.2 : 3.6);
        const outWide = awaySide * ((isMiracleGk ? 7.2 : 3.8) + w.rand() * (isMiracleGk ? 4.5 : 4.2));
        const parrySpd = clamp(v * (isMiracleGk ? 0.50 : 0.36), isMiracleGk ? 10.2 : 6.4, isMiracleGk ? 16.5 : 13.5);
        strike(b, b.x + dir(w, g.s) * outFwd, b.z + outWide, parrySpd, 1.15 + w.rand() * 1.35);
      }
      // V8.4-C.10 #12: Fast goalkeeper spring-up (0.34s ready / 0.26s lock) so dramatic Double Saves happen!
      w.flight = null; w.last = g; g.ready = w.t + 0.34; g.lock = w.t + 0.26;
    }
    spur(w); if (take) g.next = g.hands;
    return true;
  }
  return false;
}

function moveTo(p, q) {
  p.x = clamp(q.x, 0.18, 104.82); p.z = clamp(q.z, 0.18, 67.82); p.tx = p.x; p.tz = p.z;
  p.vx = p.vz = 0; p.ready = p.hands = p.lock = p.faceUntil = 0; p.job = 'restart'; p.pending = p.idea = null;
}

function pickDutyTaker(w, s, kind, active, X) {
  const b = w.ball;
  const outfield = active.filter(p => p.i);
  const pool = outfield.length ? outfield : active;
  const duties = w.duties?.[s] || {};
  if (kind === 'penalty') {
    if (duties.penalty) {
      const exact = pool.find(p => p.uid === duties.penalty);
      if (exact) return exact;
    }
    return pool.slice().sort((p, q) =>
      (q.shoot * 3 + q.mental * 1.4 + (hasSkill(q, 'set_piece') ? 14 : hasSkill(q, 'poacher') ? 5 : 0))
      - (p.shoot * 3 + p.mental * 1.4 + (hasSkill(p, 'set_piece') ? 14 : hasSkill(p, 'poacher') ? 5 : 0))
    )[0];
  }
  if (kind === 'corner') {
    if (duties.corner) {
      const exact = pool.find(p => p.uid === duties.corner);
      if (exact) return exact;
    }
    return pool.slice().sort((p, q) =>
      (q.pass * 2.8 + q.control + (hasSkill(q, 'set_piece') ? 15 : hasSkill(q, 'whipped_cross') ? 10 : hasSkill(q, 'trivela_switch') ? 6 : 0))
      - (p.pass * 2.8 + p.control + (hasSkill(p, 'set_piece') ? 15 : hasSkill(p, 'whipped_cross') ? 10 : hasSkill(p, 'trivela_switch') ? 6 : 0))
    )[0];
  }
  if (kind === 'free' && X >= 65) {
    if (duties.freeKick) {
      const exact = pool.find(p => p.uid === duties.freeKick);
      if (exact) return exact;
    }
    return pool.slice().sort((p, q) =>
      (q.pass * 2.1 + q.shoot * 2.1 + (hasSkill(q, 'set_piece') ? 16 : hasSkill(q, 'finesse_curler') ? 8 : hasSkill(q, 'long_shot') ? 5 : 0))
      - (p.pass * 2.1 + p.shoot * 2.1 + (hasSkill(p, 'set_piece') ? 16 : hasSkill(p, 'finesse_curler') ? 8 : hasSkill(p, 'long_shot') ? 5 : 0))
    )[0];
  }
  return pool.slice().sort((p, q) => gap(p, b) - gap(q, b))[0];
}

function pickSetPieceRoutine(w, s, kind, weightedPool) {
  w.lastSetPieceRoutine ||= [{}, {}];
  const prev = w.lastSetPieceRoutine[s][kind] || null;
  // Soft variety weighting (NEVER hard-ban direct_shot or optimal routines with x.id !== prev!)
  const pool = weightedPool.map(x => ({
    id: x.id,
    w: Math.max(0.01, x.id === prev ? x.w * (x.id === 'direct_shot' ? 0.78 : 0.52) : x.w),
  }));
  const total = pool.reduce((sum, x) => sum + x.w, 0);
  let r = w.rand() * total;
  let chosen = pool[0].id;
  for (const item of pool) {
    r -= item.w;
    if (r <= 0) { chosen = item.id; break; }
  }
  w.lastSetPieceRoutine[s][kind] = chosen;
  return chosen;
}

export function setup(w, r) {
  // Apply any queued substitutions cleanly at dead-ball restart!
  flushSubstitutions(w);
  const { kind, s, x, z } = r, d = dir(w, s), X = depth(w, s, x);
  const b = w.ball; Object.assign(b, { x, z, y: R, vx: 0, vz: 0, vy: 0, spinY: 0, spinTop: 0 });
  w.setPieceRuns = null;
  w.setPiecePlan = null;
  w.wallIds = null;
  w.wallJumpWindow = null;
  w.pendingAdvantage = null;
  w.shortCornerMateId = null;
  w.edgeCutbackMateId = null;
  w.fkLayoffMateId = null;
  w.gkFbChipId = null;
  for (const p of w.players) p.runArrow = null;
  const a = w.teams[s].filter(p => !p.out), def = w.teams[1 - s].filter(p => !p.out);
  const ord = w.orders?.[s] || 'balanced';
  const pick = kind === 'goalKick' ? a[0]
    : kind === 'kickoff' ? a.find(p => p.i === 9) || a.at(-1)
    : pickDutyTaker(w, s, kind, a, X);
  let routine = kind;
  if (kind === 'kickoff') {
    for (const p of w.players) {
      const isKickingBack = p.s === s && p.i && p.back;
      const xx = !p.i ? 3 : isKickingBack ? (p.wide ? 32.5 : 26.5) : 24 + 21 * p.band;
      const zz = !p.i ? 34 : isKickingBack ? (34 + Math.sign(p.lane || 1) * (p.wide ? 23.5 : 11.5)) : 34 + p.lane * (p.wide ? 23 : 15);
      moveTo(p, pos(w, p.s, xx, zz));
    }
    const mate = a.find(p => p.i === 6) || a[2];
    if (mate && mate !== pick) moveTo(mate, pos(w, s, 38.5, 35.4));
    const mate2 = a.find(p => p.i === 5 && p !== pick && p !== mate);
    if (mate2) moveTo(mate2, pos(w, s, 34.5, 28.5));
  } else if (kind === 'goalKick') {
    // V6.2.6: 4 organic goal-kick build-up variations (split short, Pep/Arteta wide FB chip, midfield pivot switch, long target #9)
    routine = pickSetPieceRoutine(w, s, 'goalKick', [
      { id: 'split_short', w: (ord === 'possession' || ord === 'balanced') ? 3.2 : ord === 'attack' ? 2.4 : 1.0 },
      { id: 'fb_chip', w: (ord === 'possession' || ord === 'wing' || ord === 'attack') ? 2.5 : 1.4 },
      { id: 'mid_switch', w: 1.9 },
      { id: 'long_target', w: (ord === 'defend' || ord === 'counter') ? 4.2 : ord === 'wing' ? 1.5 : 0.7 },
    ]);
    const cbs = a.filter(p => p.i && p.back && !p.wide);
    const fbs = a.filter(p => p.i && p.back && p.wide);
    const dm = a.find(p => p.i && !p.back && !p.front) || null;
    const chipFb = fbs.length ? fbs[Math.floor(w.rand() * fbs.length)] : null;
    if (routine === 'fb_chip' && chipFb) w.gkFbChipId = chipFb.id;
    for (const p of w.players) {
      const far = p.s !== s;
      if (!p.i) { moveTo(p, pos(w, p.s, 4, 34)); continue; }
      if (!far && p === cbs[0]) { moveTo(p, pos(w, s, routine === 'long_target' ? 20.5 : 14.2, routine === 'split_short' ? 18.0 : 21.5)); continue; }
      if (!far && p === cbs[1]) { moveTo(p, pos(w, s, routine === 'long_target' ? 20.5 : 14.2, routine === 'split_short' ? 50.0 : 46.5)); continue; }
      if (!far && routine === 'split_short' && p === dm) { moveTo(p, pos(w, s, 21.5, 34 + (w.rand() - 0.5) * 6)); continue; }
      if (!far && routine === 'fb_chip' && p === chipFb) {
        moveTo(p, pos(w, s, 32.5 + w.rand() * 4.5, p.lane < 0 ? 6.8 : 61.2));
        continue;
      }
      if (!far && routine === 'long_target' && p.front) {
        moveTo(p, pos(w, s, 49.0 + w.rand() * 7.0, clamp(34 + p.lane * 16, 12, 56)));
        continue;
      }
      // FIFA goal-kick rule: all opposing players must stay outside the penalty area (>=20m from goal line)
      const xx = far ? clamp(82 - p.band * 46, 21.5, 84) : 20 + p.band * 42;
      moveTo(p, pos(w, s, xx, clamp(34 + p.lane * 22 + (w.rand() - 0.5) * 3.5, 5, 63)));
    }
  } else if (kind === 'corner' || kind === 'penalty' || kind === 'free' && X > 60.5) {
    const penalty = kind === 'penalty', freekick = kind === 'free', corner = kind === 'corner';
    const side = z < 34 ? -1 : 1;
    const boxAttackers = [];
    let shortOpt = null;
    if (corner) {
      // V6.2.6: 5 distinct non-repeating corner routines
      routine = pickSetPieceRoutine(w, s, 'corner', [
        { id: 'near_flick', w: 2.3 },
        { id: 'far_overload', w: 2.3 },
        { id: 'edge_cutback', w: (ord === 'possession' || ord === 'attack') ? 2.1 : 1.5 },
        { id: 'short_play', w: ord === 'possession' ? 2.6 : (ord === 'balanced' || ord === 'wing') ? 1.9 : 1.2 },
        { id: 'classic_box', w: 2.0 },
      ]);
    } else if (freekick) {
      const DfkEst = len(105 - X, 34 - z);
      const canDirect = Math.abs(z - 34) <= 21.5 && DfkEst < (hasSkill(pick, 'set_piece') ? 33.5 : 30.5);
      // V6.2.6: 5 distinct non-repeating attacking FK routines
      routine = pickSetPieceRoutine(w, s, 'free_att', [
        ...(canDirect ? [{ id: 'direct_shot', w: hasSkill(pick, 'set_piece') ? 4.8 : 3.4 }] : []),
        { id: 'diagonal_far', w: 2.4 },
        { id: 'driven_near', w: 2.1 },
        { id: 'quick_layoff', w: (ord === 'possession' || ord === 'attack') ? 2.3 : 1.6 },
        { id: 'edge_switch', w: 1.5 },
      ]);
    }
    if (!penalty) {
      const attackers = a.filter(p => p.i && p !== pick);
      const backHold = attackers.filter(p => p.back && !p.wide).slice(0, 2);
      const boxCandidates = attackers.filter(p => !backHold.includes(p));
      const central = boxCandidates.slice().sort((u, v) =>
        ((hasSkill(v, 'aerial_king') ? 12 : 0) + v.head * 2 + v.strength)
        - ((hasSkill(u, 'aerial_king') ? 12 : 0) + u.head * 2 + u.strength)
      )[0];
      const rem1 = boxCandidates.filter(p => p !== central);
      const nearRunner = rem1.slice().sort((u, v) =>
        ((hasSkill(v, 'poacher') ? 8 : 0) + v.run + v.shoot) - ((hasSkill(u, 'poacher') ? 8 : 0) + u.run + u.shoot)
      )[0];
      const rem2 = rem1.filter(p => p !== nearRunner);
      const farRunner = rem2[0];
      const edgeShooter = rem2.slice(1).sort((u, v) =>
        ((hasSkill(v, 'long_shot') ? 12 : hasSkill(v, 'finesse_curler') ? 8 : 0) + v.shoot * 2) - ((hasSkill(u, 'long_shot') ? 12 : hasSkill(u, 'finesse_curler') ? 8 : 0) + u.shoot * 2)
      )[0];
      if (corner) {
        const rem3 = rem2.filter(p => p !== farRunner && p !== edgeShooter);
        shortOpt = rem3[0] || edgeShooter || null;
        if (shortOpt) w.shortCornerMateId = shortOpt.id;
        if (edgeShooter) w.edgeCutbackMateId = edgeShooter.id;
      } else if (freekick && routine === 'quick_layoff') {
        const layoffOpt = edgeShooter || rem2[1] || nearRunner || null;
        if (layoffOpt) w.fkLayoffMateId = layoffOpt.id;
      }

      const runMap = {};
      for (const [i, p] of attackers.entries()) {
        if (backHold.includes(p)) {
          moveTo(p, pos(w, s, 56 + 2.2 * i, 34 + (i % 2 ? 10 : -10)));
        } else if (corner && p === shortOpt && (routine === 'short_play' || w.rand() < 0.45)) {
          moveTo(p, pos(w, s, routine === 'short_play' ? 97.6 : 96.2, side < 0 ? (routine === 'short_play' ? 8.2 : 10.0) : (routine === 'short_play' ? 59.8 : 58.0)));
        } else if (freekick && routine === 'quick_layoff' && p.id === w.fkLayoffMateId) {
          // Teammate peels into half-space beside the wall for a sharp layoff or wall-bypass pass!
          const laySide = z < 34 ? 1 : -1;
          moveTo(p, pos(w, s, clamp(X + 4.8, 68, 93), clamp(z + laySide * 6.8, 10, 58)));
          runMap[p.id] = { tx: clamp(X + 10.5, 74, 96), tz: clamp(z + laySide * 5.2, 12, 56), kind: 'layoff' };
        } else if (p === central) {
          if (routine === 'far_overload' || routine === 'diagonal_far') {
            moveTo(p, pos(w, s, 89.2, 34 - side * 5.8));
            runMap[p.id] = { tx: 97.2, tz: 34 - side * 5.2, kind: 'far-post' };
          } else if (routine === 'near_flick' || routine === 'driven_near') {
            moveTo(p, pos(w, s, 91.5, 34 + side * 5.5));
            runMap[p.id] = { tx: 99.0, tz: 34 + side * 4.2, kind: 'near-post' };
          } else if (routine === 'edge_cutback') {
            moveTo(p, pos(w, s, 94.0, 34 + side * 2.5));
            runMap[p.id] = { tx: 99.5, tz: 34 + side * 3.0, kind: 'decoy' };
          } else {
            moveTo(p, pos(w, s, 90.0, 34 + (w.rand() - 0.5) * 2.2));
            runMap[p.id] = { tx: 97.6, tz: 34, kind: 'central-target' };
          }
          boxAttackers.push(p);
        } else if (p === nearRunner) {
          if (routine === 'far_overload') {
            moveTo(p, pos(w, s, 89.5, 34 + (w.rand() - 0.5) * 3));
            runMap[p.id] = { tx: 96.8, tz: 34 - side * 2.5, kind: 'central-target' };
          } else {
            moveTo(p, pos(w, s, 91.0, 34 + side * (routine === 'near_flick' ? 9.2 : 10.2)));
            runMap[p.id] = { tx: 99.0, tz: 34 + side * (routine === 'driven_near' ? 3.8 : 4.6), kind: 'near-post' };
          }
          boxAttackers.push(p);
        } else if (p === farRunner) {
          const farStartZ = routine === 'far_overload' ? (34 - side * 11.4) : (34 - side * 10.2);
          moveTo(p, pos(w, s, 88.8, farStartZ));
          runMap[p.id] = { tx: 97.0, tz: 34 - side * (routine === 'far_overload' ? 6.2 : 5.4), kind: 'far-post' };
          boxAttackers.push(p);
        } else if (p === edgeShooter) {
          if (routine === 'edge_cutback' || routine === 'edge_switch') {
            moveTo(p, pos(w, s, 83.2, 34 + side * 5.2));
            runMap[p.id] = { tx: 85.4, tz: 34 + side * 2.4, kind: 'edge' };
          } else {
            moveTo(p, pos(w, s, 81.5, 34 + (w.rand() - 0.5) * 4));
            runMap[p.id] = { tx: 84.5, tz: 34 - side * 2.2, kind: 'edge' };
          }
          boxAttackers.push(p);
        } else {
          moveTo(p, pos(w, s, 87.5 + w.rand() * 5.5, 34 + p.lane * 13));
          boxAttackers.push(p);
        }
      }
      // Genuine football exception: trailing by 1 in stoppage time of a high-stakes match -> GK joins the corner box (leaving own goal open on a counter!)
      const attUrg = matchUrgency(w, s);
      const fullS = Math.max(60, (w.halfSecs || 120) * 2);
      const attGk = a.find(p => !p.i && !p.out);
      if (corner && attGk && w.half === 2 && (w.t / fullS) >= 0.94 && attUrg.relDiff === -1 && attUrg.stakes >= 0.65) {
        moveTo(attGk, pos(w, s, 90.8, 34 - side * 2.4));
        runMap[attGk.id] = { tx: 97.6, tz: 34 - side * 1.4, kind: 'central-target' };
        boxAttackers.push(attGk);
      }
      w.setPieceRuns = { side: s, until: w.t + 3.0, map: runMap };
    } else {
      for (const [i, p] of a.entries()) {
        if (!p.i || p === pick) continue;
        moveTo(p, pos(w, s, p.back ? 56 + 1.6 * i : 82 - w.rand() * 4, 34 + p.lane * 13 + (w.rand() - 0.5) * 4));
      }
    }
    const wallList = [];
    const defGk = def.find(p => !p.i);
    if (defGk) moveTo(defGk, pos(w, s, penalty ? 104.84 : corner ? 103.8 : 103.5, corner ? 34 - side * 0.6 : 34));
    const defOut = def.filter(p => p.i);
    if (penalty) {
      for (const p of defOut) {
        moveTo(p, pos(w, s, p.front ? 62 : 81 - w.rand() * 4, 34 + p.lane * 13.5 + (w.rand() - 0.5) * 3.5));
      }
    } else if (freekick) {
      // V8.4-C.10 #20 + V6.2.5: Dynamic 1-4 man perpendicular FK wall (0.54m tight) — 65-72m diagonal delivery FKs use 1-2 man screen while keeping defenders on box markers!
      const Dfk = Math.max(1, len(105 - X, 34 - z));
      const inDirectWallZone = X > 72 || (X > 69 && Math.abs(z - 34) < 14);
      const wallCount = !inDirectWallZone ? (Math.abs(z - 34) > 18 ? 1 : 2)
        : (Dfk < 21.5 && Math.abs(z - 34) < 12) ? 4 : Dfk < 28 ? 3 : 2;
      const wallEligible = defOut.slice().sort((u, v) => {
        const uCb = (u.back && !u.wide) ? 1 : 0;
        const vCb = (v.back && !v.wide) ? 1 : 0;
        if (uCb !== vCb) return uCb - vCb; // Non-CBs strictly first!
        return (u.band < v.band ? 1 : -1); // Forwards & mids step into the wall
      });
      const wallMen = wallEligible.slice(0, Math.min(wallCount, defOut.length));
      const ux = (105 - X) / Dfk, uz = (34 - z) / Dfk;
      const px = -uz, pz = ux; // Perpendicular unit vector to ball->goal line!
      const wallCenterD = X + ux * 9.25;
      const wallCenterZ = z + uz * 9.25;
      const halfSpan = (wallMen.length - 1) * 0.5;
      for (let wi = 0; wi < wallMen.length; wi++) {
        const wp = wallMen[wi];
        const off = (wi - halfSpan) * 0.54;
        moveTo(wp, pos(w, s, wallCenterD + px * off, wallCenterZ + pz * off));
        wallList.push(wp.id);
      }
      const wallSet = new Set(wallMen);
      const restDef = defOut.filter(p => !wallSet.has(p));
      // Remaining defenders (including CBs!) strictly man-mark box attackers goal-side!
      const markPool = restDef.slice().sort((u, v) => (v.head + v.strength) - (u.head + u.strength));
      const usedDef = new Set();
      for (const att of boxAttackers) {
        const marker = markPool.find(m => !usedDef.has(m));
        if (!marker) break;
        usedDef.add(marker);
        const attD = depth(w, s, att.x);
        const latShift = att.z <= 34 ? 1.45 : -1.45;
        moveTo(marker, pos(w, s, clamp(attD + 0.35, 80, 102.5), clamp(att.z + latShift, 14, 54)));
      }
      for (const rem of restDef) {
        if (usedDef.has(rem)) continue;
        moveTo(rem, pos(w, s, rem.front ? 63 : 93, 34 + rem.lane * 12));
      }
    } else if (corner) {
      // V8.4-C.10 #19: Authentic Corner Defense — 1 counter outlet, 1 near-post zonal, tight shoulder-to-shoulder man-marking on EVERY box runner + 1 short-corner shadow!
      const usedDef = new Set();
      const outlet = defOut.slice().sort((u, v) => (v.front ? 8 : 0) + v.run - ((u.front ? 8 : 0) + u.run))[0];
      if (outlet) {
        usedDef.add(outlet);
        moveTo(outlet, pos(w, s, 61, 34 - side * 9));
      }
      const aerPool = defOut.filter(p => !usedDef.has(p)).sort((u, v) => (v.head * 1.6 + v.strength) - (u.head * 1.6 + u.strength));
      const zoneNear = aerPool[0];
      if (zoneNear) {
        usedDef.add(zoneNear);
        moveTo(zoneNear, pos(w, s, 99.8, 34 + side * 4.8));
      }
      const markers = defOut.filter(p => !usedDef.has(p)).sort((u, v) => (v.head + v.strength) - (u.head + u.strength));
      for (const att of boxAttackers) {
        const mk = markers.find(m => !usedDef.has(m));
        if (!mk) break;
        usedDef.add(mk);
        const attD = depth(w, s, att.x);
        const markD = clamp(attD + 0.25, 82, 102);
        const latShift = att.z <= 34 ? 1.45 : -1.45;
        const markZ = clamp(att.z + latShift, 14, 54);
        moveTo(mk, pos(w, s, markD, markZ));
      }
      for (const rem of defOut) {
        if (usedDef.has(rem)) continue;
        usedDef.add(rem);
        if (shortOpt) {
          moveTo(rem, pos(w, s, 92.8, side < 0 ? 12.8 : 55.2));
        } else {
          moveTo(rem, pos(w, s, 85.5, 34 - side * 5));
        }
      }
    }
    if (wallList.length) w.wallIds = wallList;
  } else if (kind === 'free') {
    // Midfield/own-half free kick: alternate between quick forward restart and composed build-up
    routine = (X >= 36 && X <= 64 && w.rand() < 0.34) ? 'quick_free' : 'build_free';
  } else if (kind === 'throw') {
    // V6.2.6: 4 organic throw-in variations (down-the-line flick, inside half-space pivot bounce, safe back reset, attacking Delap long throw)
    const canLong = X >= 72 && (pick.strength >= 5.2 || ord === 'wing' || ord === 'defend');
    routine = pickSetPieceRoutine(w, s, 'throw', [
      { id: 'line_flick', w: 2.5 },
      { id: 'inside_pivot', w: 2.4 },
      { id: 'safe_reset', w: 1.9 },
      ...(canLong ? [{ id: 'long_throw', w: 2.1 }] : []),
    ]);
    const nearMates = a.filter(p => p !== pick && p.i).sort((p, q) => gap(p, b) - gap(q, b));
    const shortMate = nearMates[0];
    const lineMate = nearMates[1];
    const pivotMate = nearMates[2];
    const zIn = z < 34 ? 6.4 : 61.6;
    const zLine = z < 34 ? 5.2 : 62.8;
    const zPivot = z < 34 ? 13.8 : 54.2;
    if (shortMate) moveTo(shortMate, pos(w, s, clamp(X - (routine === 'safe_reset' ? 6.2 : 3.4), 4, 99), zIn));
    if (lineMate) moveTo(lineMate, pos(w, s, clamp(X + (routine === 'line_flick' ? 11.4 : 8.5), 7, 101), zLine));
    if (pivotMate && routine === 'inside_pivot') moveTo(pivotMate, pos(w, s, clamp(X + 3.2, 8, 98), zPivot));
    if (X >= 72 && routine === 'long_throw') {
      const boxTargets = a.filter(p => p !== pick && p !== shortMate && p !== lineMate && p.i)
        .sort((u, v) => (v.head + v.strength) - (u.head + u.strength))
        .slice(0, 2);
      if (boxTargets[0]) moveTo(boxTargets[0], pos(w, s, 95.5, z < 34 ? 26.5 : 41.5));
      if (boxTargets[1]) moveTo(boxTargets[1], pos(w, s, 97.2, 34));
    }
    for (const opp of def) {
      if (!opp.i) continue;
      if (shortMate && gap(opp, shortMate) < 3.6) {
        const ang = bearing(opp.z - shortMate.z, opp.x - shortMate.x);
        moveTo(opp, { x: shortMate.x + cosine(ang) * 3.8, z: shortMate.z + sine(ang) * 3.8 });
      }
    }
  }
  w.setPiecePlan = { kind, routine, side: s };
  moveTo(pick, { x: x - d * 0.49, z });
  if (kind === 'throw' || kind === 'corner') moveTo(pick, { x: clamp(x, 0.42, 104.58), z: z < 34 ? 0.45 : 67.55 });
  for (const p of w.players) {
    if (p === pick || p.out) continue;
    const radius = p.s === s ? 2 : kind === 'throw' ? 3.5 : kind === 'goalKick' ? 14.5 : kind === 'penalty' && !p.i ? 0 : 9.15;
    const sep = gap(p, b);
    if (sep < radius) {
      const u = bearing(p.z - b.z, p.x - b.x); moveTo(p, { x: b.x + cosine(u) * radius, z: b.z + sine(u) * radius });
      if (gap(p, b) < radius - 0.2) moveTo(p, { x: b.x + (x > 52.5 ? -radius : radius), z: b.z + (p.i - 5) * 1.1 });
    }
    p.yaw = bearing(x - p.x, z - p.z); p.lock = p.ready = p.faceUntil = 0; p.vx = p.vz = 0;
    target(p, p.x, p.z, 0, 'restart');
  }
  pick.yaw = kind === 'throw' ? (z < 34 ? 0 : Math.PI) : bearing(d, 0);
  const baseDelay = (w.halfSecs || 105) <= 140 ? 0.36 : 0.8;
  const isDangerDirectFk = kind === 'free' && routine === 'direct_shot' && X >= 70 && Math.abs(z - 34) <= 18;
  const isStareSetPiece = kind === 'penalty' || isDangerDirectFk;
  const setupDelay = kind === 'penalty' ? 1.65 : isDangerDirectFk ? 1.35 : routine === 'quick_free' ? 0.20 : baseDelay;
  w.deflected = null; w.last = pick; w.own = null; w.phase = 'set'; w.resume = { ...r, pick, routine, at: w.t + setupDelay }; w.flight = null;
  w.center = { x, z }; w.cut = w.t; note(w, 'setup', pick, { kind, routine, wallIds: w.wallIds ? [...w.wallIds] : null });
  if (w.drama) {
    if (isStareSetPiece) {
      const oppGk = w.teams[1 - s]?.find(q => !q.i && !q.out);
      w.drama.setPieceStare = { kind, side: s, takerId: pick.id, gkId: oppGk?.id || 0, start: w.t, until: w.t + setupDelay };
      note(w, 'setpiece_stare', pick, {
        kind, team: s, gkId: oppGk?.id || 0, duration: setupDelay,
        actionCode: kind === 'penalty' ? 'gk_taunt' : null,
      });
    } else {
      w.drama.setPieceStare = null;
    }
  }
}

function restart(w) {
  const a = w.resume, p = a.pick, { kind, s } = a, b = w.ball;
  const routine = a.routine || w.setPiecePlan?.routine || kind;
  const teammates = w.teams[s].filter(q => q !== p && !q.out && q.i), D = gap(b, pos(w, s, 105, 34));
  const ord = w.orders?.[s] || 'balanced';
  const spUrg = matchUrgency(w, s).urgency;
  let chosen, targetMate = null, targetPt = null;
  const directFkAngleOk = Math.abs(b.z - 34) <= 21.5;
  const directFkRange = hasSkill(p, 'set_piece') ? 33.5 : p.shoot >= 7.2 ? 31.0 : 29.0;
  const primeDirectSpot = kind === 'free' && directFkAngleOk && D < 25.5 && spUrg > -0.42 && (hasSkill(p, 'set_piece') || p.shoot >= 7.6);
  const directFkProb = routine === 'direct_shot' ? 0.96 : primeDirectSpot ? (hasSkill(p, 'set_piece') ? 0.72 : 0.48) : 0;

  if (kind === 'penalty') {
    // V8.4-C.10 #21: 4 authentic penalty styles + GK pre-dive gamble!
    const rP = w.rand();
    const penStyle = rP < 0.42 ? 'low' : rP < 0.70 ? 'top' : rP < 0.90 ? 'power' : (p.mental >= 6.0 ? 'panenka' : 'low');
    const aimZ = penStyle === 'panenka'
      ? (34 + (w.rand() - 0.5) * 0.65)
      : (34 + (w.rand() < 0.5 ? -1 : 1) * (2.52 + w.rand() * 0.58));
    chosen = { type: 'shot', x: end(w, s), z: aimZ, penalty: true, penStyle };
    w.penGuess = { side: 1 - s, dir: w.rand() < 0.14 ? 0 : (w.rand() < 0.5 ? -1 : 1), until: w.t + 1.6 };
  } else if (kind === 'free' && (routine === 'direct_shot' || primeDirectSpot) && directFkAngleOk && D < directFkRange && w.rand() < directFkProb) {
    // V6.2.5: Varied direct FK shot styles — curler over wall (finesse), driven knuckle (power), or sneaky low under/around wall!
    const rFk = w.rand();
    const isCurver = hasSkill(p, 'set_piece') || hasSkill(p, 'finesse_curler') || p.pass >= 7.5;
    const isBomber = !isCurver && p.shoot >= 7.6;
    const fkStyle = isCurver
      ? (rFk < 0.64 ? 'finesse' : rFk < 0.88 ? 'power' : 'low')
      : isBomber
      ? (rFk < 0.46 ? 'power' : rFk < 0.86 ? 'finesse' : 'low')
      : (rFk < 0.52 ? 'finesse' : rFk < 0.84 ? 'power' : 'low');
    const cornerSign = w.rand() < 0.5 ? -1 : 1;
    const aimOffset = fkStyle === 'low' ? 2.45 : fkStyle === 'power' ? 2.35 : 2.75;
    chosen = { type: 'shot', x: end(w, s), z: 34 + cornerSign * aimOffset, shotStyle: fkStyle };
    if (w.wallIds?.length) {
      w.wallJumpWindow = { until: w.t + 0.56, ids: new Set(w.wallIds) };
      note(w, 'wallJump', null, { team: 1 - s, ids: [...w.wallIds] });
    }
  } else if (kind === 'free' && routine === 'quick_layoff' && w.fkLayoffMateId) {
    // V6.2.6: Sneaky ground layoff past the wall to a half-space runner!
    const lm = w.by[w.fkLayoffMateId];
    if (lm && !lm.out && nearest(w, 1 - s, lm)[1] >= 2.2) {
      const spDest = w.setPieceRuns?.map?.[lm.id] ? pos(w, s, w.setPieceRuns.map[lm.id].tx, w.setPieceRuns.map[lm.id].tz) : null;
      targetMate = lm;
      targetPt = spDest ? { x: lm.x * 0.55 + spDest.x * 0.45, z: lm.z * 0.55 + spDest.z * 0.45 } : { x: lm.x, z: lm.z };
      chosen = { type: 'pass', x: targetPt.x, z: targetPt.z, to: lm.id, loft: false, cross: false };
    }
  } else if (kind === 'corner' && routine === 'short_play' && w.shortCornerMateId) {
    // V6.2.6: Tactical short corner 2v1!
    const sm = w.by[w.shortCornerMateId];
    if (sm && !sm.out) {
      targetMate = sm;
      targetPt = { x: sm.x, z: sm.z };
      chosen = { type: 'pass', x: sm.x, z: sm.z, to: sm.id, loft: false, cross: false, shortCorner: true };
    }
  } else if (kind === 'corner' && routine === 'edge_cutback' && w.edgeCutbackMateId) {
    // V6.2.6: Driven ground cutback corner to the unmarked D-arc shooter!
    const em = w.by[w.edgeCutbackMateId];
    if (em && !em.out && nearest(w, 1 - s, em)[1] >= 2.4) {
      const spDest = w.setPieceRuns?.map?.[em.id] ? pos(w, s, w.setPieceRuns.map[em.id].tx, w.setPieceRuns.map[em.id].tz) : null;
      targetMate = em;
      targetPt = spDest ? { x: em.x * 0.45 + spDest.x * 0.55, z: em.z * 0.45 + spDest.z * 0.55 } : { x: em.x, z: em.z };
      chosen = { type: 'pass', x: targetPt.x, z: targetPt.z, to: em.id, loft: false, cross: false };
    }
  } else if (kind === 'goalKick' && routine === 'fb_chip' && w.gkFbChipId) {
    // V6.2.6: Modern medium chipped goal kick over the press to the wide fullback!
    const fb = w.by[w.gkFbChipId];
    if (fb && !fb.out && nearest(w, 1 - s, fb)[1] >= 3.2) {
      targetMate = fb;
      targetPt = { x: clamp(fb.x + dir(w, s) * 1.2, 6, 99), z: clamp(fb.z, 5.5, 62.5) };
      chosen = { type: 'pass', x: targetPt.x, z: targetPt.z, to: fb.id, loft: true, cross: false };
    }
  } else if (kind === 'goalKick' && routine === 'long_target') {
    const minGkSp = (ord === 'defend' || ord === 'counter') ? 4.2 : 5.2;
    const longPool = teammates.filter(m => depth(w, s, m.x) >= 36 && gap(b, m) >= 26 && m.z >= 9 && m.z <= 59 && nearest(w, 1 - s, m)[1] >= minGkSp);
    const targetLong = longPool.sort((u, v) => {
      const spU = Math.min(10, nearest(w, 1 - s, u)[1]), spV = Math.min(10, nearest(w, 1 - s, v)[1]);
      return (spV * 2.8 + v.head + v.strength + (v.front ? 2.5 : 0)) - (spU * 2.8 + u.head + u.strength + (u.front ? 2.5 : 0));
    })[0];
    if (targetLong) {
      targetMate = targetLong;
      targetPt = { x: clamp(targetLong.x - dir(w, s) * 1.4, 4, 101), z: clamp(targetLong.z, 10, 58) };
      chosen = { type: 'pass', x: targetPt.x, z: targetPt.z, to: targetLong.id, loft: true, cross: false };
    }
  } else if (kind === 'throw' && routine === 'long_throw' && depth(w, s, b.x) >= 70) {
    // V8.4-C.10 #21 + V6.2.6: Long Delap-style attacking throw-in launched into the penalty box!
    const boxMates = teammates.filter(m => depth(w, s, m.x) >= 78 && gap(b, m) >= 10 && gap(b, m) <= 35);
    const bm = boxMates.sort((u, v) => (v.head + v.strength) - (u.head + u.strength))[0];
    if (bm) {
      targetMate = bm;
      targetPt = { x: bm.x, z: bm.z };
      chosen = { type: 'pass', x: bm.x, z: bm.z, to: bm.id, throw: true, longThrow: true, loft: false, cross: true };
    }
  }

  if (!chosen) {
    const gkHasShortSafe = kind === 'goalKick' && routine !== 'long_target' && teammates.some(o => gap(b, o) <= 24 && nearest(w, 1 - s, o)[1] >= 4.0);
    const fkBallDepth = depth(w, s, b.x);
    const fkNowXT = pitchXT(fkBallDepth, Math.abs(b.z - 34));
    const protectLeadMode = spUrg < -0.42;
    let best = -1e4, q = null;
    for (const m of teammates) {
      if (kind === 'corner' && (m.id === w.shortCornerMateId || (w.setPieceRuns?.map && !w.setPieceRuns.map[m.id]))) continue;
      const spRun = w.setPieceRuns?.map?.[m.id] || null;
      const spDest = spRun ? pos(w, s, spRun.tx, spRun.tz) : null;
      const candPt = spDest ? { x: m.x * 0.35 + spDest.x * 0.65, z: m.z * 0.35 + spDest.z * 0.65 } : { x: m.x, z: m.z };
      const l = gap(b, candPt);
      if (kind === 'kickoff' && (depth(w, s, m.x) > 51.5 || l < 4.0 || l > 20)) continue;
      if (kind === 'throw' && l > 22) continue;
      if (gkHasShortSafe && l > 28) continue;

      const space = nearest(w, 1 - s, candPt)[1];
      const estSpd = kind === 'kickoff' ? clamp(l * 0.85 + 4.4, 8.4, 12.6)
        : kind === 'throw' ? clamp(l * 0.62 + 5.2, 7.6, 15.8)
        : kind === 'corner' ? 18.0
        : clamp(l * 0.62 + 7.2, 9.8, 21.0);
      const tEst = l / Math.max(6, estSpd);
      const mateEta = arrival(m, candPt);
      let laneRisk = 0;
      let oppBeats = false;
      for (const opp of w.teams[1 - s]) if (!opp.out) {
        const [t, g] = aimLine(b, candPt, opp);
        if (t > 0.04 && t < 0.96) {
          const laneTol = kind === 'corner' ? 1.8 : kind === 'goalKick' ? 3.1 : 2.55;
          if (g < laneTol) laneRisk += (laneTol - g) * (kind === 'goalKick' && gap(b, opp) < 14 ? 2.5 : 1.0);
        }
        const oppEta = arrival(opp, candPt);
        if (oppEta < Math.max(mateEta, tEst * 0.88) + (kind === 'corner' ? -0.15 : 0.22)) {
          oppBeats = true;
        }
      }
      const isFkBoxTarget = kind === 'free' && Boolean(spRun);
      let routineBonus = 0;
      if (spRun) {
        if ((routine === 'near_flick' || routine === 'driven_near') && spRun.kind === 'near-post') routineBonus += 5.5;
        else if ((routine === 'far_overload' || routine === 'diagonal_far') && spRun.kind === 'far-post') routineBonus += 5.5;
        else if ((routine === 'edge_cutback' || routine === 'edge_switch') && spRun.kind === 'edge') routineBonus += 5.5;
        else if (routine === 'classic_box' && spRun.kind === 'central-target') routineBonus += 3.2;
      }
      if (kind === 'throw') {
        const mDepth = depth(w, s, m.x);
        if (routine === 'line_flick' && mDepth > fkBallDepth + 4.5) routineBonus += 3.4;
        else if (routine === 'inside_pivot' && Math.abs(m.z - b.z) > 6.5) routineBonus += 3.4;
        else if (routine === 'safe_reset' && mDepth < fkBallDepth - 1.5) routineBonus += 3.4;
      }

      let score;
      if (kind === 'free') {
        // Unified Set-Piece Net Expected Threat (ΔxT): evaluates aerial box contests vs ground progression continuously across the entire 105m pitch!
        const candD = depth(w, s, candPt.x);
        const candXT = pitchXT(candD, Math.abs(candPt.z - 34));
        const willLoftFk = isFkBoxTarget || l > 23;
        if (isFkBoxTarget) {
          const pAerial = clamp(0.42 + ((m.head || 5) + (m.strength || 5) - 10) * 0.045 + (hasSkill(m, 'aerial_king') ? 0.14 : 0) + (spRun.kind === 'edge' ? clamp(space / 4.2, 0, 0.32) : 0), 0.30, 0.82);
          const secondBallXT = spRun.kind === 'edge' ? 1.8 : 3.6;
          const netXT = (pAerial * candXT + secondBallXT) - fkNowXT;
          score = netXT * 2.1 + routineBonus + (spRun.kind === 'central-target' ? 3.2 : 2.2) - (willLoftFk ? 0 : laneRisk * 2.4) + w.rand() * 1.2;
        } else {
          const effLaneRisk = willLoftFk ? laneRisk * 0.25 : laneRisk;
          const pComp = clamp((1 - effLaneRisk * 0.22) * (oppBeats ? 0.42 : 1.0) * clamp(space / 3.4, 0.30, 1.0), 0.12, 0.98);
          const netXT = pComp * candXT - fkNowXT;
          const retentionVal = pComp * (protectLeadMode ? 8.5 : 3.8);
          const xtWeight = protectLeadMode ? 0.55 : 2.15;
          score = netXT * xtWeight + retentionVal - Math.max(0, l - 24) * 0.18 - effLaneRisk * 2.8 + w.rand() * 0.9;
        }
      } else {
        const risk = laneRisk + (oppBeats ? 2.6 : 0);
        const spBonus = spRun ? (spRun.kind === 'central-target' ? 3.2 : 2.4) : 0;
        const distScore = kind === 'corner' ? -gap(m, pos(w, s, 96, 34)) * 0.42
          : kind === 'throw' ? -Math.abs(l - 8.5) * 0.35
          : kind === 'kickoff' ? -Math.abs(l - 7.5) * 0.65
          : -0.34 * l;
        const safeBonus = !oppBeats && space >= 3.5 ? 4.2 : 0;
        score = distScore + Math.min(space, 9) * 1.15 + spBonus + routineBonus + safeBonus - risk * (kind === 'corner' ? 2.6 : 6.2) + w.rand() * (kind === 'kickoff' || kind === 'throw' ? 0.45 : 1.4);
      }
      if (score > best) { best = score; q = m; targetPt = candPt; }
    }
    if (!q) {
      q = teammates.slice().sort((u, v) => gap(b, u) - gap(b, v))[0] || w.teams[s][0];
      targetPt = { x: q.x, z: q.z };
    }
    targetMate = q;
    const distToQ = gap(b, targetPt);
    const gkFrontBlocked = kind === 'goalKick' && w.teams[1 - s].some(opp => {
      if (opp.out) return false;
      const [t, g] = aimLine(b, targetPt, opp);
      return t > 0.02 && t < 0.75 && gap(b, opp) < 13 && g < 2.8;
    });
    const isFkBoxDelivery = kind === 'free' && depth(w, s, b.x) > 60.5 && Boolean(w.setPieceRuns?.map?.[q.id]) && distToQ > 12;
    // Driven near-post whip stays flatter/faster (`lowCross: true`), while far-post & classic corners loop higher!
    const isDrivenNear = (routine === 'driven_near') || (kind === 'corner' && routine === 'near_flick' && w.rand() < 0.38);
    const useLoft = !isDrivenNear && (kind === 'corner' || isFkBoxDelivery || gkFrontBlocked || (kind !== 'throw' && kind !== 'kickoff' && distToQ > 24));
    chosen = { type: 'pass', x: targetPt.x, z: targetPt.z, to: q.id, loft: useLoft, cross: kind === 'corner' || isFkBoxDelivery, ...(isDrivenNear ? { lowCross: true } : {}) };
    if (kind === 'throw') chosen.throw = true;
  }
  w.phase = 'open'; w.resume = null;
  if (!release(w, p, { ...chosen, restart: kind, routine })) {
    // Safety fallback if player drifted slightly on restart
    moveTo(p, { x: b.x - dir(w, s) * 0.45, z: b.z });
    release(w, p, { ...chosen, restart: kind, routine });
  }
  // Wake intended receiver & teammates immediately so receiver steps onto the ball cleanly!
  if (targetMate && targetPt && !targetMate.out) {
    target(targetMate, targetPt.x, targetPt.z, kind === 'corner' ? 7.5 : 6.9, 'receive-run');
    targetMate.next = w.t + 0.14;
  }
  wakeTeam(w, s, 0.02);
  w.stats[kind] = (w.stats[kind] || 0) + 1;
  w.attacker = p; spur(w);
}

export function resumeSecondHalf(w) {
  if (w.phase !== 'interval') return false;
  // Let AI coaches deliver halftime talks, tactical adjustments & urgent halftime subs before H2 kickoff!
  runAiCoachHalftime(w, aiCoachDeps);
  flushSubstitutions(w);
  advance(w);
  w.half = 2; w.orientation = -1; w.off = null; w.race = null; w.celebrate = -100;
  // V8.4-C.10 #6: Re-compute attack-facing left/right flank lanes after half-time side switch!
  roles(w);
  if (w.lastShotAt) { w.lastShotAt[0] = w.t; w.lastShotAt[1] = w.t; }
  // Authentic halftime breather (+4.5%) + 大心脏 (mental >= 8) locker-room composure recovery (+1 toward 0)!
  for (const p of w.players) {
    if (p.out) continue;
    p.energy = Math.min(1, p.energy + 0.045);
    if ((p.mental ?? 5) >= 8 && (p.formTier || 0) < 0) {
      shiftLiveForm(p, 1, 0, '老将平复');
    }
  }
  setup(w, { kind: 'kickoff', s: 1, x: 52.5, z: 34 });
  return true;
}

export function match(seed = 1, options = {}) {
  const halfSecs = options.halfSecs || 120; // Default 4m00s fast-paced full match (120s x 2)
  const opts = {
    halfSecs,
    // Unified ΔEV shot model needs ZERO magic +167 tempoBoost!
    tempoBoost: options.tempoBoost ?? 0,
    shotErrScale: options.shotErrScale ?? (halfSecs <= 140 ? 0.59 : 1),
    gkSaveBias: options.gkSaveBias ?? (halfSecs <= 140 ? 0.009 : 0),
    pauseAtHalftime: options.pauseAtHalftime ?? true,
    ...options,
  };
  const w = world(seed, opts);
  roles(w);
  Object.assign(w, {
    rules: true,
    teamCohesion: Array.isArray(opts.teamCohesion) ? [...opts.teamCohesion] : [0.55, 0.55],
    onRelease: (w, p, a) => { w.attacker = p; onRelease(w, p, a); },
    outside, offside, keepers, keeperTouch, foul, pullBackAdvantage,
    halfSecs: opts.halfSecs, celebrate: -100, cut: 0,
  });
  setup(w, { kind: 'kickoff', s: 0, x: 52.5, z: 34 });
  return w;
}

function updateDramaTelemetry(w) {
  const dr = w.drama;
  if (!dr) return;
  const dtObs = DT * 5; // sampled every 5 ticks (0.10s)
  const b = w.ball;

  // 1. Emergent Opponent-Block Compression Siege & Momentum (NEVER a hardcoded "60m = siege" switch!)
  const activeSide = w.own ? w.own.s : w.flight ? w.flight.s : (w.phase === 'set' ? (w.resume?.s ?? -1) : -1);
  let targetMom = dr.momentum * 0.962;
  let attDepth = 0;

  if (activeSide === 0 || activeSide === 1) {
    const defSide = 1 - activeSide;
    attDepth = depth(w, activeSide, b.x);
    // Measure actual live compression of defending team's 10 outfielders (how deep into their own third they are pinned!)
    let defDepthSum = 0, defCnt = 0;
    for (const q of w.teams[defSide]) {
      if (q.i && !q.out) {
        defDepthSum += depth(w, defSide, q.x);
        defCnt++;
      }
    }
    const oppAvgOwnD = defCnt ? defDepthSum / defCnt : 42;
    const oppBlockCompression = clamp((32.5 - oppAvgOwnD) / 10.5, 0, 1);
    const ballPressFactor = clamp((attDepth - 70.0) / 14.0, 0, 1);
    const openSiegeIntensity = w.phase === 'open' ? (oppBlockCompression * ballPressFactor) : 0;
    const isDangerSet = w.phase === 'set' && (w.resume?.kind === 'corner' || w.resume?.kind === 'penalty' || (w.resume?.kind === 'free' && attDepth >= 74 && oppAvgOwnD < 31));
    const siegeIntensity = isDangerSet ? Math.max(openSiegeIntensity, 0.72) : openSiegeIntensity;

    // Any breakout into open midfield rapidly breaks the opponent's siege wave!
    if (attDepth >= 44 && w.phase === 'open') {
      dr.siegeClock[defSide] = Math.max(0, dr.siegeClock[defSide] - dtObs * 5.0);
      if (dr.siegeClock[defSide] < 1.5) dr.siegeWaves[defSide] = 0;
    }

    if (siegeIntensity > 0.08) {
      dr.siegeClock[activeSide] = Math.min(24, dr.siegeClock[activeSide] + dtObs * (0.45 + 1.05 * siegeIntensity));
      if (attDepth >= 76) dr.lastDangerAt[activeSide] = w.t;
      const sign = activeSide === 0 ? 1 : -1;
      const waveMag = clamp(0.18 + dr.siegeClock[activeSide] * 0.048, 0.16, 0.92);
      targetMom = dr.momentum + (sign * waveMag - dr.momentum) * 0.14;

      const nextWave = dr.siegeClock[activeSide] >= 18.0 ? 3 : dr.siegeClock[activeSide] >= 12.5 ? 2 : dr.siegeClock[activeSide] >= 7.5 ? 1 : 0;
      if (nextWave > dr.siegeWaves[activeSide]) {
        dr.siegeWaves[activeSide] = nextWave;
        if (nextWave >= 2 && (w.t - dr.siegeEventAt[activeSide]) >= 12.0) {
          dr.siegeEventAt[activeSide] = w.t;
          note(w, 'siege_peak', w.own || null, { team: activeSide, waves: nextWave });
        }
      }
    } else if (w.phase === 'open') {
      // Opponent block is not compressed: siege clock cools cleanly
      dr.siegeClock[0] = Math.max(0, dr.siegeClock[0] - dtObs * 1.65);
      dr.siegeClock[1] = Math.max(0, dr.siegeClock[1] - dtObs * 1.65);
      if (dr.siegeClock[0] < 1.8) dr.siegeWaves[0] = 0;
      if (dr.siegeClock[1] < 1.8) dr.siegeWaves[1] = 0;
    }
  } else {
    dr.siegeClock[0] = Math.max(0, dr.siegeClock[0] - dtObs * 0.85);
    dr.siegeClock[1] = Math.max(0, dr.siegeClock[1] - dtObs * 0.85);
  }
  dr.momentum = clamp(targetMom, -1, 1);

  // 2. Ecological Star Spotlight (purely from playerStarThreat >= 0.62 in attacking third)
  if (w.phase === 'open' && w.own && w.own.i && !w.own.out) {
    const carrierD = depth(w, w.own.s, w.own.x);
    const st = carrierD >= 66 ? playerStarThreat(w.own) : 0;
    if (st >= 0.62) {
      dr.starSpotlightId = w.own.id;
      dr.starSpotlightSide = w.own.s;
      const lastStarAt = dr.starMomentAt?.get(w.own.uid) ?? -99;
      if (carrierD >= 72 && (w.t - lastStarAt) >= 8.5) {
        dr.starMomentAt?.set(w.own.uid, w.t);
        note(w, 'star_moment', w.own, { team: w.own.s, threat: +st.toFixed(2) });
      }
    } else {
      dr.starSpotlightId = 0;
      dr.starSpotlightSide = -1;
    }
  } else if (w.phase !== 'set') {
    dr.starSpotlightId = 0;
    dr.starSpotlightSide = -1;
  }

  // 3. Instantaneous Stadium Tension [0..1] (purely computed from live danger, siege, reachable stakes & set-piece stare)
  const u0 = matchUrgency(w, 0);
  const u1 = matchUrgency(w, 1);
  const bothGarbage = u0.isGarbageTime && u1.isGarbageTime;
  const stakesHeat = bothGarbage ? 0 : Math.max(Math.abs(u0.urgency), Math.abs(u1.urgency)) * 0.16;

  let targetTen = 0.06 + stakesHeat;
  const stare = dr.setPieceStare;
  if (stare && w.phase === 'set' && w.t <= stare.until) {
    targetTen = stare.kind === 'penalty' ? 0.92 : 0.74;
  } else if (w.phase === 'dead' && (w.t - w.celebrate) < 3.6) {
    targetTen = Math.max(0.25, 1.0 - (w.t - w.celebrate) * 0.22);
  } else if (w.phase === 'open') {
    const terrTen = attDepth >= 66 ? clamp((attDepth - 66) / 34, 0, 1) * 0.36 : 0;
    const shotLive = w.flight?.type === 'shot' ? 0.36 : 0;
    const looseBox = !w.own && !w.flight && (b.x < 17.5 || b.x > 87.5) && Math.abs(b.z - 34) < 20.5 ? 0.32 : 0;
    let boxCarrier = 0;
    if (w.own && w.own.i && attDepth >= 84 && Math.abs(w.own.z - 34) < 21) {
      boxCarrier = 0.26;
    } else if (w.own && w.own.i && attDepth >= 74 && Math.abs(w.own.z - 34) < 16) {
      // Check if carrier is in a clean 1v1 runway (0-1 defenders ahead)
      let ahead = 0;
      for (const q of w.teams[1 - w.own.s]) {
        if (q.i && !q.out && depth(w, w.own.s, q.x) > attDepth - 0.5) ahead++;
      }
      if (ahead <= 1) boxCarrier = 0.28;
    }
    const waveTen = (activeSide === 0 || activeSide === 1) ? Math.min(0.22, dr.siegeWaves[activeSide] * 0.09) : 0;
    targetTen = clamp(targetTen + terrTen + shotLive + looseBox + boxCarrier + waveTen, 0, 1);
  }

  const alpha = targetTen > dr.tension ? 0.32 : 0.09;
  dr.tension = clamp(dr.tension + (targetTen - dr.tension) * alpha, 0, 1);
}

export function tick(w) {
  if (w.phase === 'end') return;
  if (w.phase === 'interval') {
    if (w.options.pauseAtHalftime) return; // Hold cleanly until UI calls resumeSecondHalf(w)
    resumeSecondHalf(w);
    return;
  }
  const shotActiveBefore = w.flight?.type === 'shot';
  if (w.phase === 'open') {
    if (w.n % 10 === 0) observePitchForCoach(w);
    if (w.n % 50 === 0) {
      maybeCaptainTalk(w);
      stepAiCoaches(w, aiCoachDeps);
    }
    liveStep(w);
  } else {
    // Launch structured corner/FK box runs 0.28s before the delivery leaves the kicker's boot!
    if (w.phase === 'set' && w.setPieceRuns && w.resume && w.resume.at - w.t <= 0.28) {
      const spSide = w.setPieceRuns.side;
      for (const p of w.teams[spSide]) {
        const sp = w.setPieceRuns.map[p.id];
        if (sp && !p.out) {
          const dest = pos(w, spSide, sp.tx, sp.tz);
          target(p, dest.x, dest.z, sp.kind === 'edge' ? 5.4 : 7.3, sp.kind);
          if (sp.kind !== 'edge') p.runArrow = { tx: dest.x, tz: dest.z, kind: sp.kind, until: w.t + 1.1 };
        }
      }
    }
    advance(w);
    if (w.phase === 'dead') {
      const b = w.ball; roll(b);
      if (w.t - w.celebrate < 3.70) {
        if (b.x < -1.65 || b.x > 106.65) { b.vx *= -0.12; b.x = clamp(b.x, -1.65, 106.65); }
        b.z = clamp(b.z, 30.46, 37.54); b.vz *= 0.89;
        if (w.t - w.celebrate > 0.4) b.vx *= 0.78;
      } else { b.vx *= 0.87; b.vz *= 0.87; }
      if (w.t >= w.resume.at) setup(w, w.resume);
    } else {
      if (w.resume.kind === 'throw') w.ball.y = R + (2.15 - R) * clamp((w.t - w.cut) / 0.55);
      if (w.t >= w.resume.at) restart(w);
    }
  }
  if (w.n % 5 === 0) updateDramaTelemetry(w);
  if (w.n >= Math.round(w.halfSecs * w.half / DT) + (w.extra || 0)) {
    // V8.4-C.10 #23: Referee stoppage-time attack protection — NEVER blow half/full-time mid-shot, live box rebound, penalty, corner, dangerous FK, or celebration!
    const isPen = w.resume?.kind === 'penalty' || w.flight?.hit?.restart === 'penalty';
    const liveShotNow = w.flight?.type === 'shot' && (len(w.ball.vx, w.ball.vz) >= 1.5 || w.ball.y > R + 0.12 || w.t - (w.flight.time || 0) <= 1.3);
    const isShotInFlight = liveShotNow || shotActiveBefore;
    const recentShot = Math.max(w.lastShotAt?.[0] ?? -9, w.lastShotAt?.[1] ?? -9) > w.t - 0.55;
    const looseInBox = !w.own && !w.flight && w.phase === 'open' && (w.ball.x < 17 || w.ball.x > 88) && Math.abs(w.ball.z - 34) < 21;
    const celebrating = w.phase === 'dead' && (w.t - w.celebrate) < 3.4;
    const ballD = w.own ? depth(w, w.own.s, w.ball.x) : w.flight ? depth(w, w.flight.s, w.ball.x) : 0;
    const isAttackingSetPiece = w.phase === 'set' && (w.resume?.kind === 'corner' || (w.resume?.kind === 'free' && depth(w, w.resume.s, w.resume.x) > 68));
    const isLiveDanger = isAttackingSetPiece || (w.phase === 'open' && (ballD > 76 || Boolean(w.pendingAdvantage))) || looseInBox || recentShot;
    const halfExtraUsed = (w.extra || 0) - (w.halfExtraBase || 0);
    if ((isPen && halfExtraUsed < 900) || (isShotInFlight && halfExtraUsed < 700) || (celebrating && halfExtraUsed < 500) || (isLiveDanger && halfExtraUsed < 360)) {
      w.extra = (w.extra || 0) + 1; return;
    }
    w.halfExtraBase = w.extra || 0;
    if (w.half === 2) { w.phase = 'end'; note(w, 'end'); return; }
    note(w, 'half'); w.phase = 'interval';
  }
}

export function fastFinish(w) {
  let guard = 0;
  while (w.phase !== 'end' && guard++ < 400000) {
    if (w.phase === 'interval') resumeSecondHalf(w);
    tick(w);
  }
  return w;
}
