const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const lerp = (a, b, t) => a + (b - a) * t;
const normAngle = a => {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
};
const damp = (cur, target, rate, dt) => lerp(cur, target, 1 - Math.exp(-rate * dt));

export const ACTION_LIST = [
  'dribble', 'pass', 'shoot', 'control', 'header', 'tackle',
  'slide', 'feint', 'gk_dive', 'hold', 'throw_in', 'celebrate', 'fatigue',
];

// Right-handed 19-bone rig convention (+Z forward, +X player left, -X player right):
// - arm/thigh Rx < 0 swings forward (+Z); Rx > 0 swings backward (-Z)
// - forearm Rx <= 0 bends elbow forward; shin Rx >= 0 bends knee backward
// - upperArmL/thighL Rz > 0 abducts outward (+X); upperArmR/thighR Rz < 0 abducts outward (-X)
// - spine/chest Rx > 0 leans trunk forward (+Z)
function zeroPose() {
  return {
    hipsY: 0.94, hipsX: 0, hipsZ: 0,
    hipsRx: 0, hipsRy: 0, hipsRz: 0,
    spineRx: 0.04, spineRy: 0, spineRz: 0,
    chestRx: 0.02, chestRy: 0, chestRz: 0,
    neckRx: 0, neckRy: 0,
    shLRz: 0, armLRx: 0.04, armLRz: 0.14, foreLRx: -0.22,
    shRRz: 0, armRRx: 0.04, armRRz: -0.14, foreRRx: -0.22,
    thighLRx: 0, thighLRz: 0.05, shinLRx: 0.08, footLRx: 0,
    thighRRx: 0, thighRRz: -0.05, shinRRx: 0.08, footRRx: 0,
  };
}

export function createPlayerAnimState(seed = 1) {
  return {
    initialized: false,
    prevX: 0,
    prevZ: 0,
    vx: 0,
    vz: 0,
    ax: 0,
    az: 0,
    speed: 0,
    yaw: 0,
    turnRate: 0,
    braking: 0,
    stridePhase: (seed * 1.37) % (Math.PI * 2),
    turfSpawnedForAction: '',
    cur: zeroPose(),
    locomotionState: 'idle',
  };
}

function blendPose(target, src, weight) {
  if (weight <= 0.001) return;
  for (const k of Object.keys(target)) {
    target[k] = lerp(target[k], src[k], weight);
  }
}

export function computeTargetPose(state, snap, ballWorld, clock) {
  const speed = state.speed;
  const phase = state.stridePhase;
  const s = Math.sin(phase);
  const c = Math.cos(phase);
  const sinY = Math.sin(state.yaw);
  const cosY = Math.cos(state.yaw);
  const vFwd = state.vx * sinY + state.vz * cosY;
  const vLat = state.vx * cosY - state.vz * sinY;
  const isKeeper = Boolean(snap.isKeeper);

  const base = zeroPose();
  const breath = Math.sin(clock * 2.3 + state.stridePhase * 0.15) * 0.012;

  // 1. IDLE / READY STANCE (GK low athletic crouch)
  const idle = zeroPose();
  idle.hipsY = isKeeper ? 0.84 + breath * 0.5 : 0.925 + breath * 0.45;
  idle.spineRx = isKeeper ? 0.24 : 0.05;
  idle.chestRx = isKeeper ? 0.12 : 0.03;
  idle.armLRx = isKeeper ? -0.52 : 0.06;
  idle.armLRz = isKeeper ? 0.34 : 0.14;
  idle.foreLRx = isKeeper ? -0.92 : -0.26;
  idle.armRRx = isKeeper ? -0.52 : 0.06;
  idle.armRRz = isKeeper ? -0.34 : -0.14;
  idle.foreRRx = isKeeper ? -0.92 : -0.26;
  idle.thighLRx = isKeeper ? -0.38 : -0.06;
  idle.thighLRz = isKeeper ? 0.18 : 0.06;
  idle.shinLRx = isKeeper ? 0.68 : 0.14;
  idle.footLRx = isKeeper ? -0.24 : -0.04;
  idle.thighRRx = isKeeper ? -0.38 : -0.04;
  idle.thighRRz = isKeeper ? -0.18 : -0.06;
  idle.shinRRx = isKeeper ? 0.68 : 0.12;
  idle.footRRx = isKeeper ? -0.24 : -0.04;

  // 2. DEFENSIVE JOCKEY / CRAB-STEP (moving sideways/backward while facing ball)
  const isJockey = speed > 0.45 && speed < 5.3 && (Math.abs(vLat) > Math.abs(vFwd) * 0.72 || vFwd < -0.5);
  const jockey = zeroPose();
  jockey.hipsY = 0.82 + Math.abs(s) * 0.04;
  jockey.spineRx = 0.28;
  jockey.chestRx = 0.12;
  jockey.armLRz = 0.42 + s * 0.08;
  jockey.armRRz = -0.42 - s * 0.08;
  jockey.foreLRx = -0.88;
  jockey.foreRRx = -0.88;
  jockey.thighLRx = -0.36 + s * 0.28;
  jockey.thighLRz = 0.2 + c * 0.12;
  jockey.shinLRx = 0.68 + Math.max(0, c) * 0.26;
  jockey.footLRx = -0.24;
  jockey.thighRRx = -0.36 - s * 0.28;
  jockey.thighRRz = -0.2 + c * 0.12;
  jockey.shinRRx = 0.68 + Math.max(0, -c) * 0.26;
  jockey.footRRx = -0.24;

  // 3. JOG -> SPRINT CONTINUOUS BIOMECHANICAL GAIT
  const runAmt = clamp((speed - 0.3) / 2.3, 0, 1);
  const sprintAmt = clamp((speed - 4.0) / 3.8, 0, 1);
  const strideAmp = lerp(0.48, 0.96, sprintAmt);
  const leanFwd = lerp(0.14, 0.36, sprintAmt);

  const run = zeroPose();
  // Double-frequency vertical bounce + pelvis-chest counter-rotation + centripetal turn banking
  run.hipsY = lerp(0.905, 0.875, sprintAmt) + Math.abs(c) * lerp(0.05, 0.085, sprintAmt);
  run.hipsRy = s * lerp(0.12, 0.22, sprintAmt);
  run.hipsRz = -s * 0.05;
  run.spineRx = leanFwd * 0.62;
  run.spineRy = -s * lerp(0.14, 0.22, sprintAmt);
  run.chestRx = leanFwd * 0.38;
  run.chestRy = -s * lerp(0.14, 0.24, sprintAmt);

  const bank = clamp(-state.turnRate * 0.085, -0.24, 0.24);
  run.spineRz = bank;
  run.hipsRz += bank * 0.55;

  // Athletic opposite-phase 90-degree arm pump
  const armAmp = lerp(0.46, 0.94, sprintAmt);
  run.armLRx = s * armAmp;
  run.armLRz = lerp(0.16, 0.24, sprintAmt);
  run.foreLRx = lerp(-0.92, -1.42, sprintAmt) + s * 0.2;
  run.armRRx = -s * armAmp;
  run.armRRz = -lerp(0.16, 0.24, sprintAmt);
  run.foreRRx = lerp(-0.92, -1.42, sprintAmt) - s * 0.2;

  // Asymmetric stance/swing leg cycle (high forward knee drive, rear heel flick, planted foot)
  const lSwing = -s;
  const rSwing = s;
  run.thighLRx = lSwing * strideAmp;
  run.shinLRx = lSwing < 0
    ? 0.22 + clamp(-c, 0, 1) * lerp(0.88, 1.32, sprintAmt)
    : 0.14 + Math.max(0, c) * lerp(0.55, 0.84, sprintAmt);
  run.footLRx = lSwing < 0 ? 0.24 : -0.16;

  run.thighRRx = rSwing * strideAmp;
  run.shinRRx = rSwing < 0
    ? 0.22 + clamp(c, 0, 1) * lerp(0.88, 1.32, sprintAmt)
    : 0.14 + Math.max(0, -c) * lerp(0.55, 0.84, sprintAmt);
  run.footRRx = rSwing < 0 ? 0.24 : -0.16;

  blendPose(base, idle, 1);
  if (isJockey) {
    state.locomotionState = 'jockey';
    blendPose(base, jockey, clamp(speed / 1.9, 0.38, 1));
  } else if (runAmt > 0.02) {
    state.locomotionState = sprintAmt > 0.45 ? 'sprint' : 'jog';
    blendPose(base, run, runAmt);
  } else {
    state.locomotionState = 'idle';
  }

  // Deceleration braking posture (lower center, upright brace when stopping fast to cushion a pass!)
  if (state.braking > 0.12 && !isKeeper) {
    const br = { ...base };
    br.hipsY = Math.min(br.hipsY, 0.84);
    br.spineRx = -0.06;
    br.chestRx = -0.04;
    br.armLRz = 0.44;
    br.armRRz = -0.44;
    br.thighLRx = -0.42;
    br.shinLRx = 0.65;
    br.thighRRx = 0.12;
    br.shinRRx = 0.45;
    blendPose(base, br, clamp(state.braking * 0.7, 0, 0.65));
  }

  // Subtle low-stamina fatigue when slow
  const act = snap.actionKind || '';
  const q = clamp(snap.actionPhase ?? 0.5, 0, 1);
  if ((act === 'fatigue' || ((snap.stamina ?? 1) < 0.28 && speed < 2.2)) && !isKeeper && act !== 'celebrate') {
    const fp = { ...base };
    fp.hipsY = 0.88 + Math.sin(clock * 4.5) * 0.015;
    fp.spineRx = 0.42;
    fp.chestRx = 0.2;
    fp.armLRx = 0.36; fp.armLRz = 0.24; fp.foreLRx = -0.5;
    fp.armRRx = 0.36; fp.armRRz = -0.24; fp.foreRRx = -0.5;
    fp.shinLRx = 0.26; fp.shinRRx = 0.26;
    blendPose(base, fp, act === 'fatigue' ? 0.85 : 0.42);
  }

  // 12+ LAYERED FOOTBALL ACTION OVERLAYS
  if (act === 'dribble') {
    const dp = { ...base };
    dp.hipsY = Math.min(dp.hipsY, 0.885);
    dp.spineRx = Math.max(dp.spineRx, 0.22);
    dp.armLRz = 0.36;
    dp.armRRz = -0.36;
    dp.foreLRx = -0.82;
    dp.foreRRx = -0.82;
    // Rhythmic close-control inside-foot taps
    const tap = Math.sin(clock * 11.5);
    if (tap > 0.35) {
      dp.thighRRx = lerp(dp.thighRRx, -0.52, 0.45);
      dp.shinRRx = 0.62;
      dp.footRRx = -0.18;
    }
    blendPose(base, dp, 0.55);
  } else if (act === 'pass') {
    const w = Math.sin(q * Math.PI);
    const swing = q < 0.36 ? lerp(0, 0.68, q / 0.36) : q < 0.66 ? lerp(0.68, -0.96, (q - 0.36) / 0.3) : lerp(-0.96, 0, (q - 0.66) / 0.34);
    const p = { ...base };
    p.hipsY = 0.87;
    p.spineRx = 0.14;
    p.chestRy = -swing * 0.35;
    p.armLRx = -0.32; p.armLRz = 0.58; p.foreLRx = -0.62;
    p.armRRx = 0.28; p.armRRz = -0.44; p.foreRRx = -0.5;
    p.thighLRx = -0.18; p.shinLRx = 0.38;
    p.thighRRx = swing; p.thighRRz = -0.22; p.shinRRx = swing > 0 ? 0.72 : 0.16; p.footRRx = -0.2;
    blendPose(base, p, clamp(w * 1.15, 0, 1));
  } else if (act === 'shoot') {
    const swing = q < 0.34 ? lerp(0, 1.08, q / 0.34) : q < 0.58 ? lerp(1.08, -1.28, (q - 0.34) / 0.24) : lerp(-1.28, -0.1, (q - 0.58) / 0.42);
    const p = { ...base };
    p.hipsY = q < 0.34 ? 0.85 : 0.90;
    p.hipsRy = q < 0.34 ? 0.28 : -0.34;
    p.spineRx = q < 0.48 ? -0.05 : 0.34;
    p.spineRz = 0.2; // lean away from kicking right leg for authentic FIFA strike form!
    p.chestRy = -p.hipsRy * 1.25;
    p.armLRx = -0.44; p.armLRz = 0.88; p.foreLRx = -0.52;
    p.armRRx = 0.5; p.armRRz = -0.6; p.foreRRx = -0.68;
    p.thighLRx = -0.22; p.shinLRx = 0.42;
    p.thighRRx = swing;
    p.shinRRx = q < 0.42 ? 1.48 : 0.16;
    p.footRRx = 0.42;
    blendPose(base, p, 0.94);
  } else if (act === 'control') {
    // Soft first-touch cushioning (absorbs ball velocity cleanly without backing up!)
    const w = Math.sin(q * Math.PI);
    const p = { ...base };
    p.hipsY = 0.85;
    p.spineRx = 0.18;
    p.armLRz = 0.46; p.armRRz = -0.46;
    p.thighRRx = -0.68 * w; p.shinRRx = 0.92 * w; p.thighRRz = -0.16;
    p.shinLRx = 0.44;
    blendPose(base, p, 0.84);
  } else if (act === 'header') {
    const air = Math.sin(q * Math.PI);
    const p = { ...base };
    p.hipsY = 0.94 + air * 0.68;
    p.spineRx = q < 0.42 ? -0.26 : 0.38;
    p.chestRx = q < 0.42 ? -0.18 : 0.32;
    p.armLRx = -0.2; p.armLRz = 0.95; p.foreLRx = -0.5;
    p.armRRx = -0.2; p.armRRz = -0.95; p.foreRRx = -0.5;
    p.thighLRx = 0.24; p.shinLRx = 0.88;
    p.thighRRx = 0.36; p.shinRRx = 0.72;
    blendPose(base, p, 0.95);
  } else if (act === 'tackle') {
    const w = Math.sin(q * Math.PI);
    const p = { ...base };
    p.hipsY = 0.74;
    p.spineRx = 0.38;
    p.thighRRx = -1.04 * w; p.shinRRx = 0.2;
    p.thighLRx = 0.44 * w; p.shinLRx = 0.92;
    p.armLRz = 0.54; p.armRRz = -0.54;
    blendPose(base, p, 0.9);
  } else if (act === 'slide') {
    const p = { ...base };
    const env = q < 0.8 ? Math.min(1, q / 0.18) : (1 - q) / 0.2;
    p.hipsY = lerp(0.84, 0.25, env);
    p.hipsRx = lerp(0, -1.06, env);
    p.hipsRz = lerp(0, -0.3, env);
    p.spineRx = lerp(0.1, 0.42, env);
    p.armLRx = 0.22; p.armLRz = 0.95; p.foreLRx = -0.35;
    p.armRRx = -0.38; p.armRRz = -0.68; p.foreRRx = -0.55;
    p.thighRRx = -0.22; p.shinRRx = 0.12; p.footRRx = 0.35;
    p.thighLRx = -0.82; p.thighLRz = 0.48; p.shinLRx = 1.62;
    blendPose(base, p, clamp(env, 0, 1));
  } else if (act === 'feint') {
    const sw = Math.sin(q * Math.PI * 2);
    const p = { ...base };
    p.hipsY = 0.83;
    p.hipsX = sw * 0.14;
    p.spineRz = sw * 0.26;
    p.spineRx = 0.24;
    p.armLRz = 0.48; p.armRRz = -0.48;
    p.thighLRz = 0.22; p.shinLRx = 0.5;
    p.thighRRz = -0.22; p.shinRRx = 0.5;
    blendPose(base, p, 0.85);
  } else if (act === 'gk_dive') {
    const dir = snap.diveDir >= 0 ? 1 : -1;
    const air = Math.sin(clamp(q * 1.1, 0, 1) * Math.PI);
    const dive = Math.min(1, q / 0.2);
    const p = { ...base };
    p.hipsY = 0.34 + air * clamp((snap.diveHeight ?? 1.0) * 0.62, 0.15, 0.92);
    p.hipsRz = dir * lerp(0, 1.38, dive);
    p.hipsX = -dir * air * 0.32;
    p.spineRx = 0.14;
    p.armLRx = -1.72; p.armLRz = 0.24; p.foreLRx = -0.14;
    p.armRRx = -1.72; p.armRRz = -0.24; p.foreRRx = -0.14;
    p.thighLRx = 0.22; p.shinLRx = 0.52;
    p.thighRRx = -0.12; p.shinRRx = 0.28;
    blendPose(base, p, 0.96);
  } else if (act === 'hold') {
    const p = { ...base };
    p.hipsY = 0.91;
    p.spineRx = 0.14;
    p.armLRx = -0.78; p.armLRz = -0.14; p.foreLRx = -1.15;
    p.armRRx = -0.78; p.armRRz = 0.14; p.foreRRx = -1.15;
    blendPose(base, p, 0.9);
  } else if (act === 'throw_in') {
    const launch = q < 0.45 ? -q / 0.45 : lerp(-1, 0.8, (q - 0.45) / 0.55);
    const p = { ...base };
    p.spineRx = launch * 0.35;
    p.armLRx = -2.4 + launch * 1.4; p.armLRz = 0.2; p.foreLRx = -0.65;
    p.armRRx = -2.4 + launch * 1.4; p.armRRz = -0.2; p.foreRRx = -0.65;
    p.thighRRx = 0.36; p.shinRRx = 0.22;
    blendPose(base, p, 0.94);
  } else if (act === 'celebrate') {
    const hop = Math.abs(Math.sin(clock * 8.2 + state.stridePhase * 0.2));
    const p = { ...base };
    p.hipsY = 0.94 + hop * 0.16;
    p.spineRx = -0.12;
    p.armLRx = -0.28; p.armLRz = 1.28; p.foreLRx = -0.22;
    p.armRRx = -0.28; p.armRRz = -1.28; p.foreRRx = -0.22;
    p.thighLRx = -0.28 * hop; p.shinLRx = 0.48 * hop;
    p.thighRRx = 0.28 * hop; p.shinRRx = 0.32 * hop;
    blendPose(base, p, 0.88);
  }

  // Independent anatomical head look-at toward live ball
  if (ballWorld) {
    const dx = ballWorld.x - snap.x;
    const dz = ballWorld.z - snap.z;
    const targetYaw = Math.atan2(dx, dz);
    const relYaw = clamp(normAngle(targetYaw - state.yaw), -0.9, 0.9);
    const dist2 = Math.hypot(dx, dz);
    const relPitch = clamp(-Math.atan2((ballWorld.y || 0.115) - 1.62, Math.max(0.8, dist2)), -0.44, 0.48);
    base.neckRy = relYaw;
    base.neckRx = relPitch;
  }

  return base;
}

export function updatePlayerAnimation(rig, state, snap, ballWorld, dt, clock, onTurfSpray = null) {
  const safeDt = clamp(dt || 0.016, 0.001, 0.05);
  if (!state.initialized) {
    state.initialized = true;
    state.prevX = snap.x;
    state.prevZ = snap.z;
    state.vx = snap.vx || 0;
    state.vz = snap.vz || 0;
    state.yaw = snap.facingYaw ?? 0;
  }

  const dx = snap.x - state.prevX;
  const dz = snap.z - state.prevZ;
  const stepDist = Math.hypot(dx, dz);
  state.prevX = snap.x;
  state.prevZ = snap.z;

  if (stepDist > 4.5) {
    // Teleport guard (kickoff / box-attack reset)
    state.vx = snap.vx || 0;
    state.vz = snap.vz || 0;
    state.ax = 0;
    state.az = 0;
    state.speed = Math.hypot(state.vx, state.vz);
    state.braking = 0;
  } else {
    const rawVx = Number.isFinite(snap.vx) ? snap.vx : dx / safeDt;
    const rawVz = Number.isFinite(snap.vz) ? snap.vz : dz / safeDt;
    const prevVx = state.vx;
    const prevVz = state.vz;
    state.vx = damp(state.vx, rawVx, 18, safeDt);
    state.vz = damp(state.vz, rawVz, 18, safeDt);
    state.ax = Number.isFinite(snap.ax) ? snap.ax : (state.vx - prevVx) / safeDt;
    state.az = Number.isFinite(snap.az) ? snap.az : (state.vz - prevVz) / safeDt;
    state.speed = Math.hypot(state.vx, state.vz);

    // Compute longitudinal braking intensity for authentic stop/cushion lean
    const sinY = Math.sin(state.yaw);
    const cosY = Math.cos(state.yaw);
    const vFwd = state.vx * sinY + state.vz * cosY;
    const aFwd = state.ax * sinY + state.az * cosY;
    const targetBrake = (vFwd > 1.8 && aFwd < -4.2) ? clamp((-aFwd - 4.2) / 10, 0, 1) : 0;
    state.braking = damp(state.braking, targetBrake, 12, safeDt);
  }

  // Smooth rotational inertia
  const desiredYaw = Number.isFinite(snap.overrideYaw)
    ? snap.overrideYaw
    : (state.speed > 1.6 && !snap.isKeeper && snap.actionKind !== 'gk_dive')
      ? Math.atan2(state.vx, state.vz)
      : (snap.facingYaw ?? state.yaw);
  const deltaYaw = normAngle(desiredYaw - state.yaw);
  const stepYaw = clamp(deltaYaw, -10.0 * safeDt, 10.0 * safeDt);
  state.turnRate = damp(state.turnRate, stepYaw / safeDt, 10, safeDt);
  state.yaw = normAngle(state.yaw + stepYaw);

  // Velocity-locked stride cycle (ZERO foot-sliding!)
  const strideLen = lerp(1.16, 2.34, clamp((state.speed - 1.4) / 6.5, 0, 1));
  if (state.speed > 0.25) {
    state.stridePhase = (state.stridePhase + (state.speed / strideLen) * Math.PI * 2 * safeDt) % (Math.PI * 2);
  }

  // Turf spray particles on slide tackles and thunderous strikes
  const actionKey = `${snap.actionKind || ''}:${Math.floor(snap.actionId ?? 0)}`;
  if (onTurfSpray && state.turfSpawnedForAction !== actionKey) {
    if (snap.actionKind === 'slide' && (snap.actionPhase ?? 0) >= 0.1) {
      state.turfSpawnedForAction = actionKey;
      onTurfSpray(snap.x, snap.z, state.vx, state.vz, 22);
    } else if (snap.actionKind === 'shoot' && (snap.actionPhase ?? 0) >= 0.38) {
      state.turfSpawnedForAction = actionKey;
      onTurfSpray(snap.x, snap.z, state.vx * 0.4, state.vz * 0.4, 9);
    }
  }

  const target = computeTargetPose(state, snap, ballWorld, clock);
  const blendRate = ['slide', 'gk_dive', 'shoot', 'header'].includes(snap.actionKind) ? 19 : 13.5;
  for (const k of Object.keys(state.cur)) {
    const val = damp(state.cur[k], target[k], blendRate, safeDt);
    state.cur[k] = Number.isFinite(val) ? val : 0;
  }

  // Apply directly to the 19 THREE.Bones of the seamless SkinnedMesh!
  const b = rig.bones;
  const p = state.cur;
  rig.root.position.set(snap.x, snap.y || 0, snap.z);
  rig.root.rotation.y = state.yaw;

  b.hips.position.set(p.hipsX, p.hipsY, p.hipsZ);
  b.hips.rotation.set(p.hipsRx, p.hipsRy, p.hipsRz);
  b.spine.rotation.set(p.spineRx, p.spineRy, p.spineRz);
  b.chest.rotation.set(p.chestRx, p.chestRy, p.chestRz);
  b.neck.rotation.set(p.neckRx, p.neckRy, 0);

  b.shoulderL.rotation.z = p.shLRz;
  b.upperArmL.rotation.set(p.armLRx, 0, p.armLRz);
  b.forearmL.rotation.x = p.foreLRx;

  b.shoulderR.rotation.z = p.shRRz;
  b.upperArmR.rotation.set(p.armRRx, 0, p.armRRz);
  b.forearmR.rotation.x = p.foreRRx;

  b.thighL.rotation.set(p.thighLRx, 0, p.thighLRz);
  b.shinL.rotation.x = p.shinLRx;
  b.footL.rotation.x = p.footLRx;

  b.thighR.rotation.set(p.thighRRx, 0, p.thighRRz);
  b.shinR.rotation.x = p.shinRRx;
  b.footR.rotation.x = p.footRRx;

  // Ground contact shadow adapts naturally to jump/dive/slide
  const lift = Math.max(0, (snap.y || 0) + Math.max(0, p.hipsY - 0.92));
  const shScale = clamp(1 - lift * 0.28, 0.55, 1.35);
  const wide = snap.actionKind === 'slide' || snap.actionKind === 'gk_dive';
  rig.contactShadow.scale.set(wide ? 1.55 : shScale, wide ? 1.25 : shScale, 1);
  rig.contactShadow.material.opacity = clamp(0.95 - lift * 0.42, 0.26, 0.95);

  rig.indicator.visible = Boolean(snap.isCarrier || snap.isActive);
  if (rig.indicator.visible) {
    rig.indicator.position.y = 2.22 + Math.sin(clock * 6.5) * 0.05;
    rig.indicator.rotation.y = clock * 1.4;
  }
}
