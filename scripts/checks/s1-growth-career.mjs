import assert from 'node:assert/strict';
import {createSeason, recordResult, currentWeek, table, CLUBS} from '../../src/game/competition/season.js';
import {advanceDate, waiting, answer, banById, goalOptions} from '../../src/game/competition/calendar.js';
import {seeded, isKeeper, validateWorld} from '../../src/game/competition/world.js';
import {setFocusTraining, rating, years, release} from '../../src/game/competition/talent.js';
import {blocked, resolveChapter, response, validateLife} from '../../src/game/competition/life-game.js';
import {validateSeason, validateDirector} from '../../src/game/competition/validate.js';
import {decode} from '../../src/game/competition/save.js';
import {office} from '../../src/game/competition/office.js';

function drainDialogs(s, goalKey = 'safe') {
  let guard = 200;
  while (waiting(s) || blocked(s)) {
    assert(--guard > 0, 'dialog drain loop');
    if (waiting(s)) {
      const e = waiting(s);
      const choice = e.story === 'goal' && e.choices.some(([k]) => k === goalKey) ? goalKey : e.choices[0][0];
      assert(answer(s, e.id, choice));
      continue;
    }
    if (s.life.note) { s.life.note = null; continue; }
    if (s.life.stage) { const e = s.life.stage; resolveChapter(s, e.follow || e.id, 0); continue; }
    response(s, s.life.queue[0].id, 0);
  }
}

function advanceToMatchday(s) {
  let guard = 100;
  while (!advanceDate(s, table(s))) { assert(--guard > 0, 'advance loop'); drainDialogs(s); }
}

function finishFixture(s, w, f, homeGoals, awayGoals, forceStarters = null, rng = seeded(777)) {
  const result = { home: homeGoals, away: awayGoals, appearances: {}, cards: {} };
  if (w.kind === 'cup' && homeGoals === awayGoals) result.penaltyWinner = f.home;
  for (const c of [f.home, f.away]) {
    const t = s.world.clubs[c];
    const avail = t.shirts.filter(uid => !banById(s, w.kind, uid));
    const gk = avail.find(uid => isKeeper(s.world.people[uid])) || s.cover.find(x => x.c === c && isKeeper(s.world.people[x.uid]))?.uid;
    const outfieldPool = [
      ...avail.filter(uid => !isKeeper(s.world.people[uid])),
      ...s.cover.filter(x => x.c === c && !isKeeper(s.world.people[x.uid])).map(x => x.uid),
    ];
    let picked = outfieldPool;
    if (c === s.club && forceStarters?.length) {
      const preferred = forceStarters.filter(uid => outfieldPool.includes(uid));
      picked = [...preferred, ...outfieldPool.filter(uid => !preferred.includes(uid))];
    }
    const field = [gk, ...picked.slice(0, 10)];
    result.appearances[c] = Object.fromEntries(field.map(uid => [uid, [0, 0]]));
    const goals = c === f.home ? homeGoals : awayGoals;
    for (let j = 0; j < goals; j++) {
      const scorer = field[Math.max(1, Math.min(field.length - 1, 1 + Math.floor(rng() * (field.length - 1))))];
      result.appearances[c][scorer][0]++;
    }
  }
  assert(recordResult(s, f.id, result), 'recordResult failed for ' + f.id);
}

function leagueAvgRating(s) {
  const ids = s.world.clubs.flatMap(t => t.shirts);
  return ids.reduce((sum, id) => sum + rating(s.world.people[id]), 0) / ids.length;
}

// 1. Focused training constraints & 10-season balance simulation
{
  const seed = 314159;
  let s = createSeason(0, seeded(seed), null, { coach: '林教练', seed, mode: 'random' });
  drainDialogs(s);
  const t = s.world.clubs[0];
  const gk = t.shirts.find(id => isKeeper(s.world.people[id]));
  const outs = t.shirts.filter(id => !isKeeper(s.world.people[id]));

  assert.equal(setFocusTraining(s, gk, 'finish').ok, false, 'GK cannot select outfield track');
  assert.equal(setFocusTraining(s, outs[0], 'keeper').ok, false, 'outfield cannot select keeper track');
  assert.equal(setFocusTraining(s, gk, 'keeper').ok, true, 'GK can select keeper track');
  assert.equal(setFocusTraining(s, outs[0], 'finish').ok, true);
  assert.equal(setFocusTraining(s, outs[1], 'playmake').ok, true);
  assert.equal(setFocusTraining(s, outs[2], 'defend').ok, false, 'max 3 focus training slots');
  assert.equal(setFocusTraining(s, gk, null).ok, true, 'clearing slot works');
  assert.equal(setFocusTraining(s, outs[2], 'defend').ok, true, 'can add 3rd after clearing');

  // Verify release clears focusTraining
  const tmpCopy = structuredClone(s);
  release(tmpCopy, tmpCopy.world.people[outs[2]], false);
  assert.equal(tmpCopy.focusTraining[outs[2]], undefined, 'release clears focusTraining');

  const avgStart = leagueAvgRating(s);
  let youngGainTotal = 0;
  let youngSamples = 0;
  const fixtureRng = seeded(seed + 555);

  for (let year = 1; year <= 10; year++) {
    if (year > 1) {
      s = createSeason(s.club, seeded(s.world.seed + year * 7381), s);
      drainDialogs(s);
    }
    const curClub = s.world.clubs[s.club];
    const youngTargets = curClub.shirts
      .filter(id => !isKeeper(s.world.people[id]))
      .sort((a, b) => years(s, s.world.people[a]) - years(s, s.world.people[b]))
      .slice(0, 3);
    s.focusTraining = {};
    const tracks = ['finish', 'playmake', 'defend'];
    youngTargets.forEach((uid, idx) => assert(setFocusTraining(s, uid, tracks[idx]).ok));
    const trackedStart = youngTargets.map(uid => ({
      uid,
      age: years(s, s.world.people[uid]),
      attrsSum: s.world.people[uid].attributes.reduce((a, b) => a + b, 0),
    }));

    while (currentWeek(s)) {
      const w = currentWeek(s);
      advanceToMatchday(s);
      for (const f of w.games.filter(g => g.away !== null)) {
        finishFixture(s, w, f, Math.floor(fixtureRng() * 3), Math.floor(fixtureRng() * 3), youngTargets, fixtureRng);
      }
      drainDialogs(s);
    }

    for (const info of trackedStart) {
      const slot = s.focusTraining[info.uid];
      if (slot && slot.apps >= 12 && info.age <= 23) {
        youngSamples++;
        youngGainTotal += slot.gains;
        assert(slot.gains >= 1, `young focused player ${info.uid} with ${slot.apps} apps should gain >= 1`);
      }
    }
    for (const c of s.world.clubs) {
      for (const uid of c.shirts) {
        const p = s.world.people[uid];
        assert(p.attributes.every(v => Number.isInteger(v) && v >= 1 && v <= 10), 'attr out of bounds');
        if (p.special != null && p.breakYear === s.season) {
          assert(p.attributes[p.special] <= 10, 'special attr within cap');
        }
      }
    }
    validateWorld(s);
    validateSeason(s);
    validateDirector(s);
    validateLife(s);
    decode(JSON.stringify(s));
  }

  const avgEnd = leagueAvgRating(s);
  const drift = Math.abs(avgEnd - avgStart);
  assert(youngSamples >= 10, 'expected enough young focused training samples over 10 seasons, got ' + youngSamples);
  assert(drift < 4.0, `league average rating drift too high: ${avgStart.toFixed(2)} -> ${avgEnd.toFixed(2)}`);
  console.log('TEST_1_FOCUS_10Y_OK', JSON.stringify({ avgStart: +avgStart.toFixed(2), avgEnd: +avgEnd.toFixed(2), drift: +drift.toFixed(2), youngSamples, avgGains: +(youngGainTotal / youngSamples).toFixed(2) }));
}

// 2. Season goal stances (safe / push / title): target ordering, budget cap <= 15000, bonuses
{
  const results = {};
  for (const key of ['safe', 'push', 'title']) {
    const s = createSeason(0, seeded(8080), null, { coach: '林教练', seed: 8080, mode: 'random' });
    const opts = goalOptions(s, 0);
    assert(opts.safe.target > opts.push.target && opts.push.target > opts.title.target && opts.title.target >= 1, 'goal target difficulty ordering');
    const baseBudget = s.world.clubs[0].budget;
    drainDialogs(s, key);
    const t = s.world.clubs[0];
    assert.equal(t.operations, key);
    assert.equal(t.target, opts[key].target);
    assert(t.budget <= 15000 && t.budget >= baseBudget, 'budget boosted within 15000 cap');

    // Force club 0 to win every match so it hits all 3 targets
    while (currentWeek(s)) {
      const w = currentWeek(s);
      advanceToMatchday(s);
      for (const f of w.games.filter(g => g.away !== null)) {
        const h = f.home === 0 ? 3 : f.away === 0 ? 0 : 1;
        const a = f.away === 0 ? 3 : f.home === 0 ? 0 : 0;
        finishFixture(s, w, f, h, a);
      }
      drainDialogs(s, key);
    }
    const bonusRow = t.ledger.find(x => x.reason === '达成赛季目标');
    assert(bonusRow, `bonus ledger missing for ${key}`);
    const expectedBonus = key === 'title' ? 7500 : key === 'push' ? 4500 : 2000;
    assert.equal(bonusRow.amount, expectedBonus, `expected bonus ${expectedBonus} for ${key}, got ${bonusRow.amount}`);
    validateDirector(s);
    decode(JSON.stringify(s));
    results[key] = { target: t.target, baseBudget, boostedBudget: t.budget, bonus: bonusRow.amount, trust: s.manager.trust };
  }
  console.log('TEST_2_GOAL_STANCES_OK', JSON.stringify(results));
}

// 3. A2 Real Manager Career: Job offers jump + Forced firing switch
{
  // 3a) Win league -> receives offers -> jump to offer club -> play full Season 2 with zero ghost departures
  let s = createSeason(0, seeded(5151), null, { coach: '林教练', seed: 5151, mode: 'random' });
  drainDialogs(s, 'push');
  const trust0 = s.manager.trust;
  while (currentWeek(s)) {
    const w = currentWeek(s);
    advanceToMatchday(s);
    for (const f of w.games.filter(g => g.away !== null)) {
      const h = f.home === 0 ? 3 : f.away === 0 ? 0 : 1;
      const a = f.away === 0 ? 3 : f.home === 0 ? 0 : 0;
      finishFixture(s, w, f, h, a);
    }
    drainDialogs(s, 'push');
  }
  assert.equal(s.offseason.status, 'offers', 'champion should receive offers');
  assert.equal(s.offseason.canStay, true);
  assert(s.offseason.offers.length >= 1, 'at least 1 offer');
  assert(s.offseason.trustAfter > trust0, 'trust rises on title win');
  const jumpTo = s.offseason.offers[0].club;
  assert.notEqual(jumpTo, 0);

  // Also check home UI includes both nextClub/ and next buttons
  const offersHtml = office(s, 'home', 1, s.world.clubs[0].shirts[0], { filter: 0, pos: -1, uid: '', out: '', newsClub: -1, newsKind: 'all', lineupMode: 'auto', youthClub: -1, draftFilter: 0 });
  assert(offersHtml.includes(`data-do="nextClub/${jumpTo}"`), 'offers HTML must include nextClub button');
  assert(offersHtml.includes('data-do="next"'), 'offers HTML must include stay button');

  s = createSeason(jumpTo, seeded(s.world.seed + s.season * 7381), s);
  assert.equal(s.club, jumpTo);
  assert.equal(s.manager.stints.length, 1);
  assert.equal(s.manager.stints[0].club, 0);
  assert.equal(s.manager.trust, 65);
  assert.equal(Object.keys(s.focusTraining).length, 0);
  const newClubShirts = new Set(s.world.clubs[jumpTo].shirts);
  assert(s.plan.starters.every(uid => newClubShirts.has(uid)), 'new club plan must use new club players');
  validateWorld(s);
  validateSeason(s);
  validateDirector(s);
  validateLife(s);
  decode(JSON.stringify(s));

  drainDialogs(s, 'safe');
  while (currentWeek(s)) {
    const w = currentWeek(s);
    advanceToMatchday(s);
    for (const f of w.games.filter(g => g.away !== null)) finishFixture(s, w, f, 1, 1);
    drainDialogs(s, 'safe');
  }
  assert.equal(s.life.leftLastSeason.length, 0, 'switching clubs must NOT treat old squad as leftLastSeason');
  console.log('TEST_3A_OFFERS_JUMP_OK', JSON.stringify({ from: CLUBS[0], to: CLUBS[jumpTo], trustAfterWin: trust0 }));

  // 3b) Finish bottom twice / push high goal and finish 10th -> fired -> no stay button -> forced switch works
  let sf = createSeason(2, seeded(6262), null, { coach: '林教练', seed: 6262, mode: 'random' });
  drainDialogs(sf, 'title');
  for (let attempt = 0; attempt < 2 && sf.offseason?.status !== 'fired'; attempt++) {
    if (attempt > 0) {
      sf = createSeason(sf.club, seeded(sf.world.seed + sf.season * 7381), sf);
      drainDialogs(sf, 'title');
    }
    while (currentWeek(sf)) {
      const w = currentWeek(sf);
      advanceToMatchday(sf);
      for (const f of w.games.filter(g => g.away !== null)) {
        const h = f.home === sf.club ? 0 : f.away === sf.club ? 4 : 1;
        const a = f.away === sf.club ? 0 : f.home === sf.club ? 4 : 0;
        finishFixture(sf, w, f, h, a);
      }
      drainDialogs(sf, 'title');
    }
  }
  assert.equal(sf.offseason.status, 'fired', 'bottom finish with title goal must fire manager');
  assert.equal(sf.offseason.canStay, false);
  assert(sf.offseason.offers.length >= 2, 'fired manager must get >=2 hiring clubs');
  const firedHtml = office(sf, 'home', 1, sf.world.clubs[sf.club].shirts[0], { filter: 0, pos: -1, uid: '', out: '', newsClub: -1, newsKind: 'all', lineupMode: 'auto', youthClub: -1, draftFilter: 0 });
  assert(!firedHtml.includes('data-do="next"'), 'fired HTML must NOT show stay button');
  const rescueClub = sf.offseason.offers[0].club;
  assert(firedHtml.includes(`data-do="nextClub/${rescueClub}"`), 'fired HTML must show nextClub offer button');

  sf = createSeason(rescueClub, seeded(sf.world.seed + sf.season * 7381), sf);
  assert.equal(sf.club, rescueClub);
  assert.equal(sf.manager.trust, 65);
  assert.equal(sf.manager.stints.at(-1).reason, '董事会解雇换队');
  drainDialogs(sf, 'safe');
  validateWorld(sf);
  validateSeason(sf);
  validateDirector(sf);
  validateLife(sf);
  decode(JSON.stringify(sf));
  console.log('TEST_3B_FIRED_SWITCH_OK', JSON.stringify({ from: CLUBS[2], to: CLUBS[rescueClub], offers: sf.manager.stints.length }));
}

console.log('S1_GROWTH_CAREER_ALL_PASSED');
