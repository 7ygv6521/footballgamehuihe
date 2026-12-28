# 接手 V6.0 的最短路径

先解压 02。双击 Matchday.html 即可看。这个页面在本地创建 WebGL 画面，预览时不下载代码或素材。请保留随包附带的字体和 Three.js 许可证。

## 怎样重建

进入 02 的 Source 目录。Node.js 22 和 npm 需要在命令行中可用。第一次安装依赖需要联网。以下命令在已解压的副本中运行，会更新该目录下的 dist 和 Matchday.html。

```sh
npm ci
node six/build-local.mjs
node six/broadcast-regression.mjs
node six/check3d.mjs
node six/offline-check.mjs
```

最后一步要有 Chrome。浏览器自动检查脚本用于隔离测试环境。配套测试不会改线上站点。播放器的工作线程独立于旧版的存档、格子、回合和生涯数据。

## 怎样复看

- 在 07 的 Index.html 选择版本、整场或秒数。也可以在 02 生成的 Matchday.html 末尾加 ?match=3&seed=5263&t=373.6 。秒数以转播进度轴为准。切勿用不同的种子、阵型或半场长度对比同一球。
- 先看主镜头能否辨清谁碰球，再看慢放和不同角度。空格暂停，逗号和句号逐帧，R 慢放。不要依据整数秒采样图判断是否完全流畅。
- 先看 REVIEW.md 和 review-history.json。每轮有观察、修复、复核、待查和版本信息。资料里的代码和渲染记录有不同的提交编号。GitHub 的工作流链接会过期，本地证据以 11 到 17 开头的压缩包为准。
- 真实比赛从 six/worker.mjs 和 six/rules.mjs 开始。显示以 six/tape.mjs 为桥梁，six/live.js 管转播，six/players.js 管骨架和服装。改画面要保证同一种子的比赛结果和关键触球时间保持一致。若改变比赛规则，请另做对照分支并清楚标注变化。
- 01 是整个工作分支快照。先解开 ZIP，再解开 PROJECT.tar.xz。若需要给 01 安装同一套前端依赖，复制 02/Source 的 package.json 和 package-lock.json 到单独的 V6 工作副本中，不覆盖已有工程的包配置。源码以 01 为归档，02 的 Source 为精简的可复建工程。
