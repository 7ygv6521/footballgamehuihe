// 32 standalone, transfer-market-ready Player Entities (16 Home + 16 Away).
// Each player owns coherent 12 football attributes (1..10), personal Discipline (1..10),
// and intrinsic 8-axis personal preferences (-2..+2) that define how they naturally play.

function obeyFromDiscipline(d) {
  return Math.max(-2, Math.min(2, Math.round((d - 5.5) / 2)));
}

function entity({
  entityId, side, num, name, age, foot, primaryPos, secondaryPos,
  marketValueM, wageK, archetypeId, archetypeLabel, summary,
  discipline, attributes, preferences, habit, leading,
}) {
  const xObey = obeyFromDiscipline(discipline);
  const coachability = Number(Math.max(0.08, Math.min(0.97, 0.04 + discipline * 0.092)).toFixed(2));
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
    discipline,
    attributes: Object.freeze([...attributes]),
    preferences: Object.freeze({
      xBall: preferences.xBall ?? 0,
      xRisk: preferences.xRisk ?? 0,
      xFinish: preferences.xFinish ?? 0,
      xRun: preferences.xRun ?? 0,
      xDefense: preferences.xDefense ?? 0,
      xWidth: preferences.xWidth ?? 0,
      xObey,
      xTough: preferences.xTough ?? 0,
    }),
    tendency: Object.freeze({ habit, leading, coachability }),
  });
}

const HOME_ENTITIES = [
  entity({
    entityId: 'H01', side: 0, num: 1, name: '林川', age: 27, foot: '右脚',
    primaryPos: '门将', secondaryPos: '—', marketValueM: 24, wageK: 65,
    archetypeId: 'shot_stopper_gk', archetypeLabel: '门线稳守神针',
    summary: '反应神速的传统门线型门将，受压绝不玩火，果断长传解围。',
    discipline: 8,
    attributes: [5, 3, 8, 5, 6, 3, 1, 2, 7, 8, 3, 9],
    preferences: { xBall: -1, xRisk: -2, xFinish: 0, xRun: 0, xDefense: -1, xWidth: 0, xTough: 0 },
    habit: 'balanced', leading: 'protect',
  }),
  entity({
    entityId: 'H02', side: 0, num: 2, name: '周启', age: 23, foot: '左脚',
    primaryPos: '左后卫', secondaryPos: '左翼卫', marketValueM: 36, wageK: 85,
    archetypeId: ' marauding_wingback', archetypeLabel: '狂飙套边翼卫',
    summary: '骨子里酷爱沿边线超车助攻传中；纪律仅3，就算喊低位固守也常按捺不住压上。',
    discipline: 3,
    attributes: [9, 8, 8, 7, 6, 7, 4, 6, 6, 5, 4, 1],
    preferences: { xBall: 1, xRisk: 1, xFinish: -1, xRun: 2, xDefense: 1, xWidth: 2, xTough: 0 },
    habit: 'dribble', leading: 'attack',
  }),
  entity({
    entityId: 'H03', side: 0, num: 3, name: '秦远', age: 29, foot: '右脚',
    primaryPos: '中卫', secondaryPos: '后腰', marketValueM: 44, wageK: 110,
    archetypeId: 'stopper_cb', archetypeLabel: '防空定海铁卫',
    summary: '高纪律后防统帅，死守防线绝不冒进，争顶强悍，拿球第一时间稳妥出球。',
    discipline: 9,
    attributes: [5, 3, 8, 5, 5, 3, 2, 9, 9, 8, 9, 1],
    preferences: { xBall: -2, xRisk: -2, xFinish: -2, xRun: -2, xDefense: -2, xWidth: 0, xTough: 1 },
    habit: 'pass', leading: 'protect',
  }),
  entity({
    entityId: 'H04', side: 0, num: 4, name: '许骁', age: 25, foot: '左脚',
    primaryPos: '中卫', secondaryPos: '左后卫', marketValueM: 38, wageK: 95,
    archetypeId: 'ball_playing_cb', archetypeLabel: '带刀出球中卫',
    summary: '脚下细腻敢带球向前引防，热衷送出穿透性直塞与大范围长传。',
    discipline: 5,
    attributes: [6, 7, 8, 8, 8, 6, 3, 8, 7, 7, 7, 1],
    preferences: { xBall: 1, xRisk: 2, xFinish: -1, xRun: 1, xDefense: 1, xWidth: 0, xTough: 0 },
    habit: 'dribble', leading: 'spread',
  }),
  entity({
    entityId: 'H05', side: 0, num: 5, name: '罗野', age: 28, foot: '右脚',
    primaryPos: '右后卫', secondaryPos: '中卫', marketValueM: 30, wageK: 75,
    archetypeId: 'stay_back_fb', archetypeLabel: '内收稳守边闸',
    summary: '与周启截然相反的稳健派边卫，自觉留守后场内收保护中卫，指哪打哪。',
    discipline: 9,
    attributes: [7, 5, 8, 7, 7, 5, 3, 8, 7, 8, 6, 1],
    preferences: { xBall: -1, xRisk: -2, xFinish: -2, xRun: -2, xDefense: -2, xWidth: -1, xTough: 1 },
    habit: 'pass', leading: 'protect',
  }),
  entity({
    entityId: 'H06', side: 0, num: 6, name: '沈驰', age: 27, foot: '右脚',
    primaryPos: '后腰', secondaryPos: '中卫', marketValueM: 46, wageK: 115,
    archetypeId: 'destroyer_dm', archetypeLabel: '铁血扫荡兽腰',
    summary: '防线前的移动城墙，贴身绞杀持球人，断球后绝不粘球立刻交给组织核心。',
    discipline: 9,
    attributes: [7, 4, 9, 7, 7, 4, 4, 9, 9, 9, 7, 1],
    preferences: { xBall: -2, xRisk: -1, xFinish: -2, xRun: -2, xDefense: 2, xWidth: -1, xTough: 2 },
    habit: 'pass', leading: 'protect',
  }),
  entity({
    entityId: 'H07', side: 0, num: 7, name: '顾航', age: 28, foot: '右脚',
    primaryPos: '中场', secondaryPos: '后腰', marketValueM: 60, wageK: 145,
    archetypeId: 'deep_playmaker', archetypeLabel: '手术刀节拍器',
    summary: '回撤球后要球梳理的宗师大脑，一脚长短转移与直塞，纪律满分10坚决贯彻全队战术。',
    discipline: 10,
    attributes: [6, 5, 8, 9, 9, 7, 5, 6, 5, 9, 4, 1],
    preferences: { xBall: -2, xRisk: 1, xFinish: -2, xRun: -2, xDefense: -1, xWidth: -1, xTough: -1 },
    habit: 'pass', leading: 'spread',
  }),
  entity({
    entityId: 'H08', side: 0, num: 8, name: '陈朗', age: 24, foot: '右脚',
    primaryPos: '中场', secondaryPos: '前腰', marketValueM: 42, wageK: 100,
    archetypeId: 'box_to_box_cm', archetypeLabel: '后排重炮B2B',
    summary: '体能充沛的全能冲击中场，酷爱从二线大步前插杀入禁区抢点与远射。',
    discipline: 6,
    attributes: [8, 7, 9, 7, 7, 7, 7, 7, 7, 7, 6, 1],
    preferences: { xBall: 1, xRisk: 1, xFinish: 1, xRun: 2, xDefense: 1, xWidth: 0, xTough: 1 },
    habit: 'shoot', leading: 'attack',
  }),
  entity({
    entityId: 'H09', side: 0, num: 9, name: '韩锐', age: 22, foot: '右脚',
    primaryPos: '左边锋', secondaryPos: '前锋', marketValueM: 68, wageK: 160,
    archetypeId: 'maverick_inside_fw', archetypeLabel: '内切爆射独狼',
    summary: '爆破能力顶尖但纪律仅2的头号刺头！无视传中或控球指令，拿球必往肋部内切过人射门。',
    discipline: 2,
    attributes: [9, 9, 7, 6, 8, 9, 8, 3, 5, 6, 3, 1],
    preferences: { xBall: 2, xRisk: 2, xFinish: 2, xRun: 1, xDefense: -1, xWidth: -2, xTough: 0 },
    habit: 'shoot', leading: 'attack',
  }),
  entity({
    entityId: 'H10', side: 0, num: 10, name: '陆锋', age: 26, foot: '右脚',
    primaryPos: '中锋', secondaryPos: '前锋', marketValueM: 64, wageK: 155,
    archetypeId: 'poacher_st', archetypeLabel: '反越位禁区猎狐',
    summary: '死压越位线随时反越位冲身后的纯粹射手，不爱回撤组织，门前嗅觉致命。',
    discipline: 7,
    attributes: [8, 6, 7, 6, 8, 7, 9, 3, 8, 8, 9, 1],
    preferences: { xBall: -1, xRisk: 1, xFinish: 2, xRun: 2, xDefense: 0, xWidth: -2, xTough: 1 },
    habit: 'shoot', leading: 'attack',
  }),
  entity({
    entityId: 'H11', side: 0, num: 11, name: '江越', age: 25, foot: '右脚',
    primaryPos: '右边锋', secondaryPos: '右前卫', marketValueM: 50, wageK: 120,
    archetypeId: 'touchline_winger', archetypeLabel: '抱边传中快马',
    summary: '与韩锐截然相反的团队型边锋：抱死边线拉开极宽，下底超车后无私传中与倒三角喂饼。',
    discipline: 8,
    attributes: [9, 8, 8, 8, 7, 8, 6, 5, 5, 7, 4, 1],
    preferences: { xBall: 1, xRisk: 1, xFinish: -2, xRun: 2, xDefense: 0, xWidth: 2, xTough: -1 },
    habit: 'pass', leading: 'spread',
  }),
  entity({
    entityId: 'H12', side: 0, num: 12, name: '田佑', age: 27, foot: '双脚',
    primaryPos: '替补前锋', secondaryPos: '前腰', marketValueM: 39, wageK: 92,
    archetypeId: 'false_nine_st', archetypeLabel: '回撤支点伪九',
    summary: '主动回撤到前腰肋部接应做墙的支点型前锋，能把对方中卫拉出来给边锋腾身后空当。',
    discipline: 8,
    attributes: [7, 6, 8, 8, 9, 7, 7, 5, 8, 8, 7, 1],
    preferences: { xBall: -1, xRisk: 1, xFinish: -2, xRun: -2, xDefense: 0, xWidth: -1, xTough: 0 },
    habit: 'pass', leading: 'spread',
  }),
  entity({
    entityId: 'H13', side: 0, num: 13, name: '方屹', age: 24, foot: '左脚',
    primaryPos: '替补中场', secondaryPos: '前腰', marketValueM: 37, wageK: 88,
    archetypeId: 'maverick_trequartista', archetypeLabel: '古典直塞浪子',
    summary: '不爱回防但脚法妖孽的古典前腰，纪律偏低（3），专往危险地带钻营送致命直塞。',
    discipline: 3,
    attributes: [6, 7, 7, 9, 9, 8, 6, 3, 4, 8, 3, 1],
    preferences: { xBall: 1, xRisk: 2, xFinish: -1, xRun: 1, xDefense: -2, xWidth: -1, xTough: -2 },
    habit: 'dribble', leading: 'attack',
  }),
  entity({
    entityId: 'H14', side: 0, num: 14, name: '魏星', age: 24, foot: '左脚',
    primaryPos: '替补边锋', secondaryPos: '左前卫', marketValueM: 32, wageK: 78,
    archetypeId: 'disciplined_wide_workhorse', archetypeLabel: '高纪传中工兵',
    summary: '纪律高达9的边路铁军！抱紧边线无私传中且疯狂反抢，替换独狼韩锐可彻底改变左路画风。',
    discipline: 9,
    attributes: [9, 8, 9, 8, 7, 7, 5, 7, 6, 7, 4, 1],
    preferences: { xBall: -1, xRisk: 0, xFinish: -2, xRun: 1, xDefense: 2, xWidth: 2, xTough: 1 },
    habit: 'pass', leading: 'spread',
  }),
  entity({
    entityId: 'H15', side: 0, num: 15, name: '梁波', age: 31, foot: '左脚',
    primaryPos: '替补后卫', secondaryPos: '左后卫/中卫', marketValueM: 26, wageK: 68,
    archetypeId: 'lockdown_defender', archetypeLabel: '锁死防线铁闸',
    summary: '满分纪律（10）的后防老将，绝不盲目压上，领先守胜局时替换助攻翼卫周启的定心丸。',
    discipline: 10,
    attributes: [6, 4, 9, 5, 6, 3, 2, 9, 9, 8, 9, 1],
    preferences: { xBall: -2, xRisk: -2, xFinish: -2, xRun: -2, xDefense: -2, xWidth: 0, xTough: 2 },
    habit: 'pass', leading: 'protect',
  }),
  entity({
    entityId: 'H16', side: 0, num: 16, name: '苏牧', age: 23, foot: '左脚',
    primaryPos: '替补门将', secondaryPos: '—', marketValueM: 20, wageK: 52,
    archetypeId: 'sweeper_gk', archetypeLabel: '清道夫出球门将',
    summary: '脚下传控堪比中场的现代门将，偏爱短传组织从后场层层推进。',
    discipline: 7,
    attributes: [6, 4, 8, 8, 8, 3, 1, 3, 6, 8, 3, 8],
    preferences: { xBall: -2, xRisk: 1, xFinish: 0, xRun: 0, xDefense: 0, xWidth: 0, xTough: -1 },
    habit: 'pass', leading: 'spread',
  }),
];

const AWAY_ENTITIES = [
  entity({
    entityId: 'A01', side: 1, num: 1, name: '马克斯', age: 29, foot: '右脚',
    primaryPos: '门将', secondaryPos: '—', marketValueM: 26, wageK: 70,
    archetypeId: 'sweeper_gk', archetypeLabel: '冷静出球门神',
    summary: '位置感极佳且擅长快速地面分球的门将，纪律严明。',
    discipline: 8,
    attributes: [5, 3, 8, 7, 7, 3, 1, 2, 7, 9, 3, 9],
    preferences: { xBall: -2, xRisk: 0, xFinish: 0, xRun: 0, xDefense: -1, xWidth: 0, xTough: 0 },
    habit: 'pass', leading: 'protect',
  }),
  entity({
    entityId: 'A02', side: 1, num: 2, name: '里奥', age: 27, foot: '左脚',
    primaryPos: '左后卫', secondaryPos: '中卫', marketValueM: 31, wageK: 78,
    archetypeId: 'stay_back_fb', archetypeLabel: '稳健留守边卫',
    summary: '站位严谨不贪助攻的防守型左后卫，专注封锁对手右边路快马。',
    discipline: 8,
    attributes: [7, 5, 8, 7, 7, 5, 3, 8, 7, 8, 6, 1],
    preferences: { xBall: -1, xRisk: -2, xFinish: -2, xRun: -2, xDefense: -1, xWidth: 0, xTough: 1 },
    habit: 'pass', leading: 'protect',
  }),
  entity({
    entityId: 'A03', side: 1, num: 3, name: '卡尔', age: 30, foot: '右脚',
    primaryPos: '中卫', secondaryPos: '—', marketValueM: 43, wageK: 108,
    archetypeId: 'stopper_cb', archetypeLabel: '重装防空铁塔',
    summary: '正面拦截与高空统治力极强的铁卫，纪律9，从不在后场托大带球。',
    discipline: 9,
    attributes: [4, 3, 8, 5, 5, 3, 2, 9, 9, 9, 9, 1],
    preferences: { xBall: -2, xRisk: -2, xFinish: -2, xRun: -2, xDefense: -2, xWidth: 0, xTough: 2 },
    habit: 'pass', leading: 'protect',
  }),
  entity({
    entityId: 'A04', side: 1, num: 4, name: '诺亚', age: 24, foot: '右脚',
    primaryPos: '中卫', secondaryPos: '后腰', marketValueM: 37, wageK: 90,
    archetypeId: 'ball_playing_cb', archetypeLabel: '上抢出球中卫',
    summary: '喜欢提前上抢断球并直传找前腰的侵略型中卫。',
    discipline: 6,
    attributes: [6, 6, 8, 8, 7, 5, 3, 8, 8, 8, 7, 1],
    preferences: { xBall: -1, xRisk: 1, xFinish: -1, xRun: 0, xDefense: 2, xWidth: 0, xTough: 1 },
    habit: 'pass', leading: 'attack',
  }),
  entity({
    entityId: 'A05', side: 1, num: 5, name: '伊万', age: 25, foot: '右脚',
    primaryPos: '右后卫', secondaryPos: '右翼卫', marketValueM: 35, wageK: 86,
    archetypeId: 'marauding_wingback', archetypeLabel: '插上助攻飞翼',
    summary: '热衷沿右路套边插上传中的进攻型边卫，纪律4，经常压在半场不归。',
    discipline: 4,
    attributes: [8, 7, 9, 7, 6, 7, 4, 6, 7, 6, 5, 1],
    preferences: { xBall: 1, xRisk: 1, xFinish: -1, xRun: 2, xDefense: 1, xWidth: 2, xTough: 0 },
    habit: 'dribble', leading: 'spread',
  }),
  entity({
    entityId: 'A06', side: 1, num: 6, name: '保罗', age: 28, foot: '右脚',
    primaryPos: '后腰', secondaryPos: '中场', marketValueM: 47, wageK: 118,
    archetypeId: 'anchor_dm', archetypeLabel: '拖后屏障铁腰',
    summary: '卡传球线路极其老辣的拖后单后腰，纪律9，稳固中场天平。',
    discipline: 9,
    attributes: [6, 4, 9, 8, 8, 5, 4, 8, 8, 9, 7, 1],
    preferences: { xBall: -2, xRisk: -1, xFinish: -2, xRun: -2, xDefense: -1, xWidth: -1, xTough: 1 },
    habit: 'pass', leading: 'protect',
  }),
  entity({
    entityId: 'A07', side: 1, num: 7, name: '莱昂', age: 27, foot: '左脚',
    primaryPos: '中场', secondaryPos: '前腰', marketValueM: 56, wageK: 140,
    archetypeId: 'deep_playmaker', archetypeLabel: '控场组织大师',
    summary: '对手的中场发牌器，偏爱短传渗透与肋部直塞，高纪律执行教练战术。',
    discipline: 9,
    attributes: [6, 6, 8, 9, 9, 7, 5, 6, 5, 9, 4, 1],
    preferences: { xBall: -2, xRisk: 1, xFinish: -2, xRun: -1, xDefense: 0, xWidth: -1, xTough: -1 },
    habit: 'pass', leading: 'attack',
  }),
  entity({
    entityId: 'A08', side: 1, num: 8, name: '丹尼尔', age: 25, foot: '右脚',
    primaryPos: '中场', secondaryPos: '右前卫', marketValueM: 41, wageK: 98,
    archetypeId: 'box_to_box_cm', archetypeLabel: '全能绞杀B2B',
    summary: '大范围奔跑逼抢并积极前插禁区的活力型中场。',
    discipline: 7,
    attributes: [8, 7, 9, 7, 7, 7, 7, 7, 7, 8, 5, 1],
    preferences: { xBall: 0, xRisk: 1, xFinish: 1, xRun: 2, xDefense: 2, xWidth: 0, xTough: 1 },
    habit: 'balanced', leading: 'attack',
  }),
  entity({
    entityId: 'A09', side: 1, num: 9, name: '埃里克', age: 24, foot: '左脚',
    primaryPos: '左边锋', secondaryPos: '左前卫', marketValueM: 49, wageK: 120,
    archetypeId: 'touchline_winger', archetypeLabel: '抱边爆破飞翼',
    summary: '沿左路底线高速突破传中的纯正边锋，专门喂养禁区高中锋。',
    discipline: 7,
    attributes: [9, 8, 8, 8, 7, 8, 6, 4, 5, 7, 4, 1],
    preferences: { xBall: 1, xRisk: 1, xFinish: -2, xRun: 2, xDefense: 0, xWidth: 2, xTough: 0 },
    habit: 'pass', leading: 'spread',
  }),
  entity({
    entityId: 'A10', side: 1, num: 10, name: '阿伦', age: 28, foot: '右脚',
    primaryPos: '中锋', secondaryPos: '—', marketValueM: 61, wageK: 150,
    archetypeId: 'target_poacher_st', archetypeLabel: '重锤支点中锋',
    summary: '头球与射术俱佳的禁区霸主，既能回撤一步做球又能门前抢点轰门。',
    discipline: 8,
    attributes: [7, 5, 7, 7, 8, 6, 9, 3, 9, 8, 9, 1],
    preferences: { xBall: -1, xRisk: 0, xFinish: 2, xRun: 1, xDefense: 0, xWidth: -2, xTough: 1 },
    habit: 'shoot', leading: 'attack',
  }),
  entity({
    entityId: 'A11', side: 1, num: 11, name: '奥斯卡', age: 22, foot: '左脚',
    primaryPos: '右边锋', secondaryPos: '前锋', marketValueM: 63, wageK: 152,
    archetypeId: 'maverick_inside_fw', archetypeLabel: '逆足内切重炮',
    summary: '对手头号刺头（纪律3），右路左脚死活往中路内切兜射，极难被战术束缚。',
    discipline: 3,
    attributes: [8, 9, 7, 6, 8, 9, 8, 3, 5, 7, 4, 1],
    preferences: { xBall: 2, xRisk: 2, xFinish: 2, xRun: 1, xDefense: -1, xWidth: -2, xTough: 0 },
    habit: 'shoot', leading: 'attack',
  }),
  entity({
    entityId: 'A12', side: 1, num: 12, name: '卢卡', age: 23, foot: '右脚',
    primaryPos: '替补前锋', secondaryPos: '边锋', marketValueM: 38, wageK: 90,
    archetypeId: 'poacher_st', archetypeLabel: '反击闪电快马',
    summary: '专抓防线身后空当的速度型替补杀手。',
    discipline: 6,
    attributes: [9, 8, 8, 6, 7, 7, 8, 3, 6, 7, 6, 1],
    preferences: { xBall: 1, xRisk: 1, xFinish: 2, xRun: 2, xDefense: 0, xWidth: 0, xTough: 0 },
    habit: 'shoot', leading: 'attack',
  }),
  entity({
    entityId: 'A13', side: 1, num: 13, name: '西蒙', age: 29, foot: '右脚',
    primaryPos: '替补中场', secondaryPos: '后腰', marketValueM: 33, wageK: 80,
    archetypeId: 'deep_playmaker', archetypeLabel: '稳健控局中场',
    summary: '高纪律控球型替补中场，擅长慢节奏短传倒脚消耗时间。',
    discipline: 9,
    attributes: [6, 5, 8, 9, 8, 6, 5, 7, 6, 9, 5, 1],
    preferences: { xBall: -2, xRisk: -1, xFinish: -2, xRun: -2, xDefense: -1, xWidth: 0, xTough: 0 },
    habit: 'pass', leading: 'protect',
  }),
  entity({
    entityId: 'A14', side: 1, num: 14, name: '尼克', age: 21, foot: '右脚',
    primaryPos: '替补边锋', secondaryPos: '右边锋', marketValueM: 34, wageK: 82,
    archetypeId: 'maverick_dribbler', archetypeLabel: '单挑突破妖星',
    summary: '酷爱1v1生吃后卫的年轻边路奇兵，纪律2，球风极独但突破犀利。',
    discipline: 2,
    attributes: [9, 9, 7, 5, 7, 9, 6, 3, 4, 6, 3, 1],
    preferences: { xBall: 2, xRisk: 2, xFinish: 1, xRun: 2, xDefense: -2, xWidth: 1, xTough: -1 },
    habit: 'dribble', leading: 'attack',
  }),
  entity({
    entityId: 'A15', side: 1, num: 15, name: '维克托', age: 30, foot: '右脚',
    primaryPos: '替补后卫', secondaryPos: '中卫', marketValueM: 25, wageK: 65,
    archetypeId: 'stopper_cb', archetypeLabel: '铁血防线老臣',
    summary: '纪律严明的替补重型后卫，专职封堵与解围。',
    discipline: 9,
    attributes: [5, 4, 9, 5, 6, 3, 2, 9, 9, 8, 9, 1],
    preferences: { xBall: -2, xRisk: -2, xFinish: -2, xRun: -2, xDefense: -2, xWidth: 0, xTough: 2 },
    habit: 'pass', leading: 'protect',
  }),
  entity({
    entityId: 'A16', side: 1, num: 16, name: '亚历克斯', age: 26, foot: '右脚',
    primaryPos: '替补门将', secondaryPos: '—', marketValueM: 19, wageK: 50,
    archetypeId: 'shot_stopper_gk', archetypeLabel: '稳健替补门将',
    summary: '发挥稳定的传统门线守门员。',
    discipline: 8,
    attributes: [6, 3, 8, 5, 6, 2, 1, 2, 7, 7, 3, 8],
    preferences: { xBall: -1, xRisk: -2, xFinish: 0, xRun: 0, xDefense: -1, xWidth: 0, xTough: 0 },
    habit: 'balanced', leading: 'protect',
  }),
];

export const PLAYER_ENTITIES = Object.freeze([
  Object.freeze(HOME_ENTITIES),
  Object.freeze(AWAY_ENTITIES),
]);

export function getPlayerEntity(side = 0, num = 1) {
  const team = PLAYER_ENTITIES[side === 1 ? 1 : 0];
  return team[Math.max(0, Math.min(team.length - 1, (Number(num) || 1) - 1))];
}

export function disciplineBadge(discipline = 6) {
  const d = Number(discipline) || 6;
  if (d >= 8) return { level: 'high', short: `纪${d}★`, label: `纪律 ${d}/10 · 听令标兵`, detail: '全队变阵变战术时坚决压制个人习惯执行教练意图' };
  if (d <= 4) return { level: 'low', short: `纪${d}⚠`, label: `纪律 ${d}/10 · 自主刺头`, detail: '极难被全队战术改变本性，绝大多数回合坚持按个人偏好踢球' };
  return { level: 'mid', short: `纪${d}`, label: `纪律 ${d}/10 · 职业常态`, detail: '兼顾全队战术要求与自身球风习惯' };
}

const AXIS_PHRASES = Object.freeze({
  xWidth: { neg: '内收肋部', pos: '抱紧边线' },
  xRun: { neg: '回撤/留守', pos: '前插冲刺' },
  xBall: { neg: '一脚出球', pos: '粘球盘带' },
  xFinish: { neg: '无私做球', pos: '果断攻门' },
  xDefense: { neg: '落位保护', pos: '贴身逼抢' },
  xRisk: { neg: '稳妥安全', pos: '冒险穿透' },
  xTough: { neg: '谨慎卡位', pos: '凶狠下脚' },
});

export function describePersonaAxes(prefs = {}, limit = 3) {
  const keys = ['xWidth', 'xRun', 'xBall', 'xFinish', 'xDefense', 'xRisk', 'xTough'];
  const picked = keys
    .map((k) => ({ key: k, val: Number(prefs[k]) || 0 }))
    .filter((x) => Math.abs(x.val) >= 1)
    .sort((a, b) => Math.abs(b.val) - Math.abs(a.val))
    .slice(0, limit)
    .map(({ key, val }) => {
      const words = AXIS_PHRASES[key];
      const prefix = Math.abs(val) >= 2 ? '极偏' : '偏';
      return prefix + (val < 0 ? words.neg : words.pos);
    });
  return picked.length ? picked.join(' · ') : '均衡全能';
}
