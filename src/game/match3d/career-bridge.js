import { availableEnergyById, banById } from '../competition/calendar.js';
import { isKeeper, shirtOf, age as ageOf } from '../competition/world.js';
import { bond } from '../competition/talent.js';
import { plans } from '../competition/life-game.js';
import { eligibleXI, predictOpponentSetup } from '../competition/fixture.js';
import { label, CLUBS } from '../competition/season.js';
import { isInjured } from '../competition/injuries.js';
import { detectMatchStakes } from '../competition/stakes.js';
import { clubName } from '../competition/folklore.js';
import { playerAceSkill, aceSkillMeta, resolveClubDuties } from '../ace-skills.js';
import { extractPlayerTraits } from '../coach/tactical-feedback.js';
import { resolveMatchKits } from './kits.js';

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

function playerMatchContext(s, uid, club, oppClub) {
  const p = s.world?.people?.[uid];
  if (!p || p.job !== 'player') return {};
  const ctx = {};
  if (oppClub != null && (
    p.formerClubs?.includes(oppClub) ||
    s.stats?.[uid]?.teams?.[oppClub] ||
    (s.history || []).some(h => (h.stats || []).some(r => r[0] === uid && r[1] === oppClub))
  )) {
    ctx.formerClub = true;
  }
  if (club === s.club) {
    if (s.focusTraining?.[uid]) ctx.focus = true;
    const q = plans(s).find(x => x.a === uid && !x.out);
    if (q) {
      if (q.tag.includes('队医轮休')) ctx.promise = 'rest';
      else if (q.final && !q.starter && q.tag.includes('出场承诺')) ctx.promise = 'benched_final';
      else ctx.promise = 'active';
    }
  }
  return ctx;
}

function toSimPlayer(s, w, club, entry, oppClub) {
  const p = s.world.people[entry.uid];
  const preEnergy = availableEnergyById(s, w, entry.uid);
  const attrs = Array.isArray(p?.attributes) && p.attributes.length === 12
    ? p.attributes.slice()
    : [6, 6, 7, 6, 6, 6, 5, 6, 6, 6, 5, entry.keeper ? 8 : 1];
  const bossId = club === s.club ? (s.world.managerId ?? s.world.clubs[club]?.boss) : s.world.clubs[club]?.boss;
  const relation = bossId != null ? bond(s, entry.uid, bossId) : 50;
  const aceSkill = playerAceSkill(p);
  const tr = p ? extractPlayerTraits(p, playerMatchContext(s, entry.uid, club, oppClub)) : { styleTags: [], mindsetTags: [], contextTags: [], allTags: [], summaryText: '' };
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
    preferences: { ...(p?.preferences || {}) },
    energy: Math.max(0.25, Math.min(1, preEnergy / 100)),
    preEnergy,
    formTier: Number(p?.formTier || 0),
    relation,
    isKeeper: entry.keeper,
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
  const customKits = clubIds.map(id => s.world.clubs[id]?.customKit || null);
  const kits = resolveMatchKits(clubIds[0], clubIds[1], customKits);
  const stakes = detectMatchStakes(s, w, fixture);
  const humanPlan = s.matchday?.key === w.kind + '-' + w.round ? s.matchday : s.plan;

  const rosters = [[], []];
  const benches = [[], []];
  const shapes = [0, 0];
  const orders = ['possession', 'possession'];
  const lanes = ['balanced', 'balanced'];
  const duties = [{}, {}];
  const authority = [computeAuthority(s, clubIds[0]), computeAuthority(s, clubIds[1])];
  const preEnergyMap = [{}, {}];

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
    } else {
      const opp = predictOpponentSetup(s, w, club);
      shapes[side] = Number.isInteger(opp.formationIndex) ? opp.formationIndex : 0;
      orders[side] = opp.order || 'attack';
      lanes[side] = 'balanced';
      starterUids = opp.starters;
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

    rosters[side] = finalStarterEntries.map(e => toSimPlayer(s, w, club, e, oppClub));

    // Bench: up to 7 available non-starters (include 1 backup GK first if available)
    const rest = pool.filter(e => !starterSet.has(e.uid));
    const bkGk = rest.filter(e => e.keeper).slice(0, 1);
    const bkOut = rest.filter(e => !e.keeper);
    benches[side] = [...bkGk, ...bkOut].slice(0, 7).map(e => toSimPlayer(s, w, club, e, oppClub));

    for (const p of [...rosters[side], ...benches[side]]) {
      preEnergyMap[side][p.uid] = p.preEnergy;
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
      };
    }
  }

  const seed = hashSeed(`${s.session || 1}:${s.season}:${fixture.id}:${clubIds[0]}v${clubIds[1]}`);
  return {
    seed,
    fixtureId: fixture.id,
    weekKind: w.kind,
    weekRound: w.round,
    competitionLabel: label(w, s),
    stakesBadge: stakes?.badge || '',
    stakesTitle: stakes?.title || '',
    clubIds,
    clubNames: clubIds.map(id => clubName(s, id)),
    humanSide,
    aiSides: [humanSide !== 0, humanSide !== 1],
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
    preEnergyMap,
    halfSecs: 120, // 4m 00s fast-paced full match (2m at 2x, 1m at 4x)
  };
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

  const coachNotes = [];
  const hs = config.humanSide;
  const myGoals = w.score[hs], oppGoals = w.score[1 - hs];
  if (w.subsUsed[hs] > 0) {
    const subScorer = (w.goalRecords || []).find(g => g.side === hs && g.scorerUid && w.played[hs].get(g.scorerUid)?.subbedIn);
    if (subScorer) coachNotes.push(`神级换人：替补登场的 ${subScorer.scorerName} 在第 ${subScorer.minute}′ 破门建功！`);
    else coachNotes.push(`临场调度：本场动用 ${w.subsUsed[hs]} 次换人调整保持阵容冲击力。`);
  }
  if (myGoals > oppGoals && w.maxDeficit[hs] >= 1) {
    coachNotes.push(`逆风翻盘：一度落后 ${w.maxDeficit[hs]} 球仍稳住阵脚完成逆转。`);
  }
  const myShouts = (w.shoutLogs || []).filter(x => x.side === hs);
  if (myShouts.length) {
    const goodShouts = myShouts.filter(x => x.tone === 'good');
    const badShouts = myShouts.filter(x => x.tone === 'bad');
    if (goodShouts.length && !badShouts.length) {
      coachNotes.push(`场边鼓舞奏效：${goodShouts[0].summary}`);
    } else if (badShouts.length) {
      coachNotes.push(`喊话引发波动：${badShouts[0].summary}`);
    }
  }
  const myCapGood = (w.captainLogs || []).find(x => x.side === hs && x.effective);
  if (myCapGood) {
    coachNotes.push(`队长稳盘：${myCapGood.summary}`);
  }
  const myAceGoal = (w.goalRecords || []).find(g => g.side === hs && g.aceName);
  if (myAceGoal) {
    coachNotes.push(`王牌破门：#${myAceGoal.scorerNum} ${myAceGoal.scorerName} 第 ${myAceGoal.minute}′ 凭借「${myAceGoal.aceName}」建功！`);
  } else {
    const myAce = (w.aceLogs || []).find(x => x.side === hs);
    if (myAce) {
      const cnt = (w.aceLogs || []).filter(x => x.side === hs).length;
      coachNotes.push(`王牌绝活：#${myAce.num} ${myAce.name} 触发「${myAce.aceName}」${cnt > 1 ? `（全队共 ${cnt} 次高光绝活）` : ''}。`);
    }
  }

  const subScorers = [...new Set(
    (w.goalRecords || [])
      .filter(g => !g.ownGoal && g.scorerUid && w.played[g.side]?.get(g.scorerUid)?.subbedIn)
      .map(g => g.scorerUid)
  )];

  const report = {
    goals,
    counts,
    metrics,
    ...(coachNotes.length ? { coachNotes } : {}),
    ...(myGoals > oppGoals && w.maxDeficit[hs] >= 2 ? { turnaround: 1 } : {}),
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
