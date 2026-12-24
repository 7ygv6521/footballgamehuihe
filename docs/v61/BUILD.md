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
