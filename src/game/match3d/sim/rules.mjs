import { bearing, sine, cosine } from './world.mjs';
import { DT, R, clamp, world, pos, gap, depth, len, note, dir, strike, advance, roll, target, applyPlayerSpec } from './world.mjs';
import { gain, release, offLine, nearest, aimLine } from './onball.mjs';
import { liveStep, spur } from './contest.mjs';
import { roles, go, read } from './support.mjs';

const inbox = (w, s, o) => depth(w, s, o.x) < 16.5 && Math.abs(o.z - 34) < 20.16;
const end = (w, s) => dir(w, s) === 1 ? 105 : 0;

export function mappedMinute(w, t = w.t) {
  const half = Math.max(1, w.halfSecs || 105);
  return Math.max(1, Math.min(95, Math.ceil((t / (half * 2)) * 90)));
}

export function setFormation(w, side, formIndex) {
  const idx = clamp(Math.round(Number(formIndex) || 0), 0, 9);
  if (w.shapes[side] === idx) return false;
  w.shapes[side] = idx;
  roles(w);
  note(w, 'tactic', null, { team: side, kind: 'formation', value: idx });
  return true;
}

export function setOrder(w, side, order) {
  const ok = ['attack', 'balanced', 'defend', 'counter', 'press'].includes(order) ? order : 'balanced';
  if (w.orders[side] === ok) return false;
  w.orders[side] = ok;
  note(w, 'tactic', null, { team: side, kind: 'order', value: ok });
  return true;
}

export function setLane(w, side, lane) {
  const ok = ['left', 'center', 'right', 'balanced'].includes(lane) ? lane : 'balanced';
  if (w.lanes[side] === ok) return false;
  w.lanes[side] = ok;
  note(w, 'tactic', null, { team: side, kind: 'lane', value: ok });
  return true;
}

export function queueSubstitution(w, side, outSlot, benchUid) {
  if (w.phase === 'end') return { ok: false, reason: '比赛已结束' };
  const usedPlusQueued = w.subsUsed[side] + w.subQueue[side].length;
  if (usedPlusQueued >= 5) return { ok: false, reason: '本场 5 个换人名额已用满' };
  const targetPlayer = w.teams[side]?.[outSlot];
  if (!targetPlayer || targetPlayer.out) return { ok: false, reason: '该场上球员已被罚下或不可换下' };
  if (w.subQueue[side].some(q => q.outSlot === outSlot)) return { ok: false, reason: '该位置已有待换人安排' };
  const benchEntry = w.benches[side]?.find(b => b.uid === benchUid && !b.used);
  if (!benchEntry) return { ok: false, reason: '该替补已登场或不可用' };
  if (w.subQueue[side].some(q => q.benchUid === benchUid)) return { ok: false, reason: '该替补已在待换队列中' };
  // Prevent swapping outfield into GK slot if GK bench exists, unless intentional; allow GK->GK or outfield->outfield freely
  if (outSlot === 0 && !benchEntry.isKeeper && w.benches[side].some(b => !b.used && b.isKeeper)) {
    return { ok: false, reason: '门将位置请优先换上替补门将' };
  }
  w.subQueue[side].push({
    outSlot,
    outUid: targetPlayer.uid,
    outNum: targetPlayer.num,
    outName: targetPlayer.name,
    benchUid: benchEntry.uid,
    inNum: benchEntry.num,
    inName: benchEntry.name,
  });
  return { ok: true };
}

export function cancelSubstitution(w, side, outSlot) {
  const idx = w.subQueue[side].findIndex(q => q.outSlot === outSlot);
  if (idx < 0) return false;
  w.subQueue[side].splice(idx, 1);
  return true;
}

export function flushSubstitutions(w) {
  const executed = [];
  for (let side = 0; side < 2; side++) {
    if (!w.subQueue[side].length) continue;
    const pending = w.subQueue[side].splice(0);
    for (const item of pending) {
      if (w.subsUsed[side] >= 5) continue;
      const p = w.teams[side][item.outSlot];
      const bench = w.benches[side].find(b => b.uid === item.benchUid && !b.used);
      if (!p || p.out || !bench) continue;
      // Record outgoing player's final energy
      w.subbedOut[side][p.uid] = { energy: p.energy, num: p.num, name: p.name };
      const outUid = p.uid, outNum = p.num, outName = p.name;
      bench.used = true;
      applyPlayerSpec(p, bench, w);
      w.subsUsed[side]++;
      if (!w.played[side].has(p.uid)) {
        w.played[side].set(p.uid, { num: p.num, goals: 0, assists: 0, subbedIn: true });
      }
      const ev = note(w, 'sub', p, {
        team: side,
        slot: item.outSlot,
        outUid, outNum, outName,
        inUid: p.uid, inNum: p.num, inName: p.name,
        minute: mappedMinute(w),
      });
      executed.push(ev);
    }
    if (executed.some(e => e.team === side)) roles(w);
  }
  return executed;
}

function maybeAiSubstitute(w) {
  const aiSides = w.options?.aiSides;
  if (!aiSides) return;
  const min = mappedMinute(w);
  for (let side = 0; side < 2; side++) {
    if (!aiSides[side] || w.subsUsed[side] + w.subQueue[side].length >= 3) continue;
    const markKey = side + '-' + (min >= 74 ? 74 : min >= 60 ? 60 : 0);
    if (min < 60 || w.aiSubDone?.has(markKey)) continue;
    w.aiSubDone ??= new Set();
    w.aiSubDone.add(markKey);
    // Find most fatigued or booked outfield player not already queued
    const queuedSlots = new Set(w.subQueue[side].map(q => q.outSlot));
    const cand = w.teams[side]
      .filter(p => p.i > 0 && !p.out && !queuedSlots.has(p.slot))
      .sort((a, b) => (a.energy - (a.book ? 0.16 : 0)) - (b.energy - (b.book ? 0.16 : 0)))[0];
    if (!cand || (cand.energy > 0.68 && !cand.book)) continue;
    const queuedBench = new Set(w.subQueue[side].map(q => q.benchUid));
    const sub = w.benches[side]
      .filter(b => !b.used && !b.isKeeper && !queuedBench.has(b.uid))
      .sort((a, b) => {
        const ovrA = a.attrs.reduce((x, y) => x + y, 0) + a.energy * 15;
        const ovrB = b.attrs.reduce((x, y) => x + y, 0) + b.energy * 15;
        return ovrB - ovrA;
      })[0];
    if (sub) queueSubstitution(w, side, cand.slot, sub.uid);
  }
}

function onRelease(w, p, a) {
  w.off = null;
  if (['throw', 'corner', 'goalKick', 'kickoff'].includes(a.restart)) return;
  const line = offLine(w, p.s);
  w.off = new Set(w.teams[p.s].filter(q => !q.out && q !== p && depth(w, p.s, q.x) > line + 0.015).map(q => q.id));
}

export function stop(w, kind, s, x, z, delay = 0.86) {
  if (w.halfSecs >= 1200) delay += ({ throw: 13, goalKick: 19, free: 21, penalty: 42, corner: 23, kickoff: 36 }[kind] || 12) * (0.68 + w.rand() * 0.64);
  w.phase = 'dead'; w.resume = { kind, s, x: clamp(x, 0, 105), z: clamp(z, 0, 68), at: w.t + delay };
  w.off = null; w.own = null; w.flight = null; w.race = null;
  for (const p of w.players) { p.pending = null; p.idea = null; target(p, p.x, p.z, 0, 'watch'); }
}

function offside(w, p) {
  note(w, 'offside', p); stop(w, 'free', 1 - p.s, p.x, p.z);
}

function foul(w, p, v, slide, rear) {
  const penalty = inbox(w, p.s, w.ball);
  if (w.teamStats?.[p.s]) w.teamStats[p.s].fouls++;
  note(w, 'foul', p, { victim: v.id, penalty });
  const r = w.rand();
  if (r < (slide && rear ? 0.173 : slide ? 0.133 : 0.09)) {
    const directRed = r < (rear ? 0.005 : 0.0010);
    if (directRed || ++p.book >= 2) {
      if (w.teams[p.s].filter(q => !q.out).length > 7) {
        p.out = true;
        w.cards[p.s][p.uid] = directRed ? 'red' : 'secondYellow';
        note(w, 'red', p);
        if (!p.i) {
          const team = w.teams[p.s], q = team.filter(a => !a.out).sort((a, b) => b.keep - a.keep)[0];
          const j = team.indexOf(q); team[j] = p; team[0] = q; p.i = q.i; q.i = 0;
          note(w, 'emergencyKeeper', q);
        }
      }
    } else {
      if (!w.cards[p.s][p.uid]) w.cards[p.s][p.uid] = 'yellow';
      note(w, 'yellow', p);
    }
  }
  stop(w, penalty ? 'penalty' : 'free', v.s, penalty ? depth(w, v.s, 94) : w.ball.x, penalty ? 34 : w.ball.z, 1.2);
}

function outside(w, x, z, y) {
  const b = w.ball;
  if (b.x >= -R && b.x <= 105 + R && b.z >= -R && b.z <= 68 + R) return false;
  const dx = b.x - x, dz = b.z - z;
  const ex = b.x < -R ? -R : b.x > 105 + R ? 105 + R : null, ez = b.z < -R ? -R : b.z > 68 + R ? 68 + R : null;
  const tx = ex == null ? Infinity : (ex - x) / dx, tz = ez == null ? Infinity : (ez - z) / dz;
  const last = w.last?.s ?? 0;
  if (tz < tx) {
    note(w, 'touchline', w.last); stop(w, 'throw', 1 - last, x + dx * tz, ez); return true;
  }
  const s = ex === 105 + R ? (w.orientation > 0 ? 0 : 1) : (w.orientation > 0 ? 1 : 0);
  const cross = z + tx * dz, h = y + tx * (b.y - y), width = Math.abs(cross - 34);
  if (width < 3.66 - R && h < 2.44 - R && w.flight?.hit?.restart !== 'throw' && !(w.flight?.hit?.restart && last !== s)) {
    const scorer = w.last?.s === s ? w.last : w.deflected?.s === s ? w.deflected : null;
    w.score[s]++;
    if (w.teamStats?.[s]) w.teamStats[s].onTarget++;
    w.maxDeficit[0] = Math.max(w.maxDeficit[0], w.score[1] - w.score[0]);
    w.maxDeficit[1] = Math.max(w.maxDeficit[1], w.score[0] - w.score[1]);
    let assisterUid = null;
    if (scorer) {
      const rec = w.played[s].get(scorer.uid);
      if (rec) rec.goals++;
      const lp = w.lastPassBy[s];
      if (lp && lp.uid && lp.uid !== scorer.uid && w.t - lp.t <= 6.5) {
        assisterUid = lp.uid;
        const aRec = w.played[s].get(lp.uid);
        if (aRec) aRec.assists++;
      }
    }
    w.lastPassBy[0] = null; w.lastPassBy[1] = null;
    const min = mappedMinute(w);
    w.goalRecords.push({
      minute: min,
      side: s,
      scorerUid: scorer?.uid || null,
      scorerNum: scorer?.num || null,
      scorerName: scorer?.name || null,
      assisterUid,
      ownGoal: !scorer,
      score: [...w.score],
    });
    note(w, 'goal', scorer, { team: s, ownGoal: !scorer, score: [...w.score], minute: min });
    stop(w, 'kickoff', 1 - s, 52.5, 34, 3.15); w.celebrate = w.t;
    if (scorer) {
      const to = pos(w, s, 99, scorer.z > 34 ? 58 : 10); target(scorer, to.x, to.z, 5.8, 'celebrate');
      for (const q of w.teams[s]) if (q !== scorer && !q.out && q.i && gap(q, scorer) < 26)
        target(q, to.x + (q.i % 3 - 1) * 1.8, to.z + (q.z > 34 ? -3 : 3), 5.3, 'celebrate');
    }
    return true;
  }
  if (width < 3.84 && h < 2.59 && (Math.abs(width - 3.66) < 0.16 || width < 3.66 && Math.abs(h - 2.44) < 0.16)) {
    b.x = clamp(b.x, 0.01, 104.99); b.vx *= -0.69; b.vz *= 0.83; b.vy *= 0.82;
    w.flight = null; note(w, 'post', w.last); spur(w); return true;
  }
  note(w, 'behind', w.last);
  if (s === last) stop(w, 'goalKick', 1 - s, depth(w, 1 - s, 5.5), cross < 34 ? 28 : 40);
  else {
    if (w.teamStats?.[s]) w.teamStats[s].corners++;
    stop(w, 'corner', s, ex, clamp(cross < 34 ? 0 : 68, 0, 68));
  }
  return true;
}

function keepers(w) {
  for (const squad of w.teams) {
    const g = squad.find(p => !p.out && !p.i); if (!g || g === w.own || w.t < g.lock || w.t < g.next) continue;
    const b = w.ball, s = g.s, d = dir(w, s), x = depth(w, s, b.x), dist = gap(g, b);
    read(w, g, x < 30 ? 0.11 : 0.25);
    if (x < 31) { g.face = bearing(b.x - g.x, b.z - g.z); g.faceUntil = w.t + 0.26; }
    let to = pos(w, s, clamp(x * 0.155, 1.45, 12), 34 + clamp((b.z - 34) * Math.min(0.21, 5 / Math.max(8, x)), -4.2, 4.2));
    let job = 'keeper';
    if (!w.own && w.flight?.to === g.id) {
      const t = clamp(((g.x - b.x) * b.vx + (g.z - b.z) * b.vz) / Math.max(1, b.vx * b.vx + b.vz * b.vz), 0, 2.8);
      go(g, { x: b.x + b.vx * t, z: b.z + b.vz * t }, 8.1, 'receive-run'); g.next = w.t + 0.056; continue;
    }
    if (!w.own && w.flight?.s !== s && b.vx * d < -0.5) {
      const t = (g.x - b.x) / b.vx;
      if (t > 0 && t < 1.65) {
        const meet = b.z + b.vz * t;
        if (Math.abs(meet - 34) < 6.4) { to = { x: g.x, z: clamp(meet, 29.7, 38.3) }; job = 'save'; }
      }
    }
    if (!w.own && inbox(w, s, b) && dist < 9 && len(b.vx, b.vz) < 11 && w.flight?.from !== g.id) {
      to = { x: b.x + b.vx * 0.18, z: b.z + b.vz * 0.18 }; job = 'collect';
    } else if (w.own && w.own.s !== s && dist < 13 && Math.abs(b.z - 34) < 12) {
      to = pos(w, s, clamp(x * 0.65, 1, 7), 34 + (b.z - 34) * 0.63); job = 'rush';
    }
    go(g, to, job === 'save' ? 8 : job === 'keeper' ? 4.6 : 7.35, job);
  }
}

function keeperTouch(w) {
  const b = w.ball;
  for (const team of w.teams) {
    const g = team[0]; if (w.flight?.s === g.s && w.flight.type === 'pass') continue;
    if (g.out || !inbox(w, g.s, b) || g.ready > w.t || w.flight?.from === g.id && w.t < w.flight.ignore) continue;
    const dist = gap(g, b), v = len(b.vx, b.vz);
    const incoming = -b.vx * dir(w, g.s), inLine = incoming > 3 && Math.abs(b.z + b.vz * depth(w, g.s, b.x) / incoming - 34) < 4.25;
    const shot = w.flight?.type === 'shot' || !!w.flight && inLine, reach = shot ? 1.48 + 0.046 * g.keep : 1.02;
    if (dist > reach || b.y > 2.36 + 0.042 * g.keep) continue;
    if (dist > 0.79 && v < 6) continue;
    if (shot) {
      const dx = b.x - g.x, dz = b.z - g.z, rvx = b.vx - g.vx, rvz = b.vz - g.vz;
      const speed = Math.max(1, len(rvx, rvz)), along = -(dx * rvx + dz * rvz) / speed;
      if (along > 0.27 + speed * DT * 0.68 && depth(w, g.s, b.x) > speed * DT) continue;
      const lateral = Math.abs(dx * rvz - dz * rvx) / speed;
      if (lateral > reach - 0.66 * Math.max(0, b.y - 1.57) - 0.12 * Math.max(0, 0.6 - b.y) || b.y > 2.46) continue;
    }
    if (shot && dist > 0.59 && g.testShot !== w.flight) {
      g.testShot = w.flight;
      const gkSaveBias = w.options?.gkSaveBias || 0;
      g.missed = w.rand() > clamp(0.82 + 0.044 * g.keep - 0.25 * dist - 0.017 * Math.max(0, v - 16) + gkSaveBias, 0.14, 0.96);
    }
    if (shot && g.testShot === w.flight && g.missed && dist > 0.59) {
      if (g.didDive !== w.flight) { g.didDive = w.flight; note(w, 'dive', g, { dist, dx: b.x - g.x, dz: b.z - g.z }); }
      continue;
    }
    const take = dist < 0.788 && b.y < 1.95 && (!shot || w.rand() < 0.48);
    if (shot && w.teamStats) {
      w.teamStats[g.s].saves++;
      w.teamStats[1 - g.s].onTarget++;
    }
    note(w, take ? 'catch' : 'save', g, { dist, shot, dx: b.x - g.x, dz: b.z - g.z });
    if (take) {
      w.off = null;
      gain(w, g); g.hands = w.t + 1.1 + 1.1 * w.rand(); g.next = g.hands; g.touch = g.next;
      target(g, g.x, g.z, 0, 'hands'); g.vx = g.vz = 0;
      b.vx = b.vz = 0;
    } else {
      if (w.flight?.type === 'shot') w.deflected = w.by[w.flight.from];
      const side = b.z < g.z ? -1 : 1;
      const stretch = clamp(Math.abs(b.z - g.z) / 1.55 + 0.17 * Math.abs(b.y - 1.15) + 0.035 * Math.max(0, v - 18));
      const edge = shot && w.rand() < 0.21 + 0.71 * stretch;
      const forward = edge ? -(0.38 + stretch * 0.57) : (0.36 + w.rand() * 0.63);
      const away = clamp(v * (edge ? 0.62 : 0.36), 4, 17);
      strike(b, b.x + dir(w, g.s) * forward, b.z + side, away, edge ? 1.15 + w.rand() * 1.85 : 1 + w.rand() * 2);
      w.flight = null; w.last = g; g.ready = w.t + 0.75; g.lock = w.t + 0.62;
    }
    spur(w); if (take) g.next = g.hands;
    return true;
  }
  return false;
}

function moveTo(p, q) {
  p.x = clamp(q.x, 0.18, 104.82); p.z = clamp(q.z, 0.18, 67.82); p.tx = p.x; p.tz = p.z;
  p.vx = p.vz = 0; p.ready = p.hands = p.lock = p.faceUntil = 0; p.job = 'restart'; p.pending = p.idea = null;
}

export function setup(w, r) {
  // Apply any queued substitutions cleanly at dead-ball restart!
  flushSubstitutions(w);
  const { kind, s, x, z } = r, d = dir(w, s), X = depth(w, s, x);
  const b = w.ball; Object.assign(b, { x, z, y: R, vx: 0, vz: 0, vy: 0 });
  const a = w.teams[s].filter(p => !p.out), def = w.teams[1 - s].filter(p => !p.out);
  const pick = kind === 'goalKick' ? a[0] : kind === 'kickoff' ? a.find(p => p.i === 9) || a.at(-1) :
    a.filter(p => p.i).sort((p, q) => kind === 'penalty' ? q.shoot - p.shoot : gap(p, b) - gap(q, b))[0];
  if (kind === 'kickoff') {
    for (const p of w.players) {
      const xx = p.i ? 24 + 21 * p.band : 3, zz = p.i ? 34 + p.lane * (p.wide ? 23 : 15) : 34;
      moveTo(p, pos(w, p.s, xx, zz));
    }
    const mate = a.find(p => p.i === 6) || a[2];
    if (mate !== pick) moveTo(mate, pos(w, s, 47, 36));
  } else if (kind === 'goalKick') {
    for (const p of w.players) {
      const far = p.s !== s;
      if (!p.i) { moveTo(p, pos(w, p.s, 4, 34)); continue; }
      const xx = far ? 80 - p.band * 48 : 19 + p.band * 41;
      moveTo(p, pos(w, s, xx, 34 + p.lane * 23 + (w.rand() - 0.5) * 4));
    }
  } else if (kind === 'corner' || kind === 'penalty' || kind === 'free' && X > 76) {
    const penalty = kind === 'penalty', freekick = kind === 'free', edge = penalty ? 82 : 89;
    for (const [i, p] of a.entries()) {
      if (!p.i || p === pick) continue;
      moveTo(p, pos(w, s, p.back ? 56 + 1.6 * i : edge + (penalty ? -w.rand() * 4 : w.rand() * 10), 34 + p.lane * 13 + (w.rand() - 0.5) * 4));
    }
    for (const [i, p] of def.entries()) {
      if (!p.i) moveTo(p, pos(w, s, penalty ? 104.84 : 103.5, 34));
      else if (freekick && i <= 3) {
        const t = 9.3 / Math.max(1, len(105 - X, 34 - z));
        moveTo(p, pos(w, s, X + (105 - X) * t, z + (34 - z) * t + (i - 2) * 0.95));
      } else moveTo(p, pos(w, s, p.front ? 62 : penalty ? 81 - w.rand() * 4 : 92 + w.rand() * 9, 34 + p.lane * 14 + (w.rand() - 0.5) * 4));
    }
  } else if (kind === 'throw') {
    const mate = a.filter(p => p !== pick && p.i).sort((p, q) => gap(p, b) - gap(q, b))[0];
    if (mate) moveTo(mate, pos(w, s, clamp(X - 4, 4, 101), z < 34 ? 6 : 62));
  }
  moveTo(pick, { x: x - d * 0.49, z });
  if (kind === 'throw' || kind === 'corner') moveTo(pick, { x: clamp(x, 0.42, 104.58), z: z < 34 ? 0.45 : 67.55 });
  for (const p of w.players) {
    if (p === pick || p.out) continue;
    const radius = p.s === s ? 2 : kind === 'throw' ? 2.5 : kind === 'goalKick' ? 11 : kind === 'penalty' && !p.i ? 0 : 9.15;
    const sep = gap(p, b);
    if (sep < radius) {
      const u = bearing(p.z - b.z, p.x - b.x); moveTo(p, { x: b.x + cosine(u) * radius, z: b.z + sine(u) * radius });
      if (gap(p, b) < radius - 0.2) moveTo(p, { x: b.x + (x > 52.5 ? -radius : radius), z: b.z + (p.i - 5) * 1.1 });
    }
    p.yaw = bearing(x - p.x, z - p.z); p.lock = p.ready = p.faceUntil = 0; p.vx = p.vz = 0;
    target(p, p.x, p.z, 0, 'restart');
  }
  pick.yaw = kind === 'throw' ? (z < 34 ? 0 : Math.PI) : bearing(d, 0);
  w.deflected = null; w.last = pick; w.own = null; w.phase = 'set'; w.resume = { ...r, pick, at: w.t + 0.8 }; w.flight = null;
  w.center = { x, z }; w.cut = w.t; note(w, 'setup', pick, { kind });
}

function restart(w) {
  const a = w.resume, p = a.pick, { kind, s } = a, b = w.ball;
  const teammates = w.teams[s].filter(q => q !== p && !q.out && q.i), D = gap(b, pos(w, s, 105, 34));
  let chosen;
  if (kind === 'penalty' || kind === 'free' && D < 28 && w.rand() < 0.64) {
    chosen = { type: 'shot', x: end(w, s), z: 34 + (w.rand() < 0.5 ? -2.6 : 2.6), penalty: kind === 'penalty' };
  } else {
    let best = -1e4, q = null;
    for (const m of teammates) {
      const l = gap(b, m), space = nearest(w, 1 - s, m)[1];
      let risk = 0;
      for (const opp of w.teams[1 - s]) if (!opp.out) {
        const [t, g] = aimLine(b, m, opp);
        if (t > 0.03 && t < 1) risk += Math.max(0, 2.4 - g);
      }
      const score = (kind === 'corner' ? -gap(m, pos(w, s, 96, 34)) * 0.58 : -0.42 * l) + Math.min(space, 8) - risk * 4 + w.rand() * 1.6;
      if (score > best) { best = score; q = m; }
    }
    if (!q) q = teammates[0] || w.teams[s][0];
    chosen = { type: 'pass', x: q.x, z: q.z, to: q.id, loft: kind === 'corner' || gap(q, b) > 25 || kind === 'throw' };
    if (kind === 'throw') chosen.throw = true;
  }
  w.phase = 'open'; w.resume = null;
  if (!release(w, p, { ...chosen, restart: kind })) {
    // Safety fallback if player drifted slightly on restart
    moveTo(p, { x: b.x - dir(w, s) * 0.45, z: b.z });
    release(w, p, { ...chosen, restart: kind });
  }
  w.stats[kind] = (w.stats[kind] || 0) + 1;
  w.attacker = p; spur(w);
}

export function resumeSecondHalf(w) {
  if (w.phase !== 'interval') return false;
  advance(w);
  w.half = 2; w.orientation = -1; w.off = null; w.race = null; w.celebrate = -100;
  for (const p of w.players) if (!p.out) p.energy = Math.min(1, p.energy + 0.14);
  setup(w, { kind: 'kickoff', s: 1, x: 52.5, z: 34 });
  return true;
}

export function match(seed = 1, options = {}) {
  const halfSecs = options.halfSecs || 120; // Default 4m00s fast-paced full match (120s x 2)
  const opts = {
    halfSecs,
    // Calibrated defaults for 4-min fast match so average goals/match stays realistic (~2.3-2.9)
    tempoBoost: options.tempoBoost ?? (halfSecs <= 140 ? 5.8 : 0),
    shotErrScale: options.shotErrScale ?? (halfSecs <= 140 ? 0.45 : 1),
    gkSaveBias: options.gkSaveBias ?? (halfSecs <= 140 ? -0.32 : 0),
    pauseAtHalftime: options.pauseAtHalftime ?? true,
    ...options,
  };
  const w = world(seed, opts);
  roles(w);
  Object.assign(w, {
    rules: true,
    onRelease: (w, p, a) => { w.attacker = p; onRelease(w, p, a); },
    outside, offside, keepers, keeperTouch, foul,
    halfSecs: opts.halfSecs, celebrate: -100, cut: 0,
  });
  setup(w, { kind: 'kickoff', s: 0, x: 52.5, z: 34 });
  return w;
}

export function tick(w) {
  if (w.phase === 'end') return;
  if (w.phase === 'interval') {
    if (w.options.pauseAtHalftime) return; // Hold cleanly until UI calls resumeSecondHalf(w)
    resumeSecondHalf(w);
    return;
  }
  if (w.phase === 'open') {
    if (w.n % 50 === 0) maybeAiSubstitute(w);
    liveStep(w);
  } else {
    advance(w);
    if (w.phase === 'dead') {
      const b = w.ball; roll(b);
      if (w.t - w.celebrate < 3.25) {
        if (b.x < -1.65 || b.x > 106.65) { b.vx *= -0.12; b.x = clamp(b.x, -1.65, 106.65); }
        b.z = clamp(b.z, 30.46, 37.54); b.vz *= 0.89;
        if (w.t - w.celebrate > 0.4) b.vx *= 0.78;
      } else { b.vx *= 0.87; b.vz *= 0.87; }
      if (w.t >= w.resume.at) setup(w, w.resume);
    } else {
      if (w.resume.kind === 'throw') w.ball.y = R + (2.15 - R) * clamp((w.t - w.cut) / 0.55);
      if (w.t >= w.resume.at) restart(w);
    }
  }
  if (w.n >= Math.round(w.halfSecs * w.half / DT) + (w.extra || 0)) {
    if (w.resume?.kind === 'penalty' || w.flight?.hit?.restart === 'penalty') {
      w.extra = (w.extra || 0) + 1; return;
    }
    if (w.half === 2) { w.phase = 'end'; note(w, 'end'); return; }
    note(w, 'half'); w.phase = 'interval';
  }
}

export function fastFinish(w) {
  let guard = 0;
  while (w.phase !== 'end' && guard++ < 400000) {
    if (w.phase === 'interval') resumeSecondHalf(w);
    tick(w);
  }
  return w;
}
