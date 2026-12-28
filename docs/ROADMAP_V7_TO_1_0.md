# 足球战术教练 · V7.0 → 1.0 正式版整体架构与分步实施路线图

> 核心策略：**先立底层骨架与江湖关系闭环，再做开局引导、UI 包装与视听打磨**。避免地基不稳时把表层越做越重。

---

## 一、当前基线与永久设计铁律

- **当前线上正式基线**：`V6.9`（`game-v6-9-promises`，`gh-pages` @ `511ff7e`，`work/next` @ `c22f1af`）
- **回滚基线**：`V6.8`（`game-v6-8-events/`）与共享素材目录（`game-v5-28-preferences/`）
- **独立试玩预览**：`https://7ygv6521.github.io/footballgamehuihe/preview/career.html`（只部署 `/preview/`，不动正式版入口）
- **永久开发与设计铁律**（已同步写入技能 `football-tactics-workflow`）：
  1. **先过设计、再写代码**：任何新增系统、数值与交互改动，须先与用户对齐设计拍板，认可后再开工。
  2. **玩家导向、借鉴成熟机制**：先想清楚玩家喜欢什么、核心决策乐趣在哪，借鉴《创造球会》、FM 精简版等成熟设计。
  3. **信息透明、少冗余系统**：不做无意义的迷雾（取消复杂球探，全联盟名单与真实属性默认全公开；取消同门/师徒树、6 轨微操训练下拉与 3 档军令状）。
  4. **所有承诺必有结果**：教练答应的每件事必须真可执行、系统真核验、违约必有后果。
  5. **严格发布流程**：方案认可 → 源码修改 → 多赛季模拟与浏览器验证 → 独立 `/preview/` 预览 → 认可后正式发布（不动 `main`）。

---

## 二、整体演进总览

```mermaid
flowchart LR
  S0["S0 · V7.0\n架构瘦身与赛后诊断"] --> S1["S1 · V7.1\n足坛江湖 · 一期 + 经济方案 A"]
  S1 --> S2["S2 · V7.2\n荣誉墙、纪录与江湖二期"]
  S2 --> S3["S3 · V7.3\n比赛日观赛与双视角"]
  S3 --> S4["S4 · V1.0\n表层打磨与正式发售"]
```

---

## 三、分阶段实施清单

### 阶段 S0（V7.0 · 地基瘦身 + 因果透明）

- **状态**：`[x] 已完成（已合入 work/next）`
- **目标**：拆掉多代遗留事件的并跑包袱，统一成单一主干数据流；把棋盘比赛里的真实数据翻译成玩家能看懂的赛后因果诊断。
- **核心改动**：
  - [x] 停用旧事件并跑：`season.js` 移除 `storyRound()` 调用，旧 `s.arcs` 保持为空（50 季实测 `arcsTotal: 0`）。
  - [x] 打通转会与新议程：`deals.js` 转会离队同步调用 `onPlayerDeparted()` 即时清理/结算活跃议程、`recruitGoal` 与队列事件。
  - [x] 扩展 `reports.js` 赛后轻摘要（`metrics: [onTarget, passOk, tired, cold, hot, subs]`），在办公室、日历与收件箱输出 1–2 句人话战术诊断。

---

### 阶段 S1（V7.1 · «足坛江湖 · 一期» + 经济方案 A）

- **状态**：`[x] 已完成（独立预览待用户验收 · /preview/）`
- **设计定位**：围绕“轻量养星 + 媒体口碑传播 + 跨队关系江湖 + 透明三关引援 + 统一薪资帽预算池”构建真正有江湖气和长线复玩价值的骨架（已明确取消 6 轨训练菜单、3 档军令状、强制下课及同门/师徒关系树）。
- **五大核心模块（用户全部拍板 ✅）**：
  1. **模块一 · 付费 `★ 重点培养`（去科目微操）**：每季最多 2 名一线队球员，消耗当季活钱（暂定 `160 万`，本季锁定，单价后续可调）；不做训练科目下拉菜单，靠实战触发 3 类专属点拨对话（`focus:milestone` / `focus:shine` / `focus:slump`，每人每季最多 2 次）塑造属性、球风倾向与招牌特技；未标记的 `≤21` 岁新人满 14 场仍自然突破。
  2. **模块二 · 媒体口碑扩散 + 周更球圈热议**：建立 4 维主帅口碑（`youth` / `kind` / `trust` / `bold`，区间 `[-10, 10]`）；每轮赛后生成 `《球圈热议 · 本周江湖风声》`（媒体锐评 + 外队社媒 + 旧部/本队动态），呈现在办公室首页右侧栏与「足坛」页；第 9 轮半程与第 18 轮季末确定性结算外队球员真实处境并产生交情升降（`jianghu-mid` / `jianghu-end`）。
  3. **模块三 · 跨队江湖事件（每季最多 3 次，独立 RNG）**：新增 `jianghu:pre_press`（赛前发布会隔空喊话）、`jianghu:tunnel_hero`（赛后通道惜英雄）、`jianghu:reunion`（重逢旧部，基于跨季 `everCoached`）、`jianghu:outreach`（足坛聚会偶遇），排在核心 12 类队内议程之后，互不抢戏。
  4. **模块四 · 透明三关引援（仅保留方式 A）+ 不强制下课**：仅保留单条威望滑杆，实时展示 **① 自家董事会支持度 / ② 卖方放人意愿 / ③ 球员本人意愿** 三道透明度门槛；交情 `+1/+2` 享受薪资折扣（`0.92 / 0.84`）与更高加盟意愿，`−2` 宿怨硬性拒签；「引援」页新增 `★ 与我有交情 / 旧部` 筛选；**永不强制下课**，始终保留留队按钮，强表现赛季额外提供 1–2 家自愿换队邀约。
  5. **模块五 · 经济方案 A（统一薪资帽预算池，不跨季积攒）**：每季经费按 `(13500 + 球市热度 × 240) × 董事会考核系数 / 100 − 18 人全季总薪资` 自动刷新；季初 3 选 1 年度赞助合约（`稳健固收` +360 万 / `球风青春` +160 万且赢球或进 ≥2 球 +22 万、派 ≤23 岁再 +10 万 / `争冠对赌` +60 万且杯赛每胜一轮 +45 万、前三或杯冠热度 +8）。达标提升下季系数，未达标收紧系数但不下课；卖高薪球员或凭交情降薪签人可立即释放当季活钱。
- **触及核心文件**：
  - `src/game/competition/jianghu.js`（新增）、`world.js`、`people.js`、`validate.js`、`calendar.js`、`season.js`、`talent.js`、`director.js`、`deals.js`、`agenda-engine.js`、`life-game.js`、`life-view.js`、`office.js`、`studio.js`、`career.js`、`career.css`
  - `scripts/checks/jianghu-v71.mjs`（新增，替代已移除的 `s1-growth-career.mjs`）
- **实测验收指标（全部通过）**：
  - `jianghu-v71.mjs`：`TEST_1_ECONOMY_A_OK`、`TEST_2_FOCUS_MENTOR_OK`（10 季 40 次点拨对话、20 名球员属性提升、联盟均值漂移 `2.24`）、`TEST_3_JIANGHU_REP_BUZZ_OK`、`TEST_4_TRANSFERS_SWITCH_OK`、`JIANGHU_V71_ALL_PASSED`；
  - `agenda-events.mjs`：3 种子 10 季 `total: 211–212`、`decisions: 111–112`、`distinctAgendas: 12`、`uniqueSpecials: 16`、`msPerAdvance: 0.24–0.34ms`；
  - `lineup-jersey-separation.mjs`：`ALL_SEPARATION_CHECKS_PASSED`；
  - `league-calendar.mjs`：80 季 / 7,920 场 / `overflows: 0` / 第 80 季存档 `3.30MB` / `CARDS_OK`；
  - 桌面 `1280×720` 浏览器全链路实测通过（0 JS 报错、0 非 `.webp` 404、0 横向溢出）。

---

### 阶段 S2（V7.2 · «活人江湖流转生态»）

- **状态**：`[x] 已完成（独立预览待用户验收 · /preview/）`
- **设计定位**：让足坛江湖真正“活起来”——全员退役后无门槛开启第二人生（含 7 类职业及跨界二次转职）、非球员出身专才与教练共同参与江湖名望排序与俱乐部流动、突破威望 `10.0` 封顶并落地 5 项个人大奖 + `4-3-3` 最佳阵容 + 黑金颁奖盛典与破纪录庆祝。
- **核心模块（用户通过选择题全量拍板 ✅）**：
  1. **总威望无限增长 vs 本季可用 `10.0` 上限 + 忠诚勋章**：`s.manager.prestige`（与 `w.people[w.managerId].fame` 同步）无上限累计，连续执教同一俱乐部每满 3 季获 `坚守一城`（`+0.4`）；本季可支配威望点维持 `10.0` 封顶（`Math.min(100, prestige)`），统一按小数 `fmtPrestige` 展示。
  2. **全员无门槛第二人生 + 7 类职业（含队医）+ 跨界逆袭 + 二次转职**：任何退役球员均可转职为 `主帅 / 评论员 / 助教 / 培养师 / 医疗 / 队医 / 球探` 等 7 类职业（玩家只能做主帅）；独立 `careerAptitude (4..10)` 支持草根球员成就 `跨界名家`；60 岁以下待聘池与解说席人物可在休赛期跨界二次转职（`evolveJianghuCareers`，每季最多 3 人，`careerPath` 与 `careerSwitches` 全记录）；功勋老将（出场 ≥24 / 有荣誉 / 评分 ≥79）入驻 `t.legends`，交情 `≥1` 临别举荐对位新秀。
  3. **专才流动与直聘升级**：非球员出身的队医、青训/培养师等科班专才与退役球员同池流转，各带 1 项专属标签（`名宿威望` / `江湖人脉` / `前东家班底` / `科班专精`）；董事会弹窗支持用当季活钱直聘（`56–105 万` 档位，不扣威望点），`进修升级` 保留同一活人身份。
  4. **5 项个人年度大奖 + 最佳阵容（`4-3-3`）**：`联赛金靴` / `助攻王` / `金手套` / `最佳新秀 (≤21)` / `年度MVP` + 11 人最佳阵永久铭刻于 `p.honours` 并归档至 `s.history`，联动球迷热度、青训口碑与主帅威望。
  5. **仪式感弹窗与 3 页签《江湖谱》**：季末弹出黑金 `awards_gala` 颁奖盛典（支持重温按钮），破队史 5 类纪录弹出庆祝弹窗并写入热议；导航 `履历` 升级为 `江湖谱`（`足坛名望总谱` / `解说席与名医名助` / `执教履历与队史功勋`），点击任意人物直开通用 `人物一生档案`。
- **触及核心文件**：
  - `src/game/competition/legends.js`（新增）、`honours.js`、`save.js`、`validate.js`、`people.js`、`director.js`、`talent.js`、`season.js`、`reports.js`、`retention.js`、`jianghu.js`、`deals.js`、`agenda-engine.js`、`office.js`、`studio.js`、`career.js`、`career.css`
  - `scripts/checks/jianghu-v72.mjs`（新增）
- **实测验收指标（全部通过）**：
  - `jianghu-v72.mjs`：`TEST_1`–`TEST_4` 全通过（12 季模拟：`pundits: 10`、`staffPool: 28`、`coachPool: 12`、`multiSwitchPeople: 27`、`peopleTotal: 473`、存档 `1,211,357 B`；`JIANGHU_V72_ALL_PASSED`）；
  - `jianghu-v71.mjs`：`JIANGHU_V71_ALL_PASSED`（`drift: 1.73`）；
  - `agenda-events.mjs`：`AGENDA_EVENTS_ALL_PASSED`（3 种子 `total: 208–212`、`decisions: 108–112`、`distinctAgendas: 12`、`maxAgendaRepeats: 4–5`、`uniqueSpecials: 16`、`msPerAdvance: 0.30–0.44ms`）；
  - `league-calendar.mjs`：80 季 / 7,920 场 / `overflows: 0` / 存档 `2.77MB` / `CARDS_OK`；
  - `lineup-jersey-separation.mjs`：`ALL_SEPARATION_CHECKS_PASSED`；
  - 桌面 `1280×720` 浏览器全链路与 `江湖谱` 弹窗复核通过（修复 `career.js` 弹窗误关闭与非球员教练误显示 `球员 → 主帅` 轨迹，顶部 4 卡单行对齐，0 JS 报错、0 非 `.webp` 404、0 横向溢出）。

---

### 阶段 S3（V7.3 · «执教因果反馈闭环 & 球员客观特点»）

- **状态**：`[x] 已完成（独立预览待用户验收 · /preview/）`
- **目标**：让玩家清晰感知每一次用人、赛前喊话、场外因素与临场调整带来的真实比赛因果，同时保持数据客观、不替教练做排阵判断。
- **核心落地（用户全量拍板 ✅）**：
  1. **客观球员特点标签（绝不写排阵建议）**：统一提炼 `styleTags`（如 `抱紧边线` / `留守保护` / `粘球盘带`）+ `mindsetTags`（`铁律服从` / `我行我素` / `大心脏` / `顺风型`）+ 动态处境（`有约在身` / `反戈旧主` / `重点培养` / `主帅力挺`），同步呈现在 `球队`、`战术`（下拉与替补表 `特点与处境` 列）、球员档案弹窗及比赛界面。
  2. **场外状态自动带入球场**：近 3 场连胜/连败、反戈旧主、兑现首发承诺 / 承诺落空、重点培养高交情及近期发布会力挺自动折算为开场状态与原因。
  3. **比赛页直出喊话 + 统一「中场 / 临场调整」单页战术板 + `0.8×–2.0×` 倍速**：主页面保留轻量化 `赛前 / 上下场喊话`（`激将压上` / `稳住心态` / `紧抓纪律` / `点名激励`）；盘中点 `⏸ 临场调整` 立刻暂停进入统一战术板，活球换人/变阵自动挂起并在下次死球执行；第 40 回合中场休息只开这同一张合并面板（换人 + 下半场阵型/战术 + 中场更衣室训话）；生涯比赛隐藏调试设置与机制说明书。
  4. **场上因果点名播报 + 赛后诚实执教复盘**：关键攻防/进球/抢断/抗命失误触发 `[替补奇兵]` / `[主帅点将]` / `[反戈旧主]` / `[右路强攻]` / `[独狼本色]` 等前缀；终场与回 `办公室` 输出变阵/换人前后对照复盘（无效也如实写），逆转局同步联动《球圈热议》临场妙手头条。
- **触及核心文件**：
  - `src/game/coach/tactical-feedback.js`（新增）、`coach-influence.js`、`match-form.js`、`presentation/continuous-controller.js`、`presentation/playback-tempo.js`、`ui/tempo-panel.js`、`formation/formation-panel.js`、`render/renderer.js`、`browser.js`、`index.html`、`ui/game.css`
  - `src/game/competition/match-browser.js`、`fixture.js`、`season.js`、`reports.js`、`validate.js`、`jianghu.js`、`studio.js`、`office.js`、`career.css`
  - `scripts/checks/coaching-v73.mjs`（新增）
- **实测验收指标（全部通过）**：
  - `coaching-v73.mjs`：`TEST_1`–`TEST_5` 全通过（0 指导词泄露、场外连胜与反戈旧主入场、四时段喊话与冷交情刺头抵触回落、活球挂起死球自动换人变阵、2.0× 加速、因果播报与诚实正负复盘、存档往返与逆转热议头条）；
  - 回归套件：`JIANGHU_V72_ALL_PASSED`、`JIANGHU_V71_ALL_PASSED`、`AGENDA_EVENTS_ALL_PASSED`（3 种子 `total: 208–212`、`msPerAdvance: 0.24–0.29ms`）、`ALL_SEPARATION_CHECKS_PASSED`、`league-calendar.mjs`（80 季 / 7,920 场 / `overflows: 0` / `2.77MB` / `CARDS_OK`）；
  - 桌面 `1280×720` 浏览器全流程实测通过（赛前 `紧抓纪律`、盘中 3 回合暂停挂起 `变阵 4-4-2 · 13号换下8号` 并于死球生效、40 回合统一中场界面不自动跳过并触发 `稳住心态` 抬升 `2号周启↑`、终场 `2–2` 复盘卡与 `办公室` `★ 本场执教手笔` 正常展示，0 JS 运行报错、0 横向溢出）。

---

### 阶段 S4（V7.4 · «10队差异化人设阶梯 & 同屏一页战前备战室»）

- **状态**：`[x] 已完成（独立预览待用户验收 · /preview/）`
- **设计定位**：打破默认 10 队同质化与赛前跨页跳来跳去、11 个盲选下拉框的体验痛点；默认开档切换为 `tiered` 温和三档强弱阶梯（同时保留 `random` 与 `classic`），10 队主帅均拥有专属招牌阵型（含初级主帅开场布阵），赛前「对手情报 + 我方排阵调战术 + 直接开球」合一落在 `办公室` 同屏完成。
- **核心落地（用户全量拍板 ✅）**：
  1. **10 队鲜明风格 + 温和三档阶梯 + 英超式积分分布**：新建 `club-personas.js`，统一 10 队阵型、打法、定向属性与薪资；`people.js` 导出 `clubBasePool` 修复预算倒挂（海港城 `1,216 万` > 东湖城 `920 万` > 南岭 `632 万` > 西湾 `428 万`）；`lobby` 选队卡实时展示档位、战力排名、主帅招牌阵型、头牌、长短板与预估基础活钱。
  2. **10 位 AI 主帅开场真实布阵**：`policy.js` / `staff.js` / `legends.js` 打通 `preferredFormation`，全部 10 队（含初级 `北川 5-3-2`、`河西联 3-4-2-1`、`西湾 4-4-2`）开场 100% 落位招牌阵型；赛前 `赛前布阵` 页左侧同步 `preMatchAiPreview`。
  3. **比赛日「办公室 · 战前备战」同屏工作台（零跳页、告别 11 个下拉框）**：新建 `prematch.js`，左侧明牌呈现对手排名/近3场/主帅与预计阵型/可点击微缩 11 人站位（门将在上、前锋朝下，0 重叠）/3 名头号重点人物/停赛低体能/客观数据摘要（**100% 零建议词**）；右侧采用无重叠弹性排阵行卡 + 替补席卡片池点击互换（保留球衣号、严守门将与停赛/请假规则，卡角 `i` 弹窗查 12 项属性），底部直放 `▶ 执教本场` 与 `交给助教并完成本轮`；`战术` 页复用同一套点选沙盘。
- **V7.4.1 90 场真实引擎英超分布重校准（「能力斜坡化 + 主帅段位错位」· 2 种子 × 9 轮 ×2 折算 18 轮）**：
  - 调整：`海港城` **78.0**（高级·控球） / `山城竞技` **76.7**（改中级·进攻） / `东湖城` **76.3**（中级·控球） / `江南联` **74.8**（中级·反击） / `滨海蓝星` **74.5**（中级·均衡） / `松林` **70.8**（高级·激进） / `北川` **69.5**（初级·保守） / `河西联` **69.2**（初级·进攻） / `南岭` **68.7**（中级·保守） / `西湾` **66.2**（改中级·反击）。
  - 按名次均值（×2 折算，原 `#3→#4` 12 分断层已压平至 **5 分**）：`#1 44.0`（13W 5D 0L）、`#2 34.0`（10W 4D 4L）、`#3 32.0`（10W 2D 6L）、`#4 27.0`（7W 6D 5L）、`#5 26.0`（7W 5D 6L）、`#6 26.0`（8W 2D 8L）、`#7 23.0`（6W 5D 7L）、`#8 14.0`（3W 5D 10L）、`#9 13.0`（2W 7D 9L）、`#10 9.0`（2W 3D 13L）。
  - 按队均值：`江南联 44.0`（#1.0）、`海港城 34.0`（#2.5）、`滨海蓝星 30.0`（#3.5）、`山城竞技 28.0`（#4.5）、`东湖城 27.0`（#4.0）、`松林 21.0`（#6.5）、`河西联 19.0`（#8.0）、`西湾 18.0`（#8.0）、`南岭 17.0`（#8.0）、`北川 10.0`（#9.0）。
- **触及核心文件**：
  - `src/game/competition/club-personas.js`（新增）、`prematch.js`（新增）、`world.js`、`people.js`、`season.js`、`fixture.js`、`legends.js`、`office.js`、`career.js`、`career.css`
  - `src/game/coach/policy.js`、`staff.js`、`src/game/render/renderer.js`
  - `scripts/checks/prematch-v74.mjs`（新增）、`coaching-v73.mjs`、`jianghu-v71.mjs`
- **实测验收指标**：
  - `prematch-v74.mjs`：`PREMATCH_V74_ALL_PASSED`（三档评分与预算单调性、10/10 AI 开场招牌阵型、全 9 队战前情报 0 建议词、0 下拉框、点击互换同步开球）；
  - 回归套件：`JIANGHU_V71_ALL_PASSED`、`JIANGHU_V72_ALL_PASSED`、`COACHING_V73_ALL_PASSED`、`AGENDA_EVENTS_ALL_PASSED`、`league-calendar.mjs`（80 季 / 7,920 场 / 0 溢出 / `2.77MB`）；`lineup-jersey-separation.mjs` 独立复核；
  - 桌面 `1280×720` 浏览器全链路实测（选队名片切换、`南岭 5-4-1` 备战室 0 重叠 0 溢出、`河西联 3-4-2-1` 微缩球场 0 重叠、对手圆点查属性弹窗、首发替补点击互换 `10 陈松涛 ↔ 17 程云翰` 并直接进场 `5-4-1` 开踢）。

---

### 阶段 S5（V7.5 · «成长可见度 & 阵容磨合度 & 引援目标清单»）

- **状态**：`[x] 已完成（独立预览待用户验收 · /preview/）`
- **设计定位**：让每场比赛的培养与排兵变化肉眼可见，让心仪外队目标可跨关窗期持续追踪，同时顺手修平口碑词口径与对手站位图/并发 worker 稳定性。
- **核心落地（用户通过选择题全量拍板 ✅）**：
  1. **确定性实战成长进度条（`0–99%` 满 `100%` 必突破，未满跨季保留）**：新增 `progression.js`，`≤21` 岁新秀或 `★重点培养` 球员单季最多突破 **2 次**，常规球员最多 **1 次**；`球队` 花名册新增 `成长` 列、档案卡与弹窗展示 `.xp-box` 进度条，备战室 `≥80%` 且额度未满亮起 `↑XX%` 金标；校准成长与 31+ 岁自然衰退平衡，10 赛季联盟均分漂移 `2.65`（`68.11 → 70.76`）。
  2. **全队单一「阵容战术磨合度」（真实驱动引擎 `familiarity: -2..+2`）**：每队维护单一 `t.cohesion`（`0–100%`），在 `configureFixture` 中实时注入双方比赛引擎（战术落实度 `0% / 40% / 60% / 80% / 100%`），生涯比赛锁死调试下拉框并更新 `fast.js` 预演算缓存键；同屏战前备战室实时展示当前磨合与变阵（`−8%`）/轮换惩罚预览，左侧同步显示对手预计磨合度。
  3. **轻量「引援目标清单」（上限 12 人）+ 关窗期三道关预估 + 开窗提醒 & 防手滑确认**：`deals.js` `preview()` 新增 `ignoreWindow` 只读预估模式；关窗期也能实时查看三道关通过率与费用；开窗当天 `办公室` 醒目提醒目标就位，点击 `推进日历 →` 关窗前提示未申请目标人数；外队抢签或半程/季末风评变动同步提示目标动态。
  4. **赛后清爽整合 + 满 `100%` 突破高光喜报 + 口碑词统一**：平时在终场复盘卡、`办公室` 上场战术诊断及 `日历` 展开项底部合并展示「本场成长最快 3 人 + 全队磨合度变化」；仅当球员满 `100%` 突破时弹出顶部金色 `.breakthrough-banner` 喜报（支持 `太棒了 ✓` 收起）；`agenda-engine.js` 统一为 `口碑·锐气 +1`、`口碑·稳重 +1`、`口碑·守信 +1`、`口碑·铁腕 +1`。
  5. **顺手修复**：`prematch.js` 对手微缩站位图改用 `formationRows` 等距分排布局（全部 10 种阵型 `0` 重叠）；`fast.js` / `career.js` 限制后台预演算为 1 线程、总并发封顶 2 线程并增加单次 worker 重试，消除高并发中断风险。
- **触及核心文件**：
  - `src/game/competition/progression.js`（新增）、`talent.js`、`people.js`、`season.js`、`director.js`、`fixture.js`、`fast.js`、`match-browser.js`、`deals.js`、`jianghu.js`、`agenda-engine.js`、`validate.js`、`prematch.js`、`studio.js`、`office.js`、`life-view.js`、`career.js`、`career.css`
  - `scripts/checks/growth-v75.mjs`（新增）
- **实测验收指标（全部通过）**：
  - 全部 **8 套** CLI 套件通过：`growth-v75.mjs`（`youthBreaks: 2`、`regularBreaks: 1`、`carryBefore: 67 → carryAfter: 67`、低/中/高磨合映射 `-2/0/+2`、关窗预估与文案校验）、`prematch-v74.mjs`、`coaching-v73.mjs`、`jianghu-v72.mjs`、`jianghu-v71.mjs`（10 季 `drift: 2.65`）、`agenda-events.mjs`、`lineup-jersey-separation.mjs`、`league-calendar.mjs`（80 季 / 7,920 场 / `overflows: 0` / `2.80MB` / `CARDS_OK`）；
  - 桌面 `1280×720` 浏览器全链路实测（开档选秀赞助、`球队` `成长` 列与 `.xp-box`、`引援` 收藏 2 人与关窗三道关预估、`办公室` 开窗提醒与防手滑 `confirm`、备战室磨合 `58% → 50%` 实时变阵预览与 `0` 横向溢出、`西湾 4-4-2` / `滨海蓝星 4-1-4-1` / `山城竞技 3-4-3` 微缩站位 `0` 重叠、`2 周启` `↑98%` 徽标、默认 `同步演算 · 已开` 完整模拟 5 场 `已保存 5 场比赛`、`.breakthrough-banner` 展示与 `太棒了 ✓` 收起、`.growth-digest` 展示，0 非 `.webp` 报错）。

#### 阶段 S5.1（V7.5.1 · «个人成长/衰退周期 & 三大生涯转折事件»）

- **状态**：`[x] 已完成（独立预览待用户验收 · /preview/）`
- **设计定位**：将全队固定年龄成长/衰退节点升级为 **75% 属性（位置 + 爆发/技术/耐久/精神 + 既有 `xObey`）+ 25% 遗传随机性** 的个人生命周期模型，不剧透精确隐藏阈值，并配合 3 类重大生涯转折交互事件。
- **核心落地（用户通过选择题全量拍板 ✅）**：
  1. **个人周期模型（`computeLifecycle`）**：基于位置与属性拉开差距（实测均龄：门将衰退 `35.0` / 退役 `39.44`，技术型中场 `32.72` / `37.86`，速度型边锋 `28.0` / `33.14`），`lcSeed` 提供约 10–15% 晚熟/铁人/早衰随机波动；`retireAge` 与单季双突破上限（`成长期` 或 `★重点培养`）均同步挂钩个人周期。
  2. **技术/精神保护 & 队医/体能教练护航**：衰退仅扣身体/速度类 `[0, 2, 1, 8]`，保护技术与精神；过成长期后的突破优先投向 `TECH_KEYS`（技术/精神）；高等级队医 + 体能教练（`staff[3]` + `staff[4]`）真实降低老将休赛期下滑次数（实测 200 次对照：`186 → 133`）。
  3. **三大转折事件（独立 RNG `RL`，每季上限 2 次，零剧透精确节点年龄）**：`lifecycle:growth`（成长冲刺窗：`加练冲刺` / `稳打基础` / `打磨球商`）、`lifecycle:early_decline`（体能拐点预警：`科学轮休减负` / `转型靠脑踢` / `带负荷硬拼`）、`lifecycle:aged_twilight`（暮年抉择：`咬牙再拼一季` 按年龄递增难度 `34%→18%→7%` / `传帮带提携新秀` / `从容轮换`）；动态 `L.outReason` 区分 `轮休` 与 `请假` 徽标，档案 `.xp-box` 展示 `.lc-tag`。
  4. **10 季数值再平衡**：收紧 `calcMatchXpGain` 并限制老将过 `declineStart` 后不再吃被动教练/零封经验，10 季联赛平均评分漂移稳控在 **`2.67`**（`68.11 → 70.78`）。
- **触及核心文件**：
  - `src/game/competition/progression.js`、`talent.js`、`director.js`、`agenda-engine.js`、`life-game.js`、`life-view.js`、`office.js`、`prematch.js`、`studio.js`、`validate.js`、`career.css`
  - `scripts/checks/lifecycle-v751.mjs`（新增）、`growth-v75.mjs`
- **实测验收指标（全部通过）**：
  - 全部 **9 套** CLI 套件通过：`lifecycle-v751.mjs`（原型分离、浮标双破、后成长期零纯身体突破、队医体能减缓、三大事件及存档往返）、`growth-v75.mjs`、`prematch-v74.mjs`、`coaching-v73.mjs`、`jianghu-v72.mjs`、`jianghu-v71.mjs`（10 季 `drift: 2.67`）、`agenda-events.mjs`（3 种子 `total: 219–220`、`decisions: 119–120`、`uniqueSpecials: 13–15`、`msPerAdvance: 0.36–0.48ms`）、`lineup-jersey-separation.mjs`、`league-calendar.mjs`（80 季 / 7,920 场 / `overflows: 0` / `2.88MB` / `CARDS_OK`）；
  - 桌面 `1280×720` 浏览器端到端验收：`lifecycle:early_decline` 金环弹窗与 3 选项（无 `29`/隐藏字段泄露）、选项 1 `.saka-deltas`、`办公室` `科学减负轮休，缺席本场` 横幅、备战室与 `球队` 花名册 `轮休` 徽标、`.xp-box` `.lc-tag`（`减负保护中` / `成长期冲刺`）与动态上限文案，0 非 `.webp` 报错、0 横向溢出。

---

### 阶段 S6（V7.6 · «生涯门面 6 主栏收拢 & 旧档平滑迁移 & 移动端打磨»）

- **状态**：`[x] 已完成（独立预览待用户验收 · /preview/）`
- **核心落地（用户拍板 D10 ✅）**：
  1. **13 栏收拢为 6 个主导航 + 分组子页签（向后兼容全部 13 个路由键）**：`办公室`、`阵容与战术`（一线队与青训 / 战术与阵型）、`转会与俱乐部`（引援市场 / 董事会与职员 / 选秀与青训池）、`赛程与榜单`（赛季日历 / 积分与杯赛）、`足坛江湖`（江湖谱 / 足坛动态）、`收件箱`（收件箱 / 执教手记）；开窗期高亮 `开窗` 标记，选秀中自动锁定为 `新秀大会`。
  2. **左下角紧凑存档入口（全端常驻）**：新增 `.aside-save`（图标 + `存档 0X` + `自动保存 · 切换/导出`）与 `.aside-exh`（`友谊赛 ↗`），桌面无需侧栏滚动，平板/手机保持可见可点。
  3. **跨版本旧档平滑迁移 & 友好提示**：`season.js` 新增幂等 `migrateCareerSave(s)`（自动补全江湖、球市热度、磨合度、成长进度、周期种子等缺失字段并挂载非序列化 `MIGRATED_SAVE` 提示）；`save.js` 拦截球衣号码分离前的早期 V6.7 存档并给出中文指引。
  4. **手机竖屏（`390×844`）自适应修复与打磨**：移除历史残留的 `max-width:520px` 5 列导航覆盖，改为等宽 **3×2 主导航网格**（`115.3px × 36px`）；修复 `max-width:850px` 下 `.teamcols>div{grid-row:1}` 导致的 `一线队注册名单` 与 `球员档案` 重叠挤压缺陷，改为仅档案卡置顶（间距 `16px`，全宽 `351px`）。
- **触及核心文件**：
  - `src/game/competition/office.js`、`season.js`、`save.js`、`career.js`、`career.css`
  - `scripts/checks/shell-v76.mjs`（新增）
- **实测验收指标（全部通过）**：
  - 全部 **10 套** CLI 套件通过：`shell-v76.mjs`（6 主导航、13 路由高亮、选秀锁定、V6.9 剥离档迁移与幂等、早期 V6.7 中文拦截）、`lifecycle-v751.mjs`、`growth-v75.mjs`、`prematch-v74.mjs`、`coaching-v73.mjs`、`jianghu-v72.mjs`、`jianghu-v71.mjs`（10 季 `drift: 2.67`）、`agenda-events.mjs`（3 种子 `total: 219–220`、`msPerAdvance: 0.28–0.41ms`）、`lineup-jersey-separation.mjs`、`league-calendar.mjs`（80 季 / 7,920 场 / `overflows: 0` / `2.88MB` / `CARDS_OK`）；
  - 双端浏览器验收通过：桌面 `1280×720`（旧档迁移提示、6 主栏侧栏无滚动条、13 路由全零横向溢出）+ 手机竖屏 `390×844`（3×2 等宽网格、`.teamcols` 纵向堆叠零重叠、零横向溢出、零非 `.webp` 报错）。

---

### 阶段 S6.5（V7.7 · «双轨音频、零改代码热替换清单 & 焦点战仪式感特效»）

- **状态**：`[x] 已完成（独立预览待用户验收 · /preview/）`
- **核心落地（用户拍板 D14 ✅）**：
  1. **双轨独立音频引擎与零改代码热替换**：新建 `src/game/audio/sfx-engine.js`（偏好持久化 `localStorage['football-audio-prefs']`，默认 `sfx: true`、`bgm: false`）；集中存放 **14 个音频文件**（保留既有 `match-music.mp3` / `kick.mp3` / `goal-cheer.mp3`，新增 11 个 `.wav`：`whistle-start/foul/half/end`、`save`、`shout-good/bad`、`breakthrough`、`ceremony`、`event`、`deal`）+ `src/game/assets/audio/manifest.json` + 中文 `README.md`（支持同名覆盖或改 `manifest.json` 的 `file`/`volume`，无需改代码或重新构建，缺失/异常自动静默降级）。
  2. **焦点战仪式感分级（纯仪式与赛后头条，零改动比赛数值）**：新建 `src/game/competition/stakes.js`（客观零建议词，优先级：`cup_final` / `cup_semi` → `title_clinch` / `top_clash` → `sprint_top` / `sprint_bottom` → `reunion`，含 `故人过招` 替代取消的旧称谓）；在备战室横幅（金/焰/晴三档）、比赛画布记分牌上方徽标以及 `《球圈热议》` 赛后专属头条联动展示。
  3. **高燃庆祝特效与无障碍保护**：进球触发广播级 `GOAL!` 横幅（射手/号码/比分/关键标签）+ `0.38s` 阻尼微震（`<= 7px`，HUD 稳固不动）；夺冠终场触发 `🏆 冠军诞生！` 与 **60 条确定性彩带**（零 `Math.random()` 调用）；突破喜报微光与颁奖盛典弹窗入场动效均兼容 `prefers-reduced-motion: reduce`。
  4. **全端极简音频开关**：生涯左侧栏底 `.aside-foot` 新增 `.aside-audio`（`🔊 音效 / 🔇 静音`），比赛页顶栏 `.app-nav` 新增 `#toggle-sfx` 与 `#toggle-bgm`（默认关），并兼容画布右上角静音按钮。
- **触及核心文件**：
  - `src/game/audio/sfx-engine.js`（新增）、`src/game/assets/audio/manifest.json`（新增）、`src/game/assets/audio/README.md`（新增）、11 个新 `.wav` 音效、`src/game/competition/stakes.js`（新增）
  - `src/game/competition/prematch.js`、`jianghu.js`、`fixture.js`、`office.js`、`career.js`、`career.css`、`src/game/settlement/event-settlement.js`、`src/game/render/renderer.js`、`src/game/runtime.js`、`src/game/browser.js`、`src/game/index.html`、`src/game/ui/game.css`
  - `scripts/checks/atmosphere-v77.mjs`（新增）
- **实测验收指标（全部通过）**：
  - 全部 **11 套** CLI 套件通过：`atmosphere-v77.mjs`（14 音效与 `README.md`、偏好持久化、6 类焦点战+普通局 `null`+零建议词、赛后头条、备战室金标与 `configureFixture`）、`shell-v76.mjs`、`lifecycle-v751.mjs`、`growth-v75.mjs`、`prematch-v74.mjs`、`coaching-v73.mjs`、`jianghu-v72.mjs`、`jianghu-v71.mjs`（10 季 `drift: 2.67`）、`agenda-events.mjs`（3 种子 `total: 219–220`、`msPerAdvance: 0.29–0.34ms`）、`lineup-jersey-separation.mjs`（确定性逐比特一致 `TEST_6_SAME_SEED_OK {"score":[4,0],"counts":[[13,46,56],[11,44,56]]}`）、`league-calendar.mjs`（80 季 / 7,920 场 / `overflows: 0` / `2.88MB` / `CARDS_OK`）；
  - 双端浏览器验收通过：桌面 `1280×720`（杯赛决赛金边横幅、陆锋突破喜报、`manifest.json`/`ceremony.wav` `200`、静音跨刷新持久化、比赛页 `#toggle-sfx`/`#toggle-bgm` 与 `🏆 杯赛决赛` 画布徽标、零 JS 报错）+ 手机竖屏 `390×844`（3×2 等宽网格、`.aside-foot` 与杯赛决赛横幅零重叠零横向溢出）。

---

### 阶段 S7（V1.0 正式发布候选）

- **状态**：`[ ] 排队中`
- **候选工作**：
  - [ ] 玩家试玩 `/preview/` 反馈微调（数值手感、文案润色、手机端细节）。
  - [ ] 经用户明确同意「正式上线」后，更新 `src/game/release.js` 版本号与新目录，完成构建/复验并正式覆盖根入口 `/`（保留上一版回滚目录与共享素材目录，不动 `main`）。

---

## 四、已拍板关键设计决定与永久搁置项

| 编号 | 模块 | 最终拍板 | 状态 |
|---|---|---|---|
| **D1** | 重点培养 | 去 6 轨科目微操；最多 2 人、付费暂定 `160 万` 当季锁定，靠实战对话塑形 | `已拍板 ✅` |
| **D2** | 足坛江湖 | 取消同门/师徒树；4 维媒体口碑 + 周更球圈热议 + 半程/季末全联盟交情结算 + 3 次/季跨队事件 | `已拍板 ✅` |
| **D3** | 引援与执教 | 仅方式 A 威望滑杆 + 三道透明门槛；交情折薪 / 宿怨拒签；永不强制下课（强季可自愿换队） | `已拍板 ✅` |
| **D4** | 经济系统 | **方案 A**：统一薪资帽预算池（`clubBasePool` × 考核系数 + 3 选 1 年度赞助 − 18 人全季薪资），不跨季积攒 | `已拍板 ✅` |
| **D5** | 威望体系 | 生涯总威望无限累计（含每 3 季 `坚守一城`）；本季可用上限维持 `10.0` | `已拍板 ✅` |
| **D6** | 活人流转 | 全员无门槛第二人生，开放全部 7 类职业（含队医），支持 `跨界名家` 逆袭与 60 岁前二次转职（玩家限主帅） | `已拍板 ✅` |
| **D7** | 荣誉与盛典 | 5 项年度大奖 + `4-3-3` 最佳阵容 + 黑金颁奖盛典 + 破队史纪录庆祝弹窗 | `已拍板 ✅` |
| **D8** | 协作铁律 | 凡决策一律选择题；严格走完「大方向 → 细化设计 → 明确动工口令」三步闸门 | `永久生效 ✅` |
| **D9** | 执教因果闭环 | 只展客观球员特点（禁指导语）；场外带入 + 主页直出喊话 + 统一中场/暂停临场战术板（死球生效）+ `0.8×–2.0×` 倍速 + 诚实复盘 | `已拍板 ✅` |
| **D10** | 生涯门面收拢 | V7.6 收拢为 6 个主导航 + 左下角紧凑存档入口 | `已拍板 ✅` |
| **D11** | 10队生态与同屏备战 | 默认 `tiered` 温和三档阶梯（校准英超分布）、10/10 主帅招牌阵型、`办公室` 同屏战前备战室（零跳页、去 11 下拉、完整客观明牌情报） | `已落地预览 ✅` |
| **D12** | 成长进度、磨合度与目标清单 | `成长期` 或重点培养单季双破/其余单破（未满跨季保留）；全队单一磨合度直驱引擎 `familiarity`；12 人引援目标清单关窗可预估+开窗提醒+防手滑关窗；平时合并复盘、满条高光喜报；口碑词统一 | `已落地预览 ✅` |
| **D13** | 个人成长/衰退周期 | 75% 属性+25% 遗传（不剧透精确年龄）；仅身体/速度受衰老影响，高阶队医+体能教练可减缓；三大重大节点转折事件可介入改变走向 | `已落地预览 ✅` |
| **D14** | 视听氛围与焦点战仪式感 | 双轨独立开关（音效默认开、音乐默认关，`manifest.json` 零改代码热替换）；焦点战纯仪式徽标与赛后头条（零改数值）；进球横幅+微震+夺冠 60 条确定性彩带 | `已落地预览 ✅` |

**永久搁置不再提及项**：
- `2D 俯视视角`
- `开局轻引导`
- `精华高光观战模式`
