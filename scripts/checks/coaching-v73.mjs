import assert from 'node:assert/strict';
import {createGame} from '../../src/game/runtime.js';
import {createSeason, currentWeek, recordResult, table} from '../../src/game/competition/season.js';
import {advanceDate, waiting, answer} from '../../src/game/competition/calendar.js';
import {seeded} from '../../src/game/competition/world.js';
import {blocked, response, resolveChapter} from '../../src/game/competition/life-game.js';
import {configureFixture, fixtureResult} from '../../src/game/competition/fixture.js';
import {publishRoundBuzz} from '../../src/game/competition/jianghu.js';
import {decode} from '../../src/game/competition/save.js';
import {validateSeason} from '../../src/game/competition/validate.js';
import {office} from '../../src/game/competition/office.js';
import {coachResponse} from '../../src/game/coach-influence.js';
import {TEMPO_PRESETS, validPlaybackTempo, playbackTempoRate} from '../../src/game/presentation/playback-tempo.js';
import {extractPlayerTraits, applyCoachShout, currentShoutWindow, detectCausalCallout, buildCoachingReview} from '../../src/game/coach/tactical-feedback.js';

function makeHeadlessGame() {
  const noop = () => {};
  const node = {
    style: {},
    remove: noop,
    appendChild: noop,
    append: noop,
    replaceChildren: noop,
    addEventListener: noop,
    getContext: () => ({}),
    setAttribute: noop,
  };
  return createGame({
    headless: true,
    Math,
    crypto: globalThis.crypto,
    document: {createElement: () => ({...node}), getElementById: () => ({...node})},
    window: {},
    innerWidth: 1920,
    innerHeight: 1080,
    addEventListener: noop,
    Image: class {},
    Audio: class { play() { return Promise.resolve(); } },
    performance: {now: () => 0},
    records: {update: noop, archive: noop, newMatch: noop},
    requestAnimationFrame: noop,
    cancelAnimationFrame: noop,
  });
}

function drainDialogs(s, sponsorKey = 'steady') {
  let guard = 200;
  while (waiting(s) || blocked(s)) {
    assert(--guard > 0, 'dialog drain loop');
    if (waiting(s)) {
      const e = waiting(s);
      const choice = e.story === 'sponsor' && e.choices.some(([k]) => k === sponsorKey) ? sponsorKey : e.choices[0][0];
      assert.ok(answer(s, e.id, choice), 'answer dialog');
      continue;
    }
    if (s.life.note) { s.life.note = null; continue; }
    if (s.life.stage) { const e = s.life.stage; resolveChapter(s, e.follow || e.id, 0); continue; }
    const q = s.life.queue[0];
    response(s, q.id, 0);
  }
}

// TEST 1: Objective player traits (zero prescriptive words) + career HTML checks
{
  const s = createSeason(0, seeded(7301));
  drainDialogs(s);
  const banned = /适合|契合|推荐|建议/;
  for (const uid of s.world.clubs[0].shirts) {
    const tr = extractPlayerTraits(s.world.people[uid], {formerClub: true, promise: 'active', focus: true});
    assert.ok(tr.styleTags.length >= 1 && tr.styleTags.length <= 2, 'style tags bounded');
    assert.ok(!banned.test(tr.summaryText), `prescriptive text leaked: ${tr.summaryText}`);
  }
  const tacticsHtml = office(s, 'tactics', 1, s.world.clubs[0].shirts[0], {});
  assert.ok(tacticsHtml.includes('tactic-board') && tacticsHtml.includes('bench-grid') && tacticsHtml.includes('slot-traits'), 'tactics renders click-to-swap board with objective traits');
  const teamHtml = office(s, 'team', 1, s.world.clubs[0].shirts[0], {});
  assert.ok(teamHtml.includes('class="trait-pills"'), 'team view renders trait-pills');
  console.log('TEST_1_OBJECTIVE_TRAITS_OK', {sample: extractPlayerTraits(s.world.people[s.world.clubs[0].shirts[1]]).summaryText});
}

// TEST 2: Off-pitch streak / formerClub / promise / focus carryover in configureFixture
{
  const s = createSeason(0, seeded(7302));
  drainDialogs(s);
  // Draft first if active
  let guard = 0;
  while (s.draft.active && guard++ < 40) {
    const m = waiting(s);
    answer(s, m.id, m.choices[0][0]);
  }
  function advanceToMatchday(state) {
    let g = 100;
    while (!advanceDate(state, table(state))) {
      assert.ok(--g > 0, 'advance loop');
      drainDialogs(state);
    }
  }
  // Prepare 3 consecutive wins for club 0 to trigger winning_streak
  let myWins = 0;
  while (myWins < 3) {
    advanceToMatchday(s);
    drainDialogs(s);
    const w = currentWeek(s);
    for (const f of w.games) {
      if (f.away === null || f.result) continue;
      const isMyHome = f.home === 0;
      const isMyAway = f.away === 0;
      const ok = recordResult(s, f.id, {
        home: isMyHome ? 3 : isMyAway ? 0 : 1,
        away: isMyAway ? 3 : isMyHome ? 0 : 1,
        penaltyWinner: w.kind === 'cup' ? f.home : undefined,
        cards: {[f.home]: {}, [f.away]: {}},
        energy: {[f.home]: {}, [f.away]: {}},
        appearances: {},
        report: {goals: [], counts: [[5, 5, 10], [3, 4, 8]], metrics: [[2, 8, 0, 0, 1, 0], [1, 6, 0, 0, 0, 0]]},
      });
      if (ok && (isMyHome || isMyAway)) myWins++;
    }
    drainDialogs(s);
  }
  advanceToMatchday(s);
  drainDialogs(s);
  let w = currentWeek(s);
  let f = w.games.find(g => g.away !== null && (g.home === 0 || g.away === 0));
  if (!f) {
    for (const gf of w.games) {
      if (gf.away === null || gf.result) continue;
      recordResult(s, gf.id, {home: 1, away: 0, penaltyWinner: w.kind === 'cup' ? gf.home : undefined, cards: {[gf.home]: {}, [gf.away]: {}}, energy: {[gf.home]: {}, [gf.away]: {}}, appearances: {}, report: {goals: [], counts: [[4, 4, 8], [3, 3, 7]], metrics: [[2, 6, 0, 0, 0, 0], [1, 5, 0, 0, 0, 0]]}});
    }
    advanceToMatchday(s);
    drainDialogs(s);
    w = currentWeek(s);
    f = w.games.find(g => g.away !== null && (g.home === 0 || g.away === 0));
  }
  const opp = f.home === 0 ? f.away : f.home;
  const availStarters = s.plan.starters.slice(1).filter(uid => !s.life?.outForMatch?.[uid]);
  const starter0 = availStarters[0];
  const starter1 = availStarters[1];
  s.world.people[starter0].formerClubs = [opp];
  s.focusTraining = {[starter1]: {apps: 2, events: 0, gains: 0}};

  const game = makeHeadlessGame();
  configureFixture(game, s, w, f);
  const myTeam = game.teams[0];
  const exPlayer = [...myTeam, ...game.benches[0]].find(p => p.entityId === starter0);
  const focusPlayer = [...myTeam, ...game.benches[0]].find(p => p.entityId === starter1);
  assert.ok(exPlayer?.careerContext?.formerClub === true, `formerClub context missing for ${starter0}, opp=${opp}, f=${JSON.stringify(f)}`);
  assert.ok(focusPlayer?.careerContext?.focus === true, 'focus context attached');
  const boostedReasons = myTeam.filter(p => (p.formTier || 0) > 0).map(p => p.formReason);
  assert.ok(boostedReasons.length > 0, 'streak/formerClub/focus lifted pre-match form');
  console.log('TEST_2_OFF_PITCH_CARRYOVER_OK', {boostedCount: boostedReasons.length, sampleReasons: [...new Set(boostedReasons)]});
}

// TEST 3: Shouts across all 4 windows + disciplineBonus + cold-rebel backfire
{
  const g = makeHeadlessGame();
  g.state.managerTraits = [{prestige: 60}];
  assert.equal(currentShoutWindow(g.state), 'setup');
  const s1 = g.coachShout('discipline');
  assert.ok(s1.ok, 'setup discipline shout works');
  const sDup = g.coachShout('calm');
  assert.equal(sDup.ok, false, 'same window blocked');
  const baseResp = coachResponse({personal: 0, roll: 0.65, hasPersona: true});
  const boostedResp = coachResponse({personal: 0, roll: 0.65, hasPersona: true, disciplineBonus: 0.16});
  assert.equal(baseResp.heard, false);
  assert.equal(boostedResp.heard, true, 'disciplineBonus lifts obedience probability');

  // h1 player shout backfire test with cold bond rebel
  g.state.phase = 'tactics';
  g.state.round = 12;
  const rebel = g.teams[0][9];
  rebel.halfTalk = {relation: 20, draw: 0.5};
  rebel.preferences = {...rebel.preferences, xObey: -2};
  const backfire = applyCoachShout(g, 'player', rebel.num, () => 0.1);
  assert.ok(backfire.ok && backfire.summary.includes('抵触'), 'cold rebel backfire works');

  // halftime calm + h2 attack
  g.state.phase = 'halftime';
  g.state.round = 40;
  assert.ok(g.coachShout('calm').ok, 'halftime calm shout works');
  g.state.phase = 'resolving';
  g.state.round = 55;
  assert.ok(g.coachShout('attack').ok, 'h2 attack shout works');
  assert.ok(g.state.coachLedger.agitateRiskUntilRound >= 70, 'agitate risk armed');
  console.log('TEST_3_SHOUTS_DISCIPLINE_BACKFIRE_OK', {backfire: backfire.summary});
}

// TEST 4: Live mid-match queue during resolving -> auto-commit on dead ball + playback tempo 1.5x/2.0x determinism
{
  const g = makeHeadlessGame();
  g.startMatch();
  g.state.phase = 'resolving';
  g.state.rules = {...(g.state.rules || {}), ballState: 'live'};
  g.state.round = 50;
  const origFormation = g.state.formationIndex;
  const nextFormation = (origFormation + 1) % 10;
  const outPlayer = g.teams[0][10];
  const inPlayer = g.benches[0].find(b => !b.role.includes('门将'));
  const fRes = g.stageFormation(nextFormation);
  assert.equal(fRes.immediate, false, 'formation queued when live');
  const sRes = g.stageExchange({kind: 'field', index: 10}, {kind: 'bench', index: g.benches[0].indexOf(inPlayer)});
  assert.equal(sRes.immediate, false, 'sub queued when live');
  assert.equal(g.state.formationIndex, origFormation, 'live formation untouched until dead ball');
  assert.ok(g.state.pendingHumanPlan?.summary, 'pendingHumanPlan populated');
  assert.equal(g.getLineupPreview().pendingSubs, 1);

  assert.equal(g.commitPendingPlan(), true, 'commits on next dead ball');
  assert.equal(g.state.pendingHumanPlan, null);
  assert.equal(g.state.formationIndex, nextFormation, 'formation updated after dead ball');
  assert.ok(g.teams[0].some(p => p.num === inPlayer.num), 'subbed-in player now on pitch');
  assert.ok(!g.teams[0].some(p => p.num === outPlayer.num), 'subbed-out player moved to bench');

  // Verify tempo presets & rate scaling
  assert.deepEqual(TEMPO_PRESETS.map(p => p.rate), [0.8, 1, 1.5, 2]);
  assert.equal(validPlaybackTempo(2), 2);
  assert.equal(validPlaybackTempo(5), 2);
  assert.ok(playbackTempoRate({playbackTempo: 2, elapsed: 0.1, releaseTime: 0.5, impactTime: 0.8}) >= 1.99, '2.0x speeds up prep/action');
  assert.ok(playbackTempoRate({playbackTempo: 1.5, v434Preparation: true}) >= 1.49, '1.5x speeds up prep');

  // Causal callout on super sub goal
  const subActor = g.teams[0].find(p => p.num === inPlayer.num);
  const callout = detectCausalCallout(g, {type: 'shoot', side: 0, actor: subActor, target: {x: 110, y: 40}, result: {outcome: 'goal'}}, 0, g.v446Response);
  assert.ok(callout?.includes('[替补奇兵]'), `expected super-sub callout, got ${callout}`);

  // Honest review (both positive turnaround & negative stalled move)
  g.state.score = [2, 1];
  g.state.actionHistory = [
    {round: 10, side: 1, action: 'shoot', scoreAfter: [0, 1]},
    {round: 52, side: 0, action: 'shoot', actorProfile: {number: inPlayer.num, name: inPlayer.displayName || '新星'}, scoreAfter: [1, 1]},
    {round: 65, side: 0, action: 'shoot', actorProfile: {number: inPlayer.num, name: inPlayer.displayName || '新星'}, scoreAfter: [2, 1]},
  ];
  const revPos = g.getCoachingReview();
  assert.equal(revPos.turnaround, true, 'turnaround detected');
  assert.ok(revPos.notes.some(n => n.includes('替补破门')), 'super sub goal credited');

  const gNeg = makeHeadlessGame();
  gNeg.state.score = [0, 2];
  gNeg.state.coachLedger = {
    initial: {formation: 0, order: 'possession', lane: 'balanced'},
    shoutsUsed: {setup: false, h1: false, half: false, h2: false},
    disciplineBoost: {untilRound: 0, bonus: 0},
    snapshots: [{kind: 'order', detail: '全队策略改为高位压迫', round: 45, minute: 50, score: [0, 1], shots: [3, 2]}],
    subbedInRounds: {},
    motivatedNums: {},
    highlights: [],
  };
  gNeg.state.actionHistory = [
    {round: 12, side: 0, action: 'shoot', scoreAfter: [0, 0]},
    {round: 25, side: 0, action: 'shoot', scoreAfter: [0, 0]},
    {round: 35, side: 0, action: 'shoot', scoreAfter: [0, 0]},
    {round: 60, side: 1, action: 'shoot', scoreAfter: [0, 2]},
  ];
  const revNeg = gNeg.getCoachingReview();
  assert.equal(revNeg.turnaround, false);
  assert.ok(revNeg.notes[0].includes('仍未破局'), `expected honest negative note, got ${revNeg.notes[0]}`);
  console.log('TEST_4_LIVE_QUEUE_TEMPO_REVIEW_OK', {callout, posNotes: revPos.notes, negNote: revNeg.notes[0]});
}

// TEST 5: Save decode roundtrip with coachNotes/turnaround + jianghu turnaround buzz
{
  const s = createSeason(0, seeded(7305));
  drainDialogs(s);
  let guard = 0;
  while (s.draft.active && guard++ < 40) {
    const m = waiting(s);
    answer(s, m.id, m.choices[0][0]);
  }
  advanceDate(s, table(s));
  drainDialogs(s);
  const w = currentWeek(s);
  const f = w.games.find(g => g.home === 0 || g.away === 0);
  const rev = {notes: ['50′ 调整（变阵 4-3-3）后：射门 1→5 次，直接改写走势', '换人效果：14号替补破门（1球）。'], turnaround: 1};
  recordResult(s, f.id, {
    home: f.home === 0 ? 2 : 1,
    away: f.away === 0 ? 2 : 1,
    penaltyWinner: w.kind === 'cup' ? 0 : undefined,
    cards: {[f.home]: {}, [f.away]: {}},
    energy: {[f.home]: {}, [f.away]: {}},
    appearances: {},
    report: {goals: [], counts: [[6, 5, 12], [4, 4, 10]], metrics: [[3, 9, 0, 0, 1, 1], [2, 7, 0, 0, 0, 0]], coachNotes: rev.notes, turnaround: 1},
  });
  validateSeason(s);
  const roundtripped = decode(JSON.stringify(s));
  assert.ok(roundtripped.weeks[0].games.find(g => g.id === f.id)?.report?.turnaround === 1, 'turnaround persisted');
  publishRoundBuzz(s, w, table(s));
  assert.ok(s.buzz.some(b => b.text.includes('临场妙手')), 'turnaround buzz headline generated');
  console.log('TEST_5_SAVE_BUZZ_OK', {buzzHeadline: s.buzz.find(b => b.text.includes('临场妙手')).text});
}

console.log('COACHING_V73_ALL_PASSED');
