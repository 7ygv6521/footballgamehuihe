// src/game/football-actions.js
var FOOTBALL_ACTIONS = Object.freeze({
  header_attack: "\u8FDB\u653B\u4E89\u9876",
  header_defend: "\u9632\u5B88\u4E89\u9876",
  header_miss: "\u4E89\u9876\u672A\u89E6\u7403",
  volley: "\u51CC\u7A7A\u5C04\u95E8",
  volley_miss: "\u51CC\u7A7A\u672A\u8E22\u5230",
  slide_win: "\u94F2\u7403\u593A\u5F97\u63A7\u5236",
  slide_loose: "\u94F2\u7403\u4F7F\u7403\u677E\u5F00",
  slide_miss: "\u94F2\u7403\u672A\u6210\u529F",
  feint_stay: "\u539F\u5730\u6643\u52A8\u62A4\u7403",
  feint_escape: "\u6643\u52A8\u540E\u53D8\u5411\u5E26\u79BB",
  feint_lost: "\u5047\u52A8\u4F5C\u88AB\u8BC6\u7834",
  double_press: "\u5939\u62A2\u4E3B\u62A2\u8005",
  double_support: "\u5939\u62A2\u534F\u9632\u8005",
  dispossessed: "\u88AB\u65AD\u7403\u540E\u8F6C\u8EAB",
  block_miss: "\u5C01\u5835\u672A\u6321\u4F4F",
  block_control: "\u5C01\u5835\u540E\u63A7\u7403",
  save_miss: "\u6251\u6551\u672A\u6321\u4F4F",
  mark_run: "\u76EF\u4EBA\u7AD9\u4F4D\u8C03\u6574",
  cover_run: "\u8865\u4F4D\u8DD1\u52A8",
  cut_lane_run: "\u6CBF\u771F\u5B9E\u7EBF\u8DEF\u5C01\u7EBF",
  support_run: "\u63A5\u5E94\u8DD1\u52A8",
  wide_support_run: "\u62C9\u8FB9\u8DD1\u52A8",
  receive_run: "\u8FCE\u7403\u8DD1\u52A8",
  forward_run: "\u524D\u63D2\u8DD1\u52A8",
  second_ball_run: "\u8DDF\u8FDB\u7B2C\u4E8C\u843D\u70B9",
  receive_miss: "\u6CA1\u6709\u63A5\u5230\u7403",
  keeper_release: "\u95E8\u5C06\u653E\u7403\u5230\u811A\u4E0B",
  keeper_second_claim: "\u95E8\u5C06\u4E8C\u6B21\u6536\u7403",
  followup_shot: "\u8DDF\u8FDB\u8865\u5C04",
  wall_pass: "\u4E8C\u8FC7\u4E00\u7B2C\u4E00\u811A",
  wall_return: "\u4E8C\u8FC7\u4E00\u56DE\u4F20"
}), clamp = (x) => Number.isFinite(x) ? Math.max(0, Math.min(1, x)) : 0, base = () => ({ lean: 0, shift: 0, lift: 0, lag: 0, head: 0, sway: 0, slideFoot: 0, squash: [1, 1] }), frame = (t, p3) => [t, { ...base(), ...p3 }], clips = {
  header_attack: [frame(0, { lean: -8, lift: -0.1 }), frame(0.22, { lean: -13, lift: -0.16, squash: [1.03, 0.91] }), frame(0.4, { lean: -12, lift: 1.1, lag: 0.08 }), frame(0.45, { lean: 25, lift: 1.16, head: 0.18, lag: -0.23 }), frame(0.62, { lean: 18, lift: 0.8, head: 0.08 }), frame(0.82, { lean: 9, lift: -0.18, squash: [1.07, 0.88] }), frame(1, {})],
  header_defend: [frame(0, { lean: -5, lift: -0.1 }), frame(0.22, { lean: -15, lift: -0.15, squash: [1.06, 0.9] }), frame(0.4, { lean: -18, lift: 1.08, head: -0.05, lag: 0.1 }), frame(0.45, { lean: 21, lift: 1.16, head: 0.12, lag: -0.2 }), frame(0.62, { lean: 11, lift: 0.8 }), frame(0.82, { lean: 6, lift: -0.16, squash: [1.08, 0.9] }), frame(1, {})],
  header_miss: [frame(0, { lean: -5, lift: -0.1 }), frame(0.23, { lean: -9, lift: -0.15 }), frame(0.43, { lean: -8, lift: 1.08, head: -0.04 }), frame(0.62, { lean: 3, lift: 0.85 }), frame(0.83, { lean: 7, lift: -0.17, squash: [1.05, 0.9] }), frame(1, {})],
  volley: [frame(0, { lean: 11, shift: 0.1 }), frame(0.26, { lean: -24, shift: -0.16, lift: 0.1, lag: 0.13 }), frame(0.45, { lean: 34, shift: 0.38, lift: 0.21, lag: -0.17, squash: [1.07, 0.96] }), frame(0.63, { lean: 41, shift: 0.39, lift: 0.12, head: 0.05 }), frame(0.84, { lean: 15, shift: 0.15, lift: -0.12 }), frame(1, {})],
  volley_miss: [frame(0, { lean: 11 }), frame(0.26, { lean: -24, shift: -0.16, lift: 0.1 }), frame(0.45, { lean: 36, shift: 0.36, lift: 0.21 }), frame(0.66, { lean: 48, shift: 0.31, lift: -0.12, head: 0.15 }), frame(0.85, { lean: 17, lift: -0.1 }), frame(1, {})],
  slide_win: [frame(0, { lean: 12, lift: -0.08 }), frame(0.14, { lean: -28, lift: -0.28, slideFoot: 0.3 }), frame(0.3, { lean: -70, lift: -0.65, slideFoot: 0.9 }), frame(0.45, { lean: -83, lift: -0.75, lag: 0.06, head: -0.02, slideFoot: 1, squash: [1.06, 0.96] }), frame(0.62, { lean: -78, lift: -0.74, slideFoot: 1 }), frame(0.76, { lean: -49, lift: -0.5, slideFoot: 0.9, squash: [1.03, 0.91] }), frame(0.88, { lean: -17, lift: -0.22, slideFoot: 0.45 }), frame(1, { lean: 7 })],
  slide_loose: [frame(0, { lean: 12, lift: -0.08 }), frame(0.14, { lean: -27, lift: -0.28, slideFoot: 0.3 }), frame(0.3, { lean: -69, lift: -0.65, slideFoot: 0.9 }), frame(0.45, { lean: -82, lift: -0.75, lag: 0.05, head: -0.02, slideFoot: 1, squash: [1.05, 0.96] }), frame(0.64, { lean: -79, lift: -0.74, slideFoot: 1 }), frame(0.78, { lean: -46, lift: -0.49, slideFoot: 0.85, squash: [1.03, 0.9] }), frame(0.9, { lean: -12, lift: -0.19, slideFoot: 0.35 }), frame(1, {})],
  slide_miss: [frame(0, { lean: 12, lift: -0.08 }), frame(0.14, { lean: -28, lift: -0.27, slideFoot: 0.3 }), frame(0.3, { lean: -68, lift: -0.65, slideFoot: 0.9 }), frame(0.45, { lean: -82, lift: -0.75, lag: 0.05, head: -0.02, slideFoot: 1, squash: [1.05, 0.96] }), frame(0.66, { lean: -80, lift: -0.74, slideFoot: 1 }), frame(0.79, { lean: -48, lift: -0.49, slideFoot: 0.85, squash: [1.03, 0.9] }), frame(0.91, { lean: -12, lift: -0.18, slideFoot: 0.3 }), frame(1, {})],
  feint_lost: [frame(0, { lean: 6 }), frame(0.26, { lean: -19, sway: -0.28, lag: 0.1 }), frame(0.45, { lean: 18, sway: 0.29 }), frame(0.61, { lean: -21, shift: -0.1, lift: -0.1, head: 0.1 }), frame(0.85, { lean: 9, head: -0.07 }), frame(1, { lean: 4 })],
  dispossessed: [frame(0, { lean: 9 }), frame(0.25, { lean: -18, shift: -0.13, lag: 0.1 }), frame(0.5, { lean: 7, head: -0.13, sway: 0.12 }), frame(0.75, { lean: 17, shift: 0.1, lag: -0.1 }), frame(1, { lean: 12 })],
  block_miss: [frame(0, { lean: 8 }), frame(0.25, { lean: 14, lift: -0.07 }), frame(0.45, { lean: 23, shift: 0.23, lift: -0.12, squash: [1.15, 0.88] }), frame(0.63, { lean: 26, shift: 0.18, head: 0.1 }), frame(1, {})],
  block_control: [frame(0, { lean: 8 }), frame(0.25, { lean: 14, lift: -0.07 }), frame(0.45, { lean: 19, shift: 0.19, lift: -0.12, squash: [1.12, 0.9] }), frame(0.65, { lean: 7, shift: 0.06, lift: -0.17, lag: -0.05 }), frame(0.83, { lean: 9, lift: -0.07 }), frame(1, { lean: 4 })],
  save_miss: [frame(0, { lean: 9, lift: -0.13, squash: [1.04, 0.92] }), frame(0.28, { lean: 20, lift: -0.1 }), frame(0.45, { lean: 65, shift: 0.34, lift: 0.34, lag: -0.2 }), frame(0.65, { lean: 76, shift: 0.26, lift: -0.2 }), frame(0.82, { lean: 34, lift: -0.24 }), frame(1, { lean: 8, lift: -0.05 })],
  receive_miss: [frame(0, { lean: 16, shift: 0.15 }), frame(0.35, { lean: 12, shift: 0.06 }), frame(0.6, { lean: -7, shift: -0.03, head: -0.1, sway: 0.06 }), frame(0.85, { lean: 7, head: -0.08 }), frame(1, {})],
  keeper_release: [frame(0, { lean: 3, lift: -0.06 }), frame(0.3, { lean: 15, lift: -0.13, head: 0.1, lag: -0.08 }), frame(0.45, { lean: 28, lift: -0.23, head: 0.16, lag: -0.11 }), frame(0.64, { lean: 18, lift: -0.13 }), frame(0.82, { lean: 6 }), frame(1, { lean: -7, shift: -0.05 })],
  keeper_second_claim: [frame(0, { lean: 20, shift: 0.17 }), frame(0.28, { lean: 25, lift: -0.16 }), frame(0.45, { lean: 43, lift: -0.32, head: 0.14, lag: -0.14, squash: [1.05, 0.91] }), frame(0.66, { lean: 28, lift: -0.24 }), frame(0.85, { lean: 8, lift: -0.1 }), frame(1, { lean: 3, lift: -0.06 })]
}, kick = [frame(0, { lean: 12, shift: 0.1 }), frame(0.26, { lean: -13, shift: -0.12, lag: 0.07 }), frame(0.45, { lean: 27, shift: 0.32, lag: -0.17, lift: 0.04 }), frame(0.64, { lean: 32, shift: 0.35, lag: -0.1 }), frame(0.84, { lean: 13, shift: 0.1 }), frame(1, {})];
clips.followup_shot = kick;
clips.wall_pass = kick;
clips.wall_return = kick;
function sampleFrames(frames, q) {
  let a = frames[0], b2 = frames.at(-1);
  for (let i = 1; i < frames.length; i++)
    if (q <= frames[i][0]) {
      a = frames[i - 1], b2 = frames[i];
      break;
    }
  let t = clamp((q - a[0]) / (b2[0] - a[0] || 1));
  t = t * t * (3 - 2 * t);
  let p3 = base();
  for (let k of ["lean", "shift", "lift", "lag", "head", "sway", "slideFoot"]) p3[k] = a[1][k] + (b2[1][k] - a[1][k]) * t;
  return p3.squash = a[1].squash.map((v, i) => v + (b2[1].squash[i] - v) * t), p3;
}
function sampleFootballPose(kind, q, options = {}) {
  q = clamp(q);
  let p3 = base();
  if (kind === "feint_stay" || kind === "feint_escape") {
    let end = kind === "feint_escape" ? 0.66 : 1, local = clamp(q / end), wave = Math.sin(local * Math.PI * 4) * Math.sin(local * Math.PI);
    if (p3.sway = wave * 0.52, p3.lean = wave * 20, p3.head = -wave * 0.2, p3.lift = -0.055 * Math.sin(local * Math.PI), p3.lag = -wave * 0.08, kind === "feint_escape" && q > 0.66) {
      let run = sampleFootballPose("forward_run", (q - 0.66) / 0.34, options), a = clamp((q - 0.66) / 0.12), t = a * a * (3 - 2 * a);
      for (let k of ["lean", "shift", "lift", "lag", "head", "sway", "slideFoot"]) run[k] *= t;
      return run;
    }
    return p3;
  }
  if (kind.endsWith("_run") || kind === "double_press" || kind === "double_support") {
    let phase = q * Math.PI * 6, pulse = Math.sin(phase), moving = options.moving !== !1, leaned = { mark_run: 8, cover_run: 13, cut_lane_run: 10, support_run: 11, wide_support_run: 10, receive_run: 12, forward_run: 19, second_ball_run: 20, double_press: 25, double_support: 15 }[kind] || 12;
    if (p3.lean = moving ? leaned + pulse * 3 : leaned * 0.35, p3.shift = moving ? 0.12 + pulse * 0.06 : 0, p3.lift = moving ? Math.abs(pulse) * 0.1 - 0.02 : -0.07, p3.lag = -0.06, p3.head = ["mark_run", "cover_run", "cut_lane_run", "double_support"].includes(kind) ? -0.1 : 0.02, p3.sway = ["mark_run", "wide_support_run", "double_support"].includes(kind) ? Math.sin(phase) * 0.09 : 0, q > 0.7 && kind === "double_press") {
      let t = (q - 0.7) / 0.3;
      p3.lean += t * 7, p3.lift -= t * 0.08;
    }
    return p3;
  }
  return clips[kind] ? sampleFrames(clips[kind], q) : p3;
}

// src/animation-atomic/press-scene.js
var beat = (time, atom, ball, people2, end) => ({ until: time / 1.25, atom, ball, people: people2, end, time }), PRESS_BEATS = Object.freeze([
  beat(0.16, "\u542F\u52A8", "\u63A7\u7403=\u84DD\u961F9\u53F7\uFF1B\u7403\u7559\u5728\u811A\u8FB9", "\u7EA2\u961F4\u53F7:\u9762\u5411\u6301\u7403\u8005\u8D77\u8DD1\u51C6\u5907\uFF1B\u84DD\u961F9\u53F7:\u539F\u5730\u89C2\u5BDF", "\u51C6\u5907\u63A5\u8FD1"),
  beat(0.56, "\u5FEB\u901F\u9760\u8FD1", "\u63A7\u7403=\u84DD\u961F9\u53F7\uFF1B\u7403\u4E0D\u79FB\u52A8", "\u7EA2\u961F4\u53F7:\u6CBF\u573A\u4E0A\u4F4D\u7F6E\u63A5\u8FD1\u81F3\u76F8\u90BB\u8303\u56F4\uFF1B\u84DD\u961F9\u53F7:\u4FDD\u6301\u539F\u683C", "\u63A5\u8FD1\u4F46\u672A\u89E6\u7403"),
  beat(0.82, "\u964D\u901F\u5C01\u7EBF", "\u63A7\u7403=\u84DD\u961F9\u53F7\uFF1B\u7403\u4ECD\u5728\u811A\u8FB9", "\u7EA2\u961F4\u53F7:\u51CF\u901F\u5E76\u9762\u5411\u6301\u7403\u8005\u7AD9\u7A33\uFF1B\u84DD\u961F9\u53F7:\u8F7B\u5FAE\u62A4\u7403\uFF0C\u4E0D\u79BB\u5F00\u539F\u683C", "\u5F62\u6210\u538B\u8FEB"),
  beat(1.25, "\u7A33\u4F4F", "\u63A7\u7403=\u84DD\u961F9\u53F7\uFF1B\u7403\u4E0D\u6362\u4E3B\u4EBA", "\u7EA2\u961F4\u53F7:\u4FDD\u6301\u5C01\u7EBF\uFF1B\u84DD\u961F9\u53F7:\u4FDD\u6301\u63A7\u7403", "\u7B49\u5F85\u4E0B\u4E00\u6B21\u6BD4\u8D5B\u51B3\u7B56")
]), clamp2 = (x) => Math.max(0, Math.min(1, x)), ease = (x) => (x = clamp2(x), x * x * (3 - 2 * x)), lerp = (a, b2, q) => a + (b2 - a) * ease(q);
function samplePressScene(time) {
  let t = Math.max(0, Math.min(1.25, time)), start = PRESS_BEATS[0].time, approach = PRESS_BEATS[1].time, settle = PRESS_BEATS[2].time, defenderX = t < start ? 61.5 : t < approach ? lerp(61.5, 57.5, (t - start) / (approach - start)) : t < settle ? lerp(57.5, 57.1, (t - approach) / (settle - approach)) : 57.1, defenderPose = t < start ? "start" : t < approach ? (t - start) % 0.24 < 0.12 ? "sprintLow" : "sprintHigh" : t < settle ? "brake" : "defend";
  return { actors: [
    { x: 54, y: 34, pose: t < approach ? "stand" : t < settle ? "shield" : "stand", dir: 1, num: "9", color: "#1e6fff" },
    { x: defenderX, y: 34, pose: defenderPose, dir: -1, num: "4", color: "#e53935" }
  ], ball: { x: 55.1, y: 34, z: 0 }, label: "\u903C\u62A2\u5230\u4F4D \xB7 \u5C1A\u672A\u62A2\u65AD \xB7 9\u53F7\u4ECD\u63A7\u5236\u7403", legacy: !0, beat: PRESS_BEATS.findIndex((b2) => t < b2.time) };
}

// src/animation-atomic/atomic-actions.js
var STRIDE_SECONDS = 0.52;
var ACTION_STORYBOARDS = Object.freeze({
  carry: { kept: [
    { until: 0.48 / 2.2, atom: "\u542F\u52A8\u89E6\u7403", ball: "\u63A7\u7403=\u811A\u8FB9\uFF1B\u672B\u5C3E\u7B2C\u4E00\u6B21\u8F7B\u63A8", people: "\u8FDB\u653B:\u59FF\u6001=\u542F\u52A8\uFF0C\u8F68\u8FF9=\u539F\u5730", end: "\u5F00\u59CB\u5E26\u7403" },
    { until: 1.02 / 2.2, atom: "\u63A8\u7403\u8FFD\u4E0A", ball: "\u8F68\u8FF9=\u5411\u524D\u5C0F\u5E45\u6EDA\u52A8", people: "\u8FDB\u653B:\u59FF\u6001=\u8DD1\uFF0C\u8F68\u8FF9=\u8FFD\u5411\u7403", end: "\u8FDB\u5165\u8FDE\u7EED\u63A8\u8FDB" },
    { until: 1.84 / 2.2, atom: "\u8FDE\u7EED\u89E6\u7403", ball: "\u63A7\u7403=\u6570\u6B21\u8F7B\u63A8\uFF0C\u59CB\u7EC8\u8FD1\u8EAB", people: "\u8FDB\u653B:\u59FF\u6001=\u8DD1\u4E0E\u89E6\u7403\u4EA4\u66FF\uFF0C\u8F68\u8FF9=\u5411\u524D", end: "\u5230\u8FBE\u65E2\u5B9A\u843D\u70B9" },
    { until: 1, atom: "\u505C\u7A33", ball: "\u63A7\u7403=\u6536\u5728\u8EAB\u524D", people: "\u8FDB\u653B:\u59FF\u6001=\u51CF\u901F\u7AD9\u7A33", end: "\u63A8\u8FDB\u5B8C\u6210" }
  ] },
  run: { kept: [
    { until: 0.17, atom: "\u542F\u52A8", ball: "\u65E0\u7403", people: "\u7403\u5458:\u59FF\u6001=\u8D77\u8DD1\uFF0C\u8F68\u8FF9=\u5411\u7A7A\u4F4D", end: "\u5F00\u59CB\u8DD1\u52A8" },
    { until: 0.4, atom: "\u52A0\u901F", ball: "\u65E0\u7403", people: "\u7403\u5458:\u59FF\u6001=\u52A0\u901F\u8DD1\uFF0C\u8F68\u8FF9=\u5411\u76EE\u7684\u5730", end: "\u8FDB\u5165\u8DD1\u52A8\u8282\u594F" },
    { until: 0.68, atom: "\u8DD1\u52A8", ball: "\u65E0\u7403", people: "\u7403\u5458:\u59FF\u6001=\u8DD1\uFF0C\u8F68\u8FF9=\u5DF2\u7ED9\u5B9A\u8DEF\u7EBF", end: "\u63A5\u8FD1\u76EE\u7684\u5730" },
    { until: 1, atom: "\u505C\u6B65", ball: "\u65E0\u7403", people: "\u7403\u5458:\u59FF\u6001=\u51CF\u901F\u7AD9\u7A33", end: "\u62B5\u8FBE\u5DF2\u7ED9\u5B9A\u4F4D\u7F6E" }
  ] },
  pass: { kept: [
    { until: 0.9 / 2.25, atom: "\u51C6\u5907", ball: "\u63A7\u7403=\u811A\u8FB9", people: "\u4F20\u7403\u8005:\u59FF\u6001=\u8C03\u6574\uFF1B\u63A5\u7403\u8005:\u59FF\u6001=\u7B49\u5F85", end: "\u51C6\u5907\u51FA\u7403" },
    { until: 1.01 / 2.25, atom: "\u89E6\u7403", ball: "\u89E6\u7403\u540E\u7ACB\u5373\u79BB\u811A", people: "\u4F20\u7403\u8005:\u59FF\u6001=\u51FA\u811A", end: "\u7403\u5F00\u59CB\u6EDA\u52A8" },
    { until: 1.7 / 2.25, atom: "\u9001\u51FA", ball: "\u8F68\u8FF9=\u9884\u5B9A\u5730\u9762\u4F20\u7403\u7EBF\u8DEF", people: "\u4F20\u7403\u8005:\u59FF\u6001=\u6536\u52BF\uFF1B\u63A5\u7403\u8005:\u59FF\u6001=\u8FCE\u7403", end: "\u62B5\u8FBE\u63A5\u7403\u8005" },
    { until: 1, atom: "\u6536\u52BF", ball: "\u63A7\u7403=\u63A5\u7403\u8005", people: "\u63A5\u7403\u8005:\u59FF\u6001=\u7F13\u51B2\u505C\u7403", end: "\u4F20\u7403\u5B8C\u6210" }
  ] },
  receive: { kept: [
    { until: 1.08 / 2.7, atom: "\u8FCE\u7403", ball: "\u8F68\u8FF9=\u5411\u63A5\u7403\u8005\u6EDA\u6765", people: "\u63A5\u7403\u8005:\u59FF\u6001=\u8FCE\u7403\uFF0C\u8F68\u8FF9=\u5C0F\u5E45\u63A5\u8FD1", end: "\u63A5\u89E6\u7403" },
    { until: 1.34 / 2.7, atom: "\u7F13\u51B2", ball: "\u63A7\u7403=\u7F13\u51B2\u51CF\u901F", people: "\u63A5\u7403\u8005:\u59FF\u6001=\u505C\u7403", end: "\u7403\u7559\u5728\u8EAB\u524D" },
    { until: 1.85 / 2.7, atom: "\u8F6C\u8EAB", ball: "\u63A7\u7403=\u811A\u8FB9", people: "\u63A5\u7403\u8005:\u59FF\u6001=\u8F6C\u5411", end: "\u9762\u5411\u540E\u7EED\u8DEF\u7EBF" },
    { until: 1, atom: "\u9886\u8D70", ball: "\u63A7\u7403=\u5411\u524D\u63A8\u51FA", people: "\u63A5\u7403\u8005:\u59FF\u6001=\u5E26\u7403\u79BB\u5F00", end: "\u5B8C\u6210\u63A5\u7403" }
  ] },
  press: { kept: PRESS_BEATS },
  tackle: { kept: [
    { until: 0.28 / 0.96, atom: "\u9760\u8FD1", ball: "\u63A7\u7403=\u539F\u6301\u7403\u8005", people: "\u9632\u5B88\u8005:\u59FF\u6001=\u5FEB\u901F\u9760\u8FD1", end: "\u8FDB\u5165\u63A5\u89E6\u8303\u56F4" },
    { until: 0.31 / 0.96, atom: "\u62A2\u5148\u89E6\u7403", ball: "\u63A7\u7403=\u62A2\u65AD\u8005", people: "\u9632\u5B88\u8005:\u59FF\u6001=\u77AC\u95F4\u6345\u7403", end: "\u7403\u6743\u5DF2\u6309\u7ED3\u679C\u8F6C\u79FB" },
    { until: 0.6 / 0.96, atom: "\u5E26\u79BB", ball: "\u63A7\u7403=\u62A2\u65AD\u8005", people: "\u62A2\u65AD\u8005:\u59FF\u6001=\u5E26\u7403\u79BB\u5F00\uFF1B\u539F\u6301\u7403\u8005:\u59FF\u6001=\u505C\u4E0B", end: "\u79BB\u5F00\u63A5\u89E6\u5904" },
    { until: 1, atom: "\u7ED3\u675F", ball: "\u63A7\u7403=\u62A2\u65AD\u8005", people: "\u4E24\u4EBA:\u59FF\u6001=\u7AD9\u7A33", end: "\u6309\u65E2\u5B9A\u7ED3\u679C\u7ED3\u675F" }
  ] },
  shoot: { goal: [
    { until: 1 / 2.04, atom: "\u52A9\u8DD1\u84C4\u529B", ball: "\u63A7\u7403=\u505C\u5728\u8D77\u811A\u70B9", people: "\u8FDB\u653B:\u59FF\u6001=\u5148\u52A9\u8DD1\u9760\u8FD1\uFF0C\u518D\u7AD9\u5B9A\u84C4\u529B", end: "\u671D\u7403\u95E8\u51C6\u5907" },
    { until: 1.08 / 2.04, atom: "\u51FA\u811A", ball: "\u63A7\u7403=\u89E6\u7403\u5373\u79BB\u811A", people: "\u8FDB\u653B:\u59FF\u6001=\u5927\u5E45\u524D\u6446\uFF0C\u8F68\u8FF9=\u539F\u5730", end: "\u7403\u7ACB\u5373\u98DE\u79BB" },
    { until: 1.49 / 2.04, atom: "\u98DE\u884C", ball: "\u8F68\u8FF9=\u5C04\u95E8\u8DEF\u7EBF\u2192\u7403\u95E8", people: "\u8FDB\u653B:\u59FF\u6001=\u6536\u52BF", end: "\u7403\u62B5\u8FBE\u7403\u95E8" },
    { until: 1, atom: "\u5165\u7F51", ball: "\u8F68\u8FF9=\u8FDB\u5165\u7403\u95E8", people: "\u8FDB\u653B:\u59FF\u6001=\u7AD9\u7A33", end: "\u9884\u7F6E\u8FDB\u7403\u7ED3\u679C" }
  ], wide: [
    { until: 1 / 2.04, atom: "\u52A9\u8DD1\u84C4\u529B", ball: "\u63A7\u7403=\u505C\u5728\u8D77\u811A\u70B9", people: "\u8FDB\u653B:\u59FF\u6001=\u5148\u52A9\u8DD1\u9760\u8FD1\uFF0C\u518D\u7AD9\u5B9A\u84C4\u529B", end: "\u671D\u7403\u95E8\u51C6\u5907" },
    { until: 1.08 / 2.04, atom: "\u51FA\u811A", ball: "\u63A7\u7403=\u89E6\u7403\u5373\u79BB\u811A", people: "\u8FDB\u653B:\u59FF\u6001=\u5927\u5E45\u524D\u6446\uFF0C\u8F68\u8FF9=\u539F\u5730", end: "\u7403\u7ACB\u5373\u98DE\u79BB" },
    { until: 1.49 / 2.04, atom: "\u98DE\u884C", ball: "\u8F68\u8FF9=\u5C04\u95E8\u8DEF\u7EBF\u2192\u95E8\u6846\u5916", people: "\u8FDB\u653B:\u59FF\u6001=\u6536\u52BF", end: "\u7403\u62B5\u8FBE\u95E8\u6846\u5916" },
    { until: 1, atom: "\u504F\u51FA", ball: "\u8F68\u8FF9=\u95E8\u6846\u5916\u843D\u70B9", people: "\u8FDB\u653B:\u59FF\u6001=\u7AD9\u7A33", end: "\u9884\u7F6E\u504F\u51FA\u7ED3\u679C" }
  ] },
  feint: { kept: [
    { until: 0.95 / 3.04, atom: "\u5E26\u7403\u63A5\u8FD1", ball: "\u63A7\u7403=\u8FD1\u8EAB", people: "\u8FDB\u653B\u4E0E\u9632\u5B88:\u59FF\u6001=\u76F8\u5411\u8DD1\u52A8", end: "\u53CC\u65B9\u8FDB\u5165\u5BF9\u6297\u8DDD\u79BB" },
    { until: 1.65 / 3.04, atom: "\u4E0A\u4E0B\u6643\u52A8", ball: "\u63A7\u7403=\u968F\u6301\u7403\u8005\u4E0A\u4E0B\u6446\u52A8", people: "\u8FDB\u653B:\u59FF\u6001=\u8FDE\u7EED\u53D8\u5411\uFF0C\u8F68\u8FF9=\u539F\u683C\u5185\u6643\u52A8\uFF1B\u9632\u5B88:\u59FF\u6001=\u8DDF\u968F", end: "\u9632\u5B88\u8005\u91CD\u5FC3\u88AB\u5E26\u504F" },
    { until: 2.65 / 3.04, atom: "\u89E6\u7403\u5E26\u79BB", ball: "\u63A7\u7403=\u968F\u6301\u7403\u8005\u5411\u524D\u63A8\u51FA", people: "\u8FDB\u653B:\u59FF\u6001=\u89E6\u7403\u540E\u8DD1\uFF0C\u8F68\u8FF9=\u7ED5\u5F00\u9632\u5B88\uFF1B\u9632\u5B88:\u59FF\u6001=\u5931\u4F4D", end: "\u901A\u8FC7\u9632\u5B88\u8005" },
    { until: 1, atom: "\u6446\u8131\u505C\u7A33", ball: "\u63A7\u7403=\u4FDD\u6301\u5728\u8EAB\u524D", people: "\u8FDB\u653B:\u59FF\u6001=\u51CF\u901F\u7AD9\u7A33\uFF1B\u9632\u5B88:\u59FF\u6001=\u505C\u4E0B", end: "\u4FDD\u6301\u63A7\u7403" }
  ], lost: [
    { until: 0.25, atom: "\u7B2C\u4E00\u6643", ball: "\u63A7\u7403=\u8EAB\u524D", people: "\u8FDB\u653B:\u59FF\u6001=\u5411\u5DE6\u8BD5\u63A2\uFF0C\u8F68\u8FF9=\u539F\u5730\uFF1B\u9632\u5B88:\u59FF\u6001=\u8DDF\u968F", end: "\u9632\u5B88\u4F5C\u51FA\u53CD\u5E94" },
    { until: 0.51, atom: "\u53CD\u5411\u6643", ball: "\u63A7\u7403=\u6362\u5411", people: "\u8FDB\u653B:\u59FF\u6001=\u5411\u53F3\u6643\u52A8\uFF0C\u8F68\u8FF9=\u539F\u5730\uFF1B\u9632\u5B88:\u59FF\u6001=\u7A33\u4F4F\u91CD\u5FC3", end: "\u672A\u9A97\u5F00\u9632\u5B88" },
    { until: 0.85, atom: "\u88AB\u622A\u7403", ball: "\u63A7\u7403=\u88AB\u9632\u5B88\u8005\u78B0\u8D70", people: "\u9632\u5B88:\u59FF\u6001=\u8FCE\u7403\uFF0C\u8F68\u8FF9=\u539F\u5730\uFF1B\u8FDB\u653B:\u59FF\u6001=\u5931\u53BB\u63A7\u5236", end: "\u7403\u6743\u6309\u9884\u7F6E\u7ED3\u679C\u8F6C\u79FB" },
    { until: 1, atom: "\u7ED3\u675F", ball: "\u63A7\u7403=\u9632\u5B88\u65B9", people: "\u8FDB\u653B:\u59FF\u6001=\u505C\u4E0B\uFF1B\u9632\u5B88:\u59FF\u6001=\u63A7\u5236\u7403", end: "\u8FDB\u653B\u5931\u8D25" }
  ] },
  rainbow: { kept: [
    { until: 0.19, atom: "\u811A\u540E\u8DDF\u6311\u9AD8", ball: "\u63A7\u7403=\u6311\u9AD8(\u811A\u540E\u8DDF\u5411\u540E\u6311)", people: "\u8FDB\u653B:\u59FF\u6001=\u8E22/\u6311\uFF0C\u8F68\u8FF9=\u539F\u5730\uFF1B\u9632\u5B88:\u59FF\u6001=\u7AD9\u7ACB", end: "\u7403\u79BB\u5730" },
    { until: 0.49, atom: "\u5F27\u7EBF\u524D\u534A\u6BB5", ball: "\u8F68\u8FF9=\u9AD8\u7403\u5F27\u7EBF \u8D77\u70B9\u2192\u9632\u5B88\u5934\u9876(\u6700\u9AD8\u70B9)", people: "\u8FDB\u653B:\u59FF\u6001=\u8DD1\uFF0C\u8F68\u8FF9=\u7ED5\u70B9\u5F27\u7EBF(\u7ED5\u9632\u5B88)\uFF0C\u7ED3\u675F=\u7ED5\u884C\u70B9\uFF1B\u9632\u5B88:\u59FF\u6001=\u7AD9\u7ACB", end: "\u7403\u98DE\u5230\u9632\u5B88\u5934\u9876" },
    { until: 0.81, atom: "\u5F27\u7EBF\u540E\u534A\u6BB5", ball: "\u8F68\u8FF9=\u9AD8\u7403\u5F27\u7EBF \u9632\u5B88\u5934\u9876\u2192\u8EAB\u540E\u843D\u70B9", people: "\u8FDB\u653B:\u59FF\u6001=\u8DD1\uFF0C\u8F68\u8FF9=\u7ED5\u70B9\u5F27\u7EBF(\u7ED5\u9632\u5B88\u7EE7\u7EED)\uFF0C\u7ED3\u675F=\u8EAB\u540E\u843D\u70B9\uFF1B\u9632\u5B88:\u59FF\u6001=\u7AD9\u7ACB\uFF0C\u8F68\u8FF9=\u539F\u5730", end: "\u4EBA\u7403\u5230\u8FBE\u9632\u5B88\u8EAB\u540E" },
    { until: 1, atom: "\u505C\u7403", ball: "\u63A7\u7403=\u505C\u811A\u5E95", people: "\u8FDB\u653B:\u59FF\u6001=\u505C\u7403\uFF0C\u8F68\u8FF9=\u843D\u70B9\uFF1B\u9632\u5B88:\u59FF\u6001=\u7AD9\u7ACB", end: "\u8FDB\u653B\u65B9\u7EE7\u7EED\u63A7\u7403" }
  ], lost: [
    { until: 0.19, atom: "\u811A\u540E\u8DDF\u6311\u9AD8", ball: "\u63A7\u7403=\u6311\u9AD8(\u811A\u540E\u8DDF\u5411\u540E\u6311)", people: "\u8FDB\u653B:\u59FF\u6001=\u8E22/\u6311\uFF0C\u8F68\u8FF9=\u539F\u5730\uFF1B\u9632\u5B88:\u59FF\u6001=\u7AD9\u7ACB", end: "\u7403\u79BB\u5730" },
    { until: 0.49, atom: "\u5F27\u7EBF\u524D\u534A\u6BB5", ball: "\u8F68\u8FF9=\u9AD8\u7403\u5F27\u7EBF \u8D77\u70B9\u2192\u9632\u5B88\u5934\u9876(\u6700\u9AD8\u70B9)", people: "\u8FDB\u653B:\u59FF\u6001=\u8DD1\uFF0C\u8F68\u8FF9=\u7ED5\u70B9\u5F27\u7EBF(\u7ED5\u9632\u5B88)\uFF0C\u7ED3\u675F=\u7ED5\u884C\u70B9\uFF1B\u9632\u5B88:\u59FF\u6001=\u7AD9\u7ACB", end: "\u7403\u98DE\u5230\u9632\u5B88\u5934\u9876" },
    { until: 0.67, atom: "\u5934\u7403\u89E3\u56F4", ball: "\u63A7\u7403=\u5934\u7403\u89E3\u56F4", people: "\u9632\u5B88:\u59FF\u6001=\u8DF3+\u5934\u7403\uFF0C\u8F68\u8FF9=\u539F\u5730\u8D77\u8DF3\uFF0C\u7ED3\u675F=\u539F\u5730\uFF1B\u8FDB\u653B:\u59FF\u6001=\u8DD1", end: "\u9632\u5B88\u8005\u5148\u89E6\u7403" },
    { until: 1, atom: "\u89E3\u56F4\u98DE\u884C", ball: "\u8F68\u8FF9=\u9AD8\u7403\u5F27\u7EBF \u9632\u5B88\u5934\u9876\u2192\u8FDB\u653B\u65B9\u8EAB\u540E(\u7EA65\u683C)", people: "\u9632\u5B88:\u59FF\u6001=\u7AD9\u7ACB\uFF0C\u8F68\u8FF9=\u539F\u5730\uFF1B\u8FDB\u653B:\u59FF\u6001=\u505C\u4E0B", end: "\u7403\u98DE\u79BB\u8FDB\u653B\u8005" }
  ] }
}), clamp3 = (x) => Math.max(0, Math.min(1, Number.isFinite(x) ? x : 0)), cycle = (seconds) => Math.max(0, seconds) / STRIDE_SECONDS % 1, smooth = (x) => (x = clamp3(x), x * x * (3 - 2 * x)), blend = (a, b2, w) => {
  w = smooth(w);
  let p3 = { ...a };
  for (let k of ["lean", "shift", "lift", "lag", "head", "sway", "slideFoot"]) p3[k] = (a[k] || 0) * (1 - w) + (b2[k] || 0) * w;
  return p3.squash = [0, 1].map((i) => (a.squash?.[i] ?? 1) * (1 - w) + (b2.squash?.[i] ?? 1) * w), p3;
}, kick2 = (time, contact, duration) => {
  let q = time < contact ? 0.45 * clamp3(time / Math.max(1e-3, contact)) : 0.45 + 0.55 * clamp3((time - contact) / Math.max(1e-3, duration - contact));
  return sampleFootballPose("wall_pass", q);
}, stride = (time) => sampleFootballPose("forward_run", cycle(time) / 3), touchPulse = (time, touches) => touches.reduce((m, t) => Math.max(m, Math.exp(-(((time - t) / 0.085) ** 2))), 0), RESULT_BEATS = {
  pass: {
    intercepted: [
      { until: 0.9 / 2.25, atom: "\u51C6\u5907\u51FA\u7403", ball: "\u63A7\u7403=\u4F20\u7403\u8005\u811A\u8FB9", people: "\u4F20\u7403\u8005:\u8C03\u6574\u5E76\u8F6C\u5411\u76EE\u6807\uFF1B\u5BF9\u624B:\u770B\u7403\u8DEF", end: "\u51C6\u5907\u89E6\u7403" },
      { until: 1.3 / 2.25, atom: "\u4F20\u7403\u79BB\u811A", ball: "\u6CBF\u5DF2\u5B9A\u5730\u9762\u7403\u8DEF\u6EDA\u5411\u62E6\u622A\u683C", people: "\u4F20\u7403\u8005:\u590D\u7528\u4F20\u7403\u51FA\u811A\uFF1B\u5BF9\u624B:\u8FCE\u7403", end: "\u5BF9\u624B\u78B0\u5230\u7403" },
      { until: 1.8 / 2.25, atom: "\u5BF9\u624B\u63A7\u5236", ball: "\u7403\u6539\u53D8\u4E3A\u9884\u5B9A\u62E6\u622A\u540E\u7684\u7403\u8DEF", people: "\u5BF9\u624B:\u7F13\u51B2\u5E76\u63A7\u5236\uFF1B\u63A5\u5E94\u8005:\u672A\u78B0\u5230", end: "\u7403\u6743\u6309\u5DF2\u5B9A\u7ED3\u679C\u8F6C\u79FB" },
      { until: 1, atom: "\u7ED3\u675F", ball: "\u7403\u5728\u5BF9\u624B\u8EAB\u524D", people: "\u53CC\u65B9:\u6536\u52BF", end: "\u4F20\u7403\u88AB\u622A" }
    ],
    misplaced: [
      { until: 0.9 / 2.25, atom: "\u51C6\u5907\u51FA\u7403", ball: "\u63A7\u7403=\u4F20\u7403\u8005\u811A\u8FB9", people: "\u4F20\u7403\u8005:\u8C03\u6574\u76EE\u6807", end: "\u51C6\u5907\u89E6\u7403" },
      { until: 1.2 / 2.25, atom: "\u4F20\u7403\u79BB\u811A", ball: "\u6CBF\u9884\u5B9A\u504F\u5DEE\u8DEF\u7EBF\u6EDA\u52A8", people: "\u4F20\u7403\u8005:\u590D\u7528\u4F20\u7403\u51FA\u811A", end: "\u7403\u79BB\u811A" },
      { until: 1.8 / 2.25, atom: "\u504F\u79BB\u76EE\u6807", ball: "\u7403\u9010\u6E10\u504F\u5411\u65E0\u4EBA\u843D\u70B9", people: "\u63A5\u5E94\u8005:\u89C2\u5BDF\u4F46\u672A\u63A5\u89E6", end: "\u672A\u5230\u961F\u53CB\u811A\u8FB9" },
      { until: 1, atom: "\u7ED3\u675F", ball: "\u7403\u5230\u5DF2\u5B9A\u504F\u5DEE\u4F4D\u7F6E", people: "\u53CC\u65B9:\u6536\u52BF", end: "\u4F20\u7403\u4F20\u504F" }
    ]
  },
  shoot: {
    high: [{ until: 1 / 2.04, atom: "\u84C4\u529B", ball: "\u7403\u5728\u811A\u8FB9", people: "\u5C04\u624B:\u51C6\u5907\u8D77\u811A", end: "\u51C6\u5907\u89E6\u7403" }, { until: 1.15 / 2.04, atom: "\u89E6\u7403", ball: "\u7403\u7ACB\u5373\u5411\u4E0A\u98DE\u51FA", people: "\u5C04\u624B:\u524D\u503E\u968F\u6446", end: "\u7403\u79BB\u811A" }, { until: 1.49 / 2.04, atom: "\u9AD8\u51FA\u6A2A\u6881", ball: "\u6CBF\u5DF2\u5B9A\u9AD8\u7403\u8DEF\u8D8A\u8FC7\u7403\u95E8\u4E0A\u65B9", people: "\u5C04\u624B:\u770B\u5411\u7403\u95E8", end: "\u672A\u8FDB\u7403" }, { until: 1, atom: "\u7ED3\u675F", ball: "\u7403\u5728\u95E8\u4E0A\u65B9\u8D8A\u8FC7", people: "\u5C04\u624B:\u6536\u52BF", end: "\u5C04\u9AD8" }],
    saved: [{ until: 1 / 2.04, atom: "\u84C4\u529B", ball: "\u7403\u5728\u811A\u8FB9", people: "\u5C04\u624B:\u51C6\u5907\uFF1B\u95E8\u5C06:\u5F20\u81C2", end: "\u51C6\u5907\u89E6\u7403" }, { until: 1.2 / 2.04, atom: "\u5C04\u95E8", ball: "\u6CBF\u5DF2\u5B9A\u7403\u8DEF\u98DE\u5411\u95E8\u5C06", people: "\u5C04\u624B:\u524D\u503E\u968F\u6446\uFF1B\u95E8\u5C06:\u770B\u7403", end: "\u7403\u63A5\u8FD1\u95E8\u5C06" }, { until: 1.49 / 2.04, atom: "\u53CC\u81C2\u6251\u6551", ball: "\u7403\u5728\u9884\u5B9A\u89E6\u70B9\u88AB\u95E8\u5C06\u78B0\u5230", people: "\u95E8\u5C06:\u4F38\u53CC\u81C2\u6251\u6551", end: "\u5C04\u95E8\u88AB\u6251" }, { until: 1, atom: "\u7ED3\u675F", ball: "\u7403\u5728\u95E8\u5C06\u8EAB\u524D", people: "\u5C04\u624B:\u6536\u52BF\uFF1B\u95E8\u5C06:\u63A7\u5236\u7403", end: "\u6251\u6551\u6210\u529F" }],
    blocked: [{ until: 1 / 2.04, atom: "\u84C4\u529B", ball: "\u7403\u5728\u811A\u8FB9", people: "\u5C04\u624B:\u51C6\u5907\uFF1B\u9632\u5B88\u8005:\u5C01\u7EBF", end: "\u51C6\u5907\u89E6\u7403" }, { until: 1.28 / 2.04, atom: "\u5C04\u95E8", ball: "\u6CBF\u5DF2\u5B9A\u7403\u8DEF\u98DE\u5411\u5C01\u5835\u8005", people: "\u5C04\u624B:\u524D\u503E\u968F\u6446", end: "\u7403\u63A5\u8FD1\u9632\u5B88\u8005" }, { until: 1.64 / 2.04, atom: "\u6321\u51FA", ball: "\u7403\u5728\u9884\u5B9A\u89E6\u70B9\u53CD\u5F39", people: "\u9632\u5B88\u8005:\u8EAB\u4F53\u6321\u7403", end: "\u539F\u5C04\u95E8\u7403\u8DEF\u88AB\u6539\u53D8" }, { until: 1, atom: "\u7ED3\u675F", ball: "\u6CBF\u5DF2\u5B9A\u53CD\u5F39\u8DEF\u7EBF\u6EDA\u52A8", people: "\u53CC\u65B9:\u6536\u52BF", end: "\u5C04\u95E8\u88AB\u5C01\u5835" }]
  },
  tackle: {
    loose: [{ until: 0.28 / 0.96, atom: "\u5FEB\u901F\u63A5\u8FD1", ball: "\u539F\u63A7\u7403\u8005\u811A\u8FB9", people: "\u9632\u5B88\u8005:\u77ED\u4FC3\u4E0A\u62A2", end: "\u8FDB\u5165\u63A5\u89E6\u8303\u56F4" }, { until: 0.31 / 0.96, atom: "\u6345\u7403", ball: "\u89E6\u7403\u540E\u7ACB\u5373\u5F39\u5F00", people: "\u9632\u5B88\u8005:\u4F38\u8EAB\u89E6\u7403", end: "\u7403\u53D8\u677E" }, { until: 0.6 / 0.96, atom: "\u5F39\u5411\u7A7A\u683C", ball: "\u6CBF\u9884\u5B9A\u65B9\u5411\u6EDA\u52A8", people: "\u53CC\u65B9:\u53CA\u65F6\u6536\u6B65", end: "\u65E0\u4EBA\u63A7\u5236" }, { until: 1, atom: "\u7ED3\u675F", ball: "\u7403\u5728\u9884\u7F6E\u7A7A\u683C", people: "\u53CC\u65B9:\u7AD9\u7A33", end: "\u540E\u7EED\u4E89\u62A2\u53E6\u7B97" }],
    miss: [{ until: 0.28 / 0.96, atom: "\u5FEB\u901F\u63A5\u8FD1", ball: "\u539F\u63A7\u7403\u8005\u811A\u8FB9", people: "\u9632\u5B88\u8005:\u77ED\u4FC3\u4E0A\u62A2", end: "\u8FDB\u5165\u63A5\u89E6\u8303\u56F4" }, { until: 0.31 / 0.96, atom: "\u6251\u7A7A", ball: "\u7EE7\u7EED\u968F\u539F\u63A7\u7403\u8005\u524D\u8FDB", people: "\u9632\u5B88\u8005:\u672A\u78B0\u7403", end: "\u539F\u4EBA\u7EE7\u7EED\u63A7\u7403" }, { until: 0.6 / 0.96, atom: "\u5E26\u79BB", ball: "\u968F\u539F\u63A7\u7403\u8005\u79BB\u5F00", people: "\u539F\u63A7\u7403\u8005:\u5E26\u7403\uFF1B\u9632\u5B88\u8005:\u6536\u8EAB", end: "\u53CC\u65B9\u5206\u5F00" }, { until: 1, atom: "\u7ED3\u675F", ball: "\u5728\u539F\u63A7\u7403\u8005\u811A\u8FB9", people: "\u53CC\u65B9:\u7AD9\u7A33", end: "\u4E0D\u589E\u52A0\u786C\u76F4" }]
  }
}, actionBeats = (action, outcome) => RESULT_BEATS[action]?.[outcome] || ACTION_STORYBOARDS[action]?.[outcome] || ACTION_STORYBOARDS[action]?.kept || [];
function sampleActionPose(action, seconds, { duration = 1.3, contactAt = null, touches = [], outcome = "kept" } = {}) {
  let time = Math.max(0, seconds), end = Math.max(0.12, duration), contact = contactAt ?? end * 0.33;
  if (action === "carry") {
    let p3 = stride(time), pulse = touchPulse(time, touches);
    return p3.lean = 10 + 3 * Math.sin(time / STRIDE_SECONDS * Math.PI * 2) + pulse * 11, p3.shift += pulse * 0.15, p3.head = (p3.head || 0) - pulse * 0.09, p3;
  }
  if (action === "shoot") {
    let p3 = kick2(time, contact, end), wind = Math.sin(Math.PI * clamp3(time / contact));
    return p3.lean -= time < contact ? 22 * wind : 0, p3.lean += time >= contact ? 28 * Math.exp(-(((time - contact) / 0.22) ** 2)) : 0, p3.shift += time >= contact ? 0.15 * Math.exp(-(((time - contact) / 0.18) ** 2)) : 0, p3.squash = [1.04, 1 - 0.08 * Math.exp(-(((time - contact) / 0.18) ** 2))], p3;
  }
  if (action === "feint") {
    let feintEnd = Math.min(end * 0.69, end - 0.12), phase = time / STRIDE_SECONDS * Math.PI * 2;
    if (time >= feintEnd) {
      let q = clamp3((time - feintEnd) / (end - feintEnd)), tail = outcome === "lost" ? sampleFootballPose("feint_lost", q) : stride(time - feintEnd);
      return blend(sampleFootballPose("feint_stay", 0.5), tail, q);
    }
    let envelope = Math.sin(Math.PI * clamp3(time / feintEnd));
    return {
      lean: Math.sin(phase) * 23 * envelope,
      shift: Math.sin(phase) * 0.29 * envelope,
      lift: -0.04 * envelope,
      lag: -0.08 * Math.sin(phase) * envelope,
      head: -0.19 * Math.sin(phase) * envelope,
      sway: 0.48 * Math.sin(phase) * envelope,
      slideFoot: 0,
      squash: [1, 1]
    };
  }
  if (action === "rainbow") {
    if (time < contact) {
      let p3 = kick2(time, contact, end), u = clamp3(time / contact);
      return p3.lean = u < 0.66 ? -12 + 4 * u : -9 + 34 * smooth((u - 0.66) / 0.34), p3.shift = u < 0.66 ? -0.17 : 0.24 * smooth((u - 0.66) / 0.34), p3.head = u < 0.66 ? -0.12 : 0.14 * smooth((u - 0.66) / 0.34), p3;
    }
    let run = stride(time - contact), start = smooth((time - contact) / (end * 0.12));
    return outcome === "lost" ? time < end * 0.67 ? blend(kick2(contact, contact, end), run, start) : blend(run, sampleFootballPose("mark_run", 0, { moving: !1 }), (time - end * 0.67) / (end * 0.33)) : time < end * 0.81 ? blend(kick2(contact, contact, end), run, start) : blend(run, sampleFootballPose("block_control", 1), (time - end * 0.81) / (end * 0.19));
  }
  return sampleFootballPose("mark_run", 0, { moving: !1 });
}

// src/animation-atomic/kick-motion.js
var clamp4 = (x) => Math.max(0, Math.min(1, x)), ease2 = (x) => (x = clamp4(x), x * x * (3 - 2 * x)), mix = (a, b2, u) => a + (b2 - a) * u, CURVES = {
  pass: [
    [0, { lean: 2, lift: -0.02, head: -0.05, width: 1 }],
    [0.24, { lean: 3, lift: -0.08, head: -0.07, width: 0.9 }],
    [0.4, { lean: -11, shift: -0.1, lift: -0.12, head: -0.12, width: 0.78 }],
    [0.45, { lean: 14, shift: 0.17, lift: -0.08, head: 0.02, width: 0.88 }],
    [0.61, { lean: 15, shift: 0.16, lift: -0.04, head: 0.06, width: 0.94 }],
    [0.78, { lean: 7, shift: 0.07, lift: -0.02, head: 0.01, width: 1 }],
    [1, { lean: 2, lift: -0.02, width: 1 }]
  ],
  shoot: [
    [0, { lean: 3, lift: -0.03, head: -0.05, width: 1 }],
    [0.22, { lean: 2, lift: -0.1, head: -0.08, width: 0.91 }],
    [0.4, { lean: -17, shift: -0.17, lift: -0.16, head: -0.15, width: 0.77 }],
    [0.45, { lean: 21, shift: 0.24, lift: -0.1, head: 0.01, width: 0.92 }],
    [0.6, { lean: 25, shift: 0.25, lift: -0.03, head: 0.06, width: 1.02 }],
    [0.79, { lean: 9, shift: 0.09, lift: -0.04, head: 0.02, width: 1 }],
    [1, { lean: 3, lift: -0.03, width: 1 }]
  ]
};
function sampleKickMotion(time, { contact, end, kind = "pass", windup, volley = !1 }) {
  let first = Math.max(0, contact - (windup ?? (kind === "pass" ? 0.38 : 0.52))), phase = time < first ? 0 : time < contact ? 0.45 * clamp4((time - first) / Math.max(1e-3, contact - first)) : 0.45 + 0.55 * clamp4((time - contact) / Math.max(1e-3, end - contact)), keys = CURVES[kind], i = Math.max(0, keys.findIndex((k) => k[0] >= phase)), a = keys[Math.max(0, i - 1)], b2 = keys[i] || keys.at(-1), u = a === b2 ? 0 : ease2((phase - a[0]) / (b2[0] - a[0])), p3 = {};
  for (let k of ["lean", "shift", "lift", "head", "width"]) p3[k] = mix(a[1][k] || 0, b2[1][k] || 0, u);
  return volley && (p3.lift += 0.08 * Math.sin(Math.PI * clamp4(phase / 0.7)), p3.lean -= 3), { ...p3, lag: 0, sway: 0, slideFoot: 0, squash: [1, 1], shiftX: p3.shift, shiftY: p3.lift, headX: p3.head, kick: !0 };
}
function sampleKickCue(time, { contact, point: point3, kind = "pass" }) {
  let interval = kind === "shoot" ? 0.075 : 0.065, weight = 1 - Math.abs(time - contact) / interval;
  return weight > 0 ? { point: point3, weight: weight * weight, kind } : null;
}

// src/animation-atomic/facing.js
var clamp5 = (x) => Math.max(0, Math.min(1, x)), smooth2 = (x) => {
  let u = clamp5(x);
  return u * u * (3 - 2 * u);
}, turn = (q, from, to, start, end) => from + (to - from) * smooth2((q - start) / (end - start)), face = (pose2, body, head2 = body, side = 1) => ({ ...pose2, bodyFaceX: body, bodyFaceY: side, faceX: head2 });

// src/animation-atomic/basic-scenes.js
var clamp6 = (x) => Math.max(0, Math.min(1, x)), ease3 = (x) => {
  let u = clamp6(x);
  return u * u * (3 - 2 * u);
}, easeOut = (x) => 1 - (1 - clamp6(x)) ** 2, lerp2 = (a, b2, u) => a + (b2 - a) * u, point = (a, b2, u) => ({ x: lerp2(a.x, b2.x, ease3(u)), y: lerp2(a.y, b2.y, ease3(u)) }), roll = (a, b2, u) => ({ x: lerp2(a.x, b2.x, easeOut(u)), y: lerp2(a.y, b2.y, easeOut(u)), z: 0 }), fraction = (q, a, b2) => clamp6((q - a) / (b2 - a)), hold = (x, y, z = 0) => ({ x, y, z }), fly = (a, b2, u, arc) => ({ x: lerp2(a.x, b2.x, clamp6(u)), y: lerp2(a.y, b2.y, clamp6(u)), z: lerp2(a.z || 0, b2.z || 0, clamp6(u)) + arc * 4 * clamp6(u) * (1 - clamp6(u)) }), pose = (key, q) => sampleFootballPose(key, clamp6(q)), still = () => pose("mark_run", 0), beat2 = (until, atom, ball, people2, end) => ({ until, atom, ball, people: people2, end }), poseKeys = (keys, q) => {
  let u = clamp6(q), a = keys.findLast((k) => k[0] <= u) || keys[0], b2 = keys.find((k) => k[0] > u) || a, w = a === b2 ? 0 : ease3((u - a[0]) / (b2[0] - a[0])), p3 = still();
  for (let key of ["lean", "shift", "lift", "lag", "head", "sway"]) p3[key] = lerp2(a[1][key] || 0, b2[1][key] || 0, w);
  return p3;
}, contactPose = (q, t, { lean = 25, reverse = !1 } = {}) => poseKeys([[0, { lean: 2 }], [Math.max(0, t - 0.12), { lean: reverse ? -10 : 11, shift: -0.05 }], [t, { lean: reverse ? -lean : lean, shift: 0.23, head: 0.1 }], [Math.min(1, t + 0.16), { lean: reverse ? -lean * 0.8 : lean * 0.8, shift: 0.15 }], [1, { lean: 3 }]], q), NEW_SCENES = [
  { id: "9", name: "\u9AD8\u7403\u4F20\u7403", action: "loftPass", duration: 2.25, description: "\u5730\u9762\u63A7\u7403\u540E\u4E00\u6B21\u6311\u8D77\uFF1B\u7403\u6CBF\u9884\u7F6E\u9AD8\u5EA6\u548C\u843D\u70B9\u98DE\u884C\uFF0C\u63A5\u7403\u6216\u4F20\u504F\u5206\u522B\u64AD\u653E\u3002", outcomes: [["accurate", "\u4F20\u5230\u63A5\u5E94\u70B9"], ["misplaced", "\u4F20\u504F"]] },
  { id: "10", name: "\u8FB9\u8DEF\u4F20\u4E2D", action: "cross", duration: 2.2, description: "\u590D\u7528\u5730\u9762\u4F20\u7403\u7684\u8FCE\u7403\u3001\u51FA\u811A\u4E0E\u6536\u52BF\uFF0C\u53EA\u6309\u65E2\u5B9A\u7ED3\u679C\u6539\u53D8\u4F20\u7403\u65B9\u5411\u3001\u9AD8\u5EA6\u548C\u843D\u70B9\u3002", outcomes: [["accurate", "\u4F20\u4E2D\u5230\u4F4D"], ["misplaced", "\u4F20\u4E2D\u504F\u51FA"]] },
  { id: "11", name: "\u5927\u811A\u89E3\u56F4", action: "clearance", duration: 1.85, description: "\u4ED3\u4FC3\u8C03\u6574\u540E\u5927\u529B\u51FA\u7403\uFF1B\u7403\u98DE\u5411\u5DF2\u5B9A\u524D\u573A\u843D\u70B9\u6216\u8FB9\u7EBF\u3002", outcomes: [["far", "\u89E3\u56F4\u5230\u524D\u573A"], ["out", "\u89E3\u56F4\u51FA\u754C"]] },
  { id: "12", name: "\u5730\u9762\u62E6\u622A", action: "intercept", duration: 1.65, description: "\u9632\u5B88\u8005\u53EA\u63A5\u89E6\u5B9E\u9645\u7ECF\u8FC7\u6240\u5728\u683C\u7684\u5730\u6EDA\u7403\uFF1B\u5C55\u793A\u63A7\u5236\u3001\u5F39\u5F00\u4E0E\u6F0F\u8FC7\u3002", outcomes: [["control", "\u62E6\u4E0B\u5E76\u63A7\u5236"], ["rebound", "\u78B0\u7403\u5F39\u5F00"], ["miss", "\u672A\u78B0\u5230"]] },
  { id: "13", name: "\u5C04\u95E8\u5C01\u5835", action: "block", duration: 1.6, description: "\u5148\u6709\u5C04\u95E8\u7403\u8DEF\uFF0C\u518D\u64AD\u653E\u5C01\u5835\u8005\u7684\u5B9E\u9645\u63A5\u89E6\u6216\u6F0F\u8FC7\u3002", outcomes: [["blocked", "\u5C01\u5835\u5F39\u5F00"], ["miss", "\u5C01\u5835\u6F0F\u8FC7"]] },
  { id: "14", name: "\u677E\u7403\u62A2\u5148\u63A7\u5236", action: "looseBall", duration: 1.55, description: "\u65E0\u4EBA\u63A7\u7403\u65F6\u4E24\u4EBA\u77ED\u4FC3\u63A5\u8FD1\uFF1B\u9884\u5148\u786E\u5B9A\u8C01\u5148\u78B0\u5230\uFF0C\u53E6\u4E00\u4EBA\u53CA\u65F6\u505C\u6B65\u3002", outcomes: [["blue", "\u84DD\u65B9\u5148\u63A7\u5236"], ["red", "\u7EA2\u65B9\u5148\u63A7\u5236"]] },
  { id: "15", name: "\u9AD8\u7403\u63A5\u7403", action: "aerialReceive", duration: 1.65, description: "\u8FCE\u63A5\u4E0B\u843D\u9AD8\u7403\uFF0C\u4EE5\u5934\u8EAB\u7F13\u51B2\u548C\u7403\u901F\u53D8\u5316\u8868\u8FBE\u63A5\u7A33\u6216\u6F0F\u7403\u3002", outcomes: [["controlled", "\u63A5\u7A33\u9AD8\u7403"], ["miss", "\u6CA1\u6709\u63A5\u5230"]] },
  { id: "16", name: "\u4E89\u9876\u5934\u7403", action: "header", duration: 1.9, description: "\u653B\u5B88\u53CC\u65B9\u4E89\u540C\u4E00\u9AD8\u7403\uFF1B\u8FDB\u653B\u9876\u95E8\u3001\u9632\u5B88\u89E3\u56F4\u548C\u5747\u672A\u9876\u5230\u6709\u5404\u81EA\u7403\u8DEF\u3002", outcomes: [["attack", "\u8FDB\u653B\u5934\u7403"], ["defend", "\u9632\u5B88\u89E3\u56F4"], ["miss", "\u53CC\u65B9\u672A\u9876\u5230"]] },
  { id: "17", name: "\u6ED1\u94F2", action: "slide", duration: 1.8, description: "\u9632\u5B88\u8005\u8D34\u5730\u6CBF\u7403\u8DEF\u6ED1\u884C\uFF1B\u94F2\u5230\u3001\u6345\u677E\u4E0E\u94F2\u7A7A\u5206\u522B\u6F14\u51FA\u3002\u4EBA\u7269\u4ECD\u4E0D\u753B\u811A\u3002", outcomes: [["win", "\u94F2\u5230\u5E76\u63A7\u5236"], ["loose", "\u6345\u6210\u677E\u7403"], ["miss", "\u94F2\u7A7A"]] },
  { id: "18", name: "\u51CC\u7A7A\u5C04\u95E8", action: "volley", duration: 1.9, description: "\u7403\u843D\u5411\u8EAB\u4F53\u4E0B\u7F18\u5916\u4FA7\u65F6\u8D77\u811A\uFF0C\u4ECD\u5904\u7A7A\u4E2D\uFF1B\u89E6\u7403\u4E0E\u8E22\u7A7A\u6CBF\u5404\u81EA\u9884\u7F6E\u7403\u8DEF\u64AD\u653E\u3002", outcomes: [["shot", "\u51CC\u7A7A\u51FB\u4E2D"], ["miss", "\u51CC\u7A7A\u8E22\u7A7A"]] }
], COMMON = {
  loftPass: [beat2(0.25, "\u8FCE\u7403\u8C03\u6574", "\u63A7\u7403=\u51FA\u7403\u70B9", "\u4F20\u7403\u8005:\u8F6C\u5411\u9884\u5B9A\u843D\u70B9\uFF0C\u539F\u5730", "\u51C6\u5907\u6311\u4F20"), beat2(0.53, "\u6311\u9AD8\u79BB\u811A", "\u89E6\u7403\u5373\u79BB\u811A\uFF0C\u9AD8\u7403\u5F27\u7EBF\u524D\u534A\u6BB5", "\u4F20\u7403\u8005:\u51FA\u7403\u5E76\u6536\u52BF", "\u7403\u5728\u7A7A\u4E2D"), beat2(0.84, "\u9AD8\u7403\u98DE\u884C", "\u8F68\u8FF9=\u65E2\u5B9A\u5F27\u7EBF\u540E\u534A\u6BB5", "\u4F20\u7403\u8005:\u539F\u5730\u770B\u5411\u843D\u70B9", "\u62B5\u8FBE\u5DF2\u5B9A\u843D\u70B9")],
  cross: [beat2(0.25, "\u8FB9\u8DEF\u8F6C\u8EAB", "\u63A7\u7403=\u8FB9\u8DEF\u51FA\u7403\u70B9", "\u4F20\u4E2D\u8005:\u4FA7\u8EAB\u671D\u5411\u7981\u533A\uFF0C\u539F\u5730", "\u671D\u9884\u5B9A\u63A5\u5E94\u70B9"), beat2(0.53, "\u4F20\u4E2D\u51FA\u7403", "\u89E6\u7403\u5373\u79BB\u811A\uFF0C\u7403\u5411\u7981\u533A\u5347\u8D77", "\u4F20\u4E2D\u8005:\u8F6C\u4F53\u51FA\u7403", "\u7403\u6A2A\u5411\u98DE\u884C"), beat2(0.8, "\u98DE\u8D8A\u7981\u533A", "\u8F68\u8FF9=\u65E2\u5B9A\u6A2A\u5411\u5F27\u7EBF", "\u4F20\u4E2D\u8005:\u539F\u5730\u6536\u52BF", "\u62B5\u8FBE\u9884\u5B9A\u533A\u57DF")],
  clearance: [beat2(0.23, "\u6025\u4FC3\u8C03\u6574", "\u63A7\u7403=\u89E3\u56F4\u70B9", "\u89E3\u56F4\u8005:\u8F6C\u5411\u51FA\u7403\u65B9\u5411\uFF0C\u77ED\u6682\u84C4\u52BF", "\u51C6\u5907\u5927\u811A"), beat2(0.42, "\u5927\u529B\u89E3\u56F4", "\u89E6\u7403\u5373\u9AD8\u901F\u79BB\u811A", "\u89E3\u56F4\u8005:\u660E\u663E\u524D\u503E\u5E76\u6536\u52BF", "\u7403\u98DE\u79BB\u5371\u9669\u533A"), beat2(0.8, "\u89E3\u56F4\u98DE\u884C", "\u8F68\u8FF9=\u65E2\u5B9A\u8FDC\u7AEF\u6216\u8FB9\u7EBF", "\u89E3\u56F4\u8005:\u539F\u5730\u7AD9\u7A33", "\u63A5\u8FD1\u843D\u70B9")],
  intercept: [beat2(0.18, "\u770B\u89C1\u7403\u8DEF", "\u5730\u9762\u4F20\u7403\u6CBF\u5DF2\u5B9A\u7EBF\u8DEF\u6EDA\u6765", "\u9632\u5B88\u8005:\u8F6C\u5411\u7403\u7ECF\u8FC7\u7684\u683C\u5B50", "\u7B49\u5F85\u63A5\u89E6"), beat2(0.55, "\u8FCE\u7403\u63A5\u89E6", "\u7403\u62B5\u8FBE\u9632\u5B88\u8005\u6240\u5728\u683C", "\u9632\u5B88\u8005:\u4FA7\u8EAB\u4F38\u5411\u7403", "\u5230\u8FBE\u63A5\u89E6\u70B9")],
  block: [beat2(0.26, "\u5C04\u95E8\u51FA\u811A", "\u7403\u4ECE\u5C04\u624B\u8EAB\u524D\u98DE\u51FA", "\u5C04\u624B:\u51FA\u811A\uFF1B\u5C01\u5835\u8005:\u8F6C\u5411\u771F\u5B9E\u7403\u8DEF", "\u7403\u98DE\u5411\u5C01\u5835\u4F4D\u7F6E"), beat2(0.54, "\u5C01\u5835\u63A5\u89E6", "\u7403\u62B5\u8FBE\u5C01\u5835\u4F4D\u7F6E", "\u5C01\u5835\u8005:\u4FA7\u8EAB\u62E6\u7403\u6216\u8D76\u5230\u672A\u78B0\u5230", "\u7ED3\u679C\u5DF2\u5B9A")],
  looseBall: [beat2(0.22, "\u53D1\u73B0\u65E0\u4EBA\u63A7\u7403", "\u7403=\u505C\u5728\u7A7A\u683C", "\u53CC\u65B9:\u77ED\u4FC3\u542F\u52A8\uFF0C\u671D\u7403\u63A5\u8FD1", "\u8FDB\u5165\u4E89\u62A2\u8DDD\u79BB"), beat2(0.5, "\u62A2\u5148\u89E6\u7403", "\u7403\u7559\u5728\u9884\u5B9A\u63A5\u89E6\u70B9", "\u8D62\u5BB6:\u9996\u5148\u89E6\u7403\uFF1B\u53E6\u4E00\u4EBA:\u51CF\u901F", "\u8D62\u5BB6\u5DF2\u5B9A")],
  aerialReceive: [beat2(0.27, "\u9762\u5411\u6765\u7403", "\u7403=\u4ECE\u753B\u9762\u5DE6\u4FA7\u5411\u63A5\u7403\u8005\u4E0B\u964D", "\u63A5\u7403\u8005:\u5934\u4E0E\u8EAF\u5E72\u4E00\u540C\u671D\u5DE6\uFF0C\u5411\u7403\u8FCE\u53BB", "\u5230\u8FBE\u8EAB\u4F53\u524D"), beat2(0.52, "\u8EAB\u4F53\u89E6\u7403", "\u7403\u62B5\u8FBE\u63A5\u7403\u70B9", "\u63A5\u7403\u8005:\u4FDD\u6301\u671D\u5411\u6765\u7403\uFF0C\u7F13\u51B2\u6216\u6F0F\u63A5", "\u5B9E\u9645\u63A5\u89E6\u7ED3\u679C\u5DF2\u5B9A")],
  header: [beat2(0.27, "\u5224\u65AD\u843D\u70B9", "\u7403=\u671D\u653B\u5B88\u53CC\u65B9\u4E4B\u95F4\u4E0B\u964D", "\u8FDB\u653B\u8005\u3001\u9632\u5B88\u8005:\u9760\u8FD1\u5404\u81EA\u4E89\u9876\u4F4D\u7F6E", "\u51C6\u5907\u8D77\u8DF3"), beat2(0.47, "\u4E89\u9876\u63A5\u89E6", "\u7403\u62B5\u8FBE\u9884\u5B9A\u5934\u7403\u70B9", "\u53CC\u65B9:\u8D77\u8DF3\uFF1B\u9884\u5B9A\u80DC\u8005\u5148\u89E6\u7403\uFF0C\u53E6\u4E00\u4EBA\u665A\u534A\u62CD", "\u5934\u7403\u7ED3\u679C\u5DF2\u5B9A")],
  slide: [beat2(0.25, "\u964D\u4F4E\u91CD\u5FC3", "\u7403=\u968F\u539F\u63A7\u7403\u8005\u524D\u884C", "\u9632\u5B88\u8005:\u671D\u7403\u8DEF\u964D\u4F4E\u91CD\u5FC3", "\u51C6\u5907\u6ED1\u94F2"), beat2(0.48, "\u8D34\u5730\u6ED1\u884C", "\u7403\u5230\u8FBE\u9884\u5B9A\u4EA4\u6C47\u70B9", "\u9632\u5B88\u8005:\u8EAB\u4F53\u6A2A\u5411\u8D34\u5730\u6ED1\u5230\u63A5\u89E6\u5904\uFF1B\u63A7\u7403\u8005:\u7EF4\u6301\u539F\u8DEF\u7EBF", "\u5B9E\u9645\u63A5\u89E6\u5DF2\u5B9A")],
  volley: [beat2(0.24, "\u5BF9\u51C6\u6765\u7403", "\u7403=\u5C1A\u672A\u843D\u5730\uFF0C\u5411\u5C04\u624B\u98DE\u6765", "\u5C04\u624B:\u8FCE\u7403\u8C03\u6574\uFF0C\u51C6\u5907\u8D77\u811A", "\u51C6\u5907\u51CC\u7A7A\u51FB\u7403"), beat2(0.43, "\u8FCE\u7403\u6446\u52A8", "\u7403=\u5728\u8EAB\u4F53\u4E0B\u7F18\u5916\u4FA7\u4ECD\u9AD8\u4E8E\u5730\u9762", "\u5C04\u624B:\u590D\u7528\u5C04\u95E8\u8EAB\u4F53\u52A8\u4F5C\uFF0C\u89E6\u7403\u6216\u8E22\u7A7A", "\u5B9E\u9645\u63A5\u89E6\u5DF2\u5B9A")]
}, END = {
  loftPass: { accurate: [beat2(1, "\u5230\u4F4D", "\u7403=\u843D\u5230\u9884\u5B9A\u63A5\u5E94\u70B9", "\u63A5\u5E94\u8005:\u8FCE\u7403\uFF1B\u4F20\u7403\u8005:\u6536\u52BF", "\u63A5\u5E94\u4E0B\u4E00\u52A8\u4F5C\u53E6\u7B97")], misplaced: [beat2(1, "\u4F20\u504F", "\u7403=\u843D\u5230\u9884\u5B9A\u504F\u5DEE\u4F4D\u7F6E", "\u63A5\u5E94\u8005:\u672A\u78B0\u5230\uFF1B\u4F20\u7403\u8005:\u6536\u52BF", "\u4F20\u504F\u7ED3\u679C")] },
  cross: { accurate: [beat2(1, "\u4F20\u4E2D\u5230\u4F4D", "\u7403=\u5230\u8FBE\u65E2\u5B9A\u7981\u533A\u63A5\u5E94\u70B9", "\u63A5\u5E94\u8005:\u7B49\u5F85\u540E\u7EED\u52A8\u4F5C", "\u4E0D\u9884\u6F14\u5934\u7403")], misplaced: [beat2(1, "\u4F20\u4E2D\u504F\u51FA", "\u7403=\u5230\u8FBE\u5DF2\u5B9A\u504F\u5DEE\u4F4D\u7F6E", "\u63A5\u5E94\u8005:\u672A\u78B0\u5230", "\u7ED3\u679C\u5DF2\u5B9A")] },
  clearance: { far: [beat2(1, "\u524D\u573A\u843D\u70B9", "\u7403=\u5230\u8FBE\u5DF2\u5B9A\u524D\u573A\u4F4D\u7F6E", "\u89E3\u56F4\u8005:\u539F\u5730\u7AD9\u7A33", "\u4E0D\u9884\u8BBE\u8C01\u62FF\u7403")], out: [beat2(1, "\u8D8A\u8FC7\u8FB9\u7EBF", "\u7403=\u6CBF\u65E2\u5B9A\u8DEF\u7EBF\u98DE\u51FA\u8FB9\u7EBF", "\u89E3\u56F4\u8005:\u539F\u5730\u7AD9\u7A33", "\u89E3\u56F4\u51FA\u754C")] },
  intercept: { control: [beat2(0.77, "\u7F13\u51B2\u63A7\u5236", "\u7403=\u88AB\u78B0\u6162\u5E76\u7559\u5728\u8EAB\u524D", "\u9632\u5B88\u8005:\u5411\u7403\u7F13\u51B2", "\u83B7\u5F97\u9884\u5B9A\u7403\u6743"), beat2(1, "\u505C\u7A33", "\u7403=\u9632\u5B88\u8005\u811A\u8FB9", "\u9632\u5B88\u8005:\u7AD9\u7A33", "\u62E6\u622A\u5B8C\u6210")], rebound: [beat2(0.77, "\u89E6\u7403\u5F39\u5F00", "\u7403=\u4ECE\u63A5\u89E6\u70B9\u6CBF\u65E2\u5B9A\u65B9\u5411\u5F39\u51FA", "\u9632\u5B88\u8005:\u89E6\u7403\u540E\u6536\u52BF", "\u5F62\u6210\u9884\u5B9A\u5F39\u7403"), beat2(1, "\u7403\u7EE7\u7EED\u8FD0\u52A8", "\u7403=\u6CBF\u5B9E\u9645\u5F39\u7403\u7EBF\u8DEF\u98DE\u79BB", "\u9632\u5B88\u8005:\u7AD9\u7A33", "\u7403\u4E0D\u81EA\u52A8\u5F52\u5C5E")], miss: [beat2(0.77, "\u672A\u78B0\u5230", "\u7403=\u7EE7\u7EED\u539F\u59CB\u4F20\u7403\u7EBF\u8DEF", "\u9632\u5B88\u8005:\u4F38\u8EAB\u672A\u53CA", "\u539F\u7403\u8DEF\u4E0D\u53D8"), beat2(1, "\u6F0F\u8FC7", "\u7403=\u7EE7\u7EED\u98DE\u5411\u539F\u843D\u70B9", "\u9632\u5B88\u8005:\u7AD9\u7A33", "\u672A\u62E6\u622A")] },
  block: { blocked: [beat2(0.78, "\u6321\u51FA", "\u7403=\u4ECE\u5B9E\u9645\u63A5\u89E6\u70B9\u53CD\u5F39", "\u5C01\u5835\u8005:\u6321\u7403\u540E\u6062\u590D", "\u53CD\u5F39\u7403\u53E6\u6309\u9884\u5B9A\u7ED3\u679C\u5904\u7406"), beat2(1, "\u7403\u98DE\u79BB", "\u7403=\u6CBF\u5DF2\u5B9A\u5F39\u7403\u7EBF\u8DEF\u8FD0\u52A8", "\u5C04\u624B\u3001\u5C01\u5835\u8005:\u7AD9\u7A33", "\u5C01\u5835\u5B8C\u6210")], miss: [beat2(0.78, "\u7403\u901A\u8FC7", "\u7403=\u7EE7\u7EED\u539F\u5C04\u95E8\u7EBF\u8DEF", "\u5C01\u5835\u8005:\u4F38\u8EAB\u672A\u53CA", "\u5C04\u95E8\u7ED3\u679C\u4E0D\u53D8"), beat2(1, "\u5230\u8FBE\u7ED3\u679C", "\u7403=\u6CBF\u539F\u7EBF\u8DEF\u98DE\u5411\u9884\u5B9A\u7ED3\u679C", "\u53CC\u65B9:\u7AD9\u7A33", "\u672A\u5C01\u5835")] },
  looseBall: { blue: [beat2(0.76, "\u84DD\u65B9\u5E26\u79BB", "\u7403=\u84DD\u65B9\u89E6\u7403\u540E\u5411\u7A7A\u4F4D\u63A8\u51FA", "\u84DD\u65B9:\u8FFD\u7403\uFF1B\u7EA2\u65B9:\u5236\u52A8", "\u79BB\u5F00\u4EA4\u6C47\u5904"), beat2(1, "\u53D6\u5F97\u63A7\u5236", "\u7403=\u84DD\u65B9\u8EAB\u524D", "\u53CC\u65B9:\u5404\u81EA\u7AD9\u5728\u5DF2\u5B9A\u4F4D\u7F6E", "\u7403\u6743\u5F52\u84DD\u65B9")], red: [beat2(0.76, "\u7EA2\u65B9\u5E26\u79BB", "\u7403=\u7EA2\u65B9\u89E6\u7403\u540E\u5411\u7A7A\u4F4D\u63A8\u51FA", "\u7EA2\u65B9:\u8FFD\u7403\uFF1B\u84DD\u65B9:\u5236\u52A8", "\u79BB\u5F00\u4EA4\u6C47\u5904"), beat2(1, "\u53D6\u5F97\u63A7\u5236", "\u7403=\u7EA2\u65B9\u8EAB\u524D", "\u53CC\u65B9:\u5404\u81EA\u7AD9\u5728\u5DF2\u5B9A\u4F4D\u7F6E", "\u7403\u6743\u5F52\u7EA2\u65B9")] },
  aerialReceive: { controlled: [beat2(0.76, "\u8F6C\u8EAB\u9886\u7403", "\u7403=\u4ECE\u8EAB\u4F53\u524D\u4E0B\u964D\u5E76\u51CF\u901F", "\u63A5\u7403\u8005:\u5E26\u7740\u7403\u6CBF\u77ED\u5F27\u7EBF\u8F6C\u8EAB\uFF0C\u5934\u4E0E\u8EAF\u5E72\u540C\u5411", "\u7403\u843D\u5728\u8EAB\u524D"), beat2(1, "\u505C\u7A33", "\u7403=\u9884\u5B9A\u63A7\u5236\u4F4D\u7F6E", "\u63A5\u7403\u8005:\u9762\u5411\u524D\u8FDB\u65B9\u5411\u7AD9\u7A33", "\u63A5\u7403\u5B8C\u6210")], miss: [beat2(0.76, "\u6F0F\u7403", "\u7403=\u672A\u6539\u53D8\u7684\u4E0B\u843D\u8F68\u8FF9", "\u63A5\u7403\u8005:\u4ECD\u671D\u6765\u7403\u65B9\u5411\uFF0C\u672A\u78B0\u5230\u7403", "\u7403\u7EE7\u7EED\u8FD0\u52A8"), beat2(1, "\u56DE\u770B\u7403", "\u7403=\u6CBF\u5B9E\u9645\u6F0F\u7403\u8F68\u8FF9\u79BB\u5F00", "\u63A5\u7403\u8005:\u5C0F\u6B65\u8C03\u6574\u8EAB\u4F53\uFF0C\u8F6C\u5411\u79BB\u5F00\u7684\u7403", "\u6CA1\u6709\u63A5\u5230")] },
  header: { attack: [beat2(0.76, "\u9876\u5411\u7403\u95E8", "\u7403=\u6CBF\u65E2\u5B9A\u5934\u7403\u653B\u95E8\u7EBF\u8DEF\u98DE\u51FA", "\u8FDB\u653B\u8005:\u9876\u7403\u6536\u52BF\uFF1B\u9632\u5B88\u8005:\u843D\u5730", "\u5934\u7403\u5DF2\u51FA"), beat2(1, "\u53CC\u65B9\u843D\u5730", "\u7403=\u7EE7\u7EED\u6CBF\u65E2\u5B9A\u7403\u8DEF\u8FD0\u52A8", "\u53CC\u65B9:\u8FD4\u56DE\u5DF2\u5B9A\u4F4D\u7F6E", "\u5C04\u95E8\u7ED3\u679C\u53E6\u7B97")], defend: [beat2(0.76, "\u9632\u5B88\u89E3\u56F4", "\u7403=\u6CBF\u65E2\u5B9A\u89E3\u56F4\u7EBF\u8DEF\u98DE\u51FA", "\u9632\u5B88\u8005:\u9876\u7403\u6536\u52BF\uFF1B\u8FDB\u653B\u8005:\u843D\u5730", "\u9632\u5B88\u5148\u78B0\u5230"), beat2(1, "\u53CC\u65B9\u843D\u5730", "\u7403=\u7EE7\u7EED\u6CBF\u89E3\u56F4\u7EBF\u8DEF\u8FD0\u52A8", "\u53CC\u65B9:\u8FD4\u56DE\u5DF2\u5B9A\u4F4D\u7F6E", "\u89E3\u56F4\u5B8C\u6210")], miss: [beat2(0.76, "\u5747\u672A\u9876\u5230", "\u7403=\u6CBF\u539F\u4E0B\u843D\u7EBF\u8DEF\u901A\u8FC7", "\u53CC\u65B9:\u843D\u5730", "\u65E0\u4EBA\u89E6\u7403"), beat2(1, "\u7403\u843D\u4E0B", "\u7403=\u7EE7\u7EED\u65E2\u5B9A\u7EBF\u8DEF", "\u53CC\u65B9:\u8FD4\u56DE\u5DF2\u5B9A\u4F4D\u7F6E", "\u7B49\u5F85\u540E\u7EED\u4E8B\u4EF6")] },
  slide: { win: [beat2(0.74, "\u94F2\u5230\u63A7\u5236", "\u7403=\u9632\u5B88\u8005\u89E6\u7403\u540E\u7559\u5728\u8EAB\u524D", "\u9632\u5B88\u8005:\u6ED1\u884C\u7ED3\u675F\uFF1B\u539F\u6301\u7403\u8005:\u505C\u4E0B", "\u7403\u6743\u6309\u7ED3\u679C\u8F6C\u79FB"), beat2(1, "\u8D77\u8EAB", "\u7403=\u9632\u5B88\u8005\u63A7\u5236", "\u9632\u5B88\u8005:\u8D77\u8EAB\uFF0C\u505C\u5728\u5DF2\u5B9A\u7EC8\u70B9", "\u94F2\u65AD\u6210\u529F")], loose: [beat2(0.74, "\u6345\u6210\u677E\u7403", "\u7403=\u4ECE\u63A5\u89E6\u70B9\u5F39\u5411\u65E2\u5B9A\u7A7A\u683C", "\u9632\u5B88\u8005:\u6ED1\u884C\u7ED3\u675F", "\u7403\u65E0\u4EBA\u63A7\u5236"), beat2(1, "\u8D77\u8EAB", "\u7403=\u6CBF\u65E2\u5B9A\u7EBF\u8DEF\u6EDA\u52A8", "\u9632\u5B88\u8005:\u539F\u5730\u8D77\u8EAB", "\u677E\u7403\u53E6\u7B97")], miss: [beat2(0.74, "\u94F2\u7A7A", "\u7403=\u7EE7\u7EED\u8DDF\u539F\u6301\u7403\u8005\u524D\u884C", "\u9632\u5B88\u8005:\u6ED1\u8FC7\u4EA4\u6C47\u70B9\uFF1B\u6301\u7403\u8005:\u7EE7\u7EED\u63A8\u8FDB", "\u65E0\u4EBA\u89E6\u7403"), beat2(1, "\u8D77\u8EAB", "\u7403=\u539F\u6301\u7403\u8005\u63A7\u5236", "\u9632\u5B88\u8005:\u5DF2\u5B9A\u7EC8\u70B9\u8D77\u8EAB", "\u94F2\u7A7A")] },
  volley: { shot: [beat2(0.74, "\u89E6\u7403\u5373\u98DE", "\u7403=\u7ACB\u5373\u6539\u4E3A\u65E2\u5B9A\u5C04\u95E8\u8F68\u8FF9", "\u5C04\u624B:\u660E\u663E\u968F\u6446\u3001\u6536\u52BF", "\u7403\u5DF2\u5C04\u51FA"), beat2(1, "\u7403\u98DE\u5411\u7ED3\u679C", "\u7403=\u6CBF\u9884\u7F6E\u7403\u8DEF\u98DE\u884C", "\u5C04\u624B:\u7AD9\u7A33", "\u5C04\u95E8\u7ED3\u679C\u53E6\u7B97")], miss: [beat2(0.74, "\u8E22\u7A7A", "\u7403=\u7EE7\u7EED\u539F\u98DE\u884C\u8F68\u8FF9", "\u5C04\u624B:\u6446\u52A8\u843D\u7A7A", "\u672A\u89E6\u7403"), beat2(1, "\u7403\u98DE\u79BB", "\u7403=\u6CBF\u539F\u8F68\u8FF9\u79BB\u5F00", "\u5C04\u624B:\u7AD9\u7A33", "\u51CC\u7A7A\u5931\u8D25")] }
}, isNewAction = (action) => Object.hasOwn(COMMON, action);
function newActionBeats(action, outcome) {
  return [...COMMON[action] || [], ...END[action]?.[outcome] || []];
}
function sampleNewScene(action, seconds, duration, outcome) {
  let q = clamp6(seconds / duration), f3 = (a, b2) => fraction(q, a, b2), r = (key, x = f3(0, 1)) => pose(key, x), actor = hold(55, 34), defender = null, ball = hold(56, 34), actorPose = still(), defenderPose = still(), target = { x: 1, y: 0 }, defenderDirection = { x: -1, y: 0 }, extras = [], label = "", ballOwner = "flight", slideDefender = !1;
  switch (action) {
    case "loftPass": {
      actor = hold(35, 34);
      let good = outcome === "accurate", end = good ? hold(77.2, 32) : hold(78, 42);
      extras = good ? [{ point: q < 0.84 ? point(hold(80, 33), hold(78, 32), f3(0.42, 0.84)) : hold(78, 32), side: 0, num: 11, direction: { x: -1, y: 0 }, pose: q < 0.84 ? r("receive_run", q) : r("block_control", f3(0.84, 1)) }] : [], actorPose = sampleKickMotion(q, { contact: 0.25, end: 0.78, kind: "pass" }), ball = q < 0.25 ? hold(36, 34) : q < 0.84 ? fly(hold(36, 34), end, f3(0.25, 0.84), 4.2) : end, ballOwner = q < 0.25 ? "actor" : q >= 0.84 && good ? "receiver" : "flight", label = good ? "\u9AD8\u7403\u5230\u8FBE\u5DF2\u5B9A\u63A5\u5E94\u70B9" : "\u9AD8\u7403\u4F20\u504F\uFF0C\u63A5\u5E94\u8005\u672A\u78B0\u5230";
      break;
    }
    case "cross": {
      actor = hold(76, 49), target = { x: 1, y: -0.65 };
      let good = outcome === "accurate", end = good ? hold(92, 34) : hold(100, 47);
      extras = good ? [{ point: q < 0.8 ? point(hold(94, 35), hold(92, 34), f3(0.4, 0.8)) : hold(92, 34), side: 0, num: 11, direction: { x: -1, y: 1 }, pose: q < 0.8 ? r("receive_run", q) : r("block_control", f3(0.8, 1)) }] : [], actorPose = sampleKickMotion(q, { contact: 0.25, end: 0.77, kind: "pass" }), ball = q < 0.25 ? hold(77, 49) : q < 0.8 ? fly(hold(77, 49), end, f3(0.25, 0.8), 3.4) : end, ballOwner = q < 0.25 ? "actor" : q >= 0.8 && good ? "receiver" : "flight", label = good ? "\u4F20\u4E2D\u5230\u4F4D\uFF1B\u540E\u7EED\u4E89\u9876\u53E6\u7B97" : "\u4F20\u4E2D\u504F\u79BB\u9884\u5B9A\u63A5\u5E94\u70B9";
      break;
    }
    case "clearance": {
      actor = hold(28, 34), defender = hold(23, 34), defenderPose = r("double_press", 0.25);
      let end = outcome === "out" ? hold(69, -2) : hold(77, 20);
      actorPose = sampleKickMotion(q, { contact: 0.23, end: 0.7, kind: "shoot" }), ball = q < 0.23 ? hold(29, 34) : q < 0.8 ? fly(hold(29, 34), end, f3(0.23, 0.8), 4.2) : end, ballOwner = q < 0.23 ? "actor" : "flight", label = outcome === "out" ? "\u89E3\u56F4\u98DE\u51FA\u8FB9\u7EBF" : "\u5927\u811A\u89E3\u56F4\u5230\u524D\u573A";
      break;
    }
    case "intercept": {
      let defenderEnd = outcome === "miss" ? hold(57, 39) : hold(54, 34);
      actor = hold(33, 34), defender = q < 0.55 ? point(hold(59, 40), defenderEnd, f3(0.18, 0.55)) : defenderEnd, actorPose = sampleKickMotion(q, { contact: 0.18, end: 0.67, kind: "pass" }), defenderPose = q < 0.55 ? r("cut_lane_run", f3(0.18, 0.55)) : outcome === "miss" ? r("block_miss", f3(0.55, 1)) : contactPose(q, 0.55, { lean: 26 }), ball = q < 0.18 ? hold(34, 34) : q < 0.55 ? roll(hold(34, 34), hold(54, 34), f3(0.18, 0.55)) : outcome === "control" ? roll(hold(54, 34), hold(55, 34), f3(0.55, 0.8)) : outcome === "rebound" ? roll(hold(54, 34), hold(63, 29), f3(0.55, 0.9)) : roll(hold(54, 34), hold(78, 34), f3(0.55, 0.95)), ball.z = 0, ballOwner = q < 0.18 ? "actor" : q >= 0.55 && outcome === "control" ? "defender" : "flight", label = outcome === "control" ? "\u9632\u5B88\u8005\u62E6\u622A\u5E76\u63A7\u5236" : outcome === "rebound" ? "\u78B0\u7403\u540E\u5F39\u5411\u65E2\u5B9A\u4F4D\u7F6E" : "\u9632\u5B88\u8005\u6CA1\u6709\u78B0\u5230\u7403";
      break;
    }
    case "block": {
      let defenderEnd = outcome === "miss" ? hold(91, 39) : hold(88, 34);
      actor = hold(76, 34), defender = q < 0.54 ? point(hold(93, 42), defenderEnd, f3(0.26, 0.54)) : defenderEnd, actorPose = sampleKickMotion(q, { contact: 0.26, end: 0.67, kind: "shoot" }), defenderPose = q < 0.54 ? r("cover_run", f3(0.26, 0.54)) : outcome === "miss" ? r("block_miss", f3(0.54, 1)) : contactPose(q, 0.54, { lean: 35, reverse: !0 }), ball = q < 0.26 ? hold(77, 34) : q < 0.54 ? fly(hold(77, 34), hold(88, 34, 1), f3(0.26, 0.54), 0.65) : outcome === "blocked" ? fly(hold(88, 34, 1), hold(82, 40), f3(0.54, 0.95), 0.75) : fly(hold(88, 34, 1), hold(105, 34, 1.6), f3(0.54, 0.95), 0.4), ballOwner = q < 0.26 ? "actor" : "flight", label = outcome === "blocked" ? "\u5C04\u95E8\u88AB\u5C01\uFF0C\u7403\u6309\u65E2\u5B9A\u7ED3\u679C\u5F39\u5F00" : "\u5C01\u5835\u8005\u6CA1\u6709\u78B0\u5230\u5C04\u95E8";
      break;
    }
    case "looseBall": {
      let blue = outcome === "blue", meet = q < 0.5 ? f3(0, 0.5) : 1, go = f3(0.5, 0.82);
      actor = q < 0.5 ? point(hold(47, 36), blue ? hold(53, 34.5) : hold(52, 35.5), meet) : blue ? point(hold(53, 34.5), hold(58, 38), go) : point(hold(52, 35.5), hold(52.8, 35.7), f3(0.5, 0.68)), defender = q < 0.5 ? point(hold(61, 32), blue ? hold(56, 32.8) : hold(54.5, 34), meet) : blue ? point(hold(56, 32.8), hold(55.2, 32.5), f3(0.5, 0.68)) : point(hold(54.5, 34), hold(59, 30), go), actorPose = q < 0.5 ? r("second_ball_run", f3(0, 0.5)) : r(blue ? "forward_run" : "mark_run", go), defenderPose = q < 0.5 ? r("second_ball_run", f3(0, 0.5)) : r(blue ? "mark_run" : "forward_run", go), ball = q < 0.5 ? hold(54, 34) : blue ? roll(hold(54, 34), hold(58.5, 38), go) : roll(hold(54, 34), hold(59.5, 30), go), ball.z = 0, ballOwner = q < 0.5 ? "loose" : blue ? "actor" : "defender", label = blue ? "\u84DD\u65B9\u5148\u78B0\u7403\u5E76\u5E26\u79BB" : "\u7EA2\u65B9\u5148\u78B0\u7403\u5E76\u5E26\u79BB";
      break;
    }
    case "aerialReceive": {
      actor = q < 0.52 ? point(hold(65, 36), hold(63, 34), f3(0, 0.52)) : outcome === "controlled" ? point(hold(63, 34), hold(66, 34), f3(0.6, 1)) : q < 0.72 ? hold(63, 34) : point(hold(63, 34), hold(63.7, 34.5), f3(0.72, 1)), actorPose = q < 0.52 ? r("receive_run", f3(0, 0.52)) : contactPose(q, 0.52, { lean: outcome === "controlled" ? 17 : 8, reverse: !0 }), ball = q < 0.52 ? fly(hold(49, 34, 3.2), hold(62.3, 34, 1.2), f3(0, 0.52), 0.2) : outcome === "controlled" ? q < 0.68 ? roll(hold(62.3, 34), hold(63, 34), f3(0.52, 0.68)) : roll(hold(63, 34), hold(66.7, 34), f3(0.68, 1)) : fly(hold(62.3, 34, 1.2), hold(74, 34), f3(0.52, 0.9), 0.1), q >= 0.52 && outcome === "controlled" && (ball.z = lerp2(1.2, 0, ease3(f3(0.52, 0.68)))), ballOwner = q >= 0.68 && outcome === "controlled" ? "actor" : "flight", label = outcome === "controlled" ? "\u8EAB\u4F53\u7F13\u51B2\u540E\u63A5\u7A33\u9AD8\u7403" : "\u7403\u4ECE\u63A5\u7403\u8005\u8EAB\u65C1\u6F0F\u8FC7";
      break;
    }
    case "header": {
      let attackWins = outcome === "attack", defendWins = outcome === "defend", attackSpot = hold(78.6, 32), defendSpot = hold(80.5, 36.5);
      actor = q < 0.39 ? point(hold(76, 32), attackSpot, f3(0, 0.39)) : attackSpot, defender = q < 0.39 ? point(hold(83, 38), defendSpot, f3(0, 0.39)) : defendSpot, defenderDirection = { x: -0.8, y: -0.3 };
      let headPhase = (won) => {
        let at2 = won ? 0.45 : 0.29;
        return q < 0.47 ? at2 * f3(0, 0.47) : at2 + (1 - at2) * f3(0.47, 1);
      };
      actorPose = r(attackWins ? "header_attack" : "header_miss", headPhase(attackWins)), defenderPose = r(defendWins ? "header_defend" : "header_miss", headPhase(defendWins));
      let contact = attackWins ? hold(79.1, 32, 2.6) : defendWins ? hold(80.3, 36.5, 2.6) : hold(79.5, 34, 2.6);
      ball = q < 0.47 ? fly(hold(68, contact.y, 3.3), contact, f3(0, 0.47), 0.3) : attackWins ? fly(contact, hold(104, 34, 1.3), f3(0.47, 0.92), 0.7) : defendWins ? fly(contact, hold(60, 42, 1.2), f3(0.47, 0.92), 1.2) : fly(contact, hold(87, 34), f3(0.47, 0.92), 0.1), label = outcome === "attack" ? "\u653B\u65B9\u5148\u9876\u5230\uFF1B\u653B\u95E8\u7ED3\u679C\u53E6\u7B97" : outcome === "defend" ? "\u5B88\u65B9\u5148\u9876\u5230\u5E76\u89E3\u56F4" : "\u53CC\u65B9\u5747\u672A\u78B0\u5230\u9AD8\u7403";
      break;
    }
    case "slide": {
      actor = q < 0.48 ? hold(55, 34) : outcome === "miss" ? point(hold(55, 34), hold(65, 34), f3(0.48, 0.84)) : hold(55, 34), defender = q < 0.48 ? hold(lerp2(65, 57, f3(0.12, 0.48)), 34) : point(hold(57, 34), outcome === "miss" ? hold(52, 34) : hold(54, 33.5), f3(0.48, 0.73)), actorPose = r(outcome === "miss" ? "forward_run" : "mark_run", q), defenderPose = r(outcome === "miss" ? "slide_miss" : outcome === "loose" ? "slide_loose" : "slide_win", q), slideDefender = q < 0.2 ? 0 : q < 0.3 ? ease3(f3(0.2, 0.3)) : q < 0.71 ? 1 : 1 - ease3(f3(0.71, 0.92)), ball = q < 0.48 ? hold(56, 34) : outcome === "win" ? roll(hold(56, 34), hold(53.3, 33.5), f3(0.48, 0.79)) : outcome === "loose" ? roll(hold(56, 34), hold(51, 28), f3(0.48, 0.85)) : roll(hold(56, 34), hold(66, 34), f3(0.48, 0.85)), ball.z = 0, ballOwner = q < 0.48 || outcome === "miss" ? "actor" : outcome === "win" ? "defender" : "loose", label = outcome === "win" ? "\u6ED1\u94F2\u540E\u9632\u5B88\u8005\u63A7\u5236" : outcome === "loose" ? "\u7403\u88AB\u6345\u5411\u7A7A\u683C\u5F62\u6210\u677E\u7403" : "\u6ED1\u94F2\u672A\u89E6\u7403\uFF0C\u539F\u63A7\u7403\u8005\u7EE7\u7EED";
      break;
    }
    case "volley": {
      let hit = outcome === "shot", finish = hit ? hold(80, 34) : hold(78.5, 36);
      actor = q < 0.34 ? point(hold(82, 36), finish, f3(0, 0.34)) : hit ? point(finish, hold(81.4, 34), f3(0.48, 0.8)) : finish, actorPose = sampleKickMotion(q, { contact: 0.43, end: 0.78, kind: "shoot", volley: !0 });
      let volleyContact = hit ? hold(80.75, 34, 0.3) : hold(84, 34, 0.7);
      ball = q < 0.43 ? fly(hold(66, 34, 3.2), volleyContact, f3(0, 0.43), 0.15) : hit ? fly(volleyContact, hold(105, 34, 1.2), f3(0.43, 0.93), 1.2) : fly(volleyContact, hold(92, 34), f3(0.43, 0.9), 0.15), ballOwner = "flight", label = hit ? "\u51CC\u7A7A\u89E6\u7403\u540E\u7ACB\u5373\u5C04\u51FA\uFF1B\u7ED3\u679C\u53E6\u7B97" : "\u51CC\u7A7A\u6446\u52A8\u843D\u7A7A\uFF0C\u7403\u4ECD\u6309\u539F\u8DEF\u98DE\u884C";
      break;
    }
    default:
      throw Error(`Unknown animation scene: ${action}`);
  }
  let actorFacing = 1, defenderFacing = -1;
  action === "cross" && (actorFacing = 0.83), action === "clearance" && (defenderFacing = 1), action === "aerialReceive" && (actorFacing = outcome === "controlled" ? turn(q, -1, 1, 0.54, 0.83) : turn(q, -1, 1, 0.72, 1)), action === "volley" && (actorFacing = outcome === "shot" ? turn(q, -1, 1, 0.25, 0.48) : turn(q, -1, 1, 0.62, 0.95)), action === "header" && (actorFacing = turn(q, -1, 1, 0.36, 0.61), outcome === "attack" && (defenderFacing = turn(q, -1, 1, 0.58, 0.9))), action === "intercept" && (defenderFacing = turn(q, -1, 1, 0.61, 0.87)), action === "block" && outcome === "miss" && (defenderFacing = turn(q, -1, 1, 0.59, 0.88)), action === "looseBall" && outcome === "red" && (defenderFacing = turn(q, -1, 1, 0.51, 0.82)), action === "slide" && outcome === "miss" && (defenderFacing = turn(q, -1, 1, 0.73, 0.98)), actorPose = face(actorPose, actorFacing, actorFacing, Math.sign(target.y || 1)), defender && (defenderPose = face(defenderPose, defenderFacing)), target = { x: actorFacing, y: target.y }, defenderDirection = { x: defenderFacing, y: defenderDirection.y }, extras = extras.map((person) => {
    let d = person.direction || { x: -1, y: 0 }, body = d.x / Math.hypot(d.x, d.y);
    return { ...person, pose: face(person.pose, body, body, Math.sign(d.y || 1)) };
  });
  let cue = { loftPass: [0.25, hold(36, 34), "pass"], cross: [0.25, hold(77, 49), "pass"], clearance: [0.23, hold(29, 34), "shoot"], intercept: [0.18, hold(34, 34), "pass"], block: [0.26, hold(77, 34), "shoot"], volley: [0.43, hold(80.75, 34, 0.3), "shoot"] }[action], kickCue = cue && (action !== "volley" || outcome === "shot") ? sampleKickCue(q, { contact: cue[0], point: cue[1], kind: cue[2] }) : null, slideTrail = action === "slide" && slideDefender > 0.05 ? { point: defender, weight: slideDefender } : null;
  return { actor, defender, ball, actorPose, defenderPose, target, defenderDirection, extras, label, ballOwner, slideDefender, slideTrail, kickCue };
}

// src/animation-atomic/control-scan.js
function controlScanWeight(elapsed, available = 0.52) {
  let length = Math.min(0.52, available);
  if (!(elapsed > 0 && elapsed < length)) return 0;
  let smooth5 = (value) => {
    let x = Math.max(0, Math.min(1, value));
    return x * x * (3 - 2 * x);
  };
  return smooth5(elapsed / 0.18) * smooth5((length - elapsed) / 0.2);
}

// src/animation-atomic/completion-scenes.js
var clamp7 = (x) => Math.max(0, Math.min(1, x)), ease4 = (x) => (x = clamp7(x), x * x * (3 - 2 * x)), lerp3 = (a, b2, u) => a + (b2 - a) * clamp7(u), at = (a, b2, u) => ({ x: lerp3(a.x, b2.x, ease4(u)), y: lerp3(a.y, b2.y, ease4(u)), z: lerp3(a.z || 0, b2.z || 0, ease4(u)) }), fly2 = (a, b2, u, arc = 0) => {
  let t = clamp7(u);
  return { x: lerp3(a.x, b2.x, t), y: lerp3(a.y, b2.y, t), z: lerp3(a.z || 0, b2.z || 0, t) + 4 * arc * t * (1 - t) };
}, f = (q, a, b2) => clamp7((q - a) / (b2 - a)), beat3 = (until, atom, ball, people2, end) => ({ until, atom, ball, people: people2, end }), p = (x, y, z = 0) => ({ x, y, z }), COMPLETION_SCENES = [
  { id: "19", name: "\u4E00\u811A\u51FA\u7403", action: "oneTouch", duration: 1.65, description: "\u6765\u7403\u4E0D\u5B8C\u5168\u505C\u7A33\uFF0C\u63A5\u5E94\u8005\u53EA\u8C03\u6574\u91CD\u5FC3\u4FBF\u76F4\u63A5\u4F20\u51FA\u6216\u8D77\u811A\u5C04\u95E8\uFF1B\u590D\u7528\u4F20\u7403\uFF0F\u5C04\u95E8\u7684\u89E6\u7403\u59FF\u6001\u3002", triggers: { pass: "\u63A5\u5E94\u8005\u5728\u672C\u6B21\u9884\u7F6E\u884C\u52A8\u4E2D\u9009\u62E9\u4E0D\u505C\u7403\u76F4\u63A5\u4F20\u7403\uFF0C\u4E14\u6765\u7403\u4E0E\u51FA\u7403\u70B9\u76F8\u63A5\u3002", shot: "\u63A5\u5E94\u8005\u5728\u672C\u6B21\u9884\u7F6E\u884C\u52A8\u4E2D\u9009\u62E9\u4E0D\u505C\u7403\u76F4\u63A5\u5C04\u95E8\uFF0C\u4E14\u6765\u7403\u4ECD\u53EF\u89E6\u53CA\u3002" }, outcomes: [["pass", "\u4E00\u811A\u4F20\u51FA"], ["shot", "\u4E00\u811A\u5C04\u95E8"]] },
  { id: "20", name: "\u51CF\u901F\u5F27\u7EBF\u8F6C\u5411", action: "turn", duration: 1.75, description: "\u6CBF\u539F\u65B9\u5411\u51CF\u901F\u3001\u591A\u8D70\u534A\u6B65\uFF0C\u4EE5\u5C0F\u5F27\u7EBF\u8F6C\u8FC7\u8EAB\u540E\u671D\u53CD\u65B9\u5411\u542F\u52A8\uFF1B\u5934\u4E0E\u8EAF\u5E72\u540C\u5411\u8FDE\u7EED\u6539\u53D8\u3002", triggers: { left: "\u7403\u5458\u672C\u6B21\u9884\u7F6E\u8DD1\u4F4D\u9700\u4ECE\u5411\u53F3\u53D8\u4E3A\u5411\u5DE6\uFF1B\u5DF2\u6709\u5408\u6CD5\u7684\u5C0F\u5F27\u7EBF\u8F6C\u5411\u8DEF\u5F84\u3002", right: "\u7403\u5458\u672C\u6B21\u9884\u7F6E\u8DD1\u4F4D\u9700\u4ECE\u5411\u5DE6\u53D8\u4E3A\u5411\u53F3\uFF1B\u5DF2\u6709\u5408\u6CD5\u7684\u5C0F\u5F27\u7EBF\u8F6C\u5411\u8DEF\u5F84\u3002" }, outcomes: [["left", "\u5411\u5DE6\u8F6C\u8EAB"], ["right", "\u5411\u53F3\u8F6C\u8EAB"]] },
  { id: "21", name: "\u987A\u52BF\u9886\u7403", action: "leadReceive", duration: 1.9, description: "\u63A5\u7403\u7F13\u51B2\u540E\u4E0D\u539F\u5730\u7AD9\u4F4F\uFF0C\u5411\u5DF2\u5B9A\u524D\u65B9\u6216\u4FA7\u65B9\u63A8\u7403\u5E76\u8FFD\u4E0A\uFF1B\u6F0F\u63A5\u65F6\u7403\u6309\u539F\u8DEF\u7EBF\u901A\u8FC7\u3002", triggers: { forward: "\u6765\u7403\u53EF\u63A7\u3001\u9884\u7F6E\u4E0B\u4E00\u843D\u70B9\u5728\u8EAB\u524D\uFF0C\u63A5\u7403\u8005\u9009\u62E9\u5411\u524D\u9886\u8D70\u3002", side: "\u6765\u7403\u53EF\u63A7\u3001\u9884\u7F6E\u4E0B\u4E00\u843D\u70B9\u5728\u4FA7\u65B9\uFF0C\u63A5\u7403\u8005\u9009\u62E9\u4FA7\u5411\u9886\u8D70\u3002", miss: "\u672C\u6B21\u63A5\u7403\u7ED3\u679C\u9884\u5148\u786E\u5B9A\u4E3A\u505C\u7403\u5931\u8D25\uFF1B\u7403\u4E0D\u53D7\u63A7\u5730\u7EE7\u7EED\u8FD0\u52A8\u3002" }, outcomes: [["forward", "\u5411\u524D\u9886\u8D70"], ["side", "\u4FA7\u5411\u9886\u8D70"], ["miss", "\u505C\u7403\u5931\u8D25"]] },
  { id: "22", name: "\u7AD9\u7ACB\u6345\u7403\u4E0E\u5C01\u7EBF\u6536\u6B65", action: "poke", duration: 1.45, description: "\u9632\u5B88\u8005\u7AD9\u7ACB\u63A5\u8FD1\uFF0C\u77ED\u4FC3\u4F38\u8EAB\u89E6\u7403\u6216\u6536\u6B65\uFF1B\u593A\u7403\u3001\u6345\u677E\u3001\u672A\u89E6\u7403\u5206\u522B\u64AD\u653E\uFF0C\u4E0D\u589E\u52A0\u786C\u76F4\u3002", triggers: { win: "\u9884\u7F6E\u7AD9\u7ACB\u62A2\u65AD\u6210\u529F\u4E14\u62A2\u65AD\u8005\u63A7\u5236\u7403\u3002", loose: "\u9884\u7F6E\u7AD9\u7ACB\u62A2\u65AD\u63A5\u89E6\u6210\u529F\uFF0C\u4F46\u7403\u5F39\u5230\u65E0\u4EBA\u63A7\u5236\u7684\u683C\u5B50\u3002", miss: "\u9884\u7F6E\u903C\u62A2\u53EA\u5C01\u4F4F\u8DEF\u7EBF\u6216\u4E3B\u52A8\u62A2\u65AD\u5931\u8D25\uFF0C\u9632\u5B88\u8005\u672A\u78B0\u5230\u7403\u3002" }, outcomes: [["win", "\u62A2\u5148\u593A\u7403"], ["loose", "\u6345\u6210\u677E\u7403"], ["miss", "\u5C01\u7EBF\u540E\u6536\u6B65"]] },
  { id: "23", name: "\u95E8\u5C06\u6251\u6551\u4E0E\u5355\u62F3\u51FB\u51FA", action: "keeperHands", duration: 1.65, description: "\u95E8\u5C06\u4FA7\u8EAB\u6251\u5411\u6765\u7403\u5E76\u4F38\u51FA\u53CC\u81C2\uFF1B\u5355\u62F3\u5206\u652F\u5148\u6251\u5411\u7403\uFF0C\u518D\u5728\u5B9E\u9645\u63A5\u89E6\u70B9\u51FB\u7403\u5E76\u6536\u62F3\uFF0C\u7403\u5728\u63A5\u89E6\u77AC\u95F4\u6539\u53D8\u65B9\u5411\u3002", triggers: { open: "\u5BF9\u65B9\u8FDB\u5165\u5C04\u95E8\u5A01\u80C1\u533A\u57DF\uFF0C\u95E8\u5C06\u5DF2\u7AD9\u5230\u9884\u7F6E\u9632\u5B88\u70B9\uFF0C\u5F20\u81C2\u51C6\u5907\u3002", save: "\u9884\u7F6E\u5C04\u95E8\u88AB\u95E8\u5C06\u6251\u5230\uFF1B\u95E8\u5C06\u53CC\u81C2\u5411\u7403\u65B9\u5411\u4F38\u51FA\u5E76\u63A7\u5236\uFF0F\u6321\u51FA\u3002", punch: "\u9884\u7F6E\u6765\u7403\u88AB\u95E8\u5C06\u62F3\u51FB\uFF1B\u5355\u62F3\u5728\u5B9E\u9645\u89E6\u7403\u70B9\u51FB\u51FA\uFF0C\u7403\u6CBF\u5DF2\u5B9A\u8DEF\u7EBF\u98DE\u79BB\u3002" }, outcomes: [["open", "\u5F20\u81C2\u51C6\u5907"], ["save", "\u53CC\u81C2\u6251\u6551"], ["punch", "\u5355\u62F3\u51FB\u51FA"]] },
  { id: "24", name: "\u63A7\u7403\u62AC\u5934\u89C2\u5BDF", action: "controlScan", duration: 1.2, description: "\u7403\u5458\u5411\u524D\u9886\u7403\uFF0C\u540C\u65F6\u62AC\u773C\u89C2\u5BDF\uFF0C\u518D\u81EA\u7136\u6536\u56DE\u89C6\u7EBF\u3002", triggers: "\u666E\u901A\u63A7\u7403\u6709\u7A7A\u95F4\u3001\u9644\u8FD1\u6709\u63A5\u5E94\u65F6\uFF0C\u4E0E\u539F\u52A8\u4F5C\u540C\u65F6\u64AD\u653E\u3002", outcomes: [["kept", "\u7EE7\u7EED\u63A7\u7403"]] }
], BEATS = {
  controlScan: { kept: [beat3(0.2, "\u9886\u7403", "\u7403\u5728\u811A\u8FB9", "\u6CBF\u539F\u65B9\u5411\u79FB\u52A8", "\u8FDB\u5165\u63A7\u7403"), beat3(0.38, "\u62AC\u5934", "\u7403\u7EE7\u7EED\u79FB\u52A8", "\u4E0B\u988C\u8D34\u7740\u80A9\u90E8\u62AC\u8D77", "\u770B\u5411\u524D\u573A"), beat3(0.56, "\u89C2\u5BDF", "\u4FDD\u6301\u63A7\u5236", "\u77ED\u6682\u7EF4\u6301\u89C6\u7EBF", "\u7EE7\u7EED\u524D\u8FDB"), beat3(1, "\u7EE7\u7EED\u5E26\u7403", "\u7403\u7559\u5728\u8EAB\u524D", "\u81EA\u7136\u6536\u56DE\u89C6\u7EBF", "\u4FDD\u6301\u63A7\u7403")] },
  oneTouch: { pass: [beat3(0.32, "\u8FCE\u7403", "\u6765\u7403\u6CBF\u65E2\u5B9A\u7EBF\u8DEF\u5230\u811A\u8FB9", "\u63A5\u5E94\u8005:\u5148\u770B\u7403\uFF0C\u518D\u8C03\u6574\u91CD\u5FC3", "\u63A5\u8FD1\u89E6\u7403"), beat3(0.48, "\u4E0D\u505C\u7403\u4F20\u51FA", "\u7403\u5728\u89E6\u7403\u77AC\u95F4\u6539\u53D8\u4E3A\u9884\u5B9A\u4F20\u7403\u7EBF\u8DEF", "\u63A5\u5E94\u8005:\u590D\u7528\u4F20\u7403\u89E6\u7403\u59FF\u6001", "\u7403\u7ACB\u5373\u79BB\u5F00"), beat3(0.78, "\u7403\u98DE\u5411\u961F\u53CB", "\u7403\u6CBF\u9884\u5B9A\u5730\u9762\u7EBF\u8DEF\u6EDA\u52A8", "\u63A5\u5E94\u8005:\u8DDF\u968F\u6536\u52BF", "\u63A5\u8FD1\u843D\u70B9"), beat3(1, "\u7ED3\u675F", "\u7403\u5230\u9884\u5B9A\u63A5\u5E94\u4F4D\u7F6E", "\u63A5\u5E94\u8005:\u7AD9\u7A33", "\u4E0D\u9884\u8BBE\u4E0B\u4E00\u52A8\u4F5C")], shot: [beat3(0.32, "\u8FCE\u7403", "\u6765\u7403\u6CBF\u65E2\u5B9A\u7EBF\u8DEF\u5230\u5C04\u95E8\u811A\u8FB9", "\u5C04\u624B:\u770B\u7403\u5E76\u8C03\u6574\u91CD\u5FC3", "\u63A5\u8FD1\u89E6\u7403"), beat3(0.48, "\u76F4\u63A5\u8D77\u811A", "\u7403\u5728\u89E6\u7403\u77AC\u95F4\u6539\u8D70\u9884\u5B9A\u5C04\u95E8\u7EBF\u8DEF", "\u5C04\u624B:\u590D\u7528\u5C04\u95E8\u89E6\u7403\u59FF\u6001", "\u7403\u7ACB\u5373\u5C04\u51FA"), beat3(0.78, "\u5C04\u95E8\u98DE\u884C", "\u7403\u6CBF\u9884\u5B9A\u5C04\u95E8\u7EBF\u8DEF\u98DE\u884C", "\u5C04\u624B:\u524D\u503E\u968F\u6446", "\u63A5\u8FD1\u7ED3\u679C"), beat3(1, "\u7ED3\u675F", "\u7403\u5230\u5DF2\u5B9A\u5C04\u95E8\u7ED3\u679C", "\u5C04\u624B:\u7AD9\u7A33", "\u5C04\u95E8\u7ED3\u679C\u4E0D\u7531\u52A8\u753B\u51B3\u5B9A")] },
  turn: { left: [beat3(0.26, "\u5411\u53F3\u51CF\u901F", "\u65E0\u7403", "\u7403\u5458:\u8EAB\u4F53\u671D\u53F3\u8DD1\uFF0C\u9010\u6E10\u51CF\u901F", "\u5230\u8FBE\u8F6C\u8EAB\u5904"), beat3(0.45, "\u591A\u8D70\u534A\u6B65", "\u65E0\u7403", "\u7403\u5458:\u4ECD\u5411\u53F3\u8DE8\u51FA\u534A\u6B65\uFF0C\u5934\u4E0E\u80A9\u5F00\u59CB\u5171\u540C\u8F6C\u5411", "\u8D70\u51FA\u5F27\u7EBF"), beat3(0.69, "\u5F27\u7EBF\u56DE\u8EAB", "\u65E0\u7403", "\u7403\u5458:\u6CBF\u5730\u9762\u77ED\u5F27\u7EBF\u8F6C\u8EAB\uFF0C\u5934\u4E0E\u8EAF\u5E72\u90FD\u671D\u5DE6", "\u5B8C\u6210\u8F6C\u5411"), beat3(1, "\u5411\u5DE6\u542F\u52A8", "\u65E0\u7403", "\u7403\u5458:\u6CBF\u5DF2\u5B9A\u5DE6\u4FA7\u8DEF\u7EBF\u52A0\u901F", "\u5230\u8FBE\u9884\u7F6E\u4F4D\u7F6E")], right: [beat3(0.26, "\u5411\u5DE6\u51CF\u901F", "\u65E0\u7403", "\u7403\u5458:\u8EAB\u4F53\u671D\u5DE6\u8DD1\uFF0C\u9010\u6E10\u51CF\u901F", "\u5230\u8FBE\u8F6C\u8EAB\u5904"), beat3(0.45, "\u591A\u8D70\u534A\u6B65", "\u65E0\u7403", "\u7403\u5458:\u4ECD\u5411\u5DE6\u8DE8\u51FA\u534A\u6B65\uFF0C\u5934\u4E0E\u80A9\u5F00\u59CB\u5171\u540C\u8F6C\u5411", "\u8D70\u51FA\u5F27\u7EBF"), beat3(0.69, "\u5F27\u7EBF\u56DE\u8EAB", "\u65E0\u7403", "\u7403\u5458:\u6CBF\u5730\u9762\u77ED\u5F27\u7EBF\u8F6C\u8EAB\uFF0C\u5934\u4E0E\u8EAF\u5E72\u90FD\u671D\u53F3", "\u5B8C\u6210\u8F6C\u5411"), beat3(1, "\u5411\u53F3\u542F\u52A8", "\u65E0\u7403", "\u7403\u5458:\u6CBF\u5DF2\u5B9A\u53F3\u4FA7\u8DEF\u7EBF\u52A0\u901F", "\u5230\u8FBE\u9884\u7F6E\u4F4D\u7F6E")] },
  leadReceive: { forward: [beat3(0.37, "\u8FCE\u7403", "\u6765\u7403\u6EDA\u5411\u63A5\u7403\u8005", "\u63A5\u7403\u8005:\u6574\u4E2A\u8EAB\u4F53\u671D\u5411\u6765\u7403\u63A5\u8FD1", "\u5230\u8FBE\u7403\u65C1"), beat3(0.55, "\u7F13\u51B2\u9886\u51FA", "\u7403\u4ECE\u6765\u5411\u8F6C\u5230\u8EAB\u4F53\u524D\u4FA7", "\u63A5\u7403\u8005:\u89E6\u7403\u540E\u6CBF\u77ED\u5F27\u7EBF\u8F6C\u8EAB", "\u7403\u672A\u505C\u6B7B"), beat3(0.83, "\u63A8\u7403\u8FFD\u4E0A", "\u7403\u6CBF\u5DF2\u5B9A\u524D\u65B9\u8DEF\u7EBF\u6EDA\u52A8", "\u63A5\u7403\u8005:\u5934\u8EAB\u540C\u5411\uFF0C\u5411\u7403\u8DD1\u53BB", "\u7EE7\u7EED\u63A7\u7403"), beat3(1, "\u6536\u5728\u8EAB\u524D", "\u7403\u5728\u9884\u5B9A\u7EC8\u70B9\u811A\u8FB9", "\u63A5\u7403\u8005:\u51CF\u901F", "\u63A5\u7403\u5B8C\u6210")], side: [beat3(0.37, "\u8FCE\u7403", "\u6765\u7403\u6EDA\u5411\u63A5\u7403\u8005", "\u63A5\u7403\u8005:\u6574\u4E2A\u8EAB\u4F53\u671D\u5411\u6765\u7403\u63A5\u8FD1", "\u5230\u8FBE\u7403\u65C1"), beat3(0.55, "\u7F13\u51B2\u9886\u51FA", "\u7403\u6CBF\u8EAB\u4F53\u8FD1\u4FA7\u8F6C\u5411\u4FA7\u65B9", "\u63A5\u7403\u8005:\u89E6\u7403\u540E\u6CBF\u77ED\u5F27\u7EBF\u8F6C\u5411\u4FA7\u65B9", "\u7403\u672A\u505C\u6B7B"), beat3(0.83, "\u4FA7\u5411\u8FFD\u7403", "\u7403\u6CBF\u5DF2\u5B9A\u4FA7\u5411\u8DEF\u7EBF\u6EDA\u52A8", "\u63A5\u7403\u8005:\u5934\u8EAB\u540C\u5411\uFF0C\u5411\u4FA7\u65B9\u8DD1\u53BB", "\u7EE7\u7EED\u63A7\u7403"), beat3(1, "\u6536\u5728\u8EAB\u524D", "\u7403\u5728\u9884\u5B9A\u4FA7\u65B9\u7EC8\u70B9\u811A\u8FB9", "\u63A5\u7403\u8005:\u51CF\u901F", "\u63A5\u7403\u5B8C\u6210")], miss: [beat3(0.37, "\u8FCE\u7403", "\u6765\u7403\u6EDA\u5411\u63A5\u7403\u8005", "\u63A5\u7403\u8005:\u5934\u8EAB\u9762\u5411\u6765\u7403\u63A5\u8FD1", "\u51C6\u5907\u505C\u7403"), beat3(0.55, "\u505C\u7403\u5931\u8D25", "\u7403\u4ECE\u9884\u5B9A\u63A5\u89E6\u70B9\u65C1\u7EE7\u7EED\u6EDA\u52A8", "\u63A5\u7403\u8005:\u4F38\u8EAB\u672A\u89E6\u53CA\u6216\u672A\u505C\u7A33", "\u7403\u672A\u53D7\u63A7"), beat3(0.83, "\u7403\u6EDA\u8FDC", "\u7403\u6CBF\u5DF2\u5B9A\u6F0F\u7403\u7EBF\u8DEF\u8FD0\u52A8", "\u63A5\u7403\u8005:\u505C\u6B65\u540E\u518D\u8F6C\u8EAB\u56DE\u770B", "\u6CA1\u6709\u53D6\u5F97\u7403\u6743"), beat3(1, "\u7ED3\u675F", "\u7403\u5230\u9884\u5B9A\u6F0F\u7403\u4F4D\u7F6E", "\u63A5\u7403\u8005:\u7AD9\u7A33", "\u540E\u7EED\u53E6\u7B97")] },
  poke: { win: [beat3(0.28, "\u5C01\u7EBF\u63A5\u8FD1", "\u7403\u968F\u539F\u63A7\u7403\u8005\u79FB\u52A8", "\u9632\u5B88\u8005:\u9762\u5411\u7403\u51CF\u901F\u9760\u8FD1", "\u8FDB\u5165\u89E6\u7403\u8303\u56F4"), beat3(0.48, "\u77ED\u4FC3\u89E6\u7403", "\u9632\u5B88\u8005\u5148\u78B0\u5230\u7403", "\u9632\u5B88\u8005:\u7AD9\u7ACB\u524D\u63A2", "\u7403\u6743\u8F6C\u79FB"), beat3(0.76, "\u5E26\u7403\u79BB\u5F00", "\u7403\u968F\u65B0\u63A7\u7403\u8005\u79FB\u52A8", "\u9632\u5B88\u8005:\u6536\u6B65\u5E76\u5E26\u79BB\uFF1B\u539F\u63A7\u7403\u8005:\u505C\u4F4F", "\u8131\u79BB\u63A5\u89E6"), beat3(1, "\u7ED3\u675F", "\u65B0\u63A7\u7403\u8005\u811A\u8FB9", "\u53CC\u65B9:\u7AD9\u7A33", "\u62A2\u65AD\u6210\u529F")], loose: [beat3(0.28, "\u5C01\u7EBF\u63A5\u8FD1", "\u7403\u968F\u539F\u63A7\u7403\u8005\u79FB\u52A8", "\u9632\u5B88\u8005:\u9762\u5411\u7403\u51CF\u901F\u9760\u8FD1", "\u8FDB\u5165\u89E6\u7403\u8303\u56F4"), beat3(0.48, "\u6345\u7403", "\u9632\u5B88\u8005\u78B0\u5230\u7403", "\u9632\u5B88\u8005:\u7AD9\u7ACB\u524D\u63A2", "\u7403\u53D8\u677E"), beat3(0.76, "\u7403\u5F39\u5F00", "\u7403\u6EDA\u5411\u5DF2\u5B9A\u7A7A\u683C", "\u53CC\u65B9:\u6536\u6B65\uFF0C\u4E0D\u81EA\u52A8\u63A7\u7403", "\u677E\u7403"), beat3(1, "\u7ED3\u675F", "\u7403\u505C\u5728\u9884\u7F6E\u65E0\u4EBA\u4F4D\u7F6E", "\u53CC\u65B9:\u7AD9\u7A33", "\u540E\u7EED\u4E89\u62A2\u53E6\u7B97")], miss: [beat3(0.28, "\u5C01\u7EBF\u63A5\u8FD1", "\u7403\u968F\u539F\u63A7\u7403\u8005\u79FB\u52A8", "\u9632\u5B88\u8005:\u9762\u5411\u7403\u51CF\u901F\u9760\u8FD1", "\u8FDB\u5165\u5C01\u7EBF\u4F4D\u7F6E"), beat3(0.48, "\u6536\u6B65", "\u672A\u78B0\u7403", "\u9632\u5B88\u8005:\u5C01\u4F4F\u8DEF\u7EBF\uFF0C\u53CA\u65F6\u6536\u8EAB", "\u539F\u63A7\u7403\u8005\u4ECD\u63A7\u7403"), beat3(0.76, "\u539F\u4EBA\u5E26\u79BB", "\u7403\u968F\u539F\u63A7\u7403\u8005\u79BB\u5F00", "\u9632\u5B88\u8005:\u91CD\u5FC3\u6062\u590D", "\u53CC\u65B9\u5206\u5F00"), beat3(1, "\u7ED3\u675F", "\u539F\u63A7\u7403\u8005\u811A\u8FB9", "\u53CC\u65B9:\u7AD9\u7A33", "\u4E0D\u9644\u52A0\u786C\u76F4")] },
  keeperHands: { open: [beat3(0.3, "\u7AD9\u4F4D", "\u7403\u5728\u8FDB\u653B\u8005\u8EAB\u524D", "\u95E8\u5C06:\u770B\u5411\u7403\uFF0C\u53CC\u81C2\u81EA\u7136\u6253\u5F00", "\u51C6\u5907"), beat3(0.62, "\u5F20\u81C2", "\u7403\u4ECD\u7531\u8FDB\u653B\u8005\u63A7\u5236", "\u95E8\u5C06:\u53CC\u81C2\u5F20\u5F00\uFF0C\u624B\u7AEF\u5C0F\u62F3\u5934", "\u6269\u5927\u9632\u5B88\u59FF\u6001"), beat3(1, "\u4FDD\u6301", "\u7403\u4ECD\u5728\u8FDC\u5904", "\u95E8\u5C06:\u4FDD\u6301\u5F20\u81C2", "\u7B49\u5019\u5DF2\u5B9A\u5C04\u95E8")], save: [beat3(0.3, "\u8BC6\u522B\u7403\u8DEF", "\u7403\u98DE\u5411\u95E8\u5C06", "\u95E8\u5C06:\u5934\u8F6C\u5411\u6765\u7403\uFF0C\u53CC\u81C2\u62AC\u8D77", "\u51C6\u5907\u6251\u6551"), beat3(0.62, "\u53CC\u81C2\u6251\u6551", "\u7403\u5728\u65E2\u5B9A\u63A5\u89E6\u70B9\u88AB\u95E8\u5C06\u78B0\u5230", "\u95E8\u5C06:\u4FA7\u8EAB\u6251\u5411\u7403\uFF0C\u4E24\u81C2\u5411\u6765\u7403\u4F38\u51FA", "\u9884\u7F6E\u6251\u6551\u6210\u529F"), beat3(1, "\u6536\u7403", "\u7403\u88AB\u95E8\u5C06\u63A7\u5236", "\u95E8\u5C06:\u53CC\u81C2\u6536\u56DE", "\u4FDD\u6301\u7403\u6743")], punch: [beat3(0.27, "\u8BC6\u522B\u9AD8\u7403", "\u7403\u98DE\u5411\u95E8\u5C06", "\u95E8\u5C06:\u770B\u7403\u5E76\u5F20\u81C2", "\u51C6\u5907\u6251\u6551"), beat3(0.54, "\u4FA7\u6251\u8FCE\u7403", "\u7403\u7EE7\u7EED\u63A5\u8FD1\u9884\u5B9A\u63A5\u89E6\u70B9", "\u95E8\u5C06:\u4FA7\u8EAB\u8DE8\u6B65\u6251\u5411\u7403\uFF0C\u51FA\u62F3\u624B\u84C4\u52BF", "\u63A5\u8FD1\u7403\u8DEF"), beat3(0.7, "\u5355\u62F3\u51FB\u4E2D", "\u7403\u5728\u65E2\u5B9A\u63A5\u89E6\u70B9\u88AB\u5355\u62F3\u51FB\u4E2D\u5E76\u7ACB\u5373\u98DE\u79BB", "\u95E8\u5C06:\u5355\u81C2\u5B8C\u5168\u4F38\u51FA\uFF0C\u62F3\u5934\u6B63\u597D\u78B0\u7403\uFF1B\u53E6\u4E00\u81C2\u5E73\u8861", "\u7403\u6539\u8D70\u65E2\u5B9A\u89E3\u56F4\u8DEF\u7EBF"), beat3(1, "\u6536\u62F3\u843D\u4F4D", "\u7403\u6CBF\u5DF2\u5B9A\u8DEF\u7EBF\u98DE\u79BB", "\u95E8\u5C06:\u6536\u62F3\u56DE\u5230\u9884\u5B9A\u683C\u5FC3", "\u4E0D\u9884\u8BBE\u4E0B\u4E00\u6B21\u7403\u6743")] }
}, isCompletionAction = (action) => Object.hasOwn(BEATS, action), completionBeats = (action, outcome) => BEATS[action]?.[outcome] || [];
function sampleCompletionScene(action, seconds, duration, outcome) {
  let q = clamp7(seconds / duration), actor = p(55, 34), defender = null, ball = null, actorPose = sampleFootballPose("mark_run", 0), defenderPose = null, target = { x: 1, y: 0 }, defenderDirection = { x: -1, y: 0 }, ballOwner = "flight", label = "", kickCue = null, actorGoalkeeper = !1, actorHands = null, keeperMotion = null;
  switch (action) {
    case "controlScan": {
      actor = at(p(49, 34), p(56, 34), q), ball = p(actor.x + 0.8, actor.y), actorPose = face(sampleFootballPose("forward_run", q / 3), 1), actorPose.controlScan = controlScanWeight(seconds - 0.23), ballOwner = "actor", label = "\u9886\u7403\u540C\u65F6\u89C2\u5BDF\u524D\u573A";
      break;
    }
    case "oneTouch": {
      let shot = outcome === "shot", contact = p(56, 34), end = shot ? p(105, 34, 1.2) : p(78, 34);
      actor = p(55, 34), actorPose = q < 0.3 ? sampleFootballPose("receive_run", f(q, 0, 0.3)) : sampleKickMotion(q, { contact: 0.46, end: 0.82, kind: shot ? "shoot" : "pass", windup: 0.16 }), actorPose = face(actorPose, turn(q, 0.4, 1, 0.37, 0.64), turn(q, -1, 1, 0.31, 0.59)), ball = q < 0.46 ? fly2(p(40, 34), contact, f(q, 0, 0.46)) : fly2(contact, end, f(q, 0.46, 0.96), shot ? 1.25 : 0), ballOwner = (q < 0.46, "flight"), kickCue = sampleKickCue(q, { contact: 0.46, point: contact, kind: shot ? "shoot" : "pass" }), label = shot ? "\u4E0D\u505C\u7403\u76F4\u63A5\u8D77\u811A\u5C04\u95E8" : "\u4E0D\u505C\u7403\u76F4\u63A5\u4F20\u51FA";
      break;
    }
    case "turn": {
      let left = outcome === "left", initial = left ? 1 : -1, finish = -initial, start = p(55 - 4 * initial, 34), mid = p(55, 34), overshoot = p(55 + 1.4 * initial, 34.4), curve = p(55 - 0.7 * initial, 35.3), end = p(55 - 10 * initial, 34);
      actor = q < 0.26 ? at(start, mid, f(q, 0, 0.26)) : q < 0.45 ? at(mid, overshoot, f(q, 0.26, 0.45)) : q < 0.69 ? at(overshoot, curve, f(q, 0.45, 0.69)) : at(curve, end, f(q, 0.69, 1));
      let body = turn(q, initial, finish, 0.36, 0.69), head2 = turn(q, initial, finish, 0.32, 0.65);
      target = { x: body, y: q > 0.3 && q < 0.72 ? 1 : 0 }, actorPose = q < 0.26 ? sampleFootballPose("forward_run", f(q, 0, 0.26) / 3) : q < 0.69 ? sampleFootballPose("mark_run", 0) : sampleFootballPose("forward_run", f(q, 0.69, 1) / 3), actorPose = face({ ...actorPose, lean: body * (q < 0.69 ? 4 : 10) }, body, head2, 1), label = left ? "\u51CF\u901F\u8D70\u5F27\u7EBF\u540E\u5411\u5DE6\u542F\u52A8" : "\u51CF\u901F\u8D70\u5F27\u7EBF\u540E\u5411\u53F3\u542F\u52A8";
      break;
    }
    case "leadReceive": {
      let miss = outcome === "miss", side = outcome === "side", contact = p(55, 34), end = side ? p(59, 27) : p(66, 34);
      actor = q < 0.39 ? at(p(57, 36), p(55, 34), f(q, 0, 0.39)) : q < 0.55 || miss ? contact : at(contact, end, f(q, 0.55, 0.97)), actorPose = q < 0.55 ? sampleFootballPose("receive_run", f(q, 0, 0.55)) : sampleFootballPose(miss ? "block_miss" : "forward_run", f(q, 0.55, 1) / 3);
      let destination = side ? 0.5 : 1, body = miss ? turn(q, -1, 1, 0.72, 1) : turn(q, -1, destination, 0.53, 0.84), head2 = miss ? turn(q, -1, 1, 0.68, 0.96) : turn(q, -1, destination, 0.5, 0.81);
      actorPose = face(actorPose, body, head2, side ? -1 : 1), target = { x: body, y: side ? -0.5 : 0 }, ball = q < 0.52 ? fly2(p(37, 34), contact, f(q, 0, 0.52)) : miss ? fly2(contact, p(74, 34), f(q, 0.52, 0.98)) : fly2(contact, side ? p(59.8, 27) : p(66.8, 34), f(q, 0.52, 0.98)), ballOwner = miss ? "flight" : q >= 0.55 ? "actor" : "flight", label = miss ? "\u505C\u7403\u5931\u8D25\uFF0C\u7403\u7EE7\u7EED\u6EDA\u52A8" : side ? "\u63A5\u7403\u540E\u5411\u4FA7\u65B9\u9886\u8D70" : "\u63A5\u7403\u540E\u987A\u52BF\u5411\u524D\u9886\u8D70";
      break;
    }
    case "poke": {
      actor = q < 0.48 ? p(54, 34) : outcome === "miss" ? at(p(54, 34), p(62, 34), f(q, 0.48, 0.95)) : p(54, 34), defender = q < 0.48 ? at(p(61, 34), p(56, 34), f(q, 0.05, 0.48)) : outcome === "win" ? at(p(56, 34), p(52, 38), f(q, 0.48, 0.9)) : p(56, 34), actorPose = sampleFootballPose(outcome === "miss" ? "forward_run" : "mark_run", f(q, 0.48, 1) / 3), defenderPose = q < 0.48 ? sampleFootballPose("cut_lane_run", f(q, 0.05, 0.48) / 3) : sampleFootballPose(outcome === "miss" ? "block_miss" : "block_control", f(q, 0.48, 1) / 3);
      let defenderFace = outcome === "miss" ? turn(q, -1, 1, 0.62, 0.94) : -1;
      actorPose = face(actorPose, 1), defenderPose = face(defenderPose, defenderFace), defenderDirection = { x: defenderFace, y: 0 }, ball = q < 0.48 ? p(55, 34) : outcome === "win" ? fly2(p(55, 34), p(52.7, 38), f(q, 0.48, 0.9)) : outcome === "loose" ? fly2(p(55, 34), p(49, 29), f(q, 0.48, 0.88)) : fly2(p(55, 34), p(62.8, 34), f(q, 0.48, 0.92)), ballOwner = q < 0.48 || outcome === "miss" ? "actor" : outcome === "win" ? "defender" : "loose", label = outcome === "win" ? "\u7AD9\u7ACB\u6345\u7403\u540E\u63A7\u5236\u5E76\u5E26\u79BB" : outcome === "loose" ? "\u77ED\u4FC3\u89E6\u7403\uFF0C\u7403\u5F39\u5411\u7A7A\u683C" : "\u5C01\u4F4F\u8DEF\u7EBF\u4F46\u672A\u78B0\u7403\uFF0C\u53CA\u65F6\u6536\u6B65";
      break;
    }
    case "keeperHands": {
      actorGoalkeeper = !0, target = { x: -1, y: 0 };
      let open = outcome === "open", save = outcome === "save", reach = open ? 0 : ease4(f(q, 0.27, 0.62)) * (1 - ease4(f(q, 0.72, 0.96)));
      actor = p(96 - (save ? 3.3 : 2.2) * reach, 34 - (save ? 1 : 0.7) * reach), actorHands = open ? "open" : save ? "save" : "punch", actorPose = sampleFootballPose(open ? "mark_run" : save ? "keeper_second_claim" : "keeper_release", f(q, 0.2, 0.8)), actorPose = face(actorPose, -1), actorPose.lean = open ? 0 : (save ? -32 : -24) * reach, open || (actorPose.lift = (actorPose.lift || 0) + (save ? 0.45 : 0.22) * reach), ball = open ? p(80, 34) : q < 0.62 ? fly2(p(76, 34, save ? 1 : 2.7), p(save ? 91.8 : 92.2, 34, save ? 0.7 : 2.2), f(q, 0, 0.62), save ? 0.4 : 0.2) : save ? at(p(91.8, 34, 0.7), p(95, 34), f(q, 0.62, 0.85)) : fly2(p(92.2, 34, 2.2), p(70, 27, 3), f(q, 0.62, 0.98), 2.2), keeperMotion = open ? null : { mode: save ? "save" : "punch", target: p(save ? 91.8 : 92.2, 34, save ? 0.7 : 2.2), reach, impact: Math.max(0, 1 - Math.abs(q - 0.62) / 0.055) }, ballOwner = save && q > 0.84 ? "actor" : "flight", label = open ? "\u95E8\u5C06\u5F20\u5F00\u53CC\u81C2\uFF0C\u7B49\u5F85\u9884\u5B9A\u5C04\u95E8" : save ? "\u95E8\u5C06\u53CC\u81C2\u6251\u6551\u5E76\u63A7\u5236" : "\u95E8\u5C06\u5355\u62F3\u5728\u63A5\u89E6\u70B9\u51FB\u7403\uFF0C\u7403\u5373\u523B\u98DE\u79BB";
      break;
    }
  }
  return { actor, defender, ball, actorPose, defenderPose, target, defenderDirection, ballOwner, label, kickCue, actorGoalkeeper, actorHands, keeperMotion };
}

// src/animation-atomic/highlight-scenes.js
var b = (until, atom, ball, people2, end) => ({ until, atom, ball, people: people2, end }), p2 = (x, y, z = 0) => ({ x, y, z }), lerp4 = (a, b2, t) => a + (b2 - a) * clamp5(t), between = (a, b2, t) => ({ x: lerp4(a.x, b2.x, smooth2(t)), y: lerp4(a.y, b2.y, smooth2(t)), z: lerp4(a.z || 0, b2.z || 0, smooth2(t)) }), f2 = (q, a, b2) => clamp5((q - a) / (b2 - a)), HIGHLIGHT_SCENES = [
  { id: "A01", name: "\u4EBA\u7403\u5206\u8FC7", action: "splitDribble", duration: 2.1, description: "\u7403\u4ECE\u9632\u5B88\u8005\u4E00\u4FA7\u8D9F\u8FC7\uFF0C\u4EBA\u6CBF\u53E6\u4E00\u4FA7\u5730\u9762\u7ED5\u884C\uFF1B\u4E24\u6761\u8DEF\u7EBF\u5728\u9632\u5B88\u8005\u8EAB\u540E\u91CD\u65B0\u6C47\u5408\u3002", triggers: { kept: "\u6301\u7403\u8005\u6B63\u9762\u9047\u9632\u5B88\u8005\uFF0C\u9632\u5B88\u8005\u8EAB\u540E\u6709\u5408\u6CD5\u7A7A\u4F4D\uFF1B\u5DF2\u9884\u7F6E\u7403\u548C\u4EBA\u5206\u522B\u8D70\u4E24\u4FA7\uFF0C\u6301\u7403\u8005\u5148\u8FFD\u4E0A\u7403\u3002", lost: "\u6301\u7403\u8005\u5C1D\u8BD5\u4EBA\u7403\u5206\u8FC7\uFF0C\u4F46\u5DF2\u9884\u7F6E\u9632\u5B88\u8005\u5148\u63A7\u5236\u88AB\u8D9F\u51FA\u7684\u7403\u3002" }, outcomes: [["kept", "\u6210\u529F\uFF1A\u7ED5\u4EBA\u8FFD\u7403"], ["lost", "\u5931\u8D25\uFF1A\u9632\u5B88\u5148\u5230"]] },
  { id: "J01", name: "\u8DC3\u8D77\u8EB2\u94F2", action: "jumpSlide", duration: 1.85, description: "\u6301\u7403\u8005\u5148\u63A8\u7403\u51FA\u6ED1\u94F2\u7EBF\u8DEF\uFF0C\u518D\u771F\u6B63\u8DC3\u8D77\u8EB2\u8FC7\u8D34\u5730\u6ED1\u884C\u7684\u5BF9\u624B\uFF1B\u5F71\u5B50\u7559\u5728\u5730\u4E0A\u3002", triggers: { kept: "\u5BF9\u624B\u9009\u62E9\u6ED1\u94F2\uFF0C\u6301\u7403\u8005\u672C\u6B21\u5DF2\u9884\u7F6E\u5148\u63A8\u7403\u3001\u8DC3\u8FC7\u9632\u5B88\u8005\u5E76\u7EE7\u7EED\u63A7\u5236\u3002", lost: "\u5BF9\u624B\u9009\u62E9\u6ED1\u94F2\uFF0C\u6301\u7403\u8005\u5C1D\u8BD5\u8DC3\u8FC7\uFF0C\u4F46\u5DF2\u9884\u7F6E\u9632\u5B88\u8005\u5148\u78B0\u5230\u7403\u5F62\u6210\u677E\u7403\u3002" }, outcomes: [["kept", "\u6210\u529F\uFF1A\u843D\u5730\u5E26\u7403"], ["lost", "\u5931\u8D25\uFF1A\u7403\u88AB\u94F2\u677E"]] }
], BEATS2 = {
  splitDribble: {
    kept: [b(0.18, "\u8D9F\u5411\u4E00\u4FA7", "\u6301\u7403\u8005\u5C06\u7403\u63A8\u5411\u9632\u5B88\u8005\u4E0A\u4FA7", "\u8FDB\u653B\u8005:\u8EAB\u4F53\u671D\u524D\uFF0C\u51C6\u5907\u8D70\u9632\u5B88\u8005\u4E0B\u4FA7", "\u7403\u4E0E\u4EBA\u5F00\u59CB\u5206\u79BB"), b(0.45, "\u4E24\u4FA7\u901A\u8FC7", "\u7403\u6CBF\u4E0A\u4FA7\u5730\u9762\u6EDA\u8FC7\u9632\u5B88\u8005", "\u8FDB\u653B\u8005:\u6CBF\u4E0B\u4FA7\u5730\u9762\u5F27\u7EBF\u8DD1\u8FC7\uFF1B\u9632\u5B88\u8005:\u8F6C\u8EAB\u8DDF\u7403", "\u4EBA\u7403\u5206\u8D70\u4E24\u4FA7"), b(0.72, "\u8EAB\u540E\u8FFD\u7403", "\u7403\u5230\u8FBE\u9632\u5B88\u8005\u8EAB\u540E\u7684\u5DF2\u5B9A\u843D\u70B9", "\u8FDB\u653B\u8005:\u8DD1\u56DE\u7403\u8DEF\uFF1B\u9632\u5B88\u8005:\u672A\u5148\u89E6\u7403", "\u8FDB\u653B\u8005\u8FFD\u4E0A"), b(1, "\u91CD\u65B0\u63A7\u5236", "\u7403\u5728\u8FDB\u653B\u8005\u8EAB\u524D", "\u8FDB\u653B\u8005:\u89E6\u7403\u7EE7\u7EED\u63A8\u8FDB\uFF1B\u9632\u5B88\u8005:\u8F6C\u8EAB\u56DE\u8FFD", "\u6309\u9884\u7F6E\u7ED3\u679C\u63A7\u7403")],
    lost: [b(0.18, "\u8D9F\u5411\u4E00\u4FA7", "\u6301\u7403\u8005\u5C06\u7403\u63A8\u5411\u9632\u5B88\u8005\u4E0A\u4FA7", "\u8FDB\u653B\u8005:\u51C6\u5907\u7ED5\u4E0B\u4FA7", "\u7403\u4E0E\u4EBA\u5F00\u59CB\u5206\u79BB"), b(0.45, "\u4E24\u4FA7\u901A\u8FC7", "\u7403\u6CBF\u4E0A\u4FA7\u5730\u9762\u6EDA\u5411\u9632\u5B88\u8005", "\u8FDB\u653B\u8005:\u6CBF\u4E0B\u4FA7\u8DD1\uFF1B\u9632\u5B88\u8005:\u671D\u7403\u8F6C\u8EAB", "\u8FDB\u5165\u4E89\u62A2"), b(0.72, "\u9632\u5B88\u5148\u89E6\u7403", "\u7403\u5728\u65E2\u5B9A\u63A5\u89E6\u70B9\u88AB\u9632\u5B88\u8005\u63A7\u5236", "\u9632\u5B88\u8005:\u4F38\u8EAB\u63A7\u5236\uFF1B\u8FDB\u653B\u8005:\u5C1A\u5728\u53E6\u4E00\u4FA7", "\u5931\u8D25\u5DF2\u5B9A"), b(1, "\u9632\u5B88\u5E26\u79BB", "\u7403\u8DDF\u968F\u9632\u5B88\u8005\u79BB\u5F00", "\u9632\u5B88\u8005:\u6536\u7403\u5E26\u79BB\uFF1B\u8FDB\u653B\u8005:\u6B62\u6B65", "\u7403\u6743\u5F52\u9632\u5B88\u65B9")]
  },
  jumpSlide: {
    kept: [b(0.2, "\u63A8\u7403\u907F\u94F2", "\u7403\u5411\u524D\u79BB\u5F00\u6ED1\u94F2\u7EBF\u8DEF", "\u8FDB\u653B\u8005:\u4FDD\u6301\u5730\u9762\u8DD1\u59FF\uFF1B\u9632\u5B88\u8005:\u964D\u4F4E\u91CD\u5FC3", "\u7403\u5148\u8131\u79BB\u5371\u9669"), b(0.46, "\u8D77\u8DF3", "\u7403\u7EE7\u7EED\u5411\u524D\u6EDA\u52A8", "\u8FDB\u653B\u8005:\u8EAB\u4F53\u62AC\u5347\uFF0C\u5F71\u5B50\u4ECD\u5728\u5730\u4E0A\uFF1B\u9632\u5B88\u8005:\u5F00\u59CB\u8D34\u5730\u6ED1\u884C", "\u4EBA\u4E0E\u7403\u5206\u5F00"), b(0.72, "\u8D8A\u8FC7\u4E0E\u843D\u5730", "\u7403\u5DF2\u8D8A\u8FC7\u9632\u5B88\u8005", "\u8FDB\u653B\u8005:\u771F\u6B63\u8D8A\u8FC7\u6ED1\u94F2\u8005\u5E76\u843D\u5730\uFF1B\u9632\u5B88\u8005:\u8D34\u5730\u6ED1\u8FC7", "\u8FDB\u653B\u8005\u8FFD\u7403"), b(1, "\u7EE7\u7EED\u5E26\u7403", "\u7403\u5728\u9884\u5B9A\u7EC8\u70B9\u811A\u8FB9", "\u8FDB\u653B\u8005:\u8FFD\u4E0A\u7403\uFF1B\u9632\u5B88\u8005:\u6536\u52BF", "\u4FDD\u6301\u63A7\u7403")],
    lost: [b(0.2, "\u63A8\u7403\u907F\u94F2", "\u7403\u5411\u524D\u79BB\u5F00\u811A\u8FB9", "\u8FDB\u653B\u8005:\u51C6\u5907\u8EB2\u94F2\uFF1B\u9632\u5B88\u8005:\u964D\u4F4E\u91CD\u5FC3", "\u7403\u79BB\u8EAB"), b(0.46, "\u8D77\u8DF3", "\u7403\u6765\u5230\u6ED1\u94F2\u63A5\u89E6\u5904", "\u8FDB\u653B\u8005:\u8EAB\u4F53\u62AC\u5347\uFF1B\u9632\u5B88\u8005:\u8D34\u5730\u6ED1\u5411\u7403", "\u53CC\u65B9\u63A5\u8FD1"), b(0.72, "\u9632\u5B88\u78B0\u7403", "\u7403\u6CBF\u9884\u7F6E\u65B9\u5411\u5F39\u5230\u7A7A\u4F4D", "\u8FDB\u653B\u8005:\u8D8A\u8FC7\u5BF9\u624B\u4F46\u672A\u5E26\u56DE\u7403\uFF1B\u9632\u5B88\u8005:\u89E6\u7403\u6ED1\u8FC7", "\u5F62\u6210\u677E\u7403"), b(1, "\u843D\u5730\u6B62\u6B65", "\u7403\u5728\u9884\u7F6E\u65E0\u4EBA\u4F4D\u7F6E", "\u8FDB\u653B\u8005:\u843D\u5730\uFF1B\u9632\u5B88\u8005:\u6536\u52BF", "\u540E\u7EED\u4E89\u62A2\u53E6\u7B97")]
  }
}, isHighlightAction = (action) => Object.hasOwn(BEATS2, action), highlightBeats = (action, outcome) => BEATS2[action]?.[outcome] || [];
function sampleHighlightScene(action, seconds, duration, outcome) {
  let q = clamp5(seconds / duration), success = outcome === "kept", actor, defender, ball, actorPose, defenderPose, target, defenderDirection, ballOwner, label, slideDefender = 0;
  if (action === "splitDribble") {
    actor = q < 0.18 ? p2(55, 34) : q < 0.45 ? between(p2(55, 34), p2(60, 36.3), f2(q, 0.18, 0.45)) : q < 0.72 ? between(p2(60, 36.3), success ? p2(68, 35) : p2(66, 36.3), f2(q, 0.45, 0.72)) : success ? between(p2(68, 35), p2(72, 34), f2(q, 0.72, 1)) : p2(66, 36.3), defender = success || q < 0.45 ? p2(64, 34) : q < 0.58 ? between(p2(64, 34), p2(65, 29), f2(q, 0.45, 0.58)) : between(p2(65, 29), p2(61, 29), f2(q, 0.58, 1)), ball = q < 0.18 ? between(p2(56, 34), p2(57, 33.4), f2(q, 0, 0.18)) : q < 0.45 ? between(p2(57, 33.4), p2(65, 29), f2(q, 0.18, 0.45)) : success ? q < 0.72 ? between(p2(65, 29), p2(70, 31), f2(q, 0.45, 0.72)) : between(p2(70, 31), p2(72.7, 34), f2(q, 0.72, 1)) : q < 0.58 ? p2(65, 29) : between(p2(65, 29), p2(61.5, 29), f2(q, 0.58, 1));
    let aFace = 1, dFace = success ? turn(q, -1, 1, 0.46, 0.75) : q < 0.42 ? -1 : q < 0.6 ? turn(q, -1, 1, 0.42, 0.6) : turn(q, 1, -1, 0.61, 0.85);
    actorPose = face(sampleFootballPose(q < 0.18 ? "mark_run" : "forward_run", q / 3), aFace), defenderPose = face(sampleFootballPose(success ? "mark_run" : q < 0.58 ? "cut_lane_run" : "forward_run", q / 3), dFace), target = { x: aFace, y: q < 0.72 ? 0.35 : 0 }, defenderDirection = { x: dFace, y: 0 }, ballOwner = q < 0.18 || success && q > 0.82 ? "actor" : !success && q > 0.58 ? "defender" : "flight", label = success ? "\u4EBA\u7403\u4E24\u4FA7\u901A\u8FC7\uFF0C\u8EAB\u540E\u91CD\u65B0\u63A7\u5236" : "\u9632\u5B88\u8005\u5148\u5230\u7403\u8DEF\uFF0C\u593A\u7403\u5E26\u79BB";
  } else {
    actor = q < 0.2 ? p2(55, 34) : q < 0.46 ? between(p2(55, 34), p2(59, 34), f2(q, 0.2, 0.46)) : q < 0.72 ? between(p2(59, 34), p2(65, 34), f2(q, 0.46, 0.72)) : success ? between(p2(65, 34), p2(70, 34), f2(q, 0.72, 1)) : p2(65, 34), defender = q < 0.2 ? p2(67, 34) : q < 0.72 ? between(p2(67, 34), p2(58, 34), f2(q, 0.2, 0.72)) : p2(58, 34), ball = q < 0.2 ? between(p2(56, 34), p2(57, 34), f2(q, 0, 0.2)) : q < 0.46 ? between(p2(57, 34), p2(success ? 64 : 61.3, 34), f2(q, 0.2, 0.46)) : success ? q < 0.72 ? between(p2(64, 34), p2(69, 34), f2(q, 0.46, 0.72)) : between(p2(69, 34), p2(70.8, 34), f2(q, 0.72, 1)) : q < 0.55 ? p2(61.3, 34) : between(p2(61.3, 34), p2(54, 29), f2(q, 0.55, 1));
    let jump = q < 0.24 ? 0 : q < 0.68 ? 1.65 * Math.sin(Math.PI * f2(q, 0.24, 0.68)) : 0;
    actorPose = face(sampleFootballPose("forward_run", q / 3), 1), actorPose.lift = (actorPose.lift || 0) + jump, defenderPose = face(sampleFootballPose(success ? "slide_miss" : "slide_loose", q), -1), slideDefender = q < 0.18 ? 0 : q < 0.3 ? smooth2(f2(q, 0.18, 0.3)) : q < 0.75 ? 1 : 1 - smooth2(f2(q, 0.75, 0.93)), target = { x: 1, y: 0 }, defenderDirection = { x: -1, y: 0 }, ballOwner = q < 0.2 || success && q > 0.85 ? "actor" : !success && q > 0.55 ? "loose" : "flight", label = success ? "\u5148\u63A8\u7403\uFF0C\u518D\u8DC3\u8FC7\u6ED1\u94F2\u5E76\u8FFD\u56DE" : "\u8FDB\u653B\u8005\u8D8A\u8FC7\u5BF9\u624B\uFF0C\u7403\u88AB\u94F2\u6210\u677E\u7403";
  }
  return { actor, defender, ball, actorPose, defenderPose, target, defenderDirection, ballOwner, label, slideDefender, slideTrail: action === "jumpSlide" && slideDefender > 0.05 ? { point: defender, weight: slideDefender } : null };
}

// public/animation-v4/legacy-actions.js
var legacy = (() => {
  "use strict";
  let POSES2 = {
    stand: { lean: 0, shiftX: 0, shiftY: 0, headX: 0 },
    start: { lean: 5, shiftX: 0.05, shiftY: -0.04, headX: 0.27 },
    runLow: { lean: 6, shiftX: 0.1, shiftY: -0.08, headX: 0.33 },
    runHigh: { lean: 6, shiftX: 0.1, shiftY: 0.08, headX: 0.33 },
    touch: { lean: 8, shiftX: 0.16, shiftY: -0.05, headX: 0.33 },
    collect: { lean: 3, shiftX: 0.03, shiftY: -0.02, headX: 0.15 },
    sprintLow: { lean: 9, shiftX: 0.16, shiftY: -0.1, headX: 0.43 },
    sprintHigh: { lean: 9, shiftX: 0.16, shiftY: 0.1, headX: 0.43 },
    brake: { lean: -4, shiftX: -0.07, shiftY: -0.1, headX: -0.13 },
    passSet: { lean: 3, shiftX: -0.1, shiftY: -0.08, headX: 0.15, headY: -0.04, width: 0.94 },
    passContact: { lean: 8, shiftX: 0.18, shiftY: -0.02, headX: 0.32, headY: -0.04 },
    passFollow: { lean: 4, shiftX: 0.16, shiftY: 0.02, headX: 0.24 },
    receiveReady: { lean: 4, shiftX: 0.05, shiftY: -0.08, headX: 0.18, headY: -0.04 },
    receiveContact: { lean: 6, shiftX: 0.15, shiftY: -0.13, headX: 0.25, headY: -0.06 },
    cushion: { lean: -3, shiftX: -0.08, shiftY: -0.14, headX: -0.1, headY: -0.05 },
    turn: { lean: 2, shiftX: 0, shiftY: -0.04, headX: 0.08, width: 0.78 },
    shotSet: { lean: 7, shiftX: -0.08, shiftY: -0.13, headX: 0.27, headY: -0.1, width: 0.88 },
    shotContact: { lean: 16, shiftX: 0.24, shiftY: -0.05, headX: 0.46, headY: -0.1 },
    shotFollow: { lean: 21, shiftX: 0.35, shiftY: 0.02, headX: 0.57, headY: -0.06, width: 0.94 },
    shotLand: { lean: 9, shiftX: 0.14, shiftY: -0.13, headX: 0.38, headY: -0.02 }
  }, clamp13 = (v, a = 0, b2 = 1) => Math.max(a, Math.min(b2, v)), ease7 = (t) => (t = clamp13(t), t * t * (3 - 2 * t)), lerp5 = (a, b2, t) => a + (b2 - a) * clamp13(t), length = 8.2222222222, SPECS2 = {
    carry: { cycle: 2.9, labels: ["\u542F\u52A8", "\u89E6\u7403", "\u8DD1\u52A8", "\u505C\u7A33"] },
    run: { cycle: 2.9, labels: ["\u542F\u52A8", "\u52A0\u901F", "\u8DD1\u52A8", "\u505C\u6B65"] },
    pass: { cycle: 3.6, labels: ["\u51C6\u5907", "\u89E6\u7403", "\u9001\u51FA", "\u6536\u52BF"] },
    receive: { cycle: 3.8, labels: ["\u8FCE\u7403", "\u63A5\u89E6", "\u7F13\u51B2", "\u63A7\u4F4F"] },
    shoot: { cycle: 3.6, labels: ["\u52A9\u8DD1", "\u51C6\u5907", "\u53D1\u529B", "\u968F\u52BF"] }
  }, actor = (x, pose2 = "stand", dir = 1, num = "10") => ({ x, pose: pose2, dir, num });
  function carryFrame(t) {
    if (t < 0.3) return { actors: [actor(0)], ball: 1.1, phase: -1 };
    if (t < 0.48) return { actors: [actor(0, "start")], ball: 1.1, phase: 0 };
    if (t < 1.84) {
      let q = clamp13((t - 0.48) / 1.36), person = ease7(q), touches = [0, 0.32, 0.64, 1], index = q < 0.32 ? 0 : q < 0.64 ? 1 : 2, u = (q - touches[index]) / (touches[index + 1] - touches[index]), ball2 = person + (1 - person) * 0.12 * 4 * u * (1 - u), contact = (q - touches[index]) * 1.36 < 0.05, pose2 = contact ? "touch" : (t - 0.48) % 0.28 < 0.13 ? "runLow" : "runHigh";
      return { actors: [actor(person * length, pose2)], ball: ball2 * length + 1.1, phase: contact ? 1 : 2 };
    }
    return { actors: [actor(length, t < 2.02 ? "collect" : "stand")], ball: length + 1.1, phase: 3 };
  }
  function runFrame(t) {
    if (t < 0.3) return { actors: [actor(0)], phase: -1 };
    if (t < 0.48) return { actors: [actor(0, "start")], phase: 0 };
    if (t < 1.78) {
      let q = clamp13((t - 0.48) / 1.3), x = ease7(q) * length, pose2 = q > 0.83 ? "brake" : q < 0.2 ? (t - 0.48) % 0.24 < 0.12 ? "runLow" : "runHigh" : (t - 0.48) % 0.24 < 0.12 ? "sprintLow" : "sprintHigh";
      return { actors: [actor(x, pose2)], phase: q > 0.83 ? 3 : q < 0.2 ? 1 : 2 };
    }
    return { actors: [actor(length, t < 1.96 ? "collect" : "stand")], phase: 3 };
  }
  function passFrame(t) {
    let pose2 = "stand", x = 0, phase = -1;
    t >= 0.35 && t < 0.9 ? (pose2 = "passSet", phase = 0) : t >= 0.9 && t < 1.01 ? (pose2 = "passContact", phase = 1) : t >= 1.01 && t < 1.29 ? (pose2 = "passFollow", phase = 2) : t >= 1.29 && (pose2 = t < 1.49 ? "collect" : "stand", phase = 3), t >= 0.9 && (x = 0.3 * ease7((t - 0.9) / 0.35));
    let ball2 = 1.1, receiverPose = t < 1.46 ? "stand" : "receiveReady";
    return t >= 0.9 && t < 1.7 ? ball2 = lerp5(1.1, 13.05, (t - 0.9) / 0.7999999999999999) : t >= 1.7 && (ball2 = lerp5(13.05, 13.55, 1 - Math.pow(1 - clamp13((t - 1.7) / 0.21999999999999997), 2)), receiverPose = t < 1.78 ? "receiveContact" : t < 1.92 ? "cushion" : t < 2.1 ? "collect" : "stand"), { actors: [actor(x, pose2), actor(14.5, receiverPose, -1, "8")], ball: ball2, phase };
  }
  function receiveFrame(t) {
    let x = 10.1, pose2 = "stand", dir = -1, phase = -1;
    if (t >= 0.28 && t < 1.08)
      x = lerp5(10.1, 9.6, ease7((t - 0.28) / 0.5)), pose2 = t < 0.68 ? "runLow" : "receiveReady", phase = 0;
    else if (t >= 1.08 && t < 1.34)
      x = lerp5(9.6, 9.74, ease7((t - 1.08) / 0.26)), pose2 = t < 1.16 ? "receiveContact" : "cushion", phase = t < 1.16 ? 1 : 2;
    else if (t >= 1.34 && t < 1.63)
      x = 9.74, pose2 = "collect", phase = 3;
    else if (t >= 1.63 && t < 1.85)
      x = 9.74, pose2 = "turn", dir = t < 1.74 ? -1 : 1, phase = 3;
    else if (t >= 1.85) {
      let q = clamp13((t - 1.85) / 0.5499999999999998);
      x = 9.74 + 1.9 * ease7(q), dir = 1, pose2 = t < 2.4 ? t < 1.94 ? "touch" : (t - 1.85) % 0.28 < 0.13 ? "runLow" : "runHigh" : t < 2.57 ? "collect" : "stand", phase = 3;
    }
    let ball2 = 2;
    if (t >= 0.28 && t < 1.08) ball2 = lerp5(2, 8.15, (t - 0.28) / 0.8);
    else if (t >= 1.08 && t < 1.34) ball2 = lerp5(8.15, 8.79, 1 - Math.pow(1 - clamp13((t - 1.08) / 0.26), 2));
    else if (t >= 1.34 && t < 1.63) ball2 = 8.79;
    else if (t >= 1.63 && t < 1.85) ball2 = 8.79;
    else if (t >= 1.85) {
      let q = clamp13((t - 1.85) / 0.5499999999999998);
      ball2 = 8.79 + 4.05 * (1 - Math.pow(1 - q, 2));
    }
    let ballY = t >= 1.85 && t < 2.4 ? Math.sin(clamp13((t - 1.85) / (2.4 - 1.85)) * Math.PI) * 0.35 : 0;
    return { actors: [actor(x, pose2, dir, "8")], ball: ball2, ballY, phase };
  }
  let SAMPLERS = { carry: carryFrame, run: runFrame, pass: passFrame, receive: receiveFrame, shoot: shootFrame };
  function sample3(action, seconds) {
    let cycle2 = SPECS2[action].cycle, t = (seconds % cycle2 + cycle2) % cycle2, f3 = SAMPLERS[action](t, Math.floor(seconds / cycle2));
    return f3.direction = ["carry", "run"].includes(action) && Math.floor(seconds / cycle2) % 2 === 1 ? -1 : 1, f3;
  }
  function figure(ctx, x, y, r, p3, dir, num, color = "#1e6fff") {
    ctx.fillStyle = "rgba(0,0,0,.35)", ctx.beginPath(), ctx.ellipse(x, y, r, r * 0.4, 0, 0, Math.PI * 2), ctx.fill(), ctx.save(), ctx.translate(x + dir * r * p3.shiftX, y - r * 0.75 - r * p3.shiftY), ctx.rotate(dir * p3.lean * Math.PI / 180);
    let width = p3.width ?? 1;
    ctx.fillStyle = color, ctx.fillRect(-r * 0.72 * width, -r * 2.25, r * 1.44 * width, r * 2.25), ctx.fillStyle = "#fff", ctx.textAlign = "center", ctx.font = `bold ${Math.round(13 * r / 14)}px system-ui`, ctx.fillText(num, 0, -r * 0.8), ctx.restore();
    let hx = x + dir * r * p3.headX, hy = y - r * (3.4 + (p3.headY ?? 0));
    if (p3.rigid) {
      let angle = dir * p3.lean * Math.PI / 180;
      hx = x + dir * r * p3.shiftX + 2.65 * r * Math.sin(angle), hy = y - r * 0.75 - r * p3.shiftY - 2.65 * r * Math.cos(angle);
    }
    ctx.fillStyle = "#f1c9a5", ctx.beginPath(), ctx.arc(hx, hy, r * 0.6, 0, Math.PI * 2), ctx.fill();
  }
  function ball(ctx, x, y, ground, r, travel, shadow = !0) {
    shadow && (ctx.fillStyle = "rgba(0,0,0,.28)", ctx.beginPath(), ctx.ellipse(x, ground + r * 0.625, r * 0.95, r * 0.32, 0, 0, Math.PI * 2), ctx.fill()), ctx.save(), ctx.translate(x, y), ctx.rotate(travel / r), ctx.fillStyle = "#fff", ctx.strokeStyle = "#161616", ctx.lineWidth = Math.max(1.2, r * 0.15), ctx.beginPath(), ctx.arc(0, 0, r, 0, Math.PI * 2), ctx.fill(), ctx.stroke(), ctx.fillStyle = "#1b2730", ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      let a = i * Math.PI * 2 / 5 - Math.PI / 2, px = Math.cos(a) * r * 0.34, py = Math.sin(a) * r * 0.34;
      i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
    }
    ctx.closePath(), ctx.fill(), ctx.restore();
  }
  function text(ctx, value, x, y, size, color = "#9eabc2", align = "left") {
    ctx.fillStyle = color, ctx.font = `${size}px system-ui`, ctx.textAlign = align, ctx.fillText(value, x, y);
  }
  function poly2(ctx, points, fill) {
    ctx.beginPath(), points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)), ctx.closePath(), fill ? (ctx.fillStyle = fill, ctx.fill()) : ctx.stroke();
  }
  function fieldPoint(x, y) {
    let t = y / 68, half = (560 + t * 260) * 0.82;
    return { x: 540 + (x / 105 - 0.5) * 2 * half * 0.75, y: 56 + t * 175, s: 0.75 + t * 0.35 };
  }
  function pitch2(ctx) {
    for (let i = 0; i < 15; i++) {
      let points = [[i * 7, 0], [(i + 1) * 7, 0], [(i + 1) * 7, 68], [i * 7, 68]].map(([x, y]) => {
        let p3 = fieldPoint(x, y);
        return [p3.x, p3.y];
      });
      poly2(ctx, points, i % 2 ? "#378c3a" : "#2f7d32");
    }
    ctx.strokeStyle = "rgba(255,255,255,.12)", ctx.lineWidth = 1;
    for (let i = 1; i < 9; i++) {
      let a2 = fieldPoint(0, i * 68 / 9), b3 = fieldPoint(105, i * 68 / 9);
      ctx.beginPath(), ctx.moveTo(a2.x, a2.y), ctx.lineTo(b3.x, b3.y), ctx.stroke();
    }
    ctx.strokeStyle = "rgba(255,255,255,.8)", ctx.lineWidth = 2, poly2(ctx, [[0, 0], [105, 0], [105, 68], [0, 68]].map(([x, y]) => {
      let p3 = fieldPoint(x, y);
      return [p3.x, p3.y];
    }));
    let a = fieldPoint(52.5, 0), b2 = fieldPoint(52.5, 68);
    ctx.beginPath(), ctx.moveTo(a.x, a.y), ctx.lineTo(b2.x, b2.y), ctx.stroke();
    let c = fieldPoint(52.5, 34);
    ctx.beginPath(), ctx.ellipse(c.x, c.y, 62, 24, 0, 0, Math.PI * 2), ctx.stroke();
    for (let x of [0, 88.5]) poly2(ctx, [[x, 13.84], [x + 16.5, 13.84], [x + 16.5, 54.16], [x, 54.16]].map(([x2, y]) => {
      let p3 = fieldPoint(x2, y);
      return [p3.x, p3.y];
    }));
  }
  function render(canvas, action, seconds) {
    let ctx = canvas.getContext("2d"), f3 = sample3(action, seconds), mirror = f3.direction;
    ctx.clearRect(0, 0, 1080, 560), ctx.fillStyle = "#0c1b25", ctx.fillRect(0, 0, 1080, 560), text(ctx, "\u573A\u4E0A\u5C3A\u5BF8", 32, 32, 16, "#ffd54f"), text(ctx, f3.note ?? (mirror === -1 ? "\u5411\u5DE6\u63A8\u8FDB" : ""), 1048, 32, 13, void 0, "right"), pitch2(ctx);
    let worldStart = SPECS2[action].worldStart ?? (["shoot", "save", "goal", "header", "rebound"].includes(action) ? 77 : action === "pass" || action === "receive" || EXTENDED.has(action) ? 27 : 38.5), yFactor = EXTENDED.has(action) ? 6.5 : 1.7, worldX = (x) => mirror === 1 ? worldStart + x * 1.7027 : 105 - (worldStart + x * 1.7027);
    for (let a of [...f3.actors].sort((a2, b2) => (a2.y ?? 0) - (b2.y ?? 0))) {
      let p3 = fieldPoint(worldX(a.x), 34 + (a.y ?? 0) * yFactor);
      figure(ctx, p3.x, p3.y, 14 * p3.s * 0.75, POSES2[a.pose], a.dir * mirror, a.num, a.color);
    }
    if (f3.ball !== void 0) {
      let p3 = fieldPoint(worldX(f3.ball), 34 + (f3.ballY ?? 0) * yFactor), ground = p3.y - 6 * p3.s * 0.75;
      ball(ctx, p3.x, ground - (f3.ballHeight ?? 0) * 14 * p3.s * 0.75, ground, 8 * p3.s * 0.75, f3.ball * 120 * mirror, !f3.held);
    }
    if (f3.goal) {
      let p3 = fieldPoint(105, 34);
      ctx.strokeStyle = "#f3f7fc", ctx.lineWidth = 2, ctx.strokeRect(p3.x - 3, p3.y - 30, 11, 32), ctx.strokeStyle = "rgba(255,255,255,.3)";
      for (let y = 0; y < 30; y += 6)
        ctx.beginPath(), ctx.moveTo(p3.x - 3, p3.y - y), ctx.lineTo(p3.x + 8, p3.y - y), ctx.stroke();
    }
    ctx.fillStyle = "#102430", ctx.fillRect(0, 261, 1080, 240), text(ctx, "\u653E\u5927\u89C2\u5BDF", 32, 293, 16, "#ffd54f");
    let r = SPECS2[action].radius ?? (action.startsWith("a") ? 36 : ["carry", "run"].includes(action) ? 45 : 40), from = ["carry", "run"].includes(action) ? 310 : 210, baseY = action === "clearance" ? 475 : 471, screenX = (x) => mirror === 1 ? from + x * r : 1080 - (from + x * r);
    ctx.strokeStyle = "rgba(255,255,255,.09)", ctx.lineWidth = 1, ctx.beginPath(), ctx.moveTo(32, baseY), ctx.lineTo(1048, baseY), ctx.stroke();
    for (let x = from; x < 1e3; x += r * 4)
      ctx.beginPath(), ctx.moveTo(x, 322), ctx.lineTo(x, 488), ctx.stroke();
    if (f3.goal) {
      let gx = screenX(15.9);
      ctx.strokeStyle = "#dce9f6", ctx.lineWidth = 3, ctx.strokeRect(gx, baseY - 135, 53, 137), ctx.strokeStyle = "rgba(220,233,246,.2)", ctx.lineWidth = 1;
      for (let y = baseY - 135; y < baseY; y += 16)
        ctx.beginPath(), ctx.moveTo(gx, y), ctx.lineTo(gx + 53, y), ctx.stroke();
      for (let x = gx + 16; x < gx + 53; x += 16)
        ctx.beginPath(), ctx.moveTo(x, baseY - 135), ctx.lineTo(x, baseY), ctx.stroke();
    }
    for (let a of [...f3.actors].sort((a2, b2) => (a2.y ?? 0) - (b2.y ?? 0))) figure(ctx, screenX(a.x), baseY + (a.y ?? 0) * r * 0.6, r, POSES2[a.pose], a.dir * mirror, a.num, a.color);
    if (f3.ball !== void 0) {
      let ground = baseY - 6 * r / 14 + (f3.ballY ?? 0) * r * (EXTENDED.has(action) ? 0.6 : 1);
      ball(ctx, screenX(f3.ball), ground - (f3.ballHeight ?? 0) * r, ground, 8 * r / 14, f3.ball * r * mirror, !f3.held);
    }
    f3.scored && text(ctx, "\u8FDB\u7403", 1010, 294, 18, "#ffd54f", "right"), SPECS2[action].labels.forEach((label, i) => {
      let active = f3.phase === i;
      ctx.fillStyle = active ? "#ffd54f" : "#1a2a3c", ctx.beginPath(), ctx.roundRect(290 + i * 128, 519, 112, 28, 7), ctx.fill(), text(ctx, label, 346 + i * 128, 539, 14, active ? "#142033" : "#8495aa", "center");
    });
  }
  Object.assign(POSES2, {
    defend: { lean: 4, shiftX: 0.03, shiftY: -0.14, headX: 0.17, headY: -0.09 },
    challenge: { lean: 14, shiftX: 0.23, shiftY: -0.12, headX: 0.43, headY: -0.09 },
    feint: { lean: -8, shiftX: -0.18, shiftY: -0.14, headX: -0.2, headY: -0.08, width: 0.86 },
    shield: { lean: -6, shiftX: -0.12, shiftY: -0.18, headX: -0.12, headY: -0.12, width: 0.82 },
    beaten: { lean: -19, shiftX: -0.26, shiftY: -0.14, headX: -0.34, headY: -0.07 },
    whiff: { lean: 25, shiftX: 0.36, shiftY: -0.16, headX: 0.56, headY: -0.1 },
    intercept: { lean: 12, shiftX: 0.19, shiftY: -0.14, headX: 0.37, headY: -0.08 },
    block: { lean: 3, shiftX: 0.06, shiftY: -0.22, headX: 0.18, headY: -0.14, width: 1.13 },
    impact: { lean: -10, shiftX: -0.1, shiftY: -0.2, headX: -0.19, headY: -0.1, width: 1.08 },
    keeperReady: { lean: 7, shiftX: 0.03, shiftY: -0.2, headX: 0.24, headY: -0.13 },
    dive: { lean: 68, shiftX: 0.2, shiftY: 0.1, headX: 0, rigid: !0 },
    diveLand: { lean: 87, shiftX: 0.18, shiftY: -0.35, headX: 0, rigid: !0 },
    rise: { lean: 38, shiftX: 0.1, shiftY: -0.2, headX: 0, rigid: !0 },
    scoop: { lean: 38, shiftX: 0.16, shiftY: -0.18, headX: 0, rigid: !0 },
    hold: { lean: 0, shiftX: 0, shiftY: -0.04, headX: 0 },
    cheer: { lean: -4, shiftX: 0, shiftY: 0.48, headX: -0.1, headY: 0.48 },
    cheerLand: { lean: 0, shiftX: 0, shiftY: -0.14, headX: 0, headY: -0.1 }
  }), Object.assign(SPECS2, {
    press: { cycle: 3.6, labels: ["\u53D1\u73B0", "\u9760\u8FD1", "\u51CF\u901F", "\u538B\u8FEB"] },
    tackle: { cycle: 3.8, labels: ["\u9760\u8FD1", "\u63A5\u89E6", "\u593A\u7403", "\u63A7\u4F4F"] },
    dodge: { cycle: 3.8, labels: ["\u9760\u8FD1", "\u6643\u52A8", "\u53D8\u5411", "\u7A81\u7834"] },
    shield: { cycle: 3.8, labels: ["\u6765\u538B", "\u4FA7\u8EAB", "\u62A4\u4F4F", "\u8F6C\u51FA"] },
    beaten: { cycle: 3.8, labels: ["\u4E0A\u62A2", "\u5931\u624B", "\u5931\u8861", "\u6062\u590D"] },
    intercept: { cycle: 3.8, labels: ["\u9001\u7403", "\u5207\u5165", "\u63A5\u89E6", "\u7ED3\u679C"] },
    block: { cycle: 3.8, labels: ["\u5C04\u95E8", "\u5C01\u7EBF", "\u78B0\u649E", "\u5F39\u5F00"] },
    scramble: { cycle: 3.8, labels: ["\u677E\u7403", "\u4E89\u62A2", "\u5148\u5230", "\u63A7\u4F4F"] },
    save: { cycle: 4.2, labels: ["\u51C6\u5907", "\u79FB\u52A8", "\u63A5\u89E6", "\u7ED3\u679C"] },
    goal: { cycle: 4.4, labels: ["\u5C04\u95E8", "\u5165\u7F51", "\u56DE\u5E94", "\u6536\u52BF"] }
  });
  let EXTENDED = /* @__PURE__ */ new Set(["press", "tackle", "dodge", "shield", "beaten", "intercept", "block", "scramble", "save", "goal"]), red = "#e53935", blue = "#1e6fff", yellow = "#f5c518", man = (x, pose2 = "stand", dir = 1, color = blue, num = "10", y = 0) => ({ ...actor(x, pose2, dir, num), color, y }), running = (t) => t % 0.26 < 0.13 ? "runLow" : "runHigh", seg = (t, a, b2) => clamp13((t - a) / (b2 - a));
  function pressFrame(t) {
    let q = ease7(seg(t, 0.3, 1.7)), attacker = 5 + 1.15 * ease7(seg(t, 0.3, 1.1)), defender = lerp5(14, 8.3, q), pose2 = t < 0.3 ? "stand" : t < 1.4 ? running(t) : t < 1.7 ? "brake" : "defend";
    return { actors: [man(attacker, t < 0.3 || t > 1.1 ? "stand" : running(t)), man(defender, pose2, -1, red, "4")], ball: attacker + 1.1, phase: t < 0.3 ? -1 : t < 0.7 ? 0 : t < 1.4 ? 1 : t < 1.7 ? 2 : 3 };
  }
  function shieldFrame(t) {
    let ax = 7, ay = 0, dx = 1.2, dy = 0, ap = "stand", dp = "stand", ballX = 8.1, ballY = 0, phase = -1;
    if (t >= 0.3 && t < 1)
      dx = lerp5(1.2, 4.9, ease7(seg(t, 0.3, 1))), ap = t < 0.68 ? "stand" : "turn", dp = running(t), phase = 0;
    else if (t >= 1 && t < 1.9)
      dx = 4.9, ap = "shield", dp = "challenge", phase = t < 1.2 ? 1 : 2;
    else if (t >= 1.9) {
      let q = ease7(seg(t, 1.9, 2.6));
      ax = lerp5(7, 10.8, q), ay = -1.25 * Math.sin(q * Math.PI), dx = 4.9 + 0.45 * ease7(seg(t, 1.9, 2.2)), ap = t < 2.02 ? "turn" : t < 2.6 ? running(t) : "stand", dp = t < 2.2 ? "brake" : "stand", ballX = ax + 1.1, ballY = ay, phase = 3;
    }
    return { actors: [man(ax, ap, 1, blue, "10", ay), man(dx, dp, 1, red, "4", dy)], ball: ballX, ballY, phase };
  }
  function interceptFrame(t, cycle2) {
    let won = cycle2 % 2 === 0, contact = 1.28, bx = 1.1, by = 0, dx = 8.85, dy = -1.8, dp = "stand";
    return t >= 0.55 && t < contact && (bx = lerp5(1.1, 7.75, seg(t, 0.55, contact))), t >= 0.68 && (dy = lerp5(-1.8, won ? 0 : -0.8, ease7(seg(t, 0.68, contact))), dp = t < contact ? running(t) : won ? t < 1.42 ? "intercept" : t < 1.66 ? "cushion" : "stand" : t < 1.6 ? "whiff" : "stand"), t >= contact && (bx = won ? lerp5(7.75, 7.9, ease7(seg(t, contact, 1.6))) : lerp5(7.75, 13.55, seg(t, contact, 1.92))), { actors: [man(0, t < 0.35 ? "stand" : t < 0.55 ? "passSet" : t < 0.7 ? "passContact" : t < 1 ? "passFollow" : "stand"), man(dx, dp, -1, red, "4", dy), man(14.5, !won && t >= 1.92 && t < 2.14 ? "cushion" : "stand", -1, blue, "8")], ball: bx, ballY: by, phase: t < 0.35 ? -1 : t < 0.68 ? 0 : t < contact ? 1 : t < 1.42 ? 2 : 3, note: won ? "\u62E6\u622A\u6210\u529F" : "\u6162\u4E00\u6B65\uFF1A\u7403\u7A7F\u8FC7" };
  }
  function blockFrame(t) {
    let bx = 1.1, by = 0, height = 0;
    if (t >= 0.65 && t < 1.2)
      bx = lerp5(1.1, 8.8, seg(t, 0.65, 1.2)), height = 0.65 * Math.sin(seg(t, 0.65, 1.2) * Math.PI / 2);
    else if (t >= 1.2) {
      let q = ease7(seg(t, 1.2, 1.9));
      bx = lerp5(8.8, 5.4, q), by = -1.55 * q, height = 0.65 * (1 - q) + 0.5 * Math.sin(q * Math.PI);
    }
    let dy = lerp5(-1.8, 0, ease7(seg(t, 0.45, 1.05)));
    return { actors: [kickActor(t, 0.65, "9"), man(9, t < 0.45 ? "stand" : t < 1.05 ? running(t) : t < 1.2 ? "block" : t < 1.45 ? "impact" : t < 1.7 ? "collect" : "stand", -1, red, "4", dy)], ball: bx, ballY: by, ballHeight: height, phase: t < 0.3 ? -1 : t < 0.65 ? 0 : t < 1.2 ? 1 : t < 1.45 ? 2 : 3 };
  }
  function scrambleFrame(t, cycle2) {
    let redWins = cycle2 % 2 === 1, contact = 1.36, ax = lerp5(1.5, redWins ? 5.3 : 7, ease7(seg(t, 0.4, contact))), dx = lerp5(15, redWins ? 9.2 : 10.8, ease7(seg(t, 0.4, contact))), bx = t < 0.4 ? lerp5(7.4, 7.9, 1 - Math.pow(1 - seg(t, 0, 0.4), 2)) : t < contact ? 7.9 : t < 1.7 ? lerp5(7.9, redWins ? dx - 1.05 : ax + 1.05, ease7(seg(t, contact, 1.7))) : redWins ? dx - 1.05 : ax + 1.05, ap = t < 0.4 ? "stand" : t < contact ? running(t) : redWins ? "brake" : t < 1.52 ? "receiveContact" : t < 1.7 ? "cushion" : "stand", dp = t < 0.4 ? "stand" : t < contact ? running(t) : redWins ? t < 1.52 ? "receiveContact" : t < 1.7 ? "cushion" : "stand" : "brake";
    return { actors: [man(ax, ap), man(dx, dp, -1, red, "4")], ball: bx, phase: t < 0.4 ? 0 : t < contact ? 1 : t < 1.7 ? 2 : 3, note: redWins ? "\u7EA2\u961F\u5148\u5230" : "\u84DD\u961F\u5148\u5230" };
  }
  function heldBall(a) {
    let p3 = POSES2[a.pose], angle = p3.lean * Math.PI / 180;
    return { ball: a.x + a.dir * (p3.shiftX + 1.4 * Math.sin(angle)), ballY: a.y, ballHeight: 0.322 + p3.shiftY + 1.4 * Math.cos(angle), held: !0 };
  }
  function saveFrame(t, cycle2) {
    let variant = cycle2 % 3, claim = variant === 2, caught = variant !== 1, contact = claim ? 1.35 : 1.25, kx = 14.4, kp = "keeperReady", bx = 1.1, by = 0, height = 0, phase = t < 0.35 ? -1 : 0;
    if (claim)
      kx = lerp5(14.4, 10.2, ease7(seg(t, 0.45, contact))), kp = t < 0.45 ? "keeperReady" : t < contact ? running(t) : t < 1.7 ? "scoop" : t < 2.05 ? "rise" : "hold", t >= 0.55 && (bx = lerp5(1.1, 9.1, seg(t, 0.55, contact)));
    else {
      if (kx = lerp5(14.4, 13.2, ease7(seg(t, 0.65, 1.06))), kp = t < 1.06 ? "keeperReady" : t < 1.5 ? "dive" : t < 1.92 ? "diveLand" : t < 2.4 ? "rise" : caught ? "hold" : "stand", t >= 0.55 && t < contact) {
        let q = seg(t, 0.55, contact), target = heldBall(man(13.2, "dive", -1, yellow, "1"));
        bx = lerp5(1.1, target.ball, q), height = target.ballHeight * Math.sin(q * Math.PI / 2);
      }
      if (t >= contact && !caught) {
        let target = heldBall(man(13.2, "dive", -1, yellow, "1")), q = ease7(seg(t, contact, 2));
        bx = lerp5(target.ball, 8.2, q), by = -1.55 * q, height = target.ballHeight * (1 - q) + 0.4 * Math.sin(q * Math.PI);
      }
    }
    let keeper = man(kx, kp, -1, yellow, "1");
    if (t >= contact && caught) {
      let held = heldBall(keeper);
      if (t < contact + 0.18 && claim) {
        let q = ease7(seg(t, contact, contact + 0.18));
        bx = lerp5(9.1, held.ball, q), height = held.ballHeight * q;
      } else
        bx = held.ball, height = held.ballHeight;
    }
    return t >= 0.55 && t < contact ? phase = 1 : t >= contact && t < contact + 0.25 ? phase = 2 : t >= contact + 0.25 && (phase = 3), { actors: [kickActor(t, 0.55, "9"), keeper], ball: bx, ballY: by, ballHeight: height, held: t >= contact && caught, phase, goal: !0, note: claim ? "\u51FA\u51FB\u6536\u7403" : caught ? "\u6251\u6551\uFF1A\u62B1\u4F4F" : "\u6251\u6551\uFF1A\u6251\u51FA" };
  }
  function goalFrame(t) {
    let ballX = t < 0.65 ? 5.1 : lerp5(5.1, 16.45, seg(t, 0.65, 1.21)), cheer = t >= 1.21 + 0.16 && t < 2.45, ap = t < 0.3 ? "stand" : t < 0.65 ? "shotSet" : t < 0.78 ? "shotContact" : t < 1.02 ? "shotFollow" : cheer ? (t - 1.21 - 0.16) % 0.5 < 0.27 ? "cheer" : "cheerLand" : "stand", teammateX = lerp5(0.8, 2.5, ease7(seg(t, 1.21 + 0.12, 2.2))), tp = t < 1.21 + 0.12 ? "stand" : t < 2.2 ? running(t) : t < 2.6 ? "cheer" : "stand", scorer = kickActor(t, 0.65, "9", 4);
    t >= 1.3699999999999999 && (scorer.pose = ap, scorer.x = 4.52);
    let keeperPose = t < 0.96 ? "keeperReady" : t < 1.45 ? "dive" : t < 1.9 ? "diveLand" : t < 2.3 ? "rise" : "beaten";
    return { actors: [scorer, man(teammateX, tp, 1, blue, "8", -1.15), man(14.4, keeperPose, -1, yellow, "1", -0.85)], ball: ballX, ballHeight: t >= 0.65 && t < 1.21 ? Math.sin(seg(t, 0.65, 1.21) * Math.PI) * 0.65 : 0, phase: t < 0.3 ? -1 : t < 1.21 ? 0 : t < 1.3699999999999999 ? 1 : t < 2.6 ? 2 : 3, goal: !0, note: t >= 1.21 ? "\u8FDB\u7403" : "\u5C04\u95E8", scored: t >= 1.21 };
  }
  Object.assign(SAMPLERS, { press: pressFrame, tackle: tackleFrame, dodge: dodgeFrame, shield: shieldFrame, beaten: beatenFrame, intercept: interceptFrame, block: blockFrame, scramble: scrambleFrame, save: saveFrame, goal: goalFrame });
  let CELL_SIDE = 7 / 1.7027;
  function kickActor(t, contact, num = "9", base2 = 0, color = blue, y = 0) {
    let x = base2 - 0.55, pose2 = "stand";
    return t >= contact - 0.35 && t < contact - 0.025 ? pose2 = "shotSet" : t >= contact - 0.025 && t < contact ? (x = lerp5(base2 - 0.55, base2, seg(t, contact - 0.025, contact)), pose2 = "shotSet") : t >= contact && (x = base2 + 0.52 * ease7(seg(t, contact + 0.08, contact + 0.32)), pose2 = t < contact + 0.08 ? "shotContact" : t < contact + 0.32 ? "shotFollow" : t < contact + 0.52 ? "shotLand" : t < contact + 0.7 ? "collect" : "stand"), man(x, pose2, 1, color, num, y);
  }
  function shootFrame(t) {
    let a = kickActor(t, 1, "9");
    t < 0.28 ? (a.x = -1.45, a.pose = "stand") : t < 0.65 && (a.x = lerp5(-1.45, -0.55, ease7(seg(t, 0.28, 0.65))), a.pose = running(t));
    let u = seg(t, 1, 1.49);
    return { actors: [a], ball: t < 1 ? 1.1 : lerp5(1.1, 15.9, u), ballHeight: t >= 1 && t < 1.49 ? Math.sin(u * Math.PI) * 0.8 : 0, phase: t < 0.28 ? -1 : t < 0.65 ? 0 : t < 1 ? 1 : t < 1.08 ? 2 : 3, goal: !0 };
  }
  function carryOut(x, y, t, start, dir = 1) {
    let q = ease7(seg(t, start, start + 0.9)), at2 = x + dir * CELL_SIDE * q, pose2 = t < start ? "turn" : t < start + 0.08 ? "touch" : t < start + 0.9 ? running(t) : t < start + 1.05 ? "collect" : "stand";
    return { actor: man(at2, pose2, dir, dir === 1 ? red : blue, dir === 1 ? "4" : "10", y), ball: at2 + dir * 1.1, ballY: y };
  }
  function tackleFrame(t) {
    let approach = ease7(seg(t, 0.3, 1)), ax = lerp5(4.6, 6, approach), dx = lerp5(13.8, 8.2, approach), attacker = man(ax, t < 0.3 ? "stand" : t < 1 ? running(t) : t < 1.22 ? "beaten" : t < 1.42 ? "brake" : "stand");
    if (t < 1) return { actors: [attacker, man(dx, t < 0.3 ? "stand" : running(t), -1, red, "4")], ball: ax + 1.1, phase: t < 0.3 ? -1 : 0 };
    if (t < 1.24) {
      let q = ease7(seg(t, 1, 1.24));
      return { actors: [attacker, man(8.2, t < 1.1 ? "challenge" : "turn", t < 1.12 ? -1 : 1, red, "4")], ball: lerp5(7.1, 9.3, q), ballY: 0.38 * Math.sin(q * Math.PI), phase: t < 1.1 ? 1 : 2 };
    }
    let out = carryOut(8.2, 0, t, 1.24);
    return { actors: [attacker, out.actor], ball: out.ball, ballY: out.ballY, phase: t < 2.14 ? 2 : 3, note: "\u62A2\u65AD\u6210\u529F \xB7 \u5E26\u5230\u53F3\u4FA7\u4E00\u683C", winner: "red", exitOrigin: 8.2, exitTarget: 8.2 + CELL_SIDE };
  }
  function swayAt(q) {
    let keys = [[0, 0], [0.2, 0.44], [0.5, -1.18], [0.76, 0.44], [1, 0]];
    for (let i = 1; i < keys.length; i++) if (q <= keys[i][0]) return lerp5(keys[i - 1][1], keys[i][1], ease7((q - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0])));
    return 0;
  }
  function dodgeFrame(t) {
    let ax = 4.1, ay = 0, dx = 12.4, dy = -1.1, ap = "stand", dp = "stand", phase = -1;
    if (t >= 0.3 && t < 0.95) {
      let q = ease7(seg(t, 0.3, 0.95));
      ax = lerp5(4.1, 6, q), dx = lerp5(12.4, 8.5, q), ap = running(t), dp = running(t), phase = 0;
    } else if (t >= 0.95 && t < 1.65)
      ax = 6, dx = 8.5, ay = swayAt(seg(t, 0.95, 1.65)), ap = t < 1.14 || t >= 1.48 ? "feint" : "turn", dp = "defend", dy = lerp5(-1.1, -1.45, ease7(seg(t, 1.18, 1.5))), phase = 1;
    else if (t >= 1.65) {
      let q = ease7(seg(t, 1.65, 2.65));
      ax = lerp5(6, 13.5, q), ay = 0.46 * Math.sin(q * Math.PI), dx = lerp5(8.5, 9.05, ease7(seg(t, 1.65, 2))), dy = -1.45, ap = t < 1.73 ? "touch" : t < 2.65 ? running(t) : t < 2.82 ? "collect" : "stand", dp = t < 2.14 ? "beaten" : t < 2.42 ? "brake" : "stand", phase = t < 2.05 ? 2 : 3;
    }
    return { actors: [man(ax, ap, 1, blue, "10", ay), man(dx, dp, -1, red, "4", dy)], ball: ax + 1.1, ballY: ay, phase };
  }
  function beatenFrame(t, cycle2) {
    if (cycle2 % 2 === 1)
      return { ...dodgeFrame(t), note: "\u88AB\u8FC7\uFF1A\u4E0A\u4E0B\u6643\u52A8\u540E\u5E26\u7403\u79BB\u5F00" };
    let q = ease7(seg(t, 0.3, 1.02)), ax = lerp5(7.3, 9.3, q), dx = lerp5(1.2, 7.1, q) + 0.5 * ease7(seg(t, 1.02, 1.5)), defender = man(dx, t < 0.3 ? "stand" : t < 1.02 ? running(t) : t < 1.5 ? "whiff" : t < 1.85 ? "beaten" : t < 2.1 ? "brake" : "stand", 1, red, "4"), leave = ease7(seg(t, 1.02, 1.92)), px = ax + CELL_SIDE * leave;
    return { actors: [man(px, t < 0.3 || t > 2.08 ? "stand" : t < 1.92 ? running(t) : "collect"), defender], ball: px + 1.1, phase: t < 0.3 ? -1 : t < 1.02 ? 0 : t < 1.15 ? 1 : t < 1.92 ? 2 : 3, note: "\u62A2\u65AD\u5931\u8D25 \xB7 \u539F\u6301\u7403\u8005\u5E26\u5230\u53F3\u4FA7\u4E00\u683C", winner: "blue", exitOrigin: 9.3, exitTarget: 9.3 + CELL_SIDE };
  }
  Object.assign(POSES2, {
    slide: { lean: -68, shiftX: 0.15, shiftY: -0.3, headX: 0, rigid: !0 },
    slideStop: { lean: -82, shiftX: 0.14, shiftY: -0.34, headX: 0, rigid: !0 },
    slideRise: { lean: -35, shiftX: 0.06, shiftY: -0.16, headX: 0, rigid: !0 },
    hop: { lean: 6, shiftX: 0.08, shiftY: 0.42, headX: 0.25, headY: 0.42 },
    headLoad: { lean: -8, shiftX: -0.08, shiftY: -0.14, headX: -0.1, headY: -0.1 },
    headJump: { lean: -5, shiftX: -0.04, shiftY: 0.4, headX: 0.1, headY: 0.4 },
    headHigh: { lean: -4, shiftX: -0.03, shiftY: 0.65, headX: 0.1, headY: 0.65 },
    headStrike: { lean: 14, shiftX: 0.18, shiftY: 0.65, headX: 0.4, headY: 0.65 },
    headLose: { lean: 2, shiftX: 0.03, shiftY: 0.35, headX: 0.1, headY: 0.35 },
    headFollow: { lean: 18, shiftX: 0.23, shiftY: 0.43, headX: 0.42, headY: 0.43 },
    headLand: { lean: 4, shiftX: 0.03, shiftY: -0.15, headX: 0.16, headY: -0.1 }
  }), Object.assign(SPECS2, {
    dodge: { cycle: 4.1, labels: ["\u9760\u8FD1", "\u4E0A\u4E0B\u6643\u52A8", "\u53D8\u5411", "\u7A81\u7834"] },
    beaten: { cycle: 4.1, labels: ["\u4E0A\u62A2", "\u5931\u624B", "\u5E26\u8D70", "\u6062\u590D"] },
    slide: { cycle: 4.5, labels: ["\u8D34\u8FD1", "\u6ED1\u5165", "\u593A\u7403", "\u8D77\u8EAB\u5E26\u8D70"] },
    cross: { cycle: 4, labels: ["\u51C6\u5907", "\u4F20\u4E2D", "\u98DE\u884C", "\u63A5\u5E94"] },
    header: { cycle: 4.2, labels: ["\u5224\u65AD", "\u8D77\u8DF3", "\u4E89\u9876", "\u843D\u5730"] },
    rebound: { cycle: 4, labels: ["\u5C04\u95E8", "\u6251\u51FA", "\u8865\u5C04", "\u7ED3\u679C"] },
    clearance: { cycle: 3.8, labels: ["\u6765\u7403", "\u51C6\u5907", "\u89E3\u56F4", "\u6536\u52BF"] }
  });
  for (let action of ["slide", "cross", "header", "rebound", "clearance"]) EXTENDED.add(action);
  function slideFrame(t, cycle2) {
    let won = cycle2 % 2 === 0, contact = 1.2, dx = 2.2, dp = "stand", dy = -0.75, ax = 8, ap = "stand";
    t >= 0.3 && t < 0.85 ? (dx = lerp5(2.2, 5.5, ease7(seg(t, 0.3, 0.85))), dp = running(t)) : t >= 0.85 && t < contact ? (dx = lerp5(5.5, 8, seg(t, 0.85, contact)), dp = "slide", ap = "hop") : t >= contact && (dx = lerp5(8, 8.6, ease7(seg(t, contact, 1.5))), dp = t < 1.52 ? "slide" : t < 1.95 ? "slideStop" : t < 2.24 ? "slideRise" : "stand", ap = t < 1.42 ? "hop" : t < 1.7 ? "brake" : "stand", ax = won ? lerp5(8, 6.9, ease7(seg(t, 1.42, 1.9))) : 8 + CELL_SIDE * ease7(seg(t, contact, 2.1)), !won && t >= 1.42 && t < 2.1 && (ap = running(t)));
    let bx = 9.1, by = -0.75;
    return t >= contact && won ? (bx = dx + 1.1, t >= 2.24 && (dx = 8.6 + CELL_SIDE * ease7(seg(t, 2.24, 3.14)), dp = t < 3.14 ? running(t) : t < 3.3 ? "collect" : "stand", bx = dx + 1.1)) : t >= contact && (bx = ax + 1.1), { actors: [man(ax, ap, 1, blue, "10", -0.75), man(dx, dp, 1, red, "4", dy)], ball: bx, ballY: by, phase: t < 0.3 ? -1 : t < 0.85 ? 0 : t < contact ? 1 : t < 2.24 ? 2 : 3, note: won ? "\u94F2\u7403\u6210\u529F \xB7 \u8D77\u8EAB\u5E26\u5230\u65C1\u8FB9\u4E00\u683C" : "\u94F2\u7403\u5931\u8D25 \xB7 \u6301\u7403\u8005\u5E26\u5230\u65C1\u8FB9\u4E00\u683C", winner: won ? "red" : "blue" };
  }
  function crossFrame(t) {
    let u = seg(t, 0.75, 1.88);
    return { actors: [kickActor(t, 0.75, "7"), man(14.5, t < 1.65 ? "stand" : t < 1.88 ? "receiveReady" : t < 2.02 ? "receiveContact" : t < 2.25 ? "cushion" : "stand", -1, blue, "9", -0.85)], ball: t < 0.75 ? 1.1 : lerp5(1.1, 13.4, u), ballY: -0.85 * u, ballHeight: t >= 0.75 && t < 1.88 ? 3.5 * Math.sin(u * Math.PI) : 0, phase: t < 0.4 ? -1 : t < 0.75 ? 0 : t < 0.83 ? 1 : t < 1.88 ? 2 : 3 };
  }
  function headerFrame(t, cycle2) {
    let attackWins = cycle2 % 2 === 0, contact = 1.42, approach = ease7(seg(t, 0.3, 1)), ax = lerp5(5.8, 8.15, approach), dx = lerp5(13, 11.15, approach), ap = "stand", dp = "stand";
    t >= 0.3 && t < 1 ? (ap = running(t), dp = running(t)) : t >= 1 && t < 1.14 ? ap = dp = "headLoad" : t >= 1.14 && t < 1.3 ? ap = dp = "headJump" : t >= 1.3 && t < contact ? (ap = attackWins ? "headHigh" : "headLose", dp = attackWins ? "headLose" : "headHigh") : t >= contact && t < 1.52 ? (ap = attackWins ? "headStrike" : "headLose", dp = attackWins ? "headLose" : "headStrike") : t >= 1.52 && t < 1.72 ? (ap = attackWins ? "headFollow" : "headLose", dp = attackWins ? "headLose" : "headFollow") : t >= 1.72 && t < 1.93 && (ap = dp = "headLand");
    let hitX = attackWins ? 8.15 + 0.4 + 0.6 + 8 / 14 : 11.15 - 0.4 - 0.6 - 8 / 14, hitY = attackWins ? 0 : -0.8, hitHeight = 3.4 + 0.65 - 6 / 14, bx = 1.1, by = hitY, h = hitHeight;
    if (t >= 0.3 && t < contact) {
      let q = seg(t, 0.3, contact);
      bx = lerp5(1.1, hitX, q), h = hitHeight + 0.4 * Math.sin(q * Math.PI);
    } else if (t >= contact) {
      let q = seg(t, contact, attackWins ? 1.96 : 2.2);
      bx = lerp5(hitX, attackWins ? 16.45 : 1.5, q), by = lerp5(hitY, attackWins ? 0 : -1.1, q), h = attackWins ? lerp5(hitHeight, 1, q) : lerp5(hitHeight, 0, q) + 0.5 * Math.sin(q * Math.PI);
    }
    return { actors: [man(ax, ap, 1, blue, "9"), man(dx, dp, -1, red, "4", -0.8)], ball: bx, ballY: by, ballHeight: h, phase: t < 0.3 ? -1 : t < 1.14 ? 0 : t < contact ? 1 : t < 1.72 ? 2 : 3, goal: !0, note: attackWins ? "\u653B\u65B9\u4E89\u9876\u6210\u529F \xB7 \u5934\u7403\u653B\u95E8" : "\u5B88\u65B9\u4E89\u9876\u6210\u529F \xB7 \u5934\u7403\u89E3\u56F4", winner: attackWins ? "blue" : "red", scored: attackWins && t >= 1.96, headContact: contact };
  }
  function reboundFrame(t) {
    let bx = 1.1, h = 0;
    if (t >= 0.55 && t < 1.15) {
      let q = seg(t, 0.55, 1.15);
      bx = lerp5(1.1, 11.7, q), h = 0.95 * Math.sin(q * Math.PI / 2);
    } else if (t >= 1.15 && t < 1.5) {
      let q = seg(t, 1.15, 1.5);
      bx = lerp5(11.7, 9.2, q), h = 0.95 * (1 - q) + 0.25 * Math.sin(q * Math.PI);
    } else if (t >= 1.5) {
      let q = seg(t, 1.5, 1.88);
      bx = lerp5(9.2, 16.45, q), h = 0.9 * q + 1.3 * Math.sin(q * Math.PI);
    }
    let finisher = kickActor(t, 1.5, "9", 8.1);
    t < 0.7 ? (finisher.x = 6.8, finisher.pose = "stand") : t < 1.15 && (finisher.x = lerp5(6.8, 7.55, ease7(seg(t, 0.7, 1.15))), finisher.pose = running(t));
    let keeperPose = t < 1 ? "keeperReady" : t < 1.45 ? "dive" : t < 2 ? "diveLand" : t < 2.4 ? "rise" : "beaten";
    return { actors: [kickActor(t, 0.55, "10"), finisher, man(13.2, keeperPose, -1, yellow, "1")], ball: bx, ballHeight: h, phase: t < 0.2 ? -1 : t < 1.15 ? 0 : t < 1.5 ? 1 : t < 1.88 ? 2 : 3, goal: !0, scored: t >= 1.88, note: t < 1.15 ? "\u7B2C\u4E00\u6B21\u5C04\u95E8" : t < 1.5 ? "\u6251\u51FA \xB7 \u8DDF\u8FDB" : t < 1.88 ? "\u89E6\u7403\u5373\u8865\u5C04" : "\u8865\u5C04\u8FDB\u7403" };
  }
  function clearanceFrame(t) {
    let u = seg(t, 1.15, 1.82), kicker = kickActor(t, 1.15, "4", 0, blue, -1);
    kicker.x = 11.5 - kicker.x, kicker.dir = -1;
    let incoming = lerp5(16, 10.4, seg(t, 0.3, 1.15));
    return { actors: [kicker, man(lerp5(4.9, 7.8, ease7(seg(t, 0.3, 1.05))), t < 0.3 || t > 1.05 ? "stand" : running(t), 1, red, "9")], ball: t < 1.15 ? incoming : lerp5(10.4, 1, u), ballY: -1, ballHeight: t >= 1.15 && t < 1.82 ? 3.65 * Math.sin(Math.PI * Math.sqrt(u)) : 0, phase: t < 0.3 ? -1 : t < 0.8 ? 0 : t < 1.15 ? 1 : t < 1.4 ? 2 : 3, note: "\u9632\u5B88\u89E3\u56F4 \xB7 \u8E22\u79BB\u5371\u9669\u533A\u57DF" };
  }
  Object.assign(SAMPLERS, { shoot: shootFrame, tackle: tackleFrame, dodge: dodgeFrame, beaten: beatenFrame, slide: slideFrame, cross: crossFrame, header: headerFrame, rebound: reboundFrame, clearance: clearanceFrame }), Object.assign(POSES2, {
    headLow: { lean: 2, shiftX: 0.03, shiftY: 0.05, headX: 0.1, headY: 0.05 },
    watch: { lean: 0, shiftX: 0, shiftY: -0.03, headX: 0.24, width: 0.92 },
    tired: { lean: 13, shiftX: 0.12, shiftY: -0.26, headX: 0.25, headY: -0.08 },
    tiredRun: { lean: 14, shiftX: 0.14, shiftY: -0.19, headX: 0.3, headY: -0.07 },
    chestReady: { lean: -10, shiftX: -0.08, shiftY: -0.08, headX: -0.13, width: 1.1 },
    chestCushion: { lean: -16, shiftX: -0.14, shiftY: -0.18, headX: -0.2, headY: -0.07 },
    volley: { lean: 24, shiftX: 0.25, shiftY: 0.12, headX: 0.4, headY: 0.08, width: 0.9 },
    feintShot: { lean: 16, shiftX: 0.22, shiftY: -0.12, headX: 0.4, width: 0.82 },
    lookBack: { lean: -3, shiftX: 0, shiftY: 0, headX: -0.3, width: 0.8 },
    charge: { lean: 14, shiftX: 0.23, shiftY: -0.17, headX: 0.38, width: 0.88 },
    absorb: { lean: -14, shiftX: -0.2, shiftY: -0.18, headX: -0.24, width: 0.9 },
    highCatch: { lean: -3, shiftX: 0, shiftY: 0.5, headX: 0, headY: 0.5, width: 1.08 },
    punch: { lean: 16, shiftX: 0.2, shiftY: 0.55, headX: 0.3, headY: 0.55, width: 1.08 },
    kneel: { lean: 32, shiftX: 0.18, shiftY: -0.35, headX: 0, rigid: !0 },
    throwSet: { lean: -15, shiftX: -0.16, shiftY: -0.1, headX: -0.24, width: 0.85 },
    throwFollow: { lean: 19, shiftX: 0.25, shiftY: 0.02, headX: 0.42, width: 1.08 },
    wall: { lean: 0, shiftX: 0, shiftY: -0.16, headX: 0, width: 1.1 },
    wallJump: { lean: -4, shiftX: 0, shiftY: 0.55, headX: -0.05, headY: 0.55, width: 1.1 },
    disappointed: { lean: 15, shiftX: 0.08, shiftY: -0.12, headX: 0.35, headY: -0.13 },
    acknowledge: { lean: 9, shiftX: 0.08, shiftY: -0.02, headX: 0.23, width: 0.9 },
    collideFall: { lean: 75, shiftX: 0.16, shiftY: -0.28, headX: 0, rigid: !0 },
    roll: { lean: 105, shiftX: 0.08, shiftY: -0.2, headX: 0, rigid: !0 },
    stopSignal: { lean: -7, shiftX: -0.05, shiftY: -0.05, headX: -0.1, width: 1.13 }
  });
  let AUTHORED = {}, K = (t, x, y = 0, p3 = "stand", d = 1) => [t, x, y, p3, d], B = (t, x, y = 0, h = 0) => [t, x, y, h], A = (num, color, frames) => ({ num: String(num), color, frames }), P = (num, frames) => A(num, blue, frames), D = (num, frames) => A(num, red, frames), G = (frames) => A(1, yellow, frames);
  function keyPair(frames, t) {
    let i = 0;
    for (; i + 1 < frames.length && frames[i + 1][0] <= t; ) i++;
    return [frames[i], frames[Math.min(i + 1, frames.length - 1)]];
  }
  function author(id, title, category, description, labels, actors, balls, options = {}) {
    let action = "a" + id;
    AUTHORED[action] = { id, title, category, description, actors, balls, ...options }, SPECS2[action] = { cycle: options.cycle ?? 4.4, labels, worldStart: options.goal ? 77 : 27, radius: options.radius }, EXTENDED.add(action), SAMPLERS[action] = (t, cycle2) => {
      let s = options.variant ? options.variant(cycle2) : AUTHORED[action], people2 = s.actors.map((a) => {
        let [v, w] = keyPair(a.frames, t), q = v === w ? 0 : ease7(seg(t, v[0], w[0])), x = lerp5(v[1], w[1], q), y = lerp5(v[2], w[2], q), pose2 = v[3];
        return pose2 === "run" && (pose2 = running(t)), pose2 === "sprint" && (pose2 = t % 0.22 < 0.11 ? "sprintLow" : "sprintHigh"), man(x, pose2, v[4], a.color, a.num, y);
      }), marks = SPECS2[action].marks ?? [0.25, 0.8, 1.5, 2.5], f3 = { actors: people2, phase: t < marks[0] ? -1 : t < marks[1] ? 0 : t < marks[2] ? 1 : t < marks[3] ? 2 : 3, note: typeof s.note == "function" ? s.note(t, cycle2) : s.note, goal: s.goal ?? !1 };
      if (s.balls?.length) {
        let [v, w] = keyPair(s.balls, t), q = v === w ? 0 : seg(t, v[0], w[0]);
        f3.ball = lerp5(v[1], w[1], q), f3.ballY = lerp5(v[2], w[2], q), f3.ballHeight = lerp5(v[3], w[3], q);
      }
      return s.scoredAt !== void 0 && (f3.scored = t >= s.scoredAt), s.heldBetween && (f3.held = t >= s.heldBetween[0] && t < s.heldBetween[1]), f3;
    };
  }
  let kickKeys = (x = 0, c = 0.8, y = 0, dir = 1) => [K(0, x - 0.55 * dir, y, "stand", dir), K(c - 0.35, x - 0.55 * dir, y, "shotSet", dir), K(c - 0.025, x - 0.55 * dir, y, "shotSet", dir), K(c, x, y, "shotContact", dir), K(c + 0.09, x + 0.2 * dir, y, "shotFollow", dir), K(c + 0.35, x + 0.52 * dir, y, "shotLand", dir), K(c + 0.6, x + 0.52 * dir, y, "stand", dir)], readyKeys = (x, y = 0, c = 1.5, dir = -1) => [K(0, x, y, "watch", dir), K(c - 0.3, x, y, "receiveReady", dir), K(c, x, y, "receiveContact", dir), K(c + 0.14, x, y, "cushion", dir), K(c + 0.4, x, y, "stand", dir)];
  author(21, "\u76F4\u585E\u4E0E\u524D\u63D2\u914D\u5408", "\u73B0\u6709\u673A\u5236", "\u4F20\u5411\u8EAB\u524D\u7A7A\u5F53\uFF1B\u63A5\u7403\u8005\u524D\u63D2\uFF0C\u9632\u5B88\u8005\u8DDF\u8FFD\uFF0C\u63A5\u5230\u540E\u7EE7\u7EED\u5E26\u7403\u3002", ["\u89C2\u5BDF", "\u76F4\u585E", "\u524D\u63D2", "\u5E26\u8D70"], [
    P(8, kickKeys()),
    P(9, [K(0, 8, -0.8, "watch"), K(0.65, 8, -0.8, "sprint"), K(1.6, 12.7, 0, "receiveContact"), K(1.75, 12.7, 0, "touch"), K(2.65, 16, 0, "collect")]),
    D(4, [K(0, 7.4, -1.2, "watch"), K(0.85, 7.4, -1.2, "run"), K(2.4, 12.6, -1, "brake"), K(2.7, 12.6, -1, "stand")])
  ], [B(0, 1.1), B(0.8, 1.1), B(1.6, 13.8), B(2.65, 17.1)], { note: "\u7403\u9001\u5230\u7A7A\u5F53 \xB7 \u961F\u53CB\u540C\u6B65\u524D\u63D2" }), author(22, "\u63A5\u5E94\u4E0E\u62C9\u8FB9", "\u73B0\u6709\u673A\u5236", "\u961F\u53CB\u5411\u4E24\u4FA7\u5C55\u5F00\uFF0C\u8F6C\u5411\u6301\u7403\u8005\uFF0C\u63D0\u4F9B\u4E24\u4E2A\u4F20\u7403\u9009\u62E9\u3002", ["\u89C2\u5BDF", "\u5C55\u5F00", "\u63A5\u5E94", "\u9001\u7403"], [
    P(6, [K(0, 1), K(1.8, 1, 0, "passSet"), K(2.1, 1, 0, "passContact"), K(2.3, 1.3, 0, "passFollow")]),
    P(7, [K(0, 8, -0.2, "run"), K(1.2, 10, -1.25, "brake", -1), K(1.5, 10, -1.25, "receiveReady", -1), K(2.9, 10, -1.25, "cushion", -1)]),
    P(8, [K(0, 5, -0.7, "run"), K(1.4, 6, 0.3, "brake", -1), K(1.6, 6, 0.3, "receiveReady", -1)])
  ], [B(0, 2.1), B(2.1, 2.1), B(2.9, 8.9, -1.25)], { note: "\u62C9\u5F00\u5BBD\u5EA6 \xB7 \u7ED9\u6301\u7403\u4EBA\u4F20\u7403\u9009\u62E9" }), author(23, "\u76EF\u4EBA\u8DDF\u8DD1", "\u73B0\u6709\u673A\u5236", "\u8FDB\u653B\u8005\u5148\u5411\u524D\u518D\u6298\u5411\u53E6\u4E00\u4FA7\uFF1B\u9632\u5B88\u8005\u8DDF\u968F\u5E76\u5360\u636E\u7403\u95E8\u4FA7\u3002", ["\u8BC6\u522B", "\u8DDF\u968F", "\u8F6C\u5411", "\u76EF\u4F4F"], [
    P(9, [K(0, 3, -1, "run"), K(1, 8, -1, "run"), K(1.5, 9, 0.3, "run"), K(2.5, 13, 0.3, "brake"), K(2.8, 13, 0.3, "watch")]),
    D(4, [K(0, 5, -0.8, "run"), K(1.1, 10, -0.8, "defend", -1), K(1.6, 11, 0.1, "run"), K(2.6, 15, 0.1, "defend", -1)]),
    P(8, [K(0, 0)])
  ], [B(0, 1.1)], { note: "\u653B\u65B9\u6539\u53D8\u8DD1\u4F4D \xB7 \u5B88\u65B9\u4FDD\u6301\u7403\u95E8\u4FA7" }), author(24, "\u8865\u4F4D\u4E0E\u5C01\u9501\u7EBF\u8DEF", "\u73B0\u6709\u673A\u5236", "\u4E00\u540D\u9632\u5B88\u8005\u4E0A\u62A2\uFF0C\u53E6\u4E00\u540D\u6A2A\u79FB\u4FDD\u62A4\u8EAB\u540E\uFF0C\u5C01\u4F4F\u5411\u524D\u7EBF\u8DEF\u3002", ["\u4E0A\u62A2", "\u8865\u4F4D", "\u5C01\u7EBF", "\u7AD9\u7A33"], [
    P(10, [K(0, 5), K(0.6, 6, 0, "touch"), K(1.5, 6, 0, "shield")]),
    D(4, [K(0, 10, 0.3, "run", -1), K(1.25, 8.3, 0.3, "defend", -1)]),
    D(5, [K(0, 13, -1.3, "run", -1), K(1.4, 11, -0.1, "brake", -1), K(1.65, 11, -0.1, "defend", -1)]),
    P(9, [K(0, 15, -1, "watch", -1)])
  ], [B(0, 6.1), B(0.6, 7.1)], { note: "\u4E00\u4EBA\u538B\u8FEB \xB7 \u4E00\u4EBA\u4FDD\u62A4\u8EAB\u540E" }), author(25, "\u8FDC\u8DDD\u79BB\u56DE\u8FFD\u538B\u8FEB", "\u73B0\u6709\u673A\u5236", "\u9632\u5B88\u8005\u6301\u7EED\u8FFD\u8D76\u4F46\u672A\u5F62\u6210\u63A5\u89E6\uFF1B\u6301\u7403\u8005\u4FDD\u6301\u63A8\u8FDB\uFF0C\u4E0D\u6F14\u51FA\u9694\u7A7A\u62A2\u65AD\u3002", ["\u53D1\u73B0", "\u56DE\u8FFD", "\u8FFD\u8D76", "\u538B\u8FEB"], [
    P(10, [K(0, 7, 0, "run"), K(2.4, 15, 0, "collect")]),
    D(4, [K(0, 0, -0.5, "sprint"), K(2.5, 10.8, -0.5, "brake"), K(2.8, 10.8, -0.5, "defend")])
  ], [B(0, 8.1), B(2.4, 16.1)], { note: "\u4ECD\u672A\u63A5\u89E6 \xB7 \u7403\u6743\u4FDD\u6301\u4E0D\u53D8" }), author(26, "\u5BF9\u6297\u9020\u6210\u7403\u677E\u8131", "\u73B0\u6709\u673A\u5236", "\u53CC\u65B9\u8D34\u8FD1\u5BF9\u6297\uFF0C\u7403\u6EDA\u79BB\u63A5\u89E6\u4F4D\u7F6E\uFF1B\u4E24\u4EBA\u8F6C\u5411\u81EA\u7531\u7403\u3002", ["\u9760\u8FD1", "\u5BF9\u6297", "\u677E\u7403", "\u518D\u8FFD"], [
    P(10, [K(0, 5, 0, "run"), K(1, 7, 0, "charge"), K(1.2, 7, 0, "absorb"), K(1.6, 7, 0, "run"), K(2.6, 11, 0.3, "receiveReady")]),
    D(4, [K(0, 12, -0.6, "run", -1), K(1, 9, -0.6, "charge", -1), K(1.2, 9, -0.6, "absorb", -1), K(1.6, 9, -0.6, "run"), K(2.6, 13, -0.1, "defend", -1)])
  ], [B(0, 6.1), B(1, 8.1), B(1.6, 11.5, 0.3), B(2.6, 12.1, 0.3)], { note: "\u53CC\u65B9\u90FD\u672A\u63A7\u4F4F \xB7 \u7403\u5148\u6EDA\u79BB\u4E89\u62A2\u70B9" }), author(27, "\u5C04\u504F\u4E0E\u7B2C\u4E8C\u843D\u70B9\u54CD\u5E94", "\u73B0\u6709\u673A\u5236", "\u6309\u5F53\u524D\u6E38\u620F\u5224\u5B9A\uFF0C\u5C04\u504F\u540E\u5F62\u6210\u95E8\u524D\u81EA\u7531\u7403\uFF0C\u53CC\u65B9\u4E89\u62A2\u7B2C\u4E8C\u843D\u70B9\u3002", ["\u8D77\u811A", "\u504F\u51FA", "\u54CD\u5E94", "\u4E89\u7403"], [
    P(9, kickKeys()),
    G([K(0, 14, 0, "keeperReady", -1), K(1.4, 14, -0.6, "lookBack", -1)]),
    P(8, [K(0, 5, -1, "watch"), K(1.5, 5, -1, "sprint"), K(2.6, 12, -0.9, "receiveReady")]),
    D(4, [K(0, 10, 0.1, "defend", -1), K(1.5, 10, 0.1, "run"), K(2.6, 13, -0.5, "defend", -1)])
  ], [B(0, 1.1), B(0.8, 1.1), B(1.4, 16.1, -1.15, 0.5), B(1.7, 13.1, -0.9), B(2.6, 13.1, -0.9)], { goal: !0, note: "\u5C04\u504F \xB7 \u6309\u73B0\u6709\u673A\u5236\u5F62\u6210\u95E8\u524D\u81EA\u7531\u7403" }), author(28, "\u95E8\u5C06\u51FA\u51FB\u4E0E\u653B\u65B9\u62A2\u5148\u63A5\u7403", "\u73B0\u6709\u673A\u5236", "\u53CC\u65B9\u8D76\u5F80\u540C\u4E00\u843D\u70B9\uFF0C\u8F6E\u6D41\u5C55\u793A\u95E8\u5C06\u5148\u63A7\u5236\u7403\u548C\u8FDB\u653B\u8005\u5148\u63A5\u5230\u3002", ["\u5224\u65AD", "\u51FA\u51FB", "\u4E89\u5148", "\u63A7\u7403"], [], [], { goal: !0, variant: (cycle2) => {
    let win = cycle2 % 2 === 0;
    return { goal: !0, note: win ? "\u95E8\u5C06\u62A2\u5148 \xB7 \u62B1\u4F4F\u6765\u7403" : "\u653B\u65B9\u62A2\u5148 \xB7 \u5E26\u79BB\u95E8\u5C06", heldBetween: win ? [1.4, 4.4] : null, actors: [P(9, [K(0, 3, -0.7, "sprint"), K(1.4, win ? 7 : 8, -0.7, win ? "brake" : "receiveContact"), K(1.6, win ? 7 : 8, -0.7, win ? "watch" : "touch"), K(2.5, win ? 7 : 12.1, -0.7, "stand")]), G([K(0, 14, -0.7, "run", -1), K(1.4, 10, -0.7, win ? "scoop" : "brake", -1), K(1.7, 10, -0.7, win ? "hold" : "beaten", -1), K(2.2, 10, -0.7, win ? "hold" : "keeperReady", -1)])], balls: [B(0, 1.1, -0.7), B(1.4, 8.9, -0.7), B(1.7, win ? 9.05 : 9.1, -0.7, win ? 1.5 : 0), B(2.5, win ? 9.05 : 13.2, -0.7, win ? 1.5 : 0)] };
  } }), author(29, "\u7B49\u5F85\u4E0E\u89C2\u5BDF", "\u72B6\u6001\u8854\u63A5", "\u7403\u4ECE\u961F\u53CB\u4E4B\u95F4\u4F20\u9012\uFF1B\u7B49\u5F85\u4E2D\u7684\u7403\u5458\u8F6C\u5411\u7403\uFF0C\u8F7B\u5FAE\u8C03\u6574\u91CD\u5FC3\u3002", ["\u7B49\u5F85", "\u89C2\u5BDF", "\u8F6C\u5411", "\u51C6\u5907"], [
    P(6, [K(0, 7, -0.8, "watch", -1), K(1.2, 7, -0.8, "turn"), K(1.5, 7, -0.8, "watch"), K(2.6, 7, -0.8, "receiveReady")]),
    P(8, kickKeys()),
    P(7, readyKeys(14.5, 0.2, 1.6))
  ], [B(0, 1.1), B(0.8, 1.1), B(1.6, 13.4, 0.2)], { note: "\u7B49\u5F85\u7403\u5458\u968F\u7403\u8F6C\u5934 \xB7 \u8C03\u6574\u51C6\u5907\u59FF\u6001" }), author(30, "\u7403\u6743\u53D8\u5316\u540E\u7684\u53CD\u5E94", "\u72B6\u6001\u8854\u63A5", "\u593A\u7403\u8005\u8F6C\u5411\u5E76\u5E26\u79BB\uFF0C\u4E22\u7403\u8005\u6536\u52BF\u3001\u56DE\u671B\u7403\uFF0C\u518D\u51C6\u5907\u4E0B\u4E00\u52A8\u4F5C\u3002", ["\u63A5\u89E6", "\u6613\u4E3B", "\u8F6C\u5411", "\u8854\u63A5"], [
    P(10, [K(0, 6, 0, "touch"), K(0.8, 6, 0, "absorb"), K(1.1, 6, 0, "brake"), K(1.7, 6, 0, "lookBack"), K(2.5, 6, 0, "defend")]),
    D(4, [K(0, 9, -0.6, "challenge", -1), K(0.8, 8.2, 0, "receiveContact", -1), K(1.1, 8.2, 0, "turn"), K(1.4, 8.2, 0, "touch"), K(2.5, 12.311, 0, "collect")])
  ], [B(0, 7.1), B(0.8, 7.1), B(1.4, 9.3), B(2.5, 13.411)], { note: "\u593A\u7403\u8005\u5E26\u79BB \xB7 \u4E22\u7403\u8005\u91CD\u65B0\u5173\u6CE8\u7403" }), author(31, "\u75B2\u52B3\u59FF\u6001", "\u72B6\u6001\u8854\u63A5", "\u4E24\u540D\u7403\u5458\u5728\u76F8\u540C\u65F6\u957F\u5185\u79FB\u52A8\u76F8\u540C\u8DDD\u79BB\uFF1B\u4F4E\u4F53\u529B\u8005\u8EAF\u5E72\u66F4\u4E0B\u6C89\uFF0C\u505C\u6B65\u540E\u6062\u590D\u59FF\u6001\u3002", ["\u542F\u52A8", "\u8DD1\u52A8", "\u505C\u6B65", "\u6062\u590D"], [
    P(8, [K(0, 1, 0, "run"), K(2, 9, 0, "brake"), K(2.3, 9, 0, "stand")]),
    P(6, [K(0, 5, 0, "tiredRun"), K(2, 13, 0, "tired"), K(3.5, 13, 0, "tired")])
  ], [], { note: "\u5DE6\uFF1A\u6B63\u5E38\u4F53\u529B \xB7 \u53F3\uFF1A\u4F4E\u4F53\u529B\u59FF\u6001" }), author(32, "\u8FDB\u7403\u540E\u56DE\u4F4D\u4E0E\u91CD\u65B0\u5F00\u7403", "\u72B6\u6001\u8854\u63A5", "\u5E86\u795D\u6536\u52BF\uFF0C\u53CC\u65B9\u56DE\u5230\u7AD9\u4F4D\uFF0C\u5931\u7403\u65B9\u5728\u4E2D\u5708\u5F00\u7403\u3002", ["\u5E86\u795D", "\u56DE\u4F4D", "\u51C6\u5907", "\u5F00\u7403"], [
    P(9, [K(0, 11, 0, "cheer"), K(0.7, 11, 0, "run", -1), K(1.8, 5, -0.8, "watch")]),
    D(9, [K(0, 14, -0.7, "disappointed", -1), K(0.7, 14, -0.7, "run", -1), K(1.8, 8.2, 0, "stand", -1), K(2.5, 8.2, 0, "passContact", -1), K(2.7, 8, 0, "passFollow", -1)]),
    D(8, [K(0, 12, 0.3, "run", -1), K(1.8, 3, 0.3, "receiveReady"), K(3.1, 3, 0.3, "cushion")])
  ], [B(0, 16.1), B(0.7, 16.1), B(1.8, 7.1), B(2.5, 7.1), B(3.1, 4.1, 0.3)], { note: (t) => t < 1.8 ? "\u8FDB\u7403\u540E\u56DE\u5230\u9635\u578B" : "\u5931\u7403\u65B9\u91CD\u65B0\u5F00\u7403", cycle: 4.8 }), author(33, "\u8D5B\u524D\u5C31\u4F4D\u4E0E\u9996\u6B21\u5F00\u7403", "\u72B6\u6001\u8854\u63A5", "\u53CC\u65B9\u8FDB\u5165\u521D\u59CB\u4F4D\u7F6E\uFF0C\u5F00\u7403\u961F\u5458\u51C6\u5907\u540E\u4F20\u7ED9\u961F\u53CB\u3002", ["\u5165\u573A", "\u5C31\u4F4D", "\u51C6\u5907", "\u5F00\u7403"], [
    P(9, [K(0, 1, 0.3, "run"), K(1.2, 8, 0, "stand"), K(1.8, 8, 0, "passSet"), K(2.2, 8, 0, "passContact"), K(2.4, 8.3, 0, "passFollow")]),
    P(8, [K(0, 0, -1, "run"), K(1.2, 3, -0.8, "receiveReady"), K(2.8, 3, -0.8, "receiveContact")]),
    D(9, [K(0, 17, 0.3, "run", -1), K(1.2, 12, -0.6, "defend", -1)])
  ], [B(0, 9.1), B(2.2, 9.1), B(2.8, 4.1, -0.8)], { note: "\u5148\u5C31\u4F4D \xB7 \u518D\u5F00\u7403" }), author(34, "\u4E2D\u573A\u4F11\u606F\u4E0E\u4E0B\u534A\u573A\u56DE\u4F4D", "\u72B6\u6001\u8854\u63A5", "\u54E8\u505C\u540E\u653E\u677E\u3001\u9000\u5411\u573A\u8FB9\uFF0C\u77ED\u6682\u4F11\u606F\uFF0C\u518D\u8FD4\u56DE\u4E0B\u534A\u573A\u7AD9\u4F4D\u3002", ["\u54E8\u505C", "\u4F11\u606F", "\u56DE\u573A", "\u5C31\u4F4D"], [
    P(8, [K(0, 7, 0, "brake"), K(0.5, 7, 0, "run", -1), K(1.2, 1, 0.3, "tired"), K(2.2, 1, 0.3, "run"), K(3.4, 6, -0.8, "watch")]),
    D(8, [K(0, 11, -0.8, "brake", -1), K(0.5, 11, -0.8, "run"), K(1.2, 16, 0.3, "tired", -1), K(2.2, 16, 0.3, "run", -1), K(3.4, 12, -0.8, "watch", -1)])
  ], [], { cycle: 4.9, note: (t) => t < 2.2 ? "\u4E2D\u573A\u4F11\u606F" : "\u4E0B\u534A\u573A\u8FD4\u56DE\u7AD9\u4F4D" }), author(35, "\u6362\u4EBA\u4E0A\u4E0B\u573A", "\u72B6\u6001\u8854\u63A5", "\u88AB\u6362\u4E0B\u7403\u5458\u6765\u5230\u573A\u8FB9\uFF0C\u4E0E\u66FF\u8865\u77ED\u6682\u81F4\u610F\uFF1B\u66FF\u8865\u8FDB\u5165\u539F\u4F4D\u7F6E\u3002", ["\u79BB\u4F4D", "\u4EA4\u63A5", "\u4E0A\u573A", "\u63A5\u66FF"], [
    P(8, [K(0, 9, -0.8, "run", -1), K(1.2, 3, 0, "acknowledge", -1), K(1.7, 3, 0, "run", -1), K(2.8, 0, 0.3, "stand")]),
    P(12, [K(0, 1, 0.3, "watch"), K(1.2, 1, 0.3, "acknowledge"), K(1.7, 1, 0.3, "run"), K(2.8, 9, -0.8, "receiveReady")])
  ], [], { note: "8\u53F7\u4E0B\u573A \xB7 12\u53F7\u63A5\u66FF\u4F4D\u7F6E" }), author(36, "\u7EC8\u573A\u53CD\u5E94", "\u72B6\u6001\u8854\u63A5", "\u8F6E\u6D41\u5C55\u793A\u80DC\u8D1F\u548C\u5E73\u5C40\uFF1A\u5148\u505C\u6B65\uFF0C\u518D\u5E86\u795D\u3001\u5931\u843D\u6216\u4E92\u76F8\u81F4\u610F\u3002", ["\u7EC8\u573A", "\u505C\u6B65", "\u56DE\u5E94", "\u6536\u52BF"], [], [], { variant: (c) => ({ note: c % 2 ? "\u5E73\u5C40 \xB7 \u53CC\u65B9\u81F4\u610F" : "\u84DD\u961F\u83B7\u80DC \xB7 \u7EA2\u961F\u5931\u843D", actors: [P(9, [K(0, 6, 0, "brake"), K(0.7, 6, 0, c % 2 ? "acknowledge" : "cheer"), K(1.2, 6, 0, c % 2 ? "stand" : "cheerLand"), K(1.6, 6, 0, c % 2 ? "acknowledge" : "cheer"), K(2.5, 6, 0, "stand")]), D(4, [K(0, 11, -0.8, "brake", -1), K(0.7, 11, -0.8, c % 2 ? "acknowledge" : "disappointed", -1), K(2.5, 11, -0.8, c % 2 ? "stand" : "tired", -1)])], balls: [] }) }), author(37, "\u4E00\u811A\u51FA\u7403", "\u6269\u5C55\u52A8\u4F5C", "\u63D0\u524D\u8FCE\u7403\uFF1B\u63A5\u89E6\u540E\u7ACB\u5373\u56DE\u4F20\uFF0C\u6CA1\u6709\u505C\u7403\u7B49\u5F85\u3002", ["\u8FCE\u7403", "\u63A5\u89E6", "\u56DE\u4F20", "\u6536\u52BF"], [
    P(8, kickKeys()),
    P(9, [K(0, 13, 0, "watch", -1), K(1.2, 13, 0, "passSet", -1), K(1.5, 13, 0, "passContact", -1), K(1.6, 12.8, 0, "passFollow", -1), K(2, 12.8, 0, "stand", -1)])
  ], [B(0, 1.1), B(0.8, 1.1), B(1.5, 11.9), B(2.2, 1.5)], { note: "\u89E6\u7403\u540E\u7684\u4E0B\u4E00\u5E27\u76F4\u63A5\u4F20\u8D70" }), author(38, "\u649E\u5899\u5F0F\u4E8C\u8FC7\u4E00", "\u6269\u5C55\u52A8\u4F5C", "A\u4F20\u7403\u540E\u7EE7\u7EED\u524D\u8DD1\uFF0CB\u4E00\u811A\u56DE\u4F20\uFF0CA\u4ECE\u9632\u5B88\u8005\u8EAB\u65C1\u7A7F\u8FC7\u63A5\u7403\u3002", ["\u4F20\u51FA", "\u524D\u8DD1", "\u56DE\u505A", "\u7A81\u7834"], [
    P(10, [K(0, 0), K(0.7, 0, 0, "passContact"), K(0.85, 0.4, 0, "run"), K(1.6, 9, 0.3, "receiveContact"), K(2.5, 14.5, 0.3, "collect")]),
    P(8, [K(0, 8.5, -1, "receiveReady", -1), K(1.15, 8.5, -1, "passContact"), K(1.3, 8.8, -1, "passFollow"), K(1.6, 8.8, -1, "watch")]),
    D(4, [K(0, 6, 0, "defend", -1), K(1, 6.5, -0.7, "challenge", -1), K(1.5, 7, -0.7, "beaten"), K(2.4, 10, -0.7, "run")])
  ], [B(0, 1.1), B(0.7, 1.1), B(1.15, 7.4, -1), B(1.6, 10.1, 0.3), B(2.5, 15.6, 0.3)], { note: "\u4F20\u7403\u540E\u7EE7\u7EED\u8DD1 \xB7 \u961F\u53CB\u4E00\u811A\u56DE\u505A" }), author(39, "\u9AD8\u7A7A\u957F\u4F20\u8F6C\u79FB", "\u6269\u5C55\u52A8\u4F5C", "\u7403\u8D8A\u8FC7\u4E2D\u95F4\u9632\u5B88\u8005\uFF0C\u843D\u5230\u53E6\u4E00\u4FA7\u961F\u53CB\u8EAB\u524D\u3002", ["\u89C2\u5BDF", "\u957F\u4F20", "\u98DE\u8D8A", "\u63A5\u7403"], [
    P(6, kickKeys(0, 0.8, 0.3)),
    D(8, [K(0, 7, -0.4, "watch", -1), K(1.2, 7, -0.4, "lookBack", -1), K(1.5, 7, -0.4, "watch", -1)]),
    P(7, [K(0, 16, -1.2, "run", -1), K(1.9, 14, -1.2, "receiveReady", -1), K(2.1, 14, -1.2, "cushion", -1)])
  ], [B(0, 1.1, 0.3), B(0.8, 1.1, 0.3), B(1.4, 7, -0.4, 4.3), B(2.1, 12.9, -1.2)], { note: "\u6A2A\u5411\u8F6C\u79FB \xB7 \u63A5\u7403\u8005\u79FB\u52A8\u5230\u843D\u70B9" }), author(40, "\u80F8\u90E8\u505C\u7403", "\u6269\u5C55\u52A8\u4F5C", "\u8FCE\u5411\u9AD8\u7403\uFF0C\u8EAF\u5E72\u540E\u6536\u7F13\u51B2\uFF0C\u8BA9\u7403\u843D\u5230\u8EAB\u524D\uFF0C\u518D\u5E26\u8D70\u3002", ["\u8FCE\u7403", "\u80F8\u505C", "\u843D\u7403", "\u5E26\u8D70"], [
    P(9, [K(0, 10, 0, "chestReady", -1), K(1.1, 10, 0, "chestCushion", -1), K(1.4, 10, 0, "cushion", -1), K(1.7, 10, 0, "turn"), K(1.95, 10, 0, "touch"), K(2.7, 14.1, 0, "collect")])
  ], [B(0, 1, 0, 3.3), B(1.1, 9.1, 0, 2.1), B(1.4, 9.1, 0, 1), B(1.7, 9.1), B(1.95, 11.1), B(2.7, 15.2)], { note: "\u8EAF\u5E72\u540E\u6536\u7F13\u51B2 \xB7 \u7403\u843D\u4E0B\u518D\u63A7\u5236" }), author(41, "\u51CC\u7A7A\u62BD\u5C04", "\u6269\u5C55\u52A8\u4F5C", "\u89C2\u5BDF\u7A7A\u4E2D\u6765\u7403\uFF0C\u5728\u843D\u5730\u524D\u89E6\u7403\u5C04\u95E8\uFF0C\u8EAB\u4F53\u968F\u52BF\u8F6C\u52A8\u3002", ["\u5224\u65AD", "\u51C6\u5907", "\u51CC\u7A7A", "\u5C04\u51FA"], [
    P(9, [K(0, 7, 0, "watch"), K(0.8, 7, 0, "shotSet"), K(1.3, 7, 0, "volley"), K(1.42, 7.3, 0, "shotFollow"), K(1.8, 7.5, 0, "shotLand")]),
    G([K(0, 14.7, -0.8, "keeperReady", -1), K(1.65, 14.7, -0.8, "dive", -1), K(2.05, 14.7, -0.8, "diveLand", -1)])
  ], [B(0, 1, 0, 3.2), B(1.3, 8.1, 0, 0.9), B(1.85, 16.45, 0, 1.1)], { goal: !0, scoredAt: 1.85, note: "\u7403\u672A\u843D\u5730 \xB7 \u63A5\u89E6\u5373\u5C04\u51FA" }), author(42, "\u6025\u505C\u518D\u542F\u52A8", "\u6269\u5C55\u52A8\u4F5C", "\u6301\u7403\u8005\u7A81\u7136\u6536\u7403\u505C\u6B65\uFF0C\u8BA9\u8FFD\u8D76\u8005\u51B2\u8FC7\uFF0C\u518D\u91CD\u65B0\u52A0\u901F\u3002", ["\u63A8\u8FDB", "\u6025\u505C", "\u8BF1\u8FC7", "\u542F\u52A8"], [
    P(10, [K(0, 1, 0, "run"), K(0.85, 6, 0, "brake"), K(1.15, 6, 0, "collect"), K(1.5, 6, 0.3, "touch"), K(2.5, 12, 0.3, "collect")]),
    D(4, [K(0, 0, -0.7, "sprint"), K(1.3, 8.3, -0.7, "beaten"), K(1.65, 8.3, -0.7, "brake"), K(2.5, 10, -0.7, "run")])
  ], [B(0, 2.1), B(0.85, 7.1), B(1.5, 7.1, 0.3), B(2.5, 13.1, 0.3)], { note: "\u5148\u6025\u505C\u6536\u7403 \xB7 \u518D\u91CD\u65B0\u52A0\u901F" }), author(43, "\u80A9\u90E8\u5BF9\u6297\u4E89\u7403", "\u6269\u5C55\u52A8\u4F5C", "\u53CC\u65B9\u5E76\u8DD1\u6324\u538B\uFF0C\u8F6E\u6D41\u5C55\u793A\u625B\u4F4F\u5E26\u8D70\u548C\u76F8\u6301\u540E\u7403\u677E\u8131\u3002", ["\u5E76\u8DD1", "\u6324\u538B", "\u7ED3\u679C", "\u7EE7\u7EED"], [], [], { variant: (c) => ({ note: c % 2 ? "\u76F8\u6301 \xB7 \u7403\u8131\u79BB\u63A7\u5236" : "\u84DD\u961F\u625B\u4F4F\u5BF9\u6297 \xB7 \u5E26\u7403\u79BB\u5F00", actors: [P(10, [K(0, 3, 0.2, "run"), K(1.2, 8, 0.2, "charge"), K(1.5, 8, 0.2, "absorb"), K(1.7, 8, 0.3, "run"), K(2.7, 12.1, 0.3, "collect")]), D(4, [K(0, 3, -0.7, "run"), K(1.2, 8, -0.5, "charge"), K(1.5, 8, -0.5, "absorb"), K(1.7, 8, -0.7, c % 2 ? "run" : "brake"), K(2.7, c % 2 ? 13 : 9, -0.7, "defend", -1)])], balls: [B(0, 4.1, 0.2), B(1.2, 9.1, 0.2), B(1.7, 9.1, 0.3), B(2.7, c % 2 ? 14 : 13.2, 0.3)] }) }), author(44, "\u95E8\u5C06\u9AD8\u7A7A\u4E89\u7403", "\u6269\u5C55\u52A8\u4F5C", "\u95E8\u5C06\u4E0E\u8FDB\u653B\u8005\u540C\u65F6\u8D77\u8DF3\uFF1B\u95E8\u5C06\u62A2\u5230\u62B1\u4F4F\uFF0C\u653B\u65B9\u5148\u5230\u5219\u9876\u5411\u7403\u95E8\u3002", ["\u5224\u65AD", "\u8D77\u8DF3", "\u4E89\u7403", "\u843D\u5730"], [], [], { goal: !0, variant: (c) => {
    let win = c % 2 === 0;
    return { goal: !0, note: win ? "\u95E8\u5C06\u62A2\u5230 \xB7 \u843D\u5730\u62B1\u4F4F" : "\u653B\u65B9\u5148\u9876\u5230 \xB7 \u95E8\u5C06\u843D\u5730\u56DE\u671B", scoredAt: win ? void 0 : 2.05, heldBetween: win ? [1.4, 4.4] : null, actors: [P(9, [K(0, 5, 0, "run"), K(1.05, 9, 0, "headLoad"), K(1.2, 9, 0, "headHigh"), K(1.4, 9, 0, win ? "headLose" : "headStrike"), K(1.7, 9, 0, "headLand"), K(2, 9, 0, "stand")]), G([K(0, 14, -0.9, "run", -1), K(1.05, 11, -0.5, "headLoad", -1), K(1.2, 11, -0.5, "highCatch", -1), K(1.4, 11, -0.5, win ? "highCatch" : "headLow", -1), K(1.7, 11, -0.5, "headLand", -1), K(2, 11, -0.5, win ? "hold" : "lookBack", -1)])], balls: [B(0, 1, 0, 3.5), B(1.4, win ? 10.1 : 10.5714, win ? -0.5 : 0, win ? 3 : 3.6214), B(1.75, win ? 10.1 : 13.4, win ? -0.5 : 0, win ? 1.6 : 1.8), B(2.05, win ? 10.1 : 16.45, win ? -0.5 : 0, win ? 1.6 : 1)] };
  } }), author(45, "\u95E8\u5C06\u53D1\u52A8\u8FDB\u653B", "\u6269\u5C55\u52A8\u4F5C", "\u8F6E\u6D41\u5C55\u793A\u4F4E\u4F4D\u9001\u7403\u4E0E\u653E\u7403\u957F\u8E22\uFF1B\u961F\u53CB\u540C\u65F6\u542F\u52A8\u63A5\u5E94\u3002", ["\u63A7\u4F4F", "\u51C6\u5907", "\u9001\u51FA", "\u63A5\u5E94"], [], [], { variant: (c) => {
    let kick3 = c % 2 === 1;
    return { note: kick3 ? "\u95E8\u5C06\u653E\u7403\u957F\u8E22" : "\u95E8\u5C06\u4F4E\u4F4D\u9001\u7403\u7ED9\u961F\u53CB", heldBetween: [0, 0.95], actors: [G([K(0, 1, 0, "hold"), K(0.7, 1, 0, kick3 ? "shotSet" : "kneel"), K(0.95, 1, 0, kick3 ? "shotContact" : "throwFollow"), K(1.25, 1.3, 0, kick3 ? "shotFollow" : "hold")]), P(7, [K(0, 11, -0.8, "run"), K(1.9, 14, -0.8, "receiveReady", -1), K(2.2, 14, -0.8, "cushion", -1)])], balls: [B(0, 2, 0, 1.6), B(0.7, 2, 0, kick3 ? 0.7 : 1), B(0.95, 2.1, 0, kick3 ? 0 : 0.4), B(1.5, 7.5, -0.3, kick3 ? 3.1 : 0), B(2.2, 12.9, -0.8)] };
  } }), author(46, "\u6311\u4F20\u8D8A\u8FC7\u9632\u7EBF", "\u6269\u5C55\u52A8\u4F5C", "\u8FD1\u8DDD\u79BB\u6311\u8D77\u7403\uFF0C\u8D8A\u8FC7\u4E0A\u62A2\u8005\uFF0C\u961F\u53CB\u5728\u8EAB\u540E\u63A5\u5E94\u3002", ["\u9760\u8FD1", "\u6311\u8D77", "\u8D8A\u8FC7", "\u63A5\u5E94"], [
    P(8, kickKeys(0, 0.85)),
    D(4, [K(0, 6, 0, "run", -1), K(0.85, 4.7, 0, "challenge", -1), K(1.1, 4.7, 0, "headLose", -1), K(1.4, 4.7, 0, "lookBack")]),
    P(9, readyKeys(12.5, -0.6, 1.9))
  ], [B(0, 1.1), B(0.85, 1.1), B(1.25, 5.5, -0.2, 4.7), B(1.9, 11.4, -0.6)], { radius: 32, note: "\u6311\u8FC7\u4E0A\u62A2\u8005 \xB7 \u8EAB\u540E\u63A5\u7403" }), author(47, "\u5012\u4E09\u89D2\u56DE\u4F20", "\u6269\u5C55\u52A8\u4F5C", "\u8FB9\u8DEF\u7403\u5458\u5411\u524D\u63A8\u8FDB\uFF0C\u518D\u5411\u8EAB\u540E\u7684\u961F\u53CB\u56DE\u4F20\uFF1B\u63A5\u7403\u8005\u8FCE\u7403\u3002", ["\u4E0B\u5E95", "\u56DE\u770B", "\u56DE\u4F20", "\u63A5\u7403"], [
    P(7, [K(0, 7, 0.3, "run"), K(0.9, 14, 0.3, "brake"), K(1.2, 14, 0.3, "passSet", -1), K(1.45, 14, 0.3, "passContact", -1), K(1.6, 13.8, 0.3, "passFollow", -1)]),
    P(8, [K(0, 7, -1, "run"), K(1.8, 9.5, -0.8, "receiveReady"), K(2.05, 9.5, -0.8, "cushion")]),
    D(4, [K(0, 11, -0.1, "run"), K(1.2, 15, -0.1, "brake", -1), K(1.8, 15, -0.1, "lookBack", -1)])
  ], [B(0, 8.1, 0.3), B(0.9, 15.1, 0.3), B(1.45, 12.9, 0.3), B(2.05, 10.6, -0.8)], { note: "\u9632\u7EBF\u88AB\u5E26\u5411\u5E95\u7EBF \xB7 \u7403\u56DE\u5230\u8EAB\u540E\u961F\u53CB" }), author(48, "\u6A2A\u4F20\u95E8\u524D\u62A2\u70B9", "\u6269\u5C55\u52A8\u4F5C", "\u7403\u6CBF\u95E8\u524D\u6A2A\u5411\u9001\u51FA\uFF0C\u524D\u950B\u63D0\u524D\u79FB\u52A8\uFF0C\u4E00\u811A\u5B8C\u6210\u8FD1\u95E8\u5C04\u95E8\u3002", ["\u9001\u7403", "\u62A2\u70B9", "\u89E6\u5C04", "\u7ED3\u679C"], [
    P(7, kickKeys(0, 0.8, 0.3)),
    P(9, [K(0, 9, -1.2, "run"), K(1.4, 10, -0.2, "shotContact"), K(1.5, 10.3, -0.2, "shotFollow"), K(1.9, 10.5, -0.2, "stand")]),
    D(4, [K(0, 11, -1, "run", -1), K(1.6, 12, -0.5, "beaten", -1)]),
    G([K(0, 14.5, 0.2, "keeperReady", -1), K(1.5, 14.5, 0.2, "dive", -1), K(1.95, 14.5, 0.2, "diveLand", -1)])
  ], [B(0, 1.1, 0.3), B(0.8, 1.1, 0.3), B(1.4, 11.1, -0.2), B(1.8, 16.45, -0.2, 0.4)], { goal: !0, scoredAt: 1.8, note: "\u6A2A\u4F20\u95E8\u524D \xB7 \u62A2\u70B9\u89E6\u7403\u5373\u5C04" }), author(49, "\u659C\u5411\u585E\u7403", "\u6269\u5C55\u52A8\u4F5C", "\u7403\u7A7F\u8FC7\u4E24\u540D\u9632\u5B88\u8005\u4E4B\u95F4\uFF0C\u63A5\u7403\u8005\u4ECE\u53E6\u4E00\u4FA7\u659C\u8DD1\u63A5\u5E94\u3002", ["\u89C2\u5BDF", "\u7A7F\u7EBF", "\u659C\u8DD1", "\u63A5\u7403"], [
    P(8, kickKeys(0, 0.8, -1)),
    D(4, [K(0, 6, -1.2, "defend", -1), K(1.2, 6, -1.2, "challenge", -1), K(1.6, 6, -1.2, "lookBack")]),
    D(5, [K(0, 7, 0.3, "defend", -1), K(1.2, 7, 0.3, "challenge", -1), K(1.6, 7, 0.3, "lookBack")]),
    P(9, [K(0, 11, -1.3, "run"), K(1.65, 13, 0.3, "receiveContact"), K(1.8, 13, 0.3, "touch"), K(2.5, 15.5, 0.3, "collect")])
  ], [B(0, 1.1, -1), B(0.8, 1.1, -1), B(1.65, 14.1, 0.3), B(2.5, 16.6, 0.3)], { note: "\u7A7F\u8FC7\u4E24\u4EBA\u4E4B\u95F4 \xB7 \u63A5\u7403\u8005\u659C\u5411\u524D\u63D2" }), author(50, "\u80CC\u8EAB\u63A5\u7403\u8F6C\u8EAB", "\u6269\u5C55\u52A8\u4F5C", "\u80CC\u5BF9\u8FDB\u653B\u65B9\u5411\u63A5\u7403\uFF0C\u5C06\u7403\u7559\u5728\u8FDC\u79BB\u5BF9\u624B\u7684\u4E00\u4FA7\uFF0C\u8F6C\u8EAB\u5E26\u8D70\u3002", ["\u80CC\u8EAB", "\u63A5\u7403", "\u8F6C\u8EAB", "\u5E26\u8D70"], [
    P(9, [K(0, 9, 0.3, "receiveReady", -1), K(1.1, 9, 0.3, "receiveContact", -1), K(1.35, 9, 0.3, "shield", -1), K(1.7, 9, 0.3, "turn"), K(1.9, 9, 0.3, "touch"), K(2.7, 13.1, 0.3, "collect")]),
    D(4, [K(0, 11, -0.7, "run", -1), K(1.3, 10.8, -0.7, "defend", -1), K(2.3, 10.8, -0.7, "lookBack")])
  ], [B(0, 1.1, 0.3), B(1.1, 7.9, 0.3), B(1.7, 7.9, 0.3), B(1.9, 10.1, 0.3), B(2.7, 14.2, 0.3)], { note: "\u5148\u62A4\u4F4F\u8FDC\u4FA7\u7403 \xB7 \u518D\u8F6C\u8EAB" }), author(51, "\u8FCE\u7403\u987A\u52BF\u5E26\u8D70", "\u6269\u5C55\u52A8\u4F5C", "\u63A5\u7403\u8005\u5411\u6765\u7403\u79FB\u52A8\uFF0C\u7B2C\u4E00\u811A\u628A\u7403\u9001\u5411\u524D\u65B9\uFF0C\u8EAB\u4F53\u4E0D\u505C\u6B65\u8DDF\u4E0A\u3002", ["\u8FCE\u7403", "\u89E6\u7403", "\u987A\u52BF", "\u63A8\u8FDB"], [
    P(8, [K(0, 11, 0, "run", -1), K(1.1, 8, 0, "receiveContact", -1), K(1.2, 8, 0, "turn"), K(1.35, 8, 0, "run"), K(2.4, 13.5, 0.3, "collect")])
  ], [B(0, 1.1), B(1.1, 6.9), B(1.35, 9.7, 0.1), B(2.4, 14.6, 0.3)], { note: "\u7B2C\u4E00\u811A\u628A\u7403\u9001\u5411\u7A7A\u5F53 \xB7 \u4EBA\u8DDF\u4E0A" }), author(52, "\u63A5\u7403\u5931\u8BEF\u7403\u677E\u8131", "\u6269\u5C55\u52A8\u4F5C", "\u63A5\u7403\u65F6\u7F13\u51B2\u4E0D\u8DB3\uFF0C\u7403\u5F39\u5F97\u8FC7\u8FDC\uFF1B\u53CC\u65B9\u7ACB\u5373\u8FFD\u5411\u7403\u3002", ["\u8FCE\u7403", "\u5931\u8BEF", "\u5F39\u8FDC", "\u8FFD\u7403"], [
    P(8, [K(0, 9, 0, "receiveReady", -1), K(1.1, 9, 0, "receiveContact", -1), K(1.3, 9, 0, "beaten"), K(1.6, 9, 0, "run"), K(2.7, 12.5, 0.3, "receiveReady")]),
    D(4, [K(0, 15, -1, "watch", -1), K(1.3, 15, -1, "sprint", -1), K(2.5, 14, -0.4, "defend", -1)])
  ], [B(0, 1.1), B(1.1, 7.9), B(1.6, 12, 0.3, 0.2), B(2.4, 13.6, 0.3)], { note: "\u505C\u7403\u8FC7\u5927 \xB7 \u7403\u6743\u5C1A\u672A\u786E\u5B9A" }), author(53, "\u6F0F\u7403\u8BA9\u961F\u53CB\u63A5", "\u6269\u5C55\u52A8\u4F5C", "\u524D\u4E00\u540D\u7403\u5458\u8BA9\u5F00\u6765\u7403\u7EBF\u8DEF\uFF0C\u7403\u76F4\u63A5\u7A7F\u8FC7\u4EA4\u7ED9\u540E\u65B9\u961F\u53CB\u3002", ["\u6765\u7403", "\u8BA9\u5F00", "\u7A7F\u8FC7", "\u63A5\u7403"], [
    P(8, [K(0, 7, 0, "receiveReady", -1), K(0.8, 7, 0, "turn"), K(1.15, 7, -1.1, "watch"), K(2, 7, -1.1, "stand")]),
    P(9, readyKeys(14, 0, 1.8)),
    D(4, [K(0, 9, -1, "watch", -1), K(1.3, 9, -1, "beaten", -1), K(1.7, 9, -1, "lookBack")])
  ], [B(0, 1.1), B(0.5, 1.1), B(1.8, 12.9)], { note: "\u7B2C\u4E00\u4EBA\u4E0D\u89E6\u7403 \xB7 \u540E\u65B9\u961F\u53CB\u63A5\u4F4F" }), author(54, "\u5047\u5C04\u771F\u4F20", "\u6269\u5C55\u52A8\u4F5C", "\u505A\u5C04\u95E8\u84C4\u529B\u59FF\u6001\u5F15\u8BF1\u5C01\u5835\uFF0C\u6536\u56DE\u53D1\u529B\u540E\u4F20\u5411\u65C1\u8FB9\u961F\u53CB\u3002", ["\u5047\u5C04", "\u8BF1\u6321", "\u6539\u4F20", "\u63A5\u5E94"], [
    P(10, [K(0, 1), K(0.55, 1, 0, "shotSet"), K(0.85, 1, 0, "feintShot"), K(1.15, 1, 0, "passSet"), K(1.4, 1, 0, "passContact"), K(1.55, 1.3, 0, "passFollow")]),
    D(4, [K(0, 7, 0, "defend", -1), K(0.85, 7, 0, "block", -1), K(1.1, 7, 0, "impact", -1), K(1.6, 7, 0, "lookBack")]),
    P(8, readyKeys(12.5, -1.2, 2.1))
  ], [B(0, 2.1), B(1.4, 2.1), B(2.1, 11.4, -1.2)], { note: "\u5047\u5C04\u671F\u95F4\u7403\u4E0D\u52A8 \xB7 \u6539\u4F20\u540E\u7ACB\u5373\u51FA\u7403" }), author(55, "\u5047\u4F20\u771F\u5E26", "\u6269\u5C55\u52A8\u4F5C", "\u6446\u51FA\u4F20\u7403\u59FF\u6001\u8BA9\u9632\u5B88\u8005\u5C01\u7EBF\uFF0C\u968F\u540E\u628A\u7403\u5E26\u5411\u53E6\u4E00\u4FA7\u3002", ["\u5047\u4F20", "\u5C01\u7EBF", "\u53D8\u5411", "\u5E26\u8D70"], [
    P(10, [K(0, 3), K(0.65, 3, 0, "passSet"), K(1, 3, 0, "turn"), K(1.25, 3, 0.3, "touch"), K(2.4, 10, 0.3, "collect")]),
    D(4, [K(0, 7, -0.1, "defend", -1), K(0.9, 7, -1.2, "challenge", -1), K(1.3, 7, -1.2, "beaten"), K(2.3, 8, -1.2, "run")]),
    P(8, [K(0, 12, -1.2, "receiveReady", -1)])
  ], [B(0, 4.1), B(1, 4.1), B(1.25, 4.1, 0.3), B(2.4, 11.1, 0.3)], { note: "\u7403\u6CA1\u6709\u4F20\u51FA \xB7 \u4ECE\u53E6\u4E00\u4FA7\u5E26\u8D70" }), author(56, "\u53CD\u5411\u6263\u7403", "\u6269\u5C55\u52A8\u4F5C", "\u63A8\u8FDB\u4E2D\u5C06\u7403\u6263\u56DE\u53E6\u4E00\u4FA7\uFF0C\u8F6C\u5411\u7ED5\u5F00\u9632\u5B88\u8005\u3002", ["\u63A8\u8FDB", "\u6263\u56DE", "\u8F6C\u5411", "\u6446\u8131"], [
    P(10, [K(0, 3, -0.9, "run"), K(0.9, 7, -0.9, "brake"), K(1.2, 7, -0.9, "turn", -1), K(1.5, 6, 0.3, "touch"), K(2.5, 12, 0.3, "collect")]),
    D(4, [K(0, 11, -0.9, "run", -1), K(1.1, 9, -0.9, "challenge", -1), K(1.5, 8.5, -0.9, "beaten", -1), K(2.2, 8.5, -0.9, "lookBack")])
  ], [B(0, 4.1, -0.9), B(0.9, 8.1, -0.9), B(1.2, 6.2, -0.4), B(1.5, 7.1, 0.3), B(2.5, 13.1, 0.3)], { note: "\u5148\u6263\u56DE\u7403 \xB7 \u518D\u4ECE\u5BF9\u624B\u53E6\u4E00\u4FA7\u7ED5\u51FA" }), author(57, "\u4EBA\u7403\u5206\u8FC7", "\u6269\u5C55\u52A8\u4F5C", "\u7403\u4ECE\u9632\u5B88\u8005\u4E00\u4FA7\u6EDA\u8FC7\uFF0C\u6301\u7403\u8005\u4ECE\u53E6\u4E00\u4FA7\u7ED5\u884C\uFF0C\u518D\u8FFD\u4E0A\u7403\u3002", ["\u63A5\u8FD1", "\u9001\u7403", "\u7ED5\u4EBA", "\u8FFD\u4E0A"], [
    P(10, [K(0, 2, 0, "run"), K(0.85, 5, 0, "touch"), K(1.25, 7, -1.25, "sprint"), K(1.8, 11, -1.25, "run"), K(2.4, 14, 0.1, "collect")]),
    D(4, [K(0, 8, -0.3, "defend", -1), K(1.05, 8, -0.3, "challenge", -1), K(1.4, 8, -0.3, "lookBack"), K(2.1, 10, -0.3, "run")])
  ], [B(0, 3.1), B(0.85, 6.1), B(1.25, 9.5, 0.3), B(1.8, 13.8, 0.3), B(2.4, 15.1, 0.1)], { note: "\u7403\u8D70\u4E00\u4FA7 \xB7 \u4EBA\u7ED5\u53E6\u4E00\u4FA7 \xB7 \u518D\u6C47\u5408" }), author(58, "\u80CC\u8EAB\u56DE\u505A", "\u6269\u5C55\u52A8\u4F5C", "\u80CC\u5BF9\u8FDB\u653B\u65B9\u5411\u63A5\u4F4F\u7403\uFF0C\u62B5\u4F4F\u9632\u5B88\u8005\uFF0C\u518D\u628A\u7403\u56DE\u7ED9\u8EAB\u540E\u961F\u53CB\u3002", ["\u63A5\u7403", "\u62A4\u4F4F", "\u56DE\u505A", "\u63A5\u5E94"], [
    P(9, [K(0, 10, 0.2, "receiveReady", -1), K(1, 10, 0.2, "receiveContact", -1), K(1.2, 10, 0.2, "shield", -1), K(1.5, 10, 0.2, "passSet", -1), K(1.75, 10, 0.2, "passContact", -1), K(1.9, 9.8, 0.2, "passFollow", -1)]),
    D(4, [K(0, 13, -0.7, "run", -1), K(1.2, 11.8, -0.7, "defend", -1)]),
    P(8, readyKeys(2, -0.8, 2.4, 1))
  ], [B(0, 1.1, 0.2), B(1, 8.9, 0.2), B(1.75, 8.9, 0.2), B(2.4, 3.1, -0.8)], { note: "\u80CC\u8EAB\u62A4\u4F4F \xB7 \u628A\u7403\u56DE\u505A\u7ED9\u961F\u53CB" }), author(59, "\u5916\u811A\u80CC\u5F27\u7EBF\u4F20\u7403", "\u6269\u5C55\u52A8\u4F5C", "\u5C0F\u5E45\u8F6C\u52A8\u8EAB\u4F53\u9001\u51FA\u5F27\u7EBF\u7403\uFF0C\u7ED5\u8FC7\u9632\u5B88\u8005\u62B5\u8FBE\u961F\u53CB\u3002", ["\u51C6\u5907", "\u89E6\u7403", "\u5F27\u7EBF", "\u63A5\u7403"], [
    P(8, kickKeys(0, 0.8)),
    D(4, [K(0, 7, 0, "defend", -1), K(1.2, 7, 0, "challenge", -1), K(1.6, 7, 0, "lookBack")]),
    P(7, readyKeys(14.5, 0, 1.9))
  ], [B(0, 1.1), B(0.8, 1.1), B(1.2, 5, -1.2, 0.35), B(1.55, 9.5, -1.2, 0.35), B(1.9, 13.4)], { note: "\u5F27\u7EBF\u7ED5\u8FC7\u5C01\u7EBF\u8005" }), author(60, "\u811A\u540E\u8DDF\u4F20\u7403", "\u6269\u5C55\u52A8\u4F5C", "\u7403\u5458\u4FDD\u6301\u671D\u524D\uFF0C\u77ED\u4FC3\u540E\u503E\uFF0C\u628A\u7403\u9001\u7ED9\u8EAB\u540E\u8DDF\u8FDB\u8005\u3002", ["\u63A8\u8FDB", "\u56DE\u770B", "\u540E\u9001", "\u63A5\u7403"], [
    P(10, [K(0, 8, 0, "run"), K(0.8, 10, 0, "lookBack"), K(1.1, 10, 0, "absorb"), K(1.25, 10.2, 0, "run"), K(2.2, 14, 0, "stand")]),
    P(8, [K(0, 2, -0.8, "run"), K(1.7, 5, -0.8, "receiveContact"), K(1.85, 5, -0.8, "touch"), K(2.6, 9.1, -0.8, "collect")])
  ], [B(0, 9.1), B(0.8, 11.1), B(1.1, 9), B(1.7, 6.1, -0.8), B(2.6, 10.2, -0.8)], { note: "\u8EAB\u4F53\u4ECD\u671D\u524D \xB7 \u7403\u9001\u5411\u8EAB\u540E\u961F\u53CB" });
  function shotReplay(id, title, description, path, extra = [], options = {}) {
    let end = path[path.length - 1][0];
    author(id, title, "\u6269\u5C55\u52A8\u4F5C", description, ["\u51C6\u5907", "\u89E6\u7403", "\u7403\u8DEF", "\u7ED3\u679C"], [P(9, kickKeys(0, 1.1)), G(options.keeperFrames ?? [K(0, 14.5, -0.8, "keeperReady", -1), K(1.5, 14.5, -0.8, options.keeperPose ?? "dive", -1), K(1.95, 14.5, -0.8, "diveLand", -1), K(2.4, 14.5, -0.8, "rise", -1)]), ...extra], [B(0, 1.1), B(1.1, 1.1), ...path], { goal: !0, scoredAt: options.scored === !1 ? void 0 : end, note: options.note, ...options });
  }
  shotReplay(61, "\u4F4E\u5E73\u62BD\u5C04", "\u89E6\u7403\u540E\u7403\u8D34\u8FD1\u5730\u9762\u5FEB\u901F\u5C04\u51FA\uFF0C\u95E8\u5C06\u538B\u4F4E\u8EAB\u4F53\u6251\u6551\u3002", [B(1.75, 16.45, 0, 0.1)], [], { keeperPose: "kneel", note: "\u4F4E\u5E73\u5FEB\u901F\u7403 \xB7 \u95E8\u5C06\u4F4E\u4F4D\u53CD\u5E94" }), shotReplay(62, "\u5F27\u7EBF\u5C04\u95E8", "\u7403\u5148\u5411\u4E00\u4FA7\u504F\u51FA\uFF0C\u518D\u5F2F\u56DE\u7403\u95E8\u65B9\u5411\uFF1B\u95E8\u5C06\u968F\u7403\u8DEF\u8C03\u6574\u3002", [B(1.35, 6, -1.15, 0.8), B(1.6, 11, -0.9, 0.8), B(1.9, 16.45, 0, 0.7)], [], { note: "\u98DE\u884C\u4E2D\u6709\u660E\u663E\u5F2F\u66F2 \xB7 \u968F\u52BF\u6536\u56DE" }), shotReplay(63, "\u6311\u5C04\u8D8A\u8FC7\u95E8\u5C06", "\u95E8\u5C06\u524D\u79FB\u538B\u7F29\u7A7A\u95F4\uFF0C\u5C04\u624B\u6311\u8D77\u7403\u8D8A\u8FC7\u4ED6\u3002", [B(1.4, 7, 0, 3.3), B(1.65, 12, 0, 2.6), B(1.95, 16.45, 0, 0.8)], [], { note: "\u6311\u8D77\u8D8A\u8FC7\u51FA\u51FB\u95E8\u5C06", keeperFrames: [K(0, 14.5, -0.8, "run", -1), K(1.05, 10.5, -0.4, "keeperReady", -1), K(1.45, 10.5, -0.4, "headLose", -1), K(1.8, 10.5, -0.4, "headLand", -1), K(2.2, 10.5, -0.4, "lookBack", -1)] }), author(64, "\u8FD1\u95E8\u63A8\u5C04", "\u6269\u5C55\u52A8\u4F5C", "\u63A5\u8FD1\u7403\u95E8\u540E\u77ED\u4FC3\u53D1\u529B\uFF0C\u4F4E\u901F\u7CBE\u51C6\u63A8\u5411\u7A7A\u51FA\u7684\u7403\u95E8\u4E00\u4FA7\u3002", ["\u9760\u8FD1", "\u8C03\u6574", "\u63A8\u5C04", "\u7ED3\u679C"], [
    P(9, [K(0, 5, 0, "run"), K(0.9, 9, 0, "shotSet"), K(1.2, 9, 0, "passContact"), K(1.3, 9.3, 0, "passFollow"), K(1.8, 9.5, 0, "stand")]),
    G([K(0, 14.7, -1, "keeperReady", -1), K(1.4, 14.7, -1, "dive", -1), K(1.9, 14.7, -1, "diveLand", -1)])
  ], [B(0, 6.1), B(0.9, 10.1), B(1.2, 10.1), B(1.95, 16.45, 0.1, 0.1)], { goal: !0, scoredAt: 1.95, note: "\u77ED\u4FC3\u53D1\u529B \xB7 \u63A8\u5411\u7A7A\u51FA\u7684\u95E8\u89D2" }), author(65, "\u70B9\u7403", "\u6269\u5C55\u52A8\u4F5C", "\u7F5A\u7403\u961F\u5458\u52A9\u8DD1\u5C04\u95E8\uFF0C\u95E8\u5C06\u7B49\u5F85\u89E6\u7403\u540E\u6251\u5411\u4E00\u4FA7\uFF1B\u8F6E\u6D41\u5C55\u793A\u8FDB\u7403\u4E0E\u6251\u51FA\u3002", ["\u7B49\u5F85", "\u52A9\u8DD1", "\u5C04\u95E8", "\u7ED3\u679C"], [], [], { goal: !0, variant: (c) => {
    let save = c % 2 === 1;
    return { goal: !0, note: save ? "\u95E8\u5C06\u5224\u65AD\u6B63\u786E \xB7 \u6251\u51FA\u70B9\u7403" : "\u5C04\u5411\u53E6\u4E00\u4FA7 \xB7 \u70B9\u7403\u8FDB\u7403", scoredAt: save ? void 0 : 1.8, actors: [P(9, kickKeys(0, 1.1)), G([K(0, 14.5, 0, "keeperReady", -1), K(1.15, 14.5, 0, "dive", -1), K(1.7, 14.5, save ? -0.8 : 0.3, "diveLand", -1), K(2.2, 14.5, save ? -0.8 : 0.3, "rise", -1)])], balls: [B(0, 1.1), B(1.1, 1.1), B(1.65, save ? 13.2 : 13.5, -0.8, 0.3), B(1.8, save ? 10.5 : 16.45, -0.8, save ? 0.6 : 0.3), B(2.4, save ? 8 : 16.45, -0.8)] };
  } }), shotReplay(66, "\u76F4\u63A5\u4EFB\u610F\u7403", "\u5C04\u624B\u51C6\u5907\u540E\u8D77\u811A\uFF0C\u7403\u8D8A\u8FC7\u540C\u65F6\u8D77\u8DF3\u7684\u4EBA\u5899\uFF0C\u518D\u843D\u5411\u7403\u95E8\u3002", [B(1.4, 7, 0, 5.1), B(1.7, 12, 0, 2.2), B(1.95, 16.45, 0, 0.8)], [D(4, [K(0, 7, -0.6, "wall", -1), K(1.2, 7, -0.6, "wallJump", -1), K(1.55, 7, -0.6, "headLand", -1)]), D(5, [K(0, 8, 0.3, "wall", -1), K(1.2, 8, 0.3, "wallJump", -1), K(1.55, 8, 0.3, "headLand", -1)])], { radius: 32, note: "\u8D8A\u8FC7\u8D77\u8DF3\u4EBA\u5899 \xB7 \u843D\u5411\u7403\u95E8" }), author(67, "\u4EFB\u610F\u7403\u4EBA\u5899\u5C01\u5835", "\u6269\u5C55\u52A8\u4F5C", "\u4EBA\u5899\u540C\u65F6\u6536\u7D27\u3001\u8D77\u8DF3\uFF0C\u7403\u63A5\u89E6\u540E\u7ACB\u5373\u6539\u53D8\u65B9\u5411\u5F39\u79BB\u3002", ["\u51C6\u5907", "\u8D77\u8DF3", "\u5C01\u5835", "\u5F39\u5F00"], [
    P(9, kickKeys(0, 1.1)),
    D(4, [K(0, 8, -0.7, "wall", -1), K(1.25, 8, -0.7, "wallJump", -1), K(1.55, 8, -0.7, "impact", -1), K(1.8, 8, -0.7, "stand", -1)]),
    D(5, [K(0, 8, 0.3, "wall", -1), K(1.25, 8, 0.3, "wallJump", -1), K(1.55, 8, 0.3, "headLand", -1)]),
    G([K(0, 14.8, -0.8, "keeperReady", -1)])
  ], [B(0, 1.1), B(1.1, 1.1), B(1.5, 6.9, -0.7, 2.1), B(1.9, 3.5, -1.2, 1), B(2.3, 1.3, -1.2)], { goal: !0, note: "\u4EBA\u5899\u63A5\u89E6\u7403 \xB7 \u7403\u7ACB\u5373\u5F39\u56DE" });
  function cornerReplay(id, title, far) {
    let hx = far ? 12 : 8.2, hy = far ? -0.8 : 0.1;
    author(id, title, "\u6269\u5C55\u52A8\u4F5C", "\u89D2\u7403\u98DE\u5411" + (far ? "\u8FDC\u70B9" : "\u8FD1\u70B9") + "\uFF0C\u653B\u5B88\u53CC\u65B9\u540C\u65F6\u8D77\u8DF3\u4E89\u9876\uFF0C\u8F6E\u6D41\u5C55\u793A\u653B\u95E8\u548C\u89E3\u56F4\u3002", ["\u5F00\u51FA", "\u8DD1\u4F4D", "\u4E89\u9876", "\u7ED3\u679C"], [], [], { goal: !0, variant: (c) => {
      let attack = c % 2 === 0, hitX = attack ? hx + 1.5714 : hx + 1.4286;
      return { goal: !0, note: (far ? "\u8FDC\u70B9" : "\u8FD1\u70B9") + "\u4E89\u9876 \xB7 " + (attack ? "\u653B\u65B9\u9876\u5411\u7403\u95E8" : "\u5B88\u65B9\u9876\u51FA\u89E3\u56F4"), scoredAt: attack ? 2.4 : void 0, actors: [P(7, kickKeys(0, 0.7, -1.1)), P(9, [K(0, hx - 3, hy, "run"), K(1.25, hx, hy, "headLoad"), K(1.4, hx, hy, "headHigh"), K(1.65, hx, hy, attack ? "headStrike" : "headLose"), K(1.95, hx, hy, "headLand")]), D(4, [K(0, hx + 4, hy - 0.7, "run", -1), K(1.25, hx + 3, hy - 0.7, "headLoad", -1), K(1.4, hx + 3, hy - 0.7, "headHigh", -1), K(1.65, hx + 3, hy - 0.7, attack ? "headLose" : "headStrike", -1), K(1.95, hx + 3, hy - 0.7, "headLand", -1)])], balls: [B(0, 1.1, -1.1), B(0.7, 1.1, -1.1), B(1.2, hx - 1, hy, 3.3), B(1.65, hitX, attack ? hy : hy - 0.7, 3.6214), B(2.4, attack ? 16.45 : 2, attack ? hy : -1.1, attack ? 0.8 : 0)] };
    } });
  }
  cornerReplay(68, "\u89D2\u7403\u8FD1\u70B9\u4E89\u9876", !1), cornerReplay(69, "\u89D2\u7403\u8FDC\u70B9\u4E89\u9876", !0), author(70, "\u754C\u5916\u7403", "\u6269\u5C55\u52A8\u4F5C", "\u7403\u4ECE\u5934\u540E\u65B9\u4E3E\u8D77\uFF0C\u8EAF\u5E72\u524D\u503E\u9001\u51FA\uFF1B\u961F\u53CB\u8FCE\u5411\u843D\u70B9\u63A5\u7403\u3002", ["\u4E3E\u7403", "\u540E\u5F15", "\u63B7\u51FA", "\u63A5\u7403"], [
    P(7, [K(0, 1, 0, "throwSet"), K(0.65, 1, 0, "throwSet"), K(1, 1, 0, "throwFollow"), K(1.3, 1.3, 0, "stand")]),
    P(8, readyKeys(11, -0.8, 1.9)),
    D(4, [K(0, 13, -1.2, "watch", -1), K(1.2, 13, -1.2, "run", -1), K(1.9, 12.5, -1.2, "defend", -1)])
  ], [B(0, 0.7, 0, 4.3), B(0.65, 0.2, 0, 4.3), B(1, 2.1, 0, 4.3), B(1.45, 6, -0.3, 3), B(1.9, 9.9, -0.8)], { heldBetween: [0, 1], note: "\u5934\u540E\u51C6\u5907 \xB7 \u8EAF\u5E72\u524D\u503E\u9001\u51FA" }), author(71, "\u7403\u95E8\u7403", "\u6269\u5C55\u52A8\u4F5C", "\u95E8\u5C06\u9000\u5F00\u51C6\u5907\uFF0C\u52A9\u8DD1\u8E22\u51FA\u9759\u6B62\u7403\uFF0C\u8FDC\u5904\u961F\u53CB\u8FCE\u7403\u3002", ["\u6446\u7403", "\u52A9\u8DD1", "\u8E22\u51FA", "\u63A5\u5E94"], [
    G(kickKeys(0, 1.1)),
    P(7, [K(0, 16, -0.7, "run", -1), K(2.3, 14, -0.7, "receiveReady", -1), K(2.5, 14, -0.7, "cushion", -1)]),
    D(8, [K(0, 10, 0.2, "watch", -1), K(1.6, 10, 0.2, "headLose", -1), K(2, 10, 0.2, "lookBack")])
  ], [B(0, 1.1), B(1.1, 1.1), B(1.65, 7, -0.2, 3.3), B(2.15, 11, -0.5, 2.3), B(2.5, 12.9, -0.7)], { note: "\u9759\u6B62\u7403\u5F00\u51FA \xB7 \u961F\u53CB\u8FCE\u5411\u843D\u70B9" }), author(72, "\u95E8\u5C06\u4F4E\u4F4D\u6251\u6551", "\u6269\u5C55\u52A8\u4F5C", "\u95E8\u5C06\u538B\u4F4E\u91CD\u5FC3\uFF0C\u6A2A\u5411\u6251\u5230\u4F4E\u7403\u4F4D\u7F6E\uFF0C\u843D\u5730\u540E\u62B1\u4F4F\u3002", ["\u51C6\u5907", "\u538B\u4F4E", "\u4F4E\u6251", "\u62B1\u4F4F"], [
    P(9, kickKeys(0, 0.9)),
    G([K(0, 14, 0, "keeperReady", -1), K(1.25, 14, -0.7, "kneel", -1), K(1.5, 14, -0.7, "dive", -1), K(1.75, 14, -0.7, "diveLand", -1), K(2.3, 14, -0.7, "rise", -1), K(2.7, 14, -0.7, "hold", -1)])
  ], [B(0, 1.1), B(0.9, 1.1), B(1.5, 12.8, -0.7, 0.15), B(1.8, 12.8, -0.7, 0.3), B(2.7, 13, -0.7, 1.5)], { goal: !0, heldBetween: [1.5, 4.4], note: "\u4F4E\u7403 \xB7 \u4E0B\u6C89\u6251\u6551 \xB7 \u843D\u5730\u62B1\u4F4F" }), author(73, "\u95E8\u5C06\u9AD8\u4F4D\u6251\u6551", "\u6269\u5C55\u52A8\u4F5C", "\u95E8\u5C06\u84C4\u529B\u8D77\u8DF3\uFF0C\u89E6\u53CA\u9AD8\u7403\u540E\u5C06\u7403\u62E8\u79BB\u7403\u95E8\u65B9\u5411\uFF0C\u518D\u843D\u5730\u6062\u590D\u3002", ["\u84C4\u529B", "\u8D77\u8DF3", "\u78B0\u7403", "\u843D\u5730"], [
    P(9, kickKeys(0, 0.9)),
    G([K(0, 14, 0, "keeperReady", -1), K(1.15, 14, 0, "headLoad", -1), K(1.35, 14, -0.4, "highCatch", -1), K(1.5, 14, -0.4, "punch", -1), K(1.8, 14, -0.4, "headLand", -1), K(2.1, 14, -0.4, "keeperReady", -1)])
  ], [B(0, 1.1), B(0.9, 1.1), B(1.5, 13, -0.4, 3.2), B(1.85, 10.5, -1.1, 2.6), B(2.4, 8.5, -1.1)], { goal: !0, note: "\u9AD8\u4F4D\u89E6\u7403 \xB7 \u7403\u79BB\u5F00\u7403\u95E8\u65B9\u5411" }), author(74, "\u95E8\u5C06\u53CC\u62F3\u51FB\u7403", "\u6269\u5C55\u52A8\u4F5C", "\u9AD8\u7403\u843D\u5411\u7981\u533A\uFF0C\u95E8\u5C06\u4E0E\u653B\u65B9\u8D77\u8DF3\uFF1B\u95E8\u5C06\u62A2\u5148\u5C06\u7403\u51FB\u5411\u8FDC\u5904\u3002", ["\u6765\u7403", "\u4E89\u9AD8", "\u51FB\u51FA", "\u843D\u5730"], [
    P(9, [K(0, 5, 0, "run"), K(1.1, 9, 0, "headLoad"), K(1.3, 9, 0, "headLose"), K(1.8, 9, 0, "headLand")]),
    G([K(0, 14, -0.9, "run", -1), K(1.1, 11, -0.7, "headLoad", -1), K(1.3, 11, -0.7, "highCatch", -1), K(1.5, 11, -0.7, "punch", -1), K(1.8, 11, -0.7, "headLand", -1), K(2.1, 11, -0.7, "keeperReady", -1)])
  ], [B(0, 1, 0, 3.5), B(1.5, 10.1, -0.7, 3.1), B(1.9, 5.5, -1, 2.5), B(2.4, 1.5, -1)], { goal: !0, note: "\u95E8\u5C06\u5148\u89E6\u7403 \xB7 \u51FB\u5411\u8FDC\u79BB\u7403\u95E8\u5904" }), author(75, "\u95E8\u5C06\u8131\u624B\u540E\u4E8C\u6B21\u62B1\u7403", "\u6269\u5C55\u52A8\u4F5C", "\u7B2C\u4E00\u6B21\u6251\u6551\u6CA1\u62B1\u7262\uFF0C\u7403\u77ED\u6682\u5F39\u5F00\uFF1B\u95E8\u5C06\u518D\u6B21\u524D\u6251\uFF0C\u8D76\u5728\u653B\u65B9\u524D\u62B1\u4F4F\u3002", ["\u6251\u6551", "\u8131\u624B", "\u518D\u6251", "\u62B1\u4F4F"], [
    P(9, kickKeys(0, 0.7)),
    P(8, [K(0, 7, -1, "watch"), K(1.3, 7, -1, "sprint"), K(2, 10.5, -0.7, "brake"), K(2.2, 10.5, -0.7, "watch")]),
    G([K(0, 14, 0, "keeperReady", -1), K(1.1, 14, 0, "dive", -1), K(1.4, 14, 0, "diveLand", -1), K(1.6, 13, 0, "scoop", -1), K(1.9, 12.5, 0, "diveLand", -1), K(2.3, 12.5, 0, "rise", -1), K(2.7, 12.5, 0, "hold", -1)])
  ], [B(0, 1.1), B(0.7, 1.1), B(1.3, 12.8, 0, 0.5), B(1.6, 10.8, 0, 0.2), B(1.9, 11.3, 0, 0.3), B(2.7, 11.5, 0, 1.5)], { goal: !0, heldBetween: [1.9, 4.4], note: "\u8131\u624B\u540E\u518D\u6B21\u524D\u6251 \xB7 \u653B\u65B9\u6CA1\u80FD\u5148\u5230" }), author(76, "\u5355\u5200\u95E8\u5C06\u5C01\u5835", "\u6269\u5C55\u52A8\u4F5C", "\u653B\u65B9\u5E26\u7403\u9760\u8FD1\uFF0C\u95E8\u5C06\u540C\u65F6\u51FA\u51FB\u538B\u4F4E\u8EAB\u4F53\uFF0C\u89E6\u7403\u540E\u5C06\u7403\u6321\u5411\u4E00\u4FA7\u3002", ["\u63A8\u8FDB", "\u51FA\u51FB", "\u5C01\u5835", "\u5F39\u5F00"], [
    P(9, [K(0, 1, 0, "sprint"), K(1.2, 8, 0, "shotSet"), K(1.4, 8, 0, "shotContact"), K(1.65, 8.4, 0, "brake"), K(2, 8.4, 0, "watch")]),
    G([K(0, 15, -0.2, "run", -1), K(1.15, 11, -0.2, "keeperReady", -1), K(1.4, 11, -0.2, "kneel", -1), K(1.6, 11, -0.2, "scoop", -1), K(2.1, 11, -0.2, "rise", -1)])
  ], [B(0, 2.1), B(1.2, 9.1), B(1.4, 9.1), B(1.55, 9.8, -0.2, 0.2), B(2.1, 6.5, -1.2, 0.4), B(2.6, 5, -1.2)], { goal: !0, note: "\u95E8\u5C06\u538B\u7F29\u7A7A\u95F4 \xB7 \u7403\u88AB\u6321\u5411\u65C1\u8FB9" }), author(77, "\u53CC\u4EBA\u5939\u62A2", "\u6269\u5C55\u52A8\u4F5C", "\u4E24\u540D\u9632\u5B88\u8005\u4ECE\u4E0D\u540C\u65B9\u5411\u5305\u5939\uFF0C\u8F6E\u6D41\u5C55\u793A\u593A\u7403\u548C\u6301\u7403\u8005\u4ECE\u7A7A\u9699\u9003\u51FA\u3002", ["\u9760\u8FD1", "\u5408\u56F4", "\u4E89\u7403", "\u5E26\u79BB"], [], [], { variant: (c) => {
    let win = c % 2 === 0;
    return { note: win ? "\u7EA2\u961F\u5939\u62A2\u6210\u529F \xB7 \u593A\u7403\u8005\u5E26\u79BB" : "\u84DD\u961F\u4ECE\u4E24\u4EBA\u95F4\u9699\u5E26\u51FA", actors: [P(10, [K(0, 7, 0, "shield"), K(1.25, 7, 0, win ? "absorb" : "turn"), K(1.55, 7, 0.3, win ? "brake" : "touch"), K(2.65, win ? 6.5 : 11.1, 0.3, "stand")]), D(4, [K(0, 13, -1, "run", -1), K(1.25, 9, -0.7, "challenge", -1), K(1.55, 9, -0.7, win ? "turn" : "beaten"), K(2.65, win ? 13.1 : 9, -0.7, "stand")]), D(5, [K(0, 2, 0.3, "run"), K(1.25, 5, 0.3, "challenge"), K(1.6, 5, 0.3, win ? "defend" : "beaten"), K(2.65, 5, 0.3, "watch")])], balls: [B(0, 8.1), B(1.25, 8.1), B(1.55, win ? 10.1 : 8.1, win ? -0.7 : 0.3), B(2.65, win ? 14.2 : 12.2, win ? -0.7 : 0.3)] };
  } }), author(78, "\u5012\u5730\u4E0E\u6062\u590D", "\u6269\u5C55\u52A8\u4F5C", "\u4E89\u62A2\u4E2D\u5931\u53BB\u5E73\u8861\uFF0C\u843D\u5730\u3001\u7F13\u51B2\uFF0C\u968F\u540E\u6491\u8D77\u8EAF\u5E72\u6062\u590D\u7AD9\u59FF\u3002", ["\u5931\u8861", "\u5012\u5730", "\u7F13\u51B2", "\u8D77\u8EAB"], [
    P(10, [K(0, 5, 0, "run"), K(0.8, 8, 0, "beaten"), K(1, 8, 0, "collideFall"), K(1.4, 8.5, 0, "roll"), K(1.8, 8.5, 0, "diveLand"), K(2.4, 8.5, 0, "rise"), K(2.8, 8.5, 0, "stand")]),
    D(4, [K(0, 11, -0.8, "run", -1), K(0.8, 9.5, -0.8, "charge", -1), K(1.2, 9.5, -0.8, "brake", -1), K(2, 9.5, -0.8, "watch", -1)])
  ], [B(0, 6.1), B(0.8, 9.1), B(1.7, 13, 0.3)], { note: "\u5931\u8861\u843D\u5730 \xB7 \u8D77\u8EAB\u540E\u6062\u590D\u89C2\u5BDF" }), author(79, "\u78B0\u649E\u72AF\u89C4\u540E\u53CD\u5E94", "\u6269\u5C55\u52A8\u4F5C", "\u53CC\u65B9\u78B0\u649E\u540E\u505C\u6B62\u7EE7\u7EED\u4E89\u7403\uFF1B\u4E00\u65B9\u5012\u5730\uFF0C\u53E6\u4E00\u65B9\u505C\u6B65\uFF0C\u9644\u8FD1\u961F\u53CB\u5173\u6CE8\u3002", ["\u63A5\u8FD1", "\u78B0\u649E", "\u505C\u7403", "\u6062\u590D"], [
    P(10, [K(0, 5, 0, "run"), K(0.9, 8, 0, "absorb"), K(1.1, 8, 0, "collideFall"), K(1.5, 8, 0, "diveLand"), K(2.3, 8, 0, "rise"), K(2.8, 8, 0, "stand")]),
    D(4, [K(0, 12, -0.7, "run", -1), K(0.9, 9.5, -0.7, "charge", -1), K(1.2, 9.5, -0.7, "stopSignal", -1), K(2.4, 9.5, -0.7, "acknowledge", -1)]),
    P(8, [K(0, 2, -1, "watch"), K(1.3, 2, -1, "run"), K(2.2, 5.5, -1, "stopSignal")])
  ], [B(0, 6.1), B(0.9, 9.1), B(1.4, 11.5, 0.3)], { note: "\u54E8\u505C\u793A\u610F \xB7 \u53CC\u65B9\u505C\u6B62\u7EE7\u7EED\u4E89\u7403" }), author(80, "\u8D8A\u4F4D\u505C\u6B65\u56DE\u4F4D", "\u6269\u5C55\u52A8\u4F5C", "\u8FDB\u653B\u8005\u63D0\u524D\u8DD1\u5230\u9632\u7EBF\u8EAB\u540E\uFF0C\u63A5\u5230\u54E8\u505C\u4FE1\u53F7\u540E\u51CF\u901F\uFF0C\u56DE\u5230\u9632\u7EBF\u524D\u3002", ["\u524D\u63D2", "\u54E8\u505C", "\u51CF\u901F", "\u56DE\u4F4D"], [
    P(9, [K(0, 8, 0, "sprint"), K(1.2, 15, 0, "brake"), K(1.5, 15, 0, "disappointed"), K(1.9, 15, 0, "run", -1), K(2.9, 8, 0, "stand")]),
    P(8, [K(0, 0), K(0.8, 0, 0, "passContact"), K(1, 0, 0, "passFollow"), K(1.5, 0.3, 0, "stopSignal")]),
    D(4, [K(0, 11, -1, "defend", -1), K(1.2, 11, -1, "stopSignal", -1), K(2.7, 11, -1, "stand", -1)])
  ], [B(0, 1.1), B(0.8, 1.1), B(1.3, 11.8), B(1.7, 12.5)], { note: "\u6269\u5C55\u573A\u666F \xB7 \u54E8\u505C\u540E\u4E0D\u7EE7\u7EED\u8FDB\u653B" });
  let PHASE_MARKS = { 21: [0.25, 0.8, 0.9, 1.6], 22: [0.25, 0.65, 1.5, 2.1], 26: [0.25, 1, 1.2, 1.6], 27: [0.25, 0.9, 1.4, 2.4], 28: [0.25, 0.75, 1.4, 1.8], 30: [0.25, 0.8, 1.1, 1.5], 31: [0.25, 0.6, 2, 2.3], 32: [0.25, 0.7, 1.8, 2.5], 33: [0.25, 1.2, 1.8, 2.2], 34: [0.25, 1.2, 2.2, 3.4], 35: [0.25, 1.2, 1.7, 2.8], 36: [0.25, 0.5, 0.7, 2.5], 37: [0.25, 1.5, 1.55, 2.2], 38: [0.25, 0.85, 1.15, 1.6], 39: [0.25, 0.8, 0.88, 2.1], 40: [0.25, 1.1, 1.4, 1.95], 41: [0.25, 0.8, 1.3, 1.42], 42: [0.25, 0.85, 1.15, 1.5], 43: [0.25, 1.2, 1.5, 1.7], 44: [0.25, 1.1, 1.4, 1.7], 45: [0.25, 0.7, 0.95, 2.2], 46: [0.25, 0.85, 0.95, 1.9], 47: [0.25, 0.9, 1.45, 2.05], 48: [0.25, 0.8, 1.4, 1.8], 49: [0.25, 0.8, 0.9, 1.65], 50: [0.25, 1.1, 1.7, 1.9], 51: [0.25, 1.1, 1.35, 2.4], 52: [0.25, 1.1, 1.3, 1.6], 53: [0.25, 0.8, 1.15, 1.8], 54: [0.25, 0.85, 1.4, 2.1], 55: [0.25, 0.65, 1, 1.25], 56: [0.25, 0.9, 1.2, 1.5], 57: [0.25, 0.85, 1.1, 2.4], 58: [0.25, 1.2, 1.75, 2.4], 59: [0.25, 0.8, 0.9, 1.9], 60: [0.25, 0.8, 1.1, 1.7], 61: [0.25, 1.1, 1.2, 1.75], 62: [0.25, 1.1, 1.2, 1.9], 63: [0.25, 1.1, 1.2, 1.95], 64: [0.25, 0.9, 1.2, 1.95], 65: [0.25, 0.75, 1.1, 1.8], 66: [0.25, 1.1, 1.2, 1.95], 67: [0.25, 1.25, 1.5, 1.6], 68: [0.25, 0.7, 1.65, 1.95], 69: [0.25, 0.7, 1.65, 1.95], 70: [0.25, 0.65, 1, 1.9], 71: [0.25, 0.75, 1.1, 2.5], 72: [0.25, 1.25, 1.5, 1.75], 73: [0.25, 1.35, 1.5, 1.8], 74: [0.25, 1.1, 1.5, 1.8], 75: [0.25, 1.3, 1.6, 1.9], 76: [0.25, 0.75, 1.4, 1.55], 77: [0.25, 1.25, 1.55, 1.8], 78: [0.25, 1, 1.4, 2.4], 79: [0.25, 0.9, 1.2, 2.3], 80: [0.25, 1.2, 1.5, 1.9] };
  for (let [id, marks] of Object.entries(PHASE_MARKS)) SPECS2["a" + id].marks = marks;
  return { SPECS: SPECS2, POSES: POSES2, sample: sample3 };
})(), { SPECS, POSES, sample } = legacy;

// src/game/config/pitch.default.js
var PITCH = Object.freeze({ columns: 21, rows: 13, width: 116.052631578947, height: 80.3636363636364 }), PITCH_COLS = PITCH.columns, PITCH_ROWS = PITCH.rows, PITCH_CW = PITCH.width / PITCH_COLS, PITCH_CH = PITCH.height / PITCH_ROWS;

// src/game/pitch-zones.js
function gridPenaltyBox(side) {
  if (side !== 0 && side !== 1) throw new RangeError("Invalid team side");
  let depth = 21, yMin = 40.1818181818182 - 340 / 18, yMax = 40.1818181818182 + 340 / 18;
  return { xMin: side === 0 ? 0 : 116.052631578947 - depth, xMax: side === 0 ? depth : 116.052631578947, yMin, yMax, widthCells: 5, depthCells: 3 };
}
function gridGoalArea(side) {
  if (side !== 0 && side !== 1) throw new RangeError("Invalid team side");
  return { xMin: side === 0 ? 0 : 109.052631578947, xMax: side === 0 ? 7 : 116.052631578947, yMin: 40.1818181818182 - 68 / 6, yMax: 40.1818181818182 + 68 / 6, widthCells: 3, depthCells: 1 };
}
function penaltySpot(side) {
  if (side !== 0 && side !== 1) throw new RangeError("Invalid team side");
  return { x: side === 0 ? 11 : 105.052631578947, y: 40.1818181818182 };
}

// src/animation-atomic/pitch-camera.js
var CAMERA_SCALE = 580 / (2 * 820 * 0.82), PITCH_TOP = 48, PITCH_BOTTOM = PITCH_TOP + 560 * CAMERA_SCALE;
function project(x, y) {
  let t = y / 68, half = (560 + t * 260) * 0.82;
  return { x: 320 + (x / 105 - 0.5) * 2 * half * CAMERA_SCALE, y: PITCH_TOP + t * (PITCH_BOTTOM - PITCH_TOP), s: 0.75 + t * 0.35 };
}
function poly(ctx, points, close = !0) {
  ctx.beginPath(), points.forEach((p3, i) => i ? ctx.lineTo(p3.x, p3.y) : ctx.moveTo(p3.x, p3.y)), close && ctx.closePath(), ctx.stroke();
}
function box(ctx, region) {
  poly(ctx, [project(region.xMin, region.yMin), project(region.xMax, region.yMin), project(region.xMax, region.yMax), project(region.xMin, region.yMax)]);
}
function goal(ctx, x) {
  let a = project(x, 30.34), b2 = project(x, 37.66), height = 2.44 * 22 * CAMERA_SCALE;
  ctx.beginPath(), ctx.moveTo(a.x, a.y), ctx.lineTo(a.x, a.y - height * a.s), ctx.lineTo(b2.x, b2.y - height * b2.s), ctx.lineTo(b2.x, b2.y), ctx.stroke();
}
function drawProjectedPitch(ctx) {
  let background = ctx.createLinearGradient(0, 0, 0, 340);
  background.addColorStop(0, "#0b1a31"), background.addColorStop(0.55, "#0c2b31"), background.addColorStop(1, "#062227"), ctx.fillStyle = background, ctx.fillRect(0, 0, 640, 340);
  for (let i = 0; i < 12; i++) {
    let x0 = 105 * i / 12, x1 = 105 * (i + 1) / 12, points = [project(x0, 0), project(x1, 0), project(x1, 68), project(x0, 68)];
    ctx.fillStyle = i % 2 ? "#2f7d32" : "#378c3a", ctx.beginPath(), points.forEach((p3, j) => j ? ctx.lineTo(p3.x, p3.y) : ctx.moveTo(p3.x, p3.y)), ctx.closePath(), ctx.fill();
  }
  ctx.strokeStyle = "rgba(255,255,255,.84)", ctx.lineWidth = 1.3, poly(ctx, [project(0, 0), project(105, 0), project(105, 68), project(0, 68)]), poly(ctx, [project(52.5, 0), project(52.5, 68)], !1);
  for (let side of [0, 1]) {
    box(ctx, gridPenaltyBox(side)), box(ctx, gridGoalArea(side));
    let spot = penaltySpot(side), p3 = project(spot.x, spot.y);
    ctx.fillStyle = "#fff", ctx.beginPath(), ctx.ellipse(p3.x, p3.y, 1.4 * p3.s, 1 * p3.s, 0, 0, Math.PI * 2), ctx.fill();
  }
  let circle = [];
  for (let i = 0; i <= 36; i++) {
    let a = i / 36 * Math.PI * 2;
    circle.push(project(52.5 + Math.cos(a) * 9.15, 34 + Math.sin(a) * 9.15));
  }
  poly(ctx, circle), ctx.strokeStyle = "rgba(239,248,255,.23)", ctx.lineWidth = 0.65;
  for (let col = 1; col < 19; col++) poly(ctx, [project(col * 105 / 19, 0), project(col * 105 / 19, 68)], !1);
  for (let row = 1; row < 11; row++) poly(ctx, [project(0, row * 68 / 11), project(105, row * 68 / 11)], !1);
  ctx.strokeStyle = "#fff", ctx.lineWidth = 1.7, goal(ctx, 0), goal(ctx, 105);
}

// src/animation-atomic/player-figure.js
var FIGURE_RADIUS = 14 * CAMERA_SCALE, HEAD_RADIUS = 1.5, TORSO_WIDTH = 1.5, TORSO_HEIGHT = 2.04, HEAD_GAP = 0.92, NUMBER_SCALE = 1.1, head = typeof Image > "u" ? null : new Image();
head && (head.src = new URL("../animation-atomic-v471/player-head.png", document.baseURI).href);
function drawHead(ctx, x, y, r, angle = 0, mirror = !1, faceScale = 1, angleFactor = 0.45) {
  ctx.save(), ctx.translate(x, y), ctx.rotate(angle * angleFactor), ctx.scale(mirror ? -faceScale : faceScale, 1);
  let size = 2 * HEAD_RADIUS * r;
  head?.complete && head.naturalWidth ? ctx.drawImage(head, -size / 2, -size / 2, size, size) : (ctx.fillStyle = "#f1c9a5", ctx.beginPath(), ctx.arc(0, 0, HEAD_RADIUS * r, 0, Math.PI * 2), ctx.fill()), ctx.restore();
}
function drawTorsoAndHead(ctx, { pivot, r = FIGURE_RADIUS, lean = 0, shiftX = 0, headShiftX = 0, color = "#1e6fff", num = "9", mirror = !1, width = TORSO_WIDTH, faceScale = 1, bodyFacing = null, headAngleFactor = 0.45, keeperHands = null, keeperMotion = null }) {
  let theta = lean * Math.PI / 180, torsoHeight = TORSO_HEIGHT * r;
  if (keeperHands) {
    let shoulderY = pivot.y - torsoHeight * 0.78, shoulderX = pivot.x + shiftX, positions = { open: [[-1.95, -0.55], [1.95, -0.55]], save: [[-2, 0.35], [-1.2, -0.55]], punch: [[-3, -1.6], [1.45, -0.3]] }[keeperHands] || [[-1.95, -0.55], [1.95, -0.55]];
    ctx.save(), ctx.lineCap = "round", ctx.lineJoin = "round", ctx.strokeStyle = color, ctx.lineWidth = r * 0.43;
    for (let i = 0; i < 2; i++) {
      let sign = i ? 1 : -1, [dx, dy] = positions[i], rest = { x: shoulderX + dx * r, y: shoulderY + dy * r }, contact = keeperMotion?.target, active = contact && (keeperHands === "save" || keeperHands === "punch" && i === 0), aim = keeperHands === "save" ? { x: contact?.x + (i ? -0.22 : 0.22) * r, y: contact?.y + (i ? -0.15 : 0.15) * r } : contact, u = active ? Math.max(0, Math.min(1, keeperMotion.reach)) : 0, hand = { x: rest.x + (active ? aim.x - rest.x : 0) * u, y: rest.y + (active ? aim.y - rest.y : 0) * u }, elbow = { x: shoulderX + (hand.x - shoulderX) * 0.56 + sign * r * 0.3, y: shoulderY + (hand.y - shoulderY) * 0.56 - r * 0.22 };
      ctx.beginPath(), ctx.moveTo(shoulderX + sign * r * 0.57, shoulderY), ctx.lineTo(elbow.x, elbow.y), ctx.lineTo(hand.x, hand.y), ctx.stroke(), ctx.fillStyle = "#f5d5b4", ctx.beginPath(), ctx.arc(hand.x, hand.y, r * 0.23, 0, Math.PI * 2), ctx.fill();
    }
    ctx.restore();
  }
  ctx.save(), ctx.translate(pivot.x + shiftX, pivot.y), ctx.rotate(theta), ctx.fillStyle = color, ctx.fillRect(-width * r / 2, -torsoHeight, width * r, torsoHeight);
  let body = Number.isFinite(bodyFacing) && Math.abs(bodyFacing) > 0.08 ? Math.sign(bodyFacing) : mirror ? -1 : 1;
  ctx.fillStyle = "rgba(0,0,0,.16)", ctx.fillRect(body < 0 ? -width * r / 2 : width * r / 2 - width * r * 0.16, -torsoHeight, width * r * 0.16, torsoHeight), ctx.fillStyle = "#fff", ctx.textAlign = "center", ctx.font = `bold ${NUMBER_SCALE * r}px system-ui`, ctx.fillText(String(num), 0, -0.73 * r), ctx.restore();
  let offset = (TORSO_HEIGHT + HEAD_GAP * HEAD_RADIUS) * r;
  drawHead(ctx, pivot.x + shiftX + Math.sin(theta) * offset + headShiftX + body * r * 0.18, pivot.y - Math.cos(theta) * offset, r, theta, body < 0, faceScale, headAngleFactor);
}

// src/animation-atomic/legacy-basic.js
var map = { carry: "carry", run: "run", pass: "pass", receive: "receive", shoot: "shoot", feint: "dodge" }, starts = { carry: 38.5, run: 38.5, pass: 27, receive: 27, shoot: 77, feint: 38.5 }, limit = (x, a = 0, b2 = 1) => Math.max(a, Math.min(b2, x)), smooth3 = (x) => (x = limit(x), x * x * (3 - 2 * x)), blend2 = (a, b2, q) => a + (b2 - a) * smooth3(q), reviewDurations = { carry: 2.2, run: 2.16, pass: 2.25, receive: 2.7, shoot: 2.04, feint: 3.04 };
function legacyDuration(action) {
  return action === "press" ? 1.25 : action === "tackle" ? 0.96 : reviewDurations[action] || SPECS[map[action]]?.cycle;
}
function contactFrame(action, time, outcome = "kept") {
  let t = Math.min(time, 0.6), contact = 0.28, buffer = contact, retained = action === "press", origins = [{ x: 1.55, y: 0 }, { x: -7, y: 0 }], anchors = [{ x: 1.55, y: 0 }, { x: -1.55, y: 0 }], ends = [retained ? { x: 7, y: 0 } : origins[0], retained ? origins[1] : { x: 7, y: 0 }], winner = retained ? 0 : 1, actors = [], point3 = (a, b2, q) => ({ x: blend2(a.x, b2.x, q), y: blend2(a.y, b2.y, q) });
  for (let i = 0; i < 2; i++) {
    let root = t < contact ? point3(origins[i], anchors[i], t / contact) : point3(anchors[i], ends[i], (t - contact) / (0.6 - contact));
    actors.push({ x: 54 + root.x, y: 34 + root.y, pose: t < contact ? "runLow" : i === winner ? t < contact + 0.09 ? "touch" : t < 0.6 ? "sprintLow" : "collect" : t < 0.6 ? "brake" : "stand", dir: i === 0 ? -1 : 1, num: i === 0 ? "9" : "4", color: i === 0 ? "#1e6fff" : "#e53935" });
  }
  let ball = t < contact ? { x: 54, y: 34, z: 0 } : { x: 54 + 7 * (1 - (1 - limit((t - contact) / (0.6 - contact))) ** 2), y: 34, z: 0 };
  if (action === "tackle" && outcome !== "kept") {
    let u = limit((t - contact) / (0.6 - contact));
    actors[0].x = 55.55 + (outcome === "miss" ? 6 : 0.45) * blend2(0, 1, u), actors[0].pose = t < contact ? "runLow" : outcome === "miss" ? "sprintLow" : "brake", actors[1].x = 52.45 - 1.1 * blend2(0, 1, u), actors[1].pose = t < contact ? "runLow" : outcome === "loose" ? "brake" : "whiff", ball = t < contact ? { x: 54, y: 34, z: 0 } : outcome === "loose" ? { x: 54 - 5 * u, y: 34 - 4 * u, z: 0 } : { x: 54 + 7 * u, y: 34, z: 0 };
    let blue = outcome === "miss" ? turn(time, -1, 1, 0.28, 0.62) : -1, red = outcome === "loose" ? turn(time, 1, -1, 0.29, 0.62) : 1;
    actors[0].pose = face(POSES[actors[0].pose] || POSES.stand, blue), actors[1].pose = face(POSES[actors[1].pose] || POSES.stand, red);
  }
  return { actors, ball, label: t < contact ? "\u5FEB\u901F\u9760\u8FD1 \xB7 \u7403\u4ECD\u5728\u539F\u4F4D" : retained ? "\u903C\u62A2\u672A\u593A\u7403 \xB7 \u63A7\u7403\u4EBA\u5E26\u79BB" : outcome === "loose" ? "\u62A2\u65AD\u6345\u7403 \xB7 \u7403\u5F39\u5230\u7A7A\u683C" : outcome === "miss" ? "\u4E3B\u52A8\u62A2\u65AD\u5931\u8D25 \xB7 \u539F\u4EBA\u5E26\u79BB" : "\u62A2\u65AD\u6210\u529F \xB7 \u593A\u7403\u8005\u5E26\u79BB", legacy: !0 };
}
function sampleLegacyBasic(action, time, outcome = "kept") {
  if (action === "press") return samplePressScene(time);
  if (action === "tackle") return contactFrame(action, time, outcome);
  let source = map[action], f3 = sample(source, time), start = starts[action], actors = f3.actors.map((a) => ({ x: start + a.x * 1.7027, y: 34 + (a.y || 0) * 1.7, pose: a.pose, dir: a.dir || 1, num: a.num, color: a.color })), ball = f3.ball === void 0 ? null : { x: start + f3.ball * 1.7027, y: 34 + (f3.ballY || 0) * 1.7, z: f3.ballHeight || 0 }, kickCue = null;
  if (action === "carry" && ball && time > 0.48 && time < 1.84) {
    let touch = (time - 0.48) / 1.36 * 3, between2 = touch - Math.floor(touch);
    ball.x += 0.48 * Math.sin(Math.PI * between2);
  }
  if (action === "receive" && actors[0]) {
    let a = actors[0], u = limit((time - 1.62) / 0.42), arc = Math.sin(Math.PI * u), body = turn(time, -1, 1, 1.65, 2.12), head2 = turn(time, -1, 1, 1.61, 2.07);
    a.x += 0.55 * arc, a.y += 0.72 * arc, ball && time >= 1.62 && time <= 2.04 && (ball.y += 0.4 * arc), a.pose = face(typeof a.pose == "object" ? a.pose : POSES[a.pose] || POSES.stand, body, head2);
  }
  if (action === "pass") {
    let sender = actors[0], receiver = actors[1];
    sender.pose = sampleKickMotion(time, { contact: 0.9, end: 1.65, kind: "pass" });
    let releaseX = sender.x + 0.9, receiveX = receiver.x - 0.9;
    if (time < 0.9 ? ball = { x: releaseX, y: 34, z: 0 } : time < 1.7 ? ball = { x: releaseX + (receiveX - releaseX) * limit((time - 0.9) / 0.8), y: 34, z: 0 } : ball = { x: blend2(receiveX, receiver.x - 0.5, (time - 1.7) / 0.22), y: 34, z: 0 }, kickCue = sampleKickCue(time, { contact: 0.9, point: { x: releaseX, y: 34, z: 0 } }), outcome === "intercepted") {
      let u = limit((time - 0.9) / 0.4);
      actors.push({ x: releaseX + (receiveX - releaseX) * 0.5, y: 34, pose: time < 1.3 ? "receiveReady" : time < 1.5 ? "intercept" : "collect", dir: -1, num: "4", color: "#e53935" }), ball = time < 0.9 ? { x: releaseX, y: 34, z: 0 } : time < 1.3 ? { x: releaseX + (receiveX - releaseX) * 0.5 * u, y: 34, z: 0 } : { x: releaseX + (receiveX - releaseX) * 0.5 - 2.5 * smooth3((time - 1.3) / 0.5), y: 34 + 3 * smooth3((time - 1.3) / 0.5), z: 0 };
    } else if (outcome === "misplaced" && time >= 0.9) {
      let u = limit((time - 0.9) / 0.8);
      ball = { x: releaseX + (receiveX - releaseX) * u, y: 34 + 5 * u, z: 0 };
    }
  }
  if (action === "shoot") {
    actors[0].pose = sampleKickMotion(time, { contact: 1, end: 1.73, kind: "shoot" });
    let kickPoint = start + 0.9, arrival = 1.49, u = limit((time - 1) / 0.49), endX = start + 15.9 * 1.7027;
    if (ball = time < 1 ? { x: kickPoint, y: 34, z: 0 } : time < arrival ? { x: kickPoint + (endX - kickPoint) * u, y: outcome === "wide" ? 34 - 17 * u : 34, z: 0.8 * Math.sin(u * Math.PI) } : outcome === "wide" ? { x: endX, y: 17, z: 0 } : { x: 104.07 + 1.35 * smooth3((time - arrival) / 0.18), y: 34, z: 0 }, kickCue = sampleKickCue(time, { contact: 1, point: { x: kickPoint, y: 34, z: 0 }, kind: "shoot" }), outcome === "high") {
      let u2 = limit((time - 1) / 0.49);
      ball = time < 1 ? { x: kickPoint, y: 34, z: 0 } : { x: kickPoint + (endX - kickPoint) * u2, y: 34, z: 4.6 * u2 };
    } else if (outcome === "saved") {
      let u2 = limit((time - 1) / 0.49);
      actors.push({ x: 100, y: 34, pose: { ...POSES.keeperReady, faceX: -1 }, dir: -1, num: "1", color: "#f5c518", keeperHands: time < 1.2 ? "open" : "save" }), ball = time < 1 ? { x: kickPoint, y: 34, z: 0 } : time < 1.49 ? { x: kickPoint + (98.8 - kickPoint) * u2, y: 34, z: 0.8 * u2 } : { x: 98.8, y: 34, z: 0.8 };
    } else if (outcome === "blocked") {
      let u2 = limit((time - 1) / 0.28);
      actors.push({ x: 90, y: 34, pose: time < 1.28 ? "block" : "impact", dir: -1, num: "4", color: "#e53935" }), ball = time < 1 ? { x: kickPoint, y: 34, z: 0 } : time < 1.28 ? { x: kickPoint + (90 - kickPoint) * u2, y: 34, z: 0.5 * u2 } : { x: 90 - 6 * limit((time - 1.28) / 0.36), y: 34 + 4 * limit((time - 1.28) / 0.36), z: 0.5 };
    }
  }
  return { actors, ball, kickCue, label: action === "run" ? "\u65E0\u7403\u8DD1\u52A8" : action === "shoot" ? { wide: "\u9884\u7F6E\u7ED3\u679C\uFF1A\u5C04\u504F", high: "\u9884\u7F6E\u7ED3\u679C\uFF1A\u6253\u9AD8", saved: "\u9884\u7F6E\u7ED3\u679C\uFF1A\u95E8\u5C06\u6251\u6551", blocked: "\u9884\u7F6E\u7ED3\u679C\uFF1A\u5916\u573A\u7403\u5458\u5C01\u5835", goal: "\u9884\u7F6E\u7ED3\u679C\uFF1A\u8FDB\u7403" }[outcome] || "\u9884\u7F6E\u5C04\u95E8\u7ED3\u679C" : action === "pass" ? { intercepted: "\u4F20\u7403\u88AB\u5BF9\u624B\u62E6\u622A", misplaced: "\u4F20\u7403\u504F\u79BB\u9884\u5B9A\u843D\u70B9", kept: "\u5730\u9762\u4F20\u7403\u5230\u4F4D" }[outcome] || "\u9884\u7F6E\u4F20\u7403\u7ED3\u679C" : f3.note || "\u9884\u7F6E\u6BD4\u8D5B\u7ED3\u679C \xB7 \u52A8\u753B\u53EA\u8D1F\u8D23\u6F14\u51FA", legacy: !0 };
}
function drawLegacyFigure(ctx, x, y, r = FIGURE_RADIUS, poseName, dir, num, color, faceScale = 1, keeperHands = null) {
  let p3 = typeof poseName == "object" ? poseName : POSES[poseName] || POSES.stand, d = dir || 1, body = Number.isFinite(p3.bodyFaceX) ? p3.bodyFaceX : d;
  ctx.fillStyle = "#072a2488", ctx.beginPath(), ctx.ellipse(x, y, r * 1.15, r * 0.39, 0, 0, Math.PI * 2), ctx.fill(), drawTorsoAndHead(ctx, { pivot: { x, y: y - r * 0.75 - r * (p3.shiftY || 0) }, r, lean: body * (p3.lean || 0), shiftX: body * r * (p3.shiftX || 0), headShiftX: d * r * (p3.headX || 0) * 0.12, color: color || "#1e6fff", num: num || "9", mirror: body < 0, width: 1.5 * (p3.width ?? 1), bodyFacing: body, faceScale, headAngleFactor: p3.kick ? 0.12 : 0.45, keeperHands });
}

// src/animation-atomic/direction-variants.js
var FULL = [["E", "\u2192 \u53F3"], ["SE", "\u2198 \u53F3\u4E0B"], ["S", "\u2193 \u4E0B"], ["SW", "\u2199 \u5DE6\u4E0B"], ["W", "\u2190 \u5DE6"], ["NW", "\u2196 \u5DE6\u4E0A"], ["N", "\u2191 \u4E0A"], ["NE", "\u2197 \u53F3\u4E0A"]], GOAL = [["straight", "\u2192 \u6B63\u9762"], ["top", "\u2198 \u4E0A\u4FA7\u659C\u5C04"], ["bottom", "\u2197 \u4E0B\u4FA7\u659C\u5C04"]], CROSS = [["lower", "\u2197 \u4E0B\u4FA7\u4F20\u4E2D"], ["upper", "\u2198 \u4E0A\u4FA7\u4F20\u4E2D"]], angles = { E: 0, SE: Math.PI / 4, S: Math.PI / 2, SW: 3 * Math.PI / 4, W: Math.PI, NW: -3 * Math.PI / 4, N: -Math.PI / 2, NE: -Math.PI / 4 }, fieldActions = /* @__PURE__ */ new Set(["carry", "run", "pass", "receive", "press", "tackle", "feint", "rainbow", "loftPass", "clearance", "intercept", "looseBall", "aerialReceive", "slide", "turn", "leadReceive", "poke", "splitDribble", "jumpSlide"]), goalActions = /* @__PURE__ */ new Set(["shoot", "block", "header", "volley", "keeperHands"]), centers = { carry: [45, 34], run: [45, 34], pass: [40, 34], receive: [40, 34], press: [54, 34], tackle: [54, 34], feint: [56, 34], rainbow: [64, 34], loftPass: [56, 34], clearance: [52.5, 34], intercept: [55, 34], looseBall: [54, 34], aerialReceive: [62, 34], slide: [56, 34], turn: [55, 34], leadReceive: [55, 34], poke: [55, 34], splitDribble: [64, 34], jumpSlide: [61, 34], oneTouch: [55, 34] }, goalAnchors = { shoot: 77, block: 76, header: 78.6, volley: 80, keeperHands: 76, oneTouch: 55 }, clamp8 = (x) => Math.max(-1, Math.min(1, x)), norm = (v) => {
  let n = Math.hypot(v?.x || 0, v?.y || 0) || 1;
  return { x: (v?.x || 0) / n, y: (v?.y || 0) / n };
};
function directionChoices(action, outcome) {
  return action === "oneTouch" ? outcome === "shot" ? GOAL : FULL : action === "cross" ? CROSS : goalActions.has(action) ? GOAL : (fieldActions.has(action), FULL);
}
function applyDirectionVariant(source, action, outcome, key) {
  let options = directionChoices(action, outcome);
  options.some(([id]) => id === key) || (key = options[0][0]);
  let kind = action === "cross" ? "cross" : goalActions.has(action) || action === "oneTouch" && outcome === "shot" ? "goal" : "field";
  if (kind === "field" && key === "E" || kind === "goal" && key === "straight" || kind === "cross" && key === "lower") return source;
  let angle = kind === "field" ? angles[key] : kind === "goal" ? Math.atan2(key === "top" ? 12 : -12, 105 - (goalAnchors[action] || 77)) : 0, cos = Math.cos(angle), sin = Math.sin(angle), center = centers[action] || [55, 34], origin = goalAnchors[action] || 77, offset = key === "top" ? -12 : 12, vector = (v) => {
    let n = norm(v);
    return kind === "cross" ? { x: n.x, y: -n.y } : { x: n.x * cos - n.y * sin, y: n.x * sin + n.y * cos };
  }, point3 = (p3) => {
    if (!p3) return p3;
    if (kind === "cross") return { ...p3, y: 68 - p3.y };
    if (kind === "goal") return { ...p3, y: p3.y + offset * (105 - p3.x) / (105 - origin) };
    let x = p3.x - center[0], y = p3.y - center[1];
    return { ...p3, x: center[0] + x * cos - y * sin, y: center[1] + x * sin + y * cos };
  }, pose2 = (raw, fallback) => {
    let p3 = typeof raw == "string" ? POSES[raw] || POSES.stand : raw || {}, base2 = Number.isFinite(p3.bodyFaceX) ? { x: p3.bodyFaceX, y: Math.sign(p3.bodyFaceY || 1) * Math.sqrt(Math.max(0, 1 - p3.bodyFaceX * p3.bodyFaceX)) } : norm(fallback), look = Number.isFinite(p3.faceX) ? { x: p3.faceX, y: Math.sign(p3.headFaceY ?? p3.bodyFaceY ?? 1) * Math.sqrt(Math.max(0, 1 - p3.faceX * p3.faceX)) } : base2, body = vector(base2), head2 = vector(look);
    return { ...p3, bodyFaceX: clamp8(body.x), bodyFaceY: body.y, faceX: clamp8(head2.x), headFaceY: head2.y };
  }, s = { ...source };
  if (s.legacy)
    s.actors = s.actors.map((a) => ({ ...a, ...point3(a), pose: pose2(a.pose, { x: a.dir || 1, y: 0 }) }));
  else {
    s.actor && (s.actor = point3(s.actor)), s.defender && (s.defender = point3(s.defender));
    let actorDirection = s.target || { x: 1, y: 0 }, defenderDirection = s.defenderDirection || { x: -1, y: 0 };
    s.actorPose && (s.actorPose = pose2(s.actorPose, actorDirection)), s.defenderPose && (s.defenderPose = pose2(s.defenderPose, defenderDirection)), s.target && (s.target = vector(s.target)), s.defenderDirection && (s.defenderDirection = vector(s.defenderDirection)), s.extras && (s.extras = s.extras.map((a) => ({ ...a, point: point3(a.point), pose: pose2(a.pose, a.direction || { x: 1, y: 0 }), direction: vector(a.direction || { x: 1, y: 0 }) })));
  }
  return s.ball && (s.ball = point3(s.ball)), s.kickCue && (s.kickCue = { ...s.kickCue, point: point3(s.kickCue.point) }), s.slideTrail && (s.slideTrail = { ...s.slideTrail, point: point3(s.slideTrail.point), direction: vector({ x: 1, y: 0 }) }), s.keeperMotion?.target && (s.keeperMotion = { ...s.keeperMotion, target: point3(s.keeperMotion.target) }), s;
}

// src/animation-atomic/rainbow-scene.js
var clamp9 = (x) => Math.max(0, Math.min(1, x)), ease5 = (x) => (x = clamp9(x), x * x * (3 - 2 * x)), mix2 = (a, b2, t) => a + (b2 - a) * t, point2 = (a, b2, t) => ({ x: mix2(a.x, b2.x, t), y: mix2(a.y, b2.y, t) }), around = (a, control, b2, t) => ({
  x: (1 - t) ** 2 * a.x + 2 * (1 - t) * t * control.x + t * t * b2.x,
  y: (1 - t) ** 2 * a.y + 2 * (1 - t) * t * control.y + t * t * b2.y
}), stand = () => sampleFootballPose("mark_run", 0, { moving: !1 });
function sampleRainbowScene(seconds, duration, outcome = "kept") {
  let q = clamp9(seconds / duration), success = outcome !== "lost", origin = { x: 55, y: 34 }, sidestep = { x: 61.5, y: 35.2 }, landing = { x: 73, y: 34 }, defender = { x: 64, y: 34 }, actor = origin, ball = { x: 54.5, y: 34, z: 0 }, ballOwner = "actor", defenderPose = stand(), label = "\u8FDB\u653B\u65B9\u6311\u7403";
  if (q < 0.19) {
    let u = ease5(q / 0.19);
    ball = { x: u < 0.5 ? mix2(55, 54.2, ease5(u * 2)) : mix2(54.2, 55, ease5((u - 0.5) * 2)), y: 34, z: mix2(0, 0.6, u) };
  } else if (q < 0.49) {
    let u = clamp9((q - 0.19) / 0.3);
    actor = around(origin, { x: 56.5, y: 35.8 }, sidestep, ease5(u)), ball = { x: mix2(55, 64, ease5(u)), y: 34, z: 0.6 + 3.2 * Math.sin(u * Math.PI / 2) }, ballOwner = "flight", label = "\u9AD8\u7403\u98DE\u8FC7\u9632\u5B88\u8005";
  } else if (success && q < 0.81) {
    let u = clamp9((q - 0.49) / 0.32);
    actor = around(sidestep, { x: 67.8, y: 35.6 }, { x: 72.4, y: 34.8 }, ease5(u)), ball = { x: mix2(64, landing.x, ease5(u)), y: 34, z: 3.8 * Math.cos(u * Math.PI / 2) }, ballOwner = "flight", label = "\u7403\u548C\u8FDB\u653B\u8005\u4ECE\u9632\u5B88\u8005\u4E24\u4FA7\u901A\u8FC7";
  } else if (success) {
    let u = ease5((q - 0.81) / 0.19);
    actor = point2({ x: 72.4, y: 34.8 }, { x: 75, y: 34 }, u), ball = { x: mix2(73, 75.8, u), y: 34, z: 0 }, label = "\u8FDB\u653B\u65B9\u89E6\u7403\u6536\u4E0B\uFF0C\u843D\u5730\u540E\u7EE7\u7EED\u5E26\u7403";
  } else if (q < 0.67) {
    let u = clamp9((q - 0.49) / 0.18);
    actor = around(sidestep, { x: 64.7, y: 35.5 }, { x: 67, y: 35.2 }, ease5(u)), ball = { x: 64, y: 34, z: mix2(3.8, 3.35, ease5(u)) }, defenderPose = sampleFootballPose("header_defend", u), ballOwner = "defender", label = "\u9632\u5B88\u8005\u539F\u5730\u8D77\u8DF3\u5934\u7403\u89E3\u56F4";
  } else {
    let u = clamp9((q - 0.67) / 0.33);
    actor = point2({ x: 67, y: 35.2 }, { x: 68, y: 35.2 }, ease5(u)), ball = { x: mix2(64, 36.4, ease5(u)), y: 34, z: 3.35 * (1 - u) + 0.4 * u + 1.3 * Math.sin(Math.PI * u) }, ballOwner = "flight", label = "\u89E3\u56F4\u7403\u98DE\u5411\u8FDB\u653B\u65B9\u8EAB\u540E";
  }
  return {
    actor,
    defender,
    ball,
    ballOwner,
    label,
    defenderPose,
    actorPose: sampleActionPose("rainbow", seconds, { duration, contactAt: duration * 0.19, outcome }),
    target: { x: 1, y: 0.15 }
  };
}

// src/animation-atomic/grid-endpoints.js
var PITCH2 = { width: 105, height: 68, columns: 19, rows: 11 }, smooth4 = (x) => (x = Math.max(0, Math.min(1, x)), x * x * (3 - 2 * x)), cell = (col, row) => ({ x: (col + 0.5) * PITCH2.width / PITCH2.columns, y: (row + 0.5) * PITCH2.height / PITCH2.rows }), candidates = (p3) => {
  let options = [];
  for (let row = 0; row < PITCH2.rows; row++) for (let col = 0; col < PITCH2.columns; col++) {
    let point3 = cell(col, row);
    options.push({ key: `${col},${row}`, point: point3, distance: (p3.x - point3.x) ** 2 + (p3.y - point3.y) ** 2 });
  }
  return options.sort((a, b2) => a.distance - b2.distance);
}, people = (s) => s.legacy ? (s.actors || []).map((p3, i) => [`actor${i}`, p3]) : [["actor", s.actor], ["defender", s.defender], ...(s.extras || []).map((p3, i) => [`extra${i}`, p3.point])].filter(([, p3]) => p3), controlledRole = (s, action, outcome, endpoint) => s.legacy ? action === "carry" || action === "receive" || action === "press" ? "actor0" : action === "pass" ? endpoint === "start" ? "actor0" : outcome === "kept" ? "actor1" : outcome === "intercepted" ? "actor2" : null : action === "shoot" ? endpoint === "start" ? "actor0" : outcome === "saved" ? "actor1" : null : action === "tackle" ? endpoint === "start" ? "actor0" : outcome === "kept" ? "actor1" : outcome === "miss" ? "actor0" : null : endpoint === "start" || outcome === "kept" ? "actor0" : null : { actor: "actor", defender: "defender", receiver: "extra0" }[s.ballOwner] || null, looseEndpoint = (s, action, outcome, endpoint) => s.ballOwner === "loose" || s.legacy && (action === "tackle" && outcome === "loose" && endpoint === "end" || action === "pass" && outcome === "misplaced" && endpoint === "end"), add = (p3, d) => p3 && { ...p3, x: p3.x + d.x, y: p3.y + d.y }, interpolate = (a, b2, q) => ({ x: a.x + (b2.x - a.x) * smooth4(q), y: a.y + (b2.y - a.y) * smooth4(q) }), zero = { x: 0, y: 0 };
function endpointPlan(s, action, outcome, endpoint) {
  let used = /* @__PURE__ */ new Set(), deltas = {};
  for (let [id, p3] of people(s)) {
    let selected = candidates(p3).find((item) => !used.has(item.key));
    used.add(selected.key), deltas[id] = { x: selected.point.x - p3.x, y: selected.point.y - p3.y };
  }
  let ball = zero;
  if (s.ball) {
    let owner = controlledRole(s, action, outcome, endpoint);
    if (owner && deltas[owner]) ball = deltas[owner];
    else if (looseEndpoint(s, action, outcome, endpoint)) {
      let selected = candidates(s.ball).find((item) => !used.has(item.key));
      ball = { x: selected.point.x - s.ball.x, y: selected.point.y - s.ball.y };
    }
  }
  return { people: deltas, ball };
}
function createGridEndpointPlan(sampler, action, outcome) {
  let start = endpointPlan(sampler(0), action, outcome, "start"), end = endpointPlan(sampler(1), action, outcome, "end");
  return { start, end };
}
function anchorGridEndpoints(sample3, plan, q) {
  let s = { ...sample3 }, correction = (id) => interpolate(plan.start.people[id] || plan.end.people[id] || zero, plan.end.people[id] || plan.start.people[id] || zero, q), ballCorrection = interpolate(plan.start.ball, plan.end.ball, q);
  return s.legacy ? s.actors = (s.actors || []).map((a, i) => add(a, correction(`actor${i}`))) : (s.actor && (s.actor = add(s.actor, correction("actor"))), s.defender && (s.defender = add(s.defender, correction("defender"))), s.extras && (s.extras = s.extras.map((a, i) => ({ ...a, point: add(a.point, correction(`extra${i}`)) })))), s.ball && (s.ball = add(s.ball, ballCorrection)), s.kickCue && (s.kickCue = { ...s.kickCue, point: add(s.kickCue.point, ballCorrection) }), s.slideTrail && (s.slideTrail = { ...s.slideTrail, point: add(s.slideTrail.point, correction("defender")) }), s.keeperMotion?.target && (s.keeperMotion = { ...s.keeperMotion, target: add(s.keeperMotion.target, ballCorrection) }), s;
}

// src/animation-atomic/clip-runtime.js
var durations = new Map([...NEW_SCENES, ...COMPLETION_SCENES, ...HIGHLIGHT_SCENES].map((d) => [d.action, d.duration])), clamp10 = (x, a = 0, b2 = 1) => Math.max(a, Math.min(b2, x)), ease6 = (x) => (x = clamp10(x), x * x * (3 - 2 * x)), mix3 = (a, b2, t) => ({ x: a.x + (b2.x - a.x) * t, y: a.y + (b2.y - a.y) * t, z: (a.z || 0) + ((b2.z || 0) - (a.z || 0)) * t });
function atomicDuration(action, outcome = "kept") {
  return action === "rainbow" ? 2.15 : action === "feint" && outcome === "lost" ? 1.62 : durations.get(action) || legacyDuration(action);
}
function baseFrame(action, seconds, duration, outcome) {
  if (action === "rainbow") return sampleRainbowScene(seconds, duration, outcome);
  if (isHighlightAction(action)) return sampleHighlightScene(action, seconds, duration, outcome);
  if (isCompletionAction(action)) return sampleCompletionScene(action, seconds, duration, outcome);
  if (isNewAction(action)) return sampleNewScene(action, seconds, duration, outcome);
  if (action !== "feint" || outcome === "kept") return sampleLegacyBasic(action, seconds, outcome);
  let q = clamp10(seconds / duration), go = ease6((q - 0.54) / 0.37), actor = mix3({ x: 56, y: 34 }, { x: 58, y: 34 }, go), defender = { x: 62, y: 34 }, defenderPose = sampleFootballPose("double_press", clamp10((q - 0.36) / 0.5)), actorPose = sampleActionPose("feint", seconds, { duration, outcome }), ball = q > 0.67 ? mix3({ x: 58.5, y: 34 }, { x: 61, y: 35 }, ease6((q - 0.67) / 0.26)) : { x: actor.x + 0.75, y: actor.y + 0.1, z: 0 };
  return { actor, defender, ball, ballOwner: q > 0.85 ? "defender" : "actor", actorPose, defenderPose, target: { x: 1, y: -0.28 } };
}
var plans = /* @__PURE__ */ new Map();
function sampleAtomicClip(action, outcome = "kept", q = 0, direction = "E") {
  let duration = atomicDuration(action, outcome);
  if (!Number.isFinite(duration)) throw new Error(`Unknown atomic action: ${action}`);
  let key = `${action}/${outcome}/${direction}`, base2 = (p3) => applyDirectionVariant(baseFrame(action, p3 * duration, duration, outcome), action, outcome, direction);
  return plans.has(key) || plans.set(key, createGridEndpointPlan(base2, action, outcome)), anchorGridEndpoints(base2(clamp10(q)), plans.get(key), clamp10(q));
}

// src/game/motion-directions.js
var finite = (n, f3 = 0) => Number.isFinite(n) ? n : f3, clamp11 = (n, a = 0, b2 = 1) => Math.max(a, Math.min(b2, finite(n))), DIRECTIONS_8 = Object.freeze([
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
function projectWorldDirection(project2, origin, worldDirection, epsilon = 1) {
  let d = normalizeDirection(worldDirection), a = project2(finite(origin?.x), finite(origin?.y)), b2 = project2(finite(origin?.x) + d.x * epsilon, finite(origin?.y) + d.y * epsilon);
  return normalizeDirection({ x: b2.x - a.x, y: b2.y - a.y }, d);
}
function orientFootballPose(basePose, screenDirection, { slide = !1, radius = 14, q = 0 } = {}) {
  let d = normalizeDirection(screenDirection), side = { x: -d.y, y: d.x }, r = Math.max(0.01, finite(radius, 14)), forward = finite(basePose?.shift), lateral = finite(basePose?.sway), pose2 = { ...basePose, shift: 0, sway: 0, lag: finite(basePose?.lag) * d.x, lean: finite(basePose?.lean) * d.x }, slideWeight = slide ? clamp11(finite(basePose?.slideFoot, Math.sin(clamp11(q) * Math.PI))) : 0;
  return slide && (pose2.lean = 0, pose2.lift = 0, pose2.squash = [1, 1]), { pose: pose2, rendererFacing: 1, direction: d, sideDirection: side, slideWeight, groundOffset: { x: r * (forward * d.x + lateral * side.x), y: r * (forward * d.y + lateral * side.y) } };
}
function directionalFootballAnchors(root, radius, oriented) {
  let r = Math.max(0.01, finite(radius, 14)), d = oriented.direction, side = oriented.sideDirection, w = oriented.slideWeight || 0, p3 = oriented.pose, shift = oriented.groundOffset, center = { x: finite(root?.x) + shift.x - d.x * r * 1 * w, y: finite(root?.y) + shift.y - d.y * r * 1 * w }, pivot = { x: center.x, y: center.y - r * 0.75 - finite(p3.lift) * r }, theta = finite(p3.lean) * Math.PI / 180, sy = p3.squash?.[1] || 1, head2 = { x: pivot.x + Math.sin(theta) * r * 2.65 * sy + finite(p3.lag) * r, y: pivot.y - Math.cos(theta) * r * 2.65 * sy }, footToe = { x: finite(root?.x) + shift.x + d.x * r * (0.3 + 1.6 * w) + side.x * r * finite(p3.shoeSide), y: finite(root?.y) + shift.y + d.y * r * (0.3 + 1.6 * w) + side.y * r * finite(p3.shoeSide) }, shoe = { x: footToe.x - d.x * r * 0.24, y: footToe.y - d.y * r * 0.24 };
  return { pivot, head: head2, footToe, shoe, headRadius: r * 0.6, torsoHeight: r * 2.25 * sy, shoeAlpha: Math.max(w, finite(p3.shoeAlpha)), direction: d };
}

// src/game/presentation/figure.js
var PORTRAIT_CELL = 128, portraits = typeof Image > "u" ? [] : [new Image(), new Image()];
typeof document < "u" && portraits.forEach((portrait, side) => {
  portrait.src = new URL(`/footballgamehuihe/game-v5-28-preferences/assets/portrait-team-${side}.webp`, document.baseURI).href;
});
var colorFor = (side, keeper) => side === 0 ? keeper ? "#f5c518" : "#1e6fff" : keeper ? "#7dff6a" : "#e53935", clamp12 = (x) => Math.max(0, Math.min(1, x)), skinTones = [
  ["#8e5537", "#f8c089", "#7d4d32", "#f8be8b", "#cf8852", "#e39d61", "#facea3", "#eeab73", "#ab643a", "#fcbf8f", "#ea9c5d", "#f6c092", "#d6985d", "#b87646", "#fcbd8a", "#f6b276"],
  ["#d2935d", "#f8bf8c", "#e49d61", "#c18253", "#704735", "#fbd0ad", "#985b38", "#f9c399", "#fbbe86", "#fbc5a0", "#f8c094", "#e3a06b", "#f9b37c", "#f8c6a2", "#cd804b", "#fbc396"]
], footballSkinTone = (side, num) => skinTones[side]?.[num - 1] || "#d4a17c";
function drawHead2(ctx, shoulder, r, mirror, side, num, bodyAngle, headDiameterR, headAnchor, headAngleDegrees, headSample, headSeatR, headSideR, scan) {
  let previewSample = headSample || (typeof globalThis.__footballPortraitSample == "function" ? globalThis.__footballPortraitSample(side, num) : null), bodyDegrees = bodyAngle * 180 / Math.PI, fallbackAngle = previewSample?.normalized ? Math.max(-42, Math.min(42, bodyDegrees * 0.6)) : Math.max(-8, Math.min(8, bodyDegrees * 0.25)), headAngle = (Number.isFinite(headAngleDegrees) ? headAngleDegrees : fallbackAngle) * Math.PI / 180, seatR = Number.isFinite(headSeatR) ? headSeatR : previewSample?.normalized && Number.isFinite(globalThis.__footballPortraitSeatR) ? globalThis.__footballPortraitSeatR : 0, sideR = Number.isFinite(headSideR) ? headSideR : previewSample?.normalized && Number.isFinite(globalThis.__footballPortraitSideR) ? globalThis.__footballPortraitSideR : 0, facing = mirror ? -1 : 1, seated = {
    x: shoulder.x + (-Math.sin(bodyAngle) * seatR + Math.cos(bodyAngle) * facing * sideR) * r,
    y: shoulder.y + (Math.cos(bodyAngle) * seatR + Math.sin(bodyAngle) * facing * sideR) * r
  };
  ctx.save(), ctx.translate(seated.x, seated.y), ctx.rotate(headAngle - facing * scan * 12 * Math.PI / 180), ctx.scale(facing * (1 - 0.07 * scan), 1);
  let size = headDiameterR * r, anchorX = headAnchor ? headAnchor[0] / PORTRAIT_CELL : 0.33, anchorY = headAnchor ? headAnchor[1] / PORTRAIT_CELL : 0.8, portrait = portraits[side], index = Number(num) - 1;
  if (previewSample?.image?.complete && previewSample.image.naturalWidth) {
    let { image, sx, sy = 0, sw, sh = sw } = previewSample;
    if (previewSample.normalized) {
      let fittedSize = size * (Number.isFinite(previewSample.fitScale) ? previewSample.fitScale : 1), height = fittedSize * sh / sw;
      ctx.drawImage(image, sx, sy, sw, sh, -previewSample.anchorX * fittedSize, -previewSample.anchorY * height, fittedSize, height);
    } else ctx.drawImage(image, sx, sy, sw, sh, -anchorX * size, -anchorY * size, size, size);
  } else portrait?.complete && portrait.naturalWidth && Number.isInteger(index) && index >= 0 && index < 16 ? ctx.drawImage(portrait, index % 4 * PORTRAIT_CELL, Math.floor(index / 4) * PORTRAIT_CELL, PORTRAIT_CELL, PORTRAIT_CELL, -anchorX * size, -anchorY * size, size, size) : (ctx.fillStyle = footballSkinTone(side, num), ctx.beginPath(), ctx.arc(0.12 * size, -0.34 * size, 0.46 * size, 0, Math.PI * 2), ctx.fill());
  ctx.restore();
}
function drawKeeperArms(ctx, pivot, r, color, hands, motion, skin) {
  let shoulder = { x: pivot.x, y: pivot.y - 2.04 * r * 0.78 }, positions = { open: [[-1.95, -0.55], [1.95, -0.55]], save: [[-2, 0.35], [-1.2, -0.55]], punch: [[-3, -1.6], [1.45, -0.3]] }[hands] || [[-1.95, -0.55], [1.95, -0.55]];
  ctx.save(), ctx.strokeStyle = color, ctx.lineWidth = r * 0.43, ctx.lineCap = "round", ctx.lineJoin = "round";
  for (let i = 0; i < 2; i++) {
    let [dx, dy] = positions[i], sign = i ? 1 : -1, rest = { x: shoulder.x + dx * r, y: shoulder.y + dy * r }, active = motion?.target && (hands === "save" || hands === "punch" && i === 0), u = active ? clamp12(motion.reach || 0) : 0, target = hands === "save" ? { x: (motion?.target?.x || rest.x) + (i ? -0.22 : 0.22) * r, y: (motion?.target?.y || rest.y) + (i ? -0.15 : 0.15) * r } : motion?.target, hand = { x: rest.x + (active ? target.x - rest.x : 0) * u, y: rest.y + (active ? target.y - rest.y : 0) * u }, elbow = { x: shoulder.x + (hand.x - shoulder.x) * 0.56 + sign * r * 0.3, y: shoulder.y + (hand.y - shoulder.y) * 0.56 - r * 0.22 };
    ctx.beginPath(), ctx.moveTo(shoulder.x + sign * r * 0.57, shoulder.y), ctx.lineTo(elbow.x, elbow.y), ctx.lineTo(hand.x, hand.y), ctx.stroke(), ctx.fillStyle = skin, ctx.beginPath(), ctx.arc(hand.x, hand.y, r * 0.23, 0, Math.PI * 2), ctx.fill();
  }
  ctx.restore();
}
function prepareFootballFigure(root, radius, rawPose, screenDirection, { slide = !1, q = 0 } = {}) {
  let oriented = orientFootballPose(rawPose, screenDirection, { slide, radius, q });
  return { oriented, anchors: directionalFootballAnchors(root, radius, oriented) };
}
function drawFootballFigure(ctx, { radius, figure, side, num, goalkeeper = !1, offset = { x: 0, y: 0 }, keeperHands = "open", keeperMotion = null, headDiameterR = 4.5, headAnchor = null, headAngleDegrees = null, headSample = null, headSeatR = null, headSideR = null, controlScan = 0 }) {
  let r = radius, { oriented, anchors: a } = figure, pose2 = oriented.pose, d = oriented.direction, color = colorFor(side, goalkeeper), skin = footballSkinTone(side, num), pivot = { x: a.pivot.x + (offset.x || 0), y: a.pivot.y + (offset.y || 0) }, theta = (oriented.slideWeight > 0.04 ? Math.sign(d.x || 1) * Math.min(76, oriented.slideWeight * 76) : pose2.lean) * Math.PI / 180, face2 = Number.isFinite(pose2.bodyFaceX) && Math.abs(pose2.bodyFaceX) > 0.08 ? Math.sign(pose2.bodyFaceX) : d.x < 0 ? -1 : 1;
  goalkeeper && drawKeeperArms(ctx, pivot, r, color, keeperHands, keeperMotion, skin), ctx.save(), ctx.translate(pivot.x, pivot.y), ctx.rotate(theta), ctx.fillStyle = color, ctx.beginPath(), ctx.moveTo(-0.42 * r, -2.48 * r), ctx.quadraticCurveTo(-0.95 * r, -2.42 * r, -1.12 * r, -1.78 * r), ctx.lineTo(-0.75 * r, -1.25 * r), ctx.lineTo(0.75 * r, -1.25 * r), ctx.lineTo(1.12 * r, -1.78 * r), ctx.quadraticCurveTo(0.95 * r, -2.42 * r, 0.42 * r, -2.48 * r), ctx.closePath(), ctx.fill(), ctx.restore(), ctx.save(), ctx.translate(pivot.x, pivot.y), ctx.rotate(theta), ctx.fillStyle = color, ctx.fillRect(-0.75 * r, -2.04 * r, 1.5 * r, 2.04 * r), ctx.fillStyle = "rgba(0,0,0,.16)", ctx.fillRect(face2 < 0 ? -0.75 * r : 0.59 * r, -2.04 * r, 0.16 * r, 2.04 * r), ctx.fillStyle = "#fff", ctx.textAlign = "center", ctx.font = `bold ${1.1 * r}px system-ui`, ctx.fillText(String(num), 0, -0.73 * r), ctx.restore();
  let shoulder = { x: pivot.x + Math.sin(theta) * 2.32 * r, y: pivot.y - Math.cos(theta) * 2.32 * r };
  return drawHead2(ctx, shoulder, r, face2 < 0, side, num, theta, headDiameterR, headAnchor, headAngleDegrees, headSample, headSeatR, headSideR, controlScan), a;
}

// src/animation-atomic/clip-renderer.js
function keeperTarget(motion) {
  if (!motion?.target) return null;
  let p3 = project(motion.target.x, motion.target.y), r = 8 * CAMERA_SCALE * p3.s;
  return { x: p3.x + r * 0.65, y: p3.y - (motion.target.z || 0) * 22 * CAMERA_SCALE * p3.s - 6 * CAMERA_SCALE };
}
function drawAtomicFigure(ctx, p3, pose2, side, num, direction, goalkeeper = !1, sliding = !1, keeperHands = null, keeperMotion = null) {
  if (!p3) return;
  let root = project(p3.x, p3.y), bodyX = Number.isFinite(pose2?.bodyFaceX) ? pose2.bodyFaceX : null, heading = bodyX === null ? direction : { x: bodyX, y: Math.sign((pose2.bodyFaceY ?? direction?.y ?? 1) || 1) * Math.sqrt(Math.max(0, 1 - bodyX * bodyX)) }, screen = projectWorldDirection(project, p3, heading), r = FIGURE_RADIUS * root.s, ready = prepareFootballFigure(root, r, pose2, screen, { slide: !1 });
  if (pose2?.controlScan !== void 0) {
    drawFootballFigure(ctx, { radius: r, figure: ready, side, num, controlScan: pose2.controlScan });
    return;
  }
  let slide = typeof sliding == "number" ? sliding : Number(sliding);
  if (ctx.fillStyle = "#072a2488", ctx.beginPath(), ctx.ellipse(root.x, root.y + 2, r * 1.15, r * 0.39, 0, 0, Math.PI * 2), ctx.fill(), slide > 0.02) {
    let sign = screen.x < 0 ? -1 : 1;
    drawTorsoAndHead(ctx, { pivot: { x: root.x + sign * r * 0.75 * slide, y: root.y - r * (0.75 - 0.57 * slide) }, r, lean: -sign * 72 * slide, color: side === 0 ? "#1e6fff" : "#e53935", num, mirror: sign < 0 });
    return;
  }
  drawTorsoAndHead(ctx, { pivot: ready.anchors.pivot, r, lean: ready.oriented.pose.lean || 0, headShiftX: (ready.oriented.pose.head || 0) * r * 0.12, color: goalkeeper ? "#f5c518" : side === 0 ? "#1e6fff" : "#e53935", num, mirror: screen.x < -0.01, width: 1.5 * (ready.oriented.pose.width ?? 1), bodyFacing: bodyX, headAngleFactor: ready.oriented.pose.kick ? 0.12 : 0.45, keeperHands: goalkeeper ? keeperHands || "open" : null, keeperMotion: keeperMotion ? { ...keeperMotion, target: keeperTarget(keeperMotion) } : null });
}
function drawKickCue(ctx, cue) {
  if (!cue) return;
  let p3 = project(cue.point.x, cue.point.y), x = p3.x, y = p3.y - (cue.point.z || 0) * 22 * CAMERA_SCALE * p3.s - 6 * CAMERA_SCALE, r = (cue.kind === "shoot" ? 12 : 9) * CAMERA_SCALE * p3.s;
  ctx.save(), ctx.globalAlpha = 0.75 * cue.weight, ctx.strokeStyle = cue.kind === "shoot" ? "#fff1aa" : "#e9ffda", ctx.lineWidth = Math.max(1, 2 * CAMERA_SCALE * p3.s), ctx.lineCap = "round", ctx.beginPath(), ctx.moveTo(x - r * 1.5, y + r * 0.78), ctx.quadraticCurveTo(x - r * 0.8, y - r * 0.55, x + r * 0.35, y - r * 0.28), ctx.stroke(), ctx.restore();
}
function drawSlideTrail(ctx, trail) {
  if (!trail) return;
  let d = trail.direction || { x: 1, y: 0 }, p3 = project(trail.point.x, trail.point.y), a = project(trail.point.x + d.x * 1.3, trail.point.y + d.y * 1.3), b2 = project(trail.point.x + d.x * 3.8, trail.point.y + d.y * 3.8), r = FIGURE_RADIUS * p3.s, dx = b2.x - a.x, dy = b2.y - a.y, len = Math.hypot(dx, dy) || 1, nx = -dy / len, ny = dx / len;
  ctx.save(), ctx.globalAlpha = 0.46 * trail.weight, ctx.strokeStyle = "#e0f8c9", ctx.lineWidth = Math.max(0.7, r * 0.14), ctx.lineCap = "round";
  for (let offset of [-r * 0.22, r * 0.22])
    ctx.beginPath(), ctx.moveTo(a.x + nx * offset, a.y + ny * offset), ctx.lineTo(b2.x + nx * offset, b2.y + ny * offset), ctx.stroke();
  ctx.restore();
}
function drawAtomicBall(ctx, b2) {
  if (!b2) return;
  let p3 = project(b2.x, b2.y), x = p3.x, y = p3.y, h = (b2.z || 0) * 22 * CAMERA_SCALE * p3.s, r = 8 * CAMERA_SCALE * p3.s;
  ctx.fillStyle = "#10281a83", ctx.beginPath(), ctx.ellipse(x, y + 1, 9 * CAMERA_SCALE * p3.s, 3.5 * CAMERA_SCALE * p3.s, 0, 0, Math.PI * 2), ctx.fill(), ctx.fillStyle = "#f9fff3", ctx.strokeStyle = "#1c3b2d", ctx.lineWidth = 1, ctx.beginPath(), ctx.arc(x, y - h - 6 * CAMERA_SCALE, r, 0, Math.PI * 2), ctx.fill(), ctx.stroke();
}
function drawPitchDepth(ctx, people2, ball, drawPerson, carrier = null) {
  let layers = people2.map((person) => ({ y: person.point.y, person })), visibleBall = ball;
  if (ball && carrier && (ball.z || 0) < 0.35 && ball.y < carrier.point.y - 0.05 && Math.abs(ball.x - carrier.point.x) < 1.65 && Math.hypot(ball.x - carrier.point.x, ball.y - carrier.point.y) < 4) {
    let dx = ball.x - carrier.point.x, facing = carrier.pose?.bodyFaceX ?? carrier.actor?.pose?.bodyFaceX ?? carrier.actor?.dir ?? 1, side = Math.abs(dx) > 0.25 ? Math.sign(dx) : facing < 0 ? -1 : 1;
    visibleBall = { ...ball, x: carrier.point.x + side * 1.65 };
  }
  visibleBall && (visibleBall.z || 0) < 0.35 && layers.push({ y: visibleBall.y + 1e-3, ball: visibleBall }), layers.sort((a, b2) => a.y - b2.y);
  for (let layer of layers)
    layer.ball ? drawAtomicBall(ctx, layer.ball) : drawPerson(layer.person);
  visibleBall && (visibleBall.z || 0) >= 0.35 && drawAtomicBall(ctx, visibleBall);
}
function drawKeeperImpact(ctx, motion) {
  if (motion?.impact <= 0.05 || !motion) return;
  let p3 = keeperTarget(motion), alpha = motion.impact;
  ctx.save(), ctx.globalAlpha = alpha, ctx.strokeStyle = "#fff7a0", ctx.lineWidth = 1.5, ctx.beginPath(), ctx.arc(p3.x, p3.y, 5 + 5 * (1 - alpha), 0, Math.PI * 2), ctx.stroke(), ctx.restore();
}

// src/animation-atomic/review.js
var BOARD = "e4d14dc0-8e16-40fa-9540-8a1663b85eaa", view = [
  { id: "1", name: "\u5E26\u7403\u63A8\u8FDB", action: "carry", duration: legacyDuration("carry"), description: "\u6CBF\u7528\u5DF2\u505A\u597D\u7684 carryFrame\uFF1A\u8FDE\u7EED\u8F7B\u63A8\u3001\u8FFD\u7403\u3001\u518D\u89E6\u7403\u3002", outcomes: [["kept", "\u5B8C\u6210\u63A8\u8FDB"]] },
  { id: "2", name: "\u65E0\u7403\u8DD1\u52A8", action: "run", duration: legacyDuration("run"), description: "\u6CBF\u7528 runFrame\uFF1A\u542F\u52A8\u3001\u52A0\u901F\u3001\u8DD1\u52A8\u3001\u505C\u6B65\u3002", outcomes: [["kept", "\u5B8C\u6210\u8DD1\u52A8"]] },
  { id: "3", name: "\u4F20\u7403", action: "pass", duration: legacyDuration("pass"), description: "\u590D\u7528\u539F\u6709\u4F20\u7403\u8DEF\u7EBF\uFF0C\u4EE5\u5171\u7528\u51FA\u811A\u8EAB\u4F53\u52A8\u4F5C\u5B8C\u6210\u51C6\u5907\u3001\u89E6\u7403\u3001\u968F\u52BF\uFF1B\u7403\u4ECE\u4EBA\u7269\u4E0B\u7F18\u79BB\u5F00\u3002", outcomes: [["kept", "\u4F20\u7403\u5230\u4F4D"], ["intercepted", "\u4F20\u7403\u88AB\u622A"], ["misplaced", "\u4F20\u7403\u4F20\u504F"]] },
  { id: "4", name: "\u63A5\u7403\u505C\u7403", action: "receive", duration: legacyDuration("receive"), description: "\u6CBF\u7528 receiveFrame\uFF1A\u8FCE\u7403\u3001\u7F13\u51B2\u3001\u8F6C\u8EAB\u3001\u987A\u52BF\u9886\u8D70\u3002", outcomes: [["kept", "\u63A5\u7403\u6210\u529F"]] },
  { id: "5", name: "\u5C04\u95E8", action: "shoot", duration: legacyDuration("shoot"), description: "\u6CBF\u7528\u5C04\u95E8\u8F68\u8FF9\u4E0E 1.00 \u79D2\u89E6\u7403\u70B9\uFF0C\u8EAB\u4F53\u53D1\u529B\u6539\u4E3A\u8FDE\u7EED\u91C7\u6837\uFF1B\u7403\u5728\u89E6\u7403\u77AC\u95F4\u4ECE\u4E0B\u7F18\u98DE\u51FA\u3002", outcomes: [["goal", "\u8FDB\u7403"], ["wide", "\u504F\u51FA"], ["high", "\u6253\u9AD8"], ["saved", "\u88AB\u6251\u6551"], ["blocked", "\u88AB\u5C01\u5835"]] },
  { id: "6", name: "\u903C\u62A2\u9760\u8FD1", action: "press", duration: legacyDuration("press"), description: "\u793A\u8303\u7248\uFF1A\u9632\u5B88\u8005\u5FEB\u901F\u63A5\u8FD1\u5E76\u5C01\u7EBF\uFF1B\u4E0D\u89E6\u7403\uFF0C\u4E0D\u66FF\u4E0B\u4E00\u6B21\u51B3\u7B56\u5B89\u6392\u5E26\u7403\u79BB\u5F00\u3002\u56DB\u62CD\u5206\u955C\u4E0E\u753B\u9762\u5171\u7528\u65F6\u95F4\u70B9\u3002", outcomes: [["kept", "\u903C\u62A2\u5230\u4F4D"]] },
  { id: "7", name: "\u62A2\u65AD\u593A\u7403", action: "tackle", duration: legacyDuration("tackle"), description: "\u6CBF\u7528\u65E7\u9884\u89C8\u7684\u5FEB\u901F\u63A5\u89E6\u8282\u594F\uFF1A\u8C01\u5148\u78B0\u5230\u7403\uFF0C\u8C01\u7ACB\u5373\u5E26\u79BB\u3002", outcomes: [["kept", "\u62A2\u65AD\u593A\u7403"], ["loose", "\u6345\u6210\u677E\u7403"], ["miss", "\u62A2\u65AD\u5931\u8D25"]] },
  { id: "8", name: "\u53D8\u5411\u8FC7\u4EBA", action: "feint", duration: legacyDuration("feint"), description: "\u6210\u529F\u5206\u652F\u6CBF\u7528\u6700\u7EC8\u7248 dodgeFrame \u7684\u4E0A\u4E0B\u6643\u52A8\u548C\u5E26\u7403\u79BB\u5F00\uFF1B\u5931\u8D25\u6309\u65E2\u5B9A\u7ED3\u679C\u6F14\u51FA\u3002", outcomes: [["kept", "\u6446\u8131\u6210\u529F"], ["lost", "\u88AB\u8BC6\u7834"]] },
  { id: "C01", name: "\u5F69\u8679\u8FC7\u4EBA", action: "rainbow", duration: 2.15, description: "\u6210\u529F\uFF1A\u6311\u9AD8\u3001\u7ED5\u4EBA\u3001\u843D\u5730\u505C\u7403\uFF1B\u5931\u8D25\uFF1A\u9632\u5B88\u8005\u8DF3\u8D77\u5934\u7403\u89E3\u56F4\u3002\u8FDB\u653B\u8005\u7ED5\u4EBA\u8DD1\u52A8\uFF0C\u4E0D\u8DF3\u8D77\u3002", outcomes: [["kept", "\u6210\u529F\uFF1A\u7ED5\u4EBA\u505C\u7403"], ["lost", "\u5931\u8D25\uFF1A\u5934\u7403\u89E3\u56F4"]] },
  ...NEW_SCENES,
  ...COMPLETION_SCENES,
  ...HIGHLIGHT_SCENES
], TRIGGERS = {
  1: "\u9884\u7F6E\u7ED3\u679C\u662F\u6301\u7403\u8005\u5E26\u7403\u79FB\u52A8\uFF0C\u7403\u968F\u5176\u591A\u6B21\u8F7B\u63A8\u5230\u8FBE\u5DF2\u5B9A\u843D\u70B9\u3002",
  2: "\u672C\u884C\u52A8\u69FD\u7403\u5458\u6709\u5408\u6CD5\u7684\u65E0\u7403\u8DD1\u4F4D\u7EC8\u70B9\uFF1B\u5305\u62EC\u524D\u63D2\u3001\u56DE\u63A5\u3001\u62C9\u8FB9\u548C\u56DE\u8FFD\u3002",
  3: { kept: "\u672C\u6B21\u5730\u9762\u4F20\u7403\u5DF2\u5224\u5B9A\u51C6\u786E\u4E14\u63A5\u5E94\u8005\u63A7\u5236\u3002", intercepted: "\u4F20\u7403\u5DF2\u5224\u5B9A\u7ECF\u8FC7\u5408\u6CD5\u62E6\u622A\u8005\u5E76\u88AB\u5176\u78B0\u5230\u3002", misplaced: "\u672C\u6B21\u4F20\u7403\u5DF2\u5224\u5B9A\u504F\u79BB\u76EE\u6807\u843D\u70B9\uFF0C\u65E0\u961F\u53CB\u5728\u843D\u70B9\u76F4\u63A5\u63A7\u5236\u3002" },
  4: "\u6765\u7403\u5230\u63A5\u7403\u8005\u6240\u5728\u4F4D\u7F6E\uFF0C\u4E14\u9884\u7F6E\u7ED3\u679C\u662F\u63A5\u7A33\uFF1B\u540E\u7EED\u662F\u5426\u9886\u8D70\u7531\u5DF2\u5B9A\u52A8\u4F5C\u51B3\u5B9A\u3002",
  5: { goal: "\u672C\u6B21\u5C04\u95E8\u5DF2\u5224\u5B9A\u8FDB\u7403\u3002", wide: "\u672C\u6B21\u5C04\u95E8\u5DF2\u5224\u5B9A\u4ECE\u7403\u95E8\u4FA7\u9762\u504F\u51FA\u3002", high: "\u672C\u6B21\u5C04\u95E8\u5DF2\u5224\u5B9A\u9AD8\u51FA\u6A2A\u6881\u3002", saved: "\u672C\u6B21\u5C04\u95E8\u5DF2\u5224\u5B9A\u95E8\u5C06\u6251\u5230\u3002", blocked: "\u672C\u6B21\u5C04\u95E8\u5DF2\u5224\u5B9A\u7531\u95E8\u524D\u5916\u573A\u7403\u5458\u5C01\u5835\u3002" },
  6: "\u5BF9\u65B9\u6301\u7403\u4E14\u672C\u65B9\u7403\u5458\u9009\u62E9\u63A5\u8FD1\u65BD\u538B\uFF0C\u9884\u7F6E\u7EC8\u70B9\u5F62\u6210\u5C01\u7EBF\uFF1B\u672C\u52A8\u4F5C\u4E0D\u5305\u542B\u62A2\u65AD\u3002",
  7: { kept: "\u672C\u6B21\u4E3B\u52A8\u62A2\u65AD\u5DF2\u5224\u5B9A\u6210\u529F\uFF0C\u62A2\u65AD\u8005\u53D6\u5F97\u63A7\u5236\u5E76\u5E26\u79BB\u3002", loose: "\u672C\u6B21\u4E3B\u52A8\u62A2\u65AD\u5DF2\u5224\u5B9A\u78B0\u5230\u7403\uFF0C\u4F46\u7403\u5F39\u5230\u65E0\u4EBA\u4F4D\u7F6E\u3002", miss: "\u672C\u6B21\u4E3B\u52A8\u62A2\u65AD\u5DF2\u5224\u5B9A\u5931\u8D25\uFF0C\u539F\u63A7\u7403\u8005\u7EE7\u7EED\u5E26\u7403\u3002" },
  8: { kept: "\u6301\u7403\u8005\u5DF2\u9009\u53D8\u5411\u8FC7\u4EBA\uFF0C\u9884\u7F6E\u7ED3\u679C\u662F\u7ED5\u5F00\u9632\u5B88\u5E76\u4FDD\u6301\u63A7\u7403\u3002", lost: "\u6301\u7403\u8005\u5DF2\u9009\u53D8\u5411\u8FC7\u4EBA\uFF0C\u9884\u7F6E\u7ED3\u679C\u662F\u9632\u5B88\u8005\u8BC6\u7834\u5E76\u593A\u7403\u3002" },
  C01: { kept: "\u6301\u7403\u8005\u6B63\u524D\u65B9\u6709\u9632\u5B88\u8005\uFF0C\u5DF2\u9884\u5B9A\u6311\u7403\u7ED5\u8FC7\u5E76\u91CD\u65B0\u63A7\u5236\u3002", lost: "\u6301\u7403\u8005\u5C1D\u8BD5\u5F69\u8679\u8FC7\u4EBA\uFF0C\u5DF2\u9884\u5B9A\u9632\u5B88\u8005\u5148\u9876\u5230\u7403\u5E76\u89E3\u56F4\u3002" },
  9: { accurate: "\u672C\u6B21\u5DF2\u9009\u62E9\u9AD8\u7403\u4F20\u7403\uFF0C\u9884\u5B9A\u843D\u70B9\u6709\u63A5\u5E94\u8005\u4E14\u4F20\u7403\u5230\u4F4D\u3002", misplaced: "\u672C\u6B21\u9AD8\u7403\u4F20\u7403\u5DF2\u9884\u5B9A\u504F\u79BB\u76EE\u6807\u843D\u70B9\u3002" },
  10: { accurate: "\u8FB9\u8DEF\u6301\u7403\u8005\u9009\u62E9\u5411\u7981\u533A\u4F20\u4E2D\uFF0C\u9884\u5B9A\u843D\u70B9\u6709\u8FDB\u653B\u63A5\u5E94\u8005\u3002", misplaced: "\u8FB9\u8DEF\u4F20\u4E2D\u5DF2\u9884\u5B9A\u4F20\u504F\u6216\u4F20\u8FC7\u76EE\u6807\u63A5\u5E94\u533A\u3002" },
  11: { far: "\u9632\u5B88\u8005\u9009\u62E9\u5927\u811A\u89E3\u56F4\uFF0C\u7403\u6CBF\u5DF2\u5B9A\u7403\u8DEF\u79BB\u5F00\u5371\u9669\u533A\u57DF\u3002", out: "\u9632\u5B88\u8005\u9009\u62E9\u5927\u811A\u89E3\u56F4\uFF0C\u9884\u7F6E\u7403\u8DEF\u6700\u7EC8\u8D8A\u8FC7\u8FB9\u7EBF\u3002" },
  12: { control: "\u5730\u6EDA\u7403\u5B9E\u9645\u7ECF\u8FC7\u9632\u5B88\u8005\u6240\u5728\u683C\uFF0C\u9884\u7F6E\u7ED3\u679C\u4E3A\u78B0\u7403\u540E\u63A7\u5236\u3002", rebound: "\u5730\u6EDA\u7403\u5B9E\u9645\u7ECF\u8FC7\u9632\u5B88\u8005\u6240\u5728\u683C\uFF0C\u9884\u7F6E\u7ED3\u679C\u4E3A\u89E6\u7403\u5F39\u5F00\u3002", miss: "\u9632\u5B88\u8005\u5C1D\u8BD5\u8FCE\u7403\uFF0C\u4F46\u9884\u7F6E\u7ED3\u679C\u662F\u672A\u78B0\u5230\u3002" },
  13: { blocked: "\u5C04\u95E8\u7403\u8DEF\u7ECF\u8FC7\u5C01\u5835\u8005\u5408\u6CD5\u63A5\u89E6\u4F4D\u7F6E\uFF0C\u9884\u7F6E\u7ED3\u679C\u4E3A\u6321\u51FA\u3002", miss: "\u5C01\u5835\u8005\u5C1D\u8BD5\u79FB\u52A8\u4F46\u672A\u63A5\u89E6\u5B9E\u9645\u5C04\u95E8\u7403\u8DEF\u3002" },
  14: { blue: "\u7403\u5728\u65E0\u4EBA\u683C\u6210\u4E3A\u677E\u7403\uFF0C\u9884\u7F6E\u7ED3\u679C\u662F\u84DD\u65B9\u5148\u78B0\u5230\u5E76\u63A7\u5236\u3002", red: "\u7403\u5728\u65E0\u4EBA\u683C\u6210\u4E3A\u677E\u7403\uFF0C\u9884\u7F6E\u7ED3\u679C\u662F\u7EA2\u65B9\u5148\u78B0\u5230\u5E76\u63A7\u5236\u3002" },
  15: { controlled: "\u9AD8\u7403\u4E0B\u843D\u5230\u63A5\u5E94\u8005\u53EF\u89E6\u53CA\u5904\uFF0C\u9884\u7F6E\u7ED3\u679C\u662F\u63A5\u7A33\u3002", miss: "\u9AD8\u7403\u7ECF\u8FC7\u63A5\u5E94\u8005\u9644\u8FD1\uFF0C\u9884\u7F6E\u7ED3\u679C\u662F\u672A\u63A5\u7A33\u3002" },
  16: { attack: "\u653B\u5B88\u53CC\u65B9\u90FD\u6709\u5408\u6CD5\u4E89\u9876\u8D44\u683C\uFF0C\u9884\u7F6E\u7ED3\u679C\u662F\u8FDB\u653B\u8005\u5148\u9876\u5230\u3002", defend: "\u653B\u5B88\u53CC\u65B9\u90FD\u6709\u5408\u6CD5\u4E89\u9876\u8D44\u683C\uFF0C\u9884\u7F6E\u7ED3\u679C\u662F\u9632\u5B88\u8005\u5148\u9876\u5230\u3002", miss: "\u53CC\u65B9\u5C1D\u8BD5\u4E89\u9876\uFF0C\u4F46\u9884\u7F6E\u7ED3\u679C\u662F\u90FD\u672A\u89E6\u7403\u3002" },
  17: { win: "\u9632\u5B88\u8005\u9009\u62E9\u6ED1\u94F2\uFF0C\u9884\u7F6E\u7ED3\u679C\u662F\u78B0\u7403\u5E76\u53D6\u5F97\u63A7\u5236\u3002", loose: "\u9632\u5B88\u8005\u9009\u62E9\u6ED1\u94F2\uFF0C\u9884\u7F6E\u7ED3\u679C\u662F\u78B0\u7403\u540E\u5F62\u6210\u677E\u7403\u3002", miss: "\u9632\u5B88\u8005\u9009\u62E9\u6ED1\u94F2\uFF0C\u9884\u7F6E\u7ED3\u679C\u662F\u672A\u89E6\u7403\u3002" },
  18: { shot: "\u7A7A\u4E2D\u6765\u7403\u5C1A\u672A\u843D\u5730\uFF0C\u5C04\u624B\u5DF2\u9884\u5B9A\u51CC\u7A7A\u89E6\u7403\u5C04\u95E8\u3002", miss: "\u7A7A\u4E2D\u6765\u7403\u5C1A\u672A\u843D\u5730\uFF0C\u5C04\u624B\u5C1D\u8BD5\u51CC\u7A7A\u4F46\u9884\u7F6E\u7ED3\u679C\u662F\u8E22\u7A7A\u3002" }
};
function triggerFor(d, outcome) {
  let value = d.triggers || TRIGGERS[d.id];
  return typeof value == "string" ? value : value?.[outcome] || "\u4EE5\u6BD4\u8D5B\u9884\u5148\u8BA1\u7B97\u7684\u672C\u6B21\u7ED3\u679C\u4E3A\u51C6\u3002";
}
var state = /* @__PURE__ */ new Map(), cards = document.querySelector("#cards"), status = document.querySelector("#cloud-status"), comments = [], escape = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
function directionButtons(d, outcome, current) {
  return directionChoices(d.action, outcome).map(([key, label]) => `<button type="button" data-dir="${key}" class="${key === current ? "active" : ""}" title="${label}">${label}</button>`).join("");
}
function card(d) {
  return `<article class="card" id="action-${d.id}"><div class="card-head"><div class="id">${["C01", "A01", "J01"].includes(d.id) ? d.id + " \xB7 \u7CBE\u5F69\u4E2A\u4EBA" : "\u52A8\u4F5C " + d.id + " \xB7 \u57FA\u7840\u52A8\u753B"}</div><h2>${d.name}</h2><p>${d.description}</p><div class="trigger"><b>\u89E6\u53D1\u6761\u4EF6</b><span data-trigger>${escape(triggerFor(d, d.outcomes[0][0]))}</span></div></div><div class="stage"><canvas width="1280" height="680" aria-label="${d.name}\u52A8\u753B"></canvas><div class="stage-note">\u9884\u7F6E\u7ED3\u679C\uFF1A<span data-result>${d.outcomes[0][1]}</span> \xB7 <span data-second>0.00</span> \u79D2 \xB7 <span data-current-beat>\u62CD 1</span></div></div><div class="controls"><button data-replay>\u21BA \u91CD\u64AD</button><button data-pause>\u6682\u505C</button><span class="spacer"></span>${d.outcomes.map(([key, label], i) => `<button data-outcome="${key}" class="${i ? "" : "active"}">${label}</button>`).join("")}</div><div class="direction-controls"><b>\u65B9\u5411\u8BD5\u64AD</b><div data-direction-controls>${directionButtons(d, d.outcomes[0][0], directionChoices(d.action, d.outcomes[0][0])[0][0])}</div></div><div class="timeline"><h3 data-story-title>\u6210\u529F\u5206\u652F \xB7 \u56DB\u62CD\u5206\u955C</h3><ol class="beats" data-beats></ol></div><div class="feedback"><h3>\u7ED9 ${d.name} \u7559\u8A00</h3><div class="hint">\u4E0E\u4E4B\u524D\u7684\u52A8\u753B\u8BC4\u5BA1\u5171\u7528\u4E91\u7AEF\u7559\u8A00\u677F\uFF0C\u53EF\u5BFC\u51FA\uFF1B\u6BCF\u6761\u7559\u8A00\u53EF\u4EE5\u5355\u72EC\u5220\u9664\u3002</div><div data-comments></div><form><textarea maxlength="4000" placeholder="\u4F8B\u5982\uFF1A\u6311\u7403\u540E\u7403\u592A\u9AD8\uFF1B\u6643\u52A8\u6CA1\u6709\u5E26\u52A8\u5934\u90E8\u2026"></textarea><button type="submit">\u4FDD\u5B58\u7559\u8A00</button></form></div></article>`;
}
cards.innerHTML = view.map(card).join("");
for (let d of view) state.set(d.id, { t: 0, started: performance.now(), playing: !0, outcome: d.outcomes[0][0], direction: directionChoices(d.action, d.outcomes[0][0])[0][0] });
var beatsFor = (d, outcome) => isHighlightAction(d.action) ? highlightBeats(d.action, outcome) : isCompletionAction(d.action) ? completionBeats(d.action, outcome) : isNewAction(d.action) ? newActionBeats(d.action, outcome) : actionBeats(d.action, outcome);
function renderBeats(card2, d, outcome) {
  let beats = beatsFor(d, outcome);
  card2.querySelector("[data-story-title]").textContent = `${d.outcomes.find((x) => x[0] === outcome)?.[1] || "\u9884\u7F6E\u7ED3\u679C"} \xB7 ${beats.length} \u62CD\u5206\u955C\uFF08\u70B9\u51FB\u53EF\u5B9A\u683C\uFF09`, card2.querySelector("[data-beats]").innerHTML = beats.map((b2, i) => `<li data-beat-index="${i}" tabindex="0" role="button" aria-label="\u5B9A\u683C\u5230\u7B2C${i + 1}\u62CD"><b>\u62CD ${i + 1} \xB7 ${escape(b2.atom)}</b><span>\u7403[${escape(b2.ball)}]\uFF0C\u4EBA{${escape(b2.people)}}\uFF1B\u7ED3\u675F=${escape(b2.end)}</span></li>`).join("");
}
for (let d of view) renderBeats(document.getElementById("action-" + d.id), d, d.outcomes[0][0]);
var visible = new Set(view.map((d) => d.id));
if ("IntersectionObserver" in window) {
  let observer = new IntersectionObserver((entries) => {
    for (let entry of entries) {
      let id = entry.target.id.slice(7), s = state.get(id);
      entry.isIntersecting ? (visible.add(id), s?.playing && (s.started = performance.now() - s.t * 1e3)) : visible.delete(id);
    }
  }, { rootMargin: "160px" });
  for (let d of view) observer.observe(document.getElementById("action-" + d.id));
}
function pitch(ctx) {
  drawProjectedPitch(ctx);
}
function clipDuration(d, outcome) {
  return atomicDuration(d.action, outcome);
}
function sample2(d, t, outcome, direction) {
  return sampleAtomicClip(d.action, outcome, t / clipDuration(d, outcome), direction);
}
function draw(d, canvas, t, outcome, direction) {
  let ctx = canvas.getContext("2d"), s = sample2(d, t, outcome, direction);
  if (ctx.setTransform(2, 0, 0, 2, 0, 0), pitch(ctx), s.legacy) {
    let figures = s.actors.map((actor) => ({ point: actor, actor }));
    drawPitchDepth(ctx, figures, s.ball, ({ actor: a }) => {
      let p3 = project(a.x, a.y);
      drawLegacyFigure(ctx, p3.x, p3.y, FIGURE_RADIUS * p3.s, a.pose, a.dir, a.num, a.color, a.faceScale, a.keeperHands);
    }, d.action === "carry" ? figures[0] : null);
  } else {
    if (d.action === "shoot") {
      let guide = applyDirectionVariant({ legacy: !0, actors: [], ball: { x: 80, y: 34 } }, "shoot", outcome, direction), end = applyDirectionVariant({ legacy: !0, actors: [], ball: { x: 105, y: outcome === "goal" ? 34 : 17 } }, "shoot", outcome, direction), a = project(guide.ball.x, guide.ball.y), b2 = project(end.ball.x, end.ball.y);
      ctx.strokeStyle = "#fff4a877", ctx.lineWidth = 2, ctx.beginPath(), ctx.moveTo(a.x, a.y), ctx.lineTo(b2.x, b2.y), ctx.stroke();
    }
    drawSlideTrail(ctx, s.slideTrail);
    let people2 = [...(s.extras || []).map((x) => ({ p: x.point, pose: x.pose, side: x.side, num: x.num, direction: x.direction || { x: 1, y: 0 } }))];
    s.defender && people2.push({ p: s.defender, pose: s.defenderPose, side: 1, num: d.action === "shoot" ? 1 : 4, direction: s.defenderDirection || { x: d.action === "shoot" ? -1 : -0.6, y: 0 }, goalkeeper: d.action === "shoot", sliding: s.slideDefender }), s.actor && people2.push({ p: s.actor, pose: s.actorPose, side: 0, num: s.actorGoalkeeper ? 1 : 9, direction: s.target || { x: 1, y: 0 }, goalkeeper: s.actorGoalkeeper, keeperHands: s.actorHands, keeperMotion: s.keeperMotion });
    let figures = people2.map((person) => ({ ...person, point: person.p }));
    drawPitchDepth(ctx, figures, s.ball, (person) => drawAtomicFigure(ctx, person.p, person.pose, person.side, person.num, person.direction, person.goalkeeper, person.sliding, person.keeperHands, person.keeperMotion), d.action === "carry" ? figures.find((person) => person.side === 0) : null);
  }
  drawKickCue(ctx, s.kickCue), drawKeeperImpact(ctx, s.keeperMotion), ctx.fillStyle = "#071e1bce", ctx.fillRect(16, 306, 390, 23), ctx.fillStyle = "#fff", ctx.font = "700 11px system-ui", ctx.fillText(s.label || `\u9884\u5148\u7ED3\u7B97\uFF1A${s.ballOwner === "defender" ? "\u5BF9\u624B\u63A7\u5236" : "\u539F\u63A7\u7403\u8005\u6216\u5C04\u95E8\u7ED3\u679C\u5DF2\u786E\u5B9A"}`, 25, 322);
}
var lastFrame = 0;
function frame2(now) {
  if (now - lastFrame < 1e3 / 30) {
    requestAnimationFrame(frame2);
    return;
  }
  lastFrame = now;
  for (let d of view) {
    if (!visible.has(d.id)) continue;
    let s = state.get(d.id), card2 = document.getElementById("action-" + d.id), duration = clipDuration(d, s.outcome);
    s.playing && (s.t = Math.min((now - s.started) / 1e3 % (duration + 0.22), duration)), draw(d, card2.querySelector("canvas"), s.t, s.outcome, s.direction), card2.querySelector("[data-second]").textContent = s.t.toFixed(2);
    let beats = beatsFor(d, s.outcome), q = s.t / duration, found = beats.findIndex((b2) => q < b2.until), beat4 = found < 0 ? beats.length - 1 : found;
    card2.querySelector("[data-current-beat]").textContent = `\u62CD ${beat4 + 1} \xB7 ${beats[beat4].atom}`, card2.querySelectorAll(".beats li").forEach((el, i) => el.classList.toggle("active", i === beat4));
  }
  requestAnimationFrame(frame2);
}
requestAnimationFrame(frame2);
function seekBeat(row) {
  let card2 = row.closest(".card"), d = view.find((item) => "action-" + item.id === card2?.id), s = d && state.get(d.id);
  if (!s) return;
  let beats = beatsFor(d, s.outcome), i = Number(row.dataset.beatIndex), from = i ? beats[i - 1].until : 0;
  s.t = (from + beats[i].until) / 2 * clipDuration(d, s.outcome), s.playing = !1, card2.querySelector("[data-pause]").textContent = "\u7EE7\u7EED";
}
cards.addEventListener("click", (event) => {
  let row = event.target.closest("[data-beat-index]");
  row && seekBeat(row);
});
cards.addEventListener("keydown", (event) => {
  let row = event.target.closest("[data-beat-index]");
  row && (event.key === "Enter" || event.key === " ") && (event.preventDefault(), seekBeat(row));
});
cards.addEventListener("click", async (event) => {
  let button = event.target.closest("button");
  if (!button) return;
  let card2 = button.closest(".card"), d = view.find((x) => "action-" + x.id === card2?.id), s = d && state.get(d.id);
  if (s) {
    if (button.hasAttribute("data-delete")) {
      let id = button.dataset.delete;
      if (!window.confirm("\u5220\u9664\u8FD9\u6761\u4E91\u7AEF\u7559\u8A00\uFF1F\u5220\u9664\u540E\u65E0\u6CD5\u6062\u590D\u3002")) return;
      button.disabled = !0;
      try {
        let r = await fetch("/api/animation-review", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ board: BOARD, id }) }), data = await r.json();
        if (!r.ok) throw Error(data.error);
        comments = comments.filter((c) => c.id !== id), showComments(), status.textContent = "\u7559\u8A00\u5DF2\u4ECE\u4E91\u7AEF\u5220\u9664";
      } catch {
        button.disabled = !1, status.textContent = "\u5220\u9664\u5931\u8D25\uFF0C\u7559\u8A00\u4ECD\u5728\u4E91\u7AEF";
      }
      return;
    }
    if (button.hasAttribute("data-dir")) {
      s.direction = button.dataset.dir, s.started = performance.now(), s.t = 0, s.playing = !0, card2.querySelectorAll("[data-dir]").forEach((b2) => b2.classList.toggle("active", b2 === button));
      return;
    }
    if (button.hasAttribute("data-replay") && (s.started = performance.now(), s.t = 0, s.playing = !0, card2.querySelector("[data-pause]").textContent = "\u6682\u505C"), button.hasAttribute("data-pause") && (s.playing = !s.playing, s.playing && (s.started = performance.now() - s.t * 1e3), button.textContent = s.playing ? "\u6682\u505C" : "\u7EE7\u7EED"), button.hasAttribute("data-outcome")) {
      s.outcome = button.dataset.outcome, s.started = performance.now(), s.t = 0, s.playing = !0, card2.querySelectorAll("[data-outcome]").forEach((b2) => b2.classList.toggle("active", b2 === button)), card2.querySelector("[data-result]").textContent = button.textContent, card2.querySelector("[data-trigger]").textContent = triggerFor(d, s.outcome);
      let options = directionChoices(d.action, s.outcome);
      options.some(([key]) => key === s.direction) || (s.direction = options[0][0]), card2.querySelector("[data-direction-controls]").innerHTML = directionButtons(d, s.outcome, s.direction), renderBeats(card2, d, s.outcome);
    }
  }
});
function showComments() {
  for (let d of view) {
    let slot = document.querySelector(`#action-${d.id} [data-comments]`), items = comments.filter((c) => c.sceneId === d.id);
    slot.innerHTML = items.length ? items.map((c) => `<div class="comment"><p>${escape(c.body)}</p><small>${escape(new Date(c.createdAt).toLocaleString("zh-CN"))}</small><button type="button" data-delete="${escape(c.id)}" aria-label="\u5220\u9664\u8FD9\u6761\u7559\u8A00">\u5220\u9664</button></div>`).join("") : '<p class="hint">\u8FD8\u6CA1\u6709\u7559\u8A00\u3002</p>';
  }
}
async function loadComments() {
  try {
    let r = await fetch(`/api/animation-review?board=${BOARD}`, { cache: "no-store" }), data = await r.json();
    if (!r.ok) throw Error(data.error);
    comments = data.comments || [], status.textContent = "\u4E91\u7AEF\u7559\u8A00\u5DF2\u540C\u6B65", showComments();
  } catch {
    status.textContent = "\u4E91\u7AEF\u7559\u8A00\u6682\u4E0D\u53EF\u8BFB\u53D6", showComments();
  }
}
cards.addEventListener("submit", async (event) => {
  event.preventDefault();
  let form = event.target, card2 = form.closest(".card"), id = card2.id.slice(7), textarea = form.querySelector("textarea"), body = textarea.value.trim(), button = form.querySelector("button");
  if (body) {
    button.disabled = !0;
    try {
      let r = await fetch("/api/animation-review", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ board: BOARD, sceneId: id, body }) }), data = await r.json();
      if (!r.ok) throw Error(data.error);
      comments.push(data.comment), textarea.value = "", status.textContent = "\u7559\u8A00\u5DF2\u4FDD\u5B58\u5230\u4E91\u7AEF", showComments();
    } catch {
      status.textContent = "\u4FDD\u5B58\u5931\u8D25\uFF0C\u5185\u5BB9\u4ECD\u5728\u8F93\u5165\u6846";
    } finally {
      button.disabled = !1;
    }
  }
});
document.querySelector("#export").addEventListener("click", () => {
  let text = ["# \u539F\u5B50\u4E0E\u5355\u4EBA\u52A8\u4F5C \xB7 \u8BD5\u64AD\u7559\u8A00", "", ...view.flatMap((d) => [`## ${d.id} ${d.name}`, ...comments.filter((c) => c.sceneId === d.id).map((c) => `- ${c.createdAt} ${c.body.replace(/\n/g, " ")}`), ""])].join(`
`), blob = new Blob([text], { type: "text/markdown;charset=utf-8" }), url = URL.createObjectURL(blob), a = document.createElement("a");
  a.href = url, a.download = "\u8DB3\u7403\u52A8\u753B\u524D\u4E24\u5C42-\u7559\u8A00.md", a.click(), setTimeout(() => URL.revokeObjectURL(url), 1e3);
});
loadComments();
