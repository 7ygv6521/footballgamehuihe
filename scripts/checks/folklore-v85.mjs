// V8.5 Comprehensive Verification & 15-Season Stress Test:
// 1. English-Pyramid Regional Derbies (11 pairs) + Dynamic Event-Driven Era Rivalries
// 2. Club Icon Farewell Match + Permanent Shirt Retirement / Pass-the-Torch
// 3. Ultra-Rare Globally Unique Nicknames (0 at start, <=2/club new grants, 36 titles) + Manager Nicknames + Biographies
// 4. 20-Badge 4-Tier Career Achievement Wall + UI HTML sanity
// 5. Custom Club Creator + 3D Kit Anti-Clash across all 29 opponents + V8.3->V8.5 Migration Idempotency
import assert from 'node:assert/strict';
import { createSeason, currentWeek, recordResult, table, migrateCareerSave, CLUBS } from '../../src/game/competition/season.js';
import { advanceDate, answer, waiting } from '../../src/game/competition/calendar.js';
import { seeded, freeShirtNumber, setShirtNumber, shirtOf, isKeeper, validateWorld } from '../../src/game/competition/world.js';
import { validateSeason, validateDirector } from '../../src/game/competition/validate.js';
import { fastSimulateMatch, divOfClub } from '../../src/game/competition/pyramid.js';
import { selectXIForFormation } from '../../src/game/competition/club-personas.js';
import { banById, availableEnergyById } from '../../src/game/competition/calendar.js';
import { rating, hash, sign, release } from '../../src/game/competition/talent.js';
import { calcMatchXpGain, applyDeterministicBreakthrough } from '../../src/game/competition/progression.js';
import { detectMatchStakes } from '../../src/game/competition/stakes.js';
import {
  CUSTOM_KIT_PRESETS, buildCustomKit, REGIONAL_DERBIES,
  ensureFolkloreState, recordRivalryIncident, getMatchRivalry, evolveRivalriesOffseason,
  planFarewellMatches, settleFarewellMatch, retireShirtNumber, eligibleTorchProteges, passTorchNumber,
  PLAYER_NICKNAME_POOL, MANAGER_NICKNAMES, countClubNicknamedPlayers, tryGrantNickname,
  evaluateManagerNickname, buildBiography, ACHIEVEMENTS, syncAchievements, clubName, MAX_RETIRED_SHIRTS,
} from '../../src/game/competition/folklore.js';
import { resolveMatchKits } from '../../src/game/match3d/kits.js';
import { prepareCareerMatch3D } from '../../src/game/competition/career-bridge.js';
import { office, lobby } from '../../src/game/competition/office.js';
import { ceremonyModal, honours, inspectPlayer } from '../../src/game/competition/studio.js';
import { blocked, response, resolveChapter } from '../../src/game/competition/life-game.js';

function finishInboxAndDraft(s) {
  let guard = 0;
  while (guard++ < 120) {
    if (s.ceremonies?.length) s.ceremonies = [];
    if (blocked(s)) {
      if (s.life?.note) { s.life.note = null; continue; }
      if (s.life?.stage) { resolveChapter(s, s.life.stage.id, 0); continue; }
      if (s.life?.queue?.length) { response(s, s.life.queue[0].id, 0); continue; }
    }
    const m = waiting(s);
    if (m) {
      answer(s, m.id, m.choices[0][0]);
      continue;
    }
    break;
  }
}

function fastPlayMatch(s, w, f) {
  return fastSimulateMatch(s, w, f, {
    selectXIForFormation, isKeeper, shirtOf, banById, availableEnergyById, rating, seeded, hash,
  });
}

function playFullSeason(s) {
  let guard = 0;
  while (currentWeek(s) && guard++ < 400) {
    finishInboxAndDraft(s);
    const w = currentWeek(s);
    if (!w) break;
    if (s.prepared !== w.kind + '-' + w.round) {
      advanceDate(s, table(s));
      finishInboxAndDraft(s);
      continue;
    }
    for (const f of w.games) {
      if (f.away === null || f.result) continue;
      const res = fastPlayMatch(s, w, f);
      const ok = recordResult(s, f.id, res);
      assert.equal(ok, true, `recordResult failed for ${f.id} in S${s.season}`);
    }
    finishInboxAndDraft(s);
  }
  finishInboxAndDraft(s);
  assert.equal(currentWeek(s), undefined, `Season ${s.season} should finish completely`);
}

function hexDist(a, b) {
  const toRgb = h => { const n = parseInt(String(h).replace('#', ''), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const [r1, g1, b1] = toRgb(a), [r2, g2, b2] = toRgb(b);
  const rm = (r1 + r2) * 0.5;
  return Math.sqrt((2 + rm / 256) * (r1 - r2) ** 2 + 4 * (g1 - g2) ** 2 + (2 + (255 - rm) / 256) * (b1 - b2) ** 2);
}

console.log('=== V8.5 Folklore, Farewell, Dynamic Rivalries, Achievements & Custom Club Suite ===');

// ── 1. Static Pool & Achievement Definitions ──
const allNickTitles = Object.values(PLAYER_NICKNAME_POOL).flat();
assert.equal(allNickTitles.length, 36, 'Exact 36 unique player nicknames');
assert.equal(new Set(allNickTitles).size, 36, 'Zero duplicate titles in player nickname pool');
assert.equal(MANAGER_NICKNAMES.length, 8, 'Exact 8 scarce manager nicknames');
assert.equal(REGIONAL_DERBIES.length, 11, 'Exact 11 English-pyramid regional derbies');
assert.equal(ACHIEVEMENTS.length, 20, 'Exact 20 achievements');
for (const tier of ['bronze', 'silver', 'gold', 'legend']) {
  assert.equal(ACHIEVEMENTS.filter(a => a.tier === tier).length, 5, `5 ${tier} achievements`);
}
assert.equal(CUSTOM_KIT_PRESETS.length, 12, '12 custom kit presets');
console.log('✓ 1. Pools & definitions verified (36 nicknames, 8 manager titles, 11 derbies, 20 achievements, 12 presets)');

// ── 2. Custom Club Creation + 3D Kits Anti-Clash Across All 29 Opponents ──
const customKit = buildCustomKit({ name: '星辰联', code: 'STR', presetId: 'crimson_gold' });
assert.equal(customKit.name, '星辰联');
assert.equal(customKit.code, 'STR');
const sCustom = createSeason(20, seeded(85001), null, { coach: '陈指导', seed: 85001, mode: 'tiered', customClub: customKit });
finishInboxAndDraft(sCustom);
assert.equal(clubName(sCustom, 20), '星辰联', 'Custom club name overrides slot 20');
assert.equal(sCustom.world.clubs[20].customKit.code, 'STR');
assert.equal(sCustom.folkloreMeta.startedDiv, 2, 'Started in Div 2 recorded for Grassroots achievement');
// 0 nicknames at start!
const initNickCount = Object.values(sCustom.world.people).filter(p => p?.nickname?.title).length;
assert.equal(initNickCount, 0, 'Strictly 0 player nicknames at career start');
assert.equal(sCustom.manager.nickname, undefined, 'Strictly 0 manager nickname at start');

// Verify 3D kit anti-clash against ALL 29 other clubs (home and away)
for (let opp = 0; opp < 30; opp++) {
  if (opp === 20) continue;
  const [kh1, ka1] = resolveMatchKits(20, opp, [sCustom.world.clubs[20].customKit, null]);
  assert.equal(kh1.code, 'STR', 'Custom 3-letter broadcast code preserved at home');
  assert.ok(hexDist(kh1.shirt, ka1.shirt) >= 195, `Custom home kit vs club ${opp} has clear contrast (${hexDist(kh1.shirt, ka1.shirt).toFixed(0)})`);
  const [kh2, ka2] = resolveMatchKits(opp, 20, [null, sCustom.world.clubs[20].customKit]);
  assert.equal(ka2.code, 'STR', 'Custom 3-letter broadcast code preserved away');
  assert.ok(hexDist(kh2.shirt, ka2.shirt) >= 195, `Custom away kit vs club ${opp} has clear contrast (${hexDist(kh2.shirt, ka2.shirt).toFixed(0)})`);
}

// Verify prepareCareerMatch3D carries custom name, code, and derby badge!
advanceDate(sCustom, table(sCustom));
finishInboxAndDraft(sCustom);
const w1 = currentWeek(sCustom);
const fDerby = { id: 'test-derby', home: 20, away: 28, result: null }; // 海岸德比!
const cfg3d = prepareCareerMatch3D(sCustom, w1, fDerby);
assert.equal(cfg3d.clubNames[0], '星辰联');
assert.equal(cfg3d.kits[0].code, 'STR');
assert.ok(cfg3d.stakesBadge.includes('海岸德比'), `3D match banner should carry derby badge, got: ${cfg3d.stakesBadge}`);
console.log('✓ 2. Custom club creation, 0 initial nicknames, 29/29 3D kit anti-clash & 3D derby banner verified');

// ── 3. English-Pyramid Regional Derbies & Event-Driven Dynamic Rivalry State Machine ──
// Cross-tier dormant derby wakes up when matched (0 海港城 vs 28 港口灯塔 = 老港德比)
const crossDerby = getMatchRivalry(sCustom, 0, 28);
assert.equal(crossDerby.kind, 'regional_derby');
assert.equal(crossDerby.title, '老港德比');
assert.equal(crossDerby.crossTierReunion, true, 'Cross-tier regional derby marks reunion');

// Non-regional pair starts as null (ZERO linear point meter!)
assert.equal(getMatchRivalry(sCustom, 20, 23), null, 'Unrelated pair has no rivalry initially');
// 1st incident -> grudge
recordRivalryIncident(sCustom, 20, 23, 'cup_ko', '足协杯点球淘汰');
assert.equal(sCustom.rivalries['20-23'].stage, 'grudge');
assert.equal(getMatchRivalry(sCustom, 20, 23).kind, 'grudge');
// Same season duplicate kind does NOT inflate
recordRivalryIncident(sCustom, 20, 23, 'cup_ko', '重复测试');
assert.equal(sCustom.rivalries['20-23'].incidents.length, 1, 'Same-season duplicate incident ignored');
// 2nd distinct major incident -> active era rival!
recordRivalryIncident(sCustom, 20, 23, 'title_duel', '冲甲生死战逆转', { major: true });
assert.equal(sCustom.rivalries['20-23'].stage, 'rival');
assert.equal(getMatchRivalry(sCustom, 20, 23).kind, 'era_rival');

// Max 2 active dynamic rivals per club cap!
sCustom.season = 2;
recordRivalryIncident(sCustom, 20, 24, 'poach_star', '强挖核心');
recordRivalryIncident(sCustom, 20, 24, 'title_duel', '冲甲硬仗', { major: true });
assert.equal(sCustom.rivalries['20-24'].stage, 'rival');
sCustom.season = 3;
recordRivalryIncident(sCustom, 20, 25, 'cup_final', '杯赛决赛宿怨', { major: true });
recordRivalryIncident(sCustom, 20, 25, 'press_clash', '发布会硬怼', { major: true });
assert.equal(sCustom.rivalries['20-25'].stage, 'rival');
const activeDynCount = Object.values(sCustom.rivalries).filter(r => (r.a === 20 || r.b === 20) && r.stage === 'rival').length;
assert.equal(activeDynCount, 2, 'Strict cap: max 2 active dynamic rivals per club');
assert.equal(sCustom.rivalries['20-23'].stage, 'grudge', 'Oldest active rival demoted gracefully to grudge');

// Cross-tier dormancy & reunion
sCustom.world.clubs[24].div = 1; // Promoted away from Div 2
evolveRivalriesOffseason(sCustom);
assert.equal(sCustom.rivalries['20-24'].stage, 'dormant', 'Separated era rival becomes dormant');
sCustom.world.clubs[24].div = 2; // Reunited
evolveRivalriesOffseason(sCustom);
assert.equal(sCustom.rivalries['20-24'].stage, 'rival', 'Reunited era rival wakes up');

// Natural fading after 3 peaceful seasons
sCustom.season = 6; // 3+ seasons after last incident (season 2/3)
evolveRivalriesOffseason(sCustom);
assert.equal(sCustom.rivalries['20-24'].stage, 'none', 'Peaceful rival fades naturally after 3 seasons');
assert.equal(sCustom.rivalries['20-25'].stage, 'none', 'Peaceful rival fades naturally after 3 seasons');
console.log('✓ 3. 11 Regional derbies + Dynamic rivalry state machine (grudge -> rival -> dormant -> fade, max 2/club) verified');

// ── 4. Club Icon Farewell Match + Permanent Shirt Retirement + Pass-the-Torch ──
const sFw = createSeason(0, seeded(85002), null, { coach: '高指导', seed: 85002, mode: 'tiered' });
finishInboxAndDraft(sFw);
const t0 = sFw.world.clubs[0];
// Make an outfield veteran retiring this season & qualifying as club icon (>=25 apps)
const vetUid = t0.shirts.find(uid => !isKeeper(sFw.world.people[uid]));
const vet = sFw.world.people[vetUid];
vet.born = '1991-01-01'; // age 35 in S1 -> retiring(sFw, vet) === true!
vet.honours = [{ id: 'champ', label: '联赛冠军', season: 1 }];
const vetNum = shirtOf(sFw, 0, vetUid);
// Also ensure a <=21 outfield youth teammate exists for Pass-the-Torch
const protUid = t0.shirts.find(uid => uid !== vetUid && !isKeeper(sFw.world.people[uid]));
const prot = sFw.world.people[protUid];
prot.born = '2006-01-01'; // age 20 in S1

// Plan farewell at Round 15
const planned = planFarewellMatches(sFw, { kind: 'league', round: 15 });
assert.ok(planned.some(x => x.uid === vetUid), 'Round 15 auto-schedules retiring club icon farewell');
const fwEntry = planned.find(x => x.uid === vetUid);
const fwWeek = sFw.weeks.find(wk => wk.kind === 'league' && wk.round === fwEntry.round);
const fwFix = fwWeek.games.find(g => g.id === fwEntry.fixtureId);
assert.equal(fwFix.home, 0, 'Farewell match is always a home league game');
const fwStakes = detectMatchStakes(sFw, fwWeek, fwFix);
assert.equal(fwStakes.kind, 'farewell', 'Stakes detector prioritizes farewell match');
assert.ok(fwStakes.badge.includes('功勋告别战'));

// Honoring the icon triggers Black-Gold Farewell Ceremony + heat/prestige boost!
const heatBefore = t0.fanHeat;
const presBefore = sFw.manager.prestige;
fwFix.result = { home: 2, away: 0 };
fwFix.lineups = { [0]: [[vetUid, 1, 0, vetNum]], [fwFix.away]: [] };
settleFarewellMatch(sFw, fwWeek, fwFix);
assert.equal(fwEntry.honored, true);
assert.equal(t0.fanHeat, Math.min(100, heatBefore + 4), 'Farewell honored gives +4 fanHeat');
assert.equal(sFw.manager.prestige, presBefore + 2, 'Farewell honored gives +0.2 prestige');
assert.equal(sFw.ceremonies[0]?.kind, 'farewell', 'Farewell black-gold ceremony queued');
const fwHtml = ceremonyModal(sFw);
assert.ok(fwHtml.includes('retireShirt/' + vetUid) && fwHtml.includes('passTorch/' + vetUid), 'Farewell modal renders both Retire Shirt and Pass-the-Torch actions');

// Test Pass-the-Torch on a clone first
const sTorch = structuredClone(sFw);
const elig = eligibleTorchProteges(sTorch, 0, vetUid);
assert.ok(elig.some(p => p.id === protUid), 'Young outfielder <=21 eligible for torch');
const ptRes = passTorchNumber(sTorch, 0, vetUid, protUid);
assert.equal(ptRes.ok, true);
assert.equal(shirtOf(sTorch, 0, protUid), vetNum, 'Protege inherits exact legendary shirt number');
assert.equal(sTorch.world.people[protUid].torchBearer.num, vetNum);
// Verify +35% XP boost next season!
const pWithTorch = sTorch.world.people[protUid];
const pPlain = structuredClone(pWithTorch); delete pPlain.torchBearer;
sTorch.season = 2; // within bonusUntilSeason (1+1=2)
const xpTorch = calcMatchXpGain(sTorch, pWithTorch, 0, { goals: 1, assists: 0, won: true, drawn: false });
const xpPlain = calcMatchXpGain(sTorch, pPlain, 0, { goals: 1, assists: 0, won: true, drawn: false });
assert.ok(xpTorch > xpPlain, `Torch bearer gets +35% XP boost (${xpTorch} > ${xpPlain})`);
applyDeterministicBreakthrough(sTorch, pWithTorch, 0, '测试突破');
assert.equal(sTorch.folkloreMeta.torchBreakCount, 1, 'Torch breakthrough counted for achievement');
syncAchievements(sTorch);
assert.ok(sTorch.achievements.pass_torch && sTorch.achievements.torch_break, 'Pass-the-Torch & Torch-Break achievements unlocked');

// Test Permanent Shirt Retirement on sFw
const retRes = retireShirtNumber(sFw, 0, vetUid, vetNum);
assert.equal(retRes.ok, true);
assert.ok(sFw.world.clubs[0].retiredNumbers[vetNum], 'Shirt recorded in t.retiredNumbers');
// No other player can pick or be assigned the retired number!
assert.equal(setShirtNumber(sFw, 0, protUid, vetNum), false, 'setShirtNumber strictly blocks retired shirt');
assert.notEqual(freeShirtNumber(sFw, 0, vetNum), vetNum, 'freeShirtNumber strictly skips retired shirt');
// Even when veteran retires and a replacement signs into their slot, retired number is NEVER reused!
release(sFw, vet, true);
const freeFill = sFw.world.people[sFw.world.free.find(id => !isKeeper(sFw.world.people[id]))];
sign(sFw, 0, vetUid, freeFill, 20, 2, vetNum);
assert.notEqual(shirtOf(sFw, 0, freeFill.id), vetNum, 'New signing replacing retired legend NEVER gets retired shirt number!');
validateWorld(sFw);
validateDirector(sFw);
syncAchievements(sFw);
assert.ok(sFw.achievements.retire_jersey, 'Retire-Jersey achievement unlocked');

// Test Unhonored healthy veteran triggers -3 fanHeat
const sUnhon = createSeason(0, seeded(85003), null, { coach: '高指导', seed: 85003, mode: 'tiered' });
finishInboxAndDraft(sUnhon);
const v2Uid = sUnhon.world.clubs[0].shirts.find(uid => !isKeeper(sUnhon.world.people[uid]));
sUnhon.world.people[v2Uid].born = '1991-01-01';
sUnhon.world.people[v2Uid].honours = [{ id: 'champ', label: '联赛冠军', season: 1 }];
const pl2 = planFarewellMatches(sUnhon, { kind: 'league', round: 15 });
const fe2 = pl2.find(x => x.uid === v2Uid);
const wk2 = sUnhon.weeks.find(wk => wk.kind === 'league' && wk.round === fe2.round);
const fx2 = wk2.games.find(g => g.id === fe2.fixtureId);
const heat2Before = sUnhon.world.clubs[0].fanHeat;
fx2.result = { home: 1, away: 0 };
fx2.lineups = { [0]: [], [fx2.away]: [] }; // Left unused on bench!
settleFarewellMatch(sUnhon, wk2, fx2);
assert.equal(fe2.honored, false);
assert.equal(sUnhon.world.clubs[0].fanHeat, heat2Before - 3, 'Unhonored healthy icon triggers -3 fanHeat');
assert.equal(sUnhon.ceremonies.length, 0, 'Unhonored icon does NOT trigger farewell ceremony');
console.log('✓ 4. Farewell match (honored vs unhonored), permanent shirt retirement & pass-the-torch (+35% XP) verified');

// ── 5. Strict Scarcity Nickname Cap + Global Uniqueness + Biographies + UI Render Sanity ──
const [u1, u2, u3] = sFw.world.clubs[0].shirts;
const n1 = tryGrantNickname(sFw, 0, u1, 'clutch', '杯赛绝杀');
const n2 = tryGrantNickname(sFw, 0, u2, 'clutch', '德比双响');
const n3 = tryGrantNickname(sFw, 0, u3, 'clutch', '再进一球');
assert.ok(n1 && n2, 'First 2 nicknames granted to club');
assert.notEqual(n1.title, n2.title, 'Globally unique titles');
assert.equal(n3, null, 'STRICT CAP: 3rd nickname in same club blocked (max 2/club)');
assert.equal(countClubNicknamedPlayers(sFw, 0), 2);
// Biography non-empty for player, manager, pundit, staff
const bioPlayer = buildBiography(sFw, u1);
assert.ok(bioPlayer.includes(n1.title), 'Player biography includes earned nickname');
const bioManager = buildBiography(sFw, sFw.world.managerId);
assert.ok(bioManager.length > 20, 'Manager biography composed cleanly');
const lobbyHtml = lobby(1);
assert.ok(lobbyHtml.includes('custom-club-on') && lobbyHtml.includes('kit-swatches'), 'Lobby includes optional custom club builder');
const achHtml = honours(sFw, { jianghuTab: 'achievements' });
assert.ok(achHtml.includes('生涯成就墙') && achHtml.includes('草根登顶') && !achHtml.includes('undefined') && !achHtml.includes('NaN'), 'Achievement wall renders cleanly');
const mineHtml = honours(sFw, { jianghuTab: 'mine' });
assert.ok(mineHtml.includes('永久封存球衣墙') && mineHtml.includes('#' + vetNum) && mineHtml.includes('海湾德比'), 'Honours mine tab renders retired wall & regional derbies');
const inspectHtml = inspectPlayer(sFw, u1);
assert.ok(inspectHtml.includes('江湖传记') && inspectHtml.includes(n1.title), 'Player inspect modal shows biography & nickname');
console.log('✓ 5. Strict <=2/club nickname cap, global uniqueness, biographies & UI HTML sanity verified');

// ── 6. V8.3 -> V8.5 Save Migration Idempotency ──
const legacySave = structuredClone(sFw);
delete legacySave.rivalries;
delete legacySave.farewell;
delete legacySave.achievements;
delete legacySave.folkloreMeta;
delete legacySave.world.usedNicknames;
for (const c of legacySave.world.clubs) delete c.retiredNumbers;
assert.equal(migrateCareerSave(legacySave), true, 'First migration from V8.3 returns true');
assert.equal(migrateCareerSave(legacySave), false, 'Second migration is strictly idempotent (returns false)');
assert.ok(legacySave.rivalries && legacySave.achievements && legacySave.folkloreMeta && legacySave.world.usedNicknames);
console.log('✓ 6. V8.3 -> V8.5 save migration idempotency verified');

// ── 7. 15-SEASON LONG-RUN STRESS TEST (30 Clubs, Scarcity, Uniqueness, Invariants, Retired Shirts) ──
console.log('Running 15-season 30-club folklore stress test...');
let sLong = createSeason(20, seeded(2026085), null, { coach: '长线主帅', seed: 2026085, mode: 'tiered', customClub: buildCustomKit({ name: '银河战舰', code: 'GAL', presetId: 'black_gold' }) });
let retiredDone = false;
let retiredShirtNum = null;
for (let yr = 1; yr <= 15; yr++) {
  playFullSeason(sLong);
  validateWorld(sLong);
  validateSeason(sLong);
  validateDirector(sLong);

  // Retire one jersey in Season 2 to verify it stays permanently untouched across Seasons 3..15!
  if (yr === 2 && !retiredDone) {
    const myT = sLong.world.clubs[sLong.club];
    const targetUid = myT.shirts.find(uid => !isKeeper(sLong.world.people[uid]));
    retiredShirtNum = shirtOf(sLong, sLong.club, targetUid);
    const r = retireShirtNumber(sLong, sLong.club, targetUid, retiredShirtNum);
    assert.equal(r.ok, true);
    retiredDone = true;
  }
  if (retiredDone && yr >= 3) {
    const myT = sLong.world.clubs[sLong.club];
    const holder = myT.shirts.find(uid => shirtOf(sLong, sLong.club, uid) === retiredShirtNum);
    const retOwner = myT.retiredNumbers[retiredShirtNum]?.uid;
    assert.ok(!holder || holder === retOwner, `Season ${yr}: retired shirt #${retiredShirtNum} must NEVER be worn by another player!`);
  }

  // Verify global nickname uniqueness across entire world!
  const seenTitles = new Map();
  for (const p of Object.values(sLong.world.people)) {
    const title = p?.nickname?.title;
    if (!title) continue;
    assert.ok(!seenTitles.has(title), `Season ${yr}: duplicate nickname detected: ${title}`);
    seenTitles.set(title, p.id);
  }
  // Verify custom club name persists across all 15 seasons!
  assert.equal(clubName(sLong, 20), '银河战舰', `Season ${yr}: custom club name persisted`);

  if (yr < 15) {
    sLong = createSeason(sLong.club, seeded(2026085 + yr * 7381), sLong);
  }
}

const totalUsedNicks = Object.keys(sLong.world.usedNicknames || {}).length;
const clubNickCounts = sLong.world.clubs.map(t => countClubNicknamedPlayers(sLong, t.id));
const maxClubNicks = Math.max(...clubNickCounts);
const zeroNickClubs = clubNickCounts.filter(x => x === 0).length;
const achUnlocked = Object.keys(sLong.achievements || {}).length;
const activeRivalsEnd = Object.values(sLong.rivalries || {}).filter(r => r.stage === 'rival' || r.stage === 'dormant').length;
assert.ok(totalUsedNicks >= 1 && totalUsedNicks <= 36, `15-season nicknames scarce & organic: ${totalUsedNicks}/36`);
assert.ok(maxClubNicks <= 4, `Club nickname density stays scarce (max active incl. transfers: ${maxClubNicks})`);
console.log(`✓ 7. 15-season stress test PASSED! (Total unique nicknames minted: ${totalUsedNicks}/36, Clubs with 0 active nicknames: ${zeroNickClubs}/30, Max active/club: ${maxClubNicks}, Achievements unlocked: ${achUnlocked}/20, Dynamic rivalries: ${activeRivalsEnd}, Retired #${retiredShirtNum} protected 13 straight seasons)`);
console.log('ALL V8.5 FOLKLORE CHECKS PASSED!');
