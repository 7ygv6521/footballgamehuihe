import {
  createAgendaLife, startSeasonLife, endSeasonLife, onBeforeMatch, onAfterMatch,
  stepAgendaDay, answerAgendaEvent, dismissAgendaStage, ensureStaffEntities,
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
  const out = [];

  for (const ag of L.agendas || []) {
    if (ag.done || ag.type !== 'seat_fight' || ag.policy !== 'promise' || ag.stage !== 1 || ag.settledDay != null) continue;
    const inClub = t.shirts.includes(ag.a);
    const n = inClub ? shirtOf(s, s.club, ag.a) : 0;
    const held = Boolean(f && inClub && banById(s, w.kind, ag.a));
    const starter = activeStarters.includes(ag.a);
    const left = ag.awaitingMatches;
    const message = !inClub ? '已离队' : !f ? '等待下一场本队比赛' : held ? '本场不可出场，期限顺延' : starter ? '已排入首发，赛后核对' : '尚未首发，替补实际登场也算';
    const final = left === 1 && !held && !starter && can;
    out.push({ id: ag.stage1EventId, a: ag.a, n, name: L.people[ag.a]?.name || s.world.people[ag.a]?.name || ag.a, final, out: false, message, starter, held, left });
  }
  for (const [uid, fid] of Object.entries(L.outForMatch || {})) {
    if (!f || fid !== f.id) continue;
    out.push({ id: 0, a: uid, n: shirtOf(s, s.club, uid) || 0, name: L.people[uid]?.name || s.world.people[uid]?.name || uid, final: false, out: true, message: '婚礼请假，缺席本场', starter: false, held: true, left: 0 });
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
