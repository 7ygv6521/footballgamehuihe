import assert from 'node:assert/strict';
import {
  CLUBS, createSeason, currentWeek, table, allTables, recordResult, cupWinner,
  isSeededCup, cupFinalRound, migrateCareerSave,
} from '../../src/game/competition/season.js';
import {
  advanceDate, waiting, answer, matchDay, banById, availableEnergyById,
} from '../../src/game/competition/calendar.js';
import { blocked, response, resolveChapter } from '../../src/game/competition/life-game.js';
import { decode, verify } from '../../src/game/competition/save.js';
import { seeded, isKeeper, shirtOf } from '../../src/game/competition/world.js';
import { selectXIForFormation } from '../../src/game/competition/club-personas.js';
import { rating, hash, link } from '../../src/game/competition/talent.js';
import { preview } from '../../src/game/competition/deals.js';
import {
  DIV_POOLS, divOfClub, clubsInDiv, myDivOf, fastSimulateMatch,
} from '../../src/game/competition/pyramid.js';
import { MAX_SALES_CARRY } from '../../src/game/competition/economy.js';

function clearDecisions(s) {
  let guard = 0;
  while (guard++ < 120) {
    if (s.ceremonies?.length) s.ceremonies = [];
    if (blocked(s)) {
      if (s.life?.note) { s.life.note = null; continue; }
      if (s.life?.stage) { resolveChapter(s, s.life.stage.id, 0); continue; }
      if (s.life?.queue?.length) { response(s, s.life.queue[0].id, 0); continue; }
    }
    const w = waiting(s);
    if (w) {
      assert.ok(answer(s, w.id, w.choices[0][0]), `failed to answer ${w.id}`);
      continue;
    }
    break;
  }
}

function playFullSeasonFast(s) {
  let guard = 0;
  while (currentWeek(s) && guard++ < 400) {
    clearDecisions(s);
    const w = currentWeek(s);
    if (!w) break;
    if (s.prepared !== `${w.kind}-${w.round}`) {
      advanceDate(s, table(s));
      clearDecisions(s);
      continue;
    }
    for (const f of w.games) {
      if (f.away === null || f.result) continue;
      const res = fastSimulateMatch(s, w, f, {
        selectXIForFormation, isKeeper, shirtOf, banById, availableEnergyById, rating, seeded, hash,
      });
      const ok = recordResult(s, f.id, res);
      assert.equal(ok, true, `recordResult failed for ${f.id} in S${s.season}`);
    }
    clearDecisions(s);
  }
  assert.equal(currentWeek(s), undefined, `Season ${s.season} did not complete`);
}

function assertPyramidPoolsConserved(s, tag) {
  assert.equal(s.world.clubs.length, 30, `${tag}: expected 30 clubs`);
  for (let d = 0; d < 3; d++) {
    const cfg = DIV_POOLS[d];
    const cs = s.world.clubs.filter(t => t.div === d);
    assert.equal(cs.length, 10, `${tag}: div ${d} club count`);
    const baseSum = cs.reduce((a, t) => a + t.basePool, 0);
    const midSum = cs.reduce((a, t) => a + t.midPool, 0);
    assert.equal(baseSum, cfg.base, `${tag}: div ${d} basePool conserved (${baseSum} vs ${cfg.base})`);
    assert.equal(midSum, cfg.mid, `${tag}: div ${d} midPool conserved (${midSum} vs ${cfg.mid})`);
    for (const t of cs) {
      assert.ok(t.cash >= 0 && t.opCash >= 0 && t.salesCash >= 0, `${tag}: non-negative vault for club ${t.id}`);
      assert.equal(t.opCash + t.salesCash, t.cash, `${tag}: opCash + salesCash === cash for club ${t.id}`);
    }
  }
}

console.log('=== 1. 30-Club 3-Division Creation & Pool Conservation ===');
for (const startClub of [0, 10, 20]) {
  const s = createSeason(startClub, seeded(8100 + startClub));
  verify(s);
  assert.equal(s.world.clubs.length, 30);
  assert.equal(myDivOf(s), Math.floor(startClub / 10));
  assert.equal(s.weeks.length, 24);
  assert.equal(isSeededCup(s), true);
  assertPyramidPoolsConserved(s, `S1-club-${startClub}`);
}
// Verify Division strength hierarchy (Div 0 > Div 1 > Div 2)
{
  const s = createSeason(0, seeded(8101));
  const avgStr = d => clubsInDiv(s, d).reduce((a, cid) => a + s.strength[cid], 0) / 10;
  const s0 = avgStr(0), s1 = avgStr(1), s2 = avgStr(2);
  console.log(`  Division avg strength: Div0=${s0.toFixed(1)}, Div1=${s1.toFixed(1)}, Div2=${s2.toFixed(1)}`);
  assert.ok(s0 > s1 + 40 && s1 > s2 + 40, 'Expected clear tiered strength separation Div0 > Div1 > Div2');
  // Div 2 minimum pool > minimum Tier-3 annual payroll (7380)
  const minDiv2Pool = Math.min(...clubsInDiv(s, 2).map(cid => s.world.clubs[cid].basePool + s.world.clubs[cid].midPool));
  assert.ok(minDiv2Pool >= 7600, `Div 2 min pool ${minDiv2Pool} must exceed 7380 min Tier-3 payroll`);
}

console.log('=== 2. 6-Round Seeded FA Cup: Super League Auto-Bye vs Div 2 Playable Q1 ===');
{
  // Super League club (0): after League R1, Cup Q1 auto-resolves silently, currentWeek jumps straight to League R2!
  const s0 = createSeason(0, seeded(8102));
  clearDecisions(s0);
  advanceDate(s0, table(s0));
  clearDecisions(s0);
  const l1 = currentWeek(s0);
  assert.equal(l1.kind, 'league');
  assert.equal(l1.round, 1);
  for (const f of l1.games) {
    const res = fastSimulateMatch(s0, l1, f, {
      selectXIForFormation, isKeeper, shirtOf, banById, availableEnergyById, rating, seeded, hash,
    });
    recordResult(s0, f.id, res);
  }
  const q1 = s0.weeks.find(w => w.kind === 'cup' && w.round === 0);
  assert.equal(q1.games.length, 8);
  assert.ok(q1.games.every(g => g.result), 'Super League Q1 bye round must auto-resolve cleanly');
  const nextW = currentWeek(s0);
  assert.equal(nextW.kind, 'league');
  assert.equal(nextW.round, 2, 'Super League must jump from L1 straight to L2 without dead click on Q1');
  verify(s0);

  // Div 2 club (20): after League R1, currentWeek IS Cup Q1 and includes club 20!
  const s2 = createSeason(20, seeded(8103));
  clearDecisions(s2);
  advanceDate(s2, table(s2));
  clearDecisions(s2);
  const d2l1 = currentWeek(s2);
  for (const f of d2l1.games) {
    const res = fastSimulateMatch(s2, d2l1, f, {
      selectXIForFormation, isKeeper, shirtOf, banById, availableEnergyById, rating, seeded, hash,
    });
    recordResult(s2, f.id, res);
  }
  const d2Next = currentWeek(s2);
  assert.equal(d2Next.kind, 'cup');
  assert.equal(d2Next.round, 0);
  assert.ok(d2Next.games.some(g => g.home === 20 || g.away === 20), 'Div 2 club must play Cup Q1');
  playFullSeasonFast(s2);
  assert.ok(Number.isInteger(cupWinner(s2)), '6-round FA Cup must crown a winner');
  const cupCounts = s2.weeks.filter(w => w.kind === 'cup').map(w => w.games.length);
  assert.deepEqual(cupCounts, [8, 6, 8, 4, 2, 1], 'Exact 6-round seeded cup match counts');
  verify(s2);
}

console.log('=== 3. Cross-Tier Transfer Willingness ===');
{
  const s2 = createSeason(20, seeded(8104)); // Div 2 club
  clearDecisions(s2);
  const myOut = s2.world.clubs[20].shirts.find(uid => !isKeeper(s2.world.people[uid]));
  // Pick a young, unlisted, non-expiring prime Super League outfielder
  const superStar = s2.world.clubs[0].shirts.find(uid => {
    const p = s2.world.people[uid], a = s2.world.contracts[uid];
    return !isKeeper(p) && !s2.world.clubs[0].listed.includes(uid) && a.until > s2.season && (2025 + s2.season - Number(p.born.slice(0, 4))) < 31;
  });
  assert.ok(superStar, 'Found prime Super League target');
  const pvBlocked = preview(s2, 'buy', superStar, 0, myOut, { ignoreWindow: true });
  assert.equal(pvBlocked.willingness.status, 'refuse', 'Div 2 club should be refused by unlisted prime Div 0 player');
  // Now test exception: bond +2 with manager unlocks step-down!
  link(s2, superStar, s2.world.managerId, 50, '深交旧识测试');
  const pvBond = preview(s2, 'buy', superStar, 0, myOut, { ignoreWindow: true });
  assert.notEqual(pvBond.willingness.status, 'refuse', 'Deep bond +2 should allow cross-tier step-down');
  // Test high-to-low poaching: Div 0 club buying Div 2 player
  const s0 = createSeason(0, seeded(8105));
  clearDecisions(s0);
  const d0Out = s0.world.clubs[0].shirts.find(uid => !isKeeper(s0.world.people[uid]));
  const d2Target = s0.world.clubs[20].shirts.find(uid => !isKeeper(s0.world.people[uid]));
  const pvPoach = preview(s0, 'buy', d2Target, 0, d0Out, { ignoreWindow: true });
  assert.equal(pvPoach.willingness.status, 'willing', 'Div 2 player should be eager to step up to Super League');
}

console.log('=== 4. Relegation Core Retention Pacts (Loyal Pay-Cut + Ambitious Listing) & No Firing ===');
{
  const s = createSeason(9, seeded(8106)); // Club 9 (underdog in Div 0)
  clearDecisions(s);
  playFullSeasonFast(s);
  // Guarantee club 9 is relegated to Div 1 to test the exact relegation pact pipeline deterministically
  const mv = s.seasonMovements;
  assert.ok(mv && mv.promotedTo0.length === 2 && mv.relegatedTo1.length === 2 && mv.promotedTo1.length === 2 && mv.relegatedTo2.length === 2);
  if (!mv.relegatedTo1.includes(9)) {
    mv.relegatedTo1[1] = 9;
  }
  // Prepare 1 loyal (+2) Tier-1 core and 1 ambitious Tier-1 core in club 9
  const outfield = s.world.clubs[9].shirts.filter(uid => !isKeeper(s.world.people[uid]));
  const loyalUid = outfield[0], ambUid = outfield[1];
  s.world.contracts[loyalUid].wageK = 150;
  s.world.contracts[loyalUid].tier = 1;
  s.world.contracts[loyalUid].until = s.season + 3;
  link(s, loyalUid, s.world.managerId, 50, '患难忠臣测试');
  s.world.contracts[ambUid].wageK = 150;
  s.world.contracts[ambUid].tier = 1;
  s.world.contracts[ambUid].until = s.season + 3;
  s.world.people[ambUid].aim = 4;

  const s2 = createSeason(9, seeded(8107), s);
  assert.equal(s2.club, 9, 'Relegated coach is NOT fired');
  assert.equal(myDivOf(s2), 1, 'Club 9 moved cleanly to Div 1');
  assertPyramidPoolsConserved(s2, 'S2-after-relegation');
  // Complete draft so promptSeasonSponsor + promptRelegationPacts fires!
  let guard = 0;
  while (s2.draft.active && guard++ < 40) {
    const w = waiting(s2);
    assert.ok(w);
    answer(s2, w.id, w.choices[0][0]);
  }
  const pacts = s2.inbox.filter(m => m.story === 'relegation_pact');
  assert.ok(pacts.length >= 1, 'Relegation pacts triggered in inbox after drop');
  // Resolve sponsor & pacts (choosing first option: accept loyal pay-cut / approve listing)
  const loyalPact = pacts.find(m => m.pactKind === 'loyal_cut');
  const ambPact = pacts.find(m => m.pactKind === 'ambitious_exit');
  clearDecisions(s2);
  if (loyalPact) {
    assert.equal(s2.world.contracts[loyalPact.uid].wageK, 70, 'Loyal Tier-1 core accepted pay-cut to Tier 2 (70)');
    assert.equal(s2.world.contracts[loyalPact.uid].tier, 2);
  }
  if (ambPact) {
    assert.ok(s2.world.clubs[9].listed.includes(ambPact.uid), 'Ambitious core added to transfer-listed market');
  }
  verify(s2);
}

console.log('=== 5. Authentic V8.0 10-Club Mid-Season Save Migration -> V8.1 30-Club Pyramid ===');
{
  // Build a realistic 10-club V8.0 save (22 weeks, legacy4 cup, 5 rounds played)
  const fresh = createSeason(0, seeded(8108));
  const legacy = structuredClone(fresh);
  // Trim back to authentic 10-club V8.0 structure
  legacy.world.clubs = legacy.world.clubs.slice(0, 10);
  for (const t of legacy.world.clubs) delete t.div;
  delete legacy.cupFormat;
  delete legacy.cupSeeds;
  delete legacy.promotedThisSeason;
  delete legacy.relegatedThisSeason;
  delete legacy.seasonMovements;
  // Remove clubs 10..29 people/contracts
  const keepIds = new Set([
    ...legacy.world.clubs.flatMap(t => [t.boss, ...t.shirts, ...(t.youth || []), ...(t.staff || []).map(x => x.id)]),
    ...(legacy.world.free || []),
    ...(legacy.draft?.entrants || []),
    ...(legacy.world.pundits || []),
    ...(legacy.world.staffPool || []),
    ...(legacy.world.coachPool || []),
  ]);
  for (const k of Object.keys(legacy.world.people)) {
    if (!keepIds.has(k)) { delete legacy.world.people[k]; delete legacy.world.contracts[k]; }
  }
  legacy.strength = legacy.strength.slice(0, 10);
  // Build legacy 22-week schedule (18 league + 4 cup with 6 byes in Q0)
  const leagueWeeks = legacy.weeks.filter(w => w.kind === 'league').map(w => {
    const copy = { kind: 'league', round: w.round, games: w.games };
    return copy;
  });
  const legacyWeeks = [];
  const cupAfter = new Map([[2, 0], [6, 1], [12, 2], [18, 3]]);
  const opening = [[0, null], [1, null], [2, null], [3, null], [4, null], [5, null], [6, 7], [8, 9]];
  for (const lw of leagueWeeks) {
    legacyWeeks.push(lw);
    if (cupAfter.has(lw.round)) {
      const cr = cupAfter.get(lw.round);
      legacyWeeks.push({
        kind: 'cup', round: cr,
        games: cr === 0 ? opening.map(([h, a], i) => ({ id: `cup-0-${i}`, home: h, away: a, result: null })) : [],
      });
    }
  }
  legacy.weeks = legacyWeeks;
  assert.equal(legacy.weeks.length, 22);
  assert.equal(legacy.world.clubs.length, 10);

  // Decode & auto-migrate via save.js!
  const migrated = decode(JSON.stringify(legacy));
  assert.equal(migrated.world.clubs.length, 30, 'Migrated save expanded to 30 clubs');
  assert.equal(migrated.cupFormat, 'legacy4', 'In-progress legacy season preserves legacy4 cup');
  assertPyramidPoolsConserved(migrated, 'Migrated-S1');
  // Play out remainder of migrated legacy season
  playFullSeasonFast(migrated);
  assert.ok(migrated.seasonMovements, 'Migrated season produces 3-tier promotion/relegation movements');
  // Advance into Season 2 -> switches automatically to seeded6!
  const migratedS2 = createSeason(migrated.club, seeded(8109), migrated);
  assert.equal(migratedS2.cupFormat, 'seeded6', 'Next season after migration upgrades to 6-round seeded FA Cup');
  assert.equal(migratedS2.weeks.length, 24);
  assertPyramidPoolsConserved(migratedS2, 'Migrated-S2');
  verify(migratedS2);
}

console.log('=== 6. 50-Season 30-Club Zero-Inflation Pyramid Stress Test ===');
{
  let s = createSeason(20, seeded(8110)); // Start from Div 2 grassroots!
  let promotions = 0, relegations = 0, divSeen = new Set([myDivOf(s)]);
  let maxSaveBytes = 0;
  const cashHistory = [];
  for (let yr = 1; yr <= 50; yr++) {
    assertPyramidPoolsConserved(s, `Stress-S${yr}`);
    playFullSeasonFast(s);
    const prevDiv = myDivOf(s);
    const bytes = JSON.stringify(s).length;
    if (bytes > maxSaveBytes) maxSaveBytes = bytes;
    assert.ok(bytes < 4400000, `S${yr} save size ${bytes} exceeded 4.4MB budget!`);
    const avgCash = s.world.clubs.reduce((a, t) => a + t.cash, 0) / 30;
    cashHistory.push(avgCash);
    // Verify zero salesCash cap breaches after fiscal close on S2+
    if (yr > 1) {
      for (const t of s.world.clubs) {
        if (t.lastFiscalClose) {
          assert.ok(t.lastFiscalClose.keptSales <= MAX_SALES_CARRY, `S${yr} club ${t.id} exceeded sales carryover cap`);
        }
      }
    }
    if (yr < 50) {
      s = createSeason(s.club, seeded(8110 + yr * 97), s);
      verify(s);
      const nextDiv = myDivOf(s);
      divSeen.add(nextDiv);
      if (nextDiv < prevDiv) promotions++;
      if (nextDiv > prevDiv) relegations++;
    }
  }
  const earlyAvg = cashHistory.slice(0, 10).reduce((a, b) => a + b, 0) / 10;
  const midAvg = cashHistory.slice(20, 30).reduce((a, b) => a + b, 0) / 10;
  const lateAvg = cashHistory.slice(-10).reduce((a, b) => a + b, 0) / 10;
  const steadyDriftPct = Math.abs(lateAvg - midAvg) / Math.max(1, midAvg) * 100;
  console.log(`  50-Season Stress PASSED! maxSave=${(maxSaveBytes / 1024).toFixed(0)} KB, earlyAvg=${(earlyAvg / 10).toFixed(0)}万, midAvg=${(midAvg / 10).toFixed(0)}万, lateAvg=${(lateAvg / 10).toFixed(0)}万 (steadyDrift=${steadyDriftPct.toFixed(1)}%), userMoves=+${promotions}/-${relegations}, divsVisited=[${[...divSeen].sort().join(',')}]`);
  assert.ok(lateAvg <= earlyAvg * 1.20, `Upward inflation detected: early=${earlyAvg}, late=${lateAvg}`);
  assert.ok(steadyDriftPct < 25, `Steady-state cash drift too high: ${steadyDriftPct.toFixed(1)}%`);
  assert.ok(lateAvg >= 1200, `Unexpected league insolvency collapse: lateAvg=${lateAvg}`);
}

console.log('ALL V8.1 PYRAMID CHECKS PASSED!');
