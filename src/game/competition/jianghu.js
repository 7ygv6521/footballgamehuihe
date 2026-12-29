import {clamp,bond,link,rating,years,note,hash} from './talent.js';
import {seeded} from './world.js';
import {ensureJianghuWorld} from './legends.js';
import {detectMatchStakes} from './stakes.js';

const cleanText = v => String(v ?? '').replaceAll('<', '‹').replaceAll('>', '›');
const rel5 = (s, a, b) => clamp(Math.round((bond(s, a, b) - 50) / 20), -2, 2) || 0;
const MEDIA_NAMES = ['足坛锐评', '绿茵夜话', '体坛风向标', '更衣室观察'];

export function ensureJianghu(s) {
  ensureJianghuWorld(s);
  s.buzz ??= [];
  if (!Array.isArray(s.buzz)) s.buzz = [];
  if (!s.life || typeof s.life !== 'object') return null;
  s.life.rep ??= { youth: 0, kind: 0, trust: 0, bold: 0 };
  for (const k of ['youth', 'kind', 'trust', 'bold']) {
    if (!Number.isFinite(s.life.rep[k])) s.life.rep[k] = 0;
  }
  s.life.everCoached ??= [];
  if (!Array.isArray(s.life.everCoached)) s.life.everCoached = [];
  const t = s.world?.clubs?.[s.club];
  if (t?.shirts) {
    const known = new Set(s.life.everCoached);
    let added = false;
    for (const uid of t.shirts) {
      if (!known.has(uid)) { known.add(uid); s.life.everCoached.push(uid); added = true; }
    }
    if (added || s.life.everCoached.length > 120) {
      s.life.everCoached = s.life.everCoached.filter(uid => Boolean(s.world.people[uid])).slice(-120);
    }
  }
  return s.life;
}

export function isFormerPlayer(s, uid) {
  const L = s.life;
  const t = s.world?.clubs?.[s.club];
  if (!L?.everCoached || !uid || t?.shirts?.includes(uid)) return false;
  return L.everCoached.includes(uid);
}

export function pushBuzz(s, item) {
  s.buzz ??= [];
  s.buzzSeq = (s.buzzSeq || 0) + 1;
  const entry = {
    id: 'bz-' + s.season + '-' + s.buzzSeq,
    day: s.day,
    kind: item.kind || 'media',
    author: cleanText(item.author || '足坛锐评'),
    tag: cleanText(item.tag || '媒体'),
    text: cleanText(item.text || ''),
    uid: item.uid || null,
    club: Number.isInteger(item.club) ? item.club : null,
  };
  s.buzz.unshift(entry);
  if (s.buzz.length > 24) s.buzz = s.buzz.slice(0, 24);
  return entry;
}

export function recordRep(s, deltas = {}, headline = null) {
  const L = ensureJianghu(s);
  if (!L) return;
  for (const [k, d] of Object.entries(deltas || {})) {
    if (!['youth', 'kind', 'trust', 'bold'].includes(k) || !d) continue;
    L.rep[k] = clamp((L.rep[k] || 0) + d, -10, 10);
  }
  if (headline && headline.text) {
    L.lastChoiceHeadline = {
      author: cleanText(headline.author || MEDIA_NAMES[Math.abs(hash(headline.text)) % MEDIA_NAMES.length]),
      tag: cleanText(headline.tag || '媒体'),
      text: cleanText(headline.text),
      uid: headline.uid || null,
      club: Number.isInteger(headline.club) ? headline.club : null,
    };
  }
}

export function repLabels(s) {
  const rep = s.life?.rep || { youth: 0, kind: 0, trust: 0, bold: 0 };
  const tags = [];
  if (rep.youth >= 2) tags.push('重用新人');
  else if (rep.youth <= -2) tags.push('倚重老将');
  if (rep.kind >= 2) tags.push('宽厚护短');
  else if (rep.kind <= -2) tags.push('铁腕治军');
  if (rep.trust >= 2) tags.push('言出必行');
  else if (rep.trust <= -2) tags.push('风评受挫');
  if (rep.bold >= 2) tags.push('进取锐气');
  else if (rep.bold <= -2) tags.push('稳健保守');
  return tags.length ? tags : ['口碑初立'];
}

export function publishRoundBuzz(s, w, rows) {
  const L = ensureJianghu(s);
  if (!L || !w) return;
  const self = s.club, myClub = s.world.clubs[self];
  const managerId = s.world.managerId;
  const coachName = s.world.people[managerId]?.name || '主教练';
  const rng = seeded(hash(s.world.seed + '/buzz/' + s.season + '/' + w.kind + '/' + w.round));
  const pick = arr => arr[Math.floor(rng() * arr.length)];
  const myGame = w.games.find(g => g.result && g.away !== null && [g.home, g.away].includes(self));

  // 1. Live TV pundit or headline reacting to recent choice / match result (with personal affinity bias!)
  const activePundits = (s.world.pundits || []).map(id => s.world.people[id]).filter(p => p?.job === 'pundit');
  const pun = activePundits.length ? pick(activePundits) : null;
  const punRel = pun ? rel5(s, pun.id, managerId) : 0;
  const punTag = pun ? ('评论员 · ' + (punRel >= 1 ? '力挺旧识' : punRel <= -1 ? '犀利名嘴' : '解说嘉宾')) : (w.kind === 'cup' ? '杯赛热评' : '联赛热评');
  if (s._brokenRecords?.length) {
    const recText = s._brokenRecords.shift();
    pushBuzz(s, { kind: 'media', author: pun ? pun.name : pick(MEDIA_NAMES), tag: '队史新纪录', uid: pun?.id || null, text: `【破纪录】${recText}` });
  }
  if (L.lastChoiceHeadline) {
    const h = L.lastChoiceHeadline;
    delete L.lastChoiceHeadline;
    pushBuzz(s, { kind: 'media', author: pun ? pun.name : h.author, tag: pun ? punTag : h.tag, text: h.text, uid: pun ? pun.id : h.uid, club: h.club });
  } else if (myGame) {
    const isHome = myGame.home === self;
    const oppId = isHome ? myGame.away : myGame.home;
    const oppName = s.world.clubs[oppId].name;
    const gf = isHome ? myGame.result.home : myGame.result.away;
    const ga = isHome ? myGame.result.away : myGame.result.home;
    const myRank = rows?.findIndex(r => r.club === self) + 1 || 5;
    const stakes = detectMatchStakes(s, w, myGame, { excludeFixtureId: myGame.id });
    const penWin = myGame.result.penalties && myGame.result.penaltyWinner === self;
    const penLoss = myGame.result.penalties && myGame.result.penaltyWinner !== self;
    const won = gf > ga || penWin;
    let text;
    if (myGame.report?.turnaround === 1) text = `【临场妙手】${coachName}的临场变阵换人立竿见影！${myClub.name} ${gf}–${ga} 扭转局面面对${oppName}，这手调整赛后被全联盟热议！`;
    else if (stakes?.kind === 'cup_final') {
      text = won
        ? `【🏆 杯赛捧杯】${myClub.name}在杯赛决赛${penWin ? '点球大战' : ` ${gf}–${ga} `}击败${oppName}，${coachName}带队高高举起冠军奖杯！`
        : `【杯赛决赛遗憾】${myClub.name}在决赛${penLoss ? '点球惜败' : ` ${gf}–${ga} 负于`}${oppName}，与奖杯擦肩而过。`;
    } else if (stakes?.kind === 'title_clinch') {
      text = won
        ? `【👑 争冠之夜】天王山收官战！${myClub.name} ${gf}–${ga} 拿下${oppName}，${coachName}的球队在关键之夜牢牢掌控争冠主动！`
        : `【争冠悬念】${myClub.name}关键战 ${gf}–${ga} ${gf === ga ? '战平' : '失利于'}${oppName}，冠军归属引发全联盟热议。`;
    } else if (stakes?.kind === 'top_clash' || stakes?.kind === 'cup_semi') {
      text = won
        ? `【${stakes.title}】${myClub.name}在焦点大战${penWin ? '点球' : ` ${gf}–${ga} `}力克${oppName}，这一场硬仗分量十足！`
        : gf === ga
          ? `【${stakes.title}】${myClub.name}与${oppName} ${gf}–${ga} 激战成和，双方寸土不让打满全场！`
          : `【${stakes.title}】${myClub.name} ${gf}–${ga} 惜败于${oppName}，强强对话吞下苦果。`;
    } else if (stakes?.kind === 'reunion' && (gf !== ga || pun)) {
      text = `【${stakes.title}】${myClub.name} ${gf}–${ga} ${oppName}，${stakes.subtitle}，这场重逢赛后成为球圈热聊话题。`;
    }
    else if (pun && gf < ga && punRel >= 1) text = `“一场球输了别急着否定${coachName}，我看得出${myClub.name}的战术骨架没散，给点时间！”`;
    else if (pun && gf <= ga && punRel <= -1) text = `“我早说过${myClub.name}这套排兵迟早吃亏，${gf}–${ga} 踢完看谁还嘴硬？”`;
    else if (pun && gf > ga && punRel <= -1) text = `“${myClub.name}今天 ${gf}–${ga} 算是拿下了，但碰上真正的硬仗还得再看。”`;
    else if (pun && gf > ga && punRel >= 1) text = `“漂亮！${myClub.name} ${gf}–${ga} 拿下${oppName}，这就是我熟悉的${coachName}式指挥！”`;
    else if (gf - ga >= 3) text = `【焦点战报】${myClub.name} ${gf}–${ga} 横扫${oppName}，${coachName}带队攻势犀利，风头一时无两！`;
    else if (ga - gf >= 3) text = `【锐评】${myClub.name} ${gf}–${ga} 惨败给${oppName}，赛后舆论直指排兵布阵亟待调整。`;
    else if (gf > ga && myRank <= 3) text = `【积分榜风向】${myClub.name}力克${oppName}稳居前 ${myRank}，争冠气质愈发明显。`;
    else if (gf > ga) text = `【赛后评点】${myClub.name} ${gf}–${ga} 拿下${oppName}，关键三分让队内士气明显回温。`;
    else if (gf === ga) text = `【赛后观察】${myClub.name}与${oppName} ${gf}–${ga} 握手言和，双方各有机会但都差一口气。`;
    else text = `【赛后观察】${myClub.name} ${gf}–${ga} 惜败${oppName}，接下来几轮得赶紧止颓。`;
    pushBuzz(s, { kind: 'media', author: pun ? pun.name : pick(MEDIA_NAMES), tag: stakes ? (pun ? `${punTag} · ${stakes.title}` : stakes.title) : punTag, uid: pun?.id || null, text });
  }

  // 2. Rival coach (if former player) or rival player social post reacting to coach's reputation or upcoming clash
  const rep = L.rep;
  const rivals = s.world.clubs.filter(t => t.id !== self).flatMap(t => t.shirts.map(uid => ({ uid, club: t.id, p: s.world.people[uid] })));
  const nextWeek = s.weeks.find(wk => wk.games.some(g => g.away !== null && !g.result && [g.home, g.away].includes(self)));
  const nextGame = nextWeek?.games.find(g => g.away !== null && !g.result && [g.home, g.away].includes(self));
  const nextOppId = nextGame ? (nextGame.home === self ? nextGame.away : nextGame.home) : null;
  const nextOppBossId = nextOppId != null ? s.world.clubs[nextOppId]?.boss : null;

  if (nextOppBossId && isFormerPlayer(s, nextOppBossId) && s.world.people[nextOppBossId]) {
    const bp = s.world.people[nextOppBossId];
    const br = rel5(s, nextOppBossId, managerId);
    pushBuzz(s, {
      kind: 'former', author: bp.name, tag: s.world.clubs[nextOppId].name + '主帅 · 旧部过招', uid: nextOppBossId, club: nextOppId,
      text: br >= 0
        ? `下轮带队碰恩师${coachName}，当年从您那儿学了不少东西，这次轮到我当考官了！`
        : `下轮对${myClub.name}，如今各为其主，当年留下的遗憾咱们场上见分晓。`,
    });
  } else if (rep.youth >= 2) {
    const kids = rivals.filter(x => x.p && years(s, x.p) <= 22 && (s.stats[x.uid]?.games || 0) <= Math.max(2, Math.floor(w.round * 0.4)));
    if (kids.length) {
      const k = pick(kids);
      pushBuzz(s, {
        kind: 'rival', author: k.p.name, tag: s.world.clubs[k.club].name + ' · 社媒', uid: k.uid, club: k.club,
        text: `看到${myClub.name}又大胆启用年轻球员了，真是羡慕……只要给我上场时间，我也能踢出名堂。`,
      });
    }
  } else if (rep.kind <= -2) {
    const strictTargets = rivals.filter(x => x.p && (x.p.preferences?.xObey ?? 0) <= -1);
    const disciplined = rivals.filter(x => x.p && (x.p.preferences?.xObey ?? 0) >= 1);
    if (strictTargets.length && rng() < 0.55) {
      const r = pick(strictTargets);
      pushBuzz(s, {
        kind: 'rival', author: r.p.name, tag: s.world.clubs[r.club].name + ' · 社媒', uid: r.uid, club: r.club,
        text: `听说${coachName}规矩特别严，动不动就加练立威？还好咱这儿氛围自在点。`,
      });
    } else if (disciplined.length) {
      const r = pick(disciplined);
      pushBuzz(s, {
        kind: 'rival', author: r.p.name, tag: s.world.clubs[r.club].name + ' · 社媒', uid: r.uid, club: r.club,
        text: `治军严明才是强队底色，挺欣赏${myClub.name}那边的纪律感。`,
      });
    }
  } else if (nextOppId != null) {
    const oppStars = s.world.clubs[nextOppId].shirts.map(uid => s.world.people[uid]).filter(Boolean).sort((a, b) => rating(b) - rating(a));
    const st = oppStars[0];
    if (st) {
      const bondWith = rel5(s, st.id, managerId);
      const line = bondWith >= 1
        ? `下轮碰${myClub.name}，跟${coachName}赛后好好聊聊——场上各凭本事，场下还是朋友！`
        : bondWith <= -1
          ? `下轮对${myClub.name}不用多说了，之前那些话我都记着，球场上见真章。`
          : `下轮对阵${myClub.name}，我们准备好了，看谁先敲开对方球门。`;
      pushBuzz(s, { kind: 'rival', author: st.name, tag: s.world.clubs[nextOppId].name + ' · 赛前发声', uid: st.id, club: nextOppId, text: line });
    }
  }

  // 3. Former player or own focus-star / squad post
  const formerScored = w.games.filter(g => g.result).flatMap(g =>
    [g.home, g.away].filter(cid => cid !== self).flatMap(cid =>
      (g.lineups?.[cid] || []).filter(([uid, goals]) => goals > 0 && isFormerPlayer(s, uid)).map(([uid, goals]) => ({ uid, club: cid, goals }))
    )
  );
  if (formerScored.length) {
    const fs = pick(formerScored), p = s.world.people[fs.uid];
    const rel = rel5(s, fs.uid, managerId);
    pushBuzz(s, {
      kind: 'former', author: p.name, tag: '旧部 · ' + s.world.clubs[fs.club].name, uid: fs.uid, club: fs.club,
      text: rel >= 0
        ? `今日破门 ${fs.goals} 球！永远感激当初在${myClub.name}${coachName}给的信任与历练。`
        : `今天进 ${fs.goals} 球！当初离开${myClub.name}，就是想用实力证明自己值得首发。`,
    });
  } else {
    const focusIds = Object.keys(s.focusTraining || {}).filter(uid => myClub.shirts.includes(uid));
    if (focusIds.length && rng() < 0.65) {
      const fid = pick(focusIds), fp = s.world.people[fid];
      pushBuzz(s, {
        kind: 'squad', author: fp.name, tag: myClub.name + ' · 重点培养', uid: fid, club: self,
        text: pick([
          '感谢俱乐部重点栽培！今天加练完最后一组射门和传球，争取下场再拿好表现。',
          '教练点拨的那几个站位细节太管用了，场上豁然开朗！',
          '压力越大越想证明自己，绝不辜负这份专项投入。',
        ]),
      });
    } else if (myGame) {
      const myScorer = (myGame.lineups?.[self] || []).find(([, g, a]) => g > 0 || a > 0);
      if (myScorer) {
        const sp = s.world.people[myScorer[0]];
        pushBuzz(s, {
          kind: 'squad', author: sp.name, tag: myClub.name + ' · 社媒', uid: sp.id, club: self,
          text: myScorer[1] > 0
            ? `感谢队友喂饼和看台呐喊，今天贡献 ${myScorer[1]} 球，继续拼下一轮！`
            : `今天送出 ${myScorer[2]} 次助攻，只要球队赢球谁进球都开心！`,
        });
      }
    }
  }
}

export function settleJianghuReputation(s, phase = 'mid') {
  const L = ensureJianghu(s);
  if (!L) return { up: [], down: [] };
  const self = s.club, managerId = s.world.managerId;
  const rep = L.rep;
  const nClubs = s.world.clubs.length || 10;
  const pts = new Array(nClubs).fill(0);
  for (const w of s.weeks) {
    if (w.kind !== 'league') continue;
    for (const g of w.games) {
      if (!g.result) continue;
      if (g.result.home > g.result.away) pts[g.home] += 3;
      else if (g.result.away > g.result.home) pts[g.away] += 3;
      else { pts[g.home]++; pts[g.away]++; }
    }
    if (w.otherDivs) {
      for (const list of Object.values(w.otherDivs)) {
        for (const g of list) {
          if (!g.result) continue;
          if (g.result.home > g.result.away) pts[g.home] += 3;
          else if (g.result.away > g.result.home) pts[g.away] += 3;
          else { pts[g.home]++; pts[g.away]++; }
        }
      }
    }
  }
  const rankMap = new Map();
  const divs = nClubs > 10 ? [0, 1, 2] : [0];
  for (const d of divs) {
    const cids = s.world.clubs.filter(t => (t.div ?? 0) === d).map(t => t.id);
    cids.sort((a, b) => pts[b] - pts[a] || a - b);
    cids.forEach((cid, idx) => rankMap.set(cid, idx + 1));
  }
  const rankOf = cid => rankMap.get(cid) || 5;
  const myRank = rankOf(self);
  const gameCut = phase === 'mid' ? 3 : 6;
  const scored = [];

  for (const t of s.world.clubs) {
    if (t.id === self) continue;
    const cRank = rankOf(t.id);
    for (const uid of t.shirts) {
      const p = s.world.people[uid], ct = s.world.contracts[uid];
      if (!p || !ct || years(s, p) >= 34) continue;
      const gPlayed = s.stats[uid]?.games || 0;
      const obey = p.preferences?.xObey ?? 0;
      let sc = 0, why = '';
      if (years(s, p) <= 22 && gPlayed <= gameCut) {
        if (rep.youth >= 2) { sc += 2; why = '仰慕你敢于重用新人'; }
        else if (rep.youth <= -2) { sc -= 1; why = '担心去你队里难获新人机会'; }
      }
      if (ct.until <= s.season || years(s, p) >= 30) {
        if (rep.trust >= 2) { sc += 2; why ||= '敬重你言出必行'; }
        else if (rep.kind >= 2) { sc += 1; why ||= '欣赏你重情护短'; }
        else if (rep.trust <= -2) { sc -= 2; why ||= '忌惮此前风评受挫与失约传闻'; }
      }
      if (obey >= 1 && rep.kind <= -2) { sc += 2; why ||= '欣赏你铁腕严明'; }
      if (obey <= -1 && rep.kind <= -2) { sc -= 2; why ||= '厌恶你的高压铁腕管理'; }
      if (obey <= -1 && rep.kind >= 3) { sc += 1; why ||= '觉得你宽厚包容好相处'; }
      if ((p.aim ?? 2) >= 3 && cRank >= 6 && myRank <= 3 && rep.bold >= 1) { sc += 2; why ||= '向往你进取争冠的球队氛围'; }
      if (sc !== 0) scored.push({ uid, club: t.id, name: p.name, sc, why, cur: rel5(s, uid, managerId) });
    }
  }

  const up = scored.filter(x => x.sc >= 2 && x.cur < 2).sort((a, b) => b.sc - a.sc || rating(s.world.people[b.uid]) - rating(s.world.people[a.uid])).slice(0, 5);
  const down = scored.filter(x => x.sc <= -2 && x.cur > -2).sort((a, b) => a.sc - b.sc || rating(s.world.people[b.uid]) - rating(s.world.people[a.uid])).slice(0, 3);

  for (const x of up) {
    link(s, x.uid, managerId, 20, (phase === 'mid' ? '半程媒体风评：' : '季末江湖风评：') + x.why);
  }
  for (const x of down) {
    link(s, x.uid, managerId, -20, (phase === 'mid' ? '半程媒体风评：' : '季末江湖风评：') + x.why);
  }

  const tags = repLabels(s).join(' / ');
  const lines = [`本阶段你的媒体风评关键词：【${tags}】。`];
  if (up.length) lines.push('对你心生好感（交情 +1，愿降薪来投）：' + up.map(x => `${x.name}（${s.world.clubs[x.club].name} · ${x.why}）`).join('、') + '。');
  if (down.length) lines.push('对你心存芥蒂（交情 -1）：' + down.map(x => `${x.name}（${s.world.clubs[x.club].name} · ${x.why}）`).join('、') + '。');
  if (!up.length && !down.length) lines.push('本阶段全联盟风评波澜不惊，多在事件与赛场表态可积累鲜明口碑。');

  const slSet = new Set(s.shortlist || []);
  const slHits = [...up, ...down].filter(x => slSet.has(x.uid));
  if (slHits.length) {
    const upNames = up.filter(x => slSet.has(x.uid)).map(x => x.name + '（交情 +1）');
    const downNames = down.filter(x => slSet.has(x.uid)).map(x => x.name + '（交情 -1）');
    lines.push('★ 引援目标动态：' + [...upNames, ...downNames].join('、') + '。');
  }

  const id = phase === 'mid' ? 'jianghu-mid' : 'jianghu-end';
  const title = phase === 'mid' ? '半程江湖风评 · 外队球员动向' : '季末江湖风评 · 全联盟口碑结算';
  note(s, id, title, lines.join(' '));
  pushBuzz(s, {
    kind: 'media', author: '足坛风向标', tag: phase === 'mid' ? '半程榜单' : '季末结算',
    text: up.length
      ? `【口碑结算】凭借「${tags}」，${up.slice(0, 2).map(x => x.name).join('、')}等 ${up.length} 名外队球员公开流露向往之意。`
      : `【口碑结算】本阶段主教练媒体风评定格为「${tags}」。`,
  });
  return { up, down };
}
