// src/game/presentation/keeper-arms.js
var upper = 0.84;
var lower = 0.86;
var mix = (a, b, t) => a + (b - a) * t;
function fromShoulder(p, r2, theta, side, x, y) {
  const dx = (side * 0.66 + x) * r2, dy = (-1.68 + y) * r2;
  return { x: p.x + dx * Math.cos(theta) - dy * Math.sin(theta), y: p.y + dx * Math.sin(theta) + dy * Math.cos(theta) };
}
function keeperArms(p, r2, theta, mode, motion) {
  const target = motion?.target, reach = Math.max(0, Math.min(1, motion?.reach || 0));
  const lead = motion?.lead === -1 || motion?.lead === 1 ? motion.lead : target?.x < p.x ? -1 : 1;
  const single = mode === "punch" || mode === "fist";
  return [-1, 1].map((side) => {
    const shoulder = fromShoulder(p, r2, theta, side, 0, 0);
    const folded = mode === "fist";
    const rest = fromShoulder(p, r2, theta, side, side * (folded ? 0.3 : 1.05), folded ? 0.7 : 0.24);
    const active = !!target && (mode === "save" || mode === "hold" || single && side === lead);
    const line = active ? Math.hypot(target.x - shoulder.x, target.y - shoulder.y) || 1 : 1;
    const tx = active ? target.x + (single ? (shoulder.x - target.x) / line * 0.61 : side * 0.68) * r2 : rest.x;
    const ty = active ? target.y + (single ? (shoulder.y - target.y) / line * 0.61 * r2 : 0) : rest.y;
    const dx = mix(rest.x, tx, reach) - shoulder.x, dy = mix(rest.y, ty, reach) - shoulder.y;
    const distance = Math.hypot(dx, dy), ux = distance ? dx / distance : side, uy = distance ? dy / distance : 0;
    const d = Math.max(0.12, Math.min(upper + lower - 0.01, distance / r2));
    const along = (upper * upper - lower * lower + d * d) / (2 * d), bend = Math.sqrt(Math.max(0, upper * upper - along * along));
    const elbow = { x: shoulder.x + r2 * (ux * along - side * uy * bend), y: shoulder.y + r2 * (uy * along + side * ux * bend) };
    return { shoulder, elbow, closed: mode === "fist" && side === lead, hand: { x: shoulder.x + ux * d * r2, y: shoulder.y + uy * d * r2 } };
  });
}
function drawKeeperArms(ctx2, p, r2, theta, color, mode, motion, skin) {
  const arms = keeperArms(p, r2, theta, mode, motion);
  ctx2.save();
  ctx2.strokeStyle = color;
  ctx2.lineWidth = r2 * 0.43;
  ctx2.lineCap = "round";
  ctx2.lineJoin = "round";
  for (const { shoulder, elbow, hand } of arms) {
    ctx2.beginPath();
    ctx2.moveTo(shoulder.x, shoulder.y);
    ctx2.lineTo(elbow.x, elbow.y);
    ctx2.lineTo(hand.x, hand.y);
    ctx2.stroke();
    ctx2.fillStyle = skin;
    ctx2.beginPath();
    ctx2.arc(hand.x, hand.y, r2 * 0.27, 0, Math.PI * 2);
    ctx2.fill();
  }
  ctx2.restore();
  return arms;
}

// src/game/motion-directions.js
var finite = (n, f = 0) => Number.isFinite(n) ? n : f;
var clamp = (n, a = 0, b = 1) => Math.max(a, Math.min(b, finite(n)));
var DIRECTIONS_8 = Object.freeze([
  { id: "E", label: "\u53F3", x: 1, y: 0 },
  { id: "SE", label: "\u53F3\u4E0B", x: Math.SQRT1_2, y: Math.SQRT1_2 },
  { id: "S", label: "\u4E0B", x: 0, y: 1 },
  { id: "SW", label: "\u5DE6\u4E0B", x: -Math.SQRT1_2, y: Math.SQRT1_2 },
  { id: "W", label: "\u5DE6", x: -1, y: 0 },
  { id: "NW", label: "\u5DE6\u4E0A", x: -Math.SQRT1_2, y: -Math.SQRT1_2 },
  { id: "N", label: "\u4E0A", x: 0, y: -1 },
  { id: "NE", label: "\u53F3\u4E0A", x: Math.SQRT1_2, y: -Math.SQRT1_2 }
].map(Object.freeze));
function normalizeDirection(v, fallback = { x: 1, y: 0 }) {
  const x = finite(v?.x), y = finite(v?.y), len = Math.hypot(x, y);
  if (len > 1e-9) return { x: x / len, y: y / len };
  const fx = finite(fallback?.x, 1), fy = finite(fallback?.y), fl = Math.hypot(fx, fy) || 1;
  return { x: fx / fl, y: fy / fl };
}
function orientFootballPose(basePose, screenDirection, { slide = false, radius = 14, q = 0 } = {}) {
  const d = normalizeDirection(screenDirection), side = { x: -d.y, y: d.x }, r2 = Math.max(0.01, finite(radius, 14));
  const forward = finite(basePose?.shift), lateral = finite(basePose?.sway);
  const pose = { ...basePose, shift: 0, sway: 0, lag: finite(basePose?.lag) * d.x, lean: finite(basePose?.lean) * d.x };
  const slideWeight = slide ? clamp(finite(basePose?.slideFoot, Math.sin(clamp(q) * Math.PI))) : 0;
  if (slide) {
    pose.lean = 0;
    pose.lift = 0;
    pose.squash = [1, 1];
  }
  return { pose, rendererFacing: 1, direction: d, sideDirection: side, slideWeight, groundOffset: { x: r2 * (forward * d.x + lateral * side.x), y: r2 * (forward * d.y + lateral * side.y) } };
}
function directionalFootballAnchors(root, radius, oriented) {
  const r2 = Math.max(0.01, finite(radius, 14)), d = oriented.direction, side = oriented.sideDirection, w = oriented.slideWeight || 0, p = oriented.pose;
  const shift = oriented.groundOffset;
  const center = { x: finite(root?.x) + shift.x - d.x * r2 * 1 * w, y: finite(root?.y) + shift.y - d.y * r2 * 1 * w };
  const pivot = { x: center.x, y: center.y - r2 * 0.75 - finite(p.lift) * r2 };
  const theta = finite(p.lean) * Math.PI / 180, sy = p.squash?.[1] || 1;
  const head = { x: pivot.x + Math.sin(theta) * r2 * 2.65 * sy + finite(p.lag) * r2, y: pivot.y - Math.cos(theta) * r2 * 2.65 * sy };
  const footToe = { x: finite(root?.x) + shift.x + d.x * r2 * (0.3 + 1.6 * w) + side.x * r2 * finite(p.shoeSide), y: finite(root?.y) + shift.y + d.y * r2 * (0.3 + 1.6 * w) + side.y * r2 * finite(p.shoeSide) };
  const shoe = { x: footToe.x - d.x * r2 * 0.24, y: footToe.y - d.y * r2 * 0.24 };
  return { pivot, head, footToe, shoe, headRadius: r2 * 0.6, torsoHeight: r2 * 2.25 * sy, shoeAlpha: Math.max(w, finite(p.shoeAlpha)), direction: d };
}

// src/game/presentation/figure.js
var PORTRAIT_CELL = 128;
var portraits = typeof Image === "undefined" ? [] : [new Image(), new Image()];
if (typeof document !== "undefined") portraits.forEach((portrait, side) => {
  portrait.src = new URL(`../game-v5-59/assets/portrait-team-${side}.webp`, document.baseURI).href;
});
var colorFor = (side, keeper) => side === 0 ? keeper ? "#f5c518" : "#1e6fff" : keeper ? "#7dff6a" : "#e53935";
var skinTones = [
  ["#8e5537", "#f8c089", "#7d4d32", "#f8be8b", "#cf8852", "#e39d61", "#facea3", "#eeab73", "#ab643a", "#fcbf8f", "#ea9c5d", "#f6c092", "#d6985d", "#b87646", "#fcbd8a", "#f6b276"],
  ["#d2935d", "#f8bf8c", "#e49d61", "#c18253", "#704735", "#fbd0ad", "#985b38", "#f9c399", "#fbbe86", "#fbc5a0", "#f8c094", "#e3a06b", "#f9b37c", "#f8c6a2", "#cd804b", "#fbc396"]
];
var footballSkinTone = (side, num) => skinTones[side]?.[num - 1] || "#d4a17c";
function drawHead(ctx2, shoulder, r2, mirror, side, num, bodyAngle, headDiameterR, headAnchor, headAngleDegrees, headSample, headSeatR, headSideR, scan, measureTop) {
  const previewSample = headSample || (typeof globalThis.__footballPortraitSample === "function" ? globalThis.__footballPortraitSample(side, num) : null);
  const bodyDegrees = bodyAngle * 180 / Math.PI;
  const fallbackAngle = previewSample?.normalized ? Math.max(-42, Math.min(42, bodyDegrees * 0.6)) : Math.max(-8, Math.min(8, bodyDegrees * 0.25));
  const headAngle = (Number.isFinite(headAngleDegrees) ? headAngleDegrees : fallbackAngle) * Math.PI / 180;
  const seatR = Number.isFinite(headSeatR) ? headSeatR : previewSample?.normalized && Number.isFinite(globalThis.__footballPortraitSeatR) ? globalThis.__footballPortraitSeatR : 0;
  const sideR = Number.isFinite(headSideR) ? headSideR : previewSample?.normalized && Number.isFinite(globalThis.__footballPortraitSideR) ? globalThis.__footballPortraitSideR : 0;
  const facing = mirror ? -1 : 1;
  const seated = {
    x: shoulder.x + (-Math.sin(bodyAngle) * seatR + Math.cos(bodyAngle) * facing * sideR) * r2,
    y: shoulder.y + (Math.cos(bodyAngle) * seatR + Math.sin(bodyAngle) * facing * sideR) * r2
  };
  ctx2.save();
  ctx2.translate(seated.x, seated.y);
  ctx2.rotate(headAngle - facing * scan * 12 * Math.PI / 180);
  ctx2.scale(facing * (1 - 0.07 * scan), 1);
  const size = headDiameterR * r2;
  const anchorX = headAnchor ? headAnchor[0] / PORTRAIT_CELL : 0.33;
  const anchorY = headAnchor ? headAnchor[1] / PORTRAIT_CELL : 0.8;
  const portrait = portraits[side], index = Number(num) - 1;
  const measure = (left, top, width, height) => {
    if (!measureTop) return;
    const m = ctx2.getTransform();
    measureTop(m.f + Math.min(m.b * left, m.b * (left + width)) + Math.min(m.d * top, m.d * (top + height)));
  };
  if (previewSample?.image?.complete && previewSample.image.naturalWidth) {
    const { image, sx, sy = 0, sw, sh = sw } = previewSample;
    if (previewSample.normalized) {
      const fittedSize = size * (Number.isFinite(previewSample.fitScale) ? previewSample.fitScale : 1);
      const height = fittedSize * sh / sw;
      measure(-previewSample.anchorX * fittedSize, -previewSample.anchorY * height, fittedSize, height);
      ctx2.drawImage(image, sx, sy, sw, sh, -previewSample.anchorX * fittedSize, -previewSample.anchorY * height, fittedSize, height);
    } else {
      measure(-anchorX * size, -anchorY * size, size, size);
      ctx2.drawImage(image, sx, sy, sw, sh, -anchorX * size, -anchorY * size, size, size);
    }
  } else if (portrait?.complete && portrait.naturalWidth && Number.isInteger(index) && index >= 0 && index < 16) {
    measure(-anchorX * size, -anchorY * size, size, size);
    ctx2.drawImage(portrait, index % 4 * PORTRAIT_CELL, Math.floor(index / 4) * PORTRAIT_CELL, PORTRAIT_CELL, PORTRAIT_CELL, -anchorX * size, -anchorY * size, size, size);
  } else {
    measure(-0.34 * size, -0.8 * size, 0.92 * size, 0.92 * size);
    ctx2.fillStyle = footballSkinTone(side, num);
    ctx2.beginPath();
    ctx2.arc(0.12 * size, -0.34 * size, 0.46 * size, 0, Math.PI * 2);
    ctx2.fill();
  }
  ctx2.restore();
}
function prepareFootballFigure(root, radius, rawPose, screenDirection, { slide = false, q = 0 } = {}) {
  const oriented = orientFootballPose(rawPose, screenDirection, { slide, radius, q });
  return { oriented, anchors: directionalFootballAnchors(root, radius, oriented) };
}
function drawFootballFigure(ctx2, { radius, figure, side, num, goalkeeper = false, offset = { x: 0, y: 0 }, keeperHands = "open", keeperMotion = null, headDiameterR = 4.5, headAnchor = null, headAngleDegrees = null, headSample = null, headSeatR = null, headSideR = null, controlScan = 0, measureHeadTop = null }) {
  const r2 = radius, { oriented, anchors: a } = figure, pose = oriented.pose, d = oriented.direction, color = colorFor(side, goalkeeper), skin = footballSkinTone(side, num);
  const pivot = { x: a.pivot.x + (offset.x || 0), y: a.pivot.y + (offset.y || 0) };
  const theta = (oriented.slideWeight > 0.04 ? Math.sign(d.x || 1) * Math.min(76, oriented.slideWeight * 76) : pose.lean) * Math.PI / 180;
  const face = Number.isFinite(pose.bodyFaceX) && Math.abs(pose.bodyFaceX) > 0.08 ? Math.sign(pose.bodyFaceX) : d.x < 0 ? -1 : 1;
  let arms;
  if (goalkeeper) {
    arms = drawKeeperArms(ctx2, pivot, r2, theta, color, keeperHands, keeperMotion, skin);
    keeperMotion?.measure?.(arms);
  }
  ctx2.save();
  ctx2.translate(pivot.x, pivot.y);
  ctx2.rotate(theta);
  ctx2.fillStyle = color;
  ctx2.beginPath();
  ctx2.moveTo(-0.42 * r2, -2.48 * r2);
  ctx2.quadraticCurveTo(-0.95 * r2, -2.42 * r2, -1.12 * r2, -1.78 * r2);
  ctx2.lineTo(-0.75 * r2, -1.25 * r2);
  ctx2.lineTo(0.75 * r2, -1.25 * r2);
  ctx2.lineTo(1.12 * r2, -1.78 * r2);
  ctx2.quadraticCurveTo(0.95 * r2, -2.42 * r2, 0.42 * r2, -2.48 * r2);
  ctx2.closePath();
  ctx2.fill();
  ctx2.restore();
  ctx2.save();
  ctx2.translate(pivot.x, pivot.y);
  ctx2.rotate(theta);
  ctx2.fillStyle = color;
  ctx2.fillRect(-0.75 * r2, -2.04 * r2, 1.5 * r2, 2.04 * r2);
  ctx2.fillStyle = "rgba(0,0,0,.16)";
  ctx2.fillRect(face < 0 ? -0.75 * r2 : 0.59 * r2, -2.04 * r2, 0.16 * r2, 2.04 * r2);
  ctx2.fillStyle = "#fff";
  ctx2.textAlign = "center";
  ctx2.font = `bold ${1.1 * r2}px system-ui`;
  ctx2.fillText(String(num), 0, -0.73 * r2);
  ctx2.restore();
  const shoulder = { x: pivot.x + Math.sin(theta) * 2.32 * r2, y: pivot.y - Math.cos(theta) * 2.32 * r2 };
  drawHead(ctx2, shoulder, r2, face < 0, side, num, theta, headDiameterR, headAnchor, headAngleDegrees, headSample, headSeatR, headSideR, controlScan, measureHeadTop);
  if (arms && keeperHands !== "open") {
    ctx2.save();
    ctx2.fillStyle = skin;
    for (const { hand, elbow, closed } of arms) {
      ctx2.save();
      ctx2.translate(hand.x, hand.y);
      if (closed) {
        ctx2.rotate(Math.atan2(hand.y - elbow.y, hand.x - elbow.x));
        ctx2.strokeStyle = "#653f29";
        ctx2.lineWidth = 0.08 * r2;
        ctx2.beginPath();
        ctx2.roundRect(-0.33 * r2, -0.29 * r2, 0.71 * r2, 0.58 * r2, 0.16 * r2);
        ctx2.fill();
        ctx2.stroke();
        ctx2.beginPath();
        ctx2.moveTo(-0.17 * r2, 0.12 * r2);
        ctx2.lineTo(0.08 * r2, 0.06 * r2);
        ctx2.stroke();
      } else {
        ctx2.beginPath();
        ctx2.arc(0, 0, r2 * 0.27, 0, Math.PI * 2);
        ctx2.fill();
      }
      ctx2.restore();
    }
    ctx2.restore();
  }
  return a;
}

// src/game/data/portrait-samples.json
var portrait_samples_default = {
  teams: [
    [
      {
        source: "head-team-0.webp",
        sx: 32,
        sy: 21,
        sw: 254,
        sh: 302,
        anchorX: 0.6181,
        anchorY: 0.9768,
        fitScale: 0.8485
      },
      {
        source: "head-angle-samples.webp",
        sx: 725,
        sy: 22,
        sw: 723,
        sh: 679,
        anchorX: 0.61,
        anchorY: 0.9897,
        fitScale: 1
      },
      {
        source: "head-team-0.webp",
        sx: 600,
        sy: 25,
        sw: 289,
        sh: 300,
        anchorX: 0.699,
        anchorY: 0.9767,
        fitScale: 0.9754
      },
      {
        source: "head-team-0.webp",
        sx: 889,
        sy: 16,
        sw: 341,
        sh: 309,
        anchorX: 0.6364,
        anchorY: 0.9773,
        fitScale: 1
      },
      {
        source: "head-team-0.webp",
        sx: 22,
        sy: 323,
        sw: 269,
        sh: 322,
        anchorX: 0.6208,
        anchorY: 0.9783,
        fitScale: 0.8633
      },
      {
        source: "head-team-0.webp",
        sx: 291,
        sy: 323,
        sw: 313,
        sh: 319,
        anchorX: 0.647,
        anchorY: 0.9781,
        fitScale: 0.9884
      },
      {
        source: "head-angle-samples.webp",
        sx: 37,
        sy: 18,
        sw: 683,
        sh: 679,
        anchorX: 0.6098,
        anchorY: 0.9897,
        fitScale: 1
      },
      {
        source: "head-angle-samples.webp",
        sx: 1449,
        sy: 21,
        sw: 705,
        sh: 683,
        anchorX: 0.5809,
        anchorY: 0.9898,
        fitScale: 1
      },
      {
        source: "head-team-0.webp",
        sx: 31,
        sy: 645,
        sw: 245,
        sh: 304,
        anchorX: 0.6429,
        anchorY: 0.977,
        fitScale: 0.821
      },
      {
        source: "head-team-0.webp",
        sx: 276,
        sy: 642,
        sw: 318,
        sh: 309,
        anchorX: 0.6557,
        anchorY: 0.9773,
        fitScale: 1
      },
      {
        source: "head-team-0.webp",
        sx: 594,
        sy: 647,
        sw: 312,
        sh: 304,
        anchorX: 0.6186,
        anchorY: 0.977,
        fitScale: 1
      },
      {
        source: "head-team-0.webp",
        sx: 906,
        sy: 653,
        sw: 320,
        sh: 299,
        anchorX: 0.6141,
        anchorY: 0.9766,
        fitScale: 1
      },
      {
        source: "head-team-0.webp",
        sx: 31,
        sy: 949,
        sw: 244,
        sh: 298,
        anchorX: 0.6455,
        anchorY: 0.9765,
        fitScale: 0.8332
      },
      {
        source: "head-team-0.webp",
        sx: 275,
        sy: 951,
        sw: 331,
        sh: 300,
        anchorX: 0.648,
        anchorY: 0.9767,
        fitScale: 1
      },
      {
        source: "head-team-0.webp",
        sx: 606,
        sy: 951,
        sw: 283,
        sh: 297,
        anchorX: 0.6943,
        anchorY: 0.9764,
        fitScale: 0.9823
      },
      {
        source: "head-team-0.webp",
        sx: 941,
        sy: 952,
        sw: 285,
        sh: 299,
        anchorX: 0.6035,
        anchorY: 0.9766,
        fitScale: 0.9467
      }
    ],
    [
      {
        source: "head-team-1.webp",
        sx: 0,
        sy: 14,
        sw: 312,
        sh: 301,
        anchorX: 0.6699,
        anchorY: 0.9767,
        fitScale: 1
      },
      {
        source: "head-team-1.webp",
        sx: 312,
        sy: 18,
        sw: 328,
        sh: 297,
        anchorX: 0.5274,
        anchorY: 0.9764,
        fitScale: 1
      },
      {
        source: "head-team-1.webp",
        sx: 640,
        sy: 23,
        sw: 287,
        sh: 293,
        anchorX: 0.6551,
        anchorY: 0.9761,
        fitScale: 0.996
      },
      {
        source: "head-team-1.webp",
        sx: 933,
        sy: 8,
        sw: 347,
        sh: 305,
        anchorX: 0.5548,
        anchorY: 0.977,
        fitScale: 1
      },
      {
        source: "head-team-1.webp",
        sx: 32,
        sy: 315,
        sw: 288,
        sh: 298,
        anchorX: 0.6597,
        anchorY: 0.9765,
        fitScale: 0.9548
      },
      {
        source: "head-team-1.webp",
        sx: 320,
        sy: 315,
        sw: 301,
        sh: 291,
        anchorX: 0.6578,
        anchorY: 0.9759,
        fitScale: 1
      },
      {
        source: "head-team-1.webp",
        sx: 621,
        sy: 316,
        sw: 336,
        sh: 293,
        anchorX: 0.5446,
        anchorY: 0.9761,
        fitScale: 1
      },
      {
        source: "head-team-1.webp",
        sx: 957,
        sy: 313,
        sw: 329,
        sh: 300,
        anchorX: 0.6109,
        anchorY: 0.9767,
        fitScale: 1
      },
      {
        source: "head-team-1.webp",
        sx: 49,
        sy: 613,
        sw: 244,
        sh: 289,
        anchorX: 0.7029,
        anchorY: 0.9758,
        fitScale: 0.8516
      },
      {
        source: "head-team-1.webp",
        sx: 293,
        sy: 606,
        sw: 318,
        sh: 298,
        anchorX: 0.7107,
        anchorY: 0.9765,
        fitScale: 1
      },
      {
        source: "head-team-1.webp",
        sx: 611,
        sy: 609,
        sw: 337,
        sh: 298,
        anchorX: 0.6276,
        anchorY: 0.9765,
        fitScale: 1
      },
      {
        source: "head-team-1.webp",
        sx: 948,
        sy: 613,
        sw: 336,
        sh: 295,
        anchorX: 0.6429,
        anchorY: 0.9763,
        fitScale: 1
      },
      {
        source: "head-team-1.webp",
        sx: 0,
        sy: 902,
        sw: 333,
        sh: 311,
        anchorX: 0.5,
        anchorY: 0.9775,
        fitScale: 1
      },
      {
        source: "head-team-1.webp",
        sx: 333,
        sy: 904,
        sw: 306,
        sh: 295,
        anchorX: 0.6324,
        anchorY: 0.9763,
        fitScale: 1
      },
      {
        source: "head-team-1.webp",
        sx: 639,
        sy: 907,
        sw: 319,
        sh: 294,
        anchorX: 0.674,
        anchorY: 0.9762,
        fitScale: 0.9853
      },
      {
        source: "head-team-1.webp",
        sx: 958,
        sy: 908,
        sw: 324,
        sh: 296,
        anchorX: 0.588,
        anchorY: 0.9764,
        fitScale: 1
      }
    ]
  ]
};

// src/game/presentation/portrait-catalog.js
var sources = ["head-angle-samples.webp", "head-team-0.webp", "head-team-1.webp"];
var GAME_PORTRAIT_FIT = Object.freeze({ seatR: 0.5, sideR: 0.25 });
var images = null;
var ready = false;
async function loadGamePortraits() {
  if (typeof Image === "undefined") return false;
  if (!images) images = Object.fromEntries(sources.map((name) => {
    const image = new Image();
    image.src = new URL(`../game-v5-59/assets/${name}`, document.baseURI).href;
    return [name, image];
  }));
  try {
    await Promise.all(Object.values(images).map((image) => image.decode()));
    ready = true;
    return true;
  } catch (error) {
    console.warn("New player portraits could not load; using the previous atlas.", error);
    return false;
  }
}
function getGamePortrait(side, num) {
  const sample = portrait_samples_default.teams[side]?.[num - 1];
  if (!ready || !sample) return null;
  return { ...sample, image: images[sample.source], normalized: true };
}

// src/motion-review/dive-scenes.js
var variants = {
  catch: { dir: -1, travel: 11.8, jump: 1.2, tilt: 66, mode: "save" },
  parry: { dir: 1, travel: 13.1, jump: 2.3, tilt: 77, mode: "punch" },
  fist: { dir: -1, travel: 12.2, jump: 4.8, tilt: 43, mode: "fist" }
};
var impact = 0.84;
var duration = 1.76;
var clamp2 = (x) => Math.max(0, Math.min(1, x));
var u = (t, a, b) => clamp2((t - a) / (b - a));
var ease = (n) => n * n * (3 - 2 * n);
var step = (t, a, b) => ease(u(t, a, b));
var mix2 = (a, b, q) => a + (b - a) * q;
function body(v, t) {
  const dir = v.dir, air = u(t, 0.22, 1.16);
  const prep = step(t, 0.06, 0.21) * (1 - step(t, 0.21, 0.35));
  const lean = step(t, 0.22, 0.74) * (1 - step(t, 1.11, 1.67));
  const x = dir * (-0.28 * prep + v.travel * ease(air));
  const settle = step(t, 0.91, 1.12) * (1 - step(t, 1.17, 1.64));
  return {
    x,
    y: 0.36 * prep - v.jump * Math.sin(Math.PI * air) + 0.48 * settle,
    angle: dir * (v.tilt * lean - 6 * prep) * Math.PI / 180
  };
}
function grip(v, b) {
  const sin = Math.sin(b.angle), cos = Math.cos(b.angle), side = v.dir;
  const single = v.mode !== "save", sx = single ? 0.66 * side : 0;
  const shoulder = { x: b.x + sx * cos + 1.68 * sin, y: b.y + sx * sin - 1.68 * cos };
  if (!single) return { x: shoulder.x + side * 0.54, y: shoulder.y + 0.56 };
  const rise = v.mode === "fist" ? -0.7 : -0.22;
  return { x: shoulder.x + side * 2.16 * Math.sqrt(1 - rise * rise), y: shoulder.y + 2.16 * rise };
}
function diveFrame(key2, t) {
  const v = variants[key2], b = body(v, t), touch = grip(v, body(v, impact)), hold = grip(v, b);
  const single = v.mode !== "save", fist = v.mode === "fist";
  const extend = step(t, fist ? 0.65 : 0.56, impact);
  const reach = extend * (single ? 1 - step(t, impact + 0.075, 1.23) : 1);
  const flight = u(t, 0.02, impact);
  const origin = { x: -v.dir * (fist ? 10 : 8), y: fist ? -3 : 5.5 };
  let ball;
  if (t <= impact) {
    ball = { x: mix2(origin.x, touch.x, flight), y: mix2(origin.y, touch.y, flight) - (fist ? 5.7 : 0.85) * 4 * flight * (1 - flight) };
  } else if (!single) {
    ball = hold;
  } else {
    const q = u(t, impact, duration);
    ball = { x: touch.x + v.dir * (fist ? 11 : 12) * q, y: touch.y + (fist ? 2 : 5.8) * q - (fist ? 7.2 : 2.2) * 4 * q * (1 - q) };
  }
  return { body: b, ball, target: hold, dir: v.dir, mode: v.mode, reach };
}

// src/motion-review/keeper-dives.js
var el = (id) => document.getElementById(id);
var canvas = el("pitch");
var ctx = canvas.getContext("2d");
var requested = new URLSearchParams(location.search).get("clip");
var key = Object.hasOwn(variants, requested) ? requested : "fist";
el(key).setAttribute("aria-current", "true");
el("description").textContent = { catch: "\u5411\u5DE6\u8E6C\u51FA\uFF0C\u8EAB\u4F53\u538B\u4F4E\uFF0C\u53CC\u624B\u6536\u4F4F\u6765\u7403\uFF0C\u843D\u5730\u540E\u62A4\u7403\u3002", parry: "\u5411\u53F3\u6A2A\u6251\uFF0C\u80A9\u8180\u5148\u5230\uFF0C\u5355\u624B\u628A\u7403\u6321\u5411\u7403\u95E8\u5916\u4FA7\u3002", fist: "\u5411\u5DE6\u659C\u4E0A\u65B9\u8DC3\u8D77\uFF0C\u5148\u5C48\u8098\u84C4\u529B\uFF0C\u518D\u7528\u5355\u62F3\u628A\u9AD8\u7403\u51FB\u8FDC\u3002" }[key];
var r = 15;
var home = { x: 410, y: 244 };
var screen = (p) => ({ x: home.x + r * p.x, y: home.y + r * p.y });
function segment(x, y, xx, yy, color, width) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(xx, yy);
  ctx.stroke();
}
function pitch() {
  ctx.fillStyle = "#162a26";
  ctx.fillRect(0, 0, 820, 370);
  for (let y = 12; y < 77; y += 12) segment(0, y, 820, y, "#213c34", 4);
  ctx.fillStyle = "#397c48";
  ctx.fillRect(0, 80, 820, 290);
  for (let x = 0; x < 820; x += 156) {
    ctx.fillStyle = "#337542";
    ctx.fillRect(x, 80, 78, 290);
  }
  segment(0, 218, 820, 218, "#d6e7cf", 2);
  segment(82, 218, 39, 342, "#d6e7cf", 2);
  segment(738, 218, 781, 342, "#d6e7cf", 2);
  segment(39, 342, 781, 342, "#d6e7cf", 2);
  ctx.fillStyle = "rgba(17,40,33,.33)";
  ctx.fillRect(148, 59, 524, 157);
  for (let x = 148; x <= 672; x += 15) segment(x, 59, x, 215, "#bcd2bf55", 1);
  for (let y = 65; y < 216; y += 13) segment(148, y, 672, y, "#bcd2bf55", 1);
  segment(125, 218, 148, 215, "#ebeee0", 2);
  segment(695, 218, 672, 215, "#ebeee0", 2);
  for (const [x, back] of [[125, 148], [695, 672]]) {
    segment(x, 43, back, 59, "#c3cfc3", 3);
    segment(back, 59, back, 215, "#b6c9b8", 2);
    for (let y = 67; y < 215; y += 15) segment(x, y, back, y + 9, "#bcd2bf55", 1);
    segment(x, 43, x, 218, "#f2f3e6", 5);
  }
  segment(125, 43, 695, 43, "#f4f3e8", 5);
}
function draw(t) {
  pitch();
  const sample = diveFrame(key, t), b = sample.body, pivot = screen(b);
  const lift = Math.max(0, -b.y);
  ctx.fillStyle = "rgba(10,31,20," + (0.33 - 0.027 * lift) + ")";
  ctx.beginPath();
  ctx.ellipse(pivot.x, home.y + 14, 17 + lift, 5 + lift * 0.2, 0, 0, 2 * Math.PI);
  ctx.fill();
  const face = sample.dir, pose = { lean: b.angle * 180 / Math.PI * face, bodyFaceX: face };
  const figure = prepareFootballFigure({ x: pivot.x, y: pivot.y + 0.75 * r }, r, pose, { x: face, y: 0 });
  drawFootballFigure(ctx, {
    figure,
    radius: r,
    goalkeeper: true,
    side: 0,
    num: 1,
    keeperHands: sample.mode,
    keeperMotion: { target: screen(sample.target), reach: sample.reach, lead: face },
    headSample: getGamePortrait(0, 1),
    headSeatR: GAME_PORTRAIT_FIT.seatR,
    headSideR: GAME_PORTRAIT_FIT.sideR
  });
  const pt = screen(sample.ball);
  ctx.save();
  ctx.translate(pt.x, pt.y);
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.57, 0, 2 * Math.PI);
  ctx.fillStyle = "#fffdf3";
  ctx.fill();
  ctx.strokeStyle = "#282c29";
  ctx.lineWidth = 1.7;
  ctx.stroke();
  ctx.restore();
}
await loadGamePortraits();
var playing = true;
var speed = 1;
var time = 0;
var last = null;
function play(value) {
  playing = value;
  last = null;
  el("play").textContent = value ? "\u6682\u505C" : "\u7EE7\u7EED";
}
el("replay").onclick = () => {
  time = 0;
  play(true);
  draw(time);
};
el("play").onclick = () => play(!playing);
el("contact").onclick = () => {
  time = impact;
  play(false);
  draw(time);
};
el("slow").onclick = () => {
  speed = speed === 1 ? 0.35 : 1;
  el("slow").setAttribute("aria-pressed", String(speed !== 1));
};
function frame(now) {
  if (playing) {
    if (last !== null) time = (time + Math.min(0.1, (now - last) / 1e3) * speed) % (duration + 0.45);
    draw(Math.min(time, duration));
    last = now;
  }
  requestAnimationFrame(frame);
}
draw(0);
canvas.dataset.ready = "true";
requestAnimationFrame(frame);
