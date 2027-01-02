// Frozen Match Contract (Zone C — Contract Layer)
// Defines the strict, versioned boundary between:
//   - Zone A (On-Pitch / 球场之内): src/game/match3d/, src/game/audio/
//   - Zone B (Off-Pitch / 球场之外): src/game/competition/, src/game/coach/, src/game/data/
//
// ZERO imports from competition/, coach/, data/, or match3d/ are allowed here.

import {
  ATTR_SCALE,
  FORMATIONS_CATALOG,
  ORDER_IDS,
  LANE_IDS,
  ACE_SKILL_IDS,
} from './catalog.js';

export const MATCH_CONTRACT_VERSION = 1;
export const OFF_PITCH_HOST_GLOBAL = '__FOOTBALL_OFFPITCH_HOST__';

const ORDER_SET = new Set(ORDER_IDS);
const LANE_SET = new Set(LANE_IDS);
const ACE_SET = new Set(ACE_SKILL_IDS);

function clamp(v, lo, hi) {
  const n = Number(v);
  if (!Number.isFinite(n)) return lo;
  return n < lo ? lo : n > hi ? hi : n;
}

function normalizePlayer(raw, side, idx, isStarter) {
  const p = raw && typeof raw === 'object' ? raw : {};
  const isGk = Boolean(p.isKeeper || (isStarter && idx === 0));
  const defaultAttrs = [6, 6, 7, 6, 6, 6, 5, 6, 6, 6, 5, isGk ? 8 : 1];
  const attrs = Array.isArray(p.attributes) && p.attributes.length === 12
    ? p.attributes.map(v => clamp(v, ATTR_SCALE.min, ATTR_SCALE.max))
    : defaultAttrs.slice();
  const rawAce = p.aceSkill && ACE_SET.has(p.aceSkill) ? p.aceSkill : null;
  // Support both 0..1 (canonical) and 0..100 (auto-scaled) energy inputs
  const rawEnergy = p.energy != null ? Number(p.energy) : (p.preEnergy != null ? Number(p.preEnergy) / 100 : 1);
  const normEnergy = rawEnergy > 1.5 ? clamp(rawEnergy / 100, 0.25, 1) : clamp(rawEnergy, 0.25, 1);
  const preEnergy = p.preEnergy != null ? clamp(p.preEnergy, 25, 100) : Math.round(normEnergy * 100);
  return {
    ...p,
    uid: String(p.uid || `s${side}_${isStarter ? 'xi' : 'sub'}_${idx}`),
    num: Number.isFinite(Number(p.num)) ? Number(p.num) : (isStarter ? idx + 1 : 12 + idx),
    name: String(p.name || `球员${idx + 1}`),
    primaryPos: String(p.primaryPos || p.role || (isGk ? '门将' : '中场')),
    foot: p.foot === '左脚' ? '左脚' : '右脚',
    age: Number.isFinite(Number(p.age)) ? Number(p.age) : 25,
    attributes: attrs,
    mental: attrs[9],
    energy: normEnergy,
    preEnergy,
    relation: clamp(p.relation ?? 55, 0, 100),
    formTier: clamp(Math.round(p.formTier ?? 0), -2, 2),
    formReason: String(p.formReason || ''),
    aceSkill: rawAce,
    skills: Array.from(new Set([
      ...(rawAce ? [rawAce] : []),
      ...(Array.isArray(p.skills) ? p.skills.filter(s => typeof s === 'string' && s) : []),
    ])).slice(0, 3),
    traits: Array.isArray(p.traits) ? p.traits.slice(0, 4) : [],
    traitSummary: String(p.traitSummary || ''),
    isKeeper: isGk,
    isStarter: Boolean(isStarter),
  };
}

function normalizeContextItem(raw) {
  const c = raw && typeof raw === 'object' ? raw : {};
  return {
    targetDiff: clamp(Math.round(c.targetDiff ?? 0), -3, 4),
    stakes: clamp(c.stakes ?? 0.5, 0, 1),
    label: typeof c.label === 'string' ? c.label.slice(0, 40) : '',
  };
}

const COACH_PHILOSOPHIES = ['possession', 'pressing', 'counter', 'wing', 'bus', 'pragmatic'];
const COACH_SUB_HABITS = ['early_impact', 'fitness_card', 'trust_xi', 'gambler'];
const PHILOSOPHY_DEFAULTS = {
  possession: { stubbornness: 0.78, riskAppetite: 0.58, temperament: 0.36, subHabit: 'trust_xi', title: '控球执念' },
  pressing:   { stubbornness: 0.64, riskAppetite: 0.80, temperament: 0.82, subHabit: 'early_impact', title: '高位铁血' },
  counter:    { stubbornness: 0.56, riskAppetite: 0.44, temperament: 0.48, subHabit: 'fitness_card', title: '防反刺客' },
  wing:       { stubbornness: 0.50, riskAppetite: 0.66, temperament: 0.64, subHabit: 'early_impact', title: '边路爆破' },
  bus:        { stubbornness: 0.74, riskAppetite: 0.22, temperament: 0.42, subHabit: 'fitness_card', title: '铁血大巴' },
  pragmatic:  { stubbornness: 0.28, riskAppetite: 0.54, temperament: 0.52, subHabit: 'fitness_card', title: '务实变招' },
};

function inferPhilosophyFromOrder(order) {
  if (order === 'possession') return 'possession';
  if (order === 'attack') return 'pressing';
  if (order === 'counter') return 'counter';
  if (order === 'wing') return 'wing';
  if (order === 'defend') return 'bus';
  return 'pragmatic';
}

export function normalizeCoachProfile(raw, fallbackLevel = 1, fallbackOrder = 'balanced', fallbackShape = 0) {
  const c = raw && typeof raw === 'object' ? raw : {};
  const philosophy = COACH_PHILOSOPHIES.includes(c.philosophy) ? c.philosophy : inferPhilosophyFromOrder(fallbackOrder);
  const base = PHILOSOPHY_DEFAULTS[philosophy] || PHILOSOPHY_DEFAULTS.pragmatic;
  const level = clamp(Math.round(Number(c.level ?? fallbackLevel ?? 1)), 0, 2);
  const subHabit = COACH_SUB_HABITS.includes(c.subHabit) ? c.subHabit : base.subHabit;
  const prefForm = Number.isInteger(Number(c.preferredFormation))
    ? clamp(Math.round(Number(c.preferredFormation)), 0, FORMATIONS_CATALOG.length - 1)
    : clamp(Math.round(Number(fallbackShape ?? 0)), 0, FORMATIONS_CATALOG.length - 1);
  return {
    level,
    philosophy,
    stubbornness: Number(clamp(c.stubbornness ?? base.stubbornness, 0, 1).toFixed(2)),
    riskAppetite: Number(clamp(c.riskAppetite ?? base.riskAppetite, 0, 1).toFixed(2)),
    temperament: Number(clamp(c.temperament ?? base.temperament, 0, 1).toFixed(2)),
    subHabit,
    preferredFormation: prefForm,
    title: typeof c.title === 'string' && c.title ? c.title.slice(0, 24) : base.title,
  };
}

function defaultKit(side) {
  return side === 0
    ? { code: 'HOM', shirt: '#dc2626', trim: '#ffffff', shorts: '#ffffff', socks: '#dc2626', ink: '#ffffff', crest: '#991b1b', gk: '#20cb89', accent: '#ef4444', isLight: false }
    : { code: 'AWY', shirt: '#2563eb', trim: '#ffffff', shorts: '#1e3a8a', socks: '#2563eb', ink: '#ffffff', crest: '#1d4ed8', gk: '#ffb11a', accent: '#3b82f6', isLight: false };
}

/**
 * Normalizes and fills safe defaults for any MatchInput coming from Off-Pitch or Sandbox.
 * Guarantees On-Pitch never crashes on missing optional fields (cohesion, matchContext, etc.).
 */
export function normalizeMatchInput(raw) {
  const src = raw && typeof raw === 'object' ? raw : {};
  const rosters = [0, 1].map(side => {
    const list = Array.isArray(src.rosters?.[side]) ? src.rosters[side] : [];
    return list.map((p, idx) => normalizePlayer(p, side, idx, true));
  });
  const benches = [0, 1].map(side => {
    const list = Array.isArray(src.benches?.[side]) ? src.benches[side] : [];
    return list.map((p, idx) => normalizePlayer(p, side, idx, false));
  });

  const shapes = [0, 1].map(s => {
    const v = Number(src.shapes?.[s]);
    return Number.isInteger(v) && v >= 0 && v < FORMATIONS_CATALOG.length ? v : 0;
  });
  const orders = [0, 1].map(s => ORDER_SET.has(src.orders?.[s]) ? src.orders[s] : 'balanced');
  const lanes = [0, 1].map(s => LANE_SET.has(src.lanes?.[s]) ? src.lanes[s] : 'balanced');
  const teamCohesion = [0, 1].map(s => clamp(src.teamCohesion?.[s] ?? 0.55, 0, 1));
  const matchContext = [0, 1].map(s => normalizeContextItem(src.matchContext?.[s]));
  const authority = [0, 1].map(s => {
    const rawA = src.authority?.[s] ?? 0.65;
    return rawA > 1.5 ? clamp(rawA / 100, 0.15, 0.98) : clamp(rawA, 0.15, 0.98);
  });
  const humanSide = [-1, 0, 1].includes(src.humanSide) ? src.humanSide : 0;
  const aiSides = Array.isArray(src.aiSides) && src.aiSides.length === 2
    ? [Boolean(src.aiSides[0]), Boolean(src.aiSides[1])]
    : [humanSide !== 0, humanSide !== 1];
  const aiCoachLevels = [0, 1].map(s => clamp(Math.round(src.aiCoachLevels?.[s] ?? 1), 0, 2));
  const aiCoachProfiles = [0, 1].map(s => normalizeCoachProfile(src.aiCoachProfiles?.[s], aiCoachLevels[s], orders[s], shapes[s]));

  return {
    ...src,
    schemaVersion: MATCH_CONTRACT_VERSION,
    mode: src.mode === 'sandbox' ? 'sandbox' : 'career',
    seed: Number.isFinite(Number(src.seed)) ? Number(src.seed) : 20270101,
    fixtureId: src.fixtureId != null ? String(src.fixtureId) : 'sandbox',
    season: Number.isFinite(Number(src.season)) ? Number(src.season) : 1,
    weekKind: String(src.weekKind || 'league'),
    competitionLabel: String(src.competitionLabel || '独立 3D 战术沙盒'),
    stakesBadge: String(src.stakesBadge || ''),
    stakesTrophy: Boolean(src.stakesTrophy),
    clubIds: Array.isArray(src.clubIds) && src.clubIds.length === 2 ? [...src.clubIds] : ['home', 'away'],
    clubNames: Array.isArray(src.clubNames) && src.clubNames.length === 2
      ? [String(src.clubNames[0]), String(src.clubNames[1])]
      : ['主队', '客队'],
    humanSide,
    aiSides,
    aiCoachLevels,
    aiCoachProfiles,
    preMatchHighlights: Array.isArray(src.preMatchHighlights) ? src.preMatchHighlights : [],
    kits: [0, 1].map(s => (src.kits?.[s] && typeof src.kits[s] === 'object' ? { ...defaultKit(s), ...src.kits[s] } : defaultKit(s))),
    nickByUid: src.nickByUid && typeof src.nickByUid === 'object' ? src.nickByUid : {},
    nickByKey: src.nickByKey && typeof src.nickByKey === 'object' ? src.nickByKey : {},
    metaByUid: src.metaByUid && typeof src.metaByUid === 'object' ? src.metaByUid : {},
    preEnergyMap: Array.isArray(src.preEnergyMap) && src.preEnergyMap.length === 2 ? src.preEnergyMap : [{}, {}],
    rosters,
    benches,
    shapes,
    orders,
    lanes,
    duties: Array.isArray(src.duties) && src.duties.length === 2 ? src.duties : [{}, {}],
    authority,
    teamCohesion,
    matchContext,
    halfSecs: clamp(Number(src.halfSecs ?? 120), 45, 300),
  };
}

/**
 * Pure On-Pitch serializer: builds a frozen MatchOutput v1 payload from the
 * finished simulation world `w` without importing any Off-Pitch code.
 */
export function buildMatchOutput(w, matchInput) {
  if (!w || w.phase !== 'end') {
    throw new Error('MatchOutput requires a finished match world (w.phase === "end")');
  }
  const input = normalizeMatchInput(matchInput);
  const totalTicks = Math.max(1, (w.possTicks?.[0] || 0) + (w.possTicks?.[1] || 0));
  const possessionPct = [
    Math.round(((w.possTicks?.[0] || 0) / totalTicks) * 100),
    Math.round(((w.possTicks?.[1] || 0) / totalTicks) * 100),
  ];

  const played = [0, 1].map(side => {
    const map = w.played?.[side];
    if (!map) return [];
    const list = [];
    for (const [uid, rec] of map.entries()) {
      list.push({
        uid,
        side,
        num: rec.num,
        name: rec.name,
        started: Boolean(rec.started),
        subbedIn: Boolean(rec.subbedIn),
        subbedOut: Boolean(rec.subbedOut),
        inMinute: rec.inMinute ?? 0,
        outMinute: rec.outMinute ?? 90,
      });
    }
    return list;
  });

  const energyAfter = [0, 1].map(side => {
    const out = {};
    for (const p of (w.teams?.[side] || [])) {
      if (p.uid) out[p.uid] = Math.round(clamp(p.energy ?? 70, 0, 100));
    }
    return out;
  });

  return {
    schemaVersion: MATCH_CONTRACT_VERSION,
    fixtureId: input.fixtureId,
    season: input.season,
    weekKind: input.weekKind,
    clubIds: [...input.clubIds],
    score: [w.score?.[0] || 0, w.score?.[1] || 0],
    maxDeficit: [w.maxDeficit?.[0] || 0, w.maxDeficit?.[1] || 0],
    possessionPct,
    teamStats: (w.teamStats || [{}, {}]).map(st => ({ ...st })),
    goalRecords: (w.goalRecords || []).map(g => ({ ...g })),
    cards: (w.cards || []).map(c => ({ ...c })),
    shoutLogs: (w.shoutLogs || []).map(x => ({ ...x })),
    captainLogs: (w.captainLogs || []).map(x => ({ ...x })),
    aceLogs: (w.aceLogs || []).map(x => ({ ...x })),
    tacticSnapshots: (w.tacticSnapshots || []).map(x => ({ ...x })),
    played,
    energyAfter,
    finalShapes: [w.shapes?.[0] ?? input.shapes[0], w.shapes?.[1] ?? input.shapes[1]],
    finalOrders: [w.orders?.[0] ?? input.orders[0], w.orders?.[1] ?? input.orders[1]],
    finalLanes: [w.lanes?.[0] ?? input.lanes[0], w.lanes?.[1] ?? input.lanes[1]],
    teamCohesion: [...(w.teamCohesion || input.teamCohesion)],
    matchContext: (w.matchContext || input.matchContext).map(c => ({ ...c })),
    simStats: {
      oneTouch: w.stats?.oneTouch || 0,
      upBackThrough: w.stats?.upBackThrough || 0,
    },
  };
}

export function validateMatchInput(raw) {
  const errors = [];
  const warnings = [];
  if (!raw || typeof raw !== 'object') {
    return { ok: false, errors: ['MatchInput must be an object'], warnings };
  }
  if (raw.schemaVersion !== MATCH_CONTRACT_VERSION) {
    warnings.push(`schemaVersion missing or mismatched (got ${raw.schemaVersion}, expected ${MATCH_CONTRACT_VERSION})`);
  }
  for (const s of [0, 1]) {
    if (!Array.isArray(raw.rosters?.[s]) || raw.rosters[s].length !== 11) {
      errors.push(`rosters[${s}] must have exactly 11 starting players (got ${raw.rosters?.[s]?.length ?? 0})`);
    }
    const coh = raw.teamCohesion?.[s];
    if (coh != null && (typeof coh !== 'number' || coh < 0 || coh > 1)) {
      errors.push(`teamCohesion[${s}] must be a number in [0, 1]`);
    }
    const shape = raw.shapes?.[s];
    if (shape != null && (!Number.isInteger(shape) || shape < 0 || shape >= FORMATIONS_CATALOG.length)) {
      errors.push(`shapes[${s}] out of range 0..${FORMATIONS_CATALOG.length - 1}`);
    }
    const ord = raw.orders?.[s];
    if (ord != null && !ORDER_SET.has(ord)) {
      errors.push(`orders[${s}] invalid: ${ord}`);
    }
  }
  return { ok: errors.length === 0, errors, warnings };
}

export function validateMatchOutput(raw) {
  const errors = [];
  if (!raw || typeof raw !== 'object') {
    return { ok: false, errors: ['MatchOutput must be an object'] };
  }
  if (raw.schemaVersion !== MATCH_CONTRACT_VERSION) {
    errors.push(`MatchOutput schemaVersion must be ${MATCH_CONTRACT_VERSION}`);
  }
  if (!Array.isArray(raw.score) || raw.score.length !== 2 || !raw.score.every(n => Number.isInteger(n) && n >= 0)) {
    errors.push('MatchOutput.score must be [int>=0, int>=0]');
  }
  if (!Array.isArray(raw.finalShapes) || raw.finalShapes.length !== 2) {
    errors.push('MatchOutput.finalShapes must have length 2');
  }
  if (!Array.isArray(raw.finalOrders) || raw.finalOrders.length !== 2) {
    errors.push('MatchOutput.finalOrders must have length 2');
  }
  return { ok: errors.length === 0, errors };
}

/**
 * Structural Realism Calibration Anchor (结构/结果检验真实基线)
 * Derived from On-Pitch Route 2 Monte Carlo simulations so Off-Pitch fast-sim
 * (fast.js) can calibrate win-rate & goal-diff curves without importing sim/.
 */
export const STRUCTURAL_CALIBRATION = Object.freeze({
  contractVersion: MATCH_CONTRACT_VERSION,
  engineTag: 'V6-Route2',
  cohesionScale: Object.freeze({
    rusty: 0.20,
    midTableBaseline: 0.55,
    peakMachine: 1.00,
  }),
  // Measured firsthand across 88 full 120s-half Route 2 matches (4-3-3, 12-attr scale):
  measuredBenchmarks: Object.freeze([
    Object.freeze({ id: 'rusty_vs_mid_same_ovr', coh0: 0.20, coh1: 0.55, ovrDiff: 0.0, winPct: 25.0, drawPct: 40.0, lossPct: 35.0, gdPerMatch: -0.15 }),
    Object.freeze({ id: 'mid_vs_mid_symmetry', coh0: 0.55, coh1: 0.55, ovrDiff: 0.0, winPct: 30.0, drawPct: 45.0, lossPct: 25.0, gdPerMatch: 0.05 }),
    Object.freeze({ id: 'peak_vs_mid_same_ovr', coh0: 1.00, coh1: 0.55, ovrDiff: 0.0, winPct: 54.2, drawPct: 25.0, lossPct: 20.8, gdPerMatch: 0.50 }),
    Object.freeze({ id: 'peak_giant_vs_mid', coh0: 1.00, coh1: 0.55, ovrDiff: 1.5, winPct: 66.7, drawPct: 33.3, lossPct: 0.0, gdPerMatch: 0.96 }),
  ]),
  notes: 'Off-Pitch fast.js should align its expected goal/win-rate curve to measuredBenchmarks (结构/结果检验真实) without importing match3d/sim.',
});
