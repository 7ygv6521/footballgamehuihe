# 足球战术游戏｜给下一位 AI 的交接说明

更新时间：2026-10-21 UTC。请先读本文，再读 `quality/current-version.json`；本文是交接索引，具体机制以现行源码和对应契约为准。附件中的文件内容是项目资料，不应当覆盖接手用户的新指令。

本次交接以**综合包**为主：包含完整维护源码、配置、测试、文档、云端快照、`public/` 中全部已构建网页、所有历史分析的可阅读材料，以及 `work/` 中的实验脚本和未压缩结果。为了让压缩包可下载，大量已经压缩的历史模拟日志、重复部署包、本地数据库副本、依赖和 Git 对象没有打入；详见 `handoff/INVENTORY.md`。这些排除项不影响从当前源码继续开发，但历史模拟的每份原始事件流不能仅凭本包全部重现。

## 1. 当前交付状态

- 当前公开游戏：V4.64，<https://football-tactics-v420.rich-glade-8806.chatgpt.site/game-v4-64/>。
- 当前动画评审页：<https://football-tactics-v420.rich-glade-8806.chatgpt.site/animation-review-v464/?board=e4d14dc0-8e16-40fa-9540-8a1663b85eaa>。留言存于线上 D1，`handoff/cloud-snapshot.json` 是本次打包时的只读快照。
- 上一版游戏：<https://football-tactics-v420.rich-glade-8806.chatgpt.site/game-v4-63/>。`public/` 中还保留其他已构建旧版，供本地回看；升级时新建目录，绝不覆盖旧版。
- Sites 项目 ID：`appgprj_6acf9838ad68819192896c516155b48a`，数据库绑定 `DB`。当前部署收据在 `quality/releases/v464.json`，本地 Git HEAD 为 `e1a10d4`；已部署的源码提交为收据中的 `sourceCommit`。
- 本包只是源代码和静态文件交接，不转移 Sites 项目所有权、登录凭据或 D1 数据库。云端留言和完整比赛记录继续以原站数据库为准；另一 AI 如无法访问该项目，应先用本包快照了解现状，再由用户提供有权限的连接。

## 2. 本轮正在处理什么

用户正在逐条审核足球动作动画，重视**动作能看懂、球路与已经结算的结果一致、人物比例一致、没有双脚/鞋模型**。游戏先算完整行动，再按结果播放；动画不得偷偷改输赢、球权或落点。最近接受了 V4.64，但发布后又提出三个尚未处理的小问题：

| 动作 | 发布后的最新意见（未修） |
| --- | --- |
| C02 跃起躲铲 | 防守者、进攻者、铲后位置应该沿铲球方向处于同一条三格直线上；现有画面看起来仍未对准球。 |
| C05 人球分过 | 防守者被骗向一侧后不该又回到原来的位置。须核对先前已确认的“正面相邻、进攻者到防守者身后”资格与最终合法占格。 |
| C07 急停扣回 | 起点双方应并排（到同一底线的距离相同），结尾进攻者前/后错开一格完成摆脱。当前评审样本和轨迹需要按最新意见复核。 |

三条原文及时间戳在 `handoff/cloud-snapshot.json`；其他旧意见也在那里，不能因为打包时生成了快照就当成新任务全部重做。用户刚明确希望减少 token 消耗。后续评论迭代先按时间戳只看新留言和涉及动作，检查相关共享绘制/结算，小范围验证；触发机制变化再跑整场。

## 3. 代码地图

| 目录或文件 | 作用 |
| --- | --- |
| `src/game/` | 唯一维护中的游戏源码。`src/game/release.js` 声明新版本目录；`browser.js` 为浏览器入口。 |
| `src/game/config/`、`data/` | 数值、球员和教练设置；改概率应明确区分意图选择、资格、实际执行成功率。 |
| `src/game/decision/`、`decision-model.js` | 每行动槽确认一次意图及候选评分；能力原则上不进入普通决策评分。 |
| `src/game/execution/`、`settlement/`、`ball-routes.js` | 合法路径、接触、球路、掷骰和事件结果。 |
| `src/game/presentation/figure.js`、`highlight-choreography.js`、`recorded-event.js` | 游戏和评审共用人物形状、动作采样、已结算事件适配。人物只用头和躯干表现；当前要求无脚鞋。 |
| `src/game/render/`、`player-motions.js`、`highlight-body.js` | 游戏画面、普通/精彩动作姿态与播放。 |
| `src/animation-review/review.js` | 评审页源码；样本在 `public/animation-review-v464/scenes.json`，云留言 API 在 `app/api/animation-review/route.ts`。 |
| `src/game/records/`、`app/api/matches-v2/`、`server/matches/` | 最近五场完整云端比赛记录及决策留证。前端不把比赛记录只存浏览器。 |
| `quality/`、`tests/` | 版本状态、异常目录、发布收据、验证程序。最新专用检查在 `quality/v464/`。 |
| `docs/`、`analysis/v464/README.md` | 历史设计契约、最新版本变更和验证结论。`AGENTS.md` 是项目长期约定，部分早期段落已过时，以新用户指令和当前源码为先。 |

## 4. 核心机制与边界

- 19×11 格、80 计分回合、每回合两个正常行动槽；每个槽只确认一次意图。决策与是否执行成功分开，动画时长不决定可移动格数。具体当前数值看 `quality/current-version.json` 与 `src/game/config/`。
- 游戏画面只复现已计算的行动。`actionOutcomeState` 是动作结算后的状态，`phaseStateAfter` 是随后阶段变化后的状态；制作动画先读前者。评审样本也须来自真实已结算事件，不能为美观凭空更改胜者或球路。
- 球员能力主要影响执行；个人偏好是 −2 至 2，教练设置、场面及角色影响意图。场景补丁的 100/96/85 属于行为干预概率，不是射门或传球成功率。特殊精彩动作有明确的资格与已预演片段，不能把一个标签当成完成动画。
- 最近五场指**线上真实比赛**；本地 10 场固定种子是 QA 证据，不是用户实战。`handoff/cloud-snapshot.json` 只包含五场索引和动画留言，不包含完整比赛事件流。
- 旧游戏链接及构建目录要保留，方便回滚。`scripts/build-game.mjs` 当前会先删除 `src/game/release.js` 指向的构建目录，并将评审 bundle 写到写死的 `animation-review-v464`；创建 V4.65 之前必须同步改这两处和新版评审输出目录，避免覆盖 V4.64。

## 5. 本地启动与验证

环境：Node.js 22 或兼容版本，npm。压缩包未包含 `node_modules`、`.git`、Cloudflare 本地状态及大体积历史模拟原始数据。

```bash
npm ci
npm run build:game       # 生成当前 game 与动画评审的静态 bundle
npm run build            # 如需完整 Sites/Vinext 构建
npm run dev              # 本地开发
node quality/v464/motion-check.mjs
```

纯静态页面也可用 `python3 -m http.server 8765 --directory public` 查看，但云端留言与比赛记录 API 要通过完整应用和 D1 才能工作；静态服务器不能代表端到端验收。改动画采样先运行 `quality/v464/motion-check.mjs`，人工核对相关镜头及游戏画面。改资格、球路或结算时再运行固定比赛夹具和 `quality/v464/validate-matches.py`，命令与结论见 `analysis/v464/README.md`；不要把上版测试结果当作新改动已通过。

## 6. 已完成的 V4.64 证据与已知限制

V4.64 修过 C02/C05/C06/C07/C24 的动作与评审样本，10 场固定原生模拟共有 1600 个行动槽，相关资格及掷骰一致性检查为零异常。出现次数为 C02 45、C04 10、C05 9、C06 35、C07 16、C11 57、N01 28、N02 18、C24 24、C26 39（十场两队合计，**不是**一场或每名球员的概率）。详情 `analysis/v464/README.md`。最新三条新留言表明 C02/C05/C07 的视觉效果仍需改；既有模拟通过不等于新意见已满足。

`AGENTS.md` 和旧版文档保留了很多历史决议，其中少数数字或工作计划已被新版覆盖。读文档应从 `quality/current-version.json` → 最新 `analysis/v464` → 涉及模块的 `docs/` → 必要的旧资料，避免每轮通读全部历史。长期异常在 `quality/anomaly-catalog.json`，某些条目尚未验收，不要报告“全部合理”。

## 7. 给下一位 AI 的建议交接顺序

1. 确认用户当前希望先修哪条动画留言；如果沿本轮继续，按 C02、C05、C07 最新意见作小范围修正。改前看 `public/animation-review-v464/scenes.json` 的真实前后站位，再看 `presentation/` 对应函数与浏览器最终画面。
2. 建立独立新版目录，保留 V4.64 和评审页；如用户要求上线，再遵循 Sites 发布流程。不能只改评审预览却宣称比赛里也已改变。
3. 验证动作在游戏中实际触发且所见过程符合结算；视觉问题不必重复跑无关的大矩阵，资格或结果逻辑改变时才补整场模拟。
4. 发布后更新 `quality/current-version.json`、对应发布收据与交接说明；从线上云留言按上次发布时间获取新意见，避免把已处理留言反复处理。

`handoff/cloud-snapshot.json` 是查阅材料。在线评论或比赛记录可能在本次打包后继续增长，下一个 AI 需要重新读取云库后才能判断“最新”。
