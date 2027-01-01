import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createSeason, currentWeek, recordResult, table } from '../../src/game/competition/season.js';
import { advanceDate, answer, waiting } from '../../src/game/competition/calendar.js';
import { seeded, isKeeper, shirtOf } from '../../src/game/competition/world.js';
import { blocked, response, resolveChapter } from '../../src/game/competition/life-game.js';
import { validateSeason, validateDirector } from '../../src/game/competition/validate.js';
import { decode } from '../../src/game/competition/save.js';
import { matchDiagnosis } from '../../src/game/competition/reports.js';
import { office } from '../../src/game/competition/office.js';
import { planFarewellMatches } from '../../src/game/competition/folklore.js';
import { prepareCareerMatch3D, buildCareerResult3D } from '../../src/game/competition/career-bridge.js';
import { match, tick, resumeSecondHalf, setFormation, setOrder, setLane, fastFinish } from '../../src/game/match3d/sim/rules.mjs';
import { createLiveStream } from '../../src/game/match3d/live-tape.js';

function finishInbox(s) {
  let guard = 0;
  while (guard++ < 150) {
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

function advanceToNextMatchday(s) {
  let guard = 0;
  while (guard++ < 120) {
    finishInbox(s);
    if (advanceDate(s, table(s))) {
      finishInbox(s);
      return currentWeek(s);
    }
  }
  throw new Error('Failed to reach matchday');
}

console.log('=== V8.4-C.8 Coaching Causality, Replaceable Audio, Tiered AI Coaches & Match Polish Suite ===');

// ── 1. Off-Pitch Pre-Match Form Causality (Streak + Ex-Club + Focus + Farewell) ──
{
  const s = createSeason(0, seeded(84081), null, { coach: '测试主帅', seed: 84081, mode: 'tiered' });
  finishInbox(s);

  // Record 3 straight wins for club 0 so recentStreak === 'winning_streak'
  let wins = 0;
  while (wins < 3) {
    const wk = advanceToNextMatchday(s);
    for (const f of wk.games) {
      if (f.away === null || f.result) continue;
      const myHome = f.home === 0;
      const myAway = f.away === 0;
      const ok = recordResult(s, f.id, {
        home: myHome ? 2 : myAway ? 0 : 1,
        away: myAway ? 2 : myHome ? 0 : 1,
        penaltyWinner: wk.kind === 'cup' ? f.home : undefined,
        cards: { [f.home]: {}, [f.away]: {} },
        energy: { [f.home]: {}, [f.away]: {} },
        appearances: {},
        report: { is3d: 1, goals: [], counts: [[6, 5, 40], [4, 4, 35]], metrics: [[3, 30, 0, 0, 2, 0], [1, 24, 0, 0, 0, 0]] },
      });
      if (ok && (myHome || myAway)) wins++;
    }
  }

  let wk = advanceToNextMatchday(s);
  let fx = wk.games.find(g => g.away !== null && (g.home === 0 || g.away === 0));
  if (!fx) {
    for (const gf of wk.games) {
      if (gf.away === null || gf.result) continue;
      recordResult(s, gf.id, {
        home: 1, away: 0, penaltyWinner: wk.kind === 'cup' ? gf.home : undefined,
        cards: { [gf.home]: {}, [gf.away]: {} }, energy: { [gf.home]: {}, [gf.away]: {} },
        appearances: {}, report: { is3d: 1, goals: [], counts: [[5, 4, 30], [3, 3, 25]], metrics: [[2, 22, 0, 0, 0, 0], [1, 18, 0, 0, 0, 0]] },
      });
    }
    wk = advanceToNextMatchday(s);
    fx = wk.games.find(g => g.away !== null && (g.home === 0 || g.away === 0));
  }
  const opp = fx.home === 0 ? fx.away : fx.home;
  const starters = s.plan.starters.filter(uid => !isKeeper(s.world.people[uid]));
  // Give 3 starters formerClub against opp so deterministic 68% roll is guaranteed to hit at least one
  for (const uid of starters.slice(0, 3)) {
    s.world.people[uid].formerClubs = [opp];
    s.world.people[uid].attributes[9] = 8; // high mental
  }
  s.focusTraining = { [starters[3]]: { apps: 2, events: 0, gains: 0 } };

  const cfg = prepareCareerMatch3D(s, wk, fx);
  const myRoster = cfg.rosters[cfg.humanSide];
  const boosted = myRoster.filter(p => p.formTier > 0);
  assert.ok(boosted.length >= 2, `Expected >=2 starters with positive pre-match form, got ${boosted.length}`);
  assert.ok(myRoster.some(p => p.formReason === '反戈旧主' || p.formReason === '连胜自信'), 'Expected 反戈旧主 or 连胜自信 formReason');
  assert.ok(cfg.preMatchHighlights.length >= 1, 'Expected preMatchHighlights for kickoff broadcast toast');

  // Verify world(seed, opts) preserves formTier and formReason onto live simulation players!
  const w3d = match(cfg.seed, {
    rosters: cfg.rosters,
    benches: cfg.benches,
    shapes: cfg.shapes,
    orders: cfg.orders,
    lanes: cfg.lanes,
    duties: cfg.duties,
    authority: cfg.authority,
    aiSides: cfg.aiSides,
    aiCoachLevels: cfg.aiCoachLevels,
    halfSecs: 120,
  });
  const liveBoosted = w3d.teams[cfg.humanSide].filter(p => p.formTier > 0 && p.formReason);
  assert.equal(liveBoosted.length, boosted.length, 'Live 3D world preserves exact pre-match formTier & formReason');

  // Also verify Farewell match icon boost
  const sFw = createSeason(0, seeded(84082), null, { coach: '测试主帅', seed: 84082, mode: 'tiered' });
  finishInbox(sFw);
  const vetUid = sFw.plan.starters.find(uid => !isKeeper(sFw.world.people[uid]));
  sFw.world.people[vetUid].born = '1991-01-01';
  sFw.world.people[vetUid].honours = [{ id: 'champ', label: '联赛冠军', season: 1 }];
  const planned = planFarewellMatches(sFw, { kind: 'league', round: 15 });
  const fw = planned.find(x => x.uid === vetUid);
  const fwWeek = sFw.weeks.find(w => w.kind === 'league' && w.round === fw.round);
  const fwFix = fwWeek.games.find(g => g.id === fw.fixtureId);
  const cfgFw = prepareCareerMatch3D(sFw, fwWeek, fwFix);
  const vetSim = cfgFw.rosters[cfgFw.humanSide].find(p => p.uid === vetUid);
  assert.ok(vetSim && vetSim.formTier >= 1 && vetSim.formReason === '主场谢幕', 'Farewell match starter receives 主场谢幕 form boost');
  console.log('✓ 1. Pre-match off-pitch form causality (连胜自信 / 反戈旧主 / 主场谢幕) verified');
}

// ── 2. Tiered AI Coach Mid-Match Reactivity (Level 0 Rookie vs Level 2 Elite) ──
{
  let rookieMorphs = 0, rookieEarlyShifts = 0;
  let eliteMorphs = 0, eliteEarlyShifts = 0;

  for (let i = 0; i < 6; i++) {
    for (const [lvl, isElite] of [[0, false], [2, true]]) {
      const w = match(9100 + i, {
        shapes: [0, 1], // Away starts in 4-4-2 (shape 1, not 0 or 7)
        orders: ['attack', 'possession'],
        aiSides: [false, true],
        aiCoachLevels: [1, lvl],
        halfSecs: 60,
        pauseAtHalftime: false,
      });
      // Force Away trailing 0-2 entering 2nd half so AI coach reaction is tested deterministically
      while (w.half === 1 && w.phase !== 'end') tick(w);
      w.score = [2, 0];
      while (w.phase !== 'end') tick(w);

      const shifts = w.log.filter(e => e.type === 'tactic' && e.kind === 'aiShift' && e.team === 1);
      for (const sh of shifts) {
        if (sh.minute < 75) {
          if (isElite) eliteEarlyShifts++;
          else rookieEarlyShifts++;
        }
        if (sh.shape !== 1) {
          if (isElite) eliteMorphs++;
          else rookieMorphs++;
        }
      }
    }
  }
  assert.equal(rookieMorphs, 0, 'Level-0 rookie coach never morphs signature formation mid-match');
  assert.equal(rookieEarlyShifts, 0, 'Level-0 rookie coach does not adapt early (<75m)');
  assert.ok(eliteEarlyShifts >= 6 && eliteMorphs >= 6, `Level-2 elite coach adapts early & morphs formation (early=${eliteEarlyShifts}, morphs=${eliteMorphs})`);
  console.log('✓ 2. Tiered AI coach reactivity (Level-0 rookie vs Level-2 elite) verified');
}

// ── 3. Honest Before/After Live Tactical Review + Personnel Payoff + Save Schema Validation ──
{
  const s = createSeason(0, seeded(84083), null, { coach: '复盘主帅', seed: 84083, mode: 'tiered' });
  finishInbox(s);
  const wk = advanceToNextMatchday(s);
  const fx = wk.games.find(g => g.away !== null && (g.home === 0 || g.away === 0));
  const opp = fx.home === 0 ? fx.away : fx.home;
  const heroUid = s.plan.starters.find(uid => !isKeeper(s.world.people[uid]));
  s.world.people[heroUid].formerClubs = [opp];
  s.world.people[heroUid].attributes[9] = 9;

  const cfg = prepareCareerMatch3D(s, wk, fx);
  const hs = cfg.humanSide;
  // Force causalReason on heroUid so test is 100% deterministic
  cfg.metaByUid[heroUid].causalReason = '反戈旧主';

  // Case A: Honest POSITIVE turnaround review + personnel payoff
  const wPos = match(cfg.seed, {
    rosters: cfg.rosters, benches: cfg.benches, shapes: cfg.shapes, orders: cfg.orders,
    lanes: cfg.lanes, duties: cfg.duties, authority: cfg.authority, aiSides: cfg.aiSides,
    aiCoachLevels: cfg.aiCoachLevels, halfSecs: 40, pauseAtHalftime: true,
  });
  while (wPos.phase !== 'interval' && wPos.phase !== 'end') tick(wPos);
  wPos.score[hs] = 0;
  wPos.score[1 - hs] = 1;
  wPos.maxDeficit[hs] = 1;
  resumeSecondHalf(wPos);
  // Coach makes a bold double tactical change at 46' while trailing 0-1
  setFormation(wPos, hs, (wPos.shapes[hs] + 1) % 10);
  setOrder(wPos, hs, wPos.orders[hs] === 'attack' ? 'wing' : 'attack');
  setLane(wPos, hs, 'right');
  assert.equal(wPos.tacticSnapshots.filter(x => x.side === hs).length, 1, 'Coalesces rapid multi-knob change into 1 tactical snapshot');
  fastFinish(wPos);
  // Ensure turnaround outcome & hero goal after snapshot
  wPos.score[hs] = 2;
  wPos.score[1 - hs] = 1;
  wPos.teamStats[hs].shots += 5;
  const heroSim = wPos.teams[hs].find(p => p.uid === heroUid) || wPos.teams[hs][9];
  wPos.goalRecords.push({
    minute: 78, side: hs, scorerUid: heroSim.uid, scorerNum: heroSim.num, scorerName: heroSim.name,
    assisterUid: wPos.teams[hs][6].uid, assisterNum: wPos.teams[hs][6].num, assisterName: wPos.teams[hs][6].name,
    ownGoal: false, score: hs === 0 ? [2, 1] : [1, 2],
  });
  const resPos = buildCareerResult3D(wPos, cfg);
  assert.equal(resPos.report.is3d, 1, '3D report carries is3d: 1');
  assert.equal(resPos.report.turnaround, 1, 'Tactical comeback sets turnaround: 1');
  assert.ok(resPos.report.coachNotes.some(n => n.includes('临场变招') && n.includes('奏效')), `Expected positive tactical review, got: ${resPos.report.coachNotes}`);
  assert.ok(resPos.report.coachNotes.some(n => n.includes('知人善任') && n.includes('反戈旧主')), `Expected personnel payoff note, got: ${resPos.report.coachNotes}`);

  // Case B: Honest NEGATIVE / INEFFECTIVE tactical review (no sugarcoating!)
  const wNeg = match(cfg.seed + 7, {
    rosters: cfg.rosters, benches: cfg.benches, shapes: cfg.shapes, orders: cfg.orders,
    lanes: cfg.lanes, duties: cfg.duties, authority: cfg.authority, aiSides: cfg.aiSides,
    aiCoachLevels: cfg.aiCoachLevels, halfSecs: 40, pauseAtHalftime: false,
  });
  for (let k = 0; k < 400; k++) tick(wNeg);
  wNeg.score[hs] = 0;
  wNeg.score[1 - hs] = 1;
  const shotsAtPivot = wNeg.teamStats[hs].shots;
  setOrder(wNeg, hs, wNeg.orders[hs] === 'wing' ? 'attack' : 'wing');
  fastFinish(wNeg);
  wNeg.score[hs] = 0;
  wNeg.score[1 - hs] = 1;
  wNeg.teamStats[hs].shots = shotsAtPivot; // 0 shots created after tactical switch!
  const resNeg = buildCareerResult3D(wNeg, cfg);
  assert.ok(resNeg.report.coachNotes.some(n => n.includes('临场变招') && n.includes('仍未破局')), `Expected honest ineffective review, got: ${resNeg.report.coachNotes}`);

  // Persist resPos into career save & verify validateSeason + decode + zero "回合" / zero "建议"!
  for (const gf of wk.games) {
    if (gf.away === null || gf.result) continue;
    if (gf.id === fx.id) {
      assert.equal(recordResult(s, fx.id, resPos), true);
    } else {
      recordResult(s, gf.id, {
        home: 1, away: 0, penaltyWinner: wk.kind === 'cup' ? gf.home : undefined,
        cards: { [gf.home]: {}, [gf.away]: {} }, energy: { [gf.home]: {}, [gf.away]: {} },
        appearances: {}, report: { is3d: 1, goals: [], counts: [[6, 5, 35], [4, 4, 28]], metrics: [[3, 25, 2, 2, 1, 0], [1, 20, 0, 0, 0, 0]] },
      });
    }
  }
  validateSeason(s);
  validateDirector(s);
  const decoded = decode(JSON.stringify(s));
  assert.equal(decoded.weeks[0].games.find(g => g.id === fx.id).report.is3d, 1);

  // Verify matchDiagnosis & studio.js calendar detail have ZERO "回合" and ZERO prescriptive "建议"!
  const savedFx = s.weeks.flatMap(w => w.games).find(g => g.id === fx.id);
  // Also test high fatigue / cards / cold / late goals branches in matchDiagnosis
  const stressFx = structuredClone(savedFx);
  stressFx.result = { home: hs === 0 ? 0 : 3, away: hs === 1 ? 0 : 3 };
  stressFx.cards = { [s.club]: { [heroUid]: 'red' } };
  stressFx.report.metrics[hs] = [1, 18, 4, 3, 0, 0];
  stressFx.report.goals = [
    [62, opp, null, hs === 0 ? 0 : 1, hs === 1 ? 0 : 1, 'goal', 9],
    [81, opp, null, hs === 0 ? 0 : 2, hs === 1 ? 0 : 2, 'goal', 10],
  ];
  const diag = matchDiagnosis(s, stressFx);
  for (const line of diag.lines) {
    assert.ok(!line.includes('回合'), `Turn-based relic leaked in matchDiagnosis: ${line}`);
    assert.ok(!line.includes('建议'), `Prescriptive advice leaked in matchDiagnosis: ${line}`);
  }
  const calHtml = office(s, 'calendar', 1, heroUid, { matchReportId: fx.id });
  assert.ok(calHtml.includes('78′') && !calHtml.includes('第 78 回合') && !calHtml.includes('回合'), 'Calendar report displays football minutes (78′) with zero 回合 relics');
  console.log('✓ 3. Honest before/after tactical review, personnel payoff, save validation & zero 回合/建议 relics verified');
}

// ── 4. Live-Tape Audio SFX Markers & Goal Assister Metadata + Replaceable Audio Wiring ──
{
  let foundAssistedGoal = null;
  let totalKickFx = 0, totalSaveFx = 0, totalFoulFx = 0;
  for (let seed = 1; seed <= 12; seed++) {
    const w = match(seed * 137, { halfSecs: 90, pauseAtHalftime: true });
    const clip = createLiveStream(w);
    while (w.phase !== 'interval' && w.phase !== 'end') clip.stepOne();
    if (w.phase === 'interval') { resumeSecondHalf(w); clip.recordFrame(); }
    while (w.phase !== 'end') clip.stepOne();
    totalKickFx += clip.fxEvents.filter(e => e.type === 'kick').length;
    totalSaveFx += clip.fxEvents.filter(e => e.type === 'save').length;
    totalFoulFx += clip.fxEvents.filter(e => e.type === 'foul').length;
    const gWithAssist = clip.goals.find(g => !g.ownGoal && g.assisterName && g.assisterNum);
    if (gWithAssist && !foundAssistedGoal) foundAssistedGoal = gWithAssist;
  }
  assert.ok(totalKickFx > 80, `Expected crisp kick fxEvents, got ${totalKickFx}`);
  assert.ok(totalSaveFx > 10, `Expected save/block fxEvents, got ${totalSaveFx}`);
  assert.ok(totalFoulFx > 3, `Expected foul/offside whistle fxEvents, got ${totalFoulFx}`);
  assert.ok(foundAssistedGoal, 'Expected assisted goal in clip.goals carrying assisterNum & assisterName');

  // Verify match3d.html, match3d.js & assets/audio/manifest.json replaceable audio wiring
  const html = fs.readFileSync(path.resolve('src/game/match3d/match3d.html'), 'utf8');
  const js = fs.readFileSync(path.resolve('src/game/match3d/match3d.js'), 'utf8');
  const manifest = JSON.parse(fs.readFileSync(path.resolve('src/game/assets/audio/manifest.json'), 'utf8'));
  assert.ok(html.includes('id="sfxBtn"') && html.includes('id="bgmBtn"') && /\?v=8\.4c(?:[89]|\d{2,})/.test(html), 'match3d.html includes audio buttons and >=8.4c8 cache version');
  assert.ok(js.includes("loadAudioManifest('./assets/audio/')") && js.includes("playMatchCue('whistle_start')") && js.includes("playMatchCue('goal')"), 'match3d.js wires replaceable audio engine cues');
  for (const key of ['bgm', 'kick', 'goal', 'whistle_start', 'whistle_foul', 'whistle_half', 'whistle_end', 'save', 'shout_good', 'shout_bad', 'ceremony']) {
    assert.ok(manifest[key]?.file, `src/game/assets/audio/manifest.json contains replaceable entry for ${key}`);
    assert.ok(fs.existsSync(path.resolve('src/game/assets/audio', manifest[key].file)), `Audio asset exists: ${manifest[key].file}`);
  }
  console.log(`✓ 4. Audio SFX events (kick=${totalKickFx}, save=${totalSaveFx}, foul=${totalFoulFx}), goal assisters (#${foundAssistedGoal.assisterNum} ${foundAssistedGoal.assisterName} -> #${foundAssistedGoal.scorerNum} ${foundAssistedGoal.scorerName}) & replaceable manifest verified`);
}

console.log('TEST9_V84C8_CAUSALITY_AUDIO_AND_REVIEW_OK');
