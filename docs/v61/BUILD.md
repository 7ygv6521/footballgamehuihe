# 足球战术教练 V6.1 独立生涯源码

使用 Node.js 22 和 npm。解压源码包，进入包含 package.json 的目录。

```sh
npm ci
npm test
npm run build
```

双击 coach-preview/Football-V6.1.html 进入游戏。游戏无需联网。构建需要联网安装依赖。此包只包括游戏离线构建、原有比赛引擎、所用素材和相关测试。云端服务、历史站点、实验页面和发布流水线请看完整仓库。

- scripts/v61-checks.mjs 检查交易、合同、到期、承诺、委托、赛程和存档安全。
- scripts/v6-world-check.mjs 使用固定测试赛果推进十季。
- scripts/v61-balance.mjs 对比三种长期经营方法，只用于经营和存档压力测试。
- scripts/v61-marathon.mjs 调用真实比赛引擎，默认跑两季共 198 场，耗时明显更长。运行前备份同名的 continuous.json。
- scripts/v61-showcase.mjs、v6-chrome.mjs、v6-manual.mjs 使用 Linux /usr/bin/google-chrome 和无头浏览器，先构建离线文件。
- scripts/v61-compare.mjs 需要另行检出旧仓库 98375a4 到 .alpha。scripts/v61-pack.mjs 供完整仓库流水线打包使用。

V6.0 与 V6.1 存档位置独立。用旧版导出 JSON 后经新版导入，不要用新版覆盖旧版原文件。跨季回退点只有一份。

CI 另用 scripts/v61-postmortem.mjs 对比进球统计（BATCH=0 到 3 各十二场）。scripts/v61-journey.mjs 需要用默认两季运行 scripts/v61-marathon.mjs，再将生成的 continuous.json 放在 real-run/ 下，依赖与浏览器测试相同。

如果希望修改内容，按目录定位。
- src/game/competition/world.js、talent.js 和 deals.js 管理身份、球员、市场及合同。
- director.js、calendar.js、stories.js、digest.js 管理赛季交接、经营与委托。
- season.js、fixture.js、reports.js 把比赛结果、出场与进球归入生涯。
- office.js、career.js、studio.js、retention.js 和 career.css 提供交互与页面。
- validate.js、save.js 提供导入校验、写入锁、版本与回退点。
- src/game/runtime.js 仍是原比赛核心。修改经营时避免侵入逐帧逻辑。
