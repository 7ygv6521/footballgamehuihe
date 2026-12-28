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
  BASE_BROADCAST_PER_ROUND,
  clubCash,
  spendableCash,
  calcPayrollReserve,
  canAffordWithWage,
  buyoutCost,
  contractRemainingRounds,
  previewBoardInject,
  summarizeLedger,
  staffWeeklyWages,
  playerWeeklyWages,
  creditClubCash,
} from '../../src/game/competition/economy.js';
import {
  isSummerWindow,
  isWinterWindow,
  marketOpen,
  MAX_LISTED,
  calcTransferFee,
  evalPlayerWillingness,
  preview,
  request,
  requestBoardInject,
  toggleListing,
  acceptOffer,
  rejectOffer,
} from '../../src/game/competition/deals.js';
import { generateUserMarketOffers } from '../../src/game/competition/market-ai.js';
import { bond, pair, club, setFocusTraining } from '../../src/game/competition/talent.js';
import { userHireStaff } from '../../src/game/competition/legends.js';
import { office } from '../../src/game/competition/office.js';
import { marketView, petition, board, desk, staffPoolModal } from '../../src/game/competition/studio.js';

const setBond = (s, a, b, v) => { s.world.bonds[pair(a, b)] = v; };

function drainDialogs(s) {
  let guard = 300;
  while (waiting(s) || blocked(s)) {
    assert(--guard > 0, 'dialog drain loop exceeded guard');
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

const baseView = () => ({
  filter: 0, pos: -1, uid: '', out: '', newsClub: -1, newsKind: 'all',
  lineupMode: 'auto', youthClub: -1, draftFilter: 0, jianghuTab: 'all', swapPick: '',
});

// =========================================================================
// TEST 1: Unified Zero-Debt Cash Vault, Ledger Accounting & Cross-Season Carryover
// =========================================================================
{
  const rand = seeded(20260781);
  const s = createSeason(2, rand);
  drainDialogs(s);

  assert(isSummerWindow(s), 'expected summer window open right after draft & sponsor');
  assert(marketOpen(s), 'expected marketOpen true');

  for (let c = 0; c < 10; c++) {
    const t = s.world.clubs[c];
    assert.equal(t.cash, t.balance, `club ${c} cash and balance must stay identical`);
    assert(t.cash >= 0, `club ${c} cash must be >= 0`);
    assert(t.boardInjectCap > 0, `club ${c} must have positive boardInjectCap`);
    assert.equal(t.boardInjectUsed, 0, `club ${c} starts with 0 boardInjectUsed`);
    assert(spendableCash(s, c) <= t.cash, `club ${c} spendableCash cannot exceed vault cash`);
    assert(spendableCash(s, c) >= 0, `club ${c} spendableCash must be >= 0`);
  }

  // Zero-debt guard: spending beyond spendableCash must be blocked
  const spend0 = spendableCash(s, s.club);
  assert.equal(canAffordWithWage(s, s.club, spend0 + 50, 0), false, 'overspending beyond spendableCash must be blocked');
  assert.equal(canAffordWithWage(s, s.club, Math.max(0, spend0 - 10), 0), true, 'within spendableCash must be allowed');

  // Play Round 1 and verify real base_pool/mid_pool + wage_player + wage_staff ledger entries
  playOneWeek(s, rand);
  const me = club(s);
  const summary = summarizeLedger(me);
  assert(summary.totalIn > 0, 'club should have recorded real income (base_pool/mid_pool)');
  assert(summary.totalOut > 0, 'club should have recorded real expenses (player/staff wages)');
  assert(me.ledger.some(e => e.cat === 'base_pool' && e.amount > 0), 'fixed base_pool income must be recorded');
  assert(me.ledger.some(e => e.cat === 'wage_player' && e.amount < 0), 'player wages must be deducted');
  assert(me.ledger.some(e => e.cat === 'wage_staff' && e.amount < 0), 'staff wages must be deducted');
  assert(staffWeeklyWages(s, s.club) > 0, 'staff weekly wages must be positive');
  assert(playerWeeklyWages(s, s.club) > 0, 'player weekly wages must be positive');

  // Finish season 1 and verify V7.9 fiscal closeout into season 2 (opCash clears, salesCash carries up to 25,000)
  finishSeason(s, rand);
  const endSalesByClub = s.world.clubs.map(t => Math.min(25000, t.salesCash || 0));
  const s2 = createSeason(s.club, seeded(20260782), s);
  for (let c = 0; c < 10; c++) {
    const t2 = s2.world.clubs[c];
    const ledgerDelta = (t2.ledger || []).reduce((sum, row) => sum + (row.amount || 0), 0);
    assert.equal(t2.lastFiscalClose?.keptSales, endSalesByClub[c], `club ${c} fiscal closeout keptSales mismatch`);
    assert.equal(endSalesByClub[c] + ledgerDelta, t2.cash, `club ${c} double-entry conservation failed: keptSales=${endSalesByClub[c]} + delta=${ledgerDelta} !== cash=${t2.cash}`);
    assert.equal(t2.boardInjectUsed, 0, 'boardInjectUsed resets cleanly each season');
  }
  console.log('TEST 1 OK: Unified two-bucket vault, fixed-pool ledger accounting & fiscal closeout');
}

// =========================================================================
// TEST 2: Boardroom Shareholder Injection Slider (Capped & Deterministic)
// =========================================================================
{
  const rand = seeded(20260783);
  const s = createSeason(0, rand);
  drainDialogs(s);
  const me = club(s);
  const cap = me.boardInjectCap;
  s.allowance = 60;
  s.points = 60; // 6.0 prestige points available

  const pvHalf = previewBoardInject(s, 20);
  assert.equal(pvHalf.reason, '', 'valid partial injection should have no error');
  assert(pvHalf.amount > 0 && pvHalf.amount <= cap, 'partial injection amount must be within cap');

  const cashBefore = me.cash;
  const ptsBefore = s.points;
  const r1 = requestBoardInject(s, 20);
  assert(r1.ok, `board inject failed: ${r1.reason}`);
  assert.equal(me.cash, cashBefore + pvHalf.amount, 'vault cash must increase by exact injected amount');
  assert.equal(s.points, ptsBefore - pvHalf.points, 'prestige points must decrease by exact spent points');
  assert.equal(me.boardInjectUsed, pvHalf.amount, 'boardInjectUsed must track injected amount');
  assert(me.ledger.some(e => e.cat === 'inject' && e.amount === pvHalf.amount), 'ledger must record shareholder injection');

  // Drain the rest of the cap
  const pvRest = previewBoardInject(s, 40);
  assert(pvRest.amount > 0 && me.boardInjectUsed + pvRest.amount <= cap, 'second injection capped cleanly at boardInjectCap');
  const r2 = requestBoardInject(s, 40);
  assert(r2.ok, 'second injection to cap should succeed');
  assert.equal(me.boardInjectUsed, cap, 'boardInjectUsed should reach exact annual cap');

  // Further injection must be rejected
  const r3 = requestBoardInject(s, 5);
  assert.equal(r3.ok, false, 'injection beyond annual cap must be rejected');

  validateWorld(s);
  validateSeason(s);
  validateDirector(s);
  console.log(`TEST 2 OK: Shareholder injection capped cleanly at ${(cap / 10).toFixed(1)} 万`);
}

// =========================================================================
// TEST 3: One-Price Instant Transfer, Exact Buyout, Cash Conservation, Affinity & Renewal
// =========================================================================
{
  const rand = seeded(20260784);
  const s = createSeason(0, rand);
  drainDialogs(s);
  // Give user plenty of cash to test transfers cleanly
  creditClubCash(s, s.club, 'inject', '测试注资', 8000);
  const me = club(s);

  // Pick a rival outfield player who is willing and NOT a club star
  let target = null, sellerClub = -1, outPlayer = null;
  for (let c = 1; c < 10 && !target; c++) {
    for (const uid of s.world.clubs[c].shirts) {
      const p = s.world.people[uid];
      if (!p || isKeeper(p)) continue;
      const outCand = me.shirts.map(id => s.world.people[id]).find(x => x && !isKeeper(x) && x.pos === p.pos);
      if (!outCand) continue;
      const pv = preview(s, 'buy', uid, 0, outCand.id);
      if (!pv.reason && pv.fee > 0) {
        target = p;
        sellerClub = c;
        outPlayer = outCand;
        break;
      }
    }
  }
  assert(target && outPlayer, 'expected at least one affordable willing rival outfield target');

  // Verify listed discount (0.80x) lowers calcTransferFee cleanly
  const normalFee = calcTransferFee(s, target, s.club);
  const sellerObj = s.world.clubs[sellerClub];
  const wasListed = (sellerObj.listed || []).includes(target.id);
  if (!wasListed) {
    sellerObj.listed = [...(sellerObj.listed || []), target.id];
    const listedFee = calcTransferFee(s, target, s.club);
    assert(listedFee < normalFee, `seller listing should discount fee (${listedFee} < ${normalFee})`);
    sellerObj.listed = sellerObj.listed.filter(x => x !== target.id);
  }

  // Verify warm affinity (+2 bond -> 1 tier lower within 3 fixed tiers if above Tier 3) discounts wage or boosts willingness
  const origBond = bond(s, target.id, s.world.managerId);
  const neutralW = evalPlayerWillingness(s, target, s.club, 0);
  setBond(s, target.id, s.world.managerId, 88);
  const warmW = evalPlayerWillingness(s, target, s.club, 0);
  assert(warmW.baseWage <= neutralW.baseWage, `warm bond (+2) must not raise baseWage (${warmW.baseWage} <= ${neutralW.baseWage})`);
  assert(warmW.score > neutralW.score, 'warm bond should boost willingness score');

  // Verify grudge (-2 / bond <= 18) blocks player willingness even with cross-tier bump
  setBond(s, target.id, s.world.managerId, 10);
  const grudgeW = evalPlayerWillingness(s, target, s.club, 1);
  assert.equal(grudgeW.status, 'refuse', 'deep grudge (-2) must block signing even with cross-tier bump');

  // Restore original bond and execute one-price instant transfer
  setBond(s, target.id, s.world.managerId, origBond);
  const pvBuy = preview(s, 'buy', target.id, 0, outPlayer.id);
  const expectedBuyout = buyoutCost(s, outPlayer.id);
  assert.equal(pvBuy.buyout, expectedBuyout, 'preview buyout must equal exact 100% remaining-contract wages');
  assert.equal(pvBuy.totalCost, pvBuy.fee + expectedBuyout, 'total cash cost must be fee + buyout (0 signing fee)');

  const buyerBefore = clubCash(s, s.club);
  const sellerBefore = clubCash(s, sellerClub);
  const res = request(s, 'buy', target.id, 0, outPlayer.id);
  assert(res && res.ok, 'one-price transfer must execute 100% immediately without RNG');
  assert(me.shirts.includes(target.id), 'target must join user squad');
  assert(!me.shirts.includes(outPlayer.id), 'displaced teammate must leave user squad');

  // Club-to-club cash conservation check: buyer pays (fee + buyout), seller receives exact fee!
  const buyerDelta = clubCash(s, s.club) - buyerBefore;
  const sellerDelta = clubCash(s, sellerClub) - sellerBefore;
  assert.equal(buyerDelta, -(pvBuy.fee + expectedBuyout), 'buyer cash delta must equal -(fee + buyout)');
  assert.equal(sellerDelta, pvBuy.fee, 'seller cash delta must equal exact +fee');
  assert.equal(buyerDelta + sellerDelta, -expectedBuyout, 'net system cash delta must equal exact -buyout');

  // One-price renewal (0 signing fee)
  const expMine = me.shirts.find(uid => (s.world.contracts[uid]?.until || 0) <= s.season && uid !== target.id);
  if (expMine) {
    const pvKeep = preview(s, 'keep', expMine, 0);
    assert.equal(pvKeep.totalCost, 0, 'renewal must have 0 signing fee');
    const keepBoost = pvKeep.willingness?.requiredBoost || 0;
    const cashKeepBefore = me.cash;
    const rk = request(s, 'keep', expMine, keepBoost);
    assert(rk && rk.ok, 'renewal must succeed immediately when willingness met');
    assert.equal(me.cash, cashKeepBefore, 'renewal deducts 0 upfront cash');
    assert(s.world.contracts[expMine].until >= s.season + 2, 'renewal extends contract by 2 seasons');
  }

  // Test focus training & staff hire deduct real cash cleanly
  creditClubCash(s, s.club, 'inject', '测试专项资金', 3000);
  const youthCand = me.shirts
    .filter(uid => s.world.people[uid] && !isKeeper(s.world.people[uid]))
    .sort((a, b) => s.world.people[b].born - s.world.people[a].born)[0];
  const cashFocusBefore = me.cash;
  const rf = setFocusTraining(s, youthCand);
  assert(rf.ok, `focus training should succeed with healthy cash: ${rf.reason}`);
  assert.equal(me.cash, cashFocusBefore - 1600, 'focus training deducts exact 160 万 from real cash vault');

  const staffCand = s.world.staffPool?.[0];
  if (staffCand) {
    const cashStaffBefore = me.cash;
    const rh = userHireStaff(s, 0, staffCand);
    assert(rh.ok, `staff hire should succeed: ${rh.reason}`);
    assert(me.cash < cashStaffBefore, 'staff hire deducts real cash from vault');
  }

  validateWorld(s);
  validateSeason(s);
  validateDirector(s);
  console.log(`TEST 3 OK: Instant one-price buy (fee ${(pvBuy.fee / 10).toFixed(1)} 万 + buyout ${(expectedBuyout / 10).toFixed(1)} 万), cash conserved, 0 signing fee`);
}

// =========================================================================
// TEST 4: Transfer Listing (Max 4), Real AI Cash Offers & Giant Poaching Rejection
// =========================================================================
{
  const rand = seeded(20260785);
  const s = createSeason(5, rand);
  drainDialogs(s);
  const me = club(s);

  const outfield = me.shirts.filter(uid => !isKeeper(s.world.people[uid]));
  for (let i = 0; i < MAX_LISTED; i++) {
    const r = toggleListing(s, outfield[i]);
    assert(r.ok && r.listed, `listing player #${i + 1} should succeed`);
  }
  const over = toggleListing(s, outfield[MAX_LISTED]);
  assert.equal(over.ok, false, 'listing 5th player beyond MAX_LISTED must fail');

  // Ensure AI clubs have cash so real listed bids arrive
  for (let c = 0; c < 10; c++) if (c !== s.club) creditClubCash(s, c, 'inject', '测试流动资金', 5000);
  generateUserMarketOffers(s, 'summer');
  assert((s.offers || []).length >= 1, 'listing players should generate at least 1 real AI cash offer');

  // Test accepting an offer: 100% conserved AI -> user cash, 0 buyout, 18-man intact
  const sellOffer = s.offers.find(o => o.kind === 'listed') || s.offers[0];
  const sellerBefore = clubCash(s, s.club);
  const buyerBefore = clubCash(s, sellOffer.buyerClub);
  const buyerLedgerLenBefore = (s.world.clubs[sellOffer.buyerClub].ledger || []).length;
  const acc = acceptOffer(s, sellOffer.id);
  assert(acc.ok, `acceptOffer failed: ${acc.reason}`);
  assert.equal(clubCash(s, s.club) - sellerBefore, sellOffer.fee, 'user receives exact offer fee with 0 buyout');
  const buyerNewRows = (s.world.clubs[sellOffer.buyerClub].ledger || []).slice(buyerLedgerLenBefore);
  const buyerTransferRow = buyerNewRows.find(r => r.cat === 'transfer_out');
  const buyerBuyoutSum = buyerNewRows.filter(r => r.cat === 'buyout').reduce((sum, r) => sum + (-r.amount), 0);
  assert.equal(buyerTransferRow?.amount, -sellOffer.fee, 'AI buyer ledger records exact conserved -fee');
  assert.equal(clubCash(s, sellOffer.buyerClub) - buyerBefore, -(sellOffer.fee + buyerBuyoutSum), 'AI buyer cash delta equals exact -(fee + own buyout)');
  assert.equal(me.shirts.length, 18, 'user squad stays 18 players');
  assert.equal(s.world.clubs[sellOffer.buyerClub].shirts.length, 18, 'AI buyer squad stays 18 players');

  // Test rejecting a giant poaching offer drops ambitious player bond
  const starUid = me.shirts.find(uid => !isKeeper(s.world.people[uid]) && !me.listed.includes(uid));
  s.world.people[starUid].aim = 4;
  setBond(s, starUid, s.world.managerId, 60);
  const poachId = 'test-poach-1';
  s.offers.push({
    id: poachId, kind: 'poach', uid: starUid, buyerClub: 0, fee: 3200, day: s.day,
    note: '豪门测试挖角',
  });
  const bondBefore = bond(s, starUid, s.world.managerId);
  const rej = rejectOffer(s, poachId);
  assert(rej.ok, 'rejectOffer should succeed');
  assert(bond(s, starUid, s.world.managerId) < bondBefore, 'rejecting giant poaching bid must drop ambitious star bond');

  validateWorld(s);
  validateSeason(s);
  validateDirector(s);
  console.log(`TEST 4 OK: Listing cap=${MAX_LISTED}, conserved offer sale +${(sellOffer.fee / 10).toFixed(1)} 万, poach rejection bond drop`);
}

// =========================================================================
// TEST 5: Winter Window Bosman Pre-Contracts (0 Fee, 0 Buyout Next Season, Executes Pre-Draft)
// =========================================================================
{
  const rand = seeded(20260786);
  const s = createSeason(0, rand);
  drainDialogs(s);

  // Advance until winter window opens (day === 56 after League R9)
  let guard = 30;
  while (!isWinterWindow(s) && currentWeek(s)) {
    assert(--guard > 0, 'failed to reach winter window');
    playOneWeek(s, rand);
  }
  assert(isWinterWindow(s), 'winter window must open cleanly after League Round 9');

  // Ensure a rival expiring player + user expiring outfield player exist
  let rivalUid = null;
  for (let c = 1; c < 10 && !rivalUid; c++) {
    for (const uid of s.world.clubs[c].shirts) {
      const p = s.world.people[uid];
      if (!p || isKeeper(p)) continue;
      if ((s.world.contracts[uid]?.until || 0) === s.season && !s.preContracts.some(pc => pc.id === uid)) {
        // Make sure player is willing to join user
        setBond(s, uid, s.world.managerId, 75);
        rivalUid = uid;
        break;
      }
    }
  }
  assert(rivalUid, 'expected an expiring rival outfield player in winter window');

  const me = club(s);
  const myOut = me.shirts.find(uid => !isKeeper(s.world.people[uid]) && (s.world.contracts[uid]?.until || 0) <= s.season)
    || me.shirts.find(uid => !isKeeper(s.world.people[uid]));
  // Force myOut expiring so buyout next season is 0
  s.world.contracts[myOut].until = s.season;

  const pvBos = preview(s, 'bosman', rivalUid, 0, myOut);
  assert.equal(pvBos.reason, '', `Bosman preview should be valid, got: ${pvBos.reason}`);
  assert.equal(pvBos.fee, 0, 'Bosman transfer fee must be 0');
  assert.equal(pvBos.buyout, 0, 'Bosman buyout replacing expiring player must be 0');
  assert.equal(pvBos.totalCost, 0, 'Bosman upfront cash cost must be 0');

  const rb = request(s, 'bosman', rivalUid, 0, myOut);
  assert(rb && rb.ok, 'Bosman pre-contract must succeed immediately');
  assert(s.preContracts.some(pc => pc.id === rivalUid && pc.toClub === s.club), 'preContract recorded on season');

  // Finish season 1 and verify Bosman signing arrives automatically in Season 2 before draft
  finishSeason(s, rand);
  const s2 = createSeason(s.club, seeded(20260787), s);
  drainDialogs(s2);
  assert(s2.world.clubs[s2.club].shirts.includes(rivalUid), 'Bosman player must arrive in user squad at Season 2 start');
  assert((s2.world.contracts[rivalUid]?.until || 0) >= s2.season + 1, 'Bosman player must receive new multi-year contract');

  validateWorld(s2);
  validateSeason(s2);
  validateDirector(s2);
  console.log(`TEST 5 OK: Winter Bosman pre-contract (${s2.world.people[rivalUid].name}) arrived 0-fee in Season 2`);
}

// =========================================================================
// TEST 6: UI Render Smoke Tests & Legacy V7.7 Save Migration
// =========================================================================
{
  const rand = seeded(20260788);
  const s = createSeason(1, rand);
  drainDialogs(s);
  const view = baseView();

  const homeHtml = office(s, 'home', 1, s.world.clubs[s.club].shirts[0], view);
  assert(homeHtml.includes('可自由支配') && homeHtml.includes('日常') && homeHtml.includes('留存'), 'home header must display two-bucket vault & spendableCash');
  assert(!homeHtml.includes('NaN') && !homeHtml.includes('undefined'), 'home HTML must contain no NaN/undefined');

  const boardHtml = board(s);
  assert(boardHtml.includes('id="inject-points"'), 'boardroom must contain shareholder injection prestige slider');
  assert(boardHtml.includes('股东本季威望加拨') && boardHtml.includes('本季真实财务收支账本'), 'boardroom must render fixed pool, injection & ledger');
  assert(!boardHtml.includes('NaN') && !boardHtml.includes('undefined'), 'board HTML must contain no NaN/undefined');

  const marketHtml = marketView(s, view);
  assert(marketHtml.includes('对手挂牌') && marketHtml.includes('合同年 / 可免签'), 'market must show AI listed & Bosman filters');
  assert(!marketHtml.includes('NaN') && !marketHtml.includes('undefined'), 'market HTML must contain no NaN/undefined');

  const rivalUid = s.world.clubs[0].shirts.find(uid => !isKeeper(s.world.people[uid]));
  const outUid = s.world.clubs[s.club].shirts.find(uid => !isKeeper(s.world.people[uid]));
  const modalHtml = petition(s, 'buy', rivalUid, outUid, 0);
  assert(modalHtml.includes('三档死薪'), 'transfer modal must render 3-tier fixed wage header');
  assert(!modalHtml.includes('type="range"'), 'transfer modal must NOT contain prestige slider');
  assert(!modalHtml.includes('NaN') && !modalHtml.includes('undefined'), 'modal HTML must contain no NaN/undefined');

  const deskHtml = desk(s);
  assert(!deskHtml.includes('NaN') && !deskHtml.includes('undefined'), 'desk HTML must contain no NaN/undefined');

  const staffHtml = staffPoolModal(s, 0);
  assert(staffHtml.includes('/轮') && !staffHtml.includes('NaN'), 'staffPoolModal must render 3-tier wages cleanly');

  // Legacy V7.7 save migration test (strip V7.8 vault/offers/preContracts fields)
  const raw = JSON.parse(JSON.stringify(s));
  delete raw.offers;
  delete raw.preContracts;
  for (const t of raw.world.clubs) {
    t.balance = 1230;
    delete t.cash;
    delete t.boardInjectCap;
    delete t.boardInjectUsed;
    delete t.listed;
    delete t.ledger;
  }
  const migrated = decode(JSON.stringify(raw));
  assert(Array.isArray(migrated.offers), 'migrated save must initialize offers array');
  assert(Array.isArray(migrated.preContracts), 'migrated save must initialize preContracts array');
  for (let c = 0; c < 10; c++) {
    const t = migrated.world.clubs[c];
    assert(t.cash >= 0 && t.cash === t.balance, `migrated club ${c} cash vault valid`);
    assert(t.boardInjectCap > 0, `migrated club ${c} boardInjectCap initialized`);
    assert(Array.isArray(t.listed) && Array.isArray(t.ledger), `migrated club ${c} listed & ledger initialized`);
  }
  validateWorld(migrated);
  validateSeason(migrated);
  validateDirector(migrated);
  console.log('TEST 6 OK: UI smoke renders & V7.7->V7.8 save migration clean');
}

// =========================================================================
// TEST 7: 15-Season 10-Club Live AI Market Stress Test (Zero Debt & Macro Stability)
// =========================================================================
{
  let rand = seeded(20261228);
  let s = createSeason(3, rand);
  let totalAiMoves = 0;
  let totalOffers = 0;
  let totalPre = 0;
  let totalEmergency = 0;
  let minCashSeen = Infinity;
  let maxCashSeen = 0;

  for (let yr = 1; yr <= 15; yr++) {
    drainDialogs(s);
    totalOffers += (s.offers || []).length;
    finishSeason(s, rand);
    validateWorld(s);
    validateSeason(s);
    validateDirector(s);

    totalPre += (s.preContracts || []).length;
    totalAiMoves += (s.news || []).filter(n => ['转会', '引援', '免签', '免签预签'].includes(n.what)).length;
    for (const t of s.world.clubs) {
      assert.equal(t.cash, t.balance, `Y${yr} ${t.name} cash!==balance`);
      assert(t.cash >= 0, `Y${yr} ${t.name} negative cash ${t.cash}`);
      minCashSeen = Math.min(minCashSeen, t.cash);
      maxCashSeen = Math.max(maxCashSeen, t.cash);
      totalEmergency += (t.ledger || []).filter(e => e.cat === 'emergency').length;
    }

    if (yr < 15) {
      s = createSeason(s.club, seeded(20261228 + yr * 7381), s);
    }
  }

  assert.equal(totalEmergency, 0, `expected 0 emergency bailouts across 15 seasons, got ${totalEmergency}`);
  assert(minCashSeen >= 0, `minCashSeen must be >= 0, got ${minCashSeen}`);
  assert(maxCashSeen <= 150000, `macro inflation guard: maxCashSeen ${(maxCashSeen / 10).toFixed(0)} 万 exceeded 15,000 万`);
  assert(totalAiMoves >= 60, `expected active AI market (>= 60 moves in 15 seasons), got ${totalAiMoves}`);
  assert(totalPre >= 10, `expected active winter Bosman pre-contracts (>= 10 in 15 seasons), got ${totalPre}`);
  console.log(
    `TEST 7 OK: 15 seasons (150 club-seasons) zero-debt & zero-bailout | ` +
    `cash range ${(minCashSeen / 10).toFixed(0)}–${(maxCashSeen / 10).toFixed(0)} 万 | ` +
    `AI moves ${totalAiMoves}, offers ${totalOffers}, Bosman ${totalPre}`
  );
}

console.log('ALL V7.8 ECONOMY & TRANSFER CHECKS PASSED');
