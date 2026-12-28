import assert from 'node:assert/strict';

const _mem = new Map();
globalThis.localStorage ??= {
  getItem: k => _mem.get(k) ?? null,
  setItem: (k, v) => _mem.set(k, String(v)),
  removeItem: k => _mem.delete(k),
  clear: () => _mem.clear(),
};

import { createSeason, table, currentWeek, recordResult } from '../../src/game/competition/season.js';
import { advanceDate, waiting, answer, banById } from '../../src/game/competition/calendar.js';
import { blocked, resolveChapter, response } from '../../src/game/competition/life-game.js';
import { seeded, validateWorld, isKeeper } from '../../src/game/competition/world.js';
import { validateSeason, validateDirector } from '../../src/game/competition/validate.js';
import { decode } from '../../src/game/competition/save.js';
import {
  LEAGUE_BASE_POOL,
  LEAGUE_MID_POOL,
  LEAGUE_TOTAL_POOL,
  MIN_MID_SHARE,
  MAX_MID_SHARE,
  MAX_SALES_CARRY,
  PLAYER_TIER_WAGES,
  STAFF_TIER_WAGES,
  allocateMidPool,
  clubCash,
  clubOpCash,
  clubSalesCash,
  spendableCash,
  creditClubCash,
  creditTransferSales,
  spendClubCash,
  staffWeeklyWage,
  playerTierWage,
  playerTargetTier,
  buyoutCost,
  contractRemainingRounds,
  summarizeLedger,
  syncClubEconomyFields,
} from '../../src/game/competition/economy.js';
import {
  marketOpen,
  preview,
  request,
  findWageAskCandidate,
  promptWageAsk,
} from '../../src/game/competition/deals.js';
import { club, setFocusTraining, pair, bond } from '../../src/game/competition/talent.js';
import { stay } from '../../src/game/competition/people.js';
import { office } from '../../src/game/competition/office.js';
import { petition, board, marketView } from '../../src/game/competition/studio.js';
import { clubIdentityCard } from '../../src/game/competition/prematch.js';

const VALID_PLAYER_WAGES = new Set(Object.values(PLAYER_TIER_WAGES));
const VALID_STAFF_WAGES = new Set(Object.values(STAFF_TIER_WAGES));
const MIN_MID = Math.round(LEAGUE_MID_POOL * MIN_MID_SHARE);
const MAX_MID = Math.round(LEAGUE_MID_POOL * MAX_MID_SHARE);

function drainDialogs(s) {
  let guard = 300;
  while (waiting(s) || blocked(s)) {
    assert(--guard > 0, 'dialog drain guard exceeded');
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

function playOneWeek(s, rand) {
  drainDialogs(s);
  let w = currentWeek(s);
  if (!w) return false;
  let guard = 40;
  while (s.prepared !== w.kind + '-' + w.round) {
    assert(--guard > 0, 'prepare matchday guard');
    advanceDate(s, table(s));
    drainDialogs(s);
    w = currentWeek(s);
    if (!w) return false;
  }
  for (const f of w.games.filter(g => g.away !== null && !g.result)) {
    const hGoals = Math.floor(rand() * 4);
    const aGoals = Math.floor(rand() * 3);
    const result = { home: hGoals, away: aGoals, appearances: {}, cards: {} };
    if (w.kind === 'cup' && result.home === result.away) result.penaltyWinner = rand() < 0.5 ? f.home : f.away;
    for (const c of [f.home, f.away]) {
      const t = s.world.clubs[c];
      const avail = t.shirts.filter(uid => !banById(s, w.kind, uid));
      const gk = avail.find(uid => isKeeper(s.world.people[uid])) || s.cover.find(x => x.c === c && isKeeper(s.world.people[x.uid]))?.uid;
      const out = avail.filter(uid => !isKeeper(s.world.people[uid]));
      const coverOut = s.cover.filter(x => x.c === c && !isKeeper(s.world.people[x.uid])).map(x => x.uid);
      const xi = [gk, ...out, ...coverOut].filter(Boolean).slice(0, 11);
      result.appearances[c] = Object.fromEntries(xi.map(uid => [uid, [0, 0]]));
    }
    assert(recordResult(s, f.id, result), 'recordResult failed for ' + f.id);
  }
  drainDialogs(s);
  return true;
}

function finishSeason(s, rand) {
  let guard = 80;
  while (currentWeek(s)) {
    assert(--guard > 0, 'season loop guard');
    playOneWeek(s, rand);
  }
  drainDialogs(s);
}

function assertPoolInvariants(s, label) {
  const clubs = s.world.clubs;
  const divSpecs = clubs.length > 10
    ? [[0, 160000, 120000, 4800, 21600], [1, 95000, 55000, 2750, 9350], [2, 62000, 30000, 1800, 4500]]
    : [[0, LEAGUE_BASE_POOL, LEAGUE_MID_POOL, MIN_MID, MAX_MID]];
  for (const [d, bExp, mExp, loM, hiM] of divSpecs) {
    const dc = clubs.filter(t => (t.div ?? 0) === d);
    const sumBase = dc.reduce((a, t) => a + t.basePool, 0);
    const sumMid = dc.reduce((a, t) => a + t.midPool, 0);
    assert.equal(sumBase, bExp, `${label} div${d}: basePool sum ${sumBase} !== ${bExp}`);
    assert.equal(sumMid, mExp, `${label} div${d}: midPool sum ${sumMid} !== ${mExp}`);
    assert.equal(sumBase + sumMid, bExp + mExp, `${label} div${d}: totalPool !== ${bExp + mExp}`);
    for (const t of dc) {
      assert(t.midPool >= loM && t.midPool <= hiM, `${label} div${d}: club ${t.id} midPool ${t.midPool} out of [${loM}, ${hiM}]`);
    }
  }
  for (const t of clubs) {
    assert(t.opCash >= 0 && t.salesCash >= 0, `${label}: club ${t.id} negative bucket op=${t.opCash} sales=${t.salesCash}`);
    assert.equal(t.cash, t.opCash + t.salesCash, `${label}: club ${t.id} cash !== opCash + salesCash`);
    assert.equal(t.balance, t.cash, `${label}: club ${t.id} balance !== cash`);
    for (const uid of t.shirts) {
      const ct = s.world.contracts[uid];
      assert(VALID_PLAYER_WAGES.has(ct.wageK), `${label}: club ${t.id} player ${uid} invalid wageK=${ct.wageK}`);
    }
    for (const m of t.staff) {
      const sw = staffWeeklyWage(s.world.people[m.id] || m);
      assert(VALID_STAFF_WAGES.has(sw), `${label}: club ${t.id} staff ${m.id} invalid wage=${sw}`);
    }
    for (const yid of (t.youth || [])) {
      const yct = s.world.contracts[yid];
      assert.equal(yct?.wageK ?? 0, 0, `${label}: youth player ${yid} must have 0 wage (got ${yct?.wageK})`);
      assert.equal(yct?.club ?? null, null, `${label}: youth player ${yid} must not occupy first-team contract`);
    }
  }
}

// =========================================================================
// TEST 1: Fixed Commercial Pool Invariants (All 3 Modes + Water-Filling Edge Cases)
// =========================================================================
{
  const skewed = allocateMidPool([5000, 1, 1, 1, 1, 1, 1, 1, 1, 1]);
  assert.equal(skewed.reduce((a, b) => a + b, 0), LEAGUE_MID_POOL, 'skewed allocateMidPool must sum strictly to 120,000');
  assert.equal(skewed[0], MAX_MID, 'top club must clamp at 18% cap (21,600)');
  assert(skewed.every(x => x >= MIN_MID && x <= MAX_MID), 'all clubs must stay inside [4%, 18%]');

  const equal = allocateMidPool(Array(10).fill(100));
  assert.equal(equal.reduce((a, b) => a + b, 0), LEAGUE_MID_POOL);
  assert(equal.every(x => x === 12000), 'equal weights must split evenly to 12,000 each');

  for (const mode of ['tiered', 'random', 'classic']) {
    const rand = seeded(7901 + mode.length * 13);
    const s = createSeason(0, rand, null, { coach: '林教练', seed: 7901, mode });
    drainDialogs(s);
    assertPoolInvariants(s, `mode=${mode} open`);
    finishSeason(s, rand);
    assertPoolInvariants(s, `mode=${mode} end`);
    for (const t of s.world.clubs) {
      assert.equal(t.basePaid, t.basePool, `mode=${mode} club ${t.id} basePaid must exactly match basePool at R18`);
      assert.equal(t.midPaid, t.midPool, `mode=${mode} club ${t.id} midPaid must exactly match midPool at R18`);
    }
  }
  console.log('TEST 1 OK: Fixed 28,000万 commercial pool exact conservation across tiered/random/classic & R18 close');
}

// =========================================================================
// TEST 2: Non-Carryover opCash Closeout + 2,500万 Capped salesCash Carryover
// =========================================================================
{
  const rand = seeded(7902);
  const s = createSeason(0, rand);
  drainDialogs(s);
  finishSeason(s, rand);

  const c0 = s.world.clubs[0];
  const c1 = s.world.clubs[1];
  c0.opCash = 9200;
  c0.salesCash = 32000; // exceeds 25,000 cap by 7,000!
  syncClubEconomyFields(s, 0);
  c1.opCash = 5400;
  c1.salesCash = 12300; // below cap
  syncClubEconomyFields(s, 1);

  const s2 = createSeason(0, seeded(7903), s);
  const n0 = s2.world.clubs[0];
  const n1 = s2.world.clubs[1];

  assert.equal(n0.lastFiscalClose.clearedOp, 9200, 'Club 0 unspent opCash must clear cleanly');
  assert.equal(n0.lastFiscalClose.keptSales, MAX_SALES_CARRY, 'Club 0 salesCash carryover must cap strictly at 25,000');
  assert.equal(n0.lastFiscalClose.excessSales, 7000, 'Club 0 excess salesCash must return to shareholders');
  assert.equal(n0.salesCash, MAX_SALES_CARRY, 'Club 0 starts Season 2 with exact 25,000 salesCash');
  assert.equal(n0.opCash, n0.basePaid + n0.midPaid, 'Club 0 opening opCash must come ONLY from new season fixed pool advance');

  assert.equal(n1.lastFiscalClose.clearedOp, 5400, 'Club 1 unspent opCash must clear cleanly');
  assert.equal(n1.lastFiscalClose.keptSales, 12300, 'Club 1 salesCash below cap carries over 100%');
  assert.equal(n1.lastFiscalClose.excessSales, 0);
  assert.equal(n1.salesCash, 12300);

  assertPoolInvariants(s2, 'S2 post-closeout');
  console.log('TEST 2 OK: Fiscal closeout clears 100% opCash & caps salesCash carryover at exactly 2,500万');
}

// =========================================================================
// TEST 3: Anti-Laundering Spending Priority (Discretionary -> salesCash FIRST, Payroll -> opCash FIRST)
// =========================================================================
{
  const rand = seeded(7904);
  const s = createSeason(0, rand);
  drainDialogs(s);
  const me = club(s);

  me.opCash = 16000;
  me.salesCash = 3000;
  syncClubEconomyFields(s, s.club);

  // Focus training (1600) MUST drain salesCash FIRST!
  const focusRes = setFocusTraining(s, me.shirts[2]);
  assert(focusRes.ok, `focus training failed: ${focusRes.reason}`);
  assert.equal(me.salesCash, 1400, 'discretionary spending must drain salesCash FIRST (3000 -> 1400)');
  assert.equal(me.opCash, 16000, 'opCash must remain untouched while salesCash covers discretionary spend');

  // Mandatory payroll (1000) MUST drain opCash FIRST!
  const payRes = spendClubCash(s, s.club, 'wage_player', '测试周薪', 1000, { preferOp: true });
  assert(payRes.ok);
  assert.equal(payRes.fromOp, 1000, 'mandatory payroll must drain opCash FIRST');
  assert.equal(payRes.fromSales, 0);
  assert.equal(me.opCash, 15000);
  assert.equal(me.salesCash, 1400);

  // Transfer buy crossing salesCash boundary -> drains remaining 1400 salesCash + excess from opCash, seller gets salesCash!
  creditClubCash(s, s.club, 'inject', '测试日常加拨', 6000); // opCash=21000, salesCash=1400
  let target = null, sellerClub = -1, outP = null;
  for (let c = 1; c < 10 && !target; c++) {
    for (const uid of s.world.clubs[c].shirts) {
      const p = s.world.people[uid];
      if (!p || isKeeper(p)) continue;
      const outCand = me.shirts.map(x => s.world.people[x]).find(x => x && !isKeeper(x));
      const pv = preview(s, 'buy', uid, 0, outCand.id);
      if (!pv.reason && pv.fee > 1400) {
        target = p; sellerClub = c; outP = outCand; break;
      }
    }
  }
  assert(target && outP, 'need a valid rival target costing > 1400 to test split-bucket buy');
  const sellerSalesBefore = clubSalesCash(s, sellerClub);
  const sellerOpBefore = clubOpCash(s, sellerClub);
  const pv = preview(s, 'buy', target.id, 0, outP.id);
  const reqRes = request(s, 'buy', target.id, 0, outP.id);
  assert(reqRes?.ok, 'transfer buy should succeed');
  assert.equal(clubSalesCash(s, s.club), 0, 'buyer salesCash must be drained to 0 before opCash');
  assert.equal(clubSalesCash(s, sellerClub), sellerSalesBefore + pv.fee, 'seller MUST receive exact transfer fee in salesCash');
  assert.equal(clubOpCash(s, sellerClub), sellerOpBefore, 'seller opCash must NOT receive transfer fee');
  assert(VALID_PLAYER_WAGES.has(s.world.contracts[target.id].wageK), 'signed player must have exact 3-tier fixed wage');

  console.log('TEST 3 OK: Spending priority (salesCash first for discretionary, opCash first for payroll) & seller salesCash credit verified');
}

// =========================================================================
// TEST 4: Restrained Star Wage-Tier Ambition (wage_ask Protection, Trigger & 3 Choices)
// =========================================================================
{
  const rand = seeded(7905);
  const s = createSeason(0, rand);
  drainDialogs(s);
  s.season = 3; // simulate mid-career so signedSeason protection can be tested cleanly

  const me = club(s);
  const p = me.shirts.map(id => s.world.people[id]).find(x => x && !isKeeper(x));
  const ct = s.world.contracts[p.id];

  // Case A: 1-season protection blocks wage_ask even if severely underpaid
  p.attributes = [9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 4]; // rating >= 84 -> Tier 1
  p.aim = 2;
  ct.tier = 3; ct.wageK = 20; ct.until = 5; ct.signedSeason = 3; // signed THIS season -> protected!
  assert.equal(findWageAskCandidate(s), null, '1-season signedSeason protection must prevent wage_ask');

  // Case B: Mild Tier 3 -> Tier 2 jump does NOT trigger mid-contract wage_ask
  p.attributes = [7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 4]; // rating ~70 -> Tier 2 (mild!)
  ct.signedSeason = 1; // older contract, no protection
  assert.equal(findWageAskCandidate(s), null, 'minor Tier 3 -> Tier 2 bump must NOT trigger mid-contract wage_ask');

  // Case C: Severe 2-tier underpay (Tier 3 playing at Tier 1) DOES trigger!
  p.attributes = [9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 4]; // Tier 1 superstar on Tier 3 wage!
  ct.signedSeason = 1;
  const cand = findWageAskCandidate(s);
  assert(cand && cand.uid === p.id && cand.wantTier === 1, 'severe Tier-3->Tier-1 underpay must trigger wage_ask');

  // Sub-case 4a: 'hold' marks wageUnhappy & slashes stay() chance by ~45% & unlocks immediate renewal!
  const stayBefore = stay(s, p, s.club).chance;
  const mailHoldId = promptWageAsk(s, 'winter');
  assert(mailHoldId && s.inbox.some(m => m.id === mailHoldId && m.story === 'wage_ask'));
  assert(answer(s, mailHoldId, 'hold'));
  assert.equal(ct.wageUnhappy, true, 'hold choice must mark wageUnhappy=true');
  const stayAfter = stay(s, p, s.club).chance;
  assert(stayAfter < stayBefore - 0.25, `wageUnhappy must sharply reduce stay chance (${stayBefore} -> ${stayAfter})`);
  const pvRenewUnhappy = preview(s, 'keep', p.id, 0);
  assert(!pvRenewUnhappy.reason || !pvRenewUnhappy.reason.includes('无需急于续约'), 'wageUnhappy player must be immediately renewable even with 2+ seasons left');

  // Sub-case 4b: 'soothe' succeeds when bond >= +1 (locks low wage for season without unhappy!)
  delete ct.wageUnhappy;
  delete ct.wageAskSeason;
  delete ct.wagePactSeason;
  s.world.bonds[pair(p.id, s.world.managerId)] = 85; // +2 bond
  const mailSootheId = promptWageAsk(s, 'soothe_test');
  assert(mailSootheId);
  assert(answer(s, mailSootheId, 'soothe'));
  assert(!ct.wageUnhappy, 'successful soothe with strong bond keeps player calm at current wage');
  assert.equal(ct.wageK, 20, 'soothe preserves low contract wage for rest of season');
  assert.equal(ct.wagePactSeason, s.season, 'soothe sets wagePactSeason for rest of season');

  // Sub-case 4c: 'upgrade' immediately upgrades tier to Tier 1 (150), +2 seasons, clears wageUnhappy!
  delete ct.wageAskSeason;
  delete ct.wagePactSeason;
  ct.wageUnhappy = true;
  creditClubCash(s, s.club, 'inject', '发薪测试预留', 5000);
  const mailUpId = promptWageAsk(s, 'upgrade_test');
  assert(mailUpId);
  assert(answer(s, mailUpId, 'upgrade'));
  assert.equal(ct.tier, 1, 'upgrade choice must promote contract to wantTier (1)');
  assert.equal(ct.wageK, 150, 'upgrade choice must set exact Tier 1 wage (150)');
  assert(!ct.wageUnhappy, 'upgrade choice must clear wageUnhappy');
  assert.equal(ct.signedSeason, s.season, 'upgrade choice must refresh signedSeason 1-season protection');

  console.log('TEST 4 OK: Restrained star wage_ask protection, severe-only trigger & all 3 inbox resolutions verified');
}

// =========================================================================
// TEST 5: Multi-Seed 50-Season Zero-Inflation Stress Test (3 Seeds × 50 Seasons = 150 Seasons!)
// =========================================================================
{
  const seeds = [20260791, 20260792, 20260793];
  for (const seed of seeds) {
    const rand = seeded(seed);
    let s = createSeason(0, rand);
    let maxSalesCarryOpen = 0, maxCashEver = 0, totalAiMoves = 0, totalPre = 0, wageAsks = 0, aiEmergency = 0;
    let y1Cash = 0, y50Cash = 0, y50Heat = 0;

    for (let yr = 1; yr <= 50; yr++) {
      drainDialogs(s);
      for (const t of s.world.clubs) {
        const carried = t.lastFiscalClose?.keptSales ?? 0;
        if (yr > 1 && carried > maxSalesCarryOpen) maxSalesCarryOpen = carried;
      }
      assertPoolInvariants(s, `seed=${seed} Y${yr} open`);
      finishSeason(s, rand);
      assertPoolInvariants(s, `seed=${seed} Y${yr} end`);
      validateWorld(s);
      validateSeason(s);
      validateDirector(s);

      const leagueCash = s.world.clubs.reduce((a, t) => a + t.cash, 0);
      const nClubs = s.world.clubs.length;
      const avgHeat = s.world.clubs.reduce((a, t) => a + t.fanHeat, 0) / nClubs;
      for (const t of s.world.clubs) {
        if (t.cash > maxCashEver) maxCashEver = t.cash;
        if (t.id !== s.club) {
          aiEmergency += (t.ledger || []).filter(e => e.cat === 'inject' && /垫薪/.test(e.reason)).length;
        }
      }
      totalAiMoves += (s.news || []).filter(n => n.what === '转会').length;
      totalPre += (s.news || []).filter(n => n.what === '免签预签').length;
      wageAsks += (s.inbox || []).filter(m => m.story === 'wage_ask').length;
      if (yr === 1) y1Cash = leagueCash;
      if (yr === 50) { y50Cash = leagueCash; y50Heat = avgHeat; }

      if (yr < 50) s = createSeason(0, seeded(seed + yr * 7381), s);
    }

    const scale = s.world.clubs.length / 10;
    assert(maxSalesCarryOpen <= MAX_SALES_CARRY, `seed=${seed}: salesCarry exceeded 25,000 (${maxSalesCarryOpen})`);
    assert(y50Cash <= 130000 * scale, `seed=${seed}: Year 50 league cash inflated too high (${y50Cash})`);
    assert(maxCashEver <= 50000, `seed=${seed}: single club cash exceeded 5,000万 (${maxCashEver})`);
    assert(y50Heat >= 48 && y50Heat <= 84, `seed=${seed}: avg fanHeat drifted out of healthy band (${y50Heat.toFixed(1)})`);
    assert(aiEmergency <= 25 * scale, `seed=${seed}: too many AI emergency payrolls over 50 yrs (${aiEmergency})`);
    assert(totalAiMoves >= 400, `seed=${seed}: AI market too quiet (${totalAiMoves})`);
    assert(wageAsks <= 60, `seed=${seed}: wageAsk spammed too often (${wageAsks} in 50 yrs)`);
    console.log(
      `TEST 5 [seed=${seed}] OK: Y1=${(y1Cash/10).toFixed(0)}万 -> Y50=${(y50Cash/10).toFixed(0)}万 | maxSalesCarry=${(maxSalesCarryOpen/10).toFixed(0)}万 | maxClub=${(maxCashEver/10).toFixed(0)}万 | heat50=${y50Heat.toFixed(1)} | aiMoves=${totalAiMoves} | pre=${totalPre} | wageAsk=${wageAsks} | aiEmerg=${aiEmergency}`
    );
  }
}

// =========================================================================
// TEST 6: Legacy V7.8 Save Migration + V7.9 UI Render Integrity Checks
// =========================================================================
{
  const rand = seeded(7906);
  const s = createSeason(0, rand);
  drainDialogs(s);

  // Strip V7.9 fields to simulate V7.8 save
  const raw = JSON.parse(JSON.stringify(s));
  for (const t of raw.world.clubs) {
    delete t.opCash;
    delete t.salesCash;
    delete t.basePool;
    delete t.midPool;
    delete t.basePaid;
    delete t.midPaid;
    t.cash = 14000;
    t.balance = 14000;
  }
  for (const ct of Object.values(raw.world.contracts)) {
    delete ct.tier;
    delete ct.signedSeason;
    ct.wageK = 83; // legacy non-tier wage
  }
  const migrated = decode(JSON.stringify(raw));
  assertPoolInvariants(migrated, 'migrated V7.8->V7.9');
  validateWorld(migrated);
  validateSeason(migrated);

  // Verify V7.9 UI renders cleanly with zero legacy +15%/+25% strings
  const state = { filter: 0, pos: -1, uid: '', out: '', newsClub: -1, newsKind: 'all', lineupMode: 'auto', youthClub: -1, draftFilter: 0, jianghuTab: 'all', swapPick: '' };
  const lobbyHtml = clubIdentityCard(0, 'tiered', 12345);
  assert(lobbyHtml.includes('基本盘') && lobbyHtml.includes('三档死薪'), 'lobby card must display fixed base pool & 3-tier fixed wages');

  const homeHtml = office(s, 'home', 1, '', state);
  assert(homeHtml.includes('日常') && homeHtml.includes('留存'), 'home metrics bar must display opCash + salesCash buckets');

  const boardHtml = board(s);
  assert(boardHtml.includes('死忠基本盘') && boardHtml.includes('中间盘') && boardHtml.includes('跨季卖人留存') && boardHtml.includes('季末清零'), 'boardroom must display fixed pool & two-bucket vault');

  const teamHtml = office(s, 'team', 1, s.world.clubs[s.club].shirts[0], state);
  assert(teamHtml.includes('三档固定死薪') && teamHtml.includes('tier-chip') && teamHtml.includes('0 工资'), 'team view must display 3-tier chips & 0-wage youth');

  const mktHtml = marketView(s, state);
  assert(mktHtml.includes('基准薪档') && mktHtml.includes('跨季卖人留存'), 'market view must display 3-tier fixed wage & salesCash bucket');

  const sampleRival = s.world.clubs[1].shirts.find(id => !isKeeper(s.world.people[id]));
  const sampleOut = s.world.clubs[0].shirts.find(id => !isKeeper(s.world.people[id]));
  const petHtml = petition(s, 'buy', sampleRival, sampleOut, 0);
  assert(!petHtml.includes('+15%') && !petHtml.includes('+25%'), 'petition modal must NOT contain legacy +15%/+25% decimal boosts');
  assert(petHtml.includes('三档死薪'), 'petition modal must show 3-tier fixed contract header');

  console.log('TEST 6 OK: Legacy V7.8->V7.9 save migration & all V7.9 UI views verified clean');
}

console.log('ALL V7.9 ZERO-INFLATION ECONOMY CHECKS PASSED');
