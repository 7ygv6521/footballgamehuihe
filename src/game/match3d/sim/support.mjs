// Unified Off-Ball Attacking Brain: driven by TACTIC_DNA, matchUrgency, 5-Corridor Width Balance & Live Opponent Structure.
// ZERO oppOrder cheating, ZERO magic meter box-flood switches, ZERO fixed ball+distance anchors.
import { dir, depth, pos, gap, clamp, target, len, obeyFactor, hasSkill } from './world.mjs';
import { offLine, nearest, aimLine } from './onball.mjs';
import { spaceAheadLine, corridorOccupancy5, balanceCorridorZ, effectiveDNA, playerAttackDrive, restDefenseCount, counterOutletGuard, pitchXT } from './spatial.mjs';
import { getTeamBrain } from './team-brain.mjs';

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
        p.lane = (j - (count - 1) / 2) * 2 / Math.max(1, count - 1) * (count === 2 ? 0.4 : 1) * dir(w, s);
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
  const shapeOnly = job === 'cover' || job === 'outlet' || job === 'protect' || job === 'width' || job === 'pocket';
  const sameJob = p.job === job;
  const shift = len(p.tx - q.x, p.tz - q.z);
  if (sameJob && shift < (shapeOnly ? 1.15 : 0.60)) return;
  let gx = q.x, gz = q.z;
  if (sameJob && (shapeOnly || job === 'support' || job === 'triangle') && v <= 7.4 && gap(p, q) < 6.0 && shift < 3.6) {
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

function attackMap(w, s, dna) {
  const b = w.ball, d = dir(w, s), x = depth(w, s, b.x), side = b.z < 34 ? -1 : 1;
  const lane = Math.abs(b.z - 34);
  const origin = w.own || w.by[w.flight?.from];
  const players = w.teams[s].filter(p => p.i && !p.out && p !== origin);
  const line = offLine(w, s);

  // Live Carrier Delivery & Progression State (continuous physical reachability — zero fixed meter switches!)
  const carrier = w.own?.s === s ? w.own : null;
  const carrierPressDist = nearest(w, 1 - s, carrier || b, true)[1];
  const carrierFacingFwd = carrier ? clamp((Math.sin(carrier.yaw) * d + 0.45) / 1.25, 0, 1) : 0.72;
  const carrierComposure = clamp((carrierPressDist - 1.6) / 3.4, 0, 1) * (0.40 + 0.60 * carrierFacingFwd);
  const carrierPassMax = x + (18.5 + (origin?.pass || 6.5) * 3.1) * (0.66 + 0.34 * carrierComposure);

  w.attLocks ||= [{}, {}];
  const lock = w.attLocks[s];
  const carrierId = carrier ? carrier.id : 0;
  if (lock.side !== s) {
    lock.side = s;
    lock.carrierId = carrierId;
    lock.triId = 0; lock.triUntil = 0;
    lock.pivId = 0; lock.pivUntil = 0;
    lock.widthId = 0; lock.widthUntil = 0;
    lock.pocketId = 0; lock.pocketUntil = 0;
    lock.thirdId = 0; lock.thirdUntil = 0;
  } else if (lock.carrierId !== carrierId) {
    lock.carrierId = carrierId;
    lock.triUntil = 0;
    lock.pivUntil = 0;
  }

  // 1. Weak-Side Width Holder (pins opposite flank wide whenever ball shifts off center)
  let widthHolder = null;
  if (!dna.lowDefClear && lane > 3.5) {
    const weakSign = -side;
    let bestW = 1e4;
    for (const p of players) {
      if ((p.back && !p.wide) || (!p.wide && !p.front)) continue;
      if (Math.sign(p.lane || (p.z - 34)) !== weakSign) continue;
      const stickyW = (p.id === lock.widthId && w.t < (lock.widthUntil || 0)) ? -9.5 : 0;
      const rolePref = (p.front && p.wide) ? -5.5 : (!p.back && p.wide) ? -4.2 : (p.back && p.wide) ? -1.8 : 2.0;
      const sc = rolePref + stickyW - Math.max(0, (p.z - 34) * weakSign) * 0.14 + Math.abs(depth(w, s, p.x) - Math.min(86, line - 2.0)) * 0.08;
      if (sc < bestW) { bestW = sc; widthHolder = p; }
    }
    if (widthHolder && widthHolder.id !== lock.widthId) {
      lock.widthId = widthHolder.id;
      lock.widthUntil = w.t + 1.35;
    }
  } else {
    lock.widthId = 0; lock.widthUntil = 0;
  }

  const mids = players.filter(p => !p.back && !p.front);
  const centralFwds = players.filter(p => p.front && !p.wide);
  const dmPlayer = mids.slice().sort((a, b) => (a.band - b.band) || (Math.abs(a.lane) - Math.abs(b.lane)))[0] || null;
  const restDefCnt = restDefenseCount(w, s, x);
  // Ecological risk-reward rest-defense threshold: stays at 3 in normal play, only drops to 2 when genuinely chasing a reachable late deficit!
  const restDefReq = dna.urgency > 0.68 ? 2 : 3;

  // 2. Continuous Final-Ball / Crossing Delivery Window (replaces hardcoded 58m/62m box-flood tripwires!)
  const fwdMom = Math.max(0, originSpeed(w, s)) * 1.15;
  const distToBoxEdge = Math.max(0, 90.0 - (x + fwdMom));
  const deliverySpan = 25.5 + (lane > 9.5 ? dna.crossBias * 5.5 : dna.directness * 3.5) + Math.max(0, dna.urgency) * 3.0;
  const deliveryProximity = clamp(1 - distToBoxEdge / deliverySpan, 0, 1);
  const deliveryCap = carrier
    ? clamp(((carrier.pass || 6) - 4.0) / 4.6 + (hasSkill(carrier, 'whipped_cross') || hasSkill(carrier, 'through_pass') ? 0.22 : 0), 0.35, 1.15)
    : (w.flight?.cross ? 1.0 : 0.78);
  const deliveryWindow = (!dna.lowDefClear || deliveryProximity > 0.48)
    ? clamp(deliveryProximity * (0.36 + 0.64 * carrierComposure) * deliveryCap, 0, 1)
    : 0;
  const boxWide = deliveryWindow >= 0.24 && lane > 9.5;
  const boxCentral = deliveryWindow >= 0.26 && !boxWide;
  const box = boxWide || boxCentral;
  const boxMode = boxWide ? 'wide' : boxCentral ? 'central' : null;
  let runners = null;
  if (box) {
    const net = pos(w, s, 95, 34 + side * (boxWide ? 4.5 : 0));
    const urgency = p => {
      const keep = (p.job === 'near-post' || p.job === 'pin-cb') ? -8.5
        : (p.job === 'far-post' || p.job === 'channel-run') ? -6.5
        : (p.job === 'cutback' || p.job === 'back-post') ? -5.0
        : p.job === 'edge' ? -2.8 : 0;
      const driveBoost = -playerAttackDrive(p) * 5.2;
      return gap(p, net) - 13 * p.band + (p.front ? -4.5 : 0) + (p.wide ? 1.4 : 0)
        + driveBoost
        - (hasSkill(p, 'aerial_king') || hasSkill(p, 'poacher') ? 3.4 : 0)
        + keep + ((p === widthHolder && deliveryWindow < 0.58) ? 9.5 : 0);
    };
    const rawRunners = players.filter(p => !p.back && p !== dmPlayer).sort((a, b) => urgency(a) - urgency(b));
    // Reachable high-urgency box wave: allow 1 aerial-strong CB to surge forward as an extra target when cover remains behind!
    if (dna.urgency > 0.64 && deliveryWindow >= 0.55 && restDefCnt >= 3) {
      const surgeCb = players
        .filter(p => p.back && !p.wide && (p.head >= 7.0 || hasSkill(p, 'aerial_king')) && playerAttackDrive(p) >= 0.34 && (p.energy ?? 1) > 0.36)
        .sort((a, b) => ((hasSkill(b, 'aerial_king') ? 4 : 0) + b.head) - ((hasSkill(a, 'aerial_king') ? 4 : 0) + a.head))[0];
      if (surgeCb) rawRunners.push(surgeCb);
    }
    runners = [];
    const singleStriker = players.filter(p => p.front).length <= 1;
    let midRunners = 0, extraAttMid = 0;
    const maxMidRunners = (deliveryWindow >= 0.60 && dna.midSurge >= 0.72 && restDefCnt >= restDefReq) ? 2 : 1;
    for (const p of rawRunners) {
      if (!p.front && !p.back) {
        if (singleStriker && deliveryWindow >= 0.48 && (p.band >= 0.50 || playerAttackDrive(p) >= 0.58) && extraAttMid < 1) extraAttMid++;
        else if (midRunners >= maxMidRunners) continue;
        else midRunners++;
      }
      runners.push(p);
    }
  }

  // 2b. Emergent Third-Man Overlapping Runner (breaks single-striker isolation & creates diagonal runners past the carrier!)
  const thirdManRunners = [];
  if (w.own?.s === s && x >= 44 && x <= 78 && restDefCnt >= restDefReq) {
    const carrierIsFront = Boolean(w.own.front);
    const singleStrikerTeam = players.filter(p => p.front).length + (carrierIsFront ? 1 : 0) <= 1;
    const maxThird = dna.lowDefClear ? (carrierIsFront ? 1 : 0)
      : carrierIsFront ? 2
      : (!singleStrikerTeam && (dna.midSurge >= 0.80 || dna.inCounter)) ? 2 : 1;
    const cands = [];
    for (const p of players) {
      if (p.back || p === dmPlayer) continue;
      if (runners && runners.indexOf(p) >= 0 && runners.indexOf(p) < 3) continue;
      const drive = playerAttackDrive(p);
      const minDrive = dna.lowDefClear ? 0.56 : carrierIsFront ? 0.36 : clamp(0.70 - dna.midSurge * 0.28, 0.36, 0.64);
      if (drive < minDrive) continue;
      const pD = depth(w, s, p.x);
      if (pD < x - 20 || pD > line - 1.5 || gap(p, w.own) > 34) continue;
      const sticky3 = (p.id === lock.thirdId && w.t < (lock.thirdUntil || 0)) ? 4.2 : 0;
      const roleB = (p.wide && !p.back) ? 2.6 : (!p.front && p.band >= 0.45) ? 2.2 : p.front ? 1.8 : 0.8;
      const sc = drive * 9.5 + roleB + sticky3 - Math.abs(gap(p, w.own) - 16) * 0.14;
      cands.push({ p, sc });
    }
    cands.sort((a, b) => b.sc - a.sc);
    for (let i = 0; i < Math.min(maxThird, cands.length); i++) thirdManRunners.push(cands[i].p);
    if (thirdManRunners[0] && thirdManRunners[0].id !== lock.thirdId) {
      lock.thirdId = thirdManRunners[0].id;
      lock.thirdUntil = w.t + 1.35;
    }
  }

  // 3. Between-the-Lines Pocket Playmaker
  let pocketMan = null;
  if (!dna.lowDefClear && x >= 24 && x <= 78) {
    const cands = centralFwds.length >= 2
      ? [centralFwds.slice().sort((a, b) => (b.pass + b.control - b.shoot * 0.4) - (a.pass + a.control - a.shoot * 0.4))[0]]
      : mids.filter(p => p !== dmPlayer && p !== widthHolder && !thirdManRunners.includes(p));
    let bestPkt = 1e4;
    for (const p of cands) {
      if (!p || p === widthHolder) continue;
      const stickyP = (p.id === lock.pocketId && w.t < (lock.pocketUntil || 0)) ? -7.5 : 0;
      const sc = -p.band * 6.0 + Math.abs(p.lane) * 5.0 - (p.pass + p.control) * 0.35 + stickyP;
      if (sc < bestPkt) { bestPkt = sc; pocketMan = p; }
    }
    if (pocketMan && pocketMan.id !== lock.pocketId) {
      lock.pocketId = pocketMan.id;
      lock.pocketUntil = w.t + 1.25;
    }
  }

  // 4. Dynamic Passing Triangle & Opposite-Side Safety Pivot
  let triangleHelper = null, pivotHelper = null;
  if (w.own?.s === s && x >= 12 && x <= 84) {
    const inRun = p => Boolean((runners && runners.indexOf(p) >= 0 && runners.indexOf(p) < 3) || thirdManRunners.includes(p));
    const carrier = w.own;
    const pool = players.filter(p => p !== widthHolder && !inRun(p) && !(p.back && !p.wide && x > 42));
    if (pool.length) {
      const triPool = pool.filter(p => p !== pocketMan || x < 42);
      const tCands = triPool.length ? triPool : pool;
      let bestTri = 1e4;
      for (const p of tCands) {
        const stickyT = (p.id === lock.triId && w.t < (lock.triUntil || 0)) ? -6.5 : 0;
        const sc = Math.abs(gap(p, carrier) - 13.5) + (p.back && !p.wide ? 7.5 : 0) + (p === dmPlayer ? 2.5 : 0) + stickyT;
        if (sc < bestTri) { bestTri = sc; triangleHelper = p; }
      }
      if (triangleHelper && triangleHelper.id !== lock.triId) {
        lock.triId = triangleHelper.id;
        lock.triUntil = w.t + 1.05;
      }
      if (!dna.lowDefClear || x < 54) {
        const pivPool = pool.filter(p => p !== triangleHelper && p !== pocketMan);
        let bestPiv = 1e4;
        for (const p of pivPool) {
          const stickyV = (p.id === lock.pivId && w.t < (lock.pivUntil || 0)) ? -6.5 : 0;
          const sc = Math.abs(gap(p, carrier) - 14.5) + (p === dmPlayer ? -3.0 : 0) + (p.front ? 6.0 : 0) + stickyV;
          if (sc < bestPiv) { bestPiv = sc; pivotHelper = p; }
        }
        if (pivotHelper && pivotHelper.id !== lock.pivId) {
          lock.pivId = pivotHelper.id;
          lock.pivUntil = w.t + 1.05;
        }
      }
    }
  }

  // Opponent real back & mid line depths (pure geometry — NO oppOrder reads!)
  const oppBacks = w.teams[1 - s].filter(q => !q.out && q.i && q.back);
  const oppMids = w.teams[1 - s].filter(q => !q.out && q.i && !q.back && !q.front);
  const oppBackX = oppBacks.length ? oppBacks.reduce((u, q) => u + depth(w, s, q.x), 0) / oppBacks.length : line;
  const oppMidX = oppMids.length ? oppMids.reduce((u, q) => u + depth(w, s, q.x), 0) / oppMids.length : Math.max(20, oppBackX - 11.5);

  return { x, b, d, side, lane, box, boxMode, runners, thirdManRunners, restDefCnt, restDefReq, origin, line, triangleHelper, pivotHelper, widthHolder, pocketMan, dmPlayer, oppBacks, oppBackX, oppMidX, carrierComposure, carrierPassMax, deliveryWindow };
}

export function support(w, s) {
  const dna = effectiveDNA(w, s);
  const brain = getTeamBrain(w, s);
  const a = attackMap(w, s, dna);
  const { x, b, d, side, lane, box, boxMode, runners, thirdManRunners, restDefCnt, restDefReq, origin, line, triangleHelper, pivotHelper, widthHolder, pocketMan, dmPlayer, oppBacks, oppBackX, oppMidX, carrierComposure, carrierPassMax, deliveryWindow } = a;
  const outletGuard = counterOutletGuard(w, s, dna.urgency);
  // Lightning Counter Sprinters: triggered geometrically for ANY team during transition when opponent's actual backline leaves >=31m behind!
  // (Higher cohesion adds a 3rd staggered runner and sharper synchronization; zero oppOrder peeking!)
  const spaceBehindOpp = 105 - oppBackX;
  const oppLineExposed = Boolean((dna.inCounter || (w.counterWindowUntil?.[s] || 0) > w.t) && spaceBehindOpp >= 31 && x >= 15 && x <= 72);
  const counterSprinters = (oppLineExposed || (brain.elite > 0.15 && brain.phase === 'COUNTER'))
    ? w.teams[s].filter(q => q.i && !q.out && !q.back && q !== w.own && q !== dmPlayer)
        .sort((u, v) => (v.run + (v.front ? 2.5 : 0) + (v.wide ? 1.0 : 0)) - (u.run + (u.front ? 2.5 : 0) + (u.wide ? 1.0 : 0)))
        .slice(0, brain.elite > 0.15 ? 3 : 2)
    : [];
  const focusLane = w.lanes?.[s] || 'balanced';
  const targetWingSign = focusLane === 'left' ? -d : focusLane === 'right' ? d : 0;
  const spRuns = w.setPieceRuns && w.setPieceRuns.side === s && w.t <= w.setPieceRuns.until ? w.setPieceRuns.map : null;
  const attAnchorX = x * 0.65 + depth(w, s, w.center?.x ?? b.x) * 0.35;
  const inBuildUp = Boolean(w.own?.s === s && x < 36);
  // True contested rebound/clearance in opponent's third ONLY — NEVER trigger during own-half build-up or active team passes!
  const looseBall = !w.own && x >= 62 && (!w.flight || w.flight.type === 'deflect' || w.flight.type === 'poke' || w.flight.type === 'shot');
  const carrierFacingAhead = w.own?.s === s ? ((Math.sin(w.own.yaw) * d) > 0.25) : true;
  const { oppFrontDepth } = spaceAheadLine(w, s);
  const gkBuild = w.own?.i === 0;
  const oppRetreated = oppFrontDepth >= 48 && !gkBuild && !looseBall;

  const rawPocketX = oppBackX - oppMidX >= 4.2 ? (oppBackX * 0.52 + oppMidX * 0.48) : (oppBackX - 5.5);
  const pocketX = clamp(rawPocketX, Math.max(32, oppMidX - 1.5), Math.min(85, oppBackX - 1.35, line - 1.8));
  const curBallXT = pitchXT(x, Math.abs(b.z - 34));

  const assignedAtt = [];
  if (w.own?.s === s) assignedAtt.push({ x: w.own.x, z: w.own.z, isCarrier: true, inBox: false });

  const flightReceiverId = w.flight?.to || 0;
  for (const p of w.teams[s]) {
    if (!p.i || p.out || p === w.own || p.lock > w.t) continue;
    if (p.id === flightReceiverId || p.job === 'receive' || p.job === 'receive-run') continue;
    // Gentle peel-apart reflex with 0.45s hysteresis: never hijacks pass receivers or thrashes every tick
    if (p.next > w.t) {
      let tooClose = false;
      if ((p.peelCdUntil || 0) <= w.t && depth(w, s, p.x) < 82 && w.t > 2.5) {
        for (const f of w.teams[s]) {
          if (f === p || !f.i || f.out || f === w.own) continue;
          if (gap(p, f) < 4.0) { tooClose = true; break; }
        }
      }
      if (!tooClose) continue;
      p.peelCdUntil = w.t + 0.45;
    }
    if (p.runArrow && w.t > p.runArrow.until) p.runArrow = null;

    // 1. Set-Piece Attacking Runs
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
    const drive = playerAttackDrive(p);
    const laneObey = obey >= 0.76 ? obey : 0;
    const effWingSign = laneObey > 0 ? targetWingSign : 0;
    const depthBias = dna.attDepthBias * (0.28 + 0.72 * obey);
    const paceBoost = dna.attPaceBoost + 0.12 * clamp(p.formTier || 0, -2, 2);
    const wingPull = effWingSign * 8.6 * laneObey;
    const centerPinch = (focusLane === 'center' && laneObey > 0) ? 6.4 * laneObey : 0;
    const wingStretch = clamp(dna.width * 1.14, 0.88, 1.26);

    const rank = box && runners ? runners.indexOf(p) : -1;
    const thirdIdx = !looseBall ? thirdManRunners.indexOf(p) : -1;
    read(w, p, (box && rank >= 0 && rank < 4) || thirdIdx >= 0 ? 0.16 : (p.back && oppRetreated) ? 0.18 : near ? 0.22 : 0.30);
    const ownDepth = depth(w, s, p.x);
    let tx, tz, task = 'support', pace = (near ? 5.35 : 4.65) + paceBoost;
    let showArrow = false, isBoxSlot = false;

    if (box && !looseBall && rank >= 0 && rank < 4 && (!dna.lowDefClear || (p.front && rank < 2 && x > 66) || (drive >= 0.62 && restDefCnt >= 3 && x > 68))) {
      // 2. Final-Third 4-Slot Box Matrix
      isBoxSlot = rank < 3 || x > 64;
      const edgeX = x > 74 ? 94.4 : 92.0;
      if (boxMode === 'wide') {
        tx = [98.8, 97.6, x > 82 ? 92.6 : 93.6, edgeX][rank];
        tz = 34 + side * [4.8, -6.6, 2.4, -2.4][rank];
        task = ['near-post', 'far-post', 'cutback', 'edge'][rank];
        pace = rank < 3 ? 8.90 : 7.95;
        if (rank < 2 || (rank === 2 && x > 76)) showArrow = true;
      } else {
        const runSide = b.z >= 34 ? -1 : 1;
        tx = [98.6, 97.2, 95.2, edgeX][rank];
        tz = [34 - runSide * 3.5, 34 + runSide * 9.4, 34 + runSide * 14.4, 34 - runSide * 5.2][rank];
        task = ['pin-cb', 'channel-run', 'back-post', 'edge'][rank];
        pace = rank < 3 ? 8.85 : 7.85;
        if (rank === 1 || rank === 2) showArrow = true;
      }
    } else if (thirdIdx >= 0 && w.own) {
      // 2b. Emergent Third-Man Overlapping Surge (runs PAST the striker/carrier into the open half-space or blindside!)
      const carrierZ = w.own.z;
      const firstSign = thirdManRunners[0] ? (thirdManRunners[0].lane !== 0 ? Math.sign(thirdManRunners[0].lane) : (carrierZ >= 34 ? -1 : 1)) : 1;
      const runnerSign = thirdIdx === 1 ? -firstSign : (p.lane !== 0 ? Math.sign(p.lane) : (carrierZ >= 34 ? -1 : 1));
      const targetLat = p.wide ? 23.0 : (thirdIdx === 0 ? 12.8 : 16.8);
      const surgeDepth = Math.max(x + 13.5 + drive * 6.0, ownDepth + 9.0, Math.min(95.5, oppBackX + 0.5));
      tx = clamp(surgeDepth, 54.0, Math.min(97.0, line - 0.35));
      tz = clamp(34 + runnerSign * targetLat + (Math.abs(carrierZ - 34) < 8 ? runnerSign * 2.5 : 0), 5.5, 62.5);
      task = 'third-man';
      pace = (8.35 + drive * 0.55) + paceBoost;
      showArrow = true;
    } else if (p === widthHolder) {
      // 3. Dedicated Weak-Side Width Holder (pins opponent backline/width; crashes back-post when deliveryWindow opens!)
      const weakSign = -side;
      const crashBackPost = !looseBall && deliveryWindow >= 0.46 && (p.front || (!p.back && (p.band >= 0.45 || drive >= 0.60))) && !dna.lowDefClear;
      const targetLat = crashBackPost ? 16.2 : 31.6;
      tz = clamp(34 + weakSign * targetLat * ((!crashBackPost && deliveryWindow > 0.72) ? 0.92 : 1.0), 1.8, 66.2);
      const pinWideDepth = Math.min(92.0, line - 0.80, oppBackX - 1.4 - (1 - carrierComposure) * 2.8);
      tx = clamp(
        crashBackPost ? Math.max(91.5, Math.min(96.4, line - 0.15))
          : p.front ? Math.max(oppMidX + 4.0, pinWideDepth)
          : p.back ? clamp(attAnchorX - 12 + depthBias * 0.35, 24, Math.min(54, outletGuard.maxSafeBackDepth + 4.5))
          : clamp(pocketX + drive * 3.5, 34, Math.min(88, line - 1.0)),
        26, Math.min(96.5, line - 0.30)
      );
      if (crashBackPost) isBoxSlot = true;
      task = crashBackPost ? 'back-post' : 'width';
      pace = (crashBackPost ? 8.85 : (!crashBackPost && Math.abs(p.z - 34) < 24) ? 8.15 : deliveryWindow > 0.3 || dna.inCounter ? 7.80 : 6.90) + paceBoost;
    } else if (p === pocketMan && x >= 24 && x <= 78) {
      // 4. Between-the-Lines Pocket Playmaker
      tx = pocketX;
      const halfSpaceSign = effWingSign !== 0 ? effWingSign : lane > 10 ? side : (p.lane >= 0 ? 1 : -1);
      tz = clamp(34 + halfSpaceSign * (lane > 14 ? 10.2 : 9.2) + (b.z - 34) * 0.16 + wingPull * 0.35, 11.5, 56.5);
      task = 'pocket';
      pace = (gap(p, pos(w, s, tx, tz)) > 8 ? 7.45 : 6.35) + paceBoost;
    } else if (p === triangleHelper && w.own) {
      // 5. Forward-Diagonal Passing Triangle Option (compresses smoothly into 6.5-9.2m Rondo triangle for high-patience teams!)
      const rondoTight = dna.inCounter ? 0 : clamp((dna.patience - 0.55) / 0.40, 0, 1);
      const prefSign = effWingSign !== 0 ? effWingSign
        : dna.width > 1.02 ? (w.own.z >= 34 ? 1 : -1)
        : Math.abs(w.own.z - 34) > 15 ? (w.own.z > 34 ? -1 : 1) : (p.z >= w.own.z ? 1 : -1);
      const fwdStep = dna.inCounter ? 15.5 : clamp(13.6 - rondoTight * 7.2 + drive * (2.6 - rondoTight * 1.1), 5.2, 15.8);
      const latStep = clamp((13.0 - rondoTight * 6.4) + (dna.width - 0.94) * 20.0, 5.6, 18.0);
      const inMidPocket = rondoTight < 0.45 && oppBackX - oppMidX >= 4.2 && Math.abs(pocketX - (x + fwdStep)) < 16;
      tx = clamp(inMidPocket ? pocketX : (x + fwdStep), 16, Math.min(94, line - 1.1));
      tz = clamp(w.own.z + prefSign * latStep, 4.5, 63.5);
      task = 'triangle';
      pace = (dna.inCounter ? 8.25 : 7.35 + rondoTight * 0.45) + paceBoost;
    } else if (p === pivotHelper && w.own) {
      // 6. Opposite-Side Pivot / Rondo Recycling Apex (tight 6.8-8.4m outlet for high-patience Rondo, wider 14.5m for direct play)
      const rondoTight = dna.inCounter ? 0 : clamp((dna.patience - 0.55) / 0.40, 0, 1);
      const triZ = triangleHelper ? (triangleHelper.tz ?? triangleHelper.z) : w.own.z;
      const oppSign = triZ >= w.own.z ? -1 : 1;
      const stepX = inBuildUp ? (7.0 - rondoTight * 2.2) : (-2.8 + dna.patience * 2.4);
      const latPiv = 14.4 - rondoTight * 6.6;
      tx = clamp(x + stepX, 14, Math.min(85, line - 2.2));
      tz = clamp(w.own.z + oppSign * latPiv, 5.0, 63.0);
      task = 'support';
      pace = (6.85 + rondoTight * 0.45) + paceBoost;
    } else if (p.back) {
      // 7. Dynamic Back-Four Push + Speed-Aware Counter-Outlet Guard (CBs NEVER step ahead of opponent's fastest counter outlet!)
      const siegePush = (dna.siegeDrive || 0) * 1.4;
      let cbCap = Math.min(54.5, dna.attBackCap + (oppRetreated ? siegePush : 0));
      if (!p.wide) {
        cbCap = Math.min(cbCap, outletGuard.maxSafeBackDepth);
      } else {
        cbCap = Math.min(cbCap, outletGuard.maxSafeBackDepth + 4.5);
      }
      if (looseBall && x > 50) {
        cbCap = Math.min(cbCap, Math.max(26.0, x - 20.0));
      } else if (!p.wide && x > 66) {
        cbCap = Math.min(cbCap, Math.max(34.0, x - 18.5));
      }
      const retreatFloor = oppRetreated ? clamp(outletGuard.maxSafeBackDepth - (dna.lowDefClear ? 4.0 : 1.0), 31.0, cbCap) : 14.0;
      const springFloor = (!gkBuild && !looseBall && x >= 50) ? clamp(x - (dna.lowDefClear ? 31.0 : 27.5), 22.0, cbCap) : 14.0;
      const freeSpaceFloor = Math.max(retreatFloor, springFloor);

      if (inBuildUp && !oppRetreated) {
        if (!p.wide) {
          const cbSide = Math.sign(p.lane || (p.i % 2 ? 1 : -1));
          const cbSpread = gkBuild ? 13.5 : 12.0;
          tx = clamp(gkBuild ? 18.0 : (x - 0.4), 10.0, 29.0);
          tz = !gkBuild && Math.abs(w.own.z - 34) > 4.5
            ? clamp(w.own.z + (w.own.z > 34 ? -1 : 1) * (cbSpread + 1.5), 14.0, 54.0)
            : clamp(34 + cbSide * cbSpread + (b.z - 34) * (gkBuild ? 0.08 : 0.16), 14.0, 54.0);
          task = 'protect';
          pace = gkBuild && ownDepth < 16 ? 7.60 : 5.45;
        } else {
          const nearSide = Math.sign(b.z - 34) === sign && Math.abs(b.z - 34) > 3.5;
          tx = clamp(gkBuild ? 26.5 : (x + (nearSide ? 8.0 : 10.5)), 19.0, 39.0);
          tz = clamp(34 + sign * (dna.lowDefClear ? 22.5 : nearSide ? 26.0 : 28.5), 3.0, 65.0);
          task = 'width';
          pace = gkBuild && ownDepth < 22 ? 7.80 : 5.90;
        }
      } else {
        const focusFb = effWingSign !== 0 && sign === effWingSign;
        const isBallSideFb = p.wide && (sign === side || (focusFb && x > 48));
        const fbRestSafe = restDefenseCount(w, s, x, p) >= restDefReq;
        const flankCheckPt = pos(w, s, Math.min(92, x + 10), 34 + sign * 29);
        const openFlankAhead = nearest(w, 1 - s, flankCheckPt)[1] > 6.5;
        const leadCautionPen = dna.urgency < -0.42 ? (-dna.urgency - 0.35) * 0.28 : 0;
        const overlapScore = drive * 0.54
          + (fbRestSafe ? 0.26 : -0.48)
          + (openFlankAhead ? 0.20 : -0.14)
          + (x > dna.overlapX ? 0.16 : -0.26)
          + (dna.inCounter ? 0.12 : 0)
          + (dna.siegeDrive || 0) * 0.08
          - leadCautionPen;
        const over = !looseBall && isBallSideFb && fbRestSafe && x > 44 && x < 92 && gap(p, b) < 34 && Math.abs(b.z - 34) < 27 && overlapScore >= dna.overlapNeed;
        const fbCap = over ? Math.min(86, cbCap + 24) : looseBall ? Math.min(56, cbCap + 5.0) : isBallSideFb ? Math.min(64, cbCap + 6.5 + drive * 4.0) : Math.min(56, cbCap + 3.0);
        const fbStep = over ? 12.0 : looseBall ? 1.5 : isBallSideFb ? (5.0 + drive * 2.2) : 3.0;
        const baseBackTx = over
          ? Math.min(x + fbStep, fbCap)
          : clamp(attAnchorX - (looseBall ? 17.0 : dna.patience > 0.7 && x >= 48 ? 9.5 : 11.5) + (p.wide ? fbStep : 0) + depthBias * 0.50, 14, p.wide ? fbCap : cbCap);
        const pushTarget = p.wide ? Math.min(fbCap, freeSpaceFloor + 5.0) : Math.min(cbCap, freeSpaceFloor);
        tx = over ? baseBackTx : Math.max(baseBackTx, pushTarget);
        const weakSideFbHold = p.wide && !over && sign === -side && lane > 3.5;
        tz = over ? 34 + sign * 30.8
          : weakSideFbHold ? clamp(34 + sign * (dna.lowDefClear ? 23.0 : 28.4), 1.8, 66.2)
          : 34 + p.lane * (p.wide ? 30.6 * wingStretch : 18.6) + (b.z - 34) * (p.wide ? 0.12 : 0.24) + wingPull * 0.25;
        const fbWideSnap = weakSideFbHold && !dna.lowDefClear && Math.abs(p.z - 34) < 25.0;
        task = over ? 'overlap' : fbWideSnap ? 'width' : 'protect';
        const restSnapBack = ownDepth > (p.wide ? fbCap : cbCap) + 2.0;
        const pushUrgent = !looseBall && (oppRetreated || x >= 52) && ownDepth < pushTarget - 2.5;
        pace = over ? 8.50 : restSnapBack ? 8.55 : fbWideSnap ? 8.15 : pushUrgent ? 7.95 : gap(p, b) > 32 ? 6.60 : 5.65;
        if (over && x > 46) showArrow = true;
      }
    } else if (p.front) {
      // 8. Front-Line Attackers: Opponent-Structure Pinning vs Inter-Line Link-Pocket Utility (ZERO fixed ball+distance anchors!)
      const available = line - ownDepth;
      const transFast = dna.inCounter || (dna.transPulse || 0) >= 0.42;
      const pinShoulderX = Math.min(line - 0.50, oppBackX + 0.35);
      const interLinePocketX = clamp(oppMidX * 0.45 + oppBackX * 0.55, Math.min(pinShoulderX - 2.0, oppMidX + 2.0), Math.min(84.0, line - 1.8));
      const linkSkill = clamp(((p.pass || 5) + (p.control || 5) - 9.0) / 8.5, 0, 1);
      const runAppetite = clamp(0.52 + (p.pref?.xRun || 0) * 0.30 + ((p.run || 6) - 6.0) * 0.08 + (transFast ? 0.32 : 0) + (hasSkill(p, 'poacher') ? 0.18 : 0), 0.15, 1.05);
      const outOfCarrierReach = clamp((pinShoulderX - carrierPassMax) / 15.0, 0, 1);
      const spaceBehindRatio = clamp((105 - oppBackX) / 28.0, 0.15, 1.15);
      const deepCompactNoBehind = clamp((oppBackX - 75.0) / 12.0, 0, 1) * (1 - clamp(deliveryWindow * 1.6, 0, 1));
      const pocketFreeForFwd = pocketMan !== p && (!pocketMan || Math.abs((pocketMan.z ?? 34) - p.z) > 10.0);

      const linkUtility = (!looseBall && !p.wide && !transFast && !dna.lowDefClear && pocketFreeForFwd)
        ? linkSkill * (0.68 * deepCompactNoBehind * (thirdManRunners.length >= 1 ? 1.0 : 0.48) + 0.72 * outOfCarrierReach)
        : 0;
      const pinUtility = runAppetite * (0.52 + 0.48 * spaceBehindRatio);

      if (linkUtility > pinUtility) {
        // Technical False-9 / link striker drops smoothly into the live inter-line pocket between opponent midfield and CBs!
        tx = interLinePocketX;
        const pocketLat = b.z >= 34 ? -6.2 : 6.2;
        tz = clamp(34 + pocketLat + (b.z - 34) * 0.22, 16.0, 52.0);
        task = 'pocket';
        pace = 7.25 + paceBoost;
      } else {
        // Pin opponent's defensive backline & width (or drop slightly toward reachable pocket only if carrier's kick range cannot reach backline!)
        const reachPull = outOfCarrierReach * (p.wide ? 0.18 : 0.28);
        const basePinX = gkBuild
          ? Math.min(pinShoulderX, Math.max(46.0, oppMidX + 4.5))
          : (pinShoulderX * (1 - reachPull) + interLinePocketX * reachPull);
        tx = basePinX + (p.pref?.xRun || 0) * 1.2 + depthBias * 0.30;
        tz = 34 + p.lane * (p.wide && deliveryWindow < 0.70 ? 30.8 * wingStretch : 15.5) + (b.z - 34) * 0.08 + (centerPinch ? -(p.lane * centerPinch) : wingPull * 0.75);

        const canBreakBehind = !looseBall && available > -0.6 && spaceBehindOpp >= 16.5
          && (transFast || (carrierFacingAhead && carrierComposure >= 0.38 && pinShoulderX <= carrierPassMax + 4.0));
        if (canBreakBehind) {
          let nearCb = null, cbDist = 99;
          for (const q of oppBacks) { const gd = gap(p, q); if (gd < cbDist) { cbDist = gd; nearCb = q; } }
          const diagSign = nearCb ? (p.z >= nearCb.z ? 1 : -1) : (p.z < 34 ? 1 : -1);
          const boldLine = spaceBehindOpp >= 36 ? -0.50 : (p.pref.xRun >= 0 || transFast) ? (0.12 + Math.max(0, 6.0 - (p.mental || 5.5)) * 0.08) : -0.30;
          tx = available < 1.8 ? Math.min(line + boldLine, tx + 1.0) : Math.max(tx, line + boldLine);
          tz = clamp(tz + diagSign * 3.8, 5.5, 62.5);
          showArrow = gap(p, b) < 38 && (transFast || carrierComposure >= 0.50);
        }
        const inverted = p.wide && (p.foot * Math.sign(p.z - 34) * d > 0);
        if (p.wide && oppBackX > 62) {
          if (dna.crossBias > 0.75 && deliveryWindow < 0.75 && obey >= 0.80) tz = clamp(34 + sign * 31.4, 2.0, 66.0);
          else if (inverted && dna.crossBias <= 0.75) tz += (34 - tz) * 0.24;
        }
        if (p.wide && side === sign && Math.abs(b.z - 34) > 19 && deliveryWindow >= 0.22 && dna.crossBias <= 0.75) tz = 34 + sign * 12.5;
        task = canBreakBehind ? 'break' : p.wide ? 'width' : 'support';
        pace = (transFast ? 8.80 : canBreakBehind ? 8.30 : (gkBuild && ownDepth < 36) ? 7.85 : deliveryWindow >= 0.20 ? 7.75 : 6.45) + paceBoost;
      }
    } else {
      // 9. Midfielders: #6 Build-Up Pivot, #8 Half-Space Pocket & Personality-Driven Second-Wave Surges!
      const isDm = p === dmPlayer;
      if (inBuildUp && !oppRetreated && (gkBuild || isDm || (!p.wide && gap(p, b) < 26))) {
        let nearOppM = null, minOppMD = 99;
        for (const opp of w.teams[1 - s]) {
          if (!opp.i || opp.out) continue;
          const od = gap(p, opp);
          if (od < minOppMD) { minOppMD = od; nearOppM = opp; }
        }
        const evadeZ = (nearOppM && minOppMD < 8.0) ? (p.z >= nearOppM.z ? 5.5 : -5.5) : 0;
        if (isDm) {
          tx = clamp(gkBuild ? 27.5 : (x + 11.5), 22, 43);
          tz = clamp(34 + (b.z - 34) * 0.30 + evadeZ + wingPull * 0.20, 17.0, 51.0);
        } else if (p.wide && gkBuild) {
          tx = 36.0;
          tz = clamp(34 + sign * 28.0, 3.0, 65.0);
        } else {
          const halfSign = p.lane >= 0 ? 1 : -1;
          tx = clamp(gkBuild ? 35.0 : (x + 17.5), 30, 52);
          tz = clamp(34 + halfSign * 14.5 + (b.z - 34) * 0.16 + evadeZ * 0.7, 11.0, 57.0);
        }
        task = p.wide && gkBuild ? 'width' : 'support';
        pace = (gkBuild && ownDepth < 26) ? 8.05 : 6.15;
      } else {
        const breakFollow = !looseBall && x >= 46 && (dna.lowDefClear || dna.attDepthBias < -2);
        const canMidSurge = !looseBall && !isDm && restDefCnt >= restDefReq && x >= 42 && (drive * dna.midSurge) >= 0.34;
        const surgeAdd = canMidSurge ? clamp((drive * dna.midSurge - 0.26) * 20.0, 3.5, 16.5) * (0.55 + 0.45 * carrierComposure) : 0;
        let midCap = isDm
          ? clamp(Math.min(dna.attBackCap + (breakFollow ? 7 : 3), outletGuard.maxSafeBackDepth + 7.5), 42, 63)
          : clamp(dna.attBackCap + 24 + (canMidSurge ? 10 : breakFollow ? 5 : 0), 66, 92);
        if (looseBall && x >= 55) midCap = Math.min(midCap, Math.max(46, x - 2.5));
        const underlapBoost = (!looseBall && !p.wide && !isDm && x > 52 && lane > 14 && sign === side && (!dna.lowDefClear || canMidSurge)) ? 6.5 : 0;
        const dmAnchorShift = isDm ? (oppRetreated || x >= 52 ? -2.2 : -5.2) : 0;
        const midPocketSlot = !looseBall && !isDm && !p.wide && (x >= 32 || oppRetreated) && x <= 78 && oppBackX - oppMidX >= 4.2 && (!dna.lowDefClear || canMidSurge);
        const rawMidX = midPocketSlot
          ? clamp(pocketX + surgeAdd * 0.42, oppRetreated ? 46 : 34, midCap)
          : clamp(attAnchorX - (looseBall ? 6.5 : oppRetreated ? 1.5 : 3.5) + dmAnchorShift + 9.5 * (p.band - 0.42) + p.pref.xRun * 2.4 + surgeAdd + underlapBoost + depthBias * 0.75, oppRetreated ? (isDm ? 38 : 46) : 18, midCap);
        const dynLinkHeadroom = isDm ? 0 : (6.5 + surgeAdd);
        const linkCap = (x < 82 && !midPocketSlot) ? Math.min(midCap, Math.max(breakFollow ? 56 : 44, attAnchorX + dynLinkHeadroom)) : midCap;
        tx = Math.min(rawMidX, linkCap);
        if (oppRetreated) {
          tx = Math.max(tx, isDm ? Math.min(midCap, Math.max(x + 8, outletGuard.maxSafeBackDepth + 2)) : Math.min(midCap, Math.max(x + 14, oppMidX - 2)));
        } else if (breakFollow && !isDm) {
          tx = Math.max(tx, Math.min(midCap, x - 6.0 + surgeAdd * 0.5));
        }
        const weakSideMidHold = p.wide && sign === -side && lane > 5.5 && !canMidSurge;
        tz = weakSideMidHold
          ? clamp(34 + sign * (dna.lowDefClear ? 23.0 : 30.8), 1.6, 66.4)
          : 34 + p.lane * (p.wide ? 31.0 * wingStretch : 19.6) + (b.z - 34) * 0.14 + (centerPinch ? -(p.lane * (centerPinch * 0.78)) : wingPull * 0.78);
        if (underlapBoost > 0) tz = clamp(34 + side * 12.0, 14.0, 54.0);
        if (!looseBall && deliveryWindow >= 0.15 && !p.wide && !isDm && (p.band >= 0.45 || canMidSurge)) tx = Math.max(tx, Math.min(midCap, pocketX + surgeAdd * 0.30));
        const isLateRun = canMidSurge && tx > x + 6.0 && deliveryWindow >= 0.18;
        if (isLateRun) { task = 'late-run'; showArrow = true; }
        const midWideSnap = weakSideMidHold && Math.abs(p.z - 34) < (dna.lowDefClear ? 20.0 : 26.2);
        pace = (isLateRun ? 8.35 : midWideSnap ? 8.15 : (looseBall && ownDepth > midCap + 2.0) ? 8.20 : breakFollow && ownDepth < x - 12 ? 8.05 : deliveryWindow >= 0.25 || dna.inCounter || ownDepth < attAnchorX - 11 ? 7.45 : 6.35) + paceBoost;
      }
    }

    // 10. Give-and-go Wall Pass Burst
    const activeGiveGo = !isBoxSlot && !looseBall && (p.giveGoUntil || 0) > w.t && !p.back && ownDepth < 92 && ownDepth > 26;
    if ((!isBoxSlot && !looseBall && p === origin && w.flight && w.t - w.flight.time < 1.15) || activeGiveGo) {
      const quickCombo = activeGiveGo || (w.flight?.type === 'pass' && !w.flight.loft && !p.back && x > 34);
      tx = ownDepth + (quickCombo ? 12.5 : p.back ? 3.5 : 7.0);
      tz = p.z + (34 - p.z) * (quickCombo ? 0.22 : 0.08);
      task = quickCombo ? 'give-and-go' : 'follow';
      pace = quickCombo ? 8.35 : 6.45;
      if (quickCombo && x > 44) showArrow = true;
    }

    // 10b. Geometric Counter-Behind Sprints (all teams vs exposed high line!) + Continuous 3-2-5 Positional Blend (cohesion > 0.55)
    const cIdx = counterSprinters.indexOf(p);
    if (!looseBall && !gkBuild && cIdx >= 0 && !isBoxSlot && (oppLineExposed || (brain.elite > 0.12 && brain.phase === 'COUNTER'))) {
      // Staggered diagonal shoulder runs behind high backline (left / right / central channels)
      const cBlend = oppLineExposed ? clamp(0.76 + brain.elite * 0.24, 0.76, 1.0) : brain.elite;
      const cLat = cIdx === 0 ? (b.z >= 34 ? -15.5 : 15.5) : cIdx === 1 ? (b.z >= 34 ? 17.5 : -17.5) : 0;
      const cDepth = clamp(Math.max(oppBackX + 1.2, line - 0.35), 54.0, Math.min(97.5, line - 0.30));
      tx = tx * (1 - cBlend) + cDepth * cBlend;
      tz = tz * (1 - cBlend) + clamp(34 + cLat, 5.5, 62.5) * cBlend;
      task = 'break';
      pace = Math.max(pace, 9.05 + brain.elite * 0.25);
      showArrow = true;
    } else if (brain.elite > 0.12 && (brain.gridBlend || 0) > 0.05 && !looseBall && !gkBuild) {
      if (brain.grid325 && !isBoxSlot && task !== 'give-and-go' && task !== 'overlap') {
        const sl = brain.grid325.get(p.id);
        if (sl) {
          let gx = sl.x, gz = sl.z;
          const isHalfSpace = sl.kind === 'front5' && (sl.laneIdx === 1 || sl.laneIdx === 3);
          const hsSign = sl.laneIdx === 1 ? -1 : 1;
          const hsBreakSurge = brain.phase === 'BREAK' && isHalfSpace && carrierComposure >= 0.45 && (brain.gapSide === hsSign || hsSign === -side || deliveryWindow >= 0.25);
          if (hsBreakSurge) {
            gx = clamp(Math.max(gx + 7.0, oppBackX + 0.3), 64.0, Math.min(96.5, line - 0.30));
            task = 'third-man';
            pace = Math.max(pace, 8.70 + brain.elite * 0.25);
            showArrow = true;
          } else if (sl.kind === 'back3' || sl.kind === 'piv2') {
            gz = clamp(gz + (b.z - 34) * (sl.kind === 'piv2' ? 0.24 : 0.16), 8.0, 60.0);
            if (sl.kind === 'piv2') task = 'support';
          }
          const rondoRoleKeep = (p === triangleHelper || p === pivotHelper) ? clamp((dna.patience - 0.55) / 0.40, 0, 1) * 0.72 : 0;
          const wGrid = clamp((0.28 + 0.36 * brain.elite) * (brain.gridBlend || 0) * (1 - rondoRoleKeep), 0, 0.64);
          tx = tx * (1 - wGrid) + gx * wGrid;
          tz = tz * (1 - wGrid) + gz * wGrid;
        }
      }
    }

    // Offside-line discipline + 5-Corridor Width Balance
    const leadShoulderBreak = (isBoxSlot && rank <= 1 && deliveryWindow >= 0.34) || task === 'third-man';
    const offMargin = (task === 'break' || leadShoulderBreak) ? -0.40 : isBoxSlot ? 0.15 : 0.45;
    const ceiling = Math.min(101.5, Math.max(ownDepth > line + 0.85 ? line - 0.9 : line - offMargin, 12));
    tx = clamp(tx, 4, ceiling);
    const preserveRondoTriangle = (p === triangleHelper || p === pivotHelper) && dna.patience >= 0.72;
    if (!isBoxSlot && !preserveRondoTriangle && task !== 'width' && task !== 'overlap' && task !== 'third-man') {
      const occ5 = corridorOccupancy5(w, s, p, true);
      tz = balanceCorridorZ(occ5, p, tz, { isBoxSlot: false, protectCenter: false });
    }
    tz = clamp(tz, 2.4, 65.6);
    let point = pos(w, s, tx, tz);
    const minBackDepthKeep = (p.back && oppRetreated) ? tx : (gkBuild ? tx : 0);

    // 11. Smart 2D Space-Finding Support (replaces mechanical ±2.9m lateral dodge!)
    //     Evaluates 9 2D candidate pockets around (tx, tz) for passing-lane clarity × opponent separation × teammate spacing × forward xT gain!
    const canSpaceFind = !isBoxSlot && !gkBuild && !looseBall && rank < 0
      && task !== 'give-and-go' && task !== 'overlap' && task !== 'third-man' && task !== 'break'
      && (!p.back || p.wide) && gap(p, b) < 34;
    if (canSpaceFind) {
      const prefSide = (p.dodgeUntil || 0) > w.t ? (p.dodgeSign || 0) : 0;
      const eval2D = (dDepth, dLat) => {
        const cDepth = clamp(tx + dDepth, p.back ? 14 : 18, ceiling);
        const cZ = clamp(tz + dLat, 3.2, 64.8);
        const test = pos(w, s, cDepth, cZ);
        let lanePen = 0, minOpp = 14, minMate = 16;
        for (const f of w.teams[1 - s]) {
          if (f.out) continue;
          const [u, h] = aimLine(b, test, f);
          if (u > 0.10 && u < 0.96 && h < 2.35) lanePen += (2.35 - h) * 2.05;
          const gd = gap(f, test);
          if (gd < minOpp) minOpp = gd;
        }
        for (const aPt of assignedAtt) {
          const md = Math.hypot(test.x - aPt.x, test.z - aPt.z);
          if (md < minMate) minMate = md;
        }
        for (const f of w.teams[s]) {
          if (f === p || !f.i || f.out || f === w.own) continue;
          const md = Math.hypot(test.x - (f.tx ?? f.x), test.z - (f.tz ?? f.z));
          if (md < minMate) minMate = md;
        }
        const rondoSpace = (!p.back && gap(test, b) < 16.5) ? clamp((dna.patience - 0.55) / 0.40, 0, 1) : 0;
        const mateComfort = 9.0 - rondoSpace * 3.4;
        const matePen = minMate < mateComfort ? (mateComfort - minMate) * 0.92 : 0;
        const candXT = pitchXT(cDepth, Math.abs(cZ - 34));
        const progBonus = (!inBuildUp && cDepth > x + 2.5 && lanePen < 0.4) ? Math.max(0, candXT - curBallXT) * 0.24 : 0;
        const moveCost = Math.hypot(dDepth, dLat) * 0.18;
        const stickyMem = (p.tx != null && p.tz != null) ? -Math.min(4.0, len(test.x - p.tx, test.z - p.tz) * 0.10) : 0;
        const sideMem = (prefSide && Math.sign(dLat) === prefSide) ? 0.45 : 0;
        const sc = Math.min(6.5, minOpp) * 0.68 - lanePen - matePen + progBonus - moveCost + stickyMem + sideMem;
        return { test, sc, dLat, lanePen, minOpp };
      };
      const baseEv = eval2D(0, 0);
      let best = baseEv;
      if (baseEv.lanePen > (inBuildUp ? 0.65 : 0.35) || (!inBuildUp && baseEv.minOpp < 3.6)) {
        const offsets = (p.back || inBuildUp)
          ? [[0, -3.8], [0, 3.8], [3.0, -3.2], [3.0, 3.2], [-2.8, -3.2], [-2.8, 3.2]]
          : [[4.5, -4.2], [4.5, 4.2], [0, -4.4], [0, 4.4], [-3.8, -4.0], [-3.8, 4.0], [6.5, 0], [3.0, 0]];
        for (const [dd, dl] of offsets) {
          const ev = eval2D(dd, dl);
          if (ev.sc > best.sc + 0.42) best = ev;
        }
      }
      point = best.test;
      if (best.dLat !== 0) { p.dodgeSign = Math.sign(best.dLat); p.dodgeUntil = w.t + 0.95; }
    } else if (!gkBuild && !looseBall && p.i && (!p.back || p.wide) && gap(p, b) < 36) {
      // Paired Off-Ball Blindside Separation ("反跑摆脱盯人"): clever movers (high offballSlip) peel off a tight shadow (<2.5m) into open shoulder space!
      const stSlip = p.style?.offballSlip ?? 0.48;
      if (stSlip >= 0.44) {
        let tightMark = null, tightD = 2.55;
        for (const f of w.teams[1 - s]) {
          if (!f.i || f.out) continue;
          const gd = gap(f, point);
          if (gd < tightD) { tightD = gd; tightMark = f; }
        }
        if (tightMark) {
          const peelSide = (point.z >= tightMark.z ? 1 : -1) * (point.z > 58 ? -1 : point.z < 10 ? 1 : 1);
          const peelDist = 2.2 + stSlip * 1.8;
          const peelX = clamp(depth(w, s, point.x) + (isBoxSlot ? -1.4 : 1.6), 14, ceiling);
          const peelZ = clamp(point.z + peelSide * peelDist, 3.6, 64.4);
          point = pos(w, s, peelX, peelZ);
          pace = Math.max(pace, 5.8 + stSlip * 2.1);
        }
      }
    }

    // 12. Full-Team Lateral-Dominant Anti-Clumping (ball-side Rondo allows 5.6-6.4m tight triangles for high-patience teams; wide/direct stays 11.2m!)
    const rondoBallSide = (!isBoxSlot && !p.back && gap(point, b) < 16.5) ? clamp((dna.patience - 0.55) / 0.40, 0, 1) : 0;
    const baseSep = isBoxSlot ? 4.5 : (task === 'overlap' || task === 'give-and-go' || task === 'third-man') ? 6.8 : (11.2 - rondoBallSide * 4.8);
    const xPushWeight = isBoxSlot ? 0.08 : p.back ? 0.16 : 0.46;
    const repelFrom = (fx, fz, isCar, sameRole) => {
      const dx = point.x - fx, dz = point.z - fz;
      const g = Math.hypot(dx, dz);
      const sep = isCar
        ? (isBoxSlot ? 4.0 : (task === 'give-and-go' || task === 'overlap' || task === 'third-man') ? 5.6 : (9.2 - rondoBallSide * 3.6))
        : (sameRole && !isBoxSlot ? baseSep + 0.5 : baseSep);
      if (g < sep && g > 0.01) {
        const push = (sep - g) * 0.84;
        point.x = clamp(point.x + (dx / g) * push * xPushWeight, 3.5, 101.5);
        point.z = clamp(point.z + (dz / g) * push * 0.98, 2.8, 65.2);
      }
    };
    for (const aPt of assignedAtt) repelFrom(aPt.x, aPt.z, Boolean(aPt.isCarrier), Boolean(aPt.sameRole));
    for (const f of w.teams[s]) {
      if (f === p || !f.i || f.out || f === w.own) continue;
      const sameRole = p.back === f.back && p.front === f.front;
      repelFrom(f.tx ?? f.x, f.tz ?? f.z, false, sameRole);
    }
    if (minBackDepthKeep > 0 && depth(w, s, point.x) < minBackDepthKeep) {
      point.x = pos(w, s, minBackDepthKeep, point.z).x;
    }
    if (depth(w, s, point.x) > ceiling) point.x = pos(w, s, ceiling, point.z).x;

    // 13. Run Commitment Smoothing & Offside Recovery
    const isCommittedRun = (p.runCommitUntil || 0) > w.t && p.runCommitSide === s;
    const isSprintTask = task === 'break' || task === 'overlap' || task === 'third-man' || task === 'late-run' || task === 'near-post' || task === 'far-post' || task === 'channel-run' || task === 'back-post' || task === 'give-and-go';
    if (isSprintTask && (!isCommittedRun || p.job !== task)) {
      p.runCommitUntil = w.t + 0.85; p.runCommitSide = s;
    } else if (isCommittedRun && !isBoxSlot && ownDepth <= line + 0.1) {
      const curDx = p.tx - p.x, curDz = p.tz - p.z, newDx = point.x - p.x, newDz = point.z - p.z;
      const curL = Math.hypot(curDx, curDz), newL = Math.hypot(newDx, newDz);
      if (curL > 2.2 && newL > 1.8 && (curDx * newDx + curDz * newDz) / (curL * newL) < -0.35) {
        point.x = clamp(p.tx * 0.72 + point.x * 0.28, 3.5, 101.5);
        point.z = clamp(p.tz * 0.72 + point.z * 0.28, 3.5, 64.5);
      }
    }
    if (p === origin && w.flight && w.t - w.flight.time < 0.3 && !activeGiveGo) pace = 2.8;
    if (ownDepth > line + (task === 'break' || leadShoulderBreak ? 0.80 : 0.45)) {
      point.x = pos(w, s, x > 65 ? line - 0.55 : line - 1.5, 34).x;
      pace = 5.45; task = 'onside'; showArrow = false;
    }
    if (showArrow && gap(p, point) >= 4.2) p.runArrow = { tx: point.x, tz: point.z, kind: task, until: w.t + 0.95 };
    else if (!showArrow && p.runArrow && w.t > p.runArrow.until - 0.3) p.runArrow = null;

    assignedAtt.push({ x: point.x, z: point.z, inBox: isBoxSlot, sameRole: false });
    go(p, point, pace, task);
  }
}
