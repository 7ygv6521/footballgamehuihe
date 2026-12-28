import {
  createAgendaLife, startSeasonLife, endSeasonLife, onBeforeMatch, onAfterMatch,
  stepAgendaDay, answerAgendaEvent, dismissAgendaStage, ensureStaffEntities, onClubSignedPlayer, onClubDepartedPlayer,
} from './agenda-engine.js';
import {matchDay, banById} from './calendar.js';
import {shirtOf} from './world.js';

const next = s => s.weeks.find(w => !w.games.length || w.games.some(f => f.away !== null && !f.result));
const mine = (s, w) => w?.games.find(f => !f.result && f.away !== null && [f.home, f.away].includes(s.club));

export function blocked(s) {
  return Boolean(s.life?.stage || s.life?.queue?.length || s.life?.note);
}

function ready(s) {
  let L = s.life;
  if (!L || L.v !== 2) {
    L = s.life = createAgendaLife();
  }
  ensureStaffEntities(s, L);
  if (L.year !== s.season) {
    startSeasonLife(L, s);
  }
  return L;
}

export function ensureLife(s) {
  return ready(s);
}

export function advanceLife(s, w) {
  if (blocked(s)) return false;
  const L = ready(s);
  const ids = s.world.clubs[s.club].shirts;
  for (const ag of L.agendas || []) {
    if (!ag.done && !ids.includes(ag.a)) {
      const ev = L.history[ag.stage1EventId - 1];
      if (ev && !ev.follow) ev.follow = '球员已离队，约定终止。';
      ag.done = true;
    }
  }
  while (L.today < matchDay(w)) {
    L.today++;
    stepAgendaDay(L, s, L.today);
    if (L.queue.length || L.stage) {
      s.day = L.today;
      return false;
    }
  }
  return true;
}

export function response(s, id, j) {
  const L = ready(s);
  answerAgendaEvent(L, s, id, j);
}

export function resolveChapter(s, id, j) {
  const L = ready(s);
  dismissAgendaStage(L, s, id, j);
}

export function checkEligible(s, w, f) {
  if (![f.home, f.away].includes(s.club)) return;
  const L = ready(s);
  onBeforeMatch(L, s, w, f);
}

export function finishFixture(s, w, f) {
  if (![f.home, f.away].includes(s.club)) return;
  const L = ready(s);
  onAfterMatch(L, s, w, f, null);
}

export function onPlayerSigned(s, uid) {
  const L = s.life;
  if (!L || L.v !== 2 || !uid) return false;
  return onClubSignedPlayer(L, s, uid);
}

export function onPlayerDeparted(s, uid) {
  const L = s.life;
  if (!L || L.v !== 2 || !uid) return false;
  return onClubDepartedPlayer(L, s, uid);
}

export function chapters(s, w, rows) {
  const L = s.life;
  if (!L || L.v !== 2 || s.trialLife) return;
  const c = s.club;
  const f = w.games.find(g => g.away !== null && g.result && [g.home, g.away].includes(c));
  if (!f || !L.recentMatches?.length) return;
  const last = L.recentMatches.at(-1);
  if (last && last.id === f.id && rows) {
    last.rank = rows.findIndex(v => v.club === c) + 1;
  }
}

export function endLifeYear(s) {
  const L = s.life;
  if (!L || L.v !== 2) return;
  endSeasonLife(L, s);
}

export function plans(s) {
  const L = s.life;
  if (!L || L.v !== 2) return [];
  const w = next(s), f = mine(s, w), t = s.world.clubs[s.club];
  const activeStarters = (w && s.matchday?.key === w.kind + '-' + w.round ? s.matchday.starters : s.plan.starters) || [];
  const can = Boolean(f && s.prepared === w.kind + '-' + w.round);
  const nameOf = id => L.people[id]?.name || s.world.people[id]?.name || id;
  const out = [];

  for (const ag of L.agendas || []) {
    if (ag.done || ag.stage !== 1 || ag.settledDay != null) continue;
    const inClub = t.shirts.includes(ag.a);
    const n = inClub ? shirtOf(s, s.club, ag.a) : 0;
    const held = Boolean(f && inClub && banById(s, w.kind, ag.a));
    const starter = activeStarters.includes(ag.a);
    const left = ag.awaitingMatches;

    if (ag.type === 'seat_fight' && ag.policy === 'promise') {
      const message = !inClub ? '已离队' : !f ? '等待下一场本队比赛' : held ? '本场不可出场，期限顺延' : starter ? '已排入首发，赛后核对' : '尚未首发，替补实际登场也算';
      const final = left === 1 && !held && !starter && can;
      out.push({ id: ag.stage1EventId, tag: final ? '最后机会 · 出场承诺' : `出场承诺 · 剩 ${left} 场`, a: ag.a, n, name: nameOf(ag.a), final, out: false, message, starter, held, left });
    } else if (ag.type === 'cup_priority') {
      const msg = ag.policy === 'go_cup'
        ? '下场杯赛需排出 ≥8 名常用主力'
        : '下场杯赛需至少轮换 3 名常用主力';
      out.push({ id: ag.stage1EventId, tag: '杯赛承诺', a: ag.a, n, name: nameOf(ag.a), final: Boolean(w?.kind === 'cup' && can), out: false, message: msg, starter, held, left });
    } else if (ag.type === 'pos_switch' && ag.policy === 'try_it') {
      out.push({ id: ag.stage1EventId, tag: '站位承诺', a: ag.a, n, name: nameOf(ag.a), final: can, out: false, message: `下场需排进${ag.targetLabel || '前场'}`, starter, held, left });
    } else if (ag.type === 'veteran_crossroad') {
      const kidName = nameOf(ag.b);
      const msg = ag.policy === 'back_vet'
        ? `近 2 场需保老将${nameOf(ag.a)}出场且不少于${kidName}`
        : ag.policy === 'push_youth'
          ? `近 2 场需给新人${kidName}出场机会`
          : `近 2 场需让${nameOf(ag.a)}和${kidName}各有出场`;
      out.push({ id: ag.stage1EventId, tag: `轮换承诺 · 剩 ${left} 场`, a: ag.a, n, name: nameOf(ag.a), final: left === 1 && can, out: false, message: msg, starter, held, left });
    } else if (ag.type === 'staff_clash' && ag.sub === 'doctor' && ag.policy === 'back_staff') {
      out.push({ id: ag.stage1EventId, tag: '队医轮休', a: ag.a, n, name: nameOf(ag.a), final: starter && can, out: false, message: starter ? '目前仍在首发！请移至替补让其轮休（+15%体能）' : '已安排轮休，赛后恢复 +15% 体能', starter, held, left });
    }
  }
  if (L.recruitGoal && !L.recruitGoal.fulfilled) {
    out.push({ id: L.recruitGoal.eventId, tag: '引援承诺', a: L.recruitGoal.askedBy, n: 0, name: `补强${L.recruitGoal.posLabel}`, final: false, out: false, message: `${L.recruitGoal.askedByName}建言 · 休赛期结束前须签下或选中 1 名${L.recruitGoal.posLabel}`, starter: false, held: false, left: 0 });
  }
  for (const [uid, fid] of Object.entries(L.outForMatch || {})) {
    if (!f || fid !== f.id) continue;
    out.push({ id: 0, tag: '人员安排', a: uid, n: shirtOf(s, s.club, uid) || 0, name: nameOf(uid), final: false, out: true, message: L.outReason?.[uid] || '婚礼请假，缺席本场', starter: false, held: true, left: 0 });
  }
  return out;
}

export function validateLife(s) {
  const L = s.life;
  if (!L) return;
  if (L.v !== 2) {
    // Allow legacy saves to silently upgrade on next ready()
    return;
  }
  if (!Array.isArray(L.history) || !Array.isArray(L.queue) || !L.people || typeof L.serial !== 'number') {
    throw Error('事件记录不完整');
  }
  if (L.history.length !== L.serial) throw Error('事件流水号不完整');
  if (L.history.some((e, i) => e.id !== i + 1 || !e.answer || !e.result)) {
    throw Error('事件历史不完整');
  }
  if (L.queue.some(e => !Array.isArray(e.choices) || !e.choices.length)) {
    throw Error('待决事件不完整');
  }
}
