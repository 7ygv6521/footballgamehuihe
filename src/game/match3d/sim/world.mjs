// Career-aware 50Hz real-time physics world (based on V6 motion R30d)
// One physical clock, metres and seconds. X runs goal to goal, Z touchline to touchline.
import { normalizeTuning } from './tuning.mjs';
import { normalizeCoachProfile } from '../../../shared/match-contract.js';
export const DT = 0.02, R = 0.112, PI = Math.PI;
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

// Cross-runtime math for simulation ONLY.
export function angle(x) {
  let a = x % (2 * PI);
  return a > PI ? a - 2 * PI : a < -PI ? a + 2 * PI : a;
}
export function sine(x) {
  let t = angle(x);
  if (t > PI / 2) t = PI - t;
  else if (t < -PI / 2) t = -PI - t;
  const q = t * t;
  return t * (1 - q * (1 - q * (1 - q * (1 - q * (1 - q * (1 - q * (1 - q * (1 - q * (1 - q * (1 - q * 1 / 420) / 342) / 272) / 210) / 156) / 110) / 72) / 42) / 20) / 6);
}
export function cosine(x) { return sine(x + PI / 2); }
export function bearing(y, x) {
  if (y === 0) return x < 0 ? PI : 0;
  if (x === 0) return y < 0 ? -PI / 2 : PI / 2;
  const a = Math.abs(x), b = Math.abs(y), swap = b > a;
  let t = swap ? a / b : b / a;
  const fold = t > 0.414213562373095;
  if (fold) t = (t - 1) / (t + 1);
  const q = t * t;
  let v = t * (1 / 1 - q * (1 / 3 - q * (1 / 5 - q * (1 / 7 - q * (1 / 9 - q * (1 / 11 - q * (1 / 13 - q * (1 / 15 - q * (1 / 17 - q * (1 / 19 - q * (1 / 21 - q * (1 / 23 - q * (1 / 25 - q * (1 / 27 - q * (1 / 29 - q * (1 / 31 - q * (1 / 33 - q * (1 / 35)))))))))))))))))) + (fold ? PI / 4 : 0);
  if (swap) v = PI / 2 - v;
  if (x < 0) v = PI - v;
  return y < 0 ? -v : v;
}
export const wrap = angle;
export const len = (x, z) => Math.sqrt(x * x + z * z);
export const gap = (a, b) => len(a.x - b.x, a.z - b.z);
export const dir = (w, s) => (s === 0 ? 1 : -1) * w.orientation;
export const depth = (w, s, x) => dir(w, s) > 0 ? x : 105 - x;
export const pos = (w, s, x, z) => ({ x: depth(w, s, x), z });
export const target = (p, x, z, v, job) => {
  const margin = job === 'windup' ? -0.8 : 0.23;
  p.tx = clamp(x, margin, 105 - margin);
  p.tz = clamp(z, margin, 68 - margin);
  p.pace = v;
  p.job = job;
};
export function seedStream(seed) {
  let a = seed >>> 0;
  return () => {
    a = a + 0x6d2b79f5 | 0;
    let b = Math.imul(a ^ a >>> 15, 1 | a);
    b = b + Math.imul(b ^ b >>> 7, 61 | b) ^ b;
    return ((b ^ b >>> 14) >>> 0) / 4294967296;
  };
}

const DEFAULT_PREF = { xBall: 0, xRisk: 0, xFinish: 0, xRun: 0, xDefense: 0, xWidth: 0, xObey: 0, xTough: 0 };

export const VALID_ORDERS = ['attack', 'possession', 'wing', 'counter', 'defend', 'balanced'];

export function normalizeOrder(order) {
  if (order === 'press') return 'attack';
  return VALID_ORDERS.includes(order) ? order : 'balanced';
}

export function obeyFactor(w, p) {
  const xObey = clamp(Number(p?.pref?.xObey) || 0, -2, 2);
  const auth = clamp(Number(w?.authority?.[p?.s] ?? 0.55), 0.1, 1.0);
  const rel = clamp(Number(p?.relation ?? 50), 0, 100);
  // Core obedience driven by player's xObey trait, gently reinforced by manager authority & personal bond
  const authTerm = (auth - 0.55) * 0.22;
  const relTerm = ((rel - 50) / 50) * 0.12;
  const base = 1.0 + 0.23 * xObey + authTerm + relTerm;
  // Touchline "紧抓纪律" shout decisively pulls even rebellious mavericks back into tactical shape
  const teamDisc = (w?.disciplineUntil?.[p?.s] || 0) > (w?.t || 0) ? 0.50 : 0;
  const indMod = (p?.obeyModUntil || 0) > (w?.t || 0) ? (p.obeyMod || 0) : 0;
  return clamp(base + teamDisc + indMod, 0.22, 1.60);
}

export function isMaverickNow(w, p) {
  if (!p || !p.i) return false;
  return obeyFactor(w, p) < 0.76;
}

export function shiftLiveForm(p, delta, until = 0, reason = '') {
  const prev = clamp(Math.round(Number(p.formTier) || 0), -2, 2);
  const next = clamp(prev + delta, -2, 2);
  p.formTier = next;
  if (next !== prev) {
    if (reason) p.formReason = reason;
    else if (next === 0) p.formReason = '';
  }
  if (until > 0) p.formUntil = Math.max(p.formUntil || 0, until);
  return next - prev;
}

export const ACE_NAMES = Object.freeze({
  // 10 Attack & Creative Skills
  long_shot: '远射重炮',
  poacher: '禁区嗅觉',
  through_pass: '手术刀直塞',
  whipped_cross: '圆月弯刀',
  set_piece: '定位球大师',
  trivela_switch: '外脚背调度',
  ankle_breaker: '变向魔术师',
  turbo_surge: '边路超车',
  press_resist: '背身脱压',
  finesse_curler: '内切兜射',
  // 5 Defense & Goalkeeper Skills
  aerial_king: '制空霸主',
  iron_wall: '铁闸拦截',
  miracle_save: '门线神扑',
  slide_reaper: '精准放铲',
  sweeper_gk: '清道夫出击',
});

export function hasSkill(p, id) {
  if (!p || !id) return false;
  if (p.aceSkill === id) return true;
  return Array.isArray(p.skills) && p.skills.includes(id);
}

// Stage 0 Unified Drama & Semantic Action Contract (frozen for Stages 1-4 & future custom animations)
export const DRAMA_EVENT_TYPES = Object.freeze([
  'setpiece_stare',
  'rebound_scramble',
  'woodwork_live',
  'tip_save',
  'siege_peak',
  'star_moment',
]);

export const ACTION_CODES = Object.freeze({
  chip: 'chip',
  knuckle: 'knuckle',
  volley: 'volley',
  diving_header: 'diving_header',
  ankle_stumble: 'ankle_stumble',
  tip_save: 'tip_save',
  gk_taunt: 'gk_taunt',
  knee_slide: 'knee_slide',
  pile_on: 'pile_on',
});

const OFFENSIVE_STAR_SKILLS = new Set([
  'long_shot', 'poacher', 'through_pass', 'whipped_cross', 'set_piece',
  'trivela_switch', 'ankle_breaker', 'turbo_surge', 'press_resist', 'finesse_curler',
]);

/**
 * Pure ecological star-threat rating [0..1] derived strictly from real technical attributes,
 * equipped offensive skills, and live form (ZERO player-name hard-coding).
 */
export function playerStarThreat(p) {
  if (!p || !p.i || p.out) return 0;
  const offCore = (p.dribble || 5.5) * 0.28 + (p.shoot || 5.5) * 0.26 + (p.pass || 5.5) * 0.24 + (p.control || 5.5) * 0.14 + (p.run || 5.5) * 0.08;
  let offSkills = 0;
  if (Array.isArray(p.skills)) {
    for (const sid of p.skills) if (OFFENSIVE_STAR_SKILLS.has(sid)) offSkills++;
  } else if (p.aceSkill && OFFENSIVE_STAR_SKILLS.has(p.aceSkill)) {
    offSkills = 1;
  }
  const roleScale = p.front ? 1.0 : !p.back ? 0.92 : p.wide ? 0.72 : 0.42;
  const formDelta = (p.formTier || 0) * 0.045;
  const raw = clamp((offCore - 6.65) / 2.25, 0, 1) * 0.68 + Math.min(2, offSkills) * 0.17 + formDelta;
  return clamp(raw * roleScale, 0, 1);
}

export function recordAceTrigger(w, p, aceId, action = '') {
  if (!w || !p || !aceId || !ACE_NAMES[aceId]) return null;
  const aceName = ACE_NAMES[aceId];
  w.stats['ace_' + aceId] = (w.stats['ace_' + aceId] || 0) + 1;
  w.stats.aceTotal = (w.stats.aceTotal || 0) + 1;
  const lastAt = w.lastAceAt?.get(p.uid) ?? -999;
  const quiet = (w.t - lastAt) < 4.5;
  if (!quiet && w.lastAceAt) w.lastAceAt.set(p.uid, w.t);
  const half = Math.max(1, w.halfSecs || 120);
  const minute = Math.max(1, Math.min(95, Math.ceil((w.t / (half * 2)) * 90)));
  const entry = {
    team: p.s, side: p.s, uid: p.uid, num: p.num, name: p.name,
    aceId, aceName, action, minute, quiet,
  };
  if (w.aceLogs) w.aceLogs.push(entry);
  note(w, 'ace', p, entry);
  return { aceId, aceName };
}

export function captainScore(p) {
  if (!p) return -999;
  const avg = ((p.run || 5) + (p.pass || 5) + (p.control || 5) + (p.shoot || 5) + (p.press || 5) + (p.strength || 5)) / 6;
  return (p.mental || 5) * 3.2 + (p.pref?.xObey || 0) * 2.4 + Math.min(10, Math.max(0, (p.age || 25) - 21)) * 0.9 + avg * 1.1;
}

export function syncCaptains(w, announce = false) {
  for (let side = 0; side < 2; side++) {
    const active = (w.teams[side] || []).filter(p => !p.out);
    if (!active.length) continue;
    const prevUid = w.activeCaptainUid[side];
    let cap = prevUid ? active.find(p => p.uid === prevUid) : null;
    if (!cap && w.duties?.[side]?.captain) {
      cap = active.find(p => p.uid === w.duties[side].captain) || null;
    }
    if (!cap) {
      cap = active.slice().sort((a, b) => captainScore(b) - captainScore(a) || a.slot - b.slot)[0];
    }
    const nextUid = cap?.uid || null;
    for (const p of w.teams[side]) p.isCaptain = Boolean(nextUid && p.uid === nextUid);
    w.activeCaptainUid[side] = nextUid;
    w.captainIsVice[side] = Boolean(w.duties?.[side]?.captain && nextUid && nextUid !== w.duties[side].captain);
    if (announce && prevUid && nextUid && prevUid !== nextUid && cap) {
      note(w, 'captainChange', cap, {
        team: side,
        uid: cap.uid,
        num: cap.num,
        name: cap.name,
        isVice: w.captainIsVice[side],
      });
    }
  }
}

function normalizePlayerSpec(r, side, slot, delta = 0) {
  const attrs = (r.attributes || [6, 6, 7, 6, 6, 6, 5, 6, 6, 6, 5, slot === 0 ? 8 : 1])
    .map(n => clamp(Number(n) + (side ? -1 : 1) * delta, 1, 10));
  const pref = { ...DEFAULT_PREF, ...(r.preferences || r.pref || {}) };
  const energy = r.energy != null ? clamp(Number(r.energy), 0.25, 1) : 1;
  const formTier = clamp(Math.round(Number(r.formTier || 0)), -2, 2);
  const formReason = String(r.formReason || '');
  const relation = Number.isFinite(Number(r.relation)) ? clamp(Number(r.relation), 0, 100) : 50;
  return {
    uid: r.uid || r.entityId || (side + '-' + slot),
    num: Number.isInteger(r.num) ? r.num : (slot + 1),
    name: r.name || ('球员' + (slot + 1)),
    primaryPos: r.primaryPos || (slot === 0 ? '门将' : '中场'),
    foot: r.foot === '左脚' ? 1 : -1,
    age: Number.isFinite(Number(r.age)) ? Number(r.age) : 25,
    aceSkill: typeof r.aceSkill === 'string' && r.aceSkill ? r.aceSkill : (Array.isArray(r.skills) && r.skills[0] ? String(r.skills[0]) : null),
    skills: Array.from(new Set([
      ...(typeof r.aceSkill === 'string' && r.aceSkill ? [r.aceSkill] : []),
      ...(Array.isArray(r.skills) ? r.skills.filter(s => typeof s === 'string' && s) : []),
    ])).slice(0, 3),
    traits: Array.isArray(r.traits) ? r.traits.slice(0, 4) : [],
    traitSummary: String(r.traitSummary || ''),
    attrs,
    pref,
    energy,
    formTier,
    formReason,
    relation,
  };
}

function hashString32(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Build a persistent, partially stochastic Personal Playstyle Profile for player `p`.
 * Attributes !== Playstyle: combines independent per-player seeded quirks (~40%) +
 * personality preferences (~25%) + loose attribute/role baseline (~35%), so two players
 * with identical OVR can naturally play as completely different archetypes!
 */
export function buildPlayerStyleProfile(p, spec, w) {
  if (spec?.styleProfile && typeof spec.styleProfile === 'object') {
    const sp = spec.styleProfile;
    return {
      style: {
        tempoIQ: clamp(Number(sp.tempoIQ ?? 0.5), 0.08, 0.98),
        dribbleDrive: clamp(Number(sp.dribbleDrive ?? 0.4), 0.06, 0.98),
        surgeDrive: clamp(Number(sp.surgeDrive ?? 0.35), 0.05, 0.98),
        holdUpPower: clamp(Number(sp.holdUpPower ?? 0.45), 0.08, 0.98),
        markTightness: clamp(Number(sp.markTightness ?? 0.5), 0.08, 0.98),
        offballSlip: clamp(Number(sp.offballSlip ?? 0.48), 0.08, 0.98),
      },
      tag: String(sp.tag || '稳健工兵'),
      color: String(sp.color || '#94a3b8'),
    };
  }
  // Seeded per-player stochastic personality quirks (stable for a given player identity; varied across match seed for anonymous generic squads)
  const genericUid = !spec?.name || /^球员\d+$/.test(spec.name);
  const seedKey = `${spec?.uid || p.id}|${spec?.name || ''}|${spec?.primaryPos || ''}|${genericUid ? (w?.seed || 1) : 2027}`;
  const rng = seedStream(hashString32(seedKey) || 1337);
  const bell = () => (rng() + rng() - 1); // -1..+1 triangular distribution

  const qTempo = bell() * 0.38;
  const qFlair = bell() * 0.42;
  const qSurge = bell() * 0.40;
  const qHold  = bell() * 0.38;
  const qBite  = bell() * 0.38;
  const qSlip  = bell() * 0.38;

  const isGk = p.primaryPos === '门将' || p.i === 0;
  if (isGk) {
    const sweeper = hasSkill(p, 'sweeper_gk') || ((p.run + p.pass) * 0.04 + qTempo * 0.45 > 0.52);
    return {
      style: { tempoIQ: 0.5, dribbleDrive: 0.08, surgeDrive: 0.05, holdUpPower: 0.5, markTightness: 0.5, offballSlip: 0.1 },
      tag: sweeper ? '清道夫门将' : '门线稳健',
      color: sweeper ? '#38bdf8' : '#94a3b8',
    };
  }

  const posStr = String(p.primaryPos || '');
  const isFwd = /锋|前锋|中锋|影锋/.test(posStr);
  const isWing = /边锋|边前卫|边翼卫/.test(posStr);
  const isAm = /前腰|中场/.test(posStr);
  const isDm = /后腰/.test(posStr);
  const isCb = /中卫/.test(posStr);
  const isFb = /左后卫|右后卫|边后卫/.test(posStr);

  const pref = p.pref || DEFAULT_PREF;
  const nPass = clamp((p.pass - 3.5) / 6.0, 0, 1);
  const nMent = clamp((p.mental - 3.5) / 6.0, 0, 1);
  const nCtrl = clamp((p.control - 3.5) / 6.0, 0, 1);
  const nDrib = clamp((p.dribble - 3.5) / 6.0, 0, 1);
  const nRun  = clamp((p.run - 3.5) / 6.0, 0, 1);
  const nStr  = clamp((p.strength - 3.5) / 6.0, 0, 1);
  const nPres = clamp((p.press - 3.5) / 6.0, 0, 1);

  // Attributes (~38%) + Preferences (~22%) + Stochastic Quirks (~40%) — guarantees Attributes !== Style!
  const tempoIQ = clamp(
    0.22 + 0.40 * (nMent * 0.52 + nPass * 0.33 + nCtrl * 0.15)
    - 0.10 * clamp(pref.xBall, -1, 1) + 0.08 * clamp(pref.xRisk, -1, 1)
    + (isAm || isDm ? 0.09 : isCb ? -0.06 : 0)
    + (hasSkill(p, 'through_pass') || hasSkill(p, 'trivela_switch') ? 0.14 : 0)
    + qTempo,
    0.10, 0.96
  );

  const dribbleDrive = clamp(
    0.18 + 0.36 * (nDrib * 0.62 + nRun * 0.23 + nCtrl * 0.15)
    + 0.18 * clamp(pref.xBall, -1, 1) + 0.06 * clamp(pref.xWidth, -1, 1)
    + (isWing ? 0.16 : isAm ? 0.09 : isFwd ? 0.06 : isCb ? -0.20 : isDm ? -0.09 : 0)
    + (hasSkill(p, 'ankle_breaker') ? 0.22 : hasSkill(p, 'finesse_curler') ? 0.08 : 0)
    + qFlair,
    0.06, 0.96
  );

  const surgeDrive = clamp(
    0.10 + 0.32 * (nRun * 0.58 + nDrib * 0.27 + nStr * 0.15)
    + 0.14 * clamp(pref.xRun, -1, 1) + 0.12 * clamp(pref.xBall, -1, 1)
    + (isWing ? 0.12 : isFb ? 0.08 : isFwd ? 0.05 : isCb ? -0.16 : 0)
    + (hasSkill(p, 'turbo_surge') ? 0.24 : 0)
    + qSurge,
    0.05, 0.95
  );

  const holdUpPower = clamp(
    0.18 + 0.36 * (nStr * 0.52 + nCtrl * 0.33 + clamp((p.head - 3.5) / 6.0, 0, 1) * 0.15)
    + 0.10 * clamp(pref.xTough, -1, 1) - 0.06 * clamp(pref.xRun, -1, 1)
    + (isFwd && !isWing ? 0.14 : isDm ? 0.08 : isWing ? -0.08 : 0)
    + (hasSkill(p, 'press_resist') ? 0.22 : (hasSkill(p, 'aerial_king') || hasSkill(p, 'poacher')) ? 0.08 : 0)
    + qHold,
    0.10, 0.96
  );

  const markTightness = clamp(
    0.18 + 0.34 * (nPres * 0.50 + nMent * 0.32 + nStr * 0.18)
    + 0.14 * clamp(pref.xDefense, -1, 1) + 0.12 * clamp(pref.xTough, -1, 1)
    + (isCb || isDm ? 0.14 : isFb ? 0.08 : isFwd ? -0.12 : 0)
    + (hasSkill(p, 'iron_wall') || hasSkill(p, 'slide_reaper') ? 0.14 : 0)
    + qBite,
    0.10, 0.96
  );

  const offballSlip = clamp(
    0.16 + 0.34 * (nMent * 0.48 + nRun * 0.37 + nCtrl * 0.15)
    + 0.16 * clamp(pref.xRun, -1, 1) + 0.08 * clamp(pref.xFinish, -1, 1)
    + (isFwd || isWing || isAm ? 0.10 : isCb ? -0.14 : 0)
    + (hasSkill(p, 'poacher') ? 0.12 : 0)
    + qSlip,
    0.10, 0.96
  );

  // Pick a visible, distinct Personal Style Tag from dominant axis (stochastic quirk weighs heavily so identical stats still produce varied tags!)
  const candidates = [
    { tag: '爆点盘带', color: '#f59e0b', score: dribbleDrive + qFlair * 0.55 - (isCb ? 0.40 : 0) },
    { tag: '长途奔袭', color: '#fb7185', score: surgeDrive + qSurge * 0.55 - (isCb ? 0.35 : 0) },
    { tag: '节拍大师', color: '#38bdf8', score: tempoIQ + qTempo * 0.55 - (isCb ? 0.18 : 0) },
    { tag: '背身支点', color: '#a78bfa', score: holdUpPower + qHold * 0.55 - (isWing ? 0.22 : 0) },
    { tag: '铁血盯人', color: '#34d399', score: markTightness + qBite * 0.55 - (isFwd && !isWing ? 0.28 : 0) },
    { tag: '鬼魅反跑', color: '#2dd4bf', score: offballSlip + qSlip * 0.55 - (isCb || isDm ? 0.26 : 0) },
  ];
  candidates.sort((a, b) => b.score - a.score);
  let chosen = candidates[0];
  if (chosen.score < 0.56) {
    chosen = tempoIQ < 0.44 && dribbleDrive > 0.34
      ? { tag: '控球观察', color: '#93c5fd' }
      : { tag: '稳健工兵', color: '#94a3b8' };
  }

  return {
    style: { tempoIQ, dribbleDrive, surgeDrive, holdUpPower, markTightness, offballSlip },
    tag: chosen.tag,
    color: chosen.color,
  };
}

export function applyPlayerSpec(p, spec, w) {
  const [run, carry, stamina, pass, control, dribble, shoot, press, strength, mental, head, keep] = spec.attrs;
  p.uid = spec.uid;
  p.entity = spec.uid;
  p.num = spec.num;
  p.name = spec.name;
  p.primaryPos = spec.primaryPos;
  p.pref = spec.pref;
  p.foot = spec.foot;
  p.age = spec.age ?? 25;
  p.skills = Array.isArray(spec.skills) && spec.skills.length
    ? spec.skills.slice(0, 3)
    : (spec.aceSkill ? [spec.aceSkill] : []);
  p.aceSkill = p.skills[0] || spec.aceSkill || null;
  p.traits = Array.isArray(spec.traits) ? spec.traits.slice() : [];
  p.traitSummary = spec.traitSummary || '';
  p.isCaptain = false;
  p.run = run; p.carry = carry; p.stamina = stamina; p.pass = pass;
  p.control = control; p.dribble = dribble; p.shoot = shoot; p.press = press;
  p.strength = strength; p.mental = mental; p.head = head; p.keep = keep;
  const prof = buildPlayerStyleProfile(p, spec, w);
  p.style = prof.style;
  p.styleTag = prof.tag;
  p.styleColor = prof.color;
  p.energy = spec.energy;
  p.baseFormTier = spec.formTier;
  p.formTier = spec.formTier;
  p.baseFormReason = spec.formReason || '';
  p.formReason = spec.formReason || '';
  p.formUntil = 0;
  p.relation = spec.relation ?? 50;
  p.obeyMod = 0;
  p.obeyModUntil = 0;
  p.book = 0;
  p.out = false;
  p.subVersion = (p.subVersion || 0) + 1;
  if (w?.names) w.names[p.id] = p.name;
  if (w?.shirts) w.shirts[p.id] = p.num;
}

export function world(seed = 1, options = {}) {
  const makeStats = () => ({
    shots: 0, onTarget: 0, passes: 0, passesOk: 0, carries: 0, saves: 0, fouls: 0, corners: 0, possession: 0,
    crosses: 0, shortPasses: 0, longPasses: 0, counterPasses: 0, highRegains: 0, tacklesWon: 0,
    lanePasses: { left: 0, center: 0, right: 0 },
  });
  const w = {
    t: 0, n: 0, seed, rand: seedStream(seed), orientation: 1, score: [0, 0],
    players: [], teams: [[], []], benches: [[], []], by: {}, names: {}, shirts: {},
    log: [], stats: {}, options,
    shapes: [options.shapes?.[0] ?? 0, options.shapes?.[1] ?? 0],
    orders: [normalizeOrder(options.orders?.[0]), normalizeOrder(options.orders?.[1])],
    lanes: [options.lanes?.[0] || 'balanced', options.lanes?.[1] || 'balanced'],
    duties: [
      { ...(options.duties?.[0] || {}) },
      { ...(options.duties?.[1] || {}) },
    ],
    aiCoachLevels: [
      clamp(Math.round(Number(options.aiCoachLevels?.[0] ?? 1)), 0, 2),
      clamp(Math.round(Number(options.aiCoachLevels?.[1] ?? 1)), 0, 2),
    ],
    aiCoachProfiles: [0, 1].map(i => normalizeCoachProfile(
      options.aiCoachProfiles?.[i],
      clamp(Math.round(Number(options.aiCoachLevels?.[i] ?? 1)), 0, 2),
      normalizeOrder(options.orders?.[i]),
      options.shapes?.[i] ?? 0
    )),
    // External Match Context Hook (fed by career/cup/meta system; defaults to normal league match!)
    // targetDiff: desired goal margin (e.g. 0 = draw acceptable, 1 = must win, 2 = must win by >=2)
    // stakes: importance weight 0..1 (0.2 = low-stakes, 0.5 = normal league, 1.0 = final/relegation/knockout)
    matchContext: [0, 1].map(i => ({
      targetDiff: Number.isFinite(Number(options.matchContext?.[i]?.targetDiff)) ? Number(options.matchContext[i].targetDiff) : 0,
      stakes: clamp(Number(options.matchContext?.[i]?.stakes ?? 0.5), 0, 1),
    })),
    tacticSnapshots: [],
    lastShotAt: [0, 0],
    activeCaptainUid: [null, null],
    captainIsVice: [false, false],
    captainTalksUsed: [
      { h1: false, h2: false },
      { h1: false, h2: false },
    ],
    captainLogs: [],
    aceLogs: [],
    lastAceAt: new Map(),
    lastConcededAt: [-999, -999],
    authority: [
      clamp(Number(options.authority?.[0] ?? 0.55), 0.1, 1),
      clamp(Number(options.authority?.[1] ?? 0.55), 0.1, 1),
    ],
    shoutsUsed: [
      { h1: false, half: false, h2: false },
      { h1: false, half: false, h2: false },
    ],
    shoutCount: [0, 0],
    shoutLogs: [],
    disciplineUntil: [0, 0],
    calmUntil: [0, 0],
    agitateUntil: [0, 0],
    counterWindowUntil: [0, 0],
    subsUsed: [0, 0],
    subQueue: [[], []],
    subbedOut: [{}, {}], // uid -> { energy, num, name }
    played: [new Map(), new Map()], // uid -> { num, goals, assists, subbedIn }
    cards: [{}, {}], // uid -> 'yellow' | 'secondYellow' | 'red'
    teamStats: [makeStats(), makeStats()],
    maxDeficit: [0, 0],
    goalRecords: [], // { minute, side, scorerUid, scorerNum, assisterUid, assisterNum, assisterName, ownGoal, score }
    lastPassBy: [null, null], // { uid, num, name, toId, t }
    tuning: normalizeTuning(options.tuning),
    ball: { x: 52.5, z: 34, y: R, vx: 0, vz: 0, vy: 0, spinY: 0, spinTop: 0 },
    own: null, last: null, flight: null, phase: 'open', half: 1,
    setPieceRuns: null, wallIds: null, wallJumpWindow: null, pendingAdvantage: null,
    // Stage 0 Continuous Drama Telemetry (single source of truth for sim -> live-tape -> audio & directing)
    drama: {
      tension: 0,               // 0..1 continuous suspense/excitement reading
      momentum: 0,              // -1..+1 territorial & sustained-siege pressure (+ home, - away)
      siegeWaves: [0, 0],       // consecutive sustained attacking-third waves per team
      siegeClock: [0, 0],       // continuous seconds in opponent's 35m zone
      siegeEventAt: [-99, -99], // cooldown timestamps for siege_peak events
      lastDangerAt: [-99, -99],
      setPieceStare: null,      // { kind, side, takerId, gkId, start, until }
      starSpotlightId: 0,       // high-threat carrier currently drawing defensive gravity
      starSpotlightSide: -1,
      starMomentAt: new Map(),  // uid -> last star_moment event timestamp
    },
  };
  w.ball._t = w.tuning;

  const base = [[5, 34], [31, 8], [29, 26], [29, 42], [31, 60], [38, 34], [41, 18], [41, 50], [49, 7], [49, 34], [49, 61]];
  const rosters = options.rosters; // [[11 starters], [11 starters]]
  const benches = options.benches || [[], []];

  for (let s = 0; s < 2; s++) {
    const list = rosters?.[s] || [];
    for (let slot = 0; slot < 11; slot++) {
      const spec = normalizePlayerSpec(list[slot] || {}, s, slot, options.delta || 0);
      const [x, z] = base[slot];
      const id = s * 100 + (slot + 1); // Stable simulation slot ID (1..11 home, 101..111 away)
      const p = {
        id, s, i: slot, slot,
        x: s ? 105 - x : x, z: s ? 68 - z : z,
        yaw: s ? -PI / 2 : PI / 2, vx: 0, vz: 0, pace: 0, job: 'hold', stride: 0,
        next: w.rand() * 0.24, lock: 0, ready: 0, since: -10, skill: 0, out: false, book: 0,
        subVersion: 0, runArrow: null, scrumSince: 0, graceUntil: 0, _t: w.tuning,
      };
      applyPlayerSpec(p, spec, w);
      target(p, p.x, p.z, 0, 'hold');
      w.by[id] = p;
      w.players.push(p);
      w.teams[s].push(p);
      w.played[s].set(p.uid, { num: p.num, goals: 0, assists: 0, subbedIn: false });
    }
    w.benches[s] = (benches[s] || []).map((b, idx) => ({
      ...normalizePlayerSpec(b, s, 11 + idx, options.delta || 0),
      used: false,
      isKeeper: /门将/.test(b.primaryPos || ''),
    }));
  }
  syncCaptains(w, false);
  return w;
}

export function note(w, type, p, info = {}) {
  const a = { t: w.t, type, id: p?.id || 0, uid: p?.uid || null, num: p?.num || 0, x: w.ball.x, z: w.ball.z, y: w.ball.y, ...info };
  w.log.push(a);
  w.stats[type] = (w.stats[type] || 0) + 1;
  return a;
}

export function strike(b, x, z, speed, loft = 0, spinY = 0, spinTop = 0) {
  const g = Math.max(1e-7, len(x - b.x, z - b.z));
  b.vx = speed * (x - b.x) / g;
  b.vz = speed * (z - b.z) / g;
  b.vy = loft;
  b.spinY = clamp(Number(spinY) || 0, -14, 14);
  b.spinTop = clamp(Number(spinTop) || 0, -10, 12);
}

export function roll(b, h = DT) {
  const air = b.y > R + 0.00001 || b.vy > 0;
  // V8.4-C.10 U3: Richer FIFA grass rolling drag (~19% shorter roll: 12m/s -> ~18.2m, 20m/s -> ~44.4m) to stop ice-rink touchline glide
  const td = b._t?.turfDrag ?? 2.38;
  const v = len(b.vx, b.vz), drag = air ? 0.068 * v : td + 0.110 * v;
  const m = v > 0 ? Math.max(0, 1 - h * drag / v) : 0;
  const sy = b.spinY || 0, st = b.spinTop || 0;
  if (air && v > 2.2) {
    // Realistic Magnus lateral bend (banana curve) and topspin dip (knuckle/elevator drop)
    const invV = 1 / v;
    const nx = -b.vz * invV, nz = b.vx * invV;
    if (Math.abs(sy) > 0.05) {
      const aLat = sy * v * 0.0155;
      b.vx += nx * aLat * h;
      b.vz += nz * aLat * h;
    }
    if (Math.abs(st) > 0.05) {
      const aDip = st * v * 0.0115;
      b.vy -= aDip * h;
    }
    b.spinY = sy * Math.max(0, 1 - 0.34 * h);
    b.spinTop = st * Math.max(0, 1 - 0.30 * h);
  } else if (!air) {
    b.spinY = sy * Math.max(0, 1 - 3.2 * h);
    b.spinTop = st * Math.max(0, 1 - 3.4 * h);
  }
  b.x += b.vx * h * (1 + m) * 0.5;
  b.z += b.vz * h * (1 + m) * 0.5;
  b.vx *= m; b.vz *= m;
  if (air) {
    b.y += h * (b.vy - 4.905 * h);
    b.vy -= 9.81 * h;
    if (b.y <= R) {
      b.y = R;
      // V8.4-C.10 U4: Lively authentic FIFA turf elasticity (2.0m drop rebounds ~0.97m -> 0.51m -> 0.32m 3-bounce decay, then settles cleanly!)
      const bounce = b.vy < -1.42;
      b.vy = bounce ? -b.vy * 0.64 : 0;
      const topKick = 1 + 0.015 * clamp(b.spinTop || 0, -5, 10);
      b.vx *= 0.83 * topKick; b.vz *= 0.83 * topKick;
      if (bounce && Math.abs(b.spinY || 0) > 0.5 && v > 2) {
        const nx = -b.vz / Math.max(2, v), nz = b.vx / Math.max(2, v);
        b.vx += nx * b.spinY * 0.105;
        b.vz += nz * b.spinY * 0.105;
      }
      b.spinY = (b.spinY || 0) * 0.48;
      b.spinTop = (b.spinTop || 0) * 0.46;
    }
  } else {
    b.y = R; b.vy = 0;
  }
}

export function topSpeed(p) {
  const formMult = 1 + 0.015 * clamp(Number(p.formTier) || 0, -2, 2);
  // Crisp full speed through first ~65' (energy >= 0.70), then tangible late-match fatigue drop after ~70' so subs shine!
  const energyCurve = 0.74 + 0.26 * clamp((p.energy - 0.14) / 0.56, 0, 1);
  // V8.4-C.10.1: True 4-tier Premier League attribute spread (run=3 -> ~6.72m/s slow CB vs run=9 -> ~8.85m/s elite sprinter)
  return (5.65 + p.run * 0.355) * energyCurve * formMult * (p._t?.speedMult ?? 1);
}

export function dribbleTopSpeed(p) {
  // Carry + dribble attributes govern how close to full athletic top speed a carrier can run with the ball
  const dr = p._t?.dribbleRatio ?? 0.75;
  const carryRatio = clamp(dr + 0.018 * (p.carry || 5) + 0.006 * (p.dribble || 5), dr + 0.04, Math.min(0.99, dr + 0.19));
  return topSpeed(p) * carryRatio;
}

export function wakeTeam(w, side = -1, delay = 0.025, onTacticShift = false) {
  for (const p of w.players) {
    if (p.out || !p.i) continue;
    if (side >= 0 && p.s !== side) continue;
    if (onTacticShift) {
      const obey = obeyFactor(w, p);
      // Obedient & standard players immediately break old plans to execute the coach's new instruction;
      // low-obedience mavericks respond noticeably more sluggishly.
      p.next = Math.min(p.next, w.t + (obey >= 0.80 ? delay : 0.28) + (p.i % 4) * 0.014);
      if (obey >= 0.82 && p.pending && p.pending.type === 'pass' && p.pending.at - w.t > 0.12) {
        p.pending = null;
        p.idea = null;
      }
    } else {
      p.next = Math.min(p.next, w.t + delay + (p.i % 4) * 0.012);
    }
  }
}

const ORDER_ENERGY_MULT = {
  attack: 1.20,
  wing: 1.03,
  balanced: 1.0,
  possession: 0.94,
  counter: 0.92,
  defend: 0.82,
};

export function advance(w) {
  w.t = (++w.n) * DT;
  if (w.phase === 'open') {
    const possSide = w.own ? w.own.s : (w.flight?.type === 'pass' ? w.flight.s : null);
    if (possSide != null) w.teamStats[possSide].possession++;
  }
  // Scale energy drain inversely to match length so a 4-min match follows a true 90-min curve (HT 76-84%, FT 50-65%)!
  const energyScale = w.halfSecs ? clamp((2700 / Math.max(90, w.halfSecs)) * 1.15, 1, 32) : 1;
  const attSide = w.own ? w.own.s : (w.flight ? w.flight.s : -1);
  const attBallDepth = attSide >= 0 ? depth(w, attSide, w.ball.x) : 52.5;
  const inTransition = attSide >= 0 && (w.counterWindowUntil?.[attSide] || 0) > w.t;
  const vsHighPress = attSide >= 0 && w.orders?.[1 - attSide] === 'attack';
  const inOwnBuildUp = attSide >= 0 && attBallDepth < 35 && !inTransition && !vsHighPress;
  for (const p of w.players) {
    if (p.out) continue;
    if (p.formUntil > 0 && w.t >= p.formUntil) {
      p.formUntil = 0;
      p.formTier = p.baseFormTier ?? 0;
      p.formReason = p.baseFormReason || '';
    }
    if (p.obeyModUntil > 0 && w.t >= p.obeyModUntil) {
      p.obeyModUntil = 0;
      p.obeyMod = 0;
    }
    const dx = p.tx - p.x, dz = p.tz - p.z, r = len(dx, dz), speed = len(p.vx, p.vz);
    const top = topSpeed(p);
    const distBall = gap(p, w.ball);
    // V8.4-C.10.1 + V5.3: 6-tier Premier League speed hierarchy (now active during opposing pass-flight & 3s transition recovery!)
    const isDefending = Boolean((w.own && w.own.s !== p.s) || (!w.own && w.flight?.type === 'pass' && w.flight.s !== p.s));
    const defBallDepth = depth(w, p.s, w.ball.x);
    const myDepth = depth(w, p.s, p.x);
    const pOrder = w.orders?.[p.s] || 'balanced';
    const isReceiver = w.flight?.to === p.id;
    const isBoxSprintJob = p.job === 'near-post' || p.job === 'far-post' || p.job === 'back-post' || p.job === 'cutback'
      || p.job === 'channel-run' || p.job === 'pin-cb' || p.job === 'overlap' || p.job === 'give-and-go'
      || p.job === 'third-man' || p.job === 'late-run';
    const isLastDitchDef = isDefending && p.back && defBallDepth < 48 && (myDepth > defBallDepth - 4.5 || (myDepth > depth(w, p.s, p.tx) + 2.2 && r > 4.5));
    const isDefTransitionRecovery = isDefending && w.lastTurnoverSide === p.s && (w.t - (w.lastTurnoverAt ?? -99)) <= 3.0 && myDepth > defBallDepth + 1.5 && r > 2.2;
    const isCounterArrow = inTransition && attSide === p.s && (p.front || p.wide) && (isBoxSprintJob || p.job === 'break' || p.job === 'width');

    const spdTune = p._t?.speedMult ?? 1;
    let roleCap;
    if (!p.i) {
      roleCap = top;
    } else if (w.own === p) {
      // Ball carrier capped by carry+dribble curve (calm in own build-up unless driving into open space, explosive on breaks!)
      const dTop = dribbleTopSpeed(p);
      roleCap = (p.job === 'windup' || p.job === 'scan' || p.job === 'shield') ? Math.min(dTop, 5.4 * spdTune) : dTop;
    } else if (
      p.job === 'break' || p.job === 'race' || p.job === 'loose' || p.job === 'follow-shot' || p.job === 'feint'
      || isCounterArrow || isLastDitchDef
      || (isBoxSprintJob && attBallDepth > 50)
      || (p.job === 'press' && !inOwnBuildUp && (defBallDepth < 42 || distBall < 7.5))
      || (p.job === 'mark' && (myDepth < 34 || depth(w, p.s, p.tx) < 31) && r > 2.6)
      || (isReceiver && (!inOwnBuildUp || r > 4.5))
    ) {
      // T5: Explosive Maximal Sprint (1.00 * top, strictly reserved for transitions, breaks, box-crashing runs, close-range pressing, danger-zone tracking, 50/50 races & emergency saves!)
      roleCap = top;
    } else if (
      isBoxSprintJob || p.job === 'edge' || p.job === 'receive-run' || p.job === 'pursue'
      || isDefTransitionRecovery
      || (isDefending && defBallDepth < 54 && r > 4.6)
      || (p.job === 'mark' && defBallDepth < 54 && r > 2.2)
      || (p.job === 'press' && !inOwnBuildUp && (defBallDepth < 68 || distBall < 14 || pOrder === 'attack'))
      || (p.job === 'screen' && distBall < 18 && defBallDepth < 78)
    ) {
      // T4: High-Speed Run / HSR (~0.92 * top -> ~6.1-8.5 m/s scaled by run attribute)
      roleCap = top * 0.92;
    } else if (
      p.job === 'press' || p.job === 'receive' || p.job === 'mark'
      || (!inOwnBuildUp && (p.job === 'triangle' || p.job === 'pocket' || p.job === 'screen'))
      || (!inOwnBuildUp && (p.job === 'support' || p.job === 'width') && (attBallDepth > 54 || r > 5.2))
      || (isDefending && r > 4.6 && !inOwnBuildUp)
      || (isDefending && !p.front && myDepth > depth(w, p.s, p.tx) + 3.8 && r > 5.0)
    ) {
      // T3: Tempo Acceleration / Active Press / Defensive Shape Recovery (~0.81 * top; calmer when pressing opponent's deep build-up)
      const pressCalm = (p.job === 'press' && inOwnBuildUp && pOrder !== 'attack') ? 0.65 : 0.81;
      roleCap = top * pressCalm;
    } else if (inOwnBuildUp) {
      // T0 / T1: Calm Own-Third Build-Up Rhythm for distant players, while nearby outlets & backs pushing up into vacated grass move briskly!
      const bp = w.tuning?.buildUpPace ?? 0.41;
      const bpRatio = Math.abs(bp - 0.41) < 1e-6 ? 1.0 : clamp(bp / 0.41, 0.55, 2.15);
      const backPushUp = !isDefending && p.back && myDepth < 44 && depth(w, p.s, p.tx) > myDepth + 2.5 && r > 3.2;
      const gkExitBox = !isDefending && Boolean(w.own && !w.own.i && w.own.s === p.s) && myDepth < 28 && depth(w, p.s, p.tx) > myDepth + 2.5 && r > 2.5;
      const activeOutlet = !isDefending && (distBall < 30 || (p.back && r > 4.5)) && (p.job === 'support' || p.job === 'triangle' || p.job === 'width' || p.job === 'protect') && r > 2.2;
      const fwdDropToBlock = isDefending && p.front && myDepth > depth(w, p.s, p.tx) + 6.0 && r > 5.0;
      const farWeak = distBall > 34 && r < 6.0;
      const baseFrac = gkExitBox ? 0.81 : backPushUp ? 0.74 : activeOutlet ? 0.68 : fwdDropToBlock ? 0.72 : farWeak ? 0.30 : r > 7.5 ? 0.50 : 0.41;
      roleCap = top * (bpRatio === 1.0 ? baseFrac : clamp(baseFrac * bpRatio, 0.20, 0.98));
    } else if (!isDefending && p.back && myDepth < 44 && attBallDepth < 60 && depth(w, p.s, p.tx) > myDepth + 3.0 && r > 3.5) {
      // Attacking backs pushing up from own half into vacated grass step up briskly without compressing high-line attacks
      roleCap = top * 0.72;
    } else if (distBall < 26 || r > 6.8) {
      // T2: Cruising Positional Run (~0.57 * top -> ~3.8-5.2 m/s)
      roleCap = top * (r > 8.2 ? 0.68 : 0.57);
    } else {
      // T0 / T1: Far Weak-Side Positional Walk/Jog (~2.1-3.3 m/s)
      roleCap = top * (distBall > 36 && r < 5.5 ? 0.30 : 0.42);
    }
    const paceScaled = spdTune === 1 ? p.pace : p.pace * spdTune;
    const want = Math.min(paceScaled, roleCap, Math.sqrt(Math.max(0, r - 0.03) * 16.5 * (spdTune === 1 ? 1 : Math.max(0.55, spdTune))), r * 5.9);
    const scale = want / Math.max(0.01, r);
    let ax = dx * scale - p.vx, az = dz * scale - p.vz;
    const brake = ax * p.vx + az * p.vz < 0;
    const ag = w.tuning?.agilityMult ?? 1;
    const brakeAccel = (speed > 5.0 ? 6.65 : 7.60) * ag;
    // Explosive first-3-step burst scaled by run attribute; pressing defenders also burst when closing into tackle range!
    const isPress = p.job === 'press' || p.job === 'mark';
    const pressBurst = p.job === 'press' && distBall < 8.5;
    const firstStepBurst = !brake && (!isPress || pressBurst) && speed < 3.6 && want > 4.6 ? 1.18 : 1.0;
    const runAccel = (isPress && !pressBurst ? (4.55 + p.run * 0.39) : (4.70 + p.run * 0.42)) * firstStepBurst * ag;
    const t = Math.min(1, (brake ? brakeAccel : runAccel) * DT / Math.max(0.00001, len(ax, az)));
    p.vx += t * ax; p.vz += t * az;
    const velYaw = speed > 0.75 ? bearing(p.vx, p.vz) : r > 0.7 && want > 0.2 ? bearing(dx, dz) : bearing(w.ball.x - p.x, w.ball.z - p.z);
    let yaw = velYaw;
    if (p.faceUntil > w.t) {
      const angOffVel = speed > 1.0 ? Math.abs(wrap(p.face - velYaw)) : 0;
      const isCrabMove = p.i > 0 && speed > 1.15 && angOffVel > 0.68;
      const isKickPlant = (p.job === 'windup' || p.job === 'scan') && speed < 3.85 && gap(p, w.ball) < 0.95 && (p.crabTime || 0) < 0.52;
      if (!isCrabMove) {
        yaw = p.face;
        p.crabTime = Math.max(0, (p.crabTime || 0) - DT * 2.5);
      } else if (isKickPlant) {
        yaw = p.face;
        p.crabTime = (p.crabTime || 0) + DT;
      } else {
        // Real footballers only side-shuffle/backpedal 1–2 brief steps (<0.28s) at low jockey speed (<2.65 m/s) over short range!
        const canCrab = speed <= 2.65 && r <= 2.25 && (p.crabCdUntil || 0) <= w.t && (p.crabTime || 0) < 0.28;
        if (canCrab) {
          yaw = p.face;
          p.crabTime = (p.crabTime || 0) + DT;
          if (p.crabTime >= 0.28) p.crabCdUntil = w.t + 1.25;
        } else {
          if ((p.crabTime || 0) > 0.08 && (p.crabCdUntil || 0) <= w.t) p.crabCdUntil = w.t + 1.15;
          p.crabTime = 0;
        }
      }
    } else {
      p.crabTime = Math.max(0, (p.crabTime || 0) - DT * 2.4);
    }
    const turnRate = (9.2 - speed * 0.26) * ag;
    p.yaw += clamp(wrap(yaw - p.yaw), -DT * turnRate, DT * turnRate);
    p.x += p.vx * DT; p.z += p.vz * DT;
    // Athletic Premier League stride cadence (matched 1:1 to players.js leg length mix(1.12, 3.16) over 7.4 m/s for zero foot-sliding!)
    p.stride += DT * speed / (1.12 + 2.04 * clamp(speed / 7.4));
    if (w.phase === 'open') p.distance = (p.distance || 0) + DT * speed;
    if (w.phase === 'open') {
      const orderMult = ORDER_ENERGY_MULT[w.orders?.[p.s]] ?? 1.0;
      const gkMult = p.i === 0 ? 0.35 : 1.0;
      // Calibrated 90-min physiological stamina curve: base match load + aerobic + relative-intensity anaerobic (HT ~80%, FWD_min ~69%, FT ~62%)!
      const relSpd = speed / Math.max(6.4, top);
      const effort = 9.6 + speed * 1.75 + 3.6 * relSpd * relSpd;
      const stamMult = clamp(1.07 - 0.020 * p.stamina, 0.87, 1.04);
      p.energy = clamp(p.energy + DT * energyScale * gkMult * (0.0000395 - 0.00000720 * effort * orderMult * stamMult), 0.16, 1);
    }
  }
  // Local contact separation
  const a = w.players;
  for (let j = 1; j < a.length; j++) {
    const p = a[j]; if (p.out) continue;
    for (let k = 0; k < j; k++) {
      const q = a[k], x = p.x - q.x, z = p.z - q.z;
      if (q.out || Math.abs(x) > 0.64 || Math.abs(z) > 0.64) continue;
      const d = len(x, z); if (d >= 0.64) continue;
      const nx = d ? x / d : 1, nz = d ? z / d : 0, g = (0.64 - d) * 0.5;
      p.x += g * nx; p.z += g * nz; q.x -= g * nx; q.z -= g * nz;
      const u = Math.min(0, (p.vx - q.vx) * nx + (p.vz - q.vz) * nz) * 0.53;
      p.vx -= nx * u; p.vz -= nz * u; q.vx += nx * u; q.vz += nz * u;
    }
  }
  for (const p of a) {
    const v = len(p.vx, p.vz), limit = topSpeed(p);
    if (v > limit) { p.vx *= limit / v; p.vz *= limit / v; }
    if (p.x < -1 || p.x > 106) { p.x = clamp(p.x, -1, 106); p.vx = 0; }
    if (p.z < -1 || p.z > 69) { p.z = clamp(p.z, -1, 69); p.vz = 0; }
  }
}
