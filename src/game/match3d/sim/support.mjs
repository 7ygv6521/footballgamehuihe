import { dir, depth, pos, gap, clamp, target, len, obeyFactor } from './world.mjs';
import { offLine, nearest, aimLine } from './onball.mjs';

// Band and lateral fraction define a formation (matches PLAYER_DATA.formations indices 0..9 1-to-1).
export const formations = [
  [4, 3, 3],
  [4, 4, 2],
  [3, 5, 2],
  [4, 2, 3, 1],
  [4, 1, 4, 1],
  [5, 4, 1],
  [4, 2, 2, 2],
  [3, 4, 3],
  [3, 4, 2, 1],
  [5, 3, 2],
];

export function roles(w) {
  for (let s = 0; s < 2; s++) {
    const idx = w.shapes?.[s] ?? w.options.shapes?.[s] ?? 0;
    const bands = formations[idx] || formations[0];
    let n = 0;
    for (let i = 0; i < bands.length; i++) {
      const count = bands[i];
      for (let j = 0; j < count; j++) {
        const p = w.teams[s][++n];
        if (!p) continue;
        p.band = i / (bands.length - 1);
        p.lane = (j - (count - 1) / 2) * 2 / Math.max(1, count - 1) * (count === 2 ? 0.4 : 1) * (s ? -1 : 1);
        p.wide = Math.abs(p.lane) > 0.72;
        p.front = i === bands.length - 1;
        p.back = i === 0;
      }
    }
  }
}

export function read(w, p, interval) {
  p.next = w.t + interval * (0.78 + w.rand() * 0.44);
  w.stats.reads = (w.stats.reads || 0) + 1;
}

export function go(p, q, v, job) {
  // Never throttle active pressing, screening, or urgent recovery runs!
  // Gentle positional micro-shifts use a clean deadband + smooth target blend to eliminate jitter/180-deg overshoot reversals.
  const shapeOnly = job === 'cover' || job === 'outlet' || job === 'protect' || job === 'width' || job === 'pocket';
  const sameJob = p.job === job;
  const shift = len(p.tx - q.x, p.tz - q.z);
  if (sameJob && shift < (shapeOnly ? 1.15 : 0.60)) return;
  let gx = q.x, gz = q.z;
  if (sameJob && (shapeOnly || job === 'support' || job === 'triangle') && v <= 7.4 && gap(p, q) < 6.0 && shift < 3.6) {
    // Low-pass target smoothing prevents sudden 110° target reversals around a shifting zonal anchor without slowing urgent retreats
    gx = p.tx * 0.42 + q.x * 0.58;
    gz = p.tz * 0.42 + q.z * 0.58;
  }
  if (shapeOnly) {
    const h = len(gx - p.x, gz - p.z);
    const recovering = v > 7.4 || h > 5.8;
    if (!recovering) v = Math.min(v, 2.55 + 0.40 * h);
  }
  target(p, gx, gz, v, job);
}

function originSpeed(w, s) { return w.own?.s === s ? w.own.vx * dir(w, s) : 0; }

function attackMap(w, s) {
  const b = w.ball, d = dir(w, s), x = depth(w, s, b.x), side = b.z < 34 ? -1 : 1;
  const lane = Math.abs(b.z - 34);
  const order = w.orders?.[s] || 'balanced';
  const origin = w.own || w.by[w.flight?.from];
  const players = w.teams[s].filter(p => p.i && !p.out && p !== origin);
  const line = offLine(w, s);

  // Persistent attacking role hysteresis: keep roles stable during continuous possession!
  w.attLocks ||= [{}, {}];
  const lock = w.attLocks[s];
  const carrierId = w.own?.s === s ? w.own.id : 0;
  if (lock.side !== s) {
    lock.side = s;
    lock.carrierId = carrierId;
    lock.triId = 0; lock.triUntil = 0;
    lock.pivId = 0; lock.pivUntil = 0;
    lock.widthId = 0; lock.widthUntil = 0;
    lock.pocketId = 0; lock.pocketUntil = 0;
  } else if (lock.carrierId !== carrierId) {
    lock.carrierId = carrierId;
    lock.triUntil = 0;
    lock.pivUntil = 0;
  }

  // 1. Weak-Side Width Holder: whenever ball shifts off dead-center (|z-34| > 3.5), pin ONE opposite-flank player wide (never yank fullbacks forward out of rest-defense!)
  let widthHolder = null;
  if (order !== 'defend' && lane > 3.5) {
    const weakSign = -side;
    let bestW = 1e4;
    for (const p of players) {
      if (p.back && !p.wide) continue; // CBs never hold touchline width
      if (!p.wide && !p.front) continue;
      const pSign = Math.sign(p.lane || (p.z - 34));
      if (pSign !== weakSign) continue;
      const stickyW = (p.id === lock.widthId && w.t < (lock.widthUntil || 0)) ? -9.5 : 0;
      const rolePref = (p.front && p.wide) ? -5.5 : (!p.back && p.wide) ? -4.2 : (p.back && p.wide) ? -1.8 : 2.0;
      const zPref = -Math.max(0, (p.z - 34) * weakSign) * 0.14;
      const sc = rolePref + stickyW + zPref + Math.abs(depth(w, s, p.x) - Math.min(86, x + 10)) * 0.10;
      if (sc < bestW) { bestW = sc; widthHolder = p; }
    }
    if (widthHolder && widthHolder.id !== lock.widthId) {
      lock.widthId = widthHolder.id;
      lock.widthUntil = w.t + 1.35;
    }
  } else {
    lock.widthId = 0;
    lock.widthUntil = 0;
  }

  // Identify holding DM (#6) FIRST so #6 stays anchored as rest-defense link instead of getting stranded in opponent's 6-yard box!
  const mids = players.filter(p => !p.back && !p.front);
  const centralFwds = players.filter(p => p.front && !p.wide);
  const dmPlayer = mids.slice().sort((a, b) => (a.band - b.band) || (Math.abs(a.lane) - Math.abs(b.lane)))[0] || null;

  // 2. Two-Phase Final-Third Box Attack (forwards flood box early; 1-striker shapes add 1 attacking mid from x>=55; deep mids join at x>=58/68)
  const boxWide = (order !== 'defend' || x > 58) && (
    (order === 'wing' && x > 43 && lane > 8.5)
    || ((x > 43 || (x > 41 && originSpeed(w, s) > 2.4)) && lane > 10.0)
  );
  const boxCentral = (order !== 'defend' || x > 58) && !boxWide && x > 43 && lane <= 10.0;
  const box = boxWide || boxCentral;
  const boxMode = boxWide ? 'wide' : boxCentral ? 'central' : null;
  const net = pos(w, s, 95, 34 + side * (boxWide ? 4.5 : 0));
  const urgency = p => {
    const keepSlot = (p.job === 'near-post' || p.job === 'pin-cb') ? -8.5
      : (p.job === 'far-post' || p.job === 'channel-run') ? -6.5
      : (p.job === 'cutback' || p.job === 'back-post') ? -5.0
      : p.job === 'edge' ? -2.8 : 0;
    const widthHoldPen = (p === widthHolder && x < 62) ? 10.5 : 0;
    return gap(p, net) - 13 * p.band + (p.front ? -4.5 : 0) + (p.wide ? 2.2 : 0)
      - (p.aceSkill === 'aerial_king' || p.aceSkill === 'poacher' ? 3.4 : 0)
      + keepSlot + widthHoldPen;
  };
  let runners = null;
  if (box) {
    const rawRunners = players.filter(p => !p.back && p !== dmPlayer).sort((a, b) => urgency(a) - urgency(b));
    runners = [];
    const singleStriker = players.filter(p => p.front).length <= 1;
    let midRunners = 0, extraAttMid = 0;
    const maxMidRunners = x >= 60 ? 2 : x >= 50 ? 1 : 0;
    for (const p of rawRunners) {
      const isMid = !p.front && !p.back;
      if (isMid) {
        if (singleStriker && p.band >= 0.58 && x >= 50 && extraAttMid < 1) {
          extraAttMid++;
        } else {
          if (midRunners >= maxMidRunners) continue;
          midRunners++;
        }
      }
      runners.push(p);
    }
  }

  // 3. Dedicated Pocket / Between-the-Lines Link Player (10-role / dropping 2nd striker)
  let pocketMan = null;
  if (order !== 'defend' && x >= 24 && x <= 78) {
    const candidates = centralFwds.length >= 2
      ? [centralFwds.slice().sort((a, b) => (b.pass + b.control - b.shoot * 0.4) - (a.pass + a.control - a.shoot * 0.4))[0]]
      : mids.filter(p => p !== dmPlayer && p !== widthHolder);
    let bestPkt = 1e4;
    for (const p of candidates) {
      if (!p || p === widthHolder) continue;
      const stickyP = (p.id === lock.pocketId && w.t < (lock.pocketUntil || 0)) ? -7.5 : 0;
      const sc = -p.band * 6.0 + Math.abs(p.lane) * 5.0 - (p.pass + p.control) * 0.35 + stickyP;
      if (sc < bestPkt) { bestPkt = sc; pocketMan = p; }
    }
    if (pocketMan && pocketMan.id !== lock.pocketId) {
      lock.pocketId = pocketMan.id;
      lock.pocketUntil = w.t + 1.35;
    }
  }

  // 4. Live 2-Option Passing Triangle around ball carrier WITH hard commitment hysteresis!
  let triangleHelper = null;
  let pivotHelper = null;
  if (w.own?.s === s && w.own.i) {
    const carrierPress = nearest(w, 1 - s, w.own)[1];
    const boxSet = runners ? new Set(runners.slice(0, 4)) : null;
    const isWeakWideBack = p => p.back && p.wide && Math.sign(p.lane || 0) === -side && lane > 7.5;
    // Hard-lock current triangleHelper while valid and within passing range!
    if (lock.triId && w.t < (lock.triUntil || 0)) {
      const kept = players.find(p => p.id === lock.triId && p !== widthHolder && !isWeakWideBack(p) && !(boxSet && boxSet.has(p)) && !(p.back && !p.wide && x < 36) && gap(p, w.own) >= 5.2 && gap(p, w.own) <= 27);
      if (kept) triangleHelper = kept;
    }
    if (!triangleHelper) {
      let bestTri = 1e4;
      for (const p of players) {
        if (p === widthHolder || isWeakWideBack(p) || (boxSet && boxSet.has(p))) continue;
        if (p.back && !p.wide && x < 36) continue; // Keep CBs split cleanly during own-third build-up!
        if (p.back && x > 56) continue;
        const g = gap(p, w.own);
        if (g < 8.0 || g > 25) continue;
        const prog = depth(w, s, p.x) - x;
        const stickyT = (p.id === lock.triId) ? -4.5 : 0;
        const score = g + stickyT - (prog > -1 && prog < 16 ? 4.5 : 0) + (p.back ? 4.5 : 0) + (p === pocketMan ? 3.5 : 0);
        if (score < bestTri) { bestTri = score; triangleHelper = p; }
      }
      if (triangleHelper) {
        lock.triId = triangleHelper.id;
        lock.triUntil = w.t + 1.15;
      }
    }
    if (order !== 'defend' && (carrierPress < 5.6 || order === 'possession' || x < 44)) {
      if (lock.pivId && w.t < (lock.pivUntil || 0)) {
        const keptP = players.find(p => p.id === lock.pivId && p !== triangleHelper && p !== widthHolder && !isWeakWideBack(p) && p !== pocketMan && !(boxSet && boxSet.has(p)) && !(p.back && !p.wide && x < 36) && gap(p, w.own) >= 7.0 && gap(p, w.own) <= 27);
        if (keptP) pivotHelper = keptP;
      }
      if (!pivotHelper) {
        let bestPiv = 1e4;
        for (const p of players) {
          if (p === triangleHelper || p === widthHolder || isWeakWideBack(p) || p === pocketMan || (boxSet && boxSet.has(p))) continue;
          if (p.back && !p.wide && x < 36) continue;
          if (p.front && x < 56) continue;
          const g = gap(p, w.own);
          if (g < 8.5 || g > 26) continue;
          const oppSideBonus = Math.sign(p.z - w.own.z) !== Math.sign((triangleHelper?.z ?? 34) - w.own.z) ? -3.8 : 0;
          const stickyPiv = (p.id === lock.pivId) ? -4.0 : 0;
          const score = g + oppSideBonus + stickyPiv + (p.front ? 4.5 : 0) + (p === dmPlayer ? -2.2 : 0);
          if (score < bestPiv) { bestPiv = score; pivotHelper = p; }
        }
        if (pivotHelper) {
          lock.pivId = pivotHelper.id;
          lock.pivUntil = w.t + 1.15;
        }
      }
    }
  }

  // Opponent defending back-line & midfield-line averages (expressed in our attacking depth) for true pocket targeting
  const oppBacks = w.teams[1 - s].filter(q => !q.out && q.i && q.back);
  const oppMids = w.teams[1 - s].filter(q => !q.out && q.i && !q.back && !q.front);
  const oppBackX = oppBacks.length
    ? oppBacks.reduce((acc, q) => acc + depth(w, s, q.x), 0) / oppBacks.length
    : line;
  const oppMidX = oppMids.length
    ? oppMids.reduce((acc, q) => acc + depth(w, s, q.x), 0) / oppMids.length
    : Math.max(20, oppBackX - 11.5);

  return {
    x, b, d, side, lane, box, boxMode, runners, origin, line,
    triangleHelper, pivotHelper, widthHolder, pocketMan, dmPlayer,
    oppBacks, oppBackX, oppMidX,
  };
}

export function support(w, s) {
  const a = attackMap(w, s);
  const {
    x, b, d, side, lane, box, boxMode, runners, origin, line,
    triangleHelper, pivotHelper, widthHolder, pocketMan, dmPlayer,
    oppBacks, oppBackX, oppMidX,
  } = a;
  const order = w.orders?.[s] || 'balanced';
  const focusLane = w.lanes?.[s] || 'balanced';
  const inCounter = order === 'counter' && w.t < (w.counterWindowUntil?.[s] || 0);
  const targetWingSign = focusLane === 'left' ? -d : focusLane === 'right' ? d : 0;
  const spRuns = w.setPieceRuns && w.setPieceRuns.side === s && w.t <= w.setPieceRuns.until ? w.setPieceRuns.map : null;
  const attAnchorX = x * 0.65 + depth(w, s, w.center?.x ?? b.x) * 0.35;
  const inBuildUp = Boolean(w.own?.s === s && x < 36);
  const carrierFacingAhead = w.own?.s === s
    ? ((Math.sin(w.own.yaw) * d) > 0.25)
    : true;

  // True between-the-lines pocket depth: sits right inside the gap between opponent back four & midfield four!
  const rawPocketX = oppBackX - oppMidX >= 4.2
    ? (oppBackX * 0.52 + oppMidX * 0.48)
    : (oppBackX - 5.5);
  const pocketX = clamp(rawPocketX, Math.max(32, x + 2.5), Math.min(85, oppBackX - 1.35, line - 1.8));

  const baseDepth = order === 'attack' ? 6.4
    : order === 'wing' ? 4.8
    : order === 'possession' ? 4.2
    : order === 'counter' ? (inCounter ? 12.5 : -6.2)
    : order === 'defend' ? -11.5
    : 0;
  const basePace = order === 'attack' ? 0.25
    : order === 'wing' ? 0.14
    : order === 'possession' ? -0.10
    : order === 'counter' ? (inCounter ? 0.62 : -0.22)
    : order === 'defend' ? -0.35
    : 0;

  // Track already-assigned attacking targets this tick for smooth 2D anti-clumping
  const assignedAtt = [];
  if (w.own?.s === s) assignedAtt.push({ x: w.own.x, z: w.own.z, isCarrier: true, inBox: false });

  for (const p of w.teams[s]) {
    if (!p.i || p.out || p === w.own || p.lock > w.t || p.next > w.t) continue;
    if (p.runArrow && w.t > p.runArrow.until) p.runArrow = null;

    // 1. Structured Set-Piece Attacking Runs (near-post, central target, far-post, edge-box)
    if (spRuns && spRuns[p.id]) {
      const sp = spRuns[p.id];
      read(w, p, 0.14);
      const spPt = pos(w, s, sp.tx, sp.tz);
      p.runArrow = sp.kind !== 'edge' ? { tx: spPt.x, tz: spPt.z, kind: sp.kind, until: w.t + 1.15 } : null;
      go(p, spPt, sp.kind === 'edge' ? 6.6 : 8.55, sp.kind);
      assignedAtt.push({ x: spPt.x, z: spPt.z, inBox: true });
      continue;
    }

    const near = gap(p, b) < 22, sign = Math.sign(p.lane);
    const obey = obeyFactor(w, p);
    const laneObey = obey >= 0.76 ? obey : 0;
    const effWingSign = laneObey > 0 ? targetWingSign : 0;
    const depthBias = baseDepth * (0.28 + 0.72 * obey);
    const paceBoost = basePace + 0.12 * clamp(p.formTier || 0, -2, 2);
    const wingPull = effWingSign * 8.6 * laneObey;
    const centerPinch = (focusLane === 'center' && laneObey > 0) ? 6.4 * laneObey : 0;
    const wingStretch = order === 'wing' ? (1.16 + 0.16 * obey) : order === 'possession' ? 0.99 : order === 'defend' ? 0.80 : order === 'attack' ? 1.14 : 1.10;

    const rank = box && runners ? runners.indexOf(p) : -1;
    read(w, p, (box && rank >= 0 && rank < 4) ? 0.16 : near ? 0.22 : 0.34);
    const ownDepth = depth(w, s, p.x);
    let tx, tz, task = 'support', pace = (near ? 6.15 : 5.25) + paceBoost;
    let showArrow = false;
    let isBoxSlot = false;

    // 2. Final-Third 4-Slot Box Matrix (Wide Cross Matrix OR Central/Half-Space Penetration Matrix!)
    if (box && rank >= 0 && rank < 4 && (order !== 'defend' || (p.front && rank < 2 && x > 60))) {
      isBoxSlot = rank < 3 || x > 58;
      const edgeX = x > 58 ? 91.8 : 89.0;
      if (boxMode === 'wide') {
        tx = [98.4, 97.2, 93.8, edgeX][rank];
        tz = 34 + side * [4.8, -6.6, 1.5, -1.6][rank];
        task = ['near-post', 'far-post', 'cutback', 'edge'][rank];
        pace = rank < 3 ? 9.25 : 8.45;
        if (rank < 2) showArrow = true;
      } else {
        const runSide = b.z >= 34 ? -1 : 1;
        tx = [98.2, 96.8, 95.0, edgeX][rank];
        tz = [34 - runSide * 3.5, 34 + runSide * 9.2, 34 + runSide * 14.2, 34 - runSide * 5.0][rank];
        task = ['pin-cb', 'channel-run', 'back-post', 'edge'][rank];
        pace = rank < 3 ? 9.20 : 8.40;
        if (rank === 1 || rank === 2) showArrow = true;
      }
    } else if (p === widthHolder) {
      // 3. Dedicated Weak-Side Width Holder: snaps touchline-wide quickly, and front wingers attack back post inside box from x>64!
      const weakSign = -side;
      const crashBackPost = p.front && x > 62 && order !== 'defend';
      const targetLat = crashBackPost ? 15.8 : (order === 'wing' ? 31.8 : order === 'possession' ? 29.0 : 30.4);
      const tuckLate = (!crashBackPost && x > 86) ? 0.90 : 1.0;
      tz = clamp(34 + weakSign * targetLat * tuckLate, 2.0, 66.0);
      const baseWDepth = crashBackPost
        ? Math.max(92.4, Math.min(96.4, line - 0.25))
        : p.front
          ? Math.max(x + 12, Math.min(93, line - 0.8))
          : p.back
            ? clamp(attAnchorX - 14 + depthBias * 0.35, 22, 54)
            : clamp(x + 7.5 + depthBias * 0.5, 34, Math.min(86, line - 1.2));
      tx = clamp(baseWDepth, 26, Math.min(96.5, line - 0.25));
      if (crashBackPost) isBoxSlot = true;
      task = crashBackPost ? 'back-post' : 'width';
      const needWideSnap = !crashBackPost && Math.abs(p.z - 34) < 23.0;
      pace = (crashBackPost ? 8.95 : needWideSnap ? 8.15 : x > 74 || inCounter ? 7.85 : 6.95) + paceBoost;
    } else if (p === pocketMan && x >= 24 && x <= 78) {
      // 4. Between-the-Lines Pocket / Link-Up Playmaker (#10 or Dropping 2nd Striker)
      tx = pocketX;
      const halfSpaceSign = effWingSign !== 0 ? effWingSign : lane > 10 ? side : (p.lane >= 0 ? 1 : -1);
      tz = clamp(34 + halfSpaceSign * (lane > 14 ? 9.5 : 8.2) + (b.z - 34) * 0.16 + wingPull * 0.35, 13.0, 55.0);
      task = 'pocket';
      pace = (gap(p, pos(w, s, tx, tz)) > 8 ? 7.35 : 6.25) + paceBoost;
    } else if (p === triangleHelper && w.own) {
      // 5. Forward-Diagonal Passing Triangle Option (tighter triangles in Possession, wider channels in Wing!)
      const isPoss = order === 'possession';
      const isWing = order === 'wing';
      const prefSign = effWingSign !== 0 ? effWingSign
        : isPoss ? (w.own.z > 34 ? -1 : 1)
        : isWing ? (w.own.z >= 34 ? 1 : -1)
        : Math.abs(w.own.z - 34) > 16 ? (w.own.z > 34 ? -1 : 1) : (p.z >= w.own.z ? 1 : -1);
      const fwdStep = x > 76 ? 5.5 : isPoss ? 8.4 : inCounter ? 15.5 : 12.2;
      const latStep = isPoss ? 10.4 : isWing ? 17.5 : 13.8;
      const inMidPocketZone = x >= 34 && x <= 70 && oppBackX - oppMidX >= 4.2 && Math.abs(pocketX - (x + fwdStep)) < 18;
      tx = clamp(inMidPocketZone ? pocketX : (x + fwdStep), 18, Math.min(94, line - 1.1));
      tz = clamp(w.own.z + prefSign * latStep, isPoss ? 10.5 : 3.2, isPoss ? 57.5 : 64.8);
      task = 'triangle';
      pace = (inCounter ? 8.2 : 7.25) + paceBoost;
    } else if (p === pivotHelper && w.own) {
      // 6. Secondary Pivot / Recycling Option (opposite angle, clean 11-15m separation!)
      const isPoss = order === 'possession';
      const triZ = triangleHelper?.z ?? w.own.z;
      const oppSign = isPoss ? (w.own.z > 34 ? -1 : 1) : (triZ >= w.own.z ? -1 : 1);
      const stepX = x < 38 ? 7.0 : x > 74 ? -6.5 : -4.0;
      tx = clamp(x + stepX, 15, Math.min(84, line - 2.5));
      tz = clamp(isPoss ? (34 + (w.own.z - 34) * 0.28 + oppSign * 10.5) : (w.own.z + oppSign * 13.8), isPoss ? 11.0 : 5.0, isPoss ? 57.0 : 63.0);
      task = 'support';
      pace = 6.75 + paceBoost;
    } else if (p.back) {
      // 7. Back-Four Build-Up Split (CBs split 20-25m wide!) & Tactical Rest-Defense Discipline
      if (inBuildUp) {
        if (!p.wide) {
          const cbSide = Math.sign(p.lane || (p.i % 2 ? 1 : -1));
          const gkBuild = w.own.i === 0;
          const cbSpread = gkBuild ? (order === 'possession' ? 12.6 : 11.8) : (order === 'possession' ? 10.2 : 9.4);
          tx = clamp(gkBuild ? 14.8 : Math.min(x - 3.4, 21.5), 8.2, 22.5);
          tz = clamp(34 + cbSide * cbSpread + (b.z - 34) * (gkBuild ? 0.08 : 0.24), 13.5, 54.5);
          task = 'protect';
          pace = 7.95;
        } else {
          // Fullbacks hold compact build-up height (+6m ahead of CBs) and split briskly to the touchline!
          tx = clamp(x + (order === 'wing' ? 9.0 : 7.0), 19.0, 32.0);
          tz = clamp(34 + sign * (order === 'wing' ? 32.0 : order === 'defend' ? 23.0 : 30.2), 1.8, 66.2);
          task = 'width';
          pace = Math.abs(p.z - 34) < (order === 'defend' ? 20.0 : 25.0) ? 8.35 : 6.85;
        }
      } else {
        const focusFb = effWingSign !== 0 && sign === effWingSign;
        const overlapX = order === 'wing' ? 44 : focusFb ? 46 : order === 'attack' ? 52 : order === 'possession' ? 58 : 60;
        const canOver = order !== 'defend' && order !== 'counter';
        const isBallSideFb = p.wide && (sign === side || (focusFb && x > 48));
        const over = canOver && isBallSideFb && x > overlapX && x < 88 && gap(p, b) < (order === 'wing' ? 32 : 26) && (order === 'wing' || Math.abs(b.z - 34) < 24);
        let cbCap = order === 'attack' ? 54 : order === 'possession' ? 51 : order === 'wing' ? 47 : order === 'counter' ? 41 : order === 'defend' ? 34 : 45;
        if (!p.wide && order !== 'attack') {
          let highestOppX = 99;
          for (const opp of w.teams[1 - s]) {
            if (!opp.i || opp.out) continue;
            const ox = depth(w, s, opp.x);
            if (ox < highestOppX) highestOppX = ox;
          }
          // Rest-Defense Goal-Side Law: never push CBs past the opponent's highest counter-outlet striker!
          if (highestOppX < 70) cbCap = Math.min(cbCap, Math.max(19.5, highestOppX - 3.8));
        }
        // Rest-Defense 3+1 Law: squeeze back-four up compactly behind our midfield (wing fullbacks push aggressively forward!)
        const fbCap = over ? Math.min(order === 'wing' ? 76 : 70, cbCap + (order === 'wing' ? 18 : 12)) : isBallSideFb ? Math.min(56, cbCap + 3.5) : Math.min(51, cbCap + 1.4);
        const fbStep = over ? (order === 'wing' ? 8.5 : 6.0) : isBallSideFb ? 2.2 : 0.4;
        tx = over ? Math.min(x + fbStep, fbCap) : clamp(attAnchorX - 15.6 + (p.wide ? fbStep : 0) + depthBias * 0.65, 14, p.wide ? fbCap : cbCap);
        const backSpan = p.wide ? 30.2 * wingStretch : 18.0;
        const weakSideFbHold = p.wide && !over && sign === -side && lane > 4.0;
        tz = over ? 34 + sign * (order === 'wing' ? 32.0 : 30.4)
          : weakSideFbHold ? clamp(34 + sign * (order === 'defend' ? 22.0 : order === 'wing' ? 32.0 : 30.2), 1.8, 66.2)
          : 34 + p.lane * backSpan + (b.z - 34) * (p.wide ? 0.14 : 0.34) + wingPull * 0.25;
        task = over ? 'overlap' : 'protect';
        const fbWideSnap = weakSideFbHold && Math.abs(p.z - 34) < (order === 'defend' ? 19.5 : 26.5);
        pace = over ? 8.35 : (!p.wide && ownDepth > cbCap + 2.0) ? 8.65 : fbWideSnap ? 8.55 : gap(p, b) > 32 ? 6.6 : 5.55;
        if (over && x > 50) showArrow = true;
      }
    } else if (p.front) {
      // 8. Front-Line Attackers: Pre-Box Staging + Tactical Identity Runs (Wing stretch, Counter break, Anti-High-Line runs, Possession link)
      const available = line - ownDepth;
      const oppHighLine = (w.orders?.[1 - s] === 'attack' || oppBackX < 58) && x >= 22 && x <= 68;
      const preBoxStage = x >= 48 && x <= 70 && order !== 'defend';
      const sprintTrigger = inCounter || (oppHighLine && carrierFacingAhead && available > 0.6 && gap(p, b) < 42) || (carrierFacingAhead && available > 1.2 && x > 48 && gap(p, b) < 34);
      const run = available > 0.8 && (inCounter || oppHighLine ? x > 20 : x > (order === 'counter' ? 28 : 40));
      const possDrop = order === 'possession' && x < 64 && gap(p, b) > 16 ? -4.2 * obey : 0;
      const stagedMin = preBoxStage ? Math.min(91.0, line - 0.5) : (x + (order === 'possession' ? 6.5 : 9));
      tx = Math.max(stagedMin, Math.min(x + (inCounter || oppHighLine ? 32 : 23), line - 0.7)) + p.pref.xRun * 1.4 + depthBias * 0.55 + possDrop;
      const baseSpan = p.wide && x < 84 ? 30.8 * wingStretch : 15.5;
      tz = 34 + p.lane * baseSpan + (b.z - 34) * 0.08 + (centerPinch ? -(p.lane * centerPinch) : wingPull * 0.75);
      if (run && sprintTrigger && (oppHighLine ? x > 22 : x > 42) && x < 86) {
        let nearCb = null, cbDist = 99;
        for (const q of oppBacks) {
          const gd = gap(p, q);
          if (gd < cbDist) { cbDist = gd; nearCb = q; }
        }
        const diagSign = nearCb ? (p.z >= nearCb.z ? 1 : -1) : (p.z < 34 ? 1 : -1);
        if (available < 2.2) {
          tx = Math.min(line - 0.40, tx);
          tz = clamp(tz + diagSign * 3.8, 5.5, 62.5);
        } else {
          tx = Math.max(tx, line + 0.55);
          tz = clamp(tz + diagSign * 3.0, 6.0, 62.0);
        }
        showArrow = gap(p, b) < 38 && (inCounter || oppHighLine || x > 48);
      }
      const inverted = p.wide && (p.foot * Math.sign(p.z - 34) * d > 0);
      if (p.wide && x > 56) {
        if (order === 'wing' && x < 88 && obey >= 0.80) tz = clamp(34 + sign * 31.4, 2.0, 66.0);
        else if (inverted && order !== 'wing') tz += (34 - tz) * 0.25;
      }
      if (p.wide && side === sign && Math.abs(b.z - 34) > 19 && x > 58 && order !== 'wing') tz = 34 + sign * 12.5;
      task = (run && sprintTrigger) ? 'break' : p.wide ? 'width' : 'support';
      pace = (inCounter ? 8.95 : (run && sprintTrigger) ? 8.20 : preBoxStage ? 7.95 : 6.45) + paceBoost;
    } else {
      // 9. Midfielders: Differentiated #6 DM Rest-Defense Anchor, #8 Half-Space Pocket Runner, and Wide Midfielder
      const isDm = p === dmPlayer;
      if (inBuildUp && isDm) {
        tx = clamp(x + 11.5, 22, 42);
        tz = clamp(34 + (b.z - 34) * 0.18 + wingPull * 0.25, 20.0, 48.0);
        task = 'support';
        pace = 6.45;
      } else {
        const possPull = order === 'possession' && x < 72 && gap(p, b) > 10 && gap(p, b) < 26 ? 0.12 * obey : 0;
        const midCap = order === 'attack' ? (isDm ? 54 : 70)
          : order === 'possession' ? (isDm ? 52 : 70)
          : order === 'wing' ? (isDm ? 48 : p.wide ? 75 : 66)
          : order === 'defend' ? (isDm ? 36 : 48)
          : order === 'counter' ? (inCounter ? (isDm ? 52 : 74) : (isDm ? 42 : 56))
          : isDm ? 46 : !p.wide ? 64 : 68;
        const underlapBoost = (!p.wide && !isDm && x > 54 && lane > 14 && sign === side && order !== 'defend') ? 5.2 : 0;
        const dmAnchorShift = isDm ? -7.5 : 0;
        const midPocketSlot = !isDm && !p.wide && x >= 34 && x <= 70 && oppBackX - oppMidX >= 4.2 && order !== 'defend';
        const rawMidX = midPocketSlot
          ? clamp(pocketX, 32, midCap)
          : clamp(attAnchorX - 5.4 + dmAnchorShift + 9.5 * (p.band - 0.42) + p.pref.xRun * 1.4 + underlapBoost + depthBias * 0.85, 16, midCap);
        // Keep non-pocket midfielders compactly tethered to rest-defense line while allowing High Press & Wing mids more thrust!
        const extraLink = order === 'attack' ? 3.2 : order === 'wing' && p.wide ? 5.5 : order === 'defend' ? -5.0 : 0;
        const linkCap = (x < 74 && !midPocketSlot) ? Math.min(midCap, Math.max(order === 'defend' ? 35 : 43, attAnchorX + (isDm ? -5.8 : 2.4 + extraLink))) : midCap;
        tx = Math.min(rawMidX, linkCap);
        const midSpan = p.wide ? 30.6 * wingStretch : 18.2;
        const weakSideMidHold = p.wide && sign === -side && lane > 6.5;
        tz = weakSideMidHold
          ? clamp(34 + sign * (order === 'defend' ? 21.0 : order === 'wing' ? 32.0 : 29.8), 1.8, 66.2)
          : 34 + p.lane * midSpan + (b.z - 34) * (0.16 + possPull) + (centerPinch ? -(p.lane * (centerPinch * 0.78)) : wingPull * 0.78);
        if (underlapBoost > 0) tz = clamp(34 + side * 12.0, 14.0, 54.0);
        if (possPull > 0) tx = tx + (x - tx) * 0.22;
        if (x > 68 && !p.wide && !isDm && p.band >= 0.5 && order !== 'defend') tx = Math.max(tx, Math.min(midCap, x + 1.5));
        const midWideSnap = weakSideMidHold && Math.abs(p.z - 34) < (order === 'defend' ? 19.0 : 25.5);
        pace = (midWideSnap ? 8.25 : x > 68 || inCounter || ownDepth < attAnchorX - 11 ? 7.35 : 6.15) + paceBoost;
      }
    }

    // 10. Give-and-go (撞墙二过一): passer sprints forward diagonally right after a short forward pass
    if (p === origin && w.flight && w.t - w.flight.time < 1.15) {
      const quickCombo = w.flight.type === 'pass' && !w.flight.loft && !p.back && x > 38;
      tx = ownDepth + (quickCombo ? 12.0 : p.back ? 3.5 : 7.0);
      tz = p.z + (34 - p.z) * (quickCombo ? 0.18 : 0.08);
      task = quickCombo ? 'give-and-go' : 'follow';
      pace = quickCombo ? 8.25 : 6.45;
      if (quickCombo && x > 48) showArrow = true;
    }

    const offMargin = isBoxSlot ? 0.15 : 0.35;
    const ceiling = Math.min(101, Math.max(ownDepth > line ? line - 1.2 : line - offMargin, 12));
    tx = clamp(tx, 4, ceiling); tz = clamp(tz, order === 'wing' ? 1.8 : 2.6, order === 'wing' ? 66.2 : 65.4);
    let point = pos(w, s, tx, tz);

    // 11. Memory-Biased Passing-Lane Dodge (replaces stateless [0,-3.7,+3.7] flip-flopping!)
    if (!p.back && !isBoxSlot && p !== widthHolder && rank < 0 && gap(p, b) < 30) {
      const prefSide = (p.dodgeUntil || 0) > w.t ? (p.dodgeSign || 0) : 0;
      const evalLane = lat => {
        const test = pos(w, s, tx, clamp(tz + lat, 3.2, 64.8));
        let sc = -Math.abs(lat) * 0.42 + (prefSide && Math.sign(lat) === prefSide ? 0.65 : 0);
        for (const f of w.teams[1 - s]) if (!f.out) {
          const [u, h] = aimLine(b, test, f);
          if (u > 0.14 && u < 0.96) sc -= Math.max(0, 2.2 - h) * 1.35;
        }
        return { test, sc };
      };
      const baseEval = evalLane(0);
      let best = baseEval, chosenLat = 0;
      if (baseEval.sc < -0.55) {
        for (const lateral of [-2.9, 2.9]) {
          const ev = evalLane(lateral);
          if (ev.sc > best.sc + 0.35) { best = ev; chosenLat = lateral; }
        }
      }
      point = best.test;
      if (chosenLat !== 0) {
        p.dodgeSign = Math.sign(chosenLat);
        p.dodgeUntil = w.t + 0.95;
      }
    }

    // 12. Cross-Tick 2D Attacking Anti-Clumping (10.4m outside box, 4.2m lateral inside box) using persistent teammate targets (f.tx, f.tz)!
    const minSep = isBoxSlot ? 4.2 : 10.4;
    for (const f of w.teams[s]) {
      if (f === p || !f.i || f.out) continue;
      const isCar = f === w.own;
      const fx = isCar ? f.x : (f.tx ?? f.x);
      const fz = isCar ? f.z : (f.tz ?? f.z);
      const dx = point.x - fx, dz = point.z - fz;
      const g = Math.hypot(dx, dz);
      const sep = isCar ? (isBoxSlot ? 3.8 : 9.0) : minSep;
      if (g < sep && g > 0.01) {
        const push = (sep - g) * (isCar ? 0.85 : 0.78);
        const xW = isBoxSlot ? 0.05 : 0.72;
        const zW = isBoxSlot ? 0.98 : 0.98;
        point.x = clamp(point.x + (dx / g) * push * xW, 3.5, 101.5);
        point.z = clamp(point.z + (dz / g) * push * zW, 3.5, 64.5);
      }
    }
    // Re-enforce offside ceiling after separation push
    const postDepth = depth(w, s, point.x);
    if (postDepth > ceiling) point.x = pos(w, s, ceiling, point.z).x;

    // 13. Run Commitment Smoothing: avoid jarring >110° reversals mid-sprint during same possession!
    const isCommittedRun = (p.runCommitUntil || 0) > w.t && p.runCommitSide === s;
    const isSprintTask = task === 'break' || task === 'overlap' || task === 'near-post' || task === 'far-post' || task === 'channel-run' || task === 'back-post' || task === 'give-and-go';
    if (isSprintTask && (!isCommittedRun || p.job !== task)) {
      p.runCommitUntil = w.t + 0.85;
      p.runCommitSide = s;
    } else if (isCommittedRun && !isBoxSlot && ownDepth <= line + 0.1) {
      const curDx = p.tx - p.x, curDz = p.tz - p.z;
      const newDx = point.x - p.x, newDz = point.z - p.z;
      const curL = Math.hypot(curDx, curDz), newL = Math.hypot(newDx, newDz);
      if (curL > 2.2 && newL > 1.8 && (curDx * newDx + curDz * newDz) / (curL * newL) < -0.35) {
        point.x = clamp(p.tx * 0.72 + point.x * 0.28, 3.5, 101.5);
        point.z = clamp(p.tz * 0.72 + point.z * 0.28, 3.5, 64.5);
      }
    }

    if (p === origin && w.flight && w.t - w.flight.time < 0.3) pace = 3;
    if (ownDepth > line + 0.15) {
      point.x = pos(w, s, x > 65 ? line - 0.55 : line - 1.5, 34).x;
      pace = 6.35;
      task = 'onside';
      showArrow = false;
    }
    if (showArrow && gap(p, point) >= 4.2) {
      p.runArrow = { tx: point.x, tz: point.z, kind: task, until: w.t + 0.95 };
    } else if (!showArrow && p.runArrow && w.t > p.runArrow.until - 0.3) {
      p.runArrow = null;
    }
    go(p, point, pace, task);
  }
}
