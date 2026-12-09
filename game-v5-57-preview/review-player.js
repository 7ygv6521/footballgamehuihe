// src/frame-review/fixture.js
function decodeFixture(data) {
  const values = data.nodes.map(([t, rows]) => t === "record" ? JSON.parse(rows) : t === "map" ? /* @__PURE__ */ new Map() : t === "set" ? /* @__PURE__ */ new Set() : t === "array" ? [] : {});
  const value = (x) => !Array.isArray(x) ? x : typeof x[0] === "number" ? values[x[0]] : x[0] === "undefined" ? void 0 : Number(x[0]);
  data.nodes.forEach(([t, rows], i) => {
    const target = values[i];
    if (t === "record") return;
    if (t === "map") for (const [k, v] of rows) target.set(value(k), value(v));
    else if (t === "set") for (const x of rows) target.add(value(x));
    else if (t === "array") for (const x of rows) target.push(value(x));
    else for (const [k, v] of rows) Object.defineProperty(target, k, { value: value(v), enumerable: true, writable: true, configurable: true });
  });
  return value(data.root);
}

// src/game/routines/snapshot.js
var id = (p2) => p2.side + "-" + p2.num;
var rosters = /* @__PURE__ */ new WeakMap();
function restore(g, cp, { history = cp.history, preserve = [] } = {}) {
  const saved = Object.fromEntries(preserve.map((k) => [k, g.state[k]])), a = cp.graph, players = rosters.get(g) || /* @__PURE__ */ new Map(), roots = [[a.state, g.state], [a.teams, g.teams], [a.benches, g.benches]];
  for (const p2 of [...g.teams.flat(), ...g.benches.flat()]) players.set(id(p2), p2);
  rosters.set(g, players);
  for (let side = 0; side < 2; side++) for (const group of ["teams", "benches"]) {
    roots.push([a[group][side], g[group][side]]);
    for (const p2 of a[group][side]) {
      const original = players.get(id(p2));
      if (!original) throw Error("Missing snapshot player " + id(p2));
      roots.push([p2, original]);
    }
  }
  const map = new Map(roots), filled = /* @__PURE__ */ new Set();
  function copy(v) {
    if (v === null || typeof v !== "object") return v;
    if (map.has(v)) {
      if (filled.has(v)) return map.get(v);
    } else map.set(v, v instanceof Map ? /* @__PURE__ */ new Map() : v instanceof Set ? /* @__PURE__ */ new Set() : Array.isArray(v) ? [] : {});
    filled.add(v);
    const out = map.get(v);
    if (v instanceof Map) {
      out.clear();
      for (const [k, q] of v) out.set(copy(k), copy(q));
    } else if (v instanceof Set) {
      out.clear();
      for (const q of v) out.add(copy(q));
    } else {
      for (const k of Object.keys(out)) if (!(k in v)) delete out[k];
      for (const [k, q] of Object.entries(v)) out[k] = copy(q);
      if (Array.isArray(v)) out.length = v.length;
    }
    return out;
  }
  for (const [v] of roots) copy(v);
  g.state.actionHistory = history.slice();
  Object.assign(g.state, saved);
}

// src/game/config/pitch.default.js
var PITCH = Object.freeze({ columns: 21, rows: 13, width: 116.052631578947, height: 80.3636363636364 });
var PITCH_COLS = PITCH.columns;
var PITCH_ROWS = PITCH.rows;
var PITCH_CW = PITCH.width / PITCH_COLS;
var PITCH_CH = PITCH.height / PITCH_ROWS;

// src/game/player-motions.js
var CELL = { x: PITCH_CW, y: 80.3636363636364 / PITCH_ROWS };
var clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
var mix = (a, b, t) => a + (b - a) * clamp(t);
var phase = (t, a, b) => clamp((t - a) / (b - a));
var p = (x, y = 40.1818181818182, z = 0.12) => ({ x, y, z });
var lerp = (a, b, q) => p(mix(a.x, b.x, q), mix(a.y, b.y, q), mix(a.z ?? 0.12, b.z ?? 0.12, q));
var distance = (a, b) => Math.hypot(b.x - a.x, b.y - a.y);
var unit = (a, b) => {
  const d = distance(a, b) || 1;
  return { x: (b.x - a.x) / d, y: (b.y - a.y) / d };
};
var offset = (a, v, d) => p(a.x + v.x * d, a.y + v.y * d);
var hermite = (q, m0, m1) => {
  q = clamp(q);
  return (q * q * q - 2 * q * q + q) * m0 + (-2 * q * q * q + 3 * q * q) + (q * q * q - q * q) * m1;
};
var pulse = (t, c, w = 0.09) => Math.exp(-(((t - c) / w) ** 2));
var poses = {
  stand: { lean: 0, bob: 0, width: 1, sway: 0, head: 0 },
  ready: { lean: 6, bob: -0.06, width: 1, sway: 0, head: 0.08 },
  touch: { lean: 14, bob: -0.05, width: 0.94, sway: 0, head: -0.06 },
  cushion: { lean: -8, bob: -0.11, width: 1.06, sway: 0, head: 0.09 },
  turn: { lean: 3, bob: -0.05, width: 0.65, sway: 0, head: 0.09 },
  shield: { lean: -12, bob: -0.12, width: 0.76, sway: 0, head: 0.1 },
  challenge: { lean: 22, bob: -0.12, width: 0.96, sway: 0, head: -0.09 },
  beaten: { lean: -23, bob: -0.09, width: 0.88, sway: 0, head: 0.15 },
  brake: { lean: -9, bob: -0.1, width: 1, sway: 0, head: 0.1 },
  shotSet: { lean: -12, bob: -0.11, width: 0.87, sway: 0, head: 0.06 },
  strike: { lean: 25, bob: -0.02, width: 0.94, sway: 0, head: -0.12 },
  follow: { lean: 30, bob: 0.05, width: 1, sway: 0, head: -0.1 },
  hold: { lean: 2, bob: -0.05, width: 1.03, sway: 0, head: 0 },
  observe: { lean: 2, bob: 0, width: 0.95, sway: 0, head: 0.12 }
};
function blend(a, b, q) {
  a = typeof a === "string" ? poses[a] : a;
  b = typeof b === "string" ? poses[b] : b;
  return Object.fromEntries(Object.keys(poses.stand).map((k) => [k, mix(a[k] ?? 0, b[k] ?? 0, q)]));
}
function running(t, speed = 1) {
  return { ...poses.ready, lean: 9, bob: 0.055 * Math.sin(t * 20 * speed), head: -0.045 * Math.sin(t * 20 * speed), width: 0.97 };
}
function face(v) {
  return Math.abs(v.x) > 0.1 ? Math.sign(v.x) : 1;
}
function strokePose(t, touches) {
  let q = 0;
  for (const c of touches) q = Math.max(q, pulse(t, c, 0.075));
  return blend(running(t), poses.touch, q);
}
function dribble(points, start, end, { initialSlope = 0, startBall = null, endBall = null } = {}) {
  const lengths = points.slice(1).map((v, i) => distance(points[i], v));
  const length = lengths.reduce((a, b) => a + b, 0);
  const touches = [start];
  for (const l of lengths) touches.push(touches.at(-1) + (end - start) * l / length);
  const ballPoints = points.map((v, i) => {
    const tangent = unit(points[Math.min(i, points.length - 2)], points[Math.min(i + 1, points.length - 1)]), front = offset(v, tangent, 0.9);
    const side = Math.abs(tangent.x) < 0.45 ? 0.75 : 0;
    return p(front.x - tangent.y * side, front.y + tangent.x * side);
  });
  if (startBall) ballPoints[0] = { ...startBall, z: startBall.z || 0 };
  if (endBall) ballPoints[ballPoints.length - 1] = { ...endBall, z: 0 };
  function sample(t) {
    let i = 0;
    while (i < points.length - 2 && t >= touches[i + 1]) i++;
    const q = phase(t, touches[i], touches[i + 1]);
    const root = lerp(points[i], points[i + 1], hermite(q, i === 0 ? initialSlope : 1, i === points.length - 2 ? 0 : 1));
    const ball = lerp(ballPoints[i], ballPoints[i + 1], hermite(q, 1.85, i === points.length - 2 ? 0 : 0.2));
    return { root, ball, pose: t < start ? poses.ready : t > end ? poses.stand : strokePose(t, touches.slice(0, -1)), facing: face(unit(points[i], points[i + 1])) };
  }
  return {
    sample,
    touches,
    endBall: ballPoints.at(-1),
    endRoot: points.at(-1),
    samplerSpec: {
      kind: "dribble",
      points: points.map((v) => ({ ...v })),
      start,
      end,
      options: { initialSlope, startBall: startBall ? { ...startBall } : null, endBall: endBall ? { ...endBall } : null }
    }
  };
}

// src/game/presentation/continuous-transfer.js
function visit(root, mode) {
  const seen = /* @__PURE__ */ new WeakSet();
  function walk(value, path) {
    if (!value || typeof value !== "object" || seen.has(value)) return;
    seen.add(value);
    if (value.samplerSpec?.kind === "dribble") {
      if (mode === "pack") {
        if (typeof value.sample !== "function") throw Error("Missing dribble sampler before transfer");
        delete value.sample;
      } else if (mode === "unpack") value.sample = dribble(
        value.samplerSpec.points,
        value.samplerSpec.start,
        value.samplerSpec.end,
        value.samplerSpec.options
      ).sample;
    }
    if (value instanceof Map) {
      for (const [key, item] of value) {
        walk(key, `${path}.mapKey`);
        walk(item, `${path}.mapValue`);
      }
      return;
    }
    if (value instanceof Set) {
      for (const item of value) walk(item, `${path}.setValue`);
      return;
    }
    for (const [key, item] of Object.entries(value)) {
      if (typeof item === "function") {
        if (mode === "unpack" && key === "sample" && value.samplerSpec?.kind === "dribble") continue;
        throw Error(`Unregistered function in playback snapshot: ${path}.${key}`);
      }
      walk(item, `${path}.${key}`);
    }
  }
  walk(root, "transfer");
  return root;
}
var unpackPlaybackTransfer = (value) => visit(value, "unpack");

// src/frame-review/player.js
var notify = (status, details = {}) => parent.postMessage({ kind: "frame-review", status, ...details }, location.origin);
try {
  let observe = function() {
    if (state.runtimeFailure) {
      window.reviewFrozen = true;
      notify("error", { message: "\u7247\u6BB5\u8FD0\u884C\u51FA\u9519" });
      return;
    }
    if (state.actionHistory.length >= start + 2 || state.phase === "end" || performance.now() > deadline) {
      window.reviewFrozen = true;
      const record = state.actionHistory[start];
      const result = record && { action: record.action, outcome: record.result?.outcome, landing: record.result?.landing };
      window.reviewCheck.result = result;
      notify("ended", { result });
      return;
    }
    requestAnimationFrame(observe);
  };
  const key = new URLSearchParams(location.search).get("clip");
  if (!/^[a-z_]+$/.test(key || "")) throw Error("\u7247\u6BB5\u540D\u79F0\u65E0\u6548");
  const suffix = location.pathname.includes("/reference/") ? ".json.gz" : ".preview.json.gz";
  const response = await fetch(new URL("./fixtures/" + key + suffix, import.meta.url));
  if (!response.ok) throw Error("\u7247\u6BB5\u4E0B\u8F7D\u5931\u8D25");
  const stream = response.body.pipeThrough(new DecompressionStream("gzip"));
  const data = unpackPlaybackTransfer(decodeFixture(await new Response(stream).json()));
  const { game } = await import(document.querySelector('script[src*="main.js"]').src);
  restore(game, data.source);
  game.v453SyncConfiguration();
  game.importRoutineRuntime(data.routineState);
  const state = game.state, first = state.event, start = state.actionHistory.length;
  let nextSeed = data.seed;
  const post = Worker.prototype.postMessage;
  Worker.prototype.postMessage = function(message, ...args) {
    if (message?.source) {
      message = { ...message, seed: nextSeed };
      nextSeed = Math.imul(nextSeed, 1664525) + 1013904223 >>> 0;
    }
    return post.call(this, message, ...args);
  };
  game.render();
  const plan = { round: state.round, event: start + 1, type: first.type, outcome: first.result.outcome, actor: first.actor.num, target: first.result.landing, contact: first.contact?.time ?? null };
  window.reviewCheck = { plan, startedAt: performance.now() };
  notify("playing", { plan });
  const deadline = performance.now() + 18e3;
  requestAnimationFrame(observe);
} catch (error) {
  window.reviewFrozen = true;
  notify("error", { message: String(error.message || error) });
}
