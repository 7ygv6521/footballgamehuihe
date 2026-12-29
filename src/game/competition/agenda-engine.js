import {bond,link,group,years,rating,clamp,hash,roster,retiring,pay,skills,talentNames,memory} from './talent.js';
import {matchDay,banById,availableEnergyById} from './calendar.js';
import {PLAYER_DATA} from '../data/player-data.js';
import {seeded} from './world.js';
import {SHORT_BANK,trySpecialLifeEvent} from './agenda-shorts.js';
import {ensureJianghu,recordRep,pushBuzz,isFormerPlayer} from './jianghu.js';
import {remember} from './honours.js';
import {computeLifecycle,agedResistChance,grantEventXp,playerXp} from './progression.js';
import {creditClubCash,spendClubCash,spendableCash,contractTier,playerTierWage} from './economy.js';
import {recordRivalryIncident} from './folklore.js';

const POS_NAME = ['门将', '后卫', '中场', '前锋'];
const BOARD_NAMES = ['高文祥','吴云杉','金敬之','童卓寒','薛靳','艾南','安正岩','林凡江','丁可一','温少云'];
const FAN_NAMES = ['宋蓉','王小满','张向阳','江悦','丁双','孟良','陈歌','陆齐','方缇','高成'];

function rng(...parts) { return seeded(hash(parts.join('|'))); }
function pick(arr, r) { return arr[Math.floor(r() * arr.length)]; }
function rel5(s, a, b) { return clamp(Math.round((bond(s, a, b) - 50) / 20), -2, 2) || 0; }
function pName(s, id) { return s.world.people[id]?.name || id; }

export function slotLineGroup(formationIdx, slotIdx) {
  const role = PLAYER_DATA.formations[formationIdx]?.roles?.[slotIdx] || '';
  if (/门将/.test(role)) return 0;
  if (/后卫|中卫/.test(role)) return 1;
  if (/翼卫|后腰|中场|前卫|前腰/.test(role)) return 2;
  if (/锋/.test(role)) return 3;
  return 2;
}

function shiftEnergy(s, uid, delta) {
  if (!uid || !delta) return;
  const cur = availableEnergyById(s, null, uid);
  (s.energy ??= {})[uid] = { day: s.day, value: clamp(Math.round(cur + delta), 10, 100) };
}

function shiftSquadEnergy(s, delta) {
  for (const uid of s.world.clubs[s.club]?.shirts || []) shiftEnergy(s, uid, delta);
}

function recordClubCash(s, reason, amount) {
  const t = s.world.clubs[s.club];
  if (!t || !Number.isInteger(amount) || amount === 0) return;
  if (amount > 0) creditClubCash(s, s.club, 'other_in', reason, amount);
  else {
    const payAmt = Math.min(-amount, spendableCash(s, s.club));
    if (payAmt > 0) spendClubCash(s, s.club, 'other_out', reason, payAmt);
  }
}

function addMech(e, label, tone = 'neutral') {
  if (!e || !label) return;
  (e.mechNotes ??= []).push({ label, tone });
}

function shiftRel(L, s, e, a, b, delta) {
  if (!a || !b || a === b || !delta) return;
  const was = rel5(s, a, b);
  const now = clamp(was + delta, -2, 2);
  if (now === was) return;
  link(s, a, b, now * 20 + 50 - bond(s, a, b), e.title);
  (e.effects ??= []).push({ a, b, aName: pName(s, a), bName: pName(s, b), was, now });
}

function playerTraits(s, id) {
  const p = s.world.people[id];
  const pr = p?.preferences || {};
  const mental = p?.attributes?.[9] ?? 5;
  return {
    obey: pr.xObey ?? 0,
    tough: pr.xTough ?? 0,
    risk: pr.xRisk ?? 0,
    ball: pr.xBall ?? 0,
    mental,
    proud: (pr.xObey ?? 0) <= -1 || (pr.xTough ?? 0) >= 1,
    calm: (pr.xObey ?? 0) >= 1 && mental >= 6,
  };
}

export function createAgendaLife() {
  return {
    v: 2,
    serial: 0,
    year: 0,
    today: -1,
    focus: null,
    queue: [],        // pending interactive decisions (serialized cleanly in save)
    stage: null,      // pending no-choice short or narrative echo
    note: null,       // event id whose immediate result card is displayed
    badges: [],       // post-match follow-up alert banners
    people: {},       // lightweight name cache for history rendering
    history: [],      // resolved events
    ledger: {},       // playerId -> concrete cross-season memory entries
    agendas: [],      // active multi-step arcs
    agendaLastYear: {},
    usedJokes: [],
    usedSpecials: [],
    usedTopicsYear: {},
    stats: {},
    prevSquad: [],
    leftLastSeason: [],
    recentMatches: [],
    seasonDecisions: 0,
    seasonShorts: 0,
    lastEventDay: -10,
    lastDecisionDay: -10,
    lastShortDay: -10,
    outForMatch: {},
    outReason: {},
    lifecycleCountYear: 0,
    lastLifecycleDay: -30,
    pendingBets: [],
    currentElig: {},
  };
}

export function ensureStaffEntities(s, L) {
  const c = s.club;
  const boardId = 'board' + c;
  const fanId = 'fans' + c;
  s.world.people[boardId] ??= { id: boardId, job: '董事长', name: BOARD_NAMES[c] };
  s.world.people[fanId] ??= { id: fanId, job: '球迷代表', name: FAN_NAMES[c] };
  const t = s.world.clubs[c];
  const staff = {
    coach: t.boss,
    assistant: t.staff[0]?.id,
    doctor: t.staff[3]?.id,
    board: boardId,
    fan: fanId,
  };
  if (L) {
    for (const id of [...t.shirts, ...(t.youth || []), t.boss, ...t.staff.map(x => x.id), boardId, fanId]) {
      const p = s.world.people[id];
      if (p) L.people[id] = { ...(L.people[id] || {}), name: p.name };
    }
  }
  return staff;
}

function addLedger(L, pid, entry) {
  const list = (L.ledger[pid] ??= []);
  list.push(entry);
  if (list.length > 6) list.shift();
}
function findLedger(L, pid, tag, activeOnly = true) {
  const list = L.ledger[pid] || [];
  for (let i = list.length - 1; i >= 0; i--) {
    const it = list[i];
    if (it.tag === tag && (!activeOnly || !it.repaired)) return it;
  }
  return null;
}
function hasLedger(L, pid, tag, activeOnly = true) { return Boolean(findLedger(L, pid, tag, activeOnly)); }
function repairLedger(L, pid, tag) {
  for (const it of L.ledger[pid] || []) if (it.tag === tag) it.repaired = true;
}

export function startSeasonLife(L, s) {
  const c = s.club;
  const switchedClub = L.focus != null && L.focus !== c;
  L.focus = c;
  ensureStaffEntities(s, L);
  const ids = s.world.clubs[c].shirts.slice();
  const leftLastSeason = switchedClub ? [] : (L.prevSquad || []).filter(id => !ids.includes(id));

  L.year = s.season;
  L.today = Math.max(-1, s.day);
  if (s.day === 0 && !s.prepared) L.today = -1;
  L.badges = [];
  L.seasonDecisions = 0;
  L.seasonShorts = 0;
  L.jianghuCountYear = 0;
  L.lifecycleCountYear = 0;
  L.lastLifecycleDay = -30;
  L.lastEventDay = -10;
  L.lastDecisionDay = -10;
  L.lastShortDay = -10;
  L.usedTopicsYear = {};
  L.outForMatch = {};
  L.outReason = {};
  L.pendingBets = [];
  L.pendingFocus = [];
  L.agendas = [];
  if (switchedClub) L.recruitGoal = null;
  ensureJianghu(s);

  L.stats = {};
  for (const id of ids) {
    L.stats[id] = {
      played: 0, goals: 0, assists: 0, dry: 0, streak: 0,
      last5: [], lastMatchDay: -99, lastGoals: 0, lastAssists: 0,
      lastOpp: '', cleanSheets: 0, concededLast: 0,
    };
  }
  L.leftLastSeason = leftLastSeason;
  L.recentMatches = [];
  L.prevSquad = ids;

  // Settle previous-season contract review follow-ups
  for (const e of L.history) {
    if (e.reviewContract && !e.follow && e.year < s.season) {
      const dest = s.world.clubs.find(t => t.shirts.includes(e.a));
      const ct = s.world.contracts[e.a];
      e.follow = switchedClub
        ? (dest ? `新季效力${dest.name}。` : '新季暂离联赛一线队。')
        : dest?.id === c
          ? `新季留队，合同延至第 ${ct?.until ?? s.season} 季。`
          : dest
            ? `季末离队，已加盟${dest.name}。`
            : `季末离队，暂离联赛一线队。`;
      e.followSeason = s.season;
    }
  }

  // Settle unfulfilled recruit goal after offseason draft closes
  if (L.recruitGoal && !L.recruitGoal.fulfilled && s.season > L.recruitGoal.startSeason) {
    const goal = L.recruitGoal;
    const ev = L.history[goal.eventId - 1];
    if (ids.includes(goal.askedBy)) {
      const boss = s.world.clubs[c].boss;
      shiftRel(L, s, ev || { title: '引援承诺失约', effects: [] }, goal.askedBy, boss, -1);
      addLedger(L, goal.askedBy, {
        year: s.season, day: 0, tag: 'broken_promise', who: boss,
        detail: `承诺补强${goal.posLabel}却整个休赛期一兵未补`, eventId: goal.eventId,
      });
      if (ev) {
        ev.follow = `整个休赛期未补进${goal.posLabel}，${goal.askedByName}记下了这笔失约旧账。`;
        ev.followSeason = s.season;
        if (!L.badges.includes(ev.id)) L.badges.push(ev.id);
      }
    }
    L.recruitGoal = null;
  }

  // Keep 80-season saves lean: compact old history entries (>10 seasons ago) & prune departed ledgers
  for (const e of L.history) {
    if (s.season - e.year > 10 && !e.compacted) {
      e.compacted = true;
      e.lines = e.lines.slice(0, 1);
      delete e.choiceCodes;
      delete e.payload;
      if (e.choices?.length) e.choices = [];
    }
  }
  for (const pid of Object.keys(L.ledger)) {
    if (!s.world.people[pid]) delete L.ledger[pid];
  }
}

export function onClubSignedPlayer(L, s, uid) {
  if (!L || !L.recruitGoal || L.recruitGoal.fulfilled || !uid) return false;
  const p = s.world.people[uid];
  if (!p || group(p) !== L.recruitGoal.group) return false;
  const goal = L.recruitGoal;
  goal.fulfilled = true;
  const ev = L.history[goal.eventId - 1];
  const boss = s.world.clubs[s.club]?.boss;
  if (s.world.clubs[s.club]?.shirts.includes(goal.askedBy)) {
    shiftRel(L, s, ev || { title: '兑现引援承诺', effects: [] }, goal.askedBy, boss, 1);
    addLedger(L, goal.askedBy, {
      year: s.season, day: Math.max(0, s.day), tag: 'kept_promise', who: boss,
      detail: `第 ${s.season} 季补进${goal.posLabel}新援${p.name}，兑现引援承诺`, eventId: goal.eventId,
    });
  }
  if (ev) {
    ev.follow = `已补进${goal.posLabel}新援 ${p.name}，兑现引援承诺！`;
    ev.followDay = Math.max(0, s.day);
    addMech(ev, `已补强${goal.posLabel}：${p.name}`, 'good');
    if (!L.badges.includes(ev.id)) L.badges.push(ev.id);
  }
  L.recruitGoal = null;
  return true;
}

export function onClubDepartedPlayer(L, s, uid) {
  if (!L || !uid) return false;
  let touched = false;
  const name = L.people[uid]?.name || pName(s, uid);
  for (const ag of L.agendas || []) {
    if (!ag.done && (ag.a === uid || ag.b === uid)) {
      ag.done = true;
      touched = true;
      const ev = L.history[ag.stage1EventId - 1];
      if (ev && !ev.follow) {
        ev.follow = `${name}已离队，约定终止。`;
        ev.followDay = Math.max(0, s.day);
        if (!L.badges.includes(ev.id)) L.badges.push(ev.id);
      }
    }
  }
  if (L.outForMatch && L.outForMatch[uid]) {
    delete L.outForMatch[uid];
    if (L.outReason) delete L.outReason[uid];
    touched = true;
  }
  if (L.people[uid]?.out) {
    delete L.people[uid].out;
    touched = true;
  }
  if (L.recruitGoal && !L.recruitGoal.fulfilled && L.recruitGoal.askedBy === uid) {
    const ev = L.history[L.recruitGoal.eventId - 1];
    if (ev && !ev.follow) {
      ev.follow = `${name}已离队，补强${L.recruitGoal.posLabel}承诺终止。`;
      ev.followDay = Math.max(0, s.day);
      if (!L.badges.includes(ev.id)) L.badges.push(ev.id);
    }
    L.recruitGoal = null;
    touched = true;
  }
  if (Array.isArray(L.pendingFocus) && L.pendingFocus.some(e => e.uid === uid)) {
    L.pendingFocus = L.pendingFocus.filter(e => e.uid !== uid);
    touched = true;
  }
  if (Array.isArray(L.queue) && L.queue.some(e => e.a === uid)) {
    L.queue = L.queue.filter(e => e.a !== uid);
    touched = true;
  }
  return touched;
}

export function endSeasonLife(L, s) {
  for (const ag of L.agendas || []) {
    if (ag.done) continue;
    if (ag.type === 'seat_fight' && ag.policy === 'promise' && ag.stage === 1 && !ag.settledDay) {
      const ev = L.history[ag.stage1EventId - 1];
      if (ev && !ev.follow) {
        ev.follow = '赛季结束前有效场次不足，不判失约。';
        L.badges.push(ev.id);
      }
    }
    ag.done = true;
  }
  L.agendas = [];
  for (const id of Object.keys(L.outForMatch || {})) {
    if (L.people[id]) delete L.people[id].out;
  }
  L.outForMatch = {};
  L.outReason = {};
  L.pendingBets = [];
  L.pendingFocus = [];
}

export function onBeforeMatch(L, s, w, f) {
  const c = s.club;
  if (f.home !== c && f.away !== c) return;
  const ids = s.world.clubs[c].shirts;
  L.currentElig = Object.fromEntries(ids.map(id => [id, !banById(s, w.kind, id)]));
  const activeSetup = (s.matchday?.key === w.kind + '-' + w.round ? s.matchday : s.plan) || { formation: 0, starters: [] };
  const regularStarters = s.plan?.starters || [];
  const regularEligible = regularStarters.filter(id => !banById(s, w.kind, id));
  L.currentMatchSetup = {
    kind: w.kind,
    fixtureId: f.id,
    formation: activeSetup.formation ?? 0,
    starters: [...(activeSetup.starters || [])],
    regularStarters: [...regularStarters],
    regularEligibleCount: regularEligible.length,
    regularEligibleIds: regularEligible,
  };
}

export function onAfterMatch(L, s, w, f, rows) {
  const c = s.club;
  if (f.home !== c && f.away !== c) return;
  const day = matchDay(w);
  const oppId = f.home === c ? f.away : f.home;
  const oppName = s.world.clubs[oppId].name;
  const gf = f.home === c ? f.result.home : f.result.away;
  const ga = f.home === c ? f.result.away : f.result.home;
  const playedRows = f.lineups[c] || [];
  const rank = rows ? rows.findIndex(r => r.club === c) + 1 : 5;
  const staff = ensureStaffEntities(s, L);
  const coach = staff.coach;
  const setup = L.currentMatchSetup?.fixtureId === f.id ? L.currentMatchSetup : null;

  L.recentMatches.push({
    id: f.id, day, kind: w.kind, round: w.round,
    oppId, oppName, gf, ga, won: gf > ga, lost: gf < ga, rank,
    lineup: playedRows,
  });
  if (L.recentMatches.length > 10) L.recentMatches.shift();

  const ids = s.world.clubs[c].shirts;
  for (const id of ids) {
    const st = L.stats[id];
    if (!st) continue;
    const row = playedRows.find(r => r[0] === id);
    const elig = L.currentElig?.[id] ?? true;
    if (L.outForMatch[id] === f.id) {
      delete L.outForMatch[id];
      if (L.outReason) delete L.outReason[id];
      if (L.people[id]) delete L.people[id].out;
    }
    if (row) {
      st.played++;
      st.goals += row[1];
      st.assists += row[2];
      st.lastGoals = row[1];
      st.lastAssists = row[2];
      st.lastMatchDay = day;
      st.lastOpp = oppName;
      st.streak++;
      st.dry = row[1] > 0 ? 0 : st.dry + 1;
      if (group(s.world.people[id]) === 0) {
        st.concededLast = ga;
        if (ga === 0) st.cleanSheets++;
      }
    } else {
      st.streak = 0;
      st.lastGoals = 0;
      st.lastAssists = 0;
    }
    if (elig) {
      st.last5 = [...st.last5, { played: Boolean(row), day, opp: oppName, goals: row?.[1] || 0, assists: row?.[2] || 0 }].slice(-5);
    }
  }

  const pushBadge = (evId) => {
    if (evId && !L.badges.includes(evId)) L.badges.push(evId);
  };

  for (const ag of L.agendas) {
    if (ag.done || ag.settledDay != null) continue;
    if (!ids.includes(ag.a)) { ag.done = true; continue; }
    const row = playedRows.find(r => r[0] === ag.a);
    const elig = L.currentElig?.[ag.a] ?? true;
    const ev = L.history[ag.stage1EventId - 1];

    if (ag.type === 'seat_fight' && ag.stage === 1 && ag.awaitingMatches > 0) {
      if (!elig) continue;
      ag.checks.push({ day, opp: oppName, played: Boolean(row), goals: row?.[1] || 0, assists: row?.[2] || 0 });
      ag.awaitingMatches--;
      if (ag.policy === 'promise' && row) {
        ag.outcome = 'kept'; ag.settledDay = day;
        if (ev) {
          ev.follow = `对${oppName}，${pName(s, ag.a)}实际登场，教练兑现了出场承诺。`;
          ev.followDay = day; pushBadge(ev.id);
          shiftRel(L, s, ev, ag.a, coach, 1);
        }
        recordRep(s, { trust: 2, youth: years(s, s.world.people[ag.a]) <= 23 ? 1 : 0 }, { author: '足坛锐评', tag: '言出必行', uid: ag.a, club: c, text: `【说到做到】承诺给${pName(s, ag.a)}出场机会后立刻兑现，全联盟替补球员都在点赞。` });
        repairLedger(L, ag.a, 'broken_promise');
        addLedger(L, ag.a, { year: s.season, day, tag: 'kept_promise', who: ag.b, detail: `第 ${s.season} 季教练承诺两场内出场并兑现`, eventId: ag.stage1EventId });
      } else if (ag.awaitingMatches === 0) {
        if (ag.policy === 'promise') {
          ag.outcome = 'broken'; ag.settledDay = day;
          if (ev) {
            ev.follow = `约定两场有效比赛结束（末战对${oppName}），${pName(s, ag.a)}均未登场——教练失约。`;
            ev.followDay = day; pushBadge(ev.id);
            shiftRel(L, s, ev, ag.a, coach, -1);
          }
          recordRep(s, { trust: -3 }, { author: '更衣室观察', tag: '失约风波', uid: ag.a, club: c, text: `【承诺落空】答应让${pName(s, ag.a)}两场内登场却连坐板凳，主帅口碑明显受损。` });
          addLedger(L, ag.a, { year: s.season, day, tag: 'broken_promise', who: ag.b, detail: `第 ${s.season} 季承诺两场内出场却连坐板凳（失约）`, eventId: ag.stage1EventId });
        } else {
          const playedCount = ag.checks.filter(x => x.played).length;
          ag.outcome = playedCount > 0 ? 'earned_minute' : 'still_benched';
          ag.settledDay = day;
          if (ev) {
            ev.follow = `随后两场有效比赛（至对${oppName}），${pName(s, ag.a)}实际出场 ${playedCount} 次。`;
            ev.followDay = day; pushBadge(ev.id);
          }
        }
      }
    } else if (ag.type === 'staff_clash' && ag.stage === 1 && ag.awaitingMatches > 0) {
      ag.checks.push({ day, opp: oppName, played: Boolean(row), goals: row?.[1] || 0, assists: row?.[2] || 0, gf, ga });
      ag.awaitingMatches--;
      if (ag.awaitingMatches === 0) {
        ag.settledDay = day;
        if (ag.sub === 'doctor' && ag.policy === 'back_staff') {
          if (!row) {
            ag.outcome = 'sat_out';
            const docTrait = s.world.clubs[c]?.staff?.[3]?.trait;
            const docBonus = (docTrait === 'exclub' || docTrait === 'academy') ? 18 : 15;
            shiftEnergy(s, ag.a, docBonus);
            if (ev) {
              ev.follow = `对${oppName}按队医建议轮休 1 场，${pName(s, ag.a)}体能恢复 +${docBonus}%。`;
              ev.followDay = day;
              addMech(ev, `${pName(s, ag.a)} 体能 +${docBonus}%`, 'good');
              pushBadge(ev.id);
            }
          } else {
            ag.outcome = 'rest_breached';
            shiftRel(L, s, ev || { title: '违背队医轮休', effects: [] }, staff.doctor, coach, -1);
            shiftEnergy(s, ag.a, -12);
            if (ev) {
              ev.follow = `答应队医让${pName(s, ag.a)}轮休却仍派上场：队医不满，赛后额外疲劳 -12% 体能。`;
              ev.followDay = day;
              addMech(ev, `${pName(s, ag.a)} 额外疲劳 -12%`, 'bad');
              pushBadge(ev.id);
            }
          }
        } else {
          const good = row && (row[1] > 0 || row[2] > 0 || (group(s.world.people[ag.a]) <= 1 && ga === 0) || gf > ga);
          ag.outcome = !row ? 'sat_out' : good ? 'player_proved' : 'staff_proved';
          if (ag.sub === 'doctor' && ag.policy === 'back_player' && ag.outcome === 'staff_proved') {
            shiftEnergy(s, ag.a, -8);
            if (ev) addMech(ev, `${pName(s, ag.a)} 硬撑疲劳 -8%`, 'bad');
          }
        }
      }
    } else if (ag.type === 'recruit_push' && ag.stage === 1 && ag.awaitingMatches > 0) {
      const bRow = playedRows.find(r => r[0] === ag.b);
      ag.checks.push({ day, opp: oppName, gf, ga, won: gf > ga, lost: gf < ga, bPlayed: Boolean(bRow), bGoals: bRow?.[1] || 0, bAssists: bRow?.[2] || 0 });
      ag.awaitingMatches--;
      if (ag.awaitingMatches === 0) {
        ag.settledDay = day;
        const bShone = ag.checks.some(x => x.bGoals > 0 || x.bAssists > 0 || (ag.weakGroup <= 1 && x.bPlayed && x.ga === 0));
        const teamStruggled = ag.checks.filter(x => x.lost || (ag.weakGroup === 3 && x.gf === 0) || (ag.weakGroup <= 1 && x.ga >= 2)).length >= 2;
        ag.outcome = bShone ? 'target_proved' : teamStruggled ? 'weakness_exposed' : 'mixed';
      }
    } else if (ag.type === 'drought_pact' && ag.stage === 1 && ag.awaitingMatches > 0) {
      if (!row) continue;
      ag.checks.push({ day, opp: oppName, goals: row[1], assists: row[2] });
      ag.awaitingMatches--;
      const scored = row[1] > 0, assisted = row[2] > 0;
      if (scored || (ag.policy === 'assist_metric' && assisted) || ag.awaitingMatches === 0) {
        ag.settledDay = day;
        ag.outcome = scored ? 'scored' : (ag.policy === 'assist_metric' && assisted) ? 'assist_hit' : 'still_dry';
        if (ev) {
          ev.follow = `对${oppName}，${pName(s, ag.a)}进 ${row[1]} 球、助攻 ${row[2]} 次。`;
          ev.followDay = day; pushBadge(ev.id);
        }
      }
    } else if (ag.type === 'veteran_crossroad' && ag.stage === 1 && ag.awaitingMatches > 0) {
      const bRow = playedRows.find(r => r[0] === ag.b);
      ag.checks.push({ day, opp: oppName, vetPlayed: Boolean(row), kidPlayed: Boolean(bRow) });
      ag.awaitingMatches--;
      if (ag.awaitingMatches === 0) {
        ag.settledDay = day;
        const kp = ag.checks.filter(x => x.kidPlayed).length;
        const vp = ag.checks.filter(x => x.vetPlayed).length;
        if (ag.policy === 'back_vet') {
          if (vp === 0 || kp > vp) {
            ag.outcome = 'vet_breached';
            if (ev) {
              shiftRel(L, s, ev, ag.a, coach, -1);
              ev.follow = `承诺稳住老将${pName(s, ag.a)}主力却连续弃用/让位（老将 ${vp} 场 vs 新人 ${kp} 场）——失约。`;
              ev.followDay = day; pushBadge(ev.id);
            }
            addLedger(L, ag.a, { year: s.season, day, tag: 'broken_promise', who: ag.b, detail: '承诺稳住老将主力却连续弃用（失约）', eventId: ag.stage1EventId });
          } else {
            ag.outcome = 'vet_held';
          }
        } else if (ag.policy === 'push_youth') {
          if (kp === 0) {
            ag.outcome = 'kid_breached';
            if (ev) {
              shiftRel(L, s, ev, ag.b, coach, -1);
              ev.follow = `承诺给年轻的${pName(s, ag.b)}实战机会却两场未上——失约。`;
              ev.followDay = day; pushBadge(ev.id);
            }
            addLedger(L, ag.b, { year: s.season, day, tag: 'broken_promise', who: ag.a, detail: '承诺给年轻人实战机会却两场未上（失约）', eventId: ag.stage1EventId });
          } else {
            ag.outcome = 'kid_rose';
          }
        } else {
          ag.outcome = (vp >= 1 && kp >= 1) ? 'pair_kept' : 'pair_uneven';
        }
      }
    } else if (ag.type === 'selfish_clash' && ag.stage === 1 && ag.awaitingMatches > 0) {
      if (!row) continue;
      ag.checks.push({ day, opp: oppName, goals: row[1], assists: row[2], gf, ga });
      ag.awaitingMatches--;
      if (ag.awaitingMatches === 0) {
        ag.settledDay = day;
        ag.outcome = row[2] > 0 ? 'shared_ball' : row[1] > 0 ? 'scored_solo' : 'blanked';
        if (ev) { ev.follow = `对${oppName}，${pName(s, ag.a)}进 ${row[1]} 球、助攻 ${row[2]} 次。`; ev.followDay = day; pushBadge(ev.id); }
      }
    } else if (ag.type === 'cup_priority' && ag.stage === 1 && ag.awaitingMatches > 0) {
      if (w.kind !== 'cup') continue;
      if (ag.cupFixtureId && f.id !== ag.cupFixtureId) continue;
      const actualStarters = setup?.starters?.length ? setup.starters : playedRows.slice(0, 11).map(r => r[0]);
      const regElig = setup?.regularEligibleIds?.length ? setup.regularEligibleIds : (s.plan?.starters || []).filter(id => L.currentElig?.[id] ?? true);
      const overlap = regElig.filter(id => actualStarters.includes(id)).length;
      const reqFull = Math.min(8, regElig.length);
      const rotated = Math.max(0, regElig.length - overlap);
      const cupWon = gf > ga || f.result.penaltyWinner === c;
      ag.checks.push({ day, opp: oppName, gf, ga, won: cupWon, overlap, rotated, reqFull });
      ag.awaitingMatches--;
      ag.settledDay = day;
      if (ag.policy === 'go_cup') {
        if (overlap < reqFull) {
          ag.outcome = 'cup_breached';
          if (ev) {
            shiftRel(L, s, ev, ag.a, coach, -1);
            ev.follow = `杯赛对${oppName}仅上 ${overlap}/${reqFull} 名常用主力——未兑现全主力承诺（失约）。`;
            ev.followDay = day; pushBadge(ev.id);
          }
          addLedger(L, ag.a, { year: s.season, day, tag: 'broken_promise', who: staff.board, detail: '承诺杯赛全主力却大幅轮换（失约）', eventId: ag.stage1EventId });
        } else {
          ag.outcome = cupWon ? 'cup_kept_win' : 'cup_kept_loss';
          if (ev) {
            ev.follow = `杯赛对${oppName}排出 ${overlap} 名常用主力，${cupWon ? '兑现承诺并晋级！' : '兑现承诺但遗憾出局。'}`;
            ev.followDay = day; pushBadge(ev.id);
          }
        }
      } else {
        if (rotated < 3 && regElig.length >= 6) {
          ag.outcome = 'rotate_breached';
          if (ev) {
            shiftRel(L, s, ev, staff.board, coach, -1);
            ev.follow = `杯赛对${oppName}仅轮换 ${rotated} 名主力——未按承诺保护联赛体能（董事长不满）。`;
            ev.followDay = day; pushBadge(ev.id);
          }
        } else {
          ag.outcome = 'rotate_kept';
          if (ev) {
            shiftRel(L, s, ev, staff.board, coach, 1);
            ev.follow = `杯赛对${oppName}轮换 ${rotated} 名主力，按承诺稳住了联赛体能。`;
            ev.followDay = day; pushBadge(ev.id);
          }
        }
      }
    } else if (ag.type === 'pos_switch' && ag.stage === 1 && ag.awaitingMatches > 0) {
      const slotIdx = (setup?.starters || []).indexOf(ag.a);
      const slotGrp = slotIdx >= 0 ? slotLineGroup(setup?.formation ?? 0, slotIdx) : -1;
      const origGrp = ag.origGroup ?? group(s.world.people[ag.a]);
      const pushedForward = Boolean(row) && slotIdx >= 0 && slotGrp > origGrp;
      ag.checks.push({ day, opp: oppName, gf, ga, won: gf > ga, played: Boolean(row), goals: row?.[1] || 0, assists: row?.[2] || 0, pushedForward });
      ag.awaitingMatches--;
      ag.settledDay = day;
      if (ag.policy === 'try_it') {
        if (!pushedForward) {
          ag.outcome = 'switch_breached';
          if (ev) {
            shiftRel(L, s, ev, ag.a, coach, -1);
            ev.follow = `对${oppName}未将${pName(s, ag.a)}排到更靠前位置（${ag.targetLabel || '前场'}）——教练失约。`;
            ev.followDay = day; pushBadge(ev.id);
          }
          addLedger(L, ag.a, { year: s.season, day, tag: 'broken_promise', who: coach, detail: '承诺下场尝试前插位置却未调整站位（失约）', eventId: ag.stage1EventId });
        } else {
          const contributed = (row[1] > 0 || row[2] > 0);
          ag.outcome = contributed ? 'experiment_hit' : 'experiment_flat';
          if (ev) {
            ev.follow = `对${oppName}按约前移位置出战，交出 ${row[1]} 球 ${row[2]} 助攻。`;
            ev.followDay = day; pushBadge(ev.id);
          }
        }
      } else {
        ag.outcome = 'stayed_put';
      }
    } else if (['captain_split', 'press_leak', 'youth_challenge', 'bonus_dispute'].includes(ag.type) && ag.stage === 1 && ag.awaitingMatches > 0) {
      ag.checks.push({ day, opp: oppName, gf, ga, won: gf > ga, lost: gf < ga, played: Boolean(row), goals: row?.[1] || 0, assists: row?.[2] || 0 });
      ag.awaitingMatches--;
      if (ag.awaitingMatches === 0) {
        ag.settledDay = day;
        const wonAny = ag.checks.some(x => x.won);
        const cleanAny = ag.checks.some(x => x.ga === 0);
        if (ag.type === 'bonus_dispute') {
          ag.outcome = cleanAny ? 'clean_sheet' : 'conceded';
          if (ag.policy === 'feature_def' && ga === 0) {
            recordClubCash(s, '零封赢球奖', -100);
            if (ev) {
              ev.follow = `对${oppName}完成零封，俱乐部发放零封奖 10 万！`;
              ev.followDay = day;
              addMech(ev, '零封奖 -10 万', 'neutral');
              pushBadge(ev.id);
            }
          }
        } else {
          ag.outcome = wonAny ? 'rebound_win' : 'still_rough';
        }
      }
    }
  }

  for (const bet of L.pendingBets) {
    if (bet.done) continue;
    bet.done = true;
    const ev = L.history[bet.eventId - 1];
    if (!ev) continue;
    const row = playedRows.find(r => r[0] === bet.a);
    if (bet.kind === 'noodle_eggs') {
      if (!row) ev.follow = `对${oppName}，${pName(s, bet.a)}没上场。面馆老板把鸡蛋留给了上场门将：“谁守的算谁的。”`;
      else if (ga === 0) {
        ev.follow = `对${oppName}零封！面馆真给全街多加了一个蛋，老板把${pName(s, bet.a)}的照片贴在收银台正中：“今天一个没漏。”`;
        shiftRel(L, s, ev, bet.a, s.world.clubs[c].boss, 1);
      } else ev.follow = `对${oppName}丢了 ${ga} 球。面馆没挂免费牌，但老板给${pName(s, bet.a)}碗里偷偷卧了俩蛋：“一个算我的，一个算教练压惊。”`;
    } else if (bet.kind === 'barber_bet') {
      if (!row) ev.follow = `对${oppName}，${pName(s, bet.a)}没上场。理发师把预约单折成纸飞机：“坐板凳不算输，下回再来。”`;
      else if (row[1] > 0) {
        ev.follow = `对${oppName}进了 ${row[1]} 球！${pName(s, bet.a)}赛后真带着全队去理发店兑现了免单，老板边剪边喊“下场别再进了”。`;
        shiftRel(L, s, ev, bet.a, s.world.clubs[c].boss, 1);
      } else ev.follow = `对${oppName}没进球。${pName(s, bet.a)}戴着棒球帽进的更衣室，队友问发型怎么样，他说“至少省了发胶钱”。`;
    } else if (bet.kind === 'rain_umbrella') {
      if (gf > ga) {
        ev.follow = `对${oppName} ${gf}–${ga} 赢球！终场后小球迷在通道口接过签满名的黄雨伞，他爸笑着说：“下场主场的票已经买好了。”`;
        shiftRel(L, s, ev, bet.a, s.world.clubs[c].boss, 1);
      } else ev.follow = `对${oppName} ${gf}–${ga} 没赢。${pName(s, bet.a)}出去还伞，小孩摆摆手：“再借你一场，下回赢了再还！”`;
    } else if (bet.kind === 'wedding_match') {
      const scoreText = `${s.world.clubs[c].name} ${gf}–${ga} ${oppName}`;
      ev.follow = row ? `${scoreText}。${pName(s, bet.a)}赶上了比赛并登场。` : `${scoreText}。${pName(s, bet.a)}留在家中办婚礼，缺席本场。`;
    }
    ev.followDay = day;
    pushBadge(ev.id);
  }
  L.pendingBets = L.pendingBets.filter(b => !b.done);
  tryTriggerFocusEvent(L, s, day, w, f, playedRows, gf, ga, staff);
}

const FOCUS_MILESTONE_CHOICES = {
  3: [
    { code: 'finisher', text: '禁区抢点终结：把射门与头球练狠，踢法更果断射门' },
    { code: 'linkup', text: '回撤做球串联：提升传停脚法，踢法更倾向团队传球' },
    { code: 'dribbler', text: '持球突破撕扯：打磨盘带与带球，敢于一对一单挑' },
  ],
  2: [
    { code: 'playmaker', text: '掌控节奏发牌：专注传球与停球，成为中场节拍器' },
    { code: 'boxrunner', text: '后插上冲击禁区：强化射门与跑动，更积极前插抢点' },
    { code: 'destroyer', text: '中场扫荡硬拦截：提升抢断与体能，积极上抢压迫' },
  ],
  1: [
    { code: 'stopper', text: '正面单防与制空：练强抢断、身体与头球，踢法更硬朗' },
    { code: 'ballplay', text: '冷静卡位与出球：打磨传球与停球，减少盲目冒险' },
    { code: 'wingback', text: '边路往返插上：拉满跑动与体能，助攻前插更坚决' },
  ],
  0: [
    { code: 'shotstop', text: '门线极限扑救：精修守门反应与脚下停球' },
    { code: 'command', text: '防空统治与抗压：提升身体对抗与大心脏精神' },
    { code: 'sweep', text: '后场冷静出球：打磨传停能力，出球更稳健' },
  ],
};

function emitFocusEvent(L, s, day, uid, kind, ctx, staff) {
  const p = s.world.people[uid];
  if (!p) return null;
  const g = group(p);
  const id = L.serial + 1;
  let arc, title, lines, choices;
  if (kind === 'shine') {
    arc = 'focus:shine';
    title = '重点培养 · 高光后的顿悟';
    const statLine = ctx.goals > 0 ? `进 ${ctx.goals} 球` : ctx.assists > 0 ? `送出 ${ctx.assists} 次助攻` : '零封对手';
    lines = [
      `对${ctx.oppName}刚${statLine}，${p.name}赛后加练完主动敲开办公室门，眼里发着光。`,
      `${p.name}：“教练，这笔专项培养费没白花！我感觉踢球的窗户纸快捅破了，接下来这段您最想让我冲哪一项？”`,
    ];
    choices = [
      { code: 'push_peak', text: '把本位置最拿手的主项再往上顶一格（同步强化对应球风）' },
      { code: 'allround', text: '趁状态正热补齐基本功（传停与跑动体能稳步提升）' },
      { code: 'signature', text: '放手冲击个人招牌绝活（高概率领悟本位置招牌特技）' },
    ];
  } else if (kind === 'slump') {
    arc = 'focus:slump';
    title = '重点培养 · 逆风里的淬炼';
    lines = [
      `对${ctx.oppName}（${ctx.gf}–${ctx.ga}）球队失利，被重点培养的${p.name}全场哑火，赛后评论区全是质疑“这钱花值了吗”。`,
      `他低着头坐在理疗床边没吭声。作为力主培养他的主帅，你怎么表态？`,
    ];
    choices = [
      { code: 'shield', text: '公开护短替他扛雷，明确下场继续信他（抗压精神 +1，风评升温）' },
      { code: 'tough_love', text: '关起门严厉敲打并加练跑动体能（体能/跑动 +1，口碑·铁腕 +1）' },
      { code: 'calm_tape', text: '陪他单独拆解失误录像，先把基本功与纪律稳住' },
    ];
  } else {
    arc = 'focus:milestone';
    title = '重点培养 · 实战开窍';
    lines = [
      `在专项培养保障下，${p.name}本季已实战登场 ${ctx.apps} 场，体格与比赛感觉肉眼可见地不一样了。`,
      `${p.name}：“教练，现在踢比赛比刚上队时从容多了。我想请您拍板，接下来我重点往哪条路子长？”`,
    ];
    choices = FOCUS_MILESTONE_CHOICES[g] || FOCUS_MILESTONE_CHOICES[2];
  }
  const full = {
    id, year: s.season, day, c: s.club, k: '培养', kind: 'focus', arc, title,
    recall: '', contextText: '', a: uid, aName: p.name, b: staff.coach, bName: pName(s, staff.coach),
    u: staff.assistant, role: '重点培养 · 专属点拨', actors: [uid, staff.coach],
    lines, choices: choices.map(x => x.text), choiceCodes: choices.map(x => x.code),
    payload: { posGroup: g, oppName: ctx.oppName }, effects: [], answer: null, answerIndex: null,
    result: '', follow: '', followDay: null, reviewContract: false,
    stamp: `第 ${s.season} 季 · 重点培养`, fixture: s.world.clubs[s.club].name,
  };
  L.people[uid] = { ...(L.people[uid] || {}), name: p.name };
  L.queue.push(full);
  return full;
}

function tryTriggerFocusEvent(L, s, day, w, f, playedRows, gf, ga, staff) {
  const focus = s.focusTraining;
  if (!focus || !playedRows?.length) return null;
  const c = s.club, oppId = f.home === c ? f.away : f.home;
  const oppName = s.world.clubs[oppId]?.name || '对手';
  const staffLvl = s.world.clubs[c].staff?.[2]?.level || 1;
  const step1 = staffLvl >= 7 ? 4 : 5;
  const step2 = staffLvl >= 7 ? 9 : 11;
  for (const [uid, slot] of Object.entries(focus)) {
    if (!slot || (slot.events || 0) >= 2) continue;
    const row = playedRows.find(r => r[0] === uid);
    if (!row) continue;
    const p = s.world.people[uid];
    if (!p) continue;
    slot.types ??= [];
    const goals = row[1] || 0, assists = row[2] || 0;
    const isShine = !slot.types.includes('shine') && (goals > 0 || assists > 0 || (group(p) <= 1 && ga === 0));
    const isSlump = !slot.types.includes('slump') && (slot.apps || 0) >= 2 && gf < ga && goals === 0 && assists === 0;
    const isMilestone = (slot.apps || 0) >= ((slot.events || 0) === 0 ? step1 : step2);
    const kind = isShine ? 'shine' : isSlump ? 'slump' : isMilestone ? 'milestone' : null;
    if (!kind) continue;
    slot.events = (slot.events || 0) + 1;
    slot.types.push(kind);
    (L.pendingFocus ??= []).push({ uid, kind, ctx: { oppName, gf, ga, goals, assists, apps: slot.apps || 0 }, fireDay: day + 1 });
    return true;
  }
  return null;
}

function weakestPositionGroup(s, club) {
  const squad = roster(s, club);
  let best = { grp: 2, avg: 999, worstStarter: null };
  for (const grp of [1, 2, 3]) {
    const members = squad.filter(p => group(p) === grp);
    if (!members.length) continue;
    const avg = members.reduce((acc, p) => acc + rating(p), 0) / members.length;
    if (avg < best.avg) {
      const sorted = [...members].sort((x, y) => rating(x) - rating(y));
      best = { grp, avg, worstStarter: sorted[0] };
    }
  }
  return best;
}

// Stage an event for interactive UI (no closures stored in save JSON!)
function emitEvent(L, s, spec) {
  const id = L.serial + 1;
  const full = {
    id,
    year: s.season,
    day: spec.day,
    c: s.club,
    k: spec.k || (spec.choices?.length ? '决定' : '手记'),
    kind: spec.kind,
    arc: spec.arc || null,
    title: spec.title,
    recall: spec.recall || '',
    contextText: spec.recall || '',
    a: spec.a,
    aName: pName(s, spec.a),
    b: spec.b || null,
    bName: spec.b ? pName(s, spec.b) : null,
    u: spec.u || s.world.clubs[s.club].staff[0]?.id,
    role: spec.role || '更衣室',
    actors: (spec.actors || [spec.a, spec.b]).filter(Boolean),
    lines: spec.lines,
    choices: (spec.choices || []).map(c => typeof c === 'string' ? c : c.text),
    choiceCodes: (spec.choices || []).map(c => typeof c === 'string' ? c : c.code),
    payload: spec.payload || null,
    effects: [],
    answer: null,
    answerIndex: null,
    result: '',
    follow: '',
    followDay: null,
    reviewContract: Boolean(spec.reviewContract),
    stamp: `第 ${s.season} 季 · ${spec.role || '球队日常'}`,
    fixture: s.world.clubs[s.club].name,
  };
  for (const pid of full.actors) {
    if (s.world.people[pid]) L.people[pid] = { ...(L.people[pid] || {}), name: s.world.people[pid].name };
  }
  L.lastEventDay = spec.day;
  if (full.choices.length > 0) {
    L.queue.push(full);
    L.seasonDecisions++;
    L.lastDecisionDay = spec.day;
  } else {
    L.stage = full;
    L.seasonShorts++;
    L.lastShortDay = spec.day;
  }
  return full;
}

// Pure serializable resolver called when player clicks a choice (or closes a stage)
export function applyChoice(L, s, e, idx) {
  const staff = ensureStaffEntities(s, L);
  const code = e.choiceCodes?.[idx] || '';
  const x = e.aName || pName(s, e.a), y = e.bName || (e.b ? pName(s, e.b) : '队友');
  const tA = playerTraits(s, e.a);
  const R = rng(s.world.seed, 'res', e.year, e.day, e.id, code);
  const pl = e.payload || {};
  const boardName = pName(s, staff.board), docName = pName(s, staff.doctor), fanName = pName(s, staff.fan);
  const a = e.a, b = e.b;

  // Handle pure-narrative stage effects (no-choice Stage 2 payoffs)
  if (!e.choices.length) {
    for (const [u, v, d] of pl.autoRel || []) shiftRel(L, s, e, u, v, d);
    if (pl.autoLedger) addLedger(L, pl.autoLedger.pid, { year: s.season, day: e.day, ...pl.autoLedger.entry, eventId: e.id });
    return '已收录在执教手记。';
  }

  switch (e.arc) {
    case 'seat_fight:s1':
    case 'seat_fight:s1_scarred': {
      if (code === 'let_exit') {
        if (s.world.contracts[a]) s.world.contracts[a].leaveAtEnd = true;
        return `${x}冷着脸点头：“好，不用再互相演戏了，季末我走。”`;
      }
      if (code === 'hard_dismiss') {
        shiftRel(L, s, e, a, staff.coach, -1);
        addLedger(L, a, { year: s.season, day: e.day, tag: 'want_out', who: staff.coach, detail: '再次讨出场被强硬回绝', eventId: e.id });
        if (s.world.contracts[a]) s.world.contracts[a].leaveAtEnd = true;
        return `${x}摔门离开，下午就让经纪人给俱乐部发了季末离队函。`;
      }
      L.agendas.push({
        type: 'seat_fight', stage: 1, a, b, startDay: e.day,
        policy: code, policyLabel: e.answer, stage1EventId: e.id,
        awaitingMatches: 2, checks: [], outcome: null, settledDay: null, done: false,
      });
      if (code === 'promise') return `${x}记下了约定：“两场之内，替补也算——我盯着名单等您。”`;
      if (code === 'honest_no') {
        addLedger(L, a, { year: s.season, day: e.day, tag: 'honest_no', who: b, detail: `第 ${s.season} 季教练坦白不画出场大饼，讲清了轮换标准`, eventId: e.id });
        return `${x}皱了皱眉，但还是接受了直白话：“行，您不哄我，我拿训练表现说话。”`;
      }
      if (code === 'confront_apology') {
        repairLedger(L, a, 'broken_promise');
        return `${x}没再拍桌子：“行，看接下来两场怎么排吧。”`;
      }
      return `${x}和${y}一块去了录像室，两人约定谁也不藏私。`;
    }
    case 'seat_fight:broken_confront': {
      const ally = pl.ally, allyName = ally ? pName(s, ally) : null;
      if (code === 'own_mistake') {
        if (tA.obey >= 0 || rel5(s, a, staff.coach) >= 0) {
          repairLedger(L, a, 'broken_promise');
          addLedger(L, a, { year: s.season, day: e.day, tag: 'apology_noted', who: staff.coach, detail: '教练当面承认失约，暂未彻底翻脸', eventId: e.id });
          shiftRel(L, s, e, a, staff.coach, 1);
          return `${x}盯着你看了几秒，把名单折起来塞回口袋：“行，至少您没拿话敷衍我。但下回我只看实际名单。”`;
        }
        return `${x}没接你的台阶：“道歉我收下，可我还是记着这笔账。”他推门走了出去。`;
      }
      if (code === 'hardline') {
        shiftRel(L, s, e, a, staff.coach, -1);
        if (ally) shiftRel(L, s, e, ally, staff.coach, -1);
        addLedger(L, a, { year: s.season, day: e.day, tag: 'want_out', who: staff.coach, detail: '失约后教练强硬压下，彻底动了离队心思', eventId: e.id });
        if (s.world.contracts[a]) s.world.contracts[a].leaveAtEnd = true;
        return `${x}冷笑一声：“明白了，原来承诺只是客套话。”当天下午，他通过经纪人向董事长${boardName}递了季末离队意向。${allyName ? `连${allyName}这两天训练也沉默了不少。` : ''}`;
      }
      addLedger(L, a, { year: s.season, day: e.day, tag: 'exit_agreed', who: staff.coach, detail: '失约后双方谈妥季末放行', eventId: e.id });
      if (s.world.contracts[a]) s.world.contracts[a].leaveAtEnd = true;
      return `${x}反而松了口气：“好，痛快。剩下这几轮我职业踢完，夏天咱们好聚好散。”`;
    }
    case 'seat_fight:kept_one': {
      if (code === 'real_review') { shiftRel(L, s, e, a, staff.coach, 1); return `${x}把你指出的两个画面记在手机里：“行，有具体毛病就好办，下回我改给您看。”`; }
      shiftRel(L, s, e, a, b, tA.tough > 0 ? -1 : 1);
      return `训练加赛火药味十足，连场边替补都围过来看。${x}下场时喘着气对你说：“这样输了我也服气。”`;
    }
    case 'seat_fight:honest_pushback': {
      if (code === 'explain_tactics') {
        shiftRel(L, s, e, a, staff.coach, 1);
        addLedger(L, a, { year: s.season, day: e.day, tag: 'respected_standard', who: b, detail: '教练不画饼但讲清战术标准，服气接受轮换', eventId: e.id });
        return `${x}点点头：“原来您看的是出球和站位选择。行，我心里有底了，不白练。”`;
      }
      if (b) shiftRel(L, s, e, a, b, 1);
      return `${x}和${y}在训练里较足了劲，踢完反倒勾着肩去喝水。${x}冲你摆摆手：“不管下场谁上，至少这回公平。”`;
    }
    case 'recruit_push:s1': {
      L.agendas.push({
        type: 'recruit_push', stage: 1, a, b, weakGroup: pl.weakGroup, startDay: e.day,
        policy: code, policyLabel: e.answer, stage1EventId: e.id,
        awaitingMatches: 2, checks: [], outcome: null, settledDay: null, done: false,
      });
      if (code === 'back_recruit') {
        L.recruitGoal = {
          group: pl.weakGroup, posLabel: POS_NAME[pl.weakGroup],
          askedBy: a, askedByName: x, startSeason: s.season, startDay: e.day,
          eventId: e.id, fulfilled: false,
        };
        addMech(e, `已登记补强目标：${POS_NAME[pl.weakGroup]}`, 'good');
        shiftRel(L, s, e, a, staff.coach, 1); shiftRel(L, s, e, a, b, -1);
        return `${x}松了口气：“我就怕俱乐部满足现状。”但没过半天，风声还是飘进了${y}耳朵里。`;
      }
      if (code === 'protect_mate') {
        shiftRel(L, s, e, b, staff.coach, 1); shiftRel(L, s, e, a, staff.coach, -1);
        addLedger(L, b, { year: s.season, day: e.day, tag: 'backed_by_coach', who: a, detail: `队友要求补强${POS_NAME[pl.weakGroup]}时主教练当面护住了自己`, eventId: e.id });
        return `${x}撇了撇嘴：“行，您护短我理解。接下来两场咱们看积分榜说话。”`;
      }
      return `${x}和${y}在战术板前吵了十分钟，最后真找出两条协防补位的办法。`;
    }
    case 'recruit_push:target_confronts': {
      if (code === 'reassure_compete') { shiftRel(L, s, e, a, staff.coach, 1); return `${x}呼了口气：“只要不是提前把我判死刑，来谁我都敢跟他抢主力。”`; }
      shiftRel(L, s, e, a, staff.coach, -1);
      addLedger(L, a, { year: s.season, day: e.day, tag: 'felt_replaceable', who: b, detail: `主教练公开认可补强${POS_NAME[pl.weakGroup]}，感到随时会被替代`, eventId: e.id });
      return `${x}冷冷点头：“行，话说到这份上我也明白了。合同到期时大家各自选路。”`;
    }
    case 'recruit_push:board_pressure': {
      if (code === 'defend_authority') {
        shiftRel(L, s, e, a, staff.coach, -1);
        addLedger(L, a, { year: s.season, day: e.day, tag: 'recruit_dismissed', who: staff.board, detail: '建言引援并越级反映后被主教练强硬顶回', eventId: e.id });
        return `${boardName}权衡了一下：“行，用人我听主教练的。”但${x}得知后，在更衣室彻底收起了话头。`;
      }
      if (pl.weakGroup != null) {
        L.recruitGoal = {
          group: pl.weakGroup, posLabel: POS_NAME[pl.weakGroup],
          askedBy: a, askedByName: x, startSeason: s.season, startDay: e.day,
          eventId: e.id, fulfilled: false,
        };
        addMech(e, `已登记补强目标：${POS_NAME[pl.weakGroup]}`, 'good');
      }
      shiftRel(L, s, e, a, staff.coach, 1);
      return `${boardName}记下了位置需求。${x}私下给你发了条消息：“我不是针对队友，只是真想帮球队往上冲。”`;
    }
    case 'staff_clash:s1': {
      L.agendas.push({
        type: 'staff_clash', stage: 1, sub: pl.sub, a, b, startDay: e.day,
        policy: code, policyLabel: e.answer, stage1EventId: e.id,
        awaitingMatches: 1, checks: [], outcome: null, settledDay: null, done: false,
      });
      if (code === 'back_staff') {
        shiftRel(L, s, e, b, staff.coach, 1); shiftRel(L, s, e, a, staff.coach, -1);
        if (pl.sub === 'doctor') addMech(e, `待履约：下场让${x}轮休`, 'neutral');
        return `${x}气鼓鼓地拎着鞋去了场边，临走丢下一句：“行，你们专业，那下场输了别找我。”`;
      }
      if (code === 'back_player') {
        shiftRel(L, s, e, a, staff.coach, 1); shiftRel(L, s, e, b, staff.coach, -1);
        addLedger(L, a, { year: s.season, day: e.day, tag: 'backed_vs_staff', who: b, detail: `与${pl.sub === 'doctor' ? '队医' : '助教'}冲突时教练站了自己这边`, eventId: e.id });
        return `${y}没再多说，只在记录本上画了个圈：“行，下场踢完咱们看结果。”`;
      }
      return `${x}一口答应：“成交！下场我要是掉链子，队里怎么罚我都认。”`;
    }
    case 'staff_clash:staff_vindicated': {
      if (code === 'restore_staff') {
        shiftRel(L, s, e, b, staff.coach, 1); shiftRel(L, s, e, a, b, tA.obey >= 0 ? 1 : -1);
        return `${y}神色缓和了些。${x}点点头：“行，下回轮到该听他的，我闭嘴照做。”`;
      }
      return `${x}抬头看了你一眼，主动去找${y}拿了方案：“刚才算我冲动，别跟教练置气了。”`;
    }
    case 'drought_pact:s1': {
      L.agendas.push({
        type: 'drought_pact', stage: 1, a, b, startDay: e.day,
        policy: code, policyLabel: e.answer, stage1EventId: e.id,
        awaitingMatches: 2, checks: [], outcome: null, settledDay: null, done: false,
      });
      if (code === 'assist_metric') return `${x}眼睛亮了一下：“助攻也算数？行，那您说话算话，我先把球喂舒服了。”`;
      if (code === 'goal_metric') return `${x}咬了咬牙：“行，我自己扛，进不了球我认骂。”`;
      return `${y}拉着${x}直接奔了球场：“走，先给你喂十个空门找找听网响的感觉。”`;
    }
    case 'drought_pact:still_dry': {
      if (code === 'trust_him') { shiftRel(L, s, e, a, staff.coach, tA.mental >= 6 ? 1 : -1); return `${x}深吸一口气：“行，您敢接着赌我，我就敢接着要球。”`; }
      return `${x}明显松弛了下来：“谢谢教练没逼我硬扛，我先把传球和跑位找回来。”`;
    }
    case 'veteran_crossroad:s1': {
      L.agendas.push({
        type: 'veteran_crossroad', stage: 1, a, b, startDay: e.day,
        policy: code, policyLabel: e.answer, stage1EventId: e.id,
        awaitingMatches: 2, checks: [], outcome: null, settledDay: null, done: false,
      });
      if (code === 'back_vet') {
        shiftRel(L, s, e, a, staff.coach, 1); shiftRel(L, s, e, b, staff.coach, -1);
        recordRep(s, { youth: -1, kind: 1 }, { author: '更衣室观察', tag: '倚重老将', uid: a, club: s.club, text: `【稳住老臣】面对新老交替，主帅力挺老将${x}坐稳主力。` });
        addMech(e, `待履约：2 场内保${x}主力`, 'neutral');
        return `${x}拍了拍胸口：“放心，只要我还在场上，这条线塌不了。”`;
      }
      if (code === 'pair_handover') {
        recordRep(s, { trust: 1 });
        addMech(e, `待履约：2 场内两人各出场`, 'neutral');
        return `${x}冲${y}招了招手：“走吧，先去把下场对手的中路习惯画一遍。”`;
      }
      shiftRel(L, s, e, a, staff.coach, pl.proudVet ? -1 : 0); shiftRel(L, s, e, b, staff.coach, 1);
      recordRep(s, { youth: 2 }, { author: '足坛锐评', tag: '重用新人', uid: b, club: s.club, text: `【青春风暴】${s.world.clubs[s.club].name}主帅拍板提拔新星${y}，全联盟年轻替补都在关注。` });
      addMech(e, `待履约：2 场内给${y}出场`, 'neutral');
      return pl.proudVet ? `${x}眯了眯眼：“行，那咱就看看年轻人能不能扛住真刀真枪。”` : `${x}笑着点点头：“应该的，我在替补席给他压阵。”`;
    }
    case 'selfish_clash:s1': {
      L.agendas.push({
        type: 'selfish_clash', stage: 1, a, b, startDay: e.day,
        policy: code, policyLabel: e.answer, stage1EventId: e.id,
        awaitingMatches: 1, checks: [], outcome: null, settledDay: null, done: false,
      });
      if (code === 'force_pass') { shiftRel(L, s, e, b, staff.coach, 1); shiftRel(L, s, e, a, staff.coach, -1); return `${x}闷声说了句“行，下场我传给你们看”，转身进了更衣室。`; }
      if (code === 'back_instinct') { shiftRel(L, s, e, a, staff.coach, 1); shiftRel(L, s, e, a, b, -1); return `${y}摇了摇头没再争辩：“行，那下场我负责给他捡篮板球。”`; }
      return `第二天两人互喂了五十脚撞墙配合，踢完互相吐槽对方传得太轻，倒也没再红脸。`;
    }
    case 'captain_split:s1': {
      L.agendas.push({ type: 'captain_split', stage: 1, a, b, startDay: e.day, policy: code, policyLabel: e.answer, stage1EventId: e.id, awaitingMatches: 1, checks: [], outcome: null, settledDay: null, done: false });
      if (code === 'hard_camp') {
        shiftSquadEnergy(s, -6);
        addMech(e, '全队体能 -6%', 'bad');
        shiftRel(L, s, e, a, staff.coach, 1); shiftRel(L, s, e, b, staff.coach, -1);
        recordRep(s, { kind: -2 });
        return `${x}大声把全队叫回草坪加练逼抢，${y}皱着眉跟在队尾。`;
      }
      if (code === 'relax_reset') {
        shiftSquadEnergy(s, 8);
        addMech(e, '全队体能 +8%', 'good');
        shiftRel(L, s, e, b, staff.coach, 1); shiftRel(L, s, e, a, staff.coach, -1);
        recordRep(s, { kind: 2 });
        return `下午取消对抗改放半天假，${y}松了口气，${x}独自留下来对着墙练了半小时传球。`;
      }
      return `两人被你指定牵头开二十分钟球员闭门会，出来时居然统一了口风：“下场先拼防守，谁也不许互相埋怨。”`;
    }
    case 'pos_switch:s1': {
      const origGroup = group(s.world.people[a]);
      const targetLabel = origGroup === 1 ? '中场/前锋位' : '前锋位';
      L.agendas.push({ type: 'pos_switch', stage: 1, a, b, origGroup, targetLabel, startDay: e.day, policy: code, policyLabel: e.answer, stage1EventId: e.id, awaitingMatches: 1, checks: [], outcome: null, settledDay: null, done: false });
      if (code === 'try_it') {
        shiftRel(L, s, e, a, staff.coach, 1);
        addMech(e, `待履约：下场排进${targetLabel}`, 'neutral');
        return `${x}兴奋得像刚进一线队的小孩：“谢教练！下场只要您把我往前提一格，我一定踢出新花样！”`;
      }
      shiftRel(L, s, e, a, staff.coach, tA.obey >= 0 ? 0 : -1);
      return `${x}虽然有点遗憾，还是把训练背心套回了原位置：“行，先把本职守稳，以后有机会您再让我试试。”`;
    }
    case 'press_leak:s1': {
      L.agendas.push({ type: 'press_leak', stage: 1, a, b, startDay: e.day, policy: code, policyLabel: e.answer, stage1EventId: e.id, awaitingMatches: 1, checks: [], outcome: null, settledDay: null, done: false });
      if (code === 'lock_down') { shiftRel(L, s, e, a, staff.coach, -1); recordRep(s, { kind: -1 }); return `你收紧了训练场边手机管理，队里瞬间安静了不少，但私下议论反而更隐蔽了。`; }
      if (code === 'smoke_screen') { return `你笑着让助教故意在开放训练里摆了套假阵型，结果第二天小报果然上当写了一大篇，更衣室笑翻了天。`; }
      return `你在队会上只说了一句“场上表现才是真消息”，没抓内鬼，反而让几个本来紧张的年轻人松了口气。`;
    }
    case 'cup_priority:s1': {
      L.agendas.push({ type: 'cup_priority', stage: 1, a, b, cupFixtureId: pl.cupFixtureId || null, startDay: e.day, policy: code, policyLabel: e.answer, stage1EventId: e.id, awaitingMatches: 1, checks: [], outcome: null, settledDay: null, done: false });
      if (code === 'go_cup') {
        shiftRel(L, s, e, a, staff.coach, 1); shiftRel(L, s, e, staff.board, staff.coach, -1);
        recordRep(s, { bold: 2 }, { author: '足坛风向标', tag: '杯赛豪言', uid: a, club: s.club, text: `【死磕杯赛】${s.world.clubs[s.club].name}主帅拍板全主力拼杯赛，进取态度圈粉不少争冠心气球星。` });
        addMech(e, '待履约：杯赛 ≥8 名常用主力', 'neutral');
        return `${x}和几个核心拍桌叫好：“奖杯才是写进历史的东西！”董事长${boardName}在电话那头叹了口气：“联赛排名别掉链子就行。”`;
      }
      if (tA.proud || (L.stats[a]?.played || 0) >= 3) shiftRel(L, s, e, a, staff.coach, -1);
      recordRep(s, { bold: -1 });
      addMech(e, '待履约：杯赛至少轮换 3 名主力', 'neutral');
      return `你把联赛积分目标摊在白板上，${x}虽有不甘，但还是认同先稳住联赛根基。`;
    }
    case 'youth_challenge:s1': {
      L.agendas.push({ type: 'youth_challenge', stage: 1, a, b, youthName: pl.youthName, startDay: e.day, policy: code, policyLabel: e.answer, stage1EventId: e.id, awaitingMatches: 1, checks: [], outcome: null, settledDay: null, done: false });
      if (code === 'praise_kid') {
        shiftRel(L, s, e, a, staff.coach, -1);
        recordRep(s, { youth: 1 });
        if (pl.yId) {
          const wlist = (s.draftWatch ??= []);
          if (!wlist.includes(pl.yId)) wlist.push(pl.yId);
          addMech(e, `★ 已将${pl.youthName}加入选秀关注`, 'good');
        }
        return `你当众表扬了青年队的${pl.youthName}，${x}脸上一阵红一阵白，散场后一个人多加练了半小时折返跑。`;
      }
      shiftRel(L, s, e, a, staff.coach, 1);
      return `你笑着给${x}留了面子：“队内热身不算数，正式联赛见真章。”${x}暗地松了口气，回头却悄悄把${pl.youthName}的名字记在了手机里。`;
    }
    case 'bonus_dispute:s1': {
      L.agendas.push({ type: 'bonus_dispute', stage: 1, a, b, startDay: e.day, policy: code, policyLabel: e.answer, stage1EventId: e.id, awaitingMatches: 1, checks: [], outcome: null, settledDay: null, done: false });
      if (code === 'feature_def') {
        shiftRel(L, s, e, a, staff.coach, 1);
        addMech(e, '约定：下场零封发奖金 10 万', 'neutral');
        return `你拍板下场若能零封就发 10 万奖金，且复盘头版先放防守集锦。后防线几个人乐开了花，前锋${y}打趣：“那下回我进球是不是得排片尾彩蛋？”`;
      }
      return `你让前后场互相给对方挑“本场最硬一球”，两人挑着挑着反倒互相吹起来了。`;
    }
    case 'wedding': {
      const fid = pl.fixtureId, oppName = pl.oppName, isAway = pl.isAway;
      const setOut = () => { L.outForMatch[a] = fid; (L.people[a] ??= { name: x }).out = fid; };
      if (code === 'grant') {
        setOut();
        L.pendingBets.push({ eventId: e.id, kind: 'wedding_match', a });
        shiftRel(L, s, e, a, staff.coach, 1);
        recordRep(s, { kind: 2 }, { author: '绿茵夜话', tag: '人情味', uid: a, club: s.club, text: `【暖心主帅】婚宴撞赛程，${s.world.clubs[s.club].name}痛快给${x}批假！不少外队老将转发点赞。` });
        addMech(e, `${x} 本场请假缺阵`, 'neutral');
        addLedger(L, a, { year: s.season, day: e.day, tag: 'wedding_granted', who: staff.coach, detail: `第 ${s.season} 季对${oppName}前教练痛快批了婚假`, eventId: e.id });
        return `${x}连声道谢，塞给你一盒喜糖：“教练，这份人情我记着，回来我加倍跑回来！”`;
      }
      if (code === 'push_back') {
        const stays = isAway || tA.proud || R() < 0.65;
        L.pendingBets.push({ eventId: e.id, kind: 'wedding_match', a });
        if (stays) {
          setOut();
          shiftRel(L, s, e, a, staff.coach, -1);
          addMech(e, `${x} 本场请假缺阵`, 'bad');
          addLedger(L, a, { year: s.season, day: e.day, tag: 'wedding_friction', who: staff.coach, detail: `第 ${s.season} 季请婚假时教练要求改期，闹得不痛快`, eventId: e.id });
          return `${x}给家里打完电话，脸色沉了下来：“亲戚都坐了一屋子，没法改。这场我还是得请假，回头认罚。”`;
        }
        return `${x}跟家里商量了半小时，把迎宾推迟到了赛后：“行，我先上场，踢完换身西装直奔酒店！”`;
      }
      L.pendingBets.push({ eventId: e.id, kind: 'wedding_match', a });
      recordRep(s, { kind: -2 }, { author: '足坛锐评', tag: '铁腕争议', uid: a, club: s.club, text: `【铁石心肠？】主帅拒绝批婚假要求${x}留队出战，球圈评论两极分化。` });
      if (tA.obey <= 0) {
        setOut();
        shiftRel(L, s, e, a, staff.coach, -2);
        addMech(e, `${x} 抗命缺阵`, 'bad');
        addLedger(L, a, { year: s.season, day: e.day, tag: 'wedding_friction', who: staff.coach, detail: `第 ${s.season} 季教练拒绝婚假，擅自留家办婚礼彻底结怨`, eventId: e.id });
        return `${x}沉默了十秒，把训练袋放回地上：“对不住，教练。罚款停赛我都认，但这婚我明天必须去结。”说完转身离开。`;
      }
      shiftRel(L, s, e, a, staff.coach, -1);
      addLedger(L, a, { year: s.season, day: e.day, tag: 'wedding_friction', who: staff.coach, detail: `第 ${s.season} 季被迫为比赛推迟婚宴，心里一直有疙瘩`, eventId: e.id });
      return `${x}眼圈有点红，低头给未婚妻发了条语音。他留在了大名单里，但更衣室气氛一下冷了半截。`;
    }
    case 'farewell': {
      const oldName = pl.oldName || '老队友';
      if (code === 'pair_up') { shiftRel(L, s, e, a, b, 1); return `${x}笑着把柜子名牌递给队务：“行，${y}，先说好，你可别像${oldName}那样老抢我水喝。”`; }
      return `${x}听完你的打算，把${oldName}留下的护腕收进包里：“明白，老伙计走了，这摊子得有人接着扛。”`;
    }
    case 'contract:grudge':
    case 'contract:loyal':
    case 'contract:standard': {
      const trust = rel5(s, a, staff.coach);
      const ct = s.world.contracts[a];
      const applyEventRenew = () => {
        if (!ct) return;
        ct.until = Math.max(ct.until || s.season, s.season + 1);
        ct.tier = contractTier(ct.wageK);
        ct.wageK = playerTierWage(ct.tier);
        ct.signedSeason = s.season;
        delete ct.wageUnhappy;
        delete ct.wagePactSeason;
      };
      if (code === 'let_go') {
        if (ct) ct.leaveAtEnd = true;
        addMech(e, '已定季末离队', 'bad');
        return `${x}安静地合上文件夹：“提前告诉我总比最后一天通知强。剩下几轮我照样拼完。”`;
      }
      if (code === 'repair_renew') {
        if (trust >= -1 && R() < 0.65) {
          if (pl.scarTag) repairLedger(L, a, pl.scarTag);
          applyEventRenew();
          shiftRel(L, s, e, a, staff.coach, 1);
          addMech(e, `合同延至第 ${s.season + 1} 季`, 'good');
          return `${x}沉默了一会儿，把笔拧开：“行，就冲您今天肯把话说透，我再留一年。旧账翻篇。”`;
        }
        if (ct) ct.leaveAtEnd = true;
        addMech(e, '已定季末离队', 'bad');
        return `${x}摇了摇头：“裂过的杯子粘回去还是有缝。谢您坦白，但夏天我还是想换个环境。”`;
      }
      if (code === 'board_decide') {
        shiftRel(L, s, e, a, staff.coach, -1);
        if (ct) ct.leaveAtEnd = true;
        addMech(e, '已定季末离队', 'bad');
        return `${x}看都没看报价单就退了出来：“那没什么好谈的了，季末我走人。”`;
      }
      if (code === 'sign_now') {
        // Deterministic 100% renewal when no grudge and coach trust >= 0
        if (e.arc === 'contract:loyal' || trust >= 0 || R() < 0.72) {
          applyEventRenew();
          shiftRel(L, s, e, a, staff.coach, 1);
          addMech(e, `合同延至第 ${s.season + 1} 季`, 'good');
          return `合同当天落定，${x}原薪续约至第 ${s.season + 1} 季。他笑着说：“这下可以安心租下一年房了。”`;
        }
        return `关系尚有疙瘩，${x}希望再观望几轮，合同暂留季末敲定。`;
      }
      if (code === 'compete_renew') {
        if (R() < 0.6 + 0.08 * trust) {
          applyEventRenew();
          addMech(e, `合同延至第 ${s.season + 1} 季`, 'good');
          return `${x}点点头：“踢职业足球哪有铁饭碗，只要公平竞争我就签。”原薪续约一年。`;
        }
        return `${x}想了想：“我想去支能稳踢主力的队。”暂时搁置续约，留到季末看去向。`;
      }
      return `${x}点点头，表示理解俱乐部节奏，愿意等到赛季末再谈。`;
    }
    case 'focus:milestone': {
      const p = s.world.people[a];
      const boostAttr = (cands) => {
        const avail = cands.filter(i => p.attributes[i] < (p.special === i ? 9 : 10)).sort((u, v) => p.attributes[u] - p.attributes[v]);
        const idx = avail[0] ?? [0,1,2,3,4,5,6,7,8,9,10,11].find(i => p.attributes[i] < 10);
        if (idx == null) return null;
        p.attributes[idx]++;
        if (rating(p) >= 90) remember(s, 'worldClass', '重点培养突破至位置评分 90 分');
        addMech(e, `${skills[idx]} +1 (→${p.attributes[idx]})`, 'good');
        memory(s, a, `重点培养实战开窍，${skills[idx]}提升到 ${p.attributes[idx]}`);
        return skills[idx];
      };
      const shiftPref = (k, d, label) => {
        if (!p.preferences) return;
        p.preferences[k] = clamp((p.preferences[k] || 0) + d, -2, 2);
        addMech(e, label, 'mech');
      };
      const SPEC = {
        finisher:  { attrs: [6, 10], pref: ['xShot', 1, '球风：更果断射门'] },
        linkup:    { attrs: [3, 4],  pref: ['xShot', -1, '球风：更乐意做球'] },
        dribbler:  { attrs: [5, 1],  pref: ['xPass', 1, '球风：更敢持球突破'] },
        playmaker: { attrs: [3, 4],  pref: ['xPass', -1, '球风：更擅发牌传导'] },
        boxrunner: { attrs: [6, 0],  pref: ['xRun', 1, '球风：更积极前插'] },
        destroyer: { attrs: [7, 2],  pref: ['xPress', 1, '球风：更主动上抢'] },
        stopper:   { attrs: [7, 8, 10], pref: ['xTough', 1, '球风：对抗更硬朗'] },
        ballplay:  { attrs: [3, 4],  pref: ['xRisk', -1, '球风：出球更冷静'] },
        wingback:  { attrs: [0, 2],  pref: ['xRun', 1, '球风：边路前插更坚决'] },
        shotstop:  { attrs: [11, 4] },
        command:   { attrs: [8, 9] },
        sweep:     { attrs: [3, 4],  pref: ['xRisk', -1, '球风：后场出球更稳'] },
      };
      const cfg = SPEC[code] || SPEC.playmaker;
      const gained = boostAttr(cfg.attrs);
      if (cfg.pref) shiftPref(...cfg.pref);
      shiftRel(L, s, e, a, staff.coach, 1);
      recordRep(s, { youth: years(s, p) <= 23 ? 1 : 0 }, { author: '足坛锐评', tag: '成长观察', uid: a, club: s.club, text: `【新星点拨】${s.world.clubs[s.club].name}重点栽培的${x}近来进步明显，主帅亲手调整踢法见成效。` });
      return gained
        ? `${x}听完你的点拨眼睛一亮，连着几周加练落实，${gained}成功再上一阶！`
        : `${x}各项指标已接近顶峰，仍将你的打法要求牢记在心。`;
    }
    case 'focus:shine': {
      const p = s.world.people[a];
      const g = group(p);
      const boostAttr = (cands) => {
        const avail = cands.filter(i => p.attributes[i] < (p.special === i ? 9 : 10)).sort((u, v) => p.attributes[u] - p.attributes[v]);
        const idx = avail[0] ?? [0,1,2,3,4,5,6,7,8,9,10,11].find(i => p.attributes[i] < 10);
        if (idx == null) return null;
        p.attributes[idx]++;
        if (rating(p) >= 90) remember(s, 'worldClass', '重点培养突破至位置评分 90 分');
        addMech(e, `${skills[idx]} +1 (→${p.attributes[idx]})`, 'good');
        memory(s, a, `高光战顿悟，${skills[idx]}提升到 ${p.attributes[idx]}`);
        return skills[idx];
      };
      const mainMap = [[11, 4], [7, 8, 10], [3, 4, 5], [6, 10, 5]];
      const sigMap = [[11, 4], [7, 8, 10], [3, 5, 4], [6, 10, 5]];
      if (code === 'signature') {
        const staffLvl = s.world.clubs[s.club].staff?.[2]?.level || 1;
        const candSig = sigMap[g].find(i => p.attributes[i] < 10);
        if (p.special == null && candSig != null && R() < (0.72 + staffLvl * 0.03)) {
          p.special = candSig;
          addMech(e, `领悟招牌：${talentNames[candSig]}`, 'good');
          memory(s, a, `高光顿悟，领悟招牌特技「${talentNames[candSig]}」`);
          pushBuzz(s, { kind: 'media', author: '绿茵夜话', tag: '高光爆点', uid: a, club: s.club, text: `【绝活觉醒】${x}在重点培养期间领悟「${talentNames[candSig]}」，${s.world.clubs[s.club].name}这笔钱花得太值！` });
          return `${x}在训练场上彻底打通了任督二脉——正式领悟招牌特技「${talentNames[candSig]}」（上场自动 +1）！`;
        }
        const gained = boostAttr(mainMap[g]);
        return gained ? `距离招牌绝活还差临门一脚，但${x}把${gained}又磨高了一点！` : `${x}状态正盛，保持信心。`;
      }
      if (code === 'allround') {
        const gained = boostAttr([3, 4, 0, 2]);
        return gained ? `${x}沉下心来打磨基础，${gained}稳稳提升一档！` : `${x}基本功已极为扎实。`;
      }
      const gained = boostAttr(mainMap[g]);
      if (p.preferences) {
        if (g === 3) { p.preferences.xShot = clamp((p.preferences.xShot || 0) + 1, -2, 2); addMech(e, '球风：更果断终结', 'mech'); }
        else if (g === 1) { p.preferences.xTough = clamp((p.preferences.xTough || 0) + 1, -2, 2); addMech(e, '球风：更硬朗拦截', 'mech'); }
      }
      return gained ? `${x}乘势猛攻长板，${gained}突破至新高度！` : `${x}主项已达顶峰，在队内树立起榜样。`;
    }
    case 'focus:slump': {
      const p = s.world.people[a];
      const boostIdx = (cands) => {
        const avail = cands.filter(i => p.attributes[i] < (p.special === i ? 9 : 10)).sort((u, v) => p.attributes[u] - p.attributes[v]);
        const idx = avail[0];
        if (idx == null) return null;
        p.attributes[idx]++;
        addMech(e, `${skills[idx]} +1 (→${p.attributes[idx]})`, 'good');
        memory(s, a, `逆风淬炼，${skills[idx]}提升到 ${p.attributes[idx]}`);
        return skills[idx];
      };
      if (code === 'shield') {
        boostIdx([9]);
        shiftRel(L, s, e, a, staff.coach, 1);
        recordRep(s, { youth: 2, kind: 2 }, { author: '足坛锐评', tag: '护短头条', uid: a, club: s.club, text: `【护犊子】输球后主帅力挺重点培养的${x}：“责任在我，下场照样首发！”评论区吵翻了。` });
        return `${x}红着眼眶点点头：“教练，您敢扛这个雷，我拼了命也不会再让您失望。”`;
      }
      if (code === 'tough_love') {
        boostIdx([2, 0]);
        if (tA.obey <= -1) shiftRel(L, s, e, a, staff.coach, -1);
        recordRep(s, { kind: -2 }, { author: '更衣室观察', tag: '铁腕治军', uid: a, club: s.club, text: `【铁腕敲打】哪怕花了专项经费，${s.world.clubs[s.club].name}主帅照样关门加练敲打低迷新星${x}。` });
        return `${x}咬牙跑完最后一组折返跑，虽累得说不出话，但眼神里的散漫彻底不见了。`;
      }
      boostIdx([4, 3, 7]);
      if (p.preferences) { p.preferences.xObey = clamp((p.preferences.xObey || 0) + 1, -2, 2); addMech(e, '纪律：更服从战术', 'mech'); }
      return `逐帧看完失误录像后，${x}明显踏实了不少：“原来问题出在接球前那半秒，下场我改。”`;
    }
    case 'jianghu:pre_press': {
      const oppClub = s.world.clubs[pl.oppClub]?.name || '对手';
      if (code === 'praise_star') {
        shiftRel(L, s, e, a, staff.coach, 1);
        recordRep(s, { kind: 1 }, { author: x, tag: oppClub + ' · 社媒互动', uid: a, club: pl.oppClub, text: `感谢${s.world.clubs[s.club].name}主帅的公开称赞！场上各为其主，场下交个朋友。` });
        return `你的赞赏登上了赛前头版，${oppClub}核心${x}当晚就在社媒点了个赞并回敬一句客气话。`;
      }
      if (code === 'fire_back') {
        shiftRel(L, s, e, a, staff.coach, -1);
        shiftSquadEnergy(s, 4);
        addMech(e, '全队体能/劲头 +4%', 'good');
        if (pl.oppClub != null && pl.oppClub !== s.club) {
          recordRivalryIncident(s, s.club, pl.oppClub, 'press_clash', `第${s.season}季赛前发布会隔空硬怼${oppClub}核心${x}`);
        }
        recordRep(s, { bold: 2 }, { author: '足坛风向标', tag: '赛前火花', uid: a, club: pl.oppClub, text: `【火药味拉满】赛前发布会隔空喊话${oppClub}的${x}！全队斗志被直接点燃。` });
        return `你一句硬话直接引爆媒体头条！${x}冷哼回应“场上见”，自家更衣室倒是热血沸腾。`;
      }
      recordRep(s, { trust: 1 });
      return `你把焦点稳稳拉回战术本身，媒体觉得你老成持重，赛前波澜不惊。`;
    }
    case 'jianghu:tunnel_hero': {
      const oppClub = s.world.clubs[pl.oppClub]?.name || '对手';
      if (code === 'respect_invite') {
        shiftRel(L, s, e, a, staff.coach, 1);
        recordRep(s, { kind: 1 }, { author: '绿茵夜话', tag: '通道花絮', uid: a, club: pl.oppClub, text: `赛后通道被拍到！${s.world.clubs[s.club].name}主帅主动揽住${oppClub}功臣${x}聊了半分钟。` });
        return `${x}愣了一下，随即笑着握住你的手：“谢您赏识，以后真有机会合作就太好了。”`;
      }
      shiftRel(L, s, e, a, staff.coach, -1);
      recordRep(s, { bold: 1 });
      return `你面无表情擦肩而过，只留下一句“下次不会让你再这么舒服”。${x}回头盯了你两秒，记下了这笔账。`;
    }
    case 'jianghu:reunion': {
      const oppClub = s.world.clubs[pl.oppClub]?.name || '对手';
      if (code === 'warm_reunion') {
        shiftRel(L, s, e, a, staff.coach, 1);
        recordRep(s, { kind: 1, trust: 1 }, { author: x, tag: '旧部 · ' + oppClub, uid: a, club: pl.oppClub, text: `和老帅重逢叙旧真开心，当年在${s.world.clubs[s.club].name}的日子我一直记着。` });
        return `昔日师徒在通道碰拳拥抱，${x}眼圈微热：“教练，有空随时联系，我欠您一句谢谢。”`;
      }
      shiftRel(L, s, e, a, staff.coach, -1);
      shiftSquadEnergy(s, 3);
      addMech(e, '全队斗志 +3%', 'good');
      return `你客套一句就带队进场，${x}咬了咬牙，显然铁了心要在老东家面前证明自己。`;
    }
    case 'jianghu:outreach': {
      const oppClub = s.world.clubs[pl.oppClub]?.name || '对手';
      if (code === 'warm_encourage') {
        shiftRel(L, s, e, a, staff.coach, 1);
        recordRep(s, { youth: 1, kind: 1 }, { author: '体坛风向标', tag: '江湖传闻', uid: a, club: pl.oppClub, text: `据传${s.world.clubs[s.club].name}主帅私下勉励了${oppClub}的${x}，冬夏窗动向引人遐想。` });
        return `${x}收到你的话明显提了神：“有您这句话我心里有底了，转会窗开的时候咱们保持联系！”`;
      }
      recordRep(s, { trust: 1 });
      return `你礼貌点到为止、严守转会分寸，${x}尊重你的专业态度，没有多余风波。`;
    }
    case 'jianghu:coach_reunion': {
      const oppClub = s.world.clubs[pl.oppClub]?.name || '对手';
      if (code === 'warm_mentor') {
        shiftRel(L, s, e, a, staff.coach, 1);
        recordRep(s, { kind: 1, trust: 1 }, { author: x, tag: oppClub + '主帅 · 师徒重逢', uid: a, club: pl.oppClub, text: `再见当年带我踢球的恩师${pName(s, staff.coach)}，场上各为其主，场下永远敬重！` });
        return `你笑着拍拍${x}的肩：“当年我就看得出你早晚要拿起教鞭。”昔日弟子一脸动容。`;
      }
      shiftSquadEnergy(s, 3);
      addMech(e, '全队斗志/体能 +3%', 'good');
      recordRep(s, { bold: 1 });
      return `你收起私情，点明“今日各为其主，教导留到赛后”，全队精神一振。`;
    }
    case 'jianghu:exstaff_tip': {
      const oppClub = s.world.clubs[pl.oppClub]?.name || '对手';
      if (code === 'use_tip') {
        shiftSquadEnergy(s, 4);
        addMech(e, '针对备战体能 +4%', 'good');
        return `${x}结合在${oppClub}共事时的经验拆解了对方的习惯套路，全队训练省力又精准。`;
      }
      const oppStar = pl.oppStar;
      if (oppStar && s.world.people[oppStar]) {
        shiftRel(L, s, e, oppStar, staff.coach, 1);
        recordRep(s, { kind: 1 });
        return `你托${x}给前东家老熟人带去问候，${oppClub}头牌${pName(s, oppStar)}听完也对你颇有好感。`;
      }
      recordRep(s, { kind: 1 });
      return `你只笑说踢球讲究堂堂正正，这份风度让${x}心里更加服气。`;
    }
    case 'lifecycle:growth': {
      const p = s.world.people[a];
      const c = s.club;
      if (!p) return '决定已记录在执教手记。';
      p.lc ??= {};
      p.lc.gEv = 1;
      if (code === 'push_growth') {
        const res = grantEventXp(s, p, c, 35, '成长期加练突破');
        shiftEnergy(s, a, -6);
        const ext = R() < 0.35 && (p.lc.gBonus || 0) < 2;
        if (ext) {
          p.lc.gBonus = clamp((p.lc.gBonus || 0) + 1, -2, 2);
          p.lc.tag = '成长期冲刺';
        } else {
          p.lc.tag = '稳步成长期';
        }
        shiftRel(L, s, e, a, staff.coach, 1);
        addMech(e, res.broke ? `突破！${res.detail}` : res.capped ? '本季突破额度已满' : `${x} 成长进度 +35%`, 'good');
        addMech(e, `${x} 体能 −6%`, 'bad');
        if (ext) addMech(e, '成长期潜力延长', 'good');
        memory(s, a, ext ? '成长期加练奏效，状态上升势头得以延续' : '成长期主动加练，实战感觉明显提升');
        return `${x}二话不说加练了一个月折返与对抗，体能略显吃紧但脚下越来越有数。${res.broke ? `当场完成突破：${res.detail}！` : ''}${ext ? `${docName}反馈他的身体恢复弹性超出预期，这股上升势头还能再多走一阵。` : ''}`;
      }
      if (code === 'polish_iq') {
        const pool = (group(p) === 0 ? [11, 9, 3] : [3, 4, 9]).filter(i => p.attributes[i] < 9);
        const didAttr = pool.length && R() < 0.50;
        if (didAttr) {
          const k = pool.slice().sort((u, v) => p.attributes[u] - p.attributes[v])[0];
          p.attributes[k]++;
          p.lc.tag = '球商打磨中';
          memory(s, a, '专项打磨战术理解，' + skills[k] + '提升到 ' + p.attributes[k]);
          addMech(e, `${skills[k]} +1（当前 ${p.attributes[k]}）`, 'good');
        } else {
          const res = grantEventXp(s, p, c, 25, '战术理解提升');
          p.lc.tag = '球商打磨中';
          addMech(e, res.broke ? `突破！${res.detail}` : res.capped ? '本季突破额度已满' : `${x} 成长进度 +25%`, 'good');
        }
        recordRep(s, { trust: 1 });
        addMech(e, '口碑·守信 +1', 'good');
        return `你没催他盲目冲量，而是带着${x}反复抠选位与出球时机。他踢得愈发冷静，教练组风评也跟着更稳。`;
      }
      const res = grantEventXp(s, p, c, 18, '夯实基础稳步成长');
      p.lc.tag = '稳步成长期';
      shiftRel(L, s, e, a, staff.coach, 1);
      addMech(e, res.broke ? `突破！${res.detail}` : res.capped ? '本季突破额度已满' : `${x} 成长进度 +18%`, 'good');
      return `${x}放平心态按节奏打基础，${res.broke ? `顺势水到渠成突破：${res.detail}。` : '笑容明显轻松不少，和教练组也更默契了。'}`;
    }
    case 'lifecycle:early_decline': {
      const p = s.world.people[a];
      const c = s.club;
      if (!p) return '决定已记录在执教手记。';
      p.lc ??= {};
      p.lc.dEv = 1;
      if (code === 'medical_shield') {
        const nextGame = s.weeks.flatMap(w => w.games).find(g => g.id === pl.fixtureId && !g.result)
          || s.weeks.flatMap(w => w.games).find(g => g.away !== null && !g.result && [g.home, g.away].includes(c));
        if (nextGame) {
          L.outForMatch[a] = nextGame.id;
          (L.outReason ??= {})[a] = '科学减负轮休，缺席本场';
          (L.people[a] ??= { name: x }).out = nextGame.id;
          addMech(e, `${x} 科学轮休缺席本场`, 'neutral');
        }
        p.lc.shieldYear = s.season + 1;
        p.lc.tag = '减负保护中';
        shiftRel(L, s, e, staff.doctor, staff.coach, 1);
        addMech(e, '下季身体下滑得到保护', 'good');
        memory(s, a, '教练与队医及时启动减负保护方案，身体负担得以缓解');
        return `你拍板听从${docName}的预警，给${x}安排科学轮休与恢复计划。他起初还有点不甘心，但听完监测数据后也默默点头认可了你的远见。`;
      }
      if (code === 'retool_brain') {
        const dropIdx = p.attributes[0] > 2 ? 0 : (p.attributes[2] > 2 ? 2 : -1);
        if (dropIdx >= 0) p.attributes[dropIdx]--;
        const upPool = (group(p) === 0 ? [11, 9, 3] : [3, 4, 9]).filter(i => p.attributes[i] < 10);
        let upLabel = '';
        if (upPool.length) {
          const upIdx = upPool.slice().sort((u, v) => p.attributes[u] - p.attributes[v])[0];
          p.attributes[upIdx]++;
          upLabel = `${skills[upIdx]} +1`;
        }
        p.lc.dBonus = clamp((p.lc.dBonus || 0) + 1, -2, 2);
        p.lc.tag = '转型靠脑踢';
        if (dropIdx >= 0) addMech(e, `${skills[dropIdx]} −1`, 'bad');
        if (upLabel) addMech(e, upLabel, 'good');
        addMech(e, '球风转型，延缓下滑', 'good');
        memory(s, a, '主动转型调整球风，以经验与技术弥补跑动消耗');
        return `你和${x}摊开录像聊了整整半小时，干脆让他收起无谓折返，把精力全放在选位和一脚出球上。老本行慢慢翻出新花样。`;
      }
      shiftSquadEnergy(s, 3);
      shiftRel(L, s, e, a, staff.coach, 1);
      p.lc.riskYear = s.season + 1;
      p.lc.tag = '带负荷硬拼';
      addMech(e, '全队斗志/体能 +3%', 'good');
      addMech(e, '下季身体下滑风险上升', 'bad');
      memory(s, a, '在体能预警期选择带负荷硬拼以稳住主力位置');
      return `${x}感激你依然百分百信任他的主力位置，更衣室士气也跟着一震。不过${docName}还是在备忘录里悄悄划了一道红线——下季休赛期恐怕得还这笔账。`;
    }
    case 'lifecycle:aged_twilight': {
      const p = s.world.people[a];
      const c = s.club;
      if (!p) return '决定已记录在执教手记。';
      p.lc ??= {};
      p.lc.aEv = 1;
      if (code === 'fight_time') {
        const lc = computeLifecycle(p);
        const docLvl = s.world.clubs[c].staff?.[3]?.level || 3;
        const chance = agedResistChance(years(s, p), lc.declineStart, docLvl);
        if (R() < chance) {
          p.lc.halfShieldYear = s.season + 1;
          p.lc.tag = '逆龄保状态';
          shiftRel(L, s, e, a, staff.coach, 1);
          addMech(e, '成功延缓下季下滑', 'good');
          memory(s, a, '暮年自律苦练逆势顶住身体滑坡，再保一年巅峰余晖');
          return `谁也没想到这名老将靠着近乎苛刻的作息与加练真顶住了岁月侵蚀！${docName}看着体测报告连连感叹：“这自律简直像年轻人。”`;
        }
        p.lc.riskYear = s.season + 1;
        p.lc.tag = '逆龄拼搏期';
        addMech(e, '岁月难挡，下季下滑压力增加', 'bad');
        memory(s, a, '暮年强行冲刺但身体负荷加重，恢复愈发吃力');
        return `${x}咬着牙加完每堂课，眼神依旧倔强，但赛后冰敷袋越来越厚。${docName}私下叹气：“他尽力了，只是时间终究不饶人。”`;
      }
      if (code === 'mentor_youth') {
        const ids = s.world.clubs[c].shirts || [];
        const kidId = (pl.kidId && ids.includes(pl.kidId) && pl.kidId !== a)
          ? pl.kidId
          : ids.filter(id => id !== a && s.world.people[id]).sort((u, v) => years(s, s.world.people[u]) - years(s, s.world.people[v]))[0];
        if (kidId) {
          const kid = s.world.people[kidId];
          const res = grantEventXp(s, kid, c, 35, `老将${x}亲授经验`);
          shiftRel(L, s, e, a, kidId, 1);
          addMech(e, res.broke ? `${kid.name} 突破：${res.detail}` : res.capped ? `${kid.name} 本季突破已满` : `${kid.name} 成长进度 +35%`, 'good');
          memory(s, a, '在生涯暮年倾囊相授提携队内新秀' + kid.name);
        }
        p.lc.tag = '更衣室导师';
        recordRep(s, { kind: 1 });
        addMech(e, '口碑·宽厚 +1', 'good');
        return `${x}笑着把自己的护腿板和多年笔记塞给队里的年轻人，赛前演练一遍遍拆解细节。更衣室里大家都服他这份格局。`;
      }
      if (p.attributes[9] < 10) {
        p.attributes[9]++;
        addMech(e, `精神 +1（当前 ${p.attributes[9]}）`, 'good');
      }
      p.lc.rBonus = clamp((p.lc.rBonus || 0) + 1, -1, 2);
      p.lc.tag = '从容老将期';
      shiftRel(L, s, e, a, staff.coach, 1);
      addMech(e, '轮换节奏更从容，续航增强', 'good');
      memory(s, a, '放平心态接受轮换节奏，在更衣室愈发定海神针');
      return `${x}端起茶杯笑着说：“年轻时想踢满每一分钟，现在懂了怎么把每一分钟踢在刀刃上。”有他在替补席坐镇，全队心里都踏实。`;
    }
    default: {
      // Special life events from agenda-shorts.js carry declarative resolution via inline replay
      const fn = SPECIAL_RESOLVERS[e.arc];
      if (fn) return fn({ L, s, e, code, a, b, x, y, staff, shiftRel, addLedger, docName, fanName });
      return '决定已记录在执教手记。';
    }
  }
}

const SPECIAL_RESOLVERS = {
  brawl_food: ({ L, s, e, code, a, b, x, y, staff, shiftRel, addLedger }) => {
    if (code === 'fine_both') {
      recordClubCash(s, '队规罚金入账', 50);
      addMech(e, '队规罚金 +5 万', 'neutral');
      shiftRel(L, s, e, a, b, -1);
      return `两人黑着脸各掏了钱（罚金 5 万入账），但晚上聚餐时不知谁讲了个冷笑话，气氛总算松了些。`;
    }
    if (code === 'side_victim') {
      shiftRel(L, s, e, a, staff.coach, 1); shiftRel(L, s, e, b, staff.coach, -1); shiftRel(L, s, e, a, b, -1);
      addLedger(L, b, { year: s.season, day: e.day, tag: 'brawl_partner', who: a, detail: `因更衣室冲突被罚道歉，与${x}结下梁子`, eventId: e.id });
      return `${y}硬着头皮道了歉，但之后整整一周在更衣室都绕着${x}走。`;
    }
    return `第二天抢圈围了全队看热闹，两人踢完笑成一团，${y}愿赌服输买了一大箱冰美式，这场荒诞架反倒把两人打熟了。`;
  },
  brawl_photo: (ctx) => SPECIAL_RESOLVERS.brawl_food(ctx),
  bus_playlist: (ctx) => SPECIAL_RESOLVERS.brawl_food(ctx),
  noodle_eggs: ({ L, e, code, a, x }) => {
    L.pendingBets.push({ eventId: e.id, kind: 'noodle_eggs', a });
    return code === 'accept_fun'
      ? `面馆老板当场在红纸底下补了一行“教练加码双黄蛋”，${x}笑骂：“这下后卫谁漏人我跟谁急。”`
      : `${x}松了口气：“还是教练懂我，让我安安静静扑球比啥都强。”`;
  },
  barber_bet: ({ L, e, code, a, x }) => {
    L.pendingBets.push({ eventId: e.id, kind: 'barber_bet', a });
    return code === 'join_bet'
      ? `更衣室瞬间沸腾，队友们纷纷把自己的头发亮出来让${x}一定争气。`
      : `${x}吐吐舌头：“明白，我先把射门练准，保住头发要紧。”`;
  },
  fan_birthday: ({ L, s, e, code, a, b, shiftRel }) => {
    if (code === 'send_both') {
      shiftRel(L, s, e, a, b, 1);
      return `周末那天小孩看见两人在门外拎着蛋糕，激动得把刚背好的台词全忘了，只憋出一句“你们比电视里高多了”。`;
    }
    return `全队围着镜头唱跑调了三回，小孩妈妈回信说孩子把视频反复看了二十遍。`;
  },
  rain_umbrella: ({ L, e, a }) => {
    L.pendingBets.push({ eventId: e.id, kind: 'rain_umbrella', a });
    return `大家把那把亮黄色小伞立在更衣室正中，全队看着它笑了半天。`;
  },
  pet_referee: ({ L, s, e, code, a, b, x, y, staff, shiftRel }) => {
    if (code === 'adjust_shoot') {
      shiftRel(L, s, e, a, staff.coach, 1);
      return `${x}两头都没耽误。回来时裤腿上多了一排牙印，但他坚持说“那只金毛确实越位在先”。`;
    }
    return `${y}吹得极认真，居然给一只不肯起跑的法斗掏了张黄牌，现场视频在同城火了一整天。`;
  },
  rival_shirt: ({ L, s, e, code, a, x, staff, shiftRel }) => {
    if (code === 'humor_reply') {
      shiftRel(L, s, e, a, staff.coach, 1);
      return `${x}发了张穿着本队外套拎两捆大葱的照片，配文“买菜专用，绝不转会”，评论区瞬间笑成一片。`;
    }
    return `两天后风波自己散了，但队友们整周都故意管${x}叫“特产代购”。`;
  },
  mystery_scout: ({ L, s, e, code, a, x, y, staff, shiftRel }) => {
    if (code === 'tell_truth') {
      shiftRel(L, s, e, a, staff.coach, 1);
      return `${x}长舒一口气，转头逗${y}：“行啊小子，下次人家再来记得把鞋擦亮。”`;
    }
    return `${x}被你逗笑了：“行，下次他再来，我争取连他笔记都写满。”`;
  },
  penalty_duel: ({ L, s, e, code, a, b, x, y, staff, shiftRel }) => {
    if (code === 'pick_a') { shiftRel(L, s, e, a, staff.coach, 1); shiftRel(L, s, e, b, staff.coach, -1); return `${x}得意地冲${y}扬了扬眉毛：“听见没，老老实实给我冲禁区补射。”`; }
    if (code === 'pick_b') { shiftRel(L, s, e, b, staff.coach, 1); shiftRel(L, s, e, a, staff.coach, -1); return `${y}立刻去加练了一组勺子点球，被门将直接没收，笑翻全场。`; }
    return `两人都服气这个规矩，互相拍了拍手：“行，到时候谁造的谁主罚，别怂！”`;
  },
  lucky_boots: ({ L, s, e, code, a, b, x, y, staff, shiftRel }) => {
    if (code === 'force_wash') { shiftRel(L, s, e, b, staff.coach, 1); shiftRel(L, s, e, a, staff.coach, -1); return `${x}含泪把鞋送去清洗，嘴里念念有词。第二天更衣室终于能正常呼吸了，全队集体起立鼓掌。`; }
    return `走廊阳台上多了一个贴着“危险品勿动”的鞋箱，${y}终于摘下了口罩。`;
  },
  fire_alarm: ({ s, e, code, x, y }) => {
    if (code === 'sleep_in') {
      shiftSquadEnergy(s, 5);
      addMech(e, '全队体能 +5%', 'good');
      return `全队欢呼着散回房间补觉（全队体能 +5%）。只有${x}嘀咕：“那我白抱着战术板下十层楼了？”`;
    }
    return `大家按原定节奏集合，${y}一边发水一边说：“下次再误报，我改抱咖啡机下来。”`;
  },
  banner_typo: ({ L, s, e, code, a, x, staff, shiftRel }) => {
    if (code === 'fix_it') {
      shiftRel(L, s, e, a, staff.coach, 1);
      return `第二天新横幅挂了出来，字迹端正得像字帖。${x}悄悄松了口气。`;
    }
    return `${x}咬咬牙认了新外号，下场热身朝北看台挥手时，全场齐声喊得震天响，他自己也乐了。`;
  },
  charity_gk: ({ L, s, e, code, a, b, x, y, staff, shiftRel }) => {
    if (code === 'allow_safe') { shiftRel(L, s, e, a, b, 1); return `${x}真用小腿肚挡出一个点球，嘚瑟了一整周；${y}回敬：“下回我客串前锋抢你射门。”`; }
    shiftRel(L, s, e, a, staff.coach, -1); shiftRel(L, s, e, staff.doctor, staff.coach, 1);
    return `${x}嘀咕着摘下手套：“行吧，省得手指戳伤害您少一个轮换。”`;
  },
  jersey_swap: ({ L, s, e, code, a, x, staff, shiftRel, fanName }) => {
    if (code === 'back_publicly') {
      shiftRel(L, s, e, a, staff.coach, 1); shiftRel(L, s, e, a, staff.fan, -1);
      return `你的话被球迷代表${fanName}转进大群，大部分理性球迷声援，但看台仍有零星吐槽。${x}感动地说：“有您这句话，场上我拼命都值。”`;
    }
    return `${x}点点头：“明白，下次我拉他进通道再换，不让看台添堵。”`;
  },
};

// ---------- STAGE 2 FOLLOW-UP GENERATOR ----------
function tryAgendaFollowUp(L, s, day, staff) {
  const c = s.club, ids = s.world.clubs[c].shirts;
  const astName = pName(s, staff.assistant), docName = pName(s, staff.doctor), boardName = pName(s, staff.board);

  for (const ag of L.agendas) {
    if (ag.done || ag.settledDay == null || day < ag.settledDay + 2) continue;
    if (!ids.includes(ag.a)) { ag.done = true; continue; }
    const A = s.world.people[ag.a], x = A.name, tA = playerTraits(s, ag.a);
    const isGk = group(A) === 0;
    const bAlive = ag.b && ids.includes(ag.b);
    const y = bAlive ? pName(s, ag.b) : '队友';

    if (ag.type === 'seat_fight' && ag.stage === 1) {
      ag.stage = 2; ag.done = true;
      if (ag.outcome === 'broken') {
        const ally = ids.find(id => id !== ag.a && id !== ag.b && (L.stats[id]?.last5.filter(m => m.played).length ?? 5) <= 2);
        const recall = `前情：第 ${ag.startDay} 天你答应${x}两场有效比赛内至少出场一次，结果两场都没让他上。`;
        const lines = [
          `${x}绕过助教${astName}，直接把最近两场的出场名单拍在桌上。`,
          `${x}：“我数得很清楚，两场我都没停赛，一分钟没上。既然当初答应了不算数，以后我说的话您也不必听了。”`,
        ];
        if (ally) lines.push(`助教${astName}低声补了一句：“${pName(s, ally)}刚才也在门外，队里几个替补都在看您怎么收场。”`);
        return emitEvent(L, s, {
          day, kind: 'agenda', k: '兑现', arc: 'seat_fight:broken_confront',
          title: '失约后的摊牌', recall, a: ag.a, b: ally || ag.b, role: '更衣室冲突',
          actors: [ag.a, ally || ag.b, staff.assistant, staff.coach], lines, payload: { ally },
          choices: [
            { code: 'own_mistake', text: '当面承认失约，解释临场考量，不再画新饼但给他留个交代' },
            { code: 'hardline', text: '强硬压下：首发名单主教练说了算，不接受用旧账施压' },
            { code: 'open_exit', text: '干脆摊牌：如果你觉得这里没机会，季末我向董事会放行' },
          ],
        });
      }
      if (ag.outcome === 'kept') {
        const recentPlayed = L.stats[ag.a]?.last5.filter(m => m.played).length || 0;
        const bPlayed = bAlive ? (L.stats[ag.b]?.last5.filter(m => m.played).length || 0) : 5;
        if (recentPlayed >= 2 && bAlive) {
          return emitEvent(L, s, {
            day, kind: 'agenda', arc: 'seat_fight:kept_shift', title: '两个人的出场表',
            recall: `前情：第 ${ag.startDay} 天你兑现承诺给了${x}出场，随后五场他踢了 ${recentPlayed} 场，同位置的${y}踢了 ${bPlayed} 场。`,
            a: ag.a, b: ag.b, role: '训练场',
            lines: [
              `训练结束，${y}发现${x}的笔记本上不光记着自己的出场时间，连${y}的也按轮次标好了。`,
              `${y}：“你把我的出场也记着呢？”`,
              `${x}：“当然。教练上次说到做到，下回轮换我得算清该轮到谁。”`,
            ],
            payload: { autoRel: rel5(s, ag.a, ag.b) >= 0 ? [[ag.a, ag.b, 1]] : [] },
          });
        }
        return emitEvent(L, s, {
          day, kind: 'agenda', arc: 'seat_fight:kept_one', title: '那一场算交差吗',
          recall: `前情：第 ${ag.startDay} 天你兑现承诺让${x}上了一场，但之后他并没坐稳位置。`,
          a: ag.a, b: ag.b, role: '办公室',
          lines: [
            `${x}拿着那场出场的录像截图来找你。`,
            `${x}：“我知道您没食言，确实给了我那一场。可我就想问一句实话：那场是让我真竞争主力，还是应付完就让我回板凳？”`,
          ],
          choices: [
            { code: 'real_review', text: '当场指明他那场哪两个回合踢得不够坚决，给出明确改进点' },
            { code: 'pair_drill', text: isGk ? `让他和${y}加练一组扑救与出球对抗，凭表现定下轮门将` : `让他和${y}在分组对抗直接对位，赢的一方优先进下轮常用首发` },
          ],
        });
      }
      if (ag.policy === 'honest_no' || ag.policy === 'film_race') {
        const playedCount = ag.checks.filter(m => m.played).length;
        const recall = `前情：第 ${ag.startDay} 天你没给${x}画出场大饼，讲明了按状态和轮换标准用人；随后两场他出场 ${playedCount} 次。`;
        if (playedCount === 0 && tA.proud) {
          return emitEvent(L, s, {
            day, kind: 'agenda', arc: 'seat_fight:honest_pushback', title: '拿数据来对账',
            recall, a: ag.a, b: ag.b, role: '办公室',
            lines: [
              `${x}这两场照样没上，但他没发火，而是把助教${astName}的训练统计打印了出来。`,
              `${x}：“您上次说不画饼、按状态用人，我认。可我这周训练三项指标都在${y}前头，您总得告诉我差在哪儿。”`,
              bAlive ? `${y}在旁边听见了：“训练我确实没他拼，要不咱们真刀真枪加练一组？”` : `助教${astName}看了一眼表：“他的训练投入确实没得说。”`,
            ],
            choices: [
              { code: 'explain_tactics', text: '讲清战术分工差异，肯定他的数据并说明对阵哪类对手会优先用他' },
              { code: 'accept_challenge', text: `准了！让${x}和${y}在队内赛直接竞位，看谁更适合下轮对手` },
            ],
          });
        }
        const notesTopic = isGk ? '对手射手的罚球和射门习惯笔记' : '对手边路的防线习惯笔记';
        return emitEvent(L, s, {
          day, kind: 'agenda', arc: 'seat_fight:honest_earned', title: '不画饼反而踏实',
          recall, a: ag.a, b: ag.b, role: '更衣室',
          lines: playedCount > 0
            ? [`${x}靠自己踢上了场。赛后他在录像室把${y}叫过来一起复盘。`, `${y}：“你上回没拿到保证，还真没泄气啊？”`, `${x}：“教练把丑话说在前头，总比嘴上答应、名单上没我强。”`]
            : [`${x}虽然这两场仍没登场，但在更衣室里主动找${y}要了${notesTopic}。`, `${y}：“你真不急？”`, `${x}：“教练说了按状态排，我先把功课做足，轮到我时别掉链子。”`],
          payload: {
            autoRel: playedCount > 0 ? [[ag.a, staff.coach, 1]] : [],
            autoLedger: { pid: ag.a, entry: { tag: 'respected_standard', who: ag.b, detail: '认可教练不画饼的轮换态度' } },
          },
        });
      }
      continue;
    }

    if (ag.type === 'staff_clash' && ag.stage === 1) {
      ag.stage = 2; ag.done = true;
      const isDoc = ag.sub === 'doctor', staffId = isDoc ? staff.doctor : staff.assistant;
      const staffTitle = isDoc ? `队医${docName}` : `助教${astName}`;
      const lastCk = ag.checks.at(-1);
      const recall = `前情：第 ${ag.startDay} 天${x}公开顶撞${staffTitle}，你选择了「${ag.policyLabel}」。`;
      if (ag.outcome === 'rest_breached') {
        return emitEvent(L, s, {
          day, kind: 'agenda', arc: 'staff_clash:rest_breached', title: '轮休令成了空话',
          recall, a: staffId, b: ag.a, role: '医务室',
          lines: [
            `赛前刚说好让${x}轮休，结果对${lastCk.opp}他照样首发踢完，赛后体能监测直接亮了红灯（额外 -12% 体能）。`,
            `${staffTitle}把报告放到你桌上：“您要是觉得我的建议碍事，下次直接告诉我，别在球员面前答应了又不算数。”`,
          ],
          payload: { autoRel: [] },
        });
      }
      if (ag.policy === 'back_player') {
        if (ag.outcome === 'player_proved') {
          return emitEvent(L, s, {
            day, kind: 'agenda', arc: 'staff_clash:player_vindicated', title: '用场上表现回敬',
            recall, a: ag.a, b: staffId, role: '赛后通道',
            lines: [
              `对${lastCk.opp}一战，${x}用实打实的表现帮球队顶了下来。`,
              `${x}路过办公室时朝${staffTitle}眨了眨眼：“我早说状态在线，谢教练信我一回。”`,
              `${staffTitle}合上记录本：“这场算你看准了，但下回数据亮红灯我还是会照说。”`,
            ],
            payload: { autoRel: [[ag.a, staff.coach, 1]] },
          });
        }
        return emitEvent(L, s, {
          day, kind: 'agenda', arc: 'staff_clash:staff_vindicated', title: '复盘桌上的沉默',
          recall, a: ag.a, b: staffId, role: '录像室',
          lines: [
            `对${lastCk.opp}（${lastCk.gf}–${lastCk.ga}），${x}在场上明显慢了半拍。`,
            `${staffTitle}把比赛统计放回你面前：“我赛前提醒过。您护着球员我理解，但下次能不能先听完专业判断？”`,
            `${x}低着头没再嘴硬：“这场是我没踢好。”`,
          ],
          choices: [
            { code: 'restore_staff', text: `当着${x}的面表态：以后专业评估以${staffTitle}为准` },
            { code: 'split_blame', text: '把锅自己扛下来，缓和球员和职员之间的火药味' },
          ],
        });
      }
      return emitEvent(L, s, {
        day, kind: 'agenda', arc: 'staff_clash:after_discipline', title: '风暴过后',
        recall, a: ag.a, b: staffId, role: '基地',
        lines: ag.outcome === 'sat_out'
          ? [`按${staffTitle}的建议，${x}这场没硬撑，体能实打实恢复了 +15%。`, `${x}：“行吧，看来${staffTitle}不是故意跟我过不去。下轮我满血回来。”`]
          : [`对${lastCk.opp}踢完，${staffTitle}主动把整理好的个人镜头发给了${x}。`, `${x}：“只要不是在全队面前点名羞辱，你们指出毛病我都能听。”`],
        payload: { autoRel: ag.outcome === 'sat_out' ? [[ag.a, staffId, 1]] : [] },
      });
    }

    if (ag.type === 'recruit_push' && ag.stage === 1) {
      ag.stage = 2; ag.done = true;
      const posLabel = POS_NAME[ag.weakGroup];
      const recall = `前情：第 ${ag.startDay} 天${x}点名要求补强${posLabel}，你选择了「${ag.policyLabel}」。`;
      if (ag.policy === 'back_recruit' && bAlive) {
        if (ag.outcome === 'target_proved') {
          return emitEvent(L, s, {
            day, kind: 'agenda', arc: 'recruit_push:target_answers', title: '把位置踢回自己手里',
            recall, a: ag.b, b: ag.a, role: '更衣室',
            lines: [
              `听说你把${posLabel}列进引援意向后，原本首发的${y}憋着一股劲，近两场踢出了高水准。`,
              `${y}把赛后技术统计递给路过的${x}：“听说有人觉得我这位置得买人？要不您先帮我看看这两场数据？”`,
              `${x}挠了挠头：“你场场这么踢，我第一个去劝董事会省下这笔钱。”`,
            ],
            payload: { autoRel: [[ag.a, ag.b, 1]] },
          });
        }
        return emitEvent(L, s, {
          day, kind: 'agenda', arc: 'recruit_push:target_confronts', title: '你要把我换掉吗',
          recall, a: ag.b, b: ag.a, role: '办公室', payload: { weakGroup: ag.weakGroup },
          lines: [
            `${y}推开办公室门，脸色很难看。`,
            `${y}：“全队都传开了，${x}一提议，您就跟董事长${boardName}报了要买新${posLabel}。我在队里拼了这么久，就值他一句话？”`,
          ],
          choices: [
            { code: 'reassure_compete', text: '坦白讲：引援是为了补厚度，谁状态好谁首发，绝不直接宣判你出局' },
            { code: 'stand_by_plan', text: '不绕弯子：球队短板摆在积分榜上，每个位置都必须接受升级竞争' },
          ],
        });
      }
      if (ag.policy === 'protect_mate' && ag.outcome === 'weakness_exposed') {
        return emitEvent(L, s, {
          day, kind: 'agenda', arc: 'recruit_push:board_pressure', title: '董事长的来电',
          recall, a: ag.a, b: staff.board, role: '董事会', payload: { weakGroup: ag.weakGroup },
          lines: [
            `近两场${posLabel}位置又暴露了老毛病。董事长${boardName}把你叫到电话旁。`,
            `董事长${boardName}：“${x}私下找我聊过，说他早就提醒过您补强${posLabel}，您却一口回绝了。我得听听您的判断。”`,
          ],
          choices: [
            { code: 'defend_authority', text: '明确告知董事长：引援名单由教练组综合预算定，不允许球员越级施压' },
            { code: 'admit_need', text: `承认短板确实超预期，把补强${posLabel}登记进球队引援目标` },
          ],
        });
      }
      continue;
    }

    if (ag.type === 'drought_pact' && ag.stage === 1) {
      ag.stage = 2; ag.done = true;
      const lastCk = ag.checks.at(-1);
      const recall = `前情：第 ${ag.startDay} 天${x}因进球荒找你谈过，你选择了「${ag.policyLabel}」。`;
      if (ag.outcome === 'assist_hit') {
        return emitEvent(L, s, {
          day, kind: 'agenda', arc: 'drought_pact:assist_payoff', title: '统计表能拍照吗',
          recall, a: ag.a, b: ag.b, role: '更衣室',
          lines: [
            `对${lastCk.opp}，${x}还是没进球，但实打实送出了 ${lastCk.assists} 次助攻。`,
            `${x}：“教练，今天这张统计表我能拍张照吗？”`,
            `${y}：“你又没进。”`,
            `${x}：“所以得趁教练还没改口啊！”`,
          ],
          payload: {
            autoRel: [[ag.a, staff.coach, 1]],
            autoLedger: { pid: ag.a, entry: { tag: 'drought_supported', who: staff.coach, detail: '球荒时教练改看助攻并兑现认可' } },
          },
        });
      }
      if (ag.outcome === 'scored') {
        return emitEvent(L, s, {
          day, kind: 'agenda', arc: 'drought_pact:broke_drought', title: '录像先别停',
          recall, a: ag.a, b: ag.b, role: '录像室',
          lines: [
            `对${lastCk.opp}，${x}终于打破进球荒。赛后复盘时他叫停了助教手里的遥控器。`,
            `${y}：“球都进了，还看啥？”`,
            `${x}：“我想数数自己跑了几步，才想起来怎么庆祝。”`,
          ],
          payload: { autoRel: [[ag.a, staff.coach, 1]] },
        });
      }
      return emitEvent(L, s, {
        day, kind: 'agenda', arc: 'drought_pact:still_dry', title: '换个活法踢球',
        recall, a: ag.a, b: ag.b, role: '办公室',
        lines: [
          `两场过去，${x}依旧没能破门。他主动把球衣折整齐，坐到你对面。`,
          `${x}：“我不想再硬着头皮抢点打门了。下场您要是用我，能不能让我撤回来帮${y}做球，或者干脆先坐一轮替补醒醒脑？”`,
        ],
        choices: [
          { code: 'trust_him', text: '继续信任他打主力：“射手都有坎，躲过去反倒不敢起脚了”' },
          { code: 'reset_role', text: '采纳他的想法，让他暂时退一步换换节奏、帮队友做球' },
        ],
      });
    }

    if (ag.type === 'veteran_crossroad' && ag.stage === 1) {
      ag.stage = 2; ag.done = true;
      const isBreach = ag.outcome === 'vet_breached' || ag.outcome === 'kid_breached';
      const title = ag.outcome === 'vet_breached' ? '老将心寒了'
        : ag.outcome === 'kid_breached' ? '新人白等了两场'
          : ag.outcome === 'kid_rose' ? '交出去的袖标'
            : ag.outcome === 'pair_kept' ? '轮换接上了'
              : '姜还是老的辣';
      const lines = ag.outcome === 'vet_breached'
        ? [`明明刚答应稳住主力框架，这两场老将${x}却没得到应有的出场保障。`, `${x}收起训练背心：“教练，下次真想换人直说，没必要先给我吃颗假定心丸。”`]
        : ag.outcome === 'kid_breached'
          ? [`两场过去，说好要多练的年轻球员${y}一分钟没上。`, `${y}把护腿板塞回背包：“行，我知道自己还不够格，下次不追问了。”`]
          : ag.outcome === 'kid_rose'
            ? [`最近两场，年轻的${y}获得了实打实的出场时间。`, `${x}把一叠手写的对手习惯笔记递给${y}：“别客气，当年我接班的时候，老队长也骂了我半年。”`, `${y}：“哥，那您下场还帮我在场边喊吗？”　${x}：“喊，喊哑了我算你请客。”`]
            : ag.outcome === 'pair_kept'
              ? [`这两场${x}和${y}各有出场，节奏接得挺顺。`, `${x}冲${y}扬了扬下巴：“这么轮换下去，我倒省了半口喘气功夫。”`]
              : [`这两场老将${x}依旧稳坐主力。赛后拉伸时他冲${y}扬了扬下巴。`, `${x}：“想抢我的首发，光跑得快不够，还得学会什么时候慢半拍。”`, `${y}：“明白了，下周训练我盯着您学。”`];
      return emitEvent(L, s, {
        day, kind: 'agenda', arc: 'veteran_crossroad:s2', title,
        recall: `前情：第 ${ag.startDay} 天老将${x}就与新人${y}的交接找你谈过，你选择了「${ag.policyLabel}」。`,
        a: ag.outcome === 'kid_breached' ? ag.b : ag.a, b: ag.outcome === 'kid_breached' ? ag.a : ag.b,
        role: isBreach ? '更衣室冲突' : '训练场', lines,
        payload: { autoRel: !isBreach && ag.outcome === 'pair_kept' && bAlive ? [[ag.a, ag.b, 1]] : [] },
      });
    }

    if (ag.type === 'selfish_clash' && ag.stage === 1) {
      ag.stage = 2; ag.done = true;
      const lastCk = ag.checks.at(-1);
      return emitEvent(L, s, {
        day, kind: 'agenda', arc: 'selfish_clash:s2',
        title: ag.outcome === 'shared_ball' ? '那一脚传得真香' : ag.outcome === 'scored_solo' ? '进了球谁也不说话' : '还是没传出来',
        recall: `前情：第 ${ag.startDay} 天${y}抱怨${x}场上太独不传球，你选择了「${ag.policyLabel}」。`,
        a: ag.a, b: ag.b, role: '更衣室',
        lines: ag.outcome === 'shared_ball'
          ? [`对${lastCk.opp}，${x}特意把机会分了出来，实打实送出 ${lastCk.assists} 次助攻。`, `${y}在更衣室大声喊：“今天谁再说${x}独，我第一个不答应！”`, `${x}笑着回敬：“下次你跑慢半步，我照样自己打。”`]
          : ag.outcome === 'scored_solo'
            ? [`对${lastCk.opp}，${x}还是自己闷头打门——而且进了 ${lastCk.goals} 个。`, `${y}无奈地摊了摊手：“行吧，进了球你最大，我把嘴闭上。”`]
            : [`对${lastCk.opp}，${x}既没进球也没助攻。赛后更衣室安静得能听见滴水声。`, `${x}主动敲了敲${y}的柜门：“今天下半场右路那球我看见你了，没传是我的问题。”`],
        payload: { autoRel: bAlive ? [[ag.a, ag.b, ag.outcome === 'blanked' ? -1 : 1]] : [] },
      });
    }

    if (['captain_split', 'pos_switch', 'press_leak', 'cup_priority', 'youth_challenge', 'bonus_dispute'].includes(ag.type) && ag.stage === 1) {
      ag.stage = 2; ag.done = true;
      const lastCk = ag.checks.at(-1);
      const recall = `前情：第 ${ag.startDay} 天关于「${L.history[ag.stage1EventId - 1]?.title || ''}」，你选择了「${ag.policyLabel}」。`;
      const cfg = {
        captain_split: ag.outcome === 'rebound_win'
          ? { title: '赢球治百病', lines: [`对${lastCk.opp}拿下胜利，更衣室刚才还剑拔弩张的两拨人瞬间抱成一团。`, `${x}朝${y}举起运动饮料：“行，不管加练还是放假，赢球这套方案咱俩都认！”`], rel: bAlive ? [[ag.a, ag.b, 1]] : [] }
          : { title: '低谷里的背影', lines: [`对${lastCk.opp}仍没赢下来。赛后大巴没人说话，${x}和${y}各自戴上耳机坐到了一头一尾。`, `你知道这支球队的更衣室，急需一场实打实的胜利来解冻。`], rel: [] },
        pos_switch: ag.outcome === 'switch_breached'
          ? { title: '说好的往前踢呢', lines: [`对${lastCk.opp}踢完，${x}看着赛后阵型图沉默了很久。`, `${x}：“您上回答应让我往前试试，结果名单出来我还在老地方。下回不想试直说就行。”`], rel: [] }
          : ag.outcome === 'experiment_hit'
            ? { title: '歪打正着的灵光', lines: [`对${lastCk.opp}，${x}踢得游刃有余，直接交出了进球或助攻！`, `${x}咧着嘴冲助教喊：“我说我能踢这位置吧？下次战术板记得给我留个箭头！”`], rel: [[ag.a, staff.coach, 1]] }
            : ag.outcome === 'stayed_put'
              ? { title: '稳住本职这一关', lines: [`对${lastCk.opp}，${x}老老实实守好了原位置，赛后主动找助教核对了站位回放。`], rel: [] }
              : { title: '还是老本行踏实', lines: [`对${lastCk.opp}按约前移踢完，${x}擦着汗自己先笑了：“教练，看来跨行真不容易，我还是老老实实干回老本行吧。”`], rel: [] },
        press_leak: { title: '风波平息之后', lines: [`对${lastCk.opp}哨响，媒体注意力全转回到了比分本身，小报的八卦再没人提。`, `${x}拍拍胸口：“早知道球场声音比八卦响，上周咱白紧张一场。”`], rel: [] },
        cup_priority: ag.outcome === 'cup_breached'
          ? { title: '说好的全主力呢', lines: [`杯赛对${lastCk.opp}只上了 ${lastCk.overlap} 名常用主力，${x}赛后脸色铁青：“答应了全主力拼杯赛，临场却还是收着踢。”`], rel: [] }
          : ag.outcome === 'rotate_breached'
            ? { title: '董事长的问责', lines: [`杯赛对${lastCk.opp}只轮换了 ${lastCk.rotated} 人，董事长${boardName}打来电话：“明明说好保联赛体能，您怎么又把主力全压上了？”`], rel: [] }
            : ag.outcome === 'cup_kept_win'
              ? { title: '气势打出来了', lines: [`杯赛对${lastCk.opp}排出 ${lastCk.overlap} 名主力硬刚晋级，${x}带着全队绕场致意，士气肉眼可见地涨了一截！`], rel: [[ag.a, staff.coach, 1]] }
              : ag.outcome === 'cup_kept_loss'
                ? { title: '拼过了不留遗憾', lines: [`杯赛对${lastCk.opp}真按承诺上了全主力，虽然遗憾出局，${x}还是在更衣室拍手：“至少咱没怂着放弃！”`], rel: [] }
                : { title: '稳住了联赛大盘', lines: [`杯赛对${lastCk.opp}轮换了 ${lastCk.rotated} 名主力，联赛核心得到了喘息。`], rel: [] },
        youth_challenge: { title: '青训小孩带来的危机感', lines: [`这周训练明显上了一个强度。原本被青年队${ag.youthName}晃过的${x}，对${lastCk.opp}全场飞奔没敢有一秒松懈。`, `${x}赛后喘着气笑：“再不拼命，明年选秀真要被自家青年队抢饭碗了。”`], rel: [] },
        bonus_dispute: ag.outcome === 'clean_sheet'
          ? { title: '零封的含金量', lines: [`对${lastCk.opp}真的零封对手！赛后录像课第一段放的就是${x}带头完成的连续封堵，全队给后防线鼓足了半分钟掌。`], rel: [[ag.a, staff.coach, 1]] }
          : { title: '防线还得拧成绳', lines: [`对${lastCk.opp}丢了 ${lastCk.ga} 球，${x}主动在白板前认了锅：“下回零封之前，我先不跟前锋争镜头了。”`], rel: [] },
      }[ag.type];
      return emitEvent(L, s, {
        day, kind: 'agenda', arc: `${ag.type}:s2`, title: cfg.title,
        recall, a: ag.a, b: ag.b, role: /breached/.test(ag.outcome || '') ? '更衣室冲突' : '赛后回响', lines: cfg.lines,
        payload: { autoRel: cfg.rel },
      });
    }
  }
  return null;
}

function tryOpenJianghuEvent(L, s, day, staff) {
  const RJ = rng(s.world.seed, 'jianghu', s.season, day);
  if ((L.jianghuCountYear || 0) >= 3 || day < 10 || day > 115 || RJ() > 0.42) return null;
  const c = s.club, myName = s.world.clubs[c].name;
  const nextWeek = s.weeks.find(w => matchDay(w) >= day && matchDay(w) <= day + 3 && w.games.some(g => g.away !== null && !g.result && [g.home, g.away].includes(c)));
  const nextGame = nextWeek?.games.find(g => g.away !== null && !g.result && [g.home, g.away].includes(c));
  const lastM = L.recentMatches.at(-1);

  // 0) coach_reunion (former player now coaching the upcoming opponent!)
  if (!L.usedTopicsYear['jh:coach_reunion'] && nextGame) {
    const oppClub = nextGame.home === c ? nextGame.away : nextGame.home;
    const oppBossId = s.world.clubs[oppClub]?.boss;
    if (oppBossId && isFormerPlayer(s, oppBossId) && s.world.people[oppBossId]) {
      L.usedTopicsYear['jh:coach_reunion'] = true;
      L.jianghuCountYear = (L.jianghuCountYear || 0) + 1;
      const exName = pName(s, oppBossId), oppName = s.world.clubs[oppClub].name;
      return emitEvent(L, s, {
        day, kind: 'jianghu', k: '江湖', arc: 'jianghu:coach_reunion',
        title: '昔日弟子执掌对手帅印', a: oppBossId, b: staff.coach, role: '师徒过招', payload: { oppClub }, actors: [oppBossId, staff.coach],
        lines: [
          `赛前对阵表一看，${oppName}如今的主教练居然是你当年带过的${exName}！`,
          `赛前踏勘草皮时，昔日弟子笑着朝你迎了上来：“教练，以前听您在场边喊战术，这回轮到我跟您掰手腕了。”`,
        ],
        choices: [
          { code: 'warm_mentor', text: `笑着鼓励${exName}：“混出名堂了，场上各凭本事”（交情 +1，口碑·宽厚/守信 +1）` },
          { code: 'tactical_duel', text: '保持距离认真备战：“教导留到赛后，今天看球场”（全队体能/斗志 +3%）' },
        ],
      });
    }
  }

  // 0.5) exstaff_tip (staff member who used to work at upcoming opponent!)
  if (!L.usedTopicsYear['jh:exstaff_tip'] && nextGame) {
    const oppClub = nextGame.home === c ? nextGame.away : nextGame.home;
    const exM = (s.world.clubs[c].staff || []).find(m => m.formerClubs?.includes(oppClub));
    if (exM && s.world.people[exM.id]) {
      L.usedTopicsYear['jh:exstaff_tip'] = true;
      L.jianghuCountYear = (L.jianghuCountYear || 0) + 1;
      const oppName = s.world.clubs[oppClub].name;
      const oppStar = s.world.clubs[oppClub].shirts.slice().sort((u, v) => rating(s.world.people[v]) - rating(s.world.people[u]))[0];
      return emitEvent(L, s, {
        day, kind: 'jianghu', k: '江湖', arc: 'jianghu:exstaff_tip',
        title: '前东家故人的赛前情报', a: exM.id, b: staff.coach, role: '江湖人脉', payload: { oppClub, oppStar }, actors: [exM.id, staff.coach],
        lines: [
          `本轮碰上${oppName}，队里的${exM.name}（曾在${oppName}任职）主动推门进来。`,
          `${exM.name}：“那边几位老主力的习惯我闭着眼都摸得清。教练，这情报您打算怎么用？”`,
        ],
        choices: [
          { code: 'use_tip', text: '采纳前东家习惯分析，做针对性备战（全队体能 +4%）' },
          { code: 'greet_old_friends', text: `托${exM.name}给前东家熟人带声好，堂堂正正切磋（对方头牌交情 +1）` },
        ],
      });
    }
  }

  // 1) reunion (former player in upcoming or recent opponent)
  if (!L.usedTopicsYear['jh:reunion']) {
    const checkClubs = [];
    if (nextGame) checkClubs.push(nextGame.home === c ? nextGame.away : nextGame.home);
    if (lastM && day <= lastM.day + 3) checkClubs.push(lastM.oppId);
    for (const oppClub of checkClubs) {
      const exId = s.world.clubs[oppClub]?.shirts.find(uid => isFormerPlayer(s, uid));
      if (!exId) continue;
      L.usedTopicsYear['jh:reunion'] = true;
      L.jianghuCountYear = (L.jianghuCountYear || 0) + 1;
      const exName = pName(s, exId), oppName = s.world.clubs[oppClub].name;
      const rel = rel5(s, exId, staff.coach);
      return emitEvent(L, s, {
        day, kind: 'jianghu', k: '江湖', arc: 'jianghu:reunion',
        title: rel >= 0 ? '重逢旧部' : '旧怨重逢',
        a: exId, b: staff.coach, role: '故人重逢', payload: { oppClub }, actors: [exId, staff.coach],
        lines: rel >= 0
          ? [`碰到${oppName}的${exName}——他曾效力于${myName}，离队后一直没忘了旧情。`, `${exName}在通道远远朝你挥手：“教练，好久不见！最近球队踢得挺带劲啊。”`]
          : [`迎面遇上如今披挂${oppName}球衣的${exName}。当年在${myName}分手并不算愉快。`, `${exName}淡淡打了个招呼：“教练，听说您还在带${myName}，下回球场上可得好好过过招。”`],
        choices: [
          { code: 'warm_reunion', text: rel >= 0 ? '笑着拥抱叙旧，约定赛后喝一杯（交情 +1）' : '大方示好、主动释怀旧账（交情 +1，风评升温）' },
          { code: 'sharp_edge', text: '客套一句各自备战，激发本队斗志（交情 -1，全队斗志 +3%）' },
        ],
      });
    }
  }

  // 2) tunnel_hero (post-match respect for rival standout)
  if (!L.usedTopicsYear['jh:tunnel_hero'] && lastM && day <= lastM.day + 3 && lastM.oppId != null && lastM.oppId !== c) {
    const oppClub = lastM.oppId, oppName = s.world.clubs[oppClub]?.name || '对手';
    const oppFixture = s.weeks.flatMap(w => w.games).find(g => g.id === lastM.id);
    const oppRows = oppFixture?.lineups?.[oppClub] || [];
    const standouts = oppRows.filter(([, g, a]) => g > 0 || a > 0 || lastM.gf === 0).sort((u, v) => (v[1] * 2 + v[2]) - (u[1] * 2 + u[2]));
    const heroId = standouts[0]?.[0] || s.world.clubs[oppClub]?.shirts.slice().sort((u, v) => rating(s.world.people[v]) - rating(s.world.people[u]))[0];
    if (heroId && s.world.people[heroId]) {
      L.usedTopicsYear['jh:tunnel_hero'] = true;
      L.jianghuCountYear = (L.jianghuCountYear || 0) + 1;
      const hx = pName(s, heroId);
      return emitEvent(L, s, {
        day, kind: 'jianghu', k: '江湖', arc: 'jianghu:tunnel_hero',
        title: '赛后通道惜英雄', a: heroId, b: staff.coach, role: '球场通道', payload: { oppClub }, actors: [heroId, staff.coach],
        lines: [
          `刚踢完${oppName}，对方阵中的${hx}本场表现极为抢眼。`,
          `赛后在球员通道擦肩而过，他礼貌地冲你点了点头。身边记者举着手机在拍，你打算怎么招呼？`,
        ],
        choices: [
          { code: 'respect_invite', text: `上前夸赞${hx}：“踢得真漂亮，以后有机会合作！”（交情 +1）` },
          { code: 'cold_pass', text: '冷脸走开并记在战术本上，下回专门盯死他（交情 -1，口碑·锐气 +1）' },
        ],
      });
    }
  }

  // 3) pre_press (media microphone before upcoming match)
  if (!L.usedTopicsYear['jh:pre_press'] && nextGame) {
    const oppClub = nextGame.home === c ? nextGame.away : nextGame.home;
    const oppName = s.world.clubs[oppClub].name;
    const oppStar = s.world.clubs[oppClub].shirts.map(uid => s.world.people[uid]).filter(Boolean).sort((u, v) => rating(v) - rating(u))[0];
    if (oppStar) {
      L.usedTopicsYear['jh:pre_press'] = true;
      L.jianghuCountYear = (L.jianghuCountYear || 0) + 1;
      return emitEvent(L, s, {
        day, kind: 'jianghu', k: '江湖', arc: 'jianghu:pre_press',
        title: '赛前发布会隔空喊话', a: oppStar.id, b: staff.coach, role: '赛前媒体', payload: { oppClub }, actors: [oppStar.id, staff.coach],
        lines: [
          `对阵${oppName}在即，发布会上记者把话筒直接递了过来。`,
          `“教练，${oppName}头号球星${oppStar.name}（评分 ${rating(oppStar)}）近期风头正盛，您怎么评价他？”`,
        ],
        choices: [
          { code: 'praise_star', text: `公开盛赞${oppStar.name}：“联赛顶级选手，我很欣赏他的球风”（交情 +1）` },
          { code: 'fire_back', text: `放狠话立势：“名气不等于进球，看我们怎么锁死他！”（交情 -1，全队体能/劲头 +4%）` },
          { code: 'low_key', text: '低调敷衍：“我们只专注自己的比赛”（口碑·稳重 +1）' },
        ],
      });
    }
  }

  // 4) outreach (off-pitch contact / admiring rival youngster or contract-year player)
  if (!L.usedTopicsYear['jh:outreach'] && day >= 28 && day <= 105) {
    const cands = s.world.clubs.filter(t => t.id !== c).flatMap(t => t.shirts.map(uid => ({ uid, club: t.id, p: s.world.people[uid], ct: s.world.contracts[uid] })))
      .filter(x => x.p && x.ct && !retiring(s, x.p) && (years(s, x.p) <= 22 || x.ct.until <= s.season) && rel5(s, x.uid, staff.coach) < 2)
      .sort((u, v) => rel5(s, v.uid, staff.coach) - rel5(s, u.uid, staff.coach) || rating(v.p) - rating(u.p));
    const pickTarget = cands[0];
    if (pickTarget) {
      L.usedTopicsYear['jh:outreach'] = true;
      L.jianghuCountYear = (L.jianghuCountYear || 0) + 1;
      const tx = pickTarget.p.name, oppName = s.world.clubs[pickTarget.club].name;
      const why = years(s, pickTarget.p) <= 22 ? '在队里机会不多但很渴望踢球' : '合同即将到期正在打听下家';
      return emitEvent(L, s, {
        day, kind: 'jianghu', k: '江湖', arc: 'jianghu:outreach',
        title: '足坛聚会上的偶遇', a: pickTarget.uid, b: staff.coach, role: '场外社交', payload: { oppClub: pickTarget.club }, actors: [pickTarget.uid, staff.coach],
        lines: [
          `休赛间歇的一场足坛晚宴上，${oppName}的${tx}（${years(s, pickTarget.p)} 岁 · ${why}）借着敬酒的机会凑过来聊了两句。`,
          `${tx}：“早就听说您带队风格鲜明，有机会真想讨教两招。”`,
        ],
        choices: [
          { code: 'warm_encourage', text: `诚恳勉励：“保持好状态，转会窗开的时候说不定有机会合作”（交情 +1）` },
          { code: 'polite_bound', text: '礼貌寒暄守住规矩，不轻易承诺引援（口碑·守信 +1）' },
        ],
      });
    }
  }
  return null;
}

// ---------- NEW DECISION OPENER (12 AGENDAS + WEDDING + FAREWELL + CONTRACT + 16 SPECIALS + JIANGHU) ----------
function tryOpenDecisionEvent(L, s, day, staff) {
  const c = s.club, ids = s.world.clubs[c].shirts;
  const R = rng(s.world.seed, 'open', s.season, day);
  const astName = pName(s, staff.assistant), docName = pName(s, staff.doctor), boardName = pName(s, staff.board);
  const activeCount = L.agendas.filter(a => !a.done).length;
  const activeLeads = new Set(L.agendas.filter(a => !a.done).map(a => a.a));

  if (L.seasonDecisions >= 12 || day - L.lastDecisionDay < 6) return null;

  // 1. WEDDING CLASH (3-season cooldown)
  const tomorrowWeek = s.weeks.find(w => matchDay(w) === day + 1);
  const tomorrowGame = tomorrowWeek?.games.find(g => g.away !== null && !g.result && [g.home, g.away].includes(c));
  if (tomorrowGame && !L.usedTopicsYear.wedding && s.season - (L.agendaLastYear.wedding ?? -9) >= 3 && day > 18 && day < 105 && R() < 0.24) {
    const groom = ids.find(id => {
      const p = s.world.people[id], age = years(s, p);
      return age >= 23 && age <= 34 && group(p) !== 0 && !activeLeads.has(id) && !hasLedger(L, id, 'wedding_granted', false) && !hasLedger(L, id, 'wedding_friction', false);
    });
    if (groom) {
      L.usedTopicsYear.wedding = true; L.agendaLastYear.wedding = s.season;
      const oppName = s.world.clubs[tomorrowGame.home === c ? tomorrowGame.away : tomorrowGame.home].name;
      const isAway = tomorrowGame.away === c, x = pName(s, groom);
      return emitEvent(L, s, {
        day, kind: 'life', k: '婚礼', arc: 'wedding', title: '婚宴撞上比赛日',
        a: groom, b: staff.assistant, role: '请假', payload: { fixtureId: tomorrowGame.id, oppName, isAway },
        actors: [groom, staff.assistant, staff.coach],
        lines: [
          `明天${isAway ? '客场' : '主场'}对${oppName}（${tomorrowWeek.kind === 'league' ? '联赛' : '杯赛'}）。偏偏${x}的婚礼早就定在明天。`,
          `${x}：“酒席和亲戚都到了，实在挪不开。我知道明天比赛要紧，但一辈子就这一次，能批我一天假吗？”`,
          `助教${astName}翻了眼行程：“${isAway ? '客场大巴明早发车，留下来办婚礼肯定赶不上这场。' : '哪怕就在本市，踢完再赶去迎宾也悬。'}”`,
        ],
        choices: [
          { code: 'grant', text: '痛快准假：婚礼比一场球大，放心去办，球队替你顶着' },
          { code: 'push_back', text: '劝他先问问家里能不能改到赛后晚宴，尽量两头兼顾' },
          { code: 'refuse', text: '明确拒假：赛季期间比赛第一，球队明天需要你' },
        ],
      });
    }
  }

  // 2. SEASON-OPEN BONDED FAREWELL
  if (day >= 2 && day <= 16 && !L.usedTopicsYear.farewell && L.leftLastSeason?.length) {
    const departed = L.leftLastSeason.find(oldId => ids.some(id => rel5(s, id, oldId) >= 1));
    if (departed) {
      const grieving = ids.find(id => rel5(s, id, departed) >= 1);
      const mate = ids.find(id => id !== grieving && group(s.world.people[id]) === group(s.world.people[grieving])) || ids.find(id => id !== grieving);
      if (grieving && mate) {
        L.usedTopicsYear.farewell = true;
        const x = pName(s, grieving), y = pName(s, mate), oldName = pName(s, departed);
        const dest = s.world.clubs.find(t => t.shirts.includes(departed));
        return emitEvent(L, s, {
          day, kind: 'life', arc: 'farewell', title: '空出来的储物柜',
          a: grieving, b: mate, role: '更衣室', payload: { oldName },
          actors: [grieving, mate, staff.coach],
          lines: [
            `新赛季集训第一周，${oldName}旁边的柜子空了。${dest ? `他夏天去了${dest.name}。` : '他夏天离开了球队。'}`,
            `${x}：“我早上习惯性把水往右边递，差点摔地上。${dest ? `等联赛碰上${dest.name}，我都不知道该怎么防他。` : '这更衣室突然安静了不少。'}”`,
            `${y}走过来拍了拍柜门：“要不这季咱俩先试着搭档？”`,
          ],
          choices: [
            { code: 'pair_up', text: `安排${x}和${y}分组搭档，帮球队把新默契建起来` },
            { code: 'talk_role', text: `把${x}单独叫进办公室，聊聊他在新赛季承担的新角色` },
          ],
        });
      }
    }
  }

  // 3. LEDGER-AWARE CONTRACT SHOWDOWN
  if (day >= 60 && day <= 102 && !L.usedTopicsYear.contract) {
    const cand = ids.filter(id => s.world.contracts[id]?.until === s.season && !retiring({ season: s.season + 1 }, s.world.people[id]) && !s.world.contracts[id]?.leaveAtEnd && !s.world.contracts[id]?.wageUnhappy)
      .sort((u, v) => {
        const sc = id => (hasLedger(L, id, 'broken_promise') ? 25 : 0) + (hasLedger(L, id, 'wedding_friction') ? 18 : 0) + (hasLedger(L, id, 'wedding_granted') ? 14 : 0) + (L.stats[id]?.played || 0);
        return sc(v) - sc(u);
      })[0];
    if (cand && R() < 0.38) {
      L.usedTopicsYear.contract = true;
      const x = pName(s, cand), played = L.stats[cand]?.played || 0;
      const scar = findLedger(L, cand, 'broken_promise') || findLedger(L, cand, 'wedding_friction') || findLedger(L, cand, 'recruit_dismissed') || findLedger(L, cand, 'felt_replaceable');
      const warm = findLedger(L, cand, 'wedding_granted') || findLedger(L, cand, 'kept_promise') || findLedger(L, cand, 'drought_supported') || findLedger(L, cand, 'respected_standard');
      const recall = scar ? `旧账触发：${scar.detail}。` : warm ? `前情回响：${warm.detail}。` : '';
      const lines = scar
        ? [`${x}的合同将在本赛季到期（本季已出场 ${played} 次）。他带着经纪人拟好的意见走进办公室。`, `${x}：“咱们直说吧。${scar.detail}——这事我一直记着。现在合同快到期了，我不想稀里糊涂再签一年。”`, `董事长${boardName}在电话那头表态：“俱乐部可以给原薪续约，但前提是人得心甘情愿留。”`]
        : warm
          ? [`${x}的合同将在本赛季到期（本季已出场 ${played} 次）。没等经纪人开口，他自己先来了。`, `${x}：“${warm.detail}，这儿踢球心里踏实。只要下赛季您还用得上我，原薪续一年我没二话。”`, `董事长${boardName}：“教练点头，合同今天就能盖章。”`]
          : [`${x}的合同本季到期，目前出场 ${played} 次。`, `${x}：“经纪人催我回话，外面有两家队在打听。我想先听听您的真实打算——下季我还在您的计划里吗？”`, `董事长${boardName}：“预算有限，您得决定值不值得优先留他。”`];
      const choices = scar
        ? [{ code: 'repair_renew', text: '把旧账摊开道歉并明确下季定位，请他再给彼此一年机会' }, { code: 'board_decide', text: '不迁就情绪：按原薪报价放桌上，愿留就签、不愿留季末放行' }, { code: 'let_go', text: '好聚好散：感谢这几年付出，同意赛季末自由离队' }]
        : warm
          ? [{ code: 'sign_now', text: '当场拍板：向董事会力荐原薪续约一年' }, { code: 'wait_end', text: '感谢他的诚意，但说明要等赛季末看全队预算和选秀后再定' }]
          : [{ code: 'sign_now', text: '向董事会举荐原薪续约，明确下赛季留用' }, { code: 'compete_renew', text: '实话实说：留下来还得竞争位置，能接受再谈原薪续约' }, { code: 'let_go', text: '不予举荐，提前告知他另寻下家' }];
      return emitEvent(L, s, {
        day, kind: 'agenda', k: '续约', arc: scar ? 'contract:grudge' : warm ? 'contract:loyal' : 'contract:standard',
        title: scar ? '合同年的旧账' : warm ? '一份省心的续约' : '到期前的谈话',
        recall, a: cand, b: staff.board, role: '合同谈判', reviewContract: true,
        payload: { scarTag: scar?.tag }, actors: [cand, staff.board, staff.coach], lines, choices,
      });
    }
  }

  // 4. 12 ROTATING MULTI-STEP FOOTBALL AGENDAS (strict multi-season freshness -> NO every-season checklist!)
  const seasonAgendaCount = Object.keys(L.usedTopicsYear).filter(k => k.startsWith('ag:')).length;
  if (activeCount < 2 && seasonAgendaCount < 4 && day >= 20 && day <= 92) {
    // Hard anti-checklist rule: agendas used last season get heavily penalized (-10) unless urgent scar exists
    const freshness = (type) => {
      const gap = s.season - (L.agendaLastYear[type] ?? -5);
      return (gap <= 1 ? -8 : Math.min(gap, 5) * 4) + R() * 3;
    };
    const candidates = [];

    // 1) seat_fight
    if (!L.usedTopicsYear['ag:seat_fight'] && day >= 26 && day <= 86) {
      const pairs = [];
      for (const a of ids) {
        const stA = L.stats[a];
        if (!stA || activeLeads.has(a) || stA.last5.length < 5) continue;
        const pa = stA.last5.filter(m => m.played).length;
        if (pa > 1) continue;
        const b = ids.find(id => id !== a && group(s.world.people[id]) === group(s.world.people[a]) && L.stats[id]?.last5.length === 5 && L.stats[id].last5.filter(m => m.played).length >= 4);
        if (b) pairs.push({ a, b, pa, pb: L.stats[b].last5.filter(m => m.played).length, outfield: group(s.world.people[a]) !== 0 });
      }
      pairs.sort((u, v) => Number(v.outfield) - Number(u.outfield) || Number(hasLedger(L, v.a, 'broken_promise')) - Number(hasLedger(L, u.a, 'broken_promise')));
      if (pairs.length) candidates.push({ type: 'seat_fight', score: freshness('seat_fight') + (hasLedger(L, pairs[0].a, 'broken_promise') ? 10 : 1), data: pairs[0] });
    }
    // 2) recruit_push
    if (!L.usedTopicsYear['ag:recruit_push'] && day >= 28 && day <= 84 && (day <= 52 || day >= 58) && L.recentMatches.length >= 4) {
      const lossesOrDraws = L.recentMatches.slice(-4).filter(m => !m.won).length;
      if (lossesOrDraws >= 2) {
        const weak = weakestPositionGroup(s, c);
        const vocal = ids.find(id => !activeLeads.has(id) && id !== weak.worstStarter?.id && group(s.world.people[id]) !== weak.grp && (L.stats[id]?.played || 0) >= 3);
        if (vocal && weak.worstStarter) candidates.push({ type: 'recruit_push', score: freshness('recruit_push'), data: { a: vocal, b: weak.worstStarter.id, weak, lossesOrDraws } });
      }
    }
    // 3) staff_clash
    if (!L.usedTopicsYear['ag:staff_clash'] && day >= 24 && day <= 88) {
      const ironman = ids.find(id => !activeLeads.has(id) && group(s.world.people[id]) !== 0 && (L.stats[id]?.streak || 0) >= 6);
      const lastLoss = L.recentMatches.at(-1)?.lost;
      const rebel = lastLoss && ids.find(id => !activeLeads.has(id) && (L.stats[id]?.played || 0) >= 3 && playerTraits(s, id).obey <= 0);
      const target = s.season % 2 === 1 ? (ironman ? { id: ironman, sub: 'doctor' } : rebel ? { id: rebel, sub: 'assistant' } : null) : (rebel ? { id: rebel, sub: 'assistant' } : ironman ? { id: ironman, sub: 'doctor' } : null);
      if (target) candidates.push({ type: 'staff_clash', score: freshness('staff_clash'), data: target });
    }
    // 4) drought_pact
    if (!L.usedTopicsYear['ag:drought_pact'] && day >= 32 && day <= 90) {
      const dryStriker = ids.find(id => !activeLeads.has(id) && group(s.world.people[id]) === 3 && (L.stats[id]?.dry || 0) >= 5);
      if (dryStriker) candidates.push({ type: 'drought_pact', score: freshness('drought_pact'), data: { a: dryStriker } });
    }
    // 5) veteran_crossroad
    if (!L.usedTopicsYear['ag:veteran_crossroad'] && day >= 24 && day <= 86) {
      const vet = ids.find(id => !activeLeads.has(id) && years(s, s.world.people[id]) >= 30);
      const kid = vet && ids.find(id => id !== vet && !activeLeads.has(id) && years(s, s.world.people[id]) <= 24 && group(s.world.people[id]) === group(s.world.people[vet]));
      if (vet && kid) candidates.push({ type: 'veteran_crossroad', score: freshness('veteran_crossroad') + 1.2, data: { a: vet, b: kid } });
    }
    // 6) selfish_clash
    if (!L.usedTopicsYear['ag:selfish_clash'] && day >= 28 && day <= 86 && L.recentMatches.length >= 3) {
      const hog = ids.find(id => !activeLeads.has(id) && group(s.world.people[id]) >= 2 && (L.stats[id]?.played || 0) >= 3 && (L.stats[id]?.assists || 0) === 0);
      const mate = hog && ids.find(id => id !== hog && group(s.world.people[id]) >= 2 && (L.stats[id]?.played || 0) >= 3);
      if (hog && mate) candidates.push({ type: 'selfish_clash', score: freshness('selfish_clash'), data: { a: hog, b: mate } });
    }
    // 7) captain_split (after 2+ non-wins)
    if (!L.usedTopicsYear['ag:captain_split'] && day >= 26 && day <= 88 && L.recentMatches.slice(-3).filter(m => !m.won).length >= 2) {
      const tough = ids.find(id => !activeLeads.has(id) && (L.stats[id]?.played || 0) >= 3 && playerTraits(s, id).tough >= 0);
      const chill = tough && ids.find(id => id !== tough && !activeLeads.has(id) && (L.stats[id]?.played || 0) >= 3);
      if (tough && chill) candidates.push({ type: 'captain_split', score: freshness('captain_split'), data: { a: tough, b: chill } });
    }
    // 8) pos_switch (adventurous player asks to try a bolder role)
    if (!L.usedTopicsYear['ag:pos_switch'] && day >= 22 && day <= 84) {
      const daring = ids.find(id => !activeLeads.has(id) && group(s.world.people[id]) > 0 && group(s.world.people[id]) < 3 && (playerTraits(s, id).risk >= 1 || playerTraits(s, id).obey <= -1));
      if (daring) candidates.push({ type: 'pos_switch', score: freshness('pos_switch'), data: { a: daring, b: staff.assistant } });
    }
    // 9) press_leak (rumor leaked to local press)
    if (!L.usedTopicsYear['ag:press_leak'] && day >= 25 && day <= 86 && L.recentMatches.length >= 3) {
      const a = ids.find(id => !activeLeads.has(id) && (L.stats[id]?.played || 0) >= 2);
      const b = a && ids.find(id => id !== a && !activeLeads.has(id));
      if (a && b) candidates.push({ type: 'press_leak', score: freshness('press_leak'), data: { a, b } });
    }
    // 10) cup_priority (before an upcoming cup round)
    const nextCup = s.weeks.find(w => w.kind === 'cup' && matchDay(w) > day && matchDay(w) - day <= 14 && w.games.some(g => g.away !== null && !g.result && [g.home, g.away].includes(c)));
    const nextCupGame = nextCup?.games.find(g => g.away !== null && !g.result && [g.home, g.away].includes(c));
    if (nextCup && nextCupGame && !L.usedTopicsYear['ag:cup_priority']) {
      const star = ids.find(id => !activeLeads.has(id) && (L.stats[id]?.played || 0) >= 2);
      if (star) candidates.push({ type: 'cup_priority', score: freshness('cup_priority') + 2, data: { a: star, b: staff.board, cupFixtureId: nextCupGame.id } });
    }
    // 11) youth_challenge (real player from our 5-man club youth squad!)
    const clubYouth = s.world.clubs[c].youth || [];
    if (!L.usedTopicsYear['ag:youth_challenge'] && clubYouth.length && day >= 26 && day <= 84) {
      const yId = clubYouth.find(id => group(s.world.people[id]) !== 0) || clubYouth[0];
      const vet = ids.find(id => !activeLeads.has(id) && group(s.world.people[id]) === group(s.world.people[yId])) || ids.find(id => !activeLeads.has(id));
      if (yId && vet) candidates.push({ type: 'youth_challenge', score: freshness('youth_challenge'), data: { a: vet, b: staff.assistant, yId } });
    }
    // 12) bonus_dispute (defenders want credit after clean sheet / win)
    if (!L.usedTopicsYear['ag:bonus_dispute'] && day >= 24 && day <= 88 && L.recentMatches.some(m => m.won || m.ga === 0)) {
      const def = ids.find(id => !activeLeads.has(id) && group(s.world.people[id]) === 1 && (L.stats[id]?.played || 0) >= 2);
      const fwd = ids.find(id => id !== def && group(s.world.people[id]) === 3);
      if (def && fwd) candidates.push({ type: 'bonus_dispute', score: freshness('bonus_dispute'), data: { a: def, b: fwd } });
    }

    candidates.sort((u, v) => v.score - u.score);
    const chosen = candidates[0];
    if (chosen && (seasonAgendaCount < 2 || chosen.score > 2)) {
      L.usedTopicsYear['ag:' + chosen.type] = true;
      L.agendaLastYear[chosen.type] = s.season;
      const d = chosen.data;

      if (chosen.type === 'seat_fight') {
        const { a, b, pa, pb } = d, x = pName(s, a), y = pName(s, b);
        const oldBroken = findLedger(L, a, 'broken_promise'), oldRespected = findLedger(L, a, 'respected_standard');
        return emitEvent(L, s, {
          day, kind: 'agenda', k: '机会', arc: oldBroken ? 'seat_fight:s1_scarred' : 'seat_fight:s1',
          title: oldBroken ? '旧账未消的板凳席' : '这个位置轮到谁',
          recall: oldBroken ? `旧账在身：${oldBroken.detail}。` : oldRespected ? `前情：${oldRespected.detail}。` : '',
          a, b, role: '出场沟通', actors: [a, b, staff.coach],
          lines: oldBroken
            ? [`同踢${POS_NAME[group(s.world.people[a])]}，最近 5 场有资格上的比赛，${x}只上了 ${pa} 场，${y}上了 ${pb} 场。`, `${x}：“我不是来要您画大饼的——上次您承诺了也没兑现。我现在就问一句，我在队里还有位置吗？”`]
            : [`同踢${POS_NAME[group(s.world.people[a])]}，最近 5 场有资格上的比赛，${x}只上了 ${pa} 场，${y}上了 ${pb} 场。`, `${x}：“停赛的不算，该算的我都数了。我想知道，下一次机会还得等多久？”`, `${y}在门外听见动静，探进头说：“教练，您要是答应轮换，也提前透个底，我好调整节奏。”`],
          choices: oldBroken
            ? [{ code: 'confront_apology', text: '先为上次失约认错，但不画新饼，按接下来两场训练状态重新评' }, { code: 'hard_dismiss', text: '明确回绝：阵容只看当下谁更配赢球，翻旧账没用' }, { code: 'let_exit', text: '如果实在信不过，同意赛季末向董事会申请放行' }]
            : [{ code: 'promise', text: `承诺${x}接下来 2 场有效比赛至少出场 1 次（替补也算，停赛顺延）` }, { code: 'honest_no', text: '坦白不保证出场，当面讲清轮换标准与两人的定位' }, { code: 'film_race', text: `让${x}和${y}一起复盘近两场位置录像，按训练表现公平竞争` }],
        });
      }
      if (chosen.type === 'recruit_push') {
        const { a, b, weak, lossesOrDraws } = d, x = pName(s, a), y = pName(s, b), posLabel = POS_NAME[weak.grp];
        const reasonLine = weak.grp === 1 ? '后防线这几场转身太慢，门前次次风声鹤唳' : weak.grp === 2 ? '中场拿不住球，前锋后卫全靠长传碰运气' : '前场机会磨出来半天，临门一脚总差一口气';
        return emitEvent(L, s, {
          day, kind: 'agenda', arc: 'recruit_push:s1', title: `核心点名要补${posLabel}`,
          a, b, role: '引援建言', payload: { weakGroup: weak.grp }, actors: [a, b, staff.board, staff.coach],
          lines: [
            `近 4 场球队只赢了 ${4 - lossesOrDraws} 场。主力${x}关上办公室门，直奔主题。`,
            `${x}：“教练，${reasonLine}。夏天转会窗能不能让董事长${boardName}真金白银补个能打主力的${posLabel}？”`,
            `助教提醒你：这话要是传出去，现在顶在${posLabel}位置上的${y}肯定坐不住。`,
          ],
          choices: [
            { code: 'back_recruit', text: `认可${x}的判断，把补强${posLabel}登记进球队引援意向` },
            { code: 'protect_mate', text: `当面护住${y}：“别把锅甩给队友，先把现有阵容踢顺”` },
            { code: 'tactical_fix', text: `拉上${x}和${y}一起看近 4 场失误录像，先从打法找解药` },
          ],
        });
      }
      if (chosen.type === 'staff_clash') {
        const { id: a, sub } = d, isDoc = sub === 'doctor', staffId = isDoc ? staff.doctor : staff.assistant;
        const x = pName(s, a), sName = pName(s, staffId);
        return emitEvent(L, s, {
          day, kind: 'agenda', arc: 'staff_clash:s1', title: isDoc ? '拒绝队医的轮休令' : '录像室顶撞助教',
          a, b: staffId, role: isDoc ? '队医冲突' : '助教冲突', payload: { sub }, actors: [a, staffId, staff.coach],
          lines: isDoc
            ? [`${x}已经连踢 ${L.stats[a].streak} 场。队医${sName}拿着体能监测单要求他本周减量、下场最好轮休。`, `${x}直接把监测单推了回去：“队医动不动就亮黄灯！我现在脚感正热，下场歇了把主力位歇没了，他负责吗？”`, `队医${sName}寸步不让：“硬撑拉伤歇更久。教练，这回听他的还是听我的？”`]
            : [`上轮输给${L.recentMatches.at(-1).oppName}后，助教${sName}在录像课上点名批评了${x}两次没按战术回防。`, `${x}当场顶了回去：“助教只盯着暂停画面画箭头，根本不管我当时身前站着俩人！以后这套复盘我听不进去。”`, `助教${sName}合上电脑看向你：“教练，规矩立不立得住，全队都在看。”`],
          choices: [
            { code: 'back_staff', text: isDoc ? `力挺队医${sName}：强制减量恢复，专业红线不能破` : `力挺助教${sName}：纪律问题当场认账，训练照常加练回防` },
            { code: 'back_player', text: isDoc ? `相信${x}的身体感觉，批准正常合练备战下轮` : `替${x}解围，让助教私下沟通，别在全队面前点名` },
            { code: 'conditional', text: '折中立军令状：下场按他的方式踢，但踢不好必须彻底服从职员安排' },
          ],
        });
      }
      if (chosen.type === 'drought_pact') {
        const { a } = d, b = ids.find(id => id !== a && group(s.world.people[id]) >= 2) || ids.find(id => id !== a);
        const x = pName(s, a), y = pName(s, b);
        return emitEvent(L, s, {
          day, kind: 'agenda', arc: 'drought_pact:s1', title: '射门靴找不着了',
          a, b, role: '心理辅导', actors: [a, b, staff.coach],
          lines: [
            `算上对${L.stats[a].lastOpp}那场，${x}已经连续 ${L.stats[a].dry} 次出场没进球。`,
            `${x}：“球迷在我去年进球的视频底下问‘这图是哪朝拍的’。教练，我现在拿球脑子发木，接下来两场您打算怎么看我？”`,
            `${y}：“其实他拉边扯开空当挺管用的，就差最后一脚没进。”`,
          ],
          choices: [
            { code: 'assist_metric', text: '改口径减压：接下来两场不死盯进球，送出助攻或做球到位就过关' },
            { code: 'goal_metric', text: '不降标准：前锋就得靠进球说话，这两场照旧看破门' },
            { code: 'mate_help', text: `让${y}陪他专门练两天二过一配合，先不设考核指标` },
          ],
        });
      }
      if (chosen.type === 'veteran_crossroad') {
        const { a, b } = d, x = pName(s, a), y = pName(s, b), proudVet = playerTraits(s, a).proud;
        return emitEvent(L, s, {
          day, kind: 'agenda', arc: 'veteran_crossroad:s1', title: proudVet ? '老将不肯让位' : '两代人的交接班',
          a, b, role: '新老交替', payload: { proudVet }, actors: [a, b, staff.coach],
          lines: proudVet
            ? [`${years(s, s.world.people[a])}岁的老将${x}最近发现，助教总在分组时把${years(s, s.world.people[b])}岁的${y}摆进主力一边。`, `${x}：“我腿脚一点没慢，体测也没垫底。您要是想练新人直说，但别指望我主动把首发让出来！”`, `${y}站在门口挺尴尬：“哥，我没想抢谁的位置，就想多踢几分钟。”`]
            : [`${years(s, s.world.people[a])}岁的${x}主动找上你：“我心里有数，这个位置迟早得交给${years(s, s.world.people[b])}岁的${y}。”`, `${x}：“趁我还在队里，要不这段时间由我带他一起看赛前录像？不过真上了场，我俩照样凭状态争首发。”`],
          choices: [
            { code: 'back_vet', text: `稳住老将：明确告诉两人，只要${x}状态在线，主力框架不动` },
            { code: 'pair_handover', text: '安排两人结对复盘、轮换出场，让老将帮新人把关键仗顶过来' },
            { code: 'push_youth', text: '直言球队要往前看，接下来会给年轻人更多实战检验机会' },
          ],
        });
      }
      if (chosen.type === 'selfish_clash') {
        const { a, b } = d, x = pName(s, a), y = pName(s, b);
        return emitEvent(L, s, {
          day, kind: 'agenda', arc: 'selfish_clash:s1', title: '他眼里只有球门',
          a, b, role: '战术摩擦', actors: [a, b, staff.coach],
          lines: [
            `本赛季${x}踢了 ${L.stats[a].played} 场，助攻数还是 0。训练刚结束，${y}终于憋不住了。`,
            `${y}：“我拉空当跑了三十米，他头都不抬直接闷一脚远射！教练，这球还怎么配合？”`,
            `${x}擦着汗毫不退让：“我脚下有角度当然自己打！传过去万一停大了算谁的？”`,
          ],
          choices: [
            { code: 'force_pass', text: `当场敲打${x}：“下场眼里必须有队友，只顾自己刷射门就去坐板凳”` },
            { code: 'back_instinct', text: `替${x}说话：“前场需要敢担责起脚的人，${y}继续跑空当机会自然来”` },
            { code: 'drill_combo', text: '不判谁对谁错：明天训练把两人绑在一组练二过一，练顺为止' },
          ],
        });
      }
      if (chosen.type === 'captain_split') {
        const { a, b } = d, x = pName(s, a), y = pName(s, b);
        return emitEvent(L, s, {
          day, kind: 'agenda', arc: 'captain_split:s1', title: '更衣室分成两派',
          a, b, role: '更衣室定调', actors: [a, b, staff.coach],
          lines: [
            `球队近几轮战绩吃紧，更衣室明显起了分歧。`,
            `${x}带头主张加练逼抢：“踢成这样还准点下班，下场怎么见球迷？”`,
            `${y}立刻反驳：“大伙儿腿都灌铅了，再硬练只会越踢越僵，不如放半天假松松弦！”`,
          ],
          choices: [
            { code: 'hard_camp', text: `支持${x}：立刻加练一组高强度逼抢，把精气神拉起来` },
            { code: 'relax_reset', text: `支持${y}：下午改放半天假，全队清空脑子轻装上阵` },
            { code: 'players_meeting', text: `让${x}和${y}牵头开二十分钟球员闭门会，自己把队内声音统一` },
          ],
        });
      }
      if (chosen.type === 'pos_switch') {
        const { a, b } = d, x = pName(s, a);
        const curPos = s.world.people[a]?.primaryPos || POS_NAME[group(s.world.people[a])];
        return emitEvent(L, s, {
          day, kind: 'agenda', arc: 'pos_switch:s1', title: '我想换个位置踢',
          a, b, role: '位置试验', actors: [a, b, staff.coach],
          lines: [
            `打${curPos}的${x}训练完鬼鬼祟祟留了下来：“教练，我憋了好几场，其实我觉得自己前插和视野比纯守位置强多了。”`,
            `${x}：“下场能不能放我多往前提一格试试？实在不行我再乖乖回来。”`,
          ],
          choices: [
            { code: 'try_it', text: '准了！训练先演练他前插套路，下场临场看局势给他自由度' },
            { code: 'stay_put', text: '按住他的脑洞：“球队现在最需要你把本职钉死，别乱跑位”' },
          ],
        });
      }
      if (chosen.type === 'press_leak') {
        const { a, b } = d, x = pName(s, a), y = pName(s, b);
        return emitEvent(L, s, {
          day, kind: 'agenda', arc: 'press_leak:s1', title: '首发名单怎么上了报纸',
          a, b, role: '媒体风波', actors: [a, b, staff.assistant, staff.coach],
          lines: [
            `赛前两天，本地体育小报居然精准登出了咱们昨天闭门合练的定位球套路。`,
            `${x}皱眉：“训练场就咱们自己人，谁嘴这么松？”　${y}耸耸肩：“别看我，我连我妈都没告诉。”`,
            `助教${astName}问你要不要立刻追查到底。`,
          ],
          choices: [
            { code: 'lock_down', text: '立刻严查：赛前两天训练场收手机、加强闭门管理' },
            { code: 'smoke_screen', text: '将计就计：明天故意练一套假阵型放出去晃点对手' },
            { code: 'cool_down', text: '按下不表：别在队里搞互相猜疑，专注把球踢赢' },
          ],
        });
      }
      if (chosen.type === 'cup_priority') {
        const { a, b, cupFixtureId } = d, x = pName(s, a);
        return emitEvent(L, s, {
          day, kind: 'agenda', arc: 'cup_priority:s1', title: '杯赛拼不拼主力',
          a, b, role: '双线抉择', payload: { cupFixtureId }, actors: [a, b, staff.coach],
          lines: [
            `杯赛淘汰赛就在眼前。${x}代表几个主力来找你：“教练，联赛漫长，杯赛一共就几场就能摸到冠军奖杯，咱们别轮换了，全主力干吧！”`,
            `董事长${boardName}却发来备忘：“别忘了董事会考核的是联赛前 ${s.world.clubs[c].target} 名，杯赛拼伤了主力联赛怎么办？”`,
          ],
          choices: [
            { code: 'go_cup', text: `站在球员这边：杯赛上 ≥8 名常用主力冲到底` },
            { code: 'keep_league', text: `稳住大盘：杯赛至少轮换 3 名主力保联赛体能` },
          ],
        });
      }
      if (chosen.type === 'youth_challenge') {
        const { a, b, yId } = d, x = pName(s, a), yName = pName(s, yId);
        return emitEvent(L, s, {
          day, kind: 'agenda', arc: 'youth_challenge:s1', title: '被青年队小孩过麻了',
          a, b, role: '青训对抗', payload: { youthName: yName, yId }, actors: [a, b, staff.coach],
          lines: [
            `今天拉本队青年队的 5 名小将凑分组对抗，18 岁的${yName}居然连着两次穿裆过掉一线队主力${x}，还兜进一脚世界波！`,
            `场边一片起哄声，${x}脸上挂不住，下场时冷着脸直奔更衣室。助教${astName}问你怎么拿捏这气氛。`,
          ],
          choices: [
            { code: 'praise_kid', text: `当众夸奖青年队${yName}（自动加入★选秀关注），敲打一线队` },
            { code: 'protect_vet', text: `笑着打圆场给${x}留面子：“队内热身不计分，真本事留到周末正式联赛看”` },
          ],
        });
      }
      if (chosen.type === 'bonus_dispute') {
        const { a, b } = d, x = pName(s, a), y = pName(s, b);
        return emitEvent(L, s, {
          day, kind: 'agenda', arc: 'bonus_dispute:s1', title: '零封的功劳归谁',
          a, b, role: '更衣室公平', actors: [a, b, staff.coach],
          lines: [
            `最近赢球海报和赛后集锦里，十张有九张都是前锋${y}庆祝的镜头。后卫${x}憋着嘴找上门。`,
            `${x}：“我们在后面堵抢眼拼到抽筋，结果每次复盘和队报都只吹进球的。下回是不是非得我们后卫倒钩破门才能上镜？”`,
          ],
          choices: [
            { code: 'feature_def', text: '拍板设立下场零封小奖（10 万），复盘头版先放防守集锦' },
            { code: 'mutual_pick', text: `让前锋${y}和后卫${x}以后赛后互相给对方选“全场最硬一球”` },
          ],
        });
      }
    }
  }

  // 4.5. CROSS-CLUB JIANGHU EVENTS (uses independent RNG RJ, capped at 3/season)
  const jh = tryOpenJianghuEvent(L, s, day, staff);
  if (jh) return jh;

  // 4.8. INDIVIDUAL LIFECYCLE TURNING POINTS (independent RNG RL, capped at 2/season)
  const lcEv = tryOpenLifecycleEvent(L, s, day, staff);
  if (lcEv) return lcEv;

  // 5. 16 UNIQUE ABSURD / WARM LIFE EVENTS
  const special = trySpecialLifeEvent(L, s, day, staff, R, {
    ids, pName, playerTraits, rel5, shiftRel, addLedger,
    recordEvent: (life, state, spec) => emitEvent(life, state, { ...spec, role: '场外趣闻' }),
    chooseFn: null,
  });
  if (special) return special;

  return null;
}

export function tryOpenLifecycleEvent(L, s, day, staff, force = false) {
  const RL = rng(s.world.seed, 'lifecycle', s.season, day);
  if (!force) {
    if ((L.lifecycleCountYear || 0) >= 2 || day < 18 || day > 104 || day - (L.lastLifecycleDay ?? -30) < 16 || RL() > 0.42) {
      return null;
    }
  }
  const c = s.club;
  const ids = (s.world.clubs[c]?.shirts || []).filter(id => s.world.people[id]?.job === 'player');
  const docName = pName(s, staff.doctor);
  const nextWeek = s.weeks.find(w => matchDay(w) >= day && matchDay(w) <= day + 4 && w.games.some(g => g.away !== null && !g.result && [g.home, g.away].includes(c)));
  const nextGame = nextWeek?.games.find(g => g.away !== null && !g.result && [g.home, g.away].includes(c));

  // Prefer decline/aged check when eligible and not yet triggered this season
  if (!L.usedTopicsYear['lc:decline']) {
    const agedCands = ids.filter(id => {
      const p = s.world.people[id];
      const lc = computeLifecycle(p);
      return !p.lc?.aEv && !retiring(s, p) && years(s, p) >= lc.declineStart + 2;
    }).sort((u, v) => years(s, s.world.people[v]) - years(s, s.world.people[u]));
    const earlyCands = ids.filter(id => {
      const p = s.world.people[id];
      const lc = computeLifecycle(p);
      const age = years(s, p);
      return !p.lc?.dEv && !retiring(s, p) && age >= lc.declineStart && age <= lc.declineStart + 1;
    }).sort((u, v) => rating(s.world.people[v]) - rating(s.world.people[u]));

    const pickAged = agedCands.length && (!earlyCands.length || RL() < 0.52);
    if (pickAged) {
      const a = agedCands[0], p = s.world.people[a], x = pName(s, a);
      const lc = computeLifecycle(p);
      const docLvl = s.world.clubs[c].staff?.[3]?.level || 3;
      const odds = Math.round(agedResistChance(years(s, p), lc.declineStart, docLvl) * 100);
      const kidId = ids.filter(id => id !== a).sort((u, v) => years(s, s.world.people[u]) - years(s, s.world.people[v]))[0] || '';
      const kidName = kidId ? pName(s, kidId) : '队里新秀';
      L.usedTopicsYear['lc:decline'] = true;
      L.lifecycleCountYear = (L.lifecycleCountYear || 0) + 1;
      L.lastLifecycleDay = day;
      return emitEvent(L, s, {
        day, kind: 'lifecycle', k: '生涯', arc: 'lifecycle:aged_twilight',
        title: `${x}的暮年抉择`, a, b: staff.doctor, role: '生涯转折',
        payload: { kidId, fixtureId: nextGame?.id || null },
        actors: [a, staff.doctor, ...(kidId ? [kidId] : [])],
        lines: [
          `队医${docName}关上门递来一份体测简报：老将${x}最近的恢复曲线明显拉长，拼满高强度赛程越来越吃力。`,
          `${x}：“教练，我自己身体有数。您说，接下来这段路我该怎么踢？”`,
        ],
        choices: [
          { code: 'fight_time', text: `支持他咬牙再拼一季峰值（约 ${odds}% 奏效，失手则下季负担加重）` },
          { code: 'mentor_youth', text: `请他转型传帮带提携${kidName}（${kidName} 成长 +35%，口碑·宽厚 +1）` },
          { code: 'gentle_twilight', text: '安排从容轮换节奏（精神 +1，续航增强）' },
        ],
      });
    }
    if (earlyCands.length) {
      const a = earlyCands[0], x = pName(s, a);
      L.usedTopicsYear['lc:decline'] = true;
      L.lifecycleCountYear = (L.lifecycleCountYear || 0) + 1;
      L.lastLifecycleDay = day;
      return emitEvent(L, s, {
        day, kind: 'lifecycle', k: '生涯', arc: 'lifecycle:early_decline',
        title: `${x}的体能拐点预警`, a, b: staff.doctor, role: '生涯转折',
        payload: { fixtureId: nextGame?.id || null },
        actors: [a, staff.doctor],
        lines: [
          `连续几轮下来，队医${docName}发现${x}的冲刺与赛后恢复指标开始轻微回落——这往往是老将迈向新阶段的信号。`,
          `${x}：“教练，我感觉最后二十分钟腿比前年沉一点，但经验还在。您打算怎么调整我？”`,
        ],
        choices: [
          { code: 'medical_shield', text: `采纳${docName}建议科学轮休减负（本场轮休，下季下滑受保护）` },
          { code: 'retool_brain', text: '趁早转型靠脑子踢球（跑动 −1，技术/精神 +1，延缓下坡）' },
          { code: 'push_full', text: '顶着硬上保主力位置（全队斗志 +3%，下季下滑风险上升）' },
        ],
      });
    }
  }

  // Growth turning point (once per player, max 1/season)
  if (!L.usedTopicsYear['lc:growth'] && (force || day >= 24 || ids.some(id => (L.stats?.[id]?.played || 0) >= 1))) {
    const gCands = ids.filter(id => {
      const p = s.world.people[id];
      return !p.lc?.gEv && !retiring(s, p) && years(s, p) <= computeLifecycle(p).growthEnd;
    }).sort((u, v) => {
      const fu = s.focusTraining?.[u] ? 1 : 0, fv = s.focusTraining?.[v] ? 1 : 0;
      if (fu !== fv) return fv - fu;
      return playerXp(s.world.people[v]) - playerXp(s.world.people[u]) || years(s, s.world.people[u]) - years(s, s.world.people[v]);
    });
    if (gCands.length) {
      const a = gCands[0], x = pName(s, a);
      L.usedTopicsYear['lc:growth'] = true;
      L.lifecycleCountYear = (L.lifecycleCountYear || 0) + 1;
      L.lastLifecycleDay = day;
      return emitEvent(L, s, {
        day, kind: 'lifecycle', k: '生涯', arc: 'lifecycle:growth',
        title: `${x}迎来成长冲刺窗`, a, b: staff.doctor, role: '生涯转折',
        payload: {},
        actors: [a, staff.doctor],
        lines: [
          `最近几堂对抗课下来，${x}的跑动节奏和脚下自信肉眼可见地蹿了一截——教练组觉得他正处在难得的成长窗口期。`,
          `${x}：“教练，最近踢着特别通透，感觉浑身使不完的劲。您看我是趁热加练冲一把，还是稳扎稳打？”`,
        ],
        choices: [
          { code: 'push_growth', text: '趁势加练冲刺（成长 +35%，体能 −6%，有机会延长上升期）' },
          { code: 'steady_base', text: '稳打基础别催熟（成长 +18%，关系 +1）' },
          { code: 'polish_iq', text: '侧重球商与战术理解（技术/精神提升，口碑·守信 +1）' },
        ],
      });
    }
  }
  return null;
}

// ---------- CRISP LOCKER-ROOM SHORTS (64 BANK, SLIDING ANTI-REPEAT 50) ----------
function tryShortMoment(L, s, day, staff) {
  if (L.seasonShorts >= 10 || day - L.lastShortDay < 8 || day < 4 || day > 114) return null;
  const c = s.club, ids = s.world.clubs[c].shirts;
  const R = rng(s.world.seed, 'short', s.season, day);
  if (R() > 0.48) return null;

  const lastM = L.recentMatches.at(-1) || { oppName: '对手', gf: 1, ga: 1, lost: false, lineup: [] };
  let candidates = SHORT_BANK.filter(item => item.cond(L) && !L.usedJokes.slice(-50).includes(item.id));
  if (!candidates.length) candidates = SHORT_BANK.filter(item => item.cond(L) && !L.usedJokes.slice(-16).includes(item.id));
  if (!candidates.length) candidates = SHORT_BANK.filter(item => item.cond(L));
  if (!candidates.length) return null;

  const chosen = pick(candidates, R);
  L.usedJokes.push(chosen.id);
  if (L.usedJokes.length > 64) L.usedJokes.shift();

  const gks = ids.filter(id => group(s.world.people[id]) === 0);
  const outfield = ids.filter(id => group(s.world.people[id]) !== 0);
  let a, b;
  if (chosen.needGkA && gks.length) { a = gks[0]; b = pick(outfield, R) || ids.find(id => id !== a); }
  else if (chosen.needGkB && gks.length) { b = gks[0]; a = pick(outfield, R) || ids.find(id => id !== b); }
  else { a = pick(outfield.length ? outfield : ids, R); b = pick(ids.filter(id => id !== a), R); }

  const built = chosen.build(pName(s, a), pName(s, b), lastM, s, staff, pName);
  return emitEvent(L, s, {
    day, kind: 'short', arc: 'short:' + chosen.id, title: built.title,
    a, b, role: '更衣室日常', actors: [a, b], lines: built.lines, choices: [],
  });
}

// ---------- SINGLE DAILY ENTRY POINT ----------
export function stepAgendaDay(L, s, day) {
  const staff = ensureStaffEntities(s, L);
  if (L.pendingFocus?.length && day >= L.pendingFocus[0].fireDay) {
    const item = L.pendingFocus.shift();
    if (item && s.world.clubs[s.club]?.shirts.includes(item.uid) && s.focusTraining?.[item.uid]) {
      const ev = emitFocusEvent(L, s, day, item.uid, item.kind, item.ctx, staff);
      if (ev) return ev;
    }
  }
  const follow = tryAgendaFollowUp(L, s, day, staff);
  if (follow) return follow;
  if (day - L.lastEventDay >= 4) {
    const dec = tryOpenDecisionEvent(L, s, day, staff);
    if (dec) return dec;
    const sh = tryShortMoment(L, s, day, staff);
    if (sh) return sh;
  }
  return null;
}

export function answerAgendaEvent(L, s, id, j) {
  if (!L || L.note || L.queue[0]?.id !== id || !Number.isInteger(j) || j < 0 || j >= L.queue[0].choices.length) {
    throw Error('该决定已更新');
  }
  const e = L.queue.shift();
  e.answerIndex = j;
  e.answer = e.choices[j];
  e.result = applyChoice(L, s, e, j);
  delete e.payload;
  L.serial++;
  L.history.push(e);
  L.note = e.id;
  return e;
}

export function dismissAgendaStage(L, s, id) {
  const e = L?.stage;
  if (!e || e.id !== id) throw Error('故事进度已更新');
  e.answer = '知道了';
  e.result = applyChoice(L, s, e, 0);
  delete e.payload;
  L.serial++;
  L.history.push(e);
  L.stage = null;
  return e;
}
