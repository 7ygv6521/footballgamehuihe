import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { BokehPass } from 'three/examples/jsm/postprocessing/BokehPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { createStadium } from './stadium.js';
import { createHumanoidRig } from './humanoid-rig.js';
import { createPlayerAnimState, updatePlayerAnimation } from './animation-engine.js';
import { createCameraState, triggerGoalCloseup, resetCameraToBroadcast, updateCamera } from './camera-director.js';
import { createRealtimeSim, BALL_RADIUS } from './realtime-sim.js';
import { createBroadcastHUD } from './hud.js';
import { loadAudioManifest, unlockAudioEngine, playCue, toggleSfx, getAudioPrefs } from '../audio/sfx-engine.js';

function makeFootballTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f3f5f7';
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
  g.addColorStop(0, 'rgba(0,0,0,0.68)');
  g.addColorStop(0.55, 'rgba(0,0,0,0.3)');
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
  const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
  renderer.setPixelRatio(dpr);
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  stage.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35.5, window.innerWidth / window.innerHeight, 0.4, 280);
  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy?.() || 4);

  // Real Shallow Depth-of-Field Post-Processing (activated automatically on Goal Close-ups!)
  const composer = new EffectComposer(renderer);
  composer.setPixelRatio(dpr);
  composer.setSize(window.innerWidth, window.innerHeight);
  const renderPass = new RenderPass(scene, camera);
  const bokehPass = new BokehPass(scene, camera, {
    focus: 14.0,
    aperture: 0.00052,
    maxblur: 0.0085,
  });
  const outputPass = new OutputPass();
  composer.addPass(renderPass);
  composer.addPass(bokehPass);
  composer.addPass(outputPass);

  const stadium = createStadium(scene, { isMobile, maxAniso });
  const sim = createRealtimeSim({ seed: 20261228 });
  const camState = createCameraState();
  const hud = createBroadcastHUD(hudRoot);

  // Reuse zero-code manifest audio directory
  loadAudioManifest('./assets/audio/');
  document.addEventListener('pointerdown', () => unlockAudioEngine(), { once: true, capture: true });

  // Build 22 seamless 19-bone SkinnedMesh players + 1 referee
  const roster = sim.getRosterMeta();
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

  // 3D Football + grounded dynamic soft contact shadow
  const ballMesh = new THREE.Mesh(
    new THREE.SphereGeometry(BALL_RADIUS * 1.28, 20, 14),
    new THREE.MeshStandardMaterial({ map: makeFootballTexture(), roughness: 0.38, metalness: 0.06 }),
  );
  ballMesh.castShadow = true;
  scene.add(ballMesh);

  const ballShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(0.62, 0.62),
    new THREE.MeshBasicMaterial({ map: makeBallShadowTexture(), transparent: true, depthWrite: false }),
  );
  ballShadow.rotation.x = -Math.PI / 2;
  ballShadow.position.y = 0.016;
  scene.add(ballShadow);

  // Controls (live real-time tactics + playback + 1 real-physics box attack trigger; NO manual camera toggle)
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
    onFormation: key => sim.setHomeFormation(key),
    onTactic: key => sim.setHomeTactic(key),
    onPlayPause: () => {
      paused = !paused;
      return paused;
    },
    onSpeed: v => {
      userSpeed = v;
    },
    onBoxAttack: () => {
      unlockAudioEngine();
      resetCameraToBroadcast(camState);
      sim.triggerBoxAttack();
      for (const st of animStates.values()) st.initialized = false;
    },
    onRestart: () => {
      unlockAudioEngine();
      crowdExcitement = 0;
      resetCameraToBroadcast(camState);
      sim.restart();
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
    composer.setSize(w, h);
    bokehPass.uniforms.aspect.value = camera.aspect;
  });

  let lastTime = performance.now();
  let lastSnapshot = sim.step(1 / 60);

  function frame(now) {
    requestAnimationFrame(frame);
    const rawDt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;

    // Auto camera director runs smoothly & controls goal close-up slow-mo + Bokeh DoF
    const camOut = updateCamera(camera, camState, lastSnapshot, rawDt);
    const simDt = paused ? 0 : rawDt * userSpeed * camOut.timeScale;

    if (!paused && simDt > 0) {
      simClock += simDt;
      lastSnapshot = sim.step(simDt);
      const ev = lastSnapshot.events;

      if (ev.justKicked) playCue('kick');
      if (ev.justSaved) playCue('save');
      if (ev.justWhistled) playCue('whistle_start');
      if (ev.justSlid) stadium.spawnTurfSpray(lastSnapshot.ball.x, lastSnapshot.ball.z, 2.2, 1.0, 22);
      if (ev.justScored) {
        crowdExcitement = 1.0;
        stadium.triggerNetRipple(ev.goalSide, ev.goalHitZ, ev.goalHitY, 1.3);
        triggerGoalCloseup(camState, ev.goalSide, ev.goalScorer, 3.2);
        hud.showGoal(ev.goalScorer, lastSnapshot.score, lastSnapshot.teamCodes);
        playCue('goal');
      }

      const inCloseup = camState.mode === 'goal_closeup';
      for (const p of lastSnapshot.players) {
        const rig = rigs.get(p.key);
        const st = animStates.get(p.key);
        if (rig && st) {
          updatePlayerAnimation(
            rig, st,
            inCloseup ? { ...p, isActive: false, isCarrier: false } : p,
            lastSnapshot.ball, simDt, simClock, stadium.spawnTurfSpray,
          );
        }
      }
      updatePlayerAnimation(refRig, refAnim, lastSnapshot.referee, lastSnapshot.ball, simDt, simClock, null);

      // Authentic 3D ball rolling rotation + vertical contact shadow fade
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
      const bs = Math.max(0.42, 1 - lift * 0.14);
      ballShadow.scale.set(bs, bs, 1);
      ballShadow.material.opacity = Math.max(0.16, 0.78 - lift * 0.18);

      crowdExcitement = Math.max(0, crowdExcitement - rawDt * 0.3);
      stadium.updateStadium(rawDt, simClock, lastSnapshot.ball, crowdExcitement);
    } else {
      stadium.updateStadium(rawDt, simClock, lastSnapshot.ball, crowdExcitement);
    }

    hud.update(lastSnapshot, camState, rawDt);

    // Native razor-sharp MSAA during broadcast, genuine shallow BokehPass DoF on automatic Goal Close-up!
    if (camOut.dofEnabled) {
      bokehPass.uniforms.focus.value = camOut.focusDist;
      bokehPass.uniforms.aspect.value = camera.aspect;
      composer.render();
    } else {
      renderer.render(scene, camera);
    }

    window.__broadcast3d = {
      mode: camState.mode,
      dofEnabled: camOut.dofEnabled,
      focusDist: Number(camOut.focusDist.toFixed(2)),
      phase: lastSnapshot.phase,
      homeFormation: lastSnapshot.homeFormation,
      homeTactic: lastSnapshot.homeTactic,
      score: lastSnapshot.score,
      clockSec: Number(lastSnapshot.clockSec.toFixed(2)),
      ball: lastSnapshot.ball,
      tick: sim.getTick(),
    };
  }

  requestAnimationFrame(frame);
}

boot();
