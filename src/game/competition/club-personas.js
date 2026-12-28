import {PLAYER_DATA} from '../data/player-data.js';
import {fit} from '../coach/squad.js';
import {isKeeper,shirtOf} from './world.js';
import {clubPlayer} from './roster.js';

// Attribute order: [0:跑动,1:带球,2:体能,3:传球,4:停球,5:盘带,6:射门,7:抢断,8:身体,9:精神,10:头球,11:守门]
// Formations: 0:4-3-3, 1:4-4-2, 2:3-5-2, 3:4-2-3-1, 4:4-1-4-1, 5:5-4-1, 6:4-2-2-2, 7:3-4-3, 8:3-4-2-1, 9:5-3-2
export const CLUB_PERSONAS=Object.freeze([
 {
  club:0,name:'海港城',tierKey:'giant',tierLabel:'争冠豪门',
  formation:3,defaultOrder:'possession',defaultLane:'balanced',
  strengthText:'传停技术与精神稳定，中前场双核控制力强，阵容厚度靠前',
  weaknessText:'边后卫前插偏多，防高空对抗一般',
  tierDelta:0.0,benchDelta:0.05,
  attrBias:[0,0,0,1,1,1,0,0,0,1,-1,0],
  ageShift:0,mentalRange:[6,10],
  roleOverrides:{
   7:{primaryPos:'前腰',secondaryPos:'中场'},
   9:{primaryPos:'左攻击中场',secondaryPos:'左边锋'},
   11:{primaryPos:'右攻击中场',secondaryPos:'右边锋'},
   13:{primaryPos:'中场',secondaryPos:'前腰'},
  },
  prefOverrides:{all:{xBall:-1},def:{xRun:1}},
  starSlot:7,starBoost:{3:1,4:1,9:1},
 },
 {
  club:1,name:'江南联',tierKey:'contender',tierLabel:'特色劲旅',
  formation:1,defaultOrder:'counter',defaultLane:'balanced',
  strengthText:'两翼速度与带球冲击快，双前锋无球跑位积极',
  weaknessText:'阵地短传渗透与脚下停控偏普通',
  tierDelta:-0.05,benchDelta:-0.05,
  attrBias:[1,1,0,0,0,1,0,0,0,0,0,0],
  ageShift:-1,mentalRange:[5,8],
  roleOverrides:{
   9:{primaryPos:'左前卫',secondaryPos:'左边锋'},
   11:{primaryPos:'右前卫',secondaryPos:'右边锋'},
   12:{primaryPos:'前锋',secondaryPos:'中锋'},
  },
  prefOverrides:{att:{xRun:1,xRisk:1},def:{xRun:-1}},
  starSlot:9,starBoost:{0:1,1:1,5:1},
 },
 {
  club:2,name:'山城竞技',tierKey:'giant',tierLabel:'争冠豪门',
  formation:7,defaultOrder:'attack',defaultLane:'balanced',
  strengthText:'锋线射门与前场跑动凶悍，抢断压迫强度高',
  weaknessText:'三中卫边肋空间大，凶狠上抢易吃牌且客场偶有起伏',
  tierDelta:-0.05,benchDelta:0.0,
  attrBias:[1,0,0,0,0,0,1,1,1,0,0,0],
  ageShift:0,mentalRange:[5,9],
  roleOverrides:{
   2:{primaryPos:'中卫',secondaryPos:'左后卫'},
   5:{primaryPos:'中卫',secondaryPos:'右后卫'},
   9:{primaryPos:'左边锋',secondaryPos:'左前卫'},
   11:{primaryPos:'右边锋',secondaryPos:'右前卫'},
   14:{primaryPos:'左前卫',secondaryPos:'右边锋'},
   15:{primaryPos:'中卫',secondaryPos:'右前卫'},
  },
  prefOverrides:{all:{xDefense:1,xTough:1},def:{xDefense:1}},
  starSlot:10,starBoost:{6:1,8:1,10:1},
 },
 {
  club:3,name:'北川',tierKey:'stubborn',tierLabel:'硬骨头',
  formation:9,defaultOrder:'defend',defaultLane:'center',
  strengthText:'门将扑救稳、五后卫高大凶悍，高空球对抗硬',
  weaknessText:'中场短传出球偏弱，主帅盘中很少变阵',
  tierDelta:-0.52,benchDelta:-0.18,
  attrBias:[-1,-1,0,-1,-1,-1,0,1,1,0,1,1],
  ageShift:2,mentalRange:[5,8],
  roleOverrides:{
   12:{primaryPos:'前锋',secondaryPos:'中锋'},
   13:{primaryPos:'中场',secondaryPos:'后腰'},
   15:{primaryPos:'中卫',secondaryPos:'左后卫'},
  },
  prefOverrides:{all:{xRisk:-1,xDefense:-1},def:{xTough:1}},
  starSlot:1,starBoost:{11:2},
 },
 {
  club:4,name:'滨海蓝星',tierKey:'contender',tierLabel:'特色劲旅',
  formation:4,defaultOrder:'possession',defaultLane:'balanced',
  strengthText:'全联盟最年轻阵容，跑动速度与体能储备充沛',
  weaknessText:'整体精神偏嫩（5–7），逆风阶段较易急躁',
  tierDelta:-0.15,benchDelta:-0.05,
  attrBias:[1,1,1,0,0,1,0,0,-1,-1,-1,0],
  ageShift:-4,mentalRange:[5,7],
  roleOverrides:{
   9:{primaryPos:'左前卫',secondaryPos:'左边锋'},
   11:{primaryPos:'右前卫',secondaryPos:'右边锋'},
   14:{primaryPos:'左前卫',secondaryPos:'右前卫'},
  },
  prefOverrides:{all:{xRun:1,xObey:1}},
  starSlot:10,starBoost:{0:1,5:1,6:1},
 },
 {
  club:5,name:'松林',tierKey:'contender',tierLabel:'特色劲旅',
  formation:6,defaultOrder:'attack',defaultLane:'balanced',
  strengthText:'高级名帅临场变招极快，前场逼抢与无球跑动激进',
  weaknessText:'纸面天赋居中且基础体能偏薄，末段掉速明显',
  tierDelta:-0.51,benchDelta:-0.18,
  attrBias:[1,0,-2,0,0,0,0,1,0,0,0,0],
  ageShift:0,mentalRange:[5,8],
  roleOverrides:{
   6:{primaryPos:'后腰',secondaryPos:'中场'},
   7:{primaryPos:'后腰',secondaryPos:'中场'},
   9:{primaryPos:'左前卫',secondaryPos:'左边锋'},
   11:{primaryPos:'右前卫',secondaryPos:'右边锋'},
   12:{primaryPos:'前锋',secondaryPos:'中锋'},
  },
  prefOverrides:{all:{xDefense:2,xRun:1}},
  starSlot:8,starBoost:{0:1,7:1,3:1},
 },
 {
  club:6,name:'河西联',tierKey:'stubborn',tierLabel:'硬骨头',
  formation:8,defaultOrder:'attack',defaultLane:'balanced',
  strengthText:'前场攻击组射门与盘带亮眼，敢于大开大合对攻',
  weaknessText:'三中卫抢断与身体偏弱，后场抗压差',
  tierDelta:-0.58,benchDelta:-0.18,
  attrBias:[0,1,0,0,0,1,1,-1,-1,-1,0,0],
  ageShift:-1,mentalRange:[3,7],
  roleOverrides:{
   2:{primaryPos:'中卫',secondaryPos:'左后卫'},
   5:{primaryPos:'中卫',secondaryPos:'右后卫'},
   8:{primaryPos:'右攻击中场',secondaryPos:'中场'},
   9:{primaryPos:'左攻击中场',secondaryPos:'左前卫'},
   11:{primaryPos:'右前卫',secondaryPos:'右边锋'},
   12:{primaryPos:'左攻击中场',secondaryPos:'前锋'},
   14:{primaryPos:'左前卫',secondaryPos:'右前卫'},
   15:{primaryPos:'中卫',secondaryPos:'右后卫'},
  },
  prefOverrides:{att:{xFinish:1,xRisk:1},def:{xDefense:1}},
  starSlot:10,starBoost:{5:1,6:2},
 },
 {
  club:7,name:'南岭',tierKey:'stubborn',tierLabel:'硬骨头',
  formation:5,defaultOrder:'defend',defaultLane:'balanced',
  strengthText:'五后卫低位防线身体与头球强悍，中锋制空突出',
  weaknessText:'整体跑动与带球转身偏慢，反击推进点单一',
  tierDelta:-0.58,benchDelta:-0.18,
  attrBias:[-1,-1,0,-1,-1,-1,0,1,1,1,2,0],
  ageShift:1,mentalRange:[6,9],
  roleOverrides:{
   9:{primaryPos:'左前卫',secondaryPos:'左边锋'},
   11:{primaryPos:'右前卫',secondaryPos:'右边锋'},
   14:{primaryPos:'左前卫',secondaryPos:'右前卫'},
   15:{primaryPos:'中卫',secondaryPos:'左后卫'},
  },
  prefOverrides:{all:{xDefense:-2,xRisk:-1}},
  starSlot:3,starBoost:{7:1,8:1,10:1},
 },
 {
  club:8,name:'东湖城',tierKey:'contender',tierLabel:'特色劲旅',
  formation:0,defaultOrder:'possession',defaultLane:'center',
  strengthText:'中场传接球与脚下控制细腻，阵地组织流畅',
  weaknessText:'整体身体对抗偏软，头球争顶吃亏',
  tierDelta:-0.22,benchDelta:-0.05,
  attrBias:[0,0,0,1,1,1,0,0,-1,1,-1,0],
  ageShift:1,mentalRange:[6,9],
  roleOverrides:{},
  prefOverrides:{all:{xBall:-1,xWidth:-1}},
  starSlot:7,starBoost:{3:1,4:1,5:1},
 },
 {
  club:9,name:'西湾',tierKey:'underdog',tierLabel:'草根逆袭',
  formation:1,defaultOrder:'counter',defaultLane:'balanced',
  strengthText:'保级老帅精于防反周旋，队内拥有一名速度突出锋线核心',
  weaknessText:'整体板凳最薄、经费最紧，多位置能力偏低',
  tierDelta:-0.78,benchDelta:-0.28,
  attrBias:[-1,-1,0,-1,-1,-1,-1,0,0,0,0,-1],
  ageShift:1,mentalRange:[4,7],
  roleOverrides:{
   9:{primaryPos:'左前卫',secondaryPos:'左边锋'},
   11:{primaryPos:'右前卫',secondaryPos:'右边锋'},
   12:{primaryPos:'前锋',secondaryPos:'中锋'},
  },
  prefOverrides:{all:{xRisk:-1}},
  starSlot:10,starBoost:{0:2,1:2,6:2},
 },
 // ================= Tier 1 · 甲级联赛 (10..19, avg 60–68) =================
 {
  club:10,name:'金陵凤凰',div:1,tierKey:'contender',tierLabel:'冲超热门',
  formation:3,defaultOrder:'possession',defaultLane:'balanced',
  strengthText:'中场传控功底扎实，具备直接冲超的进攻组织能力',
  weaknessText:'面对超联级高强度逼抢时后防转身偏慢',
  tierDelta:-1.10,benchDelta:-0.20,
  attrBias:[0,0,0,1,1,0,0,0,0,1,0,0],
  ageShift:0,mentalRange:[5,8],
  roleOverrides:{7:{primaryPos:'前腰',secondaryPos:'中场'},9:{primaryPos:'左攻击中场',secondaryPos:'左边锋'},11:{primaryPos:'右攻击中场',secondaryPos:'右边锋'}},
  prefOverrides:{all:{xBall:-1}},
  starSlot:7,starBoost:{3:1,4:1,6:1},
 },
 {
  club:11,name:'津门海狮',div:1,tierKey:'contender',tierLabel:'冲超劲旅',
  formation:1,defaultOrder:'wing',defaultLane:'balanced',
  strengthText:'两翼传中与双中锋抢点威胁足，硬仗韧性强',
  weaknessText:'中路肋部短传渗透偏简单，易被收缩防线拖慢',
  tierDelta:-1.15,benchDelta:-0.20,
  attrBias:[1,0,0,0,0,0,1,0,1,0,1,0],
  ageShift:1,mentalRange:[5,8],
  roleOverrides:{9:{primaryPos:'左前卫',secondaryPos:'左边锋'},11:{primaryPos:'右前卫',secondaryPos:'右边锋'},12:{primaryPos:'前锋',secondaryPos:'中锋'}},
  prefOverrides:{att:{xWidth:1}},
  starSlot:10,starBoost:{6:1,10:2},
 },
 {
  club:12,name:'蓉城青竹',div:1,tierKey:'stubborn',tierLabel:'甲级中坚',
  formation:0,defaultOrder:'possession',defaultLane:'center',
  strengthText:'脚下技术细腻、配合默契，主场攻势流畅',
  weaknessText:'身体对抗与防高空球吃亏，客场抗压一般',
  tierDelta:-1.25,benchDelta:-0.22,
  attrBias:[0,1,0,1,1,1,0,-1,-1,0,-1,0],
  ageShift:-1,mentalRange:[4,7],
  roleOverrides:{},
  prefOverrides:{all:{xBall:-1,xWidth:-1}},
  starSlot:8,starBoost:{3:1,4:1,5:1},
 },
 {
  club:13,name:'鹭岛海风',div:1,tierKey:'stubborn',tierLabel:'甲级中坚',
  formation:4,defaultOrder:'counter',defaultLane:'balanced',
  strengthText:'边路反击速度快、全队体能充沛，善于拉扯防线',
  weaknessText:'阵地战终结效率不够稳定，逆风易急躁',
  tierDelta:-1.30,benchDelta:-0.22,
  attrBias:[1,1,1,0,0,1,0,0,-1,-1,0,0],
  ageShift:-2,mentalRange:[4,7],
  roleOverrides:{9:{primaryPos:'左前卫',secondaryPos:'左边锋'},11:{primaryPos:'右前卫',secondaryPos:'右边锋'}},
  prefOverrides:{all:{xRun:1}},
  starSlot:9,starBoost:{0:1,1:1,5:1},
 },
 {
  club:14,name:'钱塘江潮',div:1,tierKey:'stubborn',tierLabel:'甲级中坚',
  formation:7,defaultOrder:'attack',defaultLane:'balanced',
  strengthText:'三前锋火力开放，敢与强队打对攻，观赏性强',
  weaknessText:'三中卫身后空当较大，防反对手易打穿肋部',
  tierDelta:-1.32,benchDelta:-0.24,
  attrBias:[1,0,0,0,0,1,1,0,0,0,0,-1],
  ageShift:-1,mentalRange:[4,8],
  roleOverrides:{2:{primaryPos:'中卫',secondaryPos:'左后卫'},5:{primaryPos:'中卫',secondaryPos:'右后卫'},15:{primaryPos:'中卫',secondaryPos:'右前卫'}},
  prefOverrides:{att:{xRisk:1,xFinish:1}},
  starSlot:10,starBoost:{5:1,6:1},
 },
 {
  club:15,name:'齐鲁泰岳',div:1,tierKey:'stubborn',tierLabel:'甲级铁军',
  formation:9,defaultOrder:'defend',defaultLane:'center',
  strengthText:'高大防线与门将发挥稳健，定位球和高空争顶强悍',
  weaknessText:'推进节奏偏慢，落后时追分手段有限',
  tierDelta:-1.35,benchDelta:-0.24,
  attrBias:[-1,-1,0,-1,0,-1,0,1,2,1,2,1],
  ageShift:2,mentalRange:[5,8],
  roleOverrides:{12:{primaryPos:'前锋',secondaryPos:'中锋'},15:{primaryPos:'中卫',secondaryPos:'左后卫'}},
  prefOverrides:{all:{xDefense:-1,xTough:1}},
  starSlot:1,starBoost:{11:2},
 },
 {
  club:16,name:'关中秦川',div:1,tierKey:'stubborn',tierLabel:'甲级硬骨',
  formation:6,defaultOrder:'attack',defaultLane:'balanced',
  strengthText:'中场绞杀凶悍、抢断积极，擅长在乱战中偷分',
  weaknessText:'全队吃牌率偏高，体能消耗快',
  tierDelta:-1.42,benchDelta:-0.25,
  attrBias:[1,0,-1,0,0,0,0,2,1,0,0,0],
  ageShift:0,mentalRange:[4,8],
  roleOverrides:{6:{primaryPos:'后腰',secondaryPos:'中场'},7:{primaryPos:'后腰',secondaryPos:'中场'},12:{primaryPos:'前锋',secondaryPos:'中锋'}},
  prefOverrides:{all:{xDefense:1,xTough:1}},
  starSlot:6,starBoost:{7:2,8:1},
 },
 {
  club:17,name:'楚江飞翼',div:1,tierKey:'underdog',tierLabel:'甲级黑马',
  formation:2,defaultOrder:'wing',defaultLane:'balanced',
  strengthText:'边翼卫上下往返能力出色，边路人数优势明显',
  weaknessText:'中卫线板凳深度偏薄，伤停影响较大',
  tierDelta:-1.48,benchDelta:-0.26,
  attrBias:[1,1,1,0,0,0,0,-1,-1,0,0,0],
  ageShift:-1,mentalRange:[4,7],
  roleOverrides:{2:{primaryPos:'中卫',secondaryPos:'左后卫'},5:{primaryPos:'中卫',secondaryPos:'右后卫'}},
  prefOverrides:{all:{xWidth:1,xRun:1}},
  starSlot:11,starBoost:{0:1,1:1,3:1},
 },
 {
  club:18,name:'盛京铁骑',div:1,tierKey:'underdog',tierLabel:'甲级保级',
  formation:5,defaultOrder:'defend',defaultLane:'balanced',
  strengthText:'五后卫低位防守纪律严谨，反击坚决不拖泥带水',
  weaknessText:'中前场控球能力薄弱，射门机会偏少',
  tierDelta:-1.55,benchDelta:-0.28,
  attrBias:[-1,-1,0,-1,-1,-1,0,1,1,1,1,0],
  ageShift:1,mentalRange:[5,8],
  roleOverrides:{9:{primaryPos:'左前卫',secondaryPos:'左边锋'},11:{primaryPos:'右前卫',secondaryPos:'右边锋'},15:{primaryPos:'中卫',secondaryPos:'左后卫'}},
  prefOverrides:{all:{xDefense:-2,xRisk:-1}},
  starSlot:3,starBoost:{7:1,8:1,10:1},
 },
 {
  club:19,name:'岭南木棉',div:1,tierKey:'underdog',tierLabel:'甲级保级',
  formation:8,defaultOrder:'counter',defaultLane:'balanced',
  strengthText:'前场小快灵组合盘带灵动，反击偷袭效率不俗',
  weaknessText:'身材偏瘦对抗吃亏，定位球防守是最大软肋',
  tierDelta:-1.60,benchDelta:-0.28,
  attrBias:[1,1,0,0,1,1,0,-1,-2,0,-1,0],
  ageShift:-2,mentalRange:[4,7],
  roleOverrides:{2:{primaryPos:'中卫',secondaryPos:'左后卫'},5:{primaryPos:'中卫',secondaryPos:'右后卫'},8:{primaryPos:'右攻击中场',secondaryPos:'中场'},9:{primaryPos:'左攻击中场',secondaryPos:'左前卫'}},
  prefOverrides:{att:{xBall:1,xRisk:1}},
  starSlot:10,starBoost:{1:1,5:2,6:1},
 },
 // ================= Tier 2 · 乙级联赛 (20..29, avg 52–60) =================
 {
  club:20,name:'渔村海鸥',div:2,tierKey:'stubborn',tierLabel:'冲甲热门',
  formation:1,defaultOrder:'counter',defaultLane:'balanced',
  strengthText:'渔港劲旅反击犀利，双前锋配合默契，冲甲底气最足',
  weaknessText:'板凳厚度与中场控制力在更高级别仍显不足',
  tierDelta:-1.92,benchDelta:-0.25,
  attrBias:[1,1,0,0,0,0,1,0,0,1,0,0],
  ageShift:0,mentalRange:[4,7],
  roleOverrides:{9:{primaryPos:'左前卫',secondaryPos:'左边锋'},11:{primaryPos:'右前卫',secondaryPos:'右边锋'},12:{primaryPos:'前锋',secondaryPos:'中锋'}},
  prefOverrides:{att:{xRun:1}},
  starSlot:10,starBoost:{0:1,6:2},
 },
 {
  club:21,name:'铁厂联',div:2,tierKey:'stubborn',tierLabel:'冲甲硬汉',
  formation:9,defaultOrder:'defend',defaultLane:'center',
  strengthText:'老牌厂矿硬汉班底，对抗与头球在乙级占据明显优势',
  weaknessText:'脚下技术粗糙，转身速度偏慢',
  tierDelta:-1.98,benchDelta:-0.25,
  attrBias:[-1,-1,1,-1,-1,-1,0,1,2,1,2,0],
  ageShift:2,mentalRange:[5,8],
  roleOverrides:{12:{primaryPos:'前锋',secondaryPos:'中锋'},15:{primaryPos:'中卫',secondaryPos:'左后卫'}},
  prefOverrides:{all:{xTough:1,xDefense:-1}},
  starSlot:3,starBoost:{7:1,8:2,10:1},
 },
 {
  club:22,name:'运河舟子',div:2,tierKey:'underdog',tierLabel:'乙级技术流',
  formation:0,defaultOrder:'possession',defaultLane:'balanced',
  strengthText:'校园与青训底子好，乙级里少见的地面短传流',
  weaknessText:'身体单薄，遇硬朗逼抢容易丢球权',
  tierDelta:-2.08,benchDelta:-0.26,
  attrBias:[0,0,0,1,1,1,0,-1,-1,0,-1,0],
  ageShift:-2,mentalRange:[4,7],
  roleOverrides:{},
  prefOverrides:{all:{xBall:-1}},
  starSlot:7,starBoost:{3:2,4:1},
 },
 {
  club:23,name:'矿山红星',div:2,tierKey:'underdog',tierLabel:'乙级跑男',
  formation:2,defaultOrder:'attack',defaultLane:'balanced',
  strengthText:'体能怪兽云集，后半段靠跑动与拼抢经常拖垮对手',
  weaknessText:'射门准星起伏大，防线站位纪律一般',
  tierDelta:-2.12,benchDelta:-0.26,
  attrBias:[1,0,2,-1,-1,0,0,1,1,0,0,0],
  ageShift:0,mentalRange:[4,7],
  roleOverrides:{2:{primaryPos:'中卫',secondaryPos:'左后卫'},5:{primaryPos:'中卫',secondaryPos:'右后卫'}},
  prefOverrides:{all:{xRun:1,xDefense:1}},
  starSlot:8,starBoost:{0:1,2:2,7:1},
 },
 {
  club:24,name:'古城先锋',div:2,tierKey:'underdog',tierLabel:'乙级边锋',
  formation:3,defaultOrder:'wing',defaultLane:'balanced',
  strengthText:'边路突击有特点，反击起速快',
  weaknessText:'中路屏障偏弱，连续失球后容易崩盘',
  tierDelta:-2.18,benchDelta:-0.28,
  attrBias:[1,1,0,0,0,1,0,-1,0,-1,0,0],
  ageShift:-1,mentalRange:[3,6],
  roleOverrides:{7:{primaryPos:'前腰',secondaryPos:'中场'},9:{primaryPos:'左攻击中场',secondaryPos:'左边锋'},11:{primaryPos:'右攻击中场',secondaryPos:'右边锋'}},
  prefOverrides:{att:{xWidth:1}},
  starSlot:9,starBoost:{0:1,1:1,5:1},
 },
 {
  club:25,name:'溪谷青年',div:2,tierKey:'underdog',tierLabel:'青春风暴',
  formation:4,defaultOrder:'attack',defaultLane:'balanced',
  strengthText:'全联盟最年轻草根梯队，成长空间大、跑动积极',
  weaknessText:'经验最嫩、抗压能力差，逆风容易自乱阵脚',
  tierDelta:-2.22,benchDelta:-0.28,
  attrBias:[1,1,1,0,0,1,0,-1,-1,-2,-1,0],
  ageShift:-4,mentalRange:[3,6],
  roleOverrides:{9:{primaryPos:'左前卫',secondaryPos:'左边锋'},11:{primaryPos:'右前卫',secondaryPos:'右边锋'}},
  prefOverrides:{all:{xRun:1,xObey:1}},
  starSlot:10,starBoost:{0:2,5:1,6:1},
 },
 {
  club:26,name:'盐城白鹭',div:2,tierKey:'underdog',tierLabel:'乙级铁桶',
  formation:5,defaultOrder:'defend',defaultLane:'balanced',
  strengthText:'门将反应极快，五后卫龟缩防守极难打穿',
  weaknessText:'进攻火力全联盟垫底，平局偏多',
  tierDelta:-2.28,benchDelta:-0.28,
  attrBias:[-1,-1,0,-1,-1,-1,-1,1,1,1,0,2],
  ageShift:1,mentalRange:[4,7],
  roleOverrides:{9:{primaryPos:'左前卫',secondaryPos:'左边锋'},11:{primaryPos:'右前卫',secondaryPos:'右边锋'},15:{primaryPos:'中卫',secondaryPos:'左后卫'}},
  prefOverrides:{all:{xDefense:-2,xRisk:-1}},
  starSlot:1,starBoost:{11:2},
 },
 {
  club:27,name:'山脚联合',div:2,tierKey:'underdog',tierLabel:'草根疯抢',
  formation:7,defaultOrder:'attack',defaultLane:'balanced',
  strengthText:'主场疯狂上抢极具冲击力，杯赛偶有爆冷神迹',
  weaknessText:'防线身后漏洞百出，失球数偏高',
  tierDelta:-2.34,benchDelta:-0.30,
  attrBias:[1,0,0,-1,-1,0,1,1,0,-1,0,-1],
  ageShift:-1,mentalRange:[3,7],
  roleOverrides:{2:{primaryPos:'中卫',secondaryPos:'左后卫'},5:{primaryPos:'中卫',secondaryPos:'右后卫'},15:{primaryPos:'中卫',secondaryPos:'右前卫'}},
  prefOverrides:{all:{xDefense:2,xRisk:1}},
  starSlot:10,starBoost:{6:2},
 },
 {
  club:28,name:'港口灯塔',div:2,tierKey:'underdog',tierLabel:'草根老牌',
  formation:6,defaultOrder:'counter',defaultLane:'balanced',
  strengthText:'老将压阵心态沉稳，定位球和反击有章法',
  weaknessText:'主力偏老体能掉得快，替补席薄弱',
  tierDelta:-2.40,benchDelta:-0.30,
  attrBias:[-1,-1,-1,0,0,0,0,0,0,2,1,0],
  ageShift:3,mentalRange:[5,8],
  roleOverrides:{6:{primaryPos:'后腰',secondaryPos:'中场'},7:{primaryPos:'后腰',secondaryPos:'中场'},12:{primaryPos:'前锋',secondaryPos:'中锋'}},
  prefOverrides:{all:{xRisk:-1}},
  starSlot:7,starBoost:{3:1,9:2},
 },
 {
  club:29,name:'麦田勇士',div:2,tierKey:'underdog',tierLabel:'白手起家',
  formation:8,defaultOrder:'counter',defaultLane:'balanced',
  strengthText:'全联盟起步最草根的纯素班底，但锋线尖刀速度快',
  weaknessText:'综合能力与经费全联盟最低，最适合地狱级白手起家挑战',
  tierDelta:-2.50,benchDelta:-0.32,
  attrBias:[-1,-1,0,-1,-1,-1,-1,-1,0,0,0,-1],
  ageShift:0,mentalRange:[3,6],
  roleOverrides:{2:{primaryPos:'中卫',secondaryPos:'左后卫'},5:{primaryPos:'中卫',secondaryPos:'右后卫'},8:{primaryPos:'右攻击中场',secondaryPos:'中场'},9:{primaryPos:'左攻击中场',secondaryPos:'左前卫'}},
  prefOverrides:{all:{xRisk:-1}},
  starSlot:10,starBoost:{0:2,1:1,6:2},
 },
]);

export function personaForClub(club){
 return CLUB_PERSONAS[club]||CLUB_PERSONAS[0];
}

export function personaPlayerData(personaClub,strengthClub,num,mode='tiered',rng=null,reserve=false){
 const tmpl=reserve?[2,4][num-17]:num;
 const src=clubPlayer(personaClub,tmpl);
 const divShift=personaClub>=20?-2:personaClub>=10?-1:0;
 if(mode==='classic'){
  const attributes=src.attributes.map((x,i)=>i===9?Math.max(3,x+Math.round(divShift*0.5)):Math.max(1,Math.min(10,x+divShift-(reserve?1:0))));
  return {
   src,tmpl,attributes,
   primaryPos:src.primaryPos,secondaryPos:src.secondaryPos,
   age:reserve?18+(num+personaClub)%4:src.age,
   preferences:{...src.preferences},
   wageK:reserve?Math.max(20,Math.round(src.wageK*0.4)):src.wageK,
  };
 }
 const rolePersona=CLUB_PERSONAS[personaClub]||CLUB_PERSONAS[0];
 const powerPersona=CLUB_PERSONAS[strengthClub]||rolePersona;
 const clamp10=v=>Math.max(1,Math.min(10,Math.round(v)));
 const isGk=num===1||num===16;
 const roleOvr=!reserve?rolePersona.roleOverrides[num]:null;
 const primaryPos=roleOvr?.primaryPos||src.primaryPos;
 const secondaryPos=roleOvr?.secondaryPos||src.secondaryPos;
 const isDef=!isGk&&/卫/.test(primaryPos);
 const isAtt=!isGk&&/锋|攻击中场/.test(primaryPos);
 const bias=powerPersona.attrBias||[];
 const starHit=!reserve&&num===rolePersona.starSlot;
 const benchHit=!reserve&&num>=12&&num<=15;
 const noise=(i)=>{
  if(!rng)return 0;
  return (personaClub*7+num*3+i*5)%3===0?(rng()<.5?0:(rng()<.5?1:-1)):0;
 };
 const attributes=src.attributes.map((base,i)=>{
  let v=base;
  if(i===9){
   const [lo,hi]=powerPersona.mentalRange||[4,8];
   v=Math.max(lo,Math.min(hi,base+(starHit&&powerPersona.starBoost?.[9]?powerPersona.starBoost[9]:0)));
   if(reserve)v=Math.max(3,v-1);
   return clamp10(v);
  }
  if(isGk&&i!==11){
   v=base+Math.round(powerPersona.tierDelta*0.4)+(reserve?-1:0);
   return clamp10(v);
  }
  if(!isGk&&i===11)return 1;
  const delta=powerPersona.tierDelta+(reserve?-0.9:benchHit?(powerPersona.benchDelta||0):0);
  v=base+delta+(bias[i]||0)*0.5+noise(i)*0.3;
  // Soften directional bias on opposite lines so defenders remain defendable and strikers remain dangerous
  if(isDef&&[6].includes(i))v=base+delta*0.5;
  if(isAtt&&[7].includes(i))v=base+delta*0.5;
  if(starHit&&rolePersona.starBoost?.[i])v+=rolePersona.starBoost[i]*0.8;
  return clamp10(v);
 });
 // Apply star boost on attack/defense regardless of persona swap
 if(starHit&&powerPersona.tierKey==='underdog'&&!isGk){
  attributes[0]=clamp10(Math.max(attributes[0],8));
  attributes[6]=clamp10(Math.max(attributes[6],8));
 }
 const preferences={...src.preferences};
 const po=rolePersona.prefOverrides||{};
 for(const group of [po.all,isDef?po.def:null,isAtt?po.att:null]){
  if(!group)continue;
  for(const [k,dv] of Object.entries(group)){
   preferences[k]=Math.max(-2,Math.min(2,(preferences[k]??0)+dv));
  }
 }
 const rawAge=reserve?18+(num+personaClub)%4:src.age+(rolePersona.ageShift||0);
 const years=Math.max(18,Math.min(34,rawAge));
 const ratingKeys=isGk?[11,11,11,11,11,4,3,8]:/卫/.test(primaryPos)?[7,8,0,7,10,3,2,4]:/锋/.test(primaryPos)?[6,1,5,4,0,6,10,2]:[3,4,0,5,7,3,2,1];
 const ovr=Math.round(ratingKeys.reduce((sum,k)=>sum+attributes[k],0)*10/8);
 const fairBase=49+(ovr-53)*2.1-Math.max(0,years-29)*2;
 const wageK=reserve?Math.max(25,Math.round(fairBase*0.42)):Math.max(28,Math.min(155,Math.round(fairBase+(starHit?10:0)+(powerPersona.tierKey==='giant'?5:0))));
 return {src,tmpl,attributes,primaryPos,secondaryPos,age:years,preferences,wageK};
}

export function selectXIForFormation(world,club,formationIndex,{banned=null,energyOf=null,respectFatigue=false}={}){
 const t=world.clubs[club],people=world.people;
 const preset=PLAYER_DATA.formations[formationIndex]||PLAYER_DATA.formations[0];
 const pool=t.shirts.filter(uid=>!banned||!banned(uid));
 const scorePlayer=(uid,role)=>{
  const p=people[uid];
  if(!p)return -999;
  const f=fit(p,role);
  const a=p.attributes;
  const gk=isKeeper(p);
  const ovr=gk?a[11]*10:(a.slice(0,9).reduce((s,x)=>s+x,0)+a[10]);
  const en=energyOf?energyOf(uid):100;
  const fatiguePen=respectFatigue&&en<80?(80-en)*0.9:0;
  return f*18+ovr*0.85+en*0.18-fatiguePen;
 };
 const picked=[];
 const used=new Set();
 for(let slot=0;slot<11;slot++){
  const wantGk=slot===0;
  const role=preset.roles[slot];
  const candidates=pool.filter(uid=>!used.has(uid)&&isKeeper(people[uid])===wantGk);
  candidates.sort((a,b)=>scorePlayer(b,role)-scorePlayer(a,role));
  const best=candidates[0]||pool.find(uid=>!used.has(uid));
  if(best){picked.push(best);used.add(best)}
 }
 return picked;
}

export function clubDisplayMeta(world,club){
 const t=world.clubs[club];
 const meta=t?.persona||CLUB_PERSONAS[club]||CLUB_PERSONAS[0];
 const formationName=PLAYER_DATA.formations[meta.formation]?.name||'4-3-3';
 return {...meta,formationName};
}

export function squadTop11Avg(sOrWorld,club){
 const w=sOrWorld.world||sOrWorld;
 const t=w.clubs[club];
 const people=w.people;
 const keyFn=p=>{
  const ks=isKeeper(p)?[11,11,11,11,11,4,3,8]:/卫/.test(p.primaryPos)?[7,8,0,7,10,3,2,4]:/锋/.test(p.primaryPos)?[6,1,5,4,0,6,10,2]:[3,4,0,5,7,3,2,1];
  return Math.round(ks.reduce((sum,i)=>sum+p.attributes[i],0)*10/8);
 };
 const gks=t.shirts.filter(id=>isKeeper(people[id])).map(id=>keyFn(people[id])).sort((a,b)=>b-a);
 const out=t.shirts.filter(id=>!isKeeper(people[id])).map(id=>keyFn(people[id])).sort((a,b)=>b-a);
 const vals=[gks[0]||0,...out.slice(0,10)];
 return Number((vals.reduce((a,b)=>a+b,0)/vals.length).toFixed(1));
}
