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
  'slide', 'feint', 'gk_dive', 'throw_in', 'celebrate', 'fatigue',
];

function zeroPose() {
  return {
    pelvisY: 0.96, pelvisZ: 0, pelvisX: 0,
    pelvisRx: 0, pelvisRy: 0, pelvisRz: 0,
    spineRx: 0, spineRy: 0, spineRz: 0,
    chestRx: 0, chestRy: 0, chestRz: 0,
    neckRy: 0, neckRx: 0,
    armLRx: 0.08, armLRz: 0.14, elbowLRx: -0.25,
    armRRx: 0.08, armRRz: -0.14, elbowRRx: -0.25,
    thighLRx: 0, thighLRz: 0.04, kneeLRx: 0.06, ankleLRx: 0,
    thighRRx: 0, thighRRz: -0.04, kneeRRx: 0.06, ankleRRx: 0,
  };
}

export function createPlayerAnimState(seed = 1) {
  return {
    initialized: false,
    prevX: 0,
    prevZ: 0,
    vx: 0,
    vz: 0,
    speed: 0,
    yaw: 0,
    turnRate: 0,
    stridePhase: (seed * 1.37) % (Math.PI * 2),
    prevAction: null,
    turfSpawnedForAction: '',
    cur: zeroPose(),
    locomotionState: 'idle',
  };
}

function addPose(target, src, weight) {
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
  const s2 = Math.sin(phase * 2);

  // Decompose velocity into player's local frame (+Z forward, +X left/right)
  const sinY = Math.sin(state.yaw);
  const cosY = Math.cos(state.yaw);
  const vFwd = state.vx * sinY + state.vz * cosY;
  const vLat = state.vx * cosY - state.vz * sinY;
  const isKeeper = Boolean(snap.isKeeper);

  // Base locomotion pose (4-state blend: idle / jockey / jog / sprint)
  const base = zeroPose();
  const breath = Math.sin(clock * 2.2 + state.stridePhase * 0.1) * 0.014;

  // Idle ready stance (GK lower athletic crouch)
  const idle = zeroPose();
  idle.pelvisY = isKeeper ? 0.87 + breath * 0.6 : 0.94 + breath * 0.5;
  idle.spineRx = isKeeper ? 0.24 : 0.06;
  idle.chestRx = isKeeper ? 0.12 : 0.03;
  idle.armLRx = isKeeper ? -0.58 : 0.08;
  idle.armLRz = isKeeper ? 0.34 : 0.16;
  idle.elbowLRx = isKeeper ? -0.92 : -0.32;
  idle.armRRx = isKeeper ? -0.58 : 0.08;
  idle.armRRz = isKeeper ? -0.34 : -0.16;
  idle.elbowRRx = isKeeper ? -0.92 : -0.32;
  idle.thighLRx = isKeeper ? -0.38 : -0.08;
  idle.thighLRz = isKeeper ? 0.2 : 0.06;
  idle.kneeLRx = isKeeper ? 0.68 : 0.16;
  idle.ankleLRx = isKeeper ? -0.25 : -0.06;
  idle.thighRRx = isKeeper ? -0.38 : -0.05;
  idle.thighRRz = isKeeper ? -0.2 : -0.06;
  idle.kneeRRx = isKeeper ? 0.68 : 0.14;
  idle.ankleRRx = isKeeper ? -0.25 : -0.06;

  // Defensive jockey / side-shuffle when moving sideways or backward while facing ball
  const isJockey = speed > 0.45 && speed < 5.2 && (Math.abs(vLat) > Math.abs(vFwd) * 0.72 || vFwd < -0.5);
  const jockey = zeroPose();
  jockey.pelvisY = 0.84 + Math.abs(s) * 0.045;
  jockey.spineRx = 0.26;
  jockey.chestRx = 0.12;
  jockey.armLRz = 0.42 + s * 0.08;
  jockey.armRRz = -0.42 - s * 0.08;
  jockey.elbowLRx = -0.95;
  jockey.elbowRRx = -0.95;
  jockey.thighLRx = -0.34 + s * 0.28;
  jockey.thighLRz = 0.22 + c * 0.14;
  jockey.kneeLRx = 0.68 + Math.max(0, c) * 0.28;
  jockey.ankleLRx = -0.28;
  jockey.thighRRx = -0.34 - s * 0.28;
  jockey.thighRRz = -0.22 + c * 0.14;
  jockey.kneeRRx = 0.68 + Math.max(0, -c) * 0.28;
  jockey.ankleRRx = -0.28;

  // Jog -> Sprint continuous blend
  const runAmt = clamp((speed - 0.35) / 2.6, 0, 1);
  const sprintAmt = clamp((speed - 4.2) / 3.8, 0, 1);
  const strideAmp = lerp(0.55, 1.02, sprintAmt);
  const leanFwd = lerp(0.14, 0.38, sprintAmt);

  const run = zeroPose();
  run.pelvisY = lerp(0.92, 0.89, sprintAmt) + Math.abs(c) * lerp(0.055, 0.095, sprintAmt);
  run.pelvisRy = s * lerp(0.12, 0.2, sprintAmt);
  run.pelvisRz = -s * 0.055;
  run.spineRx = leanFwd * 0.65;
  run.spineRy = -s * lerp(0.14, 0.22, sprintAmt);
  run.chestRx = leanFwd * 0.38;
  run.chestRy = -s * lerp(0.12, 0.22, sprintAmt);
  // Bank into turns cleanly
  const bank = clamp(state.turnRate * 0.09, -0.22, 0.22);
  run.spineRz = bank;
  run.pelvisRz += bank * 0.5;

  // Opposite-phase athletic 90° arm pump
  const armAmp = lerp(0.52, 0.96, sprintAmt);
  run.armLRx = s * armAmp;
  run.armLRz = lerp(0.18, 0.24, sprintAmt);
  run.elbowLRx = lerp(-0.95, -1.42, sprintAmt) + s * 0.2;
  run.armRRx = -s * armAmp;
  run.armRRz = -lerp(0.18, 0.24, sprintAmt);
  run.elbowRRx = lerp(-0.95, -1.42, sprintAmt) - s * 0.2;

  // Asymmetric stance/swing gait (high knee drive forward, heel kick behind)
  const lSwing = -s;
  const rSwing = s;
  run.thighLRx = lSwing * strideAmp;
  run.kneeLRx = lSwing < 0
    ? 0.25 + clamp(-c, 0, 1) * lerp(0.95, 1.38, sprintAmt)
    : 0.16 + Math.max(0, c) * lerp(0.55, 0.82, sprintAmt);
  run.ankleLRx = lSwing < 0 ? 0.28 : -0.18;

  run.thighRRx = rSwing * strideAmp;
  run.kneeRRx = rSwing < 0
    ? 0.25 + clamp(c, 0, 1) * lerp(0.95, 1.38, sprintAmt)
    : 0.16 + Math.max(0, -c) * lerp(0.55, 0.82, sprintAmt);
  run.ankleRRx = rSwing < 0 ? 0.28 : -0.18;

  // Blend locomotion layers
  addPose(base, idle, 1);
  if (isJockey) {
    state.locomotionState = 'jockey';
    addPose(base, jockey, clamp(speed / 2.0, 0.35, 1));
  } else if (runAmt > 0.02) {
    state.locomotionState = sprintAmt > 0.45 ? 'sprint' : 'jog';
    addPose(base, run, runAmt);
  } else {
    state.locomotionState = 'idle';
  }

  // Subtle low-stamina fatigue posture when idle/jogging slow
  const act = snap.actionKind || '';
  const q = clamp(snap.actionPhase ?? 0.5, 0, 1);
  if ((act === 'fatigue' || ((snap.stamina ?? 1) < 0.26 && speed < 2.2)) && !isKeeper && act !== 'celebrate') {
    const fPose = { ...base };
    fPose.pelvisY = 0.89 + s2 * 0.015;
    fPose.spineRx = 0.44;
    fPose.chestRx = 0.22;
    fPose.armLRx = 0.42;
    fPose.armRRx = 0.42;
    fPose.elbowLRx = -0.35;
    fPose.elbowRRx = -0.35;
    fPose.kneeLRx = 0.28;
    fPose.kneeRRx = 0.28;
    addPose(base, fPose, act === 'fatigue' ? 0.85 : 0.45);
  }

  // 12 Football Action Overlays
  if (act === 'dribble') {
    const dp = { ...base };
    dp.spineRx = Math.max(dp.spineRx, 0.22);
    dp.armLRz = 0.36;
    dp.armRRz = -0.36;
    dp.elbowLRx = -0.78;
    dp.elbowRRx = -0.78;
    dp.thighRRx = -0.45 + Math.sin(clock * 11) * 0.22;
    dp.kneeRRx = 0.58;
    addPose(base, dp, 0.55);
  } else if (act === 'pass') {
    // Planted left leg, crisp open-hip inside-foot right pass swing
    const w = Math.sin(q * Math.PI);
    const swing = q < 0.38 ? lerp(0, 0.65, q / 0.38) : q < 0.68 ? lerp(0.65, -0.95, (q - 0.38) / 0.3) : lerp(-0.95, 0, (q - 0.68) / 0.32);
    const p = { ...base };
    p.pelvisY = 0.88;
    p.spineRx = 0.14;
    p.chestRy = -swing * 0.35;
    p.armLRx = -0.35; p.armLRz = 0.55; p.elbowLRx = -0.6;
    p.armRRx = 0.3; p.armRRz = -0.45; p.elbowRRx = -0.5;
    p.thighLRx = -0.18; p.kneeLRx = 0.38;
    p.thighRRx = swing; p.thighRRz = -0.22; p.kneeRRx = swing > 0 ? 0.72 : 0.18; p.ankleRRx = -0.22;
    addPose(base, p, clamp(w * 1.15, 0, 1));
  } else if (act === 'shoot') {
    // Deep coil backswing -> explosive whip follow-through
    const swing = q < 0.34 ? lerp(0, 1.05, q / 0.34) : q < 0.6 ? lerp(1.05, -1.25, (q - 0.34) / 0.26) : lerp(-1.25, -0.1, (q - 0.6) / 0.4);
    const p = { ...base };
    p.pelvisY = q < 0.34 ? 0.86 : 0.91;
    p.pelvisRy = q < 0.34 ? 0.28 : -0.34;
    p.spineRx = q < 0.5 ? -0.05 : 0.34;
    p.spineRz = -0.2;
    p.chestRy = -p.pelvisRy * 1.25;
    p.armLRx = -0.45; p.armLRz = 0.85; p.elbowLRx = -0.55;
    p.armRRx = 0.52; p.armRRz = -0.62; p.elbowRRx = -0.7;
    p.thighLRx = -0.22; p.kneeLRx = 0.44;
    p.thighRRx = swing;
    p.kneeRRx = q < 0.42 ? 1.48 : 0.18;
    p.ankleRRx = 0.42;
    addPose(base, p, 0.92);
  } else if (act === 'control') {
    const w = Math.sin(q * Math.PI);
    const p = { ...base };
    p.pelvisY = 0.87;
    p.spineRx = 0.18;
    p.armLRz = 0.48; p.armRRz = -0.48;
    p.thighRRx = -0.72 * w; p.kneeRRx = 0.95 * w; p.thighRRz = -0.18;
    p.kneeLRx = 0.42;
    addPose(base, p, 0.82);
  } else if (act === 'header') {
    // Crouch -> airborne extension arch -> forward snap nod
    const air = Math.sin(q * Math.PI);
    const p = { ...base };
    p.pelvisY = 0.94 + air * 0.68;
    p.spineRx = q < 0.42 ? -0.24 : 0.38;
    p.chestRx = q < 0.42 ? -0.18 : 0.32;
    p.armLRx = -0.2; p.armLRz = 0.95; p.elbowLRx = -0.5;
    p.armRRx = -0.2; p.armRRz = -0.95; p.elbowRRx = -0.5;
    p.thighLRx = 0.25; p.kneeLRx = 0.88;
    p.thighRRx = 0.38; p.kneeRRx = 0.72;
    addPose(base, p, 0.95);
  } else if (act === 'tackle') {
    const w = Math.sin(q * Math.PI);
    const p = { ...base };
    p.pelvisY = 0.74;
    p.spineRx = 0.38;
    p.thighRRx = -1.05 * w; p.kneeRRx = 0.22;
    p.thighLRx = 0.45 * w; p.kneeLRx = 0.95;
    p.armLRz = 0.52; p.armRRz = -0.52;
    addPose(base, p, 0.9);
  } else if (act === 'slide') {
    // Dramatic turf-skimming slide tackle: hip low, lead leg extended forward, trailing tucked
    const p = { ...base };
    const env = q < 0.82 ? Math.min(1, q / 0.18) : (1 - q) / 0.18;
    p.pelvisY = lerp(0.86, 0.24, env);
    p.pelvisRx = lerp(0, -1.08, env);
    p.pelvisRz = lerp(0, 0.32, env);
    p.spineRx = lerp(0.1, 0.42, env);
    p.armLRx = 0.2; p.armLRz = 0.92; p.elbowLRx = -0.35;
    p.armRRx = -0.4; p.armRRz = -0.68; p.elbowRRx = -0.55;
    p.thighRRx = -0.18; p.kneeRRx = 0.12; p.ankleRRx = 0.35;
    p.thighLRx = -0.82; p.thighLRz = 0.48; p.kneeLRx = 1.65;
    addPose(base, p, clamp(env, 0, 1));
  } else if (act === 'feint') {
    const sw = Math.sin(q * Math.PI * 2);
    const p = { ...base };
    p.pelvisY = 0.84;
    p.pelvisX = sw * 0.14;
    p.spineRz = sw * 0.26;
    p.spineRx = 0.25;
    p.armLRz = 0.48; p.armRRz = -0.48;
    p.thighLRz = 0.24; p.kneeLRx = 0.52;
    p.thighRRz = -0.24; p.kneeRRx = 0.52;
    addPose(base, p, 0.85);
  } else if (act === 'gk_dive') {
    // Full horizontal airborne dive toward shot side (+1 right / -1 left)
    const dir = snap.diveDir >= 0 ? 1 : -1;
    const air = Math.sin(clamp(q * 1.1, 0, 1) * Math.PI);
    const dive = Math.min(1, q / 0.22);
    const p = { ...base };
    p.pelvisY = 0.36 + air * clamp((snap.diveHeight ?? 1.0) * 0.62, 0.15, 0.92);
    p.pelvisRz = dir * lerp(0, 1.38, dive);
    p.pelvisX = dir * air * 0.35;
    p.spineRx = 0.14;
    // Both gloved arms stretched fully toward ball!
    p.armLRx = -1.65; p.armLRz = 0.22 * dir; p.elbowLRx = -0.15;
    p.armRRx = -1.65; p.armRRz = 0.18 * dir; p.elbowRRx = -0.15;
    p.thighLRx = 0.22; p.kneeLRx = 0.55;
    p.thighRRx = -0.12; p.kneeRRx = 0.28;
    addPose(base, p, 0.96);
  } else if (act === 'throw_in') {
    const launch = q < 0.45 ? -q / 0.45 : lerp(-1, 0.8, (q - 0.45) / 0.55);
    const p = { ...base };
    p.spineRx = launch * 0.35;
    p.armLRx = -2.4 + launch * 1.4; p.armLRz = 0.22; p.elbowLRx = -0.65;
    p.armRRx = -2.4 + launch * 1.4; p.armRRz = -0.22; p.elbowRRx = -0.65;
    p.thighRRx = 0.38; p.kneeRRx = 0.22;
    addPose(base, p, 0.94);
  } else if (act === 'celebrate') {
    // Exuberant airplane arms-wide sprint / fist pump hops
    const hop = Math.abs(Math.sin(clock * 8.5 + state.stridePhase * 0.2));
    const p = { ...base };
    p.pelvisY = 0.95 + hop * 0.16;
    p.spineRx = -0.14;
    p.armLRx = -0.3; p.armLRz = 1.25; p.elbowLRx = -0.25;
    p.armRRx = -0.3; p.armRRz = -1.25; p.elbowRRx = -0.25;
    p.thighLRx = -0.28 * hop; p.kneeLRx = 0.48 * hop;
    p.thighRRx = 0.28 * hop; p.kneeRRx = 0.32 * hop;
    addPose(base, p, 0.88);
  }

  // Independent anatomical head look-at toward live ball
  if (ballWorld) {
    const dx = ballWorld.x - snap.x;
    const dz = ballWorld.z - snap.z;
    const targetYaw = Math.atan2(dx, dz);
    const relYaw = clamp(normAngle(targetYaw - state.yaw), -0.95, 0.95);
    const dist2 = Math.hypot(dx, dz);
    const relPitch = clamp(-Math.atan2((ballWorld.y || 0.11) - 1.62, Math.max(0.8, dist2)), -0.45, 0.5);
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
    state.yaw = snap.facingYaw ?? 0;
  }

  // Compute real ground velocity with teleport guard (> 4.5m snaps cleanly)
  const dx = snap.x - state.prevX;
  const dz = snap.z - state.prevZ;
  const stepDist = Math.hypot(dx, dz);
  state.prevX = snap.x;
  state.prevZ = snap.z;
  if (stepDist > 4.5) {
    state.vx = 0;
    state.vz = 0;
    state.speed = 0;
  } else {
    state.vx = damp(state.vx, dx / safeDt, 16, safeDt);
    state.vz = damp(state.vz, dz / safeDt, 16, safeDt);
    state.speed = Math.hypot(state.vx, state.vz);
  }

  // Inertia facing yaw (uses movement direction when sprinting, otherwise engine facing)
  const desiredYaw = Number.isFinite(snap.overrideYaw)
    ? snap.overrideYaw
    : state.speed > 1.35 && !snap.isKeeper
      ? Math.atan2(state.vx, state.vz)
      : (snap.facingYaw ?? state.yaw);
  const deltaYaw = normAngle(desiredYaw - state.yaw);
  const maxTurn = 9.2 * safeDt;
  const stepYaw = clamp(deltaYaw, -maxTurn, maxTurn);
  state.turnRate = damp(state.turnRate, stepYaw / safeDt, 10, safeDt);
  state.yaw = normAngle(state.yaw + stepYaw);

  // Velocity-locked stride phase (ZERO foot-sliding!)
  const strideLen = lerp(1.18, 2.38, clamp((state.speed - 1.5) / 6.5, 0, 1));
  if (state.speed > 0.25) {
    state.stridePhase = (state.stridePhase + (state.speed / strideLen) * Math.PI * 2 * safeDt) % (Math.PI * 2);
  }

  // Trigger turf dust spray once on slide tackle / heavy shot contact
  const actionKey = `${snap.actionKind || ''}:${Math.floor((snap.actionId ?? 0))}`;
  if (onTurfSpray && state.turfSpawnedForAction !== actionKey) {
    if (snap.actionKind === 'slide' && (snap.actionPhase ?? 0) >= 0.14) {
      state.turfSpawnedForAction = actionKey;
      onTurfSpray(snap.x, snap.z, state.vx, state.vz, 20);
    } else if (snap.actionKind === 'shoot' && (snap.actionPhase ?? 0) >= 0.48) {
      state.turfSpawnedForAction = actionKey;
      onTurfSpray(snap.x, snap.z, state.vx * 0.4, state.vz * 0.4, 8);
    }
  }

  const target = computeTargetPose(state, snap, ballWorld, clock);
  // Exponential spring-damper pose blend (0.12-0.22s smooth transitions)
  const blendRate = ['slide', 'gk_dive', 'shoot', 'header'].includes(snap.actionKind) ? 18 : 12.5;
  for (const k of Object.keys(state.cur)) {
    const val = damp(state.cur[k], target[k], blendRate, safeDt);
    state.cur[k] = Number.isFinite(val) ? val : 0;
  }

  // Apply to 15-bone rig
  const b = rig.bones;
  const p = state.cur;
  b.root.position.set(snap.x, snap.y || 0, snap.z);
  b.root.rotation.y = state.yaw;

  b.pelvis.position.set(p.pelvisX, p.pelvisY, p.pelvisZ);
  b.pelvis.rotation.set(p.pelvisRx, p.pelvisRy, p.pelvisRz);
  b.spine.rotation.set(p.spineRx, p.spineRy, p.spineRz);
  b.chest.rotation.set(p.chestRx, p.chestRy, p.chestRz);
  b.neck.rotation.set(p.neckRx, p.neckRy, 0);

  b.upperArmL.rotation.set(p.armLRx, 0, -p.armLRz);
  b.elbowL.rotation.x = p.elbowLRx;
  b.upperArmR.rotation.set(p.armRRx, 0, -p.armRRz);
  b.elbowR.rotation.x = p.elbowRRx;

  b.thighL.rotation.set(p.thighLRx, 0, -p.thighLRz);
  b.kneeL.rotation.x = p.kneeLRx;
  b.ankleL.rotation.x = p.ankleLRx;

  b.thighR.rotation.set(p.thighRRx, 0, -p.thighRRz);
  b.kneeR.rotation.x = p.kneeRRx;
  b.ankleR.rotation.x = p.ankleRRx;

  // Ground contact shadow shrinks & fades naturally when jumping / diving
  const lift = Math.max(0, (snap.y || 0) + Math.max(0, p.pelvisY - 0.94));
  const shScale = clamp(1 - lift * 0.28, 0.55, 1.35);
  rig.contactShadow.scale.set(
    snap.actionKind === 'slide' || snap.actionKind === 'gk_dive' ? 1.55 : shScale,
    snap.actionKind === 'slide' || snap.actionKind === 'gk_dive' ? 1.25 : shScale,
    1,
  );
  rig.contactShadow.material.opacity = clamp(0.95 - lift * 0.42, 0.28, 0.95);

  // Active indicator bob
  rig.indicator.visible = Boolean(snap.isCarrier || snap.isActive);
  if (rig.indicator.visible) {
    rig.indicator.position.y = 2.38 + Math.sin(clock * 6.5) * 0.06;
    rig.indicator.rotation.y = clock * 1.4;
  }
}
