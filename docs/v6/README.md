# 足球战术教练 V6.0 · 主教练办公室

[试玩 ZIP](https://github.com/7ygv6521/footballgamehuihe/actions/runs/51539025362/artifacts/17748711489) · [中文截图包](https://github.com/7ygv6521/footballgamehuihe/actions/runs/51539178909/artifacts/17747394473) · [验收记录](QA.md) · [设计与进度](PROGRESS.md) · [完整源码](https://github.com/7ygv6521/footballgamehuihe/archive/refs/heads/preview/v6.0-career.zip)

![主教练办公室](office.jpg)

本次从 [V5.68](https://github.com/7ygv6521/footballgamehuihe/tree/preview/v5.68-career) 独立开发。正式入口和旧分支没有改动。

## 试玩路线

1. 解压后用桌面 Chrome 或 Edge 打开 Football-V6.0.html。首次选一个空档，填写教练名、世界设定和执教球队。教练始终带领这家俱乐部。
2. 在办公室选择董事会目标，推进到比赛日。球队页点球员可查看属性、交换号码、把储备球员调入比赛名单。战术页可选择原有阵型和打法、安排首发。
3. 点击执教本场可亲自带队。交给助教会自动完成整轮。已完成的比赛独立保存，停止计算后可以接着完成剩余场次。助教使用比赛引擎，整轮演算需要等待。中途退出手动比赛回到赛前。
4. 收件箱包括比赛结果、停赛、赞助决策和赛季评价。办公室和履历提示首次荣誉可选的成长。联赛第 18 轮后还有杯赛决赛，完成后才能进入新赛季。
5. 在存档页导出 JSON，转移到另一台电脑或新版包时再导入。三个档位都支持独立生涯。旧存储位置可识别 V5.66 至 V5.68 的生涯并复制到空档。浏览器可能隔离不同路径下的离线文件，旧版不会自动跨设备同步。

## 自主决定

- 开档从 2026 年 8 月 1 日开始。8 月 8 日首轮，沿用 18 轮主客场联赛及第 2、6、12、18 轮后 3 天的杯赛，休赛期跳至次年 8 月。跳过没有管理决定的日期。
- 十队 230 名球员、10 名主教练，世界独立保存。经典模式原 160 名出场候选保持能力和偏好，各队新增 7 名储备。随机模式用世界种子分配强弱和个体能力差异，精神保持原有分布。种子用于建档和杯赛抽签，不保证每次比赛比分一致。
- 球衣号是注册席位。每队 1–16 号组成单场名单，其余人作为储备。通过交换号码调整名单，门将对门将。体能、停赛、球员履历跟随永久身份。沿用现有头像图集，所以不同人可能共享头像。示例出生日期按原始年龄折算到 1 月 1 日，暂未启用老化或退役。
- 开季各队 3000 万起始资金。每轮获得联赛分成 78 万，主场门票 85 万，每个联赛周结算一次球员工资。杯赛晋级、联赛排名和董事会目标另发奖金。前半程提供固定 180 万或每场联赛胜利 35 万的赞助合同。资金跨季保留，暂不开放购买球员。
- 电脑俱乐部按开季强弱和财务选目标，按胜场和资金选赞助。赛前优先填补停赛空缺，结合体能和能力决定是否调入储备队员。原有 AI 教练继续负责单场部署和临场调整。俱乐部层面的选择可能改变上场人选。
- 比赛使用世界名单的副本。总进球按记录中进球动作的球员统计，助攻采用最后一次直接传给射手、期间没有其他人控球的简化口径。历史保存最终排名、赛果、球员所在队及数据和当季收支余额，不长期保存每个动画帧。
- 旧档没有记录的个人数据和收入从迁移后开始累计。V5.68 的教练成长、已选奖励、待领金额、纪律、体能和比赛结果继续保留。

## 当前边界

本期完成生涯框架。合同记录雇主、职业和薪资，未开放实际转会、续约、租借和自由球员。设施和职员是预留字段，完整训练、伤病、青训、更衣室和外部事件以后接入。收件箱目前以赛季为单位。离线包使用本机存储，建议定期导出。
## 开发复现

使用 Node 22 和完整源码（含 public 下的历史动画资源）。下列命令适用于没有安装依赖的独立检出目录。

```sh
npm install --prefix .coach-build --no-audit --no-fund esbuild@0.28.2 puppeteer-core@24.15.0 jsdom@26.1.0
ln -s "$PWD/.coach-build/node_modules" node_modules
node scripts/build-game.mjs
node scripts/coach-offline.mjs
node scripts/v6-world-check.mjs
node scripts/manager-check.mjs
node scripts/coach-lineup-check.mjs
node scripts/v6-chrome.mjs
node scripts/v6-manual.mjs
node scripts/coach-dom-check.mjs
```

浏览器验收默认使用 Linux 下的 /usr/bin/google-chrome。网页入口为 public/game-v6-0-career/start.html，离线构建输出在 coach-preview。默认入口未替换。若 GitHub 构建产物到期，使用本分支的 V6 verification 工作流重新运行即可。

回滚时保留本版 JSON 导出，切回 [V5.68 分支](https://github.com/7ygv6521/footballgamehuihe/tree/preview/v5.68-career) 和原版存档。不要向旧版导入 V6 生涯。
