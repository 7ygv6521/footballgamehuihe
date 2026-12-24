# V6.3 构建与交接

使用 Node.js 22 和 npm。独立源码压缩包包含比赛源文件、动画资源、离线打包脚本、锁文件、验收样例和测试。进入解压后的目录执行以下命令。

```sh
npm ci
npm test
npm run build
node scripts/v63-stress.mjs
```

离线入口为 coach-preview/Football-V6.3.html。服务端静态版本位于 public/game-v6-3-career/，通过 HTTP 打开 career.html。命令针对独立源码包。若在原仓库执行，先安装 esbuild@0.28.2、puppeteer-core@24.15.0 和 jsdom@26.1.0，再直接执行 scripts/build-game.mjs 和 scripts/coach-offline.mjs。

- scripts/v63-season.mjs 用五个 worker 调用真实 createGame，默认 99 场。设置 SEASONS=2 可连续跑两季。输出 continuous.json，移入 real-run 后可重建示例。
- scripts/v63-stress.mjs 使用合成比分测试管理层。环境变量 SAMPLES、YEARS 控制世界数与赛季数。结果不用于判断进球率。
- scripts/v63-ui.mjs、scripts/v63-manual.mjs、scripts/v63-examples.mjs 在 Linux 使用 /usr/bin/google-chrome。先构建，设置 WEEK=1 可启动整轮浏览器演算。examples 会将 real-run/continuous.json 中的四个节点写为可导入 JSON，之后测试跨季。
- scripts/v63-migrate.mjs 可读取 old-run/continuous.json 中 V6.2 两季实战记录，校验迁移后再踢一场。仅旧档兼容测试需要这个文件。
- scripts/v63-pack.mjs 在仓库的干净临时目录运行。它复制源码到空目录重建，对比离线 HTML 字节，再运行基础与边界用例。请勿在存放个人草稿的目录试验打包。
- 入口为 src/game/competition/career.js 与 office.js，人物和经历在 talent.js，选秀在 director.js，董事会在 deals.js，事件在 stories.js 与 events.js。比赛经 fixture.js 调用 runtime.js。旧版有效规则和后续约束见 AGENTS.md 与 docs/v63/REVIEW.md。
