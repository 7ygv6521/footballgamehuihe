// V8.2 Realistic Ace Skills (王牌绝活 · 精简 8 项 · 每人限持 1 项) & Set-Piece/Captain Duties.
// Pure deterministic helpers shared by both match engine and career layer.

export const ACE_SKILLS = Object.freeze({
  long_shot: Object.freeze({
    id: 'long_shot',
    name: '远射重炮',
    short: '重炮',
    badge: '远射重炮',
    groups: Object.freeze([2, 3]),
    desc: '禁区外及弧顶射门触发重炮绝活，大幅强化射正、破门与穿透封堵力（满10属性依然生效）',
    color: '#f59e0b',
    glow: '#ea580c',
  }),
  poacher: Object.freeze({
    id: 'poacher',
    name: '禁区嗅觉',
    short: '嗅觉',
    badge: '禁区嗅觉',
    groups: Object.freeze([3]),
    desc: '禁区内抢点与近距离终结冷静度强化，破门转化与射正稳定突破上限',
    color: '#ef4444',
    glow: '#dc2626',
  }),
  through_pass: Object.freeze({
    id: 'through_pass',
    name: '手术刀直塞',
    short: '直塞',
    badge: '手术刀直塞',
    groups: Object.freeze([2, 3]),
    desc: '向前穿透与关键直塞显著压低被断风险、提升穿透传球质量',
    color: '#06b6d4',
    glow: '#0891b2',
  }),
  whipped_cross: Object.freeze({
    id: 'whipped_cross',
    name: '圆月弯刀',
    short: '弯刀',
    badge: '圆月弯刀',
    groups: Object.freeze([1, 2, 3]),
    desc: '边路传中、倒三角与大范围长传转移落点精准，极大强化边路起球威胁',
    color: '#3b82f6',
    glow: '#2563eb',
  }),
  aerial_king: Object.freeze({
    id: 'aerial_king',
    name: '制空霸主',
    short: '制空',
    badge: '制空霸主',
    groups: Object.freeze([1, 3]),
    desc: '头球争顶、高空解围与角球头槌攻门全面强化',
    color: '#8b5cf6',
    glow: '#7c3aed',
  }),
  iron_wall: Object.freeze({
    id: 'iron_wall',
    name: '铁闸拦截',
    short: '铁闸',
    badge: '铁闸拦截',
    groups: Object.freeze([1, 2]),
    desc: '抢断、禁区封堵与传球拦截对抗判定全面强化',
    color: '#10b981',
    glow: '#059669',
  }),
  miracle_save: Object.freeze({
    id: 'miracle_save',
    name: '门线神扑',
    short: '神扑',
    badge: '门线神扑',
    groups: Object.freeze([0]),
    desc: '面对高危射门或远射重炮触发门线神扑，扑救与抱稳率显著跃升',
    color: '#38bdf8',
    glow: '#0284c7',
  }),
  set_piece: Object.freeze({
    id: 'set_piece',
    name: '定位球大师',
    short: '定位球',
    badge: '定位球大师',
    groups: Object.freeze([1, 2, 3]),
    desc: '主罚点球、任意球与角球时大幅提升精准度与直接破门威胁',
    color: '#eab308',
    glow: '#ca8a04',
  }),
});

export const ACE_SKILL_IDS = Object.freeze(Object.keys(ACE_SKILLS));

export function isValidAceSkill(id) {
  return typeof id === 'string' && Object.prototype.hasOwnProperty.call(ACE_SKILLS, id);
}

export function aceSkillMeta(id) {
  return isValidAceSkill(id) ? ACE_SKILLS[id] : null;
}

function posGroupOf(p) {
  const pos = String(p?.primaryPos || p?.role || '');
  if (/门将/.test(pos)) return 0;
  if (/卫/.test(pos)) return 1;
  if (/锋/.test(pos)) return 3;
  return 2;
}

function attrOf(p, idx, key) {
  if (Array.isArray(p?.attributes) && Number.isFinite(p.attributes[idx])) return Number(p.attributes[idx]);
  if (key && Number.isFinite(p?.[key])) return Number(p[key]);
  return 5;
}

export function migrateLegacySpecial(p) {
  if (!p) return null;
  if (isValidAceSkill(p.aceSkill)) return p.aceSkill;
  const sp = p.special;
  if (sp == null) return null;
  const g = posGroupOf(p);
  const pos = String(p.primaryPos || '');
  const isWing = /边|翼/.test(pos);
  if (sp === 11 || g === 0) return 'miracle_save';
  if (sp === 10) return 'aerial_king';
  if (sp === 7 || sp === 8) return 'iron_wall';
  if (sp === 6) return g === 3 && attrOf(p, 6, 'shooting') >= 7 ? 'poacher' : 'long_shot';
  if (sp === 3) return isWing ? 'whipped_cross' : 'through_pass';
  if (sp === 5) return isWing || g === 1 ? 'whipped_cross' : g === 3 ? 'long_shot' : 'through_pass';
  if (sp === 4) {
    if (attrOf(p, 3, 'passing') >= 7 && g >= 1) return 'set_piece';
    return g === 3 ? 'poacher' : g === 1 ? 'iron_wall' : 'through_pass';
  }
  return null;
}

export function playerAceSkill(p) {
  if (!p) return null;
  if (isValidAceSkill(p.aceSkill)) return p.aceSkill;
  return migrateLegacySpecial(p);
}

// Pick the best-fitting single realistic ace skill for a player given their position, attributes & preferences.
export function pickAceSkillForPlayer(p, rng = () => 0.5) {
  if (!p) return null;
  const g = posGroupOf(p);
  if (g === 0) return 'miracle_save';
  const pos = String(p.primaryPos || '');
  const isWing = /边|翼/.test(pos);
  const isCb = /中卫/.test(pos);
  const isDm = /后腰/.test(pos);
  const pass = attrOf(p, 3, 'passing');
  const drib = attrOf(p, 5, 'dribbling');
  const shot = attrOf(p, 6, 'shooting');
  const tack = attrOf(p, 7, 'pressing');
  const phys = attrOf(p, 8, 'strength');
  const head = attrOf(p, 10, 'heading');
  const xWidth = Number(p.preferences?.xWidth) || 0;
  const xRisk = Number(p.preferences?.xRisk) || 0;
  const xFinish = Number(p.preferences?.xFinish) || 0;

  const candidates = [];
  if (g === 1) {
    candidates.push(['iron_wall', tack * 1.4 + phys * 0.6 + (isCb ? 2 : 0)]);
    if (isCb || head >= 7) candidates.push(['aerial_king', head * 1.5 + phys * 0.5 + (isCb ? 1.5 : 0)]);
    if (isWing || xWidth > 0) candidates.push(['whipped_cross', pass * 1.1 + drib * 0.8 + (isWing ? 3.5 : 0)]);
    if (pass >= 7) candidates.push(['set_piece', pass * 1.15 + shot * 0.4]);
  } else if (g === 2) {
    candidates.push(['through_pass', pass * 1.35 + (xRisk > 0 ? 1.8 : 0) + (isDm ? -1 : 1)]);
    candidates.push(['iron_wall', tack * 1.3 + phys * 0.5 + (isDm ? 3.5 : -1)]);
    if (isWing || xWidth > 0) candidates.push(['whipped_cross', pass * 1.1 + drib * 0.8 + (isWing ? 3.2 : 0)]);
    if (shot >= 6) candidates.push(['long_shot', shot * 1.25 + (xFinish > 0 ? 1.5 : 0)]);
    if (pass >= 6 && shot >= 6) candidates.push(['set_piece', (pass + shot) * 0.72 + 1.2]);
  } else {
    candidates.push(['poacher', shot * 1.35 + attrOf(p, 4, 'control') * 0.5 + (isWing ? -1.5 : 1.5)]);
    candidates.push(['long_shot', shot * 1.25 + (xFinish > 0 ? 1.4 : 0) + (isWing ? 1 : 0)]);
    if (head >= 7 && !isWing) candidates.push(['aerial_king', head * 1.45 + phys * 0.5]);
    if (isWing || xWidth > 0) candidates.push(['whipped_cross', pass * 1.1 + drib * 0.9 + (isWing ? 3 : 0)]);
    if (pass >= 7) candidates.push(['through_pass', pass * 1.15 + drib * 0.5]);
    if (pass >= 6 && shot >= 7) candidates.push(['set_piece', (pass + shot) * 0.7]);
  }

  candidates.sort((a, b) => b[1] - a[1]);
  const top = candidates.slice(0, Math.min(3, candidates.length));
  const r = rng();
  if (top.length === 1 || r < 0.56) return top[0][0];
  if (top.length === 2 || r < 0.84) return top[1][0];
  return top[2][0];
}

// Match-engine combat modifiers (always break the 10-attribute ceiling cleanly, deterministic).
export function aceShotBonus(actor, event, { depth = 20, inBox = false } = {}) {
  const ace = playerAceSkill(actor);
  if (!ace) return null;
  const restartKind = event?.result?.restart?.kind || null;
  const isHeader = event?.result?.aerial?.mode === 'header';

  if (ace === 'set_piece' && (restartKind === 'penalty' || restartKind === 'direct_free')) {
    return {
      id: ace,
      name: ACE_SKILLS[ace].name,
      ceilingBonus: 1.5,
      onTargetPoints: restartKind === 'penalty' ? 8 : 14,
      beatKeeperPoints: restartKind === 'penalty' ? 12 : 16,
    };
  }
  if (ace === 'aerial_king' && isHeader) {
    return {
      id: ace,
      name: ACE_SKILLS[ace].name,
      ceilingBonus: 1.6,
      onTargetPoints: 9,
      beatKeeperPoints: 11,
    };
  }
  if (ace === 'poacher' && inBox && !restartKind) {
    return {
      id: ace,
      name: ACE_SKILLS[ace].name,
      ceilingBonus: 1.25,
      onTargetPoints: 6,
      beatKeeperPoints: 9,
    };
  }
  if (ace === 'long_shot' && !inBox && !isHeader && !restartKind && depth > 16.5 && depth <= 39) {
    return {
      id: ace,
      name: ACE_SKILLS[ace].name,
      ceilingBonus: 0.95,
      onTargetPoints: 5,
      beatKeeperPoints: 6,
    };
  }
  return null;
}

export function acePassBonus(actor, event) {
  const ace = playerAceSkill(actor);
  if (!ace || !event || event.type !== 'pass') return null;
  const restartKind = event.result?.restart?.kind || null;
  if (ace === 'set_piece' && (restartKind === 'corner' || restartKind === 'direct_free' || restartKind === 'indirect_free')) {
    return { id: ace, name: ACE_SKILLS[ace].name, ceilingBonus: 1.8 };
  }
  const intent = event.tacticalIntent || event.result?.tacticalIntent || '';
  const startY = event.start?.y ?? 40.18;
  const wide = Math.abs(startY - 40.18) > 19;
  const loft = Boolean(event.result?.loft || event.loft);
  if (ace === 'whipped_cross' && (intent === 'cross' || intent === 'cutback' || (wide && loft) || restartKind === 'corner')) {
    return { id: ace, name: ACE_SKILLS[ace].name, ceilingBonus: 1.55 };
  }
  const mode = event.result?.mode || event.mode || '';
  const dir = event.side === 0 ? 1 : -1;
  const progress = event.target && event.start ? (event.target.x - event.start.x) * dir : 0;
  if (ace === 'through_pass' && !restartKind && (mode === 'space' || progress >= 9)) {
    return { id: ace, name: ACE_SKILLS[ace].name, ceilingBonus: 1.45 };
  }
  return null;
}

export function aceDefenseBonus(player, kind) {
  const ace = playerAceSkill(player);
  if (!ace) return null;
  if (ace === 'iron_wall' && (kind === 'block' || kind === 'intercept' || kind === 'tackle')) {
    return { id: ace, name: ACE_SKILLS[ace].name, ceilingBonus: 1.35, scoreMultiplier: 1.12 };
  }
  if (ace === 'aerial_king' && kind === 'aerial') {
    return { id: ace, name: ACE_SKILLS[ace].name, ceilingBonus: 1.55, scoreMultiplier: 1.16 };
  }
  if (ace === 'miracle_save' && (kind === 'keeper' || kind === 'keeperIntercept')) {
    return { id: ace, name: ACE_SKILLS[ace].name, ceilingBonus: 0.85, scoreMultiplier: 1.07 };
  }
  return null;
}

// Smart automatic defaults for Set-Piece Takers & Captain from any list of outfield / squad IDs.
export function autoPickDuty(people, starterIds, kind, season = 1) {
  const candidates = (starterIds || [])
    .map(uid => people?.[uid])
    .filter(p => p && p.job === 'player');
  const outfield = candidates.filter(p => posGroupOf(p) !== 0);
  const pool = kind === 'captain' ? candidates : (outfield.length ? outfield : candidates);
  if (!pool.length) return null;

  const scoreOf = p => {
    const a = p.attributes || [];
    const pass = a[3] || 5, ctrl = a[4] || 5, shot = a[6] || 5, mental = a[9] || 5;
    const ace = playerAceSkill(p);
    if (kind === 'penalty') {
      return shot * 3.0 + mental * 1.4 + ctrl * 0.8 + (ace === 'set_piece' ? 14 : ace === 'poacher' ? 5 : ace === 'long_shot' ? 3 : 0);
    }
    if (kind === 'freeKick') {
      return pass * 2.1 + shot * 2.1 + ctrl * 0.9 + (ace === 'set_piece' ? 16 : ace === 'long_shot' ? 5 : ace === 'whipped_cross' ? 4 : 0);
    }
    if (kind === 'corner') {
      return pass * 2.8 + ctrl * 1.0 + (ace === 'set_piece' ? 15 : ace === 'whipped_cross' ? 10 : ace === 'through_pass' ? 3 : 0);
    }
    // captain: leadership (mental + obey + seniority + overall)
    const birthYear = Number(String(p.born || '2000').slice(0, 4)) || 2000;
    const pAge = 2025 + season - birthYear;
    const obey = Number(p.preferences?.xObey) || 0;
    return mental * 3.2 + obey * 2.4 + Math.min(10, Math.max(0, pAge - 21)) * 0.9 + (a.reduce((x, y) => x + y, 0) / 12) * 1.4;
  };

  return pool.slice().sort((a, b) => scoreOf(b) - scoreOf(a) || String(a.id).localeCompare(String(b.id)))[0]?.id || null;
}

export function resolveClubDuties(s, clubId, starterIds, preferred = null) {
  const t = s.world.clubs[clubId];
  const src = preferred || (clubId === s.club ? s.plan?.duties : t?.duties) || {};
  const people = s.world.people;
  const outfieldIds = (starterIds || []).filter(uid => people[uid] && posGroupOf(people[uid]) !== 0);
  const validOut = uid => uid && outfieldIds.includes(uid);
  const validAny = uid => uid && (starterIds || []).includes(uid);
  return {
    penalty: validOut(src.penalty) ? src.penalty : autoPickDuty(people, starterIds, 'penalty', s.season),
    freeKick: validOut(src.freeKick) ? src.freeKick : autoPickDuty(people, starterIds, 'freeKick', s.season),
    corner: validOut(src.corner) ? src.corner : autoPickDuty(people, starterIds, 'corner', s.season),
    captain: validAny(src.captain) ? src.captain : autoPickDuty(people, starterIds, 'captain', s.season),
  };
}
