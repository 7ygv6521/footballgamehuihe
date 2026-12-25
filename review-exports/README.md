# 场外事件系统交接

先独立判断用户想玩的是什么。可以另起原型，不要覆盖正式版。以下是暂停时的资料，代码的存在不代表用户认可当前路线。

## 目录
- current 为暂停时的实验快照 0f0eecef468ec639f9cc43555fe7a23d43e9861a，含球场和场外源代码、事件校验脚本、历史文档及用于复现的比赛库。没有执行第 4 轮和第 5 轮。
- baseline 为此前已完成一整批验收的预览快照 1fbf9cefb35cec2fc14988755141a347276b4e0d，含场外部分旧代码。备份 current 后，把 baseline 的同路径文件覆盖到副本中，并移除新增的 src/game/competition/story-aims.js 即可对照。实验没有改球场引擎。
- evidence 为当前连续十季存档 991787 的原文、上一次对照数据及本次汇总。current/docs/voices/variety-* 记录较早的基线，不能当作暂停时的结果。
- 历史素材可见 current/docs/voices/football-news-500.md。新闻主要做选材索引，只有 14 篇另外查过导语和开头。没有将新闻原文塞进游戏。

## 从哪里开始读
src/game/competition 下，life-game.js 接入赛历和实际比赛，life.js 处理决定、承诺、关系，story-aims.js 跟踪个人目标，story-agency.js 选出主动介入者，story-echo.js 处理比赛带来的回访，story-memory.js 记录相似主题，story-decisions.js 负责可用选项与反应。director-events.js 负责赛后事件，private-life.js 负责场外生活。story-context.js 组织对话，life-view.js 呈现弹窗、赛前提醒及手记。旧规则和新规则都有调用，别只改一个文件便假定全局生效。

## 复现实验的入口
下面的命令留给接手者。打包时没有新开模拟，也没有发布游戏。

进入 current，使用 Node.js 22，确认 trials/continuous.json 存在。

    node scripts/voices/routine-spec.mjs
    mkdir -p reports
    WORLD=991787 node scripts/voices/routine-check.mjs reports/0.json > reports/0.log
    node scripts/voices/repetition.mjs reports/0.log

原 CI 中 GITHUB_ACTIONS=true。对以 7 结尾的种子第一季第一轮本队比赛调用完整模拟，其他场次重映射固定的 99 场比赛库。在本地想对齐这条条件，可给 routine-check 命令加 GITHUB_ACTIONS=true。每批 30 份存档，WORLD=991787+7919*i，i 从 0 到 29，每档十季。不同环境的运行时间和首场结果可能有差异。routine-check 的第二个参数输出可能还有自己的结构，复盘以标准输出的 READ 行为准。

如需单独打包游戏浏览器入口，请准备 esbuild 0.28.2，执行 node scripts/build-game.mjs。本包面向事件系统研发，未收录网站服务、凭据、完整历史部署和所有外部资源，不能代替网站的部署备份。

## 阶段
本次第 1 轮 35c82bfeab516c35855f313ed86fa7cdcc3b1072
本次第 2 轮 ca01a142773fc261d00b78edc6f92bcfc499eb32
本次第 3 轮 0f0eecef468ec639f9cc43555fe7a23d43e9861a
上次完整验收预览分支 preview/v6.7-story-variety。正式网站未变动。