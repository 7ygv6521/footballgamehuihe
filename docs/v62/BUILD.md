# V6.2 独立源码包

主分支的正式游戏和 V6.1 独立保留。此包用于本地重建职业生涯试玩，包含游戏源文件、比赛引擎、素材、动画依赖、构建与验收脚本、示例和说明。完整仓库历史和站点后端请使用 GitHub 分支 preview/v6.2-career。

## 运行

在新的目录中解压，用 Node.js 22 和 npm。首次下载依赖需要联网。源码包包含构建时的 package-lock.json。

```sh
npm ci
npm run build
npm test
```

用桌面版 Chrome 或 Edge 打开 coach-preview/Football-V6.2.html。直接运行游戏无需安装 Node。网页构建输出在 public/game-v6-2-career/，生涯入口为 career.html。可通过本地静态服务器提供这个目录。

## 复测

- node scripts/v62-season.mjs 使用同一比赛引擎连续跑两季并写入 continuous.json，耗时较长。浏览器跨季脚本使用 real-run/continuous.json。
- node scripts/v61-balance.mjs 和 node scripts/v62-endurance.mjs 使用合成赛果做财务压力测试。FULL=1 SEEDEND=170 node scripts/v62-checks.mjs 用扩大样本检查情境覆盖。
- node scripts/v62-ui.mjs、node scripts/v6-chrome.mjs、node scripts/v6-manual.mjs 和 node scripts/v61-journey.mjs 在 Linux 的 /usr/bin/google-chrome 运行。先构建，安装中文字体。运行后检查 proof/。手动比赛测试用临时文件接管时间推进。
- v62-bench.mjs 需要另将 V6.1 的 src、public/animation-v4/legacy-actions.js 和 package.json 放到 .old 下。BATCH 从 0 至 3 分四组跑。迁移脚本 v61-compare.mjs 使用 .alpha 目录中的旧版本。原版对照引用见 TESTS.md。
- 发行脚本 v61-pack.mjs 继承历史文件名，需在原仓库执行。它会在空目录构建、逐字节比较，并为独立源码包生成依赖锁。工作流和发布用脚本需要 GitHub 仓库环境。

## 修改入口

经营数据在 src/game/competition 内。season.js 管赛季，calendar.js 管日期，director.js 管成长，people.js 管性格和员工，deals.js 管注册与竞价，events.js 与 dynamics.js 管情境，stories.js 管承诺，save.js 与 validate.js 管存档，office62.js 和 career.js 负责交互，fast.js 管后台演算。不得用替代赛果绕开 simulate.js 的 createGame。比赛端修改另做同输入验证。
