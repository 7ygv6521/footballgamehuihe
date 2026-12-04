# 足球战术教练 · 「俯视版本」（2D 俯视战术棋盘视角）永久设计档案

> 当需要制作「俯视版本」或「双视角切换版本（拟真斜向视角 + 2D 俯视战术盘视角）」时，直接调用本规范与 `src/game/render/topdown-style-preset.js` 即可 1:1 还原同款视觉风格。

## 1. 永久存档位置清单

1. **源码可直接引用的渲染预设模块**：`src/game/render/topdown-style-preset.js`
2. **线上永久可访问实机样片**：`https://7ygv6521.github.io/footballgamehuihe/topdown-style-reference/`（对应仓库内 `public/topdown-style-reference/index.html`）
3. **Antigravity 专属技能**：`football-topdown-view`（跨对话自动加载，提到「俯视版本」即可一键调出）
4. **Google Drive 云端交接备份**：`足球战术教练 V5.46 完整交接/` 文件夹内同步存档

## 2. 视觉风格精确参数（1:1 复刻标准）

- **球场底色与草皮条纹**：
  - 草皮底色：`#14532d`（深绿战术盘底色，高对比护眼）
  - 10 等分纵向深浅草皮条纹：偶数条 `rgba(255,255,255,0.03)`，奇数条 `rgba(0,0,0,0.04)`
  - 边线 / 中线 / 中圈（高度 `14%`） / 两侧禁区（宽 `15.5%`、高 `52%`）：半透明白线 `rgba(255,255,255,0.45)`，线宽 `1.4px`（按 `width / 640` 等比缩放）
- **球员圆章棋子（Token）**：
  - 我方（蓝）：`#2563eb`；对手（红）：`#e11d48`
  - 棋子白边：`#ffffff`（线宽 `1.4px * scale`），半径 `8.2px * (width / 640)`
  - 球衣号码：居中粗体白字 `bold 9.5px * scale`
  - 当拍移动/跟防高亮外环：暖黄 `#fde047`（半径 `11.5px * scale`，线宽 `1.8px * scale`）
- **顺滑移动尾迹（Motion Trails）**：
  - 采样最近约 `0.4s`～`0.8s` 的真实弧线轨迹点：我方尾迹 `rgba(96,165,250,0.68)`，对手尾迹 `rgba(251,113,133,0.78)`，线宽 `2.4px * scale`
- **足球与高度投影**：
  - 地面椭圆阴影：`rgba(0,0,0,0.38)`（`4.5 * 2.2 * scale`）
  - 足球本体：亮黄 `#fef08a` + 深灰描边 `#1e293b`，半径 `5.2px * scale`，高空球按 `z * 5 * scale`（上限 `14px * scale`）向上抬升，直观区分地面传球与高空长传/大脚
- **接触点轻量胶囊小提示（Floating Micro-Pill）**：
  - 圆角胶囊底色 `rgba(8,20,34,0.86)`，描边与文字同色（对抗预热 `#ffe6a3`、突破成功 `#8df0b8`、断球/拦截 `#8ad8ff`、弹球 `#ffc878`、扑救 `#9be7ff`、进球 `#ffe566`）

## 3. 双版本共享内核接入架构（零重复逻辑）

- **100% 共用同一套比赛模拟与规则引擎**：`src/game/runtime.js` 的 22×15 网格、行动槽、门将规则、方案 B 每拍跟防、比赛记录、设置面板无需分叉两套逻辑。
- **双模式切换点（仅替换投影与绘制层）**：
  1. **坐标正逆投影**：`viewMode === 'topdown'` 时，用 `projectTopDown()` / `unprojectTopDown()` 替代斜向透视 `project()` / 鼠标逆投影（赛前拖拽排阵天然兼容！）。
  2. **画布渲染分支**：`renderer.js` 中 `viewMode === 'topdown'` 时依次调用 `drawTopDownPitch` → `drawTopDownTrail` → `drawTopDownPlayerToken` → `drawTopDownBall` → `drawTopDownMicroPill`，顶部导航栏加一个 `视角：拟真 / 俯视战术盘` 切换按钮即可随时无缝切换，也可独立打包成两个入口页面。
