import * as THREE from 'three';

const SKIN_TONES = [
  '#f0c7a5', '#e4b28d', '#d59e77', '#c2835a', '#9c6644', '#6d442d', '#f4d3b8', '#d9a47b',
];

const HAIR_COLORS = ['#1b1614', '#2c221d', '#4a3525', '#111011', '#b58d52', '#3b2b20'];

function createKitTexture(opts) {
  const { primary, trim, secondary, isKeeper, isRef } = opts;
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = primary;
  ctx.fillRect(0, 0, 128, 128);
  for (let x = 0; x < 128; x += 10) {
    ctx.fillStyle = x % 20 === 0 ? 'rgba(255,255,255,0.045)' : 'rgba(0,0,0,0.055)';
    ctx.fillRect(x, 0, 5, 128);
  }
  ctx.fillStyle = trim;
  ctx.fillRect(0, 0, 128, 8);
  if (!isRef) {
    ctx.fillStyle = secondary;
    ctx.fillRect(0, 114, 128, 14);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBackNumberTexture(num, primary) {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 128, 128);
  ctx.font = 'bold 92px system-ui, Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(0,0,0,0.32)';
  ctx.fillText(String(num), 67, 69);
  ctx.fillStyle = (primary === '#eef2f6' || primary === '#e5b522') ? '#16294a' : '#f8fafc';
  ctx.fillText(String(num), 64, 65);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createContactShadowTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 8, 64, 64, 62);
  g.addColorStop(0, 'rgba(6, 12, 6, 0.56)');
  g.addColorStop(0.55, 'rgba(6, 12, 6, 0.25)');
  g.addColorStop(1, 'rgba(6, 12, 6, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

const sharedShadowTex = typeof document !== 'undefined' ? createContactShadowTexture() : null;

export function getKitPalette(side, isKeeper = false, isRef = false) {
  if (isRef) {
    return { primary: '#1e2228', trim: '#d8ff66', secondary: '#14171c', shorts: '#15181e', socks: '#191d24', boots: '#121212', accent: '#d8ff66' };
  }
  if (side === 0) {
    return isKeeper
      ? { primary: '#e5b522', trim: '#1d2228', secondary: '#b88c0f', shorts: '#1a1e24', socks: '#d8ab20', boots: '#f5f5f5', accent: '#222' }
      : { primary: '#c41e2e', trim: '#f2f5f8', secondary: '#8e1420', shorts: '#1b1e25', socks: '#c41e2e', boots: '#f4f6f8', accent: '#ff5252' };
  }
  return isKeeper
    ? { primary: '#6a30a8', trim: '#e8d9ff', secondary: '#4d1f80', shorts: '#1f162b', socks: '#6a30a8', boots: '#f0f0f0', accent: '#ffd54f' }
    : { primary: '#eef2f6', trim: '#1b52a8', secondary: '#cfd8e4', shorts: '#162b54', socks: '#e8edf2', boots: '#1b2028', accent: '#38a0ff' };
}

export function createHumanoidRig({ side = 0, num = 10, isKeeper = false, isRef = false, seed = num + side * 37 } = {}) {
  const pal = getKitPalette(side, isKeeper, isRef);
  const skinColor = SKIN_TONES[seed % SKIN_TONES.length];
  const hairColor = HAIR_COLORS[(seed * 3) % HAIR_COLORS.length];
  const hairStyle = seed % 6;

  const jerseyTex = typeof document !== 'undefined'
    ? createKitTexture({ primary: pal.primary, trim: pal.trim, secondary: pal.secondary, isKeeper, isRef })
    : null;
  const backNumTex = (typeof document !== 'undefined' && !isRef)
    ? createBackNumberTexture(num, pal.primary)
    : null;

  const skinMat = new THREE.MeshStandardMaterial({ color: skinColor, roughness: 0.72, metalness: 0.02 });
  const hairMat = new THREE.MeshStandardMaterial({ color: hairColor, roughness: 0.85, metalness: 0.02 });
  const jerseyMat = new THREE.MeshStandardMaterial({
    color: jerseyTex ? '#ffffff' : pal.primary,
    map: jerseyTex,
    roughness: 0.78,
    metalness: 0.04,
  });
  const sleeveMat = new THREE.MeshStandardMaterial({ color: pal.primary, roughness: 0.78, metalness: 0.04 });
  const trimMat = new THREE.MeshStandardMaterial({ color: pal.trim, roughness: 0.75 });
  const shortsMat = new THREE.MeshStandardMaterial({ color: pal.shorts, roughness: 0.82, metalness: 0.02 });
  const socksMat = new THREE.MeshStandardMaterial({ color: pal.socks, roughness: 0.84 });
  const bootMat = new THREE.MeshStandardMaterial({ color: pal.boots, roughness: 0.38, metalness: 0.16 });
  const bootAccentMat = new THREE.MeshStandardMaterial({ color: pal.accent, roughness: 0.45 });
  const gloveMat = new THREE.MeshStandardMaterial({ color: side === 0 ? '#f4f7f8' : '#d5f26b', roughness: 0.55 });

  // Exact 15+ articulated bone hierarchy (+Z forward inside local rig space)
  const root = new THREE.Group();

  // Contact shadow disc grounded under root
  const contactShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.18, 1.18),
    new THREE.MeshBasicMaterial({ map: sharedShadowTex, transparent: true, depthWrite: false }),
  );
  contactShadow.rotation.x = -Math.PI / 2;
  contactShadow.position.y = 0.018;
  root.add(contactShadow);

  const pelvis = new THREE.Group();
  pelvis.position.set(0, 0.96, 0);
  root.add(pelvis);

  // Athletic shorts hip block
  const hipMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.158, 0.19, 12), shortsMat);
  hipMesh.scale.set(1.12, 1, 0.78);
  hipMesh.position.y = -0.02;
  hipMesh.castShadow = true;
  pelvis.add(hipMesh);

  // Spine -> Chest -> Neck -> Head
  const spine = new THREE.Group();
  spine.position.set(0, 0.09, 0);
  pelvis.add(spine);

  const waistMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.162, 0.145, 0.21, 12), sleeveMat);
  waistMesh.scale.set(1.08, 1, 0.76);
  waistMesh.position.y = 0.1;
  waistMesh.castShadow = true;
  spine.add(waistMesh);

  const chest = new THREE.Group();
  chest.position.set(0, 0.2, 0);
  spine.add(chest);

  const torsoMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.195, 0.162, 0.31, 14), jerseyMat);
  torsoMesh.scale.set(1.15, 1, 0.78);
  torsoMesh.position.y = 0.15;
  torsoMesh.castShadow = true;
  chest.add(torsoMesh);

  // Crisp single back squad number decal (zero UV stretch or duplication!)
  if (backNumTex) {
    const numPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(0.27, 0.27),
      new THREE.MeshBasicMaterial({ map: backNumTex, transparent: true, depthWrite: false }),
    );
    numPlane.rotation.y = Math.PI;
    numPlane.position.set(0, 0.145, -0.168);
    chest.add(numPlane);

    // Subtle front club crest
    const crest = new THREE.Mesh(
      new THREE.CircleGeometry(0.032, 10),
      new THREE.MeshBasicMaterial({ color: isRef ? '#d8ff66' : pal.trim }),
    );
    crest.position.set(-0.085, 0.2, 0.155);
    chest.add(crest);
  }

  // Rounded athletic shoulder bar
  const shBar = new THREE.Mesh(new THREE.CapsuleGeometry(0.088, 0.28, 5, 10), sleeveMat);
  shBar.rotation.z = Math.PI / 2;
  shBar.position.y = 0.265;
  shBar.castShadow = true;
  chest.add(shBar);

  // Subtle collar ring
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.078, 0.016, 6, 12), trimMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 0.305;
  chest.add(collar);

  const neck = new THREE.Group();
  neck.position.set(0, 0.31, 0);
  chest.add(neck);
  const neckMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.06, 0.1, 8), skinMat);
  neckMesh.position.y = 0.05;
  neck.add(neckMesh);

  const head = new THREE.Group();
  head.position.set(0, 0.11, 0);
  neck.add(head);

  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.112, 14, 12), skinMat);
  skull.scale.set(0.92, 1.08, 1.0);
  skull.position.y = 0.088;
  skull.castShadow = true;
  head.add(skull);

  // Seamless procedural hairstyle variants for squad identity
  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(hairStyle === 2 ? 0.123 : 0.117, 14, 10, 0, Math.PI * 2, 0, hairStyle === 1 ? Math.PI * 0.52 : Math.PI * 0.64),
    hairMat,
  );
  hairCap.scale.set(0.95, 1.06, 1.04);
  hairCap.position.set(0, 0.095, -0.014);
  hairCap.rotation.x = -0.18;
  head.add(hairCap);
  if (hairStyle === 3) {
    const quiff = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), hairMat);
    quiff.scale.set(1.2, 0.55, 1.0);
    quiff.position.set(0, 0.195, 0.035);
    head.add(quiff);
  } else if (hairStyle === 5) {
    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.044, 8, 6), hairMat);
    bun.position.set(0, 0.14, -0.112);
    head.add(bun);
  }

  // Arms helper (smooth elbow joint spheres eliminate any detached forearm gap!)
  const makeArm = (sign) => {
    const shoulder = new THREE.Group();
    shoulder.position.set(sign * 0.235, 0.26, 0);
    chest.add(shoulder);

    const upperArm = new THREE.Group();
    shoulder.add(upperArm);

    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.057, 0.05, 0.17, 10), sleeveMat);
    sleeve.position.y = -0.085;
    sleeve.castShadow = true;
    upperArm.add(sleeve);

    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.026, 10), trimMat);
    cuff.position.y = -0.17;
    upperArm.add(cuff);

    const bicep = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.041, 0.13, 8), isKeeper ? sleeveMat : skinMat);
    bicep.position.y = -0.23;
    bicep.castShadow = true;
    upperArm.add(bicep);

    const elbow = new THREE.Group();
    elbow.position.set(0, -0.29, 0);
    upperArm.add(elbow);

    const elbowJoint = new THREE.Mesh(new THREE.SphereGeometry(0.041, 8, 6), isKeeper ? sleeveMat : skinMat);
    elbow.add(elbowJoint);

    const forearm = new THREE.Group();
    elbow.add(forearm);

    const foreMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.036, 0.21, 5, 8), isKeeper ? sleeveMat : skinMat);
    foreMesh.position.y = -0.115;
    foreMesh.castShadow = true;
    forearm.add(foreMesh);

    const hand = new THREE.Mesh(
      isKeeper ? new THREE.BoxGeometry(0.075, 0.11, 0.05) : new THREE.SphereGeometry(0.04, 8, 6),
      isKeeper ? gloveMat : skinMat,
    );
    hand.position.y = -0.255;
    forearm.add(hand);

    return { shoulder, upperArm, elbow, forearm };
  };
  const armL = makeArm(-1);
  const armR = makeArm(1);

  // Legs helper
  const makeLeg = (sign) => {
    const hip = new THREE.Group();
    hip.position.set(sign * 0.105, -0.05, 0);
    pelvis.add(hip);

    const thigh = new THREE.Group();
    hip.add(thigh);

    const shortsLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.078, 0.24, 10), shortsMat);
    shortsLeg.position.y = -0.12;
    shortsLeg.castShadow = true;
    thigh.add(shortsLeg);

    const upperLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.056, 0.21, 10), skinMat);
    upperLeg.position.y = -0.32;
    upperLeg.castShadow = true;
    thigh.add(upperLeg);

    const knee = new THREE.Group();
    knee.position.set(0, -0.43, 0);
    thigh.add(knee);

    const shin = new THREE.Group();
    knee.add(shin);

    const kneeCap = new THREE.Mesh(new THREE.SphereGeometry(0.054, 8, 6), skinMat);
    shin.add(kneeCap);

    const sock = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.044, 0.36, 10), socksMat);
    sock.position.y = -0.19;
    sock.castShadow = true;
    shin.add(sock);

    const sockBand = new THREE.Mesh(new THREE.CylinderGeometry(0.059, 0.059, 0.04, 10), trimMat);
    sockBand.position.y = -0.05;
    shin.add(sockBand);

    const ankle = new THREE.Group();
    ankle.position.set(0, -0.39, 0);
    shin.add(ankle);

    const foot = new THREE.Group();
    ankle.add(foot);

    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.092, 0.066, 0.235), bootMat);
    boot.position.set(0, -0.032, 0.06);
    boot.castShadow = true;
    foot.add(boot);

    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.098, 0.02, 0.12), bootAccentMat);
    stripe.position.set(0, -0.028, 0.065);
    foot.add(stripe);

    return { hip, thigh, knee, shin, ankle, foot };
  };
  const legL = makeLeg(-1);
  const legR = makeLeg(1);

  // Floating active/carrier inverted triangle indicator
  const indicator = new THREE.Mesh(
    new THREE.ConeGeometry(0.135, 0.22, 3),
    new THREE.MeshBasicMaterial({ color: side === 0 ? '#ef4444' : '#38bdf8' }),
  );
  indicator.rotation.x = Math.PI;
  indicator.position.set(0, 2.26, 0);
  indicator.visible = false;
  root.add(indicator);

  // Thin white rim outline behind indicator for crisp readability on dark/light turf
  const indEdge = new THREE.Mesh(
    new THREE.ConeGeometry(0.16, 0.255, 3),
    new THREE.MeshBasicMaterial({ color: '#ffffff', side: THREE.BackSide }),
  );
  indicator.add(indEdge);

  const bones = {
    root, pelvis, spine, chest, neck, head,
    shoulderL: armL.shoulder, upperArmL: armL.upperArm, elbowL: armL.elbow, forearmL: armL.forearm,
    shoulderR: armR.shoulder, upperArmR: armR.upperArm, elbowR: armR.elbow, forearmR: armR.forearm,
    hipL: legL.hip, thighL: legL.thigh, kneeL: legL.knee, shinL: legL.shin, ankleL: legL.ankle, footL: legL.foot,
    hipR: legR.hip, thighR: legR.thigh, kneeR: legR.knee, shinR: legR.shin, ankleR: legR.ankle, footR: legR.foot,
  };

  return { root, bones, contactShadow, indicator, meta: { side, num, isKeeper, isRef } };
}
