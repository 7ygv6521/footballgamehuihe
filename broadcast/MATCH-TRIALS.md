# 十轮 3D 比赛呈现测试

[16 场浏览器精选](https://7ygv6521.github.io/footballgamehuihe/arena-3d-matchday/) · [操作与复现](README.md) · [逐场 CSV](match-trials.csv) · [修正前后完整指标](match-rounds.json)

## 实际验证了什么

**10 轮，672 次从开场到终场的模拟，88 个不同种子。** 第 1 至 9 轮各 16 场，包括同一组 8 场与每轮新选的 8 场。第 10 轮把前面的比赛和最后 8 个新种子一起跑了 88 场。第 10 轮内继续修正，追加了 5 次 88 场复测。首批 232 次和补测分开列出。同种子每次都重新调用原引擎。前期排查、对照采样检查、网站导出和浏览器重播均未加入这个数字。

- **整场引擎**　177,991 个事件，4,271,784 组位置采样。使用原有 V6.7 的无界面友谊赛，经历一次中场，结束于第 80 回合。对每场核对终场、连续比分与每个事件的 24 组球员和球的平面坐标。每个种子的最终比分、事件数和事件摘要跨轮一致。
- **三维片段**　12,605 段，包括同场复测。对每次 `shoot` 和每次比分变化取片段，保留之前最多六个连续传带动作和有记录的重开球。这里包含争顶未碰到球的行动。用 Node 与 Three.js 每秒采 30 次姿态和相机投影，另外单独对齐脚、额头、手套和球的时刻。这个阶段不绘制整场画面。
- **浏览器**　[重新生成 16 场](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52257823516)，再用相同记录[检查最终版 Chrome 画面](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52258942569)。选取进球与没有进球的攻势，在 WebGL 2 中实际绘制，检查球是否出画、静态球场结构遮挡和四机位对齐。每段按 110 个共同时间点核对球和所有球员的位置、朝向、步态相位及扑救进度。球员遮挡球的情况没有逐像素验证。
- **线上**　[公网复测已通过](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52259483692)。逐字节比对网页、打包脚本和 16 份记录，再从公网打开页面检查中文标签、机位、定格、逐帧、切换、静音与预载。

## 每轮发现和修改

轮次链接到实际任务，代码链接到对应快照。每轮对同一批新计算的比赛记录同时跑旧版和新版呈现。表中的“帧次”指采样次数，连续几帧可能属于同一个问题。各轮样本组成不同，修前修后应在同一行比较。新增检查之前的空白项不代表通过。

| 轮 | 快照 | 场次 | 事件 | 片段 | 本轮观察与修正 |
|---|---|---:|---:|---:|---|
| [1](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52250991976) | [4e48759b](https://github.com/7ygv6521/footballgamehuihe/commit/4e48759bf80cf4e948143c9c153ecda66e86eadb) | 16 | 4,197 | 307 | 按引擎结果区分射偏、封堵、扑出、抱住及重开。原先 117 段无法生成，余下 190 段有 67 段假抱球。修后 307 段全部生成，这两类错误均为 0。新增的漏拍问题转到镜头轮处理。 |
| [2](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52251368025) | [cf98cda9](https://github.com/7ygv6521/footballgamehuihe/commit/cf98cda9ed04adba74453c16e3a4432c477f0e0e) | 16 | 4,195 | 313 | 切开重开前后的插值区间，防止球员从球门冲回中圈。重开首帧开球人离中点超过 1 米的情况从 6 次降到 0，超 10 米/秒的球员采样从 259 降到 0。 |
| [3](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52251659552) | [e3632e82](https://github.com/7ygv6521/footballgamehuihe/commit/e3632e82cc4b1e6fd653f20223684afe63822f30) | 16 | 4,221 | 302 | 按三维路程分配折射与反弹的时间。球速超 35 米/秒的采样从 169 降到 43。还有 7 段，继续追查空中球。 |
| [4](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52252162517) | [45e1ca70](https://github.com/7ygv6521/footballgamehuihe/commit/45e1ca7068785e668ea71b814df2408ae45060e9) | 16 | 4,174 | 296 | 用引擎的实际争顶结果分开头球与没碰到球的争顶。纠正 22 次错误脚踢和 49 次虚构触球，本批超速采样从 40 降到 0。样本 108 的事件 95 可在第 6 段看。 |
| [5](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52252406463) | [c7b667c6](https://github.com/7ygv6521/footballgamehuihe/commit/c7b667c63de1a56c94fccc262cbd7d8288270df4) | 16 | 4,243 | 307 | 按每次射门选回放的方位、距离与镜头。三个回放机位合计球出画从 3,338 帧次降到 0，门柱挡球从 481 降到 2。另有 5 段取景太广。 |
| [6](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52252808651) | [62f04952](https://github.com/7ygv6521/footballgamehuihe/commit/62f04952604859dbf6597ebb622fb8ed6c9a4380) | 16 | 4,140 | 306 | 把长开球的跟拍和上一段进球分开，调整接球人附近的画幅。重开球出画从 102 帧次降到 0，主角过于靠边从 555 降到 0，最大回放视角由 93.91° 收到 55°。 |
| [7](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52253234485) | [c02b817e](https://github.com/7ygv6521/footballgamehuihe/commit/c02b817edb96f0ae715165a2d0470e74295c637d) | 16 | 4,225 | 304 | 预先平滑推拉，给长传预留空间，重开锁在中圈。主机位最大垂直视角从 103.18° 收到 50°，每 1/30 秒突变超过 1.2° 的次数从 46 降到 1。 |
| [8](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52253600816) | [3bff9384](https://github.com/7ygv6521/footballgamehuihe/commit/3bff9384aea3e081909e21fde97412b58884fb12) | 16 | 4,145 | 295 | 交叉跑动提前错肩，保护触球人的位置。两人中心相距不足 36 厘米的采样从 593 降到 73，不足 16 厘米从 211 降到 5。 |
| [9](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52254044552) | [172928db](https://github.com/7ygv6521/footballgamehuihe/commit/172928dbe1ef687c657210ca7637b4a655e1e36e) | 16 | 4,279 | 299 | 给开头已相遇的人留侧移空间，缩小触球前后的锁定范围。小于 16 厘米从 9 降到 0，小于 36 厘米从 64 降到 17，集中在同一对球员。门柱遮挡仍有 1 帧次。 |
| [10](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52254520783) | [30b686c2](https://github.com/7ygv6521/footballgamehuihe/commit/30b686c2fac4d10fba144db6b68d1f94ec04d11d) | 88 | 23,362 | 1,646 | 把门将扑出动作对齐手套接触，再让球偏转。152 次扑出从全部缺少明确接触时刻到全部通过校验。中心距离过近的采样从 25 降到 8，仍有 4 帧次门柱遮挡，1 帧次焦点太靠边。追加下列复测。 |
| [10b](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52255511698) | [b0fa61ea](https://github.com/7ygv6521/footballgamehuihe/commit/b0fa61eac28667320058e191efb28adf7d90ff51) | 88 | 23,362 | 1,646 | 10b · 用第一次过线的位置重建入网点。8 次误用出界终点和 7 次让失球方庆祝的问题归零，焦点靠边归零。新增检查发现门将踢球时有 5 次鞋球错位，球超速 1 帧次。 |
| [10c](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52256272055) | [17ceedfc](https://github.com/7ygv6521/footballgamehuihe/commit/17ceedfcc1513709a3461ae1debe8b296242dac9) | 88 | 23,362 | 1,646 | 10c · 门将出脚时松开扑救准备姿势。门前解围后意外丢球取实际折射路径。5 次鞋球错位、球速异常与最后 1 帧次门柱遮挡归零。比赛 257 的事件 42 仍有 3 帧次两人中心小于 36 厘米。 |
| [10d](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52257015222) | [98dd51b0](https://github.com/7ygv6521/footballgamehuihe/commit/98dd51b0a75a89030c7ef0b34133010d6c67a448) | 88 | 23,362 | 1,646 | 10d · 逐段计算冲刺时有多少余力能提前侧移，保留持球者的路线。比赛 257 的 3 帧次贴身穿插消失，全批中心间距小于 36 厘米的采样为 0。回看第 10 段时发现头球的等待时间随进攻方向改变。 |
| [10e](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52257821358) | [5cec5826](https://github.com/7ygv6521/footballgamehuihe/commit/5cec5826eeb5431cde1a2fd63dd91e9256f8119f) | 88 | 23,362 | 1,646 | 10e · 对所有头球做换边对照。原本 132 次都随方向改变时间，最严重相差 11.532 秒。球员和球统一坐标后，时间差超过 1 毫秒的为 0。恢复正常节奏后，比赛 264 的事件 46 又出现 3 帧次过近，其中 1 帧次前锋与门将重合。 |
| [10f](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52258895126) | [0cc0f070](https://github.com/7ygv6521/footballgamehuihe/commit/0cc0f0703fc2467e0235b6991758d18fde0c827d) | 88 | 23,362 | 1,646 | 10f · 近门头球被抱住时给门将的躯干与手套各留空间，按调整后的身体位置求接球点。比赛 264 原先 3 帧次间距不足、1 帧次完全重合，复测都为 0，比分保持 5–4。 |

## 最后一批 88 场

共 23,362 个事件，560,688 组原引擎位置样本，1,646 个片段。按实际结局拆分为 320 个进球、563 次抱住、152 次扑出、257 次封堵、64 次出界、288 次没有形成实际射门的争顶和 2 次越位。所有片段都完成编译和检查。本批检查覆盖 678,497 个转播采样、5,058 个脚部接触、132 次头球及 152 次扑出。

监测范围内没有编译报错、结果错配、虚假抱球、头球误用脚踢、接触点超出设定区间或回放时间错位。所有 132 次头球逐一做了正反方向的对照。镜像输入只用作几何检查，未计入场数。

| 检查项 | 最后一批测量值 | 判定范围 |
|---|---:|---|
| 主机位球员最高采样速度 | 9.625 米/秒 | 大于 10 记异常 |
| 主机位最高采样球速 | 33.005 米/秒 | 大于 35 记异常 |
| 主机位相邻时刻最大视角变化 | 1.142° | 每 1/30 秒大于 1.2° 记异常 |
| 主机位与回放最大垂直视角 | 50° 和 55° | 分别高于 60° 和 72° 记异常 |
| 终结前两人中心小于 36 厘米 | 0 个采样 | 转播主机位，终结前，按 30 Hz 检查 |
| 换边后头球时刻或终结时刻相差超过 1 毫秒 | 0 段 | 逐一反向重建 132 次头球 |

这些数值是工程检查的报警线，用于发现可疑片段，不能代表真实足球的能力上限。

## 画面和操作

[最终版测试截图](https://github.com/7ygv6521/footballgamehuihe/tree/bb0aadb53aeaa94b4e495f4b68869ed385299b53/qa)由本地 Chrome 渲染留档。线上版有 9 段进球，其中 7 段带有原记录的中圈重新开球。其余展示两次扑出、两次封堵、两次抱住、一次出界。

- 按 [F 定格第 1 段射门](https://7ygv6521.github.io/footballgamehuihe/arena-3d-matchday/?clip=1) 后切换机位，可以核查同一只球的位置。四机位共 1,760 个共同时间点通过。浏览器按 0.05 秒抽查了 7,544 个非庆祝画面，未测到球中心出画或被受检静态结构挡住。
- [第 10 段头球扑出](https://7ygv6521.github.io/footballgamehuihe/arena-3d-matchday/?clip=10) 的来球从 5.54 秒缩到 0.52 秒。修前把翻转后的球员坐标和未翻转的足球坐标一起算距离，导致错误地按横跨球场的来球播放。修后包含回放的全段从 62.29 秒变为 13.70 秒。
- 发布记录以 60 Hz 复验。[脚本](verify-preview.mjs)检查了 4,326 个带球采样，球离带球者躯干中心的最大平面距离为 1.185 米。另查了 86 次踢、接、顶球的接触前后 0.1 毫秒，球位置变化均小于 1 厘米。

## 如何复核

1. [逐场记录](match-trials.csv)按轮次和种子列出。scoreH 和 scoreA 为引擎两侧比分，digest18 是每场按事件序列生成的 SHA-256 前 18 个十六进制字符，覆盖回合、动作、行动人、下一控球人、球与球员终点和当时比分，未覆盖所有骨骼与中间帧。字段 checked3D 是各章节相机及姿态的采样总数，kicks_and_traps 是脚部接触次数，headers 是实际头球次数。字段 flags_and_event_ids 记录修正后被标记的事件序号。各轮指标见 [JSON](match-rounds.json)。
2. 在项目根目录运行 `node broadcast/verify-trials.mjs` 核对归档。每组种子、终场比分、样本数、片段数与每次复测的摘要都必须相符。种子为 101–108、200–279。选中的 16 场在导出时再次比对全场摘要。
3. [模拟脚本](trial.mjs)、[片段提取](sequences.mjs)、[三维检查](evaluate.mjs)、[批量任务](../.github/workflows/season-trial.yml)。复现最后一批时检出最终快照，将 control 指定为对照版本，使用 Node 22 和 three@0.180.0。以下命令适用于已获取本分支历史的干净工作副本，日志可独立复核。

```sh
git worktree add --detach control 5cec5826eeb5431cde1a2fd63dd91e9256f8119f
npm install --no-save --no-package-lock three@0.180.0
export ROUND=10
for GROUP in $(seq 0 10)
do
  export GROUP
  seq 0 7 | xargs -P 4 -n 1 node broadcast/trial.mjs > "trial-$GROUP.log" || exit 1
done
node broadcast/verify-trials.mjs trial-*.log
```

## 范围与局限

所有选择、球权和赛果均来自原引擎。放大到标准球场后，步幅、让位、触球点、球网反弹、镜头和时长由呈现层重建。入网点优先使用首次通过门线的插值，原始采样不够精确时按球半径留出门柱和横梁的空间。头球与扑救校验使用骨骼上的参考点。人物模型并未进行全身碰撞检测。快速移动时仍可能出现相邻采样间的遮挡或穿插。

线上版提供的是 16 场各一段的可操作演示。Chrome 使用 SwiftShader、1152 × 648 浏览器视口及 1920 × 1080 绘制缓冲，实际设备帧率和整场连续渲染尚未验证。原有比赛引擎、战术和生涯存档均未改动。人物近景仍是风格化的程序模型，低角度偶有前后球员互相遮挡。

[原分支与本次测试版的源代码变更](https://github.com/7ygv6521/footballgamehuihe/compare/f8464792d8496a401422df20b4f5bc1399f1ddf3...0cc0f0703fc2467e0235b6991758d18fde0c827d) · [线上保留的上一版](https://7ygv6521.github.io/footballgamehuihe/arena-3d-ten/)
