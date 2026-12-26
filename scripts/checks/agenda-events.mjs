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
console.log('AGENDA_EVENTS_ALL_PASSED');
