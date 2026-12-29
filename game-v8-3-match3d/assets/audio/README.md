# 音频文件替换说明（零改代码 · 直接换）

本目录集中存放《足球战术教练》的全部 **14 个** 声音文件，并通过同目录下的 [`manifest.json`](./manifest.json) 统一管理文件名和音量。

## 两种最省事的替换方式

### 方式一：同名覆盖（最简单）
把你自己的音频转成同名文件直接覆盖即可（例如覆盖 `goal-cheer.mp3` 或 `whistle-start.wav`），刷新网页立即生效。

### 方式二：改 `manifest.json`（支持任意文件名和格式 `.mp3` / `.wav` / `.ogg` / `.m4a`）
1. 把新音频放进本目录（例如 `my-goal.mp3`）。
2. 打开 `manifest.json`，把对应条目的 `"file"` 改成 `"my-goal.mp3"`，顺便可以微调 `"volume"`（`0.0` ～ `1.0`）。
3. 无需改任何 JS 代码、也无需重新打包，直接刷新页面即生效。

> 提示：如果某个音频被误删或格式浏览器不支持，游戏会自动静默降级为轻柔合成音，绝不会报错卡死。

## 全部 14 个声音清单

| 配置键 (`manifest.json`) | 默认文件名 | 默认音量 | 触发时机 |
|---|---|---|---|
| `bgm` | `match-music.mp3` | `0.22` | 比赛背景音乐（默认关闭，比赛页可手开） |
| `kick` | `kick.mp3` | `0.55` | 传球/射门踢球瞬间 |
| `goal` | `goal-cheer.mp3` | `0.72` | 进球瞬间 |
| `whistle_start` | `whistle-start.wav` | `0.45` | 开球哨声 |
| `whistle_foul` | `whistle-foul.wav` | `0.42` | 犯规/越位/界外球等判罚短哨 |
| `whistle_half` | `whistle-half.wav` | `0.45` | 中场休息双哨 |
| `whistle_end` | `whistle-end.wav` | `0.48` | 常规终场哨声（两短一长） |
| `save` | `save.wav` | `0.55` | 门将扑救或封堵射门 |
| `shout_good` | `shout-good.wav` | `0.42` | 场边喊话生效/鼓舞 |
| `shout_bad` | `shout-bad.wav` | `0.40` | 场边喊话遇抵触/未生效 |
| `breakthrough` | `breakthrough.wav` | `0.48` | 球员成长满 100% 突破喜报 |
| `ceremony` | `ceremony.wav` | `0.56` | 夺冠终场 / 颁奖盛典 / 破队史纪录 |
| `event` | `event.wav` | `0.40` | 重大生涯转折事件弹出 |
| `deal` | `deal.wav` | `0.45` | 转会签约 / 选秀 / 开启重点培养确认 |

## 推荐制作规格
- **短音效**：`0.2–1.5s`，单声道，音量峰值 `-1 dB` 左右，避免开头有空白静音。
- **背景音乐**：建议 `60–120s` 平稳循环曲目，控制在 `1–3 MB` 以保证网页秒开。
- 源码路径：`src/game/assets/audio/`；构建后发布路径：`public/<版本目录>/assets/audio/` 或线上 `preview/assets/audio/`（如果直接替换线上或构建目录的文件，下次重新 `npm run build:game` 前记得同步拷回源码目录）。
