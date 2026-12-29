// Objective big-match stakes detector (zero RNG, zero prescriptive advice, zero simulation impact).
import {divOfClub,clubsInDiv,myDivOf,divLabel,cupFinalRound} from './pyramid.js';
import {getFarewellForFixture,getMatchRivalry} from './folklore.js';

function computeStandings(s, excludeFixtureId = null) {
  const cids = clubsInDiv(s, myDivOf(s));
  const map = new Map(cids.map(id => [id, { club: id, played: 0, gf: 0, ga: 0, pts: 0 }]));
  for (const wk of s?.weeks || []) {
    if (wk.kind !== 'league') continue;
    for (const g of wk.games || []) {
      if (!g.result || g.away === null || g.id === excludeFixtureId) continue;
      const h = map.get(g.home), a = map.get(g.away);
      if (!h || !a) continue;
      h.played++; a.played++;
      h.gf += g.result.home; h.ga += g.result.away;
      a.gf += g.result.away; a.ga += g.result.home;
      if (g.result.home > g.result.away) h.pts += 3;
      else if (g.result.home < g.result.away) a.pts += 3;
      else { h.pts += 1; a.pts += 1; }
    }
  }
  const rows = [...map.values()];
  rows.sort((x, y) => y.pts - x.pts || (y.gf - y.ga) - (x.gf - x.ga) || y.gf - x.gf || x.club - y.club);
  return rows;
}

export function detectMatchStakes(s, w, f, { excludeFixtureId = null } = {}) {
  if (!s || !w || !f || f.away === null) return null;
  const self = s.club;
  if (f.home !== self && f.away !== self) return null;
  const oppClub = f.home === self ? f.away : f.home;
  const oppName = s.world?.clubs?.[oppClub]?.name || '对手';
  const myDiv = divOfClub(s, self);
  const oppDiv = divOfClub(s, oppClub);
  const finalR = cupFinalRound(s);
  const riv = getMatchRivalry(s, f.home, f.away);

  // Ceremonial Priority 0: Club Icon Home Farewell Match
  const farewells = getFarewellForFixture(s, f);
  if (farewells.length) {
    const names = farewells.map(x => `#${x.num} ${x.name}`).join('、');
    return {
      kind: 'farewell',
      tier: 'gold',
      badge: `💐 功勋告别战`,
      title: `功勋老将主场告别战 · ${names}`,
      subtitle: `本场为 ${names} 主场谢幕之战 · 登场出战即可在赛后举行黑金告别仪式并决定球衣归属`,
      trophyPossible: false,
      rivalry: riv,
    };
  }

  // Priority 1: Cup Final / Cup Semi-Final / Cross-Tier Giant Killing
  if (w.kind === 'cup') {
    if (w.round === finalR) {
      return {
        kind: 'cup_final',
        tier: 'gold',
        badge: riv ? `🏆 足协杯决赛 · ${riv.title}` : '🏆 足协杯决赛',
        title: '足协杯决赛',
        subtitle: `一场定胜负 · 胜者直接捧起全国足协杯冠军奖杯（平局直接点球）`,
        trophyPossible: true,
        rivalry: riv,
      };
    }
    if (w.round === finalR - 1) {
      return {
        kind: 'cup_semi',
        tier: 'flame',
        badge: '⚔ 足协杯半决赛',
        title: '足协杯半决赛',
        subtitle: `单场淘汰生死战 · 胜者晋级决赛（平局直接点球）`,
        trophyPossible: false,
      };
    }
    if (myDiv > oppDiv) {
      return {
        kind: 'cup_upset',
        tier: 'flame',
        badge: '⚡ 以下克上',
        title: '足协杯跨级挑战',
        subtitle: `${divLabel(myDiv)}球队正面挑战${divLabel(oppDiv)}强敌${oppName}（单场淘汰，平局点球）`,
        trophyPossible: false,
      };
    }
  }

  // Priority 2 & 3: League Title Clinch / Promotion Battle / Relegation 6-Pointer / Top Clash / Late Sprint
  if (w.kind === 'league') {
    const rows = computeStandings(s, excludeFixtureId);
    const myIdx = rows.findIndex(r => r.club === self);
    const oppIdx = rows.findIndex(r => r.club === oppClub);
    if (myIdx >= 0 && oppIdx >= 0) {
      const myRow = rows[myIdx], oppRow = rows[oppIdx];
      const gap = Math.abs(myRow.pts - oppRow.pts);
      const myWinPts = myRow.pts + 3;
      const otherMaxPts = Math.max(
        0,
        ...rows.filter(r => r.club !== self).map(r => {
          const playedAfter = r.club === oppClub ? r.played + 1 : r.played;
          return r.pts + Math.max(0, 18 - playedAfter) * 3;
        }),
      );
      if (w.round >= 15 && myIdx <= 1 && (myWinPts > otherMaxPts || (w.round === 18 && rows[0].pts - myRow.pts <= 3))) {
        const clinchNote = myWinPts > otherMaxPts
          ? `本场全取 3 分即可锁定${divLabel(myDiv)}冠军`
          : `${divLabel(myDiv)}收官决战 · 赛前距榜首 ${rows[0].pts - myRow.pts} 分`;
        return {
          kind: 'title_clinch',
          tier: 'gold',
          badge: '👑 争冠决战',
          title: '联赛争冠决战',
          subtitle: clinchNote,
          trophyPossible: myWinPts > otherMaxPts || (w.round === 18 && oppClub === rows[0].club),
        };
      }
      // Promotion showdown in Div 1 (冲超) or Div 2 (冲甲)
      if (myDiv > 0 && w.round >= 13 && myIdx <= 3 && oppIdx <= 3 && gap <= 5) {
        const promoWord = myDiv === 1 ? '冲超' : '冲甲';
        return {
          kind: 'promo_clash',
          tier: 'gold',
          badge: `🚀 ${promoWord}生死战`,
          title: `${promoWord}直接对话`,
          subtitle: `${divLabel(myDiv)}前 2 直升 · 第 ${myIdx + 1} 名对阵第 ${oppIdx + 1} 名（分差 ${gap} 分）`,
          trophyPossible: false,
        };
      }
      // Relegation 6-pointer in Div 0 or Div 1
      if (myDiv < 2 && s.world?.clubs?.length > 10 && w.round >= 13 && myIdx >= 6 && oppIdx >= 6 && gap <= 5) {
        return {
          kind: 'relegation_clash',
          tier: 'flame',
          badge: '🔥 保级 6 分战',
          title: '保级生死 6 分战',
          subtitle: `${divLabel(myDiv)}后 2 直降 · 第 ${myIdx + 1} 名对阵第 ${oppIdx + 1} 名（分差 ${gap} 分）`,
          trophyPossible: false,
        };
      }
      if (w.round >= 10 && myIdx <= 2 && oppIdx <= 2 && gap <= 4) {
        return {
          kind: 'top_clash',
          tier: 'flame',
          badge: '🔥 榜首天王山',
          title: '榜首天王山',
          subtitle: `第 ${myIdx + 1} 名对阵第 ${oppIdx + 1} 名 · 赛前分差仅 ${gap} 分`,
          trophyPossible: false,
        };
      }
      if (w.round >= 15 && myIdx <= 3 && oppIdx <= 3) {
        return {
          kind: 'sprint_top',
          tier: 'flame',
          badge: '⚡ 争冠冲刺战',
          title: '争冠冲刺战',
          subtitle: `第 ${w.round} 轮前四直接对话 · 第 ${myIdx + 1} 名对阵第 ${oppIdx + 1} 名`,
          trophyPossible: false,
        };
      }
      if (w.round >= 15 && myIdx >= 6 && oppIdx >= 6) {
        return {
          kind: 'sprint_bottom',
          tier: 'flame',
          badge: '⚡ 下游卡位战',
          title: '末程卡位战',
          subtitle: `第 ${w.round} 轮积分胶着区直接对话 · 双方分差 ${gap} 分`,
          trophyPossible: false,
        };
      }
    }
  }

  // Priority 3.5: Regional Derby / Dynamic Era Rivalry / Grudge Match
  if (riv) {
    const tier = riv.level === 'derby' || riv.level === 'rival' ? 'flame' : 'sky';
    const subParts = [riv.reason, riv.h2hText].filter(Boolean);
    return {
      kind: riv.kind,
      tier,
      badge: riv.badge,
      title: riv.title,
      subtitle: subParts.join(' · '),
      trophyPossible: false,
      rivalry: riv,
    };
  }

  // Priority 4: Former player / disciple reunion
  const ever = Array.isArray(s.life?.everCoached) ? s.life.everCoached : [];
  if (ever.length) {
    const opp = s.world?.clubs?.[oppClub];
    const myShirts = new Set(s.world?.clubs?.[self]?.shirts || []);
    const oppBoss = opp?.boss;
    if (oppBoss && ever.includes(oppBoss) && s.world?.people?.[oppBoss]) {
      return {
        kind: 'reunion',
        tier: 'sky',
        badge: '🤝 故人过招',
        title: '旧部主帅重逢战',
        subtitle: `${oppName}主帅${s.world.people[oppBoss].name}曾是你麾下旧部`,
        trophyPossible: false,
      };
    }
    const exId = (opp?.shirts || []).find(id => ever.includes(id) && !myShirts.has(id) && s.world?.people?.[id]);
    if (exId) {
      return {
        kind: 'reunion',
        tier: 'sky',
        badge: '🤝 故人重逢战',
        title: '旧部重逢焦点战',
        subtitle: `${oppName}阵中${s.world.people[exId].name}曾效力于本队`,
        trophyPossible: false,
      };
    }
  }

  return null;
}
