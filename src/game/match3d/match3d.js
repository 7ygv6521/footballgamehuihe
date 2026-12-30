import * as T from 'three';
import { stadium, canvas, texture } from './field.js';
import { createKitContext, player } from './players.js';
import { createLiveStream } from './live-tape.js';
import { createMatchVFX, ACE_VFX_PALETTE } from './vfx.js';
import { match, resumeSecondHalf, queueSubstitution, cancelSubstitution, setFormation, setOrder, setLane, fastFinish, mappedMinute, applyShout, canShout, currentShoutWindow, ORDER_LABELS } from './sim/rules.mjs';
import { prepareCareerMatch3D, buildCareerResult3D } from './career-bridge.js';
import { read, change } from '../competition/save.js';
import { currentWeek, recordResult } from '../competition/season.js';
import { warm } from '../competition/fast.js';
import { PLAYER_DATA } from '../data/player-data.js';

const $ = id => document.getElementById(id);
const V = (...a) => new T.Vector3(...a);
const clamp = (x, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, x));
const smooth = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const put = (id, text) => { const el = $(id); if (el && el.textContent !== text) el.textContent = text; };

const FORMATIONS = PLAYER_DATA.formations || [];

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

// V8.4-C: 4A -> 4D Automatic World Cup Breathing Broadcast Camera (no manual toggle, zero jarring jumps)
function follow(clip) {
  const hz = 20;
  const jump = (a, b) => (a[0] - b[0]) ** 2 + (a[2] - b[2]) ** 2 > 2.7 ** 2;
  let zoomFactor = 0;
  let lastWallNow = performance.now();
  return (t, raw, cam, sun, replay, opts = {}) => {
    const nowMs = performance.now();
    const wallDt = clamp((nowMs - lastWallNow) * 0.001, 0.001, 0.12);
    lastWallNow = nowMs;

    const dur = clip.duration;
    const last = Math.ceil(dur * hz);
    const center = Math.round(t * hz);
    const span = replay ? 0.47 : 0.92, lead = replay ? 0.062 : 0.11;
    let X = 0, Y = 0, Z = 0, total = 0;
    for (const dir of [-1, 1]) {
      let b = raw;
      for (let i = center + (dir === 1 ? 1 : 0); i >= 0 && i <= last; i += dir) {
        const dt = i / hz - t - lead;
        if (Math.abs(dt) > span) break;
        const a = clip.ballAt(Math.min(dur, i / hz));
        if (clip.cutBetween(t, Math.min(dur, i / hz)) || jump(a, b)) break;
        b = a;
        const w = (1 + Math.cos(dt * Math.PI / span)) ** 2;
        X += w * a[0]; Y += w * a[1]; Z += w * a[2]; total += w;
      }
    }
    const x = total ? X / total : raw[0], z = total ? Z / total : raw[2];
    const high = total ? Y / total : raw[1];
    const distMid = Math.abs(x - 52.5);

    // 4A classic high-and-wide in midfield -> smoothly breathe lower & closer into 4D in attacking final third / shots / Ace bullet-time
    const zoneZoom = smooth((distMid - 22) / 21);
    const spdZoom = smooth(((opts.ballSpeed || 0) - 17) / 9) * (0.42 + 0.58 * zoneZoom);
    const targetZoom = replay ? 0 : clamp(Math.max(zoneZoom, spdZoom, opts.bulletActive ? 0.96 : 0));
    const rate = targetZoom > zoomFactor ? 3.2 : 1.7;
    zoomFactor += (targetZoom - zoomFactor) * (1 - Math.exp(-rate * wallDt));
    const z4d = replay ? 0 : zoomFactor;

    const box = smooth((distMid - 23) / 24);
    const close = smooth((z - 32) / 32);
    const knee = a => a <= -4 ? 0 : a >= 4 ? a : (a + 4) ** 2 / 16;
    const cx = 6.5 + knee(x - 6.5) - knee(x - 98.5);
    const flank = smooth((Math.abs(z - 34) - 13) / 21);
    const far = smooth((33 - z) / 29) * (1 - box * 0.87);
    const cz = z + (34 - z) * (0.17 * box + (1 - 0.17 * box) * (0.13 + 0.18 * flank)) + 0.88 * far;
    const cy = 0.78 + Math.min(2.45, Math.max(0, high - 0.35)) * 0.42;
    const mouth = replay ? 0 : box * (1 - smooth((Math.abs(z - 34) - 9) / 21));
    const ax = 52.5 + (cx - 52.5) * (replay ? 0.75 : 0.57 + 0.11 * close + 0.198 * mouth + 0.055 * z4d);
    const ayBase = replay ? 11.8 + close * 6 : 23.8 - 2.15 * box + close * 5.8 + 5.3 * far + 9.35 * mouth;
    const ay = replay ? ayBase : Math.max(14.2, ayBase - 4.6 * z4d);
    const azBase = replay ? 76 + 7 * close : 79 + 9 * close - 3.15 * mouth;
    const az = replay ? azBase : azBase - 7.2 * z4d;

    const sh = opts.shakeOff;
    const sx = sh ? sh[0] : 0, sy = sh ? sh[1] : 0, sz = sh ? sh[2] : 0;
    cam.position.set(ax + sx, ay + sy, az + sz);
    cam.lookAt(cx + sx * 0.55, cy + sy * 0.55, cz + sz * 0.55);

    const depth = Math.hypot(cx - ax, cy - ay, cz - az);
    const reachBase = replay ? 17.2 + 2 * close : 24.8 - 4.1 * box + 3.4 * close - 5.75 * far - 2.56 * mouth;
    const reach = replay ? reachBase : reachBase * (1 - 0.16 * z4d);
    const flat = Math.hypot(cx - ax, cz - az);
    const fit = (fx, fy, fz) => {
      const u = fx - ax, v = fy - ay, ww = fz - az, k = (u * (cx - ax) + ww * (cz - az)) / flat;
      const fwd = Math.max(1, (k * flat + v * (cy - ay)) / depth);
      return Math.max(Math.abs(ww * (cx - ax) - u * (cz - az)) / flat / 1.55, Math.abs(v * flat - k * (cy - ay)) / depth / 0.80) / fwd;
    };
    let lens = Math.max(reach / depth * 9 / 16, fit(...raw));
    if (distMid > 20) {
      const end = x < 52.5 ? 0 : 105;
      const visible = smooth((distMid - 20) / 16);
      lens += visible * Math.max(0, fit(end, 2.44, 30.34) - lens, fit(end, 0.1, 37.66) - lens, fit(end, 2.44, 37.66) - lens, fit(end, 0.1, 30.34) - lens);
    }
    cam.fov = 360 / Math.PI * Math.atan(lens);
    cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
    sun.target.position.set(cx, 0, cz); sun.position.set(cx + 30, 41, cz + 17);
    return z4d;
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
    patch(edge, n, 0x101929);
  });
  for (const h of hexagons) patch(h, h.reduce((a, b) => a.add(b), V()).normalize(), 0xfffef8);
  const g = new T.BufferGeometry();
  for (const [k, a] of [['position', pts], ['normal', ns], ['color', cols]]) g.setAttribute(k, new T.Float32BufferAttribute(a, 3));
  const m = new T.Mesh(g, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.52 }));
  m.add(new T.Mesh(new T.SphereGeometry(0.111, 24, 16), new T.MeshBasicMaterial({ color: 0x8e959d })));
  const edge = new T.Mesh(new T.SphereGeometry(0.122, 24, 16), new T.MeshBasicMaterial({ side: T.BackSide, color: 0x1c2936 }));
  m.add(edge); m.userData.edge = edge;
  m.castShadow = true; scene.add(m);
  return m;
}

function createSceneRig(clip, cfg) {
  const renderer = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', alpha: false });
  const cam = new T.PerspectiveCamera(25, 16 / 9, 0.065, 245);
  const scene = new T.Scene();
  renderer.domElement.id = 'pitch';
  $('picture').prepend(renderer.domElement);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  scene.background = new T.Color(0x9ec9ec);
  scene.fog = new T.FogExp2(0xc5d5df, 0.00445);

  const sun = new T.DirectionalLight(0xffebce, 2.16);
  scene.add(sun, sun.target);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 28, bottom: -28, near: 1, far: 122 });
  const maxAniso = Math.min(4, renderer.capabilities.getMaxAnisotropy?.() || 1);
  const shadowSize = innerWidth < 1100 ? 1024 : 2048;
  sun.shadow.mapSize.set(shadowSize, shadowSize);
  sun.shadow.normalBias = 0.018;
  sun.shadow.bias = -0.00015;
  scene.add(new T.HemisphereLight(0xe4f3ff, 0x9baf8b, 1.61));
  const rim = new T.DirectionalLight(0xfff5de, 1);
  rim.position.set(-8, 6, -5);
  scene.add(rim);

  const animate = stadium(scene, { openCameraBay: true });
  const lens = follow(clip);
  const ball = footballMesh(scene);

  const kitCtx = createKitContext(cfg.kits, [
    [...cfg.rosters[0], ...cfg.benches[0]],
    [...cfg.rosters[1], ...cfg.benches[1]],
  ]);
  // Clamp anisotropy on all scene textures to device capability
  scene.traverse(obj => {
    const mats = Array.isArray(obj.material) ? obj.material : obj.material ? [obj.material] : [];
    for (const m of mats) {
      if (m.map) m.map.anisotropy = Math.min(m.map.anisotropy || 1, maxAniso);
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

  renderer.domElement.addEventListener('webglcontextlost', e => {
    e.preventDefault();
    contextLost = true;
  }, false);
  renderer.domElement.addEventListener('webglcontextrestored', () => {
    contextLost = false;
    // Re-upload all CPU-backed DataTextures & materials cleanly after Android/mobile GPU context restore!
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
  }, false);

  const steps = [1600, 1280, 960];
  let level = innerWidth < 850 ? 2 : innerWidth < 1200 ? 1 : 0, avg = 0, samples = 0, fast = 0;
  const resize = () => renderer.setSize(steps[level], steps[level] * 9 / 16, false);
  resize();

  function budget(dt) {
    if (dt > 250 || contextLost) return;
    avg += dt;
    if (++samples < 60) return;
    const ms = avg / samples; avg = 0; samples = 0;
    fast = ms < 19 ? fast + 1 : 0;
    const minLevel = innerWidth < 850 ? 2 : innerWidth < 1200 ? 1 : 0;
    const next = clamp(level + (ms > 38 ? 1 : fast >= 5 ? -1 : 0), minLevel, steps.length - 1);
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

  function draw(f, t, replay, goal, frameDt = 0.016, fxOpts = null) {
    if (contextLost) return { protagOn: false, owner: null, zoom4D: lastZoom4D };
    lastZoom4D = lens(t, f.ball, cam, sun, replay, {
      ballSpeed: f.ballSpeed || 0,
      bulletActive: Boolean(fxOpts?.bulletActive),
      shakeOff: fxOpts?.shakeOff || null,
    });
    if (replay?.goal && replay.view) replayLens(clip, t, cam, replay.view, replay.goal);

    frustum.setFromProjectionMatrix(pv.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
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
      patchShadow(count++, p.x, p.z, 1.3);
      // Knee-slide celebration grass spray
      if (p.scorer && p.celebKind === 0 && p.celebrationTime > 0.55 && p.celebrationTime < 1.95 && frameDt > 0.001 && Math.random() < 0.45) {
        vfx.spawnGrass(p.x, p.z, 3, 2.0, 1.4);
      }
    }

    const [bx, by, bz] = f.ball;
    ball.position.set(bx, by, bz);
    ball.userData.edge.scale.setScalar(0.9 + 0.1 * smooth((cam.position.distanceTo(ball.position) - 16) / 23));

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
      caution.position.set(culprit.x, 2.61, culprit.z);
      caution.quaternion.copy(cam.quaternion); caution.rotateZ(-0.12);
      caution.children[1].material.color.set(f.card === 'red' ? 0xff233d : 0xffdd2d);
      caution.scale.setScalar(clamp(cam.position.distanceTo(caution.position) / 42, 1.14, 2.5));
    }
    const protagOn = showProtag && !caution.visible;
    marker.visible = protagOn;
    const accent = f.own > 100 ? awayAccentHex : homeAccentHex;
    if (protagOn) {
      marker.quaternion.copy(cam.quaternion);
      marker.position.set(owner.x, 2.14, owner.z);
      marker.children[1].material.color.set(accent);
      marker.scale.setScalar(clamp(cam.position.distanceTo(marker.position) / 68, 0.72, 1.05));
    }
    vfx.updateProtagRing(owner, accent, t, protagOn);
    vfx.updateBallTrail(clip, t, f, cam);
    vfx.updateRunArrows(f, !goal && !replay, homeAccentHex, awayAccentHex);
    vfx.step(frameDt, cam);

    patchShadow(count++, bx, bz, 0.49 + 0.16 * Math.min(2, by));
    shadow.count = count; shadow.instanceMatrix.needsUpdate = true;
    animate(t, goal ? t - goal.finish - 0.102 : -1, goal?.point, goal?.team, !!goal && !replay && t > goal.finish + 0.84, goal?.net);
    renderer.render(scene, cam);
    return { protagOn, owner, zoom4D: lastZoom4D };
  }

  return { cam, scene, renderer, vfx, project3D, draw, budget, get zoom4D() { return lastZoom4D; } };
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
  const slot = Number(q.get('slot'));
  const token = q.get('token');
  const fixtureId = q.get('fixture');
  const backUrl = [1, 2, 3].includes(slot) ? './career.html?return=' + slot : './career.html';

  if (![1, 2, 3].includes(slot) || !token || !fixtureId) {
    location.replace('./career.html');
    return;
  }

  const s = read(slot);
  const wk = s && currentWeek(s);
  const fx = wk?.games.find(x => x.id === fixtureId && !x.result && x.away !== null);
  if (!fx || s.matchToken !== token || ![fx.home, fx.away].includes(s.club) || Number(q.get('season')) !== s.season) {
    location.replace(backUrl);
    return;
  }

  // Warm background week simulation while player watches 3D match
  try { warm(s, wk, token); } catch {}

  const cfg = prepareCareerMatch3D(s, wk, fx);
  const hs = cfg.humanSide;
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

  // Initialize simulation world & live incremental frame buffer
  const w = match(cfg.seed, {
    rosters: cfg.rosters,
    benches: cfg.benches,
    shapes: cfg.shapes,
    orders: cfg.orders,
    lanes: cfg.lanes,
    duties: cfg.duties,
    authority: cfg.authority,
    aiSides: cfg.aiSides,
    halfSecs,
    pauseAtHalftime: true,
  });
  const clip = createLiveStream(w);
  // Pre-step initial 0.4s lookahead for silky kickoff camera
  clip.stepUntil(0.45, 30);

  let settled = false;
  let settlingPromise = null;

  async function persistMatchResult() {
    if (settlingPromise) return settlingPromise;
    settlingPromise = (async () => {
      const result = buildCareerResult3D(w, cfg);
      const saved = await change(live => {
        if (!live || live.matchToken !== token || live.session !== s.session || live.season !== s.season || live.club !== s.club) return;
        const cw = currentWeek(live);
        if (cw?.games.find(x => x.id === fx.id)?.result !== null) return;
        // Persist any live formation/order/lane edits back to matchday plan
        const key = wk.kind + '-' + wk.round;
        const base = live.matchday?.key === key ? live.matchday : { key, ...structuredClone(live.plan) };
        live.matchday = { ...base, formation: w.shapes[hs], order: w.orders[hs], lane: w.lanes[hs] };
        if (!recordResult(live, fx.id, result)) return null;
        live.warmToken = token;
        delete live.matchToken;
        return live;
      }, slot, null, true);
      settled = true;
      return { result, saved };
    })();
    return settlingPromise;
  }

  // Try WebGL initialization with safe fallback if GPU/WebGL unavailable
  let rig;
  try {
    rig = createSceneRig(clip, cfg);
  } catch (err) {
    console.error('WebGL init failed:', err);
    put('message', '当前设备无法开启 WebGL 3D 渲染，可直接极速演算本场结果并返回办公室。');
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
  let touchToastUntil = 0;
  let touchToastPrio = 0;
  let lastFocusBadgeKey = '';
  let lastProtagKey = '';
  let shownAutoReplays = new Set();

  // V8.4-C: 2B Manga VFX, Hitstop/Bullet-Time, 3D Impact Shake, 3B Protagonist Tag & Replay Wipe
  let lastFxIdx = 0;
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
        rig.vfx.spawnGrass(ev.x, ev.z, 10, 2.8, 2.2);
      } else if (ev.type === 'kick') {
        if (ev.volley) vfxStats.volleysSeen++;
        if (ev.heavy || ev.volley) {
          rig.vfx.spawnGrass(ev.x, ev.z, ev.volley ? 8 : 6, 2.2, 1.8);
        }
      } else if (ev.type === 'post') {
        rig.vfx.spawnSparks(ev.x, ev.y, ev.z, 0xfff3a8, 22, 6.2);
        rig.vfx.spawnBurst(ev.x, ev.y, ev.z, 0xffd54f, 1.65, true, 0.42);
        vfxStats.bursts++;
        triggerShake(0.28, 0.26);
        flashSpeedLines(280);
      } else if (ev.type === 'goal') {
        rig.vfx.spawnSparks(ev.x, ev.y, ev.z, 0xffe484, 24, 6.5);
        triggerShake(0.36, 0.30);
        flashSpeedLines(360);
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

  function formPillHtml(tier) {
    if (!tier) return '';
    const txt = tier >= 2 ? '↑↑火热' : tier === 1 ? '↑手热' : tier <= -2 ? '↓↓冰冷' : '↓低迷';
    return `<span class="form-pill ${tier > 0 ? 'up' : 'down'}">${txt}</span>`;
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
    const res = applyShout(w, hs, mode, targetUid);
    if (!res.ok) {
      showTouchToast('喊话', res.summary, 'mixed', 2400, 3);
      updateShoutUI();
      return;
    }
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
      const formHtml = formPillHtml(p.formTier);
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
      return `<button type="button" class="prow${isQueued ? ' queued' : ''}" data-bench-uid="${b.uid}" ${disabled ? 'disabled' : ''}>
        <span class="pnum">${b.num}</span>
        <div class="pinfo">
          <div class="pname">${b.name} ${acePillHtml(b.uid)}${tag}</div>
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
    showControls();
  }

  function openHalftimeModal() {
    if (halftimeOpened) return;
    halftimeOpened = true;
    $('shoutPop').hidden = true;
    clearTransientFx();
    setPaused(true);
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
        return `<div>⚽ <b>${g.minute}′</b> [${cfg.clubNames[g.side]}] ${g.ownGoal ? '乌龙球' : `${nick ? `「${nick}」` : ''}#${g.scorerNum} ${g.scorerName}${aceTag}`}（${g.score[0]} – ${g.score[1]}）</div>`;
      }).join('');
    } else {
      $('ftGoals').hidden = false;
      $('ftGoals').innerHTML = '<div>双方 90 分钟严防死守，均未能攻破球门。</div>';
    }

    $('ftDigest').innerHTML = '<p>正在写入生涯存档并结算实战成长与赛后状态…</p>';
    $('ftReturnBtn').disabled = true;

    try {
      const { result, saved } = await persistMatchResult();
      if (result.penalties) {
        const winName = cfg.clubNames[cfg.clubIds.indexOf(result.penaltyWinner)];
        $('ftPenalties').hidden = false;
        $('ftPenalties').textContent = `🏆 足协杯点球大战：${result.penalties[0]} – ${result.penalties[1]}（${winName} 胜出晋级）`;
      }
      const lines = [];
      const g = saved?.lastGrowth;
      if (g?.top?.length) {
        lines.push(`<p><b>实战成长</b>：${g.top.map(x => `${x.num ? '#' + x.num + ' ' : ''}${x.name} +${x.gain}%${x.broke ? '（★突破·' + x.detail + '）' : ''}`).join(' · ')}</p>`);
      }
      if (g?.breaks?.length) {
        lines.push(`<p style="color:#ffd56b"><b>🎉 满 100% 突破</b>：${g.breaks.map(x => `${x.name}（${x.detail}）`).join('、')}</p>`);
      }
      const inj = (saved?.lastInjuries || []).filter(x => x.club === s.club);
      if (inj.length) {
        lines.push(`<p style="color:#ff9aa6"><b>🏥 赛后伤情</b>：${inj.map(x => `${x.name}（${x.label} · 预计休战 ${x.rounds} 轮）`).join('、')}</p>`);
      }
      if (result.report?.coachNotes?.length) {
        lines.push(`<p><b>执教手笔</b>：${result.report.coachNotes.join(' ')}</p>`);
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

    $('goal').hidden = !g;
    $('map').hidden = !!g || !!subject;
    $('focus').hidden = !!g || !q;

    if (g) {
      put('goalScore', g.result);
      put('team', `${cfg.clubNames[g.team]} · ${g.minute}′`);
      const nick = !g.ownGoal ? (cfg.nickByKey?.[`${g.team}:${g.scorerNum}`] || '') : '';
      put('scorer', !g.ownGoal && g.scorerName ? `${nick ? `「${nick}」` : ''}#${g.scorerNum} ${g.scorerName}` : '乌龙球');
      applyBadgeColors($('goalBadge'), cfg.kits[g.team]);
    } else {
      drawMini(f);
      if (q) {
        put('number', String(q.num).padStart(2, '0'));
        const fArr = formArrowText(q.formTier);
        put('name', `${q.name || ''}${fArr ? ' ' + fArr : ''}`);
        const am = cfg.metaByUid?.[q.uid]?.aceMeta;
        const badgeKey = `${q.uid}:${q.isCaptain ? 1 : 0}:${am?.id || ''}`;
        if (badgeKey !== lastFocusBadgeKey) {
          lastFocusBadgeKey = badgeKey;
          const fb = $('focusBadges');
          if (fb) {
            fb.innerHTML = (q.isCaptain ? '<span class="focus-cap" title="场上队长">C</span>' : '')
              + (am ? `<span class="focus-ace" style="--ace-c:${am.color}">${am.short || am.name}</span>` : '');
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

    if (!paused && !document.hidden) {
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
    if (w.phase === 'end' || w.phase === 'interval') return;
    setPaused(!paused);
    showControls();
  };
  $('speed').onchange = e => {
    speed = Number(e.target.value) || 1;
    if (speed > 2) { hitstopRemain = 0; bulletRemain = 0; }
    showControls();
  };
  $('again').onclick = () => {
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

  // Non-pausing touchline shout popover
  $('shoutBtn').onclick = e => {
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
    if (!$('coachPanel').hidden) closeCoachDrawer();
    else openCoachDrawer();
  };
  $('coachClose').onclick = closeCoachDrawer;

  $('coachFormation').onchange = e => {
    const idx = Number(e.target.value);
    setFormation(w, hs, idx);
    showCoachNotice(`阵型已切换为 ${FORMATIONS[idx]?.name || idx}，恢复比赛后立即执行。`);
    renderCoachDrawer();
  };
  $('orderSeg').addEventListener('click', e => {
    const btn = e.target.closest('button[data-order]');
    if (!btn) return;
    setOrder(w, hs, btn.dataset.order);
    showCoachNotice(`战术打法已切换为「${ORDER_LABELS[btn.dataset.order] || btn.textContent}」，球员将立即按新思路跑位出球。`);
    renderCoachDrawer();
  });
  $('laneSeg').addEventListener('click', e => {
    const btn = e.target.closest('button[data-lane]');
    if (!btn) return;
    setLane(w, hs, btn.dataset.lane);
    showCoachNotice(`主攻方向已调整为「${btn.textContent}」，立即生效。`);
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
    renderFrame(0.016, performance.now());
    showControls();
  };

  $('skipBtn').onclick = () => {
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

  $('ftReturnBtn').onclick = () => location.assign(backUrl);
  $('backBtn').onclick = () => {
    if (!settled && !confirm('比赛尚未结束，直接返回办公室不会保存当前进度，确定返回吗？')) return;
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
  document.addEventListener('visibilitychange', () => { lastFrameNow = performance.now(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (!$('shoutPop').hidden) { $('shoutPop').hidden = true; showControls(); return; }
      if (!$('coachPanel').hidden) { closeCoachDrawer(); return; }
    }
    if (e.altKey || e.ctrlKey || e.metaKey || e.target.matches('select,input,button,a')) return;
    if (e.key === ' ') { e.preventDefault(); $('play').click(); }
    else if (e.key === 'r' || e.key === 'R') { e.preventDefault(); $('again').click(); }
    else if (e.key === 's' || e.key === 'S') { e.preventDefault(); $('shoutBtn').click(); }
    else if (e.key === 't' || e.key === 'T') { e.preventDefault(); $('coachBtn').click(); }
    else if (e.key === 'f' || e.key === 'F') { e.preventDefault(); fullBtn.click(); }
  });

  // Expose debug handle for automated browser E2E testing
  window.match3dDebug = {
    cfg, w, clip, vfxStats,
    get time() { return t; },
    get paused() { return paused; },
    get settled() { return settled; },
    get zoom4D() { return rig.zoom4D; },
    fastToHalftime() {
      while (w.phase !== 'interval' && w.phase !== 'end') clip.stepOne();
      lastFxIdx = clip.fxEvents.length;
      t = clip.duration;
      renderFrame(0, performance.now());
      if (w.phase === 'interval') openHalftimeModal();
    },
  };

  updatePendingBadges();
  updateShoutUI();
  renderFrame(0.016, performance.now());
  $('loading').hidden = true;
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
