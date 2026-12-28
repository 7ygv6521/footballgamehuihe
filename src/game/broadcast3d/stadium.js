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

// Warm EA FC / FIFA natural olive-emerald broadcast grass with mowed stripes, fine grain & crisp lines
function makePitchTextures(maxAniso = 8) {
  const w = 2048;
  const h = 1024;
  const col = createCanvas(w, h);
  const ctx = col.getContext('2d');
  const rough = createCanvas(w, h);
  const rctx = rough.getContext('2d');

  ctx.fillStyle = '#334d21';
  ctx.fillRect(0, 0, w, h);
  rctx.fillStyle = '#c8c8c8';
  rctx.fillRect(0, 0, w, h);

  // 18 warm olive-green vertical mowed lawn stripes
  const stripes = 18;
  const sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    const light = i % 2 === 0;
    ctx.fillStyle = light ? '#517134' : '#43602a';
    ctx.fillRect(i * sw, 0, sw + 1, h);
    rctx.fillStyle = light ? '#b0b0b0' : '#d8d8d8';
    rctx.fillRect(i * sw, 0, sw + 1, h);
  }

  // Subtle cross-mow directional sheen bands
  for (let y = 0; y < h; y += 64) {
    ctx.fillStyle = (y / 64) % 2 === 0 ? 'rgba(220,240,170,0.022)' : 'rgba(15,30,10,0.024)';
    ctx.fillRect(0, y, w, 64);
  }

  // Multi-scale organic grass grain & micro blade noise
  let seed = 4219;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < 12000; i++) {
    const gx = rand() * w;
    const gy = rand() * h;
    const gw = 1 + rand() * 3.0;
    const gh = 1 + rand() * 2.2;
    ctx.fillStyle = rand() > 0.48 ? 'rgba(154,185,104,0.085)' : 'rgba(20,38,14,0.095)';
    ctx.fillRect(gx, gy, gw, gh);
  }
  for (let i = 0; i < 48; i++) {
    const px = rand() * w;
    const py = rand() * h;
    const pr = 45 + rand() * 130;
    const g = ctx.createRadialGradient(px, py, 0, px, py, pr);
    g.addColorStop(0, rand() > 0.45 ? 'rgba(24,42,16,0.065)' : 'rgba(148,178,100,0.055)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(px - pr, py - pr, pr * 2, pr * 2);
  }

  // Subtle natural pitch wear in goalmouths & penalty spots
  const wear = (cx, cy, rx, ry, alpha = 0.22) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(rx, ry);
    const g = ctx.createRadialGradient(0, 0, 0.1, 0, 0, 1);
    g.addColorStop(0, `rgba(104,96,62,${alpha})`);
    g.addColorStop(0.55, `rgba(82,88,52,${alpha * 0.42})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };
  wear(48, h / 2, 56, 92, 0.22);
  wear(w - 48, h / 2, 56, 92, 0.22);
  wear(w * (11 / PITCH_L), h / 2, 20, 20, 0.18);
  wear(w * (1 - 11 / PITCH_L), h / 2, 20, 20, 0.18);

  // Crisp refined off-white pitch lines
  const padX = 24;
  const padY = 20;
  const pw = w - padX * 2;
  const ph = h - padY * 2;
  const mr = m => (m / PITCH_L) * pw;

  ctx.strokeStyle = 'rgba(237, 240, 230, 0.88)';
  ctx.lineWidth = 3.4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  ctx.strokeRect(padX, padY, pw, ph);
  ctx.beginPath();
  ctx.moveTo(w / 2, padY);
  ctx.lineTo(w / 2, h - padY);
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(w / 2, h / 2, mr(9.15), (9.15 / PITCH_W) * ph, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = 'rgba(240,243,234,0.92)';
  ctx.beginPath();
  ctx.arc(w / 2, h / 2, 5, 0, Math.PI * 2);
  ctx.fill();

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
    ctx.arc(spotX, h / 2, 4.2, 0, Math.PI * 2);
    ctx.fill();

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

  const colorTex = new THREE.CanvasTexture(col);
  colorTex.colorSpace = THREE.SRGBColorSpace;
  colorTex.anisotropy = maxAniso;

  const roughTex = new THREE.CanvasTexture(rough);
  roughTex.anisotropy = maxAniso;

  const worldW = (w / pw) * PITCH_L;
  const worldH = (h / ph) * PITCH_W;
  return { colorTex, roughTex, worldW, worldH };
}

// High-density photorealistic terraced stadium crowd CanvasTexture (replaces chunky capsule pills!)
function makeCrowdTierTexture({ isAwayEnd = false, maxAniso = 8 } = {}) {
  const w = 2048;
  const h = 512;
  const c = createCanvas(w, h);
  const ctx = c.getContext('2d');

  // Deep concrete terrace base
  ctx.fillStyle = '#181c24';
  ctx.fillRect(0, 0, w, h);

  let seed = isAwayEnd ? 9137 : 3187;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const homeJerseys = [
    '#9c1c28', '#ba2634', '#7f1621', '#d8dbe0', '#c2c7d0', '#242934',
    '#2e3442', '#a82936', '#1c202a', '#444b5a', '#6b1822', '#e2e5ea',
  ];
  const awayJerseys = [
    '#e4e9f2', '#1d4da6', '#285dc2', '#182b52', '#cbd4e2', '#262d3c', '#35486e', '#f0f4f8',
  ];
  const skins = ['#eac2a0', '#d6a47d', '#bc825b', '#8d5b3c', '#f2d3b8', '#68422b'];
  const hairs = ['#181412', '#2d221b', '#4d3726', '#101012', '#a88753'];

  const rows = 16;
  const rowH = h / rows;
  const bays = 6;
  const bayW = w / bays;
  const aisleW = 34;

  // Draw concrete stairways first so spectators layer cleanly alongside them
  for (let b = 0; b <= bays; b++) {
    const ax = b * bayW;
    ctx.fillStyle = '#535b66';
    ctx.fillRect(ax - aisleW / 2, 0, aisleW, h);
    // Horizontal stair step shadows & subtle safety yellow tread edge
    for (let y = 0; y < h; y += 10) {
      ctx.fillStyle = 'rgba(18,22,28,0.45)';
      ctx.fillRect(ax - aisleW / 2, y, aisleW, 3);
      ctx.fillStyle = 'rgba(230,206,120,0.32)';
      ctx.fillRect(ax - aisleW / 2 + 2, y + 3, aisleW - 4, 1.5);
    }
    // Metallic handrail divider down center of aisle
    ctx.fillStyle = '#8b95a3';
    ctx.fillRect(ax - 1.5, 0, 3, h);
  }

  // Draw 16 packed stadium seating rows (thousands of crisp tiny human head+shoulder silhouettes!)
  for (let r = 0; r < rows; r++) {
    const yBase = r * rowH;
    // Ambient occlusion shadow under seat riser
    ctx.fillStyle = 'rgba(8, 10, 15, 0.72)';
    ctx.fillRect(0, yBase, w, 6);
    // Empty red/dark plastic stadium seats peeking occasionally
    for (let x = 6; x < w - 6; x += 11) {
      const modBay = x % bayW;
      if (modBay < aisleW * 0.62 || modBay > bayW - aisleW * 0.62) continue;

      // Occasional vomitory concourse tunnel opening in middle rows
      if (r >= 6 && r <= 9 && Math.abs(modBay - bayW / 2) < 28) {
        ctx.fillStyle = '#090c12';
        ctx.fillRect(x - 5, yBase, 11, rowH);
        continue;
      }

      if (rand() < 0.08) {
        ctx.fillStyle = isAwayEnd ? '#1e3254' : '#5e141c';
        ctx.fillRect(x - 3.5, yBase + 10, 7, 13);
        continue;
      }

      const pal = (isAwayEnd && x > w * 0.35) ? awayJerseys : homeJerseys;
      const shirt = pal[Math.floor(rand() * pal.length)];
      const skin = skins[Math.floor(rand() * skins.length)];
      const hair = hairs[Math.floor(rand() * hairs.length)];
      const jx = (rand() - 0.5) * 2.6;
      const jy = (rand() - 0.5) * 3.0;
      const sx = x + jx;
      const sy = yBase + 13 + jy;

      // Subtle depth dimming toward higher back rows (top of texture = higher row)
      const depthShade = 0.72 + (r / rows) * 0.28;

      // Rounded shoulders & torso silhouette
      ctx.fillStyle = shirt;
      ctx.beginPath();
      ctx.ellipse(sx, sy + 8, 4.9, 7.2, 0, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(sx - 4.8, sy + 7, 9.6, 11);

      // Shadow side on torso for 3D crowd depth
      ctx.fillStyle = `rgba(0,0,0,${(1 - depthShade) * 0.55 + 0.14})`;
      ctx.fillRect(sx - 4.8, sy + 7, 3.2, 11);

      // Tiny human head + hair cap
      ctx.fillStyle = skin;
      ctx.beginPath();
      ctx.arc(sx, sy + 1.2, 2.7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = hair;
      ctx.beginPath();
      ctx.arc(sx, sy + 0.3, 2.75, Math.PI, Math.PI * 2);
      ctx.fill();

      // Occasional scarf / flag accent
      if (rand() < 0.03) {
        ctx.fillStyle = isAwayEnd ? '#38bdf8' : '#f2f5f8';
        ctx.fillRect(sx - 6, sy - 4, 12, 3);
      }
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = maxAniso;
  return tex;
}

function makeNetTexture() {
  const c = createCanvas(128, 128);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 128, 128);
  ctx.strokeStyle = 'rgba(242, 246, 250, 0.88)';
  ctx.lineWidth = 4.6;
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
    { bg: '#0d2919', fg: '#d8f77d', sub: '#8ad89a', text: 'FJELLBREW', tag: '0.0% COLD' },
    { bg: '#111e38', fg: '#ffffff', sub: '#7cc6ff', text: 'ORVEXA', tag: 'NEXT MATCH' },
    { bg: '#2e0f17', fg: '#ffd984', sub: '#ff9080', text: '海港城主场', tag: 'EST. 1892' },
    { bg: '#0d2630', fg: '#86f2dc', sub: '#d8f9f0', text: 'ELORY', tag: 'ENERGY MOVES' },
    { bg: '#1f152f', fg: '#f4dcff', sub: '#c49cf0', text: 'MIRALTO', tag: 'NIGHT LEAGUE' },
    { bg: '#142a16', fg: '#ffe073', sub: '#bde580', text: '绿茵夜话', tag: 'LIVE 60FPS' },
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
    ctx.fillRect(x, 0, pw, 5);
    ctx.fillRect(x, 123, pw, 5);
    ctx.fillStyle = 'rgba(0,0,0,0.72)';
    ctx.fillRect(x, 0, 10, 128);
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.fillRect(x + 10, 0, 2, 128);
    ctx.textAlign = 'center';
    ctx.fillStyle = p.fg;
    ctx.font = 'bold 28px system-ui, Inter, sans-serif';
    ctx.fillText(p.text, x + pw / 2 + 3, 68, pw - 40);
    ctx.fillStyle = p.sub;
    ctx.font = 'bold 15px system-ui, Inter, sans-serif';
    ctx.fillText(p.tag, x + pw / 2 + 3, 98, pw - 40);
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
  ctx.fillStyle = '#141922';
  ctx.fillRect(0, 0, 1024, 64);
  ctx.fillStyle = '#a31f2e';
  ctx.fillRect(0, 52, 1024, 12);
  ctx.fillStyle = '#e5e9ed';
  ctx.font = 'bold 20px system-ui, Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('·   NORTHGATE PARK   ·   THE GATEWAY   ·   EST. 1892   ·   HOLD THE GATE   ·', 512, 37, 976);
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
  const dir = side === 0 ? -1 : 1;
  const goalLineX = dir * HALF_L;
  const postMat = new THREE.MeshStandardMaterial({ color: '#f4f7f9', roughness: 0.26, metalness: 0.2 });
  const stanchionMat = new THREE.MeshStandardMaterial({ color: '#cdd4dc', roughness: 0.44, metalness: 0.35 });

  const postGeo = new THREE.CylinderGeometry(0.068, 0.068, GOAL_H, 12);
  for (const sz of [-1, 1]) {
    const post = new THREE.Mesh(postGeo, postMat);
    post.position.set(goalLineX, GOAL_H / 2, sz * (GOAL_W / 2));
    post.castShadow = true;
    group.add(post);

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

  const backTex = netTex.clone(); backTex.needsUpdate = true; backTex.repeat.set(16, 6);
  const topTex = netTex.clone(); topTex.needsUpdate = true; topTex.repeat.set(16, 5);
  const sideTex = netTex.clone(); sideTex.needsUpdate = true; sideTex.repeat.set(5, 6);

  const mkNetMat = map => new THREE.MeshStandardMaterial({
    map, transparent: true, side: THREE.DoubleSide, roughness: 0.9, metalness: 0, depthWrite: false,
  });

  const backMesh = new THREE.Mesh(new THREE.PlaneGeometry(GOAL_W, GOAL_H, 16, 8), mkNetMat(backTex));
  backMesh.rotation.y = side === 0 ? Math.PI / 2 : -Math.PI / 2;
  backMesh.position.set(goalLineX + dir * GOAL_D, GOAL_H / 2, 0);
  group.add(backMesh);

  const topMesh = new THREE.Mesh(new THREE.PlaneGeometry(GOAL_D, GOAL_W, 6, 12), mkNetMat(topTex));
  topMesh.rotation.x = Math.PI / 2;
  topMesh.position.set(goalLineX + dir * (GOAL_D / 2), GOAL_H, 0);
  group.add(topMesh);

  const sideMeshL = new THREE.Mesh(new THREE.PlaneGeometry(GOAL_D, GOAL_H, 6, 8), mkNetMat(sideTex));
  sideMeshL.position.set(goalLineX + dir * (GOAL_D / 2), GOAL_H / 2, -GOAL_W / 2);
  group.add(sideMeshL);

  const sideMeshR = new THREE.Mesh(new THREE.PlaneGeometry(GOAL_D, GOAL_H, 6, 8), mkNetMat(sideTex));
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

  scene.background = new THREE.Color('#090f1b');
  scene.fog = new THREE.FogExp2('#0c1422', 0.0032);

  // 1. Surround turf apron
  const apron = new THREE.Mesh(
    new THREE.PlaneGeometry(160, 114),
    new THREE.MeshStandardMaterial({ color: '#2b431d', roughness: 0.94, metalness: 0 }),
  );
  apron.rotation.x = -Math.PI / 2;
  apron.position.y = -0.025;
  apron.receiveShadow = true;
  group.add(apron);

  // 2. Warm EA FC natural broadcast pitch
  const { colorTex, roughTex, worldW, worldH } = makePitchTextures(maxAniso);
  const pitch = new THREE.Mesh(
    new THREE.PlaneGeometry(worldW, worldH),
    new THREE.MeshStandardMaterial({
      map: colorTex,
      roughnessMap: roughTex,
      roughness: 0.85,
      metalness: 0.03,
    }),
  );
  pitch.rotation.x = -Math.PI / 2;
  pitch.receiveShadow = true;
  group.add(pitch);

  // Sponsor pitch mats outside goal lines
  const matLabels = [
    [-HALF_L - 2.4, -14, 'ORVEXA'],
    [-HALF_L - 2.4, 14, 'FJELLBREW'],
    [HALF_L + 2.4, -14, '海港城 FC'],
    [HALF_L + 2.4, 14, '绿茵夜话'],
  ];
  for (const [mx, mz, txt] of matLabels) {
    const mat = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 3.2),
      new THREE.MeshStandardMaterial({ map: makePitchMatTexture(txt), roughness: 0.84, metalness: 0.05 }),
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
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.03, 1.55, 6), poleMat);
      pole.position.set(sx * HALF_L, 0.775, sz * HALF_W);
      group.add(pole);
      const pennant = new THREE.Mesh(new THREE.PlaneGeometry(0.54, 0.35, 4, 1), flagMat);
      pennant.position.set(sx * HALF_L + 0.27, 1.38, sz * HALF_W);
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
    emissiveIntensity: 0.58,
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
        emissiveIntensity: 0.52,
        roughness: 0.35,
      }),
    );
    endBoard.position.set(side * (HALF_L + 4.9), 0.575, 0);
    group.add(endBoard);
  }

  // 6. Photorealistic High-Density Textured Multi-Tier Stadium Bowls (ZERO chunky capsule pills!)
  const fasciaTex = makeFasciaTexture();
  const fasciaMat = new THREE.MeshStandardMaterial({
    map: fasciaTex,
    emissive: new THREE.Color('#ffffff'),
    emissiveMap: fasciaTex,
    emissiveIntensity: 0.26,
    roughness: 0.65,
  });
  const concreteMat = new THREE.MeshStandardMaterial({ color: '#242a34', roughness: 0.92, metalness: 0.05 });
  const roofMat = new THREE.MeshStandardMaterial({ color: '#131821', roughness: 0.6, metalness: 0.4 });
  const lightBarMat = new THREE.MeshBasicMaterial({ color: '#eef5ff' });

  const crowdTexHome = makeCrowdTierTexture({ isAwayEnd: false, maxAniso });
  const crowdTexAway = makeCrowdTierTexture({ isAwayEnd: true, maxAniso });
  const crowdSlopes = [];

  const addTexturedStand = (len, depthOffset, rotY, isAwayEnd = false) => {
    const st = new THREE.Group();
    st.rotation.y = rotY;
    st.position.set(-Math.sin(rotY) * depthOffset, 0, -Math.cos(rotY) * depthOffset);

    // Low pitch-side concrete retaining wall & club fascia ribbon
    const wall = new THREE.Mesh(new THREE.BoxGeometry(len, 2.1, 0.9), concreteMat);
    wall.position.set(0, 1.05, 0);
    st.add(wall);

    const fas = new THREE.Mesh(new THREE.BoxGeometry(len, 1.0, 0.45), fasciaMat);
    fas.position.set(0, 2.2, 0.42);
    st.add(fas);

    // Lower terraced bowl slope (high-density photorealistic crowd texture!)
    const tex = (isAwayEnd ? crowdTexAway : crowdTexHome).clone();
    tex.needsUpdate = true;
    tex.repeat.set(Math.max(1.5, len / 42), 1);
    const crowdMat = new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.88,
      metalness: 0.04,
      emissive: new THREE.Color('#201c22'),
      emissiveMap: tex,
      emissiveIntensity: 0.24,
    });

    const slopeDepth = 14.5;
    const slopeHeight = 9.4;
    const slopeHyp = Math.hypot(slopeDepth, slopeHeight);
    const slopeGeo = new THREE.PlaneGeometry(len, slopeHyp, 24, 8);
    const slopeMesh = new THREE.Mesh(slopeGeo, crowdMat);
    // Tilt plane backward so bottom rests at z=-0.4, y=2.6 and top rises to z=-14.9, y=12.0
    slopeMesh.rotation.x = -Math.atan2(slopeDepth, slopeHeight);
    slopeMesh.position.set(0, 2.6 + slopeHeight / 2, -0.4 - slopeDepth / 2);
    st.add(slopeMesh);
    crowdSlopes.push({ mesh: slopeMesh, base: Float32Array.from(slopeGeo.attributes.position.array) });

    // Second fascia ribbon + Upper Tier bowl for authentic EA FC multi-deck stadium skyline
    const midFas = new THREE.Mesh(new THREE.BoxGeometry(len, 0.95, 0.6), fasciaMat);
    midFas.position.set(0, 12.25, -14.8);
    st.add(midFas);

    const upperDepth = 8.2;
    const upperHeight = 6.2;
    const upperHyp = Math.hypot(upperDepth, upperHeight);
    const upperTex = tex.clone();
    upperTex.needsUpdate = true;
    const upperMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(len, upperHyp, 16, 4),
      new THREE.MeshStandardMaterial({
        map: upperTex,
        roughness: 0.9,
        emissive: new THREE.Color('#181620'),
        emissiveMap: upperTex,
        emissiveIntensity: 0.18,
      }),
    );
    upperMesh.rotation.x = -Math.atan2(upperDepth, upperHeight);
    upperMesh.position.set(0, 12.7 + upperHeight / 2, -15.0 - upperDepth / 2);
    st.add(upperMesh);

    // Back dark facade + canopy overhang & floodlight strip
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(len + 4, 19.5, 1.2), concreteMat);
    backWall.position.set(0, 9.75, -23.6);
    st.add(backWall);

    const roof = new THREE.Mesh(new THREE.BoxGeometry(len + 6, 0.9, 19), roofMat);
    roof.position.set(0, 20.4, -14.2);
    st.add(roof);

    const bar = new THREE.Mesh(new THREE.BoxGeometry(len * 0.88, 0.42, 0.52), lightBarMat);
    bar.position.set(0, 19.8, -5.0);
    st.add(bar);

    group.add(st);
  };

  // Three straight main sides (far -Z, left -X, right +X) + 2 diagonal 45° far-corner infill bowls
  // (Broadcast camera +Z side remains 100% open & unobstructed!)
  addTexturedStand(126, HALF_W + 6.4, 0, false);
  addTexturedStand(86, HALF_L + 7.2, Math.PI / 2, false);
  addTexturedStand(86, HALF_L + 7.2, -Math.PI / 2, true);

  const addCornerInfill = (cx, cz, rotY, isAwayEnd = false) => {
    const st = new THREE.Group();
    st.rotation.y = rotY;
    st.position.set(cx, 0, cz);

    const len = 34;
    const wall = new THREE.Mesh(new THREE.BoxGeometry(len, 2.1, 0.9), concreteMat);
    wall.position.set(0, 1.05, 0);
    st.add(wall);

    const fas = new THREE.Mesh(new THREE.BoxGeometry(len, 1.0, 0.45), fasciaMat);
    fas.position.set(0, 2.2, 0.42);
    st.add(fas);

    const tex = (isAwayEnd ? crowdTexAway : crowdTexHome).clone();
    tex.needsUpdate = true;
    tex.repeat.set(1.1, 1);
    const crowdMat = new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.9,
      metalness: 0.04,
      emissive: new THREE.Color('#1d1a20'),
      emissiveMap: tex,
      emissiveIntensity: 0.22,
    });

    const slopeDepth = 15.0;
    const slopeHeight = 9.4;
    const slopeHyp = Math.hypot(slopeDepth, slopeHeight);
    const slopeMesh = new THREE.Mesh(new THREE.PlaneGeometry(len, slopeHyp, 8, 4), crowdMat);
    slopeMesh.rotation.x = -Math.atan2(slopeDepth, slopeHeight);
    slopeMesh.position.set(0, 2.6 + slopeHeight / 2, -0.4 - slopeDepth / 2);
    st.add(slopeMesh);

    const midFas = new THREE.Mesh(new THREE.BoxGeometry(len, 0.95, 0.6), fasciaMat);
    midFas.position.set(0, 12.25, -15.3);
    st.add(midFas);

    const upperDepth = 8.4;
    const upperHeight = 6.2;
    const upperHyp = Math.hypot(upperDepth, upperHeight);
    const upperMesh = new THREE.Mesh(new THREE.PlaneGeometry(len, upperHyp, 8, 4), crowdMat);
    upperMesh.rotation.x = -Math.atan2(upperDepth, upperHeight);
    upperMesh.position.set(0, 12.7 + upperHeight / 2, -15.5 - upperDepth / 2);
    st.add(upperMesh);

    const backWall = new THREE.Mesh(new THREE.BoxGeometry(len + 4, 19.5, 1.2), concreteMat);
    backWall.position.set(0, 9.75, -24.0);
    st.add(backWall);

    const roof = new THREE.Mesh(new THREE.BoxGeometry(len + 6, 0.9, 20), roofMat);
    roof.position.set(0, 20.4, -14.2);
    st.add(roof);

    group.add(st);
  };
  addCornerInfill(-(HALF_L + 6.8), -(HALF_W + 6.0), Math.PI / 4, false);
  addCornerInfill(HALF_L + 6.8, -(HALF_W + 6.0), -Math.PI / 4, true);

  // 7. Subtle Stadium Camera-Flash Sparkles on Goals!
  const FLASH_COUNT = isMobile ? 28 : 64;
  const flashPos = new Float32Array(FLASH_COUNT * 3);
  let fSeed = 5511;
  const fRand = () => {
    fSeed = (fSeed * 1664525 + 1013904223) >>> 0;
    return fSeed / 4294967296;
  };
  for (let i = 0; i < FLASH_COUNT; i++) {
    if (i < FLASH_COUNT * 0.6) {
      flashPos[i * 3] = (fRand() - 0.5) * 116;
      flashPos[i * 3 + 1] = 3.5 + fRand() * 14.0;
      flashPos[i * 3 + 2] = -HALF_W - 8.5 - fRand() * 12;
    } else {
      const side = i % 2 === 0 ? 1 : -1;
      flashPos[i * 3] = side * (HALF_L + 9.0 + fRand() * 11);
      flashPos[i * 3 + 1] = 3.5 + fRand() * 14.0;
      flashPos[i * 3 + 2] = (fRand() - 0.5) * 76;
    }
  }
  const flashGeo = new THREE.BufferGeometry();
  flashGeo.setAttribute('position', new THREE.BufferAttribute(flashPos, 3));
  const flashMat = new THREE.PointsMaterial({
    color: '#fffef2',
    size: 0.72,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const cameraFlashes = new THREE.Points(flashGeo, flashMat);
  group.add(cameraFlashes);

  // Subtle corner floodlight haze shafts
  const shaftGeo = new THREE.ConeGeometry(16, 48, 12, 1, true);
  const shaftMat = new THREE.MeshBasicMaterial({
    color: '#d4e4ff',
    transparent: true,
    opacity: 0.028,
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

  // 8. Warm Floodlit Broadcast Lighting Rig
  const hemi = new THREE.HemisphereLight('#cfe0ff', '#384f26', 0.92);
  group.add(hemi);

  const mainLight = new THREE.DirectionalLight('#fff6e8', 2.32);
  mainLight.position.set(22, 46, 38);
  mainLight.castShadow = true;
  const shadowSize = isMobile ? 1024 : 2048;
  mainLight.shadow.mapSize.set(shadowSize, shadowSize);
  mainLight.shadow.camera.near = 10;
  mainLight.shadow.camera.far = 140;
  const frustum = 36;
  mainLight.shadow.camera.left = -frustum;
  mainLight.shadow.camera.right = frustum;
  mainLight.shadow.camera.top = frustum;
  mainLight.shadow.camera.bottom = -frustum;
  mainLight.shadow.bias = -0.00035;
  mainLight.shadow.normalBias = 0.032;
  group.add(mainLight);
  group.add(mainLight.target);

  const rimLight = new THREE.DirectionalLight('#a8ccff', 0.92);
  rimLight.position.set(-35, 28, -42);
  group.add(rimLight);

  const fillLight = new THREE.DirectionalLight('#edf4ff', 0.44);
  fillLight.position.set(0, 18, 45);
  group.add(fillLight);

  // 9. Turf & dirt spray particles (slide tackles & heavy shots)
  const MAX_PARTS = 96;
  const partGeo = new THREE.BoxGeometry(0.11, 0.055, 0.13);
  const partMat = new THREE.MeshStandardMaterial({ color: '#4d6f31', roughness: 0.95 });
  const particles = new THREE.InstancedMesh(partGeo, partMat, MAX_PARTS);
  particles.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const pPool = Array.from({ length: MAX_PARTS }, () => ({
    alive: false, x: 0, y: -10, z: 0, vx: 0, vy: 0, vz: 0, life: 0, maxLife: 0.7, rot: 0,
  }));
  const dummy = new THREE.Object3D();
  const tmpColor = new THREE.Color();
  let pCursor = 0;
  for (let i = 0; i < MAX_PARTS; i++) {
    dummy.position.set(0, -10, 0);
    dummy.scale.setScalar(0.001);
    dummy.updateMatrix();
    particles.setMatrixAt(i, dummy.matrix);
    particles.setColorAt(i, tmpColor.set(i % 3 === 0 ? '#5c4b31' : '#4d732f'));
  }
  particles.instanceMatrix.needsUpdate = true;
  if (particles.instanceColor) particles.instanceColor.needsUpdate = true;
  group.add(particles);

  let pSeed = 1337;
  const pRand = () => {
    pSeed = (pSeed * 1664525 + 1013904223) >>> 0;
    return pSeed / 4294967296;
  };

  function spawnTurfSpray(x, z, vx = 0, vz = 0, count = 18) {
    for (let i = 0; i < count; i++) {
      const p = pPool[pCursor];
      pCursor = (pCursor + 1) % MAX_PARTS;
      p.alive = true;
      p.x = x + (pRand() - 0.5) * 0.55;
      p.y = 0.08;
      p.z = z + (pRand() - 0.5) * 0.55;
      p.vx = vx * (0.25 + pRand() * 0.5) + (pRand() - 0.5) * 3.0;
      p.vy = 1.5 + pRand() * 2.6;
      p.vz = vz * (0.25 + pRand() * 0.5) + (pRand() - 0.5) * 3.0;
      p.life = 0;
      p.maxLife = 0.45 + pRand() * 0.38;
      p.rot = pRand() * Math.PI;
    }
  }

  function triggerNetRipple(goalSide, hitZ = 0, hitY = 1.2, power = 1.0) {
    const g = goals[goalSide];
    if (!g) return;
    g.ripple = { age: 0, dur: 1.5, hitZ, hitY, power: Math.max(0.5, Math.min(1.6, power)) };
  }

  function updateStadium(dt, clock, focusPos, crowdExcitement = 0) {
    const fx = Math.max(-28, Math.min(28, focusPos?.x || 0));
    const fz = Math.max(-18, Math.min(18, focusPos?.z || 0));
    mainLight.position.set(fx + 18, 46, fz + 36);
    mainLight.target.position.set(fx, 0, fz);
    mainLight.target.updateMatrixWorld();

    ledTex.offset.x = (clock * 0.018) % 1;

    // Corner flags wave smoothly
    for (const f of flagMeshes) {
      const pos = f.geometry.attributes.position;
      const base = f.userData.base;
      const ph = f.userData.phase;
      for (let i = 0; i < pos.count; i++) {
        const bx = base[i * 3];
        const by = base[i * 3 + 1];
        const dist = (bx + 0.27) / 0.54;
        pos.setXYZ(i, bx, by, Math.sin(clock * 6.5 - dist * 4 + ph) * 0.07 * dist);
      }
      pos.needsUpdate = true;
    }

    // Crowd celebration ripple + camera flash sparkles on goals
    flashMat.opacity = crowdExcitement > 0.05 ? crowdExcitement * (0.4 + 0.6 * Math.abs(Math.sin(clock * 23))) : 0;
    if (crowdExcitement > 0.02) {
      for (const s of crowdSlopes) {
        const pos = s.mesh.geometry.attributes.position;
        const base = s.base;
        for (let i = 0; i < pos.count; i++) {
          const bx = base[i * 3];
          const by = base[i * 3 + 1];
          const wave = Math.sin(clock * 11 + bx * 0.35 + by * 0.6) * 0.16 * crowdExcitement;
          pos.setZ(i, base[i * 3 + 2] + wave);
        }
        pos.needsUpdate = true;
      }
    }

    // Rippling deformable goal nets
    for (const g of goals) {
      if (!g.ripple) continue;
      g.ripple.age += dt;
      const r = g.ripple;
      const decay = Math.exp(-r.age * 2.5);
      if (r.age >= r.dur) {
        for (const p of g.panels) {
          p.mesh.geometry.attributes.position.array.set(p.base);
          p.mesh.geometry.attributes.position.needsUpdate = true;
        }
        g.ripple = null;
        continue;
      }
      const bp = g.panels[0];
      const pos = bp.mesh.geometry.attributes.position;
      const base = bp.base;
      for (let i = 0; i < pos.count; i++) {
        const lx = base[i * 3];
        const ly = base[i * 3 + 1];
        const d = Math.hypot(lx - r.hitZ, ly - (r.hitY - GOAL_H / 2));
        const wave = Math.sin(r.age * 16 - d * 1.4) * Math.exp(-d * 0.42);
        const bulge = Math.exp(-d * 0.55) * 0.6 * r.power * Math.exp(-r.age * 1.7);
        pos.setZ(i, base[i * 3 + 2] - (bulge + wave * 0.25 * r.power * decay));
      }
      pos.needsUpdate = true;
    }

    // Turf spray particle physics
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
    stats: { standTiers: 6, crowdMode: 'high-density-textured' },
  };
}
