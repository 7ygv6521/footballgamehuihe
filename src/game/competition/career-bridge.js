import { availableEnergyById, banById } from './calendar.js';
import { isKeeper, shirtOf, age as ageOf } from './world.js';
import { bond, random } from './talent.js';
import { plans } from './life-game.js';
import { eligibleXI, predictOpponentSetup } from './fixture.js';
import { label } from './season.js';
import { isInjured } from './injuries.js';
import { detectMatchStakes } from './stakes.js';
import { clubName, getFarewellForFixture } from './folklore.js';
import { playerAceSkill, aceSkillMeta, resolveClubDuties } from '../ace-skills.js';
import { extractPlayerTraits } from '../coach/tactical-feedback.js';
import { profile as coachProfile } from '../coach/policy.js';
import { applyPreMatchContext, shiftPlayerForm } from '../mental-form.js';
import { PLAYER_DATA } from '../data/player-data.js';
import { resolveMatchKits } from '../../shared/kits.js';
import { normalizeMatchInput } from '../../shared/match-contract.js';

function recentStreak(s, club) {
  const past = [];
  for (const wk of s.weeks || []) {
    for (const f of wk.games || []) {
      if (!f.result || f.away === null || ![f.home, f.away].includes(club)) continue;
      const gf = f.home === club ? f.result.home : f.result.away;
      const ga = f.home === club ? f.result.away : f.result.home;
      past.push(gf > ga ? 'W' : gf < ga ? 'L' : 'D');
    }
  }
  const last3 = past.slice(-3);
  if (last3.length < 3) return 'normal';
  if (last3.every(x => x === 'W')) return 'winning_streak';
  if (last3.every(x => x === 'L')) return 'losing_streak';
  return 'normal';
}

function playedForClub(s, uid, oppClub) {
  if (oppClub == null) return false;
  const p = s.world?.people?.[uid];
  if (p?.formerClubs?.includes(oppClub)) return true;
  if (s.stats?.[uid]?.teams?.[oppClub]) return true;
  return (s.history || []).some(h => (h.stats || []).some(r => r[0] === uid && r[1] === oppClub));
}

function squadEntries(s, club, kind) {
  const t = s.world.clubs[club];
  const seniors = t.shirts.map(uid => ({
    uid,
    num: shirtOf(s, club, uid) || 1,
    keeper: isKeeper(s.world.people[uid]),
    cover: false,
  }));
  const covers = (s.cover || [])
    .filter(x => x.c === club)
    .map(x => ({
      uid: x.uid,
      num: x.num || 1,
      keeper: isKeeper(s.world.people[x.uid]),
      cover: true,
    }));
  return [...seniors, ...covers].filter(x => !banById(s, kind, x.uid) && !isInjured(s, x.uid));
}

function playerMatchContext(s, uid, club, oppClub, isStarter = true, farewellSet = null) {
  const p = s.world?.people?.[uid];
  if (!p || p.job !== 'player') return {};
  const ctx = {};
  if (playedForClub(s, uid, oppClub)) {
    ctx.formerClub = true;
  }
  if (club === s.club) {
    if (s.focusTraining?.[uid]) ctx.focus = true;
    if (farewellSet?.has(uid)) ctx.farewell = true;
    const q = plans(s).find(x => x.a === uid && !x.out);
    if (q) {
      if (q.tag.includes('队医轮休')) ctx.promise = 'rest';
      else if (isStarter) ctx.promise = 'active';
      else if (q.final && q.tag.includes('出场承诺')) ctx.promise = 'benched_final';
      else ctx.promise = 'active';
    }
  }
  return ctx;
}

function toSimPlayer(s, w, club, entry, oppClub, isStarter = true, farewellSet = null) {
  const p = s.world.people[entry.uid];
  const preEnergy = availableEnergyById(s, w, entry.uid);
  const attrs = Array.isArray(p?.attributes) && p.attributes.length === 12
    ? p.attributes.slice()
    : [6, 6, 7, 6, 6, 6, 5, 6, 6, 6, 5, entry.keeper ? 8 : 1];
  const bossId = club === s.club ? (s.world.managerId ?? s.world.clubs[club]?.boss) : s.world.clubs[club]?.boss;
  const relation = bossId != null ? bond(s, entry.uid, bossId) : 50;
  const aceSkill = playerAceSkill(p);
  const preContext = playerMatchContext(s, entry.uid, club, oppClub, isStarter, farewellSet);
  const tr = p ? extractPlayerTraits(p, preContext) : { styleTags: [], mindsetTags: [], contextTags: [], allTags: [], summaryText: '' };
  const traits = [
    ...(tr.styleTags || []).slice(0, 1),
    ...(tr.mindsetTags || []).slice(0, 1),
    ...(tr.contextTags || []).slice(0, 1),
  ].slice(0, 3);
  if (traits.length < 2 && tr.styleTags?.[1]) traits.splice(1, 0, tr.styleTags[1]);
  return {
    uid: entry.uid,
    num: entry.num,
    name: p?.name || ('球员' + entry.num),
    nickname: p?.nickname?.title || '',
    primaryPos: p?.primaryPos || (entry.keeper ? '门将' : '中场'),
    foot: p?.foot || '右脚',
    age: p ? ageOf(p, s.season) : 25,
    aceSkill,
    traits: traits.slice(0, 3),
    traitSummary: tr.summaryText || '',
    attributes: attrs,
    mental: attrs[9] ?? 5,
    preferences: { ...(p?.preferences || {}) },
    energy: Math.max(0.25, Math.min(1, preEnergy / 100)),
    preEnergy,
    formTier: Number(p?.formTier || 0),
    formReason: '',
    preContext,
    relation,
    isKeeper: entry.keeper,
    isStarter,
  };
}

function computeAuthority(s, club) {
  if (club === s.club) {
    const prestige = Number(s.manager?.prestige ?? 30);
    const trust = Number(s.manager?.trust ?? 65);
    const raw = 0.18 + Math.min(1.15, Math.max(0, (prestige - 30) / 90)) * 0.52 + ((trust - 40) / 60) * 0.28;
    return Math.max(0.15, Math.min(0.98, raw));
  }
  const boss = s.world.people[s.world.clubs[club]?.boss];
  const fame = Number(boss?.fame ?? 55);
  return Math.max(0.20, Math.min(0.92, 0.24 + ((fame - 30) / 80) * 0.62));
}

function hashSeed(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) || 1337;
}

export function prepareCareerMatch3D(s, w, fixture) {
  const clubIds = [fixture.home, fixture.away]; // Side 0 = Home, Side 1 = Away
  const humanSide = fixture.home === s.club ? 0 : 1;
  const involvesHuman = clubIds.includes(s.club);
  const customKits = clubIds.map(id => s.world.clubs[id]?.customKit || null);
  const kits = resolveMatchKits(clubIds[0], clubIds[1], customKits);
  const stakes = detectMatchStakes(s, w, fixture);
  const farewellSet = new Set((getFarewellForFixture(s, fixture) || []).map(fw => fw.uid));
  const activePlans = plans(s);
  const pressBacked = (s.inbox || []).some(m =>
    m.answer && m.day != null && (s.day || 0) - m.day <= 6 &&
    /press|力挺|回应|发布/.test(String(m.story || m.kind || m.title || ''))
  );
  const humanPlan = s.matchday?.key === w.kind + '-' + w.round ? s.matchday : s.plan;

  const rosters = [[], []];
  const benches = [[], []];
  const shapes = [0, 0];
  const orders = ['possession', 'possession'];
  const lanes = ['balanced', 'balanced'];
  const duties = [{}, {}];
  const aiCoachLevels = [1, 1];
  const aiCoachProfiles = [null, null];
  const authority = [computeAuthority(s, clubIds[0]), computeAuthority(s, clubIds[1])];
  const preEnergyMap = [{}, {}];
  const preMatchHighlights = [];

  const STYLE_TO_PHILOSOPHY = ['pragmatic', 'wing', 'bus', 'possession', 'counter', 'pressing'];
  const deriveBossPersonality = (club, bossProf, fallbackOrder, fallbackShape) => {
    const boss = s.world.people[s.world.clubs[club]?.boss];
    const level = Number.isInteger(bossProf?.level) ? Math.max(0, Math.min(2, bossProf.level)) : 1;
    const philosophy = bossProf?.philosophy || STYLE_TO_PHILOSOPHY[bossProf?.style] || (fallbackOrder === 'attack' ? 'pressing' : fallbackOrder === 'defend' ? 'bus' : fallbackOrder === 'counter' ? 'counter' : fallbackOrder === 'wing' ? 'wing' : fallbackOrder === 'possession' ? 'possession' : 'pragmatic');
    // Deterministic per-coach personality jitter from coach id / club id so two coaches of the same philosophy still have distinct habits!
    const h = hashSeed(`coach-persona:${boss?.id ?? club}:${philosophy}`);
    const j1 = ((h & 255) / 255 - 0.5) * 0.24;
    const j2 = (((h >>> 8) & 255) / 255 - 0.5) * 0.24;
    const j3 = (((h >>> 16) & 255) / 255 - 0.5) * 0.26;
    const baseMap = {
      possession: { s: 0.78, r: 0.58, t: 0.36, sub: ['trust_xi', 'fitness_card'] },
      pressing:   { s: 0.62, r: 0.80, t: 0.82, sub: ['early_impact', 'gambler'] },
      counter:    { s: 0.54, r: 0.44, t: 0.48, sub: ['fitness_card', 'early_impact'] },
      wing:       { s: 0.48, r: 0.66, t: 0.64, sub: ['early_impact', 'gambler'] },
      bus:        { s: 0.74, r: 0.22, t: 0.42, sub: ['fitness_card', 'trust_xi'] },
      pragmatic:  { s: 0.28, r: 0.54, t: 0.52, sub: ['fitness_card', 'early_impact'] },
    };
    const b = baseMap[philosophy] || baseMap.pragmatic;
    const clamp01 = v => Number(Math.max(0.08, Math.min(0.95, v)).toFixed(2));
    const subPick = bossProf?.subHabit || b.sub[(h >>> 24) % b.sub.length];
    return {
      level,
      philosophy,
      stubbornness: bossProf?.stubbornness ?? clamp01(b.s + j1 + (level === 0 ? 0.14 : 0)),
      riskAppetite: bossProf?.riskAppetite ?? clamp01(b.r + j2),
      temperament: bossProf?.temperament ?? clamp01(b.t + j3),
      subHabit: subPick,
      preferredFormation: Number.isInteger(bossProf?.preferredFormation) ? bossProf.preferredFormation : fallbackShape,
    };
  };

  for (let side = 0; side < 2; side++) {
    const club = clubIds[side];
    const oppClub = clubIds[1 - side];
    const pool = squadEntries(s, club, w.kind);
    const byUid = new Map(pool.map(x => [x.uid, x]));

    let starterUids;
    if (side === humanSide) {
      shapes[side] = Number.isInteger(humanPlan?.formation) ? humanPlan.formation : 0;
      orders[side] = humanPlan?.order || 'possession';
      lanes[side] = humanPlan?.lane || 'balanced';
      starterUids = eligibleXI(s, w.kind, club, humanPlan?.starters || []);
      aiCoachLevels[side] = 1;
      aiCoachProfiles[side] = deriveBossPersonality(club, null, orders[side], shapes[side]);
    } else {
      const opp = predictOpponentSetup(s, w, club);
      const bossProf = opp.profile ?? s.world.people[s.world.clubs[club]?.boss]?.profile ?? coachProfile(club);
      shapes[side] = Number.isInteger(opp.formationIndex) ? opp.formationIndex : 0;
      orders[side] = opp.order || 'attack';
      lanes[side] = 'balanced';
      starterUids = opp.starters;
      aiCoachLevels[side] = Number.isInteger(bossProf?.level) ? Math.max(0, Math.min(2, bossProf.level)) : 1;
      aiCoachProfiles[side] = deriveBossPersonality(club, bossProf, orders[side], shapes[side]);
    }

    const starterSet = new Set(starterUids);
    const orderedStarters = starterUids.map(uid => byUid.get(uid) || {
      uid,
      num: shirtOf(s, club, uid) || 1,
      keeper: isKeeper(s.world.people[uid]),
    });

    // Guarantee 11 starters
    for (const entry of pool) {
      if (orderedStarters.length >= 11) break;
      if (!starterSet.has(entry.uid)) {
        starterSet.add(entry.uid);
        orderedStarters.push(entry);
      }
    }

    const finalStarterEntries = orderedStarters.slice(0, 11);
    const finalStarterUids = finalStarterEntries.map(e => e.uid);
    duties[side] = resolveClubDuties(s, club, finalStarterUids, side === humanSide ? (humanPlan?.duties || s.plan?.duties) : null);

    rosters[side] = finalStarterEntries.map(e => toSimPlayer(s, w, club, e, oppClub, true, farewellSet));

    // Bench: up to 7 available non-starters (include 1 backup GK first if available)
    const rest = pool.filter(e => !starterSet.has(e.uid));
    const bkGk = rest.filter(e => e.keeper).slice(0, 1);
    const bkOut = rest.filter(e => !e.keeper);
    benches[side] = [...bkGk, ...bkOut].slice(0, 7).map(e => toSimPlayer(s, w, club, e, oppClub, false, farewellSet));

    // Apply deterministic pre-match off-pitch form causality (streak, ex-club, promises, focus, press backing, farewell)
    const allPlayers = [...rosters[side], ...benches[side]];
    const streak = recentStreak(s, club);
    const rng = random(s, 'ctx/' + fixture.id + '/' + club);
    applyPreMatchContext(allPlayers, streak, rng);

    for (const p of allPlayers) {
      p.preContext = p.preContext || {};
      p.preContext.streak = streak;
      if (p.formReason === '平稳开局' && p.formTier === 0) p.formReason = '';

      if (p.preContext.formerClub && (p.mental ?? 5) >= 5 && rng() < 0.68) {
        if (shiftPlayerForm(p, 1, '反戈旧主')) p.preContext.causalReason = '反戈旧主';
      }
      if (club === s.club) {
        const pPlan = activePlans.find(q => q.a === p.uid && !q.out);
        if (pPlan && !pPlan.tag.includes('队医轮休')) {
          if (p.isStarter) {
            if (rng() < 0.72 && shiftPlayerForm(p, 1, '兑现承诺')) p.preContext.causalReason = '兑现承诺';
          } else if (pPlan.final && pPlan.tag.includes('出场承诺')) {
            if (rng() < 0.60 && shiftPlayerForm(p, -1, '承诺落空')) p.preContext.causalReason = '承诺落空';
          }
        }
        if (p.preContext.farewell && p.isStarter) {
          if (shiftPlayerForm(p, 1, '主场谢幕')) p.preContext.causalReason = '主场谢幕';
          else if (!p.formReason) { p.formReason = '主场谢幕'; p.preContext.causalReason = '主场谢幕'; }
        }
        if (p.preContext.focus && bond(s, s.world.managerId, p.uid) >= 60 && (p.formTier || 0) === 0 && rng() < 0.45) {
          if (shiftPlayerForm(p, 1, '重点培养')) p.preContext.causalReason = '重点培养';
        }
        if (pressBacked && p.isStarter) {
          p.preContext.pressBacked = true;
          if ((p.formTier || 0) === 0 && rng() < 0.35 && shiftPlayerForm(p, 1, '主帅力挺')) {
            p.preContext.causalReason = '主帅力挺';
          }
        }
      }
      preEnergyMap[side][p.uid] = p.preEnergy;
    }

    if (club === s.club) {
      // Summarize notable pre-match form shifts for kickoff broadcast toast
      const special = rosters[side].filter(p => p.preContext?.causalReason && p.formTier !== 0);
      for (const sp of special.slice(0, 2)) {
        const arrow = sp.formTier > 0 ? '↑' : '↓';
        preMatchHighlights.push(`#${sp.num} ${sp.name}（${sp.formReason}${arrow}）`);
      }
      if (preMatchHighlights.length < 2) {
        const hotCount = rosters[side].filter(p => p.formTier > 0).length;
        const coldCount = rosters[side].filter(p => p.formTier < 0).length;
        if (streak === 'winning_streak' && hotCount > 0) {
          preMatchHighlights.push(`三连胜士气高昂（首发 ${hotCount} 人状态↑）`);
        } else if (streak === 'losing_streak' && coldCount > 0) {
          preMatchHighlights.push(`连败承压（首发 ${coldCount} 人状态↓）`);
        }
      }
    }
  }

  const nickByUid = {};
  const nickByKey = {};
  const metaByUid = {};
  for (let side = 0; side < 2; side++) {
    for (const p of [...rosters[side], ...benches[side]]) {
      if (p.nickname) {
        nickByUid[p.uid] = p.nickname;
        nickByKey[`${side}:${p.num}`] = p.nickname;
      }
      metaByUid[p.uid] = {
        aceSkill: p.aceSkill || null,
        aceMeta: p.aceSkill ? aceSkillMeta(p.aceSkill) : null,
        traits: p.traits || [],
        traitSummary: p.traitSummary || '',
        formReason: p.formReason || '',
        causalReason: p.preContext?.causalReason || '',
      };
    }
  }


  // Derive teamCohesion [0..1] for V6 Team Brain (reads explicit Off-Pitch s.teamCohesion if provided, else natural bond/authority default centered near 0.55)
  const teamCohesion = clubIds.map((club, side) => {
    const explicit = s.teamCohesion?.[club] ?? s.formationCohesion?.[club];
    if (Number.isFinite(Number(explicit))) return Math.max(0, Math.min(1, Number(explicit)));
    const rels = rosters[side].map(p => Number(p.relation ?? 55));
    const avgRel = rels.length ? rels.reduce((a, b) => a + b, 0) / rels.length : 55;
    const auth = authority[side] ?? 0.65;
    // Naturally spans ~0.48 (unsettled) to ~0.78 (high trust & strong locker room), leaving 0.80..1.00 for dedicated Off-Pitch chemistry training
    return Number(Math.max(0.35, Math.min(0.86, 0.36 + (avgRel / 100) * 0.24 + auth * 0.20)).toFixed(2));
  });

  // Derive matchContext [{ targetDiff, stakes, label }] from stakes detector (Off-Pitch can override via s.matchContextOverride)
  const baseStakes = stakes?.trophyPossible ? 0.96 : stakes?.tier === 'gold' ? 0.88 : stakes?.tier === 'red' ? 0.82 : w.kind === 'cup' ? 0.80 : 0.50;
  const matchContext = clubIds.map((club, side) => {
    const ov = s.matchContextOverride?.[club];
    if (ov && typeof ov === 'object') return ov;
    const mustWin = Boolean(stakes?.trophyPossible || (stakes?.kind === 'relegation' && club === s.club));
    return {
      targetDiff: mustWin ? 1 : 0,
      stakes: baseStakes,
      label: stakes?.badge || '',
    };
  });

  const seed = hashSeed(`${s.session || 1}:${s.season}:${fixture.id}:${clubIds[0]}v${clubIds[1]}`);
  return normalizeMatchInput({
    mode: 'career',
    season: s.season,
    seed,
    fixtureId: fixture.id,
    weekKind: w.kind,
    weekRound: w.round,
    competitionLabel: label(w, s),
    stakesBadge: stakes?.badge || '',
    stakesTitle: stakes?.title || '',
    stakesTrophy: Boolean(stakes?.trophyPossible),
    clubIds,
    clubNames: clubIds.map(id => clubName(s, id)),
    humanSide,
    aiSides: [humanSide !== 0, humanSide !== 1],
    aiCoachLevels,
    aiCoachProfiles,
    preMatchHighlights,
    kits,
    nickByUid,
    nickByKey,
    metaByUid,
    rosters,
    benches,
    shapes,
    orders,
    lanes,
    duties,
    authority,
    teamCohesion,
    matchContext,
    preEnergyMap,
    halfSecs: 120, // 4m 00s fast-paced full match (2m at 2x, 1m at 4x)
  });
}

function penaltyShootout(w, clubIds, random = Math.random) {
  const teams = [0, 1].map(s => {
    const designated = w.duties?.[s]?.penalty;
    return [...w.teams[s]]
      .filter(p => !p.out)
      .sort((a, b) => {
        if (designated && a.uid === designated) return -1;
        if (designated && b.uid === designated) return 1;
        const aceA = a.aceSkill === 'set_piece' ? 3 : a.aceSkill === 'poacher' ? 1 : 0;
        const aceB = b.aceSkill === 'set_piece' ? 3 : b.aceSkill === 'poacher' ? 1 : 0;
        return (b.shoot + aceB) - (a.shoot + aceA);
      });
  });
  const gks = [0, 1].map(s => w.teams[s].find(p => !p.out && p.i === 0) || w.teams[s][0]);
  const score = [0, 0];
  const kicks = [];
  for (let round = 0; round < 20; round++) {
    for (let side = 0; side < 2; side++) {
      const taker = teams[side][round % teams[side].length] || w.teams[side][0];
      const gk = gks[1 - side];
      const aceBoost = taker?.aceSkill === 'set_piece' ? 0.09 : taker?.aceSkill === 'poacher' ? 0.03 : 0;
      const gkAce = gk?.aceSkill === 'miracle_save' ? -0.045 : 0;
      const prob = Math.min(0.95, Math.max(0.50, 0.75 + 0.022 * ((taker?.shoot || 6) - (gk?.keep || 6)) + aceBoost + gkAce));
      const scored = random() < prob;
      if (scored) score[side]++;
      kicks.push({ round: round + 1, side, name: taker?.name || '球员', num: taker?.num || 9, uid: taker?.uid || null, scored });
      if (round < 5) {
        const rem0 = 5 - (round + 1);
        const rem1 = 5 - round - (side === 1 ? 1 : 0);
        if (score[0] > score[1] + rem1 || score[1] > score[0] + rem0) {
          return { score, winner: clubIds[score[0] > score[1] ? 0 : 1], kicks };
        }
      }
    }
    if (round >= 4 && score[0] !== score[1]) {
      return { score, winner: clubIds[score[0] > score[1] ? 0 : 1], kicks };
    }
  }
  const winSide = random() < 0.5 ? 0 : 1;
  score[winSide]++;
  return { score, winner: clubIds[winSide], kicks };
}

const ORDER_NAMES_ZH = {
  attack: '高位压迫',
  possession: '控球渗透',
  wing: '边路进攻',
  counter: '防守反击',
  defend: '低位固守',
  balanced: '均衡控制',
};

const LANE_NAMES_ZH = {
  left: '主攻左路',
  center: '主攻中路',
  right: '主攻右路',
  balanced: '均衡通道',
};

function buildHonestTacticalNote(w, hs) {
  const snaps = (w.tacticSnapshots || []).filter(x => x.side === hs && x.minute < 89);
  if (!snaps.length) return { note: '', tacticalTurnaround: false };
  const first = snaps[0];
  const last = snaps[snaps.length - 1];
  const allMoves = [...new Set(snaps.flatMap(s => s.moves || []))].slice(0, 3);
  const movesLabel = allMoves.join(' · ') || '战术微调';

  const myGoals = w.score[hs], oppGoals = w.score[1 - hs];
  const scoreBefore = first.score[hs] - first.score[1 - hs];
  const scoreNow = myGoals - oppGoals;
  const myGoalsAfter = myGoals - first.score[hs];
  const oppGoalsAfter = oppGoals - first.score[1 - hs];
  const myShotsAfter = Math.max(0, (w.teamStats[hs]?.shots || 0) - (first.shots?.[hs] || 0));
  const oppShotsAfter = Math.max(0, (w.teamStats[1 - hs]?.shots || 0) - (first.shots?.[1 - hs] || 0));
  const isDefLock = last.order === 'defend' || last.order === 'counter';

  if (myGoalsAfter > oppGoalsAfter && scoreBefore <= 0 && scoreNow >= scoreBefore + 1) {
    return {
      note: `${first.minute}′ 临场变招（${movesLabel}）奏效：调整后起脚 ${myShotsAfter} 次攻入 ${myGoalsAfter} 球，直接改写走势！`,
      tacticalTurnaround: scoreBefore < 0 && scoreNow > 0,
    };
  }
  if (isDefLock && scoreBefore > 0 && oppGoalsAfter === 0) {
    return {
      note: `${first.minute}′ 临场收紧（${movesLabel}）奏效：此后仅让对手起脚 ${oppShotsAfter} 次，零失球守住胜果。`,
      tacticalTurnaround: false,
    };
  }
  if (oppGoalsAfter > myGoalsAfter && scoreNow < scoreBefore) {
    return {
      note: `${first.minute}′ 临场变招（${movesLabel}）后防线承压：此后丢了 ${oppGoalsAfter} 球，未能稳住局面。`,
      tacticalTurnaround: false,
    };
  }
  if (scoreBefore <= 0 && myGoalsAfter === 0 && myShotsAfter <= 1) {
    return {
      note: `${first.minute}′ 临场变招（${movesLabel}）仍未破局：调整后仅获 ${myShotsAfter} 次射门，未能撕开防线。`,
      tacticalTurnaround: false,
    };
  }
  if (myGoalsAfter > 0) {
    return {
      note: `${first.minute}′ 临场变招（${movesLabel}）后打出 ${myShotsAfter} 脚射门并收获 ${myGoalsAfter} 球。`,
      tacticalTurnaround: false,
    };
  }
  return {
    note: `${first.minute}′ 临场变招（${movesLabel}）后创造 ${myShotsAfter} 次射门，但未能改写比分。`,
    tacticalTurnaround: false,
  };
}

export function buildCareerResult3D(w, config, random = Math.random) {
  if (w.phase !== 'end') throw new Error('比赛尚未结束');
  const [homeClub, awayClub] = config.clubIds;
  const clubIds = [homeClub, awayClub];

  const appearances = { [homeClub]: {}, [awayClub]: {} };
  const cards = { [homeClub]: {}, [awayClub]: {} };
  const energy = { [homeClub]: {}, [awayClub]: {} };

  for (let side = 0; side < 2; side++) {
    const cid = clubIds[side];
    // Appearances: [goals, assists, shirtOnDay]
    for (const [uid, rec] of w.played[side].entries()) {
      appearances[cid][uid] = [rec.goals || 0, rec.assists || 0, rec.num || 1];
    }
    // Cards
    for (const [uid, cardKind] of Object.entries(w.cards[side] || {})) {
      cards[cid][uid] = cardKind;
    }
    // Energy (0..100 scale): on-pitch players, subbed-out players, unused bench keeps pre-match energy
    for (const p of w.teams[side]) {
      energy[cid][p.uid] = Math.round(Math.max(12, Math.min(100, p.energy * 100)));
    }
    for (const [uid, rec] of Object.entries(w.subbedOut[side] || {})) {
      energy[cid][uid] = Math.round(Math.max(12, Math.min(100, rec.energy * 100)));
    }
    for (const b of w.benches[side]) {
      if (!b.used && energy[cid][b.uid] == null) {
        energy[cid][b.uid] = Math.round(config.preEnergyMap[side][b.uid] ?? (b.energy * 100));
      }
    }
  }

  // Build standard V8.2 matchReport structure so office diagnosis & news work seamlessly!
  const goals = (w.goalRecords || []).map(g => [
    g.minute,
    clubIds[g.side],
    g.scorerUid,
    g.score[0],
    g.score[1],
    g.ownGoal ? 'own' : 'goal',
    g.scorerNum,
  ]);
  const counts = [0, 1].map(side => {
    const st = w.teamStats[side];
    return [st.shots, st.carries, st.passes];
  });
  const metrics = [0, 1].map(side => {
    const st = w.teamStats[side];
    const team = w.teams[side];
    let tired = 0, cold = 0, hot = 0;
    for (const p of team) {
      if (p.energy * 100 <= 45) tired++;
      if ((p.formTier || 0) <= -1) cold++;
      if ((p.formTier || 0) >= 1) hot++;
    }
    return [st.onTarget, st.passesOk, tired, cold, hot, w.subsUsed[side] || 0];
  });

  const rawNotes = [];
  const hs = config.humanSide;
  const myGoals = w.score[hs], oppGoals = w.score[1 - hs];

  // 1. Honest before/after live tactical adjustment review (positive, neutral, or ineffective/negative)
  const { note: tacNote, tacticalTurnaround } = buildHonestTacticalNote(w, hs);
  if (tacNote) rawNotes.push(tacNote);

  // 2. Super-sub or substitution impact
  if (w.subsUsed[hs] > 0) {
    const subScorer = (w.goalRecords || []).find(g => g.side === hs && g.scorerUid && w.played[hs].get(g.scorerUid)?.subbedIn);
    const subAssister = !subScorer && (w.goalRecords || []).find(g => g.side === hs && g.assisterUid && w.played[hs].get(g.assisterUid)?.subbedIn);
    if (subScorer) {
      rawNotes.push(`神级换人：替补登场的 #${subScorer.scorerNum} ${subScorer.scorerName} 在第 ${subScorer.minute}′ 破门建功！`);
    } else if (subAssister) {
      rawNotes.push(`换人见效：替补登场的 #${subAssister.assisterNum || ''} ${subAssister.assisterName} 在第 ${subAssister.minute}′ 送出关键助攻！`);
    } else if (!tacNote) {
      rawNotes.push(`临场调度：本场动用 ${w.subsUsed[hs]} 次换人调整保持阵容冲击力。`);
    }
  }

  // 3. Pre-match personnel selection & targeted player-shout causality payoff
  const motivatedUids = new Set(
    (w.shoutLogs || [])
      .filter(x => x.side === hs && x.mode === 'player' && x.tone === 'good' && x.targetUid)
      .map(x => x.targetUid)
  );
  let personnelCredited = false;
  for (const g of (w.goalRecords || [])) {
    if (g.side !== hs || g.ownGoal) continue;
    const scReason = config.metaByUid?.[g.scorerUid]?.causalReason;
    if (scReason && scReason !== '承诺落空') {
      rawNotes.push(`知人善任：带着「${scReason}」首发的 #${g.scorerNum} ${g.scorerName} 第 ${g.minute}′ 破门建功！`);
      personnelCredited = true;
      break;
    }
    if (g.scorerUid && motivatedUids.has(g.scorerUid)) {
      rawNotes.push(`点名奏效：获场边点名激励的 #${g.scorerNum} ${g.scorerName} 第 ${g.minute}′ 破门回报信任！`);
      personnelCredited = true;
      break;
    }
    const asReason = g.assisterUid ? config.metaByUid?.[g.assisterUid]?.causalReason : '';
    if (asReason && asReason !== '承诺落空') {
      rawNotes.push(`用人收到回报：带着「${asReason}」出战的 #${g.assisterNum || ''} ${g.assisterName} 第 ${g.minute}′ 送出助攻！`);
      personnelCredited = true;
      break;
    }
  }

  // 4. Comeback, Touchline Shouts, Captain Rally, and Ace Skills
  if (myGoals > oppGoals && w.maxDeficit[hs] >= 1) {
    rawNotes.push(`逆风翻盘：一度落后 ${w.maxDeficit[hs]} 球仍稳住阵脚完成逆转。`);
  }
  const myShouts = (w.shoutLogs || []).filter(x => x.side === hs);
  if (myShouts.length && !personnelCredited) {
    const goodShouts = myShouts.filter(x => x.tone === 'good');
    const badShouts = myShouts.filter(x => x.tone === 'bad');
    if (goodShouts.length && !badShouts.length) {
      rawNotes.push(`场边鼓舞奏效：${goodShouts[0].summary}`);
    } else if (badShouts.length) {
      rawNotes.push(`喊话引发波动：${badShouts[0].summary}`);
    }
  }
  const myCapGood = (w.captainLogs || []).find(x => x.side === hs && x.effective);
  if (myCapGood) {
    rawNotes.push(`队长稳盘：${myCapGood.summary}`);
  }
  const myAceGoal = (w.goalRecords || []).find(g => g.side === hs && g.aceName);
  if (myAceGoal) {
    rawNotes.push(`王牌破门：#${myAceGoal.scorerNum} ${myAceGoal.scorerName} 第 ${myAceGoal.minute}′ 凭借「${myAceGoal.aceName}」建功！`);
  } else {
    const myAce = (w.aceLogs || []).find(x => x.side === hs);
    if (myAce) {
      const cnt = (w.aceLogs || []).filter(x => x.side === hs).length;
      rawNotes.push(`王牌绝活：#${myAce.num} ${myAce.name} 触发「${myAce.aceName}」${cnt > 1 ? `（全队共 ${cnt} 次高光绝活）` : ''}。`);
    }
  }

  // Strictly obey validate.js (<=4 items, <=180 chars) & save.js (zero '<' or '>' chars)
  const coachNotes = rawNotes
    .filter(Boolean)
    .map(s => String(s).replace(/[<>]/g, '').slice(0, 165))
    .slice(0, 4);

  const subScorers = [...new Set(
    (w.goalRecords || [])
      .filter(g => !g.ownGoal && g.scorerUid && w.played[g.side]?.get(g.scorerUid)?.subbedIn)
      .map(g => g.scorerUid)
  )];

  const isTurnaround = myGoals > oppGoals && (w.maxDeficit[hs] >= 2 || (tacticalTurnaround && w.maxDeficit[hs] >= 1));

  const report = {
    is3d: 1,
    goals,
    counts,
    metrics,
    ...(coachNotes.length ? { coachNotes } : {}),
    ...(isTurnaround ? { turnaround: 1 } : {}),
    ...(subScorers.length ? { subScorers } : {}),
  };

  const result = {
    report,
    appearances,
    home: w.score[0],
    away: w.score[1],
    homeDeficit: w.maxDeficit[0] || 0,
    awayDeficit: w.maxDeficit[1] || 0,
    cards,
    energy,
  };

  if (config.weekKind === 'cup' && result.home === result.away) {
    const pen = penaltyShootout(w, clubIds, random);
    result.penaltyWinner = pen.winner;
    result.penalties = pen.score;
    result.penaltyKicks = pen.kicks;
  }

  return result;
}
export { ORDER_NAMES_ZH, LANE_NAMES_ZH };
