# 3D 比赛转播 · 16 场精选

[浏览器试玩](https://7ygv6521.github.io/footballgamehuihe/arena-3d-matchday/) · [十轮全场测试记录](MATCH-TRIALS.md) · [逐场数据](match-trials.csv) · [保留的六段版](https://7ygv6521.github.io/footballgamehuihe/arena-3d-ten/)

每段来自一场独立的 V6.7 引擎友谊赛。切换比赛后，比分、计时和出场球员随记录改变。浏览器实时计算骨骼、镜头与球的位置。队名、队徽、球衣、广告和外观是演示用素材。这个页面与正式游戏和存档分开。

按 **F** 定格射门，可从高位、禁区侧面、身后和门后看同一时刻。按逗号、句号逐帧，空格暂停，方括号切换比赛。触屏可用画面下方的控制条。默认静音。地址加 `?clip=2&loop&fixed` 可循环观看第二段，固定 1080p。正常播放默认自适应分辨率。

| 预览 | 比赛种子 | 事件序号 | 之前的连续动作数 | 结果 |
|---|---:|---:|---:|---|
| [1 · 弧顶到门前](https://7ygv6521.github.io/footballgamehuihe/arena-3d-matchday/?clip=1) | 205 | 165 | 6 | 进球 |
| [2 · 门将扑出](https://7ygv6521.github.io/footballgamehuihe/arena-3d-matchday/?clip=2) | 207 | 49 | 6 | 扑出 |
| [3 · 禁区头球](https://7ygv6521.github.io/footballgamehuihe/arena-3d-matchday/?clip=3) | 206 | 191 | 0 | 进球 |
| [4 · 封住射门](https://7ygv6521.github.io/footballgamehuihe/arena-3d-matchday/?clip=4) | 101 | 159 | 6 | 封堵 |
| [5 · 斜向起脚](https://7ygv6521.github.io/footballgamehuihe/arena-3d-matchday/?clip=5) | 201 | 19 | 6 | 抱住 |
| [6 · 空中封堵](https://7ygv6521.github.io/footballgamehuihe/arena-3d-matchday/?clip=6) | 108 | 95 | 0 | 封堵 |
| [7 · 推向远角](https://7ygv6521.github.io/footballgamehuihe/arena-3d-matchday/?clip=7) | 103 | 230 | 3 | 进球 |
| [8 · 门前险情](https://7ygv6521.github.io/footballgamehuihe/arena-3d-matchday/?clip=8) | 211 | 39 | 6 | 出界 |
| [9 · 小角度打门](https://7ygv6521.github.io/footballgamehuihe/arena-3d-matchday/?clip=9) | 105 | 76 | 2 | 进球 |
| [10 · 头球扑出](https://7ygv6521.github.io/footballgamehuihe/arena-3d-matchday/?clip=10) | 210 | 25 | 0 | 扑出 |
| [11 · 十一号突击](https://7ygv6521.github.io/footballgamehuihe/arena-3d-matchday/?clip=11) | 104 | 237 | 6 | 进球 |
| [12 · 长开衔接](https://7ygv6521.github.io/footballgamehuihe/arena-3d-matchday/?clip=12) | 106 | 244 | 4 | 进球 |
| [13 · 右侧劲射](https://7ygv6521.github.io/footballgamehuihe/arena-3d-matchday/?clip=13) | 244 | 180 | 6 | 抱住 |
| [14 · 十号冲刺](https://7ygv6521.github.io/footballgamehuihe/arena-3d-matchday/?clip=14) | 107 | 238 | 6 | 进球 |
| [15 · 中路补射](https://7ygv6521.github.io/footballgamehuihe/arena-3d-matchday/?clip=15) | 102 | 15 | 0 | 进球 |
| [16 · 十二号抢点](https://7ygv6521.github.io/footballgamehuihe/arena-3d-matchday/?clip=16) | 202 | 77 | 6 | 进球 |

## 在干净的工作副本复现

使用 Node 22、Python 3、Chrome 和项目根目录。重建片段时会在本地写入 16 份 JSON 并重新生成播放清单。生成器核对整场摘要，遇到赛果或轨迹不一致时会停止。生成时间主要取决于原引擎模拟这 16 场比赛的速度。旧的六段回归样本仍用于 audit.mjs 和 motion-check.mjs。

```sh
npm install --no-save --no-package-lock three@0.180.0 @fontsource/noto-sans-sc@5 esbuild@0.25.12 playwright-core@1.56.1
node broadcast/select-fixtures.mjs
node broadcast/showcase.mjs
mkdir -p dist/arena
node broadcast/fonts.mjs
cp broadcast/index.html dist/arena/
node_modules/.bin/esbuild broadcast/main.js --bundle --format=esm --outfile=dist/arena/game.js --minify
python3 -m http.server 8153 --directory dist
```

浏览器访问 `http://127.0.0.1:8153/arena/`。另开终端执行 `node broadcast/check.mjs` 进行本地浏览器检查。可直接访问托管页下的 `fixture-1.json` 至 `fixture-16.json` 下载记录。即使临时构建产物失效也可从引擎或页面重建。

## 原引擎和画面如何分工

- [full-match.mjs](full-match.mjs) 使用固定种子调用比赛原有的 chooseAutoAction、updateEventMotion 和 finishEvent。记录每次动作中的 24 组位置，有球路时另采集 61 个轨迹点。
- [sequences.mjs](sequences.mjs) 找到射门或比分变化。根据实际球权、出场人员和触球者衔接向前截取，最多六个连续动作。中圈开球只在原记录有合适的开球传递时保留。
- [timeline.js](timeline.js) 把记录映射到 105 × 68 米球场，用相同的世界时间驱动全部机位。步态、时间分配、错肩、手套触球、入网反弹、庆祝和转场由画面补足。转播时间为回合换算值。
- [camera.js](camera.js) 在每段开始前按球路和球员位置规划回放机位。浏览器对已生成的记录实时绘制，完整赛季和整场自由播放仍在演示范围之外。

[上版六段的历史记录](TEN-ROUNDS.md)与本次的[十轮全场测试记录](MATCH-TRIALS.md)分别保留。
