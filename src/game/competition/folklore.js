// V8.5 Core Module: English-Pyramid Regional Derbies + Dynamic Era Rivalries,
// Club Icon Farewell & Shirt Retirement / Torch Passing, Ultra-Rare Unique Nicknames,
// Auto-Composed Biographies, 20-Badge Career Achievement Wall, and Custom Club Presets.

import { divOfClub, divLabel, ALL_CLUBS, cupFinalRound } from './pyramid.js';
import { age as personAge, shirtOf, setShirtNumber, isKeeper } from './world.js';
import { rating, retiring, bond, note, eventLog } from './talent.js';
import { playerAceSkill, aceSkillMeta } from '../ace-skills.js';

const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
export const clubName = (s, id) => s?.world?.clubs?.[id]?.name || ALL_CLUBS[id] || ('球队' + id);
export const pairKey = (a, b) => (a < b ? `${a}-${b}` : `${b}-${a}`);

// ═══════════════════════════════════════════════════════════════════════════
// 1. CUSTOM CLUB PRESETS (12 curated high-contrast kits, directly drive 3D kits)
// ═══════════════════════════════════════════════════════════════════════════
export const CUSTOM_KIT_PRESETS = Object.freeze([
  { id: 'royal_blue', label: '皇家深蓝', shirt: '#1749b8', trim: '#ffd85e', shorts: '#102f7a', socks: '#1749b8', ink: '#fff8db', crest: '#0f3387', gk: '#20cb89', away: { shirt: '#f5f6f8', trim: '#1749b8', shorts: '#102f7a', socks: '#f5f6f8', ink: '#122a5c', crest: '#1749b8' } },
  { id: 'crimson_gold', label: '绯红鎏金', shirt: '#c9182b', trim: '#ffe184', shorts: '#1e161a', socks: '#c9182b', ink: '#fff5cc', crest: '#940d1d', gk: '#20cb89', away: { shirt: '#f7f5f0', trim: '#c9182b', shorts: '#21181c', socks: '#f7f5f0', ink: '#291216', crest: '#c9182b' } },
  { id: 'emerald', label: '翡翠森林', shirt: '#14804a', trim: '#e8fff0', shorts: '#0d472a', socks: '#14804a', ink: '#ffffff', crest: '#0d5e35', gk: '#ffb11a', away: { shirt: '#f3f7f4', trim: '#14804a', shorts: '#0f4d2e', socks: '#f3f7f4', ink: '#103622', crest: '#14804a' } },
  { id: 'black_gold', label: '黑金王朝', shirt: '#1a202c', trim: '#f2c14e', shorts: '#111620', socks: '#1a202c', ink: '#ffe38c', crest: '#293245', gk: '#27a4ff', away: { shirt: '#f6f3e8', trim: '#1a202c', shorts: '#1a202c', socks: '#f6f3e8', ink: '#171d29', crest: '#1a202c' } },
  { id: 'sky_navy', label: '天蓝海岸', shirt: '#2b9be0', trim: '#ffffff', shorts: '#133a6b', socks: '#2b9be0', ink: '#ffffff', crest: '#1b73b0', gk: '#ff9f1a', away: { shirt: '#14294a', trim: '#70cbff', shorts: '#0e1d36', socks: '#14294a', ink: '#ffffff', crest: '#2b9be0' } },
  { id: 'sunset_orange', label: '烈焰橙黑', shirt: '#e65a17', trim: '#fff4df', shorts: '#1c1f26', socks: '#e65a17', ink: '#ffffff', crest: '#b84209', gk: '#20cb89', away: { shirt: '#f7f4ef', trim: '#e65a17', shorts: '#1e2129', socks: '#f7f4ef', ink: '#261a12', crest: '#e65a17' } },
  { id: 'violet_silver', label: '紫金贵族', shirt: '#682eb8', trim: '#f0e6ff', shorts: '#241447', socks: '#682eb8', ink: '#ffffff', crest: '#4a1d8a', gk: '#ffb11a', away: { shirt: '#f5f2fa', trim: '#682eb8', shorts: '#2a1852', socks: '#f5f2fa', ink: '#261347', crest: '#682eb8' } },
  { id: 'ivory_navy', label: '纯白海军', shirt: '#f3f5f0', trim: '#15458a', shorts: '#13386e', socks: '#f3f5f0', ink: '#122d54', crest: '#15458a', gk: '#ff9f1a', away: { shirt: '#153b75', trim: '#f2f5fa', shorts: '#0e2852', socks: '#153b75', ink: '#ffffff', crest: '#1f52a1' } },
  { id: 'claret_sky', label: '酒红天蓝', shirt: '#7d1935', trim: '#78c7f5', shorts: '#f4f7fb', socks: '#7d1935', ink: '#e8f7ff', crest: '#5c1026', gk: '#20cb89', away: { shirt: '#e8f5fc', trim: '#7d1935', shorts: '#7d1935', socks: '#e8f5fc', ink: '#471020', crest: '#7d1935' } },
  { id: 'amber_ink', label: '琥珀黄蜂', shirt: '#ebb215', trim: '#181e2b', shorts: '#181e2b', socks: '#ebb215', ink: '#161c29', crest: '#b88809', gk: '#248eff', away: { shirt: '#1a2233', trim: '#f5c22b', shorts: '#141b29', socks: '#1a2233', ink: '#ffe07d', crest: '#ebb215' } },
  { id: 'teal_mint', label: '青碧海潮', shirt: '#0e8780', trim: '#e6fffb', shorts: '#0c3b40', socks: '#0e8780', ink: '#ffffff', crest: '#08615c', gk: '#ffb11a', away: { shirt: '#f2f8f7', trim: '#0e8780', shorts: '#0f4147', socks: '#f2f8f7', ink: '#0d3136', crest: '#0e8780' } },
  { id: 'rose_dark', label: '玫瑰暗红', shirt: '#c7245c', trim: '#ffe6ef', shorts: '#241521', socks: '#c7245c', ink: '#ffffff', crest: '#941441', gk: '#20cb89', away: { shirt: '#f8f2f4', trim: '#c7245c', shorts: '#261724', socks: '#f8f2f4', ink: '#29121f', crest: '#c7245c' } },
]);

function hexLum(hex) {
  const n = parseInt(String(hex || '#1749b8').replace('#', ''), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return 0.299 * r + 0.587 * g + 0.114 * b;
}

export function hexToHue(hex) {
  const n = parseInt(String(hex || '#1749b8').replace('#', ''), 16);
  const r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  if (d < 0.001) return 210;
  let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  h = Math.round(h * 60);
  return h < 0 ? h + 360 : h;
}

export function buildCustomKit({ name, code, presetId = 'royal_blue', shirt = null, trim = null } = {}) {
  const preset = CUSTOM_KIT_PRESETS.find(p => p.id === presetId) || CUSTOM_KIT_PRESETS[0];
  const primary = /^#[0-9a-fA-F]{6}$/.test(shirt || '') ? shirt : preset.shirt;
  const accent = /^#[0-9a-fA-F]{6}$/.test(trim || '') ? trim : preset.trim;
  const isLight = hexLum(primary) > 185;
  const ink = isLight ? '#122742' : '#ffffff';
  const cleanCode = String(code || 'MYC').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 3) || 'MYC';
  const cleanName = String(name || '').replace(/[<>]/g, '').trim().slice(0, 8);
  const away = isLight
    ? { shirt: '#1a2742', trim: accent, shorts: '#121b30', socks: '#1a2742', ink: '#ffffff', crest: '#142038' }
    : { shirt: '#f4f6f9', trim: primary, shorts: '#182436', socks: '#f4f6f9', ink: '#14263d', crest: primary };
  return {
    name: cleanName,
    code: cleanCode,
    shirt: primary,
    trim: accent,
    shorts: isLight ? accent : preset.shorts,
    socks: primary,
    ink,
    crest: primary,
    gk: hexLum(primary) > 160 ? '#188557' : (preset.gk || '#ffb11a'),
    hue: hexToHue(primary),
    away,
  };
}

// ═══════════════════════════════════════════════════════════════════════════
// 2. ENGLISH-PYRAMID REGIONAL DERBIES + DYNAMIC ERA RIVALRY STATE MACHINE
//    (Zero mechanical point addition! Strictly event-driven + dormancy/fading)
// ═══════════════════════════════════════════════════════════════════════════
export const REGIONAL_DERBIES = Object.freeze([
  // Div 0 internal
  { a: 0, b: 4, name: '海湾德比', region: '滨海双雄' },
  { a: 4, b: 9, name: '西海德比', region: '海岸邻邦' },
  { a: 1, b: 8, name: '江东德比', region: '江南双壁' },
  // Div 1 internal
  { a: 10, b: 14, name: '吴越德比', region: '长三角宿缘' },
  { a: 11, b: 18, name: '北方德比', region: '京津东北德比' },
  // Div 2 internal
  { a: 20, b: 28, name: '海岸德比', region: '渔港灯塔对决' },
  { a: 21, b: 22, name: '运河工业德比', region: '老工业区德比' },
  // Cross-tier dormant regional derbies (wake up on promotion/relegation or FA Cup draw!)
  { a: 2, b: 12, name: '川渝德比', region: '西南双城' },
  { a: 7, b: 19, name: '岭南德比', region: '华南同域' },
  { a: 3, b: 11, name: '北津德比', region: '华北双雄' },
  { a: 0, b: 28, name: '老港德比', region: '同城港区' },
]);

const REGIONAL_MAP = new Map(REGIONAL_DERBIES.map(d => [pairKey(d.a, d.b), d]));

export function regionalDerbyBetween(a, b) {
  return REGIONAL_MAP.get(pairKey(a, b)) || null;
}

export function ensureFolkloreState(s) {
  if (!s) return;
  s.rivalries ??= {};
  s.farewell ??= [];
  s.achievements ??= {};
  s.folkloreMeta ??= { derbyWins: 0, derbyStreak: 0, retiredShirtsCount: 0, torchPassedCount: 0, torchBreakCount: 0, cupUpsets: 0 };
  if (s.world) {
    s.world.usedNicknames ??= {};
    for (const t of s.world.clubs || []) {
      t.retiredNumbers ??= {};
    }
  }
}

function pushBuzz(s, tag, text, uid = null) {
  s.buzz ??= [];
  s.buzzSeq = (s.buzzSeq || 0) + 1;
  s.buzz.unshift({
    id: `bz-${s.season || 1}-${s.buzzSeq}`,
    day: s.day ?? 0,
    kind: 'media',
    author: '足坛江湖志',
    uid,
    club: Number.isInteger(s.club) ? s.club : null,
    tag,
    text,
  });
  if (s.buzz.length > 24) s.buzz.length = 24;
}

function getOrCreateRivalry(s, a, b) {
  ensureFolkloreState(s);
  const lo = Math.min(a, b), hi = Math.max(a, b);
  const k = `${lo}-${hi}`;
  s.rivalries[k] ??= {
    a: lo, b: hi,
    stage: 'none', // 'none' | 'grudge' | 'rival' | 'dormant'
    incidents: [],
    lastIncidentSeason: 0,
    formedSeason: 0,
    h2h: [0, 0, 0], // [loWins, draws, hiWins]
  };
  return s.rivalries[k];
}

function activeDynamicRivalsOf(s, clubId) {
  return Object.values(s.rivalries || {}).filter(r =>
    (r.a === clubId || r.b === clubId) && r.stage === 'rival' && !regionalDerbyBetween(r.a, r.b)
  );
}

// Event-driven rivalry escalation (no point-accumulation!)
export function recordRivalryIncident(s, clubA, clubB, kind, reason, { major = false } = {}) {
  if (!s || clubA == null || clubB == null || clubA === clubB) return null;
  const r = getOrCreateRivalry(s, clubA, clubB);
  const season = s.season || 1;
  // Deduplicate same incident kind in same season
  if (r.incidents.some(x => x.season === season && x.kind === kind)) return r;
  r.incidents.push({ season, kind, reason });
  if (r.incidents.length > 8) r.incidents = r.incidents.slice(-8);
  r.lastIncidentSeason = season;

  const isRegional = Boolean(regionalDerbyBetween(clubA, clubB));
  if (isRegional) return r; // Regional derbies stay permanent; incidents enrich their history text

  const sameDiv = divOfClub(s, clubA) === divOfClub(s, clubB);
  const recentSeasons = new Set(r.incidents.filter(x => season - x.season <= 2).map(x => x.season));
  const recentCount = r.incidents.filter(x => season - x.season <= 2).length;
  const prevStage = r.stage;

  // Escalate: 1st incident -> grudge; 2+ distinct seasons (or cup final / major repeat) while same-div -> active rival!
  if ((recentSeasons.size >= 2 || (major && recentCount >= 2)) && sameDiv) {
    // Enforce strict cap of max 2 active dynamic rivals per club (oldest/stalest steps down naturally)
    for (const cid of [clubA, clubB]) {
      const actives = activeDynamicRivalsOf(s, cid).filter(x => x !== r);
      if (actives.length >= 2) {
        actives.sort((x, y) => (x.lastIncidentSeason - y.lastIncidentSeason) || (x.formedSeason - y.formedSeason));
        const demote = actives[0];
        demote.stage = 'grudge';
        if (demote.a === s.club || demote.b === s.club) {
          const other = demote.a === s.club ? demote.b : demote.a;
          pushBuzz(s, '江湖格局', `随着新争霸格局成型，${clubName(s, s.club)}与${clubName(s, other)}的旧时代宿敌恩怨逐渐退居幕后。`);
        }
      }
    }
    r.stage = 'rival';
    if (!r.formedSeason) r.formedSeason = season;
    if (prevStage !== 'rival' && (clubA === s.club || clubB === s.club)) {
      const opp = clubA === s.club ? clubB : clubA;
      pushBuzz(s, '🔥 新宿敌诞生', `连续数次硬仗结怨！媒体正式将 ${clubName(s, s.club)} 与 ${clubName(s, opp)} 列为本时代「当世宿敌」（最新导火索：${reason}）。`);
      eventLog(s, s.club, '宿敌', null, `与${clubName(s, opp)}结成当世宿敌：${reason}`);
    }
  } else if (r.stage === 'none' || r.stage === 'dormant') {
    r.stage = 'grudge';
    if (clubA === s.club || clubB === s.club) {
      const opp = clubA === s.club ? clubB : clubA;
      if (prevStage === 'dormant') {
        pushBuzz(s, '旧恨重燃', `${clubName(s, s.club)}与${clubName(s, opp)}再度爆发冲突（${reason}），沉睡的旧怨重新点燃！`);
      }
    }
  }
  return r;
}

export function getMatchRivalry(s, homeClub, awayClub) {
  if (!s || homeClub == null || awayClub == null || homeClub === awayClub) return null;
  ensureFolkloreState(s);
  const reg = regionalDerbyBetween(homeClub, awayClub);
  const r = s.rivalries[pairKey(homeClub, awayClub)] || null;
  const sameDiv = divOfClub(s, homeClub) === divOfClub(s, awayClub);
  const h2hText = r && (r.h2h[0] + r.h2h[1] + r.h2h[2] > 0)
    ? (() => {
        const myIsLo = homeClub === r.a;
        const w = myIsLo ? r.h2h[0] : r.h2h[2];
        const l = myIsLo ? r.h2h[2] : r.h2h[0];
        return `历史交锋 ${w}胜 ${r.h2h[1]}平 ${l}负`;
      })()
    : '';
  const latestInc = r?.incidents?.at(-1);

  if (reg) {
    const crossReunion = !sameDiv;
    return {
      kind: 'regional_derby',
      level: 'derby',
      title: reg.name,
      badge: crossReunion ? `🔥 ${reg.name}·跨级重逢` : `🔥 ${reg.name}`,
      reason: crossReunion
        ? `${reg.region}跨级狭路相逢！${latestInc ? `最近恩怨：${latestInc.reason}` : '地域死敌久别重逢，火药味拉满'}`
        : `${reg.region}传统同城/地域死敌${latestInc ? ` · ${latestInc.reason}` : ''}`,
      h2hText,
      crossTierReunion: crossReunion,
    };
  }
  if (!r || r.stage === 'none') return null;
  if (r.stage === 'rival') {
    return {
      kind: 'era_rival',
      level: 'rival',
      title: '当世宿敌对决',
      badge: '⚔ 当世宿敌',
      reason: latestInc ? `宿敌缘由：${latestInc.reason}` : '近年多次关键战针锋相对',
      h2hText,
      crossTierReunion: !sameDiv,
    };
  }
  if (r.stage === 'dormant') {
    return {
      kind: 'reunion_grudge',
      level: 'grudge',
      title: '旧怨重逢',
      badge: '⚡ 旧怨重逢',
      reason: latestInc ? `昔日恩怨：${latestInc.reason}` : '跨级再遇旧敌',
      h2hText,
      crossTierReunion: true,
    };
  }
  if (r.stage === 'grudge' && latestInc && (s.season - latestInc.season) <= 2) {
    return {
      kind: 'grudge',
      level: 'grudge',
      title: '复仇之战',
      badge: '💢 恩怨复仇战',
      reason: `结怨事由：${latestInc.reason}`,
      h2hText,
      crossTierReunion: false,
    };
  }
  return null;
}

export function settleRivalryMatch(s, w, f, rowsBefore = null) {
  if (!s || !w || !f?.result || f.away === null) return;
  ensureFolkloreState(s);
  const { home, away, result } = f;
  const r = getOrCreateRivalry(s, home, away);
  const lo = Math.min(home, away);
  const homeWon = result.home > result.away || (result.home === result.away && result.penaltyWinner === home);
  const awayWon = result.away > result.home || (result.home === result.away && result.penaltyWinner === away);
  if (homeWon) r.h2h[home === lo ? 0 : 2]++;
  else if (awayWon) r.h2h[away === lo ? 0 : 2]++;
  else r.h2h[1]++;

  const preRiv = getMatchRivalry(s, home, away);

  // Trigger authentic rivalry incidents (strictly meaningful events, never mundane games)
  const involvesPlayer = home === s.club || away === s.club;
  if (w.kind === 'cup') {
    const finalR = cupFinalRound(s);
    const winner = homeWon ? home : away;
    const loser = winner === home ? away : home;
    if (w.round === finalR) {
      recordRivalryIncident(s, home, away, 'cup_final', `第${s.season}季足协杯决赛 ${clubName(s, winner)} 击败 ${clubName(s, loser)} 捧杯`, { major: true });
    } else if (w.round >= finalR - 1 || (involvesPlayer && divOfClub(s, winner) > divOfClub(s, loser))) {
      recordRivalryIncident(s, home, away, 'cup_ko', `第${s.season}季足协杯 ${clubName(s, winner)} 淘汰 ${clubName(s, loser)}`);
    }
    if (involvesPlayer && winner === s.club && divOfClub(s, winner) > divOfClub(s, loser)) {
      s.folkloreMeta.cupUpsets = (s.folkloreMeta.cupUpsets || 0) + 1;
    }
  } else if (w.kind === 'league' && w.round >= 16 && involvesPlayer) {
    const opp = home === s.club ? away : home;
    const myRank = rowsBefore ? rowsBefore.findIndex(x => x.club === s.club) + 1 : 0;
    const oppRank = rowsBefore ? rowsBefore.findIndex(x => x.club === opp) + 1 : 0;
    const margin = Math.abs(result.home - result.away);
    if (myRank > 0 && oppRank > 0 && myRank <= 3 && oppRank <= 3 && (homeWon || awayWon)) {
      const winner = homeWon ? home : away;
      recordRivalryIncident(s, home, away, 'title_duel', `第${s.season}季收官争冠/冲级生死战 ${clubName(s, winner)} 力克对手`, { major: true });
    } else if (myRank >= 8 && oppRank >= 8 && (homeWon || awayWon)) {
      const winner = homeWon ? home : away;
      recordRivalryIncident(s, home, away, 'releg_duel', `第${s.season}季保级生死战 ${clubName(s, winner)} 将对手推向悬崖`);
    } else if (margin >= 4) {
      const winner = homeWon ? home : away;
      recordRivalryIncident(s, home, away, 'rout', `第${s.season}季 ${clubName(s, winner)} ${Math.max(result.home, result.away)}–${Math.min(result.home, result.away)} 血洗对手`);
    }
  }

  if (involvesPlayer) {
    const myWonAny = (home === s.club && homeWon) || (away === s.club && awayWon);
    if (myWonAny) s.folkloreMeta.totalWins = (s.folkloreMeta.totalWins || 0) + 1;
  }

  // Fair post-match atmosphere/fanHeat/prestige stakes for player's derby/rival match (ZERO match physics change!)
  if (involvesPlayer && preRiv && (preRiv.level === 'derby' || preRiv.level === 'rival')) {
    const myWon = (home === s.club && homeWon) || (away === s.club && awayWon);
    const myLost = (home === s.club && awayWon) || (away === s.club && homeWon);
    const opp = home === s.club ? away : home;
    const myClub = s.world.clubs[s.club];
    if (myWon) {
      myClub.fanHeat = clamp((myClub.fanHeat ?? 60) + 4, 20, 100);
      if (s.manager) s.manager.prestige = (s.manager.prestige || 30) + 2;
      s.folkloreMeta.derbyWins = (s.folkloreMeta.derbyWins || 0) + 1;
      s.folkloreMeta.derbyStreak = (s.folkloreMeta.derbyStreak || 0) + 1;
      pushBuzz(s, `${preRiv.badge} 捷报`, `${clubName(s, s.club)} 在${preRiv.title}中 ${result.home}–${result.away} 力克 ${clubName(s, opp)}，全城沸腾（球迷热度 +4，威望 +0.2）！`);
    } else if (myLost) {
      s.folkloreMeta.derbyStreak = 0;
      if (home === s.club) {
        myClub.fanHeat = clamp((myClub.fanHeat ?? 60) - 3, 20, 100);
        pushBuzz(s, `${preRiv.badge} 失利`, `${clubName(s, s.club)} 主场输掉${preRiv.title}（${result.home}–${result.away} 不敌 ${clubName(s, opp)}），看台嘘声四起（球迷热度 −3）。`);
      }
    } else {
      s.folkloreMeta.derbyStreak = 0;
    }
  }
}

export function evolveRivalriesOffseason(s) {
  ensureFolkloreState(s);
  const season = s.season || 1;
  for (const r of Object.values(s.rivalries)) {
    if (regionalDerbyBetween(r.a, r.b)) continue;
    if (r.stage === 'none') continue;
    const sameDiv = divOfClub(s, r.a) === divOfClub(s, r.b);
    const gapSeasons = season - (r.lastIncidentSeason || 0);
    // Natural fading after 3 peaceful seasons without new conflict
    if (gapSeasons >= 3) {
      const wasRival = r.stage === 'rival' || r.stage === 'dormant';
      r.stage = 'none';
      if (wasRival && (r.a === s.club || r.b === s.club)) {
        const opp = r.a === s.club ? r.b : r.a;
        pushBuzz(s, '时过境迁', `多年相安无事，人走茶凉——${clubName(s, s.club)}与${clubName(s, opp)}昔日的宿敌恩怨已随风散去。`);
      }
      continue;
    }
    // Cross-tier dormancy / reunion
    if (r.stage === 'rival' && !sameDiv) {
      r.stage = 'dormant';
      if (r.a === s.club || r.b === s.club) {
        const opp = r.a === s.club ? r.b : r.a;
        pushBuzz(s, '宿敌暂别', `因升降级分处不同联赛，${clubName(s, s.club)}与宿敌${clubName(s, opp)}的恩怨暂入休眠，静待足协杯或他日重逢。`);
      }
    } else if (r.stage === 'dormant' && sameDiv) {
      r.stage = 'rival';
      if (r.a === s.club || r.b === s.club) {
        const opp = r.a === s.club ? r.b : r.a;
        pushBuzz(s, '🔥 宿敌重逢', `阔别重逢同一联赛！${clubName(s, s.club)}与${clubName(s, opp)}的宿敌之战新赛季再度打响！`);
      }
    }
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// 3. CLUB ICON FAREWELL MATCH + PERMANENT SHIRT RETIREMENT / PASS-THE-TORCH
// ═══════════════════════════════════════════════════════════════════════════
export function careerClubTotals(s, clubId, uid) {
  let apps = 0, goals = 0, assists = 0, seasons = 0;
  const cur = s.stats?.[uid]?.teams?.[clubId];
  if (cur) { apps += cur.games || 0; goals += cur.goals || 0; assists += cur.assists || 0; seasons++; }
  for (const h of s.history || []) {
    const row = (h.stats || []).find(r => r[0] === uid && r[1] === clubId);
    if (row) { apps += row[3] || 0; goals += row[4] || 0; assists += row[5] || 0; seasons++; }
  }
  return { apps, goals, assists, seasons };
}

export function isClubIcon(s, clubId, uid) {
  const p = s?.world?.people?.[uid];
  if (!p || p.job !== 'player') return false;
  if (!retiring({ season: (s.season || 1) + 1 }, p) && !retiring(s, p)) return false;
  const tot = careerClubTotals(s, clubId, uid);
  const hasHonour = (p.honours || []).length > 0;
  const rel = s.world?.managerId ? bond(s, uid, s.world.managerId) : 50;
  return tot.apps >= 25 || hasHonour || (rel >= 75 && tot.seasons >= 2);
}

export function planFarewellMatches(s, w) {
  if (!s || !w || w.kind !== 'league' || w.round !== 15) return [];
  ensureFolkloreState(s);
  const t = s.world.clubs[s.club];
  if (!t) return [];
  // Find player's last remaining home league fixture (Round 16..18)
  const remHome = (s.weeks || [])
    .filter(wk => wk.kind === 'league' && wk.round >= 16)
    .flatMap(wk => wk.games.filter(g => g.home === s.club && !g.result).map(g => ({ round: wk.round, id: g.id })))
    .sort((a, b) => b.round - a.round)[0];
  if (!remHome) return [];

  const planned = [];
  for (const uid of t.shirts) {
    if (!isClubIcon(s, s.club, uid)) continue;
    if (s.farewell.some(x => x.uid === uid)) continue;
    const p = s.world.people[uid];
    const num = shirtOf(s, s.club, uid) || 1;
    const tot = careerClubTotals(s, s.club, uid);
    const entry = {
      uid, num, name: p.name, fixtureId: remHome.id, round: remHome.round,
      honored: null, choiceDone: false, apps: tot.apps, goals: tot.goals, assists: tot.assists,
    };
    s.farewell.push(entry);
    planned.push(entry);
    note(
      s,
      `farewell-preview-${s.season}-${uid}`,
      `💐 功勋谢幕预告：#${num} ${p.name}`,
      `老将 ${p.name}（已为本队出战 ${tot.apps} 场、攻入 ${tot.goals} 球）确认将在本季结束后挂靴。第 ${remHome.round} 轮主场收官战已定为他的「功勋告别战」，只要安排他首发或替补登场，全场球迷将在赛后为他举行盛大告别仪式，你也将决定是否永久封存他的 ${num} 号球衣或传予队内新秀。`,
      null,
      { uid },
    );
  }
  return planned;
}

export function getFarewellForFixture(s, f) {
  if (!s || !f || !Array.isArray(s.farewell)) return [];
  return s.farewell.filter(x => x.fixtureId === f.id && x.honored === null);
}

export function settleFarewellMatch(s, w, f) {
  if (!s || !f?.result || !Array.isArray(s.farewell)) return;
  const targets = s.farewell.filter(x => x.fixtureId === f.id && x.honored === null);
  if (!targets.length) return;
  const lineupIds = new Set((f.lineups?.[s.club] || []).map(row => row[0]));
  const playedMap = f.result.appearances?.[s.club] || {};
  const t = s.world.clubs[s.club];

  for (const fw of targets) {
    const p = s.world.people[fw.uid];
    if (!p) { fw.honored = false; fw.choiceDone = true; continue; }
    const tot = careerClubTotals(s, s.club, fw.uid);
    fw.apps = tot.apps; fw.goals = tot.goals; fw.assists = tot.assists;
    if (lineupIds.has(fw.uid) || Boolean(playedMap[fw.uid])) {
      fw.honored = true;
      t.fanHeat = clamp((t.fanHeat ?? 60) + 4, 20, 100);
      if (s.manager) s.manager.prestige = (s.manager.prestige || 30) + 2;
      pushBuzz(s, '💐 全场起立鼓掌', `动人一幕！${clubName(s, s.club)} 功勋老将 #${fw.num} ${p.name} 完成主场告别战（队史 ${tot.apps} 场 ${tot.goals} 球），全场球迷高呼他的名字久久不愿离去！`, fw.uid);
      s.ceremonies ??= [];
      s.ceremonies.unshift({
        id: `farewell-${s.season}-${fw.uid}`,
        kind: 'farewell',
        season: s.season,
        club: s.club,
        uid: fw.uid,
        num: fw.num,
        name: p.name,
        pos: p.primaryPos,
        apps: tot.apps,
        goals: tot.goals,
        assists: tot.assists,
        nickname: p.nickname?.title || '',
        honoursCount: (p.honours || []).length,
      });
    } else {
      const wasInjOrBan = Boolean(s.injuries?.[fw.uid]?.rounds > 0);
      fw.honored = false;
      fw.choiceDone = true;
      if (!wasInjOrBan) {
        t.fanHeat = clamp((t.fanHeat ?? 60) - 3, 20, 100);
        pushBuzz(s, '舆论遗憾', `球迷唏嘘：${clubName(s, s.club)} 在主场告别战全程未派功勋老将 #${fw.num} ${p.name} 登场，看台响起不满声（球迷热度 −3）。`, fw.uid);
      }
    }
  }
}

export const MAX_RETIRED_SHIRTS = 6;

export function retireShirtNumber(s, clubId, uid, numOverride = null) {
  ensureFolkloreState(s);
  const t = s.world.clubs[clubId];
  const p = s.world.people[uid];
  if (!t || !p) return { ok: false, reason: '找不到该球员或俱乐部' };
  const num = numOverride ?? shirtOf(s, clubId, uid);
  if (!Number.isInteger(num) || num < 1 || num > 99) return { ok: false, reason: '球衣号码无效' };
  if (Object.keys(t.retiredNumbers).length >= MAX_RETIRED_SHIRTS) return { ok: false, reason: `每队最多封存 ${MAX_RETIRED_SHIRTS} 个传奇号码` };
  if (num === 1 && !isKeeper(p)) return { ok: false, reason: '1 号门将号码受保护' };
  if (t.retiredNumbers[num]) return { ok: false, reason: `#${num} 号已封存` };

  const tot = careerClubTotals(s, clubId, uid);
  t.retiredNumbers[num] = { uid, name: p.name, season: s.season, apps: tot.apps, goals: tot.goals, nickname: p.nickname?.title || '' };
  const fw = (s.farewell || []).find(x => x.uid === uid);
  if (fw) fw.choiceDone = true;
  if (clubId === s.club) {
    s.folkloreMeta.retiredShirtsCount = (s.folkloreMeta.retiredShirtsCount || 0) + 1;
    pushBuzz(s, '🏛️ 球衣永久封存', `${clubName(s, clubId)} 正式宣布：永久封存功勋老将 ${p.name} 的 #${num} 号球衣！此后队内永不再有人身披此号。`, uid);
    eventLog(s, clubId, '封存球衣', uid, `永久封存 #${num} 号（致敬 ${p.name}）`);
  }
  return { ok: true, num };
}

export function eligibleTorchProteges(s, clubId, veteranUid) {
  const t = s.world.clubs[clubId];
  if (!t) return [];
  const vet = s.world.people[veteranUid];
  const vetGk = isKeeper(vet);
  return t.shirts
    .filter(id => id !== veteranUid)
    .map(id => s.world.people[id])
    .filter(p => p && p.job === 'player' && personAge(p, s.season) <= 21 && !retiring(s, p) && isKeeper(p) === vetGk);
}

export function passTorchNumber(s, clubId, veteranUid, protegeUid) {
  ensureFolkloreState(s);
  const t = s.world.clubs[clubId];
  const vet = s.world.people[veteranUid], pro = s.world.people[protegeUid];
  if (!t || !vet || !pro || !t.shirts.includes(protegeUid)) return { ok: false, reason: '接班新秀无效' };
  if (personAge(pro, s.season) > 21) return { ok: false, reason: '仅可传承给 ≤21 岁青年才俊' };
  const num = shirtOf(s, clubId, veteranUid);
  if (!Number.isInteger(num) || num < 1 || num > 99) return { ok: false, reason: '老将球衣号无效' };
  if (t.retiredNumbers?.[num]) return { ok: false, reason: '该号码已被封存' };

  setShirtNumber(s, clubId, protegeUid, num);
  pro.torchBearer = { fromUid: veteranUid, fromName: vet.name, num, season: s.season, bonusUntilSeason: s.season + 1 };
  const fw = (s.farewell || []).find(x => x.uid === veteranUid);
  if (fw) fw.choiceDone = true;
  if (clubId === s.club) {
    s.folkloreMeta.torchPassedCount = (s.folkloreMeta.torchPassedCount || 0) + 1;
    pushBuzz(s, '✨ 衣钵传承', `薪火相传！${clubName(s, clubId)} 功勋老将 ${vet.name} 亲手将传奇 #${num} 号球衣交予 ${personAge(pro, s.season)} 岁小将 ${pro.name}（下季实战成长 +35%）！`, protegeUid);
    eventLog(s, clubId, '衣钵传承', protegeUid, `接过 ${vet.name} 的 #${num} 号球衣`);
  }
  return { ok: true, num, protegeName: pro.name };
}

// ═══════════════════════════════════════════════════════════════════════════
// 4. ULTRA-RARE GLOBALLY UNIQUE NICKNAMES (36 player + 8 manager, 0 at start,
//    STRICT CAP: max 2 active nicknamed players per club for new grants!)
// ═══════════════════════════════════════════════════════════════════════════
export const PLAYER_NICKNAME_POOL = Object.freeze({
  clutch: ['绝杀先生', '大场面先生', '德比屠夫', '决战幽灵', '补时刺客', '冷血杀手'],
  giant_killer: ['巨人杀手', '屠龙勇士', '草根英雄', '爆冷魔术师'],
  season_king: ['金靴死神', '禁区狐狸', '禁区之王', '上帝视角', '手术刀大师', '节拍器宗师', '圣门神', '叹息之墙'],
  super_sub: ['超级替补', '救火奇兵', '铁血归来', '板凳匪徒'],
  one_club: ['一城之魂', '队史丰碑', '忠诚脊梁', '城市图腾', '不朽旗帜'],
  prodigy_star: ['天选之子', '少年老成', '绿茵皇帝', '禁区重炮', '制空核武', '铁闸统帅'],
  ironman: ['绿茵铁人', '永动机', '不倒铁卫'],
}); // Exact 36 unique titles across 7 extraordinary categories

export const MANAGER_NICKNAMES = Object.freeze([
  { id: 'grassroots', title: '草根教父', check: s => (s.manager?.awards || []).some(a => a.id === 'promote') && divOfClub(s, s.club) === 0 && s.folkloreMeta?.startedDiv === 2, reason: '率领乙级草根一路冲上超级联赛' },
  { id: 'invincible', title: '不败神话', check: s => (s.manager?.awards || []).some(a => a.id === 'unbeaten'), reason: '单季联赛 18 轮不败夺冠' },
  { id: 'dynasty', title: '王朝缔造者', check: s => (s.manager?.journal || []).filter(j => j.id === 'champ').length >= 3, reason: '三夺联赛冠军缔造王朝' },
  { id: 'cup_king', title: '杯赛之王', check: s => (s.manager?.journal || []).filter(j => j.id === 'cup').length >= 2, reason: '多次问鼎全国足协杯' },
  { id: 'city_totem', title: '一城图腾', check: s => (s.manager?.clubStreak || 0) >= 6, reason: '连续 6 季坚守同一家俱乐部' },
  { id: 'comeback', title: '逆转魔术师', check: s => (s.manager?.journal || []).filter(j => j.id === 'turnaround').length >= 2, reason: '多次在绝境下完成史诗级逆转' },
  { id: 'derby_lord', title: '德比主宰', check: s => (s.folkloreMeta?.derbyWins || 0) >= 5, reason: '在宿敌德比战中屡战屡胜' },
  { id: 'youth_guru', title: '青训教父', check: s => (s.folkloreMeta?.youthAwardsCount || 0) >= 3 || (s.folkloreMeta?.torchBreakCount || 0) >= 2, reason: '亲手调教出多位耀眼青训名将' },
]);

export function countClubNicknamedPlayers(s, clubId) {
  const t = s?.world?.clubs?.[clubId];
  if (!t) return 0;
  return t.shirts.filter(uid => Boolean(s.world.people[uid]?.nickname?.title)).length;
}

export function tryGrantNickname(s, clubId, uid, category, reason) {
  ensureFolkloreState(s);
  const p = s.world?.people?.[uid];
  if (!p || p.job !== 'player' || p.nickname?.title) return null;
  // STRICT SCARCITY CAP: max 2 active nicknamed players per club for new grants!
  if (countClubNicknamedPlayers(s, clubId) >= 2) return null;
  const pool = PLAYER_NICKNAME_POOL[category];
  if (!pool) return null;
  const used = s.world.usedNicknames;
  const available = pool.find(title => !used[title]);
  if (!available) return null;

  p.nickname = { title: available, reason, season: s.season, category };
  used[available] = uid;
  const cName = clubName(s, clubId);
  if (clubId === s.club || divOfClub(s, clubId) === divOfClub(s, s.club)) {
    pushBuzz(s, '🏷️ 江湖封号', `足坛新传奇诞生！${cName} 的 ${p.name} 凭借「${reason}」，获全网封号——【${available}】！`, uid);
  }
  eventLog(s, clubId, '江湖封号', uid, `获封「${available}」（${reason}）`);
  return p.nickname;
}

export function evaluateMatchNicknames(s, w, f, stakes = null, rivalry = null) {
  if (!s || !w || !f?.result || f.away === null) return;
  ensureFolkloreState(s);
  const { home, away, result } = f;
  const goals = f.report?.goals || result.report?.goals || [];
  if (!goals.length) return;
  const homeWon = result.home > result.away;
  const awayWon = result.away > result.home;
  const winnerClub = homeWon ? home : awayWon ? away : null;
  if (winnerClub == null) return;
  const loserClub = winnerClub === home ? away : home;

  // 1. Giant killer: Div 1/2 player scores to eliminate a Div 0 club in Cup!
  if (w.kind === 'cup' && divOfClub(s, winnerClub) > 0 && divOfClub(s, loserClub) === 0) {
    const heroGoal = goals.find(g => g[1] === winnerClub && g[2] && g[5] !== 'own');
    if (heroGoal) {
      tryGrantNickname(s, winnerClub, heroGoal[2], 'giant_killer', `第${s.season}季足协杯破门率${divLabel(divOfClub(s, winnerClub))}淘汰超联豪门${clubName(s, loserClub)}`);
    }
  }

  // 2. Clutch / Derby hero: Cup Final/Semi, Title Clinch, or Derby — late winner (>=76′) or brace/hat-trick in victory
  const isBigStage = (w.kind === 'cup' && w.round >= cupFinalRound(s) - 1)
    || stakes?.kind === 'title_clinch'
    || rivalry?.level === 'derby'
    || rivalry?.level === 'rival';
  if (isBigStage) {
    const winGoals = goals.filter(g => g[1] === winnerClub && g[2] && g[5] !== 'own');
    const byScorer = new Map();
    for (const g of winGoals) byScorer.set(g[2], (byScorer.get(g[2]) || 0) + 1);
    const stageName = w.kind === 'cup' ? '足协杯决战' : rivalry ? rivalry.title : '争冠生死战';
    // Brace or hat-trick on big stage
    for (const [uid, cnt] of byScorer.entries()) {
      if (cnt >= 2) {
        tryGrantNickname(s, winnerClub, uid, 'clutch', `第${s.season}季${stageName}独中${cnt}元击败${clubName(s, loserClub)}`);
        break;
      }
    }
    // Late deciding goal (minute/round >= 75 in 3D or >= 72 in 80-round engine)
    const lastWinGoal = winGoals.at(-1);
    const margin = Math.abs(result.home - result.away);
    if (lastWinGoal && margin === 1 && lastWinGoal[0] >= 72) {
      tryGrantNickname(s, winnerClub, lastWinGoal[2], 'clutch', `第${s.season}季${stageName}读秒绝杀${clubName(s, loserClub)}`);
    }
  }

  // 3. Super-sub hero: substitute (listed in subScorers or non-starter for player's club) nets brace or late match-winner (>=72′)
  const subSet = new Set(f.report?.subScorers || []);
  if (winnerClub === s.club && Array.isArray(s.plan?.starters)) {
    const starterSet = new Set(s.plan.starters);
    for (const g of goals) {
      if (g[1] === s.club && g[2] && g[5] !== 'own' && !starterSet.has(g[2])) subSet.add(g[2]);
    }
  }
  if (subSet.size) {
    const subCounts = new Map();
    const winGoals = goals.filter(g => g[1] === winnerClub && g[2] && g[5] !== 'own');
    for (const g of winGoals) {
      if (subSet.has(g[2])) subCounts.set(g[2], (subCounts.get(g[2]) || 0) + 1);
    }
    for (const [uid, cnt] of subCounts.entries()) {
      if (cnt >= 2) {
        tryGrantNickname(s, winnerClub, uid, 'super_sub', `第${s.season}季替补登场梅开二度逆转战局击败${clubName(s, loserClub)}`);
      }
    }
    const lastWinGoal = winGoals.at(-1);
    if (lastWinGoal && subSet.has(lastWinGoal[2]) && Math.abs(result.home - result.away) === 1 && lastWinGoal[0] >= 72) {
      tryGrantNickname(s, winnerClub, lastWinGoal[2], 'super_sub', `第${s.season}季替补奇兵读秒绝杀${clubName(s, loserClub)}`);
    }
  }
}

export function evaluateSeasonNicknames(s, rows, cupChamp, allRows = null) {
  ensureFolkloreState(s);
  const w = s.world;

  // 1. Season award winners (strict high bar so only extraordinary campaigns earn a unique title!)
  for (const a of s.seasonAwards || []) {
    if (!a.uid || a.club == null) continue;
    const st = s.stats?.[a.uid];
    if (a.id === 'golden_boot' && (st?.goals || 0) >= 13) {
      tryGrantNickname(s, a.club, a.uid, 'season_king', `第${s.season}季轰入${st.goals}球加冕联赛金靴`);
    } else if (a.id === 'assist_king' && (st?.assists || 0) >= 8) {
      tryGrantNickname(s, a.club, a.uid, 'season_king', `第${s.season}季送出${st.assists}次助攻荣膺助攻王`);
    } else if (a.id === 'golden_glove') {
      tryGrantNickname(s, a.club, a.uid, 'season_king', `第${s.season}季荣膺联赛金手套`);
    } else if (a.id === 'mvp') {
      tryGrantNickname(s, a.club, a.uid, 'season_king', `第${s.season}季当选联赛年度 MVP`);
    } else if (a.id === 'best_young') {
      if (a.club === s.club) s.folkloreMeta.youthAwardsCount = (s.folkloreMeta.youthAwardsCount || 0) + 1;
      const p = w.people[a.uid];
      if (p && personAge(p, s.season) <= 20 && ((st?.goals || 0) >= 6 || rating(p) >= 79)) {
        tryGrantNickname(s, a.club, a.uid, 'prodigy_star', `年仅${personAge(p, s.season)}岁斩获第${s.season}季最佳新秀`);
      }
    }
  }

  // 2. Scan clubs for ultra-rare career feats: One-Club Soul, World-Class Ace, Ironman
  for (const t of w.clubs || []) {
    if (countClubNicknamedPlayers(s, t.id) >= 2) continue;
    for (const uid of t.shirts) {
      const p = w.people[uid];
      if (!p || p.nickname?.title) continue;
      if (countClubNicknamedPlayers(s, t.id) >= 2) break;

      const tot = careerClubTotals(s, t.id, uid);
      // One-club legend: >=5 seasons & >=80 apps for same club
      if (tot.seasons >= 5 && tot.apps >= 80) {
        tryGrantNickname(s, t.id, uid, 'one_club', `坚守${clubName(s, t.id)}${tot.seasons}季、出战${tot.apps}场`);
        continue;
      }
      // World-class superstar: OVR >= 86 + ace skill
      if (rating(p) >= 86 && playerAceSkill(p)) {
        const aceName = aceSkillMeta(playerAceSkill(p))?.name || '王牌绝活';
        tryGrantNickname(s, t.id, uid, 'prodigy_star', `综合评分登顶${rating(p)}并练就「${aceName}」`);
        continue;
      }
      // Ironman: 2 consecutive seasons >=18 league+cup games each, 0 red cards
      const curG = s.stats?.[uid]?.games || 0;
      const prevSeason = (s.history || []).at(-1);
      const prevRow = prevSeason?.stats?.find(r => r[0] === uid);
      const prevG = prevRow ? prevRow[3] : 0;
      if (curG >= 18 && prevG >= 18 && !(s.cards?.[t.id]?.[uid] === 'red')) {
        tryGrantNickname(s, t.id, uid, 'ironman', `连续两季出勤${prevG + curG}场零红牌的铁血硬汉`);
      }
    }
  }

  // 3. Manager nickname evaluation
  evaluateManagerNickname(s);
}

export function evaluateManagerNickname(s) {
  if (!s?.manager) return null;
  ensureFolkloreState(s);
  if (s.manager.nickname?.title) return s.manager.nickname;
  for (const spec of MANAGER_NICKNAMES) {
    if (spec.check(s)) {
      s.manager.nickname = { id: spec.id, title: spec.title, reason: spec.reason, season: s.season };
      pushBuzz(s, '👑 主帅封神', `江湖传颂！主教练 ${s.world.people[s.world.managerId]?.name || ''} 凭借「${spec.reason}」，获封江湖尊号——【${spec.title}】！`);
      return s.manager.nickname;
    }
  }
  return null;
}

// ═══════════════════════════════════════════════════════════════════════════
// 5. AUTO-COMPOSED CHINESE BIOGRAPHY (Dynamic narrative from real career data)
// ═══════════════════════════════════════════════════════════════════════════
export function buildBiography(s, uid) {
  const w = s?.world;
  const p = w?.people?.[uid];
  if (!p) return '';
  const lines = [];

  if (uid === w.managerId) {
    const c = s.manager || {};
    const curClub = clubName(s, s.club);
    const titles = (c.journal || []).filter(j => ['champ', 'cup'].includes(j.id)).length;
    const nick = c.nickname ? `江湖人称「${c.nickname.title}」（${c.nickname.reason}）。` : '';
    lines.push(`${p.name}于第 1 季正式执掌教鞭，现率领${curClub}征战${divLabel(divOfClub(s, s.club))}，已连续执教本队 ${c.clubStreak || 0} 季。`);
    if (nick) lines.push(nick);
    if (titles > 0) lines.push(`执教生涯已斩获 ${titles} 座重要冠军奖杯，累计成就里程碑 ${(c.awards || []).length} 项。`);
    else lines.push(`仍在带队打磨班底、冲击属于自己的首座重量级奖杯。`);
    return lines.join('');
  }

  const ct = w.contracts?.[uid];
  const curClub = ct?.club != null ? clubName(s, ct.club) : null;
  const ageNow = p.born ? personAge(p, s.season) : null;
  const totApps = (s.stats?.[uid]?.games || 0) + (s.history || []).reduce((sum, h) => sum + ((h.stats || []).find(r => r[0] === uid)?.[3] || 0), 0);
  const totGoals = (s.stats?.[uid]?.goals || 0) + (s.history || []).reduce((sum, h) => sum + ((h.stats || []).find(r => r[0] === uid)?.[4] || 0), 0);
  const totAssists = (s.stats?.[uid]?.assists || 0) + (s.history || []).reduce((sum, h) => sum + ((h.stats || []).find(r => r[0] === uid)?.[5] || 0), 0);

  if (p.job === 'player') {
    const fromYouth = p.originYouthClub != null || (p.life || []).some(x => /青训|梯队/.test(String(x?.[2] || '')));
    const origin = p.originYouthClub != null ? `出自${clubName(s, p.originYouthClub)}青训营` : fromYouth ? '出自青训梯队' : '久经赛场历练';
    lines.push(`${p.name}（${ageNow ? ageNow + '岁 · ' : ''}${p.primaryPos}）${origin}，${curClub ? `现效力于${curClub}` : '目前为自由身'}。`);
    if (p.torchBearer) {
      lines.push(`第 ${p.torchBearer.season} 季承接功勋老将 ${p.torchBearer.fromName} 亲授的 #${p.torchBearer.num} 号传奇球衣，肩负衣钵传承之责。`);
    }
    if (p.nickname?.title) {
      lines.push(`凭借「${p.nickname.reason}」一战成名，全江湖尊称【${p.nickname.title}】。`);
    }
    const ace = aceSkillMeta(playerAceSkill(p));
    if (ace) lines.push(`身怀王牌绝活「${ace.name}」，关键时刻往往能左右战局。`);
    if (totApps > 0) {
      lines.push(`生涯已累计出战 ${totApps} 场，贡献 ${totGoals} 球 ${totAssists} 助攻${(p.honours || []).length ? `，手握 ${p.honours.length} 项个人/团队荣誉` : ''}。`);
    }
  } else {
    const roleTxt = p.job === 'coach' ? '主教练' : p.job === 'pundit' ? '电视评论员' : p.job === 'staff' ? '资深俱乐部专才' : '足坛名宿';
    lines.push(`${p.name}如今以${roleTxt}身份继续活跃在足坛江湖。`);
    if (p.nickname?.title) lines.push(`球员时代曾凭借「${p.nickname.reason}」赢得江湖名号【${p.nickname.title}】。`);
    if (totApps > 0) lines.push(`绿茵生涯留下 ${totApps} 场 ${totGoals} 球 ${totAssists} 助攻的印记${(p.honours || []).length ? `，荣获 ${p.honours.length} 项大奖` : ''}。`);
  }
  return lines.join('');
}

// ═══════════════════════════════════════════════════════════════════════════
// 6. 20-BADGE CAREER ACHIEVEMENT WALL (Bronze / Silver / Gold / Legend)
// ═══════════════════════════════════════════════════════════════════════════
export const ACHIEVEMENTS = Object.freeze([
  // Bronze (5)
  { id: 'first_win', tier: 'bronze', name: '首战告捷', desc: '执教赢得生涯首场正式比赛胜利' },
  { id: 'first_transfer', tier: 'bronze', name: '精明买手', desc: '通过转会市场成功签下一名新援' },
  { id: 'first_breakthrough', tier: 'bronze', name: '破茧成蝶', desc: '培养队内球员完成实战满 100% 突破' },
  { id: 'first_derby_win', tier: 'bronze', name: '德比扬威', desc: '赢下一场地域德比或当世宿敌大战' },
  { id: 'first_nickname', tier: 'bronze', name: '名号响亮', desc: '麾下诞生首位拥有江湖外号的球员' },
  // Silver (5)
  { id: 'promote_up', tier: 'silver', name: '冲级成功', desc: '率队以升级区成绩升入更高级别联赛' },
  { id: 'cup_giant_kill', tier: 'silver', name: '以下克上', desc: '足协杯率低级别球队淘汰高级别强敌' },
  { id: 'retire_jersey', tier: 'silver', name: '传奇永存', desc: '为功勋老将永久封存一件球衣号码' },
  { id: 'pass_torch', tier: 'silver', name: '薪火相传', desc: '将功勋球衣衣钵传承给 ≤21 岁新秀' },
  { id: 'loyal_3', tier: 'silver', name: '坚守一城', desc: '连续执教同一家俱乐部满 3 个赛季' },
  // Gold (5)
  { id: 'league_champ', tier: 'gold', name: '联赛问鼎', desc: '率队夺得所在级别联赛冠军' },
  { id: 'cup_champ', tier: 'gold', name: '足协杯捧杯', desc: '率队问鼎全国足协杯冠军' },
  { id: 'super_champ', tier: 'gold', name: '超联霸主', desc: '率队夺得最高级别超级联赛冠军' },
  { id: 'derby_streak_3', tier: 'gold', name: '德比克星', desc: '宿敌德比战斩获 3 连胜' },
  { id: 'torch_break', tier: 'gold', name: '衣钵大成', desc: '衣钵传人兑现祝福完成实战突破' },
  // Legend (5)
  { id: 'double_crown', tier: 'legend', name: '双冠王', desc: '同一赛季包揽联赛与全国足协杯冠军' },
  { id: 'invincible_season', tier: 'legend', name: '不败金身', desc: '单季 18 轮联赛保持不败夺冠' },
  { id: 'grassroots_to_top', tier: 'legend', name: '草根登顶', desc: '从乙级联赛一路冲上超级联赛' },
  { id: 'dynasty_3', tier: 'legend', name: '三冠王朝', desc: '执教生涯累计夺得 3 座联赛冠军' },
  { id: 'manager_legend', tier: 'legend', name: '江湖封圣', desc: '主教练亲自解锁专属江湖尊号' },
]);

export function unlockAchievement(s, id, detail = '') {
  ensureFolkloreState(s);
  if (s.achievements[id]) return false;
  if (!ACHIEVEMENTS.some(a => a.id === id)) return false;
  s.achievements[id] = { season: s.season || 1, detail };
  return true;
}

export function syncAchievements(s) {
  if (!s) return;
  ensureFolkloreState(s);
  const c = s.manager || {};
  const t = s.world?.clubs?.[s.club];
  const j = c.journal || [];
  const aIds = new Set((c.awards || []).map(x => x.id));

  // Check matches won
  const hasWin = (s.weeks || []).some(wk => wk.games.some(g => g.result && ((g.home === s.club && (g.result.home > g.result.away || (g.result.home === g.result.away && g.result.penaltyWinner === s.club))) || (g.away === s.club && (g.result.away > g.result.home || (g.result.home === g.result.away && g.result.penaltyWinner === s.club))))));
  const histWin = (s.history || []).some(h => h.table?.[h.rank - 1]?.w > 0);
  if (hasWin || histWin || (s.folkloreMeta.totalWins || 0) >= 1) unlockAchievement(s, 'first_win', `第 ${s.season} 季`);
  if ((s.requests || []).some(r => /引进|签约|免签/.test(r.title || ''))) unlockAchievement(s, 'first_transfer');
  if (t?.shirts?.some(uid => (s.world.people[uid]?.breakYear || 0) > 0)) unlockAchievement(s, 'first_breakthrough');
  if ((s.folkloreMeta.derbyWins || 0) >= 1) unlockAchievement(s, 'first_derby_win');
  if (countClubNicknamedPlayers(s, s.club) >= 1) unlockAchievement(s, 'first_nickname');

  if (aIds.has('promote')) unlockAchievement(s, 'promote_up');
  if ((s.folkloreMeta.cupUpsets || 0) >= 1) unlockAchievement(s, 'cup_giant_kill');
  if ((s.folkloreMeta.retiredShirtsCount || 0) >= 1 || Object.keys(t?.retiredNumbers || {}).length >= 1) unlockAchievement(s, 'retire_jersey');
  if ((s.folkloreMeta.torchPassedCount || 0) >= 1) unlockAchievement(s, 'pass_torch');
  if ((c.clubStreak || 0) >= 3 || aIds.has('loyalty')) unlockAchievement(s, 'loyal_3');

  if (aIds.has('champ')) unlockAchievement(s, 'league_champ');
  if (aIds.has('cup')) unlockAchievement(s, 'cup_champ');
  if (j.some(x => x.id === 'champ' && /超级联赛/.test(x.detail || ''))) unlockAchievement(s, 'super_champ');
  if ((s.folkloreMeta.derbyStreak || 0) >= 3) unlockAchievement(s, 'derby_streak_3');
  if ((s.folkloreMeta.torchBreakCount || 0) >= 1) unlockAchievement(s, 'torch_break');

  if (aIds.has('double')) unlockAchievement(s, 'double_crown');
  if (aIds.has('unbeaten')) unlockAchievement(s, 'invincible_season');
  if (s.folkloreMeta.startedDiv === 2 && divOfClub(s, s.club) === 0) unlockAchievement(s, 'grassroots_to_top');
  if (j.filter(x => x.id === 'champ').length >= 3) unlockAchievement(s, 'dynasty_3');
  if (c.nickname?.title) unlockAchievement(s, 'manager_legend', `「${c.nickname.title}」`);
}
