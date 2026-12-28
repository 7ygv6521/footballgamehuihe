import assert from 'node:assert/strict';
import { createHumanoidRig } from '../../src/game/broadcast3d/humanoid-rig.js';
import {
  ACTION_LIST,
  createPlayerAnimState,
  computeTargetPose,
  updatePlayerAnimation,
} from '../../src/game/broadcast3d/animation-engine.js';
import {
  createCameraState,
  triggerGoalCloseup,
  resetCameraToBroadcast,
  updateCamera,
} from '../../src/game/broadcast3d/camera-director.js';
import {
  ENGINE_L,
  ENGINE_W,
  WORLD_L,
  WORLD_W,
  engineToWorld,
  createEngineBridge,
} from '../../src/game/broadcast3d/engine-bridge.js';

// TEST 1: Coordinate mapping corners & center
{
  const mid = engineToWorld(ENGINE_L / 2, ENGINE_W / 2, 0);
  assert(Math.abs(mid.x) < 1e-6 && Math.abs(mid.z) < 1e-6 && mid.y > 0.1, 'midfield should map to origin');
  const tl = engineToWorld(0, 0, 2);
  assert(Math.abs(tl.x + WORLD_L / 2) < 1e-6 && Math.abs(tl.z + WORLD_W / 2) < 1e-6 && tl.y > 2.0, 'top-left corner mismatch');
  const br = engineToWorld(ENGINE_L, ENGINE_W, 0);
  assert(Math.abs(br.x - WORLD_L / 2) < 1e-6 && Math.abs(br.z - WORLD_W / 2) < 1e-6, 'bottom-right corner mismatch');
  console.log('TEST1_COORDS_OK');
}

// TEST 2: 15+ bone rig integrity
{
  const rig = createHumanoidRig({ side: 0, num: 10, isKeeper: false, seed: 10 });
  const required = [
    'root', 'pelvis', 'spine', 'chest', 'neck', 'head',
    'shoulderL', 'upperArmL', 'elbowL', 'forearmL',
    'shoulderR', 'upperArmR', 'elbowR', 'forearmR',
    'hipL', 'thighL', 'kneeL', 'shinL', 'ankleL', 'footL',
    'hipR', 'thighR', 'kneeR', 'shinR', 'ankleR', 'footR',
  ];
  for (const bone of required) {
    assert(rig.bones[bone], `missing bone ${bone}`);
  }
  assert(rig.contactShadow && rig.indicator, 'missing contactShadow or indicator');
  console.log('TEST2_RIG_BONES_OK', required.length, 'bones verified');
}

// TEST 3: Velocity-locked stride math, teleport guard, and all 12 action overlays (zero NaN)
{
  const rig = createHumanoidRig({ side: 0, num: 9, seed: 9 });
  const st = createPlayerAnimState(9);
  const ball = { x: 10, y: 0.11, z: 4 };
  updatePlayerAnimation(rig, st, { x: 0, y: 0, z: 0, facingYaw: Math.PI / 2, isCarrier: false }, ball, 0.016, 0);
  const phase0 = st.stridePhase;
  for (let i = 1; i <= 15; i++) {
    updatePlayerAnimation(rig, st, { x: i * 0.12, y: 0, z: 0, facingYaw: Math.PI / 2, isCarrier: true }, ball, 0.016, i * 0.016);
  }
  assert(st.speed > 5.0, `expected sprint speed, got ${st.speed}`);
  assert(st.stridePhase !== phase0, 'stride phase must advance with ground velocity');

  // Teleport guard (>4.5m resets velocity cleanly instead of spiking)
  updatePlayerAnimation(rig, st, { x: 30, y: 0, z: 20, facingYaw: 0 }, ball, 0.016, 0.3);
  assert.equal(st.speed, 0, 'teleport should reset speed to 0');

  let turfCount = 0;
  for (const act of ACTION_LIST) {
    const pose = computeTargetPose(st, { x: 30, z: 20, actionKind: act, actionPhase: 0.5, diveDir: 1, diveHeight: 1.4, stamina: 0.2 }, ball, 1.0);
    for (const [k, v] of Object.entries(pose)) {
      assert(Number.isFinite(v), `NaN/Infinity in action ${act}.${k}: ${v}`);
    }
    updatePlayerAnimation(rig, st, { x: 30, z: 20, actionKind: act, actionPhase: 0.5, actionId: 100 + turfCount, diveDir: 1, diveHeight: 1.4 }, ball, 0.016, 1.0, () => { turfCount++; });
  }
  assert(turfCount >= 1, 'slide/shoot action should trigger turf spray callback');
  console.log('TEST3_ANIM_12_ACTIONS_OK', ACTION_LIST.length, 'actions, turfTriggers=', turfCount);
}

// TEST 4: Auto-only camera transitions (broadcast -> goal_closeup -> broadcast)
{
  const camState = createCameraState();
  const fakeCam = { position: { set(x, y, z) { this.x = x; this.y = y; this.z = z; } }, lookAt() {}, fov: 34, updateProjectionMatrix() {} };
  const s0 = updateCamera(fakeCam, camState, { ball: { x: 36, y: 0.11, z: 2 } }, 0.016);
  assert.equal(camState.mode, 'broadcast');
  assert.equal(s0, 1.0);

  triggerGoalCloseup(camState, 1, { x: 42, z: 2 }, 1.2);
  const s1 = updateCamera(fakeCam, camState, { ball: { x: 52.8, y: 1.5, z: -2 } }, 0.05);
  assert.equal(camState.mode, 'goal_closeup');
  assert.equal(s1, 0.42, 'goal close-up should recommend slow-mo timeScale');

  for (let i = 0; i < 30; i++) {
    updateCamera(fakeCam, camState, { ball: { x: 0, y: 0.11, z: 0 } }, 0.05);
  }
  assert.equal(camState.mode, 'broadcast', 'camera should automatically return to broadcast');
  resetCameraToBroadcast(camState);
  console.log('TEST4_AUTO_CAMERA_OK');
}

// TEST 5: Real headless 11v11 engine bridge + all 3 showcases
{
  const bridge = createEngineBridge();
  const roster = bridge.getRosterMeta();
  assert.equal(roster[0].length, 11);
  assert.equal(roster[1].length, 11);

  for (let i = 0; i < 60; i++) {
    const snap = bridge.step(0.05);
    assert.equal(snap.players.length, 22);
    assert(Number.isFinite(snap.ball.x) && Number.isFinite(snap.ball.z), 'ball NaN in live mode');
  }

  for (const kind of ['goal', 'save', 'slide']) {
    assert(bridge.triggerShowcase(kind), `failed to trigger ${kind}`);
    let sawEvent = false;
    for (let i = 0; i < 85; i++) {
      const snap = bridge.step(0.05);
      if (kind === 'goal' && snap.events.justScored) sawEvent = true;
      if (kind === 'save' && snap.events.justSaved) sawEvent = true;
      if (kind === 'slide' && snap.events.justSlid) sawEvent = true;
    }
    assert(sawEvent, `showcase ${kind} did not emit expected event edge`);
  }
  console.log('TEST5_BRIDGE_AND_SHOWCASES_OK');
}

console.log('BROADCAST3D_ALL_PASSED');
