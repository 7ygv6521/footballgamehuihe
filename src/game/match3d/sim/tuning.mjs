// Live Preview Physics & Tempo Tuner definitions (V8.4-C.10.1+)
// At TUNING_DEFAULTS, every sim equation reduces identically to the frozen baseline.

export const TUNING_STORAGE_KEY = 'football_preview_match3d_tuning_v1';

export const TUNING_GROUPS = Object.freeze([
  { id: 'pace', title: 'A. 跑动、转身与节奏', count: 4 },
  { id: 'ball', title: 'B. 出球、停球与带球', count: 5 },
  { id: 'match', title: 'C. 草皮、抢断与门将', count: 3 },
]);

export const TUNING_SPECS = Object.freeze([
  // A. Pace & Agility (4)
  {
    key: 'speedMult',
    group: 'pace',
    label: '全局跑速倍率',
    def: 1.00,
    min: 0.70,
    max: 1.30,
    step: 0.02,
    unit: '×',
    digits: 2,
    hint: '整体跑动快慢基准',
  },
  {
    key: 'buildUpPace',
    group: 'pace',
    label: '后场组织跑动比例',
    def: 0.41,
    min: 0.30,
    max: 0.85,
    step: 0.01,
    unit: '',
    digits: 2,
    hint: '调大后后场接应更快拉开空档',
  },
  {
    key: 'dribbleRatio',
    group: 'pace',
    label: '带球速度占比基准',
    def: 0.75,
    min: 0.65,
    max: 0.95,
    step: 0.01,
    unit: '',
    digits: 2,
    hint: '调大后带球推进更利索',
  },
  {
    key: 'agilityMult',
    group: 'pace',
    label: '启停加速与转身灵活度',
    def: 1.00,
    min: 0.70,
    max: 1.60,
    step: 0.05,
    unit: '×',
    digits: 2,
    hint: '调大减少发僵笨重感',
  },

  // B. Passing, Control & First Touch (5)
  {
    key: 'scanDelayMult',
    group: 'ball',
    label: '出球观察/犹豫耗时',
    def: 1.00,
    min: 0.25,
    max: 1.50,
    step: 0.05,
    unit: '×',
    digits: 2,
    hint: '调小立刻减少原地发呆、出球更果断',
  },
  {
    key: 'ownPassSpeed',
    group: 'ball',
    label: '后场地面传球初速',
    def: 7.85,
    min: 6.50,
    max: 13.00,
    step: 0.15,
    unit: 'm/s',
    digits: 2,
    hint: '调大后场短传更干脆不易被断',
  },
  {
    key: 'frontPassSpeed',
    group: 'ball',
    label: '中前场地面传球初速',
    def: 8.95,
    min: 7.00,
    max: 14.00,
    step: 0.15,
    unit: 'm/s',
    digits: 2,
    hint: '调大增强前场直塞穿透力',
  },
  {
    key: 'passErrMult',
    group: 'ball',
    label: '传球误差倍率',
    def: 1.00,
    min: 0.20,
    max: 1.50,
    step: 0.05,
    unit: '×',
    digits: 2,
    hint: '调小大幅减少传偏出界与糙哥失误',
  },
  {
    key: 'hardBallSpd',
    group: 'ball',
    label: '重停失误球速门槛',
    def: 13.0,
    min: 10.0,
    max: 22.0,
    step: 0.5,
    unit: 'm/s',
    digits: 1,
    hint: '调大后常规地面球不易停远',
  },

  // C. Turf, Tackling & GK (3)
  {
    key: 'turfDrag',
    group: 'match',
    label: '草皮滚动阻力',
    def: 3.08,
    min: 1.80,
    max: 4.50,
    step: 0.08,
    unit: '',
    digits: 2,
    hint: '调小球滚更顺更远，调大停更快',
  },
  {
    key: 'tackleAggro',
    group: 'match',
    label: '防守上抢与抢断强度',
    def: 1.00,
    min: 0.40,
    max: 1.50,
    step: 0.05,
    unit: '×',
    digits: 2,
    hint: '调小后场持球更有空间不易秒丢',
  },
  {
    key: 'gkShortPref',
    group: 'match',
    label: '门将坚持短传权重',
    def: 1.00,
    min: 0.00,
    max: 2.00,
    step: 0.10,
    unit: '×',
    digits: 2,
    hint: '调大门将优先找后卫短传少大脚',
  },
]);

export const TUNING_DEFAULTS = Object.freeze(
  Object.fromEntries(TUNING_SPECS.map(s => [s.key, s.def]))
);

export function normalizeTuning(raw) {
  const out = {};
  for (const s of TUNING_SPECS) {
    const v = Number(raw?.[s.key]);
    if (Number.isFinite(v)) {
      const clamped = Math.max(s.min, Math.min(s.max, v));
      out[s.key] = Number(clamped.toFixed(s.digits));
    } else {
      out[s.key] = s.def;
    }
  }
  return out;
}

export function countModifiedTuning(t) {
  let n = 0;
  for (const s of TUNING_SPECS) {
    const v = Number(t?.[s.key]);
    if (Number.isFinite(v) && Math.abs(v - s.def) > 1e-6) n++;
  }
  return n;
}

export function formatTuningSummary(t) {
  const norm = normalizeTuning(t);
  const changed = TUNING_SPECS
    .filter(s => Math.abs(norm[s.key] - s.def) > 1e-6)
    .map(s => `${s.label}(${s.key}): ${s.def} -> ${norm[s.key]}${s.unit}`);
  const header = changed.length
    ? `【预览调参方案 · 已调 ${changed.length} 项】\n${changed.join('\n')}\n\n`
    : `【预览调参方案 · 当前均为默认值】\n\n`;
  return header + JSON.stringify(norm);
}
