// Frozen Shared Catalog (Zone C — Contract Layer)
// Owned jointly by On-Pitch (球场内) and Off-Pitch (球场外) accounts.
// Do NOT change IDs, indices, or attribute scale without agreement from both sides.

export const CATALOG_VERSION = 1;

export const ATTR_SCALE = Object.freeze({
  min: 1,
  max: 10,
  defaultAttr: 5.5,
  defaultEnergy: 100,
  defaultObey: 0.9,
});

export const FORMATIONS_CATALOG = Object.freeze([
  Object.freeze({ id: 0, name: '4-3-3', roles: Object.freeze(['门将', '左后卫', '中卫A', '中卫B', '右后卫', '后腰', '左中场', '右中场', '左边锋', '中锋', '右边锋']) }),
  Object.freeze({ id: 1, name: '4-4-2', roles: Object.freeze(['门将', '左后卫', '中卫A', '中卫B', '右后卫', '左前卫', '中场A', '中场B', '右前卫', '前锋A', '前锋B']) }),
  Object.freeze({ id: 2, name: '3-5-2', roles: Object.freeze(['门将', '中卫A', '中卫B', '中卫C', '左翼卫', '中场A', '中场B', '右翼卫', '前腰', '前锋A', '前锋B']) }),
  Object.freeze({ id: 3, name: '4-2-3-1', roles: Object.freeze(['门将', '左后卫', '中卫A', '中卫B', '右后卫', '后腰A', '后腰B', '左攻击中场', '前腰', '右攻击中场', '中锋']) }),
  Object.freeze({ id: 4, name: '4-1-4-1', roles: Object.freeze(['门将', '左后卫', '中卫A', '中卫B', '右后卫', '后腰', '左前卫', '中场A', '中场B', '右前卫', '中锋']) }),
  Object.freeze({ id: 5, name: '5-4-1', roles: Object.freeze(['门将', '左后卫', '中卫A', '中卫B', '中卫C', '右后卫', '左前卫', '中场A', '中场B', '右前卫', '中锋']) }),
  Object.freeze({ id: 6, name: '4-2-2-2', roles: Object.freeze(['门将', '左后卫', '中卫A', '中卫B', '右后卫', '后腰A', '后腰B', '左前卫', '右前卫', '前锋A', '前锋B']) }),
  Object.freeze({ id: 7, name: '3-4-3', roles: Object.freeze(['门将', '中卫A', '中卫B', '中卫C', '左前卫', '中场A', '中场B', '右前卫', '左边锋', '中锋', '右边锋']) }),
  Object.freeze({ id: 8, name: '3-4-2-1', roles: Object.freeze(['门将', '中卫A', '中卫B', '中卫C', '左前卫', '中场A', '中场B', '右前卫', '左攻击中场', '右攻击中场', '中锋']) }),
  Object.freeze({ id: 9, name: '5-3-2', roles: Object.freeze(['门将', '左后卫', '中卫A', '中卫B', '中卫C', '右后卫', '左中场', '中场', '右中场', '前锋A', '前锋B']) }),
]);

export const ORDER_IDS = Object.freeze(['balanced', 'attack', 'possession', 'wing', 'counter', 'defend']);

export const ORDER_NAMES_ZH = Object.freeze({
  attack: '高位压迫',
  possession: '控球渗透',
  wing: '边路进攻',
  counter: '防守反击',
  defend: '低位固守',
  balanced: '均衡控制',
});

export const LANE_IDS = Object.freeze(['balanced', 'left', 'center', 'right']);

export const LANE_NAMES_ZH = Object.freeze({
  left: '主攻左路',
  center: '主攻中路',
  right: '主攻右路',
  balanced: '均衡通道',
});

export const ACE_SKILL_IDS = Object.freeze([
  'long_shot',
  'poacher',
  'through_pass',
  'whipped_cross',
  'aerial_king',
  'iron_wall',
  'miracle_save',
  'set_piece',
]);

export function formationById(idx) {
  const n = Number.isInteger(idx) ? idx : 0;
  return FORMATIONS_CATALOG[n] || FORMATIONS_CATALOG[0];
}
