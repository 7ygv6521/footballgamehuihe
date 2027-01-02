// src/game/data/player-entities.js
var OBEY_COACHABILITY = Object.freeze({ "-2": 0.15, "-1": 0.35, 0: 0.55, 1: 0.75, 2: 0.92 });
function entity({
  entityId,
  side,
  num,
  name,
  age: age3,
  foot,
  primaryPos,
  secondaryPos,
  marketValueM,
  wageK,
  archetypeId,
  archetypeLabel,
  summary,
  attributes,
  preferences: preferences2,
  habit,
  leading
}) {
  let xObey = Math.max(-2, Math.min(2, Math.round(preferences2.xObey ?? 0))), coachability = OBEY_COACHABILITY[String(xObey)] ?? 0.55;
  return Object.freeze({
    entityId,
    side,
    num,
    name,
    age: age3,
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
      xBall: preferences2.xBall ?? 0,
      xRisk: preferences2.xRisk ?? 0,
      xFinish: preferences2.xFinish ?? 0,
      xRun: preferences2.xRun ?? 0,
      xDefense: preferences2.xDefense ?? 0,
      xWidth: preferences2.xWidth ?? 0,
      xObey,
      xTough: preferences2.xTough ?? 0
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

// src/game/competition/roster.js
var mentalById = new Map([
  [8, 5, 9, 6, 5, 10, 8, 7, 7, 8, 4, 8, 8, 8, 9, 6],
  [6, 6, 8, 5, 6, 7, 6, 6, 3, 7, 6, 5, 3, 2, 8, 6],
  [7, 4, 9, 6, 7, 8, 7, 6, 4, 7, 7, 7, 4, 7, 10, 6],
  [9, 7, 8, 6, 5, 9, 8, 7, 7, 9, 4, 7, 8, 4, 8, 7],
  [7, 4, 7, 5, 4, 6, 8, 6, 6, 7, 3, 7, 7, 6, 7, 5],
  [7, 7, 8, 6, 7, 7, 8, 7, 4, 7, 7, 6, 4, 3, 9, 6],
  [7, 5, 9, 6, 7, 8, 9, 7, 4, 8, 7, 8, 4, 8, 8, 6],
  [7, 6, 7, 5, 4, 8, 6, 6, 6, 7, 3, 5, 7, 2, 7, 6]
].flatMap((team, i) => team.map((m, j) => ["club-" + (i + 2) + "-" + (j + 1), m]))), surnames = "\u9648\u6797\u5434\u8BB8\u53F6\u5468\u5510\u5F90\u9646\u59DA\u6C88\u8521\u65B9\u8D75\u6881\u90D1", given = ["\u5609\u5B81", "\u666F\u884C", "\u4E00\u5E06", "\u8FDC\u822A", "\u660E\u5DDD", "\u601D\u9F50", "\u7ACB\u8A00", "\u77E5\u8FDC", "\u4E91\u821F", "\u5929\u6717", "\u6E05\u626C", "\u661F\u91CE", "\u5955\u8FB0", "\u4EA6\u98DE", "\u677E\u6D9B", "\u5357\u5C71"], extSurnames = "\u738B\u674E\u5F20\u5218\u9EC4\u6768\u5B59\u9A6C\u6731\u80E1\u90ED\u4F55\u9AD8\u7F57\u90D1\u8C22\u97E9\u5510\u51AF\u4E8E\u8463\u8427\u7A0B\u66F9\u8881\u9093\u8BB8\u5085\u6C88\u66FE\u5F6D\u5415\u82CF\u5362\u848B\u8521\u8D3E\u4E01\u9B4F\u859B", extGiven = ["\u5FD7\u8FDC", "\u6587\u8F69", "\u7693\u7136", "\u4FCA\u8C6A", "\u5B50\u58A8", "\u535A\u6D9B", "\u6D69\u5B87", "\u666F\u6F84", "\u4FEE\u6770", "\u6CFD\u6D0B", "\u5F66\u7956", "\u542F\u822A", "\u5B87\u8F69", "\u627F\u6CFD", "\u660E\u54F2", "\u6B63\u8C6A", "\u6893\u8C6A", "\u660A\u5929", "\u9526\u7A0B", "\u632F\u5B87", "\u9038\u51E1", "\u777F\u6E0A", "\u65ED\u5C27", "\u5F18\u6587", "\u7ECD\u8F89", "\u5CFB\u7199", "\u5609\u61FF", "\u715C\u57CE", "\u9E3F\u6D9B", "\u4F1F\u797A", "\u8363\u8F69", "\u8D8A\u6CFD", "\u6D69\u5357", "\u747E\u745C", "\u7693\u8F69", "\u64CE\u82CD", "\u81F4\u8FDC", "\u4FCA\u9A70", "\u96E8\u6CFD", "\u70E8\u78CA", "\u665F\u777F", "\u5929\u4F51", "\u6587\u660A", "\u4FEE\u6D01", "\u9ECE\u6615", "\u8FDC\u8FBE", "\u65ED\u9E4F", "\u4F1F\u5BB8"];
function clubPlayer(club2, num) {
  let src = PLAYER_ENTITIES[(club2 + Math.floor(club2 / 2) * (num % 2)) % 2][num - 1];
  if (club2 < 2) return src;
  let attributes = src.attributes.map((v, i) => Math.min(10, Math.max(1, v + (club2 * 7 + num * 3 + i * 5 + Math.floor(i * num / 3)) % 3 - 1))), entityId = "club-" + club2 + "-" + num;
  if (club2 < 10) {
    attributes[9] = mentalById.get(entityId) ?? attributes[9];
    let summary2 = src.archetypeLabel + "\uFF0C\u7CBE\u795E" + attributes[9] + "\u3002";
    return { ...src, entityId, summary: summary2, name: surnames[(num - 1 + club2) % 16] + given[(num - 1 + club2 * 3) % 16], attributes };
  }
  let mVal = Math.max(3, Math.min(9, 4 + (club2 * 13 + num * 7) % 6));
  attributes[9] = mVal;
  let sIdx = (club2 * 7 + num * 3) % extSurnames.length, gIdx = (club2 * 11 + num * 5 + Math.floor(club2 / 5) * 3) % extGiven.length, summary = src.archetypeLabel + "\uFF0C\u7CBE\u795E" + attributes[9] + "\u3002";
  return { ...src, entityId, summary, name: extSurnames[sIdx] + extGiven[gIdx], attributes };
}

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
  let errors = [], rating4 = (v, min, max) => Number.isFinite(v) && Number.isInteger(v) && v >= min && v <= max;
  if (!d || typeof d != "object") return { valid: !1, errors: ["\u7403\u5458\u6570\u636E\u5FC5\u987B\u662F\u5BF9\u8C61"] };
  for (let [field, width, min, max] of [["attributes", 12, 1, 10], ["legacySkillProfiles", 6, 1, 100], ["legacyBenchProfiles", 6, 1, 100]]) (!Array.isArray(d[field]) || !d[field].length || d[field].some((row) => !Array.isArray(row) || row.length !== width || row.some((v) => !rating4(v, min, max)))) && errors.push(field + ": \u80FD\u529B\u6A21\u677F\u7684\u957F\u5EA6\u6216\u8BC4\u5206\u65E0\u6548");
  for (let field of ["tendencies", "benchTendencies"]) (!Array.isArray(d[field]) || d[field].some((t) => !["balanced", "pass", "shoot", "dribble"].includes(t?.habit) || !["attack", "protect", "spread"].includes(t?.leading) || !Number.isFinite(t?.coachability) || t.coachability < 0 || t.coachability > 1)) && errors.push(field + ": \u504F\u597D\u6216\u670D\u4ECE\u6BD4\u4F8B\u65E0\u6548");
  let formation = (cells, roles) => Array.isArray(cells) && Array.isArray(roles) && cells.length === 11 && roles.length === 11 && roles.every((x) => typeof x == "string" && x.length > 0) && cells.every((c) => Array.isArray(c) && c.length === 2 && rating4(c[0], 0, 14) && rating4(c[1], 0, 8)) && new Set(cells.map((c) => c.join(","))).size === 11;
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

// src/game/config/pitch.default.js
var PITCH = Object.freeze({ columns: 21, rows: 13, width: 116.052631578947, height: 80.3636363636364 }), PITCH_COLS = PITCH.columns, PITCH_ROWS = PITCH.rows, PITCH_CW = PITCH.width / PITCH_COLS, PITCH_CH = PITCH.height / PITCH_ROWS;

// src/game/fitness.js
var full = Object.freeze({ speed: 1, high: 1, attack: 1, defence: 1 });

// src/game/coach/squad.js
var group = (role) => /门将/.test(role) ? "GK" : /前卫|边锋|翼卫|[左右]攻击中场/.test(role) ? "W" : /中卫|后卫/.test(role) ? "D" : /锋/.test(role) ? "F" : "M";
function suitability(pos, role) {
  let a = group(pos), b = group(role);
  return a === "GK" || b === "GK" ? a === b ? 5 : 0 : pos.replace("\u66FF\u8865", "") === role.replace(/[AB]/g, "") ? 5 : a === b ? 4 : a === "W" && b === "F" || a === "F" && b === "W" || a === "M" && b === "W" || a === "W" && b === "M" || a === "D" && /后腰|翼卫/.test(role) || /后腰/.test(pos) && b === "D" ? 2 : 0;
}
var fit = (p, role) => Math.max(suitability(p.primaryPos || p.role, role), p.secondaryPos && p.secondaryPos !== "\u2014" ? Math.max(0, suitability(p.secondaryPos, role) - 1) : 0);

// src/game/competition/club-personas.js
var CLUB_PERSONAS = Object.freeze([
  {
    club: 0,
    name: "\u6D77\u6E2F\u57CE",
    tierKey: "giant",
    tierLabel: "\u4E89\u51A0\u8C6A\u95E8",
    formation: 3,
    defaultOrder: "possession",
    defaultLane: "balanced",
    strengthText: "\u4F20\u505C\u6280\u672F\u4E0E\u7CBE\u795E\u7A33\u5B9A\uFF0C\u4E2D\u524D\u573A\u53CC\u6838\u63A7\u5236\u529B\u5F3A\uFF0C\u9635\u5BB9\u539A\u5EA6\u9760\u524D",
    weaknessText: "\u8FB9\u540E\u536B\u524D\u63D2\u504F\u591A\uFF0C\u9632\u9AD8\u7A7A\u5BF9\u6297\u4E00\u822C",
    tierDelta: 0,
    benchDelta: 0.05,
    attrBias: [0, 0, 0, 1, 1, 1, 0, 0, 0, 1, -1, 0],
    ageShift: 0,
    mentalRange: [6, 10],
    roleOverrides: {
      7: { primaryPos: "\u524D\u8170", secondaryPos: "\u4E2D\u573A" },
      9: { primaryPos: "\u5DE6\u653B\u51FB\u4E2D\u573A", secondaryPos: "\u5DE6\u8FB9\u950B" },
      11: { primaryPos: "\u53F3\u653B\u51FB\u4E2D\u573A", secondaryPos: "\u53F3\u8FB9\u950B" },
      13: { primaryPos: "\u4E2D\u573A", secondaryPos: "\u524D\u8170" }
    },
    prefOverrides: { all: { xBall: -1 }, def: { xRun: 1 } },
    starSlot: 7,
    starBoost: { 3: 1, 4: 1, 9: 1 }
  },
  {
    club: 1,
    name: "\u6C5F\u5357\u8054",
    tierKey: "contender",
    tierLabel: "\u7279\u8272\u52B2\u65C5",
    formation: 1,
    defaultOrder: "counter",
    defaultLane: "balanced",
    strengthText: "\u4E24\u7FFC\u901F\u5EA6\u4E0E\u5E26\u7403\u51B2\u51FB\u5FEB\uFF0C\u53CC\u524D\u950B\u65E0\u7403\u8DD1\u4F4D\u79EF\u6781",
    weaknessText: "\u9635\u5730\u77ED\u4F20\u6E17\u900F\u4E0E\u811A\u4E0B\u505C\u63A7\u504F\u666E\u901A",
    tierDelta: -0.05,
    benchDelta: -0.05,
    attrBias: [1, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0],
    ageShift: -1,
    mentalRange: [5, 8],
    roleOverrides: {
      9: { primaryPos: "\u5DE6\u524D\u536B", secondaryPos: "\u5DE6\u8FB9\u950B" },
      11: { primaryPos: "\u53F3\u524D\u536B", secondaryPos: "\u53F3\u8FB9\u950B" },
      12: { primaryPos: "\u524D\u950B", secondaryPos: "\u4E2D\u950B" }
    },
    prefOverrides: { att: { xRun: 1, xRisk: 1 }, def: { xRun: -1 } },
    starSlot: 9,
    starBoost: { 0: 1, 1: 1, 5: 1 }
  },
  {
    club: 2,
    name: "\u5C71\u57CE\u7ADE\u6280",
    tierKey: "giant",
    tierLabel: "\u4E89\u51A0\u8C6A\u95E8",
    formation: 7,
    defaultOrder: "attack",
    defaultLane: "balanced",
    strengthText: "\u950B\u7EBF\u5C04\u95E8\u4E0E\u524D\u573A\u8DD1\u52A8\u51F6\u608D\uFF0C\u62A2\u65AD\u538B\u8FEB\u5F3A\u5EA6\u9AD8",
    weaknessText: "\u4E09\u4E2D\u536B\u8FB9\u808B\u7A7A\u95F4\u5927\uFF0C\u51F6\u72E0\u4E0A\u62A2\u6613\u5403\u724C\u4E14\u5BA2\u573A\u5076\u6709\u8D77\u4F0F",
    tierDelta: -0.05,
    benchDelta: 0,
    attrBias: [1, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0],
    ageShift: 0,
    mentalRange: [5, 9],
    roleOverrides: {
      2: { primaryPos: "\u4E2D\u536B", secondaryPos: "\u5DE6\u540E\u536B" },
      5: { primaryPos: "\u4E2D\u536B", secondaryPos: "\u53F3\u540E\u536B" },
      9: { primaryPos: "\u5DE6\u8FB9\u950B", secondaryPos: "\u5DE6\u524D\u536B" },
      11: { primaryPos: "\u53F3\u8FB9\u950B", secondaryPos: "\u53F3\u524D\u536B" },
      14: { primaryPos: "\u5DE6\u524D\u536B", secondaryPos: "\u53F3\u8FB9\u950B" },
      15: { primaryPos: "\u4E2D\u536B", secondaryPos: "\u53F3\u524D\u536B" }
    },
    prefOverrides: { all: { xDefense: 1, xTough: 1 }, def: { xDefense: 1 } },
    starSlot: 10,
    starBoost: { 6: 1, 8: 1, 10: 1 }
  },
  {
    club: 3,
    name: "\u5317\u5DDD",
    tierKey: "stubborn",
    tierLabel: "\u786C\u9AA8\u5934",
    formation: 9,
    defaultOrder: "defend",
    defaultLane: "center",
    strengthText: "\u95E8\u5C06\u6251\u6551\u7A33\u3001\u4E94\u540E\u536B\u9AD8\u5927\u51F6\u608D\uFF0C\u9AD8\u7A7A\u7403\u5BF9\u6297\u786C",
    weaknessText: "\u4E2D\u573A\u77ED\u4F20\u51FA\u7403\u504F\u5F31\uFF0C\u4E3B\u5E05\u76D8\u4E2D\u5F88\u5C11\u53D8\u9635",
    tierDelta: -0.52,
    benchDelta: -0.18,
    attrBias: [-1, -1, 0, -1, -1, -1, 0, 1, 1, 0, 1, 1],
    ageShift: 2,
    mentalRange: [5, 8],
    roleOverrides: {
      12: { primaryPos: "\u524D\u950B", secondaryPos: "\u4E2D\u950B" },
      13: { primaryPos: "\u4E2D\u573A", secondaryPos: "\u540E\u8170" },
      15: { primaryPos: "\u4E2D\u536B", secondaryPos: "\u5DE6\u540E\u536B" }
    },
    prefOverrides: { all: { xRisk: -1, xDefense: -1 }, def: { xTough: 1 } },
    starSlot: 1,
    starBoost: { 11: 2 }
  },
  {
    club: 4,
    name: "\u6EE8\u6D77\u84DD\u661F",
    tierKey: "contender",
    tierLabel: "\u7279\u8272\u52B2\u65C5",
    formation: 4,
    defaultOrder: "possession",
    defaultLane: "balanced",
    strengthText: "\u5168\u8054\u76DF\u6700\u5E74\u8F7B\u9635\u5BB9\uFF0C\u8DD1\u52A8\u901F\u5EA6\u4E0E\u4F53\u80FD\u50A8\u5907\u5145\u6C9B",
    weaknessText: "\u6574\u4F53\u7CBE\u795E\u504F\u5AE9\uFF085\u20137\uFF09\uFF0C\u9006\u98CE\u9636\u6BB5\u8F83\u6613\u6025\u8E81",
    tierDelta: -0.15,
    benchDelta: -0.05,
    attrBias: [1, 1, 1, 0, 0, 1, 0, 0, -1, -1, -1, 0],
    ageShift: -4,
    mentalRange: [5, 7],
    roleOverrides: {
      9: { primaryPos: "\u5DE6\u524D\u536B", secondaryPos: "\u5DE6\u8FB9\u950B" },
      11: { primaryPos: "\u53F3\u524D\u536B", secondaryPos: "\u53F3\u8FB9\u950B" },
      14: { primaryPos: "\u5DE6\u524D\u536B", secondaryPos: "\u53F3\u524D\u536B" }
    },
    prefOverrides: { all: { xRun: 1, xObey: 1 } },
    starSlot: 10,
    starBoost: { 0: 1, 5: 1, 6: 1 }
  },
  {
    club: 5,
    name: "\u677E\u6797",
    tierKey: "contender",
    tierLabel: "\u7279\u8272\u52B2\u65C5",
    formation: 6,
    defaultOrder: "attack",
    defaultLane: "balanced",
    strengthText: "\u9AD8\u7EA7\u540D\u5E05\u4E34\u573A\u53D8\u62DB\u6781\u5FEB\uFF0C\u524D\u573A\u903C\u62A2\u4E0E\u65E0\u7403\u8DD1\u52A8\u6FC0\u8FDB",
    weaknessText: "\u7EB8\u9762\u5929\u8D4B\u5C45\u4E2D\u4E14\u57FA\u7840\u4F53\u80FD\u504F\u8584\uFF0C\u672B\u6BB5\u6389\u901F\u660E\u663E",
    tierDelta: -0.51,
    benchDelta: -0.18,
    attrBias: [1, 0, -2, 0, 0, 0, 0, 1, 0, 0, 0, 0],
    ageShift: 0,
    mentalRange: [5, 8],
    roleOverrides: {
      6: { primaryPos: "\u540E\u8170", secondaryPos: "\u4E2D\u573A" },
      7: { primaryPos: "\u540E\u8170", secondaryPos: "\u4E2D\u573A" },
      9: { primaryPos: "\u5DE6\u524D\u536B", secondaryPos: "\u5DE6\u8FB9\u950B" },
      11: { primaryPos: "\u53F3\u524D\u536B", secondaryPos: "\u53F3\u8FB9\u950B" },
      12: { primaryPos: "\u524D\u950B", secondaryPos: "\u4E2D\u950B" }
    },
    prefOverrides: { all: { xDefense: 2, xRun: 1 } },
    starSlot: 8,
    starBoost: { 0: 1, 7: 1, 3: 1 }
  },
  {
    club: 6,
    name: "\u6CB3\u897F\u8054",
    tierKey: "stubborn",
    tierLabel: "\u786C\u9AA8\u5934",
    formation: 8,
    defaultOrder: "attack",
    defaultLane: "balanced",
    strengthText: "\u524D\u573A\u653B\u51FB\u7EC4\u5C04\u95E8\u4E0E\u76D8\u5E26\u4EAE\u773C\uFF0C\u6562\u4E8E\u5927\u5F00\u5927\u5408\u5BF9\u653B",
    weaknessText: "\u4E09\u4E2D\u536B\u62A2\u65AD\u4E0E\u8EAB\u4F53\u504F\u5F31\uFF0C\u540E\u573A\u6297\u538B\u5DEE",
    tierDelta: -0.58,
    benchDelta: -0.18,
    attrBias: [0, 1, 0, 0, 0, 1, 1, -1, -1, -1, 0, 0],
    ageShift: -1,
    mentalRange: [3, 7],
    roleOverrides: {
      2: { primaryPos: "\u4E2D\u536B", secondaryPos: "\u5DE6\u540E\u536B" },
      5: { primaryPos: "\u4E2D\u536B", secondaryPos: "\u53F3\u540E\u536B" },
      8: { primaryPos: "\u53F3\u653B\u51FB\u4E2D\u573A", secondaryPos: "\u4E2D\u573A" },
      9: { primaryPos: "\u5DE6\u653B\u51FB\u4E2D\u573A", secondaryPos: "\u5DE6\u524D\u536B" },
      11: { primaryPos: "\u53F3\u524D\u536B", secondaryPos: "\u53F3\u8FB9\u950B" },
      12: { primaryPos: "\u5DE6\u653B\u51FB\u4E2D\u573A", secondaryPos: "\u524D\u950B" },
      14: { primaryPos: "\u5DE6\u524D\u536B", secondaryPos: "\u53F3\u524D\u536B" },
      15: { primaryPos: "\u4E2D\u536B", secondaryPos: "\u53F3\u540E\u536B" }
    },
    prefOverrides: { att: { xFinish: 1, xRisk: 1 }, def: { xDefense: 1 } },
    starSlot: 10,
    starBoost: { 5: 1, 6: 2 }
  },
  {
    club: 7,
    name: "\u5357\u5CAD",
    tierKey: "stubborn",
    tierLabel: "\u786C\u9AA8\u5934",
    formation: 5,
    defaultOrder: "defend",
    defaultLane: "balanced",
    strengthText: "\u4E94\u540E\u536B\u4F4E\u4F4D\u9632\u7EBF\u8EAB\u4F53\u4E0E\u5934\u7403\u5F3A\u608D\uFF0C\u4E2D\u950B\u5236\u7A7A\u7A81\u51FA",
    weaknessText: "\u6574\u4F53\u8DD1\u52A8\u4E0E\u5E26\u7403\u8F6C\u8EAB\u504F\u6162\uFF0C\u53CD\u51FB\u63A8\u8FDB\u70B9\u5355\u4E00",
    tierDelta: -0.58,
    benchDelta: -0.18,
    attrBias: [-1, -1, 0, -1, -1, -1, 0, 1, 1, 1, 2, 0],
    ageShift: 1,
    mentalRange: [6, 9],
    roleOverrides: {
      9: { primaryPos: "\u5DE6\u524D\u536B", secondaryPos: "\u5DE6\u8FB9\u950B" },
      11: { primaryPos: "\u53F3\u524D\u536B", secondaryPos: "\u53F3\u8FB9\u950B" },
      14: { primaryPos: "\u5DE6\u524D\u536B", secondaryPos: "\u53F3\u524D\u536B" },
      15: { primaryPos: "\u4E2D\u536B", secondaryPos: "\u5DE6\u540E\u536B" }
    },
    prefOverrides: { all: { xDefense: -2, xRisk: -1 } },
    starSlot: 3,
    starBoost: { 7: 1, 8: 1, 10: 1 }
  },
  {
    club: 8,
    name: "\u4E1C\u6E56\u57CE",
    tierKey: "contender",
    tierLabel: "\u7279\u8272\u52B2\u65C5",
    formation: 0,
    defaultOrder: "possession",
    defaultLane: "center",
    strengthText: "\u4E2D\u573A\u4F20\u63A5\u7403\u4E0E\u811A\u4E0B\u63A7\u5236\u7EC6\u817B\uFF0C\u9635\u5730\u7EC4\u7EC7\u6D41\u7545",
    weaknessText: "\u6574\u4F53\u8EAB\u4F53\u5BF9\u6297\u504F\u8F6F\uFF0C\u5934\u7403\u4E89\u9876\u5403\u4E8F",
    tierDelta: -0.22,
    benchDelta: -0.05,
    attrBias: [0, 0, 0, 1, 1, 1, 0, 0, -1, 1, -1, 0],
    ageShift: 1,
    mentalRange: [6, 9],
    roleOverrides: {},
    prefOverrides: { all: { xBall: -1, xWidth: -1 } },
    starSlot: 7,
    starBoost: { 3: 1, 4: 1, 5: 1 }
  },
  {
    club: 9,
    name: "\u897F\u6E7E",
    tierKey: "underdog",
    tierLabel: "\u8349\u6839\u9006\u88AD",
    formation: 1,
    defaultOrder: "counter",
    defaultLane: "balanced",
    strengthText: "\u4FDD\u7EA7\u8001\u5E05\u7CBE\u4E8E\u9632\u53CD\u5468\u65CB\uFF0C\u961F\u5185\u62E5\u6709\u4E00\u540D\u901F\u5EA6\u7A81\u51FA\u950B\u7EBF\u6838\u5FC3",
    weaknessText: "\u6574\u4F53\u677F\u51F3\u6700\u8584\u3001\u7ECF\u8D39\u6700\u7D27\uFF0C\u591A\u4F4D\u7F6E\u80FD\u529B\u504F\u4F4E",
    tierDelta: -0.78,
    benchDelta: -0.28,
    attrBias: [-1, -1, 0, -1, -1, -1, -1, 0, 0, 0, 0, -1],
    ageShift: 1,
    mentalRange: [4, 7],
    roleOverrides: {
      9: { primaryPos: "\u5DE6\u524D\u536B", secondaryPos: "\u5DE6\u8FB9\u950B" },
      11: { primaryPos: "\u53F3\u524D\u536B", secondaryPos: "\u53F3\u8FB9\u950B" },
      12: { primaryPos: "\u524D\u950B", secondaryPos: "\u4E2D\u950B" }
    },
    prefOverrides: { all: { xRisk: -1 } },
    starSlot: 10,
    starBoost: { 0: 2, 1: 2, 6: 2 }
  },
  // ================= Tier 1 · 甲级联赛 (10..19, avg 60–68) =================
  {
    club: 10,
    name: "\u91D1\u9675\u51E4\u51F0",
    div: 1,
    tierKey: "contender",
    tierLabel: "\u51B2\u8D85\u70ED\u95E8",
    formation: 3,
    defaultOrder: "possession",
    defaultLane: "balanced",
    strengthText: "\u4E2D\u573A\u4F20\u63A7\u529F\u5E95\u624E\u5B9E\uFF0C\u5177\u5907\u76F4\u63A5\u51B2\u8D85\u7684\u8FDB\u653B\u7EC4\u7EC7\u80FD\u529B",
    weaknessText: "\u9762\u5BF9\u8D85\u8054\u7EA7\u9AD8\u5F3A\u5EA6\u903C\u62A2\u65F6\u540E\u9632\u8F6C\u8EAB\u504F\u6162",
    tierDelta: -1.1,
    benchDelta: -0.2,
    attrBias: [0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 0, 0],
    ageShift: 0,
    mentalRange: [5, 8],
    roleOverrides: { 7: { primaryPos: "\u524D\u8170", secondaryPos: "\u4E2D\u573A" }, 9: { primaryPos: "\u5DE6\u653B\u51FB\u4E2D\u573A", secondaryPos: "\u5DE6\u8FB9\u950B" }, 11: { primaryPos: "\u53F3\u653B\u51FB\u4E2D\u573A", secondaryPos: "\u53F3\u8FB9\u950B" } },
    prefOverrides: { all: { xBall: -1 } },
    starSlot: 7,
    starBoost: { 3: 1, 4: 1, 6: 1 }
  },
  {
    club: 11,
    name: "\u6D25\u95E8\u6D77\u72EE",
    div: 1,
    tierKey: "contender",
    tierLabel: "\u51B2\u8D85\u52B2\u65C5",
    formation: 1,
    defaultOrder: "wing",
    defaultLane: "balanced",
    strengthText: "\u4E24\u7FFC\u4F20\u4E2D\u4E0E\u53CC\u4E2D\u950B\u62A2\u70B9\u5A01\u80C1\u8DB3\uFF0C\u786C\u4ED7\u97E7\u6027\u5F3A",
    weaknessText: "\u4E2D\u8DEF\u808B\u90E8\u77ED\u4F20\u6E17\u900F\u504F\u7B80\u5355\uFF0C\u6613\u88AB\u6536\u7F29\u9632\u7EBF\u62D6\u6162",
    tierDelta: -1.15,
    benchDelta: -0.2,
    attrBias: [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 1, 0],
    ageShift: 1,
    mentalRange: [5, 8],
    roleOverrides: { 9: { primaryPos: "\u5DE6\u524D\u536B", secondaryPos: "\u5DE6\u8FB9\u950B" }, 11: { primaryPos: "\u53F3\u524D\u536B", secondaryPos: "\u53F3\u8FB9\u950B" }, 12: { primaryPos: "\u524D\u950B", secondaryPos: "\u4E2D\u950B" } },
    prefOverrides: { att: { xWidth: 1 } },
    starSlot: 10,
    starBoost: { 6: 1, 10: 2 }
  },
  {
    club: 12,
    name: "\u84C9\u57CE\u9752\u7AF9",
    div: 1,
    tierKey: "stubborn",
    tierLabel: "\u7532\u7EA7\u4E2D\u575A",
    formation: 0,
    defaultOrder: "possession",
    defaultLane: "center",
    strengthText: "\u811A\u4E0B\u6280\u672F\u7EC6\u817B\u3001\u914D\u5408\u9ED8\u5951\uFF0C\u4E3B\u573A\u653B\u52BF\u6D41\u7545",
    weaknessText: "\u8EAB\u4F53\u5BF9\u6297\u4E0E\u9632\u9AD8\u7A7A\u7403\u5403\u4E8F\uFF0C\u5BA2\u573A\u6297\u538B\u4E00\u822C",
    tierDelta: -1.25,
    benchDelta: -0.22,
    attrBias: [0, 1, 0, 1, 1, 1, 0, -1, -1, 0, -1, 0],
    ageShift: -1,
    mentalRange: [4, 7],
    roleOverrides: {},
    prefOverrides: { all: { xBall: -1, xWidth: -1 } },
    starSlot: 8,
    starBoost: { 3: 1, 4: 1, 5: 1 }
  },
  {
    club: 13,
    name: "\u9E6D\u5C9B\u6D77\u98CE",
    div: 1,
    tierKey: "stubborn",
    tierLabel: "\u7532\u7EA7\u4E2D\u575A",
    formation: 4,
    defaultOrder: "counter",
    defaultLane: "balanced",
    strengthText: "\u8FB9\u8DEF\u53CD\u51FB\u901F\u5EA6\u5FEB\u3001\u5168\u961F\u4F53\u80FD\u5145\u6C9B\uFF0C\u5584\u4E8E\u62C9\u626F\u9632\u7EBF",
    weaknessText: "\u9635\u5730\u6218\u7EC8\u7ED3\u6548\u7387\u4E0D\u591F\u7A33\u5B9A\uFF0C\u9006\u98CE\u6613\u6025\u8E81",
    tierDelta: -1.3,
    benchDelta: -0.22,
    attrBias: [1, 1, 1, 0, 0, 1, 0, 0, -1, -1, 0, 0],
    ageShift: -2,
    mentalRange: [4, 7],
    roleOverrides: { 9: { primaryPos: "\u5DE6\u524D\u536B", secondaryPos: "\u5DE6\u8FB9\u950B" }, 11: { primaryPos: "\u53F3\u524D\u536B", secondaryPos: "\u53F3\u8FB9\u950B" } },
    prefOverrides: { all: { xRun: 1 } },
    starSlot: 9,
    starBoost: { 0: 1, 1: 1, 5: 1 }
  },
  {
    club: 14,
    name: "\u94B1\u5858\u6C5F\u6F6E",
    div: 1,
    tierKey: "stubborn",
    tierLabel: "\u7532\u7EA7\u4E2D\u575A",
    formation: 7,
    defaultOrder: "attack",
    defaultLane: "balanced",
    strengthText: "\u4E09\u524D\u950B\u706B\u529B\u5F00\u653E\uFF0C\u6562\u4E0E\u5F3A\u961F\u6253\u5BF9\u653B\uFF0C\u89C2\u8D4F\u6027\u5F3A",
    weaknessText: "\u4E09\u4E2D\u536B\u8EAB\u540E\u7A7A\u5F53\u8F83\u5927\uFF0C\u9632\u53CD\u5BF9\u624B\u6613\u6253\u7A7F\u808B\u90E8",
    tierDelta: -1.32,
    benchDelta: -0.24,
    attrBias: [1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, -1],
    ageShift: -1,
    mentalRange: [4, 8],
    roleOverrides: { 2: { primaryPos: "\u4E2D\u536B", secondaryPos: "\u5DE6\u540E\u536B" }, 5: { primaryPos: "\u4E2D\u536B", secondaryPos: "\u53F3\u540E\u536B" }, 15: { primaryPos: "\u4E2D\u536B", secondaryPos: "\u53F3\u524D\u536B" } },
    prefOverrides: { att: { xRisk: 1, xFinish: 1 } },
    starSlot: 10,
    starBoost: { 5: 1, 6: 1 }
  },
  {
    club: 15,
    name: "\u9F50\u9C81\u6CF0\u5CB3",
    div: 1,
    tierKey: "stubborn",
    tierLabel: "\u7532\u7EA7\u94C1\u519B",
    formation: 9,
    defaultOrder: "defend",
    defaultLane: "center",
    strengthText: "\u9AD8\u5927\u9632\u7EBF\u4E0E\u95E8\u5C06\u53D1\u6325\u7A33\u5065\uFF0C\u5B9A\u4F4D\u7403\u548C\u9AD8\u7A7A\u4E89\u9876\u5F3A\u608D",
    weaknessText: "\u63A8\u8FDB\u8282\u594F\u504F\u6162\uFF0C\u843D\u540E\u65F6\u8FFD\u5206\u624B\u6BB5\u6709\u9650",
    tierDelta: -1.35,
    benchDelta: -0.24,
    attrBias: [-1, -1, 0, -1, 0, -1, 0, 1, 2, 1, 2, 1],
    ageShift: 2,
    mentalRange: [5, 8],
    roleOverrides: { 12: { primaryPos: "\u524D\u950B", secondaryPos: "\u4E2D\u950B" }, 15: { primaryPos: "\u4E2D\u536B", secondaryPos: "\u5DE6\u540E\u536B" } },
    prefOverrides: { all: { xDefense: -1, xTough: 1 } },
    starSlot: 1,
    starBoost: { 11: 2 }
  },
  {
    club: 16,
    name: "\u5173\u4E2D\u79E6\u5DDD",
    div: 1,
    tierKey: "stubborn",
    tierLabel: "\u7532\u7EA7\u786C\u9AA8",
    formation: 6,
    defaultOrder: "attack",
    defaultLane: "balanced",
    strengthText: "\u4E2D\u573A\u7EDE\u6740\u51F6\u608D\u3001\u62A2\u65AD\u79EF\u6781\uFF0C\u64C5\u957F\u5728\u4E71\u6218\u4E2D\u5077\u5206",
    weaknessText: "\u5168\u961F\u5403\u724C\u7387\u504F\u9AD8\uFF0C\u4F53\u80FD\u6D88\u8017\u5FEB",
    tierDelta: -1.42,
    benchDelta: -0.25,
    attrBias: [1, 0, -1, 0, 0, 0, 0, 2, 1, 0, 0, 0],
    ageShift: 0,
    mentalRange: [4, 8],
    roleOverrides: { 6: { primaryPos: "\u540E\u8170", secondaryPos: "\u4E2D\u573A" }, 7: { primaryPos: "\u540E\u8170", secondaryPos: "\u4E2D\u573A" }, 12: { primaryPos: "\u524D\u950B", secondaryPos: "\u4E2D\u950B" } },
    prefOverrides: { all: { xDefense: 1, xTough: 1 } },
    starSlot: 6,
    starBoost: { 7: 2, 8: 1 }
  },
  {
    club: 17,
    name: "\u695A\u6C5F\u98DE\u7FFC",
    div: 1,
    tierKey: "underdog",
    tierLabel: "\u7532\u7EA7\u9ED1\u9A6C",
    formation: 2,
    defaultOrder: "wing",
    defaultLane: "balanced",
    strengthText: "\u8FB9\u7FFC\u536B\u4E0A\u4E0B\u5F80\u8FD4\u80FD\u529B\u51FA\u8272\uFF0C\u8FB9\u8DEF\u4EBA\u6570\u4F18\u52BF\u660E\u663E",
    weaknessText: "\u4E2D\u536B\u7EBF\u677F\u51F3\u6DF1\u5EA6\u504F\u8584\uFF0C\u4F24\u505C\u5F71\u54CD\u8F83\u5927",
    tierDelta: -1.48,
    benchDelta: -0.26,
    attrBias: [1, 1, 1, 0, 0, 0, 0, -1, -1, 0, 0, 0],
    ageShift: -1,
    mentalRange: [4, 7],
    roleOverrides: { 2: { primaryPos: "\u4E2D\u536B", secondaryPos: "\u5DE6\u540E\u536B" }, 5: { primaryPos: "\u4E2D\u536B", secondaryPos: "\u53F3\u540E\u536B" } },
    prefOverrides: { all: { xWidth: 1, xRun: 1 } },
    starSlot: 11,
    starBoost: { 0: 1, 1: 1, 3: 1 }
  },
  {
    club: 18,
    name: "\u76DB\u4EAC\u94C1\u9A91",
    div: 1,
    tierKey: "underdog",
    tierLabel: "\u7532\u7EA7\u4FDD\u7EA7",
    formation: 5,
    defaultOrder: "defend",
    defaultLane: "balanced",
    strengthText: "\u4E94\u540E\u536B\u4F4E\u4F4D\u9632\u5B88\u7EAA\u5F8B\u4E25\u8C28\uFF0C\u53CD\u51FB\u575A\u51B3\u4E0D\u62D6\u6CE5\u5E26\u6C34",
    weaknessText: "\u4E2D\u524D\u573A\u63A7\u7403\u80FD\u529B\u8584\u5F31\uFF0C\u5C04\u95E8\u673A\u4F1A\u504F\u5C11",
    tierDelta: -1.55,
    benchDelta: -0.28,
    attrBias: [-1, -1, 0, -1, -1, -1, 0, 1, 1, 1, 1, 0],
    ageShift: 1,
    mentalRange: [5, 8],
    roleOverrides: { 9: { primaryPos: "\u5DE6\u524D\u536B", secondaryPos: "\u5DE6\u8FB9\u950B" }, 11: { primaryPos: "\u53F3\u524D\u536B", secondaryPos: "\u53F3\u8FB9\u950B" }, 15: { primaryPos: "\u4E2D\u536B", secondaryPos: "\u5DE6\u540E\u536B" } },
    prefOverrides: { all: { xDefense: -2, xRisk: -1 } },
    starSlot: 3,
    starBoost: { 7: 1, 8: 1, 10: 1 }
  },
  {
    club: 19,
    name: "\u5CAD\u5357\u6728\u68C9",
    div: 1,
    tierKey: "underdog",
    tierLabel: "\u7532\u7EA7\u4FDD\u7EA7",
    formation: 8,
    defaultOrder: "counter",
    defaultLane: "balanced",
    strengthText: "\u524D\u573A\u5C0F\u5FEB\u7075\u7EC4\u5408\u76D8\u5E26\u7075\u52A8\uFF0C\u53CD\u51FB\u5077\u88AD\u6548\u7387\u4E0D\u4FD7",
    weaknessText: "\u8EAB\u6750\u504F\u7626\u5BF9\u6297\u5403\u4E8F\uFF0C\u5B9A\u4F4D\u7403\u9632\u5B88\u662F\u6700\u5927\u8F6F\u808B",
    tierDelta: -1.6,
    benchDelta: -0.28,
    attrBias: [1, 1, 0, 0, 1, 1, 0, -1, -2, 0, -1, 0],
    ageShift: -2,
    mentalRange: [4, 7],
    roleOverrides: { 2: { primaryPos: "\u4E2D\u536B", secondaryPos: "\u5DE6\u540E\u536B" }, 5: { primaryPos: "\u4E2D\u536B", secondaryPos: "\u53F3\u540E\u536B" }, 8: { primaryPos: "\u53F3\u653B\u51FB\u4E2D\u573A", secondaryPos: "\u4E2D\u573A" }, 9: { primaryPos: "\u5DE6\u653B\u51FB\u4E2D\u573A", secondaryPos: "\u5DE6\u524D\u536B" } },
    prefOverrides: { att: { xBall: 1, xRisk: 1 } },
    starSlot: 10,
    starBoost: { 1: 1, 5: 2, 6: 1 }
  },
  // ================= Tier 2 · 乙级联赛 (20..29, avg 52–60) =================
  {
    club: 20,
    name: "\u6E14\u6751\u6D77\u9E25",
    div: 2,
    tierKey: "stubborn",
    tierLabel: "\u51B2\u7532\u70ED\u95E8",
    formation: 1,
    defaultOrder: "counter",
    defaultLane: "balanced",
    strengthText: "\u6E14\u6E2F\u52B2\u65C5\u53CD\u51FB\u7280\u5229\uFF0C\u53CC\u524D\u950B\u914D\u5408\u9ED8\u5951\uFF0C\u51B2\u7532\u5E95\u6C14\u6700\u8DB3",
    weaknessText: "\u677F\u51F3\u539A\u5EA6\u4E0E\u4E2D\u573A\u63A7\u5236\u529B\u5728\u66F4\u9AD8\u7EA7\u522B\u4ECD\u663E\u4E0D\u8DB3",
    tierDelta: -1.92,
    benchDelta: -0.25,
    attrBias: [1, 1, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0],
    ageShift: 0,
    mentalRange: [4, 7],
    roleOverrides: { 9: { primaryPos: "\u5DE6\u524D\u536B", secondaryPos: "\u5DE6\u8FB9\u950B" }, 11: { primaryPos: "\u53F3\u524D\u536B", secondaryPos: "\u53F3\u8FB9\u950B" }, 12: { primaryPos: "\u524D\u950B", secondaryPos: "\u4E2D\u950B" } },
    prefOverrides: { att: { xRun: 1 } },
    starSlot: 10,
    starBoost: { 0: 1, 6: 2 }
  },
  {
    club: 21,
    name: "\u94C1\u5382\u8054",
    div: 2,
    tierKey: "stubborn",
    tierLabel: "\u51B2\u7532\u786C\u6C49",
    formation: 9,
    defaultOrder: "defend",
    defaultLane: "center",
    strengthText: "\u8001\u724C\u5382\u77FF\u786C\u6C49\u73ED\u5E95\uFF0C\u5BF9\u6297\u4E0E\u5934\u7403\u5728\u4E59\u7EA7\u5360\u636E\u660E\u663E\u4F18\u52BF",
    weaknessText: "\u811A\u4E0B\u6280\u672F\u7C97\u7CD9\uFF0C\u8F6C\u8EAB\u901F\u5EA6\u504F\u6162",
    tierDelta: -1.98,
    benchDelta: -0.25,
    attrBias: [-1, -1, 1, -1, -1, -1, 0, 1, 2, 1, 2, 0],
    ageShift: 2,
    mentalRange: [5, 8],
    roleOverrides: { 12: { primaryPos: "\u524D\u950B", secondaryPos: "\u4E2D\u950B" }, 15: { primaryPos: "\u4E2D\u536B", secondaryPos: "\u5DE6\u540E\u536B" } },
    prefOverrides: { all: { xTough: 1, xDefense: -1 } },
    starSlot: 3,
    starBoost: { 7: 1, 8: 2, 10: 1 }
  },
  {
    club: 22,
    name: "\u8FD0\u6CB3\u821F\u5B50",
    div: 2,
    tierKey: "underdog",
    tierLabel: "\u4E59\u7EA7\u6280\u672F\u6D41",
    formation: 0,
    defaultOrder: "possession",
    defaultLane: "balanced",
    strengthText: "\u6821\u56ED\u4E0E\u9752\u8BAD\u5E95\u5B50\u597D\uFF0C\u4E59\u7EA7\u91CC\u5C11\u89C1\u7684\u5730\u9762\u77ED\u4F20\u6D41",
    weaknessText: "\u8EAB\u4F53\u5355\u8584\uFF0C\u9047\u786C\u6717\u903C\u62A2\u5BB9\u6613\u4E22\u7403\u6743",
    tierDelta: -2.08,
    benchDelta: -0.26,
    attrBias: [0, 0, 0, 1, 1, 1, 0, -1, -1, 0, -1, 0],
    ageShift: -2,
    mentalRange: [4, 7],
    roleOverrides: {},
    prefOverrides: { all: { xBall: -1 } },
    starSlot: 7,
    starBoost: { 3: 2, 4: 1 }
  },
  {
    club: 23,
    name: "\u77FF\u5C71\u7EA2\u661F",
    div: 2,
    tierKey: "underdog",
    tierLabel: "\u4E59\u7EA7\u8DD1\u7537",
    formation: 2,
    defaultOrder: "attack",
    defaultLane: "balanced",
    strengthText: "\u4F53\u80FD\u602A\u517D\u4E91\u96C6\uFF0C\u540E\u534A\u6BB5\u9760\u8DD1\u52A8\u4E0E\u62FC\u62A2\u7ECF\u5E38\u62D6\u57AE\u5BF9\u624B",
    weaknessText: "\u5C04\u95E8\u51C6\u661F\u8D77\u4F0F\u5927\uFF0C\u9632\u7EBF\u7AD9\u4F4D\u7EAA\u5F8B\u4E00\u822C",
    tierDelta: -2.12,
    benchDelta: -0.26,
    attrBias: [1, 0, 2, -1, -1, 0, 0, 1, 1, 0, 0, 0],
    ageShift: 0,
    mentalRange: [4, 7],
    roleOverrides: { 2: { primaryPos: "\u4E2D\u536B", secondaryPos: "\u5DE6\u540E\u536B" }, 5: { primaryPos: "\u4E2D\u536B", secondaryPos: "\u53F3\u540E\u536B" } },
    prefOverrides: { all: { xRun: 1, xDefense: 1 } },
    starSlot: 8,
    starBoost: { 0: 1, 2: 2, 7: 1 }
  },
  {
    club: 24,
    name: "\u53E4\u57CE\u5148\u950B",
    div: 2,
    tierKey: "underdog",
    tierLabel: "\u4E59\u7EA7\u8FB9\u950B",
    formation: 3,
    defaultOrder: "wing",
    defaultLane: "balanced",
    strengthText: "\u8FB9\u8DEF\u7A81\u51FB\u6709\u7279\u70B9\uFF0C\u53CD\u51FB\u8D77\u901F\u5FEB",
    weaknessText: "\u4E2D\u8DEF\u5C4F\u969C\u504F\u5F31\uFF0C\u8FDE\u7EED\u5931\u7403\u540E\u5BB9\u6613\u5D29\u76D8",
    tierDelta: -2.18,
    benchDelta: -0.28,
    attrBias: [1, 1, 0, 0, 0, 1, 0, -1, 0, -1, 0, 0],
    ageShift: -1,
    mentalRange: [3, 6],
    roleOverrides: { 7: { primaryPos: "\u524D\u8170", secondaryPos: "\u4E2D\u573A" }, 9: { primaryPos: "\u5DE6\u653B\u51FB\u4E2D\u573A", secondaryPos: "\u5DE6\u8FB9\u950B" }, 11: { primaryPos: "\u53F3\u653B\u51FB\u4E2D\u573A", secondaryPos: "\u53F3\u8FB9\u950B" } },
    prefOverrides: { att: { xWidth: 1 } },
    starSlot: 9,
    starBoost: { 0: 1, 1: 1, 5: 1 }
  },
  {
    club: 25,
    name: "\u6EAA\u8C37\u9752\u5E74",
    div: 2,
    tierKey: "underdog",
    tierLabel: "\u9752\u6625\u98CE\u66B4",
    formation: 4,
    defaultOrder: "attack",
    defaultLane: "balanced",
    strengthText: "\u5168\u8054\u76DF\u6700\u5E74\u8F7B\u8349\u6839\u68AF\u961F\uFF0C\u6210\u957F\u7A7A\u95F4\u5927\u3001\u8DD1\u52A8\u79EF\u6781",
    weaknessText: "\u7ECF\u9A8C\u6700\u5AE9\u3001\u6297\u538B\u80FD\u529B\u5DEE\uFF0C\u9006\u98CE\u5BB9\u6613\u81EA\u4E71\u9635\u811A",
    tierDelta: -2.22,
    benchDelta: -0.28,
    attrBias: [1, 1, 1, 0, 0, 1, 0, -1, -1, -2, -1, 0],
    ageShift: -4,
    mentalRange: [3, 6],
    roleOverrides: { 9: { primaryPos: "\u5DE6\u524D\u536B", secondaryPos: "\u5DE6\u8FB9\u950B" }, 11: { primaryPos: "\u53F3\u524D\u536B", secondaryPos: "\u53F3\u8FB9\u950B" } },
    prefOverrides: { all: { xRun: 1, xObey: 1 } },
    starSlot: 10,
    starBoost: { 0: 2, 5: 1, 6: 1 }
  },
  {
    club: 26,
    name: "\u76D0\u57CE\u767D\u9E6D",
    div: 2,
    tierKey: "underdog",
    tierLabel: "\u4E59\u7EA7\u94C1\u6876",
    formation: 5,
    defaultOrder: "defend",
    defaultLane: "balanced",
    strengthText: "\u95E8\u5C06\u53CD\u5E94\u6781\u5FEB\uFF0C\u4E94\u540E\u536B\u9F9F\u7F29\u9632\u5B88\u6781\u96BE\u6253\u7A7F",
    weaknessText: "\u8FDB\u653B\u706B\u529B\u5168\u8054\u76DF\u57AB\u5E95\uFF0C\u5E73\u5C40\u504F\u591A",
    tierDelta: -2.28,
    benchDelta: -0.28,
    attrBias: [-1, -1, 0, -1, -1, -1, -1, 1, 1, 1, 0, 2],
    ageShift: 1,
    mentalRange: [4, 7],
    roleOverrides: { 9: { primaryPos: "\u5DE6\u524D\u536B", secondaryPos: "\u5DE6\u8FB9\u950B" }, 11: { primaryPos: "\u53F3\u524D\u536B", secondaryPos: "\u53F3\u8FB9\u950B" }, 15: { primaryPos: "\u4E2D\u536B", secondaryPos: "\u5DE6\u540E\u536B" } },
    prefOverrides: { all: { xDefense: -2, xRisk: -1 } },
    starSlot: 1,
    starBoost: { 11: 2 }
  },
  {
    club: 27,
    name: "\u5C71\u811A\u8054\u5408",
    div: 2,
    tierKey: "underdog",
    tierLabel: "\u8349\u6839\u75AF\u62A2",
    formation: 7,
    defaultOrder: "attack",
    defaultLane: "balanced",
    strengthText: "\u4E3B\u573A\u75AF\u72C2\u4E0A\u62A2\u6781\u5177\u51B2\u51FB\u529B\uFF0C\u676F\u8D5B\u5076\u6709\u7206\u51B7\u795E\u8FF9",
    weaknessText: "\u9632\u7EBF\u8EAB\u540E\u6F0F\u6D1E\u767E\u51FA\uFF0C\u5931\u7403\u6570\u504F\u9AD8",
    tierDelta: -2.34,
    benchDelta: -0.3,
    attrBias: [1, 0, 0, -1, -1, 0, 1, 1, 0, -1, 0, -1],
    ageShift: -1,
    mentalRange: [3, 7],
    roleOverrides: { 2: { primaryPos: "\u4E2D\u536B", secondaryPos: "\u5DE6\u540E\u536B" }, 5: { primaryPos: "\u4E2D\u536B", secondaryPos: "\u53F3\u540E\u536B" }, 15: { primaryPos: "\u4E2D\u536B", secondaryPos: "\u53F3\u524D\u536B" } },
    prefOverrides: { all: { xDefense: 2, xRisk: 1 } },
    starSlot: 10,
    starBoost: { 6: 2 }
  },
  {
    club: 28,
    name: "\u6E2F\u53E3\u706F\u5854",
    div: 2,
    tierKey: "underdog",
    tierLabel: "\u8349\u6839\u8001\u724C",
    formation: 6,
    defaultOrder: "counter",
    defaultLane: "balanced",
    strengthText: "\u8001\u5C06\u538B\u9635\u5FC3\u6001\u6C89\u7A33\uFF0C\u5B9A\u4F4D\u7403\u548C\u53CD\u51FB\u6709\u7AE0\u6CD5",
    weaknessText: "\u4E3B\u529B\u504F\u8001\u4F53\u80FD\u6389\u5F97\u5FEB\uFF0C\u66FF\u8865\u5E2D\u8584\u5F31",
    tierDelta: -2.4,
    benchDelta: -0.3,
    attrBias: [-1, -1, -1, 0, 0, 0, 0, 0, 0, 2, 1, 0],
    ageShift: 3,
    mentalRange: [5, 8],
    roleOverrides: { 6: { primaryPos: "\u540E\u8170", secondaryPos: "\u4E2D\u573A" }, 7: { primaryPos: "\u540E\u8170", secondaryPos: "\u4E2D\u573A" }, 12: { primaryPos: "\u524D\u950B", secondaryPos: "\u4E2D\u950B" } },
    prefOverrides: { all: { xRisk: -1 } },
    starSlot: 7,
    starBoost: { 3: 1, 9: 2 }
  },
  {
    club: 29,
    name: "\u9EA6\u7530\u52C7\u58EB",
    div: 2,
    tierKey: "underdog",
    tierLabel: "\u767D\u624B\u8D77\u5BB6",
    formation: 8,
    defaultOrder: "counter",
    defaultLane: "balanced",
    strengthText: "\u5168\u8054\u76DF\u8D77\u6B65\u6700\u8349\u6839\u7684\u7EAF\u7D20\u73ED\u5E95\uFF0C\u4F46\u950B\u7EBF\u5C16\u5200\u901F\u5EA6\u5FEB",
    weaknessText: "\u7EFC\u5408\u80FD\u529B\u4E0E\u7ECF\u8D39\u5168\u8054\u76DF\u6700\u4F4E\uFF0C\u6700\u9002\u5408\u5730\u72F1\u7EA7\u767D\u624B\u8D77\u5BB6\u6311\u6218",
    tierDelta: -2.5,
    benchDelta: -0.32,
    attrBias: [-1, -1, 0, -1, -1, -1, -1, -1, 0, 0, 0, -1],
    ageShift: 0,
    mentalRange: [3, 6],
    roleOverrides: { 2: { primaryPos: "\u4E2D\u536B", secondaryPos: "\u5DE6\u540E\u536B" }, 5: { primaryPos: "\u4E2D\u536B", secondaryPos: "\u53F3\u540E\u536B" }, 8: { primaryPos: "\u53F3\u653B\u51FB\u4E2D\u573A", secondaryPos: "\u4E2D\u573A" }, 9: { primaryPos: "\u5DE6\u653B\u51FB\u4E2D\u573A", secondaryPos: "\u5DE6\u524D\u536B" } },
    prefOverrides: { all: { xRisk: -1 } },
    starSlot: 10,
    starBoost: { 0: 2, 1: 1, 6: 2 }
  }
]);
function personaPlayerData(personaClub, strengthClub, num, mode = "tiered", rng = null, reserve = !1) {
  let tmpl = reserve ? [2, 4][num - 17] : num, src = clubPlayer(personaClub, tmpl), divShift = personaClub >= 20 ? -2 : personaClub >= 10 ? -1 : 0;
  if (mode === "classic") {
    let attributes2 = src.attributes.map((x, i) => i === 9 ? Math.max(3, x + Math.round(divShift * 0.5)) : Math.max(1, Math.min(10, x + divShift - (reserve ? 1 : 0))));
    return {
      src,
      tmpl,
      attributes: attributes2,
      primaryPos: src.primaryPos,
      secondaryPos: src.secondaryPos,
      age: reserve ? 18 + (num + personaClub) % 4 : src.age,
      preferences: { ...src.preferences },
      wageK: reserve ? Math.max(20, Math.round(src.wageK * 0.4)) : src.wageK
    };
  }
  let rolePersona = CLUB_PERSONAS[personaClub] || CLUB_PERSONAS[0], powerPersona = CLUB_PERSONAS[strengthClub] || rolePersona, clamp10 = (v) => Math.max(1, Math.min(10, Math.round(v))), isGk = num === 1 || num === 16, roleOvr = reserve ? null : rolePersona.roleOverrides[num], primaryPos = roleOvr?.primaryPos || src.primaryPos, secondaryPos = roleOvr?.secondaryPos || src.secondaryPos, isDef = !isGk && /卫/.test(primaryPos), isAtt = !isGk && /锋|攻击中场/.test(primaryPos), bias = powerPersona.attrBias || [], starHit = !reserve && num === rolePersona.starSlot, benchHit = !reserve && num >= 12 && num <= 15, noise = (i) => rng && (personaClub * 7 + num * 3 + i * 5) % 3 === 0 ? rng() < 0.5 ? 0 : rng() < 0.5 ? 1 : -1 : 0, attributes = src.attributes.map((base, i) => {
    let v = base;
    if (i === 9) {
      let [lo, hi] = powerPersona.mentalRange || [4, 8];
      return v = Math.max(lo, Math.min(hi, base + (starHit && powerPersona.starBoost?.[9] ? powerPersona.starBoost[9] : 0))), reserve && (v = Math.max(3, v - 1)), clamp10(v);
    }
    if (isGk && i !== 11)
      return v = base + Math.round(powerPersona.tierDelta * 0.4) + (reserve ? -1 : 0), clamp10(v);
    if (!isGk && i === 11) return 1;
    let delta = powerPersona.tierDelta + (reserve ? -0.9 : benchHit && powerPersona.benchDelta || 0);
    return v = base + delta + (bias[i] || 0) * 0.5 + noise(i) * 0.3, isDef && [6].includes(i) && (v = base + delta * 0.5), isAtt && [7].includes(i) && (v = base + delta * 0.5), starHit && rolePersona.starBoost?.[i] && (v += rolePersona.starBoost[i] * 0.8), clamp10(v);
  });
  starHit && powerPersona.tierKey === "underdog" && !isGk && (attributes[0] = clamp10(Math.max(attributes[0], 8)), attributes[6] = clamp10(Math.max(attributes[6], 8)));
  let preferences2 = { ...src.preferences }, po = rolePersona.prefOverrides || {};
  for (let group5 of [po.all, isDef ? po.def : null, isAtt ? po.att : null])
    if (group5)
      for (let [k, dv] of Object.entries(group5))
        preferences2[k] = Math.max(-2, Math.min(2, (preferences2[k] ?? 0) + dv));
  let rawAge = reserve ? 18 + (num + personaClub) % 4 : src.age + (rolePersona.ageShift || 0), years4 = Math.max(18, Math.min(34, rawAge)), ratingKeys = isGk ? [11, 11, 11, 11, 11, 4, 3, 8] : /卫/.test(primaryPos) ? [7, 8, 0, 7, 10, 3, 2, 4] : /锋/.test(primaryPos) ? [6, 1, 5, 4, 0, 6, 10, 2] : [3, 4, 0, 5, 7, 3, 2, 1], fairBase = 49 + (Math.round(ratingKeys.reduce((sum, k) => sum + attributes[k], 0) * 10 / 8) - 53) * 2.1 - Math.max(0, years4 - 29) * 2, wageK = reserve ? Math.max(25, Math.round(fairBase * 0.42)) : Math.max(28, Math.min(155, Math.round(fairBase + (starHit ? 10 : 0) + (powerPersona.tierKey === "giant" ? 5 : 0))));
  return { src, tmpl, attributes, primaryPos, secondaryPos, age: years4, preferences: preferences2, wageK };
}
function selectXIForFormation(world, club2, formationIndex, { banned = null, energyOf = null, respectFatigue = !1 } = {}) {
  let t = world.clubs[club2], people = world.people, preset = PLAYER_DATA.formations[formationIndex] || PLAYER_DATA.formations[0], pool = t.shirts.filter((uid) => !banned || !banned(uid)), scorePlayer = (uid, role) => {
    let p = people[uid];
    if (!p) return -999;
    let f = fit(p, role), a = p.attributes, ovr = isKeeper(p) ? a[11] * 10 : a.slice(0, 9).reduce((s, x) => s + x, 0) + a[10], en = energyOf ? energyOf(uid) : 100, fatiguePen = respectFatigue && en < 80 ? (80 - en) * 0.9 : 0;
    return f * 18 + ovr * 0.85 + en * 0.18 - fatiguePen;
  }, picked = [], used = /* @__PURE__ */ new Set();
  for (let slot = 0; slot < 11; slot++) {
    let wantGk = slot === 0, role = preset.roles[slot], candidates = pool.filter((uid) => !used.has(uid) && isKeeper(people[uid]) === wantGk);
    candidates.sort((a, b) => scorePlayer(b, role) - scorePlayer(a, role));
    let best = candidates[0] || pool.find((uid) => !used.has(uid));
    best && (picked.push(best), used.add(best));
  }
  return picked;
}

// src/game/coach/policy.js
var preferences = ["possession", "wing", "defend", "possession", "counter", "attack"];
var clubs = [[2, 3, 3], [1, 4, 1], [1, 1, 7], [0, 2, 9], [1, 0, 4], [2, 5, 6], [0, 1, 8], [1, 2, 5], [1, 3, 0], [1, 4, 1]], styleFormations = [[4, 1, 0], [7, 8, 0], [5, 9, 4], [3, 0, 2], [1, 2, 5], [6, 7, 3]];
function formationForStyle(style, variant = 0) {
  let list2 = styleFormations[style] || styleFormations[0];
  return list2[Math.abs(Math.floor(variant || 0)) % list2.length];
}
function profile(club2) {
  let [level, style, preferredFormation] = clubs[club2] || [2, 0, 0];
  return { level, style, preferredFormation };
}

// src/game/ace-skills.js
var ACE_SKILLS = Object.freeze({
  long_shot: Object.freeze({
    id: "long_shot",
    name: "\u8FDC\u5C04\u91CD\u70AE",
    short: "\u91CD\u70AE",
    badge: "\u8FDC\u5C04\u91CD\u70AE",
    groups: Object.freeze([2, 3]),
    desc: "\u7981\u533A\u5916\u53CA\u5F27\u9876\u5C04\u95E8\u89E6\u53D1\u91CD\u70AE\u7EDD\u6D3B\uFF0C\u5927\u5E45\u5F3A\u5316\u5C04\u6B63\u3001\u7834\u95E8\u4E0E\u7A7F\u900F\u5C01\u5835\u529B\uFF08\u6EE110\u5C5E\u6027\u4F9D\u7136\u751F\u6548\uFF09",
    color: "#f59e0b",
    glow: "#ea580c"
  }),
  poacher: Object.freeze({
    id: "poacher",
    name: "\u7981\u533A\u55C5\u89C9",
    short: "\u55C5\u89C9",
    badge: "\u7981\u533A\u55C5\u89C9",
    groups: Object.freeze([3]),
    desc: "\u7981\u533A\u5185\u62A2\u70B9\u4E0E\u8FD1\u8DDD\u79BB\u7EC8\u7ED3\u51B7\u9759\u5EA6\u5F3A\u5316\uFF0C\u7834\u95E8\u8F6C\u5316\u4E0E\u5C04\u6B63\u7A33\u5B9A\u7A81\u7834\u4E0A\u9650",
    color: "#ef4444",
    glow: "#dc2626"
  }),
  through_pass: Object.freeze({
    id: "through_pass",
    name: "\u624B\u672F\u5200\u76F4\u585E",
    short: "\u76F4\u585E",
    badge: "\u624B\u672F\u5200\u76F4\u585E",
    groups: Object.freeze([2, 3]),
    desc: "\u5411\u524D\u7A7F\u900F\u4E0E\u5173\u952E\u76F4\u585E\u663E\u8457\u538B\u4F4E\u88AB\u65AD\u98CE\u9669\u3001\u63D0\u5347\u7A7F\u900F\u4F20\u7403\u8D28\u91CF",
    color: "#06b6d4",
    glow: "#0891b2"
  }),
  whipped_cross: Object.freeze({
    id: "whipped_cross",
    name: "\u5706\u6708\u5F2F\u5200",
    short: "\u5F2F\u5200",
    badge: "\u5706\u6708\u5F2F\u5200",
    groups: Object.freeze([1, 2, 3]),
    desc: "\u8FB9\u8DEF\u4F20\u4E2D\u3001\u5012\u4E09\u89D2\u4E0E\u5927\u8303\u56F4\u957F\u4F20\u8F6C\u79FB\u843D\u70B9\u7CBE\u51C6\uFF0C\u6781\u5927\u5F3A\u5316\u8FB9\u8DEF\u8D77\u7403\u5A01\u80C1",
    color: "#3b82f6",
    glow: "#2563eb"
  }),
  aerial_king: Object.freeze({
    id: "aerial_king",
    name: "\u5236\u7A7A\u9738\u4E3B",
    short: "\u5236\u7A7A",
    badge: "\u5236\u7A7A\u9738\u4E3B",
    groups: Object.freeze([1, 3]),
    desc: "\u5934\u7403\u4E89\u9876\u3001\u9AD8\u7A7A\u89E3\u56F4\u4E0E\u89D2\u7403\u5934\u69CC\u653B\u95E8\u5168\u9762\u5F3A\u5316",
    color: "#8b5cf6",
    glow: "#7c3aed"
  }),
  iron_wall: Object.freeze({
    id: "iron_wall",
    name: "\u94C1\u95F8\u62E6\u622A",
    short: "\u94C1\u95F8",
    badge: "\u94C1\u95F8\u62E6\u622A",
    groups: Object.freeze([1, 2]),
    desc: "\u62A2\u65AD\u3001\u7981\u533A\u5C01\u5835\u4E0E\u4F20\u7403\u62E6\u622A\u5BF9\u6297\u5224\u5B9A\u5168\u9762\u5F3A\u5316",
    color: "#10b981",
    glow: "#059669"
  }),
  miracle_save: Object.freeze({
    id: "miracle_save",
    name: "\u95E8\u7EBF\u795E\u6251",
    short: "\u795E\u6251",
    badge: "\u95E8\u7EBF\u795E\u6251",
    groups: Object.freeze([0]),
    desc: "\u9762\u5BF9\u9AD8\u5371\u5C04\u95E8\u6216\u8FDC\u5C04\u91CD\u70AE\u89E6\u53D1\u95E8\u7EBF\u795E\u6251\uFF0C\u6251\u6551\u4E0E\u62B1\u7A33\u7387\u663E\u8457\u8DC3\u5347",
    color: "#38bdf8",
    glow: "#0284c7"
  }),
  set_piece: Object.freeze({
    id: "set_piece",
    name: "\u5B9A\u4F4D\u7403\u5927\u5E08",
    short: "\u5B9A\u4F4D\u7403",
    badge: "\u5B9A\u4F4D\u7403\u5927\u5E08",
    groups: Object.freeze([1, 2, 3]),
    desc: "\u4E3B\u7F5A\u70B9\u7403\u3001\u4EFB\u610F\u7403\u4E0E\u89D2\u7403\u65F6\u5927\u5E45\u63D0\u5347\u7CBE\u51C6\u5EA6\u4E0E\u76F4\u63A5\u7834\u95E8\u5A01\u80C1",
    color: "#eab308",
    glow: "#ca8a04"
  })
}), ACE_SKILL_IDS = Object.freeze(Object.keys(ACE_SKILLS));
function isValidAceSkill(id2) {
  return typeof id2 == "string" && Object.prototype.hasOwnProperty.call(ACE_SKILLS, id2);
}
function aceSkillMeta(id2) {
  return isValidAceSkill(id2) ? ACE_SKILLS[id2] : null;
}
function posGroupOf(p) {
  let pos = String(p?.primaryPos || p?.role || "");
  return /门将/.test(pos) ? 0 : /卫/.test(pos) ? 1 : /锋/.test(pos) ? 3 : 2;
}
function attrOf(p, idx, key2) {
  return Array.isArray(p?.attributes) && Number.isFinite(p.attributes[idx]) ? Number(p.attributes[idx]) : key2 && Number.isFinite(p?.[key2]) ? Number(p[key2]) : 5;
}
function migrateLegacySpecial(p) {
  if (!p) return null;
  if (isValidAceSkill(p.aceSkill)) return p.aceSkill;
  let sp = p.special;
  if (sp == null) return null;
  let g = posGroupOf(p), pos = String(p.primaryPos || ""), isWing = /边|翼/.test(pos);
  return sp === 11 || g === 0 ? "miracle_save" : sp === 10 ? "aerial_king" : sp === 7 || sp === 8 ? "iron_wall" : sp === 6 ? g === 3 && attrOf(p, 6, "shooting") >= 7 ? "poacher" : "long_shot" : sp === 3 ? isWing ? "whipped_cross" : "through_pass" : sp === 5 ? isWing || g === 1 ? "whipped_cross" : g === 3 ? "long_shot" : "through_pass" : sp === 4 ? attrOf(p, 3, "passing") >= 7 && g >= 1 ? "set_piece" : g === 3 ? "poacher" : g === 1 ? "iron_wall" : "through_pass" : null;
}
function playerAceSkill(p) {
  return p ? isValidAceSkill(p.aceSkill) ? p.aceSkill : migrateLegacySpecial(p) : null;
}
function pickAceSkillForPlayer(p, rng = () => 0.5) {
  if (!p) return null;
  let g = posGroupOf(p);
  if (g === 0) return "miracle_save";
  let pos = String(p.primaryPos || ""), isWing = /边|翼/.test(pos), isCb = /中卫/.test(pos), isDm = /后腰/.test(pos), pass = attrOf(p, 3, "passing"), drib = attrOf(p, 5, "dribbling"), shot = attrOf(p, 6, "shooting"), tack = attrOf(p, 7, "pressing"), phys = attrOf(p, 8, "strength"), head = attrOf(p, 10, "heading"), xWidth = Number(p.preferences?.xWidth) || 0, xRisk = Number(p.preferences?.xRisk) || 0, xFinish = Number(p.preferences?.xFinish) || 0, candidates = [];
  g === 1 ? (candidates.push(["iron_wall", tack * 1.4 + phys * 0.6 + (isCb ? 2 : 0)]), (isCb || head >= 7) && candidates.push(["aerial_king", head * 1.5 + phys * 0.5 + (isCb ? 1.5 : 0)]), (isWing || xWidth > 0) && candidates.push(["whipped_cross", pass * 1.1 + drib * 0.8 + (isWing ? 3.5 : 0)]), pass >= 7 && candidates.push(["set_piece", pass * 1.15 + shot * 0.4])) : g === 2 ? (candidates.push(["through_pass", pass * 1.35 + (xRisk > 0 ? 1.8 : 0) + (isDm ? -1 : 1)]), candidates.push(["iron_wall", tack * 1.3 + phys * 0.5 + (isDm ? 3.5 : -1)]), (isWing || xWidth > 0) && candidates.push(["whipped_cross", pass * 1.1 + drib * 0.8 + (isWing ? 3.2 : 0)]), shot >= 6 && candidates.push(["long_shot", shot * 1.25 + (xFinish > 0 ? 1.5 : 0)]), pass >= 6 && shot >= 6 && candidates.push(["set_piece", (pass + shot) * 0.72 + 1.2])) : (candidates.push(["poacher", shot * 1.35 + attrOf(p, 4, "control") * 0.5 + (isWing ? -1.5 : 1.5)]), candidates.push(["long_shot", shot * 1.25 + (xFinish > 0 ? 1.4 : 0) + (isWing ? 1 : 0)]), head >= 7 && !isWing && candidates.push(["aerial_king", head * 1.45 + phys * 0.5]), (isWing || xWidth > 0) && candidates.push(["whipped_cross", pass * 1.1 + drib * 0.9 + (isWing ? 3 : 0)]), pass >= 7 && candidates.push(["through_pass", pass * 1.15 + drib * 0.5]), pass >= 6 && shot >= 7 && candidates.push(["set_piece", (pass + shot) * 0.7])), candidates.sort((a, b) => b[1] - a[1]);
  let top = candidates.slice(0, Math.min(3, candidates.length)), r = rng();
  return top.length === 1 || r < 0.56 ? top[0][0] : top.length === 2 || r < 0.84 ? top[1][0] : top[2][0];
}
function autoPickDuty(people, starterIds, kind, season = 1) {
  let candidates = (starterIds || []).map((uid) => people?.[uid]).filter((p) => p && p.job === "player"), outfield = candidates.filter((p) => posGroupOf(p) !== 0), pool = kind === "captain" ? candidates : outfield.length ? outfield : candidates;
  if (!pool.length) return null;
  let scoreOf = (p) => {
    let a = p.attributes || [], pass = a[3] || 5, ctrl = a[4] || 5, shot = a[6] || 5, mental = a[9] || 5, ace = playerAceSkill(p);
    if (kind === "penalty")
      return shot * 3 + mental * 1.4 + ctrl * 0.8 + (ace === "set_piece" ? 14 : ace === "poacher" ? 5 : ace === "long_shot" ? 3 : 0);
    if (kind === "freeKick")
      return pass * 2.1 + shot * 2.1 + ctrl * 0.9 + (ace === "set_piece" ? 16 : ace === "long_shot" ? 5 : ace === "whipped_cross" ? 4 : 0);
    if (kind === "corner")
      return pass * 2.8 + ctrl * 1 + (ace === "set_piece" ? 15 : ace === "whipped_cross" ? 10 : ace === "through_pass" ? 3 : 0);
    let birthYear = Number(String(p.born || "2000").slice(0, 4)) || 2e3, pAge = 2025 + season - birthYear, obey = Number(p.preferences?.xObey) || 0;
    return mental * 3.2 + obey * 2.4 + Math.min(10, Math.max(0, pAge - 21)) * 0.9 + a.reduce((x, y) => x + y, 0) / 12 * 1.4;
  };
  return pool.slice().sort((a, b) => scoreOf(b) - scoreOf(a) || String(a.id).localeCompare(String(b.id)))[0]?.id || null;
}
function resolveClubDuties(s, clubId, starterIds, preferred = null) {
  let t = s.world.clubs[clubId], src = preferred || (clubId === s.club ? s.plan?.duties : t?.duties) || {}, people = s.world.people, outfieldIds = (starterIds || []).filter((uid) => people[uid] && posGroupOf(people[uid]) !== 0), validOut = (uid) => uid && outfieldIds.includes(uid), validAny = (uid) => uid && (starterIds || []).includes(uid);
  return {
    penalty: validOut(src.penalty) ? src.penalty : autoPickDuty(people, starterIds, "penalty", s.season),
    freeKick: validOut(src.freeKick) ? src.freeKick : autoPickDuty(people, starterIds, "freeKick", s.season),
    corner: validOut(src.corner) ? src.corner : autoPickDuty(people, starterIds, "corner", s.season),
    captain: validAny(src.captain) ? src.captain : autoPickDuty(people, starterIds, "captain", s.season)
  };
}

// src/game/competition/pyramid.js
var DIV_NAMES = Object.freeze(["\u8D85\u7EA7\u8054\u8D5B", "\u7532\u7EA7\u8054\u8D5B", "\u4E59\u7EA7\u8054\u8D5B"]), DIV_SHORT = Object.freeze(["\u8D85\u8054", "\u7532\u7EA7", "\u4E59\u7EA7"]), ALL_CLUBS = Object.freeze([
  // Tier 0 · 超级联赛 (0..9, exact V8.0 clubs preserved)
  "\u6D77\u6E2F\u57CE",
  "\u6C5F\u5357\u8054",
  "\u5C71\u57CE\u7ADE\u6280",
  "\u5317\u5DDD",
  "\u6EE8\u6D77\u84DD\u661F",
  "\u677E\u6797",
  "\u6CB3\u897F\u8054",
  "\u5357\u5CAD",
  "\u4E1C\u6E56\u57CE",
  "\u897F\u6E7E",
  // Tier 1 · 甲级联赛 (10..19)
  "\u91D1\u9675\u51E4\u51F0",
  "\u6D25\u95E8\u6D77\u72EE",
  "\u84C9\u57CE\u9752\u7AF9",
  "\u9E6D\u5C9B\u6D77\u98CE",
  "\u94B1\u5858\u6C5F\u6F6E",
  "\u9F50\u9C81\u6CF0\u5CB3",
  "\u5173\u4E2D\u79E6\u5DDD",
  "\u695A\u6C5F\u98DE\u7FFC",
  "\u76DB\u4EAC\u94C1\u9A91",
  "\u5CAD\u5357\u6728\u68C9",
  // Tier 2 · 乙级联赛 (20..29)
  "\u6E14\u6751\u6D77\u9E25",
  "\u94C1\u5382\u8054",
  "\u8FD0\u6CB3\u821F\u5B50",
  "\u77FF\u5C71\u7EA2\u661F",
  "\u53E4\u57CE\u5148\u950B",
  "\u6EAA\u8C37\u9752\u5E74",
  "\u76D0\u57CE\u767D\u9E6D",
  "\u5C71\u811A\u8054\u5408",
  "\u6E2F\u53E3\u706F\u5854",
  "\u9EA6\u7530\u52C7\u58EB"
]), COACH_NAMES = Object.freeze([
  // Tier 0
  "\u987E\u950B",
  "\u848B\u6850",
  "\u9646\u5B81",
  "\u6C88\u6BC5",
  "\u90B1\u96E8",
  "\u5E84\u94ED",
  "\u5B8B\u51E1",
  "\u90ED\u777F",
  "\u6C6A\u6D69",
  "\u65B9\u54F2",
  // Tier 1
  "\u97E9\u7ACB\u8BDA",
  "\u8D3A\u957F\u6797",
  "\u9093\u660E\u8FDC",
  "\u5085\u9752\u5C71",
  "\u4E25\u5FD7\u519B",
  "\u8463\u5EFA\u534E",
  "\u8303\u6587\u535A",
  "\u77F3\u6D77\u6D9B",
  "\u5D14\u632F\u4E1C",
  "\u5415\u666F\u5DDD",
  // Tier 2
  "\u4E01\u5B88\u4E1A",
  "\u4EFB\u6653\u5CF0",
  "\u8881\u5927\u52C7",
  "\u859B\u542F\u660E",
  "\u59DC\u94C1\u519B",
  "\u96F7\u5411\u4E1C",
  "\u7530\u6811\u4EBA",
  "\u97E6\u5B50\u5065",
  "\u845B\u6625\u751F",
  "\u7126\u6C38\u5EB7"
]), CLUB_HUES = Object.freeze([
  // Tier 0 (exact existing hues)
  153,
  208,
  22,
  267,
  189,
  115,
  348,
  181,
  220,
  40,
  // Tier 1
  12,
  200,
  142,
  174,
  232,
  34,
  285,
  326,
  248,
  8,
  // Tier 2
  196,
  214,
  162,
  356,
  46,
  128,
  186,
  28,
  256,
  84
]), DIV_POOLS = Object.freeze([
  Object.freeze({
    div: 0,
    name: "\u8D85\u7EA7\u8054\u8D5B",
    short: "\u8D85\u8054",
    total: 28e4,
    base: 16e4,
    mid: 12e4,
    minShare: 0.04,
    maxShare: 0.18,
    baseTiers: Object.freeze([2e4, 16500, 13500]),
    // 2×2000 + 4×1650 + 4×1350 = 16000 万
    classicBase: 16e3,
    injectLo: 2e3,
    injectHi: 4800,
    injectBase: 1400,
    injectSlope: 28,
    heatTarget: 62
  }),
  Object.freeze({
    div: 1,
    name: "\u7532\u7EA7\u8054\u8D5B",
    short: "\u7532\u7EA7",
    total: 15e4,
    base: 95e3,
    mid: 55e3,
    minShare: 0.05,
    maxShare: 0.17,
    baseTiers: Object.freeze([11500, 9500, 8500]),
    // 2×1150 + 4×950 + 4×850 = 9500 万
    classicBase: 9500,
    injectLo: 1100,
    injectHi: 2600,
    injectBase: 800,
    injectSlope: 15,
    heatTarget: 54
  }),
  Object.freeze({
    div: 2,
    name: "\u4E59\u7EA7\u8054\u8D5B",
    short: "\u4E59\u7EA7",
    total: 92e3,
    base: 62e3,
    mid: 3e4,
    minShare: 0.06,
    maxShare: 0.15,
    baseTiers: Object.freeze([7e3, 6200, 5800]),
    // 2×700 + 4×620 + 4×580 = 6200 万 (min 580+180=760 > 738 min payroll!)
    classicBase: 6200,
    injectLo: 700,
    injectHi: 1700,
    injectBase: 500,
    injectSlope: 10,
    heatTarget: 46
  })
]), CUP_SEEDED_LABELS = Object.freeze([
  "\u8DB3\u534F\u676F\u8D44\u683C\u8D5B\u4E00",
  "\u8DB3\u534F\u676F\u8D44\u683C\u8D5B\u4E8C",
  "\u8DB3\u534F\u676F\u5341\u516D\u5F3A",
  "\u8DB3\u534F\u676F\u516B\u5F3A",
  "\u8DB3\u534F\u676F\u534A\u51B3\u8D5B",
  "\u8DB3\u534F\u676F\u51B3\u8D5B"
]), CUP_LEGACY_LABELS = Object.freeze([
  "\u676F\u8D5B\u8D44\u683C\u8D5B",
  "\u676F\u8D5B\u516B\u5F3A",
  "\u676F\u8D5B\u534A\u51B3\u8D5B",
  "\u676F\u8D5B\u51B3\u8D5B"
]), CUP_SEEDED_AFTER_ROUND = Object.freeze([1, 3, 6, 10, 14, 18]), CUP_LEGACY_AFTER_ROUND = Object.freeze([2, 6, 12, 18]);
function divOfClub(sOrWorld, clubId) {
  let t = (sOrWorld?.world || sOrWorld)?.clubs?.[clubId];
  return Number.isInteger(t?.div) && t.div >= 0 && t.div < 3 ? t.div : Math.min(2, Math.floor(Math.max(0, Number(clubId) || 0) / 10));
}
function clubsInDiv(sOrWorld, div = 0) {
  let w = sOrWorld?.world || sOrWorld, clubs2 = w?.clubs || [];
  return clubs2.length <= 10 ? div === 0 ? clubs2.map((t) => t.id) : [] : clubs2.filter((t) => divOfClub(w, t.id) === div).map((t) => t.id);
}
function myDivOf(s) {
  return divOfClub(s, s?.club ?? 0);
}
function divPoolCfg(div = 0) {
  return DIV_POOLS[div] || DIV_POOLS[0];
}
function divLabel(div = 0) {
  return DIV_NAMES[div] || DIV_NAMES[0];
}
function isSeededCup(s) {
  return s?.cupFormat === "seeded6" ? !0 : s?.cupFormat === "legacy4" ? !1 : (s?.weeks || []).filter((w) => w.kind === "cup").length === 6;
}
function cupFinalRound(s) {
  return isSeededCup(s) ? 5 : 3;
}
function cupLabelFor(s, round) {
  return (isSeededCup(s) ? CUP_SEEDED_LABELS : CUP_LEGACY_LABELS)[round] || "\u676F\u8D5B\u7B2C " + (round + 1) + " \u8F6E";
}
function clubHeritageRank(t) {
  let key2 = t?.persona?.tierKey;
  return key2 === "giant" ? 3 : key2 === "contender" ? 2 : key2 === "stubborn" ? 1 : 0;
}
function allocateDivisionBasePools(clubsInDivision, div = 0, mode = "tiered") {
  let cfg = divPoolCfg(div), out = /* @__PURE__ */ new Map();
  if (!clubsInDivision.length) return out;
  if (mode === "classic") {
    for (let t of clubsInDivision) out.set(t.id, cfg.classicBase);
    return out;
  }
  let sorted = clubsInDivision.slice().sort(
    (a, b) => clubHeritageRank(b) - clubHeritageRank(a) || (b.fanHeat ?? 55) - (a.fanHeat ?? 55) || a.id - b.id
  ), [hi, mid, lo] = cfg.baseTiers;
  for (let i = 0; i < sorted.length; i++) {
    let amt = i < 2 ? hi : i < 6 ? mid : lo;
    out.set(sorted[i].id, amt);
  }
  return out;
}
function fastSimulateMatch(s, w, f, { selectXIForFormation: selectXIForFormation2, isKeeper: isKeeper3, shirtOf: shirtOf3, banById: banById2, availableEnergyById: availableEnergyById2, rating: rating4, seeded: seeded2, hash: hash2 }) {
  let world = s.world, people = world.people, rng = seeded2(hash2(`${world.seed}/fsim/${s.season}/${w.kind}/${w.round}/${f.id}/${f.home}-${f.away}`)), buildSide = (clubId) => {
    let t = world.clubs[clubId], formation = Number.isInteger(t.lastFormation) ? t.lastFormation : t.persona?.formation ?? 0, xi = selectXIForFormation2(world, clubId, formation, {
      banned: (uid) => !!banById2(s, w.kind, uid),
      energyOf: (uid) => availableEnergyById2(s, w, uid),
      respectFatigue: !0
    });
    if (xi.length < 11) {
      let used = new Set(xi);
      for (let uid of t.shirts) {
        if (xi.length >= 11) break;
        used.has(uid) || (xi.push(uid), used.add(uid));
      }
    }
    let players = xi.map((uid) => people[uid]).filter(Boolean), avgR = players.reduce((sum, p) => sum + rating4(p), 0) / Math.max(1, players.length), avgEn = xi.reduce((sum, uid) => sum + availableEnergyById2(s, w, uid), 0) / Math.max(1, xi.length), aceCount = players.filter((p) => p.aceSkill).length, boss = people[t.boss], order = t.persona?.defaultOrder || "balanced", attBias = order === "attack" ? 0.14 : order === "wing" ? 0.08 : order === "defend" ? -0.14 : 0, defBias = order === "defend" ? 0.14 : order === "attack" ? -0.1 : 0, eff = avgR + aceCount * 0.35 + (avgEn - 85) * 0.05 + ((boss?.profile?.level || 1) - 1) * 0.7;
    return { clubId, t, xi, players, avgR, eff, attBias, defBias };
  }, homeSide = buildSide(f.home), awaySide = buildSide(f.away), diff = homeSide.eff + 1.8 - awaySide.eff, sampleGoals = (lambda) => {
    let L = Math.exp(-Math.max(0.18, Math.min(4.2, lambda))), k = 0, p = 1;
    do
      k++, p *= rng();
    while (p > L && k < 7);
    return k - 1;
  }, lamHome = Math.max(0.28, Math.min(3.5, 1.32 + diff * 0.058 + homeSide.attBias - awaySide.defBias)), lamAway = Math.max(0.22, Math.min(3.3, 1.12 - diff * 0.055 + awaySide.attBias - homeSide.defBias)), homeGoals = sampleGoals(lamHome), awayGoals = sampleGoals(lamAway), appearances2 = { [f.home]: {}, [f.away]: {} }, cards = { [f.home]: {}, [f.away]: {} }, energy = { [f.home]: {}, [f.away]: {} }, goalEvents = [], pickWeighted = (list2, weightFn) => {
    let weights = list2.map((item) => Math.max(0.1, weightFn(item))), total = weights.reduce((a, b) => a + b, 0), r = rng() * total;
    for (let i = 0; i < list2.length; i++)
      if (r -= weights[i], r <= 0) return list2[i];
    return list2[list2.length - 1];
  }, populateSide = (side, goalsFor) => {
    let outfield = side.xi.filter((uid) => !isKeeper3(people[uid]));
    for (let uid of side.xi) {
      let no = shirtOf3(s, side.clubId, uid) || 1;
      appearances2[side.clubId][uid] = [0, 0, no];
      let startEn = availableEnergyById2(s, w, uid), stam = people[uid]?.attributes?.[2] ?? 6, drain = isKeeper3(people[uid]) ? 7 + rng() * 6 : 30 + rng() * 16 - stam * 0.9;
      energy[side.clubId][uid] = Math.round(Math.max(28, Math.min(98, startEn - Math.max(7, drain))));
      let tough = people[uid]?.preferences?.xTough ?? 0, yProb = 0.08 + Math.max(0, tough) * 0.025, roll = rng();
      roll < 4e-3 + Math.max(0, tough) * 2e-3 ? cards[side.clubId][uid] = "red" : roll < yProb && (cards[side.clubId][uid] = "yellow");
    }
    for (let g = 0; g < goalsFor; g++) {
      let scorerUid = pickWeighted(outfield.length ? outfield : side.xi, (uid) => {
        let p = people[uid];
        return (/锋/.test(p?.primaryPos || "") ? 4.5 : /中场|前腰|前卫/.test(p?.primaryPos || "") ? 2.1 : 0.6) * (0.6 + (p?.attributes?.[6] || 5) * 0.14);
      });
      if (appearances2[side.clubId][scorerUid][0]++, outfield.length > 1 && rng() < 0.76) {
        let assisterUid = pickWeighted(outfield.filter((u) => u !== scorerUid), (uid) => {
          let p = people[uid];
          return (/前腰|中场|边锋|前卫/.test(p?.primaryPos || "") ? 3.2 : /锋/.test(p?.primaryPos || "") ? 1.8 : 0.8) * (0.6 + (p?.attributes?.[3] || 5) * 0.14);
        });
        appearances2[side.clubId][assisterUid][1]++;
      }
      goalEvents.push({
        round: 4 + Math.floor(rng() * 75),
        club: side.clubId,
        uid: scorerUid,
        shirt: shirtOf3(s, side.clubId, scorerUid) || 1
      });
    }
  };
  populateSide(homeSide, homeGoals), populateSide(awaySide, awayGoals), goalEvents.sort((a, b) => a.round - b.round);
  let hs = 0, as = 0, goals = goalEvents.map((ev) => (ev.club === f.home ? hs++ : as++, [ev.round, ev.club, ev.uid, hs, as, "goal", ev.shirt])), shotsH = Math.max(homeGoals + 1, Math.round(6 + lamHome * 4.5 + rng() * 5)), shotsA = Math.max(awayGoals + 1, Math.round(5 + lamAway * 4.5 + rng() * 5)), counts = [
    [shotsH, 28 + Math.floor(rng() * 24), 45 + Math.floor(rng() * 35)],
    [shotsA, 28 + Math.floor(rng() * 24), 45 + Math.floor(rng() * 35)]
  ], res = {
    home: homeGoals,
    away: awayGoals,
    appearances: appearances2,
    cards,
    energy,
    report: { counts, goals }
  };
  if (w.kind === "cup" && homeGoals === awayGoals) {
    let hWinProb = Math.max(0.35, Math.min(0.65, 0.5 + diff * 0.015)), hWin = rng() < hWinProb, base = 3 + Math.floor(rng() * 3);
    res.penaltyWinner = hWin ? f.home : f.away, res.penalties = hWin ? [base + 1, base] : [base, base + 1];
  }
  return res;
}

// src/game/competition/world.js
var id = () => globalThis.crypto?.randomUUID?.() ?? Date.now().toString(36) + "-" + Math.floor(performance.now() * 1e3);
var isKeeper = (p) => !!(p && /门将/.test(p.primaryPos || "")), SCENE_BASIC = ["C04", "C07", "C11", "C26", "N01", "N02"], SCENE_ADV = ["C01", "C02", "C04", "C05", "C06", "C07", "C10", "C11", "C12", "C18", "C19", "C26", "A05", "N01", "N02", "N03", "N04"], COMBO_BY_TMPL = { 2: ["defence_follow"], 3: ["defence_follow"], 7: ["receive_follow", "escape_follow"], 9: ["receive_finish", "dribble_follow"], 10: ["receive_finish", "dribble_follow"] };
function defaultPlayerSkills(templateNum, goalie = !1) {
  let n = Number(templateNum) || 0, gk = goalie || n === 1 || n === 16;
  return {
    combination: [...COMBO_BY_TMPL[n] || []],
    offballRun: [7, 9, 10].includes(n),
    defensiveBurst: [2, 3].includes(n),
    scene: gk ? ["S05"] : n >= 9 ? [...SCENE_ADV] : [...SCENE_BASIC]
  };
}
function seeded(seed) {
  let v = seed >>> 0;
  return () => (v = Math.imul(v, 1664525) + 1013904223 >>> 0) / 4294967296;
}
var surnames2 = "\u9676\u9B4F\u79E6\u6F58\u5510\u9AD8\u718A\u66F9\u8BB8\u59DC\u97E9\u8D3A\u9093\u5085\u4E25\u8463\u8303\u77F3\u5D14\u5415\u4E01\u4EFB\u8881\u859B\u96F7\u7530\u97E6\u845B\u7126\u5F6D", given2 = ["\u68EE", "\u6D69\u6668", "\u6CFD", "\u6E05\u6E90", "\u5B50\u8C26", "\u5F66\u9716", "\u665F", "\u542F\u822A", "\u660E\u8FDC", "\u5B50\u8C6A", "\u5FD7\u8FDC", "\u4FEE\u9F50"];
function shirtOf2(s, club2, uid) {
  let t = s.world.clubs[club2];
  if (t?.numbers && Number.isInteger(t.numbers[uid])) return t.numbers[uid];
  let cover = s.cover?.find((x) => x.c === club2 && x.uid === uid);
  if (cover) return cover.num;
  let i = t?.shirts?.indexOf(uid);
  return i >= 0 ? i + 1 : null;
}
function uidByShirt(s, club2, num) {
  let n = Number(num), t = s.world.clubs[club2];
  if (!t || !Number.isInteger(n)) return null;
  if (t.numbers) {
    let found = t.shirts.find((uid) => t.numbers[uid] === n);
    if (found) return found;
  } else if (n >= 1 && n <= t.shirts.length) return t.shirts[n - 1];
  let cover = s.cover?.find((x) => x.c === club2 && x.num === n);
  return cover ? cover.uid : null;
}
function freeShirtNumber(s, club2, preferred = null, extraUsed = []) {
  let t = s.world.clubs[club2], retired = Object.keys(t?.retiredNumbers || {}).map(Number), used = /* @__PURE__ */ new Set([...Object.values(t?.numbers || {}), ...retired, ...(s.cover || []).filter((x) => x.c === club2).map((x) => x.num), ...extraUsed]);
  if (Number.isInteger(preferred) && preferred >= 1 && preferred <= 99 && !used.has(preferred)) return preferred;
  for (let n = 1; n <= 99; n++) if (!used.has(n)) return n;
  return 99;
}
var personId = (s, club2, numOrUid) => typeof numOrUid == "string" && s.world.people[numOrUid] ? numOrUid : uidByShirt(s, club2, numOrUid);
var age = (person, season) => 2025 + season - Number(person.born.slice(0, 4));
function strength(s, club2) {
  let slots2 = s.world.clubs[club2].shirts, rank = (goalie) => slots2.flatMap((id2) => {
    let p = s.world.people[id2];
    if (isKeeper(p) !== goalie) return [];
    let a = p.attributes;
    return [goalie ? a[11] * 10 : a.slice(0, 9).reduce((v, x) => v + x, 0) + a[10]];
  }).sort((a, b) => b - a);
  return (rank(!0)[0] || 0) + rank(!1).slice(0, 10).reduce((a, b) => a + b, 0);
}
var INIT_HEAT_30 = [
  82,
  76,
  70,
  66,
  64,
  60,
  56,
  54,
  72,
  52,
  62,
  60,
  56,
  54,
  55,
  54,
  52,
  50,
  48,
  47,
  50,
  48,
  46,
  45,
  44,
  45,
  42,
  43,
  41,
  40
], TIERED_HEAT_30 = [
  86,
  72,
  84,
  58,
  69,
  66,
  55,
  57,
  73,
  46,
  64,
  62,
  58,
  56,
  57,
  55,
  53,
  51,
  48,
  47,
  52,
  50,
  47,
  46,
  45,
  47,
  43,
  44,
  42,
  38
];
function buildClubEntry(c, name, strengthClub, { club: club2 = 0, coach = "\u6797\u6559\u7EC3", mode = "tiered", rng, people, contracts, season = 1 }) {
  let classic = mode === "classic", div = Math.min(2, Math.floor(c / 10)), boss = "coach-" + c, shirts = [], numbers = {}, persona = CLUB_PERSONAS[c] || CLUB_PERSONAS[c % 10] || CLUB_PERSONAS[0], powerMeta = CLUB_PERSONAS[strengthClub] || persona;
  people[boss] = {
    id: boss,
    job: "coach",
    name: c === club2 ? coach.trim().slice(0, 18) || "\u6797\u6559\u7EC3" : COACH_NAMES[c] || "\u4E3B\u5E05" + c,
    born: 1980 - c % 15 + "-01-01",
    nationality: "\u4E2D\u56FD",
    profile: profile(c % 10),
    human: c === club2
  }, contracts[boss] = { club: c, wageK: 0, job: "coach" };
  let heatBase = classic ? INIT_HEAT_30[c] ?? 50 : TIERED_HEAT_30[strengthClub] ?? 50, teamPersona = classic ? { tierKey: "classic", tierLabel: div === 0 ? "\u8D85\u8054\u7ECF\u5178" : div === 1 ? "\u7532\u7EA7\u7ECF\u5178" : "\u4E59\u7EA7\u7ECF\u5178", formation: 0, defaultOrder: "attack", defaultLane: "balanced", strengthText: "\u6CBF\u7528\u5747\u8861\u540D\u5355\u6A21\u677F", weaknessText: "\u540C\u7EA7\u5404\u961F\u6574\u4F53\u5B9E\u529B\u63A5\u8FD1" } : { tierKey: powerMeta.tierKey, tierLabel: powerMeta.tierLabel, formation: persona.formation, defaultOrder: persona.defaultOrder, defaultLane: persona.defaultLane, strengthText: persona.strengthText, weaknessText: persona.weaknessText }, team = { id: c, name: name || ALL_CLUBS[c] || "\u7403\u961F" + c, div, boss, shirts, numbers, retiredNumbers: {}, youth: [], balance: 3e4, ledger: [], staff: [], target: 5, operations: "normal", fanHeat: heatBase, boardFactor: 100, pool: 3e4, wageBill: 18e3, persona: teamPersona };
  for (let n = 1; n <= 18; n++) {
    let reserve = n > 16, pd = personaPlayerData(c, strengthClub, n, mode, rng, reserve), src = pd.src, { side, num, wageK: _legacyWage, age: _legacyAge, ...raw } = src, uid = reserve ? "reserve-" + c + "-" + n : src.entityId, birth = 2025 + season - pd.age;
    people[uid] = {
      ...raw,
      id: uid,
      entityId: uid,
      job: "player",
      born: birth + "-01-01",
      nationality: "\u4E2D\u56FD",
      primaryPos: pd.primaryPos,
      secondaryPos: pd.secondaryPos,
      attributes: pd.attributes,
      preferences: pd.preferences,
      tendency: { ...src.tendency },
      portrait: [c % 2, num],
      skills: defaultPlayerSkills(reserve ? 0 : n, isKeeper({ ...src, primaryPos: pd.primaryPos })),
      name: reserve ? surnames2[c % surnames2.length] + given2[(n - 17 + (c >= 10 ? 2 + c % 10 : 0)) % given2.length] : src.name
    }, contracts[uid] = { club: c, wageK: pd.wageK, job: "player" }, shirts.push(uid), numbers[uid] = n;
  }
  return team;
}
function buildWorld(names, club2, { coach = "\u6797\u6559\u7EC3", seed = 12345, mode = "tiered", worldId = id(), customClub = null } = {}) {
  let rng = seeded(seed), people = {}, contracts = {}, clubs2 = [], random2 = mode === "random", strengthOrder = Array.from({ length: names.length }, (_, i) => i);
  if (random2)
    for (let start = 0; start < strengthOrder.length; start += 10) {
      let end = Math.min(strengthOrder.length, start + 10);
      for (let i = end - 1; i > start; i--) {
        let j = start + Math.floor(rng() * (i - start + 1));
        [strengthOrder[i], strengthOrder[j]] = [strengthOrder[j], strengthOrder[i]];
      }
    }
  for (let c = 0; c < names.length; c++) {
    let team = buildClubEntry(c, names[c], strengthOrder[c], { club: club2, coach, mode, rng, people, contracts, season: 1 });
    c === club2 && customClub?.name && (team.name = customClub.name, team.customKit = { ...customClub }), clubs2.push(team);
  }
  return { id: worldId, mode, seed, people, contracts, clubs: clubs2, managerId: clubs2[club2].boss, usedNicknames: {} };
}
function validateWorld(s) {
  let { clubs: clubs2, people, contracts, managerId } = s.world, known = /* @__PURE__ */ new Set();
  if (![10, 30].includes(clubs2.length) || clubs2[s.club]?.boss !== managerId || !people[managerId]?.human) throw Error("\u6267\u6559\u5173\u7CFB\u65E0\u6548");
  for (let [i, t] of clubs2.entries()) {
    if (t.id !== i || t.shirts.length !== 18 || !Number.isFinite(t.balance) || !t.numbers || typeof t.numbers != "object") throw Error("\u7403\u961F\u8D44\u6599\u65E0\u6548");
    let seenNums = /* @__PURE__ */ new Set(), gkCount = 0;
    for (let [j, uid] of [t.boss, ...t.shirts].entries()) {
      let p = people[uid], contract = contracts[uid];
      if (!p || p.id !== uid || known.has(uid) || contract?.club !== i || p.job !== (j ? "player" : "coach") || typeof p.name != "string") throw Error("\u4EBA\u5458\u6216\u5408\u540C\u51B2\u7A81");
      if (j) {
        if (p.attributes?.length !== 12 || p.attributes.some((v) => !Number.isFinite(v) || v < 1 || v > 10) || !p.preferences || !Number.isFinite(contract.wageK)) throw Error("\u7403\u5458\u8D44\u6599\u65E0\u6548");
        let num = t.numbers[uid];
        if (!Number.isInteger(num) || num < 1 || num > 99 || seenNums.has(num)) throw Error("\u7403\u8863\u53F7\u7801\u65E0\u6548\u6216\u91CD\u590D");
        seenNums.add(num), isKeeper(p) && gkCount++;
      }
      known.add(uid);
    }
    if (gkCount !== 2 || Object.keys(t.numbers).length !== 18) throw Error("\u7403\u961F\u95E8\u5C06\u6216\u53F7\u7801\u914D\u7F6E\u65E0\u6548");
    if (Array.isArray(t.youth) && t.youth.length) {
      if (t.youth.length !== 5) throw Error("\u9752\u5E74\u961F\u4EBA\u6570\u65E0\u6548");
      let yGk = 0;
      for (let yid of t.youth) {
        let yp = people[yid], yc = contracts[yid];
        if (!yp || yp.id !== yid || known.has(yid) || yp.job !== "player" || yc?.club !== null || yc?.youthClub !== i) throw Error("\u9752\u5E74\u961F\u6210\u5458\u51B2\u7A81");
        isKeeper(yp) && yGk++, known.add(yid);
      }
      if (yGk !== 1) throw Error("\u9752\u5E74\u961F\u95E8\u5C06\u6570\u91CF\u65E0\u6548");
    }
  }
  return !0;
}

// src/game/competition/honours.js
var events = {
  cup: ["\u676F\u8D5B\u51A0\u519B", 3],
  champ: ["\u8054\u8D5B\u51A0\u519B", 5],
  double: ["\u53CC\u51A0\u738B", 5],
  promote: ["\u7387\u961F\u51B2\u7EA7\u6210\u529F", 5],
  dark: ["\u5E26\u9886\u5F31\u961F\u593A\u51A0", 10],
  unbeaten: ["\u4E0D\u8D25\u593A\u51A0", 10],
  turnaround: ["\u53F2\u8BD7\u7EA7\u9006\u8F6C", 5],
  recovery: ["\u8D70\u51FA\u5371\u673A", 5],
  dressingRoom: ["\u5316\u89E3\u66F4\u8863\u5BA4\u5371\u673A", 3],
  worldClass: ["\u57F9\u517B\u51FA\u4E16\u754C\u7EA7\u7403\u5458", 5],
  best: ["\u5E74\u5EA6\u6700\u4F73\u6559\u7EC3", 5],
  loyalty: ["\u575A\u5B88\u4E00\u57CE", 4]
};
function initCoach(previous) {
  return {
    prestige: 30,
    trust: 65,
    failStreak: 0,
    clubStreak: 0,
    ...previous,
    awards: (previous?.awards || []).map((a) => ({ ...a })),
    journal: (previous?.journal || []).map((e) => ({ ...e })),
    stints: (previous?.stints || []).map((x) => ({ ...x }))
  };
}
function remember(s, id2, detail = "", fixture = "") {
  if (!Object.hasOwn(events, id2)) throw Error("\u672A\u77E5\u7684\u6559\u7EC3\u4E8B\u4EF6");
  let { manager: c, season } = s;
  if (c.journal.some((e) => e.season === season && e.id === id2 && e.fixture === fixture)) return !1;
  let first2 = !c.awards.some((a) => a.id === id2);
  if (c.journal.push({ season, id: id2, detail, fixture, first: first2 }), first2) {
    let amount = events[id2][1];
    c.prestige += amount, c.awards.push({ season, id: id2, amount, choice: "prestige" }), s.world?.people?.[s.world.managerId] && (s.world.people[s.world.managerId].fame = c.prestige);
  }
  return !0;
}
var powerRank = (s, club2) => {
  let peers = s?.world?.clubs?.length > 10 ? clubsInDiv(s, divOfClub(s, club2)) : s.strength.map((_, i) => i), myStr = s.strength[club2] ?? 0;
  return 1 + peers.filter((cid) => (s.strength[cid] ?? 0) > myStr).length;
};
function coachOfYear(s, rows) {
  return rows.slice(0, 3).map((r, i) => ({ club: r.club, gain: powerRank(s, r.club) - i - 1 })).reduce((best, r) => r.gain > best.gain ? r : best).club;
}

// src/game/competition/progression.js
var COHESION_INIT = 58, MAX_SHORTLIST = 12, TECH_KEYS = [[11, 4, 3, 9], [7, 10, 3, 4, 9], [3, 4, 5, 7, 9], [6, 4, 10, 5, 9]], PHYS_POOL = [0, 2, 1, 8];
function computeLifecycle(p) {
  if (!p) return { growthEnd: 22, declineStart: 30, retireAt: 35, gRand: 0, dRand: 0, explosive: 5, tech: 5, durability: 5 };
  let posGroup = group2(p), posName = p.primaryPos || "", isWing = /边|翼/.test(posName), isCbDm = /中卫|后腰/.test(posName), a = p.attributes || [], pace = a[0] || 5, carry = a[1] || 5, stam = a[2] || 5, pass = a[3] || 5, ctrl = a[4] || 5, drib = a[5] || 5, shot = a[6] || 5, tack = a[7] || 5, phys = a[8] || 5, mental = a[9] || 5, head = a[10] || 5, gk = a[11] || 5, obey = clamp(Number(p.preferences?.xObey) || 0, -2, 2), explosive = (pace + drib + carry) / 3, tech = posGroup === 0 ? gk * 0.7 + pass * 0.3 : posGroup === 1 ? (tack + pass + ctrl + head) / 4 : posGroup === 3 ? (shot + ctrl + pass + head) / 4 : (pass + ctrl + shot + tack) / 4, durability = (stam + phys) / 2, lcSeed = Number.isInteger(p.lcSeed) ? p.lcSeed : hash("lc/" + (p.id || "")) % 1e3, uG = hash("lcg/" + lcSeed + "/" + (p.id || "")) % 1e3 / 1e3, gRand = uG < 0.12 ? -1 : uG >= 0.94 ? 2 : uG >= 0.85 ? 1 : 0, uD = hash("lcd/" + lcSeed + "/" + (p.id || "")) % 1e3 / 1e3, dRand = uD < 0.13 ? -2 : uD < 0.32 ? -1 : uD >= 0.88 ? 2 : uD >= 0.69 ? 1 : 0, uR = hash("lcr/" + lcSeed + "/" + (p.id || "")) % 1e3 / 1e3, rRand = uR < 0.25 ? -1 : uR >= 0.75 ? 1 : 0, baseG = posGroup === 0 ? 25 : isCbDm ? 24 : posGroup === 3 || isWing ? 22 : 23, attrG = clamp((explosive - tech >= 1.3 ? -1 : 0) + (tech >= 7.2 && tech - explosive >= 0.6 || mental >= 8 ? 1 : 0) + (obey >= 1 && mental >= 7 ? 1 : 0), -1, 2), growthEnd = clamp(baseG + attrG + gRand + (p.lc?.gBonus || 0), posGroup === 0 ? 23 : 20, posGroup === 0 ? 28 : 26), baseD = posGroup === 0 ? 33 : isCbDm ? 31 : posGroup === 3 || isWing ? 29 : 30, durD = durability >= 8.5 ? 2 : durability >= 7.5 ? 1 : durability <= 5 ? -2 : durability <= 5.8 ? -1 : 0, mindD = mental >= 8 && obey >= 1 ? 2 : mental >= 7 && obey >= 1 || mental >= 9 ? 1 : mental <= 5 && obey <= -1 ? -2 : mental <= 4 || obey <= -2 ? -1 : 0, speedPen = posGroup !== 0 && pace - (pass + ctrl) / 2 >= 2 ? -1 : 0, attrD = clamp(durD + mindD + speedPen, -3, 3), declineStart = clamp(baseD + attrD + dRand + (p.lc?.dBonus || 0), posGroup === 0 ? 31 : 27, posGroup === 0 ? 37 : 34), healthTweak = stam >= 8 && mental >= 8 ? 1 : stam <= 4 && mental <= 5 ? -1 : 0, minRetire = Math.min(posGroup === 0 ? 40 : 38, declineStart + 2), retireAt = Math.max(minRetire, clamp(declineStart + 5 + rRand + healthTweak + (p.lc?.rBonus || 0), posGroup === 0 ? 34 : 31, posGroup === 0 ? 40 : 38));
  return { growthEnd, declineStart, retireAt, gRand, dRand, explosive, tech, durability };
}
var isInGrowthPhase = (s, p) => !!(p && years(s, p) <= computeLifecycle(p).growthEnd), maxSeasonBreaks = (s, p, c) => isInGrowthPhase(s, p) || c === s.club && s.focusTraining?.[p.id] ? 2 : 1, seasonBreaksUsed = (s, p) => p?.breakYear === s.season ? p.breakCount || 1 : 0, playerXp = (p) => clamp(Number.isInteger(p?.xp) ? p.xp : 0, 0, 99);
function applyDeterministicBreakthrough(s, p, c, why) {
  if (!p || !why) return { ok: !1 };
  let maxB = maxSeasonBreaks(s, p, c), usedB = seasonBreaksUsed(s, p);
  if (usedB >= maxB) return { ok: !1 };
  let rng = random(s, "xpbreak/" + p.id + "/" + s.season + "/" + (usedB + 1)), detail, curAce = playerAceSkill(p), aceChance = c === s.club && !!s.focusTraining?.[p.id] ? 0.45 : 0.09;
  if (curAce == null && rng() < aceChance) {
    let learned = pickAceSkillForPlayer(p, rng);
    p.aceSkill = learned, p.special = null, detail = "\u9886\u609F\u738B\u724C\u7EDD\u6D3B\u300C" + (aceSkillMeta(learned)?.name || learned) + "\u300D";
  } else {
    let g = group2(p), lc = computeLifecycle(p), isPostGrowth = years(s, p) > lc.growthEnd, canUp = (i) => p.attributes[i] < 10, techOpts = isPostGrowth ? TECH_KEYS[g].filter(canUp) : [], options = techOpts.length ? techOpts : keys[g].filter(canUp);
    if (options.length) {
      let i = options[Math.floor(rng() * options.length)];
      p.attributes[i]++, detail = skills[i] + "\u63D0\u5347\u5230 " + p.attributes[i];
    } else if (curAce == null) {
      let learned = pickAceSkillForPlayer(p, rng);
      p.aceSkill = learned, p.special = null, detail = "\u9886\u609F\u738B\u724C\u7EDD\u6D3B\u300C" + (aceSkillMeta(learned)?.name || learned) + "\u300D";
    } else
      return { ok: !1 };
  }
  if (p.breakYear = s.season, p.breakCount = usedB + 1, c === s.club && p.torchBearer && (s.folkloreMeta ??= {}, s.folkloreMeta.torchBreakCount = (s.folkloreMeta.torchBreakCount || 0) + 1), memory(s, p.id, why + "\uFF0C" + detail), eventLog(s, c, "\u7A81\u7834", p.id, why + "\uFF0C" + detail), c === s.club) {
    let ace = aceSkillMeta(playerAceSkill(p));
    note(s, "break-" + s.season + "-" + p.id + "-" + p.breakCount, p.name + " \xB7 " + detail, why + "\uFF08\u5B9E\u6218\u6210\u957F\u6EE1 100% \u7A81\u7834\uFF09\u3002" + (ace ? "\u738B\u724C\u7EDD\u6D3B\u300C" + ace.name + "\u300D\u5C06\u5728\u6BD4\u8D5B\u4E2D\u76F4\u63A5\u751F\u6548\u3002" : ""), null, { uid: p.id });
  }
  return { ok: !0, detail };
}
function grantEventXp(s, p, c, deltaXp, why) {
  if (!p || p.job !== "player" || !(deltaXp > 0)) return { ok: !1, gained: 0, broke: !1, detail: "" };
  let maxB = maxSeasonBreaks(s, p, c);
  if (seasonBreaksUsed(s, p) >= maxB) return { ok: !0, gained: 0, xp: playerXp(p), broke: !1, detail: "", capped: !0 };
  let xpBefore = playerXp(p), total = xpBefore + Math.round(deltaXp), broke = !1, detail = "";
  if (total >= 100) {
    let res = applyDeterministicBreakthrough(s, p, c, why);
    if (res.ok) {
      if (broke = !0, detail = res.detail, p.xp = seasonBreaksUsed(s, p) >= maxB ? 0 : clamp(total - 100, 0, 95), c === s.club && s.world.clubs[c]?.shirts?.includes(p.id)) {
        s.growthAlerts ??= [];
        let alertId = "ga-" + s.season + "-ev-" + s.day + "-" + p.id + "-" + p.breakCount;
        s.growthAlerts.some((a) => a.id === alertId) || (s.growthAlerts.push({
          id: alertId,
          day: s.day,
          uid: p.id,
          name: p.name,
          num: shirtOf2(s, c, p.id) || 0,
          pos: p.primaryPos,
          rating: rating(p),
          detail,
          breaksUsed: seasonBreaksUsed(s, p),
          breaksMax: maxB
        }), s.growthAlerts.length > 6 && (s.growthAlerts = s.growthAlerts.slice(-6))), rating(p) >= 90 && remember(s, "worldClass", "\u5728\u4EFB\u5185\u7A81\u7834\u81F3\u4F4D\u7F6E\u8BC4\u5206 90 \u5206");
      }
    } else
      p.xp = 99;
  } else
    p.xp = clamp(total, 0, 99);
  return { ok: !0, gained: broke ? 100 - xpBefore + p.xp : p.xp - xpBefore, xp: playerXp(p), broke, detail, capped: !1 };
}
function calcMatchXpGain(s, p, c, { goals = 0, assists = 0, cleanSheet = !1 } = {}) {
  if (!p || p.job !== "player") return 0;
  let a = years(s, p), lc = computeLifecycle(p), obey = clamp(Number(p.preferences?.xObey) || 0, -2, 2), mental = p.attributes?.[9] ?? 5, focused = c === s.club && !!s.focusTraining?.[p.id], gain = 0;
  a <= lc.growthEnd ? gain = (a <= lc.growthEnd - 2 ? 5 : 3) + (mental >= 7 && obey >= 1 ? 1 : 0) : a < lc.declineStart ? gain = a <= lc.growthEnd + 2 ? 2 : 1 : gain = 0, focused && (gain += 7);
  let t = club(s, c), trainer = t?.staff?.[2], asst = t?.staff?.[0], eff = (trainer?.level || 1) + (trainer?.trait === "academy" && a <= lc.growthEnd ? 2 : 0);
  (a < lc.declineStart || focused) && (eff >= 7 ? gain += 2 : eff >= 4 && (gain += 1)), (trainer?.trait === "oldguard" || asst?.trait === "oldguard") && a >= lc.declineStart - 2 && (goals > 0 || assists > 0 || cleanSheet) && (gain += 1);
  let isVet = a >= lc.declineStart;
  return goals > 0 && (gain += Math.min(10, goals * (isVet ? 2 : 5))), assists > 0 && (gain += Math.min(6, assists * (isVet ? 1 : 3))), cleanSheet && group2(p) <= 1 && (a < lc.declineStart || focused) && (gain += a <= lc.growthEnd ? 3 : 1), p.torchBearer && s.season <= p.torchBearer.bonusUntilSeason && (gain = Math.round(gain * 1.35)), Math.max(0, Math.round(gain));
}
function weightedPickAttr(pool, p, rng) {
  let weights = pool.map((k) => Math.max(1, (p.attributes[k] || 1) + (k === 0 || k === 2 ? 2 : 0))), total = weights.reduce((a, b) => a + b, 0), r = rng() * total;
  for (let i = 0; i < pool.length; i++)
    if (r -= weights[i], r <= 0) return pool[i];
  return pool[pool.length - 1];
}
function calcOffseasonDecline(s, p, c, rng) {
  if (!p || p.job !== "player") return [];
  let lc = computeLifecycle(p), over = years(s, p) - lc.declineStart;
  if (over < 0 || p.lc?.shieldYear === s.season) return [];
  let baseChance = over === 0 ? 0.42 : over === 1 ? 0.58 : over === 2 ? 0.74 : Math.min(0.94, 0.84 + (over - 3) * 0.05), stam = p.attributes?.[2] || 5, mental = p.attributes?.[9] || 5, obey = clamp(Number(p.preferences?.xObey) || 0, -2, 2), resMod = (stam >= 8 ? -0.07 : stam <= 5 ? 0.09 : 0) + (mental >= 8 ? -0.06 : mental <= 5 ? 0.07 : 0) + (obey >= 1 ? -0.06 : obey <= -1 ? 0.08 : 0), t = club(s, c), doc = t?.staff?.[3], fit2 = t?.staff?.[4], avgStaff = ((doc?.level || 3) + (fit2?.level || 3)) / 2, staffMod = clamp(-Math.max(0, avgStaff - 4) * 0.035 - (doc?.trait === "academy" || doc?.trait === "oldguard" ? 0.025 : 0), -0.18, 0), riskMod = (p.lc?.riskYear === s.season ? 0.2 : 0) + (p.lc?.halfShieldYear === s.season ? -0.2 : 0), chance1 = clamp(baseChance + resMod + staffMod + riskMod, 0.08, 0.96);
  if (rng() > chance1) return [];
  let pool = PHYS_POOL.filter((k) => (p.attributes[k] || 1) > 1);
  if (!pool.length) return [];
  let dropped = [], j1 = weightedPickAttr(pool, p, rng);
  if (dropped.push(j1), over >= 2) {
    let pool2 = pool.filter((k) => k !== j1);
    if (pool2.length) {
      let chance2 = clamp((over - 1) * 0.2 + resMod * 0.5 + staffMod * 0.6 + riskMod * 0.5, 0.05, 0.7);
      rng() < chance2 && dropped.push(weightedPickAttr(pool2, p, rng));
    }
  }
  return dropped;
}
function settleMatchProgression(s, w, f, day = 0) {
  if (!(!f?.result || !f.lineups))
    for (let c of [f.home, f.away]) {
      let t = club(s, c);
      if (!t) continue;
      let cleanSheet = (f.home === c ? f.result.away : f.result.home) === 0, rows = [];
      for (let [uid, goals = 0, assists = 0, shirt = null] of f.lineups[c] || []) {
        let p = s.world.people[uid];
        if (!p || p.job !== "player") continue;
        let maxB = maxSeasonBreaks(s, p, c), usedB = seasonBreaksUsed(s, p), xpBefore = playerXp(p), gain = 0, broke = !1, breakDetail = null;
        if (usedB < maxB) {
          let rawGain = calcMatchXpGain(s, p, c, { goals, assists, cleanSheet }), total = xpBefore + rawGain;
          if (total >= 100) {
            let why = goals >= 2 ? "\u5355\u573A\u6885\u5F00\u4E8C\u5EA6\u5B9E\u6218\u7A81\u7834" : goals === 1 ? "\u7834\u95E8\u5EFA\u529F\u5B9E\u6218\u7A81\u7834" : assists >= 1 ? "\u9001\u51FA\u52A9\u653B\u5B9E\u6218\u7A81\u7834" : cleanSheet && group2(p) <= 1 ? "\u96F6\u5C01\u9632\u7EBF\u5B9E\u6218\u7A81\u7834" : c === s.club && s.focusTraining?.[uid] ? "\u91CD\u70B9\u57F9\u517B\u5B9E\u6218\u7A81\u7834" : "\u6301\u7EED\u5B9E\u6218\u5386\u7EC3\u7A81\u7834", res = applyDeterministicBreakthrough(s, p, c, why);
            res.ok ? (broke = !0, breakDetail = res.detail, p.xp = seasonBreaksUsed(s, p) >= maxB ? 0 : clamp(total - 100, 0, 95)) : p.xp = 99;
          } else
            p.xp = clamp(total, 0, 99);
          gain = broke ? 100 - xpBefore + p.xp : p.xp - xpBefore;
        }
        rows.push({
          uid,
          name: p.name,
          num: Number.isInteger(shirt) ? shirt : shirtOf2(s, c, uid) || 0,
          gain,
          xpAfter: playerXp(p),
          broke,
          breakDetail
        });
      }
      if (c === s.club) {
        rows.some((x) => x.broke && rating(s.world.people[x.uid]) >= 90) && remember(s, "worldClass", "\u5728\u4EFB\u5185\u7A81\u7834\u81F3\u4F4D\u7F6E\u8BC4\u5206 90 \u5206");
        let top = rows.filter((x) => x.gain > 0 || x.broke).sort((a, b) => (b.broke ? 1e3 : 0) + b.gain - ((a.broke ? 1e3 : 0) + a.gain) || b.xpAfter - a.xpAfter).slice(0, 3), breaks = rows.filter((x) => x.broke).map((x) => ({ uid: x.uid, name: x.name, num: x.num, detail: x.breakDetail || "", rating: rating(s.world.people[x.uid]) }));
        s.lastGrowth = {
          fixtureId: f.id,
          day,
          top: top.map((x) => ({ uid: x.uid, name: x.name, num: x.num, gain: x.gain, xp: x.xpAfter, broke: x.broke, detail: x.breakDetail || "" })),
          breaks
        };
        for (let x of breaks) {
          if (!t.shirts.includes(x.uid)) continue;
          let p = s.world.people[x.uid];
          s.growthAlerts ??= [];
          let alertId = "ga-" + s.season + "-" + f.id + "-" + x.uid;
          s.growthAlerts.some((a) => a.id === alertId) || s.growthAlerts.push({
            id: alertId,
            day,
            uid: x.uid,
            name: x.name,
            num: x.num || shirtOf2(s, c, x.uid) || 0,
            pos: p.primaryPos,
            rating: x.rating,
            detail: x.detail,
            breaksUsed: seasonBreaksUsed(s, p),
            breaksMax: maxSeasonBreaks(s, p, c)
          });
        }
        Array.isArray(s.growthAlerts) && s.growthAlerts.length > 6 && (s.growthAlerts = s.growthAlerts.slice(-6));
      }
    }
}
function canShortlist(s, uid) {
  let p = s?.world?.people?.[uid];
  return !(!p || p.job !== "player" || s.world.clubs[s.club]?.shirts?.includes(uid) || s.world.clubs.some((t) => t.youth?.includes(uid)) || (s.draft?.pool || []).includes(uid) || retiring(s, p));
}
function pruneShortlist(s) {
  if (!Array.isArray(s.shortlist))
    return s.shortlist = [], s.shortlist;
  let seen = /* @__PURE__ */ new Set();
  return s.shortlist = s.shortlist.filter((uid) => seen.has(uid) || !canShortlist(s, uid) ? !1 : (seen.add(uid), !0)).slice(0, MAX_SHORTLIST), s.shortlist;
}

// src/game/competition/economy.js
var clamp2 = (x, lo, hi) => Math.max(lo, Math.min(hi, x)), retiring2 = (s, p) => !!(p && age(p, s.season) >= computeLifecycle(p).retireAt), R_KEYS = [[11, 11, 11, 11, 11, 4, 3, 8], [7, 8, 0, 7, 10, 3, 2, 4], [3, 4, 0, 5, 7, 3, 2, 1], [6, 1, 5, 4, 0, 6, 10, 2]], pGroup = (p) => /门将/.test(p?.primaryPos || "") ? 0 : /卫/.test(p?.primaryPos || "") ? 1 : /锋/.test(p?.primaryPos || "") ? 3 : 2, calcRating = (p) => p?.attributes ? Math.round(R_KEYS[pGroup(p)].reduce((a, i) => a + (p.attributes[i] || 0), 0) * 10 / 8) : 60, LEAGUE_BASE_POOL = DIV_POOLS[0].base, LEAGUE_MID_POOL = DIV_POOLS[0].mid, LEAGUE_TOTAL_POOL = DIV_POOLS[0].total, MIN_MID_SHARE = DIV_POOLS[0].minShare, MAX_MID_SHARE = DIV_POOLS[0].maxShare, MAX_SALES_CARRY = 25e3, MAX_CASH_VAULT = 2e5;
var PLAYER_TIER_WAGES = Object.freeze({ 1: 150, 2: 70, 3: 20 }), STAFF_TIER_WAGES = Object.freeze({ 1: 50, 2: 25, 3: 10 }), TIER_NAMES = Object.freeze({ 1: "\u4E00\u6863\xB7\u9876\u85AA", 2: "\u4E8C\u6863\xB7\u4E3B\u529B", 3: "\u4E09\u6863\xB7\u8F6E\u6362" }), STAFF_TIER_NAMES = Object.freeze({ 1: "\u4E00\u6863\xB7\u540D\u5BBF", 2: "\u4E8C\u6863\xB7\u8D44\u6DF1", 3: "\u4E09\u6863\xB7\u65B0\u9510" }), LEDGER_CATS = Object.freeze({
  base_pool: { label: "\u4FF1\u4E50\u90E8\u57FA\u672C\u76D8\uFF08\u6B7B\u5FE0\u4FDD\u5E95\uFF09", dir: "in" },
  mid_pool: { label: "\u8054\u8D5B\u4E2D\u95F4\u76D8\uFF08\u5546\u4E1A\u62A2\u593A\uFF09", dir: "in" },
  broadcast: { label: "\u4FF1\u4E50\u90E8\u57FA\u672C\u76D8\uFF08\u6309\u8F6E\u5230\u8D26\uFF09", dir: "in" },
  gate: { label: "\u8054\u8D5B\u4E2D\u95F4\u76D8\uFF08\u4E3B\u573A\u5230\u8D26\uFF09", dir: "in" },
  sponsor: { label: "\u8D5E\u52A9\u98CE\u683C\u52A0\u6743\u5206\u7EA2", dir: "in" },
  prize: { label: "\u8363\u8A89\u4E0E\u6218\u7EE9\u5546\u4E1A\u5206\u6210", dir: "in" },
  transfer_in: { label: "\u5356\u4EBA\u8F6C\u4F1A\u8D39\uFF08\u8FDB\u7559\u5B58\u4E13\u6237\uFF09", dir: "in" },
  inject: { label: "\u80A1\u4E1C\u672C\u5B63\u5A01\u671B\u52A0\u62E8", dir: "in" },
  other_in: { label: "\u5176\u4ED6\u6536\u5165", dir: "in" },
  wage_player: { label: "\u4E00\u7EBF\u961F\u4E09\u6863\u5468\u85AA", dir: "out" },
  wage_staff: { label: "\u6559\u7EC3\u4E0E\u804C\u5458\u4E09\u6863\u5468\u85AA", dir: "out" },
  transfer_out: { label: "\u4E70\u4EBA\u8F6C\u4F1A\u8D39\u652F\u51FA", dir: "out" },
  buyout: { label: "\u5168\u989D\u89E3\u7EA6\u8D54\u507F\u91D1", dir: "out" },
  staff_ops: { label: "\u804C\u5458\u8058\u4EFB\u4E0E\u8FDB\u4FEE", dir: "out" },
  focus: { label: "\u91CD\u70B9\u57F9\u517B\u4E13\u9879\u8D39", dir: "out" },
  other_out: { label: "\u5176\u4ED6\u652F\u51FA", dir: "out" }
}), INIT_HEAT = [
  82,
  76,
  70,
  66,
  64,
  60,
  56,
  54,
  72,
  52,
  62,
  60,
  56,
  54,
  55,
  54,
  52,
  50,
  48,
  47,
  50,
  48,
  46,
  45,
  44,
  45,
  42,
  43,
  41,
  40
];
function playerTierScore(p) {
  if (!p) return 60;
  let aim = Number.isInteger(p.aim) ? p.aim : 2;
  return calcRating(p) + (2 - aim) * 2;
}
function playerTargetTier(p) {
  let eff = playerTierScore(p);
  return eff >= 78 ? 1 : eff >= 69 ? 2 : 3;
}
function playerTierWage(tier) {
  return PLAYER_TIER_WAGES[tier] ?? PLAYER_TIER_WAGES[3];
}
function contractTier(wageK) {
  let w = Number(wageK) || 0;
  return w >= 110 ? 1 : w >= 45 ? 2 : 3;
}
function tierLabel(tier) {
  return TIER_NAMES[tier] || TIER_NAMES[3];
}
function staffTier(m) {
  let lvl = clamp2(Number(m?.level) || 2, 1, 10);
  return lvl >= 7 ? 1 : lvl >= 4 ? 2 : 3;
}
function staffWeeklyWage(m) {
  return STAFF_TIER_WAGES[staffTier(m)];
}
function clubBasePoolFixed(t, divOverride = null) {
  let div = divOverride ?? (Number.isInteger(t?.div) ? t.div : Math.min(2, Math.floor((t?.id ?? 0) / 10))), cfg = divPoolCfg(div), key2 = t?.persona?.tierKey;
  if (key2 === "classic") return cfg.classicBase;
  let [hi, mid, lo] = cfg.baseTiers;
  if (div === 0) {
    if (key2 === "giant") return hi;
    if (key2 === "contender") return mid;
    if (key2 === "stubborn" || key2 === "underdog") return lo;
    let id2 = t?.id ?? 0;
    return id2 === 0 || id2 === 2 ? hi : id2 === 1 || id2 === 4 || id2 === 5 || id2 === 8 ? mid : lo;
  }
  return div === 1 ? key2 === "giant" || key2 === "contender" ? hi : key2 === "stubborn" ? mid : lo : key2 === "giant" || key2 === "contender" || key2 === "stubborn" ? hi : lo;
}
function allocateMidPool(weights, div = 0) {
  let cfg = divPoolCfg(div), poolTotal = cfg.mid, n = weights.length, minAmt = Math.round(poolTotal * cfg.minShare), maxAmt = Math.round(poolTotal * cfg.maxShare), cleanW = weights.map((w) => Math.max(1, Number(w) || 1)), locked = new Array(n).fill(null), remPool = poolTotal;
  for (let iter = 0; iter < n + 2; iter++) {
    let sumW2 = 0;
    for (let i = 0; i < n; i++) locked[i] == null && (sumW2 += cleanW[i]);
    if (sumW2 <= 0) break;
    let changed = !1;
    for (let i = 0; i < n; i++) {
      if (locked[i] != null) continue;
      let raw = remPool * (cleanW[i] / sumW2);
      raw < minAmt ? (locked[i] = minAmt, remPool -= minAmt, changed = !0) : raw > maxAmt && (locked[i] = maxAmt, remPool -= maxAmt, changed = !0);
    }
    if (!changed) break;
  }
  let out = new Array(n).fill(0), sumW = 0, freeIdx = [];
  for (let i = 0; i < n; i++)
    locked[i] != null ? out[i] = locked[i] : (sumW += cleanW[i], freeIdx.push(i));
  let used = out.reduce((a, b) => a + b, 0);
  for (let i of freeIdx) {
    let v = sumW > 0 ? clamp2(Math.round(remPool * (cleanW[i] / sumW) / 10) * 10, minAmt, maxAmt) : minAmt;
    out[i] = v, used += v;
  }
  let diff = poolTotal - used;
  if (diff !== 0) {
    let order = (freeIdx.length ? freeIdx : Array.from({ length: n }, (_, i) => i)).slice().sort((a, b) => cleanW[b] - cleanW[a]);
    for (let i of order) {
      if (diff === 0) break;
      let next2 = clamp2(out[i] + diff, minAmt, maxAmt);
      diff -= next2 - out[i], out[i] = next2;
    }
  }
  return out;
}
function computeMidPoolWeights(s, rows = null, cupChamp = null, div = 0) {
  let clubs2 = clubsInDiv(s, div).map((id2) => s.world.clubs[id2]).filter(Boolean), rankMap = /* @__PURE__ */ new Map();
  return Array.isArray(rows) && rows.length === clubs2.length && rows.forEach((r, i) => rankMap.set(r.club, i + 1)), clubs2.map((t) => {
    let place = rankMap.get(t.id) ?? powerRank(s, t.id), rankW = Math.round(165 - (place - 1) * 12.5), heatW = Math.round((t.fanHeat ?? 60) * 0.75), starCut = div === 0 ? 79 : div === 1 ? 71 : 63, stars = t.shirts.filter((id2) => s.world.people[id2] && calcRating(s.world.people[id2]) >= starCut).length, starW = Math.min(28, stars * 5), cupW = cupChamp === t.id ? 32 : 0, sponsorW = 0;
    t.sponsor === "steady" ? sponsorW = 10 : t.sponsor === "style" ? sponsorW = Math.min(30, (t.stylePoints || 0) * 3) : t.sponsor === "glory" && (sponsorW = place <= 3 || cupChamp === t.id ? 42 : -12);
    let honorsW = Math.min(18, (t.seasonHonorsCount || 0) * 5);
    return Math.max(20, rankW + heatW + starW + cupW + sponsorW + honorsW);
  });
}
function allocateDivisionMidPools(s, div = 0, rows = null, cupChamp = null) {
  let cids = clubsInDiv(s, div), weights = computeMidPoolWeights(s, rows, cupChamp, div), allocs = allocateMidPool(weights, div), out = /* @__PURE__ */ new Map();
  return cids.forEach((cid, idx) => out.set(cid, allocs[idx])), out;
}
function calcBoardInjectCap(heat, boardFactor = 100, div = 0) {
  let cfg = divPoolCfg(div), h = clamp2(Number(heat) || 55, 25, 100), f = clamp2(Number(boardFactor) || 100, 80, 125);
  return clamp2(Math.round((cfg.injectBase + h * cfg.injectSlope) * f / 100 / 10) * 10, cfg.injectLo, cfg.injectHi);
}
function sponsorQuote(key2, heat = 60, t = null) {
  let div = t != null ? Number.isInteger(t.div) ? t.div : Math.min(2, Math.floor((t.id ?? 0) / 10)) : 0, cfg = divPoolCfg(div), base = t?.basePool || clubBasePoolFixed(t || { id: 5, div }, div), mid = t?.midPool || Math.round(cfg.mid / 10), total = base + mid;
  if (key2 === "steady") {
    let advance2 = Math.round(total * 52 / 100 / 10) * 10;
    return {
      key: "steady",
      label: "\u7A33\u5065\u5546\u4E1A\u4F19\u4F34",
      advancePct: 52,
      upfront: advance2,
      desc: "\u9996\u671F\u5148\u62E8\u672C\u5B63\u5927\u76D8 52%\uFF08" + (advance2 / 10).toFixed(0) + " \u4E07\uFF09\u63D0\u5347\u590F\u7A97\u73B0\u91D1\u6D41\uFF0C\u5E76\u7A33\u5B9A\u9501\u5B9A +10 \u4E2D\u95F4\u76D8\u6743\u91CD"
    };
  }
  if (key2 === "style") {
    let advance2 = Math.round(total * 46 / 100 / 10) * 10;
    return {
      key: "style",
      label: "\u7403\u98CE\u9752\u6625\u8D5E\u52A9",
      advancePct: 46,
      upfront: advance2,
      desc: "\u9996\u671F\u5148\u62E8 46%\uFF08" + (advance2 / 10).toFixed(0) + " \u4E07\uFF09\uFF1B\u8D62\u7403/\u8FDB\u22652\u7403\u6216\u6D3E\u226423\u5C81\u65B0\u79C0\u7D2F\u52A0\u5546\u4E1A\u5206\uFF0C\u76F4\u63A5\u62AC\u5347\u4E0B\u5B63\u4E2D\u95F4\u76D8\u4EFD\u989D\uFF08\u6700\u9AD8 +30 \u6743\u91CD\uFF09"
    };
  }
  let advancePct = 40, advance = Math.round(total * advancePct / 100 / 10) * 10;
  return {
    key: "glory",
    label: "\u4E89\u51A0\u5BF9\u8D4C\u8D5E\u52A9",
    advancePct,
    upfront: advance,
    desc: "\u9996\u671F\u4EC5\u62E8 " + advancePct + "%\uFF08" + (advance / 10).toFixed(0) + " \u4E07\uFF09\uFF1B\u82E5\u8FDB\u8054\u8D5B\u524D\u4E09\u6216\u593A\u676F\uFF0C\u4E0B\u5B63\u4E2D\u95F4\u76D8\u6743\u91CD\u66B4\u6DA8 +42 \u4E14\u7403\u5E02 +6\uFF1B\u672A\u8FBE\u6807\u5219\u6743\u91CD \u221212"
  };
}
function playerWeeklyWages(s, clubId = s.club) {
  let t = s.world.clubs[clubId];
  return t ? t.shirts.reduce((sum, uid) => sum + (s.world.contracts[uid]?.wageK || 0), 0) : 0;
}
function staffWeeklyWages(s, clubId = s.club) {
  let t = s.world.clubs[clubId];
  return t ? (t.staff || []).reduce((sum, m) => sum + staffWeeklyWage(s.world.people[m.id] || m), 0) : 0;
}
function clubWeeklyPayroll(s, clubId = s.club) {
  return playerWeeklyWages(s, clubId) + staffWeeklyWages(s, clubId);
}
function remainingLeagueRounds(s) {
  if (!Array.isArray(s?.weeks)) return 18;
  let rem = 0;
  for (let w of s.weeks)
    w.kind === "league" && w.games.some((f) => f.away !== null && !f.result) && rem++;
  return rem;
}
function remainingGuaranteedIncome(s, clubId = s.club) {
  let t = s.world.clubs[clubId];
  if (!t) return 0;
  let remBase = Math.max(0, (t.basePool || 0) - (t.basePaid || 0)), remMid = Math.max(0, (t.midPool || 0) - (t.midPaid || 0));
  return remBase + remMid;
}
function calcPayrollReserve(s, clubId = s.club, extraWeeklyWage = 0) {
  let t = s.world.clubs[clubId];
  if (!t) return 0;
  let rem = remainingLeagueRounds(s);
  if (rem <= 0) return 0;
  let wkPay = Math.max(0, clubWeeklyPayroll(s, clubId) + extraWeeklyWage), remPayroll = rem * wkPay, remIncome = remainingGuaranteedIncome(s, clubId), shortfall = Math.max(0, remPayroll - remIncome), baseRound = Math.floor((t.basePool || 16e3) * 0.6 / 18), awayBuffer = Math.max(0, wkPay - baseRound) * Math.min(rem, 2);
  return Math.max(shortfall, awayBuffer);
}
function ensureClubVault(s, clubId) {
  let t = s.world.clubs[clubId];
  if (!t) return null;
  let div = divOfClub(s, clubId), cfg = divPoolCfg(div);
  if (Number.isInteger(t.fanHeat) || (t.fanHeat = INIT_HEAT[t.id] ?? cfg.heatTarget), Number.isInteger(t.boardFactor) || (t.boardFactor = 100), (!Number.isInteger(t.basePool) || t.basePool <= 0) && (t.basePool = clubBasePoolFixed(t, div)), (!Number.isInteger(t.midPool) || t.midPool <= 0) && (t.midPool = Math.round(cfg.mid / 10)), Number.isInteger(t.basePaid) || (t.basePaid = 0), Number.isInteger(t.midPaid) || (t.midPaid = 0), Number.isInteger(t.salesCash) || (t.salesCash = 0), !Number.isInteger(t.opCash)) {
    let fallback = Number.isInteger(t.cash) && t.cash >= 0 ? t.cash : Number.isInteger(t.balance) && t.balance >= 0 ? Math.min(t.balance, t.basePool + t.midPool) : Math.round((t.basePool + t.midPool) * 0.4);
    t.opCash = Math.max(0, fallback - t.salesCash);
  }
  return t.opCash = clamp2(Math.round(t.opCash), 0, MAX_CASH_VAULT), t.salesCash = clamp2(Math.round(t.salesCash), 0, MAX_CASH_VAULT), t.cash = t.opCash + t.salesCash, t.balance = t.cash, Number.isInteger(t.boardInjectCap) || (t.boardInjectCap = calcBoardInjectCap(t.fanHeat, t.boardFactor, div)), Number.isInteger(t.boardInjectUsed) || (t.boardInjectUsed = 0), t.boardInjectUsed = clamp2(t.boardInjectUsed, 0, t.boardInjectCap), Array.isArray(t.ledger) || (t.ledger = []), Array.isArray(t.listed) || (t.listed = []), t.wageBill = clubWeeklyPayroll(s, clubId) * 18, t;
}
function clubSalesCash(s, clubId = s.club) {
  let t = ensureClubVault(s, clubId);
  return t ? t.salesCash : 0;
}
function spendableCash(s, clubId = s.club) {
  let t = ensureClubVault(s, clubId);
  if (!t) return 0;
  let reserve = calcPayrollReserve(s, clubId);
  return Math.max(0, t.cash - reserve);
}
function canAffordWithWage(s, clubId, cashCost, weeklyWageDelta = 0) {
  let t = ensureClubVault(s, clubId);
  if (!t || cashCost < 0) return !1;
  let cashAfter = t.cash - cashCost;
  if (cashAfter < 0) return !1;
  let reserveAfter = calcPayrollReserve(s, clubId, weeklyWageDelta);
  return cashAfter >= reserveAfter;
}
function syncClubEconomyFields(s, clubId) {
  let t = ensureClubVault(s, clubId);
  t && (t.opCash = clamp2(Math.round(t.opCash), 0, MAX_CASH_VAULT), t.salesCash = clamp2(Math.round(t.salesCash), 0, MAX_CASH_VAULT), t.cash = t.opCash + t.salesCash, t.balance = t.cash, t.wageBill = clubWeeklyPayroll(s, clubId) * 18, t.pool = (t.basePool || 0) + (t.midPool || 0), t.budget = spendableCash(s, clubId));
}
function creditClubCash(s, clubId, cat, reason, amount) {
  let t = ensureClubVault(s, clubId), val = Math.round(amount);
  return !t || val <= 0 ? 0 : (t.opCash = clamp2(t.opCash + val, 0, MAX_CASH_VAULT), t.cash = t.opCash + t.salesCash, t.balance = t.cash, t.ledger.push({ day: s.day ?? 0, cat: LEDGER_CATS[cat] ? cat : "other_in", reason, amount: val }), syncClubEconomyFields(s, clubId), val);
}
function spendClubCash(s, clubId, cat, reason, amount, { allowEmergency = !1, preferOp = !1 } = {}) {
  let t = ensureClubVault(s, clubId), val = Math.round(amount);
  if (!t || val <= 0) return { ok: !0, paid: 0, covered: 0, fromSales: 0, fromOp: 0 };
  let isPayroll = preferOp || cat === "wage_player" || cat === "wage_staff";
  if (t.cash < val) {
    if (!allowEmergency) return { ok: !1, paid: 0, covered: 0, fromSales: 0, fromOp: 0 };
    let covered = val - t.cash, fromSales2 = t.salesCash, fromOp2 = t.opCash;
    return t.opCash = 0, t.salesCash = 0, t.cash = 0, t.balance = 0, t.ledger.push({ day: s.day ?? 0, cat: LEDGER_CATS[cat] ? cat : "other_out", reason, amount: -val }), t.ledger.push({ day: s.day ?? 0, cat: "inject", reason: "\u80A1\u4E1C\u7D27\u6025\u57AB\u85AA\uFF08\u4E0D\u6B20\u503A\uFF0C\u51BB\u7ED3\u672C\u5B63\u5269\u4F59\u6CE8\u8D44\u989D\u5EA6\uFF09", amount: covered }), t.boardInjectUsed = t.boardInjectCap, syncClubEconomyFields(s, clubId), { ok: !0, paid: val - covered, covered, fromSales: fromSales2, fromOp: fromOp2 };
  }
  let fromSales = 0, fromOp = 0;
  return isPayroll ? (fromOp = Math.min(t.opCash, val), fromSales = val - fromOp) : (fromSales = Math.min(t.salesCash, val), fromOp = val - fromSales), t.salesCash -= fromSales, t.opCash -= fromOp, t.cash = t.opCash + t.salesCash, t.balance = t.cash, t.ledger.push({ day: s.day ?? 0, cat: LEDGER_CATS[cat] ? cat : "other_out", reason, amount: -val }), syncClubEconomyFields(s, clubId), { ok: !0, paid: val, covered: 0, fromSales, fromOp };
}
function transferClubCash(s, fromClubId, toClubId, reasonFrom, reasonTo, amount) {
  let val = Math.round(amount);
  if (val <= 0) return !0;
  let fromT = ensureClubVault(s, fromClubId), toT = ensureClubVault(s, toClubId);
  if (!fromT || !toT || fromT.cash < val) return !1;
  let fromSales = Math.min(fromT.salesCash, val), fromOp = val - fromSales;
  return fromT.salesCash -= fromSales, fromT.opCash -= fromOp, fromT.cash = fromT.opCash + fromT.salesCash, fromT.balance = fromT.cash, fromT.ledger.push({ day: s.day ?? 0, cat: "transfer_out", reason: reasonFrom, amount: -val }), toT.salesCash = clamp2(toT.salesCash + val, 0, MAX_CASH_VAULT), toT.cash = toT.opCash + toT.salesCash, toT.balance = toT.cash, toT.ledger.push({ day: s.day ?? 0, cat: "transfer_in", reason: reasonTo, amount: val }), syncClubEconomyFields(s, fromClubId), syncClubEconomyFields(s, toClubId), !0;
}
function settleSeasonFiscalClose(s, clubId) {
  let t = s.world.clubs[clubId];
  if (!t) return { clearedOp: 0, excessSales: 0, keptSales: 0 };
  let prevOp = Math.max(0, Math.round(Number(t.opCash) || 0)), prevSales = Math.max(0, Math.round(Number(t.salesCash) || 0)), keptSales = Math.min(prevSales, MAX_SALES_CARRY), excessSales = Math.max(0, prevSales - MAX_SALES_CARRY);
  return t.opCash = 0, t.salesCash = keptSales, t.cash = keptSales, t.balance = keptSales, t.basePaid = 0, t.midPaid = 0, t.lastFiscalClose = { season: Math.max(1, (s.season || 2) - 1), clearedOp: prevOp, excessSales, keptSales }, t.lastFiscalClose;
}
function creditOpeningPoolAdvance(s, clubId, advancePct = 36) {
  let t = ensureClubVault(s, clubId);
  if (!t) return 0;
  let cfg = divPoolCfg(divOfClub(s, clubId)), targetBase = Math.min(t.basePool, Math.round(t.basePool * advancePct / 100 / 10) * 10), targetMid = Math.min(t.midPool, Math.round(t.midPool * advancePct / 100 / 10) * 10), addBase = Math.max(0, targetBase - (t.basePaid || 0)), addMid = Math.max(0, targetMid - (t.midPaid || 0));
  return addBase > 0 && (t.basePaid = (t.basePaid || 0) + addBase, creditClubCash(s, clubId, "base_pool", "\u672C\u5B63\u57FA\u672C\u76D8\u9996\u671F\u62E8\u4ED8\uFF08\u5360 " + advancePct + "%\uFF09", addBase)), addMid > 0 && (t.midPaid = (t.midPaid || 0) + addMid, creditClubCash(s, clubId, "mid_pool", "\u672C\u5B63\u4E2D\u95F4\u76D8\u9996\u671F\u62E8\u4ED8\uFF08\u5360 " + Math.round(t.midPool / cfg.mid * 1e3) / 10 + "% \u4EFD\u989D\uFF09", addMid)), addBase + addMid;
}
function contractRemainingRounds(s, uid, { nextSeason = !1 } = {}) {
  let a = s.world.contracts[uid], p = s.world.people[uid];
  if (!a || a.club == null || !p) return 0;
  if (nextSeason)
    return a.leaveAtEnd || retiring2({ season: s.season + 1 }, p) || a.until <= s.season ? 0 : Math.max(0, a.until - s.season) * 18;
  let futureSeasons = Math.max(0, (a.until ?? s.season) - s.season);
  return remainingLeagueRounds(s) + futureSeasons * 18;
}
function buyoutCost(s, uid, { nextSeason = !1 } = {}) {
  let a = s.world.contracts[uid];
  if (!a || a.club == null) return 0;
  let rounds = contractRemainingRounds(s, uid, { nextSeason });
  return Math.max(0, rounds * (a.wageK || 0));
}

// src/game/competition/talent.js
var clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
var skills = ["\u8DD1\u52A8", "\u5E26\u7403", "\u4F53\u80FD", "\u4F20\u7403", "\u505C\u7403", "\u76D8\u5E26", "\u5C04\u95E8", "\u62A2\u65AD", "\u8EAB\u4F53", "\u7CBE\u795E", "\u5934\u7403", "\u5B88\u95E8"], keys = [[11, 11, 11, 11, 11, 4, 3, 8], [7, 8, 0, 7, 10, 3, 2, 4], [3, 4, 0, 5, 7, 3, 2, 1], [6, 1, 5, 4, 0, 6, 10, 2]], group2 = (p) => /门将/.test(p.primaryPos) ? 0 : /卫/.test(p.primaryPos) ? 1 : /锋/.test(p.primaryPos) ? 3 : 2, rating = (p) => Math.round(keys[group2(p)].reduce((a, i) => a + p.attributes[i], 0) * 10 / 8), years = (s, p) => age(p, s.season), club = (s, n = s.club) => s.world.clubs[n];
function hash(str) {
  let v = 2166136261;
  for (let i = 0; i < str.length; i++) v = Math.imul(v ^ str.charCodeAt(i), 16777619);
  return v >>> 0;
}
function random(s, key2) {
  return seeded(hash(s.world.seed + "/" + s.season + "/" + key2));
}
function note(s, code, title, body, choices = null, meta = {}) {
  s.inbox.some((m) => m.id === code) || s.inbox.unshift({ day: s.day, id: code, title, body, choices, read: !1, ...meta });
}
function eventLog(s, c, what, uid, detail) {
  s.news.unshift({ day: s.day, c, what, uid, detail, name: s.world.people[uid]?.name || "" });
}
var familyNames = "\u5F20\u987E\u6797\u9AD8\u5468\u5B59\u8303\u8D3A\u674E\u8D75\u6C60\u8C37\u79E6\u6C5F\u5ED6\u675C\u5F90\u4EFB\u5B89\u83AB\u9646\u7A0B\u66F9\u9648\u6BB5\u59DA\u795D\u738B\u8C2D\u66FE\u5434\u5085\u5B8B\u6768\u9C81\u91D1\u5F6D\u6613\u8BB8\u53EF\u767D\u84DD\u9B4F\u4F59\u7B80\u90D1\u8C22\u8463\u848B\u9ECE", first = "\u4E91\u8FDC\u660E\u7ECD\u601D\u666F\u542F\u5B89\u5B81\u6587\u81F4\u8F69\u4E88\u5B8F\u535A\u677E\u4E4B\u5176\u6E05\u5BB6\u4EA6\u4E00\u6D69\u8FB0\u5353\u661F\u4EF2\u65ED\u4FEE\u5174\u6B63\u5982\u9526\u5BD2\u65B9\u9756\u54F2\u7ACB\u9A8F\u6210\u77E5\u4FCA", final = "\u98DE\u8FDC\u6D0B\u5B81\u6D77\u8BDA\u5C27\u822A\u6587\u5E06\u626C\u9633\u8D85\u5CA9\u677E\u4F26\u98CE\u6668\u4E91\u8F69\u4E1C\u5DDD\u9510\u7EF4\u6E05\u4E50\u6D32\u91CE\u6052\u5149\u6CFD\u8F89\u8302\u7FF0\u7136\u660A\u5143\u6850\u9716\u5EF7", roster = (s, c = s.club) => club(s, c).shirts.map((id2) => s.world.people[id2]), pair = (a, b) => [a, b].sort().join("/"), bond = (s, a, b) => s.world.bonds[pair(a, b)] ?? 50, friends = (s, id2, c = s.club) => roster(s, c).filter((p) => p.id !== id2 && bond(s, id2, p.id) >= 65);
var retireAge = (p) => computeLifecycle(p).retireAt, retiring = (s, p) => years(s, p) >= retireAge(p), price = (s, p) => clamp(Math.round(((rating(p) - 30) ** 2 * 2.3 + 95 * Math.max(0, 26 - years(s, p)) - 150 * Math.max(0, years(s, p) - 28)) / 10) * 10, 450, 12e3), fairWage = (s, p) => playerTierWage(playerTargetTier(p));
function memory(s, id2, detail, peer = null) {
  let p = s.world.people[id2];
  p && (p.life ??= []).push([s.season, s.day, detail, peer]);
}
function link(s, a, b, delta, reason) {
  if (!reason || a === b || !s.world.people[a] || !s.world.people[b]) throw Error("\u4EBA\u7269\u4E8B\u4EF6\u65E0\u6548");
  let before = bond(s, a, b), now = clamp(before + delta, 0, 100);
  s.world.bonds[pair(a, b)] = now;
  for (let [x, y] of [[a, b], [b, a]]) memory(s, x, reason + " \xB7 \u4E0E" + s.world.people[y].name + "\u7684\u5173\u7CFB " + before + " \u2192 " + now, y);
  return now;
}
function initPlayer(s, p, c, i) {
  let seed = hash(p.id + "/" + s.world.seed), contract = s.world.contracts[p.id];
  if (p.aim ??= seed % 5, p.life ??= [], p.aceSkill === void 0) {
    let migrated = migrateLegacySpecial(p);
    if (migrated)
      p.aceSkill = migrated;
    else {
      let div = c != null ? s.world.clubs[c]?.div ?? Math.floor(c / 10) : 1, r = rating(p), baseChance = div === 0 ? 0.26 : div === 1 ? 0.15 : 0.095, starBoost = div === 2 ? r >= 62 ? 0.05 : 0 : r >= 78 ? 0.18 : r >= 73 ? 0.06 : r < 60 ? -0.04 : 0, chance = clamp(baseChance + starBoost, 0.06, 0.5), roll = hash("ace/" + seed) % 1e3 / 1e3;
      p.aceSkill = roll < chance ? pickAceSkillForPlayer(p, () => hash("acepick/" + seed) % 1e3 / 1e3) : null;
    }
  }
  p.special = null, p.xp ??= c != null && s.season === 1 ? hash("xp/" + p.id + "/" + s.world.seed) % 35 : 0, p.lcSeed ??= hash("lc/" + p.id + "/" + s.world.seed) % 1e3, contract.since ??= c == null ? s.season : s.season - Math.min(Math.max(0, years(s, p) - 18), seed % 7), contract.until ??= s.season + seed % 3, c != null && s.season === 1 && contract.tier == null && (contract.wageK = fairWage(s, p)), contract.tier = contractTier(contract.wageK), contract.signedSeason ??= contract.since;
}
function scout(s, g, kind = "market", bonus = 0, div = 0) {
  let world = s.world, n = ++world.sequence, rng = random(s, kind + "/" + n), y = kind === "draft" || kind === "youth", num = [[1, 16], [2, 3, 4, 5, 15], [6, 7, 8, 13], [9, 10, 11, 12, 14]][g], pick = (a) => a[Math.floor(rng() * a.length)], tmpl = pick(num), base = clubPlayer(Math.floor(rng() * 10), tmpl), ageNow = y ? 17 + Math.floor(rng() * 3) : 20 + Math.floor(rng() * 11), name, guard = 0;
  do
    name = pick(familyNames) + pick(first) + pick(final) + (guard++ > 40 ? String(n % 100) : "");
  while (Object.values(world.people).some((p2) => p2.name === name));
  let wildGem = y && div === 2 && rng() < 0.1, tierShift = y && wildGem ? 0 : div === 1 ? -1 : div === 2 ? -2 : 0, id2 = "gen-" + n, attrs = base.attributes.map((x, i) => clamp(i === 9 ? x + pick([-1, 0, 0, 1]) + (div === 2 && !wildGem ? -1 : 0) : x + pick([-1, -1, 0, 0, 1]) - (y ? 1 : 0) + tierShift + (rng() < bonus * 0.1 ? 1 : 0), 1, 10)), style = Object.fromEntries(Object.entries(base.preferences).map(([k, x]) => [k, clamp(x + pick([-1, 0, 0, 1]), -2, 2)])), p = {
    ...base,
    id: id2,
    entityId: id2,
    job: "player",
    name,
    born: 2025 + s.season - ageNow + "-01-01",
    nationality: "\u4E2D\u56FD",
    attributes: attrs,
    preferences: style,
    portrait: [pick([0, 1]), pick(num)],
    skills: defaultPlayerSkills(tmpl, g === 0),
    aim: Math.floor(rng() * 5)
  };
  p.primaryPos = p.primaryPos.replace("\u66FF\u8865", ""), delete p.side, delete p.num, delete p.age, delete p.wageK, p.tendency = { ...p.tendency, coachability: [0.15, 0.35, 0.55, 0.75, 0.92][style.xObey + 2] }, world.people[id2] = p;
  let initWage = y ? 20 : fairWage(s, p);
  return world.contracts[id2] = { club: null, job: "player", wageK: initWage, tier: contractTier(initWage), until: s.season, signedSeason: s.season }, initPlayer(s, p, null, 0), p;
}
function release(s, p, retired = !1) {
  s.focusTraining && p?.id && delete s.focusTraining[p.id], s.injuries && p?.id && delete s.injuries[p.id], retired && Array.isArray(s.shortlist) && p?.id && (s.shortlist = s.shortlist.filter((id2) => id2 !== p.id));
  let a = s.world.contracts[p.id];
  if (a?.club != null) {
    let oc = s.world.clubs[a.club];
    oc?.numbers && delete oc.numbers[p.id], Array.isArray(oc?.listed) && (oc.listed = oc.listed.filter((id2) => id2 !== p.id));
  }
  retired ? (p.job = "retired", p.retired = s.season, delete s.world.contracts[p.id]) : (a.club = null, delete a.youthClub, a.until = s.season, s.world.free.includes(p.id) || s.world.free.push(p.id));
}
function sign(s, c, outOrSlot, p, salary, term = 2, preferredNum = null) {
  let t = club(s, c);
  typeof outOrSlot == "string" && Array.isArray(t.listed) && (t.listed = t.listed.filter((id2) => id2 !== outOrSlot));
  let prevClub = s.world.contracts[p.id]?.club;
  prevClub != null && Array.isArray(s.world.clubs[prevClub]?.listed) && (s.world.clubs[prevClub].listed = s.world.clubs[prevClub].listed.filter((id2) => id2 !== p.id));
  let idx = typeof outOrSlot == "string" ? t.shirts.indexOf(outOrSlot) : Number(outOrSlot) - 1;
  if (idx < 0 || idx >= t.shirts.length) throw Error("\u7B7E\u7EA6\u540D\u989D\u65E0\u6548");
  let oldId = t.shirts[idx], oldNum = t.numbers[oldId];
  return oldId && oldId !== p.id && delete t.numbers[oldId], t.shirts[idx] = p.id, t.numbers[p.id] = freeShirtNumber(s, c, preferredNum ?? oldNum), s.world.contracts[p.id] = { job: "player", club: c, wageK: salary, tier: contractTier(salary), until: s.season + term - 1, since: s.season, signedSeason: s.season }, s.world.free = s.world.free.filter((k) => k !== p.id), c === s.club && Array.isArray(s.shortlist) && (s.shortlist = s.shortlist.filter((id2) => id2 !== p.id)), !s.draft?.active && Number.isInteger(t.cohesion) && (t.cohesion = clamp(t.cohesion - 4, 15, 100)), c === s.club && oldId && oldId !== p.id && (s.plan?.starters && (s.plan.starters = s.plan.starters.map((uid) => uid === oldId ? p.id : uid)), s.matchday?.starters && (s.matchday.starters = s.matchday.starters.map((uid) => uid === oldId ? p.id : uid))), t.numbers[p.id];
}
function cleanPool(s) {
  let w = s.world, valid = w.free.filter((id2) => w.people[id2] && !retiring(s, w.people[id2])).slice(-48);
  for (let id2 of w.free) if (!valid.includes(id2)) {
    let p = w.people[id2];
    if (!p) {
      delete w.contracts[id2];
      continue;
    }
    if (retiring(s, p) && (p.debut || (p.life?.length || 0) > 0)) {
      p.job = "retired_pending", delete w.contracts[id2];
      continue;
    }
    (p.life?.length || p.debut) && (w.alumni[id2] = { name: p.name, position: p.primaryPos, portrait: p.portrait, life: (p.life || []).slice(-6), retired: retiring(s, p) ? s.season : null }), Array.isArray(s.shortlist) && (s.shortlist = s.shortlist.filter((x) => x !== id2)), delete w.people[id2], delete w.contracts[id2];
  }
  w.free = valid;
  let alumniKeys = Object.keys(w.alumni || {});
  if (alumniKeys.length > 160)
    for (let k of alumniKeys.slice(0, alumniKeys.length - 160)) delete w.alumni[k];
}

// src/game/competition/legends.js
var CLUB_NAMES = ALL_CLUBS, STAFF_TITLES = ["\u52A9\u6559", "\u8F6C\u4F1A\u4E3B\u7BA1", "\u57F9\u517B\u5E08", "\u961F\u533B", "\u4F53\u80FD\u6559\u7EC3"], STAFF_SURNAMES = "\u5F90\u5415\u5434\u6BB7\u8C22\u90D1\u9648\u7AE5\u9A6C\u5218\u675C\u94B1\u6C88\u5468\u9F50\u9B4F\u97E9\u5B8B\u79E6\u59DC\u7F57\u51AF\u66F9\u5F6D", STAFF_GIVEN = ["\u7ACB", "\u96E8\u65B0", "\u97E6", "\u742A", "\u5EB7", "\u821F", "\u6BC5", "\u5929\u5B87", "\u96E8", "\u4E50", "\u598D", "\u5411\u5317", "\u5C0F\u677E", "\u6587\u535A", "\u5FD7\u8FDC", "\u6210\u8E4A", "\u5B50\u6602", "\u4FEE\u8FDC"], cleanText = (v) => String(v ?? "").replaceAll("<", "\u2039").replaceAll(">", "\u203A"), rel5 = (s, a, b) => clamp(Math.round((bond(s, a, b) - 50) / 20), -2, 2) || 0, clubName = (c) => CLUB_NAMES[c] || "\u5916\u961F", fmtPrestige = (n) => (Number(n || 30) / 10).toFixed(1), TRAIT_META = {
  oldguard: ["\u540D\u5BBF\u5A01\u671B", "\u9000\u5F79\u540D\u5C06\u8F6C\u578B\uFF0C\u672C\u961F\u7403\u5458\u5B9E\u6218\u7A81\u7834\u7387\u5FAE\u5347"],
  network: ["\u6C5F\u6E56\u4EBA\u8109", "\u719F\u4EBA\u51FA\u9762\u6E38\u8BF4\uFF0C\u5F15\u8FDB\u524D\u4E1C\u5BB6\u6216\u4EA4\u60C5\u7403\u5458\u610F\u613F +12%"],
  exclub: ["\u524D\u4E1C\u5BB6\u73ED\u5E95", "\u719F\u77E5\u524D\u4E1C\u5BB6\u5E95\u7EC6\uFF0C\u5F15\u8FDB\u8BE5\u961F\u7403\u5458\u610F\u613F +10% \u4E14\u540E\u52E4\u66F4\u7A33"],
  academy: ["\u79D1\u73ED\u4E13\u7CBE", "\u79D1\u73ED\u51FA\u8EAB\uFF0C\u672C\u804C\u4E1A\u52A1\u7B49\u6548\u6C34\u5E73 +1"]
};
function honourBadges(p) {
  let map = /* @__PURE__ */ new Map();
  for (let h of p?.honours || []) {
    let label2 = typeof h == "string" ? h : h?.label;
    label2 && map.set(label2, (map.get(label2) || 0) + 1);
  }
  return [...map.entries()].map(([label2, count]) => ({ label: label2, count }));
}
function honourText(p) {
  return honourBadges(p).map((x) => x.count > 1 ? x.label + "\xD7" + x.count : x.label).join(" \xB7 ");
}
function deriveCoachProfile(p, fallbackClub = 0) {
  if (p?.attributes) {
    let level = (p.attributes[9] ?? 5) >= 8 || (p.fame || 0) >= 75 ? 2 : 1, pr = p.preferences || {}, style = hash(p.id || "c") % 6;
    return (pr.xRisk ?? 0) >= 1 ? style = 5 : (pr.xAttack ?? 0) >= 1 ? style = 1 : (pr.xBall ?? 0) <= -1 ? style = 3 : (pr.xAttack ?? 0) <= -1 && (style = 4), { level, style, preferredFormation: formationForStyle(style, hash(p.id || "c")) };
  }
  return profile(fallbackClub % 10);
}
function appendCareerPath(p, label2) {
  let clean = cleanText(label2);
  clean && (p.careerPath ??= [], !p.careerPath.length && p.origin === "player" && p.formerPos && p.careerPath.push(cleanText(p.formerPos)), p.careerPath.at(-1) !== clean && p.careerPath.push(clean), p.careerPath.length > 5 && (p.careerPath = p.careerPath.slice(-5)));
}
function uniqueName(w, seedStr) {
  let used = new Set(Object.values(w.people).map((p) => p.name)), h = hash(seedStr);
  for (let n = 0; n < 600; n++) {
    let k = h + n * 17, nm = STAFF_SURNAMES[k % STAFF_SURNAMES.length] + STAFF_GIVEN[Math.floor(k / STAFF_SURNAMES.length) % STAFF_GIVEN.length] + (n > 400 ? String(n - 400) : "");
    if (!used.has(nm)) return nm;
  }
  return "\u9648\u536B" + String(h % 99);
}
function pushLife(p, season, day, text, peer = null) {
  (p.life ??= []).push([season, day, cleanText(text), peer]), p.life.length > 24 && (p.life = p.life.slice(-24));
}
function pushBuzzSafe(s, item) {
  s.buzz ??= [], s.buzzSeq = (s.buzzSeq || 0) + 1, s.buzz.unshift({
    id: "bz-" + s.season + "-" + s.buzzSeq,
    day: s.day ?? -7,
    kind: item.kind || "media",
    author: cleanText(item.author || "\u4F53\u575B\u98CE\u5411\u6807"),
    tag: cleanText(item.tag || "\u8DB3\u575B\u52A8\u6001"),
    text: cleanText(item.text || ""),
    uid: item.uid || null,
    club: Number.isInteger(item.club) ? item.club : null
  }), s.buzz.length > 24 && (s.buzz = s.buzz.slice(0, 24));
}
function pushCeremony(s, obj) {
  s.ceremonies ??= [], !s.ceremonies.some((x) => x.id === obj.id) && (s.ceremonies.push(obj), s.ceremonies.length > 5 && (s.ceremonies = s.ceremonies.slice(-5)));
}
function rollAptitude(id2, seed) {
  return 4 + hash(id2 + "/apt/" + seed) % 7;
}
function createCareerStaff(s, roleIdx, level, keySuffix = "", opts = {}) {
  let w = s.world;
  w.sequence = (w.sequence || 0) + 1;
  let seq = w.sequence, sid = "staffp-" + roleIdx + "-" + s.season + "-" + seq + (keySuffix ? "_" + String(keySuffix).replace(/[^A-Za-z0-9_-]/g, "") : ""), rng = seeded(hash(sid + "/" + w.seed)), name = uniqueName(w, sid + "/" + w.seed), origin = roleIdx === 3 ? "pro" : opts.origin || "pro", maxC = w.clubs?.length || 30, formerClubs = Array.isArray(opts.formerClubs) ? opts.formerClubs.filter((c) => Number.isInteger(c) && c >= 0 && c < maxC).slice(-3) : [], trait = opts.trait || (origin === "player" ? roleIdx === 1 ? "network" : "oldguard" : roleIdx === 1 ? "network" : formerClubs.length ? "exclub" : "academy"), lvl = clamp(Math.round(level || 4), 1, 10), bornYear = 2025 + s.season - (origin === "player" ? 38 + Math.floor(rng() * 8) : 32 + Math.floor(rng() * 20)), p = {
    id: sid,
    name,
    job: "staff",
    role: roleIdx,
    level: lvl,
    club: null,
    born: bornYear + "-01-01",
    nationality: "\u4E2D\u56FD",
    portrait: [Math.floor(rng() * 2), 1 + Math.floor(rng() * 16)],
    origin,
    formerClubs,
    trait,
    honours: opts.honours || [],
    fame: opts.fame ?? 26 + lvl * 5 + (origin === "player" ? 12 : 0),
    careerAptitude: opts.careerAptitude ?? rollAptitude(sid, w.seed),
    careerPath: origin === "player" && opts.formerPos ? [cleanText(opts.formerPos), STAFF_TITLES[roleIdx]] : [STAFF_TITLES[roleIdx]],
    careerSwitches: 0,
    life: []
  };
  if (opts.formerPos && (p.formerPos = opts.formerPos), w.people[sid] = p, formerClubs.length) {
    let fc = formerClubs[0];
    pushLife(p, Math.max(0, s.season - 1), 0, "\u66FE\u5728" + clubName(fc) + "\u62C5\u4EFB" + STAFF_TITLES[roleIdx]);
    let vet = w.clubs[fc]?.shirts?.find((uid) => w.people[uid] && !isKeeper(w.people[uid]));
    vet && link(s, sid, vet, 20, "\u524D\u4E1C\u5BB6\u5171\u4E8B\u4E4B\u8C0A");
  } else
    pushLife(p, s.season, s.day ?? -7, origin === "player" ? "\u9000\u5F79\u540E\u53D6\u5F97\u804C\u4E1A\u8D44\u683C\u8FDB\u5165\u6C5F\u6E56\u5F85\u8058\u6C60" : "\u79D1\u73ED\u51FA\u8EAB\u8FDB\u5165\u8DB3\u575B\u804C\u4E1A\u5F85\u8058\u6C60");
  return p;
}
function ensureRoleCandidates(s, roleIdx, minCount = 3) {
  let w = s.world;
  w.staffPool ??= [];
  let cur = w.staffPool.filter((id2) => w.people[id2]?.job === "staff" && w.people[id2].role === roleIdx && w.people[id2].club == null), guard = 0, nClubs = w.clubs?.length || 10;
  for (; cur.length < minCount && guard++ < 5; ) {
    let rng = seeded(hash(w.seed + "/pool/" + roleIdx + "/" + s.season + "/" + cur.length + "/" + (w.sequence || 0))), fc = rng() < 0.65 ? Math.floor(rng() * nClubs) : null, lvl = 3 + Math.floor(rng() * 5), st = createCareerStaff(s, roleIdx, lvl, "r" + guard, { origin: "pro", formerClubs: fc != null ? [fc] : [] });
    w.staffPool.push(st.id), cur.push(st.id);
  }
  return cur;
}
function ensureJianghuWorld(s) {
  let w = s?.world;
  if (!w) return;
  w.pundits ??= [], w.staffPool ??= [], w.coachPool ??= [], w.alumni ??= {}, w.bonds ??= {}, w.changes ??= [];
  let nClubs = w.clubs.length || 10;
  for (let t of w.clubs) {
    t.records ??= {
      topGoals: { uid: null, name: "\u521D\u4EE3\u7EAA\u5F55", val: 16, season: 0 },
      topApps: { uid: null, name: "\u521D\u4EE3\u7EAA\u5F55", val: 32, season: 0 },
      seasonGoals: { uid: null, name: "\u521D\u4EE3\u7EAA\u5F55", val: 10, season: 0 },
      biggestWin: { diff: 3, score: "3\u20130", opp: CLUB_NAMES[(t.id + 5) % nClubs], season: 0 },
      winStreak: { val: 4, season: 0 }
    }, t.clubTotals ??= {}, t.legends ??= [], t.curStreak ??= 0;
    let boss = w.people[t.boss];
    if (boss) {
      if (boss.portrait ??= [t.id % 2, 1 + (t.id * 3 + 2) % 16], boss.life ??= [], boss.honours ??= [], boss.formerClubs ??= [], boss.origin ??= "coach", boss.careerAptitude ??= rollAptitude(boss.id, w.seed), boss.careerPath ??= boss.origin === "player" ? [boss.formerPos || "\u7403\u5458", "\u4E3B\u5E05"] : ["\u4E3B\u5E05"], boss.human)
        boss.fame = s.manager?.prestige || 30;
      else if (!Number.isFinite(boss.fame)) {
        let divPen = (divOfClub(s, t.id) || 0) * 8;
        boss.fame = Math.max(24, 44 + t.id * 11 % 44 - divPen);
      }
    }
    for (let [i, m] of (t.staff || []).entries()) {
      let ref = w.people[m.id] || m;
      if (w.people[ref.id] = ref, ref.job = "staff", ref.role = i, ref.club = t.id, ref.level = clamp(Number(ref.level) || 2, 1, 10), ref.portrait ??= [(t.id + i) % 2, 1 + (t.id * 5 + i * 3) % 16], ref.born ??= 1974 + (t.id * 7 + i * 5) % 22 + "-01-01", ref.honours ??= [], ref.life ??= [], ref.careerAptitude ??= rollAptitude(ref.id, w.seed), i === 3 ? ref.origin ??= "pro" : ref.origin ??= hash(ref.id) % 4 === 0 ? "player" : "pro", !Array.isArray(ref.formerClubs))
        if (hash(ref.id + "fc") % 2 === 0) {
          let prevC = (t.id + 3 + i * 2) % nClubs;
          ref.formerClubs = prevC !== t.id ? [prevC] : [];
        } else
          ref.formerClubs = [];
      if (ref.trait || (ref.trait = ref.origin === "player" ? i === 1 ? "network" : "oldguard" : i === 1 ? "network" : ref.formerClubs.length ? "exclub" : "academy"), ref.careerPath ??= ref.origin === "player" ? [ref.formerPos || "\u7403\u5458", STAFF_TITLES[i]] : [STAFF_TITLES[i]], Number.isFinite(ref.fame) || (ref.fame = 28 + ref.level * 5 + (ref.origin === "player" ? 10 : 0)), !ref.life.length)
        if (ref.formerClubs.length) {
          let pc = ref.formerClubs[0];
          pushLife(ref, 1, -7, "\u66FE\u4EFB" + clubName(pc) + STAFF_TITLES[i] + "\uFF0C\u540E\u8F6C\u6295" + clubName(t.id));
          let vet = w.clubs[pc]?.shirts?.find((uid) => w.people[uid] && !isKeeper(w.people[uid]));
          vet && bond(s, ref.id, vet) === 50 && link(s, ref.id, vet, 20, "\u524D\u4E1C\u5BB6\u5171\u4E8B\u4E4B\u8C0A");
        } else
          pushLife(ref, 1, -7, ref.origin === "player" ? "\u9000\u5F79\u540E\u53D7\u8058\u51FA\u4EFB" + clubName(t.id) + STAFF_TITLES[i] : "\u79D1\u73ED\u4E13\u624D\uFF0C\u53D7\u8058\u62C5\u4EFB" + clubName(t.id) + STAFF_TITLES[i]);
      t.staff[i] = ref;
    }
  }
  if (!w.figuresSeeded) {
    let aiFame = [88, 80, 74, 68, 62, 56, 52, 48, 44, 46], aiSeedHonours = [
      [{ season: 0, code: "champ", label: "\u8054\u8D5B\u51A0\u519B" }, { season: 0, code: "champ", label: "\u8054\u8D5B\u51A0\u519B" }],
      [{ season: 0, code: "cup", label: "\u676F\u8D5B\u51A0\u519B" }, { season: 0, code: "best", label: "\u6700\u4F73\u6559\u7EC3" }],
      [{ season: 0, code: "champ", label: "\u8054\u8D5B\u51A0\u519B" }],
      [{ season: 0, code: "boot", label: "\u8054\u8D5B\u91D1\u9774" }]
    ], hi = 0;
    for (let t of w.clubs) {
      let b = w.people[t.boss];
      if (b) {
        if (b.human) {
          b.fame = s.manager?.prestige || 30, b.careerPath = ["\u4E3B\u5E05"], b.life = [[1, -7, "\u6B63\u5F0F\u6267\u638C" + t.name + "\u6559\u97AD\uFF0C\u8E0F\u5165\u8DB3\u575B\u6C5F\u6E56", null]];
          continue;
        }
        b.fame = aiFame[hi] ?? 50, hi < aiSeedHonours.length && (b.honours = aiSeedHonours[hi].map((x) => ({ ...x, club: t.id })), hi === 3 && (b.origin = "player", b.formerPos = "\u524D\u950B", b.formerClubs = [t.id], b.careerPath = ["\u524D\u950B", "\u4E3B\u5E05"])), pushLife(b, 0, 0, b.honours.length ? "\u65E9\u5E74\u58F0\u540D\u9E4A\u8D77\uFF08" + honourText(b) + "\uFF09\uFF0C\u73B0\u6267\u638C" + t.name : "\u5E26\u961F\u5F81\u6218\u9876\u7EA7\u8054\u8D5B\uFF0C\u73B0\u6267\u638C" + t.name), hi++;
      }
    }
    let titan = {
      id: "legend-0",
      name: "\u6C88\u4F2F\u94A7",
      job: "legend",
      born: "1964-01-01",
      nationality: "\u4E2D\u56FD",
      portrait: [0, 1],
      origin: "coach",
      formerClubs: [0, 1],
      fame: 135,
      careerPath: ["\u4E3B\u5E05", "\u8363\u4F11\u6CF0\u6597"],
      honours: [
        { season: 0, code: "champ", label: "\u8054\u8D5B\u51A0\u519B", club: 0 },
        { season: 0, code: "champ", label: "\u8054\u8D5B\u51A0\u519B", club: 0 },
        { season: 0, code: "champ", label: "\u8054\u8D5B\u51A0\u519B", club: 1 },
        { season: 0, code: "double", label: "\u53CC\u51A0\u738B", club: 0 },
        { season: 0, code: "best", label: "\u6700\u4F73\u6559\u7EC3", club: 0 }
      ],
      life: [[0, 0, "\u66FE\u4E09\u593A\u8054\u8D5B\u6842\u51A0\u5E76\u7F14\u9020\u53CC\u51A0\u738B\u671D\uFF0C\u8363\u4F11\u540E\u88AB\u5C0A\u4E3A\u8DB3\u575B\u6CF0\u6597", null]]
    };
    w.people[titan.id] = titan;
    let punditDefs = [
      {
        id: "pundit-0",
        name: "\u97E9\u632F\u4E1C",
        born: "1983-01-01",
        fame: 96,
        origin: "player",
        formerPos: "\u4E2D\u950B",
        formerClubs: [0, 2],
        punditStyle: "sharp",
        portrait: [0, 9],
        careerPath: ["\u4E2D\u950B", "\u8BC4\u8BBA\u5458"],
        honours: [{ season: 0, code: "boot", label: "\u8054\u8D5B\u91D1\u9774", club: 0 }, { season: 0, code: "boot", label: "\u8054\u8D5B\u91D1\u9774", club: 0 }, { season: 0, code: "mvp", label: "\u5E74\u5EA6MVP", club: 2 }],
        bio: "\u6614\u65E5\u5934\u53F7\u5C04\u624B\uFF0C\u4E24\u593A\u91D1\u9774\u5E76\u8363\u81BAMVP\uFF1B\u9000\u5F79\u540E\u5750\u9547\u89E3\u8BF4\u5E2D\uFF0C\u70B9\u8BC4\u4EE5\u7280\u5229\u76F4\u63A5\u95FB\u540D"
      },
      {
        id: "pundit-1",
        name: "\u6881\u656C\u5C27",
        born: "1980-01-01",
        fame: 86,
        origin: "player",
        formerPos: "\u524D\u8170",
        formerClubs: [1, 8],
        punditStyle: "tactical",
        portrait: [1, 10],
        careerPath: ["\u524D\u8170", "\u8BC4\u8BBA\u5458"],
        honours: [{ season: 0, code: "assist", label: "\u52A9\u653B\u738B", club: 1 }, { season: 0, code: "assist", label: "\u52A9\u653B\u738B", club: 8 }, { season: 0, code: "champ", label: "\u8054\u8D5B\u51A0\u519B", club: 1 }],
        bio: "\u4E2D\u573A\u5927\u5E08\u9000\u5F79\uFF0C\u6700\u7231\u62C6\u89E3\u9635\u578B\u901A\u9053\u4E0E\u4F20\u8DD1\u7EC6\u8282"
      },
      {
        id: "pundit-2",
        name: "\u5468\u94C1\u5C71",
        born: "1977-01-01",
        fame: 80,
        origin: "coach",
        formerClubs: [3, 6],
        punditStyle: "warm",
        portrait: [0, 4],
        careerPath: ["\u4E3B\u5E05", "\u8BC4\u8BBA\u5458"],
        honours: [{ season: 0, code: "cup", label: "\u676F\u8D5B\u51A0\u519B", club: 3 }, { season: 0, code: "best", label: "\u6700\u4F73\u6559\u7EC3", club: 6 }],
        bio: "\u529F\u52CB\u8001\u5E05\u9000\u5C45\u5E55\u540E\uFF0C\u70B9\u8BC4\u603B\u66FF\u4E00\u7EBF\u6559\u7EC3\u8BF4\u516C\u9053\u8BDD"
      },
      {
        id: "pundit-3",
        name: "\u8BB8\u5FD7\u8FDC",
        born: "1985-01-01",
        fame: 72,
        origin: "player",
        formerPos: "\u95E8\u5C06",
        formerClubs: [4, 7],
        punditStyle: "fair",
        portrait: [1, 1],
        careerPath: ["\u95E8\u5C06", "\u8BC4\u8BBA\u5458"],
        honours: [{ season: 0, code: "glove", label: "\u91D1\u624B\u5957", club: 4 }, { season: 0, code: "glove", label: "\u91D1\u624B\u5957", club: 7 }],
        bio: "\u7A33\u5065\u95E8\u795E\u6302\u9774\uFF0C\u4E13\u6CE8\u89C2\u5BDF\u5404\u961F\u9632\u7EBF\u7AD9\u4F4D\u4E0E\u6251\u6551\u53D1\u6325"
      }
    ];
    for (let d of punditDefs)
      w.people[d.id] = { id: d.id, name: d.name, job: "pundit", born: d.born, nationality: "\u4E2D\u56FD", portrait: d.portrait, origin: d.origin, formerPos: d.formerPos || "", formerClubs: d.formerClubs, punditStyle: d.punditStyle, fame: d.fame, careerAptitude: rollAptitude(d.id, w.seed), careerPath: d.careerPath, careerSwitches: 0, honours: d.honours, life: [[0, 0, d.bio, null]] }, w.pundits.includes(d.id) || w.pundits.push(d.id);
    let poolSpecs = [
      { role: 0, level: 6, origin: "player", formerPos: "\u4E2D\u573A", formerClubs: [1], trait: "oldguard", fame: 62, honours: [{ season: 0, code: "champ", label: "\u8054\u8D5B\u51A0\u519B", club: 1 }] },
      { role: 0, level: 5, origin: "pro", formerClubs: [4], trait: "exclub", fame: 50 },
      { role: 1, level: 6, origin: "player", formerPos: "\u540E\u536B", formerClubs: [2], trait: "network", fame: 60 },
      { role: 1, level: 5, origin: "pro", formerClubs: [8], trait: "network", fame: 52 },
      { role: 2, level: 7, origin: "player", formerPos: "\u524D\u950B", formerClubs: [0], trait: "oldguard", fame: 68, honours: [{ season: 0, code: "boot", label: "\u8054\u8D5B\u91D1\u9774", club: 0 }] },
      { role: 2, level: 5, origin: "pro", formerClubs: [5], trait: "academy", fame: 51 },
      { role: 3, level: 7, origin: "pro", formerClubs: [1], trait: "exclub", fame: 64 },
      { role: 3, level: 5, origin: "pro", formerClubs: [6], trait: "academy", fame: 48 },
      { role: 4, level: 6, origin: "player", formerPos: "\u8FB9\u540E\u536B", formerClubs: [3], trait: "oldguard", fame: 57 },
      { role: 4, level: 5, origin: "pro", formerClubs: [7], trait: "exclub", fame: 49 }
    ];
    for (let [idx, sp] of poolSpecs.entries()) {
      let st = createCareerStaff(s, sp.role, sp.level, "seed" + idx, sp);
      w.staffPool.push(st.id);
    }
    let cPoolDefs = [
      { id: "pool-coach-0", name: "\u5510\u660E\u8FDC", born: "1975-01-01", fame: 66, origin: "coach", formerClubs: [2, 5], portrait: [0, 12], profile: { level: 2, style: 3 }, honours: [{ season: 0, code: "cup", label: "\u676F\u8D5B\u51A0\u519B", club: 2 }], bio: "\u8BB2\u7A76\u63A7\u7403\u79E9\u5E8F\u7684\u524D\u51A0\u519B\u6559\u5934\uFF0C\u76EE\u524D\u8D4B\u95F2\u5F85\u547D" },
      { id: "pool-coach-1", name: "\u8881\u6210\u5CB3", born: "1986-01-01", fame: 54, origin: "player", formerPos: "\u4E2D\u536B", formerClubs: [6], portrait: [1, 4], profile: { level: 1, style: 4 }, honours: [], bio: "\u521A\u4ECE\u8001\u4E1C\u5BB6\u9632\u7EBF\u6302\u9774\u8F6C\u578B\u7684\u5C11\u5E05\uFF0C\u63A8\u5D07\u7A33\u5B88\u53CD\u51FB" }
    ];
    for (let d of cPoolDefs)
      w.people[d.id] = { id: d.id, name: d.name, job: "coach", born: d.born, nationality: "\u4E2D\u56FD", portrait: d.portrait, origin: d.origin, formerPos: d.formerPos || "", formerClubs: d.formerClubs, profile: d.profile, fame: d.fame, careerAptitude: rollAptitude(d.id, w.seed), careerPath: d.origin === "player" ? [d.formerPos, "\u4E3B\u5E05"] : ["\u4E3B\u5E05"], careerSwitches: 0, honours: d.honours, life: [[0, 0, d.bio, null]] }, w.coachPool.includes(d.id) || w.coachPool.push(d.id);
    w.figuresSeeded = !0;
  }
  let targetMin = w.staffPool.length < 20 ? 3 : 2;
  for (let r = 0; r < 5; r++) ensureRoleCandidates(s, r, w.staffPool.filter((id2) => w.people[id2]?.role === r).length < 2 ? 2 : targetMin);
}
function hireFromStaffPool(s, clubId, roleIdx, candId = null) {
  ensureJianghuWorld(s);
  let w = s.world, t = w.clubs[clubId], avail = ensureRoleCandidates(s, roleIdx, 3), pickedId;
  if (candId && avail.includes(candId))
    pickedId = candId;
  else {
    let div = divOfClub(s, clubId), maxLvl = div === 2 ? 3 : div === 1 ? 6 : 10, affordable = avail.filter((id2) => (w.people[id2]?.level || 3) <= maxLvl);
    if (affordable.length)
      pickedId = affordable.slice().sort((a, b) => (w.people[b]?.level || 0) - (w.people[a]?.level || 0) || (w.people[b]?.fame || 0) - (w.people[a]?.fame || 0))[0];
    else {
      let freshLvl = div === 2 ? 1 + hash(clubId + "-" + roleIdx + "-" + s.season) % 3 : 2 + hash(clubId + "-" + roleIdx + "-" + s.season) % 4, fresh = createCareerStaff(s, roleIdx, freshLvl, "div" + div + "-" + clubId, { origin: "pro", formerClubs: [] });
      w.staffPool.push(fresh.id), pickedId = fresh.id;
    }
  }
  let cand = w.people[pickedId], old = w.people[t.staff[roleIdx]?.id] || t.staff[roleIdx];
  if (old && old.id !== cand.id) {
    old.job = "staff", old.role = roleIdx, old.club = null, old.formerClubs = [.../* @__PURE__ */ new Set([...old.formerClubs || [], clubId])].slice(-4), old.origin === "pro" && old.trait === "academy" && old.formerClubs.length && (old.trait = "exclub");
    let vets = t.shirts.map((uid) => w.people[uid]).filter((p) => p && !isKeeper(p)).slice(0, 2);
    for (let vp of vets)
      bond(s, old.id, vp.id) === 50 && link(s, old.id, vp.id, 16, "\u524D\u4E1C\u5BB6\u5171\u4E8B\u4E4B\u8C0A");
    pushLife(old, s.season, s.day ?? -7, "\u5378\u4EFB" + clubName(clubId) + STAFF_TITLES[roleIdx] + "\uFF0C\u8FDB\u5165\u5F85\u8058\u6C60"), w.staffPool.includes(old.id) || w.staffPool.unshift(old.id);
  }
  return w.staffPool = w.staffPool.filter((id2) => id2 !== cand.id), cand.job = "staff", cand.role = roleIdx, cand.level = clamp(Number(cand.level) || 3, 1, 10), cand.club = clubId, delete w.contracts[cand.id], t.staff[roleIdx] = cand, pushLife(cand, s.season, s.day ?? -7, "\u53D7\u8058\u51FA\u4EFB" + clubName(clubId) + STAFF_TITLES[roleIdx]), ensureRoleCandidates(s, roleIdx, 2), { cand, old };
}
function retireDisplacedCoach(s, oldCoachId, clubId) {
  let w = s.world, old = w.people[oldCoachId];
  !old || old.human || (delete w.contracts[oldCoachId], old.formerClubs = [.../* @__PURE__ */ new Set([...old.formerClubs || [], clubId])].slice(-5), pushLife(old, s.season, s.day ?? 120, "\u5378\u4EFB" + clubName(clubId) + "\u4E3B\u5E05"), w.pundits ??= [], w.coachPool ??= [], (old.fame || 0) >= 70 && w.pundits.length < 10 && hash(old.id + "/" + s.season) % 3 === 0 ? (old.job = "pundit", old.punditStyle ??= "tactical", old.careerSwitches = (old.careerSwitches || 0) + 1, appendCareerPath(old, "\u8BC4\u8BBA\u5458"), w.pundits.includes(old.id) || w.pundits.unshift(old.id), pushLife(old, s.season, s.day ?? 120, "\u53D7\u9080\u8F6C\u4EFB\u7535\u89C6\u89E3\u8BF4\u8BC4\u8BBA\u5609\u5BBE")) : (old.job = "coach", w.coachPool.includes(old.id) || w.coachPool.push(old.id)));
}
function pickNewHeadCoach(s, clubId, rngKey = "coach") {
  ensureJianghuWorld(s);
  let w = s.world, rng = seeded(hash(w.seed + "/" + s.season + "/" + rngKey + "/" + clubId)), availCoaches = (w.coachPool || []).map((id2) => w.people[id2]).filter((p) => p && p.job === "coach" && !w.contracts[p.id] && !p.human), chosen = null;
  if (availCoaches.length)
    availCoaches.sort((a, b) => (b.fame || 45) + rng() * 14 - ((a.fame || 45) + rng() * 14)), chosen = availCoaches[0];
  else {
    let promo = (w.staffPool || []).map((id2) => w.people[id2]).filter((p) => p && p.job === "staff" && p.club == null && p.level >= 5).sort((a, b) => b.level * 10 + (b.fame || 0) - (a.level * 10 + (a.fame || 0)))[0];
    promo && (chosen = promo, chosen.profile = deriveCoachProfile(chosen, clubId), chosen.careerSwitches = (chosen.careerSwitches || 0) + 1, appendCareerPath(chosen, "\u4E3B\u5E05"), pushLife(chosen, s.season, s.day ?? 120, "\u8DE8\u754C\u51FA\u5C71\u6B63\u5F0F\u6267\u638C\u6559\u97AD"));
  }
  if (!chosen) {
    w.sequence = (w.sequence || 0) + 1;
    let cid = "coach-" + s.season + "-" + clubId + "-p" + w.sequence;
    chosen = {
      id: cid,
      name: uniqueName(w, cid + "/" + w.seed),
      job: "coach",
      born: 1975 + Math.floor(rng() * 16) + "-01-01",
      nationality: "\u4E2D\u56FD",
      portrait: [Math.floor(rng() * 2), 1 + Math.floor(rng() * 16)],
      origin: "coach",
      formerClubs: [],
      honours: [],
      fame: 46,
      careerAptitude: rollAptitude(cid, w.seed),
      careerPath: ["\u4E3B\u5E05"],
      careerSwitches: 0,
      profile: profile(clubId),
      life: []
    }, w.people[cid] = chosen;
  }
  return w.coachPool = (w.coachPool || []).filter((id2) => id2 !== chosen.id), w.staffPool = (w.staffPool || []).filter((id2) => id2 !== chosen.id), w.pundits = (w.pundits || []).filter((id2) => id2 !== chosen.id), chosen.job = "coach", chosen.club = clubId, chosen.profile ??= deriveCoachProfile(chosen, clubId), w.clubs[clubId].boss = chosen.id, w.contracts[chosen.id] = { club: clubId, wageK: 0, job: "coach" }, pushLife(chosen, s.season, s.day ?? 120, "\u51FA\u4EFB" + clubName(clubId) + "\u4E3B\u6559\u7EC3"), chosen;
}
function updateClubMatchRecords(s, w, f) {
  if (!(!f?.result || !f.lineups))
    for (let c of [f.home, f.away]) {
      let t = s.world.clubs[c];
      if (!t) continue;
      t.records ??= {
        topGoals: { uid: null, name: "\u521D\u4EE3\u7EAA\u5F55", val: 16, season: 0 },
        topApps: { uid: null, name: "\u521D\u4EE3\u7EAA\u5F55", val: 32, season: 0 },
        seasonGoals: { uid: null, name: "\u521D\u4EE3\u7EAA\u5F55", val: 10, season: 0 },
        biggestWin: { diff: 3, score: "3\u20130", opp: CLUB_NAMES[(t.id + 5) % 10], season: 0 },
        winStreak: { val: 4, season: 0 }
      }, t.clubTotals ??= {};
      let oppId = c === f.home ? f.away : f.home, gf = c === f.home ? f.result.home : f.result.away, ga = c === f.home ? f.result.away : f.result.home, diff = gf - ga;
      if (diff > (t.records.biggestWin?.diff || 0)) {
        let prevVal = t.records.biggestWin.score + "\uFF08\u5BF9" + t.records.biggestWin.opp + "\uFF09";
        if (t.records.biggestWin = { diff, score: gf + "\u2013" + ga, opp: clubName(oppId), season: s.season }, c === s.club && diff >= 4) {
          let hl = t.name + gf + "\u2013" + ga + "\u72C2\u80DC" + clubName(oppId) + "\uFF0C\u5237\u65B0\u961F\u53F2\u6700\u5927\u6BD4\u5206\u80DC\u5229\u7EAA\u5F55\uFF01";
          (s._brokenRecords ??= []).push(hl), pushCeremony(s, { id: "rec-" + s.season + "-" + f.id + "-win", kind: "record", season: s.season, club: c, recTitle: "\u961F\u53F2\u6700\u5927\u6BD4\u5206\u80DC\u5229", holderUid: null, holderName: t.name, newVal: gf + "\u2013" + ga, prevVal, headline: hl });
        }
      }
      if (w.kind === "league" && (t.curStreak = gf > ga ? (t.curStreak || 0) + 1 : 0, t.curStreak > (t.records.winStreak?.val || 0))) {
        let prevVal = (t.records.winStreak.val || 0) + " \u8FDE\u80DC";
        if (t.records.winStreak = { val: t.curStreak, season: s.season }, c === s.club && t.curStreak >= 5) {
          let hl = t.name + "\u8C6A\u53D6\u8054\u8D5B " + t.curStreak + " \u8FDE\u80DC\uFF0C\u6253\u7834\u961F\u53F2\u6700\u957F\u8FDE\u80DC\u7EAA\u5F55\uFF01";
          (s._brokenRecords ??= []).push(hl), pushCeremony(s, { id: "rec-" + s.season + "-" + f.id + "-streak", kind: "record", season: s.season, club: c, recTitle: "\u961F\u53F2\u6700\u957F\u8054\u8D5B\u8FDE\u80DC", holderUid: null, holderName: t.name, newVal: t.curStreak + " \u8FDE\u80DC", prevVal, headline: hl });
        }
      }
      for (let [uid, go, as] of f.lineups[c] || []) {
        let prev = t.clubTotals[uid] || [0, 0, 0];
        prev[0] += 1, prev[1] += go || 0, prev[2] += as || 0, t.clubTotals[uid] = prev;
        let pl = s.world.people[uid];
        pl && (pl.impression = (pl.impression || 0) + 1 + (go || 0) * 2 + (as || 0));
        let nm = pl?.name || "\u7403\u5458";
        if (prev[0] > (t.records.topApps?.val || 0)) {
          let prevHolder = t.records.topApps.uid, prevVal = t.records.topApps.name + "\uFF08" + t.records.topApps.val + " \u573A\uFF09";
          if (t.records.topApps = { uid, name: nm, val: prev[0], season: s.season }, c === s.club && prev[0] >= 33 && (prevHolder !== uid || prev[0] === 33)) {
            let hl = nm + "\u4E3A" + t.name + "\u51FA\u6218\u8FBE " + prev[0] + " \u573A\uFF0C\u767B\u9876\u961F\u53F2\u51FA\u573A\u738B\uFF01";
            (s._brokenRecords ??= []).push(hl), pushCeremony(s, { id: "rec-" + s.season + "-" + f.id + "-apps", kind: "record", season: s.season, club: c, recTitle: "\u961F\u53F2\u603B\u51FA\u573A\u738B", holderUid: uid, holderName: nm, newVal: prev[0] + " \u573A", prevVal, headline: hl });
          }
        }
        if (prev[1] > (t.records.topGoals?.val || 0)) {
          let prevHolder = t.records.topGoals.uid, prevVal = t.records.topGoals.name + "\uFF08" + t.records.topGoals.val + " \u7403\uFF09";
          if (t.records.topGoals = { uid, name: nm, val: prev[1], season: s.season }, c === s.club && prev[1] >= 17 && (prevHolder !== uid || prev[1] === 17)) {
            let hl = nm + "\u5728" + t.name + "\u7D2F\u8BA1\u6253\u5165 " + prev[1] + " \u7403\uFF0C\u767B\u9876\u961F\u53F2\u5C04\u624B\u738B\uFF01";
            (s._brokenRecords ??= []).push(hl), pushCeremony(s, { id: "rec-" + s.season + "-" + f.id + "-goals", kind: "record", season: s.season, club: c, recTitle: "\u961F\u53F2\u603B\u5C04\u624B\u738B", holderUid: uid, holderName: nm, newVal: prev[1] + " \u7403", prevVal, headline: hl });
          }
        }
        let sg = s.stats[uid]?.goals || 0;
        if (sg > (t.records.seasonGoals?.val || 0)) {
          let prevHolder = t.records.seasonGoals.uid, prevVal = t.records.seasonGoals.name + "\uFF08" + t.records.seasonGoals.val + " \u7403\uFF09";
          if (t.records.seasonGoals = { uid, name: nm, val: sg, season: s.season }, c === s.club && sg >= 11 && (prevHolder !== uid || sg === 11)) {
            let hl = nm + "\u5355\u5B63\u72C2\u8F70 " + sg + " \u7403\uFF0C\u6253\u7834" + t.name + "\u5355\u5B63\u8FDB\u7403\u7EAA\u5F55\uFF01";
            (s._brokenRecords ??= []).push(hl), pushCeremony(s, { id: "rec-" + s.season + "-" + f.id + "-sg", kind: "record", season: s.season, club: c, recTitle: "\u5355\u5B63\u4E2A\u4EBA\u6700\u9AD8\u8FDB\u7403", holderUid: uid, holderName: nm, newVal: sg + " \u7403", prevVal, headline: hl });
          }
        }
      }
    }
}
function settleSeasonHonours(s, rows, cupChamp, allRows = null) {
  ensureJianghuWorld(s);
  let w = s.world, nClubs = w.clubs.length, myDiv = myDivOf(s), divTables = Array.isArray(allRows) && allRows.length === 3 ? allRows : [rows], rankOf = /* @__PURE__ */ new Map(), gaOf = /* @__PURE__ */ new Map();
  for (let tb of divTables)
    tb.forEach((r, i) => {
      rankOf.set(r.club, i + 1), gaOf.set(r.club, r.ga);
    });
  let myDivSet = new Set(rows.map((r) => r.club)), cs = {};
  for (let wk of s.weeks)
    for (let f of wk.games)
      if (!(!f.result || !f.lineups)) {
        if (f.result.away === 0) for (let [uid] of f.lineups[f.home] || []) cs[uid] = (cs[uid] || 0) + 1;
        if (f.result.home === 0) for (let [uid] of f.lineups[f.away] || []) cs[uid] = (cs[uid] || 0) + 1;
      }
  let candidates = [];
  for (let t of w.clubs)
    if (myDivSet.has(t.id))
      for (let uid of t.shirts) {
        let p = w.people[uid], st = s.stats[uid];
        !p || !st || !st.games || candidates.push({ uid, p, grp: group2(p), club: t.id, games: st.games, goals: st.goals || 0, assists: st.assists || 0, cs: cs[uid] || 0, rank: rankOf.get(t.id) || 10, ga: gaOf.get(t.id) || 99 });
      }
  let winners = [], pickTop = (code, label2, list2, cmp, detailFn) => {
    if (!list2.length) return;
    let top = list2.slice().sort(cmp)[0];
    top && winners.push({ code, label: label2, uid: top.uid, name: top.p.name, club: top.club, detail: cleanText(detailFn(top)) });
  };
  pickTop("boot", "\u8054\u8D5B\u91D1\u9774", candidates, (a, b) => b.goals - a.goals || b.assists - a.assists || a.games - b.games || a.rank - b.rank, (x) => x.goals + " \u7403 " + x.assists + " \u52A9"), pickTop("assist", "\u52A9\u653B\u738B", candidates, (a, b) => b.assists - a.assists || b.goals - a.goals || a.games - b.games || a.rank - b.rank, (x) => x.assists + " \u52A9 " + x.goals + " \u7403"), pickTop("glove", "\u91D1\u624B\u5957", candidates.filter((x) => isKeeper(x.p)), (a, b) => b.cs - a.cs || a.ga - b.ga || b.games - a.games, (x) => "\u96F6\u5C01 " + x.cs + " \u573A");
  let rookies = candidates.filter((x) => years(s, x.p) <= 21 && x.games >= 4), rookiePool = rookies.length ? rookies : candidates.slice().sort((a, b) => years(s, a.p) - years(s, b.p)).slice(0, 8);
  pickTop("rookie", "\u6700\u4F73\u65B0\u79C0", rookiePool, (a, b) => b.goals * 3 + b.assists * 2.4 + b.cs * 1.6 + rating(b.p) * 0.25 - (a.goals * 3 + a.assists * 2.4 + a.cs * 1.6 + rating(a.p) * 0.25), (x) => years(s, x.p) + " \u5C81 \xB7 " + x.goals + " \u7403 " + x.assists + " \u52A9"), pickTop("mvp", "\u5E74\u5EA6MVP", candidates, (a, b) => {
    let sa = a.goals * 3.2 + a.assists * 2.4 + (isKeeper(a.p) ? a.cs * 2.2 : 0) + (11 - a.rank) * 1.2 + (cupChamp === a.club ? 3 : 0);
    return b.goals * 3.2 + b.assists * 2.4 + (isKeeper(b.p) ? b.cs * 2.2 : 0) + (11 - b.rank) * 1.2 + (cupChamp === b.club ? 3 : 0) - sa;
  }, (x) => x.goals + " \u7403 " + x.assists + " \u52A9");
  let bestXI = [], pickGroup = (g, count, scoreFn, roleLabel, detailFn) => {
    let picked = candidates.filter((x) => x.grp === g).sort((a, b) => scoreFn(b) - scoreFn(a)).slice(0, count);
    for (let x of picked)
      bestXI.push({ posGroup: g, roleLabel, uid: x.uid, name: x.p.name, club: x.club, detail: cleanText(detailFn(x)) });
  };
  pickGroup(0, 1, (x) => x.cs * 3.5 + x.games * 0.6 + (11 - x.rank) * 1.2 - x.ga * 0.25 + rating(x.p) * 0.15, "\u95E8\u5C06", (x) => "\u96F6\u5C01 " + x.cs + " \u573A"), pickGroup(1, 4, (x) => x.cs * 2.2 + x.goals * 3.2 + x.assists * 2.5 + x.games * 0.7 + (11 - x.rank) * 1.3 + rating(x.p) * 0.18, "\u540E\u536B", (x) => x.cs + " \u96F6\u5C01 \xB7 " + x.goals + " \u7403 " + x.assists + " \u52A9"), pickGroup(2, 3, (x) => x.goals * 3 + x.assists * 3.2 + x.games * 0.7 + (11 - x.rank) * 1.2 + rating(x.p) * 0.18, "\u4E2D\u573A", (x) => x.goals + " \u7403 " + x.assists + " \u52A9"), pickGroup(3, 3, (x) => x.goals * 3.6 + x.assists * 2.4 + x.games * 0.6 + (11 - x.rank) * 1.1 + rating(x.p) * 0.15, "\u524D\u950B", (x) => x.goals + " \u7403 " + x.assists + " \u52A9"), s.seasonBestXI = bestXI, s.seasonAwards = winners;
  let clubAwardCount = new Array(nClubs).fill(0), xiCount = new Array(nClubs).fill(0), ownPrestigeAward = 0;
  for (let aw of winners) {
    let p = w.people[aw.uid], t = w.clubs[aw.club];
    if (!p || !t) continue;
    clubAwardCount[aw.club]++, (p.honours ??= []).push({ season: s.season, code: aw.code, label: aw.label, club: aw.club }), p.impression = (p.impression || 0) + 25, memory(s, aw.uid, "\u8363\u81BA\u7B2C " + s.season + " \u8D5B\u5B63" + divLabel(myDiv) + aw.label + "\uFF08" + aw.detail + "\uFF09"), aw.code === "mvp" || aw.code === "boot" ? t.fanHeat = clamp((t.fanHeat ?? 60) + 2, 25, 100) : t.fanHeat = clamp((t.fanHeat ?? 60) + 1, 25, 100);
    let fameGain = aw.code === "mvp" ? 12 : aw.code === "boot" ? 9 : 7;
    p.fame = Math.max(p.fame || 20, Math.max(20, rating(p) - 24)) + fameGain, aw.club === s.club && (aw.code === "rookie" && s.life?.rep && (s.life.rep.youth = clamp((s.life.rep.youth || 0) + 2, -10, 10)), ["mvp", "boot", "rookie"].includes(aw.code) && ownPrestigeAward++);
  }
  for (let x of bestXI) {
    let p = w.people[x.uid];
    p && (xiCount[x.club]++, (p.honours ??= []).push({ season: s.season, code: "xi", label: "\u6700\u4F73\u9635\u5BB9", club: x.club }), p.fame = Math.max(p.fame || 20, Math.max(20, rating(p) - 24)) + 4, p.impression = (p.impression || 0) + 18, memory(s, x.uid, "\u5165\u9009\u7B2C " + s.season + " \u8D5B\u5B63" + divLabel(myDiv) + "\u6700\u4F73\u9635\u5BB9\uFF08" + x.detail + "\uFF09"));
  }
  for (let t of w.clubs) {
    xiCount[t.id] >= 2 && (t.fanHeat = clamp((t.fanHeat ?? 60) + 1, 28, 98));
    let honorsN = (clubAwardCount[t.id] || 0) + (xiCount[t.id] || 0);
    t.seasonHonorsCount = honorsN;
  }
  s.manager.clubStreak = (s.manager.clubStreak || 0) + 1;
  let pDelta = 0, prevLeague = s.history.at(-1)?.league;
  if (rows[0].club === s.club && s.manager.awards.some((a) => a.id === "champ") && (pDelta += 3), prevLeague === s.club && rows[0].club === s.club && (pDelta += 2), cupChamp === s.club && s.manager.awards.some((a) => a.id === "cup") && (pDelta += 2), pDelta += Math.min(2, ownPrestigeAward), xiCount[s.club] >= 2 && (pDelta += 1), s.manager.clubStreak > 0 && s.manager.clubStreak % 3 === 0) {
    pDelta += 4;
    let first2 = !s.manager.awards.some((a) => a.id === "loyalty");
    s.manager.journal.push({ season: s.season, id: "loyalty", detail: "\u8FDE\u7EED\u6267\u6559" + w.clubs[s.club].name + "\u6EE1 " + s.manager.clubStreak + " \u4E2A\u8D5B\u5B63\uFF0C\u8D62\u5F97\u5708\u5185\u656C\u91CD", fixture: "", first: first2 }), first2 && s.manager.awards.push({ season: s.season, id: "loyalty", amount: 4, choice: "prestige" }), w.people[w.managerId] && pushLife(w.people[w.managerId], s.season, 126, "\u8FDE\u7EED\u6267\u6559" + w.clubs[s.club].name + "\u6EE1 " + s.manager.clubStreak + " \u5B63\uFF0C\u83B7\u300C\u575A\u5B88\u4E00\u57CE\u300D\u8D5E\u8A89");
  }
  s.manager.prestige = Math.max(30, s.manager.prestige + pDelta), w.people[w.managerId] && (w.people[w.managerId].fame = s.manager.prestige);
  for (let t of w.clubs) {
    let place = rankOf.get(t.id) || 10, cDiv = divOfClub(s, t.id);
    for (let uid of t.shirts) {
      let p = w.people[uid];
      if (!p) continue;
      let st = s.stats[uid], gain2 = 0;
      place === 1 && (st?.games || 0) >= 8 && (gain2 += cDiv === 0 ? 6 : cDiv === 1 ? 4 : 3), cupChamp === t.id && (st?.games || 0) >= 2 && (gain2 += 3), p.fame = Math.max(p.fame || 20, Math.max(20, rating(p) - 24)) + gain2;
    }
    let boss = w.people[t.boss];
    if (!boss) continue;
    let champLabel = divLabel(cDiv) + "\u51A0\u519B";
    if (boss.human) {
      boss.fame = s.manager.prestige, place === 1 && (boss.honours ??= []).push({ season: s.season, code: "champ", label: champLabel, club: t.id }), cupChamp === t.id && (boss.honours ??= []).push({ season: s.season, code: "cup", label: "\u8DB3\u534F\u676F\u51A0\u519B", club: t.id }), s.best === t.id && (boss.honours ??= []).push({ season: s.season, code: "best", label: "\u6700\u4F73\u6559\u7EC3", club: t.id });
      continue;
    }
    let gain = 0;
    if (place === 1 ? gain += (cDiv === 0 ? 14 : cDiv === 1 ? 9 : 6) + (prevLeague === t.id ? 5 : 0) : place <= 3 && (gain += cDiv === 0 ? 4 : 2), cupChamp === t.id && (gain += 7), s.best === t.id && (gain += 8), powerRank(s, t.id) - place >= 3 && (gain += 3), gain += (clubAwardCount[t.id] || 0) * 2, boss.fame = (boss.fame || 32) + gain, place === 1 && (boss.honours ??= []).push({ season: s.season, code: "champ", label: champLabel, club: t.id }), cupChamp === t.id && (boss.honours ??= []).push({ season: s.season, code: "cup", label: "\u8DB3\u534F\u676F\u51A0\u519B", club: t.id }), s.best === t.id && (boss.honours ??= []).push({ season: s.season, code: "best", label: "\u6700\u4F73\u6559\u7EC3", club: t.id }), gain >= 8 && pushLife(boss, s.season, 126, "\u6267\u6559" + t.name + "\u65A9\u83B7" + divLabel(cDiv) + "\u7B2C " + place + " \u540D" + (cupChamp === t.id ? "\u5E76\u6367\u676F" : "") + "\uFF0C\u603B\u5A01\u671B\u5347\u81F3 " + fmtPrestige(boss.fame)), place <= 3)
      for (let m of t.staff) {
        let mp = w.people[m.id];
        mp && (mp.fame = (mp.fame || 30) + 2);
      }
  }
  for (let pid of w.pundits || []) {
    let pp = w.people[pid];
    pp && (pp.fame = (pp.fame || 60) + 1);
  }
  if (winners.length) {
    let mvp = winners.find((x) => x.code === "mvp"), boot = winners.find((x) => x.code === "boot");
    pushBuzzSafe(s, { kind: "media", author: "\u8DB3\u575B\u98CE\u5411\u6807", tag: "\u5B63\u672B\u9881\u5956", text: "\u3010" + divLabel(myDiv) + "\u5E74\u5EA6\u8363\u8A89\u3011" + (mvp ? clubName(mvp.club) + "\u7684" + mvp.name + "\u8363\u81BA\u5E74\u5EA6MVP\uFF0C" : "") + (boot ? boot.name + "\u6458\u5F97\u91D1\u9774\uFF08" + boot.detail + "\uFF09\uFF01" : "") }), pushCeremony(s, {
      id: "gala-" + s.season,
      kind: "awards_gala",
      season: s.season,
      div: myDiv,
      leagueChamp: rows[0].club,
      cupChamp,
      bestCoachClub: s.best,
      bestCoachName: cleanText(w.people[w.clubs[s.best]?.boss]?.name || ""),
      awards: winners,
      bestXI
    });
  }
}
function transitionRetiringPlayer(s, p, lastClubId = null, forceRole = null) {
  if (!p || !s.world.people[p.id]) return "missing";
  let w = s.world, managerId = w.managerId, rel = rel5(s, p.id, managerId), cTotals = lastClubId != null ? w.clubs[lastClubId]?.clubTotals?.[p.id] : null, cApps = cTotals?.[0] || 0, cGoals = cTotals?.[1] || 0;
  if (lastClubId != null && (cApps >= 24 || (p.honours?.length || 0) > 0 || rating(p) >= 79)) {
    let t = w.clubs[lastClubId];
    if (t.legends ??= [], t.legends.some((x) => x.id === p.id) || (t.legends.push({ id: p.id, name: p.name, pos: p.primaryPos, portrait: p.portrait, retired: s.season, honours: honourText(p), apps: cApps, goals: cGoals }), t.legends.sort((a2, b) => b.honours.length - a2.honours.length || b.apps - a2.apps), t.legends.length > 12 && (t.legends = t.legends.slice(0, 12))), lastClubId === s.club && rel >= 1) {
      let recYouth = w.clubs.flatMap((cl) => cl.youth || []).filter((id2) => w.people[id2] && group2(w.people[id2]) === group2(p)).sort((a2, b) => rating(w.people[b]) - rating(w.people[a2]))[0];
      recYouth && (s.draftWatch ??= [], s.draftWatch.includes(recYouth) || s.draftWatch.push(recYouth)), note(s, "farewell-" + p.id, p.name + " \xB7 \u529F\u52CB\u6302\u9774\u544A\u522B", p.name + "\u6B63\u5F0F\u7ED3\u675F\u7403\u5458\u751F\u6DAF\uFF0C\u5165\u9009\u672C\u961F\u529F\u52CB\u5802\u3002\u4E34\u522B\u524D\u4ED6\u5411\u4F60\u91CD\u70B9\u4E3E\u8350\u4E86\u9752\u5E74\u961F\u65B0\u82D7" + (recYouth ? "\u300C" + w.people[recYouth].name + "\u300D\uFF08\u5DF2\u81EA\u52A8\u6807 \u2605 \u5173\u6CE8\uFF09" : "") + "\uFF0C\u5E76\u613F\u7EE7\u7EED\u5728\u8DB3\u575B\u6C5F\u6E56\u4E3A\u4F60\u52A9\u5A01\u3002");
    }
  }
  if (lastClubId == null && !p.debut && !p.life?.length && !p.honours?.length && Math.abs(rel) === 0)
    return delete w.people[p.id], delete w.contracts[p.id], "retired";
  let curRating = p.attributes ? rating(p) : 60;
  p.origin = "player", p.playerPeak = Math.max(p.playerPeak || 0, curRating), p.formerPos = p.primaryPos || p.formerPos || "\u7403\u5458", p.retired = s.season, p.formerClubs = [.../* @__PURE__ */ new Set([...p.formerClubs || [], ...lastClubId != null ? [lastClubId] : []])].slice(-4), p.careerAptitude ??= rollAptitude(p.id, w.seed), p.careerPath = [cleanText(p.formerPos)], p.careerSwitches = 0, p.fame = Math.max(p.fame || 35, Math.max(30, curRating - 20) + (p.honours?.length || 0) * 10), delete w.contracts[p.id];
  let rng = seeded(hash(p.id + "/second/" + s.season + "/" + w.seed)), allyCount = Object.keys(w.bonds).filter((k) => (k.startsWith(p.id + "/") || k.endsWith("/" + p.id)) && w.bonds[k] >= 65).length, a = p.attributes || [5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5], choices = [
    { key: "coach", w: ((a[9] || 5) >= 8 ? 32 : 12) + ((a[3] || 5) >= 7 ? 14 : 0) + ((p.honours?.length || 0) >= 1 ? 12 : 0) + rng() * 36 },
    { key: "pundit", w: ((p.honours?.length || 0) >= 1 ? 26 : 12) + (Math.abs(rel) >= 1 ? 18 : 0) + ((p.preferences?.xObey ?? 0) <= -1 ? 14 : 0) + (w.pundits.length < 5 ? 20 : 0) + rng() * 36 },
    { key: "staff0", w: ((a[3] || 5) + (a[9] || 5) >= 13 ? 26 : 12) + rng() * 35 },
    { key: "staff1", w: (allyCount >= 2 ? 22 : 10) + ((p.aim ?? 2) <= 1 ? 18 : 0) + rng() * 35 },
    { key: "staff2", w: (Math.max(a[5] || 0, a[6] || 0, a[7] || 0, a[11] || 0) >= 8 ? 24 : 11) + rng() * 35 },
    { key: "staff3", w: ((a[9] || 5) >= 6 ? 16 : 10) + ((p.preferences?.xObey ?? 0) >= 1 ? 12 : 0) + rng() * 35 },
    // Sports medicine doctor!
    { key: "staff4", w: ((a[0] || 5) + (a[2] || 5) >= 14 ? 24 : 11) + rng() * 35 }
  ], pick = forceRole || choices.sort((u, v) => v.w - u.w)[0].key;
  if (w.pundits ??= [], w.coachPool ??= [], w.staffPool ??= [], pick === "coach")
    return p.job = "coach", p.profile = deriveCoachProfile(p, lastClubId ?? 0), w.coachPool.includes(p.id) || w.coachPool.push(p.id), appendCareerPath(p, "\u4E3B\u5E05"), pushLife(p, s.season, s.day ?? -7, "\u6302\u9774\u540E\u8003\u53D6\u4E3B\u6559\u7EC3\u6267\u7167\uFF0C\u5F85\u547D\u51FA\u5C71\u5F00\u542F\u7B2C\u4E8C\u4EBA\u751F"), eventLog(s, lastClubId ?? s.club, "\u8F6C\u578B", p.id, "\u6302\u9774\u8F6C\u578B\u4E3B\u6559\u7EC3\uFF0C\u5F85\u547D\u51FA\u5C71"), pushBuzzSafe(s, { kind: "media", author: "\u8DB3\u575B\u98CE\u5411\u6807", tag: "\u540D\u5BBF\u52A8\u5411", uid: p.id, club: lastClubId, text: p.name + "\u6B63\u5F0F\u6302\u9774\u8F6C\u578B\u4E3B\u6559\u7EC3\uFF0C\u968F\u65F6\u51C6\u5907\u51FA\u5C71\u6267\u638C\u6559\u97AD\uFF01" }), "coach";
  if (pick === "pundit")
    return p.job = "pundit", p.punditStyle = (p.preferences?.xObey ?? 0) <= -1 ? "sharp" : rel >= 1 ? "warm" : "tactical", w.pundits.includes(p.id) || w.pundits.unshift(p.id), appendCareerPath(p, "\u8BC4\u8BBA\u5458"), pushLife(p, s.season, s.day ?? -7, "\u9000\u5F79\u540E\u53D7\u9080\u5750\u9547\u7535\u89C6\u89E3\u8BF4\u5E2D\uFF0C\u8F6C\u578B\u7403\u5708\u540D\u5634"), eventLog(s, lastClubId ?? s.club, "\u8F6C\u578B", p.id, "\u9000\u5F79\u7B7E\u7EA6\u62C5\u4EFB\u7535\u89C6\u8DB3\u7403\u8BC4\u8BBA\u5458"), pushBuzzSafe(s, { kind: "media", author: "\u8DB3\u575B\u98CE\u5411\u6807", tag: "\u540D\u5BBF\u52A8\u5411", uid: p.id, club: lastClubId, text: p.name + "\u9000\u5F79\u540E\u6B63\u5F0F\u7B7E\u7EA6\u62C5\u4EFB\u7535\u89C6\u8DB3\u7403\u8BC4\u8BBA\u5458\uFF0C\u65B0\u5B63\u5C06\u5728\u89E3\u8BF4\u5E2D\u8BC4\u70B9\u98CE\u4E91\uFF01" }), "pundit";
  let role = Number(String(pick).replace("staff", "")) || 0, trait = role === 1 ? "network" : role === 3 ? "academy" : "oldguard";
  p.job = "staff", p.role = role, p.club = null, p.trait = trait, p.level = clamp(Math.round((curRating - 48) / 7) + (p.careerAptitude >= 8 ? 2 : 0), 2, 8), w.staffPool.includes(p.id) || w.staffPool.unshift(p.id), appendCareerPath(p, STAFF_TITLES[role]);
  let bio = role === 3 ? "\u6302\u9774\u540E\u6F5C\u5FC3\u653B\u8BFB\u8FD0\u52A8\u533B\u5B66\u4E0E\u5EB7\u590D\uFF0C\u8003\u53D6\u961F\u533B\u8D44\u683C\u5F00\u542F\u7B2C\u4E8C\u4EBA\u751F\uFF08\u6C34\u5E73 " + p.level + "\uFF09" : "\u6302\u9774\u540E\u8F6C\u578B\u51FA\u4EFB" + STAFF_TITLES[role] + "\uFF08\u6C34\u5E73 " + p.level + " \xB7 " + TRAIT_META[trait][0] + "\uFF09";
  return pushLife(p, s.season, s.day ?? -7, bio), eventLog(s, lastClubId ?? s.club, "\u8F6C\u578B", p.id, "\u6302\u9774\u8F6C\u578B" + STAFF_TITLES[role] + "\u8FDB\u5165\u5F85\u8058\u6C60"), pushBuzzSafe(s, { kind: "media", author: "\u8DB3\u575B\u98CE\u5411\u6807", tag: "\u540D\u5BBF\u52A8\u5411", uid: p.id, club: lastClubId, text: p.name + "\u6302\u9774\u4E0D\u79BB\u7EFF\u8335\uFF0C" + (role === 3 ? "\u8DE8\u754C\u8003\u8BC1\u6210\u4E3A\u961F\u533B" : "\u8F6C\u578B\u6210\u4E3A" + STAFF_TITLES[role]) + "\u8FDB\u5165\u8DB3\u575B\u5F85\u8058\u6C60\u3002" }), "staff";
}
function evolveJianghuCareers(s) {
  let w = s.world;
  if (!w) return 0;
  let myStaffIds = new Set((w.clubs[s.club]?.staff || []).map((m) => m.id));
  for (let p of Object.values(w.people))
    !p || p.human || !["staff", "pundit", "coach"].includes(p.job) || (p.careerAptitude ??= rollAptitude(p.id, w.seed), p.job === "staff" ? p.careerAptitude >= 7 && hash(p.id + "/grow/" + s.season) % 3 !== 0 && (p.level = clamp((p.level || 3) + 1, 1, 10), p.fame = (p.fame || 30) + 5, p.club != null && w.clubs[p.club]?.staff?.[p.role]?.id === p.id && (w.clubs[p.club].staff[p.role] = p)) : (p.job === "pundit" || p.job === "coach" && !w.contracts[p.id]) && p.careerAptitude >= 8 && (p.fame = (p.fame || 45) + 5), p.origin === "player" && (p.playerPeak || 75) <= 70 && !p.comebackNoted && (p.job === "staff" && p.level >= 8 || (p.fame || 0) >= 82 || p.job === "coach" && w.contracts[p.id]?.club != null) && (p.comebackNoted = !0, (p.honours ??= []).push({ season: s.season, code: "comeback", label: "\u8DE8\u754C\u540D\u5BB6", club: p.club ?? null }), p.fame = (p.fame || 50) + 10, pushLife(p, s.season, -6, "\u6614\u65E5\u8E22\u7403\u5E73\u5E73\u65E0\u5947\uFF0C\u8F6C\u884C\u540E\u5927\u653E\u5F02\u5F69\u9006\u88AD\u6210\u4E3A\u8DB3\u575B\u540D\u5BB6"), pushBuzzSafe(s, { kind: "media", author: "\u7EFF\u8335\u591C\u8BDD", tag: "\u8DE8\u754C\u4F20\u5947", uid: p.id, text: "\u3010\u9006\u88AD\u4F73\u8BDD\u3011\u5F53\u5E74\u8E22\u7403\u65F6\u5E76\u4E0D\u663E\u5C71\u9732\u6C34\u7684" + p.name + "\uFF0C\u8F6C\u884C\u6DF1\u8015\u65B0\u5C97\u4F4D\u540E\u5927\u653E\u5F02\u5F69\uFF0C\u5982\u4ECA\u5DF2\u6210\u5708\u5185\u516C\u8BA4\u7684\u91D1\u724C\u540D\u5BB6\uFF01" })));
  let switches = 0, rng = seeded(hash(w.seed + "/switch/" + s.season)), candidates = [
    ...(w.coachPool || []).filter((id2) => w.people[id2]?.job === "coach" && !w.contracts[id2] && !w.people[id2].human && years(s, w.people[id2]) < 60),
    ...(w.pundits || []).filter((id2) => w.pundits.length > 4 && w.people[id2]?.job === "pundit" && years(s, w.people[id2]) < 60),
    ...(w.staffPool || []).filter((id2) => w.people[id2]?.job === "staff" && w.people[id2].club == null && !myStaffIds.has(id2) && years(s, w.people[id2]) < 60 && ((w.people[id2].level || 3) >= 6 || (w.people[id2].careerAptitude || 4) >= 8))
  ];
  for (let i = candidates.length - 1; i > 0; i--) {
    let j = Math.floor(rng() * (i + 1));
    [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
  }
  for (let id2 of candidates) {
    if (switches >= 3) break;
    let p = w.people[id2];
    if (!p || p.human || myStaffIds.has(id2) || rng() > 0.38) continue;
    let from = p.job;
    if (w.pundits = w.pundits.filter((x) => x !== id2), w.coachPool = w.coachPool.filter((x) => x !== id2), w.staffPool = w.staffPool.filter((x) => x !== id2), from === "coach")
      if (rng() < 0.5 && w.pundits.length < 10)
        p.job = "pundit", p.punditStyle ??= "tactical", w.pundits.unshift(id2), appendCareerPath(p, "\u8BC4\u8BBA\u5458"), pushLife(p, s.season, -6, "\u518D\u6B21\u8DE8\u754C\u8F6C\u578B\uFF0C\u7531\u4E3B\u5E05\u6539\u4EFB\u7535\u89C6\u89E3\u8BF4\u8BC4\u8BBA\u5458"), pushBuzzSafe(s, { kind: "media", author: "\u4F53\u575B\u98CE\u5411\u6807", tag: "\u8DE8\u754C\u8F6C\u884C", uid: id2, text: p.name + "\u653E\u4E0B\u6559\u97AD\u8DE8\u754C\u7535\u89C6\u89E3\u8BF4\u5E2D\uFF0C\u4E0B\u5B63\u5C06\u5728\u6F14\u64AD\u5BA4\u70B9\u8BC4\u8BF8\u5F3A\uFF01" });
      else {
        let role = rng() < 0.5 ? 1 : 0;
        p.job = "staff", p.role = role, p.club = null, p.trait = role === 1 ? "network" : "oldguard", p.level = clamp(Math.round((p.fame || 50) / 11), 4, 9), w.staffPool.unshift(id2), appendCareerPath(p, STAFF_TITLES[role]), pushLife(p, s.season, -6, "\u518D\u6B21\u8DE8\u754C\u8F6C\u578B\uFF0C\u6539\u4EFB" + STAFF_TITLES[role] + "\uFF08\u6C34\u5E73 " + p.level + "\uFF09"), pushBuzzSafe(s, { kind: "media", author: "\u4F53\u575B\u98CE\u5411\u6807", tag: "\u8DE8\u754C\u8F6C\u884C", uid: id2, text: "\u8D4B\u95F2\u4E3B\u5E05" + p.name + "\u8F6C\u578B" + STAFF_TITLES[role] + "\u8FDB\u5165\u6C5F\u6E56\u5F85\u8058\u6C60\u3002" });
      }
    else if (from === "pundit")
      if (rng() < 0.55)
        p.job = "coach", p.profile = deriveCoachProfile(p, p.formerClubs?.[0] || 0), w.coachPool.push(id2), appendCareerPath(p, "\u4E3B\u5E05"), pushLife(p, s.season, -6, "\u544A\u522B\u89E3\u8BF4\u5E2D\u518D\u6B21\u8DE8\u754C\uFF0C\u8003\u8BC1\u8FDB\u5165\u5F85\u4E1A\u6559\u7EC3\u6C60\u7B49\u5F85\u51FA\u5C71"), pushBuzzSafe(s, { kind: "media", author: "\u4F53\u575B\u98CE\u5411\u6807", tag: "\u8DE8\u754C\u8F6C\u884C", uid: id2, text: "\u540D\u5634" + p.name + "\u5BA3\u5E03\u6682\u522B\u89E3\u8BF4\u5E2D\uFF0C\u51C6\u5907\u51FA\u5C71\u6267\u6559\u7403\u961F\uFF01" });
      else {
        let role = Math.floor(rng() * 3);
        p.job = "staff", p.role = role, p.club = null, p.trait = role === 1 ? "network" : "oldguard", p.level = clamp(Math.round((p.fame || 50) / 12), 4, 8), w.staffPool.unshift(id2), appendCareerPath(p, STAFF_TITLES[role]), pushLife(p, s.season, -6, "\u4ECE\u8BC4\u8BBA\u5458\u518D\u6B21\u8DE8\u754C\uFF0C\u8F6C\u4EFB" + STAFF_TITLES[role]), pushBuzzSafe(s, { kind: "media", author: "\u4F53\u575B\u98CE\u5411\u6807", tag: "\u8DE8\u754C\u8F6C\u884C", uid: id2, text: "\u8BC4\u8BBA\u5458" + p.name + "\u8F6C\u884C\u51FA\u4EFB" + STAFF_TITLES[role] + "\uFF0C\u8FDB\u5165\u5F85\u8058\u6C60\u3002" });
      }
    else {
      let roll = rng();
      if (roll < 0.45)
        p.job = "coach", p.profile = deriveCoachProfile(p, p.formerClubs?.[0] || 0), w.coachPool.push(id2), appendCareerPath(p, "\u4E3B\u5E05"), pushLife(p, s.season, -6, "\u7531" + STAFF_TITLES[p.role] + "\u8DE8\u754C\u8FDB\u4FEE\uFF0C\u8FDB\u5165\u5F85\u4E1A\u6559\u7EC3\u6C60"), pushBuzzSafe(s, { kind: "media", author: "\u4F53\u575B\u98CE\u5411\u6807", tag: "\u8DE8\u754C\u8F6C\u884C", uid: id2, text: p.name + "\u544A\u522B" + STAFF_TITLES[p.role] + "\u5C97\u4F4D\uFF0C\u8003\u53D6\u6559\u7EC3\u8D44\u683C\u5F85\u547D\u51FA\u5C71\uFF01" });
      else if (roll < 0.75 && w.pundits.length < 10)
        p.job = "pundit", p.punditStyle = "tactical", w.pundits.unshift(id2), appendCareerPath(p, "\u8BC4\u8BBA\u5458"), pushLife(p, s.season, -6, "\u7531" + STAFF_TITLES[p.role] + "\u8DE8\u754C\u52A0\u76DF\u7535\u89C6\u89E3\u8BF4\u5E2D"), pushBuzzSafe(s, { kind: "media", author: "\u4F53\u575B\u98CE\u5411\u6807", tag: "\u8DE8\u754C\u8F6C\u884C", uid: id2, text: p.name + "\u4ECE\u4FF1\u4E50\u90E8\u5E55\u540E\u8F6C\u6218\u89E3\u8BF4\u5E2D\uFF0C\u5206\u4EAB\u4E00\u7EBF\u5708\u5185\u89C6\u89D2\uFF01" });
      else {
        let nextRole = (p.role + 1 + Math.floor(rng() * 4)) % 5;
        p.role = nextRole, p.club = null, p.trait = nextRole === 1 ? "network" : nextRole === 3 ? "academy" : p.trait || "oldguard", w.staffPool.unshift(id2), appendCareerPath(p, STAFF_TITLES[nextRole]), pushLife(p, s.season, -6, "\u8DE8\u5C97\u4F4D\u6DF1\u9020\u8F6C\u578B\uFF0C\u6539\u4EFB" + STAFF_TITLES[nextRole]);
      }
    }
    p.careerSwitches = (p.careerSwitches || 0) + 1, switches++;
  }
  return switches;
}
function pruneJianghuFigures(s) {
  let w = s.world;
  if (!w) return;
  for (let p of Object.values(w.people))
    p?.job === "retired_pending" && transitionRetiringPlayer(s, p, null);
  let priority = (id2) => {
    let p = w.people[id2];
    if (!p) return -9999;
    let agePenalty = p.born && years(s, p) >= 65 ? 250 : 0;
    return Math.abs(rel5(s, id2, w.managerId)) * 120 + (s.life?.everCoached?.includes(id2) ? 100 : 0) + (p.impression || 0) * 2 + (p.careerSwitches || 0) * 25 + (p.fame || 30) - agePenalty;
  };
  if (w.pundits = [...new Set(w.pundits || [])].filter((id2) => w.people[id2]?.job === "pundit"), w.pundits.length > 10) {
    w.pundits.sort((a, b) => priority(b) - priority(a));
    for (let oid of w.pundits.slice(10)) {
      let op = w.people[oid];
      op && (op.job = "legend");
    }
    w.pundits = w.pundits.slice(0, 10);
  }
  if (w.coachPool = [...new Set(w.coachPool || [])].filter((id2) => w.people[id2]?.job === "coach" && !w.contracts[id2]), w.coachPool.length > 12) {
    w.coachPool.sort((a, b) => priority(b) - priority(a));
    for (let oid of w.coachPool.slice(12)) {
      let op = w.people[oid];
      op && (op.job = (op.fame || 0) >= 68 ? "legend" : "former");
    }
    w.coachPool = w.coachPool.slice(0, 12);
  }
  w.staffPool = [...new Set(w.staffPool || [])].filter((id2) => w.people[id2]?.job === "staff" && w.people[id2].club == null);
  let kept = /* @__PURE__ */ new Set();
  for (let r = 0; r < 5; r++) {
    let roleIds = w.staffPool.filter((id2) => w.people[id2].role === r).sort((a, b) => priority(b) - priority(a));
    for (let id2 of roleIds.slice(0, 2)) kept.add(id2);
  }
  let rest = w.staffPool.filter((id2) => !kept.has(id2)).sort((a, b) => priority(b) - priority(a));
  for (let id2 of rest)
    kept.size < 28 ? kept.add(id2) : w.people[id2] && (w.people[id2].job = (w.people[id2].fame || 0) >= 68 ? "legend" : "former");
  w.staffPool = [...kept];
  for (let r = 0; r < 5; r++)
    w.staffPool.filter((id2) => w.people[id2]?.role === r).length < 2 && ensureRoleCandidates(s, r, 2);
  let protectedIds = /* @__PURE__ */ new Set([...w.pundits, ...w.staffPool, ...w.coachPool, ...w.free || [], ...s.draft?.pool || [], ...s.draft?.entrants || []]);
  for (let t of w.clubs) {
    protectedIds.add(t.boss);
    for (let uid of t.shirts || []) protectedIds.add(uid);
    for (let yid of t.youth || []) protectedIds.add(yid);
    for (let m of t.staff || []) protectedIds.add(m.id);
    if (protectedIds.add("board" + t.id), protectedIds.add("fans" + t.id), t.clubTotals && Object.keys(t.clubTotals).length > 55) {
      let legIds = new Set((t.legends || []).map((x) => x.id)), keepRows = Object.entries(t.clubTotals).filter(([uid]) => t.shirts.includes(uid) || legIds.has(uid) || t.records?.topGoals?.uid === uid || t.records?.topApps?.uid === uid || t.records?.seasonGoals?.uid === uid || w.people[uid]).sort((a, b) => (t.shirts.includes(b[0]) ? 1e3 : 0) + b[1][0] - (t.shirts.includes(a[0]) ? 1e3 : 0) - a[1][0]).slice(0, 55);
      t.clubTotals = Object.fromEntries(keepRows);
    }
  }
  let legends = [];
  for (let [id2, p] of Object.entries(w.people))
    protectedIds.has(id2) || !p || (p.job === "legend" ? legends.push([id2, p]) : (p.job === "former" || p.job === "retired" || p.job === "retired_pending") && (p.life?.length && (w.alumni[id2] = { name: p.name, position: p.formerPos || p.primaryPos || "", portrait: p.portrait, life: p.life.slice(-8), retired: p.retired || s.season }), delete w.people[id2]));
  legends.sort((a, b) => priority(b[0]) - priority(a[0]));
  for (let [id2, p] of legends.slice(0, 28))
    delete p.skills, delete p.tendency, Array.isArray(p.life) && p.life.length > 14 && (p.life = p.life.slice(-14));
  for (let [id2, p] of legends.slice(28))
    p.life?.length && (w.alumni[id2] = { name: p.name, position: p.formerPos || p.primaryPos || "", portrait: p.portrait, life: p.life.slice(-8), retired: p.retired || s.season }), delete w.people[id2];
  for (let k of Object.keys(w.bonds)) {
    let [a, b] = k.split("/");
    (!w.people[a] || !w.people[b]) && delete w.bonds[k];
  }
  let alumKeys = Object.keys(w.alumni);
  if (alumKeys.length > 100) {
    alumKeys.sort((a, b) => (w.alumni[b]?.retired || 0) - (w.alumni[a]?.retired || 0));
    for (let k of alumKeys.slice(80)) delete w.alumni[k];
  }
}

// src/game/competition/people.js
var staffRoles = [["\u52A9\u6559", "\u63D0\u4F9B\u9002\u5408\u672C\u8F6E\u7684\u9996\u53D1\u5EFA\u8BAE\uFF0C\u6C34\u5E73\u8D8A\u9AD8\u8D8A\u80FD\u517C\u987E\u4F53\u80FD\u548C\u4F4D\u7F6E"], ["\u8F6C\u4F1A\u4E3B\u7BA1", "\u534F\u52A9\u6D3D\u8C08\u8F6C\u4F1A\u4E0E\u538B\u4EF7\uFF08\u4EBA\u8109\u5339\u914D\u53EF\u4EAB\u4E70\u4EBA\u6298\u4EF7\u6216\u5356\u4EBA\u62AC\u4EF7\uFF0C\u5168\u8054\u76DF\u540D\u5355\u9ED8\u8BA4\u516C\u5F00\uFF09"], ["\u57F9\u517B\u5E08", "\u63D0\u5347\u5168\u961F\u6BCF\u573A\u5B9E\u6218\u6210\u957F\u8FDB\u5EA6\u6DA8\u901F\uFF0C\u5E74\u8F7B\u7403\u5458\u4E0E\u91CD\u70B9\u57F9\u517B\u53D7\u76CA\u66F4\u660E\u663E"], ["\u961F\u533B", "\u75B2\u60EB\u7403\u5458\u66F4\u5BB9\u6613\u5728\u4F11\u6574\u4E8B\u4EF6\u4E2D\u6062\u590D\uFF0C\u5E76\u51CF\u7F13\u8001\u5C06\u8EAB\u4F53\u4E0B\u6ED1"], ["\u4F53\u80FD\u6559\u7EC3", "\u964D\u4F4E\u8FDE\u7EED\u4F5C\u6218\u540E\u51FA\u73B0\u989D\u5916\u75B2\u52B3\u7684\u98CE\u9669\uFF0C\u5E76\u534F\u52A9\u5EF6\u957F\u8001\u5C06\u5DC5\u5CF0"]];
function staffMember(s, c, i, level) {
  let id2 = "staff-" + c + "-" + i + "-" + s.season + "-" + (s.requests?.length || 0), h = hash(id2 + s.world.seed), names = new Set(Object.values(s.world.people).map((p2) => p2.name)), name;
  for (let n = 0; !name || names.has(name); n++) {
    let k = h + n;
    name = "\u5F90\u5415\u5434\u6BB7\u8C22\u90D1\u9648\u7AE5\u9A6C\u5218\u675C\u94B1\u6C88\u5468\u9F50\u9B4F\u97E9\u5B8B\u79E6\u59DC\u7F57\u51AF\u66F9\u5F6D"[k % 24] + ["\u7ACB", "\u96E8\u65B0", "\u97E6", "\u742A", "\u5EB7", "\u821F", "\u6BC5", "\u5929\u5B87", "\u96E8", "\u4E50", "\u598D", "\u5411\u5317", "\u5C0F\u677E", "\u6587\u535A", "\u5FD7\u8FDC", "\u6210\u8E4A"][Math.floor(k / 24) % 16] + (n >= 384 ? String(n) : "");
  }
  let p = { id: id2, name, level, role: i, job: "staff", club: c, origin: "pro", formerClubs: [], trait: i === 1 ? "network" : "academy", honours: [], fame: 26 + level * 5, life: [] };
  return s.world.people[id2] = p, p;
}
function setup(s, t) {
  let div = divOfClub(s, t.id), cfg = divPoolCfg(div), initLvlBase = div === 0 || div === 1 ? 2 : 1;
  t.staff.length || (t.staff = staffRoles.map((_, i) => staffMember(s, t.id, i, initLvlBase + hash(t.id + "s" + i + s.world.seed) % (div === 2 ? 2 : 3)))), s.season > 1 && ensureJianghuWorld(s), t.staff = t.staff.map((m, i) => {
    let current = s.world.people[m.id] || m;
    if (s.season === 1 || current.retained === s.season - 1 || random(s, "staff-turn/" + m.id)() > 0.17) return current;
    let { cand } = hireFromStaffPool(s, t.id, i);
    return eventLog(s, t.id, "\u804C\u5458", cand.id, staffRoles[i][0] + " " + current.name + " \u5408\u7EA6\u671F\u6EE1\u79BB\u4EFB\uFF0C\u7531" + cand.name + "\u63A5\u4EFB"), cand;
  }), t.fanHeat = clamp(Number.isInteger(t.fanHeat) ? t.fanHeat : INIT_HEAT[t.id] ?? cfg.heatTarget, 25, 100), t.boardFactor = clamp(Number.isInteger(t.boardFactor) ? t.boardFactor : 100, 80, 125), t.basePool = clubBasePoolFixed(t, div), s.season > 1 ? settleSeasonFiscalClose(s, t.id) : (t.opCash = 0, t.salesCash = 0, t.cash = 0, t.balance = 0, t.basePaid = 0, t.midPaid = 0), t.boardInjectCap = calcBoardInjectCap(t.fanHeat, t.boardFactor, div), t.boardInjectUsed = 0, t.listed = (Array.isArray(t.listed) ? t.listed : []).filter((id2) => t.shirts.includes(id2)).slice(0, 4), t.wageBill = clubWeeklyPayroll(s, t.id) * 18, t.spent = 0, t.sponsorEarned = 0, t.stylePoints = 0, t.seasonHonorsCount = 0, syncClubEconomyFields(s, t.id), s.season === 1 && !Number.isInteger(t.cohesion) ? t.cohesion = 58 : s.season > 1 ? t.cohesion = clamp(Math.round(52 + ((Number.isInteger(t.cohesion) ? t.cohesion : 58) - 52) * 0.55), 38, 74) : t.cohesion = clamp(t.cohesion, 0, 100);
}
function stay(s, p, c) {
  let t = club(s, c), a = s.world.contracts[p.id], tenure = s.season - a.since, close = friends(s, p.id, c).length, relation = bond(s, p.id, t.boss), appeal = (5 - t.target) * (p.aim - 2) * 0.022, unhappyPenalty = a.wageUnhappy ? -0.45 : 0;
  return { tenure, close, relation, chance: clamp(0.65 + 0.04 * Math.min(6, tenure) + 0.07 * close + 6e-3 * (relation - 50) + appeal + unhappyPenalty, 0.08, 0.98) };
}
function teamCare(s, c, ids) {
  for (let id2 of ids) {
    let p = s.world.people[id2];
    !p || p.debut || (p.debut = s.season, memory(s, id2, "\u9996\u6B21\u4EE3\u8868" + club(s, c).name + "\u51FA\u6218\u672C\u751F\u6DAF\u7684\u6B63\u5F0F\u6BD4\u8D5B"));
  }
}
function seasonEnd(s, rows, cupChamp = null, allRows = null) {
  let all = s.world.clubs, hasPyramid = all.length > 10 && Array.isArray(allRows) && allRows.length === 3, divTables = hasPyramid ? allRows : [rows], dismissed = /* @__PURE__ */ new Set(), placeMap = /* @__PURE__ */ new Map();
  for (let d = 0; d < divTables.length; d++) {
    let tb = divTables[d], cfg = divPoolCfg(d);
    for (let [i, r] of tb.entries()) {
      let c = r.club, t = all[c], place = i + 1;
      if (placeMap.set(c, place), t.id !== s.club && place >= t.target + 3 && random(s, "dismiss" + c)() <= 0.55) {
        let old = s.world.people[t.boss];
        retireDisplacedCoach(s, old.id, t.id);
        let nextCoach = pickNewHeadCoach(s, t.id, "dismiss" + c);
        dismissed.add(t.id), t.cohesion = Math.min(t.cohesion ?? 58, 46), delete t.lastFormation, delete t.lastStarters, s.world.changes.push({ season: s.season, c: t.id, prior: old.id, name: old.name, detail: t.name + " \u7531" + nextCoach.name + "\u63A5\u66FF" + old.name }), s.world.changes = s.world.changes.slice(-30), eventLog(s, t.id, "\u6362\u5E05", nextCoach.id, divLabel(d) + "\u7B2C " + place + " \u540D\uFF0C" + nextCoach.name + " \u63A5\u66FF " + old.name);
      }
      let met = place <= t.target, gap = t.target - place, nextFactor = met ? clamp(108 + Math.max(0, gap) * 3 + (cupChamp === c ? 5 : 0), 105, 122) : clamp(90 - Math.max(0, -gap - 1) * 3 + (cupChamp === c ? 8 : 0), 82, 96), heatBefore = Number.isInteger(t.fanHeat) ? t.fanHeat : cfg.heatTarget, cooling = -Math.round((heatBefore - cfg.heatTarget) * 0.22), promoBonus = hasPyramid && d > 0 && place <= 2 ? 5 : 0, relPen = hasPyramid && d < 2 && place >= 9 ? -6 : 0, heatDelta = Math.round((5.5 - place) * 1.4) + cooling + (r.gf >= 28 ? 2 : r.gf <= 14 ? -2 : 0) + (roster(s, c).some((p) => rating(p) >= (d === 0 ? 82 : d === 1 ? 73 : 65)) ? 1 : 0) + (cupChamp === c ? 3 : 0) + (t.sponsor === "glory" && (place <= 3 || cupChamp === c) ? 6 : 0) + promoBonus + relPen, heatAfter = clamp(heatBefore + heatDelta, 28, 98);
      t.fanHeat = heatAfter, t.boardFactor = nextFactor, t._tmpAssess = { div: d, place, target: t.target, met, heatBefore, heatAfter, heatDelta: heatAfter - heatBefore, nextFactor };
    }
  }
  let nextDivOf = new Map(all.map((t) => [t.id, divOfClub(s, t.id)]));
  if (hasPyramid) {
    let promotedTo0 = divTables[1].slice(0, 2).map((r) => r.club), relegatedTo1 = divTables[0].slice(8, 10).map((r) => r.club), promotedTo1 = divTables[2].slice(0, 2).map((r) => r.club), relegatedTo2 = divTables[1].slice(8, 10).map((r) => r.club);
    for (let c of promotedTo0) nextDivOf.set(c, 0);
    for (let c of relegatedTo1) nextDivOf.set(c, 1);
    for (let c of promotedTo1) nextDivOf.set(c, 1);
    for (let c of relegatedTo2) nextDivOf.set(c, 2);
    s.seasonMovements = { promotedTo0, relegatedTo1, promotedTo1, relegatedTo2 };
  } else
    s.seasonMovements = null;
  let mode = s.world.mode || "tiered", divs = hasPyramid ? [0, 1, 2] : [0];
  for (let d of divs) {
    let cfg = divPoolCfg(d), nextClubs = all.filter((t) => nextDivOf.get(t.id) === d), nextBaseMap = allocateDivisionBasePools(nextClubs, d, mode), weights = nextClubs.map((t) => {
      let a = t._tmpAssess, prevDiv = a?.div ?? d, effPlace = prevDiv > d ? 7 : prevDiv < d ? 3 : a?.place ?? 5, rankW = Math.round(165 - (effPlace - 1) * 12.5), heatW = Math.round((t.fanHeat ?? cfg.heatTarget) * 0.75), starCut = d === 0 ? 79 : d === 1 ? 71 : 63, stars = t.shirts.filter((id2) => s.world.people[id2] && rating(s.world.people[id2]) >= starCut).length, starW = Math.min(28, stars * 5), cupW = cupChamp === t.id ? 32 : 0, sponsorW = 0;
      t.sponsor === "steady" ? sponsorW = 10 : t.sponsor === "style" ? sponsorW = Math.min(30, (t.stylePoints || 0) * 3) : t.sponsor === "glory" && (sponsorW = (a?.place ?? 10) <= 3 || cupChamp === t.id ? 42 : -12);
      let honorsW = Math.min(18, (t.seasonHonorsCount || 0) * 5);
      return Math.max(20, rankW + heatW + starW + cupW + sponsorW + honorsW);
    }), allocs = allocateMidPool(weights, d);
    nextClubs.forEach((t, idx) => {
      let a = t._tmpAssess || { div: d, place: 5, target: 5, met: !0, heatBefore: 60, heatAfter: 60, heatDelta: 0, nextFactor: 100 }, oldCfg = divPoolCfg(a.div), midBefore = t.midPool || Math.round(oldCfg.mid / 10), midNext = allocs[idx], baseNext = nextBaseMap.get(t.id);
      t.nextMidPool = midNext;
      let nextInjectCap = calcBoardInjectCap(t.fanHeat, t.boardFactor, d), carrySales = Math.min(t.salesCash || 0, MAX_SALES_CARRY), excessSales = Math.max(0, (t.salesCash || 0) - MAX_SALES_CARRY), clearedOp = Math.max(0, t.opCash || 0);
      t.lastAssessment = {
        season: s.season,
        div: a.div,
        nextDiv: d,
        place: a.place,
        target: a.target,
        met: a.met,
        heatBefore: a.heatBefore,
        heatAfter: a.heatAfter,
        heatDelta: a.heatDelta,
        nextFactor: a.nextFactor,
        nextInjectCap,
        basePool: baseNext,
        midBefore,
        midNext,
        midShareBefore: Math.round(midBefore * 1e3 / oldCfg.mid) / 10,
        midShareNext: Math.round(midNext * 1e3 / cfg.mid) / 10,
        clearedOp,
        carrySales,
        excessSales,
        sponsorEarned: t.sponsorEarned || 0,
        endingCash: t.cash || 0
      }, delete t._tmpAssess;
    });
  }
  let self = s.club, myT = all[self], myDiv = myDivOf(s), myNextDiv = nextDivOf.get(self) ?? myDiv, myMovement = myNextDiv < myDiv ? "promoted" : myNextDiv > myDiv ? "relegated" : "stayed", myPlace = rows.findIndex((r) => r.club === self) + 1, wonLeague = rows[0].club === self, wonCup = cupChamp === self, as = myT.lastAssessment;
  if (myMovement === "promoted") {
    let promoTag = myNextDiv === 0 ? "\u51B2\u8D85\u6210\u529F" : "\u51B2\u7532\u6210\u529F";
    remember(s, "promote", divLabel(myDiv) + "\u7B2C " + myPlace + " \u540D\uFF0C\u7387" + myT.name + promoTag + "\u5347\u5165" + divLabel(myNextDiv)), (s.ceremonies ??= []).unshift({
      id: "promo-" + s.season,
      kind: "promotion",
      season: s.season,
      club: self,
      fromDiv: myDiv,
      toDiv: myNextDiv,
      place: myPlace,
      nextPool: (as.basePool || 0) + (as.midNext || 0),
      headline: myT.name + "\u4EE5" + divLabel(myDiv) + "\u7B2C " + myPlace + " \u540D\u76F4\u63A5\u5347\u5165" + divLabel(myNextDiv) + "\uFF01\u4E0B\u5B63\u56FA\u5B9A\u5546\u4E1A\u5927\u76D8\u8DC3\u5347\u81F3 " + (((as.basePool || 0) + (as.midNext || 0)) / 10).toFixed(0) + " \u4E07\uFF01"
    });
  } else myMovement === "relegated" && (s.ceremonies ??= []).unshift({
    id: "releg-" + s.season,
    kind: "relegation",
    season: s.season,
    club: self,
    fromDiv: myDiv,
    toDiv: myNextDiv,
    place: myPlace,
    nextPool: (as.basePool || 0) + (as.midNext || 0),
    headline: myT.name + "\u4F4D\u5217" + divLabel(myDiv) + "\u7B2C " + myPlace + " \u540D\uFF0C\u4E0B\u5B63\u5C06\u964D\u5165" + divLabel(myNextDiv) + "\u3002\u8463\u4E8B\u4F1A\u7EDD\u4E0D\u7092\u4F60\u9C7F\u9C7C\uFF0C\u4E0B\u5B63\u53EF\u7EE7\u7EED\u5367\u85AA\u5C1D\u80C6\u3001\u643A\u624B\u5FE0\u81E3\u91CD\u6574\u65D7\u9F13\u6740\u56DE\u6765\uFF01"
  });
  let makeOffer = (cid, reason) => ({
    club: cid,
    reason,
    div: nextDivOf.get(cid) ?? divOfClub(s, cid),
    rank: placeMap.get(cid) || 5,
    power: powerRank(s, cid),
    fanHeat: all[cid].fanHeat,
    budget: (all[cid].lastAssessment?.basePool || clubBasePoolFixed(all[cid], nextDivOf.get(cid))) + (all[cid].nextMidPool || all[cid].midPool || 12e3)
  }), midDiff = as.midNext - as.midBefore, moveBanner = myMovement === "promoted" ? "\u{1F389} \u606D\u559C\uFF01\u672C\u961F\u5DF2\u76F4\u63A5\u5347\u5165" + divLabel(myNextDiv) + "\uFF08\u4E0B\u5B63\u5546\u4E1A\u5927\u76D8\u8DC3\u5347\u81F3 " + ((as.basePool + as.midNext) / 10).toFixed(0) + " \u4E07\uFF09\uFF01" : myMovement === "relegated" ? "\u672C\u961F\u4E0D\u5E78\u964D\u5165" + divLabel(myNextDiv) + "\uFF08\u4E0B\u5B63\u5546\u4E1A\u5927\u76D8\u8C03\u6574\u4E3A " + ((as.basePool + as.midNext) / 10).toFixed(0) + " \u4E07\uFF09\uFF0C\u4F46\u8463\u4E8B\u4F1A\u7EE7\u7EED\u4FE1\u4EFB\u4F60\u5E26\u961F\u91CD\u6574\uFF08\u65B0\u8D5B\u5B63\u590F\u7A97\u5C06\u89E6\u53D1\u9AD8\u85AA\u6838\u5FC3\u53BB\u7559\u4E0E\u5FE0\u81E3\u964D\u85AA\u6289\u62E9\uFF09\u3002" : "", heatText = "\u7403\u5E02\u70ED\u5EA6 " + as.heatBefore + " \u2192 " + as.heatAfter + "\uFF08" + (as.heatDelta >= 0 ? "+" : "") + as.heatDelta + "\uFF09\uFF0C\u4E0B\u5B63" + divLabel(myNextDiv) + "\u4E2D\u95F4\u76D8\u4EFD\u989D " + as.midShareNext + "%\uFF08" + (as.midNext / 10).toFixed(0) + " \u4E07\uFF0C\u8F83\u672C\u5B63 " + (midDiff >= 0 ? "+" : "") + (midDiff / 10).toFixed(0) + " \u4E07\uFF09\uFF0C\u4E0B\u5B63\u56FA\u5B9A\u5927\u76D8\u5408\u8BA1 " + ((as.basePool + as.midNext) / 10).toFixed(0) + " \u4E07\uFF0C\u80A1\u4E1C\u5A01\u671B\u52A0\u62E8\u6C60 " + (as.nextInjectCap / 10).toFixed(0) + " \u4E07\u3002", closeNote = "\u8D22\u5E74\u7ED3\u8D26\uFF1A\u672C\u5B63\u65E5\u5E38\u672A\u7528\u4F59\u989D " + (as.clearedOp / 10).toFixed(1) + " \u4E07\u5C06\u4E0A\u7F34\u80A1\u4E1C\u6E05\u96F6\uFF08\u7EDD\u4E0D\u901A\u80C0\uFF09\uFF1B\u5356\u4EBA\u8F6C\u4F1A\u7559\u5B58 " + (as.carrySales / 10).toFixed(1) + " \u4E07\u5C06\u7ED3\u8F6C\u4E0B\u5B63\uFF08\u5168\u8054\u76DF\u7EDF\u4E00\u4E0A\u9650 2,500 \u4E07" + (as.excessSales > 0 ? "\uFF0C\u8D85\u989D " + (as.excessSales / 10).toFixed(1) + " \u4E07\u5F52\u80A1\u4E1C\u5206\u7EA2" : "") + "\uFF09\u3002";
  if (wonLeague || wonCup || myMovement === "promoted" || myPlace <= 3 || myT.target - myPlace >= 2 || s.best === self) {
    let targetDiv = myDiv > 0 ? myDiv - 1 : 0, offers = all.map((t) => t.id).filter((cid) => cid !== self && (nextDivOf.get(cid) === targetDiv || nextDivOf.get(cid) === myNextDiv)).slice().sort((a, b) => {
      let divA = nextDivOf.get(a) === targetDiv && myDiv > 0 ? 220 : 0, divB = nextDivOf.get(b) === targetDiv && myDiv > 0 ? 220 : 0, sa = divA + (dismissed.has(a) ? 180 : 0) + (s.strength[a] > s.strength[self] ? 130 : 0) + all[a].fanHeat;
      return divB + (dismissed.has(b) ? 180 : 0) + (s.strength[b] > s.strength[self] ? 130 : 0) + all[b].fanHeat - sa;
    }).slice(0, 2).map((cid) => {
      let oDiv = nextDivOf.get(cid) ?? 0, reason = oDiv < myDiv ? divLabel(oDiv) + "\u7403\u961F\u8DE8\u7EA7\u91CD\u91D1\u6316\u89D2\uFF0C\u8BDA\u9080\u4F60\u767B\u4E0A\u66F4\u9AD8\u821E\u53F0" : powerRank(s, cid) <= 3 ? divLabel(oDiv) + "\u4E89\u51A0\u5F3A\u961F\uFF0C\u8BDA\u9080\u4F60\u6267\u638C\u73ED\u5E95" : dismissed.has(cid) ? "\u521A\u521A\u6362\u5E05\uFF0C\u5E0C\u671B\u7531\u4F60\u5E26\u961F\u91CD\u6574\u65D7\u9F13" : "\u9AD8\u5EA6\u8BA4\u53EF\u4F60\u672C\u5B63\u5E26\u961F\u8868\u73B0\u4E0E\u53E3\u7891\uFF0C\u5F00\u51FA\u6B63\u5F0F\u4E3B\u5E05\u9080\u7EA6";
      return makeOffer(cid, reason);
    });
    s.offseason = {
      status: "offers",
      canStay: !0,
      place: myPlace,
      target: myT.target,
      div: myDiv,
      nextDiv: myNextDiv,
      movement: myMovement,
      heatBefore: as.heatBefore,
      heatAfter: as.heatAfter,
      heatDelta: as.heatDelta,
      nextFactor: as.nextFactor,
      nextInjectCap: as.nextInjectCap,
      met: as.met,
      midShareBefore: as.midShareBefore,
      midShareNext: as.midShareNext,
      midNext: as.midNext,
      carrySales: as.carrySales,
      clearedOp: as.clearedOp,
      summary: (moveBanner ? moveBanner + " " : "") + (as.met ? "\u8FBE\u6210\u8D5B\u5B63\u76EE\u6807\uFF0C" : "\u8868\u73B0\u4EAE\u773C\uFF0C") + heatText + closeNote + " \u4F60\u6536\u5230 " + offers.length + " \u4EFD\u5916\u961F\u9080\u7EA6\uFF0C\u53EF\u7EE7\u7EED\u7559\u5B88" + myT.name + "\uFF0C\u4EA6\u53EF\u81EA\u613F\u524D\u5F80\u65B0\u7403\u961F\u95EF\u6C5F\u6E56\u3002",
      offers
    }, note(s, "end", "\u8D22\u5E74\u7ECF\u8425\u7ED3\u7B97 \xB7 \u5347\u964D\u7EA7\u4E0E\u5927\u76D8\u91CD\u5206", divLabel(myDiv) + "\u7B2C " + myPlace + " \u540D\uFF08\u76EE\u6807\u524D " + myT.target + " \u540D\uFF09\u3002" + moveBanner + heatText + closeNote + " \u53E6\u6709 " + offers.map((o) => all[o.club].name).join("\u3001") + " \u53D1\u6765\u53EF\u9009\u9080\u7EA6\u3002");
  } else
    s.offseason = {
      status: "stay",
      canStay: !0,
      place: myPlace,
      target: myT.target,
      div: myDiv,
      nextDiv: myNextDiv,
      movement: myMovement,
      heatBefore: as.heatBefore,
      heatAfter: as.heatAfter,
      heatDelta: as.heatDelta,
      nextFactor: as.nextFactor,
      nextInjectCap: as.nextInjectCap,
      met: as.met,
      midShareBefore: as.midShareBefore,
      midShareNext: as.midShareNext,
      midNext: as.midNext,
      carrySales: as.carrySales,
      clearedOp: as.clearedOp,
      summary: (moveBanner ? moveBanner + " " : "") + (as.met ? "\u8FBE\u6210\u8D5B\u5B63\u76EE\u6807\uFF0C\u4E0B\u5B63\u80A1\u4E1C\u652F\u6301\u529B\u5EA6\u63D0\u5347\u3002" : "\u867D\u672A\u8FBE\u6807\uFF0C\u8463\u4E8B\u4F1A\u4E0D\u4F1A\u56E0\u6B64\u7092\u4F60\u9C7F\u9C7C\uFF0C\u4F46\u4E0B\u5B63\u80A1\u4E1C\u5A01\u671B\u52A0\u62E8\u989D\u5EA6\u5C06\u9002\u5EA6\u6536\u7D27\u3002") + heatText + closeNote,
      offers: []
    }, note(s, "end", "\u8D22\u5E74\u7ECF\u8425\u7ED3\u7B97 \xB7 \u5347\u964D\u7EA7\u4E0E\u5927\u76D8\u91CD\u5206", divLabel(myDiv) + "\u7B2C " + myPlace + " \u540D\uFF08\u76EE\u6807\u524D " + myT.target + " \u540D\uFF09\u3002" + moveBanner + heatText + closeNote);
}

// src/game/competition/folklore.js
var clamp3 = (x, lo, hi) => Math.max(lo, Math.min(hi, x)), clubName2 = (s, id2) => s?.world?.clubs?.[id2]?.name || ALL_CLUBS[id2] || "\u7403\u961F" + id2, pairKey = (a, b) => a < b ? `${a}-${b}` : `${b}-${a}`, CUSTOM_KIT_PRESETS = Object.freeze([
  { id: "royal_blue", label: "\u7687\u5BB6\u6DF1\u84DD", shirt: "#1749b8", trim: "#ffd85e", shorts: "#102f7a", socks: "#1749b8", ink: "#fff8db", crest: "#0f3387", gk: "#20cb89", away: { shirt: "#f5f6f8", trim: "#1749b8", shorts: "#102f7a", socks: "#f5f6f8", ink: "#122a5c", crest: "#1749b8" } },
  { id: "crimson_gold", label: "\u7EEF\u7EA2\u938F\u91D1", shirt: "#c9182b", trim: "#ffe184", shorts: "#1e161a", socks: "#c9182b", ink: "#fff5cc", crest: "#940d1d", gk: "#20cb89", away: { shirt: "#f7f5f0", trim: "#c9182b", shorts: "#21181c", socks: "#f7f5f0", ink: "#291216", crest: "#c9182b" } },
  { id: "emerald", label: "\u7FE1\u7FE0\u68EE\u6797", shirt: "#14804a", trim: "#e8fff0", shorts: "#0d472a", socks: "#14804a", ink: "#ffffff", crest: "#0d5e35", gk: "#ffb11a", away: { shirt: "#f3f7f4", trim: "#14804a", shorts: "#0f4d2e", socks: "#f3f7f4", ink: "#103622", crest: "#14804a" } },
  { id: "black_gold", label: "\u9ED1\u91D1\u738B\u671D", shirt: "#1a202c", trim: "#f2c14e", shorts: "#111620", socks: "#1a202c", ink: "#ffe38c", crest: "#293245", gk: "#27a4ff", away: { shirt: "#f6f3e8", trim: "#1a202c", shorts: "#1a202c", socks: "#f6f3e8", ink: "#171d29", crest: "#1a202c" } },
  { id: "sky_navy", label: "\u5929\u84DD\u6D77\u5CB8", shirt: "#2b9be0", trim: "#ffffff", shorts: "#133a6b", socks: "#2b9be0", ink: "#ffffff", crest: "#1b73b0", gk: "#ff9f1a", away: { shirt: "#14294a", trim: "#70cbff", shorts: "#0e1d36", socks: "#14294a", ink: "#ffffff", crest: "#2b9be0" } },
  { id: "sunset_orange", label: "\u70C8\u7130\u6A59\u9ED1", shirt: "#e65a17", trim: "#fff4df", shorts: "#1c1f26", socks: "#e65a17", ink: "#ffffff", crest: "#b84209", gk: "#20cb89", away: { shirt: "#f7f4ef", trim: "#e65a17", shorts: "#1e2129", socks: "#f7f4ef", ink: "#261a12", crest: "#e65a17" } },
  { id: "violet_silver", label: "\u7D2B\u91D1\u8D35\u65CF", shirt: "#682eb8", trim: "#f0e6ff", shorts: "#241447", socks: "#682eb8", ink: "#ffffff", crest: "#4a1d8a", gk: "#ffb11a", away: { shirt: "#f5f2fa", trim: "#682eb8", shorts: "#2a1852", socks: "#f5f2fa", ink: "#261347", crest: "#682eb8" } },
  { id: "ivory_navy", label: "\u7EAF\u767D\u6D77\u519B", shirt: "#f3f5f0", trim: "#15458a", shorts: "#13386e", socks: "#f3f5f0", ink: "#122d54", crest: "#15458a", gk: "#ff9f1a", away: { shirt: "#153b75", trim: "#f2f5fa", shorts: "#0e2852", socks: "#153b75", ink: "#ffffff", crest: "#1f52a1" } },
  { id: "claret_sky", label: "\u9152\u7EA2\u5929\u84DD", shirt: "#7d1935", trim: "#78c7f5", shorts: "#f4f7fb", socks: "#7d1935", ink: "#e8f7ff", crest: "#5c1026", gk: "#20cb89", away: { shirt: "#e8f5fc", trim: "#7d1935", shorts: "#7d1935", socks: "#e8f5fc", ink: "#471020", crest: "#7d1935" } },
  { id: "amber_ink", label: "\u7425\u73C0\u9EC4\u8702", shirt: "#ebb215", trim: "#181e2b", shorts: "#181e2b", socks: "#ebb215", ink: "#161c29", crest: "#b88809", gk: "#248eff", away: { shirt: "#1a2233", trim: "#f5c22b", shorts: "#141b29", socks: "#1a2233", ink: "#ffe07d", crest: "#ebb215" } },
  { id: "teal_mint", label: "\u9752\u78A7\u6D77\u6F6E", shirt: "#0e8780", trim: "#e6fffb", shorts: "#0c3b40", socks: "#0e8780", ink: "#ffffff", crest: "#08615c", gk: "#ffb11a", away: { shirt: "#f2f8f7", trim: "#0e8780", shorts: "#0f4147", socks: "#f2f8f7", ink: "#0d3136", crest: "#0e8780" } },
  { id: "rose_dark", label: "\u73AB\u7470\u6697\u7EA2", shirt: "#c7245c", trim: "#ffe6ef", shorts: "#241521", socks: "#c7245c", ink: "#ffffff", crest: "#941441", gk: "#20cb89", away: { shirt: "#f8f2f4", trim: "#c7245c", shorts: "#261724", socks: "#f8f2f4", ink: "#29121f", crest: "#c7245c" } }
]);
var REGIONAL_DERBIES = Object.freeze([
  // Div 0 internal
  { a: 0, b: 4, name: "\u6D77\u6E7E\u5FB7\u6BD4", region: "\u6EE8\u6D77\u53CC\u96C4" },
  { a: 4, b: 9, name: "\u897F\u6D77\u5FB7\u6BD4", region: "\u6D77\u5CB8\u90BB\u90A6" },
  { a: 1, b: 8, name: "\u6C5F\u4E1C\u5FB7\u6BD4", region: "\u6C5F\u5357\u53CC\u58C1" },
  // Div 1 internal
  { a: 10, b: 14, name: "\u5434\u8D8A\u5FB7\u6BD4", region: "\u957F\u4E09\u89D2\u5BBF\u7F18" },
  { a: 11, b: 18, name: "\u5317\u65B9\u5FB7\u6BD4", region: "\u4EAC\u6D25\u4E1C\u5317\u5FB7\u6BD4" },
  // Div 2 internal
  { a: 20, b: 28, name: "\u6D77\u5CB8\u5FB7\u6BD4", region: "\u6E14\u6E2F\u706F\u5854\u5BF9\u51B3" },
  { a: 21, b: 22, name: "\u8FD0\u6CB3\u5DE5\u4E1A\u5FB7\u6BD4", region: "\u8001\u5DE5\u4E1A\u533A\u5FB7\u6BD4" },
  // Cross-tier dormant regional derbies (wake up on promotion/relegation or FA Cup draw!)
  { a: 2, b: 12, name: "\u5DDD\u6E1D\u5FB7\u6BD4", region: "\u897F\u5357\u53CC\u57CE" },
  { a: 7, b: 19, name: "\u5CAD\u5357\u5FB7\u6BD4", region: "\u534E\u5357\u540C\u57DF" },
  { a: 3, b: 11, name: "\u5317\u6D25\u5FB7\u6BD4", region: "\u534E\u5317\u53CC\u96C4" },
  { a: 0, b: 28, name: "\u8001\u6E2F\u5FB7\u6BD4", region: "\u540C\u57CE\u6E2F\u533A" }
]), REGIONAL_MAP = new Map(REGIONAL_DERBIES.map((d) => [pairKey(d.a, d.b), d]));
function regionalDerbyBetween(a, b) {
  return REGIONAL_MAP.get(pairKey(a, b)) || null;
}
function ensureFolkloreState(s) {
  if (s && (s.rivalries ??= {}, s.farewell ??= [], s.achievements ??= {}, s.folkloreMeta ??= { derbyWins: 0, derbyStreak: 0, retiredShirtsCount: 0, torchPassedCount: 0, torchBreakCount: 0, cupUpsets: 0 }, s.world)) {
    s.world.usedNicknames ??= {};
    for (let t of s.world.clubs || [])
      t.retiredNumbers ??= {};
  }
}
function pushBuzz(s, tag, text, uid = null) {
  s.buzz ??= [], s.buzzSeq = (s.buzzSeq || 0) + 1, s.buzz.unshift({
    id: `bz-${s.season || 1}-${s.buzzSeq}`,
    day: s.day ?? 0,
    kind: "media",
    author: "\u8DB3\u575B\u6C5F\u6E56\u5FD7",
    uid,
    club: Number.isInteger(s.club) ? s.club : null,
    tag,
    text
  }), s.buzz.length > 24 && (s.buzz.length = 24);
}
function getOrCreateRivalry(s, a, b) {
  ensureFolkloreState(s);
  let lo = Math.min(a, b), hi = Math.max(a, b), k = `${lo}-${hi}`;
  return s.rivalries[k] ??= {
    a: lo,
    b: hi,
    stage: "none",
    // 'none' | 'grudge' | 'rival' | 'dormant'
    incidents: [],
    lastIncidentSeason: 0,
    formedSeason: 0,
    h2h: [0, 0, 0]
    // [loWins, draws, hiWins]
  }, s.rivalries[k];
}
function activeDynamicRivalsOf(s, clubId) {
  return Object.values(s.rivalries || {}).filter(
    (r) => (r.a === clubId || r.b === clubId) && r.stage === "rival" && !regionalDerbyBetween(r.a, r.b)
  );
}
function recordRivalryIncident(s, clubA, clubB, kind, reason, { major = !1 } = {}) {
  if (!s || clubA == null || clubB == null || clubA === clubB) return null;
  let r = getOrCreateRivalry(s, clubA, clubB), season = s.season || 1;
  if (r.incidents.some((x) => x.season === season && x.kind === kind) || (r.incidents.push({ season, kind, reason }), r.incidents.length > 8 && (r.incidents = r.incidents.slice(-8)), r.lastIncidentSeason = season, !!regionalDerbyBetween(clubA, clubB))) return r;
  let sameDiv = divOfClub(s, clubA) === divOfClub(s, clubB), recentSeasons = new Set(r.incidents.filter((x) => season - x.season <= 2).map((x) => x.season)), recentCount = r.incidents.filter((x) => season - x.season <= 2).length, prevStage = r.stage;
  if ((recentSeasons.size >= 2 || major && recentCount >= 2) && sameDiv) {
    for (let cid of [clubA, clubB]) {
      let actives = activeDynamicRivalsOf(s, cid).filter((x) => x !== r);
      if (actives.length >= 2) {
        actives.sort((x, y) => x.lastIncidentSeason - y.lastIncidentSeason || x.formedSeason - y.formedSeason);
        let demote = actives[0];
        if (demote.stage = "grudge", demote.a === s.club || demote.b === s.club) {
          let other = demote.a === s.club ? demote.b : demote.a;
          pushBuzz(s, "\u6C5F\u6E56\u683C\u5C40", `\u968F\u7740\u65B0\u4E89\u9738\u683C\u5C40\u6210\u578B\uFF0C${clubName2(s, s.club)}\u4E0E${clubName2(s, other)}\u7684\u65E7\u65F6\u4EE3\u5BBF\u654C\u6069\u6028\u9010\u6E10\u9000\u5C45\u5E55\u540E\u3002`);
        }
      }
    }
    if (r.stage = "rival", r.formedSeason || (r.formedSeason = season), prevStage !== "rival" && (clubA === s.club || clubB === s.club)) {
      let opp = clubA === s.club ? clubB : clubA;
      pushBuzz(s, "\u{1F525} \u65B0\u5BBF\u654C\u8BDE\u751F", `\u8FDE\u7EED\u6570\u6B21\u786C\u4ED7\u7ED3\u6028\uFF01\u5A92\u4F53\u6B63\u5F0F\u5C06 ${clubName2(s, s.club)} \u4E0E ${clubName2(s, opp)} \u5217\u4E3A\u672C\u65F6\u4EE3\u300C\u5F53\u4E16\u5BBF\u654C\u300D\uFF08\u6700\u65B0\u5BFC\u706B\u7D22\uFF1A${reason}\uFF09\u3002`), eventLog(s, s.club, "\u5BBF\u654C", null, `\u4E0E${clubName2(s, opp)}\u7ED3\u6210\u5F53\u4E16\u5BBF\u654C\uFF1A${reason}`);
    }
  } else if ((r.stage === "none" || r.stage === "dormant") && (r.stage = "grudge", clubA === s.club || clubB === s.club)) {
    let opp = clubA === s.club ? clubB : clubA;
    prevStage === "dormant" && pushBuzz(s, "\u65E7\u6068\u91CD\u71C3", `${clubName2(s, s.club)}\u4E0E${clubName2(s, opp)}\u518D\u5EA6\u7206\u53D1\u51B2\u7A81\uFF08${reason}\uFF09\uFF0C\u6C89\u7761\u7684\u65E7\u6028\u91CD\u65B0\u70B9\u71C3\uFF01`);
  }
  return r;
}
function getMatchRivalry(s, homeClub, awayClub) {
  if (!s || homeClub == null || awayClub == null || homeClub === awayClub) return null;
  ensureFolkloreState(s);
  let reg = regionalDerbyBetween(homeClub, awayClub), r = s.rivalries[pairKey(homeClub, awayClub)] || null, sameDiv = divOfClub(s, homeClub) === divOfClub(s, awayClub), h2hText = r && r.h2h[0] + r.h2h[1] + r.h2h[2] > 0 ? (() => {
    let myIsLo = homeClub === r.a, w = myIsLo ? r.h2h[0] : r.h2h[2], l = myIsLo ? r.h2h[2] : r.h2h[0];
    return `\u5386\u53F2\u4EA4\u950B ${w}\u80DC ${r.h2h[1]}\u5E73 ${l}\u8D1F`;
  })() : "", latestInc = r?.incidents?.at(-1);
  if (reg) {
    let crossReunion = !sameDiv;
    return {
      kind: "regional_derby",
      level: "derby",
      title: reg.name,
      badge: crossReunion ? `\u{1F525} ${reg.name}\xB7\u8DE8\u7EA7\u91CD\u9022` : `\u{1F525} ${reg.name}`,
      reason: crossReunion ? `${reg.region}\u8DE8\u7EA7\u72ED\u8DEF\u76F8\u9022\uFF01${latestInc ? `\u6700\u8FD1\u6069\u6028\uFF1A${latestInc.reason}` : "\u5730\u57DF\u6B7B\u654C\u4E45\u522B\u91CD\u9022\uFF0C\u706B\u836F\u5473\u62C9\u6EE1"}` : `${reg.region}\u4F20\u7EDF\u540C\u57CE/\u5730\u57DF\u6B7B\u654C${latestInc ? ` \xB7 ${latestInc.reason}` : ""}`,
      h2hText,
      crossTierReunion: crossReunion
    };
  }
  return !r || r.stage === "none" ? null : r.stage === "rival" ? {
    kind: "era_rival",
    level: "rival",
    title: "\u5F53\u4E16\u5BBF\u654C\u5BF9\u51B3",
    badge: "\u2694 \u5F53\u4E16\u5BBF\u654C",
    reason: latestInc ? `\u5BBF\u654C\u7F18\u7531\uFF1A${latestInc.reason}` : "\u8FD1\u5E74\u591A\u6B21\u5173\u952E\u6218\u9488\u950B\u76F8\u5BF9",
    h2hText,
    crossTierReunion: !sameDiv
  } : r.stage === "dormant" ? {
    kind: "reunion_grudge",
    level: "grudge",
    title: "\u65E7\u6028\u91CD\u9022",
    badge: "\u26A1 \u65E7\u6028\u91CD\u9022",
    reason: latestInc ? `\u6614\u65E5\u6069\u6028\uFF1A${latestInc.reason}` : "\u8DE8\u7EA7\u518D\u9047\u65E7\u654C",
    h2hText,
    crossTierReunion: !0
  } : r.stage === "grudge" && latestInc && s.season - latestInc.season <= 2 ? {
    kind: "grudge",
    level: "grudge",
    title: "\u590D\u4EC7\u4E4B\u6218",
    badge: "\u{1F4A2} \u6069\u6028\u590D\u4EC7\u6218",
    reason: `\u7ED3\u6028\u4E8B\u7531\uFF1A${latestInc.reason}`,
    h2hText,
    crossTierReunion: !1
  } : null;
}
function settleRivalryMatch(s, w, f, rowsBefore = null) {
  if (!s || !w || !f?.result || f.away === null) return;
  ensureFolkloreState(s);
  let { home: home2, away, result } = f, r = getOrCreateRivalry(s, home2, away), lo = Math.min(home2, away), homeWon = result.home > result.away || result.home === result.away && result.penaltyWinner === home2, awayWon = result.away > result.home || result.home === result.away && result.penaltyWinner === away;
  homeWon ? r.h2h[home2 === lo ? 0 : 2]++ : awayWon ? r.h2h[away === lo ? 0 : 2]++ : r.h2h[1]++;
  let preRiv = getMatchRivalry(s, home2, away), involvesPlayer = home2 === s.club || away === s.club;
  if (w.kind === "cup") {
    let finalR = cupFinalRound(s), winner2 = homeWon ? home2 : away, loser = winner2 === home2 ? away : home2;
    w.round === finalR ? recordRivalryIncident(s, home2, away, "cup_final", `\u7B2C${s.season}\u5B63\u8DB3\u534F\u676F\u51B3\u8D5B ${clubName2(s, winner2)} \u51FB\u8D25 ${clubName2(s, loser)} \u6367\u676F`, { major: !0 }) : (w.round >= finalR - 1 || involvesPlayer && divOfClub(s, winner2) > divOfClub(s, loser)) && recordRivalryIncident(s, home2, away, "cup_ko", `\u7B2C${s.season}\u5B63\u8DB3\u534F\u676F ${clubName2(s, winner2)} \u6DD8\u6C70 ${clubName2(s, loser)}`), involvesPlayer && winner2 === s.club && divOfClub(s, winner2) > divOfClub(s, loser) && (s.folkloreMeta.cupUpsets = (s.folkloreMeta.cupUpsets || 0) + 1);
  } else if (w.kind === "league" && w.round >= 16 && involvesPlayer) {
    let opp = home2 === s.club ? away : home2, myRank = rowsBefore ? rowsBefore.findIndex((x) => x.club === s.club) + 1 : 0, oppRank = rowsBefore ? rowsBefore.findIndex((x) => x.club === opp) + 1 : 0, margin = Math.abs(result.home - result.away);
    if (myRank > 0 && oppRank > 0 && myRank <= 3 && oppRank <= 3 && (homeWon || awayWon)) {
      let winner2 = homeWon ? home2 : away;
      recordRivalryIncident(s, home2, away, "title_duel", `\u7B2C${s.season}\u5B63\u6536\u5B98\u4E89\u51A0/\u51B2\u7EA7\u751F\u6B7B\u6218 ${clubName2(s, winner2)} \u529B\u514B\u5BF9\u624B`, { major: !0 });
    } else if (myRank >= 8 && oppRank >= 8 && (homeWon || awayWon)) {
      let winner2 = homeWon ? home2 : away;
      recordRivalryIncident(s, home2, away, "releg_duel", `\u7B2C${s.season}\u5B63\u4FDD\u7EA7\u751F\u6B7B\u6218 ${clubName2(s, winner2)} \u5C06\u5BF9\u624B\u63A8\u5411\u60AC\u5D16`);
    } else if (margin >= 4) {
      let winner2 = homeWon ? home2 : away;
      recordRivalryIncident(s, home2, away, "rout", `\u7B2C${s.season}\u5B63 ${clubName2(s, winner2)} ${Math.max(result.home, result.away)}\u2013${Math.min(result.home, result.away)} \u8840\u6D17\u5BF9\u624B`);
    }
  }
  if (involvesPlayer && (home2 === s.club && homeWon || away === s.club && awayWon) && (s.folkloreMeta.totalWins = (s.folkloreMeta.totalWins || 0) + 1), involvesPlayer && preRiv && (preRiv.level === "derby" || preRiv.level === "rival")) {
    let myWon = home2 === s.club && homeWon || away === s.club && awayWon, myLost = home2 === s.club && awayWon || away === s.club && homeWon, opp = home2 === s.club ? away : home2, myClub = s.world.clubs[s.club];
    myWon ? (myClub.fanHeat = clamp3((myClub.fanHeat ?? 60) + 4, 20, 100), s.manager && (s.manager.prestige = (s.manager.prestige || 30) + 2), s.folkloreMeta.derbyWins = (s.folkloreMeta.derbyWins || 0) + 1, s.folkloreMeta.derbyStreak = (s.folkloreMeta.derbyStreak || 0) + 1, pushBuzz(s, `${preRiv.badge} \u6377\u62A5`, `${clubName2(s, s.club)} \u5728${preRiv.title}\u4E2D ${result.home}\u2013${result.away} \u529B\u514B ${clubName2(s, opp)}\uFF0C\u5168\u57CE\u6CB8\u817E\uFF08\u7403\u8FF7\u70ED\u5EA6 +4\uFF0C\u5A01\u671B +0.2\uFF09\uFF01`)) : myLost ? (s.folkloreMeta.derbyStreak = 0, home2 === s.club && (myClub.fanHeat = clamp3((myClub.fanHeat ?? 60) - 3, 20, 100), pushBuzz(s, `${preRiv.badge} \u5931\u5229`, `${clubName2(s, s.club)} \u4E3B\u573A\u8F93\u6389${preRiv.title}\uFF08${result.home}\u2013${result.away} \u4E0D\u654C ${clubName2(s, opp)}\uFF09\uFF0C\u770B\u53F0\u5618\u58F0\u56DB\u8D77\uFF08\u7403\u8FF7\u70ED\u5EA6 \u22123\uFF09\u3002`))) : s.folkloreMeta.derbyStreak = 0;
  }
}
function evolveRivalriesOffseason(s) {
  ensureFolkloreState(s);
  let season = s.season || 1;
  for (let r of Object.values(s.rivalries)) {
    if (regionalDerbyBetween(r.a, r.b) || r.stage === "none") continue;
    let sameDiv = divOfClub(s, r.a) === divOfClub(s, r.b);
    if (season - (r.lastIncidentSeason || 0) >= 3) {
      let wasRival = r.stage === "rival" || r.stage === "dormant";
      if (r.stage = "none", wasRival && (r.a === s.club || r.b === s.club)) {
        let opp = r.a === s.club ? r.b : r.a;
        pushBuzz(s, "\u65F6\u8FC7\u5883\u8FC1", `\u591A\u5E74\u76F8\u5B89\u65E0\u4E8B\uFF0C\u4EBA\u8D70\u8336\u51C9\u2014\u2014${clubName2(s, s.club)}\u4E0E${clubName2(s, opp)}\u6614\u65E5\u7684\u5BBF\u654C\u6069\u6028\u5DF2\u968F\u98CE\u6563\u53BB\u3002`);
      }
      continue;
    }
    if (r.stage === "rival" && !sameDiv) {
      if (r.stage = "dormant", r.a === s.club || r.b === s.club) {
        let opp = r.a === s.club ? r.b : r.a;
        pushBuzz(s, "\u5BBF\u654C\u6682\u522B", `\u56E0\u5347\u964D\u7EA7\u5206\u5904\u4E0D\u540C\u8054\u8D5B\uFF0C${clubName2(s, s.club)}\u4E0E\u5BBF\u654C${clubName2(s, opp)}\u7684\u6069\u6028\u6682\u5165\u4F11\u7720\uFF0C\u9759\u5F85\u8DB3\u534F\u676F\u6216\u4ED6\u65E5\u91CD\u9022\u3002`);
      }
    } else if (r.stage === "dormant" && sameDiv && (r.stage = "rival", r.a === s.club || r.b === s.club)) {
      let opp = r.a === s.club ? r.b : r.a;
      pushBuzz(s, "\u{1F525} \u5BBF\u654C\u91CD\u9022", `\u9614\u522B\u91CD\u9022\u540C\u4E00\u8054\u8D5B\uFF01${clubName2(s, s.club)}\u4E0E${clubName2(s, opp)}\u7684\u5BBF\u654C\u4E4B\u6218\u65B0\u8D5B\u5B63\u518D\u5EA6\u6253\u54CD\uFF01`);
    }
  }
}
function careerClubTotals(s, clubId, uid) {
  let apps = 0, goals = 0, assists = 0, seasons = 0, cur = s.stats?.[uid]?.teams?.[clubId];
  cur && (apps += cur.games || 0, goals += cur.goals || 0, assists += cur.assists || 0, seasons++);
  for (let h of s.history || []) {
    let row = (h.stats || []).find((r) => r[0] === uid && r[1] === clubId);
    row && (apps += row[3] || 0, goals += row[4] || 0, assists += row[5] || 0, seasons++);
  }
  return { apps, goals, assists, seasons };
}
function isClubIcon(s, clubId, uid) {
  let p = s?.world?.people?.[uid];
  if (!p || p.job !== "player" || !retiring({ season: (s.season || 1) + 1 }, p) && !retiring(s, p)) return !1;
  let tot = careerClubTotals(s, clubId, uid), hasHonour = (p.honours || []).length > 0, rel = s.world?.managerId ? bond(s, uid, s.world.managerId) : 50;
  return tot.apps >= 25 || hasHonour || rel >= 75 && tot.seasons >= 2;
}
function planFarewellMatches(s, w) {
  if (!s || !w || w.kind !== "league" || w.round !== 15) return [];
  ensureFolkloreState(s);
  let t = s.world.clubs[s.club];
  if (!t) return [];
  let remHome = (s.weeks || []).filter((wk) => wk.kind === "league" && wk.round >= 16).flatMap((wk) => wk.games.filter((g) => g.home === s.club && !g.result).map((g) => ({ round: wk.round, id: g.id }))).sort((a, b) => b.round - a.round)[0];
  if (!remHome) return [];
  let planned = [];
  for (let uid of t.shirts) {
    if (!isClubIcon(s, s.club, uid) || s.farewell.some((x) => x.uid === uid)) continue;
    let p = s.world.people[uid], num = shirtOf2(s, s.club, uid) || 1, tot = careerClubTotals(s, s.club, uid), entry = {
      uid,
      num,
      name: p.name,
      fixtureId: remHome.id,
      round: remHome.round,
      honored: null,
      choiceDone: !1,
      apps: tot.apps,
      goals: tot.goals,
      assists: tot.assists
    };
    s.farewell.push(entry), planned.push(entry), note(
      s,
      `farewell-preview-${s.season}-${uid}`,
      `\u{1F490} \u529F\u52CB\u8C22\u5E55\u9884\u544A\uFF1A#${num} ${p.name}`,
      `\u8001\u5C06 ${p.name}\uFF08\u5DF2\u4E3A\u672C\u961F\u51FA\u6218 ${tot.apps} \u573A\u3001\u653B\u5165 ${tot.goals} \u7403\uFF09\u786E\u8BA4\u5C06\u5728\u672C\u5B63\u7ED3\u675F\u540E\u6302\u9774\u3002\u7B2C ${remHome.round} \u8F6E\u4E3B\u573A\u6536\u5B98\u6218\u5DF2\u5B9A\u4E3A\u4ED6\u7684\u300C\u529F\u52CB\u544A\u522B\u6218\u300D\uFF0C\u53EA\u8981\u5B89\u6392\u4ED6\u9996\u53D1\u6216\u66FF\u8865\u767B\u573A\uFF0C\u5168\u573A\u7403\u8FF7\u5C06\u5728\u8D5B\u540E\u4E3A\u4ED6\u4E3E\u884C\u76DB\u5927\u544A\u522B\u4EEA\u5F0F\uFF0C\u4F60\u4E5F\u5C06\u51B3\u5B9A\u662F\u5426\u6C38\u4E45\u5C01\u5B58\u4ED6\u7684 ${num} \u53F7\u7403\u8863\u6216\u4F20\u4E88\u961F\u5185\u65B0\u79C0\u3002`,
      null,
      { uid }
    );
  }
  return planned;
}
function getFarewellForFixture(s, f) {
  return !s || !f || !Array.isArray(s.farewell) ? [] : s.farewell.filter((x) => x.fixtureId === f.id && x.honored === null);
}
function settleFarewellMatch(s, w, f) {
  if (!s || !f?.result || !Array.isArray(s.farewell)) return;
  let targets2 = s.farewell.filter((x) => x.fixtureId === f.id && x.honored === null);
  if (!targets2.length) return;
  let lineupIds = new Set((f.lineups?.[s.club] || []).map((row) => row[0])), playedMap = f.result.appearances?.[s.club] || {}, t = s.world.clubs[s.club];
  for (let fw of targets2) {
    let p = s.world.people[fw.uid];
    if (!p) {
      fw.honored = !1, fw.choiceDone = !0;
      continue;
    }
    let tot = careerClubTotals(s, s.club, fw.uid);
    if (fw.apps = tot.apps, fw.goals = tot.goals, fw.assists = tot.assists, lineupIds.has(fw.uid) || playedMap[fw.uid])
      fw.honored = !0, t.fanHeat = clamp3((t.fanHeat ?? 60) + 4, 20, 100), s.manager && (s.manager.prestige = (s.manager.prestige || 30) + 2), pushBuzz(s, "\u{1F490} \u5168\u573A\u8D77\u7ACB\u9F13\u638C", `\u52A8\u4EBA\u4E00\u5E55\uFF01${clubName2(s, s.club)} \u529F\u52CB\u8001\u5C06 #${fw.num} ${p.name} \u5B8C\u6210\u4E3B\u573A\u544A\u522B\u6218\uFF08\u961F\u53F2 ${tot.apps} \u573A ${tot.goals} \u7403\uFF09\uFF0C\u5168\u573A\u7403\u8FF7\u9AD8\u547C\u4ED6\u7684\u540D\u5B57\u4E45\u4E45\u4E0D\u613F\u79BB\u53BB\uFF01`, fw.uid), s.ceremonies ??= [], s.ceremonies.unshift({
        id: `farewell-${s.season}-${fw.uid}`,
        kind: "farewell",
        season: s.season,
        club: s.club,
        uid: fw.uid,
        num: fw.num,
        name: p.name,
        pos: p.primaryPos,
        apps: tot.apps,
        goals: tot.goals,
        assists: tot.assists,
        nickname: p.nickname?.title || "",
        honoursCount: (p.honours || []).length
      });
    else {
      let wasInjOrBan = s.injuries?.[fw.uid]?.rounds > 0;
      fw.honored = !1, fw.choiceDone = !0, wasInjOrBan || (t.fanHeat = clamp3((t.fanHeat ?? 60) - 3, 20, 100), pushBuzz(s, "\u8206\u8BBA\u9057\u61BE", `\u7403\u8FF7\u550F\u5618\uFF1A${clubName2(s, s.club)} \u5728\u4E3B\u573A\u544A\u522B\u6218\u5168\u7A0B\u672A\u6D3E\u529F\u52CB\u8001\u5C06 #${fw.num} ${p.name} \u767B\u573A\uFF0C\u770B\u53F0\u54CD\u8D77\u4E0D\u6EE1\u58F0\uFF08\u7403\u8FF7\u70ED\u5EA6 \u22123\uFF09\u3002`, fw.uid));
    }
  }
}
var PLAYER_NICKNAME_POOL = Object.freeze({
  clutch: ["\u7EDD\u6740\u5148\u751F", "\u5927\u573A\u9762\u5148\u751F", "\u5FB7\u6BD4\u5C60\u592B", "\u51B3\u6218\u5E7D\u7075", "\u8865\u65F6\u523A\u5BA2", "\u51B7\u8840\u6740\u624B"],
  giant_killer: ["\u5DE8\u4EBA\u6740\u624B", "\u5C60\u9F99\u52C7\u58EB", "\u8349\u6839\u82F1\u96C4", "\u7206\u51B7\u9B54\u672F\u5E08"],
  season_king: ["\u91D1\u9774\u6B7B\u795E", "\u7981\u533A\u72D0\u72F8", "\u7981\u533A\u4E4B\u738B", "\u4E0A\u5E1D\u89C6\u89D2", "\u624B\u672F\u5200\u5927\u5E08", "\u8282\u62CD\u5668\u5B97\u5E08", "\u5723\u95E8\u795E", "\u53F9\u606F\u4E4B\u5899"],
  super_sub: ["\u8D85\u7EA7\u66FF\u8865", "\u6551\u706B\u5947\u5175", "\u94C1\u8840\u5F52\u6765", "\u677F\u51F3\u532A\u5F92"],
  one_club: ["\u4E00\u57CE\u4E4B\u9B42", "\u961F\u53F2\u4E30\u7891", "\u5FE0\u8BDA\u810A\u6881", "\u57CE\u5E02\u56FE\u817E", "\u4E0D\u673D\u65D7\u5E1C"],
  prodigy_star: ["\u5929\u9009\u4E4B\u5B50", "\u5C11\u5E74\u8001\u6210", "\u7EFF\u8335\u7687\u5E1D", "\u7981\u533A\u91CD\u70AE", "\u5236\u7A7A\u6838\u6B66", "\u94C1\u95F8\u7EDF\u5E05"],
  ironman: ["\u7EFF\u8335\u94C1\u4EBA", "\u6C38\u52A8\u673A", "\u4E0D\u5012\u94C1\u536B"]
}), MANAGER_NICKNAMES = Object.freeze([
  { id: "grassroots", title: "\u8349\u6839\u6559\u7236", check: (s) => (s.manager?.awards || []).some((a) => a.id === "promote") && divOfClub(s, s.club) === 0 && s.folkloreMeta?.startedDiv === 2, reason: "\u7387\u9886\u4E59\u7EA7\u8349\u6839\u4E00\u8DEF\u51B2\u4E0A\u8D85\u7EA7\u8054\u8D5B" },
  { id: "invincible", title: "\u4E0D\u8D25\u795E\u8BDD", check: (s) => (s.manager?.awards || []).some((a) => a.id === "unbeaten"), reason: "\u5355\u5B63\u8054\u8D5B 18 \u8F6E\u4E0D\u8D25\u593A\u51A0" },
  { id: "dynasty", title: "\u738B\u671D\u7F14\u9020\u8005", check: (s) => (s.manager?.journal || []).filter((j) => j.id === "champ").length >= 3, reason: "\u4E09\u593A\u8054\u8D5B\u51A0\u519B\u7F14\u9020\u738B\u671D" },
  { id: "cup_king", title: "\u676F\u8D5B\u4E4B\u738B", check: (s) => (s.manager?.journal || []).filter((j) => j.id === "cup").length >= 2, reason: "\u591A\u6B21\u95EE\u9F0E\u5168\u56FD\u8DB3\u534F\u676F" },
  { id: "city_totem", title: "\u4E00\u57CE\u56FE\u817E", check: (s) => (s.manager?.clubStreak || 0) >= 6, reason: "\u8FDE\u7EED 6 \u5B63\u575A\u5B88\u540C\u4E00\u5BB6\u4FF1\u4E50\u90E8" },
  { id: "comeback", title: "\u9006\u8F6C\u9B54\u672F\u5E08", check: (s) => (s.manager?.journal || []).filter((j) => j.id === "turnaround").length >= 2, reason: "\u591A\u6B21\u5728\u7EDD\u5883\u4E0B\u5B8C\u6210\u53F2\u8BD7\u7EA7\u9006\u8F6C" },
  { id: "derby_lord", title: "\u5FB7\u6BD4\u4E3B\u5BB0", check: (s) => (s.folkloreMeta?.derbyWins || 0) >= 5, reason: "\u5728\u5BBF\u654C\u5FB7\u6BD4\u6218\u4E2D\u5C61\u6218\u5C61\u80DC" },
  { id: "youth_guru", title: "\u9752\u8BAD\u6559\u7236", check: (s) => (s.folkloreMeta?.youthAwardsCount || 0) >= 3 || (s.folkloreMeta?.torchBreakCount || 0) >= 2, reason: "\u4EB2\u624B\u8C03\u6559\u51FA\u591A\u4F4D\u8000\u773C\u9752\u8BAD\u540D\u5C06" }
]);
function countClubNicknamedPlayers(s, clubId) {
  let t = s?.world?.clubs?.[clubId];
  return t ? t.shirts.filter((uid) => !!s.world.people[uid]?.nickname?.title).length : 0;
}
function tryGrantNickname(s, clubId, uid, category, reason) {
  ensureFolkloreState(s);
  let p = s.world?.people?.[uid];
  if (!p || p.job !== "player" || p.nickname?.title || countClubNicknamedPlayers(s, clubId) >= 2) return null;
  let pool = PLAYER_NICKNAME_POOL[category];
  if (!pool) return null;
  let used = s.world.usedNicknames, available = pool.find((title) => !used[title]);
  if (!available) return null;
  p.nickname = { title: available, reason, season: s.season, category }, used[available] = uid;
  let cName = clubName2(s, clubId);
  return (clubId === s.club || divOfClub(s, clubId) === divOfClub(s, s.club)) && pushBuzz(s, "\u{1F3F7}\uFE0F \u6C5F\u6E56\u5C01\u53F7", `\u8DB3\u575B\u65B0\u4F20\u5947\u8BDE\u751F\uFF01${cName} \u7684 ${p.name} \u51ED\u501F\u300C${reason}\u300D\uFF0C\u83B7\u5168\u7F51\u5C01\u53F7\u2014\u2014\u3010${available}\u3011\uFF01`, uid), eventLog(s, clubId, "\u6C5F\u6E56\u5C01\u53F7", uid, `\u83B7\u5C01\u300C${available}\u300D\uFF08${reason}\uFF09`), p.nickname;
}
function evaluateMatchNicknames(s, w, f, stakes = null, rivalry = null) {
  if (!s || !w || !f?.result || f.away === null) return;
  ensureFolkloreState(s);
  let { home: home2, away, result } = f, goals = f.report?.goals || result.report?.goals || [];
  if (!goals.length) return;
  let homeWon = result.home > result.away, awayWon = result.away > result.home, winnerClub = homeWon ? home2 : awayWon ? away : null;
  if (winnerClub == null) return;
  let loserClub = winnerClub === home2 ? away : home2;
  if (w.kind === "cup" && divOfClub(s, winnerClub) > 0 && divOfClub(s, loserClub) === 0) {
    let heroGoal = goals.find((g) => g[1] === winnerClub && g[2] && g[5] !== "own");
    heroGoal && tryGrantNickname(s, winnerClub, heroGoal[2], "giant_killer", `\u7B2C${s.season}\u5B63\u8DB3\u534F\u676F\u7834\u95E8\u7387${divLabel(divOfClub(s, winnerClub))}\u6DD8\u6C70\u8D85\u8054\u8C6A\u95E8${clubName2(s, loserClub)}`);
  }
  if (w.kind === "cup" && w.round >= cupFinalRound(s) - 1 || stakes?.kind === "title_clinch" || rivalry?.level === "derby" || rivalry?.level === "rival") {
    let winGoals = goals.filter((g) => g[1] === winnerClub && g[2] && g[5] !== "own"), byScorer = /* @__PURE__ */ new Map();
    for (let g of winGoals) byScorer.set(g[2], (byScorer.get(g[2]) || 0) + 1);
    let stageName = w.kind === "cup" ? "\u8DB3\u534F\u676F\u51B3\u6218" : rivalry ? rivalry.title : "\u4E89\u51A0\u751F\u6B7B\u6218";
    for (let [uid, cnt] of byScorer.entries())
      if (cnt >= 2) {
        tryGrantNickname(s, winnerClub, uid, "clutch", `\u7B2C${s.season}\u5B63${stageName}\u72EC\u4E2D${cnt}\u5143\u51FB\u8D25${clubName2(s, loserClub)}`);
        break;
      }
    let lastWinGoal = winGoals.at(-1), margin = Math.abs(result.home - result.away);
    lastWinGoal && margin === 1 && lastWinGoal[0] >= 72 && tryGrantNickname(s, winnerClub, lastWinGoal[2], "clutch", `\u7B2C${s.season}\u5B63${stageName}\u8BFB\u79D2\u7EDD\u6740${clubName2(s, loserClub)}`);
  }
  let subSet = new Set(f.report?.subScorers || []);
  if (winnerClub === s.club && Array.isArray(s.plan?.starters)) {
    let starterSet = new Set(s.plan.starters);
    for (let g of goals)
      g[1] === s.club && g[2] && g[5] !== "own" && !starterSet.has(g[2]) && subSet.add(g[2]);
  }
  if (subSet.size) {
    let subCounts = /* @__PURE__ */ new Map(), winGoals = goals.filter((g) => g[1] === winnerClub && g[2] && g[5] !== "own");
    for (let g of winGoals)
      subSet.has(g[2]) && subCounts.set(g[2], (subCounts.get(g[2]) || 0) + 1);
    for (let [uid, cnt] of subCounts.entries())
      cnt >= 2 && tryGrantNickname(s, winnerClub, uid, "super_sub", `\u7B2C${s.season}\u5B63\u66FF\u8865\u767B\u573A\u6885\u5F00\u4E8C\u5EA6\u9006\u8F6C\u6218\u5C40\u51FB\u8D25${clubName2(s, loserClub)}`);
    let lastWinGoal = winGoals.at(-1);
    lastWinGoal && subSet.has(lastWinGoal[2]) && Math.abs(result.home - result.away) === 1 && lastWinGoal[0] >= 72 && tryGrantNickname(s, winnerClub, lastWinGoal[2], "super_sub", `\u7B2C${s.season}\u5B63\u66FF\u8865\u5947\u5175\u8BFB\u79D2\u7EDD\u6740${clubName2(s, loserClub)}`);
  }
}
function evaluateSeasonNicknames(s, rows, cupChamp, allRows = null) {
  ensureFolkloreState(s);
  let w = s.world;
  for (let a of s.seasonAwards || []) {
    if (!a.uid || a.club == null) continue;
    let st = s.stats?.[a.uid];
    if (a.id === "golden_boot" && (st?.goals || 0) >= 13)
      tryGrantNickname(s, a.club, a.uid, "season_king", `\u7B2C${s.season}\u5B63\u8F70\u5165${st.goals}\u7403\u52A0\u5195\u8054\u8D5B\u91D1\u9774`);
    else if (a.id === "assist_king" && (st?.assists || 0) >= 8)
      tryGrantNickname(s, a.club, a.uid, "season_king", `\u7B2C${s.season}\u5B63\u9001\u51FA${st.assists}\u6B21\u52A9\u653B\u8363\u81BA\u52A9\u653B\u738B`);
    else if (a.id === "golden_glove")
      tryGrantNickname(s, a.club, a.uid, "season_king", `\u7B2C${s.season}\u5B63\u8363\u81BA\u8054\u8D5B\u91D1\u624B\u5957`);
    else if (a.id === "mvp")
      tryGrantNickname(s, a.club, a.uid, "season_king", `\u7B2C${s.season}\u5B63\u5F53\u9009\u8054\u8D5B\u5E74\u5EA6 MVP`);
    else if (a.id === "best_young") {
      a.club === s.club && (s.folkloreMeta.youthAwardsCount = (s.folkloreMeta.youthAwardsCount || 0) + 1);
      let p = w.people[a.uid];
      p && age(p, s.season) <= 20 && ((st?.goals || 0) >= 6 || rating(p) >= 79) && tryGrantNickname(s, a.club, a.uid, "prodigy_star", `\u5E74\u4EC5${age(p, s.season)}\u5C81\u65A9\u83B7\u7B2C${s.season}\u5B63\u6700\u4F73\u65B0\u79C0`);
    }
  }
  for (let t of w.clubs || [])
    if (!(countClubNicknamedPlayers(s, t.id) >= 2))
      for (let uid of t.shirts) {
        let p = w.people[uid];
        if (!p || p.nickname?.title) continue;
        if (countClubNicknamedPlayers(s, t.id) >= 2) break;
        let tot = careerClubTotals(s, t.id, uid);
        if (tot.seasons >= 5 && tot.apps >= 80) {
          tryGrantNickname(s, t.id, uid, "one_club", `\u575A\u5B88${clubName2(s, t.id)}${tot.seasons}\u5B63\u3001\u51FA\u6218${tot.apps}\u573A`);
          continue;
        }
        if (rating(p) >= 86 && playerAceSkill(p)) {
          let aceName = aceSkillMeta(playerAceSkill(p))?.name || "\u738B\u724C\u7EDD\u6D3B";
          tryGrantNickname(s, t.id, uid, "prodigy_star", `\u7EFC\u5408\u8BC4\u5206\u767B\u9876${rating(p)}\u5E76\u7EC3\u5C31\u300C${aceName}\u300D`);
          continue;
        }
        let curG = s.stats?.[uid]?.games || 0, prevRow = (s.history || []).at(-1)?.stats?.find((r) => r[0] === uid), prevG = prevRow ? prevRow[3] : 0;
        curG >= 18 && prevG >= 18 && s.cards?.[t.id]?.[uid] !== "red" && tryGrantNickname(s, t.id, uid, "ironman", `\u8FDE\u7EED\u4E24\u5B63\u51FA\u52E4${prevG + curG}\u573A\u96F6\u7EA2\u724C\u7684\u94C1\u8840\u786C\u6C49`);
      }
  evaluateManagerNickname(s);
}
function evaluateManagerNickname(s) {
  if (!s?.manager) return null;
  if (ensureFolkloreState(s), s.manager.nickname?.title) return s.manager.nickname;
  for (let spec of MANAGER_NICKNAMES)
    if (spec.check(s))
      return s.manager.nickname = { id: spec.id, title: spec.title, reason: spec.reason, season: s.season }, pushBuzz(s, "\u{1F451} \u4E3B\u5E05\u5C01\u795E", `\u6C5F\u6E56\u4F20\u9882\uFF01\u4E3B\u6559\u7EC3 ${s.world.people[s.world.managerId]?.name || ""} \u51ED\u501F\u300C${spec.reason}\u300D\uFF0C\u83B7\u5C01\u6C5F\u6E56\u5C0A\u53F7\u2014\u2014\u3010${spec.title}\u3011\uFF01`), s.manager.nickname;
  return null;
}
var ACHIEVEMENTS = Object.freeze([
  // Bronze (5)
  { id: "first_win", tier: "bronze", name: "\u9996\u6218\u544A\u6377", desc: "\u6267\u6559\u8D62\u5F97\u751F\u6DAF\u9996\u573A\u6B63\u5F0F\u6BD4\u8D5B\u80DC\u5229" },
  { id: "first_transfer", tier: "bronze", name: "\u7CBE\u660E\u4E70\u624B", desc: "\u901A\u8FC7\u8F6C\u4F1A\u5E02\u573A\u6210\u529F\u7B7E\u4E0B\u4E00\u540D\u65B0\u63F4" },
  { id: "first_breakthrough", tier: "bronze", name: "\u7834\u8327\u6210\u8776", desc: "\u57F9\u517B\u961F\u5185\u7403\u5458\u5B8C\u6210\u5B9E\u6218\u6EE1 100% \u7A81\u7834" },
  { id: "first_derby_win", tier: "bronze", name: "\u5FB7\u6BD4\u626C\u5A01", desc: "\u8D62\u4E0B\u4E00\u573A\u5730\u57DF\u5FB7\u6BD4\u6216\u5F53\u4E16\u5BBF\u654C\u5927\u6218" },
  { id: "first_nickname", tier: "bronze", name: "\u540D\u53F7\u54CD\u4EAE", desc: "\u9EBE\u4E0B\u8BDE\u751F\u9996\u4F4D\u62E5\u6709\u6C5F\u6E56\u5916\u53F7\u7684\u7403\u5458" },
  // Silver (5)
  { id: "promote_up", tier: "silver", name: "\u51B2\u7EA7\u6210\u529F", desc: "\u7387\u961F\u4EE5\u5347\u7EA7\u533A\u6210\u7EE9\u5347\u5165\u66F4\u9AD8\u7EA7\u522B\u8054\u8D5B" },
  { id: "cup_giant_kill", tier: "silver", name: "\u4EE5\u4E0B\u514B\u4E0A", desc: "\u8DB3\u534F\u676F\u7387\u4F4E\u7EA7\u522B\u7403\u961F\u6DD8\u6C70\u9AD8\u7EA7\u522B\u5F3A\u654C" },
  { id: "retire_jersey", tier: "silver", name: "\u4F20\u5947\u6C38\u5B58", desc: "\u4E3A\u529F\u52CB\u8001\u5C06\u6C38\u4E45\u5C01\u5B58\u4E00\u4EF6\u7403\u8863\u53F7\u7801" },
  { id: "pass_torch", tier: "silver", name: "\u85AA\u706B\u76F8\u4F20", desc: "\u5C06\u529F\u52CB\u7403\u8863\u8863\u94B5\u4F20\u627F\u7ED9 \u226421 \u5C81\u65B0\u79C0" },
  { id: "loyal_3", tier: "silver", name: "\u575A\u5B88\u4E00\u57CE", desc: "\u8FDE\u7EED\u6267\u6559\u540C\u4E00\u5BB6\u4FF1\u4E50\u90E8\u6EE1 3 \u4E2A\u8D5B\u5B63" },
  // Gold (5)
  { id: "league_champ", tier: "gold", name: "\u8054\u8D5B\u95EE\u9F0E", desc: "\u7387\u961F\u593A\u5F97\u6240\u5728\u7EA7\u522B\u8054\u8D5B\u51A0\u519B" },
  { id: "cup_champ", tier: "gold", name: "\u8DB3\u534F\u676F\u6367\u676F", desc: "\u7387\u961F\u95EE\u9F0E\u5168\u56FD\u8DB3\u534F\u676F\u51A0\u519B" },
  { id: "super_champ", tier: "gold", name: "\u8D85\u8054\u9738\u4E3B", desc: "\u7387\u961F\u593A\u5F97\u6700\u9AD8\u7EA7\u522B\u8D85\u7EA7\u8054\u8D5B\u51A0\u519B" },
  { id: "derby_streak_3", tier: "gold", name: "\u5FB7\u6BD4\u514B\u661F", desc: "\u5BBF\u654C\u5FB7\u6BD4\u6218\u65A9\u83B7 3 \u8FDE\u80DC" },
  { id: "torch_break", tier: "gold", name: "\u8863\u94B5\u5927\u6210", desc: "\u8863\u94B5\u4F20\u4EBA\u5151\u73B0\u795D\u798F\u5B8C\u6210\u5B9E\u6218\u7A81\u7834" },
  // Legend (5)
  { id: "double_crown", tier: "legend", name: "\u53CC\u51A0\u738B", desc: "\u540C\u4E00\u8D5B\u5B63\u5305\u63FD\u8054\u8D5B\u4E0E\u5168\u56FD\u8DB3\u534F\u676F\u51A0\u519B" },
  { id: "invincible_season", tier: "legend", name: "\u4E0D\u8D25\u91D1\u8EAB", desc: "\u5355\u5B63 18 \u8F6E\u8054\u8D5B\u4FDD\u6301\u4E0D\u8D25\u593A\u51A0" },
  { id: "grassroots_to_top", tier: "legend", name: "\u8349\u6839\u767B\u9876", desc: "\u4ECE\u4E59\u7EA7\u8054\u8D5B\u4E00\u8DEF\u51B2\u4E0A\u8D85\u7EA7\u8054\u8D5B" },
  { id: "dynasty_3", tier: "legend", name: "\u4E09\u51A0\u738B\u671D", desc: "\u6267\u6559\u751F\u6DAF\u7D2F\u8BA1\u593A\u5F97 3 \u5EA7\u8054\u8D5B\u51A0\u519B" },
  { id: "manager_legend", tier: "legend", name: "\u6C5F\u6E56\u5C01\u5723", desc: "\u4E3B\u6559\u7EC3\u4EB2\u81EA\u89E3\u9501\u4E13\u5C5E\u6C5F\u6E56\u5C0A\u53F7" }
]);
function unlockAchievement(s, id2, detail = "") {
  return ensureFolkloreState(s), s.achievements[id2] || !ACHIEVEMENTS.some((a) => a.id === id2) ? !1 : (s.achievements[id2] = { season: s.season || 1, detail }, !0);
}
function syncAchievements(s) {
  if (!s) return;
  ensureFolkloreState(s);
  let c = s.manager || {}, t = s.world?.clubs?.[s.club], j = c.journal || [], aIds = new Set((c.awards || []).map((x) => x.id)), hasWin = (s.weeks || []).some((wk) => wk.games.some((g) => g.result && (g.home === s.club && (g.result.home > g.result.away || g.result.home === g.result.away && g.result.penaltyWinner === s.club) || g.away === s.club && (g.result.away > g.result.home || g.result.home === g.result.away && g.result.penaltyWinner === s.club)))), histWin = (s.history || []).some((h) => h.table?.[h.rank - 1]?.w > 0);
  (hasWin || histWin || (s.folkloreMeta.totalWins || 0) >= 1) && unlockAchievement(s, "first_win", `\u7B2C ${s.season} \u5B63`), (s.requests || []).some((r) => /引进|签约|免签/.test(r.title || "")) && unlockAchievement(s, "first_transfer"), t?.shirts?.some((uid) => (s.world.people[uid]?.breakYear || 0) > 0) && unlockAchievement(s, "first_breakthrough"), (s.folkloreMeta.derbyWins || 0) >= 1 && unlockAchievement(s, "first_derby_win"), countClubNicknamedPlayers(s, s.club) >= 1 && unlockAchievement(s, "first_nickname"), aIds.has("promote") && unlockAchievement(s, "promote_up"), (s.folkloreMeta.cupUpsets || 0) >= 1 && unlockAchievement(s, "cup_giant_kill"), ((s.folkloreMeta.retiredShirtsCount || 0) >= 1 || Object.keys(t?.retiredNumbers || {}).length >= 1) && unlockAchievement(s, "retire_jersey"), (s.folkloreMeta.torchPassedCount || 0) >= 1 && unlockAchievement(s, "pass_torch"), ((c.clubStreak || 0) >= 3 || aIds.has("loyalty")) && unlockAchievement(s, "loyal_3"), aIds.has("champ") && unlockAchievement(s, "league_champ"), aIds.has("cup") && unlockAchievement(s, "cup_champ"), j.some((x) => x.id === "champ" && /超级联赛/.test(x.detail || "")) && unlockAchievement(s, "super_champ"), (s.folkloreMeta.derbyStreak || 0) >= 3 && unlockAchievement(s, "derby_streak_3"), (s.folkloreMeta.torchBreakCount || 0) >= 1 && unlockAchievement(s, "torch_break"), aIds.has("double") && unlockAchievement(s, "double_crown"), aIds.has("unbeaten") && unlockAchievement(s, "invincible_season"), s.folkloreMeta.startedDiv === 2 && divOfClub(s, s.club) === 0 && unlockAchievement(s, "grassroots_to_top"), j.filter((x) => x.id === "champ").length >= 3 && unlockAchievement(s, "dynasty_3"), c.nickname?.title && unlockAchievement(s, "manager_legend", `\u300C${c.nickname.title}\u300D`);
}

// src/game/competition/stakes.js
function computeStandings(s, excludeFixtureId = null) {
  let cids = clubsInDiv(s, myDivOf(s)), map = new Map(cids.map((id2) => [id2, { club: id2, played: 0, gf: 0, ga: 0, pts: 0 }]));
  for (let wk of s?.weeks || [])
    if (wk.kind === "league")
      for (let g of wk.games || []) {
        if (!g.result || g.away === null || g.id === excludeFixtureId) continue;
        let h = map.get(g.home), a = map.get(g.away);
        !h || !a || (h.played++, a.played++, h.gf += g.result.home, h.ga += g.result.away, a.gf += g.result.away, a.ga += g.result.home, g.result.home > g.result.away ? h.pts += 3 : g.result.home < g.result.away ? a.pts += 3 : (h.pts += 1, a.pts += 1));
      }
  let rows = [...map.values()];
  return rows.sort((x, y) => y.pts - x.pts || y.gf - y.ga - (x.gf - x.ga) || y.gf - x.gf || x.club - y.club), rows;
}
function detectMatchStakes(s, w, f, { excludeFixtureId = null } = {}) {
  if (!s || !w || !f || f.away === null) return null;
  let self = s.club;
  if (f.home !== self && f.away !== self) return null;
  let oppClub = f.home === self ? f.away : f.home, oppName = s.world?.clubs?.[oppClub]?.name || "\u5BF9\u624B", myDiv = divOfClub(s, self), oppDiv = divOfClub(s, oppClub), finalR = cupFinalRound(s), riv = getMatchRivalry(s, f.home, f.away), farewells = getFarewellForFixture(s, f);
  if (farewells.length) {
    let names = farewells.map((x) => `#${x.num} ${x.name}`).join("\u3001");
    return {
      kind: "farewell",
      tier: "gold",
      badge: "\u{1F490} \u529F\u52CB\u544A\u522B\u6218",
      title: `\u529F\u52CB\u8001\u5C06\u4E3B\u573A\u544A\u522B\u6218 \xB7 ${names}`,
      subtitle: `\u672C\u573A\u4E3A ${names} \u4E3B\u573A\u8C22\u5E55\u4E4B\u6218 \xB7 \u767B\u573A\u51FA\u6218\u5373\u53EF\u5728\u8D5B\u540E\u4E3E\u884C\u9ED1\u91D1\u544A\u522B\u4EEA\u5F0F\u5E76\u51B3\u5B9A\u7403\u8863\u5F52\u5C5E`,
      trophyPossible: !1,
      rivalry: riv
    };
  }
  if (w.kind === "cup") {
    if (w.round === finalR)
      return {
        kind: "cup_final",
        tier: "gold",
        badge: riv ? `\u{1F3C6} \u8DB3\u534F\u676F\u51B3\u8D5B \xB7 ${riv.title}` : "\u{1F3C6} \u8DB3\u534F\u676F\u51B3\u8D5B",
        title: "\u8DB3\u534F\u676F\u51B3\u8D5B",
        subtitle: "\u4E00\u573A\u5B9A\u80DC\u8D1F \xB7 \u80DC\u8005\u76F4\u63A5\u6367\u8D77\u5168\u56FD\u8DB3\u534F\u676F\u51A0\u519B\u5956\u676F\uFF08\u5E73\u5C40\u76F4\u63A5\u70B9\u7403\uFF09",
        trophyPossible: !0,
        rivalry: riv
      };
    if (w.round === finalR - 1)
      return {
        kind: "cup_semi",
        tier: "flame",
        badge: "\u2694 \u8DB3\u534F\u676F\u534A\u51B3\u8D5B",
        title: "\u8DB3\u534F\u676F\u534A\u51B3\u8D5B",
        subtitle: "\u5355\u573A\u6DD8\u6C70\u751F\u6B7B\u6218 \xB7 \u80DC\u8005\u664B\u7EA7\u51B3\u8D5B\uFF08\u5E73\u5C40\u76F4\u63A5\u70B9\u7403\uFF09",
        trophyPossible: !1
      };
    if (myDiv > oppDiv)
      return {
        kind: "cup_upset",
        tier: "flame",
        badge: "\u26A1 \u4EE5\u4E0B\u514B\u4E0A",
        title: "\u8DB3\u534F\u676F\u8DE8\u7EA7\u6311\u6218",
        subtitle: `${divLabel(myDiv)}\u7403\u961F\u6B63\u9762\u6311\u6218${divLabel(oppDiv)}\u5F3A\u654C${oppName}\uFF08\u5355\u573A\u6DD8\u6C70\uFF0C\u5E73\u5C40\u70B9\u7403\uFF09`,
        trophyPossible: !1
      };
  }
  if (w.kind === "league") {
    let rows = computeStandings(s, excludeFixtureId), myIdx = rows.findIndex((r) => r.club === self), oppIdx = rows.findIndex((r) => r.club === oppClub);
    if (myIdx >= 0 && oppIdx >= 0) {
      let myRow = rows[myIdx], oppRow = rows[oppIdx], gap = Math.abs(myRow.pts - oppRow.pts), myWinPts = myRow.pts + 3, otherMaxPts = Math.max(
        0,
        ...rows.filter((r) => r.club !== self).map((r) => {
          let playedAfter = r.club === oppClub ? r.played + 1 : r.played;
          return r.pts + Math.max(0, 18 - playedAfter) * 3;
        })
      );
      if (w.round >= 15 && myIdx <= 1 && (myWinPts > otherMaxPts || w.round === 18 && rows[0].pts - myRow.pts <= 3))
        return {
          kind: "title_clinch",
          tier: "gold",
          badge: "\u{1F451} \u4E89\u51A0\u51B3\u6218",
          title: "\u8054\u8D5B\u4E89\u51A0\u51B3\u6218",
          subtitle: myWinPts > otherMaxPts ? `\u672C\u573A\u5168\u53D6 3 \u5206\u5373\u53EF\u9501\u5B9A${divLabel(myDiv)}\u51A0\u519B` : `${divLabel(myDiv)}\u6536\u5B98\u51B3\u6218 \xB7 \u8D5B\u524D\u8DDD\u699C\u9996 ${rows[0].pts - myRow.pts} \u5206`,
          trophyPossible: myWinPts > otherMaxPts || w.round === 18 && oppClub === rows[0].club
        };
      if (myDiv > 0 && w.round >= 13 && myIdx <= 3 && oppIdx <= 3 && gap <= 5) {
        let promoWord = myDiv === 1 ? "\u51B2\u8D85" : "\u51B2\u7532";
        return {
          kind: "promo_clash",
          tier: "gold",
          badge: `\u{1F680} ${promoWord}\u751F\u6B7B\u6218`,
          title: `${promoWord}\u76F4\u63A5\u5BF9\u8BDD`,
          subtitle: `${divLabel(myDiv)}\u524D 2 \u76F4\u5347 \xB7 \u7B2C ${myIdx + 1} \u540D\u5BF9\u9635\u7B2C ${oppIdx + 1} \u540D\uFF08\u5206\u5DEE ${gap} \u5206\uFF09`,
          trophyPossible: !1
        };
      }
      if (myDiv < 2 && s.world?.clubs?.length > 10 && w.round >= 13 && myIdx >= 6 && oppIdx >= 6 && gap <= 5)
        return {
          kind: "relegation_clash",
          tier: "flame",
          badge: "\u{1F525} \u4FDD\u7EA7 6 \u5206\u6218",
          title: "\u4FDD\u7EA7\u751F\u6B7B 6 \u5206\u6218",
          subtitle: `${divLabel(myDiv)}\u540E 2 \u76F4\u964D \xB7 \u7B2C ${myIdx + 1} \u540D\u5BF9\u9635\u7B2C ${oppIdx + 1} \u540D\uFF08\u5206\u5DEE ${gap} \u5206\uFF09`,
          trophyPossible: !1
        };
      if (w.round >= 10 && myIdx <= 2 && oppIdx <= 2 && gap <= 4)
        return {
          kind: "top_clash",
          tier: "flame",
          badge: "\u{1F525} \u699C\u9996\u5929\u738B\u5C71",
          title: "\u699C\u9996\u5929\u738B\u5C71",
          subtitle: `\u7B2C ${myIdx + 1} \u540D\u5BF9\u9635\u7B2C ${oppIdx + 1} \u540D \xB7 \u8D5B\u524D\u5206\u5DEE\u4EC5 ${gap} \u5206`,
          trophyPossible: !1
        };
      if (w.round >= 15 && myIdx <= 3 && oppIdx <= 3)
        return {
          kind: "sprint_top",
          tier: "flame",
          badge: "\u26A1 \u4E89\u51A0\u51B2\u523A\u6218",
          title: "\u4E89\u51A0\u51B2\u523A\u6218",
          subtitle: `\u7B2C ${w.round} \u8F6E\u524D\u56DB\u76F4\u63A5\u5BF9\u8BDD \xB7 \u7B2C ${myIdx + 1} \u540D\u5BF9\u9635\u7B2C ${oppIdx + 1} \u540D`,
          trophyPossible: !1
        };
      if (w.round >= 15 && myIdx >= 6 && oppIdx >= 6)
        return {
          kind: "sprint_bottom",
          tier: "flame",
          badge: "\u26A1 \u4E0B\u6E38\u5361\u4F4D\u6218",
          title: "\u672B\u7A0B\u5361\u4F4D\u6218",
          subtitle: `\u7B2C ${w.round} \u8F6E\u79EF\u5206\u80F6\u7740\u533A\u76F4\u63A5\u5BF9\u8BDD \xB7 \u53CC\u65B9\u5206\u5DEE ${gap} \u5206`,
          trophyPossible: !1
        };
    }
  }
  if (riv) {
    let tier = riv.level === "derby" || riv.level === "rival" ? "flame" : "sky", subParts = [riv.reason, riv.h2hText].filter(Boolean);
    return {
      kind: riv.kind,
      tier,
      badge: riv.badge,
      title: riv.title,
      subtitle: subParts.join(" \xB7 "),
      trophyPossible: !1,
      rivalry: riv
    };
  }
  let ever = Array.isArray(s.life?.everCoached) ? s.life.everCoached : [];
  if (ever.length) {
    let opp = s.world?.clubs?.[oppClub], myShirts = new Set(s.world?.clubs?.[self]?.shirts || []), oppBoss = opp?.boss;
    if (oppBoss && ever.includes(oppBoss) && s.world?.people?.[oppBoss])
      return {
        kind: "reunion",
        tier: "sky",
        badge: "\u{1F91D} \u6545\u4EBA\u8FC7\u62DB",
        title: "\u65E7\u90E8\u4E3B\u5E05\u91CD\u9022\u6218",
        subtitle: `${oppName}\u4E3B\u5E05${s.world.people[oppBoss].name}\u66FE\u662F\u4F60\u9EBE\u4E0B\u65E7\u90E8`,
        trophyPossible: !1
      };
    let exId = (opp?.shirts || []).find((id2) => ever.includes(id2) && !myShirts.has(id2) && s.world?.people?.[id2]);
    if (exId)
      return {
        kind: "reunion",
        tier: "sky",
        badge: "\u{1F91D} \u6545\u4EBA\u91CD\u9022\u6218",
        title: "\u65E7\u90E8\u91CD\u9022\u7126\u70B9\u6218",
        subtitle: `${oppName}\u9635\u4E2D${s.world.people[exId].name}\u66FE\u6548\u529B\u4E8E\u672C\u961F`,
        trophyPossible: !1
      };
  }
  return null;
}

// src/game/competition/jianghu.js
var cleanText2 = (v) => String(v ?? "").replaceAll("<", "\u2039").replaceAll(">", "\u203A"), rel52 = (s, a, b) => clamp(Math.round((bond(s, a, b) - 50) / 20), -2, 2) || 0, MEDIA_NAMES = ["\u8DB3\u575B\u9510\u8BC4", "\u7EFF\u8335\u591C\u8BDD", "\u4F53\u575B\u98CE\u5411\u6807", "\u66F4\u8863\u5BA4\u89C2\u5BDF"];
function ensureJianghu(s) {
  if (ensureJianghuWorld(s), s.buzz ??= [], Array.isArray(s.buzz) || (s.buzz = []), !s.life || typeof s.life != "object") return null;
  s.life.rep ??= { youth: 0, kind: 0, trust: 0, bold: 0 };
  for (let k of ["youth", "kind", "trust", "bold"])
    Number.isFinite(s.life.rep[k]) || (s.life.rep[k] = 0);
  s.life.everCoached ??= [], Array.isArray(s.life.everCoached) || (s.life.everCoached = []);
  let t = s.world?.clubs?.[s.club];
  if (t?.shirts) {
    let known = new Set(s.life.everCoached), added = !1;
    for (let uid of t.shirts)
      known.has(uid) || (known.add(uid), s.life.everCoached.push(uid), added = !0);
    (added || s.life.everCoached.length > 120) && (s.life.everCoached = s.life.everCoached.filter((uid) => !!s.world.people[uid]).slice(-120));
  }
  return s.life;
}
function isFormerPlayer(s, uid) {
  let L = s.life, t = s.world?.clubs?.[s.club];
  return !L?.everCoached || !uid || t?.shirts?.includes(uid) ? !1 : L.everCoached.includes(uid);
}
function pushBuzz2(s, item) {
  s.buzz ??= [], s.buzzSeq = (s.buzzSeq || 0) + 1;
  let entry = {
    id: "bz-" + s.season + "-" + s.buzzSeq,
    day: s.day,
    kind: item.kind || "media",
    author: cleanText2(item.author || "\u8DB3\u575B\u9510\u8BC4"),
    tag: cleanText2(item.tag || "\u5A92\u4F53"),
    text: cleanText2(item.text || ""),
    uid: item.uid || null,
    club: Number.isInteger(item.club) ? item.club : null
  };
  return s.buzz.unshift(entry), s.buzz.length > 24 && (s.buzz = s.buzz.slice(0, 24)), entry;
}
function recordRep(s, deltas = {}, headline = null) {
  let L = ensureJianghu(s);
  if (L) {
    for (let [k, d] of Object.entries(deltas || {}))
      !["youth", "kind", "trust", "bold"].includes(k) || !d || (L.rep[k] = clamp((L.rep[k] || 0) + d, -10, 10));
    headline && headline.text && (L.lastChoiceHeadline = {
      author: cleanText2(headline.author || MEDIA_NAMES[Math.abs(hash(headline.text)) % MEDIA_NAMES.length]),
      tag: cleanText2(headline.tag || "\u5A92\u4F53"),
      text: cleanText2(headline.text),
      uid: headline.uid || null,
      club: Number.isInteger(headline.club) ? headline.club : null
    });
  }
}
function repLabels(s) {
  let rep = s.life?.rep || { youth: 0, kind: 0, trust: 0, bold: 0 }, tags = [];
  return rep.youth >= 2 ? tags.push("\u91CD\u7528\u65B0\u4EBA") : rep.youth <= -2 && tags.push("\u501A\u91CD\u8001\u5C06"), rep.kind >= 2 ? tags.push("\u5BBD\u539A\u62A4\u77ED") : rep.kind <= -2 && tags.push("\u94C1\u8155\u6CBB\u519B"), rep.trust >= 2 ? tags.push("\u8A00\u51FA\u5FC5\u884C") : rep.trust <= -2 && tags.push("\u98CE\u8BC4\u53D7\u632B"), rep.bold >= 2 ? tags.push("\u8FDB\u53D6\u9510\u6C14") : rep.bold <= -2 && tags.push("\u7A33\u5065\u4FDD\u5B88"), tags.length ? tags : ["\u53E3\u7891\u521D\u7ACB"];
}
function publishRoundBuzz(s, w, rows) {
  let L = ensureJianghu(s);
  if (!L || !w) return;
  let self = s.club, myClub = s.world.clubs[self], managerId = s.world.managerId, coachName = s.world.people[managerId]?.name || "\u4E3B\u6559\u7EC3", rng = seeded(hash(s.world.seed + "/buzz/" + s.season + "/" + w.kind + "/" + w.round)), pick = (arr) => arr[Math.floor(rng() * arr.length)], myGame = w.games.find((g) => g.result && g.away !== null && [g.home, g.away].includes(self)), activePundits = (s.world.pundits || []).map((id2) => s.world.people[id2]).filter((p) => p?.job === "pundit"), pun = activePundits.length ? pick(activePundits) : null, punRel = pun ? rel52(s, pun.id, managerId) : 0, punTag = pun ? "\u8BC4\u8BBA\u5458 \xB7 " + (punRel >= 1 ? "\u529B\u633A\u65E7\u8BC6" : punRel <= -1 ? "\u7280\u5229\u540D\u5634" : "\u89E3\u8BF4\u5609\u5BBE") : w.kind === "cup" ? "\u676F\u8D5B\u70ED\u8BC4" : "\u8054\u8D5B\u70ED\u8BC4";
  if (s._brokenRecords?.length) {
    let recText = s._brokenRecords.shift();
    pushBuzz2(s, { kind: "media", author: pun ? pun.name : pick(MEDIA_NAMES), tag: "\u961F\u53F2\u65B0\u7EAA\u5F55", uid: pun?.id || null, text: `\u3010\u7834\u7EAA\u5F55\u3011${recText}` });
  }
  if (L.lastChoiceHeadline) {
    let h = L.lastChoiceHeadline;
    delete L.lastChoiceHeadline, pushBuzz2(s, { kind: "media", author: pun ? pun.name : h.author, tag: pun ? punTag : h.tag, text: h.text, uid: pun ? pun.id : h.uid, club: h.club });
  } else if (myGame) {
    let isHome = myGame.home === self, oppId = isHome ? myGame.away : myGame.home, oppName = s.world.clubs[oppId].name, gf = isHome ? myGame.result.home : myGame.result.away, ga = isHome ? myGame.result.away : myGame.result.home, myRank = rows?.findIndex((r) => r.club === self) + 1 || 5, stakes = detectMatchStakes(s, w, myGame, { excludeFixtureId: myGame.id }), penWin = myGame.result.penalties && myGame.result.penaltyWinner === self, penLoss = myGame.result.penalties && myGame.result.penaltyWinner !== self, won = gf > ga || penWin, text;
    myGame.report?.turnaround === 1 ? text = `\u3010\u4E34\u573A\u5999\u624B\u3011${coachName}\u7684\u4E34\u573A\u53D8\u9635\u6362\u4EBA\u7ACB\u7AFF\u89C1\u5F71\uFF01${myClub.name} ${gf}\u2013${ga} \u626D\u8F6C\u5C40\u9762\u9762\u5BF9${oppName}\uFF0C\u8FD9\u624B\u8C03\u6574\u8D5B\u540E\u88AB\u5168\u8054\u76DF\u70ED\u8BAE\uFF01` : stakes?.kind === "cup_final" ? text = won ? `\u3010\u{1F3C6} \u676F\u8D5B\u6367\u676F\u3011${myClub.name}\u5728\u676F\u8D5B\u51B3\u8D5B${penWin ? "\u70B9\u7403\u5927\u6218" : ` ${gf}\u2013${ga} `}\u51FB\u8D25${oppName}\uFF0C${coachName}\u5E26\u961F\u9AD8\u9AD8\u4E3E\u8D77\u51A0\u519B\u5956\u676F\uFF01` : `\u3010\u676F\u8D5B\u51B3\u8D5B\u9057\u61BE\u3011${myClub.name}\u5728\u51B3\u8D5B${penLoss ? "\u70B9\u7403\u60DC\u8D25" : ` ${gf}\u2013${ga} \u8D1F\u4E8E`}${oppName}\uFF0C\u4E0E\u5956\u676F\u64E6\u80A9\u800C\u8FC7\u3002` : stakes?.kind === "title_clinch" ? text = won ? `\u3010\u{1F451} \u4E89\u51A0\u4E4B\u591C\u3011\u5929\u738B\u5C71\u6536\u5B98\u6218\uFF01${myClub.name} ${gf}\u2013${ga} \u62FF\u4E0B${oppName}\uFF0C${coachName}\u7684\u7403\u961F\u5728\u5173\u952E\u4E4B\u591C\u7262\u7262\u638C\u63A7\u4E89\u51A0\u4E3B\u52A8\uFF01` : `\u3010\u4E89\u51A0\u60AC\u5FF5\u3011${myClub.name}\u5173\u952E\u6218 ${gf}\u2013${ga} ${gf === ga ? "\u6218\u5E73" : "\u5931\u5229\u4E8E"}${oppName}\uFF0C\u51A0\u519B\u5F52\u5C5E\u5F15\u53D1\u5168\u8054\u76DF\u70ED\u8BAE\u3002` : stakes?.kind === "top_clash" || stakes?.kind === "cup_semi" ? text = won ? `\u3010${stakes.title}\u3011${myClub.name}\u5728\u7126\u70B9\u5927\u6218${penWin ? "\u70B9\u7403" : ` ${gf}\u2013${ga} `}\u529B\u514B${oppName}\uFF0C\u8FD9\u4E00\u573A\u786C\u4ED7\u5206\u91CF\u5341\u8DB3\uFF01` : gf === ga ? `\u3010${stakes.title}\u3011${myClub.name}\u4E0E${oppName} ${gf}\u2013${ga} \u6FC0\u6218\u6210\u548C\uFF0C\u53CC\u65B9\u5BF8\u571F\u4E0D\u8BA9\u6253\u6EE1\u5168\u573A\uFF01` : `\u3010${stakes.title}\u3011${myClub.name} ${gf}\u2013${ga} \u60DC\u8D25\u4E8E${oppName}\uFF0C\u5F3A\u5F3A\u5BF9\u8BDD\u541E\u4E0B\u82E6\u679C\u3002` : stakes?.kind === "reunion" && (gf !== ga || pun) ? text = `\u3010${stakes.title}\u3011${myClub.name} ${gf}\u2013${ga} ${oppName}\uFF0C${stakes.subtitle}\uFF0C\u8FD9\u573A\u91CD\u9022\u8D5B\u540E\u6210\u4E3A\u7403\u5708\u70ED\u804A\u8BDD\u9898\u3002` : pun && gf < ga && punRel >= 1 ? text = `\u201C\u4E00\u573A\u7403\u8F93\u4E86\u522B\u6025\u7740\u5426\u5B9A${coachName}\uFF0C\u6211\u770B\u5F97\u51FA${myClub.name}\u7684\u6218\u672F\u9AA8\u67B6\u6CA1\u6563\uFF0C\u7ED9\u70B9\u65F6\u95F4\uFF01\u201D` : pun && gf <= ga && punRel <= -1 ? text = `\u201C\u6211\u65E9\u8BF4\u8FC7${myClub.name}\u8FD9\u5957\u6392\u5175\u8FDF\u65E9\u5403\u4E8F\uFF0C${gf}\u2013${ga} \u8E22\u5B8C\u770B\u8C01\u8FD8\u5634\u786C\uFF1F\u201D` : pun && gf > ga && punRel <= -1 ? text = `\u201C${myClub.name}\u4ECA\u5929 ${gf}\u2013${ga} \u7B97\u662F\u62FF\u4E0B\u4E86\uFF0C\u4F46\u78B0\u4E0A\u771F\u6B63\u7684\u786C\u4ED7\u8FD8\u5F97\u518D\u770B\u3002\u201D` : pun && gf > ga && punRel >= 1 ? text = `\u201C\u6F02\u4EAE\uFF01${myClub.name} ${gf}\u2013${ga} \u62FF\u4E0B${oppName}\uFF0C\u8FD9\u5C31\u662F\u6211\u719F\u6089\u7684${coachName}\u5F0F\u6307\u6325\uFF01\u201D` : gf - ga >= 3 ? text = `\u3010\u7126\u70B9\u6218\u62A5\u3011${myClub.name} ${gf}\u2013${ga} \u6A2A\u626B${oppName}\uFF0C${coachName}\u5E26\u961F\u653B\u52BF\u7280\u5229\uFF0C\u98CE\u5934\u4E00\u65F6\u65E0\u4E24\uFF01` : ga - gf >= 3 ? text = `\u3010\u9510\u8BC4\u3011${myClub.name} ${gf}\u2013${ga} \u60E8\u8D25\u7ED9${oppName}\uFF0C\u8D5B\u540E\u8206\u8BBA\u76F4\u6307\u6392\u5175\u5E03\u9635\u4E9F\u5F85\u8C03\u6574\u3002` : gf > ga && myRank <= 3 ? text = `\u3010\u79EF\u5206\u699C\u98CE\u5411\u3011${myClub.name}\u529B\u514B${oppName}\u7A33\u5C45\u524D ${myRank}\uFF0C\u4E89\u51A0\u6C14\u8D28\u6108\u53D1\u660E\u663E\u3002` : gf > ga ? text = `\u3010\u8D5B\u540E\u8BC4\u70B9\u3011${myClub.name} ${gf}\u2013${ga} \u62FF\u4E0B${oppName}\uFF0C\u5173\u952E\u4E09\u5206\u8BA9\u961F\u5185\u58EB\u6C14\u660E\u663E\u56DE\u6E29\u3002` : gf === ga ? text = `\u3010\u8D5B\u540E\u89C2\u5BDF\u3011${myClub.name}\u4E0E${oppName} ${gf}\u2013${ga} \u63E1\u624B\u8A00\u548C\uFF0C\u53CC\u65B9\u5404\u6709\u673A\u4F1A\u4F46\u90FD\u5DEE\u4E00\u53E3\u6C14\u3002` : text = `\u3010\u8D5B\u540E\u89C2\u5BDF\u3011${myClub.name} ${gf}\u2013${ga} \u60DC\u8D25${oppName}\uFF0C\u63A5\u4E0B\u6765\u51E0\u8F6E\u5F97\u8D76\u7D27\u6B62\u9893\u3002`, pushBuzz2(s, { kind: "media", author: pun ? pun.name : pick(MEDIA_NAMES), tag: stakes ? pun ? `${punTag} \xB7 ${stakes.title}` : stakes.title : punTag, uid: pun?.id || null, text });
  }
  let rep = L.rep, rivals = s.world.clubs.filter((t) => t.id !== self).flatMap((t) => t.shirts.map((uid) => ({ uid, club: t.id, p: s.world.people[uid] }))), nextGame = s.weeks.find((wk) => wk.games.some((g) => g.away !== null && !g.result && [g.home, g.away].includes(self)))?.games.find((g) => g.away !== null && !g.result && [g.home, g.away].includes(self)), nextOppId = nextGame ? nextGame.home === self ? nextGame.away : nextGame.home : null, nextOppBossId = nextOppId != null ? s.world.clubs[nextOppId]?.boss : null;
  if (nextOppBossId && isFormerPlayer(s, nextOppBossId) && s.world.people[nextOppBossId]) {
    let bp = s.world.people[nextOppBossId], br = rel52(s, nextOppBossId, managerId);
    pushBuzz2(s, {
      kind: "former",
      author: bp.name,
      tag: s.world.clubs[nextOppId].name + "\u4E3B\u5E05 \xB7 \u65E7\u90E8\u8FC7\u62DB",
      uid: nextOppBossId,
      club: nextOppId,
      text: br >= 0 ? `\u4E0B\u8F6E\u5E26\u961F\u78B0\u6069\u5E08${coachName}\uFF0C\u5F53\u5E74\u4ECE\u60A8\u90A3\u513F\u5B66\u4E86\u4E0D\u5C11\u4E1C\u897F\uFF0C\u8FD9\u6B21\u8F6E\u5230\u6211\u5F53\u8003\u5B98\u4E86\uFF01` : `\u4E0B\u8F6E\u5BF9${myClub.name}\uFF0C\u5982\u4ECA\u5404\u4E3A\u5176\u4E3B\uFF0C\u5F53\u5E74\u7559\u4E0B\u7684\u9057\u61BE\u54B1\u4EEC\u573A\u4E0A\u89C1\u5206\u6653\u3002`
    });
  } else if (rep.youth >= 2) {
    let kids = rivals.filter((x) => x.p && years(s, x.p) <= 22 && (s.stats[x.uid]?.games || 0) <= Math.max(2, Math.floor(w.round * 0.4)));
    if (kids.length) {
      let k = pick(kids);
      pushBuzz2(s, {
        kind: "rival",
        author: k.p.name,
        tag: s.world.clubs[k.club].name + " \xB7 \u793E\u5A92",
        uid: k.uid,
        club: k.club,
        text: `\u770B\u5230${myClub.name}\u53C8\u5927\u80C6\u542F\u7528\u5E74\u8F7B\u7403\u5458\u4E86\uFF0C\u771F\u662F\u7FA1\u6155\u2026\u2026\u53EA\u8981\u7ED9\u6211\u4E0A\u573A\u65F6\u95F4\uFF0C\u6211\u4E5F\u80FD\u8E22\u51FA\u540D\u5802\u3002`
      });
    }
  } else if (rep.kind <= -2) {
    let strictTargets = rivals.filter((x) => x.p && (x.p.preferences?.xObey ?? 0) <= -1), disciplined = rivals.filter((x) => x.p && (x.p.preferences?.xObey ?? 0) >= 1);
    if (strictTargets.length && rng() < 0.55) {
      let r = pick(strictTargets);
      pushBuzz2(s, {
        kind: "rival",
        author: r.p.name,
        tag: s.world.clubs[r.club].name + " \xB7 \u793E\u5A92",
        uid: r.uid,
        club: r.club,
        text: `\u542C\u8BF4${coachName}\u89C4\u77E9\u7279\u522B\u4E25\uFF0C\u52A8\u4E0D\u52A8\u5C31\u52A0\u7EC3\u7ACB\u5A01\uFF1F\u8FD8\u597D\u54B1\u8FD9\u513F\u6C1B\u56F4\u81EA\u5728\u70B9\u3002`
      });
    } else if (disciplined.length) {
      let r = pick(disciplined);
      pushBuzz2(s, {
        kind: "rival",
        author: r.p.name,
        tag: s.world.clubs[r.club].name + " \xB7 \u793E\u5A92",
        uid: r.uid,
        club: r.club,
        text: `\u6CBB\u519B\u4E25\u660E\u624D\u662F\u5F3A\u961F\u5E95\u8272\uFF0C\u633A\u6B23\u8D4F${myClub.name}\u90A3\u8FB9\u7684\u7EAA\u5F8B\u611F\u3002`
      });
    }
  } else if (nextOppId != null) {
    let st = s.world.clubs[nextOppId].shirts.map((uid) => s.world.people[uid]).filter(Boolean).sort((a, b) => rating(b) - rating(a))[0];
    if (st) {
      let bondWith = rel52(s, st.id, managerId), line = bondWith >= 1 ? `\u4E0B\u8F6E\u78B0${myClub.name}\uFF0C\u8DDF${coachName}\u8D5B\u540E\u597D\u597D\u804A\u804A\u2014\u2014\u573A\u4E0A\u5404\u51ED\u672C\u4E8B\uFF0C\u573A\u4E0B\u8FD8\u662F\u670B\u53CB\uFF01` : bondWith <= -1 ? `\u4E0B\u8F6E\u5BF9${myClub.name}\u4E0D\u7528\u591A\u8BF4\u4E86\uFF0C\u4E4B\u524D\u90A3\u4E9B\u8BDD\u6211\u90FD\u8BB0\u7740\uFF0C\u7403\u573A\u4E0A\u89C1\u771F\u7AE0\u3002` : `\u4E0B\u8F6E\u5BF9\u9635${myClub.name}\uFF0C\u6211\u4EEC\u51C6\u5907\u597D\u4E86\uFF0C\u770B\u8C01\u5148\u6572\u5F00\u5BF9\u65B9\u7403\u95E8\u3002`;
      pushBuzz2(s, { kind: "rival", author: st.name, tag: s.world.clubs[nextOppId].name + " \xB7 \u8D5B\u524D\u53D1\u58F0", uid: st.id, club: nextOppId, text: line });
    }
  }
  let formerScored = w.games.filter((g) => g.result).flatMap(
    (g) => [g.home, g.away].filter((cid) => cid !== self).flatMap(
      (cid) => (g.lineups?.[cid] || []).filter(([uid, goals]) => goals > 0 && isFormerPlayer(s, uid)).map(([uid, goals]) => ({ uid, club: cid, goals }))
    )
  );
  if (formerScored.length) {
    let fs = pick(formerScored), p = s.world.people[fs.uid], rel = rel52(s, fs.uid, managerId);
    pushBuzz2(s, {
      kind: "former",
      author: p.name,
      tag: "\u65E7\u90E8 \xB7 " + s.world.clubs[fs.club].name,
      uid: fs.uid,
      club: fs.club,
      text: rel >= 0 ? `\u4ECA\u65E5\u7834\u95E8 ${fs.goals} \u7403\uFF01\u6C38\u8FDC\u611F\u6FC0\u5F53\u521D\u5728${myClub.name}${coachName}\u7ED9\u7684\u4FE1\u4EFB\u4E0E\u5386\u7EC3\u3002` : `\u4ECA\u5929\u8FDB ${fs.goals} \u7403\uFF01\u5F53\u521D\u79BB\u5F00${myClub.name}\uFF0C\u5C31\u662F\u60F3\u7528\u5B9E\u529B\u8BC1\u660E\u81EA\u5DF1\u503C\u5F97\u9996\u53D1\u3002`
    });
  } else {
    let focusIds = Object.keys(s.focusTraining || {}).filter((uid) => myClub.shirts.includes(uid));
    if (focusIds.length && rng() < 0.65) {
      let fid = pick(focusIds), fp = s.world.people[fid];
      pushBuzz2(s, {
        kind: "squad",
        author: fp.name,
        tag: myClub.name + " \xB7 \u91CD\u70B9\u57F9\u517B",
        uid: fid,
        club: self,
        text: pick([
          "\u611F\u8C22\u4FF1\u4E50\u90E8\u91CD\u70B9\u683D\u57F9\uFF01\u4ECA\u5929\u52A0\u7EC3\u5B8C\u6700\u540E\u4E00\u7EC4\u5C04\u95E8\u548C\u4F20\u7403\uFF0C\u4E89\u53D6\u4E0B\u573A\u518D\u62FF\u597D\u8868\u73B0\u3002",
          "\u6559\u7EC3\u70B9\u62E8\u7684\u90A3\u51E0\u4E2A\u7AD9\u4F4D\u7EC6\u8282\u592A\u7BA1\u7528\u4E86\uFF0C\u573A\u4E0A\u8C41\u7136\u5F00\u6717\uFF01",
          "\u538B\u529B\u8D8A\u5927\u8D8A\u60F3\u8BC1\u660E\u81EA\u5DF1\uFF0C\u7EDD\u4E0D\u8F9C\u8D1F\u8FD9\u4EFD\u4E13\u9879\u6295\u5165\u3002"
        ])
      });
    } else if (myGame) {
      let myScorer = (myGame.lineups?.[self] || []).find(([, g, a]) => g > 0 || a > 0);
      if (myScorer) {
        let sp = s.world.people[myScorer[0]];
        pushBuzz2(s, {
          kind: "squad",
          author: sp.name,
          tag: myClub.name + " \xB7 \u793E\u5A92",
          uid: sp.id,
          club: self,
          text: myScorer[1] > 0 ? `\u611F\u8C22\u961F\u53CB\u5582\u997C\u548C\u770B\u53F0\u5450\u558A\uFF0C\u4ECA\u5929\u8D21\u732E ${myScorer[1]} \u7403\uFF0C\u7EE7\u7EED\u62FC\u4E0B\u4E00\u8F6E\uFF01` : `\u4ECA\u5929\u9001\u51FA ${myScorer[2]} \u6B21\u52A9\u653B\uFF0C\u53EA\u8981\u7403\u961F\u8D62\u7403\u8C01\u8FDB\u7403\u90FD\u5F00\u5FC3\uFF01`
        });
      }
    }
  }
}
function settleJianghuReputation(s, phase = "mid") {
  let L = ensureJianghu(s);
  if (!L) return { up: [], down: [] };
  let self = s.club, managerId = s.world.managerId, rep = L.rep, nClubs = s.world.clubs.length || 10, pts = new Array(nClubs).fill(0);
  for (let w of s.weeks)
    if (w.kind === "league") {
      for (let g of w.games)
        g.result && (g.result.home > g.result.away ? pts[g.home] += 3 : g.result.away > g.result.home ? pts[g.away] += 3 : (pts[g.home]++, pts[g.away]++));
      if (w.otherDivs)
        for (let list2 of Object.values(w.otherDivs))
          for (let g of list2)
            g.result && (g.result.home > g.result.away ? pts[g.home] += 3 : g.result.away > g.result.home ? pts[g.away] += 3 : (pts[g.home]++, pts[g.away]++));
    }
  let rankMap = /* @__PURE__ */ new Map(), divs = nClubs > 10 ? [0, 1, 2] : [0];
  for (let d of divs) {
    let cids = s.world.clubs.filter((t) => (t.div ?? 0) === d).map((t) => t.id);
    cids.sort((a, b) => pts[b] - pts[a] || a - b), cids.forEach((cid, idx) => rankMap.set(cid, idx + 1));
  }
  let rankOf = (cid) => rankMap.get(cid) || 5, myRank = rankOf(self), gameCut = phase === "mid" ? 3 : 6, scored = [];
  for (let t of s.world.clubs) {
    if (t.id === self) continue;
    let cRank = rankOf(t.id);
    for (let uid of t.shirts) {
      let p = s.world.people[uid], ct = s.world.contracts[uid];
      if (!p || !ct || years(s, p) >= 34) continue;
      let gPlayed = s.stats[uid]?.games || 0, obey = p.preferences?.xObey ?? 0, sc = 0, why = "";
      years(s, p) <= 22 && gPlayed <= gameCut && (rep.youth >= 2 ? (sc += 2, why = "\u4EF0\u6155\u4F60\u6562\u4E8E\u91CD\u7528\u65B0\u4EBA") : rep.youth <= -2 && (sc -= 1, why = "\u62C5\u5FC3\u53BB\u4F60\u961F\u91CC\u96BE\u83B7\u65B0\u4EBA\u673A\u4F1A")), (ct.until <= s.season || years(s, p) >= 30) && (rep.trust >= 2 ? (sc += 2, why ||= "\u656C\u91CD\u4F60\u8A00\u51FA\u5FC5\u884C") : rep.kind >= 2 ? (sc += 1, why ||= "\u6B23\u8D4F\u4F60\u91CD\u60C5\u62A4\u77ED") : rep.trust <= -2 && (sc -= 2, why ||= "\u5FCC\u60EE\u6B64\u524D\u98CE\u8BC4\u53D7\u632B\u4E0E\u5931\u7EA6\u4F20\u95FB")), obey >= 1 && rep.kind <= -2 && (sc += 2, why ||= "\u6B23\u8D4F\u4F60\u94C1\u8155\u4E25\u660E"), obey <= -1 && rep.kind <= -2 && (sc -= 2, why ||= "\u538C\u6076\u4F60\u7684\u9AD8\u538B\u94C1\u8155\u7BA1\u7406"), obey <= -1 && rep.kind >= 3 && (sc += 1, why ||= "\u89C9\u5F97\u4F60\u5BBD\u539A\u5305\u5BB9\u597D\u76F8\u5904"), (p.aim ?? 2) >= 3 && cRank >= 6 && myRank <= 3 && rep.bold >= 1 && (sc += 2, why ||= "\u5411\u5F80\u4F60\u8FDB\u53D6\u4E89\u51A0\u7684\u7403\u961F\u6C1B\u56F4"), sc !== 0 && scored.push({ uid, club: t.id, name: p.name, sc, why, cur: rel52(s, uid, managerId) });
    }
  }
  let up = scored.filter((x) => x.sc >= 2 && x.cur < 2).sort((a, b) => b.sc - a.sc || rating(s.world.people[b.uid]) - rating(s.world.people[a.uid])).slice(0, 5), down = scored.filter((x) => x.sc <= -2 && x.cur > -2).sort((a, b) => a.sc - b.sc || rating(s.world.people[b.uid]) - rating(s.world.people[a.uid])).slice(0, 3);
  for (let x of up)
    link(s, x.uid, managerId, 20, (phase === "mid" ? "\u534A\u7A0B\u5A92\u4F53\u98CE\u8BC4\uFF1A" : "\u5B63\u672B\u6C5F\u6E56\u98CE\u8BC4\uFF1A") + x.why);
  for (let x of down)
    link(s, x.uid, managerId, -20, (phase === "mid" ? "\u534A\u7A0B\u5A92\u4F53\u98CE\u8BC4\uFF1A" : "\u5B63\u672B\u6C5F\u6E56\u98CE\u8BC4\uFF1A") + x.why);
  let tags = repLabels(s).join(" / "), lines = [`\u672C\u9636\u6BB5\u4F60\u7684\u5A92\u4F53\u98CE\u8BC4\u5173\u952E\u8BCD\uFF1A\u3010${tags}\u3011\u3002`];
  up.length && lines.push("\u5BF9\u4F60\u5FC3\u751F\u597D\u611F\uFF08\u4EA4\u60C5 +1\uFF0C\u613F\u964D\u85AA\u6765\u6295\uFF09\uFF1A" + up.map((x) => `${x.name}\uFF08${s.world.clubs[x.club].name} \xB7 ${x.why}\uFF09`).join("\u3001") + "\u3002"), down.length && lines.push("\u5BF9\u4F60\u5FC3\u5B58\u82A5\u8482\uFF08\u4EA4\u60C5 -1\uFF09\uFF1A" + down.map((x) => `${x.name}\uFF08${s.world.clubs[x.club].name} \xB7 ${x.why}\uFF09`).join("\u3001") + "\u3002"), !up.length && !down.length && lines.push("\u672C\u9636\u6BB5\u5168\u8054\u76DF\u98CE\u8BC4\u6CE2\u6F9C\u4E0D\u60CA\uFF0C\u591A\u5728\u4E8B\u4EF6\u4E0E\u8D5B\u573A\u8868\u6001\u53EF\u79EF\u7D2F\u9C9C\u660E\u53E3\u7891\u3002");
  let slSet = new Set(s.shortlist || []);
  if ([...up, ...down].filter((x) => slSet.has(x.uid)).length) {
    let upNames = up.filter((x) => slSet.has(x.uid)).map((x) => x.name + "\uFF08\u4EA4\u60C5 +1\uFF09"), downNames = down.filter((x) => slSet.has(x.uid)).map((x) => x.name + "\uFF08\u4EA4\u60C5 -1\uFF09");
    lines.push("\u2605 \u5F15\u63F4\u76EE\u6807\u52A8\u6001\uFF1A" + [...upNames, ...downNames].join("\u3001") + "\u3002");
  }
  return note(s, phase === "mid" ? "jianghu-mid" : "jianghu-end", phase === "mid" ? "\u534A\u7A0B\u6C5F\u6E56\u98CE\u8BC4 \xB7 \u5916\u961F\u7403\u5458\u52A8\u5411" : "\u5B63\u672B\u6C5F\u6E56\u98CE\u8BC4 \xB7 \u5168\u8054\u76DF\u53E3\u7891\u7ED3\u7B97", lines.join(" ")), pushBuzz2(s, {
    kind: "media",
    author: "\u8DB3\u575B\u98CE\u5411\u6807",
    tag: phase === "mid" ? "\u534A\u7A0B\u699C\u5355" : "\u5B63\u672B\u7ED3\u7B97",
    text: up.length ? `\u3010\u53E3\u7891\u7ED3\u7B97\u3011\u51ED\u501F\u300C${tags}\u300D\uFF0C${up.slice(0, 2).map((x) => x.name).join("\u3001")}\u7B49 ${up.length} \u540D\u5916\u961F\u7403\u5458\u516C\u5F00\u6D41\u9732\u5411\u5F80\u4E4B\u610F\u3002` : `\u3010\u53E3\u7891\u7ED3\u7B97\u3011\u672C\u9636\u6BB5\u4E3B\u6559\u7EC3\u5A92\u4F53\u98CE\u8BC4\u5B9A\u683C\u4E3A\u300C${tags}\u300D\u3002`
  }), { up, down };
}

// src/game/competition/deals.js
var rel53 = (s, a, b) => clamp(Math.round((bond(s, a, b) - 50) / 20), -2, 2) || 0;
function isClubStar(s, clubId, uid) {
  let t = club(s, clubId);
  if (!t) return !1;
  let p = s.world.people[uid], minR = divOfClub(s, clubId) === 0 ? 75 : divOfClub(s, clubId) === 1 ? 67 : 60;
  return !p || rating(p) < minR ? !1 : t.shirts.slice().sort((a, b) => rating(s.world.people[b]) - rating(s.world.people[a])).slice(0, 2).includes(uid);
}
function staffTransferBoost(s, buyerClub, sellerClub, playerId) {
  let t = club(s, buyerClub);
  if (!t) return { discount: 0, willBonus: 0, note: "" };
  let dir = s.world.people[t.staff?.[1]?.id] || t.staff?.[1];
  if (dir?.trait === "network" && (sellerClub != null && dir.formerClubs?.includes(sellerClub) || bond(s, playerId, dir.id) >= 65))
    return {
      discount: 0.12,
      willBonus: 10,
      note: "\u8F6C\u4F1A\u4E3B\u7BA1" + dir.name + "\u52A8\u7528\u6C5F\u6E56\u4EBA\u8109\uFF08\u8F6C\u4F1A\u8D39 \u221212% \xB7 \u7403\u5458\u610F\u613F +10\uFF09"
    };
  let exStaff = sellerClub != null ? (t.staff || []).map((m) => s.world.people[m.id] || m).find((m) => m?.trait === "exclub" && m.formerClubs?.includes(sellerClub)) : null;
  return exStaff ? {
    discount: 0.08,
    willBonus: 7,
    note: exStaff.name + "\u66FE\u4EFB\u804C" + club(s, sellerClub).name + "\uFF0C\u719F\u4EBA\u7275\u7EBF\uFF08\u8F6C\u4F1A\u8D39 \u22128% \xB7 \u7403\u5458\u610F\u613F +7\uFF09"
  } : { discount: 0, willBonus: 0, note: "" };
}
function calcTransferFee(s, p, buyerClub = s.club, { isBosman = !1 } = {}) {
  if (!p || isBosman) return 0;
  let a = s.world.contracts[p.id], sellerClub = a?.club;
  if (sellerClub == null) return 0;
  let base = price(s, p), remSeasons = (a.until ?? s.season) - s.season, ctMult = remSeasons <= 0 ? 0.65 : remSeasons === 1 ? 1 : 1.18, seller = club(s, sellerClub), roleMult = Array.isArray(seller?.listed) && seller.listed.includes(p.id) ? 0.8 : isClubStar(s, sellerClub, p.id) ? 1.25 : 1, st = staffTransferBoost(s, buyerClub, sellerClub, p.id), raw = base * ctMult * roleMult * (1 - st.discount);
  return Math.max(200, Math.round(raw / 10) * 10);
}
function applySeasonPreContracts(s, previous) {
  let list2 = Array.isArray(previous?.preContracts) ? previous.preContracts : [];
  if (!list2.length) return [];
  let w = s.world, done = [];
  for (let pc of list2) {
    if (pc.season !== s.season) continue;
    let p = w.people[pc.id], outP = w.people[pc.outId], toT = ensureClubVault(s, pc.toClub), fromT = pc.fromClub != null ? ensureClubVault(s, pc.fromClub) : null;
    if (!p || !outP || !toT || !toT.shirts.includes(pc.outId) || retiring(s, p) || isKeeper(p) !== isKeeper(outP)) continue;
    let a = w.contracts[pc.id];
    if (a?.club != null && a.club !== pc.fromClub) continue;
    let outA = w.contracts[pc.outId], outRet = retiring(s, outP), buyout = !outA || outA.leaveAtEnd || outRet || outA.until < s.season ? 0 : Math.max(0, (outA.until - s.season + 1) * 18 * (outA.wageK || 0));
    if (buyout > 0 && !canAffordWithWage(s, pc.toClub, buyout, 0)) {
      pc.toClub === s.club && note(s, "bosman-cancel-" + pc.id, "\u514D\u7B7E\u9884\u7B7E\u53D6\u6D88 \xB7 " + p.name, "\u65B0\u8D5B\u5B63\u521D\u91D1\u5E93\u4E0D\u8DB3\u4EE5\u652F\u4ED8 " + outP.name + " \u5269\u4F59\u5408\u540C\u8D54\u507F\u91D1 " + (buyout / 10).toFixed(1) + " \u4E07\uFF0C" + p.name + " \u7684\u514D\u7B7E\u9884\u7B7E\u534F\u8BAE\u5DF2\u4F5C\u5E9F\u3002", null, { uid: pc.id });
      continue;
    }
    if (buyout > 0 && spendClubCash(s, pc.toClub, "buyout", "\u514D\u7B7E\u817E\u4F4D\u89E3\u7EA6\u8D54\u507F \xB7 " + outP.name, buyout), fromT && fromT.shirts.includes(pc.id)) {
      let fNum = shirtOf2(s, pc.fromClub, pc.id), temp = w.free.map((k) => w.people[k]).find((v) => isKeeper(v) === isKeeper(p) && !retiring(s, v)) || scout(s, group2(p));
      sign(s, pc.fromClub, pc.id, temp, fairWage(s, temp), 1, fNum), w.contracts[temp.id].since = s.season - 1, w.contracts[temp.id].until = s.season - 1, w.contracts[temp.id].leaveAtEnd = !0;
    }
    let toNum = shirtOf2(s, pc.toClub, pc.outId);
    if (release(s, outP, outRet), sign(s, pc.toClub, pc.outId, p, pc.wageK || fairWage(s, p), 3, toNum), outRet && transitionRetiringPlayer(s, outP, pc.toClub), pc.toClub === s.club) {
      let L = ensureJianghu(s);
      L && !L.everCoached.includes(pc.id) && L.everCoached.push(pc.id), onPlayerSigned(s, pc.id), note(s, "bosman-arr-" + pc.id, "\u514D\u7B7E\u5F3A\u63F4\u62A5\u5230 \xB7 " + p.name, p.name + " \u5DF2\u6309\u51AC\u7A97\u514D\u7B7E\u9884\u7B7E\u534F\u8BAE\u6B63\u5F0F\u52A0\u76DF" + toT.name + "\uFF080 \u8F6C\u4F1A\u8D39 \xB7 \u5468\u85AA " + ((pc.wageK || fairWage(s, p)) / 10).toFixed(1) + " \u4E07\uFF09\uFF0C\u63A5\u66FF " + outP.name + (buyout > 0 ? "\uFF08\u652F\u4ED8\u5269\u4F59\u5408\u540C\u8D54\u507F " + (buyout / 10).toFixed(1) + " \u4E07\uFF09" : "\uFF080 \u8D54\u507F\u91D1\u65E0\u7F1D\u4EA4\u63A5\uFF09") + "\u3002", null, { uid: pc.id });
    }
    memory(s, pc.id, "\u5408\u540C\u5230\u671F\u514D\u7B7E\u52A0\u76DF" + toT.name), eventLog(s, pc.toClub, "\u514D\u7B7E", pc.id, "\u5408\u540C\u5230\u671F 0 \u8F6C\u4F1A\u8D39\u52A0\u76DF\uFF0C\u63A5\u66FF" + outP.name), syncClubEconomyFields(s, pc.toClub), done.push(pc);
  }
  return done;
}
function findWageAskCandidate(s, clubId = s.club) {
  let w = s.world, t = club(s, clubId);
  if (!t) return null;
  let cands = [];
  for (let uid of t.shirts) {
    let p = w.people[uid], a = w.contracts[uid];
    if (!p || !a || retiring({ season: s.season + 1 }, p) || a.leaveAtEnd) continue;
    let signedAt = a.signedSeason ?? a.since ?? 1;
    if (s.season - signedAt < 1 || a.wagePactSeason === s.season || a.wageAskSeason === s.season) continue;
    let curTier = contractTier(a.wageK), wantTier = playerTargetTier(p);
    if (curTier <= wantTier) continue;
    let r = rating(p), recentHonor = (p.honours || []).some((h) => h.season >= s.season - 1), severeJump = curTier === 3 && wantTier === 1, superstarJump = curTier === 2 && wantTier === 1 && (r >= 80 || recentHonor);
    !severeJump && !superstarJump || cands.push({ uid, p, a, curTier, wantTier, rating: r, severeJump });
  }
  return cands.sort((x, y) => Number(y.severeJump) - Number(x.severeJump) || y.rating - x.rating), cands[0] || null;
}
function promptWageAsk(s, timing = "winter", rows = null) {
  let cand = findWageAskCandidate(s, s.club);
  if (!cand) return null;
  let { uid, p, a, curTier, wantTier } = cand, wantWage = playerTierWage(wantTier), id2 = "wage-ask-" + s.season + "-" + timing + "-" + uid;
  if (s.inbox.some((m) => m.id === id2)) return null;
  a.wageAskSeason = s.season;
  let myPlace = Array.isArray(rows) ? rows.findIndex((r) => r.club === s.club) + 1 : 5, canSoothe = rel53(s, uid, s.world.managerId) >= 1 || myPlace <= 3, choices = [
    ["upgrade", "\u5F53\u573A\u63D0\u6863\u7EED\u7EA6\uFF1A\u5347\u81F3\u300C" + tierLabel(wantTier) + "\uFF08" + (wantWage / 10).toFixed(0) + " \u4E07/\u8F6E\uFF09\u300D\u5E76\u5EF6\u7B7E 2 \u5B63\uFF080 \u7B7E\u5B57\u8D39 \xB7 \u4EA4\u60C5 +1\uFF09"],
    ["soothe", "\u8BDA\u6073\u5B89\u629A\uFF1A\u4EE5\u4EA4\u60C5/\u4E89\u51A0\u524D\u666F\u7A33\u4F4F\u672C\u5B63\uFF08" + (canSoothe ? "\u5F53\u524D\u4EA4\u60C5/\u6392\u540D\u8FBE\u6807\uFF0C\u53EF\u5148\u6309\u539F\u85AA\u62FC\u5B8C\u672C\u5B63" : "\u5F53\u524D\u4EA4\u60C5\u4E0E\u6392\u540D\u504F\u5F31\uFF0C\u5B89\u629A\u53EF\u80FD\u6536\u6548\u6709\u9650") + "\uFF09"],
    ["hold", "\u6309\u539F\u5408\u540C\u6267\u884C\uFF0C\u6682\u4E0D\u6DA8\u85AA\uFF08\u4EA4\u60C5 \u22121\uFF0C\u7403\u5458\u5C06\u6302\u300C\u6E34\u671B\u52A0\u85AA\u300D\u4E0D\u6EE1\u6807\u8BB0\uFF09"]
  ], body = p.name + "\uFF08\u8BC4\u5206 " + rating(p) + " \xB7 \u5F53\u524D\u6301 " + tierLabel(curTier) + " " + (a.wageK / 10).toFixed(0) + " \u4E07/\u8F6E\u5408\u540C\uFF09\u5DF2\u6210\u957F\u4E3A\u7403\u961F\u7EDD\u5BF9\u6838\u5FC3\uFF0C\u5E0C\u671B\u83B7\u5F97\u4E0E\u5176\u8EAB\u4EF7\u5339\u914D\u7684\u300C" + tierLabel(wantTier) + "\uFF08" + (wantWage / 10).toFixed(0) + " \u4E07/\u8F6E\uFF09\u300D\u5408\u540C\u3002";
  return s.inbox.unshift({
    day: s.day,
    id: id2,
    story: "wage_ask",
    read: !1,
    uid,
    wantTier,
    wantWage,
    canSoothe,
    choices,
    title: "\u6838\u5FC3\u85AA\u6863\u8BC9\u6C42 \xB7 " + p.name + "\u6E34\u671B\u5339\u914D\u8EAB\u4EF7",
    body
  }), id2;
}
function promptRelegationPacts(s) {
  let w = s.world;
  if (!ensureClubVault(s, s.club) || !s.relegatedThisSeason) return [];
  let newDiv = divOfClub(s, s.club), highTierCut = newDiv >= 2 ? 2 : 1, highCores = roster(s, s.club).filter((p) => {
    let a = w.contracts[p.id];
    return a && !retiring(s, p) && !a.leaveAtEnd && contractTier(a.wageK) <= highTierCut;
  }).sort((a, b) => rating(b) - rating(a));
  if (!highCores.length) return [];
  let created = [], loyal = highCores.find((p) => rel53(s, p.id, w.managerId) >= 2);
  if (loyal) {
    let a = w.contracts[loyal.id], curTier = contractTier(a.wageK), cutTier = Math.min(3, curTier + 1), cutWage = playerTierWage(cutTier), id2 = "rel-loyal-" + s.season + "-" + loyal.id;
    s.inbox.some((m) => m.id === id2) || (s.inbox.unshift({
      day: s.day,
      id: id2,
      story: "relegation_pact",
      kind: "loyal",
      uid: loyal.id,
      cutTier,
      cutWage,
      read: !1,
      title: "\u60A3\u96BE\u89C1\u771F\u60C5 \xB7 " + loyal.name + "\u4E3B\u52A8\u8BF7\u7F28\u964D\u85AA\u7559\u961F",
      body: "\u7403\u961F\u964D\u5165" + divLabel(newDiv) + "\u540E\u5546\u4E1A\u5927\u76D8\u7F29\u6C34\uFF0C" + loyal.name + "\uFF08\u5F53\u524D" + tierLabel(curTier) + " " + (a.wageK / 10).toFixed(0) + " \u4E07/\u8F6E\uFF0C\u4E0E\u4F60\u4EA4\u60C5 +2\uFF09\u4E3B\u52A8\u6572\u5F00\u529E\u516C\u5BA4\u95E8\uFF1A\u201C\u6559\u7EC3\uFF0C\u964D\u7EA7\u4E0D\u662F\u7EC8\u70B9\uFF01\u53EA\u8981\u60A8\u8FD8\u5E26\u7740\u7403\u961F\uFF0C\u6211\u613F\u81EA\u964D\u4E00\u6863\u85AA\u6C34\u81F3\u300C" + tierLabel(cutTier) + "\uFF08" + (cutWage / 10).toFixed(0) + " \u4E07/\u8F6E\uFF09\u300D\uFF0C\u966A\u60A8\u628A\u7403\u961F\u91CD\u65B0\u6740\u56DE\u4E0A\u7EA7\u8054\u8D5B\uFF01\u201D",
      choices: [
        ["accept_cut", "\u611F\u52A8\u63A5\u7EB3\uFF1A\u964D\u4E00\u6863\u81F3\u300C" + tierLabel(cutTier) + "\uFF08" + (cutWage / 10).toFixed(0) + " \u4E07/\u8F6E\uFF09\u300D\u5E76\u80A9\u51B2\u7EA7\uFF08\u7ACB\u523B\u51CF\u85AA \xB7 \u4EA4\u60C5 +1\uFF09"],
        ["keep_full", "\u8C22\u7EDD\u597D\u610F\uFF1A\u6309\u539F\u5408\u540C\u7167\u5E38\u53D1\u85AA\uFF08\u5B88\u4FE1\u53E3\u7891 +1 \xB7 \u85AA\u8D44\u7167\u65E7\uFF09"]
      ]
    }), created.push(id2));
  }
  let rest = highCores.find((p) => p.id !== loyal?.id && rel53(s, p.id, w.managerId) < 2);
  if (rest) {
    let a = w.contracts[rest.id], id2 = "rel-exit-" + s.season + "-" + rest.id;
    s.inbox.some((m) => m.id === id2) || (s.inbox.unshift({
      day: s.day,
      id: id2,
      story: "relegation_pact",
      kind: "exit",
      uid: rest.id,
      read: !1,
      title: "\u964D\u7EA7\u53BB\u7559\u6289\u62E9 \xB7 " + rest.name + "\u5E0C\u671B\u6302\u724C\u5BFB\u6C42\u9876\u7EA7\u821E\u53F0",
      body: "\u964D\u5165" + divLabel(newDiv) + "\u540E\uFF0C\u961F\u5185\u9AD8\u85AA\u6838\u5FC3 " + rest.name + "\uFF08\u8BC4\u5206 " + rating(rest) + " \xB7 " + tierLabel(contractTier(a.wageK)) + " " + (a.wageK / 10).toFixed(0) + " \u4E07/\u8F6E\uFF09\u5411\u4F60\u5766\u8BDA\uFF1A\u201C\u6211\u60F3\u7EE7\u7EED\u5728\u66F4\u9AD8\u7EA7\u522B\u8E22\u7403\uFF0C\u4E14\u4FF1\u4E50\u90E8\u5927\u76D8\u7F29\u6C34\u540E\u6211\u7684\u9AD8\u85AA\u4E5F\u662F\u8D1F\u62C5\u3002\u82E5\u60A8\u540C\u610F\u5C06\u6211\u6302\u724C\uFF0C\u65E2\u80FD\u5E2E\u7403\u961F\u5957\u73B0\u4E00\u7B14\u53EF\u8DE8\u5B63\u7559\u5B58\u7684\u8F6C\u4F1A\u8D39\uFF0C\u6211\u4E5F\u597D\u805A\u597D\u6563\u3002\u201D",
      choices: [
        ["list_sell", "\u987A\u6C34\u63A8\u821F\uFF1A\u5C06\u5176\u52A0\u5165\u6302\u724C\u51FA\u552E\uFF08\u4FDD\u4F4F\u4EA4\u60C5 \xB7 \u590F\u7A97\u5373\u6536\u5916\u961F\u771F\u91D1\u62A5\u4EF7\u4E14\u514D\u89E3\u7EA6\u8D54\u4ED8\uFF09"],
        ["force_stay", "\u5F3A\u7559\u5E26\u961F\u51B2\u7EA7\uFF1A\u62D2\u7EDD\u6302\u724C\uFF0C\u9760\u4ED6\u964D\u7EF4\u6253\u51FB\uFF08\u4EA4\u60C5 \u22121 \xB7 \u7EE7\u7EED\u627F\u62C5\u9AD8\u85AA\uFF09"]
      ]
    }), created.push(id2));
  }
  return created;
}

// src/game/competition/market-ai.js
function pickAiReplacement(s, clubId, p) {
  let w = s.world;
  return roster(s, clubId).filter((x) => isKeeper(x) === isKeeper(p) && w.contracts[x.id]?.since < s.season).sort((a, b) => buyoutCost(s, a.id) - buyoutCost(s, b.id) || rating(a) - rating(b))[0] || roster(s, clubId).filter((x) => isKeeper(x) === isKeeper(p)).sort((a, b) => rating(a) - rating(b))[0];
}
function refreshAiListings(s) {
  let w = s.world;
  for (let t of w.clubs) {
    if (t.id === s.club) continue;
    ensureClubVault(s, t.id);
    let remPay = remainingLeagueRounds(s) * clubWeeklyPayroll(s, t.id), projected = t.cash + remainingGuaranteedIncome(s, t.id) - remPay;
    for (let p of roster(s, t.id)) {
      let a = w.contracts[p.id];
      if (!a || retiring(s, p) || s.season - (a.signedSeason ?? a.since ?? 0) < 1) continue;
      let curT = contractTier(a.wageK), wantT = playerTargetTier(p);
      if (curT === 3 && wantT === 1 || curT === 2 && wantT === 1 && rating(p) >= 80) {
        let wantW = playerTierWage(wantT), delta = wantW - (a.wageK || 0);
        canAffordWithWage(s, t.id, 0, delta) ? (a.wageK = wantW, a.tier = wantT, a.signedSeason = s.season, a.until = Math.max(a.until, s.season + 1), delete a.wageUnhappy) : a.wageUnhappy = !0;
      }
    }
    let cands = roster(s, t.id).filter((p) => !isKeeper(p) && !retiring(s, p) && (projected < 0 || w.contracts[p.id]?.wageUnhappy || !isClubStar(s, t.id, p.id) && w.contracts[p.id]?.since < s.season)).sort((a, b) => {
      let uA = w.contracts[a.id]?.wageUnhappy ? 1 : 0, uB = w.contracts[b.id]?.wageUnhappy ? 1 : 0;
      return uA !== uB ? uB - uA : projected < 0 ? w.contracts[b.id].wageK - w.contracts[a.id].wageK || years(s, b) - years(s, a) : w.contracts[b.id].wageK - rating(b) * 1.3 - (w.contracts[a.id].wageK - rating(a) * 1.3);
    });
    t.listed = cands.slice(0, 2).map((p) => p.id);
  }
}
function generateUserMarketOffers(s, windowKind = "summer") {
  let w = s.world, myT = ensureClubVault(s, s.club);
  s.offers = (s.offers || []).filter((o) => myT.shirts.includes(o.uid) && o.window === windowKind);
  let rng = random(s, "user-offers/" + windowKind + "/" + (myT.listed?.length || 0)), dirBoost = (w.people[myT.staff?.[1]?.id] || myT.staff?.[1])?.trait === "network" ? 1.08 : 1;
  for (let uid of myT.listed || []) {
    let p = w.people[uid];
    if (!p || retiring(s, p) || s.offers.some((o) => o.uid === uid && o.kind === "listed")) continue;
    let pR = rating(p), suitors = [];
    for (let c of w.clubs) {
      if (c.id === s.club) continue;
      ensureClubVault(s, c.id);
      let outP = pickAiReplacement(s, c.id, p);
      if (!outP || pR <= rating(outP)) continue;
      let mult = (0.8 + rng() * 0.22) * dirBoost, fee = Math.max(250, Math.round(price(s, p) * mult / 10) * 10), bBuyout = buyoutCost(s, outP.id), wageDelta = fairWage(s, p) - (w.contracts[outP.id]?.wageK || 0);
      canAffordWithWage(s, c.id, fee + bBuyout, wageDelta) && suitors.push({ clubId: c.id, fee, need: pR - rating(outP) });
    }
    suitors.sort((a, b) => b.fee - a.fee || b.need - a.need);
    for (let st of suitors.slice(0, 2)) {
      let oid = "off-list-" + s.season + "-" + windowKind + "-" + uid + "-" + st.clubId;
      s.offers.some((o) => o.id === oid) || s.offers.push({
        id: oid,
        kind: "listed",
        window: windowKind,
        uid,
        buyerClub: st.clubId,
        fee: st.fee,
        note: w.clubs[st.clubId].name + " \u770B\u4E2D\u6302\u724C\u4E2D\u7684 " + p.name + "\uFF0C\u613F\u4EE5 " + (st.fee / 10).toFixed(1) + " \u4E07\u771F\u91D1\u767D\u94F6\u4E00\u53E3\u4EF7\u6C42\u8D2D\uFF080 \u89E3\u7EA6\u8D54\u507F\uFF0C\u5165\u8D26\u53EF\u8DE8\u5B63\u5356\u4EBA\u7559\u5B58\uFF09\u3002"
      });
    }
  }
  let existingPoach = s.offers.filter((o) => o.kind === "poach").length;
  if (existingPoach < 2) {
    let stars = roster(s, s.club).filter((p) => !retiring(s, p) && !(myT.listed || []).includes(p.id) && !s.offers.some((o) => o.uid === p.id)).filter((p) => w.contracts[p.id]?.wageUnhappy || rating(p) >= 72 || (s.stats?.[p.id]?.goals || 0) >= 4 || (s.stats?.[p.id]?.assists || 0) >= 4).sort((a, b) => (w.contracts[b.id]?.wageUnhappy ? 12 : 0) + rating(b) + (s.stats?.[b.id]?.goals || 0) * 1.5 - ((w.contracts[a.id]?.wageUnhappy ? 12 : 0) + rating(a) + (s.stats?.[a.id]?.goals || 0) * 1.5)).slice(0, 3), added = existingPoach;
    for (let p of stars) {
      if (added >= 2) break;
      let isUnhappy = !!w.contracts[p.id]?.wageUnhappy, buyers = w.clubs.filter((c) => c.id !== s.club && (c.target <= 5 || spendableCash(s, c.id) >= price(s, p) * 1.1)).sort((a, b) => spendableCash(s, b.id) - spendableCash(s, a.id));
      for (let bClub of buyers) {
        let outP = pickAiReplacement(s, bClub.id, p);
        if (!outP || rating(p) < rating(outP) + 2) continue;
        let prem = (1.08 + rng() * 0.2) * dirBoost, fee = Math.max(400, Math.round(price(s, p) * prem / 10) * 10), bBuyout = buyoutCost(s, outP.id), wageDelta = fairWage(s, p) - (w.contracts[outP.id]?.wageK || 0);
        if (!canAffordWithWage(s, bClub.id, fee + bBuyout, wageDelta) || !isUnhappy && rng() > 0.68) continue;
        let oid = "off-poach-" + s.season + "-" + windowKind + "-" + p.id + "-" + bClub.id;
        s.offers.push({
          id: oid,
          kind: "poach",
          window: windowKind,
          uid: p.id,
          buyerClub: bClub.id,
          fee,
          note: bClub.name + (isUnhappy ? " \u83B7\u6089 " + p.name + " \u5BF9\u5F53\u524D\u85AA\u6863\u4E0D\u6EE1\uFF0C\u8D81\u673A\u5F00\u51FA " : " \u5F3A\u52BF\u62A5\u4EF7 ") + (fee / 10).toFixed(1) + " \u4E07\u6EA2\u4EF7\u6316\u89D2\u6838\u5FC3 " + p.name + "\uFF01\u6210\u4EA4\u8FDB\u5356\u4EBA\u7559\u5B58\uFF0C\u5F3A\u7559\u53EF\u80FD\u5F71\u54CD\u5FC3\u6001\u3002"
        }), note(s, "poach-mail-" + oid, "\u8C6A\u95E8\u91CD\u91D1\u6316\u89D2 \xB7 " + p.name, bClub.name + " \u5411\u6211\u65B9\u6838\u5FC3 " + p.name + " \u53D1\u6765 " + (fee / 10).toFixed(1) + " \u4E07\u6EA2\u4EF7\u8F6C\u4F1A\u62A5\u4EF7\uFF01\u8BF7\u524D\u5F80\u300C\u8F6C\u4F1A\u4E0E\u4FF1\u4E50\u90E8 \u2192 \u5F15\u63F4\u5E02\u573A\u300D\u51B3\u5B9A\u63A5\u53D7\u5957\u73B0\u6216\u5F3A\u786C\u7559\u4EBA\u3002", null, { uid: p.id }), pushBuzz2(s, { kind: "media", author: "\u7EFF\u8335\u591C\u8BDD", tag: "\u6316\u89D2\u4F20\u95FB", uid: p.id, club: bClub.id, text: "\u3010\u8F6C\u4F1A\u70ED\u95FB\u3011" + bClub.name + "\u76EF\u4E0A\u4E86" + myT.name + "\u5927\u5C06" + p.name + "\uFF0C\u5DF2\u9001\u4E0A " + (fee / 10).toFixed(1) + " \u4E07\u91CD\u91D1\u62A5\u4EF7\uFF01" }), added++;
        break;
      }
    }
  }
  if (windowKind === "winter") {
    let expiring = roster(s, s.club).filter((p) => {
      let a = w.contracts[p.id];
      return a && a.until <= s.season && !a.leaveAtEnd && !retiring({ season: s.season + 1 }, p) && rating(p) >= 68;
    });
    if (expiring.length) {
      let names = expiring.slice(0, 4).map((p) => p.name + "\uFF08" + rating(p) + "\uFF09").join("\u3001");
      note(s, "bosman-warn-" + s.season, "\u51AC\u7A97\u5408\u540C\u5E74\u9884\u8B66 \xB7 \u5916\u961F\u63A5\u89E6\u514D\u7B7E", names + " \u7684\u5408\u540C\u5C06\u4E8E\u672C\u5B63\u672B\u5230\u671F\uFF0C\u5DF2\u6709\u591A\u652F\u5916\u961F\u5F00\u59CB\u8BD5\u63A2\u514D\u7B7E\u3002\u8BF7\u8D81\u51AC\u7A97\u5728\u300C\u9635\u5BB9\u4E0E\u6218\u672F\u300D\u4E3A\u5176\u4E00\u53E3\u4EF7\u7EED\u7EA6\uFF0C\u6216\u6302\u724C\u6298\u4EF7\u5957\u73B0\u8FDB\u5356\u4EBA\u7559\u5B58\uFF0C\u907F\u514D\u5B63\u672B\u4EBA\u8D22\u4E24\u7A7A\u3002", null, { uid: expiring[0].id });
    }
  }
  return s.offers;
}
function runAiTransferWindow(s, windowKind = "summer") {
  let w = s.world;
  refreshAiListings(s);
  let rng = random(s, "ai-market/" + windowKind), aiIds = w.clubs.map((t) => t.id).filter((id2) => id2 !== s.club), buyers = aiIds.slice().sort((a, b) => spendableCash(s, b) - spendableCash(s, a)), dealtPlayers = /* @__PURE__ */ new Set(), clubToClubDeals = 0, freeDeals = 0, bosmanDeals = 0, maxAiDeals = w.clubs.length > 10 ? 6 : 4;
  for (let buyerId of buyers) {
    if (clubToClubDeals >= maxAiDeals) break;
    let buyer = ensureClubVault(s, buyerId), buyerDiv = buyer.div ?? Math.floor(buyerId / 10);
    if (spendableCash(s, buyerId) < (buyerDiv === 2 ? 700 : buyerDiv === 1 ? 1100 : 1600) || rng() > 0.68) continue;
    let outP = roster(s, buyerId).filter((p2) => !isKeeper(p2) && w.contracts[p2.id]?.since < s.season).sort((a, b) => rating(a) + buyoutCost(s, a.id) / 220 - (rating(b) + buyoutCost(s, b.id) / 220))[0];
    if (!outP) continue;
    let targetGroup = group2(outP), bBuyout = buyoutCost(s, outP.id), cands = [];
    for (let sellerId2 of aiIds) {
      if (sellerId2 === buyerId) continue;
      let seller2 = club(s, sellerId2), sellerDiv = seller2.div ?? Math.floor(sellerId2 / 10);
      for (let uid of seller2.shirts) {
        if (dealtPlayers.has(uid)) continue;
        let p2 = w.people[uid];
        if (!p2 || group2(p2) !== targetGroup || retiring(s, p2) || rating(p2) < rating(outP) + 3) continue;
        let listed = seller2.listed?.includes(uid);
        if (buyerDiv > sellerDiv && !listed && years(s, p2) < 32 && (w.contracts[uid]?.until ?? s.season) > s.season || !listed && buyerDiv === sellerDiv && isClubStar(s, sellerId2, uid) && buyer.target > seller2.target + 1) continue;
        let fee2 = calcTransferFee(s, p2, buyerId), wageDelta = fairWage(s, p2) - (w.contracts[outP.id]?.wageK || 0);
        wageDelta > 0 && (buyer.wageBill || 0) + wageDelta * 18 > ((buyer.basePool || 0) + (buyer.midPool || 0)) * 0.9 || canAffordWithWage(s, buyerId, fee2 + bBuyout, wageDelta) && cands.push({ p: p2, sellerId: sellerId2, fee: fee2, gain: rating(p2) - rating(outP), listed });
      }
    }
    if (!cands.length) continue;
    cands.sort((a, b) => b.gain + (b.listed ? 2 : 0) - (a.gain + (a.listed ? 2 : 0)) || a.fee - b.fee);
    let pick = cands[0], { p, sellerId, fee } = pick, seller = ensureClubVault(s, sellerId), sellerFill = w.free.map((k) => w.people[k]).filter((v) => group2(v) === group2(p) && !retiring(s, v)).sort((x, y) => fairWage(s, x) - fairWage(s, y) || rating(y) - rating(x))[0] || scout(s, group2(p), "market", 0, seller.div ?? 0);
    if (!transferClubCash(s, buyerId, sellerId, "\u5F15\u8FDB " + p.name + "\uFF08\u4ECE" + seller.name + "\uFF09", "\u8F6C\u51FA " + p.name + "\uFF08\u5356\u7ED9" + buyer.name + "\uFF09", fee)) continue;
    bBuyout > 0 && spendClubCash(s, buyerId, "buyout", "\u89E3\u7EA6\u8D54\u507F \xB7 " + outP.name, bBuyout);
    let buyerNum = shirtOf2(s, buyerId, outP.id), sellerNum = shirtOf2(s, sellerId, p.id);
    sign(s, sellerId, p.id, sellerFill, fairWage(s, sellerFill), 2, sellerNum), seller.listed = (seller.listed || []).filter((x) => x !== p.id), release(s, outP), sign(s, buyerId, outP.id, p, fairWage(s, p), 3, buyerNum), buyer.listed = (buyer.listed || []).filter((x) => x !== outP.id), dealtPlayers.add(p.id), dealtPlayers.add(outP.id), syncClubEconomyFields(s, buyerId), syncClubEconomyFields(s, sellerId), memory(s, p.id, "\u4EE5 " + (fee / 10).toFixed(1) + " \u4E07\u8F6C\u4F1A\u8D39\u4ECE" + seller.name + "\u52A0\u76DF" + buyer.name), memory(s, outP.id, "\u79BB\u5F00" + buyer.name + "\u8FDB\u5165\u81EA\u7531\u5E02\u573A"), eventLog(s, buyerId, "\u8F6C\u4F1A", p.id, "\u4EE5 " + (fee / 10).toFixed(1) + " \u4E07\u4ECE" + seller.name + "\u7B7E\u4E0B" + p.name), eventLog(s, sellerId, "\u8F6C\u4F1A", p.id, "\u4EE5 " + (fee / 10).toFixed(1) + " \u4E07\u5C06" + p.name + "\u51FA\u552E\u7ED9" + buyer.name), (fee >= 2200 || rating(p) >= 76) && pushBuzz2(s, { kind: "media", author: "\u8DB3\u575B\u98CE\u5411\u6807", tag: "\u91CD\u78C5\u8F6C\u4F1A", uid: p.id, club: buyerId, text: "\u3010\u8054\u76DF\u5B98\u5BA3\u3011" + buyer.name + "\u8C6A\u63B7 " + (fee / 10).toFixed(1) + " \u4E07\u4ECE" + seller.name + "\u7B7E\u4E0B" + p.name + "\uFF08" + rating(p) + "\u5206\uFF09\uFF0C\u5F15\u7206\u672C\u7A97\u8F6C\u4F1A\u5E02\u573A\uFF01" }), Array.isArray(s.shortlist) && s.shortlist.includes(p.id) && note(s, "sl-move-" + s.season + "-" + windowKind + "-" + p.id, "\u5F15\u63F4\u76EE\u6807\u52A8\u6001 \xB7 " + p.name, "\u4F60\u5F15\u63F4\u76EE\u6807\u6E05\u5355\u4E2D\u7684 " + p.name + " \u5DF2\u88AB " + buyer.name + " \u4EE5 " + (fee / 10).toFixed(1) + " \u4E07\u4ECE " + seller.name + " \u4E70\u8D70\uFF08\u4ECD\u4FDD\u7559\u5728\u6E05\u5355\u4E2D\uFF09\u3002", null, { uid: p.id }), clubToClubDeals++;
  }
  let maxFreeDeals = w.clubs.length > 10 ? 6 : 3;
  for (let buyerId of aiIds) {
    if (freeDeals >= maxFreeDeals) break;
    if (rng() > 0.48) continue;
    let buyer = ensureClubVault(s, buyerId), outP = roster(s, buyerId).filter((p) => w.contracts[p.id]?.since < s.season).sort((a, b) => buyoutCost(s, a.id) - buyoutCost(s, b.id) || rating(a) - rating(b))[0];
    if (!outP) continue;
    let fa = w.free.map((id2) => w.people[id2]).filter((p) => group2(p) === group2(outP) && !retiring(s, p) && rating(p) >= rating(outP) + 5).sort((a, b) => rating(b) - rating(a))[0];
    if (!fa) continue;
    let bBuyout = buyoutCost(s, outP.id), salary = fairWage(s, fa), wageDelta = salary - (w.contracts[outP.id]?.wageK || 0);
    if (!canAffordWithWage(s, buyerId, bBuyout, wageDelta)) continue;
    bBuyout > 0 && spendClubCash(s, buyerId, "buyout", "\u89E3\u7EA6\u8D54\u507F \xB7 " + outP.name, bBuyout);
    let oldNum = shirtOf2(s, buyerId, outP.id);
    release(s, outP), sign(s, buyerId, outP.id, fa, salary, 2, oldNum), syncClubEconomyFields(s, buyerId), memory(s, outP.id, "\u4E0E" + buyer.name + "\u89E3\u7EA6\u79BB\u961F"), memory(s, fa.id, "\u81EA\u7531\u52A0\u76DF" + buyer.name, outP.id), eventLog(s, buyerId, "\u7B7E\u7EA6", fa.id, "\u81EA\u7531\u7B7E\u4E0B" + fa.name + "\u63A5\u66FF" + outP.name), Array.isArray(s.shortlist) && s.shortlist.includes(fa.id) && (note(s, "sl-taken-" + s.season + "-" + fa.id, "\u5F15\u63F4\u76EE\u6807\u52A8\u6001 \xB7 " + fa.name, "\u4F60\u5F15\u63F4\u76EE\u6807\u6E05\u5355\u4E2D\u7684\u81EA\u7531\u7403\u5458 " + fa.name + " \u5DF2\u88AB " + buyer.name + " \u62A2\u5148\u7B7E\u4E0B\u3002", null, { uid: fa.id }), pushBuzz2(s, { kind: "media", author: "\u4F53\u575B\u98CE\u5411\u6807", tag: "\u76EE\u6807\u52A8\u6001", uid: fa.id, club: buyerId, text: "\u3010\u62A2\u4EBA\u52A8\u6001\u3011" + buyer.name + "\u62A2\u5148\u81EA\u7531\u7B7E\u4E0B " + fa.name + "\u3002" })), freeDeals++;
  }
  if (windowKind === "winter") {
    s.preContracts ??= [];
    let maxBosman = w.clubs.length > 10 ? 4 : 2;
    for (let buyerId of buyers) {
      if (bosmanDeals >= maxBosman) break;
      if (rng() > 0.55) continue;
      let outExp = roster(s, buyerId).find((p) => !isKeeper(p) && !retiring(s, p) && (w.contracts[p.id]?.until ?? s.season) <= s.season && !s.preContracts.some((x) => x.toClub === buyerId && x.outId === p.id));
      if (!outExp) continue;
      let target2 = aiIds.filter((cid) => cid !== buyerId).flatMap((cid) => roster(s, cid).map((p) => ({ p, fromClub: cid }))).filter(({ p }) => group2(p) === group2(outExp) && !retiring({ season: s.season + 1 }, p) && (w.contracts[p.id]?.until ?? s.season) <= s.season && rating(p) >= rating(outExp) + 3 && !s.preContracts.some((x) => x.id === p.id)).sort((a, b) => rating(b.p) - rating(a.p))[0];
      if (!target2) continue;
      let targetWage = fairWage(s, target2.p), wageDelta = targetWage - (w.contracts[outExp.id]?.wageK || 0);
      canAffordWithWage(s, buyerId, 0, wageDelta) && (s.preContracts.push({
        id: target2.p.id,
        fromClub: target2.fromClub,
        toClub: buyerId,
        outId: outExp.id,
        wageK: targetWage,
        season: s.season + 1
      }), pushBuzz2(s, { kind: "media", author: "\u8DB3\u575B\u98CE\u5411\u6807", tag: "\u51AC\u7A97\u514D\u7B7E", uid: target2.p.id, club: buyerId, text: "\u3010\u514D\u7B7E\u9884\u8BA2\u3011" + club(s, buyerId).name + "\u51AC\u7A97\u63D0\u524D\u514D\u7B7E\u9501\u5B9A" + club(s, target2.fromClub).name + "\u5408\u540C\u5E74\u5927\u5C06" + target2.p.name + "\uFF0C\u4E0B\u5B63 0 \u8F6C\u4F1A\u8D39\u62A5\u5230\uFF01" }), Array.isArray(s.shortlist) && s.shortlist.includes(target2.p.id) && note(s, "sl-bosman-" + s.season + "-" + target2.p.id, "\u5F15\u63F4\u76EE\u6807\u5DF2\u88AB\u514D\u7B7E\u9884\u7B7E \xB7 " + target2.p.name, "\u4F60\u5173\u6CE8\u6E05\u5355\u4E2D\u7684\u5408\u540C\u5E74\u7403\u5458 " + target2.p.name + " \u5DF2\u88AB " + club(s, buyerId).name + " \u62A2\u5148\u5B8C\u6210\u4E0B\u5B63\u514D\u7B7E\u9884\u7B7E\u3002", null, { uid: target2.p.id }), bosmanDeals++);
    }
  }
  if (windowKind === "summer")
    for (let cid of aiIds) {
      let t = ensureClubVault(s, cid);
      if (spendableCash(s, cid) < 1800) continue;
      let lowStaff = (t.staff || []).map((m) => w.people[m.id] || m).filter((m) => m && m.level < 9).sort((a, b) => a.level - b.level)[0];
      if (!lowStaff) continue;
      let cost = 450 + lowStaff.level * 75, wageDelta = staffWeeklyWage({ level: lowStaff.level + 1 }) - staffWeeklyWage(lowStaff);
      canAffordWithWage(s, cid, cost, wageDelta) && spendClubCash(s, cid, "staff_ops", "\u804C\u5458\u6DF1\u9020\u8FDB\u4FEE \xB7 " + lowStaff.name, cost).ok && (lowStaff.level = Math.min(10, lowStaff.level + 1), lowStaff.fame = (lowStaff.fame || 30) + 4, t.staff[lowStaff.role] = lowStaff, syncClubEconomyFields(s, cid));
    }
  return { clubToClubDeals, freeDeals, bosmanDeals };
}
function openTransferWindow(s, windowKind = "summer") {
  let ai = runAiTransferWindow(s, windowKind), offers = generateUserMarketOffers(s, windowKind);
  return { ai, offers };
}

// src/game/competition/director.js
var YOUTH_GROUPS = [0, 1, 2, 2, 3];
function populateYouth(s, onlyClubs = null) {
  let w = s.world, targets2 = onlyClubs || w.clubs;
  for (let t of targets2) {
    let div = divOfClub(s, t.id);
    t.youth = [];
    for (let g of YOUTH_GROUPS) {
      let p = scout(s, g, "youth", 0, div);
      p.originYouthClub = t.id, w.contracts[p.id] = { club: null, youthClub: t.id, job: "player", wageK: 0, tier: 3, until: s.season, signedSeason: s.season }, t.youth.push(p.id);
    }
  }
}
function buildDivisionOrder(s, previous, div) {
  let cids = clubsInDiv(s, div);
  if (!previous) return cids.slice().sort((a, b) => s.strength[a] - s.strength[b] || b - a);
  let prevTables = s.history.at(-1)?.tables, prevTable = Array.isArray(prevTables?.[div]) ? prevTables[div] : div === 0 ? s.history.at(-1)?.table : null, prevRank = new Map((prevTable || []).map((r, i) => [r.club, i + 1])), prevDivMap = /* @__PURE__ */ new Map();
  return Array.isArray(prevTables) && prevTables.forEach((rows, d) => rows.forEach((r) => prevDivMap.set(r.club, d))), cids.slice().sort((a, b) => {
    let pa = prevDivMap.get(a) ?? div, pb = prevDivMap.get(b) ?? div, bandA = pa > div ? 0 : pa === div ? 1 : 2, bandB = pb > div ? 0 : pb === div ? 1 : 2;
    return bandA !== bandB ? bandA - bandB : bandA === 1 ? (prevRank.get(b) ?? 5) - (prevRank.get(a) ?? 5) || a - b : (s.strength[a] ?? 0) - (s.strength[b] ?? 0) || a - b;
  });
}
function resolveDivisionEntrants(s, previous, div, divQueue) {
  let w = s.world, cids = clubsInDiv(s, div), prevYouth = previous ? cids.flatMap((cid) => w.clubs[cid]?.youth || []) : [];
  if (prevYouth.length === 50) {
    for (let uid of prevYouth) {
      let a = w.contracts[uid], p = w.people[uid];
      a && (a.club = null, delete a.youthClub, a.wageK = 20, a.tier = 3, a.until = s.season);
      let st = previous.stats?.[uid];
      if (p && st?.games) {
        let clubs2 = Object.keys(st.teams || {}).map(Number);
        p.youthCaps = { season: previous.season, club: clubs2[0] ?? p.originYouthClub ?? cids[0], games: st.games, goals: st.goals, assists: st.assists };
      }
    }
    return prevYouth;
  }
  for (let uid of prevYouth)
    w.people[uid] && (delete w.people[uid], delete w.contracts[uid]);
  let gks = divQueue.slice(0, 50).filter((x) => x.keeper).length, size = Math.max(gks, Math.min(10, 50 - divQueue.slice(0, 50).length + gks));
  return Array.from({ length: 50 }, (_, i) => {
    let p = scout(s, i < size ? 0 : 1 + i % 3, "draft", 0, div);
    return p.originYouthClub = cids[i % cids.length], p.id;
  });
}
function autoRunDivisionDraft(s, div, queue, entrants) {
  let w = s.world, pool = [...entrants], pickedIds = /* @__PURE__ */ new Set();
  for (let k of queue) {
    let opts = pool.filter((id2) => group2(w.people[id2]) === 0 == !!k.keeper).sort((a, b) => rating(w.people[b]) - rating(w.people[a])), chosen = null, extra = !1;
    if (opts.length) {
      let preferred = group2(w.people[k.out]);
      chosen = opts.slice(0, 7).find((id2) => group2(w.people[id2]) === preferred) || opts[0], pool = pool.filter((id2) => id2 !== chosen);
    } else
      extra = !0, chosen = w.free.find((id2) => group2(w.people[id2]) === 0 == !!k.keeper && !retiring(s, w.people[id2]) && !pickedIds.has(id2)) || scout(s, k.keeper ? 0 : 1 + k.round % 3, "market", 0, div).id;
    pickedIds.add(chosen);
    let t = club(s, k.c), p = w.people[chosen], old = w.people[k.out], wasRetiring = retiring(s, old), reason = wasRetiring ? "\u9000\u5F79" : "\u5408\u7EA6\u7ED3\u675F", oldNum = shirtOf2(s, k.c, old.id);
    memory(s, old.id, t.name + " \xB7 " + reason), release(s, old, wasRetiring), sign(s, k.c, old.id, p, extra ? fairWage(s, p) : 20, 3, oldNum), p.draftYear = extra ? null : s.season, wasRetiring && transitionRetiringPlayer(s, old, k.c);
  }
  let sortedRem = pool.sort((a, b) => rating(w.people[b]) - rating(w.people[a]));
  for (let id2 of sortedRem.slice(0, 8)) w.free.push(id2);
  for (let id2 of sortedRem.slice(8))
    delete w.people[id2], delete w.contracts[id2];
}
function beginCareer(s, previous) {
  let w = s.world;
  if (s.career63 = !0, w.free ??= [], w.bonds ??= {}, w.changes ??= [], w.sequence ??= 0, w.alumni ??= {}, w.parallel ??= !0, s.requests = [], s.arcs = [], s.news = [], s.points = s.allowance = Math.min(100, s.manager.prestige), !previous)
    for (let t of w.clubs) {
      let team = roster(s, t.id);
      for (let [i, p] of team.entries()) initPlayer(s, p, t.id, i + 1);
    }
  for (let t of w.clubs) setup(s, t);
  let divs = w.clubs.length > 10 ? [0, 1, 2] : [0], mode = w.mode || "tiered";
  for (let d of divs) {
    let divClubs = clubsInDiv(s, d).map((id2) => w.clubs[id2]), cfg = divPoolCfg(d), baseMap = allocateDivisionBasePools(divClubs, d, mode), minMid = Math.round(cfg.mid * cfg.minShare), maxMid = Math.round(cfg.mid * cfg.maxShare), midMap = previous && divClubs.every((t) => Number.isInteger(t.nextMidPool) && t.nextMidPool >= minMid && t.nextMidPool <= maxMid) && divClubs.reduce((a, t) => a + t.nextMidPool, 0) === cfg.mid ? new Map(divClubs.map((t) => [t.id, t.nextMidPool])) : allocateDivisionMidPools(s, d);
    for (let t of divClubs)
      t.basePool = baseMap.get(t.id), t.midPool = midMap.get(t.id), delete t.nextMidPool, t.basePaid = 0, t.midPaid = 0, creditOpeningPoolAdvance(s, t.id, 40);
  }
  previous && applySeasonPreContracts(s, previous);
  let holes = /* @__PURE__ */ new Map();
  for (let t of w.clubs) {
    let c = t.id, missing = [];
    holes.set(c, missing);
    let team = roster(s, c), clubCap = Math.round(((t.basePool || 16e3) + (t.midPool || 12e3) + (t.salesCash || 0) * 0.4) * 0.94), projAnnualPay = (t.staff || []).reduce((sum, m) => sum + (m.level >= 7 ? 50 : m.level >= 4 ? 25 : 10) * 18, 0);
    if (previous)
      for (let p of team) {
        let a = w.contracts[p.id];
        a && a.until >= s.season && !a.leaveAtEnd && !retiring(s, p) && (projAnnualPay += (a.wageK || 0) * 18);
      }
    for (let [i, p] of team.entries()) {
      let a = w.contracts[p.id];
      if (!previous) {
        i >= 16 && missing.push({ out: p.id, keeper: isKeeper(p), num: shirtOf2(s, c, p.id) });
        continue;
      }
      let rng = random(s, "contract/" + p.id), out = a.leaveAtEnd === !0 || retiring(s, p) || a.until < s.season && rng() > stay(s, p, c).chance;
      if (!out && a.until < s.season) {
        let nextW = fairWage(s, p);
        c !== s.club && nextW > 20 && projAnnualPay + nextW * 18 > clubCap ? out = !0 : (a.until = s.season + 1, a.wageK = nextW, a.tier = contractTier(nextW), a.signedSeason = s.season, delete a.wageUnhappy, delete a.wagePactSeason, projAnnualPay += nextW * 18, memory(s, p.id, "\u4E0E" + t.name + "\u7EED\u7EA6\u4E24\u5E74"));
      }
      if (out) {
        missing.push({ out: p.id, keeper: isKeeper(p), num: shirtOf2(s, c, p.id) });
        continue;
      }
      p.lc && (p.lc.shieldYear != null && p.lc.shieldYear < s.season && delete p.lc.shieldYear, p.lc.halfShieldYear != null && p.lc.halfShieldYear < s.season && delete p.lc.halfShieldYear, p.lc.riskYear != null && p.lc.riskYear < s.season && delete p.lc.riskYear);
      for (let j of calcOffseasonDecline(s, p, c, rng))
        p.attributes[j]--, memory(s, p.id, "\u5C81\u6708\u7559\u4E0B\u75D5\u8FF9\uFF0C" + skills[j] + "\u964D\u5230 " + p.attributes[j]);
    }
    if (!previous) for (let [i, j] of [[8, 9], [1, 2], [6, 10], [5, 8]]) link(s, team[i].id, team[j].id, 16 + hash(team[i].id) % 8, "\u66FE\u4E00\u8D77\u8E22\u8FC7\u5173\u952E\u6BD4\u8D5B");
  }
  ensureJianghuWorld(s), previous && evolveJianghuCareers(s), cleanPool(s), pruneJianghuFigures(s);
  let myDiv = myDivOf(s), divQueues = /* @__PURE__ */ new Map(), divOrders = /* @__PURE__ */ new Map(), divEntrants = /* @__PURE__ */ new Map();
  for (let d of divs) {
    let ord = buildDivisionOrder(s, previous, d), q = [];
    for (let i = 0; i < 18; i++) for (let c of ord) if (holes.get(c)?.[i]) {
      let h = holes.get(c)[i];
      q.push({ c, out: h.out, n: h.num, keeper: h.keeper, round: i + 1 });
    }
    divOrders.set(d, ord), divQueues.set(d, q), divEntrants.set(d, resolveDivisionEntrants(s, previous, d, q));
  }
  populateYouth(s);
  for (let d of divs)
    d !== myDiv && autoRunDivisionDraft(s, d, divQueues.get(d), divEntrants.get(d));
  let myEntrants = divEntrants.get(myDiv), myOrder = divOrders.get(myDiv), myQueue = divQueues.get(myDiv), entrantSet = new Set(myEntrants);
  s.draftWatch = (previous?.draftWatch || []).filter((id2) => entrantSet.has(id2)), s.draft = { active: !0, div: myDiv, queue: myQueue, order: myOrder, entrants: myEntrants, pool: [...myEntrants], picks: [] }, stepDraft(s), rebalanceAiClubPayrolls(s), pruneJianghuFigures(s);
}
function rebalanceAiClubPayrolls(s) {
  let w = s.world;
  for (let t of w.clubs) {
    if (t.id === s.club) continue;
    let div = divOfClub(s, t.id), totalPool = (t.basePool || 0) + (t.midPool || 0), cap = Math.round(totalPool * 0.88), calcAnnual = () => {
      let pw = t.shirts.reduce((a, uid) => a + (w.contracts[uid]?.wageK || 0), 0), sw = (t.staff || []).reduce((a, m) => {
        let lv = w.people[m.id]?.level ?? m.level ?? 1;
        return a + (lv >= 7 ? 50 : lv >= 4 ? 25 : 10);
      }, 0);
      return (pw + sw) * 18;
    };
    if (calcAnnual() > cap && div > 0) {
      let maxLvl = div === 2 ? 3 : 6;
      for (let i = 0; i < (t.staff || []).length; i++) {
        let m = w.people[t.staff[i]?.id] || t.staff[i];
        if (m && m.level > maxLvl && hireFromStaffPool(s, t.id, i), calcAnnual() <= cap) break;
      }
    }
    if (calcAnnual() > cap) {
      let ordered = t.shirts.map((uid) => ({ uid, ct: w.contracts[uid], r: rating(w.people[uid]) })).filter((x) => x.ct && x.ct.wageK > 20).sort((a, b) => b.ct.wageK - a.ct.wageK || a.r - b.r);
      for (let x of ordered) {
        if (calcAnnual() <= cap) break;
        x.ct.wageK >= 150 ? (x.ct.wageK = 70, x.ct.tier = 2) : x.ct.wageK >= 70 && (x.ct.wageK = 20, x.ct.tier = 3);
      }
      if (calcAnnual() > cap)
        for (let x of ordered) {
          if (calcAnnual() <= cap) break;
          x.ct.wageK > 20 && (x.ct.wageK = 20, x.ct.tier = 3);
        }
    }
    syncClubEconomyFields(s, t.id);
  }
}
function targets(s) {
  let d = s.draft, k = d.queue[0];
  if (!k) return [];
  let watched = new Set(s.draftWatch || []);
  return d.pool.filter((id2) => group2(s.world.people[id2]) === 0 == !!k.keeper).sort((a, b) => (k.c === s.club ? Number(watched.has(b)) - Number(watched.has(a)) : 0) || rating(s.world.people[b]) - rating(s.world.people[a]));
}
function register(s, id2, extra = !1) {
  let d = s.draft, { c, out, keeper, round } = d.queue.shift(), t = club(s, c), p = s.world.people[id2], old = s.world.people[out], wasRetiring = retiring(s, old), reason = wasRetiring ? "\u9000\u5F79" : "\u5408\u7EA6\u7ED3\u675F", oldNum = shirtOf2(s, c, old.id);
  memory(s, old.id, t.name + " \xB7 " + reason), release(s, old, wasRetiring);
  let num = sign(s, c, old.id, p, extra ? fairWage(s, p) : 20, 3, oldNum);
  p.draftYear = extra ? null : s.season, wasRetiring && transitionRetiringPlayer(s, old, c), c === s.club && onPlayerSigned(s, id2), d.pool = d.pool.filter((k) => k !== id2), d.picks.push({ id: id2, c, n: num, round, out: old.id, keeper, extra });
  let detail = (extra ? "\u81EA\u7531\u7B7E\u7EA6" : "\u7B2C " + round + " \u8F6E\u9009\u4E2D") + "\uFF0C\u63A5\u66FF" + old.name + "\uFF08" + reason + "\uFF09";
  memory(s, id2, t.name + detail, old.id), eventLog(s, c, extra ? "\u7B7E\u7EA6" : "\u9009\u79C0", id2, detail);
}
function stepDraft(s) {
  let d = s.draft, w = s.world;
  for (; d.queue.length; ) {
    let k = d.queue[0], options = targets(s);
    if (!options.length) {
      let id2 = w.free.find((id3) => group2(w.people[id3]) === 0 == !!k.keeper && !retiring(s, w.people[id3]) && !d.picks.some((p) => p.id === id3));
      register(s, id2 || scout(s, k.keeper ? 0 : 1 + k.round % 3, "market", 0, divOfClub(s, k.c)).id, !0);
      continue;
    }
    if (k.c === s.club) {
      note(s, "draft-" + d.picks.length, "\u7B2C " + k.round + " \u8F6E \xB7 \u8F6E\u5230\u6211\u4EEC\u9009\u4EBA", "\u6309\u7F3A\u53E3\u8865\u5165" + (k.keeper ? "\u95E8\u5C06" : "\u5916\u573A\u7403\u5458") + "\uFF08\u63A5\u66FF " + w.people[k.out].name + "\uFF0C\u9ED8\u8BA4 " + k.n + " \u53F7\uFF0C\u5165\u961F\u540E\u53EF\u81EA\u7531\u6539 1\u201399 \u53F7\uFF09\u3002\u6BCF\u8F6E\u6BCF\u961F\u4E00\u4EBA\uFF0C\u9009\u79C0\u6743\u4E0D\u80FD\u4EA4\u6613\u3002", options.map((id2) => [id2, w.people[id2].name]), { story: "draft" });
      return;
    }
    let preferred = group2(w.people[k.out]);
    register(s, options.slice(0, 7).find((id2) => group2(w.people[id2]) === preferred) || options[0]);
  }
  for (let id2 of d.pool) w.free.push(id2);
  d.active = !1, d.pool = [], pruneJianghuFigures(s), pruneShortlist(s);
  let nextYouth = new Set(w.clubs.flatMap((t) => t.youth || []));
  s.draftWatch = (s.draftWatch || []).filter((id2) => nextYouth.has(id2));
  for (let t of w.clubs) syncClubEconomyFields(s, t.id);
  openTransferWindow(s, "summer"), s.strength = w.clubs.map((t) => strength(s, t.id)), note(s, "draft-end", "\u9009\u79C0\u7ED3\u675F \xB7 \u590F\u7A97\u5DF2\u5F00\u542F", "\u672C\u5C4A" + divLabel(myDivOf(s)) + " 50 \u540D\u9752\u5E74\u961F\u65B0\u4EBA\u5DF2\u6709 " + d.picks.filter((x) => !x.extra).length + " \u4EBA\u5165\u9009\uFF0C\u843D\u9009\u8005\u8FDB\u5165\u81EA\u7531\u5E02\u573A\u3002\u590F\u5B63\u8F6C\u4F1A\u7A97\u5DF2\u5F00\u542F\uFF08\u652F\u6301\u8DE8\u7EA7\u4E00\u53E3\u4EF7\u5F15\u63F4\u3001\u6302\u724C\u5957\u73B0\u4E0E\u5916\u961F\u62A5\u4EF7\uFF09\uFF0C\u8BF7\u5148\u5728\u6536\u4EF6\u7BB1\u786E\u8BA4\u672C\u5B63\u5E74\u5EA6\u8D5E\u52A9\u5546\u5408\u7EA6\u3002");
}
function experience(s, c, ids) {
  let squad = c === s.club ? club(s, c).shirts : null;
  for (let id2 of ids) {
    let p = s.world.people[id2], v = s.stats[id2];
    v && (v.goals && !p.firstGoal && (p.firstGoal = s.season, memory(s, id2, "\u751F\u6DAF\u9996\u7403 \xB7 " + club(s, c).name)), squad && s.focusTraining?.[id2] && squad.includes(id2) && (s.focusTraining[id2].apps = (s.focusTraining[id2].apps || 0) + 1));
  }
}
function closeRound(s, w) {
  for (let f of w.games)
    if (f.result)
      for (let c of [f.home, f.away])
        c === s.club && f.lineups[c].some(([id2]) => s.world.people[id2].breakYear === s.season && rating(s.world.people[id2]) >= 90) && remember(s, "worldClass", "\u5728\u4EFB\u5185\u7A81\u7834\u81F3\u4F4D\u7F6E\u8BC4\u5206 90 \u5206");
}

// src/game/competition/events.js
var library = [
  ["\u63A5\u73ED\u4EBA\u7684\u7403\u978B", "\u628A\u673A\u4F1A\u7559\u7ED9\u65B0\u4EBA", "\u8BF7\u8001\u5C06\u518D\u6491\u51E0\u573A", "\u4E24\u5957\u66F4\u8863\u67DC", "\u8BA9\u4E24\u4EBA\u4E00\u8D77\u7814\u7A76\u5BF9\u624B", "\u660E\u786E\u5404\u81EA\u7684\u4F4D\u7F6E"],
  ["\u66FF\u8865\u5E2D\u4E0A\u7684\u6700\u540E\u4E00\u4EF6\u80CC\u5FC3", "\u7B54\u5E94\u4E09\u8F6E\u5185\u7ED9\u673A\u4F1A", "\u660E\u786E\u6682\u65F6\u4E0D\u627F\u8BFA", "\u66F4\u8863\u5BA4\u91CC\u7684\u4E00\u53E5\u8FFD\u95EE", "\u5F53\u9762\u8BB2\u6E05\u5B89\u6392", "\u8BA9\u8868\u73B0\u51B3\u5B9A\u4E00\u5207"],
  ["\u8C01\u6765\u63A5\u53D7\u91C7\u8BBF", "\u8BA9\u4E3B\u89D2\u81EA\u5DF1\u8BF4", "\u8BF7\u961F\u53CB\u4E00\u540C\u51FA\u9762", "\u91C7\u8BBF\u4E4B\u540E", "\u516C\u5F00\u611F\u8C22\u642D\u6863", "\u8868\u626C\u4E2A\u4EBA\u62C5\u5F53"],
  ["\u6700\u540E\u4E00\u8D9F\u6298\u8FD4\u8DD1", "\u542C\u961F\u533B\u5EFA\u8BAE\u5B89\u6392\u8F6E\u4F11", "\u5C0A\u91CD\u672C\u4EBA\u7EE7\u7EED\u4E89\u53D6\u4E0A\u573A", "\u4F53\u80FD\u62A5\u544A\u9001\u5230\u4E86", "\u8BA9\u961F\u957F\u5E26\u4ED6\u6062\u590D", "\u4EA4\u7ED9\u6559\u7EC3\u7EC4\u5355\u72EC\u5904\u7406"],
  ["\u8001\u670B\u53CB\u7684\u7535\u8BDD", "\u8BF7\u4ED6\u4ECB\u7ECD\u8FD9\u540D\u7403\u5458", "\u6682\u65F6\u76F8\u4FE1\u73B0\u6709\u9635\u5BB9", "\u8FD8\u8BB0\u5F97\u90A3\u901A\u7535\u8BDD\u5417", "\u8BF7\u4ED6\u53C2\u4E0E\u65B0\u4EBA\u7684\u878D\u5165", "\u89E3\u91CA\u540D\u5355\u4E0A\u7684\u7ADE\u4E89"],
  ["\u961F\u957F\u8896\u6807\u4EA4\u7ED9\u8C01", "\u4EA4\u7ED9\u8001\u5C06", "\u4EA4\u7ED9\u5E74\u8F7B\u4E00\u4EE3", "\u6700\u540E\u4E00\u6B21\u8D5B\u524D\u52A8\u5458", "\u8BF7\u4E24\u4EBA\u4E00\u8D77\u53D1\u8A00", "\u8BA9\u5F53\u521D\u9009\u7684\u4EBA\u53D1\u8A00"],
  ["\u4E24\u4EE3\u4EBA\u7684\u5F55\u50CF\u8BFE", "\u548C\u4ED6\u5355\u72EC\u590D\u76D8", "\u8BF7\u961F\u53CB\u966A\u4ED6\u4E00\u8D77\u770B", "\u66F4\u8863\u5BA4\u91CC\u7684\u7B14\u8BB0", "\u628A\u5FC3\u5F97\u5206\u4EAB\u7ED9\u961F\u53CB", "\u7ED9\u4ED6\u7559\u4E0B\u79C1\u4EBA\u7A7A\u95F4"],
  ["\u9010\u6E10\u5B89\u9759\u7684\u66F4\u8863\u67DC", "\u7B54\u5E94\u4E09\u8F6E\u5185\u7ED9\u673A\u4F1A", "\u5766\u8A00\u76EE\u524D\u7684\u6392\u5E8F", "\u961F\u53CB\u66FF\u4ED6\u6572\u95E8", "\u5B89\u6392\u4E00\u6B21\u4E09\u65B9\u8C08\u8BDD", "\u575A\u6301\u6309\u72B6\u6001\u9009\u4EBA"],
  ["\u7403\u8FF7\u8BF7\u4F60\u7559\u53E5\u8BDD", "\u8BF7\u4ED6\u4EE3\u8868\u5168\u961F\u56DE\u590D", "\u4EA4\u7ED9\u642D\u6863\u4E00\u8D77\u56DE\u4FE1", "\u7B2C\u4E8C\u5C01\u6765\u4FE1", "\u5206\u4EAB\u4E24\u4EBA\u7684\u6545\u4E8B", "\u8BF7\u4E3B\u89D2\u72EC\u81EA\u9762\u5BF9"],
  ["\u4ED6\u4E0D\u613F\u505C\u4E0B\u6765", "\u63A5\u53D7\u4F11\u6574\u5EFA\u8BAE", "\u7ED9\u4ED6\u7ADE\u4E89\u673A\u4F1A", "\u8D5B\u524D\u6700\u540E\u4E00\u4EFD\u62A5\u544A", "\u7531\u642D\u6863\u966A\u540C\u6062\u590D", "\u4EA4\u7ED9\u6559\u7EC3\u7EC4\u7167\u770B"],
  ["\u4E24\u4E2A\u66FE\u7ECF\u7684\u642D\u6863", "\u542C\u542C\u4ED6\u63A8\u8350\u7684\u4EBA\u9009", "\u5148\u7ED9\u961F\u5185\u7403\u5458\u673A\u4F1A", "\u719F\u6089\u7684\u540D\u5B57", "\u8BF7\u4ED6\u5E26\u65B0\u961F\u53CB\u8BA4\u8BC6\u5927\u5BB6", "\u8BA9\u961F\u5185\u81EA\u7531\u7ADE\u4E89"],
  ["\u8D5B\u5B63\u5408\u7167\u7684\u4E2D\u5FC3", "\u8BF7\u8D44\u5386\u6700\u6DF1\u7684\u4EBA\u7AD9\u4E2D\u95F4", "\u8BA9\u65B0\u4E00\u4EE3\u7AD9\u4E2D\u95F4", "\u5199\u7ED9\u4E0B\u4E2A\u8D5B\u5B63", "\u4E24\u4EBA\u4E00\u8D77\u7F72\u540D", "\u7531\u5F53\u521D\u9009\u7684\u4EBA\u6267\u7B14"]
];

// src/game/competition/reports.js
var validShirt = (n) => Number.isInteger(n) && n >= 1 && n <= 99;
function enterStats(s, f, result) {
  for (let [c, rows] of Object.entries(result.appearances || {}))
    if ([f.home, f.away].includes(+c))
      for (let [key2, [goals, assists, shirtOnDay]] of Object.entries(rows)) {
        let uid = personId(s, +c, key2);
        if (!uid) continue;
        let no = validShirt(shirtOnDay) ? shirtOnDay : shirtOf2(s, +c, uid) || Number(key2) || 1, row = s.stats[uid] ??= { games: 0, goals: 0, assists: 0, teams: {} }, stint = row.teams[c] ??= { games: 0, goals: 0, assists: 0, no };
        stint.no = no;
        for (let item of [row, stint])
          item.games++, item.goals += goals, item.assists += assists;
      }
}
function archive(s, rows, champion, allTables2 = null) {
  let myDiv = s.world.clubs[s.club]?.div ?? 0, myDivSet = new Set(s.world.clubs.filter((t) => (t.div ?? 0) === myDiv).map((t) => t.id)), stats = Object.entries(s.stats).flatMap(([id2, v]) => Object.entries(v.teams).filter(([c]) => myDivSet.has(+c) || +c === s.club).map(([c, t]) => [id2, +c, t.no, t.games, t.goals, t.assists])), matches = s.weeks.flatMap((w) => w.games.filter((g) => g.result).map((g) => [g.id, g.home, g.away, g.result.home, g.result.away, g.result.penaltyWinner ?? null])), tables = Array.isArray(allTables2) && allTables2.length === 3 ? allTables2.map((tb) => tb.map((r) => ({ club: r.club, pts: r.pts, gf: r.gf, ga: r.ga }))) : null;
  return {
    season: s.season,
    div: myDiv,
    rank: rows.findIndex((t) => t.club === s.club) + 1,
    league: rows[0].club,
    cup: champion,
    best: s.best,
    champs: tables ? tables.map((tb) => tb[0]?.club ?? 0) : [rows[0].club],
    movements: s.seasonMovements || null,
    awards: (s.seasonAwards || []).map((a) => ({ ...a })),
    bestXI: (s.seasonBestXI || []).map((x) => ({ ...x })),
    table: rows,
    ...tables ? { tables } : {},
    matches,
    stats,
    news: s.news.filter((n) => n.c === s.club).slice(0, 20),
    decisions: s.inbox.filter((m) => m.answer).map((m) => [m.title, m.answer]),
    coaches: s.world.clubs.map((t) => s.world.changes?.find((e) => e.season === s.season && e.c === t.id)?.prior || t.boss),
    balances: s.world.clubs.map((t) => t.balance)
  };
}
function matchDiagnosis(s, f, clubId = s.club) {
  if (!f?.result || !f.report) return { lines: [], pills: [] };
  let idx = f.home === clubId ? 0 : f.away === clubId ? 1 : -1;
  if (idx < 0) return { lines: [], pills: [] };
  let oppIdx = 1 - idx, gf = idx === 0 ? f.result.home : f.result.away, ga = idx === 0 ? f.result.away : f.result.home, c = f.report.counts?.[idx] || [0, 0, 0], oc = f.report.counts?.[oppIdx] || [0, 0, 0], m = f.report.metrics?.[idx] || null, shots = c[0] || 0, passes = c[2] || 0, oppShots = oc[0] || 0, [onTarget, passOk, tired, cold, hot, subs] = m || [0, 0, 0, 0, 0, 0], passPct = passes > 0 && m ? Math.round(passOk * 100 / passes) : null, h2Mark = f.report.is3d ? 45 : 40, h2Conceded = (f.report.goals || []).filter(([r, side]) => r > h2Mark && side !== clubId).length, lines = [];
  m && tired >= 3 && h2Conceded >= 1 ? lines.push(`\u4E0B\u534A\u573A\u4F53\u80FD\u660E\u663E\u4E0B\u6ED1\uFF08\u7EC8\u573A ${tired} \u4EBA\u4F53\u80FD \u226445%\uFF0C\u4E0B\u534A\u573A\u5931 ${h2Conceded} \u7403\uFF09\u3002`) : m && tired >= 4 && lines.push(`\u5168\u961F\u672C\u573A\u8DD1\u52A8\u6D88\u8017\u8F83\u5927\uFF08\u7EC8\u573A ${tired} \u4EBA\u4F53\u80FD \u226445%\uFF09\u3002`), shots >= 9 && gf <= 1 && shots >= oppShots + 3 ? lines.push(`\u573A\u9762\u5360\u4F18\u4F46\u7EC8\u7ED3\u8F6C\u5316\u504F\u4F4E\uFF08\u5168\u573A ${shots} \u6B21\u5C04\u95E8${m ? `\u3001\u5C04\u6B63 ${onTarget} \u6B21` : ""}\uFF0C\u4EC5\u5165 ${gf} \u7403\uFF09\u3002`) : oppShots >= shots + 5 && ga >= 2 && lines.push(`\u9632\u7EBF\u6301\u7EED\u627F\u538B\uFF08\u88AB\u5BF9\u624B\u5B8C\u6210 ${oppShots} \u6B21\u5C04\u95E8\u3001\u5931 ${ga} \u7403\uFF09\u3002`), m && cold >= 2 && gf <= ga && lines.length < 2 ? lines.push(`\u7EC8\u573A\u6709 ${cold} \u540D\u573A\u4E0A\u7403\u5458\u72B6\u6001\u4F4E\u8FF7\uFF08\u2193/\u2193\u2193\uFF09\uFF0C\u9006\u98CE\u9636\u6BB5\u6280\u672F\u6267\u884C\u53D7\u5F71\u54CD\u3002`) : m && hot >= 2 && gf > ga && lines.length < 2 && lines.push(`\u5168\u961F\u7ADE\u6280\u72B6\u6001\u9AD8\u6DA8\uFF08\u7EC8\u573A ${hot} \u4EBA\u5904\u4E8E\u624B\u70ED/\u706B\u70ED\u72B6\u6001 \u2191/\u2191\u2191\uFF09\u3002`), lines.length || (passPct !== null && passes >= 12 && passPct < 65 ? lines.push(`\u4E2D\u540E\u573A\u51FA\u7403\u53D7\u963B\u660E\u663E\uFF08\u5168\u573A\u4F20\u7403\u6210\u529F\u7387 ${passPct}%\uFF09\u3002`) : gf > ga ? lines.push(`\u653B\u9632\u8282\u594F\u7A33\u5065\uFF08\u5C04\u95E8 ${shots}\u2013${oppShots}${passPct !== null ? `\uFF0C\u4F20\u7403\u6210\u529F\u7387 ${passPct}%` : ""}\uFF09\uFF0C\u987A\u5229\u62FF\u4E0B\u80DC\u5229\u3002`) : gf === ga ? lines.push(`\u53CC\u65B9\u573A\u9762\u80F6\u7740\uFF08\u5C04\u95E8 ${shots}\u2013${oppShots}${passPct !== null ? `\uFF0C\u4F20\u7403\u6210\u529F\u7387 ${passPct}%` : ""}\uFF09\uFF0C\u63E1\u624B\u8A00\u548C\u3002`) : lines.push(`\u5168\u573A\u673A\u4F1A\u521B\u9020\u7565\u5904\u4E0B\u98CE\uFF08\u5C04\u95E8 ${shots}\u2013${oppShots}${passPct !== null ? `\uFF0C\u4F20\u7403\u6210\u529F\u7387 ${passPct}%` : ""}\uFF09\u3002`)), m && subs === 0 && tired >= 2 && lines.length < 2 && lines.push(`\u672C\u573A\u672A\u52A8\u7528\u6362\u4EBA\u540D\u989D\uFF08\u7EC8\u573A ${tired} \u540D\u4E3B\u529B\u4F53\u80FD \u226445%\uFF09\u3002`);
  let pills = [m ? `\u5C04\u95E8 ${shots}\uFF08\u6B63 ${onTarget}\uFF09` : `\u5C04\u95E8 ${shots}`];
  if (passPct !== null && pills.push(`\u4F20\u7403 ${passPct}%`), m && (pills.push(`\u6362\u4EBA ${subs}`), tired > 0 && pills.push(`\u75B2\u60EB ${tired}\u4EBA`), cold > 0 && pills.push(`\u4F4E\u8FF7 ${cold}\u4EBA`)), clubId === s.club && f.report?.coachNotes?.length) {
    let merged = [...f.report.coachNotes];
    return merged.length < 3 && lines.length && merged.push(lines[0]), { lines: merged.slice(0, 3), pills: ["\u2605 \u672C\u573A\u6267\u6559\u624B\u7B14", ...pills] };
  }
  return { lines: lines.slice(0, 2), pills };
}

// src/game/competition/injuries.js
var MAX_INJURY_ROUNDS = 6, MAX_CLUB_INJURIES = 3, INJURY_CATALOG = {
  light: [
    { name: "\u808C\u8089\u75B2\u52B3", kind: "light" },
    { name: "\u811A\u8E1D\u8F7B\u5FAE\u786C\u4F24", kind: "light" },
    { name: "\u5C0F\u817F\u62C9\u626F\u9178\u75DB", kind: "light" },
    { name: "\u5927\u817F\u786C\u4F24\u649E\u51FB", kind: "light" }
  ],
  mild: [
    { name: "\u5927\u817F\u540E\u4FA7\u8F7B\u5EA6\u62C9\u4F24", kind: "mild" },
    { name: "\u8179\u80A1\u6C9F\u62C9\u4F24", kind: "mild" },
    { name: "\u811A\u8E1D\u8F7B\u5EA6\u626D\u4F24", kind: "mild" },
    { name: "\u5C0F\u817F\u808C\u8089\u62C9\u4F24", kind: "mild" }
  ],
  moderate: [
    { name: "\u8158\u7EF3\u808C\u4E2D\u5EA6\u62C9\u4F24", kind: "moderate" },
    { name: "\u819D\u76D6\u5185\u4FA7\u526F\u97E7\u5E26\u8F7B\u626D", kind: "moderate" },
    { name: "\u811A\u8E1D\u4E2D\u5EA6\u626D\u4F24", kind: "moderate" }
  ]
};
function ensureInjuries(s) {
  return (!s.injuries || typeof s.injuries != "object" || Array.isArray(s.injuries)) && (s.injuries = {}), s.injuries;
}
function injuryOf(s, uid) {
  if (!uid || !s?.injuries) return null;
  let rec = s.injuries[uid];
  return rec && rec.rounds > 0 ? rec : null;
}
function isInjured(s, uid) {
  return !!injuryOf(s, uid);
}
function clubInjuries(s, clubId) {
  let t = s?.world?.clubs?.[clubId];
  return !t || !s?.injuries ? [] : t.shirts.map((uid) => s.injuries[uid]?.rounds > 0 ? { uid, ...s.injuries[uid] } : null).filter(Boolean);
}
function doctorStats(team) {
  let doc = team?.staff?.[3], lvl = clamp(Number(doc?.level) || 1, 1, 10), traitBonus = doc?.trait === "academy" || doc?.trait === "oldguard" ? 0.05 : 0, reduction = clamp((lvl - 1) * 0.043 + traitBonus, 0, 0.35), earlyHeal = clamp(0.06 + (lvl - 1) * 0.032 + (doc?.trait === "academy" ? 0.04 : 0), 0.06, 0.34);
  return {
    level: lvl,
    reduction,
    reductionPct: Math.round(reduction * 100),
    earlyHeal,
    earlyHealPct: Math.round(earlyHeal * 100)
  };
}
function fitnessStats(team) {
  let fit2 = team?.staff?.[4], lvl = clamp(Number(fit2?.level) || 1, 1, 10), traitBonus = fit2?.trait === "academy" ? 0.2 : 0, extraPerDay = clamp((lvl - 1) * 0.22 + traitBonus, 0, 1.8);
  return {
    level: lvl,
    recoveryPerDay: Number((7.5 + extraPerDay).toFixed(2)),
    extraPerWeek: Math.round(extraPerDay * 7)
  };
}
function calcInjuryChance(s, clubId, p, postEnergy) {
  let e = clamp(Number.isFinite(Number(postEnergy)) ? Number(postEnergy) : 75, 0, 100), base;
  e >= 65 ? base = 5e-3 : e >= 45 ? base = 0.045 + (65 - e) / 20 * 0.025 : base = 0.14 + Math.min(1, (45 - e) / 25) * 0.08;
  let pAge = years(s, p), stam = p.attributes?.[2] ?? 5, ageMod = pAge >= 31 ? 1.12 : pAge <= 21 ? 0.92 : 1, durMod = stam >= 8 ? 0.85 : stam <= 4 ? 1.18 : 1, gkMod = isKeeper(p) ? 0.5 : 1, doc = doctorStats(club(s, clubId));
  return clamp(base * ageMod * durMod * gkMod * (1 - doc.reduction), 1e-3, 0.28);
}
function rollInjuryDetail(postEnergy, rng) {
  let rounds, tier;
  if (postEnergy >= 65)
    rounds = rng() < 0.92 ? 1 : 2, tier = "light";
  else if (postEnergy >= 45) {
    let r = rng();
    rounds = r < 0.42 ? 1 : r < 0.78 ? 2 : 3, tier = rounds <= 2 ? "light" : "mild";
  } else {
    let r = rng();
    rounds = r < 0.22 ? 2 : r < 0.55 ? 3 : r < 0.78 ? 4 : r < 0.92 ? 5 : 6, tier = rounds <= 2 ? "light" : rounds <= 4 ? "mild" : "moderate";
  }
  rounds = clamp(rounds, 1, MAX_INJURY_ROUNDS);
  let list2 = INJURY_CATALOG[tier], picked = list2[Math.floor(rng() * list2.length)];
  return { rounds, total: rounds, name: picked.name, kind: picked.kind };
}
function pushBuzz4(s, item) {
  s.buzz ??= [], s.buzzSeq = (s.buzzSeq || 0) + 1, s.buzz.unshift({ id: "bz-" + s.season + "-" + s.buzzSeq, day: s.day, ...item }), s.buzz.length > 24 && (s.buzz = s.buzz.slice(0, 24));
}
function tickAndSettleWeekInjuries(s, w) {
  let injMap = ensureInjuries(s), playedClubs = /* @__PURE__ */ new Set(), playedFixtureByClub = /* @__PURE__ */ new Map();
  for (let f of w.games || [])
    !f.result || f.away === null || (playedClubs.add(f.home), playedClubs.add(f.away), playedFixtureByClub.set(f.home, f), playedFixtureByClub.set(f.away, f));
  if (w.otherDivs && typeof w.otherDivs == "object")
    for (let list2 of Object.values(w.otherDivs))
      for (let extra of list2 || [])
        !extra.result || extra.away === null || (playedClubs.add(extra.home), playedClubs.add(extra.away), playedFixtureByClub.set(extra.home, extra), playedFixtureByClub.set(extra.away, extra));
  for (let [uid, rec] of Object.entries(injMap)) {
    let p = s.world.people[uid];
    if (!p || p.job !== "player") {
      delete injMap[uid];
      continue;
    }
    let cid = s.world.contracts[uid]?.club;
    if (cid == null) {
      delete injMap[uid];
      continue;
    }
    if (playedClubs.has(cid)) {
      if (rec.rounds = Math.max(0, (rec.rounds || 1) - 1), rec.rounds >= 2 && rec.total >= 3 && !rec.healedEarly) {
        let doc = doctorStats(club(s, cid));
        if (random(s, "injheal/" + w.kind + "/" + w.round + "/" + uid)() < doc.earlyHeal && (rec.rounds = Math.max(1, rec.rounds - 1), rec.healedEarly = !0, cid === s.club)) {
          let docName = s.world.people[club(s, cid)?.staff?.[3]?.id]?.name || "\u961F\u533B\u7EC4";
          note(
            s,
            "heal-" + s.season + "-" + w.kind + "-" + w.round + "-" + uid,
            "\u961F\u533B\u5999\u624B\u56DE\u6625 \xB7 " + p.name + " \u63D0\u524D 1 \u8F6E\u590D\u51FA",
            docName + "\uFF08Lv" + doc.level + "\uFF09\u9488\u5BF9" + p.name + "\u7684\u300C" + rec.name + "\u300D\u5236\u5B9A\u4E86\u4E13\u9879\u7406\u7597\u65B9\u6848\uFF0C\u6062\u590D\u901F\u5EA6\u8D85\u51FA\u9884\u671F\uFF0C\u4F24\u505C\u7F29\u77ED 1 \u8F6E\uFF08\u73B0\u5269\u4F59 " + rec.rounds + " \u8F6E\uFF09\u3002",
            null,
            { uid }
          ), eventLog(s, cid, "\u533B\u7597", uid, "\u961F\u533B " + docName + " \u7406\u7597\u594F\u6548\uFF0C" + p.name + " \u63D0\u524D 1 \u8F6E\u5EB7\u590D");
        }
      }
      rec.rounds <= 0 && (delete injMap[uid], cid === s.club && eventLog(s, cid, "\u5EB7\u590D", uid, p.name + " \u4F24\u6108\u5F52\u961F\uFF0C\u6062\u590D\u5408\u7EC3"));
    }
  }
  let userInjuredBefore = clubInjuries(s, s.club).filter((x) => x.total >= 2), userFix = playedFixtureByClub.get(s.club);
  if (userInjuredBefore.length && userFix?.result && userFix.lineups?.[s.club]) {
    let r = userFix.result, userGoals = userFix.home === s.club ? r.home : r.away, oppGoals = userFix.home === s.club ? r.away : r.home;
    if (userGoals >= oppGoals) {
      let heroes = (userFix.lineups[s.club] || []).filter(([uid, goals = 0, assists = 0]) => {
        let p = s.world.people[uid];
        return !p || isInjured(s, uid) ? !1 : (years(s, p) <= 23 || !s.plan.starters.includes(uid)) && (goals > 0 || assists > 0);
      }).map(([uid]) => uid);
      if (heroes.length) {
        let heroUid = heroes[0], hero = s.world.people[heroUid], injuredRef = s.world.people[userInjuredBefore[0].uid], xpRes = grantEventXp(s, hero, s.club, 18, "\u4E34\u5371\u53D7\u547D\u9876\u66FF\u4F24\u5458\u8868\u73B0\u4EAE\u773C");
        pushBuzz4(s, {
          kind: "squad",
          author: hero.name,
          tag: club(s).name + " \xB7 \u4E34\u5371\u53D7\u547D",
          uid: heroUid,
          club: s.club,
          text: (injuredRef ? injuredRef.name + " \u4F24\u7F3A\u671F\u95F4\uFF0C" : "\u4E3B\u529B\u4F24\u7F3A\u671F\u95F4\uFF0C") + hero.name + " \u4E34\u5371\u53D7\u547D\u8D21\u732E\u5173\u952E\u8868\u73B0\u5E2E\u52A9\u7403\u961F\u62FF\u5206\uFF0C\u66F4\u8863\u5BA4\u58EB\u6C14\u5927\u632F" + (xpRes.broke ? "\u5E76\u987A\u52BF\u7A81\u7834\uFF01" : "\uFF08\u989D\u5916\u6210\u957F +18%\uFF09\u3002")
        }), memory(s, heroUid, "\u5728\u961F\u53CB\u4F24\u505C\u671F\u95F4\u4E34\u5371\u53D7\u547D\u7ACB\u529F");
      }
    }
  }
  for (let cid of playedClubs) {
    let t = club(s, cid);
    if (!t) continue;
    let activeCount = clubInjuries(s, cid).length;
    if (activeCount >= MAX_CLUB_INJURIES) continue;
    let f = playedFixtureByClub.get(cid), participants = [];
    if (f?.lineups?.[cid]?.length)
      participants = f.lineups[cid].map(([uid]) => {
        let rec = s.energy?.[uid], postE = Number.isFinite(rec?.value) ? rec.value : 72;
        return { uid, stamina: postE };
      });
    else {
      let healthy = t.shirts.filter((uid) => !isInjured(s, uid)), gks = healthy.filter((uid) => isKeeper(s.world.people[uid])).slice(0, 1), outs = healthy.filter((uid) => !isKeeper(s.world.people[uid])).slice(0, 10);
      participants = [...gks, ...outs].map((uid) => {
        let prev = s.energy?.[uid], preE = prev ? Math.min(100, prev.value + fitnessStats(t).recoveryPerDay * Math.max(0, (s.day || 0) - prev.day)) : 95, drain = isKeeper(s.world.people[uid]) ? 10 : 28;
        return { uid, stamina: clamp(Math.round(preE - drain), 28, 95) };
      });
    }
    for (let { uid, stamina } of participants) {
      if (activeCount >= MAX_CLUB_INJURIES) break;
      let p = s.world.people[uid];
      if (!p || p.job !== "player" || !t.shirts.includes(uid) || isInjured(s, uid)) continue;
      let chance = calcInjuryChance(s, cid, p, stamina), rng = random(s, "injroll/" + w.kind + "/" + w.round + "/" + cid + "/" + uid);
      if (rng() < chance) {
        let detail = rollInjuryDetail(stamina, rng);
        if (injMap[uid] = { ...detail, sinceDay: s.day || 0, club: cid, healedEarly: !1 }, activeCount++, memory(s, uid, "\u8D5B\u540E\u906D\u9047" + detail.name + "\uFF0C\u4F11\u6218 " + detail.rounds + " \u8F6E"), cid === s.club) {
          let num = shirtOf2(s, cid, uid) || 0;
          eventLog(s, cid, "\u4F24\u75C5", uid, p.name + "\uFF08" + num + "\u53F7\uFF09" + detail.name + "\uFF0C\u9884\u8BA1\u7F3A\u9635 " + detail.rounds + " \u8F6E"), note(
            s,
            "inj-" + s.season + "-" + w.kind + "-" + w.round + "-" + uid,
            "\u533B\u7597\u62A5\u544A \xB7 " + p.name + " " + detail.name + "\uFF08\u4F11 " + detail.rounds + " \u8F6E\uFF09",
            p.name + "\uFF08" + num + "\u53F7\uFF0C\u7EC8\u573A\u4F53\u80FD " + Math.round(stamina) + "\uFF09\u5728\u8D5B\u540E\u533B\u7597\u68C0\u67E5\u4E2D\u786E\u8BCA\u300C" + detail.name + "\u300D\uFF0C\u5C06\u4F11\u6218 " + detail.rounds + " \u8F6E\uFF08\u961F\u533B Lv" + doctorStats(t).level + " \u5DF2\u4ECB\u5165\u7406\u7597" + (detail.rounds >= 3 ? "\uFF0C\u6709 " + doctorStats(t).earlyHealPct + "% \u51E0\u7387\u63D0\u524D 1 \u8F6E\u590D\u51FA" : "") + "\uFF09\u3002\u4F24\u505C\u671F\u95F4\u65E0\u6CD5\u5F3A\u884C\u51FA\u6218\uFF0C\u8BF7\u5B89\u6392\u66FF\u8865\u6216\u5C0F\u5C06\u9876\u73ED\u3002",
            null,
            { uid }
          ), (rating(p) >= 76 || detail.rounds >= 4) && pushBuzz4(s, {
            kind: "media",
            author: "\u961F\u62A5\u4F24\u60C5\u5FEB\u8BAF",
            tag: t.name + " \xB7 \u533B\u7597\u5BA4",
            uid,
            club: cid,
            text: t.name + " " + p.name + " \u786E\u8BCA\u300C" + detail.name + "\u300D\u5C06\u7F3A\u9635 " + detail.rounds + " \u8F6E\uFF0C\u66FF\u8865\u5E2D\u6DF1\u5EA6\u8FCE\u6765\u8003\u9A8C\u3002"
          });
        }
      }
    }
  }
}
function rehabOffseasonInjuries(s) {
  let injMap = ensureInjuries(s);
  for (let [uid, rec] of Object.entries(injMap)) {
    let p = s.world.people[uid];
    if (!p || p.job !== "player" || s.world.contracts[uid]?.club == null) {
      delete injMap[uid];
      continue;
    }
    rec.rounds = Math.max(0, (rec.rounds || 0) - 2), rec.rounds <= 0 && delete injMap[uid];
  }
}

// src/game/competition/calendar.js
var SPONSORS = {
  steady: sponsorQuote("steady", 60),
  style: sponsorQuote("style", 60),
  glory: sponsorQuote("glory", 60)
}, matchDay = (w) => w.kind === "league" ? (w.round - 1) * 7 : ((w.afterRound ?? [2, 6, 12, 18][w.round] ?? 18) - 1) * 7 + 3;
var wages = (s, t) => t.shirts.reduce((n, p) => n + s.world.contracts[p].wageK, 0), firstOpen = (s) => s.weeks.find((w) => w.games.some((f) => f.away !== null && !f.result));
var waiting = (s) => s.inbox.find((m) => m.choices && !m.answer);
function message(s, id2, title, body, choices = null) {
  s.inbox.some((m) => m.id === id2) || s.inbox.unshift({ day: s.day, id: id2, title, body, choices, read: !1 });
}
function target(s, c, choice) {
  let team = s.world.clubs[c], rank = powerRank(s, c);
  team.target = Math.max(2, Math.min(8, rank + 1) - (choice === "push" ? 1 : 0)), team.operations = choice;
}
function recalcWageBudgets(s) {
  for (let team of s.world.clubs) {
    if (ensureClubVault(s, team.id), team.id !== s.club && !team.sponsor) {
      let rank = powerRank(s, team.id), key2 = rank <= 3 ? "glory" : rank <= 6 ? "style" : "steady", sp = sponsorQuote(key2, team.fanHeat, team);
      team.sponsor = key2, creditOpeningPoolAdvance(s, team.id, sp.advancePct), team.sponsorEarned = sp.advancePct;
    }
    syncClubEconomyFields(s, team.id);
  }
}
function promptSeasonSponsor(s) {
  if (recalcWageBudgets(s), ensureLife(s), s.inbox.some((m) => m.id === "season-sponsor")) return;
  let t = ensureClubVault(s, s.club), div = myDivOf(s), cfg = divPoolCfg(div), qSteady = sponsorQuote("steady", t.fanHeat, t), qStyle = sponsorQuote("style", t.fanHeat, t), qGlory = sponsorQuote("glory", t.fanHeat, t), choices = [
    ["steady", "\u7A33\u5065\u5546\u4E1A\u4F19\u4F34\uFF1A\u9996\u671F\u62E8\u4ED8\u672C\u5B63\u5927\u76D8 52%\uFF08" + (qSteady.upfront / 10).toFixed(0) + " \u4E07\uFF09\uFF0C\u7A33\u5B9A\u9501 +10 \u4E2D\u95F4\u76D8\u6743\u91CD"],
    ["style", "\u7403\u98CE\u9752\u6625\u8D5E\u52A9\uFF1A\u9996\u671F\u62E8\u4ED8 46%\uFF08" + (qStyle.upfront / 10).toFixed(0) + " \u4E07\uFF09\uFF0C\u8FDB\u653B/\u65B0\u79C0\u8FBE\u6807\u7D2F\u79EF\u5546\u4E1A\u5206\uFF08\u6700\u9AD8 +30 \u6743\u91CD\u5E76\u63D0\u524D\u89E3\u9501\u4E2D\u95F4\u76D8\uFF09"],
    ["glory", "\u4E89\u51A0\u5BF9\u8D4C\u8D5E\u52A9\uFF1A\u9996\u671F\u4EC5\u62E8 40%\uFF08" + (qGlory.upfront / 10).toFixed(0) + " \u4E07\uFF09\uFF0C\u8FDB\u524D\u4E09\u6216\u593A\u676F\u4E0B\u5B63\u4E2D\u95F4\u76D8\u6743\u91CD +42 \u4E14\u7403\u5E02 +6"]
  ], totalPool = (t.basePool || 0) + (t.midPool || 0), midPct = Math.round((t.midPool || 0) * 1e3 / cfg.mid) / 10, spnd = spendableCash(s, s.club);
  s.inbox.unshift({
    day: s.day,
    id: "season-sponsor",
    story: "sponsor",
    read: !1,
    choices,
    title: "\u5E74\u5EA6\u8D5E\u52A9\u98CE\u683C \xB7 \u786E\u8BA4\u7B2C " + s.season + " \u5B63" + divLabel(div) + "\u5927\u76D8\u7B56\u7565",
    body: "\u672C\u5B63\u5F81\u6218" + divLabel(div) + "\uFF08\u5168\u7EA7\u5927\u76D8 " + (cfg.total / 1e5).toFixed(2) + " \u4EBF\uFF09\uFF0C\u672C\u961F\u56FA\u5B9A\u5927\u76D8\u5408\u8BA1 " + (totalPool / 10).toFixed(0) + " \u4E07\uFF08\u57FA\u672C\u76D8 " + (t.basePool / 10).toFixed(0) + " \u4E07 + \u4E2D\u95F4\u76D8 " + (t.midPool / 10).toFixed(0) + " \u4E07\uFF0C\u5360 " + midPct + "%\uFF09\uFF0C\u53E6\u6709\u8DE8\u5B63\u5356\u4EBA\u7559\u5B58 " + (clubSalesCash(s) / 10).toFixed(1) + " \u4E07\uFF08\u4E0A\u9650 2,500 \u4E07\uFF09\u3002\u5168\u961F\u4E09\u6863\u5B63\u85AA\u5408\u8BA1 " + (t.wageBill / 10).toFixed(0) + " \u4E07\uFF0C\u5F53\u524D\u53EF\u81EA\u7531\u652F\u914D " + (spnd / 10).toFixed(1) + " \u4E07\uFF08\u5E38\u89C4\u76EE\u6807\uFF1A" + divLabel(div) + "\u524D " + t.target + " \u540D\uFF09\u3002\u8D5E\u52A9\u4E0D\u518D\u51ED\u7A7A\u5370\u94B1\uFF0C\u800C\u662F\u51B3\u5B9A\u672C\u5B63\u9996\u671F\u5230\u8D26\u6BD4\u4F8B\u4E0E\u4E0B\u5B63\u4E2D\u95F4\u76D8\u4EFD\u989D\u6743\u91CD\uFF1A"
  }), Array.isArray(s.relegatedThisSeason) && s.relegatedThisSeason.includes(s.club) && promptRelegationPacts(s);
}
function openYear(s, migrated = !1) {
  s.day = -7, s.inbox = [], s.prepared = null, s.cover = [], s.matchday = null, s.startBalance = [], s.offers = [], s.preContracts = [];
  for (let team of s.world.clubs)
    s.startBalance.push(team.cash ?? team.balance ?? 0), team.ledger = [], team.moves = 0, team.sponsor = null, team.sponsorEarned = 0, team.stylePoints = 0, team.seasonHonorsCount = 0, delete team._gloryPaid;
  migrated && (s.day = firstOpen(s) ? matchDay(firstOpen(s)) : 122, message(s, "migration", "\u65E7\u751F\u6DAF\u5DF2\u63A5\u5165", "\u6CBF\u7528\u5DF2\u6709\u8D5B\u679C\u3001\u6218\u672F\u3001\u4F53\u80FD\u3001\u505C\u8D5B\u4E0E\u5C65\u5386\u3002\u4E2A\u4EBA\u7EDF\u8BA1\u4E0E\u4E09\u7EA7\u56FA\u5B9A\u5927\u76D8/\u4E09\u6863\u5DE5\u8D44\u8D26\u672C\u4ECE\u63A5\u5165\u4E4B\u65E5\u5F00\u59CB\u3002"), refreshGoals(s, !0));
}
function refreshGoals(s, migrated = !1) {
  for (let team of s.world.clubs) {
    let rank = powerRank(s, team.id);
    target(s, team.id, rank >= 3 && rank <= 6 && team.fanHeat >= 68 ? "push" : "safe"), team.id === s.club && target(s, team.id, "safe");
  }
}
function availableEnergyById(s, w, uid) {
  let last = s.energy?.[uid];
  if (!last) return 100;
  let cid = s.world?.contracts?.[uid]?.club, rate = cid != null ? fitnessStats(s.world.clubs[cid]).recoveryPerDay : 7.5;
  return Math.min(100, last.value + rate * Math.max(0, (w ? matchDay(w) : s.day) - last.day));
}
function banById(s, kind, uid) {
  return uid ? isInjured(s, uid) ? s.injuries[uid].rounds : s.life?.people?.[uid]?.out && s.weeks.some((w) => w.kind === kind && w.games.some((g) => g.id === s.life.people[uid].out && !g.result)) ? 1 : s.discipline[kind + "/" + uid]?.ban || 0 : 0;
}
function settleClubMatchEconomy(s, w, f) {
  let r = f.result;
  if (r)
    for (let c of [f.home, f.away]) {
      let t = ensureClubVault(s, c), win = c === f.home ? r.home > r.away : r.away > r.home, myGoals = c === f.home ? r.home : r.away;
      if (w.kind === "league") {
        let remBase = Math.max(0, (t.basePool || 0) - (t.basePaid || 0)), baseSlice = w.round === 18 ? remBase : Math.min(remBase, Math.round((t.basePool || 0) * 0.64 / 18));
        if (baseSlice > 0 && (t.basePaid = (t.basePaid || 0) + baseSlice, creditClubCash(s, c, "base_pool", "\u57FA\u672C\u76D8\u6309\u8F6E\u5230\u8D26 \xB7 \u7B2C " + w.round + " \u8F6E", baseSlice)), c === f.home) {
          let remMid = Math.max(0, (t.midPool || 0) - (t.midPaid || 0)), midSlice = Math.min(remMid, Math.round((t.midPool || 0) * 0.64 / 9));
          midSlice > 0 && (t.midPaid = (t.midPaid || 0) + midSlice, creditClubCash(s, c, "mid_pool", "\u4E2D\u95F4\u76D8\u4E3B\u573A\u5230\u8D26 \xB7 \u5BF9" + s.world.clubs[f.away].name, midSlice));
        }
        spendClubCash(s, c, "wage_player", "\u4E00\u7EBF\u961F\u4E09\u6863\u5468\u85AA \xB7 \u7B2C " + w.round + " \u8F6E", wages(s, t), { allowEmergency: !0, preferOp: !0 }), spendClubCash(s, c, "wage_staff", "\u6559\u7EC3\u4E0E\u804C\u5458\u4E09\u6863\u5468\u85AA \xB7 \u7B2C " + w.round + " \u8F6E", staffWeeklyWages(s, c), { allowEmergency: !0, preferOp: !0 });
      }
      if (t.sponsor === "style") {
        let pts = 0;
        if ((win || myGoals >= 2) && pts++, (f.lineups?.[c] || []).some(([uid]) => s.world.people[uid] && age(s.world.people[uid], s.season) <= 23) && pts++, pts > 0) {
          t.stylePoints = Math.min(12, (t.stylePoints || 0) + pts);
          let remMid = Math.max(0, (t.midPool || 0) - (t.midPaid || 0)), accel = Math.min(remMid, pts * 75);
          accel > 0 && (t.midPaid = (t.midPaid || 0) + accel, t.sponsorEarned = (t.sponsorEarned || 0) + accel, creditClubCash(s, c, "sponsor", "\u7403\u98CE\u9752\u6625\u8FBE\u6807 \xB7 \u63D0\u524D\u91CA\u653E\u4E2D\u95F4\u76D8", accel));
        }
      }
    }
}
function afterGame(s, w, f, table2, next2) {
  s.day = matchDay(w);
  let self = s.club, r = f.result;
  if (detectMatchStakes(s, w, f, { excludeFixtureId: f.id }), settleClubMatchEconomy(s, w, f), [f.home, f.away].includes(self)) {
    let teams = s.world.clubs, details = teams[f.home].name + " " + r.home + "\u2013" + r.away + " " + teams[f.away].name + (r.penalties ? "\uFF08\u70B9\u7403 " + r.penalties.join("\u2013") + "\uFF09" : ""), bans = Object.keys(r.cards?.[self] || {}).filter((uid) => banById(s, w.kind, uid)).map((uid) => s.world.people[uid]?.name || uid), diag = matchDiagnosis(s, f, self), diagLine = diag.lines[0] ? " \u8D5B\u540E\u8BCA\u65AD\uFF1A" + diag.lines[0] : "";
    message(s, f.id, w.kind === "league" ? "\u8054\u8D5B\u7B2C " + w.round + " \u8F6E" : "\u676F\u8D5B\u6218\u62A5", details + (bans.length ? "\u3002\u4E0B\u573A\u540C\u9879\u8D5B\u4E8B\u505C\u8D5B\u3000" + bans.join("\u3001") : "") + diagLine);
  }
  if (!w.games.every((g) => g.away === null || g.result)) return;
  tickAndSettleWeekInjuries(s, w);
  let rows = table2(s);
  if (publishRoundBuzz(s, w, rows), w.kind === "league" && w.round === 9 && (settleJianghuReputation(s, "mid"), openTransferWindow(s, "winter"), promptWageAsk(s, "winter", rows), s.strength = s.world.clubs.map((t) => strength(s, t.id))), w.kind === "league" && w.round === 18) {
    for (let t of s.world.clubs) {
      ensureClubVault(s, t.id);
      let remBase = Math.max(0, (t.basePool || 0) - (t.basePaid || 0));
      remBase > 0 && (t.basePaid = (t.basePaid || 0) + remBase, creditClubCash(s, t.id, "base_pool", "\u57FA\u672C\u76D8\u5B63\u672B\u5C3E\u6B3E\u7ED3\u6E05", remBase));
      let remMid = Math.max(0, (t.midPool || 0) - (t.midPaid || 0));
      remMid > 0 && (t.midPaid = (t.midPaid || 0) + remMid, creditClubCash(s, t.id, "mid_pool", "\u4E2D\u95F4\u76D8\u5B63\u672B\u5C3E\u6B3E\u7ED3\u6E05", remMid)), syncClubEconomyFields(s, t.id);
    }
    settleJianghuReputation(s, "end"), promptWageAsk(s, "end", rows);
    let myDiv = myDivOf(s), place = rows.findIndex((t) => t.club === self) + 1, moveNote = myDiv > 0 && place <= 2 ? " \u672C\u961F\u65A9\u83B7" + divLabel(myDiv) + "\u7B2C " + place + " \u540D\uFF0C\u76F4\u63A5\u5347\u5165" + divLabel(myDiv - 1) + "\uFF01" : myDiv < 2 && place >= 9 ? " \u672C\u961F\u4F4D\u5217" + divLabel(myDiv) + "\u7B2C " + place + " \u540D\uFF0C\u4E0B\u5B63\u5C06\u964D\u5165" + divLabel(myDiv + 1) + "\uFF08\u8463\u4E8B\u4F1A\u4E0D\u4F1A\u89E3\u96C7\u4F60\uFF0C\u53EF\u7EE7\u7EED\u5E26\u961F\u91CD\u6574\u6740\u56DE\uFF09\u3002" : "";
    message(s, "summary", "\u8463\u4E8B\u4F1A\u8D5B\u5B63\u8BC4\u4F30", divLabel(myDiv) + "\u7B2C " + place + " \u540D\uFF0C" + (place <= s.world.clubs[self].target ? "\u5DF2\u8FBE\u6210\u5E38\u89C4\u76EE\u6807\uFF0C\u4E0B\u5B63\u80A1\u4E1C\u52A0\u62E8\u6C60\u4E0E\u4E2D\u95F4\u76D8\u6743\u91CD\u63D0\u5347\u3002" : "\u672A\u5B8C\u6210\u672C\u5B63\u5E38\u89C4\u76EE\u6807\uFF0C\u4E0B\u5B63\u80A1\u4E1C\u52A0\u62E8\u6C60\u9002\u5EA6\u6536\u7D27\uFF08\u4E0D\u4F1A\u4E0B\u8BFE\uFF09\u3002") + moveNote + " \u672C\u5B63\u65E5\u5E38\u672A\u7528\u4F59\u989D\u5C06\u4E8E\u8D22\u5E74\u672B\u4E0A\u7F34\u80A1\u4E1C\u6E05\u96F6\uFF0C\u5356\u4EBA\u8F6C\u4F1A\u7559\u5B58\uFF08\u5C01\u9876 2,500 \u4E07\uFF09\u53EF\u8DE8\u5B63\u7ED3\u8F6C\u3002\u5E74\u5EA6\u6700\u4F73\u6559\u7EC3\u6765\u81EA" + s.world.clubs[s.best].name + "\u3002");
  }
}
function restoreCover(s, w) {
  s.cover = [], s.matchday = null;
}

// src/game/competition/agenda-engine.js
var BOARD_NAMES = ["\u9AD8\u6587\u7965", "\u5434\u4E91\u6749", "\u91D1\u656C\u4E4B", "\u7AE5\u5353\u5BD2", "\u859B\u9773", "\u827E\u5357", "\u5B89\u6B63\u5CA9", "\u6797\u51E1\u6C5F", "\u4E01\u53EF\u4E00", "\u6E29\u5C11\u4E91"], FAN_NAMES = ["\u5B8B\u84C9", "\u738B\u5C0F\u6EE1", "\u5F20\u5411\u9633", "\u6C5F\u60A6", "\u4E01\u53CC", "\u5B5F\u826F", "\u9648\u6B4C", "\u9646\u9F50", "\u65B9\u7F07", "\u9AD8\u6210"];
function rel54(s, a, b) {
  return clamp(Math.round((bond(s, a, b) - 50) / 20), -2, 2) || 0;
}
function pName(s, id2) {
  return s.world.people[id2]?.name || id2;
}
function slotLineGroup(formationIdx, slotIdx) {
  let role = PLAYER_DATA.formations[formationIdx]?.roles?.[slotIdx] || "";
  return /门将/.test(role) ? 0 : /后卫|中卫/.test(role) ? 1 : /翼卫|后腰|中场|前卫|前腰/.test(role) ? 2 : /锋/.test(role) ? 3 : 2;
}
function shiftEnergy(s, uid, delta) {
  if (!uid || !delta) return;
  let cur = availableEnergyById(s, null, uid);
  (s.energy ??= {})[uid] = { day: s.day, value: clamp(Math.round(cur + delta), 10, 100) };
}
function recordClubCash(s, reason, amount) {
  if (!(!s.world.clubs[s.club] || !Number.isInteger(amount) || amount === 0))
    if (amount > 0) creditClubCash(s, s.club, "other_in", reason, amount);
    else {
      let payAmt = Math.min(-amount, spendableCash(s, s.club));
      payAmt > 0 && spendClubCash(s, s.club, "other_out", reason, payAmt);
    }
}
function addMech(e, label2, tone = "neutral") {
  !e || !label2 || (e.mechNotes ??= []).push({ label: label2, tone });
}
function shiftRel(L, s, e, a, b, delta) {
  if (!a || !b || a === b || !delta) return;
  let was = rel54(s, a, b), now = clamp(was + delta, -2, 2);
  now !== was && (link(s, a, b, now * 20 + 50 - bond(s, a, b), e.title), (e.effects ??= []).push({ a, b, aName: pName(s, a), bName: pName(s, b), was, now }));
}
function createAgendaLife() {
  return {
    v: 2,
    serial: 0,
    year: 0,
    today: -1,
    focus: null,
    queue: [],
    // pending interactive decisions (serialized cleanly in save)
    stage: null,
    // pending no-choice short or narrative echo
    note: null,
    // event id whose immediate result card is displayed
    badges: [],
    // post-match follow-up alert banners
    people: {},
    // lightweight name cache for history rendering
    history: [],
    // resolved events
    ledger: {},
    // playerId -> concrete cross-season memory entries
    agendas: [],
    // active multi-step arcs
    agendaLastYear: {},
    usedJokes: [],
    usedSpecials: [],
    usedTopicsYear: {},
    stats: {},
    prevSquad: [],
    leftLastSeason: [],
    recentMatches: [],
    seasonDecisions: 0,
    seasonShorts: 0,
    lastEventDay: -10,
    lastDecisionDay: -10,
    lastShortDay: -10,
    outForMatch: {},
    outReason: {},
    lifecycleCountYear: 0,
    lastLifecycleDay: -30,
    pendingBets: [],
    currentElig: {}
  };
}
function ensureStaffEntities(s, L) {
  let c = s.club, boardId = "board" + c, fanId = "fans" + c;
  s.world.people[boardId] ??= { id: boardId, job: "\u8463\u4E8B\u957F", name: BOARD_NAMES[c] }, s.world.people[fanId] ??= { id: fanId, job: "\u7403\u8FF7\u4EE3\u8868", name: FAN_NAMES[c] };
  let t = s.world.clubs[c], staff = {
    coach: t.boss,
    assistant: t.staff[0]?.id,
    doctor: t.staff[3]?.id,
    board: boardId,
    fan: fanId
  };
  if (L)
    for (let id2 of [...t.shirts, ...t.youth || [], t.boss, ...t.staff.map((x) => x.id), boardId, fanId]) {
      let p = s.world.people[id2];
      p && (L.people[id2] = { ...L.people[id2] || {}, name: p.name });
    }
  return staff;
}
function addLedger(L, pid, entry) {
  let list2 = L.ledger[pid] ??= [];
  list2.push(entry), list2.length > 6 && list2.shift();
}
function repairLedger(L, pid, tag) {
  for (let it of L.ledger[pid] || []) it.tag === tag && (it.repaired = !0);
}
function startSeasonLife(L, s) {
  let c = s.club, switchedClub = L.focus != null && L.focus !== c;
  L.focus = c, ensureStaffEntities(s, L);
  let ids = s.world.clubs[c].shirts.slice(), leftLastSeason = switchedClub ? [] : (L.prevSquad || []).filter((id2) => !ids.includes(id2));
  L.year = s.season, L.today = Math.max(-1, s.day), s.day === 0 && !s.prepared && (L.today = -1), L.badges = [], L.seasonDecisions = 0, L.seasonShorts = 0, L.jianghuCountYear = 0, L.lifecycleCountYear = 0, L.lastLifecycleDay = -30, L.lastEventDay = -10, L.lastDecisionDay = -10, L.lastShortDay = -10, L.usedTopicsYear = {}, L.outForMatch = {}, L.outReason = {}, L.pendingBets = [], L.pendingFocus = [], L.agendas = [], switchedClub && (L.recruitGoal = null), ensureJianghu(s), L.stats = {};
  for (let id2 of ids)
    L.stats[id2] = {
      played: 0,
      goals: 0,
      assists: 0,
      dry: 0,
      streak: 0,
      last5: [],
      lastMatchDay: -99,
      lastGoals: 0,
      lastAssists: 0,
      lastOpp: "",
      cleanSheets: 0,
      concededLast: 0
    };
  L.leftLastSeason = leftLastSeason, L.recentMatches = [], L.prevSquad = ids;
  for (let e of L.history)
    if (e.reviewContract && !e.follow && e.year < s.season) {
      let dest = s.world.clubs.find((t) => t.shirts.includes(e.a)), ct = s.world.contracts[e.a];
      e.follow = switchedClub ? dest ? `\u65B0\u5B63\u6548\u529B${dest.name}\u3002` : "\u65B0\u5B63\u6682\u79BB\u8054\u8D5B\u4E00\u7EBF\u961F\u3002" : dest?.id === c ? `\u65B0\u5B63\u7559\u961F\uFF0C\u5408\u540C\u5EF6\u81F3\u7B2C ${ct?.until ?? s.season} \u5B63\u3002` : dest ? `\u5B63\u672B\u79BB\u961F\uFF0C\u5DF2\u52A0\u76DF${dest.name}\u3002` : "\u5B63\u672B\u79BB\u961F\uFF0C\u6682\u79BB\u8054\u8D5B\u4E00\u7EBF\u961F\u3002", e.followSeason = s.season;
    }
  if (L.recruitGoal && !L.recruitGoal.fulfilled && s.season > L.recruitGoal.startSeason) {
    let goal = L.recruitGoal, ev = L.history[goal.eventId - 1];
    if (ids.includes(goal.askedBy)) {
      let boss = s.world.clubs[c].boss;
      shiftRel(L, s, ev || { title: "\u5F15\u63F4\u627F\u8BFA\u5931\u7EA6", effects: [] }, goal.askedBy, boss, -1), addLedger(L, goal.askedBy, {
        year: s.season,
        day: 0,
        tag: "broken_promise",
        who: boss,
        detail: `\u627F\u8BFA\u8865\u5F3A${goal.posLabel}\u5374\u6574\u4E2A\u4F11\u8D5B\u671F\u4E00\u5175\u672A\u8865`,
        eventId: goal.eventId
      }), ev && (ev.follow = `\u6574\u4E2A\u4F11\u8D5B\u671F\u672A\u8865\u8FDB${goal.posLabel}\uFF0C${goal.askedByName}\u8BB0\u4E0B\u4E86\u8FD9\u7B14\u5931\u7EA6\u65E7\u8D26\u3002`, ev.followSeason = s.season, L.badges.includes(ev.id) || L.badges.push(ev.id));
    }
    L.recruitGoal = null;
  }
  for (let e of L.history)
    s.season - e.year > 10 && !e.compacted && (e.compacted = !0, e.lines = e.lines.slice(0, 1), delete e.choiceCodes, delete e.payload, e.choices?.length && (e.choices = []));
  for (let pid of Object.keys(L.ledger))
    s.world.people[pid] || delete L.ledger[pid];
}
function onClubSignedPlayer(L, s, uid) {
  if (!L || !L.recruitGoal || L.recruitGoal.fulfilled || !uid) return !1;
  let p = s.world.people[uid];
  if (!p || group2(p) !== L.recruitGoal.group) return !1;
  let goal = L.recruitGoal;
  goal.fulfilled = !0;
  let ev = L.history[goal.eventId - 1], boss = s.world.clubs[s.club]?.boss;
  return s.world.clubs[s.club]?.shirts.includes(goal.askedBy) && (shiftRel(L, s, ev || { title: "\u5151\u73B0\u5F15\u63F4\u627F\u8BFA", effects: [] }, goal.askedBy, boss, 1), addLedger(L, goal.askedBy, {
    year: s.season,
    day: Math.max(0, s.day),
    tag: "kept_promise",
    who: boss,
    detail: `\u7B2C ${s.season} \u5B63\u8865\u8FDB${goal.posLabel}\u65B0\u63F4${p.name}\uFF0C\u5151\u73B0\u5F15\u63F4\u627F\u8BFA`,
    eventId: goal.eventId
  })), ev && (ev.follow = `\u5DF2\u8865\u8FDB${goal.posLabel}\u65B0\u63F4 ${p.name}\uFF0C\u5151\u73B0\u5F15\u63F4\u627F\u8BFA\uFF01`, ev.followDay = Math.max(0, s.day), addMech(ev, `\u5DF2\u8865\u5F3A${goal.posLabel}\uFF1A${p.name}`, "good"), L.badges.includes(ev.id) || L.badges.push(ev.id)), L.recruitGoal = null, !0;
}
function endSeasonLife(L, s) {
  for (let ag of L.agendas || [])
    if (!ag.done) {
      if (ag.type === "seat_fight" && ag.policy === "promise" && ag.stage === 1 && !ag.settledDay) {
        let ev = L.history[ag.stage1EventId - 1];
        ev && !ev.follow && (ev.follow = "\u8D5B\u5B63\u7ED3\u675F\u524D\u6709\u6548\u573A\u6B21\u4E0D\u8DB3\uFF0C\u4E0D\u5224\u5931\u7EA6\u3002", L.badges.push(ev.id));
      }
      ag.done = !0;
    }
  L.agendas = [];
  for (let id2 of Object.keys(L.outForMatch || {}))
    L.people[id2] && delete L.people[id2].out;
  L.outForMatch = {}, L.outReason = {}, L.pendingBets = [], L.pendingFocus = [];
}
function onBeforeMatch(L, s, w, f) {
  let c = s.club;
  if (f.home !== c && f.away !== c) return;
  let ids = s.world.clubs[c].shirts;
  L.currentElig = Object.fromEntries(ids.map((id2) => [id2, !banById(s, w.kind, id2)]));
  let activeSetup = (s.matchday?.key === w.kind + "-" + w.round ? s.matchday : s.plan) || { formation: 0, starters: [] }, regularStarters = s.plan?.starters || [], regularEligible = regularStarters.filter((id2) => !banById(s, w.kind, id2));
  L.currentMatchSetup = {
    kind: w.kind,
    fixtureId: f.id,
    formation: activeSetup.formation ?? 0,
    starters: [...activeSetup.starters || []],
    regularStarters: [...regularStarters],
    regularEligibleCount: regularEligible.length,
    regularEligibleIds: regularEligible
  };
}
function onAfterMatch(L, s, w, f, rows) {
  let c = s.club;
  if (f.home !== c && f.away !== c) return;
  let day = matchDay(w), oppId = f.home === c ? f.away : f.home, oppName = s.world.clubs[oppId].name, gf = f.home === c ? f.result.home : f.result.away, ga = f.home === c ? f.result.away : f.result.home, playedRows = f.lineups[c] || [], rank = rows ? rows.findIndex((r) => r.club === c) + 1 : 5, staff = ensureStaffEntities(s, L), coach = staff.coach, setup2 = L.currentMatchSetup?.fixtureId === f.id ? L.currentMatchSetup : null;
  L.recentMatches.push({
    id: f.id,
    day,
    kind: w.kind,
    round: w.round,
    oppId,
    oppName,
    gf,
    ga,
    won: gf > ga,
    lost: gf < ga,
    rank,
    lineup: playedRows
  }), L.recentMatches.length > 10 && L.recentMatches.shift();
  let ids = s.world.clubs[c].shirts;
  for (let id2 of ids) {
    let st = L.stats[id2];
    if (!st) continue;
    let row = playedRows.find((r) => r[0] === id2), elig = L.currentElig?.[id2] ?? !0;
    L.outForMatch[id2] === f.id && (delete L.outForMatch[id2], L.outReason && delete L.outReason[id2], L.people[id2] && delete L.people[id2].out), row ? (st.played++, st.goals += row[1], st.assists += row[2], st.lastGoals = row[1], st.lastAssists = row[2], st.lastMatchDay = day, st.lastOpp = oppName, st.streak++, st.dry = row[1] > 0 ? 0 : st.dry + 1, group2(s.world.people[id2]) === 0 && (st.concededLast = ga, ga === 0 && st.cleanSheets++)) : (st.streak = 0, st.lastGoals = 0, st.lastAssists = 0), elig && (st.last5 = [...st.last5, { played: !!row, day, opp: oppName, goals: row?.[1] || 0, assists: row?.[2] || 0 }].slice(-5));
  }
  let pushBadge = (evId) => {
    evId && !L.badges.includes(evId) && L.badges.push(evId);
  };
  for (let ag of L.agendas) {
    if (ag.done || ag.settledDay != null) continue;
    if (!ids.includes(ag.a)) {
      ag.done = !0;
      continue;
    }
    let row = playedRows.find((r) => r[0] === ag.a), elig = L.currentElig?.[ag.a] ?? !0, ev = L.history[ag.stage1EventId - 1];
    if (ag.type === "seat_fight" && ag.stage === 1 && ag.awaitingMatches > 0) {
      if (!elig) continue;
      if (ag.checks.push({ day, opp: oppName, played: !!row, goals: row?.[1] || 0, assists: row?.[2] || 0 }), ag.awaitingMatches--, ag.policy === "promise" && row)
        ag.outcome = "kept", ag.settledDay = day, ev && (ev.follow = `\u5BF9${oppName}\uFF0C${pName(s, ag.a)}\u5B9E\u9645\u767B\u573A\uFF0C\u6559\u7EC3\u5151\u73B0\u4E86\u51FA\u573A\u627F\u8BFA\u3002`, ev.followDay = day, pushBadge(ev.id), shiftRel(L, s, ev, ag.a, coach, 1)), recordRep(s, { trust: 2, youth: years(s, s.world.people[ag.a]) <= 23 ? 1 : 0 }, { author: "\u8DB3\u575B\u9510\u8BC4", tag: "\u8A00\u51FA\u5FC5\u884C", uid: ag.a, club: c, text: `\u3010\u8BF4\u5230\u505A\u5230\u3011\u627F\u8BFA\u7ED9${pName(s, ag.a)}\u51FA\u573A\u673A\u4F1A\u540E\u7ACB\u523B\u5151\u73B0\uFF0C\u5168\u8054\u76DF\u66FF\u8865\u7403\u5458\u90FD\u5728\u70B9\u8D5E\u3002` }), repairLedger(L, ag.a, "broken_promise"), addLedger(L, ag.a, { year: s.season, day, tag: "kept_promise", who: ag.b, detail: `\u7B2C ${s.season} \u5B63\u6559\u7EC3\u627F\u8BFA\u4E24\u573A\u5185\u51FA\u573A\u5E76\u5151\u73B0`, eventId: ag.stage1EventId });
      else if (ag.awaitingMatches === 0)
        if (ag.policy === "promise")
          ag.outcome = "broken", ag.settledDay = day, ev && (ev.follow = `\u7EA6\u5B9A\u4E24\u573A\u6709\u6548\u6BD4\u8D5B\u7ED3\u675F\uFF08\u672B\u6218\u5BF9${oppName}\uFF09\uFF0C${pName(s, ag.a)}\u5747\u672A\u767B\u573A\u2014\u2014\u6559\u7EC3\u5931\u7EA6\u3002`, ev.followDay = day, pushBadge(ev.id), shiftRel(L, s, ev, ag.a, coach, -1)), recordRep(s, { trust: -3 }, { author: "\u66F4\u8863\u5BA4\u89C2\u5BDF", tag: "\u5931\u7EA6\u98CE\u6CE2", uid: ag.a, club: c, text: `\u3010\u627F\u8BFA\u843D\u7A7A\u3011\u7B54\u5E94\u8BA9${pName(s, ag.a)}\u4E24\u573A\u5185\u767B\u573A\u5374\u8FDE\u5750\u677F\u51F3\uFF0C\u4E3B\u5E05\u53E3\u7891\u660E\u663E\u53D7\u635F\u3002` }), addLedger(L, ag.a, { year: s.season, day, tag: "broken_promise", who: ag.b, detail: `\u7B2C ${s.season} \u5B63\u627F\u8BFA\u4E24\u573A\u5185\u51FA\u573A\u5374\u8FDE\u5750\u677F\u51F3\uFF08\u5931\u7EA6\uFF09`, eventId: ag.stage1EventId });
        else {
          let playedCount = ag.checks.filter((x) => x.played).length;
          ag.outcome = playedCount > 0 ? "earned_minute" : "still_benched", ag.settledDay = day, ev && (ev.follow = `\u968F\u540E\u4E24\u573A\u6709\u6548\u6BD4\u8D5B\uFF08\u81F3\u5BF9${oppName}\uFF09\uFF0C${pName(s, ag.a)}\u5B9E\u9645\u51FA\u573A ${playedCount} \u6B21\u3002`, ev.followDay = day, pushBadge(ev.id));
        }
    } else if (ag.type === "staff_clash" && ag.stage === 1 && ag.awaitingMatches > 0) {
      if (ag.checks.push({ day, opp: oppName, played: !!row, goals: row?.[1] || 0, assists: row?.[2] || 0, gf, ga }), ag.awaitingMatches--, ag.awaitingMatches === 0)
        if (ag.settledDay = day, ag.sub === "doctor" && ag.policy === "back_staff")
          if (row)
            ag.outcome = "rest_breached", shiftRel(L, s, ev || { title: "\u8FDD\u80CC\u961F\u533B\u8F6E\u4F11", effects: [] }, staff.doctor, coach, -1), shiftEnergy(s, ag.a, -12), ev && (ev.follow = `\u7B54\u5E94\u961F\u533B\u8BA9${pName(s, ag.a)}\u8F6E\u4F11\u5374\u4ECD\u6D3E\u4E0A\u573A\uFF1A\u961F\u533B\u4E0D\u6EE1\uFF0C\u8D5B\u540E\u989D\u5916\u75B2\u52B3 -12% \u4F53\u80FD\u3002`, ev.followDay = day, addMech(ev, `${pName(s, ag.a)} \u989D\u5916\u75B2\u52B3 -12%`, "bad"), pushBadge(ev.id));
          else {
            ag.outcome = "sat_out";
            let docTrait = s.world.clubs[c]?.staff?.[3]?.trait, docBonus = docTrait === "exclub" || docTrait === "academy" ? 18 : 15;
            shiftEnergy(s, ag.a, docBonus), ev && (ev.follow = `\u5BF9${oppName}\u6309\u961F\u533B\u5EFA\u8BAE\u8F6E\u4F11 1 \u573A\uFF0C${pName(s, ag.a)}\u4F53\u80FD\u6062\u590D +${docBonus}%\u3002`, ev.followDay = day, addMech(ev, `${pName(s, ag.a)} \u4F53\u80FD +${docBonus}%`, "good"), pushBadge(ev.id));
          }
        else {
          let good = row && (row[1] > 0 || row[2] > 0 || group2(s.world.people[ag.a]) <= 1 && ga === 0 || gf > ga);
          ag.outcome = row ? good ? "player_proved" : "staff_proved" : "sat_out", ag.sub === "doctor" && ag.policy === "back_player" && ag.outcome === "staff_proved" && (shiftEnergy(s, ag.a, -8), ev && addMech(ev, `${pName(s, ag.a)} \u786C\u6491\u75B2\u52B3 -8%`, "bad"));
        }
    } else if (ag.type === "recruit_push" && ag.stage === 1 && ag.awaitingMatches > 0) {
      let bRow = playedRows.find((r) => r[0] === ag.b);
      if (ag.checks.push({ day, opp: oppName, gf, ga, won: gf > ga, lost: gf < ga, bPlayed: !!bRow, bGoals: bRow?.[1] || 0, bAssists: bRow?.[2] || 0 }), ag.awaitingMatches--, ag.awaitingMatches === 0) {
        ag.settledDay = day;
        let bShone = ag.checks.some((x) => x.bGoals > 0 || x.bAssists > 0 || ag.weakGroup <= 1 && x.bPlayed && x.ga === 0), teamStruggled = ag.checks.filter((x) => x.lost || ag.weakGroup === 3 && x.gf === 0 || ag.weakGroup <= 1 && x.ga >= 2).length >= 2;
        ag.outcome = bShone ? "target_proved" : teamStruggled ? "weakness_exposed" : "mixed";
      }
    } else if (ag.type === "drought_pact" && ag.stage === 1 && ag.awaitingMatches > 0) {
      if (!row) continue;
      ag.checks.push({ day, opp: oppName, goals: row[1], assists: row[2] }), ag.awaitingMatches--;
      let scored = row[1] > 0, assisted = row[2] > 0;
      (scored || ag.policy === "assist_metric" && assisted || ag.awaitingMatches === 0) && (ag.settledDay = day, ag.outcome = scored ? "scored" : ag.policy === "assist_metric" && assisted ? "assist_hit" : "still_dry", ev && (ev.follow = `\u5BF9${oppName}\uFF0C${pName(s, ag.a)}\u8FDB ${row[1]} \u7403\u3001\u52A9\u653B ${row[2]} \u6B21\u3002`, ev.followDay = day, pushBadge(ev.id)));
    } else if (ag.type === "veteran_crossroad" && ag.stage === 1 && ag.awaitingMatches > 0) {
      let bRow = playedRows.find((r) => r[0] === ag.b);
      if (ag.checks.push({ day, opp: oppName, vetPlayed: !!row, kidPlayed: !!bRow }), ag.awaitingMatches--, ag.awaitingMatches === 0) {
        ag.settledDay = day;
        let kp = ag.checks.filter((x) => x.kidPlayed).length, vp = ag.checks.filter((x) => x.vetPlayed).length;
        ag.policy === "back_vet" ? vp === 0 || kp > vp ? (ag.outcome = "vet_breached", ev && (shiftRel(L, s, ev, ag.a, coach, -1), ev.follow = `\u627F\u8BFA\u7A33\u4F4F\u8001\u5C06${pName(s, ag.a)}\u4E3B\u529B\u5374\u8FDE\u7EED\u5F03\u7528/\u8BA9\u4F4D\uFF08\u8001\u5C06 ${vp} \u573A vs \u65B0\u4EBA ${kp} \u573A\uFF09\u2014\u2014\u5931\u7EA6\u3002`, ev.followDay = day, pushBadge(ev.id)), addLedger(L, ag.a, { year: s.season, day, tag: "broken_promise", who: ag.b, detail: "\u627F\u8BFA\u7A33\u4F4F\u8001\u5C06\u4E3B\u529B\u5374\u8FDE\u7EED\u5F03\u7528\uFF08\u5931\u7EA6\uFF09", eventId: ag.stage1EventId })) : ag.outcome = "vet_held" : ag.policy === "push_youth" ? kp === 0 ? (ag.outcome = "kid_breached", ev && (shiftRel(L, s, ev, ag.b, coach, -1), ev.follow = `\u627F\u8BFA\u7ED9\u5E74\u8F7B\u7684${pName(s, ag.b)}\u5B9E\u6218\u673A\u4F1A\u5374\u4E24\u573A\u672A\u4E0A\u2014\u2014\u5931\u7EA6\u3002`, ev.followDay = day, pushBadge(ev.id)), addLedger(L, ag.b, { year: s.season, day, tag: "broken_promise", who: ag.a, detail: "\u627F\u8BFA\u7ED9\u5E74\u8F7B\u4EBA\u5B9E\u6218\u673A\u4F1A\u5374\u4E24\u573A\u672A\u4E0A\uFF08\u5931\u7EA6\uFF09", eventId: ag.stage1EventId })) : ag.outcome = "kid_rose" : ag.outcome = vp >= 1 && kp >= 1 ? "pair_kept" : "pair_uneven";
      }
    } else if (ag.type === "selfish_clash" && ag.stage === 1 && ag.awaitingMatches > 0) {
      if (!row) continue;
      ag.checks.push({ day, opp: oppName, goals: row[1], assists: row[2], gf, ga }), ag.awaitingMatches--, ag.awaitingMatches === 0 && (ag.settledDay = day, ag.outcome = row[2] > 0 ? "shared_ball" : row[1] > 0 ? "scored_solo" : "blanked", ev && (ev.follow = `\u5BF9${oppName}\uFF0C${pName(s, ag.a)}\u8FDB ${row[1]} \u7403\u3001\u52A9\u653B ${row[2]} \u6B21\u3002`, ev.followDay = day, pushBadge(ev.id)));
    } else if (ag.type === "cup_priority" && ag.stage === 1 && ag.awaitingMatches > 0) {
      if (w.kind !== "cup" || ag.cupFixtureId && f.id !== ag.cupFixtureId) continue;
      let actualStarters = setup2?.starters?.length ? setup2.starters : playedRows.slice(0, 11).map((r) => r[0]), regElig = setup2?.regularEligibleIds?.length ? setup2.regularEligibleIds : (s.plan?.starters || []).filter((id2) => L.currentElig?.[id2] ?? !0), overlap = regElig.filter((id2) => actualStarters.includes(id2)).length, reqFull = Math.min(8, regElig.length), rotated = Math.max(0, regElig.length - overlap), cupWon = gf > ga || f.result.penaltyWinner === c;
      ag.checks.push({ day, opp: oppName, gf, ga, won: cupWon, overlap, rotated, reqFull }), ag.awaitingMatches--, ag.settledDay = day, ag.policy === "go_cup" ? overlap < reqFull ? (ag.outcome = "cup_breached", ev && (shiftRel(L, s, ev, ag.a, coach, -1), ev.follow = `\u676F\u8D5B\u5BF9${oppName}\u4EC5\u4E0A ${overlap}/${reqFull} \u540D\u5E38\u7528\u4E3B\u529B\u2014\u2014\u672A\u5151\u73B0\u5168\u4E3B\u529B\u627F\u8BFA\uFF08\u5931\u7EA6\uFF09\u3002`, ev.followDay = day, pushBadge(ev.id)), addLedger(L, ag.a, { year: s.season, day, tag: "broken_promise", who: staff.board, detail: "\u627F\u8BFA\u676F\u8D5B\u5168\u4E3B\u529B\u5374\u5927\u5E45\u8F6E\u6362\uFF08\u5931\u7EA6\uFF09", eventId: ag.stage1EventId })) : (ag.outcome = cupWon ? "cup_kept_win" : "cup_kept_loss", ev && (ev.follow = `\u676F\u8D5B\u5BF9${oppName}\u6392\u51FA ${overlap} \u540D\u5E38\u7528\u4E3B\u529B\uFF0C${cupWon ? "\u5151\u73B0\u627F\u8BFA\u5E76\u664B\u7EA7\uFF01" : "\u5151\u73B0\u627F\u8BFA\u4F46\u9057\u61BE\u51FA\u5C40\u3002"}`, ev.followDay = day, pushBadge(ev.id))) : rotated < 3 && regElig.length >= 6 ? (ag.outcome = "rotate_breached", ev && (shiftRel(L, s, ev, staff.board, coach, -1), ev.follow = `\u676F\u8D5B\u5BF9${oppName}\u4EC5\u8F6E\u6362 ${rotated} \u540D\u4E3B\u529B\u2014\u2014\u672A\u6309\u627F\u8BFA\u4FDD\u62A4\u8054\u8D5B\u4F53\u80FD\uFF08\u8463\u4E8B\u957F\u4E0D\u6EE1\uFF09\u3002`, ev.followDay = day, pushBadge(ev.id))) : (ag.outcome = "rotate_kept", ev && (shiftRel(L, s, ev, staff.board, coach, 1), ev.follow = `\u676F\u8D5B\u5BF9${oppName}\u8F6E\u6362 ${rotated} \u540D\u4E3B\u529B\uFF0C\u6309\u627F\u8BFA\u7A33\u4F4F\u4E86\u8054\u8D5B\u4F53\u80FD\u3002`, ev.followDay = day, pushBadge(ev.id)));
    } else if (ag.type === "pos_switch" && ag.stage === 1 && ag.awaitingMatches > 0) {
      let slotIdx = (setup2?.starters || []).indexOf(ag.a), slotGrp = slotIdx >= 0 ? slotLineGroup(setup2?.formation ?? 0, slotIdx) : -1, origGrp = ag.origGroup ?? group2(s.world.people[ag.a]), pushedForward = !!row && slotIdx >= 0 && slotGrp > origGrp;
      if (ag.checks.push({ day, opp: oppName, gf, ga, won: gf > ga, played: !!row, goals: row?.[1] || 0, assists: row?.[2] || 0, pushedForward }), ag.awaitingMatches--, ag.settledDay = day, ag.policy === "try_it")
        if (!pushedForward)
          ag.outcome = "switch_breached", ev && (shiftRel(L, s, ev, ag.a, coach, -1), ev.follow = `\u5BF9${oppName}\u672A\u5C06${pName(s, ag.a)}\u6392\u5230\u66F4\u9760\u524D\u4F4D\u7F6E\uFF08${ag.targetLabel || "\u524D\u573A"}\uFF09\u2014\u2014\u6559\u7EC3\u5931\u7EA6\u3002`, ev.followDay = day, pushBadge(ev.id)), addLedger(L, ag.a, { year: s.season, day, tag: "broken_promise", who: coach, detail: "\u627F\u8BFA\u4E0B\u573A\u5C1D\u8BD5\u524D\u63D2\u4F4D\u7F6E\u5374\u672A\u8C03\u6574\u7AD9\u4F4D\uFF08\u5931\u7EA6\uFF09", eventId: ag.stage1EventId });
        else {
          let contributed = row[1] > 0 || row[2] > 0;
          ag.outcome = contributed ? "experiment_hit" : "experiment_flat", ev && (ev.follow = `\u5BF9${oppName}\u6309\u7EA6\u524D\u79FB\u4F4D\u7F6E\u51FA\u6218\uFF0C\u4EA4\u51FA ${row[1]} \u7403 ${row[2]} \u52A9\u653B\u3002`, ev.followDay = day, pushBadge(ev.id));
        }
      else
        ag.outcome = "stayed_put";
    } else if (["captain_split", "press_leak", "youth_challenge", "bonus_dispute"].includes(ag.type) && ag.stage === 1 && ag.awaitingMatches > 0 && (ag.checks.push({ day, opp: oppName, gf, ga, won: gf > ga, lost: gf < ga, played: !!row, goals: row?.[1] || 0, assists: row?.[2] || 0 }), ag.awaitingMatches--, ag.awaitingMatches === 0)) {
      ag.settledDay = day;
      let wonAny = ag.checks.some((x) => x.won), cleanAny = ag.checks.some((x) => x.ga === 0);
      ag.type === "bonus_dispute" ? (ag.outcome = cleanAny ? "clean_sheet" : "conceded", ag.policy === "feature_def" && ga === 0 && (recordClubCash(s, "\u96F6\u5C01\u8D62\u7403\u5956", -100), ev && (ev.follow = `\u5BF9${oppName}\u5B8C\u6210\u96F6\u5C01\uFF0C\u4FF1\u4E50\u90E8\u53D1\u653E\u96F6\u5C01\u5956 10 \u4E07\uFF01`, ev.followDay = day, addMech(ev, "\u96F6\u5C01\u5956 -10 \u4E07", "neutral"), pushBadge(ev.id)))) : ag.outcome = wonAny ? "rebound_win" : "still_rough";
    }
  }
  for (let bet of L.pendingBets) {
    if (bet.done) continue;
    bet.done = !0;
    let ev = L.history[bet.eventId - 1];
    if (!ev) continue;
    let row = playedRows.find((r) => r[0] === bet.a);
    if (bet.kind === "noodle_eggs")
      row ? ga === 0 ? (ev.follow = `\u5BF9${oppName}\u96F6\u5C01\uFF01\u9762\u9986\u771F\u7ED9\u5168\u8857\u591A\u52A0\u4E86\u4E00\u4E2A\u86CB\uFF0C\u8001\u677F\u628A${pName(s, bet.a)}\u7684\u7167\u7247\u8D34\u5728\u6536\u94F6\u53F0\u6B63\u4E2D\uFF1A\u201C\u4ECA\u5929\u4E00\u4E2A\u6CA1\u6F0F\u3002\u201D`, shiftRel(L, s, ev, bet.a, s.world.clubs[c].boss, 1)) : ev.follow = `\u5BF9${oppName}\u4E22\u4E86 ${ga} \u7403\u3002\u9762\u9986\u6CA1\u6302\u514D\u8D39\u724C\uFF0C\u4F46\u8001\u677F\u7ED9${pName(s, bet.a)}\u7897\u91CC\u5077\u5077\u5367\u4E86\u4FE9\u86CB\uFF1A\u201C\u4E00\u4E2A\u7B97\u6211\u7684\uFF0C\u4E00\u4E2A\u7B97\u6559\u7EC3\u538B\u60CA\u3002\u201D` : ev.follow = `\u5BF9${oppName}\uFF0C${pName(s, bet.a)}\u6CA1\u4E0A\u573A\u3002\u9762\u9986\u8001\u677F\u628A\u9E21\u86CB\u7559\u7ED9\u4E86\u4E0A\u573A\u95E8\u5C06\uFF1A\u201C\u8C01\u5B88\u7684\u7B97\u8C01\u7684\u3002\u201D`;
    else if (bet.kind === "barber_bet")
      row ? row[1] > 0 ? (ev.follow = `\u5BF9${oppName}\u8FDB\u4E86 ${row[1]} \u7403\uFF01${pName(s, bet.a)}\u8D5B\u540E\u771F\u5E26\u7740\u5168\u961F\u53BB\u7406\u53D1\u5E97\u5151\u73B0\u4E86\u514D\u5355\uFF0C\u8001\u677F\u8FB9\u526A\u8FB9\u558A\u201C\u4E0B\u573A\u522B\u518D\u8FDB\u4E86\u201D\u3002`, shiftRel(L, s, ev, bet.a, s.world.clubs[c].boss, 1)) : ev.follow = `\u5BF9${oppName}\u6CA1\u8FDB\u7403\u3002${pName(s, bet.a)}\u6234\u7740\u68D2\u7403\u5E3D\u8FDB\u7684\u66F4\u8863\u5BA4\uFF0C\u961F\u53CB\u95EE\u53D1\u578B\u600E\u4E48\u6837\uFF0C\u4ED6\u8BF4\u201C\u81F3\u5C11\u7701\u4E86\u53D1\u80F6\u94B1\u201D\u3002` : ev.follow = `\u5BF9${oppName}\uFF0C${pName(s, bet.a)}\u6CA1\u4E0A\u573A\u3002\u7406\u53D1\u5E08\u628A\u9884\u7EA6\u5355\u6298\u6210\u7EB8\u98DE\u673A\uFF1A\u201C\u5750\u677F\u51F3\u4E0D\u7B97\u8F93\uFF0C\u4E0B\u56DE\u518D\u6765\u3002\u201D`;
    else if (bet.kind === "rain_umbrella")
      gf > ga ? (ev.follow = `\u5BF9${oppName} ${gf}\u2013${ga} \u8D62\u7403\uFF01\u7EC8\u573A\u540E\u5C0F\u7403\u8FF7\u5728\u901A\u9053\u53E3\u63A5\u8FC7\u7B7E\u6EE1\u540D\u7684\u9EC4\u96E8\u4F1E\uFF0C\u4ED6\u7238\u7B11\u7740\u8BF4\uFF1A\u201C\u4E0B\u573A\u4E3B\u573A\u7684\u7968\u5DF2\u7ECF\u4E70\u597D\u4E86\u3002\u201D`, shiftRel(L, s, ev, bet.a, s.world.clubs[c].boss, 1)) : ev.follow = `\u5BF9${oppName} ${gf}\u2013${ga} \u6CA1\u8D62\u3002${pName(s, bet.a)}\u51FA\u53BB\u8FD8\u4F1E\uFF0C\u5C0F\u5B69\u6446\u6446\u624B\uFF1A\u201C\u518D\u501F\u4F60\u4E00\u573A\uFF0C\u4E0B\u56DE\u8D62\u4E86\u518D\u8FD8\uFF01\u201D`;
    else if (bet.kind === "wedding_match") {
      let scoreText = `${s.world.clubs[c].name} ${gf}\u2013${ga} ${oppName}`;
      ev.follow = row ? `${scoreText}\u3002${pName(s, bet.a)}\u8D76\u4E0A\u4E86\u6BD4\u8D5B\u5E76\u767B\u573A\u3002` : `${scoreText}\u3002${pName(s, bet.a)}\u7559\u5728\u5BB6\u4E2D\u529E\u5A5A\u793C\uFF0C\u7F3A\u5E2D\u672C\u573A\u3002`;
    }
    ev.followDay = day, pushBadge(ev.id);
  }
  L.pendingBets = L.pendingBets.filter((b) => !b.done), tryTriggerFocusEvent(L, s, day, w, f, playedRows, gf, ga, staff);
}
function tryTriggerFocusEvent(L, s, day, w, f, playedRows, gf, ga, staff) {
  let focus = s.focusTraining;
  if (!focus || !playedRows?.length) return null;
  let c = s.club, oppId = f.home === c ? f.away : f.home, oppName = s.world.clubs[oppId]?.name || "\u5BF9\u624B", staffLvl = s.world.clubs[c].staff?.[2]?.level || 1, step1 = staffLvl >= 7 ? 4 : 5, step2 = staffLvl >= 7 ? 9 : 11;
  for (let [uid, slot] of Object.entries(focus)) {
    if (!slot || (slot.events || 0) >= 2) continue;
    let row = playedRows.find((r) => r[0] === uid);
    if (!row) continue;
    let p = s.world.people[uid];
    if (!p) continue;
    slot.types ??= [];
    let goals = row[1] || 0, assists = row[2] || 0, isShine = !slot.types.includes("shine") && (goals > 0 || assists > 0 || group2(p) <= 1 && ga === 0), isSlump = !slot.types.includes("slump") && (slot.apps || 0) >= 2 && gf < ga && goals === 0 && assists === 0, isMilestone = (slot.apps || 0) >= ((slot.events || 0) === 0 ? step1 : step2), kind = isShine ? "shine" : isSlump ? "slump" : isMilestone ? "milestone" : null;
    if (kind)
      return slot.events = (slot.events || 0) + 1, slot.types.push(kind), (L.pendingFocus ??= []).push({ uid, kind, ctx: { oppName, gf, ga, goals, assists, apps: slot.apps || 0 }, fireDay: day + 1 }), !0;
  }
  return null;
}

// src/game/competition/life-game.js
var next = (s) => s.weeks.find((w) => !w.games.length || w.games.some((f) => f.away !== null && !f.result)), mine = (s, w) => w?.games.find((f) => !f.result && f.away !== null && [f.home, f.away].includes(s.club));
function blocked(s) {
  return !!(s.life?.stage || s.life?.queue?.length || s.life?.note);
}
function ready(s) {
  let L = s.life;
  return (!L || L.v !== 2) && (L = s.life = createAgendaLife()), ensureStaffEntities(s, L), L.year !== s.season && startSeasonLife(L, s), L;
}
function ensureLife(s) {
  return ready(s);
}
function checkEligible(s, w, f) {
  if (![f.home, f.away].includes(s.club)) return;
  let L = ready(s);
  onBeforeMatch(L, s, w, f);
}
function finishFixture(s, w, f) {
  if (![f.home, f.away].includes(s.club)) return;
  let L = ready(s);
  onAfterMatch(L, s, w, f, null);
}
function onPlayerSigned(s, uid) {
  let L = s.life;
  return !L || L.v !== 2 || !uid ? !1 : onClubSignedPlayer(L, s, uid);
}
function chapters(s, w, rows) {
  let L = s.life;
  if (!L || L.v !== 2 || s.trialLife) return;
  let c = s.club, f = w.games.find((g) => g.away !== null && g.result && [g.home, g.away].includes(c));
  if (!f || !L.recentMatches?.length) return;
  let last = L.recentMatches.at(-1);
  last && last.id === f.id && rows && (last.rank = rows.findIndex((v) => v.club === c) + 1);
}
function endLifeYear(s) {
  let L = s.life;
  !L || L.v !== 2 || endSeasonLife(L, s);
}
function plans(s) {
  let L = s.life;
  if (!L || L.v !== 2) return [];
  let w = next(s), f = mine(s, w), t = s.world.clubs[s.club], activeStarters = (w && s.matchday?.key === w.kind + "-" + w.round ? s.matchday.starters : s.plan.starters) || [], can = !!(f && s.prepared === w.kind + "-" + w.round), nameOf = (id2) => L.people[id2]?.name || s.world.people[id2]?.name || id2, out = [];
  for (let ag of L.agendas || []) {
    if (ag.done || ag.stage !== 1 || ag.settledDay != null) continue;
    let inClub = t.shirts.includes(ag.a), n = inClub ? shirtOf2(s, s.club, ag.a) : 0, held = !!(f && inClub && banById(s, w.kind, ag.a)), starter = activeStarters.includes(ag.a), left = ag.awaitingMatches;
    if (ag.type === "seat_fight" && ag.policy === "promise") {
      let message2 = inClub ? f ? held ? "\u672C\u573A\u4E0D\u53EF\u51FA\u573A\uFF0C\u671F\u9650\u987A\u5EF6" : starter ? "\u5DF2\u6392\u5165\u9996\u53D1\uFF0C\u8D5B\u540E\u6838\u5BF9" : "\u5C1A\u672A\u9996\u53D1\uFF0C\u66FF\u8865\u5B9E\u9645\u767B\u573A\u4E5F\u7B97" : "\u7B49\u5F85\u4E0B\u4E00\u573A\u672C\u961F\u6BD4\u8D5B" : "\u5DF2\u79BB\u961F", final2 = left === 1 && !held && !starter && can;
      out.push({ id: ag.stage1EventId, tag: final2 ? "\u6700\u540E\u673A\u4F1A \xB7 \u51FA\u573A\u627F\u8BFA" : `\u51FA\u573A\u627F\u8BFA \xB7 \u5269 ${left} \u573A`, a: ag.a, n, name: nameOf(ag.a), final: final2, out: !1, message: message2, starter, held, left });
    } else if (ag.type === "cup_priority") {
      let msg = ag.policy === "go_cup" ? "\u4E0B\u573A\u676F\u8D5B\u9700\u6392\u51FA \u22658 \u540D\u5E38\u7528\u4E3B\u529B" : "\u4E0B\u573A\u676F\u8D5B\u9700\u81F3\u5C11\u8F6E\u6362 3 \u540D\u5E38\u7528\u4E3B\u529B";
      out.push({ id: ag.stage1EventId, tag: "\u676F\u8D5B\u627F\u8BFA", a: ag.a, n, name: nameOf(ag.a), final: !!(w?.kind === "cup" && can), out: !1, message: msg, starter, held, left });
    } else if (ag.type === "pos_switch" && ag.policy === "try_it")
      out.push({ id: ag.stage1EventId, tag: "\u7AD9\u4F4D\u627F\u8BFA", a: ag.a, n, name: nameOf(ag.a), final: can, out: !1, message: `\u4E0B\u573A\u9700\u6392\u8FDB${ag.targetLabel || "\u524D\u573A"}`, starter, held, left });
    else if (ag.type === "veteran_crossroad") {
      let kidName = nameOf(ag.b), msg = ag.policy === "back_vet" ? `\u8FD1 2 \u573A\u9700\u4FDD\u8001\u5C06${nameOf(ag.a)}\u51FA\u573A\u4E14\u4E0D\u5C11\u4E8E${kidName}` : ag.policy === "push_youth" ? `\u8FD1 2 \u573A\u9700\u7ED9\u65B0\u4EBA${kidName}\u51FA\u573A\u673A\u4F1A` : `\u8FD1 2 \u573A\u9700\u8BA9${nameOf(ag.a)}\u548C${kidName}\u5404\u6709\u51FA\u573A`;
      out.push({ id: ag.stage1EventId, tag: `\u8F6E\u6362\u627F\u8BFA \xB7 \u5269 ${left} \u573A`, a: ag.a, n, name: nameOf(ag.a), final: left === 1 && can, out: !1, message: msg, starter, held, left });
    } else ag.type === "staff_clash" && ag.sub === "doctor" && ag.policy === "back_staff" && out.push({ id: ag.stage1EventId, tag: "\u961F\u533B\u8F6E\u4F11", a: ag.a, n, name: nameOf(ag.a), final: starter && can, out: !1, message: starter ? "\u76EE\u524D\u4ECD\u5728\u9996\u53D1\uFF01\u8BF7\u79FB\u81F3\u66FF\u8865\u8BA9\u5176\u8F6E\u4F11\uFF08+15%\u4F53\u80FD\uFF09" : "\u5DF2\u5B89\u6392\u8F6E\u4F11\uFF0C\u8D5B\u540E\u6062\u590D +15% \u4F53\u80FD", starter, held, left });
  }
  L.recruitGoal && !L.recruitGoal.fulfilled && out.push({ id: L.recruitGoal.eventId, tag: "\u5F15\u63F4\u627F\u8BFA", a: L.recruitGoal.askedBy, n: 0, name: `\u8865\u5F3A${L.recruitGoal.posLabel}`, final: !1, out: !1, message: `${L.recruitGoal.askedByName}\u5EFA\u8A00 \xB7 \u4F11\u8D5B\u671F\u7ED3\u675F\u524D\u987B\u7B7E\u4E0B\u6216\u9009\u4E2D 1 \u540D${L.recruitGoal.posLabel}`, starter: !1, held: !1, left: 0 });
  for (let [uid, fid] of Object.entries(L.outForMatch || {}))
    !f || fid !== f.id || out.push({ id: 0, tag: "\u4EBA\u5458\u5B89\u6392", a: uid, n: shirtOf2(s, s.club, uid) || 0, name: nameOf(uid), final: !1, out: !0, message: L.outReason?.[uid] || "\u5A5A\u793C\u8BF7\u5047\uFF0C\u7F3A\u5E2D\u672C\u573A", starter: !1, held: !0, left: 0 });
  return out;
}
function validateLife(s) {
  let L = s.life;
  if (L && L.v === 2) {
    if (!Array.isArray(L.history) || !Array.isArray(L.queue) || !L.people || typeof L.serial != "number")
      throw Error("\u4E8B\u4EF6\u8BB0\u5F55\u4E0D\u5B8C\u6574");
    if (L.history.length !== L.serial) throw Error("\u4E8B\u4EF6\u6D41\u6C34\u53F7\u4E0D\u5B8C\u6574");
    if (L.history.some((e, i) => e.id !== i + 1 || !e.answer || !e.result))
      throw Error("\u4E8B\u4EF6\u5386\u53F2\u4E0D\u5B8C\u6574");
    if (L.queue.some((e) => !Array.isArray(e.choices) || !e.choices.length))
      throw Error("\u5F85\u51B3\u4E8B\u4EF6\u4E0D\u5B8C\u6574");
  }
}

// src/game/competition/schedule.js
function shuffle(draw, random2) {
  for (let i = draw.length - 1; i > 0; i--) {
    let j = Math.floor(random2() * (i + 1));
    [draw[i], draw[j]] = [draw[j], draw[i]];
  }
}
var home = [
  "100101010",
  "101010101",
  "010101001",
  "101010110",
  "010100101",
  "101011010",
  "010010101",
  "101101010",
  "011010101",
  "010101010"
];
function leagueSchedule(clubs2) {
  let seat = new Map(clubs2.map((club2, i) => [club2, i])), ring = [...clubs2], firstLeg = [];
  for (let round = 0; round < clubs2.length - 1; round++) {
    let fixtures = [];
    for (let i = 0; i < clubs2.length / 2; i++) {
      let left = ring[i], right = ring[ring.length - 1 - i];
      fixtures.push(home[seat.get(left)][round] === "0" ? [right, left] : [left, right]);
    }
    firstLeg.push(fixtures), ring.splice(1, 0, ring.pop());
  }
  return firstLeg.concat(firstLeg.map((round) => round.map(([home2, away]) => [away, home2])));
}
function createDivisionRounds(clubs2, random2) {
  if (clubs2.length !== 10 || new Set(clubs2).size !== 10 || clubs2.some((id2) => id2 == null))
    throw new Error("\u6BCF\u4E2A\u7EA7\u522B\u9700\u8981\u5341\u652F\u4E0D\u540C\u7684\u7403\u961F");
  let seats = [...clubs2];
  return shuffle(seats, random2), leagueSchedule(seats);
}
function createSeededCupDraw({ div0, div1Top4, div1Bot6, div2 }, random2) {
  if ([...div2, ...div1Bot6].length !== 16 || div1Top4.length !== 4 || div0.length !== 10)
    throw new Error("30\u961F\u5206\u7EA7\u4FDD\u9001\u676F\u8D5B\u7B7E\u4F4D\u6570\u91CF\u65E0\u6548");
  let d2 = [...div2], d1b = [...div1Bot6];
  shuffle(d2, random2), shuffle(d1b, random2);
  let q1Pairs = [];
  for (let i = 0; i < 6; i++) q1Pairs.push([d2.pop(), d1b.pop()]);
  for (; d2.length >= 2; ) q1Pairs.push([d2.pop(), d2.pop()]);
  shuffle(q1Pairs, random2);
  let q2Byes = [...div1Top4];
  shuffle(q2Byes, random2);
  let r16Byes = [...div0];
  return shuffle(r16Byes, random2), { q1Pairs, q2Byes, r16Byes };
}
function pairCupNextRound(winners, incomingByes, random2, { lowerHome = !1 } = {}) {
  let w = [...winners], b = [...incomingByes];
  shuffle(w, random2), shuffle(b, random2);
  let pairs = [];
  for (; w.length && b.length; ) {
    let qual = w.pop(), seed = b.pop();
    pairs.push(lowerHome ? [qual, seed] : random2() < 0.5 ? [qual, seed] : [seed, qual]);
  }
  let rem = [...w, ...b];
  for (; rem.length >= 2; ) pairs.push([rem.pop(), rem.pop()]);
  return shuffle(pairs, random2), pairs;
}

// src/game/competition/season.js
var CLUBS = ALL_CLUBS;
var defaultPlan = (world, club2) => {
  let t = world.clubs[club2], people = world.people;
  if (world.mode && world.mode !== "classic") {
    let persona = t.persona || CLUB_PERSONAS[club2] || CLUB_PERSONAS[0], formation = Number.isInteger(persona.formation) ? persona.formation : 0, starters = selectXIForFormation(world, club2, formation);
    if (starters.length === 11)
      return { formation, starters, order: persona.defaultOrder || "attack", lane: persona.defaultLane || "balanced" };
  }
  let gks = t.shirts.filter((uid) => isKeeper(people[uid])), out = t.shirts.filter((uid) => !isKeeper(people[uid]));
  return { formation: 0, starters: [gks[0], ...out.slice(0, 10)], order: "attack", lane: "balanced" };
};
function commitMatchStatsAndCards(s, w, f, result) {
  for (let club2 of [f.home, f.away]) {
    let clubIds = /* @__PURE__ */ new Set([...s.world.clubs[club2].shirts, ...(s.cover || []).filter((x) => x.c === club2).map((x) => x.uid)]);
    for (let uid of clubIds) {
      let d = s.discipline[w.kind + "/" + uid];
      d?.ban && d.ban--;
    }
    for (let [k, card] of Object.entries(result.cards?.[club2] || {})) {
      let uid = personId(s, club2, k);
      if (!uid) continue;
      let d = s.discipline[w.kind + "/" + uid] ??= { yellow: 0, ban: 0 };
      ["red", "secondYellow", "yellowAndRed"].includes(card) && d.ban++, (card === "yellow" || card === "yellowAndRed") && w.kind === "league" && ++d.yellow === 5 && (d.ban++, d.yellow = 0);
    }
  }
  let { energy, appearances: appearances2, ...matchResult } = result;
  enterStats(s, f, result);
  for (let club2 of [f.home, f.away])
    for (let [k, value] of Object.entries(energy?.[club2] ?? {})) {
      let uid = personId(s, club2, k);
      uid && Number.isFinite(value) && ((s.energy ??= {})[uid] = { day: matchDay(w), value: Math.max(0, Math.min(100, value)) });
    }
  if (matchResult.report) {
    let { is3d, goals, counts, metrics, coachNotes, turnaround, subScorers } = matchResult.report;
    f.report = { ...is3d ? { is3d: 1 } : {}, counts, goals: goals.map(([r, c, uidOrNum, a, b, kind, shirtOrActor]) => {
      let uid = typeof uidOrNum == "string" && s.world.people[uidOrNum] ? uidOrNum : uidOrNum ? personId(s, shirtOrActor, uidOrNum) : null, shirt = Number.isInteger(shirtOrActor) && shirtOrActor >= 1 && shirtOrActor <= 99 ? shirtOrActor : uid ? shirtOf2(s, c, uid) : null;
      return [r, c, uid, a, b, kind, shirt];
    }), ...metrics ? { metrics } : {}, ...Array.isArray(coachNotes) && coachNotes.length ? { coachNotes } : {}, ...turnaround ? { turnaround: 1 } : {}, ...Array.isArray(subScorers) && subScorers.length ? { subScorers } : {} }, delete matchResult.report;
  }
  f.result = matchResult, f.lineups = {};
  for (let c of [f.home, f.away])
    f.lineups[c] = Object.entries(appearances2?.[c] || {}).map(([k, v]) => {
      let uid = personId(s, c, k), shirt = Number.isInteger(v[2]) ? v[2] : shirtOf2(s, c, uid) || null;
      return [uid, v[0] || 0, v[1] || 0, shirt];
    }).filter((row) => row[0]), experience(s, c, f.lineups[c].map((row) => row[0])), teamCare(s, c, f.lineups[c].map((row) => row[0]));
  settleMatchProgression(s, w, f, matchDay(w)), updateClubMatchRecords(s, w, f);
}
function fastSimFixture(s, w, f) {
  return fastSimulateMatch(s, w, f, {
    selectXIForFormation,
    isKeeper,
    shirtOf: shirtOf2,
    banById,
    availableEnergyById,
    rating,
    seeded,
    hash
  });
}
function simOtherDivsForWeek(s, w) {
  if (!(w.kind !== "league" || !w.otherDivs))
    for (let list2 of Object.values(w.otherDivs))
      for (let f of list2) {
        if (f.result) continue;
        let res = fastSimFixture(s, w, f);
        commitMatchStatsAndCards(s, w, f, res), settleClubMatchEconomy(s, w, f);
      }
}
function advanceCupBracket(s, w) {
  let finalR = cupFinalRound(s);
  if (w.kind !== "cup" || w.round >= finalR || !w.games.every((g) => g.away === null || g.result)) return;
  let next2 = s.weeks.find((n) => n.kind === "cup" && n.round === w.round + 1);
  if (!next2) return;
  let winners = w.games.map(winner);
  if (isSeededCup(s)) {
    let incoming = w.round === 0 ? s.cupSeeds?.q2Byes || [] : w.round === 1 ? s.cupSeeds?.r16Byes || [] : [], rng = seeded(hash(s.world.seed + "/cup-draw/" + s.season + "/" + next2.round)), pairs = pairCupNextRound(winners, incoming, rng, { lowerHome: w.round <= 1 });
    next2.games = pairs.map(([home2, away], i) => ({ id: "cup-" + next2.round + "-" + i, home: home2, away, result: null }));
  } else {
    next2.games = [];
    for (let i = 0; i < winners.length; i += 2) next2.games.push({ id: "cup-" + next2.round + "-" + i / 2, home: winners[i], away: winners[i + 1], result: null });
  }
}
function autoResolveByeCupWeeks(s) {
  if (!isSeededCup(s)) return !1;
  let ran = !1;
  for (; ; ) {
    let w = currentWeek(s);
    if (!w || w.kind !== "cup" || w.round > 1 || !w.games.length || w.games.some((g) => g.home === s.club || g.away === s.club)) break;
    let prevDay = s.day;
    s.day = Math.max(prevDay ?? -7, matchDay(w));
    for (let f of w.games) {
      if (f.result) continue;
      let res = fastSimFixture(s, w, f);
      commitMatchStatsAndCards(s, w, f, res), settleClubMatchEconomy(s, w, f);
    }
    advanceCupBracket(s, w), closeRound(s, w);
    let upsets = w.games.filter((g) => {
      let win = winner(g), lose = win === g.home ? g.away : g.home;
      return divOfClub(s, win) > divOfClub(s, lose);
    }), rName = cupLabelFor(s, w.round), entryHint = w.round === 0 && s.cupSeeds?.q2Byes?.includes(s.club) ? "\u672C\u961F\u5C06\u4E8E\u8D44\u683C\u8D5B\u4E8C\u767B\u573A" : "\u672C\u961F\u672C\u8F6E\u8F6E\u7A7A\uFF0C\u9759\u5019\u5341\u516D\u5F3A\u6B63\u5F0F\u4EAE\u76F8", upsetNote = upsets.length ? `\u7206\u51FA ${upsets.length} \u573A\u4E0B\u514B\u4E0A\u51B7\u95E8\uFF08${upsets.slice(0, 2).map((g) => s.world.clubs[winner(g)].name + "\u6DD8\u6C70" + s.world.clubs[winner(g) === g.home ? g.away : g.home].name).join("\u3001")}\uFF09\uFF01` : "\u5404\u8DEF\u9AD8\u9636\u7403\u961F\u7A33\u5065\u8FC7\u5173\u3002";
    pushBuzz2(s, { kind: "media", author: "\u8DB3\u534F\u676F\u5FEB\u8BAF", tag: rName, text: `\u3010${rName}\u6218\u7F62\u3011${upsetNote}${entryHint}\u3002` }), ran = !0;
  }
  return ran;
}
function createSeason(club2, random2 = Math.random, previous = null, options = {}) {
  if (!Number.isInteger(club2) || !CLUBS[club2] || previous && currentWeek(previous)) throw Error("\u6559\u7EC3\u4E0E\u7403\u961F\u7ED1\u5B9A");
  if (previous && (blocked(previous) || waiting(ensureCareer(previous)))) throw Error("\u8BF7\u5148\u5904\u7406\u6536\u4EF6\u7BB1");
  let world = previous ? structuredClone(previous.world) : buildWorld(CLUBS, club2, options), promotedThisSeason = [], relegatedThisSeason = [];
  if (previous?.seasonMovements) {
    let mv = previous.seasonMovements;
    for (let c of mv.promotedTo0 || [])
      world.clubs[c] && (world.clubs[c].div = 0);
    for (let c of mv.relegatedTo1 || [])
      world.clubs[c] && (world.clubs[c].div = 1);
    for (let c of mv.promotedTo1 || [])
      world.clubs[c] && (world.clubs[c].div = 1);
    for (let c of mv.relegatedTo2 || [])
      world.clubs[c] && (world.clubs[c].div = 2);
    promotedThisSeason = [...mv.promotedTo0 || [], ...mv.promotedTo1 || []], relegatedThisSeason = [...mv.relegatedTo1 || [], ...mv.relegatedTo2 || []];
  }
  let manager = initCoach(previous?.manager), switched = !!(previous && club2 !== previous.club);
  if (switched) {
    let oldClub = previous.club, managerId = world.managerId, oldTeam = world.clubs[oldClub], newTeam = world.clubs[club2], displacedId = newTeam.boss, displaced = world.people[displacedId], tmpS = { world, season: previous.season + 1, club: club2, day: -7 };
    displaced && !displaced.human && retireDisplacedCoach(tmpS, displacedId, club2), newTeam.boss = managerId, newTeam.cohesion = 46, delete newTeam.lastFormation, delete newTeam.lastStarters, oldTeam.cohesion = 46, delete oldTeam.lastFormation, delete oldTeam.lastStarters, world.contracts[managerId] = { club: club2, wageK: 0, job: "coach" };
    let repCoach = pickNewHeadCoach(tmpS, oldClub, "switch" + previous.season), fromYear = manager.stints.length ? manager.stints.at(-1).to + 1 : 1;
    manager.stints.push({ club: oldClub, from: fromYear, to: previous.season, reason: "\u63A5\u53D7\u6267\u6559\u9080\u7EA6\u6362\u961F" }), manager.clubStreak = 0, (world.people[managerId].life ??= []).push([previous.season, 125, "\u63A5\u53D7\u9080\u7EA6\u8F6C\u6295" + newTeam.name, null]), world.changes = (world.changes || []).concat([
      { season: previous.season, c: oldClub, prior: managerId, name: world.people[managerId].name, detail: oldTeam.name + " \u7531" + repCoach.name + "\u63A5\u4EFB\u4E3B\u5E05" },
      { season: previous.season, c: club2, prior: displacedId, name: displaced?.name || "", detail: newTeam.name + " \u7B7E\u7EA6" + world.people[managerId].name }
    ]).slice(-30);
  }
  let myDiv = divOfClub(world, club2), divClubs = [0, 1, 2].map((d) => clubsInDiv(world, d)), divRounds = divClubs.map((cids) => createDivisionRounds(cids, random2)), initStrengths = world.clubs.map((_, i) => strength({ world }, i)), prevDiv1Table = previous?.world?.clubs?.length > 10 ? table(previous, 1) : null, prevDiv1Rank = new Map((prevDiv1Table || []).map((r, i) => [r.club, i + 1])), div1Ranked = divClubs[1].slice().sort((a, b) => {
    let relA = relegatedThisSeason.includes(a) ? 0 : promotedThisSeason.includes(a) ? 2 : 1, relB = relegatedThisSeason.includes(b) ? 0 : promotedThisSeason.includes(b) ? 2 : 1;
    return relA !== relB ? relA - relB : relA === 1 && prevDiv1Rank.size ? (prevDiv1Rank.get(a) ?? 5) - (prevDiv1Rank.get(b) ?? 5) || a - b : initStrengths[b] - initStrengths[a] || a - b;
  }), div1Top4 = div1Ranked.slice(0, 4), div1Bot6 = div1Ranked.slice(4), cupDraw = createSeededCupDraw({ div0: divClubs[0], div1Top4, div1Bot6, div2: divClubs[2] }, random2), weeks = [], make = (kind, round, pairs, extra = {}) => ({ kind, round, ...extra, games: pairs.map(([home2, away], i) => ({ id: kind + "-" + round + "-" + i, home: home2, away, result: null })) });
  for (let i = 0; i < 18; i++) {
    let r = i + 1, otherDivs = {};
    for (let d of [0, 1, 2])
      d !== myDiv && (otherDivs[d] = divRounds[d][i].map(([home2, away], j) => ({ id: "d" + d + "-league-" + r + "-" + j, home: home2, away, result: null })));
    weeks.push(make("league", r, divRounds[myDiv][i], { div: myDiv, otherDivs }));
    let cr = CUP_SEEDED_AFTER_ROUND.indexOf(r);
    cr >= 0 && weeks.push(make("cup", cr, cr === 0 ? cupDraw.q1Pairs : [], { afterRound: r }));
  }
  let nextHistory = previous ? [...previous.history.map((h, idx, arr) => idx < arr.length - 24 ? { ...h, matches: [], news: [], decisions: [], tables: void 0 } : h), archive(previous, table(previous), cupWinner(previous), allTables(previous))] : [], s = {
    schema: 6,
    session: previous?.session,
    revision: previous?.revision || 0,
    world,
    stats: {},
    strength: initStrengths,
    manager,
    season: (previous?.season || 0) + 1,
    club: club2,
    weeks,
    cupFormat: "seeded6",
    cupSeeds: { q2Byes: cupDraw.q2Byes, r16Byes: cupDraw.r16Byes },
    promotedThisSeason,
    relegatedThisSeason,
    seasonMovements: null,
    plan: previous && !switched ? structuredClone(previous.plan) : defaultPlan(world, club2),
    matchday: null,
    cover: [],
    focusTraining: {},
    buzz: [],
    buzzSeq: 0,
    ceremonies: [],
    offseason: null,
    shortlist: (previous?.shortlist || []).slice(0, 12),
    lastGrowth: null,
    growthAlerts: [],
    offers: [],
    preContracts: [],
    injuries: previous?.injuries ? structuredClone(previous.injuries) : {},
    rivalries: previous?.rivalries ? structuredClone(previous.rivalries) : {},
    farewell: [],
    achievements: previous?.achievements ? structuredClone(previous.achievements) : {},
    folkloreMeta: previous?.folkloreMeta ? structuredClone(previous.folkloreMeta) : { startedDiv: myDiv, totalWins: 0, derbyWins: 0, derbyStreak: 0, retiredShirtsCount: 0, torchPassedCount: 0, torchBreakCount: 0, cupUpsets: 0, youthAwardsCount: 0 },
    discipline: previous ? Object.fromEntries(Object.entries(previous.discipline).filter(([, v]) => v.ban > 0).map(([k, v]) => [k, { ban: v.ban, yellow: 0 }])) : {},
    history: nextHistory
  };
  ensureFolkloreState(s), s.folkloreMeta.startedDiv == null && (s.folkloreMeta.startedDiv = myDiv), previous && evolveRivalriesOffseason(s), previous?.life && (s.life = structuredClone(previous.life)), rehabOffseasonInjuries(s), openYear(s), refreshGoals(s), beginCareer(s, previous), pruneShortlist(s), s.plan.duties = resolveClubDuties(s, s.club, s.plan.starters, s.plan.duties);
  for (let t of world.clubs)
    Number.isInteger(t.lastFormation) || (t.lastFormation = t.id === s.club ? s.plan.formation : world.people[t.boss]?.profile?.preferredFormation ?? t.persona?.formation ?? 0), (!Array.isArray(t.lastStarters) || t.lastStarters.length < 8) && (t.lastStarters = t.id === s.club ? [...s.plan.starters] : selectXIForFormation(world, t.id, t.lastFormation));
  return s.strength = world.clubs.map((_, i) => strength(s, i)), syncAchievements(s), s.draft.active || promptSeasonSponsor(s), s;
}
var label = (w, s = null) => w.kind === "cup" ? s ? cupLabelFor(s, w.round) : (w.afterRound != null ? CUP_SEEDED_LABELS[w.round] : CUP_LEGACY_LABELS[w.round]) || CUP_SEEDED_LABELS[w.round] : "\u8054\u8D5B\u7B2C " + w.round + " \u8F6E", currentWeek = (s) => s.weeks.find((w) => !w.games.length || w.games.some((f) => f.away !== null && !f.result)), winner = (f) => f.away === null ? f.home : f.result.home === f.result.away ? f.result.penaltyWinner : f.result.home > f.result.away ? f.home : f.away, cupWinner = (s) => {
  let f = s.weeks.at(-1)?.games?.[0];
  return f?.result ? winner(f) : null;
};
function standingsRow(club2) {
  return { club: club2, played: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 };
}
function tally(row, scored, conceded) {
  row.played++, row.gf += scored, row.ga += conceded, scored > conceded ? (row.w++, row.pts += 3) : scored === conceded ? (row.d++, row.pts++) : row.l++;
}
function compareRecord(a, b) {
  return b.pts - a.pts || b.gf - b.ga - (a.gf - a.ga) || b.gf - a.gf;
}
function table(s, div = null) {
  let hasWorld = !!s?.world?.clubs?.length, myDiv = hasWorld ? myDivOf(s) : 0, targetDiv = div ?? myDiv, isMyDiv = !hasWorld || targetDiv === myDiv || s.world.clubs.length <= 10, leagueWeeks = (s.weeks || []).filter((w) => w.kind === "league"), played = isMyDiv ? leagueWeeks.flatMap((w) => w.games.filter((f) => f.result)) : leagueWeeks.flatMap((w) => (w.otherDivs?.[targetDiv] || []).filter((f) => f.result)), cids;
  if (hasWorld)
    cids = s.world.clubs.length > 10 ? clubsInDiv(s, targetDiv) : s.world.clubs.map((t) => t.id);
  else {
    let set = new Set(leagueWeeks.flatMap((w) => w.games.flatMap((g) => [g.home, g.away])).filter(Number.isInteger));
    cids = set.size === 10 ? [...set].sort((a, b) => a - b) : Array.from({ length: 10 }, (_, i) => i);
  }
  let rowMap = new Map(cids.map((c) => [c, standingsRow(c)]));
  for (let { home: home2, away, result } of played) {
    let rh = rowMap.get(home2), ra = rowMap.get(away);
    rh && ra && (tally(rh, result.home, result.away), tally(ra, result.away, result.home));
  }
  let rows = [...rowMap.values()];
  rows.sort(compareRecord);
  let ranked = [];
  for (let start = 0; start < rows.length; ) {
    let end = start + 1;
    for (; end < rows.length && compareRecord(rows[start], rows[end]) === 0; ) end++;
    let group5 = rows.slice(start, end);
    if (group5.length > 1) {
      let peers = new Map(group5.map((r) => [r.club, standingsRow(r.club)]));
      for (let { home: home2, away, result } of played)
        !peers.has(home2) || !peers.has(away) || (tally(peers.get(home2), result.home, result.away), tally(peers.get(away), result.away, result.home));
      group5.sort((a, b) => compareRecord(peers.get(a.club), peers.get(b.club)) || b.w - a.w || a.club - b.club);
    }
    ranked.push(...group5), start = end;
  }
  return ranked;
}
function allTables(s) {
  return !s?.world?.clubs || s.world.clubs.length <= 10 ? [table(s, 0)] : [table(s, 0), table(s, 1), table(s, 2)];
}
function recordResult(s, id2, result) {
  let w = currentWeek(s), f = w?.games.find((g) => g.id === id2);
  if (blocked(s) || waiting(s) || s.draft?.active || !f || f.away === null || f.result) return !1;
  if (![result.home, result.away].every((n) => Number.isInteger(n) && n >= 0)) throw Error("\u6BD4\u5206\u65E0\u6548");
  if (w.kind === "cup" && result.home === result.away && ![f.home, f.away].includes(result.penaltyWinner)) throw Error("\u676F\u8D5B\u9700\u8981\u51B3\u51FA\u80DC\u8D1F");
  ensureCareer(s), checkEligible(s, w, f);
  let rowsBefore = w.kind === "league" && w.round >= 16 && (f.home === s.club || f.away === s.club) ? table(s) : null, preStakes = detectMatchStakes(s, w, f), preRiv = getMatchRivalry(s, f.home, f.away);
  commitMatchStatsAndCards(s, w, f, result), settleRivalryMatch(s, w, f, rowsBefore), settleFarewellMatch(s, w, f), evaluateMatchNicknames(s, w, f, preStakes, preRiv);
  let weekDone = w.games.every((g) => g.away === null || g.result);
  if (w.kind === "league" && weekDone && simOtherDivsForWeek(s, w), w.kind === "league" && w.round === 15 && weekDone && planFarewellMatches(s, w), advanceCupBracket(s, w), noteMatch(s, w, f), w.kind === "league" && w.round === 18 && weekDone && closeLeague(s), w.kind === "cup" && w.round === cupFinalRound(s) && weekDone && closeCup(s), finishFixture(s, w, f), afterGame(s, w, f, table, currentWeek(s)), currentWeek(s) !== w && (restoreCover(s, w), closeRound(s, w), autoResolveByeCupWeeks(s), chapters(s, w, table(s))), !currentWeek(s)) {
    let tables = allTables(s), myRows = table(s), champ = cupWinner(s);
    endLifeYear(s), settleSeasonHonours(s, myRows, champ, tables), evaluateSeasonNicknames(s, myRows, champ, tables), seasonEnd(s, myRows, champ, tables);
  }
  return syncAchievements(s), !0;
}
function noteMatch(s, w, f) {
  if (!f.result || ![f.home, f.away].includes(s.club)) return;
  let home2 = f.home === s.club, opponent = home2 ? f.away : f.home, r = f.result, a = home2 ? r.home : r.away, b = home2 ? r.away : r.home, deficit = home2 ? r.homeDeficit : r.awayDeficit;
  a > b && deficit >= 3 && remember(
    s,
    "turnaround",
    label(w, s) + "\uFF0C\u4E00\u5EA6\u843D\u540E " + deficit + " \u7403\uFF0C\u6700\u7EC8 " + a + "\u2013" + b + " \u51FB\u8D25" + clubName2(s, opponent),
    f.id
  );
}
function closeLeague(s) {
  let rows = table(s);
  if (rows.some((r) => r.played !== 18)) return;
  let i = rows.findIndex((r) => r.club === s.club), me = rows[i], rank = powerRank(s, s.club), mid = table({ world: s.world, club: s.club, weeks: s.weeks.filter((w) => w.kind === "league" && w.round <= 9) }).findIndex((r) => r.club === s.club) + 1;
  mid >= 9 && i < 5 && remember(s, "recovery", "\u534A\u7A0B\u7B2C " + mid + " \u540D\uFF0C\u6700\u7EC8\u5347\u81F3\u7B2C " + (i + 1) + " \u540D"), i === 0 && (remember(s, "champ", divLabel(myDivOf(s)) + " " + me.pts + " \u5206\uFF0C" + me.w + " \u80DC " + me.d + " \u5E73 " + me.l + " \u8D1F"), rank >= 8 && remember(s, "dark", "\u5F00\u5B63\u9635\u5BB9\u5B9E\u529B\u7B2C " + rank + " \u540D\uFF0C\u8D5B\u5B63\u672B\u767B\u9876"), me.l || remember(s, "unbeaten", "18 \u8F6E\u8054\u8D5B\u4FDD\u6301\u4E0D\u8D25")), s.best = coachOfYear(s, rows), s.bestName = s.world.people[s.world.clubs[s.best].boss].name, s.best === s.club && remember(s, "best", "\u5F00\u5B63\u5B9E\u529B\u7B2C " + rank + " \u540D\uFF0C" + divLabel(myDivOf(s)) + "\u7B2C " + (i + 1) + " \u540D");
}
function closeCup(s) {
  if (cupWinner(s) !== s.club) return;
  let f = s.weeks.at(-1).games[0], r = f.result, final2 = "\u51B3\u8D5B " + clubName2(s, f.home) + " " + r.home + "\u2013" + r.away + " " + clubName2(s, f.away);
  remember(s, "cup", final2 + (r.penalties ? "\uFF0C\u70B9\u7403 " + r.penalties.join("\u2013") : "")), table(s)[0].club === s.club && remember(s, "double", "\u540C\u4E00\u8D5B\u5B63\u8D62\u5F97\u8054\u8D5B\u548C\u676F\u8D5B");
}
var MIGRATED_SAVE = /* @__PURE__ */ Symbol("migratedSave");
function migrateCareerSave(s) {
  if (!s?.career63 || !s?.world || !Array.isArray(s.world.clubs) || ![10, 30].includes(s.world.clubs.length)) return !1;
  let w = s.world, touched = !1;
  if ((!w.figuresSeeded || !Array.isArray(w.pundits) || !Array.isArray(w.staffPool) || !Array.isArray(w.coachPool)) && (touched = !0), s.shortlist == null && (s.shortlist = [], touched = !0), s.growthAlerts == null && (s.growthAlerts = [], touched = !0), s.focusTraining == null && (s.focusTraining = {}, touched = !0), s.buzz == null && (s.buzz = [], touched = !0), s.buzzSeq == null && (s.buzzSeq = 0, touched = !0), s.ceremonies == null && (s.ceremonies = [], touched = !0), s.lastGrowth === void 0 && (s.lastGrowth = null, touched = !0), Array.isArray(s.offers) || (s.offers = [], touched = !0), Array.isArray(s.preContracts) || (s.preContracts = [], touched = !0), s.cupFormat || (s.cupFormat = s.weeks.filter((wk) => wk.kind === "cup").length === 6 ? "seeded6" : "legacy4", touched = !0), w.clubs.length === 10) {
    for (let t of w.clubs) t.div = 0;
    let rng = seeded(hash((w.seed || 12345) + "/pyramid-migrate/" + s.season)), newClubs = [];
    for (let c = 10; c < 30; c++) {
      let team = buildClubEntry(c, ALL_CLUBS[c], c, { club: s.club, mode: w.mode || "tiered", rng, people: w.people, contracts: w.contracts, season: s.season });
      w.clubs.push(team), newClubs.push(team);
      for (let i = 0; i < team.shirts.length; i++) {
        let uid = team.shirts[i], p = w.people[uid];
        if (p) {
          initPlayer(s, p, c, i);
          let a = w.contracts[uid];
          a && (a.wageK = playerTierWage(playerTargetTier(p)), a.tier = contractTier(a.wageK), a.since = a.since ?? s.season, a.until = a.until ?? s.season + 1 + i % 3, a.signedSeason = a.signedSeason ?? a.since);
        }
      }
    }
    s.strength = w.clubs.map((_, i) => strength(s, i));
    for (let t of newClubs) {
      setup(s, t), t.lastFormation = w.people[t.boss]?.profile?.preferredFormation ?? t.persona?.formation ?? 0, t.lastStarters = selectXIForFormation(w, t.id, t.lastFormation);
      let rnk = powerRank(s, t.id);
      t.target = Math.max(2, Math.min(8, rnk + 1)), t.operations = "safe";
    }
    let newShirtSet = new Set(newClubs.flatMap((t) => t.shirts));
    Array.isArray(w.free) && (w.free = w.free.filter((id2) => !newShirtSet.has(id2))), populateYouth(s, newClubs);
    for (let d of [1, 2]) {
      let dClubs = w.clubs.filter((t) => t.div === d), baseMap = allocateDivisionBasePools(dClubs, d, w.mode || "tiered");
      for (let t of dClubs) t.basePool = baseMap.get(t.id);
      let midAllocs = allocateMidPool(computeMidPoolWeights(s, null, d), d);
      dClubs.forEach((t, idx) => {
        t.midPool = midAllocs[idx];
        let rnk = powerRank(s, t.id);
        t.sponsor = rnk <= 3 ? "glory" : rnk <= 6 ? "style" : "steady";
        let sp = sponsorQuote(t.sponsor, t.fanHeat, t);
        t.opCash = 0, t.salesCash = 0, t.cash = 0, t.balance = 0, t.basePaid = 0, t.midPaid = 0, creditOpeningPoolAdvance(s, t.id, sp.advancePct), t.sponsorEarned = sp.advancePct, syncClubEconomyFields(s, t.id), Array.isArray(s.startBalance) && s.startBalance.push(t.cash);
      });
    }
    let d1Rounds = createDivisionRounds(clubsInDiv(w, 1), rng), d2Rounds = createDivisionRounds(clubsInDiv(w, 2), rng);
    for (let wk of s.weeks)
      wk.kind === "league" && (wk.div = 0, wk.otherDivs = {
        1: d1Rounds[wk.round - 1].map(([home2, away], j) => ({ id: "d1-league-" + wk.round + "-" + j, home: home2, away, result: null })),
        2: d2Rounds[wk.round - 1].map(([home2, away], j) => ({ id: "d2-league-" + wk.round + "-" + j, home: home2, away, result: null }))
      }, wk.games.every((g) => g.result) && simOtherDivsForWeek(s, wk));
    s.promotedThisSeason ??= [], s.relegatedThisSeason ??= [], note(s, "pyramid-v81", "\u4E09\u7EA7 30 \u961F\u91D1\u5B57\u5854\u6B63\u5F0F\u6269\u5BB9", "\u5DF2\u4FDD\u7559\u539F\u8D85\u7EA7\u8054\u8D5B 10 \u961F\u5168\u90E8\u6570\u636E\uFF0C\u540C\u6B65\u751F\u6210\u7532\u7EA7\u8054\u8D5B 10 \u961F\u4E0E\u4E59\u7EA7\u8054\u8D5B 10 \u961F\u3002\u672C\u5B63\u5269\u4F59\u65E7\u8D5B\u5236\u676F\u8D5B\u5C06\u987A\u5229\u6253\u5B8C\uFF0C\u4E0B\u5B63\u8D77\u81EA\u52A8\u542F\u7528 6 \u8F6E\u5206\u7EA7\u4FDD\u9001\u8DB3\u534F\u676F\u4E0E\u7EAF 2 \u5347 2 \u964D\uFF01"), touched = !0;
  }
  let divs = w.clubs.length > 10 ? [0, 1, 2] : [0];
  for (let d of divs) {
    let cfg = divPoolCfg(d), dClubs = w.clubs.filter((t) => divOfClub(w, t.id) === d), minMid = Math.round(cfg.mid * cfg.minShare), maxMid = Math.round(cfg.mid * cfg.maxShare), midAllocs = dClubs.some((t) => !Number.isInteger(t.midPool) || t.midPool < minMid || t.midPool > maxMid) || dClubs.reduce((a, t) => a + (t.midPool || 0), 0) !== cfg.mid ? allocateMidPool(computeMidPoolWeights(s, null, d), d) : null, baseMap = dClubs.some((t) => !Number.isInteger(t.basePool) || t.basePool <= 0) || dClubs.reduce((a, t) => a + (t.basePool || 0), 0) !== cfg.base ? allocateDivisionBasePools(dClubs, d, w.mode || "tiered") : null;
    dClubs.forEach((t, idx) => {
      if (Number.isInteger(t.div) || (t.div = d, touched = !0), t.cohesion == null && (t.cohesion = COHESION_INIT, touched = !0), t.fanHeat == null && (t.fanHeat = cfg.heatTarget, touched = !0), t.boardFactor == null && (t.boardFactor = 100, touched = !0), baseMap && (t.basePool = baseMap.get(t.id), touched = !0), midAllocs && (t.midPool = midAllocs[idx], touched = !0), Number.isInteger(t.basePaid) || (t.basePaid = Math.round(t.basePool * 0.4), touched = !0), Number.isInteger(t.midPaid) || (t.midPaid = Math.round(t.midPool * 0.4), touched = !0), Number.isInteger(t.salesCash) || (t.salesCash = 0, touched = !0), !Number.isInteger(t.opCash)) {
        let legacyCash = Number.isInteger(t.cash) && t.cash >= 0 ? Math.min(t.cash, t.basePool + t.midPool) : Math.round((t.basePool + t.midPool) * 0.4);
        t.opCash = Math.max(0, legacyCash - t.salesCash), t.cash = t.opCash + t.salesCash, t.balance = t.cash, touched = !0;
      }
      if (Number.isInteger(t.boardInjectCap) || (t.boardInjectCap = calcBoardInjectCap(t.fanHeat, t.boardFactor, d), t.boardInjectUsed = 0, touched = !0), !Array.isArray(t.listed))
        t.listed = [], touched = !0;
      else {
        let clean = t.listed.filter((id2) => t.shirts.includes(id2)).slice(0, 4);
        clean.length !== t.listed.length && (t.listed = clean, touched = !0);
      }
      t.pool == null && (t.pool = t.basePool + t.midPool, touched = !0), t.wageBill == null && (t.wageBill = 0, touched = !0), (!t.records || !Array.isArray(t.legends)) && (touched = !0), Number.isInteger(t.lastFormation) || (t.lastFormation = t.id === s.club ? s.plan?.formation ?? 0 : w.people[t.boss]?.profile?.preferredFormation ?? t.persona?.formation ?? 0, touched = !0), (!Array.isArray(t.lastStarters) || t.lastStarters.length < 8) && (t.lastStarters = t.id === s.club && Array.isArray(s.plan?.starters) ? [...s.plan.starters] : selectXIForFormation(w, t.id, t.lastFormation), touched = !0);
      for (let uid of t.shirts) {
        let a = w.contracts[uid], p = w.people[uid];
        a && p && a.tier == null && (a.wageK = playerTierWage(playerTargetTier(p)), a.tier = contractTier(a.wageK), a.signedSeason ??= a.since ?? s.season, touched = !0);
      }
      for (let yid of t.youth || []) {
        let ya = w.contracts[yid];
        ya && (ya.wageK !== 0 || ya.tier == null) && (ya.wageK = 0, ya.tier = 3, touched = !0);
      }
      syncClubEconomyFields(s, t.id);
    });
  }
  (!Array.isArray(s.strength) || s.strength.length !== w.clubs.length) && (s.strength = w.clubs.map((_, i) => strength(s, i)), touched = !0);
  for (let p of Object.values(w.people || {}))
    if (!(!p || p.job !== "player"))
      if (p.xp == null && (p.xp = 0, touched = !0), p.lcSeed == null && (p.lcSeed = hash("lc/" + p.id + "/" + (w.seed || 1)) % 1e3, touched = !0), p.aceSkill === void 0) {
        let mig = migrateLegacySpecial(p);
        if (mig)
          p.aceSkill = mig;
        else {
          let cid = w.contracts?.[p.id]?.club, div = cid != null ? w.clubs[cid]?.div ?? Math.floor(cid / 10) : 1, r = rating(p), chance = clamp((div === 0 ? 0.28 : div === 1 ? 0.15 : 0.09) + (r >= 78 ? 0.18 : r >= 73 ? 0.06 : r < 60 ? -0.04 : 0), 0.04, 0.52), seed = hash(p.id + "/" + (w.seed || 1));
          p.aceSkill = hash("ace/" + seed) % 1e3 / 1e3 < chance ? pickAceSkillForPlayer(p, () => hash("acepick/" + seed) % 1e3 / 1e3) : null;
        }
        p.special = null, touched = !0;
      } else p.aceSkill !== null && !isValidAceSkill(p.aceSkill) && (p.aceSkill = migrateLegacySpecial(p), p.special = null, touched = !0);
  return (!s.injuries || typeof s.injuries != "object" || Array.isArray(s.injuries)) && (ensureInjuries(s), touched = !0), s.plan && !s.plan.duties && (s.plan.duties = resolveClubDuties(s, s.club, s.plan.starters), touched = !0), (!s.rivalries || !s.achievements || !s.folkloreMeta || !Array.isArray(s.farewell) || !w.usedNicknames || w.clubs.some((t) => !t.retiredNumbers)) && (ensureFolkloreState(s), s.folkloreMeta.startedDiv == null && (s.folkloreMeta.startedDiv = myDivOf(s)), syncAchievements(s), touched = !0), ensureJianghuWorld(s), s.life?.v === 2 && ensureJianghu(s), touched && (s[MIGRATED_SAVE] = !0), touched;
}
function ensureCareer(s) {
  if (!s?.career63) throw Error("\u8BF7\u4F7F\u7528 V6.3 \u7684\u751F\u6DAF\u5B58\u6863\u3002\u65E7\u751F\u6DAF\u53EF\u5728\u539F\u7248\u7EE7\u7EED\uFF0C\u8FDB\u5EA6\u4E0D\u4F1A\u88AB\u8986\u76D6\u3002");
  return migrateCareerSave(s), s;
}

// src/game/competition/validate.js
var assert = (ok, name) => {
  if (!ok) throw Error("\u5B58\u6863\u4E2D\u7684" + name + "\u4E0D\u5B8C\u6574\uFF0C\u8BF7\u6362\u7528\u5907\u4EFD");
}, list = (a) => Array.isArray(a), int = (x, l, h) => Number.isSafeInteger(x) && x >= l && x <= h, validID = (s) => typeof s == "string" && /^[A-Za-z0-9_-]{1,64}$/.test(s);
function validateSeason(s) {
  let nClubs = s.world?.clubs?.length || 10, maxC = Math.max(9, nClubs - 1), seeded6 = s.cupFormat === "seeded6" || s.weeks.filter((w) => w.kind === "cup").length === 6, cupAfter = seeded6 ? [1, 3, 6, 10, 14, 18] : [2, 6, 12, 18], cupCounts = seeded6 ? [8, 6, 8, 4, 2, 1] : [8, 4, 2, 1], order = [], pairs = /* @__PURE__ */ new Set();
  for (let i = 1; i <= 18; i++) {
    order.push(["league", i, 5]);
    let cupIndex = cupAfter.indexOf(i);
    cupIndex >= 0 && order.push(["cup", cupIndex, cupCounts[cupIndex]]);
  }
  assert(s.weeks.length === order.length, "\u8D5B\u5386\u5468\u6570");
  let open = !1, prior, winOf = (f) => f.away === null ? f.home : f.result.home === f.result.away ? f.result.penaltyWinner : f.result.home > f.result.away ? f.home : f.away;
  for (let [i, w] of s.weeks.entries()) {
    let [kind, n, count] = order[i], cup = kind === "cup", expected = cup && n > 0 && (!prior.length || !prior.every((f) => f.away === null || f.result)) ? 0 : count;
    if (assert(w.kind === kind && w.round === n && w.games.length === expected, "\u8D5B\u7A0B\u6B21\u5E8F"), cup && n === 0 && !seeded6 && assert(w.games.filter((g) => g.away === null).length === 6, "\u8F6E\u7A7A\u5B89\u6392"), cup && n > 0 && w.games.length && seeded6) {
      let incoming = n === 1 ? s.cupSeeds?.q2Byes || [] : n === 2 ? s.cupSeeds?.r16Byes || [] : [], expectedSet = /* @__PURE__ */ new Set([...prior.map(winOf), ...incoming]), actualSet = new Set(w.games.flatMap((g) => [g.home, g.away]));
      assert(expectedSet.size === actualSet.size && [...actualSet].every((c) => expectedSet.has(c)), "\u676F\u8D5B\u664B\u7EA7");
    }
    for (let [j, g] of w.games.entries())
      if (assert(int(g.home, 0, maxC) && (int(g.away, 0, maxC) || cup && n === 0 && !seeded6 && g.away === null && !g.result), "\u5BF9\u9635"), assert(g.id === kind + "-" + n + "-" + j, "\u6BD4\u8D5B\u7F16\u53F7"), open && assert(!g.result, "\u65E5\u671F\u8FDB\u5EA6"), cup || pairs.add(g.home + "-" + g.away), cup && n > 0 && !seeded6 && assert(g.home === winOf(prior[2 * j]) && g.away === winOf(prior[2 * j + 1]), "\u676F\u8D5B\u664B\u7EA7"), g.report && (assert(g.report.counts?.length === 2 && g.report.counts.every((a) => a.length === 3 && a.every((v) => int(v, 0, 5e3))), "\u6BD4\u8D5B\u52A8\u4F5C"), assert(list(g.report.goals) && g.report.goals.every(([r, c, id2, a, b, , shirt]) => int(r, 0, 300) && [g.home, g.away].includes(c) && (!id2 || validID(id2)) && int(a, 0, 500) && int(b, 0, 500) && (shirt == null || int(shirt, 1, 99))), "\u8FDB\u7403\u65F6\u95F4\u7EBF"), assert(g.report.metrics == null || g.report.metrics.length === 2 && g.report.metrics.every((a) => a.length === 6 && a.every((v) => int(v, 0, 5e3))), "\u6BD4\u8D5B\u8BCA\u65AD"), assert(g.report.coachNotes == null || list(g.report.coachNotes) && g.report.coachNotes.length <= 4 && g.report.coachNotes.every((t) => typeof t == "string" && t.length <= 180), "\u6267\u6559\u590D\u76D8"), assert(g.report.turnaround == null || g.report.turnaround === 0 || g.report.turnaround === 1, "\u9006\u8F6C\u6807\u8BB0")), g.lineups) for (let c of [g.home, g.away]) assert(list(g.lineups[c]) && g.lineups[c].every((v) => list(v) && validID(v[0]) && int(v[1], 0, 500) && int(v[2], 0, 500) && (v[3] == null || int(v[3], 1, 99))), "\u51FA\u573A\u8BB0\u5F55");
    open ||= w.games.some((g) => g.away !== null && !g.result), cup && (prior = w.games);
  }
  assert(pairs.size === 90, "\u53CC\u5FAA\u73AF");
}
function validateDirector(s) {
  let w = s.world, all = new Set(w.clubs.flatMap((t) => t.shirts)), d = s.draft, maxC = Math.max(9, w.clubs.length - 1);
  assert(s.career63 && w.alumni && w.bonds && list(w.free) && list(s.requests) && list(s.arcs) && list(s.news) && list(s.inbox), "\u751F\u6DAF\u7248\u672C"), assert(s.requests.every((r) => validID(r.id) && int(r.points, 0, 100) && int(r.amount, 0, 5e5)), "\u5E74\u5EA6\u8D22\u52A1\u8BB0\u5F55"), assert(int(s.points, 0, s.allowance) && int(s.allowance, 30, 100) && s.requests.reduce((a, r) => a + r.points, 0) + s.points === s.allowance, "\u5A01\u671B\u70B9");
  for (let t of w.clubs) {
    let div = divOfClub(s, t.id), baseLo = div === 0 ? 1e4 : div === 1 ? 6e3 : 4e3, baseHi = div === 0 ? 3e4 : div === 1 ? 16e3 : 11e3, midLo = div === 0 ? 4800 : div === 1 ? 2500 : 1500, midHi = div === 0 ? 21600 : div === 1 ? 1e4 : 5e3;
    assert(t.staff.every((m, i) => w.people[m.id]?.level === m.level && w.people[m.id].role === i), "\u804C\u5458\u6863\u6848"), assert(t.staff.length === 5 && t.staff.every((m) => validID(m.id) && int(m.level, 1, 10)), "\u8463\u4E8B\u4F1A"), assert(int(t.cash, 0, 5e5) && t.balance === t.cash, "\u4FF1\u4E50\u90E8\u771F\u5B9E\u91D1\u5E93"), assert(t.opCash == null || int(t.opCash, 0, 5e5) && int(t.salesCash, 0, 5e5) && t.opCash + t.salesCash === t.cash, "\u53CC\u53E3\u5F84\u91D1\u5E93"), assert(t.basePool == null || int(t.basePool, baseLo, baseHi) && int(t.midPool, midLo, midHi), "\u56FA\u5B9A\u5927\u76D8\u4EFD\u989D"), assert(int(t.boardInjectCap, 0, 6e4) && int(t.boardInjectUsed, 0, t.boardInjectCap), "\u5E74\u5EA6\u80A1\u4E1C\u52A0\u62E8\u6C60"), assert(t.listed == null || list(t.listed) && t.listed.length <= 4 && t.listed.every((id2) => validID(id2) && t.shirts.includes(id2)), "\u6302\u724C\u540D\u5355");
    let gk = 0;
    for (let id2 of t.shirts) {
      assert(validID(id2) && int(w.people[id2].aim, 0, 4) && list(w.people[id2].life) && int(t.numbers?.[id2], 1, 99), "\u6CE8\u518C\u7403\u5458 " + id2);
      let ret = t.retiredNumbers?.[t.numbers[id2]];
      assert(!ret || ret.uid === id2, "\u5C01\u5B58\u7403\u8863\u53F7\u4FDD\u62A4"), isKeeper(w.people[id2]) && gk++;
    }
    assert(gk === 2, "\u95E8\u5C06\u6570\u91CF"), assert(list(t.youth) && t.youth.length === 5, "\u9752\u5E74\u961F\u4EBA\u6570");
    for (let yid of t.youth)
      assert(validID(yid) && w.people[yid]?.job === "player" && !all.has(yid) && w.contracts[yid]?.club === null && w.contracts[yid]?.youthClub === t.id, "\u9752\u5E74\u961F\u6210\u5458"), all.add(yid);
  }
  assert(d.entrants.length === 50 && new Set(d.entrants).size === 50 && list(d.pool) && list(d.queue) && d.active === !!d.queue.length, "\u9009\u79C0");
  let order = [...d.picks, ...d.queue];
  assert(d.order.length === 10 && new Set(d.order).size === 10 && d.order.every((k) => int(k, 0, maxC)), "\u987A\u5E8F"), assert(order.every((x, i) => int(x.n, 1, 99) && int(x.c, 0, maxC) && int(x.round, 1, 18) && (!i || order[i - 1].round < x.round || order[i - 1].round === x.round && d.order.indexOf(order[i - 1].c) < d.order.indexOf(x.c))), "\u9009\u79C0\u8F6E\u6B21"), assert(d.entrants.every((id2) => validID(id2) && w.people[id2]) && new Set(d.picks.map((x) => x.id)).size === d.picks.length, "\u9009\u79C0\u8BB0\u5F55"), d.active && assert(d.queue[0].c === s.club && s.inbox.some((m) => m.story === "draft" && !m.answer && m.choices?.length && m.choices.every(([id2]) => d.pool.includes(id2))), "\u9009\u79C0\u51B3\u5B9A");
  for (let id2 of [...w.free, ...d.pool])
    assert(validID(id2) && w.people[id2]?.job === "player" && !all.has(id2) && w.contracts[id2]?.club === null, "\u5019\u9009\u4EBA"), all.add(id2);
  for (let uid of all) {
    let p = w.people[uid];
    if (assert(p.attributes?.length === 12 && p.attributes.every((x) => int(x, 1, 10)) && p.preferences && p.tendency && list(p.portrait) && int(p.aim, 0, 4) && list(p.life) && typeof p.name == "string" && typeof p.born == "string", "\u7403\u5458\u8D44\u6599"), assert(p.special == null || [3, 4, 5, 6, 7, 8, 10, 11].includes(p.special), "\u6280\u80FD"), assert(p.aceSkill == null || isValidAceSkill(p.aceSkill), "\u738B\u724C\u7EDD\u6D3B"), assert(p.xp == null || int(p.xp, 0, 99), "\u6210\u957F\u8FDB\u5EA6"), assert(p.breakCount == null || int(p.breakCount, 0, 3), "\u7A81\u7834\u6B21\u6570"), assert(p.lcSeed == null || int(p.lcSeed, 0, 999), "\u5468\u671F\u79CD\u5B50"), p.lc != null) {
      assert(typeof p.lc == "object" && !Array.isArray(p.lc), "\u5468\u671F\u72B6\u6001");
      for (let k of ["gBonus", "dBonus", "rBonus"]) assert(p.lc[k] == null || int(p.lc[k], -3, 3), "\u5468\u671F\u4FEE\u6B63");
      for (let k of ["gEv", "dEv", "aEv"]) assert(p.lc[k] == null || int(p.lc[k], 0, 1), "\u5468\u671F\u4E8B\u4EF6");
      for (let k of ["shieldYear", "halfShieldYear", "riskYear"]) assert(p.lc[k] == null || int(p.lc[k], 1, 999), "\u5468\u671F\u5E74\u4EFD");
      assert(p.lc.tag == null || typeof p.lc.tag == "string" && p.lc.tag.length <= 24 && !/[<>]/.test(p.lc.tag), "\u5468\u671F\u6807\u7B7E");
    }
  }
  for (let t of w.clubs)
    assert(t.cohesion == null || int(t.cohesion, 0, 100), "\u7403\u961F\u78E8\u5408");
  if (s.injuries != null) {
    assert(typeof s.injuries == "object" && !Array.isArray(s.injuries), "\u4F24\u75C5\u8BB0\u5F55");
    for (let [uid, rec] of Object.entries(s.injuries))
      assert(validID(uid) && rec && int(rec.rounds, 1, 6) && int(rec.total, 1, 6) && typeof rec.name == "string", "\u4F24\u75C5\u6761\u76EE");
  }
  if (assert(Object.values(w.bonds).every((x) => int(x, 0, 100)), "\u5173\u7CFB"), assert(s.inbox.every((m) => validID(m.id) && (!m.choices || list(m.choices) && m.choices.every((v) => validID(v[0])))), "\u4FE1\u7BB1"), assert(s.arcs.every((q) => list(q.ids) && q.ids.every(validID) && library[q.index]), "\u4E8B\u4EF6"), assert(s.draftWatch == null || list(s.draftWatch) && s.draftWatch.every(validID), "\u9009\u79C0\u5173\u6CE8"), s.offers != null) {
    let myShirts = new Set(w.clubs[s.club].shirts);
    assert(list(s.offers) && s.offers.length <= 12 && s.offers.every((o) => o && validID(o.id) && validID(o.uid) && myShirts.has(o.uid) && int(o.buyerClub, 0, maxC) && o.buyerClub !== s.club && int(o.fee, 1, 5e5)), "\u6536\u5230\u8F6C\u4F1A\u62A5\u4EF7");
  }
  if (s.preContracts != null && assert(list(s.preContracts) && s.preContracts.length <= 16 && s.preContracts.every((pc) => pc && validID(pc.id) && validID(pc.outId) && int(pc.toClub, 0, maxC) && int(pc.wageK, 15, 250)), "\u514D\u7B7E\u9884\u7B7E\u534F\u8BAE"), s.shortlist != null) {
    let myShirts = new Set(w.clubs[s.club].shirts);
    assert(list(s.shortlist) && s.shortlist.length <= 12 && new Set(s.shortlist).size === s.shortlist.length && s.shortlist.every((id2) => validID(id2) && w.people[id2]?.job === "player" && !myShirts.has(id2)), "\u5F15\u63F4\u76EE\u6807");
  }
  if (s.growthAlerts != null && assert(list(s.growthAlerts) && s.growthAlerts.length <= 6 && s.growthAlerts.every((a) => a && validID(a.id) && validID(a.uid) && typeof a.detail == "string"), "\u7A81\u7834\u559C\u62A5"), s.lastGrowth != null && assert(typeof s.lastGrowth == "object" && !Array.isArray(s.lastGrowth) && list(s.lastGrowth.top) && list(s.lastGrowth.breaks), "\u8D5B\u540E\u6210\u957F\u6458\u8981"), s.focusTraining != null) {
    assert(typeof s.focusTraining == "object" && !Array.isArray(s.focusTraining), "\u91CD\u70B9\u57F9\u517B");
    let entries = Object.entries(s.focusTraining), myShirts = new Set(w.clubs[s.club].shirts);
    assert(entries.length <= 3 && entries.every(([uid, v]) => validID(uid) && myShirts.has(uid) && v && typeof v == "object" && int(v.apps || 0, 0, 100) && int(v.events || 0, 0, 5) && int(v.gains || 0, 0, 5)), "\u91CD\u70B9\u57F9\u517B\u8BBE\u7F6E");
  }
  return s.offseason != null && (assert(typeof s.offseason == "object" && ["stay", "offers", "fired"].includes(s.offseason.status) && list(s.offseason.offers), "\u4F11\u8D5B\u671F\u72B6\u6001"), assert(s.offseason.offers.every((o) => o && int(o.club, 0, maxC) && o.club !== s.club), "\u6267\u6559\u9080\u7EA6")), s.buzz != null && assert(list(s.buzz) && s.buzz.length <= 30, "\u7403\u5708\u70ED\u8BAE"), w.pundits != null && assert(list(w.pundits) && w.pundits.length <= 16 && w.pundits.every((id2) => validID(id2) && w.people[id2]?.job === "pundit"), "\u8BC4\u8BBA\u5E2D"), w.staffPool != null && assert(list(w.staffPool) && w.staffPool.length <= 40 && w.staffPool.every((id2) => validID(id2) && w.people[id2]?.job === "staff" && int(w.people[id2].level, 1, 10) && int(w.people[id2].role, 0, 4)), "\u5F85\u8058\u804C\u5458\u6C60"), w.coachPool != null && assert(list(w.coachPool) && w.coachPool.length <= 40 && w.coachPool.every((id2) => validID(id2) && w.people[id2]?.job === "coach"), "\u5F85\u8058\u6559\u7EC3\u6C60"), !0;
}

// src/game/competition/import-career.js
function copyFinished(s) {
  if (!s || s.career62 !== 1 || s.career63 || s.schema !== 6 || s.world?.clubs?.length !== 10 || !Number.isInteger(s.season) || s.season < 1 || !Array.isArray(s.weeks) || s.weeks.length !== 22 || !Number.isInteger(s.club) || !s.world.clubs[s.club] || !Number.isInteger(s.world.sequence) || s.world.sequence < 0)
    throw Error("\u8BF7\u9009\u62E9 V6.3 \u5B58\u6863\uFF0C\u6216 V6.2 \u5DF2\u5B8C\u8D5B\u5B58\u6863");
  if (validateSeason(s), currentWeek(s)) throw Error("V6.2 \u53EA\u652F\u6301\u5B8C\u8D5B\u540E\u5BFC\u5165\uFF0C\u8BF7\u5148\u5728\u65E7\u7248\u5B8C\u6210\u676F\u8D5B\u51B3\u8D5B\u3002");
  let source = s.world, w = s.world = {
    id: source.id,
    mode: source.mode,
    seed: source.seed,
    managerId: source.managerId,
    parallel: !!source.parallel,
    sequence: source.sequence,
    changes: source.changes || [],
    clubs: [],
    people: {},
    contracts: {},
    alumni: source.alumni || {},
    bonds: {},
    free: []
  };
  s.career63 = !0, s.requests = [];
  let registered = /* @__PURE__ */ new Set();
  for (let old of source.clubs) {
    if (old.shirts?.length !== 23) throw Error("\u65E7\u6CE8\u518C\u540D\u5355\u4E0D\u5B8C\u6574");
    for (let id3 of old.shirts) {
      if (registered.has(id3) || source.contracts[id3]?.club !== old.id) throw Error("\u65E7\u6CE8\u518C\u51B2\u7A81");
      registered.add(id3);
    }
    let { id: id2, name, boss, balance, target: target2, operations } = old;
    w.people[boss] = source.people[boss], w.clubs.push({ id: id2, name, boss, balance, target: target2, operations, staff: [], ledger: [], shirts: old.shirts.slice(0, 18) });
  }
  for (let [id2, p] of Object.entries(source.people)) {
    if (p.job === "coach" || p.job === "retired") {
      w.people[id2] = p, source.contracts[id2] && (w.contracts[id2] = source.contracts[id2]);
      continue;
    }
    if (p.job !== "player") continue;
    let old = source.contracts[id2], c2 = old.club, registered2 = c2 != null && w.clubs[c2].shirts.includes(id2);
    w.people[id2] = p, w.contracts[id2] = { job: "player", club: registered2 ? c2 : null, wageK: old.wageK, until: old.until ?? s.season, since: s.season }, registered2 || w.free.push(id2);
    let trust = p.trust;
    p.drive === "\u6C42\u80DC" ? p.aim = 4 : p.drive === "\u52A1\u5B9E" && (p.aim = 0);
    for (let field of ["contacts", "drive", "trust", "xp", "room", "academy", "loyalty", "work", "influence", "mentor", "academySeason"]) delete p[field];
    if (initPlayer(s, p, c2, 0), registered2) {
      memory(s, id2, "\u4ECE\u4E0A\u4E00\u4E2A\u7248\u672C\u7EE7\u7EED\u6548\u529B\u4E8E" + w.clubs[c2].name);
      for (let h of [...s.history].reverse()) {
        if (!h.stats?.some(([uid, k]) => uid === id2 && k === c2)) break;
        w.contracts[id2].since = h.season;
      }
      Number.isFinite(trust) && trust !== 50 && link(s, w.clubs[c2].boss, id2, clamp(Math.round(trust), 0, 100) - 50, "\u65E7\u6863\u5173\u7CFB\u63A5\u7EED");
    }
    s.stats[id2]?.games && (p.debut = s.season), s.stats[id2]?.goals && (p.firstGoal = s.season);
  }
  for (let t of w.clubs) {
    setup(s, t);
    let crew = source.clubs[t.id].crew;
    for (let [i, m] of t.staff.entries()) crew?.[i] && (m.name = crew[i].name, m.level = clamp(crew[i].level * 2, 1, 10));
  }
  let c = s.manager;
  s.manager = { prestige: c.prestige, awards: c.awards, journal: c.journal };
  for (let a of s.manager.awards) a.choice || (s.manager.prestige = Math.min(100, s.manager.prestige + a.amount), a.choice = "prestige");
  validateWorld(s), s.inbox = s.inbox.filter((m) => m.answer);
  let next2 = createSeason(s.club, seeded(w.seed + s.season * 7381), s);
  return note(next2, "migrated", "\u4ECE V6.2 \u63A5\u624B", "\u4FDD\u7559\u65E7\u8D5B\u5B63\u6210\u7EE9\u3001\u6559\u7EC3\u3001\u9635\u5BB9\u524D 18 \u4EBA\u548C\u6218\u672F\uFF0C\u518D\u7ED3\u7B97\u5408\u540C\u3001\u9000\u5F79\u4E0E\u9009\u79C0\u300219 \u81F3 23 \u53F7\u8F6C\u4E3A\u81EA\u7531\u7403\u5458\u3002\u65E7\u4FE1\u4EFB\u8F6C\u5165\u552F\u4E00\u7684\u5173\u7CFB\u503C\u3002"), next2;
}

// src/game/competition/save.js
var slots = [1, 2, 3], storagePrefix = globalThis.location?.pathname?.includes("/preview/") ? "football-v67-preview-" : "football-v67-", prefix = storagePrefix, key = (n) => {
  if (!slots.includes(n)) throw Error("\u5B58\u6863\u4F4D\u7F6E\u65E0\u6548");
  return prefix + n;
}, active = () => slots.includes(+localStorage.getItem(prefix + "active")) ? +localStorage.getItem(prefix + "active") : 1;
function read(n = active()) {
  let raw = localStorage.getItem(key(n));
  return raw ? decode(raw) : null;
}
function validLineup(s, plan, allowCover = !1) {
  if (!plan || !Array.isArray(plan.starters) || new Set(plan.starters).size !== 11 || !Number.isInteger(plan.formation) || plan.formation < 0 || plan.formation > 9 || !["attack", "possession", "counter", "wing", "defend"].includes(plan.order) || !["balanced", "left", "center", "right"].includes(plan.lane)) return !1;
  let t = s.world?.clubs?.[s.club];
  if (!t) return !1;
  let allowed = /* @__PURE__ */ new Set([...t.shirts, ...allowCover ? (s.cover || []).filter((x) => x.c === s.club).map((x) => x.uid) : []]);
  return plan.starters.every((uid, i) => typeof uid == "string" && allowed.has(uid) && isKeeper(s.world.people[uid]) === (i === 0));
}
function verify(s) {
  if (s?.schema === 6 && s?.career63 && (!s.world?.clubs?.[0]?.numbers || typeof s.plan?.starters?.[0] == "number"))
    throw Error("\u68C0\u6D4B\u5230\u65E9\u671F V6.7 \u5B58\u6863\uFF08\u7403\u8863\u53F7\u7801\u5206\u79BB\u524D\u7248\u672C\uFF09\uFF0C\u6682\u65E0\u6CD5\u76F4\u63A5\u5BFC\u5165\uFF1B\u8BF7\u4F7F\u7528 V6.8 \u53CA\u4EE5\u4E0A\u5B58\u6863\uFF0C\u6216\u65B0\u5EFA\u751F\u6DAF");
  if (!s || ![1, 6].includes(s.schema) || !Number.isInteger(s.club) || !CLUBS[s.club] || !Number.isInteger(s.season) || s.season < 1 || !Array.isArray(s.history) || !Array.isArray(s.weeks) || ![22, 24].includes(s.weeks.length) || !s.discipline || !validLineup(s, s.plan, !1) || s.matchday && !validLineup(s, s.matchday, !0))
    throw Error("\u5B58\u6863\u683C\u5F0F\u4E0D\u7B26\uFF0C\u8BF7\u9009\u62E9\u751F\u6DAF\u5B58\u6863");
  let fixtures = /* @__PURE__ */ new Set(), leagues = 0;
  for (let w of s.weeks) {
    if (!["cup", "league"].includes(w.kind) || !Array.isArray(w.games) || !Number.isInteger(w.round)) throw Error("\u8D5B\u5386\u635F\u574F");
    let clubs2 = /* @__PURE__ */ new Set();
    if (w.kind === "league" && (leagues++, w.games.length !== 5))
      throw Error("\u8054\u8D5B\u573A\u6B21\u65E0\u6548");
    for (let f of w.games) {
      if (!/^((league)|(cup))-\d+-\d+$/.test(f.id) || fixtures.has(f.id)) throw Error("\u8D5B\u7A0B\u91CD\u590D");
      fixtures.add(f.id);
      for (let c of [f.home, f.away])
        if (!(c === null && w.kind === "cup")) {
          if (!Number.isInteger(c) || !CLUBS[c] || clubs2.has(c)) throw Error("\u8D5B\u7A0B\u51B2\u7A81");
          clubs2.add(c);
        }
      let r = f.result;
      if (r && (![r.home, r.away].every((n) => Number.isInteger(n) && n >= 0) || w.kind === "cup" && r.home === r.away && ![f.home, f.away].includes(r.penaltyWinner))) throw Error("\u6BD4\u8D5B\u8BB0\u5F55\u4E0D\u5B8C\u6574");
    }
  }
  if (leagues !== 18 || s.schema === 6 && !s.world) throw Error("\u5B58\u6863\u6570\u636E\u4E0D\u5B8C\u6574");
  if (validateLife(s), validateSeason(s), ensureCareer(s), validateWorld(s), validateDirector(s), !Array.isArray(s.inbox) || !s.stats || !Number.isFinite(s.day) || !Array.isArray(s.manager.awards) || ![s.manager.prestige].every((v) => Number.isInteger(v) && v >= 30 && v <= 99999) || s.manager.trust != null && !(Number.isInteger(s.manager.trust) && s.manager.trust >= 0 && s.manager.trust <= 100)) throw Error("\u6559\u7EC3\u6570\u636E\u4E0D\u5B8C\u6574");
  return s;
}
function decode(raw, allowCopy = !1) {
  if (typeof raw != "string" || raw.length > 45e5) throw Error("\u6587\u4EF6\u592A\u5927\u6216\u4E0D\u662F\u6587\u672C\u5B58\u6863");
  let data2 = JSON.parse(raw, (k, v) => {
    if (["__proto__", "constructor", "prototype"].includes(k) || typeof v == "string" && /[<>]/.test(v)) throw Error("\u5B58\u6863\u542B\u65E0\u6548\u5B57\u6BB5");
    return v;
  });
  return allowCopy && data2?.career62 === 1 && !data2.career63 ? verify(copyFinished(data2)) : verify(data2);
}
var rescue = prefix + "previous";
function protect(raw) {
  if (raw) {
    try {
      decode(raw);
    } catch {
      return;
    }
    try {
      localStorage.setItem(rescue, raw);
    } catch {
      throw Error("\u65E0\u6CD5\u4FDD\u7559\u56DE\u9000\u70B9\uFF0C\u5DF2\u53D6\u6D88\u8986\u76D6\u3002\u8BF7\u5148\u5BFC\u51FA\u5B58\u6863\uFF0C\u91CA\u653E\u7A7A\u95F4\u540E\u91CD\u8BD5\u3002");
    }
  }
}
function persist(s, n) {
  s.savedAt = Date.now(), s.revision = (s.revision || 0) + 1;
  try {
    localStorage.setItem(key(n), JSON.stringify(s));
  } catch {
    throw Error("\u65E0\u6CD5\u4FDD\u5B58\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u5B58\u50A8\u7A7A\u95F4\u3002\u539F\u5B58\u6863\u672A\u88AB\u66FF\u6362\u3002");
  }
  return s;
}
var lock = (n, fn) => globalThis.navigator?.locks ? navigator.locks.request(key(n), fn) : Promise.resolve().then(fn);
function change(edit, n = active(), expected = null, match = !1) {
  return lock(n, () => {
    let before = read(n);
    if (expected && (!before || expected.session !== before.session || expected.revision !== before.revision)) throw Error("\u53E6\u4E00\u9875\u9762\u5DF2\u4FEE\u6539\u6B64\u5B58\u6863\uFF0C\u8BF7\u5237\u65B0\u540E\u7EE7\u7EED");
    let priorSeason = before?.season, s = edit(before);
    return s ? (match || delete s.matchToken, verify(s), s.season !== priorSeason && protect(rawSave(n)), persist(s, n)) : null;
  });
}
var rawSave = (n) => localStorage.getItem(key(n));

// src/game/competition/fast.js
function solve(worker, season, week, fixture) {
  return new Promise((resolve, reject) => {
    let finish = (fn, msg) => {
      clearTimeout(timeout), worker.onerror = worker.onmessage = null, fn(msg);
    }, timeout = setTimeout(() => finish(reject, Error("\u5355\u573A\u8BA1\u7B97\u8D85\u65F6\uFF0C\u5DF2\u5B8C\u6210\u7684\u573A\u6B21\u4F1A\u4FDD\u7559\u3002")), 18e4);
    worker.onerror = (e) => finish(reject, Error(e.message || "\u5355\u573A\u8BA1\u7B97\u4E2D\u65AD")), worker.onmessage = (e) => e.data.error ? finish(reject, Error(e.data.error)) : finish(resolve, e.data.result);
    try {
      worker.postMessage({ season, week, fixture });
    } catch (e) {
      finish(reject, e);
    }
  });
}
var storageKey = globalThis.location?.pathname?.includes("/preview/") ? "football-v63-warm-preview" : "football-v63-warm", eligible = (s, f) => !f.result && f.away !== null && f.home !== s.club && f.away !== s.club;
function stamp(s, w, f) {
  return JSON.stringify([s.session, s.season, f.id, ...[f.home, f.away].map((c) => {
    let t = s.world.clubs[c], ids = [...t.shirts, ...(s.cover || []).filter((x) => x.c === c).map((x) => x.uid)], duties = c === s.club ? s.plan?.duties : t.duties;
    return [
      c,
      s.world.people[t.boss].profile,
      duties || null,
      s.weeks.some((k) => matchDay(k) > matchDay(w) && matchDay(k) - matchDay(w) <= 4 && k.games.some((g) => g.away !== null && [g.home, g.away].includes(c))),
      ids.map((id2) => {
        let p = s.world.people[id2];
        return [id2, shirtOf2(s, c, id2), p.aceSkill || null, p.attributes, p.preferences, p.tendency, banById(s, w.kind, id2), availableEnergyById(s, w, id2)];
      })
    ];
  })]);
}
function readCache() {
  try {
    return JSON.parse(sessionStorage.getItem(storageKey));
  } catch {
    return null;
  }
}
var work;
function cancelWarm() {
  if (work) {
    work.stopped = !0;
    for (let worker of work.workers)
      worker.onmessage?.({ data: { error: "\u53D6\u6D88\u9884\u6F14" } }), worker.terminate();
    work = null;
  }
}
function warm(s, w, token = null) {
  if (!s?.world.parallel || !w || s.prepared !== w.kind + "-" + w.round || !s.session) {
    cancelWarm();
    return;
  }
  let jobs = w.games.filter((f) => eligible(s, f)), keys2 = jobs.map((f) => stamp(s, w, f)), version = JSON.stringify([token, keys2]);
  if (work?.version === version) {
    let el = document.querySelector("[data-warm]");
    el && work.message && (el.textContent = work.message);
    return;
  }
  if (cancelWarm(), !jobs.length) return;
  let old = readCache(), cache = { token, season: s.season, session: s.session, entries: {} }, save = () => {
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(cache));
    } catch {
    }
  }, state = work = { version, pending: /* @__PURE__ */ new Map(), workers: [], stopped: !1 }, update = () => {
    let el = document.querySelector("[data-warm]");
    state.message = "\u5176\u4ED6\u573A\u6B21\u5DF2\u6F14\u7B97 " + Object.keys(cache.entries).length + " / " + jobs.length + " \xB7 \u786E\u8BA4\u540E\u624D\u4FDD\u5B58", el && (el.textContent = state.message);
  }, open = [];
  jobs.forEach((f, i) => {
    let entry = old?.entries?.[f.id];
    entry?.key === keys2[i] && (!old.token || old.token === token || old.token === s.warmToken) ? cache.entries[f.id] = entry : open.push(i);
  }), save(), update();
  let thin = { ...s, life: void 0, history: [], inbox: [], stats: {}, news: [] };
  async function lane() {
    let worker;
    try {
      for (; !state.stopped && open.length; ) {
        let i = open.shift(), f = jobs[i];
        worker ??= new Worker(globalThis.careerEngineURL || "./career-worker.js"), state.workers.includes(worker) || state.workers.push(worker);
        let pending = solve(worker, thin, w, f).catch(() => null);
        state.pending.set(f.id, pending);
        let result = await pending;
        if (state.pending.delete(f.id), state.stopped || !result) return;
        cache.entries[f.id] = { home: f.home, away: f.away, key: keys2[i], result }, save(), update();
      }
    } finally {
      worker?.terminate();
    }
  }
  state.open = open;
  let lanes = 1;
  for (let i = 0; i < lanes; i++) lane().catch(() => {
  });
}
typeof window < "u" && window.addEventListener("pagehide", cancelWarm);

// src/game/config/execution-dice.default.js
var EXECUTION_DICE = Object.freeze({ version: "v4.56-single-execution-dice", scale: 10, fatigueEnabled: !1 }), EXECUTION_WEIGHTS = Object.freeze({ pass: { passing: 0.8, control: 0.2 }, keeperIntercept: { goalkeeping: 0.8, control: 0.2 }, shot: { shooting: 0.8, control: 0.2 }, headerShot: { heading: 0.8, strength: 0.2 }, block: { pressing: 0.8, awareness: 0.2 }, keeper: { goalkeeping: 0.8, control: 0.2 }, intercept: { pressing: 0.8, awareness: 0.2 }, dribble: { dribbling: 0.8, control: 0.2 }, tackle: { pressing: 0.8, strength: 0.1, awareness: 0.1 } }), EXECUTION_BALANCE = Object.freeze({ groundAccuracy: 3, longAccuracy: 5, passContest: 1.15, adjacentBlock: 0.55, keeper: 1.1 }), CALIBRATION = Object.freeze({ pass: { base: 2.5, freeMetres: 10, perMetre: 0.35, pressure: 8, loft: 2.5, insideBase: 0.08, insideShare: 0.85, missBase: 0.15, missRange: 10 }, block: { sameCell: 1, adjacent: 0.55 }, reference: 50 });

// src/game/config/movement-profile.default.js
var MOVEMENT_PROFILE = Object.freeze({ version: "v449-pace", bonusSteps: 1, maxSteps: 4, lowTier: "2\u20133\u683C", highTier: "3\u20134\u683C" });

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
  function merge(target2, patch, path = "") {
    if (!patch || typeof patch != "object" || Array.isArray(patch)) throw new TypeError(path + ": \u53C2\u6570\u8986\u76D6\u5FC5\u987B\u662F\u5BF9\u8C61");
    for (let [key2, value] of Object.entries(patch)) {
      if (!Object.hasOwn(target2, key2)) throw new TypeError(path + "." + key2 + ": \u672A\u77E5\u53C2\u6570");
      target2[key2] && typeof target2[key2] == "object" ? merge(target2[key2], value, path ? path + "." + key2 : key2) : target2[key2] = value;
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
var clamp6 = (v, a, b) => Math.max(a, Math.min(b, v)), FORM_LEVELS = Object.freeze([-2, -1, 0, 1, 2]);
var FORM_META = Object.freeze({
  "-2": Object.freeze({ tier: -2, arrow: "\u2193\u2193", short: "\u2193\u2193\u6781\u5DEE", label: "\u6781\u5DEE (\u22122 \xB7 \u6267\u884C\u221212%)", tone: "bad2" }),
  "-1": Object.freeze({ tier: -1, arrow: "\u2193", short: "\u2193\u4F4E\u8FF7", label: "\u4F4E\u8FF7 (\u22121 \xB7 \u6267\u884C\u22126%)", tone: "bad1" }),
  0: Object.freeze({ tier: 0, arrow: "\u2192", short: "\u2192\u6B63\u5E38", label: "\u6B63\u5E38 (0 \xB7 \u6267\u884C\xB10%)", tone: "neutral" }),
  1: Object.freeze({ tier: 1, arrow: "\u2191", short: "\u2191\u826F\u597D", label: "\u826F\u597D (+1 \xB7 \u6267\u884C+6%)", tone: "good1" }),
  2: Object.freeze({ tier: 2, arrow: "\u2191\u2191", short: "\u2191\u2191\u706B\u70ED", label: "\u706B\u70ED (+2 \xB7 \u6267\u884C+12%)", tone: "good2" })
});
function mentalDropProbability(mental = 5, severity = 1) {
  let resilience = (clamp6(Number(mental) || 5, 1, 10) - 1) / 9;
  return clamp6(severity * (0.88 - 0.78 * resilience), 0.04, 0.94);
}
function mentalBoostProbability(mental = 5, baseBoost = 0.42) {
  let m = clamp6(Number(mental) || 5, 1, 10);
  return clamp6(baseBoost + (m - 5) * 0.04, 0.18, 0.85);
}
function shiftPlayerForm(player, delta, reason = "") {
  if (!player || !delta) return !1;
  let prev = clamp6(Math.round(Number(player.formTier) || 0), -2, 2), next2 = clamp6(prev + delta, -2, 2);
  return next2 === prev ? !1 : (player.formTier = next2, reason && (player.formReason = reason), !0);
}
function applyPreMatchContext(players, context = "normal", nextRand = Math.random) {
  for (let p of players)
    if (p.formTier = 0, p.frustrationCount = 0, p.formReason = "\u5E73\u7A33\u5F00\u5C40", context === "losing_streak") {
      let m = p.mental ?? 5, p1 = mentalDropProbability(m, 1.15);
      if (nextRand() < p1) {
        let severe = m <= 4 && nextRand() < mentalDropProbability(m, 0.85);
        p.formTier = severe ? -2 : -1, p.formReason = severe ? "\u8FDE\u8D25\u5D29\u76D8" : "\u8FDE\u8D25\u4F4E\u8FF7";
      } else
        p.formReason = "\u5927\u5FC3\u810F\u6297\u538B";
    } else context === "winning_streak" && nextRand() < mentalBoostProbability(p.mental ?? 5, 0.55) && (p.formTier = 1, p.formReason = "\u8FDE\u80DC\u81EA\u4FE1");
}

// src/game/ability-engine.js
var profiles = PLAYER_DATA.attributes;

// src/game/competition/fixture.js
function squadPool(s, club2) {
  let seniors = s.world.clubs[club2].shirts.map((uid) => ({ uid, num: shirtOf2(s, club2, uid), keeper: isKeeper(s.world.people[uid]), cover: !1 })), covers = (s.cover || []).filter((x) => x.c === club2).map((x) => ({ uid: x.uid, num: x.num, keeper: isKeeper(s.world.people[x.uid]), cover: !0 }));
  return [...seniors, ...covers];
}
function eligibleXI(s, kind, club2, preferred) {
  let pool = squadPool(s, club2).filter((x) => !banById(s, kind, x.uid)), picked = [];
  for (let slot = 0; slot < 11; slot++) {
    let choices = pool.filter((x) => !picked.includes(x.uid)), wantGk = slot === 0, pick = choices.find((x) => x.uid === preferred[slot] && x.keeper === wantGk) ?? choices.find((x) => x.keeper === wantGk && !preferred.includes(x.uid)) ?? choices.find((x) => x.keeper === wantGk) ?? choices[0];
    pick != null && picked.push(pick.uid);
  }
  return picked;
}
function aiPreferredXI(s, w, club2) {
  let t = s.world.clubs[club2], people = s.world.people, bossProfile = people[t.boss]?.profile ?? profile(club2), formIdx = Number.isInteger(bossProfile?.preferredFormation) ? bossProfile.preferredFormation : t.persona?.formation ?? 0, base = s.world.mode === "classic" ? [...t.shirts.filter((uid) => isKeeper(people[uid])).slice(0, 1), ...t.shirts.filter((uid) => !isKeeper(people[uid])).slice(0, 10)] : selectXIForFormation(s.world, club2, formIdx, { banned: (uid) => banById(s, w.kind, uid), energyOf: (uid) => availableEnergyById(s, w, uid), respectFatigue: !1 }), starters = eligibleXI(s, w.kind, club2, base), pool = squadPool(s, club2).filter((x) => !banById(s, w.kind, x.uid) && !x.keeper), energy = (uid) => availableEnergyById(s, w, uid), score = (uid) => people[uid].attributes.reduce((a, b) => a + b, 0) + energy(uid) * 0.4, threshold = t.operations === "push" ? 45 : 55, tiredIdx = starters.slice(1).map((uid, i) => ({ uid, slot: i + 1, e: energy(uid) })).filter((x) => x.e < threshold).sort((a, b) => a.e - b.e)[0];
  if (tiredIdx) {
    let fresh = pool.filter((x) => !starters.includes(x.uid) && energy(x.uid) > 85).sort((a, b) => score(b.uid) - score(a.uid))[0];
    fresh && score(fresh.uid) > score(tiredIdx.uid) && (starters[tiredIdx.slot] = fresh.uid);
  }
  return starters;
}
function predictOpponentSetup(s, w, club2) {
  let t = s.world.clubs[club2], people = s.world.people, coach = people[t.boss], prof = coach?.profile ?? profile(club2), formationIndex = Number.isInteger(prof?.preferredFormation) ? prof.preferredFormation : t.persona?.formation ?? 0, preset = PLAYER_DATA.formations[formationIndex] || PLAYER_DATA.formations[0], order = preferences[prof?.style] || "attack", starters = w ? aiPreferredXI(s, w, club2) : selectXIForFormation(s.world, club2, formationIndex), bannedIds = w ? t.shirts.filter((uid) => banById(s, w.kind, uid) && !isInjured(s, uid)) : [], injuredIds = w ? t.shirts.filter((uid) => isInjured(s, uid)) : [], outIds = w ? t.shirts.filter((uid) => s.life?.people?.[uid]?.out) : [], rolePlayers = starters.map((uid, slot) => ({
    slot,
    uid,
    num: shirtOf2(s, club2, uid),
    player: people[uid],
    role: preset.roles[slot],
    cell: preset.cells[slot],
    energy: w ? Math.round(availableEnergyById(s, w, uid)) : 100
  })), lowEnergyStarters = rolePlayers.filter((x) => x.energy <= 82);
  return {
    club: club2,
    team: t,
    coach,
    profile: prof,
    formationIndex,
    formationName: preset.name,
    order,
    starters,
    rolePlayers,
    bannedIds,
    injuredIds,
    outIds,
    lowEnergyStarters
  };
}

// src/game/config/tactical-policy.default.js
var TACTICAL_POLICY = Object.freeze({
  laneGain: 8,
  laneApproachGain: 0.45,
  advanceAnchorCells: 2,
  wideRetreatAllowance: 7,
  deployment: { supportShift: 15.12, shapeShift: 15.12, weakSideShapeShift: 7.56, innerLane: 58.040404040404, wideLane: 66.969696969697 },
  actionThresholds: { short: 21, switchWidth: 21, switchRetreat: 7, outletPressure: 1, runStep: 7 },
  profiles: {
    attack: { label: "\u9AD8\u4F4D\u538B\u8FEB", actions: { shortForward: 3.4, shortRetain: 1.1, through: 4.2, groundLong: 2.1, highLong: 1.8, highChip: 1.2, highSwitch: 2, cross: 3.6, carryForward: 3.3, dribbleForward: 3.6, carryOther: 0.75, clearanceNoPressure: 0.55, clearancePressure: 1.3 }, transitionGain: 1, runDistances: [14, 21, 28], supportDistances: [0, 7, 14], duties: { attacking: { FORWARD_RUN: 20, SUPPORT: 12, SUPPORT_WIDE: 8, REST_DEFENCE: 5, MARK: 4 }, defending: { APPROACH: 32, CUT_LANE: 28, MARK: 12, COVER: 10, COUNTER: -6 } } },
    possession: { label: "\u63A7\u7403\u6E17\u900F", actions: { shortForward: 6, shortRetain: 4.5, through: 5, groundLong: 1, highLong: 0.18, highChip: 0.3, highSwitch: 1.9, cross: 1.4, carryForward: 1.8, dribbleForward: 1.4, carryOther: 0.8, clearanceNoPressure: 0.18, clearancePressure: 1.5 }, transitionGain: 1, runDistances: [7, 14], supportDistances: [-7, 0, 7, 14], duties: { attacking: { SUPPORT: 24, SUPPORT_WIDE: 10, FORWARD_RUN: 0, REST_DEFENCE: 6, MARK: 4 }, defending: { MARK: 8, COVER: 9, APPROACH: 3, COUNTER: 3 } } },
    defend: { label: "\u4F4E\u4F4D\u56FA\u5B88", actions: { shortForward: 2.8, shortRetain: 2.8, through: 2, groundLong: 1.3, highLong: 1, highChip: 0.8, highSwitch: 1.5, cross: 0.9, carryForward: 1, dribbleForward: 0.65, carryOther: 0.8, clearanceNoPressure: 0.8, clearancePressure: 4 }, transitionGain: 1, runDistances: [7, 14], supportDistances: [-7, 0, 7], duties: { attacking: { REST_DEFENCE: 30, MARK: 23, SUPPORT: 10, SUPPORT_WIDE: 0, FORWARD_RUN: -22 }, defending: { APPROACH: -24, MARK: 20, COVER: 28, COUNTER: -8 } } },
    wing: { label: "\u8FB9\u8DEF\u8FDB\u653B", actions: { shortForward: 3, shortRetain: 1.8, through: 2.8, groundLong: 1.4, highLong: 0.8, highChip: 0.7, highSwitch: 4.5, cross: 6, cutback: 6, carryForward: 2.8, dribbleForward: 3, carryOther: 0.8, clearanceNoPressure: 0.4, clearancePressure: 2 }, transitionGain: 1, runDistances: [7, 14, 21], supportDistances: [0, 7, 14], duties: { attacking: { FORWARD_RUN: 8, SUPPORT: 12, SUPPORT_WIDE: 28, REST_DEFENCE: 8, MARK: 5 }, defending: { APPROACH: 0, MARK: 10, COVER: 12, COUNTER: 2 } } },
    counter: { label: "\u9632\u5B88\u53CD\u51FB", actions: { shortForward: 2.6, shortRetain: 0.8, through: 4.5, groundLong: 2.7, highLong: 3.7, highChip: 1.5, highSwitch: 2, cross: 2.5, carryForward: 2.3, dribbleForward: 2.4, carryOther: 0.7, clearanceNoPressure: 1.6, clearancePressure: 3 }, transitionGain: 1.5, runDistances: [14, 21, 28], supportDistances: [0, 7, 14], duties: { attacking: { FORWARD_RUN: 12, SUPPORT: 6, REST_DEFENCE: 12, MARK: 10, SUPPORT_WIDE: 11 }, defending: { MARK: 8, COVER: 10, COUNTER: 26, APPROACH: -5 }, transition: { FORWARD_RUN: 26, SUPPORT: 10, SUPPORT_WIDE: 14 } } }
  },
  organization: { version: "v451-five-organizations-1", press: { minimumBallOwnDepth: 39.7894736842105, approachPriority: 82, lanePriority: 76 }, defence: { attack: { gap: 12, min: 24, max: 69.6315789473684 }, possession: { gap: 21, min: 21, max: 54.1578947368421 }, wing: { gap: 21, min: 21, max: 54.1578947368421 }, counter: { gap: 28, min: 14, max: 38.6842105263158 }, defend: { gap: 31, min: 7, max: 30.9473684210526 } }, slotPriority: { attack: { "forward-development": 8, "short-support": 5, "normal-defence-outlet": -20 }, possession: { "short-support": 12, "between-lines": 10, "forward-development": -5 }, wing: { width: 16, "weak-width": 9, "box-reception": 10, "forward-development": -4 }, counter: { "normal-defence-outlet": 12, "forward-development": -3 }, defend: { "rear-protection": 16, "attack-mark": 12, "forward-development": -22, "depth-outlet": -12, "normal-defence-outlet": -8 } }, connectionBonus: 6, maximumConnectionBonus: 12, endpointSpacingRadius: 8, endpointSpacingCost: 5 },
  dutyShape: { supportLateral: 12, connectionRadius: 24, connectionBonus: 9, remoteSupportCost: 12, longRunRadius: 28, longRunCost: 10, defensiveLineBonus: 5, connectionPriorityBonus: 5, connectionForward: [-7, 0, 7], connectionLateral: 18, screenMinimumBallDepth: 21, screenBehindBall: 14, screenLateralFollow: 0.25, balancePriorityBonus: 8, screenLateralOffsets: [-7.55, 7.55], extraOutletPriorityReduction: 4, extraOutletDepth: 77.3684210526316, minOutletCurrentDepth: 46.421052631579, extraOutletLanes: [22.3232323232323, 58.040404040404], screenLanePriorityBonus: 12, screenLaneDepthOffsets: [-7, -14] },
  opponent: { policy: "touchline-v1", reviewMinutes: [15, 10, 5], cooldownMinutes: [15, 10, 8] }
});

// src/game/config/coaching.default.js
var COACHING_DEFAULTS = Object.freeze({ familiarity: Object.freeze([0, 0]), discipline: Object.freeze([0, 0]) }), COACHING_LEVELS = Object.freeze([-2, -1, 0, 1, 2]), COACHING_NUMBERS = Object.freeze({
  familiarity: Object.freeze({ "-2": 0, "-1": 0.4, 0: 0.6, 1: 0.8, 2: 1 }),
  discipline: Object.freeze({ "-2": 0.2, "-1": 0.4, 0: 0.6, 1: 0.8, 2: 0.96 })
});

// src/game/coach-influence.js
var FIVE_TIER_OBEDIENCE = Object.freeze({ "-2": 0.15, "-1": 0.35, 0: 0.55, 1: 0.75, 2: 0.92 });

// src/game/coach/tactical-feedback.js
var cleanText3 = (v) => String(v ?? "").replaceAll("<", "\u2039").replaceAll(">", "\u203A");
function readAttr(player, key2, idx) {
  return player && Number.isFinite(player[key2]) ? Number(player[key2]) : Array.isArray(player?.attributes) && Number.isFinite(player.attributes[idx]) ? Number(player.attributes[idx]) : 5;
}
function extractPlayerTraits(player, context = {}) {
  let prefs = player?.preferences || {}, isGk = !!(player?.role?.includes("\u95E8\u5C06") || player?.primaryPos?.includes("\u95E8\u5C06") || Array.isArray(player?.attributes) && player.attributes[11] >= 6 && player.attributes[6] <= 3), axisCandidates = [
    ["xWidth", Number(prefs.xWidth) || 0, "\u5185\u6536\u808B\u90E8", "\u62B1\u7D27\u8FB9\u7EBF"],
    ["xRun", Number(prefs.xRun) || 0, "\u7559\u5B88\u4FDD\u62A4", "\u524D\u63D2\u51B2\u523A"],
    ["xBall", Number(prefs.xBall) || 0, "\u4E00\u811A\u51FA\u7403", "\u7C98\u7403\u76D8\u5E26"],
    ["xFinish", Number(prefs.xFinish) || 0, "\u65E0\u79C1\u505A\u7403", "\u679C\u65AD\u653B\u95E8"],
    ["xRisk", Number(prefs.xRisk) || 0, "\u7A33\u59A5\u51FA\u7403", "\u5192\u9669\u76F4\u585E"],
    ["xDefense", Number(prefs.xDefense) || 0, "", "\u9AD8\u4F4D\u903C\u62A2"],
    ["xTough", Number(prefs.xTough) || 0, "", "\u51F6\u72E0\u8D34\u62A2"]
  ], styleTags = [], rankedAxes = axisCandidates.map(([key2, val, neg, pos]) => ({ key: key2, val, label: val < 0 ? neg : val > 0 ? pos : "" })).filter((item) => item.label).sort((a, b) => Math.abs(b.val) - Math.abs(a.val));
  for (let item of rankedAxes)
    if (styleTags.includes(item.label) || styleTags.push(item.label), styleTags.length >= 2) break;
  if (styleTags.length < 2) {
    let attrFill = isGk ? [
      readAttr(player, "goalkeeping", 11) >= 8 ? "\u95E8\u7EBF\u7A33\u5065" : "",
      readAttr(player, "passing", 3) >= 7 ? "\u51FA\u7403\u95E8\u5C06" : ""
    ] : [
      readAttr(player, "running", 0) >= 8 ? "\u901F\u5EA6\u51B2\u51FB" : "",
      readAttr(player, "shooting", 6) >= 8 ? "\u91CD\u70AE\u5C04\u95E8" : "",
      readAttr(player, "passing", 3) >= 8 ? "\u7CBE\u51C6\u4F20\u7403" : "",
      readAttr(player, "dribbling", 5) >= 8 ? "\u811A\u4E0B\u7A81\u7834" : "",
      readAttr(player, "pressing", 7) >= 8 ? "\u62E6\u622A\u626B\u8361" : "",
      readAttr(player, "heading", 10) >= 8 ? "\u9AD8\u7A7A\u4E89\u9876" : "",
      readAttr(player, "stamina", 2) >= 9 ? "\u94C1\u80BA\u4F53\u80FD" : ""
    ];
    for (let label2 of attrFill)
      if (label2 && !styleTags.includes(label2) && styleTags.push(label2), styleTags.length >= 2) break;
  }
  styleTags.length || styleTags.push("\u5747\u8861\u5DE5\u5175");
  let mindsetTags = [], xObey = Math.round(Number(prefs.xObey) || 0);
  xObey >= 2 ? mindsetTags.push("\u94C1\u5F8B\u670D\u4ECE") : xObey === 1 ? mindsetTags.push("\u542C\u4ECE\u5E03\u7F6E") : xObey === -1 ? mindsetTags.push("\u504F\u7231\u81EA\u4E3B") : xObey <= -2 && mindsetTags.push("\u6211\u884C\u6211\u7D20");
  let mental = Math.round(readAttr(player, "mental", 9));
  mental >= 8 ? mindsetTags.push("\u5927\u5FC3\u810F") : mental <= 4 && mindsetTags.push("\u987A\u98CE\u578B");
  let mergedCtx = { ...player?.careerContext || {}, ...context || {} }, contextTags = [];
  mergedCtx.promise === "active" ? contextTags.push("\u6709\u7EA6\u5728\u8EAB") : mergedCtx.promise === "benched_final" ? contextTags.push("\u627F\u8BFA\u5F85\u5151\u73B0") : mergedCtx.promise === "rest" && contextTags.push("\u533B\u5631\u8F6E\u4F11"), mergedCtx.formerClub && contextTags.push("\u53CD\u6208\u65E7\u4E3B"), mergedCtx.focus && contextTags.push("\u91CD\u70B9\u57F9\u517B"), mergedCtx.pressBacked && contextTags.push("\u4E3B\u5E05\u529B\u633A");
  let allTags = [...styleTags, ...mindsetTags], baseText = allTags.slice(0, 3).join(" \xB7 "), summaryText = cleanText3(
    contextTags.length ? `${baseText}\uFF5C${contextTags.join("\xB7")}` : baseText
  );
  return { styleTags, mindsetTags, contextTags, allTags, summaryText };
}

// src/shared/kits.js
var CLUB_KITS = [
  // Tier 0 · 超级联赛 (0..9)
  { code: "HBC", shirt: "#d61930", trim: "#ffe8c4", shorts: "#fff6e8", socks: "#d0192c", ink: "#fff7df", crest: "#a81130", gk: "#20cb89", away: { shirt: "#f3f5ed", trim: "#c8192e", shorts: "#182436", socks: "#f3f5ed", ink: "#14263d", crest: "#c8192e" } },
  // 0 海港城
  { code: "JNL", shirt: "#1a65c8", trim: "#e8f3ff", shorts: "#123e84", socks: "#1a65c8", ink: "#ffffff", crest: "#124a9e", gk: "#ffb11a", away: { shirt: "#f4f7fb", trim: "#1a65c8", shorts: "#1a65c8", socks: "#f4f7fb", ink: "#122b4a", crest: "#1a65c8" } },
  // 1 江南联
  { code: "SCJ", shirt: "#e0531c", trim: "#fff1d6", shorts: "#1f232c", socks: "#e0531c", ink: "#fffaf0", crest: "#b83c10", gk: "#20cb89", away: { shirt: "#f6f4ef", trim: "#d84e18", shorts: "#242934", socks: "#f6f4ef", ink: "#222836", crest: "#d84e18" } },
  // 2 山城竞技
  { code: "BCH", shirt: "#6a35b8", trim: "#f2e8ff", shorts: "#2a1852", socks: "#6a35b8", ink: "#ffffff", crest: "#4d218f", gk: "#f7b731", away: { shirt: "#f3f1f8", trim: "#6a35b8", shorts: "#321c5e", socks: "#f3f1f8", ink: "#261447", crest: "#6a35b8" } },
  // 3 北川
  { code: "BHX", shirt: "#0e8fb8", trim: "#e4faff", shorts: "#0d4766", socks: "#0e8fb8", ink: "#ffffff", crest: "#086788", gk: "#ff9f1a", away: { shirt: "#f2f7f9", trim: "#0e8fb8", shorts: "#0c4360", socks: "#f2f7f9", ink: "#0d2c40", crest: "#0e8fb8" } },
  // 4 滨海蓝星
  { code: "SLN", shirt: "#1a8b48", trim: "#ecfff2", shorts: "#114a29", socks: "#1a8b48", ink: "#ffffff", crest: "#126433", gk: "#ff9f1a", away: { shirt: "#f4f7f2", trim: "#1a8b48", shorts: "#15522d", socks: "#f4f7f2", ink: "#123620", crest: "#1a8b48" } },
  // 5 松林
  { code: "HXL", shirt: "#c61f4e", trim: "#ffe6ee", shorts: "#251724", socks: "#c61f4e", ink: "#ffffff", crest: "#941439", gk: "#20cb89", away: { shirt: "#f8f3f5", trim: "#c61f4e", shorts: "#2d1c29", socks: "#f8f3f5", ink: "#2b1521", crest: "#c61f4e" } },
  // 6 河西联
  { code: "NLG", shirt: "#0d8f86", trim: "#e6fffc", shorts: "#103f44", socks: "#0d8f86", ink: "#ffffff", crest: "#096660", gk: "#ffb11a", away: { shirt: "#f2f8f7", trim: "#0d8f86", shorts: "#134247", socks: "#f2f8f7", ink: "#0e2d33", crest: "#0d8f86" } },
  // 7 南岭
  { code: "DHC", shirt: "#2148a8", trim: "#ffd65c", shorts: "#162d6b", socks: "#2148a8", ink: "#fff7d6", crest: "#173682", gk: "#20cb89", away: { shirt: "#f6f2e2", trim: "#2148a8", shorts: "#183273", socks: "#f6f2e2", ink: "#16295c", crest: "#2148a8" } },
  // 8 东湖城
  { code: "XWN", shirt: "#e6a614", trim: "#1d2433", shorts: "#1b2130", socks: "#e6a614", ink: "#181e2c", crest: "#b88008", gk: "#2799ff", away: { shirt: "#1e273a", trim: "#f2b824", shorts: "#161d2c", socks: "#1e273a", ink: "#ffdf78", crest: "#e6a614" } },
  // 9 西湾
  // Tier 1 · 甲级联赛 (10..19)
  { code: "JLF", shirt: "#cf3421", trim: "#ffe599", shorts: "#26181a", socks: "#cf3421", ink: "#fff3cc", crest: "#9e2112", gk: "#20cb89", away: { shirt: "#f7f5f0", trim: "#cf3421", shorts: "#291a1c", socks: "#f7f5f0", ink: "#291616", crest: "#cf3421" } },
  // 10 金陵凤凰
  { code: "JML", shirt: "#1b7bc4", trim: "#ffffff", shorts: "#113c6b", socks: "#1b7bc4", ink: "#ffffff", crest: "#125991", gk: "#ff9f1a", away: { shirt: "#f3f6fa", trim: "#1b7bc4", shorts: "#144173", socks: "#f3f6fa", ink: "#122b47", crest: "#1b7bc4" } },
  // 11 津门海狮
  { code: "RCZ", shirt: "#1f9959", trim: "#f2ffe8", shorts: "#144d2e", socks: "#1f9959", ink: "#ffffff", crest: "#146e3e", gk: "#ffb11a", away: { shirt: "#f5f8f4", trim: "#1f9959", shorts: "#175232", socks: "#f5f8f4", ink: "#123320", crest: "#1f9959" } },
  // 12 蓉城青竹
  { code: "LDF", shirt: "#169c92", trim: "#ffffff", shorts: "#114a4c", socks: "#169c92", ink: "#ffffff", crest: "#0e7069", gk: "#ff9f1a", away: { shirt: "#f3f8f8", trim: "#169c92", shorts: "#114a4c", socks: "#f3f8f8", ink: "#0d3133", crest: "#169c92" } },
  // 13 鹭岛海风
  { code: "QTC", shirt: "#2b54c2", trim: "#e6eeff", shorts: "#192d6b", socks: "#2b54c2", ink: "#ffffff", crest: "#1c3a8f", gk: "#ffb11a", away: { shirt: "#f4f6fc", trim: "#2b54c2", shorts: "#1a2e6e", socks: "#f4f6fc", ink: "#142454", crest: "#2b54c2" } },
  // 14 钱塘江潮
  { code: "QLT", shirt: "#e07a16", trim: "#fff4de", shorts: "#21222a", socks: "#e07a16", ink: "#fff9eb", crest: "#b35c0b", gk: "#20cb89", away: { shirt: "#f7f4ee", trim: "#e07a16", shorts: "#24252e", socks: "#f7f4ee", ink: "#291d10", crest: "#e07a16" } },
  // 15 齐鲁泰岳
  { code: "GZQ", shirt: "#7d34b8", trim: "#f5ebff", shorts: "#2c1747", socks: "#7d34b8", ink: "#ffffff", crest: "#5a1e8a", gk: "#ffb11a", away: { shirt: "#f6f2fa", trim: "#7d34b8", shorts: "#2c1747", socks: "#f6f2fa", ink: "#27133d", crest: "#7d34b8" } },
  // 16 关中秦川
  { code: "CJF", shirt: "#c7226a", trim: "#ffe6f1", shorts: "#291624", socks: "#c7226a", ink: "#ffffff", crest: "#94154d", gk: "#20cb89", away: { shirt: "#f8f2f5", trim: "#c7226a", shorts: "#2b1626", socks: "#f8f2f5", ink: "#2b1220", crest: "#c7226a" } },
  // 17 楚江飞翼
  { code: "SJT", shirt: "#3f47b8", trim: "#ebefff", shorts: "#1d225e", socks: "#3f47b8", ink: "#ffffff", crest: "#2b328a", gk: "#ffb11a", away: { shirt: "#f3f4fa", trim: "#3f47b8", shorts: "#1d225e", socks: "#f3f4fa", ink: "#181c4d", crest: "#3f47b8" } },
  // 18 盛京铁骑
  { code: "LNM", shirt: "#d42c24", trim: "#ffeae6", shorts: "#23191b", socks: "#d42c24", ink: "#ffffff", crest: "#a11b15", gk: "#20cb89", away: { shirt: "#f7f3f2", trim: "#d42c24", shorts: "#23191b", socks: "#f7f3f2", ink: "#291414", crest: "#d42c24" } },
  // 19 岭南木棉
  // Tier 2 · 乙级联赛 (20..29)
  { code: "YCO", shirt: "#f3f5ed", trim: "#1259af", shorts: "#124399", socks: "#f0f2fc", ink: "#112b46", crest: "#1558a2", gk: "#ff9f1a", away: { shirt: "#1a56a8", trim: "#f0f4ff", shorts: "#123873", socks: "#1a56a8", ink: "#ffffff", crest: "#123f7d" } },
  // 20 渔村海鸥
  { code: "TCL", shirt: "#365475", trim: "#f0b840", shorts: "#1f3045", socks: "#365475", ink: "#fff2cc", crest: "#253c57", gk: "#20cb89", away: { shirt: "#f3f5f8", trim: "#365475", shorts: "#22354a", socks: "#f3f5f8", ink: "#1c2d40", crest: "#365475" } },
  // 21 铁厂联
  { code: "YHZ", shirt: "#199474", trim: "#e8fff7", shorts: "#124a3d", socks: "#199474", ink: "#ffffff", crest: "#106b53", gk: "#ffb11a", away: { shirt: "#f2f7f5", trim: "#199474", shorts: "#124a3d", socks: "#f2f7f5", ink: "#0f3329", crest: "#199474" } },
  // 22 运河舟子
  { code: "KSX", shirt: "#b81d2b", trim: "#ffdf66", shorts: "#24181b", socks: "#b81d2b", ink: "#fff5cc", crest: "#8c121e", gk: "#20cb89", away: { shirt: "#f6f3f2", trim: "#b81d2b", shorts: "#24181b", socks: "#f6f3f2", ink: "#2b1317", crest: "#b81d2b" } },
  // 23 矿山红星
  { code: "GCX", shirt: "#d99a16", trim: "#1d2430", shorts: "#212633", socks: "#d99a16", ink: "#1a1f2b", crest: "#a8740a", gk: "#248eff", away: { shirt: "#222b3d", trim: "#ebad26", shorts: "#181f2e", socks: "#222b3d", ink: "#ffe182", crest: "#d99a16" } },
  // 24 古城先锋
  { code: "XGQ", shirt: "#2c9e4b", trim: "#ffffff", shorts: "#175429", socks: "#2c9e4b", ink: "#ffffff", crest: "#1e7335", gk: "#ff9f1a", away: { shirt: "#f4f8f4", trim: "#2c9e4b", shorts: "#175429", socks: "#f4f8f4", ink: "#13381d", crest: "#2c9e4b" } },
  // 25 溪谷青年
  { code: "YCL", shirt: "#f1f5f7", trim: "#158296", shorts: "#15596b", socks: "#f1f5f7", ink: "#103542", crest: "#126b7d", gk: "#ff9f1a", away: { shirt: "#157d91", trim: "#f1f8fa", shorts: "#0f4c59", socks: "#157d91", ink: "#ffffff", crest: "#0f5c6b" } },
  // 26 盐城白鹭
  { code: "SJL", shirt: "#c95c1e", trim: "#fff1e0", shorts: "#291f1a", socks: "#c95c1e", ink: "#ffffff", crest: "#994111", gk: "#20cb89", away: { shirt: "#f7f3ef", trim: "#c95c1e", shorts: "#291f1a", socks: "#f7f3ef", ink: "#2e1b10", crest: "#c95c1e" } },
  // 27 山脚联合
  { code: "GKD", shirt: "#4d3eb8", trim: "#f0ecff", shorts: "#201a57", socks: "#4d3eb8", ink: "#ffffff", crest: "#35298a", gk: "#ffb11a", away: { shirt: "#f4f3fa", trim: "#4d3eb8", shorts: "#201a57", socks: "#f4f3fa", ink: "#1c164a", crest: "#4d3eb8" } },
  // 28 港口灯塔
  { code: "MTY", shirt: "#7d9e1b", trim: "#1a2614", shorts: "#1f3016", socks: "#7d9e1b", ink: "#172410", crest: "#59730e", gk: "#2b8cff", away: { shirt: "#223319", trim: "#b4d63a", shorts: "#182612", socks: "#223319", ink: "#e7f5a8", crest: "#7d9e1b" } }
  // 29 麦田勇士
];
function hexToRgb(hex) {
  let n = parseInt(String(hex).replace("#", ""), 16);
  return [n >> 16 & 255, n >> 8 & 255, n & 255];
}
function colorDist(a, b) {
  let [r1, g1, b1] = hexToRgb(a), [r2, g2, b2] = hexToRgb(b), rm = (r1 + r2) * 0.5;
  return Math.sqrt((2 + rm / 256) * (r1 - r2) ** 2 + 4 * (g1 - g2) ** 2 + (2 + (255 - rm) / 256) * (b1 - b2) ** 2);
}
function lum(hex) {
  let [r, g, b] = hexToRgb(hex);
  return 0.299 * r + 0.587 * g + 0.114 * b;
}
function kitForClub(clubId) {
  return CLUB_KITS[((Number(clubId) || 0) % CLUB_KITS.length + CLUB_KITS.length) % CLUB_KITS.length];
}
function resolveMatchKits(homeId, awayId, customKits = [null, null]) {
  let hBase = kitForClub(homeId), aRaw = kitForClub(awayId), h = customKits?.[0] ? { ...hBase, ...customKits[0], away: customKits[0].away || hBase.away } : hBase, aBase = customKits?.[1] ? { ...aRaw, ...customKits[1], away: customKits[1].away || aRaw.away } : aRaw, home2 = {
    code: h.code,
    shirt: h.shirt,
    trim: h.trim,
    shorts: h.shorts,
    socks: h.socks,
    ink: h.ink,
    crest: h.crest,
    gk: h.gk,
    accent: lum(h.shirt) > 195 ? h.trim : h.shirt,
    isLight: lum(h.shirt) > 185
  }, awaySrc = colorDist(h.shirt, aBase.shirt) < 220 ? aBase.away : aBase;
  colorDist(home2.shirt, awaySrc.shirt) < 200 && (awaySrc = lum(home2.shirt) > 150 ? { shirt: "#1a2b4c", trim: "#ffd65c", shorts: "#111d36", socks: "#1a2b4c", ink: "#ffffff", crest: "#132242" } : { shirt: "#f4f6f8", trim: aBase.shirt, shorts: "#1b2434", socks: "#f4f6f8", ink: "#142238", crest: aBase.crest });
  let awayGk = aBase.gk;
  (colorDist(awayGk, home2.shirt) < 170 || colorDist(awayGk, awaySrc.shirt) < 170 || colorDist(awayGk, home2.gk) < 140) && (awayGk = home2.gk === "#20cb89" ? "#ffb11a" : "#20cb89");
  let away = {
    code: aBase.code,
    shirt: awaySrc.shirt,
    trim: awaySrc.trim,
    shorts: awaySrc.shorts,
    socks: awaySrc.socks,
    ink: awaySrc.ink,
    crest: awaySrc.crest,
    gk: awayGk,
    accent: lum(awaySrc.shirt) > 195 ? awaySrc.trim : awaySrc.shirt,
    isLight: lum(awaySrc.shirt) > 185
  };
  return [home2, away];
}

// src/shared/catalog.js
var ATTR_SCALE = Object.freeze({
  min: 1,
  max: 10,
  defaultAttr: 5.5,
  defaultEnergy: 100,
  defaultObey: 0.9
}), FORMATIONS_CATALOG = Object.freeze([
  Object.freeze({ id: 0, name: "4-3-3", roles: Object.freeze(["\u95E8\u5C06", "\u5DE6\u540E\u536B", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u53F3\u540E\u536B", "\u540E\u8170", "\u5DE6\u4E2D\u573A", "\u53F3\u4E2D\u573A", "\u5DE6\u8FB9\u950B", "\u4E2D\u950B", "\u53F3\u8FB9\u950B"]) }),
  Object.freeze({ id: 1, name: "4-4-2", roles: Object.freeze(["\u95E8\u5C06", "\u5DE6\u540E\u536B", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u53F3\u540E\u536B", "\u5DE6\u524D\u536B", "\u4E2D\u573AA", "\u4E2D\u573AB", "\u53F3\u524D\u536B", "\u524D\u950BA", "\u524D\u950BB"]) }),
  Object.freeze({ id: 2, name: "3-5-2", roles: Object.freeze(["\u95E8\u5C06", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u4E2D\u536BC", "\u5DE6\u7FFC\u536B", "\u4E2D\u573AA", "\u4E2D\u573AB", "\u53F3\u7FFC\u536B", "\u524D\u8170", "\u524D\u950BA", "\u524D\u950BB"]) }),
  Object.freeze({ id: 3, name: "4-2-3-1", roles: Object.freeze(["\u95E8\u5C06", "\u5DE6\u540E\u536B", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u53F3\u540E\u536B", "\u540E\u8170A", "\u540E\u8170B", "\u5DE6\u653B\u51FB\u4E2D\u573A", "\u524D\u8170", "\u53F3\u653B\u51FB\u4E2D\u573A", "\u4E2D\u950B"]) }),
  Object.freeze({ id: 4, name: "4-1-4-1", roles: Object.freeze(["\u95E8\u5C06", "\u5DE6\u540E\u536B", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u53F3\u540E\u536B", "\u540E\u8170", "\u5DE6\u524D\u536B", "\u4E2D\u573AA", "\u4E2D\u573AB", "\u53F3\u524D\u536B", "\u4E2D\u950B"]) }),
  Object.freeze({ id: 5, name: "5-4-1", roles: Object.freeze(["\u95E8\u5C06", "\u5DE6\u540E\u536B", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u4E2D\u536BC", "\u53F3\u540E\u536B", "\u5DE6\u524D\u536B", "\u4E2D\u573AA", "\u4E2D\u573AB", "\u53F3\u524D\u536B", "\u4E2D\u950B"]) }),
  Object.freeze({ id: 6, name: "4-2-2-2", roles: Object.freeze(["\u95E8\u5C06", "\u5DE6\u540E\u536B", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u53F3\u540E\u536B", "\u540E\u8170A", "\u540E\u8170B", "\u5DE6\u524D\u536B", "\u53F3\u524D\u536B", "\u524D\u950BA", "\u524D\u950BB"]) }),
  Object.freeze({ id: 7, name: "3-4-3", roles: Object.freeze(["\u95E8\u5C06", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u4E2D\u536BC", "\u5DE6\u524D\u536B", "\u4E2D\u573AA", "\u4E2D\u573AB", "\u53F3\u524D\u536B", "\u5DE6\u8FB9\u950B", "\u4E2D\u950B", "\u53F3\u8FB9\u950B"]) }),
  Object.freeze({ id: 8, name: "3-4-2-1", roles: Object.freeze(["\u95E8\u5C06", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u4E2D\u536BC", "\u5DE6\u524D\u536B", "\u4E2D\u573AA", "\u4E2D\u573AB", "\u53F3\u524D\u536B", "\u5DE6\u653B\u51FB\u4E2D\u573A", "\u53F3\u653B\u51FB\u4E2D\u573A", "\u4E2D\u950B"]) }),
  Object.freeze({ id: 9, name: "5-3-2", roles: Object.freeze(["\u95E8\u5C06", "\u5DE6\u540E\u536B", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u4E2D\u536BC", "\u53F3\u540E\u536B", "\u5DE6\u4E2D\u573A", "\u4E2D\u573A", "\u53F3\u4E2D\u573A", "\u524D\u950BA", "\u524D\u950BB"]) })
]), ORDER_IDS = Object.freeze(["balanced", "attack", "possession", "wing", "counter", "defend"]), ORDER_NAMES_ZH = Object.freeze({
  attack: "\u9AD8\u4F4D\u538B\u8FEB",
  possession: "\u63A7\u7403\u6E17\u900F",
  wing: "\u8FB9\u8DEF\u8FDB\u653B",
  counter: "\u9632\u5B88\u53CD\u51FB",
  defend: "\u4F4E\u4F4D\u56FA\u5B88",
  balanced: "\u5747\u8861\u63A7\u5236"
}), LANE_IDS = Object.freeze(["balanced", "left", "center", "right"]), LANE_NAMES_ZH = Object.freeze({
  left: "\u4E3B\u653B\u5DE6\u8DEF",
  center: "\u4E3B\u653B\u4E2D\u8DEF",
  right: "\u4E3B\u653B\u53F3\u8DEF",
  balanced: "\u5747\u8861\u901A\u9053"
}), ACE_SKILL_IDS2 = Object.freeze([
  "long_shot",
  "poacher",
  "through_pass",
  "whipped_cross",
  "aerial_king",
  "iron_wall",
  "miracle_save",
  "set_piece"
]);

// src/shared/match-contract.js
var MATCH_CONTRACT_VERSION = 1, OFF_PITCH_HOST_GLOBAL = "__FOOTBALL_OFFPITCH_HOST__", ORDER_SET = new Set(ORDER_IDS), LANE_SET = new Set(LANE_IDS), ACE_SET = new Set(ACE_SKILL_IDS2);
function clamp7(v, lo, hi) {
  let n = Number(v);
  return Number.isFinite(n) ? n < lo ? lo : n > hi ? hi : n : lo;
}
function normalizePlayer(raw, side, idx, isStarter) {
  let p = raw && typeof raw == "object" ? raw : {}, isGk = !!(p.isKeeper || isStarter && idx === 0), defaultAttrs = [6, 6, 7, 6, 6, 6, 5, 6, 6, 6, 5, isGk ? 8 : 1], attrs = Array.isArray(p.attributes) && p.attributes.length === 12 ? p.attributes.map((v) => clamp7(v, ATTR_SCALE.min, ATTR_SCALE.max)) : defaultAttrs.slice(), rawAce = p.aceSkill && ACE_SET.has(p.aceSkill) ? p.aceSkill : null, rawEnergy = p.energy != null ? Number(p.energy) : p.preEnergy != null ? Number(p.preEnergy) / 100 : 1, normEnergy = rawEnergy > 1.5 ? clamp7(rawEnergy / 100, 0.25, 1) : clamp7(rawEnergy, 0.25, 1), preEnergy = p.preEnergy != null ? clamp7(p.preEnergy, 25, 100) : Math.round(normEnergy * 100);
  return {
    ...p,
    uid: String(p.uid || `s${side}_${isStarter ? "xi" : "sub"}_${idx}`),
    num: Number.isFinite(Number(p.num)) ? Number(p.num) : isStarter ? idx + 1 : 12 + idx,
    name: String(p.name || `\u7403\u5458${idx + 1}`),
    primaryPos: String(p.primaryPos || p.role || (isGk ? "\u95E8\u5C06" : "\u4E2D\u573A")),
    foot: p.foot === "\u5DE6\u811A" ? "\u5DE6\u811A" : "\u53F3\u811A",
    age: Number.isFinite(Number(p.age)) ? Number(p.age) : 25,
    attributes: attrs,
    mental: attrs[9],
    energy: normEnergy,
    preEnergy,
    relation: clamp7(p.relation ?? 55, 0, 100),
    formTier: clamp7(Math.round(p.formTier ?? 0), -2, 2),
    formReason: String(p.formReason || ""),
    aceSkill: rawAce,
    skills: Array.from(/* @__PURE__ */ new Set([
      ...rawAce ? [rawAce] : [],
      ...Array.isArray(p.skills) ? p.skills.filter((s) => typeof s == "string" && s) : []
    ])).slice(0, 3),
    traits: Array.isArray(p.traits) ? p.traits.slice(0, 4) : [],
    traitSummary: String(p.traitSummary || ""),
    isKeeper: isGk,
    isStarter: !!isStarter
  };
}
function normalizeContextItem(raw) {
  let c = raw && typeof raw == "object" ? raw : {};
  return {
    targetDiff: clamp7(Math.round(c.targetDiff ?? 0), -3, 4),
    stakes: clamp7(c.stakes ?? 0.5, 0, 1),
    label: typeof c.label == "string" ? c.label.slice(0, 40) : ""
  };
}
var COACH_PHILOSOPHIES = ["possession", "pressing", "counter", "wing", "bus", "pragmatic"], COACH_SUB_HABITS = ["early_impact", "fitness_card", "trust_xi", "gambler"], PHILOSOPHY_DEFAULTS = {
  possession: { stubbornness: 0.78, riskAppetite: 0.58, temperament: 0.36, subHabit: "trust_xi", title: "\u63A7\u7403\u6267\u5FF5" },
  pressing: { stubbornness: 0.64, riskAppetite: 0.8, temperament: 0.82, subHabit: "early_impact", title: "\u9AD8\u4F4D\u94C1\u8840" },
  counter: { stubbornness: 0.56, riskAppetite: 0.44, temperament: 0.48, subHabit: "fitness_card", title: "\u9632\u53CD\u523A\u5BA2" },
  wing: { stubbornness: 0.5, riskAppetite: 0.66, temperament: 0.64, subHabit: "early_impact", title: "\u8FB9\u8DEF\u7206\u7834" },
  bus: { stubbornness: 0.74, riskAppetite: 0.22, temperament: 0.42, subHabit: "fitness_card", title: "\u94C1\u8840\u5927\u5DF4" },
  pragmatic: { stubbornness: 0.28, riskAppetite: 0.54, temperament: 0.52, subHabit: "fitness_card", title: "\u52A1\u5B9E\u53D8\u62DB" }
};
function inferPhilosophyFromOrder(order) {
  return order === "possession" ? "possession" : order === "attack" ? "pressing" : order === "counter" ? "counter" : order === "wing" ? "wing" : order === "defend" ? "bus" : "pragmatic";
}
function normalizeCoachProfile(raw, fallbackLevel = 1, fallbackOrder = "balanced", fallbackShape = 0) {
  let c = raw && typeof raw == "object" ? raw : {}, philosophy = COACH_PHILOSOPHIES.includes(c.philosophy) ? c.philosophy : inferPhilosophyFromOrder(fallbackOrder), base = PHILOSOPHY_DEFAULTS[philosophy] || PHILOSOPHY_DEFAULTS.pragmatic, level = clamp7(Math.round(Number(c.level ?? fallbackLevel ?? 1)), 0, 2), subHabit = COACH_SUB_HABITS.includes(c.subHabit) ? c.subHabit : base.subHabit, prefForm = Number.isInteger(Number(c.preferredFormation)) ? clamp7(Math.round(Number(c.preferredFormation)), 0, FORMATIONS_CATALOG.length - 1) : clamp7(Math.round(Number(fallbackShape ?? 0)), 0, FORMATIONS_CATALOG.length - 1);
  return {
    level,
    philosophy,
    stubbornness: Number(clamp7(c.stubbornness ?? base.stubbornness, 0, 1).toFixed(2)),
    riskAppetite: Number(clamp7(c.riskAppetite ?? base.riskAppetite, 0, 1).toFixed(2)),
    temperament: Number(clamp7(c.temperament ?? base.temperament, 0, 1).toFixed(2)),
    subHabit,
    preferredFormation: prefForm,
    title: typeof c.title == "string" && c.title ? c.title.slice(0, 24) : base.title
  };
}
function defaultKit(side) {
  return side === 0 ? { code: "HOM", shirt: "#dc2626", trim: "#ffffff", shorts: "#ffffff", socks: "#dc2626", ink: "#ffffff", crest: "#991b1b", gk: "#20cb89", accent: "#ef4444", isLight: !1 } : { code: "AWY", shirt: "#2563eb", trim: "#ffffff", shorts: "#1e3a8a", socks: "#2563eb", ink: "#ffffff", crest: "#1d4ed8", gk: "#ffb11a", accent: "#3b82f6", isLight: !1 };
}
function normalizeMatchInput(raw) {
  let src = raw && typeof raw == "object" ? raw : {}, rosters = [0, 1].map((side) => (Array.isArray(src.rosters?.[side]) ? src.rosters[side] : []).map((p, idx) => normalizePlayer(p, side, idx, !0))), benches = [0, 1].map((side) => (Array.isArray(src.benches?.[side]) ? src.benches[side] : []).map((p, idx) => normalizePlayer(p, side, idx, !1))), shapes = [0, 1].map((s) => {
    let v = Number(src.shapes?.[s]);
    return Number.isInteger(v) && v >= 0 && v < FORMATIONS_CATALOG.length ? v : 0;
  }), orders = [0, 1].map((s) => ORDER_SET.has(src.orders?.[s]) ? src.orders[s] : "balanced"), lanes = [0, 1].map((s) => LANE_SET.has(src.lanes?.[s]) ? src.lanes[s] : "balanced"), teamCohesion = [0, 1].map((s) => clamp7(src.teamCohesion?.[s] ?? 0.55, 0, 1)), matchContext = [0, 1].map((s) => normalizeContextItem(src.matchContext?.[s])), authority = [0, 1].map((s) => {
    let rawA = src.authority?.[s] ?? 0.65;
    return rawA > 1.5 ? clamp7(rawA / 100, 0.15, 0.98) : clamp7(rawA, 0.15, 0.98);
  }), humanSide = [-1, 0, 1].includes(src.humanSide) ? src.humanSide : 0, aiSides = Array.isArray(src.aiSides) && src.aiSides.length === 2 ? [!!src.aiSides[0], !!src.aiSides[1]] : [humanSide !== 0, humanSide !== 1], aiCoachLevels = [0, 1].map((s) => clamp7(Math.round(src.aiCoachLevels?.[s] ?? 1), 0, 2)), aiCoachProfiles = [0, 1].map((s) => normalizeCoachProfile(src.aiCoachProfiles?.[s], aiCoachLevels[s], orders[s], shapes[s]));
  return {
    ...src,
    schemaVersion: MATCH_CONTRACT_VERSION,
    mode: src.mode === "sandbox" ? "sandbox" : "career",
    seed: Number.isFinite(Number(src.seed)) ? Number(src.seed) : 20270101,
    fixtureId: src.fixtureId != null ? String(src.fixtureId) : "sandbox",
    season: Number.isFinite(Number(src.season)) ? Number(src.season) : 1,
    weekKind: String(src.weekKind || "league"),
    competitionLabel: String(src.competitionLabel || "\u72EC\u7ACB 3D \u6218\u672F\u6C99\u76D2"),
    stakesBadge: String(src.stakesBadge || ""),
    stakesTrophy: !!src.stakesTrophy,
    clubIds: Array.isArray(src.clubIds) && src.clubIds.length === 2 ? [...src.clubIds] : ["home", "away"],
    clubNames: Array.isArray(src.clubNames) && src.clubNames.length === 2 ? [String(src.clubNames[0]), String(src.clubNames[1])] : ["\u4E3B\u961F", "\u5BA2\u961F"],
    humanSide,
    aiSides,
    aiCoachLevels,
    aiCoachProfiles,
    preMatchHighlights: Array.isArray(src.preMatchHighlights) ? src.preMatchHighlights : [],
    kits: [0, 1].map((s) => src.kits?.[s] && typeof src.kits[s] == "object" ? { ...defaultKit(s), ...src.kits[s] } : defaultKit(s)),
    nickByUid: src.nickByUid && typeof src.nickByUid == "object" ? src.nickByUid : {},
    nickByKey: src.nickByKey && typeof src.nickByKey == "object" ? src.nickByKey : {},
    metaByUid: src.metaByUid && typeof src.metaByUid == "object" ? src.metaByUid : {},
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
    halfSecs: clamp7(Number(src.halfSecs ?? 120), 45, 300)
  };
}
function validateMatchOutput(raw) {
  let errors = [];
  return !raw || typeof raw != "object" ? { ok: !1, errors: ["MatchOutput must be an object"] } : (raw.schemaVersion !== MATCH_CONTRACT_VERSION && errors.push(`MatchOutput schemaVersion must be ${MATCH_CONTRACT_VERSION}`), (!Array.isArray(raw.score) || raw.score.length !== 2 || !raw.score.every((n) => Number.isInteger(n) && n >= 0)) && errors.push("MatchOutput.score must be [int>=0, int>=0]"), (!Array.isArray(raw.finalShapes) || raw.finalShapes.length !== 2) && errors.push("MatchOutput.finalShapes must have length 2"), (!Array.isArray(raw.finalOrders) || raw.finalOrders.length !== 2) && errors.push("MatchOutput.finalOrders must have length 2"), { ok: errors.length === 0, errors });
}
var STRUCTURAL_CALIBRATION = Object.freeze({
  contractVersion: MATCH_CONTRACT_VERSION,
  engineTag: "V6-Route2",
  cohesionScale: Object.freeze({
    rusty: 0.2,
    midTableBaseline: 0.55,
    peakMachine: 1
  }),
  // Measured firsthand across 88 full 120s-half Route 2 matches (4-3-3, 12-attr scale):
  measuredBenchmarks: Object.freeze([
    Object.freeze({ id: "rusty_vs_mid_same_ovr", coh0: 0.2, coh1: 0.55, ovrDiff: 0, winPct: 25, drawPct: 40, lossPct: 35, gdPerMatch: -0.15 }),
    Object.freeze({ id: "mid_vs_mid_symmetry", coh0: 0.55, coh1: 0.55, ovrDiff: 0, winPct: 30, drawPct: 45, lossPct: 25, gdPerMatch: 0.05 }),
    Object.freeze({ id: "peak_vs_mid_same_ovr", coh0: 1, coh1: 0.55, ovrDiff: 0, winPct: 54.2, drawPct: 25, lossPct: 20.8, gdPerMatch: 0.5 }),
    Object.freeze({ id: "peak_giant_vs_mid", coh0: 1, coh1: 0.55, ovrDiff: 1.5, winPct: 66.7, drawPct: 33.3, lossPct: 0, gdPerMatch: 0.96 })
  ]),
  notes: "Off-Pitch fast.js should align its expected goal/win-rate curve to measuredBenchmarks (\u7ED3\u6784/\u7ED3\u679C\u68C0\u9A8C\u771F\u5B9E) without importing match3d/sim."
});

// src/game/competition/career-bridge.js
function recentStreak(s, club2) {
  let past = [];
  for (let wk of s.weeks || [])
    for (let f of wk.games || []) {
      if (!f.result || f.away === null || ![f.home, f.away].includes(club2)) continue;
      let gf = f.home === club2 ? f.result.home : f.result.away, ga = f.home === club2 ? f.result.away : f.result.home;
      past.push(gf > ga ? "W" : gf < ga ? "L" : "D");
    }
  let last3 = past.slice(-3);
  return last3.length < 3 ? "normal" : last3.every((x) => x === "W") ? "winning_streak" : last3.every((x) => x === "L") ? "losing_streak" : "normal";
}
function playedForClub(s, uid, oppClub) {
  return oppClub == null ? !1 : s.world?.people?.[uid]?.formerClubs?.includes(oppClub) || s.stats?.[uid]?.teams?.[oppClub] ? !0 : (s.history || []).some((h) => (h.stats || []).some((r) => r[0] === uid && r[1] === oppClub));
}
function squadEntries(s, club2, kind) {
  let seniors = s.world.clubs[club2].shirts.map((uid) => ({
    uid,
    num: shirtOf2(s, club2, uid) || 1,
    keeper: isKeeper(s.world.people[uid]),
    cover: !1
  })), covers = (s.cover || []).filter((x) => x.c === club2).map((x) => ({
    uid: x.uid,
    num: x.num || 1,
    keeper: isKeeper(s.world.people[x.uid]),
    cover: !0
  }));
  return [...seniors, ...covers].filter((x) => !banById(s, kind, x.uid) && !isInjured(s, x.uid));
}
function playerMatchContext(s, uid, club2, oppClub, isStarter = !0, farewellSet = null) {
  let p = s.world?.people?.[uid];
  if (!p || p.job !== "player") return {};
  let ctx = {};
  if (playedForClub(s, uid, oppClub) && (ctx.formerClub = !0), club2 === s.club) {
    s.focusTraining?.[uid] && (ctx.focus = !0), farewellSet?.has(uid) && (ctx.farewell = !0);
    let q = plans(s).find((x) => x.a === uid && !x.out);
    q && (q.tag.includes("\u961F\u533B\u8F6E\u4F11") ? ctx.promise = "rest" : isStarter ? ctx.promise = "active" : q.final && q.tag.includes("\u51FA\u573A\u627F\u8BFA") ? ctx.promise = "benched_final" : ctx.promise = "active");
  }
  return ctx;
}
function toSimPlayer(s, w, club2, entry, oppClub, isStarter = !0, farewellSet = null) {
  let p = s.world.people[entry.uid], preEnergy = availableEnergyById(s, w, entry.uid), attrs = Array.isArray(p?.attributes) && p.attributes.length === 12 ? p.attributes.slice() : [6, 6, 7, 6, 6, 6, 5, 6, 6, 6, 5, entry.keeper ? 8 : 1], bossId = club2 === s.club ? s.world.managerId ?? s.world.clubs[club2]?.boss : s.world.clubs[club2]?.boss, relation = bossId != null ? bond(s, entry.uid, bossId) : 50, aceSkill = playerAceSkill(p), preContext = playerMatchContext(s, entry.uid, club2, oppClub, isStarter, farewellSet), tr = p ? extractPlayerTraits(p, preContext) : { styleTags: [], mindsetTags: [], contextTags: [], allTags: [], summaryText: "" }, traits = [
    ...(tr.styleTags || []).slice(0, 1),
    ...(tr.mindsetTags || []).slice(0, 1),
    ...(tr.contextTags || []).slice(0, 1)
  ].slice(0, 3);
  return traits.length < 2 && tr.styleTags?.[1] && traits.splice(1, 0, tr.styleTags[1]), {
    uid: entry.uid,
    num: entry.num,
    name: p?.name || "\u7403\u5458" + entry.num,
    nickname: p?.nickname?.title || "",
    primaryPos: p?.primaryPos || (entry.keeper ? "\u95E8\u5C06" : "\u4E2D\u573A"),
    foot: p?.foot || "\u53F3\u811A",
    age: p ? age(p, s.season) : 25,
    aceSkill,
    traits: traits.slice(0, 3),
    traitSummary: tr.summaryText || "",
    attributes: attrs,
    mental: attrs[9] ?? 5,
    preferences: { ...p?.preferences || {} },
    energy: Math.max(0.25, Math.min(1, preEnergy / 100)),
    preEnergy,
    formTier: Number(p?.formTier || 0),
    formReason: "",
    preContext,
    relation,
    isKeeper: entry.keeper,
    isStarter
  };
}
function computeAuthority(s, club2) {
  if (club2 === s.club) {
    let prestige = Number(s.manager?.prestige ?? 30), trust = Number(s.manager?.trust ?? 65), raw = 0.18 + Math.min(1.15, Math.max(0, (prestige - 30) / 90)) * 0.52 + (trust - 40) / 60 * 0.28;
    return Math.max(0.15, Math.min(0.98, raw));
  }
  let boss = s.world.people[s.world.clubs[club2]?.boss], fame = Number(boss?.fame ?? 55);
  return Math.max(0.2, Math.min(0.92, 0.24 + (fame - 30) / 80 * 0.62));
}
function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++)
    h ^= str.charCodeAt(i), h = Math.imul(h, 16777619);
  return h >>> 0 || 1337;
}
function prepareCareerMatch3D(s, w, fixture) {
  let clubIds = [fixture.home, fixture.away], humanSide = fixture.home === s.club ? 0 : 1, involvesHuman = clubIds.includes(s.club), customKits = clubIds.map((id2) => s.world.clubs[id2]?.customKit || null), kits = resolveMatchKits(clubIds[0], clubIds[1], customKits), stakes = detectMatchStakes(s, w, fixture), farewellSet = new Set((getFarewellForFixture(s, fixture) || []).map((fw) => fw.uid)), activePlans = plans(s), pressBacked = (s.inbox || []).some(
    (m) => m.answer && m.day != null && (s.day || 0) - m.day <= 6 && /press|力挺|回应|发布/.test(String(m.story || m.kind || m.title || ""))
  ), humanPlan = s.matchday?.key === w.kind + "-" + w.round ? s.matchday : s.plan, rosters = [[], []], benches = [[], []], shapes = [0, 0], orders = ["possession", "possession"], lanes = ["balanced", "balanced"], duties = [{}, {}], aiCoachLevels = [1, 1], aiCoachProfiles = [null, null], authority = [computeAuthority(s, clubIds[0]), computeAuthority(s, clubIds[1])], preEnergyMap = [{}, {}], preMatchHighlights = [], STYLE_TO_PHILOSOPHY = ["pragmatic", "wing", "bus", "possession", "counter", "pressing"], deriveBossPersonality = (club2, bossProf, fallbackOrder, fallbackShape) => {
    let boss = s.world.people[s.world.clubs[club2]?.boss], level = Number.isInteger(bossProf?.level) ? Math.max(0, Math.min(2, bossProf.level)) : 1, philosophy = bossProf?.philosophy || STYLE_TO_PHILOSOPHY[bossProf?.style] || (fallbackOrder === "attack" ? "pressing" : fallbackOrder === "defend" ? "bus" : fallbackOrder === "counter" ? "counter" : fallbackOrder === "wing" ? "wing" : fallbackOrder === "possession" ? "possession" : "pragmatic"), h = hashSeed(`coach-persona:${boss?.id ?? club2}:${philosophy}`), j1 = ((h & 255) / 255 - 0.5) * 0.24, j2 = ((h >>> 8 & 255) / 255 - 0.5) * 0.24, j3 = ((h >>> 16 & 255) / 255 - 0.5) * 0.26, baseMap = {
      possession: { s: 0.78, r: 0.58, t: 0.36, sub: ["trust_xi", "fitness_card"] },
      pressing: { s: 0.62, r: 0.8, t: 0.82, sub: ["early_impact", "gambler"] },
      counter: { s: 0.54, r: 0.44, t: 0.48, sub: ["fitness_card", "early_impact"] },
      wing: { s: 0.48, r: 0.66, t: 0.64, sub: ["early_impact", "gambler"] },
      bus: { s: 0.74, r: 0.22, t: 0.42, sub: ["fitness_card", "trust_xi"] },
      pragmatic: { s: 0.28, r: 0.54, t: 0.52, sub: ["fitness_card", "early_impact"] }
    }, b = baseMap[philosophy] || baseMap.pragmatic, clamp01 = (v) => Number(Math.max(0.08, Math.min(0.95, v)).toFixed(2)), subPick = bossProf?.subHabit || b.sub[(h >>> 24) % b.sub.length];
    return {
      level,
      philosophy,
      stubbornness: bossProf?.stubbornness ?? clamp01(b.s + j1 + (level === 0 ? 0.14 : 0)),
      riskAppetite: bossProf?.riskAppetite ?? clamp01(b.r + j2),
      temperament: bossProf?.temperament ?? clamp01(b.t + j3),
      subHabit: subPick,
      preferredFormation: Number.isInteger(bossProf?.preferredFormation) ? bossProf.preferredFormation : fallbackShape
    };
  };
  for (let side = 0; side < 2; side++) {
    let club2 = clubIds[side], oppClub = clubIds[1 - side], pool = squadEntries(s, club2, w.kind), byUid = new Map(pool.map((x) => [x.uid, x])), starterUids;
    if (side === humanSide)
      shapes[side] = Number.isInteger(humanPlan?.formation) ? humanPlan.formation : 0, orders[side] = humanPlan?.order || "possession", lanes[side] = humanPlan?.lane || "balanced", starterUids = eligibleXI(s, w.kind, club2, humanPlan?.starters || []), aiCoachLevels[side] = 1, aiCoachProfiles[side] = deriveBossPersonality(club2, null, orders[side], shapes[side]);
    else {
      let opp = predictOpponentSetup(s, w, club2), bossProf = opp.profile ?? s.world.people[s.world.clubs[club2]?.boss]?.profile ?? profile(club2);
      shapes[side] = Number.isInteger(opp.formationIndex) ? opp.formationIndex : 0, orders[side] = opp.order || "attack", lanes[side] = "balanced", starterUids = opp.starters, aiCoachLevels[side] = Number.isInteger(bossProf?.level) ? Math.max(0, Math.min(2, bossProf.level)) : 1, aiCoachProfiles[side] = deriveBossPersonality(club2, bossProf, orders[side], shapes[side]);
    }
    let starterSet = new Set(starterUids), orderedStarters = starterUids.map((uid) => byUid.get(uid) || {
      uid,
      num: shirtOf2(s, club2, uid) || 1,
      keeper: isKeeper(s.world.people[uid])
    });
    for (let entry of pool) {
      if (orderedStarters.length >= 11) break;
      starterSet.has(entry.uid) || (starterSet.add(entry.uid), orderedStarters.push(entry));
    }
    let finalStarterEntries = orderedStarters.slice(0, 11), finalStarterUids = finalStarterEntries.map((e) => e.uid);
    duties[side] = resolveClubDuties(s, club2, finalStarterUids, side === humanSide ? humanPlan?.duties || s.plan?.duties : null), rosters[side] = finalStarterEntries.map((e) => toSimPlayer(s, w, club2, e, oppClub, !0, farewellSet));
    let rest = pool.filter((e) => !starterSet.has(e.uid)), bkGk = rest.filter((e) => e.keeper).slice(0, 1), bkOut = rest.filter((e) => !e.keeper);
    benches[side] = [...bkGk, ...bkOut].slice(0, 7).map((e) => toSimPlayer(s, w, club2, e, oppClub, !1, farewellSet));
    let allPlayers = [...rosters[side], ...benches[side]], streak = recentStreak(s, club2), rng = random(s, "ctx/" + fixture.id + "/" + club2);
    applyPreMatchContext(allPlayers, streak, rng);
    for (let p of allPlayers) {
      if (p.preContext = p.preContext || {}, p.preContext.streak = streak, p.formReason === "\u5E73\u7A33\u5F00\u5C40" && p.formTier === 0 && (p.formReason = ""), p.preContext.formerClub && (p.mental ?? 5) >= 5 && rng() < 0.68 && shiftPlayerForm(p, 1, "\u53CD\u6208\u65E7\u4E3B") && (p.preContext.causalReason = "\u53CD\u6208\u65E7\u4E3B"), club2 === s.club) {
        let pPlan = activePlans.find((q) => q.a === p.uid && !q.out);
        pPlan && !pPlan.tag.includes("\u961F\u533B\u8F6E\u4F11") && (p.isStarter ? rng() < 0.72 && shiftPlayerForm(p, 1, "\u5151\u73B0\u627F\u8BFA") && (p.preContext.causalReason = "\u5151\u73B0\u627F\u8BFA") : pPlan.final && pPlan.tag.includes("\u51FA\u573A\u627F\u8BFA") && rng() < 0.6 && shiftPlayerForm(p, -1, "\u627F\u8BFA\u843D\u7A7A") && (p.preContext.causalReason = "\u627F\u8BFA\u843D\u7A7A")), p.preContext.farewell && p.isStarter && (shiftPlayerForm(p, 1, "\u4E3B\u573A\u8C22\u5E55") ? p.preContext.causalReason = "\u4E3B\u573A\u8C22\u5E55" : p.formReason || (p.formReason = "\u4E3B\u573A\u8C22\u5E55", p.preContext.causalReason = "\u4E3B\u573A\u8C22\u5E55")), p.preContext.focus && bond(s, s.world.managerId, p.uid) >= 60 && (p.formTier || 0) === 0 && rng() < 0.45 && shiftPlayerForm(p, 1, "\u91CD\u70B9\u57F9\u517B") && (p.preContext.causalReason = "\u91CD\u70B9\u57F9\u517B"), pressBacked && p.isStarter && (p.preContext.pressBacked = !0, (p.formTier || 0) === 0 && rng() < 0.35 && shiftPlayerForm(p, 1, "\u4E3B\u5E05\u529B\u633A") && (p.preContext.causalReason = "\u4E3B\u5E05\u529B\u633A"));
      }
      preEnergyMap[side][p.uid] = p.preEnergy;
    }
    if (club2 === s.club) {
      let special = rosters[side].filter((p) => p.preContext?.causalReason && p.formTier !== 0);
      for (let sp of special.slice(0, 2)) {
        let arrow = sp.formTier > 0 ? "\u2191" : "\u2193";
        preMatchHighlights.push(`#${sp.num} ${sp.name}\uFF08${sp.formReason}${arrow}\uFF09`);
      }
      if (preMatchHighlights.length < 2) {
        let hotCount = rosters[side].filter((p) => p.formTier > 0).length, coldCount = rosters[side].filter((p) => p.formTier < 0).length;
        streak === "winning_streak" && hotCount > 0 ? preMatchHighlights.push(`\u4E09\u8FDE\u80DC\u58EB\u6C14\u9AD8\u6602\uFF08\u9996\u53D1 ${hotCount} \u4EBA\u72B6\u6001\u2191\uFF09`) : streak === "losing_streak" && coldCount > 0 && preMatchHighlights.push(`\u8FDE\u8D25\u627F\u538B\uFF08\u9996\u53D1 ${coldCount} \u4EBA\u72B6\u6001\u2193\uFF09`);
      }
    }
  }
  let nickByUid = {}, nickByKey = {}, metaByUid = {};
  for (let side = 0; side < 2; side++)
    for (let p of [...rosters[side], ...benches[side]])
      p.nickname && (nickByUid[p.uid] = p.nickname, nickByKey[`${side}:${p.num}`] = p.nickname), metaByUid[p.uid] = {
        aceSkill: p.aceSkill || null,
        aceMeta: p.aceSkill ? aceSkillMeta(p.aceSkill) : null,
        traits: p.traits || [],
        traitSummary: p.traitSummary || "",
        formReason: p.formReason || "",
        causalReason: p.preContext?.causalReason || ""
      };
  let teamCohesion = clubIds.map((club2, side) => {
    let explicit = s.teamCohesion?.[club2] ?? s.formationCohesion?.[club2];
    if (Number.isFinite(Number(explicit))) return Math.max(0, Math.min(1, Number(explicit)));
    let rels = rosters[side].map((p) => Number(p.relation ?? 55)), avgRel = rels.length ? rels.reduce((a, b) => a + b, 0) / rels.length : 55, auth = authority[side] ?? 0.65;
    return Number(Math.max(0.35, Math.min(0.86, 0.36 + avgRel / 100 * 0.24 + auth * 0.2)).toFixed(2));
  }), baseStakes = stakes?.trophyPossible ? 0.96 : stakes?.tier === "gold" ? 0.88 : stakes?.tier === "red" ? 0.82 : w.kind === "cup" ? 0.8 : 0.5, matchContext = clubIds.map((club2, side) => {
    let ov = s.matchContextOverride?.[club2];
    return ov && typeof ov == "object" ? ov : {
      targetDiff: !!(stakes?.trophyPossible || stakes?.kind === "relegation" && club2 === s.club) ? 1 : 0,
      stakes: baseStakes,
      label: stakes?.badge || ""
    };
  }), seed = hashSeed(`${s.session || 1}:${s.season}:${fixture.id}:${clubIds[0]}v${clubIds[1]}`);
  return normalizeMatchInput({
    mode: "career",
    season: s.season,
    seed,
    fixtureId: fixture.id,
    weekKind: w.kind,
    weekRound: w.round,
    competitionLabel: label(w, s),
    stakesBadge: stakes?.badge || "",
    stakesTitle: stakes?.title || "",
    stakesTrophy: !!stakes?.trophyPossible,
    clubIds,
    clubNames: clubIds.map((id2) => clubName2(s, id2)),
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
    halfSecs: 120
    // 4m 00s fast-paced full match (2m at 2x, 1m at 4x)
  });
}
function penaltyShootout(w, clubIds, random2 = Math.random) {
  let teams = [0, 1].map((s) => {
    let designated = w.duties?.[s]?.penalty;
    return [...w.teams[s]].filter((p) => !p.out).sort((a, b) => {
      if (designated && a.uid === designated) return -1;
      if (designated && b.uid === designated) return 1;
      let aceA = a.aceSkill === "set_piece" ? 3 : a.aceSkill === "poacher" ? 1 : 0, aceB = b.aceSkill === "set_piece" ? 3 : b.aceSkill === "poacher" ? 1 : 0;
      return b.shoot + aceB - (a.shoot + aceA);
    });
  }), gks = [0, 1].map((s) => w.teams[s].find((p) => !p.out && p.i === 0) || w.teams[s][0]), score = [0, 0], kicks = [];
  for (let round = 0; round < 20; round++) {
    for (let side = 0; side < 2; side++) {
      let taker = teams[side][round % teams[side].length] || w.teams[side][0], gk = gks[1 - side], aceBoost = taker?.aceSkill === "set_piece" ? 0.09 : taker?.aceSkill === "poacher" ? 0.03 : 0, gkAce = gk?.aceSkill === "miracle_save" ? -0.045 : 0, prob = Math.min(0.95, Math.max(0.5, 0.75 + 0.022 * ((taker?.shoot || 6) - (gk?.keep || 6)) + aceBoost + gkAce)), scored = random2() < prob;
      if (scored && score[side]++, kicks.push({ round: round + 1, side, name: taker?.name || "\u7403\u5458", num: taker?.num || 9, uid: taker?.uid || null, scored }), round < 5) {
        let rem0 = 5 - (round + 1), rem1 = 5 - round - (side === 1 ? 1 : 0);
        if (score[0] > score[1] + rem1 || score[1] > score[0] + rem0)
          return { score, winner: clubIds[score[0] > score[1] ? 0 : 1], kicks };
      }
    }
    if (round >= 4 && score[0] !== score[1])
      return { score, winner: clubIds[score[0] > score[1] ? 0 : 1], kicks };
  }
  let winSide = random2() < 0.5 ? 0 : 1;
  return score[winSide]++, { score, winner: clubIds[winSide], kicks };
}
function buildHonestTacticalNote(w, hs) {
  let snaps = (w.tacticSnapshots || []).filter((x) => x.side === hs && x.minute < 89);
  if (!snaps.length) return { note: "", tacticalTurnaround: !1 };
  let first2 = snaps[0], last = snaps[snaps.length - 1], movesLabel = [...new Set(snaps.flatMap((s) => s.moves || []))].slice(0, 3).join(" \xB7 ") || "\u6218\u672F\u5FAE\u8C03", myGoals = w.score[hs], oppGoals = w.score[1 - hs], scoreBefore = first2.score[hs] - first2.score[1 - hs], scoreNow = myGoals - oppGoals, myGoalsAfter = myGoals - first2.score[hs], oppGoalsAfter = oppGoals - first2.score[1 - hs], myShotsAfter = Math.max(0, (w.teamStats[hs]?.shots || 0) - (first2.shots?.[hs] || 0)), oppShotsAfter = Math.max(0, (w.teamStats[1 - hs]?.shots || 0) - (first2.shots?.[1 - hs] || 0)), isDefLock = last.order === "defend" || last.order === "counter";
  return myGoalsAfter > oppGoalsAfter && scoreBefore <= 0 && scoreNow >= scoreBefore + 1 ? {
    note: `${first2.minute}\u2032 \u4E34\u573A\u53D8\u62DB\uFF08${movesLabel}\uFF09\u594F\u6548\uFF1A\u8C03\u6574\u540E\u8D77\u811A ${myShotsAfter} \u6B21\u653B\u5165 ${myGoalsAfter} \u7403\uFF0C\u76F4\u63A5\u6539\u5199\u8D70\u52BF\uFF01`,
    tacticalTurnaround: scoreBefore < 0 && scoreNow > 0
  } : isDefLock && scoreBefore > 0 && oppGoalsAfter === 0 ? {
    note: `${first2.minute}\u2032 \u4E34\u573A\u6536\u7D27\uFF08${movesLabel}\uFF09\u594F\u6548\uFF1A\u6B64\u540E\u4EC5\u8BA9\u5BF9\u624B\u8D77\u811A ${oppShotsAfter} \u6B21\uFF0C\u96F6\u5931\u7403\u5B88\u4F4F\u80DC\u679C\u3002`,
    tacticalTurnaround: !1
  } : oppGoalsAfter > myGoalsAfter && scoreNow < scoreBefore ? {
    note: `${first2.minute}\u2032 \u4E34\u573A\u53D8\u62DB\uFF08${movesLabel}\uFF09\u540E\u9632\u7EBF\u627F\u538B\uFF1A\u6B64\u540E\u4E22\u4E86 ${oppGoalsAfter} \u7403\uFF0C\u672A\u80FD\u7A33\u4F4F\u5C40\u9762\u3002`,
    tacticalTurnaround: !1
  } : scoreBefore <= 0 && myGoalsAfter === 0 && myShotsAfter <= 1 ? {
    note: `${first2.minute}\u2032 \u4E34\u573A\u53D8\u62DB\uFF08${movesLabel}\uFF09\u4ECD\u672A\u7834\u5C40\uFF1A\u8C03\u6574\u540E\u4EC5\u83B7 ${myShotsAfter} \u6B21\u5C04\u95E8\uFF0C\u672A\u80FD\u6495\u5F00\u9632\u7EBF\u3002`,
    tacticalTurnaround: !1
  } : myGoalsAfter > 0 ? {
    note: `${first2.minute}\u2032 \u4E34\u573A\u53D8\u62DB\uFF08${movesLabel}\uFF09\u540E\u6253\u51FA ${myShotsAfter} \u811A\u5C04\u95E8\u5E76\u6536\u83B7 ${myGoalsAfter} \u7403\u3002`,
    tacticalTurnaround: !1
  } : {
    note: `${first2.minute}\u2032 \u4E34\u573A\u53D8\u62DB\uFF08${movesLabel}\uFF09\u540E\u521B\u9020 ${myShotsAfter} \u6B21\u5C04\u95E8\uFF0C\u4F46\u672A\u80FD\u6539\u5199\u6BD4\u5206\u3002`,
    tacticalTurnaround: !1
  };
}
function buildCareerResult3D(w, config, random2 = Math.random) {
  if (w.phase !== "end") throw new Error("\u6BD4\u8D5B\u5C1A\u672A\u7ED3\u675F");
  let [homeClub, awayClub] = config.clubIds, clubIds = [homeClub, awayClub], appearances2 = { [homeClub]: {}, [awayClub]: {} }, cards = { [homeClub]: {}, [awayClub]: {} }, energy = { [homeClub]: {}, [awayClub]: {} };
  for (let side = 0; side < 2; side++) {
    let cid = clubIds[side];
    for (let [uid, rec] of w.played[side].entries())
      appearances2[cid][uid] = [rec.goals || 0, rec.assists || 0, rec.num || 1];
    for (let [uid, cardKind] of Object.entries(w.cards[side] || {}))
      cards[cid][uid] = cardKind;
    for (let p of w.teams[side])
      energy[cid][p.uid] = Math.round(Math.max(12, Math.min(100, p.energy * 100)));
    for (let [uid, rec] of Object.entries(w.subbedOut[side] || {}))
      energy[cid][uid] = Math.round(Math.max(12, Math.min(100, rec.energy * 100)));
    for (let b of w.benches[side])
      !b.used && energy[cid][b.uid] == null && (energy[cid][b.uid] = Math.round(config.preEnergyMap[side][b.uid] ?? b.energy * 100));
  }
  let goals = (w.goalRecords || []).map((g) => [
    g.minute,
    clubIds[g.side],
    g.scorerUid,
    g.score[0],
    g.score[1],
    g.ownGoal ? "own" : "goal",
    g.scorerNum
  ]), counts = [0, 1].map((side) => {
    let st = w.teamStats[side];
    return [st.shots, st.carries, st.passes];
  }), metrics = [0, 1].map((side) => {
    let st = w.teamStats[side], team = w.teams[side], tired = 0, cold = 0, hot = 0;
    for (let p of team)
      p.energy * 100 <= 45 && tired++, (p.formTier || 0) <= -1 && cold++, (p.formTier || 0) >= 1 && hot++;
    return [st.onTarget, st.passesOk, tired, cold, hot, w.subsUsed[side] || 0];
  }), rawNotes = [], hs = config.humanSide, myGoals = w.score[hs], oppGoals = w.score[1 - hs], { note: tacNote, tacticalTurnaround } = buildHonestTacticalNote(w, hs);
  if (tacNote && rawNotes.push(tacNote), w.subsUsed[hs] > 0) {
    let subScorer = (w.goalRecords || []).find((g) => g.side === hs && g.scorerUid && w.played[hs].get(g.scorerUid)?.subbedIn), subAssister = !subScorer && (w.goalRecords || []).find((g) => g.side === hs && g.assisterUid && w.played[hs].get(g.assisterUid)?.subbedIn);
    subScorer ? rawNotes.push(`\u795E\u7EA7\u6362\u4EBA\uFF1A\u66FF\u8865\u767B\u573A\u7684 #${subScorer.scorerNum} ${subScorer.scorerName} \u5728\u7B2C ${subScorer.minute}\u2032 \u7834\u95E8\u5EFA\u529F\uFF01`) : subAssister ? rawNotes.push(`\u6362\u4EBA\u89C1\u6548\uFF1A\u66FF\u8865\u767B\u573A\u7684 #${subAssister.assisterNum || ""} ${subAssister.assisterName} \u5728\u7B2C ${subAssister.minute}\u2032 \u9001\u51FA\u5173\u952E\u52A9\u653B\uFF01`) : tacNote || rawNotes.push(`\u4E34\u573A\u8C03\u5EA6\uFF1A\u672C\u573A\u52A8\u7528 ${w.subsUsed[hs]} \u6B21\u6362\u4EBA\u8C03\u6574\u4FDD\u6301\u9635\u5BB9\u51B2\u51FB\u529B\u3002`);
  }
  let motivatedUids = new Set(
    (w.shoutLogs || []).filter((x) => x.side === hs && x.mode === "player" && x.tone === "good" && x.targetUid).map((x) => x.targetUid)
  ), personnelCredited = !1;
  for (let g of w.goalRecords || []) {
    if (g.side !== hs || g.ownGoal) continue;
    let scReason = config.metaByUid?.[g.scorerUid]?.causalReason;
    if (scReason && scReason !== "\u627F\u8BFA\u843D\u7A7A") {
      rawNotes.push(`\u77E5\u4EBA\u5584\u4EFB\uFF1A\u5E26\u7740\u300C${scReason}\u300D\u9996\u53D1\u7684 #${g.scorerNum} ${g.scorerName} \u7B2C ${g.minute}\u2032 \u7834\u95E8\u5EFA\u529F\uFF01`), personnelCredited = !0;
      break;
    }
    if (g.scorerUid && motivatedUids.has(g.scorerUid)) {
      rawNotes.push(`\u70B9\u540D\u594F\u6548\uFF1A\u83B7\u573A\u8FB9\u70B9\u540D\u6FC0\u52B1\u7684 #${g.scorerNum} ${g.scorerName} \u7B2C ${g.minute}\u2032 \u7834\u95E8\u56DE\u62A5\u4FE1\u4EFB\uFF01`), personnelCredited = !0;
      break;
    }
    let asReason = g.assisterUid ? config.metaByUid?.[g.assisterUid]?.causalReason : "";
    if (asReason && asReason !== "\u627F\u8BFA\u843D\u7A7A") {
      rawNotes.push(`\u7528\u4EBA\u6536\u5230\u56DE\u62A5\uFF1A\u5E26\u7740\u300C${asReason}\u300D\u51FA\u6218\u7684 #${g.assisterNum || ""} ${g.assisterName} \u7B2C ${g.minute}\u2032 \u9001\u51FA\u52A9\u653B\uFF01`), personnelCredited = !0;
      break;
    }
  }
  myGoals > oppGoals && w.maxDeficit[hs] >= 1 && rawNotes.push(`\u9006\u98CE\u7FFB\u76D8\uFF1A\u4E00\u5EA6\u843D\u540E ${w.maxDeficit[hs]} \u7403\u4ECD\u7A33\u4F4F\u9635\u811A\u5B8C\u6210\u9006\u8F6C\u3002`);
  let myShouts = (w.shoutLogs || []).filter((x) => x.side === hs);
  if (myShouts.length && !personnelCredited) {
    let goodShouts = myShouts.filter((x) => x.tone === "good"), badShouts = myShouts.filter((x) => x.tone === "bad");
    goodShouts.length && !badShouts.length ? rawNotes.push(`\u573A\u8FB9\u9F13\u821E\u594F\u6548\uFF1A${goodShouts[0].summary}`) : badShouts.length && rawNotes.push(`\u558A\u8BDD\u5F15\u53D1\u6CE2\u52A8\uFF1A${badShouts[0].summary}`);
  }
  let myCapGood = (w.captainLogs || []).find((x) => x.side === hs && x.effective);
  myCapGood && rawNotes.push(`\u961F\u957F\u7A33\u76D8\uFF1A${myCapGood.summary}`);
  let myAceGoal = (w.goalRecords || []).find((g) => g.side === hs && g.aceName);
  if (myAceGoal)
    rawNotes.push(`\u738B\u724C\u7834\u95E8\uFF1A#${myAceGoal.scorerNum} ${myAceGoal.scorerName} \u7B2C ${myAceGoal.minute}\u2032 \u51ED\u501F\u300C${myAceGoal.aceName}\u300D\u5EFA\u529F\uFF01`);
  else {
    let myAce = (w.aceLogs || []).find((x) => x.side === hs);
    if (myAce) {
      let cnt = (w.aceLogs || []).filter((x) => x.side === hs).length;
      rawNotes.push(`\u738B\u724C\u7EDD\u6D3B\uFF1A#${myAce.num} ${myAce.name} \u89E6\u53D1\u300C${myAce.aceName}\u300D${cnt > 1 ? `\uFF08\u5168\u961F\u5171 ${cnt} \u6B21\u9AD8\u5149\u7EDD\u6D3B\uFF09` : ""}\u3002`);
    }
  }
  let coachNotes = rawNotes.filter(Boolean).map((s) => String(s).replace(/[<>]/g, "").slice(0, 165)).slice(0, 4), subScorers = [...new Set(
    (w.goalRecords || []).filter((g) => !g.ownGoal && g.scorerUid && w.played[g.side]?.get(g.scorerUid)?.subbedIn).map((g) => g.scorerUid)
  )], isTurnaround = myGoals > oppGoals && (w.maxDeficit[hs] >= 2 || tacticalTurnaround && w.maxDeficit[hs] >= 1), result = {
    report: {
      is3d: 1,
      goals,
      counts,
      metrics,
      ...coachNotes.length ? { coachNotes } : {},
      ...isTurnaround ? { turnaround: 1 } : {},
      ...subScorers.length ? { subScorers } : {}
    },
    appearances: appearances2,
    home: w.score[0],
    away: w.score[1],
    homeDeficit: w.maxDeficit[0] || 0,
    awayDeficit: w.maxDeficit[1] || 0,
    cards,
    energy
  };
  if (config.weekKind === "cup" && result.home === result.away) {
    let pen = penaltyShootout(w, clubIds, random2);
    result.penaltyWinner = pen.winner, result.penalties = pen.score, result.penaltyKicks = pen.kicks;
  }
  return result;
}

// src/game/competition/career-host.js
function createCareerHost() {
  return {
    name: "career-host-v1",
    loadMatch(searchParams) {
      let q = searchParams instanceof URLSearchParams ? searchParams : new URLSearchParams(searchParams || "");
      if (q.has("sandbox") || q.has("demo") || q.has("preset"))
        return { mode: "sandbox" };
      if (!(q.has("slot") || q.has("token") || q.has("fixture")))
        return { mode: "sandbox" };
      let slot = Number(q.get("slot")), token = q.get("token"), fixtureId = q.get("fixture"), backUrl = [1, 2, 3].includes(slot) ? "./career.html?return=" + slot : "./career.html";
      if (![1, 2, 3].includes(slot) || !token || !fixtureId)
        return { mode: "career", ok: !1, redirectUrl: "./career.html" };
      let s = read(slot), wk = s && currentWeek(s), fx = wk?.games.find((x) => x.id === fixtureId && !x.result && x.away !== null);
      if (!fx || s.matchToken !== token || ![fx.home, fx.away].includes(s.club) || Number(q.get("season")) !== s.season)
        return { mode: "career", ok: !1, redirectUrl: backUrl };
      try {
        warm(s, wk, token);
      } catch {
      }
      let cfg = prepareCareerMatch3D(s, wk, fx), hs = cfg.humanSide;
      return {
        mode: "career",
        ok: !0,
        matchInput: cfg,
        backUrl,
        async persistResult(matchOutput, worldRef) {
          let check = validateMatchOutput(matchOutput);
          check.ok || console.warn("MatchOutput contract warning:", check.errors);
          let result = buildCareerResult3D(worldRef, cfg), saved = await change((live) => {
            if (!live || live.matchToken !== token || live.session !== s.session || live.season !== s.season || live.club !== s.club || currentWeek(live)?.games.find((x) => x.id === fx.id)?.result !== null) return;
            let key2 = wk.kind + "-" + wk.round, base = live.matchday?.key === key2 ? live.matchday : { key: key2, ...structuredClone(live.plan) };
            return live.matchday = {
              ...base,
              formation: matchOutput.finalShapes?.[hs] ?? worldRef.shapes[hs],
              order: matchOutput.finalOrders?.[hs] ?? worldRef.orders[hs],
              lane: matchOutput.finalLanes?.[hs] ?? worldRef.lanes[hs]
            }, recordResult(live, fx.id, result) ? (live.warmToken = token, delete live.matchToken, live) : null;
          }, slot, null, !0);
          return { result, saved };
        }
      };
    }
  };
}
typeof window < "u" && (window[OFF_PITCH_HOST_GLOBAL] = createCareerHost());
export {
  createCareerHost
};
