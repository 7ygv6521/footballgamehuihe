// Standalone On-Pitch 3D Sandbox Presets (Zone A — Zero Off-Pitch Dependencies)
// Allows Account A (球场之内) to launch, test, and tune 3D matches anytime without
// needing a career save or Off-Pitch UI.

import { normalizeMatchInput } from '../../shared/match-contract.js';

const POS_BASE = [
  { pos: '门将', num: 1, attrs: [5.8, 4.5, 7.6, 6.6, 6.6, 4.5, 3.0, 5.5, 7.2, 7.2, 6.2, 8.0] },
  { pos: '左后卫', num: 3, attrs: [7.6, 6.6, 7.8, 7.1, 7.0, 6.6, 4.8, 7.2, 6.8, 7.0, 6.4, 1.0] },
  { pos: '中卫', num: 4, attrs: [6.8, 6.0, 7.5, 7.1, 6.9, 5.8, 4.4, 7.6, 7.9, 7.4, 7.8, 1.0] },
  { pos: '中卫', num: 5, attrs: [6.9, 6.1, 7.6, 7.2, 7.0, 5.9, 4.5, 7.6, 7.8, 7.4, 7.7, 1.0] },
  { pos: '右后卫', num: 2, attrs: [7.7, 6.7, 7.9, 7.1, 7.0, 6.6, 4.8, 7.2, 6.8, 7.0, 6.4, 1.0] },
  { pos: '后腰', num: 6, attrs: [7.0, 7.1, 8.0, 7.8, 7.6, 7.1, 6.2, 7.5, 7.5, 7.7, 6.8, 1.0] },
  { pos: '中场', num: 8, attrs: [7.3, 7.5, 7.9, 7.9, 7.7, 7.6, 6.9, 6.7, 6.8, 7.6, 6.2, 1.0] },
  { pos: '前腰', num: 10, attrs: [7.5, 7.7, 7.8, 8.0, 7.8, 7.8, 7.2, 6.4, 6.6, 7.7, 6.1, 1.0] },
  { pos: '左边锋', num: 11, attrs: [8.2, 8.0, 7.6, 7.4, 7.7, 8.0, 7.6, 5.5, 6.2, 7.2, 5.8, 1.0] },
  { pos: '中锋', num: 9, attrs: [7.8, 7.4, 7.5, 7.0, 7.5, 7.4, 8.2, 5.4, 7.5, 7.4, 7.7, 1.0] },
  { pos: '右边锋', num: 7, attrs: [8.2, 8.0, 7.6, 7.4, 7.7, 8.0, 7.6, 5.5, 6.2, 7.2, 5.8, 1.0] },
];

const BENCH_BASE = [
  { pos: '门将', num: 13, attrs: [5.5, 4.3, 7.4, 6.2, 6.2, 4.2, 2.8, 5.2, 7.0, 6.8, 6.0, 7.5] },
  { pos: '中卫', num: 15, attrs: [6.7, 5.9, 7.5, 6.8, 6.6, 5.6, 4.2, 7.4, 7.6, 7.1, 7.5, 1.0] },
  { pos: '边后卫', num: 12, attrs: [7.7, 6.6, 7.8, 6.9, 6.8, 6.5, 4.6, 7.0, 6.6, 6.9, 6.2, 1.0] },
  { pos: '后腰', num: 16, attrs: [6.9, 6.9, 8.0, 7.4, 7.3, 6.8, 5.9, 7.3, 7.3, 7.4, 6.6, 1.0] },
  { pos: '中场', num: 18, attrs: [7.3, 7.3, 7.8, 7.6, 7.5, 7.4, 6.7, 6.5, 6.6, 7.4, 6.0, 1.0] },
  { pos: '边锋', num: 17, attrs: [8.3, 7.9, 7.6, 7.2, 7.4, 7.9, 7.3, 5.3, 6.0, 7.0, 5.6, 1.0] },
  { pos: '中锋', num: 19, attrs: [7.9, 7.3, 7.5, 6.8, 7.3, 7.3, 7.9, 5.2, 7.3, 7.1, 7.4, 1.0] },
];

function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }

function buildSquad(side, names, ovrOffset = 0, aces = {}, custom = {}) {
  const attrMods = custom.attrMods || {};
  const footMap = custom.footMap || {};
  const mk = (list, isStarter) => list.map((tpl, idx) => {
    const raw = isStarter ? aces[idx] : null;
    const skills = Array.isArray(raw) ? raw.filter(Boolean) : (typeof raw === 'string' && raw ? [raw] : []);
    const mod = isStarter ? (attrMods[idx] || null) : null;
    return {
      uid: `sb_${side}_${isStarter ? 'xi' : 'sub'}_${idx}`,
      num: tpl.num,
      name: names[idx] || `${side === 0 ? '主' : '客'}#${tpl.num}`,
      primaryPos: tpl.pos,
      foot: (isStarter && footMap[idx]) ? footMap[idx] : ((idx === 1 || idx === 8) ? '左脚' : '右脚'),
      age: 24 + (idx % 6),
      attributes: tpl.attrs.map((v, k) => (k === 11 && tpl.pos !== '门将') ? 1.0 : Number(clamp(v + ovrOffset + (mod ? (mod[k] || 0) : 0), 2.0, 9.8).toFixed(1))),
      energy: 1.0,
      preEnergy: 100,
      relation: 82,
      formTier: 0,
      aceSkill: skills[0] || null,
      skills,
      isKeeper: tpl.pos === '门将',
      isStarter,
    };
  });
  return {
    xi: mk(POS_BASE, true),
    bench: mk(BENCH_BASE, false),
  };
}

const NAMES_MCI = ['埃德森', '格瓦迪奥尔', '迪亚斯', '阿坎吉', '沃克', '罗德里', '德布劳内', 'B席', '福登', '哈兰德', '萨维尼奥'];
const NAMES_ARS = ['拉亚', '卡拉菲奥里', '加布里埃尔', '萨利巴', '本怀特', '赖斯', '厄德高', '哈弗茨', '马丁内利', '热苏斯', '萨卡'];
const NAMES_BAR = ['特尔施特根', '巴尔德', '阿劳霍', '库巴西', '孔德', '德容', '佩德里', '奥尔莫', '拉菲尼亚', '莱万', '亚马尔'];
const NAMES_RMA = ['库尔图瓦', '门迪', '吕迪格', '米利唐', '卡瓦哈尔', '巴尔韦德', '贝林厄姆', '莫德里奇', '维尼修斯', '姆巴佩', '罗德里戈'];
const NAMES_MID_A = ['门将A', '左卫A', '中卫A1', '中卫A2', '右卫A', '后腰A', '中场A1', '前腰A', '左锋A', '中锋A', '右锋A'];
const NAMES_MID_B = ['门将B', '左卫B', '中卫B1', '中卫B2', '右卫B', '后腰B', '中场B1', '前腰B', '左锋B', '中锋B', '右锋B'];

export const SANDBOX_PRESETS = Object.freeze([
  {
    id: 'peak_mci_ars',
    label: '巅峰对决 · 曼城 1.0 vs 阿森纳 1.0',
    desc: '满默契 3-2-5 五走廊围攻 vs 高位联防压迫',
    build(seed = 202701) {
      const h = buildSquad(0, NAMES_MCI, 1.00, {
        0: ['sweeper_gk'],
        2: ['slide_reaper'],
        5: ['iron_wall', 'press_resist'],
        6: ['through_pass', 'trivela_switch'],
        7: ['press_resist'],
        8: ['finesse_curler'],
        9: ['poacher', 'aerial_king'],
        10: ['ankle_breaker', 'turbo_surge'],
      });
      const a = buildSquad(1, NAMES_ARS, 1.00, {
        0: ['sweeper_gk'],
        2: ['aerial_king'],
        3: ['iron_wall', 'slide_reaper'],
        5: ['iron_wall', 'press_resist'],
        6: ['through_pass', 'trivela_switch'],
        7: ['aerial_king'],
        8: ['turbo_surge'],
        9: ['poacher', 'ankle_breaker'],
        10: ['whipped_cross', 'finesse_curler'],
      });
      return normalizeMatchInput({
        mode: 'sandbox',
        seed,
        fixtureId: 'sandbox_peak_mci_ars',
        competitionLabel: '3D 沙盒 · 英超争冠巅峰对决',
        stakesBadge: '满默契 1.0 vs 1.0',
        clubIds: ['mci', 'ars'],
        clubNames: ['天蓝曼城', '北伦敦枪手'],
        humanSide: 0,
        aiSides: [false, true],
        aiCoachLevels: [3, 3],
        kits: [
          { code: 'MCI', shirt: '#6cabdd', trim: '#ffffff', shorts: '#ffffff', socks: '#6cabdd', ink: '#0b2540', crest: '#1c4f7a', gk: '#f59e0b', accent: '#38bdf8', isLight: false },
          { code: 'ARS', shirt: '#db1f2a', trim: '#ffffff', shorts: '#ffffff', socks: '#db1f2a', ink: '#ffffff', crest: '#9e131c', gk: '#20cb89', accent: '#ef4444', isLight: false },
        ],
        rosters: [h.xi, a.xi],
        benches: [h.bench, a.bench],
        shapes: [0, 3],
        orders: ['possession', 'attack'],
        lanes: ['balanced', 'balanced'],
        authority: [0.90, 0.90],
        teamCohesion: [1.0, 1.0],
        matchContext: [{ targetDiff: 0, stakes: 0.95, label: '争冠天王山' }, { targetDiff: 0, stakes: 0.95, label: '争冠天王山' }],
        halfSecs: 120,
      });
    },
  },
  {
    id: 'peak_bar_rma',
    label: '国家德比 · 巴萨 1.0 vs 皇马 1.0',
    desc: '极致传控渗透 vs 犀利防反推进',
    build(seed = 202702) {
      // [run, carry, stamina, pass, control, dribble, shoot, press, strength, mental, head, keep]
      const h = buildSquad(0, NAMES_BAR, 1.00, {
        0: ['sweeper_gk'],
        2: ['aerial_king', 'slide_reaper'],
        5: ['press_resist', 'through_pass'],
        6: ['through_pass', 'press_resist'],
        7: ['press_resist', 'finesse_curler'],
        8: ['whipped_cross', 'turbo_surge'],
        9: ['poacher', 'aerial_king'],
        10: ['ankle_breaker', 'finesse_curler'],
      }, {
        footMap: { 8: '左脚', 10: '左脚' },
        attrMods: {
          0: [0, 0.4, 0, 0.8, 0.8, 0, 0, 0, 0, 0.5, 0, 0.1],           // Ter Stegen: elite ball-playing sweeper GK
          1: [0.6, 0.5, 0.2, 0.2, 0.3, 0.4, 0, 0, -0.3, 0.1, -0.4, 0], // Balde: rapid overlapping LB
          2: [0.5, 0, 0.2, -0.3, -0.2, 0, 0, 0.4, 0.6, 0, 0.5, 0],     // Araujo: physical recovery stopper
          3: [-0.2, 0.3, 0, 0.9, 0.8, 0.3, 0, 0.1, -0.4, 0.8, -0.3, 0],// Cubarsi: La Masia line-breaking passer CB
          5: [0.2, 0.5, 0.2, 0.8, 0.9, 0.6, -0.2, 0, -0.3, 0.7, -0.5, 0], // De Jong: press-resistant Rondo pivot
          6: [-0.1, 0.2, 0.1, 0.9, 1.0, 0.6, -0.1, 0.1, -0.6, 0.9, -0.8, 0], // Pedri: pure Tiki-Taka metronome
          7: [0, 0.2, 0, 0.7, 0.9, 0.5, 0.3, 0, -0.5, 0.7, -0.6, 0],   // Olmo: tight-pocket combination #10
          8: [0.3, 0.3, 0.5, 0.2, 0.1, 0.1, 0.3, 0.5, 0, 0.2, -0.2, 0],// Raphinha: relentless inside-left runner
          9: [-0.4, -0.2, -0.1, 0.4, 0.6, 0, 0.6, 0, 0.4, 0.7, 0.5, 0],// Lewandowski: clinical box target & link-up #9
          10: [0.2, 0.4, 0, 0.7, 0.8, 0.8, 0.1, -0.2, -0.6, 0.6, -0.7, 0], // Yamal: left-footed La Masia Rondo & dribble prodigy
        },
      });
      const a = buildSquad(1, NAMES_RMA, 1.00, {
        0: ['miracle_save'],
        2: ['iron_wall', 'aerial_king'],
        5: ['long_shot', 'turbo_surge'],
        6: ['poacher', 'press_resist'],
        7: ['trivela_switch', 'through_pass'],
        8: ['ankle_breaker', 'turbo_surge'],
        9: ['poacher', 'turbo_surge'],
        10: ['finesse_curler'],
      }, {
        attrMods: {
          0: [-0.3, -0.3, 0, -0.2, -0.1, 0, 0, 0, 0.4, 0.4, 0.5, 0.5], // Courtois: giant shot-stopping wall
          2: [0.6, 0.1, 0.3, -0.2, -0.2, 0, 0, 0.4, 0.6, 0.1, 0.4, 0], // Rudiger: high-speed physical duel monster
          3: [0.5, 0.2, 0.2, 0, 0, 0.1, 0, 0.3, 0.3, 0, 0.3, 0],       // Militao: athletic recovery CB
          5: [0.7, 0.7, 0.8, 0, 0, 0.1, 0.7, 0.5, 0.4, 0.2, 0.1, 0],   // Valverde: box-to-box engine & thunderbolt shooter
          6: [0.3, 0.5, 0.5, 0.1, 0.4, 0.4, 0.7, 0.3, 0.6, 0.5, 0.5, 0], // Bellingham: athletic surging box-crasher
          7: [-0.5, -0.2, -0.3, 0.8, 0.8, 0.3, 0, -0.1, -0.5, 0.9, -0.6, 0], // Modric: outside-of-boot counter launcher
          8: [0.6, 0.7, 0.3, -0.1, 0.3, 0.8, 0.3, -0.2, -0.1, 0, -0.3, 0], // Vinicius Jr: explosive 1v1 counter winger
          9: [0.9, 0.8, 0.2, 0, 0.3, 0.6, 0.6, -0.4, 0.1, 0.3, -0.2, 0], // Mbappe: 36km/h transition breakaway lethal striker
          10: [0.3, 0.4, 0.2, 0.2, 0.4, 0.4, 0.3, 0.1, -0.2, 0.3, -0.2, 0], // Rodrygo: smooth counter combination forward
        },
      });
      return normalizeMatchInput({
        mode: 'sandbox',
        seed,
        fixtureId: 'sandbox_peak_bar_rma',
        competitionLabel: '3D 沙盒 · 西班牙国家德比',
        stakesBadge: '满默契 1.0 vs 1.0',
        clubIds: ['bar', 'rma'],
        clubNames: ['红蓝巴萨', '白衣皇马'],
        humanSide: 0,
        aiSides: [false, true],
        aiCoachLevels: [3, 3],
        aiCoachProfiles: [
          { level: 3, philosophy: 'possession', stubbornness: 0.86, riskAppetite: 0.62, temperament: 0.42, subHabit: 'trust_xi', preferredFormation: 0, title: '传控宗师' },
          { level: 3, philosophy: 'counter', stubbornness: 0.86, riskAppetite: 0.56, temperament: 0.34, subHabit: 'trust_xi', preferredFormation: 0, title: '防反大师' },
        ],
        kits: [
          { code: 'BAR', shirt: '#1d428a', trim: '#a50044', shorts: '#1d428a', socks: '#a50044', ink: '#ffed02', crest: '#a50044', gk: '#20cb89', accent: '#c81d4e', isLight: false },
          { code: 'RMA', shirt: '#f5f6f8', trim: '#d4af37', shorts: '#f5f6f8', socks: '#f5f6f8', ink: '#1a2438', crest: '#c8a234', gk: '#ffb11a', accent: '#d4af37', isLight: true },
        ],
        rosters: [h.xi, a.xi],
        benches: [h.bench, a.bench],
        shapes: [0, 0],
        orders: ['possession', 'counter'],
        lanes: ['balanced', 'balanced'],
        authority: [0.90, 0.90],
        teamCohesion: [1.0, 1.0],
        matchContext: [{ targetDiff: 0, stakes: 1.0, label: '国家德比' }, { targetDiff: 0, stakes: 1.0, label: '国家德比' }],
        halfSecs: 120,
      });
    },
  },
  {
    id: 'strong_vs_weak',
    label: '强弱对话 · 曼城豪门 vs 保级升班马',
    desc: '满默契顶级豪门围攻 vs 弱旅低位死守偷反击',
    build(seed = 202706) {
      const h = buildSquad(0, NAMES_MCI, 1.00, {
        0: ['sweeper_gk'],
        2: ['slide_reaper'],
        5: ['iron_wall', 'press_resist'],
        6: ['through_pass', 'trivela_switch'],
        7: ['press_resist'],
        8: ['finesse_curler'],
        9: ['poacher', 'aerial_king'],
        10: ['ankle_breaker', 'turbo_surge'],
      });
      const a = buildSquad(1, ['福斯特', '泰勒', '奥谢', '拜尔', '罗伯茨', '库伦', '布朗希尔', '贝尔格', '奥多贝尔', '阿姆杜尼', '福法纳'], -1.15, {
        0: ['miracle_save'],
      });
      return normalizeMatchInput({
        mode: 'sandbox',
        seed,
        fixtureId: 'sandbox_strong_vs_weak',
        competitionLabel: '3D 沙盒 · 豪门围攻 vs 保级弱旅',
        stakesBadge: '强队 0.95 vs 弱旅 0.45',
        clubIds: ['mci', 'bur'],
        clubNames: ['天蓝曼城', '保级升班马'],
        humanSide: 0,
        aiSides: [false, true],
        aiCoachLevels: [3, 1],
        kits: [
          { code: 'MCI', shirt: '#6cabdd', trim: '#ffffff', shorts: '#ffffff', socks: '#6cabdd', ink: '#0b2540', crest: '#1c4f7a', gk: '#f59e0b', accent: '#38bdf8', isLight: false },
          { code: 'BUR', shirt: '#6c1d45', trim: '#99d6ea', shorts: '#ffffff', socks: '#6c1d45', ink: '#ffffff', crest: '#521333', gk: '#22c55e', accent: '#a8326a', isLight: false },
        ],
        rosters: [h.xi, a.xi],
        benches: [h.bench, a.bench],
        shapes: [0, 5],
        orders: ['possession', 'defend'],
        lanes: ['balanced', 'balanced'],
        authority: [0.90, 0.60],
        teamCohesion: [0.95, 0.45],
        matchContext: [{ targetDiff: 1, stakes: 0.85, label: '争冠必胜局' }, { targetDiff: 0, stakes: 0.90, label: '死守保级分' }],
        halfSecs: 120,
      });
    },
  },
  {
    id: 'cohesion_gap',
    label: '默契红利对比 · 同阵容 1.0 vs 0.55',
    desc: '完全相同的中游阵容，直观检验满默契 Route 2 体系压制',
    build(seed = 202703) {
      const h = buildSquad(0, NAMES_MID_A, 0.0, {});
      const a = buildSquad(1, NAMES_MID_B, 0.0, {});
      return normalizeMatchInput({
        mode: 'sandbox',
        seed,
        fixtureId: 'sandbox_cohesion_gap',
        competitionLabel: '3D 沙盒 · 纯默契红利对照',
        stakesBadge: '1.00 vs 0.55',
        clubIds: ['coh100', 'coh055'],
        clubNames: ['满默契体系队', '普通中游队'],
        humanSide: 0,
        aiSides: [false, true],
        aiCoachLevels: [2, 2],
        kits: [
          { code: 'MAX', shirt: '#0d9488', trim: '#ffffff', shorts: '#115e59', socks: '#0d9488', ink: '#ffffff', crest: '#0f766e', gk: '#ffb11a', accent: '#14b8a6', isLight: false },
          { code: 'MID', shirt: '#e11d48', trim: '#ffffff', shorts: '#1f2937', socks: '#e11d48', ink: '#ffffff', crest: '#9f1239', gk: '#20cb89', accent: '#f43f5e', isLight: false },
        ],
        rosters: [h.xi, a.xi],
        benches: [h.bench, a.bench],
        shapes: [0, 0],
        orders: ['possession', 'possession'],
        lanes: ['balanced', 'balanced'],
        authority: [0.85, 0.72],
        teamCohesion: [1.0, 0.55],
        matchContext: [{ targetDiff: 0, stakes: 0.65 }, { targetDiff: 0, stakes: 0.65 }],
        halfSecs: 120,
      });
    },
  },
  {
    id: 'mid_table',
    label: '中游均势基线 · 0.55 vs 0.55',
    desc: '顶级联赛中游对决，校验 V5.3 基线节奏与零回归',
    build(seed = 202704) {
      const h = buildSquad(0, NAMES_MID_A, 0.0, {});
      const a = buildSquad(1, NAMES_MID_B, 0.0, {});
      return normalizeMatchInput({
        mode: 'sandbox',
        seed,
        fixtureId: 'sandbox_mid_table',
        competitionLabel: '3D 沙盒 · 英超中游均势战',
        stakesBadge: '0.55 vs 0.55',
        clubIds: ['mid0', 'mid1'],
        clubNames: ['红盾联队', '蓝海竞技'],
        humanSide: 0,
        aiSides: [false, true],
        aiCoachLevels: [2, 2],
        rosters: [h.xi, a.xi],
        benches: [h.bench, a.bench],
        shapes: [1, 3],
        orders: ['balanced', 'balanced'],
        lanes: ['balanced', 'balanced'],
        authority: [0.70, 0.70],
        teamCohesion: [0.55, 0.55],
        matchContext: [{ targetDiff: 0, stakes: 0.5 }, { targetDiff: 0, stakes: 0.5 }],
        halfSecs: 120,
      });
    },
  },
  {
    id: 'must_win',
    label: '生死战紧迫度 · 主队必须净胜 2 球',
    desc: '测试外部 matchContext 传入 targetDiff=+2 时的尾段全员压上',
    build(seed = 202705) {
      const h = buildSquad(0, NAMES_MID_A, 0.35, { 9: 'poacher' });
      const a = buildSquad(1, NAMES_MID_B, 0.15, { 0: 'miracle_save' });
      return normalizeMatchInput({
        mode: 'sandbox',
        seed,
        fixtureId: 'sandbox_must_win',
        competitionLabel: '3D 沙盒 · 末轮必须净胜 2 球生死战',
        stakesBadge: '目标净胜 +2',
        clubIds: ['urg0', 'urg1'],
        clubNames: ['绝境反扑队', '铁桶守分队'],
        humanSide: 0,
        aiSides: [false, true],
        aiCoachLevels: [2, 2],
        kits: [
          { code: 'URG', shirt: '#f97316', trim: '#ffffff', shorts: '#1f2937', socks: '#f97316', ink: '#ffffff', crest: '#c2410c', gk: '#20cb89', accent: '#fb923c', isLight: false },
          { code: 'DEF', shirt: '#1e3a8a', trim: '#e2e8f0', shorts: '#0f172a', socks: '#1e3a8a', ink: '#ffffff', crest: '#172554', gk: '#ffb11a', accent: '#3b82f6', isLight: false },
        ],
        rosters: [h.xi, a.xi],
        benches: [h.bench, a.bench],
        shapes: [0, 5],
        orders: ['attack', 'defend'],
        lanes: ['balanced', 'balanced'],
        authority: [0.82, 0.78],
        teamCohesion: [0.78, 0.72],
        matchContext: [{ targetDiff: 2, stakes: 0.98, label: '必须净胜2球' }, { targetDiff: 0, stakes: 0.85, label: '保平即出线' }],
        halfSecs: 120,
      });
    },
  },
]);

export function buildSandboxMatchInput(presetId = 'peak_mci_ars', seed) {
  const preset = SANDBOX_PRESETS.find(p => p.id === presetId) || SANDBOX_PRESETS[0];
  return preset.build(seed ?? (202700 + Math.floor(Math.random() * 9000)));
}
