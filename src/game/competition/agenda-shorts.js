import {group} from './talent.js';

export const SHORT_BANK = [
  // ---- 赛后失利 / 丢球 / 没进球触发（真实赛果锚定） ----
  {
    id: 'mom_lineup', cond: L => L.recentMatches.at(-1)?.lost,
    build: (x, y, m) => ({
      title: '家里人都懂球',
      lines: [
        `${x}正看输给${m.oppName}的录像，家庭群发来了手绘战术图。`,
        `${y}：“分析得怎么样？”`,
        `${x}：“全家都主张中场换人，就我妈死活不同意换我。”`,
      ],
    }),
  },
  {
    id: 'delivery_box', cond: L => L.recentMatches.at(-1)?.gf === 0,
    build: (x, y, m) => ({
      title: '总算有人送到了',
      lines: [
        `上场对${m.oppName}球队一球未进。恢复训练后${x}点了个外卖。`,
        `骑手来电：“您在球场哪儿？”　${x}：“门前。”`,
        `${y}路过叹了口气：“好歹今天有人能送到门前了。”`,
      ],
    }),
  },
  {
    id: 'shut_comments', cond: L => (L.recentMatches.at(-1)?.ga ?? 0) >= 2, needGkA: true,
    build: (x, y, m) => ({
      title: '关评论',
      lines: [
        `对${m.oppName}丢了 ${m.ga} 球，门将${x}把社交媒体评论关了。五分钟后他又打开了。`,
        `${y}：“不是说不看吗？”`,
        `${x}：“有个人说第二个球他站门线都能扑。我得问问他平时守的是多小的门。”`,
      ],
    }),
  },
  {
    id: 'two_magnets', cond: L => (L.recentMatches.at(-1)?.ga ?? 0) >= 2,
    build: (x, y, m) => ({
      title: '两块磁铁',
      lines: [
        `复盘对${m.oppName}的丢球，助教让两人把丢球前该站的位置摆上战术板。${x}和${y}把磁铁啪地按在同一个点上。`,
        `${x}：“你也觉得那儿缺人？”　${y}：“我当时以为那儿站着你。”`,
      ],
    }),
  },
  {
    id: 'wider_goal', cond: L => L.recentMatches.at(-1)?.gf === 0,
    build: (x, y, m) => ({
      title: '差一点',
      lines: [
        `对${m.oppName}没进球，球迷给${x}发来一张把球门 P 宽两米的照片。`,
        `${x}：“${y}，你能不能别在底下点赞？”`,
        `${y}：“我手快，还以为是你自己发的呢。”`,
      ],
    }),
  },
  {
    id: 'quiet_canteen', cond: L => L.recentMatches.at(-1)?.lost,
    build: (x, y, m) => ({
      title: '半价招牌菜',
      lines: [
        `输给${m.oppName}第二天，基地外小馆把${x}的名字写上了黑板。`,
        `菜名后面标着一行小字：“今日状态一般，全场八折。”`,
        `${y}拍了张照：“走，趁你打折，今天去多点两个菜。”`,
      ],
    }),
  },
  {
    id: 'replay_mute', cond: L => L.recentMatches.at(-1)?.lost,
    build: (x, y, m) => ({
      title: '静音看录像',
      lines: [
        `复盘输给${m.oppName}那场，${x}特意把解说声音关掉了。`,
        `${y}：“怕听见解说骂咱们？”`,
        `${x}：“怕听见他在第 70 分钟还夸咱们防线固若金汤。”`,
      ],
    }),
  },
  {
    id: 'rain_slip_alert', cond: L => L.recentMatches.length >= 2,
    build: (x) => ({
      title: '暴雨预警',
      lines: [
        `${x}手机弹出一条本地暴雨预警。`,
        `点开配图，竟然是他上回在雨战里滑倒铲飞草皮的新闻照。`,
      ],
    }),
  },

  // ---- 赢球 / 进球 / 助攻 / 零封触发 ----
  {
    id: 'clean_sheet_dinner', cond: L => L.recentMatches.at(-1)?.ga === 0, needGkA: true,
    build: (x, y, m) => ({
      title: '前锋算吗',
      lines: [
        `零封${m.oppName}后，${x}豪气地说要请整条后防线吃宵夜。`,
        `${y}：“前锋算吗？”　${x}：“你防住谁了？”`,
        `${y}：“我在队群里帮你拦住了三个想蹭饭的。”`,
      ],
    }),
  },
  {
    id: 'ten_out_of_ten', cond: L => L.recentMatches.at(-1)?.ga === 0, needGkA: true,
    build: (x, y, m) => ({
      title: '自打十分',
      lines: [
        `零封${m.oppName}后，门将${x}在赛后群里给自己打了十分。`,
        `${y}：“你不是说评分交给球迷吗？”`,
        `${x}：“我从小就是自己的头号球迷。”`,
      ],
    }),
  },
  {
    id: 'lucky_gloves_smell', cond: L => L.recentMatches.at(-1)?.ga === 0, needGkA: true,
    build: (x, y, m) => ({
      title: '不许洗的手套',
      lines: [
        `零封${m.oppName}后，门将${x}宣布下场照旧用这副手套。`,
        `${y}：“用哪副都行，你先从我储物柜里拿出去。”`,
        `${x}：“我说接着用，又没说不洗！”`,
      ],
    }),
  },
  {
    id: 'sign_valve', cond: L => (L.recentMatches.at(-1)?.gf ?? 0) >= 2,
    build: (x, y, m) => ({
      title: '签哪儿',
      lines: [
        `对${m.oppName}赢球后，一个小球迷捧着足球请${x}签名。`,
        `${x}：“签哪儿？”`,
        `小孩认真地指了指：“别签在气嘴上，上回一打气名字就没了。”`,
      ],
    }),
  },
  {
    id: 'dad_shoelace', cond: L => (L.recentMatches.at(-1)?.gf ?? 0) >= 1,
    build: (x, y, m) => ({
      title: '家长点评',
      lines: [
        `${x}得意地把对${m.oppName}的进球视频发给了老爸。`,
        `十分钟后老爸发回一张放大截图，红圈圈出了他松开的鞋带。`,
      ],
    }),
  },
  {
    id: 'eight_angles', cond: L => (L.recentMatches.at(-1)?.gf ?? 0) >= 1,
    build: (x, y) => ({
      title: '八个机位',
      lines: [
        `${x}把自己刚进的球剪成了一条两分钟的个人集锦。`,
        `${y}：“一个球怎么剪出两分钟？”`,
        `${x}：“转播组给了八个机位，外加我热身压腿。”`,
      ],
    }),
  },
  {
    id: 'scroll_up_99', cond: L => (L.recentMatches.at(-1)?.gf ?? 0) >= 1,
    build: (x, y, m) => ({
      title: '关掉通知',
      lines: [
        `对${m.oppName}进球后，${x}在队群问：“看台上喊我名字那段谁录了？”`,
        `${y}：“你往上翻。”　${x}：“上面九十九条未读都是啥？”`,
        `${y}：“你自己发的进球慢放。”`,
      ],
    }),
  },
  {
    id: 'mom_behind_goal', cond: L => (L.recentMatches.at(-1)?.gf ?? 0) >= 1,
    build: (x, y, m) => ({
      title: '最佳角度',
      lines: [
        `${x}发来对${m.oppName}的进球高清图，${y}立刻问能不能要原图。`,
        `${x}：“你也入镜了？”`,
        `${y}：“球门后面第三排，举着围巾喊得最欢那位是我妈。”`,
      ],
    }),
  },
  {
    id: 'assist_water', cond: L => L.recentMatches.at(-1)?.lineup?.some(r => r[2] > 0),
    build: (x, y) => ({
      title: '送到脚下',
      lines: [
        `昨天刚送出漂亮助攻，今天恢复课${x}让${y}递瓶水。`,
        `${y}掂了掂水瓶：“直接传脚下，还是给你扔两米提前量？”`,
      ],
    }),
  },
  {
    id: 'poster_hotline', cond: L => L.recentMatches.at(-1)?.lineup?.some(r => r[2] > 0),
    build: (x, y) => ({
      title: '谁喂的球',
      lines: [
        `昨天送出助攻的${x}盯着赛后赢球海报看了半天，上面只印了进球队友的大字。`,
        `${x}：“就没我什么事？”　${y}：“你看右下角那行小字。”`,
        `${x}凑近一看：“那是球场外卖热线。”`,
      ],
    }),
  },
  {
    id: 'check_linesman', cond: L => L.recentMatches.at(-1)?.lineup?.some(r => r[2] > 0),
    build: (x, y) => ({
      title: '把镜头往前倒',
      lines: [
        `恢复室里，${y}把昨天那次助攻回放暂停在${x}出脚前一秒。`,
        `${y}：“你抬头在看哪儿呢？”`,
        `${x}：“看边裁。球传得太舒服，我得先确认旗子没举起来。”`,
      ],
    }),
  },
  {
    id: 'didnt_look_back', cond: L => L.recentMatches.at(-1)?.won,
    build: (x, y) => ({
      title: '漏掉的一秒',
      lines: [
        `录像回放刚播到${x}转身直塞那一脚，${x}喊停：“往前倒一秒。”`,
        `${y}：“想让大家看你怎么观察全局的？”`,
        `${x}：“不是，我想看看当时身后到底有没有人——那一脚我是真没敢回头。”`,
      ],
    }),
  },
  {
    id: 'family_group_vip', cond: L => (L.recentMatches.at(-1)?.gf ?? 0) >= 1,
    build: (x) => ({
      title: '家庭群的焦点',
      lines: [
        `${x}进球后美滋滋点开家庭群，准备迎接表扬。`,
        `群里置顶投票是表妹发的：“到底是谁把我外婆的视频会员账号挤下线了？”`,
      ],
    }),
  },

  // ---- 训练场 / 更衣室 / 战术会 / 客场日常（高密度不重样） ----
  {
    id: 'band_nap', cond: L => L.recentMatches.length >= 2,
    build: (x, y, m, s, staff, pName) => ({
      title: '这也算午睡？',
      lines: [
        `队医${pName(s, staff.doctor)}检查运动手环记录，把屏幕递给旁边的${y}。`,
        `队医：“手环显示${x}昨天下午三点深度睡眠四十分钟。那会儿你们在干吗？”`,
        `${x}：“开战术会。”　${y}默默把自己的手环也摘了下来。`,
      ],
    }),
  },
  {
    id: 'auto_pick_game', cond: () => true,
    build: (x, y) => ({
      title: '自动排阵',
      lines: [
        `休息日${x}和${y}玩足球游戏，${x}选了自己所在的队，随手点了一下“自动排阵”。`,
        `${y}：“看看替补席最右边。”　${x}：“我连在自己手柄里都踢不上首发？”`,
        `${y}把${x}拖进首发又点了一次自动排阵，${x}又弹回了替补席。`,
      ],
    }),
  },
  {
    id: 'six_last_words', cond: () => true,
    build: (x, y) => ({
      title: '最后一个问题',
      lines: [
        `${x}赛前练习接受采访，拉着${y}假扮记者。`,
        `${y}：“最后一个问题。”　${x}：“这么快？”`,
        `${y}：“你刚才已经说了六次‘最后我再补充一点’。”`,
      ],
    }),
  },
  {
    id: 'crop_avatar', cond: L => L.recentMatches.length >= 1,
    build: (x, y) => ({
      title: '这张能用',
      lines: [
        `${x}换了张上场比赛的抓拍当头像。`,
        `${y}：“怎么特意裁成一条竖条？”`,
        `${x}：“再往右宽两厘米，就能看清我被对面过干净了。”`,
      ],
    }),
  },
  {
    id: 'local_specialty', cond: L => L.recentMatches.length >= 1,
    build: (x, y, m) => ({
      title: '客场特产',
      lines: [
        `${x}从${m.oppName}客场回来，行李箱塞满当地点心。`,
        `${y}：“好吃吗？”`,
        `${x}：“没拆。刚看配料表，厂址就在咱们基地对面马路。”`,
      ],
    }),
  },
  {
    id: 'wall_too_left', cond: () => true, needGkB: true,
    build: (x, y) => ({
      title: '人墙往左',
      lines: [
        `任意球训练，门将${y}把人墙一连往左挪了四次。`,
        `${x}：“还往左？”　${y}：“再半步。”`,
        `${x}：“我已经能看见隔壁场地的球门了。”`,
      ],
    }),
  },
  {
    id: 'menu_formation', cond: () => true,
    build: (x, y) => ({
      title: '菜单背面',
      lines: [
        `${x}向${y}打听哪家小馆不容易被球迷认出来。`,
        `${y}：“上次街角那家不行？”`,
        `${x}：“刚坐下，服务员就把菜单翻过来给我画了套 4-4-2 菱形中场。”`,
      ],
    }),
  },
  {
    id: 'parking_lot', cond: () => true,
    build: (x, y) => ({
      title: '停车场默契',
      lines: [
        `休息日逛完商场，${x}在地下车库绕了十分钟找车。`,
        `${x}：“你早知道停在哪儿怎么不吭声？”`,
        `${y}：“我以为你记得今天咱俩开的是我的车。”`,
      ],
    }),
  },
  {
    id: 'bench_vest', cond: L => L.recentMatches.length >= 2,
    build: (x, y) => ({
      title: '最熟的那件背心',
      lines: [
        `队务收热身背心，替补登场过的${x}舍不得交。`,
        `${y}：“比赛球衣不留，留件背心干吗？”`,
        `${x}：“这件我本季穿的时间比球衣长多了。”`,
      ],
    }),
  },
  {
    id: 'shower_song', cond: () => true,
    build: (x) => ({
      title: '省水提议',
      lines: [
        `${x}提议以后更衣室洗澡每人只能唱完一首歌，省水省电。`,
        `第二天队里开始流行二十分钟的演唱会现场版。`,
      ],
    }),
  },
  {
    id: 'clock_fast', cond: () => true,
    build: (x) => ({
      title: '防迟到妙招',
      lines: [
        `${x}提议把更衣室挂钟拨快十分钟，防止有人开会踩点。`,
        `队务默默看了他一眼：“那只钟前年就调快了十五分钟。”`,
      ],
    }),
  },
  {
    id: 'fan_drawing', cond: () => true,
    build: (x) => ({
      title: '画了两次',
      lines: [
        `${x}收到了球迷寄来的全队手绘大合照。`,
        `他仔细数了一遍，发现画里他站了两次：一次在场上铲球，一次在替补席生气。`,
      ],
    }),
  },
  {
    id: 'elevator_match', cond: () => true,
    build: (x, y) => ({
      title: '电梯里的一场球',
      lines: [
        `客场酒店等电梯，${x}和${y}拿纸团当球、拿两只鞋摆了个小门踢得正起劲。`,
        `叮的一声门开了，纸团笔直滚进了电梯，对面站着刚要下楼的主裁判。`,
      ],
    }),
  },
  {
    id: 'shoe_size_swap', cond: () => true,
    build: (x) => ({
      title: '新品试穿',
      lines: [
        `${x}兴冲冲拆开赞助商寄来的定制新球鞋。`,
        `低头一看，厂家把他的鞋码和球衣背号填反了。`,
      ],
    }),
  },
  {
    id: 'light_packing', cond: () => true,
    build: (x) => ({
      title: '轻装上阵',
      lines: [
        `${x}提议客场远征每人最多只带一双战靴，给大巴腾地方。`,
        `第二天器材员在走廊里排出了十二双贴着他名字的备用鞋。`,
      ],
    }),
  },
  {
    id: 'qr_code_table', cond: () => true,
    build: (x, y) => ({
      title: '餐厅暗号',
      lines: [
        `休息日${x}在外吃饭，邻桌突然举起手机对准这边，他警觉地立刻换了桌。`,
        `${y}：“被狗仔拍到了？”`,
        `${x}：“人家只是扫桌角二维码点菜。我换完桌才发现，刚才点的菜全端给上一桌了。”`,
      ],
    }),
  },
  {
    id: 'old_newspaper', cond: () => true,
    build: (x) => ({
      title: '旧报纸预言',
      lines: [
        `${x}在理发店翻到五年前的一份体育旧报，上面有对自己的青训球探报告。`,
        `作者斩钉截铁地预言：这孩子将来最适合转行当边裁。`,
      ],
    }),
  },
  {
    id: 'exact_score_predict', cond: L => L.recentMatches.length >= 1,
    build: (x, y, m) => ({
      title: '精准预言家',
      lines: [
        `${x}在队群晒出赛前就精准猜中 ${m.gf}–${m.ga} 比分的聊天截图。`,
        `${y}：“敢不敢把上面那十几条消息也截进来？”`,
        `${x}默默撤回了截图。`,
      ],
    }),
  },
  {
    id: 'last_sentence_timer', cond: () => true,
    build: (x, y, m, s, staff, pName) => ({
      title: '新队规',
      lines: [
        `${x}提议以后队内开会，只要有人说“我最后讲一句”就立刻开始掐表。`,
        `会议室里十八双眼睛齐刷刷转向了助教${pName(s, staff.assistant)}。`,
      ],
    }),
  },
  {
    id: 'stroke_order_lunch', cond: () => true,
    build: (x) => ({
      title: '公平打饭',
      lines: [
        `${x}提议食堂以后按姓氏笔画从少到多排队打饭。`,
        `当天下午就有三名姓氏笔画二十多划的队友去门卫室打听改名流程。`,
      ],
    }),
  },
  {
    id: 'balloon_chandelier', cond: () => true,
    build: (x, y) => ({
      title: '空中对抗',
      lines: [
        `休息室里${x}和${y}闲得发慌，比赛用头顶一只气球不许落地。`,
        `三分钟后气球卡进了四米高的吊灯里，两人假装路过溜了出来。`,
      ],
    }),
  },
  {
    id: 'wait_for_elevator', cond: L => L.recentMatches.length >= 2,
    build: (x, y) => ({
      title: '恢复日的倔强',
      lines: [
        `昨天踢满全场，今天${x}站在二楼楼梯口一动不动。`,
        `${y}：“站这儿干吗？”`,
        `${x}：“等电梯。昨天跟对手后卫较完劲了，今天绝不跟台阶较劲。”`,
      ],
    }),
  },
  {
    id: 'bench_chair_note', cond: () => true,
    build: (x) => ({
      title: '椅子底下的字条',
      lines: [
        `球场替补席换了一批新座椅，${x}蹲下摸了摸椅子底，发现队务把旧椅子底下的纸条也原封不动贴了过来。`,
        `上面只有五个字：“热身先系鞋带。”`,
      ],
    }),
  },
  {
    id: 'head_coach_lineup_fan', cond: () => true,
    build: (x) => ({
      title: '现场换帅',
      lines: [
        `${x}在球迷寄来的赛季最佳阵型图上找了两遍自己的名字都没找到。`,
        `最后在底下一行“主教练”的位置上看见了自己。`,
      ],
    }),
  },
  {
    id: 'running_gait_courier', cond: () => true,
    build: (x, y) => ({
      title: '识人绝活',
      lines: [
        `${x}跟${y}拍胸脯吹牛，说只看跑步姿势就能认出队里每个人。`,
        `他自信点出的第一位队友，其实是刚路过场边的快递员。`,
      ],
    }),
  },
  {
    id: 'three_minute_feast', cond: () => true,
    build: (x, y) => ({
      title: '祖传厨艺',
      lines: [
        `${x}跟${y}夸下海口，说只要材料齐全，三分钟就能变出一整桌硬菜。`,
        `他从包里掏出的核心材料是一张满减外卖券。`,
      ],
    }),
  },
  {
    id: 'perfect_attendance', cond: () => true,
    build: (x, y, m, s, staff, pName) => ({
      title: '全勤记录',
      lines: [
        `${x}跟${y}吹嘘自己加盟以来队内会议从未迟到过一次。`,
        `助教${pName(s, staff.assistant)}翻出手机：那是那天他在停车场一边锁车一边连线上线的录屏。`,
      ],
    }),
  },
  {
    id: 'last_game_midnight', cond: () => true,
    build: (x, y) => ({
      title: '最后一局',
      lines: [
        `休息日晚上${x}和${y}联机打合作游戏，十一点就喊着“赢完这把就睡”。`,
        `一点半${x}问：“不是说今晚最后一局吗？”　${y}：“过了十二点就算明天了。”`,
      ],
    }),
  },
  {
    id: 'foam_bus_wash', cond: () => true,
    build: (x, y) => ({
      title: '海绵投篮',
      lines: [
        `${x}和${y}等发车没事干，拿洗车海绵往十米外的水桶里练投篮。`,
        `大巴司机默默把车倒了过来：“两位热身完什么时候正式开工？”`,
      ],
    }),
  },
  {
    id: 'monster_sneeze', cond: () => true,
    build: (x, y) => ({
      title: '睡前故事',
      lines: [
        `客场酒店里${x}正给家里小孩录睡前故事，室友${y}洗完澡出来打了个惊天动地的喷嚏。`,
        `${y}：“糟了，我出去你重录吧。”`,
        `${x}看了眼手机：“别走，小孩回语音说只想听刚才怪兽打喷嚏那段。”`,
      ],
    }),
  },
  {
    id: 'paper_cup_gk', cond: () => true,
    build: (x, y, m, s, staff, pName) => ({
      title: '纸杯门将',
      lines: [
        `训练间隙${x}和${y}拿着一次性纸杯接弹地网球玩得满头大汗。`,
        `助教${pName(s, staff.assistant)}路过看呆了：“我写训练日志该怎么归类这项目？”`,
      ],
    }),
  },
  {
    id: 'umbrella_pinecones', cond: () => true,
    build: (x, y) => ({
      title: '雨天新项目',
      lines: [
        `下雨室内加练前，${x}和${y}把伞倒扣在走廊上比赛往里丢松果。`,
        `基地园丁面无表情走过来，连伞带松果一块端走了。`,
      ],
    }),
  },
  {
    id: 'fake_reservation', cond: () => true,
    build: (x, y) => ({
      title: '借名订座',
      lines: [
        `休息日${x}怕被认出，借${y}的名字订了家餐厅，结果店家把合影发同城配文“偶遇${y}约会”。`,
        `${y}立刻在自宅晒出一碗加俩蛋的泡面：“今晚的另一半在此，大家别认错。”`,
      ],
    }),
  },
  {
    id: 'memory_friendly', cond: () => true,
    build: (x, y) => ({
      title: '超强记忆',
      lines: [
        `${x}拍胸脯说自己记得职业生涯踢过的每一场比赛比分。`,
        `${y}刚问到第二场，${x}立刻补了条规矩：“热身赛和输三个以上的单列不算。”`,
      ],
    }),
  },
  {
    id: 'foreign_toothpicks', cond: () => true,
    build: (x, y) => ({
      title: '外语天赋',
      lines: [
        `${x}跟${y}炫耀自己去外地特色馆子点菜从不用翻译软件。`,
        `${y}揭了老底：“上回你指着菜单最下面那行点单，服务员端上来三盒牙签。”`,
      ],
    }),
  },
  {
    id: 'weight_mystery', cond: () => true,
    build: (x, y, m, s, staff, pName) => ({
      title: '体重之谜',
      lines: [
        `晨检称重，${x}比上周重了整整两公斤，队医${pName(s, staff.doctor)}刚要皱眉。`,
        `旁边的${y}默默把踩在秤后角的那只脚收了回去。`,
      ],
    }),
  },
  {
    id: 'sign_wrong_place', cond: () => true,
    build: (x, y) => ({
      title: '签错地方',
      lines: [
        `球迷见面会${x}一口气签了五十张卡片，手都酸了。`,
        `${y}递过最后一叠快递单：“辛苦了，顺手把我的包裹也全签收了。”`,
      ],
    }),
  },
  {
    id: 'train_ticket_kid', cond: () => true,
    build: (x, y) => ({
      title: '一张手绘地图',
      lines: [
        `休息日${x}在高铁站赶车被一家小球迷认出，小孩递来一张折好的纸。`,
        `${y}：“又求签名？”`,
        `${x}展开笑了：“不是，他把检票口和换乘近道画给我了，怕我误车。”`,
      ],
    }),
  },
  {
    id: 'cone_tower', cond: () => true,
    build: (x, y) => ({
      title: '叠标志碟大赛',
      lines: [
        `训练后${x}和${y}比谁能把标志碟叠最高，赢家挑更衣室最宽那个柜子。`,
        `${x}赢了之后兴冲冲打开柜门，发现里面横着一根不能拆的承重柱。`,
      ],
    }),
  },
  {
    id: 'folding_table', cond: () => true,
    build: (x, y) => ({
      title: '行李箱餐桌',
      lines: [
        `${x}刚搬新家还没买餐桌，把外卖摆在两个行李箱上请${y}吃饭。`,
        `${y}：“房东是不是看你合同还剩几年才决定送几把椅子？”说完转身回宿舍扛了张折叠桌过来。`,
      ],
    }),
  },
  {
    id: 'accent_test', cond: () => true,
    build: (x, y) => ({
      title: '口音鉴定',
      lines: [
        `${x}吹嘘自己听三句话就能辨出对方老家在哪儿。`,
        `${y}用家乡话念了段战术纪律，${x}自信猜了三个省，结果全是队友编的暗号。`,
      ],
    }),
  },
  {
    id: 'toy_car_security', cond: () => true,
    build: (x, y) => ({
      title: '倒库训练',
      lines: [
        `${x}和${y}在基地空地用纸箱搭了个车库，趴在地上给遥控车练侧方停车。`,
        `保安走过来拿本子认真记了一笔：“进出基地的车辆都得登记。”`,
      ],
    }),
  },
  {
    id: 'group_ticket_trap', cond: () => true,
    build: (x, y) => ({
      title: '帮拿几张票',
      lines: [
        `${x}让${y}顺手帮他分一下“几张球迷亲友票”。`,
        `${y}拎着一麻袋按姓氏字母排序的两百张票，当场打电话把${x}薅回办公室一起干活。`,
      ],
    }),
  },
  {
    id: 'elementary_squad', cond: () => true,
    build: (x, y) => ({
      title: '十分钟陪练',
      lines: [
        `${x}请${y}下楼帮亲戚小孩当十分钟陪练。`,
        `${y}到了社区球场才发现，草皮上整整齐齐站着一支十一人制小学代表队。`,
      ],
    }),
  },
];

// ---------- 16 UNIQUE ABSURD / WARM / LOCKER-ROOM LIFE DECISIONS ----------
export function trySpecialLifeEvent(L, s, day, staff, R, helpers) {
  const { ids, pName, playerTraits, rel5, shiftRel, addLedger, recordEvent, chooseFn } = helpers;
  const memCount = L.usedTopicsYear.memCount || 0;
  if (memCount >= 2 || day < 14 || day > 106 || R() > 0.30) return null;

  const allKinds = [
    'brawl_food', 'brawl_photo', 'bus_playlist', 'noodle_eggs', 'barber_bet',
    'fan_birthday', 'rain_umbrella', 'pet_referee', 'rival_shirt', 'mystery_scout',
    'penalty_duel', 'lucky_boots', 'fire_alarm', 'banner_typo', 'charity_gk', 'jersey_swap',
  ];
  // Never repeat a special across the recent 14 specials (~8-10 seasons!)
  const pool = allKinds.filter(k => !L.usedSpecials.slice(-14).includes(k));
  if (!pool.length) return null;

  const kind = pool[Math.floor(R() * pool.length)];
  const astName = pName(s, staff.assistant), docName = pName(s, staff.doctor), boardName = pName(s, staff.board), fanName = pName(s, staff.fan);
  const sortedTough = [...ids].sort((u, v) => playerTraits(s, v).tough - playerTraits(s, u).tough);
  const outfield = ids.filter(id => group(s.world.people[id]) !== 0);
  const pickOut = () => outfield[Math.floor(R() * outfield.length)] || ids[0];

  const markUsed = () => {
    L.usedTopicsYear.memCount = memCount + 1;
    L.usedSpecials.push(kind);
    if (L.usedSpecials.length > 20) L.usedSpecials.shift();
  };

  if (kind === 'brawl_food' || kind === 'brawl_photo' || kind === 'bus_playlist') {
    const a = sortedTough[0];
    const b = ids.find(id => id !== a && rel5(s, a, id) <= 0) || sortedTough[1];
    if (!a || !b) return null;
    markUsed();
    const x = pName(s, a), y = pName(s, b);
    const cfg = kind === 'brawl_food'
      ? {
          title: '半盒鸡胸肉引发的混战',
          lines: [
            `更衣室突然传来摔衣柜的巨响。助教${astName}冲进去才把${x}和${y}拉开。`,
            `${x}：“我特意让食堂留的赛前加餐，写着大名呢！转身系个鞋带，他把鸡胸肉全吃光了，还给我留了两根西兰花！”`,
            `${y}：“我看桌上没动以为没人要，再说刚才训练你把我铲飞两次还没道歉呢！”`,
          ],
        }
      : kind === 'brawl_photo'
        ? {
            title: '是谁把睡姿发进了球迷群',
            lines: [
              `客场大巴上，${y}拍了张${x}张嘴打盹的丑照，本想发队群，手一滑发进了三千人的球迷大群，两分钟就被做成了表情包。`,
              `${x}气得差点把手机扔出窗外：“我现在连我妈都在用我这张图回微信！”`,
              `${y}缩在后排：“我撤晚了十秒，大不了我明天请全队喝咖啡……”`,
            ],
          }
        : {
            title: '回程大巴的音响政变',
            lines: [
              `客场踢完回基地，大巴里本来安静得没人说话，${y}突然连上蓝牙把苦情老歌开到最大声，${x}当场冲过去拔了线，两人差点在过道扭打起来。`,
              `${x}：“累得要命谁想听他循环播放《分手快乐》？我刚睡着就吓醒了！”`,
              `${y}：“全车死气沉沉的，我就想活跃下气氛，至于把手机摔我座位上吗？”`,
            ],
          };
    return recordEvent(L, s, {
      day, kind: 'life', arc: kind, title: cfg.title, a, b,
      actors: [a, b, staff.assistant, staff.coach], lines: cfg.lines,
      choices: [
        { code: 'fine_both', text: '各打五十大板：按队规罚款请全队吃顿饭，下轮训练分组必须同队' },
        { code: 'side_victim', text: `力挺${x}，罚${y}公开道歉并承担善后` },
        { code: 'pitch_settle', text: '笑而不罚：明天训练加一场 1 对 1 抢圈，赢的说话、输的请全队喝饮料' },
      ],
      resolve: (e, code) => {
        if (code === 'fine_both') { shiftRel(L, s, e, a, b, -1); return `两人黑着脸各掏了钱，但晚上聚餐时不知谁讲了个冷笑话，气氛总算松了些。`; }
        if (code === 'side_victim') {
          shiftRel(L, s, e, a, staff.coach, 1); shiftRel(L, s, e, a, b, -1);
          addLedger(L, b, { year: s.season, day, tag: 'brawl_partner', who: a, detail: `因更衣室冲突被罚道歉，与${x}结下梁子`, eventId: e.id });
          return `${y}硬着头皮道了歉，但之后整整一周在更衣室都绕着${x}走。`;
        }
        shiftRel(L, s, e, a, b, 1);
        return `第二天抢圈围了全队看热闹，两人踢完笑成一团，${y}愿赌服输买了一大箱冰美式，这场荒诞架反倒把两人打熟了。`;
      },
    }, chooseFn);
  }

  if (kind === 'noodle_eggs') {
    const gk = ids.find(id => group(s.world.people[id]) === 0 && (L.stats[id]?.played || 0) >= 1);
    if (!gk) return null;
    markUsed();
    const x = pName(s, gk);
    return recordEvent(L, s, {
      day, kind: 'life', arc: 'noodle_eggs', title: '零封就全街加蛋',
      a: gk, b: staff.fan, actors: [gk, staff.fan, staff.coach],
      lines: [
        `基地对面面馆贴了张大红纸：“下场只要门将${x}零封，全街球迷吃面免费加卤蛋！”`,
        `球迷代表${fanName}乐得不行：“老板问教练敢不敢接茬——要是真零封了，您去不去帮他端第一碗？”`,
        `${x}摸着手套嘀咕：“压力一下子比踢决赛还大，万一丢一球，全街早饭都得骂我。”`,
      ],
      choices: [
        { code: 'accept_fun', text: '接下这茬：“真零封，我自掏腰包再给全街多加一个蛋！”' },
        { code: 'shield_gk', text: '帮门将减压：“赛前别给球员挂额外包袱，零封奖金俱乐部自己发”' },
      ],
      resolve: (e, code) => {
        L.pendingBets.push({ eventId: e.id, kind: 'noodle_eggs', a: gk });
        if (code === 'accept_fun') return `面馆老板当场在红纸底下补了一行“教练加码双黄蛋”，${x}笑骂：“这下后卫谁漏人我跟谁急。”`;
        return `${x}松了口气：“还是教练懂我，让我安安静静扑球比啥都强。”`;
      },
    }, chooseFn);
  }

  if (kind === 'barber_bet') {
    const fwd = ids.find(id => group(s.world.people[id]) === 3 && (L.stats[id]?.played || 0) >= 1);
    if (!fwd) return null;
    markUsed();
    const x = pName(s, fwd);
    return recordEvent(L, s, {
      day, kind: 'life', arc: 'barber_bet', title: '理发店的狂言',
      a: fwd, b: staff.assistant, actors: [fwd, staff.assistant, staff.coach],
      lines: [
        `${x}去理发，理发师正好是死敌球迷，两人杠上了：下场只要${x}进球，全队理发免单；进不了，${x}得剃个复古锅盖头。`,
        `${x}兴冲冲跑来问你：“教练，您放心，我绝不是借这事逼您让我首发——可您觉得我配得上那张免单券吗？”`,
      ],
      choices: [
        { code: 'join_bet', text: '顺水推舟：“你真进了，我陪你一块去剪同款！”' },
        { code: 'stay_cool', text: '泼点冷水：“免单券归你，但首发还是按训练状态定，别分心”' },
      ],
      resolve: (e, code) => {
        L.pendingBets.push({ eventId: e.id, kind: 'barber_bet', a: fwd });
        if (code === 'join_bet') return `更衣室瞬间沸腾，队友们纷纷把自己的头发亮出来让${x}一定争气。`;
        return `${x}吐吐舌头：“明白，我先把射门练准，保住头发要紧。”`;
      },
    }, chooseFn);
  }

  if (kind === 'fan_birthday' || kind === 'rain_umbrella') {
    const hero = ids.find(id => (L.stats[id]?.goals || 0) >= 1) || pickOut();
    const mate = ids.find(id => id !== hero && rel5(s, hero, id) >= 0) || ids.find(id => id !== hero);
    markUsed();
    const x = pName(s, hero), y = pName(s, mate);
    if (kind === 'fan_birthday') {
      return recordEvent(L, s, {
        day, kind: 'life', arc: 'fan_birthday', title: '八岁小球迷的生日请柬',
        a: hero, b: mate, actors: [hero, mate, staff.fan, staff.coach],
        lines: [
          `球迷代表${fanName}转来一封蜡笔画的请柬：一个八岁小孩刚做完小手术，生日愿望是请${x}周末休息日去吃块蛋糕。`,
          `${x}：“我本来打算休息日窝家里打游戏，但这画上连我的球衣号都画歪了，不去心里真过意不去。”`,
          `${y}探头看了一眼：“要不我开车捎你去？顺便给他带个全队签名的球。”`,
        ],
        choices: [
          { code: 'send_both', text: '批准两人休息日轻装赴约，俱乐部悄悄把签名球衣准备好' },
          { code: 'video_call', text: '赛程太密，改为全队训练后一起录一段生日视频寄过去' },
        ],
        resolve: (e, code) => {
          if (code === 'send_both') {
            shiftRel(L, s, e, hero, mate, 1); shiftRel(L, s, e, hero, staff.fan, 1);
            return `周末那天小孩看见两人在门外拎着蛋糕，激动得把刚背好的台词全忘了，只憋出一句“你们比电视里高多了”。`;
          }
          shiftRel(L, s, e, hero, staff.coach, 1);
          return `全队围着镜头唱跑调了三回，小孩妈妈回信说孩子把视频反复看了二十遍。`;
        },
      }, chooseFn);
    }
    return recordEvent(L, s, {
      day, kind: 'life', arc: 'rain_umbrella', title: '借一把黄雨伞',
      a: hero, b: staff.fan, actors: [hero, staff.fan, staff.coach],
      lines: [
        `暴雨天训练结束，一个站在基地外的小球迷把自己的小黄伞塞给了没带伞的${x}：“叔叔，下场赢了再还我！”`,
        `${x}举着刚够遮住头顶的小黄伞笑个不停：“教练，这把伞我可不能弄丢，下场怎么着也得赢下来吧？”`,
      ],
      choices: [
        { code: 'sign_umbrella', text: '让全队在伞内侧签满名字，赢了亲手把签名伞还给孩子' },
        { code: 'gift_shirt', text: '让球迷代表顺便备一件儿童号球衣，不论输赢都谢人家一把伞' },
      ],
      resolve: (e) => {
        L.pendingBets.push({ eventId: e.id, kind: 'rain_umbrella', a: hero });
        return `大家把那把亮黄色小伞立在更衣室正中，全队看着它笑了半天。`;
      },
    }, chooseFn);
  }

  // Remaining 9 rich specials
  const a = pickOut();
  const b = ids.find(id => id !== a) || ids[0];
  const x = pName(s, a), y = pName(s, b);
  markUsed();

  if (kind === 'pet_referee') {
    return recordEvent(L, s, {
      day, kind: 'life', arc: 'pet_referee', title: '社区宠物运动会主裁',
      a, b, actors: [a, b, staff.coach],
      lines: [
        `休息日${x}早答应给社区宠物运动会当裁判，偏偏撞上球队补拍半小时的宣传定妆照。`,
        `${x}：“邻居为了自家柯基能不能抢跑，昨晚还来问我规则呢。我要是放鸽子，回家电梯都不敢坐。”`,
        `${y}乐呵呵举手：“要不我替他去吹狗赛？我对越位判罚很有心得。”`,
      ],
      choices: [
        { code: 'adjust_shoot', text: `把定妆照提前半小时拍完，让${x}两头都不耽误` },
        { code: 'send_sub', text: `让${y}替他去当宠物裁判，${x}留队拍完照片再赶过去` },
      ],
      resolve: (e, code) => {
        shiftRel(L, s, e, a, code === 'adjust_shoot' ? staff.coach : b, 1);
        return code === 'adjust_shoot'
          ? `${x}两头都没耽误。回来时裤腿上多了一排牙印，但他坚持说“那只金毛确实越位在先”。`
          : `${y}吹得极认真，居然给一只不肯起跑的法斗掏了张黄牌，现场视频在同城火了一整天。`;
      },
    }, chooseFn);
  }

  if (kind === 'rival_shirt') {
    const oppName = s.world.clubs[(s.club + 1) % 10].name;
    return recordEvent(L, s, {
      day, kind: 'life', arc: 'rival_shirt', title: '惹祸的纪念衫',
      a, b: staff.fan, actors: [a, staff.fan, staff.coach],
      lines: [
        `休息日${x}穿着老同学送的一件印着${oppName}城市地标的复古T恤去买菜，被路人拍上网，评论区瞬间炸了：“这是要转会投敌？”`,
        `${x}哭笑不得：“那是我大学室友寄的特产睡衣，上面连队徽都没有！”`,
        `球迷代表${fanName}提醒：“要不要发个声明，还是冷处理？”`,
      ],
      choices: [
        { code: 'humor_reply', text: `让${x}直接幽默自黑一句晒出本队球衣，把节奏化笑谈` },
        { code: 'ignore_noise', text: '不搭理网上传言：“下一场用球场表现堵住嘴最省事”' },
      ],
      resolve: (e, code) => {
        shiftRel(L, s, e, a, staff.coach, 1);
        return code === 'humor_reply'
          ? `${x}发了张穿着本队外套拎两捆大葱的照片，配文“买菜专用，绝不转会”，评论区瞬间笑成一片。`
          : `两天后风波自己散了，但队友们整周都故意管${x}叫“特产代购”。`;
      },
    }, chooseFn);
  }

  if (kind === 'mystery_scout') {
    return recordEvent(L, s, {
      day, kind: 'life', arc: 'mystery_scout', title: '看台上的墨镜球探',
      a, b, actors: [a, b, staff.board, staff.coach],
      lines: [
        `上场热身时，看台包厢坐着一名戴墨镜记笔记的球探。${x}整场踢得格外卖力，赛后却听说人家其实是来考察替补${y}的。`,
        `${x}憋着嘴来找你：“教练，外头俱乐部是不是真在打听我们队的人？我这心里七上八下的。”`,
      ],
      choices: [
        { code: 'laugh_it_off', text: '调侃两句稳军心：“别人来挖说明咱们队踢得好，先专心把这季打完”' },
        { code: 'tell_truth', text: `坦白说已和董事长${boardName}沟通过，本季核心框架谁也不卖` },
      ],
      resolve: (e, code) => {
        shiftRel(L, s, e, a, staff.coach, 1);
        return code === 'tell_truth'
          ? `${x}长舒一口气，转头逗${y}：“行啊小子，下次人家再来记得把鞋擦亮。”`
          : `${x}被你逗笑了：“行，下次他再来，我争取连他笔记都写满。”`;
      },
    }, chooseFn);
  }

  if (kind === 'penalty_duel') {
    return recordEvent(L, s, {
      day, kind: 'life', arc: 'penalty_duel', title: '点球该归谁罚',
      a, b, actors: [a, b, staff.coach],
      lines: [
        `定位球加练，${x}和${y}一连踢了十轮点球分不出胜负，干脆跑到你面前要一个明确顺位。`,
        `${x}：“下场真要判点球，我站罚球点最稳！”`,
        `${y}：“我刚才连续五脚死角，守门员连方向都没猜对，该我第一顺位！”`,
      ],
      choices: [
        { code: 'pick_a', text: `定${x}为第一点球手，场上不许再抢球` },
        { code: 'pick_b', text: `定${y}为第一点球手，${x}做好补射准备` },
        { code: 'who_earned', text: '定个规矩：谁造的点球或当天脚感最热谁来罚，绝不许在禁区里争' },
      ],
      resolve: (e, code) => {
        if (code === 'pick_a') { shiftRel(L, s, e, a, staff.coach, 1); return `${x}得意地冲${y}扬了扬眉毛：“听见没，老老实实给我冲禁区补射。”`; }
        if (code === 'pick_b') { shiftRel(L, s, e, b, staff.coach, 1); return `${y}立刻去加练了一组勺子点球，被门将直接没收，笑翻全场。`; }
        shiftRel(L, s, e, a, b, 1);
        return `两人都服气这个规矩，互相拍了拍手：“行，到时候谁造的谁主罚，别怂！”`;
      },
    }, chooseFn);
  }

  if (kind === 'lucky_boots') {
    return recordEvent(L, s, {
      day, kind: 'life', arc: 'lucky_boots', title: '发臭的幸运战靴',
      a, b, actors: [a, b, staff.assistant, staff.coach],
      lines: [
        `${x}自从赢球后迷信得厉害，连续三周不洗那双幸运球鞋和护腿板，更衣室通风扇开最大都压不住味儿。`,
        `邻柜的${y}戴着口罩冲进办公室：“教练，再不让他洗，我明天就搬去器材室换衣服！”`,
        `${x}抱着鞋死不松手：“洗完玄学散了怎么办？输球您赔我脚感啊？”`,
      ],
      choices: [
        { code: 'force_wash', text: '立卫生红线：必须洗干净，赢球靠实力不靠生化武器' },
        { code: 'balcony_box', text: '折中：给他在走廊阳台单设个透气鞋柜，不许进更衣室' },
      ],
      resolve: (e, code) => {
        if (code === 'force_wash') {
          shiftRel(L, s, e, b, staff.coach, 1);
          return `${x}含泪把鞋送去清洗，嘴里念念有词。第二天更衣室终于能正常呼吸了，全队集体起立鼓掌。`;
        }
        shiftRel(L, s, e, a, staff.coach, 1);
        return `走廊阳台上多了一个贴着“危险品勿动”的鞋箱，${y}终于摘下了口罩。`;
      },
    }, chooseFn);
  }

  if (kind === 'fire_alarm') {
    return recordEvent(L, s, {
      day, kind: 'life', arc: 'fire_alarm', title: '凌晨三点的酒店火警',
      a, b, actors: [a, b, staff.assistant, staff.coach],
      lines: [
        `客场酒店凌晨三点突然拉响误报火警，全队裹着被子冲到大厅。点名时发现${x}怀里死死抱着球队战术白板，${y}却顺手拎了一整箱矿泉水。`,
        `折腾完回房已经四点半，助教${astName}问明天上午的赛前战术课还按原时间开不开。`,
      ],
      choices: [
        { code: 'sleep_in', text: '取消早课让全队补觉：“睡饱了比多看二十分钟录像管用”' },
        { code: 'short_brief', text: '推迟两小时、精简成十分钟核心部署，照常保持比赛节奏' },
      ],
      resolve: (e, code) => {
        shiftRel(L, s, e, a, staff.coach, 1);
        return code === 'sleep_in'
          ? `全队欢呼着散回房间。只有${x}嘀咕：“那我白抱着战术板下十层楼了？”`
          : `大家睡够了回神极快，${y}一边发水一边说：“下次再误报，我改抱咖啡机下来。”`;
      },
    }, chooseFn);
  }

  if (kind === 'banner_typo') {
    return recordEvent(L, s, {
      day, kind: 'life', arc: 'banner_typo', title: '看台横幅印错了字',
      a, b: staff.fan, actors: [a, staff.fan, staff.coach],
      lines: [
        `球迷会赶制了一条十米长的助威横幅，不小心把${x}名字里一个字印成了搞笑谐音，已经挂上了北看台。`,
        `${x}红着脸来问你：“全队现在都拿那个外号叫我了，能让球迷代表${fanName}换一条吗？”`,
        `球迷代表${fanName}挺不好意思：“重印来得及，不过老球迷说这个外号顺口，改了反倒没梗了。”`,
      ],
      choices: [
        { code: 'fix_it', text: `尊重球员感受，请${fanName}立刻换回正确名字` },
        { code: 'embrace_meme', text: `劝${x}大方认领这个外号：“有专属梗说明看台真把你当自己人”` },
      ],
      resolve: (e, code) => {
        shiftRel(L, s, e, a, code === 'fix_it' ? staff.coach : staff.fan, 1);
        return code === 'fix_it'
          ? `第二天新横幅挂了出来，字迹端正得像字帖。${x}悄悄松了口气。`
          : `${x}咬咬牙认了新外号，下场热身朝北看台挥手时，全场齐声喊得震天响，他自己也乐了。`;
      },
    }, chooseFn);
  }

  if (kind === 'charity_gk') {
    const gk = ids.find(id => group(s.world.people[id]) === 0) || b;
    const gkName = pName(s, gk);
    return recordEvent(L, s, {
      day, kind: 'life', arc: 'charity_gk', title: '前锋非要去守门',
      a, b: gk, actors: [a, gk, staff.doctor, staff.coach],
      lines: [
        `休息日社区公益趣味赛，场上球员${x}不知哪来的兴致，非要跟门将${gkName}换手套客串守门员，还放话要扑点球。`,
        `队医${docName}直摇头：“外行扑球最容易戳伤手指！”`,
        `${gkName}在一旁起哄：“让他守！正好让他尝尝后卫漏人时门将是什么心情！”`,
      ],
      choices: [
        { code: 'allow_safe', text: '准他客串十分钟但严禁倒地硬扑，图个乐呵别受伤' },
        { code: 'veto_it', text: `听队医${docName}的，拦住他老老实实踢脚下球` },
      ],
      resolve: (e, code) => {
        if (code === 'allow_safe') {
          shiftRel(L, s, e, a, gk, 1);
          return `${x}真用小腿肚挡出一个点球，嘚瑟了一整周；${gkName}回敬：“下回我客串前锋抢你射门。”`;
        }
        shiftRel(L, s, e, staff.doctor, staff.coach, 1);
        return `${x}嘀咕着摘下手套：“行吧，省得手指戳伤害您少一个轮换。”`;
      },
    }, chooseFn);
  }

  // jersey_swap
  const oppName = L.recentMatches.at(-1)?.oppName || s.world.clubs[(s.club + 2) % 10].name;
  return recordEvent(L, s, {
    day, kind: 'life', arc: 'jersey_swap', title: '中场换球衣惹的风波',
    a, b: staff.fan, actors: [a, staff.fan, staff.coach],
    lines: [
      `对${oppName}赛后，${x}和对方阵中的发小交换了球衣，一路披在肩上走进通道，被几个气头上的极端球迷拍上网痛骂“没荣誉感”。`,
      `${x}憋屈极了：“那是我从小一起踢体校的发小，球场上我一脚没收着，赛后换件衣服怎么了？”`,
    ],
    choices: [
      { code: 'back_publicly', text: '公开替弟子撑腰：“场上拼尽全力，场下尊重老友，这正是职业足球”' },
      { code: 'advise_discreet', text: '私下安抚他，同时提醒以后输球或僵持时进通道再换，少惹没必要的麻烦' },
    ],
    resolve: (e, code) => {
      shiftRel(L, s, e, a, staff.coach, 1);
      return code === 'back_publicly'
        ? `你的话被球迷代表${fanName}转进大群，大部分理性球迷立刻倒戈声援。${x}感动地说：“有您这句话，场上我拼命都值。”`
        : `${x}点点头：“明白，下次我拉他进通道再换，不让看台添堵。”`;
    },
  }, chooseFn);
}
