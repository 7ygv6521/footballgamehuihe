import * as THREE from 'three';
import { createStadium } from './stadium.js';
import { createHumanoidRig } from './humanoid-rig.js';
import { createPlayerAnimState, updatePlayerAnimation } from './animation-engine.js';
import { createCameraState, triggerGoalCloseup, resetCameraToBroadcast, updateCamera } from './camera-director.js';
import { createEngineBridge, BALL_RADIUS } from './engine-bridge.js';
import { createBroadcastHUD } from './hud.js';
import { loadAudioManifest, unlockAudioEngine, playCue, toggleSfx, getAudioPrefs } from '../audio/sfx-engine.js';

function makeFootballTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f2f4f6';
  ctx.fillRect(0, 0, 256, 128);
  ctx.fillStyle = '#181c24';
  const spots = [
    [32, 32], [96, 26], [160, 32], [224, 28],
    [64, 68], [128, 64], [192, 68],
    [32, 102], [96, 98], [160, 102], [224, 98],
  ];
  for (const [x, y] of spots) {
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
      const px = x + Math.cos(a) * 14;
      const py = y + Math.sin(a) * 14;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeBallShadowTexture() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  g.addColorStop(0, 'rgba(0,0,0,0.6)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

function boot() {
  const stage = document.getElementById('b3d-stage');
  const hudRoot = document.getElementById('b3d-hud');
  const fallback = document.getElementById('b3d-fallback');

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  } catch {
    if (fallback) fallback.hidden = false;
    return;
  }

  const isMobile = window.innerWidth <= 760 || /Mobi|Android/i.test(navigator.userAgent);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  stage.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34.5, window.innerWidth / window.innerHeight, 0.4, 280);
  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy?.() || 4);

  const stadium = createStadium(scene, { isMobile, maxAniso });
  const bridge = createEngineBridge();
  const camState = createCameraState();
  const hud = createBroadcastHUD(hudRoot);

  // Audio manifest (read-only reuse of V7.7 zero-code audio replacement folder)
  loadAudioManifest('./assets/audio/');
  document.addEventListener('pointerdown', () => unlockAudioEngine(), { once: true, capture: true });

  // Build 22 articulated player rigs + 1 referee rig
  const roster = bridge.getRosterMeta();
  const rigs = new Map();
  const animStates = new Map();
  for (const team of roster) {
    for (const meta of team) {
      const rig = createHumanoidRig({
        side: meta.side,
        num: meta.num,
        isKeeper: meta.isKeeper,
        seed: meta.seed,
      });
      scene.add(rig.root);
      rigs.set(meta.key, rig);
      animStates.set(meta.key, createPlayerAnimState(meta.seed));
    }
  }
  const refRig = createHumanoidRig({ side: -1, num: 0, isRef: true, seed: 99 });
  scene.add(refRig.root);
  const refAnim = createPlayerAnimState(99);

  // 3D Football + grounded dynamic shadow disc
  const ballMesh = new THREE.Mesh(
    new THREE.SphereGeometry(BALL_RADIUS * 1.15, 18, 14),
    new THREE.MeshStandardMaterial({ map: makeFootballTexture(), roughness: 0.42, metalness: 0.05 }),
  );
  ballMesh.castShadow = true;
  scene.add(ballMesh);

  const ballShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(0.55, 0.55),
    new THREE.MeshBasicMaterial({ map: makeBallShadowTexture(), transparent: true, depthWrite: false }),
  );
  ballShadow.rotation.x = -Math.PI / 2;
  ballShadow.position.y = 0.016;
  scene.add(ballShadow);

  // Controls state (NO manual camera switcher)
  let paused = false;
  let userSpeed = 1.0;
  let crowdExcitement = 0;
  let prevBall = { x: 0, y: BALL_RADIUS, z: 0 };
  let simClock = 0;
  const rollAxis = new THREE.Vector3();
  const rollQuat = new THREE.Quaternion();
  const upVec = new THREE.Vector3(0, 1, 0);
  const velVec = new THREE.Vector3();

  hud.bindControls({
    onPlayPause: () => {
      paused = !paused;
      return paused;
    },
    onSpeed: v => {
      userSpeed = v;
    },
    onDemo: kind => {
      unlockAudioEngine();
      resetCameraToBroadcast(camState);
      bridge.triggerShowcase(kind);
    },
    onRestart: () => {
      unlockAudioEngine();
      crowdExcitement = 0;
      resetCameraToBroadcast(camState);
      bridge.restart();
      for (const st of animStates.values()) st.initialized = false;
      refAnim.initialized = false;
    },
    onToggleSfx: () => {
      unlockAudioEngine();
      const p = toggleSfx();
      if (p.sfx) playCue('event');
      return p.sfx;
    },
  });

  // Sync initial audio button state
  const sfxBtn = hudRoot.querySelector('#b3d-sfx');
  if (sfxBtn) {
    const on = getAudioPrefs().sfx;
    sfxBtn.setAttribute('aria-pressed', String(on));
    sfxBtn.textContent = on ? '🔊 音效' : '🔇 静音';
  }

  window.addEventListener('resize', () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / Math.max(1, h);
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  let lastTime = performance.now();
  let lastSnapshot = bridge.step(0.016);

  function frame(now) {
    requestAnimationFrame(frame);
    const rawDt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;

    // Auto camera director runs smoothly every frame & recommends slow-mo on goal close-up
    const camScale = updateCamera(camera, camState, lastSnapshot, rawDt);
    const simDt = paused ? 0 : rawDt * userSpeed * camScale;

    if (!paused && simDt > 0) {
      simClock += simDt;
      lastSnapshot = bridge.step(simDt);
      const ev = lastSnapshot.events;

      if (ev.justKicked) playCue('kick');
      if (ev.justSaved) playCue('save');
      if (ev.justWhistled) playCue('whistle_start');
      if (ev.justSlid) stadium.spawnTurfSpray(lastSnapshot.ball.x, lastSnapshot.ball.z, 2, 1, 20);
      if (ev.justScored) {
        crowdExcitement = 1.0;
        stadium.triggerNetRipple(ev.goalSide, ev.goalHitZ, ev.goalHitY, 1.25);
        triggerGoalCloseup(camState, ev.goalSide, ev.goalScorer, 2.55);
        hud.showGoal(ev.goalScorer, lastSnapshot.score, lastSnapshot.teamCodes);
        playCue('goal');
      }

      // Update 22 articulated player rigs + referee
      const inCloseup = camState.mode === 'goal_closeup';
      for (const p of lastSnapshot.players) {
        const rig = rigs.get(p.key);
        const st = animStates.get(p.key);
        if (rig && st) {
          updatePlayerAnimation(rig, st, inCloseup ? { ...p, isActive: false, isCarrier: false } : p, lastSnapshot.ball, simDt, simClock, stadium.spawnTurfSpray);
        }
      }
      updatePlayerAnimation(refRig, refAnim, lastSnapshot.referee, lastSnapshot.ball, simDt, simClock, null);

      // Realistic 3D football rotation from ground velocity
      const b = lastSnapshot.ball;
      const bdx = b.x - prevBall.x;
      const bdz = b.z - prevBall.z;
      const bdist = Math.hypot(bdx, bdz);
      if (bdist > 0.0005 && bdist < 6) {
        velVec.set(bdx, 0, bdz).normalize();
        rollAxis.crossVectors(upVec, velVec).normalize();
        rollQuat.setFromAxisAngle(rollAxis, bdist / BALL_RADIUS);
        ballMesh.quaternion.premultiply(rollQuat);
      }
      prevBall = { ...b };
      ballMesh.position.set(b.x, b.y, b.z);
      ballShadow.position.set(b.x, 0.016, b.z);
      const lift = Math.max(0, b.y - BALL_RADIUS);
      const bs = Math.max(0.45, 1 - lift * 0.14);
      ballShadow.scale.set(bs, bs, 1);
      ballShadow.material.opacity = Math.max(0.18, 0.72 - lift * 0.18);

      crowdExcitement = Math.max(0, crowdExcitement - rawDt * 0.28);
      stadium.updateStadium(rawDt, simClock, lastSnapshot.ball, crowdExcitement);
    } else {
      stadium.updateStadium(rawDt, simClock, lastSnapshot.ball, crowdExcitement);
    }

    hud.update(lastSnapshot, camState, rawDt);
    renderer.render(scene, camera);

    // Lightweight read-only inspection hook for automated verification
    window.__broadcast3d = {
      mode: camState.mode,
      simMode: lastSnapshot.mode,
      score: lastSnapshot.score,
      clockSec: lastSnapshot.clockSec,
      crowdCount: stadium.stats.crowdCount,
      activeAction: lastSnapshot.activePlayer?.actionKind || '',
      ball: lastSnapshot.ball,
    };
  }

  requestAnimationFrame(frame);
}

boot();
