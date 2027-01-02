// Live Preview Physics & Tempo Tuner definitions (V8.4-C.10.1+)
// At TUNING_DEFAULTS, every sim equation reduces identically to the frozen baseline.

export const TUNING_STORAGE_KEY = 'football_preview_match3d_tuning_v1';

export const TUNING_GROUPS = Object.freeze([
  { id: 'pace', title: 'A. 跑动、转身与节奏', count: 4 },
  { id: 'ball', title: 'B. 球速、高球、停球与出球', count: 8 },
  { id: 'match', title: 'C. 草皮、抢断与门将', count: 3 },
]);

export const TUNING_SPECS = Object.freeze([
  // A. Pace & Agility (4)
  {
    key: 'speedMult',
    group: 'pace',
    label: '全局跑速倍率',
    def: 1.00,
    min: 0.55,
    max: 1.35,
    step: 0.05,
    unit: '×',
    digits: 2,
    hint: '整体跑动快慢基准（调小立刻放慢比赛节奏）',
  },
  {
    key: 'buildUpPace',
    group: 'pace',
    label: '后场组织跑动比例',
    def: 0.41,
    min: 0.25,
    max: 0.85,
    step: 0.02,
    unit: '',
    digits: 2,
    hint: '调小后场倒脚更从容，调大接应更快拉开空档',
  },
  {
    key: 'dribbleRatio',
    group: 'pace',
    label: '带球速度占比基准',
    def: 0.75,
    min: 0.60,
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
    min: 0.60,
    max: 1.60,
    step: 0.05,
    unit: '×',
    digits: 2,
    hint: '调小启停更沉稳，调大更灵巧',
  },

  // B. Passing Speed, Aerial Loft, Control & First Touch (7)
  {
    key: 'passSpeedMult',
    group: 'ball',
    label: '地面传球总球速倍率',
    def: 1.00,
    min: 0.55,
    max: 1.30,
    step: 0.05,
    unit: '×',
    digits: 2,
    hint: '全局等比缩放所有贴地传球初速（调到 0.75~0.85 观赛明显更稳）',
  },
  {
    key: 'loftBias',
    group: 'ball',
    label: '高球与长传起球倾向',
    def: 1.00,
    min: 0.50,
    max: 2.50,
    step: 0.10,
    unit: '×',
    digits: 2,
    hint: '调大后大转移、长传和边路传中更爱起高空弧线球',
  },
  {
    key: 'scanDelayMult',
    group: 'ball',
    label: '出球观察/停顿耗时',
    def: 1.00,
    min: 0.25,
    max: 2.20,
    step: 0.05,
    unit: '×',
    digits: 2,
    hint: '调大放慢一脚倒脚节奏，调小出球更果断',
  },
  {
    key: 'ownPassSpeed',
    group: 'ball',
    label: '后场地面传球基速',
    def: 7.40,
    min: 4.50,
    max: 11.50,
    step: 0.15,
    unit: 'm/s',
    digits: 2,
    hint: '调小后场倒脚更柔和，调大更干脆',
  },
  {
    key: 'frontPassSpeed',
    group: 'ball',
    label: '中前场地面传球基速',
    def: 8.35,
    min: 5.00,
    max: 12.50,
    step: 0.15,
    unit: 'm/s',
    digits: 2,
    hint: '调小减少前场贴地炮弹感，调大增强直塞穿透力',
  },
  {
    key: 'passErrMult',
    group: 'ball',
    label: '传球误差倍率',
    def: 1.00,
    min: 0.20,
    max: 3.00,
    step: 0.10,
    unit: '×',
    digits: 2,
    hint: '调大增加传球偏差（在顶级豪门局也明显可见）',
  },
  {
    key: 'longPassPrec',
    group: 'ball',
    label: '长传与高球精度',
    def: 1.00,
    min: 0.40,
    max: 2.00,
    step: 0.05,
    unit: '×',
    digits: 2,
    hint: '调大后顶级传球手的长传、大转移与过顶弧线更准更刁钻（不靠防守犯傻）',
  },
  {
    key: 'hardBallSpd',
    group: 'ball',
    label: '重停失误球速门槛',
    def: 13.0,
    min: 9.0,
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
    def: 2.38,
    min: 1.60,
    max: 4.80,
    step: 0.10,
    unit: '',
    digits: 2,
    hint: '调小球滚更顺更远，调大贴地球减速更快',
  },
  {
    key: 'tackleAggro',
    group: 'match',
    label: '防守上抢与抢断强度',
    def: 1.00,
    min: 0.30,
    max: 2.00,
    step: 0.05,
    unit: '×',
    digits: 2,
    hint: '联动上抢频率与覆盖，调小更有空间，调大对抗更硬',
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
    hint: '调大门将优先找后卫短传，调小更爱开大脚长传',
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
