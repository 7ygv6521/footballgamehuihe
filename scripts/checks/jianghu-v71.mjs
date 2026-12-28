import assert from 'node:assert/strict';
import {createSeason, recordResult, currentWeek, table, CLUBS} from '../../src/game/competition/season.js';
import {advanceDate, waiting, answer, banById, SPONSORS} from '../../src/game/competition/calendar.js';
import {seeded, isKeeper, validateWorld} from '../../src/game/competition/world.js';
import {setFocusTraining, MAX_FOCUS_SLOTS, FOCUS_COST, rating, years, link, bond, fairWage} from '../../src/game/competition/talent.js';
import {blocked, resolveChapter, response, validateLife} from '../../src/game/competition/life-game.js';
import {validateSeason, validateDirector} from '../../src/game/competition/validate.js';
import {decode} from '../../src/game/competition/save.js';
import {preview, request, budget} from '../../src/game/competition/deals.js';
import {recordRep, isFormerPlayer, settleJianghuReputation, publishRoundBuzz} from '../../src/game/competition/jianghu.js';
import {clubBasePool} from '../../src/game/competition/people.js';
import {office} from '../../src/game/competition/office.js';

function drainDialogs(s, sponsorKey = 'steady', focusPick = 0) {
  let guard = 250;
  while (waiting(s) || blocked(s)) {
    assert(--guard > 0, 'dialog drain loop');
    if (waiting(s)) {
      const e = waiting(s);
      const choice = e.story === 'sponsor' && e.choices.some(([k]) => k === sponsorKey) ? sponsorKey : e.choices[0][0];
      assert(answer(s, e.id, choice));
      continue;
    }
    if (s.life.note) { s.life.note = null; continue; }
    if (s.life.stage) { const e = s.life.stage; resolveChapter(s, e.follow || e.id, 0); continue; }
    const q = s.life.queue[0];
    response(s, q.id, q.kind === 'focus' ? (focusPick % q.choices.length) : 0);
  }
}

function advanceToMatchday(s, sponsorKey = 'steady') {
  let guard = 100;
  while (!advanceDate(s, table(s))) { assert(--guard > 0, 'advance loop'); drainDialogs(s, sponsorKey); }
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

// TEST 1: Economic Plan A (pool - wageBill refresh, no carryover, sponsors, no forced firing, wage-space release)
{
  const s = createSeason(0, seeded(112233), null, { coach: '林教练', seed: 112233, mode: 'random' });
  drainDialogs(s, 'style');
  const t0 = s.world.clubs[0], t9 = s.world.clubs[9];
  assert(t0.pool > t9.pool, 'bigger fanHeat club starts with larger pool');
  assert.equal(t0.sponsor, 'style');
  assert(t0.budget >= 2500 && t0.budget <= 60000);
  const startBudget = budget(s);
  const startSponsorEarned = t0.sponsorEarned;

  // Test direct cut/termination pays exact remaining-contract buyout
  const highEarner = t0.shirts.slice().sort((a, b) => s.world.contracts[b].wageK - s.world.contracts[a].wageK)[0];
  const cashBeforeSell = t0.cash;
  const expectedSellBuyout = (s.world.contracts[highEarner].until - s.season + 1) * 18 * s.world.contracts[highEarner].wageK;
  const sellRes = request(s, 'sell', highEarner, 0);
  if (sellRes && sellRes.ok) {
    assert.equal(t0.cash, cashBeforeSell - expectedSellBuyout, 'direct termination pays exact 100% remaining-contract buyout');
    validateDirector(s);
  }

  // Play season with club 0 winning every match -> style sponsor bonuses flow into real cash vault
  const youngOnes = t0.shirts.filter(uid => !isKeeper(s.world.people[uid]) && years(s, s.world.people[uid]) <= 23);
  while (currentWeek(s)) {
    const w = currentWeek(s);
    advanceToMatchday(s, 'style');
    for (const f of w.games.filter(g => g.away !== null)) {
      const h = f.home === 0 ? 3 : f.away === 0 ? 0 : 1;
      const a = f.away === 0 ? 3 : f.home === 0 ? 0 : 0;
      finishFixture(s, w, f, h, a, youngOnes);
    }
    drainDialogs(s, 'style');
  }
  assert(t0.sponsorEarned > startSponsorEarned, 'style sponsor must pay mid-season bonuses');
  assert(t0.boardFactor > 100, 'meeting goal raises next-season boardFactor');
  assert(t0.lastAssessment.heatAfter > t0.lastAssessment.heatBefore, 'winning season raises fanHeat');
  assert.equal(s.offseason.canStay, true, 'always can stay');
  assert.equal(s.offseason.status, 'offers', 'champion receives optional offers');
  validateDirector(s);
  decode(JSON.stringify(s));

  // Verify Season 2 completes V7.9 fiscal closeout (clears opCash, carries over salesCash <= 25,000) & refreshes pools
  const endSalesS1 = Math.min(25000, t0.salesCash || 0);
  const s2 = createSeason(0, seeded(112233 + 7381), s);
  assert.equal(s2.world.clubs[0].salesCash, endSalesS1, 'Season 2 carries over exact capped salesCash');
  assert(s2.world.clubs[0].opCash > 0, 'Season 2 starts with fixed-pool opening tranche in opCash');
  const opBeforeSponsor = s2.world.clubs[0].opCash;
  drainDialogs(s2, 'steady');
  assert(s2.world.clubs[0].opCash >= opBeforeSponsor, 'steady sponsor signing tops up opening pool advance cleanly');
  assert.equal(s2.world.clubs[0].boardInjectUsed, 0, 'boardInjectUsed resets to 0');
  assert(s2.world.clubs[0].boardInjectCap > 0, 'Season 2 refreshes annual shareholder injection cap');

  // Verify finishing bottom NEVER fires the manager, only tightens boardFactor
  const sf = createSeason(2, seeded(223344), null, { coach: '林教练', seed: 223344, mode: 'random' });
  drainDialogs(sf, 'glory');
  while (currentWeek(sf)) {
    const w = currentWeek(sf);
    advanceToMatchday(sf, 'glory');
    for (const f of w.games.filter(g => g.away !== null)) {
      const h = f.home === 2 ? 0 : f.away === 2 ? 4 : 1;
      const a = f.away === 2 ? 0 : f.home === 2 ? 4 : 0;
      finishFixture(sf, w, f, h, a);
    }
    drainDialogs(sf, 'glory');
  }
  assert.equal(sf.offseason.canStay, true, 'bottom finish must NOT force-fire manager');
  assert.notEqual(sf.offseason.status, 'fired', 'no fired status');
  assert(sf.world.clubs[2].boardFactor < 100, 'missing goal tightens next-season boardFactor');
  console.log('TEST_1_ECONOMY_A_OK', JSON.stringify({
    champHeat: [t0.lastAssessment.heatBefore, t0.lastAssessment.heatAfter],
    champFactor: t0.boardFactor,
    styleEarned: t0.sponsorEarned,
    bottomFactor: sf.world.clubs[2].boardFactor,
    s2Cash: s2.world.clubs[0].cash,
    s2InjectCap: s2.world.clubs[0].boardInjectCap,
  }));
}

// TEST 2: Paid ★ 重点培养 (160w, max 2, 3 mentoring dialog types, 10-season balance)
{
  const seed = 314159;
  let s = createSeason(0, seeded(seed), null, { coach: '林教练', seed, mode: 'random' });
  drainDialogs(s, 'steady');
  const t = s.world.clubs[0];
  const young = t.shirts.filter(id => !isKeeper(s.world.people[id])).sort((a, b) => years(s, s.world.people[a]) - years(s, s.world.people[b]));
  const b0 = budget(s);
  assert.equal(setFocusTraining(s, young[0]).ok, true);
  assert.equal(budget(s), b0 - FOCUS_COST, 'focus slot 1 deducts FOCUS_COST');
  assert.equal(setFocusTraining(s, young[0]).ok, false, 'duplicate locked');
  assert.equal(setFocusTraining(s, young[1]).ok, true);
  assert.equal(budget(s), b0 - FOCUS_COST * 2, 'focus slot 2 deducts FOCUS_COST');
  assert.equal(setFocusTraining(s, young[2]).ok, false, 'max 2 focus slots');
  validateDirector(s);
  decode(JSON.stringify(s));

  // Track attr/pref/special changes & 10-season league avg rating drift
  const avgStart = leagueAvgRating(s);
  let focusDialogsSeen = 0;
  let focusAttrsChanged = 0;
  const fixtureRng = seeded(seed + 888);
  const sampleBefore = structuredClone(s.world.people[young[0]].attributes);

  for (let year = 1; year <= 10; year++) {
    if (year > 1) {
      s = createSeason(s.club, seeded(s.world.seed + year * 7381), s);
      drainDialogs(s, 'steady');
      const curY = s.world.clubs[s.club].shirts.filter(id => !isKeeper(s.world.people[id])).sort((a, b) => years(s, s.world.people[a]) - years(s, s.world.people[b]));
      if (budget(s) >= FOCUS_COST) setFocusTraining(s, curY[0]);
      if (budget(s) >= FOCUS_COST) setFocusTraining(s, curY[1]);
    }
    const fIds = Object.keys(s.focusTraining);
    const trackedStart = fIds.map(id => ({ id, sum: s.world.people[id].attributes.reduce((a, b) => a + b, 0) }));
    while (currentWeek(s)) {
      const w = currentWeek(s);
      let guard = 100;
      while (!advanceDate(s, table(s))) {
        assert(--guard > 0, 'advance loop');
        while (waiting(s) || blocked(s)) {
          if (waiting(s)) { const e = waiting(s); assert(answer(s, e.id, e.choices[0][0])); continue; }
          if (s.life.note) { s.life.note = null; continue; }
          if (s.life.stage) { resolveChapter(s, s.life.stage.id, 0); continue; }
          const q = s.life.queue[0];
          if (q.kind === 'focus') focusDialogsSeen++;
          response(s, q.id, q.kind === 'focus' ? (q.arc === 'focus:shine' ? 2 : 0) : 0);
        }
      }
      for (const f of w.games.filter(g => g.away !== null)) {
        finishFixture(s, w, f, 2, 1, fIds, fixtureRng);
      }
      while (waiting(s) || blocked(s)) {
        if (waiting(s)) { const e = waiting(s); assert(answer(s, e.id, e.choices[0][0])); continue; }
        if (s.life.note) { s.life.note = null; continue; }
        if (s.life.stage) { resolveChapter(s, s.life.stage.id, 0); continue; }
        const q = s.life.queue[0];
        if (q.kind === 'focus') focusDialogsSeen++;
        response(s, q.id, q.kind === 'focus' ? (q.arc === 'focus:shine' ? 2 : 0) : 0);
      }
    }
    for (const st of trackedStart) {
      if (s.world.people[st.id] && s.world.people[st.id].attributes.reduce((a, b) => a + b, 0) > st.sum) focusAttrsChanged++;
    }
    validateWorld(s); validateSeason(s); validateDirector(s); validateLife(s); decode(JSON.stringify(s));
  }
  const avgEnd = leagueAvgRating(s);
  const drift = Math.abs(avgEnd - avgStart);
  assert(focusDialogsSeen >= 20, 'expected >=20 focus mentoring dialogs over 10 seasons, got ' + focusDialogsSeen);
  assert(drift < 4.0, 'league avg rating drift too large: ' + drift.toFixed(2));
  assert(focusAttrsChanged >= 10, 'expected focused players to gain attributes, got ' + focusAttrsChanged);
  console.log('TEST_2_FOCUS_MENTOR_OK', JSON.stringify({ avgStart: +avgStart.toFixed(2), avgEnd: +avgEnd.toFixed(2), drift: +drift.toFixed(2), focusDialogsSeen, focusAttrsChanged }));
}

// TEST 3: 4D Media reputation -> mid/end-season league-wide affinity settlement + Buzz cleanliness
{
  const s = createSeason(0, seeded(445566), null, { coach: '林教练', seed: 445566, mode: 'random' });
  drainDialogs(s, 'steady');
  recordRep(s, { youth: 5, kind: 4, trust: 4, bold: 3 }, { text: '主帅大胆启用年轻阵容，获得全联盟点赞。' });
  const resMid = settleJianghuReputation(s, 'mid');
  assert(resMid.up.length >= 1, 'high youth/kind/trust rep should raise affinity of rival players');
  assert(s.inbox.some(m => m.id === 'jianghu-mid'), 'mid-season jianghu inbox report created');
  for (const x of resMid.up) {
    assert(bond(s, x.uid, s.world.managerId) >= 70, 'player bond increased toward manager');
  }
  publishRoundBuzz(s, s.weeks[0], table(s));
  assert(s.buzz.length >= 2, 'buzz populated');
  assert(!/[<>]|undefined|NaN|\[object Object\]/.test(JSON.stringify(s.buzz)), 'buzz text clean without angle brackets or dirty values');
  const html = office(s, 'home', 1, s.world.clubs[0].shirts[0], { filter: 0, pos: -1, uid: '', out: '', newsClub: -1, newsKind: 'all', lineupMode: 'auto', youthClub: -1, draftFilter: 0 });
  assert(html.includes('球圈热议 · 本周江湖风声'), 'office home renders buzz card');
  decode(JSON.stringify(s));
  console.log('TEST_3_JIANGHU_REP_BUZZ_OK', JSON.stringify({ upCount: resMid.up.length, downCount: resMid.down.length, buzzCount: s.buzz.length }));
}

// TEST 4: One-price transfers (wage boost, affinity fee+wage discount, grudge block) + voluntary club switch preserving former players
{
  let s = createSeason(0, seeded(778899), null, { coach: '林教练', seed: 778899, mode: 'random' });
  drainDialogs(s, 'steady');
  const rivalId = s.world.clubs[1].shirts.find(id => !isKeeper(s.world.people[id]));
  const outId = s.world.clubs[0].shirts.find(id => !isKeeper(s.world.people[id]));
  const qNeutral = preview(s, 'buy', rivalId, 0, outId);
  const qBoost = preview(s, 'buy', rivalId, 25, outId);
  assert(qBoost.offerWage > qNeutral.offerWage, '+25% wage boost raises offerWage');
  assert.equal(qBoost.fee, qNeutral.fee, 'wage boost never inflates one-price transfer fee');

  // +2 affinity -> wage discount + higher willingness score
  link(s, rivalId, s.world.managerId, 45, '测试知遇之恩');
  const qWarm = preview(s, 'buy', rivalId, 0, outId);
  assert(qWarm.offerWage < fairWage(s, s.world.people[rivalId]), '+2 affinity must grant wage discount');
  assert(qWarm.willingness.score > qNeutral.willingness.score, '+2 affinity must boost willingness score');

  // -2 grudge -> hard reject
  link(s, rivalId, s.world.managerId, -95, '测试结怨');
  const qCold = preview(s, 'buy', rivalId, 0, outId);
  assert(/拒绝加盟/.test(qCold.reason || ''), '-2 grudge must hard block transfer');

  // Voluntary switch keeps everCoached & global bonds
  const oldStar = s.world.clubs[0].shirts[1];
  s.life.everCoached = [...new Set([...(s.life.everCoached || []), oldStar])];
  // Play out the full season cleanly so cup rounds and seasonEnd run before voluntary switch
  const switchRng = seeded(7788991);
  while (currentWeek(s)) {
    const w = currentWeek(s);
    advanceToMatchday(s, 'steady');
    for (const f of w.games.filter(g => g.away !== null)) finishFixture(s, w, f, 2, 1, null, switchRng);
    drainDialogs(s, 'steady');
  }
  s.offseason = { status: 'offers', canStay: true, place: 1, target: 3, offers: [{ club: 3, rank: 4, power: 4, budget: 12000, reason: '邀约' }], summary: '邀约' };
  const sNext = createSeason(3, seeded(s.world.seed + 7381), s);
  drainDialogs(sNext, 'steady');
  assert.equal(sNext.club, 3);
  assert.equal(isFormerPlayer(sNext, oldStar), true, 'old squad player recognized as 旧部 after switching clubs');
  assert.equal(sNext.life.leftLastSeason.length, 0, 'no ghost departures after switch');
  console.log('TEST_4_TRANSFERS_SWITCH_OK', JSON.stringify({
    feeNeutral: qNeutral.fee,
    feeWarm: qWarm.fee,
    wageBoosted: qBoost.offerWage,
    warmWage: qWarm.offerWage,
    fairWage: fairWage(s, s.world.people[rivalId]),
    formerTracked: true,
  }));
}

console.log('JIANGHU_V71_ALL_PASSED');
