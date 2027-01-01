import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createSeason, currentWeek, table } from '../../src/game/competition/season.js';
import { advanceDate, answer, waiting } from '../../src/game/competition/calendar.js';
import { seeded } from '../../src/game/competition/world.js';
import { blocked, response, resolveChapter } from '../../src/game/competition/life-game.js';
import { prepareCareerMatch3D } from '../../src/game/competition/career-bridge.js';
import { depth, gap, obeyFactor } from '../../src/game/match3d/sim/world.mjs';
import { match, tick, fastFinish, setOrder, setLane, setFormation } from '../../src/game/match3d/sim/rules.mjs';
import { createLiveStream } from '../../src/game/match3d/live-tape.js';

function finishInbox(s) {
  let guard = 0;
  while (guard++ < 120) {
    if (s.ceremonies?.length) s.ceremonies = [];
    if (blocked(s)) {
      if (s.life?.note) { s.life.note = null; continue; }
      if (s.life?.stage) { resolveChapter(s, s.life.stage.id, 0); continue; }
      if (s.life?.queue?.length) { response(s, s.life.queue[0].id, 0); continue; }
    }
    const m = waiting(s);
    if (m) { answer(s, m.id, m.choices[0][0]); continue; }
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

function cloneRosters(rosters, mutator) {
  return rosters.map((team, side) => team.map((p, idx) => {
    const c = { ...p, attributes: p.attributes.slice(), preferences: { ...(p.preferences || {}) } };
    if (mutator) mutator(c, side, idx);
    return c;
  }));
}

console.log('=== V8.4-C.9 Pro Ball Mastery, Human Positional Defense, Distinct Tactics & Obedience Suite ===');

const sSuper = createSeason(0, seeded(84901), null, { coach: '英超主帅', seed: 84901, mode: 'tiered' });
finishInbox(sSuper);
const wkSuper = advanceToNextMatchday(sSuper);
const superGames = wkSuper.games.filter(g => g.away !== null);

const sDiv2 = createSeason(22, seeded(84902), null, { coach: '乙级主帅', seed: 84902, mode: 'tiered' });
finishInbox(sDiv2);
const wkDiv2 = advanceToNextMatchday(sDiv2);
const div2Games = wkDiv2.games.filter(g => g.away !== null);

// ── 1. Pro Ball Mastery, Anti-Pinball Friendly-Fire & Anti-Swarm Defense (Super vs Div2) ──
{
  function auditTier(s, wk, games, nMatches, baseSeed) {
    let friendlyDeflects = 0, friendlyNonTarget = 0, hardArrivals = 0, loose = 0;
    let passes = 0, passesOk = 0, swarm3DefFrames = 0, swarm3OpenFrames = 0, openDefFrames = 0, defFrames = 0, looseChasersSum = 0, looseFrames = 0;
    for (let i = 0; i < nMatches; i++) {
      const fx = games[i % games.length];
      const cfg = prepareCareerMatch3D(s, wk, fx);
      const w = match(baseSeed + i * 37, {
        rosters: cfg.rosters, benches: cfg.benches, shapes: cfg.shapes,
        orders: cfg.orders, lanes: cfg.lanes, duties: cfg.duties,
        authority: cfg.authority, aiSides: [false, false],
        halfSecs: 120, pauseAtHalftime: false,
      });
      let cursor = 0, stepN = 0;
      while (w.phase !== 'end') {
        const prevF = w.flight ? { ...w.flight } : null;
        tick(w);
        stepN++;
        while (cursor < w.log.length) {
          const ev = w.log[cursor++];
          if (ev.type === 'deflect') {
            const p = w.by[ev.id];
            if (prevF && p && prevF.s === p.s) {
              friendlyDeflects++;
              if (prevF.to && prevF.to !== p.id) friendlyNonTarget++;
            }
          } else if (ev.type === 'trap') {
            if (ev.inSpeed > 14.5) hardArrivals++;
            const p = w.by[ev.id];
            if (prevF && p && prevF.s === p.s && prevF.to && prevF.to !== p.id) friendlyNonTarget++;
          } else if (ev.type === 'loose') {
            loose++;
          }
        }
        if (stepN % 20 === 0 && w.phase === 'open') {
          if (w.own) {
            defFrames++;
            const defS = 1 - w.own.s;
            const bX = depth(w, defS, w.ball.x);
            const defs = w.teams[defS].filter(p => p.i && !p.out);
            const near5 = defs.filter(p => gap(p, w.ball) <= 5.0).length;
            if (near5 >= 3) swarm3DefFrames++;
            if (bX >= 22) {
              openDefFrames++;
              if (near5 >= 3) swarm3OpenFrames++;
            }
          } else {
            looseFrames++;
            const chasers = w.players.filter(p => p.i && !p.out && (p.job === 'race' || p.job === 'receive-run' || p.job === 'second')).length;
            looseChasersSum += chasers;
          }
        }
      }
      passes += w.teamStats[0].passes + w.teamStats[1].passes;
      passesOk += w.teamStats[0].passesOk + w.teamStats[1].passesOk;
    }
    return {
      friendlyDeflectsPM: +(friendlyDeflects / nMatches).toFixed(2),
      friendlyNonTargetPM: +(friendlyNonTarget / nMatches).toFixed(2),
      hardArrivalsPM: +(hardArrivals / nMatches).toFixed(1),
      loosePM: +(loose / nMatches).toFixed(2),
      passAccPct: +(passesOk * 100 / Math.max(1, passes)).toFixed(1),
      swarm3OpenFieldPct: +(swarm3OpenFrames * 100 / Math.max(1, openDefFrames)).toFixed(1),
      swarm3AllPct: +(swarm3DefFrames * 100 / Math.max(1, defFrames)).toFixed(1),
      avgLooseChasersBothSides: +(looseChasersSum / Math.max(1, looseFrames)).toFixed(2),
    };
  }

  const superRes = auditTier(sSuper, wkSuper, superGames, 12, 91000);
  const div2Res = auditTier(sDiv2, wkDiv2, div2Games, 12, 92000);
  console.log('TEST1_PRO_BALL_MASTERY_AND_ANTI_SWARM_OK', { superRes, div2Res });

  assert(superRes.friendlyDeflectsPM <= 0.30, `Friendly-fire teammate deflections must be near zero <=0.30/match (was 1.13, got ${superRes.friendlyDeflectsPM})`);
  assert(superRes.friendlyNonTargetPM <= 2.2, `Non-target teammate pass collisions must drop sharply <=2.2/match (was 5.4, got ${superRes.friendlyNonTargetPM})`);
  assert(superRes.hardArrivalsPM <= 22.0, `Overhit cannonball arrivals (>14.5m/s) must drop sharply <=22/match (was 40.9, got ${superRes.hardArrivalsPM})`);
  assert(superRes.loosePM <= 6.5, `Self-fumble loose drops must drop sharply <=6.5/match (was 13.8, got ${superRes.loosePM})`);
  assert(superRes.swarm3OpenFieldPct <= 6.5 && superRes.swarm3AllPct <= 11.0, `3+ defenders clumping within 5m in open field must stay <=6.5% (got open=${superRes.swarm3OpenFieldPct}%, all=${superRes.swarm3AllPct}%)`);
  assert(superRes.avgLooseChasersBothSides <= 3.2, `Total chasers across BOTH teams on in-flight/loose balls must stay disciplined <=3.2 (got ${superRes.avgLooseChasersBothSides})`);
  assert(superRes.passAccPct >= 80.0 && div2Res.passAccPct >= 73.0, `Both Super (${superRes.passAccPct}%) and Div2 (${div2Res.passAccPct}%) must uphold pro baseline`);
  assert(superRes.passAccPct > div2Res.passAccPct + 2.0, `Super League pass accuracy (${superRes.passAccPct}%) must clearly outclass Div2 (${div2Res.passAccPct}%)`);
}

// ── 2. Unmistakable 5-Order Spatial & Behavioral Staircase ──
{
  const baseCfg = prepareCareerMatch3D(sSuper, wkSuper, superGames[0]);
  const orders = ['attack', 'possession', 'wing', 'counter', 'defend'];
  const rep = {};
  for (const ord of orders) {
    let defLineSum = 0, defN = 0, attWidthSum = 0, attN = 0;
    let passes = 0, shortP = 0, crosses = 0, counterP = 0, highReg = 0;
    const N = 8;
    for (let i = 0; i < N; i++) {
      const w = match(93000 + i * 43, {
        rosters: cloneRosters(baseCfg.rosters), benches: cloneRosters(baseCfg.benches),
        shapes: [0, 1], orders: [ord, 'balanced'], lanes: ['balanced', 'balanced'],
        aiSides: [false, false], halfSecs: 120, pauseAtHalftime: false,
      });
      let stepN = 0;
      while (w.phase !== 'end') {
        tick(w);
        stepN++;
        if (stepN % 25 === 0 && w.phase === 'open' && w.own) {
          if (w.own.s === 1) {
            const backs = w.teams[0].filter(p => p.i && p.back && !p.out);
            if (backs.length) { defLineSum += backs.reduce((a, p) => a + depth(w, 0, p.x), 0) / backs.length; defN++; }
          } else {
            const atts = w.teams[0].filter(p => p.i && !p.out);
            const zs = atts.map(p => p.z);
            attWidthSum += Math.max(...zs) - Math.min(...zs);
            attN++;
          }
        }
      }
      const st = w.teamStats[0];
      passes += st.passes; shortP += st.shortPasses; crosses += st.crosses;
      counterP += st.counterPasses; highReg += st.highRegains;
    }
    rep[ord] = {
      defLineM: +(defLineSum / Math.max(1, defN)).toFixed(1),
      attWidthM: +(attWidthSum / Math.max(1, attN)).toFixed(1),
      shortPct: +(shortP * 100 / Math.max(1, passes)).toFixed(1),
      crossesPM: +(crosses / N).toFixed(2),
      counterPM: +(counterP / N).toFixed(2),
      highRegPM: +(highReg / N).toFixed(2),
    };
  }
  console.log('TEST2_FIVE_ORDERS_DISTINCT_IDENTITY_OK', rep);
  assert(rep.attack.defLineM >= rep.defend.defLineM + 20.0, `High press defLine (${rep.attack.defLineM}m) must sit >=20m higher than low block (${rep.defend.defLineM}m)`);
  assert(rep.possession.defLineM >= rep.defend.defLineM + 8.0, `Possession defLine (${rep.possession.defLineM}m) must sit >=8m higher than low block (${rep.defend.defLineM}m)`);
  assert(rep.possession.defLineM >= rep.counter.defLineM + 3.0, `Possession defLine (${rep.possession.defLineM}m) must clearly sit higher than counter (${rep.counter.defLineM}m)`);
  assert(rep.possession.shortPct >= rep.wing.shortPct + 18.0, `Possession short-pass % (${rep.possession.shortPct}%) must tower over Wing (${rep.wing.shortPct}%)`);
  assert(rep.wing.attWidthM >= rep.defend.attWidthM + 2.5, `Wing attack width (${rep.wing.attWidthM}m) must stretch wider than Defend (${rep.defend.attWidthM}m)`);
  assert(rep.wing.crossesPM >= rep.possession.crossesPM * 1.8, `Wing crosses (${rep.wing.crossesPM}) must clearly exceed Possession (${rep.possession.crossesPM})`);
  assert(rep.counter.counterPM >= 4.0 && rep.counter.counterPM > rep.possession.counterPM * 3, `Counter must fire distinct vertical counter passes (${rep.counter.counterPM})`);
  assert(rep.attack.highRegPM >= rep.defend.highRegPM * 1.8, `High press regains (${rep.attack.highRegPM}) must strongly exceed Defend (${rep.defend.highRegPM})`);
}

// ── 3. Strong Focus Lane + Obedience Contrast + Discipline Shout Override + Maverick Transparency Events ──
{
  const baseCfg = prepareCareerMatch3D(sSuper, wkSuper, superGames[0]);
  function measureRightLane(xObey, disciplineOn = false, auth = 0.55) {
    let L = 0, C = 0, R = 0, mavCount = 0;
    const N = 10;
    for (let i = 0; i < N; i++) {
      const w = match(94500 + i * 31, {
        rosters: cloneRosters(baseCfg.rosters, (p, side) => {
          if (side === 0) {
            p.preferences.xObey = xObey;
            p.relation = xObey < 0 ? 35 : 70;
          }
        }),
        benches: cloneRosters(baseCfg.benches),
        authority: [auth, 0.55],
        shapes: [0, 0], orders: ['possession', 'balanced'], lanes: ['right', 'balanced'],
        aiSides: [false, false], halfSecs: 120, pauseAtHalftime: false,
      });
      if (disciplineOn) w.disciplineUntil[0] = 999;
      fastFinish(w);
      const lp = w.teamStats[0].lanePasses;
      L += lp.left; C += lp.center; R += lp.right;
      mavCount += w.log.filter(e => e.type === 'maverick' && e.team === 0).length;
    }
    const tot = Math.max(1, L + C + R);
    return {
      leftPct: +(L * 100 / tot).toFixed(1),
      centerPct: +(C * 100 / tot).toFixed(1),
      rightPct: +(R * 100 / tot).toFixed(1),
      maverickEvents: mavCount,
    };
  }

  const highObey = measureRightLane(2, false, 0.85);
  const lowObey = measureRightLane(-2, false, 0.25);
  const lowObeyDisciplined = measureRightLane(-2, true, 0.25);
  console.log('TEST3_FOCUS_LANE_AND_OBEDIENCE_OK', { highObey, lowObey, lowObeyDisciplined });

  assert(highObey.rightPct >= 42.0, `Obedient squad ordered right must strongly concentrate right-lane passes >=42% (got ${highObey.rightPct}%)`);
  assert(highObey.rightPct > lowObey.rightPct + 10.0, `Obedient squad (${highObey.rightPct}%) must execute right lane sharply better than rebellious low-obey squad (${lowObey.rightPct}%)`);
  assert(lowObey.maverickEvents >= 3, `Rebellious low-obey squad must emit transparent maverick defiance cues (got ${lowObey.maverickEvents})`);
  assert(highObey.maverickEvents === 0, `Obedient squad must emit 0 maverick defiance events (got ${highObey.maverickEvents})`);
  assert(lowObeyDisciplined.rightPct > lowObey.rightPct + 6.0, `Discipline shout must visibly pull rebellious squad back into right-lane execution (${lowObeyDisciplined.rightPct}% vs ${lowObey.rightPct}%)`);
}

// ── 4. Instant Wake-Up on Tactic Change + Live-Tape Maverick Forwarding + Auto-Closing UI Flash Wiring ──
{
  const baseCfg = prepareCareerMatch3D(sSuper, wkSuper, superGames[0]);
  const w = match(95501, {
    rosters: cloneRosters(baseCfg.rosters, (p, side) => { if (side === 0) p.preferences.xObey = p.num % 2 ? 2 : -2; }),
    benches: cloneRosters(baseCfg.benches),
    shapes: [0, 0], orders: ['possession', 'balanced'], lanes: ['balanced', 'balanced'],
    authority: [0.6, 0.6], halfSecs: 90, pauseAtHalftime: false,
  });
  const clip = createLiveStream(w);
  for (let i = 0; i < 60; i++) clip.stepOne();
  for (const p of w.teams[0]) if (p.i) p.next = w.t + 0.50;
  assert(setOrder(w, 0, 'wing'));
  assert(setLane(w, 0, 'right'));
  assert(setFormation(w, 0, 3));
  const obedWoke = w.teams[0].filter(p => p.i && obeyFactor(w, p) >= 0.80 && p.next <= w.t + 0.12).length;
  const mavLag = w.teams[0].filter(p => p.i && obeyFactor(w, p) < 0.76 && p.next > w.t + 0.15).length;
  assert(obedWoke >= 4, `Obedient players must wake immediately on tactic change (got ${obedWoke})`);
  assert(mavLag >= 3, `Low-obedience mavericks should respond noticeably slower (got ${mavLag})`);
  assert(Array.isArray(clip.maverickEvents), 'live-tape stream must expose maverickEvents');

  const html = fs.readFileSync(new URL('../../src/game/match3d/match3d.html', import.meta.url), 'utf8');
  const css = fs.readFileSync(new URL('../../src/game/match3d/match3d.css', import.meta.url), 'utf8');
  const js = fs.readFileSync(new URL('../../src/game/match3d/match3d.js', import.meta.url), 'utf8');
  assert(html.includes('id="tacticFlash"') && /v=8\.4c(9|10)/.test(html), 'match3d.html must include #tacticFlash & v=8.4c9+');
  assert(css.includes('#tacticFlash') && css.includes('tacticFlashAnim') && css.includes('data-tone="maverick"'), 'match3d.css must style #tacticFlash and maverick toast');
  assert(js.includes('triggerTacticFlash') && js.includes('buildTacticObedienceInfo') && js.includes('maverickEvents'), 'match3d.js must wire auto-closing tactical flash and maverick obedience cues');
  console.log('TEST4_WAKEUP_AND_UI_FLASH_WIRING_OK', { obedWoke, mavLag });
}

console.log('ALL_V84C9_PRO_FEEL_AND_TACTICS_CHECKS_PASSED');
