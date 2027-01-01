# 足球战术教练 · 双账号协作与内外接口契约手册（v1）

本手册用于明确 **账号 A（球场之内 / On-Pitch）** 与 **账号 B（球场之外 / Off-Pitch）** 在同一仓库内长期并行开发时的目录归属、冻结接口、分支规则，以及后台联赛速算的「结构/结果检验真实」校准锚点。

---

## 1. 三区目录归属与边界红线

| 区域 | 归属账号 | 目录 / 文件 | 核心职责 | 边界红线 |
| :--- | :--- | :--- | :--- | :--- |
| **Zone A · 球场之内** | 账号 A（`@7ygv6521`） | `src/game/match3d/`<br>`src/game/audio/` | 物理与 AI 仿真（`sim/`，含 V6 默契大脑与 Route 2 协同）、3D 渲染、镜头、特效、音效、赛中战术/换人/喊话 HUD、独立 3D 沙盒 | **严禁 `import` 任何 `competition/`、`coach/`、`mental-form.js`、`data/player-data.js`**（由 `scripts/checks/check-boundary.mjs` 自动守卫） |
| **Zone B · 球场之外** | 账号 B（朋友账号） | `src/game/competition/`<br>`src/game/coach/`<br>`src/game/mental-form.js`<br>`src/game/data/` | 联赛/杯赛赛程、升降级、转会经济、训练系统、**阵型默契度计算**、**比赛目标/焦点战计算**、剧情事件、战前排阵、战后结算与存档、`career-host.js` 适配层 | 不直接改 `src/game/match3d/` 内部文件；通过 `career-bridge.js` / `career-host.js` 按契约传 `MatchInput`、接 `MatchOutput` |
| **Zone C · 冻结契约层** | 双方共管（改字段须双方同意） | `src/shared/catalog.js`<br>`src/shared/match-contract.js`<br>`src/shared/kits.js`<br>`src/game/ace-skills.js`<br>`.github/CODEOWNERS` | 冻结枚举（阵型 0–9、战术/通道、8 项王牌绝活 ID）、`MatchInput / MatchOutput v1` 校验与默认兜底、俱乐部球衣定义 | 任何字段重命名、新增绝活/阵型枚举，必须双方评审通过后同步改动 |

> **如何启用 GitHub 分权保护**：
> 1. 在 GitHub 仓库 Settings → Collaborators 邀请朋友账号；
> 2. 把 `.github/CODEOWNERS` 中的 `@FRIEND_GITHUB_HANDLE` 替换为朋友的 GitHub 用户名；
> 3. 约定分支命名：球场内用 `feat/onpitch-*`，球场外用 `feat/offpitch-*`，合并走 PR；改到 `src/shared/` 时 GitHub 会自动要求双方都点 Approve。

---

## 2. 冻结接口：`MatchInput v1` 与 `MatchOutput v1`

### 2.1 运行时通信方式（零打包耦合）
- `match3d.html` 依次加载两个独立打包产物：`career-host.js`（Zone B）和 `match3d.js`（Zone A）。
- `career-host.js` 在浏览器注册 `window.__FOOTBALL_OFFPITCH_HOST__`：
  - `loadMatch(searchParams)`：若 URL 含生涯参数（`slot/token/fixture/season`），读取存档并打包标准 `MatchInput v1` 返回给 `match3d.js`；若无生涯参数或带 `?sandbox=1`，返回 `{ mode: 'sandbox' }`，球场内自动进入**独立 3D 沙盒**（内置曼城 vs 阿森纳、巴萨 vs 皇马、满默契 1.0 vs 中游 0.55 等预设）。
  - `persistResult(matchOutput, worldRef)`：赛后接住球场内吐出的 `MatchOutput v1`（经 `validateMatchOutput` 校验），写入生涯存档并结算成长/伤病/积分榜。

### 2.2 朋友传给球场内的关键字段（`MatchInput v1`）

```js
{
  schemaVersion: 1,
  mode: 'career',              // 'career' | 'sandbox'
  seed: 123456,                // 确定性随机种子
  clubIds: [homeId, awayId],
  clubNames: ['主队名', '客队名'],
  humanSide: 0,                // 0=主队, 1=客队, -1=纯观战
  rosters: [home11, away11],   // 每队恰好 11 名首发
  benches: [homeSubs, awaySubs],
  shapes: [0, 3],              // 0..9，见 src/shared/catalog.js FORMATIONS_CATALOG
  orders: ['possession', 'balanced'], // 'balanced'|'attack'|'possession'|'wing'|'counter'|'defend'
  lanes: ['balanced', 'balanced'],    // 'balanced'|'left'|'center'|'right'
  authority: [0.75, 0.68],     // 主帅威望/服从基线 [0.15..0.98]

  // ★ 球场外驱动 V6 战术大脑的两大核心外挂接口（不传则自动用安全默认值）：
  teamCohesion: [0.55, 0.55],  // [主队 0..1, 客队 0..1]：
                               //   0.20 = 生涩新军 / 大轮换
                               //   0.55 = 顶级联赛中游基线（默认兜底）
                               //   1.00 = 满默契巅峰体系（解锁 3-2-5 五走廊、Up-Back-Through、4-4-2 联防与 Route 2 协同红利）
  matchContext: [              // 每队的本场外部局势目标（默认 targetDiff=0, stakes=0.5）
    { targetDiff: 0, stakes: 0.5, label: '' }, // targetDiff=+1/+2 表示必须净胜至少 1/2 球
    { targetDiff: 0, stakes: 0.5, label: '' },
  ],
  aiCoachProfiles: [           // 可选：双方主帅 5 维执教人格与习惯（不传自动按开局打法兜底）
    { level: 2, philosophy: 'possession', stubbornness: 0.78, riskAppetite: 0.58, temperament: 0.36, subHabit: 'trust_xi' },
    { level: 1, philosophy: 'counter',    stubbornness: 0.52, riskAppetite: 0.44, temperament: 0.48, subHabit: 'fitness_card' },
  ],
}
```

**球员 12 维属性数组顺序（刻度 `1..10`，严禁调换顺序）**：
`[run(速度), carry(带球推进), stamina(体能), pass(传球), control(停球), dribble(盘带), shoot(射门), press(逼抢/防守), strength(对抗), mental(球商/意识), head(头球), keep(门将扑救)]`
- `energy`：规范范围为 `0.25..1.0`（若传入 `0..100`，`normalizeMatchInput` 会自动缩放到 `0.25..1.0`）。
- `aceSkill`：8 项枚举见 `src/shared/catalog.js` 中的 `ACE_SKILL_IDS`，无则 `null`。

> **朋友在生涯里接入默契度与关键战的零成本钩子**：
> `src/game/competition/career-bridge.js` 已预留直读：
> - `s.teamCohesion?.[club]`（或 `s.formationCohesion?.[club]`）：一旦球场外写入 `0..1` 数值，3D 赛场立即生效；未写时自动按更衣室关系+主帅威望生成 `0.35..0.86` 自然过渡值。
> - `s.matchContextOverride?.[club]`：一旦球场外写入 `{ targetDiff, stakes, label }`，3D 赛场立即生效；未写时自动按 `detectMatchStakes()` 映射。

---

## 3. 后台 AI 联赛的「结构 / 结果检验真实」速算校准表

后台其余 14 场 AI-vs-AI 比赛（以及玩家点“快速跳过”）**不需要逐帧跑 3D 引擎**，继续由球场外的 `src/game/competition/fast.js` 高速演算即可；只需确保其**宏观结果分布**与 3D 赛场 V6-Route2 实测锚点保持一致（即「结果/结构检验真实」）：

| 对照场景（4-3-3 · 120s 半场 · Route 2 实测 88 场） | 双方默契度 | 能力差 (OVR) | 胜率 | 平率 | 负率 | 场均净胜球 (GD) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| 生涩新军 vs 中游基线 | `0.20 vs 0.55` | `0.0` | `25.0%` | `40.0%` | `35.0%` | `-0.15` |
| 中游均势对称校验 | `0.55 vs 0.55` | `0.0` | `30.0%` | `45.0%` | `25.0%` | `+0.05` |
| **纯默契红利（同阵容）** | **`1.00 vs 0.55`** | **`0.0`** | **`54.2%`** | **`25.0%`** | **`20.8%`** | **`+0.50`** |
| **满默契豪门 vs 中游基线** | **`1.00 vs 0.55`** | **`+1.5`** | **`66.7%`** | **`33.3%`** | **`0.0%`** | **`+0.96`** |

**给朋友实现 `fast.js` 默契度公式的直接建议**：
- 在 `fast.js` 计算两队期望进球 `λ_home, λ_away` 时，引入 `cohesionDelta = teamCohesion[0] - teamCohesion[1]`：
  - 每 `+0.45` 默契优势（如 `1.00 vs 0.55`），等效约 **`+0.50` 期望净胜球差**（可折算为进攻端 `+0.30`、防守丢球减少 `-0.20`），再叠加球队 OVR 差与主场优势；
  - 这样全赛季 38 轮模拟完后，高默契球队的积分榜、丢球数、争冠/保级走势会与玩家亲手进 3D 踢出来的体感完全一致！

---

## 4. 双方日常自测命令

- **边界与契约自动守卫（每次提交前必跑）**：
  ```bash
  node scripts/checks/check-boundary.mjs
  ```
- **账号 A 独立 3D 沙盒试玩（不依赖生涯存档）**：
  - 本地或预览版直接打开 `match3d.html?sandbox=1`（支持参数 `&preset=peak_mci_ars | peak_bar_rma | cohesion_gap | mid_table | must_win`，以及 `&coh0=1&coh1=0.55&td0=2`）。
- **完整构建与预览发布**：
  ```bash
  node scripts/build-game.mjs
  node scripts/deploy-preview-pages.mjs
  ```
