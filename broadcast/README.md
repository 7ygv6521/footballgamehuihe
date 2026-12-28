# 比赛精选 · 3D 转播 · 十轮优化版

[多机位预览](https://7ygv6521.github.io/footballgamehuihe/arena-3d-ten/) · [十轮复查记录](TEN-ROUNDS.md) · [上版连播](https://7ygv6521.github.io/footballgamehuihe/arena-3d-reel/) · [原版单球演示](https://7ygv6521.github.io/footballgamehuihe/arena-3d-v67/)

影片由浏览器的 WebGL 2 场景实时渲染。本目录是独立演示，不读写生涯存档。所有传球、跑动、射门选择与赛果均取自同一版 V6.7 原引擎的无界面友谊赛（基线 77eb3b492244006d3a78b21ce95f9592f50feaed）。六段取自不同比赛，计时与比分各自独立。固定队名、队徽、球衣、广告和外观用于演示。

| 序号 | 场景 | 种子 | 射门事件 | 射门人 |
|---|---|---|---|---|
| 1 | 禁区前的短传 | 22 | 179 | 阿伦 |
| 2 | 门将的考验 | 36 | 89 | 奥斯卡 |
| 3 | 下底传中 | 23 | 99 | 阿伦 |
| 4 | 中场转移 | 21 | 73 | 陆锋 |
| 5 | 长传单刀 | 27 | 90 | 韩锐 |
| 6 | 斜传抢点 | 30 | 161 | 卢卡 |

## 使用

触摸或移动指针后使用顶部切换器，或按 [ 和 ] 切换进攻。底部支持连播与循环、慢速、选机位、全屏和定位。空格暂停，方向键调整一秒，数字键选择对应段落。按 F 定格射门，四个机位按钮可以在回放覆盖时间内保持同一时刻，逗号和句号逐帧查看。现场声默认关闭。查询参数支持 `?clip=3&loop&fixed`，分别指定起始段、单段循环和固定 1080p。默认使用自适应分辨率。

## 复现与维护

在本分支的干净工作副本运行。Node 22、Python 3、Chrome。以下命令会重建所有选中的记录文件。

```sh
SCOUT=1 node broadcast/reel.mjs
PICKS='[{"seed":22,"begin":172,"shot":179,"end":181,"title":"禁区前的短传"},{"seed":36,"begin":86,"shot":89,"end":89,"title":"门将的考验"},{"seed":23,"begin":93,"shot":99,"end":101,"title":"下底传中"},{"seed":21,"begin":69,"shot":73,"end":75,"title":"中场转移"},{"seed":30,"begin":157,"shot":161,"end":163,"title":"斜传抢点"},{"seed":27,"begin":86,"shot":90,"end":90,"title":"长传单刀"}]' node broadcast/reel.mjs
git diff --exit-code -- 'broadcast/reel-*.json'
node broadcast/audit.mjs
```

reel.mjs 固定随机序列，依次调用比赛原有的 chooseAutoAction、updateEventMotion 和 finishEvent。begin 是从零开始的已记录事件偏移量，shot 和 end 是引擎循环的序号。保留 24 次动作采样和每条球路的 61 个路径样本。capture.mjs 与 shot-13.json 只用于复现原版首段，本版的顺序由 playlist.js 决定。

构建和验收参见 [工作流](../.github/workflows/arena-reel.yml)。开发时使用 esbuild 打包 main.js 到 dist/arena/game.js，运行 fonts.mjs 复制所需中文字体和 OFL 许可。通过 HTTP 提供 dist，在 8153 端口运行时可执行 node broadcast/check.mjs。PUBLIC_URL 可以指向已部署页面。

## 呈现层的边界

- timeline.js 编译由传球、带球、射门和重开组成的已选片段。它不会推演赛果，也未覆盖所有事件。不同机位读取相同的世界时间。
- 将引擎的场地统一换算为 105 × 68 米，按记录的轨迹重新分配跑步时间。躯干与手套的偏移、抬脚触球、进球后的球网反弹、庆祝和重开前的转场由表现层决定。转播时间根据引擎回合估算。
- 逐段测试包括正常播放、段落切换、四个机位的坐标对比、触球、静态场馆遮挡、门将动作和渲染分辨率。软件 WebGL 测试不代表玩家设备帧率。
