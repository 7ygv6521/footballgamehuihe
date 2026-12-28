const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const lerp = (a, b, t) => a + (b - a) * t;
const damp = (cur, target, rate, dt) => lerp(cur, target, 1 - Math.exp(-rate * dt));

export function createCameraState() {
  return {
    mode: 'broadcast',
    closeupTimer: 0,
    closeupDuration: 2.65,
    closeupGoalSide: 1,
    closeupScorerKey: null,
    closeupScorerPos: null,
    pos: { x: 0, y: 21.0, z: 48.5 },
    look: { x: 0, y: 1.8, z: -7.5 },
    fov: 35.5,
  };
}

export function triggerGoalCloseup(camState, goalSide = 1, scorer = null, duration = 3.2) {
  camState.mode = 'goal_closeup';
  camState.closeupTimer = 0;
  camState.closeupDuration = duration;
  camState.closeupGoalSide = goalSide;
  camState.closeupScorerKey = scorer?.key || null;
  camState.closeupScorerPos = scorer ? { x: scorer.x, z: scorer.z } : null;

  // Instant TV broadcast director cut straight to behind-the-goal cine camera on +Z side,
  // looking past the near goalpost & rippling net toward the packed -Z North Main Stand!
  const dir = goalSide === 0 ? -1 : 1;
  const goalX = dir * 52.5;
  const focus = camState.closeupScorerPos || { x: goalX - dir * 11, z: -1.5 };
  camState.pos = { x: goalX + dir * 2.45, y: 1.52, z: 4.95 };
  camState.look = {
    x: lerp(goalX - dir * 8.0, focus.x, 0.72),
    y: 1.26,
    z: clamp(lerp(-1.2, focus.z * 0.65, 0.68), -10, 2.2),
  };
  camState.fov = 34.5;
}

export function resetCameraToBroadcast(camState) {
  camState.mode = 'broadcast';
  camState.closeupTimer = 0;
  camState.closeupScorerKey = null;
  camState.closeupScorerPos = null;
}

/**
 * Automatic-only broadcast camera director (NO manual camera switcher).
 * Returns { timeScale, dofEnabled, focusDist }.
 */
export function updateCamera(camera, camState, snapshot, dt) {
  const safeDt = clamp(dt || 0.016, 0.001, 0.05);
  const ball = snapshot?.ball || { x: 0, y: 0.115, z: 0, vx: 0, vz: 0 };

  if (camState.mode === 'goal_closeup') {
    camState.closeupTimer += safeDt;
    if (camState.closeupScorerKey && snapshot?.players) {
      const liveScorer = snapshot.players.find(p => p.key === camState.closeupScorerKey);
      if (liveScorer) camState.closeupScorerPos = { x: liveScorer.x, z: liveScorer.z };
    }
    if (camState.closeupTimer >= camState.closeupDuration) {
      resetCameraToBroadcast(camState);
    }
  }

  let tx, ty, tz, lx, ly, lz, tFov;
  let timeScale = 1.0;
  let dofEnabled = false;
  let focusDist = 14.0;

  if (camState.mode === 'goal_closeup') {
    timeScale = 0.40;
    dofEnabled = true;
    const progress = clamp(camState.closeupTimer / camState.closeupDuration, 0, 1);
    const dir = camState.closeupGoalSide === 0 ? -1 : 1;
    const goalX = dir * 52.5;
    // Always frame from +Z side looking diagonally past near goalpost/net toward packed -Z North Stand!
    const focus = camState.closeupScorerPos || { x: goalX - dir * 11, z: -1.5 };
    const dolly = progress * 2.2;
    tx = goalX + dir * (2.45 - dolly * 0.32);
    ty = 1.52 + Math.sin(progress * Math.PI) * 0.22;
    tz = 4.95 - dolly * 0.28;

    lx = lerp(goalX - dir * 8.0, focus.x, 0.72);
    ly = 1.26;
    lz = clamp(lerp(-1.2, focus.z * 0.65, 0.68), -10, 2.2);
    tFov = 34.5;
  } else {
    // Elevated telephoto EA FC TV broadcast camera with subtle velocity look-ahead
    const leadX = clamp(ball.x + (ball.vx || 0) * 0.26, -48, 48);
    const leadZ = clamp(ball.z + (ball.vz || 0) * 0.16, -28, 28);
    const inBox = clamp((Math.abs(leadX) - 24) / 26, 0, 1);

    tx = clamp(leadX * 0.74, -30, 30);
    ty = lerp(21.2, 17.8, inBox);
    tz = lerp(48.8, 41.2, inBox) + clamp(leadZ * 0.22, -5.5, 5.5);
    lx = clamp(leadX * 0.87, -41, 41);
    ly = lerp(1.9, 1.35, inBox);
    lz = clamp(leadZ * 0.42 - 7.8, -15, 5);
    tFov = lerp(36.0, 30.8, inBox);
  }

  const rate = camState.mode === 'goal_closeup' ? 4.2 : 4.8;
  camState.pos.x = damp(camState.pos.x, tx, rate, safeDt);
  camState.pos.y = damp(camState.pos.y, ty, rate, safeDt);
  camState.pos.z = damp(camState.pos.z, tz, rate, safeDt);
  camState.look.x = damp(camState.look.x, lx, rate * 1.15, safeDt);
  camState.look.y = damp(camState.look.y, ly, rate * 1.15, safeDt);
  camState.look.z = damp(camState.look.z, lz, rate * 1.15, safeDt);
  camState.fov = damp(camState.fov, tFov, 5.0, safeDt);

  focusDist = Math.max(
    4.0,
    Math.hypot(
      camState.look.x - camState.pos.x,
      camState.look.y - camState.pos.y,
      camState.look.z - camState.pos.z,
    ),
  );

  if (camera) {
    camera.position.set(camState.pos.x, camState.pos.y, camState.pos.z);
    camera.lookAt(camState.look.x, camState.look.y, camState.look.z);
    if (Math.abs(camera.fov - camState.fov) > 0.05) {
      camera.fov = camState.fov;
      camera.updateProjectionMatrix?.();
    }
  }

  return { timeScale, dofEnabled, focusDist };
}
