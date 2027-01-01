import assert from 'node:assert/strict';
import { createSeason, currentWeek } from '../../src/game/competition/season.js';
import { answer, waiting } from '../../src/game/competition/calendar.js';
import { prepareCareerMatch3D, buildCareerResult3D } from '../../src/game/competition/career-bridge.js';
import {
  match, tick, setup, fastFinish, resumeSecondHalf, queueSubstitution, triggerCaptainTalk,
} from '../../src/game/match3d/sim/rules.mjs';
import { release } from '../../src/game/match3d/sim/onball.mjs';
import { createLiveStream } from '../../src/game/match3d/live-tape.js';
import { ACE_SKILL_IDS } from '../../src/game/ace-skills.js';

const s = createSeason(0, Math.random, null, { mode: 'tiered', seed: 84201 });
let m, guard = 0;
while ((m = waiting(s)) && guard++ < 60) {
  if (!answer(s, m.id, m.choices[0][0])) break;
}
if (s.draft?.active) s.draft.active = false;
const wk = currentWeek(s);
const fx = wk.games.find(g => g.home === s.club || g.away === s.club);
assert(fx, 'missing player fixture');

// Explicitly assign custom duties to 4 distinct outfield starters
const starters = s.plan.starters.slice(0, 11);
const customDuties = {
  captain: starters[3],
  penalty: starters[4],
  freeKick: starters[5],
  corner: starters[6],
};
s.plan.duties = { ...customDuties };

const cfg = prepareCareerMatch3D(s, wk, fx);
const hs = cfg.humanSide;

// 1. Verify bridge preserves all 4 duties + objective traits (0 prescriptive advice words)
assert.equal(cfg.duties[hs].captain, customDuties.captain, 'bridge must preserve captain duty');
assert.equal(cfg.duties[hs].penalty, customDuties.penalty, 'bridge must preserve penalty duty');
assert.equal(cfg.duties[hs].freeKick, customDuties.freeKick, 'bridge must preserve freeKick duty');
assert.equal(cfg.duties[hs].corner, customDuties.corner, 'bridge must preserve corner duty');
const BAD_ADVICE = /(建议|推荐|适合派|应当上|必须首发|最适合)/;
let metaCount = 0;
for (const [uid, meta] of Object.entries(cfg.metaByUid)) {
  assert(uid, 'uid present');
  assert(Array.isArray(meta.traits), 'traits must be array');
  assert(!BAD_ADVICE.test(meta.traitSummary || ''), `prescriptive advice leaked in traits: ${meta.traitSummary}`);
  metaCount++;
}
assert(metaCount >= 22, 'metaByUid should cover both squads');
console.log('TEST1_BRIDGE_DUTIES_TRAITS_OK', { duties: cfg.duties[hs], metaCount });

// 2. Verify real set-piece takers + captain armband + sub handover + replay fidelity + cup shootout order
{
  const w = match(84210, {
    rosters: cfg.rosters, benches: cfg.benches, shapes: cfg.shapes,
    orders: cfg.orders, lanes: cfg.lanes, duties: cfg.duties,
    authority: cfg.authority, aiSides: cfg.aiSides, halfSecs: 120, pauseAtHalftime: true,
  });
  const stream = createLiveStream(w);

  // Check exact captain uniqueness at kickoff
  for (const side of [0, 1]) {
    const caps = w.teams[side].filter(p => p.isCaptain);
    assert.equal(caps.length, 1, `side ${side} must have exactly 1 captain`);
  }
  assert.equal(w.teams[hs].find(p => p.isCaptain)?.uid, customDuties.captain, 'real captain must wear armband');
  assert.equal(w.captainIsVice[hs], false, 'initial captain is not vice');

  // Verify penalty, corner, attacking free kick honor exact designated takers
  setup(w, { kind: 'penalty', s: hs, x: hs === 0 ? 94 : 11, z: 34 });
  assert.equal(w.resume.pick.uid, customDuties.penalty, 'designated penalty taker must take penalty');
  setup(w, { kind: 'corner', s: hs, x: hs === 0 ? 105 : 0, z: 0 });
  assert.equal(w.resume.pick.uid, customDuties.corner, 'designated corner taker must take corner');
  setup(w, { kind: 'free', s: hs, x: hs === 0 ? 82 : 23, z: 34 });
  assert.equal(w.resume.pick.uid, customDuties.freeKick, 'designated freeKick taker must take attacking free kick');

  // Verify set_piece ace triggers on set piece release
  w.resume.pick.aceSkill = 'set_piece';
  assert(release(w, w.resume.pick, { type: 'shot', x: hs === 0 ? 105 : 0, z: 34, restart: 'free' }), 'free kick release failed');
  assert((w.stats.ace_set_piece || 0) >= 1, 'set_piece ace must trigger on attacking free kick');

  const earlyTime = stream.duration;
  stream.stepUntil(0.4, 30);

  // Substitute off the captain AND the penalty taker, then flush via dead-ball setup
  const capSlot = w.teams[hs].findIndex(p => p.uid === customDuties.captain);
  const penSlot = w.teams[hs].findIndex(p => p.uid === customDuties.penalty);
  const b1 = w.benches[hs].find(b => !b.isKeeper && !b.used);
  const b2 = w.benches[hs].find(b => !b.isKeeper && !b.used && b.uid !== b1.uid);
  assert(queueSubstitution(w, hs, capSlot, b1.uid).ok, 'queue cap sub');
  assert(queueSubstitution(w, hs, penSlot, b2.uid).ok, 'queue pen sub');
  setup(w, { kind: 'penalty', s: hs, x: hs === 0 ? 94 : 11, z: 34 });
  stream.recordFrame();

  const newCap = w.teams[hs].find(p => p.isCaptain);
  assert(newCap && newCap.uid !== customDuties.captain, 'captaincy must transfer when captain subbed off');
  assert.equal(w.captainIsVice[hs], true, 'replacement captain must be marked vice');
  assert(stream.captainEvents.some(e => e.type === 'captainChange' && e.team === hs), 'captainChange event must be logged');
  assert(w.resume.pick.uid !== customDuties.penalty, 'penalty taker must fall back after designated taker leaves');

  // Replay sampling must show original captain early and vice-captain late
  const earlySample = stream.sample(earlyTime);
  const lateSample = stream.sample(stream.duration);
  const capSlotId = hs * 100 + (capSlot + 1);
  assert.equal(earlySample.p[capSlotId].isCaptain, true, 'early replay frame must show original captain');
  assert.equal(lateSample.p[capSlotId].isCaptain, false, 'post-sub slot must not still show captain');
  const viceSlotId = newCap.id;
  assert.equal(lateSample.p[viceSlotId].isCaptain, true, 'post-sub frame must show new vice-captain armband');

  // Cup shootout puts designated penalty taker FIRST when on pitch
  const wCup = match(84211, {
    rosters: cfg.rosters, benches: cfg.benches, shapes: cfg.shapes,
    orders: cfg.orders, lanes: cfg.lanes, duties: cfg.duties,
    halfSecs: 120, pauseAtHalftime: false,
  });
  fastFinish(wCup);
  wCup.score = [1, 1];
  const cupRes = buildCareerResult3D(wCup, { ...cfg, weekKind: 'cup' });
  const firstHumanKick = cupRes.penaltyKicks.find(k => k.side === hs);
  assert.equal(firstHumanKick.uid, customDuties.penalty, 'cup penalty shootout must put designated penalty taker first');
  console.log('TEST2_DUTIES_CAPTAIN_REPLAY_SHOOTOUT_OK', {
    newViceCap: `#${newCap.num} ${newCap.name}`,
    fallbackPenTaker: `#${w.resume.pick.num} ${w.resume.pick.name}`,
    shootoutFirst: `#${firstHumanKick.num} ${firstHumanKick.name}`,
  });
}

// 3. Autonomous Captain Pitch-Talk Realism (400 trials: High-Leadership True Cap vs Rattled Vice Cap)
{
  function cloneRosters(rosters, mutator) {
    return rosters.map((team, side) => team.map((p, idx) => {
      const c = { ...p, attributes: p.attributes.slice(), preferences: { ...p.preferences } };
      if (mutator) mutator(c, side, idx);
      return c;
    }));
  }

  let strongEff = 0, strongNone = 0, weakEff = 0, weakNone = 0, negDrops = 0;
  for (let i = 0; i < 200; i++) {
    const ws = match(85000 + i * 17, {
      rosters: cloneRosters(cfg.rosters, (p, side, idx) => {
        if (side === 0 && idx === 3) { p.attributes[9] = 9; p.preferences.xObey = 2; p.age = 31; p.formTier = 1; }
        else if (side === 0 && idx > 0) { p.formTier = -1; }
      }),
      benches: cloneRosters(cfg.benches),
      duties: [{ captain: cfg.rosters[0][3].uid }, {}],
      halfSecs: 120,
    });
    const beforeForms = ws.teams[0].map(p => p.formTier);
    const r1 = triggerCaptainTalk(ws, 0, 'conceded');
    assert(r1.ok, 'strong captain talk should succeed');
    if (r1.effective) strongEff++; else strongNone++;
    ws.teams[0].forEach((p, idx) => { if (p.formTier < beforeForms[idx]) negDrops++; });
    // Enforce 1 per half cap
    const rDup = triggerCaptainTalk(ws, 0, 'crunch');
    assert.equal(rDup.ok, false, 'must enforce max 1 captain talk per half');

    const ww = match(86000 + i * 19, {
      rosters: cloneRosters(cfg.rosters, (p, side, idx) => {
        if (side === 0 && idx === 3) { p.attributes[9] = 4; p.preferences.xObey = -1; p.age = 21; p.formTier = -1; }
        else if (side === 0 && idx > 0) { p.formTier = -1; }
      }),
      benches: cloneRosters(cfg.benches),
      duties: [{ captain: cfg.rosters[0][3].uid }, {}],
      halfSecs: 120,
    });
    ww.captainIsVice[0] = true;
    ww.teams[0][3].book = 1;
    const beforeWeak = ww.teams[0].map(p => p.formTier);
    const r2 = triggerCaptainTalk(ww, 0, 'rattled');
    assert(r2.ok, 'weak vice captain talk should succeed');
    if (r2.effective) weakEff++; else weakNone++;
    ww.teams[0].forEach((p, idx) => { if (p.formTier < beforeWeak[idx]) negDrops++; });
  }
  console.log('TEST3_CAPTAIN_TALK_400_TRIALS_OK', { strongEff, strongNone, weakEff, weakNone, negDrops });
  assert.equal(negDrops, 0, 'captain talk must NEVER cause negative form drop');
  assert(strongEff >= 105 && strongNone >= 15, 'high-leadership captain should mostly work but still sometimes fail');
  assert(weakNone >= 110 && weakEff >= 15, 'rattled booked vice-captain should mostly have no effect but sometimes work');
  assert(strongEff > weakEff + 45, 'high-leadership true captain must be clearly more effective than rattled vice-captain');
}

// 4. All 8 Ace Skills Coverage + Clean Controlled Attack (6 aces) & Defense/GK (2 aces) Contrasts
{
  const baseEven = prepareCareerMatch3D(s, wk, { id: 'ace-even', home: 0, away: 1 });
  function cloneSquad(team, aceAssign) {
    return team.map((p, idx) => ({
      ...p,
      attributes: p.attributes.slice(),
      preferences: { ...p.preferences },
      aceSkill: aceAssign ? aceAssign(idx) : null,
    }));
  }

  // 4A: Attacking & Playmaking 6 Aces vs identical zero-ace squad (24 matches)
  const atkAssign = idx => {
    if (idx === 3 || idx === 4) return 'whipped_cross';
    if (idx === 5 || idx === 6) return 'through_pass';
    if (idx === 7) return 'set_piece';
    if (idx === 8) return 'long_shot';
    if (idx === 9) return 'aerial_king';
    if (idx === 10) return 'poacher';
    return null;
  };
  // 4B: Defensive & GK 2 Aces (GK=miracle_save, back 4=iron_wall) vs identical zero-ace squad (24 matches)
  const defAssign = idx => {
    if (idx === 0) return 'miracle_save';
    if (idx >= 1 && idx <= 4) return 'iron_wall';
    return null;
  };

  let atkAceGF = 0, noAceGF = 0, defAceGA = 0, noAceGA = 0, defAceSaves = 0, noAceSaves = 0, defAceTackles = 0, noAceTackles = 0;
  const aceCounts = Object.fromEntries(ACE_SKILL_IDS.map(id => [id, 0]));
  const N = 56;
  for (let i = 0; i < N; i++) {
    const mirror0 = cloneSquad(baseEven.rosters[0], null);
    const mirror1 = cloneSquad(baseEven.rosters[0], null);
    const atkTeam = cloneSquad(baseEven.rosters[0], atkAssign);
    const defTeam = cloneSquad(baseEven.rosters[0], defAssign);

    const wAtk = match(87000 + i * 31, {
      rosters: [atkTeam, mirror1],
      benches: [cloneSquad(baseEven.benches[0], null), cloneSquad(baseEven.benches[0], null)],
      shapes: [0, 0], orders: ['wing', 'wing'], lanes: ['balanced', 'balanced'],
      duties: [{ corner: atkTeam[7].uid, freeKick: atkTeam[7].uid, penalty: atkTeam[7].uid, captain: atkTeam[1].uid }, {}],
      aiSides: [false, false], halfSecs: 120, pauseAtHalftime: false,
    });
    fastFinish(wAtk);
    atkAceGF += wAtk.score[0];
    for (const id of ACE_SKILL_IDS) aceCounts[id] += (wAtk.stats['ace_' + id] || 0);

    const wDef = match(87000 + i * 31, {
      rosters: [defTeam, cloneSquad(baseEven.rosters[0], null)],
      benches: [cloneSquad(baseEven.benches[0], null), cloneSquad(baseEven.benches[0], null)],
      shapes: [0, 0], orders: ['balanced', 'balanced'], lanes: ['balanced', 'balanced'],
      aiSides: [false, false], halfSecs: 120, pauseAtHalftime: false,
    });
    fastFinish(wDef);
    defAceGA += wDef.score[1];
    defAceSaves += wDef.teamStats[0].saves;
    defAceTackles += wDef.teamStats[0].tacklesWon;
    for (const id of ACE_SKILL_IDS) aceCounts[id] += (wDef.stats['ace_' + id] || 0);

    const wBaseAtk = match(87000 + i * 31, {
      rosters: [mirror0, cloneSquad(baseEven.rosters[0], null)],
      benches: [cloneSquad(baseEven.benches[0], null), cloneSquad(baseEven.benches[0], null)],
      shapes: [0, 0], orders: ['wing', 'wing'], lanes: ['balanced', 'balanced'],
      aiSides: [false, false], halfSecs: 120, pauseAtHalftime: false,
    });
    fastFinish(wBaseAtk);
    noAceGF += wBaseAtk.score[0];

    const wBaseDef = match(87000 + i * 31, {
      rosters: [cloneSquad(baseEven.rosters[0], null), cloneSquad(baseEven.rosters[0], null)],
      benches: [cloneSquad(baseEven.benches[0], null), cloneSquad(baseEven.benches[0], null)],
      shapes: [0, 0], orders: ['balanced', 'balanced'], lanes: ['balanced', 'balanced'],
      aiSides: [false, false], halfSecs: 120, pauseAtHalftime: false,
    });
    fastFinish(wBaseDef);
    noAceGA += wBaseDef.score[1];
    noAceSaves += wBaseDef.teamStats[0].saves;
    noAceTackles += wBaseDef.teamStats[0].tacklesWon;
  }

  const defSavePct = defAceSaves * 100 / Math.max(1, defAceSaves + defAceGA);
  const baseSavePct = noAceSaves * 100 / Math.max(1, noAceSaves + noAceGA);
  console.log('TEST4_ACE_SKILLS_CONTRAST_OK', {
    atkAceGF, noAceGF, defAceGA, noAceGA,
    defSavePct: +defSavePct.toFixed(1) + '%', baseSavePct: +baseSavePct.toFixed(1) + '%',
    defAceSaves, noAceSaves, defAceTackles, noAceTackles, aceCounts,
  });
  for (const id of ACE_SKILL_IDS) {
    assert(aceCounts[id] >= 2, `Ace skill ${id} must trigger naturally across ${N} matches (got ${aceCounts[id]})`);
  }
  assert(atkAceGF > noAceGF, `Attacking-ace squad must outscore identical zero-ace squad (${atkAceGF} vs ${noAceGF})`);
  assert(defAceGA < noAceGA, `Defensive/GK-ace squad must concede fewer goals than zero-ace squad (${defAceGA} vs ${noAceGA})`);
  assert(defSavePct > baseSavePct + 3, `Miracle-save GK save% must clearly exceed baseline (${defSavePct.toFixed(1)}% vs ${baseSavePct.toFixed(1)}%)`);
}

// 5. Realistic Career Calibration with Natural Ace Skills + Autonomous Captain Talks (60 matches)
{
  let totGoals = 0, big7 = 0, aceEventsTotal = 0, capTalks = 0, capEff = 0, capFlat = 0;
  for (let i = 0; i < 60; i++) {
    const h = i % 10, a = (i * 3 + 1) % 10 === h ? (h + 1) % 10 : (i * 3 + 1) % 10;
    const c = prepareCareerMatch3D(s, wk, { id: 'cal-' + i, home: h, away: a });
    const w = match(88000 + i * 41, {
      rosters: c.rosters, benches: c.benches, shapes: c.shapes,
      orders: c.orders, lanes: c.lanes, duties: c.duties,
      authority: c.authority, aiSides: [true, true],
      halfSecs: 120, pauseAtHalftime: false,
    });
    fastFinish(w);
    const g = w.score[0] + w.score[1];
    totGoals += g;
    if (g >= 7) big7++;
    aceEventsTotal += (w.aceLogs?.length || 0);
    for (const ct of w.captainLogs || []) {
      capTalks++;
      if (ct.effective) capEff++; else capFlat++;
    }
    for (const p of w.players) assert(Number.isFinite(p.x) && Number.isFinite(p.z), 'NaN coordinate');
  }
  const avgGoals = totGoals / 60;
  console.log('TEST5_CAREER_REALISM_60_OK', {
    avgGoals: +avgGoals.toFixed(2),
    sevenPlusPct: +(big7 * 100 / 60).toFixed(1) + '%',
    aceEventsTotal,
    capTalks,
    capEff,
    capFlat,
  });
  assert(avgGoals >= 1.75 && avgGoals <= 3.35, `career avgGoals out of realistic range: ${avgGoals.toFixed(2)}`);
  assert(aceEventsTotal >= 20, `expected natural ace skill triggers across 60 career matches, got ${aceEventsTotal}`);
  assert(capTalks >= 15 && capEff >= 5 && capFlat >= 3, `expected natural mix of effective and no-effect captain talks (${capEff}/${capFlat})`);
}

console.log('ALL_V84B_ACES_DUTIES_CAPTAIN_TESTS_PASSED');
