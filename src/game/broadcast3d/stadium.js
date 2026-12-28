import * as THREE from 'three';

export const PITCH_L = 105;
export const PITCH_W = 68;
export const HALF_L = PITCH_L / 2;
export const HALF_W = PITCH_W / 2;
export const GOAL_W = 7.32;
export const GOAL_H = 2.44;
export const GOAL_D = 2.2;

function createCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function makePitchTextures(maxAniso = 8) {
  const w = 2048;
  const h = 1024;
  const col = createCanvas(w, h);
  const ctx = col.getContext('2d');
  const rough = createCanvas(w, h);
  const rctx = rough.getContext('2d');

  // Surround dark turf base
  ctx.fillStyle = '#2c4820';
  ctx.fillRect(0, 0, w, h);
  rctx.fillStyle = '#d4d4d4';
  rctx.fillRect(0, 0, w, h);

  // 18 alternating desaturated olive mowed grass stripes (EA FC night broadcast look)
  const stripes = 18;
  const sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    const light = i % 2 === 0;
    ctx.fillStyle = light ? '#466a32' : '#3a5929';
    ctx.fillRect(i * sw, 0, sw + 1, h);
    rctx.fillStyle = light ? '#bcbcbc' : '#dcdcdc';
    rctx.fillRect(i * sw, 0, sw + 1, h);
  }

  // Deterministic grass blade grain & subtle wear variation
  let seed = 4219;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < 6500; i++) {
    const gx = rand() * w;
    const gy = rand() * h;
    const gw = 1 + rand() * 3.5;
    const gh = 1 + rand() * 2.5;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(130,165,92,0.08)' : 'rgba(20,38,14,0.10)';
    ctx.fillRect(gx, gy, gw, gh);
  }
  // Subtle large organic moisture/shade patches
  for (let i = 0; i < 42; i++) {
    const px = rand() * w;
    const py = rand() * h;
    const pr = 40 + rand() * 120;
    const g = ctx.createRadialGradient(px, py, 0, px, py, pr);
    g.addColorStop(0, rand() > 0.45 ? 'rgba(22,38,16,0.07)' : 'rgba(128,160,92,0.055)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(px - pr, py - pr, pr * 2, pr * 2);
  }

  // Worn goalmouths & penalty spots
  const wear = (cx, cy, rx, ry, alpha = 0.24) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(rx, ry);
    const g = ctx.createRadialGradient(0, 0, 0.1, 0, 0, 1);
    g.addColorStop(0, `rgba(92,84,54,${alpha})`);
    g.addColorStop(0.55, `rgba(74,80,46,${alpha * 0.45})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };
  wear(48, h / 2, 58, 95, 0.26);
  wear(w - 48, h / 2, 58, 95, 0.26);
  wear(w * (11 / PITCH_L), h / 2, 22, 22, 0.2);
  wear(w * (1 - 11 / PITCH_L), h / 2, 22, 22, 0.2);

  // Crisp anti-aliased off-white pitch markings
  const padX = 24;
  const padY = 20;
  const pw = w - padX * 2;
  const ph = h - padY * 2;
  const sx = m => padX + (m / PITCH_L) * pw;
  const sy = m => padY + (m / PITCH_W) * ph;
  const mr = m => (m / PITCH_L) * pw;

  ctx.strokeStyle = 'rgba(236, 240, 231, 0.9)';
  ctx.lineWidth = 4.2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Touchlines & goal lines
  ctx.strokeRect(padX, padY, pw, ph);
  // Halfway line
  ctx.beginPath();
  ctx.moveTo(w / 2, padY);
  ctx.lineTo(w / 2, h - padY);
  ctx.stroke();

  // Center circle & spot
  ctx.beginPath();
  ctx.ellipse(w / 2, h / 2, mr(9.15), (9.15 / PITCH_W) * ph, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = 'rgba(238,242,233,0.92)';
  ctx.beginPath();
  ctx.arc(w / 2, h / 2, 5.5, 0, Math.PI * 2);
  ctx.fill();

  // Penalty boxes, 6-yard boxes, penalty spots, penalty arcs
  const drawEnd = isLeft => {
    const xLine = isLeft ? padX : w - padX;
    const dir = isLeft ? 1 : -1;
    const penW = (16.5 / PITCH_L) * pw;
    const penH = (40.32 / PITCH_W) * ph;
    ctx.strokeRect(isLeft ? xLine : xLine - penW, h / 2 - penH / 2, penW, penH);

    const sixW = (5.5 / PITCH_L) * pw;
    const sixH = (18.32 / PITCH_W) * ph;
    ctx.strokeRect(isLeft ? xLine : xLine - sixW, h / 2 - sixH / 2, sixW, sixH);

    const spotX = xLine + dir * (11 / PITCH_L) * pw;
    ctx.beginPath();
    ctx.arc(spotX, h / 2, 4.5, 0, Math.PI * 2);
    ctx.fill();

    // Penalty arc (outside 16.5m box)
    const arcRx = mr(9.15);
    const arcRy = (9.15 / PITCH_W) * ph;
    const angle = Math.acos((16.5 - 11) / 9.15);
    ctx.beginPath();
    if (isLeft) ctx.ellipse(spotX, h / 2, arcRx, arcRy, 0, -angle, angle);
    else ctx.ellipse(spotX, h / 2, arcRx, arcRy, 0, Math.PI - angle, Math.PI + angle);
    ctx.stroke();
  };
  drawEnd(true);
  drawEnd(false);

  // Corner arcs
  const crx = mr(1.2);
  const cry = (1.2 / PITCH_W) * ph;
  const corners = [
    [padX, padY, 0, Math.PI / 2],
    [w - padX, padY, Math.PI / 2, Math.PI],
    [w - padX, h - padY, Math.PI, Math.PI * 1.5],
    [padX, h - padY, Math.PI * 1.5, Math.PI * 2],
  ];
  for (const [cx, cy, a0, a1] of corners) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, crx, cry, 0, a0, a1);
    ctx.stroke();
  }

  // Slight horizontal broadcast wear around midfield center
  wear(w / 2, h / 2, 68, 52, 0.09);

  // Re-draw pitch lines lightly over wear so lines stay crisp
  ctx.globalAlpha = 0.85;
  ctx.strokeStyle = '#ecefe6';
  ctx.strokeRect(padX, padY, pw, ph);
  ctx.globalAlpha = 1;

  const colorTex = new THREE.CanvasTexture(col);
  colorTex.colorSpace = THREE.SRGBColorSpace;
  colorTex.anisotropy = maxAniso;

  const roughTex = new THREE.CanvasTexture(rough);
  roughTex.anisotropy = maxAniso;

  // Compute exact plane scale so inner white lines equal 105m x 68m
  const worldW = (w / pw) * PITCH_L;
  const worldH = (h / ph) * PITCH_W;
  return { colorTex, roughTex, worldW, worldH };
}

function makeNetTexture() {
  const c = createCanvas(128, 128);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 128, 128);
  ctx.strokeStyle = 'rgba(240, 244, 248, 0.86)';
  ctx.lineWidth = 5;
  for (let i = 0; i <= 128; i += 32) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 128);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(128, i);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function makeLedTexture() {
  const c = createCanvas(2048, 128);
  const ctx = c.getContext('2d');
  const panels = [
    { bg: '#0c2718', fg: '#d6f77b', sub: '#8ad89a', text: 'FJELLBREW', tag: '0.0% COLD' },
    { bg: '#111d36', fg: '#ffffff', sub: '#7cc6ff', text: 'ORVEXA', tag: 'NEXT MATCH' },
    { bg: '#2b0f16', fg: '#ffd984', sub: '#ff9080', text: '海港城主场', tag: 'EST. 1892' },
    { bg: '#0d2630', fg: '#86f2dc', sub: '#d8f9f0', text: 'ELORY', tag: 'ENERGY MOVES' },
    { bg: '#1f152f', fg: '#f4dcff', sub: '#c49cf0', text: 'MIRALTO', tag: 'NIGHT LEAGUE' },
    { bg: '#142a16', fg: '#ffe073', sub: '#bde580', text: '绿茵夜话', tag: 'LIVE BROADCAST' },
    { bg: '#102438', fg: '#ffffff', sub: '#78d5ff', text: 'KYRO PAY', tag: 'OFFICIAL PARTNER' },
    { bg: '#2a1812', fg: '#ffd59c', sub: '#e0a56a', text: 'NORTHGATE', tag: 'HOLD THE GATE' },
  ];
  const pw = c.width / panels.length;
  panels.forEach((p, i) => {
    const x = i * pw;
    const g = ctx.createLinearGradient(x, 0, x, 128);
    g.addColorStop(0, p.bg);
    g.addColorStop(0.5, p.bg);
    g.addColorStop(1, '#05080d');
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, pw, 128);
    ctx.fillStyle = p.sub;
    ctx.fillRect(x, 0, pw, 6);
    ctx.fillRect(x, 122, pw, 6);
    ctx.fillStyle = 'rgba(0,0,0,0.65)';
    ctx.fillRect(x, 0, 8, 128);
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.fillRect(x + 8, 0, 2, 128);
    ctx.textAlign = 'center';
    ctx.fillStyle = p.fg;
    ctx.font = 'bold 28px system-ui, Inter, sans-serif';
    ctx.fillText(p.text, x + pw / 2 + 2, 68, pw - 36);
    ctx.fillStyle = p.sub;
    ctx.font = 'bold 15px system-ui, Inter, sans-serif';
    ctx.fillText(p.tag, x + pw / 2 + 2, 98, pw - 36);
  });
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.repeat.set(3.2, 1);
  return tex;
}

function makeFasciaTexture() {
  const c = createCanvas(1024, 64);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#141920';
  ctx.fillRect(0, 0, 1024, 64);
  ctx.fillStyle = '#a31f2e';
  ctx.fillRect(0, 52, 1024, 12);
  ctx.fillStyle = '#e5e9ed';
  ctx.font = 'bold 21px system-ui, Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('·   HARBOUR ARENA   ·   THE GATEWAY   ·   EST. 1892   ·   HOLD THE GATE   ·', 512, 38, 980);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  return tex;
}

function makePitchMatTexture(label, bg = '#0e1726', fg = '#e8f0f8') {
  const c = createCanvas(512, 128);
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 128);
  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 6;
  ctx.strokeRect(4, 4, 504, 120);
  ctx.fillStyle = fg;
  ctx.font = 'bold 54px system-ui, Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 256, 66);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildGoal(side, netTex) {
  const group = new THREE.Group();
  const dir = side === 0 ? -1 : 1; // side 0 defends -X, side 1 defends +X
  const goalLineX = dir * HALF_L;
  const postMat = new THREE.MeshStandardMaterial({ color: '#f2f5f7', roughness: 0.28, metalness: 0.18 });
  const stanchionMat = new THREE.MeshStandardMaterial({ color: '#d0d6dc', roughness: 0.45, metalness: 0.35 });

  // Posts & crossbar
  const postGeo = new THREE.CylinderGeometry(0.068, 0.068, GOAL_H, 12);
  for (const sz of [-1, 1]) {
    const post = new THREE.Mesh(postGeo, postMat);
    post.position.set(goalLineX, GOAL_H / 2, sz * (GOAL_W / 2));
    post.castShadow = true;
    group.add(post);

    // Back stanchion + base bar
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, GOAL_D, 8), stanchionMat);
    base.rotation.z = Math.PI / 2;
    base.position.set(goalLineX + dir * (GOAL_D / 2), 0.04, sz * (GOAL_W / 2));
    group.add(base);

    const drop = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, GOAL_H, 8), stanchionMat);
    drop.position.set(goalLineX + dir * GOAL_D, GOAL_H / 2, sz * (GOAL_W / 2));
    group.add(drop);
  }
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, GOAL_W + 0.14, 12), postMat);
  bar.rotation.x = Math.PI / 2;
  bar.position.set(goalLineX, GOAL_H, 0);
  bar.castShadow = true;
  group.add(bar);

  const rearBar = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, GOAL_W, 8), stanchionMat);
  rearBar.rotation.x = Math.PI / 2;
  rearBar.position.set(goalLineX + dir * GOAL_D, GOAL_H, 0);
  group.add(rearBar);

  // Deformable subdivided net panels (back, top, left side, right side)
  const backTex = netTex.clone();
  backTex.needsUpdate = true;
  backTex.repeat.set(16, 6);
  const topTex = netTex.clone();
  topTex.needsUpdate = true;
  topTex.repeat.set(16, 5);
  const sideTex = netTex.clone();
  sideTex.needsUpdate = true;
  sideTex.repeat.set(5, 6);

  const mkNetMat = map => new THREE.MeshStandardMaterial({
    map,
    transparent: true,
    side: THREE.DoubleSide,
    roughness: 0.9,
    metalness: 0,
    depthWrite: false,
  });

  const backGeo = new THREE.PlaneGeometry(GOAL_W, GOAL_H, 16, 8);
  const backMesh = new THREE.Mesh(backGeo, mkNetMat(backTex));
  backMesh.rotation.y = side === 0 ? Math.PI / 2 : -Math.PI / 2;
  backMesh.position.set(goalLineX + dir * GOAL_D, GOAL_H / 2, 0);
  group.add(backMesh);

  const topGeo = new THREE.PlaneGeometry(GOAL_D, GOAL_W, 6, 12);
  const topMesh = new THREE.Mesh(topGeo, mkNetMat(topTex));
  topMesh.rotation.x = Math.PI / 2;
  topMesh.position.set(goalLineX + dir * (GOAL_D / 2), GOAL_H, 0);
  group.add(topMesh);

  const sideGeoL = new THREE.PlaneGeometry(GOAL_D, GOAL_H, 6, 8);
  const sideMeshL = new THREE.Mesh(sideGeoL, mkNetMat(sideTex));
  sideMeshL.position.set(goalLineX + dir * (GOAL_D / 2), GOAL_H / 2, -GOAL_W / 2);
  group.add(sideMeshL);

  const sideGeoR = new THREE.PlaneGeometry(GOAL_D, GOAL_H, 6, 8);
  const sideMeshR = new THREE.Mesh(sideGeoR, mkNetMat(sideTex));
  sideMeshR.position.set(goalLineX + dir * (GOAL_D / 2), GOAL_H / 2, GOAL_W / 2);
  group.add(sideMeshR);

  const panels = [backMesh, topMesh, sideMeshL, sideMeshR].map(m => ({
    mesh: m,
    base: Float32Array.from(m.geometry.attributes.position.array),
  }));

  return { group, dir, goalLineX, panels, ripple: null };
}

export function createStadium(scene, { isMobile = false, maxAniso = 8 } = {}) {
  const group = new THREE.Group();
  scene.add(group);

  // Night sky backdrop & soft broadcast fog
  scene.background = new THREE.Color('#070c16');
  scene.fog = new THREE.FogExp2('#0a1220', 0.0036);

  // 1. Surround apron
  const apron = new THREE.Mesh(
    new THREE.PlaneGeometry(150, 108),
    new THREE.MeshStandardMaterial({ color: '#243c1b', roughness: 0.96, metalness: 0 }),
  );
  apron.rotation.x = -Math.PI / 2;
  apron.position.y = -0.025;
  apron.receiveShadow = true;
  group.add(apron);

  // 2. Main pitch plane with procedural stripes & crisp markings
  const { colorTex, roughTex, worldW, worldH } = makePitchTextures(maxAniso);
  const pitch = new THREE.Mesh(
    new THREE.PlaneGeometry(worldW, worldH),
    new THREE.MeshStandardMaterial({
      map: colorTex,
      roughnessMap: roughTex,
      roughness: 0.92,
      metalness: 0.02,
    }),
  );
  pitch.rotation.x = -Math.PI / 2;
  pitch.receiveShadow = true;
  group.add(pitch);

  // Flat sponsor pitch mats outside goal lines
  const matLabels = [
    [-HALF_L - 2.4, -14, 'ORVEXA'],
    [-HALF_L - 2.4, 14, 'FJELLBREW'],
    [HALF_L + 2.4, -14, '海港城 FC'],
    [HALF_L + 2.4, 14, '绿茵夜话'],
  ];
  for (const [mx, mz, txt] of matLabels) {
    const mat = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 3.2),
      new THREE.MeshStandardMaterial({
        map: makePitchMatTexture(txt),
        roughness: 0.85,
        metalness: 0.05,
      }),
    );
    mat.rotation.x = -Math.PI / 2;
    mat.rotation.z = mx < 0 ? Math.PI / 2 : -Math.PI / 2;
    mat.position.set(mx, 0.008, mz);
    mat.receiveShadow = true;
    group.add(mat);
  }

  // 3. 3D Goals with deformable rippling nets
  const netTex = makeNetTexture();
  const goals = [buildGoal(0, netTex), buildGoal(1, netTex)];
  group.add(goals[0].group, goals[1].group);

  // 4. Corner flags
  const flagMeshes = [];
  const poleMat = new THREE.MeshStandardMaterial({ color: '#f6d247', roughness: 0.35 });
  const flagMat = new THREE.MeshStandardMaterial({ color: '#e63946', side: THREE.DoubleSide, roughness: 0.7 });
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 1.55, 6), poleMat);
      pole.position.set(sx * HALF_L, 0.775, sz * HALF_W);
      group.add(pole);
      const pennant = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.36, 4, 1), flagMat);
      pennant.position.set(sx * HALF_L + 0.275, 1.38, sz * HALF_W);
      pennant.userData.base = Float32Array.from(pennant.geometry.attributes.position.array);
      pennant.userData.phase = sx * 1.3 + sz * 2.1;
      group.add(pennant);
      flagMeshes.push(pennant);
    }
  }

  // 5. Perimeter glowing LED ad boards
  const ledTex = makeLedTexture();
  const ledMat = new THREE.MeshStandardMaterial({
    map: ledTex,
    emissive: new THREE.Color('#ffffff'),
    emissiveMap: ledTex,
    emissiveIntensity: 0.62,
    roughness: 0.35,
    metalness: 0.1,
  });
  const ledBack = new THREE.Mesh(new THREE.BoxGeometry(116, 1.15, 0.38), ledMat);
  ledBack.position.set(0, 0.575, -HALF_W - 3.6);
  group.add(ledBack);

  for (const side of [-1, 1]) {
    const endTex = ledTex.clone();
    endTex.needsUpdate = true;
    endTex.repeat.set(1.8, 1);
    const endBoard = new THREE.Mesh(
      new THREE.BoxGeometry(0.38, 1.15, 76),
      new THREE.MeshStandardMaterial({
        map: endTex,
        emissive: new THREE.Color('#ffffff'),
        emissiveMap: endTex,
        emissiveIntensity: 0.55,
        roughness: 0.35,
      }),
    );
    endBoard.position.set(side * (HALF_L + 4.9), 0.575, 0);
    group.add(endBoard);
  }

  // 6. Stepped concrete stadium bowl, fascia strip, stair aisles & roof rim
  const fasciaTex = makeFasciaTexture();
  const fasciaMat = new THREE.MeshStandardMaterial({
    map: fasciaTex,
    emissive: new THREE.Color('#ffffff'),
    emissiveMap: fasciaTex,
    emissiveIntensity: 0.25,
    roughness: 0.65,
  });
  const concreteMat = new THREE.MeshStandardMaterial({ color: '#2b313a', roughness: 0.92, metalness: 0.05 });
  const stairMat = new THREE.MeshStandardMaterial({ color: '#58616c', roughness: 0.85, metalness: 0.04 });
  const roofMat = new THREE.MeshStandardMaterial({ color: '#141922', roughness: 0.6, metalness: 0.4 });
  const lightBarMat = new THREE.MeshBasicMaterial({ color: '#eef5ff' });

  // Build stepped tiers (lower + fascia + upper) on far side (-Z) and both ends (±X)
  const addStand = (len, depthOffset, rotY, tiers = 14, seatCountRef) => {
    const st = new THREE.Group();
    st.rotation.y = rotY;
    st.position.set(
      -Math.sin(rotY) * depthOffset,
      0,
      -Math.cos(rotY) * depthOffset,
    );
    // Low retaining wall
    const wall = new THREE.Mesh(new THREE.BoxGeometry(len, 2.2, 1.0), concreteMat);
    wall.position.set(0, 1.1, 0);
    st.add(wall);
    // Fascia strip at tier divider
    const fas = new THREE.Mesh(new THREE.BoxGeometry(len, 1.0, 0.45), fasciaMat);
    fas.position.set(0, 2.25, 0.42);
    st.add(fas);

    for (let t = 0; t < tiers; t++) {
      const riser = new THREE.Mesh(new THREE.BoxGeometry(len, 0.82, 1.15), concreteMat);
      riser.position.set(0, 2.55 + t * 0.72, -1.0 - t * 1.12);
      st.add(riser);
    }

    // Concrete grey stair aisles dividing seating bays
    const aisles = Math.max(4, Math.floor(len / 14));
    const stairHyp = Math.hypot(tiers * 0.72, tiers * 1.12);
    for (let a = 0; a <= aisles; a++) {
      const ax = -len / 2 + (a / aisles) * len;
      const aisle = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.45, stairHyp), stairMat);
      aisle.rotation.x = Math.atan2(tiers * 0.72, tiers * 1.12);
      aisle.position.set(ax, 2.55 + tiers * 0.36, -1.0 - tiers * 0.56);
      st.add(aisle);
    }

    // Roof canopy overhang & floodlight strip
    const roof = new THREE.Mesh(new THREE.BoxGeometry(len + 6, 0.9, 18), roofMat);
    roof.position.set(0, 3.2 + tiers * 0.72 + 4.8, -tiers * 0.88);
    st.add(roof);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(len * 0.86, 0.45, 0.55), lightBarMat);
    bar.position.set(0, 2.7 + tiers * 0.72 + 4.4, -tiers * 0.88 + 8.6);
    st.add(bar);

    group.add(st);
    seatCountRef.push({ len, depthOffset, rotY, tiers });
  };

  const standsMeta = [];
  addStand(126, HALF_W + 6.4, 0, 14, standsMeta); // Far touchline (-Z)
  addStand(86, HALF_L + 7.2, Math.PI / 2, 12, standsMeta); // Left end (-X, grows toward -X)
  addStand(86, HALF_L + 7.2, -Math.PI / 2, 12, standsMeta); // Right end (+X, grows toward +X)

  // 7. Instanced 3D crowd (~5,600 desktop / ~2,200 mobile)
  const targetCrowd = isMobile ? 2200 : 5600;
  const specGeo = new THREE.CapsuleGeometry(0.28, 0.58, 3, 6);
  const specMat = new THREE.MeshStandardMaterial({ roughness: 0.82, metalness: 0.04 });
  const crowdPalette = [
    '#a61c2c', '#c82a38', '#8d1824', '#e5e8ec', '#c5cad2', '#262b34',
    '#343a44', '#b8323e', '#d6d9df', '#1e242d', '#495260', '#7e1e2b',
  ];
  const awayPalette = ['#e8edf4', '#1d4ea6', '#255cc2', '#cbd5e1', '#1a2d54'];

  const seats = [];
  let cSeed = 8821;
  const cRand = () => {
    cSeed = (cSeed * 1664525 + 1013904223) >>> 0;
    return cSeed / 4294967296;
  };
  const perStand = standsMeta.map(m => m.len * m.tiers);
  const totalWeight = perStand.reduce((a, b) => a + b, 0);
  for (let sIdx = 0; sIdx < standsMeta.length; sIdx++) {
    const m = standsMeta[sIdx];
    const count = Math.floor((perStand[sIdx] / totalWeight) * targetCrowd);
    const aisleCount = Math.max(4, Math.floor(m.len / 14));
    for (let i = 0; i < count; i++) {
      const lx = (cRand() - 0.5) * (m.len - 2.4);
      // Avoid concrete stair aisles
      const nearAisle = Array.from({ length: aisleCount + 1 }, (_, k) => -m.len / 2 + (k / aisleCount) * m.len)
        .some(ax => Math.abs(lx - ax) < 0.85);
      if (nearAisle) continue;
      const tier = Math.floor(cRand() * m.tiers);
      const localZ = -1.0 - tier * 1.12 + (cRand() - 0.5) * 0.25;
      const baseY = 3.22 + tier * 0.72 + cRand() * 0.14;
      const sin = Math.sin(m.rotY);
      const cos = Math.cos(m.rotY);
      const wx = -sin * m.depthOffset + cos * lx + sin * localZ;
      const wz = -cos * m.depthOffset - sin * lx + cos * localZ;
      const isAwayPocket = sIdx === 2 && lx > -14;
      const pal = isAwayPocket ? awayPalette : crowdPalette;
      const color = pal[Math.floor(cRand() * pal.length)];
      seats.push({ x: wx, y: baseY, z: wz, color, phase: cRand() * Math.PI * 2, scaleY: 0.92 + cRand() * 0.28 });
    }
  }

  const crowd = new THREE.InstancedMesh(specGeo, specMat, seats.length);
  const dummy = new THREE.Object3D();
  const tmpColor = new THREE.Color();
  seats.forEach((s, i) => {
    dummy.position.set(s.x, s.y, s.z);
    dummy.scale.set(1, s.scaleY, 1);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    crowd.setMatrixAt(i, dummy.matrix);
    crowd.setColorAt(i, tmpColor.set(s.color));
  });
  crowd.instanceMatrix.needsUpdate = true;
  if (crowd.instanceColor) crowd.instanceColor.needsUpdate = true;
  group.add(crowd);

  // Subtle corner floodlight shafts (atmospheric night haze)
  const shaftGeo = new THREE.ConeGeometry(16, 48, 12, 1, true);
  const shaftMat = new THREE.MeshBasicMaterial({
    color: '#c8ddff',
    transparent: true,
    opacity: 0.032,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });
  for (const [sx, sz] of [[-56, -42], [56, -42], [-56, 42], [56, 42]]) {
    const shaft = new THREE.Mesh(shaftGeo, shaftMat);
    shaft.position.set(sx * 0.82, 22, sz * 0.82);
    shaft.lookAt(sx * 0.25, 0, 0);
    shaft.rotateX(Math.PI / 2);
    group.add(shaft);
  }

  // 8. Lighting rig (main warm broadcast floodlight follows play XZ dynamically)
  const hemi = new THREE.HemisphereLight('#c4d8ff', '#2c4223', 0.85);
  group.add(hemi);

  const mainLight = new THREE.DirectionalLight('#fff5e4', 2.25);
  mainLight.position.set(22, 46, 38);
  mainLight.castShadow = true;
  const shadowSize = isMobile ? 1024 : 2048;
  mainLight.shadow.mapSize.set(shadowSize, shadowSize);
  mainLight.shadow.camera.near = 10;
  mainLight.shadow.camera.far = 140;
  const frustum = 38;
  mainLight.shadow.camera.left = -frustum;
  mainLight.shadow.camera.right = frustum;
  mainLight.shadow.camera.top = frustum;
  mainLight.shadow.camera.bottom = -frustum;
  mainLight.shadow.bias = -0.0004;
  mainLight.shadow.normalBias = 0.035;
  group.add(mainLight);
  group.add(mainLight.target);

  const rimLight = new THREE.DirectionalLight('#9dc2ff', 0.95);
  rimLight.position.set(-35, 28, -42);
  group.add(rimLight);

  // Subtle fill light near goal ends so white/red kits look rich inside boxes
  const fillLight = new THREE.DirectionalLight('#e8f0ff', 0.45);
  fillLight.position.set(0, 18, 45);
  group.add(fillLight);

  // 9. Turf & dirt spray particle pool (for slide tackles & power shots)
  const MAX_PARTS = 96;
  const partGeo = new THREE.BoxGeometry(0.11, 0.06, 0.14);
  const partMat = new THREE.MeshStandardMaterial({ color: '#4c6d31', roughness: 0.95 });
  const particles = new THREE.InstancedMesh(partGeo, partMat, MAX_PARTS);
  particles.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const pPool = Array.from({ length: MAX_PARTS }, () => ({
    alive: false, x: 0, y: -10, z: 0, vx: 0, vy: 0, vz: 0, life: 0, maxLife: 0.7, rot: 0,
  }));
  let pCursor = 0;
  for (let i = 0; i < MAX_PARTS; i++) {
    dummy.position.set(0, -10, 0);
    dummy.scale.setScalar(0.001);
    dummy.updateMatrix();
    particles.setMatrixAt(i, dummy.matrix);
    particles.setColorAt(i, tmpColor.set(i % 3 === 0 ? '#5b4c32' : '#4a702e'));
  }
  particles.instanceMatrix.needsUpdate = true;
  if (particles.instanceColor) particles.instanceColor.needsUpdate = true;
  group.add(particles);

  let pSeed = 1337;
  const pRand = () => {
    pSeed = (pSeed * 1664525 + 1013904223) >>> 0;
    return pSeed / 4294967296;
  };

  function spawnTurfSpray(x, z, vx = 0, vz = 0, count = 16) {
    for (let i = 0; i < count; i++) {
      const p = pPool[pCursor];
      pCursor = (pCursor + 1) % MAX_PARTS;
      p.alive = true;
      p.x = x + (pRand() - 0.5) * 0.6;
      p.y = 0.08;
      p.z = z + (pRand() - 0.5) * 0.6;
      p.vx = vx * (0.25 + pRand() * 0.5) + (pRand() - 0.5) * 3.2;
      p.vy = 1.6 + pRand() * 2.8;
      p.vz = vz * (0.25 + pRand() * 0.5) + (pRand() - 0.5) * 3.2;
      p.life = 0;
      p.maxLife = 0.48 + pRand() * 0.4;
      p.rot = pRand() * Math.PI;
    }
  }

  function triggerNetRipple(goalSide, hitZ = 0, hitY = 1.2, power = 1.0) {
    const g = goals[goalSide];
    if (!g) return;
    g.ripple = { age: 0, dur: 1.5, hitZ, hitY, power: Math.max(0.5, Math.min(1.6, power)) };
  }

  let crowdTimer = 0;
  function updateStadium(dt, clock, focusPos, crowdExcitement = 0) {
    // Dynamic shadow follow so shadows stay razor-sharp around play
    const fx = Math.max(-28, Math.min(28, focusPos?.x || 0));
    const fz = Math.max(-18, Math.min(18, focusPos?.z || 0));
    mainLight.position.set(fx + 18, 46, fz + 36);
    mainLight.target.position.set(fx, 0, fz);
    mainLight.target.updateMatrixWorld();

    // Gentle LED perimeter scroll
    ledTex.offset.x = (clock * 0.018) % 1;

    // Waving corner flags
    for (const f of flagMeshes) {
      const pos = f.geometry.attributes.position;
      const base = f.userData.base;
      const ph = f.userData.phase;
      for (let i = 0; i < pos.count; i++) {
        const bx = base[i * 3];
        const by = base[i * 3 + 1];
        const dist = (bx + 0.275) / 0.55;
        pos.setXYZ(i, bx, by, Math.sin(clock * 6.5 - dist * 4 + ph) * 0.07 * dist);
      }
      pos.needsUpdate = true;
    }

    // Deformable rippling goal nets
    for (const g of goals) {
      if (!g.ripple) continue;
      g.ripple.age += dt;
      const r = g.ripple;
      const decay = Math.exp(-r.age * 2.6);
      if (r.age >= r.dur) {
        for (const p of g.panels) {
          p.mesh.geometry.attributes.position.array.set(p.base);
          p.mesh.geometry.attributes.position.needsUpdate = true;
        }
        g.ripple = null;
        continue;
      }
      // Ripple back panel vertices outward along net normal
      const bp = g.panels[0];
      const pos = bp.mesh.geometry.attributes.position;
      const base = bp.base;
      for (let i = 0; i < pos.count; i++) {
        const lx = base[i * 3];
        const ly = base[i * 3 + 1];
        const d = Math.hypot(lx - r.hitZ, ly - (r.hitY - GOAL_H / 2));
        const wave = Math.sin(r.age * 16 - d * 1.4) * Math.exp(-d * 0.42);
        const bulge = Math.exp(-d * 0.55) * 0.58 * r.power * Math.exp(-r.age * 1.8);
        pos.setZ(i, base[i * 3 + 2] + (bulge + wave * 0.24 * r.power * decay) * (g.dir > 0 ? 1 : -1));
      }
      pos.needsUpdate = true;
    }

    // Spectator cheering bounce on goals (throttled ~15Hz for perf)
    crowdTimer += dt;
    if (crowdExcitement > 0.02 || crowdTimer > 0.14) {
      crowdTimer = 0;
      const amp = crowdExcitement > 0.02 ? 0.38 * crowdExcitement : 0.04;
      const spd = crowdExcitement > 0.02 ? 8.5 : 1.7;
      for (let i = 0; i < seats.length; i += (crowdExcitement > 0.02 ? 1 : 2)) {
        const s = seats[i];
        const bob = Math.abs(Math.sin(clock * spd + s.phase)) * amp;
        dummy.position.set(s.x, s.y + bob, s.z);
        dummy.scale.set(1, s.scaleY, 1);
        dummy.rotation.set(0, 0, 0);
        dummy.updateMatrix();
        crowd.setMatrixAt(i, dummy.matrix);
      }
      crowd.instanceMatrix.needsUpdate = true;
    }

    // Update turf spray particles
    let anyAlive = false;
    for (let i = 0; i < MAX_PARTS; i++) {
      const p = pPool[i];
      if (!p.alive) continue;
      p.life += dt;
      if (p.life >= p.maxLife || p.y < 0) {
        p.alive = false;
        dummy.position.set(0, -10, 0);
        dummy.scale.setScalar(0.001);
        dummy.updateMatrix();
        particles.setMatrixAt(i, dummy.matrix);
        anyAlive = true;
        continue;
      }
      p.vy -= 9.8 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      p.rot += 8 * dt;
      const sc = 1 - (p.life / p.maxLife) * 0.7;
      dummy.position.set(p.x, Math.max(0.02, p.y), p.z);
      dummy.rotation.set(p.rot, p.rot * 0.7, 0);
      dummy.scale.setScalar(sc);
      dummy.updateMatrix();
      particles.setMatrixAt(i, dummy.matrix);
      anyAlive = true;
    }
    if (anyAlive) particles.instanceMatrix.needsUpdate = true;
  }

  return {
    group,
    goals,
    triggerNetRipple,
    spawnTurfSpray,
    updateStadium,
    stats: { crowdCount: seats.length },
  };
}
