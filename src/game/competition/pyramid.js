// V8.1: 3-Tier 30-Club Domestic Pyramid Constants, Club Directory & Fast Statistical Match Simulator

export const DIV_COUNT = 3;
export const DIV_SIZE = 10;
export const TOTAL_CLUBS = 30;

export const DIV_NAMES = Object.freeze(['超级联赛', '甲级联赛', '乙级联赛']);
export const DIV_SHORT = Object.freeze(['超联', '甲级', '乙级']);

export const ALL_CLUBS = Object.freeze([
  // Tier 0 · 超级联赛 (0..9, exact V8.0 clubs preserved)
  '海港城', '江南联', '山城竞技', '北川', '滨海蓝星', '松林', '河西联', '南岭', '东湖城', '西湾',
  // Tier 1 · 甲级联赛 (10..19)
  '金陵凤凰', '津门海狮', '蓉城青竹', '鹭岛海风', '钱塘江潮', '齐鲁泰岳', '关中秦川', '楚江飞翼', '盛京铁骑', '岭南木棉',
  // Tier 2 · 乙级联赛 (20..29)
  '渔村海鸥', '铁厂联', '运河舟子', '矿山红星', '古城先锋', '溪谷青年', '盐城白鹭', '山脚联合', '港口灯塔', '麦田勇士',
]);

export const COACH_NAMES = Object.freeze([
  // Tier 0
  '顾锋', '蒋桐', '陆宁', '沈毅', '邱雨', '庄铭', '宋凡', '郭睿', '汪浩', '方哲',
  // Tier 1
  '韩立诚', '贺长林', '邓明远', '傅青山', '严志军', '董建华', '范文博', '石海涛', '崔振东', '吕景川',
  // Tier 2
  '丁守业', '任晓峰', '袁大勇', '薛启明', '姜铁军', '雷向东', '田树人', '韦子健', '葛春生', '焦永康',
]);

export const CLUB_HUES = Object.freeze([
  // Tier 0 (exact existing hues)
  153, 208, 22, 267, 189, 115, 348, 181, 220, 40,
  // Tier 1
  12, 200, 142, 174, 232, 34, 285, 326, 248, 8,
  // Tier 2
  196, 214, 162, 356, 46, 128, 186, 28, 256, 84,
]);

// Fixed zero-inflation commercial pools per division (tenths of 万元, e.g. 280000 = 2.80 亿)
// All 3 divisions share the exact same 3-tier fixed wage table (15 / 7 / 2 万/轮; staff 5 / 2.5 / 1 万/轮; youth 0).
export const DIV_POOLS = Object.freeze([
  Object.freeze({
    div: 0, name: '超级联赛', short: '超联',
    total: 280000, base: 160000, mid: 120000,
    minShare: 0.04, maxShare: 0.18,
    baseTiers: Object.freeze([20000, 16500, 13500]), // 2×2000 + 4×1650 + 4×1350 = 16000 万
    classicBase: 16000,
    injectLo: 2000, injectHi: 4800, injectBase: 1400, injectSlope: 28,
    heatTarget: 62,
  }),
  Object.freeze({
    div: 1, name: '甲级联赛', short: '甲级',
    total: 150000, base: 95000, mid: 55000,
    minShare: 0.05, maxShare: 0.17,
    baseTiers: Object.freeze([11500, 9500, 8500]), // 2×1150 + 4×950 + 4×850 = 9500 万
    classicBase: 9500,
    injectLo: 1100, injectHi: 2600, injectBase: 800, injectSlope: 15,
    heatTarget: 54,
  }),
  Object.freeze({
    div: 2, name: '乙级联赛', short: '乙级',
    total: 92000, base: 62000, mid: 30000,
    minShare: 0.06, maxShare: 0.15,
    baseTiers: Object.freeze([7000, 6200, 5800]), // 2×700 + 4×620 + 4×580 = 6200 万 (min 580+180=760 > 738 min payroll!)
    classicBase: 6200,
    injectLo: 700, injectHi: 1700, injectBase: 500, injectSlope: 10,
    heatTarget: 46,
  }),
]);

export const CUP_SEEDED_LABELS = Object.freeze([
  '足协杯资格赛一',
  '足协杯资格赛二',
  '足协杯十六强',
  '足协杯八强',
  '足协杯半决赛',
  '足协杯决赛',
]);

export const CUP_LEGACY_LABELS = Object.freeze([
  '杯赛资格赛',
  '杯赛八强',
  '杯赛半决赛',
  '杯赛决赛',
]);

export const CUP_SEEDED_AFTER_ROUND = Object.freeze([1, 3, 6, 10, 14, 18]);
export const CUP_LEGACY_AFTER_ROUND = Object.freeze([2, 6, 12, 18]);

export function divOfClub(sOrWorld, clubId) {
  const w = sOrWorld?.world || sOrWorld;
  const t = w?.clubs?.[clubId];
  if (Number.isInteger(t?.div) && t.div >= 0 && t.div < DIV_COUNT) return t.div;
  return Math.min(DIV_COUNT - 1, Math.floor(Math.max(0, Number(clubId) || 0) / DIV_SIZE));
}

export function clubsInDiv(sOrWorld, div = 0) {
  const w = sOrWorld?.world || sOrWorld;
  const clubs = w?.clubs || [];
  if (clubs.length <= DIV_SIZE) return div === 0 ? clubs.map(t => t.id) : [];
  return clubs.filter(t => divOfClub(w, t.id) === div).map(t => t.id);
}

export function myDivOf(s) {
  return divOfClub(s, s?.club ?? 0);
}

export function divPoolCfg(div = 0) {
  return DIV_POOLS[div] || DIV_POOLS[0];
}

export function divLabel(div = 0) {
  return DIV_NAMES[div] || DIV_NAMES[0];
}

export function divShort(div = 0) {
  return DIV_SHORT[div] || DIV_SHORT[0];
}

export function isSeededCup(s) {
  if (s?.cupFormat === 'seeded6') return true;
  if (s?.cupFormat === 'legacy4') return false;
  return (s?.weeks || []).filter(w => w.kind === 'cup').length === 6;
}

export function cupFinalRound(s) {
  return isSeededCup(s) ? 5 : 3;
}

export function cupLabelFor(s, round) {
  return (isSeededCup(s) ? CUP_SEEDED_LABELS : CUP_LEGACY_LABELS)[round] || ('杯赛第 ' + (round + 1) + ' 轮');
}

export function clubHeritageRank(t) {
  const key = t?.persona?.tierKey;
  if (key === 'giant') return 3;
  if (key === 'contender') return 2;
  if (key === 'stubborn') return 1;
  return 0;
}

// Allocate the exact conserved division base pool across the 10 clubs currently in that division
export function allocateDivisionBasePools(clubsInDivision, div = 0, mode = 'tiered') {
  const cfg = divPoolCfg(div);
  const out = new Map();
  if (!clubsInDivision.length) return out;
  if (mode === 'classic') {
    for (const t of clubsInDivision) out.set(t.id, cfg.classicBase);
    return out;
  }
  // In Div 0 Season 1 (exact 10 classic IDs), preserve exact V7.9 assignments
  const sorted = clubsInDivision.slice().sort((a, b) =>
    (clubHeritageRank(b) - clubHeritageRank(a)) ||
    ((b.fanHeat ?? 55) - (a.fanHeat ?? 55)) ||
    (a.id - b.id)
  );
  const [hi, mid, lo] = cfg.baseTiers;
  for (let i = 0; i < sorted.length; i++) {
    const amt = i < 2 ? hi : i < 6 ? mid : lo;
    out.set(sorted[i].id, amt);
  }
  return out;
}

// Fast deterministic statistical match simulator for non-player divisions & non-player early cup ties (< 0.1ms/game).
// Produces the exact same result shape as full headless simulate(s, w, f).
export function fastSimulateMatch(s, w, f, { selectXIForFormation, isKeeper, shirtOf, banById, availableEnergyById, rating, seeded, hash }) {
  const world = s.world;
  const people = world.people;
  const rng = seeded(hash(`${world.seed}/fsim/${s.season}/${w.kind}/${w.round}/${f.id}/${f.home}-${f.away}`));

  const buildSide = (clubId) => {
    const t = world.clubs[clubId];
    const formation = Number.isInteger(t.lastFormation) ? t.lastFormation : (t.persona?.formation ?? 0);
    let xi = selectXIForFormation(world, clubId, formation, {
      banned: uid => Boolean(banById(s, w.kind, uid)),
      energyOf: uid => availableEnergyById(s, w, uid),
      respectFatigue: true,
    });
    if (xi.length < 11) {
      const used = new Set(xi);
      for (const uid of t.shirts) {
        if (xi.length >= 11) break;
        if (!used.has(uid)) { xi.push(uid); used.add(uid); }
      }
    }
    const players = xi.map(uid => people[uid]).filter(Boolean);
    const avgR = players.reduce((sum, p) => sum + rating(p), 0) / Math.max(1, players.length);
    const avgEn = xi.reduce((sum, uid) => sum + availableEnergyById(s, w, uid), 0) / Math.max(1, xi.length);
    const coh = Number.isInteger(t.cohesion) ? t.cohesion : 58;
    const boss = people[t.boss];
    const order = t.persona?.defaultOrder || 'balanced';
    const attBias = order === 'attack' ? 0.14 : order === 'wing' ? 0.08 : order === 'defend' ? -0.14 : 0;
    const defBias = order === 'defend' ? 0.14 : order === 'attack' ? -0.10 : 0;
    const eff = avgR + (coh - 58) * 0.06 + (avgEn - 85) * 0.05 + ((boss?.profile?.level || 1) - 1) * 0.7;
    return { clubId, t, xi, players, avgR, eff, attBias, defBias };
  };

  const homeSide = buildSide(f.home);
  const awaySide = buildSide(f.away);
  const diff = (homeSide.eff + 1.8) - awaySide.eff;

  const sampleGoals = (lambda) => {
    const L = Math.exp(-Math.max(0.18, Math.min(4.2, lambda)));
    let k = 0, p = 1;
    do { k++; p *= rng(); } while (p > L && k < 7);
    return k - 1;
  };

  const lamHome = Math.max(0.28, Math.min(3.5, 1.32 + diff * 0.058 + homeSide.attBias - awaySide.defBias));
  const lamAway = Math.max(0.22, Math.min(3.3, 1.12 - diff * 0.055 + awaySide.attBias - homeSide.defBias));
  const homeGoals = sampleGoals(lamHome);
  const awayGoals = sampleGoals(lamAway);

  const appearances = { [f.home]: {}, [f.away]: {} };
  const cards = { [f.home]: {}, [f.away]: {} };
  const energy = { [f.home]: {}, [f.away]: {} };
  const goalEvents = [];

  const pickWeighted = (list, weightFn) => {
    const weights = list.map(item => Math.max(0.1, weightFn(item)));
    const total = weights.reduce((a, b) => a + b, 0);
    let r = rng() * total;
    for (let i = 0; i < list.length; i++) {
      r -= weights[i];
      if (r <= 0) return list[i];
    }
    return list[list.length - 1];
  };

  const populateSide = (side, goalsFor) => {
    const outfield = side.xi.filter(uid => !isKeeper(people[uid]));
    for (const uid of side.xi) {
      const no = shirtOf(s, side.clubId, uid) || 1;
      appearances[side.clubId][uid] = [0, 0, no];
      const startEn = availableEnergyById(s, w, uid);
      const stam = people[uid]?.attributes?.[2] ?? 6;
      const drain = isKeeper(people[uid]) ? (6 + rng() * 5) : (20 + rng() * 14 - stam * 0.9);
      energy[side.clubId][uid] = Math.round(Math.max(30, Math.min(98, startEn - Math.max(6, drain))));
      const tough = people[uid]?.preferences?.xTough ?? 0;
      const yProb = 0.08 + Math.max(0, tough) * 0.025;
      const roll = rng();
      if (roll < 0.004 + Math.max(0, tough) * 0.002) cards[side.clubId][uid] = 'red';
      else if (roll < yProb) cards[side.clubId][uid] = 'yellow';
    }
    for (let g = 0; g < goalsFor; g++) {
      const scorerUid = pickWeighted(outfield.length ? outfield : side.xi, uid => {
        const p = people[uid];
        const posW = /锋/.test(p?.primaryPos || '') ? 4.5 : /中场|前腰|前卫/.test(p?.primaryPos || '') ? 2.1 : 0.6;
        return posW * (0.6 + (p?.attributes?.[6] || 5) * 0.14);
      });
      appearances[side.clubId][scorerUid][0]++;
      if (outfield.length > 1 && rng() < 0.76) {
        const assisterUid = pickWeighted(outfield.filter(u => u !== scorerUid), uid => {
          const p = people[uid];
          const posW = /前腰|中场|边锋|前卫/.test(p?.primaryPos || '') ? 3.2 : /锋/.test(p?.primaryPos || '') ? 1.8 : 0.8;
          return posW * (0.6 + (p?.attributes?.[3] || 5) * 0.14);
        });
        appearances[side.clubId][assisterUid][1]++;
      }
      goalEvents.push({
        round: 4 + Math.floor(rng() * 75),
        club: side.clubId,
        uid: scorerUid,
        shirt: shirtOf(s, side.clubId, scorerUid) || 1,
      });
    }
  };

  populateSide(homeSide, homeGoals);
  populateSide(awaySide, awayGoals);

  goalEvents.sort((a, b) => a.round - b.round);
  let hs = 0, as = 0;
  const goals = goalEvents.map(ev => {
    if (ev.club === f.home) hs++; else as++;
    return [ev.round, ev.club, ev.uid, hs, as, 'goal', ev.shirt];
  });

  const shotsH = Math.max(homeGoals + 1, Math.round(6 + lamHome * 4.5 + rng() * 5));
  const shotsA = Math.max(awayGoals + 1, Math.round(5 + lamAway * 4.5 + rng() * 5));
  const counts = [
    [shotsH, 28 + Math.floor(rng() * 24), 45 + Math.floor(rng() * 35)],
    [shotsA, 28 + Math.floor(rng() * 24), 45 + Math.floor(rng() * 35)],
  ];
  const res = {
    home: homeGoals,
    away: awayGoals,
    appearances,
    cards,
    energy,
    report: { counts, goals },
  };
  if (w.kind === 'cup' && homeGoals === awayGoals) {
    const hWinProb = Math.max(0.35, Math.min(0.65, 0.5 + diff * 0.015));
    const hWin = rng() < hWinProb;
    const base = 3 + Math.floor(rng() * 3);
    res.penaltyWinner = hWin ? f.home : f.away;
    res.penalties = hWin ? [base + 1, base] : [base, base + 1];
  }
  return res;
}
