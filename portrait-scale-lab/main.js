// src/game/data/player-data.js
var data = {
  version: "v417-rosters-1",
  initialFormation: [[0, 4], [2, 1], [2, 3], [2, 5], [2, 7], [5, 4], [6, 2], [6, 6], [9, 1], [10, 4], [9, 7]],
  initialRoles: ["\u95E8\u5C06", "\u5DE6\u540E\u536B", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u53F3\u540E\u536B", "\u540E\u8170", "\u5DE6\u4E2D\u573A", "\u53F3\u4E2D\u573A", "\u5DE6\u8FB9\u950B", "\u4E2D\u950B", "\u53F3\u8FB9\u950B"],
  // Fictional names identify people independently of their shirt number and assigned role.
  names: [
    ["\u6797\u5DDD", "\u5468\u542F", "\u79E6\u8FDC", "\u8BB8\u9A81", "\u7F57\u91CE", "\u6C88\u9A70", "\u987E\u822A", "\u9648\u6717", "\u97E9\u9510", "\u9646\u950B", "\u6C5F\u8D8A", "\u7530\u4F51", "\u65B9\u5C79", "\u9B4F\u661F", "\u6881\u6CE2", "\u82CF\u7267"],
    ["\u9A6C\u514B\u65AF", "\u91CC\u5965", "\u5361\u5C14", "\u8BFA\u4E9A", "\u4F0A\u4E07", "\u4FDD\u7F57", "\u83B1\u6602", "\u4E39\u5C3C\u5C14", "\u57C3\u91CC\u514B", "\u963F\u4F26", "\u5965\u65AF\u5361", "\u5362\u5361", "\u897F\u8499", "\u5C3C\u514B", "\u7EF4\u514B\u6258", "\u4E9A\u5386\u514B\u65AF"]
  ],
  legacyBenchProfiles: [
    [89, 72, 75, 80, 50, 10],
    [85, 82, 77, 56, 72, 10],
    [84, 74, 85, 66, 56, 10],
    [82, 66, 66, 36, 79, 10],
    [86, 56, 56, 34, 45, 82]
  ],
  benchRoles: ["\u66FF\u8865\u524D\u950B", "\u66FF\u8865\u4E2D\u573A", "\u66FF\u8865\u8FB9\u950B", "\u66FF\u8865\u540E\u536B", "\u66FF\u8865\u95E8\u5C06"],
  benchTendencies: [
    { habit: "shoot", leading: "attack", coachability: 0.6 },
    { habit: "pass", leading: "spread", coachability: 0.84 },
    { habit: "dribble", leading: "attack", coachability: 0.52 },
    { habit: "pass", leading: "protect", coachability: 0.88 },
    { habit: "balanced", leading: "protect", coachability: 0.9 }
  ],
  legacySkillProfiles: [
    [86, 58, 60, 38, 48, 86],
    [78, 64, 65, 35, 72, 12],
    [76, 60, 64, 34, 80, 10],
    [77, 62, 66, 36, 78, 10],
    [79, 65, 63, 38, 71, 12],
    [82, 78, 74, 50, 77, 12],
    [78, 78, 76, 58, 69, 10],
    [79, 73, 74, 62, 71, 10],
    [77, 69, 79, 78, 50, 10],
    [75, 72, 81, 84, 45, 10],
    [76, 71, 78, 79, 48, 10]
  ],
  tendencies: [
    { habit: "balanced", leading: "protect", coachability: 0.82 },
    { habit: "pass", leading: "spread", coachability: 0.72 },
    { habit: "pass", leading: "protect", coachability: 0.88 },
    { habit: "dribble", leading: "attack", coachability: 0.55 },
    { habit: "pass", leading: "spread", coachability: 0.76 },
    { habit: "pass", leading: "protect", coachability: 0.91 },
    { habit: "pass", leading: "attack", coachability: 0.67 },
    { habit: "dribble", leading: "spread", coachability: 0.61 },
    { habit: "shoot", leading: "attack", coachability: 0.48 },
    { habit: "shoot", leading: "attack", coachability: 0.73 },
    { habit: "dribble", leading: "protect", coachability: 0.58 }
  ],
  formations: [
    {
      name: "4-3-3",
      cells: [[0, 4], [2, 1], [2, 3], [2, 5], [2, 7], [5, 4], [6, 2], [6, 6], [9, 1], [10, 4], [9, 7]],
      roles: ["\u95E8\u5C06", "\u5DE6\u540E\u536B", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u53F3\u540E\u536B", "\u540E\u8170", "\u5DE6\u4E2D\u573A", "\u53F3\u4E2D\u573A", "\u5DE6\u8FB9\u950B", "\u4E2D\u950B", "\u53F3\u8FB9\u950B"]
    },
    {
      name: "4-4-2",
      cells: [[0, 4], [2, 1], [2, 3], [2, 5], [2, 7], [5, 2], [5, 4], [5, 6], [6, 4], [9, 3], [9, 5]],
      roles: ["\u95E8\u5C06", "\u5DE6\u540E\u536B", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u53F3\u540E\u536B", "\u5DE6\u524D\u536B", "\u4E2D\u573AA", "\u4E2D\u573AB", "\u53F3\u524D\u536B", "\u524D\u950BA", "\u524D\u950BB"]
    },
    {
      name: "3-5-2",
      cells: [[0, 4], [2, 2], [2, 4], [2, 6], [5, 1], [5, 3], [5, 5], [5, 7], [7, 4], [9, 3], [9, 5]],
      roles: ["\u95E8\u5C06", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u4E2D\u536BC", "\u5DE6\u7FFC\u536B", "\u4E2D\u573AA", "\u4E2D\u573AB", "\u53F3\u7FFC\u536B", "\u524D\u8170", "\u524D\u950BA", "\u524D\u950BB"]
    },
    {
      name: "4-2-3-1",
      cells: [[0, 4], [2, 1], [2, 3], [2, 5], [2, 7], [4, 3], [4, 5], [7, 2], [7, 4], [7, 6], [10, 4]],
      roles: ["\u95E8\u5C06", "\u5DE6\u540E\u536B", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u53F3\u540E\u536B", "\u540E\u8170A", "\u540E\u8170B", "\u5DE6\u653B\u51FB\u4E2D\u573A", "\u524D\u8170", "\u53F3\u653B\u51FB\u4E2D\u573A", "\u4E2D\u950B"]
    },
    {
      name: "4-1-4-1",
      cells: [[0, 4], [2, 1], [2, 3], [2, 5], [2, 7], [4, 4], [6, 1], [6, 3], [6, 5], [6, 7], [10, 4]],
      roles: ["\u95E8\u5C06", "\u5DE6\u540E\u536B", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u53F3\u540E\u536B", "\u540E\u8170", "\u5DE6\u524D\u536B", "\u4E2D\u573AA", "\u4E2D\u573AB", "\u53F3\u524D\u536B", "\u4E2D\u950B"]
    },
    {
      name: "5-4-1",
      cells: [[0, 4], [2, 0], [2, 2], [2, 4], [2, 6], [2, 8], [5, 1], [5, 3], [5, 5], [5, 7], [10, 4]],
      roles: ["\u95E8\u5C06", "\u5DE6\u540E\u536B", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u4E2D\u536BC", "\u53F3\u540E\u536B", "\u5DE6\u524D\u536B", "\u4E2D\u573AA", "\u4E2D\u573AB", "\u53F3\u524D\u536B", "\u4E2D\u950B"]
    },
    {
      name: "4-2-2-2",
      cells: [[0, 4], [2, 1], [2, 3], [2, 5], [2, 7], [4, 3], [4, 5], [7, 2], [7, 6], [10, 3], [10, 5]],
      roles: ["\u95E8\u5C06", "\u5DE6\u540E\u536B", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u53F3\u540E\u536B", "\u540E\u8170A", "\u540E\u8170B", "\u5DE6\u524D\u536B", "\u53F3\u524D\u536B", "\u524D\u950BA", "\u524D\u950BB"]
    },
    {
      name: "3-4-3",
      cells: [[0, 4], [2, 2], [2, 4], [2, 6], [5, 1], [5, 3], [5, 5], [5, 7], [9, 1], [10, 4], [9, 7]],
      roles: ["\u95E8\u5C06", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u4E2D\u536BC", "\u5DE6\u524D\u536B", "\u4E2D\u573AA", "\u4E2D\u573AB", "\u53F3\u524D\u536B", "\u5DE6\u8FB9\u950B", "\u4E2D\u950B", "\u53F3\u8FB9\u950B"]
    },
    {
      name: "3-4-2-1",
      cells: [[0, 4], [2, 2], [2, 4], [2, 6], [5, 1], [5, 3], [5, 5], [5, 7], [8, 2], [8, 6], [10, 4]],
      roles: ["\u95E8\u5C06", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u4E2D\u536BC", "\u5DE6\u524D\u536B", "\u4E2D\u573AA", "\u4E2D\u573AB", "\u53F3\u524D\u536B", "\u5DE6\u653B\u51FB\u4E2D\u573A", "\u53F3\u653B\u51FB\u4E2D\u573A", "\u4E2D\u950B"]
    },
    {
      name: "5-3-2",
      cells: [[0, 4], [2, 0], [2, 2], [2, 4], [2, 6], [2, 8], [5, 2], [5, 4], [5, 6], [9, 3], [9, 5]],
      roles: ["\u95E8\u5C06", "\u5DE6\u540E\u536B", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u4E2D\u536BC", "\u53F3\u540E\u536B", "\u5DE6\u4E2D\u573A", "\u4E2D\u573A", "\u53F3\u4E2D\u573A", "\u524D\u950BA", "\u524D\u950BB"]
    }
  ],
  attributes: [
    [5, 3, 8, 5, 6, 3, 1, 2, 7, 8, 3, 9],
    [8, 7, 8, 6, 6, 6, 3, 7, 5, 6, 4, 1],
    [4, 3, 8, 5, 5, 3, 2, 9, 9, 8, 9, 1],
    [6, 4, 7, 6, 5, 4, 3, 8, 8, 7, 8, 1],
    [8, 6, 8, 7, 6, 6, 3, 7, 6, 7, 5, 1],
    [5, 4, 9, 8, 8, 6, 4, 8, 8, 9, 7, 1],
    [6, 5, 8, 9, 9, 7, 5, 6, 5, 9, 4, 1],
    [7, 7, 7, 7, 7, 8, 6, 6, 6, 7, 5, 1],
    [9, 9, 7, 6, 7, 9, 5, 3, 4, 6, 3, 1],
    [6, 5, 7, 6, 8, 7, 9, 3, 9, 8, 9, 1],
    [8, 8, 8, 7, 7, 8, 8, 4, 5, 7, 4, 1],
    [8, 7, 8, 6, 7, 7, 8, 3, 7, 7, 7, 1],
    [6, 5, 8, 9, 8, 6, 5, 7, 6, 8, 5, 1],
    [9, 9, 7, 5, 6, 9, 5, 3, 4, 6, 3, 1],
    [5, 4, 9, 5, 6, 3, 2, 9, 9, 8, 9, 1],
    [6, 3, 8, 5, 6, 2, 1, 2, 7, 7, 3, 8]
  ]
};
function freeze(value) {
  if (value && typeof value == "object") {
    for (let child of Object.values(value)) freeze(child);
    Object.freeze(value);
  }
  return value;
}
function validatePlayerData(d) {
  let errors = [], rating = (v, min, max) => Number.isFinite(v) && Number.isInteger(v) && v >= min && v <= max;
  if (!d || typeof d != "object") return { valid: !1, errors: ["\u7403\u5458\u6570\u636E\u5FC5\u987B\u662F\u5BF9\u8C61"] };
  for (let [field, width, min, max] of [["attributes", 12, 1, 10], ["legacySkillProfiles", 6, 1, 100], ["legacyBenchProfiles", 6, 1, 100]]) (!Array.isArray(d[field]) || !d[field].length || d[field].some((row) => !Array.isArray(row) || row.length !== width || row.some((v) => !rating(v, min, max)))) && errors.push(field + ": \u80FD\u529B\u6A21\u677F\u7684\u957F\u5EA6\u6216\u8BC4\u5206\u65E0\u6548");
  for (let field of ["tendencies", "benchTendencies"]) (!Array.isArray(d[field]) || d[field].some((t) => !["balanced", "pass", "shoot", "dribble"].includes(t?.habit) || !["attack", "protect", "spread"].includes(t?.leading) || !Number.isFinite(t?.coachability) || t.coachability < 0 || t.coachability > 1)) && errors.push(field + ": \u504F\u597D\u6216\u670D\u4ECE\u6BD4\u4F8B\u65E0\u6548");
  let formation = (cells, roles) => Array.isArray(cells) && Array.isArray(roles) && cells.length === 11 && roles.length === 11 && roles.every((x) => typeof x == "string" && x.length > 0) && cells.every((c) => Array.isArray(c) && c.length === 2 && rating(c[0], 0, 14) && rating(c[1], 0, 8)) && new Set(cells.map((c) => c.join(","))).size === 11;
  return formation(d.initialFormation, d.initialRoles) || errors.push("\u521D\u59CB\u9635\u5BB9\u987B\u4E3A11\u4E2A\u5408\u6CD5\u4E14\u4E0D\u91CD\u53E0\u7684\u683C\u5B50"), (!Array.isArray(d.formations) || d.formations.length !== 10 || d.formations.some((f) => {
    if (typeof f.name != "string" || !formation(f.cells, f.roles)) return !0;
    let counts = f.name.split("-").map(Number), actual = [0, 0, 0];
    for (let role of f.roles.slice(1)) actual[role.includes("\u950B") ? 2 : /后卫|中卫/.test(role) ? 0 : 1]++;
    return counts.length < 3 || counts.length > 4 || counts[0] !== actual[0] || counts.slice(1, -1).reduce((a, b) => a + b, 0) !== actual[1] || counts.at(-1) !== actual[2];
  })) && errors.push("\u9635\u578B\u9884\u8BBE\u65E0\u6548\uFF1A\u524D\u4E2D\u540E\u573A\u4EBA\u6570\u5FC5\u987B\u4E0E\u9635\u578B\u540D\u79F0\u4E00\u81F4"), (d.tendencies?.length !== 11 || d.benchTendencies?.length !== 5 || d.benchRoles?.length !== 5 || d.legacyBenchProfiles?.length !== 5 || d.attributes?.length !== 16) && errors.push("\u9996\u53D1\u4E0E\u66FF\u8865\u6570\u636E\u957F\u5EA6\u4E0D\u4E00\u81F4"), (!Array.isArray(d.names) || d.names.length !== 2 || d.names.some((team) => !Array.isArray(team) || team.length !== 16 || team.some((name) => typeof name != "string" || !name.trim()))) && errors.push("\u4E24\u961F\u7403\u5458\u59D3\u540D\u5FC5\u987B\u5404\u670916\u4E2A"), { valid: errors.length === 0, errors };
}
var checkedData = validatePlayerData(data);
if (!checkedData.valid) throw new TypeError(checkedData.errors.join("; "));
var PLAYER_DATA = freeze(data);

// src/game/motion-directions.js
var finite = (n, f = 0) => Number.isFinite(n) ? n : f, clamp = (n, a = 0, b = 1) => Math.max(a, Math.min(b, finite(n))), DIRECTIONS_8 = Object.freeze([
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
  let x = finite(v?.x), y = finite(v?.y), len = Math.hypot(x, y);
  if (len > 1e-9) return { x: x / len, y: y / len };
  let fx = finite(fallback?.x, 1), fy = finite(fallback?.y), fl = Math.hypot(fx, fy) || 1;
  return { x: fx / fl, y: fy / fl };
}
function orientFootballPose(basePose, screenDirection, { slide = !1, radius = 14, q = 0 } = {}) {
  let d = normalizeDirection(screenDirection), side = { x: -d.y, y: d.x }, r = Math.max(0.01, finite(radius, 14)), forward = finite(basePose?.shift), lateral = finite(basePose?.sway), pose = { ...basePose, shift: 0, sway: 0, lag: finite(basePose?.lag) * d.x, lean: finite(basePose?.lean) * d.x }, slideWeight = slide ? clamp(finite(basePose?.slideFoot, Math.sin(clamp(q) * Math.PI))) : 0;
  return slide && (pose.lean = 0, pose.lift = 0, pose.squash = [1, 1]), { pose, rendererFacing: 1, direction: d, sideDirection: side, slideWeight, groundOffset: { x: r * (forward * d.x + lateral * side.x), y: r * (forward * d.y + lateral * side.y) } };
}
function directionalFootballAnchors(root, radius, oriented) {
  let r = Math.max(0.01, finite(radius, 14)), d = oriented.direction, side = oriented.sideDirection, w = oriented.slideWeight || 0, p = oriented.pose, shift = oriented.groundOffset, center = { x: finite(root?.x) + shift.x - d.x * r * 1 * w, y: finite(root?.y) + shift.y - d.y * r * 1 * w }, pivot = { x: center.x, y: center.y - r * 0.75 - finite(p.lift) * r }, theta = finite(p.lean) * Math.PI / 180, sy = p.squash?.[1] || 1, head = { x: pivot.x + Math.sin(theta) * r * 2.65 * sy + finite(p.lag) * r, y: pivot.y - Math.cos(theta) * r * 2.65 * sy }, footToe = { x: finite(root?.x) + shift.x + d.x * r * (0.3 + 1.6 * w) + side.x * r * finite(p.shoeSide), y: finite(root?.y) + shift.y + d.y * r * (0.3 + 1.6 * w) + side.y * r * finite(p.shoeSide) }, shoe = { x: footToe.x - d.x * r * 0.24, y: footToe.y - d.y * r * 0.24 };
  return { pivot, head, footToe, shoe, headRadius: r * 0.6, torsoHeight: r * 2.25 * sy, shoeAlpha: Math.max(w, finite(p.shoeAlpha)), direction: d };
}

// src/game/presentation/figure.js
var PORTRAIT_CELL = 128, portraits = typeof Image > "u" ? [] : [new Image(), new Image()];
typeof document < "u" && portraits.forEach((portrait, side) => {
  portrait.src = new URL(`/footballgamehuihe/game-v5-28-preferences/assets/portrait-team-${side}.webp`, document.baseURI).href;
});
var colorFor = (side, keeper) => side === 0 ? keeper ? "#f5c518" : "#1e6fff" : keeper ? "#7dff6a" : "#e53935", clamp2 = (x) => Math.max(0, Math.min(1, x)), skinTones = [
  ["#8e5537", "#f8c089", "#7d4d32", "#f8be8b", "#cf8852", "#e39d61", "#facea3", "#eeab73", "#ab643a", "#fcbf8f", "#ea9c5d", "#f6c092", "#d6985d", "#b87646", "#fcbd8a", "#f6b276"],
  ["#d2935d", "#f8bf8c", "#e49d61", "#c18253", "#704735", "#fbd0ad", "#985b38", "#f9c399", "#fbbe86", "#fbc5a0", "#f8c094", "#e3a06b", "#f9b37c", "#f8c6a2", "#cd804b", "#fbc396"]
], footballSkinTone = (side, num) => skinTones[side]?.[num - 1] || "#d4a17c";
function drawHead(ctx2, shoulder, r, mirror, side, num, bodyAngle, headDiameterR, headAnchor, headAngleDegrees, headSample, headSeatR, headSideR) {
  let previewSample = headSample || (typeof globalThis.__footballPortraitSample == "function" ? globalThis.__footballPortraitSample(side, num) : null), bodyDegrees = bodyAngle * 180 / Math.PI, fallbackAngle = previewSample?.normalized ? Math.max(-42, Math.min(42, bodyDegrees * 0.6)) : Math.max(-8, Math.min(8, bodyDegrees * 0.25)), headAngle = (Number.isFinite(headAngleDegrees) ? headAngleDegrees : fallbackAngle) * Math.PI / 180, seatR = Number.isFinite(headSeatR) ? headSeatR : previewSample?.normalized && Number.isFinite(globalThis.__footballPortraitSeatR) ? globalThis.__footballPortraitSeatR : 0, sideR = Number.isFinite(headSideR) ? headSideR : previewSample?.normalized && Number.isFinite(globalThis.__footballPortraitSideR) ? globalThis.__footballPortraitSideR : 0, facing = mirror ? -1 : 1, seated = {
    x: shoulder.x + (-Math.sin(bodyAngle) * seatR + Math.cos(bodyAngle) * facing * sideR) * r,
    y: shoulder.y + (Math.cos(bodyAngle) * seatR + Math.sin(bodyAngle) * facing * sideR) * r
  };
  ctx2.save(), ctx2.translate(seated.x, seated.y), ctx2.rotate(headAngle), ctx2.scale(mirror ? -1 : 1, 1);
  let size = headDiameterR * r, anchorX = headAnchor ? headAnchor[0] / PORTRAIT_CELL : 0.33, anchorY = headAnchor ? headAnchor[1] / PORTRAIT_CELL : 0.8, portrait = portraits[side], index = Number(num) - 1;
  if (previewSample?.image?.complete && previewSample.image.naturalWidth) {
    let { image, sx, sy = 0, sw, sh = sw } = previewSample;
    if (previewSample.normalized) {
      let fittedSize = size * (Number.isFinite(previewSample.fitScale) ? previewSample.fitScale : 1), height = fittedSize * sh / sw;
      ctx2.drawImage(image, sx, sy, sw, sh, -previewSample.anchorX * fittedSize, -previewSample.anchorY * height, fittedSize, height);
    } else ctx2.drawImage(image, sx, sy, sw, sh, -anchorX * size, -anchorY * size, size, size);
  } else portrait?.complete && portrait.naturalWidth && Number.isInteger(index) && index >= 0 && index < 16 ? ctx2.drawImage(portrait, index % 4 * PORTRAIT_CELL, Math.floor(index / 4) * PORTRAIT_CELL, PORTRAIT_CELL, PORTRAIT_CELL, -anchorX * size, -anchorY * size, size, size) : (ctx2.fillStyle = footballSkinTone(side, num), ctx2.beginPath(), ctx2.arc(0.12 * size, -0.34 * size, 0.46 * size, 0, Math.PI * 2), ctx2.fill());
  ctx2.restore();
}
function drawKeeperArms(ctx2, pivot, r, color, hands, motion, skin) {
  let shoulder = { x: pivot.x, y: pivot.y - 2.04 * r * 0.78 }, positions = { open: [[-1.95, -0.55], [1.95, -0.55]], save: [[-2, 0.35], [-1.2, -0.55]], punch: [[-3, -1.6], [1.45, -0.3]] }[hands] || [[-1.95, -0.55], [1.95, -0.55]];
  ctx2.save(), ctx2.strokeStyle = color, ctx2.lineWidth = r * 0.43, ctx2.lineCap = "round", ctx2.lineJoin = "round";
  for (let i = 0; i < 2; i++) {
    let [dx, dy] = positions[i], sign = i ? 1 : -1, rest = { x: shoulder.x + dx * r, y: shoulder.y + dy * r }, active = motion?.target && (hands === "save" || hands === "punch" && i === 0), u = active ? clamp2(motion.reach || 0) : 0, target = hands === "save" ? { x: (motion?.target?.x || rest.x) + (i ? -0.22 : 0.22) * r, y: (motion?.target?.y || rest.y) + (i ? -0.15 : 0.15) * r } : motion?.target, hand = { x: rest.x + (active ? target.x - rest.x : 0) * u, y: rest.y + (active ? target.y - rest.y : 0) * u }, elbow = { x: shoulder.x + (hand.x - shoulder.x) * 0.56 + sign * r * 0.3, y: shoulder.y + (hand.y - shoulder.y) * 0.56 - r * 0.22 };
    ctx2.beginPath(), ctx2.moveTo(shoulder.x + sign * r * 0.57, shoulder.y), ctx2.lineTo(elbow.x, elbow.y), ctx2.lineTo(hand.x, hand.y), ctx2.stroke(), ctx2.fillStyle = skin, ctx2.beginPath(), ctx2.arc(hand.x, hand.y, r * 0.23, 0, Math.PI * 2), ctx2.fill();
  }
  ctx2.restore();
}
function prepareFootballFigure(root, radius, rawPose, screenDirection, { slide = !1, q = 0 } = {}) {
  let oriented = orientFootballPose(rawPose, screenDirection, { slide, radius, q });
  return { oriented, anchors: directionalFootballAnchors(root, radius, oriented) };
}
function drawFootballFigure(ctx2, { radius, figure, side, num, goalkeeper = !1, offset = { x: 0, y: 0 }, keeperHands = "open", keeperMotion = null, headDiameterR = 4.5, headAnchor = null, headAngleDegrees = null, headSample = null, headSeatR = null, headSideR = null }) {
  let r = radius, { oriented, anchors: a } = figure, pose = oriented.pose, d = oriented.direction, color = colorFor(side, goalkeeper), skin = footballSkinTone(side, num), pivot = { x: a.pivot.x + (offset.x || 0), y: a.pivot.y + (offset.y || 0) }, theta = (oriented.slideWeight > 0.04 ? Math.sign(d.x || 1) * Math.min(76, oriented.slideWeight * 76) : pose.lean) * Math.PI / 180, face = Number.isFinite(pose.bodyFaceX) && Math.abs(pose.bodyFaceX) > 0.08 ? Math.sign(pose.bodyFaceX) : d.x < 0 ? -1 : 1;
  goalkeeper && drawKeeperArms(ctx2, pivot, r, color, keeperHands, keeperMotion, skin), ctx2.save(), ctx2.translate(pivot.x, pivot.y), ctx2.rotate(theta), ctx2.fillStyle = color, ctx2.beginPath(), ctx2.moveTo(-0.42 * r, -2.48 * r), ctx2.quadraticCurveTo(-0.95 * r, -2.42 * r, -1.12 * r, -1.78 * r), ctx2.lineTo(-0.75 * r, -1.25 * r), ctx2.lineTo(0.75 * r, -1.25 * r), ctx2.lineTo(1.12 * r, -1.78 * r), ctx2.quadraticCurveTo(0.95 * r, -2.42 * r, 0.42 * r, -2.48 * r), ctx2.closePath(), ctx2.fill(), ctx2.restore(), ctx2.save(), ctx2.translate(pivot.x, pivot.y), ctx2.rotate(theta), ctx2.fillStyle = color, ctx2.fillRect(-0.75 * r, -2.04 * r, 1.5 * r, 2.04 * r), ctx2.fillStyle = "rgba(0,0,0,.16)", ctx2.fillRect(face < 0 ? -0.75 * r : 0.59 * r, -2.04 * r, 0.16 * r, 2.04 * r), ctx2.fillStyle = "#fff", ctx2.textAlign = "center", ctx2.font = `bold ${1.1 * r}px system-ui`, ctx2.fillText(String(num), 0, -0.73 * r), ctx2.restore();
  let shoulder = { x: pivot.x + Math.sin(theta) * 2.32 * r, y: pivot.y - Math.cos(theta) * 2.32 * r };
  return drawHead(ctx2, shoulder, r, face < 0, side, num, theta, headDiameterR, headAnchor, headAngleDegrees, headSample, headSeatR, headSideR), a;
}

// src/portrait-preview/portrait-samples.json
var portrait_samples_default = {
  teams: [
    [
      {
        source: "head-team-0.png",
        sx: 32,
        sy: 21,
        sw: 254,
        sh: 302,
        anchorX: 0.6181,
        anchorY: 0.9768
      },
      {
        source: "head-angle-samples.png",
        sx: 725,
        sy: 22,
        sw: 723,
        sh: 679,
        anchorX: 0.61,
        anchorY: 0.9897
      },
      {
        source: "head-team-0.png",
        sx: 600,
        sy: 25,
        sw: 289,
        sh: 300,
        anchorX: 0.699,
        anchorY: 0.9767
      },
      {
        source: "head-team-0.png",
        sx: 889,
        sy: 16,
        sw: 341,
        sh: 309,
        anchorX: 0.6364,
        anchorY: 0.9773
      },
      {
        source: "head-team-0.png",
        sx: 22,
        sy: 323,
        sw: 269,
        sh: 322,
        anchorX: 0.6208,
        anchorY: 0.9783
      },
      {
        source: "head-team-0.png",
        sx: 291,
        sy: 323,
        sw: 313,
        sh: 319,
        anchorX: 0.647,
        anchorY: 0.9781
      },
      {
        source: "head-angle-samples.png",
        sx: 37,
        sy: 18,
        sw: 683,
        sh: 679,
        anchorX: 0.6098,
        anchorY: 0.9897
      },
      {
        source: "head-angle-samples.png",
        sx: 1449,
        sy: 21,
        sw: 705,
        sh: 683,
        anchorX: 0.5809,
        anchorY: 0.9898
      },
      {
        source: "head-team-0.png",
        sx: 31,
        sy: 645,
        sw: 245,
        sh: 304,
        anchorX: 0.6429,
        anchorY: 0.977
      },
      {
        source: "head-team-0.png",
        sx: 276,
        sy: 642,
        sw: 318,
        sh: 309,
        anchorX: 0.6557,
        anchorY: 0.9773
      },
      {
        source: "head-team-0.png",
        sx: 594,
        sy: 647,
        sw: 312,
        sh: 304,
        anchorX: 0.6186,
        anchorY: 0.977
      },
      {
        source: "head-team-0.png",
        sx: 906,
        sy: 653,
        sw: 320,
        sh: 299,
        anchorX: 0.6141,
        anchorY: 0.9766
      },
      {
        source: "head-team-0.png",
        sx: 31,
        sy: 949,
        sw: 244,
        sh: 298,
        anchorX: 0.6455,
        anchorY: 0.9765
      },
      {
        source: "head-team-0.png",
        sx: 275,
        sy: 951,
        sw: 331,
        sh: 300,
        anchorX: 0.648,
        anchorY: 0.9767
      },
      {
        source: "head-team-0.png",
        sx: 606,
        sy: 951,
        sw: 283,
        sh: 297,
        anchorX: 0.6943,
        anchorY: 0.9764
      },
      {
        source: "head-team-0.png",
        sx: 941,
        sy: 952,
        sw: 285,
        sh: 299,
        anchorX: 0.6035,
        anchorY: 0.9766
      }
    ],
    [
      {
        source: "head-team-1.png",
        sx: 0,
        sy: 14,
        sw: 312,
        sh: 301,
        anchorX: 0.6699,
        anchorY: 0.9767
      },
      {
        source: "head-team-1.png",
        sx: 312,
        sy: 18,
        sw: 328,
        sh: 297,
        anchorX: 0.5274,
        anchorY: 0.9764
      },
      {
        source: "head-team-1.png",
        sx: 640,
        sy: 23,
        sw: 287,
        sh: 293,
        anchorX: 0.6551,
        anchorY: 0.9761
      },
      {
        source: "head-team-1.png",
        sx: 933,
        sy: 8,
        sw: 347,
        sh: 305,
        anchorX: 0.5548,
        anchorY: 0.977
      },
      {
        source: "head-team-1.png",
        sx: 32,
        sy: 315,
        sw: 288,
        sh: 298,
        anchorX: 0.6597,
        anchorY: 0.9765
      },
      {
        source: "head-team-1.png",
        sx: 320,
        sy: 315,
        sw: 301,
        sh: 291,
        anchorX: 0.6578,
        anchorY: 0.9759
      },
      {
        source: "head-team-1.png",
        sx: 621,
        sy: 316,
        sw: 336,
        sh: 293,
        anchorX: 0.5446,
        anchorY: 0.9761
      },
      {
        source: "head-team-1.png",
        sx: 957,
        sy: 313,
        sw: 329,
        sh: 300,
        anchorX: 0.6109,
        anchorY: 0.9767
      },
      {
        source: "head-team-1.png",
        sx: 49,
        sy: 613,
        sw: 244,
        sh: 289,
        anchorX: 0.7029,
        anchorY: 0.9758
      },
      {
        source: "head-team-1.png",
        sx: 293,
        sy: 606,
        sw: 318,
        sh: 298,
        anchorX: 0.7107,
        anchorY: 0.9765
      },
      {
        source: "head-team-1.png",
        sx: 611,
        sy: 609,
        sw: 337,
        sh: 298,
        anchorX: 0.6276,
        anchorY: 0.9765
      },
      {
        source: "head-team-1.png",
        sx: 948,
        sy: 613,
        sw: 336,
        sh: 295,
        anchorX: 0.6429,
        anchorY: 0.9763
      },
      {
        source: "head-team-1.png",
        sx: 0,
        sy: 902,
        sw: 333,
        sh: 311,
        anchorX: 0.5,
        anchorY: 0.9775
      },
      {
        source: "head-team-1.png",
        sx: 333,
        sy: 904,
        sw: 306,
        sh: 295,
        anchorX: 0.6324,
        anchorY: 0.9763
      },
      {
        source: "head-team-1.png",
        sx: 639,
        sy: 907,
        sw: 319,
        sh: 294,
        anchorX: 0.674,
        anchorY: 0.9762
      },
      {
        source: "head-team-1.png",
        sx: 958,
        sy: 908,
        sw: 324,
        sh: 296,
        anchorX: 0.588,
        anchorY: 0.9764
      }
    ]
  ]
};

// src/portrait-preview/main.js
var canvas = document.querySelector("#field"), ctx = canvas.getContext("2d"), label = document.querySelector("#variant-label"), variants = {
  center: { size: 4.5, headFollow: 0.6, motion: !0, seatR: 0.5, sideR: 0, label: "\u6A2A\u5411\u539F\u4F4D \xB7 \u4E0B\u79FB 0.50r" },
  forward25: { size: 4.5, headFollow: 0.6, motion: !0, seatR: 0.5, sideR: 0.25, label: "\u671D\u9762\u90E8\u65B9\u5411 0.25r" },
  forward45: { size: 4.5, headFollow: 0.6, motion: !0, seatR: 0.5, sideR: 0.45, label: "\u671D\u9762\u90E8\u65B9\u5411 0.45r" },
  forward65: { size: 4.5, headFollow: 0.6, motion: !0, seatR: 0.5, sideR: 0.65, label: "\u671D\u9762\u90E8\u65B9\u5411 0.65r" },
  backward25: { size: 4.5, headFollow: 0.6, motion: !0, seatR: 0.5, sideR: -0.25, label: "\u80CC\u79BB\u9762\u90E8\u65B9\u5411 0.25r" },
  standing: { size: 4.5, headFollow: 0.6, seatR: 0.5, sideR: 0.45, label: "\u7AD9\u7ACB\u68C0\u67E5 \xB7 \u671D\u9762\u90E8 0.45r" }
}, selected = "forward45", stadium = new Image();
stadium.src = "./assets/stadium-bg.webp";
stadium.onload = () => draw();
var sourceImages = Object.fromEntries(["head-angle-samples.png", "head-team-0.png", "head-team-1.png"].map((name) => {
  let image = new Image();
  return image.src = `./assets/${name}`, image.onload = () => draw(), [name, image];
}));
function sampleHead(side, num) {
  let sample = portrait_samples_default.teams[side]?.[num - 1];
  return sample ? { headSample: { ...sample, image: sourceImages[sample.source], normalized: !0 } } : null;
}
var W = 1920, H = 1080, L = 105, FIELD_W = 68, COLS = 19, ROWS = 11;
function project(x, y) {
  let t = y / FIELD_W, half = (560 + t * 260) * 0.82;
  return { x: W / 2 + (x / L - 0.5) * 2 * half, y: 300 + t * 560, s: 0.75 + t * 0.35 };
}
function line(points, close = !1) {
  ctx.beginPath(), points.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)), close && ctx.closePath(), ctx.stroke();
}
function drawPitch() {
  ctx.fillStyle = "#071324", ctx.fillRect(0, 0, W, H), stadium.complete && stadium.naturalWidth && ctx.drawImage(stadium, 0, 0, W, H);
  for (let i = 0; i < 12; i++) {
    let p = [project(L * i / 12, 0), project(L * (i + 1) / 12, 0), project(L * (i + 1) / 12, FIELD_W), project(L * i / 12, FIELD_W)];
    ctx.fillStyle = i % 2 ? "#2f7d32" : "#378c3a", ctx.beginPath(), p.forEach((v, j) => j ? ctx.lineTo(v.x, v.y) : ctx.moveTo(v.x, v.y)), ctx.closePath(), ctx.fill();
  }
  ctx.strokeStyle = "rgba(255,255,255,.78)", ctx.lineWidth = 3, line([project(0, 0), project(L, 0), project(L, FIELD_W), project(0, FIELD_W)], !0), line([project(L / 2, 0), project(L / 2, FIELD_W)]);
  for (let side of [0, 1]) {
    let gx = side ? L : 0, front = side ? L - 16.5 : 16.5, near = side ? L - 5.5 : 5.5;
    line([project(gx, 13.84), project(front, 13.84), project(front, 54.16), project(gx, 54.16)]), line([project(gx, 24.84), project(near, 24.84), project(near, 43.16), project(gx, 43.16)]);
  }
  let circle = [];
  for (let i = 0; i <= 40; i++) {
    let t = i / 40 * Math.PI * 2;
    circle.push(project(L / 2 + Math.cos(t) * 9.15, FIELD_W / 2 + Math.sin(t) * 9.15));
  }
  line(circle), ctx.strokeStyle = "rgba(255,255,255,.13)", ctx.lineWidth = 1;
  for (let x = 0; x < COLS; x++) line([project(L * x / COLS, 0), project(L * x / COLS, FIELD_W)]);
  for (let y = 0; y < ROWS; y++) line([project(0, FIELD_W * y / ROWS), project(L, FIELD_W * y / ROWS)]);
}
var players = [];
for (let side = 0; side < 2; side++) PLAYER_DATA.formations[0].cells.forEach(([col, row], i) => {
  let x = (side ? COLS - col - 0.5 : col + 0.5) * L / COLS, y = (row + 0.5) * FIELD_W / ROWS;
  players.push({ side, num: i + 1, x, y });
});
function draw() {
  if (!ctx) return;
  let variant = variants[selected], headDiameterR = variant.size;
  if (label.value = variant.label, document.querySelectorAll("[data-variant]").forEach((b) => b.classList.toggle("active", b.dataset.variant === selected)), drawPitch(), Object.values(sourceImages).some((image) => !image.complete || !image.naturalWidth)) {
    ctx.fillStyle = "#fff", ctx.font = "bold 34px system-ui", ctx.textAlign = "center", ctx.fillText("\u5934\u50CF\u8D44\u6E90\u52A0\u8F7D\u4E2D", W / 2, H / 2);
    return;
  }
  for (let p of players.slice().sort((a, b) => a.y - b.y)) {
    let s = project(p.x, p.y), r = 14 * s.s;
    ctx.fillStyle = "rgba(4,24,20,.55)", ctx.beginPath(), ctx.ellipse(s.x, s.y + 4 * s.s, r * 0.9, r * 0.26, 0, 0, Math.PI * 2), ctx.fill();
    let chosen = sampleHead(p.side, p.num), lean = variant.motion && chosen && { 2: 12, 4: -9, 7: -15, 8: 18, 9: 10, 11: -12 }[p.num] || 0, facing = variant.motion && [4, 8, 11].includes(p.num) && chosen ? p.side ? 1 : -1 : p.side ? -1 : 1, figure = prepareFootballFigure(s, r, { lean, bodyFaceX: facing }, { x: facing, y: 0 });
    drawFootballFigure(ctx, {
      radius: r,
      figure,
      side: p.side,
      num: p.num,
      goalkeeper: p.num === 1,
      headDiameterR,
      headAngleDegrees: figure.oriented.pose.lean * variant.headFollow,
      headSample: chosen?.headSample,
      headSeatR: variant.seatR,
      headSideR: variant.sideR
    });
  }
  drawSampleComparisons();
}
function drawSampleComparisons() {
  for (let num of [2, 7, 8]) {
    let canvas2 = document.getElementById(`sample-${num}`), c = canvas2?.getContext("2d");
    if (c) {
      c.fillStyle = "#245d3b", c.fillRect(0, 0, canvas2.width, canvas2.height), c.fillStyle = "#2b6842", c.fillRect(0, 200, canvas2.width, 100), c.strokeStyle = "rgba(255,255,255,.25)", c.lineWidth = 2, c.beginPath(), c.moveTo(0, 257), c.lineTo(canvas2.width, 257), c.stroke();
      for (let [index, x] of [180, 540].entries()) {
        let figure = prepareFootballFigure({ x, y: 251 }, 25, { lean: num === 8 ? 15 : num === 7 ? -12 : 0, bodyFaceX: num === 8 ? -1 : 1 }, { x: num === 8 ? -1 : 1, y: 0 }), chosen = sampleHead(0, num);
        drawFootballFigure(c, {
          radius: 25,
          figure,
          side: 0,
          num,
          headDiameterR: 4.5,
          headSample: chosen?.headSample,
          headSeatR: 0.5,
          headSideR: index ? 0.45 : 0,
          headAngleDegrees: figure.oriented.pose.lean * 0.6
        });
      }
    }
  }
}
document.querySelectorAll("[data-variant]").forEach((b) => b.addEventListener("click", () => {
  selected = b.dataset.variant, draw();
}));
window.addEventListener("load", draw);
setTimeout(draw, 250);
draw();
