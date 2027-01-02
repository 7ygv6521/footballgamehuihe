import * as T from 'three';
import { stadium, canvas, texture } from './field.js';
import { createKitContext, player } from './players.js';
import { createLiveStream } from './live-tape.js';
import { createMatchVFX, ACE_VFX_PALETTE } from './vfx.js';
import { match, resumeSecondHalf, queueSubstitution, cancelSubstitution, setFormation, setOrder, setLane, fastFinish, mappedMinute, applyShout, canShout, currentShoutWindow, ORDER_LABELS } from './sim/rules.mjs';
import { isMaverickNow } from './sim/world.mjs';
import { TUNING_GROUPS, TUNING_SPECS, TUNING_DEFAULTS, TUNING_STORAGE_KEY, normalizeTuning, countModifiedTuning, formatTuningSummary } from './sim/tuning.mjs';
import { initCloudTunerSync, saveCloudTunerConfig, normalizeCameraForCloud } from './cloud-tuner-sync.js';
import { getTeamBrain } from './sim/team-brain.mjs';
import { SANDBOX_PRESETS, buildSandboxMatchInput } from './sandbox-presets.js';
import { FORMATIONS_CATALOG } from '../../shared/catalog.js';
import { normalizeMatchInput, buildMatchOutput, OFF_PITCH_HOST_GLOBAL } from '../../shared/match-contract.js';
import { loadAudioManifest, unlockAudioEngine, playCue, syncBgm, getAudioPrefs, toggleSfx, toggleBgm } from '../audio/sfx-engine.js';

const $ = id => document.getElementById(id);
const V = (...a) => new T.Vector3(...a);
const clamp = (x, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, x));
const smooth = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const put = (id, text) => { const el = $(id); if (el && el.textContent !== text) el.textContent = text; };

const FORMATIONS = FORMATIONS_CATALOG;

function formatFootballClock(simSeconds, halfSecs) {
  const totalSim = Math.max(1, halfSecs * 2);
  const mappedSec = Math.min(95 * 60, (simSeconds / totalSim) * 90 * 60);
  const mm = Math.floor(mappedSec / 60);
  const ss = Math.floor(mappedSec % 60);
  if (mm >= 90) return '90+' + String(Math.min(5, mm - 90)) + '′';
  return String(mm).padStart(2, '0') + ':' + String(ss).padStart(2, '0');
}

function applyBadgeColors(el, kit) {
  if (!el || !kit) return;
  el.style.setProperty('--b', kit.crest || kit.shirt);
  el.style.setProperty('--f', kit.ink || '#ffffff');
  el.style.setProperty('--s', kit.trim || '#ffffff');
}

function makeMinimap(kits) {
  const ctx = $('map').getContext('2d');
  const dotColors = [
    kits[0].isLight ? '#f7fbff' : kits[0].shirt,
    kits[1].isLight ? '#f7fbff' : kits[1].shirt,
  ];
  return function drawMini(f) {
    const g = ctx, x = 13, y = 12, w = 326, h = 210;
    g.clearRect(0, 0, 352, 234);
    g.fillStyle = 'rgba(3,20,26,.58)';
    g.beginPath(); g.roundRect(0, 0, 352, 234, 9); g.fill();
    g.lineWidth = 1.75; g.strokeStyle = '#eefffcca';
    g.strokeRect(x, y, w, h);
    g.beginPath(); g.moveTo(176, 12); g.lineTo(176, 222); g.stroke();
    g.beginPath(); g.arc(176, 117, 28, 0, Math.PI * 2); g.stroke();
    for (const end of [0, 1]) {
      const sx = x + w * end, side = end ? -1 : 1;
      g.strokeRect(sx, 55, 51 * side, 124);
      g.strokeRect(sx, 89, 17 * side, 56);
      g.strokeRect(sx, 106, -6 * side, 22);
    }
    const dot = (a, b, r, color) => {
      g.fillStyle = color; g.beginPath();
      g.arc(x + clamp(a / 105) * w, y + clamp(b / 68) * h, r, 0, Math.PI * 2); g.fill();
    };
    const fp = f.p[f.focus];
    if (fp) dot(fp.x, fp.z, 11.2, '#57ffc8');
    for (const id in f.p) {
      const p = f.p[id]; if (!p) continue;
      const side = Number(id) > 100 ? 1 : 0;
      dot(p.x, p.z, 6.8, '#041321');
      dot(p.x, p.z, 5.2, dotColors[side]);
    }
    dot(f.ball[0], f.ball[2], 5.6, '#0b1326');
    dot(f.ball[0], f.ball[2], 4.2, '#ffdf53');
  };
}

// V6.2.3: EA Sports FC (FIFA Co-Op/Tele) & eFootball (Dynamic Wide) Anti-Dizziness Camera
// - Parallel-rail tracking (yaw span <5.5 deg instead of 43 deg trapezoid shear!)
// - 100% locked elevation, stand depth & FOV during open play (ZERO 5-axis coupled motion, ZERO zoom pumping!)
// - Generous center deadzone + zero ball-velocity reversal whip + hard pan speed & acceleration caps (true FIFA Ball Tracking Speed)
// - Frame-synced dt (eliminates 50Hz/60Hz dual-clock micro-judder) & camera shake off by default
const CAM_STORAGE_KEY = 'football_match3d_camera_v2';
const CAM_DEFAULTS = Object.freeze({
  schemaVer: 2,
  mode: 'parallel',   // 'parallel' (FIFA Tele Broadcast / PES Dynamic Wide) | 'broadcast' (gentle TV angle)
  height: 10,         // 0..20 (10 = ~20.6m FIFA Tele Broadcast elevation)
  zoom: 11,           // 0..20 (11 = ~45m pitch span golden framing; 0 = widest Co-Op panorama)
  trackSpeed: 8,      // 0..20 (EA FC Ball Tracking Speed; lower = calmer grass)
  shake: false,       // EA FC Camera Shake Visuals: Off by default for zero motion sickness
  playerScale: 1.14,  // 0.95..1.35 visual 3D player scale (1.14 = ~8.5-10% screen height like FIFA/eFootball)
  ballScale: 1.18,    // 1.00..2.20 visual 3D ball scale (1.18 = crisp proportional match to 1.14x player)
});

const VISUAL_SCALE_PRESETS = Object.freeze({
  fifa_gold:     { label: '🏆 FIFA/实况转播黄金档（默认推荐 · ~45m画幅 + 人1.14× + 球1.18×）', height: 10, zoom: 11, playerScale: 1.14, ballScale: 1.18 },
  tactical_wide: { label: '📋 教练战术大视野档（~54m宽画幅 + 人1.20× + 球1.24×）', height: 15, zoom: 5,  playerScale: 1.20, ballScale: 1.24 },
  realistic_1x:  { label: '🎯 1:1 写实物理近景档（~42m特写 + 人1.00× + 球1.08×）', height: 9,  zoom: 13, playerScale: 1.00, ballScale: 1.08 },
});

function loadCameraSettings() {
  const out = { ...CAM_DEFAULTS };
  try {
    const raw = localStorage.getItem(CAM_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed?.mode === 'parallel' || parsed?.mode === 'broadcast') out.mode = parsed.mode;
      if (Number.isFinite(Number(parsed?.height))) out.height = clamp(Math.round(Number(parsed.height)), 0, 20);
      if (Number.isFinite(Number(parsed?.zoom))) out.zoom = clamp(Math.round(Number(parsed.zoom)), 0, 20);
      if (Number.isFinite(Number(parsed?.trackSpeed))) out.trackSpeed = clamp(Math.round(Number(parsed.trackSpeed)), 0, 20);
      if (typeof parsed?.shake === 'boolean') out.shake = parsed.shake;
      if (Number.isFinite(Number(parsed?.playerScale))) out.playerScale = Number(clamp(Number(parsed.playerScale), 0.95, 1.35).toFixed(2));
      if (Number.isFinite(Number(parsed?.ballScale))) out.ballScale = Number(clamp(Number(parsed.ballScale), 1.0, 2.2).toFixed(2));
    }
    const qs = new URLSearchParams(location.search);
    if (qs.has('camHeight') && Number.isFinite(Number(qs.get('camHeight')))) out.height = clamp(Math.round(Number(qs.get('camHeight'))), 0, 20);
    if (qs.has('camZoom') && Number.isFinite(Number(qs.get('camZoom')))) out.zoom = clamp(Math.round(Number(qs.get('camZoom'))), 0, 20);
    if (qs.has('playerScale') && Number.isFinite(Number(qs.get('playerScale')))) out.playerScale = Number(clamp(Number(qs.get('playerScale')), 0.95, 1.35).toFixed(2));
    if (qs.has('ballScale') && Number.isFinite(Number(qs.get('ballScale')))) out.ballScale = Number(clamp(Number(qs.get('ballScale')), 1.0, 2.2).toFixed(2));
  } catch {}
  return out;
}

function saveCameraSettings(camCfg) {
  try {
    localStorage.setItem(CAM_STORAGE_KEY, JSON.stringify({
      schemaVer: 2,
      mode: camCfg.mode,
      height: camCfg.height,
      zoom: camCfg.zoom,
      trackSpeed: camCfg.trackSpeed,
      shake: Boolean(camCfg.shake),
      playerScale: Number(clamp(Number(camCfg.playerScale ?? 1.14), 0.95, 1.35).toFixed(2)),
      ballScale: Number(clamp(Number(camCfg.ballScale ?? 1.18), 1.0, 2.2).toFixed(2)),
    }));
  } catch {}
}

const activeCameraSettings = loadCameraSettings();

function follow(clip, camCfg = activeCameraSettings) {
  const cfg = camCfg || activeCameraSettings;
  let lastWallNow = performance.now();
  let initialized = false;
  let lastCut = -1;
  let lastReplay = false;
  let focusX = 52.5, focusZ = 34.0, focusY = 0.75;
  let velX = 0, velZ = 0;
  let curFov = 30.6;

  // C1 velocity-capped & acceleration-clamped smooth pursuit (exact FIFA/PES non-whipping pan feel)
  function stepCappedPursuit(pos, vel, target, maxSpeed, maxAccel, gain, dt) {
    const err = target - pos;
    const desVel = clamp(err * gain, -maxSpeed, maxSpeed);
    const dv = clamp(desVel - vel, -maxAccel * dt, maxAccel * dt);
    const nextVel = vel + dv;
    const nextPos = pos + nextVel * dt;
    return [nextPos, nextVel];
  }

  return (t, raw, cam, sun, replay, opts = {}) => {
    const nowMs = performance.now();
    const fallbackDt = (nowMs - lastWallNow) * 0.001;
    lastWallNow = nowMs;
    const stepDt = clamp(opts.frameDt > 0 ? opts.frameDt : fallbackDt, 0.001, 0.05);

    const bx = raw[0], by = raw[1], bz = raw[2];
    const cutVal = opts.cut ?? -1;
    const isReplay = Boolean(replay);

    const height01 = clamp((cfg.height ?? 10) / 20, 0, 1);
    const zoom01 = clamp((cfg.zoom ?? 11) / 20, 0, 1);
    const track01 = clamp((cfg.trackSpeed ?? 8) / 20, 0, 1);
    const isParallel = cfg.mode !== 'broadcast';

    // Pure ball-position aim (NO vx look-ahead!) — eliminates 6m backward whip whenever a pass is intercepted/deflected!
    const marginX = isReplay ? 6.0 : clamp(23.5 - zoom01 * 9.5, 11.5, 25.0);
    const rawAimX = clamp(bx, marginX, 105 - marginX);
    const zTrackRatio = isReplay ? 0.78 : (0.26 + zoom01 * 0.30);
    const rawAimZ = 34 + (clamp(bz, 2, 66) - 34) * zTrackRatio;
    // Lock vertical lookAt on ground plane during open play so high balls / bounces never bob the horizon!
    const rawAimY = isReplay ? (0.76 + clamp(by - 0.50, 0, 3.0) * 0.18) : 0.75;

    const jumpDist = Math.hypot(rawAimX - focusX, rawAimZ - focusZ);
    const hardReset = !initialized || (cutVal >= 0 && cutVal !== lastCut) || isReplay !== lastReplay || jumpDist > 34;
    if (hardReset) {
      focusX = rawAimX;
      focusZ = rawAimZ;
      focusY = rawAimY;
      velX = 0;
      velZ = 0;
      initialized = true;
      lastCut = cutVal;
      lastReplay = isReplay;
    } else {
      // Generous FIFA/PES center deadzone: short passes & midfield triangles leave background turf 100% still!
      const deadX = isReplay ? 1.2 : (7.0 - zoom01 * 2.4);
      const deadZ = isReplay ? 1.0 : (4.8 - zoom01 * 1.4);
      const errX = rawAimX - focusX;
      const errZ = rawAimZ - focusZ;
      const effX = Math.abs(errX) <= deadX
        ? focusX + errX * 0.04
        : focusX + Math.sign(errX) * (Math.abs(errX) - deadX * 0.96);
      const effZ = Math.abs(errZ) <= deadZ
        ? focusZ + errZ * 0.04
        : focusZ + Math.sign(errZ) * (Math.abs(errZ) - deadZ * 0.96);

      // Hard horizontal/vertical pan speed & acceleration caps (FIFA Ball Tracking Speed)
      const maxPanX = isReplay ? 16.0 : (6.8 + track01 * 7.8);
      const maxPanZ = isReplay ? 10.0 : (3.2 + track01 * 3.8);
      const maxAccX = isReplay ? 26.0 : (11.5 + track01 * 11.5);
      const maxAccZ = isReplay ? 18.0 : (7.5 + track01 * 7.5);
      const gainX = isReplay ? 3.2 : (1.18 + track01 * 1.25);
      const gainZ = isReplay ? 2.6 : (0.98 + track01 * 0.98);

      [focusX, velX] = stepCappedPursuit(focusX, velX, effX, maxPanX, maxAccX, gainX, stepDt);
      [focusZ, velZ] = stepCappedPursuit(focusZ, velZ, effZ, maxPanZ, maxAccZ, gainZ, stepDt);
      focusY += (rawAimY - focusY) * (1 - Math.exp(-2.2 * stepDt));
    }

    const cx = focusX, cy = focusY, cz = focusZ;

    // Parallel-Rail Gantry (FIFA Tele Broadcast / Co-Op & eFootball Dynamic Wide):
    // - default height=10, zoom=11 -> ay=20.6m, az=76.0m, fov=26.8° (~45m golden broadcast framing, players ~8.5-10% screen height!)
    // - zoom=0..5, height=15..20 -> ay=25-28m, az=80-84m, fov=29-31° (full Co-Op tactical wide view!)
    const railFactor = isReplay ? 0.74 : (isParallel ? 0.94 : 0.72);
    const ax = 52.5 + (cx - 52.5) * railFactor;
    const ay = isReplay ? 13.8 : (15.5 + height01 * 13.0 - zoom01 * 2.5);
    const az = isReplay ? 77.0 : (78.5 + height01 * 5.5 - zoom01 * 9.5);

    // Camera shake strictly off by default (EA FC Accessibility: Camera Shake Off)
    const sh = cfg.shake ? opts.shakeOff : null;
    const sx = sh ? sh[0] : 0, sy = sh ? sh[1] : 0, sz = sh ? sh[2] : 0;
    cam.position.set(ax + sx, ay + sy, az + sz);
    cam.lookAt(cx, cy, cz);

    // 100% LOCKED tactical FOV in open play (ZERO box-zoom pumping, ZERO ball-speed breathing!)
    const targetFov = isReplay ? 22.0 : clamp(31.0 - zoom01 * 7.6, 22.0, 31.5);
    if (hardReset) {
      curFov = targetFov;
    } else {
      curFov += (targetFov - curFov) * (1 - Math.exp(-4.0 * stepDt));
    }
    cam.fov = curFov;
    cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
    sun.target.position.set(cx, 0, cz); sun.position.set(cx + 30, 41, cz + 17);
    return 0;
  };
}

function replayLens(clip, t, cam, view, g) {
  const start = clip.ballAt(g.time), end = clip.ballAt(g.finish);
  const dx = end[0] - start[0], dz = end[2] - start[2], d = Math.max(1, Math.hypot(dx, dz));
  const dir = end[0] < 52.5 ? -1 : 1, side = end[2] >= 34 ? 1 : -1;
  const u = smooth((t - g.time + 0.14) / (g.finish - g.time + 0.32));
  const bx = clip.ballAt(t);
  const a = clip.ballAt(Math.max(g.time - 0.9, t - 0.135)), b = clip.ballAt(Math.min(clip.duration, g.finish + 0.65, t + 0.135));
  const x = (a[0] + b[0] + 2 * bx[0]) * 0.25, z = (a[2] + b[2] + 2 * bx[2]) * 0.25;
  let tx = x, ty = 0.84, tz = z;
  if (view === 1) {
    const dist = 16 + d * 0.52;
    cam.position.set((start[0] + end[0]) * 0.5 - 2 * dir, 5.4, (start[2] + end[2]) * 0.5 + dist);
    cam.fov = 28 + Math.min(7, d * 0.26);
    tx = x * 0.44 + (start[0] + dx * (0.34 + 0.34 * u)) * 0.56;
    tz = z * 0.44 + (start[2] + dz * (0.34 + 0.34 * u)) * 0.56;
  } else {
    cam.position.set(end[0] + dir * 4.2, 2.5, 34 + side * 8.4);
    tx = x * 0.68 + (end[0] - dir * 2) * 0.32;
    tz = z * 0.68 + 34 * 0.32;
    cam.fov = 31 + 4 * u;
  }
  cam.lookAt(tx, ty + clamp(bx[1] - 0.65, 0, 2) * 0.48, tz);
  cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
}

function footballMesh(scene) {
  const ico = new T.IcosahedronGeometry(1, 0).attributes.position;
  const vertices = [], facets = [], panels = [], hexagons = [];
  for (let j = 0; j < ico.count; j++) {
    const v = V().fromBufferAttribute(ico, j);
    let index = vertices.findIndex(q => q.distanceToSquared(v) < 0.00001);
    if (index < 0) { index = vertices.push(v) - 1; panels.push(new Set()); }
    facets.push(index);
  }
  const corner = (a, b) => vertices[a].clone().lerp(vertices[b], 1 / 3).normalize();
  for (let j = 0; j < facets.length; j += 3) {
    const h = [];
    for (let k = 0; k < 3; k++) {
      const a = facets[j + k], b = facets[j + (k + 1) % 3];
      panels[a].add(b); panels[b].add(a);
      h.push(corner(a, b), corner(b, a));
    }
    hexagons.push(h);
  }
  const pts = [], ns = [], cols = [];
  function patch(edge, hub, base) {
    const rgb = new T.Color(base);
    const vert = v => {
      const z = v.clone().normalize(); ns.push(...z.toArray());
      pts.push(...z.multiplyScalar(0.112).toArray()); cols.push(rgb.r, rgb.g, rgb.b);
    };
    const tri = (a, b, c, depth) => {
      if (depth === 0) { vert(a); vert(b); vert(c); return; }
      const m = a.clone().lerp(b, 0.5), n = b.clone().lerp(c, 0.5), o = c.clone().lerp(a, 0.5);
      tri(a, m, o, depth - 1); tri(m, b, n, depth - 1); tri(o, n, c, depth - 1); tri(m, n, o, depth - 1);
    };
    for (let j = 0; j < edge.length; j++) {
      const a = edge[j].clone().lerp(hub, 0.011), b = edge[(j + 1) % edge.length].clone().lerp(hub, 0.011);
      tri(hub, a, b, 2);
    }
  }
  panels.forEach((s, i) => {
    const n = vertices[i], east = V(0, 1, 0).cross(n).normalize(), north = n.clone().cross(east);
    const ang = v => Math.atan2(north.dot(v), east.dot(v));
    const edge = Array.from(s, j => corner(i, j)).sort((a, b) => ang(a) - ang(b));
    patch(edge, n, 0x0c1424);
  });
  for (const h of hexagons) patch(h, h.reduce((a, b) => a.add(b), V()).normalize(), 0xffffff);
  const g = new T.BufferGeometry();
  for (const [k, a] of [['position', pts], ['normal', ns], ['color', cols]]) g.setAttribute(k, new T.Float32BufferAttribute(a, 3));
  const VISUAL_BALL_SCALE = clamp(Number(activeCameraSettings.ballScale ?? 1.18), 1.0, 2.2);
  const m = new T.Mesh(g, new T.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.34,
    metalness: 0.02,
    emissive: new T.Color(0x28303d),
    emissiveIntensity: 0.52,
  }));
  m.add(new T.Mesh(new T.SphereGeometry(0.111, 24, 16), new T.MeshBasicMaterial({ color: 0xd8dfe8 })));
  const edge = new T.Mesh(new T.SphereGeometry(0.123, 24, 16), new T.MeshBasicMaterial({ side: T.BackSide, color: 0x0d1824 }));
  m.add(edge);
  m.scale.setScalar(VISUAL_BALL_SCALE);
  m.userData.edge = edge;
  m.userData.visualScale = VISUAL_BALL_SCALE;
  m.userData.visualYLift = 0.112 * (VISUAL_BALL_SCALE - 1);
  // Subtle airborne drop-spot locator ring (minimal when rolling on grass so the ball never looks oversized, clear when airborne!)
  const ringGeom = new T.RingGeometry(0.18, 0.25, 28);
  ringGeom.rotateX(-Math.PI / 2);
  const ringMat = new T.MeshBasicMaterial({
    color: 0xfff3a1,
    transparent: true,
    opacity: 0.16,
    depthWrite: false,
    fog: false,
  });
  const groundRing = new T.Mesh(ringGeom, ringMat);
  groundRing.position.set(0, 0.032, 0);
  scene.add(groundRing);
  m.userData.groundRing = groundRing;
  m.castShadow = true; scene.add(m);
  return m;
}

const TIER_SPECS = Object.freeze({
  desktop:      { antialias: true,  powerPreference: 'high-performance', lite: false, atlasSize: 1024, shadowEnabled: true,  shadowSize: 2048, shadowType: T.PCFShadowMap,   steps: [1600, 1280, 960], maxAniso: 4 },
  desktop_igpu: { antialias: true,  powerPreference: 'default',          lite: false, atlasSize: 1024, shadowEnabled: true,  shadowSize: 1024, shadowType: T.BasicShadowMap, steps: [1280, 1024, 854], maxAniso: 2 },
  tablet:       { antialias: false, powerPreference: 'default',          lite: true,  atlasSize: 1024, shadowEnabled: true,  shadowSize: 1024, shadowType: T.BasicShadowMap, steps: [1280, 1024, 854], maxAniso: 2 },
  phone:        { antialias: false, powerPreference: 'default',          lite: true,  atlasSize: 1024, shadowEnabled: true,  shadowSize: 512,  shadowType: T.BasicShadowMap, steps: [960, 800, 720],   maxAniso: 1 },
  safe:         { antialias: false, powerPreference: 'low-power',        lite: true,  atlasSize: 512,  shadowEnabled: false, shadowSize: 512,  shadowType: T.BasicShadowMap, steps: [960, 800, 640],   maxAniso: 1 },
});

function detectInitialTier(searchStr = location.search) {
  const q = new URLSearchParams(searchStr);
  const forced = (q.get('gpu') || '').toLowerCase();
  if (forced === '2d' || forced in TIER_SPECS) return forced;

  const ua = navigator.userAgent || '';
  const isAndroid = /Android/i.test(ua);
  const isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && (navigator.maxTouchPoints || 0) > 1);
  const isMobileUA = isAndroid || isIOS || /Mobile|Tablet|HarmonyOS|OpenHarmony|MIUI|HyperOS|Pad|Silk|Kindle/i.test(ua);
  const isCoarseTouch = (navigator.maxTouchPoints || 0) > 1 && Boolean(window.matchMedia?.('(pointer: coarse)')?.matches);
  const isTouch = isMobileUA || isCoarseTouch;
  const minDim = Math.min(window.innerWidth || 1280, window.innerHeight || 720);
  const maxDim = Math.max(window.innerWidth || 1280, window.innerHeight || 720);
  const devMem = Number(navigator.deviceMemory || 0);
  const lowMem = devMem > 0 && devMem <= 4;

  // Distinguish Phone vs Android/iOS Tablet (e.g., Redmi Pad 2 Pro @ 1280x800 landscape!) instead of misclassifying tablets as discrete-GPU PCs
  if ((isTouch && minDim < 620) || maxDim < 860) return 'phone';
  if (isTouch) return 'tablet';
  if (lowMem) return 'desktop_igpu';
  return 'desktop';
}

function inspectGpuInfo(renderer) {
  const gl = renderer.getContext();
  let gpuRenderer = '';
  try {
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    gpuRenderer = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '') : String(gl.getParameter(gl.RENDERER) || '');
  } catch {}
  const isWebGL2 = Boolean(renderer.capabilities?.isWebGL2);
  const maxTextureSize = Number(renderer.capabilities?.maxTextureSize || 4096);
  const isSoftware = /SwiftShader|llvmpipe|Software|Softpipe|Microsoft Basic Render|Mesa OffScreen/i.test(gpuRenderer);
  const isMobileGpu = /Adreno|Mali|PowerVR|Apple GPU|Immortalis|Xclipse|Maleoon|Tegra|Vivante|VideoCore/i.test(gpuRenderer);
  const isIntegratedPc = /Intel\(R\)\s*(HD|UHD|Iris)|AMD Radeon\(TM\) Graphics|Radeon Vega/i.test(gpuRenderer);
  return { gpuRenderer, isWebGL2, maxTextureSize, isSoftware, isMobileGpu, isIntegratedPc };
}

function collectTextureAudit(scene, extra = []) {
  const isPot = n => n > 0 && (n & (n - 1)) === 0;
  const set = new Set(extra.filter(Boolean));
  scene.traverse(obj => {
    const mats = Array.isArray(obj.material) ? obj.material : obj.material ? [obj.material] : [];
    for (const m of mats) {
      if (m?.map) set.add(m.map);
      if (m?.userData?.extraTextures) for (const et of m.userData.extraTextures) if (et) set.add(et);
    }
  });
  let mb = 0, allPot = true;
  for (const tex of set) {
    const w = tex.image?.width || 0, h = tex.image?.height || 0;
    if (!isPot(w) || !isPot(h)) allPot = false;
    mb += (w * h * 4 * (tex.generateMipmaps ? 1.333 : 1)) / (1024 * 1024);
  }
  return { textureCount: set.size, textureMB: Number(mb.toFixed(2)), allTexturesPot: allPot };
}

function createFallback2DRenderer(clip, cfg) {
  const el = $('pitch2d');
  const W = 1280, H = 720;
  el.width = W;
  el.height = H;
  const ctx = el.getContext('2d');

  // Pitch geometry mapped cleanly inside 16:9 viewport with generous broadcast margins for top/bottom HUDs
  const padX = 86, padTop = 76, padBot = 86;
  const pw = W - padX * 2;
  const ph = H - padTop - padBot;
  const sx = x => padX + clamp(x / 105, -0.05, 1.05) * pw;
  const sz = z => padTop + clamp(z / 68, -0.05, 1.05) * ph;

  // Pre-render static broadcast turf + chalk lines ONCE into an offscreen canvas for <1ms live frame time
  const bg = canvas(W, H);
  const g = bg.getContext('2d');
  const gradBg = g.createRadialGradient(W * 0.5, H * 0.5, 140, W * 0.5, H * 0.5, W * 0.72);
  gradBg.addColorStop(0, '#143824');
  gradBg.addColorStop(1, '#071512');
  g.fillStyle = gradBg;
  g.fillRect(0, 0, W, H);

  // Subtle stadium track border
  g.fillStyle = '#1d4d2c';
  g.fillRect(padX - 24, padTop - 18, pw + 48, ph + 36);

  // Alternating mowed grass stripes
  const stripes = 18;
  const stripeW = pw / stripes;
  for (let i = 0; i < stripes; i++) {
    g.fillStyle = i % 2 === 0 ? '#2b8240' : '#319048';
    g.fillRect(padX + i * stripeW, padTop, stripeW + 0.5, ph);
  }
  // Subtle pitch vignette lighting
  const turfGlow = g.createRadialGradient(W * 0.5, H * 0.48, 60, W * 0.5, H * 0.5, pw * 0.62);
  turfGlow.addColorStop(0, 'rgba(255,255,230,0.06)');
  turfGlow.addColorStop(1, 'rgba(0,18,8,0.16)');
  g.fillStyle = turfGlow;
  g.fillRect(padX, padTop, pw, ph);

  // Crisp FIFA chalk markings
  g.strokeStyle = 'rgba(246,252,238,0.92)';
  g.fillStyle = 'rgba(246,252,238,0.92)';
  g.lineWidth = 2.4;
  g.strokeRect(padX, padTop, pw, ph);
  // Halfway line & center circle
  g.beginPath();
  g.moveTo(sx(52.5), padTop);
  g.lineTo(sx(52.5), padTop + ph);
  g.stroke();
  const rCenterX = (9.15 / 105) * pw;
  const rCenterY = (9.15 / 68) * ph;
  g.beginPath();
  g.ellipse(sx(52.5), sz(34), rCenterX, rCenterY, 0, 0, Math.PI * 2);
  g.stroke();
  g.beginPath();
  g.arc(sx(52.5), sz(34), 3.4, 0, Math.PI * 2);
  g.fill();

  // Penalty boxes, 6-yard boxes, penalty spots, arcs, corner arcs & goals
  for (const end of [0, 1]) {
    const dir = end ? -1 : 1;
    const gx = end ? padX + pw : padX;
    const penW = (16.5 / 105) * pw * dir;
    const penH = (40.32 / 68) * ph;
    const sixW = (5.5 / 105) * pw * dir;
    const sixH = (18.32 / 68) * ph;
    g.strokeRect(gx, sz(13.84), penW, penH);
    g.strokeRect(gx, sz(24.84), sixW, sixH);
    const spotX = sx(end ? 94 : 11);
    g.beginPath();
    g.arc(spotX, sz(34), 3.1, 0, Math.PI * 2);
    g.fill();
    g.beginPath();
    g.ellipse(spotX, sz(34), rCenterX, rCenterY, 0, end ? Math.PI - 0.92 : -0.92, end ? Math.PI + 0.92 : 0.92);
    g.stroke();

    // Goalmouth frame & net fill
    const netDepth = 16;
    const netX = end ? gx : gx - netDepth;
    const netTop = sz(30.34), netBot = sz(37.66);
    g.fillStyle = 'rgba(255,255,255,0.16)';
    g.fillRect(netX, netTop, netDepth, netBot - netTop);
    g.strokeStyle = 'rgba(255,255,255,0.95)';
    g.lineWidth = 2.6;
    g.strokeRect(netX, netTop, netDepth, netBot - netTop);
    g.lineWidth = 2.4;
    g.strokeStyle = 'rgba(246,252,238,0.92)';
    g.fillStyle = 'rgba(246,252,238,0.92)';
  }

  function project2D(x, y, z) {
    const px = sx(x);
    const py = sz(z) - Math.max(0, y || 0) * 14;
    return {
      visible: true,
      xPct: (px / W) * 100,
      yPct: (py / H) * 100,
    };
  }

  function draw(f, t, replay, goal) {
    if (!ctx) return { protagOn: false, owner: null, zoom4D: 0 };
    ctx.drawImage(bg, 0, 0);

    // Subtle goal highlight pulse on scoring net
    if (goal?.point) {
      const rightEnd = goal.point[0] > 52.5;
      const gx = rightEnd ? padX + pw : padX - 18;
      ctx.fillStyle = 'rgba(118,244,197,0.34)';
      ctx.fillRect(gx, sz(29.5), 18, sz(38.5) - sz(29.5));
    }

    // 3B Off-ball run dashed arrows on turf
    if (f.runArrows?.length && !goal && !replay) {
      ctx.save();
      ctx.setLineDash([7, 6]);
      ctx.lineWidth = 2.4;
      for (const a of f.runArrows) {
        const ax = sx(a.x0), az = sz(a.z0), bx = sx(a.x1), bz = sz(a.z1);
        const col = cfg.kits[a.side ? 1 : 0]?.accent || '#76f4c5';
        ctx.strokeStyle = col;
        ctx.globalAlpha = 0.56;
        ctx.beginPath();
        ctx.moveTo(ax, az);
        ctx.lineTo(bx, bz);
        ctx.stroke();
        const ang = Math.atan2(bz - az, bx - ax);
        ctx.setLineDash([]);
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.moveTo(bx, bz);
        ctx.lineTo(bx - 10 * Math.cos(ang - 0.48), bz - 10 * Math.sin(ang - 0.48));
        ctx.lineTo(bx - 10 * Math.cos(ang + 0.48), bz - 10 * Math.sin(ang + 0.48));
        ctx.closePath();
        ctx.fill();
        ctx.setLineDash([7, 6]);
      }
      ctx.restore();
    }

    // Ball comet trail
    const trailPts = [];
    for (let i = 10; i >= 0; i--) {
      const st = Math.max(0, t - i * 0.045);
      if (clip.cutBetween(st, t)) continue;
      const b = clip.ballAt(st);
      trailPts.push([sx(b[0]), sz(b[2]) - Math.min(4.5, b[1]) * 11]);
    }
    if (trailPts.length >= 2) {
      const hot = (f.ballSpeed || 0) >= 18;
      for (let i = 1; i < trailPts.length; i++) {
        const frac = i / trailPts.length;
        ctx.strokeStyle = hot ? `rgba(255,156,42,${(frac * 0.72).toFixed(2)})` : `rgba(235,252,255,${(frac * 0.42).toFixed(2)})`;
        ctx.lineWidth = (hot ? 7.5 : 4.5) * frac;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(trailPts[i - 1][0], trailPts[i - 1][1]);
        ctx.lineTo(trailPts[i][0], trailPts[i][1]);
        ctx.stroke();
      }
    }

    const [bx, by, bz] = f.ball;
    const owner = f.p[f.own];
    const protagOn = Boolean(owner && f.held && !goal && !replay && Math.hypot(owner.x - bx, owner.z - bz) < 2.4);

    // Draw players sorted front-to-back by z
    const list = [];
    for (const id of clip.ids) {
      const p = f.p[id];
      if (p) list.push({ id, p });
    }
    list.sort((a, b) => a.p.z - b.p.z);

    for (const { id, p } of list) {
      const side = id > 100 ? 1 : 0;
      const kit = cfg.kits[side];
      const px = sx(p.x), py = sz(p.z);
      const isOwner = protagOn && id === f.own;

      // Ground contact shadow
      ctx.fillStyle = 'rgba(4,16,9,0.42)';
      ctx.beginPath();
      ctx.ellipse(px, py + 7, 13, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Active ball-carrier halo ring
      if (isOwner) {
        const pulse = 17 + Math.sin(t * 9) * 2.2;
        ctx.strokeStyle = kit.accent || '#76f4c5';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.arc(px, py, pulse, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Facing direction wedge (yaw: 0 = +z, PI/2 = +x -> standard atan2(x, z))
      const yaw = Number.isFinite(p.yaw) ? p.yaw : 0;
      const fx = Math.sin(yaw), fz = Math.cos(yaw);
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      ctx.beginPath();
      ctx.moveTo(px + fx * 17, py + fz * 17);
      ctx.lineTo(px + fx * 10 - fz * 4.5, py + fz * 10 + fx * 4.5);
      ctx.lineTo(px + fx * 10 + fz * 4.5, py + fz * 10 - fx * 4.5);
      ctx.closePath();
      ctx.fill();

      // Jersey disk + trim + captain gold ring
      const fillCol = p.keeper ? kit.gk : kit.shirt;
      ctx.fillStyle = fillCol;
      ctx.beginPath();
      ctx.arc(px, py, 12.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = p.isCaptain ? '#ffd54f' : (kit.trim || '#ffffff');
      ctx.lineWidth = p.isCaptain ? 3.0 : 2.1;
      ctx.stroke();

      // Jersey number
      ctx.fillStyle = p.keeper ? '#0d223c' : (kit.ink || '#ffffff');
      ctx.font = '900 11px Arial,sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(p.num ?? (id % 100)), px, py + 0.5);
    }

    // Ball shadow & airborne-scaled football
    const bpx = sx(bx), bpz = sz(bz);
    const lift = Math.min(4.8, Math.max(0, by));
    const ballR = 6.2 + lift * 1.15;
    ctx.fillStyle = 'rgba(3,12,8,0.48)';
    ctx.beginPath();
    ctx.ellipse(bpx + lift * 1.5, bpz + 3 + lift * 0.9, 6.2 + lift * 0.6, 3.8 + lift * 0.35, 0, 0, Math.PI * 2);
    ctx.fill();

    const bpy = bpz - lift * 11;
    ctx.fillStyle = '#fffef8';
    ctx.beginPath();
    ctx.arc(bpx, bpy, ballR, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#121b28';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.fillStyle = '#182230';
    ctx.beginPath();
    ctx.arc(bpx, bpy, ballR * 0.36, 0, Math.PI * 2);
    ctx.fill();

    return { protagOn, owner, zoom4D: 0 };
  }

  return { el, draw, project2D };
}

function createSceneRig(clip, cfg, opts = {}) {
  const requestedTier = opts.tier || detectInitialTier();
  let tier = requestedTier in TIER_SPECS ? requestedTier : 'desktop';
  let spec = TIER_SPECS[tier];

  const makeRenderer = s => {
    const r = new T.WebGLRenderer({
      antialias: s.antialias,
      powerPreference: s.powerPreference,
      alpha: false,
      depth: true,
      stencil: false,
      failIfMajorPerformanceCaveat: false,
    });
    // Explicitly pin pixelRatio to 1 so setSize(steps[level], ...) never inflates by 2.5x-3x DPR on Android pads/phones!
    r.setPixelRatio(1);
    return r;
  };

  let renderer = makeRenderer(spec);
  let gpuInfo = inspectGpuInfo(renderer);

  // Post-context GPU reality check: catches Android tablets using Chrome "Desktop Site" UA (Adreno/Mali!) and SwiftShader/iGPU PCs
  if (!opts.lockedTier && tier === 'desktop') {
    let downgraded = null;
    if (gpuInfo.isSoftware) downgraded = 'safe';
    else if (gpuInfo.isMobileGpu || gpuInfo.maxTextureSize < 4096) downgraded = 'tablet';
    else if (gpuInfo.isIntegratedPc || !gpuInfo.isWebGL2) downgraded = 'desktop_igpu';

    if (downgraded) {
      const nextSpec = TIER_SPECS[downgraded];
      // Recreate tiny empty context BEFORE building any meshes/textures if antialias must be turned OFF!
      if (spec.antialias && !nextSpec.antialias) {
        renderer.dispose();
        renderer = makeRenderer(nextSpec);
        gpuInfo = inspectGpuInfo(renderer);
      }
      tier = downgraded;
      spec = nextSpec;
    }
  }

  const cam = new T.PerspectiveCamera(25, 16 / 9, 0.065, 245);
  const scene = new T.Scene();
  renderer.domElement.id = 'pitch';
  if (opts.startHidden) renderer.domElement.hidden = true;
  $('picture').prepend(renderer.domElement);

  const shadowEnabled = Boolean(spec.shadowEnabled);
  renderer.shadowMap.enabled = shadowEnabled;
  renderer.shadowMap.type = spec.shadowType;
  scene.background = new T.Color(0x9ec9ec);
  scene.fog = new T.FogExp2(0xc5d5df, 0.00445);

  const sun = new T.DirectionalLight(0xffebce, 2.16);
  scene.add(sun, sun.target);
  sun.castShadow = shadowEnabled;
  Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 28, bottom: -28, near: 1, far: 122 });
  const maxAniso = Math.min(spec.maxAniso, renderer.capabilities.getMaxAnisotropy?.() || 1);
  const shadowSize = Math.min(spec.shadowSize, gpuInfo.maxTextureSize);
  sun.shadow.mapSize.set(shadowSize, shadowSize);
  sun.shadow.normalBias = 0.018;
  sun.shadow.bias = -0.00015;
  scene.add(new T.HemisphereLight(0xe4f3ff, 0x9baf8b, 1.61));
  const rim = new T.DirectionalLight(0xfff5de, 1);
  rim.position.set(-8, 6, -5);
  scene.add(rim);

  const animate = stadium(scene, { openCameraBay: true, lite: spec.lite });
  const lens = follow(clip);
  const ball = footballMesh(scene);
  ball.castShadow = shadowEnabled;

  const kitCtx = createKitContext(cfg.kits, [
    [...cfg.rosters[0], ...cfg.benches[0]],
    [...cfg.rosters[1], ...cfg.benches[1]],
  ], { lite: spec.lite, atlasSize: spec.atlasSize, noShadow: !shadowEnabled });
  // Clamp anisotropy on all scene textures to device capability & tier ceiling
  scene.traverse(obj => {
    const mats = Array.isArray(obj.material) ? obj.material : obj.material ? [obj.material] : [];
    for (const m of mats) {
      if (m.map) m.map.anisotropy = Math.min(m.map.anisotropy || 1, maxAniso);
      if (m.userData?.extraTextures) {
        for (const et of m.userData.extraTextures) if (et) et.anisotropy = Math.min(et.anisotropy || 1, maxAniso);
      }
    }
  });
  kitCtx.atlas.anisotropy = Math.min(kitCtx.atlas.anisotropy || 1, maxAniso);

  const homeAccentHex = new T.Color(cfg.kits[0].accent).getHex();
  const awayAccentHex = new T.Color(cfg.kits[1].accent).getHex();

  const marker = new T.Group();
  for (const [size, colour, y] of [[0.31, 0x13202d, 0], [0.224, 0xffef8f, 0.022]]) {
    const geom = new T.BufferGeometry(), s = size;
    geom.setAttribute('position', new T.Float32BufferAttribute([0, -s * 0.55, 0, s, s * 0.73, 0, -s, s * 0.73, 0], 3));
    const mesh = new T.Mesh(geom, new T.MeshBasicMaterial({ color: colour, side: T.DoubleSide, fog: false }));
    mesh.position.set(0, y, y); marker.add(mesh);
  }
  scene.add(marker);

  const caution = new T.Group();
  for (const [w, h, c, offset] of [[0.40, 0.57, 0x121d2b, 0], [0.32, 0.49, 0xff2844, 0.008]]) {
    const pane = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: c, fog: false }));
    pane.position.z = offset; caution.add(pane);
  }
  scene.add(caution);

  const vfx = createMatchVFX(scene);

  const sc = canvas(64, 64), sg = sc.getContext('2d');
  const grad = sg.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(4,15,9,.69)'); grad.addColorStop(0.32, 'rgba(4,16,10,.34)'); grad.addColorStop(1, 'rgba(4,15,9,0)');
  sg.fillStyle = grad; sg.fillRect(0, 0, 64, 64);
  const shadow = new T.InstancedMesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: texture(sc, false, { srgb: true, anisotropy: 1 }), transparent: true, depthWrite: false }), 23);
  shadow.frustumCulled = false; scene.add(shadow);
  const dummy = new T.Object3D(); dummy.rotation.x = -Math.PI / 2;
  const patchShadow = (i, x, z, s) => { dummy.position.set(x, 0.015, z); dummy.scale.set(s, s * 0.75, 1); dummy.updateMatrix(); shadow.setMatrixAt(i, dummy.matrix); };

  const actors = new Map();
  const frustum = new T.Frustum(), bound = new T.Sphere(V(), 4.5), pv = new T.Matrix4();
  const projVec = V(), spinAxis = V(), upAxis = V(0, 1, 0), deltaQ = new T.Quaternion();
  let prevBallX = 52.5, prevBallZ = 34, prevCut = -1, prevSampleT = -1;
  let lastZoom4D = 0;
  let contextLost = false;
  let disposed = false;

  const onLost = e => {
    if (e?.preventDefault) e.preventDefault();
    if (disposed) return;
    contextLost = true;
    opts.onContextLost?.();
  };
  const onRestored = () => {
    if (disposed) return;
    contextLost = false;
    // Re-upload all CPU-backed DataTextures & materials cleanly after GPU context restore!
    const markTex = tex => { if (tex) tex.needsUpdate = true; };
    markTex(kitCtx.atlas);
    scene.traverse(obj => {
      const mats = Array.isArray(obj.material) ? obj.material : obj.material ? [obj.material] : [];
      for (const m of mats) {
        markTex(m.map);
        if (m.userData?.extraTextures) for (const et of m.userData.extraTextures) markTex(et);
        m.needsUpdate = true;
      }
    });
    renderer.shadowMap.needsUpdate = true;
    opts.onContextRestored?.();
  };
  renderer.domElement.addEventListener('webglcontextlost', onLost, false);
  renderer.domElement.addEventListener('webglcontextrestored', onRestored, false);

  const steps = spec.steps;
  let level = 0, avg = 0, samples = 0, fast = 0;
  if (tier === 'desktop' && innerWidth < 1200) level = 1;
  const resize = () => renderer.setSize(steps[level], Math.round(steps[level] * 9 / 16), false);
  resize();

  function budget(dt) {
    if (dt > 250 || contextLost || disposed) return;
    avg += dt;
    if (++samples < 60) return;
    const ms = avg / samples; avg = 0; samples = 0;
    fast = ms < 19 ? fast + 1 : 0;
    const minLevel = tier === 'desktop' && innerWidth < 1200 ? 1 : 0;
    const next = clamp(level + (ms > 36 ? 1 : fast >= 5 ? -1 : 0), minLevel, steps.length - 1);
    if (next !== level) { level = next; fast = 0; resize(); }
  }

  function project3D(x, y, z) {
    projVec.set(x, y, z).project(cam);
    return {
      visible: projVec.z >= -1 && projVec.z <= 1,
      xPct: (projVec.x * 0.5 + 0.5) * 100,
      yPct: (-projVec.y * 0.5 + 0.5) * 100,
    };
  }

  function isContextLost() {
    if (disposed || contextLost) return true;
    try { return Boolean(renderer.getContext()?.isContextLost?.()); } catch { return true; }
  }

  function draw(f, t, replay, goal, frameDt = 0.016, fxOpts = null) {
    if (isContextLost()) return { protagOn: false, owner: null, zoom4D: lastZoom4D, lost: true };
    lastZoom4D = lens(t, f.ball, cam, sun, replay, {
      cut: f.cut,
      frameDt,
      ballSpeed: f.ballSpeed || 0,
      camHint: f.camHint || 0,
      bulletActive: Boolean(fxOpts?.bulletActive),
      shakeOff: fxOpts?.shakeOff || null,
    });
    if (replay?.goal && replay.view) replayLens(clip, t, cam, replay.view, replay.goal);

    frustum.setFromProjectionMatrix(pv.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
    const targetPlayerScale = clamp(Number(activeCameraSettings.playerScale ?? 1.14), 0.95, 1.35);
    kitCtx.playerScale = targetPlayerScale;
    let count = 0;
    for (const id of clip.ids) {
      const p = f.p[id];
      let actor = actors.get(id);
      if (!p) { if (actor) actor.root.visible = false; continue; }
      bound.center.set(p.x, 1, p.z);
      if (!frustum.intersectsSphere(bound)) { if (actor) actor.root.visible = false; continue; }
      if (!actor || actor.isKeeper !== p.keeper || actor.uid !== p.uid || actor.isCaptain !== Boolean(p.isCaptain)) {
        if (actor) {
          scene.remove(actor.root);
          actor.mesh?.geometry?.dispose?.();
        }
        actor = player(id, scene, p.keeper, kitCtx, p);
        actor.isKeeper = p.keeper;
        actor.uid = p.uid;
        actor.isCaptain = Boolean(p.isCaptain);
        actors.set(id, actor);
      }
      actor.root.visible = true;
      actor.pose(p, f.poseTime ?? t);
      patchShadow(count++, p.x, p.z, 1.28 * targetPlayerScale);
      // Knee-slide celebration grass spray
      if (p.scorer && p.celebKind === 0 && p.celebrationTime > 0.55 && p.celebrationTime < 1.95 && frameDt > 0.001 && Math.random() < 0.45) {
        vfx.spawnGrass(p.x, p.z, 3, 2.0, 1.4);
      }
    }

    const [bx, by, bz] = f.ball;
    const targetBallScale = clamp(Number(activeCameraSettings.ballScale ?? 1.18), 1.0, 2.2);
    if (Math.abs((ball.userData.visualScale || 1.18) - targetBallScale) > 1e-3) {
      ball.scale.setScalar(targetBallScale);
      ball.userData.visualScale = targetBallScale;
      ball.userData.visualYLift = 0.112 * (targetBallScale - 1);
    }
    const ballYLift = ball.userData.visualYLift || 0;
    ball.position.set(bx, by + ballYLift, bz);
    ball.userData.edge.scale.setScalar(0.94 + 0.10 * smooth((cam.position.distanceTo(ball.position) - 16) / 26));
    const groundRing = ball.userData.groundRing;
    if (groundRing) {
      const airH = Math.max(0, by - 0.15);
      const ringBase = clamp(targetBallScale * 0.84, 0.78, 1.35);
      groundRing.position.set(bx, 0.032, bz);
      groundRing.scale.setScalar(ringBase * (1.0 + Math.min(0.85, airH * 0.24)));
      groundRing.material.opacity = clamp(0.14 + airH * 0.28, 0.14, 0.58);
      groundRing.material.color.setHex(airH > 0.38 ? 0xffe26a : 0xfff8c9);
    }

    // True 3D ball quaternion spin integration (rolling + real airborne Magnus side-spin & topspin dip)
    if (prevCut === f.cut && prevSampleT >= 0 && Math.abs(t - prevSampleT) < 0.35) {
      const dtSpin = t - prevSampleT;
      const dx = bx - prevBallX, dz = bz - prevBallZ;
      const stepDist = Math.hypot(dx, dz);
      if (by < 0.30 && stepDist > 1e-4) {
        spinAxis.set(dz / stepDist, 0, -dx / stepDist);
        deltaQ.setFromAxisAngle(spinAxis, stepDist / 0.112);
        ball.quaternion.premultiply(deltaQ);
      } else if (stepDist > 1e-4) {
        // Gentle airborne forward tumble plus real spinTop
        spinAxis.set(dz / stepDist, 0, -dx / stepDist);
        const topAng = (f.spinTop || 0) * dtSpin * 1.15 + (stepDist / 0.112) * 0.38;
        if (Math.abs(topAng) > 1e-5) {
          deltaQ.setFromAxisAngle(spinAxis, topAng);
          ball.quaternion.premultiply(deltaQ);
        }
      }
      if (Math.abs(f.spinY || 0) > 0.15 && Math.abs(dtSpin) > 1e-5) {
        deltaQ.setFromAxisAngle(upAxis, f.spinY * dtSpin * 1.15);
        ball.quaternion.premultiply(deltaQ);
      }
    }
    prevBallX = bx; prevBallZ = bz; prevCut = f.cut; prevSampleT = t;

    const owner = f.p[f.own];
    const showProtag = !!owner && !!f.held && !goal && !replay && Math.hypot(owner.x - bx, owner.z - bz) < 2.4;
    const culprit = f.p[f.focus];
    caution.visible = !!(culprit && f.showCard && !goal && !replay);
    if (caution.visible) {
      caution.position.set(culprit.x, 2.58 * targetPlayerScale, culprit.z);
      caution.quaternion.copy(cam.quaternion); caution.rotateZ(-0.12);
      caution.children[1].material.color.set(f.card === 'red' ? 0xff233d : 0xffdd2d);
      caution.scale.setScalar(clamp(cam.position.distanceTo(caution.position) / 42, 1.14, 2.5));
    }
    const protagOn = showProtag && !caution.visible;
    marker.visible = protagOn;
    const accent = f.own > 100 ? awayAccentHex : homeAccentHex;
    if (protagOn) {
      marker.quaternion.copy(cam.quaternion);
      marker.position.set(owner.x, 2.12 * targetPlayerScale, owner.z);
      marker.children[1].material.color.set(accent);
      marker.scale.setScalar(clamp(cam.position.distanceTo(marker.position) / 68, 0.72, 1.05));
    }
    vfx.updateProtagRing(owner, accent, t, protagOn);
    vfx.updateBallTrail(clip, t, f, cam);
    vfx.updateRunArrows(f, !goal && !replay, homeAccentHex, awayAccentHex);
    vfx.step(frameDt, cam);

    patchShadow(count++, bx, bz, 0.70 + 0.18 * Math.min(2, by));
    shadow.count = count; shadow.instanceMatrix.needsUpdate = true;
    animate(t, goal ? t - goal.finish - 0.102 : -1, goal?.point, goal?.team, !!goal && !replay && t > goal.finish + 0.84, goal?.net);
    renderer.render(scene, cam);
    return { protagOn, owner, zoom4D: lastZoom4D, lost: false };
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    try {
      renderer.domElement.removeEventListener('webglcontextlost', onLost, false);
      renderer.domElement.removeEventListener('webglcontextrestored', onRestored, false);
    } catch {}
    try { vfx.dispose?.(); } catch {}
    const texSeen = new Set();
    const matSeen = new Set();
    scene.traverse(obj => {
      try { obj.geometry?.dispose?.(); } catch {}
      const mats = Array.isArray(obj.material) ? obj.material : obj.material ? [obj.material] : [];
      for (const m of mats) {
        if (!m || matSeen.has(m)) continue;
        matSeen.add(m);
        if (m.map && !texSeen.has(m.map)) { texSeen.add(m.map); try { m.map.dispose?.(); } catch {} }
        if (m.userData?.extraTextures) {
          for (const et of m.userData.extraTextures) {
            if (et && !texSeen.has(et)) { texSeen.add(et); try { et.dispose?.(); } catch {} }
          }
        }
        try { m.dispose?.(); } catch {}
      }
    });
    for (const m of [kitCtx.bodyMat, kitCtx.printMat, kitCtx.depthMat]) {
      if (m && !matSeen.has(m)) { try { m.dispose?.(); } catch {} }
    }
    if (kitCtx.atlas && !texSeen.has(kitCtx.atlas)) { try { kitCtx.atlas.dispose?.(); } catch {} }
    actors.clear();
    try { renderer.renderLists?.dispose?.(); } catch {}
    try { renderer.dispose(); } catch {}
    try { renderer.domElement.remove(); } catch {}
  }

  function simulateContextLoss() {
    if (disposed) return false;
    try {
      const gl = renderer.getContext();
      const ext = gl?.getExtension?.('WEBGL_lose_context');
      if (ext) { ext.loseContext(); return true; }
    } catch {}
    const ev = new Event('webglcontextlost', { cancelable: true });
    renderer.domElement.dispatchEvent(ev);
    return true;
  }

  const texAudit = collectTextureAudit(scene, [kitCtx.atlas]);
  function getStats() {
    return {
      tier,
      gpuRenderer: gpuInfo.gpuRenderer,
      isWebGL2: gpuInfo.isWebGL2,
      antialias: Boolean(spec.antialias),
      shadowEnabled,
      shadowSize: shadowEnabled ? shadowSize : 0,
      renderWidth: steps[level],
      renderHeight: Math.round(steps[level] * 9 / 16),
      lite: Boolean(spec.lite),
      ...texAudit,
    };
  }

  return {
    cam, scene, renderer, vfx, project3D, draw, budget, dispose, isContextLost, simulateContextLoss, getStats,
    get zoom4D() { return lastZoom4D; },
  };
}

// Unified Self-Healing Stage Renderer: eliminates Chromium's white Sad-Face canvas permanently!
// Instantly takes over with the Live 2D Broadcast Pitch on any WebGL context loss or GPU failure,
// attempts Safe-Mode 3D rebuild cleanly behind the scenes, and falls back smoothly to 2D if the GPU refuses WebGL.
function createStageRenderer(clip, cfg, onNotice = () => {}) {
  const fb2d = createFallback2DRenderer(clip, cfg);
  let glRig = null;
  let activeMode = '3d';
  let recoveryAttempts = 0;
  let contextLostCount = 0;
  let recoveryTimer = null;
  let verifyFrames = 0;
  let recoveringRig = null;
  let lastDrawArgs = null;
  let deferredRebuild = false;
  let disposed = false;

  const MAX_RECOVERIES = 2;

  function show2DImmediately() {
    activeMode = '2d';
    if (glRig?.renderer?.domElement) glRig.renderer.domElement.hidden = true;
    fb2d.el.hidden = false;
    if (lastDrawArgs) {
      try { fb2d.draw(lastDrawArgs.f, lastDrawArgs.t, lastDrawArgs.replay, lastDrawArgs.goal); } catch {}
    }
  }

  function show3DCanvas(targetRig) {
    activeMode = '3d';
    if (targetRig?.renderer?.domElement) targetRig.renderer.domElement.hidden = false;
    fb2d.el.hidden = true;
  }

  function scheduleSafeRebuild(delayMs = 1100) {
    clearTimeout(recoveryTimer);
    if (disposed) return;
    // Never allocate a new WebGL context from a hidden background tab (prevents multi-tab Adreno VRAM eviction!)
    if (document.hidden) {
      if (glRig) { glRig.dispose(); glRig = null; }
      deferredRebuild = true;
      return;
    }
    recoveryTimer = setTimeout(() => {
      recoveryTimer = null;
      if (disposed || activeMode === '3d') return;
      if (document.hidden) {
        if (glRig) { glRig.dispose(); glRig = null; }
        deferredRebuild = true;
        return;
      }
      // If native restore already happened and context is healthy, verify & show it
      if (glRig && !glRig.isContextLost()) {
        verifyFrames = 2;
        recoveringRig = glRig;
        if (lastDrawArgs) draw(lastDrawArgs.f, lastDrawArgs.t, lastDrawArgs.replay, lastDrawArgs.goal, 0, null);
        return;
      }
      // Dispose dead WebGL canvas completely so Chromium never keeps a broken Sad-Face surface around
      if (glRig) {
        glRig.dispose();
        glRig = null;
      }
      if (recoveryAttempts >= MAX_RECOVERIES) {
        onNotice('兼容视图', '检测到显卡上下文反复中断，已稳定运行流畅赛场视图，比赛与临场执教不受影响', 'ai');
        return;
      }
      recoveryAttempts++;
      try {
        const nextRig = createSceneRig(clip, cfg, {
          tier: 'safe',
          lockedTier: true,
          startHidden: true,
          onContextLost: handleContextLost,
          onContextRestored: handleContextRestored,
        });
        glRig = nextRig;
        recoveringRig = nextRig;
        verifyFrames = 2;
        if (lastDrawArgs) {
          draw(lastDrawArgs.f, lastDrawArgs.t, lastDrawArgs.replay, lastDrawArgs.goal, 0, null);
          draw(lastDrawArgs.f, lastDrawArgs.t, lastDrawArgs.replay, lastDrawArgs.goal, 0, null);
        }
      } catch (err) {
        console.warn('Safe-mode WebGL rebuild failed, staying in live 2D broadcast pitch:', err);
        glRig = null;
        recoveringRig = null;
        onNotice('兼容视图', '已自动切换流畅赛场视图，比赛与临场执教完全不受影响', 'ai');
      }
    }, delayMs);
  }

  function handleContextLost() {
    if (disposed) return;
    // Deduplicate when both draw() isContextLost() check and async webglcontextlost event fire for the same loss
    if (activeMode === '2d' && !recoveringRig && recoveryTimer !== null) return;
    contextLostCount++;
    recoveringRig = null;
    verifyFrames = 0;
    show2DImmediately();
    scheduleSafeRebuild(1100);
  }

  function handleContextRestored() {
    if (disposed || !glRig) return;
    clearTimeout(recoveryTimer);
    recoveryTimer = null;
    deferredRebuild = false;
    recoveringRig = glRig;
    verifyFrames = 2;
    if (lastDrawArgs) {
      draw(lastDrawArgs.f, lastDrawArgs.t, lastDrawArgs.replay, lastDrawArgs.goal, 0, null);
    }
  }

  // Initial mount: honor ?gpu=2d directly or start 3D with automatic 2D fallback on WebGL failure
  const initTier = detectInitialTier();
  if (initTier === '2d') {
    show2DImmediately();
  } else {
    try {
      glRig = createSceneRig(clip, cfg, {
        tier: initTier,
        onContextLost: handleContextLost,
        onContextRestored: handleContextRestored,
      });
      show3DCanvas(glRig);
    } catch (err) {
      console.warn('WebGL unavailable on this device, using live 2D broadcast pitch:', err);
      glRig = null;
      show2DImmediately();
      setTimeout(() => onNotice('兼容视图', '当前设备未启用 3D 显卡加速，已自动开启流畅赛场视图', 'ai'), 250);
    }
  }

  // Safe VFX proxy (delegates to active 3D rig; silent no-op when in 2D mode)
  const vfxProxy = {
    spawnGrass: (...a) => { if (activeMode === '3d') glRig?.vfx?.spawnGrass?.(...a); },
    spawnSparks: (...a) => { if (activeMode === '3d') glRig?.vfx?.spawnSparks?.(...a); },
    spawnBurst: (...a) => { if (activeMode === '3d') glRig?.vfx?.spawnBurst?.(...a); },
  };

  function draw(f, t, replay, goal, frameDt = 0.016, fxOpts = null) {
    lastDrawArgs = { f, t, replay, goal };

    // If a Safe-Mode 3D rig is verifying frames behind #pitch2d, render into it and swap only after clean frames!
    if (recoveringRig && activeMode === '2d') {
      try {
        const res = recoveringRig.draw(f, t, replay, goal, frameDt, fxOpts);
        if (res.lost || recoveringRig.isContextLost()) {
          recoveringRig = null;
          verifyFrames = 0;
          handleContextLost();
        } else if (--verifyFrames <= 0) {
          const ready = recoveringRig;
          recoveringRig = null;
          show3DCanvas(ready);
          if (recoveryAttempts > 0) {
            onNotice('画面保护', '3D 赛场已自动切换节能模式并恢复显示', 'ai');
          }
          return res;
        }
      } catch (err) {
        console.warn('3D recovery verification draw failed:', err);
        recoveringRig = null;
        verifyFrames = 0;
        handleContextLost();
      }
      return fb2d.draw(f, t, replay, goal);
    }

    if (activeMode === '3d' && glRig) {
      try {
        const res = glRig.draw(f, t, replay, goal, frameDt, fxOpts);
        if (!res.lost && !glRig.isContextLost()) return res;
        handleContextLost();
      } catch (err) {
        console.warn('WebGL draw error, failing over cleanly to 2D pitch:', err);
        handleContextLost();
      }
    }

    return fb2d.draw(f, t, replay, goal);
  }

  function project3D(x, y, z) {
    if (activeMode === '3d' && glRig && !glRig.isContextLost()) return glRig.project3D(x, y, z);
    return fb2d.project2D(x, y, z);
  }

  function budget(dt) {
    if (activeMode === '3d' && glRig) glRig.budget(dt);
  }

  function checkHealth() {
    if (disposed) return;
    if (deferredRebuild && !document.hidden) {
      deferredRebuild = false;
      scheduleSafeRebuild(80);
      return;
    }
    if (activeMode === '3d' && (!glRig || glRig.isContextLost())) {
      handleContextLost();
    }
  }

  function simulateContextLoss() {
    if (glRig) return glRig.simulateContextLoss();
    return false;
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    clearTimeout(recoveryTimer);
    if (glRig) { glRig.dispose(); glRig = null; }
    recoveringRig = null;
  }

  function getState() {
    const glStats = glRig ? glRig.getStats() : {
      tier: '2d', gpuRenderer: '', isWebGL2: false, antialias: false,
      shadowEnabled: false, shadowSize: 0, renderWidth: 1280, renderHeight: 720,
      lite: true, textureCount: 0, textureMB: 0, allTexturesPot: true,
    };
    return {
      mode: activeMode,
      recoveryAttempts,
      contextLostCount,
      ...glStats,
    };
  }

  return {
    vfx: vfxProxy,
    draw,
    project3D,
    budget,
    checkHealth,
    dispose,
    simulateContextLoss,
    getState,
    get mode() { return activeMode; },
    get zoom4D() { return activeMode === '3d' ? (glRig?.zoom4D ?? 0) : 0; },
  };
}

function renderStatsRows(container, w, names) {
  const s0 = w.teamStats[0], s1 = w.teamStats[1];
  const possTotal = Math.max(1, s0.possession + s1.possession);
  const p0 = Math.round(s0.possession * 100 / possTotal), p1 = 100 - p0;
  const rows = [
    [names[0], 'VS', names[1]],
    [p0 + '%', '控球率', p1 + '%'],
    [s0.shots, '射门', s1.shots],
    [s0.onTarget, '射正', s1.onTarget],
    [s0.passes > 0 ? Math.round(s0.passesOk * 100 / s0.passes) + '%' : '-', '传球成功率', s1.passes > 0 ? Math.round(s1.passesOk * 100 / s1.passes) + '%' : '-'],
    [s0.saves, '门将扑救', s1.saves],
    [s0.corners, '角球', s1.corners],
    [w.subsUsed[0] + ' / 5', '换人', w.subsUsed[1] + ' / 5'],
  ];
  container.innerHTML = rows.map(([l, m, r]) =>
    `<div class="val">${l}</div><div class="lbl">${m}</div><div class="val">${r}</div>`
  ).join('');
}

async function boot() {
  const q = new URLSearchParams(location.search);
  // Load match via decoupled Off-Pitch Host (Zone B) or Standalone On-Pitch 3D Sandbox (Zone A)
  const host = typeof window !== 'undefined' ? window[OFF_PITCH_HOST_GLOBAL] : null;
  const hostSession = host?.loadMatch ? host.loadMatch(q) : { mode: 'sandbox' };
  if (hostSession?.mode === 'career' && hostSession.ok === false) {
    location.replace(hostSession.redirectUrl || './career.html');
    return;
  }

  const isSandboxMode = !hostSession || hostSession.mode === 'sandbox' || !hostSession.matchInput;
  const activePresetId = q.get('preset') || 'peak_mci_ars';
  const rawCfg = isSandboxMode
    ? buildSandboxMatchInput(activePresetId, q.has('seed') ? Number(q.get('seed')) : undefined)
    : hostSession.matchInput;
  const cfg = normalizeMatchInput(rawCfg);

  // Allow URL overrides for cohesion & stakes in preview/sandbox (?coh0=1&coh1=0.55&td0=2)
  if (q.has('coh0')) cfg.teamCohesion[0] = clamp(Number(q.get('coh0')), 0, 1);
  if (q.has('coh1')) cfg.teamCohesion[1] = clamp(Number(q.get('coh1')), 0, 1);
  if (q.has('td0')) cfg.matchContext[0].targetDiff = clamp(Math.round(Number(q.get('td0'))), -3, 4);

  const backUrl = isSandboxMode
    ? `./match3d.html?sandbox=1&preset=${encodeURIComponent(activePresetId)}&seed=${202700 + Math.floor(Math.random() * 9000)}`
    : (hostSession.backUrl || './career.html');

  const hs = cfg.humanSide >= 0 ? cfg.humanSide : 0;
  const halfSecs = cfg.halfSecs;
  const totalSimDur = halfSecs * 2;

  // Apply real club identities to HUD
  document.documentElement.style.setProperty('--home-accent', cfg.kits[0].accent);
  document.documentElement.style.setProperty('--away-accent', cfg.kits[1].accent);
  put('homeCode', cfg.kits[0].code);
  put('awayCode', cfg.kits[1].code);
  $('homeClubBox').title = cfg.clubNames[0];
  $('awayClubBox').title = cfg.clubNames[1];
  applyBadgeColors($('homeBadge'), cfg.kits[0]);
  applyBadgeColors($('awayBadge'), cfg.kits[1]);
  put('compBanner', `${cfg.stakesBadge ? cfg.stakesBadge + ' · ' : ''}${cfg.competitionLabel} · ${cfg.clubNames[0]} vs ${cfg.clubNames[1]}`);
  document.title = `${cfg.clubNames[0]} vs ${cfg.clubNames[1]} · 3D 实时赛场`;

  // Load replaceable audio manifest (./assets/audio/manifest.json) without blocking match start
  const audioStats = { manifestLoaded: false, cuesPlayed: 0, lastCue: '' };
  loadAudioManifest('./assets/audio/').then(() => { audioStats.manifestLoaded = true; }).catch(() => {});

  // Preview-only live physics tuner & V6 sandbox detection (never exposed in production root /)
  const isPreviewMode = isSandboxMode
    || /\/preview(\/|$)/i.test(location.pathname)
    || location.hostname === 'localhost'
    || location.hostname === '127.0.0.1'
    || q.has('tuner');
  let initialTuning = null;
  if (isPreviewMode) {
    try {
      const savedRaw = localStorage.getItem(TUNING_STORAGE_KEY);
      if (savedRaw) initialTuning = normalizeTuning(JSON.parse(savedRaw));
    } catch {}
  }

  // Initialize simulation world & live incremental frame buffer (with V6 teamCohesion & matchContext)
  const w = match(cfg.seed, {
    rosters: cfg.rosters,
    benches: cfg.benches,
    shapes: cfg.shapes,
    orders: cfg.orders,
    lanes: cfg.lanes,
    duties: cfg.duties,
    authority: cfg.authority,
    aiSides: cfg.aiSides,
    aiCoachLevels: cfg.aiCoachLevels,
    aiCoachProfiles: cfg.aiCoachProfiles,
    teamCohesion: cfg.teamCohesion,
    matchContext: cfg.matchContext,
    halfSecs,
    pauseAtHalftime: true,
    ...(initialTuning ? { tuning: initialTuning } : {}),
  });
  const clip = createLiveStream(w);
  // Pre-step initial 0.4s lookahead for silky kickoff camera
  clip.stepUntil(0.45, 30);

  let settled = false;
  let settlingPromise = null;

  async function persistMatchResult() {
    if (settlingPromise) return settlingPromise;
    settlingPromise = (async () => {
      const matchOutput = buildMatchOutput(w, cfg);
      if (isSandboxMode || !hostSession?.persistResult) {
        settled = true;
        return { matchOutput, result: { report: {}, home: matchOutput.score[0], away: matchOutput.score[1] }, saved: null };
      }
      const { result, saved } = await hostSession.persistResult(matchOutput, w);
      settled = true;
      return { matchOutput, result, saved };
    })();
    return settlingPromise;
  }

  // Early multi-tab GPU claim: pause any older match3d tab BEFORE creating a new WebGL context
  // (prevents two open match3d tabs on Android tablets / low-VRAM GPUs from thrashing concurrently!)
  let tabSuperseded = false;
  let tabClaimTs = Date.now();
  const tabId = `${tabClaimTs.toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  let gpuBus = null;
  let onGpuRelease = null;
  try {
    if (typeof BroadcastChannel === 'function') {
      gpuBus = new BroadcastChannel('football-match3d-gpu-v1');
      gpuBus.onmessage = ev => {
        const d = ev?.data;
        if (!d || d.tabId === tabId) return;
        if (d.type === 'claim' && ((d.ts || 0) >= tabClaimTs || document.hidden || !document.hasFocus())) {
          tabSuperseded = true;
        } else if (d.type === 'release' && !document.hidden) {
          onGpuRelease?.();
        }
      };
      if (!document.hidden) gpuBus.postMessage({ type: 'claim', tabId, ts: tabClaimTs });
    }
  } catch {}
  // Yield one short tick so any older match3d tab finishes its current frame and stops hitting the GPU
  await new Promise(r => setTimeout(r, 24));

  // Resilient Stage Renderer: auto-detects device/GPU tier (desktop/tablet/phone/safe), self-heals WebGL context loss,
  // and seamlessly runs Live 2D Broadcast Pitch if WebGL is disabled or crashes repeatedly (0 white Sad-Face screens!)
  let rig;
  try {
    rig = createStageRenderer(clip, cfg, (tag, text, tone = 'ai') => {
      try { showTouchToast(tag, text, tone, 4800, 3); } catch {}
    });
  } catch (err) {
    console.error('Stage renderer init failed:', err);
    put('message', '当前设备赛场画面初始化异常，可直接极速演算本场结果并返回办公室。');
    $('fallbackActions').hidden = false;
    $('fallbackSimBtn').onclick = async () => {
      $('fallbackSimBtn').disabled = true;
      put('message', '正在演算比赛并结算生涯数据…');
      fastFinish(w);
      await persistMatchResult();
      location.assign(backUrl);
    };
    $('fallbackBackBtn').onclick = () => location.assign(backUrl);
    return;
  }

  const drawMini = makeMinimap(cfg.kits);
  const viewport = $('stage');
  const playIcon = document.querySelector('#play use');

  let t = 0;
  let paused = false;
  let speed = 1;
  let replay = null;
  let halftimeOpened = false;
  let fulltimeOpened = false;
  let selectedOutSlot = null;
  let lastFrameNow = performance.now();
  let hideTimer = null;
  let lastSubToastIdx = 0;
  let subToastUntil = 0;
  let lastAiShiftIdx = 0;
  let lastAceToastIdx = 0;
  let lastCaptainToastIdx = 0;
  let lastMaverickToastIdx = 0;
  let tacticFlashTimer = null;
  let pendingTacticFlash = null;
  let touchToastUntil = 0;
  let touchToastPrio = 0;
  let lastFocusBadgeKey = '';
  let lastProtagKey = '';
  let shownAutoReplays = new Set();

  // V8.4-C: 2B Manga VFX, Hitstop/Bullet-Time, 3D Impact Shake, 3B Protagonist Tag, Replay Wipe & Audio Throttle
  let lastFxIdx = 0;
  let lastKickCueAt = -99;
  let lastSaveCueAt = -99;
  let lastFoulCueAt = -99;
  let speedLinesUntil = 0;
  let aceCalloutUntil = 0;
  let replayWipeUntil = 0;
  let hitstopRemain = 0;
  let bulletRemain = 0;
  let lastBulletAt = -99;
  let shakeAmp = 0;
  let shakeDur = 0;
  let shakeAge = 0;
  const shakeVec = [0, 0, 0];
  const vfxStats = {
    bursts: 0,
    callouts: 0,
    speedLines: 0,
    bulletTimes: 0,
    runArrowFrames: 0,
    volleysSeen: 0,
    replaysWiped: 0,
    maxZoom4D: 0,
    minZoom4D: 1,
  };

  function playMatchCue(key, opts) {
    if (playCue(key, opts)) {
      audioStats.cuesPlayed++;
      audioStats.lastCue = key;
      return true;
    }
    return false;
  }

  function syncMatchBgm() {
    const want = !paused && !document.hidden && !tabSuperseded && w.phase !== 'interval' && w.phase !== 'end' && $('coachPanel').hidden;
    syncBgm(want);
  }

  function updateAudioButtons() {
    const prefs = getAudioPrefs();
    const sBtn = $('sfxBtn');
    const bBtn = $('bgmBtn');
    if (sBtn) {
      sBtn.textContent = prefs.sfx ? '🔊' : '🔇';
      sBtn.classList.toggle('on', prefs.sfx);
      sBtn.classList.toggle('off', !prefs.sfx);
      sBtn.setAttribute('aria-pressed', String(prefs.sfx));
    }
    if (bBtn) {
      bBtn.classList.toggle('on', prefs.bgm);
      bBtn.classList.toggle('off', !prefs.bgm);
      bBtn.setAttribute('aria-pressed', String(prefs.bgm));
    }
  }

  function clearTransientFx() {
    hitstopRemain = 0;
    bulletRemain = 0;
    shakeAmp = 0;
    shakeDur = 0;
    speedLinesUntil = 0;
    aceCalloutUntil = 0;
    $('speedLines')?.classList.remove('on');
    const ac = $('aceCallout'); if (ac) { ac.hidden = true; ac.classList.remove('pop'); }
    const pt = $('protagTag'); if (pt) pt.hidden = true;
  }

  function triggerShake(amp, durSec) {
    shakeAmp = Math.max(shakeAmp, amp);
    shakeDur = Math.max(shakeDur, durSec);
    shakeAge = 0;
  }

  function sampleShake(stepDt, nowMs) {
    if (shakeDur <= 0 || shakeAge >= shakeDur) {
      shakeAmp = 0; shakeDur = 0;
      return null;
    }
    shakeAge += stepDt;
    const decay = Math.pow(clamp(1 - shakeAge / shakeDur), 2);
    const mag = shakeAmp * decay;
    shakeVec[0] = Math.sin(nowMs * 0.088) * mag;
    shakeVec[1] = Math.cos(nowMs * 0.122) * mag * 0.65;
    shakeVec[2] = Math.sin(nowMs * 0.064) * mag * 0.40;
    return shakeVec;
  }

  function flashSpeedLines(durMs = 360) {
    const el = $('speedLines');
    if (!el) return;
    el.classList.add('on');
    speedLinesUntil = Math.max(speedLinesUntil, performance.now() + durMs);
    vfxStats.speedLines++;
  }

  function showAceCallout(ev, pal) {
    const el = $('aceCallout');
    if (!el) return;
    const proj = rig.project3D(ev.x, Math.max(1.5, (ev.y || 0) + 1.25), ev.z);
    const xPct = proj.visible ? clamp(proj.xPct, 20, 80) : 50;
    const yPct = proj.visible ? clamp(proj.yPct - 4, 22, 68) : 38;
    el.style.left = xPct.toFixed(1) + '%';
    el.style.top = yPct.toFixed(1) + '%';
    el.style.setProperty('--ace-accent', pal.css || '#ff8c24');
    put('aceCalloutText', pal.text || ((ev.aceName || '王牌绝活') + '!!'));
    el.hidden = false;
    el.classList.remove('pop');
    void el.offsetWidth;
    el.classList.add('pop');
    aceCalloutUntil = performance.now() + 880;
    vfxStats.callouts++;
  }

  function triggerReplayWipe(accentCss) {
    const el = $('replayWipe');
    if (!el) return;
    el.style.setProperty('--wipe-c', accentCss || '#6ff3c4');
    el.hidden = false;
    el.classList.remove('sweep');
    void el.offsetWidth;
    el.classList.add('sweep');
    replayWipeUntil = performance.now() + 480;
    vfxStats.replaysWiped++;
  }

  function processLiveFxEvents() {
    if (replay) return;
    const nowSec = performance.now() * 0.001;
    while (lastFxIdx < clip.fxEvents.length && clip.fxEvents[lastFxIdx].time <= t + 0.03) {
      const ev = clip.fxEvents[lastFxIdx++];
      if (ev.type === 'slide') {
        rig.vfx.spawnGrass(ev.x, ev.z, ev.standing ? 6 : 10, ev.standing ? 2.1 : 2.8, ev.standing ? 1.7 : 2.2);
      } else if (ev.type === 'kick') {
        if (ev.volley) vfxStats.volleysSeen++;
        if (ev.heavy || ev.volley) {
          rig.vfx.spawnGrass(ev.x, ev.z, ev.volley ? 8 : 6, 2.2, 1.8);
        }
        if (speed <= 2 && nowSec - lastKickCueAt >= (ev.shot ? 0.14 : 0.30)) {
          lastKickCueAt = nowSec;
          playMatchCue('kick', { volumeScale: ev.shot ? 1.0 : 0.52 });
        }
      } else if (ev.type === 'save') {
        if (speed <= 2 && nowSec - lastSaveCueAt >= 0.22) {
          lastSaveCueAt = nowSec;
          playMatchCue('save', { volumeScale: ev.kind === 'block' ? 0.72 : 1.0 });
        }
      } else if (ev.type === 'foul') {
        if (nowSec - lastFoulCueAt >= 0.45) {
          lastFoulCueAt = nowSec;
          playMatchCue('whistle_foul');
        }
      } else if (ev.type === 'post') {
        rig.vfx.spawnSparks(ev.x, ev.y, ev.z, 0xfff3a8, 22, 6.2);
        rig.vfx.spawnBurst(ev.x, ev.y, ev.z, 0xffd54f, 1.65, true, 0.42);
        vfxStats.bursts++;
        triggerShake(0.10, 0.12);
        flashSpeedLines(240);
        playMatchCue('save', { volumeScale: 0.9 });
      } else if (ev.type === 'goal') {
        rig.vfx.spawnSparks(ev.x, ev.y, ev.z, 0xffe484, 24, 6.5);
        triggerShake(0.14, 0.14);
        flashSpeedLines(300);
        playMatchCue('goal');
      } else if (ev.type === 'ace') {
        const pal = ACE_VFX_PALETTE[ev.aceId] || ACE_VFX_PALETTE.long_shot;
        const isSave = ev.aceId === 'miracle_save';
        rig.vfx.spawnBurst(ev.x, Math.max(0.15, ev.y || 0), ev.z, pal.outer, isSave ? 2.1 : 2.3, isSave, 0.54);
        vfxStats.bursts++;
        rig.vfx.spawnSparks(ev.x, Math.max(0.2, ev.y || 0), ev.z, pal.outer, 16, 5.2);
        if (!ev.quiet) showAceCallout(ev, pal);
        if (ev.major && speed <= 2 && !paused) {
          flashSpeedLines(380);
          if (nowSec - lastBulletAt >= 6.0) {
            hitstopRemain = 0.05;
            bulletRemain = 0.42;
            lastBulletAt = nowSec;
            vfxStats.bulletTimes++;
          }
        }
      }
    }
  }

  // Populate 10 formations in coaching drawer
  $('coachFormation').innerHTML = FORMATIONS.map((f, i) => `<option value="${i}">${f.name}</option>`).join('');

  function formArrowText(tier) {
    if (tier >= 2) return '↑↑';
    if (tier === 1) return '↑';
    if (tier <= -2) return '↓↓';
    if (tier === -1) return '↓';
    return '';
  }

  function formPillHtml(tier, reason = '') {
    if (!tier) return '';
    const arrow = formArrowText(tier);
    const shortReason = reason && reason !== '平稳开局' && reason !== '进球自信' ? reason : '';
    const baseTxt = tier >= 2 ? '火热' : tier === 1 ? '手热' : tier <= -2 ? '冰冷' : '低迷';
    const txt = shortReason ? `${arrow}${shortReason}` : `${arrow}${baseTxt}`;
    const titleAttr = reason ? ` title="状态动因：${reason}"` : '';
    return `<span class="form-pill ${tier > 0 ? 'up' : 'down'}"${titleAttr}>${txt}</span>`;
  }

  function goalCausalLabel(side, scorerUid) {
    if (!scorerUid) return '';
    if (w.played[side]?.get(scorerUid)?.subbedIn) return '替补奇兵';
    const pre = cfg.metaByUid?.[scorerUid]?.causalReason;
    if (pre && pre !== '承诺落空') return pre;
    if ((w.shoutLogs || []).some(x => x.side === side && x.mode === 'player' && x.tone === 'good' && x.targetUid === scorerUid)) {
      return '点名激励';
    }
    return '';
  }

  function showTouchToast(tag, text, tone = 'good', durationMs = 3800, prio = 2) {
    const now = performance.now();
    const el = $('touchToast');
    if (!el.hidden && now < touchToastUntil && prio < touchToastPrio) return;
    el.dataset.tone = tone;
    put('touchTag', tag);
    put('touchText', text);
    el.hidden = false;
    touchToastUntil = now + durationMs;
    touchToastPrio = prio;
  }

  const LANE_LABELS_UI = { left: '主攻左路', center: '主攻中路', right: '主攻右路', balanced: '进攻均衡' };

  function buildTacticObedienceInfo() {
    const active = (w.teams?.[hs] || []).filter(p => p.i && !p.out);
    if ((w.disciplineUntil?.[hs] || 0) > w.t) {
      return { sub: '全队纪律已收紧 · 立即按新指令执行', tone: 'ok' };
    }
    const mavericks = active.filter(p => isMaverickNow(w, p));
    if (!mavericks.length) {
      return { sub: '全队听令响应 · 立即调整跑位与出球', tone: 'ok' };
    }
    const names = mavericks.slice(0, 2).map(p => `#${p.num} ${p.name}`).join('、');
    const more = mavericks.length > 2 ? `等 ${mavericks.length} 人` : '';
    return { sub: `多数队员响应 · ${names}${more}服从度偏低（可喊话紧抓纪律）`, tone: 'warn' };
  }

  function triggerTacticFlash(mainText, subText, tone = 'ok', durationMs = 780) {
    const el = $('tacticFlash');
    if (!el) return;
    if (tacticFlashTimer) {
      clearTimeout(tacticFlashTimer);
      tacticFlashTimer = null;
    }
    el.dataset.tone = tone;
    put('tacticFlashTag', tone === 'warn' ? '战术 · 留意服从' : '战术指令');
    put('tacticFlashMain', mainText);
    put('tacticFlashSub', subText || '');
    el.hidden = false;
    el.classList.remove('flash-in');
    void el.offsetWidth;
    el.classList.add('flash-in');
    tacticFlashTimer = setTimeout(() => {
      el.hidden = true;
      el.classList.remove('flash-in');
      tacticFlashTimer = null;
    }, durationMs);
  }

  function populateShoutTargets(selectId) {
    const sel = $(selectId);
    if (!sel) return;
    const prev = sel.value;
    const active = w.teams[hs].filter(p => !p.out);
    sel.innerHTML = active.map(p => {
      const f = formArrowText(p.formTier);
      return `<option value="${p.uid}">#${p.num} ${p.name}${p.isCaptain ? ' [C]' : ''}${f ? ' ' + f : ''}（${Math.round(p.energy * 100)}%）</option>`;
    }).join('');
    if (prev && active.some(p => p.uid === prev)) sel.value = prev;
  }

  function updateShoutUI() {
    const win = currentShoutWindow(w);
    const avail = canShout(w, hs);
    const liveAvail = avail && win !== 'half' && w.phase !== 'end';
    const btn = $('shoutBtn');
    btn.classList.toggle('used', !liveAvail);
    put('shoutCountBadge', liveAvail ? '1' : '0');

    const winTitle = win === 'h2' ? '下半场喊话' : win === 'half' ? '中场训话' : '上半场喊话';
    put('shoutWinLabel', winTitle);
    const pill = $('shoutRemainPill');
    pill.textContent = liveAvail ? '剩余 1 次' : '本半场已用';
    pill.classList.toggle('used', !liveAvail);
    for (const b of $('shoutPop').querySelectorAll('button[data-shout]')) {
      b.disabled = !liveAvail;
    }
    $('shoutTarget').disabled = !liveAvail;
    if (!$('shoutPop').hidden) populateShoutTargets('shoutTarget');

    // Halftime locker room talk state
    const htAvail = !w.shoutsUsed[hs].half && w.phase === 'interval';
    const htStatus = $('htShoutStatus');
    htStatus.textContent = htAvail ? '剩余 1 次' : '已完成训话';
    htStatus.classList.toggle('used', !htAvail);
    for (const b of $('htShoutBox').querySelectorAll('button[data-ht-shout]')) {
      b.disabled = !htAvail;
    }
    $('htShoutTarget').disabled = !htAvail;
  }

  function triggerShout(mode, targetUid, fromHalftime = false) {
    unlockAudioEngine();
    const res = applyShout(w, hs, mode, targetUid);
    if (!res.ok) {
      showTouchToast('喊话', res.summary, 'mixed', 2400, 3);
      updateShoutUI();
      return;
    }
    playMatchCue(res.tone === 'bad' ? 'shout_bad' : 'shout_good');
    clip.recordFrame();
    updateShoutUI();
    if (fromHalftime) {
      const fb = $('htShoutFeedback');
      fb.dataset.tone = res.tone || 'good';
      fb.textContent = res.summary;
      fb.hidden = false;
    } else {
      $('shoutPop').hidden = true;
      const tag = res.tone === 'good' ? '提振' : res.tone === 'bad' ? '抵触' : res.tone === 'mixed' ? '分歧' : '场边';
      showTouchToast(tag, res.summary, res.tone || 'good', 5800, 3);
    }
    if (!$('coachPanel').hidden) renderCoachDrawer();
  }

  function showControls() {
    viewport.classList.add('show');
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      if (!paused && $('coachPanel').hidden && $('shoutPop').hidden) viewport.classList.remove('show');
    }, 2600);
  }

  function setPaused(next) {
    paused = next;
    viewport.classList.toggle('paused', paused);
    playIcon.setAttribute('href', paused ? '#start' : '#stop');
    $('play').setAttribute('aria-label', paused ? '播放' : '暂停');
    lastFrameNow = performance.now();
    syncMatchBgm();
  }

  function updatePendingBadges() {
    const qList = w.subQueue[hs];
    const remain = Math.max(0, 5 - w.subsUsed[hs] - qList.length);
    put('quotaRemain', String(remain));
    put('subCountBadge', qList.length ? '待换' + qList.length : String(remain));
    const badge = $('pendingBadge');
    if (qList.length) {
      badge.hidden = false;
      badge.textContent = `待换人 ×${qList.length}（${w.phase === 'interval' ? '下半场开球生效' : '下次死球生效'}）`;
    } else {
      badge.hidden = true;
    }
  }

  function showCoachNotice(msg) {
    const el = $('coachMsg');
    if (!msg) { el.hidden = true; return; }
    el.textContent = msg;
    el.hidden = false;
  }

  function renderCoachDrawer() {
    const formIdx = w.shapes[hs];
    $('coachFormation').value = String(formIdx);
    const curOrder = w.orders[hs] === 'balanced' ? 'possession' : w.orders[hs];
    for (const btn of $('orderSeg').querySelectorAll('button')) {
      btn.classList.toggle('active', btn.dataset.order === curOrder);
    }
    for (const btn of $('laneSeg').querySelectorAll('button')) {
      btn.classList.toggle('active', btn.dataset.lane === w.lanes[hs]);
    }

    updatePendingBadges();

    // Pending queue list
    const qList = w.subQueue[hs];
    $('pendingBox').hidden = qList.length === 0;
    $('pendingList').innerHTML = qList.map(item =>
      `<div class="pending-row">
        <span><b>#${item.outNum} ${item.outName}</b> 下 → <b style="color:var(--mint)">#${item.inNum} ${item.inName}</b> 上</span>
        <button type="button" data-cancel-slot="${item.outSlot}">取消</button>
      </div>`
    ).join('');

    const queuedOutSlots = new Set(qList.map(q => q.outSlot));
    const queuedBenchUids = new Set(qList.map(q => q.benchUid));
    const rolesArr = FORMATIONS[formIdx]?.roles || [];

    // Active Captain & Set-Piece Duties summary strip
    const findOnPitch = uid => w.teams[hs].find(x => !x.out && x.uid === uid);
    const activeCap = w.teams[hs].find(x => !x.out && x.isCaptain);
    const dObj = w.duties?.[hs] || {};
    const dutyTag = (uid, fallbackLabel) => {
      const m = findOnPitch(uid);
      return m ? `#${m.num} ${m.name}` : fallbackLabel;
    };
    const strip = $('dutiesStrip');
    if (strip) {
      strip.innerHTML = [
        `<span>队长 <b>${activeCap ? `#${activeCap.num} ${activeCap.name}${w.captainIsVice?.[hs] ? '(代)' : ''}` : '-'}</b></span>`,
        `<span>点球 <b>${dutyTag(dObj.penalty, '顺位递补')}</b></span>`,
        `<span>任意球 <b>${dutyTag(dObj.freeKick, '顺位递补')}</b></span>`,
        `<span>角球 <b>${dutyTag(dObj.corner, '顺位递补')}</b></span>`,
      ].join('');
    }

    const metaOf = uid => cfg.metaByUid?.[uid] || {};
    const acePillHtml = uid => {
      const am = metaOf(uid).aceMeta;
      return am ? `<span class="ace-pill" style="--ace-c:${am.color}">◆ ${am.name}</span>` : '';
    };
    const traitLineHtml = uid => {
      const list = metaOf(uid).traits || [];
      return list.length ? `<div class="trait-line">${list.join(' · ')}</div>` : '';
    };

    // Pitch 11
    $('pitchList').innerHTML = w.teams[hs].map((p, slot) => {
      const pct = Math.round(p.energy * 100);
      const barCls = pct <= 45 ? 'crit' : pct <= 65 ? 'low' : '';
      const isQueued = queuedOutSlots.has(slot);
      const isSel = selectedOutSlot === slot;
      const cardHtml = p.out ? '<i class="card-dot red"></i>' : p.book ? '<i class="card-dot yellow"></i>' : '';
      const capHtml = p.isCaptain ? '<span class="cap-chip" title="场上队长">C</span>' : '';
      const formHtml = formPillHtml(p.formTier, p.formReason || metaOf(p.uid).formReason);
      return `<button type="button" class="prow${isSel ? ' selected' : ''}${isQueued ? ' queued' : ''}" data-out-slot="${slot}" ${p.out || isQueued ? 'disabled' : ''}>
        <span class="pnum">${p.num}</span>
        <div class="pinfo">
          <div class="pname">${capHtml}${p.name} ${acePillHtml(p.uid)}${formHtml}${cardHtml}${isQueued ? '<span class="tag-pill">待换下</span>' : ''}</div>
          <div class="ppos">${rolesArr[slot] || p.primaryPos}</div>
          ${traitLineHtml(p.uid)}
          <div class="pbar"><i class="${barCls}" style="width:${pct}%"></i></div>
        </div>
        <span class="ppct">${pct}%</span>
      </button>`;
    }).join('');

    // Bench 7
    const noQuota = w.subsUsed[hs] + qList.length >= 5;
    $('benchList').innerHTML = w.benches[hs].map(b => {
      const pct = Math.round(b.energy * 100);
      const ovr = Math.round(b.attrs.reduce((a, c) => a + c, 0) / 1.2);
      const isQueued = queuedBenchUids.has(b.uid);
      const disabled = b.used || isQueued || noQuota || selectedOutSlot === null;
      const tag = b.used ? '<span class="tag-pill">已登场</span>' : isQueued ? '<span class="tag-pill">待登场</span>' : '';
      const bFormHtml = formPillHtml(b.formTier, b.formReason || metaOf(b.uid).formReason);
      return `<button type="button" class="prow${isQueued ? ' queued' : ''}" data-bench-uid="${b.uid}" ${disabled ? 'disabled' : ''}>
        <span class="pnum">${b.num}</span>
        <div class="pinfo">
          <div class="pname">${b.name} ${acePillHtml(b.uid)}${bFormHtml}${tag}</div>
          <div class="ppos">${b.primaryPos} · 综评 ${ovr}</div>
          ${traitLineHtml(b.uid)}
          <div class="pbar"><i style="width:${pct}%"></i></div>
        </div>
        <span class="ppct">${pct}%</span>
      </button>`;
    }).join('');
  }

  function openCoachDrawer() {
    if (w.phase === 'end') return;
    $('shoutPop').hidden = true;
    clearTransientFx();
    setPaused(true);
    selectedOutSlot = null;
    showCoachNotice('');
    $('coachPanel').hidden = false;
    $('coachTitle').textContent = `${cfg.clubNames[hs]} · 临场执教`;
    $('coachClose').textContent = w.phase === 'interval' ? '返回中场面板' : '恢复比赛';
    renderCoachDrawer();
  }

  function closeCoachDrawer() {
    $('coachPanel').hidden = true;
    selectedOutSlot = null;
    if (w.phase === 'interval') {
      $('halftimeModal').hidden = false;
      updatePendingBadges();
      updateShoutUI();
    } else if (w.phase !== 'end') {
      setPaused(false);
    }
    if (pendingTacticFlash) {
      const pf = pendingTacticFlash;
      pendingTacticFlash = null;
      triggerTacticFlash(pf.main, pf.sub, pf.tone, 780);
    }
    showControls();
  }

  function openHalftimeModal() {
    if (halftimeOpened) return;
    halftimeOpened = true;
    $('shoutPop').hidden = true;
    clearTransientFx();
    setPaused(true);
    playMatchCue('whistle_half');
    put('htScoreTitle', `${cfg.clubNames[0]}  ${w.score[0]} – ${w.score[1]}  ${cfg.clubNames[1]}`);
    renderStatsRows($('htStats'), w, cfg.clubNames);
    const tired = w.teams[hs].filter(p => p.i > 0 && !p.out && p.energy * 100 <= 72).sort((a, b) => a.energy - b.energy).slice(0, 3);
    put('htNotice', tired.length
      ? `体能偏低提醒：${tired.map(p => `#${p.num} ${p.name}(${Math.round(p.energy * 100)}%)`).join('、')}，可在中场换人或调整战术。`
      : '全队上半场体能充沛，可直接开启下半场或微调阵型打法。');
    $('htShoutFeedback').hidden = true;
    populateShoutTargets('htShoutTarget');
    updateShoutUI();
    $('halftimeModal').hidden = false;
  }

  async function openFulltimeModal() {
    if (fulltimeOpened) return;
    fulltimeOpened = true;
    clearTransientFx();
    setPaused(true);
    playMatchCue('whistle_end');
    $('shoutPop').hidden = true;
    $('coachPanel').hidden = true;
    $('halftimeModal').hidden = true;
    $('fulltimeModal').hidden = false;
    put('ftKicker', `${cfg.competitionLabel} · 全场战报`);
    put('ftScoreTitle', `${cfg.clubNames[0]}  ${w.score[0]} – ${w.score[1]}  ${cfg.clubNames[1]}`);
    renderStatsRows($('ftStats'), w, cfg.clubNames);

    if (w.goalRecords.length) {
      $('ftGoals').hidden = false;
      $('ftGoals').innerHTML = w.goalRecords.map(g => {
        const nick = !g.ownGoal ? (cfg.nickByUid?.[g.scorerUid] || cfg.nickByKey?.[`${g.side}:${g.scorerNum}`] || '') : '';
        const am = !g.ownGoal && g.aceId ? cfg.metaByUid?.[g.scorerUid]?.aceMeta : null;
        const aceTag = !g.ownGoal && g.aceName ? ` <span class="ace-pill" style="--ace-c:${am?.color || '#f59e0b'}">◆ ${g.aceName}</span>` : '';
        const causal = !g.ownGoal ? goalCausalLabel(g.side, g.scorerUid) : '';
        const causalHtml = causal ? `<span class="causal-chip">[${causal}]</span>` : '';
        const assistHtml = !g.ownGoal && g.assisterName
          ? `<span class="assist-txt">（助攻 ${g.assisterNum ? '#' + g.assisterNum + ' ' : ''}${g.assisterName}）</span>`
          : '';
        return `<div>⚽ <b>${g.minute}′</b> [${cfg.clubNames[g.side]}] ${g.ownGoal ? '乌龙球' : `${nick ? `「${nick}」` : ''}#${g.scorerNum} ${g.scorerName}${aceTag}${causalHtml}${assistHtml}`} <b>${g.score[0]} – ${g.score[1]}</b></div>`;
      }).join('');
    } else {
      $('ftGoals').hidden = false;
      $('ftGoals').innerHTML = '<div>双方 90 分钟严防死守，均未能攻破球门。</div>';
    }

    $('ftDigest').innerHTML = isSandboxMode
      ? '<p>正在汇总本场 V6 战术与默契度数据…</p>'
      : '<p>正在写入生涯存档并结算实战成长与赛后状态…</p>';
    $('ftReturnBtn').textContent = isSandboxMode ? '换随机种子再来一场 ↻' : '返回主教练办公室';
    $('ftReturnBtn').disabled = true;

    try {
      const { matchOutput, result, saved } = await persistMatchResult();
      if (result.penalties) {
        const winName = cfg.clubNames[cfg.clubIds.indexOf(result.penaltyWinner)];
        $('ftPenalties').hidden = false;
        $('ftPenalties').textContent = `🏆 足协杯点球大战：${result.penalties[0]} – ${result.penalties[1]}（${winName} 胜出晋级）`;
      }
      const humanWon = w.score[hs] > w.score[1 - hs] || result.penaltyWinner === cfg.clubIds[hs];
      if (cfg.stakesTrophy && humanWon) {
        setTimeout(() => playMatchCue('ceremony'), 420);
      } else if (saved?.lastGrowth?.breaks?.length) {
        setTimeout(() => playMatchCue('breakthrough'), 380);
      }

      const lines = [];
      if (isSandboxMode) {
        const c0 = (w.teamCohesion?.[0] ?? 0.55).toFixed(2);
        const c1 = (w.teamCohesion?.[1] ?? 0.55).toFixed(2);
        const ot = matchOutput?.simStats?.oneTouch || 0;
        const ubt = matchOutput?.simStats?.upBackThrough || 0;
        lines.push(`<p><b>V6 默契与球商战报</b>：默契度 ${c0} vs ${c1} · 全场一脚出球 ${ot} 次 · 第三人上墙穿透（Up-Back-Through）${ubt} 次。</p>`);
        lines.push(`<p><b>架构解耦验证</b>：本场已通过冻结契约 <code>MatchInput / MatchOutput v1</code> 独立完赛（球场内零依赖生涯存档）。</p>`);
      } else if (result.report?.coachNotes?.length) {
        lines.push(`<p><b>执教复盘</b>：${result.report.coachNotes.join(' ')}</p>`);
      }
      // Objective finishing stamina summary (zero prescriptive advice)
      const outfieldNow = w.teams[hs].filter(p => p.i > 0 && !p.out);
      if (outfieldNow.length) {
        const avgPct = Math.round(outfieldNow.reduce((a, p) => a + p.energy * 100, 0) / outfieldNow.length);
        const lowTwo = outfieldNow.slice().sort((a, b) => a.energy - b.energy).slice(0, 2);
        lines.push(`<p><b>完赛体能</b>：场上非门将均余 ${avgPct}%（消耗最大：${lowTwo.map(p => `#${p.num} ${p.name} ${Math.round(p.energy * 100)}%`).join('、')}）</p>`);
      }
      const g = saved?.lastGrowth;
      if (g?.top?.length) {
        lines.push(`<p><b>实战成长</b>：${g.top.map(x => `${x.num ? '#' + x.num + ' ' : ''}${x.name} +${x.gain}%${x.broke ? '（★突破·' + x.detail + '）' : ''}`).join(' · ')}</p>`);
      }
      if (g?.breaks?.length) {
        lines.push(`<p style="color:#ffd56b"><b>🎉 满 100% 突破</b>：${g.breaks.map(x => `${x.name}（${x.detail}）`).join('、')}</p>`);
      }
      const inj = (saved?.lastInjuries || []).filter(x => x.club === cfg.clubIds[hs]);
      if (inj.length) {
        lines.push(`<p style="color:#ff9aa6"><b>🏥 赛后伤情</b>：${inj.map(x => `${x.name}（${x.label} · 预计休战 ${x.rounds} 轮）`).join('、')}</p>`);
      }
      if (!lines.length) lines.push('<p>本场战绩、出场统计与球员体能已成功写入生涯存档。</p>');
      $('ftDigest').innerHTML = lines.join('');
    } catch (err) {
      console.error('Save error:', err);
      $('ftDigest').innerHTML = '<p style="color:#ff9aa6">存档同步遇到异常，请返回办公室核对。</p>';
    } finally {
      $('ftReturnBtn').disabled = false;
    }
  }

  function updateTicks() {
    $('ticks').replaceChildren(...clip.goals.map(g => {
      const dot = document.createElement('i');
      dot.className = 'scored';
      dot.style.left = clamp(g.finish / totalSimDur) * 100 + '%';
      return dot;
    }));
  }

  function describeGoal(g) {
    if (g.point) return;
    const f = clip.sample(clamp(g.finish, 0, clip.duration));
    g.point = f.ball.slice();
    g.point[0] = g.point[0] < 52.5 ? 0 : 105;
    g.minute = g.minute || mappedMinute(w, f.seconds);
    g.result = (g.scoreAfter || f.score).join(' – ');
  }

  function updateHud(f, g) {
    const subject = replay?.goal;
    if (subject) describeGoal(subject);
    const focusId = subject && !subject.ownGoal ? subject.actor : f.focus;
    const q = f.p[focusId];
    const focusSide = focusId > 100 ? 1 : 0;

    put('minute', formatFootballClock(f.seconds, halfSecs));
    put('result', subject?.result ?? f.score.join(' – '));
    put('status', replay ? '慢动作回放' : w.phase === 'end' ? '全场结束' : w.phase === 'interval' ? '中场休息' : (f.half === 2 ? '下半场' : '上半场'));
    $('lamp').style.background = replay || w.phase === 'end' || w.phase === 'interval' ? 'var(--mint)' : '#ff445c';

    const detail = $('detail');
    if (replay) {
      detail.hidden = false;
      detail.textContent = replay.view ? `REPLAY ${replay.view} / 2 · 0.5×` : 'REPLAY · 0.5×';
    } else if (w.phase === 'end') {
      detail.hidden = false;
      detail.textContent = 'FULL TIME';
    } else {
      detail.hidden = true;
    }

    const stationBadge = document.querySelector('#station b');
    const wantBadge = rig.mode === '2d' ? 'LIVE' : '3D';
    if (stationBadge && stationBadge.textContent !== wantBadge) stationBadge.textContent = wantBadge;
    if (viewport.dataset.renderMode !== rig.mode) viewport.dataset.renderMode = rig.mode;
    const stTier = rig.getState().tier;
    if (viewport.dataset.gpuTier !== stTier) viewport.dataset.gpuTier = stTier;

    $('goal').hidden = !g;
    $('map').hidden = !!g || !!subject || rig.mode === '2d';
    $('focus').hidden = !!g || !q;

    if (g) {
      put('goalScore', g.result);
      const assistSub = !g.ownGoal && g.assisterName
        ? ` · 助攻 ${g.assisterNum ? '#' + g.assisterNum + ' ' : ''}${g.assisterName}`
        : '';
      put('team', `${cfg.clubNames[g.team]} · ${g.minute}′${assistSub}`);
      const nick = !g.ownGoal ? (cfg.nickByKey?.[`${g.team}:${g.scorerNum}`] || '') : '';
      const causal = !g.ownGoal ? goalCausalLabel(g.team, g.scorerUid) : '';
      put('scorer', !g.ownGoal && g.scorerName ? `${nick ? `「${nick}」` : ''}#${g.scorerNum} ${g.scorerName}${causal ? ` [${causal}]` : ''}` : '乌龙球');
      applyBadgeColors($('goalBadge'), cfg.kits[g.team]);
    } else {
      if (rig.mode !== '2d') drawMini(f);
      if (q) {
        put('number', String(q.num).padStart(2, '0'));
        const fArr = formArrowText(q.formTier);
        put('name', `${q.name || ''}${fArr ? ' ' + fArr : ''}`);
        const am = cfg.metaByUid?.[q.uid]?.aceMeta;
        const badgeKey = `${q.uid}:${q.isCaptain ? 1 : 0}:${am?.id || ''}:${q.styleTag || ''}`;
        if (badgeKey !== lastFocusBadgeKey) {
          lastFocusBadgeKey = badgeKey;
          const fb = $('focusBadges');
          if (fb) {
            fb.innerHTML = (q.isCaptain ? '<span class="focus-cap" title="场上队长">C</span>' : '')
              + (am ? `<span class="focus-ace" style="--ace-c:${am.color}">${am.short || am.name}</span>` : '')
              + (q.styleTag ? `<span class="focus-style" style="--style-c:${q.styleColor || '#94a3b8'}" title="球员个人球风画像">${q.styleTag}</span>` : '');
          }
        }
        $('event').dataset.card = subject || !f.showCard ? '' : (f.card || '');
        put('event', subject ? '进球回放' : f.card && !f.showCard ? '犯规' : (f.label || ''));
        $('energy').style.transform = 'scaleX(' + clamp(q.energy) + ')';
        $('focus').style.setProperty('--focus-accent', cfg.kits[focusSide].accent);
        applyBadgeColors($('focusBadge'), cfg.kits[focusSide]);
      }
    }

    // Dead-ball substitution toast check
    while (lastSubToastIdx < clip.subEvents.length && clip.subEvents[lastSubToastIdx].time <= t + 0.05) {
      const se = clip.subEvents[lastSubToastIdx++];
      put('subInText', `${cfg.clubNames[se.team]} #${se.inNum} ${se.inName}`);
      put('subOutText', `#${se.outNum} ${se.outName}`);
      subToastUntil = performance.now() + 3400;
      $('subToast').hidden = false;
      updatePendingBadges();
      if (!$('shoutPop').hidden) populateShoutTargets('shoutTarget');
    }
    if (!$('subToast').hidden && performance.now() > subToastUntil) {
      $('subToast').hidden = true;
    }

    // AI opponent tactical shift broadcast toast
    while (lastAiShiftIdx < clip.aiShiftEvents.length && clip.aiShiftEvents[lastAiShiftIdx].time <= t + 0.05) {
      const ae = clip.aiShiftEvents[lastAiShiftIdx++];
      if (ae.team !== hs) {
        showTouchToast('对手变招', `${ae.minute}′ ${cfg.clubNames[ae.team]}主帅：${ae.label}`, 'ai', 3800, 2);
      }
    }

    // Captain autonomous on-pitch talk & armband handover toast
    while (lastCaptainToastIdx < clip.captainEvents.length && clip.captainEvents[lastCaptainToastIdx].time <= t + 0.05) {
      const ce = clip.captainEvents[lastCaptainToastIdx++];
      if (ce.type === 'captainChange') {
        if (ce.team === hs) {
          showTouchToast('袖标移交', `队长离场，#${ce.num} ${ce.name} 接过队长袖标`, 'captain', 3600, 2);
        }
      } else if (ce.type === 'captainTalk') {
        if (ce.team === hs) {
          showTouchToast('队长喊话', ce.summary, ce.effective ? 'captain' : 'flat', 4600, 3);
        } else if (ce.effective) {
          showTouchToast('对手队长', `${cfg.clubNames[ce.team]} ${ce.summary}`, 'ai', 3400, 2);
        }
      }
    }

    // Lightweight Ace Skill text notification (prio 1: never overrides manager/captain shouts!)
    while (lastAceToastIdx < clip.aceEvents.length && clip.aceEvents[lastAceToastIdx].time <= t + 0.05) {
      const ae = clip.aceEvents[lastAceToastIdx++];
      if (ae.quiet) continue;
      if (ae.team === hs) {
        showTouchToast('王牌绝活', `#${ae.num} ${ae.name} 触发「${ae.aceName}」${ae.action ? ' · ' + ae.action : ''}`, 'ace', 2400, 1);
      } else {
        showTouchToast('对手王牌', `${cfg.clubNames[ae.team]} #${ae.num} ${ae.name} 触发「${ae.aceName}」`, 'ai', 2400, 1);
      }
    }

    // Obedience transparency cue: when a low-obedience maverick visibly defies coach tactics, clarify it's obedience (not a bug!)
    while (lastMaverickToastIdx < (clip.maverickEvents?.length || 0) && clip.maverickEvents[lastMaverickToastIdx].time <= t + 0.05) {
      const me = clip.maverickEvents[lastMaverickToastIdx++];
      if (me.team === hs) {
        showTouchToast('服从度', `#${me.num} ${me.name} 我行我素：${me.reason}`, 'maverick', 2600, 1);
      }
    }

    if (!$('touchToast').hidden && performance.now() > touchToastUntil) {
      $('touchToast').hidden = true;
      touchToastPrio = 0;
    }

    // V8.4-C: Expire timed 2B manga overlays cleanly
    const nowMs = performance.now();
    if (speedLinesUntil && nowMs >= speedLinesUntil) {
      speedLinesUntil = 0;
      $('speedLines')?.classList.remove('on');
    }
    if (aceCalloutUntil && nowMs >= aceCalloutUntil) {
      aceCalloutUntil = 0;
      const ac = $('aceCallout');
      if (ac) { ac.hidden = true; ac.classList.remove('pop'); }
    }
    if (replayWipeUntil && nowMs >= replayWipeUntil) {
      replayWipeUntil = 0;
      const rw = $('replayWipe');
      if (rw) { rw.hidden = true; rw.classList.remove('sweep'); }
    }

    // V8.4-C: 3B Single Active Ball-Carrier Minimal Overhead Pill (0 tags on other 21 players)
    const pt = $('protagTag');
    if (pt) {
      const modalOpen = !$('coachPanel').hidden || !$('halftimeModal').hidden || !$('fulltimeModal').hidden;
      const drawOwner = drawInfo?.protagOn && !modalOpen ? drawInfo.owner : null;
      if (drawOwner) {
        const proj = rig.project3D(drawOwner.x, 2.46, drawOwner.z);
        if (proj.visible) {
          pt.hidden = false;
          pt.style.left = clamp(proj.xPct, 8, 92).toFixed(2) + '%';
          pt.style.top = clamp(proj.yPct, 12, 84).toFixed(2) + '%';
          const sideIdx = f.own > 100 ? 1 : 0;
          const pKey = `${drawOwner.uid}:${drawOwner.isCaptain ? 1 : 0}:${sideIdx}`;
          if (pKey !== lastProtagKey) {
            lastProtagKey = pKey;
            pt.style.borderColor = cfg.kits[sideIdx].accent;
            pt.innerHTML = `<span class="pt-num">#${drawOwner.num}</span><span>${drawOwner.name}</span>${drawOwner.isCaptain ? '<span class="pt-cap">C</span>' : ''}`;
          }
        } else {
          pt.hidden = true;
        }
      } else {
        pt.hidden = true;
      }
    }

    $('progress').style.setProperty('--at', clamp(f.seconds / totalSimDur) * 100 + '%');
    put('elapsed', mappedMinute(w, f.seconds) + '′');
    $('again').disabled = !replay && t < 0.8;
    $('again').lastElementChild.textContent = replay ? '返回直播' : '慢放';
  }

  let drawInfo = null;
  function renderFrame(frameDt = 0.016, nowMs = performance.now()) {
    const g = clip.goals.find(q => t >= q.finish && t < q.finish + 3.1 && !clip.cutBetween(q.finish, t));
    if (g) describeGoal(g);
    const f = clip.sample(t);
    processLiveFxEvents();
    const shakeOff = sampleShake(frameDt, nowMs);
    drawInfo = rig.draw(f, t, replay, g, frameDt, {
      bulletActive: bulletRemain > 0 || hitstopRemain > 0,
      shakeOff,
    });
    if (!replay && !g) {
      if (f.runArrows?.length) vfxStats.runArrowFrames++;
      const z4d = drawInfo?.zoom4D ?? 0;
      if (z4d > vfxStats.maxZoom4D) vfxStats.maxZoom4D = Number(z4d.toFixed(3));
      if (z4d < vfxStats.minZoom4D) vfxStats.minZoom4D = Number(z4d.toFixed(3));
    }
    updateHud(f, g);
    return f;
  }

  function loop(now) {
    const dt = Math.max(0, now - lastFrameNow);
    lastFrameNow = now;

    if (!paused && !document.hidden && !tabSuperseded) {
      rig.budget(dt);
      const old = t;
      const stepDt = Math.min(dt, 90) * 0.001;

      if (replay) {
        t = Math.min(clip.duration, t + stepDt * 0.5);
        if (replay.goal && replay.auto && replay.view === 1 && t >= replay.goal.finish + 0.55) {
          replay.view = 2;
          t = Math.max(0, replay.goal.time - 0.55, clip.cuts.findLast(c => c <= replay.goal.time) ?? 0);
        } else if (t >= (replay.auto ? replay.goal.finish + 0.6 : replay.back)) {
          const wipeAccent = replay.goal ? cfg.kits[replay.goal.team]?.accent : null;
          t = replay.back;
          const stay = replay.stay;
          const wasAuto = Boolean(replay.auto);
          replay = null;
          if (wasAuto) triggerReplayWipe(wipeAccent);
          setPaused(stay);
        }
      } else {
        // V8.4-C: Hitstop beat (0.05s) + Ace Bullet-Time (0.42s @ 0.28x, live 1x/2x only)
        let effSpeed = speed;
        if (speed > 2) {
          hitstopRemain = 0;
          bulletRemain = 0;
        } else if (hitstopRemain > 0) {
          hitstopRemain = Math.max(0, hitstopRemain - stepDt);
          effSpeed = 0;
        } else if (bulletRemain > 0) {
          bulletRemain = Math.max(0, bulletRemain - stepDt);
          effSpeed = 0.28;
        }

        // Live real-time mode: keep simulation 0.38s ahead of playhead t
        const nextT = t + stepDt * effSpeed;
        const targetSim = nextT + 0.38;
        if (w.phase !== 'interval' && w.phase !== 'end') {
          const prevGoalCount = clip.goals.length;
          clip.stepUntil(targetSim, Math.max(30, Math.ceil(stepDt * Math.max(speed, 1) * 50) + 25));
          if (clip.goals.length !== prevGoalCount) updateTicks();
        }
        t = Math.min(clip.duration, nextT);

        // Automatic 0.5x TV goal replay at 1x speed with club-color broadcast diagonal wipe
        if (speed <= 1) {
          const g = clip.goals.find(q => !shownAutoReplays.has(q.index) && q.finish + 2.85 > old && q.finish + 2.85 <= t);
          if (g) {
            shownAutoReplays.add(g.index);
            hitstopRemain = 0;
            bulletRemain = 0;
            triggerReplayWipe(cfg.kits[g.team]?.accent);
            replay = { back: t, stay: false, goal: g, auto: true, view: 1 };
            t = Math.max(0, g.time - 0.85, clip.cuts.findLast(c => c <= g.time) ?? 0);
          }
        }

        // Trigger Halftime locker room pause when playhead reaches interval end
        if (w.phase === 'interval' && t >= clip.duration - 0.03 && !halftimeOpened) {
          openHalftimeModal();
        }
        // Trigger Full-Time report & writeback when match ends
        if (w.phase === 'end' && t >= clip.duration - 0.03 && !fulltimeOpened) {
          openFulltimeModal();
        }
      }
      renderFrame(stepDt, now);
    }
    requestAnimationFrame(loop);
  }

  // Controls event wiring
  $('play').onclick = () => {
    unlockAudioEngine();
    if (w.phase === 'end' || w.phase === 'interval') return;
    setPaused(!paused);
    showControls();
  };
  $('speed').onchange = e => {
    unlockAudioEngine();
    speed = Number(e.target.value) || 1;
    if (speed > 2) { hitstopRemain = 0; bulletRemain = 0; }
    showControls();
  };
  $('again').onclick = () => {
    unlockAudioEngine();
    if (replay) {
      t = replay.back;
      const stay = replay.stay;
      replay = null;
      setPaused(stay);
    } else if (t > 0.8) {
      hitstopRemain = 0;
      bulletRemain = 0;
      replay = { back: t, stay: paused };
      t = Math.max(0, t - 5.2);
      setPaused(false);
    }
    renderFrame(0.016, performance.now());
    showControls();
  };
  if ($('sfxBtn')) {
    $('sfxBtn').onclick = () => {
      unlockAudioEngine();
      const next = toggleSfx();
      updateAudioButtons();
      if (next.sfx) playMatchCue('whistle_foul', { volumeScale: 0.7 });
      showControls();
    };
  }
  if ($('bgmBtn')) {
    $('bgmBtn').onclick = () => {
      unlockAudioEngine();
      toggleBgm();
      updateAudioButtons();
      syncMatchBgm();
      showControls();
    };
  }

  // Non-pausing touchline shout popover
  $('shoutBtn').onclick = e => {
    unlockAudioEngine();
    e?.stopPropagation?.();
    if (w.phase === 'end' || w.phase === 'interval') return;
    const pop = $('shoutPop');
    const willOpen = pop.hidden;
    pop.hidden = !willOpen;
    if (willOpen) {
      populateShoutTargets('shoutTarget');
      updateShoutUI();
    }
    showControls();
  };
  const closeShoutPop = e => {
    e?.stopPropagation?.();
    $('shoutPop').hidden = true;
    showControls();
  };
  $('shoutPopClose').addEventListener('click', closeShoutPop);
  $('shoutPop').addEventListener('click', e => {
    if (e.target.closest('#shoutPopClose')) closeShoutPop(e);
  });
  $('picture').addEventListener('pointerdown', () => {
    unlockAudioEngine();
    if (!$('shoutPop').hidden) $('shoutPop').hidden = true;
  });
  $('liveShoutModes').addEventListener('click', e => {
    const btn = e.target.closest('button[data-shout]');
    if (!btn || btn.disabled) return;
    triggerShout(btn.dataset.shout, null, false);
  });
  $('shoutPlayerBtn').onclick = () => {
    if ($('shoutPlayerBtn').disabled) return;
    triggerShout('player', $('shoutTarget').value || null, false);
  };

  // Halftime locker-room talk
  $('htShoutModes').addEventListener('click', e => {
    const btn = e.target.closest('button[data-ht-shout]');
    if (!btn || btn.disabled) return;
    triggerShout(btn.dataset.htShout, null, true);
  });
  $('htShoutPlayerBtn').onclick = () => {
    if ($('htShoutPlayerBtn').disabled) return;
    triggerShout('player', $('htShoutTarget').value || null, true);
  };

  $('coachBtn').onclick = () => {
    unlockAudioEngine();
    if (!$('coachPanel').hidden) closeCoachDrawer();
    else openCoachDrawer();
  };
  $('coachClose').onclick = closeCoachDrawer;

  function onCoachTacticChanged(mainText) {
    const ob = buildTacticObedienceInfo();
    const curForm = FORMATIONS[w.shapes[hs]]?.name || '';
    const curOrd = ORDER_LABELS[w.orders[hs]] || '控球渗透';
    const curLane = LANE_LABELS_UI[w.lanes[hs]] || '进攻均衡';
    pendingTacticFlash = {
      main: `${curForm} · ${curOrd} · ${curLane}`,
      sub: ob.sub,
      tone: ob.tone,
    };
    triggerTacticFlash(mainText, ob.sub, ob.tone, 720);
  }

  $('coachFormation').onchange = e => {
    const idx = Number(e.target.value);
    if (!setFormation(w, hs, idx)) return;
    const fName = FORMATIONS[idx]?.name || idx;
    showCoachNotice(`阵型已切换为 ${fName}，恢复比赛后立即执行。`);
    onCoachTacticChanged(`阵型切换 · ${fName}`);
    renderCoachDrawer();
  };
  $('orderSeg').addEventListener('click', e => {
    const btn = e.target.closest('button[data-order]');
    if (!btn) return;
    if (!setOrder(w, hs, btn.dataset.order)) return;
    const lbl = ORDER_LABELS[btn.dataset.order] || btn.textContent;
    showCoachNotice(`战术打法已切换为「${lbl}」，球员将立即按新思路跑位出球。`);
    onCoachTacticChanged(`打法切换 · ${lbl}`);
    renderCoachDrawer();
  });
  $('laneSeg').addEventListener('click', e => {
    const btn = e.target.closest('button[data-lane]');
    if (!btn) return;
    if (!setLane(w, hs, btn.dataset.lane)) return;
    const lbl = LANE_LABELS_UI[btn.dataset.lane] || btn.textContent;
    showCoachNotice(`主攻方向已调整为「${lbl}」，立即生效。`);
    onCoachTacticChanged(`方向调整 · ${lbl}`);
    renderCoachDrawer();
  });

  $('pitchList').addEventListener('click', e => {
    const btn = e.target.closest('button[data-out-slot]');
    if (!btn || btn.disabled) return;
    const slotIdx = Number(btn.dataset.outSlot);
    selectedOutSlot = selectedOutSlot === slotIdx ? null : slotIdx;
    showCoachNotice(selectedOutSlot !== null ? '请在右侧替补席点选一名球员加入换人队列。' : '');
    renderCoachDrawer();
  });

  $('benchList').addEventListener('click', e => {
    const btn = e.target.closest('button[data-bench-uid]');
    if (!btn || btn.disabled || selectedOutSlot === null) return;
    const res = queueSubstitution(w, hs, selectedOutSlot, btn.dataset.benchUid);
    if (!res.ok) {
      showCoachNotice(res.reason);
    } else {
      selectedOutSlot = null;
      showCoachNotice(w.phase === 'interval' ? '已加入中场换人队列，下半场开球时立即生效。' : '已加入待换队列，将在下一次死球（界外球/角球/犯规等）时生效。');
    }
    renderCoachDrawer();
  });

  $('pendingList').addEventListener('click', e => {
    const btn = e.target.closest('button[data-cancel-slot]');
    if (!btn) return;
    cancelSubstitution(w, hs, Number(btn.dataset.cancelSlot));
    showCoachNotice('已取消该待执行换人。');
    renderCoachDrawer();
  });

  $('htCoachBtn').onclick = () => {
    $('halftimeModal').hidden = true;
    openCoachDrawer();
  };
  $('htResumeBtn').onclick = () => {
    unlockAudioEngine();
    $('halftimeModal').hidden = true;
    $('coachPanel').hidden = true;
    resumeSecondHalf(w);
    clip.recordFrame();
    clip.stepUntil(clip.duration + 0.42, 30);
    t = Math.max(0, clip.duration - 0.4);
    lastFxIdx = clip.fxEvents.length;
    updatePendingBadges();
    updateShoutUI();
    setPaused(false);
    playMatchCue('whistle_start');
    renderFrame(0.016, performance.now());
    showControls();
  };

  $('skipBtn').onclick = () => {
    unlockAudioEngine();
    if (fulltimeOpened) return;
    replay = null;
    clearTransientFx();
    fastFinish(w);
    clip.recordFrame();
    lastFxIdx = clip.fxEvents.length;
    t = clip.duration;
    updateTicks();
    renderFrame(0, performance.now());
    openFulltimeModal();
  };

  $('ftReturnBtn').onclick = () => { syncBgm(false); location.assign(backUrl); };
  if (isSandboxMode) $('backBtn').textContent = '进入生涯';
  $('backBtn').onclick = () => {
    if (isSandboxMode) {
      syncBgm(false);
      location.assign('./career.html');
      return;
    }
    if (!settled && !confirm('比赛尚未结束，直接返回办公室不会保存当前进度，确定返回吗？')) return;
    syncBgm(false);
    location.assign(backUrl);
  };

  const fullBtn = $('full');
  if (!viewport.requestFullscreen && !viewport.webkitRequestFullscreen) fullBtn.hidden = true;
  fullBtn.onclick = async () => {
    try {
      if (document.fullscreenElement) { await document.exitFullscreen(); return; }
      if (viewport.requestFullscreen) await viewport.requestFullscreen();
      else if (viewport.webkitRequestFullscreen) viewport.webkitRequestFullscreen();
    } catch {}
  };

  viewport.addEventListener('pointermove', showControls);
  viewport.addEventListener('pointerdown', showControls, true);

  const reclaimGpu = () => {
    lastFrameNow = performance.now();
    if (document.hidden) return;
    const wasSuperseded = tabSuperseded;
    tabSuperseded = false;
    tabClaimTs = Date.now();
    try { gpuBus?.postMessage({ type: 'claim', tabId, ts: tabClaimTs }); } catch {}
    rig.checkHealth();
    syncMatchBgm();
    if (wasSuperseded) renderFrame(0, performance.now());
  };
  onGpuRelease = reclaimGpu;

  document.addEventListener('visibilitychange', () => {
    lastFrameNow = performance.now();
    syncMatchBgm();
    if (!document.hidden) {
      reclaimGpu();
      renderFrame(0, performance.now());
    }
  });
  window.addEventListener('focus', reclaimGpu);
  viewport.addEventListener('pointerdown', () => { unlockAudioEngine(); if (tabSuperseded) reclaimGpu(); }, true);
  window.addEventListener('pagehide', e => {
    syncBgm(false);
    if (!e.persisted) {
      try { gpuBus?.postMessage({ type: 'release', tabId }); } catch {}
      try { gpuBus?.close?.(); } catch {}
      rig.dispose();
    }
  });

  // Preview-only live physics & tempo tuner panel (real-time mutation of w.tuning without pausing)
  const tunerBtn = $('tunerBtn');
  const tunerPanel = $('tunerPanel');
  const tunerBody = $('tunerBody');
  const tunerModBadge = $('tunerModBadge');
  const tunerCloudSaveBtn = $('tunerCloudSave');
  const tunerCloudHint = $('tunerCloudHint');
  const tunerResetBtn = $('tunerReset');
  const tunerCloseBtn = $('tunerClose');
  const tunerStatus = $('tunerStatus');

  if (isPreviewMode && tunerBtn && tunerPanel && tunerBody) {
    tunerBtn.hidden = false;
    const rowRefs = new Map();

    const formatVal = (spec, v) => `${Number(v).toFixed(spec.digits)}${spec.unit}`;

    const syncTunerBadges = () => {
      const modN = countModifiedTuning(w.tuning);
      tunerBtn.classList.toggle('modified', modN > 0);
      if (tunerModBadge) {
        tunerModBadge.hidden = modN === 0;
        tunerModBadge.textContent = String(modN);
      }
      if (tunerStatus) {
        tunerStatus.textContent = modN > 0
          ? `已调 ${modN} 项 · 实时生效并自动记住`
          : '拖动即刻生效 · 自动记住当前配置';
      }
    };

    const persistTuning = () => {
      try {
        if (countModifiedTuning(w.tuning) === 0) localStorage.removeItem(TUNING_STORAGE_KEY);
        else localStorage.setItem(TUNING_STORAGE_KEY, JSON.stringify(w.tuning));
      } catch {}
    };

    const syncAllSliders = () => {
      for (const spec of TUNING_SPECS) {
        const ref = rowRefs.get(spec.key);
        if (!ref) continue;
        const val = w.tuning[spec.key];
        const changed = Math.abs(val - spec.def) > 1e-6;
        ref.input.value = String(val);
        ref.valEl.textContent = formatVal(spec, val);
        ref.row.classList.toggle('changed', changed);
      }
      syncTunerBadges();
    };

    const frag = document.createDocumentFragment();

    // FIFA (EA FC) / eFootball Anti-Dizziness Camera Controls (live real-time mutation of activeCameraSettings)
    const camGroup = document.createElement('details');
    camGroup.className = 'tuner-group';
    camGroup.open = true;
    const camSum = document.createElement('summary');
    camSum.textContent = '📷 镜头防晕设置（FIFA / 实况标准）';
    camGroup.appendChild(camSum);
    const camWrap = document.createElement('div');
    camWrap.className = 'tuner-items';

    const camModeRow = document.createElement('div');
    camModeRow.className = 'tuner-row';
    const camModeTop = document.createElement('div');
    camModeTop.className = 'tuner-row-top';
    const camModeLab = document.createElement('label');
    camModeLab.className = 'tuner-label';
    camModeLab.textContent = '视角模式';
    const camModeSel = document.createElement('select');
    camModeSel.id = 'camModeSel';
    camModeSel.style.cssText = 'width:100%;margin-top:3px;padding:5px 8px;border-radius:7px;background:#0e1726;color:#f1f5f9;border:1px solid rgba(118,244,197,0.38);font-size:11.5px;';
    for (const [val, txt] of [
      ['parallel', '平行防晕（FIFA Co-Op / 实况广角 · 推荐）'],
      ['broadcast', '经典转播（微摆角）'],
    ]) {
      const opt = document.createElement('option');
      opt.value = val;
      opt.textContent = txt;
      camModeSel.appendChild(opt);
    }
    camModeSel.value = activeCameraSettings.mode;
    camModeSel.addEventListener('change', () => {
      activeCameraSettings.mode = camModeSel.value === 'broadcast' ? 'broadcast' : 'parallel';
      saveCameraSettings(activeCameraSettings);
      if (tunerStatus) tunerStatus.textContent = `已实时生效：视角 = ${activeCameraSettings.mode === 'parallel' ? '平行防晕' : '经典转播'}`;
    });
    const camModeHint = document.createElement('span');
    camModeHint.className = 'tuner-hint';
    camModeHint.textContent = '平行滑轨 + 锁死焦距零呼吸变焦，球场白线始终端正不甩头';
    camModeTop.append(camModeLab);
    camModeRow.append(camModeTop, camModeSel, camModeHint);
    camWrap.appendChild(camModeRow);

    const camSliderRefs = [];
    const makeCamSlider = (key, label, hintText) => {
      const r = document.createElement('div');
      r.className = 'tuner-row';
      const top = document.createElement('div');
      top.className = 'tuner-row-top';
      const lb = document.createElement('label');
      lb.className = 'tuner-label';
      lb.textContent = label;
      const valEl = document.createElement('span');
      valEl.className = 'tuner-val';
      const inp = document.createElement('input');
      inp.type = 'range';
      inp.className = 'tuner-slider';
      inp.min = '0';
      inp.max = '20';
      inp.step = '1';
      inp.value = String(activeCameraSettings[key]);
      valEl.textContent = `${activeCameraSettings[key]} / 20`;
      inp.addEventListener('input', () => {
        const next = clamp(Math.round(Number(inp.value)), 0, 20);
        activeCameraSettings[key] = next;
        valEl.textContent = `${next} / 20`;
        saveCameraSettings(activeCameraSettings);
        renderFrame(0.016);
        if (tunerStatus) tunerStatus.textContent = `已实时生效：${label} = ${next}`;
      });
      const hint = document.createElement('span');
      hint.className = 'tuner-hint';
      hint.textContent = hintText;
      top.append(lb, valEl);
      r.append(top, inp, hint);
      camSliderRefs.push({ key, inp, valEl });
      return r;
    };
    const scalePresetRow = document.createElement('div');
    scalePresetRow.className = 'tuner-row';
    const scalePresetTop = document.createElement('div');
    scalePresetTop.className = 'tuner-row-top';
    const scalePresetLab = document.createElement('label');
    scalePresetLab.textContent = '🎬 人:球:场 三维比例预设（FIFA / 实况三档）';
    const scalePresetSel = document.createElement('select');
    scalePresetSel.id = 'camScalePresetSel';
    scalePresetSel.style.cssText = 'width:100%;margin-top:4px;padding:6px 8px;border-radius:8px;background:#0e1726;color:#fde68a;border:1px solid rgba(250,204,21,0.42);font-size:12px;font-weight:600;';
    for (const [key, cfg] of Object.entries(VISUAL_SCALE_PRESETS)) {
      const opt = document.createElement('option');
      opt.value = key;
      opt.textContent = cfg.label;
      scalePresetSel.appendChild(opt);
    }
    const customPresetOpt = document.createElement('option');
    customPresetOpt.value = 'custom';
    customPresetOpt.textContent = '⚙ 自定义微调（手动调节下方高度/缩放/人球比例）';
    scalePresetSel.appendChild(customPresetOpt);
    const detectScalePreset = () => {
      for (const [key, cfg] of Object.entries(VISUAL_SCALE_PRESETS)) {
        if (Math.abs((activeCameraSettings.height ?? 10) - cfg.height) <= 0.5
          && Math.abs((activeCameraSettings.zoom ?? 11) - cfg.zoom) <= 0.5
          && Math.abs((activeCameraSettings.playerScale ?? 1.14) - cfg.playerScale) < 0.02
          && Math.abs((activeCameraSettings.ballScale ?? 1.18) - cfg.ballScale) < 0.03) {
          return key;
        }
      }
      return 'custom';
    };
    const scalePresetHint = document.createElement('span');
    scalePresetHint.className = 'tuner-hint';
    scalePresetHint.textContent = '头顶光标、阴影与门将/争顶高度自动等比耦合，零物理失真';
    scalePresetTop.appendChild(scalePresetLab);
    scalePresetRow.append(scalePresetTop, scalePresetSel, scalePresetHint);
    camWrap.appendChild(scalePresetRow);

    camWrap.appendChild(makeCamSlider('height', '镜头高度 (Height)', '10=FIFA转播高度(~20.6m)，15–20=教练大视野'));
    camWrap.appendChild(makeCamSlider('zoom', '镜头缩放 (Zoom)', '11=~45m黄金画幅，0–5=超广角全景，13–18=近景特写'));
    camWrap.appendChild(makeCamSlider('trackSpeed', '追球速度 (Ball Tracking)', '越低镜头越沉稳，短传倒脚背景几乎静止（推荐 6–10）'));

    const playerSizeRow = document.createElement('div');
    playerSizeRow.className = 'tuner-row';
    const playerSizeTop = document.createElement('div');
    playerSizeTop.className = 'tuner-row-top';
    const playerSizeLab = document.createElement('label');
    playerSizeLab.textContent = '🧍 球员模型比例（视觉耦合）';
    const playerSizeSel = document.createElement('select');
    playerSizeSel.id = 'camPlayerScaleSel';
    playerSizeSel.style.cssText = 'width:100%;margin-top:4px;padding:6px 8px;border-radius:8px;background:#0e1726;color:#f1f5f9;border:1px solid rgba(148,163,184,0.35);font-size:12px;';
    const PLAYER_SIZE_OPTS = [
      ['1.00', '1.00×（1:1 真实身高 · 适合近景特写）'],
      ['1.08', '1.08×（轻度微放大）'],
      ['1.14', '1.14×（FIFA / 实况转播黄金屏占比 · 默认）'],
      ['1.20', '1.20×（教练宽视野推荐）'],
      ['1.26', '1.26×（大号清晰识别）'],
    ];
    for (const [val, label] of PLAYER_SIZE_OPTS) {
      const opt = document.createElement('option');
      opt.value = val;
      opt.textContent = label;
      playerSizeSel.appendChild(opt);
    }
    const syncPlayerSizeSel = () => {
      const cur = Number(activeCameraSettings.playerScale ?? 1.14);
      let bestVal = '1.14', bestDiff = 99;
      for (const [val] of PLAYER_SIZE_OPTS) {
        const diff = Math.abs(Number(val) - cur);
        if (diff < bestDiff) { bestDiff = diff; bestVal = val; }
      }
      playerSizeSel.value = bestVal;
    };
    playerSizeTop.appendChild(playerSizeLab);
    playerSizeRow.append(playerSizeTop, playerSizeSel);
    camWrap.appendChild(playerSizeRow);

    const ballSizeRow = document.createElement('div');
    ballSizeRow.className = 'tuner-row';
    const ballSizeTop = document.createElement('div');
    ballSizeTop.className = 'tuner-row-top';
    const ballSizeLab = document.createElement('label');
    ballSizeLab.textContent = '⚽ 足球大小（视觉比例）';
    const ballSizeSel = document.createElement('select');
    ballSizeSel.id = 'camBallScaleSel';
    ballSizeSel.style.cssText = 'width:100%;margin-top:4px;padding:6px 8px;border-radius:8px;background:#0e1726;color:#f1f5f9;border:1px solid rgba(148,163,184,0.35);font-size:12px;';
    const BALL_SIZE_OPTS = [
      ['1.00', 'A. 1.00×（真实 22cm 比例）'],
      ['1.08', 'B. 1.08×（1:1 写实近景推荐）'],
      ['1.18', 'C. 1.18×（FIFA/实况黄金比例 · 默认）'],
      ['1.24', 'D. 1.24×（教练宽视野推荐）'],
      ['1.38', 'E. 1.38×（广角醒目）'],
    ];
    for (const [val, label] of BALL_SIZE_OPTS) {
      const opt = document.createElement('option');
      opt.value = val;
      opt.textContent = label;
      ballSizeSel.appendChild(opt);
    }
    const syncBallSizeSel = () => {
      const cur = Number(activeCameraSettings.ballScale ?? 1.18);
      let bestVal = '1.18', bestDiff = 99;
      for (const [val] of BALL_SIZE_OPTS) {
        const diff = Math.abs(Number(val) - cur);
        if (diff < bestDiff) { bestDiff = diff; bestVal = val; }
      }
      ballSizeSel.value = bestVal;
    };
    const ballSizeHint = document.createElement('span');
    ballSizeHint.className = 'tuner-hint';
    ballSizeHint.textContent = '贴地滚动无光圈干扰，高空飞行时自动浮现落点提示圈';
    ballSizeTop.appendChild(ballSizeLab);
    ballSizeRow.append(ballSizeTop, ballSizeSel, ballSizeHint);
    camWrap.appendChild(ballSizeRow);

    const camShakeRow = document.createElement('label');
    camShakeRow.style.cssText = 'display:flex;align-items:center;gap:7px;font-size:11.5px;color:#d7e9fa;cursor:pointer;margin-top:2px;';
    const camShakeInp = document.createElement('input');
    camShakeInp.type = 'checkbox';
    camShakeInp.checked = Boolean(activeCameraSettings.shake);
    camShakeInp.addEventListener('change', () => {
      activeCameraSettings.shake = Boolean(camShakeInp.checked);
      saveCameraSettings(activeCameraSettings);
      if (tunerStatus) tunerStatus.textContent = `已实时生效：进球/中柱震动 = ${activeCameraSettings.shake ? '开' : '关'}`;
    });
    camShakeRow.append(camShakeInp, document.createTextNode('开启进球/中柱微震（默认关闭防眩晕）'));
    camWrap.appendChild(camShakeRow);

    const syncCamControls = () => {
      camModeSel.value = activeCameraSettings.mode;
      for (const item of camSliderRefs) {
        item.inp.value = String(activeCameraSettings[item.key]);
        item.valEl.textContent = `${activeCameraSettings[item.key]} / 20`;
      }
      syncPlayerSizeSel();
      syncBallSizeSel();
      scalePresetSel.value = detectScalePreset();
      camShakeInp.checked = Boolean(activeCameraSettings.shake);
    };
    syncCamControls();

    scalePresetSel.addEventListener('change', () => {
      const pCfg = VISUAL_SCALE_PRESETS[scalePresetSel.value];
      if (!pCfg) return;
      activeCameraSettings.height = pCfg.height;
      activeCameraSettings.zoom = pCfg.zoom;
      activeCameraSettings.playerScale = pCfg.playerScale;
      activeCameraSettings.ballScale = pCfg.ballScale;
      saveCameraSettings(activeCameraSettings);
      syncCamControls();
      renderFrame(0.016);
      if (tunerStatus) tunerStatus.textContent = `已切换：${pCfg.label}`;
    });
    playerSizeSel.addEventListener('change', () => {
      activeCameraSettings.playerScale = Number(playerSizeSel.value) || 1.14;
      saveCameraSettings(activeCameraSettings);
      scalePresetSel.value = detectScalePreset();
      renderFrame(0.016);
      if (tunerStatus) tunerStatus.textContent = `已实时生效：球员比例 = ${activeCameraSettings.playerScale.toFixed(2)}×`;
    });
    ballSizeSel.addEventListener('change', () => {
      activeCameraSettings.ballScale = Number(ballSizeSel.value) || 1.18;
      saveCameraSettings(activeCameraSettings);
      scalePresetSel.value = detectScalePreset();
      renderFrame(0.016);
      if (tunerStatus) tunerStatus.textContent = `已实时生效：足球大小 = ${activeCameraSettings.ballScale.toFixed(2)}×`;
    });

    camGroup.appendChild(camWrap);
    frag.appendChild(camGroup);

    // V6 Team Brain & Standalone 3D Sandbox controls (Preview / Sandbox only)
    const v6Group = document.createElement('details');
    v6Group.className = 'tuner-group';
    v6Group.open = false;
    const v6Sum = document.createElement('summary');
    v6Sum.textContent = isSandboxMode ? 'V6 战术大脑 · 3D 独立沙盒' : 'V6 战术大脑 · 默契与紧迫度';
    v6Group.appendChild(v6Sum);
    const v6Wrap = document.createElement('div');
    v6Wrap.className = 'tuner-rows';

    // 1. Sandbox preset selector (lets user jump straight to Man City vs Arsenal / Barca vs Real / Cohesion 1.0 vs 0.55)
    const presetRow = document.createElement('div');
    presetRow.className = 'tuner-row';
    const presetTop = document.createElement('div');
    presetTop.className = 'tuner-row-top';
    const presetLab = document.createElement('label');
    presetLab.textContent = '对阵预设（独立 3D 沙盒）';
    const presetSel = document.createElement('select');
    presetSel.id = 'sandboxPresetSel';
    presetSel.style.cssText = 'width:100%;margin-top:4px;padding:6px 8px;border-radius:8px;background:#0e1726;color:#f1f5f9;border:1px solid rgba(148,163,184,0.35);font-size:12px;';
    for (const pr of SANDBOX_PRESETS) {
      const opt = document.createElement('option');
      opt.value = pr.id;
      opt.textContent = pr.label;
      if (isSandboxMode && pr.id === activePresetId) opt.selected = true;
      presetSel.appendChild(opt);
    }
    const presetGo = document.createElement('button');
    presetGo.type = 'button';
    presetGo.textContent = '切换对阵 ▶';
    presetGo.style.cssText = 'margin-top:6px;width:100%;padding:6px 10px;border-radius:8px;border:0;background:#0284c7;color:#fff;font-weight:700;font-size:12px;cursor:pointer;';
    presetGo.addEventListener('click', () => {
      const nextPreset = presetSel.value || 'peak_mci_ars';
      location.assign(`./match3d.html?sandbox=1&preset=${encodeURIComponent(nextPreset)}`);
    });
    presetTop.appendChild(presetLab);
    presetRow.append(presetTop, presetSel, presetGo);
    v6Wrap.appendChild(presetRow);

    // 2. Live Home / Away Team Cohesion sliders (0.00 -> 1.00)
    const makeCohSlider = (side, labelText) => {
      const r = document.createElement('div');
      r.className = 'tuner-row';
      const top = document.createElement('div');
      top.className = 'tuner-row-top';
      const lb = document.createElement('label');
      lb.textContent = labelText;
      const valEl = document.createElement('span');
      valEl.className = 'tuner-val';
      valEl.textContent = (w.teamCohesion[side] ?? 0.55).toFixed(2);
      const inp = document.createElement('input');
      inp.type = 'range';
      inp.min = '0';
      inp.max = '1';
      inp.step = '0.05';
      inp.value = String(w.teamCohesion[side] ?? 0.55);
      inp.addEventListener('input', () => {
        const next = clamp(Number(inp.value), 0, 1);
        w.teamCohesion[side] = next;
        valEl.textContent = next.toFixed(2);
      });
      const hint = document.createElement('div');
      hint.className = 'tuner-hint';
      hint.textContent = side === 0 ? '0.55=英超中游基线 · 1.00=满默契五走廊传控+Route2协同' : '调低可测试默契差红利，调满可测试巅峰对决';
      top.append(lb, valEl);
      r.append(top, inp, hint);
      return r;
    };
    v6Wrap.appendChild(makeCohSlider(0, `${cfg.clubNames[0]} 阵型默契度`));
    v6Wrap.appendChild(makeCohSlider(1, `${cfg.clubNames[1]} 阵型默契度`));

    // 3. Live matchContext targetDiff selector for home team
    const ctxRow = document.createElement('div');
    ctxRow.className = 'tuner-row';
    const ctxTop = document.createElement('div');
    ctxTop.className = 'tuner-row-top';
    const ctxLab = document.createElement('label');
    ctxLab.textContent = `${cfg.clubNames[0]} 本场净胜球目标（外部接口）`;
    const ctxVal = document.createElement('span');
    ctxVal.className = 'tuner-val';
    const fmtCtx = td => td > 0 ? `必胜 ≥+${td}` : '正常联赛 (0)';
    ctxVal.textContent = fmtCtx(w.matchContext?.[0]?.targetDiff ?? 0);
    const ctxInp = document.createElement('input');
    ctxInp.type = 'range';
    ctxInp.min = '0';
    ctxInp.max = '3';
    ctxInp.step = '1';
    ctxInp.value = String(clamp(w.matchContext?.[0]?.targetDiff ?? 0, 0, 3));
    ctxInp.addEventListener('input', () => {
      const td = Math.round(Number(ctxInp.value));
      w.matchContext = w.matchContext || [{ targetDiff: 0, stakes: 0.5 }, { targetDiff: 0, stakes: 0.5 }];
      w.matchContext[0] = { ...(w.matchContext[0] || {}), targetDiff: td, stakes: td > 0 ? 0.95 : 0.55 };
      ctxVal.textContent = fmtCtx(td);
    });
    ctxTop.append(ctxLab, ctxVal);
    ctxRow.append(ctxTop, ctxInp);
    v6Wrap.appendChild(ctxRow);

    // 4. Deterministic Match Replay Code exporter (lets user paste exact browser match for 1:1 replay diagnosis)
    const buildMatchReplayCode = () => {
      const compactRoster = side => (cfg.rosters?.[side] || []).map(p => ({
        n: p.num, nm: p.name, pos: p.primaryPos, a: p.attributes,
        e: Number((p.energy ?? 1).toFixed(2)), f: p.formTier || 0,
        ...(p.aceSkill ? { ace: p.aceSkill } : {}),
      }));
      const payload = {
        v: 1,
        mode: isSandboxMode ? 'sandbox' : 'career',
        seed: cfg.seed,
        fixtureId: cfg.fixtureId,
        clubNames: cfg.clubNames,
        humanSide: cfg.humanSide,
        halfSecs: cfg.halfSecs,
        init: {
          shapes: cfg.shapes, orders: cfg.orders, lanes: cfg.lanes,
          authority: cfg.authority, teamCohesion: cfg.teamCohesion,
          matchContext: cfg.matchContext, aiCoachLevels: cfg.aiCoachLevels,
          aiCoachProfiles: cfg.aiCoachProfiles,
        },
        final: {
          min: mappedMinute(w), phase: w.phase, score: [...w.score],
          shapes: [...w.shapes], orders: [...w.orders], lanes: [...w.lanes],
          teamCohesion: [...(w.teamCohesion || cfg.teamCohesion)],
        },
        stats: [0, 1].map(s => ({
          sh: w.teamStats?.[s]?.shots || 0, on: w.teamStats?.[s]?.onTarget || 0,
          pOk: w.teamStats?.[s]?.passesOk || 0, pAtt: w.teamStats?.[s]?.passes || 0,
          sv: w.teamStats?.[s]?.saves || 0, cr: w.teamStats?.[s]?.crosses || 0,
          hr: w.teamStats?.[s]?.highRegains || 0, cp: w.teamStats?.[s]?.counterPasses || 0,
          poss: Math.round(w.teamStats?.[s]?.possession || 0),
        })),
        goals: (w.goalRecords || []).map(g => ({
          min: g.minute, s: g.side, sc: g.scorerName, as: g.assisterName || '',
          ...(g.aceName ? { ace: g.aceName } : {}), ...(g.ownGoal ? { og: 1 } : {}),
        })),
        tactics: (w.tacticSnapshots || []).slice(-12),
        shouts: (w.shoutLogs || []).map(x => ({ min: x.minute, s: x.side, mode: x.mode, tone: x.tone, lifted: x.lifted, dropped: x.dropped })),
        aces: (w.aceLogs || []).slice(0, 16).map(x => ({ min: x.minute, s: x.side, nm: x.name, id: x.aceId })),
        tuning: { ...w.tuning },
        camera: { ...activeCameraSettings },
        rosters: [compactRoster(0), compactRoster(1)],
      };
      return 'MATCH3D_REPLAY_V1:' + JSON.stringify(payload);
    };

    const copyReplayCode = async (btn, fallbackBox) => {
      const code = buildMatchReplayCode();
      let copied = false;
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(code);
          copied = true;
        }
      } catch {}
      if (fallbackBox) {
        fallbackBox.value = code;
        fallbackBox.hidden = false;
        try { fallbackBox.select(); } catch {}
      }
      if (btn) {
        const prev = btn.dataset.origLabel || btn.textContent;
        btn.dataset.origLabel = prev;
        btn.textContent = copied ? '✓ 已复制复盘码（直接发给AI即可）' : '已展开复盘码（请全选复制）';
        setTimeout(() => { btn.textContent = prev; }, 2600);
      }
    };

    const replayRow = document.createElement('div');
    replayRow.className = 'tuner-row';
    const replayBtn = document.createElement('button');
    replayBtn.id = 'tunerReplayCodeBtn';
    replayBtn.type = 'button';
    replayBtn.textContent = '📋 复制当前复盘码（给 AI 1:1 复盘）';
    replayBtn.style.cssText = 'width:100%;padding:7px 10px;border-radius:8px;border:1px solid rgba(56,189,248,0.45);background:rgba(14,116,144,0.28);color:#e0f2fe;font-weight:700;font-size:12px;cursor:pointer;';
    const replayBox = document.createElement('textarea');
    replayBox.hidden = true;
    replayBox.readOnly = true;
    replayBox.rows = 3;
    replayBox.style.cssText = 'width:100%;margin-top:6px;padding:6px;border-radius:6px;background:#09111d;color:#cbd5e1;border:1px solid rgba(148,163,184,0.3);font-size:10px;font-family:monospace;';
    replayBtn.addEventListener('click', () => copyReplayCode(replayBtn, replayBox));
    replayRow.append(replayBtn, replayBox);
    v6Wrap.appendChild(replayRow);

    const ftReplayBtn = $('ftReplayCodeBtn');
    const ftReplayBox = $('ftReplayCodeBox');
    if (ftReplayBtn) {
      ftReplayBtn.hidden = false;
      ftReplayBtn.onclick = () => copyReplayCode(ftReplayBtn, ftReplayBox);
    }

    v6Group.appendChild(v6Wrap);
    frag.appendChild(v6Group);

    for (const grp of TUNING_GROUPS) {
      const details = document.createElement('details');
      details.className = 'tuner-group';
      details.open = true;
      const sum = document.createElement('summary');
      sum.textContent = `${grp.title} (${grp.count})`;
      details.appendChild(sum);
      const wrap = document.createElement('div');
      wrap.className = 'tuner-items';
      for (const spec of TUNING_SPECS.filter(s => s.group === grp.id)) {
        const row = document.createElement('div');
        row.className = 'tuner-row';
        const top = document.createElement('div');
        top.className = 'tuner-row-top';
        const lbl = document.createElement('label');
        lbl.className = 'tuner-label';
        lbl.htmlFor = `tune_${spec.key}`;
        lbl.textContent = spec.label;
        const valWrap = document.createElement('span');
        valWrap.className = 'tuner-val';
        const valEl = document.createElement('span');
        valEl.textContent = formatVal(spec, w.tuning[spec.key]);
        const defEl = document.createElement('span');
        defEl.className = 'tuner-def';
        defEl.textContent = `(默认 ${formatVal(spec, spec.def)})`;
        valWrap.append(valEl, defEl);
        top.append(lbl, valWrap);

        const input = document.createElement('input');
        input.id = `tune_${spec.key}`;
        input.type = 'range';
        input.className = 'tuner-slider';
        input.min = String(spec.min);
        input.max = String(spec.max);
        input.step = String(spec.step);
        input.value = String(w.tuning[spec.key]);
        input.dataset.tuneKey = spec.key;

        const hint = document.createElement('span');
        hint.className = 'tuner-hint';
        hint.textContent = spec.hint;

        input.addEventListener('input', () => {
          const next = Number(Number(input.value).toFixed(spec.digits));
          w.tuning[spec.key] = Math.max(spec.min, Math.min(spec.max, next));
          valEl.textContent = formatVal(spec, w.tuning[spec.key]);
          row.classList.toggle('changed', Math.abs(w.tuning[spec.key] - spec.def) > 1e-6);
          syncTunerBadges();
          if (tunerStatus) {
            tunerStatus.textContent = `已实时生效：${spec.label} = ${formatVal(spec, w.tuning[spec.key])}`;
          }
          persistTuning();
        });

        row.append(top, input, hint);
        wrap.appendChild(row);
        rowRefs.set(spec.key, { row, input, valEl });
      }
      details.appendChild(wrap);
      frag.appendChild(details);
    }
    tunerBody.appendChild(frag);
    syncAllSliders();

    const fmtSyncTime = ms => {
      try {
        return new Date(ms || Date.now()).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      } catch {
        return '刚刚';
      }
    };

    // Auto-hydrate saved cloud tuning & camera settings when user is already signed in
    initCloudTunerSync({
      onState: st => {
        if (!tunerCloudHint) return;
        if (st.offline) {
          tunerCloudHint.textContent = '本地自动保存已就绪（当前离线，联网后可云端同步）';
          return;
        }
        if (st.signedIn && st.config) {
          if (st.config.tuning && typeof st.config.tuning === 'object') {
            Object.assign(w.tuning, normalizeTuning(st.config.tuning));
            persistTuning();
            syncAllSliders();
          }
          if (st.config.camera && typeof st.config.camera === 'object' && Number(st.config.camera.schemaVer || 0) >= 2) {
            Object.assign(activeCameraSettings, normalizeCameraForCloud(st.config.camera));
            saveCameraSettings(activeCameraSettings);
            syncCamControls();
          }
          tunerCloudHint.style.color = '#86efac';
          tunerCloudHint.textContent = `☁️ 已自动同步云端参数与镜头（${fmtSyncTime(st.config.updatedAtMs)}）`;
        } else if (st.signedIn) {
          tunerCloudHint.style.color = '#93c5fd';
          tunerCloudHint.textContent = `☁️ 已登录 ${st.user?.email || ''} · 点「保存到云端」同步当前配置`;
        }
      },
    });

    const setTunerOpen = open => {
      tunerPanel.hidden = !open;
      tunerBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open && !$('shoutPop').hidden) $('shoutPop').hidden = true;
    };

    const stopBubble = e => e.stopPropagation();
    tunerBtn.addEventListener('pointerdown', stopBubble);
    tunerPanel.addEventListener('pointerdown', stopBubble);
    tunerPanel.addEventListener('click', stopBubble);

    tunerBtn.addEventListener('click', e => {
      e.stopPropagation();
      setTunerOpen(tunerPanel.hidden);
    });
    tunerCloseBtn?.addEventListener('click', () => setTunerOpen(false));

    let resetTimer = 0;
    tunerResetBtn?.addEventListener('click', () => {
      for (const spec of TUNING_SPECS) w.tuning[spec.key] = TUNING_DEFAULTS[spec.key];
      Object.assign(activeCameraSettings, CAM_DEFAULTS);
      saveCameraSettings(activeCameraSettings);
      syncCamControls();
      syncAllSliders();
      persistTuning();
      if (tunerCloudHint) {
        tunerCloudHint.style.color = '#fde68a';
        tunerCloudHint.textContent = '已恢复本地默认参数（如需覆盖云端，请再点一次「保存到云端」）';
      }
      clearTimeout(resetTimer);
      tunerResetBtn.textContent = '✓ 已恢复默认';
      resetTimer = setTimeout(() => { tunerResetBtn.textContent = '↺ 恢复默认'; }, 1600);
    });

    let saveTimer = 0;
    tunerCloudSaveBtn?.addEventListener('click', async () => {
      if (tunerCloudSaveBtn.disabled) return;
      tunerCloudSaveBtn.disabled = true;
      tunerCloudSaveBtn.textContent = '⏳ 保存中...';
      if (tunerCloudHint) {
        tunerCloudHint.style.color = '#93c5fd';
        tunerCloudHint.textContent = '正在同步至云端（首次保存会弹出 Google 登录确认）...';
      }
      try {
        const res = await saveCloudTunerConfig({
          tuning: w.tuning,
          camera: activeCameraSettings,
          preset: activePresetId || 'peak_mci_ars',
          label: `V1.1 调参 (${countModifiedTuning(w.tuning)} 项调整)`,
        });
        if (res?.redirected) return;
        clearTimeout(saveTimer);
        tunerCloudSaveBtn.textContent = '✓ 已保存到云端';
        if (tunerCloudHint) {
          tunerCloudHint.style.color = '#86efac';
          tunerCloudHint.textContent = `✓ 云端已保存（${fmtSyncTime(res?.updatedAtMs)}）· 我下次仿真会自动按你的设置跑`;
        }
        saveTimer = setTimeout(() => { tunerCloudSaveBtn.textContent = '☁️ 保存到云端'; }, 2400);
      } catch (err) {
        const code = String(err?.code || err?.message || '');
        const popupBlocked = /popup-blocked|popup-closed|cancelled-popup|unauthorized-domain/i.test(code) || window.self !== window.top;
        tunerCloudSaveBtn.textContent = '⚠ 保存失败，点此重试';
        if (tunerCloudHint) {
          tunerCloudHint.style.color = '#fca5a5';
          if (popupBlocked) {
            tunerCloudHint.innerHTML = `弹窗登录被拦截，请 <a href="${location.href}" target="_blank" rel="noopener noreferrer" style="color:#7dd3fc;text-decoration:underline;">在新标签页打开</a> 后点击保存`;
          } else {
            tunerCloudHint.textContent = `保存未完成：${(err?.message || '网络异常').slice(0, 72)}`;
          }
        }
      } finally {
        tunerCloudSaveBtn.disabled = false;
      }
    });
  }

  document.addEventListener('keydown', e => {
    unlockAudioEngine();
    if (e.key === 'Escape') {
      if (tunerPanel && !tunerPanel.hidden) { tunerPanel.hidden = true; tunerBtn?.setAttribute('aria-expanded', 'false'); return; }
      if (!$('shoutPop').hidden) { $('shoutPop').hidden = true; showControls(); return; }
      if (!$('coachPanel').hidden) { closeCoachDrawer(); return; }
    }
    if (e.altKey || e.ctrlKey || e.metaKey || e.target.matches('select,input,button,a,textarea')) return;
    if (e.key === ' ') { e.preventDefault(); $('play').click(); }
    else if (e.key === 'r' || e.key === 'R') { e.preventDefault(); $('again').click(); }
    else if (e.key === 's' || e.key === 'S') { e.preventDefault(); $('shoutBtn').click(); }
    else if (e.key === 't' || e.key === 'T') { e.preventDefault(); $('coachBtn').click(); }
    else if (e.key === 'f' || e.key === 'F') { e.preventDefault(); fullBtn.click(); }
  });

  // Expose debug handle for automated browser E2E testing
  window.match3dDebug = {
    cfg, w, clip, vfxStats, audioStats, tuning: w.tuning, isPreviewMode, isSandboxMode,
    get audioPrefs() { return getAudioPrefs(); },
    get time() { return t; },
    get paused() { return paused; },
    get settled() { return settled; },
    get zoom4D() { return rig.zoom4D; },
    get rigState() { return rig.getState(); },
    get teamCohesion() { return w.teamCohesion; },
    get matchContext() { return w.matchContext; },
    brainSnapshot(side = 0) { return getTeamBrain(w, side); },
    simulateContextLoss() { return rig.simulateContextLoss(); },
    checkHealth() { rig.checkHealth(); return rig.getState(); },
    fastToHalftime() {
      while (w.phase !== 'interval' && w.phase !== 'end') clip.stepOne();
      lastFxIdx = clip.fxEvents.length;
      t = clip.duration;
      renderFrame(0, performance.now());
      if (w.phase === 'interval') openHalftimeModal();
    },
  };

  updateAudioButtons();
  updatePendingBadges();
  updateShoutUI();
  renderFrame(0.016, performance.now());
  $('loading').hidden = true;
  playMatchCue('whistle_start');
  syncMatchBgm();
  if (cfg.preMatchHighlights?.length) {
    showTouchToast('赛前军心', cfg.preMatchHighlights.join(' · '), 'good', 4800, 2);
  }
  showControls();
  lastFrameNow = performance.now();
  requestAnimationFrame(loop);
}

boot().catch(err => {
  console.error('match3d boot error:', err);
  put('message', '加载 3D 赛场时出现异常，请返回办公室重试。');
  $('fallbackActions').hidden = false;
  $('fallbackSimBtn').hidden = true;
  $('fallbackBackBtn').onclick = () => location.assign('./career.html');
});
