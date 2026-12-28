import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const _mem = new Map();
globalThis.localStorage ??= {
  getItem: k => _mem.get(k) ?? null,
  setItem: (k, v) => _mem.set(k, String(v)),
  removeItem: k => _mem.delete(k),
  clear: () => _mem.clear(),
};

import {
  DEFAULT_AUDIO_MANIFEST,
  getAudioPrefs,
  setAudioPrefs,
  toggleSfx,
  toggleBgm,
  loadAudioManifest,
  playCue,
  syncBgm,
} from '../../src/game/audio/sfx-engine.js';
import { createSeason, table } from '../../src/game/competition/season.js';
import { advanceDate, waiting, answer, syncMatchday } from '../../src/game/competition/calendar.js';
import { blocked, resolveChapter, response } from '../../src/game/competition/life-game.js';
import { seeded } from '../../src/game/competition/world.js';
import { detectMatchStakes } from '../../src/game/competition/stakes.js';
import { publishRoundBuzz } from '../../src/game/competition/jianghu.js';
import { office } from '../../src/game/competition/office.js';
import { configureFixture } from '../../src/game/competition/fixture.js';

function drainDialogs(s) {
  let guard = 200;
  while (waiting(s) || blocked(s)) {
    assert(--guard > 0, 'dialog drain loop');
    if (waiting(s)) {
      const e = waiting(s);
      assert(answer(s, e.id, e.choices[0][0]));
      continue;
    }
    if (s.life.note) { s.life.note = null; continue; }
    if (s.life.stage) { resolveChapter(s, s.life.stage.follow || s.life.stage.id, 0); continue; }
    response(s, s.life.queue[0].id, 0);
  }
}

const baseView = () => ({
  filter: 0, pos: -1, uid: '', out: '', newsClub: -1, newsKind: 'all',
  lineupMode: 'auto', youthClub: -1, draftFilter: 0, jianghuTab: 'all', swapPick: '',
});

// TEST 1: Audio manifest integrity & README drop-in replacement guide
{
  const audioDir = path.resolve('src/game/assets/audio');
  const manifestPath = path.join(audioDir, 'manifest.json');
  const readmePath = path.join(audioDir, 'README.md');
  assert(fs.existsSync(manifestPath), 'missing manifest.json');
  assert(fs.existsSync(readmePath), 'missing README.md');
  const readme = fs.readFileSync(readmePath, 'utf8');
  assert(readme.includes('manifest.json'), 'README.md must explain manifest.json');

  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const expectedKeys = Object.keys(DEFAULT_AUDIO_MANIFEST);
  assert.equal(expectedKeys.length, 14, `expected 14 default cues, got ${expectedKeys.length}`);
  for (const key of expectedKeys) {
    assert(manifest[key] && typeof manifest[key].file === 'string', `manifest missing key ${key}`);
    const full = path.join(audioDir, manifest[key].file);
    assert(fs.existsSync(full), `missing audio file for ${key}: ${full}`);
    const size = fs.statSync(full).size;
    assert(size > 100, `audio file too small for ${key}: ${size} B`);
  }
  console.log('TEST1_MANIFEST_OK', expectedKeys.length, 'cues verified');
}

// TEST 2: Audio preferences persistence & headless no-op safety
{
  globalThis.localStorage.clear();
  assert.deepEqual(getAudioPrefs(), { sfx: true, bgm: false });
  assert.deepEqual(toggleSfx(), { sfx: false, bgm: false });
  assert.deepEqual(JSON.parse(globalThis.localStorage.getItem('football-audio-prefs')), { sfx: false, bgm: false });
  assert.deepEqual(toggleBgm(), { sfx: false, bgm: true });
  assert.deepEqual(getAudioPrefs(), { sfx: false, bgm: true });
  setAudioPrefs({ sfx: true, bgm: false });
  assert.deepEqual(getAudioPrefs(), { sfx: true, bgm: false });

  assert.equal(playCue('goal'), false);
  assert.equal(playCue('whistle_start'), false);
  assert.equal(syncBgm(true), false);
  assert.equal(syncBgm(false), false);
  const loaded = await loadAudioManifest('./assets/audio/');
  assert(loaded && loaded.whistle_start, 'loadAudioManifest should resolve to manifest');
  console.log('TEST2_AUDIO_PREFS_OK');
}

// TEST 3: detectMatchStakes priorities, ordinary null, and zero prescriptive wording
{
  const s = createSeason(0, seeded(20260770), null, { coach: '林教练', seed: 20260770, mode: 'tiered' });
  const forbid = /(推荐|建议|应该|改踢|换下|必胜)/;
  const checkClean = (st, label) => {
    assert(st, `expected stakes for ${label}`);
    for (const txt of [st.badge, st.title, st.subtitle]) {
      assert(!forbid.test(txt || ''), `prescriptive word found in ${label}: ${txt}`);
    }
  };

  // Ordinary early league match -> null
  const wk1 = s.weeks.find(w => w.kind === 'league' && w.round === 1);
  const f1 = wk1.games.find(g => g.home === 0 || g.away === 0);
  assert.equal(detectMatchStakes(s, wk1, f1), null, 'early league match should have no stakes');

  // Cup semi & final (6-round seeded cup: semi=4, final=5)
  const cupSemi = { kind: 'cup', round: 4, games: [{ id: 'c-4-0', home: 0, away: 1, result: null }] };
  const stSemi = detectMatchStakes(s, cupSemi, cupSemi.games[0]);
  checkClean(stSemi, 'cup_semi');
  assert.equal(stSemi.kind, 'cup_semi');
  assert.equal(stSemi.tier, 'flame');
  assert.equal(stSemi.trophyPossible, false);

  const cupFinal = { kind: 'cup', round: 5, games: [{ id: 'c-5-0', home: 0, away: 2, result: null }] };
  const stFinal = detectMatchStakes(s, cupFinal, cupFinal.games[0]);
  checkClean(stFinal, 'cup_final');
  assert.equal(stFinal.kind, 'cup_final');
  assert.equal(stFinal.tier, 'gold');
  assert.equal(stFinal.trophyPossible, true);

  // League top_clash (round 12, club 0 and club 1 tied near top)
  const cloneTop = structuredClone(s);
  const leagueWks = cloneTop.weeks.filter(w => w.kind === 'league');
  for (let i = 0; i < 11; i++) {
    for (const g of leagueWks[i].games) {
      if (g.home === 0 || g.away === 0) g.result = g.home === 0 ? { home: 2, away: 0 } : { home: 0, away: 2 };
      else if (g.home === 1 || g.away === 1) g.result = g.home === 1 ? { home: 2, away: 1 } : { home: 1, away: 2 };
      else g.result = { home: 0, away: 1 };
    }
  }
  const wk12 = { kind: 'league', round: 12, games: [{ id: 'l-12-0', home: 0, away: 1, result: null }] };
  const stClash = detectMatchStakes(cloneTop, wk12, wk12.games[0]);
  checkClean(stClash, 'top_clash');
  assert.equal(stClash.kind, 'top_clash');
  assert.equal(stClash.tier, 'flame');

  // League title_clinch (round 17, club 0 dominating -> win clinches)
  const cloneClinch = structuredClone(s);
  const cWks = cloneClinch.weeks.filter(w => w.kind === 'league');
  for (let i = 0; i < 16; i++) {
    for (const g of cWks[i].games) {
      if (g.home === 0 || g.away === 0) g.result = g.home === 0 ? { home: 3, away: 0 } : { home: 0, away: 3 };
      else g.result = { home: 1, away: 1 };
    }
  }
  const wk17 = { kind: 'league', round: 17, games: [{ id: 'l-17-0', home: 0, away: 2, result: null }] };
  const stClinch = detectMatchStakes(cloneClinch, wk17, wk17.games[0]);
  checkClean(stClinch, 'title_clinch');
  assert.equal(stClinch.kind, 'title_clinch');
  assert.equal(stClinch.tier, 'gold');
  assert.equal(stClinch.trophyPossible, true);

  // League sprint_top (round 16, #3 vs #4)
  const cloneSprint = structuredClone(s);
  const sWks = cloneSprint.weeks.filter(w => w.kind === 'league');
  for (let i = 0; i < 15; i++) {
    for (const g of sWks[i].games) {
      if (g.away === null) continue;
      // Clubs 1 & 2 dominate, clubs 0 & 3 sit 3rd & 4th
      const scoreOf = c => (c === 1 || c === 2 ? 3 : c === 0 || c === 3 ? 2 : 0);
      const hs = scoreOf(g.home), as = scoreOf(g.away);
      if (hs > as) g.result = { home: 2, away: 0 };
      else if (as > hs) g.result = { home: 0, away: 2 };
      else g.result = { home: 1, away: 1 };
    }
  }
  const wk16 = { kind: 'league', round: 16, games: [{ id: 'l-16-0', home: 0, away: 3, result: null }] };
  const stSprint = detectMatchStakes(cloneSprint, wk16, wk16.games[0]);
  checkClean(stSprint, 'sprint_top');
  assert.equal(stSprint.kind, 'sprint_top');

  // Reunion (former player in opponent squad)
  const cloneReu = structuredClone(s);
  const oppPlayer = cloneReu.world.clubs[1].shirts[0];
  cloneReu.life = cloneReu.life || {};
  cloneReu.life.everCoached = [oppPlayer];
  const wk1Reu = cloneReu.weeks.find(w => w.kind === 'league' && w.round === 1);
  const fReu = { id: 'l-1-reu', home: 0, away: 1, result: null };
  const stReu = detectMatchStakes(cloneReu, wk1Reu, fReu);
  checkClean(stReu, 'reunion');
  assert.equal(stReu.kind, 'reunion');
  assert.equal(stReu.tier, 'sky');
  console.log('TEST3_STAKES_OK', [stSemi.kind, stFinal.kind, stClash.kind, stClinch.kind, stSprint.kind, stReu.kind].join(','));
}

// TEST 4: Tailored post-match Jianghu headlines
{
  const s = createSeason(0, seeded(20260771), null, { coach: '林教练', seed: 20260771, mode: 'tiered' });
  s.life = { rep: { youth: 0, kind: 0, trust: 0, bold: 0 }, everCoached: [] };
  const cfWeek = { kind: 'cup', round: 5, day: 120, games: [{ id: 'cf-5-0', home: 0, away: 1, result: { home: 2, away: 1 } }] };
  publishRoundBuzz(s, cfWeek, table(s));
  assert(s.buzz?.some(b => b.text.includes('杯赛捧杯') || b.text.includes('杯赛决赛')), 'expected cup final headline');

  // Top clash headline
  const s2 = createSeason(0, seeded(20260772), null, { coach: '林教练', seed: 20260772, mode: 'tiered' });
  s2.life = { rep: { youth: 0, kind: 0, trust: 0, bold: 0 }, everCoached: [] };
  const lWks = s2.weeks.filter(w => w.kind === 'league');
  for (let i = 0; i < 11; i++) {
    for (const g of lWks[i].games) {
      if (g.home === 0 || g.away === 0) g.result = g.home === 0 ? { home: 2, away: 0 } : { home: 0, away: 2 };
      else if (g.home === 1 || g.away === 1) g.result = g.home === 1 ? { home: 2, away: 1 } : { home: 1, away: 2 };
      else g.result = { home: 0, away: 1 };
    }
  }
  const clashWk = { kind: 'league', round: 12, day: 90, games: [{ id: 'l-12-clash', home: 0, away: 1, result: { home: 1, away: 1 } }] };
  publishRoundBuzz(s2, clashWk, table(s2));
  assert(s2.buzz?.some(b => b.text.includes('榜首天王山')), 'expected top clash headline');
  console.log('TEST4_HEADLINES_OK');
}

// TEST 5: office() War Room stakes + aside-audio + configureFixture matchStakes
{
  const s = createSeason(0, seeded(20260773), null, { coach: '林教练', seed: 20260773, mode: 'tiered' });
  drainDialogs(s);
  while (!advanceDate(s, table(s))) drainDialogs(s);
  const w = s.weeks.find(wk => !wk.games.every(g => g.away === null || g.result));
  // Promote current week to a Cup Final for ceremonial rendering & fixture verification
  w.kind = 'cup';
  w.round = 5;
  const myGame = w.games.find(g => g.home === 0 || g.away === 0);
  assert(myGame, 'human fixture should exist');
  s.prepared = w.kind + '-' + w.round;
  syncMatchday(s, w);

  const html = office(s, 'home', 1, s.world.clubs[0].shirts[0], baseView());
  assert(html.includes('warroom-head stakes-gold'), 'missing warroom-head stakes-gold');
  assert(html.includes('warroom-stakes-badge gold'), 'missing warroom-stakes-badge gold');
  assert(html.includes('🏆 杯赛决赛') || html.includes('🏆 足协杯决赛'), 'missing cup final badge text');
  assert(html.includes('stakes-sub'), 'missing stakes-sub');
  assert(html.includes('class="aside-audio" data-do="toggleSfx"'), 'missing aside-audio toggle');

  const coaching = { familiarity: [0, 0], discipline: [0, 0] };
  const stubGame = {
    state: { teamNames: ['', ''], formationIndex: 0, coachOrders: ['balanced', 'balanced'], focusLane: ['center', 'center'] },
    teams: [Array.from({ length: 11 }, (_, i) => ({ num: i + 1, role: i === 0 ? '门将' : '球员', x: 10, y: 10, tx: 10, ty: 10 })),
            Array.from({ length: 11 }, (_, i) => ({ num: i + 1, role: i === 0 ? '门将' : '球员', x: 10, y: 10, tx: 10, ty: 10 }))],
    benches: [Array.from({ length: 7 }, (_, i) => ({ num: 12 + i, role: '替补', onBench: true })),
              Array.from({ length: 7 }, (_, i) => ({ num: 12 + i, role: '替补', onBench: true }))],
    createBenchSlot: (side, i) => ({ side, num: 12 + i, role: '替补', onBench: true }),
    applyFormation: () => {},
    setPossession: () => {},
    setOrder: () => {},
    setLane: () => {},
    setMorale: () => {},
    setObjective: () => {},
    setPreference: () => {},
    v446Coaching: () => coaching,
    v446QueueCoaching: () => {},
    v424QueueChemistry: () => {},
  };
  configureFixture(stubGame, s, w, myGame, seeded(77));
  assert.equal(stubGame.state.matchStakes?.kind, 'cup_final');
  assert.equal(stubGame.state.matchStakes?.trophyPossible, true);
  console.log('TEST5_OFFICE_AND_FIXTURE_OK');
}

console.log('ATMOSPHERE_V77_ALL_PASSED');
