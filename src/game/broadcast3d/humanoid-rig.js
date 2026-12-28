import * as THREE from 'three';

const SKIN_TONES = [
  '#efc5a2', '#e2af89', '#d29a72', '#bd7e55', '#966140', '#69412a', '#f3d1b4', '#d8a178',
];

const HAIR_COLORS = ['#191412', '#2b201b', '#473222', '#100f10', '#b89054', '#39281d'];

export const BONE_NAMES = [
  'hips', 'spine', 'chest', 'neck', 'head',
  'shoulderL', 'upperArmL', 'forearmL', 'handL',
  'shoulderR', 'upperArmR', 'forearmR', 'handR',
  'thighL', 'shinL', 'footL',
  'thighR', 'shinR', 'footR',
];

export function getKitPalette(side, isKeeper = false, isRef = false) {
  if (isRef) {
    return {
      primary: '#1e2228', trim: '#d8ff66', secondary: '#14171c',
      shorts: '#15181e', socks: '#191d24', boots: '#121212', accent: '#d8ff66',
      numColor: '#f8fafc',
    };
  }
  if (side === 0) {
    return isKeeper
      ? {
          primary: '#e5b522', trim: '#1d2228', secondary: '#b88c0f',
          shorts: '#1a1e24', socks: '#d8ab20', boots: '#f4f6f8', accent: '#222222',
          numColor: '#181c22',
        }
      : {
          primary: '#c41e2e', trim: '#f2f5f8', secondary: '#8e1420',
          shorts: '#1a1e26', socks: '#c41e2e', boots: '#f2f5f8', accent: '#ff5252',
          numColor: '#f8fafc',
        };
  }
  return isKeeper
    ? {
        primary: '#6a30a8', trim: '#e8d9ff', secondary: '#4d1f80',
        shorts: '#1f162b', socks: '#6a30a8', boots: '#f0f2f5', accent: '#ffd54f',
        numColor: '#f8fafc',
      }
    : {
        primary: '#eef2f6', trim: '#1b52a8', secondary: '#cdd7e5',
        shorts: '#162b54', socks: '#e8edf2', boots: '#191f28', accent: '#38a0ff',
        numColor: '#162b54',
      };
}

function createJerseyTexture({ pal, num, isKeeper, isRef }) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  // Base jersey fabric
  ctx.fillStyle = pal.primary;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle vertical jacquard knit micro-stripes
  for (let x = 0; x < 512; x += 16) {
    ctx.fillStyle = x % 32 === 0 ? 'rgba(255,255,255,0.038)' : 'rgba(0,0,0,0.045)';
    ctx.fillRect(x, 0, 8, 512);
  }

  // Subtle anatomical chest/waist fabric drape shading
  const shade = ctx.createLinearGradient(0, 0, 0, 512);
  shade.addColorStop(0, 'rgba(255,255,255,0.08)');
  shade.addColorStop(0.45, 'rgba(0,0,0,0.0)');
  shade.addColorStop(1, 'rgba(0,0,0,0.16)');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, 512, 512);

  // Collar piping along top (v=1 -> canvas y=0)
  ctx.fillStyle = pal.trim;
  ctx.fillRect(0, 0, 512, 26);
  ctx.fillStyle = pal.secondary;
  ctx.fillRect(0, 26, 512, 8);

  // Side ventilation accent panels at u=0.25 (x=128) & u=0.75 (x=384)
  if (!isRef) {
    ctx.fillStyle = pal.secondary;
    ctx.fillRect(118, 90, 20, 422);
    ctx.fillRect(374, 90, 20, 422);
  }
  if (isKeeper) {
    ctx.fillStyle = 'rgba(0,0,0,0.14)';
    ctx.fillRect(0, 145, 512, 34);
  }

  // Back center is EXACTLY u = 0.5 -> x = 256 (un-mirrored L->R when viewed from behind!)
  if (!isRef) {
    // Subtle name bar above back number
    ctx.fillStyle = pal.numColor;
    ctx.globalAlpha = 0.72;
    ctx.fillRect(216, 118, 80, 14);
    ctx.globalAlpha = 1;

    // Crisp back squad number (ONLY ONCE, dead-center on back!)
    ctx.save();
    ctx.font = 'bold 172px system-ui, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.fillText(String(num), 260, 258);
    ctx.fillStyle = pal.numColor;
    ctx.fillText(String(num), 256, 254);
    ctx.restore();

    // Front chest emblem near u = 0.08 (player's left chest) + subtle chest sponsor bar across front u=0/1
    ctx.fillStyle = pal.trim;
    ctx.beginPath();
    ctx.arc(46, 152, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e8c066';
    ctx.beginPath();
    ctx.arc(46, 152, 8, 0, Math.PI * 2);
    ctx.fill();

    // Clean chest sponsor band straddling front seam (x=0..46 and x=466..512)
    ctx.fillStyle = pal.numColor;
    ctx.globalAlpha = 0.78;
    ctx.fillRect(0, 232, 48, 22);
    ctx.fillRect(464, 232, 48, 22);
    ctx.globalAlpha = 1;
  } else {
    // Referee chest badge & whistle stripe
    ctx.fillStyle = pal.trim;
    ctx.fillRect(28, 132, 32, 42);
    ctx.fillRect(452, 132, 32, 42);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

function createContactShadowTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 6, 64, 64, 60);
  g.addColorStop(0, 'rgba(5, 11, 5, 0.52)');
  g.addColorStop(0.5, 'rgba(5, 11, 5, 0.22)');
  g.addColorStop(1, 'rgba(5, 11, 5, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

const sharedShadowTex = typeof document !== 'undefined' ? createContactShadowTexture() : null;

// Geometry builder for smooth multi-material vertex-skinned meshes
function createMeshBuilder() {
  const positions = [];
  const uvs = [];
  const skinIndices = [];
  const skinWeights = [];
  const groupIndices = [[], [], [], [], [], [], [], []]; // 0:jersey,1:shorts,2:skin,3:socks,4:boots,5:hair,6:gloves,7:sleeve

  function pushVertex(x, y, z, u, v, weights) {
    const idx = positions.length / 3;
    positions.push(x, y, z);
    uvs.push(u, v);
    let w0 = 0, w1 = 0, w2 = 0, w3 = 0;
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0;
    if (weights.length > 0) { b0 = weights[0][0]; w0 = weights[0][1]; }
    if (weights.length > 1) { b1 = weights[1][0]; w1 = weights[1][1]; }
    if (weights.length > 2) { b2 = weights[2][0]; w2 = weights[2][1]; }
    if (weights.length > 3) { b3 = weights[3][0]; w3 = weights[3][1]; }
    const sum = w0 + w1 + w2 + w3;
    if (sum > 1e-6) {
      w0 /= sum; w1 /= sum; w2 /= sum; w3 /= sum;
    } else {
      b0 = 0; w0 = 1;
    }
    skinIndices.push(b0, b1, b2, b3);
    skinWeights.push(w0, w1, w2, w3);
    return idx;
  }

  // Loft smooth elliptical cross-sections (rings ordered bottom -> top)
  // Outward normal: theta=0 is +Z (front), theta=PI/2 is +X (player left), theta=PI is -Z (back).
  function addLoft(rings, radialSegs, matGroup, { capBottom = false, capTop = false } = {}) {
    const stride = radialSegs + 1;
    const baseVertex = positions.length / 3;
    for (let r = 0; r < rings.length; r++) {
      const ring = rings[r];
      const v = ring.v ?? (rings.length > 1 ? r / (rings.length - 1) : 0.5);
      for (let s = 0; s <= radialSegs; s++) {
        const u = s / radialSegs;
        const theta = u * Math.PI * 2;
        const lx = Math.sin(theta) * ring.rx;
        const lz = Math.cos(theta) * ring.rz;
        const wx = ring.cx + lx;
        const wy = ring.cy + (ring.slantZ ? lz * ring.slantZ : 0) + (ring.slantX ? lx * ring.slantX : 0);
        const wz = ring.cz + lz;
        pushVertex(wx, wy, wz, u, v, ring.w);
      }
    }
    const target = groupIndices[matGroup];
    for (let r = 0; r < rings.length - 1; r++) {
      const rowA = baseVertex + r * stride;
      const rowB = baseVertex + (r + 1) * stride;
      for (let s = 0; s < radialSegs; s++) {
        const a0 = rowA + s;
        const a1 = rowA + s + 1;
        const b0 = rowB + s;
        const b1 = rowB + s + 1;
        target.push(a0, a1, b1);
        target.push(a0, b1, b0);
      }
    }
    if (capBottom && rings.length > 0) {
      const r0 = rings[0];
      const cIdx = pushVertex(r0.cx, r0.cy, r0.cz, 0.5, 0, r0.w);
      for (let s = 0; s < radialSegs; s++) {
        target.push(cIdx, baseVertex + s + 1, baseVertex + s);
      }
    }
    if (capTop && rings.length > 0) {
      const last = rings.length - 1;
      const rN = rings[last];
      const rowN = baseVertex + last * stride;
      const cIdx = pushVertex(rN.cx, rN.cy, rN.cz, 0.5, 1, rN.w);
      for (let s = 0; s < radialSegs; s++) {
        target.push(cIdx, rowN + s, rowN + s + 1);
      }
    }
  }

  // Sculpted ellipsoid/sphere helper (for head, hair, sculpted boot, shoulder caps)
  function addEllipsoid(cx, cy, cz, rx, ry, rz, segU, segV, matGroup, weights, { vMax = Math.PI, rotX = 0 } = {}) {
    const base = positions.length / 3;
    const stride = segU + 1;
    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);
    for (let iv = 0; iv <= segV; iv++) {
      const phi = (iv / segV) * vMax; // 0 = top pole, PI = bottom pole
      const sp = Math.sin(phi);
      const cp = Math.cos(phi);
      for (let iu = 0; iu <= segU; iu++) {
        const u = iu / segU;
        const theta = u * Math.PI * 2;
        const lx = rx * sp * Math.sin(theta);
        const ly0 = ry * cp;
        const lz0 = rz * sp * Math.cos(theta);
        const ly = ly0 * cosX - lz0 * sinX;
        const lz = ly0 * sinX + lz0 * cosX;
        pushVertex(cx + lx, cy + ly, cz + lz, u, 1 - iv / segV, weights);
      }
    }
    const target = groupIndices[matGroup];
    for (let iv = 0; iv < segV; iv++) {
      const rA = base + iv * stride;
      const rB = base + (iv + 1) * stride;
      for (let iu = 0; iu < segU; iu++) {
        const a0 = rA + iu;
        const a1 = rA + iu + 1;
        const b0 = rB + iu;
        const b1 = rB + iu + 1;
        // Downward sweep from top pole -> reverse winding for outward normals
        target.push(a0, b1, a1);
        target.push(a0, b0, b1);
      }
    }
  }

  function buildGeometry() {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(skinIndices, 4));
    geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(skinWeights, 4));

    const allIndices = [];
    for (let g = 0; g < groupIndices.length; g++) {
      const start = allIndices.length;
      const list = groupIndices[g];
      for (let i = 0; i < list.length; i++) allIndices.push(list[i]);
      if (list.length > 0) geo.addGroup(start, list.length, g);
    }
    geo.setIndex(allIndices);
    geo.computeVertexNormals();
    return geo;
  }

  return { addLoft, addEllipsoid, buildGeometry };
}

function buildAthleticSkinnedGeometry({ isKeeper, hairStyle }) {
  const mb = createMeshBuilder();

  // 1. CONTINUOUS PELVIS / SHORTS HIP BLOCK (mat 1: shorts) -> smoothly joins jersey at waist
  mb.addLoft([
    { cx: 0, cy: 0.835, cz: 0, rx: 0.148, rz: 0.102, w: [[0, 1.0]] },
    { cx: 0, cy: 0.885, cz: 0, rx: 0.174, rz: 0.122, w: [[0, 1.0]] },
    { cx: 0, cy: 0.945, cz: 0, rx: 0.172, rz: 0.120, w: [[0, 0.82], [1, 0.18]] },
    { cx: 0, cy: 0.995, cz: 0, rx: 0.162, rz: 0.114, w: [[0, 0.45], [1, 0.55]] },
  ], 16, 1, { capBottom: true });

  // 2. CONTINUOUS ATHLETIC TORSO / JERSEY (mat 0: jersey, v=0 at waist -> v=1 at collar)
  mb.addLoft([
    { cx: 0, cy: 0.985, cz: 0, rx: 0.165, rz: 0.117, v: 0.0, w: [[0, 0.45], [1, 0.55]] },
    { cx: 0, cy: 1.065, cz: 0.004, rx: 0.156, rz: 0.112, v: 0.16, w: [[0, 0.15], [1, 0.85]] },
    { cx: 0, cy: 1.165, cz: 0.008, rx: 0.174, rz: 0.122, v: 0.38, w: [[1, 0.55], [2, 0.45]] },
    { cx: 0, cy: 1.275, cz: 0.012, rx: 0.198, rz: 0.132, v: 0.62, w: [[1, 0.15], [2, 0.85]] },
    { cx: 0, cy: 1.385, cz: 0.006, rx: 0.214, rz: 0.128, v: 0.84, w: [[2, 0.95], [3, 0.05]] },
    { cx: 0, cy: 1.452, cz: 0, rx: 0.165, rz: 0.098, v: 0.96, w: [[2, 0.82], [3, 0.18]] },
    { cx: 0, cy: 1.478, cz: 0, rx: 0.078, rz: 0.072, v: 1.0, w: [[2, 0.45], [3, 0.55]] },
  ], 20, 0, { capTop: true });

  // 3. CONTINUOUS NECK (mat 2: skin)
  mb.addLoft([
    { cx: 0, cy: 1.465, cz: 0, rx: 0.064, rz: 0.062, w: [[2, 0.5], [3, 0.5]] },
    { cx: 0, cy: 1.525, cz: 0.004, rx: 0.055, rz: 0.056, w: [[3, 0.85], [4, 0.15]] },
    { cx: 0, cy: 1.585, cz: 0.006, rx: 0.054, rz: 0.056, w: [[3, 0.25], [4, 0.75]] },
  ], 12, 2);

  // 4. SCULPTED HEAD & HAIR (bound to head bone 4)
  // Cranium + tapered athletic jawline
  mb.addLoft([
    { cx: 0, cy: 1.555, cz: 0.018, rx: 0.048, rz: 0.054, w: [[4, 1.0]] },
    { cx: 0, cy: 1.595, cz: 0.012, rx: 0.080, rz: 0.090, w: [[4, 1.0]] },
    { cx: 0, cy: 1.652, cz: 0.008, rx: 0.094, rz: 0.108, w: [[4, 1.0]] },
    { cx: 0, cy: 1.716, cz: 0.002, rx: 0.092, rz: 0.106, w: [[4, 1.0]] },
    { cx: 0, cy: 1.762, cz: -0.004, rx: 0.072, rz: 0.084, w: [[4, 1.0]] },
    { cx: 0, cy: 1.788, cz: -0.006, rx: 0.036, rz: 0.042, w: [[4, 1.0]] },
  ], 14, 2, { capBottom: true, capTop: true });

  // Full athletic hair volume wrapping crown, temples & nape cleanly (6 procedural styles)
  const hairScale = hairStyle === 2 ? 1.09 : 1.03;
  mb.addEllipsoid(0, 1.696, -0.004, 0.104 * hairScale, 0.120 * hairScale, 0.118 * hairScale, 14, 8, 5, [[4, 1.0]], {
    vMax: hairStyle === 1 ? Math.PI * 0.54 : Math.PI * 0.64,
    rotX: -0.14,
  });
  // Sculpted front hairline & top crown volume (prevents bald dome clipping from any close-up angle)
  mb.addEllipsoid(0, 1.758, 0.014, 0.088 * hairScale, 0.052 * hairScale, 0.092 * hairScale, 12, 6, 5, [[4, 1.0]], {
    vMax: Math.PI * 0.62,
  });
  if (hairStyle === 3) {
    mb.addEllipsoid(0, 1.792, 0.034, 0.068, 0.036, 0.064, 10, 6, 5, [[4, 1.0]]);
  } else if (hairStyle === 5) {
    mb.addEllipsoid(0, 1.695, -0.122, 0.042, 0.042, 0.042, 8, 6, 5, [[4, 1.0]]);
  }

  // 5. CONTINUOUS SCULPTED ARMS (Left = +X [bones 5..8], Right = -X [bones 9..12])
  // NOTE: addLoft expects rings strictly bottom -> top (increasing cy) for outward normals!
  const buildArm = (sign, shBone, upBone, faBone, haBone) => {
    // Deltoid shoulder cap blending smoothly into chest & upperArm (mat 7: solid jersey sleeve fabric)
    mb.addEllipsoid(sign * 0.215, 1.42, 0, 0.068, 0.072, 0.066, 10, 6, 7, [[shBone, 0.55], [upBone, 0.45]]);

    // Sleeve (bottom -> top)
    const sleeveRings = [
      { cx: sign * 0.240, cy: 1.255, cz: 0, rx: 0.053, rz: 0.053, v: 0.2, w: [[upBone, 0.92], [faBone, 0.08]] },
      { cx: sign * 0.232, cy: 1.34, cz: 0, rx: 0.058, rz: 0.058, v: 0.6, w: [[upBone, 1.0]] },
      { cx: sign * 0.218, cy: 1.43, cz: 0, rx: 0.064, rz: 0.064, v: 1.0, w: [[shBone, 0.45], [upBone, 0.55]] },
    ];
    mb.addLoft(sleeveRings, 12, 7);

    // Tapered forearm -> smooth elbow -> lower upper-arm (bottom -> top, GK uses long sleeve mat 7)
    const limbMat = isKeeper ? 7 : 2;
    mb.addLoft([
      { cx: sign * 0.260, cy: 0.895, cz: 0.008, rx: 0.029, rz: 0.026, v: 0.0, w: [[faBone, 0.35], [haBone, 0.65]] },
      { cx: sign * 0.257, cy: 0.96, cz: 0.006, rx: 0.034, rz: 0.033, v: 0.18, w: [[faBone, 0.92], [haBone, 0.08]] },
      { cx: sign * 0.251, cy: 1.06, cz: 0.002, rx: 0.041, rz: 0.040, v: 0.42, w: [[upBone, 0.12], [faBone, 0.88]] },
      { cx: sign * 0.246, cy: 1.145, cz: -0.004, rx: 0.042, rz: 0.042, v: 0.64, w: [[upBone, 0.45], [faBone, 0.55]] },
      { cx: sign * 0.244, cy: 1.19, cz: 0, rx: 0.044, rz: 0.044, v: 0.78, w: [[upBone, 0.72], [faBone, 0.28]] },
      { cx: sign * 0.239, cy: 1.265, cz: 0, rx: 0.048, rz: 0.048, v: 1.0, w: [[upBone, 0.95], [faBone, 0.05]] },
    ], 12, limbMat);

    // Hand / Goalkeeper Glove
    if (isKeeper) {
      mb.addEllipsoid(sign * 0.262, 0.835, 0.015, 0.046, 0.072, 0.034, 10, 6, 6, [[haBone, 1.0]]);
    } else {
      mb.addEllipsoid(sign * 0.261, 0.84, 0.012, 0.032, 0.056, 0.024, 8, 6, 2, [[haBone, 1.0]]);
    }
  };
  buildArm(1, 5, 6, 7, 8);    // Left arm (+X)
  buildArm(-1, 9, 10, 11, 12); // Right arm (-X)

  // 6. CONTINUOUS SCULPTED LEGS (Left = +X [bones 13..15], Right = -X [bones 16..18])
  const buildLeg = (sign, thBone, shBone, ftBone) => {
    const lx = sign * 0.105;
    // Athletic shorts thigh (mat 1: shorts)
    mb.addLoft([
      { cx: lx, cy: 0.695, cz: 0, rx: 0.086, rz: 0.086, w: [[thBone, 1.0]] },
      { cx: lx, cy: 0.805, cz: 0.002, rx: 0.094, rz: 0.094, w: [[0, 0.12], [thBone, 0.88]] },
      { cx: lx * 0.92, cy: 0.905, cz: 0, rx: 0.098, rz: 0.102, w: [[0, 0.55], [thBone, 0.45]] },
    ], 14, 1);

    // Muscular lower thigh & smoothly blended knee (mat 2: skin)
    mb.addLoft([
      { cx: lx, cy: 0.465, cz: 0.002, rx: 0.056, rz: 0.058, w: [[thBone, 0.25], [shBone, 0.75]] },
      { cx: lx, cy: 0.505, cz: 0.006, rx: 0.058, rz: 0.060, w: [[thBone, 0.52], [shBone, 0.48]] },
      { cx: lx, cy: 0.555, cz: 0.006, rx: 0.064, rz: 0.066, w: [[thBone, 0.82], [shBone, 0.18]] },
      { cx: lx, cy: 0.635, cz: 0.004, rx: 0.072, rz: 0.074, w: [[thBone, 0.98], [shBone, 0.02]] },
      { cx: lx, cy: 0.71, cz: 0, rx: 0.078, rz: 0.078, w: [[thBone, 1.0]] },
    ], 14, 2);

    // Calf & football sock (mat 3: socks)
    mb.addLoft([
      { cx: lx, cy: 0.095, cz: -0.004, rx: 0.040, rz: 0.044, w: [[shBone, 0.58], [ftBone, 0.42]] },
      { cx: lx, cy: 0.17, cz: -0.008, rx: 0.044, rz: 0.048, w: [[shBone, 0.92], [ftBone, 0.08]] },
      { cx: lx, cy: 0.30, cz: -0.012, rx: 0.059, rz: 0.064, w: [[shBone, 1.0]] },
      { cx: lx, cy: 0.41, cz: -0.004, rx: 0.056, rz: 0.059, w: [[thBone, 0.10], [shBone, 0.90]] },
      { cx: lx, cy: 0.47, cz: 0.002, rx: 0.057, rz: 0.059, w: [[thBone, 0.25], [shBone, 0.75]] },
    ], 14, 3);

    // Sleek sculpted football boot (mat 4: boots, grounded at y=0.00)
    mb.addLoft([
      { cx: lx, cy: 0.002, cz: 0.052, rx: 0.046, rz: 0.128, w: [[ftBone, 1.0]] },
      { cx: lx, cy: 0.036, cz: 0.054, rx: 0.049, rz: 0.132, w: [[ftBone, 1.0]] },
      { cx: lx, cy: 0.068, cz: 0.032, rx: 0.044, rz: 0.092, w: [[shBone, 0.18], [ftBone, 0.82]] },
      { cx: lx, cy: 0.098, cz: 0.0, rx: 0.040, rz: 0.048, w: [[shBone, 0.55], [ftBone, 0.45]] },
    ], 12, 4, { capBottom: true });
  };
  buildLeg(1, 13, 14, 15);  // Left leg (+X)
  buildLeg(-1, 16, 17, 18); // Right leg (-X)

  return mb.buildGeometry();
}

const geoCache = new Map();
function getSharedGeometry(isKeeper, hairStyle) {
  const key = `${isKeeper ? 1 : 0}_${hairStyle}`;
  if (!geoCache.has(key)) {
    geoCache.set(key, buildAthleticSkinnedGeometry({ isKeeper, hairStyle }));
  }
  return geoCache.get(key);
}

export function createHumanoidRig({ side = 0, num = 10, isKeeper = false, isRef = false, seed = num + side * 37 } = {}) {
  const pal = getKitPalette(side, isKeeper, isRef);
  const skinColor = SKIN_TONES[seed % SKIN_TONES.length];
  const hairColor = HAIR_COLORS[(seed * 3) % HAIR_COLORS.length];
  const hairStyle = seed % 6;

  const jerseyTex = typeof document !== 'undefined'
    ? createJerseyTexture({ pal, num, isKeeper, isRef })
    : null;

  const materials = [
    // 0: jersey
    new THREE.MeshStandardMaterial({
      color: jerseyTex ? '#ffffff' : pal.primary,
      map: jerseyTex,
      roughness: 0.76,
      metalness: 0.03,
    }),
    // 1: shorts
    new THREE.MeshStandardMaterial({ color: pal.shorts, roughness: 0.82, metalness: 0.02 }),
    // 2: skin
    new THREE.MeshStandardMaterial({ color: skinColor, roughness: 0.68, metalness: 0.02 }),
    // 3: socks
    new THREE.MeshStandardMaterial({ color: pal.socks, roughness: 0.84, metalness: 0.01 }),
    // 4: boots
    new THREE.MeshStandardMaterial({ color: pal.boots, roughness: 0.34, metalness: 0.18 }),
    // 5: hair
    new THREE.MeshStandardMaterial({ color: hairColor, roughness: 0.86, metalness: 0.02 }),
    // 6: GK gloves
    new THREE.MeshStandardMaterial({ color: side === 0 ? '#f4f7fa' : '#d5f26b', roughness: 0.52, metalness: 0.04 }),
    // 7: sleeve (solid kit fabric matching jersey primary, zero back-number bleed)
    new THREE.MeshStandardMaterial({ color: pal.primary, roughness: 0.78, metalness: 0.03 }),
  ];

  // Build 19-bone hierarchy matching sculpted bind pose coordinates
  const b = {};
  for (const name of BONE_NAMES) {
    const bone = new THREE.Bone();
    bone.name = name;
    b[name] = bone;
  }

  b.hips.position.set(0, 0.94, 0);
  b.spine.position.set(0, 0.13, 0);
  b.chest.position.set(0, 0.21, 0);
  b.neck.position.set(0, 0.20, 0);
  b.head.position.set(0, 0.10, 0);

  // Left arm (+X)
  b.shoulderL.position.set(0.14, 0.16, 0);
  b.upperArmL.position.set(0.075, -0.01, 0);
  b.forearmL.position.set(0.025, -0.28, 0);
  b.handL.position.set(0.015, -0.26, 0);

  // Right arm (-X)
  b.shoulderR.position.set(-0.14, 0.16, 0);
  b.upperArmR.position.set(-0.075, -0.01, 0);
  b.forearmR.position.set(-0.025, -0.28, 0);
  b.handR.position.set(-0.015, -0.26, 0);

  // Left leg (+X)
  b.thighL.position.set(0.105, -0.03, 0);
  b.shinL.position.set(0, -0.41, 0);
  b.footL.position.set(0, -0.415, 0);

  // Right leg (-X)
  b.thighR.position.set(-0.105, -0.03, 0);
  b.shinR.position.set(0, -0.41, 0);
  b.footR.position.set(0, -0.415, 0);

  // Wire parent-child skeleton graph
  b.hips.add(b.spine);
  b.spine.add(b.chest);
  b.chest.add(b.neck);
  b.neck.add(b.head);

  b.chest.add(b.shoulderL);
  b.shoulderL.add(b.upperArmL);
  b.upperArmL.add(b.forearmL);
  b.forearmL.add(b.handL);

  b.chest.add(b.shoulderR);
  b.shoulderR.add(b.upperArmR);
  b.upperArmR.add(b.forearmR);
  b.forearmR.add(b.handR);

  b.hips.add(b.thighL);
  b.thighL.add(b.shinL);
  b.shinL.add(b.footL);

  b.hips.add(b.thighR);
  b.thighR.add(b.shinR);
  b.shinR.add(b.footR);

  const boneList = BONE_NAMES.map(name => b[name]);
  const skeleton = new THREE.Skeleton(boneList);

  const geometry = getSharedGeometry(isKeeper, hairStyle);
  const skinnedMesh = new THREE.SkinnedMesh(geometry, materials);
  skinnedMesh.castShadow = true;
  skinnedMesh.receiveShadow = true;
  skinnedMesh.frustumCulled = false;
  skinnedMesh.add(b.hips);

  const root = new THREE.Group();
  root.add(skinnedMesh);
  root.updateMatrixWorld(true);
  skinnedMesh.bind(skeleton);

  // Grounded radial contact shadow disc
  const contactShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.12, 1.12),
    new THREE.MeshBasicMaterial({ map: sharedShadowTex, transparent: true, depthWrite: false }),
  );
  contactShadow.rotation.x = -Math.PI / 2;
  contactShadow.position.y = 0.016;
  root.add(contactShadow);

  // Sleek compact overhead active indicator triangle (hidden in goal close-ups)
  const indicator = new THREE.Mesh(
    new THREE.ConeGeometry(0.13, 0.21, 3),
    new THREE.MeshBasicMaterial({ color: side === 0 ? '#ef4444' : '#38bdf8' }),
  );
  indicator.rotation.x = Math.PI;
  indicator.position.set(0, 2.22, 0);
  indicator.visible = false;
  root.add(indicator);
  const indRim = new THREE.Mesh(
    new THREE.ConeGeometry(0.155, 0.245, 3),
    new THREE.MeshBasicMaterial({ color: '#ffffff', side: THREE.BackSide }),
  );
  indicator.add(indRim);

  return {
    root,
    skinnedMesh,
    skeleton,
    bones: b,
    boneList,
    contactShadow,
    indicator,
    meta: { side, num, isKeeper, isRef },
  };
}
