import { createGame } from '../runtime.js';
import { PITCH } from '../config/pitch.default.js';

export const ENGINE_L = PITCH.width;   // 116.052631578947
export const ENGINE_W = PITCH.height;  // 80.3636363636364
export const WORLD_L = 105;
export const WORLD_W = 68;
export const BALL_RADIUS = 0.11;

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const lerp = (a, b, t) => a + (b - a) * t;

export function engineToWorld(ex, ey, ez = 0) {
  return {
    x: ((ex / ENGINE_L) - 0.5) * WORLD_L,
    y: BALL_RADIUS + Math.max(0, ez) * 1.15,
    z: ((ey / ENGINE_W) - 0.5) * WORLD_W,
  };
}

export function createHeadlessPlatform() {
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
  return {
    headless: true,
    Math,
    crypto: globalThis.crypto,
    document: { createElement: () => ({ ...node }), getElementById: () => ({ ...node }) },
    window: {},
    innerWidth: 1920,
    innerHeight: 1080,
    addEventListener: noop,
    Image: class {},
    Audio: class { play() { return Promise.resolve(); } pause() {} },
    requestAnimationFrame: noop,
    performance: { now: () => 0 },
    location: { search: '' },
    records: { update: noop, archive: noop, newMatch: noop },
    setTimeout: noop,
    clearTimeout: noop,
  };
}

function mapActionKind(player, event, isCarrier, staminaNorm) {
  const pose = typeof player.motionPose === 'string' ? player.motionPose : '';
  const poseKey = pose || (typeof player.motionPose === 'object' ? player.motionPose?.kind : '');
  const ev = event;
  const isActor = ev?.actor === player;
  const isDef = ev?.contact?.challenger === player || ev?.result?.blocker === player || ev?.result?.opponent === player;
  const isKeeper = Boolean(player.role?.includes('门将'));
  const phase = ev && ev.duration > 0 ? clamp(ev.elapsed / ev.duration, 0, 1) : 0.5;

  if (ev?.result?.outcome === 'goal' && ev.elapsed >= (ev.impactTime ?? ev.duration * 0.6)) {
    if (player.side === ev.side) return { kind: 'celebrate', phase, diveDir: 0, diveHeight: 0 };
  }
  if (isKeeper && ev?.type === 'shoot' && ev.elapsed >= (ev.releaseTime ?? 0.2)) {
    if (['saved', 'goal', 'blocked'].includes(ev.result?.outcome) || Math.abs(poseKey === 'save' ? 1 : 0)) {
      const targetZ = ((ev.end?.y ?? ENGINE_W / 2) / ENGINE_W - 0.5) * WORLD_W;
      const kpZ = ((player.y / ENGINE_W) - 0.5) * WORLD_W;
      const diveDir = (player.side === 0 ? 1 : -1) * (targetZ - kpZ >= 0 ? 1 : -1);
      const diveHeight = clamp((ev.result?.impactPoint?.z ?? 0.85), 0.3, 1.8);
      return { kind: 'gk_dive', phase: clamp((ev.elapsed - (ev.releaseTime ?? 0.1)) / Math.max(0.35, ev.duration - (ev.releaseTime ?? 0.1)), 0, 1), diveDir, diveHeight };
    }
  }
  if (isActor && ev?.type === 'shoot') return { kind: 'shoot', phase, diveDir: 0, diveHeight: 0 };
  if (isActor && ev?.type === 'pass') {
    if (ev.v434Preparation?.kind === 'throw_in') return { kind: 'throw_in', phase, diveDir: 0, diveHeight: 0 };
    return { kind: 'pass', phase, diveDir: 0, diveHeight: 0 };
  }
  if (ev?.result?.aerial && (isActor || isDef)) {
    return { kind: 'header', phase, diveDir: 0, diveHeight: 0 };
  }
  if (isDef && ev?.type === 'tackle') {
    const isSlide = ev.trace?.animations?.some(a => /slide/i.test(a.kind || '')) || phase > 0.25 && phase < 0.82 && ev.result?.outcome !== 'failed';
    return { kind: isSlide ? 'slide' : 'tackle', phase, diveDir: 0, diveHeight: 0 };
  }
  if (isActor && ev?.type === 'duel') return { kind: 'feint', phase, diveDir: 0, diveHeight: 0 };
  if (poseKey === 'control') return { kind: 'control', phase, diveDir: 0, diveHeight: 0 };
  if (poseKey === 'save' || poseKey === 'save_down') return { kind: 'gk_dive', phase, diveDir: 1, diveHeight: 0.9 };
  if (poseKey === 'celebrate') return { kind: 'celebrate', phase, diveDir: 0, diveHeight: 0 };
  if (poseKey === 'fatigue' || staminaNorm < 0.24) return { kind: 'fatigue', phase, diveDir: 0, diveHeight: 0 };
  if (isCarrier) return { kind: 'dribble', phase, diveDir: 0, diveHeight: 0 };
  return { kind: '', phase, diveDir: 0, diveHeight: 0 };
}

export function createEngineBridge({ teamCodes = ['HGC', 'JNL'], teamNames = ['海港城', '江南联'] } = {}) {
  let game = null;
  let clock = 0;
  let lastScore = [0, 0];
  let lastEventRef = null;
  let kickEmittedFor = null;
  let saveEmittedFor = null;
  let slideEmittedFor = null;
  let lastPhase = 'setup';
  let showcase = null;
  let showcaseId = 0;
  let actionSeq = 1;
  const actionIds = new Map();
  let lastKnownActions = new Map();

  function buildGame() {
    game = createGame(createHeadlessPlatform());
    game.state.teamNames = [...teamNames];
    game.state.autoPlay = true;
    game.state.playbackTempo = 1.0;
    lastScore = [0, 0];
    lastEventRef = null;
    kickEmittedFor = null;
    saveEmittedFor = null;
    slideEmittedFor = null;
    lastPhase = game.state.phase;
    showcase = null;
    actionIds.clear();
    lastKnownActions.clear();
    game.startMatch();
  }
  buildGame();

  function getRosterMeta() {
    return [0, 1].map(side => game.teams[side].map((p, idx) => ({
      key: `${side}-${idx}`,
      side,
      num: p.num,
      name: p.displayName || `${p.num}号`,
      role: p.role || '球员',
      isKeeper: Boolean(p.role?.includes('门将')),
      seed: p.num + side * 41,
    })));
  }

  function triggerShowcase(kind) {
    if (!['goal', 'save', 'slide'].includes(kind)) return false;
    showcaseId++;
    showcase = {
      kind,
      id: showcaseId,
      t: 0,
      dur: kind === 'goal' ? 3.8 : kind === 'save' ? 3.4 : 3.3,
      kicked: false,
      shot: false,
      scored: false,
      saved: false,
      slid: false,
    };
    return true;
  }

  function sampleShowcase(dt, events) {
    showcase.t += dt;
    const t = showcase.t;
    const kind = showcase.kind;

    // Start from natural live positions so all 22 players stay believable
    const base = sampleLivePlayers();
    const byKey = new Map(base.map(p => [p.key, p]));
    const ball = { x: 24, y: BALL_RADIUS, z: 0 };
    let activeKey = '0-9';
    let carrierKey = null;

    if (kind === 'goal') {
      // Choreographed EA FC attack: #8 pass -> #10 陆锋 first-touch trap -> thunderous top-corner goal + GK dive
      const passer = byKey.get('0-7') || byKey.get('0-6');
      const striker = byKey.get('0-9') || byKey.get('0-10');
      const def = byKey.get('1-3') || byKey.get('1-2');
      const keeper = byKey.get('1-0');
      const shotAt = 1.65;
      const goalAt = 2.18;

      if (passer) {
        passer.x = lerp(24, 28, clamp(t / 1.1, 0, 1));
        passer.z = lerp(9.5, 8.2, clamp(t / 1.1, 0, 1));
        passer.facingYaw = Math.atan2(35 - passer.x, -2 - passer.z);
        if (t < 0.75) { passer.actionKind = 'pass'; passer.actionPhase = clamp(t / 0.75, 0, 1); carrierKey = passer.key; }
      }
      if (striker) {
        striker.x = t < 1.9 ? lerp(29, 39.2, clamp(t / 1.6, 0, 1)) : lerp(39.2, 43.2, clamp((t - 1.9) / 1.8, 0, 1));
        striker.z = t < 2.2 ? lerp(-1.5, 2.2, clamp(t / 1.6, 0, 1)) : lerp(2.2, 8.5, clamp((t - 2.2) / 1.5, 0, 1));
        striker.facingYaw = t < 2.25 ? Math.atan2(52.5 - striker.x, -1.8 - striker.z) : Math.atan2(3, 6);
        activeKey = striker.key;
        if (t >= 0.85 && t < 1.25) { striker.actionKind = 'control'; striker.actionPhase = (t - 0.85) / 0.4; carrierKey = striker.key; }
        else if (t >= 1.25 && t < 1.48) { striker.actionKind = 'dribble'; striker.actionPhase = (t - 1.25) / 0.23; carrierKey = striker.key; }
        else if (t >= 1.48 && t < 2.12) { striker.actionKind = 'shoot'; striker.actionPhase = (t - 1.48) / 0.64; carrierKey = t < shotAt ? striker.key : null; }
        else if (t >= goalAt) { striker.actionKind = 'celebrate'; striker.actionPhase = 0.5; }
      }
      if (def) {
        def.x = lerp(37.5, 41.2, clamp(t / 1.85, 0, 1));
        def.z = lerp(-3.0, 0.2, clamp(t / 1.85, 0, 1));
        def.facingYaw = Math.atan2((striker?.x ?? 38) - def.x, (striker?.z ?? 2) - def.z);
        if (t > 1.35 && t < 2.05) { def.actionKind = 'tackle'; def.actionPhase = (t - 1.35) / 0.7; }
      }
      if (keeper) {
        keeper.x = t < shotAt ? 50.8 : lerp(50.8, 51.3, clamp((t - shotAt) / 0.55, 0, 1));
        keeper.z = t < shotAt ? lerp(0.5, 0.1, clamp(t / shotAt, 0, 1)) : lerp(0.1, -2.15, clamp((t - shotAt) / 0.6, 0, 1));
        keeper.facingYaw = -Math.PI / 2;
        if (t >= shotAt + 0.05 && t < goalAt + 0.75) {
          keeper.actionKind = 'gk_dive';
          keeper.actionPhase = clamp((t - (shotAt + 0.05)) / 0.9, 0, 1);
          keeper.diveDir = 1;
          keeper.diveHeight = 1.45;
        }
      }

      if (t < 0.35) { ball.x = 24.5; ball.z = 9.0; }
      else if (t < 0.92) {
        const u = (t - 0.35) / 0.57;
        ball.x = lerp(24.5, 34.4, u);
        ball.z = lerp(9.0, 0.7, u);
        ball.y = BALL_RADIUS + Math.sin(u * Math.PI) * 0.65;
        if (!showcase.kicked) { showcase.kicked = true; events.justKicked = true; }
      } else if (t < shotAt) {
        ball.x = (striker?.x ?? 37) + 0.65;
        ball.z = (striker?.z ?? 1.5) - 0.25;
      } else if (t < goalAt) {
        const u = (t - shotAt) / (goalAt - shotAt);
        ball.x = lerp(39.4, 52.8, u);
        ball.z = lerp(2.0, -2.15, u);
        ball.y = lerp(BALL_RADIUS + 0.1, 1.88, Math.pow(u, 0.75)) + Math.sin(u * Math.PI) * 0.25;
        if (!showcase.shot) { showcase.shot = true; events.justKicked = true; }
      } else {
        const u = clamp((t - goalAt) / 0.55, 0, 1);
        ball.x = lerp(52.8, 54.4, u);
        ball.z = lerp(-2.15, -2.05, u);
        ball.y = Math.max(BALL_RADIUS, lerp(1.88, BALL_RADIUS, u * u));
        if (!showcase.scored) {
          showcase.scored = true;
          events.justScored = true;
          events.goalSide = 1;
          events.goalHitZ = -2.15;
          events.goalHitY = 1.88;
          events.goalScorer = striker || { x: 40, z: 2, name: '陆锋', num: 10, side: 0 };
        }
      }
      if (t >= showcase.dur) showcase = null;
    } else if (kind === 'save') {
      const striker = byKey.get('0-9') || byKey.get('0-10');
      const keeper = byKey.get('1-0');
      const shotAt = 1.15;
      const saveAt = 1.72;
      if (striker) {
        striker.x = lerp(31, 35.8, clamp(t / 1.15, 0, 1));
        striker.z = lerp(-8.5, -5.8, clamp(t / 1.15, 0, 1));
        striker.facingYaw = Math.atan2(52.5 - striker.x, -2.6 - striker.z);
        activeKey = striker.key;
        if (t < 0.85) { striker.actionKind = 'dribble'; striker.actionPhase = (t * 2) % 1; carrierKey = striker.key; }
        else if (t < 1.65) { striker.actionKind = 'shoot'; striker.actionPhase = (t - 0.85) / 0.8; carrierKey = t < shotAt ? striker.key : null; }
      }
      if (keeper) {
        keeper.x = 50.6;
        keeper.z = t < shotAt ? -0.4 : lerp(-0.4, -3.15, clamp((t - shotAt) / 0.62, 0, 1));
        keeper.facingYaw = -Math.PI / 2;
        if (t >= shotAt - 0.05 && t < 2.8) {
          keeper.actionKind = 'gk_dive';
          keeper.actionPhase = clamp((t - (shotAt - 0.05)) / 1.1, 0, 1);
          keeper.diveDir = 1;
          keeper.diveHeight = 1.75;
        }
        activeKey = t >= shotAt ? keeper.key : activeKey;
      }
      if (t < shotAt) {
        ball.x = (striker?.x ?? 34) + 0.7;
        ball.z = (striker?.z ?? -6.5) + 0.25;
      } else if (t < saveAt) {
        const u = (t - shotAt) / (saveAt - shotAt);
        ball.x = lerp(36.3, 50.9, u);
        ball.z = lerp(-5.5, -2.95, u);
        ball.y = lerp(BALL_RADIUS + 0.1, 1.92, u) + Math.sin(u * Math.PI) * 0.45;
        if (!showcase.shot) { showcase.shot = true; events.justKicked = true; }
      } else {
        const u = clamp((t - saveAt) / 1.4, 0, 1);
        ball.x = lerp(50.9, 44.5, u);
        ball.z = lerp(-2.95, -14.8, u);
        ball.y = Math.max(BALL_RADIUS, lerp(1.92, BALL_RADIUS, u * u) + Math.sin(u * Math.PI) * 0.75);
        if (!showcase.saved) { showcase.saved = true; events.justSaved = true; }
      }
      if (t >= showcase.dur) showcase = null;
    } else if (kind === 'slide') {
      const winger = byKey.get('0-10') || byKey.get('0-9');
      const def = byKey.get('1-2') || byKey.get('1-3');
      const slideAt = 1.2;
      if (winger) {
        winger.x = lerp(2, 22.5, clamp(t / 2.2, 0, 1));
        winger.z = lerp(19.5, 18.2, clamp(t / 2.2, 0, 1));
        winger.facingYaw = Math.PI / 2;
        activeKey = winger.key;
        if (t < 1.55) { winger.actionKind = 'dribble'; winger.actionPhase = (t * 2) % 1; carrierKey = winger.key; }
        else { winger.actionKind = 'feint'; winger.actionPhase = clamp((t - 1.55) / 0.7, 0, 1); }
      }
      if (def) {
        def.x = t < slideAt ? lerp(11, 14.5, t / slideAt) : lerp(14.5, 19.6, clamp((t - slideAt) / 0.9, 0, 1));
        def.z = t < slideAt ? lerp(11.5, 15.8, t / slideAt) : lerp(15.8, 19.3, clamp((t - slideAt) / 0.9, 0, 1));
        def.facingYaw = Math.atan2(19 - def.x, 19 - def.z);
        if (t >= slideAt && t < slideAt + 1.35) {
          def.actionKind = 'slide';
          def.actionPhase = clamp((t - slideAt) / 1.35, 0, 1);
          activeKey = def.key;
          if (!showcase.slid && t >= slideAt + 0.16) { showcase.slid = true; events.justSlid = true; }
        }
      }
      if (t < slideAt + 0.38) {
        ball.x = (winger?.x ?? 14) + 0.85;
        ball.z = (winger?.z ?? 18.5);
      } else {
        const u = clamp((t - (slideAt + 0.38)) / 1.25, 0, 1);
        ball.x = lerp(16.8, 25.5, u);
        ball.z = lerp(18.7, 29.0, u);
        ball.y = BALL_RADIUS + Math.sin(u * Math.PI) * 0.45;
      }
      if (t >= showcase.dur) showcase = null;
    }

    // Add gentle actionId bump for transitions so turf sprays fire reliably
    for (const p of base) {
      const prev = lastKnownActions.get(p.key);
      if (p.actionKind && p.actionKind !== prev) actionIds.set(p.key, ++actionSeq);
      lastKnownActions.set(p.key, p.actionKind);
      p.actionId = actionIds.get(p.key) || 1;
      p.isCarrier = p.key === carrierKey;
      p.isActive = p.key === activeKey;
    }

    // Referee jogs near play
    const ref = {
      key: 'ref', side: -1, num: 0, name: '主裁判', role: '裁判', isKeeper: false, isRef: true,
      x: clamp(ball.x - 8, -42, 42),
      y: 0,
      z: clamp(ball.z - 9, -28, 28),
      facingYaw: Math.atan2(ball.x - (ball.x - 8), ball.z - (ball.z - 9)),
      actionKind: '', actionPhase: 0, stamina: 1, isCarrier: false, isActive: false,
    };

    const score = [...game.state.score];
    if (showcase?.scored || (kind === 'goal' && events.justScored)) {
      // Visual score bump inside preview banner only (do not mutate engine state)
    }

    return {
      mode: `showcase_${kind}`,
      clockSec: Math.floor((game.state.round - 1) * (90 * 60 / 80)),
      score: kind === 'goal' && showcase?.scored ? [score[0] + 1, score[1]] : score,
      teamCodes,
      teamNames,
      ball,
      players: base,
      referee: ref,
      activePlayer: base.find(p => p.isActive) || base[0],
      events,
      label: kind === 'goal' ? '动作演示 · 抽射破门' : kind === 'save' ? '动作演示 · 飞身扑救' : '动作演示 · 倒地滑铲',
    };
  }

  function sampleLivePlayers() {
    const out = [];
    const ev = game.state.event;
    const carrier = game.state.carrier;
    for (const side of [0, 1]) {
      game.teams[side].forEach((p, idx) => {
        const key = `${side}-${idx}`;
        const pos = engineToWorld(p.x, p.y, 0);
        const dir = p.motionDirection || { x: side === 0 ? 1 : -1, y: 0 };
        const facingYaw = Math.atan2(dir.x, dir.y);
        const stNorm = clamp((p.currentStamina ?? 85) / 100, 0, 1);
        const isCarrier = p === carrier;
        const mapped = mapActionKind(p, ev, isCarrier, stNorm);
        const prev = lastKnownActions.get(key);
        if (mapped.kind && mapped.kind !== prev) actionIds.set(key, ++actionSeq);
        lastKnownActions.set(key, mapped.kind);
        out.push({
          key,
          side,
          num: p.num,
          name: p.displayName || `${p.num}号`,
          role: p.role || '球员',
          isKeeper: Boolean(p.role?.includes('门将')),
          x: pos.x,
          y: 0,
          z: pos.z,
          facingYaw,
          stamina: stNorm,
          isCarrier,
          isActive: isCarrier || ev?.actor === p,
          actionKind: mapped.kind,
          actionPhase: mapped.phase,
          actionId: actionIds.get(key) || 1,
          diveDir: mapped.diveDir,
          diveHeight: mapped.diveHeight,
        });
      });
    }
    return out;
  }

  function step(dt) {
    const safeDt = clamp(dt || 0.016, 0.001, 0.05);
    clock += safeDt;
    const events = {
      justKicked: false,
      justScored: false,
      justSaved: false,
      justSlid: false,
      justWhistled: false,
      goalSide: 1,
      goalHitZ: 0,
      goalHitY: 1.2,
      goalScorer: null,
    };

    if (showcase) {
      return sampleShowcase(safeDt, events);
    }

    const s = game.state;
    // Advance match engine seamlessly
    if (s.phase === 'end') {
      buildGame();
      events.justWhistled = true;
    } else if (s.phase === 'setup') {
      game.startMatch();
      events.justWhistled = true;
    } else if (s.phase === 'halftime') {
      game.resumeSecondHalf();
      events.justWhistled = true;
    } else if (s.phase === 'tactics') {
      game.advanceRound();
    } else if (s.phase === 'autoWait') {
      s.timer -= safeDt * 1.4;
      if (s.timer <= 0) game.chooseAutoAction(s.nextSide);
    } else if (s.phase === 'resolving' && s.event) {
      const ev = s.event;
      ev.elapsed += safeDt;
      game.updateEventMotion(ev);
      if (ev !== lastEventRef) {
        lastEventRef = ev;
      }
      if (ev.releaseTime != null && ev.elapsed >= ev.releaseTime && kickEmittedFor !== ev) {
        kickEmittedFor = ev;
        events.justKicked = true;
      }
      if (ev.type === 'shoot' && ev.result?.outcome === 'saved' && ev.elapsed >= (ev.impactTime ?? 0.5) && saveEmittedFor !== ev) {
        saveEmittedFor = ev;
        events.justSaved = true;
      }
      if (ev.type === 'tackle' && ev.trace?.animations?.some(a => /slide/i.test(a.kind || '')) && ev.elapsed >= 0.2 && slideEmittedFor !== ev) {
        slideEmittedFor = ev;
        events.justSlid = true;
      }
      if (ev.elapsed >= ev.duration) {
        game.finishEvent();
      }
    }

    if (s.phase !== lastPhase) {
      if (s.phase === 'halftime' || s.phase === 'end') events.justWhistled = true;
      lastPhase = s.phase;
    }

    const ball = engineToWorld(s.ball.x, s.ball.y, s.ballZ || 0);
    const players = sampleLivePlayers();

    // Detect score delta
    if (s.score[0] !== lastScore[0] || s.score[1] !== lastScore[1]) {
      const scoringSide = s.score[0] > lastScore[0] ? 0 : 1;
      events.justScored = true;
      events.goalSide = scoringSide === 0 ? 1 : 0; // side 0 shoots into right goal (index 1)
      events.goalHitZ = clamp(ball.z, -3.1, 3.1);
      events.goalHitY = clamp(ball.y, 0.35, 2.15);
      events.goalScorer = players.find(p => p.side === scoringSide && p.isActive) || players.find(p => p.side === scoringSide);
      lastScore = [...s.score];
    }

    const ref = {
      key: 'ref', side: -1, num: 0, name: '主裁判', role: '裁判', isKeeper: false, isRef: true,
      x: clamp(ball.x - 9, -44, 44),
      y: 0,
      z: clamp(ball.z - 10, -29, 29),
      facingYaw: Math.atan2(ball.x - (ball.x - 9), ball.z - (ball.z - 10)),
      actionKind: '', actionPhase: 0, stamina: 1, isCarrier: false, isActive: false,
    };

    const elapsedMin = Math.min(90, (s.round - 1) * (90 / 80) + ((s.actionsInRound || 0) * 0.25));
    const activePlayer = players.find(p => p.isCarrier) || players.find(p => p.isActive) || players[0];
    return {
      mode: 'live',
      clockSec: Math.floor(elapsedMin * 60),
      score: [...s.score],
      teamCodes,
      teamNames,
      ball,
      players,
      referee: ref,
      activePlayer,
      events,
      label: s.phase === 'halftime' ? '中场休息' : '11v11 实机引擎',
    };
  }

  return {
    getRosterMeta,
    step,
    triggerShowcase,
    restart: () => { buildGame(); },
    getScore: () => [...game.state.score],
  };
}
