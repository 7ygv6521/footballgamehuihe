import assert from 'node:assert/strict';
import {createSeason, recordResult, currentWeek, table, cupWinner} from '../../src/game/competition/season.js';
import {advanceDate, waiting, answer, banById} from '../../src/game/competition/calendar.js';
import {seeded, isKeeper, validateWorld} from '../../src/game/competition/world.js';
import {rating, years, link, bond} from '../../src/game/competition/talent.js';
import {blocked, resolveChapter, response, validateLife} from '../../src/game/competition/life-game.js';
import {validateSeason, validateDirector} from '../../src/game/competition/validate.js';
import {decode} from '../../src/game/competition/save.js';
import {preview, request, budget} from '../../src/game/competition/deals.js';
import {publishRoundBuzz} from '../../src/game/competition/jianghu.js';
import {ensureJianghuWorld, userHireStaff, staffHireCost, transitionRetiringPlayer, evolveJianghuCareers, pickNewHeadCoach, buildJianghuRanking, pruneJianghuFigures} from '../../src/game/competition/legends.js';
import {office} from '../../src/game/competition/office.js';
import {staffPoolModal, inspectPlayer, ceremonyModal} from '../../src/game/competition/studio.js';

function drainDialogs(s, sponsorKey = 'steady') {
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
    response(s, q.id, 0);
  }
}

function advanceToMatchday(s) {
  let guard = 100;
  while (!advanceDate(s, table(s))) { assert(--guard > 0, 'advance loop'); drainDialogs(s); }
}

function playFastFixture(s, w, f, rng) {
  const result = { home: Math.floor(rng() * 4), away: Math.floor(rng() * 4), appearances: {}, cards: {} };
  if (w.kind === 'cup' && result.home === result.away) result.penaltyWinner = rng() < 0.5 ? f.home : f.away;
  for (const c of [f.home, f.away]) {
    const t = s.world.clubs[c];
    const avail = t.shirts.filter(uid => !banById(s, w.kind, uid));
    const gk = avail.find(uid => isKeeper(s.world.people[uid])) || s.cover.find(x => x.c === c && isKeeper(s.world.people[x.uid]))?.uid;
    const outfield = [...avail.filter(uid => !isKeeper(s.world.people[uid])), ...s.cover.filter(x => x.c === c && !isKeeper(s.world.people[x.uid])).map(x => x.uid)];
    const field = [gk, ...outfield.slice(0, 10)];
    result.appearances[c] = Object.fromEntries(field.map(uid => [uid, [0, 0]]));
    const goals = c === f.home ? result.home : result.away;
    for (let j = 0; j < goals; j++) {
      const sc = field[Math.max(1, 1 + Math.floor(rng() * Math.max(1, field.length - 1)))];
      result.appearances[c][sc][0]++;
      if (field.length > 2) {
        const as = field[Math.max(1, 1 + Math.floor(rng() * Math.max(1, field.length - 1)))];
        if (as !== sc) result.appearances[c][as][1]++;
      }
    }
  }
  assert(recordResult(s, f.id, result), 'recordResult failed for ' + f.id);
}

const cleanHtml = (html, label) => {
  assert(html && !/undefined|NaN|\[object Object\]/.test(html), label + ' contains dirty HTML');
};

// TEST 1: World Seeding, Staff Traits, Direct Pool Hiring, In-Place Upgrade & Transfer Connection Boost
{
  const s = createSeason(0, seeded(123456), null, { coach: '林教练', seed: 123456, mode: 'random' });
  drainDialogs(s);
  ensureJianghuWorld(s);
  const w = s.world;
  assert.equal(w.people['legend-0']?.name, '沈伯钧', 'Founding Titan 沈伯钧 seeded');
  assert((w.people['legend-0']?.fame || 0) >= 130, 'Founding Titan fame >= 130');
  assert.equal(w.pundits.length, 4, '4 Founding TV pundits seeded');
  for (const t of w.clubs) {
    assert.equal(t.staff.length, 5);
    assert.equal(w.people[t.staff[3].id].origin, 'pro', 'initial team doctors start as pro');
  }
  for (let r = 0; r < 5; r++) {
    const cnt = w.staffPool.filter(id => w.people[id]?.role === r).length;
    assert(cnt >= 3, `role ${r} should have >=3 hireable candidates, got ${cnt}`);
  }

  const oldDoc = w.clubs[0].staff[3];
  const candId = w.staffPool.find(id => w.people[id]?.role === 3 && w.people[id].formerClubs?.length);
  assert(candId, 'expected an ex-club doctor in staffPool');
  const cand = w.people[candId];
  const cashBefore = w.clubs[0].cash;
  const cost = staffHireCost(cand);
  const hireRes = userHireStaff(s, 3, candId);
  assert.equal(hireRes.ok, true, 'userHireStaff should succeed');
  assert.equal(w.clubs[0].cash, cashBefore - cost, 'real cash vault deducted exact staffHireCost');
  assert.equal(w.clubs[0].staff[3].id, candId, 'new doctor installed');
  assert(w.staffPool.includes(oldDoc.id), 'old doctor returned to staffPool');
  assert(w.people[oldDoc.id].formerClubs.includes(0), 'old doctor records former club 0');
  validateDirector(s);
  decode(JSON.stringify(s));

  const fc = cand.formerClubs[0];
  if (fc !== 0) {
    const targetId = w.clubs[fc].shirts.find(id => !isKeeper(w.people[id]));
    const outId = w.clubs[0].shirts.find(id => !isKeeper(w.people[id]));
    const qBoost = preview(s, 'buy', targetId, 0, outId);
    assert(qBoost.staffBoostNote && qBoost.staffBoostNote.includes(cand.name), 'preview should show ex-club staff boost note');
  }

  const asst = w.clubs[0].staff[0];
  const asstLvlBefore = asst.level;
  let upRes = null;
  for (let pts = s.points; pts >= 0; pts -= 5) {
    if (preview(s, 'upgrade', asst.id, pts).reason === '') {
      upRes = request(s, 'upgrade', asst.id, pts);
      break;
    }
  }
  assert(upRes, 'upgrade request submitted');
  if (upRes.ok) {
    assert.equal(w.clubs[0].staff[0].id, asst.id, 'upgrade must keep the same living staff person');
    assert(w.clubs[0].staff[0].level > asstLvlBefore, 'upgrade must increase staff level');
  }
  validateDirector(s);
  console.log('TEST_1_SEED_STAFF_HIRE_OK', JSON.stringify({
    pundits: w.pundits.length,
    staffPool: w.staffPool.length,
    hiredDoc: cand.name,
    oldDocReturned: w.staffPool.includes(oldDoc.id),
    upgradeKeptIdentity: upRes?.ok ? w.clubs[0].staff[0].id === asst.id : 'board-rejected',
  }));
}

// TEST 2: Unlimited Total Prestige vs 10.0 Seasonal Allowance + 3-Season Loyalty + 5 Awards + 11-Man Best XI + Ceremonies
{
  const seed = 654321;
  const rng = seeded(seed + 99);
  let s = null;
  let sawGala = false;
  let sawRecord = false;
  for (let y = 1; y <= 3; y++) {
    s = createSeason(0, y === 1 ? seeded(seed) : seeded(s.world.seed + y * 7381), s, { coach: '林教练', seed, mode: 'random' });
    drainDialogs(s);
    assert(s.allowance <= 100 && s.allowance >= 30, 'seasonal allowance capped at 10.0 (100 tenths)');
    while (currentWeek(s)) {
      const w = currentWeek(s);
      advanceToMatchday(s);
      for (const f of w.games.filter(g => g.away !== null)) playFastFixture(s, w, f, rng);
      drainDialogs(s);
    }
    assert.equal(s.seasonAwards?.length, 5, '5 annual awards generated');
    assert.equal(s.seasonBestXI?.length, 11, '11-player Best XI generated');
    assert.equal(s.seasonBestXI.filter(x => x.posGroup === 0).length, 1, '1 GK in Best XI');
    assert.equal(s.seasonBestXI.filter(x => x.posGroup === 1).length, 4, '4 DEF in Best XI');
    assert.equal(s.seasonBestXI.filter(x => x.posGroup === 2).length, 3, '3 MID in Best XI');
    assert.equal(s.seasonBestXI.filter(x => x.posGroup === 3).length, 3, '3 FWD in Best XI');
    for (const aw of s.seasonAwards) {
      assert(s.world.people[aw.uid]?.honours?.some(h => h.season === y && h.code === aw.code), 'award engraved on player honours');
    }
    for (const xi of s.seasonBestXI) {
      assert(s.world.people[xi.uid]?.honours?.some(h => h.season === y && h.code === 'xi'), 'Best XI engraved on player honours');
    }
    if (s.ceremonies?.some(c => c.kind === 'awards_gala')) {
      sawGala = true;
      cleanHtml(ceremonyModal(s), 'ceremony-modal-gala');
    }
    if (s.ceremonies?.some(c => c.kind === 'record')) sawRecord = true;
    validateWorld(s); validateSeason(s); validateDirector(s); validateLife(s); decode(JSON.stringify(s));
  }
  assert(sawGala, 'annual awards gala ceremony modal triggered');
  assert.equal(s.manager.clubStreak, 3, '3 consecutive seasons at club tracked');
  assert(s.manager.journal.some(j => j.id === 'loyalty'), '3-season loyalty award triggered');

  // Push prestige beyond 10.0 (100 tenths) and confirm save + next-season 10.0 allowance cap work cleanly
  s.manager.prestige = 145;
  decode(JSON.stringify(s));
  const s4 = createSeason(0, seeded(s.world.seed + 4 * 7381), s);
  drainDialogs(s4);
  assert.equal(s4.manager.prestige, 145, 'unlimited total prestige persists above 10.0');
  assert.equal(s4.allowance, 100, 'seasonal usable allowance caps at 10.0 (100 tenths)');
  assert.equal(s4.history.at(-1).bestXI?.length, 11, 'Best XI archived in history');
  const rank = buildJianghuRanking(s4);
  assert.equal(rank.myEntry.fame, 145, 'manager ranked using unlimited total prestige');
  console.log('TEST_2_PRESTIGE_LOYALTY_BESTXI_GALA_OK', JSON.stringify({
    awardsS3: s.seasonAwards.map(a => `${a.label}:${a.name}`),
    bestXICount: s.seasonBestXI.length,
    clubStreak: s.manager.clubStreak,
    prestigeS4: s4.manager.prestige,
    allowanceS4: s4.allowance,
    sawGala,
    sawRecord,
    myRank: rank.myRank,
  }));
}

// TEST 3: No-Barrier 7-Profession Entry (incl. Retrained Doctor), Underdog Comeback, Multi-Career Switching & Pundit Bias
{
  const s = createSeason(0, seeded(887766), null, { coach: '林教练', seed: 887766, mode: 'random' });
  drainDialogs(s);
  const w = s.world;
  const outfield = w.clubs[0].shirts.filter(id => !isKeeper(w.people[id]));

  // Force Path C: Head Coach + farewell youth recommendation
  const pCoach = w.people[outfield[0]];
  pCoach.honours = [{ season: 1, code: 'mvp', label: '年度MVP', club: 0 }];
  link(s, pCoach.id, w.managerId, 30, '师徒情深');
  assert.equal(transitionRetiringPlayer(s, pCoach, 0, 'coach'), 'coach');
  assert(w.coachPool.includes(pCoach.id));
  assert(s.inbox.some(m => m.id === 'farewell-' + pCoach.id));

  // AI promotes from coachPool
  pCoach.fame = 999;
  const pickedBoss = pickNewHeadCoach(s, 1, 'test-promo');
  assert.equal(pickedBoss.id, pCoach.id);

  // Force Path A: TV Pundit with biased commentary
  const pPun = w.people[outfield[1]];
  link(s, pPun.id, w.managerId, 35, '知遇之恩');
  assert.equal(transitionRetiringPlayer(s, pPun, 0, 'pundit'), 'pundit');
  w.pundits = [pPun.id];
  s.weeks[0].games.forEach(g => { if (g.away !== null) g.result = g.home === 0 ? { home: 0, away: 2 } : g.away === 0 ? { home: 2, away: 0 } : { home: 1, away: 0 }; });
  s.buzz = [];
  publishRoundBuzz(s, s.weeks[0], table(s));
  assert(s.buzz.find(b => b.uid === pPun.id)?.tag.includes('力挺'), 'friendly pundit defends coach');
  link(s, pPun.id, w.managerId, -90, '决裂');
  s.buzz = [];
  publishRoundBuzz(s, s.weeks[0], table(s));
  assert(s.buzz.find(b => b.uid === pPun.id)?.tag.includes('犀利'), 'hostile pundit criticizes coach');

  // Force No-Barrier Low-Rated Substitute -> Retrained Doctor (role 3) -> Underdog Comeback!
  const pSub = w.people[outfield[2]];
  pSub.attributes = pSub.attributes.map(() => 4); // ~50 OVR bench player
  pSub.honours = [];
  assert.equal(transitionRetiringPlayer(s, pSub, 0, 'staff3'), 'staff');
  assert.equal(pSub.role, 3, 'ex-player can study sports medicine and become doctor');
  assert(pSub.careerPath.includes('队医'), 'careerPath records 队医');
  pSub.careerAptitude = 10;
  pSub.level = 8;
  evolveJianghuCareers(s);
  assert.equal(pSub.comebackNoted, true, 'underdog substitute triggers 跨界名家 comeback');
  assert(pSub.honours.some(h => h.code === 'comeback'), 'comeback honour engraved');
  assert.equal(w.people[w.managerId].job, 'coach', 'human player stays head coach');

  // Record ceremony modal rendering check
  s.ceremonies = [{ id: 'rec-test', kind: 'record', season: 1, club: 0, recTitle: '队史总射手王', holderUid: outfield[3], holderName: w.people[outfield[3]].name, newVal: '17 球', prevVal: '初代纪录（16 球）', headline: '刷新队史射手榜！' }];
  cleanHtml(ceremonyModal(s), 'ceremony-modal-record');
  console.log('TEST_3_NO_BARRIER_DOCTOR_COMEBACK_OK', JSON.stringify({ coach: pCoach.name, pundit: pPun.name, doctor: pSub.name, doctorPath: pSub.careerPath }));
}

// TEST 4: 12-Season Evolution, Multi-Stage Switching, Pool Bounds & Clean HTML
{
  const seed = 202702;
  const rng = seeded(seed + 77);
  let s = null;
  let totalSwitches = 0;
  for (let y = 1; y <= 12; y++) {
    s = createSeason(0, y === 1 ? seeded(seed) : seeded(s.world.seed + y * 7381), s, { coach: '林教练', seed, mode: 'random' });
    drainDialogs(s);
    while (currentWeek(s)) {
      const w = currentWeek(s);
      advanceToMatchday(s);
      for (const f of w.games.filter(g => g.away !== null)) playFastFixture(s, w, f, rng);
      drainDialogs(s);
    }
    pruneJianghuFigures(s);
    assert(s.world.pundits.length <= 10, 'pundits bounded <= 10');
    assert(s.world.staffPool.length <= 28, 'staffPool bounded <= 28');
    assert(s.world.coachPool.length <= 12, 'coachPool bounded <= 12');
    assert.equal(s.world.people[s.world.managerId].job, 'coach', 'player must remain head coach across 12 seasons');
    validateWorld(s); validateSeason(s); validateDirector(s); validateLife(s); decode(JSON.stringify(s));
  }
  totalSwitches = Object.values(s.world.people).filter(p => (p.careerSwitches || 0) >= 1).length;
  assert(totalSwitches >= 1, 'expected at least 1 secondary cross-profession switch over 12 seasons');
  const baseState = { filter: 0, pos: -1, uid: '', out: '', newsClub: -1, newsKind: 'all', lineupMode: 'auto', youthClub: -1, draftFilter: 0 };
  cleanHtml(office(s, 'boss', 1, '', { ...baseState, jianghuTab: 'all' }), 'boss-all');
  cleanHtml(office(s, 'boss', 1, '', { ...baseState, jianghuTab: 'circle' }), 'boss-circle');
  cleanHtml(office(s, 'boss', 1, '', { ...baseState, jianghuTab: 'mine' }), 'boss-mine');
  cleanHtml(office(s, 'board', 1, '', baseState), 'board');
  cleanHtml(office(s, 'league', 1, '', baseState), 'league');
  cleanHtml(staffPoolModal(s, 3), 'staffPoolModal');
  cleanHtml(inspectPlayer(s, s.world.clubs[0].shirts[0]), 'inspect-player');
  cleanHtml(inspectPlayer(s, s.world.clubs[1].boss), 'inspect-coach');
  cleanHtml(inspectPlayer(s, s.world.pundits[0]), 'inspect-pundit');
  cleanHtml(inspectPlayer(s, s.world.clubs[0].staff[3].id), 'inspect-staff');
  if (s.world.people['legend-0']) cleanHtml(inspectPlayer(s, 'legend-0'), 'inspect-legend');
  console.log('TEST_4_12SEASONS_SWITCH_BOUNDS_OK', JSON.stringify({
    season: s.season,
    pundits: s.world.pundits.length,
    staffPool: s.world.staffPool.length,
    coachPool: s.world.coachPool.length,
    multiSwitchPeople: totalSwitches,
    peopleTotal: Object.keys(s.world.people).length,
    saveBytes: Buffer.byteLength(JSON.stringify(s), 'utf8'),
  }));
}

console.log('JIANGHU_V72_ALL_PASSED');
