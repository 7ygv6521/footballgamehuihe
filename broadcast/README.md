# 足球战术教练 · 三维转播实验

[浏览器演示](https://7ygv6521.github.io/footballgamehuihe/arena-3d-v67/) · [比赛记录](./shot-13.json)

单独的 WebGL 2 页面。仅重现一段进攻，不读写游戏存档、不提交赛果、不修改正式版或比赛引擎。首次载入下载脚本和字体，之后的运动、光照和视角均在浏览器逐帧绘制。无需视频文件。

## 观看

鼠标划过或触摸画面显示播放条。空格暂停或继续，方向键前后移一秒。数字 1 至 6 分别进入直播、庆祝、禁区侧面、射手身后、门后和重开。可以拖动进度条，或调为 0.25 倍观察触球。默认目标 1920×1080，慢设备自动降低场景分辨率，附加 `?fixed` 保持原始分辨率。时间轴约 32.67 秒，自动循环。

## 决策和数据边界

源版本 V6.7，基线 77eb3b492244006d3a78b21ce95f9592f50feaed。capture.mjs 在单独的 Node 进程启动原有 src/game/runtime.js 的 createGame，给随机序列固定种子 13。双方由原有 chooseAutoAction 决策，updateEventMotion 采样，finishEvent 结算。选用已经自然产生的进球，未指定传球、射门选择或成功率。每次构建都重跑并对比 shot-13.json。

| 记录序号 | 原引擎结果 |
| --- | --- |
| 115 | 4 号诺亚长传至中场 |
| 116–117 | 6 号保罗控制后传球 |
| 118 | 7 号莱昂挑传至 10 号 |
| 119–120 | 10 号阿伦斜向带球，射门得分 |
| 121–122 | 重新站位，另一方 10 号陆锋开给 8 号陈朗 |

原记录的第二队得分。转播旋转球场并将进攻方列在左侧，展示用俱乐部名、广告、队徽、外貌和服装均为原创。球场按 105 米 × 68 米映射。球员路线沿原有采样点重新分配用时，转向和关节动画由呈现层计算。脚部接触、网内回弹和进球后的庆祝为演出。重开前切到引擎记录的中圈站位。转播时钟对这个片段单独编排。时间轴、机位和动作绑定当前样本，尚未适配任意一场比赛。

## 复现

Node 22、Python 3 和 Chrome。请在本分支一次性检出的干净工作副本中运行。构建脚本与依赖见 [GitHub Actions](../.github/workflows/broadcast-studio.yml)。

```sh
PICK=13-120 node broadcast/capture.mjs
git diff --exit-code -- broadcast/shot-13.json
npm install --prefix /tmp/arena-v67 three@0.180.0 esbuild@0.25.12 playwright-core@1.56.1 @fontsource/noto-sans-sc@5
ln -s /tmp/arena-v67/node_modules node_modules
mkdir -p dist/arena
node broadcast/fonts.mjs
cp broadcast/index.html dist/arena/
node_modules/.bin/esbuild broadcast/main.js --bundle --format=esm --minify --outfile=dist/arena/game.js
python3 -m http.server 8153 --directory dist
```

另一个终端运行 `node broadcast/check.mjs`，在 qa/ 检查 Chrome 截图。测试运行使用软件 WebGL，验证坐标、渲染和控制，不代表实际显卡帧率。字体文件随包附带 OFL 许可。