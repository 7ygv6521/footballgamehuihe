export const WORLD_L = 105;
export const WORLD_W = 68;
export const HALF_L = WORLD_L / 2;
export const HALF_W = WORLD_W / 2;
export const GOAL_W = 7.32;
export const GOAL_HALF_W = GOAL_W / 2;
export const GOAL_H = 2.44;
export const GOAL_D = 2.2;
export const BALL_RADIUS = 0.115;

const FIXED_DT = 1 / 60;
const GRAVITY = 9.81;

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const hypot = Math.hypot;
const normAngle = a => {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
};

// Formation anchor definitions for side 0 attacking +X.
// x in [-49..+45], z in [-28..+28]; side 1 mirrors both X and Z.
export const FORMATIONS = {
  '4-3-3': [
    { role: '门将', x: -49.5, z: 0 },
    { role: '左后卫', x: -34, z: -22 }, { role: '中卫', x: -36, z: -8 },
    { role: '中卫', x: -36, z: 8 }, { role: '右后卫', x: -34, z: 22 },
    { role: '后腰', x: -20, z: 0 }, { role: '中前卫', x: -8, z: -12 }, { role: '中前卫', x: -8, z: 12 },
    { role: '左边锋', x: 16, z: -21 }, { role: '中锋', x: 20, z: 0 }, { role: '右边锋', x: 16, z: 21 },
  ],
  '4-4-2': [
    { role: '门将', x: -49.5, z: 0 },
    { role: '左后卫', x: -35, z: -22 }, { role: '中卫', x: -37, z: -8 },
    { role: '中卫', x: -37, z: 8 }, { role: '右后卫', x: -35, z: 22 },
    { role: '左前卫', x: -12, z: -22 }, { role: '后腰', x: -16, z: -7 },
    { role: '后腰', x: -16, z: 7 }, { role: '右前卫', x: -12, z: 22 },
    { role: '前锋', x: 18, z: -7.5 }, { role: '中锋', x: 21, z: 7.5 },
  ],
  '4-2-3-1': [
    { role: '门将', x: -49.5, z: 0 },
    { role: '左后卫', x: -34, z: -22 }, { role: '中卫', x: -36, z: -8 },
    { role: '中卫', x: -36, z: 8 }, { role: '右后卫', x: -34, z: 22 },
    { role: '后腰', x: -19, z: -8 }, { role: '后腰', x: -19, z: 8 },
    { role: '左前腰', x: 5, z: -19 }, { role: '前腰', x: 8, z: 0 }, { role: '右前腰', x: 5, z: 19 },
    { role: '中锋', x: 22, z: 0 },
  ],
  '3-5-2': [
    { role: '门将', x: -49.5, z: 0 },
    { role: '中卫', x: -36, z: -14 }, { role: '中卫', x: -38, z: 0 }, { role: '中卫', x: -36, z: 14 },
    { role: '左翼卫', x: -12, z: -25 }, { role: '后腰', x: -18, z: -8 },
    { role: '后腰', x: -18, z: 8 }, { role: '前腰', x: 2, z: 0 }, { role: '右翼卫', x: -12, z: 25 },
    { role: '前锋', x: 19, z: -8 }, { role: '中锋', x: 21, z: 8 },
  ],
  '5-3-2': [
    { role: '门将', x: -49.5, z: 0 },
    { role: '左翼卫', x: -32, z: -24 }, { role: '中卫', x: -39, z: -12 },
    { role: '中卫', x: -40, z: 0 }, { role: '中卫', x: -39, z: 12 }, { role: '右翼卫', x: -32, z: 24 },
    { role: '中前卫', x: -16, z: -12 }, { role: '后腰', x: -19, z: 0 }, { role: '中前卫', x: -16, z: 12 },
    { role: '前锋', x: 14, z: -8.5 }, { role: '中锋', x: 17, z: 8.5 },
  ],
};

export const TACTICS = {
  attack: {
    label: '高位压迫',
    linePush: 11, pressDist: 16, passSpeed: 19.5, crossBias: 0.42,
    throughBias: 0.62, shootRange: 27.5, dribbleBias: 0.45, compact: 0.94,
  },
  possession: {
    label: '控球渗透',
    linePush: 6, pressDist: 12.5, passSpeed: 17.5, crossBias: 0.25,
    throughBias: 0.56, shootRange: 24.5, dribbleBias: 0.42, compact: 0.88,
  },
  wing: {
    label: '边路传中',
    linePush: 5, pressDist: 13.5, passSpeed: 20.0, crossBias: 0.82,
    throughBias: 0.48, shootRange: 25.0, dribbleBias: 0.58, compact: 1.06,
  },
  counter: {
    label: '防守反击',
    linePush: -4, pressDist: 11.0, passSpeed: 22.5, crossBias: 0.45,
    throughBias: 0.78, shootRange: 26.5, dribbleBias: 0.62, compact: 0.9,
  },
  defend: {
    label: '低位固守',
    linePush: -11, pressDist: 9.0, passSpeed: 20.0, crossBias: 0.35,
    throughBias: 0.65, shootRange: 23.0, dribbleBias: 0.32, compact: 0.78,
  },
};

const HOME_ROSTER = [
  { num: 1, name: '林川', maxSpeed: 6.4, shoot: 0.4, pass: 0.78 },
  { num: 3, name: '周启', maxSpeed: 7.9, shoot: 0.5, pass: 0.74 },
  { num: 4, name: '陈岳', maxSpeed: 7.2, shoot: 0.48, pass: 0.75 },
  { num: 5, name: '宋野', maxSpeed: 7.3, shoot: 0.5, pass: 0.76 },
  { num: 2, name: '赵衡', maxSpeed: 8.1, shoot: 0.52, pass: 0.78 },
  { num: 6, name: '郑帆', maxSpeed: 7.5, shoot: 0.66, pass: 0.86 },
  { num: 8, name: '顾铭', maxSpeed: 7.8, shoot: 0.74, pass: 0.9 },
  { num: 14, name: '韩旭', maxSpeed: 8.0, shoot: 0.76, pass: 0.88 },
  { num: 7, name: '许诺', maxSpeed: 8.7, shoot: 0.82, pass: 0.82 },
  { num: 10, name: '陆锋', maxSpeed: 8.5, shoot: 0.92, pass: 0.84 },
  { num: 11, name: '江越', maxSpeed: 8.8, shoot: 0.84, pass: 0.81 },
];

const AWAY_ROSTER = [
  { num: 1, name: '马丁', maxSpeed: 6.3, shoot: 0.4, pass: 0.75 },
  { num: 12, name: '罗文', maxSpeed: 7.8, shoot: 0.52, pass: 0.74 },
  { num: 3, name: '卡尔', maxSpeed: 7.1, shoot: 0.45, pass: 0.72 },
  { num: 5, name: '沈泽', maxSpeed: 7.2, shoot: 0.48, pass: 0.74 },
  { num: 2, name: '方锐', maxSpeed: 7.9, shoot: 0.5, pass: 0.75 },
  { num: 6, name: '梁越', maxSpeed: 7.4, shoot: 0.62, pass: 0.82 },
  { num: 8, name: '唐森', maxSpeed: 7.7, shoot: 0.7, pass: 0.84 },
  { num: 16, name: '吴迪', maxSpeed: 7.9, shoot: 0.7, pass: 0.82 },
  { num: 7, name: '白羽', maxSpeed: 8.5, shoot: 0.79, pass: 0.79 },
  { num: 9, name: '埃里克', maxSpeed: 8.2, shoot: 0.88, pass: 0.77 },
  { num: 11, name: '徐朗', maxSpeed: 8.4, shoot: 0.78, pass: 0.78 },
];

function makeRng(seed = 20261228) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function createRealtimeSim({ seed = 20261228 } = {}) {
  const rand = makeRng(seed);
  let accumulator = 0;
  let clockSec = 0;
  let matchTick = 0;
  let score = [0, 0];
  let homeFormation = '4-3-3';
  let homeTactic = 'attack';
  let awayFormation = '4-4-2';
  let awayTactic = 'counter';
  let phase = 'play'; // 'play' | 'kickoff' | 'goal' | 'throw_in' | 'corner' | 'goal_kick'
  let phaseTimer = 0;
  let restartSide = 0;
  let restartSpot = { x: 0, z: 0 };
  let restartTaker = null;
  let scorerPlayer = null;
  let lastTouchSide = 0;
  let lastShooter = null;
  let actionSeq = 1;
  let carrier = null;
  let controlLockTimer = 0;
  let holdTimer = 0;
  let ball = { x: 0, y: BALL_RADIUS, z: 0, vx: 0, vy: 0, vz: 0, spinY: 0 };
  let players = [];
  let referee = null;

  let pendingEvents = null;
  function clearEvents() {
    pendingEvents = {
      justKicked: false, justScored: false, justSaved: false, justSlid: false,
      justWhistled: false, justPost: false, goalSide: 1, goalHitZ: 0, goalHitY: 1.2, goalScorer: null,
    };
  }
  clearEvents();

  function buildPlayers() {
    players = [];
    for (const side of [0, 1]) {
      const roster = side === 0 ? HOME_ROSTER : AWAY_ROSTER;
      const form = FORMATIONS[side === 0 ? homeFormation : awayFormation];
      roster.forEach((info, slot) => {
        const a = form[slot];
        const dir = side === 0 ? 1 : -1;
        players.push({
          key: `${side}-${slot}`,
          side,
          slot,
          num: info.num,
          name: info.name,
          role: a.role,
          isKeeper: slot === 0,
          isRef: false,
          seed: info.num + side * 41,
          x: a.x * dir,
          y: 0,
          z: a.z * dir,
          vx: 0,
          vz: 0,
          ax: 0,
          az: 0,
          facingYaw: dir > 0 ? Math.PI / 2 : -Math.PI / 2,
          stamina: 0.96,
          maxSpeed: info.maxSpeed,
          accel: slot === 0 ? 16 : 14.5 + (info.maxSpeed - 7) * 2.5,
          shootPow: info.shoot,
          passSkill: info.pass,
          controlCd: 0,
          tackleCd: 0,
          actionKind: '',
          actionTimer: 0,
          actionDur: 0.4,
          actionId: 0,
          diveDir: 0,
          diveHeight: 0,
          isActive: false,
          isCarrier: false,
        });
      });
    }
    referee = {
      key: 'ref', side: -1, slot: -1, num: 0, name: '主裁判', role: '裁判',
      isKeeper: false, isRef: true, seed: 99,
      x: -4, y: 0, z: -12, vx: 0, vz: 0, ax: 0, az: 0, facingYaw: 0,
      stamina: 1, maxSpeed: 6.8, accel: 12,
      actionKind: '', actionTimer: 0, actionDur: 0.4, actionId: 0, diveDir: 0, diveHeight: 0,
      isActive: false, isCarrier: false,
    };
  }

  function setAction(p, kind, dur = 0.42, extra = {}) {
    p.actionKind = kind;
    p.actionTimer = 0;
    p.actionDur = dur;
    p.actionId = ++actionSeq;
    if (extra.diveDir !== undefined) p.diveDir = extra.diveDir;
    if (extra.diveHeight !== undefined) p.diveHeight = extra.diveHeight;
  }

  function anchorFor(p) {
    const form = FORMATIONS[p.side === 0 ? homeFormation : awayFormation];
    const tac = TACTICS[p.side === 0 ? homeTactic : awayTactic];
    const base = form[p.slot] || form[0];
    const dir = p.side === 0 ? 1 : -1;
    if (p.isKeeper) {
      const gx = -dir * (HALF_L - 1.6);
      const gz = clamp(ball.z * 0.24, -GOAL_HALF_W * 0.72, GOAL_HALF_W * 0.72);
      return { x: gx, z: gz };
    }

    const teamHasBall = carrier ? carrier.side === p.side : lastTouchSide === p.side;
    const ballShift = (ball.x * dir) * 0.46;
    const possPush = teamHasBall ? 10 : -7.5;
    let tx = base.x + ballShift + possPush + tac.linePush * 0.75;
    let tz = base.z * tac.compact + (ball.z * dir) * (p.slot >= 8 ? 0.34 : 0.24);

    // Strikers & wingers make dynamic attacking channel runs when team has possession
    if (teamHasBall && p.slot >= 8) {
      tx += 9 + Math.sin(clockSec * 1.4 + p.slot * 2.1) * 5.0;
      if (Math.abs(base.z) > 14) tz *= 0.92;
      else tz += Math.cos(clockSec * 1.1 + p.slot) * 4.5;
    }

    // Clamp strictly inside pitch margins and avoid offside-ish camp behind GK
    tx = clamp(tx, -HALF_L + 4.5, HALF_L - 4.5);
    tz = clamp(tz, -HALF_W + 2.6, HALF_W - 2.6);
    return { x: tx * dir, z: tz * dir };
  }

  function resetPositionsForKickoff(side) {
    const form0 = FORMATIONS[homeFormation];
    const form1 = FORMATIONS[awayFormation];
    for (const p of players) {
      const a = (p.side === 0 ? form0 : form1)[p.slot];
      const dir = p.side === 0 ? 1 : -1;
      let x = a.x * dir * 0.9;
      let z = a.z * dir * 0.95;
      // Keep own half on kickoff
      if (p.side === 0 && x > -1.8) x = -1.8;
      if (p.side === 1 && x < 1.8) x = 1.8;
      if (p.side === side && p.slot === 9) { x = -dir * 0.85; z = 0.0; }
      if (p.side === side && p.slot === 10) { x = -dir * 1.6; z = 2.8; }
      p.x = x; p.z = z; p.vx = 0; p.vz = 0; p.ax = 0; p.az = 0;
      p.facingYaw = dir > 0 ? Math.PI / 2 : -Math.PI / 2;
      p.actionKind = ''; p.actionTimer = 0; p.controlCd = 0; p.tackleCd = 0;
    }
    ball = { x: 0, y: BALL_RADIUS, z: 0, vx: 0, vy: 0, vz: 0, spinY: 0 };
    carrier = null;
    holdTimer = 0;
    scorerPlayer = null;
    phase = 'kickoff';
    phaseTimer = 0.85;
    restartSide = side;
    lastTouchSide = side;
  }

  function restart() {
    clockSec = 0;
    matchTick = 0;
    score = [0, 0];
    buildPlayers();
    resetPositionsForKickoff(0);
    pendingEvents.justWhistled = true;
  }

  restart();

  function kickBall(p, vx, vy, vz, spinY = 0, kind = 'pass', dur = 0.42) {
    ball.vx = vx;
    ball.vy = vy;
    ball.vz = vz;
    ball.spinY = spinY;
    carrier = null;
    controlLockTimer = 0.16;
    p.controlCd = 0.45;
    lastTouchSide = p.side;
    if (kind === 'shoot') lastShooter = p;
    setAction(p, kind, dur);
    pendingEvents.justKicked = true;
    // Slight realistic momentum kick direction face
    p.facingYaw = Math.atan2(vx, vz);
  }

  function triggerBoxAttack() {
    // Place live 60fps fast-break directly outside away (JNL) penalty area; pure physics resolves it!
    const homeWinger = players.find(p => p.side === 0 && p.slot === 10) || players[10];
    const homeStriker = players.find(p => p.side === 0 && p.slot === 9) || players[9];
    const homeCam = players.find(p => p.side === 0 && p.slot === 7) || players[7];
    const awayDef1 = players.find(p => p.side === 1 && p.slot === 2);
    const awayDef2 = players.find(p => p.side === 1 && p.slot === 3);
    const awayGk = players.find(p => p.side === 1 && p.slot === 0);

    phase = 'play';
    phaseTimer = 0;
    holdTimer = 0;
    scorerPlayer = null;
    lastTouchSide = 0;

    // Slight natural lateral variation so every box attack plays out organically
    const sideSign = rand() > 0.5 ? 1 : -1;
    const stZ = sideSign * (1.2 + rand() * 3.8);

    // Position attackers driving hard into final third
    homeWinger.x = 32.0; homeWinger.z = -sideSign * 10.5; homeWinger.vx = 6.5; homeWinger.vz = sideSign * 1.4;
    homeStriker.x = 37.2 + rand() * 2.4; homeStriker.z = stZ; homeStriker.vx = 6.8; homeStriker.vz = -sideSign * 0.4;
    homeCam.x = 26.0; homeCam.z = -sideSign * 5.0; homeCam.vx = 5.4; homeCam.vz = 0.6;

    // Defenders hustling back with realistic shooting gap
    if (awayDef1) { awayDef1.x = 41.2; awayDef1.z = stZ - sideSign * 3.8; awayDef1.vx = 2.6; awayDef1.vz = sideSign * 1.4; }
    if (awayDef2) { awayDef2.x = 42.8; awayDef2.z = -sideSign * 6.5; awayDef2.vx = 2.0; awayDef2.vz = 1.0; }
    if (awayGk) { awayGk.x = 50.8; awayGk.z = clamp(stZ * 0.35, -1.3, 1.3); awayGk.vx = 0; awayGk.vz = 0; awayGk.facingYaw = -Math.PI / 2; awayGk.actionKind = ''; awayGk.actionTimer = 0; }

    // Set ball at striker's feet racing into the box (instant dramatic 1v1 / box shot!)
    ball.x = homeStriker.x + 0.72;
    ball.z = homeStriker.z + 0.1;
    ball.y = BALL_RADIUS;
    ball.vx = 6.8;
    ball.vy = 0;
    ball.vz = 0;
    ball.spinY = 0;
    carrier = homeStriker;
    homeStriker.controlCd = 0.08;
    homeStriker.actionKind = '';
    homeStriker.actionTimer = 0;
    controlLockTimer = 0;
    setAction(homeStriker, 'dribble', 0.22);

    // Pull other outfield players into believable attacking shape
    for (const p of players) {
      if ([homeWinger, homeStriker, homeCam, awayDef1, awayDef2, awayGk].includes(p)) continue;
      if (p.isKeeper) continue;
      const shift = p.side === 0 ? 18 : -16;
      p.x = clamp(p.x * 0.65 + shift, -45, 45);
      p.vx = p.side === 0 ? 3.5 : -2.5;
      p.vz = 0;
    }
    return true;
  }

  function steerToward(p, tx, tz, desiredSpeed, dt) {
    const dx = tx - p.x;
    const dz = tz - p.z;
    const d = hypot(dx, dz);
    let tvx = 0;
    let tvz = 0;
    if (d > 0.25) {
      const sp = Math.min(desiredSpeed, Math.sqrt(2 * p.accel * 0.65 * d));
      tvx = (dx / d) * sp;
      tvz = (dz / d) * sp;
    }
    const maxDv = p.accel * dt;
    const dvx = tvx - p.vx;
    const dvz = tvz - p.vz;
    const dvLen = hypot(dvx, dvz);
    if (dvLen > maxDv && dvLen > 1e-5) {
      p.ax = (dvx / dvLen) * p.accel;
      p.az = (dvz / dvLen) * p.accel;
    } else {
      p.ax = dvx / dt;
      p.az = dvz / dt;
    }
    p.vx += p.ax * dt;
    p.vz += p.az * dt;
    const curSp = hypot(p.vx, p.vz);
    if (curSp > p.maxSpeed * 1.05) {
      p.vx = (p.vx / curSp) * p.maxSpeed * 1.05;
      p.vz = (p.vz / curSp) * p.maxSpeed * 1.05;
    }
    p.x += p.vx * dt;
    p.z += p.vz * dt;
  }

  function chooseShot(p) {
    const dir = p.side === 0 ? 1 : -1;
    const goalX = dir * HALF_L;
    const oppGk = players.find(o => o.side === 1 - p.side && o.isKeeper);
    // Aim decisively away from GK toward far corner (occasional near-post bullet or woodwork graze!)
    const pickTop = (oppGk?.z ?? 0) >= 0 ? -1 : 1;
    const isWild = rand() < 0.08;
    const aimZ = isWild
      ? pickTop * (GOAL_HALF_W + 0.02 + rand() * 0.55)
      : pickTop * (2.25 + rand() * 1.18);
    const aimY = 0.32 + rand() * 1.88;
    const dist = hypot(goalX - p.x, aimZ - p.z);
    const shotSpeed = 26.5 + p.shootPow * 7.2 + rand() * 3.5;
    const flightT = clamp(dist / shotSpeed, 0.24, 1.05);
    const vx = ((goalX - p.x) / flightT);
    const vz = ((aimZ - p.z) / flightT);
    const vy = (aimY - ball.y + 0.5 * GRAVITY * flightT * flightT) / flightT;
    const spinY = -pickTop * (1.1 + rand() * 2.0) * dir;
    kickBall(p, vx, clamp(vy, 0.85, 8.8), vz, spinY, 'shoot', 0.48);
  }

  function choosePassOrCross(p, tac) {
    const dir = p.side === 0 ? 1 : -1;
    const goalX = dir * HALF_L;
    const distGoal = hypot(goalX - p.x, p.z);
    const mates = players.filter(m => m.side === p.side && m !== p && !m.isKeeper);
    const enemies = players.filter(e => e.side !== p.side && !e.isKeeper);

    // Winger near byline delivers curling cross into penalty box!
    if (p.x * dir > 24 && Math.abs(p.z) > 15 && rand() < tac.crossBias) {
      const boxTarget = mates
        .filter(m => m.x * dir > 28 && Math.abs(m.z) < 14)
        .sort((a, b) => Math.abs(a.x - dir * 42) - Math.abs(b.x - dir * 42))[0];
      if (boxTarget) {
        const tx = clamp(boxTarget.x + dir * 2.5, -49, 49);
        const tz = clamp(boxTarget.z + (rand() - 0.5) * 2.2, -12, 12);
        const flightT = 0.85 + rand() * 0.2;
        kickBall(p, (tx - ball.x) / flightT, 4.9 + rand() * 1.1, (tz - ball.z) / flightT, Math.sign(p.z) * 1.9 * dir, 'pass', 0.46);
        return true;
      }
    }

    // Score pass candidates: reward forward progress, openness, and safe lanes
    let best = null;
    let bestScore = -999;
    for (const m of mates) {
      const d = hypot(m.x - p.x, m.z - p.z);
      if (d < 5.5 || d > 38) continue;
      const forward = (m.x - p.x) * dir;
      const nearEnemy = Math.min(...enemies.map(e => hypot(e.x - m.x, e.z - m.z)));
      // Check simple corridor block
      let laneBlocked = 0;
      for (const e of enemies) {
        const abx = m.x - p.x, abz = m.z - p.z;
        const abLen2 = abx * abx + abz * abz;
        const u = clamp(((e.x - p.x) * abx + (e.z - p.z) * abz) / abLen2, 0, 1);
        const px = p.x + u * abx, pz = p.z + u * abz;
        if (u > 0.12 && u < 0.9 && hypot(e.x - px, e.z - pz) < 2.2) laneBlocked += 1;
      }
      const sc = forward * (0.48 + tac.throughBias * 0.35) + Math.min(nearEnemy, 10) * 1.1 - laneBlocked * 9.5 - Math.abs(d - 16) * 0.18 + (rand() - 0.5) * 3.0;
      if (sc > bestScore) { bestScore = sc; best = m; }
    }
    if (!best || (bestScore < -2 && distGoal > 28)) return false;

    const d = hypot(best.x - p.x, best.z - p.z);
    const lead = forwardLead(best, dir, tac.throughBias);
    const tx = clamp(best.x + lead.x, -HALF_L + 3, HALF_L - 3);
    const tz = clamp(best.z + lead.z, -HALF_W + 2.5, HALF_W - 2.5);
    const spd = tac.passSpeed * clamp(0.76 + d / 46, 0.72, 1.24);
    const flightT = d / spd;
    const vx = (tx - ball.x) / flightT;
    const vz = (tz - ball.z) / flightT;
    const loft = d > 22 ? 3.2 : 0.35;
    kickBall(p, vx, loft, vz, (rand() - 0.5) * 0.8, 'pass', 0.38);
    return true;
  }

  function forwardLead(m, dir, throughBias) {
    return {
      x: m.vx * 0.42 + dir * (throughBias * 2.2),
      z: m.vz * 0.35,
    };
  }

  function updateBallPhysics(dt) {
    // Magnus curl & light air drag
    if (ball.y > BALL_RADIUS + 0.04) {
      const axCurl = -ball.vz * ball.spinY * 0.42;
      const azCurl = ball.vx * ball.spinY * 0.42;
      ball.vx += axCurl * dt;
      ball.vz += azCurl * dt;
      ball.vy -= GRAVITY * dt;
      const drag = Math.exp(-0.18 * dt);
      ball.vx *= drag;
      ball.vz *= drag;
      ball.vy *= Math.exp(-0.08 * dt);
    } else {
      // Grass rolling friction
      const roll = Math.exp(-0.92 * dt);
      ball.vx *= roll;
      ball.vz *= roll;
      ball.spinY *= Math.exp(-2.0 * dt);
      if (hypot(ball.vx, ball.vz) < 0.14) { ball.vx = 0; ball.vz = 0; }
    }

    ball.x += ball.vx * dt;
    ball.y += ball.vy * dt;
    ball.z += ball.vz * dt;

    // Ground bounce
    if (ball.y < BALL_RADIUS) {
      ball.y = BALL_RADIUS;
      if (ball.vy < -1.1) ball.vy = -ball.vy * 0.56;
      else ball.vy = 0;
    }

    // Check goalpost/crossbar bounces (real 3D metallic deflection!)
    for (const dir of [-1, 1]) {
      const gx = dir * HALF_L;
      if (Math.abs(ball.x - gx) < 0.35 && ball.y < GOAL_H + 0.18) {
        for (const pz of [-GOAL_HALF_W, GOAL_HALF_W]) {
          const d = hypot(ball.x - gx, ball.z - pz);
          if (d < BALL_RADIUS + 0.08 && ball.y <= GOAL_H + 0.06) {
            ball.vx = -ball.vx * 0.72;
            ball.vz += Math.sign(ball.z - pz) * 3.5;
            pendingEvents.justPost = true;
            pendingEvents.justKicked = true;
          }
        }
        if (Math.abs(ball.z) < GOAL_HALF_W && Math.abs(ball.y - GOAL_H) < 0.16 && ball.vx * dir > 0) {
          ball.vx = -ball.vx * 0.65;
          ball.vy = Math.max(2.0, Math.abs(ball.vy) * 0.6);
          pendingEvents.justPost = true;
          pendingEvents.justKicked = true;
        }
      }
    }

    // Inside goal net damping (once scored)
    if (phase === 'goal') {
      const dir = ball.x >= 0 ? 1 : -1;
      const backX = dir * (HALF_L + GOAL_D - 0.18);
      if (ball.x * dir > HALF_L + 0.1) {
        ball.vx *= Math.exp(-6.5 * dt);
        ball.vz *= Math.exp(-4.0 * dt);
        if (ball.x * dir > Math.abs(backX)) { ball.x = backX; ball.vx = -ball.vx * 0.15; }
        if (Math.abs(ball.z) > GOAL_HALF_W - 0.16) { ball.z = Math.sign(ball.z) * (GOAL_HALF_W - 0.16); ball.vz = -ball.vz * 0.2; }
        if (ball.y > GOAL_H - 0.16) { ball.y = GOAL_H - 0.16; ball.vy = -Math.abs(ball.vy) * 0.2; }
      }
      return;
    }

    // Goal detection!
    if (Math.abs(ball.x) > HALF_L + BALL_RADIUS * 0.6) {
      const goalSide = ball.x > 0 ? 1 : 0; // goal index 1 is +X (away defended), 0 is -X (home defended)
      if (Math.abs(ball.z) < GOAL_HALF_W - 0.08 && ball.y < GOAL_H - 0.05) {
        const scoringSide = goalSide === 1 ? 0 : 1;
        score[scoringSide]++;
        phase = 'goal';
        phaseTimer = 3.2;
        restartSide = 1 - scoringSide;
        scorerPlayer = lastShooter && lastShooter.side === scoringSide
          ? lastShooter
          : players.find(p => p.side === scoringSide && p.slot === 9);
        if (scorerPlayer) setAction(scorerPlayer, 'celebrate', 3.1);
        carrier = null;
        pendingEvents.justScored = true;
        pendingEvents.goalSide = goalSide;
        pendingEvents.goalHitZ = clamp(ball.z, -GOAL_HALF_W + 0.3, GOAL_HALF_W - 0.3);
        pendingEvents.goalHitY = clamp(ball.y, 0.35, GOAL_H - 0.25);
        pendingEvents.goalScorer = scorerPlayer ? { ...scorerPlayer } : null;
        return;
      }
      // Corner or goal kick
      const defenderSide = goalSide === 1 ? 1 : 0;
      const attackingSide = 1 - defenderSide;
      if (lastTouchSide === defenderSide) {
        phase = 'corner';
        phaseTimer = 1.05;
        restartSide = attackingSide;
        restartSpot = { x: (goalSide === 1 ? HALF_L - 0.5 : -HALF_L + 0.5), z: Math.sign(ball.z || 1) * (HALF_W - 0.6) };
      } else {
        phase = 'goal_kick';
        phaseTimer = 0.95;
        restartSide = defenderSide;
        restartSpot = { x: (goalSide === 1 ? HALF_L - 5.5 : -HALF_L + 5.5), z: Math.sign(ball.z || 1) * 4.2 };
      }
      carrier = null;
      ball.x = restartSpot.x; ball.z = restartSpot.z; ball.y = BALL_RADIUS; ball.vx = 0; ball.vy = 0; ball.vz = 0; ball.spinY = 0;
      restartTaker = phase === 'goal_kick'
        ? players.find(p => p.side === restartSide && p.isKeeper)
        : players.filter(p => p.side === restartSide && !p.isKeeper).sort((a, b) => hypot(a.x - restartSpot.x, a.z - restartSpot.z) - hypot(b.x - restartSpot.x, b.z - restartSpot.z))[0];
      return;
    }

    // Touchline throw-in
    if (Math.abs(ball.z) > HALF_W + BALL_RADIUS) {
      phase = 'throw_in';
      phaseTimer = 0.9;
      restartSide = 1 - lastTouchSide;
      restartSpot = { x: clamp(ball.x, -HALF_L + 4, HALF_L - 4), z: Math.sign(ball.z) * (HALF_W - 0.25) };
      carrier = null;
      ball.x = restartSpot.x; ball.z = restartSpot.z; ball.y = BALL_RADIUS; ball.vx = 0; ball.vy = 0; ball.vz = 0; ball.spinY = 0;
      restartTaker = players.filter(p => p.side === restartSide && !p.isKeeper).sort((a, b) => hypot(a.x - restartSpot.x, a.z - restartSpot.z) - hypot(b.x - restartSpot.x, b.z - restartSpot.z))[0];
    }
  }

  function stepFixed(dt) {
    matchTick++;
    if (phase === 'play') clockSec += dt * 4.5; // brisk broadcast clock cadence
    if (controlLockTimer > 0) controlLockTimer -= dt;

    // Tick action timers & stamina
    for (const p of players) {
      if (p.controlCd > 0) p.controlCd -= dt;
      if (p.tackleCd > 0) p.tackleCd -= dt;
      if (p.actionKind) {
        p.actionTimer += dt;
        if (p.actionTimer >= p.actionDur) {
          p.actionKind = '';
          p.actionTimer = 0;
        }
      }
      const sp = hypot(p.vx, p.vz);
      if (phase === 'play') {
        const drain = sp > 6.2 ? 0.0085 : sp > 3.2 ? 0.0022 : -0.004;
        p.stamina = clamp(p.stamina - drain * dt, 0.25, 1.0);
      }
      p.isActive = false;
      p.isCarrier = p === carrier;
    }

    // Handle set-piece pauses smoothly
    if (phase !== 'play') {
      phaseTimer -= dt;
      updateBallPhysics(dt);
      if (phase === 'goal' && scorerPlayer) {
        // Scorer sprints in celebration toward corner, mates jog to congratulate!
        const sx = scorerPlayer.side === 0 ? 44 : -44;
        steerToward(scorerPlayer, sx, 16 * (scorerPlayer.side === 0 ? 1 : -1), 5.6, dt);
        scorerPlayer.facingYaw = Math.atan2(scorerPlayer.vx, scorerPlayer.vz);
        for (const p of players) {
          if (p === scorerPlayer) continue;
          if (p.side === scorerPlayer.side && !p.isKeeper && hypot(p.x - scorerPlayer.x, p.z - scorerPlayer.z) < 22) {
            steerToward(p, scorerPlayer.x, scorerPlayer.z, 4.4, dt);
            p.facingYaw = Math.atan2(scorerPlayer.x - p.x, scorerPlayer.z - p.z);
          } else {
            p.vx *= 0.9; p.vz *= 0.9;
          }
        }
        if (phaseTimer <= 0) {
          resetPositionsForKickoff(restartSide);
          pendingEvents.justWhistled = true;
        }
      } else {
        // Kickoff / throw-in / corner / goal kick setups
        for (const p of players) {
          if (p === restartTaker && phase !== 'kickoff') {
            steerToward(p, restartSpot.x, restartSpot.z, 6.2, dt);
            p.facingYaw = Math.atan2(-ball.x, -ball.z);
          } else {
            const a = anchorFor(p);
            steerToward(p, a.x, a.z, 4.6, dt);
            p.facingYaw = Math.atan2(ball.x - p.x, ball.z - p.z);
          }
        }
        if (phaseTimer <= 0) {
          if (phase === 'kickoff') {
            const kicker = players.find(p => p.side === restartSide && p.slot === 9) || players[9];
            const mate = players.find(p => p.side === restartSide && p.slot === 5) || players[5];
            const d = hypot(mate.x - ball.x, mate.z - ball.z) || 1;
            kickBall(kicker, ((mate.x - ball.x) / d) * 14, 0.25, ((mate.z - ball.z) / d) * 14, 0, 'pass', 0.35);
          } else if (phase === 'throw_in' && restartTaker) {
            const mate = players.filter(m => m.side === restartSide && m !== restartTaker && !m.isKeeper)
              .sort((a, b) => hypot(a.x - ball.x, a.z - ball.z) - hypot(b.x - ball.x, b.z - ball.z))[0];
            if (mate) {
              const d = hypot(mate.x - ball.x, mate.z - ball.z) || 1;
              kickBall(restartTaker, ((mate.x - ball.x) / d) * 12.5, 2.2, ((mate.z - ball.z) / d) * 12.5, 0, 'throw_in', 0.45);
            }
          } else if (phase === 'corner' && restartTaker) {
            const dir = restartSide === 0 ? 1 : -1;
            const tx = dir * (HALF_L - 9.5 + (rand() - 0.5) * 3.5);
            const tz = (rand() - 0.5) * 7.0;
            const flightT = 1.0;
            kickBall(restartTaker, (tx - ball.x) / flightT, 5.8, (tz - ball.z) / flightT, Math.sign(ball.z) * 2.2 * dir, 'pass', 0.48);
          } else if (phase === 'goal_kick' && restartTaker) {
            const dir = restartSide === 0 ? 1 : -1;
            kickBall(restartTaker, dir * (16 + rand() * 5), 5.6, (rand() - 0.5) * 14, 0, 'pass', 0.48);
          }
          phase = 'play';
        }
      }
      return;
    }

    // Active 60fps open play!
    updateBallPhysics(dt);
    if (phase !== 'play') return;

    // Determine pressing chasers (1 direct presser + 1 cover) per side
    const chasers = [[], []];
    for (const side of [0, 1]) {
      chasers[side] = players
        .filter(p => p.side === side && !p.isKeeper)
        .sort((a, b) => hypot(a.x - ball.x, a.z - ball.z) - hypot(b.x - ball.x, b.z - ball.z))
        .slice(0, 2);
    }

    // Keep ball smoothly ahead of carrier (rhythmic in-stride dribbling — zero step-back bug!)
    if (carrier) {
      const c = carrier;
      const dir = c.side === 0 ? 1 : -1;
      const tac = TACTICS[c.side === 0 ? homeTactic : awayTactic];
      const goalX = dir * HALF_L;
      const distGoal = hypot(goalX - c.x, c.z);

      if (c.isKeeper) {
        holdTimer -= dt;
        ball.x = c.x + dir * 0.42;
        ball.z = c.z;
        ball.y = 1.15;
        ball.vx = 0; ball.vy = 0; ball.vz = 0;
        c.facingYaw = Math.atan2(dir, 0);
        if (holdTimer <= 0) {
          // Distribute cleanly forward!
          if (!choosePassOrCross(c, tac)) {
            kickBall(c, dir * 19, 6.2, (rand() - 0.5) * 14, 0, 'pass', 0.45);
          }
        }
      } else {
        // Carrier decides organically: shoot / cross / pass / dribble
        const nearestDef = players
          .filter(e => e.side !== c.side && !e.isKeeper)
          .sort((a, b) => hypot(a.x - c.x, a.z - c.z) - hypot(b.x - c.x, b.z - c.z))[0];
        const defDist = nearestDef ? hypot(nearestDef.x - c.x, nearestDef.z - c.z) : 30;

        if (c.actionKind !== 'control') {
          if (distGoal < tac.shootRange && Math.abs(c.z) < 17 && c.x * dir > 20 && rand() < (distGoal < 19 ? 0.16 : 0.048)) {
            chooseShot(c);
          } else if (defDist < 3.4 && rand() < 0.11) {
            choosePassOrCross(c, tac);
          } else if (rand() < (tac.dribbleBias < 0.45 ? 0.032 : 0.018)) {
            choosePassOrCross(c, tac);
          }
        }

        if (carrier === c) {
          // Drive ball toward opponent goal or flank depending on tactic
          const targetX = dir * (HALF_L - 8);
          const targetZ = tac.crossBias > 0.65 && c.x * dir < 30 && Math.abs(c.z) > 10
            ? Math.sign(c.z) * 24
            : clamp(c.z * 0.72, -14, 14);
          steerToward(c, targetX, targetZ, c.maxSpeed * 0.88, dt);
          const speed = hypot(c.vx, c.vz);
          const leadDist = 0.58 + clamp(speed * 0.04, 0, 0.28);
          const fX = speed > 0.5 ? c.vx / speed : dir;
          const fZ = speed > 0.5 ? c.vz / speed : 0;
          ball.x = c.x + fX * leadDist;
          ball.z = c.z + fZ * leadDist;
          ball.y = BALL_RADIUS;
          ball.vx = c.vx;
          ball.vz = c.vz;
          ball.vy = 0;
          c.facingYaw = Math.atan2(fX, fZ);
          if (!c.actionKind) c.actionKind = 'dribble';
        }
      }
    }

    // Update all 22 players + GK prediction & dives + interceptions/tackles
    for (const p of players) {
      if (p === carrier) continue;
      const tac = TACTICS[p.side === 0 ? homeTactic : awayTactic];
      const dir = p.side === 0 ? 1 : -1;

      if (p.isKeeper) {
        // Check if opponent shot is rushing toward this goal
        const approachingGoal = ball.vx * (-dir) > 8.5 && (ball.x - (-dir * HALF_L)) * dir < 32 && (ball.x - (-dir * HALF_L)) * dir > -0.5;
        if (approachingGoal) {
          const gx = -dir * (HALF_L - 1.15);
          const tHit = (gx - ball.x) / ball.vx;
          if (tHit > 0.03 && tHit < 1.15) {
            const predZ = ball.z + ball.vz * tHit;
            const predY = Math.max(BALL_RADIUS, ball.y + ball.vy * tHit - 0.5 * GRAVITY * tHit * tHit);
            if (Math.abs(predZ) < GOAL_HALF_W + 2.0 && predY < GOAL_H + 1.2) {
              // Authentic human reaction window (~0.16s before committing dive)
              const canReact = controlLockTimer <= 0.01;
              if (canReact) {
                if (tHit < 0.44 && p.actionKind !== 'gk_dive') {
                  const diveDir = (dir * (predZ - p.z) >= 0 ? 1 : -1);
                  setAction(p, 'gk_dive', 0.85, { diveDir, diveHeight: clamp(predY, 0.35, 1.9) });
                }
                steerToward(p, gx, clamp(predZ, -GOAL_HALF_W + 0.15, GOAL_HALF_W - 0.15), p.maxSpeed * 0.94, dt);
              }
              p.facingYaw = Math.atan2(dir, 0);
              // Realistic fingertip/body save envelope (top-corner rockets beat the keeper cleanly!)
              const isDiving = p.actionKind === 'gk_dive';
              const latReach = isDiving ? 1.52 : 0.78;
              const maxSaveH = isDiving ? clamp(p.diveHeight + 0.42, 0.95, 2.05) : 1.85;
              const shotSpd = hypot(ball.vx, ball.vz);
              const inPlane = Math.abs(ball.x - p.x) < 0.92;
              const inLat = Math.abs(ball.z - p.z) < latReach;
              const inHeight = ball.y < maxSaveH;
              const topCornerBullet = shotSpd > 27.5 && Math.abs(ball.z) > 2.45 && ball.y > 1.38 && Math.abs(ball.z - p.z) > 1.05;
              if (inPlane && inLat && inHeight && !topCornerBullet) {
                pendingEvents.justSaved = true;
                lastTouchSide = p.side;
                if (shotSpd < 19 && predY < 1.45) {
                  // Clean catch!
                  carrier = p;
                  holdTimer = 0.85;
                  setAction(p, 'hold', 0.85);
                } else {
                  // Dramatic fingertip parry wide!
                  ball.vx = dir * (6.5 + rand() * 5.0);
                  ball.vz = (Math.sign(ball.z || 1)) * (8.5 + rand() * 6.0);
                  ball.vy = 2.6 + rand() * 2.2;
                  controlLockTimer = 0.28;
                }
              }
              continue;
            }
          }
        }
        // Standard goalkeeper angle-narrowing set position
        const a = anchorFor(p);
        steerToward(p, a.x, a.z, p.maxSpeed * 0.9, dt);
        p.facingYaw = Math.atan2(ball.x - p.x, ball.z - p.z);
        continue;
      }

      const isPrimaryChaser = chasers[p.side][0] === p;
      const isSecondaryChaser = chasers[p.side][1] === p;
      const dBall = hypot(ball.x - p.x, ball.z - p.z);
      const defending = !carrier || carrier.side !== p.side;

      if (isPrimaryChaser && (defending || !carrier)) {
        // Primary defender hustles straight toward ball / goal-side jockey
        if (dBall < tac.pressDist || !carrier) {
          const goalSideX = carrier ? ball.x - dir * 1.15 : ball.x;
          steerToward(p, goalSideX, ball.z, p.maxSpeed * 0.96, dt);
          p.facingYaw = Math.atan2(ball.x - p.x, ball.z - p.z);

          // Standing or sliding tackle against opponent carrier!
          if (carrier && carrier.side !== p.side && p.tackleCd <= 0 && !carrier.isKeeper) {
            if (dBall < 1.32 && hypot(p.vx, p.vz) > 1.0) {
              p.tackleCd = 1.6;
              setAction(p, 'tackle', 0.48);
              if (rand() < 0.62) {
                carrier = p;
                lastTouchSide = p.side;
                p.controlCd = 0.15;
                setAction(p, 'control', 0.24);
              }
            } else if (dBall > 1.6 && dBall < 3.1 && hypot(p.vx, p.vz) > 4.8 && p.x * dir < -4 && rand() < 0.025) {
              // Dramatic turf-skimming slide tackle!
              p.tackleCd = 2.6;
              setAction(p, 'slide', 0.72);
              pendingEvents.justSlid = true;
              const ldx = ball.x - p.x, ldz = ball.z - p.z, ld = hypot(ldx, ldz) || 1;
              p.vx = (ldx / ld) * 8.6; p.vz = (ldz / ld) * 8.6;
              if (rand() < 0.56) {
                ball.vx = -dir * (6.5 + rand() * 4.5);
                ball.vz = (rand() - 0.5) * 9.0;
                ball.vy = 0.8;
                carrier = null;
                lastTouchSide = p.side;
                controlLockTimer = 0.22;
              }
            }
          }
        } else {
          const a = anchorFor(p);
          steerToward(p, a.x, a.z, p.maxSpeed * 0.82, dt);
          p.facingYaw = Math.atan2(ball.x - p.x, ball.z - p.z);
        }
      } else if (isSecondaryChaser && defending && dBall < 19) {
        // Cover defender holds goal-side lane behind primary presser
        const cx = clamp(ball.x - dir * 5.2, -HALF_L + 4, HALF_L - 4);
        const cz = ball.z * 0.8 + (p.slot % 2 === 0 ? -3.2 : 3.2);
        steerToward(p, cx, cz, p.maxSpeed * 0.84, dt);
        p.facingYaw = Math.atan2(ball.x - p.x, ball.z - p.z);
      } else {
        const a = anchorFor(p);
        steerToward(p, a.x, a.z, p.maxSpeed * (p.slot >= 8 ? 0.92 : 0.78), dt);
        p.facingYaw = hypot(p.vx, p.vz) > 2.8 ? Math.atan2(p.vx, p.vz) : Math.atan2(ball.x - p.x, ball.z - p.z);
      }

      // First-touch interception / receiving loose ball (momentum-preserving — ZERO step-back 3m!)
      if (!carrier && controlLockTimer <= 0 && p.controlCd <= 0 && dBall < 0.92 && ball.y < 1.95) {
        if (ball.y > 1.05 && hypot(ball.vx, ball.vz) > 6) {
          // Jumping header duel or volley!
          setAction(p, 'header', 0.52);
          if (p.x * dir > 32 && Math.abs(ball.z) < 12) {
            chooseShot(p);
          } else {
            kickBall(p, dir * 13.5, 1.8, (rand() - 0.5) * 8, 0, 'header', 0.45);
          }
        } else {
          carrier = p;
          lastTouchSide = p.side;
          setAction(p, 'control', 0.22);
          // Carry momentum forward subtly instead of freezing/backing up
          ball.vx = p.vx * 0.85;
          ball.vz = p.vz * 0.85;
          ball.vy = 0;
          ball.y = BALL_RADIUS;
        }
      }
    }

    // Soft shoulder-to-shoulder body collision separation (prevents player clumping/clipping)
    for (let i = 0; i < players.length; i++) {
      for (let j = i + 1; j < players.length; j++) {
        const a = players[i], b = players[j];
        const dx = b.x - a.x, dz = b.z - a.z;
        const d = hypot(dx, dz);
        if (d > 0.001 && d < 0.88) {
          const push = (0.88 - d) * 0.5;
          const nx = dx / d, nz = dz / d;
          a.x -= nx * push; a.z -= nz * push;
          b.x += nx * push; b.z += nz * push;
        }
      }
    }

    // Clamp players cleanly inside touchlines
    for (const p of players) {
      p.x = clamp(p.x, -HALF_L + 0.6, HALF_L - 0.6);
      p.z = clamp(p.z, -HALF_W + 0.6, HALF_W - 0.6);
    }

    // Referee runs dynamically around midfield keeping sightline clear
    const rx = clamp(ball.x * 0.72 - 7, -42, 42);
    const rz = clamp(ball.z * 0.55 - 9, -28, 28);
    steerToward(referee, rx, rz, 6.2, dt);
    referee.facingYaw = Math.atan2(ball.x - referee.x, ball.z - referee.z);
  }

  function snapshot() {
    const focus = (phase === 'goal' && scorerPlayer)
      ? scorerPlayer
      : carrier
        || players
            .filter(p => p.side === lastTouchSide && !p.isKeeper)
            .sort((a, b) => hypot(a.x - ball.x, a.z - ball.z) - hypot(b.x - ball.x, b.z - ball.z))[0]
        || players[9];
    if (focus) focus.isActive = true;
    return {
      mode: 'realtime',
      phase,
      clockSec,
      score: [...score],
      teamCodes: ['HGC', 'JNL'],
      teamNames: ['海港城', '江南联'],
      homeFormation,
      homeTactic,
      label: phase === 'goal' ? '破门庆祝' : phase === 'corner' ? '角球' : phase === 'throw_in' ? '界外球' : phase === 'goal_kick' ? '门球' : '60fps 实时',
      ball: { x: ball.x, y: ball.y, z: ball.z, vx: ball.vx, vy: ball.vy, vz: ball.vz },
      players: players.map(p => ({
        key: p.key, side: p.side, num: p.num, name: p.name, role: p.role,
        isKeeper: p.isKeeper, isRef: false, seed: p.seed,
        x: p.x, y: p.y, z: p.z, vx: p.vx, vz: p.vz, ax: p.ax, az: p.az,
        facingYaw: p.facingYaw, stamina: p.stamina,
        isCarrier: p === carrier, isActive: p === focus,
        actionKind: p.actionKind,
        actionPhase: p.actionDur > 0 ? clamp(p.actionTimer / p.actionDur, 0, 1) : 0,
        actionId: p.actionId,
        diveDir: p.diveDir,
        diveHeight: p.diveHeight,
      })),
      referee: {
        key: 'ref', side: -1, num: 0, name: '主裁判', role: '裁判',
        isKeeper: false, isRef: true, seed: 99,
        x: referee.x, y: 0, z: referee.z, vx: referee.vx, vz: referee.vz, ax: referee.ax, az: referee.az,
        facingYaw: referee.facingYaw, stamina: 1,
        isCarrier: false, isActive: false, actionKind: '', actionPhase: 0, actionId: 0, diveDir: 0, diveHeight: 0,
      },
      activePlayer: focus ? {
        key: focus.key, side: focus.side, num: focus.num, name: focus.name,
        role: focus.role, stamina: focus.stamina,
      } : null,
      events: pendingEvents,
    };
  }

  function step(dt) {
    clearEvents();
    const safeDt = clamp(dt || FIXED_DT, 0, 0.08);
    accumulator += safeDt;
    let steps = 0;
    while (accumulator >= FIXED_DT && steps < 6) {
      stepFixed(FIXED_DT);
      accumulator -= FIXED_DT;
      steps++;
    }
    return snapshot();
  }

  return {
    getRosterMeta: () => [0, 1].map(side => players.filter(p => p.side === side).map(p => ({
      key: p.key, side: p.side, num: p.num, name: p.name, role: p.role, isKeeper: p.isKeeper, seed: p.seed,
    }))),
    step,
    restart,
    triggerBoxAttack,
    setHomeFormation: key => { if (FORMATIONS[key]) { homeFormation = key; return true; } return false; },
    setHomeTactic: key => { if (TACTICS[key]) { homeTactic = key; return true; } return false; },
    getConfig: () => ({ homeFormation, homeTactic, awayFormation, awayTactic }),
    getScore: () => [...score],
    getPhase: () => phase,
    getTick: () => matchTick,
  };
}
