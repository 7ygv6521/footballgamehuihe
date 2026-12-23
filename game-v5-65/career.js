// src/game/competition/schedule.js
function createSeasonSchedule(clubs, random) {
  if (clubs.length !== 10 || new Set(clubs).size !== 10 || clubs.some((id) => id == null))
    throw new Error("\u4E00\u4E2A\u8D5B\u5B63\u9700\u8981\u5341\u652F\u4E0D\u540C\u7684\u7403\u961F");
  return { leagueRounds: leagueSchedule(clubs), cupOpening: cupOpeningDraw(clubs, random) };
}
function leagueSchedule(clubs) {
  let ring = [...clubs], firstLeg = [];
  for (let round = 0; round < clubs.length - 1; round++) {
    let fixtures = [];
    for (let i = 0; i < clubs.length / 2; i++) {
      let left = ring[i], right = ring[ring.length - 1 - i];
      fixtures.push(i === 0 && round % 2 ? [right, left] : [left, right]);
    }
    firstLeg.push(fixtures), ring.splice(1, 0, ring.pop());
  }
  return firstLeg.concat(firstLeg.map((round) => round.map(([home, away]) => [away, home])));
}
function cupOpeningDraw(clubs, random) {
  let draw = [...clubs];
  for (let i = draw.length - 1; i > 0; i--) {
    let j = Math.floor(random() * (i + 1));
    [draw[i], draw[j]] = [draw[j], draw[i]];
  }
  let byes = 2 ** Math.ceil(Math.log2(draw.length)) - draw.length, opening = [];
  for (let i = 0; i < byes; i++) opening.push([draw.pop(), null]);
  for (; draw.length; ) opening.push([draw.pop(), draw.pop()]);
  for (let i = opening.length - 1; i > 0; i--) {
    let j = Math.floor(random() * (i + 1));
    [opening[i], opening[j]] = [opening[j], opening[i]];
  }
  return opening;
}

// src/game/competition/season.js
var CLUBS = ["\u6D77\u6E2F\u57CE", "\u6C5F\u5357\u8054", "\u5C71\u57CE\u7ADE\u6280", "\u5317\u5DDD", "\u6EE8\u6D77\u84DD\u661F", "\u677E\u6797", "\u6CB3\u897F\u8054", "\u5357\u5CAD", "\u4E1C\u6E56\u57CE", "\u897F\u6E7E"], CUP = ["\u676F\u8D5B\u8D44\u683C\u8D5B", "\u676F\u8D5B\u516B\u5F3A", "\u676F\u8D5B\u534A\u51B3\u8D5B", "\u676F\u8D5B\u51B3\u8D5B"], STORE_KEY = "football-career-v1", defaultPlan = () => ({ formation: 0, starters: Array.from({ length: 11 }, (_, i) => i + 1), order: "attack", lane: "balanced" }), cupDates = /* @__PURE__ */ new Map([[2, 0], [6, 1], [12, 2], [18, 3]]);
function createSeason(club, random = Math.random, previous = null) {
  if (!Number.isInteger(club) || !CLUBS[club] || previous && (previous.club !== club || currentWeek(previous))) throw Error("\u6559\u7EC3\u4E0E\u7403\u961F\u7ED1\u5B9A");
  let draw = createSeasonSchedule(CLUBS.map((_, i) => i), random), weeks = [], make = (kind, round, pairs) => ({ kind, round, games: pairs.map(([home, away], i) => ({ id: kind + "-" + round + "-" + i, home, away, result: null })) });
  return draw.leagueRounds.forEach((pairs, i) => {
    weeks.push(make("league", i + 1, pairs)), cupDates.has(i + 1) && weeks.push(make("cup", cupDates.get(i + 1), i === 1 ? draw.cupOpening : []));
  }), {
    schema: 1,
    season: (previous?.season || 0) + 1,
    club,
    weeks,
    plan: previous?.plan || defaultPlan(),
    discipline: previous ? Object.fromEntries(Object.entries(previous.discipline).filter(([, v]) => v.ban > 0).map(([k, v]) => [k, { ban: v.ban, yellow: 0 }])) : {},
    history: previous ? [...previous.history, { season: previous.season, league: table(previous)[0].club, cup: cupWinner(previous) }] : []
  };
}
var label = (w) => w.kind === "cup" ? CUP[w.round] : "\u8054\u8D5B\u7B2C " + w.round + " \u8F6E", currentWeek = (s) => s.weeks.find((w) => !w.games.length || w.games.some((f) => f.away !== null && !f.result)), winner = (f) => f.away === null ? f.home : f.result.home === f.result.away ? f.result.penaltyWinner : f.result.home > f.result.away ? f.home : f.away, cupWinner = (s) => {
  let f = s.weeks.at(-1).games[0];
  return f?.result ? winner(f) : null;
};
function standingsRow(club) {
  return { club, played: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 };
}
function tally(row, scored, conceded) {
  row.played++, row.gf += scored, row.ga += conceded, scored > conceded ? (row.w++, row.pts += 3) : scored === conceded ? (row.d++, row.pts++) : row.l++;
}
function compareRecord(a, b) {
  return b.pts - a.pts || b.gf - b.ga - (a.gf - a.ga) || b.gf - a.gf;
}
function table(s) {
  let played = s.weeks.filter((w) => w.kind === "league").flatMap((w) => w.games.filter((f) => f.result)), rows = CLUBS.map((_, club) => standingsRow(club));
  for (let { home, away, result } of played)
    tally(rows[home], result.home, result.away), tally(rows[away], result.away, result.home);
  rows.sort(compareRecord);
  let ranked = [];
  for (let start = 0; start < rows.length; ) {
    let end = start + 1;
    for (; end < rows.length && compareRecord(rows[start], rows[end]) === 0; ) end++;
    let group = rows.slice(start, end);
    if (group.length > 1) {
      let peers = new Map(group.map((r) => [r.club, standingsRow(r.club)]));
      for (let { home, away, result } of played)
        !peers.has(home) || !peers.has(away) || (tally(peers.get(home), result.home, result.away), tally(peers.get(away), result.away, result.home));
      group.sort((a, b) => compareRecord(peers.get(a.club), peers.get(b.club)) || b.w - a.w || a.club - b.club);
    }
    ranked.push(...group), start = end;
  }
  return ranked;
}
var key = (kind, club, num) => [kind, club, num].join("/"), ban = (s, kind, club, num) => s.discipline[key(kind, club, num)]?.ban || 0, matchDay = (w) => w.kind === "league" ? (w.round - 1) * 7 : ([2, 6, 12, 18][w.round] - 1) * 7 + 3;
function availableEnergy(s, w, club, num) {
  let last = s.energy?.[club + "/" + num];
  return last ? Math.min(100, last.value + 7.5 * Math.max(0, matchDay(w) - last.day)) : 100;
}
function recordResult(s, id, result) {
  let w = currentWeek(s), f = w?.games.find((g) => g.id === id);
  if (!f || f.away === null || f.result) return !1;
  if (![result.home, result.away].every((n) => Number.isInteger(n) && n >= 0)) throw Error("\u6BD4\u5206\u65E0\u6548");
  if (w.kind === "cup" && result.home === result.away && ![f.home, f.away].includes(result.penaltyWinner)) throw Error("\u676F\u8D5B\u9700\u8981\u51B3\u51FA\u80DC\u8D1F");
  for (let club of [f.home, f.away]) {
    for (let num = 1; num <= 16; num++) {
      let d = s.discipline[key(w.kind, club, num)];
      d?.ban && d.ban--;
    }
    for (let [n, card] of Object.entries(result.cards?.[club] || {})) {
      let d = s.discipline[key(w.kind, club, n)] ??= { yellow: 0, ban: 0 };
      ["red", "secondYellow", "yellowAndRed"].includes(card) && d.ban++, (card === "yellow" || card === "yellowAndRed") && w.kind === "league" && ++d.yellow === 5 && (d.ban++, d.yellow = 0);
    }
  }
  let { energy, ...matchResult } = result;
  for (let club of [f.home, f.away])
    for (let [num, value] of Object.entries(energy?.[club] ?? {}))
      Number.isFinite(value) && ((s.energy ??= {})[club + "/" + num] = { day: matchDay(w), value: Math.max(0, Math.min(100, value)) });
  if (f.result = matchResult, w.kind === "cup" && w.round < 3 && w.games.every((g) => g.away === null || g.result)) {
    let next = s.weeks.find((n) => n.kind === "cup" && n.round === w.round + 1), entrants = w.games.map(winner);
    next.games = [];
    for (let i = 0; i < entrants.length; i += 2) next.games.push({ id: "cup-" + next.round + "-" + i / 2, home: entrants[i], away: entrants[i + 1], result: null });
  }
  return !0;
}

// src/game/competition/save.js
function read() {
  let raw = localStorage.getItem(STORE_KEY);
  return raw ? JSON.parse(raw) : null;
}
async function change(edit) {
  let update = () => {
    let s = edit(read());
    return s && localStorage.setItem(STORE_KEY, JSON.stringify(s)), s;
  };
  return navigator.locks ? navigator.locks.request(STORE_KEY, update) : update();
}

// src/game/data/player-entities.js
var OBEY_COACHABILITY = Object.freeze({ "-2": 0.15, "-1": 0.35, 0: 0.55, 1: 0.75, 2: 0.92 });
function entity({
  entityId,
  side,
  num,
  name,
  age,
  foot,
  primaryPos,
  secondaryPos,
  marketValueM,
  wageK,
  archetypeId,
  archetypeLabel,
  summary,
  attributes,
  preferences,
  habit,
  leading
}) {
  let xObey = Math.max(-2, Math.min(2, Math.round(preferences.xObey ?? 0))), coachability = OBEY_COACHABILITY[String(xObey)] ?? 0.55;
  return Object.freeze({
    entityId,
    side,
    num,
    name,
    age,
    foot,
    primaryPos,
    secondaryPos,
    marketValueM,
    wageK,
    archetypeId,
    archetypeLabel,
    summary,
    attributes: Object.freeze([...attributes]),
    preferences: Object.freeze({
      xBall: preferences.xBall ?? 0,
      xRisk: preferences.xRisk ?? 0,
      xFinish: preferences.xFinish ?? 0,
      xRun: preferences.xRun ?? 0,
      xDefense: preferences.xDefense ?? 0,
      xWidth: preferences.xWidth ?? 0,
      xObey,
      xTough: preferences.xTough ?? 0
    }),
    tendency: Object.freeze({ habit, leading, coachability })
  });
}
var HOME_ENTITIES = [
  entity({
    entityId: "H01",
    side: 0,
    num: 1,
    name: "\u6797\u5DDD",
    age: 27,
    foot: "\u53F3\u811A",
    primaryPos: "\u95E8\u5C06",
    secondaryPos: "\u2014",
    marketValueM: 24,
    wageK: 65,
    archetypeId: "shot_stopper_gk",
    archetypeLabel: "\u95E8\u7EBF\u7A33\u5B88\u795E\u9488",
    summary: "\u7CBE\u795E7\u7684\u4F20\u7EDF\u95E8\u5C06\uFF0C\u53D7\u538B\u7EDD\u4E0D\u73A9\u706B\u679C\u65AD\u89E3\u56F4\uFF0C\u4E22\u7403\u540E\u8F83\u80FD\u7A33\u4F4F\u5FC3\u6001\u3002",
    attributes: [5, 3, 8, 5, 6, 3, 1, 2, 7, 7, 3, 9],
    preferences: { xBall: -1, xRisk: -2, xFinish: 0, xRun: 0, xDefense: -1, xWidth: 0, xObey: 1, xTough: 0 },
    habit: "balanced",
    leading: "protect"
  }),
  entity({
    entityId: "H02",
    side: 0,
    num: 2,
    name: "\u5468\u542F",
    age: 23,
    foot: "\u5DE6\u811A",
    primaryPos: "\u5DE6\u540E\u536B",
    secondaryPos: "\u5DE6\u7FFC\u536B",
    marketValueM: 36,
    wageK: 85,
    archetypeId: "marauding_wingback",
    archetypeLabel: "\u72C2\u98D9\u5957\u8FB9\u7FFC\u536B",
    summary: "\u9177\u7231\u5957\u8FB9\u8D85\u8F66\u4F20\u4E2D\uFF1B\u7EAA\u5F8B\u504F\u81EA\u4E3B(\u22121)\u4E14\u7CBE\u795E4\uFF0C\u9006\u98CE\u6216\u8FDE\u7EED\u88AB\u65AD\u65F6\u5BB9\u6613\u5FC3\u6001\u6025\u8E81\u6389\u72B6\u6001\u3002",
    attributes: [9, 8, 8, 7, 6, 7, 4, 6, 6, 4, 4, 1],
    preferences: { xBall: 1, xRisk: 1, xFinish: -1, xRun: 2, xDefense: 1, xWidth: 2, xObey: -1, xTough: 0 },
    habit: "dribble",
    leading: "attack"
  }),
  entity({
    entityId: "H03",
    side: 0,
    num: 3,
    name: "\u79E6\u8FDC",
    age: 29,
    foot: "\u53F3\u811A",
    primaryPos: "\u4E2D\u536B",
    secondaryPos: "\u540E\u8170",
    marketValueM: 44,
    wageK: 110,
    archetypeId: "stopper_cb",
    archetypeLabel: "\u9632\u7A7A\u5B9A\u6D77\u94C1\u536B",
    summary: "\u94C1\u5F8B\u670D\u4ECE(+2)\u4E14\u7CBE\u795E8\u7684\u540E\u9632\u7EDF\u5E05\uFF0C\u9006\u5883\u4E2D\u503E\u5411\u7A33\u5B88\uFF0C\u6B7B\u5B88\u9632\u7EBF\u7EDD\u4E0D\u5192\u8FDB\u3002",
    attributes: [5, 3, 8, 5, 5, 3, 2, 9, 9, 8, 9, 1],
    preferences: { xBall: -2, xRisk: -2, xFinish: -2, xRun: -2, xDefense: -2, xWidth: 0, xObey: 2, xTough: 1 },
    habit: "pass",
    leading: "protect"
  }),
  entity({
    entityId: "H04",
    side: 0,
    num: 4,
    name: "\u8BB8\u9A81",
    age: 25,
    foot: "\u5DE6\u811A",
    primaryPos: "\u4E2D\u536B",
    secondaryPos: "\u5DE6\u540E\u536B",
    marketValueM: 38,
    wageK: 95,
    archetypeId: "ball_playing_cb",
    archetypeLabel: "\u5E26\u5200\u51FA\u7403\u4E2D\u536B",
    summary: "\u811A\u4E0B\u7EC6\u817B\u6562\u5E26\u7403\u5F15\u9632\u5E76\u9001\u7A7F\u900F\u76F4\u585E\uFF0C\u7EAA\u5F8B\u5E73\u8861(0)\uFF0C\u7CBE\u795E6\u5E38\u6001\u6297\u538B\u3002",
    attributes: [6, 7, 8, 8, 8, 6, 3, 8, 7, 6, 7, 1],
    preferences: { xBall: 1, xRisk: 2, xFinish: -1, xRun: 1, xDefense: 1, xWidth: 0, xObey: 0, xTough: 0 },
    habit: "dribble",
    leading: "spread"
  }),
  entity({
    entityId: "H05",
    side: 0,
    num: 5,
    name: "\u7F57\u91CE",
    age: 28,
    foot: "\u53F3\u811A",
    primaryPos: "\u53F3\u540E\u536B",
    secondaryPos: "\u4E2D\u536B",
    marketValueM: 30,
    wageK: 75,
    archetypeId: "stay_back_fb",
    archetypeLabel: "\u5185\u6536\u7A33\u5B88\u8FB9\u95F8",
    summary: "\u4E0E\u5468\u542F\u622A\u7136\u76F8\u53CD\u7684\u7A33\u5065\u6D3E\u8FB9\u536B\uFF0C\u670D\u4ECE\u6EE1\u6863(+2)\u3001\u7CBE\u795E7\uFF0C\u81EA\u89C9\u7559\u5B88\u5185\u6536\u4FDD\u62A4\u4E2D\u536B\u3002",
    attributes: [7, 5, 8, 7, 7, 5, 3, 8, 7, 7, 6, 1],
    preferences: { xBall: -1, xRisk: -2, xFinish: -2, xRun: -2, xDefense: -2, xWidth: -1, xObey: 2, xTough: 1 },
    habit: "pass",
    leading: "protect"
  }),
  entity({
    entityId: "H06",
    side: 0,
    num: 6,
    name: "\u6C88\u9A70",
    age: 27,
    foot: "\u53F3\u811A",
    primaryPos: "\u540E\u8170",
    secondaryPos: "\u4E2D\u536B",
    marketValueM: 46,
    wageK: 115,
    archetypeId: "destroyer_dm",
    archetypeLabel: "\u94C1\u8840\u626B\u8361\u517D\u8170",
    summary: "\u7CBE\u795E7\u7684\u9632\u5B88\u540E\u8170\uFF0C\u670D\u4ECE+2\u3001\u51F6\u72E0+2\uFF0C\u8D34\u8EAB\u7EDE\u6740\u6301\u7403\u4EBA\uFF0C\u65AD\u7403\u540E\u7ACB\u523B\u4EA4\u7ED9\u6838\u5FC3\u3002",
    attributes: [7, 4, 9, 7, 7, 4, 4, 9, 9, 7, 7, 1],
    preferences: { xBall: -2, xRisk: -1, xFinish: -2, xRun: -2, xDefense: 2, xWidth: -1, xObey: 2, xTough: 2 },
    habit: "pass",
    leading: "protect"
  }),
  entity({
    entityId: "H07",
    side: 0,
    num: 7,
    name: "\u987E\u822A",
    age: 28,
    foot: "\u53F3\u811A",
    primaryPos: "\u4E2D\u573A",
    secondaryPos: "\u540E\u8170",
    marketValueM: 60,
    wageK: 145,
    archetypeId: "deep_playmaker",
    archetypeLabel: "\u624B\u672F\u5200\u8282\u62CD\u5668",
    summary: "\u56DE\u64A4\u7403\u540E\u68B3\u7406\u7684\u5927\u8111\uFF0C\u4E00\u811A\u8F6C\u79FB\u76F4\u585E\uFF1B\u670D\u4ECE\u6EE1\u6863(+2)\u4E14\u7CBE\u795E9\uFF0C\u9006\u5883\u4E2D\u6700\u53EF\u9760\u7684\u5B9A\u76D8\u661F\u3002",
    attributes: [6, 5, 8, 9, 9, 7, 5, 6, 5, 9, 4, 1],
    preferences: { xBall: -2, xRisk: 1, xFinish: -2, xRun: -2, xDefense: -1, xWidth: -1, xObey: 2, xTough: -1 },
    habit: "pass",
    leading: "spread"
  }),
  entity({
    entityId: "H08",
    side: 0,
    num: 8,
    name: "\u9648\u6717",
    age: 24,
    foot: "\u53F3\u811A",
    primaryPos: "\u4E2D\u573A",
    secondaryPos: "\u524D\u8170",
    marketValueM: 42,
    wageK: 100,
    archetypeId: "box_to_box_cm",
    archetypeLabel: "\u540E\u6392\u91CD\u70AEB2B",
    summary: "\u4F53\u80FD\u5145\u6C9B\u7684\u5168\u80FD\u51B2\u51FB\u4E2D\u573A\uFF0C\u9177\u7231\u4ECE\u4E8C\u7EBF\u5927\u6B65\u524D\u63D2\u6740\u5165\u7981\u533A\u62A2\u70B9\u4E0E\u8FDC\u5C04\u3002",
    attributes: [8, 7, 9, 7, 7, 7, 7, 7, 7, 6, 6, 1],
    preferences: { xBall: 1, xRisk: 1, xFinish: 1, xRun: 2, xDefense: 1, xWidth: 0, xObey: 0, xTough: 1 },
    habit: "shoot",
    leading: "attack"
  }),
  entity({
    entityId: "H09",
    side: 0,
    num: 9,
    name: "\u97E9\u9510",
    age: 22,
    foot: "\u53F3\u811A",
    primaryPos: "\u5DE6\u8FB9\u950B",
    secondaryPos: "\u524D\u950B",
    marketValueM: 68,
    wageK: 160,
    archetypeId: "maverick_inside_fw",
    archetypeLabel: "\u5185\u5207\u7206\u5C04\u72EC\u72FC",
    summary: "\u5929\u8D4B\u70B8\u88C2\u4F46\u6781\u5EA6\u81EA\u4E3B(\u22122)\u4E14\u7CBE\u795E4\uFF01\u987A\u98CE\u65E0\u89E3\uFF0C\u4E00\u65E6\u843D\u540E\u6216\u8FDE\u8D25\u6613\u5FC3\u6001\u5D29\u76D8\u5BFC\u81F4\u5E26\u7403\u88AB\u65AD\u5C04\u98DE\uFF0C\u5374\u7167\u6837\u5934\u94C1\u72EC\u5E72\u3002",
    attributes: [9, 9, 7, 6, 8, 9, 8, 3, 5, 4, 3, 1],
    preferences: { xBall: 2, xRisk: 2, xFinish: 2, xRun: 1, xDefense: -1, xWidth: -2, xObey: -2, xTough: 0 },
    habit: "shoot",
    leading: "attack"
  }),
  entity({
    entityId: "H10",
    side: 0,
    num: 10,
    name: "\u9646\u950B",
    age: 26,
    foot: "\u53F3\u811A",
    primaryPos: "\u4E2D\u950B",
    secondaryPos: "\u524D\u950B",
    marketValueM: 64,
    wageK: 155,
    archetypeId: "poacher_st",
    archetypeLabel: "\u53CD\u8D8A\u4F4D\u7981\u533A\u730E\u72D0",
    summary: "\u6B7B\u538B\u8D8A\u4F4D\u7EBF\u51B2\u8EAB\u540E\u7684\u7EAF\u7CB9\u5C04\u624B\uFF0C\u7CBE\u795E8\u5927\u5FC3\u810F\uFF0C\u9006\u98CE\u5C40\u6293\u673A\u4F1A\u80FD\u529B\u4F9D\u7136\u51B7\u9177\u3002",
    attributes: [8, 6, 7, 6, 8, 7, 9, 3, 8, 8, 9, 1],
    preferences: { xBall: -1, xRisk: 1, xFinish: 2, xRun: 2, xDefense: 0, xWidth: -2, xObey: 1, xTough: 1 },
    habit: "shoot",
    leading: "attack"
  }),
  entity({
    entityId: "H11",
    side: 0,
    num: 11,
    name: "\u6C5F\u8D8A",
    age: 25,
    foot: "\u53F3\u811A",
    primaryPos: "\u53F3\u8FB9\u950B",
    secondaryPos: "\u53F3\u524D\u536B",
    marketValueM: 50,
    wageK: 120,
    archetypeId: "touchline_winger",
    archetypeLabel: "\u62B1\u8FB9\u4F20\u4E2D\u5FEB\u9A6C",
    summary: "\u4E0E\u97E9\u9510\u76F8\u53CD\u7684\u56E2\u961F\u578B\u8FB9\u950B\uFF1A\u62B1\u6B7B\u8FB9\u7EBF\u62C9\u5F00\u6781\u5BBD\uFF0C\u4E0B\u5E95\u8D85\u8F66\u540E\u65E0\u79C1\u4F20\u4E2D\u4E0E\u5012\u4E09\u89D2\u5582\u997C\u3002",
    attributes: [9, 8, 8, 8, 7, 8, 6, 5, 5, 7, 4, 1],
    preferences: { xBall: 1, xRisk: 1, xFinish: -2, xRun: 2, xDefense: 0, xWidth: 2, xObey: 1, xTough: -1 },
    habit: "pass",
    leading: "spread"
  }),
  entity({
    entityId: "H12",
    side: 0,
    num: 12,
    name: "\u7530\u4F51",
    age: 27,
    foot: "\u53CC\u811A",
    primaryPos: "\u66FF\u8865\u524D\u950B",
    secondaryPos: "\u524D\u8170",
    marketValueM: 39,
    wageK: 92,
    archetypeId: "false_nine_st",
    archetypeLabel: "\u56DE\u64A4\u652F\u70B9\u4F2A\u4E5D",
    summary: "\u7CBE\u795E8\u3001\u670D\u4ECE+1\u7684\u6218\u672F\u652F\u70B9\uFF0C\u4E3B\u52A8\u56DE\u64A4\u4E24\u7EBF\u95F4\u505A\u5899\u5206\u7403\uFF0C\u4E13\u95E8\u6FC0\u6D3B\u8FB9\u8DEF\u5185\u5207\u624B\u3002",
    attributes: [7, 6, 8, 8, 9, 7, 7, 5, 8, 8, 7, 1],
    preferences: { xBall: -1, xRisk: 1, xFinish: -2, xRun: -2, xDefense: 0, xWidth: -1, xObey: 1, xTough: 0 },
    habit: "pass",
    leading: "spread"
  }),
  entity({
    entityId: "H13",
    side: 0,
    num: 13,
    name: "\u65B9\u5C79",
    age: 24,
    foot: "\u5DE6\u811A",
    primaryPos: "\u66FF\u8865\u4E2D\u573A",
    secondaryPos: "\u524D\u8170",
    marketValueM: 37,
    wageK: 88,
    archetypeId: "maverick_trequartista",
    archetypeLabel: "\u53E4\u5178\u76F4\u585E\u6D6A\u5B50",
    summary: "\u811A\u6CD5\u5996\u5B7D\u4F46\u504F\u81EA\u4E3B(\u22121)\u3001\u7CBE\u795E4\u7684\u6280\u672F\u578B\u7403\u5458\uFF0C\u987A\u98CE\u9001\u795E\u4ED9\u76F4\u585E\uFF0C\u9006\u98CE\u6613\u4F4E\u8FF7\u5931\u8BEF\u3002",
    attributes: [6, 7, 7, 9, 9, 8, 6, 3, 4, 4, 3, 1],
    preferences: { xBall: 1, xRisk: 2, xFinish: -1, xRun: 1, xDefense: -2, xWidth: -1, xObey: -1, xTough: -2 },
    habit: "dribble",
    leading: "attack"
  }),
  entity({
    entityId: "H14",
    side: 0,
    num: 14,
    name: "\u9B4F\u661F",
    age: 24,
    foot: "\u5DE6\u811A",
    primaryPos: "\u66FF\u8865\u8FB9\u950B",
    secondaryPos: "\u5DE6\u524D\u536B",
    marketValueM: 32,
    wageK: 78,
    archetypeId: "disciplined_wide_workhorse",
    archetypeLabel: "\u94C1\u5F8B\u4F20\u4E2D\u5DE5\u5175",
    summary: "\u670D\u4ECE\u6EE1\u6863(+2)\u4E14\u7CBE\u795E7\u7684\u8FB9\u8DEF\u94C1\u519B\uFF01\u97E9\u9510\u5FC3\u6001\u5D29\u76D8\u6216\u9700\u8981\u575A\u51B3\u4F20\u4E2D\u65F6\u7684\u6700\u4F73\u6551\u706B\u66FF\u8865\u3002",
    attributes: [9, 8, 9, 8, 7, 7, 5, 7, 6, 7, 4, 1],
    preferences: { xBall: -1, xRisk: 0, xFinish: -2, xRun: 1, xDefense: 2, xWidth: 2, xObey: 2, xTough: 1 },
    habit: "pass",
    leading: "spread"
  }),
  entity({
    entityId: "H15",
    side: 0,
    num: 15,
    name: "\u6881\u6CE2",
    age: 31,
    foot: "\u5DE6\u811A",
    primaryPos: "\u66FF\u8865\u540E\u536B",
    secondaryPos: "\u5DE6\u540E\u536B/\u4E2D\u536B",
    marketValueM: 26,
    wageK: 68,
    archetypeId: "lockdown_defender",
    archetypeLabel: "\u9501\u6B7B\u9632\u7EBF\u94C1\u95F8",
    summary: "\u670D\u4ECE\u6EE1\u6863(+2)\u4E14\u7CBE\u795E9\u7684\u94C1\u8840\u8001\u81E3\uFF0C\u7EDD\u5883\u4ECE\u4E0D\u624B\u8F6F\uFF0C\u5B88\u80DC\u5C40\u66FF\u6362\u5468\u542F\u7684\u5B9A\u6D77\u795E\u9488\u3002",
    attributes: [6, 4, 9, 5, 6, 3, 2, 9, 9, 9, 9, 1],
    preferences: { xBall: -2, xRisk: -2, xFinish: -2, xRun: -2, xDefense: -2, xWidth: 0, xObey: 2, xTough: 2 },
    habit: "pass",
    leading: "protect"
  }),
  entity({
    entityId: "H16",
    side: 0,
    num: 16,
    name: "\u82CF\u7267",
    age: 23,
    foot: "\u5DE6\u811A",
    primaryPos: "\u66FF\u8865\u95E8\u5C06",
    secondaryPos: "\u2014",
    marketValueM: 20,
    wageK: 52,
    archetypeId: "sweeper_gk",
    archetypeLabel: "\u6E05\u9053\u592B\u51FA\u7403\u95E8\u5C06",
    summary: "\u811A\u4E0B\u4F20\u63A7\u7EC6\u817B\u7684\u5E74\u8F7B\u95E8\u5C06\uFF0C\u504F\u7231\u77ED\u4F20\u540E\u573A\u53D1\u52A8\u8FDB\u653B\uFF0C\u7CBE\u795E6\u3002",
    attributes: [6, 4, 8, 8, 8, 3, 1, 3, 6, 6, 3, 8],
    preferences: { xBall: -2, xRisk: 1, xFinish: 0, xRun: 0, xDefense: 0, xWidth: 0, xObey: 1, xTough: -1 },
    habit: "pass",
    leading: "spread"
  })
], AWAY_ENTITIES = [
  entity({
    entityId: "A01",
    side: 1,
    num: 1,
    name: "\u9A6C\u514B\u65AF",
    age: 29,
    foot: "\u53F3\u811A",
    primaryPos: "\u95E8\u5C06",
    secondaryPos: "\u2014",
    marketValueM: 26,
    wageK: 70,
    archetypeId: "sweeper_gk",
    archetypeLabel: "\u51B7\u9759\u51FA\u7403\u95E8\u795E",
    summary: "\u7CBE\u795E8\u7684\u5927\u573A\u9762\u95E8\u795E\uFF0C\u64C5\u957F\u5FEB\u901F\u5730\u9762\u5206\u7403\u4E14\u9006\u98CE\u6781\u7A33\u3002",
    attributes: [5, 3, 8, 7, 7, 3, 1, 2, 7, 8, 3, 9],
    preferences: { xBall: -2, xRisk: 0, xFinish: 0, xRun: 0, xDefense: -1, xWidth: 0, xObey: 1, xTough: 0 },
    habit: "pass",
    leading: "protect"
  }),
  entity({
    entityId: "A02",
    side: 1,
    num: 2,
    name: "\u91CC\u5965",
    age: 27,
    foot: "\u5DE6\u811A",
    primaryPos: "\u5DE6\u540E\u536B",
    secondaryPos: "\u4E2D\u536B",
    marketValueM: 31,
    wageK: 78,
    archetypeId: "stay_back_fb",
    archetypeLabel: "\u7A33\u5065\u7559\u5B88\u8FB9\u536B",
    summary: "\u7AD9\u4F4D\u4E25\u8C28\u4E0D\u8D2A\u52A9\u653B\u7684\u9632\u5B88\u578B\u5DE6\u540E\u536B\uFF0C\u670D\u4ECE+1\u3001\u7CBE\u795E7\u3002",
    attributes: [7, 5, 8, 7, 7, 5, 3, 8, 7, 7, 6, 1],
    preferences: { xBall: -1, xRisk: -2, xFinish: -2, xRun: -2, xDefense: -1, xWidth: 0, xObey: 1, xTough: 1 },
    habit: "pass",
    leading: "protect"
  }),
  entity({
    entityId: "A03",
    side: 1,
    num: 3,
    name: "\u5361\u5C14",
    age: 30,
    foot: "\u53F3\u811A",
    primaryPos: "\u4E2D\u536B",
    secondaryPos: "\u2014",
    marketValueM: 43,
    wageK: 108,
    archetypeId: "stopper_cb",
    archetypeLabel: "\u91CD\u88C5\u9632\u7A7A\u94C1\u5854",
    summary: "\u6B63\u9762\u62E6\u622A\u4E0E\u9AD8\u7A7A\u7EDF\u6CBB\u529B\u6781\u5F3A\u7684\u94C1\u536B\uFF0C\u670D\u4ECE+2\u3001\u51F6\u72E0+2\u3001\u7CBE\u795E7\u3002",
    attributes: [4, 3, 8, 5, 5, 3, 2, 9, 9, 7, 9, 1],
    preferences: { xBall: -2, xRisk: -2, xFinish: -2, xRun: -2, xDefense: -2, xWidth: 0, xObey: 2, xTough: 2 },
    habit: "pass",
    leading: "protect"
  }),
  entity({
    entityId: "A04",
    side: 1,
    num: 4,
    name: "\u8BFA\u4E9A",
    age: 24,
    foot: "\u53F3\u811A",
    primaryPos: "\u4E2D\u536B",
    secondaryPos: "\u540E\u8170",
    marketValueM: 37,
    wageK: 90,
    archetypeId: "ball_playing_cb",
    archetypeLabel: "\u4E0A\u62A2\u51FA\u7403\u4E2D\u536B",
    summary: "\u559C\u6B22\u63D0\u524D\u4E0A\u62A2\u65AD\u7403\u5E76\u76F4\u4F20\u627E\u524D\u8170\u7684\u4FB5\u7565\u578B\u4E2D\u536B\uFF0C\u7CBE\u795E6\u3002",
    attributes: [6, 6, 8, 8, 7, 5, 3, 8, 8, 6, 7, 1],
    preferences: { xBall: -1, xRisk: 1, xFinish: -1, xRun: 0, xDefense: 2, xWidth: 0, xObey: 0, xTough: 1 },
    habit: "pass",
    leading: "attack"
  }),
  entity({
    entityId: "A05",
    side: 1,
    num: 5,
    name: "\u4F0A\u4E07",
    age: 25,
    foot: "\u53F3\u811A",
    primaryPos: "\u53F3\u540E\u536B",
    secondaryPos: "\u53F3\u7FFC\u536B",
    marketValueM: 35,
    wageK: 86,
    archetypeId: "marauding_wingback",
    archetypeLabel: "\u63D2\u4E0A\u52A9\u653B\u98DE\u7FFC",
    summary: "\u70ED\u8877\u6CBF\u53F3\u8DEF\u5957\u8FB9\u63D2\u4E0A\u4F20\u4E2D\u7684\u8FDB\u653B\u578B\u8FB9\u536B\uFF0C\u504F\u81EA\u4E3B(\u22121)\u3001\u7CBE\u795E4\u6613\u53D7\u632B\u3002",
    attributes: [8, 7, 9, 7, 6, 7, 4, 6, 7, 4, 5, 1],
    preferences: { xBall: 1, xRisk: 1, xFinish: -1, xRun: 2, xDefense: 1, xWidth: 2, xObey: -1, xTough: 0 },
    habit: "dribble",
    leading: "spread"
  }),
  entity({
    entityId: "A06",
    side: 1,
    num: 6,
    name: "\u4FDD\u7F57",
    age: 28,
    foot: "\u53F3\u811A",
    primaryPos: "\u540E\u8170",
    secondaryPos: "\u4E2D\u573A",
    marketValueM: 47,
    wageK: 118,
    archetypeId: "anchor_dm",
    archetypeLabel: "\u62D6\u540E\u5C4F\u969C\u94C1\u8170",
    summary: "\u5361\u4F20\u7403\u7EBF\u8DEF\u6781\u5176\u8001\u8FA3\u7684\u62D6\u540E\u5355\u540E\u8170\uFF0C\u670D\u4ECE+2\u3001\u7CBE\u795E9\u3002",
    attributes: [6, 4, 9, 8, 8, 5, 4, 8, 8, 9, 7, 1],
    preferences: { xBall: -2, xRisk: -1, xFinish: -2, xRun: -2, xDefense: -1, xWidth: -1, xObey: 2, xTough: 1 },
    habit: "pass",
    leading: "protect"
  }),
  entity({
    entityId: "A07",
    side: 1,
    num: 7,
    name: "\u83B1\u6602",
    age: 27,
    foot: "\u5DE6\u811A",
    primaryPos: "\u4E2D\u573A",
    secondaryPos: "\u524D\u8170",
    marketValueM: 56,
    wageK: 140,
    archetypeId: "deep_playmaker",
    archetypeLabel: "\u63A7\u573A\u7EC4\u7EC7\u5927\u5E08",
    summary: "\u5BF9\u624B\u7684\u4E2D\u573A\u53D1\u724C\u5668\uFF0C\u504F\u7231\u77ED\u4F20\u6E17\u900F\u4E0E\u808B\u90E8\u76F4\u585E\uFF0C\u670D\u4ECE+2\u3001\u7CBE\u795E8\u3002",
    attributes: [6, 6, 8, 9, 9, 7, 5, 6, 5, 8, 4, 1],
    preferences: { xBall: -2, xRisk: 1, xFinish: -2, xRun: -1, xDefense: 0, xWidth: -1, xObey: 2, xTough: -1 },
    habit: "pass",
    leading: "attack"
  }),
  entity({
    entityId: "A08",
    side: 1,
    num: 8,
    name: "\u4E39\u5C3C\u5C14",
    age: 25,
    foot: "\u53F3\u811A",
    primaryPos: "\u4E2D\u573A",
    secondaryPos: "\u53F3\u524D\u536B",
    marketValueM: 41,
    wageK: 98,
    archetypeId: "box_to_box_cm",
    archetypeLabel: "\u5168\u80FD\u7EDE\u6740B2B",
    summary: "\u5927\u8303\u56F4\u5954\u8DD1\u903C\u62A2\u5E76\u79EF\u6781\u524D\u63D2\u7981\u533A\u7684\u6D3B\u529B\u578B\u4E2D\u573A\uFF0C\u7CBE\u795E7\u3002",
    attributes: [8, 7, 9, 7, 7, 7, 7, 7, 7, 7, 5, 1],
    preferences: { xBall: 0, xRisk: 1, xFinish: 1, xRun: 2, xDefense: 2, xWidth: 0, xObey: 1, xTough: 1 },
    habit: "balanced",
    leading: "attack"
  }),
  entity({
    entityId: "A09",
    side: 1,
    num: 9,
    name: "\u57C3\u91CC\u514B",
    age: 24,
    foot: "\u5DE6\u811A",
    primaryPos: "\u5DE6\u8FB9\u950B",
    secondaryPos: "\u5DE6\u524D\u536B",
    marketValueM: 49,
    wageK: 120,
    archetypeId: "touchline_winger",
    archetypeLabel: "\u62B1\u8FB9\u7206\u7834\u98DE\u7FFC",
    summary: "\u6CBF\u5DE6\u8DEF\u5E95\u7EBF\u9AD8\u901F\u7A81\u7834\u4F20\u4E2D\u7684\u7EAF\u6B63\u8FB9\u950B\uFF0C\u4E13\u95E8\u5582\u517B\u7981\u533A\u9AD8\u4E2D\u950B\u3002",
    attributes: [9, 8, 8, 8, 7, 8, 6, 4, 5, 7, 4, 1],
    preferences: { xBall: 1, xRisk: 1, xFinish: -2, xRun: 2, xDefense: 0, xWidth: 2, xObey: 1, xTough: 0 },
    habit: "pass",
    leading: "spread"
  }),
  entity({
    entityId: "A10",
    side: 1,
    num: 10,
    name: "\u963F\u4F26",
    age: 28,
    foot: "\u53F3\u811A",
    primaryPos: "\u4E2D\u950B",
    secondaryPos: "\u2014",
    marketValueM: 61,
    wageK: 150,
    archetypeId: "target_poacher_st",
    archetypeLabel: "\u91CD\u9524\u652F\u70B9\u4E2D\u950B",
    summary: "\u5934\u7403\u4E0E\u5C04\u672F\u4FF1\u4F73\u7684\u7981\u533A\u9738\u4E3B\uFF0C\u7CBE\u795E7\u6297\u538B\u7A33\u5B9A\uFF0C\u95E8\u524D\u62A2\u70B9\u81F4\u547D\u3002",
    attributes: [7, 5, 7, 7, 8, 6, 9, 3, 9, 7, 9, 1],
    preferences: { xBall: -1, xRisk: 0, xFinish: 2, xRun: 1, xDefense: 0, xWidth: -2, xObey: 1, xTough: 1 },
    habit: "shoot",
    leading: "attack"
  }),
  entity({
    entityId: "A11",
    side: 1,
    num: 11,
    name: "\u5965\u65AF\u5361",
    age: 22,
    foot: "\u5DE6\u811A",
    primaryPos: "\u53F3\u8FB9\u950B",
    secondaryPos: "\u524D\u950B",
    marketValueM: 63,
    wageK: 152,
    archetypeId: "maverick_inside_fw",
    archetypeLabel: "\u9006\u8DB3\u5185\u5207\u91CD\u70AE",
    summary: "\u5BF9\u624B\u5934\u53F7\u523A\u5934(\u81EA\u4E3B\u22122)\u4E14\u7CBE\u795E4\uFF0C\u53F3\u8DEF\u5DE6\u811A\u6B7B\u6D3B\u5185\u5207\u515C\u5C04\uFF0C\u843D\u540E\u65F6\u6781\u6613\u5FC3\u6001\u5931\u8861\u6389\u72B6\u6001\u3002",
    attributes: [8, 9, 7, 6, 8, 9, 8, 3, 5, 4, 4, 1],
    preferences: { xBall: 2, xRisk: 2, xFinish: 2, xRun: 1, xDefense: -1, xWidth: -2, xObey: -2, xTough: 0 },
    habit: "shoot",
    leading: "attack"
  }),
  entity({
    entityId: "A12",
    side: 1,
    num: 12,
    name: "\u5362\u5361",
    age: 23,
    foot: "\u53F3\u811A",
    primaryPos: "\u66FF\u8865\u524D\u950B",
    secondaryPos: "\u8FB9\u950B",
    marketValueM: 38,
    wageK: 90,
    archetypeId: "poacher_st",
    archetypeLabel: "\u53CD\u51FB\u95EA\u7535\u5FEB\u9A6C",
    summary: "\u4E13\u6293\u9632\u7EBF\u8EAB\u540E\u7A7A\u5F53\u7684\u901F\u5EA6\u578B\u66FF\u8865\u6740\u624B\uFF0C\u7CBE\u795E6\u3002",
    attributes: [9, 8, 8, 6, 7, 7, 8, 3, 6, 6, 6, 1],
    preferences: { xBall: 1, xRisk: 1, xFinish: 2, xRun: 2, xDefense: 0, xWidth: 0, xObey: 0, xTough: 0 },
    habit: "shoot",
    leading: "attack"
  }),
  entity({
    entityId: "A13",
    side: 1,
    num: 13,
    name: "\u897F\u8499",
    age: 29,
    foot: "\u53F3\u811A",
    primaryPos: "\u66FF\u8865\u4E2D\u573A",
    secondaryPos: "\u540E\u8170",
    marketValueM: 33,
    wageK: 80,
    archetypeId: "deep_playmaker",
    archetypeLabel: "\u7A33\u5065\u63A7\u5C40\u4E2D\u573A",
    summary: "\u670D\u4ECE+2\u3001\u7CBE\u795E7\u7684\u63A7\u7403\u578B\u66FF\u8865\u4E2D\u573A\uFF0C\u64C5\u957F\u6162\u8282\u594F\u77ED\u4F20\u7A33\u4F4F\u9006\u5883\u3002",
    attributes: [6, 5, 8, 9, 8, 6, 5, 7, 6, 7, 5, 1],
    preferences: { xBall: -2, xRisk: -1, xFinish: -2, xRun: -2, xDefense: -1, xWidth: 0, xObey: 2, xTough: 0 },
    habit: "pass",
    leading: "protect"
  }),
  entity({
    entityId: "A14",
    side: 1,
    num: 14,
    name: "\u5C3C\u514B",
    age: 21,
    foot: "\u53F3\u811A",
    primaryPos: "\u66FF\u8865\u8FB9\u950B",
    secondaryPos: "\u53F3\u8FB9\u950B",
    marketValueM: 34,
    wageK: 82,
    archetypeId: "maverick_dribbler",
    archetypeLabel: "\u5355\u6311\u7A81\u7834\u5996\u661F",
    summary: "\u6781\u5EA6\u81EA\u4E3B(\u22122)\u4E14\u7CBE\u795E3\u7684\u5E74\u8F7B\u8FB9\u8DEF\u5947\u5175\uFF0C\u987A\u98CE\u8FC7\u4EBA\u5982\u9EBB\uFF0C\u53D7\u632B\u6781\u6613\u5D29\u76D8\u3002",
    attributes: [9, 9, 7, 5, 7, 9, 6, 3, 4, 3, 3, 1],
    preferences: { xBall: 2, xRisk: 2, xFinish: 1, xRun: 2, xDefense: -2, xWidth: 1, xObey: -2, xTough: -1 },
    habit: "dribble",
    leading: "attack"
  }),
  entity({
    entityId: "A15",
    side: 1,
    num: 15,
    name: "\u7EF4\u514B\u6258",
    age: 30,
    foot: "\u53F3\u811A",
    primaryPos: "\u66FF\u8865\u540E\u536B",
    secondaryPos: "\u4E2D\u536B",
    marketValueM: 25,
    wageK: 65,
    archetypeId: "stopper_cb",
    archetypeLabel: "\u94C1\u8840\u9632\u7EBF\u8001\u81E3",
    summary: "\u670D\u4ECE+2\u3001\u51F6\u72E0+2\u3001\u7CBE\u795E8\u7684\u66FF\u8865\u91CD\u578B\u540E\u536B\uFF0C\u4E13\u804C\u5C01\u5835\u4E0E\u89E3\u56F4\u3002",
    attributes: [5, 4, 9, 5, 6, 3, 2, 9, 9, 8, 9, 1],
    preferences: { xBall: -2, xRisk: -2, xFinish: -2, xRun: -2, xDefense: -2, xWidth: 0, xObey: 2, xTough: 2 },
    habit: "pass",
    leading: "protect"
  }),
  entity({
    entityId: "A16",
    side: 1,
    num: 16,
    name: "\u4E9A\u5386\u514B\u65AF",
    age: 26,
    foot: "\u53F3\u811A",
    primaryPos: "\u66FF\u8865\u95E8\u5C06",
    secondaryPos: "\u2014",
    marketValueM: 19,
    wageK: 50,
    archetypeId: "shot_stopper_gk",
    archetypeLabel: "\u7A33\u5065\u66FF\u8865\u95E8\u5C06",
    summary: "\u53D1\u6325\u7A33\u5B9A\u7684\u4F20\u7EDF\u95E8\u7EBF\u5B88\u95E8\u5458\uFF0C\u7CBE\u795E6\u3002",
    attributes: [6, 3, 8, 5, 6, 2, 1, 2, 7, 6, 3, 8],
    preferences: { xBall: -1, xRisk: -2, xFinish: 0, xRun: 0, xDefense: -1, xWidth: 0, xObey: 1, xTough: 0 },
    habit: "balanced",
    leading: "protect"
  })
], PLAYER_ENTITIES = Object.freeze([
  Object.freeze(HOME_ENTITIES),
  Object.freeze(AWAY_ENTITIES)
]);
var OBEY_BADGES = Object.freeze({
  2: Object.freeze({ level: "high", short: "\u670D\u4ECE+2\u2605", label: "\u7EAA\u5F8B +2\uFF08\u94C1\u5F8B\u670D\u4ECE\uFF09", detail: "92%\u6982\u7387\u542C\u4ECE\u5168\u961F\u6218\u672F\u5E76\u538B\u5236\u4E2A\u4EBA\u4E60\u60EF" }),
  1: Object.freeze({ level: "high", short: "\u670D\u4ECE+1", label: "\u7EAA\u5F8B +1\uFF08\u504F\u670D\u4ECE\uFF09", detail: "75%\u6982\u7387\u542C\u4ECE\u5168\u961F\u6218\u672F\u5B89\u6392" }),
  0: Object.freeze({ level: "mid", short: "\u7EAA\u5F8B0", label: "\u7EAA\u5F8B 0\uFF08\u5E73\u8861\uFF09", detail: "55%\u6982\u7387\u54CD\u5E94\u5168\u961F\u6218\u672F\uFF0C\u517C\u987E\u81EA\u8EAB\u7403\u98CE" }),
  "-1": Object.freeze({ level: "low", short: "\u81EA\u4E3B-1", label: "\u7EAA\u5F8B \u22121\uFF08\u504F\u81EA\u4E3B\uFF09", detail: "\u4EC535%\u6982\u7387\u542C\u4EE4\uFF0C\u591A\u6570\u56DE\u5408\u6309\u4E2A\u4EBA\u504F\u597D\u8E22" }),
  "-2": Object.freeze({ level: "low", short: "\u523A\u5934-2\u26A0", label: "\u7EAA\u5F8B \u22122\uFF08\u6211\u884C\u6211\u7D20\uFF09", detail: "\u4EC515%\u6982\u7387\u542C\u4EE4\uFF0C\u6781\u5C11\u7406\u4F1A\u5168\u961F\u6218\u672F\u6307\u4EE4" })
});
var AXIS_PHRASES = Object.freeze({
  xWidth: { neg: "\u5185\u6536\u808B\u90E8", pos: "\u62B1\u7D27\u8FB9\u7EBF" },
  xRun: { neg: "\u56DE\u64A4/\u7559\u5B88", pos: "\u524D\u63D2\u51B2\u523A" },
  xBall: { neg: "\u4E00\u811A\u51FA\u7403", pos: "\u7C98\u7403\u76D8\u5E26" },
  xFinish: { neg: "\u65E0\u79C1\u505A\u7403", pos: "\u679C\u65AD\u653B\u95E8" },
  xDefense: { neg: "\u843D\u4F4D\u4FDD\u62A4", pos: "\u8D34\u8EAB\u903C\u62A2" },
  xRisk: { neg: "\u7A33\u59A5\u5B89\u5168", pos: "\u5192\u9669\u7A7F\u900F" },
  xTough: { neg: "\u8C28\u614E\u7AD9\u62A2", pos: "\u51F6\u72E0\u653E\u94F2" }
});

// src/game/config/pitch.default.js
var PITCH = Object.freeze({ columns: 21, rows: 13, width: 116.052631578947, height: 80.3636363636364 }), PITCH_COLS = PITCH.columns, PITCH_ROWS = PITCH.rows, PITCH_CW = PITCH.width / PITCH_COLS, PITCH_CH = PITCH.height / PITCH_ROWS;

// src/game/fitness.js
var full = Object.freeze({ speed: 1, high: 1, attack: 1, defence: 1 });

// src/game/config/execution-dice.default.js
var EXECUTION_DICE = Object.freeze({ version: "v4.56-single-execution-dice", scale: 10, fatigueEnabled: !1 }), EXECUTION_WEIGHTS = Object.freeze({ pass: { passing: 0.8, control: 0.2 }, keeperIntercept: { goalkeeping: 0.8, control: 0.2 }, shot: { shooting: 0.8, control: 0.2 }, headerShot: { heading: 0.8, strength: 0.2 }, block: { pressing: 0.8, awareness: 0.2 }, keeper: { goalkeeping: 0.8, control: 0.2 }, intercept: { pressing: 0.8, awareness: 0.2 }, dribble: { dribbling: 0.8, control: 0.2 }, tackle: { pressing: 0.8, strength: 0.1, awareness: 0.1 } }), EXECUTION_BALANCE = Object.freeze({ groundAccuracy: 3, longAccuracy: 5, passContest: 1.15, adjacentBlock: 0.55, keeper: 1.1 }), CALIBRATION = Object.freeze({ pass: { base: 2.5, freeMetres: 10, perMetre: 0.35, pressure: 8, loft: 2.5, insideBase: 0.08, insideShare: 0.85, missBase: 0.15, missRange: 10 }, block: { sameCell: 1, adjacent: 0.55 }, reference: 50 });

// src/game/config/movement-profile.default.js
var MOVEMENT_PROFILE = Object.freeze({ version: "v449-pace", bonusSteps: 1, maxSteps: 4, lowTier: "2\u20133\u683C", highTier: "3\u20134\u683C" });

// src/game/data/player-data.js
var data = {
  version: "v553-entities-1",
  entities: PLAYER_ENTITIES,
  initialFormation: [[0, 4], [2, 1], [2, 3], [2, 5], [2, 7], [5, 4], [6, 2], [6, 6], [9, 1], [10, 4], [9, 7]],
  initialRoles: ["\u95E8\u5C06", "\u5DE6\u540E\u536B", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u53F3\u540E\u536B", "\u540E\u8170", "\u5DE6\u4E2D\u573A", "\u53F3\u4E2D\u573A", "\u5DE6\u8FB9\u950B", "\u4E2D\u950B", "\u53F3\u8FB9\u950B"],
  // Fictional names identify people independently of their shirt number and assigned role.
  names: PLAYER_ENTITIES.map((team) => team.map((e) => e.name)),
  legacyBenchProfiles: [
    [89, 72, 75, 80, 50, 10],
    [85, 82, 77, 56, 72, 10],
    [84, 74, 85, 66, 56, 10],
    [82, 66, 66, 36, 79, 10],
    [86, 56, 56, 34, 45, 82]
  ],
  benchRoles: ["\u66FF\u8865\u524D\u950B", "\u66FF\u8865\u4E2D\u573A", "\u66FF\u8865\u8FB9\u950B", "\u66FF\u8865\u540E\u536B", "\u66FF\u8865\u95E8\u5C06"],
  benchTendencies: PLAYER_ENTITIES[0].slice(11).map((e) => ({ ...e.tendency })),
  legacySkillProfiles: [
    [86, 58, 60, 38, 48, 86],
    [78, 64, 65, 35, 72, 12],
    [76, 60, 64, 34, 80, 10],
    [77, 62, 66, 36, 78, 10],
    [79, 65, 63, 38, 71, 12],
    [82, 78, 74, 50, 77, 12],
    [78, 78, 76, 58, 69, 10],
    [79, 73, 74, 62, 71, 10],
    [77, 69, 79, 78, 50, 10],
    [75, 72, 81, 84, 45, 10],
    [76, 71, 78, 79, 48, 10]
  ],
  tendencies: PLAYER_ENTITIES[0].slice(0, 11).map((e) => ({ ...e.tendency })),
  formations: [
    {
      name: "4-3-3",
      cells: [[0, 4], [2, 1], [2, 3], [2, 5], [2, 7], [5, 4], [6, 2], [6, 6], [9, 1], [10, 4], [9, 7]],
      roles: ["\u95E8\u5C06", "\u5DE6\u540E\u536B", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u53F3\u540E\u536B", "\u540E\u8170", "\u5DE6\u4E2D\u573A", "\u53F3\u4E2D\u573A", "\u5DE6\u8FB9\u950B", "\u4E2D\u950B", "\u53F3\u8FB9\u950B"]
    },
    {
      name: "4-4-2",
      cells: [[0, 4], [2, 1], [2, 3], [2, 5], [2, 7], [5, 2], [5, 4], [5, 6], [6, 4], [9, 3], [9, 5]],
      roles: ["\u95E8\u5C06", "\u5DE6\u540E\u536B", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u53F3\u540E\u536B", "\u5DE6\u524D\u536B", "\u4E2D\u573AA", "\u4E2D\u573AB", "\u53F3\u524D\u536B", "\u524D\u950BA", "\u524D\u950BB"]
    },
    {
      name: "3-5-2",
      cells: [[0, 4], [2, 2], [2, 4], [2, 6], [5, 1], [5, 3], [5, 5], [5, 7], [7, 4], [9, 3], [9, 5]],
      roles: ["\u95E8\u5C06", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u4E2D\u536BC", "\u5DE6\u7FFC\u536B", "\u4E2D\u573AA", "\u4E2D\u573AB", "\u53F3\u7FFC\u536B", "\u524D\u8170", "\u524D\u950BA", "\u524D\u950BB"]
    },
    {
      name: "4-2-3-1",
      cells: [[0, 4], [2, 1], [2, 3], [2, 5], [2, 7], [4, 3], [4, 5], [7, 2], [7, 4], [7, 6], [10, 4]],
      roles: ["\u95E8\u5C06", "\u5DE6\u540E\u536B", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u53F3\u540E\u536B", "\u540E\u8170A", "\u540E\u8170B", "\u5DE6\u653B\u51FB\u4E2D\u573A", "\u524D\u8170", "\u53F3\u653B\u51FB\u4E2D\u573A", "\u4E2D\u950B"]
    },
    {
      name: "4-1-4-1",
      cells: [[0, 4], [2, 1], [2, 3], [2, 5], [2, 7], [4, 4], [6, 1], [6, 3], [6, 5], [6, 7], [10, 4]],
      roles: ["\u95E8\u5C06", "\u5DE6\u540E\u536B", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u53F3\u540E\u536B", "\u540E\u8170", "\u5DE6\u524D\u536B", "\u4E2D\u573AA", "\u4E2D\u573AB", "\u53F3\u524D\u536B", "\u4E2D\u950B"]
    },
    {
      name: "5-4-1",
      cells: [[0, 4], [2, 0], [2, 2], [2, 4], [2, 6], [2, 8], [5, 1], [5, 3], [5, 5], [5, 7], [10, 4]],
      roles: ["\u95E8\u5C06", "\u5DE6\u540E\u536B", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u4E2D\u536BC", "\u53F3\u540E\u536B", "\u5DE6\u524D\u536B", "\u4E2D\u573AA", "\u4E2D\u573AB", "\u53F3\u524D\u536B", "\u4E2D\u950B"]
    },
    {
      name: "4-2-2-2",
      cells: [[0, 4], [2, 1], [2, 3], [2, 5], [2, 7], [4, 3], [4, 5], [7, 2], [7, 6], [10, 3], [10, 5]],
      roles: ["\u95E8\u5C06", "\u5DE6\u540E\u536B", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u53F3\u540E\u536B", "\u540E\u8170A", "\u540E\u8170B", "\u5DE6\u524D\u536B", "\u53F3\u524D\u536B", "\u524D\u950BA", "\u524D\u950BB"]
    },
    {
      name: "3-4-3",
      cells: [[0, 4], [2, 2], [2, 4], [2, 6], [5, 1], [5, 3], [5, 5], [5, 7], [9, 1], [10, 4], [9, 7]],
      roles: ["\u95E8\u5C06", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u4E2D\u536BC", "\u5DE6\u524D\u536B", "\u4E2D\u573AA", "\u4E2D\u573AB", "\u53F3\u524D\u536B", "\u5DE6\u8FB9\u950B", "\u4E2D\u950B", "\u53F3\u8FB9\u950B"]
    },
    {
      name: "3-4-2-1",
      cells: [[0, 4], [2, 2], [2, 4], [2, 6], [5, 1], [5, 3], [5, 5], [5, 7], [8, 2], [8, 6], [10, 4]],
      roles: ["\u95E8\u5C06", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u4E2D\u536BC", "\u5DE6\u524D\u536B", "\u4E2D\u573AA", "\u4E2D\u573AB", "\u53F3\u524D\u536B", "\u5DE6\u653B\u51FB\u4E2D\u573A", "\u53F3\u653B\u51FB\u4E2D\u573A", "\u4E2D\u950B"]
    },
    {
      name: "5-3-2",
      cells: [[0, 4], [2, 0], [2, 2], [2, 4], [2, 6], [2, 8], [5, 2], [5, 4], [5, 6], [9, 3], [9, 5]],
      roles: ["\u95E8\u5C06", "\u5DE6\u540E\u536B", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u4E2D\u536BC", "\u53F3\u540E\u536B", "\u5DE6\u4E2D\u573A", "\u4E2D\u573A", "\u53F3\u4E2D\u573A", "\u524D\u950BA", "\u524D\u950BB"]
    }
  ],
  attributes: PLAYER_ENTITIES[0].map((e) => [...e.attributes])
};
function freeze(value) {
  if (value && typeof value == "object") {
    for (let child of Object.values(value)) freeze(child);
    Object.freeze(value);
  }
  return value;
}
function validatePlayerData(d) {
  let errors = [], rating = (v, min, max) => Number.isFinite(v) && Number.isInteger(v) && v >= min && v <= max;
  if (!d || typeof d != "object") return { valid: !1, errors: ["\u7403\u5458\u6570\u636E\u5FC5\u987B\u662F\u5BF9\u8C61"] };
  for (let [field, width, min, max] of [["attributes", 12, 1, 10], ["legacySkillProfiles", 6, 1, 100], ["legacyBenchProfiles", 6, 1, 100]]) (!Array.isArray(d[field]) || !d[field].length || d[field].some((row) => !Array.isArray(row) || row.length !== width || row.some((v) => !rating(v, min, max)))) && errors.push(field + ": \u80FD\u529B\u6A21\u677F\u7684\u957F\u5EA6\u6216\u8BC4\u5206\u65E0\u6548");
  for (let field of ["tendencies", "benchTendencies"]) (!Array.isArray(d[field]) || d[field].some((t) => !["balanced", "pass", "shoot", "dribble"].includes(t?.habit) || !["attack", "protect", "spread"].includes(t?.leading) || !Number.isFinite(t?.coachability) || t.coachability < 0 || t.coachability > 1)) && errors.push(field + ": \u504F\u597D\u6216\u670D\u4ECE\u6BD4\u4F8B\u65E0\u6548");
  let formation = (cells, roles) => Array.isArray(cells) && Array.isArray(roles) && cells.length === 11 && roles.length === 11 && roles.every((x) => typeof x == "string" && x.length > 0) && cells.every((c) => Array.isArray(c) && c.length === 2 && rating(c[0], 0, 14) && rating(c[1], 0, 8)) && new Set(cells.map((c) => c.join(","))).size === 11;
  return formation(d.initialFormation, d.initialRoles) || errors.push("\u521D\u59CB\u9635\u5BB9\u987B\u4E3A11\u4E2A\u5408\u6CD5\u4E14\u4E0D\u91CD\u53E0\u7684\u683C\u5B50"), (!Array.isArray(d.formations) || d.formations.length !== 10 || d.formations.some((f) => {
    if (typeof f.name != "string" || !formation(f.cells, f.roles)) return !0;
    let counts = f.name.split("-").map(Number), actual = [0, 0, 0];
    for (let role of f.roles.slice(1)) actual[role.includes("\u950B") ? 2 : /后卫|中卫/.test(role) ? 0 : 1]++;
    return counts.length < 3 || counts.length > 4 || counts[0] !== actual[0] || counts.slice(1, -1).reduce((a, b) => a + b, 0) !== actual[1] || counts.at(-1) !== actual[2];
  })) && errors.push("\u9635\u578B\u9884\u8BBE\u65E0\u6548\uFF1A\u524D\u4E2D\u540E\u573A\u4EBA\u6570\u5FC5\u987B\u4E0E\u9635\u578B\u540D\u79F0\u4E00\u81F4"), (d.tendencies?.length !== 11 || d.benchTendencies?.length !== 5 || d.benchRoles?.length !== 5 || d.legacyBenchProfiles?.length !== 5 || d.attributes?.length !== 16) && errors.push("\u9996\u53D1\u4E0E\u66FF\u8865\u6570\u636E\u957F\u5EA6\u4E0D\u4E00\u81F4"), (!Array.isArray(d.names) || d.names.length !== 2 || d.names.some((team) => !Array.isArray(team) || team.length !== 16 || team.some((name) => typeof name != "string" || !name.trim()))) && errors.push("\u4E24\u961F\u7403\u5458\u59D3\u540D\u5FC5\u987B\u5404\u670916\u4E2A"), { valid: errors.length === 0, errors };
}
var checkedData = validatePlayerData(data);
if (!checkedData.valid) throw new TypeError(checkedData.errors.join("; "));
var PLAYER_DATA = freeze(data);

// src/game/config/balance.default.js
var BALANCE_DEFAULTS = {
  tackle: {
    attackWeights: {
      dribbling: 0.45,
      control: 0.2,
      strength: 0.2,
      awareness: 0.15
    },
    defenceWeights: {
      pressing: 0.55,
      awareness: 0.25,
      strength: 0.2
    },
    support: {
      reference: 4,
      divisor: 12,
      base: 0.2,
      min: 0.2,
      max: 0.6
    },
    temperature: 1.5,
    minProbability: 0.05,
    maxProbability: 0.95
  },
  deflection: {
    defaultSpeed: 22,
    backShare: 0.35,
    lateralUpper: 0.8,
    backSpread: 0.6,
    retention: {
      back: 0.16,
      lateralParry: 0.32,
      lateralBlock: 0.24,
      glancingParry: 0.38,
      glancingBlock: 0.33
    },
    angle: {
      lateralBase: 75,
      lateralSpread: 35,
      glancingBase: 25,
      glancingSpread: 40
    },
    range: {
      base: 0.8,
      spread: 0.4,
      min: 2.5,
      max: 14
    },
    lateralShare: 0.45,
    glancingShare: 0.2
  },
  ability: {
    fitness: {
      floor: 0.78,
      share: 0.22
    },
    movement: {
      highBase: 0.03,
      highAbility: 0.92,
      highFatigue: 0.24,
      highPressure: 0.12,
      minChance: 0.02,
      maxChance: 0.96,
      extraStepChance: 0.55,
      speedBase: 3.6,
      speedRating: 0.62,
      speedFitnessBase: 0.65,
      speedFitnessShare: 0.35,
      speedVariationBase: 0.9,
      speedVariationShare: 0.2,
      speedPressure: 0.1,
      playbackFactor: 1.8
    },
    quality: {
      weights: {
        receive: {
          control: 0.65,
          awareness: 0.25,
          dribbling: 0.1
        },
        header: {
          heading: 0.65,
          awareness: 0.2,
          strength: 0.15
        },
        shot: {
          shooting: 0.7,
          control: 0.15,
          awareness: 0.15
        },
        carry: {
          dribbling: 0.6,
          control: 0.25,
          awareness: 0.15
        },
        pass: {
          passing: 0.7,
          awareness: 0.2,
          control: 0.1
        }
      },
      pressure: 0.19,
      passDistance: 12,
      passDistanceCost: 35e-4,
      shotDistance: 10,
      shotDistanceCost: 6e-3,
      aerialCost: 0.1,
      variation: 0.22,
      min: 0.03,
      max: 0.98
    }
  },
  shooting: {
    location: {
      goalCoefficient: 0.72,
      distanceDecay: 0.042,
      visibilityPower: 0.45,
      maxGoal: 0.95,
      onTargetBase: 0.96,
      distanceCost: 98e-4,
      angleCost: 0.08,
      minOnTarget: 0.08,
      maxOnTarget: 0.97,
      cornerDepth: 14,
      cornerOffset: 22,
      arcMinDepth: 16.5,
      arcMaxDepth: 27,
      arcOffset: 12,
      cornerBias: -110,
      weakChance: 0.015,
      weakBias: -85,
      arcBias: 18,
      longDepth: 30,
      longBias: -28,
      mediumDepth: 27,
      mediumBias: -12,
      closeDepth: 16.5,
      closeOffset: 10,
      closeBias: 12
    },
    role: {
      keeper: -24,
      wing: 22,
      centre: 28,
      holdingMidfield: 2,
      midfield: 6,
      centreBack: -10,
      defender: -6
    },
    preference: {
      shoot: 34,
      dribble: -4,
      balanced: 0,
      pass: -8
    },
    lineReach: 1.35,
    smallBoxBonus: 60,
    calibration: {
      reference: 5,
      header: -0.25,
      volley: -0.35,
      technique: 0.22,
      control: 0.08,
      awareness: 0.05,
      pressure: 0.55,
      onTargetTechnique: 0.16,
      onTargetControl: 0.08,
      onTargetPressure: 0.45,
      keeper: 0.2,
      minGivenTarget: 1e-5,
      maxGivenTarget: 0.98
    }
  },
  shotAim: {
    highMin: 0.18,
    highMax: 0.55,
    highBase: 0.26,
    farDistance: 18,
    distanceShare: 6e-3,
    pressureShare: 0.08,
    techniqueReference: 5,
    techniqueShare: 8e-3,
    volleyShare: 0.08,
    onTargetHeight: 0.45,
    highClearance: 0.3,
    highSeverity: 1.6,
    highDistance: 0.025,
    wideClearance: 0.5,
    wideSeverity: 3.5,
    wideDistance: 0.1
  },
  rules: {
    foul: {
      base: 0.035,
      pressing: 9e-3,
      awareness: 6e-3,
      stamina: 3e-4,
      slide: 0.14,
      late: 0.05,
      behind: 0.045,
      wonBallDiscount: 0.045,
      min: 0.015,
      max: 0.28
    },
    card: {
      excessive: 0.018,
      reckless: 0.2
    }
  },
  fatigue: {
    actionCosts: {
      shoot: 1.35,
      carry: 1.55,
      tackle: 1.3,
      duel: 1.45,
      scramble: 1.2,
      pass: 1.05
    },
    fallbackAction: 1,
    response: 0.5,
    perCellDistance: 0.32,
    fitnessBase: 1.55,
    staminaDiscount: 0.08,
    minStamina: 25,
    maxStamina: 100,
    halftimeRecovery: 16,
    halftimeCap: 96
  },
  offBallMovement: {
    densityRadiusCells: 1.25,
    reversalCost: 5,
    targetWeight: 0.85,
    approachShapeWeight: 0.05,
    shapeWeight: 0.3,
    densityCost: 2,
    blockedLaneCost: 3.5,
    stayBonus: 1.5,
    stepCost: 0.45,
    fatigueCost: 6e-3,
    minImprovement: 2.5,
    reactionBase: 0.055,
    awarenessDelay: 8e-3,
    postReaction: 0.04
  },
  tackleChoice: {
    dangerDistance: 60,
    rewardBase: 14,
    dangerReward: 18,
    failureBase: 13,
    fatigueCost: 8,
    exposureCost: 5,
    exposureDistance: 40,
    defendBonus: 2,
    minimumUtility: 2,
    penaltyFoulCost: 24,
    ordinaryFoulCost: 10,
    yellowFoulCost: 12
  },
  main: {
    ranges: {
      passBase: 12,
      passAbility: 0.48,
      shotBase: 12,
      shotAbility: 0.42
    },
    choice: {
      randomBreak: 2.5,
      laneBonus: 11,
      otherLaneCost: 0.45
    },
    personality: {
      passBonus: 10,
      shootLegacyBonus: 14,
      dribbleBonus: 10,
      leadingShoot: 9,
      leadingAdvance: 7,
      leadingSafePass: 11,
      leadingSafeCarry: 4,
      leadingSpreadMax: 14,
      leadingSpreadWeight: 0.5
    },
    shotDecision: {
      maxDepth: 38,
      opportunity: 58,
      central: 10,
      ability: 0.18,
      blockerCost: 15
    },
    carryDecision: {
      open: 0.7,
      dribbling: 0.3,
      carrying: 0.2,
      nearbyCost: 14
    },
    passDecision: {
      receiverDribbling: 0.25,
      receiverRunning: 0.12,
      receiverOpen: 0.45,
      passing: 0.35,
      progress: 1.2,
      risk: 30,
      distance: 0.35,
      spaceOpen: 1,
      spaceRunning: 0.18,
      spaceRole: 0.45,
      spacePassing: 0.3,
      spaceProgress: 0.65,
      spaceDistance: 0.3,
      spacePenalty: 8
    },
    protect: {
      control: 0.35,
      dribbling: 0.22,
      strength: 0.12,
      baseCost: 12,
      adjacentCost: 3,
      crowdingCost: 40
    },
    process: {
      shotRisk: 18,
      passRisk: 16,
      longShotDistance: 24,
      longShotCost: 1.3,
      protectRepeatMax: 60,
      protectRepeatCost: 18
    },
    passScatter: {
      base: 0.45,
      quality: 10,
      distance: 0.025,
      min: 0.65,
      max: 11,
      minShare: 0.12,
      share: 0.88
    },
    keeperCatch: {
      base: 0.8,
      reference: 65,
      goalkeeping: 4e-3,
      control: 2e-3,
      fastSpeed: 22,
      speedCost: 0.026,
      bendCost: 0.012,
      min: 0.2,
      max: 0.94
    },
    contactAnimation: {
      feint: 60,
      slide: 65,
      slideAbilityGap: 6
    },
    contest: {
      weights: {
        tackleAttack: {
          dribbling: 0.45,
          control: 0.2,
          strength: 0.2,
          awareness: 0.15
        },
        tackleDefence: {
          pressing: 0.55,
          awareness: 0.25,
          strength: 0.2
        },
        header: {
          heading: 0.65,
          strength: 0.2,
          awareness: 0.15
        },
        volley: {
          shooting: 0.55,
          control: 0.3,
          awareness: 0.15
        },
        passer: {
          passing: 0.75,
          awareness: 0.25
        },
        receiver: {
          control: 0.65,
          awareness: 0.25,
          dribbling: 0.1
        },
        keeperPass: {
          goalkeeping: 0.75,
          awareness: 0.25
        },
        intercept: {
          pressing: 0.55,
          awareness: 0.35,
          control: 0.1
        },
        keeperSave: {
          goalkeeping: 0.7,
          awareness: 0.2,
          control: 0.1
        },
        headerShot: {
          heading: 0.75,
          strength: 0.1,
          awareness: 0.15
        },
        footShot: {
          shooting: 0.75,
          control: 0.1,
          awareness: 0.15
        },
        block: {
          pressing: 0.55,
          awareness: 0.3,
          strength: 0.15
        },
        keeperLoose: {
          goalkeeping: 0.6,
          control: 0.25,
          awareness: 0.15
        },
        keeperClaim: {
          goalkeeping: 0.65,
          control: 0.25,
          awareness: 0.1
        },
        claim: {
          control: 0.6,
          awareness: 0.25,
          strength: 0.15
        },
        loose: {
          control: 0.45,
          awareness: 0.3,
          strength: 0.25
        }
      },
      variation: 14,
      badRollChance: 0.025,
      badRollCost: 24,
      keeperBonus: 3,
      arrivalCost: 60
    }
  }
};

// src/game/config/balance-schema.js
var BALANCE_SCHEMA = {
  "tackle.attackWeights.dribbling": {
    group: "\u5171\u4EAB\u62A2\u65AD\u80DC\u7B97",
    meaning: "\u62A2\u65AD \xB7 \u63A7\u7403\u80FD\u529B\u6743\u91CD \xB7 \u76D8\u5E26",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "event-foundations.js / \u63A7\u7403\u5BF9\u6297\u7ED3\u7B97",
    default: 0.45
  },
  "tackle.attackWeights.control": {
    group: "\u5171\u4EAB\u62A2\u65AD\u80DC\u7B97",
    meaning: "\u62A2\u65AD \xB7 \u63A7\u7403\u80FD\u529B\u6743\u91CD \xB7 \u505C\u7403",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "event-foundations.js / \u63A7\u7403\u5BF9\u6297\u7ED3\u7B97",
    default: 0.2
  },
  "tackle.attackWeights.strength": {
    group: "\u5171\u4EAB\u62A2\u65AD\u80DC\u7B97",
    meaning: "\u62A2\u65AD \xB7 \u63A7\u7403\u80FD\u529B\u6743\u91CD \xB7 \u8EAB\u4F53",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "event-foundations.js / \u63A7\u7403\u5BF9\u6297\u7ED3\u7B97",
    default: 0.2
  },
  "tackle.attackWeights.awareness": {
    group: "\u5171\u4EAB\u62A2\u65AD\u80DC\u7B97",
    meaning: "\u62A2\u65AD \xB7 \u63A7\u7403\u80FD\u529B\u6743\u91CD \xB7 \u610F\u8BC6",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "event-foundations.js / \u63A7\u7403\u5BF9\u6297\u7ED3\u7B97",
    default: 0.15
  },
  "tackle.defenceWeights.pressing": {
    group: "\u5171\u4EAB\u62A2\u65AD\u80DC\u7B97",
    meaning: "\u62A2\u65AD \xB7 \u9632\u5B88\u80FD\u529B\u6743\u91CD \xB7 \u62A2\u65AD\u80FD\u529B",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "event-foundations.js / \u63A7\u7403\u5BF9\u6297\u7ED3\u7B97",
    default: 0.55
  },
  "tackle.defenceWeights.awareness": {
    group: "\u5171\u4EAB\u62A2\u65AD\u80DC\u7B97",
    meaning: "\u62A2\u65AD \xB7 \u9632\u5B88\u80FD\u529B\u6743\u91CD \xB7 \u610F\u8BC6",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "event-foundations.js / \u63A7\u7403\u5BF9\u6297\u7ED3\u7B97",
    default: 0.25
  },
  "tackle.defenceWeights.strength": {
    group: "\u5171\u4EAB\u62A2\u65AD\u80DC\u7B97",
    meaning: "\u62A2\u65AD \xB7 \u9632\u5B88\u80FD\u529B\u6743\u91CD \xB7 \u8EAB\u4F53",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "event-foundations.js / \u63A7\u7403\u5BF9\u6297\u7ED3\u7B97",
    default: 0.2
  },
  "tackle.support.reference": {
    group: "\u5171\u4EAB\u62A2\u65AD\u80DC\u7B97",
    meaning: "\u62A2\u65AD \xB7 \u5939\u62A2\u652F\u63F4 \xB7 \u53C2\u7167\u80FD\u529B",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "event-foundations.js / \u63A7\u7403\u5BF9\u6297\u7ED3\u7B97",
    default: 4
  },
  "tackle.support.divisor": {
    group: "\u5171\u4EAB\u62A2\u65AD\u80DC\u7B97",
    meaning: "\u62A2\u65AD \xB7 \u5939\u62A2\u652F\u63F4 \xB7 \u652F\u63F4\u6362\u7B97\u9664\u6570",
    min: 1e-6,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "event-foundations.js / \u63A7\u7403\u5BF9\u6297\u7ED3\u7B97",
    default: 12
  },
  "tackle.support.base": {
    group: "\u5171\u4EAB\u62A2\u65AD\u80DC\u7B97",
    meaning: "\u62A2\u65AD \xB7 \u5939\u62A2\u652F\u63F4 \xB7 \u57FA\u7840\u503C",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "event-foundations.js / \u63A7\u7403\u5BF9\u6297\u7ED3\u7B97",
    default: 0.2
  },
  "tackle.support.min": {
    group: "\u5171\u4EAB\u62A2\u65AD\u80DC\u7B97",
    meaning: "\u62A2\u65AD \xB7 \u5939\u62A2\u652F\u63F4 \xB7 \u4E0B\u9650",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "event-foundations.js / \u63A7\u7403\u5BF9\u6297\u7ED3\u7B97",
    default: 0.2
  },
  "tackle.support.max": {
    group: "\u5171\u4EAB\u62A2\u65AD\u80DC\u7B97",
    meaning: "\u62A2\u65AD \xB7 \u5939\u62A2\u652F\u63F4 \xB7 \u4E0A\u9650",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "event-foundations.js / \u63A7\u7403\u5BF9\u6297\u7ED3\u7B97",
    default: 0.6
  },
  "tackle.temperature": {
    group: "\u5171\u4EAB\u62A2\u65AD\u80DC\u7B97",
    meaning: "\u62A2\u65AD \xB7 \u80DC\u7B97\u66F2\u7EBF\u5E73\u7F13\u7A0B\u5EA6",
    min: 1e-6,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "event-foundations.js / \u63A7\u7403\u5BF9\u6297\u7ED3\u7B97",
    default: 1.5
  },
  "tackle.minProbability": {
    group: "\u5171\u4EAB\u62A2\u65AD\u80DC\u7B97",
    meaning: "\u62A2\u65AD \xB7 \u6700\u5C0F\u6210\u529F\u6982\u7387",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "event-foundations.js / \u63A7\u7403\u5BF9\u6297\u7ED3\u7B97",
    default: 0.05
  },
  "tackle.maxProbability": {
    group: "\u5171\u4EAB\u62A2\u65AD\u80DC\u7B97",
    meaning: "\u62A2\u65AD \xB7 \u6700\u5927\u6210\u529F\u6982\u7387",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "event-foundations.js / \u63A7\u7403\u5BF9\u6297\u7ED3\u7B97",
    default: 0.95
  },
  "deflection.defaultSpeed": {
    group: "\u53CD\u5F39\u65B9\u5411\u3001\u901F\u5EA6\u4E0E\u8DDD\u79BB",
    meaning: "\u53CD\u5F39 \xB7 \u9ED8\u8BA4\u6765\u7403\u901F\u5EA6",
    min: 1e-6,
    max: 1e3,
    unit: "\u7C73/\u79D2",
    impact: "event-foundations.js / \u53CD\u5F39\u8F68\u8FF9",
    default: 22
  },
  "deflection.backShare": {
    group: "\u53CD\u5F39\u65B9\u5411\u3001\u901F\u5EA6\u4E0E\u8DDD\u79BB",
    meaning: "\u53CD\u5F39 \xB7 \u56DE\u5F39\u5360\u6BD4",
    min: 1e-6,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "event-foundations.js / \u53CD\u5F39\u8F68\u8FF9",
    default: 0.35
  },
  "deflection.lateralUpper": {
    group: "\u53CD\u5F39\u65B9\u5411\u3001\u901F\u5EA6\u4E0E\u8DDD\u79BB",
    meaning: "\u53CD\u5F39 \xB7 \u4FA7\u5F39\u533A\u95F4\u4E0A\u754C",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "event-foundations.js / \u53CD\u5F39\u8F68\u8FF9",
    default: 0.8
  },
  "deflection.backSpread": {
    group: "\u53CD\u5F39\u65B9\u5411\u3001\u901F\u5EA6\u4E0E\u8DDD\u79BB",
    meaning: "\u53CD\u5F39 \xB7 \u56DE\u5F39\u65B9\u5411\u5C55\u5F00",
    min: 0,
    max: 1e3,
    unit: "\u5F27\u5EA6",
    impact: "event-foundations.js / \u53CD\u5F39\u8F68\u8FF9",
    default: 0.6
  },
  "deflection.retention.back": {
    group: "\u53CD\u5F39\u65B9\u5411\u3001\u901F\u5EA6\u4E0E\u8DDD\u79BB",
    meaning: "\u53CD\u5F39 \xB7 \u901F\u5EA6\u4FDD\u7559\u6BD4\u4F8B \xB7 \u56DE\u5F39",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "event-foundations.js / \u53CD\u5F39\u8F68\u8FF9",
    default: 0.16
  },
  "deflection.retention.lateralParry": {
    group: "\u53CD\u5F39\u65B9\u5411\u3001\u901F\u5EA6\u4E0E\u8DDD\u79BB",
    meaning: "\u53CD\u5F39 \xB7 \u901F\u5EA6\u4FDD\u7559\u6BD4\u4F8B \xB7 \u95E8\u5C06\u4FA7\u6251",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "event-foundations.js / \u53CD\u5F39\u8F68\u8FF9",
    default: 0.32
  },
  "deflection.retention.lateralBlock": {
    group: "\u53CD\u5F39\u65B9\u5411\u3001\u901F\u5EA6\u4E0E\u8DDD\u79BB",
    meaning: "\u53CD\u5F39 \xB7 \u901F\u5EA6\u4FDD\u7559\u6BD4\u4F8B \xB7 \u4FA7\u5411\u5C01\u5835",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "event-foundations.js / \u53CD\u5F39\u8F68\u8FF9",
    default: 0.24
  },
  "deflection.retention.glancingParry": {
    group: "\u53CD\u5F39\u65B9\u5411\u3001\u901F\u5EA6\u4E0E\u8DDD\u79BB",
    meaning: "\u53CD\u5F39 \xB7 \u901F\u5EA6\u4FDD\u7559\u6BD4\u4F8B \xB7 \u95E8\u5C06\u987A\u52BF\u6251\u51FA",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "event-foundations.js / \u53CD\u5F39\u8F68\u8FF9",
    default: 0.38
  },
  "deflection.retention.glancingBlock": {
    group: "\u53CD\u5F39\u65B9\u5411\u3001\u901F\u5EA6\u4E0E\u8DDD\u79BB",
    meaning: "\u53CD\u5F39 \xB7 \u901F\u5EA6\u4FDD\u7559\u6BD4\u4F8B \xB7 \u987A\u52BF\u5C01\u5835",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "event-foundations.js / \u53CD\u5F39\u8F68\u8FF9",
    default: 0.33
  },
  "deflection.angle.lateralBase": {
    group: "\u53CD\u5F39\u65B9\u5411\u3001\u901F\u5EA6\u4E0E\u8DDD\u79BB",
    meaning: "\u53CD\u5F39 \xB7 \u65B9\u5411\u89D2\u5EA6 \xB7 \u4FA7\u5F39\u57FA\u7840\u89D2",
    min: 0,
    max: 1e3,
    unit: "\u5EA6",
    impact: "event-foundations.js / \u53CD\u5F39\u8F68\u8FF9",
    default: 75
  },
  "deflection.angle.lateralSpread": {
    group: "\u53CD\u5F39\u65B9\u5411\u3001\u901F\u5EA6\u4E0E\u8DDD\u79BB",
    meaning: "\u53CD\u5F39 \xB7 \u65B9\u5411\u89D2\u5EA6 \xB7 \u4FA7\u5F39\u89D2\u5EA6\u5C55\u5F00",
    min: 0,
    max: 1e3,
    unit: "\u5EA6",
    impact: "event-foundations.js / \u53CD\u5F39\u8F68\u8FF9",
    default: 35
  },
  "deflection.angle.glancingBase": {
    group: "\u53CD\u5F39\u65B9\u5411\u3001\u901F\u5EA6\u4E0E\u8DDD\u79BB",
    meaning: "\u53CD\u5F39 \xB7 \u65B9\u5411\u89D2\u5EA6 \xB7 \u987A\u52BF\u57FA\u7840\u89D2",
    min: 0,
    max: 1e3,
    unit: "\u5EA6",
    impact: "event-foundations.js / \u53CD\u5F39\u8F68\u8FF9",
    default: 25
  },
  "deflection.angle.glancingSpread": {
    group: "\u53CD\u5F39\u65B9\u5411\u3001\u901F\u5EA6\u4E0E\u8DDD\u79BB",
    meaning: "\u53CD\u5F39 \xB7 \u65B9\u5411\u89D2\u5EA6 \xB7 \u987A\u52BF\u89D2\u5EA6\u5C55\u5F00",
    min: 0,
    max: 1e3,
    unit: "\u5EA6",
    impact: "event-foundations.js / \u53CD\u5F39\u8F68\u8FF9",
    default: 40
  },
  "deflection.range.base": {
    group: "\u53CD\u5F39\u65B9\u5411\u3001\u901F\u5EA6\u4E0E\u8DDD\u79BB",
    meaning: "\u53CD\u5F39 \xB7 \u8DDD\u79BB \xB7 \u57FA\u7840\u503C",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "event-foundations.js / \u53CD\u5F39\u8F68\u8FF9",
    default: 0.8
  },
  "deflection.range.spread": {
    group: "\u53CD\u5F39\u65B9\u5411\u3001\u901F\u5EA6\u4E0E\u8DDD\u79BB",
    meaning: "\u53CD\u5F39 \xB7 \u8DDD\u79BB \xB7 \u5C55\u5F00\u5E45\u5EA6",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "event-foundations.js / \u53CD\u5F39\u8F68\u8FF9",
    default: 0.4
  },
  "deflection.range.min": {
    group: "\u53CD\u5F39\u65B9\u5411\u3001\u901F\u5EA6\u4E0E\u8DDD\u79BB",
    meaning: "\u53CD\u5F39 \xB7 \u8DDD\u79BB \xB7 \u4E0B\u9650",
    min: 0,
    max: 1e3,
    unit: "\u7C73",
    impact: "event-foundations.js / \u53CD\u5F39\u8F68\u8FF9",
    default: 2.5
  },
  "deflection.range.max": {
    group: "\u53CD\u5F39\u65B9\u5411\u3001\u901F\u5EA6\u4E0E\u8DDD\u79BB",
    meaning: "\u53CD\u5F39 \xB7 \u8DDD\u79BB \xB7 \u4E0A\u9650",
    min: 0,
    max: 1e3,
    unit: "\u7C73",
    impact: "event-foundations.js / \u53CD\u5F39\u8F68\u8FF9",
    default: 14
  },
  "deflection.lateralShare": {
    group: "\u53CD\u5F39\u65B9\u5411\u3001\u901F\u5EA6\u4E0E\u8DDD\u79BB",
    meaning: "\u53CD\u5F39 \xB7 \u4FA7\u5F39\u5360\u6BD4",
    min: 1e-6,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "event-foundations.js / \u53CD\u5F39\u8F68\u8FF9",
    default: 0.45
  },
  "deflection.glancingShare": {
    group: "\u53CD\u5F39\u65B9\u5411\u3001\u901F\u5EA6\u4E0E\u8DDD\u79BB",
    meaning: "\u53CD\u5F39 \xB7 \u987A\u52BF\u5F39\u51FA\u5360\u6BD4",
    min: 1e-6,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "event-foundations.js / \u53CD\u5F39\u8F68\u8FF9",
    default: 0.2
  },
  "ability.fitness.floor": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u4F53\u529B\u4FEE\u6B63 \xB7 \u6700\u4F4E\u80FD\u529B\u6BD4\u4F8B",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 0.78
  },
  "ability.fitness.share": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u4F53\u529B\u4FEE\u6B63 \xB7 \u6BD4\u4F8B\u7CFB\u6570",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 0.22
  },
  "ability.movement.highBase": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u79FB\u52A8\u53D1\u6325 \xB7 \u6253\u9AD8\u57FA\u7840\u6BD4\u4F8B",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 0.03
  },
  "ability.movement.highAbility": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u79FB\u52A8\u53D1\u6325 \xB7 \u80FD\u529B\u5BF9\u9AD8\u901F\u6863\u5F71\u54CD",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 0.92
  },
  "ability.movement.highFatigue": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u79FB\u52A8\u53D1\u6325 \xB7 \u75B2\u52B3\u5BF9\u9AD8\u901F\u6863\u5F71\u54CD",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 0.24
  },
  "ability.movement.highPressure": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u79FB\u52A8\u53D1\u6325 \xB7 \u538B\u529B\u5BF9\u9AD8\u901F\u6863\u5F71\u54CD",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 0.12
  },
  "ability.movement.minChance": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u79FB\u52A8\u53D1\u6325 \xB7 \u6982\u7387\u4E0B\u9650",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 0.02
  },
  "ability.movement.maxChance": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u79FB\u52A8\u53D1\u6325 \xB7 \u6982\u7387\u4E0A\u9650",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 0.96
  },
  "ability.movement.extraStepChance": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u79FB\u52A8\u53D1\u6325 \xB7 \u672C\u6863\u989D\u5916\u4E00\u6B65\u6982\u7387",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 0.55
  },
  "ability.movement.speedBase": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u79FB\u52A8\u53D1\u6325 \xB7 \u57FA\u7840\u901F\u5EA6",
    min: 1e-6,
    max: 1e3,
    unit: "\u7C73/\u79D2",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 3.6
  },
  "ability.movement.speedRating": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u79FB\u52A8\u53D1\u6325 \xB7 \u6BCF\u70B9\u80FD\u529B\u7684\u901F\u5EA6\u589E\u91CF",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 0.62
  },
  "ability.movement.speedFitnessBase": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u79FB\u52A8\u53D1\u6325 \xB7 \u901F\u5EA6\u4F53\u529B\u57FA\u7840\u9879",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 0.65
  },
  "ability.movement.speedFitnessShare": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u79FB\u52A8\u53D1\u6325 \xB7 \u901F\u5EA6\u4F53\u529B\u6BD4\u4F8B\u9879",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 0.35
  },
  "ability.movement.speedVariationBase": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u79FB\u52A8\u53D1\u6325 \xB7 \u901F\u5EA6\u53D1\u6325\u57FA\u7840\u9879",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 0.9
  },
  "ability.movement.speedVariationShare": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u79FB\u52A8\u53D1\u6325 \xB7 \u901F\u5EA6\u53D1\u6325\u5C55\u5F00\u9879",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 0.2
  },
  "ability.movement.speedPressure": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u79FB\u52A8\u53D1\u6325 \xB7 \u901F\u5EA6\u538B\u529B\u6298\u6263",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 0.1
  },
  "ability.movement.playbackFactor": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u79FB\u52A8\u53D1\u6325 \xB7 \u903B\u8F91\u901F\u5EA6\u4E0E\u64AD\u653E\u901F\u5EA6\u500D\u7387",
    min: 1e-6,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 1.8
  },
  "ability.quality.weights.receive.control": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u6267\u884C\u8D28\u91CF \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u63A5\u7403 \xB7 \u505C\u7403",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 0.65
  },
  "ability.quality.weights.receive.awareness": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u6267\u884C\u8D28\u91CF \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u63A5\u7403 \xB7 \u610F\u8BC6",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 0.25
  },
  "ability.quality.weights.receive.dribbling": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u6267\u884C\u8D28\u91CF \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u63A5\u7403 \xB7 \u76D8\u5E26",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 0.1
  },
  "ability.quality.weights.header.heading": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u6267\u884C\u8D28\u91CF \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u5934\u7403 \xB7 heading",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 0.65
  },
  "ability.quality.weights.header.awareness": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u6267\u884C\u8D28\u91CF \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u5934\u7403 \xB7 \u610F\u8BC6",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 0.2
  },
  "ability.quality.weights.header.strength": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u6267\u884C\u8D28\u91CF \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u5934\u7403 \xB7 \u8EAB\u4F53",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 0.15
  },
  "ability.quality.weights.shot.shooting": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u6267\u884C\u8D28\u91CF \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u5C04\u95E8 \xB7 \u5C04\u95E8\u6A21\u578B",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 0.7
  },
  "ability.quality.weights.shot.control": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u6267\u884C\u8D28\u91CF \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u5C04\u95E8 \xB7 \u505C\u7403",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 0.15
  },
  "ability.quality.weights.shot.awareness": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u6267\u884C\u8D28\u91CF \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u5C04\u95E8 \xB7 \u610F\u8BC6",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 0.15
  },
  "ability.quality.weights.carry.dribbling": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u6267\u884C\u8D28\u91CF \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u5E26\u7403 \xB7 \u76D8\u5E26",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 0.6
  },
  "ability.quality.weights.carry.control": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u6267\u884C\u8D28\u91CF \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u5E26\u7403 \xB7 \u505C\u7403",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 0.25
  },
  "ability.quality.weights.carry.awareness": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u6267\u884C\u8D28\u91CF \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u5E26\u7403 \xB7 \u610F\u8BC6",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 0.15
  },
  "ability.quality.weights.pass.passing": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u6267\u884C\u8D28\u91CF \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u4F20\u7403 \xB7 \u4F20\u7403\u80FD\u529B\u6743\u91CD",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 0.7
  },
  "ability.quality.weights.pass.awareness": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u6267\u884C\u8D28\u91CF \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u4F20\u7403 \xB7 \u610F\u8BC6",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 0.2
  },
  "ability.quality.weights.pass.control": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u6267\u884C\u8D28\u91CF \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u4F20\u7403 \xB7 \u505C\u7403",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 0.1
  },
  "ability.quality.pressure": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u6267\u884C\u8D28\u91CF \xB7 \u538B\u529B\u5F71\u54CD",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 0.19
  },
  "ability.quality.passDistance": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u6267\u884C\u8D28\u91CF \xB7 \u4F20\u7403\u8DDD\u79BB\u60E9\u7F5A\u8D77\u70B9",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 12
  },
  "ability.quality.passDistanceCost": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u6267\u884C\u8D28\u91CF \xB7 \u4F20\u7403\u6BCF\u7C73\u8D28\u91CF\u635F\u5931",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 35e-4
  },
  "ability.quality.shotDistance": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u6267\u884C\u8D28\u91CF \xB7 \u5C04\u95E8\u8DDD\u79BB\u60E9\u7F5A\u8D77\u70B9",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 10
  },
  "ability.quality.shotDistanceCost": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u6267\u884C\u8D28\u91CF \xB7 \u5C04\u95E8\u6BCF\u7C73\u8D28\u91CF\u635F\u5931",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 6e-3
  },
  "ability.quality.aerialCost": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u6267\u884C\u8D28\u91CF \xB7 \u9AD8\u7403\u96BE\u5EA6\u635F\u5931",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 0.1
  },
  "ability.quality.variation": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u6267\u884C\u8D28\u91CF \xB7 \u968F\u673A\u53D1\u6325\u5C55\u5F00",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 0.22
  },
  "ability.quality.min": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u6267\u884C\u8D28\u91CF \xB7 \u4E0B\u9650",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 0.03
  },
  "ability.quality.max": {
    group: "\u6709\u6548\u80FD\u529B\u3001\u79FB\u52A8\u4E0E\u6267\u884C\u8D28\u91CF",
    meaning: "\u80FD\u529B \xB7 \u6267\u884C\u8D28\u91CF \xB7 \u4E0A\u9650",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "ability-engine.js / \u79FB\u52A8\u548C\u52A8\u4F5C\u6267\u884C",
    default: 0.98
  },
  "shooting.location.goalCoefficient": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u573A\u5730\u4F4D\u7F6E \xB7 \u57FA\u7840\u8FDB\u7403\u7CFB\u6570",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 0.72
  },
  "shooting.location.distanceDecay": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u573A\u5730\u4F4D\u7F6E \xB7 \u8DDD\u79BB\u8870\u51CF",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 0.042
  },
  "shooting.location.visibilityPower": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u573A\u5730\u4F4D\u7F6E \xB7 \u89D2\u5EA6\u53EF\u89C1\u5EA6\u6307\u6570",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 0.45
  },
  "shooting.location.maxGoal": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u573A\u5730\u4F4D\u7F6E \xB7 \u57FA\u7840\u8FDB\u7403\u4E0A\u9650",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 0.95
  },
  "shooting.location.onTargetBase": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u573A\u5730\u4F4D\u7F6E \xB7 \u57FA\u7840\u5C04\u6B63\u7387",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 0.96
  },
  "shooting.location.distanceCost": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u573A\u5730\u4F4D\u7F6E \xB7 \u8DDD\u79BB\u6210\u672C",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 98e-4
  },
  "shooting.location.angleCost": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u573A\u5730\u4F4D\u7F6E \xB7 \u89D2\u5EA6\u6210\u672C",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 0.08
  },
  "shooting.location.minOnTarget": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u573A\u5730\u4F4D\u7F6E \xB7 \u5C04\u6B63\u4E0B\u9650",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 0.08
  },
  "shooting.location.maxOnTarget": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u573A\u5730\u4F4D\u7F6E \xB7 \u5C04\u6B63\u4E0A\u9650",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 0.97
  },
  "shooting.location.cornerDepth": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u573A\u5730\u4F4D\u7F6E \xB7 \u89D2\u65D7\u533A\u57DF\u7EB5\u6DF1",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 14
  },
  "shooting.location.cornerOffset": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u573A\u5730\u4F4D\u7F6E \xB7 \u89D2\u65D7\u533A\u57DF\u6A2A\u5411\u504F\u79BB",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 22
  },
  "shooting.location.arcMinDepth": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u573A\u5730\u4F4D\u7F6E \xB7 \u5F27\u9876\u533A\u57DF\u6700\u8FD1\u7EB5\u6DF1",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 16.5
  },
  "shooting.location.arcMaxDepth": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u573A\u5730\u4F4D\u7F6E \xB7 \u5F27\u9876\u533A\u57DF\u6700\u8FDC\u7EB5\u6DF1",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 27
  },
  "shooting.location.arcOffset": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u573A\u5730\u4F4D\u7F6E \xB7 \u5F27\u9876\u6A2A\u5411\u504F\u79BB",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 12
  },
  "shooting.location.cornerBias": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u573A\u5730\u4F4D\u7F6E \xB7 \u89D2\u65D7\u5C04\u95E8\u610F\u613F\u4FEE\u6B63",
    min: -1e3,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: -110
  },
  "shooting.location.weakChance": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u573A\u5730\u4F4D\u7F6E \xB7 \u6781\u4F4E\u673A\u4F1A\u5224\u5B9A\u503C",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 0.015
  },
  "shooting.location.weakBias": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u573A\u5730\u4F4D\u7F6E \xB7 \u6781\u4F4E\u673A\u4F1A\u610F\u613F\u4FEE\u6B63",
    min: -1e3,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: -85
  },
  "shooting.location.arcBias": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u573A\u5730\u4F4D\u7F6E \xB7 \u5F27\u9876\u5C04\u95E8\u610F\u613F\u4FEE\u6B63",
    min: -1e3,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 18
  },
  "shooting.location.longDepth": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u573A\u5730\u4F4D\u7F6E \xB7 \u8FDC\u5C04\u7EB5\u6DF1\u8D77\u70B9",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 30
  },
  "shooting.location.longBias": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u573A\u5730\u4F4D\u7F6E \xB7 \u8FDC\u5C04\u610F\u613F\u4FEE\u6B63",
    min: -1e3,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: -28
  },
  "shooting.location.mediumDepth": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u573A\u5730\u4F4D\u7F6E \xB7 \u4E2D\u8DDD\u79BB\u8D77\u70B9",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 27
  },
  "shooting.location.mediumBias": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u573A\u5730\u4F4D\u7F6E \xB7 \u4E2D\u8DDD\u79BB\u610F\u613F\u4FEE\u6B63",
    min: -1e3,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: -12
  },
  "shooting.location.closeDepth": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u573A\u5730\u4F4D\u7F6E \xB7 \u8FD1\u5C04\u7EB5\u6DF1",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 16.5
  },
  "shooting.location.closeOffset": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u573A\u5730\u4F4D\u7F6E \xB7 \u8FD1\u5C04\u6A2A\u5411\u504F\u79BB",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 10
  },
  "shooting.location.closeBias": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u573A\u5730\u4F4D\u7F6E \xB7 \u8FD1\u5C04\u610F\u613F\u4FEE\u6B63",
    min: -1e3,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 12
  },
  "shooting.role.keeper": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u4F4D\u7F6E\u503E\u5411 \xB7 \u95E8\u5C06",
    min: -1e3,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: -24
  },
  "shooting.role.wing": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u4F4D\u7F6E\u503E\u5411 \xB7 \u8FB9\u950B",
    min: -1e3,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 22
  },
  "shooting.role.centre": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u4F4D\u7F6E\u503E\u5411 \xB7 \u4E2D\u950B",
    min: -1e3,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 28
  },
  "shooting.role.holdingMidfield": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u4F4D\u7F6E\u503E\u5411 \xB7 \u540E\u8170",
    min: -1e3,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 2
  },
  "shooting.role.midfield": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u4F4D\u7F6E\u503E\u5411 \xB7 \u4E2D\u573A",
    min: -1e3,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 6
  },
  "shooting.role.centreBack": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u4F4D\u7F6E\u503E\u5411 \xB7 \u4E2D\u536B",
    min: -1e3,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: -10
  },
  "shooting.role.defender": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u4F4D\u7F6E\u503E\u5411 \xB7 \u540E\u536B",
    min: -1e3,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: -6
  },
  "shooting.preference.shoot": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u4E2A\u4EBA\u504F\u597D \xB7 \u559C\u6B22\u5C04\u95E8",
    min: -1e3,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 34
  },
  "shooting.preference.dribble": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u4E2A\u4EBA\u504F\u597D \xB7 \u559C\u6B22\u5E26\u7403",
    min: -1e3,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: -4
  },
  "shooting.preference.balanced": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u4E2A\u4EBA\u504F\u597D \xB7 \u5747\u8861",
    min: -1e3,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 0
  },
  "shooting.preference.pass": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u4E2A\u4EBA\u504F\u597D \xB7 \u4F20\u7403",
    min: -1e3,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: -8
  },
  "shooting.lineReach": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u5916\u573A\u5C01\u5835\u7EBF\u8DEF\u8DDD\u79BB",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 1.35
  },
  "shooting.smallBoxBonus": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u5C0F\u7981\u533A\u65E0\u963B\u6321\u7684\u5C04\u95E8\u5956\u52B1",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 60
  },
  "shooting.calibration.reference": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u80FD\u529B\u548C\u4F4D\u7F6E\u5408\u6210 \xB7 \u53C2\u7167\u80FD\u529B",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 5
  },
  "shooting.calibration.header": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u80FD\u529B\u548C\u4F4D\u7F6E\u5408\u6210 \xB7 \u5934\u7403",
    min: -1e3,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: -0.25
  },
  "shooting.calibration.volley": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u80FD\u529B\u548C\u4F4D\u7F6E\u5408\u6210 \xB7 \u51CC\u7A7A",
    min: -1e3,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: -0.35
  },
  "shooting.calibration.technique": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u80FD\u529B\u548C\u4F4D\u7F6E\u5408\u6210 \xB7 \u6280\u672F\u5F71\u54CD",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 0.22
  },
  "shooting.calibration.control": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u80FD\u529B\u548C\u4F4D\u7F6E\u5408\u6210 \xB7 \u505C\u7403",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 0.08
  },
  "shooting.calibration.awareness": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u80FD\u529B\u548C\u4F4D\u7F6E\u5408\u6210 \xB7 \u610F\u8BC6",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 0.05
  },
  "shooting.calibration.pressure": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u80FD\u529B\u548C\u4F4D\u7F6E\u5408\u6210 \xB7 \u538B\u529B\u5F71\u54CD",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 0.55
  },
  "shooting.calibration.onTargetTechnique": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u80FD\u529B\u548C\u4F4D\u7F6E\u5408\u6210 \xB7 \u6280\u672F\u5BF9\u5C04\u6B63\u5F71\u54CD",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 0.16
  },
  "shooting.calibration.onTargetControl": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u80FD\u529B\u548C\u4F4D\u7F6E\u5408\u6210 \xB7 \u505C\u7403\u5BF9\u5C04\u6B63\u5F71\u54CD",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 0.08
  },
  "shooting.calibration.onTargetPressure": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u80FD\u529B\u548C\u4F4D\u7F6E\u5408\u6210 \xB7 \u538B\u529B\u5BF9\u5C04\u6B63\u5F71\u54CD",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 0.45
  },
  "shooting.calibration.keeper": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u80FD\u529B\u548C\u4F4D\u7F6E\u5408\u6210 \xB7 \u95E8\u5C06",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 0.2
  },
  "shooting.calibration.minGivenTarget": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u80FD\u529B\u548C\u4F4D\u7F6E\u5408\u6210 \xB7 \u5DF2\u5C04\u6B63\u6761\u4EF6\u4E0B\u8FDB\u7403\u4E0B\u9650",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 1e-5
  },
  "shooting.calibration.maxGivenTarget": {
    group: "\u9010\u683C\u5C04\u95E8\u4E0E\u5C04\u95E8\u504F\u597D",
    meaning: "\u5C04\u95E8\u6A21\u578B \xB7 \u80FD\u529B\u548C\u4F4D\u7F6E\u5408\u6210 \xB7 \u5DF2\u5C04\u6B63\u6761\u4EF6\u4E0B\u8FDB\u7403\u4E0A\u9650",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "shooting-model.js / \u5C04\u95E8\u9009\u62E9\u4E0E\u7ED3\u7B97",
    default: 0.98
  },
  "shotAim.highMin": {
    group: "\u5C04\u504F\u548C\u6253\u9AD8",
    meaning: "\u5C04\u95E8\u843D\u70B9 \xB7 \u6253\u9AD8\u5206\u652F\u4E0B\u9650",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "shot-aim.js / \u5C04\u95E8\u843D\u70B9",
    default: 0.18
  },
  "shotAim.highMax": {
    group: "\u5C04\u504F\u548C\u6253\u9AD8",
    meaning: "\u5C04\u95E8\u843D\u70B9 \xB7 \u6253\u9AD8\u5206\u652F\u4E0A\u9650",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "shot-aim.js / \u5C04\u95E8\u843D\u70B9",
    default: 0.55
  },
  "shotAim.highBase": {
    group: "\u5C04\u504F\u548C\u6253\u9AD8",
    meaning: "\u5C04\u95E8\u843D\u70B9 \xB7 \u6253\u9AD8\u57FA\u7840\u6BD4\u4F8B",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "shot-aim.js / \u5C04\u95E8\u843D\u70B9",
    default: 0.26
  },
  "shotAim.farDistance": {
    group: "\u5C04\u504F\u548C\u6253\u9AD8",
    meaning: "\u5C04\u95E8\u843D\u70B9 \xB7 \u8FDC\u5C04\u5206\u652F\u8D77\u70B9",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shot-aim.js / \u5C04\u95E8\u843D\u70B9",
    default: 18
  },
  "shotAim.distanceShare": {
    group: "\u5C04\u504F\u548C\u6253\u9AD8",
    meaning: "\u5C04\u95E8\u843D\u70B9 \xB7 \u8DDD\u79BB\u5BF9\u6253\u9AD8\u6BD4\u4F8B\u5F71\u54CD",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shot-aim.js / \u5C04\u95E8\u843D\u70B9",
    default: 6e-3
  },
  "shotAim.pressureShare": {
    group: "\u5C04\u504F\u548C\u6253\u9AD8",
    meaning: "\u5C04\u95E8\u843D\u70B9 \xB7 \u538B\u529B\u5BF9\u6253\u9AD8\u6BD4\u4F8B\u5F71\u54CD",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shot-aim.js / \u5C04\u95E8\u843D\u70B9",
    default: 0.08
  },
  "shotAim.techniqueReference": {
    group: "\u5C04\u504F\u548C\u6253\u9AD8",
    meaning: "\u5C04\u95E8\u843D\u70B9 \xB7 \u6280\u672F\u53C2\u7167\u503C",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shot-aim.js / \u5C04\u95E8\u843D\u70B9",
    default: 5
  },
  "shotAim.techniqueShare": {
    group: "\u5C04\u504F\u548C\u6253\u9AD8",
    meaning: "\u5C04\u95E8\u843D\u70B9 \xB7 \u6280\u672F\u5BF9\u6253\u9AD8\u6BD4\u4F8B\u5F71\u54CD",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shot-aim.js / \u5C04\u95E8\u843D\u70B9",
    default: 8e-3
  },
  "shotAim.volleyShare": {
    group: "\u5C04\u504F\u548C\u6253\u9AD8",
    meaning: "\u5C04\u95E8\u843D\u70B9 \xB7 \u51CC\u7A7A\u5BF9\u6253\u9AD8\u6BD4\u4F8B\u5F71\u54CD",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shot-aim.js / \u5C04\u95E8\u843D\u70B9",
    default: 0.08
  },
  "shotAim.onTargetHeight": {
    group: "\u5C04\u504F\u548C\u6253\u9AD8",
    meaning: "\u5C04\u95E8\u843D\u70B9 \xB7 \u5C04\u6B63\u76EE\u6807\u9AD8\u5EA6",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shot-aim.js / \u5C04\u95E8\u843D\u70B9",
    default: 0.45
  },
  "shotAim.highClearance": {
    group: "\u5C04\u504F\u548C\u6253\u9AD8",
    meaning: "\u5C04\u95E8\u843D\u70B9 \xB7 \u9AD8\u51FA\u6A2A\u6881\u57FA\u7840\u9AD8\u5EA6",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shot-aim.js / \u5C04\u95E8\u843D\u70B9",
    default: 0.3
  },
  "shotAim.highSeverity": {
    group: "\u5C04\u504F\u548C\u6253\u9AD8",
    meaning: "\u5C04\u95E8\u843D\u70B9 \xB7 \u6253\u9AD8\u8BEF\u5DEE\u5C55\u5F00",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shot-aim.js / \u5C04\u95E8\u843D\u70B9",
    default: 1.6
  },
  "shotAim.highDistance": {
    group: "\u5C04\u504F\u548C\u6253\u9AD8",
    meaning: "\u5C04\u95E8\u843D\u70B9 \xB7 \u8DDD\u79BB\u5BF9\u6253\u9AD8\u8BEF\u5DEE\u5F71\u54CD",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shot-aim.js / \u5C04\u95E8\u843D\u70B9",
    default: 0.025
  },
  "shotAim.wideClearance": {
    group: "\u5C04\u504F\u548C\u6253\u9AD8",
    meaning: "\u5C04\u95E8\u843D\u70B9 \xB7 \u504F\u51FA\u7403\u95E8\u57FA\u7840\u5BBD\u5EA6",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shot-aim.js / \u5C04\u95E8\u843D\u70B9",
    default: 0.5
  },
  "shotAim.wideSeverity": {
    group: "\u5C04\u504F\u548C\u6253\u9AD8",
    meaning: "\u5C04\u95E8\u843D\u70B9 \xB7 \u5C04\u504F\u8BEF\u5DEE\u5C55\u5F00",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shot-aim.js / \u5C04\u95E8\u843D\u70B9",
    default: 3.5
  },
  "shotAim.wideDistance": {
    group: "\u5C04\u504F\u548C\u6253\u9AD8",
    meaning: "\u5C04\u95E8\u843D\u70B9 \xB7 \u8DDD\u79BB\u5BF9\u5C04\u504F\u8BEF\u5DEE\u5F71\u54CD",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "shot-aim.js / \u5C04\u95E8\u843D\u70B9",
    default: 0.1
  },
  "rules.foul.base": {
    group: "\u72AF\u89C4\u4E0E\u724C",
    meaning: "\u5224\u7F5A \xB7 \u72AF\u89C4\u98CE\u9669 \xB7 \u57FA\u7840\u503C",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "football-rules.js / \u72AF\u89C4\u5224\u5B9A",
    default: 0.035
  },
  "rules.foul.pressing": {
    group: "\u72AF\u89C4\u4E0E\u724C",
    meaning: "\u5224\u7F5A \xB7 \u72AF\u89C4\u98CE\u9669 \xB7 \u62A2\u65AD\u80FD\u529B",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "football-rules.js / \u72AF\u89C4\u5224\u5B9A",
    default: 9e-3
  },
  "rules.foul.awareness": {
    group: "\u72AF\u89C4\u4E0E\u724C",
    meaning: "\u5224\u7F5A \xB7 \u72AF\u89C4\u98CE\u9669 \xB7 \u610F\u8BC6",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "football-rules.js / \u72AF\u89C4\u5224\u5B9A",
    default: 6e-3
  },
  "rules.foul.stamina": {
    group: "\u72AF\u89C4\u4E0E\u724C",
    meaning: "\u5224\u7F5A \xB7 \u72AF\u89C4\u98CE\u9669 \xB7 \u4F53\u529B\u5F71\u54CD",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "football-rules.js / \u72AF\u89C4\u5224\u5B9A",
    default: 3e-4
  },
  "rules.foul.slide": {
    group: "\u72AF\u89C4\u4E0E\u724C",
    meaning: "\u5224\u7F5A \xB7 \u72AF\u89C4\u98CE\u9669 \xB7 \u94F2\u7403\u989D\u5916\u98CE\u9669",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "football-rules.js / \u72AF\u89C4\u5224\u5B9A",
    default: 0.14
  },
  "rules.foul.late": {
    group: "\u72AF\u89C4\u4E0E\u724C",
    meaning: "\u5224\u7F5A \xB7 \u72AF\u89C4\u98CE\u9669 \xB7 \u6765\u8FDF\u989D\u5916\u98CE\u9669",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "football-rules.js / \u72AF\u89C4\u5224\u5B9A",
    default: 0.05
  },
  "rules.foul.behind": {
    group: "\u72AF\u89C4\u4E0E\u724C",
    meaning: "\u5224\u7F5A \xB7 \u72AF\u89C4\u98CE\u9669 \xB7 \u8EAB\u540E\u63A5\u89E6\u989D\u5916\u98CE\u9669",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "football-rules.js / \u72AF\u89C4\u5224\u5B9A",
    default: 0.045
  },
  "rules.foul.wonBallDiscount": {
    group: "\u72AF\u89C4\u4E0E\u724C",
    meaning: "\u5224\u7F5A \xB7 \u72AF\u89C4\u98CE\u9669 \xB7 \u5148\u89E6\u7403\u98CE\u9669\u51CF\u514D",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "football-rules.js / \u72AF\u89C4\u5224\u5B9A",
    default: 0.045
  },
  "rules.foul.min": {
    group: "\u72AF\u89C4\u4E0E\u724C",
    meaning: "\u5224\u7F5A \xB7 \u72AF\u89C4\u98CE\u9669 \xB7 \u4E0B\u9650",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "football-rules.js / \u72AF\u89C4\u5224\u5B9A",
    default: 0.015
  },
  "rules.foul.max": {
    group: "\u72AF\u89C4\u4E0E\u724C",
    meaning: "\u5224\u7F5A \xB7 \u72AF\u89C4\u98CE\u9669 \xB7 \u4E0A\u9650",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "football-rules.js / \u72AF\u89C4\u5224\u5B9A",
    default: 0.28
  },
  "rules.card.excessive": {
    group: "\u72AF\u89C4\u4E0E\u724C",
    meaning: "\u5224\u7F5A \xB7 \u724C \xB7 \u4E25\u91CD\u52A8\u4F5C\u5224\u7EA2\u9608\u503C",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "football-rules.js / \u72AF\u89C4\u5224\u5B9A",
    default: 0.018
  },
  "rules.card.reckless": {
    group: "\u72AF\u89C4\u4E0E\u724C",
    meaning: "\u5224\u7F5A \xB7 \u724C \xB7 \u9C81\u83BD\u52A8\u4F5C\u5224\u9EC4\u9608\u503C",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "football-rules.js / \u72AF\u89C4\u5224\u5B9A",
    default: 0.2
  },
  "fatigue.actionCosts.shoot": {
    group: "\u884C\u52A8\u3001\u8DEF\u7A0B\u4E0E\u534A\u573A\u6062\u590D",
    meaning: "\u4F53\u529B\u6D88\u8017 \xB7 \u52A8\u4F5C\u57FA\u7840\u6D88\u8017 \xB7 \u559C\u6B22\u5C04\u95E8",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / V4.17\u4F53\u529B\u7ED3\u7B97",
    default: 1.35
  },
  "fatigue.actionCosts.carry": {
    group: "\u884C\u52A8\u3001\u8DEF\u7A0B\u4E0E\u534A\u573A\u6062\u590D",
    meaning: "\u4F53\u529B\u6D88\u8017 \xB7 \u52A8\u4F5C\u57FA\u7840\u6D88\u8017 \xB7 \u5E26\u7403",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / V4.17\u4F53\u529B\u7ED3\u7B97",
    default: 1.55
  },
  "fatigue.actionCosts.tackle": {
    group: "\u884C\u52A8\u3001\u8DEF\u7A0B\u4E0E\u534A\u573A\u6062\u590D",
    meaning: "\u4F53\u529B\u6D88\u8017 \xB7 \u52A8\u4F5C\u57FA\u7840\u6D88\u8017 \xB7 \u62A2\u65AD",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / V4.17\u4F53\u529B\u7ED3\u7B97",
    default: 1.3
  },
  "fatigue.actionCosts.duel": {
    group: "\u884C\u52A8\u3001\u8DEF\u7A0B\u4E0E\u534A\u573A\u6062\u590D",
    meaning: "\u4F53\u529B\u6D88\u8017 \xB7 \u52A8\u4F5C\u57FA\u7840\u6D88\u8017 \xB7 \u63A7\u7403\u5BF9\u6297",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / V4.17\u4F53\u529B\u7ED3\u7B97",
    default: 1.45
  },
  "fatigue.actionCosts.scramble": {
    group: "\u884C\u52A8\u3001\u8DEF\u7A0B\u4E0E\u534A\u573A\u6062\u590D",
    meaning: "\u4F53\u529B\u6D88\u8017 \xB7 \u52A8\u4F5C\u57FA\u7840\u6D88\u8017 \xB7 \u677E\u7403\u4E89\u62A2",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / V4.17\u4F53\u529B\u7ED3\u7B97",
    default: 1.2
  },
  "fatigue.actionCosts.pass": {
    group: "\u884C\u52A8\u3001\u8DEF\u7A0B\u4E0E\u534A\u573A\u6062\u590D",
    meaning: "\u4F53\u529B\u6D88\u8017 \xB7 \u52A8\u4F5C\u57FA\u7840\u6D88\u8017 \xB7 \u4F20\u7403",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / V4.17\u4F53\u529B\u7ED3\u7B97",
    default: 1.05
  },
  "fatigue.fallbackAction": {
    group: "\u884C\u52A8\u3001\u8DEF\u7A0B\u4E0E\u534A\u573A\u6062\u590D",
    meaning: "\u4F53\u529B\u6D88\u8017 \xB7 \u5176\u4ED6\u4E3B\u52A8\u52A8\u4F5C\u6D88\u8017",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / V4.17\u4F53\u529B\u7ED3\u7B97",
    default: 1
  },
  "fatigue.response": {
    group: "\u884C\u52A8\u3001\u8DEF\u7A0B\u4E0E\u534A\u573A\u6062\u590D",
    meaning: "\u4F53\u529B\u6D88\u8017 \xB7 \u54CD\u5E94\u57FA\u7840\u6D88\u8017",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / V4.17\u4F53\u529B\u7ED3\u7B97",
    default: 0.5
  },
  "fatigue.perCellDistance": {
    group: "\u884C\u52A8\u3001\u8DEF\u7A0B\u4E0E\u534A\u573A\u6062\u590D",
    meaning: "\u4F53\u529B\u6D88\u8017 \xB7 \u6BCF\u683C\u8DEF\u7A0B\u6D88\u8017",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / V4.17\u4F53\u529B\u7ED3\u7B97",
    default: 0.32
  },
  "fatigue.fitnessBase": {
    group: "\u884C\u52A8\u3001\u8DEF\u7A0B\u4E0E\u534A\u573A\u6062\u590D",
    meaning: "\u4F53\u529B\u6D88\u8017 \xB7 \u4F53\u80FD\u6D88\u8017\u57FA\u7840\u500D\u7387",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / V4.17\u4F53\u529B\u7ED3\u7B97",
    default: 1.55
  },
  "fatigue.staminaDiscount": {
    group: "\u884C\u52A8\u3001\u8DEF\u7A0B\u4E0E\u534A\u573A\u6062\u590D",
    meaning: "\u4F53\u529B\u6D88\u8017 \xB7 \u6BCF\u70B9\u4F53\u80FD\u7684\u6D88\u8017\u51CF\u514D",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / V4.17\u4F53\u529B\u7ED3\u7B97",
    default: 0.08
  },
  "fatigue.minStamina": {
    group: "\u884C\u52A8\u3001\u8DEF\u7A0B\u4E0E\u534A\u573A\u6062\u590D",
    meaning: "\u4F53\u529B\u6D88\u8017 \xB7 \u5F53\u524D\u4F53\u529B\u4E0B\u9650",
    min: 0,
    max: 100,
    unit: "\u4F53\u529B\u70B9 / 100",
    impact: "main.js / V4.17\u4F53\u529B\u7ED3\u7B97",
    default: 25
  },
  "fatigue.maxStamina": {
    group: "\u884C\u52A8\u3001\u8DEF\u7A0B\u4E0E\u534A\u573A\u6062\u590D",
    meaning: "\u4F53\u529B\u6D88\u8017 \xB7 \u5F53\u524D\u4F53\u529B\u4E0A\u9650",
    min: 0,
    max: 100,
    unit: "\u4F53\u529B\u70B9 / 100",
    impact: "main.js / V4.17\u4F53\u529B\u7ED3\u7B97",
    default: 100
  },
  "fatigue.halftimeRecovery": {
    group: "\u884C\u52A8\u3001\u8DEF\u7A0B\u4E0E\u534A\u573A\u6062\u590D",
    meaning: "\u4F53\u529B\u6D88\u8017 \xB7 \u534A\u573A\u6062\u590D",
    min: 0,
    max: 1e3,
    unit: "\u4F53\u529B\u70B9 / 100",
    impact: "main.js / V4.17\u4F53\u529B\u7ED3\u7B97",
    default: 16
  },
  "fatigue.halftimeCap": {
    group: "\u884C\u52A8\u3001\u8DEF\u7A0B\u4E0E\u534A\u573A\u6062\u590D",
    meaning: "\u4F53\u529B\u6D88\u8017 \xB7 \u534A\u573A\u6062\u590D\u4E0A\u9650",
    min: 0,
    max: 100,
    unit: "\u4F53\u529B\u70B9 / 100",
    impact: "main.js / V4.17\u4F53\u529B\u7ED3\u7B97",
    default: 96
  },
  "offBallMovement.densityRadiusCells": {
    group: "\u65E0\u7403\u79FB\u52A8\u6536\u76CA\u4E0E\u53CD\u5E94",
    meaning: "\u65E0\u7403\u8DEF\u5F84\u9009\u62E9 \xB7 \u540C\u961F\u5BC6\u5EA6\u8BA1\u7B97\u534A\u5F84",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / V4.16\u5B9E\u9645\u8DEF\u5F84\u9009\u62E9",
    default: 1.25
  },
  "offBallMovement.reversalCost": {
    group: "\u65E0\u7403\u79FB\u52A8\u6536\u76CA\u4E0E\u53CD\u5E94",
    meaning: "\u65E0\u7403\u8DEF\u5F84\u9009\u62E9 \xB7 \u539F\u8DEF\u5F80\u8FD4\u6210\u672C",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / V4.16\u5B9E\u9645\u8DEF\u5F84\u9009\u62E9",
    default: 5
  },
  "offBallMovement.targetWeight": {
    group: "\u65E0\u7403\u79FB\u52A8\u6536\u76CA\u4E0E\u53CD\u5E94",
    meaning: "\u65E0\u7403\u8DEF\u5F84\u9009\u62E9 \xB7 \u4EFB\u52A1\u76EE\u6807\u8DDD\u79BB\u6743\u91CD",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / V4.16\u5B9E\u9645\u8DEF\u5F84\u9009\u62E9",
    default: 0.85
  },
  "offBallMovement.approachShapeWeight": {
    group: "\u65E0\u7403\u79FB\u52A8\u6536\u76CA\u4E0E\u53CD\u5E94",
    meaning: "\u65E0\u7403\u8DEF\u5F84\u9009\u62E9 \xB7 \u65BD\u538B\u8005\u7AD9\u4F4D\u8DDD\u79BB\u6743\u91CD",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / V4.16\u5B9E\u9645\u8DEF\u5F84\u9009\u62E9",
    default: 0.05
  },
  "offBallMovement.shapeWeight": {
    group: "\u65E0\u7403\u79FB\u52A8\u6536\u76CA\u4E0E\u53CD\u5E94",
    meaning: "\u65E0\u7403\u8DEF\u5F84\u9009\u62E9 \xB7 \u7AD9\u4F4D\u8DDD\u79BB\u6743\u91CD",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / V4.16\u5B9E\u9645\u8DEF\u5F84\u9009\u62E9",
    default: 0.3
  },
  "offBallMovement.densityCost": {
    group: "\u65E0\u7403\u79FB\u52A8\u6536\u76CA\u4E0E\u53CD\u5E94",
    meaning: "\u65E0\u7403\u8DEF\u5F84\u9009\u62E9 \xB7 \u540C\u961F\u62E5\u6324\u6210\u672C",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / V4.16\u5B9E\u9645\u8DEF\u5F84\u9009\u62E9",
    default: 2
  },
  "offBallMovement.blockedLaneCost": {
    group: "\u65E0\u7403\u79FB\u52A8\u6536\u76CA\u4E0E\u53CD\u5E94",
    meaning: "\u65E0\u7403\u8DEF\u5F84\u9009\u62E9 \xB7 \u63A5\u5E94\u7EBF\u8DEF\u5C01\u5835\u6210\u672C",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / V4.16\u5B9E\u9645\u8DEF\u5F84\u9009\u62E9",
    default: 3.5
  },
  "offBallMovement.stayBonus": {
    group: "\u65E0\u7403\u79FB\u52A8\u6536\u76CA\u4E0E\u53CD\u5E94",
    meaning: "\u65E0\u7403\u8DEF\u5F84\u9009\u62E9 \xB7 \u4FDD\u6301\u4F4D\u7F6E\u6536\u76CA",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / V4.16\u5B9E\u9645\u8DEF\u5F84\u9009\u62E9",
    default: 1.5
  },
  "offBallMovement.stepCost": {
    group: "\u65E0\u7403\u79FB\u52A8\u6536\u76CA\u4E0E\u53CD\u5E94",
    meaning: "\u65E0\u7403\u8DEF\u5F84\u9009\u62E9 \xB7 \u6BCF\u6B65\u79FB\u52A8\u6210\u672C",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / V4.16\u5B9E\u9645\u8DEF\u5F84\u9009\u62E9",
    default: 0.45
  },
  "offBallMovement.fatigueCost": {
    group: "\u65E0\u7403\u79FB\u52A8\u6536\u76CA\u4E0E\u53CD\u5E94",
    meaning: "\u65E0\u7403\u8DEF\u5F84\u9009\u62E9 \xB7 \u75B2\u52B3\u6210\u672C",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / V4.16\u5B9E\u9645\u8DEF\u5F84\u9009\u62E9",
    default: 6e-3
  },
  "offBallMovement.minImprovement": {
    group: "\u65E0\u7403\u79FB\u52A8\u6536\u76CA\u4E0E\u53CD\u5E94",
    meaning: "\u65E0\u7403\u8DEF\u5F84\u9009\u62E9 \xB7 \u5F00\u59CB\u79FB\u52A8\u7684\u6700\u5C0F\u6536\u76CA\u63D0\u5347",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / V4.16\u5B9E\u9645\u8DEF\u5F84\u9009\u62E9",
    default: 2.5
  },
  "offBallMovement.reactionBase": {
    group: "\u65E0\u7403\u79FB\u52A8\u6536\u76CA\u4E0E\u53CD\u5E94",
    meaning: "\u65E0\u7403\u8DEF\u5F84\u9009\u62E9 \xB7 \u8F6C\u6362\u53CD\u5E94\u57FA\u7840\u5EF6\u8FDF",
    min: 0,
    max: 1e3,
    unit: "\u79D2",
    impact: "main.js / V4.16\u5B9E\u9645\u8DEF\u5F84\u9009\u62E9",
    default: 0.055
  },
  "offBallMovement.awarenessDelay": {
    group: "\u65E0\u7403\u79FB\u52A8\u6536\u76CA\u4E0E\u53CD\u5E94",
    meaning: "\u65E0\u7403\u8DEF\u5F84\u9009\u62E9 \xB7 \u610F\u8BC6\u4E0D\u8DB3\u7684\u53CD\u5E94\u5EF6\u8FDF",
    min: 0,
    max: 1e3,
    unit: "\u79D2",
    impact: "main.js / V4.16\u5B9E\u9645\u8DEF\u5F84\u9009\u62E9",
    default: 8e-3
  },
  "offBallMovement.postReaction": {
    group: "\u65E0\u7403\u79FB\u52A8\u6536\u76CA\u4E0E\u53CD\u5E94",
    meaning: "\u65E0\u7403\u8DEF\u5F84\u9009\u62E9 \xB7 \u8F6C\u6362\u540E\u7684\u989D\u5916\u5EF6\u8FDF",
    min: 0,
    max: 1e3,
    unit: "\u79D2",
    impact: "main.js / V4.16\u5B9E\u9645\u8DEF\u5F84\u9009\u62E9",
    default: 0.04
  },
  "tackleChoice.dangerDistance": {
    group: "\u4E0A\u62A2\u98CE\u9669\u4E0E\u6536\u76CA",
    meaning: "\u62A2\u65AD\u9009\u62E9 \xB7 \u5371\u9669\u8DDD\u79BB\u53C2\u7167",
    min: 1e-6,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / V4.17\u62A2\u65AD\u51B3\u7B56",
    default: 60
  },
  "tackleChoice.rewardBase": {
    group: "\u4E0A\u62A2\u98CE\u9669\u4E0E\u6536\u76CA",
    meaning: "\u62A2\u65AD\u9009\u62E9 \xB7 \u65AD\u7403\u57FA\u7840\u6536\u76CA",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / V4.17\u62A2\u65AD\u51B3\u7B56",
    default: 14
  },
  "tackleChoice.dangerReward": {
    group: "\u4E0A\u62A2\u98CE\u9669\u4E0E\u6536\u76CA",
    meaning: "\u62A2\u65AD\u9009\u62E9 \xB7 \u5371\u9669\u533A\u65AD\u7403\u6536\u76CA",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / V4.17\u62A2\u65AD\u51B3\u7B56",
    default: 18
  },
  "tackleChoice.failureBase": {
    group: "\u4E0A\u62A2\u98CE\u9669\u4E0E\u6536\u76CA",
    meaning: "\u62A2\u65AD\u9009\u62E9 \xB7 \u5931\u8D25\u57FA\u7840\u6210\u672C",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / V4.17\u62A2\u65AD\u51B3\u7B56",
    default: 13
  },
  "tackleChoice.fatigueCost": {
    group: "\u4E0A\u62A2\u98CE\u9669\u4E0E\u6536\u76CA",
    meaning: "\u62A2\u65AD\u9009\u62E9 \xB7 \u75B2\u52B3\u6210\u672C",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / V4.17\u62A2\u65AD\u51B3\u7B56",
    default: 8
  },
  "tackleChoice.exposureCost": {
    group: "\u4E0A\u62A2\u98CE\u9669\u4E0E\u6536\u76CA",
    meaning: "\u62A2\u65AD\u9009\u62E9 \xB7 \u79BB\u4F4D\u6210\u672C",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / V4.17\u62A2\u65AD\u51B3\u7B56",
    default: 5
  },
  "tackleChoice.exposureDistance": {
    group: "\u4E0A\u62A2\u98CE\u9669\u4E0E\u6536\u76CA",
    meaning: "\u62A2\u65AD\u9009\u62E9 \xB7 \u79BB\u4F4D\u8DDD\u79BB\u53C2\u7167",
    min: 1e-6,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / V4.17\u62A2\u65AD\u51B3\u7B56",
    default: 40
  },
  "tackleChoice.defendBonus": {
    group: "\u4E0A\u62A2\u98CE\u9669\u4E0E\u6536\u76CA",
    meaning: "\u62A2\u65AD\u9009\u62E9 \xB7 \u9632\u5B88\u6218\u672F\u5956\u52B1",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / V4.17\u62A2\u65AD\u51B3\u7B56",
    default: 2
  },
  "tackleChoice.minimumUtility": {
    group: "\u4E0A\u62A2\u98CE\u9669\u4E0E\u6536\u76CA",
    meaning: "\u62A2\u65AD\u9009\u62E9 \xB7 \u51B3\u5B9A\u4E0A\u62A2\u7684\u6700\u5C0F\u51C0\u6536\u76CA",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / V4.17\u62A2\u65AD\u51B3\u7B56",
    default: 2
  },
  "tackleChoice.penaltyFoulCost": {
    group: "\u4E0A\u62A2\u98CE\u9669\u4E0E\u6536\u76CA",
    meaning: "\u62A2\u65AD\u9009\u62E9 \xB7 \u7981\u533A\u72AF\u89C4\u6210\u672C",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / V4.17\u62A2\u65AD\u51B3\u7B56",
    default: 24
  },
  "tackleChoice.ordinaryFoulCost": {
    group: "\u4E0A\u62A2\u98CE\u9669\u4E0E\u6536\u76CA",
    meaning: "\u62A2\u65AD\u9009\u62E9 \xB7 \u666E\u901A\u72AF\u89C4\u6210\u672C",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / V4.17\u62A2\u65AD\u51B3\u7B56",
    default: 10
  },
  "tackleChoice.yellowFoulCost": {
    group: "\u4E0A\u62A2\u98CE\u9669\u4E0E\u6536\u76CA",
    meaning: "\u62A2\u65AD\u9009\u62E9 \xB7 \u5DF2\u6709\u9EC4\u724C\u7684\u989D\u5916\u6210\u672C",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / V4.17\u62A2\u65AD\u51B3\u7B56",
    default: 12
  },
  "main.ranges.passBase": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u884C\u52A8\u8303\u56F4 \xB7 \u4F20\u7403\u57FA\u7840\u8DDD\u79BB",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 12
  },
  "main.ranges.passAbility": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u884C\u52A8\u8303\u56F4 \xB7 \u4F20\u7403\u6BCF\u70B9\u80FD\u529B\u8DDD\u79BB\u589E\u91CF",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.48
  },
  "main.ranges.shotBase": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u884C\u52A8\u8303\u56F4 \xB7 \u5C04\u95E8\u57FA\u7840\u8DDD\u79BB",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 12
  },
  "main.ranges.shotAbility": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u884C\u52A8\u8303\u56F4 \xB7 \u5C04\u95E8\u6BCF\u70B9\u80FD\u529B\u8DDD\u79BB\u589E\u91CF",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.42
  },
  "main.choice.randomBreak": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u9009\u62E9\u8BC4\u5206 \xB7 \u540C\u5206\u5019\u9009\u7684\u968F\u673A\u5C55\u5F00",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 2.5
  },
  "main.choice.laneBonus": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u9009\u62E9\u8BC4\u5206 \xB7 \u7B26\u5408\u4E3B\u653B\u65B9\u5411\u5956\u52B1",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 11
  },
  "main.choice.otherLaneCost": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u9009\u62E9\u8BC4\u5206 \xB7 \u504F\u79BB\u4E3B\u653B\u65B9\u5411\u6210\u672C",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.45
  },
  "main.personality.passBonus": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u539F\u6709\u504F\u597D\u8BC4\u5206 \xB7 \u559C\u6B22\u4F20\u7403\u5956\u52B1",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 10
  },
  "main.personality.shootLegacyBonus": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u539F\u6709\u504F\u597D\u8BC4\u5206 \xB7 \u539F\u5C42\u559C\u6B22\u5C04\u95E8\u5956\u52B1",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 14
  },
  "main.personality.dribbleBonus": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u539F\u6709\u504F\u597D\u8BC4\u5206 \xB7 \u559C\u6B22\u5E26\u7403\u5956\u52B1",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 10
  },
  "main.personality.leadingShoot": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u539F\u6709\u504F\u597D\u8BC4\u5206 \xB7 \u9886\u5148\u7EE7\u7EED\u5C04\u95E8\u5956\u52B1",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 9
  },
  "main.personality.leadingAdvance": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u539F\u6709\u504F\u597D\u8BC4\u5206 \xB7 \u9886\u5148\u7EE7\u7EED\u63A8\u8FDB\u5956\u52B1",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 7
  },
  "main.personality.leadingSafePass": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u539F\u6709\u504F\u597D\u8BC4\u5206 \xB7 \u9886\u5148\u5B89\u5168\u4F20\u7403\u5956\u52B1",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 11
  },
  "main.personality.leadingSafeCarry": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u539F\u6709\u504F\u597D\u8BC4\u5206 \xB7 \u9886\u5148\u5B89\u5168\u5E26\u7403\u5956\u52B1",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 4
  },
  "main.personality.leadingSpreadMax": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u539F\u6709\u504F\u597D\u8BC4\u5206 \xB7 \u9886\u5148\u627E\u7A7A\u95F4\u5956\u52B1\u4E0A\u9650",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 14
  },
  "main.personality.leadingSpreadWeight": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u539F\u6709\u504F\u597D\u8BC4\u5206 \xB7 \u9886\u5148\u627E\u7A7A\u95F4\u5956\u52B1\u7CFB\u6570",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.5
  },
  "main.shotDecision.maxDepth": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u539F\u6709\u5C04\u95E8\u5019\u9009\u8BC4\u5206 \xB7 \u5019\u9009\u6700\u8FDC\u7EB5\u6DF1",
    min: 1e-6,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 38
  },
  "main.shotDecision.opportunity": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u539F\u6709\u5C04\u95E8\u5019\u9009\u8BC4\u5206 \xB7 \u4F4D\u7F6E\u673A\u4F1A\u6743\u91CD",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 58
  },
  "main.shotDecision.central": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u539F\u6709\u5C04\u95E8\u5019\u9009\u8BC4\u5206 \xB7 \u4E2D\u592E\u89D2\u5EA6\u6743\u91CD",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 10
  },
  "main.shotDecision.ability": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u539F\u6709\u5C04\u95E8\u5019\u9009\u8BC4\u5206 \xB7 \u80FD\u529B",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.18
  },
  "main.shotDecision.blockerCost": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u539F\u6709\u5C04\u95E8\u5019\u9009\u8BC4\u5206 \xB7 \u6BCF\u540D\u5C01\u5835\u8005\u6210\u672C",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 15
  },
  "main.carryDecision.open": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5E26\u7403\u5019\u9009\u8BC4\u5206 \xB7 \u7A7A\u4F4D\u6743\u91CD",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.7
  },
  "main.carryDecision.dribbling": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5E26\u7403\u5019\u9009\u8BC4\u5206 \xB7 \u76D8\u5E26",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.3
  },
  "main.carryDecision.carrying": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5E26\u7403\u5019\u9009\u8BC4\u5206 \xB7 \u5E26\u7403\u901F\u5EA6\u6743\u91CD",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.2
  },
  "main.carryDecision.nearbyCost": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5E26\u7403\u5019\u9009\u8BC4\u5206 \xB7 \u9644\u8FD1\u5BF9\u624B\u6210\u672C",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 14
  },
  "main.passDecision.receiverDribbling": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u4F20\u7403\u5019\u9009\u8BC4\u5206 \xB7 \u63A5\u7403\u961F\u5458\u76D8\u5E26\u6743\u91CD",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.25
  },
  "main.passDecision.receiverRunning": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u4F20\u7403\u5019\u9009\u8BC4\u5206 \xB7 \u63A5\u7403\u961F\u5458\u65E0\u7403\u901F\u5EA6\u6743\u91CD",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.12
  },
  "main.passDecision.receiverOpen": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u4F20\u7403\u5019\u9009\u8BC4\u5206 \xB7 \u63A5\u7403\u70B9\u7A7A\u4F4D\u6743\u91CD",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.45
  },
  "main.passDecision.passing": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u4F20\u7403\u5019\u9009\u8BC4\u5206 \xB7 \u4F20\u7403\u80FD\u529B\u6743\u91CD",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.35
  },
  "main.passDecision.progress": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u4F20\u7403\u5019\u9009\u8BC4\u5206 \xB7 \u5411\u524D\u8FDB\u5EA6\u5956\u52B1",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 1.2
  },
  "main.passDecision.risk": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u4F20\u7403\u5019\u9009\u8BC4\u5206 \xB7 \u7EBF\u8DEF\u98CE\u9669\u6210\u672C",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 30
  },
  "main.passDecision.distance": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u4F20\u7403\u5019\u9009\u8BC4\u5206 \xB7 \u7EBF\u8DEF\u8DDD\u79BB\u6210\u672C",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.35
  },
  "main.passDecision.spaceOpen": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u4F20\u7403\u5019\u9009\u8BC4\u5206 \xB7 \u4F20\u7A7A\u4F4D\u7684\u7A7A\u95F4\u6743\u91CD",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 1
  },
  "main.passDecision.spaceRunning": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u4F20\u7403\u5019\u9009\u8BC4\u5206 \xB7 \u4F20\u7A7A\u4F4D\u7684\u63A5\u7403\u901F\u5EA6\u6743\u91CD",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.18
  },
  "main.passDecision.spaceRole": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u4F20\u7403\u5019\u9009\u8BC4\u5206 \xB7 \u4F20\u7A7A\u4F4D\u7684\u4F4D\u7F6E\u503E\u5411\u6743\u91CD",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.45
  },
  "main.passDecision.spacePassing": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u4F20\u7403\u5019\u9009\u8BC4\u5206 \xB7 \u4F20\u7A7A\u4F4D\u7684\u4F20\u7403\u80FD\u529B\u6743\u91CD",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.3
  },
  "main.passDecision.spaceProgress": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u4F20\u7403\u5019\u9009\u8BC4\u5206 \xB7 \u4F20\u7A7A\u4F4D\u7684\u63A8\u8FDB\u5956\u52B1",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.65
  },
  "main.passDecision.spaceDistance": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u4F20\u7403\u5019\u9009\u8BC4\u5206 \xB7 \u4F20\u7A7A\u4F4D\u7684\u8DDD\u79BB\u6210\u672C",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.3
  },
  "main.passDecision.spacePenalty": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u4F20\u7403\u5019\u9009\u8BC4\u5206 \xB7 \u4F20\u7A7A\u4F4D\u7684\u57FA\u7840\u6210\u672C",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 8
  },
  "main.protect.control": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u539F\u5730\u62A4\u7403\u8BC4\u5206 \xB7 \u505C\u7403",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.35
  },
  "main.protect.dribbling": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u539F\u5730\u62A4\u7403\u8BC4\u5206 \xB7 \u76D8\u5E26",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.22
  },
  "main.protect.strength": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u539F\u5730\u62A4\u7403\u8BC4\u5206 \xB7 \u8EAB\u4F53",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.12
  },
  "main.protect.baseCost": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u539F\u5730\u62A4\u7403\u8BC4\u5206 \xB7 \u57FA\u7840\u6210\u672C",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 12
  },
  "main.protect.adjacentCost": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u539F\u5730\u62A4\u7403\u8BC4\u5206 \xB7 \u76F8\u90BB\u9632\u5B88\u8005\u6210\u672C",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 3
  },
  "main.protect.crowdingCost": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u539F\u5730\u62A4\u7403\u8BC4\u5206 \xB7 \u4E24\u540D\u76F8\u90BB\u9632\u5B88\u8005\u989D\u5916\u6210\u672C",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 40
  },
  "main.process.shotRisk": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u9009\u62E9\u540E\u5904\u7406 \xB7 \u5C04\u95E8\u98CE\u9669\u6210\u672C",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 18
  },
  "main.process.passRisk": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u9009\u62E9\u540E\u5904\u7406 \xB7 \u4F20\u7403\u98CE\u9669\u6210\u672C",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 16
  },
  "main.process.longShotDistance": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u9009\u62E9\u540E\u5904\u7406 \xB7 \u8FDC\u5C04\u989D\u5916\u6210\u672C\u8D77\u70B9",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 24
  },
  "main.process.longShotCost": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u9009\u62E9\u540E\u5904\u7406 \xB7 \u8FDC\u5C04\u989D\u5916\u6210\u672C",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 1.3
  },
  "main.process.protectRepeatMax": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u9009\u62E9\u540E\u5904\u7406 \xB7 \u8FDE\u7EED\u62A4\u7403\u6263\u5206\u4E0A\u9650",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 60
  },
  "main.process.protectRepeatCost": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u9009\u62E9\u540E\u5904\u7406 \xB7 \u6BCF\u6B21\u8FDE\u7EED\u62A4\u7403\u6263\u5206",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 18
  },
  "main.passScatter.base": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u4F20\u7403\u504F\u5DEE \xB7 \u57FA\u7840\u503C",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.45
  },
  "main.passScatter.quality": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u4F20\u7403\u504F\u5DEE \xB7 \u6267\u884C\u8D28\u91CF",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 10
  },
  "main.passScatter.distance": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u4F20\u7403\u504F\u5DEE \xB7 \u7EBF\u8DEF\u8DDD\u79BB\u6210\u672C",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.025
  },
  "main.passScatter.min": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u4F20\u7403\u504F\u5DEE \xB7 \u4E0B\u9650",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.65
  },
  "main.passScatter.max": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u4F20\u7403\u504F\u5DEE \xB7 \u4E0A\u9650",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 11
  },
  "main.passScatter.minShare": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u4F20\u7403\u504F\u5DEE \xB7 \u504F\u5DEE\u57FA\u7840\u6BD4\u4F8B",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.12
  },
  "main.passScatter.share": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u4F20\u7403\u504F\u5DEE \xB7 \u6BD4\u4F8B\u7CFB\u6570",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.88
  },
  "main.keeperCatch.base": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u6251\u6551\u540E\u6536\u7403 \xB7 \u57FA\u7840\u503C",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.8
  },
  "main.keeperCatch.reference": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u6251\u6551\u540E\u6536\u7403 \xB7 \u53C2\u7167\u80FD\u529B",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 65
  },
  "main.keeperCatch.goalkeeping": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u6251\u6551\u540E\u6536\u7403 \xB7 \u5B88\u95E8\u80FD\u529B\u7CFB\u6570",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 4e-3
  },
  "main.keeperCatch.control": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u6251\u6551\u540E\u6536\u7403 \xB7 \u505C\u7403",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 2e-3
  },
  "main.keeperCatch.fastSpeed": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u6251\u6551\u540E\u6536\u7403 \xB7 \u9AD8\u901F\u7403\u98CE\u9669\u8D77\u70B9",
    min: 0,
    max: 1e3,
    unit: "\u7C73/\u79D2",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 22
  },
  "main.keeperCatch.speedCost": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u6251\u6551\u540E\u6536\u7403 \xB7 \u6765\u7403\u901F\u5EA6\u6210\u672C",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.026
  },
  "main.keeperCatch.bendCost": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u6251\u6551\u540E\u6536\u7403 \xB7 \u66F2\u7EBF\u7403\u6210\u672C",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.012
  },
  "main.keeperCatch.min": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u6251\u6551\u540E\u6536\u7403 \xB7 \u4E0B\u9650",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.2
  },
  "main.keeperCatch.max": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u6251\u6551\u540E\u6536\u7403 \xB7 \u4E0A\u9650",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.94
  },
  "main.contactAnimation.feint": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u52A8\u4F5C\u5206\u652F\u6761\u4EF6 \xB7 \u542F\u52A8\u5047\u52A8\u4F5C\u7684\u76D8\u5E26\u9608\u503C",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 60
  },
  "main.contactAnimation.slide": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u52A8\u4F5C\u5206\u652F\u6761\u4EF6 \xB7 \u94F2\u7403\u989D\u5916\u98CE\u9669",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 65
  },
  "main.contactAnimation.slideAbilityGap": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u52A8\u4F5C\u5206\u652F\u6761\u4EF6 \xB7 \u94F2\u7403\u80FD\u529B\u5DEE\u6761\u4EF6",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 6
  },
  "main.contest.weights.tackleAttack.dribbling": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u65E7\u5F0F\u63A7\u7403\u6743\u91CD \xB7 \u76D8\u5E26",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.45
  },
  "main.contest.weights.tackleAttack.control": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u65E7\u5F0F\u63A7\u7403\u6743\u91CD \xB7 \u505C\u7403",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.2
  },
  "main.contest.weights.tackleAttack.strength": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u65E7\u5F0F\u63A7\u7403\u6743\u91CD \xB7 \u8EAB\u4F53",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.2
  },
  "main.contest.weights.tackleAttack.awareness": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u65E7\u5F0F\u63A7\u7403\u6743\u91CD \xB7 \u610F\u8BC6",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.15
  },
  "main.contest.weights.tackleDefence.pressing": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u65E7\u5F0F\u62A2\u65AD\u6743\u91CD \xB7 \u62A2\u65AD\u80FD\u529B",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.55
  },
  "main.contest.weights.tackleDefence.awareness": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u65E7\u5F0F\u62A2\u65AD\u6743\u91CD \xB7 \u610F\u8BC6",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.25
  },
  "main.contest.weights.tackleDefence.strength": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u65E7\u5F0F\u62A2\u65AD\u6743\u91CD \xB7 \u8EAB\u4F53",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.2
  },
  "main.contest.weights.header.heading": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u5934\u7403 \xB7 heading",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.65
  },
  "main.contest.weights.header.strength": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u5934\u7403 \xB7 \u8EAB\u4F53",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.2
  },
  "main.contest.weights.header.awareness": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u5934\u7403 \xB7 \u610F\u8BC6",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.15
  },
  "main.contest.weights.volley.shooting": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u51CC\u7A7A \xB7 \u5C04\u95E8\u6A21\u578B",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.55
  },
  "main.contest.weights.volley.control": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u51CC\u7A7A \xB7 \u505C\u7403",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.3
  },
  "main.contest.weights.volley.awareness": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u51CC\u7A7A \xB7 \u610F\u8BC6",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.15
  },
  "main.contest.weights.passer.passing": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u4F20\u7403\u8005 \xB7 \u4F20\u7403\u80FD\u529B\u6743\u91CD",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.75
  },
  "main.contest.weights.passer.awareness": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u4F20\u7403\u8005 \xB7 \u610F\u8BC6",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.25
  },
  "main.contest.weights.receiver.control": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u63A5\u7403\u8005 \xB7 \u505C\u7403",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.65
  },
  "main.contest.weights.receiver.awareness": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u63A5\u7403\u8005 \xB7 \u610F\u8BC6",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.25
  },
  "main.contest.weights.receiver.dribbling": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u63A5\u7403\u8005 \xB7 \u76D8\u5E26",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.1
  },
  "main.contest.weights.keeperPass.goalkeeping": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u95E8\u5C06\u5904\u7406\u4F20\u7403 \xB7 \u5B88\u95E8\u80FD\u529B\u7CFB\u6570",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.75
  },
  "main.contest.weights.keeperPass.awareness": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u95E8\u5C06\u5904\u7406\u4F20\u7403 \xB7 \u610F\u8BC6",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.25
  },
  "main.contest.weights.intercept.pressing": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u62E6\u622A \xB7 \u62A2\u65AD\u80FD\u529B",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.55
  },
  "main.contest.weights.intercept.awareness": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u62E6\u622A \xB7 \u610F\u8BC6",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.35
  },
  "main.contest.weights.intercept.control": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u62E6\u622A \xB7 \u505C\u7403",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.1
  },
  "main.contest.weights.keeperSave.goalkeeping": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u6251\u6551 \xB7 \u5B88\u95E8\u80FD\u529B\u7CFB\u6570",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.7
  },
  "main.contest.weights.keeperSave.awareness": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u6251\u6551 \xB7 \u610F\u8BC6",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.2
  },
  "main.contest.weights.keeperSave.control": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u6251\u6551 \xB7 \u505C\u7403",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.1
  },
  "main.contest.weights.headerShot.heading": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u5934\u7403\u653B\u95E8 \xB7 heading",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.75
  },
  "main.contest.weights.headerShot.strength": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u5934\u7403\u653B\u95E8 \xB7 \u8EAB\u4F53",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.1
  },
  "main.contest.weights.headerShot.awareness": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u5934\u7403\u653B\u95E8 \xB7 \u610F\u8BC6",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.15
  },
  "main.contest.weights.footShot.shooting": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u811A\u5C04 \xB7 \u5C04\u95E8\u6A21\u578B",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.75
  },
  "main.contest.weights.footShot.control": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u811A\u5C04 \xB7 \u505C\u7403",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.1
  },
  "main.contest.weights.footShot.awareness": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u811A\u5C04 \xB7 \u610F\u8BC6",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.15
  },
  "main.contest.weights.block.pressing": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u5C01\u5835 \xB7 \u62A2\u65AD\u80FD\u529B",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.55
  },
  "main.contest.weights.block.awareness": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u5C01\u5835 \xB7 \u610F\u8BC6",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.3
  },
  "main.contest.weights.block.strength": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u5C01\u5835 \xB7 \u8EAB\u4F53",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.15
  },
  "main.contest.weights.keeperLoose.goalkeeping": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u95E8\u5C06\u4E89\u677E\u7403 \xB7 \u5B88\u95E8\u80FD\u529B\u7CFB\u6570",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.6
  },
  "main.contest.weights.keeperLoose.control": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u95E8\u5C06\u4E89\u677E\u7403 \xB7 \u505C\u7403",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.25
  },
  "main.contest.weights.keeperLoose.awareness": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u95E8\u5C06\u4E89\u677E\u7403 \xB7 \u610F\u8BC6",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.15
  },
  "main.contest.weights.keeperClaim.goalkeeping": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u95E8\u5C06\u51FA\u51FB\u6536\u7403 \xB7 \u5B88\u95E8\u80FD\u529B\u7CFB\u6570",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.65
  },
  "main.contest.weights.keeperClaim.control": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u95E8\u5C06\u51FA\u51FB\u6536\u7403 \xB7 \u505C\u7403",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.25
  },
  "main.contest.weights.keeperClaim.awareness": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u95E8\u5C06\u51FA\u51FB\u6536\u7403 \xB7 \u610F\u8BC6",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.1
  },
  "main.contest.weights.claim.control": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u51FA\u51FB\u4E89\u7403 \xB7 \u505C\u7403",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.6
  },
  "main.contest.weights.claim.awareness": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u51FA\u51FB\u4E89\u7403 \xB7 \u610F\u8BC6",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.25
  },
  "main.contest.weights.claim.strength": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u51FA\u51FB\u4E89\u7403 \xB7 \u8EAB\u4F53",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.15
  },
  "main.contest.weights.loose.control": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u677E\u7403 \xB7 \u505C\u7403",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.45
  },
  "main.contest.weights.loose.awareness": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u677E\u7403 \xB7 \u610F\u8BC6",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.3
  },
  "main.contest.weights.loose.strength": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u80FD\u529B\u6743\u91CD \xB7 \u677E\u7403 \xB7 \u8EAB\u4F53",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.25
  },
  "main.contest.variation": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u968F\u673A\u53D1\u6325\u5C55\u5F00",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 14
  },
  "main.contest.badRollChance": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u4E25\u91CD\u5931\u8BEF\u6982\u7387",
    min: 0,
    max: 1,
    unit: "\u6BD4\u4F8B / \u6982\u7387",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 0.025
  },
  "main.contest.badRollCost": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u4E25\u91CD\u5931\u8BEF\u6263\u5206",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 24
  },
  "main.contest.keeperBonus": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u95E8\u5C06\u9644\u52A0\u5206",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 3
  },
  "main.contest.arrivalCost": {
    group: "\u73B0\u6709\u9009\u62E9\u3001\u63A7\u7403\u53CA\u5BF9\u6297\u53C2\u6570",
    meaning: "\u4E3B\u6D41\u7A0B \xB7 \u5176\u4ED6\u65E7\u5F0F\u5BF9\u6297\u8BC4\u5206 \xB7 \u62B5\u8FBE\u65F6\u95F4\u6210\u672C",
    min: 0,
    max: 1e3,
    unit: "\u539F\u516C\u5F0F\u5355\u4F4D",
    impact: "main.js / \u539F\u6709\u4E8B\u4EF6\u6D41\u7A0B",
    default: 60
  }
};

// src/game/config/balance-config.js
function deepFreeze(value) {
  if (value && typeof value == "object") {
    for (let child of Object.values(value)) deepFreeze(child);
    Object.freeze(value);
  }
  return value;
}
function copy(value) {
  return JSON.parse(JSON.stringify(value));
}
function validateBalanceConfig(config) {
  let errors = [];
  function visit(reference, value, path = "") {
    if (typeof reference == "number") {
      let rule = BALANCE_SCHEMA[path];
      typeof value != "number" || !Number.isFinite(value) ? errors.push(path + ": \u5FC5\u987B\u662F\u6709\u9650\u6570\u503C") : (value < rule.min || value > rule.max) && errors.push(path + ": \u8D85\u51FA\u5408\u6CD5\u8303\u56F4 " + rule.min + "\u2013" + rule.max);
      return;
    }
    if (!value || typeof value != "object" || Array.isArray(value)) {
      errors.push(path + ": \u5FC5\u987B\u662F\u53C2\u6570\u5BF9\u8C61");
      return;
    }
    for (let key2 of Object.keys(value)) Object.hasOwn(reference, key2) || errors.push((path ? path + "." : "") + key2 + ": \u672A\u77E5\u53C2\u6570");
    for (let key2 of Object.keys(reference)) visit(reference[key2], value[key2], path ? path + "." + key2 : key2);
    typeof value.min == "number" && typeof value.max == "number" && value.min > value.max && errors.push(path + ": min \u4E0D\u5F97\u5927\u4E8E max"), Object.values(reference).every((x) => typeof x == "number") && (path.endsWith("Weights") || path.includes(".weights.")) && Math.abs(Object.values(value).reduce((a, b) => a + b, 0) - 1) > 1e-9 && errors.push(path + ": \u80FD\u529B\u6743\u91CD\u4E4B\u548C\u5FC5\u987B\u4E3A1");
  }
  visit(BALANCE_DEFAULTS, config), config?.tackle?.minProbability > config?.tackle?.maxProbability && errors.push("tackle: \u6700\u5C0F\u6982\u7387\u5927\u4E8E\u6700\u5927\u6982\u7387"), config?.ability?.movement?.minChance > config?.ability?.movement?.maxChance && errors.push("ability.movement: \u6700\u5C0F\u6982\u7387\u5927\u4E8E\u6700\u5927\u6982\u7387"), config?.shooting?.location?.minOnTarget > config?.shooting?.location?.maxOnTarget && errors.push("shooting.location: \u5C04\u6B63\u6982\u7387\u4E0A\u4E0B\u9650\u98A0\u5012"), config?.shotAim?.highMin > config?.shotAim?.highMax && errors.push("shotAim: \u6253\u9AD8\u6982\u7387\u4E0A\u4E0B\u9650\u98A0\u5012");
  let d = config?.deflection;
  return d && (!(d.backShare < d.lateralUpper) || Math.abs(d.lateralUpper - d.backShare - d.lateralShare) > 1e-9 || Math.abs(1 - d.lateralUpper - d.glancingShare) > 1e-9) && errors.push("deflection: \u53CD\u5F39\u533A\u95F4\u4E0E\u5360\u6BD4\u4E0D\u4E00\u81F4"), config?.fatigue?.minStamina > config?.fatigue?.maxStamina && errors.push("fatigue: \u4F53\u529B\u4E0A\u4E0B\u9650\u98A0\u5012"), { valid: errors.length === 0, errors };
}
function createBalanceConfig(overrides = {}) {
  let config = copy(BALANCE_DEFAULTS);
  function merge(target, patch, path = "") {
    if (!patch || typeof patch != "object" || Array.isArray(patch)) throw new TypeError(path + ": \u53C2\u6570\u8986\u76D6\u5FC5\u987B\u662F\u5BF9\u8C61");
    for (let [key2, value] of Object.entries(patch)) {
      if (!Object.hasOwn(target, key2)) throw new TypeError(path + "." + key2 + ": \u672A\u77E5\u53C2\u6570");
      target[key2] && typeof target[key2] == "object" ? merge(target[key2], value, path ? path + "." + key2 : key2) : target[key2] = value;
    }
  }
  merge(config, overrides);
  let result = validateBalanceConfig(config);
  if (!result.valid) throw new TypeError(result.errors.join("; "));
  return deepFreeze(config);
}
deepFreeze(BALANCE_DEFAULTS);
var BALANCE = createBalanceConfig();

// src/game/mental-form.js
var FORM_LEVELS = Object.freeze([-2, -1, 0, 1, 2]);
var FORM_META = Object.freeze({
  "-2": Object.freeze({ tier: -2, arrow: "\u2193\u2193", short: "\u2193\u2193\u6781\u5DEE", label: "\u6781\u5DEE (\u22122 \xB7 \u6267\u884C\u221212%)", tone: "bad2" }),
  "-1": Object.freeze({ tier: -1, arrow: "\u2193", short: "\u2193\u4F4E\u8FF7", label: "\u4F4E\u8FF7 (\u22121 \xB7 \u6267\u884C\u22126%)", tone: "bad1" }),
  0: Object.freeze({ tier: 0, arrow: "\u2192", short: "\u2192\u6B63\u5E38", label: "\u6B63\u5E38 (0 \xB7 \u6267\u884C\xB10%)", tone: "neutral" }),
  1: Object.freeze({ tier: 1, arrow: "\u2191", short: "\u2191\u826F\u597D", label: "\u826F\u597D (+1 \xB7 \u6267\u884C+6%)", tone: "good1" }),
  2: Object.freeze({ tier: 2, arrow: "\u2191\u2191", short: "\u2191\u2191\u706B\u70ED", label: "\u706B\u70ED (+2 \xB7 \u6267\u884C+12%)", tone: "good2" })
});

// src/game/ability-engine.js
var profiles = PLAYER_DATA.attributes;

// src/game/competition/fixture.js
var mentalById = new Map([
  [8, 5, 9, 6, 5, 10, 8, 7, 7, 8, 4, 8, 8, 8, 9, 6],
  [6, 6, 8, 5, 6, 7, 6, 6, 3, 7, 6, 5, 3, 2, 8, 6],
  [7, 4, 9, 6, 7, 8, 7, 6, 4, 7, 7, 7, 4, 7, 10, 6],
  [9, 7, 8, 6, 5, 9, 8, 7, 7, 9, 4, 7, 8, 4, 8, 7],
  [7, 4, 7, 5, 4, 6, 8, 6, 6, 7, 3, 7, 7, 6, 7, 5],
  [7, 7, 8, 6, 7, 7, 8, 7, 4, 7, 7, 6, 4, 3, 9, 6],
  [7, 5, 9, 6, 7, 8, 9, 7, 4, 8, 7, 8, 4, 8, 8, 6],
  [7, 6, 7, 5, 4, 8, 6, 6, 6, 7, 3, 5, 7, 2, 7, 6]
].flatMap((team, i) => team.map((m, j) => ["club-" + (i + 2) + "-" + (j + 1), m]))), surnames = "\u9648\u6797\u5434\u8BB8\u53F6\u5468\u5510\u5F90\u9646\u59DA\u6C88\u8521\u65B9\u8D75\u6881\u90D1", given = ["\u5609\u5B81", "\u666F\u884C", "\u4E00\u5E06", "\u8FDC\u822A", "\u660E\u5DDD", "\u601D\u9F50", "\u7ACB\u8A00", "\u77E5\u8FDC", "\u4E91\u821F", "\u5929\u6717", "\u6E05\u626C", "\u661F\u91CE", "\u5955\u8FB0", "\u4EA6\u98DE", "\u677E\u6D9B", "\u5357\u5C71"];
function clubPlayer(club, num) {
  let src = PLAYER_ENTITIES[(club + Math.floor(club / 2) * (num % 2)) % 2][num - 1];
  if (club < 2) return src;
  let attributes = src.attributes.map((v, i) => Math.min(10, Math.max(1, v + (club * 7 + num * 3 + i * 5 + Math.floor(i * num / 3)) % 3 - 1))), entityId = "club-" + club + "-" + num;
  attributes[9] = mentalById.get(entityId) ?? attributes[9];
  let summary = src.archetypeLabel + "\uFF0C\u7CBE\u795E" + attributes[9] + "\u3002";
  return { ...src, entityId, summary, name: surnames[(num - 1 + club) % 16] + given[(num - 1 + club * 3) % 16], attributes };
}

// src/game/competition/career.js
var app = document.querySelector("#app"), status = document.querySelector("#status"), busy = !1, view = null;
function resultText(f) {
  if (f.away === null) return CLUBS[f.home] + " \u8F6E\u7A7A";
  let r = f.result;
  return CLUBS[f.home] + "\u3000" + (r ? r.home + " \u2013 " + r.away : "\u5BF9") + "\u3000" + CLUBS[f.away] + (r?.penalties ? "\uFF08\u70B9\u7403 " + r.penalties.join("\u2013") + "\uFF09" : "");
}
function render() {
  let s, signup = document.querySelector("#signup"), retry = document.querySelector("#retry");
  try {
    if (s = read(), s && (!Array.isArray(s.weeks) || !Number.isInteger(s.club) || !CLUBS[s.club] || !s.plan || !Array.isArray(s.history))) throw Error("\u5B58\u6863\u683C\u5F0F");
  } catch (error) {
    app.replaceChildren(), signup.hidden = !0, retry.hidden = !1, status.textContent = error.name === "SecurityError" ? "\u6D4F\u89C8\u5668\u9650\u5236\u4E86\u5B58\u6863\u8BBF\u95EE\u3002\u8BF7\u5141\u8BB8\u7F51\u7AD9\u5B58\u50A8\uFF0C\u6216\u7528\u72EC\u7ACB\u6D4F\u89C8\u5668\u6253\u5F00\u6B64\u9875\u3002" : "\u65E0\u6CD5\u8BFB\u53D6\u672C\u673A\u7684\u8054\u8D5B\u5B58\u6863\u3002\u539F\u5B58\u6863\u5DF2\u4FDD\u7559\u3002";
    return;
  }
  if (retry.hidden = !0, signup.hidden = !!s, app.replaceChildren(), !s) {
    document.querySelector("#start-league").disabled = busy;
    return;
  }
  let w = currentWeek(s), index = w ? s.weeks.indexOf(w) : s.weeks.length - 1, show = s.weeks[view ?? index] || s.weeks[index], my = w?.games.find((g) => g.away !== null && !g.result && [g.home, g.away].includes(s.club)), suspended = w ? Array.from({ length: 16 }, (_, i) => i + 1).filter((n) => ban(s, w.kind, s.club, n)).map((n) => n + "\u53F7 " + clubPlayer(s.club, n).name) : [], recovering = my ? Array.from({ length: 16 }, (_, i) => i + 1).map((n) => [n, availableEnergy(s, w, s.club, n)]).filter(([, v]) => v < 99.5).sort((a, b) => a[1] - b[1]).map(([n, v]) => n + "\u53F7 " + clubPlayer(s.club, n).name + " " + Math.round(v) + "%") : [];
  app.innerHTML = "<section><small>\u7B2C " + s.season + " \u8D5B\u5B63 \xB7 \u4E3B\u6559\u7EC3</small><h2>" + CLUBS[s.club] + "</h2>" + (w ? "<strong>" + label(w) + "</strong><p>" + (my ? resultText(my) : "\u672C\u8F6E\u672C\u961F\u8D5B\u7A0B\u5DF2\u5B8C\u6210\u6216\u8F6E\u7A7A") + '</p><div class="actions">' + (my ? '<button class="primary" id="play">\u6267\u6559\u672C\u573A</button>' : "") + '<button id="advance">\u6A21\u62DF\u672C\u8F6E\u5269\u4F59\u6BD4\u8D5B</button></div>' + (recovering.length ? "<p>\u8D5B\u524D\u4F53\u80FD\u672A\u6EE1\u3000" + recovering.join("\u3001") + "</p>" : "") + (suspended.length ? "<p>\u672C\u9879\u8D5B\u4E8B\u505C\u8D5B\u3000" + suspended.join("\u3001") + "</p>" : "") : "<p>\u8054\u8D5B\u51A0\u519B\u3000" + CLUBS[table(s)[0].club] + "\u3000\uFF0F\u3000\u676F\u8D5B\u51A0\u519B\u3000" + CLUBS[cupWinner(s)] + '</p><button id="next">\u8FDB\u5165\u4E0B\u4E00\u8D5B\u5B63</button>') + '</section><div class="cols"><section><div class="line"><h3>\u8D5B\u7A0B\u4E0E\u8D5B\u679C</h3><select aria-label="\u67E5\u770B\u8F6E\u6B21" id="round">' + s.weeks.map((v, i) => '<option value="' + i + '" ' + (v === show ? "selected" : "") + ">" + label(v) + "</option>").join("") + "</select></div>" + (show.games.length ? "<ul>" + show.games.map((g) => "<li>" + resultText(g) + "</li>").join("") + "</ul>" : "<p>\u4E0A\u4E00\u8F6E\u676F\u8D5B\u7ED3\u675F\u540E\u4EA7\u751F\u5BF9\u9635\u3002</p>") + "</section><section><h3>\u8054\u8D5B\u79EF\u5206\u699C</h3><table><thead><tr>" + ["\u540D\u6B21", "\u7403\u961F", "\u8D5B", "\u80DC", "\u5E73", "\u8D1F", "\u51C0\u80DC", "\u5206"].map((v) => "<th>" + v + "</th>").join("") + "</tr></thead><tbody>" + table(s).map((r, i) => "<tr " + (r.club === s.club ? 'class="mine"' : "") + ">" + [i + 1, CLUBS[r.club], r.played, r.w, r.d, r.l, r.gf - r.ga, r.pts].map((v) => "<td>" + v + "</td>").join("") + "</tr>").join("") + "</tbody></table></section></div><details><summary>\u8D5B\u5236\u4E0E\u505C\u8D5B\u89C4\u5219</summary><p>\u8054\u8D5B\u4E3B\u5BA2\u573A\u5404\u4EA4\u624B\u4E00\u6B21\u3002\u80DC 3 \u5206\uFF0C\u5E73 1 \u5206\u3002\u6392\u540D\u4F9D\u6B21\u6BD4\u8F83 \u2460 \u8054\u8D5B\u79EF\u5206\u3001\u2461 \u603B\u51C0\u80DC\u7403\u3001\u2462 \u603B\u8FDB\u7403\u3001\u2463 \u76F8\u4E92\u4EA4\u950B\u79EF\u5206\u3001\u2464 \u76F8\u4E92\u4EA4\u950B\u51C0\u80DC\u7403\u3001\u2465 \u76F8\u4E92\u4EA4\u950B\u8FDB\u7403\u3001\u2466 \u8054\u8D5B\u603B\u80DC\u573A\u3001\u2467 \u56FA\u5B9A\u7403\u961F\u7F16\u53F7\uFF08\u5C0F\u53F7\u4F18\u5148\uFF09\u3002\u524D\u4E09\u9879\u76F8\u540C\u7684\u7403\u961F\u7EC4\u6210\u4E00\u7EC4\uFF0C\u7B2C \u2463 \u81F3 \u2465 \u9879\u53EA\u7EDF\u8BA1\u8FD9\u7EC4\u7403\u961F\u4E4B\u95F4\u5DF2\u7ED3\u675F\u7684\u8054\u8D5B\u6BD4\u8D5B\u3002\u676F\u8D5B\u5355\u573A\u6DD8\u6C70\uFF0C\u6253\u5E73\u76F4\u63A5\u70B9\u7403\u3002</p><p>\u8054\u8D5B\u7D2F\u8BA1\u4E94\u573A\u9886\u9EC4\u505C\u4E0B\u4E00\u573A\u8054\u8D5B\u3002\u540C\u573A\u4E24\u9EC4\u6309\u7EA2\u724C\u5904\u7406\uFF1B\u4E24\u9879\u8D5B\u4E8B\u7684\u7EA2\u724C\u5404\u505C\u672C\u9879\u8D5B\u4E8B\u4E0B\u4E00\u573A\uFF0C\u8F6E\u7A7A\u4E0D\u62B5\u505C\u8D5B\u3002\u4E2D\u573A\u6062\u590D\u4E0A\u534A\u573A\u6D88\u8017\u7684 25%\u3002\u8054\u8D5B\u548C\u676F\u8D5B\u5171\u7528\u4F53\u80FD\uFF0C\u6BCF\u5929\u6062\u590D 7.5 \u70B9\uFF0C\u6700\u9AD8 100\u3002\u8054\u8D5B\u95F4\u9694 7 \u5929\uFF0C\u676F\u8D5B\u5B89\u6392\u5728\u8054\u8D5B\u540E\u7B2C 3 \u5929\u3002</p><p>\u6BCF\u573A\u7ED3\u675F\u540E\u81EA\u52A8\u4FDD\u5B58\u8D5B\u679C\u3002\u4E2D\u9014\u79BB\u5F00\u672A\u5B8C\u6210\u7684\u6BD4\u8D5B\uFF0C\u4E0B\u6B21\u4ECE\u8D5B\u524D\u5F00\u59CB\u3002</p></details>" + (s.history.length ? "<section><h3>\u5386\u5C4A\u51A0\u519B</h3>" + s.history.map((h) => "<p>\u7B2C " + h.season + " \u8D5B\u5B63\u3000\u8054\u8D5B " + CLUBS[h.league] + "\u3000\u676F\u8D5B " + CLUBS[h.cup] + "</p>").join("") + "</section>" : ""), my && (document.querySelector("#play").onclick = () => location.assign("./index.html?season=" + s.season + "&fixture=" + encodeURIComponent(my.id))), document.querySelector("#round").onchange = (e) => {
    view = Number(e.target.value), render();
  }, app.querySelectorAll("button").forEach((b) => b.disabled = busy);
}
async function simulateOne(season, week, fixture) {
  let worker = new Worker("./career-worker.js", { type: "module" });
  try {
    return await new Promise((resolve, reject) => {
      worker.onerror = (e) => reject(Error(e.message)), worker.onmessage = (e) => e.data.error ? reject(Error(e.data.error)) : resolve(e.data.result), worker.postMessage({ season, week, fixture });
    });
  } finally {
    worker.terminate();
  }
}
async function advance() {
  let season = read(), week = currentWeek(season), games = week.games.filter((f) => f.away !== null && !f.result);
  for (let [i, fixture] of games.entries()) {
    status.textContent = label(week) + " \xB7 \u6B63\u5728\u6F14\u7B97 " + (i + 1) + "\uFF0F" + games.length + "\u3000" + resultText(fixture);
    let before = read();
    if (before.season !== season.season || currentWeek(before)?.kind !== week.kind || currentWeek(before)?.round !== week.round) break;
    if (currentWeek(before).games.find((g) => g.id === fixture.id).result) continue;
    let result = await simulateOne(before, week, fixture);
    await change((s) => s.season === season.season && recordResult(s, fixture.id, result) ? s : null), render();
  }
  view = null, status.textContent = label(week) + "\u5DF2\u5B8C\u6210\uFF0C\u8D5B\u679C\u5DF2\u4FDD\u5B58\u3002";
}
app.addEventListener("click", async (e) => {
  let b = e.target.closest("button");
  if (!(!b || busy || b.id === "play")) {
    busy = !0, b.disabled = !0;
    try {
      b.id === "advance" ? (render(), await advance()) : b.id === "next" && (view = null, await change((s) => currentWeek(s) ? null : createSeason(s.club, Math.random, s)));
    } catch (error) {
      status.textContent = "\u64CD\u4F5C\u672A\u5B8C\u6210\uFF1A" + error.message + "\u3002\u5DF2\u5B8C\u6210\u7684\u573A\u6B21\u5DF2\u4FDD\u5B58\uFF0C\u53EF\u4EE5\u7EE7\u7EED\u3002";
    } finally {
      busy = !1, render();
    }
  }
});
var clubSelect = document.querySelector("#club");
CLUBS.forEach((name, id) => clubSelect.add(new Option(name, String(id))));
document.querySelector("#club-form").addEventListener("submit", async (event) => {
  if (event.preventDefault(), !(busy || clubSelect.value === "")) {
    busy = !0, document.querySelector("#start-league").disabled = !0;
    try {
      await change((s) => s || createSeason(Number(clubSelect.value))), status.textContent = "";
    } catch {
      status.textContent = "\u8054\u8D5B\u672A\u80FD\u5F00\u6863\u3002\u8BF7\u786E\u8BA4\u6B64\u6D4F\u89C8\u5668\u5141\u8BB8\u7F51\u7AD9\u4FDD\u5B58\u6570\u636E\uFF0C\u7136\u540E\u91CD\u8BD5\u3002";
    } finally {
      busy = !1, render();
    }
  }
});
status.textContent = "";
window.addEventListener("storage", render);
render();
