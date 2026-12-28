import assert from 'node:assert/strict';
import fs from 'node:fs';
import { execSync } from 'node:child_process';

const _mem = new Map();
globalThis.localStorage ??= {
  getItem: k => _mem.get(k) ?? null,
  setItem: (k, v) => _mem.set(k, String(v)),
  removeItem: k => _mem.delete(k),
  clear: () => _mem.clear(),
};

import { createSeason, currentWeek, recordResult, table, MIGRATED_SAVE } from '../../src/game/competition/season.js';
import { advanceDate, answer, waiting, banById } from '../../src/game/competition/calendar.js';
import { blocked, resolveChapter, response } from '../../src/game/competition/life-game.js';
import { seeded, isKeeper, validateWorld } from '../../src/game/competition/world.js';
import { validateSeason, validateDirector } from '../../src/game/competition/validate.js';
import { decode } from '../../src/game/competition/save.js';
import { office } from '../../src/game/competition/office.js';
import { LEAGUE_BASE_POOL, LEAGUE_MID_POOL, PLAYER_TIER_WAGES, staffWeeklyWage, STAFF_TIER_WAGES } from '../../src/game/competition/economy.js';
import { requestBoardInject } from '../../src/game/competition/deals.js';
import { stepAgendaDay, answerAgendaEvent } from '../../src/game/competition/agenda-engine.js';

const VALID_PLAYER_WAGES = new Set(Object.values(PLAYER_TIER_WAGES));
const VALID_STAFF_WAGES = new Set(Object.values(STAFF_TIER_WAGES));
const ALL_TABS = ['home', 'team', 'tactics', 'market', 'board', 'draft', 'calendar', 'league', 'boss', 'news', 'mail', 'journal', 'save'];
const baseState = () => ({ filter: 0, pos: -1, uid: '', out: '', newsClub: -1, newsKind: 'all', lineupMode: 'auto', youthClub: -1, draftFilter: 0, jianghuTab: 'all', swapPick: '' });

function drainV80(s) {
  let g = 300;
  while ((waiting(s) || blocked(s)) && --g > 0) {
    if (waiting(s)) { const e = waiting(s); assert(answer(s, e.id, e.choices[0][0])); continue; }
    if (s.life.note) { s.life.note = null; continue; }
    if (s.life.stage) { resolveChapter(s, s.life.stage.follow || s.life.stage.id, 0); continue; }
    response(s, s.life.queue[0].id, 0);
  }
}

function playRemainingSeasonV80(s, rand) {
  let guard = 100;
  while (currentWeek(s) && --guard > 0) {
    drainV80(s);
    let w = currentWeek(s);
    if (!w) break;
    while (s.prepared !== w.kind + '-' + w.round) {
      advanceDate(s, table(s));
      drainV80(s);
      w = currentWeek(s);
      if (!w) break;
    }
    if (!w) break;
    for (const f of w.games.filter(g => g.away !== null && !g.result)) {
      const res = { home: Math.floor(rand() * 4), away: Math.floor(rand() * 3), appearances: {}, cards: {} };
      if (w.kind === 'cup' && res.home === res.away) res.penaltyWinner = rand() < 0.5 ? f.home : f.away;
      for (const c of [f.home, f.away]) {
        const t = s.world.clubs[c];
        const avail = t.shirts.filter(u => !banById(s, w.kind, u));
        const gk = avail.find(u => isKeeper(s.world.people[u])) || s.cover.find(x => x.c === c && isKeeper(s.world.people[x.uid]))?.uid;
        res.appearances[c] = Object.fromEntries([gk, ...avail.filter(u => !isKeeper(s.world.people[u]))].filter(Boolean).slice(0, 11).map(u => [u, [0, 0]]));
      }
      assert(recordResult(s, f.id, res));
    }
    drainV80(s);
  }
}

// =========================================================================
// TEST 1: Authentic V6.9 Baseline Saves (mid-S1, end-S1, mid-S2) -> V8.0 RC Migration
// =========================================================================
{
  const tmpDir = '/tmp/v69-baseline-verify-' + process.pid;
  try {
    fs.rmSync(tmpDir, { recursive: true, force: true });
    fs.mkdirSync(tmpDir, { recursive: true });
    execSync(`git archive c22f1af src/ | tar -x -C ${tmpDir}`, { stdio: 'pipe' });

    const v69Season = await import(`${tmpDir}/src/game/competition/season.js`);
    const v69Cal = await import(`${tmpDir}/src/game/competition/calendar.js`);
    const v69Life = await import(`${tmpDir}/src/game/competition/life-game.js`);
    const v69World = await import(`${tmpDir}/src/game/competition/world.js`);

    const drain69 = s => {
      let g = 300;
      while ((v69Cal.waiting(s) || v69Life.blocked(s)) && --g > 0) {
        if (v69Cal.waiting(s)) { const e = v69Cal.waiting(s); v69Cal.answer(s, e.id, e.choices[0][0]); continue; }
        if (s.life.note) { s.life.note = null; continue; }
        if (s.life.stage) { v69Life.resolveChapter(s, s.life.stage.follow || s.life.stage.id, 0); continue; }
        v69Life.response(s, s.life.queue[0].id, 0);
      }
    };
    const playWeek69 = (s, rand) => {
      drain69(s);
      let w = v69Season.currentWeek(s);
      if (!w) return false;
      while (s.prepared !== w.kind + '-' + w.round) {
        v69Cal.advanceDate(s, v69Season.table(s));
        drain69(s);
        w = v69Season.currentWeek(s);
        if (!w) return false;
      }
      for (const f of w.games.filter(g => g.away !== null && !g.result)) {
        const res = { home: Math.floor(rand() * 4), away: Math.floor(rand() * 3), appearances: {}, cards: {} };
        if (w.kind === 'cup' && res.home === res.away) res.penaltyWinner = rand() < 0.5 ? f.home : f.away;
        for (const c of [f.home, f.away]) {
          const t = s.world.clubs[c];
          const avail = t.shirts.filter(u => !v69Cal.banById(s, w.kind, u));
          const gk = avail.find(u => v69World.isKeeper(s.world.people[u])) || s.cover.find(x => x.c === c && v69World.isKeeper(s.world.people[x.uid]))?.uid;
          res.appearances[c] = Object.fromEntries([gk, ...avail.filter(u => !v69World.isKeeper(s.world.people[u]))].filter(Boolean).slice(0, 11).map(u => [u, [0, 0]]));
        }
        v69Season.recordResult(s, f.id, res);
      }
      drain69(s);
      return true;
    };

    const rand69 = v69World.seeded(696969);
    const s69 = v69Season.createSeason(0, rand69, null, { coach: '老林教练', seed: 696969 });
    drain69(s69);
    for (let i = 0; i < 6; i++) playWeek69(s69, rand69);
    const midS1 = { tag: 'V6.9_midS1', raw: JSON.stringify(s69), season: s69.season, club: s69.club, shirts: [...s69.world.clubs[0].shirts], played: v69Season.table(s69)[0].played };

    while (v69Season.currentWeek(s69)) playWeek69(s69, rand69);
    const endS1 = { tag: 'V6.9_endS1', raw: JSON.stringify(s69), season: s69.season, club: s69.club, shirts: [...s69.world.clubs[0].shirts], played: v69Season.table(s69)[0].played };

    const s69_2 = v69Season.createSeason(0, v69World.seeded(696969 + 7381), s69);
    drain69(s69_2);
    for (let i = 0; i < 8; i++) playWeek69(s69_2, rand69);
    const midS2 = { tag: 'V6.9_midS2', raw: JSON.stringify(s69_2), season: s69_2.season, club: s69_2.club, shirts: [...s69_2.world.clubs[0].shirts], historyLen: s69_2.history.length };

    for (const snap of [midS1, endS1, midS2]) {
      const m = decode(snap.raw);
      assert.equal(m[MIGRATED_SAVE], true, `${snap.tag} must flag MIGRATED_SAVE on first load`);
      assert.equal(m.season, snap.season, `${snap.tag} season must be preserved`);
      assert.equal(m.club, snap.club, `${snap.tag} club must be preserved`);
      assert.deepEqual(m.world.clubs[m.club].shirts, snap.shirts, `${snap.tag} 18-man squad preserved`);
      if (snap.historyLen != null) assert.equal(m.history.length, snap.historyLen, `${snap.tag} history preserved`);

      for (const [d, bExp, mExp] of [[0, 160000, 120000], [1, 95000, 55000], [2, 62000, 30000]]) {
        const dClubs = m.world.clubs.filter(t => (t.div ?? 0) === d);
        assert.equal(dClubs.length, 10, `${snap.tag} div ${d} club count`);
        assert.equal(dClubs.reduce((a, t) => a + t.basePool, 0), bExp, `${snap.tag} div ${d} basePool exact sum`);
        assert.equal(dClubs.reduce((a, t) => a + t.midPool, 0), mExp, `${snap.tag} div ${d} midPool exact sum`);
      }
      for (const t of m.world.clubs) {
        assert.equal(t.opCash + t.salesCash, t.cash, `${snap.tag} club ${t.id} vault invariant`);
        for (const uid of t.shirts) assert(VALID_PLAYER_WAGES.has(m.world.contracts[uid].wageK), `${snap.tag} player ${uid} snapped to 3-tier`);
        for (const yid of t.youth) assert.equal(m.world.contracts[yid]?.wageK ?? 0, 0, `${snap.tag} youth ${yid} wage=0`);
        for (const st of t.staff) assert(VALID_STAFF_WAGES.has(staffWeeklyWage(m.world.people[st.id] || st)));
      }
      validateWorld(m);
      validateSeason(m);
      validateDirector(m);

      // Idempotent second decode must NOT re-trigger MIGRATED_SAVE
      const mAgain = decode(JSON.stringify(m));
      assert(!mAgain[MIGRATED_SAVE], `${snap.tag} second decode must be idempotent`);

      // Render ALL 13 routes cleanly with zero NaN/undefined
      for (const tab of ALL_TABS) {
        const html = office(m, tab, 1, m.world.clubs[m.club].shirts[0], baseState());
        assert(!html.includes('NaN') && !html.includes('undefined'), `${snap.tag} route ${tab} rendered NaN/undefined`);
      }

      // Play remaining rounds (if any) and cleanly transition into next season!
      const r80 = seeded(8001 + snap.season * 31);
      playRemainingSeasonV80(m, r80);
      const nextS = createSeason(m.club, seeded(8001 + m.season * 7381), m);
      drainV80(nextS);
      validateWorld(nextS);
      validateSeason(nextS);
      validateDirector(nextS);
    }
    console.log('TEST 1 OK: 3 authentic V6.9 baseline saves (mid-S1, end-S1, mid-S2) migrated, rendered 13/13 routes & crossed cleanly into next V8.0 season');
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

// =========================================================================
// TEST 2: Locker-Room Contract Event Closure with V7.9 3-Tier & wageUnhappy
// =========================================================================
{
  const rand = seeded(8002);
  const s = createSeason(0, rand);
  drainV80(s);
  const t = s.world.clubs[s.club];

  // Mark ALL expiring players as wageUnhappy -> contract opener must NOT trigger easy low-wage offer for them!
  const expiring = t.shirts.filter(id => s.world.contracts[id]?.until === s.season);
  assert(expiring.length > 0, 'need expiring player to test contract event');
  for (const id of expiring) s.world.contracts[id].wageUnhappy = true;
  s.day = 72;
  s.life.usedTopicsYear = {};
  for (let i = 0; i < 30; i++) {
    stepAgendaDay(s.life, s, 72 + (i % 5));
    const ev = s.life.queue.find(q => /^contract:/.test(q.arc || ''));
    if (ev) {
      assert.fail(`wageUnhappy player ${ev.a} must NOT trigger easy locker-room contract renewal`);
    }
    s.life.queue = [];
    s.life.usedTopicsYear = {};
  }

  // Test clean renewal via contract:standard sign_now -> sets signedSeason, clears wageUnhappy, enforces 3-tier!
  const targetId = expiring[0];
  const ct = s.world.contracts[targetId];
  delete ct.wageUnhappy;
  ct.signedSeason = 0;
  ct.wageK = 70;
  const mockEv = {
    id: 9999, day: 72, kind: 'agenda', arc: 'contract:standard', title: '到期前的谈话',
    a: targetId, b: s.world.clubs[s.club].staff[1].id, payload: {},
    lines: [], choices: ['续约'], choiceCodes: ['sign_now'],
  };
  s.life.queue.push(mockEv);
  answerAgendaEvent(s.life, s, mockEv.id, 0);
  assert.equal(ct.until, s.season + 1, 'event sign_now extends until by 1 season');
  assert.equal(ct.signedSeason, s.season, 'event renewal must refresh signedSeason 1-season protection');
  assert(VALID_PLAYER_WAGES.has(ct.wageK), 'event renewal must preserve strict 3-tier wageK');
  assert(!ct.wageUnhappy && !ct.wagePactSeason, 'event renewal must clear wageUnhappy/wagePactSeason');
  console.log('TEST 2 OK: Locker-room contract events exclude wageUnhappy & sync signedSeason + 3-tier fixed wages');
}

// =========================================================================
// TEST 3: V8.0 Copy Unification, HTML Asset Tags & Preview Release Boundary
// =========================================================================
{
  const careerHtml = fs.readFileSync('src/game/competition/career.html', 'utf8');
  const indexHtml = fs.readFileSync('src/game/index.html', 'utf8');
  assert(careerHtml.includes('V8.0') && !careerHtml.includes('6.9'), 'career.html must be updated to V8.0 with no stale 6.9');
  assert(indexHtml.includes('V8.0') && !indexHtml.includes('6.9'), 'index.html must be updated to V8.0 with no stale 6.9');

  const rand = seeded(8003);
  const s = createSeason(0, rand);
  drainV80(s);
  s.points = 30;
  const injRes = requestBoardInject(s, 10);
  assert(injRes.ok && injRes.detail.includes('本季日常余额') && !injRes.detail.includes('进入俱乐部金库'), 'requestBoardInject must use unified V8.0 opCash wording');

  const bossMineHtml = office(s, 'boss', 1, s.world.clubs[s.club].shirts[0], { ...baseState(), jianghuTab: 'mine' });
  assert(!bossMineHtml.includes('攻关额度') && bossMineHtml.includes('应急加拨'), 'boss milestone card must use unified V8.0 prestige wording');
  console.log('TEST 3 OK: V8.0 copy unification & clean HTML script/title verified');
}

console.log('V80_RC_POLISH_ALL_PASSED');
