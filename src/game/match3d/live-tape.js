// Real-time incremental 50Hz frame buffer & broadcast pose sampler (adapted from V6 R30 tape.mjs).
// Allows zero-wait live play, instant mid-match tactics/subs, smooth 5s slow-mo (R), and auto 0.5x goal replays.
import { DT, wrap, clamp, len, advance, dir, target, DRAMA_EVENT_TYPES } from './sim/world.mjs';
import { tick } from './sim/rules.mjs';

const S = 6, P = 22, steps = 1 / DT;
const DRAMA_EVENT_SET = new Set(DRAMA_EVENT_TYPES);

export const EVENT_LABELS = {
  touchline: '出边线', behind: '出底线', pass: '传球', clear: '解围', trap: '接球',
  recover: '控制落点', header: '头球攻门', drive: '带球', shot: '射门', intercept: '拦截',
  block: '封堵', save: '扑救', catch: '抱球', slide: '铲球', tackle: '上抢', goal: '进球',
  foul: '犯规', offside: '越位', post: '中柱', poke: '断球', won: '抢断', nod: '争顶',
  deflect: '折射', loose: '争抢', red: '红牌', yellow: '黄牌', cushion: '停球',
  setup: '准备开球', complete: '接应', sub: '换人登场', advantage: '有利进攻', scan: '抬头观察',
  tip_save: '指尖神扑', rebound_scramble: '门前补射混战',
};

const RESTART_NAMES = {
  penalty: '点球', free: '任意球', throw: '界外球', goalKick: '球门球', kickoff: '中圈开球', corner: '角球',
};

function upper(events, key, t) {
  let a = 0, b = events.length;
  while (a < b) {
    const m = (a + b) >> 1;
    if (events[m][key] <= t) a = m + 1;
    else b = m;
  }
  return a;
}

const ease = a => { a = clamp(a); return a * a * (3 - 2 * a); };
const turn = (dx, dz, yaw) => ({ x: dx * Math.cos(yaw) - dz * Math.sin(yaw), z: dz * Math.cos(yaw) + dx * Math.sin(yaw) });

const ACE_CODE_LIST = [
  '', 'long_shot', 'poacher', 'through_pass', 'whipped_cross', 'aerial_king', 'iron_wall', 'miracle_save', 'set_piece',
  'trivela_switch', 'ankle_breaker', 'turbo_surge', 'press_resist', 'finesse_curler', 'slide_reaper', 'sweeper_gk',
];
const ACE_CODE_MAP = Object.fromEntries(ACE_CODE_LIST.map((id, i) => [id, i]));

export function createLiveStream(w) {
  const cap = Math.ceil((w.halfSecs * 2 + 180) * steps);
  const M = new Uint16Array(cap * P * S);
  const B = new Float32Array(cap * 4);
  const I = new Uint16Array(cap * 5);
  const SPEC_IDX = new Uint8Array(cap * P); // maps each frame-slot to roster spec index (supports replay across subs!)
  const FORM = new Int8Array(cap * P); // live formTier (-2..+2) per frame
  const CAP = new Uint8Array(cap * P); // live captaincy (0 | 1) per frame for replay-safe 3D armband
  const SPIN = new Int16Array(cap * 2); // [spinY*100, spinTop*100] per frame for authentic 3D ball spin
  const FLIGHT = new Uint8Array(cap * 2); // [aceCode (0..15), ballSpeedClamped] per frame for replay-safe ball trail
  const ARROWS = new Uint16Array(cap * 10); // up to 2 genuine off-ball run arrows per frame: [slot+1, sx, sz, tx, tz]
  const CAM_HINT = new Uint8Array(cap); // V8.4-C.10 #29: 0=normal, 1=attacking-third zoom OK, 2=wide-only (GK kick/hands/corner setup)
  // Stage 0 Continuous Drama Channels (replay-safe, zero-GC 50Hz signals for Stages 1-4)
  const TENSION = new Uint8Array(cap);     // 0..255 -> 0..1 instantaneous suspense level
  const MOMENTUM = new Int8Array(cap);     // -127..127 -> -1..+1 territorial siege momentum (+ home, - away)
  const SPOTLIGHT = new Uint16Array(cap);  // active star carrier slot id (0 = none)
  const STARE = new Uint8Array(cap);       // 0=none, 1=penalty stare, 2=dangerous FK stare

  const ids = w.players.map(p => p.id);
  const by = Object.fromEntries(ids.map(id => [id, []]));
  const specCatalog = []; // [{ uid, num, name, side }]
  const specLookup = new Map();
  function registerSpec(p) {
    const key = p.s + ':' + p.uid;
    if (specLookup.has(key)) return specLookup.get(key);
    const idx = specCatalog.length;
    specCatalog.push({ uid: p.uid, num: p.num, name: p.name, side: p.s, styleTag: p.styleTag || '', styleColor: p.styleColor || '' });
    specLookup.set(key, idx);
    return idx;
  }

  const events = [];
  const live = [];
  const markers = [];
  const goals = [];
  const cuts = [];
  const whistles = [];
  const listOfSlides = new Set();
  const throws = [];
  const subEvents = [];
  const shoutEvents = [];
  const aiShiftEvents = [];
  const aceEvents = [];
  const captainEvents = [];
  const maverickEvents = [];
  const wallSetups = [];
  const wallJumps = [];
  const fxEvents = [];
  const dramaEvents = [];

  let count = 0, cursor = 0, cut = 0, walk = null, sent = null, standIn = null, activeShot = null;

  function recordFrame() {
    if (count >= cap) return;
    if (count && w.t - B[(count - 1) * 4 + 3] > DT * 1.5 && w.cut !== w.t) cut++;
    while (cursor < w.log.length) {
      const e = w.log[cursor++];
      if (e.type === 'goal') {
        walk = { n: w.n, t: w.t, phase: 'dead', players: w.players.map(p => ({ ...p })), ball: { ...w.ball } };
        for (const q of walk.players) {
          if (q.out || !q.i) continue;
          if (q.s !== e.team && q.i % 3 !== 0) target(q, q.x - dir(w, e.team) * (1.7 + (q.i % 4) * 0.83), q.z + (34 - q.z) * 0.13, 0.62 + 0.14 * (q.i % 5), 'reset');
          else if (q.job === 'celebrate' && q.id !== e.id) q.pace = 5.4 + 0.30 * (q.i % 5);
        }
      }
      if (e.type === 'red') sent = e.id;
      if (e.type === 'emergencyKeeper') standIn = e.id;
      if (e.type === 'setup') { walk = null; sent = null; standIn = null; cut++; }

      e.frame = Math.max(0, count - (e.t < w.t ? 1 : 0));
      e.time = e.frame * DT;
      e.cut = cut;
      events.push(e);

      if (e.type === 'setup') {
        cuts.push(e.time); activeShot = null;
        if (e.wallIds?.length) wallSetups.push({ time: e.time, cut, ids: e.wallIds });
      }
      if (e.type === 'wallJump' && e.ids?.length) wallJumps.push({ time: e.time, cut, ids: e.ids });
      if (e.type === 'foul' || e.type === 'offside') {
        whistles.push(e);
        fxEvents.push({ time: e.time, type: 'foul', x: e.x, y: e.y, z: e.z, id: e.id });
      }
      if (e.type === 'save' || e.type === 'catch' || e.type === 'block') {
        fxEvents.push({ time: e.time, type: 'save', kind: e.type, x: e.x, y: e.y, z: e.z, id: e.id });
      }
      if (e.type === 'slide' || e.type === 'tackle') {
        if (e.type === 'slide') listOfSlides.add(e.frame);
        fxEvents.push({ time: e.time, type: 'slide', x: e.x, y: 0.08, z: e.z, id: e.id, standing: e.type === 'tackle' });
      }
      if (e.type === 'shot' || e.type === 'header') {
        fxEvents.push({ time: e.time, type: 'kick', shot: true, x: e.x, y: e.y, z: e.z, id: e.id, heavy: (e.speed || 0) >= 24 || e.type === 'shot', volley: !!e.volley, aceId: e.aceId || null });
      } else if ((e.type === 'pass' && !e.restart && !e.gkThrow && ((e.speed || 0) >= 16 || e.cross || e.loft)) || e.type === 'clear') {
        fxEvents.push({ time: e.time, type: 'kick', shot: false, x: e.x, y: e.y, z: e.z, id: e.id, heavy: false, volley: false, aceId: e.aceId || null });
      }
      if (e.type === 'post') {
        fxEvents.push({ time: e.time, type: 'post', x: e.x, y: e.y, z: e.z, id: e.id });
      }
      if (e.type === 'pass' && e.restart === 'throw') throws.push(e);
      if (e.type === 'sub') subEvents.push(e);
      if (e.type === 'shout') shoutEvents.push(e);
      if (e.type === 'tactic' && e.kind === 'aiShift') aiShiftEvents.push(e);
      if (e.type === 'ace') {
        aceEvents.push(e);
        const major = ['long_shot', 'poacher', 'miracle_save', 'set_piece', 'aerial_king', 'finesse_curler', 'ankle_breaker', 'turbo_surge'].includes(e.aceId)
          && !(e.aceId === 'aerial_king' && e.action === '高空争顶')
          && !(e.aceId === 'set_piece' && e.action === '定位球传球');
        fxEvents.push({
          time: e.time, type: 'ace', x: e.x, y: e.y, z: e.z,
          id: e.id, uid: e.uid, num: e.num, name: e.name, team: e.team,
          aceId: e.aceId, aceName: e.aceName, action: e.action || '', major, quiet: !!e.quiet,
        });
      }
      if (e.type === 'captainTalk' || e.type === 'captainChange') captainEvents.push(e);
      if (e.type === 'maverick') maverickEvents.push(e);
      if (DRAMA_EVENT_SET.has(e.type)) {
        dramaEvents.push(e);
        fxEvents.push({
          time: e.time,
          type: 'drama',
          dramaType: e.type,
          kind: e.kind || null,
          actionCode: e.actionCode || null,
          team: e.team ?? null,
          id: e.id || 0,
          gkId: e.gkId || 0,
          duration: e.duration || 0,
          waves: e.waves || 0,
          x: e.x, y: e.y, z: e.z,
          name: e.name || (e.id ? w.names[e.id] : ''),
          num: e.num || (e.id ? w.shirts[e.id] : 0),
        });
      }

      if (EVENT_LABELS[e.type] && e.id) {
        const last = live.at(-1);
        if (e.type === 'post' && last?.cut === e.cut && last.id === e.id) {
          if (last.type === 'block' || last.type === 'deflect') e.postLabel = last.type === 'block' ? '封堵后中柱' : '折射后中柱';
          if (last.type === 'save') e.postLabel = '扑救后中柱';
        }
        const detail = e.type === 'trap' || e.type === 'cushion';
        const keep = last?.id === e.id && last.cut === e.cut && e.time - last.time < 0.39 &&
          ['intercept', 'won', 'poke', 'recover', 'catch', 'save', 'block', 'complete'].includes(last.type);
        if (!detail || !keep) live.push(e);
      }
      if (e.id && by[e.id]) by[e.id].push(e);
      if (e.type === 'shot' || e.type === 'header') {
        activeShot = { actor: e.id, actorName: w.names[e.id], actorNum: w.shirts[e.id], time: e.time, finish: e.time + 0.65, goal: false, index: markers.length, cut: e.cut, restart: e.restart, aceId: e.aceId || null, actionCode: e.actionCode || null };
        markers.push(activeShot);
      }
      if (e.type === 'goal') {
        if (!activeShot || e.time - activeShot.time > 2.6 || e.ownGoal) {
          activeShot = { actor: e.id, time: Math.max(0, e.time - 0.8), index: markers.length, cut: e.cut };
          markers.push(activeShot);
        }
        Object.assign(activeShot, {
          finish: e.time,
          goal: true,
          team: e.team,
          ownGoal: e.ownGoal,
          actor: e.id || activeShot.actor,
          scorerUid: e.uid || null,
          scorerName: e.id ? w.names[e.id] : '乌龙球',
          scorerNum: e.id ? w.shirts[e.id] : 0,
          assisterUid: e.assisterUid || null,
          assisterNum: e.assisterNum || 0,
          assisterName: e.assisterName || '',
          minute: e.minute,
          scoreAfter: e.score ? [...e.score] : [...w.score],
          aceId: e.aceId || activeShot.aceId || null,
          aceName: e.aceName || null,
          actionCode: e.actionCode || activeShot.actionCode || null,
        });
        goals.push(activeShot);
        fxEvents.push({ time: e.time, type: 'goal', x: e.x, y: e.y, z: e.z, team: e.team, id: activeShot.actor, actionCode: activeShot.actionCode || null });
        activeShot = null;
      }
    }

    const b = w.ball;
    let j = count * 4;
    B[j] = b.x; B[j + 1] = b.y; B[j + 2] = b.z; B[j + 3] = w.t;
    SPIN[count * 2] = clamp(Math.round((b.spinY || 0) * 100), -30000, 30000);
    SPIN[count * 2 + 1] = clamp(Math.round((b.spinTop || 0) * 100), -30000, 30000);
    const bSpd = Math.hypot(b.vx || 0, b.vz || 0, b.vy || 0);
    const flAce = w.flight?.aceId ? (ACE_CODE_MAP[w.flight.aceId] || 0) : 0;
    FLIGHT[count * 2] = flAce;
    FLIGHT[count * 2 + 1] = clamp(Math.round(bSpd * 5), 0, 255);

    // Stage 0 50Hz Drama Telemetry Recording (replay-safe)
    const dr = w.drama;
    TENSION[count] = clamp(Math.round((dr?.tension ?? 0) * 255), 0, 255);
    MOMENTUM[count] = clamp(Math.round((dr?.momentum ?? 0) * 127), -127, 127);
    SPOTLIGHT[count] = dr?.starSpotlightId || 0;
    const stare = dr?.setPieceStare;
    STARE[count] = (stare && w.phase === 'set' && w.t <= stare.until)
      ? (stare.kind === 'penalty' ? 1 : 2)
      : 0;

    // V8.4-C.10 #29: Semantic camera zoom hint (keep broadcast wide on own GK kicks/hands & corners, zoom on true attacking danger!)
    let camHint = 0;
    const isWideSetPiece = (w.phase === 'set' || w.phase === 'dead') && (w.resume?.kind === 'goalKick' || w.resume?.kind === 'corner');
    const isOwnGkPlay = Boolean(w.own && !w.own.i && (w.own.hands > w.t || (dir(w, w.own.s) === 1 ? b.x < 24 : b.x > 81)));
    const isGkRestartFlight = Boolean(w.flight && (w.flight.hit?.restart === 'goalKick' || w.flight.gkThrow));
    if (isWideSetPiece || isOwnGkPlay || isGkRestartFlight) {
      camHint = 2;
    } else if (w.flight?.type === 'shot') {
      camHint = 1;
    } else {
      const attSide = w.own?.s ?? w.flight?.s;
      if (attSide != null) {
        const attD = dir(w, attSide) === 1 ? b.x : 105 - b.x;
        if (attD > 72) camHint = 1;
      }
    }
    CAM_HINT[count] = camHint;

    j = count * 5;
    I[j] = cut; I[j + 1] = w.own?.id || 0; I[j + 2] = w.score[0]; I[j + 3] = w.score[1]; I[j + 4] = w.half;

    const srcPlayers = walk?.players ?? w.players;
    j = count * P * S;
    const sOff = count * P;
    const arrowBase = count * 10;
    let arrowCount = 0;
    for (let k = 0; k < P; k++) {
      const p = srcPlayers[k];
      SPEC_IDX[sOff + k] = registerSpec(p);
      FORM[sOff + k] = clamp(Math.round(p.formTier || 0), -2, 2);
      CAP[sOff + k] = p.isCaptain ? 1 : 0;
      const dismissed = p.id === sent;
      M[j++] = p.out && !dismissed ? 65535 : Math.round((p.x + 2) * 500);
      M[j++] = Math.round((p.z + 2) * 500);
      M[j++] = Math.round((wrap(p.yaw) + Math.PI) * 10000);
      M[j++] = Math.round((p.stride % 1) * 60000);
      M[j++] = dismissed ? 0 : Math.round(len(p.vx, p.vz) * 5000);
      M[j++] = Math.round(p.energy * 10000) + (p.hands > w.t ? 16384 : 0) + (((standIn && dismissed) || (!p.i && p.id !== standIn)) ? 32768 : 0);
      // Record up to 2 genuine live off-ball run arrows for 3B turf indicator
      if (arrowCount < 2 && !walk && !p.out && p.runArrow && w.t <= p.runArrow.until) {
        const ao = arrowBase + arrowCount * 5;
        ARROWS[ao] = k + 1;
        ARROWS[ao + 1] = clamp(Math.round((p.x + 2) * 500), 0, 65000);
        ARROWS[ao + 2] = clamp(Math.round((p.z + 2) * 500), 0, 65000);
        ARROWS[ao + 3] = clamp(Math.round((p.runArrow.tx + 2) * 500), 0, 65000);
        ARROWS[ao + 4] = clamp(Math.round((p.runArrow.tz + 2) * 500), 0, 65000);
        arrowCount++;
      }
    }
    count++;

    // Finalize throw yaw once 2 frames after throw exist
    if (throws.length) {
      const lastThrow = throws.at(-1);
      if (lastThrow.throwYaw == null && count - 1 >= lastThrow.frame + 2) {
        const a = lastThrow.frame * 4, bIdx = (lastThrow.frame + 2) * 4, near = lastThrow.z > 34;
        const base = near ? Math.PI : 0;
        lastThrow.throwYaw = base + clamp(wrap(Math.atan2(B[bIdx] - B[a], B[bIdx + 2] - B[a + 2]) - base), -0.94, 0.94);
      }
    }
  }

  // Record initial kickoff frame
  recordFrame();

  function stepOne() {
    if (w.phase === 'end' || w.phase === 'interval') return false;
    if (walk && w.t - w.celebrate < 3.69) {
      walk.ball = { ...w.ball };
      advance(walk);
    } else walk = null;
    tick(w);
    recordFrame();
    return true;
  }

  function stepUntil(targetTime, maxSteps = 120) {
    let n = 0;
    while (n < maxSteps && (count - 1) * DT < targetTime) {
      if (!stepOne()) break;
      n++;
    }
    return (count - 1) * DT;
  }

  function at(t) {
    const a = clamp(t * steps, 0, Math.max(0, count - 1));
    const i = Math.floor(a + 1e-7);
    const j = i + 1 < count && I[5 * i] === I[5 * (i + 1)] ? i + 1 : i;
    return [i, j, Math.max(0, a - i)];
  }

  function ballAt(t) {
    let [i, j, h] = at(t);
    const frameI = i;
    i *= 4; j *= 4;
    const delivery = throws[upper(throws, 'time', t - 1e-7)];
    if (delivery && delivery.time >= t && delivery.time - t < 0.85 && delivery.cut === I[5 * frameI]) {
      const e = delivery, dt = t - e.time, ty = e.throwYaw ?? (e.z > 34 ? Math.PI : 0);
      const path = 0.22 * (1 - ease((dt + 0.54) / 0.22)) - 0.345 * ease((dt + 0.47) / 0.22) * (1 - ease((dt + 0.19) / 0.19));
      return [e.x + path * Math.sin(ty), 1.275 + 0.802 * ease((dt + 0.72) / 0.39) + (e.y - 2.077) * ease((dt + 0.16) / 0.16), e.z + path * Math.cos(ty)];
    }
    return [B[i] + h * (B[j] - B[i]), B[i + 1] + h * (B[j + 1] - B[i + 1]), B[i + 2] + h * (B[j + 2] - B[i + 2])];
  }

  function cutBetween(t, u) { return I[5 * at(t)[0]] !== I[5 * at(u)[0]]; }

  function sample(t) {
    const dur = Math.max(0, (count - 1) * DT);
    t = clamp(t, 0, dur);
    const [i, j, h] = at(t), a = i * 5, cutVal = I[a], own = I[a + 1], ball = ballAt(t), ps = {};
    const last = live[upper(live, 'time', t + 1e-7) - 1];
    const goal = goals[upper(goals, 'finish', t + 1e-7) - 1];
    const wh = whistles[upper(whistles, 'time', t) - 1];
    const wSetup = wallSetups[upper(wallSetups, 'time', t + 1e-7) - 1];
    const wJump = wallJumps[upper(wallJumps, 'time', t + 1e-7) - 1];
    const activeWallSet = wSetup && wSetup.cut === cutVal && (t - wSetup.time) < 2.2 ? wSetup : null;
    const activeWallJump = wJump && wJump.cut === cutVal && (t - wJump.time) >= 0 && (t - wJump.time) < 0.62 ? wJump : null;

    const cheer = goal && goal.cut === cutVal ? ease((t - goal.finish) / 0.45) : 0;
    const offside = last?.type === 'offside' && last.cut === cutVal && t - last.time < 1.4 ? last : null;
    const card = last?.cut === cutVal && (last.type === 'red' || last.type === 'yellow') ? last.type : null;
    let focus = card ? last.id : own || last?.id;
    const baseLabel = last?.postLabel
      || (last?.type === 'setup' ? RESTART_NAMES[last.kind]
      : last?.type === 'trap' && last?.chest ? '胸部停球'
      : last?.type === 'drive' && last?.feint ? '变向过人'
      : last?.type === 'drive' && last?.surge ? '长途奔袭'
      : last?.type === 'drive' && last?.shield ? '背身护球'
      : last?.type === 'foul' && last?.tactical ? '战术犯规'
      : EVENT_LABELS[last?.type] || '');
    const label = last?.aceName ? `${last.aceName} · ${baseLabel}` : baseLabel;

    for (let k = 0; k < P; k++) {
      const id = ids[k], l = (i * P + k) * S, r = M[(j * P + k) * S] === 65535 ? l : (j * P + k) * S;
      if (M[l] === 65535) continue;
      const spec = specCatalog[SPEC_IDX[i * P + k]];
      const x = (M[l] + (M[r] - M[l]) * h) / 500 - 2;
      const z = (M[l + 1] + (M[r + 1] - M[l + 1]) * h) / 500 - 2;
      const yaw = M[l + 2] / 10000 - Math.PI + h * wrap((M[r + 2] - M[l + 2]) / 10000);
      const phase = (M[l + 3] + h * ((M[r + 3] - M[l + 3] + 90000) % 60000 - 30000)) / 60000;
      const speed = (M[l + 4] + h * (M[r + 4] - M[l + 4])) / 5000;
      const p = ps[id] = {
        x, z, yaw, speed, phase: phase + 1,
        energy: (M[l + 5] & 16383) / 10000,
        keeper: !!(M[l + 5] & 32768),
        formTier: FORM[i * P + k] || 0,
        isCaptain: Boolean(CAP[i * P + k]),
        recovery: 0,
        look: clamp(wrap(Math.atan2(ball[0] - x, ball[2] - z) - yaw), -0.86, 0.86),
        uid: spec.uid, num: spec.num, name: spec.name,
        styleTag: spec.styleTag || '', styleColor: spec.styleColor || '',
      };
      const prev = l >= P * S && I[a - 5] === cutVal ? l - P * S : l;
      let bank = 0, brake = 0, wt = 0;
      for (let n = -2; n <= 3; n++) {
        const frame = i + n;
        if (frame < 1 || frame >= count || I[(frame - 1) * 5] !== cutVal || I[frame * 5] !== cutVal) continue;
        const mark = l + n * P * S, before = mark - P * S;
        if (M[mark] === 65535 || M[before] === 65535) continue;
        const gVal = Math.max(0, 3 - Math.abs(n - h));
        bank += gVal * clamp(wrap((M[mark + 2] - M[before + 2]) / 10000) * 11, -1, 1);
        brake += gVal * clamp((M[before + 4] - M[mark + 4]) / 940);
        wt += gVal;
      }
      p.bank = bank / Math.max(1, wt) * Math.min(1, speed / 4);
      p.brake = brake / Math.max(1, wt);

      // Authentic direct free-kick wall posture + synchronized vertical leap!
      if (activeWallSet && activeWallSet.ids.includes(id)) {
        const age = t - activeWallSet.time;
        p.wall = 1 - ease((age - 1.35) / 0.45);
      }
      if (activeWallJump && activeWallJump.ids.includes(id)) {
        const ju = clamp((t - activeWallJump.time) / 0.50);
        p.wall = Math.max(p.wall || 0, 1 - ju * 0.5);
        p.wallLift = Math.sin(ju * Math.PI) * 0.46;
      }

      if (cheer && Number(id > 100) === goal.team) {
        p.scorer = id === goal.actor;
        p.cheer = cheer * (p.scorer ? 1 : 0.72);
        p.celebrationTime = t - goal.finish;
        if (p.scorer) p.celebKind = (goal.index + id) % 3; // 0=knee-slide, 1=airplane glide, 2=fist-pump
      } else if (cheer && !p.keeper) {
        const age = t - goal.finish;
        p.concede = ease((age - 0.18 - (id % 5) * 0.14) / 0.58) * (1 - clamp(speed / 3.4));
        p.ask = p.concede * ease((age - 0.67) / 0.55) * (1 - ease((age - 1.95) / 0.74));
      }
      if (wh && wh.cut === cutVal) {
        const age = t - wh.time;
        if (wh.victim === id) {
          const other = ids.indexOf(wh.id), idx = (wh.frame * P + other) * S, base = (wh.frame * P + k) * S;
          p.impactSide = Math.sign(turn(M[idx] - M[base], M[idx + 1] - M[base + 1], M[base + 2] / 10000 - Math.PI).x) || 1;
          const wasSlideFoul = Boolean(wh.slide || listOfSlides.has(wh.frame));
          if (wasSlideFoul && age >= 0 && age < 1.38) {
            // V8.4-C.10 #25: Genuine grass-tumble knockdown, roll, and push-up recovery when taken out by a slide foul!
            p.knockdown = ease(age / 0.16) * (1 - ease((age - 0.78) / 0.48));
            p.knockRoll = ease((age - 0.14) / 0.28) * (1 - ease((age - 0.72) / 0.36));
            p.knockUp = ease((age - 0.68) / 0.24) * (1 - ease((age - 1.05) / 0.28));
            p.knockSide = p.impactSide || 1;
          }
          p.stumble = ease(age / 0.13) * (1 - ease((age - 0.22) / 0.55));
          p.hurdle = (wasSlideFoul ? 1 : 0.38) * ease(age / 0.118) * (1 - ease((age - 0.14) / 0.216));
          p.catchStep = ease((age - 0.076) / 0.15) * (1 - ease((age - 0.339) / 0.34));
          p.question = ease((age - 0.24) / 0.3) * (1 - ease((age - 0.83) / 0.34));
        } else if (wh.id === id) {
          p.protest = ease((age - 0.29) / 0.36) * (1 - ease((age - 0.85) / 0.35));
        }
      }
      // V8.4-C.10 #24: Defenders appeal for offside with raised arm!
      if (offside && !p.keeper && Number(id > 100) !== Number(offside.id > 100)) {
        const oAge = t - offside.time;
        if (Math.hypot(x - offside.x, z - offside.z) < 22) {
          p.flag = Math.max(p.flag || 0, ease(oAge / 0.18) * (1 - ease((oAge - 0.74) / 0.45)));
          p.signalSide = 1;
        }
      }

      const rel = turn(ball[0] - x, ball[2] - z, yaw);
      const front = r === l ? l : r;
      const localV = turn(M[front] - M[prev], M[front + 1] - M[prev + 1], p.yaw);
      const localLen = Math.hypot(localV.x, localV.z);
      if (p.keeper) {
        p.ready = clamp((20 - Math.hypot(rel.x, rel.z)) / 14);
        p.saveX = rel.x; p.saveY = ball[1]; p.saveZ = rel.z;
        p.hold = (M[l + 5] & 16384) ? 1 : 0;
        const length = Math.max(12, localLen);
        p.shuffle = localV.x / length; p.backstep = clamp(-localV.z / length);
      } else if (localLen > 6 && speed > 0.45 && speed < 4.05) {
        // Outfield realistic jockeying footwork: ONLY at low-to-moderate jockeying speeds (<4.0 m/s), never during full runs!
        const invL = 1 / localLen;
        const speedFade = clamp((4.05 - speed) / 1.15);
        const backRatio = -localV.z * invL;
        const sideRatio = localV.x * invL;
        const wd = clamp((backRatio - 0.36) / 0.56) * speedFade;
        const sh = clamp((Math.abs(sideRatio) - 0.48) / 0.46) * Math.sign(sideRatio) * speedFade;
        if (wd > 0.02) p.withdraw = wd;
        if (Math.abs(sh) > 0.02) p.shuffle = sh;
        // V8.4-C.10 #24: Low defensive jockeying stance engages subtle guard/brace posture!
        if (wd > 0.16 && Math.hypot(rel.x, rel.z) < 5.5) {
          p.brace = Math.max(p.brace || 0, wd * 0.52);
          p.coverSide = Math.sign(rel.x) || 1;
        }
      }

      // Low-speed pivot footwork: eliminates ice-skating spins during sharp turns!
      if (!p.keeper && speed < 2.15 && i >= 6 && i + 6 < count) {
        const i0 = Math.max(0, i - 6), i1 = Math.min(count - 1, i + 6);
        if (I[i0 * 5] === cutVal && I[i1 * 5] === cutVal) {
          const l0 = (i0 * P + k) * S, l1 = (i1 * P + k) * S;
          if (M[l0] !== 65535 && M[l1] !== 65535) {
            const yaw0 = M[l0 + 2] / 10000 - Math.PI;
            const yaw1 = M[l1 + 2] / 10000 - Math.PI;
            const arc = wrap(yaw1 - yaw0);
            if (Math.abs(arc) >= 0.52) {
              const prog = clamp(wrap(yaw - yaw0) / arc);
              p.pivot = { arc, u: prog };
            }
          }
        }
      }

      const list = by[id], endIdx = upper(list, 'time', t + 0.84);
      let best = 10, closestGlove = 10, bestHit = 10;
      for (let q = endIdx - 1; q >= 0; q--) {
        const e = list[q], dt = t - e.time, age = Math.abs(dt);
        if (dt > 1.34) break;
        if (e.cut !== cutVal) continue;
        if (e.type === 'stagger' && dt >= 0 && dt < 0.68) {
          const sa = ease(dt / 0.11) * (1 - ease((dt - 0.24) / 0.44));
          p.stumble = Math.max(p.stumble || 0, sa * 0.78);
          p.hurdle = p.hurdle || 0;
          p.catchStep = Math.max(p.catchStep || 0, ease((dt - 0.06) / 0.15) * (1 - ease((dt - 0.30) / 0.38)) * 0.72);
          p.impactSide = p.impactSide || ((e.from || id) % 2 ? 1 : -1);
          continue;
        }
        // V8.4-C.10 #24: Shielding carrier raises forearm & drops shoulder (`brace` + `coverSide`)
        if (e.type === 'drive' && e.shield && dt >= -0.06 && dt < 0.34) {
          const shA = ease((dt + 0.06) / 0.08) * (1 - ease((dt - 0.14) / 0.20));
          p.brace = Math.max(p.brace || 0, shA * 0.88);
          p.coverSide = (id % 2 ? 1 : -1);
        }
        if (e.type === 'scan' && dt >= 0 && dt < (e.dur || 0.65) + 0.12) {
          const sDur = Math.max(0.24, e.dur || 0.65);
          const uScan = clamp(dt / sDur);
          const env = ease(uScan / 0.20) * (1 - ease((uScan - 0.80) / 0.20));
          if (env > (p.scanning || 0)) {
            const look1 = clamp(wrap((e.checkYaw ?? e.yaw ?? yaw) - yaw), -1.05, 1.05);
            const look2 = clamp(wrap((e.yaw ?? yaw) - yaw), -1.05, 1.05);
            const blend2 = e.checkYaw != null ? ease((uScan - 0.42) / 0.30) : 1;
            const targetLook = look1 + (look2 - look1) * blend2;
            const sweep = sDur > 0.36 ? Math.sin(uScan * Math.PI * 1.6) * 0.26 * (e.tier === 'rough' ? 1.2 : 0.9) : 0;
            const finalLook = clamp(targetLook + sweep, -1.05, 1.05);
            p.look = p.look * (1 - env) + finalLook * env;
            p.scanChest = clamp(finalLook * 0.85, -1, 1);
            p.scanning = env;
          }
          continue;
        }
        if (e.type === 'pass' && e.restart === 'throw') {
          const near = e.z > 34, inward = near ? Math.PI : 0;
          const hold = 1 - ease((dt - 0.055) / 0.51);
          const face = e.throwYaw ?? inward;
          p.yaw = face + wrap(yaw - face) * (1 - hold);
          p.x += (e.x - 0.30 * Math.sin(face) - x) * hold;
          p.z += (e.z - 0.30 * Math.cos(face) - z) * hold;
          p.look *= 1 - hold;
          const step = ease((dt - 0.03) / 0.5);
          p.speed = p.speed * (1 - hold) + 2.26 * 4 * step * (1 - step);
          p.phase += 0.54 * step + 0.46 * ease((dt - 0.53) / 0.75);
          p.throwing = 1 - ease((dt - 0.045) / 0.39); p.stepIn = step;
          const off = turn(ball[0] - p.x, ball[2] - p.z, face);
          p.saveX = 0; p.saveZ = dt > 0 ? 0.30 + ease(dt / 0.155) * 0.38 : off.z;
          p.saveY = dt > 0 ? 2.15 - 0.82 * ease(dt / 0.328) : ball[1];
          p.heave = ease((dt + 0.62) / 0.38) * (1 - ease((dt + 0.126) / 0.19));
          p.release = ease((dt + 0.11) / 0.135) * (1 - ease((dt - 0.045) / 0.34));
          continue;
        }
        // V8.4-C.10 #16: Goalkeeper hand-throw / low roll-out animation hook
        if (e.type === 'pass' && e.gkThrow && dt >= -0.30 && dt < 0.44) {
          p.gkThrow = { time: e.time, roll: !!e.gkRoll, side: e.foot || -1 };
          continue;
        }
        if ((e.type === 'save' || e.type === 'catch' || e.type === 'dive') && age < closestGlove) {
          closestGlove = age;
          const side = turn(e.dx || 0, e.dz || 0, M[(e.frame * P + k) * S + 2] / 10000 - Math.PI);
          const isMiracle = e.aceId === 'miracle_save';
          const ey = e.y ?? 1.0;
          const amount = clamp((Math.abs(side.x) - 0.25) * (isMiracle || e.fullStretch ? 0.94 : 0.80) + Math.max(0, 0.88 - ey) * 0.72 - Math.max(0, ey - 1.25) * 0.46 + (isMiracle || e.fullStretch ? 0.22 : 0));
          p.diveSign = Math.sign(side.x) || 1;
          // V8.4-C.10 #24: Wire dormant `trackSave`, `air`, `lift`, `sweep`, and `stretch` for genuine airborne GK flight!
          if (dt >= -0.55 && dt < -0.04) {
            const trackEnv = ease((dt + 0.55) / 0.22) * (1 - ease((dt + 0.14) / 0.12));
            p.trackSave = clamp(p.diveSign * trackEnv, -1, 1);
          }
          p.dive = ease((dt + 0.29) / 0.34) * (1 - ease((dt - 0.34) / 0.51)) * amount;
          if (dt >= -0.18 && dt < 0.42 && amount > 0.24) {
            const uAir = clamp((dt + 0.18) / 0.54);
            const airArc = Math.sin(uAir * Math.PI) * clamp((amount - 0.18) / 0.52);
            p.air = Math.max(p.air || 0, airArc);
            p.lift = Math.max(p.lift || 0, clamp((ey - 0.32) / 1.45, 0.14, 1.0));
            p.sweep = p.diveSign * airArc * (0.28 + 0.26 * amount);
          }
          if (isMiracle || e.fullStretch || amount > 0.52) {
            p.stretch = Math.max(p.stretch || 0, p.dive * (isMiracle || e.fullStretch ? 0.95 : 0.74));
          }
          p.recovery = ease((dt - 0.22) / 0.53);
          if (dt > 0 && amount > 0.23 && !p.hold) {
            const grounded = ease((0.66 - amount) / 0.18) * ease((ey - 0.51) / 0.39);
            const rise = ease((dt - 0.39 + 0.28 * grounded) / (0.69 - 0.28 * grounded));
            p.dive = (1 - rise) * amount;
            p.recovery = rise;
            p.landed = ease(dt / 0.23) * (1 - rise) * amount;
            p.getUp = ease((dt - 0.23) / 0.31) * (1 - ease((dt - 0.76) / 0.45)) * amount * (1 - grounded);
          }
          if (!p.hold && e.type !== 'dive') {
            p.punch = ease((dt + 0.28) / 0.25) * (1 - ease((dt - 0.02) / 0.26));
            p.saveX = side.x; p.saveY = ey; p.saveZ = side.z;
          }
        }
        if (e.type === 'slide' && dt >= -0.47 && dt < 0.94) {
          const span = 0.68;
          const recovery = ease((dt - 0.14) / (span - 0.14));
          const fade = 1 - recovery;
          const aIdx = (e.frame * P + k) * S;
          const contact = turn(e.x + 2 - M[aIdx] / 500, e.z + 2 - M[aIdx + 1] / 500, M[aIdx + 2] / 10000 - Math.PI);
          p.slide = ease((dt + 0.18) / 0.21) * fade;
          p.leadLeg = contact.x > 0.045 ? 1 : -1;
          p.fold = ease((dt - 0.13) / 0.24) * (1 - ease((dt - span * 0.64) / (span * 0.36)));
          if (dt > 0) p.speed *= 1 - fade;
        }
        if ((e.type === 'pass' || e.type === 'shot' || e.type === 'clear' || e.type === 'nod' || e.type === 'header') && !e.gkThrow && age < 0.39 && age < bestHit) {
          bestHit = age;
          const cIdx = (e.frame * P + k) * S;
          const pt = { ...turn(e.x + 2 - M[cIdx] / 500, e.z + 2 - M[cIdx + 1] / 500, M[cIdx + 2] / 10000 - Math.PI), y: e.y };
          const isVolley = Boolean(e.volley || (e.type === 'shot' && e.y >= 0.42));
          const isHead = e.type === 'nod' || e.type === 'header';
          const pow = e.aceId === 'long_shot' ? 1.24 : e.type === 'shot' ? 1.06 : e.loft ? 0.85 : 0.62;
          p.hit = {
            point: pt,
            time: e.time,
            power: pow,
            header: isHead,
            kind: isVolley ? 'volley' : e.type,
            style: e.kickStyle || 'push',
            actionCode: e.actionCode || null,
          };
          // Honor authentic strong foot (p.foot: 1=left, -1=right) whenever ball isn't sharply on opposite side
          p.hit.side = (e.foot && Math.abs(pt.x) < 0.26) ? e.foot : (pt.x > 0.045 ? 1 : -1);
          // V8.4-C.10 #24: Pre-header takeoff crouch (`gather`) + planted non-kicking foot (`leftPlant`/`rightPlant`)!
          if (isHead && dt >= -0.34 && dt < 0.02) {
            p.gather = Math.max(p.gather || 0, ease((dt + 0.34) / 0.14) * (1 - ease((dt + 0.12) / 0.14)));
          } else if (!isHead && !isVolley) {
            const plantSide = -p.hit.side;
            const pw = ease((dt + 0.22) / 0.14) * (1 - ease((dt - 0.08) / 0.18));
            if (pw > 0.01) {
              p[plantSide < 0 ? 'leftPlant' : 'rightPlant'] = { x: plantSide * 0.24, z: 0.04, turn: plantSide * 0.14, weight: pw };
            }
          }
        }
        if (age < (e.chest || e.y > 0.92 ? 0.38 : 0.24) && (age < best || (age <= best + 0.001 && (e.type === 'intercept' || e.type === 'block'))) && ['pass', 'clear', 'shot', 'drive', 'trap', 'intercept', 'block', 'poke', 'tackle', 'slide', 'deflect', 'cushion'].includes(e.type) && !e.gkThrow) {
          const cIdx = (e.frame * P + k) * S;
          const off = turn(e.x + 2 - M[cIdx] / 500, e.z + 2 - M[cIdx + 1] / 500, M[cIdx + 2] / 10000 - Math.PI);
          if (e.chest || e.y > 0.92) {
            p.block = { time: e.time, limb: 'chest', point: { ...off, y: Math.max(1.12, e.y || 1.24) } };
            p.openChest = (id % 2 ? 1 : -1) * 0.22 * (1 - ease(age / 0.34));
            continue;
          }
          const spanC = e.type === 'drive' ? 0.14 : (e.type === 'pass' || e.type === 'shot') ? 0.175 : 0.18;
          const sideC = (e.foot && Math.abs(off.x) < 0.24) ? e.foot : (off.x > 0.045 ? 1 : -1);
          p.contact = { ...off, y: e.y, weight: 1 - ease(age / spanC), side: sideC, at: e.time };
          delete p.trap;
          if (e.type === 'trap' || e.type === 'intercept') {
            p.trap = { time: e.time, kind: e.type, side: sideC };
            p.openChest = sideC * 0.26 * (1 - ease(age / 0.24));
          } else if (e.type === 'block') {
            // V8.4-C.10 #24: Low shot-block leg extension (`limb: 'foot'`)!
            p.block = { time: e.time, limb: 'foot', side: sideC, point: { ...off, y: e.y } };
          } else if (e.type === 'drive' && !e.shield) {
            p.dribble = Math.max(p.dribble || 0, (1 - ease(age / 0.18)) * 0.85);
            p.dribbleSide = e.foot || sideC;
          }
          best = age;
        }
      }
      if (p.hit && p.contact && p.contact.at !== p.hit.time) {
        p.hit.mix = 1 - ease((p.contact.weight - 0.01) / 0.62);
      }
    }

    if (!ps[focus]) focus = Object.keys(ps).map(Number)[0];
    const held = own && (i < 5 || I[a - 25] !== cutVal || [1, 2, 3, 4, 5].every(back => I[a + 1 - 5 * back] === own));
    const simSec = B[i * 4 + 3] + h * (B[j * 4 + 3] - B[i * 4 + 3]);

    // Extract active 3B off-ball run arrows for this frame & raise arm calling for the pass (#24)!
    const runArrows = [];
    const arrowOff = i * 10;
    for (let ai = 0; ai < 2; ai++) {
      const slot1 = ARROWS[arrowOff + ai * 5];
      if (!slot1) break;
      const pid = ids[slot1 - 1];
      const liveP = ps[pid];
      if (liveP) {
        if (!liveP.keeper && liveP.speed > 2.6 && !liveP.hit && !liveP.slide && !liveP.knockdown) {
          liveP.flag = Math.max(liveP.flag || 0, 0.72);
          liveP.signalSide = (pid % 2 ? 1 : -1);
        }
        runArrows.push({
          id: pid,
          team: pid > 100 ? 1 : 0,
          sx: liveP.x,
          sz: liveP.z,
          tx: ARROWS[arrowOff + ai * 5 + 3] / 500 - 2,
          tz: ARROWS[arrowOff + ai * 5 + 4] / 500 - 2,
        });
      }
    }

    return {
      time: t, poseTime: t, p: ps, ball, focus, own, held, card,
      showCard: card && t >= last.time + 0.235,
      offside, label, half: I[a + 4], cut: cutVal,
      score: [I[a + 2], I[a + 3]],
      seconds: simSec,
      spinY: SPIN[i * 2] / 100,
      spinTop: SPIN[i * 2 + 1] / 100,
      flightAce: ACE_CODE_LIST[FLIGHT[i * 2]] || null,
      ballSpeed: FLIGHT[i * 2 + 1] / 5,
      camHint: CAM_HINT[i] || 0,
      tension: (TENSION[i] || 0) / 255,
      momentum: (MOMENTUM[i] || 0) / 127,
      starSpotlight: SPOTLIGHT[i] || 0,
      stareKind: STARE[i] === 1 ? 'penalty' : STARE[i] === 2 ? 'free' : null,
      runArrows,
    };
  }

  return {
    ids,
    get count() { return count; },
    get duration() { return Math.max(0, (count - 1) * DT); },
    events, markers, goals, cuts, subEvents, shoutEvents, aiShiftEvents, aceEvents, captainEvents, maverickEvents, fxEvents, dramaEvents, wallJumps,
    stepOne, stepUntil, recordFrame, ballAt, cutBetween, sample,
  };
}
