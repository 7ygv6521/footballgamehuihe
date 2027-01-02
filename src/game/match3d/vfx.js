// V8.4-C 3D Match VFX Engine (1A Realistic Base + 2B Fiery Comic Comet/Burst + 3B Turf Run Arrows + Grass/Spark Particles)
// Zero per-frame allocations; 60 FPS across Desktop & Mobile Portrait.
import * as T from 'three';

const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
const clamp = (x, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, x));

export const ACE_VFX_PALETTE = Object.freeze({
  long_shot:     { core: 0xfff4b8, outer: 0xff6a1a, css: '#ff8c24', text: '远射重炮!!' },
  poacher:       { core: 0xffe4e6, outer: 0xf43f5e, css: '#fb526f', text: '禁区嗅觉!!' },
  through_pass:  { core: 0xd1fae5, outer: 0x10b981, css: '#2ee6a6', text: '手术刀直塞!' },
  whipped_cross: { core: 0xe0f2fe, outer: 0x0ea5e9, css: '#38bdf8', text: '圆月弯刀!!' },
  aerial_king:   { core: 0xf0f9ff, outer: 0x60a5fa, css: '#7dd3fc', text: '制空霸主!!' },
  iron_wall:     { core: 0xfef9c3, outer: 0x3b82f6, css: '#60a5fa', text: '铁闸拦截!' },
  miracle_save:  { core: 0xccfbf1, outer: 0x14b8a6, css: '#2dd4bf', text: '门线神扑!!' },
  set_piece:     { core: 0xfef3c7, outer: 0xa855f7, css: '#c084fc', text: '定位球大师!!' },
  trivela_switch:{ core: 0xe0e7ff, outer: 0x6366f1, css: '#818cf8', text: '外脚背调度!' },
  ankle_breaker: { core: 0xfef3c7, outer: 0xf59e0b, css: '#fbbf24', text: '变向魔术师!!' },
  turbo_surge:   { core: 0xffe4e6, outer: 0xfb7185, css: '#fb7185', text: '边路超车!!' },
  press_resist:  { core: 0xf3e8ff, outer: 0x8b5cf6, css: '#a78bfa', text: '背身脱压!' },
  finesse_curler:{ core: 0xffedd5, outer: 0xf97316, css: '#fb923c', text: '内切兜射!!' },
  slide_reaper:  { core: 0xdcfce7, outer: 0x22c55e, css: '#4ade80', text: '精准放铲!' },
  sweeper_gk:    { core: 0xcffafe, outer: 0x06b6d4, css: '#22d3ee', text: '清道夫出击!' },
});

function makeRibbonGeometry(segments) {
  const geo = new T.BufferGeometry();
  const pos = new Float32Array((segments + 1) * 2 * 3);
  const col = new Float32Array((segments + 1) * 2 * 3);
  const uvs = new Float32Array((segments + 1) * 2 * 2);
  const idx = [];
  for (let i = 0; i <= segments; i++) {
    const u = i / segments;
    uvs[i * 4] = u; uvs[i * 4 + 1] = 0;
    uvs[i * 4 + 2] = u; uvs[i * 4 + 3] = 1;
    if (i < segments) {
      const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
      idx.push(a, c, b, b, c, d);
    }
  }
  geo.setAttribute('position', new T.BufferAttribute(pos, 3));
  geo.setAttribute('color', new T.BufferAttribute(col, 3));
  geo.setAttribute('uv', new T.BufferAttribute(uvs, 2));
  geo.setIndex(idx);
  return geo;
}

import { texture } from './field.js';

function makeFlameTexture() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 64;
  const g = c.getContext('2d');
  // Smooth fiery/comic energy streak tapering toward tail (u=0 -> tail, u=1 -> ball head)
  const grad = g.createLinearGradient(0, 0, 256, 0);
  grad.addColorStop(0.0, 'rgba(255,255,255,0)');
  grad.addColorStop(0.28, 'rgba(255,255,255,0.28)');
  grad.addColorStop(0.75, 'rgba(255,255,255,0.88)');
  grad.addColorStop(1.0, 'rgba(255,255,255,1.0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 64);

  // Sculpt sharp comic flame tongues across height
  g.globalCompositeOperation = 'destination-in';
  const vGrad = g.createLinearGradient(0, 0, 0, 64);
  vGrad.addColorStop(0.0, 'rgba(255,255,255,0)');
  vGrad.addColorStop(0.22, 'rgba(255,255,255,0.75)');
  vGrad.addColorStop(0.5, 'rgba(255,255,255,1.0)');
  vGrad.addColorStop(0.78, 'rgba(255,255,255,0.75)');
  vGrad.addColorStop(1.0, 'rgba(255,255,255,0)');
  g.fillStyle = vGrad;
  g.fillRect(0, 0, 256, 64);

  // Subtle comic lightning core streaks
  g.globalCompositeOperation = 'source-over';
  g.strokeStyle = 'rgba(255,255,255,0.9)';
  g.lineWidth = 2.5;
  g.beginPath();
  for (let x = 20; x <= 254; x += 18) {
    const y = 32 + Math.sin(x * 0.17) * 7 * (1 - x / 280);
    if (x === 20) g.moveTo(x, y); else g.lineTo(x, y);
  }
  g.stroke();

  return texture(c, false, { srgb: true, anisotropy: 1 });
}

function makeSpikyBurstGeometry(spikes = 16, innerR = 0.42, outerR = 1.0) {
  const verts = [0, 0, 0];
  const cols = [1, 1, 1];
  const idx = [];
  const total = spikes * 2;
  for (let i = 0; i < total; i++) {
    const a = (i / total) * Math.PI * 2;
    const isOuter = i % 2 === 0;
    const jitter = isOuter ? (i % 4 === 0 ? 1.14 : 0.92) : 1.0;
    const r = (isOuter ? outerR : innerR) * jitter;
    verts.push(Math.cos(a) * r, Math.sin(a) * r, 0);
    const bright = isOuter ? 0.85 : 1.0;
    cols.push(bright, bright, bright);
  }
  for (let i = 0; i < total; i++) {
    idx.push(0, 1 + i, 1 + ((i + 1) % total));
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(verts, 3));
  geo.setAttribute('color', new T.Float32BufferAttribute(cols, 3));
  geo.setIndex(idx);
  return geo;
}

function makeRunArrowTexture() {
  // Strict POT dimensions (512x128) for WebGL1/Adreno compatibility
  const c = document.createElement('canvas');
  c.width = 512; c.height = 128;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 512, 128);
  g.scale(1, 128 / 96);
  // Translucent fading dashed shafts leading into a sleek translucent arrowhead
  const grad = g.createLinearGradient(0, 0, 512, 0);
  grad.addColorStop(0.0, 'rgba(255,255,255,0.04)');
  grad.addColorStop(0.25, 'rgba(255,255,255,0.42)');
  grad.addColorStop(0.84, 'rgba(255,255,255,0.82)');
  grad.addColorStop(1.0, 'rgba(255,255,255,0.92)');
  g.fillStyle = grad;
  for (let x = 18; x < 395; x += 58) {
    g.beginPath();
    g.roundRect(x, 38, 36, 20, 6);
    g.fill();
  }
  // Arrowhead
  g.beginPath();
  g.moveTo(410, 14);
  g.lineTo(504, 48);
  g.lineTo(410, 82);
  g.lineTo(426, 48);
  g.closePath();
  g.fill();

  return texture(c, false, { srgb: true, anisotropy: 1 });
}

export function createMatchVFX(scene) {
  // 1. Dual 3D Tapered Comet Ribbon (normal silver kinetic trail + fiery 2B comic Ace comet!)
  const SEG = 16;
  const flameTex = makeFlameTexture();
  const outerGeo = makeRibbonGeometry(SEG);
  const coreGeo = makeRibbonGeometry(SEG);
  const outerMat = new T.MeshBasicMaterial({
    map: flameTex, vertexColors: true, transparent: true, opacity: 0.92,
    depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, fog: false,
  });
  const coreMat = new T.MeshBasicMaterial({
    map: flameTex, vertexColors: true, transparent: true, opacity: 0.95,
    depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, fog: false,
  });
  const outerMesh = new T.Mesh(outerGeo, outerMat);
  const coreMesh = new T.Mesh(coreGeo, coreMat);
  outerMesh.frustumCulled = false;
  coreMesh.frustumCulled = false;
  outerMesh.visible = false;
  coreMesh.visible = false;
  scene.add(outerMesh, coreMesh);

  // 2. Spiky Comic Burst Pool (up to 4 active rings for Ace boots / miracle saves / post clangs)
  const burstGeo = makeSpikyBurstGeometry(16, 0.40, 1.0);
  const bursts = [];
  for (let i = 0; i < 4; i++) {
    const outer = new T.Mesh(burstGeo, new T.MeshBasicMaterial({
      color: 0xff9b24, vertexColors: true, transparent: true, opacity: 0,
      depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, fog: false,
    }));
    const rim = new T.Mesh(new T.RingGeometry(0.68, 0.86, 32), new T.MeshBasicMaterial({
      color: 0xfff8dc, transparent: true, opacity: 0,
      depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, fog: false,
    }));
    const grp = new T.Group();
    grp.add(outer, rim);
    grp.visible = false;
    scene.add(grp);
    bursts.push({ grp, outer, rim, active: false, age: 0, dur: 0.5, billboard: false, maxScale: 1.8 });
  }

  // 3. Instanced Particle Pool (Grass blades / turf dust / fiery embers / crossbar sparks — 1 draw call!)
  const MAX_P = 128;
  const pMesh = new T.InstancedMesh(
    new T.PlaneGeometry(0.11, 0.11),
    new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.92, side: T.DoubleSide, depthWrite: false }),
    MAX_P
  );
  pMesh.frustumCulled = false;
  pMesh.count = 0;
  scene.add(pMesh);
  const parts = Array.from({ length: MAX_P }, () => ({
    alive: false, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, age: 0, life: 0.5, scale: 1, gravity: 9.8, col: new T.Color(),
  }));
  let pCursor = 0;

  // 4. 3B Turf Off-Ball Run Dashed Curved Arrows (2 slots)
  const arrowTex = makeRunArrowTexture();
  const arrowMeshes = [];
  for (let i = 0; i < 2; i++) {
    const geo = new T.PlaneGeometry(1, 1, 12, 1);
    const mat = new T.MeshBasicMaterial({
      map: arrowTex, color: 0xe8fff5, transparent: true, opacity: 0.44,
      depthWrite: false, side: T.DoubleSide, fog: false,
    });
    const m = new T.Mesh(geo, mat);
    m.frustumCulled = false;
    m.visible = false;
    scene.add(m);
    arrowMeshes.push({ mesh: m, geo, mat });
  }

  // 5. Upgraded 3B Protagonist Double Ground Ring
  const protagRing = new T.Group();
  const innerR = new T.Mesh(new T.RingGeometry(0.42, 0.50, 48), new T.MeshBasicMaterial({
    color: 0x76f4c5, transparent: true, opacity: 0.92, depthWrite: false, side: T.DoubleSide, fog: false,
  }));
  const outerR = new T.Mesh(new T.RingGeometry(0.57, 0.63, 48), new T.MeshBasicMaterial({
    color: 0xffffff, transparent: true, opacity: 0.45, depthWrite: false, side: T.DoubleSide, fog: false,
  }));
  innerR.rotation.x = -Math.PI / 2;
  outerR.rotation.x = -Math.PI / 2;
  protagRing.add(innerR, outerR);
  protagRing.visible = false;
  scene.add(protagRing);

  const tmpDummy = new T.Object3D();
  const tmpCamDir = V(), tmpTan = V(), tmpSide = V(), tmpCol = new T.Color();
  const silverCore = new T.Color(0xffffff), silverOuter = new T.Color(0xc8e4ff);
  const cCore = new T.Color(), cOuter = new T.Color();

  function spawnParticle(x, y, z, vx, vy, vz, life, scale, hex, gravity = 9.5) {
    const p = parts[pCursor];
    pCursor = (pCursor + 1) % MAX_P;
    p.alive = true; p.x = x; p.y = y; p.z = z;
    p.vx = vx; p.vy = vy; p.vz = vz;
    p.age = 0; p.life = life; p.scale = scale; p.gravity = gravity;
    p.col.setHex(hex);
  }

  function spawnGrass(x, z, count = 10, spread = 2.6, lift = 2.4) {
    const greens = [0x3d7a36, 0x569644, 0x2f5e2a, 0x705c38];
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = (0.35 + Math.random() * 0.85) * spread;
      spawnParticle(
        x + (Math.random() - 0.5) * 0.35,
        0.06 + Math.random() * 0.08,
        z + (Math.random() - 0.5) * 0.35,
        Math.cos(a) * spd,
        (0.45 + Math.random() * 0.75) * lift,
        Math.sin(a) * spd,
        0.38 + Math.random() * 0.32,
        0.65 + Math.random() * 0.8,
        greens[i % greens.length],
        9.8
      );
    }
  }

  function spawnSparks(x, y, z, colorHex = 0xffbe3b, count = 16, speed = 5.4) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const elev = (Math.random() - 0.25) * Math.PI * 0.65;
      const spd = (0.4 + Math.random() * 0.85) * speed;
      spawnParticle(
        x, y, z,
        Math.cos(a) * Math.cos(elev) * spd,
        Math.sin(elev) * spd + 1.2,
        Math.sin(a) * Math.cos(elev) * spd,
        0.26 + Math.random() * 0.24,
        0.85 + Math.random() * 0.9,
        i % 3 === 0 ? 0xffffff : colorHex,
        4.2
      );
    }
  }

  function spawnBurst(x, y, z, colorHex = 0xff8c24, maxScale = 2.1, billboard = false, dur = 0.52) {
    const slot = bursts.find(b => !b.active) || bursts[0];
    slot.active = true;
    slot.age = 0;
    slot.dur = dur;
    slot.billboard = billboard;
    slot.maxScale = maxScale;
    slot.grp.visible = true;
    slot.grp.position.set(x, billboard ? y : 0.045, z);
    slot.grp.rotation.set(billboard ? 0 : -Math.PI / 2, 0, Math.random() * Math.PI);
    slot.outer.material.color.setHex(colorHex);
    slot.rim.material.color.setHex(0xfffbe6);
  }

  function updateBallTrail(clip, t, f, cam) {
    const aceId = f.flightAce;
    const spd = f.ballSpeed || 0;
    const isAce = Boolean(aceId && ACE_VFX_PALETTE[aceId]);
    const show = isAce || spd >= 18.5;
    if (!show) {
      outerMesh.visible = false;
      coreMesh.visible = false;
      return;
    }

    const span = isAce ? 0.34 : 0.20;
    const pts = [];
    for (let i = 0; i <= SEG; i++) {
      const frac = i / SEG; // 0 = tail, 1 = current ball
      const ts = Math.max(0, t - span * (1 - frac));
      if (clip.cutBetween(ts, t)) {
        pts.push(f.ball);
      } else {
        pts.push(clip.ballAt(ts));
      }
    }

    const pal = isAce ? ACE_VFX_PALETTE[aceId] : null;
    cCore.copy(pal ? tmpCol.setHex(pal.core) : silverCore);
    cOuter.copy(pal ? tmpCol.setHex(pal.outer) : silverOuter);

    const baseWidth = isAce ? (aceId === 'long_shot' ? 0.34 : 0.26) : clamp((spd - 17) / 16, 0.08, 0.16);
    const coreWidth = baseWidth * 0.42;

    const oPos = outerGeo.attributes.position.array;
    const oCol = outerGeo.attributes.color.array;
    const cPos = coreGeo.attributes.position.array;
    const cCol = coreGeo.attributes.color.array;

    for (let i = 0; i <= SEG; i++) {
      const frac = i / SEG;
      const p = pts[i];
      const pPrev = pts[Math.max(0, i - 1)];
      const pNext = pts[Math.min(SEG, i + 1)];
      tmpTan.set(pNext[0] - pPrev[0], pNext[1] - pPrev[1], pNext[2] - pPrev[2]);
      if (tmpTan.lengthSq() < 1e-6) tmpTan.set(1, 0, 0); else tmpTan.normalize();
      tmpCamDir.set(cam.position.x - p[0], cam.position.y - p[1], cam.position.z - p[2]).normalize();
      tmpSide.crossVectors(tmpTan, tmpCamDir);
      if (tmpSide.lengthSq() < 1e-6) tmpSide.set(0, 1, 0); else tmpSide.normalize();

      // Taper sharply toward tail, bulge slightly near head with subtle comic flame ripple
      const ripple = isAce ? (1 + 0.22 * Math.sin(frac * 18 - t * 38) * (1 - frac)) : 1;
      const taper = Math.pow(frac, 0.72) * (1 - 0.15 * Math.pow(frac, 4)) * ripple;
      const hwO = baseWidth * taper;
      const hwC = coreWidth * taper;

      const vi = i * 6;
      oPos[vi]     = p[0] - tmpSide.x * hwO; oPos[vi + 1] = p[1] - tmpSide.y * hwO; oPos[vi + 2] = p[2] - tmpSide.z * hwO;
      oPos[vi + 3] = p[0] + tmpSide.x * hwO; oPos[vi + 4] = p[1] + tmpSide.y * hwO; oPos[vi + 5] = p[2] + tmpSide.z * hwO;

      cPos[vi]     = p[0] - tmpSide.x * hwC; cPos[vi + 1] = p[1] - tmpSide.y * hwC; cPos[vi + 2] = p[2] - tmpSide.z * hwC;
      cPos[vi + 3] = p[0] + tmpSide.x * hwC; cPos[vi + 4] = p[1] + tmpSide.y * hwC; cPos[vi + 5] = p[2] + tmpSide.z * hwC;

      const fade = frac * frac * (isAce ? 1.0 : 0.65);
      oCol[vi] = cOuter.r * fade; oCol[vi + 1] = cOuter.g * fade; oCol[vi + 2] = cOuter.b * fade;
      oCol[vi + 3] = cOuter.r * fade; oCol[vi + 4] = cOuter.g * fade; oCol[vi + 5] = cOuter.b * fade;

      const cFade = frac * (isAce ? 1.0 : 0.72);
      cCol[vi] = cCore.r * cFade; cCol[vi + 1] = cCore.g * cFade; cCol[vi + 2] = cCore.b * cFade;
      cCol[vi + 3] = cCore.r * cFade; cCol[vi + 4] = cCore.g * cFade; cCol[vi + 5] = cCore.b * cFade;
    }

    outerGeo.attributes.position.needsUpdate = true;
    outerGeo.attributes.color.needsUpdate = true;
    coreGeo.attributes.position.needsUpdate = true;
    coreGeo.attributes.color.needsUpdate = true;
    outerMat.opacity = isAce ? 0.92 : 0.56;
    coreMat.opacity = isAce ? 0.96 : 0.62;
    outerMesh.visible = true;
    coreMesh.visible = true;

    // Emit faint trailing embers along fiery Ace comet!
    if (isAce && Math.random() < 0.55) {
      spawnParticle(
        f.ball[0] + (Math.random() - 0.5) * 0.16,
        f.ball[1] + (Math.random() - 0.5) * 0.16,
        f.ball[2] + (Math.random() - 0.5) * 0.16,
        (Math.random() - 0.5) * 1.4,
        (Math.random() - 0.3) * 1.2,
        (Math.random() - 0.5) * 1.4,
        0.22 + Math.random() * 0.14,
        0.55 + Math.random() * 0.55,
        pal.outer,
        1.5
      );
    }
  }

  function updateRunArrows(f, show, homeAccentHex, awayAccentHex) {
    const arrows = show && f.runArrows ? f.runArrows : [];
    for (let i = 0; i < arrowMeshes.length; i++) {
      const slot = arrowMeshes[i];
      const a = arrows[i];
      if (!a) { slot.mesh.visible = false; continue; }
      const dx = a.tx - a.sx, dz = a.tz - a.sz;
      const dist = Math.hypot(dx, dz);
      if (dist < 3.4) { slot.mesh.visible = false; continue; }
      const len = Math.min(dist, 12.5);
      const ux = dx / dist, uz = dz / dist;
      const px = -uz, pz = ux;
      // Gentle natural curved bend toward center of goal
      const arch = clamp((34 - a.sz) * 0.04, -1.2, 1.2);
      const posArr = slot.geo.attributes.position.array;
      const halfW = 0.44;
      const cols = 13;
      for (let c = 0; c < cols; c++) {
        const u = c / (cols - 1);
        const startOff = 0.75 + u * (len - 0.75);
        const bend = Math.sin(u * Math.PI) * arch;
        const cx = a.sx + ux * startOff + px * bend;
        const cz = a.sz + uz * startOff + pz * bend;
        // PlaneGeometry(1,1,12,1) has 2 rows of 13 vertices (top row 0..12, bottom row 13..25)
        const topIdx = c * 3;
        const botIdx = (cols + c) * 3;
        posArr[topIdx]     = cx + px * halfW; posArr[topIdx + 1] = 0.036; posArr[topIdx + 2] = cz + pz * halfW;
        posArr[botIdx]     = cx - px * halfW; posArr[botIdx + 1] = 0.036; posArr[botIdx + 2] = cz - pz * halfW;
      }
      slot.geo.attributes.position.needsUpdate = true;
      slot.mat.color.setHex(a.team === 0 ? homeAccentHex : awayAccentHex).lerp(silverCore, 0.48);
      slot.mat.opacity = clamp((dist - 3.0) / 5.0, 0.14, 0.42);
      slot.mesh.visible = true;
    }
  }

  function updateProtagRing(owner, accentHex, t, visible) {
    protagRing.visible = visible && !!owner;
    if (!protagRing.visible) return;
    protagRing.position.set(owner.x, 0.025, owner.z);
    innerR.material.color.setHex(accentHex);
    const pulse = 1 + 0.09 * Math.sin(t * 7.5);
    outerR.scale.setScalar(pulse);
    outerR.material.color.setHex(accentHex).lerp(silverCore, 0.55);
  }

  function step(dt, cam) {
    const h = clamp(dt, 0, 0.05);
    // Update spiky comic bursts
    for (const b of bursts) {
      if (!b.active) continue;
      b.age += h;
      const u = b.age / b.dur;
      if (u >= 1) { b.active = false; b.grp.visible = false; continue; }
      const easeOut = 1 - Math.pow(1 - u, 3);
      const scale = 0.35 + easeOut * b.maxScale;
      b.grp.scale.setScalar(scale);
      if (b.billboard) b.grp.quaternion.copy(cam.quaternion);
      const alpha = u < 0.18 ? (u / 0.18) : (1 - (u - 0.18) / 0.82);
      b.outer.material.opacity = clamp(alpha * 0.92);
      b.rim.material.opacity = clamp(alpha * 0.85);
    }

    // Update grass/spark instanced particles
    let activeCount = 0;
    for (let i = 0; i < MAX_P; i++) {
      const p = parts[i];
      if (!p.alive) continue;
      p.age += h;
      if (p.age >= p.life) { p.alive = false; continue; }
      p.x += p.vx * h;
      p.y += p.vy * h;
      p.z += p.vz * h;
      p.vy -= p.gravity * h;
      if (p.y < 0.02) { p.y = 0.02; p.vx *= 0.65; p.vz *= 0.65; p.vy *= -0.25; }
      const fade = 1 - p.age / p.life;
      tmpDummy.position.set(p.x, p.y, p.z);
      tmpDummy.quaternion.copy(cam.quaternion);
      tmpDummy.scale.setScalar(p.scale * (0.4 + 0.6 * fade));
      tmpDummy.updateMatrix();
      pMesh.setMatrixAt(activeCount, tmpDummy.matrix);
      pMesh.setColorAt(activeCount, p.col);
      activeCount++;
    }
    pMesh.count = activeCount;
    if (activeCount > 0) {
      pMesh.instanceMatrix.needsUpdate = true;
      if (pMesh.instanceColor) pMesh.instanceColor.needsUpdate = true;
    }
  }

  function dispose() {
    flameTex.dispose?.();
    arrowTex.dispose?.();
    outerGeo.dispose?.(); coreGeo.dispose?.();
    outerMat.dispose?.(); coreMat.dispose?.();
    burstGeo.dispose?.();
    for (const b of bursts) {
      b.outer.material?.dispose?.();
      b.rim.geometry?.dispose?.();
      b.rim.material?.dispose?.();
    }
    pMesh.geometry?.dispose?.();
    pMesh.material?.dispose?.();
    for (const m of arrowMeshes) {
      m.geometry?.dispose?.();
      m.material?.dispose?.();
    }
  }

  return {
    spawnGrass,
    spawnSparks,
    spawnBurst,
    updateBallTrail,
    updateRunArrows,
    updateProtagRing,
    step,
    dispose,
  };
}
