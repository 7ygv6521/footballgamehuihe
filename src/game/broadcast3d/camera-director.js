const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const lerp = (a, b, t) => a + (b - a) * t;
const damp = (cur, target, rate, dt) => lerp(cur, target, 1 - Math.exp(-rate * dt));

export function createCameraState() {
  return {
    mode: 'broadcast',
    closeupTimer: 0,
    closeupDuration: 2.5,
    closeupGoalSide: 1,
    closeupScorer: null,
    pos: { x: 0, y: 24.5, z: 46.5 },
    look: { x: 0, y: 0.9, z: -2 },
    fov: 34,
  };
}

export function triggerGoalCloseup(camState, goalSide = 1, scorer = null, duration = 2.5) {
  camState.mode = 'goal_closeup';
  camState.closeupTimer = 0;
  camState.closeupDuration = duration;
  camState.closeupGoalSide = goalSide;
  camState.closeupScorer = scorer ? { x: scorer.x, z: scorer.z } : null;
}

export function resetCameraToBroadcast(camState) {
  camState.mode = 'broadcast';
  camState.closeupTimer = 0;
  camState.closeupScorer = null;
}

/**
 * Automatic-only camera director (NO manual camera toggle button).
 * Returns recommendedTimeScale (0.42 during goal close-up slow-mo, 1.0 otherwise).
 */
export function updateCamera(camera, camState, snapshot, dt) {
  const safeDt = clamp(dt || 0.016, 0.001, 0.05);
  const ball = snapshot?.ball || { x: 0, y: 0.11, z: 0 };

  if (camState.mode === 'goal_closeup') {
    camState.closeupTimer += safeDt;
    if (camState.closeupTimer >= camState.closeupDuration) {
      resetCameraToBroadcast(camState);
    }
  }

  let tx, ty, tz, lx, ly, lz, tFov, timeScale = 1.0;

  if (camState.mode === 'goal_closeup') {
    timeScale = 0.42;
    const progress = clamp(camState.closeupTimer / camState.closeupDuration, 0, 1);
    const dir = camState.closeupGoalSide === 0 ? -1 : 1;
    const goalX = dir * 52.5;
    // Pitch-level low-angle close-up strictly inside pitch facing the goal net & striker
    const dolly = progress * 3.0;
    tx = goalX - dir * (16.5 - dolly * 0.45);
    ty = 2.1 + Math.sin(progress * Math.PI) * 0.35;
    tz = 10.5 - dolly * 0.3;
    const focus = camState.closeupScorer || { x: goalX - dir * 6, z: 0 };
    lx = lerp(goalX - dir * 1.2, focus.x, 0.32 + progress * 0.2);
    ly = 1.25;
    lz = lerp(-0.5, focus.z * 0.4, 0.3);
    tFov = 36;
  } else {
    // Elevated telephoto TV broadcast framing showing lush pitch + packed far stands & LED boards
    const inBox = clamp((Math.abs(ball.x) - 24) / 28, 0, 1);
    tx = clamp(ball.x * 0.72, -30, 30);
    ty = lerp(20.5, 17.5, inBox);
    tz = lerp(49.5, 42.0, inBox) + clamp(ball.z * 0.2, -5, 5);
    lx = clamp(ball.x * 0.85, -40, 40);
    ly = lerp(2.2, 1.5, inBox);
    lz = clamp(ball.z * 0.38 - 9.0, -16, 4);
    tFov = lerp(37.5, 31.5, inBox);
  }

  const rate = camState.mode === 'goal_closeup' ? 5.2 : 4.2;
  camState.pos.x = damp(camState.pos.x, tx, rate, safeDt);
  camState.pos.y = damp(camState.pos.y, ty, rate, safeDt);
  camState.pos.z = damp(camState.pos.z, tz, rate, safeDt);
  camState.look.x = damp(camState.look.x, lx, rate * 1.25, safeDt);
  camState.look.y = damp(camState.look.y, ly, rate * 1.25, safeDt);
  camState.look.z = damp(camState.look.z, lz, rate * 1.25, safeDt);
  camState.fov = damp(camState.fov, tFov, 4.0, safeDt);

  if (camera) {
    camera.position.set(camState.pos.x, camState.pos.y, camState.pos.z);
    camera.lookAt(camState.look.x, camState.look.y, camState.look.z);
    if (Math.abs(camera.fov - camState.fov) > 0.05) {
      camera.fov = camState.fov;
      camera.updateProjectionMatrix?.();
    }
  }
  return timeScale;
}
