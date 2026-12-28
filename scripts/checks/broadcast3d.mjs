import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createHumanoidRig, BONE_NAMES } from '../../src/game/broadcast3d/humanoid-rig.js';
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
  FORMATIONS,
  TACTICS,
  createRealtimeSim,
} from '../../src/game/broadcast3d/realtime-sim.js';

// TEST 1: Zero turn-based runtime.js imports anywhere in broadcast3d/
{
  const dir = path.resolve('src/game/broadcast3d');
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.js'));
  assert(!files.includes('engine-bridge.js'), 'legacy engine-bridge.js must be removed');
  for (const f of files) {
    const src = fs.readFileSync(path.join(dir, f), 'utf8');
    assert(!src.includes('../runtime.js'), `${f} must NOT import turn-based runtime.js`);
  }
  console.log('TEST1_ZERO_RUNTIME_COUPLING_OK', files.length, 'js modules clean');
}

// TEST 2: Seamless 19-bone SkinnedMesh + normalized skin weights (sum === 1.0) + zero NaN vertices
{
  const rig = createHumanoidRig({ side: 0, num: 10, isKeeper: false, seed: 10 });
  assert.equal(rig.boneList.length, 19, `expected 19 bones, got ${rig.boneList.length}`);
  assert.equal(BONE_NAMES.length, 19);
  for (const name of BONE_NAMES) {
    assert(rig.bones[name]?.isBone, `missing THREE.Bone ${name}`);
  }
  assert(rig.skinnedMesh?.isSkinnedMesh, 'rig must be a real THREE.SkinnedMesh');
  const pos = rig.skinnedMesh.geometry.attributes.position;
  const sw = rig.skinnedMesh.geometry.attributes.skinWeight;
  const si = rig.skinnedMesh.geometry.attributes.skinIndex;
  assert(pos.count > 400, `expected sculpted multi-ring mesh, got ${pos.count} verts`);
  for (let i = 0; i < pos.count; i++) {
    assert(Number.isFinite(pos.getX(i)) && Number.isFinite(pos.getY(i)) && Number.isFinite(pos.getZ(i)), 'NaN vertex position');
    const sum = sw.getX(i) + sw.getY(i) + sw.getZ(i) + sw.getW(i);
    assert(Math.abs(sum - 1.0) < 1e-4, `unnormalized skinWeight sum at vert ${i}: ${sum}`);
    for (const bIdx of [si.getX(i), si.getY(i), si.getZ(i), si.getW(i)]) {
      assert(bIdx >= 0 && bIdx < 19, `invalid bone index ${bIdx}`);
    }
  }
  console.log('TEST2_19BONE_SKINNEDMESH_OK', pos.count, 'vertices normalized');
}

// TEST 3: 60fps continuous physics simulation (30s / 1800 ticks) + live formation/tactic switch + triggerBoxAttack
{
  const sim = createRealtimeSim({ seed: 20261228 });
  let kicks = 0, saves = 0, goals = 0, slides = 0;
  let maxPlayerSpeed = 0;
  let ballTraveled = 0;
  let prevBall = null;

  for (let t = 0; t < 1800; t++) {
    if (t === 400) assert(sim.setHomeFormation('4-2-3-1'));
    if (t === 800) assert(sim.setHomeTactic('wing'));
    const snap = sim.step(1 / 60);
    assert.equal(snap.players.length, 22);
    assert(Number.isFinite(snap.ball.x) && Number.isFinite(snap.ball.y) && Number.isFinite(snap.ball.z), 'ball NaN');
    if (prevBall) ballTraveled += Math.hypot(snap.ball.x - prevBall.x, snap.ball.z - prevBall.z);
    prevBall = snap.ball;
    for (const p of snap.players) {
      assert(Number.isFinite(p.x) && Number.isFinite(p.z), `player ${p.key} NaN`);
      const sp = Math.hypot(p.vx, p.vz);
      if (sp > maxPlayerSpeed) maxPlayerSpeed = sp;
    }
    if (snap.events.justKicked) kicks++;
    if (snap.events.justSaved) saves++;
    if (snap.events.justScored) goals++;
    if (snap.events.justSlid) slides++;
  }
  assert.equal(sim.getConfig().homeFormation, '4-2-3-1');
  assert.equal(sim.getConfig().homeTactic, 'wing');
  assert(kicks >= 5, `expected active real-time passing/kicks in 30s, got ${kicks}`);
  assert(ballTraveled > 80, `expected lively ball movement, got ${ballTraveled.toFixed(1)}m`);
  assert(maxPlayerSpeed > 4.5 && maxPlayerSpeed < 13.5, `unexpected max speed ${maxPlayerSpeed}`);

  // Verify triggerBoxAttack resolves organically into shots/saves/goals
  let boxEvents = 0;
  for (let trial = 0; trial < 5; trial++) {
    sim.triggerBoxAttack();
    for (let i = 0; i < 180; i++) {
      const snap = sim.step(1 / 60);
      if (snap.events.justKicked || snap.events.justSaved || snap.events.justScored) boxEvents++;
    }
  }
  assert(boxEvents >= 3, `expected triggerBoxAttack() to generate real shots/saves/goals, got ${boxEvents}`);
  console.log('TEST3_REALTIME_60FPS_OK', {
    kicks, saves, goals, slides,
    ballMeters30s: Number(ballTraveled.toFixed(1)),
    maxPlayerSpeed: Number(maxPlayerSpeed.toFixed(2)),
    boxEvents,
    formations: Object.keys(FORMATIONS).length,
    tactics: Object.keys(TACTICS).length,
  });
}

// TEST 4: 60fps animation engine — velocity-locked stride, braking posture & all 13 actions (zero NaN)
{
  const rig = createHumanoidRig({ side: 0, num: 9, seed: 9 });
  const st = createPlayerAnimState(9);
  const ball = { x: 10, y: 0.115, z: 4 };
  updatePlayerAnimation(rig, st, { x: 0, y: 0, z: 0, vx: 7.2, vz: 0, ax: 0, az: 0, facingYaw: Math.PI / 2 }, ball, 1 / 60, 0);
  const phase0 = st.stridePhase;
  for (let i = 1; i <= 15; i++) {
    updatePlayerAnimation(rig, st, { x: i * 0.12, y: 0, z: 0, vx: 7.2, vz: 0, ax: 0, az: 0, facingYaw: Math.PI / 2 }, ball, 1 / 60, i / 60);
  }
  assert(st.speed > 5.0 && st.stridePhase !== phase0, 'velocity-locked stride must advance');

  // Braking deceleration posture trigger
  for (let i = 0; i < 10; i++) {
    updatePlayerAnimation(rig, st, { x: 1.8 + i * 0.05, y: 0, z: 0, vx: 3.5, vz: 0, ax: -11, az: 0, facingYaw: Math.PI / 2 }, ball, 1 / 60, 0.3 + i / 60);
  }
  assert(st.braking > 0.2, `expected braking posture to engage, got ${st.braking}`);

  let turfCount = 0;
  for (const act of ACTION_LIST) {
    const pose = computeTargetPose(st, { x: 5, z: 5, actionKind: act, actionPhase: 0.5, diveDir: 1, diveHeight: 1.4, stamina: 0.2 }, ball, 1.0);
    for (const [k, v] of Object.entries(pose)) {
      assert(Number.isFinite(v), `NaN in action ${act}.${k}: ${v}`);
    }
    updatePlayerAnimation(rig, st, { x: 5, z: 5, vx: 4, vz: 0, actionKind: act, actionPhase: 0.5, actionId: 100 + turfCount, diveDir: 1, diveHeight: 1.4 }, ball, 1 / 60, 1.0, () => { turfCount++; });
  }
  assert(turfCount >= 1, 'slide/shoot should trigger turf spray');
  console.log('TEST4_ANIM_60FPS_OK', ACTION_LIST.length, 'actions verified, braking=', Number(st.braking.toFixed(2)));
}

// TEST 5: Auto-only camera + BokehPass DoF flag & live focusDist
{
  const camState = createCameraState();
  const fakeCam = { position: { set(x, y, z) { this.x = x; this.y = y; this.z = z; } }, lookAt() {}, fov: 35, updateProjectionMatrix() {} };
  const b0 = updateCamera(fakeCam, camState, { ball: { x: 25, y: 0.115, z: 3, vx: 6, vz: 0 } }, 1 / 60);
  assert.equal(camState.mode, 'broadcast');
  assert.equal(b0.dofEnabled, false);
  assert.equal(b0.timeScale, 1.0);

  triggerGoalCloseup(camState, 1, { key: '0-9', x: 42, z: 2 }, 1.2);
  const b1 = updateCamera(fakeCam, camState, { ball: { x: 53, y: 1.2, z: -1 }, players: [{ key: '0-9', x: 42.5, z: 2.2 }] }, 0.05);
  assert.equal(camState.mode, 'goal_closeup');
  assert.equal(b1.dofEnabled, true, 'goal_closeup must enable BokehPass DoF');
  assert.equal(b1.timeScale, 0.40, 'goal_closeup must activate slow-mo');
  assert(b1.focusDist > 4 && b1.focusDist < 40, `unexpected focusDist ${b1.focusDist}`);

  for (let i = 0; i < 30; i++) updateCamera(fakeCam, camState, { ball: { x: 0, y: 0.115, z: 0 } }, 0.05);
  assert.equal(camState.mode, 'broadcast', 'camera must auto-return to broadcast');
  resetCameraToBroadcast(camState);
  console.log('TEST5_AUTO_CAMERA_DOF_OK', { focusDist: Number(b1.focusDist.toFixed(2)) });
}

console.log('BROADCAST3D_ALL_PASSED');
