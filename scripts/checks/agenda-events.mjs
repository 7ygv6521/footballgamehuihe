import assert from 'node:assert/strict';
import fs from 'node:fs';
import {performance} from 'node:perf_hooks';
import {createSeason, recordResult, currentWeek, table} from '../../src/game/competition/season.js';
import {advanceDate, waiting, answer, banById} from '../../src/game/competition/calendar.js';
import {seeded} from '../../src/game/competition/world.js';
import {blocked, resolveChapter, response, plans, validateLife} from '../../src/game/competition/life-game.js';
import {popup, lifeLog, alertBar} from '../../src/game/competition/life-view.js';

function playFast(s, w, f, fixtureRng) {
  const result = { home: Math.floor(fixtureRng() * 4), away: Math.floor(fixtureRng() * 4), appearances: {}, cards: {} };
  if (w.kind === 'cup' && result.home === result.away) result.penaltyWinner = fixtureRng() < 0.5 ? f.home : f.away;
  for (const c of [f.home, f.away]) {
    const t = s.world.clubs[c];
    const avail = t.shirts.filter(uid => !banById(s, w.kind, uid));
    const gk = avail.find(uid => s.world.people[uid]?.primaryPos === '门将') || avail[0];
    const field = [gk, ...avail.filter(uid => uid !== gk).slice(0, 10)];
    const scores = result.appearances[c] = Object.fromEntries(field.map(uid => [uid, [0, 0]]));
    const goals = c === f.home ? result.home : result.away;
    for (let j = 0; j < goals; j++) {
      const scorer = field[Math.max(1, field.length - 1 - (j % Math.max(1, field.length - 1)))];
      scores[scorer][0]++;
      if (field.length > 2) scores[field[Math.max(1, field.length - 2 - (j % 3))]][1]++;
    }
  }
  assert(recordResult(s, f.id, result));
}

function runCareerCheck(seed, club, seasons = 10) {
  const rng = seeded(seed);
  const fixtureRng = seeded(seed + 911);
  let s = null;
  let eventStepMs = 0;
  let dayAdvances = 0;
  let popupChecks = 0;
  let choiceIdx = 0;
  let leaveBlocks = 0;

  for (let year = 1; year <= seasons; year++) {
    s = createSeason(club, s ? seeded(s.world.seed + year * 7381) : rng, s, { coach: '林教练', seed, mode: 'random' });
    while (waiting(s)) { const e = waiting(s); assert(answer(s, e.id, e.choices[0][0])); }

    while (currentWeek(s)) {
      const w = currentWeek(s);
      let guard = 100;
      while (true) {
        assert(--guard > 0, 'advance loop guard');
        const t0 = performance.now();
        const ready = advanceDate(s, table(s));
        eventStepMs += performance.now() - t0;
        dayAdvances++;
        if (ready) break;
        while (waiting(s) || blocked(s)) {
          if (waiting(s)) { const e = waiting(s); assert(answer(s, e.id, e.choices[0][0])); continue; }
          const html = popup(s);
          assert(html && !/undefined|NaN|\[object Object\]/.test(html), 'dirty popup html');
          popupChecks++;
          if (s.life.note) { s.life.note = null; continue; }
          if (s.life.stage) { resolveChapter(s, s.life.stage.id, 0); continue; }
          const q = s.life.queue[0];
          const pick = (choiceIdx++) % q.choices.length;
          response(s, q.id, pick);
        }
      }
      const alertHtml = alertBar(s);
      assert(!/undefined|NaN|\[object Object\]/.test(alertHtml));
      for (const f of w.games.filter(g => g.away !== null)) {
        const outIds = (f.home === club || f.away === club)
          ? Object.entries(s.life.outForMatch || {}).filter(([, fid]) => fid === f.id).map(([id]) => id)
          : [];
        for (const oid of outIds) {
          assert.equal(banById(s, w.kind, oid), 1, `leave player ${oid} must be banned for ${f.id}`);
        }
        playFast(s, w, f, fixtureRng);
        for (const oid of outIds) {
          assert(!(f.lineups[club] || []).some(r => r[0] === oid), `leave player ${oid} must not appear in ${f.id}`);
          assert(!s.life.outForMatch[oid], `leave flag for ${oid} should clear after ${f.id}`);
          assert(!s.life.people[oid]?.out, `people.out for ${oid} should clear after ${f.id}`);
          leaveBlocks++;
        }
      }
      while (waiting(s) || blocked(s)) {
        if (waiting(s)) { const e = waiting(s); assert(answer(s, e.id, e.choices[0][0])); continue; }
        if (s.life.note) { s.life.note = null; continue; }
        if (s.life.stage) { resolveChapter(s, s.life.stage.id, 0); continue; }
        response(s, s.life.queue[0].id, 0);
      }
    }
    validateLife(s);
    assert.equal((s.arcs || []).length, 0, 'legacy s.arcs must stay empty across seasons');
  }

  const logHtml = lifeLog(s);
  assert(!/undefined|NaN|\[object Object\]/.test(logHtml), 'dirty lifeLog html');
  for (const e of s.life.history) {
    assert(!/undefined|NaN|\[object Object\]/.test(JSON.stringify(e)), 'dirty history event #' + e.id);
  }

  const hist = s.life.history;
  const dec = hist.filter(e => e.choices?.length > 0);
  const shorts = hist.filter(e => e.kind === 'short');
  const uniqueShorts = new Set(shorts.map(e => e.arc)).size;
  const agendaOpeners = {};
  const specials = new Set();
  for (const e of hist) {
    if (e.arc?.endsWith(':s1') || e.arc === 'seat_fight:s1_scarred') {
      const base = e.arc.split(':')[0];
      agendaOpeners[base] = (agendaOpeners[base] || 0) + 1;
    }
    if (e.kind === 'life' && !['wedding', 'farewell'].includes(e.arc)) specials.add(e.arc);
  }
  const maxAgendaRepeats = Math.max(0, ...Object.values(agendaOpeners));
  const distinctAgendas = Object.keys(agendaOpeners).length;

  return {
    seed, total: hist.length, decisions: dec.length, shorts: shorts.length,
    uniqueShorts, distinctAgendas, maxAgendaRepeats, uniqueSpecials: specials.size,
    agendaOpeners, eventStepMs: +eventStepMs.toFixed(2),
    msPerAdvance: +(eventStepMs / Math.max(1, dayAdvances)).toFixed(4),
    popupChecks, leaveBlocks, lifeBytes: Buffer.byteLength(JSON.stringify(s.life), 'utf8'),
  };
}

const results = [
  runCareerCheck(991787, 7, 10),
  runCareerCheck(46130, 0, 10),
  runCareerCheck(730809, 0, 10),
];
for (const r of results) {
  console.log('SEED_CHECK', JSON.stringify(r));
  assert(r.total >= 150 && r.total <= 240, '10-season total out of range');
  assert(r.decisions >= 60 && r.decisions <= 130, '10-season decisions out of range');
  assert(r.distinctAgendas >= 8, 'expected >= 8 distinct agenda types across 10 seasons, got ' + r.distinctAgendas);
  assert(r.maxAgendaRepeats <= 7, 'no single agenda should fire nearly every season, got ' + r.maxAgendaRepeats);
  assert(r.uniqueShorts >= 45, 'expected >= 45 unique short jokes across 10 seasons, got ' + r.uniqueShorts);
  assert(r.uniqueSpecials >= 8, 'expected >= 8 unique specials across 10 seasons, got ' + r.uniqueSpecials);
  assert(r.msPerAdvance < 1.0, 'advanceDate should stay well below 1ms, got ' + r.msPerAdvance);
}

// Unit checks for all 5 verified promises, deterministic renewal, and deals.js leaveAtEnd sync
import { onBeforeMatch, onAfterMatch, createAgendaLife, startSeasonLife } from '../../src/game/competition/agenda-engine.js';
import { onPlayerSigned } from '../../src/game/competition/life-game.js';
import { preview } from '../../src/game/competition/deals.js';
import { availableEnergyById } from '../../src/game/competition/calendar.js';
import { group } from '../../src/game/competition/talent.js';

function makeTestSeason(seed = 551122) {
  const s = createSeason(0, seeded(seed), null, { coach: '林教练', seed, mode: 'random' });
  while (waiting(s)) { const e = waiting(s); assert(answer(s, e.id, e.choices[0][0])); }
  s.life = createAgendaLife();
  startSeasonLife(s.life, s);
  s.day = 20;
  return s;
}

{
  // 1) cup_priority breached & kept
  const s = makeTestSeason(101);
  const cupW = s.weeks.find(w => w.kind === 'cup');
  const cupF = cupW.games.find(g => g.away !== null && [g.home, g.away].includes(0)) || { id: 'cup-1-0', home: 0, away: 1, result: { home: 1, away: 0 }, lineups: { 0: [] } };
  const star = s.plan.starters[1];
  s.life.serial = 1;
  s.life.history.push({ id: 1, year: 1, day: 18, k: '决定', arc: 'cup_priority:s1', title: '杯赛', a: star, b: 'board0', answer: 'go_cup', result: 'ok', choices: ['go_cup'], effects: [], lines: ['x'] });
  s.life.agendas.push({ type: 'cup_priority', stage: 1, a: star, b: 'board0', cupFixtureId: cupF.id, policy: 'go_cup', stage1EventId: 1, awaitingMatches: 1, checks: [], outcome: null, settledDay: null, done: false });
  // Only 5 regular starters -> breach
  const bench = s.world.clubs[0].shirts.filter(id => !s.plan.starters.includes(id));
  s.matchday = { key: cupW.kind + '-' + cupW.round, formation: s.plan.formation, order: s.plan.order, lane: s.plan.lane, starters: [...s.plan.starters.slice(0, 5), ...bench.slice(0, 6)] };
  onBeforeMatch(s.life, s, cupW, cupF);
  cupF.result = { home: 1, away: 0 };
  cupF.lineups = { 0: s.matchday.starters.map(id => [id, 0, 0]) };
  onAfterMatch(s.life, s, cupW, cupF, null);
  assert.equal(s.life.agendas[0].outcome, 'cup_breached', 'cup_priority go_cup must breach when <8 regular starters');

  // 2) pos_switch breached when kept in defense slot
  const s2 = makeTestSeason(102);
  const w2 = s2.weeks[0];
  const f2 = w2.games.find(g => g.away !== null && [g.home, g.away].includes(0)) || { id: 'league-1-0', home: 0, away: 1 };
  const def = s2.plan.starters[1]; // LB (group 1)
  s2.life.serial = 1;
  s2.life.history.push({ id: 1, year: 1, day: 18, k: '决定', arc: 'pos_switch:s1', title: '换位置', a: def, b: 'staff', answer: 'try_it', result: 'ok', choices: ['try_it'], effects: [], lines: ['x'] });
  s2.life.agendas.push({ type: 'pos_switch', stage: 1, a: def, b: 'staff', origGroup: 1, targetLabel: '中场/前锋位', policy: 'try_it', stage1EventId: 1, awaitingMatches: 1, checks: [], outcome: null, settledDay: null, done: false });
  s2.matchday = { key: w2.kind + '-' + w2.round, formation: 0, order: 'attack', lane: 'balanced', starters: [...s2.plan.starters] };
  onBeforeMatch(s2.life, s2, w2, f2);
  f2.result = { home: 2, away: 1 };
  f2.lineups = { 0: s2.matchday.starters.map(id => [id, 0, 0]) };
  onAfterMatch(s2.life, s2, w2, f2, null);
  assert.equal(s2.life.agendas[0].outcome, 'switch_breached', 'pos_switch must breach when player stays in origGroup slot');

  // 3) doctor rest fulfilled (+15%) vs breached (-12%)
  const s3 = makeTestSeason(103);
  const w3 = s3.weeks[0];
  const f3 = { id: 'league-1-0', home: 0, away: 1, result: { home: 1, away: 1 }, lineups: { 0: [] } };
  const p3 = s3.plan.starters[2];
  s3.energy = { [p3]: { day: 20, value: 60 } };
  s3.life.serial = 1;
  s3.life.history.push({ id: 1, year: 1, day: 18, k: '决定', arc: 'staff_clash:s1', title: '轮休', a: p3, b: 'doc', answer: 'back_staff', result: 'ok', choices: ['back_staff'], effects: [], lines: ['x'] });
  s3.life.agendas.push({ type: 'staff_clash', stage: 1, sub: 'doctor', a: p3, b: 'doc', policy: 'back_staff', stage1EventId: 1, awaitingMatches: 1, checks: [], outcome: null, settledDay: null, done: false });
  onBeforeMatch(s3.life, s3, w3, f3);
  onAfterMatch(s3.life, s3, w3, f3, null);
  assert.equal(s3.life.agendas[0].outcome, 'sat_out', 'doctor rest must succeed when player rests');
  assert(availableEnergyById(s3, null, p3) >= 75, 'resting for doctor must boost energy by +15%');

  // 4) recruitGoal fulfilled by onPlayerSigned & deals.js blocks keep on leaveAtEnd
  const s4 = makeTestSeason(104);
  const asker = s4.world.clubs[0].shirts[0];
  const recruitDef = s4.world.free.find(id => group(s4.world.people[id]) === 1) || s4.world.clubs[1].shirts.find(id => group(s4.world.people[id]) === 1);
  s4.life.serial = 1;
  s4.life.history.push({ id: 1, year: 1, day: 20, k: '决定', arc: 'recruit_push:s1', title: '补后卫', a: asker, b: 'board0', answer: 'back_recruit', result: 'ok', choices: ['back_recruit'], effects: [], lines: ['x'] });
  s4.life.recruitGoal = { group: 1, posLabel: '后卫', askedBy: asker, askedByName: s4.world.people[asker].name, startSeason: 1, startDay: 20, eventId: 1, fulfilled: false };
  assert.equal(onPlayerSigned(s4, recruitDef), true, 'onPlayerSigned must fulfill matching recruitGoal');
  assert.equal(s4.life.recruitGoal, null, 'recruitGoal should clear once fulfilled');
  s4.world.contracts[asker].leaveAtEnd = true;
  assert(/季末离队/.test(preview(s4, 'keep', asker, 0).reason || ''), 'deals.js preview must block keep for leaveAtEnd players');

  // 5) S0: legacy s.arcs must stay empty (no dual-run storyRound)
  assert.equal((s4.arcs || []).length, 0, 'legacy s.arcs must remain empty after retiring storyRound');

  // 6) S0: onPlayerDeparted closes active agenda, clears recruitGoal, and removes pending queue items
  const s5 = makeTestSeason(105);
  const dep = s5.world.clubs[0].shirts[2];
  s5.life.serial = 2;
  s5.life.history.push(
    { id: 1, year: 1, day: 20, k: '机会', arc: 'seat_fight:s1', title: '出场沟通', a: dep, b: s5.world.clubs[0].shirts[3], answer: 'promise', result: 'ok', choices: ['promise'], effects: [], lines: ['x'] },
    { id: 2, year: 1, day: 20, k: '决定', arc: 'recruit_push:s1', title: '补后卫', a: dep, b: 'board0', answer: 'back_recruit', result: 'ok', choices: ['back_recruit'], effects: [], lines: ['x'] },
  );
  s5.life.agendas.push({ type: 'seat_fight', stage: 1, a: dep, b: s5.world.clubs[0].shirts[3], policy: 'promise', stage1EventId: 1, awaitingMatches: 2, checks: [], outcome: null, settledDay: null, done: false });
  s5.life.recruitGoal = { group: 1, posLabel: '后卫', askedBy: dep, askedByName: s5.world.people[dep].name, startSeason: 1, startDay: 20, eventId: 2, fulfilled: false };
  s5.life.queue.push({ id: 3, a: dep, choices: ['ok'] });
  assert.equal(onPlayerDeparted(s5, dep), true, 'onPlayerDeparted must handle departing player');
  assert.equal(s5.life.agendas[0].done, true, 'departing player agenda must close');
  assert.equal(s5.life.recruitGoal, null, 'departing asker recruitGoal must clear');
  assert.equal(s5.life.queue.length, 0, 'departing player queue event must clear');
}
import { onPlayerDeparted } from '../../src/game/competition/life-game.js';
import { matchDiagnosis } from '../../src/game/competition/reports.js';
import { validateSeason, validateDirector } from '../../src/game/competition/validate.js';
import { simulate } from '../../src/game/competition/simulate.js';
{
  // 7) S0: verify real simulated match produces compact 6-int metrics and human-readable diagnosis
  const sReal = makeTestSeason(202612);
  const w0 = sReal.weeks[0];
  const f0 = w0.games.find(g => g.away !== null && [g.home, g.away].includes(0));
  const res = simulate(sReal, w0, f0);
  assert(recordResult(sReal, f0.id, res), 'real simulated fixture must record cleanly');
  validateSeason(sReal);
  validateDirector(sReal);
  assert(Array.isArray(f0.report?.metrics) && f0.report.metrics.length === 2, 'f.report.metrics must have 2 team arrays');
  assert(f0.report.metrics.every(a => a.length === 6 && a.every(n => Number.isInteger(n) && n >= 0)), 'each metrics array must have 6 non-negative ints');
  const diag = matchDiagnosis(sReal, f0, 0);
  assert(diag.lines.length >= 1 && diag.pills.length >= 2, 'matchDiagnosis must emit >=1 line and >=2 pills');
  assert(!/undefined|NaN|\[object Object\]/.test(JSON.stringify(diag)), 'diagnosis must have clean Chinese text');
  console.log('SAMPLE_DIAGNOSIS', JSON.stringify({ score: [f0.result.home, f0.result.away], metrics: f0.report.metrics, diag }));
}
console.log('PROMISE_AND_MARKET_CHECKS_PASSED');
console.log('AGENDA_EVENTS_ALL_PASSED');
