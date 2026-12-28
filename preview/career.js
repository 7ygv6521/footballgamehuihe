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
  attributes: attributes2,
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
    attributes: Object.freeze([...attributes2]),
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
].flatMap((team2, i) => team2.map((m, j) => ["club-" + (i + 2) + "-" + (j + 1), m]))), surnames = "\u9648\u6797\u5434\u8BB8\u53F6\u5468\u5510\u5F90\u9646\u59DA\u6C88\u8521\u65B9\u8D75\u6881\u90D1", given = ["\u5609\u5B81", "\u666F\u884C", "\u4E00\u5E06", "\u8FDC\u822A", "\u660E\u5DDD", "\u601D\u9F50", "\u7ACB\u8A00", "\u77E5\u8FDC", "\u4E91\u821F", "\u5929\u6717", "\u6E05\u626C", "\u661F\u91CE", "\u5955\u8FB0", "\u4EA6\u98DE", "\u677E\u6D9B", "\u5357\u5C71"];
function clubPlayer(club2, num) {
  let src = PLAYER_ENTITIES[(club2 + Math.floor(club2 / 2) * (num % 2)) % 2][num - 1];
  if (club2 < 2) return src;
  let attributes2 = src.attributes.map((v, i) => Math.min(10, Math.max(1, v + (club2 * 7 + num * 3 + i * 5 + Math.floor(i * num / 3)) % 3 - 1))), entityId = "club-" + club2 + "-" + num;
  attributes2[9] = mentalById.get(entityId) ?? attributes2[9];
  let summary = src.archetypeLabel + "\uFF0C\u7CBE\u795E" + attributes2[9] + "\u3002";
  return { ...src, entityId, summary, name: surnames[(num - 1 + club2) % 16] + given[(num - 1 + club2 * 3) % 16], attributes: attributes2 };
}

// src/game/data/player-data.js
var data = {
  version: "v553-entities-1",
  entities: PLAYER_ENTITIES,
  initialFormation: [[0, 4], [2, 1], [2, 3], [2, 5], [2, 7], [5, 4], [6, 2], [6, 6], [9, 1], [10, 4], [9, 7]],
  initialRoles: ["\u95E8\u5C06", "\u5DE6\u540E\u536B", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u53F3\u540E\u536B", "\u540E\u8170", "\u5DE6\u4E2D\u573A", "\u53F3\u4E2D\u573A", "\u5DE6\u8FB9\u950B", "\u4E2D\u950B", "\u53F3\u8FB9\u950B"],
  // Fictional names identify people independently of their shirt number and assigned role.
  names: PLAYER_ENTITIES.map((team2) => team2.map((e) => e.name)),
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
  for (let [field, width, min, max] of [["attributes", 12, 1, 10], ["legacySkillProfiles", 6, 1, 100], ["legacyBenchProfiles", 6, 1, 100]]) (!Array.isArray(d[field]) || !d[field].length || d[field].some((row2) => !Array.isArray(row2) || row2.length !== width || row2.some((v) => !rating4(v, min, max)))) && errors.push(field + ": \u80FD\u529B\u6A21\u677F\u7684\u957F\u5EA6\u6216\u8BC4\u5206\u65E0\u6548");
  for (let field of ["tendencies", "benchTendencies"]) (!Array.isArray(d[field]) || d[field].some((t) => !["balanced", "pass", "shoot", "dribble"].includes(t?.habit) || !["attack", "protect", "spread"].includes(t?.leading) || !Number.isFinite(t?.coachability) || t.coachability < 0 || t.coachability > 1)) && errors.push(field + ": \u504F\u597D\u6216\u670D\u4ECE\u6BD4\u4F8B\u65E0\u6548");
  let formation = (cells, roles) => Array.isArray(cells) && Array.isArray(roles) && cells.length === 11 && roles.length === 11 && roles.every((x) => typeof x == "string" && x.length > 0) && cells.every((c) => Array.isArray(c) && c.length === 2 && rating4(c[0], 0, 14) && rating4(c[1], 0, 8)) && new Set(cells.map((c) => c.join(","))).size === 11;
  return formation(d.initialFormation, d.initialRoles) || errors.push("\u521D\u59CB\u9635\u5BB9\u987B\u4E3A11\u4E2A\u5408\u6CD5\u4E14\u4E0D\u91CD\u53E0\u7684\u683C\u5B50"), (!Array.isArray(d.formations) || d.formations.length !== 10 || d.formations.some((f) => {
    if (typeof f.name != "string" || !formation(f.cells, f.roles)) return !0;
    let counts = f.name.split("-").map(Number), actual = [0, 0, 0];
    for (let role of f.roles.slice(1)) actual[role.includes("\u950B") ? 2 : /后卫|中卫/.test(role) ? 0 : 1]++;
    return counts.length < 3 || counts.length > 4 || counts[0] !== actual[0] || counts.slice(1, -1).reduce((a, b) => a + b, 0) !== actual[1] || counts.at(-1) !== actual[2];
  })) && errors.push("\u9635\u578B\u9884\u8BBE\u65E0\u6548\uFF1A\u524D\u4E2D\u540E\u573A\u4EBA\u6570\u5FC5\u987B\u4E0E\u9635\u578B\u540D\u79F0\u4E00\u81F4"), (d.tendencies?.length !== 11 || d.benchTendencies?.length !== 5 || d.benchRoles?.length !== 5 || d.legacyBenchProfiles?.length !== 5 || d.attributes?.length !== 16) && errors.push("\u9996\u53D1\u4E0E\u66FF\u8865\u6570\u636E\u957F\u5EA6\u4E0D\u4E00\u81F4"), (!Array.isArray(d.names) || d.names.length !== 2 || d.names.some((team2) => !Array.isArray(team2) || team2.length !== 16 || team2.some((name) => typeof name != "string" || !name.trim()))) && errors.push("\u4E24\u961F\u7403\u5458\u59D3\u540D\u5FC5\u987B\u5404\u670916\u4E2A"), { valid: errors.length === 0, errors };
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
  }
]);
function personaPlayerData(personaClub, strengthClub, num, mode = "tiered", rng2 = null, reserve = !1) {
  let tmpl = reserve ? [2, 4][num - 17] : num, src = clubPlayer(personaClub, tmpl);
  if (mode === "classic") {
    let attributes3 = src.attributes.map((x, i) => i === 9 ? x : Math.max(1, Math.min(10, x - (reserve ? 1 : 0))));
    return {
      src,
      tmpl,
      attributes: attributes3,
      primaryPos: src.primaryPos,
      secondaryPos: src.secondaryPos,
      age: reserve ? 18 + (num + personaClub) % 4 : src.age,
      preferences: { ...src.preferences },
      wageK: reserve ? Math.round(src.wageK * 0.4) : src.wageK
    };
  }
  let rolePersona = CLUB_PERSONAS[personaClub] || CLUB_PERSONAS[0], powerPersona = CLUB_PERSONAS[strengthClub] || rolePersona, clamp10 = (v) => Math.max(1, Math.min(10, Math.round(v))), isGk = num === 1 || num === 16, roleOvr = reserve ? null : rolePersona.roleOverrides[num], primaryPos = roleOvr?.primaryPos || src.primaryPos, secondaryPos = roleOvr?.secondaryPos || src.secondaryPos, isDef = !isGk && /卫/.test(primaryPos), isAtt = !isGk && /锋|攻击中场/.test(primaryPos), bias = powerPersona.attrBias || [], starHit = !reserve && num === rolePersona.starSlot, benchHit = !reserve && num >= 12 && num <= 15, noise = (i) => rng2 && (personaClub * 7 + num * 3 + i * 5) % 3 === 0 ? rng2() < 0.5 ? 0 : rng2() < 0.5 ? 1 : -1 : 0, attributes2 = src.attributes.map((base, i) => {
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
  starHit && powerPersona.tierKey === "underdog" && !isGk && (attributes2[0] = clamp10(Math.max(attributes2[0], 8)), attributes2[6] = clamp10(Math.max(attributes2[6], 8)));
  let preferences2 = { ...src.preferences }, po = rolePersona.prefOverrides || {};
  for (let group5 of [po.all, isDef ? po.def : null, isAtt ? po.att : null])
    if (group5)
      for (let [k, dv] of Object.entries(group5))
        preferences2[k] = Math.max(-2, Math.min(2, (preferences2[k] ?? 0) + dv));
  let rawAge = reserve ? 18 + (num + personaClub) % 4 : src.age + (rolePersona.ageShift || 0), years4 = Math.max(18, Math.min(34, rawAge)), ratingKeys = isGk ? [11, 11, 11, 11, 11, 4, 3, 8] : /卫/.test(primaryPos) ? [7, 8, 0, 7, 10, 3, 2, 4] : /锋/.test(primaryPos) ? [6, 1, 5, 4, 0, 6, 10, 2] : [3, 4, 0, 5, 7, 3, 2, 1], fairBase = 49 + (Math.round(ratingKeys.reduce((sum, k) => sum + attributes2[k], 0) * 10 / 8) - 53) * 2.1 - Math.max(0, years4 - 29) * 2, wageK = reserve ? Math.max(25, Math.round(fairBase * 0.42)) : Math.max(28, Math.min(155, Math.round(fairBase + (starHit ? 10 : 0) + (powerPersona.tierKey === "giant" ? 5 : 0))));
  return { src, tmpl, attributes: attributes2, primaryPos, secondaryPos, age: years4, preferences: preferences2, wageK };
}
function selectXIForFormation(world, club2, formationIndex, { banned = null, energyOf = null, respectFatigue = !1 } = {}) {
  let t = world.clubs[club2], people = world.people, preset = PLAYER_DATA.formations[formationIndex] || PLAYER_DATA.formations[0], pool = t.shirts.filter((uid) => !banned || !banned(uid)), scorePlayer = (uid, role) => {
    let p = people[uid];
    if (!p) return -999;
    let f = fit(p, role), a = p.attributes, ovr = isKeeper(p) ? a[11] * 10 : a.slice(0, 9).reduce((s2, x) => s2 + x, 0) + a[10], en = energyOf ? energyOf(uid) : 100, fatiguePen = respectFatigue && en < 80 ? (80 - en) * 0.9 : 0;
    return f * 18 + ovr * 0.85 + en * 0.18 - fatiguePen;
  }, picked = [], used = /* @__PURE__ */ new Set();
  for (let slot2 = 0; slot2 < 11; slot2++) {
    let wantGk = slot2 === 0, role = preset.roles[slot2], candidates = pool.filter((uid) => !used.has(uid) && isKeeper(people[uid]) === wantGk);
    candidates.sort((a, b) => scorePlayer(b, role) - scorePlayer(a, role));
    let best = candidates[0] || pool.find((uid) => !used.has(uid));
    best && (picked.push(best), used.add(best));
  }
  return picked;
}
function clubDisplayMeta(world, club2) {
  let meta = world.clubs[club2]?.persona || CLUB_PERSONAS[club2] || CLUB_PERSONAS[0], formationName = PLAYER_DATA.formations[meta.formation]?.name || "4-3-3";
  return { ...meta, formationName };
}
function squadTop11Avg(sOrWorld, club2) {
  let w = sOrWorld.world || sOrWorld, t = w.clubs[club2], people = w.people, keyFn = (p) => {
    let ks = isKeeper(p) ? [11, 11, 11, 11, 11, 4, 3, 8] : /卫/.test(p.primaryPos) ? [7, 8, 0, 7, 10, 3, 2, 4] : /锋/.test(p.primaryPos) ? [6, 1, 5, 4, 0, 6, 10, 2] : [3, 4, 0, 5, 7, 3, 2, 1];
    return Math.round(ks.reduce((sum, i) => sum + p.attributes[i], 0) * 10 / 8);
  }, gks = t.shirts.filter((id2) => isKeeper(people[id2])).map((id2) => keyFn(people[id2])).sort((a, b) => b - a), out = t.shirts.filter((id2) => !isKeeper(people[id2])).map((id2) => keyFn(people[id2])).sort((a, b) => b - a), vals = [gks[0] || 0, ...out.slice(0, 10)];
  return Number((vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1));
}

// src/game/coach/policy.js
var levels = ["\u521D\u7EA7", "\u4E2D\u7EA7", "\u9AD8\u7EA7"], styles = ["\u5747\u8861", "\u8FDB\u653B", "\u4FDD\u5B88", "\u63A7\u7403", "\u53CD\u51FB", "\u6FC0\u8FDB"], preferences = ["possession", "wing", "defend", "possession", "counter", "attack"];
var clubs = [[2, 3, 3], [1, 4, 1], [1, 1, 7], [0, 2, 9], [1, 0, 4], [2, 5, 6], [0, 1, 8], [1, 2, 5], [1, 3, 0], [1, 4, 1]], styleFormations = [[4, 1, 0], [7, 8, 0], [5, 9, 4], [3, 0, 2], [1, 2, 5], [6, 7, 3]];
function formationForStyle(style, variant = 0) {
  let list3 = styleFormations[style] || styleFormations[0];
  return list3[Math.abs(Math.floor(variant || 0)) % list3.length];
}
function profile(club2) {
  let [level, style, preferredFormation] = clubs[club2] || [2, 0, 0];
  return { level, style, preferredFormation };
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
var surnames2 = "\u9676\u9B4F\u79E6\u6F58\u5510\u9AD8\u718A\u66F9\u8BB8\u59DC", given2 = ["\u68EE", "\u6D69\u6668", "\u6CFD", "\u6E05\u6E90", "\u5B50\u8C26", "\u5F66\u9716", "\u665F"];
function shirtOf2(s2, club2, uid) {
  let t = s2.world.clubs[club2];
  if (t?.numbers && Number.isInteger(t.numbers[uid])) return t.numbers[uid];
  let cover = s2.cover?.find((x) => x.c === club2 && x.uid === uid);
  if (cover) return cover.num;
  let i = t?.shirts?.indexOf(uid);
  return i >= 0 ? i + 1 : null;
}
function uidByShirt(s2, club2, num) {
  let n = Number(num), t = s2.world.clubs[club2];
  if (!t || !Number.isInteger(n)) return null;
  if (t.numbers) {
    let found = t.shirts.find((uid) => t.numbers[uid] === n);
    if (found) return found;
  } else if (n >= 1 && n <= t.shirts.length) return t.shirts[n - 1];
  let cover = s2.cover?.find((x) => x.c === club2 && x.num === n);
  return cover ? cover.uid : null;
}
function freeShirtNumber(s2, club2, preferred = null, extraUsed = []) {
  let t = s2.world.clubs[club2], used = /* @__PURE__ */ new Set([...Object.values(t?.numbers || {}), ...(s2.cover || []).filter((x) => x.c === club2).map((x) => x.num), ...extraUsed]);
  if (Number.isInteger(preferred) && preferred >= 1 && preferred <= 99 && !used.has(preferred)) return preferred;
  for (let n = 1; n <= 99; n++) if (!used.has(n)) return n;
  return 99;
}
function setShirtNumber(s2, club2, uid, newNum) {
  let t = s2.world.clubs[club2], n = Number(newNum);
  if (!t || !t.shirts.includes(uid) || !Number.isInteger(n) || n < 1 || n > 99 || s2.cover?.some((x) => x.c === club2 && x.num === n)) return !1;
  let oldNum = t.numbers[uid];
  if (oldNum === n) return !0;
  let other = t.shirts.find((id2) => id2 !== uid && t.numbers[id2] === n);
  return other && (t.numbers[other] = oldNum), t.numbers[uid] = n, !0;
}
var personId = (s2, club2, numOrUid) => typeof numOrUid == "string" && s2.world.people[numOrUid] ? numOrUid : uidByShirt(s2, club2, numOrUid);
var age = (person, season) => 2025 + season - Number(person.born.slice(0, 4));
function strength(s2, club2) {
  let slots2 = s2.world.clubs[club2].shirts, rank = (goalie) => slots2.flatMap((id2) => {
    let p = s2.world.people[id2];
    if (isKeeper(p) !== goalie) return [];
    let a = p.attributes;
    return [goalie ? a[11] * 10 : a.slice(0, 9).reduce((v, x) => v + x, 0) + a[10]];
  }).sort((a, b) => b - a);
  return (rank(!0)[0] || 0) + rank(!1).slice(0, 10).reduce((a, b) => a + b, 0);
}
function buildWorld(names, club2, { coach = "\u6797\u6559\u7EC3", seed = 12345, mode = "tiered", worldId = id() } = {}) {
  let rng2 = seeded(seed), people = {}, contracts = {}, clubs2 = [], random2 = mode === "random", classic = mode === "classic", strengthOrder = Array.from({ length: names.length }, (_, i) => i);
  if (random2) for (let i = strengthOrder.length - 1; i; i--) {
    let j = Math.floor(rng2() * (i + 1));
    [strengthOrder[i], strengthOrder[j]] = [strengthOrder[j], strengthOrder[i]];
  }
  for (let c = 0; c < names.length; c++) {
    let boss = "coach-" + c, shirts = [], numbers = {}, persona = CLUB_PERSONAS[c] || CLUB_PERSONAS[0], strengthClub = strengthOrder[c], powerMeta = CLUB_PERSONAS[strengthClub] || persona;
    people[boss] = { id: boss, job: "coach", name: c === club2 ? coach.trim().slice(0, 18) || "\u6797\u6559\u7EC3" : ["\u987E\u950B", "\u848B\u6850", "\u9646\u5B81", "\u6C88\u6BC5", "\u90B1\u96E8", "\u5E84\u94ED", "\u5B8B\u51E1", "\u90ED\u777F", "\u6C6A\u6D69", "\u65B9\u54F2"][c], born: 1980 - c + "-01-01", nationality: "\u4E2D\u56FD", profile: profile(c), human: c === club2 }, contracts[boss] = { club: c, wageK: 0, job: "coach" };
    let heatBase = classic ? [82, 76, 70, 66, 64, 60, 56, 54, 72, 52][c] ?? 60 : [86, 72, 84, 58, 69, 66, 55, 57, 73, 46][strengthClub] ?? 60, teamPersona = classic ? { tierKey: "classic", tierLabel: "\u5747\u8861\u7ECF\u5178", formation: 0, defaultOrder: "attack", defaultLane: "balanced", strengthText: "\u6CBF\u7528\u539F\u7248\u5747\u8861 16 \u4EBA\u540D\u5355\u6A21\u677F", weaknessText: "\u5404\u961F\u6574\u4F53\u5B9E\u529B\u63A5\u8FD1" } : { tierKey: powerMeta.tierKey, tierLabel: powerMeta.tierLabel, formation: persona.formation, defaultOrder: persona.defaultOrder, defaultLane: persona.defaultLane, strengthText: persona.strengthText, weaknessText: persona.weaknessText }, team2 = { id: c, name: names[c], boss, shirts, numbers, youth: [], balance: 3e4, ledger: [], staff: [], target: 5, operations: "normal", fanHeat: heatBase, boardFactor: 100, pool: 3e4, wageBill: 18e3, persona: teamPersona };
    clubs2.push(team2);
    for (let n = 1; n <= 18; n++) {
      let reserve = n > 16, pd = personaPlayerData(c, strengthClub, n, mode, rng2, reserve), src = pd.src, { side, num, wageK: _legacyWage, age: _legacyAge, ...raw } = src, uid = reserve ? "reserve-" + c + "-" + n : src.entityId, birth = 2026 - pd.age;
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
        name: reserve ? surnames2[c] + given2[n - 17] : src.name
      }, contracts[uid] = { club: c, wageK: pd.wageK, job: "player" }, shirts.push(uid), numbers[uid] = n;
    }
  }
  return { id: worldId, mode, seed, people, contracts, clubs: clubs2, managerId: clubs2[club2].boss };
}
function validateWorld(s2) {
  let { clubs: clubs2, people, contracts, managerId } = s2.world, known = /* @__PURE__ */ new Set();
  if (clubs2.length !== 10 || clubs2[s2.club]?.boss !== managerId || !people[managerId]?.human) throw Error("\u6267\u6559\u5173\u7CFB\u65E0\u6548");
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
  dark: ["\u5E26\u9886\u5F31\u961F\u593A\u51A0", 10],
  unbeaten: ["\u4E0D\u8D25\u593A\u51A0", 10],
  turnaround: ["\u53F2\u8BD7\u7EA7\u9006\u8F6C", 5],
  recovery: ["\u8D70\u51FA\u5371\u673A", 5],
  dressingRoom: ["\u5316\u89E3\u66F4\u8863\u5BA4\u5371\u673A", 3],
  worldClass: ["\u57F9\u517B\u51FA\u4E16\u754C\u7EA7\u7403\u5458", 5],
  best: ["\u5E74\u5EA6\u6700\u4F73\u6559\u7EC3", 5],
  loyalty: ["\u575A\u5B88\u4E00\u57CE", 4]
}, fmt = (n) => (n / 10).toFixed(1);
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
function remember(s2, id2, detail = "", fixture = "") {
  if (!Object.hasOwn(events, id2)) throw Error("\u672A\u77E5\u7684\u6559\u7EC3\u4E8B\u4EF6");
  let { manager: c, season } = s2;
  if (c.journal.some((e) => e.season === season && e.id === id2 && e.fixture === fixture)) return !1;
  let first2 = !c.awards.some((a) => a.id === id2);
  if (c.journal.push({ season, id: id2, detail, fixture, first: first2 }), first2) {
    let amount = events[id2][1];
    c.prestige += amount, c.awards.push({ season, id: id2, amount, choice: "prestige" }), s2.world?.people?.[s2.world.managerId] && (s2.world.people[s2.world.managerId].fame = c.prestige);
  }
  return !0;
}
var powerRank = (s2, club2) => 1 + s2.strength.filter((x) => x > s2.strength[club2]).length;
function coachOfYear(s2, rows) {
  return rows.slice(0, 3).map((r, i) => ({ club: r.club, gain: powerRank(s2, r.club) - i - 1 })).reduce((best, r) => r.gain > best.gain ? r : best).club;
}

// src/game/competition/progression.js
var COHESION_INIT = 58, MAX_SHORTLIST = 12, TECH_KEYS = [[11, 4, 3, 9], [7, 10, 3, 4, 9], [3, 4, 5, 7, 9], [6, 4, 10, 5, 9]], PHYS_POOL = [0, 2, 1, 8];
function computeLifecycle(p) {
  if (!p) return { growthEnd: 22, declineStart: 30, retireAt: 35, gRand: 0, dRand: 0, explosive: 5, tech: 5, durability: 5 };
  let posGroup = group2(p), posName = p.primaryPos || "", isWing = /边|翼/.test(posName), isCbDm = /中卫|后腰/.test(posName), a = p.attributes || [], pace = a[0] || 5, carry = a[1] || 5, stam = a[2] || 5, pass = a[3] || 5, ctrl = a[4] || 5, drib = a[5] || 5, shot = a[6] || 5, tack = a[7] || 5, phys = a[8] || 5, mental = a[9] || 5, head2 = a[10] || 5, gk = a[11] || 5, obey = clamp(Number(p.preferences?.xObey) || 0, -2, 2), explosive = (pace + drib + carry) / 3, tech = posGroup === 0 ? gk * 0.7 + pass * 0.3 : posGroup === 1 ? (tack + pass + ctrl + head2) / 4 : posGroup === 3 ? (shot + ctrl + pass + head2) / 4 : (pass + ctrl + shot + tack) / 4, durability = (stam + phys) / 2, lcSeed = Number.isInteger(p.lcSeed) ? p.lcSeed : hash("lc/" + (p.id || "")) % 1e3, uG = hash("lcg/" + lcSeed + "/" + (p.id || "")) % 1e3 / 1e3, gRand = uG < 0.12 ? -1 : uG >= 0.94 ? 2 : uG >= 0.85 ? 1 : 0, uD = hash("lcd/" + lcSeed + "/" + (p.id || "")) % 1e3 / 1e3, dRand = uD < 0.13 ? -2 : uD < 0.32 ? -1 : uD >= 0.88 ? 2 : uD >= 0.69 ? 1 : 0, uR = hash("lcr/" + lcSeed + "/" + (p.id || "")) % 1e3 / 1e3, rRand = uR < 0.25 ? -1 : uR >= 0.75 ? 1 : 0, baseG = posGroup === 0 ? 25 : isCbDm ? 24 : posGroup === 3 || isWing ? 22 : 23, attrG = clamp((explosive - tech >= 1.3 ? -1 : 0) + (tech >= 7.2 && tech - explosive >= 0.6 || mental >= 8 ? 1 : 0) + (obey >= 1 && mental >= 7 ? 1 : 0), -1, 2), growthEnd = clamp(baseG + attrG + gRand + (p.lc?.gBonus || 0), posGroup === 0 ? 23 : 20, posGroup === 0 ? 28 : 26), baseD = posGroup === 0 ? 33 : isCbDm ? 31 : posGroup === 3 || isWing ? 29 : 30, durD = durability >= 8.5 ? 2 : durability >= 7.5 ? 1 : durability <= 5 ? -2 : durability <= 5.8 ? -1 : 0, mindD = mental >= 8 && obey >= 1 ? 2 : mental >= 7 && obey >= 1 || mental >= 9 ? 1 : mental <= 5 && obey <= -1 ? -2 : mental <= 4 || obey <= -2 ? -1 : 0, speedPen = posGroup !== 0 && pace - (pass + ctrl) / 2 >= 2 ? -1 : 0, attrD = clamp(durD + mindD + speedPen, -3, 3), declineStart = clamp(baseD + attrD + dRand + (p.lc?.dBonus || 0), posGroup === 0 ? 31 : 27, posGroup === 0 ? 37 : 34), healthTweak = stam >= 8 && mental >= 8 ? 1 : stam <= 4 && mental <= 5 ? -1 : 0, minRetire = Math.min(posGroup === 0 ? 40 : 38, declineStart + 2), retireAt = Math.max(minRetire, clamp(declineStart + 5 + rRand + healthTweak + (p.lc?.rBonus || 0), posGroup === 0 ? 34 : 31, posGroup === 0 ? 40 : 38));
  return { growthEnd, declineStart, retireAt, gRand, dRand, explosive, tech, durability };
}
var isInGrowthPhase = (s2, p) => !!(p && years(s2, p) <= computeLifecycle(p).growthEnd), maxSeasonBreaks = (s2, p, c) => isInGrowthPhase(s2, p) || c === s2.club && s2.focusTraining?.[p.id] ? 2 : 1, seasonBreaksUsed = (s2, p) => p?.breakYear === s2.season ? p.breakCount || 1 : 0, playerXp = (p) => clamp(Number.isInteger(p?.xp) ? p.xp : 0, 0, 99);
function agedResistChance(age3, declineStart, docLevel = 3) {
  let over = Math.max(2, Math.round(age3 - declineStart)), base = over === 2 ? 0.34 : over === 3 ? 0.18 : 0.07, docBonus = clamp((docLevel - 4) * 0.015, 0, 0.08), cap = over === 2 ? 0.42 : over === 3 ? 0.25 : 0.12;
  return clamp(base + docBonus, 0.05, cap);
}
function applyDeterministicBreakthrough(s2, p, c, why) {
  if (!p || !why) return { ok: !1 };
  let maxB = maxSeasonBreaks(s2, p, c), usedB = seasonBreaksUsed(s2, p);
  if (usedB >= maxB) return { ok: !1 };
  let rng2 = random(s2, "xpbreak/" + p.id + "/" + s2.season + "/" + (usedB + 1)), detail, item = signature(p);
  if (p.special == null && item != null && rng2() < 0.28)
    p.special = item, detail = "\u9886\u609F\u300C" + talentNames[item] + "\u300D";
  else {
    let g = group2(p), lc = computeLifecycle(p), isPostGrowth = years(s2, p) > lc.growthEnd, canUp = (i) => p.attributes[i] < (p.special === i ? 9 : 10), techOpts = isPostGrowth ? TECH_KEYS[g].filter(canUp) : [], options = techOpts.length ? techOpts : keys[g].filter(canUp);
    if (options.length) {
      let i = options[Math.floor(rng2() * options.length)];
      p.attributes[i]++, detail = skills[i] + "\u63D0\u5347\u5230 " + p.attributes[i];
    } else if (p.special == null && item != null)
      p.special = item, detail = "\u9886\u609F\u300C" + talentNames[item] + "\u300D";
    else
      return { ok: !1 };
  }
  return p.breakYear = s2.season, p.breakCount = usedB + 1, memory(s2, p.id, why + "\uFF0C" + detail), eventLog(s2, c, "\u7A81\u7834", p.id, why + "\uFF0C" + detail), c === s2.club && note(s2, "break-" + s2.season + "-" + p.id + "-" + p.breakCount, p.name + " \xB7 " + detail, why + "\uFF08\u5B9E\u6218\u6210\u957F\u6EE1 100% \u7A81\u7834\uFF09\u3002" + (p.special != null ? "\u62DB\u724C\u6280\u80FD\u5728\u4E0A\u573A\u65F6\u751F\u6548\u3002" : ""), null, { uid: p.id }), { ok: !0, detail };
}
function grantEventXp(s2, p, c, deltaXp, why) {
  if (!p || p.job !== "player" || !(deltaXp > 0)) return { ok: !1, gained: 0, broke: !1, detail: "" };
  let maxB = maxSeasonBreaks(s2, p, c);
  if (seasonBreaksUsed(s2, p) >= maxB) return { ok: !0, gained: 0, xp: playerXp(p), broke: !1, detail: "", capped: !0 };
  let xpBefore = playerXp(p), total = xpBefore + Math.round(deltaXp), broke = !1, detail = "";
  if (total >= 100) {
    let res = applyDeterministicBreakthrough(s2, p, c, why);
    if (res.ok) {
      if (broke = !0, detail = res.detail, p.xp = seasonBreaksUsed(s2, p) >= maxB ? 0 : clamp(total - 100, 0, 95), c === s2.club && s2.world.clubs[c]?.shirts?.includes(p.id)) {
        s2.growthAlerts ??= [];
        let alertId = "ga-" + s2.season + "-ev-" + s2.day + "-" + p.id + "-" + p.breakCount;
        s2.growthAlerts.some((a) => a.id === alertId) || (s2.growthAlerts.push({
          id: alertId,
          day: s2.day,
          uid: p.id,
          name: p.name,
          num: shirtOf2(s2, c, p.id) || 0,
          pos: p.primaryPos,
          rating: rating(p),
          detail,
          breaksUsed: seasonBreaksUsed(s2, p),
          breaksMax: maxB
        }), s2.growthAlerts.length > 6 && (s2.growthAlerts = s2.growthAlerts.slice(-6))), rating(p) >= 90 && remember(s2, "worldClass", "\u5728\u4EFB\u5185\u7A81\u7834\u81F3\u4F4D\u7F6E\u8BC4\u5206 90 \u5206");
      }
    } else
      p.xp = 99;
  } else
    p.xp = clamp(total, 0, 99);
  return { ok: !0, gained: broke ? 100 - xpBefore + p.xp : p.xp - xpBefore, xp: playerXp(p), broke, detail, capped: !1 };
}
function calcMatchXpGain(s2, p, c, { goals = 0, assists = 0, cleanSheet = !1 } = {}) {
  if (!p || p.job !== "player") return 0;
  let a = years(s2, p), lc = computeLifecycle(p), obey = clamp(Number(p.preferences?.xObey) || 0, -2, 2), mental = p.attributes?.[9] ?? 5, focused = c === s2.club && !!s2.focusTraining?.[p.id], gain = 0;
  a <= lc.growthEnd ? gain = (a <= lc.growthEnd - 2 ? 5 : 3) + (mental >= 7 && obey >= 1 ? 1 : 0) : a < lc.declineStart ? gain = a <= lc.growthEnd + 2 ? 2 : 1 : gain = 0, focused && (gain += 7);
  let t = club(s2, c), trainer = t?.staff?.[2], asst = t?.staff?.[0], eff = (trainer?.level || 1) + (trainer?.trait === "academy" && a <= lc.growthEnd ? 2 : 0);
  (a < lc.declineStart || focused) && (eff >= 7 ? gain += 2 : eff >= 4 && (gain += 1)), (trainer?.trait === "oldguard" || asst?.trait === "oldguard") && a >= lc.declineStart - 2 && (goals > 0 || assists > 0 || cleanSheet) && (gain += 1);
  let isVet = a >= lc.declineStart;
  return goals > 0 && (gain += Math.min(10, goals * (isVet ? 2 : 5))), assists > 0 && (gain += Math.min(6, assists * (isVet ? 1 : 3))), cleanSheet && group2(p) <= 1 && (a < lc.declineStart || focused) && (gain += a <= lc.growthEnd ? 3 : 1), Math.max(0, Math.round(gain));
}
function weightedPickAttr(pool, p, rng2) {
  let weights = pool.map((k) => Math.max(1, (p.attributes[k] || 1) + (k === 0 || k === 2 ? 2 : 0))), total = weights.reduce((a, b) => a + b, 0), r = rng2() * total;
  for (let i = 0; i < pool.length; i++)
    if (r -= weights[i], r <= 0) return pool[i];
  return pool[pool.length - 1];
}
function calcOffseasonDecline(s2, p, c, rng2) {
  if (!p || p.job !== "player") return [];
  let lc = computeLifecycle(p), over = years(s2, p) - lc.declineStart;
  if (over < 0 || p.lc?.shieldYear === s2.season) return [];
  let baseChance = over === 0 ? 0.42 : over === 1 ? 0.58 : over === 2 ? 0.74 : Math.min(0.94, 0.84 + (over - 3) * 0.05), stam = p.attributes?.[2] || 5, mental = p.attributes?.[9] || 5, obey = clamp(Number(p.preferences?.xObey) || 0, -2, 2), resMod = (stam >= 8 ? -0.07 : stam <= 5 ? 0.09 : 0) + (mental >= 8 ? -0.06 : mental <= 5 ? 0.07 : 0) + (obey >= 1 ? -0.06 : obey <= -1 ? 0.08 : 0), t = club(s2, c), doc = t?.staff?.[3], fit2 = t?.staff?.[4], avgStaff = ((doc?.level || 3) + (fit2?.level || 3)) / 2, staffMod = clamp(-Math.max(0, avgStaff - 4) * 0.035 - (doc?.trait === "academy" || doc?.trait === "oldguard" ? 0.025 : 0), -0.18, 0), riskMod = (p.lc?.riskYear === s2.season ? 0.2 : 0) + (p.lc?.halfShieldYear === s2.season ? -0.2 : 0), chance1 = clamp(baseChance + resMod + staffMod + riskMod, 0.08, 0.96);
  if (rng2() > chance1) return [];
  let pool = PHYS_POOL.filter((k) => (p.attributes[k] || 1) > 1);
  if (!pool.length) return [];
  let dropped = [], j1 = weightedPickAttr(pool, p, rng2);
  if (dropped.push(j1), over >= 2) {
    let pool2 = pool.filter((k) => k !== j1);
    if (pool2.length) {
      let chance2 = clamp((over - 1) * 0.2 + resMod * 0.5 + staffMod * 0.6 + riskMod * 0.5, 0.05, 0.7);
      rng2() < chance2 && dropped.push(weightedPickAttr(pool2, p, rng2));
    }
  }
  return dropped;
}
function cohesionToFamiliarity(val) {
  let v = clamp(Math.round(Number.isFinite(Number(val)) ? Number(val) : COHESION_INIT), 0, 100);
  return v >= 85 ? 2 : v >= 70 ? 1 : v >= 45 ? 0 : v >= 25 ? -1 : -2;
}
function cohesionMeta(val) {
  let value = clamp(Math.round(Number.isFinite(Number(val)) ? Number(val) : COHESION_INIT), 0, 100), fam = cohesionToFamiliarity(value);
  return { value, fam, ...{
    2: { tierLabel: "\u9ED8\u5951\u7EAF\u719F", implPct: 100 },
    1: { tierLabel: "\u914D\u5408\u5A34\u719F", implPct: 80 },
    0: { tierLabel: "\u78E8\u5408\u6B63\u5E38", implPct: 60 },
    "-1": { tierLabel: "\u7565\u663E\u751F\u758F", implPct: 40 },
    "-2": { tierLabel: "\u9635\u811A\u751F\u758F", implPct: 0 }
  }[fam] };
}
function previewLiveCohesion(s2, clubId, formationIndex, starterIds = []) {
  let t = club(s2, clubId), base = clamp(Number.isInteger(t?.cohesion) ? t.cohesion : COHESION_INIT, 0, 100), changed = Array.isArray(t?.lastStarters) && t.lastStarters.length >= 8 ? Math.max(0, starterIds.length - starterIds.filter((id2) => t.lastStarters.includes(id2)).length) : 0, formChanged = Number.isInteger(t?.lastFormation) && Number.isInteger(formationIndex) && t.lastFormation !== formationIndex, rotPenalty = changed <= 2 ? 0 : (changed - 2) * 3, formPenalty = formChanged ? 8 : 0, effective = clamp(base - rotPenalty - formPenalty, 0, 100);
  return {
    base,
    effective,
    changed,
    formChanged,
    rotPenalty,
    formPenalty,
    ...cohesionMeta(effective),
    baseMeta: cohesionMeta(base)
  };
}
function settleMatchProgression(s2, w, f, day = 0) {
  if (!(!f?.result || !f.lineups))
    for (let c of [f.home, f.away]) {
      let t = club(s2, c);
      if (!t) continue;
      let usedForm, thisStarters;
      if (c === s2.club) {
        let activePlan = s2.matchday?.key === w.kind + "-" + w.round ? s2.matchday : s2.plan;
        usedForm = Number.isInteger(activePlan?.formation) ? activePlan.formation : 0, thisStarters = s2.matchday?.key === w.kind + "-" + w.round && Array.isArray(s2.matchday.starters) ? s2.matchday.starters.slice(0, 11) : (f.lineups[c] || []).slice(0, 11).map((r) => r[0]);
      } else {
        let bossProf = s2.world.people[t.boss]?.profile;
        usedForm = Number.isInteger(bossProf?.preferredFormation) ? bossProf.preferredFormation : t.persona?.formation ?? 0, thisStarters = (f.lineups[c] || []).slice(0, 11).map((r) => r[0]);
      }
      let kept = Array.isArray(t.lastStarters) && t.lastStarters.length >= 8 ? thisStarters.filter((id2) => t.lastStarters.includes(id2)).length : thisStarters.length, changed = Math.max(0, thisStarters.length - kept), sameForm = !Number.isInteger(t.lastFormation) || t.lastFormation === usedForm, won = (f.home === c ? f.result.home > f.result.away : f.result.away > f.result.home) || w.kind === "cup" && f.result.penaltyWinner === c, stabDelta = changed <= 1 ? 5 : changed === 2 ? 3 : changed === 3 ? 1 : changed === 4 ? -2 : -Math.min(12, 2 + (changed - 4) * 2), formDelta = sameForm ? changed <= 2 ? 1 : 0 : -4, winDelta = won ? 1 : 0, asstBonus = stabDelta + formDelta > 0 && (t.staff?.[0]?.level || 1) >= 6 ? 1 : 0, cohBefore = clamp(Number.isInteger(t.cohesion) ? t.cohesion : COHESION_INIT, 0, 100), cohAfter = clamp(cohBefore + stabDelta + formDelta + winDelta + asstBonus, 12, 100);
      t.cohesion = cohAfter, t.lastFormation = usedForm, t.lastStarters = thisStarters.filter(Boolean).slice(0, 11);
      let cleanSheet = (f.home === c ? f.result.away : f.result.home) === 0, rows = [];
      for (let [uid, goals = 0, assists = 0, shirt = null] of f.lineups[c] || []) {
        let p = s2.world.people[uid];
        if (!p || p.job !== "player") continue;
        let maxB = maxSeasonBreaks(s2, p, c), usedB = seasonBreaksUsed(s2, p), xpBefore = playerXp(p), gain = 0, broke = !1, breakDetail = null;
        if (usedB < maxB) {
          let rawGain = calcMatchXpGain(s2, p, c, { goals, assists, cleanSheet }), total = xpBefore + rawGain;
          if (total >= 100) {
            let why = goals >= 2 ? "\u5355\u573A\u6885\u5F00\u4E8C\u5EA6\u5B9E\u6218\u7A81\u7834" : goals === 1 ? "\u7834\u95E8\u5EFA\u529F\u5B9E\u6218\u7A81\u7834" : assists >= 1 ? "\u9001\u51FA\u52A9\u653B\u5B9E\u6218\u7A81\u7834" : cleanSheet && group2(p) <= 1 ? "\u96F6\u5C01\u9632\u7EBF\u5B9E\u6218\u7A81\u7834" : c === s2.club && s2.focusTraining?.[uid] ? "\u91CD\u70B9\u57F9\u517B\u5B9E\u6218\u7A81\u7834" : "\u6301\u7EED\u5B9E\u6218\u5386\u7EC3\u7A81\u7834", res = applyDeterministicBreakthrough(s2, p, c, why);
            res.ok ? (broke = !0, breakDetail = res.detail, p.xp = seasonBreaksUsed(s2, p) >= maxB ? 0 : clamp(total - 100, 0, 95)) : p.xp = 99;
          } else
            p.xp = clamp(total, 0, 99);
          gain = broke ? 100 - xpBefore + p.xp : p.xp - xpBefore;
        }
        rows.push({
          uid,
          name: p.name,
          num: Number.isInteger(shirt) ? shirt : shirtOf2(s2, c, uid) || 0,
          gain,
          xpAfter: playerXp(p),
          broke,
          breakDetail
        });
      }
      if (c === s2.club) {
        rows.some((x) => x.broke && rating(s2.world.people[x.uid]) >= 90) && remember(s2, "worldClass", "\u5728\u4EFB\u5185\u7A81\u7834\u81F3\u4F4D\u7F6E\u8BC4\u5206 90 \u5206");
        let top = rows.filter((x) => x.gain > 0 || x.broke).sort((a, b) => (b.broke ? 1e3 : 0) + b.gain - ((a.broke ? 1e3 : 0) + a.gain) || b.xpAfter - a.xpAfter).slice(0, 3), breaks = rows.filter((x) => x.broke).map((x) => ({ uid: x.uid, name: x.name, num: x.num, detail: x.breakDetail || "", rating: rating(s2.world.people[x.uid]) }));
        s2.lastGrowth = {
          fixtureId: f.id,
          day,
          cohesion: {
            before: cohBefore,
            after: cohAfter,
            delta: cohAfter - cohBefore,
            famBefore: cohesionToFamiliarity(cohBefore),
            famAfter: cohesionToFamiliarity(cohAfter)
          },
          top: top.map((x) => ({ uid: x.uid, name: x.name, num: x.num, gain: x.gain, xp: x.xpAfter, broke: x.broke, detail: x.breakDetail || "" })),
          breaks
        };
        for (let x of breaks) {
          if (!t.shirts.includes(x.uid)) continue;
          let p = s2.world.people[x.uid];
          s2.growthAlerts ??= [];
          let alertId = "ga-" + s2.season + "-" + f.id + "-" + x.uid;
          s2.growthAlerts.some((a) => a.id === alertId) || s2.growthAlerts.push({
            id: alertId,
            day,
            uid: x.uid,
            name: x.name,
            num: x.num || shirtOf2(s2, c, x.uid) || 0,
            pos: p.primaryPos,
            rating: x.rating,
            detail: x.detail,
            breaksUsed: seasonBreaksUsed(s2, p),
            breaksMax: maxSeasonBreaks(s2, p, c)
          });
        }
        Array.isArray(s2.growthAlerts) && s2.growthAlerts.length > 6 && (s2.growthAlerts = s2.growthAlerts.slice(-6));
      }
    }
}
function canShortlist(s2, uid) {
  let p = s2?.world?.people?.[uid];
  return !(!p || p.job !== "player" || s2.world.clubs[s2.club]?.shirts?.includes(uid) || s2.world.clubs.some((t) => t.youth?.includes(uid)) || (s2.draft?.pool || []).includes(uid) || retiring(s2, p));
}
function pruneShortlist(s2) {
  if (!Array.isArray(s2.shortlist))
    return s2.shortlist = [], s2.shortlist;
  let seen = /* @__PURE__ */ new Set();
  return s2.shortlist = s2.shortlist.filter((uid) => seen.has(uid) || !canShortlist(s2, uid) ? !1 : (seen.add(uid), !0)).slice(0, MAX_SHORTLIST), s2.shortlist;
}
function toggleShortlist(s2, uid) {
  pruneShortlist(s2);
  let i = s2.shortlist.indexOf(uid);
  return i >= 0 ? (s2.shortlist.splice(i, 1), { ok: !0, added: !1 }) : canShortlist(s2, uid) ? s2.shortlist.length >= MAX_SHORTLIST ? { ok: !1, reason: "\u5F15\u63F4\u76EE\u6807\u6E05\u5355\u6700\u591A\u6536\u85CF " + MAX_SHORTLIST + " \u4EBA\uFF0C\u8BF7\u5148\u79FB\u51FA\u65E7\u76EE\u6807" } : (s2.shortlist.push(uid), { ok: !0, added: !0 }) : { ok: !1, reason: "\u8BE5\u7403\u5458\u65E0\u6CD5\u52A0\u5165\u5F15\u63F4\u76EE\u6807\u6E05\u5355" };
}
function defaultOutForTarget(s2, targetId) {
  let target2 = s2?.world?.people?.[targetId];
  if (!target2) return "";
  let t = s2.world.clubs[s2.club], wantGk = isKeeper(target2);
  return t.shirts.map((id2) => s2.world.people[id2]).filter((p) => p && isKeeper(p) === wantGk).sort((a, b) => rating(a) - rating(b))[0]?.id || "";
}

// src/game/competition/economy.js
var clamp2 = (x, lo, hi) => Math.max(lo, Math.min(hi, x)), retiring2 = (s2, p) => !!(p && age(p, s2.season) >= computeLifecycle(p).retireAt), R_KEYS = [[11, 11, 11, 11, 11, 4, 3, 8], [7, 8, 0, 7, 10, 3, 2, 4], [3, 4, 0, 5, 7, 3, 2, 1], [6, 1, 5, 4, 0, 6, 10, 2]], pGroup = (p) => /门将/.test(p?.primaryPos || "") ? 0 : /卫/.test(p?.primaryPos || "") ? 1 : /锋/.test(p?.primaryPos || "") ? 3 : 2, calcRating = (p) => p?.attributes ? Math.round(R_KEYS[pGroup(p)].reduce((a, i) => a + (p.attributes[i] || 0), 0) * 10 / 8) : 60;
var LEAGUE_MID_POOL = 12e4, LEAGUE_TOTAL_POOL = 28e4, MIN_MID_SHARE = 0.04, MAX_MID_SHARE = 0.18, MAX_SALES_CARRY = 25e3, MAX_CASH_VAULT = 2e5, PRESTIGE_FULL_CAP_POINTS = 50;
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
}), INIT_HEAT = [82, 76, 70, 66, 64, 60, 56, 54, 72, 52];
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
function staffTierLabel(m) {
  return STAFF_TIER_NAMES[staffTier(m)];
}
function staffWeeklyWage(m) {
  return STAFF_TIER_WAGES[staffTier(m)];
}
function clubBasePoolFixed(t) {
  let key2 = t?.persona?.tierKey;
  if (key2 === "giant") return 2e4;
  if (key2 === "contender") return 16500;
  if (key2 === "stubborn" || key2 === "underdog") return 13500;
  if (key2 === "classic") return 16e3;
  let id2 = t?.id ?? 0;
  return id2 === 0 || id2 === 2 ? 2e4 : id2 === 1 || id2 === 4 || id2 === 5 || id2 === 8 ? 16500 : 13500;
}
function allocateMidPool(weights) {
  let n = weights.length, minAmt = Math.round(LEAGUE_MID_POOL * MIN_MID_SHARE), maxAmt = Math.round(LEAGUE_MID_POOL * MAX_MID_SHARE), cleanW = weights.map((w) => Math.max(1, Number(w) || 1)), locked = new Array(n).fill(null), remPool = LEAGUE_MID_POOL;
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
  let diff = LEAGUE_MID_POOL - used;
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
function computeMidPoolWeights(s2, rows = null, cupChamp = null) {
  let clubs2 = s2.world.clubs, rankMap = /* @__PURE__ */ new Map();
  return Array.isArray(rows) && rows.length === clubs2.length && rows.forEach((r, i) => rankMap.set(r.club, i + 1)), clubs2.map((t) => {
    let place = rankMap.get(t.id) ?? powerRank(s2, t.id), rankW = Math.round(165 - (place - 1) * 12.5), heatW = Math.round((t.fanHeat ?? 60) * 0.75), stars = t.shirts.filter((id2) => s2.world.people[id2] && calcRating(s2.world.people[id2]) >= 79).length, starW = Math.min(28, stars * 5), cupW = cupChamp === t.id ? 32 : 0, sponsorW = 0;
    t.sponsor === "steady" ? sponsorW = 10 : t.sponsor === "style" ? sponsorW = Math.min(30, (t.stylePoints || 0) * 3) : t.sponsor === "glory" && (sponsorW = place <= 3 || cupChamp === t.id ? 42 : -12);
    let honorsW = Math.min(18, (t.seasonHonorsCount || 0) * 5);
    return Math.max(20, rankW + heatW + starW + cupW + sponsorW + honorsW);
  });
}
function openingClubCash(heat, t = null) {
  let base = t ? clubBasePoolFixed(t) : 16e3, h = clamp2(Number(heat) || 60, 25, 100), estMid = clamp2(Math.round((4800 + (h - 35) * 210) / 10) * 10, 4800, 21600);
  return base + estMid;
}
function calcBoardInjectCap(heat, boardFactor = 100) {
  let h = clamp2(Number(heat) || 60, 25, 100), f = clamp2(Number(boardFactor) || 100, 80, 125);
  return clamp2(Math.round((1400 + h * 28) * f / 100 / 10) * 10, 2e3, 4800);
}
function sponsorQuote(key2, heat = 60, t = null) {
  let base = t?.basePool || clubBasePoolFixed(t || { id: 5 }), mid = t?.midPool || Math.round(LEAGUE_MID_POOL / 10), total = base + mid;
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
function playerWeeklyWages(s2, clubId = s2.club) {
  let t = s2.world.clubs[clubId];
  return t ? t.shirts.reduce((sum, uid) => sum + (s2.world.contracts[uid]?.wageK || 0), 0) : 0;
}
function staffWeeklyWages(s2, clubId = s2.club) {
  let t = s2.world.clubs[clubId];
  return t ? (t.staff || []).reduce((sum, m) => sum + staffWeeklyWage(s2.world.people[m.id] || m), 0) : 0;
}
function clubWeeklyPayroll(s2, clubId = s2.club) {
  return playerWeeklyWages(s2, clubId) + staffWeeklyWages(s2, clubId);
}
function remainingLeagueRounds(s2) {
  if (!Array.isArray(s2?.weeks)) return 18;
  let rem = 0;
  for (let w of s2.weeks)
    w.kind === "league" && w.games.some((f) => f.away !== null && !f.result) && rem++;
  return rem;
}
function remainingGuaranteedIncome(s2, clubId = s2.club) {
  let t = s2.world.clubs[clubId];
  if (!t) return 0;
  let remBase = Math.max(0, (t.basePool || 0) - (t.basePaid || 0)), remMid = Math.max(0, (t.midPool || 0) - (t.midPaid || 0));
  return remBase + remMid;
}
function calcPayrollReserve(s2, clubId = s2.club, extraWeeklyWage = 0) {
  let t = s2.world.clubs[clubId];
  if (!t) return 0;
  let rem = remainingLeagueRounds(s2);
  if (rem <= 0) return 0;
  let wkPay = Math.max(0, clubWeeklyPayroll(s2, clubId) + extraWeeklyWage), remPayroll = rem * wkPay, remIncome = remainingGuaranteedIncome(s2, clubId), shortfall = Math.max(0, remPayroll - remIncome), baseRound = Math.floor((t.basePool || 16e3) * 0.6 / 18), awayBuffer = Math.max(0, wkPay - baseRound) * Math.min(rem, 2);
  return Math.max(shortfall, awayBuffer);
}
function ensureClubVault(s2, clubId) {
  let t = s2.world.clubs[clubId];
  if (!t) return null;
  if (Number.isInteger(t.fanHeat) || (t.fanHeat = INIT_HEAT[t.id] ?? 60), Number.isInteger(t.boardFactor) || (t.boardFactor = 100), (!Number.isInteger(t.basePool) || t.basePool <= 0) && (t.basePool = clubBasePoolFixed(t)), (!Number.isInteger(t.midPool) || t.midPool <= 0) && (t.midPool = Math.round(LEAGUE_MID_POOL / 10)), Number.isInteger(t.basePaid) || (t.basePaid = 0), Number.isInteger(t.midPaid) || (t.midPaid = 0), Number.isInteger(t.salesCash) || (t.salesCash = 0), !Number.isInteger(t.opCash)) {
    let fallback = Number.isInteger(t.cash) && t.cash >= 0 ? t.cash : Number.isInteger(t.balance) && t.balance >= 0 ? Math.min(t.balance, t.basePool + t.midPool) : Math.round((t.basePool + t.midPool) * 0.4);
    t.opCash = Math.max(0, fallback - t.salesCash);
  }
  return t.opCash = clamp2(Math.round(t.opCash), 0, MAX_CASH_VAULT), t.salesCash = clamp2(Math.round(t.salesCash), 0, MAX_CASH_VAULT), t.cash = t.opCash + t.salesCash, t.balance = t.cash, Number.isInteger(t.boardInjectCap) || (t.boardInjectCap = calcBoardInjectCap(t.fanHeat, t.boardFactor)), Number.isInteger(t.boardInjectUsed) || (t.boardInjectUsed = 0), t.boardInjectUsed = clamp2(t.boardInjectUsed, 0, t.boardInjectCap), Array.isArray(t.ledger) || (t.ledger = []), Array.isArray(t.listed) || (t.listed = []), t.wageBill = clubWeeklyPayroll(s2, clubId) * 18, t;
}
function clubCash(s2, clubId = s2.club) {
  let t = ensureClubVault(s2, clubId);
  return t ? t.cash : 0;
}
function clubOpCash(s2, clubId = s2.club) {
  let t = ensureClubVault(s2, clubId);
  return t ? t.opCash : 0;
}
function clubSalesCash(s2, clubId = s2.club) {
  let t = ensureClubVault(s2, clubId);
  return t ? t.salesCash : 0;
}
function spendableCash(s2, clubId = s2.club) {
  let t = ensureClubVault(s2, clubId);
  if (!t) return 0;
  let reserve = calcPayrollReserve(s2, clubId);
  return Math.max(0, t.cash - reserve);
}
function canAffordWithWage(s2, clubId, cashCost, weeklyWageDelta = 0) {
  let t = ensureClubVault(s2, clubId);
  if (!t || cashCost < 0) return !1;
  let cashAfter = t.cash - cashCost;
  if (cashAfter < 0) return !1;
  let reserveAfter = calcPayrollReserve(s2, clubId, weeklyWageDelta);
  return cashAfter >= reserveAfter;
}
function syncClubEconomyFields(s2, clubId) {
  let t = ensureClubVault(s2, clubId);
  t && (t.opCash = clamp2(Math.round(t.opCash), 0, MAX_CASH_VAULT), t.salesCash = clamp2(Math.round(t.salesCash), 0, MAX_CASH_VAULT), t.cash = t.opCash + t.salesCash, t.balance = t.cash, t.wageBill = clubWeeklyPayroll(s2, clubId) * 18, t.pool = (t.basePool || 0) + (t.midPool || 0), t.budget = spendableCash(s2, clubId));
}
function creditClubCash(s2, clubId, cat, reason, amount) {
  let t = ensureClubVault(s2, clubId), val = Math.round(amount);
  return !t || val <= 0 ? 0 : (t.opCash = clamp2(t.opCash + val, 0, MAX_CASH_VAULT), t.cash = t.opCash + t.salesCash, t.balance = t.cash, t.ledger.push({ day: s2.day ?? 0, cat: LEDGER_CATS[cat] ? cat : "other_in", reason, amount: val }), syncClubEconomyFields(s2, clubId), val);
}
function spendClubCash(s2, clubId, cat, reason, amount, { allowEmergency = !1, preferOp = !1 } = {}) {
  let t = ensureClubVault(s2, clubId), val = Math.round(amount);
  if (!t || val <= 0) return { ok: !0, paid: 0, covered: 0, fromSales: 0, fromOp: 0 };
  let isPayroll = preferOp || cat === "wage_player" || cat === "wage_staff";
  if (t.cash < val) {
    if (!allowEmergency) return { ok: !1, paid: 0, covered: 0, fromSales: 0, fromOp: 0 };
    let covered = val - t.cash, fromSales2 = t.salesCash, fromOp2 = t.opCash;
    return t.opCash = 0, t.salesCash = 0, t.cash = 0, t.balance = 0, t.ledger.push({ day: s2.day ?? 0, cat: LEDGER_CATS[cat] ? cat : "other_out", reason, amount: -val }), t.ledger.push({ day: s2.day ?? 0, cat: "inject", reason: "\u80A1\u4E1C\u7D27\u6025\u57AB\u85AA\uFF08\u4E0D\u6B20\u503A\uFF0C\u51BB\u7ED3\u672C\u5B63\u5269\u4F59\u6CE8\u8D44\u989D\u5EA6\uFF09", amount: covered }), t.boardInjectUsed = t.boardInjectCap, syncClubEconomyFields(s2, clubId), { ok: !0, paid: val - covered, covered, fromSales: fromSales2, fromOp: fromOp2 };
  }
  let fromSales = 0, fromOp = 0;
  return isPayroll ? (fromOp = Math.min(t.opCash, val), fromSales = val - fromOp) : (fromSales = Math.min(t.salesCash, val), fromOp = val - fromSales), t.salesCash -= fromSales, t.opCash -= fromOp, t.cash = t.opCash + t.salesCash, t.balance = t.cash, t.ledger.push({ day: s2.day ?? 0, cat: LEDGER_CATS[cat] ? cat : "other_out", reason, amount: -val }), syncClubEconomyFields(s2, clubId), { ok: !0, paid: val, covered: 0, fromSales, fromOp };
}
function transferClubCash(s2, fromClubId, toClubId, reasonFrom, reasonTo, amount) {
  let val = Math.round(amount);
  if (val <= 0) return !0;
  let fromT = ensureClubVault(s2, fromClubId), toT = ensureClubVault(s2, toClubId);
  if (!fromT || !toT || fromT.cash < val) return !1;
  let fromSales = Math.min(fromT.salesCash, val), fromOp = val - fromSales;
  return fromT.salesCash -= fromSales, fromT.opCash -= fromOp, fromT.cash = fromT.opCash + fromT.salesCash, fromT.balance = fromT.cash, fromT.ledger.push({ day: s2.day ?? 0, cat: "transfer_out", reason: reasonFrom, amount: -val }), toT.salesCash = clamp2(toT.salesCash + val, 0, MAX_CASH_VAULT), toT.cash = toT.opCash + toT.salesCash, toT.balance = toT.cash, toT.ledger.push({ day: s2.day ?? 0, cat: "transfer_in", reason: reasonTo, amount: val }), syncClubEconomyFields(s2, fromClubId), syncClubEconomyFields(s2, toClubId), !0;
}
function settleSeasonFiscalClose(s2, clubId) {
  let t = s2.world.clubs[clubId];
  if (!t) return { clearedOp: 0, excessSales: 0, keptSales: 0 };
  let prevOp = Math.max(0, Math.round(Number(t.opCash) || 0)), prevSales = Math.max(0, Math.round(Number(t.salesCash) || 0)), keptSales = Math.min(prevSales, MAX_SALES_CARRY), excessSales = Math.max(0, prevSales - MAX_SALES_CARRY);
  return t.opCash = 0, t.salesCash = keptSales, t.cash = keptSales, t.balance = keptSales, t.basePaid = 0, t.midPaid = 0, t.lastFiscalClose = { season: Math.max(1, (s2.season || 2) - 1), clearedOp: prevOp, excessSales, keptSales }, t.lastFiscalClose;
}
function creditOpeningPoolAdvance(s2, clubId, advancePct = 36) {
  let t = ensureClubVault(s2, clubId);
  if (!t) return 0;
  let targetBase = Math.min(t.basePool, Math.round(t.basePool * advancePct / 100 / 10) * 10), targetMid = Math.min(t.midPool, Math.round(t.midPool * advancePct / 100 / 10) * 10), addBase = Math.max(0, targetBase - (t.basePaid || 0)), addMid = Math.max(0, targetMid - (t.midPaid || 0));
  return addBase > 0 && (t.basePaid = (t.basePaid || 0) + addBase, creditClubCash(s2, clubId, "base_pool", "\u672C\u5B63\u57FA\u672C\u76D8\u9996\u671F\u62E8\u4ED8\uFF08\u5360 " + advancePct + "%\uFF09", addBase)), addMid > 0 && (t.midPaid = (t.midPaid || 0) + addMid, creditClubCash(s2, clubId, "mid_pool", "\u672C\u5B63\u4E2D\u95F4\u76D8\u9996\u671F\u62E8\u4ED8\uFF08\u5360 " + Math.round(t.midPool / LEAGUE_MID_POOL * 1e3) / 10 + "% \u4EFD\u989D\uFF09", addMid)), addBase + addMid;
}
function contractRemainingRounds(s2, uid, { nextSeason = !1 } = {}) {
  let a = s2.world.contracts[uid], p = s2.world.people[uid];
  if (!a || a.club == null || !p) return 0;
  if (nextSeason)
    return a.leaveAtEnd || retiring2({ season: s2.season + 1 }, p) || a.until <= s2.season ? 0 : Math.max(0, a.until - s2.season) * 18;
  let futureSeasons = Math.max(0, (a.until ?? s2.season) - s2.season);
  return remainingLeagueRounds(s2) + futureSeasons * 18;
}
function buyoutCost(s2, uid, { nextSeason = !1 } = {}) {
  let a = s2.world.contracts[uid];
  if (!a || a.club == null) return 0;
  let rounds = contractRemainingRounds(s2, uid, { nextSeason });
  return Math.max(0, rounds * (a.wageK || 0));
}
function injectRemainingCap(s2, clubId = s2.club) {
  let t = ensureClubVault(s2, clubId);
  return t ? Math.max(0, (t.boardInjectCap || 0) - (t.boardInjectUsed || 0)) : 0;
}
function pointsNeededForFullInject(s2, clubId = s2.club) {
  let t = ensureClubVault(s2, clubId), rem = injectRemainingCap(s2, clubId);
  return !t || !t.boardInjectCap || rem <= 0 ? 0 : Math.min(s2.points || 0, Math.ceil(rem * PRESTIGE_FULL_CAP_POINTS / t.boardInjectCap));
}
function previewBoardInject(s2, points = 0) {
  let t = ensureClubVault(s2, s2.club), remCap = injectRemainingCap(s2, s2.club), maxPts = pointsNeededForFullInject(s2, s2.club), pts = clamp2(Math.round(points || 0), 0, Math.min(s2.points || 0, maxPts || s2.points || 0)), amount = remCap <= 0 || pts <= 0 ? 0 : Math.min(remCap, Math.round(t.boardInjectCap * pts / PRESTIGE_FULL_CAP_POINTS / 10) * 10);
  return {
    points: pts,
    maxPoints: maxPts,
    amount,
    remCap,
    cap: t.boardInjectCap,
    used: t.boardInjectUsed,
    reason: s2.draft?.active ? "\u8BF7\u5148\u5B8C\u6210\u9009\u79C0" : remCap <= 0 ? "\u672C\u5B63\u80A1\u4E1C\u52A0\u62E8\u989D\u5EA6\u5DF2\u7528\u5B8C" : pts <= 0 ? "\u8BF7\u9009\u62E9\u8981\u6295\u5165\u7684\u5A01\u671B\u70B9" : ""
  };
}
function summarizeLedger(t) {
  let inc = {}, exp = {}, totalIn = 0, totalOut = 0;
  for (let row2 of t?.ledger || []) {
    let amt = Number(row2?.amount) || 0;
    if (!amt) continue;
    let cat = row2.cat;
    if (!cat || !LEDGER_CATS[cat]) {
      let r = String(row2.reason || "");
      amt > 0 ? cat = r.includes("\u57FA\u672C\u76D8") || r.includes("\u8F6C\u64AD") ? "base_pool" : r.includes("\u4E2D\u95F4\u76D8") || r.includes("\u95E8\u7968") ? "mid_pool" : r.includes("\u8D5E\u52A9") ? "sponsor" : r.includes("\u5956\u91D1") || r.includes("\u5206\u7EA2") ? "prize" : r.includes("\u8F6C\u51FA") || r.includes("\u51FA\u552E") ? "transfer_in" : r.includes("\u6CE8\u8D44") || r.includes("\u52A0\u62E8") || r.includes("\u57AB\u85AA") ? "inject" : "other_in" : cat = r.includes("\u804C\u5458\u5468\u85AA") ? "wage_staff" : r.includes("\u5468\u85AA") ? "wage_player" : r.includes("\u89E3\u7EA6") || r.includes("\u8D54\u507F") ? "buyout" : r.includes("\u91CD\u70B9\u57F9\u517B") ? "focus" : r.includes("\u8058\u4EFB") || r.includes("\u5347\u7EA7") || r.includes("\u7559\u4EFB") ? "staff_ops" : r.includes("\u8F6C\u4F1A") || r.includes("\u5F15\u8FDB") || r.includes("\u4E70") ? "transfer_out" : "other_out";
    }
    amt > 0 ? (inc[cat] = (inc[cat] || 0) + amt, totalIn += amt) : (exp[cat] = (exp[cat] || 0) + -amt, totalOut += -amt);
  }
  return { inc, exp, totalIn, totalOut, net: totalIn - totalOut };
}

// src/game/competition/talent.js
var clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
var skills = ["\u8DD1\u52A8", "\u5E26\u7403", "\u4F53\u80FD", "\u4F20\u7403", "\u505C\u7403", "\u76D8\u5E26", "\u5C04\u95E8", "\u62A2\u65AD", "\u8EAB\u4F53", "\u7CBE\u795E", "\u5934\u7403", "\u5B88\u95E8"], keys = [[11, 11, 11, 11, 11, 4, 3, 8], [7, 8, 0, 7, 10, 3, 2, 4], [3, 4, 0, 5, 7, 3, 2, 1], [6, 1, 5, 4, 0, 6, 10, 2]], group2 = (p) => /门将/.test(p.primaryPos) ? 0 : /卫/.test(p.primaryPos) ? 1 : /锋/.test(p.primaryPos) ? 3 : 2, rating = (p) => Math.round(keys[group2(p)].reduce((a, i) => a + p.attributes[i], 0) * 10 / 8), years = (s2, p) => age(p, s2.season), club = (s2, n = s2.club) => s2.world.clubs[n];
function hash(str) {
  let v = 2166136261;
  for (let i = 0; i < str.length; i++) v = Math.imul(v ^ str.charCodeAt(i), 16777619);
  return v >>> 0;
}
function random(s2, key2) {
  return seeded(hash(s2.world.seed + "/" + s2.season + "/" + key2));
}
function note(s2, code, title, body, choices = null, meta = {}) {
  s2.inbox.some((m) => m.id === code) || s2.inbox.unshift({ day: s2.day, id: code, title, body, choices, read: !1, ...meta });
}
function eventLog(s2, c, what, uid, detail) {
  s2.news.unshift({ day: s2.day, c, what, uid, detail, name: s2.world.people[uid]?.name || "" });
}
var familyNames = "\u5F20\u987E\u6797\u9AD8\u5468\u5B59\u8303\u8D3A\u674E\u8D75\u6C60\u8C37\u79E6\u6C5F\u5ED6\u675C\u5F90\u4EFB\u5B89\u83AB\u9646\u7A0B\u66F9\u9648\u6BB5\u59DA\u795D\u738B\u8C2D\u66FE\u5434\u5085\u5B8B\u6768\u9C81\u91D1\u5F6D\u6613\u8BB8\u53EF\u767D\u84DD\u9B4F\u4F59\u7B80\u90D1\u8C22\u8463\u848B\u9ECE", first = "\u4E91\u8FDC\u660E\u7ECD\u601D\u666F\u542F\u5B89\u5B81\u6587\u81F4\u8F69\u4E88\u5B8F\u535A\u677E\u4E4B\u5176\u6E05\u5BB6\u4EA6\u4E00\u6D69\u8FB0\u5353\u661F\u4EF2\u65ED\u4FEE\u5174\u6B63\u5982\u9526\u5BD2\u65B9\u9756\u54F2\u7ACB\u9A8F\u6210\u77E5\u4FCA", final = "\u98DE\u8FDC\u6D0B\u5B81\u6D77\u8BDA\u5C27\u822A\u6587\u5E06\u626C\u9633\u8D85\u5CA9\u677E\u4F26\u98CE\u6668\u4E91\u8F69\u4E1C\u5DDD\u9510\u7EF4\u6E05\u4E50\u6D32\u91CE\u6052\u5149\u6CFD\u8F89\u8302\u7FF0\u7136\u660A\u5143\u6850\u9716\u5EF7", roster = (s2, c = s2.club) => club(s2, c).shirts.map((id2) => s2.world.people[id2]), pair = (a, b) => [a, b].sort().join("/"), bond = (s2, a, b) => s2.world.bonds[pair(a, b)] ?? 50, friends = (s2, id2, c = s2.club) => roster(s2, c).filter((p) => p.id !== id2 && bond(s2, id2, p.id) >= 65), ambition = (p) => ["\u770B\u91CD\u6536\u5165", "\u504F\u5411\u6536\u5165", "\u517C\u987E\u4E24\u8005", "\u504F\u5411\u4E89\u51A0", "\u6E34\u671B\u4E89\u51A0"][p.aim], talentNames = { 11: "\u95E8\u7EBF\u53CD\u5E94", 7: "\u62A2\u65AD\u597D\u624B", 3: "\u7CBE\u51C6\u8F93\u9001", 6: "\u51B7\u9759\u7EC8\u7ED3", 10: "\u5236\u7A7A\u4E13\u5BB6", 5: "\u76D8\u5E26\u80FD\u624B", 4: "\u505C\u7403\u4E13\u5BB6", 8: "\u5BF9\u6297\u9AD8\u624B" }, retireAge = (p) => computeLifecycle(p).retireAt, retiring = (s2, p) => years(s2, p) >= retireAge(p), price = (s2, p) => clamp(Math.round(((rating(p) - 30) ** 2 * 2.3 + 95 * Math.max(0, 26 - years(s2, p)) - 150 * Math.max(0, years(s2, p) - 28)) / 10) * 10, 450, 12e3), fairWage = (s2, p) => playerTierWage(playerTargetTier(p));
function memory(s2, id2, detail, peer = null) {
  let p = s2.world.people[id2];
  p && (p.life ??= []).push([s2.season, s2.day, detail, peer]);
}
function link(s2, a, b, delta, reason) {
  if (!reason || a === b || !s2.world.people[a] || !s2.world.people[b]) throw Error("\u4EBA\u7269\u4E8B\u4EF6\u65E0\u6548");
  let before = bond(s2, a, b), now = clamp(before + delta, 0, 100);
  s2.world.bonds[pair(a, b)] = now;
  for (let [x, y] of [[a, b], [b, a]]) memory(s2, x, reason + " \xB7 \u4E0E" + s2.world.people[y].name + "\u7684\u5173\u7CFB " + before + " \u2192 " + now, y);
  return now;
}
function signature(p) {
  return [[11, 4], [7, 8, 10], [3, 5, 4], [6, 10, 5]][group2(p)].find((i) => p.attributes[i] < 10) ?? null;
}
function initPlayer(s2, p, c, i) {
  let seed = hash(p.id + "/" + s2.world.seed), contract = s2.world.contracts[p.id];
  p.aim ??= seed % 5, p.life ??= [], p.special ??= hash("star" + seed) % 9 === 0 ? signature(p) : null, p.xp ??= c != null && s2.season === 1 ? hash("xp/" + p.id + "/" + s2.world.seed) % 35 : 0, p.lcSeed ??= hash("lc/" + p.id + "/" + s2.world.seed) % 1e3, contract.since ??= c == null ? s2.season : s2.season - Math.min(Math.max(0, years(s2, p) - 18), seed % 7), contract.until ??= s2.season + seed % 3, c != null && s2.season === 1 && contract.tier == null && (contract.wageK = fairWage(s2, p)), contract.tier = contractTier(contract.wageK), contract.signedSeason ??= contract.since;
}
function scout(s2, g, kind = "market", bonus = 0) {
  let world = s2.world, n = ++world.sequence, rng2 = random(s2, kind + "/" + n), y = kind === "draft" || kind === "youth", num = [[1, 16], [2, 3, 4, 5, 15], [6, 7, 8, 13], [9, 10, 11, 12, 14]][g], pick3 = (a) => a[Math.floor(rng2() * a.length)], tmpl = pick3(num), base = clubPlayer(Math.floor(rng2() * 10), tmpl), ageNow = y ? 17 + Math.floor(rng2() * 3) : 20 + Math.floor(rng2() * 11), name;
  do
    name = pick3(familyNames) + pick3(first) + pick3(final);
  while (Object.values(world.people).some((p2) => p2.name === name));
  let id2 = "gen-" + n, attrs = base.attributes.map((x, i) => clamp(i === 9 ? x + pick3([-1, 0, 0, 1]) : x + pick3([-1, -1, 0, 0, 1]) - (y ? 1 : 0) + (rng2() < bonus * 0.1 ? 1 : 0), 1, 10)), style = Object.fromEntries(Object.entries(base.preferences).map(([k, x]) => [k, clamp(x + pick3([-1, 0, 0, 1]), -2, 2)])), p = {
    ...base,
    id: id2,
    entityId: id2,
    job: "player",
    name,
    born: 2025 + s2.season - ageNow + "-01-01",
    nationality: "\u4E2D\u56FD",
    attributes: attrs,
    preferences: style,
    portrait: [pick3([0, 1]), pick3(num)],
    skills: defaultPlayerSkills(tmpl, g === 0),
    aim: Math.floor(rng2() * 5)
  };
  p.primaryPos = p.primaryPos.replace("\u66FF\u8865", ""), delete p.side, delete p.num, delete p.age, delete p.wageK, p.tendency = { ...p.tendency, coachability: [0.15, 0.35, 0.55, 0.75, 0.92][style.xObey + 2] }, world.people[id2] = p;
  let initWage = y ? 20 : fairWage(s2, p);
  return world.contracts[id2] = { club: null, job: "player", wageK: initWage, tier: contractTier(initWage), until: s2.season, signedSeason: s2.season }, initPlayer(s2, p, null, 0), p;
}
var MAX_FOCUS_SLOTS = 2, FOCUS_COST = 1600;
function setFocusTraining(s2, uid) {
  if (s2.draft?.active) return { ok: !1, reason: "\u8BF7\u5148\u5B8C\u6210\u9009\u79C0\u518D\u5F00\u542F\u91CD\u70B9\u57F9\u517B" };
  s2.focusTraining ??= {};
  let t = club(s2), p = s2.world.people[uid];
  return !p || !t.shirts.includes(uid) ? { ok: !1, reason: "\u53EA\u80FD\u91CD\u70B9\u57F9\u517B\u672C\u961F\u4E00\u7EBF\u961F\u7403\u5458" } : s2.focusTraining[uid] ? { ok: !1, reason: "\u8BE5\u7403\u5458\u672C\u5B63\u5DF2\u5728\u91CD\u70B9\u57F9\u517B\u540D\u5355\u4E2D\uFF08\u672C\u5B63\u9501\u5B9A\uFF09" } : Object.keys(s2.focusTraining).length >= MAX_FOCUS_SLOTS ? { ok: !1, reason: "\u672C\u5B63\u6700\u591A\u91CD\u70B9\u57F9\u517B 2 \u540D\u7403\u5458" } : spendableCash(s2) < FOCUS_COST ? { ok: !1, reason: "\u5F53\u524D\u53EF\u81EA\u7531\u652F\u914D\u8D44\u91D1\u4E0D\u8DB3\uFF08\u9700 " + (FOCUS_COST / 10).toFixed(0) + " \u4E07\uFF0C\u9700\u5148\u7559\u51FA\u5269\u4F59\u53D1\u85AA\u9884\u7559\uFF09" } : spendClubCash(s2, s2.club, "focus", "\u91CD\u70B9\u57F9\u517B \xB7 " + p.name, FOCUS_COST).ok ? (t.spent = (t.spent || 0) + FOCUS_COST, s2.requests.push({
    id: uid,
    action: "focus",
    points: 0,
    out: "",
    window: s2.day < 0 ? 1 : 2,
    day: s2.day,
    title: "\u91CD\u70B9\u57F9\u517B \xB7 " + p.name,
    ok: !0,
    amount: FOCUS_COST,
    detail: "\u6295\u5165\u4E13\u9879\u57F9\u517B\u7ECF\u8D39 " + (FOCUS_COST / 10).toFixed(0) + " \u4E07\uFF0C\u672C\u5B63\u5B9E\u6218\u5C06\u89E6\u53D1\u4E13\u5C5E\u70B9\u62E8\u5BF9\u8BDD"
  }), s2.focusTraining[uid] = { apps: 0, events: 0, types: [] }, memory(s2, uid, "\u83B7\u4FF1\u4E50\u90E8\u6295\u5165\u4E13\u9879\u7ECF\u8D39\u5217\u4E3A\u672C\u5B63\u91CD\u70B9\u57F9\u517B\u5BF9\u8C61"), eventLog(s2, s2.club, "\u57F9\u517B", uid, "\u6295\u5165 " + (FOCUS_COST / 10).toFixed(0) + " \u4E07\u5217\u4E3A\u672C\u5B63\u91CD\u70B9\u57F9\u517B\u5BF9\u8C61"), s2.buzz ??= [], s2.buzzSeq = (s2.buzzSeq || 0) + 1, s2.buzz.unshift({
    id: "bz-" + s2.season + "-" + s2.buzzSeq,
    day: s2.day,
    kind: "squad",
    author: p.name,
    tag: t.name + " \xB7 \u91CD\u70B9\u57F9\u517B",
    uid,
    club: s2.club,
    text: "\u611F\u8C22\u4FF1\u4E50\u90E8\u548C\u6559\u7EC3\u7838\u4E0B\u4E13\u9879\u7ECF\u8D39\u91CD\u70B9\u57F9\u517B\uFF01\u4ECA\u665A\u5148\u52A0\u7EC3\u4E24\u7EC4\u505C\u4F20\u5C04\uFF0C\u7528\u8868\u73B0\u8BF4\u8BDD\u3002"
  }), s2.buzz.length > 24 && (s2.buzz = s2.buzz.slice(0, 24)), s2.life?.rep && years(s2, p) <= 23 && (s2.life.rep.youth = clamp((s2.life.rep.youth || 0) + 1, -10, 10)), { ok: !0, reason: "\u5DF2\u5F00\u542F\u91CD\u70B9\u57F9\u517B\uFF08\u4ECE\u4FF1\u4E50\u90E8\u91D1\u5E93\u6263\u9664 " + (FOCUS_COST / 10).toFixed(0) + " \u4E07\uFF09" }) : { ok: !1, reason: "\u91D1\u5E93\u73B0\u91D1\u4E0D\u8DB3" };
}
function release(s2, p, retired = !1) {
  s2.focusTraining && p?.id && delete s2.focusTraining[p.id], retired && Array.isArray(s2.shortlist) && p?.id && (s2.shortlist = s2.shortlist.filter((id2) => id2 !== p.id));
  let a = s2.world.contracts[p.id];
  if (a?.club != null) {
    let oc = s2.world.clubs[a.club];
    oc?.numbers && delete oc.numbers[p.id], Array.isArray(oc?.listed) && (oc.listed = oc.listed.filter((id2) => id2 !== p.id));
  }
  retired ? (p.job = "retired", p.retired = s2.season, delete s2.world.contracts[p.id]) : (a.club = null, delete a.youthClub, a.until = s2.season, s2.world.free.includes(p.id) || s2.world.free.push(p.id));
}
function sign(s2, c, outOrSlot, p, salary, term = 2, preferredNum = null) {
  let t = club(s2, c);
  typeof outOrSlot == "string" && Array.isArray(t.listed) && (t.listed = t.listed.filter((id2) => id2 !== outOrSlot));
  let prevClub = s2.world.contracts[p.id]?.club;
  prevClub != null && Array.isArray(s2.world.clubs[prevClub]?.listed) && (s2.world.clubs[prevClub].listed = s2.world.clubs[prevClub].listed.filter((id2) => id2 !== p.id));
  let idx = typeof outOrSlot == "string" ? t.shirts.indexOf(outOrSlot) : Number(outOrSlot) - 1;
  if (idx < 0 || idx >= t.shirts.length) throw Error("\u7B7E\u7EA6\u540D\u989D\u65E0\u6548");
  let oldId = t.shirts[idx], oldNum = t.numbers[oldId];
  return oldId && oldId !== p.id && delete t.numbers[oldId], t.shirts[idx] = p.id, t.numbers[p.id] = freeShirtNumber(s2, c, preferredNum ?? oldNum), s2.world.contracts[p.id] = { job: "player", club: c, wageK: salary, tier: contractTier(salary), until: s2.season + term - 1, since: s2.season, signedSeason: s2.season }, s2.world.free = s2.world.free.filter((k) => k !== p.id), c === s2.club && Array.isArray(s2.shortlist) && (s2.shortlist = s2.shortlist.filter((id2) => id2 !== p.id)), !s2.draft?.active && Number.isInteger(t.cohesion) && (t.cohesion = clamp(t.cohesion - 4, 15, 100)), c === s2.club && oldId && oldId !== p.id && (s2.plan?.starters && (s2.plan.starters = s2.plan.starters.map((uid) => uid === oldId ? p.id : uid)), s2.matchday?.starters && (s2.matchday.starters = s2.matchday.starters.map((uid) => uid === oldId ? p.id : uid))), t.numbers[p.id];
}
function cleanPool(s2) {
  let w = s2.world, valid = w.free.filter((id2) => !retiring(s2, w.people[id2])).slice(-64);
  for (let id2 of w.free) if (!valid.includes(id2)) {
    let p = w.people[id2];
    if (retiring(s2, p) && (p.debut || (p.life?.length || 0) > 0)) {
      p.job = "retired_pending", delete w.contracts[id2];
      continue;
    }
    (p.life.length || p.debut) && (w.alumni[id2] = { name: p.name, position: p.primaryPos, portrait: p.portrait, life: p.life, retired: retiring(s2, p) ? s2.season : null }), Array.isArray(s2.shortlist) && (s2.shortlist = s2.shortlist.filter((x) => x !== id2)), delete w.people[id2], delete w.contracts[id2];
  }
  w.free = valid;
}

// src/game/competition/legends.js
var CLUB_NAMES = ["\u6D77\u6E2F\u57CE", "\u6C5F\u5357\u8054", "\u5C71\u57CE\u7ADE\u6280", "\u5317\u5DDD", "\u6EE8\u6D77\u84DD\u661F", "\u677E\u6797", "\u6CB3\u897F\u8054", "\u5357\u5CAD", "\u4E1C\u6E56\u57CE", "\u897F\u6E7E"], STAFF_TITLES = ["\u52A9\u6559", "\u8F6C\u4F1A\u4E3B\u7BA1", "\u57F9\u517B\u5E08", "\u961F\u533B", "\u4F53\u80FD\u6559\u7EC3"], STAFF_SURNAMES = "\u5F90\u5415\u5434\u6BB7\u8C22\u90D1\u9648\u7AE5\u9A6C\u5218\u675C\u94B1\u6C88\u5468\u9F50\u9B4F\u97E9\u5B8B\u79E6\u59DC\u7F57\u51AF\u66F9\u5F6D", STAFF_GIVEN = ["\u7ACB", "\u96E8\u65B0", "\u97E6", "\u742A", "\u5EB7", "\u821F", "\u6BC5", "\u5929\u5B87", "\u96E8", "\u4E50", "\u598D", "\u5411\u5317", "\u5C0F\u677E", "\u6587\u535A", "\u5FD7\u8FDC", "\u6210\u8E4A", "\u5B50\u6602", "\u4FEE\u8FDC"], cleanText = (v) => String(v ?? "").replaceAll("<", "\u2039").replaceAll(">", "\u203A"), rel5 = (s2, a, b) => clamp(Math.round((bond(s2, a, b) - 50) / 20), -2, 2) || 0, clubName = (c) => CLUB_NAMES[c] || "\u5916\u961F", fmtPrestige = (n) => (Number(n || 30) / 10).toFixed(1), TRAIT_META = {
  oldguard: ["\u540D\u5BBF\u5A01\u671B", "\u9000\u5F79\u540D\u5C06\u8F6C\u578B\uFF0C\u672C\u961F\u7403\u5458\u5B9E\u6218\u7A81\u7834\u7387\u5FAE\u5347"],
  network: ["\u6C5F\u6E56\u4EBA\u8109", "\u719F\u4EBA\u51FA\u9762\u6E38\u8BF4\uFF0C\u5F15\u8FDB\u524D\u4E1C\u5BB6\u6216\u4EA4\u60C5\u7403\u5458\u610F\u613F +12%"],
  exclub: ["\u524D\u4E1C\u5BB6\u73ED\u5E95", "\u719F\u77E5\u524D\u4E1C\u5BB6\u5E95\u7EC6\uFF0C\u5F15\u8FDB\u8BE5\u961F\u7403\u5458\u610F\u613F +10% \u4E14\u540E\u52E4\u66F4\u7A33"],
  academy: ["\u79D1\u73ED\u4E13\u7CBE", "\u79D1\u73ED\u51FA\u8EAB\uFF0C\u672C\u804C\u4E1A\u52A1\u7B49\u6548\u6C34\u5E73 +1"]
};
function fameTitle(p) {
  let fame = p?.fame || 30, job = p?.job || "coach";
  return fame >= 115 ? "\u8DB3\u575B\u6CF0\u6597" : fame >= 90 ? job === "player" ? "\u4E00\u4EE3\u5DE8\u661F" : "\u4E00\u4EE3\u5B97\u5E08" : fame >= 70 ? job === "pundit" ? "\u738B\u724C\u540D\u5634" : job === "staff" ? "\u91D1\u724C\u540D\u5BB6" : job === "player" ? "\u6210\u540D\u7403\u661F" : "\u4E00\u65B9\u540D\u5E05" : fame >= 50 ? job === "pundit" ? "\u7403\u5708\u8BC4\u8BBA\u5458" : job === "staff" ? "\u8D44\u6DF1\u4E13\u624D" : job === "player" ? "\u5F53\u6253\u540D\u5C06" : "\u65B0\u9510\u6559\u5934" : job === "staff" ? "\u804C\u4E1A\u4E13\u624D" : "\u521D\u51FA\u8305\u5E90";
}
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
function originSummary(p) {
  if (!p) return "";
  let clubs2 = (p.formerClubs || []).map((c) => CLUB_NAMES[c]).filter(Boolean), base = "";
  return p.origin === "player" ? base = "\u804C\u4E1A\u7403\u5458\u51FA\u8EAB" + (p.formerPos ? "\uFF08\u539F" + p.formerPos + "\uFF09" : "") + (clubs2.length ? " \xB7 \u66FE\u6548\u529B" + clubs2.join("\u3001") : "") : p.origin === "pro" ? base = "\u975E\u7403\u5458\u79D1\u73ED\u4E13\u624D" + (clubs2.length ? " \xB7 \u66FE\u4EFB\u804C" + clubs2.join("\u3001") : "") : (p.job === "coach" || p.job === "legend") && (base = clubs2.length ? "\u66FE\u6267\u638C" + clubs2.join("\u3001") : "\u804C\u4E1A\u6559\u5934\u51FA\u8EAB"), Array.isArray(p.careerPath) && p.careerPath.length >= 2 && (base += (base ? " \xB7 " : "") + "\u751F\u6DAF\u8F68\u8FF9\uFF1A" + p.careerPath.join(" \u2192 ")), cleanText(base);
}
function deriveCoachProfile(p, fallbackClub = 0) {
  if (p?.attributes) {
    let level = (p.attributes[9] ?? 5) >= 8 || (p.fame || 0) >= 75 ? 2 : 1, pr = p.preferences || {}, style = hash(p.id || "c") % 6;
    return (pr.xRisk ?? 0) >= 1 ? style = 5 : (pr.xAttack ?? 0) >= 1 ? style = 1 : (pr.xBall ?? 0) <= -1 ? style = 3 : (pr.xAttack ?? 0) <= -1 && (style = 4), { level, style, preferredFormation: formationForStyle(style, hash(p.id || "c")) };
  }
  return profile(fallbackClub);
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
function pushBuzzSafe(s2, item) {
  s2.buzz ??= [], s2.buzzSeq = (s2.buzzSeq || 0) + 1, s2.buzz.unshift({
    id: "bz-" + s2.season + "-" + s2.buzzSeq,
    day: s2.day ?? -7,
    kind: item.kind || "media",
    author: cleanText(item.author || "\u4F53\u575B\u98CE\u5411\u6807"),
    tag: cleanText(item.tag || "\u8DB3\u575B\u52A8\u6001"),
    text: cleanText(item.text || ""),
    uid: item.uid || null,
    club: Number.isInteger(item.club) ? item.club : null
  }), s2.buzz.length > 24 && (s2.buzz = s2.buzz.slice(0, 24));
}
function pushCeremony(s2, obj) {
  s2.ceremonies ??= [], !s2.ceremonies.some((x) => x.id === obj.id) && (s2.ceremonies.push(obj), s2.ceremonies.length > 5 && (s2.ceremonies = s2.ceremonies.slice(-5)));
}
function rollAptitude(id2, seed) {
  return 4 + hash(id2 + "/apt/" + seed) % 7;
}
function createCareerStaff(s2, roleIdx, level, keySuffix = "", opts3 = {}) {
  let w = s2.world;
  w.sequence = (w.sequence || 0) + 1;
  let seq = w.sequence, sid = "staffp-" + roleIdx + "-" + s2.season + "-" + seq + (keySuffix ? "_" + String(keySuffix).replace(/[^A-Za-z0-9_-]/g, "") : ""), rng2 = seeded(hash(sid + "/" + w.seed)), name = uniqueName(w, sid + "/" + w.seed), origin = roleIdx === 3 ? "pro" : opts3.origin || "pro", formerClubs = Array.isArray(opts3.formerClubs) ? opts3.formerClubs.filter((c) => Number.isInteger(c) && c >= 0 && c < 10).slice(-3) : [], trait = opts3.trait || (origin === "player" ? roleIdx === 1 ? "network" : "oldguard" : roleIdx === 1 ? "network" : formerClubs.length ? "exclub" : "academy"), lvl = clamp(Math.round(level || 4), 1, 10), bornYear = 2025 + s2.season - (origin === "player" ? 38 + Math.floor(rng2() * 8) : 32 + Math.floor(rng2() * 20)), p = {
    id: sid,
    name,
    job: "staff",
    role: roleIdx,
    level: lvl,
    club: null,
    born: bornYear + "-01-01",
    nationality: "\u4E2D\u56FD",
    portrait: [Math.floor(rng2() * 2), 1 + Math.floor(rng2() * 16)],
    origin,
    formerClubs,
    trait,
    honours: opts3.honours || [],
    fame: opts3.fame ?? 26 + lvl * 5 + (origin === "player" ? 12 : 0),
    careerAptitude: opts3.careerAptitude ?? rollAptitude(sid, w.seed),
    careerPath: origin === "player" && opts3.formerPos ? [cleanText(opts3.formerPos), STAFF_TITLES[roleIdx]] : [STAFF_TITLES[roleIdx]],
    careerSwitches: 0,
    life: []
  };
  if (opts3.formerPos && (p.formerPos = opts3.formerPos), w.people[sid] = p, formerClubs.length) {
    let fc = formerClubs[0];
    pushLife(p, Math.max(0, s2.season - 1), 0, "\u66FE\u5728" + clubName(fc) + "\u62C5\u4EFB" + STAFF_TITLES[roleIdx]);
    let vet = w.clubs[fc]?.shirts?.find((uid) => w.people[uid] && !isKeeper(w.people[uid]));
    vet && link(s2, sid, vet, 20, "\u524D\u4E1C\u5BB6\u5171\u4E8B\u4E4B\u8C0A");
  } else
    pushLife(p, s2.season, s2.day ?? -7, origin === "player" ? "\u9000\u5F79\u540E\u53D6\u5F97\u804C\u4E1A\u8D44\u683C\u8FDB\u5165\u6C5F\u6E56\u5F85\u8058\u6C60" : "\u79D1\u73ED\u51FA\u8EAB\u8FDB\u5165\u8DB3\u575B\u804C\u4E1A\u5F85\u8058\u6C60");
  return p;
}
function ensureRoleCandidates(s2, roleIdx, minCount = 3) {
  let w = s2.world;
  w.staffPool ??= [];
  let cur = w.staffPool.filter((id2) => w.people[id2]?.job === "staff" && w.people[id2].role === roleIdx && w.people[id2].club == null), guard = 0;
  for (; cur.length < minCount && guard++ < 5; ) {
    let rng2 = seeded(hash(w.seed + "/pool/" + roleIdx + "/" + s2.season + "/" + cur.length + "/" + (w.sequence || 0))), fc = rng2() < 0.65 ? Math.floor(rng2() * 10) : null, lvl = 3 + Math.floor(rng2() * 5), st = createCareerStaff(s2, roleIdx, lvl, "r" + guard, { origin: "pro", formerClubs: fc != null ? [fc] : [] });
    w.staffPool.push(st.id), cur.push(st.id);
  }
  return cur;
}
function ensureJianghuWorld(s2) {
  let w = s2?.world;
  if (!w) return;
  w.pundits ??= [], w.staffPool ??= [], w.coachPool ??= [], w.alumni ??= {}, w.bonds ??= {}, w.changes ??= [];
  for (let t of w.clubs) {
    t.records ??= {
      topGoals: { uid: null, name: "\u521D\u4EE3\u7EAA\u5F55", val: 16, season: 0 },
      topApps: { uid: null, name: "\u521D\u4EE3\u7EAA\u5F55", val: 32, season: 0 },
      seasonGoals: { uid: null, name: "\u521D\u4EE3\u7EAA\u5F55", val: 10, season: 0 },
      biggestWin: { diff: 3, score: "3\u20130", opp: CLUB_NAMES[(t.id + 5) % 10], season: 0 },
      winStreak: { val: 4, season: 0 }
    }, t.clubTotals ??= {}, t.legends ??= [], t.curStreak ??= 0;
    let boss = w.people[t.boss];
    boss && (boss.portrait ??= [t.id % 2, 1 + (t.id * 3 + 2) % 16], boss.life ??= [], boss.honours ??= [], boss.formerClubs ??= [], boss.origin ??= "coach", boss.careerAptitude ??= rollAptitude(boss.id, w.seed), boss.careerPath ??= boss.origin === "player" ? [boss.formerPos || "\u7403\u5458", "\u4E3B\u5E05"] : ["\u4E3B\u5E05"], boss.human ? boss.fame = s2.manager?.prestige || 30 : Number.isFinite(boss.fame) || (boss.fame = 44 + t.id * 11 % 44));
    for (let [i, m] of (t.staff || []).entries()) {
      let ref = w.people[m.id] || m;
      if (w.people[ref.id] = ref, ref.job = "staff", ref.role = i, ref.club = t.id, ref.level = clamp(Number(ref.level) || 2, 1, 10), ref.portrait ??= [(t.id + i) % 2, 1 + (t.id * 5 + i * 3) % 16], ref.born ??= 1974 + (t.id * 7 + i * 5) % 22 + "-01-01", ref.honours ??= [], ref.life ??= [], ref.careerAptitude ??= rollAptitude(ref.id, w.seed), i === 3 ? ref.origin ??= "pro" : ref.origin ??= hash(ref.id) % 4 === 0 ? "player" : "pro", !Array.isArray(ref.formerClubs))
        if (hash(ref.id + "fc") % 2 === 0) {
          let prevC = (t.id + 3 + i * 2) % 10;
          ref.formerClubs = prevC !== t.id ? [prevC] : [];
        } else
          ref.formerClubs = [];
      if (ref.trait || (ref.trait = ref.origin === "player" ? i === 1 ? "network" : "oldguard" : i === 1 ? "network" : ref.formerClubs.length ? "exclub" : "academy"), ref.careerPath ??= ref.origin === "player" ? [ref.formerPos || "\u7403\u5458", STAFF_TITLES[i]] : [STAFF_TITLES[i]], Number.isFinite(ref.fame) || (ref.fame = 28 + ref.level * 5 + (ref.origin === "player" ? 10 : 0)), !ref.life.length)
        if (ref.formerClubs.length) {
          let pc = ref.formerClubs[0];
          pushLife(ref, 1, -7, "\u66FE\u4EFB" + clubName(pc) + STAFF_TITLES[i] + "\uFF0C\u540E\u8F6C\u6295" + clubName(t.id));
          let vet = w.clubs[pc]?.shirts?.find((uid) => w.people[uid] && !isKeeper(w.people[uid]));
          vet && bond(s2, ref.id, vet) === 50 && link(s2, ref.id, vet, 20, "\u524D\u4E1C\u5BB6\u5171\u4E8B\u4E4B\u8C0A");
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
          b.fame = s2.manager?.prestige || 30, b.careerPath = ["\u4E3B\u5E05"], b.life = [[1, -7, "\u6B63\u5F0F\u6267\u638C" + t.name + "\u6559\u97AD\uFF0C\u8E0F\u5165\u8DB3\u575B\u6C5F\u6E56", null]];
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
      let st = createCareerStaff(s2, sp.role, sp.level, "seed" + idx, sp);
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
  for (let r = 0; r < 5; r++) ensureRoleCandidates(s2, r, w.staffPool.filter((id2) => w.people[id2]?.role === r).length < 2 ? 2 : targetMin);
}
function hireFromStaffPool(s2, clubId, roleIdx, candId = null) {
  ensureJianghuWorld(s2);
  let w = s2.world, t = w.clubs[clubId], avail = ensureRoleCandidates(s2, roleIdx, 3), pickedId = candId && avail.includes(candId) ? candId : avail.slice().sort((a, b) => (w.people[b]?.level || 0) - (w.people[a]?.level || 0) || (w.people[b]?.fame || 0) - (w.people[a]?.fame || 0))[0], cand = w.people[pickedId], old = w.people[t.staff[roleIdx]?.id] || t.staff[roleIdx];
  if (old && old.id !== cand.id) {
    old.job = "staff", old.role = roleIdx, old.club = null, old.formerClubs = [.../* @__PURE__ */ new Set([...old.formerClubs || [], clubId])].slice(-4), old.origin === "pro" && old.trait === "academy" && old.formerClubs.length && (old.trait = "exclub");
    let vets = t.shirts.map((uid) => w.people[uid]).filter((p) => p && !isKeeper(p)).slice(0, 2);
    for (let vp of vets)
      bond(s2, old.id, vp.id) === 50 && link(s2, old.id, vp.id, 16, "\u524D\u4E1C\u5BB6\u5171\u4E8B\u4E4B\u8C0A");
    pushLife(old, s2.season, s2.day ?? -7, "\u5378\u4EFB" + clubName(clubId) + STAFF_TITLES[roleIdx] + "\uFF0C\u8FDB\u5165\u5F85\u8058\u6C60"), w.staffPool.includes(old.id) || w.staffPool.unshift(old.id);
  }
  return w.staffPool = w.staffPool.filter((id2) => id2 !== cand.id), cand.job = "staff", cand.role = roleIdx, cand.level = clamp(Number(cand.level) || 3, 1, 10), cand.club = clubId, delete w.contracts[cand.id], t.staff[roleIdx] = cand, pushLife(cand, s2.season, s2.day ?? -7, "\u53D7\u8058\u51FA\u4EFB" + clubName(clubId) + STAFF_TITLES[roleIdx]), ensureRoleCandidates(s2, roleIdx, 2), { cand, old };
}
var staffHireCost = (cand) => 350 + clamp(cand?.level || 3, 1, 10) * 70;
function userHireStaff(s2, roleIdx, candId) {
  if (s2.draft?.active) return { ok: !1, reason: "\u8BF7\u5148\u5B8C\u6210\u65B0\u79C0\u9009\u79C0" };
  if (!Number.isInteger(roleIdx) || roleIdx < 0 || roleIdx > 4) return { ok: !1, reason: "\u804C\u5458\u5C97\u4F4D\u65E0\u6548" };
  let w = s2.world, t = w.clubs[s2.club], cand = w.people[candId];
  if (!cand || !w.staffPool?.includes(candId) || cand.role !== roleIdx) return { ok: !1, reason: "\u8BE5\u4EBA\u9009\u5DF2\u4E0D\u5728\u5F85\u8058\u6C60\u4E2D" };
  let cost = staffHireCost(cand), curStaff = w.people[t.staff[roleIdx]?.id] || t.staff[roleIdx], wageDelta = staffWeeklyWage(cand) - staffWeeklyWage(curStaff);
  if (!canAffordWithWage(s2, s2.club, cost, wageDelta)) return { ok: !1, reason: "\u5F53\u524D\u53EF\u81EA\u7531\u652F\u914D\u8D44\u91D1\u4E0D\u8DB3\uFF08\u8058\u91D1\u9700 " + (cost / 10).toFixed(1) + " \u4E07\uFF0C\u5E76\u987B\u9884\u7559\u540E\u7EED\u53D1\u85AA\uFF09" };
  if (!spendClubCash(s2, s2.club, "staff_ops", "\u8058\u4EFB" + STAFF_TITLES[roleIdx] + " \xB7 " + cand.name, cost).ok) return { ok: !1, reason: "\u91D1\u5E93\u73B0\u91D1\u4E0D\u8DB3" };
  let { old } = hireFromStaffPool(s2, s2.club, roleIdx, candId);
  t.spent = (t.spent || 0) + cost;
  let traitLabel = TRAIT_META[cand.trait]?.[0] || "\u4E13\u624D";
  s2.requests.push({
    id: candId,
    action: "hire",
    points: 0,
    out: old?.id || "",
    window: s2.day < 0 ? 1 : 2,
    day: s2.day,
    title: "\u8058\u4EFB" + STAFF_TITLES[roleIdx] + " \xB7 " + cand.name,
    ok: !0,
    amount: cost,
    detail: "\u7531\u6C5F\u6E56\u5F85\u4E1A\u6C60\u8058\u5165\uFF08\u6C34\u5E73 " + cand.level + " \xB7 " + traitLabel + " \xB7 \u5468\u85AA " + (staffWeeklyWage(cand) / 10).toFixed(1) + " \u4E07\uFF09\uFF0C\u63A5\u66FF" + (old?.name || "\u524D\u4EFB")
  }), eventLog(s2, s2.club, "\u804C\u5458", candId, "\u51FA\u4EFB" + STAFF_TITLES[roleIdx] + "\uFF08\u63A5\u66FF" + (old?.name || "\u524D\u4EFB") + "\uFF09");
  let bzText = cand.origin === "player" ? "\u6614\u65E5\u7EFF\u8335\u540D\u5C06" + cand.name + "\u8DE8\u754C\u53D1\u5149\uFF0C\u6B63\u5F0F\u53D7\u8058\u51FA\u4EFB" + t.name + STAFF_TITLES[roleIdx] + "\uFF01" : cand.formerClubs?.length ? "\u66FE\u5728" + cand.formerClubs.map(clubName).join("\u3001") + "\u4EFB\u804C\u7684\u8D44\u6DF1" + STAFF_TITLES[roleIdx] + cand.name + "\u52A0\u76DF" + t.name + "\u3002" : t.name + "\u4ECE\u6C5F\u6E56\u5F85\u8058\u6C60\u7B7E\u4E0B" + STAFF_TITLES[roleIdx] + cand.name + "\uFF08\u6C34\u5E73 " + cand.level + "\uFF09\u3002";
  return pushBuzzSafe(s2, { kind: "media", author: "\u4F53\u575B\u98CE\u5411\u6807", tag: "\u6559\u7EC3\u7EC4\u53D8\u52A8", uid: candId, club: s2.club, text: bzText }), { ok: !0, cost, cand, old, detail: "\u5DF2\u8058\u4EFB " + cand.name + " \u51FA\u4EFB" + STAFF_TITLES[roleIdx] + "\uFF08\u82B1\u8D39 " + (cost / 10).toFixed(1) + " \u4E07\uFF09" };
}
function retireDisplacedCoach(s2, oldCoachId, clubId) {
  let w = s2.world, old = w.people[oldCoachId];
  !old || old.human || (delete w.contracts[oldCoachId], old.formerClubs = [.../* @__PURE__ */ new Set([...old.formerClubs || [], clubId])].slice(-5), pushLife(old, s2.season, s2.day ?? 120, "\u5378\u4EFB" + clubName(clubId) + "\u4E3B\u5E05"), w.pundits ??= [], w.coachPool ??= [], (old.fame || 0) >= 70 && w.pundits.length < 10 && hash(old.id + "/" + s2.season) % 3 === 0 ? (old.job = "pundit", old.punditStyle ??= "tactical", old.careerSwitches = (old.careerSwitches || 0) + 1, appendCareerPath(old, "\u8BC4\u8BBA\u5458"), w.pundits.includes(old.id) || w.pundits.unshift(old.id), pushLife(old, s2.season, s2.day ?? 120, "\u53D7\u9080\u8F6C\u4EFB\u7535\u89C6\u89E3\u8BF4\u8BC4\u8BBA\u5609\u5BBE")) : (old.job = "coach", w.coachPool.includes(old.id) || w.coachPool.push(old.id)));
}
function pickNewHeadCoach(s2, clubId, rngKey = "coach") {
  ensureJianghuWorld(s2);
  let w = s2.world, rng2 = seeded(hash(w.seed + "/" + s2.season + "/" + rngKey + "/" + clubId)), availCoaches = (w.coachPool || []).map((id2) => w.people[id2]).filter((p) => p && p.job === "coach" && !w.contracts[p.id] && !p.human), chosen = null;
  if (availCoaches.length)
    availCoaches.sort((a, b) => (b.fame || 45) + rng2() * 14 - ((a.fame || 45) + rng2() * 14)), chosen = availCoaches[0];
  else {
    let promo = (w.staffPool || []).map((id2) => w.people[id2]).filter((p) => p && p.job === "staff" && p.club == null && p.level >= 5).sort((a, b) => b.level * 10 + (b.fame || 0) - (a.level * 10 + (a.fame || 0)))[0];
    promo && (chosen = promo, chosen.profile = deriveCoachProfile(chosen, clubId), chosen.careerSwitches = (chosen.careerSwitches || 0) + 1, appendCareerPath(chosen, "\u4E3B\u5E05"), pushLife(chosen, s2.season, s2.day ?? 120, "\u8DE8\u754C\u51FA\u5C71\u6B63\u5F0F\u6267\u638C\u6559\u97AD"));
  }
  if (!chosen) {
    w.sequence = (w.sequence || 0) + 1;
    let cid = "coach-" + s2.season + "-" + clubId + "-p" + w.sequence;
    chosen = {
      id: cid,
      name: uniqueName(w, cid + "/" + w.seed),
      job: "coach",
      born: 1975 + Math.floor(rng2() * 16) + "-01-01",
      nationality: "\u4E2D\u56FD",
      portrait: [Math.floor(rng2() * 2), 1 + Math.floor(rng2() * 16)],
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
  return w.coachPool = (w.coachPool || []).filter((id2) => id2 !== chosen.id), w.staffPool = (w.staffPool || []).filter((id2) => id2 !== chosen.id), w.pundits = (w.pundits || []).filter((id2) => id2 !== chosen.id), chosen.job = "coach", chosen.club = clubId, chosen.profile ??= deriveCoachProfile(chosen, clubId), w.clubs[clubId].boss = chosen.id, w.contracts[chosen.id] = { club: clubId, wageK: 0, job: "coach" }, pushLife(chosen, s2.season, s2.day ?? 120, "\u51FA\u4EFB" + clubName(clubId) + "\u4E3B\u6559\u7EC3"), chosen;
}
function updateClubMatchRecords(s2, w, f) {
  if (!(!f?.result || !f.lineups))
    for (let c of [f.home, f.away]) {
      let t = s2.world.clubs[c];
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
        if (t.records.biggestWin = { diff, score: gf + "\u2013" + ga, opp: clubName(oppId), season: s2.season }, c === s2.club && diff >= 4) {
          let hl = t.name + gf + "\u2013" + ga + "\u72C2\u80DC" + clubName(oppId) + "\uFF0C\u5237\u65B0\u961F\u53F2\u6700\u5927\u6BD4\u5206\u80DC\u5229\u7EAA\u5F55\uFF01";
          (s2._brokenRecords ??= []).push(hl), pushCeremony(s2, { id: "rec-" + s2.season + "-" + f.id + "-win", kind: "record", season: s2.season, club: c, recTitle: "\u961F\u53F2\u6700\u5927\u6BD4\u5206\u80DC\u5229", holderUid: null, holderName: t.name, newVal: gf + "\u2013" + ga, prevVal, headline: hl });
        }
      }
      if (w.kind === "league" && (t.curStreak = gf > ga ? (t.curStreak || 0) + 1 : 0, t.curStreak > (t.records.winStreak?.val || 0))) {
        let prevVal = (t.records.winStreak.val || 0) + " \u8FDE\u80DC";
        if (t.records.winStreak = { val: t.curStreak, season: s2.season }, c === s2.club && t.curStreak >= 5) {
          let hl = t.name + "\u8C6A\u53D6\u8054\u8D5B " + t.curStreak + " \u8FDE\u80DC\uFF0C\u6253\u7834\u961F\u53F2\u6700\u957F\u8FDE\u80DC\u7EAA\u5F55\uFF01";
          (s2._brokenRecords ??= []).push(hl), pushCeremony(s2, { id: "rec-" + s2.season + "-" + f.id + "-streak", kind: "record", season: s2.season, club: c, recTitle: "\u961F\u53F2\u6700\u957F\u8054\u8D5B\u8FDE\u80DC", holderUid: null, holderName: t.name, newVal: t.curStreak + " \u8FDE\u80DC", prevVal, headline: hl });
        }
      }
      for (let [uid, go, as] of f.lineups[c] || []) {
        let prev = t.clubTotals[uid] || [0, 0, 0];
        prev[0] += 1, prev[1] += go || 0, prev[2] += as || 0, t.clubTotals[uid] = prev;
        let pl = s2.world.people[uid];
        pl && (pl.impression = (pl.impression || 0) + 1 + (go || 0) * 2 + (as || 0));
        let nm = pl?.name || "\u7403\u5458";
        if (prev[0] > (t.records.topApps?.val || 0)) {
          let prevHolder = t.records.topApps.uid, prevVal = t.records.topApps.name + "\uFF08" + t.records.topApps.val + " \u573A\uFF09";
          if (t.records.topApps = { uid, name: nm, val: prev[0], season: s2.season }, c === s2.club && prev[0] >= 33 && (prevHolder !== uid || prev[0] === 33)) {
            let hl = nm + "\u4E3A" + t.name + "\u51FA\u6218\u8FBE " + prev[0] + " \u573A\uFF0C\u767B\u9876\u961F\u53F2\u51FA\u573A\u738B\uFF01";
            (s2._brokenRecords ??= []).push(hl), pushCeremony(s2, { id: "rec-" + s2.season + "-" + f.id + "-apps", kind: "record", season: s2.season, club: c, recTitle: "\u961F\u53F2\u603B\u51FA\u573A\u738B", holderUid: uid, holderName: nm, newVal: prev[0] + " \u573A", prevVal, headline: hl });
          }
        }
        if (prev[1] > (t.records.topGoals?.val || 0)) {
          let prevHolder = t.records.topGoals.uid, prevVal = t.records.topGoals.name + "\uFF08" + t.records.topGoals.val + " \u7403\uFF09";
          if (t.records.topGoals = { uid, name: nm, val: prev[1], season: s2.season }, c === s2.club && prev[1] >= 17 && (prevHolder !== uid || prev[1] === 17)) {
            let hl = nm + "\u5728" + t.name + "\u7D2F\u8BA1\u6253\u5165 " + prev[1] + " \u7403\uFF0C\u767B\u9876\u961F\u53F2\u5C04\u624B\u738B\uFF01";
            (s2._brokenRecords ??= []).push(hl), pushCeremony(s2, { id: "rec-" + s2.season + "-" + f.id + "-goals", kind: "record", season: s2.season, club: c, recTitle: "\u961F\u53F2\u603B\u5C04\u624B\u738B", holderUid: uid, holderName: nm, newVal: prev[1] + " \u7403", prevVal, headline: hl });
          }
        }
        let sg = s2.stats[uid]?.goals || 0;
        if (sg > (t.records.seasonGoals?.val || 0)) {
          let prevHolder = t.records.seasonGoals.uid, prevVal = t.records.seasonGoals.name + "\uFF08" + t.records.seasonGoals.val + " \u7403\uFF09";
          if (t.records.seasonGoals = { uid, name: nm, val: sg, season: s2.season }, c === s2.club && sg >= 11 && (prevHolder !== uid || sg === 11)) {
            let hl = nm + "\u5355\u5B63\u72C2\u8F70 " + sg + " \u7403\uFF0C\u6253\u7834" + t.name + "\u5355\u5B63\u8FDB\u7403\u7EAA\u5F55\uFF01";
            (s2._brokenRecords ??= []).push(hl), pushCeremony(s2, { id: "rec-" + s2.season + "-" + f.id + "-sg", kind: "record", season: s2.season, club: c, recTitle: "\u5355\u5B63\u4E2A\u4EBA\u6700\u9AD8\u8FDB\u7403", holderUid: uid, holderName: nm, newVal: sg + " \u7403", prevVal, headline: hl });
          }
        }
      }
    }
}
function settleSeasonHonours(s2, rows, cupChamp) {
  ensureJianghuWorld(s2);
  let w = s2.world, rankOf = new Map(rows.map((r, i) => [r.club, i + 1])), gaOf = new Map(rows.map((r) => [r.club, r.ga])), cs = {};
  for (let wk of s2.weeks)
    for (let f of wk.games)
      if (!(!f.result || !f.lineups)) {
        if (f.result.away === 0) for (let [uid] of f.lineups[f.home] || []) cs[uid] = (cs[uid] || 0) + 1;
        if (f.result.home === 0) for (let [uid] of f.lineups[f.away] || []) cs[uid] = (cs[uid] || 0) + 1;
      }
  let candidates = [];
  for (let t of w.clubs)
    for (let uid of t.shirts) {
      let p = w.people[uid], st = s2.stats[uid];
      !p || !st || !st.games || candidates.push({ uid, p, grp: group2(p), club: t.id, games: st.games, goals: st.goals || 0, assists: st.assists || 0, cs: cs[uid] || 0, rank: rankOf.get(t.id) || 10, ga: gaOf.get(t.id) || 99 });
    }
  let winners = [], pickTop = (code, label2, list3, cmp, detailFn) => {
    if (!list3.length) return;
    let top = list3.slice().sort(cmp)[0];
    top && winners.push({ code, label: label2, uid: top.uid, name: top.p.name, club: top.club, detail: cleanText(detailFn(top)) });
  };
  pickTop("boot", "\u8054\u8D5B\u91D1\u9774", candidates, (a, b) => b.goals - a.goals || b.assists - a.assists || a.games - b.games || a.rank - b.rank, (x) => x.goals + " \u7403 " + x.assists + " \u52A9"), pickTop("assist", "\u52A9\u653B\u738B", candidates, (a, b) => b.assists - a.assists || b.goals - a.goals || a.games - b.games || a.rank - b.rank, (x) => x.assists + " \u52A9 " + x.goals + " \u7403"), pickTop("glove", "\u91D1\u624B\u5957", candidates.filter((x) => isKeeper(x.p)), (a, b) => b.cs - a.cs || a.ga - b.ga || b.games - a.games, (x) => "\u96F6\u5C01 " + x.cs + " \u573A");
  let rookies = candidates.filter((x) => years(s2, x.p) <= 21 && x.games >= 4), rookiePool = rookies.length ? rookies : candidates.slice().sort((a, b) => years(s2, a.p) - years(s2, b.p)).slice(0, 8);
  pickTop("rookie", "\u6700\u4F73\u65B0\u79C0", rookiePool, (a, b) => b.goals * 3 + b.assists * 2.4 + b.cs * 1.6 + rating(b.p) * 0.25 - (a.goals * 3 + a.assists * 2.4 + a.cs * 1.6 + rating(a.p) * 0.25), (x) => years(s2, x.p) + " \u5C81 \xB7 " + x.goals + " \u7403 " + x.assists + " \u52A9"), pickTop("mvp", "\u5E74\u5EA6MVP", candidates, (a, b) => {
    let sa = a.goals * 3.2 + a.assists * 2.4 + (isKeeper(a.p) ? a.cs * 2.2 : 0) + (11 - a.rank) * 1.2 + (cupChamp === a.club ? 3 : 0);
    return b.goals * 3.2 + b.assists * 2.4 + (isKeeper(b.p) ? b.cs * 2.2 : 0) + (11 - b.rank) * 1.2 + (cupChamp === b.club ? 3 : 0) - sa;
  }, (x) => x.goals + " \u7403 " + x.assists + " \u52A9");
  let bestXI = [], pickGroup = (g, count, scoreFn, roleLabel, detailFn) => {
    let picked = candidates.filter((x) => x.grp === g).sort((a, b) => scoreFn(b) - scoreFn(a)).slice(0, count);
    for (let x of picked)
      bestXI.push({ posGroup: g, roleLabel, uid: x.uid, name: x.p.name, club: x.club, detail: cleanText(detailFn(x)) });
  };
  pickGroup(0, 1, (x) => x.cs * 3.5 + x.games * 0.6 + (11 - x.rank) * 1.2 - x.ga * 0.25 + rating(x.p) * 0.15, "\u95E8\u5C06", (x) => "\u96F6\u5C01 " + x.cs + " \u573A"), pickGroup(1, 4, (x) => x.cs * 2.2 + x.goals * 3.2 + x.assists * 2.5 + x.games * 0.7 + (11 - x.rank) * 1.3 + rating(x.p) * 0.18, "\u540E\u536B", (x) => x.cs + " \u96F6\u5C01 \xB7 " + x.goals + " \u7403 " + x.assists + " \u52A9"), pickGroup(2, 3, (x) => x.goals * 3 + x.assists * 3.2 + x.games * 0.7 + (11 - x.rank) * 1.2 + rating(x.p) * 0.18, "\u4E2D\u573A", (x) => x.goals + " \u7403 " + x.assists + " \u52A9"), pickGroup(3, 3, (x) => x.goals * 3.6 + x.assists * 2.4 + x.games * 0.6 + (11 - x.rank) * 1.1 + rating(x.p) * 0.15, "\u524D\u950B", (x) => x.goals + " \u7403 " + x.assists + " \u52A9"), s2.seasonBestXI = bestXI, s2.seasonAwards = winners;
  let clubAwardCount = new Array(10).fill(0), xiCount = new Array(10).fill(0), ownPrestigeAward = 0;
  for (let aw of winners) {
    let p = w.people[aw.uid], t = w.clubs[aw.club];
    if (!p || !t) continue;
    clubAwardCount[aw.club]++, (p.honours ??= []).push({ season: s2.season, code: aw.code, label: aw.label, club: aw.club }), p.impression = (p.impression || 0) + 25, memory(s2, aw.uid, "\u8363\u81BA\u7B2C " + s2.season + " \u8D5B\u5B63" + aw.label + "\uFF08" + aw.detail + "\uFF09"), aw.code === "mvp" || aw.code === "boot" ? t.fanHeat = clamp((t.fanHeat ?? 60) + 2, 25, 100) : t.fanHeat = clamp((t.fanHeat ?? 60) + 1, 25, 100);
    let fameGain = aw.code === "mvp" ? 12 : aw.code === "boot" ? 9 : 7;
    p.fame = Math.max(p.fame || 20, Math.max(20, rating(p) - 24)) + fameGain, aw.club === s2.club && (aw.code === "rookie" && s2.life?.rep && (s2.life.rep.youth = clamp((s2.life.rep.youth || 0) + 2, -10, 10)), ["mvp", "boot", "rookie"].includes(aw.code) && ownPrestigeAward++);
  }
  for (let x of bestXI) {
    let p = w.people[x.uid];
    p && (xiCount[x.club]++, (p.honours ??= []).push({ season: s2.season, code: "xi", label: "\u6700\u4F73\u9635\u5BB9", club: x.club }), p.fame = Math.max(p.fame || 20, Math.max(20, rating(p) - 24)) + 4, p.impression = (p.impression || 0) + 18, memory(s2, x.uid, "\u5165\u9009\u7B2C " + s2.season + " \u8D5B\u5B63\u8DB3\u575B\u6700\u4F73\u9635\u5BB9\uFF08" + x.detail + "\uFF09"));
  }
  for (let t of w.clubs) {
    xiCount[t.id] >= 2 && (t.fanHeat = clamp((t.fanHeat ?? 60) + 1, 28, 98));
    let honorsN = (clubAwardCount[t.id] || 0) + (xiCount[t.id] || 0);
    t.seasonHonorsCount = honorsN;
  }
  s2.manager.clubStreak = (s2.manager.clubStreak || 0) + 1;
  let pDelta = 0, prevLeague = s2.history.at(-1)?.league;
  if (rows[0].club === s2.club && s2.manager.awards.some((a) => a.id === "champ") && (pDelta += 3), prevLeague === s2.club && rows[0].club === s2.club && (pDelta += 2), cupChamp === s2.club && s2.manager.awards.some((a) => a.id === "cup") && (pDelta += 2), pDelta += Math.min(2, ownPrestigeAward), xiCount[s2.club] >= 2 && (pDelta += 1), s2.manager.clubStreak > 0 && s2.manager.clubStreak % 3 === 0) {
    pDelta += 4;
    let first2 = !s2.manager.awards.some((a) => a.id === "loyalty");
    s2.manager.journal.push({ season: s2.season, id: "loyalty", detail: "\u8FDE\u7EED\u6267\u6559" + w.clubs[s2.club].name + "\u6EE1 " + s2.manager.clubStreak + " \u4E2A\u8D5B\u5B63\uFF0C\u8D62\u5F97\u5708\u5185\u656C\u91CD", fixture: "", first: first2 }), first2 && s2.manager.awards.push({ season: s2.season, id: "loyalty", amount: 4, choice: "prestige" }), w.people[w.managerId] && pushLife(w.people[w.managerId], s2.season, 126, "\u8FDE\u7EED\u6267\u6559" + w.clubs[s2.club].name + "\u6EE1 " + s2.manager.clubStreak + " \u5B63\uFF0C\u83B7\u300C\u575A\u5B88\u4E00\u57CE\u300D\u8D5E\u8A89");
  }
  s2.manager.prestige = Math.max(30, s2.manager.prestige + pDelta), w.people[w.managerId] && (w.people[w.managerId].fame = s2.manager.prestige);
  for (let t of w.clubs) {
    let place = rankOf.get(t.id) || 10;
    for (let uid of t.shirts) {
      let p = w.people[uid];
      if (!p) continue;
      let st = s2.stats[uid], gain2 = 0;
      place === 1 && (st?.games || 0) >= 8 && (gain2 += 6), cupChamp === t.id && (st?.games || 0) >= 2 && (gain2 += 3), p.fame = Math.max(p.fame || 20, Math.max(20, rating(p) - 24)) + gain2;
    }
    let boss = w.people[t.boss];
    if (!boss) continue;
    if (boss.human) {
      boss.fame = s2.manager.prestige, place === 1 && (boss.honours ??= []).push({ season: s2.season, code: "champ", label: "\u8054\u8D5B\u51A0\u519B", club: t.id }), cupChamp === t.id && (boss.honours ??= []).push({ season: s2.season, code: "cup", label: "\u676F\u8D5B\u51A0\u519B", club: t.id }), s2.best === t.id && (boss.honours ??= []).push({ season: s2.season, code: "best", label: "\u6700\u4F73\u6559\u7EC3", club: t.id });
      continue;
    }
    let gain = 0;
    if (place === 1 ? gain += 14 + (prevLeague === t.id ? 5 : 0) : place <= 3 && (gain += 4), cupChamp === t.id && (gain += 7), s2.best === t.id && (gain += 8), powerRank(s2, t.id) - place >= 3 && (gain += 4), gain += clubAwardCount[t.id] * 2, boss.fame = (boss.fame || 32) + gain, place === 1 && (boss.honours ??= []).push({ season: s2.season, code: "champ", label: "\u8054\u8D5B\u51A0\u519B", club: t.id }), cupChamp === t.id && (boss.honours ??= []).push({ season: s2.season, code: "cup", label: "\u676F\u8D5B\u51A0\u519B", club: t.id }), s2.best === t.id && (boss.honours ??= []).push({ season: s2.season, code: "best", label: "\u6700\u4F73\u6559\u7EC3", club: t.id }), gain >= 8 && pushLife(boss, s2.season, 126, "\u6267\u6559" + t.name + "\u65A9\u83B7\u7B2C " + place + " \u540D" + (cupChamp === t.id ? "\u5E76\u6367\u676F" : "") + "\uFF0C\u603B\u5A01\u671B\u5347\u81F3 " + fmtPrestige(boss.fame)), place <= 3)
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
    pushBuzzSafe(s2, { kind: "media", author: "\u8DB3\u575B\u98CE\u5411\u6807", tag: "\u5B63\u672B\u9881\u5956", text: "\u3010\u5E74\u5EA6\u8363\u8A89\u699C\u3011" + (mvp ? clubName(mvp.club) + "\u7684" + mvp.name + "\u8363\u81BA\u5E74\u5EA6MVP\uFF0C" : "") + (boot ? boot.name + "\u6458\u5F97\u91D1\u9774\uFF08" + boot.detail + "\uFF09\uFF01" : "") }), pushCeremony(s2, {
      id: "gala-" + s2.season,
      kind: "awards_gala",
      season: s2.season,
      leagueChamp: rows[0].club,
      cupChamp,
      bestCoachClub: s2.best,
      bestCoachName: cleanText(w.people[w.clubs[s2.best]?.boss]?.name || ""),
      awards: winners,
      bestXI
    });
  }
}
function transitionRetiringPlayer(s2, p, lastClubId = null, forceRole = null) {
  if (!p || !s2.world.people[p.id]) return "missing";
  let w = s2.world, managerId = w.managerId, rel = rel5(s2, p.id, managerId), cTotals = lastClubId != null ? w.clubs[lastClubId]?.clubTotals?.[p.id] : null, cApps = cTotals?.[0] || 0, cGoals = cTotals?.[1] || 0;
  if (lastClubId != null && (cApps >= 24 || (p.honours?.length || 0) > 0 || rating(p) >= 79)) {
    let t = w.clubs[lastClubId];
    if (t.legends ??= [], t.legends.some((x) => x.id === p.id) || (t.legends.push({ id: p.id, name: p.name, pos: p.primaryPos, portrait: p.portrait, retired: s2.season, honours: honourText(p), apps: cApps, goals: cGoals }), t.legends.sort((a2, b) => b.honours.length - a2.honours.length || b.apps - a2.apps), t.legends.length > 12 && (t.legends = t.legends.slice(0, 12))), lastClubId === s2.club && rel >= 1) {
      let recYouth = w.clubs.flatMap((cl) => cl.youth || []).filter((id2) => w.people[id2] && group2(w.people[id2]) === group2(p)).sort((a2, b) => rating(w.people[b]) - rating(w.people[a2]))[0];
      recYouth && (s2.draftWatch ??= [], s2.draftWatch.includes(recYouth) || s2.draftWatch.push(recYouth)), note(s2, "farewell-" + p.id, p.name + " \xB7 \u529F\u52CB\u6302\u9774\u544A\u522B", p.name + "\u6B63\u5F0F\u7ED3\u675F\u7403\u5458\u751F\u6DAF\uFF0C\u5165\u9009\u672C\u961F\u529F\u52CB\u5802\u3002\u4E34\u522B\u524D\u4ED6\u5411\u4F60\u91CD\u70B9\u4E3E\u8350\u4E86\u9752\u5E74\u961F\u65B0\u82D7" + (recYouth ? "\u300C" + w.people[recYouth].name + "\u300D\uFF08\u5DF2\u81EA\u52A8\u6807 \u2605 \u5173\u6CE8\uFF09" : "") + "\uFF0C\u5E76\u613F\u7EE7\u7EED\u5728\u8DB3\u575B\u6C5F\u6E56\u4E3A\u4F60\u52A9\u5A01\u3002");
    }
  }
  if (lastClubId == null && !p.debut && !p.life?.length && !p.honours?.length && Math.abs(rel) === 0)
    return delete w.people[p.id], delete w.contracts[p.id], "retired";
  let curRating = p.attributes ? rating(p) : 60;
  p.origin = "player", p.playerPeak = Math.max(p.playerPeak || 0, curRating), p.formerPos = p.primaryPos || p.formerPos || "\u7403\u5458", p.retired = s2.season, p.formerClubs = [.../* @__PURE__ */ new Set([...p.formerClubs || [], ...lastClubId != null ? [lastClubId] : []])].slice(-4), p.careerAptitude ??= rollAptitude(p.id, w.seed), p.careerPath = [cleanText(p.formerPos)], p.careerSwitches = 0, p.fame = Math.max(p.fame || 35, Math.max(30, curRating - 20) + (p.honours?.length || 0) * 10), delete w.contracts[p.id];
  let rng2 = seeded(hash(p.id + "/second/" + s2.season + "/" + w.seed)), allyCount = Object.keys(w.bonds).filter((k) => (k.startsWith(p.id + "/") || k.endsWith("/" + p.id)) && w.bonds[k] >= 65).length, a = p.attributes || [5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5], choices = [
    { key: "coach", w: ((a[9] || 5) >= 8 ? 32 : 12) + ((a[3] || 5) >= 7 ? 14 : 0) + ((p.honours?.length || 0) >= 1 ? 12 : 0) + rng2() * 36 },
    { key: "pundit", w: ((p.honours?.length || 0) >= 1 ? 26 : 12) + (Math.abs(rel) >= 1 ? 18 : 0) + ((p.preferences?.xObey ?? 0) <= -1 ? 14 : 0) + (w.pundits.length < 5 ? 20 : 0) + rng2() * 36 },
    { key: "staff0", w: ((a[3] || 5) + (a[9] || 5) >= 13 ? 26 : 12) + rng2() * 35 },
    { key: "staff1", w: (allyCount >= 2 ? 22 : 10) + ((p.aim ?? 2) <= 1 ? 18 : 0) + rng2() * 35 },
    { key: "staff2", w: (Math.max(a[5] || 0, a[6] || 0, a[7] || 0, a[11] || 0) >= 8 ? 24 : 11) + rng2() * 35 },
    { key: "staff3", w: ((a[9] || 5) >= 6 ? 16 : 10) + ((p.preferences?.xObey ?? 0) >= 1 ? 12 : 0) + rng2() * 35 },
    // Sports medicine doctor!
    { key: "staff4", w: ((a[0] || 5) + (a[2] || 5) >= 14 ? 24 : 11) + rng2() * 35 }
  ], pick3 = forceRole || choices.sort((u, v) => v.w - u.w)[0].key;
  if (w.pundits ??= [], w.coachPool ??= [], w.staffPool ??= [], pick3 === "coach")
    return p.job = "coach", p.profile = deriveCoachProfile(p, lastClubId ?? 0), w.coachPool.includes(p.id) || w.coachPool.push(p.id), appendCareerPath(p, "\u4E3B\u5E05"), pushLife(p, s2.season, s2.day ?? -7, "\u6302\u9774\u540E\u8003\u53D6\u4E3B\u6559\u7EC3\u6267\u7167\uFF0C\u5F85\u547D\u51FA\u5C71\u5F00\u542F\u7B2C\u4E8C\u4EBA\u751F"), eventLog(s2, lastClubId ?? s2.club, "\u8F6C\u578B", p.id, "\u6302\u9774\u8F6C\u578B\u4E3B\u6559\u7EC3\uFF0C\u5F85\u547D\u51FA\u5C71"), pushBuzzSafe(s2, { kind: "media", author: "\u8DB3\u575B\u98CE\u5411\u6807", tag: "\u540D\u5BBF\u52A8\u5411", uid: p.id, club: lastClubId, text: p.name + "\u6B63\u5F0F\u6302\u9774\u8F6C\u578B\u4E3B\u6559\u7EC3\uFF0C\u968F\u65F6\u51C6\u5907\u51FA\u5C71\u6267\u638C\u6559\u97AD\uFF01" }), "coach";
  if (pick3 === "pundit")
    return p.job = "pundit", p.punditStyle = (p.preferences?.xObey ?? 0) <= -1 ? "sharp" : rel >= 1 ? "warm" : "tactical", w.pundits.includes(p.id) || w.pundits.unshift(p.id), appendCareerPath(p, "\u8BC4\u8BBA\u5458"), pushLife(p, s2.season, s2.day ?? -7, "\u9000\u5F79\u540E\u53D7\u9080\u5750\u9547\u7535\u89C6\u89E3\u8BF4\u5E2D\uFF0C\u8F6C\u578B\u7403\u5708\u540D\u5634"), eventLog(s2, lastClubId ?? s2.club, "\u8F6C\u578B", p.id, "\u9000\u5F79\u7B7E\u7EA6\u62C5\u4EFB\u7535\u89C6\u8DB3\u7403\u8BC4\u8BBA\u5458"), pushBuzzSafe(s2, { kind: "media", author: "\u8DB3\u575B\u98CE\u5411\u6807", tag: "\u540D\u5BBF\u52A8\u5411", uid: p.id, club: lastClubId, text: p.name + "\u9000\u5F79\u540E\u6B63\u5F0F\u7B7E\u7EA6\u62C5\u4EFB\u7535\u89C6\u8DB3\u7403\u8BC4\u8BBA\u5458\uFF0C\u65B0\u5B63\u5C06\u5728\u89E3\u8BF4\u5E2D\u8BC4\u70B9\u98CE\u4E91\uFF01" }), "pundit";
  let role = Number(String(pick3).replace("staff", "")) || 0, trait = role === 1 ? "network" : role === 3 ? "academy" : "oldguard";
  p.job = "staff", p.role = role, p.club = null, p.trait = trait, p.level = clamp(Math.round((curRating - 48) / 7) + (p.careerAptitude >= 8 ? 2 : 0), 2, 8), w.staffPool.includes(p.id) || w.staffPool.unshift(p.id), appendCareerPath(p, STAFF_TITLES[role]);
  let bio = role === 3 ? "\u6302\u9774\u540E\u6F5C\u5FC3\u653B\u8BFB\u8FD0\u52A8\u533B\u5B66\u4E0E\u5EB7\u590D\uFF0C\u8003\u53D6\u961F\u533B\u8D44\u683C\u5F00\u542F\u7B2C\u4E8C\u4EBA\u751F\uFF08\u6C34\u5E73 " + p.level + "\uFF09" : "\u6302\u9774\u540E\u8F6C\u578B\u51FA\u4EFB" + STAFF_TITLES[role] + "\uFF08\u6C34\u5E73 " + p.level + " \xB7 " + TRAIT_META[trait][0] + "\uFF09";
  return pushLife(p, s2.season, s2.day ?? -7, bio), eventLog(s2, lastClubId ?? s2.club, "\u8F6C\u578B", p.id, "\u6302\u9774\u8F6C\u578B" + STAFF_TITLES[role] + "\u8FDB\u5165\u5F85\u8058\u6C60"), pushBuzzSafe(s2, { kind: "media", author: "\u8DB3\u575B\u98CE\u5411\u6807", tag: "\u540D\u5BBF\u52A8\u5411", uid: p.id, club: lastClubId, text: p.name + "\u6302\u9774\u4E0D\u79BB\u7EFF\u8335\uFF0C" + (role === 3 ? "\u8DE8\u754C\u8003\u8BC1\u6210\u4E3A\u961F\u533B" : "\u8F6C\u578B\u6210\u4E3A" + STAFF_TITLES[role]) + "\u8FDB\u5165\u8DB3\u575B\u5F85\u8058\u6C60\u3002" }), "staff";
}
function evolveJianghuCareers(s2) {
  let w = s2.world;
  if (!w) return 0;
  let myStaffIds = new Set((w.clubs[s2.club]?.staff || []).map((m) => m.id));
  for (let p of Object.values(w.people))
    !p || p.human || !["staff", "pundit", "coach"].includes(p.job) || (p.careerAptitude ??= rollAptitude(p.id, w.seed), p.job === "staff" ? p.careerAptitude >= 7 && hash(p.id + "/grow/" + s2.season) % 3 !== 0 && (p.level = clamp((p.level || 3) + 1, 1, 10), p.fame = (p.fame || 30) + 5, p.club != null && w.clubs[p.club]?.staff?.[p.role]?.id === p.id && (w.clubs[p.club].staff[p.role] = p)) : (p.job === "pundit" || p.job === "coach" && !w.contracts[p.id]) && p.careerAptitude >= 8 && (p.fame = (p.fame || 45) + 5), p.origin === "player" && (p.playerPeak || 75) <= 70 && !p.comebackNoted && (p.job === "staff" && p.level >= 8 || (p.fame || 0) >= 82 || p.job === "coach" && w.contracts[p.id]?.club != null) && (p.comebackNoted = !0, (p.honours ??= []).push({ season: s2.season, code: "comeback", label: "\u8DE8\u754C\u540D\u5BB6", club: p.club ?? null }), p.fame = (p.fame || 50) + 10, pushLife(p, s2.season, -6, "\u6614\u65E5\u8E22\u7403\u5E73\u5E73\u65E0\u5947\uFF0C\u8F6C\u884C\u540E\u5927\u653E\u5F02\u5F69\u9006\u88AD\u6210\u4E3A\u8DB3\u575B\u540D\u5BB6"), pushBuzzSafe(s2, { kind: "media", author: "\u7EFF\u8335\u591C\u8BDD", tag: "\u8DE8\u754C\u4F20\u5947", uid: p.id, text: "\u3010\u9006\u88AD\u4F73\u8BDD\u3011\u5F53\u5E74\u8E22\u7403\u65F6\u5E76\u4E0D\u663E\u5C71\u9732\u6C34\u7684" + p.name + "\uFF0C\u8F6C\u884C\u6DF1\u8015\u65B0\u5C97\u4F4D\u540E\u5927\u653E\u5F02\u5F69\uFF0C\u5982\u4ECA\u5DF2\u6210\u5708\u5185\u516C\u8BA4\u7684\u91D1\u724C\u540D\u5BB6\uFF01" })));
  let switches = 0, rng2 = seeded(hash(w.seed + "/switch/" + s2.season)), candidates = [
    ...(w.coachPool || []).filter((id2) => w.people[id2]?.job === "coach" && !w.contracts[id2] && !w.people[id2].human && years(s2, w.people[id2]) < 60),
    ...(w.pundits || []).filter((id2) => w.pundits.length > 4 && w.people[id2]?.job === "pundit" && years(s2, w.people[id2]) < 60),
    ...(w.staffPool || []).filter((id2) => w.people[id2]?.job === "staff" && w.people[id2].club == null && !myStaffIds.has(id2) && years(s2, w.people[id2]) < 60 && ((w.people[id2].level || 3) >= 6 || (w.people[id2].careerAptitude || 4) >= 8))
  ];
  for (let i = candidates.length - 1; i > 0; i--) {
    let j = Math.floor(rng2() * (i + 1));
    [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
  }
  for (let id2 of candidates) {
    if (switches >= 3) break;
    let p = w.people[id2];
    if (!p || p.human || myStaffIds.has(id2) || rng2() > 0.38) continue;
    let from = p.job;
    if (w.pundits = w.pundits.filter((x) => x !== id2), w.coachPool = w.coachPool.filter((x) => x !== id2), w.staffPool = w.staffPool.filter((x) => x !== id2), from === "coach")
      if (rng2() < 0.5 && w.pundits.length < 10)
        p.job = "pundit", p.punditStyle ??= "tactical", w.pundits.unshift(id2), appendCareerPath(p, "\u8BC4\u8BBA\u5458"), pushLife(p, s2.season, -6, "\u518D\u6B21\u8DE8\u754C\u8F6C\u578B\uFF0C\u7531\u4E3B\u5E05\u6539\u4EFB\u7535\u89C6\u89E3\u8BF4\u8BC4\u8BBA\u5458"), pushBuzzSafe(s2, { kind: "media", author: "\u4F53\u575B\u98CE\u5411\u6807", tag: "\u8DE8\u754C\u8F6C\u884C", uid: id2, text: p.name + "\u653E\u4E0B\u6559\u97AD\u8DE8\u754C\u7535\u89C6\u89E3\u8BF4\u5E2D\uFF0C\u4E0B\u5B63\u5C06\u5728\u6F14\u64AD\u5BA4\u70B9\u8BC4\u8BF8\u5F3A\uFF01" });
      else {
        let role = rng2() < 0.5 ? 1 : 0;
        p.job = "staff", p.role = role, p.club = null, p.trait = role === 1 ? "network" : "oldguard", p.level = clamp(Math.round((p.fame || 50) / 11), 4, 9), w.staffPool.unshift(id2), appendCareerPath(p, STAFF_TITLES[role]), pushLife(p, s2.season, -6, "\u518D\u6B21\u8DE8\u754C\u8F6C\u578B\uFF0C\u6539\u4EFB" + STAFF_TITLES[role] + "\uFF08\u6C34\u5E73 " + p.level + "\uFF09"), pushBuzzSafe(s2, { kind: "media", author: "\u4F53\u575B\u98CE\u5411\u6807", tag: "\u8DE8\u754C\u8F6C\u884C", uid: id2, text: "\u8D4B\u95F2\u4E3B\u5E05" + p.name + "\u8F6C\u578B" + STAFF_TITLES[role] + "\u8FDB\u5165\u6C5F\u6E56\u5F85\u8058\u6C60\u3002" });
      }
    else if (from === "pundit")
      if (rng2() < 0.55)
        p.job = "coach", p.profile = deriveCoachProfile(p, p.formerClubs?.[0] || 0), w.coachPool.push(id2), appendCareerPath(p, "\u4E3B\u5E05"), pushLife(p, s2.season, -6, "\u544A\u522B\u89E3\u8BF4\u5E2D\u518D\u6B21\u8DE8\u754C\uFF0C\u8003\u8BC1\u8FDB\u5165\u5F85\u4E1A\u6559\u7EC3\u6C60\u7B49\u5F85\u51FA\u5C71"), pushBuzzSafe(s2, { kind: "media", author: "\u4F53\u575B\u98CE\u5411\u6807", tag: "\u8DE8\u754C\u8F6C\u884C", uid: id2, text: "\u540D\u5634" + p.name + "\u5BA3\u5E03\u6682\u522B\u89E3\u8BF4\u5E2D\uFF0C\u51C6\u5907\u51FA\u5C71\u6267\u6559\u7403\u961F\uFF01" });
      else {
        let role = Math.floor(rng2() * 3);
        p.job = "staff", p.role = role, p.club = null, p.trait = role === 1 ? "network" : "oldguard", p.level = clamp(Math.round((p.fame || 50) / 12), 4, 8), w.staffPool.unshift(id2), appendCareerPath(p, STAFF_TITLES[role]), pushLife(p, s2.season, -6, "\u4ECE\u8BC4\u8BBA\u5458\u518D\u6B21\u8DE8\u754C\uFF0C\u8F6C\u4EFB" + STAFF_TITLES[role]), pushBuzzSafe(s2, { kind: "media", author: "\u4F53\u575B\u98CE\u5411\u6807", tag: "\u8DE8\u754C\u8F6C\u884C", uid: id2, text: "\u8BC4\u8BBA\u5458" + p.name + "\u8F6C\u884C\u51FA\u4EFB" + STAFF_TITLES[role] + "\uFF0C\u8FDB\u5165\u5F85\u8058\u6C60\u3002" });
      }
    else {
      let roll = rng2();
      if (roll < 0.45)
        p.job = "coach", p.profile = deriveCoachProfile(p, p.formerClubs?.[0] || 0), w.coachPool.push(id2), appendCareerPath(p, "\u4E3B\u5E05"), pushLife(p, s2.season, -6, "\u7531" + STAFF_TITLES[p.role] + "\u8DE8\u754C\u8FDB\u4FEE\uFF0C\u8FDB\u5165\u5F85\u4E1A\u6559\u7EC3\u6C60"), pushBuzzSafe(s2, { kind: "media", author: "\u4F53\u575B\u98CE\u5411\u6807", tag: "\u8DE8\u754C\u8F6C\u884C", uid: id2, text: p.name + "\u544A\u522B" + STAFF_TITLES[p.role] + "\u5C97\u4F4D\uFF0C\u8003\u53D6\u6559\u7EC3\u8D44\u683C\u5F85\u547D\u51FA\u5C71\uFF01" });
      else if (roll < 0.75 && w.pundits.length < 10)
        p.job = "pundit", p.punditStyle = "tactical", w.pundits.unshift(id2), appendCareerPath(p, "\u8BC4\u8BBA\u5458"), pushLife(p, s2.season, -6, "\u7531" + STAFF_TITLES[p.role] + "\u8DE8\u754C\u52A0\u76DF\u7535\u89C6\u89E3\u8BF4\u5E2D"), pushBuzzSafe(s2, { kind: "media", author: "\u4F53\u575B\u98CE\u5411\u6807", tag: "\u8DE8\u754C\u8F6C\u884C", uid: id2, text: p.name + "\u4ECE\u4FF1\u4E50\u90E8\u5E55\u540E\u8F6C\u6218\u89E3\u8BF4\u5E2D\uFF0C\u5206\u4EAB\u4E00\u7EBF\u5708\u5185\u89C6\u89D2\uFF01" });
      else {
        let nextRole = (p.role + 1 + Math.floor(rng2() * 4)) % 5;
        p.role = nextRole, p.club = null, p.trait = nextRole === 1 ? "network" : nextRole === 3 ? "academy" : p.trait || "oldguard", w.staffPool.unshift(id2), appendCareerPath(p, STAFF_TITLES[nextRole]), pushLife(p, s2.season, -6, "\u8DE8\u5C97\u4F4D\u6DF1\u9020\u8F6C\u578B\uFF0C\u6539\u4EFB" + STAFF_TITLES[nextRole]);
      }
    }
    p.careerSwitches = (p.careerSwitches || 0) + 1, switches++;
  }
  return switches;
}
function pruneJianghuFigures(s2) {
  let w = s2.world;
  if (!w) return;
  for (let p of Object.values(w.people))
    p?.job === "retired_pending" && transitionRetiringPlayer(s2, p, null);
  let priority = (id2) => {
    let p = w.people[id2];
    if (!p) return -9999;
    let agePenalty = p.born && years(s2, p) >= 65 ? 250 : 0;
    return Math.abs(rel5(s2, id2, w.managerId)) * 120 + (s2.life?.everCoached?.includes(id2) ? 100 : 0) + (p.impression || 0) * 2 + (p.careerSwitches || 0) * 25 + (p.fame || 30) - agePenalty;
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
    w.staffPool.filter((id2) => w.people[id2]?.role === r).length < 2 && ensureRoleCandidates(s2, r, 2);
  let protectedIds = /* @__PURE__ */ new Set([...w.pundits, ...w.staffPool, ...w.coachPool, ...w.free || [], ...s2.draft?.pool || [], ...s2.draft?.entrants || []]);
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
    protectedIds.has(id2) || !p || (p.job === "legend" ? legends.push([id2, p]) : (p.job === "former" || p.job === "retired" || p.job === "retired_pending") && (p.life?.length && (w.alumni[id2] = { name: p.name, position: p.formerPos || p.primaryPos || "", portrait: p.portrait, life: p.life.slice(-8), retired: p.retired || s2.season }), delete w.people[id2]));
  legends.sort((a, b) => priority(b[0]) - priority(a[0]));
  for (let [id2, p] of legends.slice(0, 28))
    delete p.skills, delete p.tendency, Array.isArray(p.life) && p.life.length > 14 && (p.life = p.life.slice(-14));
  for (let [id2, p] of legends.slice(28))
    p.life?.length && (w.alumni[id2] = { name: p.name, position: p.formerPos || p.primaryPos || "", portrait: p.portrait, life: p.life.slice(-8), retired: p.retired || s2.season }), delete w.people[id2];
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
function buildJianghuRanking(s2) {
  ensureJianghuWorld(s2);
  let w = s2.world, seen = /* @__PURE__ */ new Set(), list3 = [];
  w.people[w.managerId] && (w.people[w.managerId].fame = s2.manager.prestige);
  let pushEntry = (p, roleLabel) => {
    !p || seen.has(p.id) || (seen.add(p.id), list3.push({ id: p.id, p, fame: p.fame || 30, roleLabel, honours: honourText(p), origin: originSummary(p) }));
  };
  for (let t of w.clubs) {
    let b = w.people[t.boss];
    b && pushEntry(b, b.human ? t.name + "\u4E3B\u5E05\uFF08\u4F60\uFF09" : t.name + "\u4E3B\u5E05");
    for (let m of t.staff || []) {
      let mp = w.people[m.id];
      mp && (mp.origin === "player" || mp.level >= 6 || t.id === s2.club) && pushEntry(mp, t.name + STAFF_TITLES[mp.role]);
    }
    for (let uid of t.shirts || []) {
      let pl = w.people[uid];
      pl && ((pl.honours?.length || 0) > 0 || (pl.fame || 0) >= 66 || t.id === s2.club && rating(pl) >= 78) && pushEntry(pl, t.name + pl.primaryPos);
    }
  }
  for (let pid of w.pundits || []) {
    let pp = w.people[pid];
    pp && pushEntry(pp, "\u7535\u89C6\u8BC4\u8BBA\u5458");
  }
  for (let cid of w.coachPool || []) {
    let cp = w.people[cid];
    cp && pushEntry(cp, "\u5F85\u4E1A\u540D\u5E05");
  }
  for (let [id2, p] of Object.entries(w.people))
    p?.job === "legend" ? pushEntry(p, "\u8363\u4F11\u6CF0\u6597") : p?.job === "staff" && p.club == null && (p.origin === "player" || (p.fame || 0) >= 60) && pushEntry(p, "\u5F85\u8058" + STAFF_TITLES[p.role]);
  list3.sort((a, b) => b.fame - a.fame || +(b.id === w.managerId) - +(a.id === w.managerId) || (b.p.honours?.length || 0) - (a.p.honours?.length || 0));
  let myIdx = list3.findIndex((x) => x.id === w.managerId);
  return { list: list3, myRank: myIdx >= 0 ? myIdx + 1 : list3.length, myEntry: myIdx >= 0 ? list3[myIdx] : null };
}

// src/game/competition/people.js
var staffRoles = [["\u52A9\u6559", "\u63D0\u4F9B\u9002\u5408\u672C\u8F6E\u7684\u9996\u53D1\u5EFA\u8BAE\uFF0C\u6C34\u5E73\u8D8A\u9AD8\u8D8A\u80FD\u517C\u987E\u4F53\u80FD\u548C\u4F4D\u7F6E"], ["\u8F6C\u4F1A\u4E3B\u7BA1", "\u534F\u52A9\u6D3D\u8C08\u8F6C\u4F1A\u4E0E\u538B\u4EF7\uFF08\u4EBA\u8109\u5339\u914D\u53EF\u4EAB\u4E70\u4EBA\u6298\u4EF7\u6216\u5356\u4EBA\u62AC\u4EF7\uFF0C\u5168\u8054\u76DF\u540D\u5355\u9ED8\u8BA4\u516C\u5F00\uFF09"], ["\u57F9\u517B\u5E08", "\u63D0\u5347\u5168\u961F\u6BCF\u573A\u5B9E\u6218\u6210\u957F\u8FDB\u5EA6\u6DA8\u901F\uFF0C\u5E74\u8F7B\u7403\u5458\u4E0E\u91CD\u70B9\u57F9\u517B\u53D7\u76CA\u66F4\u660E\u663E"], ["\u961F\u533B", "\u75B2\u60EB\u7403\u5458\u66F4\u5BB9\u6613\u5728\u4F11\u6574\u4E8B\u4EF6\u4E2D\u6062\u590D\uFF0C\u5E76\u51CF\u7F13\u8001\u5C06\u8EAB\u4F53\u4E0B\u6ED1"], ["\u4F53\u80FD\u6559\u7EC3", "\u964D\u4F4E\u8FDE\u7EED\u4F5C\u6218\u540E\u51FA\u73B0\u989D\u5916\u75B2\u52B3\u7684\u98CE\u9669\uFF0C\u5E76\u534F\u52A9\u5EF6\u957F\u8001\u5C06\u5DC5\u5CF0"]];
function staffMember(s2, c, i, level) {
  let id2 = "staff-" + c + "-" + i + "-" + s2.season + "-" + (s2.requests?.length || 0), h = hash(id2 + s2.world.seed), names = new Set(Object.values(s2.world.people).map((p2) => p2.name)), name;
  for (let n = 0; !name || names.has(name); n++) {
    let k = h + n;
    name = "\u5F90\u5415\u5434\u6BB7\u8C22\u90D1\u9648\u7AE5\u9A6C\u5218\u675C\u94B1\u6C88\u5468\u9F50"[k % 15] + ["\u7ACB", "\u96E8\u65B0", "\u97E6", "\u742A", "\u5EB7", "\u821F", "\u6BC5", "\u5929\u5B87", "\u96E8", "\u4E50", "\u598D", "\u5411\u5317", "\u5C0F\u677E"][Math.floor(k / 15) % 13] + (n >= 195 ? String(n) : "");
  }
  let p = { id: id2, name, level, role: i, job: "staff", club: c, origin: "pro", formerClubs: [], trait: i === 1 ? "network" : "academy", honours: [], fame: 26 + level * 5, life: [] };
  return s2.world.people[id2] = p, p;
}
function setup(s2, t) {
  t.staff.length || (t.staff = staffRoles.map((_, i) => staffMember(s2, t.id, i, 2 + hash(t.id + "s" + i + s2.world.seed) % 3))), s2.season > 1 && ensureJianghuWorld(s2), t.staff = t.staff.map((m, i) => {
    let current = s2.world.people[m.id] || m;
    if (s2.season === 1 || current.retained === s2.season - 1 || random(s2, "staff-turn/" + m.id)() > 0.17) return current;
    let { cand } = hireFromStaffPool(s2, t.id, i);
    return eventLog(s2, t.id, "\u804C\u5458", cand.id, staffRoles[i][0] + " " + current.name + " \u5408\u7EA6\u671F\u6EE1\u79BB\u4EFB\uFF0C\u7531" + cand.name + "\u63A5\u4EFB"), cand;
  }), t.fanHeat = clamp(Number.isInteger(t.fanHeat) ? t.fanHeat : INIT_HEAT[t.id] ?? 60, 25, 100), t.boardFactor = clamp(Number.isInteger(t.boardFactor) ? t.boardFactor : 100, 80, 125), t.basePool = clubBasePoolFixed(t), s2.season > 1 ? settleSeasonFiscalClose(s2, t.id) : (t.opCash = 0, t.salesCash = 0, t.cash = 0, t.balance = 0, t.basePaid = 0, t.midPaid = 0), t.boardInjectCap = calcBoardInjectCap(t.fanHeat, t.boardFactor), t.boardInjectUsed = 0, t.listed = (Array.isArray(t.listed) ? t.listed : []).filter((id2) => t.shirts.includes(id2)).slice(0, 4), t.wageBill = clubWeeklyPayroll(s2, t.id) * 18, t.spent = 0, t.sponsorEarned = 0, t.stylePoints = 0, t.seasonHonorsCount = 0, syncClubEconomyFields(s2, t.id), s2.season === 1 && !Number.isInteger(t.cohesion) ? t.cohesion = 58 : s2.season > 1 ? t.cohesion = clamp(Math.round(52 + ((Number.isInteger(t.cohesion) ? t.cohesion : 58) - 52) * 0.55), 38, 74) : t.cohesion = clamp(t.cohesion, 0, 100);
}
function stay(s2, p, c) {
  let t = club(s2, c), a = s2.world.contracts[p.id], tenure = s2.season - a.since, close = friends(s2, p.id, c).length, relation = bond(s2, p.id, t.boss), appeal = (5 - t.target) * (p.aim - 2) * 0.022, unhappyPenalty = a.wageUnhappy ? -0.45 : 0;
  return { tenure, close, relation, chance: clamp(0.65 + 0.04 * Math.min(6, tenure) + 0.07 * close + 6e-3 * (relation - 50) + appeal + unhappyPenalty, 0.08, 0.98) };
}
function teamCare(s2, c, ids) {
  for (let id2 of ids) {
    let p = s2.world.people[id2];
    !p || p.debut || (p.debut = s2.season, memory(s2, id2, "\u9996\u6B21\u4EE3\u8868" + club(s2, c).name + "\u51FA\u6218\u672C\u751F\u6DAF\u7684\u6B63\u5F0F\u6BD4\u8D5B"));
  }
}
function seasonEnd(s2, rows, cupChamp = null) {
  let all = s2.world.clubs, dismissed = /* @__PURE__ */ new Set();
  for (let [i, r] of rows.entries()) {
    let t = all[r.club];
    if (t.id === s2.club || i + 1 < t.target + 3) continue;
    let old = s2.world.people[t.boss];
    if (random(s2, "dismiss" + r.club)() > 0.55) continue;
    retireDisplacedCoach(s2, old.id, t.id);
    let nextCoach = pickNewHeadCoach(s2, t.id, "dismiss" + r.club);
    dismissed.add(t.id), t.cohesion = Math.min(t.cohesion ?? 58, 46), delete t.lastFormation, delete t.lastStarters, s2.world.changes.push({ season: s2.season, c: t.id, prior: old.id, name: old.name, detail: t.name + " \u7531" + nextCoach.name + "\u63A5\u66FF" + old.name }), s2.world.changes = s2.world.changes.slice(-30), eventLog(s2, t.id, "\u6362\u5E05", nextCoach.id, "\u8054\u8D5B\u7B2C " + (i + 1) + " \u540D\uFF0C" + nextCoach.name + " \u63A5\u66FF " + old.name);
  }
  for (let [i, r] of rows.entries()) {
    let c = r.club, t = all[c], place = i + 1, met = place <= t.target, gap = t.target - place, nextFactor = met ? clamp(108 + Math.max(0, gap) * 3 + (cupChamp === c ? 5 : 0), 105, 122) : clamp(90 - Math.max(0, -gap - 1) * 3 + (cupChamp === c ? 8 : 0), 82, 96), heatBefore = Number.isInteger(t.fanHeat) ? t.fanHeat : 60, cooling = -Math.round((heatBefore - 62) * 0.22), heatDelta = Math.round((5.5 - place) * 1.4) + cooling + (r.gf >= 28 ? 2 : r.gf <= 14 ? -2 : 0) + (roster(s2, c).some((p) => rating(p) >= 82) ? 1 : 0) + (cupChamp === c ? 3 : 0) + (t.sponsor === "glory" && (place <= 3 || cupChamp === c) ? 6 : 0), heatAfter = clamp(heatBefore + heatDelta, 28, 98);
    t.fanHeat = heatAfter, t.boardFactor = nextFactor, t._tmpAssess = { place, target: t.target, met, heatBefore, heatAfter, heatDelta: heatAfter - heatBefore, nextFactor };
  }
  let nextWeights = computeMidPoolWeights(s2, rows, cupChamp), nextMidAllocs = allocateMidPool(nextWeights);
  for (let t of all) {
    let a = t._tmpAssess, midBefore = t.midPool || Math.round(LEAGUE_MID_POOL / 10), midNext = nextMidAllocs[t.id];
    t.nextMidPool = midNext;
    let nextInjectCap = calcBoardInjectCap(t.fanHeat, t.boardFactor), carrySales = Math.min(t.salesCash || 0, MAX_SALES_CARRY), excessSales = Math.max(0, (t.salesCash || 0) - MAX_SALES_CARRY), clearedOp = Math.max(0, t.opCash || 0);
    t.lastAssessment = {
      season: s2.season,
      place: a.place,
      target: a.target,
      met: a.met,
      heatBefore: a.heatBefore,
      heatAfter: a.heatAfter,
      heatDelta: a.heatDelta,
      nextFactor: a.nextFactor,
      nextInjectCap,
      basePool: t.basePool || clubBasePoolFixed(t),
      midBefore,
      midNext,
      midShareBefore: Math.round(midBefore * 1e3 / LEAGUE_MID_POOL) / 10,
      midShareNext: Math.round(midNext * 1e3 / LEAGUE_MID_POOL) / 10,
      clearedOp,
      carrySales,
      excessSales,
      sponsorEarned: t.sponsorEarned || 0,
      endingCash: t.cash || 0
    }, delete t._tmpAssess;
  }
  let self = s2.club, myT = all[self], myPlace = rows.findIndex((r) => r.club === self) + 1, wonLeague = rows[0].club === self, wonCup = cupChamp === self, as = myT.lastAssessment, makeOffer = (cid, reason) => ({
    club: cid,
    reason,
    rank: rows.findIndex((r) => r.club === cid) + 1,
    power: powerRank(s2, cid),
    fanHeat: all[cid].fanHeat,
    budget: (all[cid].basePool || clubBasePoolFixed(all[cid])) + (all[cid].nextMidPool || all[cid].midPool || 12e3)
  }), others = rows.map((r) => r.club).filter((cid) => cid !== self), midDiff = as.midNext - as.midBefore, heatText = "\u7403\u5E02\u70ED\u5EA6 " + as.heatBefore + " \u2192 " + as.heatAfter + "\uFF08" + (as.heatDelta >= 0 ? "+" : "") + as.heatDelta + "\uFF09\uFF0C\u4E0B\u5B63\u8054\u8D5B\u4E2D\u95F4\u76D8\u4EFD\u989D " + as.midShareBefore + "% \u2192 " + as.midShareNext + "%\uFF08" + (as.midNext / 10).toFixed(0) + " \u4E07\uFF0C" + (midDiff >= 0 ? "+" : "") + (midDiff / 10).toFixed(0) + " \u4E07\uFF09\uFF0C\u4E0B\u5B63\u56FA\u5B9A\u5927\u76D8\u5408\u8BA1 " + ((as.basePool + as.midNext) / 10).toFixed(0) + " \u4E07\uFF0C\u80A1\u4E1C\u5A01\u671B\u52A0\u62E8\u6C60 " + (as.nextInjectCap / 10).toFixed(0) + " \u4E07\u3002", closeNote = "\u8D22\u5E74\u7ED3\u8D26\uFF1A\u672C\u5B63\u65E5\u5E38\u672A\u7528\u4F59\u989D " + (as.clearedOp / 10).toFixed(1) + " \u4E07\u5C06\u4E0A\u7F34\u80A1\u4E1C\u6E05\u96F6\uFF08\u7EDD\u4E0D\u901A\u80C0\uFF09\uFF1B\u5356\u4EBA\u8F6C\u4F1A\u7559\u5B58 " + (as.carrySales / 10).toFixed(1) + " \u4E07\u5C06\u7ED3\u8F6C\u4E0B\u5B63\uFF08\u4E0A\u9650 2,500 \u4E07" + (as.excessSales > 0 ? "\uFF0C\u8D85\u989D " + (as.excessSales / 10).toFixed(1) + " \u4E07\u5F52\u80A1\u4E1C\u5206\u7EA2" : "") + "\uFF09\u3002";
  if (wonLeague || wonCup || myPlace <= 3 || myT.target - myPlace >= 2 || s2.best === self) {
    let offers = others.slice().sort((a, b) => {
      let sa = (dismissed.has(a) ? 180 : 0) + (s2.strength[a] > s2.strength[self] ? 130 : 0) + all[a].fanHeat;
      return (dismissed.has(b) ? 180 : 0) + (s2.strength[b] > s2.strength[self] ? 130 : 0) + all[b].fanHeat - sa;
    }).slice(0, 2).map((cid) => {
      let reason = powerRank(s2, cid) <= 3 ? "\u8054\u8D5B\u9876\u5C16\u8C6A\u95E8\uFF0C\u8BDA\u9080\u4F60\u6267\u638C\u4E89\u51A0\u73ED\u5E95" : dismissed.has(cid) ? "\u521A\u521A\u6362\u5E05\uFF0C\u5E0C\u671B\u7531\u4F60\u5E26\u961F\u91CD\u6574\u65D7\u9F13" : "\u9AD8\u5EA6\u8BA4\u53EF\u4F60\u672C\u5B63\u5E26\u961F\u8868\u73B0\u4E0E\u53E3\u7891\uFF0C\u5F00\u51FA\u6B63\u5F0F\u4E3B\u5E05\u9080\u7EA6";
      return makeOffer(cid, reason);
    });
    s2.offseason = {
      status: "offers",
      canStay: !0,
      place: myPlace,
      target: myT.target,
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
      summary: (as.met ? "\u8FBE\u6210\u8D5B\u5B63\u76EE\u6807\uFF0C" : "\u8868\u73B0\u4EAE\u773C\uFF0C") + heatText + closeNote + " \u4F60\u6536\u5230 " + offers.length + " \u4EFD\u5916\u961F\u9080\u7EA6\uFF0C\u53EF\u7EE7\u7EED\u7559\u5B88" + myT.name + "\uFF0C\u4EA6\u53EF\u81EA\u613F\u524D\u5F80\u65B0\u7403\u961F\u95EF\u6C5F\u6E56\u3002",
      offers
    }, note(s2, "end", "\u8D22\u5E74\u7ECF\u8425\u7ED3\u7B97 \xB7 \u4E2D\u95F4\u76D8\u91CD\u5206\u4E0E\u7ED3\u8F6C", "\u8054\u8D5B\u7B2C " + myPlace + " \u540D\uFF08\u76EE\u6807\u524D " + myT.target + " \u540D\uFF09\u3002" + heatText + closeNote + " \u53E6\u6709 " + offers.map((o) => all[o.club].name).join("\u3001") + " \u53D1\u6765\u53EF\u9009\u9080\u7EA6\u3002");
  } else
    s2.offseason = {
      status: "stay",
      canStay: !0,
      place: myPlace,
      target: myT.target,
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
      summary: (as.met ? "\u8FBE\u6210\u8D5B\u5B63\u76EE\u6807\uFF0C\u4E0B\u5B63\u80A1\u4E1C\u652F\u6301\u529B\u5EA6\u63D0\u5347\u3002" : "\u867D\u672A\u8FBE\u6807\uFF0C\u8463\u4E8B\u4F1A\u4E0D\u4F1A\u56E0\u6B64\u7092\u4F60\u9C7F\u9C7C\uFF0C\u4F46\u4E0B\u5B63\u80A1\u4E1C\u5A01\u671B\u52A0\u62E8\u989D\u5EA6\u5C06\u9002\u5EA6\u6536\u7D27\u3002") + heatText + closeNote,
      offers: []
    }, note(s2, "end", "\u8D22\u5E74\u7ECF\u8425\u7ED3\u7B97 \xB7 \u4E2D\u95F4\u76D8\u91CD\u5206\u4E0E\u7ED3\u8F6C", "\u8054\u8D5B\u7B2C " + myPlace + " \u540D\uFF08\u76EE\u6807\u524D " + myT.target + " \u540D\uFF09\u3002" + heatText + closeNote);
}

// src/game/competition/stakes.js
function computeStandings(s2, excludeFixtureId = null) {
  let rows = (s2?.world?.clubs || []).map((t) => ({ club: t.id, played: 0, gf: 0, ga: 0, pts: 0 }));
  for (let wk of s2?.weeks || [])
    if (wk.kind === "league")
      for (let g of wk.games || []) {
        if (!g.result || g.away === null || g.id === excludeFixtureId) continue;
        let h = rows[g.home], a = rows[g.away];
        !h || !a || (h.played++, a.played++, h.gf += g.result.home, h.ga += g.result.away, a.gf += g.result.away, a.ga += g.result.home, g.result.home > g.result.away ? h.pts += 3 : g.result.home < g.result.away ? a.pts += 3 : (h.pts += 1, a.pts += 1));
      }
  return rows.sort((x, y) => y.pts - x.pts || y.gf - y.ga - (x.gf - x.ga) || y.gf - x.gf || x.club - y.club), rows;
}
function detectMatchStakes(s2, w, f, { excludeFixtureId = null } = {}) {
  if (!s2 || !w || !f || f.away === null) return null;
  let self = s2.club;
  if (f.home !== self && f.away !== self) return null;
  let oppClub = f.home === self ? f.away : f.home, oppName = s2.world?.clubs?.[oppClub]?.name || "\u5BF9\u624B";
  if (w.kind === "cup") {
    if (w.round === 3)
      return {
        kind: "cup_final",
        tier: "gold",
        badge: "\u{1F3C6} \u676F\u8D5B\u51B3\u8D5B",
        title: "\u676F\u8D5B\u51B3\u8D5B",
        subtitle: "\u4E00\u573A\u5B9A\u80DC\u8D1F \xB7 \u80DC\u8005\u76F4\u63A5\u6367\u8D77\u676F\u8D5B\u51A0\u519B\u5956\u676F\uFF08\u5E73\u5C40\u76F4\u63A5\u70B9\u7403\uFF09",
        trophyPossible: !0
      };
    if (w.round === 2)
      return {
        kind: "cup_semi",
        tier: "flame",
        badge: "\u2694 \u676F\u8D5B\u534A\u51B3\u8D5B",
        title: "\u676F\u8D5B\u534A\u51B3\u8D5B",
        subtitle: "\u5355\u573A\u6DD8\u6C70\u751F\u6B7B\u6218 \xB7 \u80DC\u8005\u664B\u7EA7\u51B3\u8D5B\uFF08\u5E73\u5C40\u76F4\u63A5\u70B9\u7403\uFF09",
        trophyPossible: !1
      };
  }
  if (w.kind === "league") {
    let rows = computeStandings(s2, excludeFixtureId), myIdx = rows.findIndex((r) => r.club === self), oppIdx = rows.findIndex((r) => r.club === oppClub);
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
          subtitle: myWinPts > otherMaxPts ? "\u672C\u573A\u5168\u53D6 3 \u5206\u5373\u53EF\u9501\u5B9A\u8054\u8D5B\u51A0\u519B" : `\u8054\u8D5B\u6536\u5B98\u51B3\u6218 \xB7 \u8D5B\u524D\u8DDD\u699C\u9996 ${rows[0].pts - myRow.pts} \u5206`,
          trophyPossible: myWinPts > otherMaxPts || w.round === 18 && oppClub === rows[0].club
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
  let ever = Array.isArray(s2.life?.everCoached) ? s2.life.everCoached : [];
  if (ever.length) {
    let opp = s2.world?.clubs?.[oppClub], myShirts = new Set(s2.world?.clubs?.[self]?.shirts || []), oppBoss = opp?.boss;
    if (oppBoss && ever.includes(oppBoss) && s2.world?.people?.[oppBoss])
      return {
        kind: "reunion",
        tier: "sky",
        badge: "\u{1F91D} \u6545\u4EBA\u8FC7\u62DB",
        title: "\u65E7\u90E8\u4E3B\u5E05\u91CD\u9022\u6218",
        subtitle: `${oppName}\u4E3B\u5E05${s2.world.people[oppBoss].name}\u66FE\u662F\u4F60\u9EBE\u4E0B\u65E7\u90E8`,
        trophyPossible: !1
      };
    let exId = (opp?.shirts || []).find((id2) => ever.includes(id2) && !myShirts.has(id2) && s2.world?.people?.[id2]);
    if (exId)
      return {
        kind: "reunion",
        tier: "sky",
        badge: "\u{1F91D} \u6545\u4EBA\u91CD\u9022\u6218",
        title: "\u65E7\u90E8\u91CD\u9022\u7126\u70B9\u6218",
        subtitle: `${oppName}\u9635\u4E2D${s2.world.people[exId].name}\u66FE\u6548\u529B\u4E8E\u672C\u961F`,
        trophyPossible: !1
      };
  }
  return null;
}

// src/game/competition/jianghu.js
var cleanText2 = (v) => String(v ?? "").replaceAll("<", "\u2039").replaceAll(">", "\u203A"), rel52 = (s2, a, b) => clamp(Math.round((bond(s2, a, b) - 50) / 20), -2, 2) || 0, MEDIA_NAMES = ["\u8DB3\u575B\u9510\u8BC4", "\u7EFF\u8335\u591C\u8BDD", "\u4F53\u575B\u98CE\u5411\u6807", "\u66F4\u8863\u5BA4\u89C2\u5BDF"];
function ensureJianghu(s2) {
  if (ensureJianghuWorld(s2), s2.buzz ??= [], Array.isArray(s2.buzz) || (s2.buzz = []), !s2.life || typeof s2.life != "object") return null;
  s2.life.rep ??= { youth: 0, kind: 0, trust: 0, bold: 0 };
  for (let k of ["youth", "kind", "trust", "bold"])
    Number.isFinite(s2.life.rep[k]) || (s2.life.rep[k] = 0);
  s2.life.everCoached ??= [], Array.isArray(s2.life.everCoached) || (s2.life.everCoached = []);
  let t = s2.world?.clubs?.[s2.club];
  if (t?.shirts) {
    let known = new Set(s2.life.everCoached), added = !1;
    for (let uid of t.shirts)
      known.has(uid) || (known.add(uid), s2.life.everCoached.push(uid), added = !0);
    (added || s2.life.everCoached.length > 120) && (s2.life.everCoached = s2.life.everCoached.filter((uid) => !!s2.world.people[uid]).slice(-120));
  }
  return s2.life;
}
function isFormerPlayer(s2, uid) {
  let L = s2.life, t = s2.world?.clubs?.[s2.club];
  return !L?.everCoached || !uid || t?.shirts?.includes(uid) ? !1 : L.everCoached.includes(uid);
}
function pushBuzz(s2, item) {
  s2.buzz ??= [], s2.buzzSeq = (s2.buzzSeq || 0) + 1;
  let entry = {
    id: "bz-" + s2.season + "-" + s2.buzzSeq,
    day: s2.day,
    kind: item.kind || "media",
    author: cleanText2(item.author || "\u8DB3\u575B\u9510\u8BC4"),
    tag: cleanText2(item.tag || "\u5A92\u4F53"),
    text: cleanText2(item.text || ""),
    uid: item.uid || null,
    club: Number.isInteger(item.club) ? item.club : null
  };
  return s2.buzz.unshift(entry), s2.buzz.length > 24 && (s2.buzz = s2.buzz.slice(0, 24)), entry;
}
function recordRep(s2, deltas = {}, headline = null) {
  let L = ensureJianghu(s2);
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
function repLabels(s2) {
  let rep = s2.life?.rep || { youth: 0, kind: 0, trust: 0, bold: 0 }, tags = [];
  return rep.youth >= 2 ? tags.push("\u91CD\u7528\u65B0\u4EBA") : rep.youth <= -2 && tags.push("\u501A\u91CD\u8001\u5C06"), rep.kind >= 2 ? tags.push("\u5BBD\u539A\u62A4\u77ED") : rep.kind <= -2 && tags.push("\u94C1\u8155\u6CBB\u519B"), rep.trust >= 2 ? tags.push("\u8A00\u51FA\u5FC5\u884C") : rep.trust <= -2 && tags.push("\u98CE\u8BC4\u53D7\u632B"), rep.bold >= 2 ? tags.push("\u8FDB\u53D6\u9510\u6C14") : rep.bold <= -2 && tags.push("\u7A33\u5065\u4FDD\u5B88"), tags.length ? tags : ["\u53E3\u7891\u521D\u7ACB"];
}
function publishRoundBuzz(s2, w, rows) {
  let L = ensureJianghu(s2);
  if (!L || !w) return;
  let self = s2.club, myClub = s2.world.clubs[self], managerId = s2.world.managerId, coachName = s2.world.people[managerId]?.name || "\u4E3B\u6559\u7EC3", rng2 = seeded(hash(s2.world.seed + "/buzz/" + s2.season + "/" + w.kind + "/" + w.round)), pick3 = (arr) => arr[Math.floor(rng2() * arr.length)], myGame = w.games.find((g) => g.result && g.away !== null && [g.home, g.away].includes(self)), activePundits = (s2.world.pundits || []).map((id2) => s2.world.people[id2]).filter((p) => p?.job === "pundit"), pun = activePundits.length ? pick3(activePundits) : null, punRel = pun ? rel52(s2, pun.id, managerId) : 0, punTag = pun ? "\u8BC4\u8BBA\u5458 \xB7 " + (punRel >= 1 ? "\u529B\u633A\u65E7\u8BC6" : punRel <= -1 ? "\u7280\u5229\u540D\u5634" : "\u89E3\u8BF4\u5609\u5BBE") : w.kind === "cup" ? "\u676F\u8D5B\u70ED\u8BC4" : "\u8054\u8D5B\u70ED\u8BC4";
  if (s2._brokenRecords?.length) {
    let recText = s2._brokenRecords.shift();
    pushBuzz(s2, { kind: "media", author: pun ? pun.name : pick3(MEDIA_NAMES), tag: "\u961F\u53F2\u65B0\u7EAA\u5F55", uid: pun?.id || null, text: `\u3010\u7834\u7EAA\u5F55\u3011${recText}` });
  }
  if (L.lastChoiceHeadline) {
    let h = L.lastChoiceHeadline;
    delete L.lastChoiceHeadline, pushBuzz(s2, { kind: "media", author: pun ? pun.name : h.author, tag: pun ? punTag : h.tag, text: h.text, uid: pun ? pun.id : h.uid, club: h.club });
  } else if (myGame) {
    let isHome = myGame.home === self, oppId = isHome ? myGame.away : myGame.home, oppName = s2.world.clubs[oppId].name, gf = isHome ? myGame.result.home : myGame.result.away, ga = isHome ? myGame.result.away : myGame.result.home, myRank = rows?.findIndex((r) => r.club === self) + 1 || 5, stakes = detectMatchStakes(s2, w, myGame, { excludeFixtureId: myGame.id }), penWin = myGame.result.penalties && myGame.result.penaltyWinner === self, penLoss = myGame.result.penalties && myGame.result.penaltyWinner !== self, won = gf > ga || penWin, text;
    myGame.report?.turnaround === 1 ? text = `\u3010\u4E34\u573A\u5999\u624B\u3011${coachName}\u7684\u4E34\u573A\u53D8\u9635\u6362\u4EBA\u7ACB\u7AFF\u89C1\u5F71\uFF01${myClub.name} ${gf}\u2013${ga} \u626D\u8F6C\u5C40\u9762\u9762\u5BF9${oppName}\uFF0C\u8FD9\u624B\u8C03\u6574\u8D5B\u540E\u88AB\u5168\u8054\u76DF\u70ED\u8BAE\uFF01` : stakes?.kind === "cup_final" ? text = won ? `\u3010\u{1F3C6} \u676F\u8D5B\u6367\u676F\u3011${myClub.name}\u5728\u676F\u8D5B\u51B3\u8D5B${penWin ? "\u70B9\u7403\u5927\u6218" : ` ${gf}\u2013${ga} `}\u51FB\u8D25${oppName}\uFF0C${coachName}\u5E26\u961F\u9AD8\u9AD8\u4E3E\u8D77\u51A0\u519B\u5956\u676F\uFF01` : `\u3010\u676F\u8D5B\u51B3\u8D5B\u9057\u61BE\u3011${myClub.name}\u5728\u51B3\u8D5B${penLoss ? "\u70B9\u7403\u60DC\u8D25" : ` ${gf}\u2013${ga} \u8D1F\u4E8E`}${oppName}\uFF0C\u4E0E\u5956\u676F\u64E6\u80A9\u800C\u8FC7\u3002` : stakes?.kind === "title_clinch" ? text = won ? `\u3010\u{1F451} \u4E89\u51A0\u4E4B\u591C\u3011\u5929\u738B\u5C71\u6536\u5B98\u6218\uFF01${myClub.name} ${gf}\u2013${ga} \u62FF\u4E0B${oppName}\uFF0C${coachName}\u7684\u7403\u961F\u5728\u5173\u952E\u4E4B\u591C\u7262\u7262\u638C\u63A7\u4E89\u51A0\u4E3B\u52A8\uFF01` : `\u3010\u4E89\u51A0\u60AC\u5FF5\u3011${myClub.name}\u5173\u952E\u6218 ${gf}\u2013${ga} ${gf === ga ? "\u6218\u5E73" : "\u5931\u5229\u4E8E"}${oppName}\uFF0C\u51A0\u519B\u5F52\u5C5E\u5F15\u53D1\u5168\u8054\u76DF\u70ED\u8BAE\u3002` : stakes?.kind === "top_clash" || stakes?.kind === "cup_semi" ? text = won ? `\u3010${stakes.title}\u3011${myClub.name}\u5728\u7126\u70B9\u5927\u6218${penWin ? "\u70B9\u7403" : ` ${gf}\u2013${ga} `}\u529B\u514B${oppName}\uFF0C\u8FD9\u4E00\u573A\u786C\u4ED7\u5206\u91CF\u5341\u8DB3\uFF01` : gf === ga ? `\u3010${stakes.title}\u3011${myClub.name}\u4E0E${oppName} ${gf}\u2013${ga} \u6FC0\u6218\u6210\u548C\uFF0C\u53CC\u65B9\u5BF8\u571F\u4E0D\u8BA9\u6253\u6EE1\u5168\u573A\uFF01` : `\u3010${stakes.title}\u3011${myClub.name} ${gf}\u2013${ga} \u60DC\u8D25\u4E8E${oppName}\uFF0C\u5F3A\u5F3A\u5BF9\u8BDD\u541E\u4E0B\u82E6\u679C\u3002` : stakes?.kind === "reunion" && (gf !== ga || pun) ? text = `\u3010${stakes.title}\u3011${myClub.name} ${gf}\u2013${ga} ${oppName}\uFF0C${stakes.subtitle}\uFF0C\u8FD9\u573A\u91CD\u9022\u8D5B\u540E\u6210\u4E3A\u7403\u5708\u70ED\u804A\u8BDD\u9898\u3002` : pun && gf < ga && punRel >= 1 ? text = `\u201C\u4E00\u573A\u7403\u8F93\u4E86\u522B\u6025\u7740\u5426\u5B9A${coachName}\uFF0C\u6211\u770B\u5F97\u51FA${myClub.name}\u7684\u6218\u672F\u9AA8\u67B6\u6CA1\u6563\uFF0C\u7ED9\u70B9\u65F6\u95F4\uFF01\u201D` : pun && gf <= ga && punRel <= -1 ? text = `\u201C\u6211\u65E9\u8BF4\u8FC7${myClub.name}\u8FD9\u5957\u6392\u5175\u8FDF\u65E9\u5403\u4E8F\uFF0C${gf}\u2013${ga} \u8E22\u5B8C\u770B\u8C01\u8FD8\u5634\u786C\uFF1F\u201D` : pun && gf > ga && punRel <= -1 ? text = `\u201C${myClub.name}\u4ECA\u5929 ${gf}\u2013${ga} \u7B97\u662F\u62FF\u4E0B\u4E86\uFF0C\u4F46\u78B0\u4E0A\u771F\u6B63\u7684\u786C\u4ED7\u8FD8\u5F97\u518D\u770B\u3002\u201D` : pun && gf > ga && punRel >= 1 ? text = `\u201C\u6F02\u4EAE\uFF01${myClub.name} ${gf}\u2013${ga} \u62FF\u4E0B${oppName}\uFF0C\u8FD9\u5C31\u662F\u6211\u719F\u6089\u7684${coachName}\u5F0F\u6307\u6325\uFF01\u201D` : gf - ga >= 3 ? text = `\u3010\u7126\u70B9\u6218\u62A5\u3011${myClub.name} ${gf}\u2013${ga} \u6A2A\u626B${oppName}\uFF0C${coachName}\u5E26\u961F\u653B\u52BF\u7280\u5229\uFF0C\u98CE\u5934\u4E00\u65F6\u65E0\u4E24\uFF01` : ga - gf >= 3 ? text = `\u3010\u9510\u8BC4\u3011${myClub.name} ${gf}\u2013${ga} \u60E8\u8D25\u7ED9${oppName}\uFF0C\u8D5B\u540E\u8206\u8BBA\u76F4\u6307\u6392\u5175\u5E03\u9635\u4E9F\u5F85\u8C03\u6574\u3002` : gf > ga && myRank <= 3 ? text = `\u3010\u79EF\u5206\u699C\u98CE\u5411\u3011${myClub.name}\u529B\u514B${oppName}\u7A33\u5C45\u524D ${myRank}\uFF0C\u4E89\u51A0\u6C14\u8D28\u6108\u53D1\u660E\u663E\u3002` : gf > ga ? text = `\u3010\u8D5B\u540E\u8BC4\u70B9\u3011${myClub.name} ${gf}\u2013${ga} \u62FF\u4E0B${oppName}\uFF0C\u5173\u952E\u4E09\u5206\u8BA9\u961F\u5185\u58EB\u6C14\u660E\u663E\u56DE\u6E29\u3002` : gf === ga ? text = `\u3010\u8D5B\u540E\u89C2\u5BDF\u3011${myClub.name}\u4E0E${oppName} ${gf}\u2013${ga} \u63E1\u624B\u8A00\u548C\uFF0C\u53CC\u65B9\u5404\u6709\u673A\u4F1A\u4F46\u90FD\u5DEE\u4E00\u53E3\u6C14\u3002` : text = `\u3010\u8D5B\u540E\u89C2\u5BDF\u3011${myClub.name} ${gf}\u2013${ga} \u60DC\u8D25${oppName}\uFF0C\u63A5\u4E0B\u6765\u51E0\u8F6E\u5F97\u8D76\u7D27\u6B62\u9893\u3002`, pushBuzz(s2, { kind: "media", author: pun ? pun.name : pick3(MEDIA_NAMES), tag: stakes ? stakes.title : punTag, uid: pun?.id || null, text });
  }
  let rep = L.rep, rivals = s2.world.clubs.filter((t) => t.id !== self).flatMap((t) => t.shirts.map((uid) => ({ uid, club: t.id, p: s2.world.people[uid] }))), nextGame = s2.weeks.find((wk) => wk.games.some((g) => g.away !== null && !g.result && [g.home, g.away].includes(self)))?.games.find((g) => g.away !== null && !g.result && [g.home, g.away].includes(self)), nextOppId = nextGame ? nextGame.home === self ? nextGame.away : nextGame.home : null, nextOppBossId = nextOppId != null ? s2.world.clubs[nextOppId]?.boss : null;
  if (nextOppBossId && isFormerPlayer(s2, nextOppBossId) && s2.world.people[nextOppBossId]) {
    let bp = s2.world.people[nextOppBossId], br = rel52(s2, nextOppBossId, managerId);
    pushBuzz(s2, {
      kind: "former",
      author: bp.name,
      tag: s2.world.clubs[nextOppId].name + "\u4E3B\u5E05 \xB7 \u65E7\u90E8\u8FC7\u62DB",
      uid: nextOppBossId,
      club: nextOppId,
      text: br >= 0 ? `\u4E0B\u8F6E\u5E26\u961F\u78B0\u6069\u5E08${coachName}\uFF0C\u5F53\u5E74\u4ECE\u60A8\u90A3\u513F\u5B66\u4E86\u4E0D\u5C11\u4E1C\u897F\uFF0C\u8FD9\u6B21\u8F6E\u5230\u6211\u5F53\u8003\u5B98\u4E86\uFF01` : `\u4E0B\u8F6E\u5BF9${myClub.name}\uFF0C\u5982\u4ECA\u5404\u4E3A\u5176\u4E3B\uFF0C\u5F53\u5E74\u7559\u4E0B\u7684\u9057\u61BE\u54B1\u4EEC\u573A\u4E0A\u89C1\u5206\u6653\u3002`
    });
  } else if (rep.youth >= 2) {
    let kids = rivals.filter((x) => x.p && years(s2, x.p) <= 22 && (s2.stats[x.uid]?.games || 0) <= Math.max(2, Math.floor(w.round * 0.4)));
    if (kids.length) {
      let k = pick3(kids);
      pushBuzz(s2, {
        kind: "rival",
        author: k.p.name,
        tag: s2.world.clubs[k.club].name + " \xB7 \u793E\u5A92",
        uid: k.uid,
        club: k.club,
        text: `\u770B\u5230${myClub.name}\u53C8\u5927\u80C6\u542F\u7528\u5E74\u8F7B\u7403\u5458\u4E86\uFF0C\u771F\u662F\u7FA1\u6155\u2026\u2026\u53EA\u8981\u7ED9\u6211\u4E0A\u573A\u65F6\u95F4\uFF0C\u6211\u4E5F\u80FD\u8E22\u51FA\u540D\u5802\u3002`
      });
    }
  } else if (rep.kind <= -2) {
    let strictTargets = rivals.filter((x) => x.p && (x.p.preferences?.xObey ?? 0) <= -1), disciplined = rivals.filter((x) => x.p && (x.p.preferences?.xObey ?? 0) >= 1);
    if (strictTargets.length && rng2() < 0.55) {
      let r = pick3(strictTargets);
      pushBuzz(s2, {
        kind: "rival",
        author: r.p.name,
        tag: s2.world.clubs[r.club].name + " \xB7 \u793E\u5A92",
        uid: r.uid,
        club: r.club,
        text: `\u542C\u8BF4${coachName}\u89C4\u77E9\u7279\u522B\u4E25\uFF0C\u52A8\u4E0D\u52A8\u5C31\u52A0\u7EC3\u7ACB\u5A01\uFF1F\u8FD8\u597D\u54B1\u8FD9\u513F\u6C1B\u56F4\u81EA\u5728\u70B9\u3002`
      });
    } else if (disciplined.length) {
      let r = pick3(disciplined);
      pushBuzz(s2, {
        kind: "rival",
        author: r.p.name,
        tag: s2.world.clubs[r.club].name + " \xB7 \u793E\u5A92",
        uid: r.uid,
        club: r.club,
        text: `\u6CBB\u519B\u4E25\u660E\u624D\u662F\u5F3A\u961F\u5E95\u8272\uFF0C\u633A\u6B23\u8D4F${myClub.name}\u90A3\u8FB9\u7684\u7EAA\u5F8B\u611F\u3002`
      });
    }
  } else if (nextOppId != null) {
    let st = s2.world.clubs[nextOppId].shirts.map((uid) => s2.world.people[uid]).filter(Boolean).sort((a, b) => rating(b) - rating(a))[0];
    if (st) {
      let bondWith = rel52(s2, st.id, managerId), line = bondWith >= 1 ? `\u4E0B\u8F6E\u78B0${myClub.name}\uFF0C\u8DDF${coachName}\u8D5B\u540E\u597D\u597D\u804A\u804A\u2014\u2014\u573A\u4E0A\u5404\u51ED\u672C\u4E8B\uFF0C\u573A\u4E0B\u8FD8\u662F\u670B\u53CB\uFF01` : bondWith <= -1 ? `\u4E0B\u8F6E\u5BF9${myClub.name}\u4E0D\u7528\u591A\u8BF4\u4E86\uFF0C\u4E4B\u524D\u90A3\u4E9B\u8BDD\u6211\u90FD\u8BB0\u7740\uFF0C\u7403\u573A\u4E0A\u89C1\u771F\u7AE0\u3002` : `\u4E0B\u8F6E\u5BF9\u9635${myClub.name}\uFF0C\u6211\u4EEC\u51C6\u5907\u597D\u4E86\uFF0C\u770B\u8C01\u5148\u6572\u5F00\u5BF9\u65B9\u7403\u95E8\u3002`;
      pushBuzz(s2, { kind: "rival", author: st.name, tag: s2.world.clubs[nextOppId].name + " \xB7 \u8D5B\u524D\u53D1\u58F0", uid: st.id, club: nextOppId, text: line });
    }
  }
  let formerScored = w.games.filter((g) => g.result).flatMap(
    (g) => [g.home, g.away].filter((cid) => cid !== self).flatMap(
      (cid) => (g.lineups?.[cid] || []).filter(([uid, goals]) => goals > 0 && isFormerPlayer(s2, uid)).map(([uid, goals]) => ({ uid, club: cid, goals }))
    )
  );
  if (formerScored.length) {
    let fs = pick3(formerScored), p = s2.world.people[fs.uid], rel = rel52(s2, fs.uid, managerId);
    pushBuzz(s2, {
      kind: "former",
      author: p.name,
      tag: "\u65E7\u90E8 \xB7 " + s2.world.clubs[fs.club].name,
      uid: fs.uid,
      club: fs.club,
      text: rel >= 0 ? `\u4ECA\u65E5\u7834\u95E8 ${fs.goals} \u7403\uFF01\u6C38\u8FDC\u611F\u6FC0\u5F53\u521D\u5728${myClub.name}${coachName}\u7ED9\u7684\u4FE1\u4EFB\u4E0E\u5386\u7EC3\u3002` : `\u4ECA\u5929\u8FDB ${fs.goals} \u7403\uFF01\u5F53\u521D\u79BB\u5F00${myClub.name}\uFF0C\u5C31\u662F\u60F3\u7528\u5B9E\u529B\u8BC1\u660E\u81EA\u5DF1\u503C\u5F97\u9996\u53D1\u3002`
    });
  } else {
    let focusIds = Object.keys(s2.focusTraining || {}).filter((uid) => myClub.shirts.includes(uid));
    if (focusIds.length && rng2() < 0.65) {
      let fid = pick3(focusIds), fp = s2.world.people[fid];
      pushBuzz(s2, {
        kind: "squad",
        author: fp.name,
        tag: myClub.name + " \xB7 \u91CD\u70B9\u57F9\u517B",
        uid: fid,
        club: self,
        text: pick3([
          "\u611F\u8C22\u4FF1\u4E50\u90E8\u91CD\u70B9\u683D\u57F9\uFF01\u4ECA\u5929\u52A0\u7EC3\u5B8C\u6700\u540E\u4E00\u7EC4\u5C04\u95E8\u548C\u4F20\u7403\uFF0C\u4E89\u53D6\u4E0B\u573A\u518D\u62FF\u597D\u8868\u73B0\u3002",
          "\u6559\u7EC3\u70B9\u62E8\u7684\u90A3\u51E0\u4E2A\u7AD9\u4F4D\u7EC6\u8282\u592A\u7BA1\u7528\u4E86\uFF0C\u573A\u4E0A\u8C41\u7136\u5F00\u6717\uFF01",
          "\u538B\u529B\u8D8A\u5927\u8D8A\u60F3\u8BC1\u660E\u81EA\u5DF1\uFF0C\u7EDD\u4E0D\u8F9C\u8D1F\u8FD9\u4EFD\u4E13\u9879\u6295\u5165\u3002"
        ])
      });
    } else if (myGame) {
      let myScorer = (myGame.lineups?.[self] || []).find(([, g, a]) => g > 0 || a > 0);
      if (myScorer) {
        let sp = s2.world.people[myScorer[0]];
        pushBuzz(s2, {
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
function settleJianghuReputation(s2, phase = "mid") {
  let L = ensureJianghu(s2);
  if (!L) return { up: [], down: [] };
  let self = s2.club, managerId = s2.world.managerId, rep = L.rep, rows = s2.weeks.filter((w) => w.kind === "league").flatMap((w) => w.games.filter((f) => f.result)), pts = new Array(10).fill(0);
  for (let g of rows)
    g.result.home > g.result.away ? pts[g.home] += 3 : g.result.away > g.result.home ? pts[g.away] += 3 : (pts[g.home]++, pts[g.away]++);
  let order = pts.map((v, i) => ({ club: i, pts: v })).sort((a, b) => b.pts - a.pts || a.club - b.club), rankOf = (cid) => order.findIndex((x) => x.club === cid) + 1, myRank = rankOf(self), gameCut = phase === "mid" ? 3 : 6, scored = [];
  for (let t of s2.world.clubs) {
    if (t.id === self) continue;
    let cRank = rankOf(t.id);
    for (let uid of t.shirts) {
      let p = s2.world.people[uid], ct = s2.world.contracts[uid];
      if (!p || !ct || years(s2, p) >= 34) continue;
      let gPlayed = s2.stats[uid]?.games || 0, obey = p.preferences?.xObey ?? 0, sc = 0, why = "";
      years(s2, p) <= 22 && gPlayed <= gameCut && (rep.youth >= 2 ? (sc += 2, why = "\u4EF0\u6155\u4F60\u6562\u4E8E\u91CD\u7528\u65B0\u4EBA") : rep.youth <= -2 && (sc -= 1, why = "\u62C5\u5FC3\u53BB\u4F60\u961F\u91CC\u96BE\u83B7\u65B0\u4EBA\u673A\u4F1A")), (ct.until <= s2.season || years(s2, p) >= 30) && (rep.trust >= 2 ? (sc += 2, why ||= "\u656C\u91CD\u4F60\u8A00\u51FA\u5FC5\u884C") : rep.kind >= 2 ? (sc += 1, why ||= "\u6B23\u8D4F\u4F60\u91CD\u60C5\u62A4\u77ED") : rep.trust <= -2 && (sc -= 2, why ||= "\u5FCC\u60EE\u6B64\u524D\u98CE\u8BC4\u53D7\u632B\u4E0E\u5931\u7EA6\u4F20\u95FB")), obey >= 1 && rep.kind <= -2 && (sc += 2, why ||= "\u6B23\u8D4F\u4F60\u94C1\u8155\u4E25\u660E"), obey <= -1 && rep.kind <= -2 && (sc -= 2, why ||= "\u538C\u6076\u4F60\u7684\u9AD8\u538B\u94C1\u8155\u7BA1\u7406"), obey <= -1 && rep.kind >= 3 && (sc += 1, why ||= "\u89C9\u5F97\u4F60\u5BBD\u539A\u5305\u5BB9\u597D\u76F8\u5904"), (p.aim ?? 2) >= 3 && cRank >= 6 && myRank <= 3 && rep.bold >= 1 && (sc += 2, why ||= "\u5411\u5F80\u4F60\u8FDB\u53D6\u4E89\u51A0\u7684\u7403\u961F\u6C1B\u56F4"), sc !== 0 && scored.push({ uid, club: t.id, name: p.name, sc, why, cur: rel52(s2, uid, managerId) });
    }
  }
  let up = scored.filter((x) => x.sc >= 2 && x.cur < 2).sort((a, b) => b.sc - a.sc || rating(s2.world.people[b.uid]) - rating(s2.world.people[a.uid])).slice(0, 5), down = scored.filter((x) => x.sc <= -2 && x.cur > -2).sort((a, b) => a.sc - b.sc || rating(s2.world.people[b.uid]) - rating(s2.world.people[a.uid])).slice(0, 3);
  for (let x of up)
    link(s2, x.uid, managerId, 20, (phase === "mid" ? "\u534A\u7A0B\u5A92\u4F53\u98CE\u8BC4\uFF1A" : "\u5B63\u672B\u6C5F\u6E56\u98CE\u8BC4\uFF1A") + x.why);
  for (let x of down)
    link(s2, x.uid, managerId, -20, (phase === "mid" ? "\u534A\u7A0B\u5A92\u4F53\u98CE\u8BC4\uFF1A" : "\u5B63\u672B\u6C5F\u6E56\u98CE\u8BC4\uFF1A") + x.why);
  let tags = repLabels(s2).join(" / "), lines = [`\u672C\u9636\u6BB5\u4F60\u7684\u5A92\u4F53\u98CE\u8BC4\u5173\u952E\u8BCD\uFF1A\u3010${tags}\u3011\u3002`];
  up.length && lines.push("\u5BF9\u4F60\u5FC3\u751F\u597D\u611F\uFF08\u4EA4\u60C5 +1\uFF0C\u613F\u964D\u85AA\u6765\u6295\uFF09\uFF1A" + up.map((x) => `${x.name}\uFF08${s2.world.clubs[x.club].name} \xB7 ${x.why}\uFF09`).join("\u3001") + "\u3002"), down.length && lines.push("\u5BF9\u4F60\u5FC3\u5B58\u82A5\u8482\uFF08\u4EA4\u60C5 -1\uFF09\uFF1A" + down.map((x) => `${x.name}\uFF08${s2.world.clubs[x.club].name} \xB7 ${x.why}\uFF09`).join("\u3001") + "\u3002"), !up.length && !down.length && lines.push("\u672C\u9636\u6BB5\u5168\u8054\u76DF\u98CE\u8BC4\u6CE2\u6F9C\u4E0D\u60CA\uFF0C\u591A\u5728\u4E8B\u4EF6\u4E0E\u8D5B\u573A\u8868\u6001\u53EF\u79EF\u7D2F\u9C9C\u660E\u53E3\u7891\u3002");
  let slSet = new Set(s2.shortlist || []);
  if ([...up, ...down].filter((x) => slSet.has(x.uid)).length) {
    let upNames = up.filter((x) => slSet.has(x.uid)).map((x) => x.name + "\uFF08\u4EA4\u60C5 +1\uFF09"), downNames = down.filter((x) => slSet.has(x.uid)).map((x) => x.name + "\uFF08\u4EA4\u60C5 -1\uFF09");
    lines.push("\u2605 \u5F15\u63F4\u76EE\u6807\u52A8\u6001\uFF1A" + [...upNames, ...downNames].join("\u3001") + "\u3002");
  }
  return note(s2, phase === "mid" ? "jianghu-mid" : "jianghu-end", phase === "mid" ? "\u534A\u7A0B\u6C5F\u6E56\u98CE\u8BC4 \xB7 \u5916\u961F\u7403\u5458\u52A8\u5411" : "\u5B63\u672B\u6C5F\u6E56\u98CE\u8BC4 \xB7 \u5168\u8054\u76DF\u53E3\u7891\u7ED3\u7B97", lines.join(" ")), pushBuzz(s2, {
    kind: "media",
    author: "\u8DB3\u575B\u98CE\u5411\u6807",
    tag: phase === "mid" ? "\u534A\u7A0B\u699C\u5355" : "\u5B63\u672B\u7ED3\u7B97",
    text: up.length ? `\u3010\u53E3\u7891\u7ED3\u7B97\u3011\u51ED\u501F\u300C${tags}\u300D\uFF0C${up.slice(0, 2).map((x) => x.name).join("\u3001")}\u7B49 ${up.length} \u540D\u5916\u961F\u7403\u5458\u516C\u5F00\u6D41\u9732\u5411\u5F80\u4E4B\u610F\u3002` : `\u3010\u53E3\u7891\u7ED3\u7B97\u3011\u672C\u9636\u6BB5\u4E3B\u6559\u7EC3\u5A92\u4F53\u98CE\u8BC4\u5B9A\u683C\u4E3A\u300C${tags}\u300D\u3002`
  }), { up, down };
}

// src/game/competition/deals.js
var isSummerWindow = (s2) => !s2.draft.active && s2.day < 0, isWinterWindow = (s2) => !s2.draft.active && s2.day === 56 && s2.weeks[10]?.games?.every((f) => f.result), marketOpen = (s2) => isSummerWindow(s2) || isWinterWindow(s2);
var MAX_LISTED = 4, labels = { buy: "\u4E00\u53E3\u4EF7\u5F15\u8FDB", bosman: "\u51AC\u7A97\u514D\u7B7E\u9884\u7B7E", sell: "\u89E3\u7EA6\u9001\u8D70", keep: "\u4E00\u53E3\u4EF7\u7EED\u7EA6", replace: "\u66F4\u6362\u804C\u5458", upgrade: "\u804C\u5458\u8FDB\u4FEE\u5347\u7EA7", retain: "\u804C\u5458\u786E\u8BA4\u7559\u4EFB", inject: "\u80A1\u4E1C\u672C\u5B63\u52A0\u62E8" }, rel53 = (s2, a, b) => clamp(Math.round((bond(s2, a, b) - 50) / 20), -2, 2) || 0;
function isClubStar(s2, clubId, uid) {
  let t = club(s2, clubId);
  if (!t) return !1;
  let p = s2.world.people[uid];
  return !p || rating(p) < 75 ? !1 : t.shirts.slice().sort((a, b) => rating(s2.world.people[b]) - rating(s2.world.people[a])).slice(0, 2).includes(uid);
}
function staffTransferBoost(s2, buyerClub, sellerClub, playerId) {
  let t = club(s2, buyerClub);
  if (!t) return { discount: 0, willBonus: 0, note: "" };
  let dir = s2.world.people[t.staff?.[1]?.id] || t.staff?.[1];
  if (dir?.trait === "network" && (sellerClub != null && dir.formerClubs?.includes(sellerClub) || bond(s2, playerId, dir.id) >= 65))
    return {
      discount: 0.12,
      willBonus: 10,
      note: "\u8F6C\u4F1A\u4E3B\u7BA1" + dir.name + "\u52A8\u7528\u6C5F\u6E56\u4EBA\u8109\uFF08\u8F6C\u4F1A\u8D39 \u221212% \xB7 \u7403\u5458\u610F\u613F +10\uFF09"
    };
  let exStaff = sellerClub != null ? (t.staff || []).map((m) => s2.world.people[m.id] || m).find((m) => m?.trait === "exclub" && m.formerClubs?.includes(sellerClub)) : null;
  return exStaff ? {
    discount: 0.08,
    willBonus: 7,
    note: exStaff.name + "\u66FE\u4EFB\u804C" + club(s2, sellerClub).name + "\uFF0C\u719F\u4EBA\u7275\u7EBF\uFF08\u8F6C\u4F1A\u8D39 \u22128% \xB7 \u7403\u5458\u610F\u613F +7\uFF09"
  } : { discount: 0, willBonus: 0, note: "" };
}
function calcTransferFee(s2, p, buyerClub = s2.club, { isBosman = !1 } = {}) {
  if (!p || isBosman) return 0;
  let a = s2.world.contracts[p.id], sellerClub = a?.club;
  if (sellerClub == null) return 0;
  let base = price(s2, p), remSeasons = (a.until ?? s2.season) - s2.season, ctMult = remSeasons <= 0 ? 0.65 : remSeasons === 1 ? 1 : 1.18, seller = club(s2, sellerClub), roleMult = Array.isArray(seller?.listed) && seller.listed.includes(p.id) ? 0.8 : isClubStar(s2, sellerClub, p.id) ? 1.25 : 1, st = staffTransferBoost(s2, buyerClub, sellerClub, p.id), raw = base * ctMult * roleMult * (1 - st.discount);
  return Math.max(200, Math.round(raw / 10) * 10);
}
function evalPlayerWillingness(s2, p, buyerClub = s2.club, tierBumpInput = 0, { isBosman = !1 } = {}) {
  let w = s2.world, a = w.contracts[p.id], sellerClub = a?.club, buyer = club(s2, buyerClub), bossId = buyerClub === s2.club ? w.managerId : buyer.boss, rel = rel53(s2, p.id, bossId), former = buyerClub === s2.club && isFormerPlayer(s2, p.id), targetTier = playerTargetTier(p), baseTier = buyerClub === s2.club && rel >= 2 && rating(p) < 84 ? Math.min(3, targetTier + 1) : targetTier, baseWage = playerTierWage(baseTier), st = staffTransferBoost(s2, buyerClub, sellerClub, p.id), myAllies = friends(s2, p.id, buyerClub).length, sellerAllies = sellerClub == null ? 0 : friends(s2, p.id, sellerClub).length, sellerTarget = sellerClub == null ? 9 : club(s2, sellerClub).target;
  if (buyerClub === s2.club && rel <= -2)
    return { status: "refuse", requiredBump: 99, appliedBump: 0, requiredBoost: 999, appliedBoost: 0, baseTier, offerTier: baseTier, baseWage, offerWage: baseWage, rel, former, myAllies, staffBoostNote: st.note, label: "\u26D4 \u62D2\u7B7E", reason: p.name + "\u4E0E\u4F60\u7ED3\u6709\u6DF1\u6028\uFF08\u4EA4\u60C5 \u22122\uFF09\uFF0C\u660E\u786E\u62D2\u7EDD\u52A0\u76DF", score: -99 };
  if (sellerClub != null && rating(p) >= 78 && p.aim >= 3 && buyer.target - sellerTarget >= 3 && rel < 1 && !former)
    return { status: "refuse", requiredBump: 99, appliedBump: 0, requiredBoost: 999, appliedBoost: 0, baseTier, offerTier: baseTier, baseWage, offerWage: baseWage, rel, former, myAllies, staffBoostNote: st.note, label: "\u26D4 \u62D2\u7B7E", reason: p.name + "\u6E34\u671B\u4E89\u51A0\uFF0C\u4E0D\u613F\u4ECE" + club(s2, sellerClub).name + "\uFF08\u76EE\u6807\u524D" + sellerTarget + "\uFF09\u8F6C\u6295\u76EE\u6807\u66F4\u4F4E\u7684\u7403\u961F", score: -60 };
  let rep = buyerClub === s2.club ? s2.life?.rep || { youth: 0, kind: 0, trust: 0, bold: 0 } : { youth: 0, kind: 0, trust: 0, bold: 0 }, ageNow = years(s2, p), score2 = 0;
  score2 += (sellerTarget - buyer.target) * (p.aim + 1) * 4, score2 += rel * 18 + (former ? 8 : 0) + myAllies * 6 - sellerAllies * 4 + st.willBonus, rep.youth >= 2 && ageNow <= 23 && (score2 += 8), rep.trust >= 2 ? score2 += 5 : rep.trust <= -2 && (score2 -= 8), sellerClub == null && (score2 += 24), isBosman && (score2 += 10), a?.wageUnhappy && (score2 += 18);
  let status = "willing", requiredBump = 0, label2 = "\u2705 " + tierLabel(baseTier) + "\u613F\u6765", reason = "";
  score2 >= 0 || baseTier === 1 && score2 >= -8 ? (status = "willing", requiredBump = 0, label2 = "\u2705 " + tierLabel(baseTier) + "\u613F\u6765") : score2 >= -28 && baseTier > 1 ? (status = "bump", requiredBump = 1, label2 = "\u{1F4B0} \u9700\u63D0\u81F3" + tierLabel(baseTier - 1) + "\u6253\u52A8") : (status = "refuse", requiredBump = 99, label2 = "\u26D4 \u6682\u4E0D\u613F\u6765", reason = baseTier === 1 ? "\u5DF2\u5C5E\u4E00\u6863\u9876\u85AA\uFF0815 \u4E07/\u8F6E\uFF09\uFF0C\u6682\u65E0\u6CD5\u9760\u52A0\u85AA\u8DE8\u6863\u6253\u52A8\uFF08\u9700\u63D0\u5347\u6392\u540D\u6216\u901A\u8FC7\u6C5F\u6E56\u4EA4\u60C5\u7834\u51B0\uFF09" : "\u7403\u961F\u6392\u540D\u4E0E\u524D\u666F\u6682\u672A\u6253\u52A8\u4ED6\uFF08\u63D0\u5347\u6392\u540D\u6216\u901A\u8FC7\u6C5F\u6E56\u4EA4\u60C5\u7834\u51B0\u53EF\u964D\u95E8\u69DB\uFF09");
  let wantsBump = Number(tierBumpInput) > 0 ? 1 : 0, appliedBump = status === "refuse" || baseTier <= 1 ? 0 : wantsBump, offerTier = Math.max(1, baseTier - appliedBump), offerWage = playerTierWage(offerTier);
  return {
    status,
    requiredBump,
    appliedBump,
    requiredBoost: requiredBump,
    appliedBoost: appliedBump,
    baseTier,
    offerTier,
    baseWage,
    offerWage,
    rel,
    former,
    myAllies,
    staffBoostNote: st.note,
    label: label2,
    reason,
    score: score2
  };
}
function evalRenewalWillingness(s2, p, tierBumpInput = 0) {
  let a = s2.world.contracts[p.id], z = stay(s2, p, s2.club), rel = rel53(s2, p.id, s2.world.managerId), targetTier = playerTargetTier(p), baseTier = rel >= 2 && rating(p) < 84 && !a?.wageUnhappy ? Math.min(3, targetTier + 1) : targetTier, baseWage = playerTierWage(baseTier);
  if (a?.leaveAtEnd === !0)
    return { status: "refuse", requiredBump: 99, appliedBump: 0, requiredBoost: 999, appliedBoost: 0, baseTier, offerTier: baseTier, baseWage, offerWage: baseWage, rel, label: "\u26D4 \u5DF2\u5B9A\u79BB\u961F", reason: "\u8BE5\u7403\u5458\u5DF2\u5728\u8C08\u8BDD\u4E2D\u5B9A\u4E0B\u5B63\u672B\u79BB\u961F\uFF0C\u65E0\u6CD5\u5F3A\u7559", tenure: z.tenure, close: z.close };
  let repTrust = s2.life?.rep?.trust || 0, score2 = Math.round((z.chance - 0.58) * 100) + rel * 12 + (repTrust >= 2 ? 6 : repTrust <= -2 ? -10 : 0), status = "willing", requiredBump = 0, label2 = "\u2705 \u613F\u6309" + tierLabel(baseTier) + "\u7EED\u7EA6", reason = "";
  score2 >= 0 || baseTier === 1 && score2 >= -12 && !a?.wageUnhappy ? (status = "willing", requiredBump = 0, label2 = "\u2705 \u613F\u6309" + tierLabel(baseTier) + "\u7EED\u7EA6") : score2 >= -28 && baseTier > 1 ? (status = "bump", requiredBump = 1, label2 = "\u{1F4B0} \u9700\u63D0\u81F3" + tierLabel(baseTier - 1) + "\u7559\u4EBA") : (status = "refuse", requiredBump = 99, label2 = "\u26D4 \u51B3\u610F\u79BB\u961F", reason = a?.wageUnhappy ? "\u957F\u671F\u4E0D\u6EE1\u85AA\u6863\u4E14\u5173\u7CFB\u53D7\u635F\uFF0C\u6682\u62D2\u7EDD\u7EED\u7EA6" : "\u7403\u5458\u5BF9\u7403\u961F\u524D\u666F\u6216\u66F4\u8863\u5BA4\u5173\u7CFB\u4E0D\u6EE1\uFF0C\u6682\u62D2\u7EDD\u7EED\u7EA6");
  let wantsBump = Number(tierBumpInput) > 0 ? 1 : 0, appliedBump = status === "refuse" || baseTier <= 1 ? 0 : wantsBump, offerTier = Math.max(1, baseTier - appliedBump), offerWage = playerTierWage(offerTier);
  return {
    status,
    requiredBump,
    appliedBump,
    requiredBoost: requiredBump,
    appliedBoost: appliedBump,
    baseTier,
    offerTier,
    baseWage,
    offerWage,
    rel,
    label: label2,
    reason,
    tenure: z.tenure,
    close: z.close
  };
}
function preview(s2, action, id2, bumpOrPts = 0, out = "", opts3 = {}) {
  let ignoreWindow = !!opts3?.ignoreWindow, t = club(s2), w = s2.world, p = w.people[id2], staff = ["upgrade", "replace", "retain"].includes(action);
  if (!p || !Object.hasOwn(labels, action) || s2.draft.active) return { reason: "\u7533\u8BF7\u5BF9\u8C61\u6216\u72B6\u6001\u65E0\u6548" };
  if (s2.cover?.length || s2.weeks.at(-1).games[0]?.result) return { reason: "\u6BD4\u8D5B\u65E5\u6216\u5B63\u672B\u7ED3\u7B97\u9636\u6BB5\u6682\u4E0D\u80FD\u529E\u7406" };
  if (staff) {
    if (!t.staff.some((m) => m.id === id2)) return { reason: "\u8BE5\u804C\u5458\u5DF2\u79BB\u4EFB" };
    if (action === "retain" && p.retained === s2.season) return { reason: "\u5DF2\u786E\u8BA4\u7559\u4EFB\u81F3\u4E0B\u8D5B\u5B63" };
    if (action === "upgrade" && p.level >= 10) return { reason: "\u5DF2\u8FBE\u6700\u9AD8\u6C34\u5E73 10 \u7EA7" };
    let floor = action === "retain" ? 80 : 450 + p.level * 75, wageDelta2 = action === "upgrade" ? staffWeeklyWage({ level: p.level + 1 }) - staffWeeklyWage(p) : 0;
    return { reason: canAffordWithWage(s2, s2.club, floor, wageDelta2) ? "" : "\u5F53\u524D\u53EF\u81EA\u7531\u652F\u914D\u8D44\u91D1\u4E0D\u8DB3\uFF08\u9700 " + (floor / 10).toFixed(1) + " \u4E07\uFF0C\u5E76\u987B\u9884\u7559\u5168\u5B63\u53D1\u85AA\uFF09", staff: !0, offerFee: floor, fee: floor, buyout: 0, totalCost: floor, offerWage: 0, baseWage: 0, wageDelta: wageDelta2, willingness: { status: "willing", label: "\u2705 \u4E00\u53E3\u4EF7\u529E\u7406", requiredBump: 0, appliedBump: 0, requiredBoost: 0, appliedBoost: 0 }, rel: 0, myAllies: 0, outId: id2, other: null, staffBoostNote: "", boardChance: 1, sellerChance: null, playerChance: 1 };
  }
  let isBosman = action === "bosman", outId = action === "buy" || isBosman ? out : id2, inSquad = t.shirts.includes(outId), outPlayer = w.people[outId], a = w.contracts[id2], other = a?.club;
  if (!inSquad || p.job !== "player" || retiring(s2, p) && action !== "sell") return { reason: "\u4EBA\u9009\u65E0\u6548\u6216\u5373\u5C06\u9000\u5F79" };
  if (action === "buy" && !ignoreWindow && !marketOpen(s2)) return { reason: "\u5B63\u524D\u590F\u7A97\u4E0E\u7B2C 9 \u8F6E\u540E\u51AC\u7A97\u53EF\u529E\u7406\u5373\u65F6\u8F6C\u4F1A" };
  if (isBosman && !ignoreWindow && !isWinterWindow(s2)) return { reason: "\u51AC\u7A97\uFF08\u7B2C 9 \u8F6E\u7ED3\u675F\u540E\uFF09\u65B9\u53EF\u53D1\u8D77\u4E0B\u5B63\u514D\u7B7E\u9884\u7B7E" };
  if (isBosman && (other == null || other === s2.club)) return { reason: "\u514D\u7B7E\u9884\u7B7E\u4EC5\u9762\u5411\u5176\u4ED6\u4FF1\u4E50\u90E8\u5408\u540C\u5E74\u7403\u5458" };
  if (isBosman && ((a?.until ?? s2.season) > s2.season || retiring({ season: s2.season + 1 }, p))) return { reason: "\u8BE5\u7403\u5458\u975E\u672C\u5B63\u5408\u540C\u5230\u671F\u6216\u4E0B\u5B63\u5373\u5C06\u9000\u5F79" };
  if (isBosman && (s2.preContracts || []).some((x) => x.id === id2)) return { reason: "\u8BE5\u7403\u5458\u5DF2\u7B7E\u4E0B\u4E0B\u8D5B\u5B63\u9884\u7B7E\u534F\u8BAE" };
  if (isBosman && (s2.preContracts || []).some((x) => x.toClub === s2.club && x.outId === outId)) return { reason: outPlayer.name + "\u5DF2\u88AB\u6307\u5B9A\u4E3A\u53E6\u4E00\u7B14\u9884\u7B7E\u7684\u817E\u4F4D\u4EBA\u9009" };
  if ((action === "buy" || isBosman) && (other === s2.club || action === "buy" && other == null && !w.free.includes(id2) || isKeeper(p) !== isKeeper(outPlayer))) return { reason: "\u8BF7\u9009\u62E9\u76F8\u540C\u95E8\u5C06\u8D44\u683C\u7684\u817E\u4F4D\u4EBA\u9009" };
  if (action === "buy" && s2.requests.some((r) => r.ok && (r.out === id2 || r.id === id2 && r.action === "sell"))) return { reason: "\u672C\u5B63\u521A\u79BB\u961F\uFF0C\u4E0D\u4F1A\u7ACB\u5373\u56DE\u7B7E" };
  if (action === "keep" && a?.leaveAtEnd === !0) return { reason: "\u8BE5\u7403\u5458\u5DF2\u5728\u8C08\u8BDD\u4E2D\u5B9A\u4E0B\u5B63\u672B\u79BB\u961F\uFF0C\u65E0\u6CD5\u5F3A\u7559" };
  if (action === "keep" && retiring({ season: s2.season + 1 }, p)) return { reason: "\u8BE5\u7403\u5458\u4E0B\u8D5B\u5B63\u521D\u5373\u5C06\u9000\u5F79" };
  if (action === "keep" && a.until >= s2.season + 2 && !a.wageUnhappy) return { reason: "\u5408\u7EA6\u81F3\u5C11\u8FD8\u6709\u4E24\u4E2A\u5B8C\u6574\u8D5B\u5B63\uFF0C\u65E0\u9700\u6025\u4E8E\u7EED\u7EA6" };
  if (action === "sell") {
    let buyout2 = buyoutCost(s2, id2), next2 = w.free.map((k) => w.people[k]).filter((v) => group2(v) === group2(p) && !retiring(s2, v)).sort((x, y) => fairWage(s2, x) - fairWage(s2, y))[0];
    if (!next2) return { reason: "\u81EA\u7531\u5E02\u573A\u6682\u65E0\u540C\u4F4D\u7F6E\u66FF\u8865\u53EF\u8865\u9F50 18 \u4EBA\u540D\u5355" };
    let nextWage = fairWage(s2, next2), oldWage2 = a?.wageK || 0, wageDelta2 = nextWage - oldWage2, afford = canAffordWithWage(s2, s2.club, buyout2, wageDelta2);
    return { reason: !ignoreWindow && !marketOpen(s2) ? "\u5B63\u524D\u590F\u7A97\u4E0E\u51AC\u7A97\u65B9\u53EF\u529E\u7406\u79BB\u961F" : afford ? "" : "\u5F53\u524D\u53EF\u81EA\u7531\u652F\u914D\u8D44\u91D1\u4E0D\u8DB3\u4EE5\u652F\u4ED8\u5168\u989D\u89E3\u7EA6\u8D54\u507F\u91D1\uFF08\u9700 " + (buyout2 / 10).toFixed(1) + " \u4E07\uFF1B\u5EFA\u8BAE\u5148\u6302\u724C\u51FA\u552E\u7ED9\u5916\u961F\u514D\u8D54\u4E14\u8D5A\u8F6C\u4F1A\u8D39\u8FDB\u7559\u5B58\u4E13\u6237\uFF09", staff: !1, fee: 0, offerFee: 0, buyout: buyout2, totalCost: buyout2, offerWage: nextWage, baseWage: nextWage, wageDelta: wageDelta2, remRounds: contractRemainingRounds(s2, id2), fillName: next2.name, willingness: { status: "willing", label: "\u89E3\u7EA6\u4E70\u65AD", requiredBump: 0, appliedBump: 0, requiredBoost: 0, appliedBoost: 0 }, rel: rel53(s2, id2, w.managerId), myAllies: 0, outId: id2, other: s2.club, staffBoostNote: "", boardChance: 1, sellerChance: null, playerChance: 1 };
  }
  if (action === "keep") {
    let will2 = evalRenewalWillingness(s2, p, bumpOrPts), oldWage2 = a.wageK || 0, wageDelta2 = will2.offerWage - oldWage2, reason2 = "";
    return will2.status === "refuse" ? reason2 = will2.reason : will2.appliedBump < will2.requiredBump ? reason2 = "\u9700\u9009\u62E9\u8DE8\u6863\u5408\u540C\uFF08" + tierLabel(will2.baseTier - 1) + "\uFF09\u624D\u53EF\u6253\u52A8\u7403\u5458\u7EED\u7EA6" : canAffordWithWage(s2, s2.club, 0, wageDelta2) || (reason2 = "\u5347\u6863\u6DA8\u85AA\u540E\u5C06\u7A81\u7834\u672C\u5B63\u53D1\u85AA\u9884\u7559\u7EA2\u7EBF\uFF08\u7EDD\u4E0D\u6B20\u94B1\uFF09\uFF0C\u8BF7\u5148\u5356\u4EBA\u817E\u85AA\u6216\u5411\u80A1\u4E1C\u7533\u8BF7\u5A01\u671B\u52A0\u62E8"), { reason: reason2, staff: !1, fee: 0, offerFee: 0, buyout: 0, totalCost: 0, baseTier: will2.baseTier, offerTier: will2.offerTier, offerWage: will2.offerWage, baseWage: will2.baseWage, wageDelta: wageDelta2, willingness: will2, rel: will2.rel, myAllies: will2.close || 0, outId: id2, other: s2.club, staffBoostNote: "", boardChance: 1, sellerChance: null, playerChance: will2.status === "refuse" ? 0 : 1 };
  }
  let fee = calcTransferFee(s2, p, s2.club, { isBosman }), buyout = buyoutCost(s2, outId, { nextSeason: isBosman }), remRounds = contractRemainingRounds(s2, outId, { nextSeason: isBosman }), will = evalPlayerWillingness(s2, p, s2.club, bumpOrPts, { isBosman }), oldWage = w.contracts[outId]?.wageK || 0, wageDelta = isBosman ? 0 : will.offerWage - oldWage, totalCost = isBosman ? 0 : fee + buyout, nextSeasonCost = isBosman ? buyout : 0, reason = "";
  will.status === "refuse" ? reason = will.reason : will.appliedBump < will.requiredBump ? reason = "\u9700\u9009\u62E9\u8DE8\u6863\u5408\u540C\uFF08" + tierLabel(will.baseTier - 1) + "\uFF09\u624D\u53EF\u6EE1\u8DB3\u7403\u5458\u52A0\u76DF\u610F\u613F" : !isBosman && !canAffordWithWage(s2, s2.club, totalCost, wageDelta) && (reason = "\u5F53\u524D\u53EF\u81EA\u7531\u652F\u914D\u8D44\u91D1\u4E0D\u8DB3\uFF08\u672C\u7B14\u5171\u9700\u5360\u7528 " + ((totalCost + Math.max(0, calcPayrollReserve(s2, s2.club, wageDelta) - calcPayrollReserve(s2, s2.club))) / 10).toFixed(1) + " \u4E07\uFF0C\u5176\u4E2D\u8F6C\u4F1A\u8D39 " + (fee / 10).toFixed(1) + " \u4E07 + \u89E3\u7EA6\u8D54\u507F " + (buyout / 10).toFixed(1) + " \u4E07\uFF1B\u53EF\u5148\u6302\u724C\u5356\u4EBA\u6216\u7528\u5A01\u671B\u5411\u80A1\u4E1C\u7533\u8BF7\u672C\u5B63\u52A0\u62E8\uFF09");
  let sellerListed = other != null && Array.isArray(club(s2, other)?.listed) && club(s2, other).listed.includes(id2);
  return {
    reason,
    isBosman,
    staff: !1,
    fee,
    offerFee: fee,
    buyout,
    remRounds,
    totalCost,
    nextSeasonCost,
    baseTier: will.baseTier,
    offerTier: will.offerTier,
    offerWage: will.offerWage,
    baseWage: will.baseWage,
    wageDelta,
    willingness: will,
    rel: will.rel,
    myAllies: will.myAllies,
    outId,
    other,
    sellerListed,
    staffBoostNote: will.staffBoostNote,
    priority: 1,
    boardChance: 1,
    sellerChance: other == null || isBosman ? null : 1,
    playerChance: will.status === "refuse" ? 0 : will.appliedBump >= will.requiredBump ? 1 : 0.5
  };
}
function requestBoardInject(s2, points = 0) {
  let pv = previewBoardInject(s2, points);
  if (pv.reason || pv.amount <= 0 || pv.points <= 0) return { ok: !1, reason: pv.reason || "\u52A0\u62E8\u6761\u4EF6\u65E0\u6548" };
  let t = ensureClubVault(s2, s2.club);
  s2.points -= pv.points, t.boardInjectUsed += pv.amount, creditClubCash(s2, s2.club, "inject", "\u80A1\u4E1C\u672C\u5B63\u5A01\u671B\u52A0\u62E8\uFF08\u5A01\u671B " + fmt(pv.points) + " \u70B9\uFF09", pv.amount);
  let row2 = {
    id: s2.world.managerId,
    action: "inject",
    points: pv.points,
    out: "",
    window: s2.day < 0 ? 1 : 2,
    day: s2.day,
    title: "\u80A1\u4E1C\u672C\u5B63\u5A01\u671B\u52A0\u62E8",
    ok: !0,
    amount: 0,
    detail: "\u6295\u5165 " + fmt(pv.points) + " \u70B9\u5A01\u671B\u8BF4\u670D\u80A1\u4E1C\u52A0\u62E8 " + (pv.amount / 10).toFixed(1) + " \u4E07\u8FDB\u5165\u672C\u5B63\u65E5\u5E38\u4F59\u989D\uFF08\u5269\u4F59\u52A0\u62E8\u989D\u5EA6 " + ((t.boardInjectCap - t.boardInjectUsed) / 10).toFixed(1) + " \u4E07\uFF0C\u5B63\u672B\u6E05\u96F6\uFF09"
  };
  return s2.requests.push(row2), note(s2, "inject-" + s2.requests.length, row2.title, row2.detail + "\u3002\u672C\u5B63\u5269\u4F59\u5A01\u671B " + fmt(s2.points) + " \u70B9\u3002"), eventLog(s2, s2.club, "\u8D22\u52A1", s2.world.managerId, "\u8BF4\u670D\u80A1\u4E1C\u672C\u5B63\u52A0\u62E8 " + (pv.amount / 10).toFixed(1) + " \u4E07"), { ok: !0, amount: pv.amount, points: pv.points, detail: row2.detail, row: row2 };
}
function toggleListing(s2, uid) {
  if (s2.draft?.active) return { ok: !1, reason: "\u8BF7\u5148\u5B8C\u6210\u65B0\u79C0\u9009\u79C0" };
  let t = ensureClubVault(s2, s2.club), p = s2.world.people[uid];
  if (!p || !t.shirts.includes(uid)) return { ok: !1, reason: "\u53EA\u80FD\u6302\u724C\u672C\u961F\u4E00\u7EBF\u961F\u7403\u5458" };
  if (retiring(s2, p)) return { ok: !1, reason: "\u5373\u5C06\u9000\u5F79\u7684\u7403\u5458\u65E0\u6CD5\u6302\u724C\u51FA\u552E" };
  t.listed = t.listed.filter((id2) => t.shirts.includes(id2));
  let idx = t.listed.indexOf(uid);
  return idx >= 0 ? (t.listed.splice(idx, 1), Array.isArray(s2.offers) && (s2.offers = s2.offers.filter((o) => !(o.kind === "listed" && o.uid === uid))), { ok: !0, listed: !1, detail: "\u5DF2\u5C06 " + p.name + " \u64A4\u51FA\u6302\u724C\u51FA\u552E\u540D\u5355" }) : t.listed.length >= MAX_LISTED ? { ok: !1, reason: "\u540C\u65F6\u6700\u591A\u6302\u724C " + MAX_LISTED + " \u540D\u7403\u5458" } : (t.listed.push(uid), { ok: !0, listed: !0, detail: "\u5DF2\u5C06 " + p.name + " \u6302\u724C\u51FA\u552E\uFF08\u8F6C\u4F1A\u7A97\u5F00\u542F\u65F6\u5916\u961F\u5C06\u6309\u771F\u5B9E\u91D1\u5E93\u53D1\u51FA\u62A5\u4EF7\uFF09" });
}
function request(s2, action, id2, boostOrPts = 0, out = "") {
  if (action === "inject") return requestBoardInject(s2, boostOrPts);
  let q = preview(s2, action, id2, boostOrPts, out);
  if (q.reason) return !1;
  let w = s2.world, t = ensureClubVault(s2, s2.club), p = w.people[id2], row2 = { id: id2, action, points: 0, out, window: s2.day < 0 ? 1 : 2, day: s2.day, title: labels[action] + " \xB7 " + p.name, ok: !0, amount: 0 };
  s2.requests.push(row2);
  function finish(detail, spentAmt = 0) {
    return row2.detail = detail, row2.amount = spentAmt, spentAmt > 0 && (t.spent = (t.spent || 0) + spentAmt), syncClubEconomyFields(s2, s2.club), note(s2, "request-" + s2.requests.length, row2.title, detail, null, { uid: id2 }), eventLog(s2, s2.club, action === "buy" || action === "bosman" || action === "sell" ? "\u8F6C\u4F1A" : "\u8463\u4E8B\u4F1A", id2, detail), row2;
  }
  if (q.staff) {
    let cost = q.fee;
    if (!spendClubCash(s2, s2.club, "staff_ops", row2.title, cost).ok) return !1;
    if (action === "retain")
      return p.retained = s2.season, t.staff[p.role] = p, finish("\u786E\u8BA4\u7EED\u7559\u81F3\u4E0B\u8D5B\u5B63\uFF0C\u652F\u4ED8 " + (cost / 10).toFixed(1) + " \u4E07", cost);
    if (action === "upgrade") {
      let oldLvl = p.level;
      return p.level = Math.min(10, p.level + 1), p.fame = (p.fame || 30) + 4, t.staff[p.role] = p, memory(s2, id2, "\u7ECF\u4FF1\u4E50\u90E8\u9001\u5F80\u6DF1\u9020\u8FDB\u4FEE\uFF0C" + staffRoles[p.role][0] + "\u6C34\u5E73\u5347\u81F3 " + p.level), finish(p.name + " \u5B8C\u6210\u6DF1\u9020\uFF0C" + staffRoles[p.role][0] + "\u6C34\u5E73 " + oldLvl + " \u2192 " + p.level + "\uFF08\u82B1\u8D39 " + (cost / 10).toFixed(1) + " \u4E07\uFF0C\u65B0\u5468\u85AA " + (staffWeeklyWage(p) / 10).toFixed(1) + " \u4E07\uFF09", cost);
    }
    let { cand } = hireFromStaffPool(s2, s2.club, p.role);
    return memory(s2, id2, "\u4FF1\u4E50\u90E8\u8C03\u6574\u5C97\u4F4D\uFF0C\u7531" + cand.name + "\u63A5\u66FF"), finish(cand.name + " \u7531\u6C5F\u6E56\u5F85\u8058\u6C60\u63A5\u4EFB" + staffRoles[p.role][0] + "\uFF08\u6C34\u5E73 " + cand.level + "\uFF09\uFF0C\u82B1\u8D39 " + (cost / 10).toFixed(1) + " \u4E07", cost);
  }
  if (action === "keep") {
    let a = w.contracts[id2];
    return a.until = Math.max(s2.season + 2, a.until + 2), a.wageK = q.offerWage, a.tier = contractTier(q.offerWage), a.signedSeason = s2.season, delete a.wageUnhappy, delete a.wagePactSeason, Array.isArray(t.listed) && (t.listed = t.listed.filter((x) => x !== id2)), memory(s2, id2, "\u4E0E" + t.name + "\u5B8C\u6210\u7EED\u7EA6\u81F3\u7B2C " + a.until + " \u5B63\uFF08" + tierLabel(a.tier) + "\uFF09"), finish("\u4E00\u53E3\u4EF7\u7EED\u7EA6\u81F3\u7B2C " + a.until + " \u5B63\uFF08" + tierLabel(a.tier) + " \xB7 \u5468\u85AA " + (q.offerWage / 10).toFixed(1) + " \u4E07 \xB7 0 \u7B7E\u5B57\u8D39\uFF09", 0);
  }
  if (action === "sell") {
    let next2 = w.free.map((k) => w.people[k]).filter((v) => group2(v) === group2(p) && !retiring(s2, v)).sort((x, y) => fairWage(s2, x) - fairWage(s2, y))[0];
    if (!next2) return !1;
    let buyout2 = q.buyout;
    if (buyout2 > 0 && !spendClubCash(s2, s2.club, "buyout", "\u89E3\u7EA6\u8D54\u507F \xB7 " + p.name, buyout2).ok) return !1;
    let salary = fairWage(s2, next2), oldNum2 = shirtOf2(s2, s2.club, p.id);
    return release(s2, p), sign(s2, s2.club, id2, next2, salary, 2, oldNum2), t.listed = t.listed.filter((x) => x !== id2), s2.focusTraining && delete s2.focusTraining[id2], Array.isArray(s2.offers) && (s2.offers = s2.offers.filter((o) => o.uid !== id2)), onPlayerDeparted(s2, id2), memory(s2, id2, "\u89E3\u7EA6\u79BB\u5F00" + t.name + "\uFF08\u83B7\u5269\u4F59\u5408\u540C\u8D54\u507F " + (buyout2 / 10).toFixed(1) + " \u4E07\uFF09"), memory(s2, next2.id, "\u81EA\u7531\u52A0\u76DF" + t.name + "\u63A5\u66FF" + p.name), pushBuzz(s2, { kind: "media", author: "\u4F53\u575B\u98CE\u5411\u6807", tag: "\u8F6C\u4F1A\u52A8\u6001", uid: id2, club: s2.club, text: "\u3010\u5B98\u5BA3\u3011" + t.name + "\u652F\u4ED8 " + (buyout2 / 10).toFixed(1) + " \u4E07\u89E3\u7EA6\u8D54\u507F\u91D1\u4E0E" + p.name + "\u5206\u624B\uFF0C\u514D\u7B7E" + next2.name + "\u8865\u7F3A\u3002" }), finish("\u5DF2\u652F\u4ED8\u5168\u989D\u5269\u4F59\u5408\u540C\u8D54\u507F\u91D1 " + (buyout2 / 10).toFixed(1) + " \u4E07\u89E3\u7EA6 " + p.name + "\uFF0C" + next2.name + "\uFF08\u5468\u85AA " + (salary / 10).toFixed(1) + " \u4E07\uFF09\u81EA\u7531\u52A0\u76DF\u8865\u7F3A", buyout2);
  }
  if (action === "bosman") {
    s2.preContracts ??= [];
    let outPlayer = w.people[out];
    return s2.preContracts.push({
      id: id2,
      fromClub: q.other,
      toClub: s2.club,
      outId: out,
      wageK: q.offerWage,
      season: s2.season + 1
    }), Array.isArray(s2.shortlist) && (s2.shortlist = s2.shortlist.filter((x) => x !== id2)), memory(s2, id2, "\u51AC\u7A97\u4E0E" + t.name + "\u7B7E\u4E0B\u4E0B\u8D5B\u5B63\u514D\u7B7E\u9884\u7B7E\u534F\u8BAE\uFF080 \u8F6C\u4F1A\u8D39\uFF09"), pushBuzz(s2, { kind: "media", author: "\u8DB3\u575B\u98CE\u5411\u6807", tag: "\u51AC\u7A97\u514D\u7B7E", uid: id2, club: s2.club, text: "\u3010\u51AC\u7A97\u62A2\u7B7E\u3011" + t.name + "\u4E0E" + club(s2, q.other).name + "\u5408\u540C\u5E74\u7403\u5458" + p.name + "\u8FBE\u6210\u4E0B\u5B63\u514D\u7B7E\u9884\u7B7E\u534F\u8BAE\uFF0C0 \u8F6C\u4F1A\u8D39\u9501\u5B9A\u5F3A\u63F4\uFF01" }), finish("\u5DF2\u4E0E " + p.name + " \u8FBE\u6210\u4E0B\u5B63\u514D\u7B7E\u9884\u7B7E\uFF080 \u8F6C\u4F1A\u8D39 \xB7 \u65B0\u5468\u85AA " + (q.offerWage / 10).toFixed(1) + " \u4E07\uFF09\uFF0C\u5C06\u4E8E\u7B2C " + (s2.season + 1) + " \u5B63\u521D\u63A5\u66FF " + outPlayer.name + (q.nextSeasonCost > 0 ? "\uFF08\u4E0B\u5B63\u521D\u9700\u4ED8 " + outPlayer.name + " \u5269\u4F59\u5408\u540C\u8D54\u507F " + (q.nextSeasonCost / 10).toFixed(1) + " \u4E07\uFF09" : "\uFF08\u5408\u540C\u5230\u671F\u65E0\u7F1D\u4EA4\u63A5\uFF0C0 \u8D54\u507F\u91D1\uFF09"), 0);
  }
  let old = w.people[out], fee = q.fee, buyout = q.buyout;
  if (q.other != null && fee > 0) {
    let seller = club(s2, q.other);
    if (!transferClubCash(s2, s2.club, q.other, "\u5F15\u8FDB " + p.name + "\uFF08\u8F6C\u4F1A\u8D39\uFF09", "\u8F6C\u51FA " + p.name + "\uFF08\u5356\u7ED9" + t.name + "\uFF09", fee)) return !1;
    let sellerNum = shirtOf2(s2, q.other, id2), fill = w.free.map((k) => w.people[k]).filter((v) => group2(v) === group2(p) && !retiring(s2, v)).sort((x, y) => rating(y) - rating(x))[0] || scout(s2, group2(p));
    sign(s2, q.other, id2, fill, Math.min(w.contracts[id2]?.wageK || fairWage(s2, fill), fairWage(s2, fill)), 2, sellerNum), Array.isArray(seller.listed) && (seller.listed = seller.listed.filter((x) => x !== id2)), memory(s2, fill.id, "\u52A0\u76DF" + seller.name + "\u63A5\u66FF" + p.name), syncClubEconomyFields(s2, q.other), Array.isArray(s2.shortlist) && s2.shortlist.includes(fill.id) && note(s2, "sl-taken-" + s2.season + "-" + fill.id, "\u5F15\u63F4\u76EE\u6807\u52A8\u6001 \xB7 " + fill.name, "\u4F60\u5173\u6CE8\u6E05\u5355\u4E2D\u7684\u81EA\u7531\u7403\u5458 " + fill.name + " \u5DF2\u88AB " + seller.name + " \u7B7E\u4E0B\u9876\u66FF\u7A7A\u7F3A\u3002", null, { uid: fill.id });
  }
  if (buyout > 0 && !spendClubCash(s2, s2.club, "buyout", "\u89E3\u7EA6\u8D54\u507F \xB7 " + old.name, buyout).ok) return !1;
  let oldNum = shirtOf2(s2, s2.club, old.id);
  release(s2, old), sign(s2, s2.club, out, p, q.offerWage, 3, oldNum), t.listed = t.listed.filter((x) => x !== out), Array.isArray(s2.shortlist) && (s2.shortlist = s2.shortlist.filter((x) => x !== id2)), Array.isArray(s2.offers) && (s2.offers = s2.offers.filter((o) => o.uid !== out)), s2.focusTraining && delete s2.focusTraining[out];
  let L = ensureJianghu(s2);
  return L && !L.everCoached.includes(id2) && L.everCoached.push(id2), onPlayerDeparted(s2, out), onPlayerSigned(s2, id2), memory(s2, out, "\u4E3A" + p.name + "\u817E\u51FA\u540D\u989D\u89E3\u7EA6\u79BB\u961F\uFF08\u83B7\u8D54 " + (buyout / 10).toFixed(1) + " \u4E07\uFF09", id2), memory(s2, id2, q.rel >= 1 ? "\u5FF5\u53CA\u4E0E\u4E3B\u6559\u7EC3\u7684\u4EA4\u60C5\u964D\u85AA\u52A0\u76DF" + t.name : "\u4E00\u53E3\u4EF7\u8F6C\u4F1A\u52A0\u76DF" + t.name), pushBuzz(s2, { kind: "media", author: "\u8DB3\u575B\u98CE\u5411\u6807", tag: "\u91CD\u78C5\u8F6C\u4F1A", uid: id2, club: s2.club, text: "\u3010\u5B98\u5BA3\u3011" + t.name + (fee > 0 ? "\u4EE5 " + (fee / 10).toFixed(1) + " \u4E07\u4E00\u53E3\u4EF7\u7B7E\u4E0B" : "\u81EA\u7531\u7B7E\u4E0B") + p.name + "\uFF08\u5468\u85AA " + (q.offerWage / 10).toFixed(1) + " \u4E07\uFF09\uFF01" }), finish("\u4E00\u53E3\u4EF7\u7B7E\u4E0B " + p.name + "\uFF08\u8F6C\u4F1A\u8D39 " + (fee / 10).toFixed(1) + " \u4E07 \xB7 \u5468\u85AA " + (q.offerWage / 10).toFixed(1) + " \u4E07" + (buyout > 0 ? " \xB7 \u89E3\u7EA6\u8D54\u507F " + old.name + " " + (buyout / 10).toFixed(1) + " \u4E07" : " \xB7 0 \u89E3\u7EA6\u8D54\u507F") + "\uFF09", fee + buyout);
}
function acceptOffer(s2, offerId) {
  if (!marketOpen(s2)) return { ok: !1, reason: "\u4EC5\u5728\u8F6C\u4F1A\u7A97\u53E3\u5F00\u542F\u65F6\u53EF\u6210\u4EA4\u62A5\u4EF7" };
  let idx = (s2.offers || []).findIndex((o) => o.id === offerId);
  if (idx < 0) return { ok: !1, reason: "\u8BE5\u62A5\u4EF7\u5DF2\u8FC7\u671F\u6216\u4E0D\u5B58\u5728" };
  let offer = s2.offers[idx], w = s2.world, t = ensureClubVault(s2, s2.club), buyer = ensureClubVault(s2, offer.buyerClub), p = w.people[offer.uid];
  if (!p || !t.shirts.includes(offer.uid)) return { ok: !1, reason: "\u8BE5\u7403\u5458\u5DF2\u4E0D\u5728\u672C\u961F\u540D\u5355" };
  let buyerOut = roster(s2, offer.buyerClub).filter((x) => isKeeper(x) === isKeeper(p)).sort((a, b) => buyoutCost(s2, a.id) - buyoutCost(s2, b.id) || rating(a) - rating(b))[0];
  if (!buyerOut) return { ok: !1, reason: "\u4E70\u65B9\u6682\u65E0\u540C\u8D44\u683C\u4F4D\u7F6E\u53EF\u817E\u51FA" };
  let buyerBuyout = buyoutCost(s2, buyerOut.id), newWage = fairWage(s2, p), buyerWageDelta = newWage - (w.contracts[buyerOut.id]?.wageK || 0);
  if (!canAffordWithWage(s2, offer.buyerClub, offer.fee + buyerBuyout, buyerWageDelta))
    return s2.offers.splice(idx, 1), { ok: !1, reason: buyer.name + " \u5F53\u524D\u91D1\u5E93\u8D44\u91D1\u5DF2\u53D8\u52A8\uFF0C\u65E0\u529B\u5B8C\u6210\u6B64\u7B14\u62A5\u4EF7\uFF08\u62A5\u4EF7\u5DF2\u64A4\u56DE\uFF09" };
  let fill = w.free.map((k) => w.people[k]).filter((v) => isKeeper(v) === isKeeper(p) && !retiring(s2, v)).sort((x, y) => fairWage(s2, x) - fairWage(s2, y))[0] || scout(s2, group2(p)), fillWage = fairWage(s2, fill);
  if (!transferClubCash(s2, offer.buyerClub, s2.club, "\u5F15\u8FDB " + p.name + "\uFF08\u4ECE" + t.name + "\uFF09", "\u51FA\u552E " + p.name + "\uFF08\u8F6C\u6295" + buyer.name + "\uFF09", offer.fee))
    return { ok: !1, reason: "\u4E70\u65B9\u73B0\u91D1\u5212\u8F6C\u5931\u8D25" };
  buyerBuyout > 0 && spendClubCash(s2, offer.buyerClub, "buyout", "\u89E3\u7EA6\u8D54\u507F \xB7 " + buyerOut.name, buyerBuyout);
  let userNum = shirtOf2(s2, s2.club, p.id), buyerNum = shirtOf2(s2, offer.buyerClub, buyerOut.id);
  return sign(s2, s2.club, p.id, fill, fillWage, 2, userNum), release(s2, buyerOut), sign(s2, offer.buyerClub, buyerOut.id, p, newWage, 3, buyerNum), t.listed = t.listed.filter((x) => x !== p.id), s2.focusTraining && delete s2.focusTraining[p.id], s2.offers = s2.offers.filter((o) => o.uid !== p.id), onPlayerDeparted(s2, p.id), syncClubEconomyFields(s2, s2.club), syncClubEconomyFields(s2, offer.buyerClub), memory(s2, p.id, "\u4EE5 " + (offer.fee / 10).toFixed(1) + " \u4E07\u8F6C\u4F1A\u8D39\u4ECE" + t.name + "\u52A0\u76DF" + buyer.name), memory(s2, fill.id, "\u81EA\u7531\u52A0\u76DF" + t.name + "\u63A5\u66FF\u8F6C\u51FA\u7684" + p.name), eventLog(s2, s2.club, "\u8F6C\u4F1A", p.id, "\u4EE5 " + (offer.fee / 10).toFixed(1) + " \u4E07\u51FA\u552E\u7ED9" + buyer.name + "\uFF0C\u514D\u7B7E" + fill.name + "\u8865\u7F3A"), eventLog(s2, offer.buyerClub, "\u8F6C\u4F1A", p.id, "\u4EE5 " + (offer.fee / 10).toFixed(1) + " \u4E07\u4ECE" + t.name + "\u7B7E\u4E0B" + p.name), pushBuzz(s2, { kind: "media", author: "\u8DB3\u575B\u98CE\u5411\u6807", tag: offer.kind === "poach" ? "\u8C6A\u95E8\u6316\u89D2\u6210\u4EA4" : "\u6302\u724C\u5957\u73B0", uid: p.id, club: offer.buyerClub, text: "\u3010\u5B98\u5BA3\u3011" + buyer.name + "\u8C6A\u63B7 " + (offer.fee / 10).toFixed(1) + " \u4E07\u4ECE" + t.name + "\u6316\u8D70" + p.name + "\uFF0C" + t.name + "\u91D1\u5E93\u5927\u7B14\u8FDB\u8D26\u5E76\u817E\u51FA\u9AD8\u85AA\u7A7A\u95F4\uFF01" }), { ok: !0, fee: offer.fee, detail: "\u5DF2\u4EE5 " + (offer.fee / 10).toFixed(1) + " \u4E07\u5C06 " + p.name + " \u51FA\u552E\u7ED9 " + buyer.name + "\uFF080 \u8D54\u507F\u91D1 \xB7 \u771F\u5B9E\u5165\u8D26\u91D1\u5E93\uFF09\uFF0C" + fill.name + " \u81EA\u7531\u52A0\u76DF\u8865\u7F3A" };
}
function rejectOffer(s2, offerId) {
  let idx = (s2.offers || []).findIndex((o) => o.id === offerId);
  if (idx < 0) return { ok: !1, reason: "\u8BE5\u62A5\u4EF7\u5DF2\u4E0D\u5B58\u5728" };
  let offer = s2.offers[idx];
  s2.offers.splice(idx, 1);
  let p = s2.world.people[offer.uid], buyer = club(s2, offer.buyerClub), t = club(s2), moodNote = "";
  if (offer.kind === "poach" && p && buyer && buyer.target < t.target && p.aim >= 3) {
    let cur = bond(s2, p.id, s2.world.managerId);
    link(s2, p.id, s2.world.managerId, Math.max(-20, -cur), "\u5F3A\u786C\u62D2\u7EDD" + buyer.name + "\u91CD\u91D1\u6316\u89D2"), moodNote = "\uFF1B" + p.name + "\u6E34\u671B\u4E89\u51A0\uFF0C\u5BF9\u88AB\u62E6\u4E0B\u8C6A\u95E8\u9080\u7EA6\u7565\u611F\u9057\u61BE\uFF08\u4EA4\u60C5 \u22121\uFF09";
  }
  return { ok: !0, detail: "\u5DF2\u62D2\u7EDD " + buyer.name + " \u5BF9 " + p.name + " \u7684 " + (offer.fee / 10).toFixed(1) + " \u4E07\u62A5\u4EF7" + moodNote };
}
function applySeasonPreContracts(s2, previous) {
  let list3 = Array.isArray(previous?.preContracts) ? previous.preContracts : [];
  if (!list3.length) return [];
  let w = s2.world, done = [];
  for (let pc of list3) {
    if (pc.season !== s2.season) continue;
    let p = w.people[pc.id], outP = w.people[pc.outId], toT = ensureClubVault(s2, pc.toClub), fromT = pc.fromClub != null ? ensureClubVault(s2, pc.fromClub) : null;
    if (!p || !outP || !toT || !toT.shirts.includes(pc.outId) || retiring(s2, p) || isKeeper(p) !== isKeeper(outP)) continue;
    let a = w.contracts[pc.id];
    if (a?.club != null && a.club !== pc.fromClub) continue;
    let outA = w.contracts[pc.outId], outRet = retiring(s2, outP), buyout = !outA || outA.leaveAtEnd || outRet || outA.until < s2.season ? 0 : Math.max(0, (outA.until - s2.season + 1) * 18 * (outA.wageK || 0));
    if (buyout > 0 && !canAffordWithWage(s2, pc.toClub, buyout, 0)) {
      pc.toClub === s2.club && note(s2, "bosman-cancel-" + pc.id, "\u514D\u7B7E\u9884\u7B7E\u53D6\u6D88 \xB7 " + p.name, "\u65B0\u8D5B\u5B63\u521D\u91D1\u5E93\u4E0D\u8DB3\u4EE5\u652F\u4ED8 " + outP.name + " \u5269\u4F59\u5408\u540C\u8D54\u507F\u91D1 " + (buyout / 10).toFixed(1) + " \u4E07\uFF0C" + p.name + " \u7684\u514D\u7B7E\u9884\u7B7E\u534F\u8BAE\u5DF2\u4F5C\u5E9F\u3002", null, { uid: pc.id });
      continue;
    }
    if (buyout > 0 && spendClubCash(s2, pc.toClub, "buyout", "\u514D\u7B7E\u817E\u4F4D\u89E3\u7EA6\u8D54\u507F \xB7 " + outP.name, buyout), fromT && fromT.shirts.includes(pc.id)) {
      let fNum = shirtOf2(s2, pc.fromClub, pc.id), temp = w.free.map((k) => w.people[k]).find((v) => isKeeper(v) === isKeeper(p) && !retiring(s2, v)) || scout(s2, group2(p));
      sign(s2, pc.fromClub, pc.id, temp, fairWage(s2, temp), 1, fNum), w.contracts[temp.id].since = s2.season - 1, w.contracts[temp.id].until = s2.season - 1, w.contracts[temp.id].leaveAtEnd = !0;
    }
    let toNum = shirtOf2(s2, pc.toClub, pc.outId);
    if (release(s2, outP, outRet), sign(s2, pc.toClub, pc.outId, p, pc.wageK || fairWage(s2, p), 3, toNum), outRet && transitionRetiringPlayer(s2, outP, pc.toClub), pc.toClub === s2.club) {
      let L = ensureJianghu(s2);
      L && !L.everCoached.includes(pc.id) && L.everCoached.push(pc.id), onPlayerSigned(s2, pc.id), note(s2, "bosman-arr-" + pc.id, "\u514D\u7B7E\u5F3A\u63F4\u62A5\u5230 \xB7 " + p.name, p.name + " \u5DF2\u6309\u51AC\u7A97\u514D\u7B7E\u9884\u7B7E\u534F\u8BAE\u6B63\u5F0F\u52A0\u76DF" + toT.name + "\uFF080 \u8F6C\u4F1A\u8D39 \xB7 \u5468\u85AA " + ((pc.wageK || fairWage(s2, p)) / 10).toFixed(1) + " \u4E07\uFF09\uFF0C\u63A5\u66FF " + outP.name + (buyout > 0 ? "\uFF08\u652F\u4ED8\u5269\u4F59\u5408\u540C\u8D54\u507F " + (buyout / 10).toFixed(1) + " \u4E07\uFF09" : "\uFF080 \u8D54\u507F\u91D1\u65E0\u7F1D\u4EA4\u63A5\uFF09") + "\u3002", null, { uid: pc.id });
    }
    memory(s2, pc.id, "\u5408\u540C\u5230\u671F\u514D\u7B7E\u52A0\u76DF" + toT.name), eventLog(s2, pc.toClub, "\u514D\u7B7E", pc.id, "\u5408\u540C\u5230\u671F 0 \u8F6C\u4F1A\u8D39\u52A0\u76DF\uFF0C\u63A5\u66FF" + outP.name), syncClubEconomyFields(s2, pc.toClub), done.push(pc);
  }
  return done;
}
function findWageAskCandidate(s2, clubId = s2.club) {
  let w = s2.world, t = club(s2, clubId);
  if (!t) return null;
  let cands = [];
  for (let uid of t.shirts) {
    let p = w.people[uid], a = w.contracts[uid];
    if (!p || !a || retiring({ season: s2.season + 1 }, p) || a.leaveAtEnd) continue;
    let signedAt = a.signedSeason ?? a.since ?? 1;
    if (s2.season - signedAt < 1 || a.wagePactSeason === s2.season || a.wageAskSeason === s2.season) continue;
    let curTier = contractTier(a.wageK), wantTier = playerTargetTier(p);
    if (curTier <= wantTier) continue;
    let r = rating(p), recentHonor = (p.honours || []).some((h) => h.season >= s2.season - 1), severeJump = curTier === 3 && wantTier === 1, superstarJump = curTier === 2 && wantTier === 1 && (r >= 80 || recentHonor);
    !severeJump && !superstarJump || cands.push({ uid, p, a, curTier, wantTier, rating: r, severeJump });
  }
  return cands.sort((x, y) => Number(y.severeJump) - Number(x.severeJump) || y.rating - x.rating), cands[0] || null;
}
function promptWageAsk(s2, timing = "winter", rows = null) {
  let cand = findWageAskCandidate(s2, s2.club);
  if (!cand) return null;
  let { uid, p, a, curTier, wantTier } = cand, wantWage = playerTierWage(wantTier), id2 = "wage-ask-" + s2.season + "-" + timing + "-" + uid;
  if (s2.inbox.some((m) => m.id === id2)) return null;
  a.wageAskSeason = s2.season;
  let myPlace = Array.isArray(rows) ? rows.findIndex((r) => r.club === s2.club) + 1 : 5, canSoothe = rel53(s2, uid, s2.world.managerId) >= 1 || myPlace <= 3, choices = [
    ["upgrade", "\u5F53\u573A\u63D0\u6863\u7EED\u7EA6\uFF1A\u5347\u81F3\u300C" + tierLabel(wantTier) + "\uFF08" + (wantWage / 10).toFixed(0) + " \u4E07/\u8F6E\uFF09\u300D\u5E76\u5EF6\u7B7E 2 \u5B63\uFF080 \u7B7E\u5B57\u8D39 \xB7 \u4EA4\u60C5 +1\uFF09"],
    ["soothe", "\u8BDA\u6073\u5B89\u629A\uFF1A\u4EE5\u4EA4\u60C5/\u4E89\u51A0\u524D\u666F\u7A33\u4F4F\u672C\u5B63\uFF08" + (canSoothe ? "\u5F53\u524D\u4EA4\u60C5/\u6392\u540D\u8FBE\u6807\uFF0C\u53EF\u5148\u6309\u539F\u85AA\u62FC\u5B8C\u672C\u5B63" : "\u5F53\u524D\u4EA4\u60C5\u4E0E\u6392\u540D\u504F\u5F31\uFF0C\u5B89\u629A\u53EF\u80FD\u6536\u6548\u6709\u9650") + "\uFF09"],
    ["hold", "\u6309\u539F\u5408\u540C\u6267\u884C\uFF0C\u6682\u4E0D\u6DA8\u85AA\uFF08\u4EA4\u60C5 \u22121\uFF0C\u7403\u5458\u5C06\u6302\u300C\u6E34\u671B\u52A0\u85AA\u300D\u4E0D\u6EE1\u6807\u8BB0\uFF09"]
  ], body = p.name + "\uFF08\u8BC4\u5206 " + rating(p) + " \xB7 \u5F53\u524D\u6301 " + tierLabel(curTier) + " " + (a.wageK / 10).toFixed(0) + " \u4E07/\u8F6E\u5408\u540C\uFF09\u5DF2\u6210\u957F\u4E3A\u7403\u961F\u7EDD\u5BF9\u6838\u5FC3\uFF0C\u5E0C\u671B\u83B7\u5F97\u4E0E\u5176\u8EAB\u4EF7\u5339\u914D\u7684\u300C" + tierLabel(wantTier) + "\uFF08" + (wantWage / 10).toFixed(0) + " \u4E07/\u8F6E\uFF09\u300D\u5408\u540C\u3002";
  return s2.inbox.unshift({
    day: s2.day,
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
function resolveWageAsk(s2, item, key2) {
  let w = s2.world, t = ensureClubVault(s2, s2.club), uid = item.uid, p = w.people[uid], a = w.contracts[uid];
  if (!p || !a || !t.shirts.includes(uid))
    return item.resolution = "\u8BE5\u7403\u5458\u5DF2\u4E0D\u5728\u672C\u961F\u540D\u5355\uFF0C\u8BC9\u6C42\u81EA\u52A8\u5173\u95ED\u3002", !0;
  let wantTier = item.wantTier || 1, wantWage = item.wantWage || playerTierWage(wantTier);
  if (key2 === "upgrade") {
    let wageDelta = wantWage - (a.wageK || 0);
    return canAffordWithWage(s2, s2.club, 0, wageDelta) ? (a.wageK = wantWage, a.tier = wantTier, a.until = Math.max(s2.season + 2, a.until + 1), a.signedSeason = s2.season, delete a.wageUnhappy, delete a.wagePactSeason, link(s2, uid, w.managerId, 14, "\u4FF1\u4E50\u90E8\u4E3B\u52A8\u63D0\u6863\u52A0\u85AA\u81F3" + tierLabel(wantTier)), syncClubEconomyFields(s2, s2.club), memory(s2, uid, "\u51ED\u51FA\u8272\u8868\u73B0\u83B7" + t.name + "\u63D0\u6863\u81F3" + tierLabel(wantTier) + "\uFF08" + (wantWage / 10).toFixed(0) + " \u4E07/\u8F6E\uFF09"), eventLog(s2, s2.club, "\u7EED\u7EA6", uid, "\u63D0\u6863\u5347\u81F3" + tierLabel(wantTier) + "\u5E76\u5EF6\u7B7E\u81F3\u7B2C " + a.until + " \u5B63"), item.resolution = "\u5DF2\u5F53\u573A\u5C06 " + p.name + " \u63D0\u6863\u81F3\u300C" + tierLabel(wantTier) + "\uFF08" + (wantWage / 10).toFixed(0) + " \u4E07/\u8F6E\uFF09\u300D\u5E76\u5EF6\u7B7E\u81F3\u7B2C " + a.until + " \u5B63\uFF080 \u7B7E\u5B57\u8D39 \xB7 \u4EA4\u60C5 +1\uFF09\uFF0C\u6838\u5FC3\u5F7B\u5E95\u7A33\u4F4F\uFF01", !0) : (a.wageUnhappy = !0, link(s2, uid, w.managerId, -10, "\u7403\u961F\u53D1\u85AA\u7A7A\u95F4\u7D27\u5F20\uFF0C\u672A\u80FD\u5F53\u573A\u5151\u73B0\u63D0\u6863\u52A0\u85AA"), item.resolution = "\u5F53\u524D\u672C\u5B63\u53D1\u85AA\u9884\u7559\u5DF2\u903C\u8FD1\u7EA2\u7EBF\uFF08\u7EDD\u4E0D\u6B20\u94B1\uFF09\uFF0C\u6682\u65E0\u6CD5\u76F4\u63A5\u5347\u81F3" + tierLabel(wantTier) + "\u3002\u53EF\u5148\u6302\u724C\u817E\u85AA\u6216\u5728\u8463\u4E8B\u4F1A\u7528\u5A01\u671B\u7533\u8BF7\u52A0\u62E8\u540E\u518D\u5728\u7403\u5458\u6863\u6848\u4E3A\u5176\u7EED\u7EA6\uFF1B" + p.name + "\u6682\u611F\u5931\u843D\uFF08\u4EA4\u60C5 \u22121\uFF0C\u6302\u300C\u6E34\u671B\u52A0\u85AA\u300D\u6807\u8BB0\uFF09\u3002", !0);
  }
  return key2 === "soothe" ? (item.canSoothe ? (a.wagePactSeason = s2.season, delete a.wageUnhappy, memory(s2, uid, "\u4E3B\u5E05\u8BDA\u6073\u5B89\u629A\u540E\u540C\u610F\u5148\u6309\u539F\u5408\u540C\u5168\u529B\u8E22\u5B8C\u672C\u5B63"), item.resolution = "\u4F60\u4EE5\u4EA4\u60C5\u4E0E\u7403\u961F\u4E89\u51A0\u524D\u666F\u8BDA\u6073\u5B89\u629A\u4E86 " + p.name + "\uFF0C\u4ED6\u70B9\u5934\u540C\u610F\u5148\u6309\u539F\u85AA\u62FC\u5B8C\u672C\u5B63\uFF08\u672C\u5B63\u4E0D\u518D\u95F9\u52A0\u85AA\uFF09\u3002") : (a.wageUnhappy = !0, link(s2, uid, w.managerId, -12, "\u753B\u997C\u5B89\u629A\u672A\u80FD\u6253\u52A8\u6E34\u671B\u5339\u914D\u8EAB\u4EF7\u7684\u6838\u5FC3"), item.resolution = "\u76EE\u524D\u4EA4\u60C5\u4E0E\u7403\u961F\u6392\u540D\u5C1A\u4E0D\u8DB3\u4EE5\u670D\u4F17\uFF0C" + p.name + "\u5BF9\u6682\u7F13\u6DA8\u85AA\u611F\u5230\u5931\u843D\uFF08\u4EA4\u60C5 \u22121\uFF0C\u6302\u300C\u6E34\u671B\u52A0\u85AA\u300D\u6807\u8BB0\uFF0C\u82E5\u6301\u7EED\u65E0\u89C6\u53EF\u80FD\u5438\u5F15\u8C6A\u95E8\u6316\u89D2\u6216\u5230\u671F\u62D2\u7EED\uFF09\u3002"), !0) : (a.wageUnhappy = !0, link(s2, uid, w.managerId, -16, "\u4FF1\u4E50\u90E8\u575A\u6301\u6309\u539F\u4F4E\u6863\u5408\u540C\u6267\u884C\uFF0C\u62D2\u7EDD\u6DA8\u85AA"), memory(s2, uid, "\u52A0\u85AA\u8BC9\u6C42\u88AB\u62D2\uFF0C\u5BF9\u5F53\u524D\u85AA\u6863\u4EA7\u751F\u4E0D\u6EE1"), item.resolution = "\u4F60\u575A\u6301\u6309\u539F\u5408\u540C\u6267\u884C\u3002" + p.name + "\u5FC3\u751F\u4E0D\u6EE1\uFF08\u4EA4\u60C5 \u22121\uFF0C\u6302\u300C\u6E34\u671B\u52A0\u85AA\u300D\u6807\u8BB0\uFF09\uFF1B\u82E5\u540E\u7EED\u6301\u7EED\u65E0\u89C6\uFF0C\u5916\u961F\u8C6A\u95E8\u5C06\u8D81\u673A\u53D1\u6765\u6316\u89D2\u62A5\u4EF7\uFF0C\u5230\u671F\u4E5F\u66F4\u53EF\u80FD\u62D2\u7EDD\u7EED\u7EA6\u3002", !0);
}

// src/game/competition/market-ai.js
function pickAiReplacement(s2, clubId, p) {
  let w = s2.world;
  return roster(s2, clubId).filter((x) => isKeeper(x) === isKeeper(p) && w.contracts[x.id]?.since < s2.season).sort((a, b) => buyoutCost(s2, a.id) - buyoutCost(s2, b.id) || rating(a) - rating(b))[0] || roster(s2, clubId).filter((x) => isKeeper(x) === isKeeper(p)).sort((a, b) => rating(a) - rating(b))[0];
}
function refreshAiListings(s2) {
  let w = s2.world;
  for (let t of w.clubs) {
    if (t.id === s2.club) continue;
    ensureClubVault(s2, t.id);
    let remPay = remainingLeagueRounds(s2) * clubWeeklyPayroll(s2, t.id), projected = t.cash + remainingGuaranteedIncome(s2, t.id) - remPay;
    for (let p of roster(s2, t.id)) {
      let a = w.contracts[p.id];
      if (!a || retiring(s2, p) || s2.season - (a.signedSeason ?? a.since ?? 0) < 1) continue;
      let curT = contractTier(a.wageK), wantT = playerTargetTier(p);
      if (curT === 3 && wantT === 1 || curT === 2 && wantT === 1 && rating(p) >= 80) {
        let wantW = playerTierWage(wantT), delta = wantW - (a.wageK || 0);
        canAffordWithWage(s2, t.id, 0, delta) ? (a.wageK = wantW, a.tier = wantT, a.signedSeason = s2.season, a.until = Math.max(a.until, s2.season + 1), delete a.wageUnhappy) : a.wageUnhappy = !0;
      }
    }
    let cands = roster(s2, t.id).filter((p) => !isKeeper(p) && !retiring(s2, p) && (projected < 0 || w.contracts[p.id]?.wageUnhappy || !isClubStar(s2, t.id, p.id) && w.contracts[p.id]?.since < s2.season)).sort((a, b) => {
      let uA = w.contracts[a.id]?.wageUnhappy ? 1 : 0, uB = w.contracts[b.id]?.wageUnhappy ? 1 : 0;
      return uA !== uB ? uB - uA : projected < 0 ? w.contracts[b.id].wageK - w.contracts[a.id].wageK || years(s2, b) - years(s2, a) : w.contracts[b.id].wageK - rating(b) * 1.3 - (w.contracts[a.id].wageK - rating(a) * 1.3);
    });
    t.listed = cands.slice(0, 2).map((p) => p.id);
  }
}
function generateUserMarketOffers(s2, windowKind = "summer") {
  let w = s2.world, myT = ensureClubVault(s2, s2.club);
  s2.offers = (s2.offers || []).filter((o) => myT.shirts.includes(o.uid) && o.window === windowKind);
  let rng2 = random(s2, "user-offers/" + windowKind + "/" + (myT.listed?.length || 0)), dirBoost = (w.people[myT.staff?.[1]?.id] || myT.staff?.[1])?.trait === "network" ? 1.08 : 1;
  for (let uid of myT.listed || []) {
    let p = w.people[uid];
    if (!p || retiring(s2, p) || s2.offers.some((o) => o.uid === uid && o.kind === "listed")) continue;
    let pR = rating(p), suitors = [];
    for (let c of w.clubs) {
      if (c.id === s2.club) continue;
      ensureClubVault(s2, c.id);
      let outP = pickAiReplacement(s2, c.id, p);
      if (!outP || pR <= rating(outP)) continue;
      let mult = (0.8 + rng2() * 0.22) * dirBoost, fee = Math.max(250, Math.round(price(s2, p) * mult / 10) * 10), bBuyout = buyoutCost(s2, outP.id), wageDelta = fairWage(s2, p) - (w.contracts[outP.id]?.wageK || 0);
      canAffordWithWage(s2, c.id, fee + bBuyout, wageDelta) && suitors.push({ clubId: c.id, fee, need: pR - rating(outP) });
    }
    suitors.sort((a, b) => b.fee - a.fee || b.need - a.need);
    for (let st of suitors.slice(0, 2)) {
      let oid = "off-list-" + s2.season + "-" + windowKind + "-" + uid + "-" + st.clubId;
      s2.offers.some((o) => o.id === oid) || s2.offers.push({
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
  let existingPoach = s2.offers.filter((o) => o.kind === "poach").length;
  if (existingPoach < 2) {
    let stars = roster(s2, s2.club).filter((p) => !retiring(s2, p) && !(myT.listed || []).includes(p.id) && !s2.offers.some((o) => o.uid === p.id)).filter((p) => w.contracts[p.id]?.wageUnhappy || rating(p) >= 72 || (s2.stats?.[p.id]?.goals || 0) >= 4 || (s2.stats?.[p.id]?.assists || 0) >= 4).sort((a, b) => (w.contracts[b.id]?.wageUnhappy ? 12 : 0) + rating(b) + (s2.stats?.[b.id]?.goals || 0) * 1.5 - ((w.contracts[a.id]?.wageUnhappy ? 12 : 0) + rating(a) + (s2.stats?.[a.id]?.goals || 0) * 1.5)).slice(0, 3), added = existingPoach;
    for (let p of stars) {
      if (added >= 2) break;
      let isUnhappy = !!w.contracts[p.id]?.wageUnhappy, buyers = w.clubs.filter((c) => c.id !== s2.club && (c.target <= 5 || spendableCash(s2, c.id) >= price(s2, p) * 1.1)).sort((a, b) => spendableCash(s2, b.id) - spendableCash(s2, a.id));
      for (let bClub of buyers) {
        let outP = pickAiReplacement(s2, bClub.id, p);
        if (!outP || rating(p) < rating(outP) + 2) continue;
        let prem = (1.08 + rng2() * 0.2) * dirBoost, fee = Math.max(400, Math.round(price(s2, p) * prem / 10) * 10), bBuyout = buyoutCost(s2, outP.id), wageDelta = fairWage(s2, p) - (w.contracts[outP.id]?.wageK || 0);
        if (!canAffordWithWage(s2, bClub.id, fee + bBuyout, wageDelta) || !isUnhappy && rng2() > 0.68) continue;
        let oid = "off-poach-" + s2.season + "-" + windowKind + "-" + p.id + "-" + bClub.id;
        s2.offers.push({
          id: oid,
          kind: "poach",
          window: windowKind,
          uid: p.id,
          buyerClub: bClub.id,
          fee,
          note: bClub.name + (isUnhappy ? " \u83B7\u6089 " + p.name + " \u5BF9\u5F53\u524D\u85AA\u6863\u4E0D\u6EE1\uFF0C\u8D81\u673A\u5F00\u51FA " : " \u5F3A\u52BF\u62A5\u4EF7 ") + (fee / 10).toFixed(1) + " \u4E07\u6EA2\u4EF7\u6316\u89D2\u6838\u5FC3 " + p.name + "\uFF01\u6210\u4EA4\u8FDB\u5356\u4EBA\u7559\u5B58\uFF0C\u5F3A\u7559\u53EF\u80FD\u5F71\u54CD\u5FC3\u6001\u3002"
        }), note(s2, "poach-mail-" + oid, "\u8C6A\u95E8\u91CD\u91D1\u6316\u89D2 \xB7 " + p.name, bClub.name + " \u5411\u6211\u65B9\u6838\u5FC3 " + p.name + " \u53D1\u6765 " + (fee / 10).toFixed(1) + " \u4E07\u6EA2\u4EF7\u8F6C\u4F1A\u62A5\u4EF7\uFF01\u8BF7\u524D\u5F80\u300C\u8F6C\u4F1A\u4E0E\u4FF1\u4E50\u90E8 \u2192 \u5F15\u63F4\u5E02\u573A\u300D\u51B3\u5B9A\u63A5\u53D7\u5957\u73B0\u6216\u5F3A\u786C\u7559\u4EBA\u3002", null, { uid: p.id }), pushBuzz(s2, { kind: "media", author: "\u7EFF\u8335\u591C\u8BDD", tag: "\u6316\u89D2\u4F20\u95FB", uid: p.id, club: bClub.id, text: "\u3010\u8F6C\u4F1A\u70ED\u95FB\u3011" + bClub.name + "\u76EF\u4E0A\u4E86" + myT.name + "\u5927\u5C06" + p.name + "\uFF0C\u5DF2\u9001\u4E0A " + (fee / 10).toFixed(1) + " \u4E07\u91CD\u91D1\u62A5\u4EF7\uFF01" }), added++;
        break;
      }
    }
  }
  if (windowKind === "winter") {
    let expiring = roster(s2, s2.club).filter((p) => {
      let a = w.contracts[p.id];
      return a && a.until <= s2.season && !a.leaveAtEnd && !retiring({ season: s2.season + 1 }, p) && rating(p) >= 68;
    });
    if (expiring.length) {
      let names = expiring.slice(0, 4).map((p) => p.name + "\uFF08" + rating(p) + "\uFF09").join("\u3001");
      note(s2, "bosman-warn-" + s2.season, "\u51AC\u7A97\u5408\u540C\u5E74\u9884\u8B66 \xB7 \u5916\u961F\u63A5\u89E6\u514D\u7B7E", names + " \u7684\u5408\u540C\u5C06\u4E8E\u672C\u5B63\u672B\u5230\u671F\uFF0C\u5DF2\u6709\u591A\u652F\u5916\u961F\u5F00\u59CB\u8BD5\u63A2\u514D\u7B7E\u3002\u8BF7\u8D81\u51AC\u7A97\u5728\u300C\u9635\u5BB9\u4E0E\u6218\u672F\u300D\u4E3A\u5176\u4E00\u53E3\u4EF7\u7EED\u7EA6\uFF0C\u6216\u6302\u724C\u6298\u4EF7\u5957\u73B0\u8FDB\u5356\u4EBA\u7559\u5B58\uFF0C\u907F\u514D\u5B63\u672B\u4EBA\u8D22\u4E24\u7A7A\u3002", null, { uid: expiring[0].id });
    }
  }
  return s2.offers;
}
function runAiTransferWindow(s2, windowKind = "summer") {
  let w = s2.world;
  refreshAiListings(s2);
  let rng2 = random(s2, "ai-market/" + windowKind), aiIds = w.clubs.map((t) => t.id).filter((id2) => id2 !== s2.club), buyers = aiIds.slice().sort((a, b) => spendableCash(s2, b) - spendableCash(s2, a)), dealtPlayers = /* @__PURE__ */ new Set(), clubToClubDeals = 0, freeDeals = 0, bosmanDeals = 0;
  for (let buyerId of buyers) {
    if (clubToClubDeals >= 4) break;
    let buyer = ensureClubVault(s2, buyerId);
    if (spendableCash(s2, buyerId) < 1600 || rng2() > 0.68) continue;
    let outP = roster(s2, buyerId).filter((p2) => !isKeeper(p2) && w.contracts[p2.id]?.since < s2.season).sort((a, b) => rating(a) + buyoutCost(s2, a.id) / 220 - (rating(b) + buyoutCost(s2, b.id) / 220))[0];
    if (!outP) continue;
    let targetGroup = group2(outP), bBuyout = buyoutCost(s2, outP.id), cands = [];
    for (let sellerId2 of aiIds) {
      if (sellerId2 === buyerId) continue;
      let seller2 = club(s2, sellerId2);
      for (let uid of seller2.shirts) {
        if (dealtPlayers.has(uid)) continue;
        let p2 = w.people[uid];
        if (!p2 || group2(p2) !== targetGroup || retiring(s2, p2) || rating(p2) < rating(outP) + 3) continue;
        let listed = seller2.listed?.includes(uid);
        if (!listed && isClubStar(s2, sellerId2, uid) && buyer.target > seller2.target + 1) continue;
        let fee2 = calcTransferFee(s2, p2, buyerId), wageDelta = fairWage(s2, p2) - (w.contracts[outP.id]?.wageK || 0);
        canAffordWithWage(s2, buyerId, fee2 + bBuyout, wageDelta) && cands.push({ p: p2, sellerId: sellerId2, fee: fee2, gain: rating(p2) - rating(outP), listed });
      }
    }
    if (!cands.length) continue;
    cands.sort((a, b) => b.gain + (b.listed ? 2 : 0) - (a.gain + (a.listed ? 2 : 0)) || a.fee - b.fee);
    let pick3 = cands[0], { p, sellerId, fee } = pick3, seller = ensureClubVault(s2, sellerId), sellerFill = w.free.map((k) => w.people[k]).filter((v) => group2(v) === group2(p) && !retiring(s2, v)).sort((x, y) => fairWage(s2, x) - fairWage(s2, y) || rating(y) - rating(x))[0] || scout(s2, group2(p));
    if (!transferClubCash(s2, buyerId, sellerId, "\u5F15\u8FDB " + p.name + "\uFF08\u4ECE" + seller.name + "\uFF09", "\u8F6C\u51FA " + p.name + "\uFF08\u5356\u7ED9" + buyer.name + "\uFF09", fee)) continue;
    bBuyout > 0 && spendClubCash(s2, buyerId, "buyout", "\u89E3\u7EA6\u8D54\u507F \xB7 " + outP.name, bBuyout);
    let buyerNum = shirtOf2(s2, buyerId, outP.id), sellerNum = shirtOf2(s2, sellerId, p.id);
    sign(s2, sellerId, p.id, sellerFill, fairWage(s2, sellerFill), 2, sellerNum), seller.listed = (seller.listed || []).filter((x) => x !== p.id), release(s2, outP), sign(s2, buyerId, outP.id, p, fairWage(s2, p), 3, buyerNum), buyer.listed = (buyer.listed || []).filter((x) => x !== outP.id), dealtPlayers.add(p.id), dealtPlayers.add(outP.id), syncClubEconomyFields(s2, buyerId), syncClubEconomyFields(s2, sellerId), memory(s2, p.id, "\u4EE5 " + (fee / 10).toFixed(1) + " \u4E07\u8F6C\u4F1A\u8D39\u4ECE" + seller.name + "\u52A0\u76DF" + buyer.name), memory(s2, outP.id, "\u79BB\u5F00" + buyer.name + "\u8FDB\u5165\u81EA\u7531\u5E02\u573A"), eventLog(s2, buyerId, "\u8F6C\u4F1A", p.id, "\u4EE5 " + (fee / 10).toFixed(1) + " \u4E07\u4ECE" + seller.name + "\u7B7E\u4E0B" + p.name), eventLog(s2, sellerId, "\u8F6C\u4F1A", p.id, "\u4EE5 " + (fee / 10).toFixed(1) + " \u4E07\u5C06" + p.name + "\u51FA\u552E\u7ED9" + buyer.name), (fee >= 2200 || rating(p) >= 76) && pushBuzz(s2, { kind: "media", author: "\u8DB3\u575B\u98CE\u5411\u6807", tag: "\u91CD\u78C5\u8F6C\u4F1A", uid: p.id, club: buyerId, text: "\u3010\u8054\u76DF\u5B98\u5BA3\u3011" + buyer.name + "\u8C6A\u63B7 " + (fee / 10).toFixed(1) + " \u4E07\u4ECE" + seller.name + "\u7B7E\u4E0B" + p.name + "\uFF08" + rating(p) + "\u5206\uFF09\uFF0C\u5F15\u7206\u672C\u7A97\u8F6C\u4F1A\u5E02\u573A\uFF01" }), Array.isArray(s2.shortlist) && s2.shortlist.includes(p.id) && note(s2, "sl-move-" + s2.season + "-" + windowKind + "-" + p.id, "\u5F15\u63F4\u76EE\u6807\u52A8\u6001 \xB7 " + p.name, "\u4F60\u5F15\u63F4\u76EE\u6807\u6E05\u5355\u4E2D\u7684 " + p.name + " \u5DF2\u88AB " + buyer.name + " \u4EE5 " + (fee / 10).toFixed(1) + " \u4E07\u4ECE " + seller.name + " \u4E70\u8D70\uFF08\u4ECD\u4FDD\u7559\u5728\u6E05\u5355\u4E2D\uFF09\u3002", null, { uid: p.id }), clubToClubDeals++;
  }
  for (let buyerId of aiIds) {
    if (freeDeals >= 3) break;
    if (rng2() > 0.48) continue;
    let buyer = ensureClubVault(s2, buyerId), outP = roster(s2, buyerId).filter((p) => w.contracts[p.id]?.since < s2.season).sort((a, b) => buyoutCost(s2, a.id) - buyoutCost(s2, b.id) || rating(a) - rating(b))[0];
    if (!outP) continue;
    let fa = w.free.map((id2) => w.people[id2]).filter((p) => group2(p) === group2(outP) && !retiring(s2, p) && rating(p) >= rating(outP) + 5).sort((a, b) => rating(b) - rating(a))[0];
    if (!fa) continue;
    let bBuyout = buyoutCost(s2, outP.id), salary = fairWage(s2, fa), wageDelta = salary - (w.contracts[outP.id]?.wageK || 0);
    if (!canAffordWithWage(s2, buyerId, bBuyout, wageDelta)) continue;
    bBuyout > 0 && spendClubCash(s2, buyerId, "buyout", "\u89E3\u7EA6\u8D54\u507F \xB7 " + outP.name, bBuyout);
    let oldNum = shirtOf2(s2, buyerId, outP.id);
    release(s2, outP), sign(s2, buyerId, outP.id, fa, salary, 2, oldNum), syncClubEconomyFields(s2, buyerId), memory(s2, outP.id, "\u4E0E" + buyer.name + "\u89E3\u7EA6\u79BB\u961F"), memory(s2, fa.id, "\u81EA\u7531\u52A0\u76DF" + buyer.name, outP.id), eventLog(s2, buyerId, "\u7B7E\u7EA6", fa.id, "\u81EA\u7531\u7B7E\u4E0B" + fa.name + "\u63A5\u66FF" + outP.name), Array.isArray(s2.shortlist) && s2.shortlist.includes(fa.id) && (note(s2, "sl-taken-" + s2.season + "-" + fa.id, "\u5F15\u63F4\u76EE\u6807\u52A8\u6001 \xB7 " + fa.name, "\u4F60\u5F15\u63F4\u76EE\u6807\u6E05\u5355\u4E2D\u7684\u81EA\u7531\u7403\u5458 " + fa.name + " \u5DF2\u88AB " + buyer.name + " \u62A2\u5148\u7B7E\u4E0B\u3002", null, { uid: fa.id }), pushBuzz(s2, { kind: "media", author: "\u4F53\u575B\u98CE\u5411\u6807", tag: "\u76EE\u6807\u52A8\u6001", uid: fa.id, club: buyerId, text: "\u3010\u62A2\u4EBA\u52A8\u6001\u3011" + buyer.name + "\u62A2\u5148\u81EA\u7531\u7B7E\u4E0B " + fa.name + "\u3002" })), freeDeals++;
  }
  if (windowKind === "winter") {
    s2.preContracts ??= [];
    for (let buyerId of buyers) {
      if (bosmanDeals >= 2) break;
      if (rng2() > 0.55) continue;
      let outExp = roster(s2, buyerId).find((p) => !isKeeper(p) && !retiring(s2, p) && (w.contracts[p.id]?.until ?? s2.season) <= s2.season && !s2.preContracts.some((x) => x.toClub === buyerId && x.outId === p.id));
      if (!outExp) continue;
      let target2 = aiIds.filter((cid) => cid !== buyerId).flatMap((cid) => roster(s2, cid).map((p) => ({ p, fromClub: cid }))).filter(({ p }) => group2(p) === group2(outExp) && !retiring({ season: s2.season + 1 }, p) && (w.contracts[p.id]?.until ?? s2.season) <= s2.season && rating(p) >= rating(outExp) + 3 && !s2.preContracts.some((x) => x.id === p.id)).sort((a, b) => rating(b.p) - rating(a.p))[0];
      if (!target2) continue;
      let targetWage = fairWage(s2, target2.p), wageDelta = targetWage - (w.contracts[outExp.id]?.wageK || 0);
      canAffordWithWage(s2, buyerId, 0, wageDelta) && (s2.preContracts.push({
        id: target2.p.id,
        fromClub: target2.fromClub,
        toClub: buyerId,
        outId: outExp.id,
        wageK: targetWage,
        season: s2.season + 1
      }), pushBuzz(s2, { kind: "media", author: "\u8DB3\u575B\u98CE\u5411\u6807", tag: "\u51AC\u7A97\u514D\u7B7E", uid: target2.p.id, club: buyerId, text: "\u3010\u514D\u7B7E\u9884\u8BA2\u3011" + club(s2, buyerId).name + "\u51AC\u7A97\u63D0\u524D\u514D\u7B7E\u9501\u5B9A" + club(s2, target2.fromClub).name + "\u5408\u540C\u5E74\u5927\u5C06" + target2.p.name + "\uFF0C\u4E0B\u5B63 0 \u8F6C\u4F1A\u8D39\u62A5\u5230\uFF01" }), Array.isArray(s2.shortlist) && s2.shortlist.includes(target2.p.id) && note(s2, "sl-bosman-" + s2.season + "-" + target2.p.id, "\u5F15\u63F4\u76EE\u6807\u5DF2\u88AB\u514D\u7B7E\u9884\u7B7E \xB7 " + target2.p.name, "\u4F60\u5173\u6CE8\u6E05\u5355\u4E2D\u7684\u5408\u540C\u5E74\u7403\u5458 " + target2.p.name + " \u5DF2\u88AB " + club(s2, buyerId).name + " \u62A2\u5148\u5B8C\u6210\u4E0B\u5B63\u514D\u7B7E\u9884\u7B7E\u3002", null, { uid: target2.p.id }), bosmanDeals++);
    }
  }
  if (windowKind === "summer")
    for (let cid of aiIds) {
      let t = ensureClubVault(s2, cid);
      if (spendableCash(s2, cid) < 1800) continue;
      let lowStaff = (t.staff || []).map((m) => w.people[m.id] || m).filter((m) => m && m.level < 9).sort((a, b) => a.level - b.level)[0];
      if (!lowStaff) continue;
      let cost = 450 + lowStaff.level * 75, wageDelta = staffWeeklyWage({ level: lowStaff.level + 1 }) - staffWeeklyWage(lowStaff);
      canAffordWithWage(s2, cid, cost, wageDelta) && spendClubCash(s2, cid, "staff_ops", "\u804C\u5458\u6DF1\u9020\u8FDB\u4FEE \xB7 " + lowStaff.name, cost).ok && (lowStaff.level = Math.min(10, lowStaff.level + 1), lowStaff.fame = (lowStaff.fame || 30) + 4, t.staff[lowStaff.role] = lowStaff, syncClubEconomyFields(s2, cid));
    }
  return { clubToClubDeals, freeDeals, bosmanDeals };
}
function openTransferWindow(s2, windowKind = "summer") {
  let ai = runAiTransferWindow(s2, windowKind), offers = generateUserMarketOffers(s2, windowKind);
  return { ai, offers };
}

// src/game/competition/director.js
var YOUTH_GROUPS = [0, 1, 2, 2, 3];
function populateYouth(s2) {
  let w = s2.world;
  for (let t of w.clubs) {
    t.youth = [];
    for (let g of YOUTH_GROUPS) {
      let p = scout(s2, g, "youth");
      p.originYouthClub = t.id, w.contracts[p.id] = { club: null, youthClub: t.id, job: "player", wageK: 0, tier: 3, until: s2.season, signedSeason: s2.season }, t.youth.push(p.id);
    }
  }
}
function toggleDraftWatch(s2, uid) {
  if (!uid || !s2.world?.people?.[uid] || !(/* @__PURE__ */ new Set([...s2.world.clubs.flatMap((t) => t.youth || []), ...s2.draft?.pool || []])).has(uid)) return !1;
  let list3 = s2.draftWatch ??= [], i = list3.indexOf(uid);
  return i >= 0 ? list3.splice(i, 1) : list3.push(uid), !0;
}
function beginCareer(s2, previous) {
  let w = s2.world;
  if (s2.career63 = !0, w.free ??= [], w.bonds ??= {}, w.changes ??= [], w.sequence ??= 0, w.alumni ??= {}, w.parallel ??= !0, s2.requests = [], s2.arcs = [], s2.news = [], s2.points = s2.allowance = Math.min(100, s2.manager.prestige), !previous)
    for (let t of w.clubs) {
      let team2 = roster(s2, t.id);
      for (let [i, p] of team2.entries()) initPlayer(s2, p, t.id, i + 1);
    }
  for (let t of w.clubs) setup(s2, t);
  let midAllocs = previous && w.clubs.every((t) => Number.isInteger(t.nextMidPool) && t.nextMidPool >= 4800 && t.nextMidPool <= 21600) && w.clubs.reduce((a, t) => a + t.nextMidPool, 0) === LEAGUE_MID_POOL ? w.clubs.map((t) => t.nextMidPool) : allocateMidPool(computeMidPoolWeights(s2));
  for (let t of w.clubs)
    t.basePool = clubBasePoolFixed(t), t.midPool = midAllocs[t.id], delete t.nextMidPool, t.basePaid = 0, t.midPaid = 0, creditOpeningPoolAdvance(s2, t.id, 40);
  previous && applySeasonPreContracts(s2, previous);
  let holes = [];
  for (let t of w.clubs) {
    let c = t.id, missing = [];
    holes.push(missing);
    let team2 = roster(s2, c), clubCap = Math.round(((t.basePool || 16e3) + (t.midPool || 12e3) + (t.salesCash || 0) * 0.4) * 0.94), projAnnualPay = (t.staff || []).reduce((sum, m) => sum + (m.level >= 7 ? 50 : m.level >= 4 ? 25 : 10) * 18, 0);
    if (previous)
      for (let p of team2) {
        let a = w.contracts[p.id];
        a && a.until >= s2.season && !a.leaveAtEnd && !retiring(s2, p) && (projAnnualPay += (a.wageK || 0) * 18);
      }
    for (let [i, p] of team2.entries()) {
      let a = w.contracts[p.id];
      if (!previous) {
        i >= 16 && missing.push({ out: p.id, keeper: isKeeper(p), num: shirtOf2(s2, c, p.id) });
        continue;
      }
      let rng2 = random(s2, "contract/" + p.id), out = a.leaveAtEnd === !0 || retiring(s2, p) || a.until < s2.season && rng2() > stay(s2, p, c).chance;
      if (!out && a.until < s2.season) {
        let nextW = fairWage(s2, p);
        c !== s2.club && nextW > 20 && projAnnualPay + nextW * 18 > clubCap ? out = !0 : (a.until = s2.season + 1, a.wageK = nextW, a.tier = contractTier(nextW), a.signedSeason = s2.season, delete a.wageUnhappy, delete a.wagePactSeason, projAnnualPay += nextW * 18, memory(s2, p.id, "\u4E0E" + t.name + "\u7EED\u7EA6\u4E24\u5E74"));
      }
      if (out) {
        missing.push({ out: p.id, keeper: isKeeper(p), num: shirtOf2(s2, c, p.id) });
        continue;
      }
      p.lc && (p.lc.shieldYear != null && p.lc.shieldYear < s2.season && delete p.lc.shieldYear, p.lc.halfShieldYear != null && p.lc.halfShieldYear < s2.season && delete p.lc.halfShieldYear, p.lc.riskYear != null && p.lc.riskYear < s2.season && delete p.lc.riskYear);
      for (let j of calcOffseasonDecline(s2, p, c, rng2))
        p.attributes[j]--, memory(s2, p.id, "\u5C81\u6708\u7559\u4E0B\u75D5\u8FF9\uFF0C" + skills[j] + "\u964D\u5230 " + p.attributes[j]);
    }
    if (!previous) for (let [i, j] of [[8, 9], [1, 2], [6, 10], [5, 8]]) link(s2, team2[i].id, team2[j].id, 16 + hash(team2[i].id) % 8, "\u66FE\u4E00\u8D77\u8E22\u8FC7\u5173\u952E\u6BD4\u8D5B");
  }
  ensureJianghuWorld(s2), previous && evolveJianghuCareers(s2), cleanPool(s2), pruneJianghuFigures(s2);
  let order = previous ? s2.history.at(-1).table.map((r) => r.club).reverse() : w.clubs.map((t) => t.id).sort((a, b) => s2.strength[a] - s2.strength[b] || b - a), queue = [];
  for (let i = 0; i < 18; i++) for (let c of order) if (holes[c][i]) {
    let h = holes[c][i];
    queue.push({ c, out: h.out, n: h.num, keeper: h.keeper, round: i + 1 });
  }
  let entrants, prevYouth = previous ? w.clubs.flatMap((t) => t.youth || []) : [];
  if (prevYouth.length === 50) {
    entrants = prevYouth;
    for (let uid of entrants) {
      let a = w.contracts[uid], p = w.people[uid];
      a && (a.club = null, delete a.youthClub, a.wageK = 20, a.tier = 3, a.until = s2.season);
      let st = previous.stats?.[uid];
      if (p && st?.games) {
        let clubs2 = Object.keys(st.teams || {}).map(Number);
        p.youthCaps = { season: previous.season, club: clubs2[0] ?? p.originYouthClub ?? 0, games: st.games, goals: st.goals, assists: st.assists };
      }
    }
  } else {
    let gks = queue.slice(0, 50).filter((x) => x.keeper).length, size = Math.max(gks, Math.min(10, 50 - queue.slice(0, 50).length + gks));
    entrants = Array.from({ length: 50 }, (_, i) => {
      let p = scout(s2, i < size ? 0 : 1 + i % 3, "draft");
      return p.originYouthClub = i % 10, p.id;
    });
  }
  populateYouth(s2);
  let entrantSet = new Set(entrants);
  s2.draftWatch = (previous?.draftWatch || []).filter((id2) => entrantSet.has(id2)), s2.draft = { active: !0, queue, order, entrants, pool: [...entrants], picks: [] }, stepDraft(s2);
}
function targets(s2) {
  let d = s2.draft, k = d.queue[0];
  if (!k) return [];
  let watched = new Set(s2.draftWatch || []);
  return d.pool.filter((id2) => group2(s2.world.people[id2]) === 0 == !!k.keeper).sort((a, b) => (k.c === s2.club ? Number(watched.has(b)) - Number(watched.has(a)) : 0) || rating(s2.world.people[b]) - rating(s2.world.people[a]));
}
function register(s2, id2, extra = !1) {
  let d = s2.draft, { c, out, keeper, round } = d.queue.shift(), t = club(s2, c), p = s2.world.people[id2], old = s2.world.people[out], wasRetiring = retiring(s2, old), reason = wasRetiring ? "\u9000\u5F79" : "\u5408\u7EA6\u7ED3\u675F", oldNum = shirtOf2(s2, c, old.id);
  memory(s2, old.id, t.name + " \xB7 " + reason), release(s2, old, wasRetiring);
  let num = sign(s2, c, old.id, p, extra ? fairWage(s2, p) : 20, 3, oldNum);
  p.draftYear = extra ? null : s2.season, wasRetiring && transitionRetiringPlayer(s2, old, c), c === s2.club && onPlayerSigned(s2, id2), d.pool = d.pool.filter((k) => k !== id2), d.picks.push({ id: id2, c, n: num, round, out: old.id, keeper, extra });
  let detail = (extra ? "\u81EA\u7531\u7B7E\u7EA6" : "\u7B2C " + round + " \u8F6E\u9009\u4E2D") + "\uFF0C\u63A5\u66FF" + old.name + "\uFF08" + reason + "\uFF09";
  memory(s2, id2, t.name + detail, old.id), eventLog(s2, c, extra ? "\u7B7E\u7EA6" : "\u9009\u79C0", id2, detail);
}
function stepDraft(s2) {
  let d = s2.draft, w = s2.world;
  for (; d.queue.length; ) {
    let k = d.queue[0], options = targets(s2);
    if (!options.length) {
      let id2 = w.free.find((id3) => group2(w.people[id3]) === 0 == !!k.keeper && !retiring(s2, w.people[id3]) && !d.picks.some((p) => p.id === id3));
      register(s2, id2 || scout(s2, k.keeper ? 0 : 1 + k.round % 3).id, !0);
      continue;
    }
    if (k.c === s2.club) {
      note(s2, "draft-" + d.picks.length, "\u7B2C " + k.round + " \u8F6E \xB7 \u8F6E\u5230\u6211\u4EEC\u9009\u4EBA", "\u6309\u7F3A\u53E3\u8865\u5165" + (k.keeper ? "\u95E8\u5C06" : "\u5916\u573A\u7403\u5458") + "\uFF08\u63A5\u66FF " + w.people[k.out].name + "\uFF0C\u9ED8\u8BA4 " + k.n + " \u53F7\uFF0C\u5165\u961F\u540E\u53EF\u81EA\u7531\u6539 1\u201399 \u53F7\uFF09\u3002\u6BCF\u8F6E\u6BCF\u961F\u4E00\u4EBA\uFF0C\u9009\u79C0\u6743\u4E0D\u80FD\u4EA4\u6613\u3002", options.map((id2) => [id2, w.people[id2].name]), { story: "draft" });
      return;
    }
    let preferred = group2(w.people[k.out]);
    register(s2, options.slice(0, 7).find((id2) => group2(w.people[id2]) === preferred) || options[0]);
  }
  for (let id2 of d.pool) w.free.push(id2);
  d.active = !1, d.pool = [], pruneJianghuFigures(s2), pruneShortlist(s2);
  let nextYouth = new Set(w.clubs.flatMap((t) => t.youth || []));
  s2.draftWatch = (s2.draftWatch || []).filter((id2) => nextYouth.has(id2));
  for (let t of w.clubs) syncClubEconomyFields(s2, t.id);
  openTransferWindow(s2, "summer"), s2.strength = w.clubs.map((t) => strength(s2, t.id)), note(s2, "draft-end", "\u9009\u79C0\u7ED3\u675F \xB7 \u590F\u7A97\u5DF2\u5F00\u542F", "\u672C\u5C4A 50 \u540D\u9752\u5E74\u961F\u65B0\u4EBA\u5DF2\u6709 " + d.picks.filter((x) => !x.extra).length + " \u4EBA\u5165\u9009\uFF0C\u843D\u9009\u8005\u8FDB\u5165\u81EA\u7531\u5E02\u573A\u3002\u590F\u5B63\u8F6C\u4F1A\u7A97\u5DF2\u5F00\u542F\uFF08\u652F\u6301\u4E00\u53E3\u4EF7\u5F15\u63F4\u3001\u6302\u724C\u5957\u73B0\u4E0E\u5916\u961F\u62A5\u4EF7\uFF09\uFF0C\u8BF7\u5148\u5728\u6536\u4EF6\u7BB1\u786E\u8BA4\u672C\u5B63\u5E74\u5EA6\u8D5E\u52A9\u5546\u5408\u7EA6\u3002");
}
function choose(s2, id2) {
  return !s2.draft.active || s2.draft.queue[0]?.c !== s2.club || !targets(s2).includes(id2) ? !1 : (register(s2, id2), stepDraft(s2), !0);
}
function experience(s2, c, ids) {
  let squad = c === s2.club ? club(s2, c).shirts : null;
  for (let id2 of ids) {
    let p = s2.world.people[id2], v = s2.stats[id2];
    v && (v.goals && !p.firstGoal && (p.firstGoal = s2.season, memory(s2, id2, "\u751F\u6DAF\u9996\u7403 \xB7 " + club(s2, c).name)), squad && s2.focusTraining?.[id2] && squad.includes(id2) && (s2.focusTraining[id2].apps = (s2.focusTraining[id2].apps || 0) + 1));
  }
}
function closeRound(s2, w) {
  for (let f of w.games)
    if (f.result)
      for (let c of [f.home, f.away])
        c === s2.club && f.lineups[c].some(([id2]) => s2.world.people[id2].breakYear === s2.season && rating(s2.world.people[id2]) >= 90) && remember(s2, "worldClass", "\u5728\u4EFB\u5185\u7A81\u7834\u81F3\u4F4D\u7F6E\u8BC4\u5206 90 \u5206");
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

// src/game/competition/stories.js
var showBond = (x) => Math.max(-2, Math.min(2, Math.round((Number(x) - 50) / 20))) || 0;
var get = (s2, ids) => ids.map((id2) => s2.world.people[id2]);
function resolveStory(s2, m, key2) {
  let q = s2.arcs.find((x) => x.k === m.arc);
  if (!q || q.done) return !1;
  let [a, b] = get(s2, q.ids), yes = key2 === "a", coach = club(s2).boss, label2 = m.choices.find((x) => x[0] === key2)[1];
  if (m.back && q.left) {
    let survivor = q.ids.find((id2) => id2 !== q.left);
    link(s2, coach, survivor, yes ? 4 : -2, label2), q.done = !0, q.last = key2;
  } else if (m.back)
    link(s2, a.id, b.id, yes ? 10 : q.k === 2 ? -4 : 2, label2), link(s2, coach, yes ? b.id : a.id, yes ? 4 : 6, label2), q.broken && yes && bond(s2, coach, a.id) < 50 && link(s2, coach, a.id, 5, "\u4E09\u65B9\u8C08\u8BDD\u4FEE\u590D\u627F\u8BFA\u88C2\u75D5"), q.broken && yes && bond(s2, coach, a.id) >= 50 && remember(s2, "dressingRoom", "\u5316\u89E3" + a.name + "\u7684\u51FA\u573A\u77DB\u76FE"), q.done = !0, q.last = key2;
  else {
    q.first = key2;
    let favor = [yes, !0, yes, !yes, yes, yes][q.k];
    link(s2, coach, a.id, q.k === 1 ? yes ? 2 : -3 : favor ? 6 : -2, label2), q.k !== 1 && link(s2, coach, b.id, favor ? -2 : 5, label2), q.k === 4 && q.other && s2.world.people[q.other] && link(s2, a.id, q.other, 16, "\u4E00\u8D77\u8E22\u8FC7\u7403\u7684\u8001\u670B\u53CB");
  }
  return m.resolution = "\u4E0E\u4F60\u7684\u5173\u7CFB\u3000" + a.name + " " + showBond(bond(s2, coach, a.id)) + "\u3000" + b.name + " " + showBond(bond(s2, coach, b.id)) + "\u3002\u4E24\u4EBA\u4E4B\u95F4 " + showBond(bond(s2, a.id, b.id)) + "\u3002", eventLog(s2, s2.club, "\u66F4\u8863\u5BA4", a.id, m.title + " \xB7 " + label2), !0;
}

// src/game/competition/reports.js
var validShirt = (n) => Number.isInteger(n) && n >= 1 && n <= 99;
function enterStats(s2, f, result) {
  for (let [c, rows] of Object.entries(result.appearances || {}))
    if ([f.home, f.away].includes(+c))
      for (let [key2, [goals, assists, shirtOnDay]] of Object.entries(rows)) {
        let uid = personId(s2, +c, key2);
        if (!uid) continue;
        let no = validShirt(shirtOnDay) ? shirtOnDay : shirtOf2(s2, +c, uid) || Number(key2) || 1, row2 = s2.stats[uid] ??= { games: 0, goals: 0, assists: 0, teams: {} }, stint = row2.teams[c] ??= { games: 0, goals: 0, assists: 0, no };
        stint.no = no;
        for (let item of [row2, stint])
          item.games++, item.goals += goals, item.assists += assists;
      }
}
function archive(s2, rows, champion) {
  let stats = Object.entries(s2.stats).flatMap(([id2, v]) => Object.entries(v.teams).map(([c, t]) => [id2, +c, t.no, t.games, t.goals, t.assists])), matches = s2.weeks.flatMap((w) => w.games.filter((g) => g.result).map((g) => [g.id, g.home, g.away, g.result.home, g.result.away, g.result.penaltyWinner ?? null]));
  return {
    season: s2.season,
    rank: rows.findIndex((t) => t.club === s2.club) + 1,
    league: rows[0].club,
    cup: champion,
    best: s2.best,
    awards: (s2.seasonAwards || []).map((a) => ({ ...a })),
    bestXI: (s2.seasonBestXI || []).map((x) => ({ ...x })),
    table: rows,
    matches,
    stats,
    news: s2.news.filter((n) => n.c === s2.club),
    decisions: s2.inbox.filter((m) => m.answer).map((m) => [m.title, m.answer]),
    coaches: s2.world.clubs.map((t) => s2.world.changes?.find((e) => e.season === s2.season && e.c === t.id)?.prior || t.boss),
    balances: s2.world.clubs.map((t) => t.balance)
  };
}
function matchDiagnosis(s2, f, clubId = s2.club) {
  if (!f?.result || !f.report) return { lines: [], pills: [] };
  let idx = f.home === clubId ? 0 : f.away === clubId ? 1 : -1;
  if (idx < 0) return { lines: [], pills: [] };
  let oppIdx = 1 - idx, gf = idx === 0 ? f.result.home : f.result.away, ga = idx === 0 ? f.result.away : f.result.home, c = f.report.counts?.[idx] || [0, 0, 0], oc = f.report.counts?.[oppIdx] || [0, 0, 0], m = f.report.metrics?.[idx] || null, shots = c[0] || 0, passes = c[2] || 0, oppShots = oc[0] || 0, [onTarget, passOk, tired, cold, hot, subs] = m || [0, 0, 0, 0, 0, 0], passPct = passes > 0 && m ? Math.round(passOk * 100 / passes) : null, h2Conceded = (f.report.goals || []).filter(([r, side]) => r > 40 && side !== clubId).length, lines = [];
  m && tired >= 3 && h2Conceded >= 1 ? lines.push(`\u4E0B\u534A\u573A\u4F53\u80FD\u5403\u7D27\uFF08\u7EC8\u573A ${tired} \u4EBA\u4F53\u80FD \u226445%\uFF09\uFF0C40 \u56DE\u5408\u540E\u4E22\u4E86 ${h2Conceded} \u7403\uFF1B\u5EFA\u8BAE\u4E0B\u8F6E\u9002\u5EA6\u8F6E\u6362\u6216\u66F4\u65E9\u6362\u4EBA\u3002`) : m && tired >= 4 && lines.push(`\u5168\u961F\u6D88\u8017\u504F\u5927\uFF08\u7EC8\u573A ${tired} \u4EBA\u4F53\u80FD \u226445%\uFF09\uFF0C\u4E0B\u8F6E\u6CE8\u610F\u68C0\u67E5\u4F53\u80FD\u4E0E\u66FF\u8865\u8F6E\u6362\u3002`), shots >= 9 && gf <= 1 && shots >= oppShots + 3 ? lines.push(`\u573A\u9762\u5360\u4F18\u4F46\u8F6C\u5316\u504F\u4F4E\uFF08${shots} \u6B21\u5C04\u95E8\u4EC5\u8FDB ${gf} \u7403${m ? `\uFF0C\u5C04\u6B63 ${onTarget} \u6B21` : ""}\uFF09\uFF0C\u53EF\u8C03\u6574\u8FDB\u653B\u65B9\u5411\u6216\u542F\u7528\u5C04\u95E8/\u7CBE\u795E\u66F4\u9AD8\u7684\u524D\u950B\u3002`) : oppShots >= shots + 5 && ga >= 2 && lines.push(`\u9632\u7EBF\u627F\u538B\u8FC7\u91CD\uFF08\u88AB\u5BF9\u624B\u8F70\u51FA ${oppShots} \u811A\u5C04\u95E8\u3001\u4E22 ${ga} \u7403\uFF09\uFF0C\u5EFA\u8BAE\u6539\u7A33\u5B88/\u53CD\u51FB\u9635\u578B\u6216\u8865\u5F3A\u9632\u5B88\u4F4D\u3002`), m && cold >= 2 && gf <= ga && lines.length < 2 ? lines.push(`\u7EC8\u573A\u6709 ${cold} \u540D\u573A\u4E0A\u7403\u5458\u72B6\u6001\u4F4E\u8FF7\uFF08\u2193/\u2193\u2193\uFF09\uFF0C\u9006\u98CE\u4E0B\u6267\u884C\u6253\u6298\uFF0C\u9047\u5F3A\u654C\u5EFA\u8BAE\u591A\u7528\u9AD8\u7CBE\u795E\u7403\u5458\u6216\u534A\u573A\u53CA\u65F6\u6362\u4EBA\u3002`) : m && hot >= 2 && gf > ga && lines.length < 2 && lines.push(`\u5168\u961F\u58EB\u6C14\u5728\u7EBF\uFF08${hot} \u4EBA\u72B6\u6001\u706B\u70ED \u2191/\u2191\u2191\uFF09\uFF0C\u4E58\u52BF\u8FDE\u80DC\u66F4\u5BB9\u6613\u628A\u4E3B\u529B\u72B6\u6001\u5EF6\u7EED\u5230\u4E0B\u8F6E\u3002`), lines.length || (passPct !== null && passes >= 12 && passPct < 65 ? lines.push(`\u51FA\u7403\u53D7\u963B\uFF08\u4F20\u7403\u6210\u529F\u7387\u4EC5 ${passPct}%\uFF09\uFF0C\u5EFA\u8BAE\u964D\u4F4E\u5192\u9669\u5EA6\u6216\u8C03\u6574\u8FDB\u653B\u901A\u9053\u907F\u5F00\u5BF9\u624B\u5F3A\u4FA7\u3002`) : gf > ga ? lines.push(`\u653B\u9632\u8282\u594F\u628A\u63A7\u7A33\u5065\uFF08\u5C04\u95E8 ${shots}\u2013${oppShots}${passPct !== null ? `\uFF0C\u4F20\u7403\u6210\u529F\u7387 ${passPct}%` : ""}\uFF09\uFF0C\u4FDD\u6301\u5F53\u524D\u9635\u578B\u6846\u67B6\u5373\u53EF\u3002`) : gf === ga ? lines.push(`\u53CC\u65B9\u52BF\u5747\u529B\u654C\uFF08\u5C04\u95E8 ${shots}\u2013${oppShots}${passPct !== null ? `\uFF0C\u4F20\u7403\u6210\u529F\u7387 ${passPct}%` : ""}\uFF09\uFF0C\u5FAE\u8C03\u8FB9\u8DEF\u4E3B\u653B\u6216\u4E0B\u534A\u573A\u51B2\u523A\u6362\u4EBA\u6709\u671B\u7834\u5C40\u3002`) : lines.push(`\u6574\u4F53\u673A\u4F1A\u7565\u5904\u4E0B\u98CE\uFF08\u5C04\u95E8 ${shots}\u2013${oppShots}${passPct !== null ? `\uFF0C\u4F20\u7403\u6210\u529F\u7387 ${passPct}%` : ""}\uFF09\uFF0C\u8D5B\u524D\u53EF\u9488\u5BF9\u5BF9\u624B\u5F31\u4FA7\u8C03\u6574\u9635\u578B\u4E0E\u6218\u672F\u6307\u4EE4\u3002`)), m && subs === 0 && tired >= 2 && lines.length < 2 && lines.push("\u672C\u573A\u672A\u52A8\u7528\u6362\u4EBA\u540D\u989D\uFF0C\u4F53\u80FD\u4E0B\u6ED1\u9636\u6BB5\u53EF\u5584\u7528 5 \u4E2A\u6362\u4EBA\u540D\u989D\u63D0\u901F\u3002");
  let pills = [m ? `\u5C04\u95E8 ${shots}\uFF08\u6B63 ${onTarget}\uFF09` : `\u5C04\u95E8 ${shots}`];
  if (passPct !== null && pills.push(`\u4F20\u7403 ${passPct}%`), m && (pills.push(`\u6362\u4EBA ${subs}`), tired > 0 && pills.push(`\u75B2\u60EB ${tired}\u4EBA`), cold > 0 && pills.push(`\u4F4E\u8FF7 ${cold}\u4EBA`)), clubId === s2.club && f.report?.coachNotes?.length) {
    let merged = [...f.report.coachNotes];
    return merged.length < 3 && lines.length && merged.push(lines[0]), { lines: merged.slice(0, 3), pills: ["\u2605 \u672C\u573A\u6267\u6559\u624B\u7B14", ...pills] };
  }
  return { lines: lines.slice(0, 2), pills };
}

// src/game/competition/calendar.js
var SPONSORS = {
  steady: sponsorQuote("steady", 60),
  style: sponsorQuote("style", 60),
  glory: sponsorQuote("glory", 60)
}, matchDay = (w) => w.kind === "league" ? (w.round - 1) * 7 : ([2, 6, 12, 18][w.round] - 1) * 7 + 3;
function dateLabel(s2, day = s2.day) {
  let d = new Date(Date.UTC(2025 + s2.season, 7, 8 + day));
  return d.toISOString().slice(0, 10).replaceAll("-", ".") + " \u5468" + "\u65E5\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D"[d.getUTCDay()];
}
var wages = (s2, t) => t.shirts.reduce((n, p) => n + s2.world.contracts[p].wageK, 0), firstOpen = (s2) => s2.weeks.find((w) => w.games.some((f) => f.away !== null && !f.result)), mine = (s2, w) => w?.games.find((f) => f.away !== null && !f.result && [f.home, f.away].includes(s2.club)), waiting = (s2) => s2.inbox.find((m) => m.choices && !m.answer);
function message(s2, id2, title, body, choices = null) {
  s2.inbox.some((m) => m.id === id2) || s2.inbox.unshift({ day: s2.day, id: id2, title, body, choices, read: !1 });
}
function target(s2, c, choice) {
  let team2 = s2.world.clubs[c], rank = powerRank(s2, c);
  team2.target = Math.max(2, Math.min(8, rank + 1) - (choice === "push" ? 1 : 0)), team2.operations = choice;
}
function recalcWageBudgets(s2) {
  for (let team2 of s2.world.clubs) {
    if (ensureClubVault(s2, team2.id), team2.id !== s2.club && !team2.sponsor) {
      let rank = powerRank(s2, team2.id), key2 = rank <= 3 ? "glory" : rank <= 6 ? "style" : "steady", sp = sponsorQuote(key2, team2.fanHeat, team2);
      team2.sponsor = key2, creditOpeningPoolAdvance(s2, team2.id, sp.advancePct), team2.sponsorEarned = sp.advancePct;
    }
    syncClubEconomyFields(s2, team2.id);
  }
}
function promptSeasonSponsor(s2) {
  if (recalcWageBudgets(s2), ensureLife(s2), s2.inbox.some((m) => m.id === "season-sponsor")) return;
  let t = ensureClubVault(s2, s2.club), qSteady = sponsorQuote("steady", t.fanHeat, t), qStyle = sponsorQuote("style", t.fanHeat, t), qGlory = sponsorQuote("glory", t.fanHeat, t), choices = [
    ["steady", "\u7A33\u5065\u5546\u4E1A\u4F19\u4F34\uFF1A\u9996\u671F\u62E8\u4ED8\u672C\u5B63\u5927\u76D8 52%\uFF08" + (qSteady.upfront / 10).toFixed(0) + " \u4E07\uFF09\uFF0C\u7A33\u5B9A\u9501 +10 \u4E2D\u95F4\u76D8\u6743\u91CD"],
    ["style", "\u7403\u98CE\u9752\u6625\u8D5E\u52A9\uFF1A\u9996\u671F\u62E8\u4ED8 46%\uFF08" + (qStyle.upfront / 10).toFixed(0) + " \u4E07\uFF09\uFF0C\u8FDB\u653B/\u65B0\u79C0\u8FBE\u6807\u7D2F\u79EF\u5546\u4E1A\u5206\uFF08\u6700\u9AD8 +30 \u6743\u91CD\u5E76\u63D0\u524D\u89E3\u9501\u4E2D\u95F4\u76D8\uFF09"],
    ["glory", "\u4E89\u51A0\u5BF9\u8D4C\u8D5E\u52A9\uFF1A\u9996\u671F\u4EC5\u62E8 40%\uFF08" + (qGlory.upfront / 10).toFixed(0) + " \u4E07\uFF09\uFF0C\u8FDB\u524D\u4E09\u6216\u593A\u676F\u4E0B\u5B63\u4E2D\u95F4\u76D8\u6743\u91CD +42 \u4E14\u7403\u5E02 +6"]
  ], totalPool = (t.basePool || 0) + (t.midPool || 0), midPct = Math.round((t.midPool || 0) * 1e3 / LEAGUE_MID_POOL) / 10, spnd = spendableCash(s2, s2.club);
  s2.inbox.unshift({
    day: s2.day,
    id: "season-sponsor",
    story: "sponsor",
    read: !1,
    choices,
    title: "\u5E74\u5EA6\u8D5E\u52A9\u98CE\u683C \xB7 \u786E\u8BA4\u7B2C " + s2.season + " \u5B63\u5927\u76D8\u62A2\u593A\u7B56\u7565",
    body: "\u672C\u5B63\u56FA\u5B9A\u5927\u76D8\u5408\u8BA1 " + (totalPool / 10).toFixed(0) + " \u4E07\uFF08\u56FA\u5B9A\u57FA\u672C\u76D8 " + (t.basePool / 10).toFixed(0) + " \u4E07 + \u4E2D\u95F4\u76D8 " + (t.midPool / 10).toFixed(0) + " \u4E07\uFF0C\u5360 " + midPct + "%\uFF09\uFF0C\u53E6\u6709\u8DE8\u5B63\u5356\u4EBA\u7559\u5B58 " + (clubSalesCash(s2) / 10).toFixed(1) + " \u4E07\uFF08\u4E0A\u9650 2,500 \u4E07\uFF09\u3002\u5168\u961F\u4E09\u6863\u5B63\u85AA\u5408\u8BA1 " + (t.wageBill / 10).toFixed(0) + " \u4E07\uFF0C\u5F53\u524D\u53EF\u81EA\u7531\u652F\u914D " + (spnd / 10).toFixed(1) + " \u4E07\uFF08\u5E38\u89C4\u76EE\u6807\uFF1A\u8054\u8D5B\u524D " + t.target + " \u540D\uFF09\u3002\u8D5E\u52A9\u4E0D\u518D\u51ED\u7A7A\u5370\u94B1\uFF0C\u800C\u662F\u51B3\u5B9A\u672C\u5B63\u9996\u671F\u5230\u8D26\u6BD4\u4F8B\u4E0E\u4E0B\u5B63\u4E2D\u95F4\u76D8\u4EFD\u989D\u6743\u91CD\uFF1A"
  });
}
function applySeasonSponsor(s2, item, key2) {
  let t = ensureClubVault(s2, s2.club), sp = sponsorQuote(key2, t.fanHeat, t);
  if (!sp) return !1;
  t.sponsor = key2;
  let added = creditOpeningPoolAdvance(s2, s2.club, sp.advancePct);
  return t.sponsorEarned = (t.sponsorEarned || 0) + added, item.resolution = "\u5DF2\u9009\u5B9A\u300C" + sp.label + "\u300D\uFF1A\u672C\u5B63\u5927\u76D8\u9996\u671F\u5DF2\u62E8\u4ED8\u81F3 " + sp.advancePct + "%" + (added > 0 ? "\uFF08\u8FFD\u52A0\u5230\u8D26 " + (added / 10).toFixed(1) + " \u4E07\uFF09" : "") + "\uFF0C\u5F53\u524D\u53EF\u81EA\u7531\u652F\u914D " + (spendableCash(s2) / 10).toFixed(1) + " \u4E07\uFF08\u65E5\u5E38\u4F59\u989D " + (clubOpCash(s2) / 10).toFixed(1) + " \u4E07 + \u5356\u4EBA\u7559\u5B58 " + (clubSalesCash(s2) / 10).toFixed(1) + " \u4E07\uFF09\u3002" + sp.desc + "\u3002", !0;
}
function openYear(s2, migrated = !1) {
  s2.day = -7, s2.inbox = [], s2.prepared = null, s2.cover = [], s2.matchday = null, s2.startBalance = [], s2.offers = [], s2.preContracts = [];
  for (let team2 of s2.world.clubs)
    s2.startBalance.push(team2.cash ?? team2.balance ?? 0), team2.ledger = [], team2.moves = 0, team2.sponsor = null, team2.sponsorEarned = 0, team2.stylePoints = 0, team2.seasonHonorsCount = 0, delete team2._gloryPaid;
  migrated && (s2.day = firstOpen(s2) ? matchDay(firstOpen(s2)) : 122, message(s2, "migration", "\u65E7\u751F\u6DAF\u5DF2\u63A5\u5165", "\u6CBF\u7528\u5DF2\u6709\u8D5B\u679C\u3001\u6218\u672F\u3001\u4F53\u80FD\u3001\u505C\u8D5B\u4E0E\u5C65\u5386\u3002\u4E2A\u4EBA\u7EDF\u8BA1\u4E0E\u56FA\u5B9A\u5927\u76D8/\u4E09\u6863\u5DE5\u8D44\u8D26\u672C\u4ECE\u63A5\u5165\u4E4B\u65E5\u5F00\u59CB\u3002"), refreshGoals(s2, !0));
}
function refreshGoals(s2, migrated = !1) {
  for (let team2 of s2.world.clubs) {
    let rank = powerRank(s2, team2.id);
    target(s2, team2.id, rank >= 3 && rank <= 6 && team2.fanHeat >= 68 ? "push" : "safe"), team2.id === s2.club && target(s2, team2.id, "safe");
  }
}
function answer(s2, id2, key2) {
  let item = waiting(s2);
  return item?.id !== id2 || !item.choices.some(([value]) => value === key2) || !(item.story === "draft" ? choose(s2, key2) : item.story === "sponsor" ? applySeasonSponsor(s2, item, key2) : item.story === "wage_ask" ? resolveWageAsk(s2, item, key2) : resolveStory(s2, item, key2)) ? !1 : (item.story === "draft" && ((s2.draftMemory ??= []).push([key2, ...item.choices.map((v) => v[0]).filter((cid) => cid !== key2)]), s2.draft.active || promptSeasonSponsor(s2)), item.answer = item.choices.find((c) => c[0] === key2)[1], item.read = !0, !0);
}
function availableEnergyById(s2, w, uid) {
  let last = s2.energy?.[uid];
  return last ? Math.min(100, last.value + 7.5 * Math.max(0, (w ? matchDay(w) : s2.day) - last.day)) : 100;
}
function banById(s2, kind, uid) {
  return uid ? s2.life?.people?.[uid]?.out && s2.weeks.some((w) => w.kind === kind && w.games.some((g) => g.id === s2.life.people[uid].out && !g.result)) ? 1 : s2.discipline[kind + "/" + uid]?.ban || 0 : 0;
}
function buildMatchdayStarters(s2, w, club2, preferred) {
  let t = s2.world.clubs[club2], people = s2.world.people, covers = (s2.cover || []).filter((x) => x.c === club2).map((x) => x.uid), available = [...t.shirts, ...covers].filter((uid) => !banById(s2, w.kind, uid)), picked = [];
  for (let slot2 = 0; slot2 < 11; slot2++) {
    let choices = available.filter((uid) => !picked.includes(uid)), wantGk = slot2 === 0, pick3 = choices.find((uid) => uid === preferred[slot2] && isKeeper(people[uid]) === wantGk) ?? choices.filter((uid) => isKeeper(people[uid]) === wantGk && !preferred.includes(uid)).sort((a, b) => availableEnergyById(s2, w, b) - availableEnergyById(s2, w, a))[0] ?? choices.find((uid) => isKeeper(people[uid]) === wantGk) ?? choices[0];
    pick3 != null && picked.push(pick3);
  }
  return picked;
}
function syncMatchday(s2, w) {
  let key2 = w.kind + "-" + w.round;
  return s2.matchday = {
    key: key2,
    formation: s2.plan.formation,
    order: s2.plan.order,
    lane: s2.plan.lane,
    starters: buildMatchdayStarters(s2, w, s2.club, s2.plan.starters)
  }, s2.matchday;
}
function prepare(s2, w) {
  s2.cover = [];
  let usedYouth = /* @__PURE__ */ new Set(), people = s2.world.people;
  for (let f of w.games)
    if (!(f.result || f.away === null))
      for (let c of [f.home, f.away]) {
        let t = s2.world.clubs[c], availGK = t.shirts.filter((uid) => isKeeper(people[uid]) && !banById(s2, w.kind, uid)), availOut = t.shirts.filter((uid) => !isKeeper(people[uid]) && !banById(s2, w.kind, uid)), borrow = (needKeeper) => {
          let uid = (t.youth || []).filter((uid2) => !usedYouth.has(uid2) && isKeeper(people[uid2]) === needKeeper && !banById(s2, w.kind, uid2))[0], fromClub = c;
          if (!uid)
            for (let other of s2.world.clubs) {
              let found = (other.youth || []).find((id2) => !usedYouth.has(id2) && isKeeper(people[id2]) === needKeeper && !banById(s2, w.kind, id2));
              if (found) {
                uid = found, fromClub = other.id;
                break;
              }
            }
          if (!uid) {
            let p = scout(s2, needKeeper ? 0 : 2, "youth");
            s2.world.contracts[p.id] = { club: null, youthClub: c, job: "player", wageK: 0, tier: 3, until: s2.season, signedSeason: s2.season }, uid = p.id, fromClub = c;
          }
          usedYouth.add(uid);
          let num = freeShirtNumber(s2, c, needKeeper ? 81 : 82);
          if (s2.cover.push({ c, uid, num, fromClub }), c === s2.club) {
            let p = people[uid];
            message(s2, "cover-" + f.id + "-" + uid, "\u9752\u5E74\u961F\u5E94\u6025\u5F81\u8C03", p.name + "\uFF08" + num + "\u53F7\uFF0C\u9752\u5E74\u961F \xB7 0 \u5DE5\u8D44\uFF09\u4E34\u65F6\u9876\u66FF\u672C\u573A" + (needKeeper ? "\u95E8\u5C06" : "\u5916\u573A") + "\u7F3A\u53E3\uFF0C\u8D5B\u540E\u81EA\u52A8\u5F52\u56DE\u9752\u5E74\u961F\u3002");
          }
        };
        availGK.length || borrow(!0);
        let outCount = availOut.length;
        for (; outCount < 10; )
          borrow(!1), outCount++;
      }
  syncMatchday(s2, w), s2.prepared = w.kind + "-" + w.round;
}
function advanceDate(s2, rows) {
  let w = firstOpen(s2);
  return !w || waiting(s2) || s2.draft.active || blocked(s2) || !s2.trialLife && !advanceLife(s2, w) ? !1 : (s2.day = matchDay(w), Array.isArray(s2.offers) && s2.offers.length && (s2.offers = []), s2.prepared !== w.kind + "-" + w.round && prepare(s2, w), !0);
}
function afterGame(s2, w, f, table3, next2) {
  s2.day = matchDay(w);
  let self = s2.club, r = f.result;
  detectMatchStakes(s2, w, f, { excludeFixtureId: f.id });
  for (let c of [f.home, f.away]) {
    let t = ensureClubVault(s2, c), win = c === f.home ? r.home > r.away : r.away > r.home, myGoals = c === f.home ? r.home : r.away;
    if (w.kind === "league") {
      let remBase = Math.max(0, (t.basePool || 0) - (t.basePaid || 0)), baseSlice = w.round === 18 ? remBase : Math.min(remBase, Math.round((t.basePool || 0) * 0.64 / 18));
      if (baseSlice > 0 && (t.basePaid = (t.basePaid || 0) + baseSlice, creditClubCash(s2, c, "base_pool", "\u57FA\u672C\u76D8\u6309\u8F6E\u5230\u8D26 \xB7 \u7B2C " + w.round + " \u8F6E", baseSlice)), c === f.home) {
        let remMid = Math.max(0, (t.midPool || 0) - (t.midPaid || 0)), midSlice = Math.min(remMid, Math.round((t.midPool || 0) * 0.64 / 9));
        midSlice > 0 && (t.midPaid = (t.midPaid || 0) + midSlice, creditClubCash(s2, c, "mid_pool", "\u4E2D\u95F4\u76D8\u4E3B\u573A\u5230\u8D26 \xB7 \u5BF9" + s2.world.clubs[f.away].name, midSlice));
      }
      spendClubCash(s2, c, "wage_player", "\u4E00\u7EBF\u961F\u4E09\u6863\u5468\u85AA \xB7 \u7B2C " + w.round + " \u8F6E", wages(s2, t), { allowEmergency: !0, preferOp: !0 }), spendClubCash(s2, c, "wage_staff", "\u6559\u7EC3\u4E0E\u804C\u5458\u4E09\u6863\u5468\u85AA \xB7 \u7B2C " + w.round + " \u8F6E", staffWeeklyWages(s2, c), { allowEmergency: !0, preferOp: !0 });
    }
    if (t.sponsor === "style") {
      let pts = 0;
      if ((win || myGoals >= 2) && pts++, (f.lineups?.[c] || []).some(([uid]) => s2.world.people[uid] && age(s2.world.people[uid], s2.season) <= 23) && pts++, pts > 0) {
        t.stylePoints = Math.min(12, (t.stylePoints || 0) + pts);
        let remMid = Math.max(0, (t.midPool || 0) - (t.midPaid || 0)), accel = Math.min(remMid, pts * 75);
        accel > 0 && (t.midPaid = (t.midPaid || 0) + accel, t.sponsorEarned = (t.sponsorEarned || 0) + accel, creditClubCash(s2, c, "sponsor", "\u7403\u98CE\u9752\u6625\u8FBE\u6807 \xB7 \u63D0\u524D\u91CA\u653E\u4E2D\u95F4\u76D8", accel));
      }
    }
  }
  if ([f.home, f.away].includes(self)) {
    let teams = s2.world.clubs, details = teams[f.home].name + " " + r.home + "\u2013" + r.away + " " + teams[f.away].name + (r.penalties ? "\uFF08\u70B9\u7403 " + r.penalties.join("\u2013") + "\uFF09" : ""), bans = Object.keys(r.cards?.[self] || {}).filter((uid) => banById(s2, w.kind, uid)).map((uid) => s2.world.people[uid]?.name || uid), diag = matchDiagnosis(s2, f, self), diagLine = diag.lines[0] ? " \u8D5B\u540E\u8BCA\u65AD\uFF1A" + diag.lines[0] : "";
    message(s2, f.id, w.kind === "league" ? "\u8054\u8D5B\u7B2C " + w.round + " \u8F6E" : "\u676F\u8D5B\u6218\u62A5", details + (bans.length ? "\u3002\u4E0B\u573A\u540C\u9879\u8D5B\u4E8B\u505C\u8D5B\u3000" + bans.join("\u3001") : "") + diagLine);
  }
  if (!w.games.every((g) => g.away === null || g.result)) return;
  let rows = table3(s2);
  if (publishRoundBuzz(s2, w, rows), w.kind === "league" && w.round === 9 && (settleJianghuReputation(s2, "mid"), openTransferWindow(s2, "winter"), promptWageAsk(s2, "winter", rows), s2.strength = s2.world.clubs.map((t) => strength(s2, t.id))), w.kind === "league" && w.round === 18) {
    for (let t of s2.world.clubs) {
      ensureClubVault(s2, t.id);
      let remBase = Math.max(0, (t.basePool || 0) - (t.basePaid || 0));
      remBase > 0 && (t.basePaid = (t.basePaid || 0) + remBase, creditClubCash(s2, t.id, "base_pool", "\u57FA\u672C\u76D8\u5B63\u672B\u5C3E\u6B3E\u7ED3\u6E05", remBase));
      let remMid = Math.max(0, (t.midPool || 0) - (t.midPaid || 0));
      remMid > 0 && (t.midPaid = (t.midPaid || 0) + remMid, creditClubCash(s2, t.id, "mid_pool", "\u4E2D\u95F4\u76D8\u5B63\u672B\u5C3E\u6B3E\u7ED3\u6E05", remMid)), syncClubEconomyFields(s2, t.id);
    }
    settleJianghuReputation(s2, "end"), promptWageAsk(s2, "end", rows);
    let place = rows.findIndex((t) => t.club === self) + 1;
    message(s2, "summary", "\u8463\u4E8B\u4F1A\u8D5B\u5B63\u8BC4\u4F30", "\u8054\u8D5B\u7B2C " + place + " \u540D\uFF0C" + (place <= s2.world.clubs[self].target ? "\u5DF2\u8FBE\u6210\u5E38\u89C4\u76EE\u6807\uFF0C\u4E0B\u5B63\u80A1\u4E1C\u52A0\u62E8\u6C60\u4E0E\u4E2D\u95F4\u76D8\u6743\u91CD\u63D0\u5347\u3002" : "\u672A\u5B8C\u6210\u672C\u5B63\u5E38\u89C4\u76EE\u6807\uFF0C\u4E0B\u5B63\u80A1\u4E1C\u52A0\u62E8\u6C60\u9002\u5EA6\u6536\u7D27\uFF08\u4E0D\u4F1A\u4E0B\u8BFE\uFF09\u3002") + " \u672C\u5B63\u65E5\u5E38\u672A\u7528\u4F59\u989D\u5C06\u4E8E\u8D22\u5E74\u672B\u4E0A\u7F34\u80A1\u4E1C\u6E05\u96F6\uFF0C\u5356\u4EBA\u8F6C\u4F1A\u7559\u5B58\uFF08\u5C01\u9876 2,500 \u4E07\uFF09\u53EF\u8DE8\u5B63\u7ED3\u8F6C\u3002\u5E74\u5EA6\u6700\u4F73\u6559\u7EC3\u6765\u81EA" + s2.world.clubs[s2.best].name + "\u3002");
  }
}
function restoreCover(s2, w) {
  s2.cover = [], s2.matchday = null;
}

// src/game/competition/agenda-shorts.js
var SHORT_BANK = [
  // ---- 赛后失利 / 丢球 / 没进球触发（真实赛果锚定） ----
  {
    id: "mom_lineup",
    cond: (L) => L.recentMatches.at(-1)?.lost,
    build: (x, y, m) => ({
      title: "\u5BB6\u91CC\u4EBA\u90FD\u61C2\u7403",
      lines: [
        `${x}\u6B63\u770B\u8F93\u7ED9${m.oppName}\u7684\u5F55\u50CF\uFF0C\u5BB6\u5EAD\u7FA4\u53D1\u6765\u4E86\u624B\u7ED8\u6218\u672F\u56FE\u3002`,
        `${y}\uFF1A\u201C\u5206\u6790\u5F97\u600E\u4E48\u6837\uFF1F\u201D`,
        `${x}\uFF1A\u201C\u5168\u5BB6\u90FD\u4E3B\u5F20\u4E2D\u573A\u6362\u4EBA\uFF0C\u5C31\u6211\u5988\u6B7B\u6D3B\u4E0D\u540C\u610F\u6362\u6211\u3002\u201D`
      ]
    })
  },
  {
    id: "delivery_box",
    cond: (L) => L.recentMatches.at(-1)?.gf === 0,
    build: (x, y, m) => ({
      title: "\u603B\u7B97\u6709\u4EBA\u9001\u5230\u4E86",
      lines: [
        `\u4E0A\u573A\u5BF9${m.oppName}\u7403\u961F\u4E00\u7403\u672A\u8FDB\u3002\u6062\u590D\u8BAD\u7EC3\u540E${x}\u70B9\u4E86\u4E2A\u5916\u5356\u3002`,
        `\u9A91\u624B\u6765\u7535\uFF1A\u201C\u60A8\u5728\u7403\u573A\u54EA\u513F\uFF1F\u201D\u3000${x}\uFF1A\u201C\u95E8\u524D\u3002\u201D`,
        `${y}\u8DEF\u8FC7\u53F9\u4E86\u53E3\u6C14\uFF1A\u201C\u597D\u6B79\u4ECA\u5929\u6709\u4EBA\u80FD\u9001\u5230\u95E8\u524D\u4E86\u3002\u201D`
      ]
    })
  },
  {
    id: "shut_comments",
    cond: (L) => (L.recentMatches.at(-1)?.ga ?? 0) >= 2,
    needGkA: !0,
    build: (x, y, m) => ({
      title: "\u5173\u8BC4\u8BBA",
      lines: [
        `\u5BF9${m.oppName}\u4E22\u4E86 ${m.ga} \u7403\uFF0C\u95E8\u5C06${x}\u628A\u793E\u4EA4\u5A92\u4F53\u8BC4\u8BBA\u5173\u4E86\u3002\u4E94\u5206\u949F\u540E\u4ED6\u53C8\u6253\u5F00\u4E86\u3002`,
        `${y}\uFF1A\u201C\u4E0D\u662F\u8BF4\u4E0D\u770B\u5417\uFF1F\u201D`,
        `${x}\uFF1A\u201C\u6709\u4E2A\u4EBA\u8BF4\u7B2C\u4E8C\u4E2A\u7403\u4ED6\u7AD9\u95E8\u7EBF\u90FD\u80FD\u6251\u3002\u6211\u5F97\u95EE\u95EE\u4ED6\u5E73\u65F6\u5B88\u7684\u662F\u591A\u5C0F\u7684\u95E8\u3002\u201D`
      ]
    })
  },
  {
    id: "two_magnets",
    cond: (L) => (L.recentMatches.at(-1)?.ga ?? 0) >= 2,
    build: (x, y, m) => ({
      title: "\u4E24\u5757\u78C1\u94C1",
      lines: [
        `\u590D\u76D8\u5BF9${m.oppName}\u7684\u4E22\u7403\uFF0C\u52A9\u6559\u8BA9\u4E24\u4EBA\u628A\u4E22\u7403\u524D\u8BE5\u7AD9\u7684\u4F4D\u7F6E\u6446\u4E0A\u6218\u672F\u677F\u3002${x}\u548C${y}\u628A\u78C1\u94C1\u556A\u5730\u6309\u5728\u540C\u4E00\u4E2A\u70B9\u4E0A\u3002`,
        `${x}\uFF1A\u201C\u4F60\u4E5F\u89C9\u5F97\u90A3\u513F\u7F3A\u4EBA\uFF1F\u201D\u3000${y}\uFF1A\u201C\u6211\u5F53\u65F6\u4EE5\u4E3A\u90A3\u513F\u7AD9\u7740\u4F60\u3002\u201D`
      ]
    })
  },
  {
    id: "wider_goal",
    cond: (L) => L.recentMatches.at(-1)?.gf === 0,
    build: (x, y, m) => ({
      title: "\u5DEE\u4E00\u70B9",
      lines: [
        `\u5BF9${m.oppName}\u6CA1\u8FDB\u7403\uFF0C\u7403\u8FF7\u7ED9${x}\u53D1\u6765\u4E00\u5F20\u628A\u7403\u95E8 P \u5BBD\u4E24\u7C73\u7684\u7167\u7247\u3002`,
        `${x}\uFF1A\u201C${y}\uFF0C\u4F60\u80FD\u4E0D\u80FD\u522B\u5728\u5E95\u4E0B\u70B9\u8D5E\uFF1F\u201D`,
        `${y}\uFF1A\u201C\u6211\u624B\u5FEB\uFF0C\u8FD8\u4EE5\u4E3A\u662F\u4F60\u81EA\u5DF1\u53D1\u7684\u5462\u3002\u201D`
      ]
    })
  },
  {
    id: "quiet_canteen",
    cond: (L) => L.recentMatches.at(-1)?.lost,
    build: (x, y, m) => ({
      title: "\u534A\u4EF7\u62DB\u724C\u83DC",
      lines: [
        `\u8F93\u7ED9${m.oppName}\u7B2C\u4E8C\u5929\uFF0C\u57FA\u5730\u5916\u5C0F\u9986\u628A${x}\u7684\u540D\u5B57\u5199\u4E0A\u4E86\u9ED1\u677F\u3002`,
        "\u83DC\u540D\u540E\u9762\u6807\u7740\u4E00\u884C\u5C0F\u5B57\uFF1A\u201C\u4ECA\u65E5\u72B6\u6001\u4E00\u822C\uFF0C\u5168\u573A\u516B\u6298\u3002\u201D",
        `${y}\u62CD\u4E86\u5F20\u7167\uFF1A\u201C\u8D70\uFF0C\u8D81\u4F60\u6253\u6298\uFF0C\u4ECA\u5929\u53BB\u591A\u70B9\u4E24\u4E2A\u83DC\u3002\u201D`
      ]
    })
  },
  {
    id: "replay_mute",
    cond: (L) => L.recentMatches.at(-1)?.lost,
    build: (x, y, m) => ({
      title: "\u9759\u97F3\u770B\u5F55\u50CF",
      lines: [
        `\u590D\u76D8\u8F93\u7ED9${m.oppName}\u90A3\u573A\uFF0C${x}\u7279\u610F\u628A\u89E3\u8BF4\u58F0\u97F3\u5173\u6389\u4E86\u3002`,
        `${y}\uFF1A\u201C\u6015\u542C\u89C1\u89E3\u8BF4\u9A82\u54B1\u4EEC\uFF1F\u201D`,
        `${x}\uFF1A\u201C\u6015\u542C\u89C1\u4ED6\u5728\u7B2C 70 \u5206\u949F\u8FD8\u5938\u54B1\u4EEC\u9632\u7EBF\u56FA\u82E5\u91D1\u6C64\u3002\u201D`
      ]
    })
  },
  {
    id: "rain_slip_alert",
    cond: (L) => L.recentMatches.length >= 2,
    build: (x) => ({
      title: "\u66B4\u96E8\u9884\u8B66",
      lines: [
        `${x}\u624B\u673A\u5F39\u51FA\u4E00\u6761\u672C\u5730\u66B4\u96E8\u9884\u8B66\u3002`,
        "\u70B9\u5F00\u914D\u56FE\uFF0C\u7ADF\u7136\u662F\u4ED6\u4E0A\u56DE\u5728\u96E8\u6218\u91CC\u6ED1\u5012\u94F2\u98DE\u8349\u76AE\u7684\u65B0\u95FB\u7167\u3002"
      ]
    })
  },
  // ---- 赢球 / 进球 / 助攻 / 零封触发 ----
  {
    id: "clean_sheet_dinner",
    cond: (L) => L.recentMatches.at(-1)?.ga === 0,
    needGkA: !0,
    build: (x, y, m) => ({
      title: "\u524D\u950B\u7B97\u5417",
      lines: [
        `\u96F6\u5C01${m.oppName}\u540E\uFF0C${x}\u8C6A\u6C14\u5730\u8BF4\u8981\u8BF7\u6574\u6761\u540E\u9632\u7EBF\u5403\u5BB5\u591C\u3002`,
        `${y}\uFF1A\u201C\u524D\u950B\u7B97\u5417\uFF1F\u201D\u3000${x}\uFF1A\u201C\u4F60\u9632\u4F4F\u8C01\u4E86\uFF1F\u201D`,
        `${y}\uFF1A\u201C\u6211\u5728\u961F\u7FA4\u91CC\u5E2E\u4F60\u62E6\u4F4F\u4E86\u4E09\u4E2A\u60F3\u8E6D\u996D\u7684\u3002\u201D`
      ]
    })
  },
  {
    id: "ten_out_of_ten",
    cond: (L) => L.recentMatches.at(-1)?.ga === 0,
    needGkA: !0,
    build: (x, y, m) => ({
      title: "\u81EA\u6253\u5341\u5206",
      lines: [
        `\u96F6\u5C01${m.oppName}\u540E\uFF0C\u95E8\u5C06${x}\u5728\u8D5B\u540E\u7FA4\u91CC\u7ED9\u81EA\u5DF1\u6253\u4E86\u5341\u5206\u3002`,
        `${y}\uFF1A\u201C\u4F60\u4E0D\u662F\u8BF4\u8BC4\u5206\u4EA4\u7ED9\u7403\u8FF7\u5417\uFF1F\u201D`,
        `${x}\uFF1A\u201C\u6211\u4ECE\u5C0F\u5C31\u662F\u81EA\u5DF1\u7684\u5934\u53F7\u7403\u8FF7\u3002\u201D`
      ]
    })
  },
  {
    id: "lucky_gloves_smell",
    cond: (L) => L.recentMatches.at(-1)?.ga === 0,
    needGkA: !0,
    build: (x, y, m) => ({
      title: "\u4E0D\u8BB8\u6D17\u7684\u624B\u5957",
      lines: [
        `\u96F6\u5C01${m.oppName}\u540E\uFF0C\u95E8\u5C06${x}\u5BA3\u5E03\u4E0B\u573A\u7167\u65E7\u7528\u8FD9\u526F\u624B\u5957\u3002`,
        `${y}\uFF1A\u201C\u7528\u54EA\u526F\u90FD\u884C\uFF0C\u4F60\u5148\u4ECE\u6211\u50A8\u7269\u67DC\u91CC\u62FF\u51FA\u53BB\u3002\u201D`,
        `${x}\uFF1A\u201C\u6211\u8BF4\u63A5\u7740\u7528\uFF0C\u53C8\u6CA1\u8BF4\u4E0D\u6D17\uFF01\u201D`
      ]
    })
  },
  {
    id: "sign_valve",
    cond: (L) => (L.recentMatches.at(-1)?.gf ?? 0) >= 2,
    build: (x, y, m) => ({
      title: "\u7B7E\u54EA\u513F",
      lines: [
        `\u5BF9${m.oppName}\u8D62\u7403\u540E\uFF0C\u4E00\u4E2A\u5C0F\u7403\u8FF7\u6367\u7740\u8DB3\u7403\u8BF7${x}\u7B7E\u540D\u3002`,
        `${x}\uFF1A\u201C\u7B7E\u54EA\u513F\uFF1F\u201D`,
        "\u5C0F\u5B69\u8BA4\u771F\u5730\u6307\u4E86\u6307\uFF1A\u201C\u522B\u7B7E\u5728\u6C14\u5634\u4E0A\uFF0C\u4E0A\u56DE\u4E00\u6253\u6C14\u540D\u5B57\u5C31\u6CA1\u4E86\u3002\u201D"
      ]
    })
  },
  {
    id: "dad_shoelace",
    cond: (L) => (L.recentMatches.at(-1)?.gf ?? 0) >= 1,
    build: (x, y, m) => ({
      title: "\u5BB6\u957F\u70B9\u8BC4",
      lines: [
        `${x}\u5F97\u610F\u5730\u628A\u5BF9${m.oppName}\u7684\u8FDB\u7403\u89C6\u9891\u53D1\u7ED9\u4E86\u8001\u7238\u3002`,
        "\u5341\u5206\u949F\u540E\u8001\u7238\u53D1\u56DE\u4E00\u5F20\u653E\u5927\u622A\u56FE\uFF0C\u7EA2\u5708\u5708\u51FA\u4E86\u4ED6\u677E\u5F00\u7684\u978B\u5E26\u3002"
      ]
    })
  },
  {
    id: "eight_angles",
    cond: (L) => (L.recentMatches.at(-1)?.gf ?? 0) >= 1,
    build: (x, y) => ({
      title: "\u516B\u4E2A\u673A\u4F4D",
      lines: [
        `${x}\u628A\u81EA\u5DF1\u521A\u8FDB\u7684\u7403\u526A\u6210\u4E86\u4E00\u6761\u4E24\u5206\u949F\u7684\u4E2A\u4EBA\u96C6\u9526\u3002`,
        `${y}\uFF1A\u201C\u4E00\u4E2A\u7403\u600E\u4E48\u526A\u51FA\u4E24\u5206\u949F\uFF1F\u201D`,
        `${x}\uFF1A\u201C\u8F6C\u64AD\u7EC4\u7ED9\u4E86\u516B\u4E2A\u673A\u4F4D\uFF0C\u5916\u52A0\u6211\u70ED\u8EAB\u538B\u817F\u3002\u201D`
      ]
    })
  },
  {
    id: "scroll_up_99",
    cond: (L) => (L.recentMatches.at(-1)?.gf ?? 0) >= 1,
    build: (x, y, m) => ({
      title: "\u5173\u6389\u901A\u77E5",
      lines: [
        `\u5BF9${m.oppName}\u8FDB\u7403\u540E\uFF0C${x}\u5728\u961F\u7FA4\u95EE\uFF1A\u201C\u770B\u53F0\u4E0A\u558A\u6211\u540D\u5B57\u90A3\u6BB5\u8C01\u5F55\u4E86\uFF1F\u201D`,
        `${y}\uFF1A\u201C\u4F60\u5F80\u4E0A\u7FFB\u3002\u201D\u3000${x}\uFF1A\u201C\u4E0A\u9762\u4E5D\u5341\u4E5D\u6761\u672A\u8BFB\u90FD\u662F\u5565\uFF1F\u201D`,
        `${y}\uFF1A\u201C\u4F60\u81EA\u5DF1\u53D1\u7684\u8FDB\u7403\u6162\u653E\u3002\u201D`
      ]
    })
  },
  {
    id: "mom_behind_goal",
    cond: (L) => (L.recentMatches.at(-1)?.gf ?? 0) >= 1,
    build: (x, y, m) => ({
      title: "\u6700\u4F73\u89D2\u5EA6",
      lines: [
        `${x}\u53D1\u6765\u5BF9${m.oppName}\u7684\u8FDB\u7403\u9AD8\u6E05\u56FE\uFF0C${y}\u7ACB\u523B\u95EE\u80FD\u4E0D\u80FD\u8981\u539F\u56FE\u3002`,
        `${x}\uFF1A\u201C\u4F60\u4E5F\u5165\u955C\u4E86\uFF1F\u201D`,
        `${y}\uFF1A\u201C\u7403\u95E8\u540E\u9762\u7B2C\u4E09\u6392\uFF0C\u4E3E\u7740\u56F4\u5DFE\u558A\u5F97\u6700\u6B22\u90A3\u4F4D\u662F\u6211\u5988\u3002\u201D`
      ]
    })
  },
  {
    id: "assist_water",
    cond: (L) => L.recentMatches.at(-1)?.lineup?.some((r) => r[2] > 0),
    build: (x, y) => ({
      title: "\u9001\u5230\u811A\u4E0B",
      lines: [
        `\u6628\u5929\u521A\u9001\u51FA\u6F02\u4EAE\u52A9\u653B\uFF0C\u4ECA\u5929\u6062\u590D\u8BFE${x}\u8BA9${y}\u9012\u74F6\u6C34\u3002`,
        `${y}\u6382\u4E86\u6382\u6C34\u74F6\uFF1A\u201C\u76F4\u63A5\u4F20\u811A\u4E0B\uFF0C\u8FD8\u662F\u7ED9\u4F60\u6254\u4E24\u7C73\u63D0\u524D\u91CF\uFF1F\u201D`
      ]
    })
  },
  {
    id: "poster_hotline",
    cond: (L) => L.recentMatches.at(-1)?.lineup?.some((r) => r[2] > 0),
    build: (x, y) => ({
      title: "\u8C01\u5582\u7684\u7403",
      lines: [
        `\u6628\u5929\u9001\u51FA\u52A9\u653B\u7684${x}\u76EF\u7740\u8D5B\u540E\u8D62\u7403\u6D77\u62A5\u770B\u4E86\u534A\u5929\uFF0C\u4E0A\u9762\u53EA\u5370\u4E86\u8FDB\u7403\u961F\u53CB\u7684\u5927\u5B57\u3002`,
        `${x}\uFF1A\u201C\u5C31\u6CA1\u6211\u4EC0\u4E48\u4E8B\uFF1F\u201D\u3000${y}\uFF1A\u201C\u4F60\u770B\u53F3\u4E0B\u89D2\u90A3\u884C\u5C0F\u5B57\u3002\u201D`,
        `${x}\u51D1\u8FD1\u4E00\u770B\uFF1A\u201C\u90A3\u662F\u7403\u573A\u5916\u5356\u70ED\u7EBF\u3002\u201D`
      ]
    })
  },
  {
    id: "check_linesman",
    cond: (L) => L.recentMatches.at(-1)?.lineup?.some((r) => r[2] > 0),
    build: (x, y) => ({
      title: "\u628A\u955C\u5934\u5F80\u524D\u5012",
      lines: [
        `\u6062\u590D\u5BA4\u91CC\uFF0C${y}\u628A\u6628\u5929\u90A3\u6B21\u52A9\u653B\u56DE\u653E\u6682\u505C\u5728${x}\u51FA\u811A\u524D\u4E00\u79D2\u3002`,
        `${y}\uFF1A\u201C\u4F60\u62AC\u5934\u5728\u770B\u54EA\u513F\u5462\uFF1F\u201D`,
        `${x}\uFF1A\u201C\u770B\u8FB9\u88C1\u3002\u7403\u4F20\u5F97\u592A\u8212\u670D\uFF0C\u6211\u5F97\u5148\u786E\u8BA4\u65D7\u5B50\u6CA1\u4E3E\u8D77\u6765\u3002\u201D`
      ]
    })
  },
  {
    id: "didnt_look_back",
    cond: (L) => L.recentMatches.at(-1)?.won,
    build: (x, y) => ({
      title: "\u6F0F\u6389\u7684\u4E00\u79D2",
      lines: [
        `\u5F55\u50CF\u56DE\u653E\u521A\u64AD\u5230${x}\u8F6C\u8EAB\u76F4\u585E\u90A3\u4E00\u811A\uFF0C${x}\u558A\u505C\uFF1A\u201C\u5F80\u524D\u5012\u4E00\u79D2\u3002\u201D`,
        `${y}\uFF1A\u201C\u60F3\u8BA9\u5927\u5BB6\u770B\u4F60\u600E\u4E48\u89C2\u5BDF\u5168\u5C40\u7684\uFF1F\u201D`,
        `${x}\uFF1A\u201C\u4E0D\u662F\uFF0C\u6211\u60F3\u770B\u770B\u5F53\u65F6\u8EAB\u540E\u5230\u5E95\u6709\u6CA1\u6709\u4EBA\u2014\u2014\u90A3\u4E00\u811A\u6211\u662F\u771F\u6CA1\u6562\u56DE\u5934\u3002\u201D`
      ]
    })
  },
  {
    id: "family_group_vip",
    cond: (L) => (L.recentMatches.at(-1)?.gf ?? 0) >= 1,
    build: (x) => ({
      title: "\u5BB6\u5EAD\u7FA4\u7684\u7126\u70B9",
      lines: [
        `${x}\u8FDB\u7403\u540E\u7F8E\u6ECB\u6ECB\u70B9\u5F00\u5BB6\u5EAD\u7FA4\uFF0C\u51C6\u5907\u8FCE\u63A5\u8868\u626C\u3002`,
        "\u7FA4\u91CC\u7F6E\u9876\u6295\u7968\u662F\u8868\u59B9\u53D1\u7684\uFF1A\u201C\u5230\u5E95\u662F\u8C01\u628A\u6211\u5916\u5A46\u7684\u89C6\u9891\u4F1A\u5458\u8D26\u53F7\u6324\u4E0B\u7EBF\u4E86\uFF1F\u201D"
      ]
    })
  },
  // ---- 训练场 / 更衣室 / 战术会 / 客场日常（高密度不重样） ----
  {
    id: "band_nap",
    cond: (L) => L.recentMatches.length >= 2,
    build: (x, y, m, s2, staff, pName2) => ({
      title: "\u8FD9\u4E5F\u7B97\u5348\u7761\uFF1F",
      lines: [
        `\u961F\u533B${pName2(s2, staff.doctor)}\u68C0\u67E5\u8FD0\u52A8\u624B\u73AF\u8BB0\u5F55\uFF0C\u628A\u5C4F\u5E55\u9012\u7ED9\u65C1\u8FB9\u7684${y}\u3002`,
        `\u961F\u533B\uFF1A\u201C\u624B\u73AF\u663E\u793A${x}\u6628\u5929\u4E0B\u5348\u4E09\u70B9\u6DF1\u5EA6\u7761\u7720\u56DB\u5341\u5206\u949F\u3002\u90A3\u4F1A\u513F\u4F60\u4EEC\u5728\u5E72\u5417\uFF1F\u201D`,
        `${x}\uFF1A\u201C\u5F00\u6218\u672F\u4F1A\u3002\u201D\u3000${y}\u9ED8\u9ED8\u628A\u81EA\u5DF1\u7684\u624B\u73AF\u4E5F\u6458\u4E86\u4E0B\u6765\u3002`
      ]
    })
  },
  {
    id: "auto_pick_game",
    cond: () => !0,
    build: (x, y) => ({
      title: "\u81EA\u52A8\u6392\u9635",
      lines: [
        `\u4F11\u606F\u65E5${x}\u548C${y}\u73A9\u8DB3\u7403\u6E38\u620F\uFF0C${x}\u9009\u4E86\u81EA\u5DF1\u6240\u5728\u7684\u961F\uFF0C\u968F\u624B\u70B9\u4E86\u4E00\u4E0B\u201C\u81EA\u52A8\u6392\u9635\u201D\u3002`,
        `${y}\uFF1A\u201C\u770B\u770B\u66FF\u8865\u5E2D\u6700\u53F3\u8FB9\u3002\u201D\u3000${x}\uFF1A\u201C\u6211\u8FDE\u5728\u81EA\u5DF1\u624B\u67C4\u91CC\u90FD\u8E22\u4E0D\u4E0A\u9996\u53D1\uFF1F\u201D`,
        `${y}\u628A${x}\u62D6\u8FDB\u9996\u53D1\u53C8\u70B9\u4E86\u4E00\u6B21\u81EA\u52A8\u6392\u9635\uFF0C${x}\u53C8\u5F39\u56DE\u4E86\u66FF\u8865\u5E2D\u3002`
      ]
    })
  },
  {
    id: "six_last_words",
    cond: () => !0,
    build: (x, y) => ({
      title: "\u6700\u540E\u4E00\u4E2A\u95EE\u9898",
      lines: [
        `${x}\u8D5B\u524D\u7EC3\u4E60\u63A5\u53D7\u91C7\u8BBF\uFF0C\u62C9\u7740${y}\u5047\u626E\u8BB0\u8005\u3002`,
        `${y}\uFF1A\u201C\u6700\u540E\u4E00\u4E2A\u95EE\u9898\u3002\u201D\u3000${x}\uFF1A\u201C\u8FD9\u4E48\u5FEB\uFF1F\u201D`,
        `${y}\uFF1A\u201C\u4F60\u521A\u624D\u5DF2\u7ECF\u8BF4\u4E86\u516D\u6B21\u2018\u6700\u540E\u6211\u518D\u8865\u5145\u4E00\u70B9\u2019\u3002\u201D`
      ]
    })
  },
  {
    id: "crop_avatar",
    cond: (L) => L.recentMatches.length >= 1,
    build: (x, y) => ({
      title: "\u8FD9\u5F20\u80FD\u7528",
      lines: [
        `${x}\u6362\u4E86\u5F20\u4E0A\u573A\u6BD4\u8D5B\u7684\u6293\u62CD\u5F53\u5934\u50CF\u3002`,
        `${y}\uFF1A\u201C\u600E\u4E48\u7279\u610F\u88C1\u6210\u4E00\u6761\u7AD6\u6761\uFF1F\u201D`,
        `${x}\uFF1A\u201C\u518D\u5F80\u53F3\u5BBD\u4E24\u5398\u7C73\uFF0C\u5C31\u80FD\u770B\u6E05\u6211\u88AB\u5BF9\u9762\u8FC7\u5E72\u51C0\u4E86\u3002\u201D`
      ]
    })
  },
  {
    id: "local_specialty",
    cond: (L) => L.recentMatches.length >= 1,
    build: (x, y, m) => ({
      title: "\u5BA2\u573A\u7279\u4EA7",
      lines: [
        `${x}\u4ECE${m.oppName}\u5BA2\u573A\u56DE\u6765\uFF0C\u884C\u674E\u7BB1\u585E\u6EE1\u5F53\u5730\u70B9\u5FC3\u3002`,
        `${y}\uFF1A\u201C\u597D\u5403\u5417\uFF1F\u201D`,
        `${x}\uFF1A\u201C\u6CA1\u62C6\u3002\u521A\u770B\u914D\u6599\u8868\uFF0C\u5382\u5740\u5C31\u5728\u54B1\u4EEC\u57FA\u5730\u5BF9\u9762\u9A6C\u8DEF\u3002\u201D`
      ]
    })
  },
  {
    id: "wall_too_left",
    cond: () => !0,
    needGkB: !0,
    build: (x, y) => ({
      title: "\u4EBA\u5899\u5F80\u5DE6",
      lines: [
        `\u4EFB\u610F\u7403\u8BAD\u7EC3\uFF0C\u95E8\u5C06${y}\u628A\u4EBA\u5899\u4E00\u8FDE\u5F80\u5DE6\u632A\u4E86\u56DB\u6B21\u3002`,
        `${x}\uFF1A\u201C\u8FD8\u5F80\u5DE6\uFF1F\u201D\u3000${y}\uFF1A\u201C\u518D\u534A\u6B65\u3002\u201D`,
        `${x}\uFF1A\u201C\u6211\u5DF2\u7ECF\u80FD\u770B\u89C1\u9694\u58C1\u573A\u5730\u7684\u7403\u95E8\u4E86\u3002\u201D`
      ]
    })
  },
  {
    id: "menu_formation",
    cond: () => !0,
    build: (x, y) => ({
      title: "\u83DC\u5355\u80CC\u9762",
      lines: [
        `${x}\u5411${y}\u6253\u542C\u54EA\u5BB6\u5C0F\u9986\u4E0D\u5BB9\u6613\u88AB\u7403\u8FF7\u8BA4\u51FA\u6765\u3002`,
        `${y}\uFF1A\u201C\u4E0A\u6B21\u8857\u89D2\u90A3\u5BB6\u4E0D\u884C\uFF1F\u201D`,
        `${x}\uFF1A\u201C\u521A\u5750\u4E0B\uFF0C\u670D\u52A1\u5458\u5C31\u628A\u83DC\u5355\u7FFB\u8FC7\u6765\u7ED9\u6211\u753B\u4E86\u5957 4-4-2 \u83F1\u5F62\u4E2D\u573A\u3002\u201D`
      ]
    })
  },
  {
    id: "parking_lot",
    cond: () => !0,
    build: (x, y) => ({
      title: "\u505C\u8F66\u573A\u9ED8\u5951",
      lines: [
        `\u4F11\u606F\u65E5\u901B\u5B8C\u5546\u573A\uFF0C${x}\u5728\u5730\u4E0B\u8F66\u5E93\u7ED5\u4E86\u5341\u5206\u949F\u627E\u8F66\u3002`,
        `${x}\uFF1A\u201C\u4F60\u65E9\u77E5\u9053\u505C\u5728\u54EA\u513F\u600E\u4E48\u4E0D\u542D\u58F0\uFF1F\u201D`,
        `${y}\uFF1A\u201C\u6211\u4EE5\u4E3A\u4F60\u8BB0\u5F97\u4ECA\u5929\u54B1\u4FE9\u5F00\u7684\u662F\u6211\u7684\u8F66\u3002\u201D`
      ]
    })
  },
  {
    id: "bench_vest",
    cond: (L) => L.recentMatches.length >= 2,
    build: (x, y) => ({
      title: "\u6700\u719F\u7684\u90A3\u4EF6\u80CC\u5FC3",
      lines: [
        `\u961F\u52A1\u6536\u70ED\u8EAB\u80CC\u5FC3\uFF0C\u66FF\u8865\u767B\u573A\u8FC7\u7684${x}\u820D\u4E0D\u5F97\u4EA4\u3002`,
        `${y}\uFF1A\u201C\u6BD4\u8D5B\u7403\u8863\u4E0D\u7559\uFF0C\u7559\u4EF6\u80CC\u5FC3\u5E72\u5417\uFF1F\u201D`,
        `${x}\uFF1A\u201C\u8FD9\u4EF6\u6211\u672C\u5B63\u7A7F\u7684\u65F6\u95F4\u6BD4\u7403\u8863\u957F\u591A\u4E86\u3002\u201D`
      ]
    })
  },
  {
    id: "shower_song",
    cond: () => !0,
    build: (x) => ({
      title: "\u7701\u6C34\u63D0\u8BAE",
      lines: [
        `${x}\u63D0\u8BAE\u4EE5\u540E\u66F4\u8863\u5BA4\u6D17\u6FA1\u6BCF\u4EBA\u53EA\u80FD\u5531\u5B8C\u4E00\u9996\u6B4C\uFF0C\u7701\u6C34\u7701\u7535\u3002`,
        "\u7B2C\u4E8C\u5929\u961F\u91CC\u5F00\u59CB\u6D41\u884C\u4E8C\u5341\u5206\u949F\u7684\u6F14\u5531\u4F1A\u73B0\u573A\u7248\u3002"
      ]
    })
  },
  {
    id: "clock_fast",
    cond: () => !0,
    build: (x) => ({
      title: "\u9632\u8FDF\u5230\u5999\u62DB",
      lines: [
        `${x}\u63D0\u8BAE\u628A\u66F4\u8863\u5BA4\u6302\u949F\u62E8\u5FEB\u5341\u5206\u949F\uFF0C\u9632\u6B62\u6709\u4EBA\u5F00\u4F1A\u8E29\u70B9\u3002`,
        "\u961F\u52A1\u9ED8\u9ED8\u770B\u4E86\u4ED6\u4E00\u773C\uFF1A\u201C\u90A3\u53EA\u949F\u524D\u5E74\u5C31\u8C03\u5FEB\u4E86\u5341\u4E94\u5206\u949F\u3002\u201D"
      ]
    })
  },
  {
    id: "fan_drawing",
    cond: () => !0,
    build: (x) => ({
      title: "\u753B\u4E86\u4E24\u6B21",
      lines: [
        `${x}\u6536\u5230\u4E86\u7403\u8FF7\u5BC4\u6765\u7684\u5168\u961F\u624B\u7ED8\u5927\u5408\u7167\u3002`,
        "\u4ED6\u4ED4\u7EC6\u6570\u4E86\u4E00\u904D\uFF0C\u53D1\u73B0\u753B\u91CC\u4ED6\u7AD9\u4E86\u4E24\u6B21\uFF1A\u4E00\u6B21\u5728\u573A\u4E0A\u94F2\u7403\uFF0C\u4E00\u6B21\u5728\u66FF\u8865\u5E2D\u751F\u6C14\u3002"
      ]
    })
  },
  {
    id: "elevator_match",
    cond: () => !0,
    build: (x, y) => ({
      title: "\u7535\u68AF\u91CC\u7684\u4E00\u573A\u7403",
      lines: [
        `\u5BA2\u573A\u9152\u5E97\u7B49\u7535\u68AF\uFF0C${x}\u548C${y}\u62FF\u7EB8\u56E2\u5F53\u7403\u3001\u62FF\u4E24\u53EA\u978B\u6446\u4E86\u4E2A\u5C0F\u95E8\u8E22\u5F97\u6B63\u8D77\u52B2\u3002`,
        "\u53EE\u7684\u4E00\u58F0\u95E8\u5F00\u4E86\uFF0C\u7EB8\u56E2\u7B14\u76F4\u6EDA\u8FDB\u4E86\u7535\u68AF\uFF0C\u5BF9\u9762\u7AD9\u7740\u521A\u8981\u4E0B\u697C\u7684\u4E3B\u88C1\u5224\u3002"
      ]
    })
  },
  {
    id: "shoe_size_swap",
    cond: () => !0,
    build: (x) => ({
      title: "\u65B0\u54C1\u8BD5\u7A7F",
      lines: [
        `${x}\u5174\u51B2\u51B2\u62C6\u5F00\u8D5E\u52A9\u5546\u5BC4\u6765\u7684\u5B9A\u5236\u65B0\u7403\u978B\u3002`,
        "\u4F4E\u5934\u4E00\u770B\uFF0C\u5382\u5BB6\u628A\u4ED6\u7684\u978B\u7801\u548C\u7403\u8863\u80CC\u53F7\u586B\u53CD\u4E86\u3002"
      ]
    })
  },
  {
    id: "light_packing",
    cond: () => !0,
    build: (x) => ({
      title: "\u8F7B\u88C5\u4E0A\u9635",
      lines: [
        `${x}\u63D0\u8BAE\u5BA2\u573A\u8FDC\u5F81\u6BCF\u4EBA\u6700\u591A\u53EA\u5E26\u4E00\u53CC\u6218\u9774\uFF0C\u7ED9\u5927\u5DF4\u817E\u5730\u65B9\u3002`,
        "\u7B2C\u4E8C\u5929\u5668\u6750\u5458\u5728\u8D70\u5ECA\u91CC\u6392\u51FA\u4E86\u5341\u4E8C\u53CC\u8D34\u7740\u4ED6\u540D\u5B57\u7684\u5907\u7528\u978B\u3002"
      ]
    })
  },
  {
    id: "qr_code_table",
    cond: () => !0,
    build: (x, y) => ({
      title: "\u9910\u5385\u6697\u53F7",
      lines: [
        `\u4F11\u606F\u65E5${x}\u5728\u5916\u5403\u996D\uFF0C\u90BB\u684C\u7A81\u7136\u4E3E\u8D77\u624B\u673A\u5BF9\u51C6\u8FD9\u8FB9\uFF0C\u4ED6\u8B66\u89C9\u5730\u7ACB\u523B\u6362\u4E86\u684C\u3002`,
        `${y}\uFF1A\u201C\u88AB\u72D7\u4ED4\u62CD\u5230\u4E86\uFF1F\u201D`,
        `${x}\uFF1A\u201C\u4EBA\u5BB6\u53EA\u662F\u626B\u684C\u89D2\u4E8C\u7EF4\u7801\u70B9\u83DC\u3002\u6211\u6362\u5B8C\u684C\u624D\u53D1\u73B0\uFF0C\u521A\u624D\u70B9\u7684\u83DC\u5168\u7AEF\u7ED9\u4E0A\u4E00\u684C\u4E86\u3002\u201D`
      ]
    })
  },
  {
    id: "old_newspaper",
    cond: () => !0,
    build: (x) => ({
      title: "\u65E7\u62A5\u7EB8\u9884\u8A00",
      lines: [
        `${x}\u5728\u7406\u53D1\u5E97\u7FFB\u5230\u4E94\u5E74\u524D\u7684\u4E00\u4EFD\u4F53\u80B2\u65E7\u62A5\uFF0C\u4E0A\u9762\u6709\u5BF9\u81EA\u5DF1\u7684\u9752\u8BAD\u7403\u63A2\u62A5\u544A\u3002`,
        "\u4F5C\u8005\u65A9\u9489\u622A\u94C1\u5730\u9884\u8A00\uFF1A\u8FD9\u5B69\u5B50\u5C06\u6765\u6700\u9002\u5408\u8F6C\u884C\u5F53\u8FB9\u88C1\u3002"
      ]
    })
  },
  {
    id: "exact_score_predict",
    cond: (L) => L.recentMatches.length >= 1,
    build: (x, y, m) => ({
      title: "\u7CBE\u51C6\u9884\u8A00\u5BB6",
      lines: [
        `${x}\u5728\u961F\u7FA4\u6652\u51FA\u8D5B\u524D\u5C31\u7CBE\u51C6\u731C\u4E2D ${m.gf}\u2013${m.ga} \u6BD4\u5206\u7684\u804A\u5929\u622A\u56FE\u3002`,
        `${y}\uFF1A\u201C\u6562\u4E0D\u6562\u628A\u4E0A\u9762\u90A3\u5341\u51E0\u6761\u6D88\u606F\u4E5F\u622A\u8FDB\u6765\uFF1F\u201D`,
        `${x}\u9ED8\u9ED8\u64A4\u56DE\u4E86\u622A\u56FE\u3002`
      ]
    })
  },
  {
    id: "last_sentence_timer",
    cond: () => !0,
    build: (x, y, m, s2, staff, pName2) => ({
      title: "\u65B0\u961F\u89C4",
      lines: [
        `${x}\u63D0\u8BAE\u4EE5\u540E\u961F\u5185\u5F00\u4F1A\uFF0C\u53EA\u8981\u6709\u4EBA\u8BF4\u201C\u6211\u6700\u540E\u8BB2\u4E00\u53E5\u201D\u5C31\u7ACB\u523B\u5F00\u59CB\u6390\u8868\u3002`,
        `\u4F1A\u8BAE\u5BA4\u91CC\u5341\u516B\u53CC\u773C\u775B\u9F50\u5237\u5237\u8F6C\u5411\u4E86\u52A9\u6559${pName2(s2, staff.assistant)}\u3002`
      ]
    })
  },
  {
    id: "stroke_order_lunch",
    cond: () => !0,
    build: (x) => ({
      title: "\u516C\u5E73\u6253\u996D",
      lines: [
        `${x}\u63D0\u8BAE\u98DF\u5802\u4EE5\u540E\u6309\u59D3\u6C0F\u7B14\u753B\u4ECE\u5C11\u5230\u591A\u6392\u961F\u6253\u996D\u3002`,
        "\u5F53\u5929\u4E0B\u5348\u5C31\u6709\u4E09\u540D\u59D3\u6C0F\u7B14\u753B\u4E8C\u5341\u591A\u5212\u7684\u961F\u53CB\u53BB\u95E8\u536B\u5BA4\u6253\u542C\u6539\u540D\u6D41\u7A0B\u3002"
      ]
    })
  },
  {
    id: "balloon_chandelier",
    cond: () => !0,
    build: (x, y) => ({
      title: "\u7A7A\u4E2D\u5BF9\u6297",
      lines: [
        `\u4F11\u606F\u5BA4\u91CC${x}\u548C${y}\u95F2\u5F97\u53D1\u614C\uFF0C\u6BD4\u8D5B\u7528\u5934\u9876\u4E00\u53EA\u6C14\u7403\u4E0D\u8BB8\u843D\u5730\u3002`,
        "\u4E09\u5206\u949F\u540E\u6C14\u7403\u5361\u8FDB\u4E86\u56DB\u7C73\u9AD8\u7684\u540A\u706F\u91CC\uFF0C\u4E24\u4EBA\u5047\u88C5\u8DEF\u8FC7\u6E9C\u4E86\u51FA\u6765\u3002"
      ]
    })
  },
  {
    id: "wait_for_elevator",
    cond: (L) => L.recentMatches.length >= 2,
    build: (x, y) => ({
      title: "\u6062\u590D\u65E5\u7684\u5014\u5F3A",
      lines: [
        `\u6628\u5929\u8E22\u6EE1\u5168\u573A\uFF0C\u4ECA\u5929${x}\u7AD9\u5728\u4E8C\u697C\u697C\u68AF\u53E3\u4E00\u52A8\u4E0D\u52A8\u3002`,
        `${y}\uFF1A\u201C\u7AD9\u8FD9\u513F\u5E72\u5417\uFF1F\u201D`,
        `${x}\uFF1A\u201C\u7B49\u7535\u68AF\u3002\u6628\u5929\u8DDF\u5BF9\u624B\u540E\u536B\u8F83\u5B8C\u52B2\u4E86\uFF0C\u4ECA\u5929\u7EDD\u4E0D\u8DDF\u53F0\u9636\u8F83\u52B2\u3002\u201D`
      ]
    })
  },
  {
    id: "bench_chair_note",
    cond: () => !0,
    build: (x) => ({
      title: "\u6905\u5B50\u5E95\u4E0B\u7684\u5B57\u6761",
      lines: [
        `\u7403\u573A\u66FF\u8865\u5E2D\u6362\u4E86\u4E00\u6279\u65B0\u5EA7\u6905\uFF0C${x}\u8E72\u4E0B\u6478\u4E86\u6478\u6905\u5B50\u5E95\uFF0C\u53D1\u73B0\u961F\u52A1\u628A\u65E7\u6905\u5B50\u5E95\u4E0B\u7684\u7EB8\u6761\u4E5F\u539F\u5C01\u4E0D\u52A8\u8D34\u4E86\u8FC7\u6765\u3002`,
        "\u4E0A\u9762\u53EA\u6709\u4E94\u4E2A\u5B57\uFF1A\u201C\u70ED\u8EAB\u5148\u7CFB\u978B\u5E26\u3002\u201D"
      ]
    })
  },
  {
    id: "head_coach_lineup_fan",
    cond: () => !0,
    build: (x) => ({
      title: "\u73B0\u573A\u6362\u5E05",
      lines: [
        `${x}\u5728\u7403\u8FF7\u5BC4\u6765\u7684\u8D5B\u5B63\u6700\u4F73\u9635\u578B\u56FE\u4E0A\u627E\u4E86\u4E24\u904D\u81EA\u5DF1\u7684\u540D\u5B57\u90FD\u6CA1\u627E\u5230\u3002`,
        "\u6700\u540E\u5728\u5E95\u4E0B\u4E00\u884C\u201C\u4E3B\u6559\u7EC3\u201D\u7684\u4F4D\u7F6E\u4E0A\u770B\u89C1\u4E86\u81EA\u5DF1\u3002"
      ]
    })
  },
  {
    id: "running_gait_courier",
    cond: () => !0,
    build: (x, y) => ({
      title: "\u8BC6\u4EBA\u7EDD\u6D3B",
      lines: [
        `${x}\u8DDF${y}\u62CD\u80F8\u812F\u5439\u725B\uFF0C\u8BF4\u53EA\u770B\u8DD1\u6B65\u59FF\u52BF\u5C31\u80FD\u8BA4\u51FA\u961F\u91CC\u6BCF\u4E2A\u4EBA\u3002`,
        "\u4ED6\u81EA\u4FE1\u70B9\u51FA\u7684\u7B2C\u4E00\u4F4D\u961F\u53CB\uFF0C\u5176\u5B9E\u662F\u521A\u8DEF\u8FC7\u573A\u8FB9\u7684\u5FEB\u9012\u5458\u3002"
      ]
    })
  },
  {
    id: "three_minute_feast",
    cond: () => !0,
    build: (x, y) => ({
      title: "\u7956\u4F20\u53A8\u827A",
      lines: [
        `${x}\u8DDF${y}\u5938\u4E0B\u6D77\u53E3\uFF0C\u8BF4\u53EA\u8981\u6750\u6599\u9F50\u5168\uFF0C\u4E09\u5206\u949F\u5C31\u80FD\u53D8\u51FA\u4E00\u6574\u684C\u786C\u83DC\u3002`,
        "\u4ED6\u4ECE\u5305\u91CC\u638F\u51FA\u7684\u6838\u5FC3\u6750\u6599\u662F\u4E00\u5F20\u6EE1\u51CF\u5916\u5356\u5238\u3002"
      ]
    })
  },
  {
    id: "perfect_attendance",
    cond: () => !0,
    build: (x, y, m, s2, staff, pName2) => ({
      title: "\u5168\u52E4\u8BB0\u5F55",
      lines: [
        `${x}\u8DDF${y}\u5439\u5618\u81EA\u5DF1\u52A0\u76DF\u4EE5\u6765\u961F\u5185\u4F1A\u8BAE\u4ECE\u672A\u8FDF\u5230\u8FC7\u4E00\u6B21\u3002`,
        `\u52A9\u6559${pName2(s2, staff.assistant)}\u7FFB\u51FA\u624B\u673A\uFF1A\u90A3\u662F\u90A3\u5929\u4ED6\u5728\u505C\u8F66\u573A\u4E00\u8FB9\u9501\u8F66\u4E00\u8FB9\u8FDE\u7EBF\u4E0A\u7EBF\u7684\u5F55\u5C4F\u3002`
      ]
    })
  },
  {
    id: "last_game_midnight",
    cond: () => !0,
    build: (x, y) => ({
      title: "\u6700\u540E\u4E00\u5C40",
      lines: [
        `\u4F11\u606F\u65E5\u665A\u4E0A${x}\u548C${y}\u8054\u673A\u6253\u5408\u4F5C\u6E38\u620F\uFF0C\u5341\u4E00\u70B9\u5C31\u558A\u7740\u201C\u8D62\u5B8C\u8FD9\u628A\u5C31\u7761\u201D\u3002`,
        `\u4E00\u70B9\u534A${x}\u95EE\uFF1A\u201C\u4E0D\u662F\u8BF4\u4ECA\u665A\u6700\u540E\u4E00\u5C40\u5417\uFF1F\u201D\u3000${y}\uFF1A\u201C\u8FC7\u4E86\u5341\u4E8C\u70B9\u5C31\u7B97\u660E\u5929\u4E86\u3002\u201D`
      ]
    })
  },
  {
    id: "foam_bus_wash",
    cond: () => !0,
    build: (x, y) => ({
      title: "\u6D77\u7EF5\u6295\u7BEE",
      lines: [
        `${x}\u548C${y}\u7B49\u53D1\u8F66\u6CA1\u4E8B\u5E72\uFF0C\u62FF\u6D17\u8F66\u6D77\u7EF5\u5F80\u5341\u7C73\u5916\u7684\u6C34\u6876\u91CC\u7EC3\u6295\u7BEE\u3002`,
        "\u5927\u5DF4\u53F8\u673A\u9ED8\u9ED8\u628A\u8F66\u5012\u4E86\u8FC7\u6765\uFF1A\u201C\u4E24\u4F4D\u70ED\u8EAB\u5B8C\u4EC0\u4E48\u65F6\u5019\u6B63\u5F0F\u5F00\u5DE5\uFF1F\u201D"
      ]
    })
  },
  {
    id: "monster_sneeze",
    cond: () => !0,
    build: (x, y) => ({
      title: "\u7761\u524D\u6545\u4E8B",
      lines: [
        `\u5BA2\u573A\u9152\u5E97\u91CC${x}\u6B63\u7ED9\u5BB6\u91CC\u5C0F\u5B69\u5F55\u7761\u524D\u6545\u4E8B\uFF0C\u5BA4\u53CB${y}\u6D17\u5B8C\u6FA1\u51FA\u6765\u6253\u4E86\u4E2A\u60CA\u5929\u52A8\u5730\u7684\u55B7\u568F\u3002`,
        `${y}\uFF1A\u201C\u7CDF\u4E86\uFF0C\u6211\u51FA\u53BB\u4F60\u91CD\u5F55\u5427\u3002\u201D`,
        `${x}\u770B\u4E86\u773C\u624B\u673A\uFF1A\u201C\u522B\u8D70\uFF0C\u5C0F\u5B69\u56DE\u8BED\u97F3\u8BF4\u53EA\u60F3\u542C\u521A\u624D\u602A\u517D\u6253\u55B7\u568F\u90A3\u6BB5\u3002\u201D`
      ]
    })
  },
  {
    id: "paper_cup_gk",
    cond: () => !0,
    build: (x, y, m, s2, staff, pName2) => ({
      title: "\u7EB8\u676F\u95E8\u5C06",
      lines: [
        `\u8BAD\u7EC3\u95F4\u9699${x}\u548C${y}\u62FF\u7740\u4E00\u6B21\u6027\u7EB8\u676F\u63A5\u5F39\u5730\u7F51\u7403\u73A9\u5F97\u6EE1\u5934\u5927\u6C57\u3002`,
        `\u52A9\u6559${pName2(s2, staff.assistant)}\u8DEF\u8FC7\u770B\u5446\u4E86\uFF1A\u201C\u6211\u5199\u8BAD\u7EC3\u65E5\u5FD7\u8BE5\u600E\u4E48\u5F52\u7C7B\u8FD9\u9879\u76EE\uFF1F\u201D`
      ]
    })
  },
  {
    id: "umbrella_pinecones",
    cond: () => !0,
    build: (x, y) => ({
      title: "\u96E8\u5929\u65B0\u9879\u76EE",
      lines: [
        `\u4E0B\u96E8\u5BA4\u5185\u52A0\u7EC3\u524D\uFF0C${x}\u548C${y}\u628A\u4F1E\u5012\u6263\u5728\u8D70\u5ECA\u4E0A\u6BD4\u8D5B\u5F80\u91CC\u4E22\u677E\u679C\u3002`,
        "\u57FA\u5730\u56ED\u4E01\u9762\u65E0\u8868\u60C5\u8D70\u8FC7\u6765\uFF0C\u8FDE\u4F1E\u5E26\u677E\u679C\u4E00\u5757\u7AEF\u8D70\u4E86\u3002"
      ]
    })
  },
  {
    id: "fake_reservation",
    cond: () => !0,
    build: (x, y) => ({
      title: "\u501F\u540D\u8BA2\u5EA7",
      lines: [
        `\u4F11\u606F\u65E5${x}\u6015\u88AB\u8BA4\u51FA\uFF0C\u501F${y}\u7684\u540D\u5B57\u8BA2\u4E86\u5BB6\u9910\u5385\uFF0C\u7ED3\u679C\u5E97\u5BB6\u628A\u5408\u5F71\u53D1\u540C\u57CE\u914D\u6587\u201C\u5076\u9047${y}\u7EA6\u4F1A\u201D\u3002`,
        `${y}\u7ACB\u523B\u5728\u81EA\u5B85\u6652\u51FA\u4E00\u7897\u52A0\u4FE9\u86CB\u7684\u6CE1\u9762\uFF1A\u201C\u4ECA\u665A\u7684\u53E6\u4E00\u534A\u5728\u6B64\uFF0C\u5927\u5BB6\u522B\u8BA4\u9519\u3002\u201D`
      ]
    })
  },
  {
    id: "memory_friendly",
    cond: () => !0,
    build: (x, y) => ({
      title: "\u8D85\u5F3A\u8BB0\u5FC6",
      lines: [
        `${x}\u62CD\u80F8\u812F\u8BF4\u81EA\u5DF1\u8BB0\u5F97\u804C\u4E1A\u751F\u6DAF\u8E22\u8FC7\u7684\u6BCF\u4E00\u573A\u6BD4\u8D5B\u6BD4\u5206\u3002`,
        `${y}\u521A\u95EE\u5230\u7B2C\u4E8C\u573A\uFF0C${x}\u7ACB\u523B\u8865\u4E86\u6761\u89C4\u77E9\uFF1A\u201C\u70ED\u8EAB\u8D5B\u548C\u8F93\u4E09\u4E2A\u4EE5\u4E0A\u7684\u5355\u5217\u4E0D\u7B97\u3002\u201D`
      ]
    })
  },
  {
    id: "foreign_toothpicks",
    cond: () => !0,
    build: (x, y) => ({
      title: "\u5916\u8BED\u5929\u8D4B",
      lines: [
        `${x}\u8DDF${y}\u70AB\u8000\u81EA\u5DF1\u53BB\u5916\u5730\u7279\u8272\u9986\u5B50\u70B9\u83DC\u4ECE\u4E0D\u7528\u7FFB\u8BD1\u8F6F\u4EF6\u3002`,
        `${y}\u63ED\u4E86\u8001\u5E95\uFF1A\u201C\u4E0A\u56DE\u4F60\u6307\u7740\u83DC\u5355\u6700\u4E0B\u9762\u90A3\u884C\u70B9\u5355\uFF0C\u670D\u52A1\u5458\u7AEF\u4E0A\u6765\u4E09\u76D2\u7259\u7B7E\u3002\u201D`
      ]
    })
  },
  {
    id: "weight_mystery",
    cond: () => !0,
    build: (x, y, m, s2, staff, pName2) => ({
      title: "\u4F53\u91CD\u4E4B\u8C1C",
      lines: [
        `\u6668\u68C0\u79F0\u91CD\uFF0C${x}\u6BD4\u4E0A\u5468\u91CD\u4E86\u6574\u6574\u4E24\u516C\u65A4\uFF0C\u961F\u533B${pName2(s2, staff.doctor)}\u521A\u8981\u76B1\u7709\u3002`,
        `\u65C1\u8FB9\u7684${y}\u9ED8\u9ED8\u628A\u8E29\u5728\u79E4\u540E\u89D2\u7684\u90A3\u53EA\u811A\u6536\u4E86\u56DE\u53BB\u3002`
      ]
    })
  },
  {
    id: "sign_wrong_place",
    cond: () => !0,
    build: (x, y) => ({
      title: "\u7B7E\u9519\u5730\u65B9",
      lines: [
        `\u7403\u8FF7\u89C1\u9762\u4F1A${x}\u4E00\u53E3\u6C14\u7B7E\u4E86\u4E94\u5341\u5F20\u5361\u7247\uFF0C\u624B\u90FD\u9178\u4E86\u3002`,
        `${y}\u9012\u8FC7\u6700\u540E\u4E00\u53E0\u5FEB\u9012\u5355\uFF1A\u201C\u8F9B\u82E6\u4E86\uFF0C\u987A\u624B\u628A\u6211\u7684\u5305\u88F9\u4E5F\u5168\u7B7E\u6536\u4E86\u3002\u201D`
      ]
    })
  },
  {
    id: "train_ticket_kid",
    cond: () => !0,
    build: (x, y) => ({
      title: "\u4E00\u5F20\u624B\u7ED8\u5730\u56FE",
      lines: [
        `\u4F11\u606F\u65E5${x}\u5728\u9AD8\u94C1\u7AD9\u8D76\u8F66\u88AB\u4E00\u5BB6\u5C0F\u7403\u8FF7\u8BA4\u51FA\uFF0C\u5C0F\u5B69\u9012\u6765\u4E00\u5F20\u6298\u597D\u7684\u7EB8\u3002`,
        `${y}\uFF1A\u201C\u53C8\u6C42\u7B7E\u540D\uFF1F\u201D`,
        `${x}\u5C55\u5F00\u7B11\u4E86\uFF1A\u201C\u4E0D\u662F\uFF0C\u4ED6\u628A\u68C0\u7968\u53E3\u548C\u6362\u4E58\u8FD1\u9053\u753B\u7ED9\u6211\u4E86\uFF0C\u6015\u6211\u8BEF\u8F66\u3002\u201D`
      ]
    })
  },
  {
    id: "cone_tower",
    cond: () => !0,
    build: (x, y) => ({
      title: "\u53E0\u6807\u5FD7\u789F\u5927\u8D5B",
      lines: [
        `\u8BAD\u7EC3\u540E${x}\u548C${y}\u6BD4\u8C01\u80FD\u628A\u6807\u5FD7\u789F\u53E0\u6700\u9AD8\uFF0C\u8D62\u5BB6\u6311\u66F4\u8863\u5BA4\u6700\u5BBD\u90A3\u4E2A\u67DC\u5B50\u3002`,
        `${x}\u8D62\u4E86\u4E4B\u540E\u5174\u51B2\u51B2\u6253\u5F00\u67DC\u95E8\uFF0C\u53D1\u73B0\u91CC\u9762\u6A2A\u7740\u4E00\u6839\u4E0D\u80FD\u62C6\u7684\u627F\u91CD\u67F1\u3002`
      ]
    })
  },
  {
    id: "folding_table",
    cond: () => !0,
    build: (x, y) => ({
      title: "\u884C\u674E\u7BB1\u9910\u684C",
      lines: [
        `${x}\u521A\u642C\u65B0\u5BB6\u8FD8\u6CA1\u4E70\u9910\u684C\uFF0C\u628A\u5916\u5356\u6446\u5728\u4E24\u4E2A\u884C\u674E\u7BB1\u4E0A\u8BF7${y}\u5403\u996D\u3002`,
        `${y}\uFF1A\u201C\u623F\u4E1C\u662F\u4E0D\u662F\u770B\u4F60\u5408\u540C\u8FD8\u5269\u51E0\u5E74\u624D\u51B3\u5B9A\u9001\u51E0\u628A\u6905\u5B50\uFF1F\u201D\u8BF4\u5B8C\u8F6C\u8EAB\u56DE\u5BBF\u820D\u625B\u4E86\u5F20\u6298\u53E0\u684C\u8FC7\u6765\u3002`
      ]
    })
  },
  {
    id: "accent_test",
    cond: () => !0,
    build: (x, y) => ({
      title: "\u53E3\u97F3\u9274\u5B9A",
      lines: [
        `${x}\u5439\u5618\u81EA\u5DF1\u542C\u4E09\u53E5\u8BDD\u5C31\u80FD\u8FA8\u51FA\u5BF9\u65B9\u8001\u5BB6\u5728\u54EA\u513F\u3002`,
        `${y}\u7528\u5BB6\u4E61\u8BDD\u5FF5\u4E86\u6BB5\u6218\u672F\u7EAA\u5F8B\uFF0C${x}\u81EA\u4FE1\u731C\u4E86\u4E09\u4E2A\u7701\uFF0C\u7ED3\u679C\u5168\u662F\u961F\u53CB\u7F16\u7684\u6697\u53F7\u3002`
      ]
    })
  },
  {
    id: "toy_car_security",
    cond: () => !0,
    build: (x, y) => ({
      title: "\u5012\u5E93\u8BAD\u7EC3",
      lines: [
        `${x}\u548C${y}\u5728\u57FA\u5730\u7A7A\u5730\u7528\u7EB8\u7BB1\u642D\u4E86\u4E2A\u8F66\u5E93\uFF0C\u8DB4\u5728\u5730\u4E0A\u7ED9\u9065\u63A7\u8F66\u7EC3\u4FA7\u65B9\u505C\u8F66\u3002`,
        "\u4FDD\u5B89\u8D70\u8FC7\u6765\u62FF\u672C\u5B50\u8BA4\u771F\u8BB0\u4E86\u4E00\u7B14\uFF1A\u201C\u8FDB\u51FA\u57FA\u5730\u7684\u8F66\u8F86\u90FD\u5F97\u767B\u8BB0\u3002\u201D"
      ]
    })
  },
  {
    id: "group_ticket_trap",
    cond: () => !0,
    build: (x, y) => ({
      title: "\u5E2E\u62FF\u51E0\u5F20\u7968",
      lines: [
        `${x}\u8BA9${y}\u987A\u624B\u5E2E\u4ED6\u5206\u4E00\u4E0B\u201C\u51E0\u5F20\u7403\u8FF7\u4EB2\u53CB\u7968\u201D\u3002`,
        `${y}\u62CE\u7740\u4E00\u9EBB\u888B\u6309\u59D3\u6C0F\u5B57\u6BCD\u6392\u5E8F\u7684\u4E24\u767E\u5F20\u7968\uFF0C\u5F53\u573A\u6253\u7535\u8BDD\u628A${x}\u8585\u56DE\u529E\u516C\u5BA4\u4E00\u8D77\u5E72\u6D3B\u3002`
      ]
    })
  },
  {
    id: "elementary_squad",
    cond: () => !0,
    build: (x, y) => ({
      title: "\u5341\u5206\u949F\u966A\u7EC3",
      lines: [
        `${x}\u8BF7${y}\u4E0B\u697C\u5E2E\u4EB2\u621A\u5C0F\u5B69\u5F53\u5341\u5206\u949F\u966A\u7EC3\u3002`,
        `${y}\u5230\u4E86\u793E\u533A\u7403\u573A\u624D\u53D1\u73B0\uFF0C\u8349\u76AE\u4E0A\u6574\u6574\u9F50\u9F50\u7AD9\u7740\u4E00\u652F\u5341\u4E00\u4EBA\u5236\u5C0F\u5B66\u4EE3\u8868\u961F\u3002`
      ]
    })
  }
];
function trySpecialLifeEvent(L, s2, day, staff, R, helpers) {
  let { ids, pName: pName2, playerTraits: playerTraits2, rel5: rel55, shiftRel: shiftRel2, addLedger: addLedger2, recordEvent, chooseFn } = helpers, memCount = L.usedTopicsYear.memCount || 0;
  if (memCount >= 2 || day < 14 || day > 106 || R() > 0.3) return null;
  let pool = [
    "brawl_food",
    "brawl_photo",
    "bus_playlist",
    "noodle_eggs",
    "barber_bet",
    "fan_birthday",
    "rain_umbrella",
    "pet_referee",
    "rival_shirt",
    "mystery_scout",
    "penalty_duel",
    "lucky_boots",
    "fire_alarm",
    "banner_typo",
    "charity_gk",
    "jersey_swap"
  ].filter((k) => !L.usedSpecials.slice(-14).includes(k));
  if (!pool.length) return null;
  let kind = pool[Math.floor(R() * pool.length)], astName = pName2(s2, staff.assistant), docName = pName2(s2, staff.doctor), boardName = pName2(s2, staff.board), fanName = pName2(s2, staff.fan), sortedTough = [...ids].sort((u, v) => playerTraits2(s2, v).tough - playerTraits2(s2, u).tough), outfield = ids.filter((id2) => group2(s2.world.people[id2]) !== 0), pickOut = () => outfield[Math.floor(R() * outfield.length)] || ids[0], markUsed = () => {
    L.usedTopicsYear.memCount = memCount + 1, L.usedSpecials.push(kind), L.usedSpecials.length > 20 && L.usedSpecials.shift();
  };
  if (kind === "brawl_food" || kind === "brawl_photo" || kind === "bus_playlist") {
    let a2 = sortedTough[0], b2 = ids.find((id2) => id2 !== a2 && rel55(s2, a2, id2) <= 0) || sortedTough[1];
    if (!a2 || !b2) return null;
    markUsed();
    let x2 = pName2(s2, a2), y2 = pName2(s2, b2), cfg = kind === "brawl_food" ? {
      title: "\u534A\u76D2\u9E21\u80F8\u8089\u5F15\u53D1\u7684\u6DF7\u6218",
      lines: [
        `\u66F4\u8863\u5BA4\u7A81\u7136\u4F20\u6765\u6454\u8863\u67DC\u7684\u5DE8\u54CD\u3002\u52A9\u6559${astName}\u51B2\u8FDB\u53BB\u624D\u628A${x2}\u548C${y2}\u62C9\u5F00\u3002`,
        `${x2}\uFF1A\u201C\u6211\u7279\u610F\u8BA9\u98DF\u5802\u7559\u7684\u8D5B\u524D\u52A0\u9910\uFF0C\u5199\u7740\u5927\u540D\u5462\uFF01\u8F6C\u8EAB\u7CFB\u4E2A\u978B\u5E26\uFF0C\u4ED6\u628A\u9E21\u80F8\u8089\u5168\u5403\u5149\u4E86\uFF0C\u8FD8\u7ED9\u6211\u7559\u4E86\u4E24\u6839\u897F\u5170\u82B1\uFF01\u201D`,
        `${y2}\uFF1A\u201C\u6211\u770B\u684C\u4E0A\u6CA1\u52A8\u4EE5\u4E3A\u6CA1\u4EBA\u8981\uFF0C\u518D\u8BF4\u521A\u624D\u8BAD\u7EC3\u4F60\u628A\u6211\u94F2\u98DE\u4E24\u6B21\u8FD8\u6CA1\u9053\u6B49\u5462\uFF01\u201D`
      ]
    } : kind === "brawl_photo" ? {
      title: "\u662F\u8C01\u628A\u7761\u59FF\u53D1\u8FDB\u4E86\u7403\u8FF7\u7FA4",
      lines: [
        `\u5BA2\u573A\u5927\u5DF4\u4E0A\uFF0C${y2}\u62CD\u4E86\u5F20${x2}\u5F20\u5634\u6253\u76F9\u7684\u4E11\u7167\uFF0C\u672C\u60F3\u53D1\u961F\u7FA4\uFF0C\u624B\u4E00\u6ED1\u53D1\u8FDB\u4E86\u4E09\u5343\u4EBA\u7684\u7403\u8FF7\u5927\u7FA4\uFF0C\u4E24\u5206\u949F\u5C31\u88AB\u505A\u6210\u4E86\u8868\u60C5\u5305\u3002`,
        `${x2}\u6C14\u5F97\u5DEE\u70B9\u628A\u624B\u673A\u6254\u51FA\u7A97\u5916\uFF1A\u201C\u6211\u73B0\u5728\u8FDE\u6211\u5988\u90FD\u5728\u7528\u6211\u8FD9\u5F20\u56FE\u56DE\u5FAE\u4FE1\uFF01\u201D`,
        `${y2}\u7F29\u5728\u540E\u6392\uFF1A\u201C\u6211\u64A4\u665A\u4E86\u5341\u79D2\uFF0C\u5927\u4E0D\u4E86\u6211\u660E\u5929\u8BF7\u5168\u961F\u559D\u5496\u5561\u2026\u2026\u201D`
      ]
    } : {
      title: "\u56DE\u7A0B\u5927\u5DF4\u7684\u97F3\u54CD\u653F\u53D8",
      lines: [
        `\u5BA2\u573A\u8E22\u5B8C\u56DE\u57FA\u5730\uFF0C\u5927\u5DF4\u91CC\u672C\u6765\u5B89\u9759\u5F97\u6CA1\u4EBA\u8BF4\u8BDD\uFF0C${y2}\u7A81\u7136\u8FDE\u4E0A\u84DD\u7259\u628A\u82E6\u60C5\u8001\u6B4C\u5F00\u5230\u6700\u5927\u58F0\uFF0C${x2}\u5F53\u573A\u51B2\u8FC7\u53BB\u62D4\u4E86\u7EBF\uFF0C\u4E24\u4EBA\u5DEE\u70B9\u5728\u8FC7\u9053\u626D\u6253\u8D77\u6765\u3002`,
        `${x2}\uFF1A\u201C\u7D2F\u5F97\u8981\u547D\u8C01\u60F3\u542C\u4ED6\u5FAA\u73AF\u64AD\u653E\u300A\u5206\u624B\u5FEB\u4E50\u300B\uFF1F\u6211\u521A\u7761\u7740\u5C31\u5413\u9192\u4E86\uFF01\u201D`,
        `${y2}\uFF1A\u201C\u5168\u8F66\u6B7B\u6C14\u6C89\u6C89\u7684\uFF0C\u6211\u5C31\u60F3\u6D3B\u8DC3\u4E0B\u6C14\u6C1B\uFF0C\u81F3\u4E8E\u628A\u624B\u673A\u6454\u6211\u5EA7\u4F4D\u4E0A\u5417\uFF1F\u201D`
      ]
    };
    return recordEvent(L, s2, {
      day,
      kind: "life",
      arc: kind,
      title: cfg.title,
      a: a2,
      b: b2,
      actors: [a2, b2, staff.assistant, staff.coach],
      lines: cfg.lines,
      choices: [
        { code: "fine_both", text: "\u5404\u6253\u4E94\u5341\u5927\u677F\uFF1A\u6309\u961F\u89C4\u7F5A\u6B3E\u8BF7\u5168\u961F\u5403\u987F\u996D\uFF0C\u4E0B\u8F6E\u8BAD\u7EC3\u5206\u7EC4\u5FC5\u987B\u540C\u961F" },
        { code: "side_victim", text: `\u529B\u633A${x2}\uFF0C\u7F5A${y2}\u516C\u5F00\u9053\u6B49\u5E76\u627F\u62C5\u5584\u540E` },
        { code: "pitch_settle", text: "\u7B11\u800C\u4E0D\u7F5A\uFF1A\u660E\u5929\u8BAD\u7EC3\u52A0\u4E00\u573A 1 \u5BF9 1 \u62A2\u5708\uFF0C\u8D62\u7684\u8BF4\u8BDD\u3001\u8F93\u7684\u8BF7\u5168\u961F\u559D\u996E\u6599" }
      ],
      resolve: (e, code) => code === "fine_both" ? (shiftRel2(L, s2, e, a2, b2, -1), "\u4E24\u4EBA\u9ED1\u7740\u8138\u5404\u638F\u4E86\u94B1\uFF0C\u4F46\u665A\u4E0A\u805A\u9910\u65F6\u4E0D\u77E5\u8C01\u8BB2\u4E86\u4E2A\u51B7\u7B11\u8BDD\uFF0C\u6C14\u6C1B\u603B\u7B97\u677E\u4E86\u4E9B\u3002") : code === "side_victim" ? (shiftRel2(L, s2, e, a2, staff.coach, 1), shiftRel2(L, s2, e, a2, b2, -1), addLedger2(L, b2, { year: s2.season, day, tag: "brawl_partner", who: a2, detail: `\u56E0\u66F4\u8863\u5BA4\u51B2\u7A81\u88AB\u7F5A\u9053\u6B49\uFF0C\u4E0E${x2}\u7ED3\u4E0B\u6881\u5B50`, eventId: e.id }), `${y2}\u786C\u7740\u5934\u76AE\u9053\u4E86\u6B49\uFF0C\u4F46\u4E4B\u540E\u6574\u6574\u4E00\u5468\u5728\u66F4\u8863\u5BA4\u90FD\u7ED5\u7740${x2}\u8D70\u3002`) : (shiftRel2(L, s2, e, a2, b2, 1), `\u7B2C\u4E8C\u5929\u62A2\u5708\u56F4\u4E86\u5168\u961F\u770B\u70ED\u95F9\uFF0C\u4E24\u4EBA\u8E22\u5B8C\u7B11\u6210\u4E00\u56E2\uFF0C${y2}\u613F\u8D4C\u670D\u8F93\u4E70\u4E86\u4E00\u5927\u7BB1\u51B0\u7F8E\u5F0F\uFF0C\u8FD9\u573A\u8352\u8BDE\u67B6\u53CD\u5012\u628A\u4E24\u4EBA\u6253\u719F\u4E86\u3002`)
    }, chooseFn);
  }
  if (kind === "noodle_eggs") {
    let gk = ids.find((id2) => group2(s2.world.people[id2]) === 0 && (L.stats[id2]?.played || 0) >= 1);
    if (!gk) return null;
    markUsed();
    let x2 = pName2(s2, gk);
    return recordEvent(L, s2, {
      day,
      kind: "life",
      arc: "noodle_eggs",
      title: "\u96F6\u5C01\u5C31\u5168\u8857\u52A0\u86CB",
      a: gk,
      b: staff.fan,
      actors: [gk, staff.fan, staff.coach],
      lines: [
        `\u57FA\u5730\u5BF9\u9762\u9762\u9986\u8D34\u4E86\u5F20\u5927\u7EA2\u7EB8\uFF1A\u201C\u4E0B\u573A\u53EA\u8981\u95E8\u5C06${x2}\u96F6\u5C01\uFF0C\u5168\u8857\u7403\u8FF7\u5403\u9762\u514D\u8D39\u52A0\u5364\u86CB\uFF01\u201D`,
        `\u7403\u8FF7\u4EE3\u8868${fanName}\u4E50\u5F97\u4E0D\u884C\uFF1A\u201C\u8001\u677F\u95EE\u6559\u7EC3\u6562\u4E0D\u6562\u63A5\u832C\u2014\u2014\u8981\u662F\u771F\u96F6\u5C01\u4E86\uFF0C\u60A8\u53BB\u4E0D\u53BB\u5E2E\u4ED6\u7AEF\u7B2C\u4E00\u7897\uFF1F\u201D`,
        `${x2}\u6478\u7740\u624B\u5957\u5600\u5495\uFF1A\u201C\u538B\u529B\u4E00\u4E0B\u5B50\u6BD4\u8E22\u51B3\u8D5B\u8FD8\u5927\uFF0C\u4E07\u4E00\u4E22\u4E00\u7403\uFF0C\u5168\u8857\u65E9\u996D\u90FD\u5F97\u9A82\u6211\u3002\u201D`
      ],
      choices: [
        { code: "accept_fun", text: "\u63A5\u4E0B\u8FD9\u832C\uFF1A\u201C\u771F\u96F6\u5C01\uFF0C\u6211\u81EA\u638F\u8170\u5305\u518D\u7ED9\u5168\u8857\u591A\u52A0\u4E00\u4E2A\u86CB\uFF01\u201D" },
        { code: "shield_gk", text: "\u5E2E\u95E8\u5C06\u51CF\u538B\uFF1A\u201C\u8D5B\u524D\u522B\u7ED9\u7403\u5458\u6302\u989D\u5916\u5305\u88B1\uFF0C\u96F6\u5C01\u5956\u91D1\u4FF1\u4E50\u90E8\u81EA\u5DF1\u53D1\u201D" }
      ],
      resolve: (e, code) => (L.pendingBets.push({ eventId: e.id, kind: "noodle_eggs", a: gk }), code === "accept_fun" ? `\u9762\u9986\u8001\u677F\u5F53\u573A\u5728\u7EA2\u7EB8\u5E95\u4E0B\u8865\u4E86\u4E00\u884C\u201C\u6559\u7EC3\u52A0\u7801\u53CC\u9EC4\u86CB\u201D\uFF0C${x2}\u7B11\u9A82\uFF1A\u201C\u8FD9\u4E0B\u540E\u536B\u8C01\u6F0F\u4EBA\u6211\u8DDF\u8C01\u6025\u3002\u201D` : `${x2}\u677E\u4E86\u53E3\u6C14\uFF1A\u201C\u8FD8\u662F\u6559\u7EC3\u61C2\u6211\uFF0C\u8BA9\u6211\u5B89\u5B89\u9759\u9759\u6251\u7403\u6BD4\u5565\u90FD\u5F3A\u3002\u201D`)
    }, chooseFn);
  }
  if (kind === "barber_bet") {
    let fwd = ids.find((id2) => group2(s2.world.people[id2]) === 3 && (L.stats[id2]?.played || 0) >= 1);
    if (!fwd) return null;
    markUsed();
    let x2 = pName2(s2, fwd);
    return recordEvent(L, s2, {
      day,
      kind: "life",
      arc: "barber_bet",
      title: "\u7406\u53D1\u5E97\u7684\u72C2\u8A00",
      a: fwd,
      b: staff.assistant,
      actors: [fwd, staff.assistant, staff.coach],
      lines: [
        `${x2}\u53BB\u7406\u53D1\uFF0C\u7406\u53D1\u5E08\u6B63\u597D\u662F\u6B7B\u654C\u7403\u8FF7\uFF0C\u4E24\u4EBA\u6760\u4E0A\u4E86\uFF1A\u4E0B\u573A\u53EA\u8981${x2}\u8FDB\u7403\uFF0C\u5168\u961F\u7406\u53D1\u514D\u5355\uFF1B\u8FDB\u4E0D\u4E86\uFF0C${x2}\u5F97\u5243\u4E2A\u590D\u53E4\u9505\u76D6\u5934\u3002`,
        `${x2}\u5174\u51B2\u51B2\u8DD1\u6765\u95EE\u4F60\uFF1A\u201C\u6559\u7EC3\uFF0C\u60A8\u653E\u5FC3\uFF0C\u6211\u7EDD\u4E0D\u662F\u501F\u8FD9\u4E8B\u903C\u60A8\u8BA9\u6211\u9996\u53D1\u2014\u2014\u53EF\u60A8\u89C9\u5F97\u6211\u914D\u5F97\u4E0A\u90A3\u5F20\u514D\u5355\u5238\u5417\uFF1F\u201D`
      ],
      choices: [
        { code: "join_bet", text: "\u987A\u6C34\u63A8\u821F\uFF1A\u201C\u4F60\u771F\u8FDB\u4E86\uFF0C\u6211\u966A\u4F60\u4E00\u5757\u53BB\u526A\u540C\u6B3E\uFF01\u201D" },
        { code: "stay_cool", text: "\u6CFC\u70B9\u51B7\u6C34\uFF1A\u201C\u514D\u5355\u5238\u5F52\u4F60\uFF0C\u4F46\u9996\u53D1\u8FD8\u662F\u6309\u8BAD\u7EC3\u72B6\u6001\u5B9A\uFF0C\u522B\u5206\u5FC3\u201D" }
      ],
      resolve: (e, code) => (L.pendingBets.push({ eventId: e.id, kind: "barber_bet", a: fwd }), code === "join_bet" ? `\u66F4\u8863\u5BA4\u77AC\u95F4\u6CB8\u817E\uFF0C\u961F\u53CB\u4EEC\u7EB7\u7EB7\u628A\u81EA\u5DF1\u7684\u5934\u53D1\u4EAE\u51FA\u6765\u8BA9${x2}\u4E00\u5B9A\u4E89\u6C14\u3002` : `${x2}\u5410\u5410\u820C\u5934\uFF1A\u201C\u660E\u767D\uFF0C\u6211\u5148\u628A\u5C04\u95E8\u7EC3\u51C6\uFF0C\u4FDD\u4F4F\u5934\u53D1\u8981\u7D27\u3002\u201D`)
    }, chooseFn);
  }
  if (kind === "fan_birthday" || kind === "rain_umbrella") {
    let hero = ids.find((id2) => (L.stats[id2]?.goals || 0) >= 1) || pickOut(), mate = ids.find((id2) => id2 !== hero && rel55(s2, hero, id2) >= 0) || ids.find((id2) => id2 !== hero);
    markUsed();
    let x2 = pName2(s2, hero), y2 = pName2(s2, mate);
    return kind === "fan_birthday" ? recordEvent(L, s2, {
      day,
      kind: "life",
      arc: "fan_birthday",
      title: "\u516B\u5C81\u5C0F\u7403\u8FF7\u7684\u751F\u65E5\u8BF7\u67EC",
      a: hero,
      b: mate,
      actors: [hero, mate, staff.fan, staff.coach],
      lines: [
        `\u7403\u8FF7\u4EE3\u8868${fanName}\u8F6C\u6765\u4E00\u5C01\u8721\u7B14\u753B\u7684\u8BF7\u67EC\uFF1A\u4E00\u4E2A\u516B\u5C81\u5C0F\u5B69\u521A\u505A\u5B8C\u5C0F\u624B\u672F\uFF0C\u751F\u65E5\u613F\u671B\u662F\u8BF7${x2}\u5468\u672B\u4F11\u606F\u65E5\u53BB\u5403\u5757\u86CB\u7CD5\u3002`,
        `${x2}\uFF1A\u201C\u6211\u672C\u6765\u6253\u7B97\u4F11\u606F\u65E5\u7A9D\u5BB6\u91CC\u6253\u6E38\u620F\uFF0C\u4F46\u8FD9\u753B\u4E0A\u8FDE\u6211\u7684\u7403\u8863\u53F7\u90FD\u753B\u6B6A\u4E86\uFF0C\u4E0D\u53BB\u5FC3\u91CC\u771F\u8FC7\u610F\u4E0D\u53BB\u3002\u201D`,
        `${y2}\u63A2\u5934\u770B\u4E86\u4E00\u773C\uFF1A\u201C\u8981\u4E0D\u6211\u5F00\u8F66\u634E\u4F60\u53BB\uFF1F\u987A\u4FBF\u7ED9\u4ED6\u5E26\u4E2A\u5168\u961F\u7B7E\u540D\u7684\u7403\u3002\u201D`
      ],
      choices: [
        { code: "send_both", text: "\u6279\u51C6\u4E24\u4EBA\u4F11\u606F\u65E5\u8F7B\u88C5\u8D74\u7EA6\uFF0C\u4FF1\u4E50\u90E8\u6084\u6084\u628A\u7B7E\u540D\u7403\u8863\u51C6\u5907\u597D" },
        { code: "video_call", text: "\u8D5B\u7A0B\u592A\u5BC6\uFF0C\u6539\u4E3A\u5168\u961F\u8BAD\u7EC3\u540E\u4E00\u8D77\u5F55\u4E00\u6BB5\u751F\u65E5\u89C6\u9891\u5BC4\u8FC7\u53BB" }
      ],
      resolve: (e, code) => code === "send_both" ? (shiftRel2(L, s2, e, hero, mate, 1), shiftRel2(L, s2, e, hero, staff.fan, 1), "\u5468\u672B\u90A3\u5929\u5C0F\u5B69\u770B\u89C1\u4E24\u4EBA\u5728\u95E8\u5916\u62CE\u7740\u86CB\u7CD5\uFF0C\u6FC0\u52A8\u5F97\u628A\u521A\u80CC\u597D\u7684\u53F0\u8BCD\u5168\u5FD8\u4E86\uFF0C\u53EA\u618B\u51FA\u4E00\u53E5\u201C\u4F60\u4EEC\u6BD4\u7535\u89C6\u91CC\u9AD8\u591A\u4E86\u201D\u3002") : (shiftRel2(L, s2, e, hero, staff.coach, 1), "\u5168\u961F\u56F4\u7740\u955C\u5934\u5531\u8DD1\u8C03\u4E86\u4E09\u56DE\uFF0C\u5C0F\u5B69\u5988\u5988\u56DE\u4FE1\u8BF4\u5B69\u5B50\u628A\u89C6\u9891\u53CD\u590D\u770B\u4E86\u4E8C\u5341\u904D\u3002")
    }, chooseFn) : recordEvent(L, s2, {
      day,
      kind: "life",
      arc: "rain_umbrella",
      title: "\u501F\u4E00\u628A\u9EC4\u96E8\u4F1E",
      a: hero,
      b: staff.fan,
      actors: [hero, staff.fan, staff.coach],
      lines: [
        `\u66B4\u96E8\u5929\u8BAD\u7EC3\u7ED3\u675F\uFF0C\u4E00\u4E2A\u7AD9\u5728\u57FA\u5730\u5916\u7684\u5C0F\u7403\u8FF7\u628A\u81EA\u5DF1\u7684\u5C0F\u9EC4\u4F1E\u585E\u7ED9\u4E86\u6CA1\u5E26\u4F1E\u7684${x2}\uFF1A\u201C\u53D4\u53D4\uFF0C\u4E0B\u573A\u8D62\u4E86\u518D\u8FD8\u6211\uFF01\u201D`,
        `${x2}\u4E3E\u7740\u521A\u591F\u906E\u4F4F\u5934\u9876\u7684\u5C0F\u9EC4\u4F1E\u7B11\u4E2A\u4E0D\u505C\uFF1A\u201C\u6559\u7EC3\uFF0C\u8FD9\u628A\u4F1E\u6211\u53EF\u4E0D\u80FD\u5F04\u4E22\uFF0C\u4E0B\u573A\u600E\u4E48\u7740\u4E5F\u5F97\u8D62\u4E0B\u6765\u5427\uFF1F\u201D`
      ],
      choices: [
        { code: "sign_umbrella", text: "\u8BA9\u5168\u961F\u5728\u4F1E\u5185\u4FA7\u7B7E\u6EE1\u540D\u5B57\uFF0C\u8D62\u4E86\u4EB2\u624B\u628A\u7B7E\u540D\u4F1E\u8FD8\u7ED9\u5B69\u5B50" },
        { code: "gift_shirt", text: "\u8BA9\u7403\u8FF7\u4EE3\u8868\u987A\u4FBF\u5907\u4E00\u4EF6\u513F\u7AE5\u53F7\u7403\u8863\uFF0C\u4E0D\u8BBA\u8F93\u8D62\u90FD\u8C22\u4EBA\u5BB6\u4E00\u628A\u4F1E" }
      ],
      resolve: (e) => (L.pendingBets.push({ eventId: e.id, kind: "rain_umbrella", a: hero }), "\u5927\u5BB6\u628A\u90A3\u628A\u4EAE\u9EC4\u8272\u5C0F\u4F1E\u7ACB\u5728\u66F4\u8863\u5BA4\u6B63\u4E2D\uFF0C\u5168\u961F\u770B\u7740\u5B83\u7B11\u4E86\u534A\u5929\u3002")
    }, chooseFn);
  }
  let a = pickOut(), b = ids.find((id2) => id2 !== a) || ids[0], x = pName2(s2, a), y = pName2(s2, b);
  if (markUsed(), kind === "pet_referee")
    return recordEvent(L, s2, {
      day,
      kind: "life",
      arc: "pet_referee",
      title: "\u793E\u533A\u5BA0\u7269\u8FD0\u52A8\u4F1A\u4E3B\u88C1",
      a,
      b,
      actors: [a, b, staff.coach],
      lines: [
        `\u4F11\u606F\u65E5${x}\u65E9\u7B54\u5E94\u7ED9\u793E\u533A\u5BA0\u7269\u8FD0\u52A8\u4F1A\u5F53\u88C1\u5224\uFF0C\u504F\u504F\u649E\u4E0A\u7403\u961F\u8865\u62CD\u534A\u5C0F\u65F6\u7684\u5BA3\u4F20\u5B9A\u5986\u7167\u3002`,
        `${x}\uFF1A\u201C\u90BB\u5C45\u4E3A\u4E86\u81EA\u5BB6\u67EF\u57FA\u80FD\u4E0D\u80FD\u62A2\u8DD1\uFF0C\u6628\u665A\u8FD8\u6765\u95EE\u6211\u89C4\u5219\u5462\u3002\u6211\u8981\u662F\u653E\u9E3D\u5B50\uFF0C\u56DE\u5BB6\u7535\u68AF\u90FD\u4E0D\u6562\u5750\u3002\u201D`,
        `${y}\u4E50\u5475\u5475\u4E3E\u624B\uFF1A\u201C\u8981\u4E0D\u6211\u66FF\u4ED6\u53BB\u5439\u72D7\u8D5B\uFF1F\u6211\u5BF9\u8D8A\u4F4D\u5224\u7F5A\u5F88\u6709\u5FC3\u5F97\u3002\u201D`
      ],
      choices: [
        { code: "adjust_shoot", text: `\u628A\u5B9A\u5986\u7167\u63D0\u524D\u534A\u5C0F\u65F6\u62CD\u5B8C\uFF0C\u8BA9${x}\u4E24\u5934\u90FD\u4E0D\u803D\u8BEF` },
        { code: "send_sub", text: `\u8BA9${y}\u66FF\u4ED6\u53BB\u5F53\u5BA0\u7269\u88C1\u5224\uFF0C${x}\u7559\u961F\u62CD\u5B8C\u7167\u7247\u518D\u8D76\u8FC7\u53BB` }
      ],
      resolve: (e, code) => (shiftRel2(L, s2, e, a, code === "adjust_shoot" ? staff.coach : b, 1), code === "adjust_shoot" ? `${x}\u4E24\u5934\u90FD\u6CA1\u803D\u8BEF\u3002\u56DE\u6765\u65F6\u88E4\u817F\u4E0A\u591A\u4E86\u4E00\u6392\u7259\u5370\uFF0C\u4F46\u4ED6\u575A\u6301\u8BF4\u201C\u90A3\u53EA\u91D1\u6BDB\u786E\u5B9E\u8D8A\u4F4D\u5728\u5148\u201D\u3002` : `${y}\u5439\u5F97\u6781\u8BA4\u771F\uFF0C\u5C45\u7136\u7ED9\u4E00\u53EA\u4E0D\u80AF\u8D77\u8DD1\u7684\u6CD5\u6597\u638F\u4E86\u5F20\u9EC4\u724C\uFF0C\u73B0\u573A\u89C6\u9891\u5728\u540C\u57CE\u706B\u4E86\u4E00\u6574\u5929\u3002`)
    }, chooseFn);
  if (kind === "rival_shirt") {
    let oppName2 = s2.world.clubs[(s2.club + 1) % 10].name;
    return recordEvent(L, s2, {
      day,
      kind: "life",
      arc: "rival_shirt",
      title: "\u60F9\u7978\u7684\u7EAA\u5FF5\u886B",
      a,
      b: staff.fan,
      actors: [a, staff.fan, staff.coach],
      lines: [
        `\u4F11\u606F\u65E5${x}\u7A7F\u7740\u8001\u540C\u5B66\u9001\u7684\u4E00\u4EF6\u5370\u7740${oppName2}\u57CE\u5E02\u5730\u6807\u7684\u590D\u53E4T\u6064\u53BB\u4E70\u83DC\uFF0C\u88AB\u8DEF\u4EBA\u62CD\u4E0A\u7F51\uFF0C\u8BC4\u8BBA\u533A\u77AC\u95F4\u70B8\u4E86\uFF1A\u201C\u8FD9\u662F\u8981\u8F6C\u4F1A\u6295\u654C\uFF1F\u201D`,
        `${x}\u54ED\u7B11\u4E0D\u5F97\uFF1A\u201C\u90A3\u662F\u6211\u5927\u5B66\u5BA4\u53CB\u5BC4\u7684\u7279\u4EA7\u7761\u8863\uFF0C\u4E0A\u9762\u8FDE\u961F\u5FBD\u90FD\u6CA1\u6709\uFF01\u201D`,
        `\u7403\u8FF7\u4EE3\u8868${fanName}\u63D0\u9192\uFF1A\u201C\u8981\u4E0D\u8981\u53D1\u4E2A\u58F0\u660E\uFF0C\u8FD8\u662F\u51B7\u5904\u7406\uFF1F\u201D`
      ],
      choices: [
        { code: "humor_reply", text: `\u8BA9${x}\u76F4\u63A5\u5E7D\u9ED8\u81EA\u9ED1\u4E00\u53E5\u6652\u51FA\u672C\u961F\u7403\u8863\uFF0C\u628A\u8282\u594F\u5316\u7B11\u8C08` },
        { code: "ignore_noise", text: "\u4E0D\u642D\u7406\u7F51\u4E0A\u4F20\u8A00\uFF1A\u201C\u4E0B\u4E00\u573A\u7528\u7403\u573A\u8868\u73B0\u5835\u4F4F\u5634\u6700\u7701\u4E8B\u201D" }
      ],
      resolve: (e, code) => (shiftRel2(L, s2, e, a, staff.coach, 1), code === "humor_reply" ? `${x}\u53D1\u4E86\u5F20\u7A7F\u7740\u672C\u961F\u5916\u5957\u62CE\u4E24\u6346\u5927\u8471\u7684\u7167\u7247\uFF0C\u914D\u6587\u201C\u4E70\u83DC\u4E13\u7528\uFF0C\u7EDD\u4E0D\u8F6C\u4F1A\u201D\uFF0C\u8BC4\u8BBA\u533A\u77AC\u95F4\u7B11\u6210\u4E00\u7247\u3002` : `\u4E24\u5929\u540E\u98CE\u6CE2\u81EA\u5DF1\u6563\u4E86\uFF0C\u4F46\u961F\u53CB\u4EEC\u6574\u5468\u90FD\u6545\u610F\u7BA1${x}\u53EB\u201C\u7279\u4EA7\u4EE3\u8D2D\u201D\u3002`)
    }, chooseFn);
  }
  if (kind === "mystery_scout")
    return recordEvent(L, s2, {
      day,
      kind: "life",
      arc: "mystery_scout",
      title: "\u770B\u53F0\u4E0A\u7684\u58A8\u955C\u7403\u63A2",
      a,
      b,
      actors: [a, b, staff.board, staff.coach],
      lines: [
        `\u4E0A\u573A\u70ED\u8EAB\u65F6\uFF0C\u770B\u53F0\u5305\u53A2\u5750\u7740\u4E00\u540D\u6234\u58A8\u955C\u8BB0\u7B14\u8BB0\u7684\u7403\u63A2\u3002${x}\u6574\u573A\u8E22\u5F97\u683C\u5916\u5356\u529B\uFF0C\u8D5B\u540E\u5374\u542C\u8BF4\u4EBA\u5BB6\u5176\u5B9E\u662F\u6765\u8003\u5BDF\u66FF\u8865${y}\u7684\u3002`,
        `${x}\u618B\u7740\u5634\u6765\u627E\u4F60\uFF1A\u201C\u6559\u7EC3\uFF0C\u5916\u5934\u4FF1\u4E50\u90E8\u662F\u4E0D\u662F\u771F\u5728\u6253\u542C\u6211\u4EEC\u961F\u7684\u4EBA\uFF1F\u6211\u8FD9\u5FC3\u91CC\u4E03\u4E0A\u516B\u4E0B\u7684\u3002\u201D`
      ],
      choices: [
        { code: "laugh_it_off", text: "\u8C03\u4F83\u4E24\u53E5\u7A33\u519B\u5FC3\uFF1A\u201C\u522B\u4EBA\u6765\u6316\u8BF4\u660E\u54B1\u4EEC\u961F\u8E22\u5F97\u597D\uFF0C\u5148\u4E13\u5FC3\u628A\u8FD9\u5B63\u6253\u5B8C\u201D" },
        { code: "tell_truth", text: `\u5766\u767D\u8BF4\u5DF2\u548C\u8463\u4E8B\u957F${boardName}\u6C9F\u901A\u8FC7\uFF0C\u672C\u5B63\u6838\u5FC3\u6846\u67B6\u8C01\u4E5F\u4E0D\u5356` }
      ],
      resolve: (e, code) => (shiftRel2(L, s2, e, a, staff.coach, 1), code === "tell_truth" ? `${x}\u957F\u8212\u4E00\u53E3\u6C14\uFF0C\u8F6C\u5934\u9017${y}\uFF1A\u201C\u884C\u554A\u5C0F\u5B50\uFF0C\u4E0B\u6B21\u4EBA\u5BB6\u518D\u6765\u8BB0\u5F97\u628A\u978B\u64E6\u4EAE\u3002\u201D` : `${x}\u88AB\u4F60\u9017\u7B11\u4E86\uFF1A\u201C\u884C\uFF0C\u4E0B\u6B21\u4ED6\u518D\u6765\uFF0C\u6211\u4E89\u53D6\u8FDE\u4ED6\u7B14\u8BB0\u90FD\u5199\u6EE1\u3002\u201D`)
    }, chooseFn);
  if (kind === "penalty_duel")
    return recordEvent(L, s2, {
      day,
      kind: "life",
      arc: "penalty_duel",
      title: "\u70B9\u7403\u8BE5\u5F52\u8C01\u7F5A",
      a,
      b,
      actors: [a, b, staff.coach],
      lines: [
        `\u5B9A\u4F4D\u7403\u52A0\u7EC3\uFF0C${x}\u548C${y}\u4E00\u8FDE\u8E22\u4E86\u5341\u8F6E\u70B9\u7403\u5206\u4E0D\u51FA\u80DC\u8D1F\uFF0C\u5E72\u8106\u8DD1\u5230\u4F60\u9762\u524D\u8981\u4E00\u4E2A\u660E\u786E\u987A\u4F4D\u3002`,
        `${x}\uFF1A\u201C\u4E0B\u573A\u771F\u8981\u5224\u70B9\u7403\uFF0C\u6211\u7AD9\u7F5A\u7403\u70B9\u6700\u7A33\uFF01\u201D`,
        `${y}\uFF1A\u201C\u6211\u521A\u624D\u8FDE\u7EED\u4E94\u811A\u6B7B\u89D2\uFF0C\u5B88\u95E8\u5458\u8FDE\u65B9\u5411\u90FD\u6CA1\u731C\u5BF9\uFF0C\u8BE5\u6211\u7B2C\u4E00\u987A\u4F4D\uFF01\u201D`
      ],
      choices: [
        { code: "pick_a", text: `\u5B9A${x}\u4E3A\u7B2C\u4E00\u70B9\u7403\u624B\uFF0C\u573A\u4E0A\u4E0D\u8BB8\u518D\u62A2\u7403` },
        { code: "pick_b", text: `\u5B9A${y}\u4E3A\u7B2C\u4E00\u70B9\u7403\u624B\uFF0C${x}\u505A\u597D\u8865\u5C04\u51C6\u5907` },
        { code: "who_earned", text: "\u5B9A\u4E2A\u89C4\u77E9\uFF1A\u8C01\u9020\u7684\u70B9\u7403\u6216\u5F53\u5929\u811A\u611F\u6700\u70ED\u8C01\u6765\u7F5A\uFF0C\u7EDD\u4E0D\u8BB8\u5728\u7981\u533A\u91CC\u4E89" }
      ],
      resolve: (e, code) => code === "pick_a" ? (shiftRel2(L, s2, e, a, staff.coach, 1), `${x}\u5F97\u610F\u5730\u51B2${y}\u626C\u4E86\u626C\u7709\u6BDB\uFF1A\u201C\u542C\u89C1\u6CA1\uFF0C\u8001\u8001\u5B9E\u5B9E\u7ED9\u6211\u51B2\u7981\u533A\u8865\u5C04\u3002\u201D`) : code === "pick_b" ? (shiftRel2(L, s2, e, b, staff.coach, 1), `${y}\u7ACB\u523B\u53BB\u52A0\u7EC3\u4E86\u4E00\u7EC4\u52FA\u5B50\u70B9\u7403\uFF0C\u88AB\u95E8\u5C06\u76F4\u63A5\u6CA1\u6536\uFF0C\u7B11\u7FFB\u5168\u573A\u3002`) : (shiftRel2(L, s2, e, a, b, 1), "\u4E24\u4EBA\u90FD\u670D\u6C14\u8FD9\u4E2A\u89C4\u77E9\uFF0C\u4E92\u76F8\u62CD\u4E86\u62CD\u624B\uFF1A\u201C\u884C\uFF0C\u5230\u65F6\u5019\u8C01\u9020\u7684\u8C01\u4E3B\u7F5A\uFF0C\u522B\u6002\uFF01\u201D")
    }, chooseFn);
  if (kind === "lucky_boots")
    return recordEvent(L, s2, {
      day,
      kind: "life",
      arc: "lucky_boots",
      title: "\u53D1\u81ED\u7684\u5E78\u8FD0\u6218\u9774",
      a,
      b,
      actors: [a, b, staff.assistant, staff.coach],
      lines: [
        `${x}\u81EA\u4ECE\u8D62\u7403\u540E\u8FF7\u4FE1\u5F97\u5389\u5BB3\uFF0C\u8FDE\u7EED\u4E09\u5468\u4E0D\u6D17\u90A3\u53CC\u5E78\u8FD0\u7403\u978B\u548C\u62A4\u817F\u677F\uFF0C\u66F4\u8863\u5BA4\u901A\u98CE\u6247\u5F00\u6700\u5927\u90FD\u538B\u4E0D\u4F4F\u5473\u513F\u3002`,
        `\u90BB\u67DC\u7684${y}\u6234\u7740\u53E3\u7F69\u51B2\u8FDB\u529E\u516C\u5BA4\uFF1A\u201C\u6559\u7EC3\uFF0C\u518D\u4E0D\u8BA9\u4ED6\u6D17\uFF0C\u6211\u660E\u5929\u5C31\u642C\u53BB\u5668\u6750\u5BA4\u6362\u8863\u670D\uFF01\u201D`,
        `${x}\u62B1\u7740\u978B\u6B7B\u4E0D\u677E\u624B\uFF1A\u201C\u6D17\u5B8C\u7384\u5B66\u6563\u4E86\u600E\u4E48\u529E\uFF1F\u8F93\u7403\u60A8\u8D54\u6211\u811A\u611F\u554A\uFF1F\u201D`
      ],
      choices: [
        { code: "force_wash", text: "\u7ACB\u536B\u751F\u7EA2\u7EBF\uFF1A\u5FC5\u987B\u6D17\u5E72\u51C0\uFF0C\u8D62\u7403\u9760\u5B9E\u529B\u4E0D\u9760\u751F\u5316\u6B66\u5668" },
        { code: "balcony_box", text: "\u6298\u4E2D\uFF1A\u7ED9\u4ED6\u5728\u8D70\u5ECA\u9633\u53F0\u5355\u8BBE\u4E2A\u900F\u6C14\u978B\u67DC\uFF0C\u4E0D\u8BB8\u8FDB\u66F4\u8863\u5BA4" }
      ],
      resolve: (e, code) => code === "force_wash" ? (shiftRel2(L, s2, e, b, staff.coach, 1), `${x}\u542B\u6CEA\u628A\u978B\u9001\u53BB\u6E05\u6D17\uFF0C\u5634\u91CC\u5FF5\u5FF5\u6709\u8BCD\u3002\u7B2C\u4E8C\u5929\u66F4\u8863\u5BA4\u7EC8\u4E8E\u80FD\u6B63\u5E38\u547C\u5438\u4E86\uFF0C\u5168\u961F\u96C6\u4F53\u8D77\u7ACB\u9F13\u638C\u3002`) : (shiftRel2(L, s2, e, a, staff.coach, 1), `\u8D70\u5ECA\u9633\u53F0\u4E0A\u591A\u4E86\u4E00\u4E2A\u8D34\u7740\u201C\u5371\u9669\u54C1\u52FF\u52A8\u201D\u7684\u978B\u7BB1\uFF0C${y}\u7EC8\u4E8E\u6458\u4E0B\u4E86\u53E3\u7F69\u3002`)
    }, chooseFn);
  if (kind === "fire_alarm")
    return recordEvent(L, s2, {
      day,
      kind: "life",
      arc: "fire_alarm",
      title: "\u51CC\u6668\u4E09\u70B9\u7684\u9152\u5E97\u706B\u8B66",
      a,
      b,
      actors: [a, b, staff.assistant, staff.coach],
      lines: [
        `\u5BA2\u573A\u9152\u5E97\u51CC\u6668\u4E09\u70B9\u7A81\u7136\u62C9\u54CD\u8BEF\u62A5\u706B\u8B66\uFF0C\u5168\u961F\u88F9\u7740\u88AB\u5B50\u51B2\u5230\u5927\u5385\u3002\u70B9\u540D\u65F6\u53D1\u73B0${x}\u6000\u91CC\u6B7B\u6B7B\u62B1\u7740\u7403\u961F\u6218\u672F\u767D\u677F\uFF0C${y}\u5374\u987A\u624B\u62CE\u4E86\u4E00\u6574\u7BB1\u77FF\u6CC9\u6C34\u3002`,
        `\u6298\u817E\u5B8C\u56DE\u623F\u5DF2\u7ECF\u56DB\u70B9\u534A\uFF0C\u52A9\u6559${astName}\u95EE\u660E\u5929\u4E0A\u5348\u7684\u8D5B\u524D\u6218\u672F\u8BFE\u8FD8\u6309\u539F\u65F6\u95F4\u5F00\u4E0D\u5F00\u3002`
      ],
      choices: [
        { code: "sleep_in", text: "\u53D6\u6D88\u65E9\u8BFE\u8BA9\u5168\u961F\u8865\u89C9\uFF1A\u201C\u7761\u9971\u4E86\u6BD4\u591A\u770B\u4E8C\u5341\u5206\u949F\u5F55\u50CF\u7BA1\u7528\u201D" },
        { code: "short_brief", text: "\u63A8\u8FDF\u4E24\u5C0F\u65F6\u3001\u7CBE\u7B80\u6210\u5341\u5206\u949F\u6838\u5FC3\u90E8\u7F72\uFF0C\u7167\u5E38\u4FDD\u6301\u6BD4\u8D5B\u8282\u594F" }
      ],
      resolve: (e, code) => (shiftRel2(L, s2, e, a, staff.coach, 1), code === "sleep_in" ? `\u5168\u961F\u6B22\u547C\u7740\u6563\u56DE\u623F\u95F4\u3002\u53EA\u6709${x}\u5600\u5495\uFF1A\u201C\u90A3\u6211\u767D\u62B1\u7740\u6218\u672F\u677F\u4E0B\u5341\u5C42\u697C\u4E86\uFF1F\u201D` : `\u5927\u5BB6\u7761\u591F\u4E86\u56DE\u795E\u6781\u5FEB\uFF0C${y}\u4E00\u8FB9\u53D1\u6C34\u4E00\u8FB9\u8BF4\uFF1A\u201C\u4E0B\u6B21\u518D\u8BEF\u62A5\uFF0C\u6211\u6539\u62B1\u5496\u5561\u673A\u4E0B\u6765\u3002\u201D`)
    }, chooseFn);
  if (kind === "banner_typo")
    return recordEvent(L, s2, {
      day,
      kind: "life",
      arc: "banner_typo",
      title: "\u770B\u53F0\u6A2A\u5E45\u5370\u9519\u4E86\u5B57",
      a,
      b: staff.fan,
      actors: [a, staff.fan, staff.coach],
      lines: [
        `\u7403\u8FF7\u4F1A\u8D76\u5236\u4E86\u4E00\u6761\u5341\u7C73\u957F\u7684\u52A9\u5A01\u6A2A\u5E45\uFF0C\u4E0D\u5C0F\u5FC3\u628A${x}\u540D\u5B57\u91CC\u4E00\u4E2A\u5B57\u5370\u6210\u4E86\u641E\u7B11\u8C10\u97F3\uFF0C\u5DF2\u7ECF\u6302\u4E0A\u4E86\u5317\u770B\u53F0\u3002`,
        `${x}\u7EA2\u7740\u8138\u6765\u95EE\u4F60\uFF1A\u201C\u5168\u961F\u73B0\u5728\u90FD\u62FF\u90A3\u4E2A\u5916\u53F7\u53EB\u6211\u4E86\uFF0C\u80FD\u8BA9\u7403\u8FF7\u4EE3\u8868${fanName}\u6362\u4E00\u6761\u5417\uFF1F\u201D`,
        `\u7403\u8FF7\u4EE3\u8868${fanName}\u633A\u4E0D\u597D\u610F\u601D\uFF1A\u201C\u91CD\u5370\u6765\u5F97\u53CA\uFF0C\u4E0D\u8FC7\u8001\u7403\u8FF7\u8BF4\u8FD9\u4E2A\u5916\u53F7\u987A\u53E3\uFF0C\u6539\u4E86\u53CD\u5012\u6CA1\u6897\u4E86\u3002\u201D`
      ],
      choices: [
        { code: "fix_it", text: `\u5C0A\u91CD\u7403\u5458\u611F\u53D7\uFF0C\u8BF7${fanName}\u7ACB\u523B\u6362\u56DE\u6B63\u786E\u540D\u5B57` },
        { code: "embrace_meme", text: `\u529D${x}\u5927\u65B9\u8BA4\u9886\u8FD9\u4E2A\u5916\u53F7\uFF1A\u201C\u6709\u4E13\u5C5E\u6897\u8BF4\u660E\u770B\u53F0\u771F\u628A\u4F60\u5F53\u81EA\u5DF1\u4EBA\u201D` }
      ],
      resolve: (e, code) => (shiftRel2(L, s2, e, a, code === "fix_it" ? staff.coach : staff.fan, 1), code === "fix_it" ? `\u7B2C\u4E8C\u5929\u65B0\u6A2A\u5E45\u6302\u4E86\u51FA\u6765\uFF0C\u5B57\u8FF9\u7AEF\u6B63\u5F97\u50CF\u5B57\u5E16\u3002${x}\u6084\u6084\u677E\u4E86\u53E3\u6C14\u3002` : `${x}\u54AC\u54AC\u7259\u8BA4\u4E86\u65B0\u5916\u53F7\uFF0C\u4E0B\u573A\u70ED\u8EAB\u671D\u5317\u770B\u53F0\u6325\u624B\u65F6\uFF0C\u5168\u573A\u9F50\u58F0\u558A\u5F97\u9707\u5929\u54CD\uFF0C\u4ED6\u81EA\u5DF1\u4E5F\u4E50\u4E86\u3002`)
    }, chooseFn);
  if (kind === "charity_gk") {
    let gk = ids.find((id2) => group2(s2.world.people[id2]) === 0) || b, gkName = pName2(s2, gk);
    return recordEvent(L, s2, {
      day,
      kind: "life",
      arc: "charity_gk",
      title: "\u524D\u950B\u975E\u8981\u53BB\u5B88\u95E8",
      a,
      b: gk,
      actors: [a, gk, staff.doctor, staff.coach],
      lines: [
        `\u4F11\u606F\u65E5\u793E\u533A\u516C\u76CA\u8DA3\u5473\u8D5B\uFF0C\u573A\u4E0A\u7403\u5458${x}\u4E0D\u77E5\u54EA\u6765\u7684\u5174\u81F4\uFF0C\u975E\u8981\u8DDF\u95E8\u5C06${gkName}\u6362\u624B\u5957\u5BA2\u4E32\u5B88\u95E8\u5458\uFF0C\u8FD8\u653E\u8BDD\u8981\u6251\u70B9\u7403\u3002`,
        `\u961F\u533B${docName}\u76F4\u6447\u5934\uFF1A\u201C\u5916\u884C\u6251\u7403\u6700\u5BB9\u6613\u6233\u4F24\u624B\u6307\uFF01\u201D`,
        `${gkName}\u5728\u4E00\u65C1\u8D77\u54C4\uFF1A\u201C\u8BA9\u4ED6\u5B88\uFF01\u6B63\u597D\u8BA9\u4ED6\u5C1D\u5C1D\u540E\u536B\u6F0F\u4EBA\u65F6\u95E8\u5C06\u662F\u4EC0\u4E48\u5FC3\u60C5\uFF01\u201D`
      ],
      choices: [
        { code: "allow_safe", text: "\u51C6\u4ED6\u5BA2\u4E32\u5341\u5206\u949F\u4F46\u4E25\u7981\u5012\u5730\u786C\u6251\uFF0C\u56FE\u4E2A\u4E50\u5475\u522B\u53D7\u4F24" },
        { code: "veto_it", text: `\u542C\u961F\u533B${docName}\u7684\uFF0C\u62E6\u4F4F\u4ED6\u8001\u8001\u5B9E\u5B9E\u8E22\u811A\u4E0B\u7403` }
      ],
      resolve: (e, code) => code === "allow_safe" ? (shiftRel2(L, s2, e, a, gk, 1), `${x}\u771F\u7528\u5C0F\u817F\u809A\u6321\u51FA\u4E00\u4E2A\u70B9\u7403\uFF0C\u561A\u745F\u4E86\u4E00\u6574\u5468\uFF1B${gkName}\u56DE\u656C\uFF1A\u201C\u4E0B\u56DE\u6211\u5BA2\u4E32\u524D\u950B\u62A2\u4F60\u5C04\u95E8\u3002\u201D`) : (shiftRel2(L, s2, e, staff.doctor, staff.coach, 1), `${x}\u5600\u5495\u7740\u6458\u4E0B\u624B\u5957\uFF1A\u201C\u884C\u5427\uFF0C\u7701\u5F97\u624B\u6307\u6233\u4F24\u5BB3\u60A8\u5C11\u4E00\u4E2A\u8F6E\u6362\u3002\u201D`)
    }, chooseFn);
  }
  let oppName = L.recentMatches.at(-1)?.oppName || s2.world.clubs[(s2.club + 2) % 10].name;
  return recordEvent(L, s2, {
    day,
    kind: "life",
    arc: "jersey_swap",
    title: "\u4E2D\u573A\u6362\u7403\u8863\u60F9\u7684\u98CE\u6CE2",
    a,
    b: staff.fan,
    actors: [a, staff.fan, staff.coach],
    lines: [
      `\u5BF9${oppName}\u8D5B\u540E\uFF0C${x}\u548C\u5BF9\u65B9\u9635\u4E2D\u7684\u53D1\u5C0F\u4EA4\u6362\u4E86\u7403\u8863\uFF0C\u4E00\u8DEF\u62AB\u5728\u80A9\u4E0A\u8D70\u8FDB\u901A\u9053\uFF0C\u88AB\u51E0\u4E2A\u6C14\u5934\u4E0A\u7684\u6781\u7AEF\u7403\u8FF7\u62CD\u4E0A\u7F51\u75DB\u9A82\u201C\u6CA1\u8363\u8A89\u611F\u201D\u3002`,
      `${x}\u618B\u5C48\u6781\u4E86\uFF1A\u201C\u90A3\u662F\u6211\u4ECE\u5C0F\u4E00\u8D77\u8E22\u4F53\u6821\u7684\u53D1\u5C0F\uFF0C\u7403\u573A\u4E0A\u6211\u4E00\u811A\u6CA1\u6536\u7740\uFF0C\u8D5B\u540E\u6362\u4EF6\u8863\u670D\u600E\u4E48\u4E86\uFF1F\u201D`
    ],
    choices: [
      { code: "back_publicly", text: "\u516C\u5F00\u66FF\u5F1F\u5B50\u6491\u8170\uFF1A\u201C\u573A\u4E0A\u62FC\u5C3D\u5168\u529B\uFF0C\u573A\u4E0B\u5C0A\u91CD\u8001\u53CB\uFF0C\u8FD9\u6B63\u662F\u804C\u4E1A\u8DB3\u7403\u201D" },
      { code: "advise_discreet", text: "\u79C1\u4E0B\u5B89\u629A\u4ED6\uFF0C\u540C\u65F6\u63D0\u9192\u4EE5\u540E\u8F93\u7403\u6216\u50F5\u6301\u65F6\u8FDB\u901A\u9053\u518D\u6362\uFF0C\u5C11\u60F9\u6CA1\u5FC5\u8981\u7684\u9EBB\u70E6" }
    ],
    resolve: (e, code) => (shiftRel2(L, s2, e, a, staff.coach, 1), code === "back_publicly" ? `\u4F60\u7684\u8BDD\u88AB\u7403\u8FF7\u4EE3\u8868${fanName}\u8F6C\u8FDB\u5927\u7FA4\uFF0C\u5927\u90E8\u5206\u7406\u6027\u7403\u8FF7\u7ACB\u523B\u5012\u6208\u58F0\u63F4\u3002${x}\u611F\u52A8\u5730\u8BF4\uFF1A\u201C\u6709\u60A8\u8FD9\u53E5\u8BDD\uFF0C\u573A\u4E0A\u6211\u62FC\u547D\u90FD\u503C\u3002\u201D` : `${x}\u70B9\u70B9\u5934\uFF1A\u201C\u660E\u767D\uFF0C\u4E0B\u6B21\u6211\u62C9\u4ED6\u8FDB\u901A\u9053\u518D\u6362\uFF0C\u4E0D\u8BA9\u770B\u53F0\u6DFB\u5835\u3002\u201D`)
  }, chooseFn);
}

// src/game/competition/agenda-engine.js
var POS_NAME = ["\u95E8\u5C06", "\u540E\u536B", "\u4E2D\u573A", "\u524D\u950B"], BOARD_NAMES = ["\u9AD8\u6587\u7965", "\u5434\u4E91\u6749", "\u91D1\u656C\u4E4B", "\u7AE5\u5353\u5BD2", "\u859B\u9773", "\u827E\u5357", "\u5B89\u6B63\u5CA9", "\u6797\u51E1\u6C5F", "\u4E01\u53EF\u4E00", "\u6E29\u5C11\u4E91"], FAN_NAMES = ["\u5B8B\u84C9", "\u738B\u5C0F\u6EE1", "\u5F20\u5411\u9633", "\u6C5F\u60A6", "\u4E01\u53CC", "\u5B5F\u826F", "\u9648\u6B4C", "\u9646\u9F50", "\u65B9\u7F07", "\u9AD8\u6210"];
function rng(...parts) {
  return seeded(hash(parts.join("|")));
}
function pick(arr, r) {
  return arr[Math.floor(r() * arr.length)];
}
function rel54(s2, a, b) {
  return clamp(Math.round((bond(s2, a, b) - 50) / 20), -2, 2) || 0;
}
function pName(s2, id2) {
  return s2.world.people[id2]?.name || id2;
}
function slotLineGroup(formationIdx, slotIdx) {
  let role = PLAYER_DATA.formations[formationIdx]?.roles?.[slotIdx] || "";
  return /门将/.test(role) ? 0 : /后卫|中卫/.test(role) ? 1 : /翼卫|后腰|中场|前卫|前腰/.test(role) ? 2 : /锋/.test(role) ? 3 : 2;
}
function shiftEnergy(s2, uid, delta) {
  if (!uid || !delta) return;
  let cur = availableEnergyById(s2, null, uid);
  (s2.energy ??= {})[uid] = { day: s2.day, value: clamp(Math.round(cur + delta), 10, 100) };
}
function shiftSquadEnergy(s2, delta) {
  for (let uid of s2.world.clubs[s2.club]?.shirts || []) shiftEnergy(s2, uid, delta);
}
function recordClubCash(s2, reason, amount) {
  if (!(!s2.world.clubs[s2.club] || !Number.isInteger(amount) || amount === 0))
    if (amount > 0) creditClubCash(s2, s2.club, "other_in", reason, amount);
    else {
      let payAmt = Math.min(-amount, spendableCash(s2, s2.club));
      payAmt > 0 && spendClubCash(s2, s2.club, "other_out", reason, payAmt);
    }
}
function addMech(e, label2, tone = "neutral") {
  !e || !label2 || (e.mechNotes ??= []).push({ label: label2, tone });
}
function shiftRel(L, s2, e, a, b, delta) {
  if (!a || !b || a === b || !delta) return;
  let was = rel54(s2, a, b), now = clamp(was + delta, -2, 2);
  now !== was && (link(s2, a, b, now * 20 + 50 - bond(s2, a, b), e.title), (e.effects ??= []).push({ a, b, aName: pName(s2, a), bName: pName(s2, b), was, now }));
}
function playerTraits(s2, id2) {
  let p = s2.world.people[id2], pr = p?.preferences || {}, mental = p?.attributes?.[9] ?? 5;
  return {
    obey: pr.xObey ?? 0,
    tough: pr.xTough ?? 0,
    risk: pr.xRisk ?? 0,
    ball: pr.xBall ?? 0,
    mental,
    proud: (pr.xObey ?? 0) <= -1 || (pr.xTough ?? 0) >= 1,
    calm: (pr.xObey ?? 0) >= 1 && mental >= 6
  };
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
function ensureStaffEntities(s2, L) {
  let c = s2.club, boardId = "board" + c, fanId = "fans" + c;
  s2.world.people[boardId] ??= { id: boardId, job: "\u8463\u4E8B\u957F", name: BOARD_NAMES[c] }, s2.world.people[fanId] ??= { id: fanId, job: "\u7403\u8FF7\u4EE3\u8868", name: FAN_NAMES[c] };
  let t = s2.world.clubs[c], staff = {
    coach: t.boss,
    assistant: t.staff[0]?.id,
    doctor: t.staff[3]?.id,
    board: boardId,
    fan: fanId
  };
  if (L)
    for (let id2 of [...t.shirts, ...t.youth || [], t.boss, ...t.staff.map((x) => x.id), boardId, fanId]) {
      let p = s2.world.people[id2];
      p && (L.people[id2] = { ...L.people[id2] || {}, name: p.name });
    }
  return staff;
}
function addLedger(L, pid, entry) {
  let list3 = L.ledger[pid] ??= [];
  list3.push(entry), list3.length > 6 && list3.shift();
}
function findLedger(L, pid, tag, activeOnly = !0) {
  let list3 = L.ledger[pid] || [];
  for (let i = list3.length - 1; i >= 0; i--) {
    let it = list3[i];
    if (it.tag === tag && (!activeOnly || !it.repaired)) return it;
  }
  return null;
}
function hasLedger(L, pid, tag, activeOnly = !0) {
  return !!findLedger(L, pid, tag, activeOnly);
}
function repairLedger(L, pid, tag) {
  for (let it of L.ledger[pid] || []) it.tag === tag && (it.repaired = !0);
}
function startSeasonLife(L, s2) {
  let c = s2.club, switchedClub = L.focus != null && L.focus !== c;
  L.focus = c, ensureStaffEntities(s2, L);
  let ids = s2.world.clubs[c].shirts.slice(), leftLastSeason = switchedClub ? [] : (L.prevSquad || []).filter((id2) => !ids.includes(id2));
  L.year = s2.season, L.today = Math.max(-1, s2.day), s2.day === 0 && !s2.prepared && (L.today = -1), L.badges = [], L.seasonDecisions = 0, L.seasonShorts = 0, L.jianghuCountYear = 0, L.lifecycleCountYear = 0, L.lastLifecycleDay = -30, L.lastEventDay = -10, L.lastDecisionDay = -10, L.lastShortDay = -10, L.usedTopicsYear = {}, L.outForMatch = {}, L.outReason = {}, L.pendingBets = [], L.pendingFocus = [], L.agendas = [], switchedClub && (L.recruitGoal = null), ensureJianghu(s2), L.stats = {};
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
    if (e.reviewContract && !e.follow && e.year < s2.season) {
      let dest = s2.world.clubs.find((t) => t.shirts.includes(e.a)), ct = s2.world.contracts[e.a];
      e.follow = switchedClub ? dest ? `\u65B0\u5B63\u6548\u529B${dest.name}\u3002` : "\u65B0\u5B63\u6682\u79BB\u8054\u8D5B\u4E00\u7EBF\u961F\u3002" : dest?.id === c ? `\u65B0\u5B63\u7559\u961F\uFF0C\u5408\u540C\u5EF6\u81F3\u7B2C ${ct?.until ?? s2.season} \u5B63\u3002` : dest ? `\u5B63\u672B\u79BB\u961F\uFF0C\u5DF2\u52A0\u76DF${dest.name}\u3002` : "\u5B63\u672B\u79BB\u961F\uFF0C\u6682\u79BB\u8054\u8D5B\u4E00\u7EBF\u961F\u3002", e.followSeason = s2.season;
    }
  if (L.recruitGoal && !L.recruitGoal.fulfilled && s2.season > L.recruitGoal.startSeason) {
    let goal = L.recruitGoal, ev = L.history[goal.eventId - 1];
    if (ids.includes(goal.askedBy)) {
      let boss = s2.world.clubs[c].boss;
      shiftRel(L, s2, ev || { title: "\u5F15\u63F4\u627F\u8BFA\u5931\u7EA6", effects: [] }, goal.askedBy, boss, -1), addLedger(L, goal.askedBy, {
        year: s2.season,
        day: 0,
        tag: "broken_promise",
        who: boss,
        detail: `\u627F\u8BFA\u8865\u5F3A${goal.posLabel}\u5374\u6574\u4E2A\u4F11\u8D5B\u671F\u4E00\u5175\u672A\u8865`,
        eventId: goal.eventId
      }), ev && (ev.follow = `\u6574\u4E2A\u4F11\u8D5B\u671F\u672A\u8865\u8FDB${goal.posLabel}\uFF0C${goal.askedByName}\u8BB0\u4E0B\u4E86\u8FD9\u7B14\u5931\u7EA6\u65E7\u8D26\u3002`, ev.followSeason = s2.season, L.badges.includes(ev.id) || L.badges.push(ev.id));
    }
    L.recruitGoal = null;
  }
  for (let e of L.history)
    s2.season - e.year > 10 && !e.compacted && (e.compacted = !0, e.lines = e.lines.slice(0, 1), delete e.choiceCodes, delete e.payload, e.choices?.length && (e.choices = []));
  for (let pid of Object.keys(L.ledger))
    s2.world.people[pid] || delete L.ledger[pid];
}
function onClubSignedPlayer(L, s2, uid) {
  if (!L || !L.recruitGoal || L.recruitGoal.fulfilled || !uid) return !1;
  let p = s2.world.people[uid];
  if (!p || group2(p) !== L.recruitGoal.group) return !1;
  let goal = L.recruitGoal;
  goal.fulfilled = !0;
  let ev = L.history[goal.eventId - 1], boss = s2.world.clubs[s2.club]?.boss;
  return s2.world.clubs[s2.club]?.shirts.includes(goal.askedBy) && (shiftRel(L, s2, ev || { title: "\u5151\u73B0\u5F15\u63F4\u627F\u8BFA", effects: [] }, goal.askedBy, boss, 1), addLedger(L, goal.askedBy, {
    year: s2.season,
    day: Math.max(0, s2.day),
    tag: "kept_promise",
    who: boss,
    detail: `\u7B2C ${s2.season} \u5B63\u8865\u8FDB${goal.posLabel}\u65B0\u63F4${p.name}\uFF0C\u5151\u73B0\u5F15\u63F4\u627F\u8BFA`,
    eventId: goal.eventId
  })), ev && (ev.follow = `\u5DF2\u8865\u8FDB${goal.posLabel}\u65B0\u63F4 ${p.name}\uFF0C\u5151\u73B0\u5F15\u63F4\u627F\u8BFA\uFF01`, ev.followDay = Math.max(0, s2.day), addMech(ev, `\u5DF2\u8865\u5F3A${goal.posLabel}\uFF1A${p.name}`, "good"), L.badges.includes(ev.id) || L.badges.push(ev.id)), L.recruitGoal = null, !0;
}
function onClubDepartedPlayer(L, s2, uid) {
  if (!L || !uid) return !1;
  let touched = !1, name = L.people[uid]?.name || pName(s2, uid);
  for (let ag of L.agendas || [])
    if (!ag.done && (ag.a === uid || ag.b === uid)) {
      ag.done = !0, touched = !0;
      let ev = L.history[ag.stage1EventId - 1];
      ev && !ev.follow && (ev.follow = `${name}\u5DF2\u79BB\u961F\uFF0C\u7EA6\u5B9A\u7EC8\u6B62\u3002`, ev.followDay = Math.max(0, s2.day), L.badges.includes(ev.id) || L.badges.push(ev.id));
    }
  if (L.outForMatch && L.outForMatch[uid] && (delete L.outForMatch[uid], L.outReason && delete L.outReason[uid], touched = !0), L.people[uid]?.out && (delete L.people[uid].out, touched = !0), L.recruitGoal && !L.recruitGoal.fulfilled && L.recruitGoal.askedBy === uid) {
    let ev = L.history[L.recruitGoal.eventId - 1];
    ev && !ev.follow && (ev.follow = `${name}\u5DF2\u79BB\u961F\uFF0C\u8865\u5F3A${L.recruitGoal.posLabel}\u627F\u8BFA\u7EC8\u6B62\u3002`, ev.followDay = Math.max(0, s2.day), L.badges.includes(ev.id) || L.badges.push(ev.id)), L.recruitGoal = null, touched = !0;
  }
  return Array.isArray(L.pendingFocus) && L.pendingFocus.some((e) => e.uid === uid) && (L.pendingFocus = L.pendingFocus.filter((e) => e.uid !== uid), touched = !0), Array.isArray(L.queue) && L.queue.some((e) => e.a === uid) && (L.queue = L.queue.filter((e) => e.a !== uid), touched = !0), touched;
}
function endSeasonLife(L, s2) {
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
function onBeforeMatch(L, s2, w, f) {
  let c = s2.club;
  if (f.home !== c && f.away !== c) return;
  let ids = s2.world.clubs[c].shirts;
  L.currentElig = Object.fromEntries(ids.map((id2) => [id2, !banById(s2, w.kind, id2)]));
  let activeSetup = (s2.matchday?.key === w.kind + "-" + w.round ? s2.matchday : s2.plan) || { formation: 0, starters: [] }, regularStarters = s2.plan?.starters || [], regularEligible = regularStarters.filter((id2) => !banById(s2, w.kind, id2));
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
function onAfterMatch(L, s2, w, f, rows) {
  let c = s2.club;
  if (f.home !== c && f.away !== c) return;
  let day = matchDay(w), oppId = f.home === c ? f.away : f.home, oppName = s2.world.clubs[oppId].name, gf = f.home === c ? f.result.home : f.result.away, ga = f.home === c ? f.result.away : f.result.home, playedRows = f.lineups[c] || [], rank = rows ? rows.findIndex((r) => r.club === c) + 1 : 5, staff = ensureStaffEntities(s2, L), coach = staff.coach, setup2 = L.currentMatchSetup?.fixtureId === f.id ? L.currentMatchSetup : null;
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
  let ids = s2.world.clubs[c].shirts;
  for (let id2 of ids) {
    let st = L.stats[id2];
    if (!st) continue;
    let row2 = playedRows.find((r) => r[0] === id2), elig = L.currentElig?.[id2] ?? !0;
    L.outForMatch[id2] === f.id && (delete L.outForMatch[id2], L.outReason && delete L.outReason[id2], L.people[id2] && delete L.people[id2].out), row2 ? (st.played++, st.goals += row2[1], st.assists += row2[2], st.lastGoals = row2[1], st.lastAssists = row2[2], st.lastMatchDay = day, st.lastOpp = oppName, st.streak++, st.dry = row2[1] > 0 ? 0 : st.dry + 1, group2(s2.world.people[id2]) === 0 && (st.concededLast = ga, ga === 0 && st.cleanSheets++)) : (st.streak = 0, st.lastGoals = 0, st.lastAssists = 0), elig && (st.last5 = [...st.last5, { played: !!row2, day, opp: oppName, goals: row2?.[1] || 0, assists: row2?.[2] || 0 }].slice(-5));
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
    let row2 = playedRows.find((r) => r[0] === ag.a), elig = L.currentElig?.[ag.a] ?? !0, ev = L.history[ag.stage1EventId - 1];
    if (ag.type === "seat_fight" && ag.stage === 1 && ag.awaitingMatches > 0) {
      if (!elig) continue;
      if (ag.checks.push({ day, opp: oppName, played: !!row2, goals: row2?.[1] || 0, assists: row2?.[2] || 0 }), ag.awaitingMatches--, ag.policy === "promise" && row2)
        ag.outcome = "kept", ag.settledDay = day, ev && (ev.follow = `\u5BF9${oppName}\uFF0C${pName(s2, ag.a)}\u5B9E\u9645\u767B\u573A\uFF0C\u6559\u7EC3\u5151\u73B0\u4E86\u51FA\u573A\u627F\u8BFA\u3002`, ev.followDay = day, pushBadge(ev.id), shiftRel(L, s2, ev, ag.a, coach, 1)), recordRep(s2, { trust: 2, youth: years(s2, s2.world.people[ag.a]) <= 23 ? 1 : 0 }, { author: "\u8DB3\u575B\u9510\u8BC4", tag: "\u8A00\u51FA\u5FC5\u884C", uid: ag.a, club: c, text: `\u3010\u8BF4\u5230\u505A\u5230\u3011\u627F\u8BFA\u7ED9${pName(s2, ag.a)}\u51FA\u573A\u673A\u4F1A\u540E\u7ACB\u523B\u5151\u73B0\uFF0C\u5168\u8054\u76DF\u66FF\u8865\u7403\u5458\u90FD\u5728\u70B9\u8D5E\u3002` }), repairLedger(L, ag.a, "broken_promise"), addLedger(L, ag.a, { year: s2.season, day, tag: "kept_promise", who: ag.b, detail: `\u7B2C ${s2.season} \u5B63\u6559\u7EC3\u627F\u8BFA\u4E24\u573A\u5185\u51FA\u573A\u5E76\u5151\u73B0`, eventId: ag.stage1EventId });
      else if (ag.awaitingMatches === 0)
        if (ag.policy === "promise")
          ag.outcome = "broken", ag.settledDay = day, ev && (ev.follow = `\u7EA6\u5B9A\u4E24\u573A\u6709\u6548\u6BD4\u8D5B\u7ED3\u675F\uFF08\u672B\u6218\u5BF9${oppName}\uFF09\uFF0C${pName(s2, ag.a)}\u5747\u672A\u767B\u573A\u2014\u2014\u6559\u7EC3\u5931\u7EA6\u3002`, ev.followDay = day, pushBadge(ev.id), shiftRel(L, s2, ev, ag.a, coach, -1)), recordRep(s2, { trust: -3 }, { author: "\u66F4\u8863\u5BA4\u89C2\u5BDF", tag: "\u5931\u7EA6\u98CE\u6CE2", uid: ag.a, club: c, text: `\u3010\u627F\u8BFA\u843D\u7A7A\u3011\u7B54\u5E94\u8BA9${pName(s2, ag.a)}\u4E24\u573A\u5185\u767B\u573A\u5374\u8FDE\u5750\u677F\u51F3\uFF0C\u4E3B\u5E05\u53E3\u7891\u660E\u663E\u53D7\u635F\u3002` }), addLedger(L, ag.a, { year: s2.season, day, tag: "broken_promise", who: ag.b, detail: `\u7B2C ${s2.season} \u5B63\u627F\u8BFA\u4E24\u573A\u5185\u51FA\u573A\u5374\u8FDE\u5750\u677F\u51F3\uFF08\u5931\u7EA6\uFF09`, eventId: ag.stage1EventId });
        else {
          let playedCount = ag.checks.filter((x) => x.played).length;
          ag.outcome = playedCount > 0 ? "earned_minute" : "still_benched", ag.settledDay = day, ev && (ev.follow = `\u968F\u540E\u4E24\u573A\u6709\u6548\u6BD4\u8D5B\uFF08\u81F3\u5BF9${oppName}\uFF09\uFF0C${pName(s2, ag.a)}\u5B9E\u9645\u51FA\u573A ${playedCount} \u6B21\u3002`, ev.followDay = day, pushBadge(ev.id));
        }
    } else if (ag.type === "staff_clash" && ag.stage === 1 && ag.awaitingMatches > 0) {
      if (ag.checks.push({ day, opp: oppName, played: !!row2, goals: row2?.[1] || 0, assists: row2?.[2] || 0, gf, ga }), ag.awaitingMatches--, ag.awaitingMatches === 0)
        if (ag.settledDay = day, ag.sub === "doctor" && ag.policy === "back_staff")
          if (row2)
            ag.outcome = "rest_breached", shiftRel(L, s2, ev || { title: "\u8FDD\u80CC\u961F\u533B\u8F6E\u4F11", effects: [] }, staff.doctor, coach, -1), shiftEnergy(s2, ag.a, -12), ev && (ev.follow = `\u7B54\u5E94\u961F\u533B\u8BA9${pName(s2, ag.a)}\u8F6E\u4F11\u5374\u4ECD\u6D3E\u4E0A\u573A\uFF1A\u961F\u533B\u4E0D\u6EE1\uFF0C\u8D5B\u540E\u989D\u5916\u75B2\u52B3 -12% \u4F53\u80FD\u3002`, ev.followDay = day, addMech(ev, `${pName(s2, ag.a)} \u989D\u5916\u75B2\u52B3 -12%`, "bad"), pushBadge(ev.id));
          else {
            ag.outcome = "sat_out";
            let docTrait = s2.world.clubs[c]?.staff?.[3]?.trait, docBonus = docTrait === "exclub" || docTrait === "academy" ? 18 : 15;
            shiftEnergy(s2, ag.a, docBonus), ev && (ev.follow = `\u5BF9${oppName}\u6309\u961F\u533B\u5EFA\u8BAE\u8F6E\u4F11 1 \u573A\uFF0C${pName(s2, ag.a)}\u4F53\u80FD\u6062\u590D +${docBonus}%\u3002`, ev.followDay = day, addMech(ev, `${pName(s2, ag.a)} \u4F53\u80FD +${docBonus}%`, "good"), pushBadge(ev.id));
          }
        else {
          let good = row2 && (row2[1] > 0 || row2[2] > 0 || group2(s2.world.people[ag.a]) <= 1 && ga === 0 || gf > ga);
          ag.outcome = row2 ? good ? "player_proved" : "staff_proved" : "sat_out", ag.sub === "doctor" && ag.policy === "back_player" && ag.outcome === "staff_proved" && (shiftEnergy(s2, ag.a, -8), ev && addMech(ev, `${pName(s2, ag.a)} \u786C\u6491\u75B2\u52B3 -8%`, "bad"));
        }
    } else if (ag.type === "recruit_push" && ag.stage === 1 && ag.awaitingMatches > 0) {
      let bRow = playedRows.find((r) => r[0] === ag.b);
      if (ag.checks.push({ day, opp: oppName, gf, ga, won: gf > ga, lost: gf < ga, bPlayed: !!bRow, bGoals: bRow?.[1] || 0, bAssists: bRow?.[2] || 0 }), ag.awaitingMatches--, ag.awaitingMatches === 0) {
        ag.settledDay = day;
        let bShone = ag.checks.some((x) => x.bGoals > 0 || x.bAssists > 0 || ag.weakGroup <= 1 && x.bPlayed && x.ga === 0), teamStruggled = ag.checks.filter((x) => x.lost || ag.weakGroup === 3 && x.gf === 0 || ag.weakGroup <= 1 && x.ga >= 2).length >= 2;
        ag.outcome = bShone ? "target_proved" : teamStruggled ? "weakness_exposed" : "mixed";
      }
    } else if (ag.type === "drought_pact" && ag.stage === 1 && ag.awaitingMatches > 0) {
      if (!row2) continue;
      ag.checks.push({ day, opp: oppName, goals: row2[1], assists: row2[2] }), ag.awaitingMatches--;
      let scored = row2[1] > 0, assisted = row2[2] > 0;
      (scored || ag.policy === "assist_metric" && assisted || ag.awaitingMatches === 0) && (ag.settledDay = day, ag.outcome = scored ? "scored" : ag.policy === "assist_metric" && assisted ? "assist_hit" : "still_dry", ev && (ev.follow = `\u5BF9${oppName}\uFF0C${pName(s2, ag.a)}\u8FDB ${row2[1]} \u7403\u3001\u52A9\u653B ${row2[2]} \u6B21\u3002`, ev.followDay = day, pushBadge(ev.id)));
    } else if (ag.type === "veteran_crossroad" && ag.stage === 1 && ag.awaitingMatches > 0) {
      let bRow = playedRows.find((r) => r[0] === ag.b);
      if (ag.checks.push({ day, opp: oppName, vetPlayed: !!row2, kidPlayed: !!bRow }), ag.awaitingMatches--, ag.awaitingMatches === 0) {
        ag.settledDay = day;
        let kp = ag.checks.filter((x) => x.kidPlayed).length, vp = ag.checks.filter((x) => x.vetPlayed).length;
        ag.policy === "back_vet" ? vp === 0 || kp > vp ? (ag.outcome = "vet_breached", ev && (shiftRel(L, s2, ev, ag.a, coach, -1), ev.follow = `\u627F\u8BFA\u7A33\u4F4F\u8001\u5C06${pName(s2, ag.a)}\u4E3B\u529B\u5374\u8FDE\u7EED\u5F03\u7528/\u8BA9\u4F4D\uFF08\u8001\u5C06 ${vp} \u573A vs \u65B0\u4EBA ${kp} \u573A\uFF09\u2014\u2014\u5931\u7EA6\u3002`, ev.followDay = day, pushBadge(ev.id)), addLedger(L, ag.a, { year: s2.season, day, tag: "broken_promise", who: ag.b, detail: "\u627F\u8BFA\u7A33\u4F4F\u8001\u5C06\u4E3B\u529B\u5374\u8FDE\u7EED\u5F03\u7528\uFF08\u5931\u7EA6\uFF09", eventId: ag.stage1EventId })) : ag.outcome = "vet_held" : ag.policy === "push_youth" ? kp === 0 ? (ag.outcome = "kid_breached", ev && (shiftRel(L, s2, ev, ag.b, coach, -1), ev.follow = `\u627F\u8BFA\u7ED9\u5E74\u8F7B\u7684${pName(s2, ag.b)}\u5B9E\u6218\u673A\u4F1A\u5374\u4E24\u573A\u672A\u4E0A\u2014\u2014\u5931\u7EA6\u3002`, ev.followDay = day, pushBadge(ev.id)), addLedger(L, ag.b, { year: s2.season, day, tag: "broken_promise", who: ag.a, detail: "\u627F\u8BFA\u7ED9\u5E74\u8F7B\u4EBA\u5B9E\u6218\u673A\u4F1A\u5374\u4E24\u573A\u672A\u4E0A\uFF08\u5931\u7EA6\uFF09", eventId: ag.stage1EventId })) : ag.outcome = "kid_rose" : ag.outcome = vp >= 1 && kp >= 1 ? "pair_kept" : "pair_uneven";
      }
    } else if (ag.type === "selfish_clash" && ag.stage === 1 && ag.awaitingMatches > 0) {
      if (!row2) continue;
      ag.checks.push({ day, opp: oppName, goals: row2[1], assists: row2[2], gf, ga }), ag.awaitingMatches--, ag.awaitingMatches === 0 && (ag.settledDay = day, ag.outcome = row2[2] > 0 ? "shared_ball" : row2[1] > 0 ? "scored_solo" : "blanked", ev && (ev.follow = `\u5BF9${oppName}\uFF0C${pName(s2, ag.a)}\u8FDB ${row2[1]} \u7403\u3001\u52A9\u653B ${row2[2]} \u6B21\u3002`, ev.followDay = day, pushBadge(ev.id)));
    } else if (ag.type === "cup_priority" && ag.stage === 1 && ag.awaitingMatches > 0) {
      if (w.kind !== "cup" || ag.cupFixtureId && f.id !== ag.cupFixtureId) continue;
      let actualStarters = setup2?.starters?.length ? setup2.starters : playedRows.slice(0, 11).map((r) => r[0]), regElig = setup2?.regularEligibleIds?.length ? setup2.regularEligibleIds : (s2.plan?.starters || []).filter((id2) => L.currentElig?.[id2] ?? !0), overlap = regElig.filter((id2) => actualStarters.includes(id2)).length, reqFull = Math.min(8, regElig.length), rotated = Math.max(0, regElig.length - overlap), cupWon = gf > ga || f.result.penaltyWinner === c;
      ag.checks.push({ day, opp: oppName, gf, ga, won: cupWon, overlap, rotated, reqFull }), ag.awaitingMatches--, ag.settledDay = day, ag.policy === "go_cup" ? overlap < reqFull ? (ag.outcome = "cup_breached", ev && (shiftRel(L, s2, ev, ag.a, coach, -1), ev.follow = `\u676F\u8D5B\u5BF9${oppName}\u4EC5\u4E0A ${overlap}/${reqFull} \u540D\u5E38\u7528\u4E3B\u529B\u2014\u2014\u672A\u5151\u73B0\u5168\u4E3B\u529B\u627F\u8BFA\uFF08\u5931\u7EA6\uFF09\u3002`, ev.followDay = day, pushBadge(ev.id)), addLedger(L, ag.a, { year: s2.season, day, tag: "broken_promise", who: staff.board, detail: "\u627F\u8BFA\u676F\u8D5B\u5168\u4E3B\u529B\u5374\u5927\u5E45\u8F6E\u6362\uFF08\u5931\u7EA6\uFF09", eventId: ag.stage1EventId })) : (ag.outcome = cupWon ? "cup_kept_win" : "cup_kept_loss", ev && (ev.follow = `\u676F\u8D5B\u5BF9${oppName}\u6392\u51FA ${overlap} \u540D\u5E38\u7528\u4E3B\u529B\uFF0C${cupWon ? "\u5151\u73B0\u627F\u8BFA\u5E76\u664B\u7EA7\uFF01" : "\u5151\u73B0\u627F\u8BFA\u4F46\u9057\u61BE\u51FA\u5C40\u3002"}`, ev.followDay = day, pushBadge(ev.id))) : rotated < 3 && regElig.length >= 6 ? (ag.outcome = "rotate_breached", ev && (shiftRel(L, s2, ev, staff.board, coach, -1), ev.follow = `\u676F\u8D5B\u5BF9${oppName}\u4EC5\u8F6E\u6362 ${rotated} \u540D\u4E3B\u529B\u2014\u2014\u672A\u6309\u627F\u8BFA\u4FDD\u62A4\u8054\u8D5B\u4F53\u80FD\uFF08\u8463\u4E8B\u957F\u4E0D\u6EE1\uFF09\u3002`, ev.followDay = day, pushBadge(ev.id))) : (ag.outcome = "rotate_kept", ev && (shiftRel(L, s2, ev, staff.board, coach, 1), ev.follow = `\u676F\u8D5B\u5BF9${oppName}\u8F6E\u6362 ${rotated} \u540D\u4E3B\u529B\uFF0C\u6309\u627F\u8BFA\u7A33\u4F4F\u4E86\u8054\u8D5B\u4F53\u80FD\u3002`, ev.followDay = day, pushBadge(ev.id)));
    } else if (ag.type === "pos_switch" && ag.stage === 1 && ag.awaitingMatches > 0) {
      let slotIdx = (setup2?.starters || []).indexOf(ag.a), slotGrp = slotIdx >= 0 ? slotLineGroup(setup2?.formation ?? 0, slotIdx) : -1, origGrp = ag.origGroup ?? group2(s2.world.people[ag.a]), pushedForward = !!row2 && slotIdx >= 0 && slotGrp > origGrp;
      if (ag.checks.push({ day, opp: oppName, gf, ga, won: gf > ga, played: !!row2, goals: row2?.[1] || 0, assists: row2?.[2] || 0, pushedForward }), ag.awaitingMatches--, ag.settledDay = day, ag.policy === "try_it")
        if (!pushedForward)
          ag.outcome = "switch_breached", ev && (shiftRel(L, s2, ev, ag.a, coach, -1), ev.follow = `\u5BF9${oppName}\u672A\u5C06${pName(s2, ag.a)}\u6392\u5230\u66F4\u9760\u524D\u4F4D\u7F6E\uFF08${ag.targetLabel || "\u524D\u573A"}\uFF09\u2014\u2014\u6559\u7EC3\u5931\u7EA6\u3002`, ev.followDay = day, pushBadge(ev.id)), addLedger(L, ag.a, { year: s2.season, day, tag: "broken_promise", who: coach, detail: "\u627F\u8BFA\u4E0B\u573A\u5C1D\u8BD5\u524D\u63D2\u4F4D\u7F6E\u5374\u672A\u8C03\u6574\u7AD9\u4F4D\uFF08\u5931\u7EA6\uFF09", eventId: ag.stage1EventId });
        else {
          let contributed = row2[1] > 0 || row2[2] > 0;
          ag.outcome = contributed ? "experiment_hit" : "experiment_flat", ev && (ev.follow = `\u5BF9${oppName}\u6309\u7EA6\u524D\u79FB\u4F4D\u7F6E\u51FA\u6218\uFF0C\u4EA4\u51FA ${row2[1]} \u7403 ${row2[2]} \u52A9\u653B\u3002`, ev.followDay = day, pushBadge(ev.id));
        }
      else
        ag.outcome = "stayed_put";
    } else if (["captain_split", "press_leak", "youth_challenge", "bonus_dispute"].includes(ag.type) && ag.stage === 1 && ag.awaitingMatches > 0 && (ag.checks.push({ day, opp: oppName, gf, ga, won: gf > ga, lost: gf < ga, played: !!row2, goals: row2?.[1] || 0, assists: row2?.[2] || 0 }), ag.awaitingMatches--, ag.awaitingMatches === 0)) {
      ag.settledDay = day;
      let wonAny = ag.checks.some((x) => x.won), cleanAny = ag.checks.some((x) => x.ga === 0);
      ag.type === "bonus_dispute" ? (ag.outcome = cleanAny ? "clean_sheet" : "conceded", ag.policy === "feature_def" && ga === 0 && (recordClubCash(s2, "\u96F6\u5C01\u8D62\u7403\u5956", -100), ev && (ev.follow = `\u5BF9${oppName}\u5B8C\u6210\u96F6\u5C01\uFF0C\u4FF1\u4E50\u90E8\u53D1\u653E\u96F6\u5C01\u5956 10 \u4E07\uFF01`, ev.followDay = day, addMech(ev, "\u96F6\u5C01\u5956 -10 \u4E07", "neutral"), pushBadge(ev.id)))) : ag.outcome = wonAny ? "rebound_win" : "still_rough";
    }
  }
  for (let bet of L.pendingBets) {
    if (bet.done) continue;
    bet.done = !0;
    let ev = L.history[bet.eventId - 1];
    if (!ev) continue;
    let row2 = playedRows.find((r) => r[0] === bet.a);
    if (bet.kind === "noodle_eggs")
      row2 ? ga === 0 ? (ev.follow = `\u5BF9${oppName}\u96F6\u5C01\uFF01\u9762\u9986\u771F\u7ED9\u5168\u8857\u591A\u52A0\u4E86\u4E00\u4E2A\u86CB\uFF0C\u8001\u677F\u628A${pName(s2, bet.a)}\u7684\u7167\u7247\u8D34\u5728\u6536\u94F6\u53F0\u6B63\u4E2D\uFF1A\u201C\u4ECA\u5929\u4E00\u4E2A\u6CA1\u6F0F\u3002\u201D`, shiftRel(L, s2, ev, bet.a, s2.world.clubs[c].boss, 1)) : ev.follow = `\u5BF9${oppName}\u4E22\u4E86 ${ga} \u7403\u3002\u9762\u9986\u6CA1\u6302\u514D\u8D39\u724C\uFF0C\u4F46\u8001\u677F\u7ED9${pName(s2, bet.a)}\u7897\u91CC\u5077\u5077\u5367\u4E86\u4FE9\u86CB\uFF1A\u201C\u4E00\u4E2A\u7B97\u6211\u7684\uFF0C\u4E00\u4E2A\u7B97\u6559\u7EC3\u538B\u60CA\u3002\u201D` : ev.follow = `\u5BF9${oppName}\uFF0C${pName(s2, bet.a)}\u6CA1\u4E0A\u573A\u3002\u9762\u9986\u8001\u677F\u628A\u9E21\u86CB\u7559\u7ED9\u4E86\u4E0A\u573A\u95E8\u5C06\uFF1A\u201C\u8C01\u5B88\u7684\u7B97\u8C01\u7684\u3002\u201D`;
    else if (bet.kind === "barber_bet")
      row2 ? row2[1] > 0 ? (ev.follow = `\u5BF9${oppName}\u8FDB\u4E86 ${row2[1]} \u7403\uFF01${pName(s2, bet.a)}\u8D5B\u540E\u771F\u5E26\u7740\u5168\u961F\u53BB\u7406\u53D1\u5E97\u5151\u73B0\u4E86\u514D\u5355\uFF0C\u8001\u677F\u8FB9\u526A\u8FB9\u558A\u201C\u4E0B\u573A\u522B\u518D\u8FDB\u4E86\u201D\u3002`, shiftRel(L, s2, ev, bet.a, s2.world.clubs[c].boss, 1)) : ev.follow = `\u5BF9${oppName}\u6CA1\u8FDB\u7403\u3002${pName(s2, bet.a)}\u6234\u7740\u68D2\u7403\u5E3D\u8FDB\u7684\u66F4\u8863\u5BA4\uFF0C\u961F\u53CB\u95EE\u53D1\u578B\u600E\u4E48\u6837\uFF0C\u4ED6\u8BF4\u201C\u81F3\u5C11\u7701\u4E86\u53D1\u80F6\u94B1\u201D\u3002` : ev.follow = `\u5BF9${oppName}\uFF0C${pName(s2, bet.a)}\u6CA1\u4E0A\u573A\u3002\u7406\u53D1\u5E08\u628A\u9884\u7EA6\u5355\u6298\u6210\u7EB8\u98DE\u673A\uFF1A\u201C\u5750\u677F\u51F3\u4E0D\u7B97\u8F93\uFF0C\u4E0B\u56DE\u518D\u6765\u3002\u201D`;
    else if (bet.kind === "rain_umbrella")
      gf > ga ? (ev.follow = `\u5BF9${oppName} ${gf}\u2013${ga} \u8D62\u7403\uFF01\u7EC8\u573A\u540E\u5C0F\u7403\u8FF7\u5728\u901A\u9053\u53E3\u63A5\u8FC7\u7B7E\u6EE1\u540D\u7684\u9EC4\u96E8\u4F1E\uFF0C\u4ED6\u7238\u7B11\u7740\u8BF4\uFF1A\u201C\u4E0B\u573A\u4E3B\u573A\u7684\u7968\u5DF2\u7ECF\u4E70\u597D\u4E86\u3002\u201D`, shiftRel(L, s2, ev, bet.a, s2.world.clubs[c].boss, 1)) : ev.follow = `\u5BF9${oppName} ${gf}\u2013${ga} \u6CA1\u8D62\u3002${pName(s2, bet.a)}\u51FA\u53BB\u8FD8\u4F1E\uFF0C\u5C0F\u5B69\u6446\u6446\u624B\uFF1A\u201C\u518D\u501F\u4F60\u4E00\u573A\uFF0C\u4E0B\u56DE\u8D62\u4E86\u518D\u8FD8\uFF01\u201D`;
    else if (bet.kind === "wedding_match") {
      let scoreText = `${s2.world.clubs[c].name} ${gf}\u2013${ga} ${oppName}`;
      ev.follow = row2 ? `${scoreText}\u3002${pName(s2, bet.a)}\u8D76\u4E0A\u4E86\u6BD4\u8D5B\u5E76\u767B\u573A\u3002` : `${scoreText}\u3002${pName(s2, bet.a)}\u7559\u5728\u5BB6\u4E2D\u529E\u5A5A\u793C\uFF0C\u7F3A\u5E2D\u672C\u573A\u3002`;
    }
    ev.followDay = day, pushBadge(ev.id);
  }
  L.pendingBets = L.pendingBets.filter((b) => !b.done), tryTriggerFocusEvent(L, s2, day, w, f, playedRows, gf, ga, staff);
}
var FOCUS_MILESTONE_CHOICES = {
  3: [
    { code: "finisher", text: "\u7981\u533A\u62A2\u70B9\u7EC8\u7ED3\uFF1A\u628A\u5C04\u95E8\u4E0E\u5934\u7403\u7EC3\u72E0\uFF0C\u8E22\u6CD5\u66F4\u679C\u65AD\u5C04\u95E8" },
    { code: "linkup", text: "\u56DE\u64A4\u505A\u7403\u4E32\u8054\uFF1A\u63D0\u5347\u4F20\u505C\u811A\u6CD5\uFF0C\u8E22\u6CD5\u66F4\u503E\u5411\u56E2\u961F\u4F20\u7403" },
    { code: "dribbler", text: "\u6301\u7403\u7A81\u7834\u6495\u626F\uFF1A\u6253\u78E8\u76D8\u5E26\u4E0E\u5E26\u7403\uFF0C\u6562\u4E8E\u4E00\u5BF9\u4E00\u5355\u6311" }
  ],
  2: [
    { code: "playmaker", text: "\u638C\u63A7\u8282\u594F\u53D1\u724C\uFF1A\u4E13\u6CE8\u4F20\u7403\u4E0E\u505C\u7403\uFF0C\u6210\u4E3A\u4E2D\u573A\u8282\u62CD\u5668" },
    { code: "boxrunner", text: "\u540E\u63D2\u4E0A\u51B2\u51FB\u7981\u533A\uFF1A\u5F3A\u5316\u5C04\u95E8\u4E0E\u8DD1\u52A8\uFF0C\u66F4\u79EF\u6781\u524D\u63D2\u62A2\u70B9" },
    { code: "destroyer", text: "\u4E2D\u573A\u626B\u8361\u786C\u62E6\u622A\uFF1A\u63D0\u5347\u62A2\u65AD\u4E0E\u4F53\u80FD\uFF0C\u79EF\u6781\u4E0A\u62A2\u538B\u8FEB" }
  ],
  1: [
    { code: "stopper", text: "\u6B63\u9762\u5355\u9632\u4E0E\u5236\u7A7A\uFF1A\u7EC3\u5F3A\u62A2\u65AD\u3001\u8EAB\u4F53\u4E0E\u5934\u7403\uFF0C\u8E22\u6CD5\u66F4\u786C\u6717" },
    { code: "ballplay", text: "\u51B7\u9759\u5361\u4F4D\u4E0E\u51FA\u7403\uFF1A\u6253\u78E8\u4F20\u7403\u4E0E\u505C\u7403\uFF0C\u51CF\u5C11\u76F2\u76EE\u5192\u9669" },
    { code: "wingback", text: "\u8FB9\u8DEF\u5F80\u8FD4\u63D2\u4E0A\uFF1A\u62C9\u6EE1\u8DD1\u52A8\u4E0E\u4F53\u80FD\uFF0C\u52A9\u653B\u524D\u63D2\u66F4\u575A\u51B3" }
  ],
  0: [
    { code: "shotstop", text: "\u95E8\u7EBF\u6781\u9650\u6251\u6551\uFF1A\u7CBE\u4FEE\u5B88\u95E8\u53CD\u5E94\u4E0E\u811A\u4E0B\u505C\u7403" },
    { code: "command", text: "\u9632\u7A7A\u7EDF\u6CBB\u4E0E\u6297\u538B\uFF1A\u63D0\u5347\u8EAB\u4F53\u5BF9\u6297\u4E0E\u5927\u5FC3\u810F\u7CBE\u795E" },
    { code: "sweep", text: "\u540E\u573A\u51B7\u9759\u51FA\u7403\uFF1A\u6253\u78E8\u4F20\u505C\u80FD\u529B\uFF0C\u51FA\u7403\u66F4\u7A33\u5065" }
  ]
};
function emitFocusEvent(L, s2, day, uid, kind, ctx, staff) {
  let p = s2.world.people[uid];
  if (!p) return null;
  let g = group2(p), id2 = L.serial + 1, arc, title, lines, choices;
  if (kind === "shine") {
    arc = "focus:shine", title = "\u91CD\u70B9\u57F9\u517B \xB7 \u9AD8\u5149\u540E\u7684\u987F\u609F";
    let statLine = ctx.goals > 0 ? `\u8FDB ${ctx.goals} \u7403` : ctx.assists > 0 ? `\u9001\u51FA ${ctx.assists} \u6B21\u52A9\u653B` : "\u96F6\u5C01\u5BF9\u624B";
    lines = [
      `\u5BF9${ctx.oppName}\u521A${statLine}\uFF0C${p.name}\u8D5B\u540E\u52A0\u7EC3\u5B8C\u4E3B\u52A8\u6572\u5F00\u529E\u516C\u5BA4\u95E8\uFF0C\u773C\u91CC\u53D1\u7740\u5149\u3002`,
      `${p.name}\uFF1A\u201C\u6559\u7EC3\uFF0C\u8FD9\u7B14\u4E13\u9879\u57F9\u517B\u8D39\u6CA1\u767D\u82B1\uFF01\u6211\u611F\u89C9\u8E22\u7403\u7684\u7A97\u6237\u7EB8\u5FEB\u6345\u7834\u4E86\uFF0C\u63A5\u4E0B\u6765\u8FD9\u6BB5\u60A8\u6700\u60F3\u8BA9\u6211\u51B2\u54EA\u4E00\u9879\uFF1F\u201D`
    ], choices = [
      { code: "push_peak", text: "\u628A\u672C\u4F4D\u7F6E\u6700\u62FF\u624B\u7684\u4E3B\u9879\u518D\u5F80\u4E0A\u9876\u4E00\u683C\uFF08\u540C\u6B65\u5F3A\u5316\u5BF9\u5E94\u7403\u98CE\uFF09" },
      { code: "allround", text: "\u8D81\u72B6\u6001\u6B63\u70ED\u8865\u9F50\u57FA\u672C\u529F\uFF08\u4F20\u505C\u4E0E\u8DD1\u52A8\u4F53\u80FD\u7A33\u6B65\u63D0\u5347\uFF09" },
      { code: "signature", text: "\u653E\u624B\u51B2\u51FB\u4E2A\u4EBA\u62DB\u724C\u7EDD\u6D3B\uFF08\u9AD8\u6982\u7387\u9886\u609F\u672C\u4F4D\u7F6E\u62DB\u724C\u7279\u6280\uFF09" }
    ];
  } else kind === "slump" ? (arc = "focus:slump", title = "\u91CD\u70B9\u57F9\u517B \xB7 \u9006\u98CE\u91CC\u7684\u6DEC\u70BC", lines = [
    `\u5BF9${ctx.oppName}\uFF08${ctx.gf}\u2013${ctx.ga}\uFF09\u7403\u961F\u5931\u5229\uFF0C\u88AB\u91CD\u70B9\u57F9\u517B\u7684${p.name}\u5168\u573A\u54D1\u706B\uFF0C\u8D5B\u540E\u8BC4\u8BBA\u533A\u5168\u662F\u8D28\u7591\u201C\u8FD9\u94B1\u82B1\u503C\u4E86\u5417\u201D\u3002`,
    "\u4ED6\u4F4E\u7740\u5934\u5750\u5728\u7406\u7597\u5E8A\u8FB9\u6CA1\u542D\u58F0\u3002\u4F5C\u4E3A\u529B\u4E3B\u57F9\u517B\u4ED6\u7684\u4E3B\u5E05\uFF0C\u4F60\u600E\u4E48\u8868\u6001\uFF1F"
  ], choices = [
    { code: "shield", text: "\u516C\u5F00\u62A4\u77ED\u66FF\u4ED6\u625B\u96F7\uFF0C\u660E\u786E\u4E0B\u573A\u7EE7\u7EED\u4FE1\u4ED6\uFF08\u6297\u538B\u7CBE\u795E +1\uFF0C\u98CE\u8BC4\u5347\u6E29\uFF09" },
    { code: "tough_love", text: "\u5173\u8D77\u95E8\u4E25\u5389\u6572\u6253\u5E76\u52A0\u7EC3\u8DD1\u52A8\u4F53\u80FD\uFF08\u4F53\u80FD/\u8DD1\u52A8 +1\uFF0C\u53E3\u7891\xB7\u94C1\u8155 +1\uFF09" },
    { code: "calm_tape", text: "\u966A\u4ED6\u5355\u72EC\u62C6\u89E3\u5931\u8BEF\u5F55\u50CF\uFF0C\u5148\u628A\u57FA\u672C\u529F\u4E0E\u7EAA\u5F8B\u7A33\u4F4F" }
  ]) : (arc = "focus:milestone", title = "\u91CD\u70B9\u57F9\u517B \xB7 \u5B9E\u6218\u5F00\u7A8D", lines = [
    `\u5728\u4E13\u9879\u57F9\u517B\u4FDD\u969C\u4E0B\uFF0C${p.name}\u672C\u5B63\u5DF2\u5B9E\u6218\u767B\u573A ${ctx.apps} \u573A\uFF0C\u4F53\u683C\u4E0E\u6BD4\u8D5B\u611F\u89C9\u8089\u773C\u53EF\u89C1\u5730\u4E0D\u4E00\u6837\u4E86\u3002`,
    `${p.name}\uFF1A\u201C\u6559\u7EC3\uFF0C\u73B0\u5728\u8E22\u6BD4\u8D5B\u6BD4\u521A\u4E0A\u961F\u65F6\u4ECE\u5BB9\u591A\u4E86\u3002\u6211\u60F3\u8BF7\u60A8\u62CD\u677F\uFF0C\u63A5\u4E0B\u6765\u6211\u91CD\u70B9\u5F80\u54EA\u6761\u8DEF\u5B50\u957F\uFF1F\u201D`
  ], choices = FOCUS_MILESTONE_CHOICES[g] || FOCUS_MILESTONE_CHOICES[2]);
  let full2 = {
    id: id2,
    year: s2.season,
    day,
    c: s2.club,
    k: "\u57F9\u517B",
    kind: "focus",
    arc,
    title,
    recall: "",
    contextText: "",
    a: uid,
    aName: p.name,
    b: staff.coach,
    bName: pName(s2, staff.coach),
    u: staff.assistant,
    role: "\u91CD\u70B9\u57F9\u517B \xB7 \u4E13\u5C5E\u70B9\u62E8",
    actors: [uid, staff.coach],
    lines,
    choices: choices.map((x) => x.text),
    choiceCodes: choices.map((x) => x.code),
    payload: { posGroup: g, oppName: ctx.oppName },
    effects: [],
    answer: null,
    answerIndex: null,
    result: "",
    follow: "",
    followDay: null,
    reviewContract: !1,
    stamp: `\u7B2C ${s2.season} \u5B63 \xB7 \u91CD\u70B9\u57F9\u517B`,
    fixture: s2.world.clubs[s2.club].name
  };
  return L.people[uid] = { ...L.people[uid] || {}, name: p.name }, L.queue.push(full2), full2;
}
function tryTriggerFocusEvent(L, s2, day, w, f, playedRows, gf, ga, staff) {
  let focus = s2.focusTraining;
  if (!focus || !playedRows?.length) return null;
  let c = s2.club, oppId = f.home === c ? f.away : f.home, oppName = s2.world.clubs[oppId]?.name || "\u5BF9\u624B", staffLvl = s2.world.clubs[c].staff?.[2]?.level || 1, step1 = staffLvl >= 7 ? 4 : 5, step2 = staffLvl >= 7 ? 9 : 11;
  for (let [uid, slot2] of Object.entries(focus)) {
    if (!slot2 || (slot2.events || 0) >= 2) continue;
    let row2 = playedRows.find((r) => r[0] === uid);
    if (!row2) continue;
    let p = s2.world.people[uid];
    if (!p) continue;
    slot2.types ??= [];
    let goals = row2[1] || 0, assists = row2[2] || 0, isShine = !slot2.types.includes("shine") && (goals > 0 || assists > 0 || group2(p) <= 1 && ga === 0), isSlump = !slot2.types.includes("slump") && (slot2.apps || 0) >= 2 && gf < ga && goals === 0 && assists === 0, isMilestone = (slot2.apps || 0) >= ((slot2.events || 0) === 0 ? step1 : step2), kind = isShine ? "shine" : isSlump ? "slump" : isMilestone ? "milestone" : null;
    if (kind)
      return slot2.events = (slot2.events || 0) + 1, slot2.types.push(kind), (L.pendingFocus ??= []).push({ uid, kind, ctx: { oppName, gf, ga, goals, assists, apps: slot2.apps || 0 }, fireDay: day + 1 }), !0;
  }
  return null;
}
function weakestPositionGroup(s2, club2) {
  let squad = roster(s2, club2), best = { grp: 2, avg: 999, worstStarter: null };
  for (let grp of [1, 2, 3]) {
    let members = squad.filter((p) => group2(p) === grp);
    if (!members.length) continue;
    let avg = members.reduce((acc, p) => acc + rating(p), 0) / members.length;
    if (avg < best.avg) {
      let sorted = [...members].sort((x, y) => rating(x) - rating(y));
      best = { grp, avg, worstStarter: sorted[0] };
    }
  }
  return best;
}
function emitEvent(L, s2, spec) {
  let full2 = {
    id: L.serial + 1,
    year: s2.season,
    day: spec.day,
    c: s2.club,
    k: spec.k || (spec.choices?.length ? "\u51B3\u5B9A" : "\u624B\u8BB0"),
    kind: spec.kind,
    arc: spec.arc || null,
    title: spec.title,
    recall: spec.recall || "",
    contextText: spec.recall || "",
    a: spec.a,
    aName: pName(s2, spec.a),
    b: spec.b || null,
    bName: spec.b ? pName(s2, spec.b) : null,
    u: spec.u || s2.world.clubs[s2.club].staff[0]?.id,
    role: spec.role || "\u66F4\u8863\u5BA4",
    actors: (spec.actors || [spec.a, spec.b]).filter(Boolean),
    lines: spec.lines,
    choices: (spec.choices || []).map((c) => typeof c == "string" ? c : c.text),
    choiceCodes: (spec.choices || []).map((c) => typeof c == "string" ? c : c.code),
    payload: spec.payload || null,
    effects: [],
    answer: null,
    answerIndex: null,
    result: "",
    follow: "",
    followDay: null,
    reviewContract: !!spec.reviewContract,
    stamp: `\u7B2C ${s2.season} \u5B63 \xB7 ${spec.role || "\u7403\u961F\u65E5\u5E38"}`,
    fixture: s2.world.clubs[s2.club].name
  };
  for (let pid of full2.actors)
    s2.world.people[pid] && (L.people[pid] = { ...L.people[pid] || {}, name: s2.world.people[pid].name });
  return L.lastEventDay = spec.day, full2.choices.length > 0 ? (L.queue.push(full2), L.seasonDecisions++, L.lastDecisionDay = spec.day) : (L.stage = full2, L.seasonShorts++, L.lastShortDay = spec.day), full2;
}
function applyChoice(L, s2, e, idx) {
  let staff = ensureStaffEntities(s2, L), code = e.choiceCodes?.[idx] || "", x = e.aName || pName(s2, e.a), y = e.bName || (e.b ? pName(s2, e.b) : "\u961F\u53CB"), tA = playerTraits(s2, e.a), R = rng(s2.world.seed, "res", e.year, e.day, e.id, code), pl = e.payload || {}, boardName = pName(s2, staff.board), docName = pName(s2, staff.doctor), fanName = pName(s2, staff.fan), a = e.a, b = e.b;
  if (!e.choices.length) {
    for (let [u, v, d] of pl.autoRel || []) shiftRel(L, s2, e, u, v, d);
    return pl.autoLedger && addLedger(L, pl.autoLedger.pid, { year: s2.season, day: e.day, ...pl.autoLedger.entry, eventId: e.id }), "\u5DF2\u6536\u5F55\u5728\u6267\u6559\u624B\u8BB0\u3002";
  }
  switch (e.arc) {
    case "seat_fight:s1":
    case "seat_fight:s1_scarred":
      return code === "let_exit" ? (s2.world.contracts[a] && (s2.world.contracts[a].leaveAtEnd = !0), `${x}\u51B7\u7740\u8138\u70B9\u5934\uFF1A\u201C\u597D\uFF0C\u4E0D\u7528\u518D\u4E92\u76F8\u6F14\u620F\u4E86\uFF0C\u5B63\u672B\u6211\u8D70\u3002\u201D`) : code === "hard_dismiss" ? (shiftRel(L, s2, e, a, staff.coach, -1), addLedger(L, a, { year: s2.season, day: e.day, tag: "want_out", who: staff.coach, detail: "\u518D\u6B21\u8BA8\u51FA\u573A\u88AB\u5F3A\u786C\u56DE\u7EDD", eventId: e.id }), s2.world.contracts[a] && (s2.world.contracts[a].leaveAtEnd = !0), `${x}\u6454\u95E8\u79BB\u5F00\uFF0C\u4E0B\u5348\u5C31\u8BA9\u7ECF\u7EAA\u4EBA\u7ED9\u4FF1\u4E50\u90E8\u53D1\u4E86\u5B63\u672B\u79BB\u961F\u51FD\u3002`) : (L.agendas.push({
        type: "seat_fight",
        stage: 1,
        a,
        b,
        startDay: e.day,
        policy: code,
        policyLabel: e.answer,
        stage1EventId: e.id,
        awaitingMatches: 2,
        checks: [],
        outcome: null,
        settledDay: null,
        done: !1
      }), code === "promise" ? `${x}\u8BB0\u4E0B\u4E86\u7EA6\u5B9A\uFF1A\u201C\u4E24\u573A\u4E4B\u5185\uFF0C\u66FF\u8865\u4E5F\u7B97\u2014\u2014\u6211\u76EF\u7740\u540D\u5355\u7B49\u60A8\u3002\u201D` : code === "honest_no" ? (addLedger(L, a, { year: s2.season, day: e.day, tag: "honest_no", who: b, detail: `\u7B2C ${s2.season} \u5B63\u6559\u7EC3\u5766\u767D\u4E0D\u753B\u51FA\u573A\u5927\u997C\uFF0C\u8BB2\u6E05\u4E86\u8F6E\u6362\u6807\u51C6`, eventId: e.id }), `${x}\u76B1\u4E86\u76B1\u7709\uFF0C\u4F46\u8FD8\u662F\u63A5\u53D7\u4E86\u76F4\u767D\u8BDD\uFF1A\u201C\u884C\uFF0C\u60A8\u4E0D\u54C4\u6211\uFF0C\u6211\u62FF\u8BAD\u7EC3\u8868\u73B0\u8BF4\u8BDD\u3002\u201D`) : code === "confront_apology" ? (repairLedger(L, a, "broken_promise"), `${x}\u6CA1\u518D\u62CD\u684C\u5B50\uFF1A\u201C\u884C\uFF0C\u770B\u63A5\u4E0B\u6765\u4E24\u573A\u600E\u4E48\u6392\u5427\u3002\u201D`) : `${x}\u548C${y}\u4E00\u5757\u53BB\u4E86\u5F55\u50CF\u5BA4\uFF0C\u4E24\u4EBA\u7EA6\u5B9A\u8C01\u4E5F\u4E0D\u85CF\u79C1\u3002`);
    case "seat_fight:broken_confront": {
      let ally = pl.ally, allyName = ally ? pName(s2, ally) : null;
      return code === "own_mistake" ? tA.obey >= 0 || rel54(s2, a, staff.coach) >= 0 ? (repairLedger(L, a, "broken_promise"), addLedger(L, a, { year: s2.season, day: e.day, tag: "apology_noted", who: staff.coach, detail: "\u6559\u7EC3\u5F53\u9762\u627F\u8BA4\u5931\u7EA6\uFF0C\u6682\u672A\u5F7B\u5E95\u7FFB\u8138", eventId: e.id }), shiftRel(L, s2, e, a, staff.coach, 1), `${x}\u76EF\u7740\u4F60\u770B\u4E86\u51E0\u79D2\uFF0C\u628A\u540D\u5355\u6298\u8D77\u6765\u585E\u56DE\u53E3\u888B\uFF1A\u201C\u884C\uFF0C\u81F3\u5C11\u60A8\u6CA1\u62FF\u8BDD\u6577\u884D\u6211\u3002\u4F46\u4E0B\u56DE\u6211\u53EA\u770B\u5B9E\u9645\u540D\u5355\u3002\u201D`) : `${x}\u6CA1\u63A5\u4F60\u7684\u53F0\u9636\uFF1A\u201C\u9053\u6B49\u6211\u6536\u4E0B\uFF0C\u53EF\u6211\u8FD8\u662F\u8BB0\u7740\u8FD9\u7B14\u8D26\u3002\u201D\u4ED6\u63A8\u95E8\u8D70\u4E86\u51FA\u53BB\u3002` : code === "hardline" ? (shiftRel(L, s2, e, a, staff.coach, -1), ally && shiftRel(L, s2, e, ally, staff.coach, -1), addLedger(L, a, { year: s2.season, day: e.day, tag: "want_out", who: staff.coach, detail: "\u5931\u7EA6\u540E\u6559\u7EC3\u5F3A\u786C\u538B\u4E0B\uFF0C\u5F7B\u5E95\u52A8\u4E86\u79BB\u961F\u5FC3\u601D", eventId: e.id }), s2.world.contracts[a] && (s2.world.contracts[a].leaveAtEnd = !0), `${x}\u51B7\u7B11\u4E00\u58F0\uFF1A\u201C\u660E\u767D\u4E86\uFF0C\u539F\u6765\u627F\u8BFA\u53EA\u662F\u5BA2\u5957\u8BDD\u3002\u201D\u5F53\u5929\u4E0B\u5348\uFF0C\u4ED6\u901A\u8FC7\u7ECF\u7EAA\u4EBA\u5411\u8463\u4E8B\u957F${boardName}\u9012\u4E86\u5B63\u672B\u79BB\u961F\u610F\u5411\u3002${allyName ? `\u8FDE${allyName}\u8FD9\u4E24\u5929\u8BAD\u7EC3\u4E5F\u6C89\u9ED8\u4E86\u4E0D\u5C11\u3002` : ""}`) : (addLedger(L, a, { year: s2.season, day: e.day, tag: "exit_agreed", who: staff.coach, detail: "\u5931\u7EA6\u540E\u53CC\u65B9\u8C08\u59A5\u5B63\u672B\u653E\u884C", eventId: e.id }), s2.world.contracts[a] && (s2.world.contracts[a].leaveAtEnd = !0), `${x}\u53CD\u800C\u677E\u4E86\u53E3\u6C14\uFF1A\u201C\u597D\uFF0C\u75DB\u5FEB\u3002\u5269\u4E0B\u8FD9\u51E0\u8F6E\u6211\u804C\u4E1A\u8E22\u5B8C\uFF0C\u590F\u5929\u54B1\u4EEC\u597D\u805A\u597D\u6563\u3002\u201D`);
    }
    case "seat_fight:kept_one":
      return code === "real_review" ? (shiftRel(L, s2, e, a, staff.coach, 1), `${x}\u628A\u4F60\u6307\u51FA\u7684\u4E24\u4E2A\u753B\u9762\u8BB0\u5728\u624B\u673A\u91CC\uFF1A\u201C\u884C\uFF0C\u6709\u5177\u4F53\u6BDB\u75C5\u5C31\u597D\u529E\uFF0C\u4E0B\u56DE\u6211\u6539\u7ED9\u60A8\u770B\u3002\u201D`) : (shiftRel(L, s2, e, a, b, tA.tough > 0 ? -1 : 1), `\u8BAD\u7EC3\u52A0\u8D5B\u706B\u836F\u5473\u5341\u8DB3\uFF0C\u8FDE\u573A\u8FB9\u66FF\u8865\u90FD\u56F4\u8FC7\u6765\u770B\u3002${x}\u4E0B\u573A\u65F6\u5598\u7740\u6C14\u5BF9\u4F60\u8BF4\uFF1A\u201C\u8FD9\u6837\u8F93\u4E86\u6211\u4E5F\u670D\u6C14\u3002\u201D`);
    case "seat_fight:honest_pushback":
      return code === "explain_tactics" ? (shiftRel(L, s2, e, a, staff.coach, 1), addLedger(L, a, { year: s2.season, day: e.day, tag: "respected_standard", who: b, detail: "\u6559\u7EC3\u4E0D\u753B\u997C\u4F46\u8BB2\u6E05\u6218\u672F\u6807\u51C6\uFF0C\u670D\u6C14\u63A5\u53D7\u8F6E\u6362", eventId: e.id }), `${x}\u70B9\u70B9\u5934\uFF1A\u201C\u539F\u6765\u60A8\u770B\u7684\u662F\u51FA\u7403\u548C\u7AD9\u4F4D\u9009\u62E9\u3002\u884C\uFF0C\u6211\u5FC3\u91CC\u6709\u5E95\u4E86\uFF0C\u4E0D\u767D\u7EC3\u3002\u201D`) : (b && shiftRel(L, s2, e, a, b, 1), `${x}\u548C${y}\u5728\u8BAD\u7EC3\u91CC\u8F83\u8DB3\u4E86\u52B2\uFF0C\u8E22\u5B8C\u53CD\u5012\u52FE\u7740\u80A9\u53BB\u559D\u6C34\u3002${x}\u51B2\u4F60\u6446\u6446\u624B\uFF1A\u201C\u4E0D\u7BA1\u4E0B\u573A\u8C01\u4E0A\uFF0C\u81F3\u5C11\u8FD9\u56DE\u516C\u5E73\u3002\u201D`);
    case "recruit_push:s1":
      return L.agendas.push({
        type: "recruit_push",
        stage: 1,
        a,
        b,
        weakGroup: pl.weakGroup,
        startDay: e.day,
        policy: code,
        policyLabel: e.answer,
        stage1EventId: e.id,
        awaitingMatches: 2,
        checks: [],
        outcome: null,
        settledDay: null,
        done: !1
      }), code === "back_recruit" ? (L.recruitGoal = {
        group: pl.weakGroup,
        posLabel: POS_NAME[pl.weakGroup],
        askedBy: a,
        askedByName: x,
        startSeason: s2.season,
        startDay: e.day,
        eventId: e.id,
        fulfilled: !1
      }, addMech(e, `\u5DF2\u767B\u8BB0\u8865\u5F3A\u76EE\u6807\uFF1A${POS_NAME[pl.weakGroup]}`, "good"), shiftRel(L, s2, e, a, staff.coach, 1), shiftRel(L, s2, e, a, b, -1), `${x}\u677E\u4E86\u53E3\u6C14\uFF1A\u201C\u6211\u5C31\u6015\u4FF1\u4E50\u90E8\u6EE1\u8DB3\u73B0\u72B6\u3002\u201D\u4F46\u6CA1\u8FC7\u534A\u5929\uFF0C\u98CE\u58F0\u8FD8\u662F\u98D8\u8FDB\u4E86${y}\u8033\u6735\u91CC\u3002`) : code === "protect_mate" ? (shiftRel(L, s2, e, b, staff.coach, 1), shiftRel(L, s2, e, a, staff.coach, -1), addLedger(L, b, { year: s2.season, day: e.day, tag: "backed_by_coach", who: a, detail: `\u961F\u53CB\u8981\u6C42\u8865\u5F3A${POS_NAME[pl.weakGroup]}\u65F6\u4E3B\u6559\u7EC3\u5F53\u9762\u62A4\u4F4F\u4E86\u81EA\u5DF1`, eventId: e.id }), `${x}\u6487\u4E86\u6487\u5634\uFF1A\u201C\u884C\uFF0C\u60A8\u62A4\u77ED\u6211\u7406\u89E3\u3002\u63A5\u4E0B\u6765\u4E24\u573A\u54B1\u4EEC\u770B\u79EF\u5206\u699C\u8BF4\u8BDD\u3002\u201D`) : `${x}\u548C${y}\u5728\u6218\u672F\u677F\u524D\u5435\u4E86\u5341\u5206\u949F\uFF0C\u6700\u540E\u771F\u627E\u51FA\u4E24\u6761\u534F\u9632\u8865\u4F4D\u7684\u529E\u6CD5\u3002`;
    case "recruit_push:target_confronts":
      return code === "reassure_compete" ? (shiftRel(L, s2, e, a, staff.coach, 1), `${x}\u547C\u4E86\u53E3\u6C14\uFF1A\u201C\u53EA\u8981\u4E0D\u662F\u63D0\u524D\u628A\u6211\u5224\u6B7B\u5211\uFF0C\u6765\u8C01\u6211\u90FD\u6562\u8DDF\u4ED6\u62A2\u4E3B\u529B\u3002\u201D`) : (shiftRel(L, s2, e, a, staff.coach, -1), addLedger(L, a, { year: s2.season, day: e.day, tag: "felt_replaceable", who: b, detail: `\u4E3B\u6559\u7EC3\u516C\u5F00\u8BA4\u53EF\u8865\u5F3A${POS_NAME[pl.weakGroup]}\uFF0C\u611F\u5230\u968F\u65F6\u4F1A\u88AB\u66FF\u4EE3`, eventId: e.id }), `${x}\u51B7\u51B7\u70B9\u5934\uFF1A\u201C\u884C\uFF0C\u8BDD\u8BF4\u5230\u8FD9\u4EFD\u4E0A\u6211\u4E5F\u660E\u767D\u4E86\u3002\u5408\u540C\u5230\u671F\u65F6\u5927\u5BB6\u5404\u81EA\u9009\u8DEF\u3002\u201D`);
    case "recruit_push:board_pressure":
      return code === "defend_authority" ? (shiftRel(L, s2, e, a, staff.coach, -1), addLedger(L, a, { year: s2.season, day: e.day, tag: "recruit_dismissed", who: staff.board, detail: "\u5EFA\u8A00\u5F15\u63F4\u5E76\u8D8A\u7EA7\u53CD\u6620\u540E\u88AB\u4E3B\u6559\u7EC3\u5F3A\u786C\u9876\u56DE", eventId: e.id }), `${boardName}\u6743\u8861\u4E86\u4E00\u4E0B\uFF1A\u201C\u884C\uFF0C\u7528\u4EBA\u6211\u542C\u4E3B\u6559\u7EC3\u7684\u3002\u201D\u4F46${x}\u5F97\u77E5\u540E\uFF0C\u5728\u66F4\u8863\u5BA4\u5F7B\u5E95\u6536\u8D77\u4E86\u8BDD\u5934\u3002`) : (pl.weakGroup != null && (L.recruitGoal = {
        group: pl.weakGroup,
        posLabel: POS_NAME[pl.weakGroup],
        askedBy: a,
        askedByName: x,
        startSeason: s2.season,
        startDay: e.day,
        eventId: e.id,
        fulfilled: !1
      }, addMech(e, `\u5DF2\u767B\u8BB0\u8865\u5F3A\u76EE\u6807\uFF1A${POS_NAME[pl.weakGroup]}`, "good")), shiftRel(L, s2, e, a, staff.coach, 1), `${boardName}\u8BB0\u4E0B\u4E86\u4F4D\u7F6E\u9700\u6C42\u3002${x}\u79C1\u4E0B\u7ED9\u4F60\u53D1\u4E86\u6761\u6D88\u606F\uFF1A\u201C\u6211\u4E0D\u662F\u9488\u5BF9\u961F\u53CB\uFF0C\u53EA\u662F\u771F\u60F3\u5E2E\u7403\u961F\u5F80\u4E0A\u51B2\u3002\u201D`);
    case "staff_clash:s1":
      return L.agendas.push({
        type: "staff_clash",
        stage: 1,
        sub: pl.sub,
        a,
        b,
        startDay: e.day,
        policy: code,
        policyLabel: e.answer,
        stage1EventId: e.id,
        awaitingMatches: 1,
        checks: [],
        outcome: null,
        settledDay: null,
        done: !1
      }), code === "back_staff" ? (shiftRel(L, s2, e, b, staff.coach, 1), shiftRel(L, s2, e, a, staff.coach, -1), pl.sub === "doctor" && addMech(e, `\u5F85\u5C65\u7EA6\uFF1A\u4E0B\u573A\u8BA9${x}\u8F6E\u4F11`, "neutral"), `${x}\u6C14\u9F13\u9F13\u5730\u62CE\u7740\u978B\u53BB\u4E86\u573A\u8FB9\uFF0C\u4E34\u8D70\u4E22\u4E0B\u4E00\u53E5\uFF1A\u201C\u884C\uFF0C\u4F60\u4EEC\u4E13\u4E1A\uFF0C\u90A3\u4E0B\u573A\u8F93\u4E86\u522B\u627E\u6211\u3002\u201D`) : code === "back_player" ? (shiftRel(L, s2, e, a, staff.coach, 1), shiftRel(L, s2, e, b, staff.coach, -1), addLedger(L, a, { year: s2.season, day: e.day, tag: "backed_vs_staff", who: b, detail: `\u4E0E${pl.sub === "doctor" ? "\u961F\u533B" : "\u52A9\u6559"}\u51B2\u7A81\u65F6\u6559\u7EC3\u7AD9\u4E86\u81EA\u5DF1\u8FD9\u8FB9`, eventId: e.id }), `${y}\u6CA1\u518D\u591A\u8BF4\uFF0C\u53EA\u5728\u8BB0\u5F55\u672C\u4E0A\u753B\u4E86\u4E2A\u5708\uFF1A\u201C\u884C\uFF0C\u4E0B\u573A\u8E22\u5B8C\u54B1\u4EEC\u770B\u7ED3\u679C\u3002\u201D`) : `${x}\u4E00\u53E3\u7B54\u5E94\uFF1A\u201C\u6210\u4EA4\uFF01\u4E0B\u573A\u6211\u8981\u662F\u6389\u94FE\u5B50\uFF0C\u961F\u91CC\u600E\u4E48\u7F5A\u6211\u90FD\u8BA4\u3002\u201D`;
    case "staff_clash:staff_vindicated":
      return code === "restore_staff" ? (shiftRel(L, s2, e, b, staff.coach, 1), shiftRel(L, s2, e, a, b, tA.obey >= 0 ? 1 : -1), `${y}\u795E\u8272\u7F13\u548C\u4E86\u4E9B\u3002${x}\u70B9\u70B9\u5934\uFF1A\u201C\u884C\uFF0C\u4E0B\u56DE\u8F6E\u5230\u8BE5\u542C\u4ED6\u7684\uFF0C\u6211\u95ED\u5634\u7167\u505A\u3002\u201D`) : `${x}\u62AC\u5934\u770B\u4E86\u4F60\u4E00\u773C\uFF0C\u4E3B\u52A8\u53BB\u627E${y}\u62FF\u4E86\u65B9\u6848\uFF1A\u201C\u521A\u624D\u7B97\u6211\u51B2\u52A8\uFF0C\u522B\u8DDF\u6559\u7EC3\u7F6E\u6C14\u4E86\u3002\u201D`;
    case "drought_pact:s1":
      return L.agendas.push({
        type: "drought_pact",
        stage: 1,
        a,
        b,
        startDay: e.day,
        policy: code,
        policyLabel: e.answer,
        stage1EventId: e.id,
        awaitingMatches: 2,
        checks: [],
        outcome: null,
        settledDay: null,
        done: !1
      }), code === "assist_metric" ? `${x}\u773C\u775B\u4EAE\u4E86\u4E00\u4E0B\uFF1A\u201C\u52A9\u653B\u4E5F\u7B97\u6570\uFF1F\u884C\uFF0C\u90A3\u60A8\u8BF4\u8BDD\u7B97\u8BDD\uFF0C\u6211\u5148\u628A\u7403\u5582\u8212\u670D\u4E86\u3002\u201D` : code === "goal_metric" ? `${x}\u54AC\u4E86\u54AC\u7259\uFF1A\u201C\u884C\uFF0C\u6211\u81EA\u5DF1\u625B\uFF0C\u8FDB\u4E0D\u4E86\u7403\u6211\u8BA4\u9A82\u3002\u201D` : `${y}\u62C9\u7740${x}\u76F4\u63A5\u5954\u4E86\u7403\u573A\uFF1A\u201C\u8D70\uFF0C\u5148\u7ED9\u4F60\u5582\u5341\u4E2A\u7A7A\u95E8\u627E\u627E\u542C\u7F51\u54CD\u7684\u611F\u89C9\u3002\u201D`;
    case "drought_pact:still_dry":
      return code === "trust_him" ? (shiftRel(L, s2, e, a, staff.coach, tA.mental >= 6 ? 1 : -1), `${x}\u6DF1\u5438\u4E00\u53E3\u6C14\uFF1A\u201C\u884C\uFF0C\u60A8\u6562\u63A5\u7740\u8D4C\u6211\uFF0C\u6211\u5C31\u6562\u63A5\u7740\u8981\u7403\u3002\u201D`) : `${x}\u660E\u663E\u677E\u5F1B\u4E86\u4E0B\u6765\uFF1A\u201C\u8C22\u8C22\u6559\u7EC3\u6CA1\u903C\u6211\u786C\u625B\uFF0C\u6211\u5148\u628A\u4F20\u7403\u548C\u8DD1\u4F4D\u627E\u56DE\u6765\u3002\u201D`;
    case "veteran_crossroad:s1":
      return L.agendas.push({
        type: "veteran_crossroad",
        stage: 1,
        a,
        b,
        startDay: e.day,
        policy: code,
        policyLabel: e.answer,
        stage1EventId: e.id,
        awaitingMatches: 2,
        checks: [],
        outcome: null,
        settledDay: null,
        done: !1
      }), code === "back_vet" ? (shiftRel(L, s2, e, a, staff.coach, 1), shiftRel(L, s2, e, b, staff.coach, -1), recordRep(s2, { youth: -1, kind: 1 }, { author: "\u66F4\u8863\u5BA4\u89C2\u5BDF", tag: "\u501A\u91CD\u8001\u5C06", uid: a, club: s2.club, text: `\u3010\u7A33\u4F4F\u8001\u81E3\u3011\u9762\u5BF9\u65B0\u8001\u4EA4\u66FF\uFF0C\u4E3B\u5E05\u529B\u633A\u8001\u5C06${x}\u5750\u7A33\u4E3B\u529B\u3002` }), addMech(e, `\u5F85\u5C65\u7EA6\uFF1A2 \u573A\u5185\u4FDD${x}\u4E3B\u529B`, "neutral"), `${x}\u62CD\u4E86\u62CD\u80F8\u53E3\uFF1A\u201C\u653E\u5FC3\uFF0C\u53EA\u8981\u6211\u8FD8\u5728\u573A\u4E0A\uFF0C\u8FD9\u6761\u7EBF\u584C\u4E0D\u4E86\u3002\u201D`) : code === "pair_handover" ? (recordRep(s2, { trust: 1 }), addMech(e, "\u5F85\u5C65\u7EA6\uFF1A2 \u573A\u5185\u4E24\u4EBA\u5404\u51FA\u573A", "neutral"), `${x}\u51B2${y}\u62DB\u4E86\u62DB\u624B\uFF1A\u201C\u8D70\u5427\uFF0C\u5148\u53BB\u628A\u4E0B\u573A\u5BF9\u624B\u7684\u4E2D\u8DEF\u4E60\u60EF\u753B\u4E00\u904D\u3002\u201D`) : (shiftRel(L, s2, e, a, staff.coach, pl.proudVet ? -1 : 0), shiftRel(L, s2, e, b, staff.coach, 1), recordRep(s2, { youth: 2 }, { author: "\u8DB3\u575B\u9510\u8BC4", tag: "\u91CD\u7528\u65B0\u4EBA", uid: b, club: s2.club, text: `\u3010\u9752\u6625\u98CE\u66B4\u3011${s2.world.clubs[s2.club].name}\u4E3B\u5E05\u62CD\u677F\u63D0\u62D4\u65B0\u661F${y}\uFF0C\u5168\u8054\u76DF\u5E74\u8F7B\u66FF\u8865\u90FD\u5728\u5173\u6CE8\u3002` }), addMech(e, `\u5F85\u5C65\u7EA6\uFF1A2 \u573A\u5185\u7ED9${y}\u51FA\u573A`, "neutral"), pl.proudVet ? `${x}\u772F\u4E86\u772F\u773C\uFF1A\u201C\u884C\uFF0C\u90A3\u54B1\u5C31\u770B\u770B\u5E74\u8F7B\u4EBA\u80FD\u4E0D\u80FD\u625B\u4F4F\u771F\u5200\u771F\u67AA\u3002\u201D` : `${x}\u7B11\u7740\u70B9\u70B9\u5934\uFF1A\u201C\u5E94\u8BE5\u7684\uFF0C\u6211\u5728\u66FF\u8865\u5E2D\u7ED9\u4ED6\u538B\u9635\u3002\u201D`);
    case "selfish_clash:s1":
      return L.agendas.push({
        type: "selfish_clash",
        stage: 1,
        a,
        b,
        startDay: e.day,
        policy: code,
        policyLabel: e.answer,
        stage1EventId: e.id,
        awaitingMatches: 1,
        checks: [],
        outcome: null,
        settledDay: null,
        done: !1
      }), code === "force_pass" ? (shiftRel(L, s2, e, b, staff.coach, 1), shiftRel(L, s2, e, a, staff.coach, -1), `${x}\u95F7\u58F0\u8BF4\u4E86\u53E5\u201C\u884C\uFF0C\u4E0B\u573A\u6211\u4F20\u7ED9\u4F60\u4EEC\u770B\u201D\uFF0C\u8F6C\u8EAB\u8FDB\u4E86\u66F4\u8863\u5BA4\u3002`) : code === "back_instinct" ? (shiftRel(L, s2, e, a, staff.coach, 1), shiftRel(L, s2, e, a, b, -1), `${y}\u6447\u4E86\u6447\u5934\u6CA1\u518D\u4E89\u8FA9\uFF1A\u201C\u884C\uFF0C\u90A3\u4E0B\u573A\u6211\u8D1F\u8D23\u7ED9\u4ED6\u6361\u7BEE\u677F\u7403\u3002\u201D`) : "\u7B2C\u4E8C\u5929\u4E24\u4EBA\u4E92\u5582\u4E86\u4E94\u5341\u811A\u649E\u5899\u914D\u5408\uFF0C\u8E22\u5B8C\u4E92\u76F8\u5410\u69FD\u5BF9\u65B9\u4F20\u5F97\u592A\u8F7B\uFF0C\u5012\u4E5F\u6CA1\u518D\u7EA2\u8138\u3002";
    case "captain_split:s1":
      return L.agendas.push({ type: "captain_split", stage: 1, a, b, startDay: e.day, policy: code, policyLabel: e.answer, stage1EventId: e.id, awaitingMatches: 1, checks: [], outcome: null, settledDay: null, done: !1 }), code === "hard_camp" ? (shiftSquadEnergy(s2, -6), addMech(e, "\u5168\u961F\u4F53\u80FD -6%", "bad"), shiftRel(L, s2, e, a, staff.coach, 1), shiftRel(L, s2, e, b, staff.coach, -1), recordRep(s2, { kind: -2 }), `${x}\u5927\u58F0\u628A\u5168\u961F\u53EB\u56DE\u8349\u576A\u52A0\u7EC3\u903C\u62A2\uFF0C${y}\u76B1\u7740\u7709\u8DDF\u5728\u961F\u5C3E\u3002`) : code === "relax_reset" ? (shiftSquadEnergy(s2, 8), addMech(e, "\u5168\u961F\u4F53\u80FD +8%", "good"), shiftRel(L, s2, e, b, staff.coach, 1), shiftRel(L, s2, e, a, staff.coach, -1), recordRep(s2, { kind: 2 }), `\u4E0B\u5348\u53D6\u6D88\u5BF9\u6297\u6539\u653E\u534A\u5929\u5047\uFF0C${y}\u677E\u4E86\u53E3\u6C14\uFF0C${x}\u72EC\u81EA\u7559\u4E0B\u6765\u5BF9\u7740\u5899\u7EC3\u4E86\u534A\u5C0F\u65F6\u4F20\u7403\u3002`) : "\u4E24\u4EBA\u88AB\u4F60\u6307\u5B9A\u7275\u5934\u5F00\u4E8C\u5341\u5206\u949F\u7403\u5458\u95ED\u95E8\u4F1A\uFF0C\u51FA\u6765\u65F6\u5C45\u7136\u7EDF\u4E00\u4E86\u53E3\u98CE\uFF1A\u201C\u4E0B\u573A\u5148\u62FC\u9632\u5B88\uFF0C\u8C01\u4E5F\u4E0D\u8BB8\u4E92\u76F8\u57CB\u6028\u3002\u201D";
    case "pos_switch:s1": {
      let origGroup = group2(s2.world.people[a]), targetLabel = origGroup === 1 ? "\u4E2D\u573A/\u524D\u950B\u4F4D" : "\u524D\u950B\u4F4D";
      return L.agendas.push({ type: "pos_switch", stage: 1, a, b, origGroup, targetLabel, startDay: e.day, policy: code, policyLabel: e.answer, stage1EventId: e.id, awaitingMatches: 1, checks: [], outcome: null, settledDay: null, done: !1 }), code === "try_it" ? (shiftRel(L, s2, e, a, staff.coach, 1), addMech(e, `\u5F85\u5C65\u7EA6\uFF1A\u4E0B\u573A\u6392\u8FDB${targetLabel}`, "neutral"), `${x}\u5174\u594B\u5F97\u50CF\u521A\u8FDB\u4E00\u7EBF\u961F\u7684\u5C0F\u5B69\uFF1A\u201C\u8C22\u6559\u7EC3\uFF01\u4E0B\u573A\u53EA\u8981\u60A8\u628A\u6211\u5F80\u524D\u63D0\u4E00\u683C\uFF0C\u6211\u4E00\u5B9A\u8E22\u51FA\u65B0\u82B1\u6837\uFF01\u201D`) : (shiftRel(L, s2, e, a, staff.coach, tA.obey >= 0 ? 0 : -1), `${x}\u867D\u7136\u6709\u70B9\u9057\u61BE\uFF0C\u8FD8\u662F\u628A\u8BAD\u7EC3\u80CC\u5FC3\u5957\u56DE\u4E86\u539F\u4F4D\u7F6E\uFF1A\u201C\u884C\uFF0C\u5148\u628A\u672C\u804C\u5B88\u7A33\uFF0C\u4EE5\u540E\u6709\u673A\u4F1A\u60A8\u518D\u8BA9\u6211\u8BD5\u8BD5\u3002\u201D`);
    }
    case "press_leak:s1":
      return L.agendas.push({ type: "press_leak", stage: 1, a, b, startDay: e.day, policy: code, policyLabel: e.answer, stage1EventId: e.id, awaitingMatches: 1, checks: [], outcome: null, settledDay: null, done: !1 }), code === "lock_down" ? (shiftRel(L, s2, e, a, staff.coach, -1), recordRep(s2, { kind: -1 }), "\u4F60\u6536\u7D27\u4E86\u8BAD\u7EC3\u573A\u8FB9\u624B\u673A\u7BA1\u7406\uFF0C\u961F\u91CC\u77AC\u95F4\u5B89\u9759\u4E86\u4E0D\u5C11\uFF0C\u4F46\u79C1\u4E0B\u8BAE\u8BBA\u53CD\u800C\u66F4\u9690\u853D\u4E86\u3002") : code === "smoke_screen" ? "\u4F60\u7B11\u7740\u8BA9\u52A9\u6559\u6545\u610F\u5728\u5F00\u653E\u8BAD\u7EC3\u91CC\u6446\u4E86\u5957\u5047\u9635\u578B\uFF0C\u7ED3\u679C\u7B2C\u4E8C\u5929\u5C0F\u62A5\u679C\u7136\u4E0A\u5F53\u5199\u4E86\u4E00\u5927\u7BC7\uFF0C\u66F4\u8863\u5BA4\u7B11\u7FFB\u4E86\u5929\u3002" : "\u4F60\u5728\u961F\u4F1A\u4E0A\u53EA\u8BF4\u4E86\u4E00\u53E5\u201C\u573A\u4E0A\u8868\u73B0\u624D\u662F\u771F\u6D88\u606F\u201D\uFF0C\u6CA1\u6293\u5185\u9B3C\uFF0C\u53CD\u800C\u8BA9\u51E0\u4E2A\u672C\u6765\u7D27\u5F20\u7684\u5E74\u8F7B\u4EBA\u677E\u4E86\u53E3\u6C14\u3002";
    case "cup_priority:s1":
      return L.agendas.push({ type: "cup_priority", stage: 1, a, b, cupFixtureId: pl.cupFixtureId || null, startDay: e.day, policy: code, policyLabel: e.answer, stage1EventId: e.id, awaitingMatches: 1, checks: [], outcome: null, settledDay: null, done: !1 }), code === "go_cup" ? (shiftRel(L, s2, e, a, staff.coach, 1), shiftRel(L, s2, e, staff.board, staff.coach, -1), recordRep(s2, { bold: 2 }, { author: "\u8DB3\u575B\u98CE\u5411\u6807", tag: "\u676F\u8D5B\u8C6A\u8A00", uid: a, club: s2.club, text: `\u3010\u6B7B\u78D5\u676F\u8D5B\u3011${s2.world.clubs[s2.club].name}\u4E3B\u5E05\u62CD\u677F\u5168\u4E3B\u529B\u62FC\u676F\u8D5B\uFF0C\u8FDB\u53D6\u6001\u5EA6\u5708\u7C89\u4E0D\u5C11\u4E89\u51A0\u5FC3\u6C14\u7403\u661F\u3002` }), addMech(e, "\u5F85\u5C65\u7EA6\uFF1A\u676F\u8D5B \u22658 \u540D\u5E38\u7528\u4E3B\u529B", "neutral"), `${x}\u548C\u51E0\u4E2A\u6838\u5FC3\u62CD\u684C\u53EB\u597D\uFF1A\u201C\u5956\u676F\u624D\u662F\u5199\u8FDB\u5386\u53F2\u7684\u4E1C\u897F\uFF01\u201D\u8463\u4E8B\u957F${boardName}\u5728\u7535\u8BDD\u90A3\u5934\u53F9\u4E86\u53E3\u6C14\uFF1A\u201C\u8054\u8D5B\u6392\u540D\u522B\u6389\u94FE\u5B50\u5C31\u884C\u3002\u201D`) : ((tA.proud || (L.stats[a]?.played || 0) >= 3) && shiftRel(L, s2, e, a, staff.coach, -1), recordRep(s2, { bold: -1 }), addMech(e, "\u5F85\u5C65\u7EA6\uFF1A\u676F\u8D5B\u81F3\u5C11\u8F6E\u6362 3 \u540D\u4E3B\u529B", "neutral"), `\u4F60\u628A\u8054\u8D5B\u79EF\u5206\u76EE\u6807\u644A\u5728\u767D\u677F\u4E0A\uFF0C${x}\u867D\u6709\u4E0D\u7518\uFF0C\u4F46\u8FD8\u662F\u8BA4\u540C\u5148\u7A33\u4F4F\u8054\u8D5B\u6839\u57FA\u3002`);
    case "youth_challenge:s1": {
      if (L.agendas.push({ type: "youth_challenge", stage: 1, a, b, youthName: pl.youthName, startDay: e.day, policy: code, policyLabel: e.answer, stage1EventId: e.id, awaitingMatches: 1, checks: [], outcome: null, settledDay: null, done: !1 }), code === "praise_kid") {
        if (shiftRel(L, s2, e, a, staff.coach, -1), recordRep(s2, { youth: 1 }), pl.yId) {
          let wlist = s2.draftWatch ??= [];
          wlist.includes(pl.yId) || wlist.push(pl.yId), addMech(e, `\u2605 \u5DF2\u5C06${pl.youthName}\u52A0\u5165\u9009\u79C0\u5173\u6CE8`, "good");
        }
        return `\u4F60\u5F53\u4F17\u8868\u626C\u4E86\u9752\u5E74\u961F\u7684${pl.youthName}\uFF0C${x}\u8138\u4E0A\u4E00\u9635\u7EA2\u4E00\u9635\u767D\uFF0C\u6563\u573A\u540E\u4E00\u4E2A\u4EBA\u591A\u52A0\u7EC3\u4E86\u534A\u5C0F\u65F6\u6298\u8FD4\u8DD1\u3002`;
      }
      return shiftRel(L, s2, e, a, staff.coach, 1), `\u4F60\u7B11\u7740\u7ED9${x}\u7559\u4E86\u9762\u5B50\uFF1A\u201C\u961F\u5185\u70ED\u8EAB\u4E0D\u7B97\u6570\uFF0C\u6B63\u5F0F\u8054\u8D5B\u89C1\u771F\u7AE0\u3002\u201D${x}\u6697\u5730\u677E\u4E86\u53E3\u6C14\uFF0C\u56DE\u5934\u5374\u6084\u6084\u628A${pl.youthName}\u7684\u540D\u5B57\u8BB0\u5728\u4E86\u624B\u673A\u91CC\u3002`;
    }
    case "bonus_dispute:s1":
      return L.agendas.push({ type: "bonus_dispute", stage: 1, a, b, startDay: e.day, policy: code, policyLabel: e.answer, stage1EventId: e.id, awaitingMatches: 1, checks: [], outcome: null, settledDay: null, done: !1 }), code === "feature_def" ? (shiftRel(L, s2, e, a, staff.coach, 1), addMech(e, "\u7EA6\u5B9A\uFF1A\u4E0B\u573A\u96F6\u5C01\u53D1\u5956\u91D1 10 \u4E07", "neutral"), `\u4F60\u62CD\u677F\u4E0B\u573A\u82E5\u80FD\u96F6\u5C01\u5C31\u53D1 10 \u4E07\u5956\u91D1\uFF0C\u4E14\u590D\u76D8\u5934\u7248\u5148\u653E\u9632\u5B88\u96C6\u9526\u3002\u540E\u9632\u7EBF\u51E0\u4E2A\u4EBA\u4E50\u5F00\u4E86\u82B1\uFF0C\u524D\u950B${y}\u6253\u8DA3\uFF1A\u201C\u90A3\u4E0B\u56DE\u6211\u8FDB\u7403\u662F\u4E0D\u662F\u5F97\u6392\u7247\u5C3E\u5F69\u86CB\uFF1F\u201D`) : "\u4F60\u8BA9\u524D\u540E\u573A\u4E92\u76F8\u7ED9\u5BF9\u65B9\u6311\u201C\u672C\u573A\u6700\u786C\u4E00\u7403\u201D\uFF0C\u4E24\u4EBA\u6311\u7740\u6311\u7740\u53CD\u5012\u4E92\u76F8\u5439\u8D77\u6765\u4E86\u3002";
    case "wedding": {
      let fid = pl.fixtureId, oppName = pl.oppName, isAway = pl.isAway, setOut = () => {
        L.outForMatch[a] = fid, (L.people[a] ??= { name: x }).out = fid;
      };
      if (code === "grant")
        return setOut(), L.pendingBets.push({ eventId: e.id, kind: "wedding_match", a }), shiftRel(L, s2, e, a, staff.coach, 1), recordRep(s2, { kind: 2 }, { author: "\u7EFF\u8335\u591C\u8BDD", tag: "\u4EBA\u60C5\u5473", uid: a, club: s2.club, text: `\u3010\u6696\u5FC3\u4E3B\u5E05\u3011\u5A5A\u5BB4\u649E\u8D5B\u7A0B\uFF0C${s2.world.clubs[s2.club].name}\u75DB\u5FEB\u7ED9${x}\u6279\u5047\uFF01\u4E0D\u5C11\u5916\u961F\u8001\u5C06\u8F6C\u53D1\u70B9\u8D5E\u3002` }), addMech(e, `${x} \u672C\u573A\u8BF7\u5047\u7F3A\u9635`, "neutral"), addLedger(L, a, { year: s2.season, day: e.day, tag: "wedding_granted", who: staff.coach, detail: `\u7B2C ${s2.season} \u5B63\u5BF9${oppName}\u524D\u6559\u7EC3\u75DB\u5FEB\u6279\u4E86\u5A5A\u5047`, eventId: e.id }), `${x}\u8FDE\u58F0\u9053\u8C22\uFF0C\u585E\u7ED9\u4F60\u4E00\u76D2\u559C\u7CD6\uFF1A\u201C\u6559\u7EC3\uFF0C\u8FD9\u4EFD\u4EBA\u60C5\u6211\u8BB0\u7740\uFF0C\u56DE\u6765\u6211\u52A0\u500D\u8DD1\u56DE\u6765\uFF01\u201D`;
      if (code === "push_back") {
        let stays = isAway || tA.proud || R() < 0.65;
        return L.pendingBets.push({ eventId: e.id, kind: "wedding_match", a }), stays ? (setOut(), shiftRel(L, s2, e, a, staff.coach, -1), addMech(e, `${x} \u672C\u573A\u8BF7\u5047\u7F3A\u9635`, "bad"), addLedger(L, a, { year: s2.season, day: e.day, tag: "wedding_friction", who: staff.coach, detail: `\u7B2C ${s2.season} \u5B63\u8BF7\u5A5A\u5047\u65F6\u6559\u7EC3\u8981\u6C42\u6539\u671F\uFF0C\u95F9\u5F97\u4E0D\u75DB\u5FEB`, eventId: e.id }), `${x}\u7ED9\u5BB6\u91CC\u6253\u5B8C\u7535\u8BDD\uFF0C\u8138\u8272\u6C89\u4E86\u4E0B\u6765\uFF1A\u201C\u4EB2\u621A\u90FD\u5750\u4E86\u4E00\u5C4B\u5B50\uFF0C\u6CA1\u6CD5\u6539\u3002\u8FD9\u573A\u6211\u8FD8\u662F\u5F97\u8BF7\u5047\uFF0C\u56DE\u5934\u8BA4\u7F5A\u3002\u201D`) : `${x}\u8DDF\u5BB6\u91CC\u5546\u91CF\u4E86\u534A\u5C0F\u65F6\uFF0C\u628A\u8FCE\u5BBE\u63A8\u8FDF\u5230\u4E86\u8D5B\u540E\uFF1A\u201C\u884C\uFF0C\u6211\u5148\u4E0A\u573A\uFF0C\u8E22\u5B8C\u6362\u8EAB\u897F\u88C5\u76F4\u5954\u9152\u5E97\uFF01\u201D`;
      }
      return L.pendingBets.push({ eventId: e.id, kind: "wedding_match", a }), recordRep(s2, { kind: -2 }, { author: "\u8DB3\u575B\u9510\u8BC4", tag: "\u94C1\u8155\u4E89\u8BAE", uid: a, club: s2.club, text: `\u3010\u94C1\u77F3\u5FC3\u80A0\uFF1F\u3011\u4E3B\u5E05\u62D2\u7EDD\u6279\u5A5A\u5047\u8981\u6C42${x}\u7559\u961F\u51FA\u6218\uFF0C\u7403\u5708\u8BC4\u8BBA\u4E24\u6781\u5206\u5316\u3002` }), tA.obey <= 0 ? (setOut(), shiftRel(L, s2, e, a, staff.coach, -2), addMech(e, `${x} \u6297\u547D\u7F3A\u9635`, "bad"), addLedger(L, a, { year: s2.season, day: e.day, tag: "wedding_friction", who: staff.coach, detail: `\u7B2C ${s2.season} \u5B63\u6559\u7EC3\u62D2\u7EDD\u5A5A\u5047\uFF0C\u64C5\u81EA\u7559\u5BB6\u529E\u5A5A\u793C\u5F7B\u5E95\u7ED3\u6028`, eventId: e.id }), `${x}\u6C89\u9ED8\u4E86\u5341\u79D2\uFF0C\u628A\u8BAD\u7EC3\u888B\u653E\u56DE\u5730\u4E0A\uFF1A\u201C\u5BF9\u4E0D\u4F4F\uFF0C\u6559\u7EC3\u3002\u7F5A\u6B3E\u505C\u8D5B\u6211\u90FD\u8BA4\uFF0C\u4F46\u8FD9\u5A5A\u6211\u660E\u5929\u5FC5\u987B\u53BB\u7ED3\u3002\u201D\u8BF4\u5B8C\u8F6C\u8EAB\u79BB\u5F00\u3002`) : (shiftRel(L, s2, e, a, staff.coach, -1), addLedger(L, a, { year: s2.season, day: e.day, tag: "wedding_friction", who: staff.coach, detail: `\u7B2C ${s2.season} \u5B63\u88AB\u8FEB\u4E3A\u6BD4\u8D5B\u63A8\u8FDF\u5A5A\u5BB4\uFF0C\u5FC3\u91CC\u4E00\u76F4\u6709\u7599\u7629`, eventId: e.id }), `${x}\u773C\u5708\u6709\u70B9\u7EA2\uFF0C\u4F4E\u5934\u7ED9\u672A\u5A5A\u59BB\u53D1\u4E86\u6761\u8BED\u97F3\u3002\u4ED6\u7559\u5728\u4E86\u5927\u540D\u5355\u91CC\uFF0C\u4F46\u66F4\u8863\u5BA4\u6C14\u6C1B\u4E00\u4E0B\u51B7\u4E86\u534A\u622A\u3002`);
    }
    case "farewell": {
      let oldName = pl.oldName || "\u8001\u961F\u53CB";
      return code === "pair_up" ? (shiftRel(L, s2, e, a, b, 1), `${x}\u7B11\u7740\u628A\u67DC\u5B50\u540D\u724C\u9012\u7ED9\u961F\u52A1\uFF1A\u201C\u884C\uFF0C${y}\uFF0C\u5148\u8BF4\u597D\uFF0C\u4F60\u53EF\u522B\u50CF${oldName}\u90A3\u6837\u8001\u62A2\u6211\u6C34\u559D\u3002\u201D`) : `${x}\u542C\u5B8C\u4F60\u7684\u6253\u7B97\uFF0C\u628A${oldName}\u7559\u4E0B\u7684\u62A4\u8155\u6536\u8FDB\u5305\u91CC\uFF1A\u201C\u660E\u767D\uFF0C\u8001\u4F19\u8BA1\u8D70\u4E86\uFF0C\u8FD9\u644A\u5B50\u5F97\u6709\u4EBA\u63A5\u7740\u625B\u3002\u201D`;
    }
    case "contract:grudge":
    case "contract:loyal":
    case "contract:standard": {
      let trust = rel54(s2, a, staff.coach), ct = s2.world.contracts[a], applyEventRenew = () => {
        ct && (ct.until = Math.max(ct.until || s2.season, s2.season + 1), ct.tier = contractTier(ct.wageK), ct.wageK = playerTierWage(ct.tier), ct.signedSeason = s2.season, delete ct.wageUnhappy, delete ct.wagePactSeason);
      };
      return code === "let_go" ? (ct && (ct.leaveAtEnd = !0), addMech(e, "\u5DF2\u5B9A\u5B63\u672B\u79BB\u961F", "bad"), `${x}\u5B89\u9759\u5730\u5408\u4E0A\u6587\u4EF6\u5939\uFF1A\u201C\u63D0\u524D\u544A\u8BC9\u6211\u603B\u6BD4\u6700\u540E\u4E00\u5929\u901A\u77E5\u5F3A\u3002\u5269\u4E0B\u51E0\u8F6E\u6211\u7167\u6837\u62FC\u5B8C\u3002\u201D`) : code === "repair_renew" ? trust >= -1 && R() < 0.65 ? (pl.scarTag && repairLedger(L, a, pl.scarTag), applyEventRenew(), shiftRel(L, s2, e, a, staff.coach, 1), addMech(e, `\u5408\u540C\u5EF6\u81F3\u7B2C ${s2.season + 1} \u5B63`, "good"), `${x}\u6C89\u9ED8\u4E86\u4E00\u4F1A\u513F\uFF0C\u628A\u7B14\u62E7\u5F00\uFF1A\u201C\u884C\uFF0C\u5C31\u51B2\u60A8\u4ECA\u5929\u80AF\u628A\u8BDD\u8BF4\u900F\uFF0C\u6211\u518D\u7559\u4E00\u5E74\u3002\u65E7\u8D26\u7FFB\u7BC7\u3002\u201D`) : (ct && (ct.leaveAtEnd = !0), addMech(e, "\u5DF2\u5B9A\u5B63\u672B\u79BB\u961F", "bad"), `${x}\u6447\u4E86\u6447\u5934\uFF1A\u201C\u88C2\u8FC7\u7684\u676F\u5B50\u7C98\u56DE\u53BB\u8FD8\u662F\u6709\u7F1D\u3002\u8C22\u60A8\u5766\u767D\uFF0C\u4F46\u590F\u5929\u6211\u8FD8\u662F\u60F3\u6362\u4E2A\u73AF\u5883\u3002\u201D`) : code === "board_decide" ? (shiftRel(L, s2, e, a, staff.coach, -1), ct && (ct.leaveAtEnd = !0), addMech(e, "\u5DF2\u5B9A\u5B63\u672B\u79BB\u961F", "bad"), `${x}\u770B\u90FD\u6CA1\u770B\u62A5\u4EF7\u5355\u5C31\u9000\u4E86\u51FA\u6765\uFF1A\u201C\u90A3\u6CA1\u4EC0\u4E48\u597D\u8C08\u7684\u4E86\uFF0C\u5B63\u672B\u6211\u8D70\u4EBA\u3002\u201D`) : code === "sign_now" ? e.arc === "contract:loyal" || trust >= 0 || R() < 0.72 ? (applyEventRenew(), shiftRel(L, s2, e, a, staff.coach, 1), addMech(e, `\u5408\u540C\u5EF6\u81F3\u7B2C ${s2.season + 1} \u5B63`, "good"), `\u5408\u540C\u5F53\u5929\u843D\u5B9A\uFF0C${x}\u539F\u85AA\u7EED\u7EA6\u81F3\u7B2C ${s2.season + 1} \u5B63\u3002\u4ED6\u7B11\u7740\u8BF4\uFF1A\u201C\u8FD9\u4E0B\u53EF\u4EE5\u5B89\u5FC3\u79DF\u4E0B\u4E00\u5E74\u623F\u4E86\u3002\u201D`) : `\u5173\u7CFB\u5C1A\u6709\u7599\u7629\uFF0C${x}\u5E0C\u671B\u518D\u89C2\u671B\u51E0\u8F6E\uFF0C\u5408\u540C\u6682\u7559\u5B63\u672B\u6572\u5B9A\u3002` : code === "compete_renew" ? R() < 0.6 + 0.08 * trust ? (applyEventRenew(), addMech(e, `\u5408\u540C\u5EF6\u81F3\u7B2C ${s2.season + 1} \u5B63`, "good"), `${x}\u70B9\u70B9\u5934\uFF1A\u201C\u8E22\u804C\u4E1A\u8DB3\u7403\u54EA\u6709\u94C1\u996D\u7897\uFF0C\u53EA\u8981\u516C\u5E73\u7ADE\u4E89\u6211\u5C31\u7B7E\u3002\u201D\u539F\u85AA\u7EED\u7EA6\u4E00\u5E74\u3002`) : `${x}\u60F3\u4E86\u60F3\uFF1A\u201C\u6211\u60F3\u53BB\u652F\u80FD\u7A33\u8E22\u4E3B\u529B\u7684\u961F\u3002\u201D\u6682\u65F6\u6401\u7F6E\u7EED\u7EA6\uFF0C\u7559\u5230\u5B63\u672B\u770B\u53BB\u5411\u3002` : `${x}\u70B9\u70B9\u5934\uFF0C\u8868\u793A\u7406\u89E3\u4FF1\u4E50\u90E8\u8282\u594F\uFF0C\u613F\u610F\u7B49\u5230\u8D5B\u5B63\u672B\u518D\u8C08\u3002`;
    }
    case "focus:milestone": {
      let p = s2.world.people[a], boostAttr = (cands) => {
        let idx2 = cands.filter((i) => p.attributes[i] < (p.special === i ? 9 : 10)).sort((u, v) => p.attributes[u] - p.attributes[v])[0] ?? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].find((i) => p.attributes[i] < 10);
        return idx2 == null ? null : (p.attributes[idx2]++, rating(p) >= 90 && remember(s2, "worldClass", "\u91CD\u70B9\u57F9\u517B\u7A81\u7834\u81F3\u4F4D\u7F6E\u8BC4\u5206 90 \u5206"), addMech(e, `${skills[idx2]} +1 (\u2192${p.attributes[idx2]})`, "good"), memory(s2, a, `\u91CD\u70B9\u57F9\u517B\u5B9E\u6218\u5F00\u7A8D\uFF0C${skills[idx2]}\u63D0\u5347\u5230 ${p.attributes[idx2]}`), skills[idx2]);
      }, shiftPref = (k, d, label2) => {
        p.preferences && (p.preferences[k] = clamp((p.preferences[k] || 0) + d, -2, 2), addMech(e, label2, "mech"));
      }, SPEC = {
        finisher: { attrs: [6, 10], pref: ["xShot", 1, "\u7403\u98CE\uFF1A\u66F4\u679C\u65AD\u5C04\u95E8"] },
        linkup: { attrs: [3, 4], pref: ["xShot", -1, "\u7403\u98CE\uFF1A\u66F4\u4E50\u610F\u505A\u7403"] },
        dribbler: { attrs: [5, 1], pref: ["xPass", 1, "\u7403\u98CE\uFF1A\u66F4\u6562\u6301\u7403\u7A81\u7834"] },
        playmaker: { attrs: [3, 4], pref: ["xPass", -1, "\u7403\u98CE\uFF1A\u66F4\u64C5\u53D1\u724C\u4F20\u5BFC"] },
        boxrunner: { attrs: [6, 0], pref: ["xRun", 1, "\u7403\u98CE\uFF1A\u66F4\u79EF\u6781\u524D\u63D2"] },
        destroyer: { attrs: [7, 2], pref: ["xPress", 1, "\u7403\u98CE\uFF1A\u66F4\u4E3B\u52A8\u4E0A\u62A2"] },
        stopper: { attrs: [7, 8, 10], pref: ["xTough", 1, "\u7403\u98CE\uFF1A\u5BF9\u6297\u66F4\u786C\u6717"] },
        ballplay: { attrs: [3, 4], pref: ["xRisk", -1, "\u7403\u98CE\uFF1A\u51FA\u7403\u66F4\u51B7\u9759"] },
        wingback: { attrs: [0, 2], pref: ["xRun", 1, "\u7403\u98CE\uFF1A\u8FB9\u8DEF\u524D\u63D2\u66F4\u575A\u51B3"] },
        shotstop: { attrs: [11, 4] },
        command: { attrs: [8, 9] },
        sweep: { attrs: [3, 4], pref: ["xRisk", -1, "\u7403\u98CE\uFF1A\u540E\u573A\u51FA\u7403\u66F4\u7A33"] }
      }, cfg = SPEC[code] || SPEC.playmaker, gained = boostAttr(cfg.attrs);
      return cfg.pref && shiftPref(...cfg.pref), shiftRel(L, s2, e, a, staff.coach, 1), recordRep(s2, { youth: years(s2, p) <= 23 ? 1 : 0 }, { author: "\u8DB3\u575B\u9510\u8BC4", tag: "\u6210\u957F\u89C2\u5BDF", uid: a, club: s2.club, text: `\u3010\u65B0\u661F\u70B9\u62E8\u3011${s2.world.clubs[s2.club].name}\u91CD\u70B9\u683D\u57F9\u7684${x}\u8FD1\u6765\u8FDB\u6B65\u660E\u663E\uFF0C\u4E3B\u5E05\u4EB2\u624B\u8C03\u6574\u8E22\u6CD5\u89C1\u6210\u6548\u3002` }), gained ? `${x}\u542C\u5B8C\u4F60\u7684\u70B9\u62E8\u773C\u775B\u4E00\u4EAE\uFF0C\u8FDE\u7740\u51E0\u5468\u52A0\u7EC3\u843D\u5B9E\uFF0C${gained}\u6210\u529F\u518D\u4E0A\u4E00\u9636\uFF01` : `${x}\u5404\u9879\u6307\u6807\u5DF2\u63A5\u8FD1\u9876\u5CF0\uFF0C\u4ECD\u5C06\u4F60\u7684\u6253\u6CD5\u8981\u6C42\u7262\u8BB0\u5728\u5FC3\u3002`;
    }
    case "focus:shine": {
      let p = s2.world.people[a], g = group2(p), boostAttr = (cands) => {
        let idx2 = cands.filter((i) => p.attributes[i] < (p.special === i ? 9 : 10)).sort((u, v) => p.attributes[u] - p.attributes[v])[0] ?? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].find((i) => p.attributes[i] < 10);
        return idx2 == null ? null : (p.attributes[idx2]++, rating(p) >= 90 && remember(s2, "worldClass", "\u91CD\u70B9\u57F9\u517B\u7A81\u7834\u81F3\u4F4D\u7F6E\u8BC4\u5206 90 \u5206"), addMech(e, `${skills[idx2]} +1 (\u2192${p.attributes[idx2]})`, "good"), memory(s2, a, `\u9AD8\u5149\u6218\u987F\u609F\uFF0C${skills[idx2]}\u63D0\u5347\u5230 ${p.attributes[idx2]}`), skills[idx2]);
      }, mainMap = [[11, 4], [7, 8, 10], [3, 4, 5], [6, 10, 5]], sigMap = [[11, 4], [7, 8, 10], [3, 5, 4], [6, 10, 5]];
      if (code === "signature") {
        let staffLvl = s2.world.clubs[s2.club].staff?.[2]?.level || 1, candSig = sigMap[g].find((i) => p.attributes[i] < 10);
        if (p.special == null && candSig != null && R() < 0.72 + staffLvl * 0.03)
          return p.special = candSig, addMech(e, `\u9886\u609F\u62DB\u724C\uFF1A${talentNames[candSig]}`, "good"), memory(s2, a, `\u9AD8\u5149\u987F\u609F\uFF0C\u9886\u609F\u62DB\u724C\u7279\u6280\u300C${talentNames[candSig]}\u300D`), pushBuzz(s2, { kind: "media", author: "\u7EFF\u8335\u591C\u8BDD", tag: "\u9AD8\u5149\u7206\u70B9", uid: a, club: s2.club, text: `\u3010\u7EDD\u6D3B\u89C9\u9192\u3011${x}\u5728\u91CD\u70B9\u57F9\u517B\u671F\u95F4\u9886\u609F\u300C${talentNames[candSig]}\u300D\uFF0C${s2.world.clubs[s2.club].name}\u8FD9\u7B14\u94B1\u82B1\u5F97\u592A\u503C\uFF01` }), `${x}\u5728\u8BAD\u7EC3\u573A\u4E0A\u5F7B\u5E95\u6253\u901A\u4E86\u4EFB\u7763\u4E8C\u8109\u2014\u2014\u6B63\u5F0F\u9886\u609F\u62DB\u724C\u7279\u6280\u300C${talentNames[candSig]}\u300D\uFF08\u4E0A\u573A\u81EA\u52A8 +1\uFF09\uFF01`;
        let gained2 = boostAttr(mainMap[g]);
        return gained2 ? `\u8DDD\u79BB\u62DB\u724C\u7EDD\u6D3B\u8FD8\u5DEE\u4E34\u95E8\u4E00\u811A\uFF0C\u4F46${x}\u628A${gained2}\u53C8\u78E8\u9AD8\u4E86\u4E00\u70B9\uFF01` : `${x}\u72B6\u6001\u6B63\u76DB\uFF0C\u4FDD\u6301\u4FE1\u5FC3\u3002`;
      }
      if (code === "allround") {
        let gained2 = boostAttr([3, 4, 0, 2]);
        return gained2 ? `${x}\u6C89\u4E0B\u5FC3\u6765\u6253\u78E8\u57FA\u7840\uFF0C${gained2}\u7A33\u7A33\u63D0\u5347\u4E00\u6863\uFF01` : `${x}\u57FA\u672C\u529F\u5DF2\u6781\u4E3A\u624E\u5B9E\u3002`;
      }
      let gained = boostAttr(mainMap[g]);
      return p.preferences && (g === 3 ? (p.preferences.xShot = clamp((p.preferences.xShot || 0) + 1, -2, 2), addMech(e, "\u7403\u98CE\uFF1A\u66F4\u679C\u65AD\u7EC8\u7ED3", "mech")) : g === 1 && (p.preferences.xTough = clamp((p.preferences.xTough || 0) + 1, -2, 2), addMech(e, "\u7403\u98CE\uFF1A\u66F4\u786C\u6717\u62E6\u622A", "mech"))), gained ? `${x}\u4E58\u52BF\u731B\u653B\u957F\u677F\uFF0C${gained}\u7A81\u7834\u81F3\u65B0\u9AD8\u5EA6\uFF01` : `${x}\u4E3B\u9879\u5DF2\u8FBE\u9876\u5CF0\uFF0C\u5728\u961F\u5185\u6811\u7ACB\u8D77\u699C\u6837\u3002`;
    }
    case "focus:slump": {
      let p = s2.world.people[a], boostIdx = (cands) => {
        let idx2 = cands.filter((i) => p.attributes[i] < (p.special === i ? 9 : 10)).sort((u, v) => p.attributes[u] - p.attributes[v])[0];
        return idx2 == null ? null : (p.attributes[idx2]++, addMech(e, `${skills[idx2]} +1 (\u2192${p.attributes[idx2]})`, "good"), memory(s2, a, `\u9006\u98CE\u6DEC\u70BC\uFF0C${skills[idx2]}\u63D0\u5347\u5230 ${p.attributes[idx2]}`), skills[idx2]);
      };
      return code === "shield" ? (boostIdx([9]), shiftRel(L, s2, e, a, staff.coach, 1), recordRep(s2, { youth: 2, kind: 2 }, { author: "\u8DB3\u575B\u9510\u8BC4", tag: "\u62A4\u77ED\u5934\u6761", uid: a, club: s2.club, text: `\u3010\u62A4\u728A\u5B50\u3011\u8F93\u7403\u540E\u4E3B\u5E05\u529B\u633A\u91CD\u70B9\u57F9\u517B\u7684${x}\uFF1A\u201C\u8D23\u4EFB\u5728\u6211\uFF0C\u4E0B\u573A\u7167\u6837\u9996\u53D1\uFF01\u201D\u8BC4\u8BBA\u533A\u5435\u7FFB\u4E86\u3002` }), `${x}\u7EA2\u7740\u773C\u7736\u70B9\u70B9\u5934\uFF1A\u201C\u6559\u7EC3\uFF0C\u60A8\u6562\u625B\u8FD9\u4E2A\u96F7\uFF0C\u6211\u62FC\u4E86\u547D\u4E5F\u4E0D\u4F1A\u518D\u8BA9\u60A8\u5931\u671B\u3002\u201D`) : code === "tough_love" ? (boostIdx([2, 0]), tA.obey <= -1 && shiftRel(L, s2, e, a, staff.coach, -1), recordRep(s2, { kind: -2 }, { author: "\u66F4\u8863\u5BA4\u89C2\u5BDF", tag: "\u94C1\u8155\u6CBB\u519B", uid: a, club: s2.club, text: `\u3010\u94C1\u8155\u6572\u6253\u3011\u54EA\u6015\u82B1\u4E86\u4E13\u9879\u7ECF\u8D39\uFF0C${s2.world.clubs[s2.club].name}\u4E3B\u5E05\u7167\u6837\u5173\u95E8\u52A0\u7EC3\u6572\u6253\u4F4E\u8FF7\u65B0\u661F${x}\u3002` }), `${x}\u54AC\u7259\u8DD1\u5B8C\u6700\u540E\u4E00\u7EC4\u6298\u8FD4\u8DD1\uFF0C\u867D\u7D2F\u5F97\u8BF4\u4E0D\u51FA\u8BDD\uFF0C\u4F46\u773C\u795E\u91CC\u7684\u6563\u6F2B\u5F7B\u5E95\u4E0D\u89C1\u4E86\u3002`) : (boostIdx([4, 3, 7]), p.preferences && (p.preferences.xObey = clamp((p.preferences.xObey || 0) + 1, -2, 2), addMech(e, "\u7EAA\u5F8B\uFF1A\u66F4\u670D\u4ECE\u6218\u672F", "mech")), `\u9010\u5E27\u770B\u5B8C\u5931\u8BEF\u5F55\u50CF\u540E\uFF0C${x}\u660E\u663E\u8E0F\u5B9E\u4E86\u4E0D\u5C11\uFF1A\u201C\u539F\u6765\u95EE\u9898\u51FA\u5728\u63A5\u7403\u524D\u90A3\u534A\u79D2\uFF0C\u4E0B\u573A\u6211\u6539\u3002\u201D`);
    }
    case "jianghu:pre_press": {
      let oppClub = s2.world.clubs[pl.oppClub]?.name || "\u5BF9\u624B";
      return code === "praise_star" ? (shiftRel(L, s2, e, a, staff.coach, 1), recordRep(s2, { kind: 1 }, { author: x, tag: oppClub + " \xB7 \u793E\u5A92\u4E92\u52A8", uid: a, club: pl.oppClub, text: `\u611F\u8C22${s2.world.clubs[s2.club].name}\u4E3B\u5E05\u7684\u516C\u5F00\u79F0\u8D5E\uFF01\u573A\u4E0A\u5404\u4E3A\u5176\u4E3B\uFF0C\u573A\u4E0B\u4EA4\u4E2A\u670B\u53CB\u3002` }), `\u4F60\u7684\u8D5E\u8D4F\u767B\u4E0A\u4E86\u8D5B\u524D\u5934\u7248\uFF0C${oppClub}\u6838\u5FC3${x}\u5F53\u665A\u5C31\u5728\u793E\u5A92\u70B9\u4E86\u4E2A\u8D5E\u5E76\u56DE\u656C\u4E00\u53E5\u5BA2\u6C14\u8BDD\u3002`) : code === "fire_back" ? (shiftRel(L, s2, e, a, staff.coach, -1), shiftSquadEnergy(s2, 4), addMech(e, "\u5168\u961F\u4F53\u80FD/\u52B2\u5934 +4%", "good"), recordRep(s2, { bold: 2 }, { author: "\u8DB3\u575B\u98CE\u5411\u6807", tag: "\u8D5B\u524D\u706B\u82B1", uid: a, club: pl.oppClub, text: `\u3010\u706B\u836F\u5473\u62C9\u6EE1\u3011\u8D5B\u524D\u53D1\u5E03\u4F1A\u9694\u7A7A\u558A\u8BDD${oppClub}\u7684${x}\uFF01\u5168\u961F\u6597\u5FD7\u88AB\u76F4\u63A5\u70B9\u71C3\u3002` }), `\u4F60\u4E00\u53E5\u786C\u8BDD\u76F4\u63A5\u5F15\u7206\u5A92\u4F53\u5934\u6761\uFF01${x}\u51B7\u54FC\u56DE\u5E94\u201C\u573A\u4E0A\u89C1\u201D\uFF0C\u81EA\u5BB6\u66F4\u8863\u5BA4\u5012\u662F\u70ED\u8840\u6CB8\u817E\u3002`) : (recordRep(s2, { trust: 1 }), "\u4F60\u628A\u7126\u70B9\u7A33\u7A33\u62C9\u56DE\u6218\u672F\u672C\u8EAB\uFF0C\u5A92\u4F53\u89C9\u5F97\u4F60\u8001\u6210\u6301\u91CD\uFF0C\u8D5B\u524D\u6CE2\u6F9C\u4E0D\u60CA\u3002");
    }
    case "jianghu:tunnel_hero": {
      let oppClub = s2.world.clubs[pl.oppClub]?.name || "\u5BF9\u624B";
      return code === "respect_invite" ? (shiftRel(L, s2, e, a, staff.coach, 1), recordRep(s2, { kind: 1 }, { author: "\u7EFF\u8335\u591C\u8BDD", tag: "\u901A\u9053\u82B1\u7D6E", uid: a, club: pl.oppClub, text: `\u8D5B\u540E\u901A\u9053\u88AB\u62CD\u5230\uFF01${s2.world.clubs[s2.club].name}\u4E3B\u5E05\u4E3B\u52A8\u63FD\u4F4F${oppClub}\u529F\u81E3${x}\u804A\u4E86\u534A\u5206\u949F\u3002` }), `${x}\u6123\u4E86\u4E00\u4E0B\uFF0C\u968F\u5373\u7B11\u7740\u63E1\u4F4F\u4F60\u7684\u624B\uFF1A\u201C\u8C22\u60A8\u8D4F\u8BC6\uFF0C\u4EE5\u540E\u771F\u6709\u673A\u4F1A\u5408\u4F5C\u5C31\u592A\u597D\u4E86\u3002\u201D`) : (shiftRel(L, s2, e, a, staff.coach, -1), recordRep(s2, { bold: 1 }), `\u4F60\u9762\u65E0\u8868\u60C5\u64E6\u80A9\u800C\u8FC7\uFF0C\u53EA\u7559\u4E0B\u4E00\u53E5\u201C\u4E0B\u6B21\u4E0D\u4F1A\u8BA9\u4F60\u518D\u8FD9\u4E48\u8212\u670D\u201D\u3002${x}\u56DE\u5934\u76EF\u4E86\u4F60\u4E24\u79D2\uFF0C\u8BB0\u4E0B\u4E86\u8FD9\u7B14\u8D26\u3002`);
    }
    case "jianghu:reunion": {
      let oppClub = s2.world.clubs[pl.oppClub]?.name || "\u5BF9\u624B";
      return code === "warm_reunion" ? (shiftRel(L, s2, e, a, staff.coach, 1), recordRep(s2, { kind: 1, trust: 1 }, { author: x, tag: "\u65E7\u90E8 \xB7 " + oppClub, uid: a, club: pl.oppClub, text: `\u548C\u8001\u5E05\u91CD\u9022\u53D9\u65E7\u771F\u5F00\u5FC3\uFF0C\u5F53\u5E74\u5728${s2.world.clubs[s2.club].name}\u7684\u65E5\u5B50\u6211\u4E00\u76F4\u8BB0\u7740\u3002` }), `\u6614\u65E5\u5E08\u5F92\u5728\u901A\u9053\u78B0\u62F3\u62E5\u62B1\uFF0C${x}\u773C\u5708\u5FAE\u70ED\uFF1A\u201C\u6559\u7EC3\uFF0C\u6709\u7A7A\u968F\u65F6\u8054\u7CFB\uFF0C\u6211\u6B20\u60A8\u4E00\u53E5\u8C22\u8C22\u3002\u201D`) : (shiftRel(L, s2, e, a, staff.coach, -1), shiftSquadEnergy(s2, 3), addMech(e, "\u5168\u961F\u6597\u5FD7 +3%", "good"), `\u4F60\u5BA2\u5957\u4E00\u53E5\u5C31\u5E26\u961F\u8FDB\u573A\uFF0C${x}\u54AC\u4E86\u54AC\u7259\uFF0C\u663E\u7136\u94C1\u4E86\u5FC3\u8981\u5728\u8001\u4E1C\u5BB6\u9762\u524D\u8BC1\u660E\u81EA\u5DF1\u3002`);
    }
    case "jianghu:outreach": {
      let oppClub = s2.world.clubs[pl.oppClub]?.name || "\u5BF9\u624B";
      return code === "warm_encourage" ? (shiftRel(L, s2, e, a, staff.coach, 1), recordRep(s2, { youth: 1, kind: 1 }, { author: "\u4F53\u575B\u98CE\u5411\u6807", tag: "\u6C5F\u6E56\u4F20\u95FB", uid: a, club: pl.oppClub, text: `\u636E\u4F20${s2.world.clubs[s2.club].name}\u4E3B\u5E05\u79C1\u4E0B\u52C9\u52B1\u4E86${oppClub}\u7684${x}\uFF0C\u51AC\u590F\u7A97\u52A8\u5411\u5F15\u4EBA\u9050\u60F3\u3002` }), `${x}\u6536\u5230\u4F60\u7684\u8BDD\u660E\u663E\u63D0\u4E86\u795E\uFF1A\u201C\u6709\u60A8\u8FD9\u53E5\u8BDD\u6211\u5FC3\u91CC\u6709\u5E95\u4E86\uFF0C\u8F6C\u4F1A\u7A97\u5F00\u7684\u65F6\u5019\u54B1\u4EEC\u4FDD\u6301\u8054\u7CFB\uFF01\u201D`) : (recordRep(s2, { trust: 1 }), `\u4F60\u793C\u8C8C\u70B9\u5230\u4E3A\u6B62\u3001\u4E25\u5B88\u8F6C\u4F1A\u5206\u5BF8\uFF0C${x}\u5C0A\u91CD\u4F60\u7684\u4E13\u4E1A\u6001\u5EA6\uFF0C\u6CA1\u6709\u591A\u4F59\u98CE\u6CE2\u3002`);
    }
    case "jianghu:coach_reunion": {
      let oppClub = s2.world.clubs[pl.oppClub]?.name || "\u5BF9\u624B";
      return code === "warm_mentor" ? (shiftRel(L, s2, e, a, staff.coach, 1), recordRep(s2, { kind: 1, trust: 1 }, { author: x, tag: oppClub + "\u4E3B\u5E05 \xB7 \u5E08\u5F92\u91CD\u9022", uid: a, club: pl.oppClub, text: `\u518D\u89C1\u5F53\u5E74\u5E26\u6211\u8E22\u7403\u7684\u6069\u5E08${pName(s2, staff.coach)}\uFF0C\u573A\u4E0A\u5404\u4E3A\u5176\u4E3B\uFF0C\u573A\u4E0B\u6C38\u8FDC\u656C\u91CD\uFF01` }), `\u4F60\u7B11\u7740\u62CD\u62CD${x}\u7684\u80A9\uFF1A\u201C\u5F53\u5E74\u6211\u5C31\u770B\u5F97\u51FA\u4F60\u65E9\u665A\u8981\u62FF\u8D77\u6559\u97AD\u3002\u201D\u6614\u65E5\u5F1F\u5B50\u4E00\u8138\u52A8\u5BB9\u3002`) : (shiftSquadEnergy(s2, 3), addMech(e, "\u5168\u961F\u6597\u5FD7/\u4F53\u80FD +3%", "good"), recordRep(s2, { bold: 1 }), "\u4F60\u6536\u8D77\u79C1\u60C5\uFF0C\u70B9\u660E\u201C\u4ECA\u65E5\u5404\u4E3A\u5176\u4E3B\uFF0C\u6559\u5BFC\u7559\u5230\u8D5B\u540E\u201D\uFF0C\u5168\u961F\u7CBE\u795E\u4E00\u632F\u3002");
    }
    case "jianghu:exstaff_tip": {
      let oppClub = s2.world.clubs[pl.oppClub]?.name || "\u5BF9\u624B";
      if (code === "use_tip")
        return shiftSquadEnergy(s2, 4), addMech(e, "\u9488\u5BF9\u5907\u6218\u4F53\u80FD +4%", "good"), `${x}\u7ED3\u5408\u5728${oppClub}\u5171\u4E8B\u65F6\u7684\u7ECF\u9A8C\u62C6\u89E3\u4E86\u5BF9\u65B9\u7684\u4E60\u60EF\u5957\u8DEF\uFF0C\u5168\u961F\u8BAD\u7EC3\u7701\u529B\u53C8\u7CBE\u51C6\u3002`;
      let oppStar = pl.oppStar;
      return oppStar && s2.world.people[oppStar] ? (shiftRel(L, s2, e, oppStar, staff.coach, 1), recordRep(s2, { kind: 1 }), `\u4F60\u6258${x}\u7ED9\u524D\u4E1C\u5BB6\u8001\u719F\u4EBA\u5E26\u53BB\u95EE\u5019\uFF0C${oppClub}\u5934\u724C${pName(s2, oppStar)}\u542C\u5B8C\u4E5F\u5BF9\u4F60\u9887\u6709\u597D\u611F\u3002`) : (recordRep(s2, { kind: 1 }), `\u4F60\u53EA\u7B11\u8BF4\u8E22\u7403\u8BB2\u7A76\u5802\u5802\u6B63\u6B63\uFF0C\u8FD9\u4EFD\u98CE\u5EA6\u8BA9${x}\u5FC3\u91CC\u66F4\u52A0\u670D\u6C14\u3002`);
    }
    case "lifecycle:growth": {
      let p = s2.world.people[a], c = s2.club;
      if (!p) return "\u51B3\u5B9A\u5DF2\u8BB0\u5F55\u5728\u6267\u6559\u624B\u8BB0\u3002";
      if (p.lc ??= {}, p.lc.gEv = 1, code === "push_growth") {
        let res2 = grantEventXp(s2, p, c, 35, "\u6210\u957F\u671F\u52A0\u7EC3\u7A81\u7834");
        shiftEnergy(s2, a, -6);
        let ext = R() < 0.35 && (p.lc.gBonus || 0) < 2;
        return ext ? (p.lc.gBonus = clamp((p.lc.gBonus || 0) + 1, -2, 2), p.lc.tag = "\u6210\u957F\u671F\u51B2\u523A") : p.lc.tag = "\u7A33\u6B65\u6210\u957F\u671F", shiftRel(L, s2, e, a, staff.coach, 1), addMech(e, res2.broke ? `\u7A81\u7834\uFF01${res2.detail}` : res2.capped ? "\u672C\u5B63\u7A81\u7834\u989D\u5EA6\u5DF2\u6EE1" : `${x} \u6210\u957F\u8FDB\u5EA6 +35%`, "good"), addMech(e, `${x} \u4F53\u80FD \u22126%`, "bad"), ext && addMech(e, "\u6210\u957F\u671F\u6F5C\u529B\u5EF6\u957F", "good"), memory(s2, a, ext ? "\u6210\u957F\u671F\u52A0\u7EC3\u594F\u6548\uFF0C\u72B6\u6001\u4E0A\u5347\u52BF\u5934\u5F97\u4EE5\u5EF6\u7EED" : "\u6210\u957F\u671F\u4E3B\u52A8\u52A0\u7EC3\uFF0C\u5B9E\u6218\u611F\u89C9\u660E\u663E\u63D0\u5347"), `${x}\u4E8C\u8BDD\u4E0D\u8BF4\u52A0\u7EC3\u4E86\u4E00\u4E2A\u6708\u6298\u8FD4\u4E0E\u5BF9\u6297\uFF0C\u4F53\u80FD\u7565\u663E\u5403\u7D27\u4F46\u811A\u4E0B\u8D8A\u6765\u8D8A\u6709\u6570\u3002${res2.broke ? `\u5F53\u573A\u5B8C\u6210\u7A81\u7834\uFF1A${res2.detail}\uFF01` : ""}${ext ? `${docName}\u53CD\u9988\u4ED6\u7684\u8EAB\u4F53\u6062\u590D\u5F39\u6027\u8D85\u51FA\u9884\u671F\uFF0C\u8FD9\u80A1\u4E0A\u5347\u52BF\u5934\u8FD8\u80FD\u518D\u591A\u8D70\u4E00\u9635\u3002` : ""}`;
      }
      if (code === "polish_iq") {
        let pool = (group2(p) === 0 ? [11, 9, 3] : [3, 4, 9]).filter((i) => p.attributes[i] < 9);
        if (pool.length && R() < 0.5) {
          let k = pool.slice().sort((u, v) => p.attributes[u] - p.attributes[v])[0];
          p.attributes[k]++, p.lc.tag = "\u7403\u5546\u6253\u78E8\u4E2D", memory(s2, a, "\u4E13\u9879\u6253\u78E8\u6218\u672F\u7406\u89E3\uFF0C" + skills[k] + "\u63D0\u5347\u5230 " + p.attributes[k]), addMech(e, `${skills[k]} +1\uFF08\u5F53\u524D ${p.attributes[k]}\uFF09`, "good");
        } else {
          let res2 = grantEventXp(s2, p, c, 25, "\u6218\u672F\u7406\u89E3\u63D0\u5347");
          p.lc.tag = "\u7403\u5546\u6253\u78E8\u4E2D", addMech(e, res2.broke ? `\u7A81\u7834\uFF01${res2.detail}` : res2.capped ? "\u672C\u5B63\u7A81\u7834\u989D\u5EA6\u5DF2\u6EE1" : `${x} \u6210\u957F\u8FDB\u5EA6 +25%`, "good");
        }
        return recordRep(s2, { trust: 1 }), addMech(e, "\u53E3\u7891\xB7\u5B88\u4FE1 +1", "good"), `\u4F60\u6CA1\u50AC\u4ED6\u76F2\u76EE\u51B2\u91CF\uFF0C\u800C\u662F\u5E26\u7740${x}\u53CD\u590D\u62A0\u9009\u4F4D\u4E0E\u51FA\u7403\u65F6\u673A\u3002\u4ED6\u8E22\u5F97\u6108\u53D1\u51B7\u9759\uFF0C\u6559\u7EC3\u7EC4\u98CE\u8BC4\u4E5F\u8DDF\u7740\u66F4\u7A33\u3002`;
      }
      let res = grantEventXp(s2, p, c, 18, "\u592F\u5B9E\u57FA\u7840\u7A33\u6B65\u6210\u957F");
      return p.lc.tag = "\u7A33\u6B65\u6210\u957F\u671F", shiftRel(L, s2, e, a, staff.coach, 1), addMech(e, res.broke ? `\u7A81\u7834\uFF01${res.detail}` : res.capped ? "\u672C\u5B63\u7A81\u7834\u989D\u5EA6\u5DF2\u6EE1" : `${x} \u6210\u957F\u8FDB\u5EA6 +18%`, "good"), `${x}\u653E\u5E73\u5FC3\u6001\u6309\u8282\u594F\u6253\u57FA\u7840\uFF0C${res.broke ? `\u987A\u52BF\u6C34\u5230\u6E20\u6210\u7A81\u7834\uFF1A${res.detail}\u3002` : "\u7B11\u5BB9\u660E\u663E\u8F7B\u677E\u4E0D\u5C11\uFF0C\u548C\u6559\u7EC3\u7EC4\u4E5F\u66F4\u9ED8\u5951\u4E86\u3002"}`;
    }
    case "lifecycle:early_decline": {
      let p = s2.world.people[a], c = s2.club;
      if (!p) return "\u51B3\u5B9A\u5DF2\u8BB0\u5F55\u5728\u6267\u6559\u624B\u8BB0\u3002";
      if (p.lc ??= {}, p.lc.dEv = 1, code === "medical_shield") {
        let nextGame = s2.weeks.flatMap((w) => w.games).find((g) => g.id === pl.fixtureId && !g.result) || s2.weeks.flatMap((w) => w.games).find((g) => g.away !== null && !g.result && [g.home, g.away].includes(c));
        return nextGame && (L.outForMatch[a] = nextGame.id, (L.outReason ??= {})[a] = "\u79D1\u5B66\u51CF\u8D1F\u8F6E\u4F11\uFF0C\u7F3A\u5E2D\u672C\u573A", (L.people[a] ??= { name: x }).out = nextGame.id, addMech(e, `${x} \u79D1\u5B66\u8F6E\u4F11\u7F3A\u5E2D\u672C\u573A`, "neutral")), p.lc.shieldYear = s2.season + 1, p.lc.tag = "\u51CF\u8D1F\u4FDD\u62A4\u4E2D", shiftRel(L, s2, e, staff.doctor, staff.coach, 1), addMech(e, "\u4E0B\u5B63\u8EAB\u4F53\u4E0B\u6ED1\u5F97\u5230\u4FDD\u62A4", "good"), memory(s2, a, "\u6559\u7EC3\u4E0E\u961F\u533B\u53CA\u65F6\u542F\u52A8\u51CF\u8D1F\u4FDD\u62A4\u65B9\u6848\uFF0C\u8EAB\u4F53\u8D1F\u62C5\u5F97\u4EE5\u7F13\u89E3"), `\u4F60\u62CD\u677F\u542C\u4ECE${docName}\u7684\u9884\u8B66\uFF0C\u7ED9${x}\u5B89\u6392\u79D1\u5B66\u8F6E\u4F11\u4E0E\u6062\u590D\u8BA1\u5212\u3002\u4ED6\u8D77\u521D\u8FD8\u6709\u70B9\u4E0D\u7518\u5FC3\uFF0C\u4F46\u542C\u5B8C\u76D1\u6D4B\u6570\u636E\u540E\u4E5F\u9ED8\u9ED8\u70B9\u5934\u8BA4\u53EF\u4E86\u4F60\u7684\u8FDC\u89C1\u3002`;
      }
      if (code === "retool_brain") {
        let dropIdx = p.attributes[0] > 2 ? 0 : p.attributes[2] > 2 ? 2 : -1;
        dropIdx >= 0 && p.attributes[dropIdx]--;
        let upPool = (group2(p) === 0 ? [11, 9, 3] : [3, 4, 9]).filter((i) => p.attributes[i] < 10), upLabel = "";
        if (upPool.length) {
          let upIdx = upPool.slice().sort((u, v) => p.attributes[u] - p.attributes[v])[0];
          p.attributes[upIdx]++, upLabel = `${skills[upIdx]} +1`;
        }
        return p.lc.dBonus = clamp((p.lc.dBonus || 0) + 1, -2, 2), p.lc.tag = "\u8F6C\u578B\u9760\u8111\u8E22", dropIdx >= 0 && addMech(e, `${skills[dropIdx]} \u22121`, "bad"), upLabel && addMech(e, upLabel, "good"), addMech(e, "\u7403\u98CE\u8F6C\u578B\uFF0C\u5EF6\u7F13\u4E0B\u6ED1", "good"), memory(s2, a, "\u4E3B\u52A8\u8F6C\u578B\u8C03\u6574\u7403\u98CE\uFF0C\u4EE5\u7ECF\u9A8C\u4E0E\u6280\u672F\u5F25\u8865\u8DD1\u52A8\u6D88\u8017"), `\u4F60\u548C${x}\u644A\u5F00\u5F55\u50CF\u804A\u4E86\u6574\u6574\u534A\u5C0F\u65F6\uFF0C\u5E72\u8106\u8BA9\u4ED6\u6536\u8D77\u65E0\u8C13\u6298\u8FD4\uFF0C\u628A\u7CBE\u529B\u5168\u653E\u5728\u9009\u4F4D\u548C\u4E00\u811A\u51FA\u7403\u4E0A\u3002\u8001\u672C\u884C\u6162\u6162\u7FFB\u51FA\u65B0\u82B1\u6837\u3002`;
      }
      return shiftSquadEnergy(s2, 3), shiftRel(L, s2, e, a, staff.coach, 1), p.lc.riskYear = s2.season + 1, p.lc.tag = "\u5E26\u8D1F\u8377\u786C\u62FC", addMech(e, "\u5168\u961F\u6597\u5FD7/\u4F53\u80FD +3%", "good"), addMech(e, "\u4E0B\u5B63\u8EAB\u4F53\u4E0B\u6ED1\u98CE\u9669\u4E0A\u5347", "bad"), memory(s2, a, "\u5728\u4F53\u80FD\u9884\u8B66\u671F\u9009\u62E9\u5E26\u8D1F\u8377\u786C\u62FC\u4EE5\u7A33\u4F4F\u4E3B\u529B\u4F4D\u7F6E"), `${x}\u611F\u6FC0\u4F60\u4F9D\u7136\u767E\u5206\u767E\u4FE1\u4EFB\u4ED6\u7684\u4E3B\u529B\u4F4D\u7F6E\uFF0C\u66F4\u8863\u5BA4\u58EB\u6C14\u4E5F\u8DDF\u7740\u4E00\u9707\u3002\u4E0D\u8FC7${docName}\u8FD8\u662F\u5728\u5907\u5FD8\u5F55\u91CC\u6084\u6084\u5212\u4E86\u4E00\u9053\u7EA2\u7EBF\u2014\u2014\u4E0B\u5B63\u4F11\u8D5B\u671F\u6050\u6015\u5F97\u8FD8\u8FD9\u7B14\u8D26\u3002`;
    }
    case "lifecycle:aged_twilight": {
      let p = s2.world.people[a], c = s2.club;
      if (!p) return "\u51B3\u5B9A\u5DF2\u8BB0\u5F55\u5728\u6267\u6559\u624B\u8BB0\u3002";
      if (p.lc ??= {}, p.lc.aEv = 1, code === "fight_time") {
        let lc = computeLifecycle(p), docLvl = s2.world.clubs[c].staff?.[3]?.level || 3, chance = agedResistChance(years(s2, p), lc.declineStart, docLvl);
        return R() < chance ? (p.lc.halfShieldYear = s2.season + 1, p.lc.tag = "\u9006\u9F84\u4FDD\u72B6\u6001", shiftRel(L, s2, e, a, staff.coach, 1), addMech(e, "\u6210\u529F\u5EF6\u7F13\u4E0B\u5B63\u4E0B\u6ED1", "good"), memory(s2, a, "\u66AE\u5E74\u81EA\u5F8B\u82E6\u7EC3\u9006\u52BF\u9876\u4F4F\u8EAB\u4F53\u6ED1\u5761\uFF0C\u518D\u4FDD\u4E00\u5E74\u5DC5\u5CF0\u4F59\u6656"), `\u8C01\u4E5F\u6CA1\u60F3\u5230\u8FD9\u540D\u8001\u5C06\u9760\u7740\u8FD1\u4E4E\u82DB\u523B\u7684\u4F5C\u606F\u4E0E\u52A0\u7EC3\u771F\u9876\u4F4F\u4E86\u5C81\u6708\u4FB5\u8680\uFF01${docName}\u770B\u7740\u4F53\u6D4B\u62A5\u544A\u8FDE\u8FDE\u611F\u53F9\uFF1A\u201C\u8FD9\u81EA\u5F8B\u7B80\u76F4\u50CF\u5E74\u8F7B\u4EBA\u3002\u201D`) : (p.lc.riskYear = s2.season + 1, p.lc.tag = "\u9006\u9F84\u62FC\u640F\u671F", addMech(e, "\u5C81\u6708\u96BE\u6321\uFF0C\u4E0B\u5B63\u4E0B\u6ED1\u538B\u529B\u589E\u52A0", "bad"), memory(s2, a, "\u66AE\u5E74\u5F3A\u884C\u51B2\u523A\u4F46\u8EAB\u4F53\u8D1F\u8377\u52A0\u91CD\uFF0C\u6062\u590D\u6108\u53D1\u5403\u529B"), `${x}\u54AC\u7740\u7259\u52A0\u5B8C\u6BCF\u5802\u8BFE\uFF0C\u773C\u795E\u4F9D\u65E7\u5014\u5F3A\uFF0C\u4F46\u8D5B\u540E\u51B0\u6577\u888B\u8D8A\u6765\u8D8A\u539A\u3002${docName}\u79C1\u4E0B\u53F9\u6C14\uFF1A\u201C\u4ED6\u5C3D\u529B\u4E86\uFF0C\u53EA\u662F\u65F6\u95F4\u7EC8\u7A76\u4E0D\u9976\u4EBA\u3002\u201D`);
      }
      if (code === "mentor_youth") {
        let ids = s2.world.clubs[c].shirts || [], kidId = pl.kidId && ids.includes(pl.kidId) && pl.kidId !== a ? pl.kidId : ids.filter((id2) => id2 !== a && s2.world.people[id2]).sort((u, v) => years(s2, s2.world.people[u]) - years(s2, s2.world.people[v]))[0];
        if (kidId) {
          let kid = s2.world.people[kidId], res = grantEventXp(s2, kid, c, 35, `\u8001\u5C06${x}\u4EB2\u6388\u7ECF\u9A8C`);
          shiftRel(L, s2, e, a, kidId, 1), addMech(e, res.broke ? `${kid.name} \u7A81\u7834\uFF1A${res.detail}` : res.capped ? `${kid.name} \u672C\u5B63\u7A81\u7834\u5DF2\u6EE1` : `${kid.name} \u6210\u957F\u8FDB\u5EA6 +35%`, "good"), memory(s2, a, "\u5728\u751F\u6DAF\u66AE\u5E74\u503E\u56CA\u76F8\u6388\u63D0\u643A\u961F\u5185\u65B0\u79C0" + kid.name);
        }
        return p.lc.tag = "\u66F4\u8863\u5BA4\u5BFC\u5E08", recordRep(s2, { kind: 1 }), addMech(e, "\u53E3\u7891\xB7\u5BBD\u539A +1", "good"), `${x}\u7B11\u7740\u628A\u81EA\u5DF1\u7684\u62A4\u817F\u677F\u548C\u591A\u5E74\u7B14\u8BB0\u585E\u7ED9\u961F\u91CC\u7684\u5E74\u8F7B\u4EBA\uFF0C\u8D5B\u524D\u6F14\u7EC3\u4E00\u904D\u904D\u62C6\u89E3\u7EC6\u8282\u3002\u66F4\u8863\u5BA4\u91CC\u5927\u5BB6\u90FD\u670D\u4ED6\u8FD9\u4EFD\u683C\u5C40\u3002`;
      }
      return p.attributes[9] < 10 && (p.attributes[9]++, addMech(e, `\u7CBE\u795E +1\uFF08\u5F53\u524D ${p.attributes[9]}\uFF09`, "good")), p.lc.rBonus = clamp((p.lc.rBonus || 0) + 1, -1, 2), p.lc.tag = "\u4ECE\u5BB9\u8001\u5C06\u671F", shiftRel(L, s2, e, a, staff.coach, 1), addMech(e, "\u8F6E\u6362\u8282\u594F\u66F4\u4ECE\u5BB9\uFF0C\u7EED\u822A\u589E\u5F3A", "good"), memory(s2, a, "\u653E\u5E73\u5FC3\u6001\u63A5\u53D7\u8F6E\u6362\u8282\u594F\uFF0C\u5728\u66F4\u8863\u5BA4\u6108\u53D1\u5B9A\u6D77\u795E\u9488"), `${x}\u7AEF\u8D77\u8336\u676F\u7B11\u7740\u8BF4\uFF1A\u201C\u5E74\u8F7B\u65F6\u60F3\u8E22\u6EE1\u6BCF\u4E00\u5206\u949F\uFF0C\u73B0\u5728\u61C2\u4E86\u600E\u4E48\u628A\u6BCF\u4E00\u5206\u949F\u8E22\u5728\u5200\u5203\u4E0A\u3002\u201D\u6709\u4ED6\u5728\u66FF\u8865\u5E2D\u5750\u9547\uFF0C\u5168\u961F\u5FC3\u91CC\u90FD\u8E0F\u5B9E\u3002`;
    }
    default: {
      let fn = SPECIAL_RESOLVERS[e.arc];
      return fn ? fn({ L, s: s2, e, code, a, b, x, y, staff, shiftRel, addLedger, docName, fanName }) : "\u51B3\u5B9A\u5DF2\u8BB0\u5F55\u5728\u6267\u6559\u624B\u8BB0\u3002";
    }
  }
}
var SPECIAL_RESOLVERS = {
  brawl_food: ({ L, s: s2, e, code, a, b, x, y, staff, shiftRel: shiftRel2, addLedger: addLedger2 }) => code === "fine_both" ? (recordClubCash(s2, "\u961F\u89C4\u7F5A\u91D1\u5165\u8D26", 50), addMech(e, "\u961F\u89C4\u7F5A\u91D1 +5 \u4E07", "neutral"), shiftRel2(L, s2, e, a, b, -1), "\u4E24\u4EBA\u9ED1\u7740\u8138\u5404\u638F\u4E86\u94B1\uFF08\u7F5A\u91D1 5 \u4E07\u5165\u8D26\uFF09\uFF0C\u4F46\u665A\u4E0A\u805A\u9910\u65F6\u4E0D\u77E5\u8C01\u8BB2\u4E86\u4E2A\u51B7\u7B11\u8BDD\uFF0C\u6C14\u6C1B\u603B\u7B97\u677E\u4E86\u4E9B\u3002") : code === "side_victim" ? (shiftRel2(L, s2, e, a, staff.coach, 1), shiftRel2(L, s2, e, b, staff.coach, -1), shiftRel2(L, s2, e, a, b, -1), addLedger2(L, b, { year: s2.season, day: e.day, tag: "brawl_partner", who: a, detail: `\u56E0\u66F4\u8863\u5BA4\u51B2\u7A81\u88AB\u7F5A\u9053\u6B49\uFF0C\u4E0E${x}\u7ED3\u4E0B\u6881\u5B50`, eventId: e.id }), `${y}\u786C\u7740\u5934\u76AE\u9053\u4E86\u6B49\uFF0C\u4F46\u4E4B\u540E\u6574\u6574\u4E00\u5468\u5728\u66F4\u8863\u5BA4\u90FD\u7ED5\u7740${x}\u8D70\u3002`) : `\u7B2C\u4E8C\u5929\u62A2\u5708\u56F4\u4E86\u5168\u961F\u770B\u70ED\u95F9\uFF0C\u4E24\u4EBA\u8E22\u5B8C\u7B11\u6210\u4E00\u56E2\uFF0C${y}\u613F\u8D4C\u670D\u8F93\u4E70\u4E86\u4E00\u5927\u7BB1\u51B0\u7F8E\u5F0F\uFF0C\u8FD9\u573A\u8352\u8BDE\u67B6\u53CD\u5012\u628A\u4E24\u4EBA\u6253\u719F\u4E86\u3002`,
  brawl_photo: (ctx) => SPECIAL_RESOLVERS.brawl_food(ctx),
  bus_playlist: (ctx) => SPECIAL_RESOLVERS.brawl_food(ctx),
  noodle_eggs: ({ L, e, code, a, x }) => (L.pendingBets.push({ eventId: e.id, kind: "noodle_eggs", a }), code === "accept_fun" ? `\u9762\u9986\u8001\u677F\u5F53\u573A\u5728\u7EA2\u7EB8\u5E95\u4E0B\u8865\u4E86\u4E00\u884C\u201C\u6559\u7EC3\u52A0\u7801\u53CC\u9EC4\u86CB\u201D\uFF0C${x}\u7B11\u9A82\uFF1A\u201C\u8FD9\u4E0B\u540E\u536B\u8C01\u6F0F\u4EBA\u6211\u8DDF\u8C01\u6025\u3002\u201D` : `${x}\u677E\u4E86\u53E3\u6C14\uFF1A\u201C\u8FD8\u662F\u6559\u7EC3\u61C2\u6211\uFF0C\u8BA9\u6211\u5B89\u5B89\u9759\u9759\u6251\u7403\u6BD4\u5565\u90FD\u5F3A\u3002\u201D`),
  barber_bet: ({ L, e, code, a, x }) => (L.pendingBets.push({ eventId: e.id, kind: "barber_bet", a }), code === "join_bet" ? `\u66F4\u8863\u5BA4\u77AC\u95F4\u6CB8\u817E\uFF0C\u961F\u53CB\u4EEC\u7EB7\u7EB7\u628A\u81EA\u5DF1\u7684\u5934\u53D1\u4EAE\u51FA\u6765\u8BA9${x}\u4E00\u5B9A\u4E89\u6C14\u3002` : `${x}\u5410\u5410\u820C\u5934\uFF1A\u201C\u660E\u767D\uFF0C\u6211\u5148\u628A\u5C04\u95E8\u7EC3\u51C6\uFF0C\u4FDD\u4F4F\u5934\u53D1\u8981\u7D27\u3002\u201D`),
  fan_birthday: ({ L, s: s2, e, code, a, b, shiftRel: shiftRel2 }) => code === "send_both" ? (shiftRel2(L, s2, e, a, b, 1), "\u5468\u672B\u90A3\u5929\u5C0F\u5B69\u770B\u89C1\u4E24\u4EBA\u5728\u95E8\u5916\u62CE\u7740\u86CB\u7CD5\uFF0C\u6FC0\u52A8\u5F97\u628A\u521A\u80CC\u597D\u7684\u53F0\u8BCD\u5168\u5FD8\u4E86\uFF0C\u53EA\u618B\u51FA\u4E00\u53E5\u201C\u4F60\u4EEC\u6BD4\u7535\u89C6\u91CC\u9AD8\u591A\u4E86\u201D\u3002") : "\u5168\u961F\u56F4\u7740\u955C\u5934\u5531\u8DD1\u8C03\u4E86\u4E09\u56DE\uFF0C\u5C0F\u5B69\u5988\u5988\u56DE\u4FE1\u8BF4\u5B69\u5B50\u628A\u89C6\u9891\u53CD\u590D\u770B\u4E86\u4E8C\u5341\u904D\u3002",
  rain_umbrella: ({ L, e, a }) => (L.pendingBets.push({ eventId: e.id, kind: "rain_umbrella", a }), "\u5927\u5BB6\u628A\u90A3\u628A\u4EAE\u9EC4\u8272\u5C0F\u4F1E\u7ACB\u5728\u66F4\u8863\u5BA4\u6B63\u4E2D\uFF0C\u5168\u961F\u770B\u7740\u5B83\u7B11\u4E86\u534A\u5929\u3002"),
  pet_referee: ({ L, s: s2, e, code, a, b, x, y, staff, shiftRel: shiftRel2 }) => code === "adjust_shoot" ? (shiftRel2(L, s2, e, a, staff.coach, 1), `${x}\u4E24\u5934\u90FD\u6CA1\u803D\u8BEF\u3002\u56DE\u6765\u65F6\u88E4\u817F\u4E0A\u591A\u4E86\u4E00\u6392\u7259\u5370\uFF0C\u4F46\u4ED6\u575A\u6301\u8BF4\u201C\u90A3\u53EA\u91D1\u6BDB\u786E\u5B9E\u8D8A\u4F4D\u5728\u5148\u201D\u3002`) : `${y}\u5439\u5F97\u6781\u8BA4\u771F\uFF0C\u5C45\u7136\u7ED9\u4E00\u53EA\u4E0D\u80AF\u8D77\u8DD1\u7684\u6CD5\u6597\u638F\u4E86\u5F20\u9EC4\u724C\uFF0C\u73B0\u573A\u89C6\u9891\u5728\u540C\u57CE\u706B\u4E86\u4E00\u6574\u5929\u3002`,
  rival_shirt: ({ L, s: s2, e, code, a, x, staff, shiftRel: shiftRel2 }) => code === "humor_reply" ? (shiftRel2(L, s2, e, a, staff.coach, 1), `${x}\u53D1\u4E86\u5F20\u7A7F\u7740\u672C\u961F\u5916\u5957\u62CE\u4E24\u6346\u5927\u8471\u7684\u7167\u7247\uFF0C\u914D\u6587\u201C\u4E70\u83DC\u4E13\u7528\uFF0C\u7EDD\u4E0D\u8F6C\u4F1A\u201D\uFF0C\u8BC4\u8BBA\u533A\u77AC\u95F4\u7B11\u6210\u4E00\u7247\u3002`) : `\u4E24\u5929\u540E\u98CE\u6CE2\u81EA\u5DF1\u6563\u4E86\uFF0C\u4F46\u961F\u53CB\u4EEC\u6574\u5468\u90FD\u6545\u610F\u7BA1${x}\u53EB\u201C\u7279\u4EA7\u4EE3\u8D2D\u201D\u3002`,
  mystery_scout: ({ L, s: s2, e, code, a, x, y, staff, shiftRel: shiftRel2 }) => code === "tell_truth" ? (shiftRel2(L, s2, e, a, staff.coach, 1), `${x}\u957F\u8212\u4E00\u53E3\u6C14\uFF0C\u8F6C\u5934\u9017${y}\uFF1A\u201C\u884C\u554A\u5C0F\u5B50\uFF0C\u4E0B\u6B21\u4EBA\u5BB6\u518D\u6765\u8BB0\u5F97\u628A\u978B\u64E6\u4EAE\u3002\u201D`) : `${x}\u88AB\u4F60\u9017\u7B11\u4E86\uFF1A\u201C\u884C\uFF0C\u4E0B\u6B21\u4ED6\u518D\u6765\uFF0C\u6211\u4E89\u53D6\u8FDE\u4ED6\u7B14\u8BB0\u90FD\u5199\u6EE1\u3002\u201D`,
  penalty_duel: ({ L, s: s2, e, code, a, b, x, y, staff, shiftRel: shiftRel2 }) => code === "pick_a" ? (shiftRel2(L, s2, e, a, staff.coach, 1), shiftRel2(L, s2, e, b, staff.coach, -1), `${x}\u5F97\u610F\u5730\u51B2${y}\u626C\u4E86\u626C\u7709\u6BDB\uFF1A\u201C\u542C\u89C1\u6CA1\uFF0C\u8001\u8001\u5B9E\u5B9E\u7ED9\u6211\u51B2\u7981\u533A\u8865\u5C04\u3002\u201D`) : code === "pick_b" ? (shiftRel2(L, s2, e, b, staff.coach, 1), shiftRel2(L, s2, e, a, staff.coach, -1), `${y}\u7ACB\u523B\u53BB\u52A0\u7EC3\u4E86\u4E00\u7EC4\u52FA\u5B50\u70B9\u7403\uFF0C\u88AB\u95E8\u5C06\u76F4\u63A5\u6CA1\u6536\uFF0C\u7B11\u7FFB\u5168\u573A\u3002`) : "\u4E24\u4EBA\u90FD\u670D\u6C14\u8FD9\u4E2A\u89C4\u77E9\uFF0C\u4E92\u76F8\u62CD\u4E86\u62CD\u624B\uFF1A\u201C\u884C\uFF0C\u5230\u65F6\u5019\u8C01\u9020\u7684\u8C01\u4E3B\u7F5A\uFF0C\u522B\u6002\uFF01\u201D",
  lucky_boots: ({ L, s: s2, e, code, a, b, x, y, staff, shiftRel: shiftRel2 }) => code === "force_wash" ? (shiftRel2(L, s2, e, b, staff.coach, 1), shiftRel2(L, s2, e, a, staff.coach, -1), `${x}\u542B\u6CEA\u628A\u978B\u9001\u53BB\u6E05\u6D17\uFF0C\u5634\u91CC\u5FF5\u5FF5\u6709\u8BCD\u3002\u7B2C\u4E8C\u5929\u66F4\u8863\u5BA4\u7EC8\u4E8E\u80FD\u6B63\u5E38\u547C\u5438\u4E86\uFF0C\u5168\u961F\u96C6\u4F53\u8D77\u7ACB\u9F13\u638C\u3002`) : `\u8D70\u5ECA\u9633\u53F0\u4E0A\u591A\u4E86\u4E00\u4E2A\u8D34\u7740\u201C\u5371\u9669\u54C1\u52FF\u52A8\u201D\u7684\u978B\u7BB1\uFF0C${y}\u7EC8\u4E8E\u6458\u4E0B\u4E86\u53E3\u7F69\u3002`,
  fire_alarm: ({ s: s2, e, code, x, y }) => code === "sleep_in" ? (shiftSquadEnergy(s2, 5), addMech(e, "\u5168\u961F\u4F53\u80FD +5%", "good"), `\u5168\u961F\u6B22\u547C\u7740\u6563\u56DE\u623F\u95F4\u8865\u89C9\uFF08\u5168\u961F\u4F53\u80FD +5%\uFF09\u3002\u53EA\u6709${x}\u5600\u5495\uFF1A\u201C\u90A3\u6211\u767D\u62B1\u7740\u6218\u672F\u677F\u4E0B\u5341\u5C42\u697C\u4E86\uFF1F\u201D`) : `\u5927\u5BB6\u6309\u539F\u5B9A\u8282\u594F\u96C6\u5408\uFF0C${y}\u4E00\u8FB9\u53D1\u6C34\u4E00\u8FB9\u8BF4\uFF1A\u201C\u4E0B\u6B21\u518D\u8BEF\u62A5\uFF0C\u6211\u6539\u62B1\u5496\u5561\u673A\u4E0B\u6765\u3002\u201D`,
  banner_typo: ({ L, s: s2, e, code, a, x, staff, shiftRel: shiftRel2 }) => code === "fix_it" ? (shiftRel2(L, s2, e, a, staff.coach, 1), `\u7B2C\u4E8C\u5929\u65B0\u6A2A\u5E45\u6302\u4E86\u51FA\u6765\uFF0C\u5B57\u8FF9\u7AEF\u6B63\u5F97\u50CF\u5B57\u5E16\u3002${x}\u6084\u6084\u677E\u4E86\u53E3\u6C14\u3002`) : `${x}\u54AC\u54AC\u7259\u8BA4\u4E86\u65B0\u5916\u53F7\uFF0C\u4E0B\u573A\u70ED\u8EAB\u671D\u5317\u770B\u53F0\u6325\u624B\u65F6\uFF0C\u5168\u573A\u9F50\u58F0\u558A\u5F97\u9707\u5929\u54CD\uFF0C\u4ED6\u81EA\u5DF1\u4E5F\u4E50\u4E86\u3002`,
  charity_gk: ({ L, s: s2, e, code, a, b, x, y, staff, shiftRel: shiftRel2 }) => code === "allow_safe" ? (shiftRel2(L, s2, e, a, b, 1), `${x}\u771F\u7528\u5C0F\u817F\u809A\u6321\u51FA\u4E00\u4E2A\u70B9\u7403\uFF0C\u561A\u745F\u4E86\u4E00\u6574\u5468\uFF1B${y}\u56DE\u656C\uFF1A\u201C\u4E0B\u56DE\u6211\u5BA2\u4E32\u524D\u950B\u62A2\u4F60\u5C04\u95E8\u3002\u201D`) : (shiftRel2(L, s2, e, a, staff.coach, -1), shiftRel2(L, s2, e, staff.doctor, staff.coach, 1), `${x}\u5600\u5495\u7740\u6458\u4E0B\u624B\u5957\uFF1A\u201C\u884C\u5427\uFF0C\u7701\u5F97\u624B\u6307\u6233\u4F24\u5BB3\u60A8\u5C11\u4E00\u4E2A\u8F6E\u6362\u3002\u201D`),
  jersey_swap: ({ L, s: s2, e, code, a, x, staff, shiftRel: shiftRel2, fanName }) => code === "back_publicly" ? (shiftRel2(L, s2, e, a, staff.coach, 1), shiftRel2(L, s2, e, a, staff.fan, -1), `\u4F60\u7684\u8BDD\u88AB\u7403\u8FF7\u4EE3\u8868${fanName}\u8F6C\u8FDB\u5927\u7FA4\uFF0C\u5927\u90E8\u5206\u7406\u6027\u7403\u8FF7\u58F0\u63F4\uFF0C\u4F46\u770B\u53F0\u4ECD\u6709\u96F6\u661F\u5410\u69FD\u3002${x}\u611F\u52A8\u5730\u8BF4\uFF1A\u201C\u6709\u60A8\u8FD9\u53E5\u8BDD\uFF0C\u573A\u4E0A\u6211\u62FC\u547D\u90FD\u503C\u3002\u201D`) : `${x}\u70B9\u70B9\u5934\uFF1A\u201C\u660E\u767D\uFF0C\u4E0B\u6B21\u6211\u62C9\u4ED6\u8FDB\u901A\u9053\u518D\u6362\uFF0C\u4E0D\u8BA9\u770B\u53F0\u6DFB\u5835\u3002\u201D`
};
function tryAgendaFollowUp(L, s2, day, staff) {
  let c = s2.club, ids = s2.world.clubs[c].shirts, astName = pName(s2, staff.assistant), docName = pName(s2, staff.doctor), boardName = pName(s2, staff.board);
  for (let ag of L.agendas) {
    if (ag.done || ag.settledDay == null || day < ag.settledDay + 2) continue;
    if (!ids.includes(ag.a)) {
      ag.done = !0;
      continue;
    }
    let A = s2.world.people[ag.a], x = A.name, tA = playerTraits(s2, ag.a), isGk = group2(A) === 0, bAlive = ag.b && ids.includes(ag.b), y = bAlive ? pName(s2, ag.b) : "\u961F\u53CB";
    if (ag.type === "seat_fight" && ag.stage === 1) {
      if (ag.stage = 2, ag.done = !0, ag.outcome === "broken") {
        let ally = ids.find((id2) => id2 !== ag.a && id2 !== ag.b && (L.stats[id2]?.last5.filter((m) => m.played).length ?? 5) <= 2), recall = `\u524D\u60C5\uFF1A\u7B2C ${ag.startDay} \u5929\u4F60\u7B54\u5E94${x}\u4E24\u573A\u6709\u6548\u6BD4\u8D5B\u5185\u81F3\u5C11\u51FA\u573A\u4E00\u6B21\uFF0C\u7ED3\u679C\u4E24\u573A\u90FD\u6CA1\u8BA9\u4ED6\u4E0A\u3002`, lines = [
          `${x}\u7ED5\u8FC7\u52A9\u6559${astName}\uFF0C\u76F4\u63A5\u628A\u6700\u8FD1\u4E24\u573A\u7684\u51FA\u573A\u540D\u5355\u62CD\u5728\u684C\u4E0A\u3002`,
          `${x}\uFF1A\u201C\u6211\u6570\u5F97\u5F88\u6E05\u695A\uFF0C\u4E24\u573A\u6211\u90FD\u6CA1\u505C\u8D5B\uFF0C\u4E00\u5206\u949F\u6CA1\u4E0A\u3002\u65E2\u7136\u5F53\u521D\u7B54\u5E94\u4E86\u4E0D\u7B97\u6570\uFF0C\u4EE5\u540E\u6211\u8BF4\u7684\u8BDD\u60A8\u4E5F\u4E0D\u5FC5\u542C\u4E86\u3002\u201D`
        ];
        return ally && lines.push(`\u52A9\u6559${astName}\u4F4E\u58F0\u8865\u4E86\u4E00\u53E5\uFF1A\u201C${pName(s2, ally)}\u521A\u624D\u4E5F\u5728\u95E8\u5916\uFF0C\u961F\u91CC\u51E0\u4E2A\u66FF\u8865\u90FD\u5728\u770B\u60A8\u600E\u4E48\u6536\u573A\u3002\u201D`), emitEvent(L, s2, {
          day,
          kind: "agenda",
          k: "\u5151\u73B0",
          arc: "seat_fight:broken_confront",
          title: "\u5931\u7EA6\u540E\u7684\u644A\u724C",
          recall,
          a: ag.a,
          b: ally || ag.b,
          role: "\u66F4\u8863\u5BA4\u51B2\u7A81",
          actors: [ag.a, ally || ag.b, staff.assistant, staff.coach],
          lines,
          payload: { ally },
          choices: [
            { code: "own_mistake", text: "\u5F53\u9762\u627F\u8BA4\u5931\u7EA6\uFF0C\u89E3\u91CA\u4E34\u573A\u8003\u91CF\uFF0C\u4E0D\u518D\u753B\u65B0\u997C\u4F46\u7ED9\u4ED6\u7559\u4E2A\u4EA4\u4EE3" },
            { code: "hardline", text: "\u5F3A\u786C\u538B\u4E0B\uFF1A\u9996\u53D1\u540D\u5355\u4E3B\u6559\u7EC3\u8BF4\u4E86\u7B97\uFF0C\u4E0D\u63A5\u53D7\u7528\u65E7\u8D26\u65BD\u538B" },
            { code: "open_exit", text: "\u5E72\u8106\u644A\u724C\uFF1A\u5982\u679C\u4F60\u89C9\u5F97\u8FD9\u91CC\u6CA1\u673A\u4F1A\uFF0C\u5B63\u672B\u6211\u5411\u8463\u4E8B\u4F1A\u653E\u884C" }
          ]
        });
      }
      if (ag.outcome === "kept") {
        let recentPlayed = L.stats[ag.a]?.last5.filter((m) => m.played).length || 0, bPlayed = bAlive ? L.stats[ag.b]?.last5.filter((m) => m.played).length || 0 : 5;
        return recentPlayed >= 2 && bAlive ? emitEvent(L, s2, {
          day,
          kind: "agenda",
          arc: "seat_fight:kept_shift",
          title: "\u4E24\u4E2A\u4EBA\u7684\u51FA\u573A\u8868",
          recall: `\u524D\u60C5\uFF1A\u7B2C ${ag.startDay} \u5929\u4F60\u5151\u73B0\u627F\u8BFA\u7ED9\u4E86${x}\u51FA\u573A\uFF0C\u968F\u540E\u4E94\u573A\u4ED6\u8E22\u4E86 ${recentPlayed} \u573A\uFF0C\u540C\u4F4D\u7F6E\u7684${y}\u8E22\u4E86 ${bPlayed} \u573A\u3002`,
          a: ag.a,
          b: ag.b,
          role: "\u8BAD\u7EC3\u573A",
          lines: [
            `\u8BAD\u7EC3\u7ED3\u675F\uFF0C${y}\u53D1\u73B0${x}\u7684\u7B14\u8BB0\u672C\u4E0A\u4E0D\u5149\u8BB0\u7740\u81EA\u5DF1\u7684\u51FA\u573A\u65F6\u95F4\uFF0C\u8FDE${y}\u7684\u4E5F\u6309\u8F6E\u6B21\u6807\u597D\u4E86\u3002`,
            `${y}\uFF1A\u201C\u4F60\u628A\u6211\u7684\u51FA\u573A\u4E5F\u8BB0\u7740\u5462\uFF1F\u201D`,
            `${x}\uFF1A\u201C\u5F53\u7136\u3002\u6559\u7EC3\u4E0A\u6B21\u8BF4\u5230\u505A\u5230\uFF0C\u4E0B\u56DE\u8F6E\u6362\u6211\u5F97\u7B97\u6E05\u8BE5\u8F6E\u5230\u8C01\u3002\u201D`
          ],
          payload: { autoRel: rel54(s2, ag.a, ag.b) >= 0 ? [[ag.a, ag.b, 1]] : [] }
        }) : emitEvent(L, s2, {
          day,
          kind: "agenda",
          arc: "seat_fight:kept_one",
          title: "\u90A3\u4E00\u573A\u7B97\u4EA4\u5DEE\u5417",
          recall: `\u524D\u60C5\uFF1A\u7B2C ${ag.startDay} \u5929\u4F60\u5151\u73B0\u627F\u8BFA\u8BA9${x}\u4E0A\u4E86\u4E00\u573A\uFF0C\u4F46\u4E4B\u540E\u4ED6\u5E76\u6CA1\u5750\u7A33\u4F4D\u7F6E\u3002`,
          a: ag.a,
          b: ag.b,
          role: "\u529E\u516C\u5BA4",
          lines: [
            `${x}\u62FF\u7740\u90A3\u573A\u51FA\u573A\u7684\u5F55\u50CF\u622A\u56FE\u6765\u627E\u4F60\u3002`,
            `${x}\uFF1A\u201C\u6211\u77E5\u9053\u60A8\u6CA1\u98DF\u8A00\uFF0C\u786E\u5B9E\u7ED9\u4E86\u6211\u90A3\u4E00\u573A\u3002\u53EF\u6211\u5C31\u60F3\u95EE\u4E00\u53E5\u5B9E\u8BDD\uFF1A\u90A3\u573A\u662F\u8BA9\u6211\u771F\u7ADE\u4E89\u4E3B\u529B\uFF0C\u8FD8\u662F\u5E94\u4ED8\u5B8C\u5C31\u8BA9\u6211\u56DE\u677F\u51F3\uFF1F\u201D`
          ],
          choices: [
            { code: "real_review", text: "\u5F53\u573A\u6307\u660E\u4ED6\u90A3\u573A\u54EA\u4E24\u4E2A\u56DE\u5408\u8E22\u5F97\u4E0D\u591F\u575A\u51B3\uFF0C\u7ED9\u51FA\u660E\u786E\u6539\u8FDB\u70B9" },
            { code: "pair_drill", text: isGk ? `\u8BA9\u4ED6\u548C${y}\u52A0\u7EC3\u4E00\u7EC4\u6251\u6551\u4E0E\u51FA\u7403\u5BF9\u6297\uFF0C\u51ED\u8868\u73B0\u5B9A\u4E0B\u8F6E\u95E8\u5C06` : `\u8BA9\u4ED6\u548C${y}\u5728\u5206\u7EC4\u5BF9\u6297\u76F4\u63A5\u5BF9\u4F4D\uFF0C\u8D62\u7684\u4E00\u65B9\u4F18\u5148\u8FDB\u4E0B\u8F6E\u5E38\u7528\u9996\u53D1` }
          ]
        });
      }
      if (ag.policy === "honest_no" || ag.policy === "film_race") {
        let playedCount = ag.checks.filter((m) => m.played).length, recall = `\u524D\u60C5\uFF1A\u7B2C ${ag.startDay} \u5929\u4F60\u6CA1\u7ED9${x}\u753B\u51FA\u573A\u5927\u997C\uFF0C\u8BB2\u660E\u4E86\u6309\u72B6\u6001\u548C\u8F6E\u6362\u6807\u51C6\u7528\u4EBA\uFF1B\u968F\u540E\u4E24\u573A\u4ED6\u51FA\u573A ${playedCount} \u6B21\u3002`;
        if (playedCount === 0 && tA.proud)
          return emitEvent(L, s2, {
            day,
            kind: "agenda",
            arc: "seat_fight:honest_pushback",
            title: "\u62FF\u6570\u636E\u6765\u5BF9\u8D26",
            recall,
            a: ag.a,
            b: ag.b,
            role: "\u529E\u516C\u5BA4",
            lines: [
              `${x}\u8FD9\u4E24\u573A\u7167\u6837\u6CA1\u4E0A\uFF0C\u4F46\u4ED6\u6CA1\u53D1\u706B\uFF0C\u800C\u662F\u628A\u52A9\u6559${astName}\u7684\u8BAD\u7EC3\u7EDF\u8BA1\u6253\u5370\u4E86\u51FA\u6765\u3002`,
              `${x}\uFF1A\u201C\u60A8\u4E0A\u6B21\u8BF4\u4E0D\u753B\u997C\u3001\u6309\u72B6\u6001\u7528\u4EBA\uFF0C\u6211\u8BA4\u3002\u53EF\u6211\u8FD9\u5468\u8BAD\u7EC3\u4E09\u9879\u6307\u6807\u90FD\u5728${y}\u524D\u5934\uFF0C\u60A8\u603B\u5F97\u544A\u8BC9\u6211\u5DEE\u5728\u54EA\u513F\u3002\u201D`,
              bAlive ? `${y}\u5728\u65C1\u8FB9\u542C\u89C1\u4E86\uFF1A\u201C\u8BAD\u7EC3\u6211\u786E\u5B9E\u6CA1\u4ED6\u62FC\uFF0C\u8981\u4E0D\u54B1\u4EEC\u771F\u5200\u771F\u67AA\u52A0\u7EC3\u4E00\u7EC4\uFF1F\u201D` : `\u52A9\u6559${astName}\u770B\u4E86\u4E00\u773C\u8868\uFF1A\u201C\u4ED6\u7684\u8BAD\u7EC3\u6295\u5165\u786E\u5B9E\u6CA1\u5F97\u8BF4\u3002\u201D`
            ],
            choices: [
              { code: "explain_tactics", text: "\u8BB2\u6E05\u6218\u672F\u5206\u5DE5\u5DEE\u5F02\uFF0C\u80AF\u5B9A\u4ED6\u7684\u6570\u636E\u5E76\u8BF4\u660E\u5BF9\u9635\u54EA\u7C7B\u5BF9\u624B\u4F1A\u4F18\u5148\u7528\u4ED6" },
              { code: "accept_challenge", text: `\u51C6\u4E86\uFF01\u8BA9${x}\u548C${y}\u5728\u961F\u5185\u8D5B\u76F4\u63A5\u7ADE\u4F4D\uFF0C\u770B\u8C01\u66F4\u9002\u5408\u4E0B\u8F6E\u5BF9\u624B` }
            ]
          });
        let notesTopic = isGk ? "\u5BF9\u624B\u5C04\u624B\u7684\u7F5A\u7403\u548C\u5C04\u95E8\u4E60\u60EF\u7B14\u8BB0" : "\u5BF9\u624B\u8FB9\u8DEF\u7684\u9632\u7EBF\u4E60\u60EF\u7B14\u8BB0";
        return emitEvent(L, s2, {
          day,
          kind: "agenda",
          arc: "seat_fight:honest_earned",
          title: "\u4E0D\u753B\u997C\u53CD\u800C\u8E0F\u5B9E",
          recall,
          a: ag.a,
          b: ag.b,
          role: "\u66F4\u8863\u5BA4",
          lines: playedCount > 0 ? [`${x}\u9760\u81EA\u5DF1\u8E22\u4E0A\u4E86\u573A\u3002\u8D5B\u540E\u4ED6\u5728\u5F55\u50CF\u5BA4\u628A${y}\u53EB\u8FC7\u6765\u4E00\u8D77\u590D\u76D8\u3002`, `${y}\uFF1A\u201C\u4F60\u4E0A\u56DE\u6CA1\u62FF\u5230\u4FDD\u8BC1\uFF0C\u8FD8\u771F\u6CA1\u6CC4\u6C14\u554A\uFF1F\u201D`, `${x}\uFF1A\u201C\u6559\u7EC3\u628A\u4E11\u8BDD\u8BF4\u5728\u524D\u5934\uFF0C\u603B\u6BD4\u5634\u4E0A\u7B54\u5E94\u3001\u540D\u5355\u4E0A\u6CA1\u6211\u5F3A\u3002\u201D`] : [`${x}\u867D\u7136\u8FD9\u4E24\u573A\u4ECD\u6CA1\u767B\u573A\uFF0C\u4F46\u5728\u66F4\u8863\u5BA4\u91CC\u4E3B\u52A8\u627E${y}\u8981\u4E86${notesTopic}\u3002`, `${y}\uFF1A\u201C\u4F60\u771F\u4E0D\u6025\uFF1F\u201D`, `${x}\uFF1A\u201C\u6559\u7EC3\u8BF4\u4E86\u6309\u72B6\u6001\u6392\uFF0C\u6211\u5148\u628A\u529F\u8BFE\u505A\u8DB3\uFF0C\u8F6E\u5230\u6211\u65F6\u522B\u6389\u94FE\u5B50\u3002\u201D`],
          payload: {
            autoRel: playedCount > 0 ? [[ag.a, staff.coach, 1]] : [],
            autoLedger: { pid: ag.a, entry: { tag: "respected_standard", who: ag.b, detail: "\u8BA4\u53EF\u6559\u7EC3\u4E0D\u753B\u997C\u7684\u8F6E\u6362\u6001\u5EA6" } }
          }
        });
      }
      continue;
    }
    if (ag.type === "staff_clash" && ag.stage === 1) {
      ag.stage = 2, ag.done = !0;
      let isDoc = ag.sub === "doctor", staffId = isDoc ? staff.doctor : staff.assistant, staffTitle = isDoc ? `\u961F\u533B${docName}` : `\u52A9\u6559${astName}`, lastCk = ag.checks.at(-1), recall = `\u524D\u60C5\uFF1A\u7B2C ${ag.startDay} \u5929${x}\u516C\u5F00\u9876\u649E${staffTitle}\uFF0C\u4F60\u9009\u62E9\u4E86\u300C${ag.policyLabel}\u300D\u3002`;
      return ag.outcome === "rest_breached" ? emitEvent(L, s2, {
        day,
        kind: "agenda",
        arc: "staff_clash:rest_breached",
        title: "\u8F6E\u4F11\u4EE4\u6210\u4E86\u7A7A\u8BDD",
        recall,
        a: staffId,
        b: ag.a,
        role: "\u533B\u52A1\u5BA4",
        lines: [
          `\u8D5B\u524D\u521A\u8BF4\u597D\u8BA9${x}\u8F6E\u4F11\uFF0C\u7ED3\u679C\u5BF9${lastCk.opp}\u4ED6\u7167\u6837\u9996\u53D1\u8E22\u5B8C\uFF0C\u8D5B\u540E\u4F53\u80FD\u76D1\u6D4B\u76F4\u63A5\u4EAE\u4E86\u7EA2\u706F\uFF08\u989D\u5916 -12% \u4F53\u80FD\uFF09\u3002`,
          `${staffTitle}\u628A\u62A5\u544A\u653E\u5230\u4F60\u684C\u4E0A\uFF1A\u201C\u60A8\u8981\u662F\u89C9\u5F97\u6211\u7684\u5EFA\u8BAE\u788D\u4E8B\uFF0C\u4E0B\u6B21\u76F4\u63A5\u544A\u8BC9\u6211\uFF0C\u522B\u5728\u7403\u5458\u9762\u524D\u7B54\u5E94\u4E86\u53C8\u4E0D\u7B97\u6570\u3002\u201D`
        ],
        payload: { autoRel: [] }
      }) : ag.policy === "back_player" ? ag.outcome === "player_proved" ? emitEvent(L, s2, {
        day,
        kind: "agenda",
        arc: "staff_clash:player_vindicated",
        title: "\u7528\u573A\u4E0A\u8868\u73B0\u56DE\u656C",
        recall,
        a: ag.a,
        b: staffId,
        role: "\u8D5B\u540E\u901A\u9053",
        lines: [
          `\u5BF9${lastCk.opp}\u4E00\u6218\uFF0C${x}\u7528\u5B9E\u6253\u5B9E\u7684\u8868\u73B0\u5E2E\u7403\u961F\u9876\u4E86\u4E0B\u6765\u3002`,
          `${x}\u8DEF\u8FC7\u529E\u516C\u5BA4\u65F6\u671D${staffTitle}\u7728\u4E86\u7728\u773C\uFF1A\u201C\u6211\u65E9\u8BF4\u72B6\u6001\u5728\u7EBF\uFF0C\u8C22\u6559\u7EC3\u4FE1\u6211\u4E00\u56DE\u3002\u201D`,
          `${staffTitle}\u5408\u4E0A\u8BB0\u5F55\u672C\uFF1A\u201C\u8FD9\u573A\u7B97\u4F60\u770B\u51C6\u4E86\uFF0C\u4F46\u4E0B\u56DE\u6570\u636E\u4EAE\u7EA2\u706F\u6211\u8FD8\u662F\u4F1A\u7167\u8BF4\u3002\u201D`
        ],
        payload: { autoRel: [[ag.a, staff.coach, 1]] }
      }) : emitEvent(L, s2, {
        day,
        kind: "agenda",
        arc: "staff_clash:staff_vindicated",
        title: "\u590D\u76D8\u684C\u4E0A\u7684\u6C89\u9ED8",
        recall,
        a: ag.a,
        b: staffId,
        role: "\u5F55\u50CF\u5BA4",
        lines: [
          `\u5BF9${lastCk.opp}\uFF08${lastCk.gf}\u2013${lastCk.ga}\uFF09\uFF0C${x}\u5728\u573A\u4E0A\u660E\u663E\u6162\u4E86\u534A\u62CD\u3002`,
          `${staffTitle}\u628A\u6BD4\u8D5B\u7EDF\u8BA1\u653E\u56DE\u4F60\u9762\u524D\uFF1A\u201C\u6211\u8D5B\u524D\u63D0\u9192\u8FC7\u3002\u60A8\u62A4\u7740\u7403\u5458\u6211\u7406\u89E3\uFF0C\u4F46\u4E0B\u6B21\u80FD\u4E0D\u80FD\u5148\u542C\u5B8C\u4E13\u4E1A\u5224\u65AD\uFF1F\u201D`,
          `${x}\u4F4E\u7740\u5934\u6CA1\u518D\u5634\u786C\uFF1A\u201C\u8FD9\u573A\u662F\u6211\u6CA1\u8E22\u597D\u3002\u201D`
        ],
        choices: [
          { code: "restore_staff", text: `\u5F53\u7740${x}\u7684\u9762\u8868\u6001\uFF1A\u4EE5\u540E\u4E13\u4E1A\u8BC4\u4F30\u4EE5${staffTitle}\u4E3A\u51C6` },
          { code: "split_blame", text: "\u628A\u9505\u81EA\u5DF1\u625B\u4E0B\u6765\uFF0C\u7F13\u548C\u7403\u5458\u548C\u804C\u5458\u4E4B\u95F4\u7684\u706B\u836F\u5473" }
        ]
      }) : emitEvent(L, s2, {
        day,
        kind: "agenda",
        arc: "staff_clash:after_discipline",
        title: "\u98CE\u66B4\u8FC7\u540E",
        recall,
        a: ag.a,
        b: staffId,
        role: "\u57FA\u5730",
        lines: ag.outcome === "sat_out" ? [`\u6309${staffTitle}\u7684\u5EFA\u8BAE\uFF0C${x}\u8FD9\u573A\u6CA1\u786C\u6491\uFF0C\u4F53\u80FD\u5B9E\u6253\u5B9E\u6062\u590D\u4E86 +15%\u3002`, `${x}\uFF1A\u201C\u884C\u5427\uFF0C\u770B\u6765${staffTitle}\u4E0D\u662F\u6545\u610F\u8DDF\u6211\u8FC7\u4E0D\u53BB\u3002\u4E0B\u8F6E\u6211\u6EE1\u8840\u56DE\u6765\u3002\u201D`] : [`\u5BF9${lastCk.opp}\u8E22\u5B8C\uFF0C${staffTitle}\u4E3B\u52A8\u628A\u6574\u7406\u597D\u7684\u4E2A\u4EBA\u955C\u5934\u53D1\u7ED9\u4E86${x}\u3002`, `${x}\uFF1A\u201C\u53EA\u8981\u4E0D\u662F\u5728\u5168\u961F\u9762\u524D\u70B9\u540D\u7F9E\u8FB1\uFF0C\u4F60\u4EEC\u6307\u51FA\u6BDB\u75C5\u6211\u90FD\u80FD\u542C\u3002\u201D`],
        payload: { autoRel: ag.outcome === "sat_out" ? [[ag.a, staffId, 1]] : [] }
      });
    }
    if (ag.type === "recruit_push" && ag.stage === 1) {
      ag.stage = 2, ag.done = !0;
      let posLabel = POS_NAME[ag.weakGroup], recall = `\u524D\u60C5\uFF1A\u7B2C ${ag.startDay} \u5929${x}\u70B9\u540D\u8981\u6C42\u8865\u5F3A${posLabel}\uFF0C\u4F60\u9009\u62E9\u4E86\u300C${ag.policyLabel}\u300D\u3002`;
      if (ag.policy === "back_recruit" && bAlive)
        return ag.outcome === "target_proved" ? emitEvent(L, s2, {
          day,
          kind: "agenda",
          arc: "recruit_push:target_answers",
          title: "\u628A\u4F4D\u7F6E\u8E22\u56DE\u81EA\u5DF1\u624B\u91CC",
          recall,
          a: ag.b,
          b: ag.a,
          role: "\u66F4\u8863\u5BA4",
          lines: [
            `\u542C\u8BF4\u4F60\u628A${posLabel}\u5217\u8FDB\u5F15\u63F4\u610F\u5411\u540E\uFF0C\u539F\u672C\u9996\u53D1\u7684${y}\u618B\u7740\u4E00\u80A1\u52B2\uFF0C\u8FD1\u4E24\u573A\u8E22\u51FA\u4E86\u9AD8\u6C34\u51C6\u3002`,
            `${y}\u628A\u8D5B\u540E\u6280\u672F\u7EDF\u8BA1\u9012\u7ED9\u8DEF\u8FC7\u7684${x}\uFF1A\u201C\u542C\u8BF4\u6709\u4EBA\u89C9\u5F97\u6211\u8FD9\u4F4D\u7F6E\u5F97\u4E70\u4EBA\uFF1F\u8981\u4E0D\u60A8\u5148\u5E2E\u6211\u770B\u770B\u8FD9\u4E24\u573A\u6570\u636E\uFF1F\u201D`,
            `${x}\u6320\u4E86\u6320\u5934\uFF1A\u201C\u4F60\u573A\u573A\u8FD9\u4E48\u8E22\uFF0C\u6211\u7B2C\u4E00\u4E2A\u53BB\u529D\u8463\u4E8B\u4F1A\u7701\u4E0B\u8FD9\u7B14\u94B1\u3002\u201D`
          ],
          payload: { autoRel: [[ag.a, ag.b, 1]] }
        }) : emitEvent(L, s2, {
          day,
          kind: "agenda",
          arc: "recruit_push:target_confronts",
          title: "\u4F60\u8981\u628A\u6211\u6362\u6389\u5417",
          recall,
          a: ag.b,
          b: ag.a,
          role: "\u529E\u516C\u5BA4",
          payload: { weakGroup: ag.weakGroup },
          lines: [
            `${y}\u63A8\u5F00\u529E\u516C\u5BA4\u95E8\uFF0C\u8138\u8272\u5F88\u96BE\u770B\u3002`,
            `${y}\uFF1A\u201C\u5168\u961F\u90FD\u4F20\u5F00\u4E86\uFF0C${x}\u4E00\u63D0\u8BAE\uFF0C\u60A8\u5C31\u8DDF\u8463\u4E8B\u957F${boardName}\u62A5\u4E86\u8981\u4E70\u65B0${posLabel}\u3002\u6211\u5728\u961F\u91CC\u62FC\u4E86\u8FD9\u4E48\u4E45\uFF0C\u5C31\u503C\u4ED6\u4E00\u53E5\u8BDD\uFF1F\u201D`
          ],
          choices: [
            { code: "reassure_compete", text: "\u5766\u767D\u8BB2\uFF1A\u5F15\u63F4\u662F\u4E3A\u4E86\u8865\u539A\u5EA6\uFF0C\u8C01\u72B6\u6001\u597D\u8C01\u9996\u53D1\uFF0C\u7EDD\u4E0D\u76F4\u63A5\u5BA3\u5224\u4F60\u51FA\u5C40" },
            { code: "stand_by_plan", text: "\u4E0D\u7ED5\u5F2F\u5B50\uFF1A\u7403\u961F\u77ED\u677F\u6446\u5728\u79EF\u5206\u699C\u4E0A\uFF0C\u6BCF\u4E2A\u4F4D\u7F6E\u90FD\u5FC5\u987B\u63A5\u53D7\u5347\u7EA7\u7ADE\u4E89" }
          ]
        });
      if (ag.policy === "protect_mate" && ag.outcome === "weakness_exposed")
        return emitEvent(L, s2, {
          day,
          kind: "agenda",
          arc: "recruit_push:board_pressure",
          title: "\u8463\u4E8B\u957F\u7684\u6765\u7535",
          recall,
          a: ag.a,
          b: staff.board,
          role: "\u8463\u4E8B\u4F1A",
          payload: { weakGroup: ag.weakGroup },
          lines: [
            `\u8FD1\u4E24\u573A${posLabel}\u4F4D\u7F6E\u53C8\u66B4\u9732\u4E86\u8001\u6BDB\u75C5\u3002\u8463\u4E8B\u957F${boardName}\u628A\u4F60\u53EB\u5230\u7535\u8BDD\u65C1\u3002`,
            `\u8463\u4E8B\u957F${boardName}\uFF1A\u201C${x}\u79C1\u4E0B\u627E\u6211\u804A\u8FC7\uFF0C\u8BF4\u4ED6\u65E9\u5C31\u63D0\u9192\u8FC7\u60A8\u8865\u5F3A${posLabel}\uFF0C\u60A8\u5374\u4E00\u53E3\u56DE\u7EDD\u4E86\u3002\u6211\u5F97\u542C\u542C\u60A8\u7684\u5224\u65AD\u3002\u201D`
          ],
          choices: [
            { code: "defend_authority", text: "\u660E\u786E\u544A\u77E5\u8463\u4E8B\u957F\uFF1A\u5F15\u63F4\u540D\u5355\u7531\u6559\u7EC3\u7EC4\u7EFC\u5408\u9884\u7B97\u5B9A\uFF0C\u4E0D\u5141\u8BB8\u7403\u5458\u8D8A\u7EA7\u65BD\u538B" },
            { code: "admit_need", text: `\u627F\u8BA4\u77ED\u677F\u786E\u5B9E\u8D85\u9884\u671F\uFF0C\u628A\u8865\u5F3A${posLabel}\u767B\u8BB0\u8FDB\u7403\u961F\u5F15\u63F4\u76EE\u6807` }
          ]
        });
      continue;
    }
    if (ag.type === "drought_pact" && ag.stage === 1) {
      ag.stage = 2, ag.done = !0;
      let lastCk = ag.checks.at(-1), recall = `\u524D\u60C5\uFF1A\u7B2C ${ag.startDay} \u5929${x}\u56E0\u8FDB\u7403\u8352\u627E\u4F60\u8C08\u8FC7\uFF0C\u4F60\u9009\u62E9\u4E86\u300C${ag.policyLabel}\u300D\u3002`;
      return ag.outcome === "assist_hit" ? emitEvent(L, s2, {
        day,
        kind: "agenda",
        arc: "drought_pact:assist_payoff",
        title: "\u7EDF\u8BA1\u8868\u80FD\u62CD\u7167\u5417",
        recall,
        a: ag.a,
        b: ag.b,
        role: "\u66F4\u8863\u5BA4",
        lines: [
          `\u5BF9${lastCk.opp}\uFF0C${x}\u8FD8\u662F\u6CA1\u8FDB\u7403\uFF0C\u4F46\u5B9E\u6253\u5B9E\u9001\u51FA\u4E86 ${lastCk.assists} \u6B21\u52A9\u653B\u3002`,
          `${x}\uFF1A\u201C\u6559\u7EC3\uFF0C\u4ECA\u5929\u8FD9\u5F20\u7EDF\u8BA1\u8868\u6211\u80FD\u62CD\u5F20\u7167\u5417\uFF1F\u201D`,
          `${y}\uFF1A\u201C\u4F60\u53C8\u6CA1\u8FDB\u3002\u201D`,
          `${x}\uFF1A\u201C\u6240\u4EE5\u5F97\u8D81\u6559\u7EC3\u8FD8\u6CA1\u6539\u53E3\u554A\uFF01\u201D`
        ],
        payload: {
          autoRel: [[ag.a, staff.coach, 1]],
          autoLedger: { pid: ag.a, entry: { tag: "drought_supported", who: staff.coach, detail: "\u7403\u8352\u65F6\u6559\u7EC3\u6539\u770B\u52A9\u653B\u5E76\u5151\u73B0\u8BA4\u53EF" } }
        }
      }) : ag.outcome === "scored" ? emitEvent(L, s2, {
        day,
        kind: "agenda",
        arc: "drought_pact:broke_drought",
        title: "\u5F55\u50CF\u5148\u522B\u505C",
        recall,
        a: ag.a,
        b: ag.b,
        role: "\u5F55\u50CF\u5BA4",
        lines: [
          `\u5BF9${lastCk.opp}\uFF0C${x}\u7EC8\u4E8E\u6253\u7834\u8FDB\u7403\u8352\u3002\u8D5B\u540E\u590D\u76D8\u65F6\u4ED6\u53EB\u505C\u4E86\u52A9\u6559\u624B\u91CC\u7684\u9065\u63A7\u5668\u3002`,
          `${y}\uFF1A\u201C\u7403\u90FD\u8FDB\u4E86\uFF0C\u8FD8\u770B\u5565\uFF1F\u201D`,
          `${x}\uFF1A\u201C\u6211\u60F3\u6570\u6570\u81EA\u5DF1\u8DD1\u4E86\u51E0\u6B65\uFF0C\u624D\u60F3\u8D77\u6765\u600E\u4E48\u5E86\u795D\u3002\u201D`
        ],
        payload: { autoRel: [[ag.a, staff.coach, 1]] }
      }) : emitEvent(L, s2, {
        day,
        kind: "agenda",
        arc: "drought_pact:still_dry",
        title: "\u6362\u4E2A\u6D3B\u6CD5\u8E22\u7403",
        recall,
        a: ag.a,
        b: ag.b,
        role: "\u529E\u516C\u5BA4",
        lines: [
          `\u4E24\u573A\u8FC7\u53BB\uFF0C${x}\u4F9D\u65E7\u6CA1\u80FD\u7834\u95E8\u3002\u4ED6\u4E3B\u52A8\u628A\u7403\u8863\u6298\u6574\u9F50\uFF0C\u5750\u5230\u4F60\u5BF9\u9762\u3002`,
          `${x}\uFF1A\u201C\u6211\u4E0D\u60F3\u518D\u786C\u7740\u5934\u76AE\u62A2\u70B9\u6253\u95E8\u4E86\u3002\u4E0B\u573A\u60A8\u8981\u662F\u7528\u6211\uFF0C\u80FD\u4E0D\u80FD\u8BA9\u6211\u64A4\u56DE\u6765\u5E2E${y}\u505A\u7403\uFF0C\u6216\u8005\u5E72\u8106\u5148\u5750\u4E00\u8F6E\u66FF\u8865\u9192\u9192\u8111\uFF1F\u201D`
        ],
        choices: [
          { code: "trust_him", text: "\u7EE7\u7EED\u4FE1\u4EFB\u4ED6\u6253\u4E3B\u529B\uFF1A\u201C\u5C04\u624B\u90FD\u6709\u574E\uFF0C\u8EB2\u8FC7\u53BB\u53CD\u5012\u4E0D\u6562\u8D77\u811A\u4E86\u201D" },
          { code: "reset_role", text: "\u91C7\u7EB3\u4ED6\u7684\u60F3\u6CD5\uFF0C\u8BA9\u4ED6\u6682\u65F6\u9000\u4E00\u6B65\u6362\u6362\u8282\u594F\u3001\u5E2E\u961F\u53CB\u505A\u7403" }
        ]
      });
    }
    if (ag.type === "veteran_crossroad" && ag.stage === 1) {
      ag.stage = 2, ag.done = !0;
      let isBreach = ag.outcome === "vet_breached" || ag.outcome === "kid_breached", title = ag.outcome === "vet_breached" ? "\u8001\u5C06\u5FC3\u5BD2\u4E86" : ag.outcome === "kid_breached" ? "\u65B0\u4EBA\u767D\u7B49\u4E86\u4E24\u573A" : ag.outcome === "kid_rose" ? "\u4EA4\u51FA\u53BB\u7684\u8896\u6807" : ag.outcome === "pair_kept" ? "\u8F6E\u6362\u63A5\u4E0A\u4E86" : "\u59DC\u8FD8\u662F\u8001\u7684\u8FA3", lines = ag.outcome === "vet_breached" ? [`\u660E\u660E\u521A\u7B54\u5E94\u7A33\u4F4F\u4E3B\u529B\u6846\u67B6\uFF0C\u8FD9\u4E24\u573A\u8001\u5C06${x}\u5374\u6CA1\u5F97\u5230\u5E94\u6709\u7684\u51FA\u573A\u4FDD\u969C\u3002`, `${x}\u6536\u8D77\u8BAD\u7EC3\u80CC\u5FC3\uFF1A\u201C\u6559\u7EC3\uFF0C\u4E0B\u6B21\u771F\u60F3\u6362\u4EBA\u76F4\u8BF4\uFF0C\u6CA1\u5FC5\u8981\u5148\u7ED9\u6211\u5403\u9897\u5047\u5B9A\u5FC3\u4E38\u3002\u201D`] : ag.outcome === "kid_breached" ? [`\u4E24\u573A\u8FC7\u53BB\uFF0C\u8BF4\u597D\u8981\u591A\u7EC3\u7684\u5E74\u8F7B\u7403\u5458${y}\u4E00\u5206\u949F\u6CA1\u4E0A\u3002`, `${y}\u628A\u62A4\u817F\u677F\u585E\u56DE\u80CC\u5305\uFF1A\u201C\u884C\uFF0C\u6211\u77E5\u9053\u81EA\u5DF1\u8FD8\u4E0D\u591F\u683C\uFF0C\u4E0B\u6B21\u4E0D\u8FFD\u95EE\u4E86\u3002\u201D`] : ag.outcome === "kid_rose" ? [`\u6700\u8FD1\u4E24\u573A\uFF0C\u5E74\u8F7B\u7684${y}\u83B7\u5F97\u4E86\u5B9E\u6253\u5B9E\u7684\u51FA\u573A\u65F6\u95F4\u3002`, `${x}\u628A\u4E00\u53E0\u624B\u5199\u7684\u5BF9\u624B\u4E60\u60EF\u7B14\u8BB0\u9012\u7ED9${y}\uFF1A\u201C\u522B\u5BA2\u6C14\uFF0C\u5F53\u5E74\u6211\u63A5\u73ED\u7684\u65F6\u5019\uFF0C\u8001\u961F\u957F\u4E5F\u9A82\u4E86\u6211\u534A\u5E74\u3002\u201D`, `${y}\uFF1A\u201C\u54E5\uFF0C\u90A3\u60A8\u4E0B\u573A\u8FD8\u5E2E\u6211\u5728\u573A\u8FB9\u558A\u5417\uFF1F\u201D\u3000${x}\uFF1A\u201C\u558A\uFF0C\u558A\u54D1\u4E86\u6211\u7B97\u4F60\u8BF7\u5BA2\u3002\u201D`] : ag.outcome === "pair_kept" ? [`\u8FD9\u4E24\u573A${x}\u548C${y}\u5404\u6709\u51FA\u573A\uFF0C\u8282\u594F\u63A5\u5F97\u633A\u987A\u3002`, `${x}\u51B2${y}\u626C\u4E86\u626C\u4E0B\u5DF4\uFF1A\u201C\u8FD9\u4E48\u8F6E\u6362\u4E0B\u53BB\uFF0C\u6211\u5012\u7701\u4E86\u534A\u53E3\u5598\u6C14\u529F\u592B\u3002\u201D`] : [`\u8FD9\u4E24\u573A\u8001\u5C06${x}\u4F9D\u65E7\u7A33\u5750\u4E3B\u529B\u3002\u8D5B\u540E\u62C9\u4F38\u65F6\u4ED6\u51B2${y}\u626C\u4E86\u626C\u4E0B\u5DF4\u3002`, `${x}\uFF1A\u201C\u60F3\u62A2\u6211\u7684\u9996\u53D1\uFF0C\u5149\u8DD1\u5F97\u5FEB\u4E0D\u591F\uFF0C\u8FD8\u5F97\u5B66\u4F1A\u4EC0\u4E48\u65F6\u5019\u6162\u534A\u62CD\u3002\u201D`, `${y}\uFF1A\u201C\u660E\u767D\u4E86\uFF0C\u4E0B\u5468\u8BAD\u7EC3\u6211\u76EF\u7740\u60A8\u5B66\u3002\u201D`];
      return emitEvent(L, s2, {
        day,
        kind: "agenda",
        arc: "veteran_crossroad:s2",
        title,
        recall: `\u524D\u60C5\uFF1A\u7B2C ${ag.startDay} \u5929\u8001\u5C06${x}\u5C31\u4E0E\u65B0\u4EBA${y}\u7684\u4EA4\u63A5\u627E\u4F60\u8C08\u8FC7\uFF0C\u4F60\u9009\u62E9\u4E86\u300C${ag.policyLabel}\u300D\u3002`,
        a: ag.outcome === "kid_breached" ? ag.b : ag.a,
        b: ag.outcome === "kid_breached" ? ag.a : ag.b,
        role: isBreach ? "\u66F4\u8863\u5BA4\u51B2\u7A81" : "\u8BAD\u7EC3\u573A",
        lines,
        payload: { autoRel: !isBreach && ag.outcome === "pair_kept" && bAlive ? [[ag.a, ag.b, 1]] : [] }
      });
    }
    if (ag.type === "selfish_clash" && ag.stage === 1) {
      ag.stage = 2, ag.done = !0;
      let lastCk = ag.checks.at(-1);
      return emitEvent(L, s2, {
        day,
        kind: "agenda",
        arc: "selfish_clash:s2",
        title: ag.outcome === "shared_ball" ? "\u90A3\u4E00\u811A\u4F20\u5F97\u771F\u9999" : ag.outcome === "scored_solo" ? "\u8FDB\u4E86\u7403\u8C01\u4E5F\u4E0D\u8BF4\u8BDD" : "\u8FD8\u662F\u6CA1\u4F20\u51FA\u6765",
        recall: `\u524D\u60C5\uFF1A\u7B2C ${ag.startDay} \u5929${y}\u62B1\u6028${x}\u573A\u4E0A\u592A\u72EC\u4E0D\u4F20\u7403\uFF0C\u4F60\u9009\u62E9\u4E86\u300C${ag.policyLabel}\u300D\u3002`,
        a: ag.a,
        b: ag.b,
        role: "\u66F4\u8863\u5BA4",
        lines: ag.outcome === "shared_ball" ? [`\u5BF9${lastCk.opp}\uFF0C${x}\u7279\u610F\u628A\u673A\u4F1A\u5206\u4E86\u51FA\u6765\uFF0C\u5B9E\u6253\u5B9E\u9001\u51FA ${lastCk.assists} \u6B21\u52A9\u653B\u3002`, `${y}\u5728\u66F4\u8863\u5BA4\u5927\u58F0\u558A\uFF1A\u201C\u4ECA\u5929\u8C01\u518D\u8BF4${x}\u72EC\uFF0C\u6211\u7B2C\u4E00\u4E2A\u4E0D\u7B54\u5E94\uFF01\u201D`, `${x}\u7B11\u7740\u56DE\u656C\uFF1A\u201C\u4E0B\u6B21\u4F60\u8DD1\u6162\u534A\u6B65\uFF0C\u6211\u7167\u6837\u81EA\u5DF1\u6253\u3002\u201D`] : ag.outcome === "scored_solo" ? [`\u5BF9${lastCk.opp}\uFF0C${x}\u8FD8\u662F\u81EA\u5DF1\u95F7\u5934\u6253\u95E8\u2014\u2014\u800C\u4E14\u8FDB\u4E86 ${lastCk.goals} \u4E2A\u3002`, `${y}\u65E0\u5948\u5730\u644A\u4E86\u644A\u624B\uFF1A\u201C\u884C\u5427\uFF0C\u8FDB\u4E86\u7403\u4F60\u6700\u5927\uFF0C\u6211\u628A\u5634\u95ED\u4E0A\u3002\u201D`] : [`\u5BF9${lastCk.opp}\uFF0C${x}\u65E2\u6CA1\u8FDB\u7403\u4E5F\u6CA1\u52A9\u653B\u3002\u8D5B\u540E\u66F4\u8863\u5BA4\u5B89\u9759\u5F97\u80FD\u542C\u89C1\u6EF4\u6C34\u58F0\u3002`, `${x}\u4E3B\u52A8\u6572\u4E86\u6572${y}\u7684\u67DC\u95E8\uFF1A\u201C\u4ECA\u5929\u4E0B\u534A\u573A\u53F3\u8DEF\u90A3\u7403\u6211\u770B\u89C1\u4F60\u4E86\uFF0C\u6CA1\u4F20\u662F\u6211\u7684\u95EE\u9898\u3002\u201D`],
        payload: { autoRel: bAlive ? [[ag.a, ag.b, ag.outcome === "blanked" ? -1 : 1]] : [] }
      });
    }
    if (["captain_split", "pos_switch", "press_leak", "cup_priority", "youth_challenge", "bonus_dispute"].includes(ag.type) && ag.stage === 1) {
      ag.stage = 2, ag.done = !0;
      let lastCk = ag.checks.at(-1), recall = `\u524D\u60C5\uFF1A\u7B2C ${ag.startDay} \u5929\u5173\u4E8E\u300C${L.history[ag.stage1EventId - 1]?.title || ""}\u300D\uFF0C\u4F60\u9009\u62E9\u4E86\u300C${ag.policyLabel}\u300D\u3002`, cfg = {
        captain_split: ag.outcome === "rebound_win" ? { title: "\u8D62\u7403\u6CBB\u767E\u75C5", lines: [`\u5BF9${lastCk.opp}\u62FF\u4E0B\u80DC\u5229\uFF0C\u66F4\u8863\u5BA4\u521A\u624D\u8FD8\u5251\u62D4\u5F29\u5F20\u7684\u4E24\u62E8\u4EBA\u77AC\u95F4\u62B1\u6210\u4E00\u56E2\u3002`, `${x}\u671D${y}\u4E3E\u8D77\u8FD0\u52A8\u996E\u6599\uFF1A\u201C\u884C\uFF0C\u4E0D\u7BA1\u52A0\u7EC3\u8FD8\u662F\u653E\u5047\uFF0C\u8D62\u7403\u8FD9\u5957\u65B9\u6848\u54B1\u4FE9\u90FD\u8BA4\uFF01\u201D`], rel: bAlive ? [[ag.a, ag.b, 1]] : [] } : { title: "\u4F4E\u8C37\u91CC\u7684\u80CC\u5F71", lines: [`\u5BF9${lastCk.opp}\u4ECD\u6CA1\u8D62\u4E0B\u6765\u3002\u8D5B\u540E\u5927\u5DF4\u6CA1\u4EBA\u8BF4\u8BDD\uFF0C${x}\u548C${y}\u5404\u81EA\u6234\u4E0A\u8033\u673A\u5750\u5230\u4E86\u4E00\u5934\u4E00\u5C3E\u3002`, "\u4F60\u77E5\u9053\u8FD9\u652F\u7403\u961F\u7684\u66F4\u8863\u5BA4\uFF0C\u6025\u9700\u4E00\u573A\u5B9E\u6253\u5B9E\u7684\u80DC\u5229\u6765\u89E3\u51BB\u3002"], rel: [] },
        pos_switch: ag.outcome === "switch_breached" ? { title: "\u8BF4\u597D\u7684\u5F80\u524D\u8E22\u5462", lines: [`\u5BF9${lastCk.opp}\u8E22\u5B8C\uFF0C${x}\u770B\u7740\u8D5B\u540E\u9635\u578B\u56FE\u6C89\u9ED8\u4E86\u5F88\u4E45\u3002`, `${x}\uFF1A\u201C\u60A8\u4E0A\u56DE\u7B54\u5E94\u8BA9\u6211\u5F80\u524D\u8BD5\u8BD5\uFF0C\u7ED3\u679C\u540D\u5355\u51FA\u6765\u6211\u8FD8\u5728\u8001\u5730\u65B9\u3002\u4E0B\u56DE\u4E0D\u60F3\u8BD5\u76F4\u8BF4\u5C31\u884C\u3002\u201D`], rel: [] } : ag.outcome === "experiment_hit" ? { title: "\u6B6A\u6253\u6B63\u7740\u7684\u7075\u5149", lines: [`\u5BF9${lastCk.opp}\uFF0C${x}\u8E22\u5F97\u6E38\u5203\u6709\u4F59\uFF0C\u76F4\u63A5\u4EA4\u51FA\u4E86\u8FDB\u7403\u6216\u52A9\u653B\uFF01`, `${x}\u54A7\u7740\u5634\u51B2\u52A9\u6559\u558A\uFF1A\u201C\u6211\u8BF4\u6211\u80FD\u8E22\u8FD9\u4F4D\u7F6E\u5427\uFF1F\u4E0B\u6B21\u6218\u672F\u677F\u8BB0\u5F97\u7ED9\u6211\u7559\u4E2A\u7BAD\u5934\uFF01\u201D`], rel: [[ag.a, staff.coach, 1]] } : ag.outcome === "stayed_put" ? { title: "\u7A33\u4F4F\u672C\u804C\u8FD9\u4E00\u5173", lines: [`\u5BF9${lastCk.opp}\uFF0C${x}\u8001\u8001\u5B9E\u5B9E\u5B88\u597D\u4E86\u539F\u4F4D\u7F6E\uFF0C\u8D5B\u540E\u4E3B\u52A8\u627E\u52A9\u6559\u6838\u5BF9\u4E86\u7AD9\u4F4D\u56DE\u653E\u3002`], rel: [] } : { title: "\u8FD8\u662F\u8001\u672C\u884C\u8E0F\u5B9E", lines: [`\u5BF9${lastCk.opp}\u6309\u7EA6\u524D\u79FB\u8E22\u5B8C\uFF0C${x}\u64E6\u7740\u6C57\u81EA\u5DF1\u5148\u7B11\u4E86\uFF1A\u201C\u6559\u7EC3\uFF0C\u770B\u6765\u8DE8\u884C\u771F\u4E0D\u5BB9\u6613\uFF0C\u6211\u8FD8\u662F\u8001\u8001\u5B9E\u5B9E\u5E72\u56DE\u8001\u672C\u884C\u5427\u3002\u201D`], rel: [] },
        press_leak: { title: "\u98CE\u6CE2\u5E73\u606F\u4E4B\u540E", lines: [`\u5BF9${lastCk.opp}\u54E8\u54CD\uFF0C\u5A92\u4F53\u6CE8\u610F\u529B\u5168\u8F6C\u56DE\u5230\u4E86\u6BD4\u5206\u672C\u8EAB\uFF0C\u5C0F\u62A5\u7684\u516B\u5366\u518D\u6CA1\u4EBA\u63D0\u3002`, `${x}\u62CD\u62CD\u80F8\u53E3\uFF1A\u201C\u65E9\u77E5\u9053\u7403\u573A\u58F0\u97F3\u6BD4\u516B\u5366\u54CD\uFF0C\u4E0A\u5468\u54B1\u767D\u7D27\u5F20\u4E00\u573A\u3002\u201D`], rel: [] },
        cup_priority: ag.outcome === "cup_breached" ? { title: "\u8BF4\u597D\u7684\u5168\u4E3B\u529B\u5462", lines: [`\u676F\u8D5B\u5BF9${lastCk.opp}\u53EA\u4E0A\u4E86 ${lastCk.overlap} \u540D\u5E38\u7528\u4E3B\u529B\uFF0C${x}\u8D5B\u540E\u8138\u8272\u94C1\u9752\uFF1A\u201C\u7B54\u5E94\u4E86\u5168\u4E3B\u529B\u62FC\u676F\u8D5B\uFF0C\u4E34\u573A\u5374\u8FD8\u662F\u6536\u7740\u8E22\u3002\u201D`], rel: [] } : ag.outcome === "rotate_breached" ? { title: "\u8463\u4E8B\u957F\u7684\u95EE\u8D23", lines: [`\u676F\u8D5B\u5BF9${lastCk.opp}\u53EA\u8F6E\u6362\u4E86 ${lastCk.rotated} \u4EBA\uFF0C\u8463\u4E8B\u957F${boardName}\u6253\u6765\u7535\u8BDD\uFF1A\u201C\u660E\u660E\u8BF4\u597D\u4FDD\u8054\u8D5B\u4F53\u80FD\uFF0C\u60A8\u600E\u4E48\u53C8\u628A\u4E3B\u529B\u5168\u538B\u4E0A\u4E86\uFF1F\u201D`], rel: [] } : ag.outcome === "cup_kept_win" ? { title: "\u6C14\u52BF\u6253\u51FA\u6765\u4E86", lines: [`\u676F\u8D5B\u5BF9${lastCk.opp}\u6392\u51FA ${lastCk.overlap} \u540D\u4E3B\u529B\u786C\u521A\u664B\u7EA7\uFF0C${x}\u5E26\u7740\u5168\u961F\u7ED5\u573A\u81F4\u610F\uFF0C\u58EB\u6C14\u8089\u773C\u53EF\u89C1\u5730\u6DA8\u4E86\u4E00\u622A\uFF01`], rel: [[ag.a, staff.coach, 1]] } : ag.outcome === "cup_kept_loss" ? { title: "\u62FC\u8FC7\u4E86\u4E0D\u7559\u9057\u61BE", lines: [`\u676F\u8D5B\u5BF9${lastCk.opp}\u771F\u6309\u627F\u8BFA\u4E0A\u4E86\u5168\u4E3B\u529B\uFF0C\u867D\u7136\u9057\u61BE\u51FA\u5C40\uFF0C${x}\u8FD8\u662F\u5728\u66F4\u8863\u5BA4\u62CD\u624B\uFF1A\u201C\u81F3\u5C11\u54B1\u6CA1\u6002\u7740\u653E\u5F03\uFF01\u201D`], rel: [] } : { title: "\u7A33\u4F4F\u4E86\u8054\u8D5B\u5927\u76D8", lines: [`\u676F\u8D5B\u5BF9${lastCk.opp}\u8F6E\u6362\u4E86 ${lastCk.rotated} \u540D\u4E3B\u529B\uFF0C\u8054\u8D5B\u6838\u5FC3\u5F97\u5230\u4E86\u5598\u606F\u3002`], rel: [] },
        youth_challenge: { title: "\u9752\u8BAD\u5C0F\u5B69\u5E26\u6765\u7684\u5371\u673A\u611F", lines: [`\u8FD9\u5468\u8BAD\u7EC3\u660E\u663E\u4E0A\u4E86\u4E00\u4E2A\u5F3A\u5EA6\u3002\u539F\u672C\u88AB\u9752\u5E74\u961F${ag.youthName}\u6643\u8FC7\u7684${x}\uFF0C\u5BF9${lastCk.opp}\u5168\u573A\u98DE\u5954\u6CA1\u6562\u6709\u4E00\u79D2\u677E\u61C8\u3002`, `${x}\u8D5B\u540E\u5598\u7740\u6C14\u7B11\uFF1A\u201C\u518D\u4E0D\u62FC\u547D\uFF0C\u660E\u5E74\u9009\u79C0\u771F\u8981\u88AB\u81EA\u5BB6\u9752\u5E74\u961F\u62A2\u996D\u7897\u4E86\u3002\u201D`], rel: [] },
        bonus_dispute: ag.outcome === "clean_sheet" ? { title: "\u96F6\u5C01\u7684\u542B\u91D1\u91CF", lines: [`\u5BF9${lastCk.opp}\u771F\u7684\u96F6\u5C01\u5BF9\u624B\uFF01\u8D5B\u540E\u5F55\u50CF\u8BFE\u7B2C\u4E00\u6BB5\u653E\u7684\u5C31\u662F${x}\u5E26\u5934\u5B8C\u6210\u7684\u8FDE\u7EED\u5C01\u5835\uFF0C\u5168\u961F\u7ED9\u540E\u9632\u7EBF\u9F13\u8DB3\u4E86\u534A\u5206\u949F\u638C\u3002`], rel: [[ag.a, staff.coach, 1]] } : { title: "\u9632\u7EBF\u8FD8\u5F97\u62E7\u6210\u7EF3", lines: [`\u5BF9${lastCk.opp}\u4E22\u4E86 ${lastCk.ga} \u7403\uFF0C${x}\u4E3B\u52A8\u5728\u767D\u677F\u524D\u8BA4\u4E86\u9505\uFF1A\u201C\u4E0B\u56DE\u96F6\u5C01\u4E4B\u524D\uFF0C\u6211\u5148\u4E0D\u8DDF\u524D\u950B\u4E89\u955C\u5934\u4E86\u3002\u201D`], rel: [] }
      }[ag.type];
      return emitEvent(L, s2, {
        day,
        kind: "agenda",
        arc: `${ag.type}:s2`,
        title: cfg.title,
        recall,
        a: ag.a,
        b: ag.b,
        role: /breached/.test(ag.outcome || "") ? "\u66F4\u8863\u5BA4\u51B2\u7A81" : "\u8D5B\u540E\u56DE\u54CD",
        lines: cfg.lines,
        payload: { autoRel: cfg.rel }
      });
    }
  }
  return null;
}
function tryOpenJianghuEvent(L, s2, day, staff) {
  let RJ = rng(s2.world.seed, "jianghu", s2.season, day);
  if ((L.jianghuCountYear || 0) >= 3 || day < 10 || day > 115 || RJ() > 0.42) return null;
  let c = s2.club, myName = s2.world.clubs[c].name, nextGame = s2.weeks.find((w) => matchDay(w) >= day && matchDay(w) <= day + 3 && w.games.some((g) => g.away !== null && !g.result && [g.home, g.away].includes(c)))?.games.find((g) => g.away !== null && !g.result && [g.home, g.away].includes(c)), lastM = L.recentMatches.at(-1);
  if (!L.usedTopicsYear["jh:coach_reunion"] && nextGame) {
    let oppClub = nextGame.home === c ? nextGame.away : nextGame.home, oppBossId = s2.world.clubs[oppClub]?.boss;
    if (oppBossId && isFormerPlayer(s2, oppBossId) && s2.world.people[oppBossId]) {
      L.usedTopicsYear["jh:coach_reunion"] = !0, L.jianghuCountYear = (L.jianghuCountYear || 0) + 1;
      let exName = pName(s2, oppBossId), oppName = s2.world.clubs[oppClub].name;
      return emitEvent(L, s2, {
        day,
        kind: "jianghu",
        k: "\u6C5F\u6E56",
        arc: "jianghu:coach_reunion",
        title: "\u6614\u65E5\u5F1F\u5B50\u6267\u638C\u5BF9\u624B\u5E05\u5370",
        a: oppBossId,
        b: staff.coach,
        role: "\u5E08\u5F92\u8FC7\u62DB",
        payload: { oppClub },
        actors: [oppBossId, staff.coach],
        lines: [
          `\u8D5B\u524D\u5BF9\u9635\u8868\u4E00\u770B\uFF0C${oppName}\u5982\u4ECA\u7684\u4E3B\u6559\u7EC3\u5C45\u7136\u662F\u4F60\u5F53\u5E74\u5E26\u8FC7\u7684${exName}\uFF01`,
          "\u8D5B\u524D\u8E0F\u52D8\u8349\u76AE\u65F6\uFF0C\u6614\u65E5\u5F1F\u5B50\u7B11\u7740\u671D\u4F60\u8FCE\u4E86\u4E0A\u6765\uFF1A\u201C\u6559\u7EC3\uFF0C\u4EE5\u524D\u542C\u60A8\u5728\u573A\u8FB9\u558A\u6218\u672F\uFF0C\u8FD9\u56DE\u8F6E\u5230\u6211\u8DDF\u60A8\u63B0\u624B\u8155\u4E86\u3002\u201D"
        ],
        choices: [
          { code: "warm_mentor", text: `\u7B11\u7740\u9F13\u52B1${exName}\uFF1A\u201C\u6DF7\u51FA\u540D\u5802\u4E86\uFF0C\u573A\u4E0A\u5404\u51ED\u672C\u4E8B\u201D\uFF08\u4EA4\u60C5 +1\uFF0C\u53E3\u7891\xB7\u5BBD\u539A/\u5B88\u4FE1 +1\uFF09` },
          { code: "tactical_duel", text: "\u4FDD\u6301\u8DDD\u79BB\u8BA4\u771F\u5907\u6218\uFF1A\u201C\u6559\u5BFC\u7559\u5230\u8D5B\u540E\uFF0C\u4ECA\u5929\u770B\u7403\u573A\u201D\uFF08\u5168\u961F\u4F53\u80FD/\u6597\u5FD7 +3%\uFF09" }
        ]
      });
    }
  }
  if (!L.usedTopicsYear["jh:exstaff_tip"] && nextGame) {
    let oppClub = nextGame.home === c ? nextGame.away : nextGame.home, exM = (s2.world.clubs[c].staff || []).find((m) => m.formerClubs?.includes(oppClub));
    if (exM && s2.world.people[exM.id]) {
      L.usedTopicsYear["jh:exstaff_tip"] = !0, L.jianghuCountYear = (L.jianghuCountYear || 0) + 1;
      let oppName = s2.world.clubs[oppClub].name, oppStar = s2.world.clubs[oppClub].shirts.slice().sort((u, v) => rating(s2.world.people[v]) - rating(s2.world.people[u]))[0];
      return emitEvent(L, s2, {
        day,
        kind: "jianghu",
        k: "\u6C5F\u6E56",
        arc: "jianghu:exstaff_tip",
        title: "\u524D\u4E1C\u5BB6\u6545\u4EBA\u7684\u8D5B\u524D\u60C5\u62A5",
        a: exM.id,
        b: staff.coach,
        role: "\u6C5F\u6E56\u4EBA\u8109",
        payload: { oppClub, oppStar },
        actors: [exM.id, staff.coach],
        lines: [
          `\u672C\u8F6E\u78B0\u4E0A${oppName}\uFF0C\u961F\u91CC\u7684${exM.name}\uFF08\u66FE\u5728${oppName}\u4EFB\u804C\uFF09\u4E3B\u52A8\u63A8\u95E8\u8FDB\u6765\u3002`,
          `${exM.name}\uFF1A\u201C\u90A3\u8FB9\u51E0\u4F4D\u8001\u4E3B\u529B\u7684\u4E60\u60EF\u6211\u95ED\u7740\u773C\u90FD\u6478\u5F97\u6E05\u3002\u6559\u7EC3\uFF0C\u8FD9\u60C5\u62A5\u60A8\u6253\u7B97\u600E\u4E48\u7528\uFF1F\u201D`
        ],
        choices: [
          { code: "use_tip", text: "\u91C7\u7EB3\u524D\u4E1C\u5BB6\u4E60\u60EF\u5206\u6790\uFF0C\u505A\u9488\u5BF9\u6027\u5907\u6218\uFF08\u5168\u961F\u4F53\u80FD +4%\uFF09" },
          { code: "greet_old_friends", text: `\u6258${exM.name}\u7ED9\u524D\u4E1C\u5BB6\u719F\u4EBA\u5E26\u58F0\u597D\uFF0C\u5802\u5802\u6B63\u6B63\u5207\u78CB\uFF08\u5BF9\u65B9\u5934\u724C\u4EA4\u60C5 +1\uFF09` }
        ]
      });
    }
  }
  if (!L.usedTopicsYear["jh:reunion"]) {
    let checkClubs = [];
    nextGame && checkClubs.push(nextGame.home === c ? nextGame.away : nextGame.home), lastM && day <= lastM.day + 3 && checkClubs.push(lastM.oppId);
    for (let oppClub of checkClubs) {
      let exId = s2.world.clubs[oppClub]?.shirts.find((uid) => isFormerPlayer(s2, uid));
      if (!exId) continue;
      L.usedTopicsYear["jh:reunion"] = !0, L.jianghuCountYear = (L.jianghuCountYear || 0) + 1;
      let exName = pName(s2, exId), oppName = s2.world.clubs[oppClub].name, rel = rel54(s2, exId, staff.coach);
      return emitEvent(L, s2, {
        day,
        kind: "jianghu",
        k: "\u6C5F\u6E56",
        arc: "jianghu:reunion",
        title: rel >= 0 ? "\u91CD\u9022\u65E7\u90E8" : "\u65E7\u6028\u91CD\u9022",
        a: exId,
        b: staff.coach,
        role: "\u6545\u4EBA\u91CD\u9022",
        payload: { oppClub },
        actors: [exId, staff.coach],
        lines: rel >= 0 ? [`\u78B0\u5230${oppName}\u7684${exName}\u2014\u2014\u4ED6\u66FE\u6548\u529B\u4E8E${myName}\uFF0C\u79BB\u961F\u540E\u4E00\u76F4\u6CA1\u5FD8\u4E86\u65E7\u60C5\u3002`, `${exName}\u5728\u901A\u9053\u8FDC\u8FDC\u671D\u4F60\u6325\u624B\uFF1A\u201C\u6559\u7EC3\uFF0C\u597D\u4E45\u4E0D\u89C1\uFF01\u6700\u8FD1\u7403\u961F\u8E22\u5F97\u633A\u5E26\u52B2\u554A\u3002\u201D`] : [`\u8FCE\u9762\u9047\u4E0A\u5982\u4ECA\u62AB\u6302${oppName}\u7403\u8863\u7684${exName}\u3002\u5F53\u5E74\u5728${myName}\u5206\u624B\u5E76\u4E0D\u7B97\u6109\u5FEB\u3002`, `${exName}\u6DE1\u6DE1\u6253\u4E86\u4E2A\u62DB\u547C\uFF1A\u201C\u6559\u7EC3\uFF0C\u542C\u8BF4\u60A8\u8FD8\u5728\u5E26${myName}\uFF0C\u4E0B\u56DE\u7403\u573A\u4E0A\u53EF\u5F97\u597D\u597D\u8FC7\u8FC7\u62DB\u3002\u201D`],
        choices: [
          { code: "warm_reunion", text: rel >= 0 ? "\u7B11\u7740\u62E5\u62B1\u53D9\u65E7\uFF0C\u7EA6\u5B9A\u8D5B\u540E\u559D\u4E00\u676F\uFF08\u4EA4\u60C5 +1\uFF09" : "\u5927\u65B9\u793A\u597D\u3001\u4E3B\u52A8\u91CA\u6000\u65E7\u8D26\uFF08\u4EA4\u60C5 +1\uFF0C\u98CE\u8BC4\u5347\u6E29\uFF09" },
          { code: "sharp_edge", text: "\u5BA2\u5957\u4E00\u53E5\u5404\u81EA\u5907\u6218\uFF0C\u6FC0\u53D1\u672C\u961F\u6597\u5FD7\uFF08\u4EA4\u60C5 -1\uFF0C\u5168\u961F\u6597\u5FD7 +3%\uFF09" }
        ]
      });
    }
  }
  if (!L.usedTopicsYear["jh:tunnel_hero"] && lastM && day <= lastM.day + 3 && lastM.oppId != null && lastM.oppId !== c) {
    let oppClub = lastM.oppId, oppName = s2.world.clubs[oppClub]?.name || "\u5BF9\u624B", heroId = (s2.weeks.flatMap((w) => w.games).find((g) => g.id === lastM.id)?.lineups?.[oppClub] || []).filter(([, g, a]) => g > 0 || a > 0 || lastM.gf === 0).sort((u, v) => v[1] * 2 + v[2] - (u[1] * 2 + u[2]))[0]?.[0] || s2.world.clubs[oppClub]?.shirts.slice().sort((u, v) => rating(s2.world.people[v]) - rating(s2.world.people[u]))[0];
    if (heroId && s2.world.people[heroId]) {
      L.usedTopicsYear["jh:tunnel_hero"] = !0, L.jianghuCountYear = (L.jianghuCountYear || 0) + 1;
      let hx = pName(s2, heroId);
      return emitEvent(L, s2, {
        day,
        kind: "jianghu",
        k: "\u6C5F\u6E56",
        arc: "jianghu:tunnel_hero",
        title: "\u8D5B\u540E\u901A\u9053\u60DC\u82F1\u96C4",
        a: heroId,
        b: staff.coach,
        role: "\u7403\u573A\u901A\u9053",
        payload: { oppClub },
        actors: [heroId, staff.coach],
        lines: [
          `\u521A\u8E22\u5B8C${oppName}\uFF0C\u5BF9\u65B9\u9635\u4E2D\u7684${hx}\u672C\u573A\u8868\u73B0\u6781\u4E3A\u62A2\u773C\u3002`,
          "\u8D5B\u540E\u5728\u7403\u5458\u901A\u9053\u64E6\u80A9\u800C\u8FC7\uFF0C\u4ED6\u793C\u8C8C\u5730\u51B2\u4F60\u70B9\u4E86\u70B9\u5934\u3002\u8EAB\u8FB9\u8BB0\u8005\u4E3E\u7740\u624B\u673A\u5728\u62CD\uFF0C\u4F60\u6253\u7B97\u600E\u4E48\u62DB\u547C\uFF1F"
        ],
        choices: [
          { code: "respect_invite", text: `\u4E0A\u524D\u5938\u8D5E${hx}\uFF1A\u201C\u8E22\u5F97\u771F\u6F02\u4EAE\uFF0C\u4EE5\u540E\u6709\u673A\u4F1A\u5408\u4F5C\uFF01\u201D\uFF08\u4EA4\u60C5 +1\uFF09` },
          { code: "cold_pass", text: "\u51B7\u8138\u8D70\u5F00\u5E76\u8BB0\u5728\u6218\u672F\u672C\u4E0A\uFF0C\u4E0B\u56DE\u4E13\u95E8\u76EF\u6B7B\u4ED6\uFF08\u4EA4\u60C5 -1\uFF0C\u53E3\u7891\xB7\u9510\u6C14 +1\uFF09" }
        ]
      });
    }
  }
  if (!L.usedTopicsYear["jh:pre_press"] && nextGame) {
    let oppClub = nextGame.home === c ? nextGame.away : nextGame.home, oppName = s2.world.clubs[oppClub].name, oppStar = s2.world.clubs[oppClub].shirts.map((uid) => s2.world.people[uid]).filter(Boolean).sort((u, v) => rating(v) - rating(u))[0];
    if (oppStar)
      return L.usedTopicsYear["jh:pre_press"] = !0, L.jianghuCountYear = (L.jianghuCountYear || 0) + 1, emitEvent(L, s2, {
        day,
        kind: "jianghu",
        k: "\u6C5F\u6E56",
        arc: "jianghu:pre_press",
        title: "\u8D5B\u524D\u53D1\u5E03\u4F1A\u9694\u7A7A\u558A\u8BDD",
        a: oppStar.id,
        b: staff.coach,
        role: "\u8D5B\u524D\u5A92\u4F53",
        payload: { oppClub },
        actors: [oppStar.id, staff.coach],
        lines: [
          `\u5BF9\u9635${oppName}\u5728\u5373\uFF0C\u53D1\u5E03\u4F1A\u4E0A\u8BB0\u8005\u628A\u8BDD\u7B52\u76F4\u63A5\u9012\u4E86\u8FC7\u6765\u3002`,
          `\u201C\u6559\u7EC3\uFF0C${oppName}\u5934\u53F7\u7403\u661F${oppStar.name}\uFF08\u8BC4\u5206 ${rating(oppStar)}\uFF09\u8FD1\u671F\u98CE\u5934\u6B63\u76DB\uFF0C\u60A8\u600E\u4E48\u8BC4\u4EF7\u4ED6\uFF1F\u201D`
        ],
        choices: [
          { code: "praise_star", text: `\u516C\u5F00\u76DB\u8D5E${oppStar.name}\uFF1A\u201C\u8054\u8D5B\u9876\u7EA7\u9009\u624B\uFF0C\u6211\u5F88\u6B23\u8D4F\u4ED6\u7684\u7403\u98CE\u201D\uFF08\u4EA4\u60C5 +1\uFF09` },
          { code: "fire_back", text: "\u653E\u72E0\u8BDD\u7ACB\u52BF\uFF1A\u201C\u540D\u6C14\u4E0D\u7B49\u4E8E\u8FDB\u7403\uFF0C\u770B\u6211\u4EEC\u600E\u4E48\u9501\u6B7B\u4ED6\uFF01\u201D\uFF08\u4EA4\u60C5 -1\uFF0C\u5168\u961F\u4F53\u80FD/\u52B2\u5934 +4%\uFF09" },
          { code: "low_key", text: "\u4F4E\u8C03\u6577\u884D\uFF1A\u201C\u6211\u4EEC\u53EA\u4E13\u6CE8\u81EA\u5DF1\u7684\u6BD4\u8D5B\u201D\uFF08\u53E3\u7891\xB7\u7A33\u91CD +1\uFF09" }
        ]
      });
  }
  if (!L.usedTopicsYear["jh:outreach"] && day >= 28 && day <= 105) {
    let pickTarget = s2.world.clubs.filter((t) => t.id !== c).flatMap((t) => t.shirts.map((uid) => ({ uid, club: t.id, p: s2.world.people[uid], ct: s2.world.contracts[uid] }))).filter((x) => x.p && x.ct && !retiring(s2, x.p) && (years(s2, x.p) <= 22 || x.ct.until <= s2.season) && rel54(s2, x.uid, staff.coach) < 2).sort((u, v) => rel54(s2, v.uid, staff.coach) - rel54(s2, u.uid, staff.coach) || rating(v.p) - rating(u.p))[0];
    if (pickTarget) {
      L.usedTopicsYear["jh:outreach"] = !0, L.jianghuCountYear = (L.jianghuCountYear || 0) + 1;
      let tx = pickTarget.p.name, oppName = s2.world.clubs[pickTarget.club].name, why = years(s2, pickTarget.p) <= 22 ? "\u5728\u961F\u91CC\u673A\u4F1A\u4E0D\u591A\u4F46\u5F88\u6E34\u671B\u8E22\u7403" : "\u5408\u540C\u5373\u5C06\u5230\u671F\u6B63\u5728\u6253\u542C\u4E0B\u5BB6";
      return emitEvent(L, s2, {
        day,
        kind: "jianghu",
        k: "\u6C5F\u6E56",
        arc: "jianghu:outreach",
        title: "\u8DB3\u575B\u805A\u4F1A\u4E0A\u7684\u5076\u9047",
        a: pickTarget.uid,
        b: staff.coach,
        role: "\u573A\u5916\u793E\u4EA4",
        payload: { oppClub: pickTarget.club },
        actors: [pickTarget.uid, staff.coach],
        lines: [
          `\u4F11\u8D5B\u95F4\u6B47\u7684\u4E00\u573A\u8DB3\u575B\u665A\u5BB4\u4E0A\uFF0C${oppName}\u7684${tx}\uFF08${years(s2, pickTarget.p)} \u5C81 \xB7 ${why}\uFF09\u501F\u7740\u656C\u9152\u7684\u673A\u4F1A\u51D1\u8FC7\u6765\u804A\u4E86\u4E24\u53E5\u3002`,
          `${tx}\uFF1A\u201C\u65E9\u5C31\u542C\u8BF4\u60A8\u5E26\u961F\u98CE\u683C\u9C9C\u660E\uFF0C\u6709\u673A\u4F1A\u771F\u60F3\u8BA8\u6559\u4E24\u62DB\u3002\u201D`
        ],
        choices: [
          { code: "warm_encourage", text: "\u8BDA\u6073\u52C9\u52B1\uFF1A\u201C\u4FDD\u6301\u597D\u72B6\u6001\uFF0C\u8F6C\u4F1A\u7A97\u5F00\u7684\u65F6\u5019\u8BF4\u4E0D\u5B9A\u6709\u673A\u4F1A\u5408\u4F5C\u201D\uFF08\u4EA4\u60C5 +1\uFF09" },
          { code: "polite_bound", text: "\u793C\u8C8C\u5BD2\u6684\u5B88\u4F4F\u89C4\u77E9\uFF0C\u4E0D\u8F7B\u6613\u627F\u8BFA\u5F15\u63F4\uFF08\u53E3\u7891\xB7\u5B88\u4FE1 +1\uFF09" }
        ]
      });
    }
  }
  return null;
}
function tryOpenDecisionEvent(L, s2, day, staff) {
  let c = s2.club, ids = s2.world.clubs[c].shirts, R = rng(s2.world.seed, "open", s2.season, day), astName = pName(s2, staff.assistant), docName = pName(s2, staff.doctor), boardName = pName(s2, staff.board), activeCount = L.agendas.filter((a) => !a.done).length, activeLeads = new Set(L.agendas.filter((a) => !a.done).map((a) => a.a));
  if (L.seasonDecisions >= 12 || day - L.lastDecisionDay < 6) return null;
  let tomorrowWeek = s2.weeks.find((w) => matchDay(w) === day + 1), tomorrowGame = tomorrowWeek?.games.find((g) => g.away !== null && !g.result && [g.home, g.away].includes(c));
  if (tomorrowGame && !L.usedTopicsYear.wedding && s2.season - (L.agendaLastYear.wedding ?? -9) >= 3 && day > 18 && day < 105 && R() < 0.24) {
    let groom = ids.find((id2) => {
      let p = s2.world.people[id2], age3 = years(s2, p);
      return age3 >= 23 && age3 <= 34 && group2(p) !== 0 && !activeLeads.has(id2) && !hasLedger(L, id2, "wedding_granted", !1) && !hasLedger(L, id2, "wedding_friction", !1);
    });
    if (groom) {
      L.usedTopicsYear.wedding = !0, L.agendaLastYear.wedding = s2.season;
      let oppName = s2.world.clubs[tomorrowGame.home === c ? tomorrowGame.away : tomorrowGame.home].name, isAway = tomorrowGame.away === c, x = pName(s2, groom);
      return emitEvent(L, s2, {
        day,
        kind: "life",
        k: "\u5A5A\u793C",
        arc: "wedding",
        title: "\u5A5A\u5BB4\u649E\u4E0A\u6BD4\u8D5B\u65E5",
        a: groom,
        b: staff.assistant,
        role: "\u8BF7\u5047",
        payload: { fixtureId: tomorrowGame.id, oppName, isAway },
        actors: [groom, staff.assistant, staff.coach],
        lines: [
          `\u660E\u5929${isAway ? "\u5BA2\u573A" : "\u4E3B\u573A"}\u5BF9${oppName}\uFF08${tomorrowWeek.kind === "league" ? "\u8054\u8D5B" : "\u676F\u8D5B"}\uFF09\u3002\u504F\u504F${x}\u7684\u5A5A\u793C\u65E9\u5C31\u5B9A\u5728\u660E\u5929\u3002`,
          `${x}\uFF1A\u201C\u9152\u5E2D\u548C\u4EB2\u621A\u90FD\u5230\u4E86\uFF0C\u5B9E\u5728\u632A\u4E0D\u5F00\u3002\u6211\u77E5\u9053\u660E\u5929\u6BD4\u8D5B\u8981\u7D27\uFF0C\u4F46\u4E00\u8F88\u5B50\u5C31\u8FD9\u4E00\u6B21\uFF0C\u80FD\u6279\u6211\u4E00\u5929\u5047\u5417\uFF1F\u201D`,
          `\u52A9\u6559${astName}\u7FFB\u4E86\u773C\u884C\u7A0B\uFF1A\u201C${isAway ? "\u5BA2\u573A\u5927\u5DF4\u660E\u65E9\u53D1\u8F66\uFF0C\u7559\u4E0B\u6765\u529E\u5A5A\u793C\u80AF\u5B9A\u8D76\u4E0D\u4E0A\u8FD9\u573A\u3002" : "\u54EA\u6015\u5C31\u5728\u672C\u5E02\uFF0C\u8E22\u5B8C\u518D\u8D76\u53BB\u8FCE\u5BBE\u4E5F\u60AC\u3002"}\u201D`
        ],
        choices: [
          { code: "grant", text: "\u75DB\u5FEB\u51C6\u5047\uFF1A\u5A5A\u793C\u6BD4\u4E00\u573A\u7403\u5927\uFF0C\u653E\u5FC3\u53BB\u529E\uFF0C\u7403\u961F\u66FF\u4F60\u9876\u7740" },
          { code: "push_back", text: "\u529D\u4ED6\u5148\u95EE\u95EE\u5BB6\u91CC\u80FD\u4E0D\u80FD\u6539\u5230\u8D5B\u540E\u665A\u5BB4\uFF0C\u5C3D\u91CF\u4E24\u5934\u517C\u987E" },
          { code: "refuse", text: "\u660E\u786E\u62D2\u5047\uFF1A\u8D5B\u5B63\u671F\u95F4\u6BD4\u8D5B\u7B2C\u4E00\uFF0C\u7403\u961F\u660E\u5929\u9700\u8981\u4F60" }
        ]
      });
    }
  }
  if (day >= 2 && day <= 16 && !L.usedTopicsYear.farewell && L.leftLastSeason?.length) {
    let departed = L.leftLastSeason.find((oldId) => ids.some((id2) => rel54(s2, id2, oldId) >= 1));
    if (departed) {
      let grieving = ids.find((id2) => rel54(s2, id2, departed) >= 1), mate = ids.find((id2) => id2 !== grieving && group2(s2.world.people[id2]) === group2(s2.world.people[grieving])) || ids.find((id2) => id2 !== grieving);
      if (grieving && mate) {
        L.usedTopicsYear.farewell = !0;
        let x = pName(s2, grieving), y = pName(s2, mate), oldName = pName(s2, departed), dest = s2.world.clubs.find((t) => t.shirts.includes(departed));
        return emitEvent(L, s2, {
          day,
          kind: "life",
          arc: "farewell",
          title: "\u7A7A\u51FA\u6765\u7684\u50A8\u7269\u67DC",
          a: grieving,
          b: mate,
          role: "\u66F4\u8863\u5BA4",
          payload: { oldName },
          actors: [grieving, mate, staff.coach],
          lines: [
            `\u65B0\u8D5B\u5B63\u96C6\u8BAD\u7B2C\u4E00\u5468\uFF0C${oldName}\u65C1\u8FB9\u7684\u67DC\u5B50\u7A7A\u4E86\u3002${dest ? `\u4ED6\u590F\u5929\u53BB\u4E86${dest.name}\u3002` : "\u4ED6\u590F\u5929\u79BB\u5F00\u4E86\u7403\u961F\u3002"}`,
            `${x}\uFF1A\u201C\u6211\u65E9\u4E0A\u4E60\u60EF\u6027\u628A\u6C34\u5F80\u53F3\u8FB9\u9012\uFF0C\u5DEE\u70B9\u6454\u5730\u4E0A\u3002${dest ? `\u7B49\u8054\u8D5B\u78B0\u4E0A${dest.name}\uFF0C\u6211\u90FD\u4E0D\u77E5\u9053\u8BE5\u600E\u4E48\u9632\u4ED6\u3002` : "\u8FD9\u66F4\u8863\u5BA4\u7A81\u7136\u5B89\u9759\u4E86\u4E0D\u5C11\u3002"}\u201D`,
            `${y}\u8D70\u8FC7\u6765\u62CD\u4E86\u62CD\u67DC\u95E8\uFF1A\u201C\u8981\u4E0D\u8FD9\u5B63\u54B1\u4FE9\u5148\u8BD5\u7740\u642D\u6863\uFF1F\u201D`
          ],
          choices: [
            { code: "pair_up", text: `\u5B89\u6392${x}\u548C${y}\u5206\u7EC4\u642D\u6863\uFF0C\u5E2E\u7403\u961F\u628A\u65B0\u9ED8\u5951\u5EFA\u8D77\u6765` },
            { code: "talk_role", text: `\u628A${x}\u5355\u72EC\u53EB\u8FDB\u529E\u516C\u5BA4\uFF0C\u804A\u804A\u4ED6\u5728\u65B0\u8D5B\u5B63\u627F\u62C5\u7684\u65B0\u89D2\u8272` }
          ]
        });
      }
    }
  }
  if (day >= 60 && day <= 102 && !L.usedTopicsYear.contract) {
    let cand = ids.filter((id2) => s2.world.contracts[id2]?.until === s2.season && !retiring({ season: s2.season + 1 }, s2.world.people[id2]) && !s2.world.contracts[id2]?.leaveAtEnd && !s2.world.contracts[id2]?.wageUnhappy).sort((u, v) => {
      let sc = (id2) => (hasLedger(L, id2, "broken_promise") ? 25 : 0) + (hasLedger(L, id2, "wedding_friction") ? 18 : 0) + (hasLedger(L, id2, "wedding_granted") ? 14 : 0) + (L.stats[id2]?.played || 0);
      return sc(v) - sc(u);
    })[0];
    if (cand && R() < 0.38) {
      L.usedTopicsYear.contract = !0;
      let x = pName(s2, cand), played = L.stats[cand]?.played || 0, scar = findLedger(L, cand, "broken_promise") || findLedger(L, cand, "wedding_friction") || findLedger(L, cand, "recruit_dismissed") || findLedger(L, cand, "felt_replaceable"), warm2 = findLedger(L, cand, "wedding_granted") || findLedger(L, cand, "kept_promise") || findLedger(L, cand, "drought_supported") || findLedger(L, cand, "respected_standard"), recall = scar ? `\u65E7\u8D26\u89E6\u53D1\uFF1A${scar.detail}\u3002` : warm2 ? `\u524D\u60C5\u56DE\u54CD\uFF1A${warm2.detail}\u3002` : "", lines = scar ? [`${x}\u7684\u5408\u540C\u5C06\u5728\u672C\u8D5B\u5B63\u5230\u671F\uFF08\u672C\u5B63\u5DF2\u51FA\u573A ${played} \u6B21\uFF09\u3002\u4ED6\u5E26\u7740\u7ECF\u7EAA\u4EBA\u62DF\u597D\u7684\u610F\u89C1\u8D70\u8FDB\u529E\u516C\u5BA4\u3002`, `${x}\uFF1A\u201C\u54B1\u4EEC\u76F4\u8BF4\u5427\u3002${scar.detail}\u2014\u2014\u8FD9\u4E8B\u6211\u4E00\u76F4\u8BB0\u7740\u3002\u73B0\u5728\u5408\u540C\u5FEB\u5230\u671F\u4E86\uFF0C\u6211\u4E0D\u60F3\u7A00\u91CC\u7CCA\u6D82\u518D\u7B7E\u4E00\u5E74\u3002\u201D`, `\u8463\u4E8B\u957F${boardName}\u5728\u7535\u8BDD\u90A3\u5934\u8868\u6001\uFF1A\u201C\u4FF1\u4E50\u90E8\u53EF\u4EE5\u7ED9\u539F\u85AA\u7EED\u7EA6\uFF0C\u4F46\u524D\u63D0\u662F\u4EBA\u5F97\u5FC3\u7518\u60C5\u613F\u7559\u3002\u201D`] : warm2 ? [`${x}\u7684\u5408\u540C\u5C06\u5728\u672C\u8D5B\u5B63\u5230\u671F\uFF08\u672C\u5B63\u5DF2\u51FA\u573A ${played} \u6B21\uFF09\u3002\u6CA1\u7B49\u7ECF\u7EAA\u4EBA\u5F00\u53E3\uFF0C\u4ED6\u81EA\u5DF1\u5148\u6765\u4E86\u3002`, `${x}\uFF1A\u201C${warm2.detail}\uFF0C\u8FD9\u513F\u8E22\u7403\u5FC3\u91CC\u8E0F\u5B9E\u3002\u53EA\u8981\u4E0B\u8D5B\u5B63\u60A8\u8FD8\u7528\u5F97\u4E0A\u6211\uFF0C\u539F\u85AA\u7EED\u4E00\u5E74\u6211\u6CA1\u4E8C\u8BDD\u3002\u201D`, `\u8463\u4E8B\u957F${boardName}\uFF1A\u201C\u6559\u7EC3\u70B9\u5934\uFF0C\u5408\u540C\u4ECA\u5929\u5C31\u80FD\u76D6\u7AE0\u3002\u201D`] : [`${x}\u7684\u5408\u540C\u672C\u5B63\u5230\u671F\uFF0C\u76EE\u524D\u51FA\u573A ${played} \u6B21\u3002`, `${x}\uFF1A\u201C\u7ECF\u7EAA\u4EBA\u50AC\u6211\u56DE\u8BDD\uFF0C\u5916\u9762\u6709\u4E24\u5BB6\u961F\u5728\u6253\u542C\u3002\u6211\u60F3\u5148\u542C\u542C\u60A8\u7684\u771F\u5B9E\u6253\u7B97\u2014\u2014\u4E0B\u5B63\u6211\u8FD8\u5728\u60A8\u7684\u8BA1\u5212\u91CC\u5417\uFF1F\u201D`, `\u8463\u4E8B\u957F${boardName}\uFF1A\u201C\u9884\u7B97\u6709\u9650\uFF0C\u60A8\u5F97\u51B3\u5B9A\u503C\u4E0D\u503C\u5F97\u4F18\u5148\u7559\u4ED6\u3002\u201D`], choices = scar ? [{ code: "repair_renew", text: "\u628A\u65E7\u8D26\u644A\u5F00\u9053\u6B49\u5E76\u660E\u786E\u4E0B\u5B63\u5B9A\u4F4D\uFF0C\u8BF7\u4ED6\u518D\u7ED9\u5F7C\u6B64\u4E00\u5E74\u673A\u4F1A" }, { code: "board_decide", text: "\u4E0D\u8FC1\u5C31\u60C5\u7EEA\uFF1A\u6309\u539F\u85AA\u62A5\u4EF7\u653E\u684C\u4E0A\uFF0C\u613F\u7559\u5C31\u7B7E\u3001\u4E0D\u613F\u7559\u5B63\u672B\u653E\u884C" }, { code: "let_go", text: "\u597D\u805A\u597D\u6563\uFF1A\u611F\u8C22\u8FD9\u51E0\u5E74\u4ED8\u51FA\uFF0C\u540C\u610F\u8D5B\u5B63\u672B\u81EA\u7531\u79BB\u961F" }] : warm2 ? [{ code: "sign_now", text: "\u5F53\u573A\u62CD\u677F\uFF1A\u5411\u8463\u4E8B\u4F1A\u529B\u8350\u539F\u85AA\u7EED\u7EA6\u4E00\u5E74" }, { code: "wait_end", text: "\u611F\u8C22\u4ED6\u7684\u8BDA\u610F\uFF0C\u4F46\u8BF4\u660E\u8981\u7B49\u8D5B\u5B63\u672B\u770B\u5168\u961F\u9884\u7B97\u548C\u9009\u79C0\u540E\u518D\u5B9A" }] : [{ code: "sign_now", text: "\u5411\u8463\u4E8B\u4F1A\u4E3E\u8350\u539F\u85AA\u7EED\u7EA6\uFF0C\u660E\u786E\u4E0B\u8D5B\u5B63\u7559\u7528" }, { code: "compete_renew", text: "\u5B9E\u8BDD\u5B9E\u8BF4\uFF1A\u7559\u4E0B\u6765\u8FD8\u5F97\u7ADE\u4E89\u4F4D\u7F6E\uFF0C\u80FD\u63A5\u53D7\u518D\u8C08\u539F\u85AA\u7EED\u7EA6" }, { code: "let_go", text: "\u4E0D\u4E88\u4E3E\u8350\uFF0C\u63D0\u524D\u544A\u77E5\u4ED6\u53E6\u5BFB\u4E0B\u5BB6" }];
      return emitEvent(L, s2, {
        day,
        kind: "agenda",
        k: "\u7EED\u7EA6",
        arc: scar ? "contract:grudge" : warm2 ? "contract:loyal" : "contract:standard",
        title: scar ? "\u5408\u540C\u5E74\u7684\u65E7\u8D26" : warm2 ? "\u4E00\u4EFD\u7701\u5FC3\u7684\u7EED\u7EA6" : "\u5230\u671F\u524D\u7684\u8C08\u8BDD",
        recall,
        a: cand,
        b: staff.board,
        role: "\u5408\u540C\u8C08\u5224",
        reviewContract: !0,
        payload: { scarTag: scar?.tag },
        actors: [cand, staff.board, staff.coach],
        lines,
        choices
      });
    }
  }
  let seasonAgendaCount = Object.keys(L.usedTopicsYear).filter((k) => k.startsWith("ag:")).length;
  if (activeCount < 2 && seasonAgendaCount < 4 && day >= 20 && day <= 92) {
    let freshness = (type) => {
      let gap = s2.season - (L.agendaLastYear[type] ?? -5);
      return (gap <= 1 ? -8 : Math.min(gap, 5) * 4) + R() * 3;
    }, candidates = [];
    if (!L.usedTopicsYear["ag:seat_fight"] && day >= 26 && day <= 86) {
      let pairs = [];
      for (let a of ids) {
        let stA = L.stats[a];
        if (!stA || activeLeads.has(a) || stA.last5.length < 5) continue;
        let pa = stA.last5.filter((m) => m.played).length;
        if (pa > 1) continue;
        let b = ids.find((id2) => id2 !== a && group2(s2.world.people[id2]) === group2(s2.world.people[a]) && L.stats[id2]?.last5.length === 5 && L.stats[id2].last5.filter((m) => m.played).length >= 4);
        b && pairs.push({ a, b, pa, pb: L.stats[b].last5.filter((m) => m.played).length, outfield: group2(s2.world.people[a]) !== 0 });
      }
      pairs.sort((u, v) => Number(v.outfield) - Number(u.outfield) || Number(hasLedger(L, v.a, "broken_promise")) - Number(hasLedger(L, u.a, "broken_promise"))), pairs.length && candidates.push({ type: "seat_fight", score: freshness("seat_fight") + (hasLedger(L, pairs[0].a, "broken_promise") ? 10 : 1), data: pairs[0] });
    }
    if (!L.usedTopicsYear["ag:recruit_push"] && day >= 28 && day <= 84 && (day <= 52 || day >= 58) && L.recentMatches.length >= 4) {
      let lossesOrDraws = L.recentMatches.slice(-4).filter((m) => !m.won).length;
      if (lossesOrDraws >= 2) {
        let weak = weakestPositionGroup(s2, c), vocal = ids.find((id2) => !activeLeads.has(id2) && id2 !== weak.worstStarter?.id && group2(s2.world.people[id2]) !== weak.grp && (L.stats[id2]?.played || 0) >= 3);
        vocal && weak.worstStarter && candidates.push({ type: "recruit_push", score: freshness("recruit_push"), data: { a: vocal, b: weak.worstStarter.id, weak, lossesOrDraws } });
      }
    }
    if (!L.usedTopicsYear["ag:staff_clash"] && day >= 24 && day <= 88) {
      let ironman = ids.find((id2) => !activeLeads.has(id2) && group2(s2.world.people[id2]) !== 0 && (L.stats[id2]?.streak || 0) >= 6), rebel = L.recentMatches.at(-1)?.lost && ids.find((id2) => !activeLeads.has(id2) && (L.stats[id2]?.played || 0) >= 3 && playerTraits(s2, id2).obey <= 0), target2 = s2.season % 2 === 1 ? ironman ? { id: ironman, sub: "doctor" } : rebel ? { id: rebel, sub: "assistant" } : null : rebel ? { id: rebel, sub: "assistant" } : ironman ? { id: ironman, sub: "doctor" } : null;
      target2 && candidates.push({ type: "staff_clash", score: freshness("staff_clash"), data: target2 });
    }
    if (!L.usedTopicsYear["ag:drought_pact"] && day >= 32 && day <= 90) {
      let dryStriker = ids.find((id2) => !activeLeads.has(id2) && group2(s2.world.people[id2]) === 3 && (L.stats[id2]?.dry || 0) >= 5);
      dryStriker && candidates.push({ type: "drought_pact", score: freshness("drought_pact"), data: { a: dryStriker } });
    }
    if (!L.usedTopicsYear["ag:veteran_crossroad"] && day >= 24 && day <= 86) {
      let vet = ids.find((id2) => !activeLeads.has(id2) && years(s2, s2.world.people[id2]) >= 30), kid = vet && ids.find((id2) => id2 !== vet && !activeLeads.has(id2) && years(s2, s2.world.people[id2]) <= 24 && group2(s2.world.people[id2]) === group2(s2.world.people[vet]));
      vet && kid && candidates.push({ type: "veteran_crossroad", score: freshness("veteran_crossroad") + 1.2, data: { a: vet, b: kid } });
    }
    if (!L.usedTopicsYear["ag:selfish_clash"] && day >= 28 && day <= 86 && L.recentMatches.length >= 3) {
      let hog = ids.find((id2) => !activeLeads.has(id2) && group2(s2.world.people[id2]) >= 2 && (L.stats[id2]?.played || 0) >= 3 && (L.stats[id2]?.assists || 0) === 0), mate = hog && ids.find((id2) => id2 !== hog && group2(s2.world.people[id2]) >= 2 && (L.stats[id2]?.played || 0) >= 3);
      hog && mate && candidates.push({ type: "selfish_clash", score: freshness("selfish_clash"), data: { a: hog, b: mate } });
    }
    if (!L.usedTopicsYear["ag:captain_split"] && day >= 26 && day <= 88 && L.recentMatches.slice(-3).filter((m) => !m.won).length >= 2) {
      let tough = ids.find((id2) => !activeLeads.has(id2) && (L.stats[id2]?.played || 0) >= 3 && playerTraits(s2, id2).tough >= 0), chill = tough && ids.find((id2) => id2 !== tough && !activeLeads.has(id2) && (L.stats[id2]?.played || 0) >= 3);
      tough && chill && candidates.push({ type: "captain_split", score: freshness("captain_split"), data: { a: tough, b: chill } });
    }
    if (!L.usedTopicsYear["ag:pos_switch"] && day >= 22 && day <= 84) {
      let daring = ids.find((id2) => !activeLeads.has(id2) && group2(s2.world.people[id2]) > 0 && group2(s2.world.people[id2]) < 3 && (playerTraits(s2, id2).risk >= 1 || playerTraits(s2, id2).obey <= -1));
      daring && candidates.push({ type: "pos_switch", score: freshness("pos_switch"), data: { a: daring, b: staff.assistant } });
    }
    if (!L.usedTopicsYear["ag:press_leak"] && day >= 25 && day <= 86 && L.recentMatches.length >= 3) {
      let a = ids.find((id2) => !activeLeads.has(id2) && (L.stats[id2]?.played || 0) >= 2), b = a && ids.find((id2) => id2 !== a && !activeLeads.has(id2));
      a && b && candidates.push({ type: "press_leak", score: freshness("press_leak"), data: { a, b } });
    }
    let nextCup = s2.weeks.find((w) => w.kind === "cup" && matchDay(w) > day && matchDay(w) - day <= 14 && w.games.some((g) => g.away !== null && !g.result && [g.home, g.away].includes(c))), nextCupGame = nextCup?.games.find((g) => g.away !== null && !g.result && [g.home, g.away].includes(c));
    if (nextCup && nextCupGame && !L.usedTopicsYear["ag:cup_priority"]) {
      let star = ids.find((id2) => !activeLeads.has(id2) && (L.stats[id2]?.played || 0) >= 2);
      star && candidates.push({ type: "cup_priority", score: freshness("cup_priority") + 2, data: { a: star, b: staff.board, cupFixtureId: nextCupGame.id } });
    }
    let clubYouth = s2.world.clubs[c].youth || [];
    if (!L.usedTopicsYear["ag:youth_challenge"] && clubYouth.length && day >= 26 && day <= 84) {
      let yId = clubYouth.find((id2) => group2(s2.world.people[id2]) !== 0) || clubYouth[0], vet = ids.find((id2) => !activeLeads.has(id2) && group2(s2.world.people[id2]) === group2(s2.world.people[yId])) || ids.find((id2) => !activeLeads.has(id2));
      yId && vet && candidates.push({ type: "youth_challenge", score: freshness("youth_challenge"), data: { a: vet, b: staff.assistant, yId } });
    }
    if (!L.usedTopicsYear["ag:bonus_dispute"] && day >= 24 && day <= 88 && L.recentMatches.some((m) => m.won || m.ga === 0)) {
      let def = ids.find((id2) => !activeLeads.has(id2) && group2(s2.world.people[id2]) === 1 && (L.stats[id2]?.played || 0) >= 2), fwd = ids.find((id2) => id2 !== def && group2(s2.world.people[id2]) === 3);
      def && fwd && candidates.push({ type: "bonus_dispute", score: freshness("bonus_dispute"), data: { a: def, b: fwd } });
    }
    candidates.sort((u, v) => v.score - u.score);
    let chosen = candidates[0];
    if (chosen && (seasonAgendaCount < 2 || chosen.score > 2)) {
      L.usedTopicsYear["ag:" + chosen.type] = !0, L.agendaLastYear[chosen.type] = s2.season;
      let d = chosen.data;
      if (chosen.type === "seat_fight") {
        let { a, b, pa, pb } = d, x = pName(s2, a), y = pName(s2, b), oldBroken = findLedger(L, a, "broken_promise"), oldRespected = findLedger(L, a, "respected_standard");
        return emitEvent(L, s2, {
          day,
          kind: "agenda",
          k: "\u673A\u4F1A",
          arc: oldBroken ? "seat_fight:s1_scarred" : "seat_fight:s1",
          title: oldBroken ? "\u65E7\u8D26\u672A\u6D88\u7684\u677F\u51F3\u5E2D" : "\u8FD9\u4E2A\u4F4D\u7F6E\u8F6E\u5230\u8C01",
          recall: oldBroken ? `\u65E7\u8D26\u5728\u8EAB\uFF1A${oldBroken.detail}\u3002` : oldRespected ? `\u524D\u60C5\uFF1A${oldRespected.detail}\u3002` : "",
          a,
          b,
          role: "\u51FA\u573A\u6C9F\u901A",
          actors: [a, b, staff.coach],
          lines: oldBroken ? [`\u540C\u8E22${POS_NAME[group2(s2.world.people[a])]}\uFF0C\u6700\u8FD1 5 \u573A\u6709\u8D44\u683C\u4E0A\u7684\u6BD4\u8D5B\uFF0C${x}\u53EA\u4E0A\u4E86 ${pa} \u573A\uFF0C${y}\u4E0A\u4E86 ${pb} \u573A\u3002`, `${x}\uFF1A\u201C\u6211\u4E0D\u662F\u6765\u8981\u60A8\u753B\u5927\u997C\u7684\u2014\u2014\u4E0A\u6B21\u60A8\u627F\u8BFA\u4E86\u4E5F\u6CA1\u5151\u73B0\u3002\u6211\u73B0\u5728\u5C31\u95EE\u4E00\u53E5\uFF0C\u6211\u5728\u961F\u91CC\u8FD8\u6709\u4F4D\u7F6E\u5417\uFF1F\u201D`] : [`\u540C\u8E22${POS_NAME[group2(s2.world.people[a])]}\uFF0C\u6700\u8FD1 5 \u573A\u6709\u8D44\u683C\u4E0A\u7684\u6BD4\u8D5B\uFF0C${x}\u53EA\u4E0A\u4E86 ${pa} \u573A\uFF0C${y}\u4E0A\u4E86 ${pb} \u573A\u3002`, `${x}\uFF1A\u201C\u505C\u8D5B\u7684\u4E0D\u7B97\uFF0C\u8BE5\u7B97\u7684\u6211\u90FD\u6570\u4E86\u3002\u6211\u60F3\u77E5\u9053\uFF0C\u4E0B\u4E00\u6B21\u673A\u4F1A\u8FD8\u5F97\u7B49\u591A\u4E45\uFF1F\u201D`, `${y}\u5728\u95E8\u5916\u542C\u89C1\u52A8\u9759\uFF0C\u63A2\u8FDB\u5934\u8BF4\uFF1A\u201C\u6559\u7EC3\uFF0C\u60A8\u8981\u662F\u7B54\u5E94\u8F6E\u6362\uFF0C\u4E5F\u63D0\u524D\u900F\u4E2A\u5E95\uFF0C\u6211\u597D\u8C03\u6574\u8282\u594F\u3002\u201D`],
          choices: oldBroken ? [{ code: "confront_apology", text: "\u5148\u4E3A\u4E0A\u6B21\u5931\u7EA6\u8BA4\u9519\uFF0C\u4F46\u4E0D\u753B\u65B0\u997C\uFF0C\u6309\u63A5\u4E0B\u6765\u4E24\u573A\u8BAD\u7EC3\u72B6\u6001\u91CD\u65B0\u8BC4" }, { code: "hard_dismiss", text: "\u660E\u786E\u56DE\u7EDD\uFF1A\u9635\u5BB9\u53EA\u770B\u5F53\u4E0B\u8C01\u66F4\u914D\u8D62\u7403\uFF0C\u7FFB\u65E7\u8D26\u6CA1\u7528" }, { code: "let_exit", text: "\u5982\u679C\u5B9E\u5728\u4FE1\u4E0D\u8FC7\uFF0C\u540C\u610F\u8D5B\u5B63\u672B\u5411\u8463\u4E8B\u4F1A\u7533\u8BF7\u653E\u884C" }] : [{ code: "promise", text: `\u627F\u8BFA${x}\u63A5\u4E0B\u6765 2 \u573A\u6709\u6548\u6BD4\u8D5B\u81F3\u5C11\u51FA\u573A 1 \u6B21\uFF08\u66FF\u8865\u4E5F\u7B97\uFF0C\u505C\u8D5B\u987A\u5EF6\uFF09` }, { code: "honest_no", text: "\u5766\u767D\u4E0D\u4FDD\u8BC1\u51FA\u573A\uFF0C\u5F53\u9762\u8BB2\u6E05\u8F6E\u6362\u6807\u51C6\u4E0E\u4E24\u4EBA\u7684\u5B9A\u4F4D" }, { code: "film_race", text: `\u8BA9${x}\u548C${y}\u4E00\u8D77\u590D\u76D8\u8FD1\u4E24\u573A\u4F4D\u7F6E\u5F55\u50CF\uFF0C\u6309\u8BAD\u7EC3\u8868\u73B0\u516C\u5E73\u7ADE\u4E89` }]
        });
      }
      if (chosen.type === "recruit_push") {
        let { a, b, weak, lossesOrDraws } = d, x = pName(s2, a), y = pName(s2, b), posLabel = POS_NAME[weak.grp], reasonLine = weak.grp === 1 ? "\u540E\u9632\u7EBF\u8FD9\u51E0\u573A\u8F6C\u8EAB\u592A\u6162\uFF0C\u95E8\u524D\u6B21\u6B21\u98CE\u58F0\u9E64\u5533" : weak.grp === 2 ? "\u4E2D\u573A\u62FF\u4E0D\u4F4F\u7403\uFF0C\u524D\u950B\u540E\u536B\u5168\u9760\u957F\u4F20\u78B0\u8FD0\u6C14" : "\u524D\u573A\u673A\u4F1A\u78E8\u51FA\u6765\u534A\u5929\uFF0C\u4E34\u95E8\u4E00\u811A\u603B\u5DEE\u4E00\u53E3\u6C14";
        return emitEvent(L, s2, {
          day,
          kind: "agenda",
          arc: "recruit_push:s1",
          title: `\u6838\u5FC3\u70B9\u540D\u8981\u8865${posLabel}`,
          a,
          b,
          role: "\u5F15\u63F4\u5EFA\u8A00",
          payload: { weakGroup: weak.grp },
          actors: [a, b, staff.board, staff.coach],
          lines: [
            `\u8FD1 4 \u573A\u7403\u961F\u53EA\u8D62\u4E86 ${4 - lossesOrDraws} \u573A\u3002\u4E3B\u529B${x}\u5173\u4E0A\u529E\u516C\u5BA4\u95E8\uFF0C\u76F4\u5954\u4E3B\u9898\u3002`,
            `${x}\uFF1A\u201C\u6559\u7EC3\uFF0C${reasonLine}\u3002\u590F\u5929\u8F6C\u4F1A\u7A97\u80FD\u4E0D\u80FD\u8BA9\u8463\u4E8B\u957F${boardName}\u771F\u91D1\u767D\u94F6\u8865\u4E2A\u80FD\u6253\u4E3B\u529B\u7684${posLabel}\uFF1F\u201D`,
            `\u52A9\u6559\u63D0\u9192\u4F60\uFF1A\u8FD9\u8BDD\u8981\u662F\u4F20\u51FA\u53BB\uFF0C\u73B0\u5728\u9876\u5728${posLabel}\u4F4D\u7F6E\u4E0A\u7684${y}\u80AF\u5B9A\u5750\u4E0D\u4F4F\u3002`
          ],
          choices: [
            { code: "back_recruit", text: `\u8BA4\u53EF${x}\u7684\u5224\u65AD\uFF0C\u628A\u8865\u5F3A${posLabel}\u767B\u8BB0\u8FDB\u7403\u961F\u5F15\u63F4\u610F\u5411` },
            { code: "protect_mate", text: `\u5F53\u9762\u62A4\u4F4F${y}\uFF1A\u201C\u522B\u628A\u9505\u7529\u7ED9\u961F\u53CB\uFF0C\u5148\u628A\u73B0\u6709\u9635\u5BB9\u8E22\u987A\u201D` },
            { code: "tactical_fix", text: `\u62C9\u4E0A${x}\u548C${y}\u4E00\u8D77\u770B\u8FD1 4 \u573A\u5931\u8BEF\u5F55\u50CF\uFF0C\u5148\u4ECE\u6253\u6CD5\u627E\u89E3\u836F` }
          ]
        });
      }
      if (chosen.type === "staff_clash") {
        let { id: a, sub } = d, isDoc = sub === "doctor", staffId = isDoc ? staff.doctor : staff.assistant, x = pName(s2, a), sName = pName(s2, staffId);
        return emitEvent(L, s2, {
          day,
          kind: "agenda",
          arc: "staff_clash:s1",
          title: isDoc ? "\u62D2\u7EDD\u961F\u533B\u7684\u8F6E\u4F11\u4EE4" : "\u5F55\u50CF\u5BA4\u9876\u649E\u52A9\u6559",
          a,
          b: staffId,
          role: isDoc ? "\u961F\u533B\u51B2\u7A81" : "\u52A9\u6559\u51B2\u7A81",
          payload: { sub },
          actors: [a, staffId, staff.coach],
          lines: isDoc ? [`${x}\u5DF2\u7ECF\u8FDE\u8E22 ${L.stats[a].streak} \u573A\u3002\u961F\u533B${sName}\u62FF\u7740\u4F53\u80FD\u76D1\u6D4B\u5355\u8981\u6C42\u4ED6\u672C\u5468\u51CF\u91CF\u3001\u4E0B\u573A\u6700\u597D\u8F6E\u4F11\u3002`, `${x}\u76F4\u63A5\u628A\u76D1\u6D4B\u5355\u63A8\u4E86\u56DE\u53BB\uFF1A\u201C\u961F\u533B\u52A8\u4E0D\u52A8\u5C31\u4EAE\u9EC4\u706F\uFF01\u6211\u73B0\u5728\u811A\u611F\u6B63\u70ED\uFF0C\u4E0B\u573A\u6B47\u4E86\u628A\u4E3B\u529B\u4F4D\u6B47\u6CA1\u4E86\uFF0C\u4ED6\u8D1F\u8D23\u5417\uFF1F\u201D`, `\u961F\u533B${sName}\u5BF8\u6B65\u4E0D\u8BA9\uFF1A\u201C\u786C\u6491\u62C9\u4F24\u6B47\u66F4\u4E45\u3002\u6559\u7EC3\uFF0C\u8FD9\u56DE\u542C\u4ED6\u7684\u8FD8\u662F\u542C\u6211\u7684\uFF1F\u201D`] : [`\u4E0A\u8F6E\u8F93\u7ED9${L.recentMatches.at(-1).oppName}\u540E\uFF0C\u52A9\u6559${sName}\u5728\u5F55\u50CF\u8BFE\u4E0A\u70B9\u540D\u6279\u8BC4\u4E86${x}\u4E24\u6B21\u6CA1\u6309\u6218\u672F\u56DE\u9632\u3002`, `${x}\u5F53\u573A\u9876\u4E86\u56DE\u53BB\uFF1A\u201C\u52A9\u6559\u53EA\u76EF\u7740\u6682\u505C\u753B\u9762\u753B\u7BAD\u5934\uFF0C\u6839\u672C\u4E0D\u7BA1\u6211\u5F53\u65F6\u8EAB\u524D\u7AD9\u7740\u4FE9\u4EBA\uFF01\u4EE5\u540E\u8FD9\u5957\u590D\u76D8\u6211\u542C\u4E0D\u8FDB\u53BB\u3002\u201D`, `\u52A9\u6559${sName}\u5408\u4E0A\u7535\u8111\u770B\u5411\u4F60\uFF1A\u201C\u6559\u7EC3\uFF0C\u89C4\u77E9\u7ACB\u4E0D\u7ACB\u5F97\u4F4F\uFF0C\u5168\u961F\u90FD\u5728\u770B\u3002\u201D`],
          choices: [
            { code: "back_staff", text: isDoc ? `\u529B\u633A\u961F\u533B${sName}\uFF1A\u5F3A\u5236\u51CF\u91CF\u6062\u590D\uFF0C\u4E13\u4E1A\u7EA2\u7EBF\u4E0D\u80FD\u7834` : `\u529B\u633A\u52A9\u6559${sName}\uFF1A\u7EAA\u5F8B\u95EE\u9898\u5F53\u573A\u8BA4\u8D26\uFF0C\u8BAD\u7EC3\u7167\u5E38\u52A0\u7EC3\u56DE\u9632` },
            { code: "back_player", text: isDoc ? `\u76F8\u4FE1${x}\u7684\u8EAB\u4F53\u611F\u89C9\uFF0C\u6279\u51C6\u6B63\u5E38\u5408\u7EC3\u5907\u6218\u4E0B\u8F6E` : `\u66FF${x}\u89E3\u56F4\uFF0C\u8BA9\u52A9\u6559\u79C1\u4E0B\u6C9F\u901A\uFF0C\u522B\u5728\u5168\u961F\u9762\u524D\u70B9\u540D` },
            { code: "conditional", text: "\u6298\u4E2D\u7ACB\u519B\u4EE4\u72B6\uFF1A\u4E0B\u573A\u6309\u4ED6\u7684\u65B9\u5F0F\u8E22\uFF0C\u4F46\u8E22\u4E0D\u597D\u5FC5\u987B\u5F7B\u5E95\u670D\u4ECE\u804C\u5458\u5B89\u6392" }
          ]
        });
      }
      if (chosen.type === "drought_pact") {
        let { a } = d, b = ids.find((id2) => id2 !== a && group2(s2.world.people[id2]) >= 2) || ids.find((id2) => id2 !== a), x = pName(s2, a), y = pName(s2, b);
        return emitEvent(L, s2, {
          day,
          kind: "agenda",
          arc: "drought_pact:s1",
          title: "\u5C04\u95E8\u9774\u627E\u4E0D\u7740\u4E86",
          a,
          b,
          role: "\u5FC3\u7406\u8F85\u5BFC",
          actors: [a, b, staff.coach],
          lines: [
            `\u7B97\u4E0A\u5BF9${L.stats[a].lastOpp}\u90A3\u573A\uFF0C${x}\u5DF2\u7ECF\u8FDE\u7EED ${L.stats[a].dry} \u6B21\u51FA\u573A\u6CA1\u8FDB\u7403\u3002`,
            `${x}\uFF1A\u201C\u7403\u8FF7\u5728\u6211\u53BB\u5E74\u8FDB\u7403\u7684\u89C6\u9891\u5E95\u4E0B\u95EE\u2018\u8FD9\u56FE\u662F\u54EA\u671D\u62CD\u7684\u2019\u3002\u6559\u7EC3\uFF0C\u6211\u73B0\u5728\u62FF\u7403\u8111\u5B50\u53D1\u6728\uFF0C\u63A5\u4E0B\u6765\u4E24\u573A\u60A8\u6253\u7B97\u600E\u4E48\u770B\u6211\uFF1F\u201D`,
            `${y}\uFF1A\u201C\u5176\u5B9E\u4ED6\u62C9\u8FB9\u626F\u5F00\u7A7A\u5F53\u633A\u7BA1\u7528\u7684\uFF0C\u5C31\u5DEE\u6700\u540E\u4E00\u811A\u6CA1\u8FDB\u3002\u201D`
          ],
          choices: [
            { code: "assist_metric", text: "\u6539\u53E3\u5F84\u51CF\u538B\uFF1A\u63A5\u4E0B\u6765\u4E24\u573A\u4E0D\u6B7B\u76EF\u8FDB\u7403\uFF0C\u9001\u51FA\u52A9\u653B\u6216\u505A\u7403\u5230\u4F4D\u5C31\u8FC7\u5173" },
            { code: "goal_metric", text: "\u4E0D\u964D\u6807\u51C6\uFF1A\u524D\u950B\u5C31\u5F97\u9760\u8FDB\u7403\u8BF4\u8BDD\uFF0C\u8FD9\u4E24\u573A\u7167\u65E7\u770B\u7834\u95E8" },
            { code: "mate_help", text: `\u8BA9${y}\u966A\u4ED6\u4E13\u95E8\u7EC3\u4E24\u5929\u4E8C\u8FC7\u4E00\u914D\u5408\uFF0C\u5148\u4E0D\u8BBE\u8003\u6838\u6307\u6807` }
          ]
        });
      }
      if (chosen.type === "veteran_crossroad") {
        let { a, b } = d, x = pName(s2, a), y = pName(s2, b), proudVet = playerTraits(s2, a).proud;
        return emitEvent(L, s2, {
          day,
          kind: "agenda",
          arc: "veteran_crossroad:s1",
          title: proudVet ? "\u8001\u5C06\u4E0D\u80AF\u8BA9\u4F4D" : "\u4E24\u4EE3\u4EBA\u7684\u4EA4\u63A5\u73ED",
          a,
          b,
          role: "\u65B0\u8001\u4EA4\u66FF",
          payload: { proudVet },
          actors: [a, b, staff.coach],
          lines: proudVet ? [`${years(s2, s2.world.people[a])}\u5C81\u7684\u8001\u5C06${x}\u6700\u8FD1\u53D1\u73B0\uFF0C\u52A9\u6559\u603B\u5728\u5206\u7EC4\u65F6\u628A${years(s2, s2.world.people[b])}\u5C81\u7684${y}\u6446\u8FDB\u4E3B\u529B\u4E00\u8FB9\u3002`, `${x}\uFF1A\u201C\u6211\u817F\u811A\u4E00\u70B9\u6CA1\u6162\uFF0C\u4F53\u6D4B\u4E5F\u6CA1\u57AB\u5E95\u3002\u60A8\u8981\u662F\u60F3\u7EC3\u65B0\u4EBA\u76F4\u8BF4\uFF0C\u4F46\u522B\u6307\u671B\u6211\u4E3B\u52A8\u628A\u9996\u53D1\u8BA9\u51FA\u6765\uFF01\u201D`, `${y}\u7AD9\u5728\u95E8\u53E3\u633A\u5C34\u5C2C\uFF1A\u201C\u54E5\uFF0C\u6211\u6CA1\u60F3\u62A2\u8C01\u7684\u4F4D\u7F6E\uFF0C\u5C31\u60F3\u591A\u8E22\u51E0\u5206\u949F\u3002\u201D`] : [`${years(s2, s2.world.people[a])}\u5C81\u7684${x}\u4E3B\u52A8\u627E\u4E0A\u4F60\uFF1A\u201C\u6211\u5FC3\u91CC\u6709\u6570\uFF0C\u8FD9\u4E2A\u4F4D\u7F6E\u8FDF\u65E9\u5F97\u4EA4\u7ED9${years(s2, s2.world.people[b])}\u5C81\u7684${y}\u3002\u201D`, `${x}\uFF1A\u201C\u8D81\u6211\u8FD8\u5728\u961F\u91CC\uFF0C\u8981\u4E0D\u8FD9\u6BB5\u65F6\u95F4\u7531\u6211\u5E26\u4ED6\u4E00\u8D77\u770B\u8D5B\u524D\u5F55\u50CF\uFF1F\u4E0D\u8FC7\u771F\u4E0A\u4E86\u573A\uFF0C\u6211\u4FE9\u7167\u6837\u51ED\u72B6\u6001\u4E89\u9996\u53D1\u3002\u201D`],
          choices: [
            { code: "back_vet", text: `\u7A33\u4F4F\u8001\u5C06\uFF1A\u660E\u786E\u544A\u8BC9\u4E24\u4EBA\uFF0C\u53EA\u8981${x}\u72B6\u6001\u5728\u7EBF\uFF0C\u4E3B\u529B\u6846\u67B6\u4E0D\u52A8` },
            { code: "pair_handover", text: "\u5B89\u6392\u4E24\u4EBA\u7ED3\u5BF9\u590D\u76D8\u3001\u8F6E\u6362\u51FA\u573A\uFF0C\u8BA9\u8001\u5C06\u5E2E\u65B0\u4EBA\u628A\u5173\u952E\u4ED7\u9876\u8FC7\u6765" },
            { code: "push_youth", text: "\u76F4\u8A00\u7403\u961F\u8981\u5F80\u524D\u770B\uFF0C\u63A5\u4E0B\u6765\u4F1A\u7ED9\u5E74\u8F7B\u4EBA\u66F4\u591A\u5B9E\u6218\u68C0\u9A8C\u673A\u4F1A" }
          ]
        });
      }
      if (chosen.type === "selfish_clash") {
        let { a, b } = d, x = pName(s2, a), y = pName(s2, b);
        return emitEvent(L, s2, {
          day,
          kind: "agenda",
          arc: "selfish_clash:s1",
          title: "\u4ED6\u773C\u91CC\u53EA\u6709\u7403\u95E8",
          a,
          b,
          role: "\u6218\u672F\u6469\u64E6",
          actors: [a, b, staff.coach],
          lines: [
            `\u672C\u8D5B\u5B63${x}\u8E22\u4E86 ${L.stats[a].played} \u573A\uFF0C\u52A9\u653B\u6570\u8FD8\u662F 0\u3002\u8BAD\u7EC3\u521A\u7ED3\u675F\uFF0C${y}\u7EC8\u4E8E\u618B\u4E0D\u4F4F\u4E86\u3002`,
            `${y}\uFF1A\u201C\u6211\u62C9\u7A7A\u5F53\u8DD1\u4E86\u4E09\u5341\u7C73\uFF0C\u4ED6\u5934\u90FD\u4E0D\u62AC\u76F4\u63A5\u95F7\u4E00\u811A\u8FDC\u5C04\uFF01\u6559\u7EC3\uFF0C\u8FD9\u7403\u8FD8\u600E\u4E48\u914D\u5408\uFF1F\u201D`,
            `${x}\u64E6\u7740\u6C57\u6BEB\u4E0D\u9000\u8BA9\uFF1A\u201C\u6211\u811A\u4E0B\u6709\u89D2\u5EA6\u5F53\u7136\u81EA\u5DF1\u6253\uFF01\u4F20\u8FC7\u53BB\u4E07\u4E00\u505C\u5927\u4E86\u7B97\u8C01\u7684\uFF1F\u201D`
          ],
          choices: [
            { code: "force_pass", text: `\u5F53\u573A\u6572\u6253${x}\uFF1A\u201C\u4E0B\u573A\u773C\u91CC\u5FC5\u987B\u6709\u961F\u53CB\uFF0C\u53EA\u987E\u81EA\u5DF1\u5237\u5C04\u95E8\u5C31\u53BB\u5750\u677F\u51F3\u201D` },
            { code: "back_instinct", text: `\u66FF${x}\u8BF4\u8BDD\uFF1A\u201C\u524D\u573A\u9700\u8981\u6562\u62C5\u8D23\u8D77\u811A\u7684\u4EBA\uFF0C${y}\u7EE7\u7EED\u8DD1\u7A7A\u5F53\u673A\u4F1A\u81EA\u7136\u6765\u201D` },
            { code: "drill_combo", text: "\u4E0D\u5224\u8C01\u5BF9\u8C01\u9519\uFF1A\u660E\u5929\u8BAD\u7EC3\u628A\u4E24\u4EBA\u7ED1\u5728\u4E00\u7EC4\u7EC3\u4E8C\u8FC7\u4E00\uFF0C\u7EC3\u987A\u4E3A\u6B62" }
          ]
        });
      }
      if (chosen.type === "captain_split") {
        let { a, b } = d, x = pName(s2, a), y = pName(s2, b);
        return emitEvent(L, s2, {
          day,
          kind: "agenda",
          arc: "captain_split:s1",
          title: "\u66F4\u8863\u5BA4\u5206\u6210\u4E24\u6D3E",
          a,
          b,
          role: "\u66F4\u8863\u5BA4\u5B9A\u8C03",
          actors: [a, b, staff.coach],
          lines: [
            "\u7403\u961F\u8FD1\u51E0\u8F6E\u6218\u7EE9\u5403\u7D27\uFF0C\u66F4\u8863\u5BA4\u660E\u663E\u8D77\u4E86\u5206\u6B67\u3002",
            `${x}\u5E26\u5934\u4E3B\u5F20\u52A0\u7EC3\u903C\u62A2\uFF1A\u201C\u8E22\u6210\u8FD9\u6837\u8FD8\u51C6\u70B9\u4E0B\u73ED\uFF0C\u4E0B\u573A\u600E\u4E48\u89C1\u7403\u8FF7\uFF1F\u201D`,
            `${y}\u7ACB\u523B\u53CD\u9A73\uFF1A\u201C\u5927\u4F19\u513F\u817F\u90FD\u704C\u94C5\u4E86\uFF0C\u518D\u786C\u7EC3\u53EA\u4F1A\u8D8A\u8E22\u8D8A\u50F5\uFF0C\u4E0D\u5982\u653E\u534A\u5929\u5047\u677E\u677E\u5F26\uFF01\u201D`
          ],
          choices: [
            { code: "hard_camp", text: `\u652F\u6301${x}\uFF1A\u7ACB\u523B\u52A0\u7EC3\u4E00\u7EC4\u9AD8\u5F3A\u5EA6\u903C\u62A2\uFF0C\u628A\u7CBE\u6C14\u795E\u62C9\u8D77\u6765` },
            { code: "relax_reset", text: `\u652F\u6301${y}\uFF1A\u4E0B\u5348\u6539\u653E\u534A\u5929\u5047\uFF0C\u5168\u961F\u6E05\u7A7A\u8111\u5B50\u8F7B\u88C5\u4E0A\u9635` },
            { code: "players_meeting", text: `\u8BA9${x}\u548C${y}\u7275\u5934\u5F00\u4E8C\u5341\u5206\u949F\u7403\u5458\u95ED\u95E8\u4F1A\uFF0C\u81EA\u5DF1\u628A\u961F\u5185\u58F0\u97F3\u7EDF\u4E00` }
          ]
        });
      }
      if (chosen.type === "pos_switch") {
        let { a, b } = d, x = pName(s2, a), curPos = s2.world.people[a]?.primaryPos || POS_NAME[group2(s2.world.people[a])];
        return emitEvent(L, s2, {
          day,
          kind: "agenda",
          arc: "pos_switch:s1",
          title: "\u6211\u60F3\u6362\u4E2A\u4F4D\u7F6E\u8E22",
          a,
          b,
          role: "\u4F4D\u7F6E\u8BD5\u9A8C",
          actors: [a, b, staff.coach],
          lines: [
            `\u6253${curPos}\u7684${x}\u8BAD\u7EC3\u5B8C\u9B3C\u9B3C\u795F\u795F\u7559\u4E86\u4E0B\u6765\uFF1A\u201C\u6559\u7EC3\uFF0C\u6211\u618B\u4E86\u597D\u51E0\u573A\uFF0C\u5176\u5B9E\u6211\u89C9\u5F97\u81EA\u5DF1\u524D\u63D2\u548C\u89C6\u91CE\u6BD4\u7EAF\u5B88\u4F4D\u7F6E\u5F3A\u591A\u4E86\u3002\u201D`,
            `${x}\uFF1A\u201C\u4E0B\u573A\u80FD\u4E0D\u80FD\u653E\u6211\u591A\u5F80\u524D\u63D0\u4E00\u683C\u8BD5\u8BD5\uFF1F\u5B9E\u5728\u4E0D\u884C\u6211\u518D\u4E56\u4E56\u56DE\u6765\u3002\u201D`
          ],
          choices: [
            { code: "try_it", text: "\u51C6\u4E86\uFF01\u8BAD\u7EC3\u5148\u6F14\u7EC3\u4ED6\u524D\u63D2\u5957\u8DEF\uFF0C\u4E0B\u573A\u4E34\u573A\u770B\u5C40\u52BF\u7ED9\u4ED6\u81EA\u7531\u5EA6" },
            { code: "stay_put", text: "\u6309\u4F4F\u4ED6\u7684\u8111\u6D1E\uFF1A\u201C\u7403\u961F\u73B0\u5728\u6700\u9700\u8981\u4F60\u628A\u672C\u804C\u9489\u6B7B\uFF0C\u522B\u4E71\u8DD1\u4F4D\u201D" }
          ]
        });
      }
      if (chosen.type === "press_leak") {
        let { a, b } = d, x = pName(s2, a), y = pName(s2, b);
        return emitEvent(L, s2, {
          day,
          kind: "agenda",
          arc: "press_leak:s1",
          title: "\u9996\u53D1\u540D\u5355\u600E\u4E48\u4E0A\u4E86\u62A5\u7EB8",
          a,
          b,
          role: "\u5A92\u4F53\u98CE\u6CE2",
          actors: [a, b, staff.assistant, staff.coach],
          lines: [
            "\u8D5B\u524D\u4E24\u5929\uFF0C\u672C\u5730\u4F53\u80B2\u5C0F\u62A5\u5C45\u7136\u7CBE\u51C6\u767B\u51FA\u4E86\u54B1\u4EEC\u6628\u5929\u95ED\u95E8\u5408\u7EC3\u7684\u5B9A\u4F4D\u7403\u5957\u8DEF\u3002",
            `${x}\u76B1\u7709\uFF1A\u201C\u8BAD\u7EC3\u573A\u5C31\u54B1\u4EEC\u81EA\u5DF1\u4EBA\uFF0C\u8C01\u5634\u8FD9\u4E48\u677E\uFF1F\u201D\u3000${y}\u8038\u8038\u80A9\uFF1A\u201C\u522B\u770B\u6211\uFF0C\u6211\u8FDE\u6211\u5988\u90FD\u6CA1\u544A\u8BC9\u3002\u201D`,
            `\u52A9\u6559${astName}\u95EE\u4F60\u8981\u4E0D\u8981\u7ACB\u523B\u8FFD\u67E5\u5230\u5E95\u3002`
          ],
          choices: [
            { code: "lock_down", text: "\u7ACB\u523B\u4E25\u67E5\uFF1A\u8D5B\u524D\u4E24\u5929\u8BAD\u7EC3\u573A\u6536\u624B\u673A\u3001\u52A0\u5F3A\u95ED\u95E8\u7BA1\u7406" },
            { code: "smoke_screen", text: "\u5C06\u8BA1\u5C31\u8BA1\uFF1A\u660E\u5929\u6545\u610F\u7EC3\u4E00\u5957\u5047\u9635\u578B\u653E\u51FA\u53BB\u6643\u70B9\u5BF9\u624B" },
            { code: "cool_down", text: "\u6309\u4E0B\u4E0D\u8868\uFF1A\u522B\u5728\u961F\u91CC\u641E\u4E92\u76F8\u731C\u7591\uFF0C\u4E13\u6CE8\u628A\u7403\u8E22\u8D62" }
          ]
        });
      }
      if (chosen.type === "cup_priority") {
        let { a, b, cupFixtureId } = d, x = pName(s2, a);
        return emitEvent(L, s2, {
          day,
          kind: "agenda",
          arc: "cup_priority:s1",
          title: "\u676F\u8D5B\u62FC\u4E0D\u62FC\u4E3B\u529B",
          a,
          b,
          role: "\u53CC\u7EBF\u6289\u62E9",
          payload: { cupFixtureId },
          actors: [a, b, staff.coach],
          lines: [
            `\u676F\u8D5B\u6DD8\u6C70\u8D5B\u5C31\u5728\u773C\u524D\u3002${x}\u4EE3\u8868\u51E0\u4E2A\u4E3B\u529B\u6765\u627E\u4F60\uFF1A\u201C\u6559\u7EC3\uFF0C\u8054\u8D5B\u6F2B\u957F\uFF0C\u676F\u8D5B\u4E00\u5171\u5C31\u51E0\u573A\u5C31\u80FD\u6478\u5230\u51A0\u519B\u5956\u676F\uFF0C\u54B1\u4EEC\u522B\u8F6E\u6362\u4E86\uFF0C\u5168\u4E3B\u529B\u5E72\u5427\uFF01\u201D`,
            `\u8463\u4E8B\u957F${boardName}\u5374\u53D1\u6765\u5907\u5FD8\uFF1A\u201C\u522B\u5FD8\u4E86\u8463\u4E8B\u4F1A\u8003\u6838\u7684\u662F\u8054\u8D5B\u524D ${s2.world.clubs[c].target} \u540D\uFF0C\u676F\u8D5B\u62FC\u4F24\u4E86\u4E3B\u529B\u8054\u8D5B\u600E\u4E48\u529E\uFF1F\u201D`
          ],
          choices: [
            { code: "go_cup", text: "\u7AD9\u5728\u7403\u5458\u8FD9\u8FB9\uFF1A\u676F\u8D5B\u4E0A \u22658 \u540D\u5E38\u7528\u4E3B\u529B\u51B2\u5230\u5E95" },
            { code: "keep_league", text: "\u7A33\u4F4F\u5927\u76D8\uFF1A\u676F\u8D5B\u81F3\u5C11\u8F6E\u6362 3 \u540D\u4E3B\u529B\u4FDD\u8054\u8D5B\u4F53\u80FD" }
          ]
        });
      }
      if (chosen.type === "youth_challenge") {
        let { a, b, yId } = d, x = pName(s2, a), yName = pName(s2, yId);
        return emitEvent(L, s2, {
          day,
          kind: "agenda",
          arc: "youth_challenge:s1",
          title: "\u88AB\u9752\u5E74\u961F\u5C0F\u5B69\u8FC7\u9EBB\u4E86",
          a,
          b,
          role: "\u9752\u8BAD\u5BF9\u6297",
          payload: { youthName: yName, yId },
          actors: [a, b, staff.coach],
          lines: [
            `\u4ECA\u5929\u62C9\u672C\u961F\u9752\u5E74\u961F\u7684 5 \u540D\u5C0F\u5C06\u51D1\u5206\u7EC4\u5BF9\u6297\uFF0C18 \u5C81\u7684${yName}\u5C45\u7136\u8FDE\u7740\u4E24\u6B21\u7A7F\u88C6\u8FC7\u6389\u4E00\u7EBF\u961F\u4E3B\u529B${x}\uFF0C\u8FD8\u515C\u8FDB\u4E00\u811A\u4E16\u754C\u6CE2\uFF01`,
            `\u573A\u8FB9\u4E00\u7247\u8D77\u54C4\u58F0\uFF0C${x}\u8138\u4E0A\u6302\u4E0D\u4F4F\uFF0C\u4E0B\u573A\u65F6\u51B7\u7740\u8138\u76F4\u5954\u66F4\u8863\u5BA4\u3002\u52A9\u6559${astName}\u95EE\u4F60\u600E\u4E48\u62FF\u634F\u8FD9\u6C14\u6C1B\u3002`
          ],
          choices: [
            { code: "praise_kid", text: `\u5F53\u4F17\u5938\u5956\u9752\u5E74\u961F${yName}\uFF08\u81EA\u52A8\u52A0\u5165\u2605\u9009\u79C0\u5173\u6CE8\uFF09\uFF0C\u6572\u6253\u4E00\u7EBF\u961F` },
            { code: "protect_vet", text: `\u7B11\u7740\u6253\u5706\u573A\u7ED9${x}\u7559\u9762\u5B50\uFF1A\u201C\u961F\u5185\u70ED\u8EAB\u4E0D\u8BA1\u5206\uFF0C\u771F\u672C\u4E8B\u7559\u5230\u5468\u672B\u6B63\u5F0F\u8054\u8D5B\u770B\u201D` }
          ]
        });
      }
      if (chosen.type === "bonus_dispute") {
        let { a, b } = d, x = pName(s2, a), y = pName(s2, b);
        return emitEvent(L, s2, {
          day,
          kind: "agenda",
          arc: "bonus_dispute:s1",
          title: "\u96F6\u5C01\u7684\u529F\u52B3\u5F52\u8C01",
          a,
          b,
          role: "\u66F4\u8863\u5BA4\u516C\u5E73",
          actors: [a, b, staff.coach],
          lines: [
            `\u6700\u8FD1\u8D62\u7403\u6D77\u62A5\u548C\u8D5B\u540E\u96C6\u9526\u91CC\uFF0C\u5341\u5F20\u6709\u4E5D\u5F20\u90FD\u662F\u524D\u950B${y}\u5E86\u795D\u7684\u955C\u5934\u3002\u540E\u536B${x}\u618B\u7740\u5634\u627E\u4E0A\u95E8\u3002`,
            `${x}\uFF1A\u201C\u6211\u4EEC\u5728\u540E\u9762\u5835\u62A2\u773C\u62FC\u5230\u62BD\u7B4B\uFF0C\u7ED3\u679C\u6BCF\u6B21\u590D\u76D8\u548C\u961F\u62A5\u90FD\u53EA\u5439\u8FDB\u7403\u7684\u3002\u4E0B\u56DE\u662F\u4E0D\u662F\u975E\u5F97\u6211\u4EEC\u540E\u536B\u5012\u94A9\u7834\u95E8\u624D\u80FD\u4E0A\u955C\uFF1F\u201D`
          ],
          choices: [
            { code: "feature_def", text: "\u62CD\u677F\u8BBE\u7ACB\u4E0B\u573A\u96F6\u5C01\u5C0F\u5956\uFF0810 \u4E07\uFF09\uFF0C\u590D\u76D8\u5934\u7248\u5148\u653E\u9632\u5B88\u96C6\u9526" },
            { code: "mutual_pick", text: `\u8BA9\u524D\u950B${y}\u548C\u540E\u536B${x}\u4EE5\u540E\u8D5B\u540E\u4E92\u76F8\u7ED9\u5BF9\u65B9\u9009\u201C\u5168\u573A\u6700\u786C\u4E00\u7403\u201D` }
          ]
        });
      }
    }
  }
  let jh = tryOpenJianghuEvent(L, s2, day, staff);
  if (jh) return jh;
  let lcEv = tryOpenLifecycleEvent(L, s2, day, staff);
  if (lcEv) return lcEv;
  let special = trySpecialLifeEvent(L, s2, day, staff, R, {
    ids,
    pName,
    playerTraits,
    rel5: rel54,
    shiftRel,
    addLedger,
    recordEvent: (life, state, spec) => emitEvent(life, state, { ...spec, role: "\u573A\u5916\u8DA3\u95FB" }),
    chooseFn: null
  });
  return special || null;
}
function tryOpenLifecycleEvent(L, s2, day, staff, force = !1) {
  let RL = rng(s2.world.seed, "lifecycle", s2.season, day);
  if (!force && ((L.lifecycleCountYear || 0) >= 2 || day < 18 || day > 104 || day - (L.lastLifecycleDay ?? -30) < 16 || RL() > 0.42))
    return null;
  let c = s2.club, ids = (s2.world.clubs[c]?.shirts || []).filter((id2) => s2.world.people[id2]?.job === "player"), docName = pName(s2, staff.doctor), nextGame = s2.weeks.find((w) => matchDay(w) >= day && matchDay(w) <= day + 4 && w.games.some((g) => g.away !== null && !g.result && [g.home, g.away].includes(c)))?.games.find((g) => g.away !== null && !g.result && [g.home, g.away].includes(c));
  if (!L.usedTopicsYear["lc:decline"]) {
    let agedCands = ids.filter((id2) => {
      let p = s2.world.people[id2], lc = computeLifecycle(p);
      return !p.lc?.aEv && !retiring(s2, p) && years(s2, p) >= lc.declineStart + 2;
    }).sort((u, v) => years(s2, s2.world.people[v]) - years(s2, s2.world.people[u])), earlyCands = ids.filter((id2) => {
      let p = s2.world.people[id2], lc = computeLifecycle(p), age3 = years(s2, p);
      return !p.lc?.dEv && !retiring(s2, p) && age3 >= lc.declineStart && age3 <= lc.declineStart + 1;
    }).sort((u, v) => rating(s2.world.people[v]) - rating(s2.world.people[u]));
    if (agedCands.length && (!earlyCands.length || RL() < 0.52)) {
      let a = agedCands[0], p = s2.world.people[a], x = pName(s2, a), lc = computeLifecycle(p), docLvl = s2.world.clubs[c].staff?.[3]?.level || 3, odds = Math.round(agedResistChance(years(s2, p), lc.declineStart, docLvl) * 100), kidId = ids.filter((id2) => id2 !== a).sort((u, v) => years(s2, s2.world.people[u]) - years(s2, s2.world.people[v]))[0] || "", kidName = kidId ? pName(s2, kidId) : "\u961F\u91CC\u65B0\u79C0";
      return L.usedTopicsYear["lc:decline"] = !0, L.lifecycleCountYear = (L.lifecycleCountYear || 0) + 1, L.lastLifecycleDay = day, emitEvent(L, s2, {
        day,
        kind: "lifecycle",
        k: "\u751F\u6DAF",
        arc: "lifecycle:aged_twilight",
        title: `${x}\u7684\u66AE\u5E74\u6289\u62E9`,
        a,
        b: staff.doctor,
        role: "\u751F\u6DAF\u8F6C\u6298",
        payload: { kidId, fixtureId: nextGame?.id || null },
        actors: [a, staff.doctor, ...kidId ? [kidId] : []],
        lines: [
          `\u961F\u533B${docName}\u5173\u4E0A\u95E8\u9012\u6765\u4E00\u4EFD\u4F53\u6D4B\u7B80\u62A5\uFF1A\u8001\u5C06${x}\u6700\u8FD1\u7684\u6062\u590D\u66F2\u7EBF\u660E\u663E\u62C9\u957F\uFF0C\u62FC\u6EE1\u9AD8\u5F3A\u5EA6\u8D5B\u7A0B\u8D8A\u6765\u8D8A\u5403\u529B\u3002`,
          `${x}\uFF1A\u201C\u6559\u7EC3\uFF0C\u6211\u81EA\u5DF1\u8EAB\u4F53\u6709\u6570\u3002\u60A8\u8BF4\uFF0C\u63A5\u4E0B\u6765\u8FD9\u6BB5\u8DEF\u6211\u8BE5\u600E\u4E48\u8E22\uFF1F\u201D`
        ],
        choices: [
          { code: "fight_time", text: `\u652F\u6301\u4ED6\u54AC\u7259\u518D\u62FC\u4E00\u5B63\u5CF0\u503C\uFF08\u7EA6 ${odds}% \u594F\u6548\uFF0C\u5931\u624B\u5219\u4E0B\u5B63\u8D1F\u62C5\u52A0\u91CD\uFF09` },
          { code: "mentor_youth", text: `\u8BF7\u4ED6\u8F6C\u578B\u4F20\u5E2E\u5E26\u63D0\u643A${kidName}\uFF08${kidName} \u6210\u957F +35%\uFF0C\u53E3\u7891\xB7\u5BBD\u539A +1\uFF09` },
          { code: "gentle_twilight", text: "\u5B89\u6392\u4ECE\u5BB9\u8F6E\u6362\u8282\u594F\uFF08\u7CBE\u795E +1\uFF0C\u7EED\u822A\u589E\u5F3A\uFF09" }
        ]
      });
    }
    if (earlyCands.length) {
      let a = earlyCands[0], x = pName(s2, a);
      return L.usedTopicsYear["lc:decline"] = !0, L.lifecycleCountYear = (L.lifecycleCountYear || 0) + 1, L.lastLifecycleDay = day, emitEvent(L, s2, {
        day,
        kind: "lifecycle",
        k: "\u751F\u6DAF",
        arc: "lifecycle:early_decline",
        title: `${x}\u7684\u4F53\u80FD\u62D0\u70B9\u9884\u8B66`,
        a,
        b: staff.doctor,
        role: "\u751F\u6DAF\u8F6C\u6298",
        payload: { fixtureId: nextGame?.id || null },
        actors: [a, staff.doctor],
        lines: [
          `\u8FDE\u7EED\u51E0\u8F6E\u4E0B\u6765\uFF0C\u961F\u533B${docName}\u53D1\u73B0${x}\u7684\u51B2\u523A\u4E0E\u8D5B\u540E\u6062\u590D\u6307\u6807\u5F00\u59CB\u8F7B\u5FAE\u56DE\u843D\u2014\u2014\u8FD9\u5F80\u5F80\u662F\u8001\u5C06\u8FC8\u5411\u65B0\u9636\u6BB5\u7684\u4FE1\u53F7\u3002`,
          `${x}\uFF1A\u201C\u6559\u7EC3\uFF0C\u6211\u611F\u89C9\u6700\u540E\u4E8C\u5341\u5206\u949F\u817F\u6BD4\u524D\u5E74\u6C89\u4E00\u70B9\uFF0C\u4F46\u7ECF\u9A8C\u8FD8\u5728\u3002\u60A8\u6253\u7B97\u600E\u4E48\u8C03\u6574\u6211\uFF1F\u201D`
        ],
        choices: [
          { code: "medical_shield", text: `\u91C7\u7EB3${docName}\u5EFA\u8BAE\u79D1\u5B66\u8F6E\u4F11\u51CF\u8D1F\uFF08\u672C\u573A\u8F6E\u4F11\uFF0C\u4E0B\u5B63\u4E0B\u6ED1\u53D7\u4FDD\u62A4\uFF09` },
          { code: "retool_brain", text: "\u8D81\u65E9\u8F6C\u578B\u9760\u8111\u5B50\u8E22\u7403\uFF08\u8DD1\u52A8 \u22121\uFF0C\u6280\u672F/\u7CBE\u795E +1\uFF0C\u5EF6\u7F13\u4E0B\u5761\uFF09" },
          { code: "push_full", text: "\u9876\u7740\u786C\u4E0A\u4FDD\u4E3B\u529B\u4F4D\u7F6E\uFF08\u5168\u961F\u6597\u5FD7 +3%\uFF0C\u4E0B\u5B63\u4E0B\u6ED1\u98CE\u9669\u4E0A\u5347\uFF09" }
        ]
      });
    }
  }
  if (!L.usedTopicsYear["lc:growth"] && (force || day >= 24 || ids.some((id2) => (L.stats?.[id2]?.played || 0) >= 1))) {
    let gCands = ids.filter((id2) => {
      let p = s2.world.people[id2];
      return !p.lc?.gEv && !retiring(s2, p) && years(s2, p) <= computeLifecycle(p).growthEnd;
    }).sort((u, v) => {
      let fu = s2.focusTraining?.[u] ? 1 : 0, fv = s2.focusTraining?.[v] ? 1 : 0;
      return fu !== fv ? fv - fu : playerXp(s2.world.people[v]) - playerXp(s2.world.people[u]) || years(s2, s2.world.people[u]) - years(s2, s2.world.people[v]);
    });
    if (gCands.length) {
      let a = gCands[0], x = pName(s2, a);
      return L.usedTopicsYear["lc:growth"] = !0, L.lifecycleCountYear = (L.lifecycleCountYear || 0) + 1, L.lastLifecycleDay = day, emitEvent(L, s2, {
        day,
        kind: "lifecycle",
        k: "\u751F\u6DAF",
        arc: "lifecycle:growth",
        title: `${x}\u8FCE\u6765\u6210\u957F\u51B2\u523A\u7A97`,
        a,
        b: staff.doctor,
        role: "\u751F\u6DAF\u8F6C\u6298",
        payload: {},
        actors: [a, staff.doctor],
        lines: [
          `\u6700\u8FD1\u51E0\u5802\u5BF9\u6297\u8BFE\u4E0B\u6765\uFF0C${x}\u7684\u8DD1\u52A8\u8282\u594F\u548C\u811A\u4E0B\u81EA\u4FE1\u8089\u773C\u53EF\u89C1\u5730\u8E7F\u4E86\u4E00\u622A\u2014\u2014\u6559\u7EC3\u7EC4\u89C9\u5F97\u4ED6\u6B63\u5904\u5728\u96BE\u5F97\u7684\u6210\u957F\u7A97\u53E3\u671F\u3002`,
          `${x}\uFF1A\u201C\u6559\u7EC3\uFF0C\u6700\u8FD1\u8E22\u7740\u7279\u522B\u901A\u900F\uFF0C\u611F\u89C9\u6D51\u8EAB\u4F7F\u4E0D\u5B8C\u7684\u52B2\u3002\u60A8\u770B\u6211\u662F\u8D81\u70ED\u52A0\u7EC3\u51B2\u4E00\u628A\uFF0C\u8FD8\u662F\u7A33\u624E\u7A33\u6253\uFF1F\u201D`
        ],
        choices: [
          { code: "push_growth", text: "\u8D81\u52BF\u52A0\u7EC3\u51B2\u523A\uFF08\u6210\u957F +35%\uFF0C\u4F53\u80FD \u22126%\uFF0C\u6709\u673A\u4F1A\u5EF6\u957F\u4E0A\u5347\u671F\uFF09" },
          { code: "steady_base", text: "\u7A33\u6253\u57FA\u7840\u522B\u50AC\u719F\uFF08\u6210\u957F +18%\uFF0C\u5173\u7CFB +1\uFF09" },
          { code: "polish_iq", text: "\u4FA7\u91CD\u7403\u5546\u4E0E\u6218\u672F\u7406\u89E3\uFF08\u6280\u672F/\u7CBE\u795E\u63D0\u5347\uFF0C\u53E3\u7891\xB7\u5B88\u4FE1 +1\uFF09" }
        ]
      });
    }
  }
  return null;
}
function tryShortMoment(L, s2, day, staff) {
  if (L.seasonShorts >= 10 || day - L.lastShortDay < 8 || day < 4 || day > 114) return null;
  let c = s2.club, ids = s2.world.clubs[c].shirts, R = rng(s2.world.seed, "short", s2.season, day);
  if (R() > 0.48) return null;
  let lastM = L.recentMatches.at(-1) || { oppName: "\u5BF9\u624B", gf: 1, ga: 1, lost: !1, lineup: [] }, candidates = SHORT_BANK.filter((item) => item.cond(L) && !L.usedJokes.slice(-50).includes(item.id));
  if (candidates.length || (candidates = SHORT_BANK.filter((item) => item.cond(L) && !L.usedJokes.slice(-16).includes(item.id))), candidates.length || (candidates = SHORT_BANK.filter((item) => item.cond(L))), !candidates.length) return null;
  let chosen = pick(candidates, R);
  L.usedJokes.push(chosen.id), L.usedJokes.length > 64 && L.usedJokes.shift();
  let gks = ids.filter((id2) => group2(s2.world.people[id2]) === 0), outfield = ids.filter((id2) => group2(s2.world.people[id2]) !== 0), a, b;
  chosen.needGkA && gks.length ? (a = gks[0], b = pick(outfield, R) || ids.find((id2) => id2 !== a)) : chosen.needGkB && gks.length ? (b = gks[0], a = pick(outfield, R) || ids.find((id2) => id2 !== b)) : (a = pick(outfield.length ? outfield : ids, R), b = pick(ids.filter((id2) => id2 !== a), R));
  let built = chosen.build(pName(s2, a), pName(s2, b), lastM, s2, staff, pName);
  return emitEvent(L, s2, {
    day,
    kind: "short",
    arc: "short:" + chosen.id,
    title: built.title,
    a,
    b,
    role: "\u66F4\u8863\u5BA4\u65E5\u5E38",
    actors: [a, b],
    lines: built.lines,
    choices: []
  });
}
function stepAgendaDay(L, s2, day) {
  let staff = ensureStaffEntities(s2, L);
  if (L.pendingFocus?.length && day >= L.pendingFocus[0].fireDay) {
    let item = L.pendingFocus.shift();
    if (item && s2.world.clubs[s2.club]?.shirts.includes(item.uid) && s2.focusTraining?.[item.uid]) {
      let ev = emitFocusEvent(L, s2, day, item.uid, item.kind, item.ctx, staff);
      if (ev) return ev;
    }
  }
  let follow = tryAgendaFollowUp(L, s2, day, staff);
  if (follow) return follow;
  if (day - L.lastEventDay >= 4) {
    let dec = tryOpenDecisionEvent(L, s2, day, staff);
    if (dec) return dec;
    let sh = tryShortMoment(L, s2, day, staff);
    if (sh) return sh;
  }
  return null;
}
function answerAgendaEvent(L, s2, id2, j) {
  if (!L || L.note || L.queue[0]?.id !== id2 || !Number.isInteger(j) || j < 0 || j >= L.queue[0].choices.length)
    throw Error("\u8BE5\u51B3\u5B9A\u5DF2\u66F4\u65B0");
  let e = L.queue.shift();
  return e.answerIndex = j, e.answer = e.choices[j], e.result = applyChoice(L, s2, e, j), delete e.payload, L.serial++, L.history.push(e), L.note = e.id, e;
}
function dismissAgendaStage(L, s2, id2) {
  let e = L?.stage;
  if (!e || e.id !== id2) throw Error("\u6545\u4E8B\u8FDB\u5EA6\u5DF2\u66F4\u65B0");
  return e.answer = "\u77E5\u9053\u4E86", e.result = applyChoice(L, s2, e, 0), delete e.payload, L.serial++, L.history.push(e), L.stage = null, e;
}

// src/game/competition/life-game.js
var next = (s2) => s2.weeks.find((w) => !w.games.length || w.games.some((f) => f.away !== null && !f.result)), mine2 = (s2, w) => w?.games.find((f) => !f.result && f.away !== null && [f.home, f.away].includes(s2.club));
function blocked(s2) {
  return !!(s2.life?.stage || s2.life?.queue?.length || s2.life?.note);
}
function ready(s2) {
  let L = s2.life;
  return (!L || L.v !== 2) && (L = s2.life = createAgendaLife()), ensureStaffEntities(s2, L), L.year !== s2.season && startSeasonLife(L, s2), L;
}
function ensureLife(s2) {
  return ready(s2);
}
function advanceLife(s2, w) {
  if (blocked(s2)) return !1;
  let L = ready(s2), ids = s2.world.clubs[s2.club].shirts;
  for (let ag of L.agendas || [])
    if (!ag.done && !ids.includes(ag.a)) {
      let ev = L.history[ag.stage1EventId - 1];
      ev && !ev.follow && (ev.follow = "\u7403\u5458\u5DF2\u79BB\u961F\uFF0C\u7EA6\u5B9A\u7EC8\u6B62\u3002"), ag.done = !0;
    }
  for (; L.today < matchDay(w); )
    if (L.today++, stepAgendaDay(L, s2, L.today), L.queue.length || L.stage)
      return s2.day = L.today, !1;
  return !0;
}
function response(s2, id2, j) {
  let L = ready(s2);
  answerAgendaEvent(L, s2, id2, j);
}
function resolveChapter(s2, id2, j) {
  let L = ready(s2);
  dismissAgendaStage(L, s2, id2, j);
}
function checkEligible(s2, w, f) {
  if (![f.home, f.away].includes(s2.club)) return;
  let L = ready(s2);
  onBeforeMatch(L, s2, w, f);
}
function finishFixture(s2, w, f) {
  if (![f.home, f.away].includes(s2.club)) return;
  let L = ready(s2);
  onAfterMatch(L, s2, w, f, null);
}
function onPlayerSigned(s2, uid) {
  let L = s2.life;
  return !L || L.v !== 2 || !uid ? !1 : onClubSignedPlayer(L, s2, uid);
}
function onPlayerDeparted(s2, uid) {
  let L = s2.life;
  return !L || L.v !== 2 || !uid ? !1 : onClubDepartedPlayer(L, s2, uid);
}
function chapters(s2, w, rows) {
  let L = s2.life;
  if (!L || L.v !== 2 || s2.trialLife) return;
  let c = s2.club, f = w.games.find((g) => g.away !== null && g.result && [g.home, g.away].includes(c));
  if (!f || !L.recentMatches?.length) return;
  let last = L.recentMatches.at(-1);
  last && last.id === f.id && rows && (last.rank = rows.findIndex((v) => v.club === c) + 1);
}
function endLifeYear(s2) {
  let L = s2.life;
  !L || L.v !== 2 || endSeasonLife(L, s2);
}
function plans(s2) {
  let L = s2.life;
  if (!L || L.v !== 2) return [];
  let w = next(s2), f = mine2(s2, w), t = s2.world.clubs[s2.club], activeStarters = (w && s2.matchday?.key === w.kind + "-" + w.round ? s2.matchday.starters : s2.plan.starters) || [], can = !!(f && s2.prepared === w.kind + "-" + w.round), nameOf2 = (id2) => L.people[id2]?.name || s2.world.people[id2]?.name || id2, out = [];
  for (let ag of L.agendas || []) {
    if (ag.done || ag.stage !== 1 || ag.settledDay != null) continue;
    let inClub = t.shirts.includes(ag.a), n = inClub ? shirtOf2(s2, s2.club, ag.a) : 0, held = !!(f && inClub && banById(s2, w.kind, ag.a)), starter = activeStarters.includes(ag.a), left = ag.awaitingMatches;
    if (ag.type === "seat_fight" && ag.policy === "promise") {
      let message2 = inClub ? f ? held ? "\u672C\u573A\u4E0D\u53EF\u51FA\u573A\uFF0C\u671F\u9650\u987A\u5EF6" : starter ? "\u5DF2\u6392\u5165\u9996\u53D1\uFF0C\u8D5B\u540E\u6838\u5BF9" : "\u5C1A\u672A\u9996\u53D1\uFF0C\u66FF\u8865\u5B9E\u9645\u767B\u573A\u4E5F\u7B97" : "\u7B49\u5F85\u4E0B\u4E00\u573A\u672C\u961F\u6BD4\u8D5B" : "\u5DF2\u79BB\u961F", final2 = left === 1 && !held && !starter && can;
      out.push({ id: ag.stage1EventId, tag: final2 ? "\u6700\u540E\u673A\u4F1A \xB7 \u51FA\u573A\u627F\u8BFA" : `\u51FA\u573A\u627F\u8BFA \xB7 \u5269 ${left} \u573A`, a: ag.a, n, name: nameOf2(ag.a), final: final2, out: !1, message: message2, starter, held, left });
    } else if (ag.type === "cup_priority") {
      let msg = ag.policy === "go_cup" ? "\u4E0B\u573A\u676F\u8D5B\u9700\u6392\u51FA \u22658 \u540D\u5E38\u7528\u4E3B\u529B" : "\u4E0B\u573A\u676F\u8D5B\u9700\u81F3\u5C11\u8F6E\u6362 3 \u540D\u5E38\u7528\u4E3B\u529B";
      out.push({ id: ag.stage1EventId, tag: "\u676F\u8D5B\u627F\u8BFA", a: ag.a, n, name: nameOf2(ag.a), final: !!(w?.kind === "cup" && can), out: !1, message: msg, starter, held, left });
    } else if (ag.type === "pos_switch" && ag.policy === "try_it")
      out.push({ id: ag.stage1EventId, tag: "\u7AD9\u4F4D\u627F\u8BFA", a: ag.a, n, name: nameOf2(ag.a), final: can, out: !1, message: `\u4E0B\u573A\u9700\u6392\u8FDB${ag.targetLabel || "\u524D\u573A"}`, starter, held, left });
    else if (ag.type === "veteran_crossroad") {
      let kidName = nameOf2(ag.b), msg = ag.policy === "back_vet" ? `\u8FD1 2 \u573A\u9700\u4FDD\u8001\u5C06${nameOf2(ag.a)}\u51FA\u573A\u4E14\u4E0D\u5C11\u4E8E${kidName}` : ag.policy === "push_youth" ? `\u8FD1 2 \u573A\u9700\u7ED9\u65B0\u4EBA${kidName}\u51FA\u573A\u673A\u4F1A` : `\u8FD1 2 \u573A\u9700\u8BA9${nameOf2(ag.a)}\u548C${kidName}\u5404\u6709\u51FA\u573A`;
      out.push({ id: ag.stage1EventId, tag: `\u8F6E\u6362\u627F\u8BFA \xB7 \u5269 ${left} \u573A`, a: ag.a, n, name: nameOf2(ag.a), final: left === 1 && can, out: !1, message: msg, starter, held, left });
    } else ag.type === "staff_clash" && ag.sub === "doctor" && ag.policy === "back_staff" && out.push({ id: ag.stage1EventId, tag: "\u961F\u533B\u8F6E\u4F11", a: ag.a, n, name: nameOf2(ag.a), final: starter && can, out: !1, message: starter ? "\u76EE\u524D\u4ECD\u5728\u9996\u53D1\uFF01\u8BF7\u79FB\u81F3\u66FF\u8865\u8BA9\u5176\u8F6E\u4F11\uFF08+15%\u4F53\u80FD\uFF09" : "\u5DF2\u5B89\u6392\u8F6E\u4F11\uFF0C\u8D5B\u540E\u6062\u590D +15% \u4F53\u80FD", starter, held, left });
  }
  L.recruitGoal && !L.recruitGoal.fulfilled && out.push({ id: L.recruitGoal.eventId, tag: "\u5F15\u63F4\u627F\u8BFA", a: L.recruitGoal.askedBy, n: 0, name: `\u8865\u5F3A${L.recruitGoal.posLabel}`, final: !1, out: !1, message: `${L.recruitGoal.askedByName}\u5EFA\u8A00 \xB7 \u4F11\u8D5B\u671F\u7ED3\u675F\u524D\u987B\u7B7E\u4E0B\u6216\u9009\u4E2D 1 \u540D${L.recruitGoal.posLabel}`, starter: !1, held: !1, left: 0 });
  for (let [uid, fid] of Object.entries(L.outForMatch || {}))
    !f || fid !== f.id || out.push({ id: 0, tag: "\u4EBA\u5458\u5B89\u6392", a: uid, n: shirtOf2(s2, s2.club, uid) || 0, name: nameOf2(uid), final: !1, out: !0, message: L.outReason?.[uid] || "\u5A5A\u793C\u8BF7\u5047\uFF0C\u7F3A\u5E2D\u672C\u573A", starter: !1, held: !0, left: 0 });
  return out;
}
function validateLife(s2) {
  let L = s2.life;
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
function createSeasonSchedule(clubs2, random2) {
  if (clubs2.length !== 10 || new Set(clubs2).size !== 10 || clubs2.some((id2) => id2 == null))
    throw new Error("\u4E00\u4E2A\u8D5B\u5B63\u9700\u8981\u5341\u652F\u4E0D\u540C\u7684\u7403\u961F");
  let cupOpening = cupOpeningDraw(clubs2, random2), seats = [...clubs2];
  return shuffle(seats, random2), { leagueRounds: leagueSchedule(seats), cupOpening };
}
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
  return firstLeg.concat(firstLeg.map((round) => round.map(([home3, away]) => [away, home3])));
}
function cupOpeningDraw(clubs2, random2) {
  let draw = [...clubs2];
  shuffle(draw, random2);
  let byes = 2 ** Math.ceil(Math.log2(draw.length)) - draw.length, opening = [];
  for (let i = 0; i < byes; i++) opening.push([draw.pop(), null]);
  for (; draw.length; ) opening.push([draw.pop(), draw.pop()]);
  return shuffle(opening, random2), opening;
}

// src/game/competition/season.js
var CLUBS = ["\u6D77\u6E2F\u57CE", "\u6C5F\u5357\u8054", "\u5C71\u57CE\u7ADE\u6280", "\u5317\u5DDD", "\u6EE8\u6D77\u84DD\u661F", "\u677E\u6797", "\u6CB3\u897F\u8054", "\u5357\u5CAD", "\u4E1C\u6E56\u57CE", "\u897F\u6E7E"], CUP = ["\u676F\u8D5B\u8D44\u683C\u8D5B", "\u676F\u8D5B\u516B\u5F3A", "\u676F\u8D5B\u534A\u51B3\u8D5B", "\u676F\u8D5B\u51B3\u8D5B"];
var defaultPlan = (world, club2) => {
  let t = world.clubs[club2], people = world.people;
  if (world.mode && world.mode !== "classic") {
    let persona = t.persona || CLUB_PERSONAS[club2] || CLUB_PERSONAS[0], formation = Number.isInteger(persona.formation) ? persona.formation : 0, starters = selectXIForFormation(world, club2, formation);
    if (starters.length === 11)
      return { formation, starters, order: persona.defaultOrder || "attack", lane: persona.defaultLane || "balanced" };
  }
  let gks = t.shirts.filter((uid) => isKeeper(people[uid])), out = t.shirts.filter((uid) => !isKeeper(people[uid]));
  return { formation: 0, starters: [gks[0], ...out.slice(0, 10)], order: "attack", lane: "balanced" };
}, cupDates = /* @__PURE__ */ new Map([[2, 0], [6, 1], [12, 2], [18, 3]]);
function createSeason(club2, random2 = Math.random, previous = null, options = {}) {
  if (!Number.isInteger(club2) || !CLUBS[club2] || previous && currentWeek(previous)) throw Error("\u6559\u7EC3\u4E0E\u7403\u961F\u7ED1\u5B9A");
  if (previous && (blocked(previous) || waiting(ensureCareer(previous)))) throw Error("\u8BF7\u5148\u5904\u7406\u6536\u4EF6\u7BB1");
  let draw = createSeasonSchedule(CLUBS.map((_, i) => i), random2), weeks = [], make = (kind, round, pairs) => ({ kind, round, games: pairs.map(([home3, away], i) => ({ id: kind + "-" + round + "-" + i, home: home3, away, result: null })) });
  draw.leagueRounds.forEach((pairs, i) => {
    weeks.push(make("league", i + 1, pairs)), cupDates.has(i + 1) && weeks.push(make("cup", cupDates.get(i + 1), i === 1 ? draw.cupOpening : []));
  });
  let world = previous ? structuredClone(previous.world) : buildWorld(CLUBS, club2, options), manager = initCoach(previous?.manager), switched = !!(previous && club2 !== previous.club);
  if (switched) {
    let oldClub = previous.club, managerId = world.managerId, oldTeam = world.clubs[oldClub], newTeam = world.clubs[club2], displacedId = newTeam.boss, displaced = world.people[displacedId], tmpS = { world, season: previous.season + 1, club: club2, day: -7 };
    displaced && !displaced.human && retireDisplacedCoach(tmpS, displacedId, club2), newTeam.boss = managerId, newTeam.cohesion = 46, delete newTeam.lastFormation, delete newTeam.lastStarters, oldTeam.cohesion = 46, delete oldTeam.lastFormation, delete oldTeam.lastStarters, world.contracts[managerId] = { club: club2, wageK: 0, job: "coach" };
    let repCoach = pickNewHeadCoach(tmpS, oldClub, "switch" + previous.season), fromYear = manager.stints.length ? manager.stints.at(-1).to + 1 : 1;
    manager.stints.push({ club: oldClub, from: fromYear, to: previous.season, reason: "\u63A5\u53D7\u6267\u6559\u9080\u7EA6\u6362\u961F" }), manager.clubStreak = 0, (world.people[managerId].life ??= []).push([previous.season, 125, "\u63A5\u53D7\u9080\u7EA6\u8F6C\u6295" + newTeam.name, null]), world.changes = (world.changes || []).concat([
      { season: previous.season, c: oldClub, prior: managerId, name: world.people[managerId].name, detail: oldTeam.name + " \u7531" + repCoach.name + "\u63A5\u4EFB\u4E3B\u5E05" },
      { season: previous.season, c: club2, prior: displacedId, name: displaced?.name || "", detail: newTeam.name + " \u7B7E\u7EA6" + world.people[managerId].name }
    ]).slice(-30);
  }
  let s2 = {
    schema: 6,
    session: previous?.session,
    revision: previous?.revision || 0,
    world,
    stats: {},
    strength: CLUBS.map((_, i) => strength({ world }, i)),
    manager,
    season: (previous?.season || 0) + 1,
    club: club2,
    weeks,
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
    discipline: previous ? Object.fromEntries(Object.entries(previous.discipline).filter(([, v]) => v.ban > 0).map(([k, v]) => [k, { ban: v.ban, yellow: 0 }])) : {},
    history: previous ? [...previous.history, archive(previous, table(previous), cupWinner(previous))] : []
  };
  previous?.life && (s2.life = structuredClone(previous.life)), openYear(s2), refreshGoals(s2), beginCareer(s2, previous), pruneShortlist(s2);
  for (let t of world.clubs)
    Number.isInteger(t.lastFormation) || (t.lastFormation = t.id === s2.club ? s2.plan.formation : world.people[t.boss]?.profile?.preferredFormation ?? t.persona?.formation ?? 0), (!Array.isArray(t.lastStarters) || t.lastStarters.length < 8) && (t.lastStarters = t.id === s2.club ? [...s2.plan.starters] : selectXIForFormation(world, t.id, t.lastFormation));
  return s2.strength = CLUBS.map((_, i) => strength(s2, i)), s2.draft.active || promptSeasonSponsor(s2), s2;
}
var label = (w) => w.kind === "cup" ? CUP[w.round] : "\u8054\u8D5B\u7B2C " + w.round + " \u8F6E", currentWeek = (s2) => s2.weeks.find((w) => !w.games.length || w.games.some((f) => f.away !== null && !f.result)), winner = (f) => f.away === null ? f.home : f.result.home === f.result.away ? f.result.penaltyWinner : f.result.home > f.result.away ? f.home : f.away, cupWinner = (s2) => {
  let f = s2.weeks.at(-1).games[0];
  return f?.result ? winner(f) : null;
};
function standingsRow(club2) {
  return { club: club2, played: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 };
}
function tally(row2, scored, conceded) {
  row2.played++, row2.gf += scored, row2.ga += conceded, scored > conceded ? (row2.w++, row2.pts += 3) : scored === conceded ? (row2.d++, row2.pts++) : row2.l++;
}
function compareRecord(a, b) {
  return b.pts - a.pts || b.gf - b.ga - (a.gf - a.ga) || b.gf - a.gf;
}
function table(s2) {
  let played = s2.weeks.filter((w) => w.kind === "league").flatMap((w) => w.games.filter((f) => f.result)), rows = CLUBS.map((_, club2) => standingsRow(club2));
  for (let { home: home3, away, result } of played)
    tally(rows[home3], result.home, result.away), tally(rows[away], result.away, result.home);
  rows.sort(compareRecord);
  let ranked = [];
  for (let start = 0; start < rows.length; ) {
    let end = start + 1;
    for (; end < rows.length && compareRecord(rows[start], rows[end]) === 0; ) end++;
    let group5 = rows.slice(start, end);
    if (group5.length > 1) {
      let peers = new Map(group5.map((r) => [r.club, standingsRow(r.club)]));
      for (let { home: home3, away, result } of played)
        !peers.has(home3) || !peers.has(away) || (tally(peers.get(home3), result.home, result.away), tally(peers.get(away), result.away, result.home));
      group5.sort((a, b) => compareRecord(peers.get(a.club), peers.get(b.club)) || b.w - a.w || a.club - b.club);
    }
    ranked.push(...group5), start = end;
  }
  return ranked;
}
function recordResult(s2, id2, result) {
  let w = currentWeek(s2), f = w?.games.find((g) => g.id === id2);
  if (blocked(s2) || waiting(s2) || s2.draft?.active || !f || f.away === null || f.result) return !1;
  if (![result.home, result.away].every((n) => Number.isInteger(n) && n >= 0)) throw Error("\u6BD4\u5206\u65E0\u6548");
  if (w.kind === "cup" && result.home === result.away && ![f.home, f.away].includes(result.penaltyWinner)) throw Error("\u676F\u8D5B\u9700\u8981\u51B3\u51FA\u80DC\u8D1F");
  ensureCareer(s2), checkEligible(s2, w, f);
  for (let club2 of [f.home, f.away]) {
    let clubIds = /* @__PURE__ */ new Set([...s2.world.clubs[club2].shirts, ...(s2.cover || []).filter((x) => x.c === club2).map((x) => x.uid)]);
    for (let uid of clubIds) {
      let d = s2.discipline[w.kind + "/" + uid];
      d?.ban && d.ban--;
    }
    for (let [k, card2] of Object.entries(result.cards?.[club2] || {})) {
      let uid = personId(s2, club2, k);
      if (!uid) continue;
      let d = s2.discipline[w.kind + "/" + uid] ??= { yellow: 0, ban: 0 };
      ["red", "secondYellow", "yellowAndRed"].includes(card2) && d.ban++, (card2 === "yellow" || card2 === "yellowAndRed") && w.kind === "league" && ++d.yellow === 5 && (d.ban++, d.yellow = 0);
    }
  }
  let { energy, appearances: appearances2, ...matchResult } = result;
  enterStats(s2, f, result);
  for (let club2 of [f.home, f.away])
    for (let [k, value] of Object.entries(energy?.[club2] ?? {})) {
      let uid = personId(s2, club2, k);
      uid && Number.isFinite(value) && ((s2.energy ??= {})[uid] = { day: matchDay(w), value: Math.max(0, Math.min(100, value)) });
    }
  if (matchResult.report) {
    let { goals, counts, metrics, coachNotes, turnaround } = matchResult.report;
    f.report = { counts, goals: goals.map(([r, c, uidOrNum, a, b, kind, shirtOrActor]) => {
      let uid = typeof uidOrNum == "string" && s2.world.people[uidOrNum] ? uidOrNum : uidOrNum ? personId(s2, shirtOrActor, uidOrNum) : null, shirt = Number.isInteger(shirtOrActor) && shirtOrActor >= 1 && shirtOrActor <= 99 ? shirtOrActor : uid ? shirtOf2(s2, c, uid) : null;
      return [r, c, uid, a, b, kind, shirt];
    }), ...metrics ? { metrics } : {}, ...Array.isArray(coachNotes) && coachNotes.length ? { coachNotes } : {}, ...turnaround ? { turnaround: 1 } : {} }, delete matchResult.report;
  }
  f.result = matchResult, f.lineups = {};
  for (let c of [f.home, f.away])
    f.lineups[c] = Object.entries(appearances2?.[c] || {}).map(([k, v]) => {
      let uid = personId(s2, c, k), shirt = Number.isInteger(v[2]) ? v[2] : shirtOf2(s2, c, uid) || null;
      return [uid, v[0] || 0, v[1] || 0, shirt];
    }).filter((row2) => row2[0]), experience(s2, c, f.lineups[c].map((row2) => row2[0])), teamCare(s2, c, f.lineups[c].map((row2) => row2[0]));
  if (settleMatchProgression(s2, w, f, matchDay(w)), updateClubMatchRecords(s2, w, f), w.kind === "cup" && w.round < 3 && w.games.every((g) => g.away === null || g.result)) {
    let next2 = s2.weeks.find((n) => n.kind === "cup" && n.round === w.round + 1), entrants = w.games.map(winner);
    next2.games = [];
    for (let i = 0; i < entrants.length; i += 2) next2.games.push({ id: "cup-" + next2.round + "-" + i / 2, home: entrants[i], away: entrants[i + 1], result: null });
  }
  return noteMatch(s2, w, f), w.kind === "league" && w.round === 18 && w.games.every((g) => g.result) && closeLeague(s2), w.kind === "cup" && w.round === 3 && closeCup(s2), finishFixture(s2, w, f), afterGame(s2, w, f, table, currentWeek(s2)), currentWeek(s2) !== w && (restoreCover(s2, w), closeRound(s2, w), chapters(s2, w, table(s2))), currentWeek(s2) || (endLifeYear(s2), settleSeasonHonours(s2, table(s2), cupWinner(s2)), seasonEnd(s2, table(s2), cupWinner(s2))), !0;
}
function noteMatch(s2, w, f) {
  if (!f.result || ![f.home, f.away].includes(s2.club)) return;
  let home3 = f.home === s2.club, opponent = home3 ? f.away : f.home, r = f.result, a = home3 ? r.home : r.away, b = home3 ? r.away : r.home, deficit = home3 ? r.homeDeficit : r.awayDeficit;
  a > b && deficit >= 3 && remember(
    s2,
    "turnaround",
    label(w) + "\uFF0C\u4E00\u5EA6\u843D\u540E " + deficit + " \u7403\uFF0C\u6700\u7EC8 " + a + "\u2013" + b + " \u51FB\u8D25" + CLUBS[opponent],
    f.id
  );
}
function closeLeague(s2) {
  let rows = table(s2);
  if (rows.some((r) => r.played !== 18)) return;
  let i = rows.findIndex((r) => r.club === s2.club), me = rows[i], rank = powerRank(s2, s2.club), mid = table({ weeks: s2.weeks.filter((w) => w.kind === "league" && w.round <= 9) }).findIndex((r) => r.club === s2.club) + 1;
  mid >= 9 && i < 5 && remember(s2, "recovery", "\u534A\u7A0B\u7B2C " + mid + " \u540D\uFF0C\u6700\u7EC8\u5347\u81F3\u7B2C " + (i + 1) + " \u540D"), i === 0 && (remember(s2, "champ", me.pts + " \u5206\uFF0C" + me.w + " \u80DC " + me.d + " \u5E73 " + me.l + " \u8D1F"), rank >= 8 && remember(s2, "dark", "\u5F00\u5B63\u9635\u5BB9\u5B9E\u529B\u7B2C " + rank + " \u540D\uFF0C\u8D5B\u5B63\u672B\u767B\u9876"), me.l || remember(s2, "unbeaten", "18 \u8F6E\u8054\u8D5B\u4FDD\u6301\u4E0D\u8D25")), s2.best = coachOfYear(s2, rows), s2.bestName = s2.world.people[s2.world.clubs[s2.best].boss].name, s2.best === s2.club && remember(s2, "best", "\u5F00\u5B63\u5B9E\u529B\u7B2C " + rank + " \u540D\uFF0C\u8054\u8D5B\u7B2C " + (i + 1) + " \u540D");
}
function closeCup(s2) {
  if (cupWinner(s2) !== s2.club) return;
  let f = s2.weeks.at(-1).games[0], r = f.result, final2 = "\u51B3\u8D5B " + CLUBS[f.home] + " " + r.home + "\u2013" + r.away + " " + CLUBS[f.away];
  remember(s2, "cup", final2 + (r.penalties ? "\uFF0C\u70B9\u7403 " + r.penalties.join("\u2013") : "")), table(s2)[0].club === s2.club && remember(s2, "double", "\u540C\u4E00\u8D5B\u5B63\u8D62\u5F97\u8054\u8D5B\u548C\u676F\u8D5B");
}
var MIGRATED_SAVE = /* @__PURE__ */ Symbol("migratedSave");
function migrateCareerSave(s2) {
  if (!s2?.career63 || !s2?.world || !Array.isArray(s2.world.clubs) || s2.world.clubs.length !== 10) return !1;
  let w = s2.world, touched = !1;
  (!w.figuresSeeded || !Array.isArray(w.pundits) || !Array.isArray(w.staffPool) || !Array.isArray(w.coachPool)) && (touched = !0), s2.shortlist == null && (s2.shortlist = [], touched = !0), s2.growthAlerts == null && (s2.growthAlerts = [], touched = !0), s2.focusTraining == null && (s2.focusTraining = {}, touched = !0), s2.buzz == null && (s2.buzz = [], touched = !0), s2.buzzSeq == null && (s2.buzzSeq = 0, touched = !0), s2.ceremonies == null && (s2.ceremonies = [], touched = !0), s2.lastGrowth === void 0 && (s2.lastGrowth = null, touched = !0), Array.isArray(s2.offers) || (s2.offers = [], touched = !0), Array.isArray(s2.preContracts) || (s2.preContracts = [], touched = !0);
  let midAllocs = w.clubs.some((t) => !Number.isInteger(t.midPool) || t.midPool < 4800 || t.midPool > 21600) || w.clubs.reduce((a, t) => a + (t.midPool || 0), 0) !== LEAGUE_MID_POOL ? allocateMidPool(computeMidPoolWeights(s2)) : null;
  for (let t of w.clubs) {
    if (t.cohesion == null && (t.cohesion = COHESION_INIT, touched = !0), t.fanHeat == null && (t.fanHeat = 60, touched = !0), t.boardFactor == null && (t.boardFactor = 100, touched = !0), (!Number.isInteger(t.basePool) || t.basePool <= 0) && (t.basePool = clubBasePoolFixed(t), touched = !0), midAllocs && (t.midPool = midAllocs[t.id], touched = !0), Number.isInteger(t.basePaid) || (t.basePaid = Math.round(t.basePool * 0.4), touched = !0), Number.isInteger(t.midPaid) || (t.midPaid = Math.round(t.midPool * 0.4), touched = !0), Number.isInteger(t.salesCash) || (t.salesCash = 0, touched = !0), !Number.isInteger(t.opCash)) {
      let legacyCash = Number.isInteger(t.cash) && t.cash >= 0 ? Math.min(t.cash, t.basePool + t.midPool) : Math.round((t.basePool + t.midPool) * 0.4);
      t.opCash = Math.max(0, legacyCash - t.salesCash), t.cash = t.opCash + t.salesCash, t.balance = t.cash, touched = !0;
    }
    if (Number.isInteger(t.boardInjectCap) || (t.boardInjectCap = calcBoardInjectCap(t.fanHeat, t.boardFactor), t.boardInjectUsed = 0, touched = !0), !Array.isArray(t.listed))
      t.listed = [], touched = !0;
    else {
      let clean = t.listed.filter((id2) => t.shirts.includes(id2)).slice(0, 4);
      clean.length !== t.listed.length && (t.listed = clean, touched = !0);
    }
    t.pool == null && (t.pool = t.basePool + t.midPool, touched = !0), t.wageBill == null && (t.wageBill = 0, touched = !0), (!t.records || !Array.isArray(t.legends)) && (touched = !0), Number.isInteger(t.lastFormation) || (t.lastFormation = t.id === s2.club ? s2.plan?.formation ?? 0 : w.people[t.boss]?.profile?.preferredFormation ?? t.persona?.formation ?? 0, touched = !0), (!Array.isArray(t.lastStarters) || t.lastStarters.length < 8) && (t.lastStarters = t.id === s2.club && Array.isArray(s2.plan?.starters) ? [...s2.plan.starters] : selectXIForFormation(w, t.id, t.lastFormation), touched = !0);
    for (let uid of t.shirts) {
      let a = w.contracts[uid], p = w.people[uid];
      a && p && a.tier == null && (a.wageK = playerTierWage(playerTargetTier(p)), a.tier = contractTier(a.wageK), a.signedSeason ??= a.since ?? s2.season, touched = !0);
    }
    for (let yid of t.youth || []) {
      let ya = w.contracts[yid];
      ya && (ya.wageK !== 0 || ya.tier == null) && (ya.wageK = 0, ya.tier = 3, touched = !0);
    }
    syncClubEconomyFields(s2, t.id);
  }
  for (let p of Object.values(w.people || {}))
    !p || p.job !== "player" || (p.xp == null && (p.xp = 0, touched = !0), p.lcSeed == null && (p.lcSeed = hash("lc/" + p.id + "/" + (w.seed || 1)) % 1e3, touched = !0));
  return ensureJianghuWorld(s2), s2.life?.v === 2 && ensureJianghu(s2), touched && (s2[MIGRATED_SAVE] = !0), touched;
}
function ensureCareer(s2) {
  if (!s2?.career63) throw Error("\u8BF7\u4F7F\u7528 V6.3 \u7684\u751F\u6DAF\u5B58\u6863\u3002\u65E7\u751F\u6DAF\u53EF\u5728\u539F\u7248\u7EE7\u7EED\uFF0C\u8FDB\u5EA6\u4E0D\u4F1A\u88AB\u8986\u76D6\u3002");
  return migrateCareerSave(s2), s2;
}

// src/game/competition/club-dialog.js
var esc = (v) => String(v ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;"), money = (k) => (Number.isFinite(Number(k)) ? Number(k) / 10 : 0).toLocaleString("zh-CN", { maximumFractionDigits: 1 }) + " \u4E07", mark = (c, small = "") => '<span class="shield ' + small + '" style="--h:' + ([153, 208, 22, 267, 189, 115, 348, 181, 220, 40][c] ?? 150) + '">' + CLUBS[c].slice(0, 1) + "</span>", orders = { attack: "\u9AD8\u4F4D\u538B\u8FEB", possession: "\u63A7\u7403\u6E17\u900F", wing: "\u8FB9\u8DEF\u8FDB\u653B", counter: "\u9632\u5B88\u53CD\u51FB", defend: "\u4F4E\u4F4D\u56FA\u5B88" }, lanes = { balanced: "\u5E73\u8861", left: "\u5DE6\u8DEF", center: "\u4E2D\u8DEF", right: "\u53F3\u8DEF" }, opts = (items, key2) => Object.entries(items).map(([v, t]) => '<option value="' + v + '" ' + (String(key2) === v ? "selected" : "") + ">" + esc(t) + "</option>").join(""), select = (name, items, key2) => '<select aria-label="' + name + '" data-pick="' + name + '">' + opts(items, key2) + "</select>", btn = (action, title, cls = "", attrs = "") => '<button type="button" data-do="' + action + '" class="' + cls + '" ' + attrs + ">" + title + "</button>", card = (title, body, aside = "") => '<section><div class="line"><h3>' + title + "</h3>" + aside + "</div>" + body + "</section>", grid = (head2, rows) => '<div class="table"><table><thead><tr>' + head2.map((h) => "<th>" + h + "</th>").join("") + "</tr></thead><tbody>" + rows.join("") + "</tbody></table></div>", row = (values, on) => '<tr class="' + (on ? "mine" : "") + '">' + values.map((v) => "<td>" + v + "</td>").join("") + "</tr>";

// src/game/competition/life-view.js
var clock = (e) => dateLabel({ season: e.year }, e.day), nameOf = (L, id2, fallback) => esc(fallback || L?.people?.[id2]?.name || id2 || "");
function accentOf(e, isStage = !1) {
  return isStage || !e?.choices?.length || e.arc === "lifecycle:growth" ? "lime" : e.arc === "lifecycle:early_decline" || e.arc === "lifecycle:aged_twilight" ? "gold" : e.k === "\u5151\u73B0" || /冲突|风波|摩擦|摊牌/.test(e.role || "") || /broken|clash/.test(e.arc || "") ? "coral" : e.k === "\u7EED\u7EA6" || e.kind === "jianghu" || /合同|董事|请假|婚/.test(e.role || "") ? "gold" : "lime";
}
function effects(L, e) {
  let relHtml = (e.effects || []).map((v) => {
    let w = Number(v.was), n = Number(v.now), cls = n > w ? " good" : n < w ? " bad" : "", arrow = n > w ? "\u25B2 " : n < w ? "\u25BC " : "";
    return '<span class="life-delta' + cls + '">' + arrow + nameOf(L, v.a, v.aName) + " \xD7 " + nameOf(L, v.b, v.bName) + " " + esc(v.was) + " \u2192 " + esc(v.now) + "</span>";
  }).join(""), mechHtml = (e.mechNotes || []).map((m) => '<span class="life-delta' + (m.tone === "good" ? " good" : m.tone === "bad" ? " bad" : " mech") + '">' + esc(m.label) + "</span>").join("");
  return relHtml + mechHtml;
}
function findPortrait(s2, L, e, speaker) {
  let people = s2?.world?.people || {}, matchName = (nm) => nm && (speaker === nm || speaker.startsWith(nm) || speaker.endsWith(nm)), matchId = (e.actors || []).find((id2) => matchName(people[id2]?.name || L?.people?.[id2]?.name)) || Object.keys(people).find((id2) => people[id2]?.portrait && matchName(people[id2]?.name));
  return matchId && people[matchId]?.portrait ? people[matchId].portrait : null;
}
function fallbackBadge(speaker) {
  return /队医|医生|医疗/.test(speaker) ? { ch: "\u533B", cls: " doctor" } : /助教|助理/.test(speaker) ? { ch: "\u52A9", cls: " staff" } : /董事|主席|老板/.test(speaker) ? { ch: "\u8463", cls: " staff" } : /球迷|记者|媒体/.test(speaker) ? { ch: "\u8FF7", cls: " fan" } : { ch: (speaker || "?").trim().slice(0, 1) || "?", cls: "" };
}
function avatarNode(portrait, speaker, ring = "") {
  if (portrait)
    return '<canvas class="saka-avatar' + (ring ? " " + ring : "") + '" width="112" height="112" data-head="' + esc(portrait) + '" aria-hidden="true"></canvas>';
  let fb = fallbackBadge(speaker);
  return '<span class="saka-avatar-fallback' + fb.cls + '" aria-hidden="true">' + esc(fb.ch) + "</span>";
}
function cleanQuoteText(text) {
  return esc(text);
}
function renderLines(s2, L, e, ring = "") {
  let expanded = (e.lines || []).flatMap((l) => l.split("\uFF1A\u201C").length > 2 ? l.split("\u3000") : [l]);
  if (!expanded.some((l) => l.indexOf("\uFF1A\u201C") >= 0))
    return expanded.map((l) => '<p class="saka-intro">' + esc(l) + "</p>").join("");
  let seenDialogue = !1, firstSpeaker = "", lastDialogueIdx = -1;
  expanded.forEach((l, idx) => {
    l.indexOf("\uFF1A\u201C") >= 0 && (lastDialogueIdx = idx);
  });
  let out = [], bubbles = [], flushBubbles = () => {
    bubbles.length && (out.push('<div class="saka-bubbles">' + bubbles.join("") + "</div>"), bubbles = []);
  };
  return expanded.forEach((l, idx) => {
    let i = l.indexOf("\uFF1A\u201C");
    if (i < 0) {
      seenDialogue ? (flushBubbles(), out.push('<p class="saka-punch">' + esc(l) + "</p>")) : out.push('<p class="saka-intro">' + esc(l) + "</p>");
      return;
    }
    seenDialogue = !0;
    let speaker = l.slice(0, i), text = l.slice(i + 1);
    firstSpeaker || (firstSpeaker = speaker);
    let isRight = speaker !== firstSpeaker, portrait = findPortrait(s2, L, e, speaker), whoCls = (portrait ? null : fallbackBadge(speaker))?.cls || "", av = avatarNode(portrait, speaker, isRight ? "" : ring), bubble = '<div class="saka-bubble' + (isRight ? " right" : "") + '"><div class="saka-who' + whoCls + '">' + esc(speaker) + "</div><div>" + cleanQuoteText(text) + "</div></div>";
    bubbles.push('<div class="saka-row' + (isRight ? " right" : "") + '">' + (isRight ? bubble + av : av + bubble) + "</div>"), idx === lastDialogueIdx && flushBubbles();
  }), flushBubbles(), out.join("");
}
function story(s2, L, e, history = !1) {
  let recall = e.recall || e.contextText || "", heading = recall ? '<p class="' + (history ? "life-cause" : "saka-grudge") + '">' + (history ? "" : "<b>\u65E7\u8D26</b>") + esc(history ? recall : recall.replace(/^前情[：:]\s*/, "")) + "</p>" : "", accent = accentOf(e, !1), body = history ? (e.lines || []).flatMap((l) => l.split("\uFF1A\u201C").length > 2 ? l.split("\u3000") : [l]).map((l) => {
    let i = l.indexOf("\uFF1A\u201C");
    return i < 0 ? "<p>" + esc(l) + "</p>" : '<p class="life-quote"><b>' + esc(l.slice(0, i)) + "</b>" + esc(l.slice(i + 1)) + "</p>";
  }).join("") : renderLines(s2, L, e, history ? "" : accent === "coral" ? "coral" : accent === "gold" ? "gold" : ""), followHtml = e.follow ? '<p class="life-follow">' + (e.followDay != null ? dateLabel({ season: e.year }, e.followDay) + "\u3000" : e.followSeason ? "\u7B2C " + e.followSeason + " \u5B63\u3000" : "") + esc(e.follow) + "</p>" : "";
  if (!history) return heading + body;
  if (!e.choices?.length) return heading + body + effects(L, e) + followHtml;
  let others = e.choices.filter((x) => x !== e.answer);
  return heading + body + '<p class="life-choice">\u4F60\u7684\u51B3\u5B9A\u3000' + esc(e.answer) + "</p><p>" + esc(e.result) + "</p>" + effects(L, e) + followHtml + (others.length ? "<details><summary>\u5F53\u65F6\u7684\u5176\u4ED6\u9009\u9879</summary>" + others.map((x) => "<p>" + esc(x) + "</p>").join("") + "</details>" : "");
}
function lifeLog(s2) {
  let L = s2.life, activeAgendas = (L?.agendas || []).filter((a) => !a.done), activeBar = activeAgendas.length ? '<div class="life-bar"><div><small>\u8FDB\u884C\u4E2D\u7684\u7403\u961F\u8BAE\u7A0B</small><b>' + activeAgendas.map((a) => esc((L.people[a.a]?.name || "") + " \xB7 " + (L.history[a.stage1EventId - 1]?.title || ""))).join("\u3000\uFF5C\u3000") + "</b></div></div>" : "";
  return '<section class="life-log"><div class="line"><h3>\u6267\u6559\u624B\u8BB0 \xB7 ' + (L?.history?.length || 0) + " \u4EF6\u5F80\u4E8B</h3>" + btn("exportLife", "\u5BFC\u51FA\u5168\u90E8\u6587\u6848") + "</div>" + activeBar + (L?.history?.length ? L.history.slice().reverse().map(
    (e) => "<details><summary><small>\u7B2C " + e.year + " \u5B63\u3000" + clock(e) + (e.choices?.length ? " \xB7 \u51B3\u5B9A" : "") + "</small><strong>" + esc(e.title) + "</strong>\u3000" + nameOf(L, e.a, e.aName) + (e.b ? " \xB7 " + nameOf(L, e.b, e.bName) : "") + "</summary>" + story(s2, L, e, !0) + "</details>"
  ).join("") : "<p>\u63A8\u8FDB\u65E5\u5386\u65F6\uFF0C\u7403\u5458\u3001\u804C\u5458\u548C\u4FF1\u4E50\u90E8\u4F1A\u5E26\u7740\u5404\u81EA\u7684\u4E3B\u610F\u6765\u627E\u4F60\u3002\u91CD\u8981\u51B3\u5B9A\u3001\u65E7\u8D26\u4E0E\u8D5B\u540E\u6838\u5BF9\u90FD\u4F1A\u4FDD\u5B58\u5728\u8FD9\u91CC\u3002</p>") + "</section>";
}
function alertBar(s2) {
  let L = s2.life;
  if (s2.draft?.active) return "";
  let bars = [], alerts = s2.growthAlerts || [];
  if (alerts.length)
    for (let a of alerts) {
      let p = s2.world?.people?.[a.uid], av = p?.portrait ? '<canvas class="saka-avatar" width="112" height="112" data-head="' + esc(p.portrait) + '" aria-hidden="true"></canvas>' : '<span class="saka-avatar-fallback" aria-hidden="true">\u2605</span>';
      bars.push(
        '<div class="breakthrough-banner" role="status"><div class="breakthrough-main">' + av + "<div><small>\u{1F389} \u5B9E\u6218\u6210\u957F\u6EE1 100% \u7A81\u7834\uFF01 \xB7 \u672C\u5B63\u7A81\u7834 " + (a.breaksUsed || 1) + "/" + (a.breaksMax || 1) + " \u6B21</small><strong>" + (a.num ? a.num + "\u53F7 " : "") + esc(a.name) + "\uFF08" + esc(a.pos || "") + " \xB7 \u73B0\u8BC4\u5206 " + (a.rating || "") + "\uFF09</strong>\u3000<span>" + esc(a.detail) + '</span></div></div><div class="actions">' + btn("scout/" + a.uid, "\u67E5\u770B\u6863\u6848") + btn("ackBreak/" + a.id, "\u592A\u68D2\u4E86 \u2713", "primary") + (alerts.length > 1 ? btn("ackBreak/all", "\u5168\u90E8\u6536\u8D77") : "") + "</div></div>"
      );
    }
  if (marketOpen(s2) && Array.isArray(s2.shortlist) && s2.shortlist.length) {
    let validSl = s2.shortlist.filter((uid) => s2.world?.people?.[uid] && !s2.world.clubs[s2.club].shirts.includes(uid));
    if (validSl.length) {
      let readyCount = validSl.filter((uid) => {
        let outId = defaultOutForTarget(s2, uid);
        return outId && (!preview(s2, "buy", uid, 0, outId).reason || !preview(s2, "buy", uid, 25, outId).reason);
      }).length;
      bars.push(
        '<div class="life-bar market-alert"><div><small>\u8F6C\u4F1A\u7A97\u53E3\u5F00\u542F\u4E2D \xB7 \u63A8\u8FDB\u65E5\u5386\u5373\u5173\u7A97</small><b>\u5F15\u63F4\u76EE\u6807\u6E05\u5355\u5171\u6709 ' + validSl.length + " \u4EBA\u5C31\u4F4D" + (readyCount ? "\uFF08\u5176\u4E2D " + readyCount + " \u4EBA\u5F53\u524D\u91D1\u5E93\u53EF\u76F4\u63A5\u4E00\u53E3\u4EF7\u7B7E\u4E0B\uFF09" : "") + '</b></div><div class="actions">' + btn("goShortlist", "\u6253\u5F00\u5F15\u63F4\u76EE\u6807\u6E05\u5355 \u2192", "primary") + "</div></div>"
      );
    }
  }
  if (!L) return bars.join("");
  let list3 = plans(s2);
  for (let v of list3)
    bars.push(
      '<div class="life-bar ' + (v.final ? "urgent" : "") + '"><div><small>' + esc(v.tag || (v.out ? "\u4EBA\u5458\u5B89\u6392" : v.final ? "\u6700\u540E\u4E00\u6B21\u673A\u4F1A" : "\u5F85\u5C65\u7EA6\u627F\u8BFA")) + "</small><b>" + esc(v.name) + "\u3000" + esc(v.message) + "</b></div></div>"
    );
  for (let id2 of L.badges || []) {
    let e = L.history[id2 - 1];
    e?.follow && bars.push('<div class="life-bar"><b>\u8D5B\u540E\u6838\u5BF9 \xB7 ' + esc(e.title) + "\u3000" + esc(e.follow) + "</b>" + btn("ackLife", "\u77E5\u9053\u4E86") + "</div>");
  }
  return bars.join("");
}
function popup(s2) {
  let L = s2.life;
  if (!L) return "";
  if (L.stage) {
    let e2 = L.stage;
    return '<dialog id="life-scene" aria-labelledby="life-title"><article class="saka-modal saka-' + accentOf(e2, !0) + '"><div><div class="saka-meta"><span>' + esc(e2.role || "\u66F4\u8863\u5BA4") + (e2.fixture ? " \xB7 " + esc(e2.fixture) : "") + "</span><span>" + clock(e2) + '</span></div><h2 id="life-title" class="saka-title">' + esc(e2.title) + "</h2></div>" + story(s2, L, e2, !1) + '<div class="saka-foot end">' + btn("chapter/" + e2.id + "/0", "\u7EE7\u7EED \u2192", "primary") + "</div></article></dialog>";
  }
  let e = L.note ? L.history[L.note - 1] : L.queue?.[0];
  if (!e) return "";
  let done = !!L.note, accent = accentOf(e, !1), ring = accent === "coral" ? "coral" : accent === "gold" ? "gold" : "", details = e.k === "\u673A\u4F1A" ? "\u9996\u53D1\u6216\u66FF\u8865\u767B\u573A\u5747\u7B97\u6570\uFF0C\u505C\u8D5B\u987A\u5EF6\uFF1B\u4EC5\u5750\u66FF\u8865\u5E2D\u4E0D\u7B97\u3002" : e.k === "\u7EED\u7EA6" ? e.arc === "contract:grudge" ? "\u6709\u65E7\u8D26\u5728\u8EAB\uFF1A\u9009\u62E9\u9053\u6B49\u7EED\u7EA6\u4ECD\u5B58\u5728\u8C08\u5D29\u79BB\u961F\u98CE\u9669\uFF1B\u653E\u884C\u5219\u5B63\u672B\u5FC5\u8D70\u3002" : "\u65E0\u65E7\u8D26\u4E14\u5173\u7CFB \u2265 0 \u65F6\u540C\u610F\u539F\u85AA\u5373 100% \u7B7E\u7EA6\uFF1B\u653E\u884C\u5219\u5B63\u672B\u5FC5\u8D70\u3002" : "", primaryId = e.a, primaryName = primaryId ? s2?.world?.people?.[primaryId]?.name || L?.people?.[primaryId]?.name || e.aName || "" : e.aName || "", primaryPortrait = primaryId && s2?.world?.people?.[primaryId]?.portrait ? s2.world.people[primaryId].portrait : null, deltasHtml = effects(L, e), recall = e.recall || e.contextText || "", doneHeader = recall ? '<p class="saka-grudge"><b>\u65E7\u8D26</b>' + esc(recall.replace(/^前情[：:]\s*/, "")) + "</p>" : "";
  return '<dialog id="life-scene" aria-labelledby="life-title"><article class="saka-modal saka-' + accent + '"><div><div class="saka-meta"><span>' + esc(e.role || "\u4E3B\u6559\u7EC3\u529E\u516C\u5BA4") + (done ? " \xB7 \u5904\u7406\u7ED3\u679C" : "") + "</span><span>" + clock(e) + '</span></div><h2 id="life-title" class="saka-title">' + esc(e.title) + "</h2></div>" + (done ? doneHeader + '<div class="saka-outcome"><div class="saka-your-line">\u4F60\u7684\u51B3\u5B9A\uFF1A' + esc(e.answer) + '</div><div class="saka-row">' + avatarNode(primaryPortrait, primaryName, ring) + '<div class="saka-bubble">' + (primaryName ? '<div class="saka-who">' + esc(primaryName) + "</div>" : "") + "<div>" + esc(e.result) + "</div></div></div>" + (deltasHtml ? '<div class="saka-deltas">' + deltasHtml + "</div>" : "") + '<div class="saka-foot end">' + btn("lifeOk", L.queue?.length ? "\u5904\u7406\u4E0B\u4E00\u4EF6\u4E8B \u2192" : "\u8FD4\u56DE\u529E\u516C\u5BA4 \u2192", "primary") + "</div></div>" : story(s2, L, e, !1) + (details ? '<p class="saka-rule">' + esc(details) + "</p>" : "") + '<div class="saka-choices">' + e.choices.map((x, i) => btn("lifeReply/" + e.id + "/" + i, esc(x), "saka-choice-btn")).join("") + "</div>") + "</article></dialog>";
}
function exportHistory(s2) {
  let L = s2.life, lines = (L?.history || []).map((e) => [
    "\u7B2C" + e.year + "\u5B63\u3000" + clock(e) + "\u3000" + e.title,
    "\u53C2\u4E0E\u4EBA\u3000" + (e.actors || []).map((a2) => L.people[a2]?.name || a2).join("\u3001"),
    e.recall || e.contextText || "",
    ...e.lines || [],
    ...(e.choices || []).map((a2, i) => i + 1 + "\u3000" + a2),
    e.choices?.length ? "\u51B3\u5B9A\u3000" + e.answer : "",
    e.choices?.length ? "\u7ED3\u679C\u3000" + e.result : "",
    ...(e.effects || []).map((v) => (v.aName || L.people[v.a]?.name || v.a) + "\u4E0E" + (v.bName || L.people[v.b]?.name || v.b) + "\u3000" + v.was + " \u2192 " + v.now),
    e.follow || ""
  ].filter(Boolean).join(`
`)), a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob(["\uFEFF" + lines.join(`

`)], { type: "text/plain;charset=utf-8" })), a.download = "\u6559\u7EC3\u624B\u8BB0-\u7B2C" + s2.season + "\u5B63.txt", a.click(), setTimeout(() => URL.revokeObjectURL(a.href), 3e3);
}

// src/game/competition/retention.js
function suggestion(s2, w) {
  if (!w || s2.draft.active) return null;
  let t = club(s2), staff0 = t.staff[0], level = Math.min(10, (staff0?.level || 1) + (staff0?.trait === "academy" ? 1 : 0)), covers = (s2.cover || []).filter((x) => x.c === s2.club).map((x) => x.uid), pool = [...t.shirts, ...covers].filter((uid) => !banById(s2, w.kind, uid)), starters = [], roles = PLAYER_DATA.formations[s2.matchday?.key === w.kind + "-" + w.round ? s2.matchday.formation : s2.plan.formation].roles, rng2 = random(s2, "lineup" + w.kind + w.round + level), scores = new Map(pool.map((uid) => {
    let p = s2.world.people[uid];
    return [uid, rating(p) + (availableEnergyById(s2, w, uid) - 100) * (0.08 + 0.024 * level) + (rng2() - 0.5) * (11 - level)];
  }));
  for (let i = 0; i < 11; i++) {
    let g = i === 0 ? 0 : /卫/.test(roles[i]) ? 1 : /锋/.test(roles[i]) ? 3 : 2, options = pool.filter((uid) => isKeeper(s2.world.people[uid]) === (i === 0) && !starters.includes(uid)), fit2 = (uid) => scores.get(uid) + (group2(s2.world.people[uid]) === g ? 7 + level : 0);
    if (options.sort((a, b) => fit2(b) - fit2(a)), !options.length) return null;
    starters.push(options[0]);
  }
  return starters;
}

// src/game/mental-form.js
var FORM_LEVELS = Object.freeze([-2, -1, 0, 1, 2]);
var FORM_META = Object.freeze({
  "-2": Object.freeze({ tier: -2, arrow: "\u2193\u2193", short: "\u2193\u2193\u6781\u5DEE", label: "\u6781\u5DEE (\u22122 \xB7 \u6267\u884C\u221212%)", tone: "bad2" }),
  "-1": Object.freeze({ tier: -1, arrow: "\u2193", short: "\u2193\u4F4E\u8FF7", label: "\u4F4E\u8FF7 (\u22121 \xB7 \u6267\u884C\u22126%)", tone: "bad1" }),
  0: Object.freeze({ tier: 0, arrow: "\u2192", short: "\u2192\u6B63\u5E38", label: "\u6B63\u5E38 (0 \xB7 \u6267\u884C\xB10%)", tone: "neutral" }),
  1: Object.freeze({ tier: 1, arrow: "\u2191", short: "\u2191\u826F\u597D", label: "\u826F\u597D (+1 \xB7 \u6267\u884C+6%)", tone: "good1" }),
  2: Object.freeze({ tier: 2, arrow: "\u2191\u2191", short: "\u2191\u2191\u706B\u70ED", label: "\u706B\u70ED (+2 \xB7 \u6267\u884C+12%)", tone: "good2" })
});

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

// src/game/data/portrait-samples.json
var portrait_samples_default = {
  teams: [
    [
      {
        source: "head-team-0.webp",
        sx: 32,
        sy: 21,
        sw: 254,
        sh: 302,
        anchorX: 0.6181,
        anchorY: 0.9768,
        fitScale: 0.8485
      },
      {
        source: "head-angle-samples.webp",
        sx: 725,
        sy: 22,
        sw: 723,
        sh: 679,
        anchorX: 0.61,
        anchorY: 0.9897,
        fitScale: 1
      },
      {
        source: "head-team-0.webp",
        sx: 600,
        sy: 25,
        sw: 289,
        sh: 300,
        anchorX: 0.699,
        anchorY: 0.9767,
        fitScale: 0.9754
      },
      {
        source: "head-team-0.webp",
        sx: 889,
        sy: 16,
        sw: 341,
        sh: 309,
        anchorX: 0.6364,
        anchorY: 0.9773,
        fitScale: 1
      },
      {
        source: "head-team-0.webp",
        sx: 22,
        sy: 323,
        sw: 269,
        sh: 322,
        anchorX: 0.6208,
        anchorY: 0.9783,
        fitScale: 0.8633
      },
      {
        source: "head-team-0.webp",
        sx: 291,
        sy: 323,
        sw: 313,
        sh: 319,
        anchorX: 0.647,
        anchorY: 0.9781,
        fitScale: 0.9884
      },
      {
        source: "head-angle-samples.webp",
        sx: 37,
        sy: 18,
        sw: 683,
        sh: 679,
        anchorX: 0.6098,
        anchorY: 0.9897,
        fitScale: 1
      },
      {
        source: "head-angle-samples.webp",
        sx: 1449,
        sy: 21,
        sw: 705,
        sh: 683,
        anchorX: 0.5809,
        anchorY: 0.9898,
        fitScale: 1
      },
      {
        source: "head-team-0.webp",
        sx: 31,
        sy: 645,
        sw: 245,
        sh: 304,
        anchorX: 0.6429,
        anchorY: 0.977,
        fitScale: 0.821
      },
      {
        source: "head-team-0.webp",
        sx: 276,
        sy: 642,
        sw: 318,
        sh: 309,
        anchorX: 0.6557,
        anchorY: 0.9773,
        fitScale: 1
      },
      {
        source: "head-team-0.webp",
        sx: 594,
        sy: 647,
        sw: 312,
        sh: 304,
        anchorX: 0.6186,
        anchorY: 0.977,
        fitScale: 1
      },
      {
        source: "head-team-0.webp",
        sx: 906,
        sy: 653,
        sw: 320,
        sh: 299,
        anchorX: 0.6141,
        anchorY: 0.9766,
        fitScale: 1
      },
      {
        source: "head-team-0.webp",
        sx: 31,
        sy: 949,
        sw: 244,
        sh: 298,
        anchorX: 0.6455,
        anchorY: 0.9765,
        fitScale: 0.8332
      },
      {
        source: "head-team-0.webp",
        sx: 275,
        sy: 951,
        sw: 331,
        sh: 300,
        anchorX: 0.648,
        anchorY: 0.9767,
        fitScale: 1
      },
      {
        source: "head-team-0.webp",
        sx: 606,
        sy: 951,
        sw: 283,
        sh: 297,
        anchorX: 0.6943,
        anchorY: 0.9764,
        fitScale: 0.9823
      },
      {
        source: "head-team-0.webp",
        sx: 941,
        sy: 952,
        sw: 285,
        sh: 299,
        anchorX: 0.6035,
        anchorY: 0.9766,
        fitScale: 0.9467
      }
    ],
    [
      {
        source: "head-team-1.webp",
        sx: 0,
        sy: 14,
        sw: 312,
        sh: 301,
        anchorX: 0.6699,
        anchorY: 0.9767,
        fitScale: 1
      },
      {
        source: "head-team-1.webp",
        sx: 312,
        sy: 18,
        sw: 328,
        sh: 297,
        anchorX: 0.5274,
        anchorY: 0.9764,
        fitScale: 1
      },
      {
        source: "head-team-1.webp",
        sx: 640,
        sy: 23,
        sw: 287,
        sh: 293,
        anchorX: 0.6551,
        anchorY: 0.9761,
        fitScale: 0.996
      },
      {
        source: "head-team-1.webp",
        sx: 933,
        sy: 8,
        sw: 347,
        sh: 305,
        anchorX: 0.5548,
        anchorY: 0.977,
        fitScale: 1
      },
      {
        source: "head-team-1.webp",
        sx: 32,
        sy: 315,
        sw: 288,
        sh: 298,
        anchorX: 0.6597,
        anchorY: 0.9765,
        fitScale: 0.9548
      },
      {
        source: "head-team-1.webp",
        sx: 320,
        sy: 315,
        sw: 301,
        sh: 291,
        anchorX: 0.6578,
        anchorY: 0.9759,
        fitScale: 1
      },
      {
        source: "head-team-1.webp",
        sx: 621,
        sy: 316,
        sw: 336,
        sh: 293,
        anchorX: 0.5446,
        anchorY: 0.9761,
        fitScale: 1
      },
      {
        source: "head-team-1.webp",
        sx: 957,
        sy: 313,
        sw: 329,
        sh: 300,
        anchorX: 0.6109,
        anchorY: 0.9767,
        fitScale: 1
      },
      {
        source: "head-team-1.webp",
        sx: 49,
        sy: 613,
        sw: 244,
        sh: 289,
        anchorX: 0.7029,
        anchorY: 0.9758,
        fitScale: 0.8516
      },
      {
        source: "head-team-1.webp",
        sx: 293,
        sy: 606,
        sw: 318,
        sh: 298,
        anchorX: 0.7107,
        anchorY: 0.9765,
        fitScale: 1
      },
      {
        source: "head-team-1.webp",
        sx: 611,
        sy: 609,
        sw: 337,
        sh: 298,
        anchorX: 0.6276,
        anchorY: 0.9765,
        fitScale: 1
      },
      {
        source: "head-team-1.webp",
        sx: 948,
        sy: 613,
        sw: 336,
        sh: 295,
        anchorX: 0.6429,
        anchorY: 0.9763,
        fitScale: 1
      },
      {
        source: "head-team-1.webp",
        sx: 0,
        sy: 902,
        sw: 333,
        sh: 311,
        anchorX: 0.5,
        anchorY: 0.9775,
        fitScale: 1
      },
      {
        source: "head-team-1.webp",
        sx: 333,
        sy: 904,
        sw: 306,
        sh: 295,
        anchorX: 0.6324,
        anchorY: 0.9763,
        fitScale: 1
      },
      {
        source: "head-team-1.webp",
        sx: 639,
        sy: 907,
        sw: 319,
        sh: 294,
        anchorX: 0.674,
        anchorY: 0.9762,
        fitScale: 0.9853
      },
      {
        source: "head-team-1.webp",
        sx: 958,
        sy: 908,
        sw: 324,
        sh: 296,
        anchorX: 0.588,
        anchorY: 0.9764,
        fitScale: 1
      }
    ]
  ]
};

// src/game/presentation/portrait-catalog.js
var sources = ["head-angle-samples.webp", "head-team-0.webp", "head-team-1.webp"], GAME_PORTRAIT_FIT = Object.freeze({ seatR: 0.5, sideR: 0.25 }), images = null, ready2 = !1;
async function loadGamePortraits(loadImage) {
  if (!loadImage && typeof Image > "u") return !1;
  if (loadImage)
    try {
      return images = Object.fromEntries(await Promise.all(sources.map(async (name) => [name, await loadImage(name)]))), ready2 = !0, !0;
    } catch {
      return ready2 = !1, !1;
    }
  images || (images = Object.fromEntries(sources.map((name) => {
    let image = new Image();
    return image.src = new URL(`./assets/${name}`, document.baseURI).href, [name, image];
  })));
  try {
    return await Promise.all(Object.values(images).map((image) => image.decode())), ready2 = !0, !0;
  } catch (error) {
    return console.warn("New player portraits could not load; using the previous atlas.", error), !1;
  }
}
function getGamePortrait(side, num) {
  let sample = portrait_samples_default.teams[side]?.[num - 1];
  return !ready2 || !sample ? null : { ...sample, image: images[sample.source], normalized: !0 };
}

// src/game/competition/studio.js
var showBond2 = (x) => Math.max(-2, Math.min(2, Math.round((Number(x) - 50) / 20))) || 0, images2;
async function paintHeads() {
  let heads = [...document.querySelectorAll("canvas[data-head]")];
  if (heads.length && (images2 ??= loadGamePortraits(async (name) => {
    let im = new Image();
    return im.src = globalThis.offlineImages?.[name] || "./assets/" + name, await im.decode(), im;
  }), !!await images2))
    for (let el of heads) {
      let img = getGamePortrait(...el.dataset.head.split(",").map(Number));
      if (!img || !el.isConnected) continue;
      let size = 104 / Math.max(img.sw, img.sh);
      el.getContext("2d").drawImage(img.image, img.sx, img.sy, img.sw, img.sh, (112 - img.sw * size) / 2, 108 - img.sh * size, img.sw * size, img.sh * size);
    }
}
var head = (p) => '<canvas class="avatar" width="112" height="112" data-head="' + esc(p.portrait) + '" aria-hidden="true"></canvas>', peopleName = (s2, k) => esc(s2.world.people[k]?.name || s2.world.alumni[k]?.name || "\u5DF2\u79BB\u961F"), who = (s2, p) => '<div class="person">' + head(p) + "<div><h3>" + esc(p.name) + " <strong>" + rating(p) + "</strong></h3><small>" + esc(p.primaryPos) + " \xB7 " + years(s2, p) + " \u5C81 \xB7 " + ambition(p) + "</small></div></div>", reportLink = (s2, id2) => btn("scout/" + id2, peopleName(s2, id2), "link"), signed = (p) => p.special != null ? '<p class="gold">\u25C6 ' + talentNames[p.special] + " \xB7 \u6BD4\u8D5B\u4E2D" + skills[p.special] + " +1\uFF0C\u6700\u9AD8 10</p>" : "", attributes = (p) => '<div class="attrs">' + p.attributes.map((a, i) => "<div>" + skills[i] + " <b>" + a + "</b></div>").join("") + "</div>";
function trace(s2, id2) {
  let rows = ((s2.world.people[id2] || s2.world.alumni[id2])?.life || []).slice().reverse();
  return rows.length ? '<div class="trace">' + rows.map(([year, day, line, other]) => "<article><small>\u7B2C " + year + " \u5B63 \xB7 " + dateLabel({ season: year }, day).slice(5, 10) + "</small>" + esc(String(line).replace(/的关系 (\d+) → (\d+)$/, (_, a, b) => "\u7684\u5173\u7CFB " + showBond2(a) + " \u2192 " + showBond2(b))) + (other && s2.world.people[other]?.job === "player" ? reportLink(s2, other) : "") + "</article>").join("") + "</div>" : "<p>\u8FD8\u6CA1\u6709\u7559\u4E0B\u91CD\u8981\u7ECF\u5386\u3002</p>";
}
function scene(s2, m) {
  let arc = s2.arcs.find((q) => q.k === m.arc);
  return arc ? '<div class="duo">' + arc.ids.map((id2) => s2.world.people[id2]).map((p) => '<button data-do="scout/' + p.id + '">' + head(p) + "<span>" + esc(p.name) + "<small>" + esc(p.primaryPos) + " \xB7 " + years(s2, p) + " \u5C81</small></span></button>").join("") + "</div>" + (m.back ? "<small>\u4F60\u4E0A\u6B21\u9009\u62E9\u4E86\u300C" + esc(s2.inbox.find((a) => a.arc === arc.k && !a.back)?.answer) + "\u300D</small>" : "") + (arc.other && s2.world.free.includes(arc.other) && !m.back ? btn("compare/" + arc.other, "\u5173\u6CE8 " + peopleName(s2, arc.other), "link") : "") : "";
}
function contractBadge(s2, p) {
  let a = s2.world.contracts[p.id];
  if (!a || a.club !== s2.club) return "";
  let listed = (club(s2).listed || []).includes(p.id) ? '<span class="contract-badge listed">\u6302\u724C\u51FA\u552E</span>' : "", unhappy = a.wageUnhappy ? '<span class="contract-badge unhappy">\u6E34\u671B\u52A0\u85AA</span>' : "";
  return a.leaveAtEnd ? listed + unhappy + '<span class="contract-badge leave">\u5DF2\u5B9A\u5B63\u672B\u79BB\u961F</span>' : retiring({ season: s2.season + 1 }, p) || retiring(s2, p) ? listed + unhappy + '<span class="contract-badge exp">\u672C\u5B63\u9000\u5F79</span>' : a.until <= s2.season ? listed + unhappy + '<span class="contract-badge exp">\u5408\u540C\u5E74</span>' : listed + unhappy;
}
function jianghuBadges(s2, uid) {
  let rel = showBond2(bond(s2, uid, s2.world.managerId)), former = isFormerPlayer(s2, uid), out = "";
  return former && (out += '<span class="contract-badge former">\u65E7\u90E8</span>'), rel >= 1 ? out += '<span class="contract-badge warm">\u4EA4\u60C5 +' + rel + "</span>" : rel <= -1 && (out += '<span class="contract-badge cold">\u6881\u5B50 ' + rel + "</span>"), out;
}
function relationships(s2, p) {
  let t = club(s2), a = s2.world.contracts[p.id], coach = s2.world.managerId, allPlayers = s2.world.clubs.flatMap((c) => c.shirts).filter((uid) => p.id !== uid && showBond2(bond(s2, p.id, uid)) !== 0).sort((x, y) => bond(s2, p.id, y) - bond(s2, p.id, x)).slice(0, 6), myRel = showBond2(bond(s2, p.id, coach)), ctText = a?.leaveAtEnd ? "\u5DF2\u5B9A\u5B63\u672B\u79BB\u961F\uFF08\u8C08\u8BDD\u786E\u5B9A\uFF09" : retiring(s2, p) || retiring({ season: s2.season + 1 }, p) ? "\u672C\u5B63\u9000\u5F79" : a?.until <= s2.season ? "\u5408\u540C\u5E74\uFF08\u7B2C " + a.until + " \u5B63\u5230\u671F\uFF09" : "\u5408\u540C\u81F3\u7B2C " + a.until + " \u5B63";
  return '<div class="connections"><span>\u4E0E\u4F60\uFF08\u22122 \uFF5E +2\uFF09 <b>' + (myRel > 0 ? "+" : "") + myRel + "</b></span>" + allPlayers.map((uid) => "<span>" + reportLink(s2, uid) + " " + (showBond2(bond(s2, p.id, uid)) > 0 ? "+" : "") + showBond2(bond(s2, p.id, uid)) + "</span>").join("") + "</div>" + (a?.club === s2.club ? "<small>\u6548\u529B " + (s2.season - a.since + 1) + " \u5B63 \xB7 \u961F\u5185\u597D\u53CB " + friends(s2, p.id).length + " \u4EBA \xB7 " + ctText + "</small>" + contractBadge(s2, p) : "<small>" + esc(CLUBS[a?.club] || "\u81EA\u7531\u7403\u5458") + " \xB7 " + ctText + "</small>" + jianghuBadges(s2, p.id));
}
var PREF_LABELS = ["\u4F20\u7403 / \u5E26\u7403", "\u7A33\u5065 / \u5192\u9669", "\u4F20\u7403 / \u5C04\u95E8", "\u7559\u5B88 / \u524D\u63D2", "\u7AD9\u4F4D / \u4E0A\u62A2", "\u5185\u6536 / \u62C9\u8FB9", "\u81EA\u4E3B / \u670D\u4ECE", "\u8C28\u614E / \u51F6\u72E0"], isWatched = (s2, id2) => (s2.draftWatch || []).includes(id2), canWatch = (s2, id2) => s2.world.clubs.some((t) => t.youth?.includes(id2)) || (s2.draft?.pool || []).includes(id2), originLabel = (p) => p?.originYouthClub != null && CLUBS[p.originYouthClub] ? CLUBS[p.originYouthClub] + "\u9752\u5E74\u961F" : "\u9752\u5E74\u961F";
function skillSummary(p) {
  let out = [];
  return p?.skills?.combination?.length && out.push("\u8FDE\u8D2F\u63A5\u7EED"), p?.skills?.offballRun && out.push("\u65E0\u7403\u8DD1\u4F4D"), p?.skills?.defensiveBurst && out.push("\u77AC\u6B65\u8865\u9632"), out.length ? out.join(" \xB7 ") : "\u5E38\u89C4\u6280\u80FD";
}
function youthCapsText(s2, p) {
  if (!p) return "";
  let cur = s2.stats?.[p.id];
  if (cur?.games) {
    let c = Object.keys(cur.teams || {}).map(Number)[0] ?? p.originYouthClub ?? 0;
    return "\u672C\u5B63\u5E94\u6025\u4EE3\u8868" + CLUBS[c] + " " + cur.games + "\u573A" + (cur.goals ? " " + cur.goals + "\u7403" : "") + (cur.assists ? " " + cur.assists + "\u52A9" : "");
  }
  let prev = p.youthCaps;
  return prev?.games ? "\u7B2C" + prev.season + "\u5B63\u5E94\u6025\u4EE3\u8868" + CLUBS[prev.club] + " " + prev.games + "\u573A" + (prev.goals ? " " + prev.goals + "\u7403" : "") + (prev.assists ? " " + prev.assists + "\u52A9" : "") : "";
}
var watchBtn = (s2, id2) => canWatch(s2, id2) ? btn("watch/" + id2, isWatched(s2, id2) ? "\u2605 \u5DF2\u5173\u6CE8\uFF08\u53D6\u6D88\uFF09" : "\u2606 \u52A0\u5165\u9009\u79C0\u5173\u6CE8", isWatched(s2, id2) ? "" : "primary") : "";
function shortlistBtn(s2, id2) {
  if (!canShortlist(s2, id2)) return "";
  let list3 = s2.shortlist || [], inList = list3.includes(id2);
  return btn("shortlist/" + id2, inList ? "\u2605 \u5DF2\u5728\u5F15\u63F4\u76EE\u6807\uFF08\u79FB\u51FA\uFF09" : "\u2606 \u52A0\u5165\u5F15\u63F4\u76EE\u6807\uFF08" + list3.length + "/" + MAX_SHORTLIST + "\uFF09", inList ? "" : "ghost");
}
function xpBarHtml(s2, p, clubId) {
  if (!p || p.job !== "player") return "";
  let xp = playerXp(p), maxB = maxSeasonBreaks(s2, p, clubId ?? -1), usedB = seasonBreaksUsed(s2, p), capped = usedB >= maxB, hot = !capped && xp >= 80, capNote = clubId === s2.club && !!s2.focusTraining?.[p.id] ? "\u2605\u91CD\u70B9\u57F9\u517B \xB7 \u672C\u5B63\u4E0A\u9650 2 \u6B21" : isInGrowthPhase(s2, p) ? "\u6210\u957F\u671F \xB7 \u672C\u5B63\u4E0A\u9650 2 \u6B21" : "\u5E38\u89C4\u4E0A\u9650 1 \u6B21", lcTag = p.lc?.tag ? '<span class="lc-tag">' + esc(p.lc.tag) + "</span>" : "";
  return '<div class="xp-box"><div class="xp-head"><span>' + (capped ? "\u672C\u5B63\u7A81\u7834\u989D\u5EA6\u5DF2\u6EE1\uFF08" + usedB + "/" + maxB + "\uFF09\uFF0C\u4E0B\u5B63\u7EE7\u7EED\u51B2\u523A" : "\u5B9E\u6218\u6210\u957F\u7A81\u7834\u8FDB\u5EA6 <b>" + xp + "%</b>" + (hot ? " \xB7 \u4E34\u8FD1\u7A81\u7834\uFF01" : "")) + lcTag + "</span><small>\u672C\u5B63\u7A81\u7834 " + usedB + " / " + maxB + " \u6B21\uFF08" + capNote + '\uFF09</small></div><div class="xp-track"><div class="xp-fill' + (capped ? " capped" : hot ? " hot" : "") + '" style="width:' + (capped ? 100 : xp) + '%"></div></div></div>';
}
var prefsBlock = (p) => p?.preferences ? "<details><summary>\u4E2A\u4EBA\u504F\u597D\uFF088 \u9879\uFF09</summary>" + Object.entries(p.preferences).map(([, val], i) => "<p>" + PREF_LABELS[i] + "\u3000" + (val > 0 ? "+" : "") + val + "</p>").join("") + "</details>" : "";
function honourPillsHtml(p) {
  let b = honourBadges(p);
  return b.length ? '<div class="honour-pills">' + b.map((x) => "<span>\u2605 " + esc(x.label) + (x.count > 1 ? "\xD7" + x.count : "") + "</span>").join("") + "</div>" : "";
}
function careerPlayerContext(s2, uid) {
  let p = s2.world?.people?.[uid];
  if (!p || p.job !== "player") return {};
  let ctx = {}, w = currentWeek(s2), f = w ? mine(s2, w) : null, oppClub = f ? f.home === s2.club ? f.away : f.home : null;
  oppClub != null && (p.formerClubs?.includes(oppClub) || s2.stats?.[uid]?.teams?.[oppClub] || (s2.history || []).some((h) => (h.stats || []).some((r) => r[0] === uid && r[1] === oppClub))) && (ctx.formerClub = !0), s2.focusTraining?.[uid] && (ctx.focus = !0);
  let q = plans(s2).find((x) => x.a === uid && !x.out);
  return q && (q.tag.includes("\u961F\u533B\u8F6E\u4F11") ? ctx.promise = "rest" : q.final && !q.starter && q.tag.includes("\u51FA\u573A\u627F\u8BFA") ? ctx.promise = "benched_final" : ctx.promise = "active"), ctx;
}
function traitPillsHtml(s2, p, ctxOverride = null) {
  if (!p || p.job !== "player") return "";
  let tr = extractPlayerTraits(p, ctxOverride ?? careerPlayerContext(s2, p.id));
  return '<div class="trait-pills">' + tr.styleTags.map((t) => "<span>" + esc(t) + "</span>").join("") + tr.mindsetTags.map((t) => '<span class="mind">' + esc(t) + "</span>").join("") + tr.contextTags.map((t) => '<span class="ctx">' + esc(t) + "</span>").join("") + "</div>";
}
function inspectPlayer(s2, id2) {
  let w = s2.world, p = w.people[id2], alum = w.alumni[id2];
  if (!p) {
    let aName = alum?.name || "\u5DF2\u79BB\u961F\u4EBA\u7269", aHead = alum?.portrait ? head(alum) : "", aRole = alum?.position ? " \xB7 \u539F" + esc(alum.position) : "";
    return '<div class="line"><small>\u8DB3\u575B\u5F80\u4E8B\u6863\u6848</small>' + btn("close", "\u5173\u95ED \xD7") + '</div><div class="person">' + aHead + "<div><h3>" + esc(aName) + "</h3><small>\u5DF2\u9000\u5F79\u6DE1\u51FA" + aRole + "</small></div></div>" + trace(s2, id2);
  }
  let myRel = id2 !== w.managerId ? showBond2(bond(s2, id2, w.managerId)) : null, relBadge = myRel != null ? "<span>\u4E0E\u4F60\uFF08\u22122 \uFF5E +2\uFF09 <b>" + (myRel > 0 ? "+" : "") + myRel + "</b></span>" : "", orig = originSummary(p);
  if (p.job === "player" && p.attributes) {
    let v = s2.stats[id2], caps = youthCapsText(s2, p), ct = w.contracts[id2], youthInfo = p.originYouthClub != null ? "<p><small>\u51FA\u8EAB\uFF1A" + esc(originLabel(p)) + " \xB7 \u56FA\u5B9A\u7279\u6027\uFF1A" + skillSummary(p) + (caps ? " \xB7 " + esc(caps) : "") + "</small></p>" : "", fameLine = "<p><small>\u751F\u6DAF\u603B\u5A01\u671B <b>" + fmtPrestige(p.fame) + "</b> \xB7 " + esc(fameTitle(p)) + (orig ? " \xB7 " + esc(orig) : "") + "</small></p>", btns = [watchBtn(s2, id2), shortlistBtn(s2, id2)].filter(Boolean).join("");
    return '<div class="line"><small>\u7403\u5458\u6863\u6848</small>' + btn("close", "\u5173\u95ED \xD7") + "</div>" + who(s2, p) + traitPillsHtml(s2, p) + honourPillsHtml(p) + fameLine + youthInfo + signed(p) + xpBarHtml(s2, p, ct?.club) + relationships(s2, p) + attributes(p) + prefsBlock(p) + (btns ? '<div class="actions">' + btns + "</div>" : "") + (v ? "<p>\u672C\u5B63 " + v.games + " \u573A \xB7 " + v.goals + " \u7403 \xB7 " + v.assists + " \u52A9\u653B</p>" : "") + trace(s2, id2);
  }
  let ageTxt = p.born ? " \xB7 " + years(s2, p) + " \u5C81" : "", jobLabel = p.job === "coach" ? w.contracts[id2]?.club != null ? CLUBS[w.contracts[id2].club] + "\u4E3B\u6559\u7EC3" : "\u5F85\u4E1A\u540D\u5E05" : p.job === "pundit" ? "\u7535\u89C6\u8DB3\u7403\u8BC4\u8BBA\u5458" : p.job === "staff" ? p.club != null ? CLUBS[p.club] + STAFF_TITLES[p.role] : "\u5F85\u8058" + STAFF_TITLES[p.role] : p.job === "legend" ? "\u8363\u4F11\u8DB3\u575B\u6CF0\u6597" : "\u6C5F\u6E56\u4EBA\u7269", av = p.portrait ? head(p) : '<span class="saka-avatar-fallback staff" aria-hidden="true">' + esc((p.name || "?").slice(0, 1)) + "</span>", roleDetail = "";
  if (p.job === "coach")
    roleDetail = "<p>\u6267\u6559\u98CE\u683C\uFF1A<b>" + (levels[p.profile?.level] || "\u4E2D\u7EA7") + " \xB7 " + (styles[p.profile?.style] || "\u5747\u8861") + "</b>" + (w.contracts[id2]?.club != null ? " \xB7 \u6267\u638C" + CLUBS[w.contracts[id2].club] : " \xB7 \u6C5F\u6E56\u5F85\u547D\uFF0C\u7B49\u5F85\u4FF1\u4E50\u90E8\u9080\u7EA6") + "</p>";
  else if (p.job === "pundit")
    roleDetail = "<p>\u89E3\u8BF4\u5E2D\u7ACB\u573A\uFF1A<b>" + (myRel >= 1 ? "\u529B\u633A\u62A4\u77ED\uFF08\u8F93\u7403\u66FF\u4F60\u8BF4\u8BDD\u7A33\u519B\u5FC3\uFF09" : myRel <= -1 ? "\u6BD2\u820C\u9488\u950B\uFF08\u603B\u7231\u6311\u523A\u5E26\u8282\u594F\uFF09" : "\u5BA2\u89C2\u4E2D\u7ACB\u8BC4\u8FF0") + "</b></p>";
  else if (p.job === "staff") {
    let tm = TRAIT_META[p.trait];
    roleDetail = "<p>\u4E1A\u52A1\u5C97\u4F4D\uFF1A<b>" + esc(STAFF_TITLES[p.role] || "\u804C\u5458") + " \xB7 \u6C34\u5E73 " + p.level + "</b>" + (tm ? "<br>\u4E13\u5C5E\u6807\u7B7E\uFF1A<b>" + esc(tm[0]) + "</b> \u2014 " + esc(tm[1]) : "") + "</p>";
  }
  return '<div class="line"><small>\u4EBA\u7269\u4E00\u751F\u6863\u6848</small>' + btn("close", "\u5173\u95ED \xD7") + '</div><div class="person">' + av + "<div><h3>" + esc(p.name) + " <strong>" + fmtPrestige(p.fame) + "</strong></h3><small>" + esc(jobLabel) + ageTxt + " \xB7 " + esc(fameTitle(p)) + "</small></div></div>" + (orig ? "<p><small>" + esc(orig) + "</small></p>" : "") + honourPillsHtml(p) + (relBadge ? '<div class="connections">' + relBadge + "</div>" : "") + roleDetail + "<details open><summary>\u4ED6\u7684\u4E00\u751F\u8F68\u8FF9</summary>" + trace(s2, id2) + "</details>";
}
function playerCard(s2, p) {
  let ct = s2.world.contracts[p.id], t = club(s2), leaveLocked = !!ct?.leaveAtEnd, isRet = retiring(s2, p) || retiring({ season: s2.season + 1 }, p), isListed = (t.listed || []).includes(p.id), remR = contractRemainingRounds(s2, p.id), bCost = buyoutCost(s2, p.id), tNum = ct?.tier || contractTier(ct?.wageK || 20), canRenew = !leaveLocked && !isRet && (ct.until < s2.season + 2 || ct.wageUnhappy), listedCount = (t.listed || []).length;
  return who(s2, p) + honourPillsHtml(p) + signed(p) + relationships(s2, p) + '<p><small>\u5F53\u524D\u5408\u540C\uFF1A<span class="tier-chip t' + tNum + '">' + tierLabel(tNum) + "</span> <b>" + money(ct?.wageK || 0) + "/\u8F6E</b> \xB7 \u5269 <b>" + remR + "</b> \u8F6E" + (bCost > 0 ? " \xB7 \u89E3\u7EA6\u8D54 <b>" + money(bCost) + "</b>" : " \xB7 0 \u89E3\u7EA6\u8D54\u507F") + "</small></p>" + (ct?.wageUnhappy ? '<p class="warn"><small>\u26A0\uFE0F \u8BE5\u7403\u5458\u8BA4\u4E3A\u5F53\u524D\u85AA\u6863\u8FDC\u4F4E\u4E8E\u8EAB\u4EF7\uFF0C\u5230\u671F\u7559\u961F\u610F\u613F\u5927\u5E45\u4E0B\u964D\u4E14\u6613\u906D\u8C6A\u95E8\u6316\u89D2\uFF1B\u53EF\u70B9\u300C\u4E00\u53E3\u4EF7\u7EED\u7EA6\u300D\u5347\u6863\u5B89\u629A\u3002</small></p>' : "") + '<div class="actions">' + btn("toggleList/" + p.id, isListed ? "\u53D6\u6D88\u6302\u724C" : "\u{1F3F7}\uFE0F \u6302\u724C\u51FA\u552E\uFF08" + listedCount + "/" + MAX_LISTED + "\uFF09", isListed ? "" : "ghost", isRet ? "disabled" : "") + btn("intent/keep/" + p.id, ct?.wageUnhappy ? "\u5347\u6863\u7EED\u7EA6\u5B89\u629A" : "\u4E00\u53E3\u4EF7\u7EED\u7EA6", "", canRenew ? "" : "disabled") + btn("intent/sell/" + p.id, "\u89E3\u7EA6\u79BB\u961F") + "</div>" + (leaveLocked ? "<small>\u5DF2\u5728\u4E8B\u4EF6\u8C08\u8BDD\u4E2D\u5B9A\u4E0B\u5B63\u672B\u79BB\u961F\uFF0C\u65E0\u6CD5\u7ED5\u8FC7\u4E8B\u4EF6\u5F3A\u7559\u3002</small>" : "") + "<details open><summary>\u4ED6\u7684\u7ECF\u5386</summary>" + trace(s2, p.id) + "</details>";
}
function list(s2, ids, state, selectId, mode) {
  let goalGrp = s2.life?.recruitGoal && !s2.life.recruitGoal.fulfilled ? s2.life.recruitGoal.group : -1, slSet = new Set(s2.shortlist || []), preSet = new Set((s2.preContracts || []).map((x) => x.id));
  return '<div class="pick-list">' + ids.map((id2) => {
    let p = s2.world.people[id2], ct = s2.world.contracts[id2], c = ct?.club, star = (mode === "market" ? slSet.has(id2) : isWatched(s2, id2)) ? "\u2605 " : "", goalTag = goalGrp >= 0 && group2(p) === goalGrp && (mode === "market" || mode === "youth" || mode === "draft") ? " \xB7 \u2605\u8865\u5F3A\u76EE\u6807" : "", caps = youthCapsText(s2, p), tag = (mode === "youth" || mode === "draft" ? originLabel(p) + (caps ? " \xB7 \u5E94\u6025\u51FA\u573A" : "") : CLUBS[c] || "\u81EA\u7531\u7403\u5458") + goalTag, jh = mode === "market" ? jianghuBadges(s2, id2) : "";
    return mode === "market" && c != null && (club(s2, c)?.listed?.includes(id2) && (jh += '<span class="contract-badge listed">\u6302\u724C8\u6298</span>'), preSet.has(id2) ? jh += '<span class="contract-badge bosman">\u5DF2\u9884\u7B7E</span>' : ct.until <= s2.season && !retiring({ season: s2.season + 1 }, p) && (jh += '<span class="contract-badge bosman">\u5408\u540C\u5E74</span>')), '<button class="pick-row ' + (id2 === selectId ? "chosen" : "") + '" data-do="target/' + id2 + '">' + head(p) + "<span><b>" + star + esc(p.name) + jh + "</b><small>" + esc(p.primaryPos) + " \xB7 " + years(s2, p) + " \u5C81</small></span><span>" + esc(tag) + "</span><strong>" + rating(p) + "</strong></button>";
  }).join("") + "</div>";
}
var filters = (state, goalie, draft = !1) => goalie ? "" : select("marketPos", { "-1": "\u5168\u90E8\u4F4D\u7F6E", 1: "\u540E\u536B", 2: "\u4E2D\u573A", 3: "\u524D\u950B", ...draft ? {} : { 0: "\u95E8\u5C06" } }, state.pos);
function draftView(s2, state) {
  let d = s2.draft, k = d.queue[0], m = waiting(s2), picks = d.picks.map((a) => row([a.round, CLUBS[a.c], reportLink(s2, a.id), a.n, peopleName(s2, a.out)])).reverse(), record = card("\u672C\u5C4A\u9009\u79C0\u8BB0\u5F55\uFF08" + d.picks.length + " \u4EBA\uFF09", grid(["\u8F6E", "\u7403\u961F", "\u65B0\u63F4", "\u53F7", "\u79BB\u961F"], picks));
  if (!k) {
    let allYouth = s2.world.clubs.flatMap((t) => t.youth || []), watchedIds = allYouth.filter((id4) => isWatched(s2, id4)), clubVal = state.youthClub ?? -1, ids2 = allYouth.filter((id4) => {
      let p3 = s2.world.people[id4];
      return !(clubVal === -2 && !isWatched(s2, id4) || clubVal >= 0 && p3.originYouthClub !== clubVal || state.pos >= 0 && group2(p3) !== state.pos);
    }).sort((a, b) => rating(s2.world.people[b]) - rating(s2.world.people[a])), id3 = ids2.includes(state.uid) ? state.uid : ids2[0], p2 = id3 ? s2.world.people[id3] : null, clubOpts = { "-1": "\u5168\u90E8 50 \u4EBA", "-2": "\u2605 \u5DF2\u5173\u6CE8\uFF08" + watchedIds.length + "\uFF09", ...Object.fromEntries(CLUBS.map((name, i) => [i, name + "\u9752\u5E74\u961F" + (i === s2.club ? "\uFF08\u672C\u961F\uFF09" : "")])) }, caps2 = p2 ? youthCapsText(s2, p2) : "", scoutBody = p2 ? who(s2, p2) + "<p><small>\u6240\u5C5E\uFF1A" + esc(originLabel(p2)) + " \xB7 \u56FA\u5B9A\u7279\u6027\uFF1A" + skillSummary(p2) + " \xB7 \u660E\u5E74\uFF08\u7B2C " + (s2.season + 1) + " \u5B63\uFF09\u76F4\u63A5\u8FDB\u5165 50 \u4EBA\u9009\u79C0\u6C60</small></p>" + (caps2 ? '<p class="gold">' + esc(caps2) + "</p>" : "") + signed(p2) + attributes(p2) + prefsBlock(p2) + '<div class="actions">' + watchBtn(s2, id3) + "</div>" : "<p>\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6CA1\u6709\u7B26\u5408\u7684\u9752\u5E74\u961F\u7403\u5458\u3002</p>";
    return '<section class="draft-title"><small>\u4E0B\u5C4A\u65B0\u79C0\u524D\u77BB\u3000 /\u3000\u7B2C ' + (s2.season + 1) + " \u5B63\u9009\u79C0\u6C60\uFF08\u5168\u8054\u76DF 50 \u4EBA\u9752\u5E74\u961F\uFF09</small><h2>\u5168\u8054\u76DF 50 \u540D\u9752\u5E74\u961F\u65B0\u82D7</h2><p>10 \u652F\u7403\u961F\u5404 5 \u4EBA\uFF08\u5171 10 \u95E8\u5C06 + 40 \u5916\u573A\uFF09\uFF0C\u5168\u90E8\u51C6\u786E\u5C5E\u6027\u516C\u5F00\u3002\u9752\u5E74\u961F\u4EC5\u5728\u7F3A\u5458\u65F6\u5E94\u6025\u5F81\u8C03\uFF0C\u4F11\u8D5B\u671F 100% \u516C\u5E73\u8FDB\u5165\u4E0B\u5B63\u9009\u79C0\u6C60\u6309\u6218\u7EE9\u5012\u5E8F\u6311\u9009\u3002\u5DF2\u5173\u6CE8 " + watchedIds.length + ' \u4EBA\u3002</p></section><div class="cols"><div>' + card("\u9752\u5E74\u961F\u699C\u5355 \xB7 " + ids2.length + " / " + allYouth.length, '<div class="actions">' + select("youthClub", clubOpts, clubVal) + filters(state, !1, !1) + "</div>" + (ids2.length ? list(s2, ids2, state, id3, "youth") : "<p>\u6682\u65E0\u7B26\u5408\u6761\u4EF6\u7684\u65B0\u82D7</p>")) + "</div><div>" + card("\u65B0\u79C0\u8003\u5BDF\u62A5\u544A", scoutBody) + "<details><summary>\u67E5\u770B\u672C\u5C4A\uFF08\u7B2C " + s2.season + " \u5B63\uFF09\u9009\u79C0\u8BB0\u5F55\uFF08" + d.picks.length + " \u4EBA\uFF09</summary>" + grid(["\u8F6E", "\u7403\u961F", "\u65B0\u63F4", "\u53F7", "\u79BB\u961F"], picks) + "</details></div></div>";
  }
  let all = targets(s2), watchedCount = all.filter((id3) => isWatched(s2, id3)).length, dFilter = state.draftFilter ?? 0, filtered = all.filter((id3) => {
    let p2 = s2.world.people[id3];
    return dFilter === 1 && !isWatched(s2, id3) || dFilter === 2 && p2.originYouthClub !== s2.club ? !1 : state.pos === -1 || group2(p2) === state.pos;
  }), ids = filtered.length ? filtered : all, id2 = ids.includes(state.uid) ? state.uid : ids[0], p = s2.world.people[id2];
  filtered.length || (state.pos = -1, state.draftFilter = 0);
  let filterBar = select("draftFilter", { 0: "\u5168\u90E8\u53EF\u9009\uFF08" + all.length + "\uFF09", 1: "\u2605 \u4EC5\u770B\u5DF2\u5173\u6CE8\uFF08" + watchedCount + "\uFF09", 2: "\u672C\u961F\u9752\u5E74\u961F\u51FA\u8EAB" }, state.draftFilter ?? 0) + filters(state, !!k.keeper, !0), caps = youthCapsText(s2, p);
  return '<section class="draft-title"><small>\u65B0\u79C0\u5927\u4F1A\u3000 /\u3000' + (s2.season === 1 ? "\u9996\u5B63\u6309\u5B9E\u529B\u4ECE\u5F31\u5230\u5F3A" : "\u6309\u4E0A\u5B63\u6392\u540D\u5012\u5E8F") + "\u3000 /\u3000 \u6BCF\u961F\u6BCF\u8F6E\u4E00\u4EBA</small><h2>\u7B2C " + k.round + " \u8F6E\uFF0C\u7B2C " + (d.picks.length + 1) + " \u987A\u4F4D</h2><p>\u672C\u5C4A\u5171 50 \u540D\u9752\u5E74\u961F\u65B0\u4EBA\uFF08\u5DF2\u5173\u6CE8\u5019\u9009\u4F18\u5148\u7F6E\u9876\uFF09\u3002\u4F60\u8FD8\u6709 " + d.queue.filter((v) => v.c === s2.club).length + " \u4E2A\u7A7A\u7F3A\uFF0C\u8FD9\u6B21\u8865\u5165" + (k.keeper ? "\u95E8\u5C06" : "\u5916\u573A\u7403\u5458") + "\uFF08\u63A5\u66FF " + peopleName(s2, k.out) + "\uFF0C\u9ED8\u8BA4 " + k.n + ' \u53F7\uFF09\u3002\u9009\u79C0\u6743\u4E0D\u80FD\u4EA4\u6613\u3002</p><div class="order">' + d.order.map((c) => '<span class="' + (c === s2.club ? "now" : "") + '">' + CLUBS[c] + "</span>").join("") + '</div></section><div class="cols"><div>' + card("\u53EF\u9009\u7403\u5458 \xB7 " + ids.length, '<div class="actions">' + filterBar + "</div>" + list(s2, ids, state, id2, "draft")) + "</div><div>" + card("\u8003\u5BDF\u62A5\u544A", who(s2, p) + "<p><small>\u51FA\u8EAB\uFF1A" + esc(originLabel(p)) + " \xB7 \u56FA\u5B9A\u7279\u6027\uFF1A" + skillSummary(p) + "</small></p>" + (caps ? '<p class="gold">' + esc(caps) + "</p>" : "") + signed(p) + attributes(p) + prefsBlock(p) + '<p>\u5165\u9009\u540E\u81EA\u52A8\u7B7E\u7EA6\u4E09\u5B63\uFF0C\u5168\u961F 18 \u4EBA\u5747\u53EF\u8FDB\u6BD4\u8D5B\u540D\u5355\uFF0C\u5165\u961F\u540E\u53EF\u5728\u7403\u961F\u9875\u81EA\u7531\u4FEE\u6539 1\u201399 \u53F7\u3002</p><div class="actions">' + btn("answer/" + m.id + "/" + id2, "\u9009\u4E2D " + esc(p.name), "primary") + watchBtn(s2, id2) + "</div>") + record + "</div></div>";
}
function marketView(s2, state) {
  let t = club(s2), free2 = s2.world.free, pool = [...free2, ...s2.world.clubs.flatMap((x) => x === t ? [] : x.shirts)].filter((id3) => !retiring(s2, s2.world.people[id3])), goal = s2.life?.recruitGoal && !s2.life.recruitGoal.fulfilled ? s2.life.recruitGoal : null, goalGrp = goal ? goal.group : -1, warmSet = new Set(pool.filter((id3) => showBond2(bond(s2, id3, s2.world.managerId)) !== 0 || isFormerPlayer(s2, id3))), slSet = new Set((s2.shortlist || []).filter((id3) => pool.includes(id3))), expSet = new Set(pool.filter((id3) => {
    let a = s2.world.contracts[id3];
    return a?.club != null && a.club !== s2.club && a.until <= s2.season && !retiring({ season: s2.season + 1 }, s2.world.people[id3]);
  })), aiListedSet = new Set(pool.filter((id3) => {
    let c = s2.world.contracts[id3]?.club;
    return c != null && c !== s2.club && club(s2, c)?.listed?.includes(id3);
  })), sortedAll = pool.slice().sort((a, b) => {
    let sa = slSet.has(a) ? 1 : 0, sb = slSet.has(b) ? 1 : 0, ga = goalGrp >= 0 && group2(s2.world.people[a]) === goalGrp ? 1 : 0, gb = goalGrp >= 0 && group2(s2.world.people[b]) === goalGrp ? 1 : 0;
    return (sa !== sb && state.filter === 4 ? sb - sa : 0) || gb - ga || rating(s2.world.people[b]) - rating(s2.world.people[a]);
  }), ids = (state.filter === 1 ? sortedAll.filter((id3) => free2.includes(id3)) : state.filter === 2 ? sortedAll.filter((id3) => !free2.includes(id3)) : state.filter === 3 ? sortedAll.filter((id3) => warmSet.has(id3)) : state.filter === 4 ? sortedAll.filter((id3) => slSet.has(id3)) : state.filter === 5 ? sortedAll.filter((id3) => expSet.has(id3)) : state.filter === 6 ? sortedAll.filter((id3) => aiListedSet.has(id3)) : sortedAll).filter((id3) => state.pos < 0 || group2(s2.world.people[id3]) === state.pos);
  state.uid && pool.includes(state.uid) && !ids.includes(state.uid) && state.filter !== 4 && ids.unshift(state.uid);
  let id2 = ids.includes(state.uid) ? state.uid : ids[0], p = id2 ? s2.world.people[id2] : null, options = p ? roster(s2).filter((x) => group2(x) === 0 == (group2(p) === 0)).sort((a, b) => buyoutCost(s2, a.id) - buyoutCost(s2, b.id) || rating(a) - rating(b)) : [], out = options.find((x) => x.id === state.out) || options[0], openNow = marketOpen(s2), winterNow = isWinterWindow(s2), offers = (s2.offers || []).filter((o) => t.shirts.includes(o.uid) && s2.world.people[o.uid]), offersHtml = offers.length ? '<section class="offers-panel"><div class="line"><h3>\u{1F4E8} \u6536\u5230\u5916\u961F\u771F\u5B9E\u62A5\u4EF7\uFF08' + offers.length + " \u4EFD \xB7 \u6210\u4EA4 0 \u89E3\u7EA6\u8D54\u507F \xB7 \u5165\u5356\u4EBA\u7559\u5B58\uFF09</h3><small>" + (openNow ? "\u672C\u7A97\u6709\u6548" : "\u7A97\u53E3\u5173\u95ED") + "</small></div>" + offers.map((o) => {
    let op = s2.world.people[o.uid], isPoach = o.kind === "poach";
    return '<div class="offer-item' + (isPoach ? " poach" : "") + '"><div class="offer-info"><div><span class="offer-tag">' + (isPoach ? "\u{1F525} \u8C6A\u95E8\u6EA2\u4EF7\u6316\u89D2" : "\u{1F3F7}\uFE0F \u6302\u724C\u5957\u73B0\u62A5\u4EF7") + "</span><b>" + CLUBS[o.buyerClub] + "</b> \u6C42\u8D2D " + reportLink(s2, op.id) + "\uFF08" + esc(op.primaryPos) + " \xB7 " + rating(op) + "\uFF09\xB7 \u62A5\u4EF7 <b>" + money(o.fee) + "</b></div><p>" + esc(o.note) + '</p></div><div class="actions">' + btn("acceptOffer/" + o.id, "\u63A5\u53D7\u5957\u73B0 +" + money(o.fee), "primary", openNow ? "" : "disabled") + btn("rejectOffer/" + o.id, isPoach ? "\u5F3A\u786C\u7559\u4EBA" : "\u62D2\u7EDD\u62A5\u4EF7") + "</div></div>";
  }).join("") + "</section>" : "", myPre = (s2.preContracts || []).filter((x) => x.toClub === s2.club && s2.world.people[x.id]), bosmanStrip = myPre.length ? '<div class="bosman-strip"><b>\u23F3 \u5DF2\u9501\u5B9A\u4E0B\u5B63\uFF08\u7B2C ' + (s2.season + 1) + " \u5B63\uFF09\u514D\u7B7E\u5F3A\u63F4\uFF1A</b>" + myPre.map((x) => esc(s2.world.people[x.id].name) + "\uFF080\u8F6C\u4F1A\u8D39 \xB7 " + tierLabel(contractTier(x.wageK)) + " " + money(x.wageK) + "/\u8F6E \xB7 \u63A5\u66FF " + esc(s2.world.people[x.outId]?.name || "") + "\uFF09").join("\uFF1B") + "</div>" : "", est = p && out ? preview(s2, "buy", id2, 0, out.id, { ignoreWindow: !0 }) : null, isRivalExpiring = !!(p && expSet.has(id2)), bosEst = isRivalExpiring && out ? preview(s2, "bosman", id2, 0, out.id, { ignoreWindow: !0 }) : null, estHtml = "";
  if (est)
    if (est.baseWage == null)
      estHtml = '<div class="deal-quote-box"><small>\u6781\u7B80\u4E00\u53E3\u4EF7\u660E\u8D26</small><p class="warn">' + esc(est.reason || "\u5F53\u524D\u9636\u6BB5\u6682\u4E0D\u80FD\u529E\u7406\u5F15\u63F4") + "</p></div>";
    else {
      let wObj = est.willingness || { status: "willing", label: "\u2014", requiredBump: 0 }, wCls = wObj.status === "willing" ? "ok" : wObj.status === "refuse" ? "bad" : "warn", bTier = est.baseTier || contractTier(est.baseWage);
      estHtml = '<div class="deal-quote-box"><small>\u6781\u7B80\u4E00\u53E3\u4EF7\u660E\u8D26\uFF080 \u7B7E\u5B57\u8D39 \xB7 \u4E09\u6863\u6B7B\u85AA \xB7 ' + (openNow ? "\u7A97\u53E3\u5DF2\u5F00\uFF0C\u6EE1\u8DB3\u6761\u4EF6\u5373\u523B\u6210\u4EA4" : "\u5173\u7A97\u671F\u4EA6\u53EF\u63D0\u524D\u9884\u4F30") + '\uFF09</small><div class="deal-quote-grid"><div><small>\u4E00\u53E3\u4EF7\u8F6C\u4F1A\u8D39</small><b>' + (est.fee > 0 ? money(est.fee) + (est.sellerListed ? "\uFF088\u6298\uFF09" : "") : "0 \u4E07\uFF08\u81EA\u7531\u8EAB\uFF09") + "</b></div><div><small>\u817E\u4F4D\u89E3\u7EA6\u8D54\u507F\uFF08" + esc(out.name) + '\uFF09</small><b class="' + (est.buyout > 0 ? "warn" : "ok") + '">' + money(est.buyout) + "\uFF08\u5269" + (est.remRounds ?? 0) + '\u8F6E\uFF09</b></div><div><small>\u7403\u5458\u52A0\u76DF\u610F\u613F</small><b class="' + wCls + '">' + esc(wObj.label) + "</b></div></div>" + (est.staffBoostNote ? '<p class="gold">\u2605 ' + esc(est.staffBoostNote) + "</p>" : "") + '<p>\u57FA\u51C6\u85AA\u6863 <span class="tier-chip t' + bTier + '">' + tierLabel(bTier) + "</span> <b>" + money(est.baseWage) + "/\u8F6E</b>" + (est.rel >= 2 && rating(p) < 84 ? "\uFF08\u6DF1\u4EA4\u964D\u4E00\u6863\uFF09" : "") + " \xB7 \u5373\u65F6\u4E70\u65AD\u5171\u9700 <b>" + money(est.totalCost) + "</b>\uFF08\u4F18\u5148\u6263\u5356\u4EBA\u7559\u5B58\uFF09</p>" + (est.buyout > 0 ? "<small>\u63D0\u793A\uFF1A\u4E0D\u60F3\u8D54\u4ED8 " + money(est.buyout) + " \u89E3\u7EA6\u91D1\uFF0C\u53EF\u5148\u5728\u300C\u9635\u5BB9\u4E0E\u6218\u672F\u300D\u628A " + esc(out.name) + " \u6302\u724C\u5356\u7ED9\u5916\u961F\u5957\u73B0\uFF08\u8F6C\u4F1A\u8D39\u5B58\u5165\u8DE8\u5B63\u7559\u5B58\uFF09\uFF0C\u6216\u6539\u9009\u5408\u540C\u5FEB\u5230\u671F\u7684\u961F\u53CB\u817E\u4F4D\u3002</small>" : "") + (isRivalExpiring && bosEst && bosEst.nextSeasonCost != null ? '<small class="gold">\u23F3 \u8BE5\u7403\u5458\u5904\u4E8E\u5408\u540C\u5E74\uFF1A' + (winterNow ? "\u51AC\u7A97\u53EF 0 \u8F6C\u4F1A\u8D39\u9884\u7B7E\u4E0B\u5B63\uFF08\u4E0B\u5B63\u521D\u63A5\u66FF " + esc(out.name) + "\uFF0C\u8D54\u507F " + money(bosEst.nextSeasonCost) + "\uFF09" : "\u7B2C 9 \u8F6E\u540E\u51AC\u7A97\u5F00\u653E 0 \u8F6C\u4F1A\u8D39\u9884\u7B7E\u4E0B\u5B63") + "</small>" : "") + (est.reason && wObj.status === "refuse" ? '<p class="warn">' + esc(est.reason) + "</p>" : "") + "</div>";
    }
  let goalBanner = goal ? '<p class="gold">\u2605 \u5F53\u524D\u961F\u5185\u8865\u5F3A\u627F\u8BFA\uFF1A<b>' + esc(goal.posLabel) + "</b>\uFF08" + esc(goal.askedByName) + "\u5EFA\u8A00\uFF0C\u5DF2\u4E3A\u4F60\u7F6E\u9876\u9AD8\u4EAE\uFF09</p>" : "", filterOpts = {
    0: "\u5168\u90E8\u7403\u5458 \xB7 " + pool.length + " \u4EBA",
    1: "\u81EA\u7531\u5E02\u573A\uFF080 \u8F6C\u4F1A\u8D39\uFF09",
    2: "\u5176\u4ED6\u4FF1\u4E50\u90E8",
    3: "\u2605 \u4E0E\u6211\u6709\u4EA4\u60C5 / \u65E7\u90E8 \xB7 " + warmSet.size + " \u4EBA",
    4: "\u2605 \u6211\u7684\u5F15\u63F4\u76EE\u6807 \xB7 " + slSet.size + " \u4EBA",
    5: "\u23F3 \u5408\u540C\u5E74 / \u53EF\u514D\u7B7E \xB7 " + expSet.size + " \u4EBA",
    6: "\u{1F3F7}\uFE0F \u5BF9\u624B\u6302\u724C\uFF088 \u6298\uFF09 \xB7 " + aiListedSet.size + " \u4EBA"
  }, canBuyNow = openNow && est && est.baseWage != null && est.willingness?.status !== "refuse", canBosmanNow = winterNow && isRivalExpiring && bosEst && bosEst.baseWage != null && bosEst.willingness?.status !== "refuse" && !(s2.preContracts || []).some((x) => x.id === id2), baseP = t.basePool || clubBasePoolFixed(t), midP = t.midPool || Math.round(LEAGUE_MID_POOL / 10), midPct = (midP * 100 / LEAGUE_MID_POOL).toFixed(1);
  return offersHtml + bosmanStrip + '<div class="cols"><div>' + card("\u5168\u8054\u76DF\u7403\u5458\u540D\u5355\uFF08\u5DF2\u516C\u5F00\u5168\u90E8 " + pool.length + " \u4EBA\uFF09", goalBanner + '<div class="actions">' + select("marketFilter", filterOpts, state.filter > 6 ? 0 : state.filter) + filters(state, !1) + "</div>" + (ids.length ? list(s2, ids, state, id2, "market") : state.filter === 4 ? "<p>\u5F15\u63F4\u76EE\u6807\u6E05\u5355\u6682\u65E0\u7403\u5458\u3002\u53EF\u5728\u300C\u5168\u90E8\u7403\u5458\u300D\u6216\u4EFB\u610F\u5916\u961F\u7403\u5458\u5F39\u7A97\u70B9\u300C\u2606 \u52A0\u5165\u5F15\u63F4\u76EE\u6807\u300D\u3002</p>" : "<p>\u5F53\u524D\u7B5B\u9009\u4E0B\u6682\u65E0\u7403\u5458\u3002</p>"), openNow ? winterNow ? "\u51AC\u7A97\u5DF2\u5F00" : "\u590F\u7A97\u5DF2\u5F00" : "\u6682\u65F6\u5173\u7A97") + "</div><div>" + card("\u5F15\u63F4\u610F\u5411 \xB7 \u6781\u7B80\u4E00\u53E3\u4EF7", p ? who(s2, p) + honourPillsHtml(p) + signed(p) + xpBarHtml(s2, p, s2.world.contracts[id2]?.club) + attributes(p) + relationships(s2, p) + "<p>\u82E5\u7B7E\u4E0B\u4ED6\uFF0C\u8BA9\u8C01\u817E\u51FA 18 \u4EBA\u540D\u5355\uFF1F\uFF08\u6309\u89E3\u7EA6\u8D54\u507F\u91D1\u7531\u4F4E\u5230\u9AD8\u6392\u5E8F\uFF09</p>" + select("out", Object.fromEntries(options.map((x) => [x.id, x.name + " \xB7 " + x.primaryPos + " \xB7 " + rating(x) + "\uFF08\u8D54 " + money(buyoutCost(s2, x.id)) + "\uFF09"])), out.id) + "<p>" + reportLink(s2, out.id) + " \u7684\u6863\u6848\u53EF\u4F9B\u6BD4\u8F83\u3002</p>" + estHtml + '<div class="actions">' + btn("intent/buy/" + id2 + "/" + out.id, openNow ? "\u4E00\u53E3\u4EF7\u7B7E\u7EA6" : "\u4E00\u53E3\u4EF7\u7B7E\u7EA6\uFF08\u5F85\u5F00\u7A97\uFF09", "primary", canBuyNow ? "" : "disabled") + (isRivalExpiring ? btn("intent/bosman/" + id2 + "/" + out.id, winterNow ? "\u23F3 0\u8F6C\u4F1A\u8D39\u9884\u7B7E\u4E0B\u5B63" : "\u23F3 \u51AC\u7A97\u514D\u7B7E\u9884\u7B7E", "", canBosmanNow ? "" : "disabled") : "") + shortlistBtn(s2, id2) + "</div>" : "<p>\u6B64\u7B5B\u9009\u6761\u4EF6\u6682\u65E0\u4EBA\u9009\u3002</p>") + card("\u4FF1\u4E50\u90E8\u91D1\u5E93 \xB7 \u53EF\u81EA\u7531\u652F\u914D " + money(spendableCash(s2)), "<p>\u672C\u5B63\u56FA\u5B9A\u5927\u76D8 <b>" + money(baseP + midP) + "</b>\uFF08\u57FA\u672C\u76D8 " + money(baseP) + " + \u4E2D\u95F4\u76D8 " + money(midP) + " \xB7 \u5360 " + midPct + "%\uFF09\u3002\u5F53\u524D\u8D26\u9762 <b>" + money(clubCash(s2)) + "</b> = \u672C\u5B63\u65E5\u5E38\u4F59\u989D <b>" + money(clubOpCash(s2)) + "</b>\uFF08\u5B63\u672B\u6E05\u96F6\uFF09 + \u8DE8\u5B63\u5356\u4EBA\u7559\u5B58 <b>" + money(clubSalesCash(s2)) + "</b>\uFF08\u4E0A\u9650 2,500 \u4E07\uFF0C\u82B1\u94B1\u4F18\u5148\u6263\uFF09\uFF0C\u5DF2\u7559\u53D1\u85AA\u9884\u7559 <b>" + money(calcPayrollReserve(s2)) + '</b>\u3002</p><div class="actions">' + btn("go/board", "\u53BB\u8463\u4E8B\u4F1A\u67E5\u56FA\u5B9A\u5927\u76D8\u4E0E\u8D26\u672C \u2192") + "</div>") + "</div></div>";
}
var actions = { keep: "\u4E00\u53E3\u4EF7\u7EED\u7EA6", sell: "\u89E3\u7EA6\u9001\u8D70", buy: "\u4E00\u53E3\u4EF7\u5F15\u8FDB", bosman: "\u51AC\u7A97\u514D\u7B7E\u9884\u7B7E", upgrade: "\u804C\u5458\u8FDB\u4FEE\u5347\u7EA7", replace: "\u66F4\u6362\u804C\u5458", retain: "\u804C\u5458\u786E\u8BA4\u7559\u4EFB" };
function petition(s2, action, id2, out, tierBump = 0) {
  let q = preview(s2, action, id2, tierBump, out), p = s2.world.people[id2], boostLine = q.staffBoostNote ? '<p class="gold">\u2605 ' + esc(q.staffBoostNote) + "</p>" : "", isWageAction = ["buy", "bosman", "keep"].includes(action) && q.baseWage != null && q.willingness && q.willingness.status !== "refuse", bTier = q.baseTier || contractTier(q.baseWage || 20), reqBump = q.willingness?.requiredBump || 0, wageOpts = {
    0: "\u57FA\u51C6\u5408\u540C\uFF1A" + tierLabel(bTier) + "\uFF08" + money(playerTierWage(bTier)) + "/\u8F6E\uFF09" + (reqBump === 0 ? " \xB7 \u2705 \u8FBE\u6807" : " \xB7 \u4F4E\u4E8E\u671F\u671B")
  };
  bTier > 1 && (wageOpts[1] = "\u8DE8\u6863\u6253\u52A8\uFF1A" + tierLabel(bTier - 1) + "\uFF08" + money(playerTierWage(bTier - 1)) + "/\u8F6E\uFF09 \xB7 \u2705 \u8FBE\u6807");
  let body = "";
  !q.staff && q.baseWage == null ? body = "" : q.staff ? body = "<p>\u529E\u7406\u8D39\u7528\uFF1A<b>" + money(q.fee) + "</b>\uFF08\u4F18\u5148\u6263\u5356\u4EBA\u7559\u5B58\u518D\u6263\u65E5\u5E38\u4F59\u989D\uFF0C100% \u5373\u523B\u751F\u6548\uFF09\u3002</p>" : action === "sell" ? body = '<p class="warn">\u76F4\u63A5\u89E3\u7EA6\u987B\u6309\u5408\u540C\u5168\u989D\u652F\u4ED8 ' + esc(p.name) + " \u5269\u4F59 " + (q.remRounds ?? 0) + " \u8F6E\u85AA\u8D44\u8D54\u507F\u91D1\uFF1A<b>" + money(q.buyout) + "</b>\uFF0C\u5E76\u81EA\u7531\u7B7E\u5165 " + esc(q.fillName || "\u66FF\u8865") + " \u8865\u9F50 18 \u4EBA\u3002</p><p><small>\u5EFA\u8BAE\uFF1A\u82E5\u60F3\u514D\u8D54\u4E14\u628A\u8F6C\u4F1A\u8D39\u5B58\u5165\u8DE8\u5B63\u5356\u4EBA\u7559\u5B58\uFF0C\u8BF7\u70B9\u300C\u53D6\u6D88\u300D\u6539\u7528\u300C\u{1F3F7}\uFE0F \u6302\u724C\u51FA\u552E\u300D\u7B49\u5916\u961F\u62A5\u4EF7\u3002</small></p>" : action === "keep" ? body = "<p><b>0 \u7B7E\u5B57\u8D39 \xB7 \u4E09\u6863\u6B7B\u85AA</b>\uFF0C\u76F4\u63A5\u7EED\u7EA6\u4E24\u5E74\u81F3\u7B2C " + Math.max(s2.season + 2, (s2.world.contracts[id2]?.until || s2.season) + 2) + " \u5B63\u3002</p><p>\u7403\u5458\u610F\u613F\uFF1A<b>" + esc(q.willingness?.label || "") + '</b> \xB7 \u65B0\u5408\u540C <span class="tier-chip t' + (q.offerTier || bTier) + '">' + tierLabel(q.offerTier || bTier) + "</span> <b>" + money(q.offerWage) + "/\u8F6E</b></p>" : action === "bosman" ? body = "<p><b>0 \u8F6C\u4F1A\u8D39 \xB7 0 \u7B7E\u5B57\u8D39 \xB7 \u4E09\u6863\u6B7B\u85AA</b>\uFF0C\u51AC\u7A97\u63D0\u524D\u9501\u5B9A " + esc(p.name) + " \u4E8E\u7B2C " + (s2.season + 1) + " \u5B63\u521D\u514D\u7B7E\u62A5\u5230\uFF0C\u63A5\u66FF " + peopleName(s2, out) + '\u3002</p><p>\u65B0\u5408\u540C\uFF1A<span class="tier-chip t' + (q.offerTier || bTier) + '">' + tierLabel(q.offerTier || bTier) + "</span> <b>" + money(q.offerWage) + "/\u8F6E</b> \xB7 \u4E0B\u5B63\u521D\u817E\u4F4D\u89E3\u7EA6\u8D54\u507F\uFF1A<b>" + money(q.nextSeasonCost) + "</b>" + (q.nextSeasonCost === 0 ? "\uFF08\u5408\u540C\u5230\u671F\u65E0\u7F1D\u4EA4\u63A5\uFF01\uFF09" : "") + "</p>" : body = boostLine + "<p><b>0 \u7B7E\u5B57\u8D39 \xB7 100% \u4E00\u53E3\u4EF7\u5373\u523B\u6210\u4EA4</b>\uFF0C\u6210\u529F\u540E " + peopleName(s2, out) + ' \u79BB\u961F\u3002</p><div class="deal-quote-grid"><div><small>\u8F6C\u4F1A\u8D39\uFF08\u5165\u5356\u65B9\u5356\u4EBA\u7559\u5B58\uFF09</small><b>' + money(q.fee) + "</b></div><div><small>\u89E3\u7EA6\u8D54\u507F\uFF08" + peopleName(s2, out) + "\uFF09</small><b>" + money(q.buyout) + "</b></div><div><small>\u672C\u6B21\u5B9E\u4ED8\uFF08\u4F18\u5148\u6263\u7559\u5B58\uFF09</small><b>" + money(q.totalCost) + "</b></div></div><p>\u7403\u5458\u610F\u613F\uFF1A<b>" + esc(q.willingness?.label || "") + '</b> \xB7 \u7B7E\u7EA6\u5408\u540C <span class="tier-chip t' + (q.offerTier || bTier) + '">' + tierLabel(q.offerTier || bTier) + "</span> <b>" + money(q.offerWage) + "/\u8F6E</b></p>";
  let wagePicker = isWageAction ? bTier > 1 ? '<label>\u4E09\u6863\u56FA\u5B9A\u5408\u540C\u65B9\u6848<select id="wage-boost">' + opts(wageOpts, tierBump ? 1 : 0) + "</select></label>" : "<p><small>\u8BE5\u7403\u5458\u5DF2\u5C5E\u4E00\u6863\u9876\u85AA\uFF0815 \u4E07/\u8F6E\uFF09\uFF0C\u65E0\u66F4\u9AD8\u85AA\u6863\uFF0C\u9760\u6392\u540D\u4E0E\u6C5F\u6E56\u4EA4\u60C5\u8FBE\u6210\u4E00\u81F4\u3002</small></p>" : "";
  return '<div class="line"><small>\u6781\u7B80\u4E00\u53E3\u4EF7\u786E\u8BA4\uFF08\u7EDD\u4E0D\u6B20\u94B1 \xB7 \u4E09\u6863\u6B7B\u85AA\uFF09</small>' + btn("close", "\u53D6\u6D88 \xD7") + "</div><h2>" + actions[action] + " \xB7 " + esc(p.name) + "</h2>" + body + wagePicker + "<p><small>\u5F53\u524D\u65E5\u5E38\u4F59\u989D " + money(clubOpCash(s2)) + " + \u5356\u4EBA\u7559\u5B58 " + money(clubSalesCash(s2)) + " \xB7 \u53EF\u81EA\u7531\u652F\u914D " + money(spendableCash(s2)) + "\uFF08\u5DF2\u7559\u53D1\u85AA\u9884\u7559 " + money(calcPayrollReserve(s2)) + "\uFF09</small></p>" + (q.reason ? '<p class="warn">' + esc(q.reason) + "</p>" : btn("send/" + action + "/" + id2 + "/" + out, "\u786E\u8BA4\u4E00\u53E3\u4EF7\u6210\u4EA4 \u2192", "primary"));
}
function staffPoolModal(s2, roleIdx) {
  let roleName = STAFF_TITLES[roleIdx] || "\u804C\u5458", rows = (s2.world.staffPool || []).map((id2) => s2.world.people[id2]).filter((p) => p && p.job === "staff" && p.role === roleIdx && p.club == null).sort((a, b) => (isFormerPlayer(s2, b.id) ? 100 : 0) + b.level * 10 + (b.fame || 0) - ((isFormerPlayer(s2, a.id) ? 100 : 0) + a.level * 10 + (a.fame || 0))).map((p) => {
    let av = p.portrait ? '<canvas class="saka-avatar" width="112" height="112" data-head="' + esc(p.portrait) + '" aria-hidden="true"></canvas>' : '<span class="saka-avatar-fallback staff" aria-hidden="true">' + esc((p.name || "?").slice(0, 1)) + "</span>", cost = staffHireCost(p), wk = staffWeeklyWage(p), stNum = staffTier(p), tm = TRAIT_META[p.trait], canHire = !s2.draft.active && spendableCash(s2) >= cost;
    return '<div class="pool-cand">' + av + '<div class="pool-cand-body"><div class="buzz-head"><span>' + reportLink(s2, p.id) + jianghuBadges(s2, p.id) + "</span><small>\u6C34\u5E73 " + p.level + ' \xB7 <span class="tier-chip t' + stNum + '">' + staffTierLabel(p) + "</span> " + money(wk) + "/\u8F6E \xB7 \u5A01\u671B " + fmtPrestige(p.fame) + "</small></div><small>" + esc(originSummary(p)) + "</small>" + honourPillsHtml(p) + (tm ? "<p><b>" + esc(tm[0]) + "</b> \u2014 " + esc(tm[1]) + "</p>" : "") + '<div class="actions">' + btn("hireStaff/" + roleIdx + "/" + p.id, "\u8058\u4EFB\uFF08" + money(cost) + "\uFF09", "primary", canHire ? "" : "disabled") + "</div></div></div>";
  }).join("");
  return '<div class="line"><small>\u6C5F\u6E56\u5F85\u8058\u6C60 \xB7 ' + esc(roleName) + "</small>" + btn("close", "\u5173\u95ED \xD7") + "</div><h3>\u9009\u62E9\u63A5\u4EFB\u300C" + esc(roleName) + "\u300D\u7684\u4EBA\u9009</h3><p><small>\u5F53\u524D\u53EF\u81EA\u7531\u652F\u914D\u8D44\u91D1 " + money(spendableCash(s2)) + "\uFF08\u65E5\u5E38 " + money(clubOpCash(s2)) + " + \u7559\u5B58 " + money(clubSalesCash(s2)) + "\uFF09\u3002\u539F\u804C\u5458\u5378\u4EFB\u540E\u4F1A\u8FDB\u5165\u5F85\u8058\u6C60\uFF0C\u4ECD\u53EF\u80FD\u88AB\u5176\u4ED6\u4FF1\u4E50\u90E8\u8058\u8D70\u6216\u8DE8\u754C\u8F6C\u884C\u3002</small></p>" + (rows ? '<div class="pool-list">' + rows + "</div>" : "<p>\u6682\u65E0\u5F85\u8058\u4EBA\u9009\u3002</p>");
}
function ceremonyModal(s2) {
  let c = s2?.ceremonies?.[0];
  if (!c) return "";
  let avatarFor = (uid, ch = "\u2605") => {
    let p = uid ? s2.world.people[uid] : null;
    return p?.portrait ? '<canvas class="saka-avatar gold" width="112" height="112" data-head="' + esc(p.portrait) + '" aria-hidden="true"></canvas>' : '<span class="saka-avatar-fallback staff" aria-hidden="true">' + esc(ch) + "</span>";
  };
  if (c.kind === "record")
    return '<dialog id="ceremony-modal" class="ceremony-dialog record-ceremony" aria-label="\u6253\u7834\u961F\u53F2\u7EAA\u5F55"><div class="ceremony-dialog"><div class="ceremony-kicker">\u{1F389} \u6253\u7834\u961F\u53F2\u91CC\u7A0B\u7891 \xB7 ' + CLUBS[c.club] + "</div><h2>" + esc(c.recTitle) + '</h2><div class="record-hero">' + avatarFor(c.holderUid, "\u{1F3C6}") + '<div><div class="record-val">' + esc(c.newVal) + "</div><b>" + esc(c.holderName) + "</b><br><small>\u539F\u7EAA\u5F55\uFF1A" + esc(c.prevVal) + "</small></div></div><p>" + esc(c.headline) + '</p><div class="ceremony-foot">' + btn("ackCeremony", "\u8F7D\u5165\u961F\u53F2\u8363\u8A89\u518C \u2192", "primary") + "</div></div></dialog>";
  let awards = (c.awards || []).map((a) => '<div class="gala-card' + (a.club === s2.club ? " mine" : "") + '">' + avatarFor(a.uid, "\u2605") + "<small>" + esc(a.label) + "</small><b>" + esc(a.name) + "</b><span>" + CLUBS[a.club] + " \xB7 " + esc(a.detail) + "</span></div>").join(""), xi = c.bestXI || [], myXiCount = xi.filter((x) => x.club === s2.club).length, lineHtml = (g, label2) => {
    let list3 = xi.filter((x) => x.posGroup === g);
    return list3.length ? '<div class="xi-line" aria-label="' + label2 + '">' + list3.map((x) => '<div class="xi-pill' + (x.club === s2.club ? " mine" : "") + '">' + avatarFor(x.uid, label2.slice(0, 1)) + "<div><b>" + esc(x.name) + "</b><small>" + CLUBS[x.club] + " \xB7 " + esc(x.roleLabel) + "</small></div></div>").join("") + "</div>" : "";
  };
  return '<dialog id="ceremony-modal" class="ceremony-dialog gala-ceremony" aria-label="\u5E74\u5EA6\u9881\u5956\u76DB\u5178"><div class="ceremony-dialog"><div><div class="ceremony-kicker">\u{1F3C6} \u7B2C ' + c.season + ' \u8D5B\u5B63 \xB7 \u8DB3\u575B\u5E74\u5EA6\u9881\u5956\u76DB\u5178</div><h2>\u8363\u8000\u4E4B\u591C \xB7 \u7FA4\u661F\u52A0\u5195</h2></div><div class="gala-ribbon"><span>\u8054\u8D5B\u51A0\u519B\uFF1A<b>' + CLUBS[c.leagueChamp] + "</b></span><span>\u676F\u8D5B\u51A0\u519B\uFF1A<b>" + CLUBS[c.cupChamp] + "</b></span><span>\u6700\u4F73\u4E3B\u5E05\uFF1A<b>" + esc(c.bestCoachName) + "\uFF08" + CLUBS[c.bestCoachClub] + '\uFF09</b></span></div><div class="gala-awards">' + awards + "</div>" + (xi.length ? '<div class="gala-xi"><div class="gala-xi-head"><b>\u8D5B\u5B63\u6700\u4F73\u9635\u5BB9\uFF0811 \u4EBA \xB7 4-3-3\uFF09</b><small>\u672C\u961F\u5165\u9009 ' + myXiCount + " \u4EBA</small></div>" + lineHtml(3, "\u524D\u950B") + lineHtml(2, "\u4E2D\u573A") + lineHtml(1, "\u540E\u536B") + lineHtml(0, "\u95E8\u5C06") + "</div>" : "") + '<div class="ceremony-foot">' + btn("ackCeremony", "\u6536\u5165\u8363\u8A89\u6BBF\u5802 \u2192", "primary") + "</div></div></dialog>";
}
function board(s2) {
  let t = club(s2), heat = t.fanHeat ?? 60, stars = "\u2605".repeat(clamp(Math.round(heat / 20), 1, 5)), sp = t.sponsor ? sponsorQuote(t.sponsor, heat, t) : null, opNow = clubOpCash(s2), salesNow = clubSalesCash(s2), spendNow = spendableCash(s2), reserveNow = calcPayrollReserve(s2), baseP = t.basePool || clubBasePoolFixed(t), midP = t.midPool || Math.round(LEAGUE_MID_POOL / 10), totalPool = baseP + midP, midPct = (midP * 100 / LEAGUE_MID_POOL).toFixed(1), baseBarPct = Math.round(baseP / Math.max(1, totalPool) * 100), paidPool = (t.basePaid || 0) + (t.midPaid || 0), remPool = Math.max(0, totalPool - paidPool), led = summarizeLedger(t), staffHtml = t.staff.map((m, i) => {
    let mp = s2.world.people[m.id] || m, av = mp.portrait ? '<canvas class="saka-avatar" width="112" height="112" data-head="' + esc(mp.portrait) + '" aria-hidden="true"></canvas>' : '<span class="saka-avatar-fallback staff" aria-hidden="true">' + esc((mp.name || "?").slice(0, 1)) + "</span>", tm = TRAIT_META[mp.trait], orig = originSummary(mp), stNum = staffTier(mp);
    return '<article><div class="staff-head">' + av + "<div><small>" + staffRoles[i][0] + "\u3000/\u3000\u6C34\u5E73 " + mp.level + ' \xB7 <span class="tier-chip t' + stNum + '">' + staffTierLabel(mp) + "</span> " + money(staffWeeklyWage(mp)) + "/\u8F6E" + (tm ? " \xB7 " + esc(tm[0]) : "") + "</small><h3>" + reportLink(s2, mp.id) + jianghuBadges(s2, mp.id) + "</h3>" + (orig ? "<small>" + esc(orig) + "</small>" : "") + "</div></div>" + honourPillsHtml(mp) + "<p>" + staffRoles[i][1] + (tm ? "\uFF08" + esc(tm[1]) + "\uFF09" : "") + '</p><div class="actions">' + btn("staffPool/" + i, "\u9009\u8058\u6C5F\u6E56\u4EBA\u9009", "primary") + btn("intent/upgrade/" + mp.id, "\u8FDB\u4FEE\u5347\u7EA7") + btn("intent/retain/" + mp.id, "\u786E\u8BA4\u7559\u4EFB") + "</div></article>";
  }).join(""), leaguePoolRows = '<div class="pool-table-mini"><div class="pool-table-row head"><span>\u4FF1\u4E50\u90E8</span><span>\u57FA\u672C\u76D8</span><span>\u4E2D\u95F4\u76D8\uFF08\u4EFD\u989D\uFF09</span><span>\u672C\u5B63\u603B\u76D8</span></div>' + s2.world.clubs.slice().sort((a, b) => (b.basePool || 0) + (b.midPool || 0) - ((a.basePool || 0) + (a.midPool || 0))).map((c) => {
    let bp = c.basePool || clubBasePoolFixed(c), mp = c.midPool || Math.round(LEAGUE_MID_POOL / 10), pct = (mp * 100 / LEAGUE_MID_POOL).toFixed(1);
    return '<div class="pool-table-row' + (c.id === s2.club ? " mine" : "") + '"><b>' + CLUBS[c.id] + "</b><span>" + money(bp) + "</span><span>" + money(mp) + " (" + pct + "%)</span><b>" + money(bp + mp) + "</b></div>";
  }).join("") + "</div>", fiscalHtml = t.lastFiscalClose ? '<div class="fiscal-note">\u4E0A\u5B63\u8D22\u5E74\u7ED3\u8D26\uFF08\u7B2C ' + t.lastFiscalClose.season + " \u5B63\uFF09\uFF1A\u65E5\u5E38\u672A\u7528\u4F59\u989D <b>" + money(t.lastFiscalClose.clearedOp) + "</b> \u5DF2\u4E0A\u7F34\u80A1\u4E1C\u6E05\u96F6\uFF1B\u5356\u4EBA\u7559\u5B58\u7ED3\u8F6C <b>" + money(t.lastFiscalClose.keptSales) + "</b>" + (t.lastFiscalClose.excessSales > 0 ? "\uFF08\u8D85 2,500 \u4E07\u4E0A\u9650\u90E8\u5206 " + money(t.lastFiscalClose.excessSales) + " \u5F52\u80A1\u4E1C\u5206\u7EA2\uFF09" : "") + "\u3002</div>" : '<div class="fiscal-note">\u8D22\u5E74\u96F6\u901A\u80C0\u89C4\u5219\uFF1A\u8054\u8D5B\u6BCF\u5B63\u603B\u5546\u4E1A\u6C60\u6052\u5B9A 2.8 \u4EBF\u7EDD\u4E0D\u5370\u949E\uFF1B\u5B63\u672B\u672A\u82B1\u5B8C\u7684<b>\u65E5\u5E38\u4F59\u989D</b>\u6E05\u96F6\u4E0A\u7F34\u80A1\u4E1C\uFF0C\u4EC5<b>\u5356\u4EBA\u8F6C\u4F1A\u8D39</b>\u8FDB\u7559\u5B58\u4E13\u6237\u53EF\u8DE8\u5B63\u7ED3\u8F6C\uFF08\u4E0A\u9650 2,500 \u4E07\uFF0C\u4E70\u4EBA/\u517B\u4EBA\u4F18\u5148\u6263\u9664\uFF09\u3002</div>', poolBox = '<div class="pool-summary-box"><div class="line"><b>\u672C\u5B63\u56FA\u5B9A\u5546\u4E1A\u5927\u76D8\uFF1A' + money(totalPool) + "</b><small>\u5DF2\u5230\u8D26 " + money(paidPool) + " \xB7 \u5F85\u6309\u8F6E\u62E8\u4ED8 " + money(remPool) + '</small></div><div class="pool-bar" aria-label="\u57FA\u672C\u76D8\u4E0E\u4E2D\u95F4\u76D8\u5360\u6BD4"><div class="base-seg" style="width:' + baseBarPct + '%"></div><div class="mid-seg" style="width:' + (100 - baseBarPct) + '%"></div></div><div class="pool-legend"><span><i class="base"></i>\u6B7B\u5FE0\u57FA\u672C\u76D8 <b>' + money(baseP) + '</b>\uFF08\u6C38\u4E0D\u6D41\u5931\uFF09</span><span><i class="mid"></i>\u8054\u8D5B\u4E2D\u95F4\u76D8 <b>' + money(midP) + "</b>\uFF08\u5360 1.2 \u4EBF\u7684 " + midPct + "%\uFF0C\u8303\u56F4 4%\u201318%\uFF09</span></div>" + fiscalHtml + "<details><summary>\u67E5\u770B\u5168\u8054\u76DF 10 \u961F\u672C\u5B63\u5546\u4E1A\u5927\u76D8\u5206\u914D\uFF08\u603B\u76D8\u6052\u5B9A " + money(LEAGUE_TOTAL_POOL) + "\uFF09</summary>" + leaguePoolRows + "</details></div>", defPts = Math.min(10, previewBoardInject(s2, 10).maxPoints || 0), pvInj = previewBoardInject(s2, defPts), injectHtml = '<div class="inject-box"><div class="line"><b>\u80A1\u4E1C\u672C\u5B63\u5A01\u671B\u52A0\u62E8\uFF08\u5A01\u671B\u6ED1\u6746\uFF09</b><small>\u672C\u5B63\u989D\u5EA6\u5DF2\u7528 ' + money(pvInj.used) + " / \u4E0A\u9650 " + money(pvInj.cap) + "</small></div><p><small>\u5A01\u671B\u4E13\u7528\u4E8E\u5411\u80A1\u4E1C\u4E89\u53D6\u672C\u5B63\u5E94\u6025\u52A0\u62E8\uFF0C\u8D44\u91D1\u5212\u5165<b>\u672C\u5B63\u65E5\u5E38\u4F59\u989D</b>\uFF08\u5B63\u672B\u672A\u7528\u5B8C\u540C\u65E5\u5E38\u4F59\u989D\u6E05\u96F6\uFF0C\u7EDD\u4E0D\u9020\u6210\u957F\u671F\u901A\u80C0\uFF09\u3002\u989D\u5EA6\u7531\u7403\u5E02\u70ED\u5EA6\uFF08" + heat + "\uFF09\u4E0E\u8003\u6838\u7CFB\u6570\uFF08" + (t.boardFactor || 100) + "%\uFF09\u6838\u5B9A\u3002</small></p>" + (pvInj.remCap > 0 && s2.points > 0 ? '<div class="line"><span>\u6295\u5165\u672C\u5B63\u5A01\u671B\uFF1A<b id="inject-pts-label">' + fmt(pvInj.points) + "</b> / " + fmt(s2.points) + ' \u70B9</span><span>\u7ACB\u5373\u62E8\u5165\u65E5\u5E38\u4F59\u989D\uFF1A<b id="inject-amt-label">' + money(pvInj.amount) + '</b></span></div><input id="inject-points" aria-label="\u7533\u8BF7\u672C\u5B63\u80A1\u4E1C\u52A0\u62E8\u5A01\u671B\u70B9" type="range" min="0" max="' + pvInj.maxPoints + '" value="' + pvInj.points + '"><div class="actions"><button type="button" id="inject-submit" class="primary" data-do="boardInject"' + (pvInj.amount <= 0 ? " disabled" : "") + ">\u786E\u8BA4\u8BF4\u670D\u80A1\u4E1C\u672C\u5B63\u52A0\u62E8 \u2192</button></div>" : "<p><small>" + (pvInj.remCap <= 0 ? "\u672C\u5B63\u80A1\u4E1C\u52A0\u62E8\u989D\u5EA6\u5DF2\u5168\u90E8\u7528\u5B8C\uFF0C\u4E0B\u5B63\u6309\u6218\u7EE9\u4E0E\u7403\u5E02\u5237\u65B0\u3002" : "\u672C\u5B63\u53EF\u7528\u5A01\u671B\u70B9\u5DF2\u7528\u5B8C\u3002") + "</small></p>") + "</div>", inCats = ["base_pool", "mid_pool", "transfer_in", "inject", "sponsor", "prize", "broadcast", "gate", "other_in"], outCats = ["wage_player", "wage_staff", "transfer_out", "buyout", "staff_ops", "focus", "other_out"], inRows = inCats.filter((k) => led.inc[k] > 0 || ["base_pool", "mid_pool", "transfer_in", "inject"].includes(k)).map((k) => '<div class="ledger-row"><span>' + LEDGER_CATS[k].label + "</span><b>+" + money(led.inc[k] || 0) + "</b></div>").join(""), outRows = outCats.filter((k) => led.exp[k] > 0 || ["wage_player", "wage_staff", "transfer_out", "buyout", "focus"].includes(k)).map((k) => '<div class="ledger-row"><span>' + LEDGER_CATS[k].label + "</span><b>\u2212" + money(led.exp[k] || 0) + "</b></div>").join(""), feedRows = (t.ledger || []).slice(-20).reverse().map((r) => '<div class="ledger-feed-row"><span>' + dateLabel(s2, r.day).slice(5) + " \xB7 " + esc(r.reason) + '</span><b class="' + (r.amount >= 0 ? "in" : "out") + '">' + (r.amount >= 0 ? "+" : "\u2212") + money(Math.abs(r.amount)) + "</b></div>").join(""), ledgerCard = card(
    "\u672C\u5B63\u771F\u5B9E\u8D22\u52A1\u6536\u652F\u8D26\u672C\uFF08\u96F6\u865A\u7A7A \xB7 \u7EDD\u4E0D\u6B20\u503A \xB7 \u9884\u7559\u53D1\u85AA " + money(reserveNow) + "\uFF09",
    '<div class="ledger-cols"><div class="ledger-col"><h4>\u5B9E\u6536\u8FDB\u8D26</h4>' + inRows + '<div class="ledger-row total"><span>\u672C\u5B63\u603B\u6536\u5165</span><b>+' + money(led.totalIn) + '</b></div></div><div class="ledger-col out"><h4>\u5B9E\u6263\u652F\u51FA</h4>' + outRows + '<div class="ledger-row total"><span>\u672C\u5B63\u603B\u652F\u51FA</span><b>\u2212' + money(led.totalOut) + "</b></div></div></div><details><summary>\u67E5\u770B\u6700\u8FD1 " + (t.ledger?.length || 0) + ' \u7B14\u771F\u5B9E\u8D44\u91D1\u6D41\u6C34</summary><div class="ledger-feed">' + (feedRows || "<p>\u5C1A\u65E0\u6D41\u6C34\u8BB0\u5F55</p>") + "</div></details>"
  );
  return '<div class="metrics">' + [
    ["\u672C\u5B63\u56FA\u5B9A\u5927\u76D8\uFF08\u57FA+\u4E2D " + midPct + "%\uFF09", money(totalPool)],
    ["\u5F53\u524D\u53EF\u81EA\u7531\u652F\u914D", money(spendNow)],
    ["\u8DE8\u5B63\u5356\u4EBA\u7559\u5B58\uFF08\u4E0A\u9650 2,500 \u4E07\uFF09", money(salesNow)],
    ["\u672C\u5B63\u65E5\u5E38\u4F59\u989D\uFF08\u5B63\u672B\u6E05\u96F6\uFF09", money(opNow)]
  ].map(([a, b]) => "<div><small>" + a + "</small><b>" + b + "</b></div>").join("") + '</div><div class="cols"><div>' + card(
    "\u4FF1\u4E50\u90E8\u7ECF\u8425 \xB7 \u56FA\u5B9A\u5927\u76D8\u4E0E\u80A1\u4E1C\u52A0\u62E8",
    "<p>\u7403\u5E02\u70ED\u5EA6 <b>" + stars + " \xB7 " + heat + "</b> \xB7 \u672C\u5B63\u5E38\u89C4\u76EE\u6807\uFF1A\u8054\u8D5B\u524D <b>" + t.target + "</b> \u540D\uFF08\u8003\u6838\u7CFB\u6570 <b>" + (t.boardFactor || 100) + "%</b>\uFF09\u3002\u751F\u6DAF\u603B\u5A01\u671B <b>" + fmtPrestige(s2.manager.prestige) + "</b>\uFF0C\u672C\u5B63\u53EF\u7528\u5A01\u671B\u70B9 <b>" + fmt(s2.points) + " / " + fmt(s2.allowance) + "</b>\u3002</p><p>\u8D5E\u52A9\u7B56\u7565\uFF1A<b>" + esc(sp ? sp.label : "\u5F85\u7B7E\u7EA6") + "</b>" + (sp ? "\uFF08" + esc(sp.desc) + "\uFF09" : "\uFF08\u51B3\u5B9A\u9996\u671F\u5927\u76D8\u62E8\u4ED8\u6BD4\u4F8B\u4E0E\u4E0B\u5B63\u4E2D\u95F4\u76D8\u6743\u91CD\uFF0C\u7EDD\u4E0D\u51ED\u7A7A\u5370\u94B1\uFF09") + "</p>" + poolBox + injectHtml + '<div class="rep-pills"><small>\u6C5F\u6E56\u53E3\u7891\uFF1A</small>' + repLabels(s2).map((x) => "<span>" + esc(x) + "</span>").join("") + '</div><div class="actions">' + btn("go/team", "\u9635\u5BB9\u4E0E\u6302\u724C") + btn("go/market", "\u5F15\u63F4\u4E0E\u62A5\u4EF7") + btn("go/boss", "\u6C5F\u6E56\u8C31") + "</div>"
  ) + ledgerCard + "</div><div>" + card("\u4FF1\u4E50\u90E8\u804C\u5458\uFF08\u7EDF\u4E00\u4E09\u6863\u56FA\u5B9A\u5468\u85AA\uFF1A5 / 2.5 / 1 \u4E07\uFF09", staffHtml) + card("\u672C\u5B63\u8F6C\u4F1A\u4E0E\u8D22\u52A1\u8BB0\u5F55", s2.requests.slice().reverse().map((q) => "<article><small>" + dateLabel(s2, q.day) + (q.points ? " \xB7 \u5A01\u671B " + fmt(q.points) + " \u70B9" : "") + (q.amount ? " \xB7 " + money(q.amount) : "") + "</small><h4>" + esc(q.title) + "</h4><p>" + esc(q.detail) + "</p></article>").join("") || "<p>\u5C1A\u672A\u529E\u7406\u8D22\u52A1\u6216\u8F6C\u4F1A\u4E8B\u9879</p>") + "</div></div>";
}
function honours(s2, state = {}) {
  let c = s2.manager, stints = c.stints || [], w = s2.world, t = club(s2), sub = state.jianghuTab || "all", rankData = buildJianghuRanking(s2), formerCount = (s2.life?.everCoached || []).filter((id2) => !t.shirts.includes(id2)).length, warmCount = Object.keys(w.bonds || {}).filter((k) => k.includes(w.managerId) && w.bonds[k] >= 65).length, metrics = '<div class="metrics jh-metrics">' + [
    ["\u6211\u7684\u6C5F\u6E56\u5730\u4F4D", "\u7B2C " + rankData.myRank + " \u4F4D", fameTitle(rankData.myEntry?.p)],
    ["\u751F\u6DAF\u603B\u5A01\u671B", fmtPrestige(c.prestige), "\u672C\u5B63\u53EF\u7528 " + fmt(s2.points) + " / " + fmt(s2.allowance)],
    ["\u65E7\u90E8\u4E0E\u6C5F\u6E56\u719F\u4EBA", formerCount + " \u65E7\u90E8", "\u6C5F\u6E56\u4EA4\u60C5 " + warmCount + " \u4EBA"],
    ["\u89E3\u8BF4\u4E0E\u5F85\u8058\u6C60", (w.pundits?.length || 0) + " \u540D\u5634", "\u5F85\u8058\u4E13\u624D " + (w.staffPool?.length || 0) + " \u4EBA"]
  ].map(([a, b, subText]) => "<div><small>" + a + "</small><b>" + b + '</b><small class="jh-msub">' + esc(subText) + "</small></div>").join("") + "</div>", tabs = '<div class="jh-tabs">' + btn("jianghuTab/all", "\u8DB3\u575B\u540D\u671B\u603B\u8C31", sub === "all" ? "primary" : "") + btn("jianghuTab/circle", "\u89E3\u8BF4\u5E2D\u4E0E\u540D\u533B\u540D\u52A9", sub === "circle" ? "primary" : "") + btn("jianghuTab/mine", "\u6267\u6559\u5C65\u5386\u4E0E\u961F\u53F2\u529F\u52CB", sub === "mine" ? "primary" : "") + "</div>";
  if (sub === "circle") {
    let pundits = (w.pundits || []).map((id2) => w.people[id2]).filter((p) => p?.job === "pundit").map((p) => {
      let av = p.portrait ? '<canvas class="saka-avatar" width="112" height="112" data-head="' + esc(p.portrait) + '" aria-hidden="true"></canvas>' : '<span class="saka-avatar-fallback fan" aria-hidden="true">\u8BC4</span>', rel = showBond2(bond(s2, p.id, w.managerId)), stance = rel >= 1 ? "\u529B\u633A\u62A4\u77ED\uFF08+" + rel + "\uFF09" : rel <= -1 ? "\u6BD2\u820C\u9488\u950B\uFF08" + rel + "\uFF09" : "\u5BA2\u89C2\u4E2D\u7ACB";
      return '<div class="fame-row">' + av + '<div class="fame-body">' + reportLink(s2, p.id) + jianghuBadges(s2, p.id) + "<small>" + esc(originSummary(p)) + " \xB7 " + stance + "</small>" + honourPillsHtml(p) + '</div><div class="fame-score"><b>' + fmtPrestige(p.fame) + "</b><small>" + esc(fameTitle(p)) + "</small></div></div>";
    }).join(""), topStaff = [
      ...t.staff.map((m) => ({ p: w.people[m.id] || m, tag: t.name + "\u5728\u4EFB" })),
      ...(w.staffPool || []).map((id2) => w.people[id2]).filter((p) => p?.job === "staff").sort((a, b) => (b.origin === "player" ? 30 : 0) + b.level * 10 - (a.origin === "player" ? 30 : 0) - a.level * 10).slice(0, 10).map((p) => ({ p, tag: "\u5F85\u8058" }))
    ].map(({ p, tag }) => {
      let av = p.portrait ? '<canvas class="saka-avatar" width="112" height="112" data-head="' + esc(p.portrait) + '" aria-hidden="true"></canvas>' : '<span class="saka-avatar-fallback staff" aria-hidden="true">' + esc((p.name || "?").slice(0, 1)) + "</span>", tm = TRAIT_META[p.trait];
      return '<div class="fame-row">' + av + '<div class="fame-body">' + reportLink(s2, p.id) + jianghuBadges(s2, p.id) + "<small>" + esc(tag) + " \xB7 " + esc(STAFF_TITLES[p.role] || "\u804C\u5458") + " \u6C34\u5E73 " + p.level + (tm ? " \xB7 " + esc(tm[0]) : "") + "</small><small>" + esc(originSummary(p)) + '</small></div><div class="fame-score"><b>' + fmtPrestige(p.fame) + "</b><small>" + esc(fameTitle(p)) + "</small></div></div>";
    }).join("");
    return metrics + tabs + '<div class="cols"><div>' + card("\u7535\u89C6\u89E3\u8BF4\u8BC4\u8BBA\u5E2D\uFF08\u6BCF\u5468\u8D5B\u540E\u53D1\u58F0\uFF09", '<div class="fame-list">' + pundits + "</div>") + "</div><div>" + card("\u540D\u533B\u3001\u52A9\u6559\u4E0E\u804C\u4E1A\u7ECF\u7406\u4EBA", '<div class="fame-list">' + topStaff + "</div>", btn("go/board", "\u8463\u4E8B\u4F1A\u9009\u8058 \u2192", "link")) + "</div></div>";
  }
  if (sub === "mine") {
    let stintRows = ["<article><small>\u7B2C " + (stints.length ? stints.at(-1).to + 1 : 1) + " \u5B63\u8D77 \xB7 \u6267\u6559\u4E2D\uFF08\u5DF2\u8FDE\u7EED " + (c.clubStreak || 0) + " \u5B63\uFF09</small><h4>" + CLUBS[s2.club] + "</h4><p>\u5F53\u524D\u7403\u5E02\u70ED\u5EA6 " + (t.fanHeat ?? 60) + "</p></article>", ...stints.slice().reverse().map((x) => "<article><small>\u7B2C " + x.from + "\u2013" + x.to + " \u5B63</small><h4>" + CLUBS[x.club] + "</h4><p>" + esc(x.reason) + "</p></article>")].join(""), legRows = (t.legends || []).map((l) => '<div class="fame-row">' + (l.portrait ? '<canvas class="saka-avatar" width="112" height="112" data-head="' + esc(l.portrait) + '" aria-hidden="true"></canvas>' : '<span class="saka-avatar-fallback staff" aria-hidden="true">' + esc((l.name || "?").slice(0, 1)) + "</span>") + '<div class="fame-body">' + reportLink(s2, l.id) + "<small>" + esc(l.pos) + " \xB7 \u7B2C " + l.retired + " \u5B63\u8363\u4F11 \xB7 " + l.apps + " \u573A " + l.goals + " \u7403</small>" + (l.honours ? '<small class="gold">' + esc(l.honours) + "</small>" : "") + "</div></div>").join(""), rec = t.records, recHtml = rec ? '<div class="record-list"><div class="record-item"><div><small>\u961F\u53F2\u603B\u5C04\u624B\u738B</small>' + esc(rec.topGoals.name) + "\uFF08\u7B2C " + rec.topGoals.season + " \u5B63\uFF09</div><b>" + rec.topGoals.val + ' \u7403</b></div><div class="record-item"><div><small>\u961F\u53F2\u603B\u51FA\u573A\u738B</small>' + esc(rec.topApps.name) + "\uFF08\u7B2C " + rec.topApps.season + " \u5B63\uFF09</div><b>" + rec.topApps.val + ' \u573A</b></div><div class="record-item"><div><small>\u5355\u5B63\u4E2A\u4EBA\u6700\u9AD8\u8FDB\u7403</small>' + esc(rec.seasonGoals.name) + "\uFF08\u7B2C " + rec.seasonGoals.season + " \u5B63\uFF09</div><b>" + rec.seasonGoals.val + ' \u7403</b></div><div class="record-item"><div><small>\u961F\u53F2\u6700\u5927\u6BD4\u5206\u80DC\u5229</small>\u5BF9 ' + esc(rec.biggestWin.opp) + "\uFF08\u7B2C " + rec.biggestWin.season + " \u5B63\uFF09</div><b>" + esc(rec.biggestWin.score) + '</b></div><div class="record-item"><div><small>\u6700\u957F\u8054\u8D5B\u8FDE\u80DC</small>\u7B2C ' + rec.winStreak.season + " \u5B63</div><b>" + rec.winStreak.val + " \u8FDE\u80DC</b></div></div>" : "";
    return metrics + tabs + '<div class="cols"><div>' + card("\u6267\u6559\u5927\u4E8B\u8BB0", c.journal.slice().reverse().map((q) => "<article><small>\u7B2C " + q.season + " \u5B63</small><h4>" + esc(events[q.id]?.[0]) + "</h4><p>" + esc(q.detail) + "</p></article>").join("") || "<p>\u91CD\u8981\u65F6\u523B\u4F1A\u8BB0\u5728\u8FD9\u91CC\u3002</p>") + card("\u6267\u6559\u8DB3\u8FF9", stintRows) + card("\u672C\u961F\u529F\u52CB\u540D\u4EBA\u5802", legRows ? '<div class="fame-list">' + legRows + "</div>" : "<p>\u529F\u52CB\u8001\u5C06\u9000\u5F79\u540E\u5C06\u523B\u540D\u4E8E\u6B64\u3002</p>") + "</div><div>" + card("\u672C\u961F\u961F\u53F2\u4E94\u5927\u7EAA\u5F55", recHtml) + card("\u91CC\u7A0B\u7891\u5A01\u671B\uFF08\u603B\u5A01\u671B " + fmtPrestige(c.prestige) + " \xB7 \u65E0\u9650\u7D2F\u52A0\uFF09", "<p>\u6BCF\u5B63\u53EF\u7528\u5A01\u671B\u70B9\u5C01\u9876 10.0\uFF08\u4E13\u7528\u4E8E\u5411\u80A1\u4E1C\u7533\u8BF7\u672C\u5B63\u5E94\u6025\u52A0\u62E8\uFF09\uFF1B\u540C\u4E00\u961F\u6BCF\u8FDE\u7EED\u6267\u6559\u6EE1 3 \u5B63\u989D\u5916 +0.4 \u5A01\u671B\uFF0C\u593A\u51A0/\u536B\u5195/\u5E26\u51FA\u5927\u5956\u4E0E\u6700\u4F73\u9635\u5BB9\u5747\u53EF\u6301\u7EED\u53E0\u52A0\u3002</p>" + Object.entries(events).map(([id2, [title, n]]) => "<p>" + title + "\u3000" + (c.awards.some((a) => a.id === id2) ? "\u5DF2\u8FBE\u6210" : "+" + fmt(n)) + "</p>").join("")) + "</div></div>";
  }
  let listRows = rankData.list.slice(0, 40).map((item, idx) => {
    let p = item.p, isMe = item.id === w.managerId, av = p.portrait ? '<canvas class="saka-avatar" width="112" height="112" data-head="' + esc(p.portrait) + '" aria-hidden="true"></canvas>' : '<span class="saka-avatar-fallback staff" aria-hidden="true">' + esc((p.name || "?").slice(0, 1)) + "</span>";
    return '<div class="fame-row' + (isMe ? " me" : "") + '"><span class="fame-rank">' + (idx + 1) + "</span>" + av + '<div class="fame-body"><div class="buzz-head"><span>' + reportLink(s2, item.id) + (isMe ? "" : " " + jianghuBadges(s2, item.id)) + "</span><small>" + esc(item.roleLabel) + "</small></div>" + (item.origin ? "<small>" + esc(item.origin) + "</small>" : "") + honourPillsHtml(p) + '</div><div class="fame-score"><b>' + fmtPrestige(item.fame) + "</b><small>" + esc(fameTitle(p)) + "</small></div></div>";
  }).join("");
  return metrics + tabs + card("\u8DB3\u575B\u540D\u671B\u603B\u8C31\uFF08\u6CF0\u6597\u3001\u73B0\u5F79\u540D\u5E05\u3001\u540D\u5634\u3001\u540D\u5C06\u3001\u540D\u533B\u540D\u52A9\u540C\u699C \xB7 \u5A01\u671B\u65E0\u9650\u7D2F\u52A0\uFF09", '<p><small>\u4EFB\u4F55\u4EBA\u9000\u5F79\u540E\u90FD\u80FD\u8DE8\u754C\u53D1\u5149\u53D1\u70ED\u751A\u81F3\u591A\u6B21\u8F6C\u884C\uFF0C\u800C\u73A9\u5BB6\u59CB\u7EC8\u6267\u638C\u4E3B\u5E05\u6559\u97AD\u3002\u70B9\u51FB\u4EFB\u610F\u59D3\u540D\u53EF\u67E5\u770B\u4ED6\u7684\u4E00\u751F\u8DE8\u754C\u8F68\u8FF9\u3002</small></p><div class="fame-list">' + listRows + "</div>");
}
function logView(s2, state) {
  let buzz = (s2.buzz || []).map((b) => {
    let p = b.uid ? s2.world.people[b.uid] : null, av = p?.portrait ? '<canvas class="saka-avatar" width="112" height="112" data-head="' + esc(p.portrait) + '" aria-hidden="true"></canvas>' : '<span class="saka-avatar-fallback ' + (b.kind === "media" ? "staff" : "fan") + '" aria-hidden="true">' + (b.kind === "media" ? "\u5A92" : "\u5708") + "</span>", authorHtml = p ? btn("scout/" + b.uid, esc(b.author), "link") : "<b>" + esc(b.author) + "</b>";
    return '<div class="buzz-item">' + av + '<div class="buzz-body"><div class="buzz-head">' + authorHtml + "<small>" + dateLabel(s2, b.day).slice(5) + " \xB7 " + esc(b.tag) + "</small></div><p>" + esc(b.text) + "</p></div></div>";
  }).join("");
  return card("\u7403\u5708\u70ED\u8BAE \xB7 \u5A92\u4F53\u4E0E\u7403\u5458\u793E\u5A92", '<div class="rep-pills"><small>\u6C5F\u6E56\u53E3\u7891\uFF1A</small>' + repLabels(s2).map((x) => "<span>" + esc(x) + "</span>").join("") + "</div>" + (buzz ? '<div class="buzz-list">' + buzz + "</div>" : "<p>\u9996\u8F6E\u8D5B\u540E\u5C06\u5237\u51FA\u8BC4\u8BBA\u5458\u70B9\u8BC4\u4E0E\u5916\u961F\u7403\u5458\u793E\u5A92\u52A8\u6001\u3002</p>")) + card("\u8DB3\u575B\u5B98\u65B9\u52A8\u6001", s2.news.filter((v) => state.newsClub < 0 || state.newsClub === v.c).map((v) => "<article><small>" + dateLabel(s2, v.day) + " \xB7 " + CLUBS[v.c] + " \xB7 " + esc(v.what) + "</small><h4>" + (v.uid && (s2.world.people[v.uid] || s2.world.alumni[v.uid]) ? reportLink(s2, v.uid) : esc(v.name)) + "</h4>" + esc(v.detail) + "</article>").join("") || "<p>\u6682\u65E0\u6D88\u606F</p>", select("newsClub", { "-1": "\u5168\u90E8\u7403\u961F", ...CLUBS }, state.newsClub));
}
function desk(s2) {
  let t = club(s2), q = s2.arcs.find((q2) => !q2.done), offerCard = marketOpen(s2) && s2.offers?.length ? card(
    "\u{1F4E8} \u5F85\u5904\u7406\u8F6C\u4F1A\u62A5\u4EF7\uFF08" + s2.offers.length + " \u4EFD\uFF09",
    "<p>\u6536\u5230\u6765\u81EA " + [...new Set(s2.offers.map((o) => CLUBS[o.buyerClub]))].join("\u3001") + " \u7684\u771F\u5B9E\u8F6C\u4F1A / \u6316\u89D2\u73B0\u91D1\u62A5\u4EF7\uFF08\u6210\u4EA4\u5165\u5356\u4EBA\u7559\u5B58\u4E13\u6237\uFF09\uFF0C\u5173\u7A97\u540E\u5C06\u5931\u6548\u3002</p>",
    btn("go/market", "\u53BB\u5E02\u573A\u7B54\u590D \u2192", "link")
  ) : "";
  if (!q)
    return offerCard + (marketOpen(s2) ? card("\u8F6C\u4F1A\u7A97\u53E3\u5DF2\u5F00", "<p>\u53EF\u81EA\u7531\u652F\u914D " + money(spendableCash(s2)) + "\uFF08\u65E5\u5E38\u4F59\u989D " + money(clubOpCash(s2)) + " + \u5356\u4EBA\u7559\u5B58 " + money(clubSalesCash(s2)) + " \xB7 \u672C\u5B63\u5269\u4F59\u5A01\u671B " + fmt(s2.points) + " \u70B9\uFF09\u3002</p>", btn("go/market", "\u67E5\u770B\u4EBA\u9009", "link")) : "");
  let [a, b] = q.ids.map((id2) => s2.world.people[id2]);
  return offerCard + card("\u66F4\u8863\u5BA4 \xB7 \u7B2C " + q.due + " \u8F6E\u518D\u8C08", '<div class="connections">' + reportLink(s2, a.id) + reportLink(s2, b.id) + "</div><p>" + esc(q.context) + "</p>" + (q.first ? "<p>\u4F60\u9009\u62E9\u4E86 " + esc(s2.inbox.find((x) => x.arc === q.k && !x.back)?.answer) + "</p>" : "") + (q.other && s2.world.free.includes(q.other) ? btn("compare/" + q.other, "\u67E5\u770B " + peopleName(s2, q.other)) : ""));
}
function gameNotes(s2, f) {
  if (!f.lineups) return "";
  let report = f.report, diag = [f.home, f.away].includes(s2.club) ? matchDiagnosis(s2, f, s2.club) : { lines: [], pills: [] }, lg = s2.lastGrowth?.fixtureId === f.id && [f.home, f.away].includes(s2.club) ? s2.lastGrowth : null, growthHtml = "";
  if (lg) {
    let parts = [];
    if (lg.top?.length && parts.push("<div><b>\u5B9E\u6218\u6210\u957F\uFF1A</b>" + lg.top.map((x) => (x.num ? x.num + "\u53F7 " : "") + esc(x.name) + " +" + x.gain + "%\uFF08" + (x.broke ? "\u2605\u7A81\u7834\xB7" + esc(x.detail) : x.xp + "%") + "\uFF09").join(" \xB7 ") + "</div>"), lg.cohesion) {
      let cm = cohesionMeta(lg.cohesion.after);
      parts.push('<div class="coh-line">\u9635\u5BB9\u78E8\u5408\uFF1A' + lg.cohesion.before + "% \u2192 " + lg.cohesion.after + "%\uFF08" + (lg.cohesion.delta >= 0 ? "+" : "") + lg.cohesion.delta + "% \xB7 " + esc(cm.tierLabel) + " \xB7 \u6218\u672F\u843D\u5B9E " + cm.implPct + "%\uFF09</div>");
    }
    parts.length && (growthHtml = '<div class="growth-digest">' + parts.join("") + "</div>");
  }
  let diagHtml = diag.lines.length || growthHtml ? '<div class="match-diag"><small>\u6218\u672F\u8BCA\u65AD</small>' + diag.lines.map((l) => "<p>" + esc(l) + "</p>").join("") + (diag.pills.length ? '<div class="diag-pills">' + diag.pills.map((x) => "<span>" + esc(x) + "</span>").join("") + "</div>" : "") + growthHtml + "</div>" : "", plays = report ? '<div class="plays">' + ["\u5C04\u95E8", "\u5E26\u7403", "\u4F20\u7403"].map((name, i) => {
    let a = report.counts[0][i], b = report.counts[1][i];
    return "<div><span>" + a + "</span><small>" + name + "\u52A8\u4F5C</small><span>" + b + "</span></div>";
  }).join("") + "</div>" + report.goals.map(([r, c, id2, a, b, kind, shirt]) => '<div class="goal-line"><small>\u7B2C ' + r + " \u56DE\u5408</small><b>" + a + " \u2013 " + b + "</b><span>" + CLUBS[c] + "\u3000" + (id2 ? (shirt ? shirt + "\u53F7 " : "") + reportLink(s2, id2) + (kind === "own" ? " \u4E4C\u9F99" : "") : "\u672A\u8BB0\u5F55\u5F97\u5206\u8005") + "</span></div>").join("") : "", legacy = report ? "" : [f.home, f.away].map((c) => {
    let missing = (f.home === c ? f.result.home : f.result.away) - (f.lineups[c] || []).reduce((a, l) => a + l[1], 0);
    return missing > 0 ? "<small>" + CLUBS[c] + " \xB7 \u65E7\u8BB0\u5F55\u6709 " + missing + " \u7403\u672A\u5F52\u5165\u4E2A\u4EBA\u7EDF\u8BA1</small>" : "";
  }).join("");
  return diagHtml + plays + legacy + [f.home, f.away].map((c) => {
    let players = f.lineups[c] || [];
    if (!players.length) return "";
    let lines = players.filter(([, g, a]) => g || a).map(([id2, g, a, shirt]) => (shirt ? shirt + "\u53F7 " : "") + peopleName(s2, id2) + (g ? " " + g + "\u7403" : "") + (a ? " " + a + "\u52A9" : ""));
    return '<div class="squad"><b>' + CLUBS[c] + "</b>\u3000" + lines.join("\u3000") + "<small>" + players.map(([id2, , , shirt]) => (shirt ? shirt + "\u53F7 " : "") + reportLink(s2, id2)).join(" \xB7 ") + "</small></div>";
  }).join("");
}

// src/game/competition/fast.js
function solve(worker, season, week, fixture) {
  return new Promise((resolve, reject) => {
    let finish = (fn, msg) => {
      clearTimeout(timeout2), worker.onerror = worker.onmessage = null, fn(msg);
    }, timeout2 = setTimeout(() => finish(reject, Error("\u5355\u573A\u8BA1\u7B97\u8D85\u65F6\uFF0C\u5DF2\u5B8C\u6210\u7684\u573A\u6B21\u4F1A\u4FDD\u7559\u3002")), 18e4);
    worker.onerror = (e) => finish(reject, Error(e.message || "\u5355\u573A\u8BA1\u7B97\u4E2D\u65AD")), worker.onmessage = (e) => e.data.error ? finish(reject, Error(e.data.error)) : finish(resolve, e.data.result);
    try {
      worker.postMessage({ season, week, fixture });
    } catch (e) {
      finish(reject, e);
    }
  });
}
var storageKey = globalThis.location?.pathname?.includes("/preview/") ? "football-v63-warm-preview" : "football-v63-warm", eligible = (s2, f) => !f.result && f.away !== null && f.home !== s2.club && f.away !== s2.club;
function stamp(s2, w, f) {
  return JSON.stringify([s2.session, s2.season, f.id, ...[f.home, f.away].map((c) => {
    let t = s2.world.clubs[c], ids = [...t.shirts, ...(s2.cover || []).filter((x) => x.c === c).map((x) => x.uid)];
    return [
      c,
      s2.world.people[t.boss].profile,
      t.cohesion ?? 58,
      t.lastFormation ?? null,
      t.lastStarters || null,
      s2.weeks.some((k) => matchDay(k) > matchDay(w) && matchDay(k) - matchDay(w) <= 4 && k.games.some((g) => g.away !== null && [g.home, g.away].includes(c))),
      ids.map((id2) => {
        let p = s2.world.people[id2];
        return [id2, shirtOf2(s2, c, id2), p.special, p.attributes, p.preferences, p.tendency, banById(s2, w.kind, id2), availableEnergyById(s2, w, id2)];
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
function cached(s2, f, w) {
  if (!s2.world.parallel || !eligible(s2, f)) return;
  let c = readCache(), entry = c?.entries?.[f.id];
  if (!(!entry || c.token && c.token !== s2.warmToken || entry.key !== stamp(s2, w, f)))
    return entry.result;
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
function warm(s2, w, token = null) {
  if (!s2?.world.parallel || !w || s2.prepared !== w.kind + "-" + w.round || !s2.session) {
    cancelWarm();
    return;
  }
  let jobs = w.games.filter((f) => eligible(s2, f)), keys2 = jobs.map((f) => stamp(s2, w, f)), version = JSON.stringify([token, keys2]);
  if (work?.version === version) {
    let el = document.querySelector("[data-warm]");
    el && work.message && (el.textContent = work.message);
    return;
  }
  if (cancelWarm(), !jobs.length) return;
  let old = readCache(), cache = { token, season: s2.season, session: s2.session, entries: {} }, save = () => {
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
    entry?.key === keys2[i] && (!old.token || old.token === token || old.token === s2.warmToken) ? cache.entries[f.id] = entry : open.push(i);
  }), save(), update();
  let thin = { ...s2, life: void 0, history: [], inbox: [], stats: {}, news: [] };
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
  let lanes3 = 1;
  for (let i = 0; i < lanes3; i++) lane().catch(() => {
  });
}
var warmBusy = () => !!work?.pending?.size;
function takeWarm(s2, w, games) {
  return work && (work.open.length = 0), games.map((f) => cached(s2, f, w) || eligible(s2, f) && work?.pending.get(f.id) || null);
}
typeof window < "u" && window.addEventListener("pagehide", cancelWarm);

// src/game/competition/validate.js
var assert = (ok, name) => {
  if (!ok) throw Error("\u5B58\u6863\u4E2D\u7684" + name + "\u4E0D\u5B8C\u6574\uFF0C\u8BF7\u6362\u7528\u5907\u4EFD");
}, list2 = (a) => Array.isArray(a), int = (x, l, h) => Number.isSafeInteger(x) && x >= l && x <= h, validID = (s2) => typeof s2 == "string" && /^[A-Za-z0-9_-]{1,64}$/.test(s2);
function validateSeason(s2) {
  let order = [], pairs = /* @__PURE__ */ new Set();
  for (let i = 1; i <= 18; i++) {
    order.push(["league", i, 5]);
    let cupIndex = [2, 6, 12, 18].indexOf(i);
    cupIndex >= 0 && order.push(["cup", cupIndex, 8 >> cupIndex]);
  }
  let open = !1, prior;
  for (let [i, w] of s2.weeks.entries()) {
    let [kind, n, count] = order[i], cup = kind === "cup", expected = cup && n > 0 && (!prior.length || !prior.every((f) => f.away === null || f.result)) ? 0 : count;
    assert(w.kind === kind && w.round === n && w.games.length === expected, "\u8D5B\u7A0B\u6B21\u5E8F"), cup && n === 0 && assert(w.games.filter((g) => g.away === null).length === 6, "\u8F6E\u7A7A\u5B89\u6392");
    for (let [j, g] of w.games.entries()) {
      if (assert(int(g.home, 0, 9) && (int(g.away, 0, 9) || cup && n === 0 && g.away === null && !g.result), "\u5BF9\u9635"), assert(g.id === kind + "-" + n + "-" + j, "\u6BD4\u8D5B\u7F16\u53F7"), open && assert(!g.result, "\u65E5\u671F\u8FDB\u5EA6"), cup || pairs.add(g.home + "-" + g.away), cup && n > 0) {
        let win = (f) => f.away === null ? f.home : f.result.home === f.result.away ? f.result.penaltyWinner : f.result.home > f.result.away ? f.home : f.away;
        assert(g.home === win(prior[2 * j]) && g.away === win(prior[2 * j + 1]), "\u676F\u8D5B\u664B\u7EA7");
      }
      if (g.report && (assert(g.report.counts?.length === 2 && g.report.counts.every((a) => a.length === 3 && a.every((v) => int(v, 0, 5e3))), "\u6BD4\u8D5B\u52A8\u4F5C"), assert(list2(g.report.goals) && g.report.goals.every(([r, c, id2, a, b, , shirt]) => int(r, 0, 300) && [g.home, g.away].includes(c) && (!id2 || validID(id2)) && int(a, 0, 500) && int(b, 0, 500) && (shirt == null || int(shirt, 1, 99))), "\u8FDB\u7403\u65F6\u95F4\u7EBF"), assert(g.report.metrics == null || g.report.metrics.length === 2 && g.report.metrics.every((a) => a.length === 6 && a.every((v) => int(v, 0, 5e3))), "\u6BD4\u8D5B\u8BCA\u65AD"), assert(g.report.coachNotes == null || list2(g.report.coachNotes) && g.report.coachNotes.length <= 4 && g.report.coachNotes.every((t) => typeof t == "string" && t.length <= 180), "\u6267\u6559\u590D\u76D8"), assert(g.report.turnaround == null || g.report.turnaround === 0 || g.report.turnaround === 1, "\u9006\u8F6C\u6807\u8BB0")), g.lineups) for (let c of [g.home, g.away]) assert(list2(g.lineups[c]) && g.lineups[c].every((v) => list2(v) && validID(v[0]) && int(v[1], 0, 500) && int(v[2], 0, 500) && (v[3] == null || int(v[3], 1, 99))), "\u51FA\u573A\u8BB0\u5F55");
    }
    open ||= w.games.some((g) => g.away !== null && !g.result), cup && (prior = w.games);
  }
  assert(pairs.size === 90, "\u53CC\u5FAA\u73AF");
}
function validateDirector(s2) {
  let w = s2.world, all = new Set(w.clubs.flatMap((t) => t.shirts)), d = s2.draft;
  assert(s2.career63 && w.alumni && w.bonds && list2(w.free) && list2(s2.requests) && list2(s2.arcs) && list2(s2.news) && list2(s2.inbox), "\u751F\u6DAF\u7248\u672C"), assert(s2.requests.every((r) => validID(r.id) && int(r.points, 0, 100) && int(r.amount, 0, 5e5)), "\u5E74\u5EA6\u8D22\u52A1\u8BB0\u5F55"), assert(int(s2.points, 0, s2.allowance) && int(s2.allowance, 30, 100) && s2.requests.reduce((a, r) => a + r.points, 0) + s2.points === s2.allowance, "\u5A01\u671B\u70B9");
  for (let t of w.clubs) {
    assert(t.staff.every((m, i) => w.people[m.id]?.level === m.level && w.people[m.id].role === i), "\u804C\u5458\u6863\u6848"), assert(t.staff.length === 5 && t.staff.every((m) => validID(m.id) && int(m.level, 1, 10)), "\u8463\u4E8B\u4F1A"), assert(int(t.cash, 0, 5e5) && t.balance === t.cash, "\u4FF1\u4E50\u90E8\u771F\u5B9E\u91D1\u5E93"), assert(t.opCash == null || int(t.opCash, 0, 5e5) && int(t.salesCash, 0, 5e5) && t.opCash + t.salesCash === t.cash, "\u53CC\u53E3\u5F84\u91D1\u5E93"), assert(t.basePool == null || int(t.basePool, 1e4, 3e4) && int(t.midPool, 4800, 21600), "\u56FA\u5B9A\u5927\u76D8\u4EFD\u989D"), assert(int(t.boardInjectCap, 0, 6e4) && int(t.boardInjectUsed, 0, t.boardInjectCap), "\u5E74\u5EA6\u80A1\u4E1C\u52A0\u62E8\u6C60"), assert(t.listed == null || list2(t.listed) && t.listed.length <= 4 && t.listed.every((id2) => validID(id2) && t.shirts.includes(id2)), "\u6302\u724C\u540D\u5355");
    let gk = 0;
    for (let id2 of t.shirts)
      assert(validID(id2) && int(w.people[id2].aim, 0, 4) && list2(w.people[id2].life) && int(t.numbers?.[id2], 1, 99), "\u6CE8\u518C\u7403\u5458 " + id2), isKeeper(w.people[id2]) && gk++;
    assert(gk === 2, "\u95E8\u5C06\u6570\u91CF"), assert(list2(t.youth) && t.youth.length === 5, "\u9752\u5E74\u961F\u4EBA\u6570");
    for (let yid of t.youth)
      assert(validID(yid) && w.people[yid]?.job === "player" && !all.has(yid) && w.contracts[yid]?.club === null && w.contracts[yid]?.youthClub === t.id, "\u9752\u5E74\u961F\u6210\u5458"), all.add(yid);
  }
  assert(d.entrants.length === 50 && new Set(d.entrants).size === 50 && list2(d.pool) && list2(d.queue) && d.active === !!d.queue.length, "\u9009\u79C0");
  let order = [...d.picks, ...d.queue];
  assert(d.order.length === 10 && new Set(d.order).size === 10 && d.order.every((k) => int(k, 0, 9)), "\u987A\u5E8F"), assert(order.every((x, i) => int(x.n, 1, 99) && int(x.c, 0, 9) && int(x.round, 1, 18) && (!i || order[i - 1].round < x.round || order[i - 1].round === x.round && d.order.indexOf(order[i - 1].c) < d.order.indexOf(x.c))), "\u9009\u79C0\u8F6E\u6B21"), assert(d.entrants.every((id2) => validID(id2) && w.people[id2]) && new Set(d.picks.map((x) => x.id)).size === d.picks.length, "\u9009\u79C0\u8BB0\u5F55"), d.active && assert(d.queue[0].c === s2.club && s2.inbox.some((m) => m.story === "draft" && !m.answer && m.choices?.length && m.choices.every(([id2]) => d.pool.includes(id2))), "\u9009\u79C0\u51B3\u5B9A");
  for (let id2 of [...w.free, ...d.pool])
    assert(validID(id2) && w.people[id2]?.job === "player" && !all.has(id2) && w.contracts[id2]?.club === null, "\u5019\u9009\u4EBA"), all.add(id2);
  for (let uid of all) {
    let p = w.people[uid];
    if (assert(p.attributes?.length === 12 && p.attributes.every((x) => int(x, 1, 10)) && p.preferences && p.tendency && list2(p.portrait) && int(p.aim, 0, 4) && list2(p.life) && typeof p.name == "string" && typeof p.born == "string", "\u7403\u5458\u8D44\u6599"), assert(p.special == null || [3, 4, 5, 6, 7, 8, 10, 11].includes(p.special), "\u6280\u80FD"), assert(p.xp == null || int(p.xp, 0, 99), "\u6210\u957F\u8FDB\u5EA6"), assert(p.breakCount == null || int(p.breakCount, 0, 3), "\u7A81\u7834\u6B21\u6570"), assert(p.lcSeed == null || int(p.lcSeed, 0, 999), "\u5468\u671F\u79CD\u5B50"), p.lc != null) {
      assert(typeof p.lc == "object" && !Array.isArray(p.lc), "\u5468\u671F\u72B6\u6001");
      for (let k of ["gBonus", "dBonus", "rBonus"]) assert(p.lc[k] == null || int(p.lc[k], -3, 3), "\u5468\u671F\u4FEE\u6B63");
      for (let k of ["gEv", "dEv", "aEv"]) assert(p.lc[k] == null || int(p.lc[k], 0, 1), "\u5468\u671F\u4E8B\u4EF6");
      for (let k of ["shieldYear", "halfShieldYear", "riskYear"]) assert(p.lc[k] == null || int(p.lc[k], 1, 999), "\u5468\u671F\u5E74\u4EFD");
      assert(p.lc.tag == null || typeof p.lc.tag == "string" && p.lc.tag.length <= 24 && !/[<>]/.test(p.lc.tag), "\u5468\u671F\u6807\u7B7E");
    }
  }
  for (let t of w.clubs)
    assert(t.cohesion == null || int(t.cohesion, 0, 100), "\u7403\u961F\u78E8\u5408");
  if (assert(Object.values(w.bonds).every((x) => int(x, 0, 100)), "\u5173\u7CFB"), assert(s2.inbox.every((m) => validID(m.id) && (!m.choices || list2(m.choices) && m.choices.every((v) => validID(v[0])))), "\u4FE1\u7BB1"), assert(s2.arcs.every((q) => list2(q.ids) && q.ids.every(validID) && library[q.index]), "\u4E8B\u4EF6"), assert(s2.draftWatch == null || list2(s2.draftWatch) && s2.draftWatch.every(validID), "\u9009\u79C0\u5173\u6CE8"), s2.offers != null) {
    let myShirts = new Set(w.clubs[s2.club].shirts);
    assert(list2(s2.offers) && s2.offers.length <= 12 && s2.offers.every((o) => o && validID(o.id) && validID(o.uid) && myShirts.has(o.uid) && int(o.buyerClub, 0, 9) && o.buyerClub !== s2.club && int(o.fee, 1, 5e5)), "\u6536\u5230\u8F6C\u4F1A\u62A5\u4EF7");
  }
  if (s2.preContracts != null && assert(list2(s2.preContracts) && s2.preContracts.length <= 16 && s2.preContracts.every((pc) => pc && validID(pc.id) && validID(pc.outId) && int(pc.toClub, 0, 9) && int(pc.wageK, 15, 250)), "\u514D\u7B7E\u9884\u7B7E\u534F\u8BAE"), s2.shortlist != null) {
    let myShirts = new Set(w.clubs[s2.club].shirts);
    assert(list2(s2.shortlist) && s2.shortlist.length <= 12 && new Set(s2.shortlist).size === s2.shortlist.length && s2.shortlist.every((id2) => validID(id2) && w.people[id2]?.job === "player" && !myShirts.has(id2)), "\u5F15\u63F4\u76EE\u6807");
  }
  if (s2.growthAlerts != null && assert(list2(s2.growthAlerts) && s2.growthAlerts.length <= 6 && s2.growthAlerts.every((a) => a && validID(a.id) && validID(a.uid) && typeof a.detail == "string"), "\u7A81\u7834\u559C\u62A5"), s2.lastGrowth != null && assert(typeof s2.lastGrowth == "object" && !Array.isArray(s2.lastGrowth) && list2(s2.lastGrowth.top) && list2(s2.lastGrowth.breaks), "\u8D5B\u540E\u6210\u957F\u6458\u8981"), s2.focusTraining != null) {
    assert(typeof s2.focusTraining == "object" && !Array.isArray(s2.focusTraining), "\u91CD\u70B9\u57F9\u517B");
    let entries = Object.entries(s2.focusTraining), myShirts = new Set(w.clubs[s2.club].shirts);
    assert(entries.length <= 3 && entries.every(([uid, v]) => validID(uid) && myShirts.has(uid) && v && typeof v == "object" && int(v.apps || 0, 0, 100) && int(v.events || 0, 0, 5) && int(v.gains || 0, 0, 5)), "\u91CD\u70B9\u57F9\u517B\u8BBE\u7F6E");
  }
  return s2.offseason != null && (assert(typeof s2.offseason == "object" && ["stay", "offers", "fired"].includes(s2.offseason.status) && list2(s2.offseason.offers), "\u4F11\u8D5B\u671F\u72B6\u6001"), assert(s2.offseason.offers.every((o) => o && int(o.club, 0, 9) && o.club !== s2.club), "\u6267\u6559\u9080\u7EA6")), s2.buzz != null && assert(list2(s2.buzz) && s2.buzz.length <= 30, "\u7403\u5708\u70ED\u8BAE"), w.pundits != null && assert(list2(w.pundits) && w.pundits.length <= 16 && w.pundits.every((id2) => validID(id2) && w.people[id2]?.job === "pundit"), "\u8BC4\u8BBA\u5E2D"), w.staffPool != null && assert(list2(w.staffPool) && w.staffPool.length <= 40 && w.staffPool.every((id2) => validID(id2) && w.people[id2]?.job === "staff" && int(w.people[id2].level, 1, 10) && int(w.people[id2].role, 0, 4)), "\u5F85\u8058\u804C\u5458\u6C60"), w.coachPool != null && assert(list2(w.coachPool) && w.coachPool.length <= 20 && w.coachPool.every((id2) => validID(id2) && w.people[id2]?.job === "coach"), "\u5F85\u8058\u6559\u7EC3\u6C60"), !0;
}

// src/game/competition/import-career.js
function copyFinished(s2) {
  if (!s2 || s2.career62 !== 1 || s2.career63 || s2.schema !== 6 || s2.world?.clubs?.length !== 10 || !Number.isInteger(s2.season) || s2.season < 1 || !Array.isArray(s2.weeks) || s2.weeks.length !== 22 || !Number.isInteger(s2.club) || !s2.world.clubs[s2.club] || !Number.isInteger(s2.world.sequence) || s2.world.sequence < 0)
    throw Error("\u8BF7\u9009\u62E9 V6.3 \u5B58\u6863\uFF0C\u6216 V6.2 \u5DF2\u5B8C\u8D5B\u5B58\u6863");
  if (validateSeason(s2), currentWeek(s2)) throw Error("V6.2 \u53EA\u652F\u6301\u5B8C\u8D5B\u540E\u5BFC\u5165\uFF0C\u8BF7\u5148\u5728\u65E7\u7248\u5B8C\u6210\u676F\u8D5B\u51B3\u8D5B\u3002");
  let source = s2.world, w = s2.world = {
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
  s2.career63 = !0, s2.requests = [];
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
    w.people[id2] = p, w.contracts[id2] = { job: "player", club: registered2 ? c2 : null, wageK: old.wageK, until: old.until ?? s2.season, since: s2.season }, registered2 || w.free.push(id2);
    let trust = p.trust;
    p.drive === "\u6C42\u80DC" ? p.aim = 4 : p.drive === "\u52A1\u5B9E" && (p.aim = 0);
    for (let field of ["contacts", "drive", "trust", "xp", "room", "academy", "loyalty", "work", "influence", "mentor", "academySeason"]) delete p[field];
    if (initPlayer(s2, p, c2, 0), registered2) {
      memory(s2, id2, "\u4ECE\u4E0A\u4E00\u4E2A\u7248\u672C\u7EE7\u7EED\u6548\u529B\u4E8E" + w.clubs[c2].name);
      for (let h of [...s2.history].reverse()) {
        if (!h.stats?.some(([uid, k]) => uid === id2 && k === c2)) break;
        w.contracts[id2].since = h.season;
      }
      Number.isFinite(trust) && trust !== 50 && link(s2, w.clubs[c2].boss, id2, clamp(Math.round(trust), 0, 100) - 50, "\u65E7\u6863\u5173\u7CFB\u63A5\u7EED");
    }
    s2.stats[id2]?.games && (p.debut = s2.season), s2.stats[id2]?.goals && (p.firstGoal = s2.season);
  }
  for (let t of w.clubs) {
    setup(s2, t);
    let crew = source.clubs[t.id].crew;
    for (let [i, m] of t.staff.entries()) crew?.[i] && (m.name = crew[i].name, m.level = clamp(crew[i].level * 2, 1, 10));
  }
  let c = s2.manager;
  s2.manager = { prestige: c.prestige, awards: c.awards, journal: c.journal };
  for (let a of s2.manager.awards) a.choice || (s2.manager.prestige = Math.min(100, s2.manager.prestige + a.amount), a.choice = "prestige");
  validateWorld(s2), s2.inbox = s2.inbox.filter((m) => m.answer);
  let next2 = createSeason(s2.club, seeded(w.seed + s2.season * 7381), s2);
  return note(next2, "migrated", "\u4ECE V6.2 \u63A5\u624B", "\u4FDD\u7559\u65E7\u8D5B\u5B63\u6210\u7EE9\u3001\u6559\u7EC3\u3001\u9635\u5BB9\u524D 18 \u4EBA\u548C\u6218\u672F\uFF0C\u518D\u7ED3\u7B97\u5408\u540C\u3001\u9000\u5F79\u4E0E\u9009\u79C0\u300219 \u81F3 23 \u53F7\u8F6C\u4E3A\u81EA\u7531\u7403\u5458\u3002\u65E7\u4FE1\u4EFB\u8F6C\u5165\u552F\u4E00\u7684\u5173\u7CFB\u503C\u3002"), next2;
}

// src/game/competition/save.js
var slots = [1, 2, 3], storagePrefix = globalThis.location?.pathname?.includes("/preview/") ? "football-v67-preview-" : "football-v67-", prefix = storagePrefix, key = (n) => {
  if (!slots.includes(n)) throw Error("\u5B58\u6863\u4F4D\u7F6E\u65E0\u6548");
  return prefix + n;
}, active = () => slots.includes(+localStorage.getItem(prefix + "active")) ? +localStorage.getItem(prefix + "active") : 1, select2 = (n) => {
  key(n), localStorage.setItem(prefix + "active", n);
};
function read(n = active()) {
  let raw = localStorage.getItem(key(n));
  return raw ? decode(raw) : null;
}
function validLineup(s2, plan, allowCover = !1) {
  if (!plan || !Array.isArray(plan.starters) || new Set(plan.starters).size !== 11 || !Number.isInteger(plan.formation) || plan.formation < 0 || plan.formation > 9 || !["attack", "possession", "counter", "wing", "defend"].includes(plan.order) || !["balanced", "left", "center", "right"].includes(plan.lane)) return !1;
  let t = s2.world?.clubs?.[s2.club];
  if (!t) return !1;
  let allowed = /* @__PURE__ */ new Set([...t.shirts, ...allowCover ? (s2.cover || []).filter((x) => x.c === s2.club).map((x) => x.uid) : []]);
  return plan.starters.every((uid, i) => typeof uid == "string" && allowed.has(uid) && isKeeper(s2.world.people[uid]) === (i === 0));
}
function verify(s2) {
  if (s2?.schema === 6 && s2?.career63 && (!s2.world?.clubs?.[0]?.numbers || typeof s2.plan?.starters?.[0] == "number"))
    throw Error("\u68C0\u6D4B\u5230\u65E9\u671F V6.7 \u5B58\u6863\uFF08\u7403\u8863\u53F7\u7801\u5206\u79BB\u524D\u7248\u672C\uFF09\uFF0C\u6682\u65E0\u6CD5\u76F4\u63A5\u5BFC\u5165\uFF1B\u8BF7\u4F7F\u7528 V6.8 \u53CA\u4EE5\u4E0A\u5B58\u6863\uFF0C\u6216\u65B0\u5EFA\u751F\u6DAF");
  if (!s2 || ![1, 6].includes(s2.schema) || !Number.isInteger(s2.club) || !CLUBS[s2.club] || !Number.isInteger(s2.season) || s2.season < 1 || !Array.isArray(s2.history) || !Array.isArray(s2.weeks) || s2.weeks.length !== 22 || !s2.discipline || !validLineup(s2, s2.plan, !1) || s2.matchday && !validLineup(s2, s2.matchday, !0))
    throw Error("\u5B58\u6863\u683C\u5F0F\u4E0D\u7B26\uFF0C\u8BF7\u9009\u62E9\u751F\u6DAF\u5B58\u6863");
  let fixtures = /* @__PURE__ */ new Set(), leagues = 0;
  for (let w of s2.weeks) {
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
  if (leagues !== 18 || s2.schema === 6 && !s2.world) throw Error("\u5B58\u6863\u6570\u636E\u4E0D\u5B8C\u6574");
  if (validateLife(s2), validateSeason(s2), ensureCareer(s2), validateWorld(s2), validateDirector(s2), !Array.isArray(s2.inbox) || !s2.stats || !Number.isFinite(s2.day) || !Array.isArray(s2.manager.awards) || ![s2.manager.prestige].every((v) => Number.isInteger(v) && v >= 30 && v <= 99999) || s2.manager.trust != null && !(Number.isInteger(s2.manager.trust) && s2.manager.trust >= 0 && s2.manager.trust <= 100)) throw Error("\u6559\u7EC3\u6570\u636E\u4E0D\u5B8C\u6574");
  return s2;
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
function checkpoint() {
  let raw = localStorage.getItem(rescue);
  if (!raw) return null;
  try {
    return decode(raw);
  } catch {
    return null;
  }
}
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
function persist(s2, n) {
  s2.savedAt = Date.now(), s2.revision = (s2.revision || 0) + 1;
  try {
    localStorage.setItem(key(n), JSON.stringify(s2));
  } catch {
    throw Error("\u65E0\u6CD5\u4FDD\u5B58\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u5B58\u50A8\u7A7A\u95F4\u3002\u539F\u5B58\u6863\u672A\u88AB\u66FF\u6362\u3002");
  }
  return s2;
}
var lock = (n, fn) => globalThis.navigator?.locks ? navigator.locks.request(key(n), fn) : Promise.resolve().then(fn);
function install(n, s2, expected = null) {
  return lock(n, () => {
    let old = localStorage.getItem(key(n));
    if (old !== expected) throw Error("\u5B58\u6863\u521A\u521A\u53D1\u751F\u53D8\u5316\uFF0C\u8BF7\u5237\u65B0");
    return verify(s2), s2.session = id(), delete s2.matchToken, delete s2.warmToken, protect(old), persist(s2, n), select2(n), s2;
  });
}
function change(edit, n = active(), expected = null, match = !1) {
  return lock(n, () => {
    let before = read(n);
    if (expected && (!before || expected.session !== before.session || expected.revision !== before.revision)) throw Error("\u53E6\u4E00\u9875\u9762\u5DF2\u4FEE\u6539\u6B64\u5B58\u6863\uFF0C\u8BF7\u5237\u65B0\u540E\u7EE7\u7EED");
    let priorSeason = before?.season, s2 = edit(before);
    return s2 ? (match || delete s2.matchToken, verify(s2), s2.season !== priorSeason && protect(rawSave(n)), persist(s2, n)) : null;
  });
}
function beginFixture(n, s2) {
  return change((live) => {
    if (blocked(live)) throw Error("\u8BF7\u5148\u5904\u7406\u773C\u524D\u7684\u51B3\u5B9A");
    return live.matchToken = id(), live;
  }, n, s2, !0);
}
var rawSave = (n) => localStorage.getItem(key(n));

// src/game/release.js
var RELEASE = Object.freeze({ gameVersion: "v6.9", recordFormat: 54, directory: "game-v6-9-promises", previousDirectory: "game-v6-8-events", preview: !1 });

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

// src/game/ability-engine.js
var profiles = PLAYER_DATA.attributes;

// src/game/competition/fixture.js
function squadPool(s2, club2) {
  let seniors = s2.world.clubs[club2].shirts.map((uid) => ({ uid, num: shirtOf2(s2, club2, uid), keeper: isKeeper(s2.world.people[uid]), cover: !1 })), covers = (s2.cover || []).filter((x) => x.c === club2).map((x) => ({ uid: x.uid, num: x.num, keeper: isKeeper(s2.world.people[x.uid]), cover: !0 }));
  return [...seniors, ...covers];
}
function eligibleXI(s2, kind, club2, preferred) {
  let pool = squadPool(s2, club2).filter((x) => !banById(s2, kind, x.uid)), picked = [];
  for (let slot2 = 0; slot2 < 11; slot2++) {
    let choices = pool.filter((x) => !picked.includes(x.uid)), wantGk = slot2 === 0, pick3 = choices.find((x) => x.uid === preferred[slot2] && x.keeper === wantGk) ?? choices.find((x) => x.keeper === wantGk && !preferred.includes(x.uid)) ?? choices.find((x) => x.keeper === wantGk) ?? choices[0];
    pick3 != null && picked.push(pick3.uid);
  }
  return picked;
}
function aiPreferredXI(s2, w, club2) {
  let t = s2.world.clubs[club2], people = s2.world.people, bossProfile = people[t.boss]?.profile ?? profile(club2), formIdx = Number.isInteger(bossProfile?.preferredFormation) ? bossProfile.preferredFormation : t.persona?.formation ?? 0, base = s2.world.mode === "classic" ? [...t.shirts.filter((uid) => isKeeper(people[uid])).slice(0, 1), ...t.shirts.filter((uid) => !isKeeper(people[uid])).slice(0, 10)] : selectXIForFormation(s2.world, club2, formIdx, { banned: (uid) => banById(s2, w.kind, uid), energyOf: (uid) => availableEnergyById(s2, w, uid), respectFatigue: !1 }), starters = eligibleXI(s2, w.kind, club2, base), pool = squadPool(s2, club2).filter((x) => !banById(s2, w.kind, x.uid) && !x.keeper), energy = (uid) => availableEnergyById(s2, w, uid), score2 = (uid) => people[uid].attributes.reduce((a, b) => a + b, 0) + energy(uid) * 0.4, threshold = t.operations === "push" ? 45 : 55, tiredIdx = starters.slice(1).map((uid, i) => ({ uid, slot: i + 1, e: energy(uid) })).filter((x) => x.e < threshold).sort((a, b) => a.e - b.e)[0];
  if (tiredIdx) {
    let fresh = pool.filter((x) => !starters.includes(x.uid) && energy(x.uid) > 85).sort((a, b) => score2(b.uid) - score2(a.uid))[0];
    fresh && score2(fresh.uid) > score2(tiredIdx.uid) && (starters[tiredIdx.slot] = fresh.uid);
  }
  return starters;
}
function predictOpponentSetup(s2, w, club2) {
  let t = s2.world.clubs[club2], people = s2.world.people, coach = people[t.boss], prof = coach?.profile ?? profile(club2), formationIndex = Number.isInteger(prof?.preferredFormation) ? prof.preferredFormation : t.persona?.formation ?? 0, preset = PLAYER_DATA.formations[formationIndex] || PLAYER_DATA.formations[0], order = preferences[prof?.style] || "attack", starters = w ? aiPreferredXI(s2, w, club2) : selectXIForFormation(s2.world, club2, formationIndex), bannedIds = w ? t.shirts.filter((uid) => banById(s2, w.kind, uid)) : [], outIds = w ? t.shirts.filter((uid) => s2.life?.people?.[uid]?.out) : [], rolePlayers = starters.map((uid, slot2) => ({
    slot: slot2,
    uid,
    num: shirtOf2(s2, club2, uid),
    player: people[uid],
    role: preset.roles[slot2],
    cell: preset.cells[slot2],
    energy: w ? Math.round(availableEnergyById(s2, w, uid)) : 100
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
    outIds,
    lowEnergyStarters
  };
}

// src/game/competition/prematch.js
var previewCache = /* @__PURE__ */ new Map();
function getPreviewWorld(mode = "tiered", seed = 12345) {
  let key2 = mode + ":" + (mode === "random" ? seed : "base");
  if (previewCache.has(key2)) return previewCache.get(key2);
  previewCache.size >= 6 && previewCache.delete(previewCache.keys().next().value);
  let w = buildWorld(CLUBS, 0, { mode, seed });
  return previewCache.set(key2, w), w;
}
function clubIdentityCard(c, mode = "tiered", seed = 12345) {
  let w = getPreviewWorld(mode, seed), t = w.clubs[c] || w.clubs[0], meta = clubDisplayMeta(w, c), rank = CLUBS.map((_, i) => ({ i, str: strength({ world: w }, i) })).sort((a, b) => b.str - a.str).findIndex((x) => x.i === c) + 1, avg = squadTop11Avg(w, c), boss = w.people[t.boss], bProf = boss?.profile || { level: 1, style: 0 }, star = t.shirts.filter((id2) => w.people[id2]).map((id2) => ({ id: id2, p: w.people[id2], r: rating(w.people[id2]), num: t.numbers[id2] })).sort((a, b) => b.r - a.r)[0], wageBill = t.shirts.reduce((sum, id2) => sum + playerTierWage(playerTargetTier(w.people[id2])), 0) * 18, basePool = clubBasePoolFixed(t), openPool = openingClubCash(t.fanHeat || 60, t), target2 = Math.max(2, Math.min(8, rank + 1)), tierCls = "tier-" + (meta.tierKey || "contender");
  return '<div class="identity identity-rich"><div class="identity-head">' + mark(c, "sm") + '<div><div class="identity-title"><b>' + CLUBS[c] + '</b><span class="tier-pill ' + tierCls + '">' + esc(meta.tierLabel) + '</span><span class="rank-pill">\u6218\u529B\u7B2C ' + rank + " / 10</span></div><small>\u4E3B\u529B\u5747\u5206 <b>" + avg + "</b> \xB7 \u4E3B\u5E05 " + esc(boss?.name || "") + "\uFF08" + levels[bProf.level] + "\xB7" + styles[bProf.style] + " \xB7 \u62DB\u724C " + esc(meta.formationName) + '\uFF09</small></div></div><div class="identity-grid"><div><small>\u5934\u724C\u7403\u5458</small><span>' + (star ? star.num + "\u53F7 " + esc(star.p.name) + "\uFF08" + esc(star.p.primaryPos) + " \xB7 " + star.r + "\uFF09" : "\u2014") + "</span></div><div><small>\u9996\u5B63\u76EE\u6807 / \u7403\u5E02</small><span>\u8054\u8D5B\u524D " + target2 + " \u540D \xB7 \u70ED\u5EA6 " + (t.fanHeat || 60) + "</span></div><div><small>\u56FA\u5B9A\u57FA\u672C\u76D8 / \u9884\u4F30\u5927\u76D8</small><span>" + money(basePool) + " / \u7EA6 " + money(openPool) + "\uFF08\u5B63\u85AA " + money(wageBill) + '\uFF09</span></div><div><small>\u9635\u5BB9\u4E0E\u4E09\u6863\u85AA\u5236</small><span>18 \u4EBA\u4E00\u7EBF\u961F\uFF08\u4E09\u6863\u6B7B\u85AA\uFF09+ 5 \u4EBA\u9752\u5E74\u961F\uFF080 \u5DE5\u8D44\uFF09</span></div></div><div class="identity-notes"><small>\u957F\u677F\uFF1A' + esc(meta.strengthText) + "</small><small>\u77ED\u677F\uFF1A" + esc(meta.weaknessText) + "</small></div></div>";
}
function formationRows(preset) {
  let backs = Number(preset.name.split("-")[0]), front = Number(preset.name.split("-").at(-1)), frontStart = 11 - front, byLeft = (arr) => arr.slice().sort((a, b) => preset.cells[a][1] - preset.cells[b][1] || a - b), fronts = byLeft(Array.from({ length: front }, (_, i) => frontStart + i)), backSlots = byLeft(Array.from({ length: backs }, (_, i) => i + 1)), midsRaw = Array.from({ length: frontStart - backs - 1 }, (_, i) => backs + 1 + i).sort((a, b) => preset.cells[b][0] - preset.cells[a][0] || a - b), midGroups = [];
  for (let slot2 of midsRaw) {
    let col = preset.cells[slot2][0], last = midGroups.at(-1);
    last && Math.abs(col - last.col) <= 1 ? last.slots.push(slot2) : midGroups.push({ col, slots: [slot2] });
  }
  return [fronts, ...midGroups.map((g) => byLeft(g.slots)), backSlots, [0]].filter((r) => r.length);
}
function shortTraitTags(tr) {
  let out = [];
  for (let t of [...tr.styleTags || [], ...tr.mindsetTags || []])
    out.length < 2 && out.push(t);
  return out;
}
function contextBadgesHtml(s2, uid, w, covers) {
  let ctx = careerPlayerContext(s2, uid), out = [], banned = w ? banById(s2, w.kind, uid) : 0;
  if (!!s2.life?.people?.[uid]?.out ? out.push('<span class="ctx-b ' + (/轮休/.test(s2.life?.outReason?.[uid] || "") ? 'rest">\u8F6E\u4F11' : 'bad">\u8BF7\u5047') + "</span>") : banned && out.push('<span class="ctx-b bad">\u505C' + banned + "</span>"), covers.includes(uid) && out.push('<span class="ctx-b youth">\u9752\u8C03</span>'), ctx.promise === "benched_final" ? out.push('<span class="ctx-b urgent">\u672B\u9650!</span>') : ctx.promise === "active" ? out.push('<span class="ctx-b gold">\u6709\u7EA6</span>') : ctx.promise === "rest" && out.push('<span class="ctx-b rest">\u8F6E\u4F11</span>'), ctx.formerClub && out.push('<span class="ctx-b sky">\u65E7\u4E3B</span>'), ctx.focus && out.push('<span class="ctx-b focus">\u2605\u57F9\u517B</span>'), s2.world.clubs[s2.club].shirts.includes(uid)) {
    let pl = s2.world.people[uid], xp = playerXp(pl);
    xp >= 80 && seasonBreaksUsed(s2, pl) < maxSeasonBreaks(s2, pl, s2.club) && out.push('<span class="ctx-b xp-hot" title="\u5B9E\u6218\u6210\u957F ' + xp + '%\uFF0C\u4E34\u8FD1\u7A81\u7834">\u2191' + xp + "%</span>");
  }
  return out.length ? '<div class="ctx-badges">' + out.join("") + "</div>" : "";
}
function energyCls(en) {
  return en <= 78 ? "en-low" : en <= 86 ? "en-mid" : "en-ok";
}
function playerSlotCard(s2, w, covers, uid, role, slotIdx, swapPick, isStarter) {
  let p = s2.world.people[uid];
  if (!p) return "";
  let num = shirtOf2(s2, s2.club, uid), en = Math.round(availableEnergyById(s2, w, uid)), tr = extractPlayerTraits(p, careerPlayerContext(s2, uid)), tags = shortTraitTags(tr), selected = swapPick === uid, unavailable = !!((w ? banById(s2, w.kind, uid) : 0) || s2.life?.people?.[uid]?.out);
  return '<div class="' + ["slot-card", isStarter ? "is-starter" : "is-bench", slotIdx === 0 ? "is-gk" : "", selected ? "is-selected" : "", unavailable ? "is-unavail" : ""].filter(Boolean).join(" ") + '"><button type="button" class="slot-main" data-do="pickSwap/' + esc(uid) + '"><div class="slot-top"><span class="slot-role">' + esc(isStarter ? role : p.primaryPos) + '</span><span class="slot-en ' + energyCls(en) + '">' + en + '%</span></div><div class="slot-name"><b>' + num + "</b> " + esc(p.name) + "</div>" + (tags.length ? '<div class="slot-traits">' + tags.map((x) => "<span>" + esc(x) + "</span>").join("") + "</div>" : "") + contextBadgesHtml(s2, uid, w, covers) + '</button><button type="button" class="slot-info" data-do="scout/' + esc(uid) + '" aria-label="\u67E5\u770B ' + esc(p.name) + ' \u5C5E\u6027" title="\u67E5\u770B\u5C5E\u6027">i</button></div>';
}
function renderLineupBoard(s2, state, { mode = "plan", showLaunch = !1, fixture = null } = {}) {
  let w = currentWeek(s2), t = s2.world.clubs[s2.club], people = s2.world.people, p = mode === "matchday" && s2.matchday ? s2.matchday : s2.plan, formation = PLAYER_DATA.formations[p.formation] || PLAYER_DATA.formations[0], covers = mode === "matchday" ? (s2.cover || []).filter((x) => x.c === s2.club).map((x) => x.uid) : [], pool = [...t.shirts, ...covers].sort((a, b) => (shirtOf2(s2, s2.club, a) || 99) - (shirtOf2(s2, s2.club, b) || 99)), benchIds = pool.filter((uid) => !p.starters.includes(uid)), swapPick = state?.swapPick && pool.includes(state.swapPick) ? state.swapPick : "", pickedP = swapPick ? people[swapPick] : null, swapHint = pickedP ? '<div class="swap-hint active">\u5DF2\u9009\u4E2D <b>' + shirtOf2(s2, s2.club, swapPick) + "\u53F7 " + esc(pickedP.name) + "</b>\uFF08" + esc(pickedP.primaryPos) + "\uFF09\xB7 \u518D\u70B9\u53E6\u4E00\u5F20\u5361\u5373\u53EF\u4E92\u6362\uFF08\u95E8\u5C06\u4EC5\u53EF\u4E0E\u95E8\u5C06\u4E92\u6362\uFF1B\u518D\u70B9\u672C\u4EBA\u53D6\u6D88\uFF09</div>" : '<div class="swap-hint">\u70B9\u51FB\u4EFB\u610F\u9996\u53D1\u6216\u66FF\u8865\u5361\u5373\u53EF\u4E92\u6362\u4F4D\u7F6E/\u6362\u4EBA \xB7 \u70B9\u5361\u7247\u53F3\u4E0A\u89D2 <b>i</b> \u5F39\u7A97\u67E5\u770B 12 \u9879\u5B8C\u6574\u5C5E\u6027 \xB7 \u8C03\u6574\u9996\u53D1\u4E0D\u6539\u7403\u8863\u53F7</div>', rows = formationRows(formation), pitchHtml = '<div class="tactic-board"><div class="tactic-board-mark" aria-hidden="true"></div>' + rows.map((slots2, ri) => '<div class="' + (ri === rows.length - 1 ? "tb-row tb-gk" : slots2.length >= 5 ? "tb-row tb-five" : "tb-row") + '">' + slots2.map((slot2) => playerSlotCard(s2, w, covers, p.starters[slot2], formation.roles[slot2], slot2, swapPick, !0)).join("") + "</div>").join("") + "</div>", benchHtml = '<div class="bench-wrap"><div class="bench-head"><b>\u66FF\u8865\u5E2D\uFF08' + benchIds.length + " \u4EBA \xB7 \u5355\u573A\u6700\u591A\u6362 5 \u4EBA\uFF09</b><small>" + (mode === "matchday" ? "\u70B9\u51FB\u66FF\u8865\u4E0E\u9996\u53D1\u4E92\u6362\uFF0C\u4EC5\u672C\u8F6E\u6709\u6548" : "\u8C03\u6574\u5E38\u7528\u9635\u5BB9\uFF0C\u4E0B\u8F6E\u9ED8\u8BA4\u4F7F\u7528") + '</small></div><div class="bench-grid">' + benchIds.map((uid) => playerSlotCard(s2, w, covers, uid, people[uid]?.primaryPos || "", -1, swapPick, !1)).join("") + "</div></div>", launchHtml = "";
  if (showLaunch && fixture) {
    let activePlans = plans(s2), warns = [];
    for (let q of activePlans) {
      let starting = p.starters.includes(q.a);
      q.tag.includes("\u51FA\u573A\u627F\u8BFA") && !starting ? warns.push('<div class="launch-warn ' + (q.final ? "urgent" : "") + '">' + (q.final ? "\u672B\u9650\u63D0\u9192\uFF1A" : "\u627F\u8BFA\u63D0\u9192\uFF1A") + "<b>" + esc(q.name) + "</b> " + esc(q.tag) + "\uFF0C\u76EE\u524D\u4E0D\u5728\u9996\u53D1\u4E2D\u3002</div>") : q.tag.includes("\u961F\u533B\u8F6E\u4F11") && starting && warns.push('<div class="launch-warn">\u8F6E\u4F11\u63D0\u9192\uFF1A<b>' + esc(q.name) + "</b> " + esc(q.tag) + "\uFF0C\u76EE\u524D\u4ECD\u5728\u9996\u53D1\u4E2D\u3002</div>");
    }
    launchHtml = '<div class="launch-bar">' + (warns.length ? '<div class="launch-warns">' + warns.join("") + "</div>" : "") + '<div class="launch-actions">' + btn("play", "\u25B6 \u6267\u6559\u672C\u573A", "primary") + btn("simulate", "\u4EA4\u7ED9\u52A9\u6559\u5E76\u5B8C\u6210\u672C\u8F6E") + (s2.world.parallel ? "<small data-warm></small>" : "") + "</div></div>";
  }
  let toolbar = '<div class="tac-bar"><label>\u9635\u578B ' + select("formation", PLAYER_DATA.formations.map((a) => a.name), p.formation) + "</label><label>\u6218\u672F " + select("order", orders, p.order) + "</label><label>\u65B9\u5411 " + select("lane", lanes, p.lane) + '</label><div class="tac-btns">' + btn("suggest", "\u52A9\u6559\u63A8\u8350") + (mode === "matchday" ? btn("resetMatchday", "\u6062\u590D\u5E38\u7528") + btn("saveAsPlan", "\u5B58\u4E3A\u5E38\u7528") : "") + "</div></div>", coh = previewLiveCohesion(s2, s2.club, p.formation, p.starters), penParts = [];
  coh.formChanged && penParts.push("\u53D8\u9635 \u22128%"), coh.rotPenalty && penParts.push("\u8F6E\u6362" + coh.changed + "\u4EBA \u2212" + coh.rotPenalty + "%");
  let cohStrip = '<div class="cohesion-strip" aria-label="\u5168\u961F\u9635\u5BB9\u6218\u672F\u78E8\u5408\u5EA6"><div class="coh-left"><span>\u5168\u961F\u9635\u5BB9\u78E8\u5408 <b>' + coh.effective + '%</b></span><div class="coh-bar fam-' + coh.fam + '"><i style="width:' + coh.effective + '%"></i></div>' + (penParts.length ? '<small class="coh-pen">\uFF08\u5E38\u6001 ' + coh.base + "%\uFF0C\u672C\u573A" + penParts.join(" \xB7 ") + "\uFF09</small>" : "<small>\uFF08\u9996\u53D1\u4E0E\u9635\u578B\u7A33\u5B9A\u5C06\u6301\u7EED\u63D0\u5347\uFF09</small>") + '</div><span class="coh-tier fam-' + coh.fam + '">\u6863\u4F4D ' + (coh.fam > 0 ? "+" + coh.fam : coh.fam) + " \xB7 " + esc(coh.tierLabel) + "\uFF08\u6218\u672F\u843D\u5B9E " + coh.implPct + "%\uFF09</span></div>";
  return '<div class="warroom-tactics-inner">' + toolbar + cohStrip + swapHint + pitchHtml + benchHtml + launchHtml + "</div>";
}
function recentResults(s2, club2) {
  let out = [];
  for (let w of s2.weeks || [])
    for (let f of w.games || []) {
      if (!f.result || f.away === null || ![f.home, f.away].includes(club2)) continue;
      let gf = f.home === club2 ? f.result.home : f.result.away, ga = f.home === club2 ? f.result.away : f.result.home;
      out.push(gf > ga ? "W" : gf < ga ? "L" : "D");
    }
  return out.slice(-3);
}
function avgOf(list3, fn) {
  return list3.length ? (list3.reduce((sum, x) => sum + fn(x), 0) / list3.length).toFixed(1) : "\u2014";
}
function renderMatchdayWarRoom(s2, w, f, state, dailyFoldHtml = "") {
  let oppClub = f.home === s2.club ? f.away : f.home, opp = predictOpponentSetup(s2, w, oppClub), rows = table(s2), oppRankIdx = rows.findIndex((r) => r.club === oppClub), oppRow = rows[oppRankIdx] || { played: 0, pts: 0 }, oppMeta = clubDisplayMeta(s2.world, oppClub), formArr = recentResults(s2, oppClub), formHtml = formArr.length ? formArr.map((r) => '<span class="form-dot ' + r + '">' + (r === "W" ? "\u80DC" : r === "D" ? "\u5E73" : "\u8D1F") + "</span>").join("") : "<small>\u672C\u5B63\u6682\u672A\u5B8C\u8D5B</small>", cLevel = opp.profile?.level ?? 1, cStyle = opp.profile?.style ?? 0, coachNote = cLevel === 2 ? "\u9AD8\u7EA7\u4E3B\u5E05\uFF1A\u5F00\u573A\u53CA\u76D8\u4E2D\u4F1A\u968F\u6BD4\u5206\u548C\u573A\u4E0A\u6001\u52BF\u8C03\u6574\u9635\u578B\u4E0E\u6253\u6CD5\u3002" : cLevel === 1 ? "\u4E2D\u7EA7\u4E3B\u5E05\uFF1A\u4E2D\u573A\u53CA\u7279\u5B9A\u5C40\u52BF\u4F1A\u8C03\u6574\u9635\u578B\u4E0E\u6253\u6CD5\u3002" : "\u521D\u7EA7\u4E3B\u5E05\uFF1A\u5F00\u573A\u6446\u51FA\u62DB\u724C\u9635\u578B\uFF0C\u76D8\u4E2D\u5F88\u5C11\u53D8\u9635\u3002", orderLabel = orders[opp.order] || opp.order, oppPreset = PLAYER_DATA.formations[opp.formationIndex] || PLAYER_DATA.formations[0], oppBySlot = new Map(opp.rolePlayers.map((rp) => [rp.slot, rp])), oppRows = formationRows(oppPreset).slice().reverse(), miniPitch = '<div class="opp-mini-pitch" aria-label="\u5BF9\u624B\u9884\u8BA1\u9996\u53D1\u7AD9\u4F4D"><div class="opp-mini-mid" aria-hidden="true"></div>' + oppRows.flatMap((slots2, ri) => {
    let top = (11 + ri / Math.max(1, oppRows.length - 1) * 75).toFixed(1);
    return slots2.map((slot2, ci) => {
      let rp = oppBySlot.get(slot2);
      if (!rp) return "";
      let left = (slots2.length === 1 ? 50 : 12 + ci / (slots2.length - 1) * 76).toFixed(1), low = rp.energy <= 82;
      return '<button type="button" class="opp-dot' + (rp.slot === 0 ? " gk" : "") + (low ? " low" : "") + '" style="left:' + left + "%;top:" + top + '%" data-do="scout/' + esc(rp.uid) + '" title="' + esc(rp.num + "\u53F7 " + rp.player.name + " \xB7 " + rp.role + " \xB7 \u4F53\u80FD " + rp.energy + "%") + '"><b>' + rp.num + "</b><small>" + esc(rp.player.name) + "</small></button>";
    });
  }).join("") + "</div>", threatsHtml = opp.rolePlayers.filter((rp) => rp.slot > 0).map((rp) => {
    let st = s2.stats?.[rp.uid] || { games: 0, goals: 0, assists: 0 };
    return { ...rp, r: rating(rp.player), goals: st.goals || 0, assists: st.assists || 0, games: st.games || 0 };
  }).sort((a, b) => b.goals * 8 + b.assists * 5 + b.r - (a.goals * 8 + a.assists * 5 + a.r)).slice(0, 3).map((th) => {
    let tr = extractPlayerTraits(th.player, {}), statTxt = th.games ? "\u672C\u5B63 " + th.games + "\u573A " + th.goals + "\u7403 " + th.assists + "\u52A9" : "\u8BC4\u5206 " + th.r;
    return '<div class="threat-row"><div class="threat-head">' + btn("scout/" + th.uid, th.num + "\u53F7 " + esc(th.player.name), "link") + '<span class="threat-meta">' + esc(th.role) + " \xB7 " + statTxt + "</span></div><small>" + esc(tr.summaryText) + "</small></div>";
  }).join(""), absIds = [.../* @__PURE__ */ new Set([...opp.bannedIds, ...opp.outIds])], absHtml = absIds.length ? absIds.map((uid) => {
    let p = s2.world.people[uid], num = shirtOf2(s2, oppClub, uid), why = s2.life?.people?.[uid]?.out ? "\u8BF7\u5047\u7F3A\u9635" : "\u505C\u8D5B\u7F3A\u9635";
    return '<span class="intel-chip bad">' + num + "\u53F7 " + esc(p?.name || "") + "\uFF08" + esc(p?.primaryPos || "") + " \xB7 " + why + "\uFF09</span>";
  }).join("") : '<span class="intel-chip ok">\u5168\u5458\u53EF\u51FA\u6218</span>', lowHtml = opp.lowEnergyStarters.length ? opp.lowEnergyStarters.map((x) => '<span class="intel-chip warn">' + x.num + "\u53F7 " + esc(x.player.name) + "\uFF08\u4F53\u80FD " + x.energy + "%\uFF09</span>").join("") : '<span class="intel-chip ok">\u9884\u8BA1\u9996\u53D1\u4F53\u80FD\u5747\u9AD8\u4E8E 82%</span>', defs = opp.rolePlayers.filter((rp) => rp.slot > 0 && /卫/.test(rp.role)), midsAndAtt = opp.rolePlayers.filter((rp) => rp.slot > 0 && !/卫/.test(rp.role)), lowMentalCount = opp.rolePlayers.filter((rp) => (rp.player.attributes[9] ?? 5) <= 4).length, toughCount = opp.rolePlayers.filter((rp) => (rp.player.preferences?.xTough ?? 0) >= 1).length, factStats = '<div class="intel-facts"><div><small>\u9884\u8BA1\u9632\u7EBF\uFF08' + defs.length + " \u4EBA\uFF09</small><b>\u8DD1\u52A8 " + avgOf(defs, (x) => x.player.attributes[0]) + " \xB7 \u62A2\u65AD " + avgOf(defs, (x) => x.player.attributes[7]) + " \xB7 \u5934\u7403 " + avgOf(defs, (x) => x.player.attributes[10]) + "</b></div><div><small>\u9884\u8BA1\u4E2D\u524D\u573A\uFF08" + midsAndAtt.length + " \u4EBA\uFF09</small><b>\u4F20\u7403 " + avgOf(midsAndAtt, (x) => x.player.attributes[3]) + " \xB7 \u5C04\u95E8 " + avgOf(midsAndAtt, (x) => x.player.attributes[6]) + " \xB7 \u4F53\u80FD " + avgOf(midsAndAtt, (x) => x.player.attributes[2]) + "</b></div><div><small>\u9884\u8BA1\u9996\u53D1\u5FC3\u7406\u4E0E\u94F2\u62A2\u5206\u5E03</small><b>\u7CBE\u795E\u22644\uFF1A" + lowMentalCount + " \u4EBA \xB7 \u51F6\u72E0\u62A2\u65AD\uFF1A" + toughCount + " \u4EBA</b></div></div>", venue = s2.club === f.home ? "\u4E3B\u573A" : "\u5BA2\u573A", stakes = detectMatchStakes(s2, w, f), banner = '<div class="warroom-head' + (stakes ? " stakes-" + stakes.tier : "") + '"><div class="warroom-match-meta"><small>' + label(w) + " \xB7 " + dateLabel(s2, matchDay(w)) + " \xB7 " + venue + "</small>" + (stakes ? '<small class="stakes-sub">' + esc(stakes.subtitle) + "</small>" : "") + '</div><div class="warroom-vs"><div>' + mark(f.home, "sm") + "<b>" + CLUBS[f.home] + "</b></div><i>VS</i><div>" + mark(f.away, "sm") + "<b>" + CLUBS[f.away] + "</b></div></div>" + (stakes ? '<div class="warroom-stakes-badge ' + stakes.tier + '">' + esc(stakes.badge) + "</div>" : '<div class="warroom-tag">\u540C\u5C4F\u6218\u524D\u5907\u6218\u5BA4</div>') + "</div>", oppCoh = previewLiveCohesion(s2, oppClub, opp.formationIndex, opp.starters), intelCol = '<section class="warroom-intel"><div class="intel-head">' + mark(oppClub, "sm") + '<div><div class="identity-title"><h3>\u5BF9\u624B\u6218\u524D\u60C5\u62A5 \xB7 ' + CLUBS[oppClub] + '</h3><span class="tier-pill tier-' + (oppMeta.tierKey || "contender") + '">' + esc(oppMeta.tierLabel) + "</span></div><small>\u6392\u540D\u7B2C " + (oppRankIdx + 1) + " / 10\uFF08" + oppRow.pts + " \u5206\uFF09 \xB7 \u8FD1 3 \u573A\uFF1A" + formHtml + '</small></div></div><div class="intel-coach"><div><b>' + esc(opp.coach?.name || "\u4E3B\u6559\u7EC3") + "</b> \xB7 " + levels[cLevel] + "\xB7" + styles[cStyle] + " \xB7 \u9884\u8BA1 <b>" + esc(opp.formationName) + "</b> \xB7 " + esc(orderLabel) + "</div><small>" + coachNote + "</small><small>\u9884\u8BA1\u9635\u5BB9\u78E8\u5408\uFF1A<b>" + oppCoh.effective + "%</b>\uFF08" + esc(oppCoh.tierLabel) + " \xB7 \u6218\u672F\u843D\u5B9E " + oppCoh.implPct + "%\uFF09</small></div>" + miniPitch + '<small class="pitch-cap">\u70B9\u51FB\u5BF9\u624B\u5706\u70B9\u53EF\u76F4\u63A5\u67E5\u770B\u7403\u5458 12 \u9879\u5B8C\u6574\u5C5E\u6027\uFF08\u6A59\u8FB9\u8868\u793A\u4F53\u80FD\u226482%\uFF09</small><div class="intel-block"><h4>\u5934\u53F7\u91CD\u70B9\u4EBA\u7269</h4>' + threatsHtml + '</div><div class="intel-block"><h4>\u7F3A\u9635 / \u505C\u8D5B</h4><div class="intel-chips">' + absHtml + '</div></div><div class="intel-block"><h4>\u4F53\u80FD\u4F4E\u4E8E 82% \u9884\u8BA1\u9996\u53D1</h4><div class="intel-chips">' + lowHtml + '</div></div><div class="intel-block"><h4>\u5BA2\u89C2\u6570\u636E\u6458\u8981</h4>' + factStats + "</div></section>", tacticsCol = '<section class="warroom-tactics"><div class="line"><h3>\u6211\u65B9\u672C\u573A\u6392\u9635\u4E0E\u6218\u672F</h3><small>\u4EC5\u672C\u8F6E\u751F\u6548 \xB7 \u4E0B\u8F6E\u6062\u590D\u5E38\u7528</small></div>' + renderLineupBoard(s2, state, { mode: "matchday", showLaunch: !0, fixture: f }) + "</section>";
  return banner + '<div class="warroom-grid">' + intelCol + tacticsCol + "</div>" + (dailyFoldHtml ? '<details class="daily-fold"><summary>\u5C55\u5F00\u65E5\u5E38\u770B\u677F\uFF08\u7403\u5708\u70ED\u8BAE \xB7 \u79EF\u5206\u699C \xB7 \u4E0A\u573A\u8BCA\u65AD \xB7 \u6700\u65B0\u6D88\u606F\uFF09</summary>' + dailyFoldHtml + "</details>" : "");
}

// src/game/audio/sfx-engine.js
var PREFS_KEY = "football-audio-prefs", DEFAULT_AUDIO_MANIFEST = {
  bgm: { file: "match-music.mp3", volume: 0.22, loop: !0, label: "\u6BD4\u8D5B\u80CC\u666F\u97F3\u4E50" },
  kick: { file: "kick.mp3", volume: 0.55, label: "\u4F20\u5C04\u8E22\u7403\u58F0" },
  goal: { file: "goal-cheer.mp3", volume: 0.72, label: "\u8FDB\u7403\u6B22\u547C\u58F0" },
  whistle_start: { file: "whistle-start.wav", volume: 0.45, label: "\u5F00\u7403\u54E8\u58F0" },
  whistle_foul: { file: "whistle-foul.wav", volume: 0.42, label: "\u5224\u7F5A\u77ED\u54E8" },
  whistle_half: { file: "whistle-half.wav", volume: 0.45, label: "\u4E2D\u573A\u53CC\u54E8" },
  whistle_end: { file: "whistle-end.wav", volume: 0.48, label: "\u7EC8\u573A\u54E8\u58F0" },
  save: { file: "save.wav", volume: 0.55, label: "\u6251\u6551/\u5C01\u5835" },
  shout_good: { file: "shout-good.wav", volume: 0.42, label: "\u558A\u8BDD\u9F13\u821E" },
  shout_bad: { file: "shout-bad.wav", volume: 0.4, label: "\u558A\u8BDD\u62B5\u89E6" },
  breakthrough: { file: "breakthrough.wav", volume: 0.48, label: "\u7A81\u7834\u559C\u62A5" },
  ceremony: { file: "ceremony.wav", volume: 0.56, label: "\u593A\u51A0/\u76DB\u5178\u793C\u4E50" },
  event: { file: "event.wav", volume: 0.4, label: "\u91CD\u5927\u4E8B\u4EF6\u63D0\u793A" },
  deal: { file: "deal.wav", volume: 0.45, label: "\u7B7E\u7EA6/\u9009\u79C0\u786E\u8BA4" }
}, FALLBACK_TONES = {
  whistle_start: [[0, 0.3, 1850]],
  whistle_foul: [[0, 0.16, 1960]],
  whistle_half: [[0, 0.15, 1850], [0.22, 0.28, 1780]],
  whistle_end: [[0, 0.12, 1850], [0.18, 0.12, 1820], [0.36, 0.48, 1720]],
  save: [[0, 0.14, 150]],
  kick: [[0, 0.08, 180]],
  goal: [[0, 0.22, 523.25], [0.12, 0.32, 659.25], [0.24, 0.45, 783.99]],
  shout_good: [[0, 0.16, 523.25], [0.1, 0.22, 659.25]],
  shout_bad: [[0, 0.16, 330], [0.1, 0.22, 247]],
  breakthrough: [[0, 0.16, 523.25], [0.1, 0.16, 659.25], [0.2, 0.2, 784], [0.3, 0.32, 1046.5]],
  ceremony: [[0, 0.26, 523.25], [0.2, 0.26, 659.25], [0.4, 0.55, 783.99]],
  event: [[0, 0.16, 440], [0.11, 0.22, 587.33]],
  deal: [[0, 0.14, 587.33], [0.1, 0.24, 880]]
}, manifest = { ...DEFAULT_AUDIO_MANIFEST }, baseDir = "./assets/audio/", manifestPromise = null, bgmEl = null, audioCtx = null, unlocked = !1, sfxPool = /* @__PURE__ */ new Map();
function hasBrowserAudio() {
  return typeof globalThis.Audio == "function" && typeof globalThis.window < "u";
}
function clampVol(v, fallback = 0.5) {
  let n = Number(v);
  return Number.isFinite(n) ? Math.max(0, Math.min(1, n)) : fallback;
}
function getAudioPrefs() {
  try {
    let raw = globalThis.localStorage?.getItem(PREFS_KEY);
    if (!raw) return { sfx: !0, bgm: !1 };
    let parsed = JSON.parse(raw);
    return {
      sfx: typeof parsed?.sfx == "boolean" ? parsed.sfx : !0,
      bgm: typeof parsed?.bgm == "boolean" ? parsed.bgm : !1
    };
  } catch {
    return { sfx: !0, bgm: !1 };
  }
}
function setAudioPrefs(next2) {
  let cur = getAudioPrefs(), merged = {
    sfx: typeof next2?.sfx == "boolean" ? next2.sfx : cur.sfx,
    bgm: typeof next2?.bgm == "boolean" ? next2.bgm : cur.bgm
  };
  try {
    globalThis.localStorage?.setItem(PREFS_KEY, JSON.stringify(merged));
  } catch {
  }
  if (!merged.bgm && bgmEl)
    try {
      bgmEl.pause();
    } catch {
    }
  return merged;
}
function toggleSfx() {
  let cur = getAudioPrefs();
  return setAudioPrefs({ sfx: !cur.sfx });
}
function normalizeUrl(file) {
  return /^(https?:|data:|\/|\.\/)/.test(file) ? file : (baseDir.endsWith("/") ? baseDir : baseDir + "/") + file;
}
function loadAudioManifest(url = "./assets/audio/") {
  if (baseDir = url.endsWith(".json") ? url.slice(0, url.lastIndexOf("/") + 1) : url.endsWith("/") ? url : url + "/", typeof globalThis.fetch != "function" || !hasBrowserAudio())
    return Promise.resolve(manifest);
  if (manifestPromise) return manifestPromise;
  let jsonUrl = url.endsWith(".json") ? url : baseDir + "manifest.json";
  return manifestPromise = globalThis.fetch(jsonUrl, { cache: "no-cache" }).then((r) => r && r.ok ? r.json() : null).then((data2) => {
    if (data2 && typeof data2 == "object") {
      let next2 = { ...DEFAULT_AUDIO_MANIFEST };
      for (let [key2, entry] of Object.entries(data2)) {
        if (!entry || typeof entry != "object" || typeof entry.file != "string" || !entry.file.trim()) continue;
        let prev = DEFAULT_AUDIO_MANIFEST[key2] || {};
        next2[key2] = {
          ...prev,
          ...entry,
          file: entry.file.trim(),
          volume: clampVol(entry.volume, prev.volume ?? 0.5)
        };
      }
      if (manifest = next2, sfxPool.clear(), bgmEl) {
        let prevPlaying = !bgmEl.paused;
        try {
          bgmEl.pause();
        } catch {
        }
        bgmEl = null, prevPlaying && getAudioPrefs().bgm && syncBgm(!0);
      }
    }
    return manifest;
  }).catch(() => manifest), manifestPromise;
}
function ensureAudioCtx() {
  if (audioCtx) return audioCtx;
  let Ctor = globalThis.AudioContext || globalThis.webkitAudioContext;
  if (typeof Ctor != "function") return null;
  try {
    audioCtx = new Ctor();
  } catch {
    return null;
  }
  return audioCtx;
}
function unlockAudioEngine() {
  if (unlocked = !0, !hasBrowserAudio()) return;
  let ctx = ensureAudioCtx();
  ctx && ctx.state === "suspended" && ctx.resume?.().catch(() => {
  });
}
function playFallbackTone(key2, vol = 0.25) {
  let seq = FALLBACK_TONES[key2];
  if (!seq || !hasBrowserAudio()) return;
  let ctx = ensureAudioCtx();
  if (ctx)
    try {
      ctx.state === "suspended" && ctx.resume?.().catch(() => {
      });
      let now = ctx.currentTime, gainVal = Math.max(0.02, Math.min(0.22, vol * 0.28));
      for (let [start, dur, freq] of seq) {
        let osc = ctx.createOscillator(), g = ctx.createGain();
        osc.type = key2.startsWith("whistle") ? "sine" : "triangle", osc.frequency.setValueAtTime(freq, now + start), g.gain.setValueAtTime(1e-4, now + start), g.gain.linearRampToValueAtTime(gainVal, now + start + 0.015), g.gain.exponentialRampToValueAtTime(1e-4, now + start + dur), osc.connect(g), g.connect(ctx.destination), osc.start(now + start), osc.stop(now + start + dur + 0.02);
      }
    } catch {
    }
}
function playCue(key2, { volumeScale = 1, force = !1 } = {}) {
  if (!hasBrowserAudio() || !force && !getAudioPrefs().sfx) return !1;
  let entry = manifest[key2] || DEFAULT_AUDIO_MANIFEST[key2];
  if (!entry) return !1;
  let vol = clampVol(entry.volume * volumeScale, 0.45);
  if (vol <= 0) return !1;
  try {
    let base = sfxPool.get(key2);
    base || (base = new globalThis.Audio(normalizeUrl(entry.file)), base.preload = "auto", sfxPool.set(key2, base));
    let inst = base.paused ? base : base.cloneNode();
    inst.volume = vol, inst.currentTime = 0;
    let p = inst.play?.();
    return p && typeof p.catch == "function" && p.catch(() => {
      unlocked && playFallbackTone(key2, vol);
    }), !0;
  } catch {
    return unlocked && playFallbackTone(key2, vol), !1;
  }
}
function syncBgm(shouldPlay) {
  if (!hasBrowserAudio()) return !1;
  if (!!!(shouldPlay && getAudioPrefs().bgm)) {
    if (bgmEl)
      try {
        bgmEl.pause();
      } catch {
      }
    return !1;
  }
  let entry = manifest.bgm || DEFAULT_AUDIO_MANIFEST.bgm;
  try {
    bgmEl || (bgmEl = new globalThis.Audio(normalizeUrl(entry.file)), bgmEl.loop = entry.loop !== !1), bgmEl.volume = clampVol(entry.volume, 0.22);
    let p = bgmEl.play?.();
    return p && typeof p.catch == "function" && p.catch(() => {
    }), !0;
  } catch {
    return !1;
  }
}

// src/game/competition/office.js
var NAV_GROUPS = [
  { key: "home", label: "\u529E\u516C\u5BA4", subs: [["home", "\u529E\u516C\u5BA4"]] },
  { key: "team", label: "\u9635\u5BB9\u4E0E\u6218\u672F", subs: [["team", "\u4E00\u7EBF\u961F\u4E0E\u9752\u8BAD"], ["tactics", "\u6218\u672F\u4E0E\u9635\u578B"]] },
  { key: "market", label: "\u8F6C\u4F1A\u4E0E\u4FF1\u4E50\u90E8", subs: [["market", "\u5F15\u63F4\u5E02\u573A"], ["board", "\u8463\u4E8B\u4F1A\u4E0E\u804C\u5458"], ["draft", "\u9009\u79C0\u4E0E\u9752\u8BAD\u6C60"]] },
  { key: "calendar", label: "\u8D5B\u7A0B\u4E0E\u699C\u5355", subs: [["calendar", "\u8D5B\u5B63\u65E5\u5386"], ["league", "\u79EF\u5206\u4E0E\u676F\u8D5B"]] },
  { key: "boss", label: "\u8DB3\u575B\u6C5F\u6E56", subs: [["boss", "\u6C5F\u6E56\u8C31"], ["news", "\u8DB3\u575B\u52A8\u6001"]] },
  { key: "mail", label: "\u6536\u4EF6\u7BB1", subs: [["mail", "\u6536\u4EF6\u7BB1"], ["journal", "\u6267\u6559\u624B\u8BB0"]] }
], ALL_TABS = /* @__PURE__ */ new Set([...NAV_GROUPS.flatMap((g) => g.subs.map(([k]) => k)), "save"]), groupOf = (t) => NAV_GROUPS.find((g) => g.subs.some(([k]) => k === t)) || null, saveIcon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>', versionLabel = RELEASE.gameVersion === "v6.9" && (globalThis.location?.pathname?.includes("/preview/") || globalThis.location?.hostname === "127.0.0.1") ? "8.0 \u9884\u89C8" : RELEASE.gameVersion.replace(/^v/i, ""), logo = '<div class="brand"><svg width="32" height="36" viewBox="0 0 32 36" fill="none" aria-hidden="true"><path d="M2 2H30V17Q30 26 16 34Q2 26 2 17Z" fill="#c7f77c"/><path d="M7 9H25M7 14H14V24M25 14H19V24" stroke="#15322b" stroke-width="3.6"/></svg><div>\u8DB3\u7403\u6218\u672F\u6559\u7EC3<small>\u804C\u4E1A\u751F\u6DAF\u3000/\u3000' + versionLabel + "</small></div></div>";
function recover() {
  let backup = checkpoint();
  return backup ? card("\u6700\u8FD1\u56DE\u9000\u70B9", "<p>" + CLUBS[backup.club] + " \xB7 \u7B2C " + backup.season + " \u5B63 \xB7 " + dateLabel(backup) + '\u3002\u8DE8\u5B63\u6216\u8986\u76D6\u5DF2\u6709\u5B58\u6863\u524D\u81EA\u52A8\u4FDD\u7559\u4E00\u4EFD\u3002\u4E09\u4E2A\u4F4D\u7F6E\u5171\u4EAB\uFF0C\u4E0B\u4E00\u6B21\u8986\u76D6\u4F1A\u66F4\u65B0\u8FD9\u4EFD\u5907\u4EFD\u3002</p><div class="actions">' + btn("rescue", "\u5BFC\u51FA\u56DE\u9000\u70B9") + slots.map((n) => btn("restore/" + n, "\u6062\u590D\u5230 0" + n)).join("") + "</div>") : "";
}
function files(open) {
  return slots.map((n) => {
    let t, broken = !1;
    try {
      t = read(n);
    } catch {
      broken = !0;
    }
    return '<section class="slot"><small>\u5B58\u6863 0' + n + (open && active() === n ? " \xB7 \u5F53\u524D" : "") + "</small><h3>" + (t ? CLUBS[t.club] : broken ? "\u5B58\u6863\u5F02\u5E38" : "\u7A7A\u5B58\u6863") + "</h3><p>" + (t ? esc(t.world.people[t.world.managerId].name) + " \xB7 \u7B2C " + t.season + " \u8D5B\u5B63<br>" + dateLabel(t) : "\u53EF\u65B0\u5EFA\u751F\u6DAF\u6216\u5BFC\u5165\u5907\u4EFD") + '</p><div class="actions">' + (t ? btn("load/" + n, "\u7EE7\u7EED", "primary") + btn("export/" + n, "\u5BFC\u51FA") : broken ? btn("export/" + n, "\u5BFC\u51FA\u539F\u6587\u4EF6") : "") + btn("new/" + n, t ? "\u91CD\u65B0\u5F00\u6863" : "\u65B0\u5EFA\u751F\u6DAF", t ? "" : n === 1 ? "primary" : "") + btn("import/" + n, "\u5BFC\u5165") + "</div></section>";
  }).join("");
}
function identity(c, mode = "tiered", seed = 12345) {
  return clubIdentityCard(c, mode, seed);
}
function lobby(n) {
  return '<div class="lobby"><header>' + logo + '<a href="./index.html">\u53CB\u8C0A\u8D5B \u2197</a></header>' + (n ? '<form id="create"><small>\u65B0\u5EFA\u751F\u6DAF\u3000/\u3000\u5B58\u6863 0' + n + '</small><h1>\u7B7E\u7EA6\u6267\u6559</h1><label>\u4E3B\u6559\u7EC3\u59D3\u540D<input required id="coach" maxlength="18" placeholder="\u8F93\u5165\u59D3\u540D" value="\u6797\u6559\u7EC3"></label><label>\u6267\u6559\u4FF1\u4E50\u90E8<select id="club">' + opts(CLUBS, 0) + '</select></label><div id="club-note">' + identity(0, "tiered", 12345) + '</div><label>\u4E16\u754C\u8BBE\u5B9A<select id="mode"><option value="tiered">\u771F\u5B9E\u9636\u68AF \xB7 10\u961F\u9C9C\u660E\u98CE\u683C\u4E0E\u82F1\u8D85\u5F0F\u79EF\u5206\u5206\u5E03</option><option value="random">\u968F\u673A\u6D17\u724C \xB7 \u4FDD\u7559\u7403\u98CE\u4EBA\u8BBE\uFF0C\u5F3A\u5F31\u6863\u4F4D\u968F\u673A</option><option value="classic">\u7ECF\u5178\u5747\u8861 \xB7 \u6CBF\u7528\u539F\u7248\u76F8\u8FD1\u5B9E\u529B\u540D\u5355</option></select></label><label>\u4E16\u754C\u79CD\u5B50<input type="number" min="1" max="4294967295" id="seed" value="' + (1 + Math.floor(Math.random() * 999999)) + '" required></label><p>10 \u652F\u7403\u961F \xB7 18 \u8F6E\u8054\u8D5B \xB7 \u5355\u573A\u6DD8\u6C70\u676F\u8D5B\u3002\u6DF1\u8015\u7403\u5E02\u7ECF\u8425\u4E0E\u8DB3\u575B\u4EBA\u8109\uFF0C\u5173\u7CFB\u4E0E\u58F0\u671B\u7275\u52A8\u5168\u8054\u76DF\uFF1B\u7EDD\u4E0D\u5F3A\u5236\u4E0B\u8BFE\uFF0C\u6210\u7EE9\u51FA\u8272\u4EA6\u53EF\u5E94\u9080\u95EF\u8361\u5176\u4ED6\u7403\u961F\u3002</p><div class="actions"><button class="primary" id="start-league">\u7B7E\u7EA6\u5E76\u53C2\u52A0\u9009\u79C0</button>' + btn("menu", "\u8FD4\u56DE") + "</div></form>" : '<div class="hero"><small>\u4E3B\u6559\u7EC3\u751F\u6DAF\u3000\u3000 10 \u652F\u7403\u961F\u3000/\u300018 \u8F6E\u8054\u8D5B\u3000/\u3000\u6DD8\u6C70\u676F\u8D5B</small><h1>\u4ECE\u7B2C\u4E00\u4EFD\u5408\u540C\u5F00\u59CB</h1><p>\u662F\u8BA9\u8001\u5C06\u518D\u8E22\u4E00\u5E74\uFF0C\u8FD8\u662F\u628A\u9996\u53D1\u7559\u7ED9\u521A\u51FA\u9053\u7684\u5C0F\u5C06\uFF1F<br>\u4ECE\u4F60\u7B7E\u7EA6\u7684\u90A3\u5929\u8D77\uFF0C\u8FD9\u652F\u7403\u961F\u7531\u4F60\u5E26\u3002</p><div class="crests">' + CLUBS.map((n2, c) => mark(c, "sm")).join("") + '</div></div><div class="slots">' + files(!1) + "</div>" + recover() + "<p>\u672C\u673A\u81EA\u52A8\u5B58\u6863\u3002\u6362\u8BBE\u5907\u524D\u8BF7\u5148\u5BFC\u51FA\u3002</p>") + "</div>";
}
function nextAction(s2) {
  if (s2.draft.active) return btn("go/draft", "\u53C2\u52A0\u9009\u79C0\u3000\u2192", "primary");
  if (waiting(s2)) return btn("go/mail", "\u5904\u7406\u51B3\u5B9A\u3000\u2192", "primary");
  let w = currentWeek(s2);
  return w ? s2.prepared !== w.kind + "-" + w.round ? btn("advance", "\u63A8\u8FDB\u65E5\u5386\u3000\u2192", "primary") : mine(s2, w) ? btn("play", "\u6267\u6559\u672C\u573A\u3000\u2192", "primary") : btn("simulate", "\u5B8C\u6210\u672C\u8F6E\u3000\u2192", "primary") : s2.offseason?.status === "offers" ? btn("go/home", "\u67E5\u770B\u7ECF\u8425\u7ED3\u7B97\u4E0E\u9080\u7EA6\u3000\u2192", "primary") : btn("next", "\u8FDB\u5165\u4E0B\u4E00\u8D5B\u5B63\u3000\u2192", "primary");
}
function score(f) {
  return f.away === null ? "\u8F6E\u7A7A" : f.result ? f.result.home + " \u2013 " + f.result.away + (f.result.penalties ? "\uFF08\u70B9\u7403 " + f.result.penalties.join("\u2013") + "\uFF09" : "") : "VS";
}
function standings(s2, short = !1) {
  let rows = table(s2), pos = rows.findIndex((t) => t.club === s2.club), lo = short ? Math.max(0, Math.min(pos - 2, 5)) : 0;
  return grid(short ? ["#", "\u7403\u961F", "\u8D5B", "\u51C0\u80DC", "\u5206"] : ["#", "\u7403\u961F", "\u8D5B", "\u80DC", "\u5E73", "\u8D1F", "\u5F97", "\u5931", "\u51C0\u80DC", "\u5206"], rows.slice(lo, short ? lo + 5 : 10).map((t, i) => row([lo + i + 1, btn("clubNews/" + t.club, CLUBS[t.club], "link"), t.played, ...short ? [] : [t.w, t.d, t.l, t.gf, t.ga], t.gf - t.ga, "<b>" + t.pts + "</b>"], s2.club === t.club)));
}
function mail(s2, short, only = !1) {
  return s2.draft.active ? "<p>\u8BF7\u5148\u8865\u9F50\u6CE8\u518C\u540D\u5355\u3002</p>" + nextAction(s2) : [...s2.inbox].sort((a, b) => +!!(b.choices && !b.answer) - +!!(a.choices && !a.answer)).slice(0, only ? 1 : short ? 3 : void 0).map((m) => "<article><small>" + dateLabel(s2, m.day) + "</small><h4>" + esc(m.title) + "</h4><p>" + esc(m.body) + "</p>" + (m.arc != null ? scene(s2, m) : "") + (m.arc == null && m.uid && s2.world.clubs[s2.club].shirts.includes(m.uid) ? btn("profile/" + m.uid, "\u67E5\u770B\u7403\u5458", "link") : "") + (m.answer ? "<strong>\u5DF2\u9009\u62E9\u3000" + esc(m.answer) + "</strong>" + (m.resolution ? "<p>" + esc(m.resolution) + "</p>" : "") : m.choices && m !== waiting(s2) ? "<small>\u8BF7\u5148\u5904\u7406\u4E0A\u65B9\u7684\u51B3\u5B9A</small>" : m.choices ? '<div class="actions">' + m.choices.map(([k, t]) => btn("answer/" + m.id + "/" + k, esc(t))).join("") + "</div>" : "") + "</article>").join("") || "<p>\u6682\u65E0\u6D88\u606F</p>";
}
function offseasonPanel(s2) {
  let os = s2.offseason;
  if (!os) return nextAction(s2);
  let awardsHtml = s2.seasonAwards?.length ? '<div class="award-strip">' + s2.seasonAwards.map((a) => '<div class="award-chip"><small>' + esc(a.label) + "</small>" + reportLink(s2, a.uid) + "<span>" + CLUBS[a.club] + " \xB7 " + esc(a.detail) + "</span></div>").join("") + "</div>" : "", xiLine = s2.seasonBestXI?.length ? "<small>\u8D5B\u5B63\u6700\u4F73\u9635\u5BB9\uFF0811\u4EBA\uFF09\uFF1A" + s2.seasonBestXI.map((x) => esc(x.name) + "\uFF08" + CLUBS[x.club] + "\uFF09").join(" \xB7 ") + "</small><br>" : "", galaBtn = s2.seasonAwards?.length ? btn("openGala", "\u{1F3C6} \u91CD\u6E29\u5E74\u5EA6\u9881\u5956\u76DB\u5178") : "", deltaStr = os.heatDelta > 0 ? "+" + os.heatDelta : String(os.heatDelta || 0), deltaCls = os.heatDelta > 0 ? "gain" : os.heatDelta < 0 ? "warn" : "", midLine = os.midShareNext != null ? " \xB7 \u4E0B\u5B63\u4E2D\u95F4\u76D8\u4EFD\u989D " + os.midShareBefore + "% \u2192 <b>" + os.midShareNext + "%</b>\uFF08" + money(os.midNext || 0) + "\uFF09" : "", fiscalLine = os.carrySales != null ? "<br><small>\u8D22\u5E74\u7ED3\u8D26\uFF1A\u5356\u4EBA\u7559\u5B58\u7ED3\u8F6C <b>" + money(os.carrySales) + "</b>\uFF08\u4E0A\u9650 2,500 \u4E07\uFF09 \xB7 \u672C\u5B63\u65E5\u5E38\u672A\u7528\u4F59\u989D " + money(os.clearedOp || 0) + " \u4E0A\u7F34\u80A1\u4E1C\u6E05\u96F6\uFF08\u7EDD\u4E0D\u901A\u80C0\uFF09</small>" : "", heatLine = os.heatBefore != null ? "<small>\u7403\u5E02\u70ED\u5EA6 " + os.heatBefore + " \u2192 " + os.heatAfter + '\uFF08<span class="' + deltaCls + '">' + deltaStr + "</span>\uFF09" + midLine + "</small>" + fiscalLine : "", offersHtml = os.offers?.length ? '<div class="offer-grid">' + os.offers.map((o) => '<div class="offer-card"><div class="club">' + mark(o.club, "sm") + "<div><b>" + CLUBS[o.club] + "</b><small>\u4E0A\u5B63\u7B2C " + o.rank + " \u540D \xB7 \u5B9E\u529B\u7B2C " + o.power + " \xB7 \u4E0B\u5B63\u56FA\u5B9A\u5927\u76D8 " + money(o.budget) + "</small></div></div><p>" + esc(o.reason) + "</p>" + btn("nextClub/" + o.club, "\u63A5\u53D7\u9080\u7EA6\u524D\u5F80 " + CLUBS[o.club] + " \u2192") + "</div>").join("") + "</div>" : "";
  return '<div class="offseason-box">' + awardsHtml + xiLine + heatLine + "<p>" + esc(os.summary) + "</p>" + offersHtml + '<div class="actions">' + btn("next", "\u7EE7\u7EED\u6267\u6559 " + CLUBS[s2.club] + "\uFF0C\u8FDB\u5165\u4E0B\u4E00\u8D5B\u5B63 \u2192", "primary") + galaBtn + "</div></div>";
}
function buzzItemsHtml(s2, limit = 4) {
  let list3 = (s2.buzz || []).slice(0, limit);
  return list3.length ? '<div class="buzz-list">' + list3.map((b) => {
    let p = b.uid ? s2.world.people[b.uid] : null, av = p?.portrait ? '<canvas class="saka-avatar" width="112" height="112" data-head="' + esc(p.portrait) + '" aria-hidden="true"></canvas>' : '<span class="saka-avatar-fallback ' + (b.kind === "media" ? "staff" : "fan") + '" aria-hidden="true">' + (b.kind === "media" ? "\u5A92" : "\u5708") + "</span>", authorHtml = p ? btn("scout/" + b.uid, esc(b.author), "link") : "<b>" + esc(b.author) + "</b>";
    return '<div class="buzz-item">' + av + '<div class="buzz-body"><div class="buzz-head">' + authorHtml + "<small>" + esc(b.tag) + "</small></div><p>" + esc(b.text) + "</p></div></div>";
  }).join("") + "</div>" : "<p>\u65B0\u8D5B\u5B63\u521A\u5F00\uFF0C\u9996\u8F6E\u8D5B\u540E\u5C06\u5237\u51FA\u5A92\u4F53\u9510\u8BC4\u4E0E\u5916\u961F\u7403\u5458\u793E\u5A92\u52A8\u6001\u3002</p>";
}
function buzzCard(s2) {
  let pills = repLabels(s2).map((x) => "<span>" + esc(x) + "</span>").join("");
  return card("\u7403\u5708\u70ED\u8BAE \xB7 \u672C\u5468\u6C5F\u6E56\u98CE\u58F0", '<div class="rep-pills"><small>\u6C5F\u6E56\u53E3\u7891\uFF1A</small>' + pills + "</div>" + buzzItemsHtml(s2, 4), btn("go/news", "\u8DB3\u575B \u2197", "link"));
}
function home2(s2, state) {
  let w = currentWeek(s2), f = mine(s2, w), t = s2.world.clubs[s2.club], rows = table(s2), rank = rows.findIndex((r) => r.club === s2.club), action = !!(w && s2.prepared === w.kind + "-" + w.round), opNow = clubOpCash(s2), salesNow = clubSalesCash(s2), spendNow = spendableCash(s2), metricsBar = '<div class="metrics">' + [["\u8054\u8D5B\u6392\u540D", rows[rank].played ? rank + 1 + " / 10 \xB7 " + rows[rank].pts + " \u5206" : "\u672A\u8D5B"], ["\u8D5B\u5B63\u76EE\u6807", "\u524D " + t.target + " \u540D"], ["\u53EF\u81EA\u7531\u652F\u914D\uFF08\u65E5\u5E38 " + money(opNow) + " + \u7559\u5B58 " + money(salesNow) + "\uFF09", money(spendNow)], ["\u672C\u5B63\u5A01\u671B\u70B9", fmt(s2.points)]].map(([a, b]) => "<div><small>" + a + "</small><b>" + b + "</b></div>").join("") + "</div>", games = s2.weeks.flatMap((wk) => wk.games.filter((g) => g.result && [g.home, g.away].includes(s2.club))).slice(-5).reverse(), lastDiag = games[0] ? matchDiagnosis(s2, games[0], s2.club) : { lines: [], pills: [] }, lg = games[0] && s2.lastGrowth?.fixtureId === games[0].id ? s2.lastGrowth : null, growthDigestHtml = "";
  if (lg) {
    let parts = [];
    if (lg.top?.length && parts.push("<div><b>\u5B9E\u6218\u6210\u957F\uFF1A</b>" + lg.top.map((x) => (x.num ? x.num + "\u53F7 " : "") + esc(x.name) + " +" + x.gain + "%\uFF08" + (x.broke ? "\u2605\u7A81\u7834\xB7" + esc(x.detail) : x.xp + "%") + "\uFF09").join(" \xB7 ") + "</div>"), lg.cohesion) {
      let cm = cohesionMeta(lg.cohesion.after);
      parts.push('<div class="coh-line">\u9635\u5BB9\u78E8\u5408\uFF1A' + lg.cohesion.before + "% \u2192 " + lg.cohesion.after + "%\uFF08" + (lg.cohesion.delta >= 0 ? "+" : "") + lg.cohesion.delta + "% \xB7 " + esc(cm.tierLabel) + " \xB7 \u6218\u672F\u843D\u5B9E " + cm.implPct + "%\uFF09</div>");
    }
    parts.length && (growthDigestHtml = '<div class="growth-digest">' + parts.join("") + "</div>");
  }
  let diagCard = lastDiag.lines.length || growthDigestHtml ? '<div class="match-diag"><small>\u4E0A\u573A\u6218\u672F\u8BCA\u65AD \xB7 ' + CLUBS[games[0].home] + " " + score(games[0]) + " " + CLUBS[games[0].away] + "</small>" + lastDiag.lines.map((l) => "<p>" + esc(l) + "</p>").join("") + (lastDiag.pills.length ? '<div class="diag-pills">' + lastDiag.pills.map((x) => "<span>" + esc(x) + "</span>").join("") + "</div>" : "") + growthDigestHtml + "</div>" : "", dailyCols = '<div class="cols"><div>' + (waiting(s2) ? "" : desk(s2)) + (waiting(s2) ? "" : card("\u6700\u65B0\u6D88\u606F", mail(s2, !0), btn("go/mail", "\u6536\u4EF6\u7BB1 \u2197", "link"))) + "</div><div>" + buzzCard(s2) + card("\u8054\u8D5B\u6392\u540D", standings(s2, !0), btn("go/league", "\u5168\u699C \u2197", "link")) + card("\u8FD1\u671F\u8D5B\u679C", games.length ? diagCard + games.map((g) => '<div class="result"><span>' + CLUBS[g.home] + "</span><b>" + score(g) + "</b><span>" + CLUBS[g.away] + "</span></div>").join("") : "<p>\u65B0\u8D5B\u5B63\u5C1A\u672A\u5F00\u8D5B</p>") + "</div></div>";
  if (w && f && action && !waiting(s2))
    return metricsBar + renderMatchdayWarRoom(s2, w, f, state, dailyCols);
  let headline = w ? '<div class="line"><small>' + label(w) + "\u3000 /\u3000" + dateLabel(s2, matchDay(w)) + "</small><small>" + (f ? s2.club === f.home ? "\u4E3B\u573A" : "\u5BA2\u573A" : "\u672C\u8F6E") + "</small></div>" + (f ? '<div class="versus"><div>' + mark(f.home) + "<b>" + CLUBS[f.home] + "</b></div><i>VS</i><div>" + mark(f.away) + "<b>" + CLUBS[f.away] + "</b></div></div>" : "<h2>" + (w.games.some((g) => g.result && [g.home, g.away].includes(s2.club)) ? "\u672C\u961F\u6BD4\u8D5B\u5DF2\u7ED3\u675F" : "\u672C\u8F6E\u6CA1\u6709\u672C\u961F\u6BD4\u8D5B") + "</h2>") + '<div class="actions">' + nextAction(s2) + (f && action ? btn("simulate", "\u4EA4\u7ED9\u52A9\u6559\u5E76\u5B8C\u6210\u672C\u8F6E") : "") + btn("go/tactics", "\u5E38\u7528\u6218\u672F") + "</div>" : "<small>\u8D5B\u5B63\u56DE\u987E</small><h2>\u8054\u8D5B\u7B2C " + (rank + 1) + " \u540D</h2><p>\u8054\u8D5B\u51A0\u519B\u3000" + CLUBS[rows[0].club] + "\u3000 /\u3000 \u676F\u8D5B\u51A0\u519B\u3000" + CLUBS[cupWinner(s2)] + "</p><p>\u5E74\u5EA6\u6700\u4F73\u6559\u7EC3\u3000" + esc(s2.bestName || s2.world.people[s2.world.clubs[s2.best].boss]?.name) + "</p>" + offseasonPanel(s2);
  return metricsBar + '<div class="cols"><div>' + (waiting(s2) ? '<section class="urgent"><small>\u7B49\u5F85\u4F60\u7684\u51B3\u5B9A</small>' + mail(s2, !0, !0) + "</section>" : "") + '<div class="match">' + headline + (action && s2.world.parallel ? "<small data-warm></small>" : "") + "</div>" + (waiting(s2) ? "" : desk(s2)) + (waiting(s2) ? "" : card("\u6700\u65B0\u6D88\u606F", mail(s2, !0), btn("go/mail", "\u6536\u4EF6\u7BB1 \u2197", "link"))) + "</div><div>" + buzzCard(s2) + card("\u8054\u8D5B\u6392\u540D", standings(s2, !0), btn("go/league", "\u5168\u699C \u2197", "link")) + card("\u8FD1\u671F\u8D5B\u679C", games.length ? diagCard + games.map((g) => '<div class="result"><span>' + CLUBS[g.home] + "</span><b>" + score(g) + "</b><span>" + CLUBS[g.away] + "</span></div>").join("") : "<p>\u65B0\u8D5B\u5B63\u5C1A\u672A\u5F00\u8D5B</p>") + "</div></div>";
}
function tactics(s2, state) {
  let w = currentWeek(s2), hasMatchday = !!(w && s2.prepared === w.kind + "-" + w.round && s2.matchday?.key === w.kind + "-" + w.round), mode = hasMatchday && state?.lineupMode !== "plan" ? "matchday" : "plan", modeBar = hasMatchday ? '<div class="actions">' + btn("lineupMode/matchday", "\u672C\u573A\u9635\u5BB9\uFF08\u4EC5\u672C\u8F6E\uFF09", mode === "matchday" ? "primary" : "") + btn("lineupMode/plan", "\u5E38\u7528\u9635\u5BB9\uFF08\u9ED8\u8BA4\uFF09", mode === "plan" ? "primary" : "") + btn("go/home", "\u524D\u5F80\u540C\u5C4F\u5907\u6218\u5BA4 \u2197") + "</div>" : "<p><small>\u5F53\u524D\u7F16\u8F91\u7684\u662F\u5E38\u7528\u9635\u5BB9\uFF1B\u63A8\u8FDB\u5230\u6BD4\u8D5B\u65E5\u540E\uFF0C\u300C\u529E\u516C\u5BA4\u300D\u4F1A\u81EA\u52A8\u5C55\u5F00\u4E3A\u300C\u5BF9\u624B\u60C5\u62A5 + \u6211\u65B9\u6392\u9635 + \u5F00\u7403\u300D\u540C\u5C4F\u5907\u6218\u5BA4\u3002</small></p>";
  return card(mode === "matchday" ? "\u672C\u573A\u6218\u672F\u4E0E\u540D\u5355 \xB7 " + label(w) : "\u5E38\u7528\u6218\u672F\u4E0E\u9635\u5BB9", modeBar + renderLineupBoard(s2, state, { mode, showLaunch: !1 }));
}
function skillLabels(p) {
  let out = [];
  return p.skills?.combination?.length && out.push("\u8FDE\u8D2F\u63A5\u7EED"), p.skills?.offballRun && out.push("\u65E0\u7403\u8DD1\u4F4D"), p.skills?.defensiveBurst && out.push("\u77AC\u6B65\u8865\u9632"), out.length ? out.join(" \xB7 ") : "\u5E38\u89C4\u6280\u80FD";
}
function team(s2, pick3) {
  let t = s2.world.clubs[s2.club], w = currentWeek(s2), people = s2.world.people, uid = t.shirts.includes(pick3) ? pick3 : t.shirts[0], p = people[uid], curNum = shirtOf2(s2, s2.club, uid), focusMap = s2.focusTraining || {}, focusCount = Object.keys(focusMap).length, activeStarters = (w && s2.prepared === w.kind + "-" + w.round && s2.matchday?.key === w.kind + "-" + w.round ? s2.matchday.starters : s2.plan.starters) || [], rows = [...t.shirts].sort((a, b) => (shirtOf2(s2, s2.club, a) || 99) - (shirtOf2(s2, s2.club, b) || 99)).map((id2) => {
    let n = shirtOf2(s2, s2.club, id2), a = people[id2], stats2 = s2.stats[id2], banCount = w ? banById(s2, w.kind, id2) : 0, ct = s2.world.contracts[id2], tNum = ct?.tier || contractTier(ct?.wageK || 20), tierChip = '<span class="tier-chip t' + tNum + '">' + tNum + "\u6863 " + (ct?.wageK ? ct.wageK / 10 : 2) + "\u4E07</span>", listedBadge = (t.listed || []).includes(id2) ? '<span class="contract-badge listed">\u6302\u724C</span>' : "", unhappyBadge = ct?.wageUnhappy ? '<span class="contract-badge unhappy">\u6E34\u671B\u52A0\u85AA</span>' : "", ctBadge = ct?.leaveAtEnd ? '<span class="contract-badge leave">\u5B63\u672B\u79BB\u961F</span>' : ct?.until <= s2.season ? '<span class="contract-badge exp">\u5408\u540C\u5E74</span>' : "", focusBadge = focusMap[id2] ? '<span class="contract-badge focus">\u57F9\u517B</span>' : "", roleLabel = s2.life?.people?.[id2]?.out ? /轮休/.test(s2.life?.outReason?.[id2] || "") ? "\u8F6E\u4F11" : "\u8BF7\u5047" : banCount ? "\u505C " + banCount : activeStarters.includes(id2) ? "\u9996\u53D1" : "\u66FF\u8865", xp = playerXp(a), usedB = seasonBreaksUsed(s2, a), maxB = maxSeasonBreaks(s2, a, s2.club), xpCell = usedB >= maxB ? '<span class="xp-cell capped">\u5DF2\u6EE1 ' + usedB + "/" + maxB + "</span>" : '<span class="xp-cell' + (xp >= 80 ? " hot" : "") + '">' + xp + "%" + (usedB ? " \xB7 \u5DF2" + usedB : "") + "</span>";
    return row([n, btn("player/" + id2, esc(a.name), "link") + tierChip + listedBadge + unhappyBadge + focusBadge + ctBadge, esc(a.primaryPos), age(a, s2.season), Math.round(availableEnergyById(s2, w, id2)) + "%", xpCell, roleLabel, stats2?.games || 0, stats2?.goals || 0, stats2?.assists || 0], id2 === uid);
  }), ownerByNum = new Map(t.shirts.map((id2) => [shirtOf2(s2, s2.club, id2), id2])), numOpts = Object.fromEntries(Array.from({ length: 99 }, (_, i) => {
    let n = i + 1, holder = ownerByNum.get(n);
    return [n, n + " \u53F7" + (holder === uid ? "\uFF08\u5F53\u524D\uFF09" : holder ? "\uFF08" + people[holder].name + " \xB7 \u4E92\u6362\uFF09" : "\uFF08\u7A7A\u53F7\uFF09")];
  })), attrs = ["\u8DD1\u52A8", "\u5E26\u7403", "\u4F53\u80FD", "\u4F20\u7403", "\u505C\u7403", "\u76D8\u5E26", "\u5C04\u95E8", "\u62A2\u65AD", "\u8EAB\u4F53", "\u7CBE\u795E", "\u5934\u7403", "\u5B88\u95E8"], prefs = ["\u4F20\u7403 / \u5E26\u7403", "\u7A33\u5065 / \u5192\u9669", "\u4F20\u7403 / \u5C04\u95E8", "\u7559\u5B88 / \u524D\u63D2", "\u7AD9\u4F4D / \u4E0A\u62A2", "\u5185\u6536 / \u62C9\u8FB9", "\u81EA\u4E3B / \u670D\u4ECE", "\u8C28\u614E / \u51F6\u72E0"], stats = s2.history.slice().reverse().flatMap((h) => (h.stats || []).filter((a) => a[0] === uid).map(([, c, n, g, go, as]) => row([h.season, CLUBS[c], n, g, go, as]))), youthRows = (t.youth || []).map((yid) => {
    let yp = people[yid], star = (s2.draftWatch || []).includes(yid) ? "\u2605 " : "";
    return row([btn("scout/" + yid, star + esc(yp.name), "link"), esc(yp.primaryPos), age(yp, s2.season), rating(yp), (isKeeper(yp) ? "\u9752\u5E74\u95E8\u5C06" : "\u9752\u5E74\u5916\u573A") + " \xB7 0 \u5DE5\u8D44"]);
  }), curFocus = focusMap[uid], canAfford = spendableCash(s2) >= FOCUS_COST, disabled = s2.draft?.active || focusCount >= MAX_FOCUS_SLOTS || !canAfford, focusBody = curFocus ? "<p>\u2605 \u672C\u5B63\u91CD\u70B9\u57F9\u517B\u4E2D \xB7 \u5DF2\u767B\u573A <b>" + (curFocus.apps || 0) + "</b> \u573A \xB7 \u4E13\u5C5E\u70B9\u62E8 <b>" + (curFocus.events || 0) + " / 2</b> \u6B21</p><small>\u65E0\u9700\u9009\u8BAD\u7EC3\u79D1\u76EE\uFF1B\u7EE7\u7EED\u6D3E\u4ED6\u4E0A\u573A\u5C06\u81EA\u52A8\u52A0\u5FEB\u6210\u957F\u8FDB\u5EA6\u5E76\u89E6\u53D1\u4E13\u5C5E\u70B9\u62E8\u5BF9\u8BDD\uFF0C\u672C\u5B63\u6700\u591A\u7A81\u7834 2 \u6B21\u3002</small>" : '<div class="actions">' + btn("focusSet/" + uid, "\u2605 \u8BBE\u4E3A\u91CD\u70B9\u57F9\u517B\uFF08" + (FOCUS_COST / 10).toFixed(0) + " \u4E07\uFF09", "primary", disabled ? "disabled" : "") + "</div><small>" + (canAfford ? focusCount >= MAX_FOCUS_SLOTS ? "\u672C\u5B63 2 \u4E2A\u540D\u989D\u5DF2\u6EE1" : "\u4ECE\u91D1\u5E93\u6295\u5165\u4E13\u9879\u57F9\u517B\u8D39\u9501\u5B9A\u540D\u989D\uFF08\u672C\u5B63\u4E0D\u53EF\u64A4\u56DE\uFF0C\u4F18\u5148\u6263\u5356\u4EBA\u7559\u5B58\uFF09\u3002\u5B9E\u6218\u6210\u957F\u5927\u5E45\u63D0\u901F\uFF0C\u5355\u5B63\u4E0A\u9650\u5347\u81F3 2 \u6B21\u5E76\u89E6\u53D1\u4E13\u5C5E\u70B9\u62E8\u5BF9\u8BDD\u3002" : "\u5F53\u524D\u53EF\u81EA\u7531\u652F\u914D\u8D44\u91D1\u4E0D\u8DB3\uFF08\u9700 " + (FOCUS_COST / 10).toFixed(0) + " \u4E07\uFF09") + "</small>", focusBox = '<div class="focus-box"><div class="line"><b>\u2605 \u91CD\u70B9\u57F9\u517B\uFF08' + focusCount + " / " + MAX_FOCUS_SLOTS + "\uFF09</b><small>\u53EF\u652F\u914D " + money(spendableCash(s2)) + "</small></div>" + focusBody + "</div>";
  return '<div class="teamcols"><div>' + card("\u4E00\u7EBF\u961F\u6CE8\u518C\u540D\u5355\uFF0818 \u4EBA \xB7 \u4E09\u6863\u56FA\u5B9A\u6B7B\u85AA\uFF1A15 / 7 / 2 \u4E07\uFF09", grid(["\u53F7", "\u59D3\u540D", "\u4F4D\u7F6E", "\u5E74\u9F84", "\u4F53\u80FD", "\u6210\u957F", "\u89D2\u8272", "\u573A", "\u7403", "\u52A9"], rows) + "<p>\u5168\u961F 18 \u4EBA\u5747\u53EF\u8FDB\u5165\u6BD4\u8D5B\u5927\u540D\u5355\uFF0811 \u9996\u53D1 + \u6700\u591A 7 \u66FF\u8865\uFF09\u3002\u7403\u8863\u53F7\u7801\uFF081\u201399\uFF09\u4E0E\u6BD4\u8D5B\u62A5\u540D\u5206\u79BB\uFF0C\u4FEE\u6539\u53F7\u7801\u4E0D\u5F71\u54CD\u9996\u53D1/\u66FF\u8865\u4E0E\u4E2A\u4EBA\u6280\u80FD\u3002</p>") + card("\u672C\u961F\u9752\u5E74\u961F\uFF08" + (t.youth?.length || 0) + " \u4EBA \xB7 1 \u95E8\u5C06 + 4 \u5916\u573A \xB7 0 \u5DE5\u8D44\uFF09", grid(["\u59D3\u540D", "\u4F4D\u7F6E", "\u5E74\u9F84", "\u8BC4\u5206", "\u8EAB\u4EFD"], youthRows) + "<p>\u9752\u5E74\u961F\u4E0D\u9886\u5468\u85AA\uFF1B\u4E00\u7EBF\u961F\u56E0\u505C\u8D5B/\u8BF7\u5047\u7F3A\u5458\u65F6\u81EA\u52A8\u5E94\u6025\u5F81\u8C03\uFF08\u4E34\u65F6\u7A7F\u7A7A\u53F7\uFF0C\u8D5B\u540E\u5F52\u961F\uFF09\uFF1B\u4E0B\u8D5B\u5B63\u5168\u8054\u76DF 50 \u540D\u9752\u5E74\u961F\u7403\u5458 100% \u516C\u5E73\u8FDB\u5165\u5E74\u5EA6\u9009\u79C0\u6C60\u3002</p>", btn("go/draft", "\u5168\u8054\u76DF 50 \u4EBA\u9009\u79C0\u524D\u77BB \u2197", "link")) + "</div><div>" + card("\u7403\u5458\u6863\u6848 \xB7 " + curNum + " \u53F7", playerCard(s2, p) + traitPillsHtml(s2, p) + xpBarHtml(s2, p, s2.club) + "<p><small>\u56FA\u5B9A\u4E2A\u4EBA\u7279\u6027\uFF1A" + skillLabels(p) + '\uFF08\u968F\u7403\u5458\u672C\u4EBA\uFF0C\u6539\u53F7\u6216\u6362\u4F4D\u4E0D\u53D8\uFF09</small></p><div class="attrs">' + p.attributes.map((a, i) => "<div>" + attrs[i] + " <b>" + a + "</b></div>").join("") + "</div>" + focusBox + "<details><summary>\u4E2A\u4EBA\u504F\u597D</summary>" + Object.entries(p.preferences).map(([k, val], i) => "<p>" + prefs[i] + "\u3000" + (val > 0 ? "+" : "") + val + "</p>").join("") + '</details><div class="actions"><select id="jersey-num">' + opts(numOpts, curNum) + "</select>" + btn("jersey", "\u4FEE\u6539\u53F7\u7801\uFF081\u201399\uFF09") + "</div><small>\u9009\u7A7A\u53F7\u76F4\u63A5\u6539\u53F7\uFF1B\u9009\u961F\u53CB\u5DF2\u5360\u53F7\u7801\u5219\u4E0E\u5BF9\u65B9\u4E92\u6362\u7403\u8863\u53F7\uFF0C\u4E0D\u6539\u52A8\u9996\u53D1/\u66FF\u8865\u3002</small>") + (stats.length ? card("\u5386\u5E74\u8868\u73B0", grid(["\u5B63", "\u7403\u961F", "\u53F7", "\u573A", "\u7403", "\u52A9"], stats)) : "") + "</div></div>";
}
function calendar(s2) {
  let w = currentWeek(s2);
  return card("\u8D5B\u5B63\u65E5\u5386", s2.weeks.map((a) => {
    let f = a.games.find((g) => [g.home, g.away].includes(s2.club)), line = f ? f.away === null ? "\u672C\u8F6E\u8F6E\u7A7A" : CLUBS[f.home] + "\u3000" + score(f) + "\u3000" + CLUBS[f.away] : a.games.length ? "\u65E0\u672C\u961F\u6BD4\u8D5B" : "\u5BF9\u9635\u5F85\u5B9A";
    return '<details class="fixture ' + (w === a ? "today" : "") + '"><summary>' + dateLabel(s2, matchDay(a)).slice(5) + "\u3000" + label(a) + "\u3000" + line + "</summary>" + a.games.map((g) => "<p>" + CLUBS[g.home] + "\u3000" + score(g) + "\u3000" + (CLUBS[g.away] || "") + "</p>" + gameNotes(s2, g)).join("") + "</details>";
  }).join(""), nextAction(s2));
}
function league(s2) {
  let cups = s2.weeks.filter((w) => w.kind === "cup").map((w) => "<h4>" + label(w) + "</h4>" + w.games.filter((f) => f.away !== null).map((f) => '<div class="result"><span>' + CLUBS[f.home] + "</span><b>" + score(f) + "</b><span>" + CLUBS[f.away] + "</span></div>").join("")).join(""), scorers = Object.entries(s2.stats).sort(([, a], [, b]) => b.goals - a.goals || b.assists - a.assists).slice(0, 8), history = s2.history.slice().reverse().map((h) => "<details><summary>\u7B2C " + h.season + " \u8D5B\u5B63\u3000\u8054\u8D5B " + CLUBS[h.league] + "\u3000\u676F\u8D5B " + CLUBS[h.cup] + "</summary>" + (h.awards?.length ? "<p><small>\u4E2A\u4EBA\u5956\u9879\uFF1A" + h.awards.map((a) => esc(a.label) + " " + esc(a.name)).join(" \xB7 ") + "</small></p>" : "") + (h.bestXI?.length ? "<p><small>\u6700\u4F73\u9635\u5BB9\uFF1A" + h.bestXI.map((x) => esc(x.name)).join("\u3001") + "</small></p>" : "") + (h.table ? grid(["#", "\u7403\u961F", "\u8D5B", "\u80DC", "\u5E73", "\u8D1F", "\u5206"], h.table.map((r, i) => row([i + 1, CLUBS[r.club], r.played, r.w, r.d, r.l, r.pts], r.club === s2.club))) : "<p>\u65E7\u7248\u53EA\u4FDD\u7559\u51A0\u519B\u8D44\u6599\u3002</p>") + "</details>").join(""), rec = s2.world.clubs[s2.club]?.records, recLink = (x) => x?.uid && s2.world.people[x.uid] ? reportLink(s2, x.uid) : esc(x?.name || "\u521D\u4EE3\u7EAA\u5F55"), recCard = rec ? card("\u672C\u961F\u961F\u53F2\u7EAA\u5F55\u699C", '<div class="record-list"><div class="record-item"><div><small>\u961F\u53F2\u603B\u5C04\u624B\u738B</small>' + recLink(rec.topGoals) + "\uFF08\u7B2C " + rec.topGoals.season + " \u5B63\uFF09</div><b>" + rec.topGoals.val + ' \u7403</b></div><div class="record-item"><div><small>\u961F\u53F2\u603B\u51FA\u573A\u738B</small>' + recLink(rec.topApps) + "\uFF08\u7B2C " + rec.topApps.season + " \u5B63\uFF09</div><b>" + rec.topApps.val + ' \u573A</b></div><div class="record-item"><div><small>\u5355\u5B63\u4E2A\u4EBA\u6700\u9AD8\u8FDB\u7403</small>' + recLink(rec.seasonGoals) + "\uFF08\u7B2C " + rec.seasonGoals.season + " \u5B63\uFF09</div><b>" + rec.seasonGoals.val + ' \u7403</b></div><div class="record-item"><div><small>\u961F\u53F2\u6700\u5927\u6BD4\u5206\u80DC\u5229</small>\u5BF9 ' + esc(rec.biggestWin.opp) + "\uFF08\u7B2C " + rec.biggestWin.season + " \u5B63\uFF09</div><b>" + esc(rec.biggestWin.score) + '</b></div><div class="record-item"><div><small>\u6700\u957F\u8054\u8D5B\u8FDE\u80DC</small>\u7B2C ' + rec.winStreak.season + " \u5B63</div><b>" + rec.winStreak.val + " \u8FDE\u80DC</b></div></div>") : "";
  return '<div class="cols"><div>' + card("\u8054\u8D5B\u79EF\u5206\u699C", standings(s2)) + recCard + card("\u5386\u5C4A\u8D5B\u4E8B", history || "<p>\u7B2C\u4E00\u8D5B\u5B63\u8FDB\u884C\u4E2D</p>") + "</div><div>" + card("\u676F\u8D5B", cups) + card("\u5C04\u624B\u699C \xB7 \u542B\u676F\u8D5B", grid(["\u7403\u5458", "\u7403\u961F", "\u573A", "\u7403", "\u52A9"], scorers.map(([uid, a]) => row([reportLink(s2, uid), Object.keys(a.teams).map((k) => CLUBS[k]).join(" / "), a.games, a.goals, a.assists])))) + "</div></div>" + card("\u8D5B\u5236\u8BF4\u660E", "<p>\u8054\u8D5B\u4E3B\u5BA2\u573A\u5404\u4EA4\u624B\u4E00\u6B21\u3002\u80DC 3 \u5206\uFF0C\u5E73 1 \u5206\u3002\u4F9D\u6B21\u6BD4\u8F83\u79EF\u5206\u3001\u51C0\u80DC\u7403\u3001\u8FDB\u7403\u3001\u540C\u5206\u961F\u4E4B\u95F4\u7684\u79EF\u5206\u3001\u51C0\u80DC\u7403\u3001\u8FDB\u7403\u3001\u603B\u80DC\u573A\u3001\u56FA\u5B9A\u7F16\u53F7\u3002\u676F\u8D5B\u6253\u5E73\u76F4\u63A5\u70B9\u7403\u3002</p><p>\u8054\u8D5B\u7D2F\u8BA1\u4E94\u573A\u9886\u9EC4\u505C\u4E0B\u4E00\u573A\u8054\u8D5B\u3002\u7EA2\u724C\u505C\u4E0B\u4E00\u573A\u540C\u9879\u8D5B\u4E8B\uFF0C\u8F6E\u7A7A\u4E0D\u62B5\u505C\u8D5B\u3002\u4F53\u80FD\u6BCF\u5929\u6062\u590D 7.5\u3002\u5E74\u5EA6\u6700\u4F73\u6559\u7EC3\u53D6\u524D\u4E09\u540D\u4E2D\u8F83\u5F00\u5B63\u5B9E\u529B\u6392\u540D\u63D0\u5347\u6700\u591A\u8005\uFF0C\u63D0\u5347\u76F8\u540C\u65F6\u53D6\u8054\u8D5B\u540D\u6B21\u8F83\u9AD8\u8005\u3002</p>");
}
function office(s2, tab2, slot2, pick3, state) {
  ALL_TABS.has(tab2) || (tab2 = "home");
  let me = s2.world.people[s2.world.managerId], t = s2.world.clubs[s2.club], cw = currentWeek(s2);
  s2.draft.active && tab2 !== "save" && (tab2 = "draft");
  let warRoomActive = tab2 === "home" && !!(cw && mine(s2, cw) && !waiting(s2) && s2.prepared === cw.kind + "-" + cw.round), main = () => ({ journal: () => lifeLog(s2), draft: () => draftView(s2, state), board: () => board(s2), market: () => marketView(s2, state), news: () => logView(s2, state), home: () => home2(s2, state), team: () => team(s2, pick3), mail: () => card("\u6536\u4EF6\u7BB1", mail(s2, !1)), tactics: () => tactics(s2, state), calendar: () => calendar(s2), league: () => league(s2), boss: () => honours(s2, state), save: () => '<div class="slots">' + files(!0) + "</div>" + recover() + card("\u6F14\u7B97\u8BBE\u7F6E", "<p>\u8FDB\u5165\u6BD4\u8D5B\u65E5\u540E\uFF0C\u7A7A\u95F2\u65F6\u63D0\u524D\u6F14\u7B97\u5176\u4ED6\u7403\u961F\u7684\u6BD4\u8D5B\u3002\u4E0D\u4F1A\u66FF\u4F60\u8E22\u672C\u961F\u6BD4\u8D5B\uFF0C\u70B9\u51FB\u5B8C\u6210\u672C\u8F6E\u540E\u624D\u4FDD\u5B58\u7ED3\u679C\u3002\u82E5\u8BBE\u5907\u53D1\u70ED\u6216\u6BD4\u8D5B\u4E0D\u6D41\u7545\uFF0C\u53EF\u968F\u65F6\u56DE\u5230\u8FD9\u91CC\u5173\u95ED\u3002</p>" + btn("parallel", s2.world.parallel ? "\u540C\u6B65\u6F14\u7B97 \xB7 \u5DF2\u5F00" : "\u540C\u6B65\u6F14\u7B97 \xB7 \u5DF2\u5173")) + card("\u672C\u673A\u5B58\u6863", '<p>\u6BCF\u573A\u8D5B\u679C\u548C\u7BA1\u7406\u51B3\u5B9A\u81EA\u52A8\u4FDD\u5B58\u3002\u6BD4\u8D5B\u4E2D\u9000\u51FA\u4F1A\u56DE\u5230\u8D5B\u524D\u3002\u5BFC\u5165\u524D\u53EF\u5148\u5BFC\u51FA\u5F53\u524D\u8FDB\u5EA6\u3002</p><div class="actions">' + btn("copy", "\u53E6\u5B58\u5230\u7A7A\u6863") + btn("menu", "\u8FD4\u56DE\u4E3B\u83DC\u5355") + "</div>") })[tab2](), unread = s2.inbox.filter((m) => !m.read || m.choices && !m.answer).length, openWin = !s2.draft.active && marketOpen(s2), offerN = openWin ? (s2.offers || []).filter((o) => t.shirts.includes(o.uid)).length : 0, watchedN = (s2.draftWatch || []).length, activeGroup = groupOf(tab2), hideHeaderAction = tab2 === "draft" && s2.draft.active || tab2 === "home" && !cw && s2.offseason?.status === "offers" || warRoomActive, pop = popup(s2), navHtml = s2.draft.active ? btn("go/draft", "\u65B0\u79C0\u5927\u4F1A", tab2 === "draft" ? "chosen" : "") : NAV_GROUPS.map((g) => {
    let badge = g.key === "mail" && unread ? " <em>" + unread + "</em>" : g.key === "market" && offerN ? ' <em class="open-tag">\u62A5\u4EF7 ' + offerN + "</em>" : g.key === "market" && openWin ? ' <em class="open-tag">\u5F00\u7A97</em>' : "";
    return btn("go/" + g.key, g.label + badge, activeGroup?.key === g.key ? "chosen" : "");
  }).join(""), subTabsHtml = !s2.draft.active && activeGroup && activeGroup.subs.length > 1 ? '<div class="sub-tabs" role="tablist" aria-label="' + esc(activeGroup.label) + '">' + activeGroup.subs.map(([k, lbl]) => {
    let pill = k === "market" && offerN ? ' <em class="sub-pill open">\u62A5\u4EF7 ' + offerN + "</em>" : k === "market" && openWin ? ' <em class="sub-pill open">\u5F00\u7A97</em>' : k === "draft" && watchedN ? ' <em class="sub-pill">' + watchedN + "</em>" : k === "mail" && unread ? ' <em class="sub-pill warn">' + unread + "</em>" : "";
    return btn("go/" + k, lbl + pill, tab2 === k ? "sub-tab active" : "sub-tab");
  }).join("") + "</div>" : "", heading = warRoomActive ? "\u529E\u516C\u5BA4 \xB7 \u6218\u524D\u5907\u6218" : tab2 === "save" ? "\u5B58\u6863\u4E0E\u6F14\u7B97\u8BBE\u7F6E" : s2.draft.active ? "\u65B0\u79C0\u5927\u4F1A" : activeGroup.label, sfxOn = getAudioPrefs().sfx, footHtml = '<div class="aside-foot"><button type="button" class="aside-save' + (tab2 === "save" ? " chosen" : "") + '" data-do="go/save">' + saveIcon + "<span><b>\u5B58\u6863 0" + slot2 + '</b><small>\u81EA\u52A8\u4FDD\u5B58 \xB7 \u5207\u6362/\u5BFC\u51FA</small></span></button><div class="aside-links"><button type="button" class="aside-audio" data-do="toggleSfx" aria-pressed="' + sfxOn + '">' + (sfxOn ? "\u{1F50A} \u97F3\u6548" : "\u{1F507} \u9759\u97F3") + '</button><a class="aside-exh" href="./index.html">\u53CB\u8C0A\u8D5B \u2197</a></div></div>';
  return '<div class="shell"><aside>' + logo + '<nav class="main-nav">' + navHtml + "</nav>" + footHtml + '</aside><main><header><div class="club">' + mark(s2.club, "sm") + "<div><b>" + esc(t.name) + "</b><small>" + esc(me.name) + " \xB7 \u7B2C " + s2.season + ' \u8D5B\u5B63</small></div></div><div class="actions"><div class="date">' + dateLabel(s2) + "</div>" + (hideHeaderAction ? "" : nextAction(s2)) + "</div></header>" + alertBar(s2) + '<div class="line title"><h2>' + heading + "</h2>" + subTabsHtml + '</div><div id="body">' + main() + '</div></main><dialog id="player-info" aria-label="\u7403\u5458\u5C65\u5386"></dialog></div>' + pop + (pop ? "" : ceremonyModal(s2));
}

// src/game/competition/career.js
var blank = () => ({ filter: 0, pos: -1, uid: "", out: "", newsClub: -1, newsKind: "all", lineupMode: "auto", youthClub: -1, draftFilter: 0, jianghuTab: "all", swapPick: "" }), view = blank(), app = document.getElementById("app"), notice = document.getElementById("notice"), upload = document.getElementById("upload"), s = null, tab = "home", pick2 = "", busy = !1, slot = 1, formSlot = 0, importSlot, timeout, stop = !1;
function tell(message2, keep2 = !1) {
  clearTimeout(timeout), notice.textContent = message2, keep2 || (timeout = setTimeout(() => {
    notice.textContent = "";
  }, 4500));
}
var browsing = !1, lastSfxBreakId = "", lastSfxCeremonyId = "", lastSfxLifecycleId = "";
loadAudioManifest("./assets/audio/");
document.addEventListener("pointerdown", () => unlockAudioEngine(), { once: !0, capture: !0 });
function render() {
  if (app.innerHTML = s ? office(s, tab, slot, pick2, view) : lobby(formSlot), paintHeads(), s) {
    let brk = s.growthAlerts?.at(-1)?.id || "";
    brk && brk !== lastSfxBreakId && (lastSfxBreakId = brk, playCue("breakthrough"));
    let cer = s.ceremonies?.[0]?.id || "";
    cer && cer !== lastSfxCeremonyId && (lastSfxCeremonyId = cer, playCue("ceremony"));
    let q0 = s.life?.queue?.[0], lcId = q0?.arc?.startsWith("lifecycle:") ? q0.id || q0.arc : "";
    lcId && lcId !== lastSfxLifecycleId && (lastSfxLifecycleId = lcId, playCue("event"));
  }
  let dialog = app.querySelector("#life-scene");
  if (dialog) {
    cancelWarm(), dialog.addEventListener("cancel", (e) => e.preventDefault()), dialog.showModal();
    return;
  }
  let gala = app.querySelector("#ceremony-modal");
  if (gala) {
    cancelWarm(), gala.addEventListener("cancel", (e) => e.preventDefault()), gala.showModal();
    return;
  }
  if (browsing || document.querySelector(".working"))
    for (let el of app.querySelectorAll("select,input,button,a"))
      /^(go|profile|scout|close|player|clubNews|jianghuTab|toggleSfx)(\/|$)/.test(el.dataset.do || "") || (el.tagName === "A" ? el.removeAttribute("href") : el.disabled = !0);
  else try {
    warm(s, s && currentWeek(s));
  } catch {
    cancelWarm();
  }
}
function load(n) {
  let value = read(n);
  if (!value) throw Error("\u6B64\u5B58\u6863\u4E0D\u5B58\u5728");
  select2(n), slot = n, view = blank(), s = value, formSlot = 0, tab = "home", pick2 = s.world.clubs[s.club].shirts[0], render(), value[MIGRATED_SAVE] && tell("\u5DF2\u4E3A\u65E7\u7248\u672C\u5B58\u6863\u81EA\u52A8\u517C\u5BB9\u5E76\u8865\u5168 V8.0 \u56FA\u5B9A\u5927\u76D8\u3001\u4E09\u6863\u85AA\u5236\u3001\u6C5F\u6E56\u4E0E\u5468\u671F\u6570\u636E\uFF08\u539F\u8FDB\u5EA6\u5B8C\u5168\u4FDD\u7559\uFF09", !0);
}
function editingMatchday(live) {
  let w = currentWeek(live);
  return !!(w && live.prepared === w.kind + "-" + w.round && live.matchday?.key === w.kind + "-" + w.round && view.lineupMode !== "plan");
}
async function commit(edit) {
  s = await change((live) => (edit(live), live), slot, s);
}
function free() {
  let n = slots.find((k) => !rawSave(k));
  if (!n) throw Error("\u9700\u8981\u4E00\u4E2A\u7A7A\u6863\u3002\u53EF\u4EE5\u5148\u5BFC\u51FA\u5907\u4EFD\uFF0C\u518D\u9009\u62E9\u8981\u8986\u76D6\u7684\u4F4D\u7F6E\u3002");
  return n;
}
async function write(n, value) {
  let raw = rawSave(n);
  if (raw && !confirm("\u5C06\u8986\u76D6\u5B58\u6863 0" + n + "\u3002\u53EF\u8BFB\u7684\u65E7\u8FDB\u5EA6\u5C06\u6210\u4E3A\u552F\u4E00\u7684\u56DE\u9000\u70B9\uFF0C\u786E\u8BA4\u8986\u76D6\uFF1F")) return;
  let migrated = !!value?.[MIGRATED_SAVE];
  await install(n, value, raw), load(n), migrated && tell("\u5BFC\u5165\u6210\u529F\uFF1A\u5DF2\u81EA\u52A8\u517C\u5BB9\u5E76\u8865\u5168 V8.0 \u56FA\u5B9A\u5927\u76D8\u3001\u4E09\u6863\u85AA\u5236\u3001\u6C5F\u6E56\u4E0E\u5468\u671F\u6570\u636E", !0);
}
async function run(fn) {
  if (!busy) {
    busy = !0, app.setAttribute("aria-busy", "true");
    try {
      await fn();
    } catch (e) {
      if (s) try {
        s = read(slot), render();
      } catch {
      }
      tell("\u64CD\u4F5C\u672A\u5B8C\u6210\u3002" + e.message, !0);
    } finally {
      busy = !1, app.removeAttribute("aria-busy");
    }
  }
}
async function simulate() {
  let w = currentWeek(s);
  if (!w || waiting(s) || s.prepared !== w.kind + "-" + w.round || mine(s, w) && !confirm("\u672C\u573A\u7531\u52A9\u6559\u6309\u5F53\u524D\u9635\u5BB9\u548C\u6218\u672F\u5E26\u961F\uFF0C\u7ED3\u675F\u540E\u81EA\u52A8\u4FDD\u5B58\u3002\u7EE7\u7EED\uFF1F")) return;
  let games = w.games.filter((f) => f.away !== null && !f.result), start = structuredClone(s);
  start.life && (start.life = { people: Object.fromEntries(Object.entries(start.life.people).filter(([, p]) => p.out).map(([id2, p]) => [id2, { out: p.out }])) }), start.history = [], start.inbox = [], start.stats = {}, stop = !1;
  let cursor = 0, done = 0, failed = null, queue = Promise.resolve();
  games.sort((a, b) => Number([b.home, b.away].includes(s.club)) - Number([a.home, a.away].includes(s.club)));
  let supplied = takeWarm(start, w, games), box = document.createElement("div");
  box.className = "working", box.innerHTML = '<div><small>\u6BD4\u8D5B\u65E5</small><h3></h3><progress max="' + games.length + '"></progress><p>\u6BCF\u573A\u72EC\u7ACB\u4FDD\u5B58\uFF0C\u505C\u6B62\u540E\u53EF\u7EE7\u7EED\u3002</p><button>\u672C\u573A\u7ED3\u675F\u540E\u505C\u6B62</button> <button class="browse">\u8FB9\u7B49\u8FB9\u67E5\u770B\u7403\u961F</button></div>';
  let lines = games.map((f) => {
    let item = document.createElement("div");
    item.className = "live-line";
    for (let text of [CLUBS[f.home], "\u5F85\u8D5B", CLUBS[f.away]]) {
      let span = document.createElement("span");
      span.textContent = text, item.append(span);
    }
    return box.querySelector("progress").before(item), item.children[1];
  });
  document.body.append(box), box.querySelector("button").onclick = () => {
    stop = !0, box.querySelector("button").disabled = !0;
  };
  let toggle = box.querySelector(".browse");
  toggle.onclick = () => {
    browsing = !browsing, box.classList.toggle("small", browsing), toggle.textContent = browsing ? "\u67E5\u770B\u8D5B\u51B5" : "\u8FB9\u7B49\u8FB9\u67E5\u770B\u7403\u961F", browsing && (tab = "team", render(), window.scrollTo(0, 0));
  };
  function progress() {
    box.querySelector("h3").textContent = "\u6B63\u5728\u6F14\u7B97\u3000" + done + " / " + games.length, box.querySelector("progress").value = done;
  }
  progress();
  async function lane() {
    let worker;
    try {
      for (; !stop && !failed && cursor < games.length; ) {
        let i = cursor++, fixture = games[i];
        lines[i].textContent = supplied[i]?.then ? "\u6F14\u7B97\u4E2D" : supplied[i] ? "\u540C\u6B65\u4E2D" : "\u6BD4\u8D5B\u4E2D";
        let result = await supplied[i];
        if (!result)
          try {
            result = await solve(worker ??= new Worker("./career-worker.js"), start, w, fixture);
          } catch {
            worker?.terminate(), worker = null, await new Promise((r) => setTimeout(r, 150)), result = await solve(worker = new Worker("./career-worker.js"), start, w, fixture);
          }
        queue = queue.then(() => commit((live) => {
          if (live.season !== start.season || !recordResult(live, fixture.id, result)) throw Error("\u8D5B\u7A0B\u53D1\u751F\u53D8\u5316\uFF0C\u5DF2\u505C\u6B62");
        })), await queue, done++, progress(), lines[i].textContent = result.home + " \u2013 " + result.away;
      }
    } catch (e) {
      failed = e;
    } finally {
      worker?.terminate();
    }
  }
  let concurrency = Math.min(games.length, warmBusy() ? 1 : 2);
  try {
    if (await Promise.all(Array.from({ length: concurrency }, lane)), failed) throw failed;
  } finally {
    cancelWarm(), browsing = !1, box.remove();
  }
  tab = "home", render(), tell("\u5DF2\u4FDD\u5B58 " + done + " \u573A\u6BD4\u8D5B");
}
app.addEventListener("submit", (e) => {
  e.preventDefault(), e.target.id === "create" && run(async () => {
    let coach = document.querySelector("#coach").value.trim();
    if (!coach || /[<>]/.test(coach)) throw Error("\u8BF7\u8F93\u5165\u6709\u6548\u59D3\u540D");
    let seed = Number(document.querySelector("#seed").value), mode = document.querySelector("#mode").value;
    await write(formSlot, createSeason(Number(document.querySelector("#club").value), seeded(seed), null, { coach, seed, mode }));
  });
});
app.addEventListener("input", (e) => {
  if (s && e.target.id === "inject-points") {
    let pts = +e.target.value, pv = previewBoardInject(s, pts), pl = app.querySelector("#inject-pts-label"), al = app.querySelector("#inject-amt-label"), btnEl = app.querySelector("#inject-submit");
    pl && (pl.textContent = fmt(pv.points)), al && (al.textContent = (pv.amount / 10).toFixed(1) + " \u4E07"), btnEl && (btnEl.disabled = !!(pv.reason || pv.amount <= 0));
  }
});
app.addEventListener("change", (e) => {
  if (["club", "mode", "seed"].includes(e.target.id)) {
    let clubEl = document.getElementById("club"), modeEl = document.getElementById("mode"), seedEl = document.getElementById("seed"), noteEl = document.getElementById("club-note");
    clubEl && noteEl && (noteEl.innerHTML = identity(+clubEl.value, modeEl?.value || "tiered", Number(seedEl?.value) || 12345));
    return;
  }
  let field = e.target.dataset.pick;
  if (!field || !s) return;
  let val = e.target.value;
  run(async () => {
    if (["marketFilter", "marketPos", "out", "newsKind", "newsClub", "youthClub", "draftFilter"].includes(field)) {
      field === "marketFilter" && (view.filter = +val), field === "marketPos" && (view.pos = +val), field === "out" && (view.out = val), field === "newsClub" && (view.newsClub = +val), field === "newsKind" && (view.newsKind = val), field === "youthClub" && (view.youthClub = +val, view.uid = ""), field === "draftFilter" && (view.draftFilter = +val, view.uid = ""), field.startsWith("market") && (view.out = view.uid = ""), render();
      return;
    }
    await commit((live) => {
      let w = currentWeek(live);
      editingMatchday(live) && !live.matchday && w && syncMatchday(live, w);
      let target2 = editingMatchday(live) ? live.matchday : live.plan;
      if (field.startsWith("starter/")) {
        let i = Number(field.split("/")[1]), j = target2.starters.indexOf(val);
        j >= 0 && (target2.starters[j] = target2.starters[i]), target2.starters[i] = val;
      } else ["formation", "order", "lane"].includes(field) && (target2[field] = field === "formation" ? +val : val, field === "formation" && (view.swapPick = ""));
    }), render();
  });
});
upload.onchange = () => run(async () => {
  let file = upload.files[0];
  if (upload.value = "", !file) return;
  if (file.size > 5e6) throw Error("\u6587\u4EF6\u8FC7\u5927\uFF0C\u8BF7\u9009\u62E9\u751F\u6DAF JSON");
  let raw = await file.text(), prior = JSON.parse(raw)?.career62 === 1;
  prior && !confirm("\u5C06\u590D\u5236\u5DF2\u5B8C\u8D5B\u7684 V6.2 \u751F\u6DAF\u5E76\u8FDB\u5165\u4E0B\u8D5B\u5B63\u3002\u7EE7\u7EED\uFF1F") || await write(importSlot, decode(raw, prior));
});
app.addEventListener("click", (e) => {
  let b = e.target.closest("button[data-do],button[data-award]");
  if (!b) return;
  let [cmd, a, value] = (b.dataset.do || "claim").split("/");
  if (browsing && busy) {
    if (cmd === "scout") {
      let d = document.getElementById("player-info");
      d.innerHTML = inspectPlayer(s, a), d.showModal(), paintHeads();
      return;
    }
    if (cmd === "close") {
      document.getElementById("player-info").close();
      return;
    }
    if (cmd === "go") tab = a;
    else if (cmd === "player" || cmd === "profile")
      tab = "team", pick2 = a;
    else if (cmd === "clubNews")
      tab = "news", view.newsClub = +a, view.newsKind = "all";
    else return;
    render(), window.scrollTo(0, 0);
    return;
  }
  run(async () => {
    if (cmd === "toggleSfx") {
      unlockAudioEngine();
      let p = toggleSfx();
      render(), p.sfx && playCue("event");
      return;
    }
    if (cmd === "lifeReply") {
      await commit((l) => response(l, +a, +value)), render();
      return;
    }
    if (cmd === "lifeOk") {
      await commit((l) => {
        l.life.note = null;
      }), tab = "home", render();
      return;
    }
    if (cmd === "chapter") {
      await commit((l) => resolveChapter(l, +a, +value)), render();
      return;
    }
    if (cmd === "ackCeremony") {
      await commit((l) => {
        l.ceremonies?.length && l.ceremonies.shift();
      }), render();
      return;
    }
    if (cmd === "openGala") {
      await commit((l) => {
        l.seasonAwards?.length && (l.ceremonies ??= []).unshift({
          id: "gala-re-" + l.season + "-" + Date.now() % 1e4,
          kind: "awards_gala",
          season: l.season,
          leagueChamp: table(l)[0].club,
          cupChamp: cupWinner(l),
          bestCoachClub: l.best ?? 0,
          bestCoachName: l.bestName || l.world.people[l.world.clubs[l.best ?? 0]?.boss]?.name || "",
          awards: l.seasonAwards,
          bestXI: l.seasonBestXI || []
        });
      }), render();
      return;
    }
    if (!(s && blocked(s))) {
      if (cmd === "ackLife") {
        await commit((l) => {
          l.life.badges = [];
        }), render();
        return;
      }
      if (cmd === "exportLife") {
        exportHistory(s);
        return;
      }
      if (cmd === "play" || cmd === "simulate") {
        let urgent = plans(s).filter((q) => q.final);
        if (urgent.length && !confirm(urgent.map((q) => q.name).join("\u3001") + "\u53EA\u5269\u672C\u573A\u53EF\u4EE5\u5151\u73B0\u627F\u8BFA\uFF0C\u5C1A\u672A\u9996\u53D1\u3002\u82E5\u672A\u5B9E\u9645\u767B\u573A\u5C06\u5931\u7EA6\u3002\u4ECD\u7136\u5F00\u59CB\u6BD4\u8D5B\uFF1F")) return;
      }
      if (cmd === "menu") {
        formSlot = 0, s = null, render();
        return;
      }
      if (cmd === "load") {
        load(+a);
        return;
      }
      if (cmd === "new") {
        s = null, formSlot = +a, render();
        return;
      }
      if (cmd === "copy") {
        await write(free(), decode(JSON.stringify(s)));
        return;
      }
      if (cmd === "import") {
        importSlot = +a, upload.click();
        return;
      }
      if (cmd === "restore") {
        let old = checkpoint();
        if (!old) throw Error("\u56DE\u9000\u70B9\u4E0D\u53EF\u7528");
        await write(+a, old);
        return;
      }
      if (cmd === "export" || cmd === "rescue") {
        let link3 = document.createElement("a");
        link3.href = URL.createObjectURL(new Blob([cmd === "rescue" ? JSON.stringify(checkpoint()) : rawSave(+a)], { type: "application/json" })), link3.download = cmd === "rescue" ? "Football-V8-previous.json" : "Football-V8-save-" + a + ".json", link3.click(), setTimeout(() => URL.revokeObjectURL(link3.href), 5e3);
        return;
      }
      if (cmd === "boardInject") {
        let slider = app.querySelector("#inject-points"), pts = slider ? +slider.value : 0, pv = previewBoardInject(s, pts);
        if (pv.reason || pv.amount <= 0) throw Error(pv.reason || "\u8BF7\u9009\u62E9\u672C\u5B63\u52A0\u62E8\u5A01\u671B\u70B9");
        if (!confirm("\u6295\u5165 " + fmt(pv.points) + " \u70B9\u5A01\u671B\uFF0C\u7ACB\u5373\u4ECE\u5E74\u5EA6\u80A1\u4E1C\u52A0\u62E8\u6C60\u5212\u5165 " + (pv.amount / 10).toFixed(1) + " \u4E07\u5230\u672C\u5B63\u65E5\u5E38\u4F59\u989D\uFF08\u5B63\u672B\u672A\u7528\u90E8\u5206\u5F52\u80A1\u4E1C\u6E05\u96F6\uFF09\uFF1F")) return;
        let res;
        await commit((l) => {
          if (res = requestBoardInject(l, pts), !res.ok) throw Error(res.reason);
        }), playCue("deal"), render(), tell(res.detail);
        return;
      }
      if (cmd === "toggleList") {
        let res;
        await commit((l) => {
          if (res = toggleListing(l, a), !res.ok) throw Error(res.reason);
          res.listed && marketOpen(l) && generateUserMarketOffers(l, l.day < 0 ? "summer" : "winter");
        }), playCue("event"), render(), tell(res.detail);
        return;
      }
      if (cmd === "acceptOffer") {
        let off = (s.offers || []).find((o) => o.id === a), pName2 = off ? s.world.people[off.uid]?.name : "", bName = off ? CLUBS[off.buyerClub] : "";
        if (off && !confirm("\u786E\u8BA4\u4EE5 " + (off.fee / 10).toFixed(1) + " \u4E07\u4E00\u53E3\u4EF7\u5C06 " + pName2 + " \u51FA\u552E\u7ED9 " + bName + "\uFF080 \u89E3\u7EA6\u8D54\u507F\uFF0C\u8F6C\u4F1A\u8D39\u76F4\u63A5\u5B58\u5165\u8DE8\u5B63\u5356\u4EBA\u7559\u5B58\u4E13\u6237\uFF0C\u5E76\u514D\u7B7E\u81EA\u7531\u66FF\u8865\u8865\u9F50 18 \u4EBA\uFF09\uFF1F")) return;
        let res;
        await commit((l) => {
          if (res = acceptOffer(l, a), !res.ok) throw Error(res.reason);
        }), playCue("deal"), render(), tell(res.detail);
        return;
      }
      if (cmd === "rejectOffer") {
        let res;
        await commit((l) => {
          if (res = rejectOffer(l, a), !res.ok) throw Error(res.reason);
        }), playCue("event"), render(), tell(res.detail);
        return;
      }
      if (cmd === "intent") {
        let d = document.getElementById("player-info"), out = b.dataset.do.split("/")[3] || "", basePv = preview(s, a, value, 0, out), initBump = basePv.willingness?.requiredBump > 0 && basePv.willingness.requiredBump <= 1 ? 1 : 0, renderModal = (bump) => {
          d.innerHTML = petition(s, a, value, out, bump);
          let sel = d.querySelector("#wage-boost");
          sel && (sel.onchange = () => renderModal(+sel.value));
        };
        renderModal(initBump), d.open || d.showModal();
        return;
      }
      if (cmd === "send") {
        let boostEl = document.getElementById("wage-boost"), boost = boostEl ? +boostEl.value : 0, out = b.dataset.do.split("/")[3] || "", result;
        await commit((l) => {
          if (result = request(l, a, value, boost, out), !result) throw Error("\u4EA4\u6613\u6761\u4EF6\u6709\u53D8\u5316\uFF0C\u8BF7\u5237\u65B0\u67E5\u770B");
        }), playCue("deal"), document.getElementById("player-info")?.close(), view = blank(), ["buy", "bosman"].includes(a) ? tab = "market" : ["keep", "sell"].includes(a) ? tab = "team" : tab = "board", render(), tell(result.detail), window.scrollTo(0, 0);
        return;
      }
      if (cmd === "scout") {
        let dialog = document.getElementById("player-info");
        dialog.innerHTML = inspectPlayer(s, a), dialog.open || dialog.showModal(), paintHeads();
        return;
      }
      if (cmd === "close") {
        document.getElementById("player-info").close();
        return;
      }
      if (cmd === "jianghuTab") {
        view.jianghuTab = a, render();
        return;
      }
      if (cmd === "staffPool") {
        let d = document.getElementById("player-info");
        d.innerHTML = staffPoolModal(s, +a), d.open || d.showModal(), paintHeads();
        return;
      }
      if (cmd === "hireStaff") {
        let roleIdx = +a, candId = value, cand = s.world.people[candId];
        if (!cand) throw Error("\u5019\u9009\u4EBA\u4E0D\u5B58\u5728");
        let costWan = ((350 + cand.level * 70) / 10).toFixed(1), wkWan = (staffWeeklyWage(cand) / 10).toFixed(1);
        if (!confirm("\u82B1\u8D39 " + costWan + " \u4E07\u53EF\u81EA\u7531\u652F\u914D\u8D44\u91D1\u8058\u4EFB\u300C" + cand.name + "\u300D\uFF08\u5468\u85AA " + wkWan + " \u4E07\uFF0C\u539F\u804C\u5458\u8FDB\u5165\u6C5F\u6E56\u5F85\u8058\u6C60\uFF09\uFF1F")) return;
        let res;
        await commit((l) => {
          if (res = userHireStaff(l, roleIdx, candId), !res.ok) throw Error(res.reason);
        }), playCue("deal"), document.getElementById("player-info")?.close(), tab = "board", render(), tell(res.detail);
        return;
      }
      if (cmd === "clubNews") {
        view.newsClub = +a, view.newsKind = "all", tab = "news", render(), window.scrollTo(0, 0);
        return;
      }
      if (cmd === "target" || cmd === "compare") {
        let top = app.querySelector(".pick-list")?.scrollTop;
        cmd === "compare" && (tab = "market", view = blank()), view.uid = a, view.out = "", render();
        let list3 = app.querySelector(".pick-list");
        list3 && top != null && (list3.scrollTop = top);
        return;
      }
      if (cmd === "profile") {
        pick2 = a, tab = "team", render(), window.scrollTo(0, 0);
        return;
      }
      if (cmd === "go") {
        tab = a, view = blank(), a === "mail" && s.inbox.some((m) => !m.read) && await commit((l) => l.inbox.forEach((m) => m.read = !0)), render(), window.scrollTo(0, 0);
        return;
      }
      if (cmd === "player") {
        pick2 = a, render(), innerWidth < 851 && window.scrollTo(0, 0);
        return;
      }
      if (cmd === "ackBreak") {
        await commit((l) => {
          l.growthAlerts && (l.growthAlerts = a === "all" ? [] : l.growthAlerts.filter((x) => x.id !== a));
        }), render();
        return;
      }
      if (cmd === "goShortlist") {
        tab = "market", view = { ...blank(), filter: 4 }, render(), window.scrollTo(0, 0);
        return;
      }
      if (cmd === "shortlist") {
        let top = app.querySelector(".pick-list")?.scrollTop, modalOpen = document.getElementById("player-info")?.open, outRes;
        await commit((l) => {
          if (outRes = toggleShortlist(l, a), !outRes.ok) throw Error(outRes.reason);
        }), tell(outRes.added ? "\u5DF2\u52A0\u5165\u5F15\u63F4\u76EE\u6807\u6E05\u5355\uFF08\u5173\u7A97\u671F\u4EA6\u53EF\u5B9E\u65F6\u67E5\u770B\u4E00\u53E3\u4EF7\u4E0E\u610F\u613F\uFF09" : "\u5DF2\u79FB\u51FA\u5F15\u63F4\u76EE\u6807\u6E05\u5355"), render();
        let list3 = app.querySelector(".pick-list");
        if (list3 && top != null && (list3.scrollTop = top), modalOpen) {
          let d = document.getElementById("player-info");
          d.innerHTML = inspectPlayer(s, a), d.showModal(), paintHeads();
        }
        return;
      }
      if (cmd === "watch") {
        let top = app.querySelector(".pick-list")?.scrollTop, modalOpen = document.getElementById("player-info")?.open;
        await commit((l) => {
          if (!toggleDraftWatch(l, a)) throw Error("\u65E0\u6CD5\u5173\u6CE8\u8BE5\u7403\u5458");
        });
        let watched = (s.draftWatch || []).includes(a);
        tell(watched ? "\u5DF2\u52A0\u5165\u9009\u79C0\u5173\u6CE8\u6E05\u5355" : "\u5DF2\u53D6\u6D88\u9009\u79C0\u5173\u6CE8"), render();
        let list3 = app.querySelector(".pick-list");
        if (list3 && top != null && (list3.scrollTop = top), modalOpen) {
          let d = document.getElementById("player-info");
          d.innerHTML = inspectPlayer(s, a), d.showModal(), paintHeads();
        }
        return;
      }
      if (cmd === "lineupMode") {
        view.lineupMode = a, view.swapPick = "", render();
        return;
      }
      if (cmd === "pickSwap") {
        let isMd = editingMatchday(s), w = currentWeek(s), curTarget = isMd && s.matchday || s.plan;
        if (!view.swapPick || view.swapPick === a) {
          view.swapPick = view.swapPick === a ? "" : a, render();
          return;
        }
        let uidA = view.swapPick, uidB = a, pA = s.world.people[uidA], pB = s.world.people[uidB];
        if (!pA || !pB) {
          view.swapPick = "", render();
          return;
        }
        let slotA = curTarget.starters.indexOf(uidA), slotB = curTarget.starters.indexOf(uidB);
        if (slotA < 0 && slotB < 0) {
          view.swapPick = uidB, render();
          return;
        }
        if (isKeeper(pA) !== isKeeper(pB)) {
          view.swapPick = uidB, render(), tell("\u95E8\u5C06\u4F4D\u7F6E\u4EC5\u80FD\u4E0E\u66FF\u8865\u95E8\u5C06\u4E92\u6362");
          return;
        }
        if (isMd && w) {
          let incoming = slotA < 0 ? uidA : slotB < 0 ? uidB : null;
          if (incoming && (banById(s, w.kind, incoming) || s.life?.people?.[incoming]?.out)) {
            view.swapPick = "", render(), tell("\u8BE5\u7403\u5458\u672C\u573A\u505C\u8D5B\u6216\u8BF7\u5047\uFF0C\u65E0\u6CD5\u6392\u5165\u9996\u53D1");
            return;
          }
        }
        await commit((live) => {
          let wk = currentWeek(live);
          editingMatchday(live) && !live.matchday && wk && syncMatchday(live, wk);
          let target2 = editingMatchday(live) ? live.matchday : live.plan, iA = target2.starters.indexOf(uidA), iB = target2.starters.indexOf(uidB);
          iA >= 0 && iB >= 0 ? (target2.starters[iA] = uidB, target2.starters[iB] = uidA) : iA >= 0 ? target2.starters[iA] = uidB : iB >= 0 && (target2.starters[iB] = uidA);
        }), view.swapPick = "", render(), tell("\u5DF2\u4E92\u6362\uFF1A" + pA.name + " \u2194 " + pB.name);
        return;
      }
      if (cmd === "resetMatchday") {
        await commit((l) => {
          let w = currentWeek(l);
          w && syncMatchday(l, w);
        }), view.swapPick = "", tell("\u672C\u573A\u9635\u5BB9\u5DF2\u6062\u590D\u4E3A\u5E38\u7528\u9635\u5BB9"), render();
        return;
      }
      if (cmd === "saveAsPlan") {
        await commit((l) => {
          if (!l.matchday) throw Error("\u5F53\u524D\u6CA1\u6709\u672C\u573A\u9635\u5BB9");
          let clubIds = new Set(l.world.clubs[l.club].shirts);
          if (!l.matchday.starters.every((uid) => clubIds.has(uid))) throw Error("\u672C\u573A\u9996\u53D1\u542B\u9752\u5E74\u961F\u5E94\u6025\u7403\u5458\uFF0C\u65E0\u6CD5\u5B58\u4E3A\u5E38\u7528\u9635\u5BB9");
          l.plan = { formation: l.matchday.formation, order: l.matchday.order, lane: l.matchday.lane, starters: [...l.matchday.starters] };
        }), view.swapPick = "", tell("\u5DF2\u5C06\u672C\u573A\u9635\u5BB9\u4FDD\u5B58\u4E3A\u5E38\u7528\u9635\u5BB9"), render();
        return;
      }
      if (cmd === "play") {
        let w = currentWeek(s), f = mine(s, w);
        if (!f || waiting(s) || s.prepared !== w.kind + "-" + w.round) return;
        view.swapPick = "", s = await beginFixture(slot, s), location.assign("./index.html?season=" + s.season + "&fixture=" + encodeURIComponent(f.id) + "&slot=" + slot + "&token=" + encodeURIComponent(s.matchToken));
        return;
      }
      if (cmd === "parallel") {
        await commit((l) => {
          l.world.parallel = !l.world.parallel;
        }), render();
        return;
      }
      if (cmd === "simulate") {
        await simulate();
        return;
      }
      if (cmd === "focusSet") {
        if (!confirm("\u4ECE\u4FF1\u4E50\u90E8\u91D1\u5E93\u6D88\u8017 160 \u4E07\u53EF\u81EA\u7531\u652F\u914D\u8D44\u91D1\uFF0C\u5C06\u8BE5\u7403\u5458\u5217\u4E3A\u672C\u5B63\u91CD\u70B9\u57F9\u517B\uFF08\u672C\u5B63\u9501\u5B9A\uFF0C\u4E0D\u53EF\u64A4\u56DE\uFF09\u3002\u786E\u8BA4\u5F00\u542F\u5417\uFF1F")) return;
        let msg = "";
        await commit((l) => {
          let r = setFocusTraining(l, a);
          if (!r.ok) throw Error(r.reason);
          msg = r.reason;
        }), playCue("deal"), tell(msg || "\u5DF2\u5F00\u542F\u91CD\u70B9\u57F9\u517B"), render();
        return;
      }
      if (cmd === "nextClub") {
        let targetClub = Number(a);
        if (!Number.isInteger(targetClub) || !CLUBS[targetClub] || targetClub === s.club) throw Error("\u76EE\u6807\u4FF1\u4E50\u90E8\u65E0\u6548");
        if (!confirm("\u786E\u5B9A\u524D\u5F80 " + CLUBS[targetClub] + " \u6267\u6559\uFF1F\u65B0\u8D5B\u5B63\u5C06\u5B8C\u6210\u8D22\u5E74\u7ED3\u8D26\uFF08\u65E5\u5E38\u4F59\u989D\u6E05\u96F6\u5F52\u80A1\u4E1C\uFF0C\u5356\u4EBA\u7559\u5B58\u81F3\u591A\u7ED3\u8F6C 2,500 \u4E07\uFF09\uFF0C\u6309\u8BE5\u961F\u56FA\u5B9A\u57FA\u672C\u76D8 + \u6700\u65B0\u4E2D\u95F4\u76D8\u4EFD\u989D\u91CD\u65B0\u5F00\u8D26\u5E76\u53C2\u52A0\u9009\u79C0\u3002\u7EE7\u7EED\u5417\uFF1F")) return;
        view = blank(), s = await change((l) => currentWeek(l) ? null : createSeason(targetClub, seeded(l.world.seed + l.season * 7381), l), slot, s), pick2 = s.world.clubs[s.club].shirts[0], tab = "home", render();
        return;
      }
      if (cmd === "next") {
        if (!confirm("\u8D22\u5E74\u7ED3\u8D26\u786E\u8BA4\uFF1A\u672C\u5B63\u65E5\u5E38\u672A\u7528\u4F59\u989D\u5C06\u4E0A\u7F34\u80A1\u4E1C\u6E05\u96F6\uFF08\u6C38\u4E0D\u901A\u80C0\uFF09\uFF0C\u5356\u4EBA\u7559\u5B58\u5C06\u7ED3\u8F6C\u4E0B\u5B63\uFF08\u4E0A\u9650 2,500 \u4E07\uFF09\uFF1B\u4E0B\u5B63\u6309\u56FA\u5B9A\u57FA\u672C\u76D8 + \u6700\u65B0\u4E2D\u95F4\u76D8\u4EFD\u989D\u91CD\u65B0\u5F00\u8D26\uFF0C\u51AC\u7A97\u514D\u7B7E\u5F3A\u63F4\u62A5\u5230\u5E76\u9009\u79C0\u8865\u7F3A\u3002\u7EE7\u7EED\u5417\uFF1F")) return;
        view = blank(), s = await change((l) => currentWeek(l) ? null : createSeason(l.club, seeded(l.world.seed + l.season * 7381), l), slot, s), pick2 = s.world.clubs[s.club].shirts[0], tab = "home", render();
        return;
      }
      if (cmd === "suggest") {
        let lineup = suggestion(s, currentWeek(s));
        if (!lineup) throw Error("\u8BF7\u5148\u63A8\u8FDB\u5230\u4E0B\u4E00\u573A\u6BD4\u8D5B\u65E5\uFF0C\u8865\u8DB3\u53EF\u7528\u4EBA\u6570");
        let isMd = editingMatchday(s);
        if (!confirm("\u91C7\u7528\u52A9\u6559\u63A8\u8350\u7684\u9996\u53D1" + (isMd ? "\uFF08\u4EC5\u672C\u573A\u751F\u6548\uFF09" : "\uFF08\u66F4\u65B0\u5E38\u7528\u9635\u5BB9\uFF09") + "\uFF1F\u9635\u578B\u548C\u6218\u672F\u4FDD\u6301\u4E0D\u53D8\u3002")) return;
        await commit((l) => {
          editingMatchday(l) ? l.matchday.starters = lineup : l.plan.starters = lineup;
        }), view.swapPick = "", render();
        return;
      }
      if (cmd === "jersey") {
        let num = Number(document.querySelector("#jersey-num").value);
        await commit((l) => {
          if (!setShirtNumber(l, l.club, pick2, num)) throw Error("\u65E0\u6CD5\u4FEE\u6539\u4E3A\u6B64\u53F7\u7801\uFF08\u8BF7\u68C0\u67E5\u662F\u5426\u4E0E\u672C\u573A\u5E94\u6025\u53F7\u7801\u51B2\u7A81\uFF09");
        }), tell("\u7403\u8863\u53F7\u7801\u5DF2\u66F4\u65B0\u4E3A " + num + " \u53F7"), render();
        return;
      }
      if (cmd === "answer") {
        let wasDraft = !!s.draft?.active;
        view = blank(), window.scrollTo(0, 0), await commit((l) => {
          if (!answer(l, a, value)) throw Error("\u8BE5\u51B3\u5B9A\u5DF2\u5904\u7406");
        }), tab = "home", wasDraft && playCue("deal");
        let done = s.inbox.find((m) => m.id === a);
        done?.resolution && tell(done.resolution);
      }
      if (cmd === "advance") {
        if (marketOpen(s)) {
          let winNo = s.day < 0 ? 1 : 2, offersCount = (s.offers || []).length, unasked = (s.shortlist || []).filter((uid) => s.world.people[uid] && !s.world.clubs[s.club].shirts.includes(uid) && !s.requests.some((q) => q.id === uid && q.action === "buy" && q.window === winNo)), notes = [];
          if (offersCount && notes.push("\u8FD8\u6709 " + offersCount + " \u4EFD\u5F85\u5904\u7406\u7684\u8F6C\u4F1A/\u6316\u89D2\u62A5\u4EF7\uFF08\u5173\u7A97\u540E\u81EA\u52A8\u5931\u6548\uFF09"), unasked.length) {
            let ready3 = unasked.filter((uid) => {
              let outId = defaultOutForTarget(s, uid);
              return outId && (!preview(s, "buy", uid, 0, outId).reason || !preview(s, "buy", uid, 1, outId).reason);
            }), names = unasked.slice(0, 3).map((uid) => s.world.people[uid].name).join("\u3001") + (unasked.length > 3 ? "\u7B49" : "");
            notes.push("\u5F15\u63F4\u76EE\u6807\u6E05\u5355\u4E2D\u8FD8\u6709 " + unasked.length + " \u4EBA\u5C1A\u672A\u7B7E\u4E0B\uFF08" + names + (ready3.length ? "\uFF0C\u5176\u4E2D " + ready3.length + " \u4EBA\u5F53\u524D\u91D1\u5E93\u53EF\u76F4\u63A5\u7B7E\u4E0B" : "") + "\uFF09");
          }
          if (notes.length) {
            if (!confirm(`\u63A8\u8FDB\u65E5\u5386\u5C06\u5173\u95ED\u5F53\u524D\u8F6C\u4F1A\u7A97\u53E3\uFF01
\xB7 ` + notes.join(`
\xB7 `) + `
\u4ECD\u8981\u5173\u7A97\u63A8\u8FDB\u5417\uFF1F`)) return;
          } else if (!confirm("\u63A8\u8FDB\u65E5\u5386\u5C06\u5173\u95ED\u5F53\u524D\u8F6C\u4F1A\u7A97\u53E3\uFF0C\u7EE7\u7EED\u5417\uFF1F")) return;
        }
        view.swapPick = "", await commit((l) => advanceDate(l, table(l))), tab = waiting(s) ? "mail" : "home";
      }
      render();
    }
  });
});
window.addEventListener("storage", (e) => {
  !busy && s && e.key === storagePrefix + slot && (s = read(slot), render());
});
try {
  let query = new URLSearchParams(location.search), n = slots.includes(+query.get("return")) ? +query.get("return") : active();
  (query.has("return") || query.has("career")) && read(n) ? load(n) : render();
} catch (e) {
  s = null;
  try {
    render(), tell(e.message, !0);
  } catch {
    app.textContent = "\u65E0\u6CD5\u8BBF\u95EE\u672C\u673A\u5B58\u6863\u3002\u8BF7\u5141\u8BB8\u6D4F\u89C8\u5668\u5B58\u50A8\u540E\u91CD\u65B0\u6253\u5F00\u3002";
  }
}
