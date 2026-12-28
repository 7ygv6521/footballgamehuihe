# V6.0 实时比赛 · 动画工作区

这个分支的目标是让观众从比赛画面直接读懂下一脚。请从 six/REVIEW.md 开始。游戏使用独立连续时间引擎，比赛和显示分开，不依赖战棋版的行动槽、格子和补位名额。V5 生涯存档与 V8.1 网页构建请单独保存。不能用这个分支覆盖它们。

## 回看和定位

- 先用最新 Chrome 或 Edge 打开 Matchday.html。允许本地 WebGL 2。也可以在打包后的 dist 下执行 python3 -m http.server 8153，打开 http://127.0.0.1:8153/arena-live/ 。
- ?match=1 到 4 是上下半场各 240 秒的演示比赛。?match=5 是 90 分钟。?match=2&t=154.25 按转播轴跳转。?match=1&goal=1 定位首球。另可加 &seed=指定整数 重算该阵型。空格暂停，左右方向键跳 5 秒，逗号和句号逐帧，R 慢放。
- 逐轮索引给出起始及修复版本、完整比赛的审看画面和重点慢放对照。每一格左上角的数字是转播秒数。整场审看图按每秒一帧展开，含终场。动作细节按索引标明的时间和频率另取。以 ui 开头的 JPG 是带操作栏和字幕的浏览器截图。其余 WebGL 画布不含 DOM 记分条，整场小图关闭实时阴影，保留球员脚下接触阴影。请用原始浏览器回放检查流畅性、清晰度、界面遮挡。取帧图无法证明每一帧都没有问题。
- 推荐先复看第 1 场 33～45 秒，第 2 场 53～71 秒、153～159 秒，第 3 场 331～338 秒。第 4 场可留作独立检验。

## 代码入口

- menu.mjs 选定种子和阵型。worker.mjs 后台计算。world.mjs 定义球员、场地、运动和 0.02 秒的固定步长。onball.mjs、support.mjs、defense.mjs、contest.mjs、rules.mjs 处理比赛中的行动、跑位、球权和规则。
- tape.mjs 记录比赛和时间戳，重采样位置、动作和事件。players.js 负责 Three.js 骨骼和动作。live.js 管理转播、摄像机、回放和界面，index.html 定义按键与视觉样式。场地依赖 broadcast/field.js。
- 比赛结果由引擎确定。相机、骨骼和回放不能重新掷骰子。用固定种子在相同秒数前后对比，同一帧来回跳转须可重现。
- check3d.mjs 是辅助回归，能检测一部分异常，不能替代观赛。screen.mjs 与 film.mjs 通过真实网页的 liveTest 取得 WebGL 画面。不要提交 token、用户存档、node_modules 或临时浏览器凭据。

## 交接说明

- 整场审看使用 8 分钟短赛，每份含 0 至 480 秒。各版本分别重放，部分场次沿用种子来核对同一球。并行审看各场后再决定下一轮修改。按整秒展开会跳过很短的接触、自动慢放和网页过渡，所以另附指定时刻连续帧、浏览器截图、离线回放。没有将 90 分钟的跳转测试当成整场观赛。
- 历史版本请在回放包中先打开 Index.html。一个版本的三个按钮对应三组阵型，括号里的种子决定该场比赛。同一轮的额外特写可能用了另一组种子，点对应秒数。08 是发现会改变后续比赛的试验，使用 08b 复核修复。第 6 轮构建失败的初次尝试没有可用画面，仅提供 06b。
- 画面证据包中按版本号查 qa/1、qa/2、qa/3。s0.jpg 到 s4.jpg 每行按从左到右阅读。info.json 记录渲染设备、种子及比分。events.json 由当时版本重建，记录动作时间与位置，positions.csv 是每秒快照。红衣队员引擎编号为 101 到 111。片段索引每条依次为场次、起始秒、采样频率、帧数、跟踪球员、取景放大倍数、文件名、列数、另用种子、慢放机位。没有指定种子或为 0 时用 menu.mjs 对应场次的原始种子。
- 旧 README 和 VALIDATION 的链接指向开工前预览。新版本以本包为准。长期保留的资料以本地归档为准，GitHub Actions 缓存文件可能到期。
- 第 11～15 轮新增可定位片段。?match=1&seed=5201&t=50.4 看白 5 红牌与重开，?match=2&seed=5212&t=440.7 看远侧界外球，?match=3&seed=5213&t=442.8 看角球和第二张牌。?match=2&seed=5232&t=286.9 是封堵、中柱和补射。?match=3&seed=5233&t=212 看越位。固定种子、阵型、比赛长度、代码版本才能复现。
- 红牌判罚不用等镜头，出示期间保留场上模型，到重开镜头才移除。界外球在转播中从持球准备开始，调整离手前的球高和持球人的站位，离手时使用记录的出球点。头球迎球、张臂和举牌只影响转播。
- 第 25～30 轮的复看入口包括 ?match=3&seed=5283&t=116.8 看门将漏球，?match=3&seed=5263&t=373.8 看任意球人墙与折射，?match=2&seed=5262&t=182.4 看近柱扑出，?match=1&seed=5301&t=36.3 看越位后的换脚与举手，?match=2&t=69 看庆祝。转播秒数和比赛钟在长赛中可能不同。
- 阅读交接材料时先看 six/LOCAL.md。02 的 Source 是可独立构建的 V6 工作目录，01 是包含其余工程与素材的分支快照。07 的历史回放只收录有可复查画面的版本，含对照用的未采用版本。09 为各次视觉审看时的源码和工作流。旧页面入口不是本轮发布地址。
- 21～26 为六段便于查看的浏览器录制，场次依次为 1、2、3、2、3、3，种子依次为 5102、5126、5113、5232、5253、5263。它们附带时间轴，便于找出何时进入慢放。界面和比赛本体仍从代码绘制。文件名中的 Match4～Match6 是片段编号，与菜单中的第 4、5 场无关。
- 整场审看图、特写和事件位置档案分在 11～17。不要仅凭进球、抢断数量验收动作。多角度都可以出现短暂的自然遮挡。画面为程序化建模和骨骼动画，不能保证任何角度、任意随机种子都不存在穿插或滑步。离线构建成功也不能证明每台机器都达到同一帧率。

## 第 1 轮

原版第 1 场 43.75 秒、第 2 场 72 秒进球者被前景挡住。第 2 场 153～159 秒切近侧传球时反复缩放。第 3 场 331.56 秒补射准备动作被后续停球提前打断。两场失球时守门员直立，横移却向前跨。

按整段视线挑庆祝机位。宽镜头保留内场和门柱，减缓跟拍。出脚侧跟随同一次触球，近邻动作混合。门将按运动方向垫步，来不及救球时也会做出反应。

首次复看发现新镜头被近侧顶棚挡住，未放行。01b 仅在 V6 打开近侧转播机位，三场均重看。第 1 场 101～103 秒、第 2 场 155.75 和 309 秒、第 3 场 59.6～61.1 秒遮挡消失。庆祝时进球者可见，9 号出球及连续补射不再换腿。

复看后发现 第 1 场 41.53 秒和第 3 场 334.68～335.18 秒，门将像就地侧倒，腿收在身下、手指向空中。

 - start · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/baf1194e19e703317c580b0b166ffeb5cac6a8c9) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/b38a28bd74b4f4b2ee16094bf346e8f5c32fbcf6/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52315624309)
 - 01 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/cbd0cd9225bec72be68aa9be2a8b746c05dd5470) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/7d840790f34ef8246cecbe3bbe31cd996daa9dc5/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52317173951)
 - 01b · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/185249e60d847f16039b8e5f17f2c56b46d21dc9) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/9d616d2a4ebfb056fbcd9b9ec571fdb2645bc1ea/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52317748809)

## 第 2 轮

第 1 场 41.53 秒、第 3 场 334.68 秒门将只在原地转体，手臂错向，双腿蜷着。

扑救根据来球高度与门将来得及伸展的距离移动重心。手臂沿侧扑方向伸，脚向另一侧拖，触地后延迟回身。没有改变触球、得分和扑救结算。

三场全程复看。41.53～41.93 秒和 334.78～335.38 秒有完整侧扑、伸展和落地。第 2 场 55.157 秒球碰到手套，随后在转播投影中经过头部轮廓。球弹至头部轮廓时实际高度不到一米。第 3 场 332.14 秒补射被左侧球员伸脚化解。

复看后发现 第 1 场 41.33～41.43 秒离地突然，335.48～335.78 秒门将像整块翻起。第 3 场 331.84～332.24 秒贴身防守者面对射门身体太直。

 - 01b · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/185249e60d847f16039b8e5f17f2c56b46d21dc9) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/9d616d2a4ebfb056fbcd9b9ec571fdb2645bc1ea/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52317748809)
 - 02 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/ddbb44d05a43219f50df7c7d6d575af4963afb5a) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/e9e5e745dca0ae474496f8aaf605991fddb952a8/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52318368738)

## 第 3 轮

蹬地阶段偏短，起身缺少上肢支撑。近距离对手对射门准备动作无反应。

延长蹬腿，加入撑臂、收膝、屈髋。只让看得见射手且靠近的球员做护身动作，实际能否阻挡由引擎决定。

第 1 场 41.313～41.563 秒能看出先蹬后扑，第 3 场 332.05 秒后卫侧身收臂、335.52 秒门将收膝。第二场换用 5171，全程看完。

复看后发现 第 3 场 335.35～335.52 秒近侧手套消失，红 10 背身截球看似碰巧。5171 第 333～382 秒中场看不出争抢和球权变化。

 - 02 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/ddbb44d05a43219f50df7c7d6d575af4963afb5a) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/e9e5e745dca0ae474496f8aaf605991fddb952a8/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52318368738)
 - 03 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/45332388016788cb4fa633fea9c6e21c564f7d78) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/166ac7c8a9baf3d070e4df644ed3355d6de4e3f6/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52319059485)

## 第 4 轮

5113 第335秒门将撑地时手套有几帧隐进草坪。第332秒背身挡球后，脚和转头反应不清楚。5171 第333～382秒远侧中场很难区分抢球双方。

抬起撑地手掌，背身挡球后收脚找球。远侧中场平滑缩小视野。

看过5178、5171、5113的整场时间序列。335.15～335.83秒手套可辨。332.16秒红10后脚挡球后转向。原5102门将未见手臂伸长。

复看后发现 拉近后5171 第348、367秒和5178 第389秒，贴身时仍看不出球归谁。5113 第336～338秒白10庆祝没有明显队友跟进。

 - 03 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/45332388016788cb4fa633fea9c6e21c564f7d78) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/166ac7c8a9baf3d070e4df644ed3355d6de4e3f6/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52319059485)
 - 04 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/cd141c711301882e5c206be4d5c09861ce80e0ef) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/d2c92d0defc60346574fc7c7d03fd0edb8f9ee1c/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52319766025)

## 第 5 轮

围抢中看不出球权归属，进球后近景拍不到跟进的队友。

只给实际持球者显示随队色变化的标记。依据可见队友选择庆祝角度。初版发现原网页会叠加箭头，补修清除旧标记，加入带界面的复核，抬高远侧镜位，错开队友抬手。

两版都审看三场。5171 第366.7秒白2带球，367.2秒已是红8。5178 第389秒两人贴身可分辨，5113 第337秒可见白队同伴跟跑，手势有别。贴身瞬间脚可能挡球。

复看后发现 第389秒拦截字幕被接球覆盖，地图压在球员上，失球后的后卫像在集体待机。

 - 04 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/cd141c711301882e5c206be4d5c09861ce80e0ef) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/d2c92d0defc60346574fc7c7d03fd0edb8f9ee1c/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52319766025)
 - 05 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/71ef04dc4e067fbc0132256e330b952909c3be68) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/f0981b9a34a9e2df8bc7c407c827a20be3db8f00/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52320593639)
 - 05b · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/20d252ea8509c9f6fb5f0bfa8c752b02131e430e) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/943695070633b89dc2f571a64486b0060e5af063/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52321138776)

## 第 6 轮

红5拦截被标成接球，信息条压住庆祝者的脚，地图盖住无球跑位。三段丢球的球员站姿近乎一致。

保留拦截等动作的语义，按跑位和球位置渐隐地图，进球条移至左下，增加垂头、叹气和摊手。第一版 20b7132 骨骼变量同名导致无法启动，修正后重做全场。

5181、5182、5113三场已审看。补看5178 第389.37秒已显示拦截，地图后能看见人。5113 第337.55秒进球者脚无遮挡，红队站姿已有差别。

复看后发现 红色看台仍在为白队进球举手，两段不同进球都是同一姿势。5102 跟跑动作同步，5126 丢球者在原地不挪步。5182 第426～430秒拥挤需复查。

 - 05b · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/20d252ea8509c9f6fb5f0bfa8c752b02131e430e) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/943695070633b89dc2f571a64486b0060e5af063/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52321138776)
 - 06b · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/98c8db96ef5d13a331ba40459cbdfcbf67841444) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/4c4b911e280bcdfcf2eca044e30c1867bdf1acba/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52321966553)

## 第 7 轮

红色看台在白队进球后整片举手，丢球队员虽低头仍过于僵硬，跟进者动作重合。

按进球队分别控制两片看台的欢呼与旗帜。失球时部分人走回中场，跟跑速度有别，进球者加了手势变化。

三场整场审看，5126 第71.47秒红区举手，5113 第337.58秒红区已沉静、蓝区举手。5181 第413.6秒后卫已散开。

复看后发现 5182 第427.30秒是犯规，两名球员直到428.33秒仍贴住，容易看成卡住。慢镜头入网在缩图上不清楚，还要核对大图。相近进球庆祝姿势仍会重复。

 - 06b · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/98c8db96ef5d13a331ba40459cbdfcbf67841444) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/4c4b911e280bcdfcf2eca044e30c1867bdf1acba/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52321966553)
 - 07 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/08954f13dd76a9ef8a9e4cec00c307a7996facca) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/9b84dee05715639a336268217849ab2d8b534902/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52322710602)

## 第 8 轮

第427.3秒犯规后挤成一团，滑铲后被铲者缺少失衡反应。

加入失衡、退步和摊手。初版08把退步写进实际站位，5182 和5113同一时刻变成不同比赛，5102少了一球。作废，撤回计算改动，移至哨响后表现层。增加四组时间回归。

补修后重看5102、5182、5191。37.19～38.36秒可看清滑铲、前倾、站稳与分离。427.3秒犯规复现。5102 恢复两球，5113 恢复335.02秒进球。慢放不再同时显示两种速度。

复看后发现 近侧广告背面出现镜像字。贴身标记会压到对手头上。慢放显示的球员是封堵者，看台与庆祝者一样清楚。

 - 07 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/08954f13dd76a9ef8a9e4cec00c307a7996facca) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/9b84dee05715639a336268217849ab2d8b534902/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52322710602)
 - 08 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/21ed71908b11755ac68af4350a6802a5f5877aa2) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/cf82f3793c5f4d0b2d5bb12e25a2437e41f943d0/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52323325946)
 - 08b · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/360f30582b5818a0e6ef5db369067f17af7b548d) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/d32c2f3f5161d8ef720019dc3c13b1d63c583a5f/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52323900509)

## 第 9 轮

进球回放显示封堵者，近侧广告反字，箭头遮头。庆祝近景人群纹理过亮。

进球回放锁定进球者和进球后比分。广告背面单独着色，标记避开其他人。近景虚化看台。进球后的回走使用球员副本，恢复原始计算文件。

三场全看。第427.19秒广告牌背面无反字。第335.225秒门线后能看到球和白10陆锋的信息。43.6秒庆祝球员清楚，后方看台柔化。

复看后发现 慢放只用一个角度，白球和白网容易混，网底后角被扯动。贴身正对时标记仍容易指错人。

 - 08b · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/360f30582b5818a0e6ef5db369067f17af7b548d) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/d32c2f3f5161d8ef720019dc3c13b1d63c583a5f/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52323900509)
 - 09 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/e6a86aa7c5f6d7dc1a965fcdecb1fcc20bc3d5b5) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/4ec13dcc274abefe3c82d0ddf9e4f4fdfd3f4e20/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52324547430)

## 第 10 轮

慢放沿用单一机位，门网下缘也会被整片带起。首次三机试放中第 2 场 69.86 秒门将从左边框消失。

庆祝后依次从禁区侧、射手身后、门侧后方播同一次射门，最后接回中圈。调整每个机位的取景，门后广告改深色，网底固定、冲击按落点传播。

三场各 481 张连续时间采样及进球特写。第 2 场 69.87 秒扑空和入网同屏，第 3 场 335.225 秒网底贴地。另核查四场五球的播放顺序。

复看后发现 第 1 场第二个球 191.257～191.368 秒，侧面低机位正好让前景后卫挡住起脚。

 - 09 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/e6a86aa7c5f6d7dc1a965fcdecb1fcc20bc3d5b5) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/4ec13dcc274abefe3c82d0ddf9e4f4fdfd3f4e20/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52324547430)
 - 10 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/79253775e3c5c97c67695723db1421d808e62263) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/c45136d1315df1483346add9f1e83a409c998f68/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52325139687)
 - 10b · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/5aff989059a6aab8cb1e5c380d36961ee13aa40d) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/5d9fb66ba84271c52aff9bd12d91ebb9cdaa24c9/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52325734346)

## 第 11 轮

191.34 秒起脚被遮。不同回放机位在历史索引中会生成重复的跳转。

根据出脚前后的六个位置选定整段侧机位，避免越过转播轴。合并重复链接。

5201、5202、5203 各看 481 帧，另看五个进球。191.34 秒红 7 与射手之间能辨认球了。69.3 秒个别脚部仍有瞬时重叠，能看到球飞出。5202 在 8 分钟里未射门，保留真实比赛。

复看后发现 第二场 54.313 秒红 10 头部碰球，双腿保持跑步跨步，第三场 332.20 秒背身截球时三角标记偏早。

 - 10b · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/5aff989059a6aab8cb1e5c380d36961ee13aa40d) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/5d9fb66ba84271c52aff9bd12d91ebb9cdaa24c9/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52325734346)
 - 11 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/762e9671ba0ff3095f0527aeb6f2551e6373607b) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/51010267ae5bd17f1b869d6de593309df67e7b8a/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52326579852)

## 第 12 轮

红 10 顶球时保持跨步，背身停球的球权指示过早。

屈膝后按来球高度起跳或俯身，收腿、摆臂、落地缓冲。连续控球约 0.1 秒才显示标记。

三场各 481 帧。54.17～54.49 秒红 10 起跳落地，白 6 顶界外球触点可见。332.198 秒已不提前标示控球。

复看后发现 5201 白 5 在第 51 秒被罚下时消失，焦点错指白 1。97.88、41.08 秒两次争顶像球砸后脑。另查第 3 场 444 秒角球的脚下取景和红 10 恢复跑步。

 - 11 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/762e9671ba0ff3095f0527aeb6f2551e6373607b) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/51010267ae5bd17f1b869d6de593309df67e7b8a/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52326579852)
 - 12 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/8458588d0b2fc8d1cc8e6bb2076ea543b19fcd0b) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/af3441d8c3027bf58da96140d6dc8944035a2ecb/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52327336270)

## 第 13 轮

红牌时人立即消失，背后来球时头肩仍朝前。

转播保留被罚者到重开切镜，焦点跟被罚者。争顶按来球侧提前转肩，触球后缓慢回正。

三场 481 帧各一份。51.58 秒白 5 罗野仍在现场，红牌归属正确。两次背面来球转肩后用前额迎球。54.67 秒后膝低但没有碰地。

复看后发现 443.97 秒进度条遮住角球主罚者的脚。5212 第 116 秒界外球面朝场外。两人重叠时红牌归属仍难一眼看清。门将红牌分支还有换装范围问题。

 - 12 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/8458588d0b2fc8d1cc8e6bb2076ea543b19fcd0b) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/af3441d8c3027bf58da96140d6dc8944035a2ecb/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52327336270)
 - 13 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/6023023f06645f438fb5136432756741a7289a13) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/4bd9cfb52bc94911abcb63159359083f2f1e84e7/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52327910053)

## 第 14 轮

界外球朝场外，近侧角球被播放栏挤住。红牌信息只出现在左下角，门将被罚时会连带改变另一队门将球衣。

界外球先站在线外，主罚角球后镜头暂留踢球人，牌面指向犯规者。限制门将换装对象。

三场各 481 帧。86.32、443.97 秒能看清角旗、主罚人到禁区。白 5 和红 6 身上牌色与姓名条一致。

复看后发现 远侧 441.718～441.949 秒举球双脚离地。43.226 秒等斜掷时球员始终正对边线。角旗附近外露护栏。

 - 13 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/6023023f06645f438fb5136432756741a7289a13) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/4bd9cfb52bc94911abcb63159359083f2f1e84e7/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52327910053)
 - 14 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/73c1bc161e15b33c8ed0e2490604c780fa23d430) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/2fc05e0a05057a90bdda9458acedf9be17b745b7/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52328516587)

## 第 15 轮

界外球举球带起脚、出手方向不对。修复后回查发现 355 秒白 11 跳了半步，掷球者放下手臂过快。

从胸前把球带过头，出手保持真实球路。双脚踏地，锁骨和肩臂随动，掷完迈回场内，补齐整周期后交还跑步动作。把护栏收至广告边界。

两版分别复核三场 481 帧。远侧黄鞋未离地，近侧斜掷甩臂方向一致。354.987 到 355.014 秒在同一条腿上接续。

复看后发现 5232 的补射回放漏掉 289.08 秒中柱。5233 越位后主镜头 213.468 到 213.53 秒有站位跳变。第 1 场 66.537 秒随摆腿和后卫投影重叠。

 - 14 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/73c1bc161e15b33c8ed0e2490604c780fa23d430) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/2fc05e0a05057a90bdda9458acedf9be17b745b7/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52328516587)
 - 15 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/de9c4fc87fe6d57d31c52f2b8d9317b942f02d88) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/551a99118cd769e86de7aae4e8443a87ba432cc0/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52329190360)
 - 15b · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/610c90d2bf1a78f69cfb7e99a409219bb54df055) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/588a275ed6f3a6710ea92de6db8bc0c16dd5785e/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52329862106)

## 第 16 轮

补射前看不到封堵、中柱。越位后同一画面里的球员位置突变。

连射第一机位从上一次射门开始，前段按 0.85 倍速，补射回到半速。越位哨后先给球员一个反应镜头，切回全场再发任意球。

三场各 481 帧。287.33～291.58 秒完整看到第一次起脚、中柱、追球补射。越位切镜在重置站位前，另拍白 8 的 66.536 秒随摆，鞋和大腿有间距。

复看后发现 第一场越位特写背向镜头且两人重叠。290.975～291.1 秒门将在落地前出框。289.08 秒球似乎有些嵌进门柱。

 - 15b · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/610c90d2bf1a78f69cfb7e99a409219bb54df055) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/588a275ed6f3a6710ea92de6db8bc0c16dd5785e/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52329862106)
 - 16 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/ac9ac0a7b894ce01d2e786bd3a89f73660998593) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/72c87b7b6227ef67e95212c14035402863cc30c6/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52330427812)

## 第 17 轮

越位特写从背后拍到被挡住的球员。补射第二机位太急，初修的 17 版中射手反而挡住门将。

越位前先根据前后景位置挑一个固定方向。急角度射门比较四组肩后机位，给门将落地留足空间。

两次均看三场 481 帧。17b 的 291.02 秒能看到射手、扑救和球，越位特写的球留在进度条上方。

复看后发现 放大后确定 289.079 和 450.033 秒中柱时球体进入立柱。449.71～449.92 秒扑救门将躺着转身。越位特写发型后部过方、球衣细纹断续。

 - 16 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/ac9ac0a7b894ce01d2e786bd3a89f73660998593) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/72c87b7b6227ef67e95212c14035402863cc30c6/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52330427812)
 - 17 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/a2de8abd243d8fcb631e098ee4acf727537ab314) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/ca3ae9e0fa928f935d15ca748075b567c7efd750/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52331027727)
 - 17b · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/9f7f00d4ca67a43999a3d00dd8b122ea52e5411b) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/d482cc07129b041cfea63a4df9671b1a84494f44/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52331521799)

## 第 18 轮

球中心与立柱发生重合，扑救者倒地跟着球转身。

已判中柱的短轨迹按球和门框半径连接，所有机位共用。门将先用同侧肩落地再转身起跑。

三场各 481 帧。两次柱边取样放大后能看到擦柱弹离，逐毫秒复算球心至柱轴最近 17.65 厘米。449.68～449.93 秒门将方向稳定，450.68 秒恢复跑步。

复看后发现 338.25 秒红 7 还在地上，338.45 秒几乎站直。450.03 秒字幕截图早于触柱，需补取触柱后字幕。

 - 17b · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/9f7f00d4ca67a43999a3d00dd8b122ea52e5411b) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/d482cc07129b041cfea63a4df9671b1a84494f44/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52331521799)
 - 18 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/39453d0ae3d9ed25dac900dc8f2757f371f54a93) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/92966b0b4e8c7e61f412a9acff17e6a92b2621d9/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52332044293)

## 第 19 轮

338.25～338.45 秒滑铲后瞬间站直。

加入撑地、屈膝、起身和被吹停时的慢起。首轮复拍 76.13 秒发现白 9 横向出脚时腿被身子遮没，第二版把髋部转向触点，同步换算局部鞋尖。

三场各复看两版。5243 的 338.197～338.911 秒红 7 收腿，5232 的 75.96～76.6 秒白 9 横铲，5241 的 213.23 秒红 6 动作可辨。450.08 秒中柱字幕正常。

复看后发现 275.25 秒红 9 转身过急。76 秒被铲的红 2 站得太稳。

 - 18 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/39453d0ae3d9ed25dac900dc8f2757f371f54a93) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/92966b0b4e8c7e61f412a9acff17e6a92b2621d9/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52332044293)
 - 19 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/3557974e8d30f67d0578ce673a94de11e67f936f) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/31398f60a2fd3b609f3ea4ad1de098ac4d06331e/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52332604966)
 - 19b · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/1eaea2bc2290d69978038d70e862e929c4402ed9) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/01c72b273151b714adfdb4c255bd7dca1b747e1a/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52333176993)

## 第 20 轮

275.25 秒红 9 追铲时转得急，76 秒红 2 被铲却站得很稳。

提前转肩，受害者抬脚、屈膝、重心移到另一侧。第一版仍会左右转身，第二版固定第一步的朝向，亮牌延后 0.235 秒。切镜前红 6 仍会闪回 0.63 米，第三版让偏移随镜头结束释放。

三次各三场。第一场 275.53 秒触点正常，白 11 先稳住再回身，38.495、38.505、38.515 秒无回弹。第二场白 9 在 76.28 秒能看到黄牌，第三场 339.28 秒正常切任意球，另测 417.62 秒切点球。

复看后发现 越位近景的条纹有断点，白 10 发型过方。背景队员哨后双臂垂直、站姿雷同。

 - 19b · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/1eaea2bc2290d69978038d70e862e929c4402ed9) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/01c72b273151b714adfdb4c255bd7dca1b747e1a/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52333176993)
 - 20 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/44857b5a0900c9f2889ed3a08c37574f7600d5b4) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/a6bb6102482dc19726a2512453abcb5fa00f2bd3/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52334027163)
 - 20b · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/72ed93ad756cb7c47d38ad775d0074a9da477c6b) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/0032f262735e54e6c1ebe5356dad284612334ae5/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52334539380)
 - 20c · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/78e8c2100eedf9c2dfa73b96ec26a453639d6ec8) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/a630ce12b62ccf809a98125d6b732e78163b831d/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52335019974)

## 第 21 轮

越位特写白 10 头发顶部像方块、胸前黑线断续。

重塑发顶弧线，胸前图案改用大块同色纹样。第一版图案下缘仍有贴片接缝，改成直接复用球衣三角面。21 的三场画面已出，Node 骨骼检查因模拟画布没有渐变接口报错，21b 补齐再验。

21b 全通过。对照 213.31 秒越位和 42.76、70.99 秒庆祝，未见细纹破面和下缘接缝。5251 的 268.44 秒能看到手套触球。

复看后发现 5253 的 418.42 秒点球缺助跑，球与门后广告相叠。庆祝镜头有肩后重叠和衣领尖，越位背景站姿相似。

 - 20c · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/78e8c2100eedf9c2dfa73b96ec26a453639d6ec8) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/a630ce12b62ccf809a98125d6b732e78163b831d/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52335019974)
 - 21 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/8edb9cb187244c62795c7af9c048b0aaa8075d53) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/b86a55d0f1004eabbc9c56e4f657738e20685252/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52335551223)
 - 21b · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/47efaa55f472be99f4a571062902952eb805b9fd) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/9442356e9f974c480d66c64667fcfd01af31d7c6/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52336092582)

## 第 22 轮

5253 点球从球边原地出脚，第二机位的射手被切出画面，球和白箭头相叠。

补助跑，抬高点球第二机位。初版实看 270.84 秒角球发现反踢，22b 改用真实离脚方向反推脚下站位。保留球心与球路，在场外留约半米角旗间隙。22c 再修正出脚之后角度跨过 180 度导致折返。

三次各三场。418.87 秒球在左柱内，射手与门将同屏。5102 红 4 在 28.335～28.38 秒平滑回转，5251 两侧角球均向场内，5252 366.95 秒短任意球可辨。

复看后发现 418.79 秒门将双手贴着头，像被球打脸。门将冲出时局部调试取景裁掉手，需要同时看球和完整身体。

 - 21b · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/47efaa55f472be99f4a571062902952eb805b9fd) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/9442356e9f974c480d66c64667fcfd01af31d7c6/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52336092582)
 - 22 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/56fb9f3999564f0e28f2b5bd798df6686244e8da) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/21a3c24f5a8ce56ef292036fd6c8b6ae1b884553/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52336649907)
 - 22b · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/42c2d1aa3aaef780045dc8b6abcf4356c26c2880) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/fe9f52b52e804e88d68253f348f36ddde2c646c2/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52337216991)
 - 22c · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/d2d9687ea5b217a6e0c5dd4076cc51ff7ed1352b) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/de21fb5b6328fece178027cab6532715e37cdf9f/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52337760725)

## 第 23 轮

418.79 秒点球门将像用额头挡球。

高而远的拨球用上侧手臂领扑。肩膀向后留出上臂和前臂长度，另一手分开准备撑地。调试裁图拉远以容纳横向伸展。

5253 418.8 秒球与伸出的手套接触，头和球分离。5262 第 179、182、186 秒上挡、侧拨和低扑有区分，三次都是角球。

复看后发现 5261 的 15.44～15.64 秒低扑双脚没入地面。5262 近柱外侧的球在投影中像入网。5263 的任意球被人墙遮挡。

 - 22c · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/d2d9687ea5b217a6e0c5dd4076cc51ff7ed1352b) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/de21fb5b6328fece178027cab6532715e37cdf9f/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52337760725)
 - 23 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/3d1c226234e696a8ec2b27eae882cb2eb4d8f9cc) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/95ff673ed8b258ca6b590d7d247ef851de6177c7/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52338286669)

## 第 24 轮

15.44～15.64 秒浅扑时双脚没入草皮。

低扑时先屈膝，踝部按世界坐标的鞋底高度落地。首版触地补偿在 15.94 秒造成 11.5 厘米抖腿，改按下压深度渐变。补上四段骨骼鞋底和毫秒步幅的检查。

复拍两版各三场。15.88～16.00 秒每 10 毫秒实看右脚不再前突，186.7 秒单膝扑救连续。

复看后发现 15.94 秒刹车仍使肩膀抖动。5283 的 117.36 秒脱手后抬起一只胳膊，头没追球。近柱白网与球重叠，越位背景仍像列队。

 - 23 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/3d1c226234e696a8ec2b27eae882cb2eb4d8f9cc) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/95ff673ed8b258ca6b590d7d247ef851de6177c7/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52338286669)
 - 24 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/21b2ed76b56dea224df7ed211d7fb8e18fa56018) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/847328ad25d4825b2ffdee1e2cf77c30c7438a1d/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52338893802)
 - 24b · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/65c649e3871b5bbda962ecd0fa4dfbb5f22ec9e7) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/f556e779853b764b422ec2527053930b78a66cab/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52339434997)

## 第 25 轮

5261 第 15.94 秒低扑后肩膀短促回弹。5283 第 117.36 秒门将没接住球，球入网以后他才回头。

平滑制动和侧倾。首轮复看确认肩膀已稳，漏球转头仍迟。补修按是否仍有支撑脚处理跟球，站立时先转头再转身，横扑倒地时保留落地撑起。

复核三场。15.84–16.115 秒头肩不再弹动。117.44 秒球已越过门将，117.54 秒开始回头，117.79 秒已向球门迈步。另一侧门将 182.938 秒拨球后转向出界方向。

复看后发现 5263 第 374.84 秒直接任意球击中人墙，后卫突然背对来球，缺少迎球反应。另有 5262 第 183 秒的侧网重叠歧义。

 - 24b · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/65c649e3871b5bbda962ecd0fa4dfbb5f22ec9e7) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/f556e779853b764b422ec2527053930b78a66cab/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52339434997)
 - 25 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/c689e97d2e47336260ce6ccbe9177d7d001ac0ec) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/c51a247184ab95cc542e4685346507ad4b9469e7/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52339946612)
 - 25b · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/ac0ae57c30a0e3ffd409922a4e2116c0f132fff7) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/7edc1edfe3074e99e26064d5f4316ad24ace7f98/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52340502526)

## 第 26 轮

5263 第 374.84 秒人墙背向来球，原机位易被白 7 挡住。

按任意球站位识别人墙，先蓄力护身，错开离地时刻。首版 5271 黄鞋 2 号有轻微滑动，26b 将起跳前的脚固定，落地提前接回跑姿。侧看折射被挡，26c 沿射门初始方向斜上方拍摄。

白 2 第 428.28–428.38 秒鞋停在白线上，428.713 秒已迈腿。5263 第 374.833 秒球靠近黄鞋后卫，374.867 秒从两人间变向，375.6 秒入网。第二机位主要看折射，助跑时球会被主罚人短暂挡住，侧面机位补足踢球过程。

复看后发现 5262 第 183.04–183.14 秒扑出的球明显偏出近柱，画面却像进了网。91 秒近侧有小地图的遮挡风险。

 - 25b · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/ac0ae57c30a0e3ffd409922a4e2116c0f132fff7) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/7edc1edfe3074e99e26064d5f4316ad24ace7f98/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52340502526)
 - 26 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/f29982085287652b2ead88761bef05337e4b2843) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/b373d403d6c9895713d26b41d91db91fa1f99259/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52341370264)
 - 26b · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/0c9b2d2e8892de39a739d8634df042a68a50346e) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/ccc457c6eb347cea16a7026e733387200089d5d4/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52341966518)
 - 26c · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/145d7b470bf83b8d6354bf27ff35ad4b63a89dfb) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/35bbd2886bb0ead1d8b663dfe0331cad50ef220c/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52342432254)

## 第 27 轮

5262 第 183 秒近柱外拨球和白网重叠，实际球在近柱外侧，未进球。

进入门前时随球的位置逐步提高主机位、拉近构图，边路及角球保持较宽画面。给白球边缘加很细的深色轮廓，近景隐去。

183.07–183.11 秒球短暂经过立柱投影，183.15 秒已清楚偏出，此前要等到 183.24 秒后。5281 第 50.14 秒撞柱和 5293 第 475.18 秒扑救能看到门将及双柱。

复看后发现 91.56 秒真实足球在小地图下看似地图圆点。第 50.14 秒封堵后中柱却只写后卫中柱。直接跳到 320.78 秒角球有短促缩放，需检查第 476.6 秒出界到角球切镜。

 - 26c · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/145d7b470bf83b8d6354bf27ff35ad4b63a89dfb) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/35bbd2886bb0ead1d8b663dfe0331cad50ef220c/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52342432254)
 - 27 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/609702014085eab28f2eb7ac77c3c62c4aeef23d) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/3e4b87b1c679bdafca78d351585b69f2942cef53/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52342935896)

## 第 28 轮

球单独经过小地图时仍会被压暗。中柱信息容易把封堵的后卫认作射手。角球首帧时间精度不同，直接跳转时抖动。

球接近地图时独立控制透明度，与镜头位置同步。中柱识别上一次真实接触，角球时间比较统一微小容差。

5262 第 91.56、291.43、403.12 秒地图均让出比赛区域。5281 第 50.14 秒显示封堵后中柱，320.78 秒角球首帧稳定。5293 第 476.6 秒为死球切镜，两段各自稳定。

复看后发现 5291 第 348.97 秒进度条横穿越位特写中的足球。5283 第 211.57 秒后排多人并脚垂臂。远端无球门将偶尔出现在左上比分条背后。

 - 27 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/609702014085eab28f2eb7ac77c3c62c4aeef23d) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/3e4b87b1c679bdafca78d351585b69f2942cef53/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52342935896)
 - 28 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/ee0d22ac5bb9ac8a28edf784f226fc1fde69f9f2) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/df0638e1bf169cbe3454256026f57d5aacc351e6/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52343518583)

## 第 29 轮

越位时进度条盖住足球，后排多人动作相同。复看 5301 第 36.84–37.28 秒，白 11 双脚不挪动，先回摆再大幅转身。

重新设置越位特写，停步时分开支撑脚，改变重心、手肘和视线。由哨响当时最近的合适后卫举手。补修让越位球员收步、交替换脚转身。

5291 两个近景都完整收进球，第一处球底离进度条约 55 像素。5301 第 36.93 秒与 37.28 秒可见抬脚换步，37.4 秒站稳。5283 的红 3 示意，白 10 摊手。

复看后发现 5233 第 213.31 秒后卫伸手超出画面。5126 第 70.99 秒红 11 庆祝时衣领翘边，左后方两名白衣队员重叠。

 - 28 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/ee0d22ac5bb9ac8a28edf784f226fc1fde69f9f2) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/df0638e1bf169cbe3454256026f57d5aacc351e6/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52343518583)
 - 29 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/5e6f776cef45e6d76d76247c9989de3891d36af6) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/4b1aa9d7b6e07313800a0735430a0cc39b014e3d/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52344121652)
 - 29b · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/525f767479d227c2775e1b7fa477a767d01d6396) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/2ddd81496c7400e03b2ee1c37b23db4b2e2e8b35/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52344807064)

## 第 30 轮

5126 第 70.99 秒红 11 号衣领翘起，后排白 9 与白 11 叠在一起。5233 第 213.31 秒越位示意手臂出画。

衣领改用球衣同一圈网格，庆祝机位兼顾不同排球员，越位反应镜头向举手人留空间。首次 1080p 复看发现低头时后脑露肤、出界仍显示带球，30b 调整发网与底色，出界按实际事件标注。30c 双臂高举后错开收臂，露出脸部。复看发现双掌平摊，30d 用指关节收拳、屈肘，双臂跟随步态摆动。

5102 第 43.16～44.41 秒先单臂收至胸前，再双臂交替摆动。5126 第 70.99 秒红 11 衣领平整，跟跑队友可辨。5113 第 337.25 秒双手握拳、脸与队徽可见，339 秒回到中圈。5262 第 291.43 秒显示出边线。5233 第 213.31 秒右侧举手完整。

复看后发现 拥挤场景里背景球员仍会有短时轮廓交叠。审看覆盖这批比赛的整秒画面和重点特写，随机新场次、整秒之间的短动作和不同设备帧率需要另测。

 - 29b · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/525f767479d227c2775e1b7fa477a767d01d6396) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/2ddd81496c7400e03b2ee1c37b23db4b2e2e8b35/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52344807064)
 - 30 · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/e1d661e0c9cc5113a9b669b814dcf4477a7c142e) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/23a13b87694b6aeaa41d90e8e4af701ccc02721a/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52345354575)
 - 30b · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/c2daa6514984e54585c1caeb840d318436b8211b) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/dca3529c5ded2978dffe61ec9aa3e2bba6f5ce8f/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52345999990)
 - 30c · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/39fa6afab2adec26042bc21dd38fdfb1aa4ef1fe) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/1757ff2a245cdd91dc79627841f8c8e834b0aa99/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52346573228)
 - 30d · [代码](https://github.com/7ygv6521/footballgamehuihe/tree/8eb1888fa9340fd5576e16e29d231e3974431a38) · [渲染记录](https://github.com/7ygv6521/footballgamehuihe/tree/79ad6e01824b28cd660b27085dca4f85abe374b6/qa) · [运行](https://github.com/7ygv6521/footballgamehuihe/actions/runs/52347309334)
