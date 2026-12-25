// Season director. Build live claims, not a list of possible full scenes.
// Cast, motives and opportunities are all derived from facts visible today.
export function draw(key){
 let z=2166136261;for(const c of String(key))z=Math.imul(z^c.charCodeAt(0),16777619);
 z^=z>>>16;z=Math.imul(z,0x7feb352d);z^=z>>>15;z=Math.imul(z,0x846ca68b);z^=z>>>16;
 return (z>>>0)/4294967296;
}
const say=(id,text)=>({id,text}), move=(code,text,result)=>({code,text,result});
const weight=(a,score)=>{let win,n=-Infinity;for(const v of a){const s=score(v);if(s>n){win=v;n=s}}return win};
const bound=v=>Math.min(.94,Math.max(.07,v));
function room(b,F,date){
 const {seed,team,y,people,coach,squad}=F;
 const ids=Object.keys(squad).filter(i=>squad[i][0]===team&&people[i]&&!people[i].out&&(!F.present||F.present.includes(i)));
 const D=b.stagecraft??={used:{},ties:{},log:[],serial:0};
 if(D.year!==y){
   D.year=y;D.series=[];D.briefs=[];D.warm=0;D.cast=[];D.medium=[];D.recent=[];
   D.log=D.log.filter(x=>y-x.y<5);
   for(const [k,v] of Object.entries(D.used))if(y-v>12)delete D.used[k];
 }
 const rnd=k=>draw([seed,y,team,date,k].join('|'));
 const name=i=>people[i]?.name||F.names[i]||b.people[i]?.name;
 const rel=(i,j)=>F.rel(i,j)||0;
 const age=i=>squad[i]?.[2], role=i=>squad[i]?.[1];
 const last=k=>y-(D.used[k]??-99);
 const take=(list,key,f=v=>v[0],gap=5)=>weight(list,v=>rnd(key+':'+f(v))*2-Math.max(0,gap-last(key+'/'+f(v)))*3);
 const remember=(k,v)=>D.used[k+'/'+v]=y;
 const castScore=(i,k)=>rnd(k+i)*3-(D.cast.slice(-3).includes(i)?6:0)-D.cast.filter(x=>x===i).length*1.25;
 const side=(a,goal='rival',except=[])=>weight(ids.filter(i=>i!==a&&!except.includes(i)),i=>{
  const p=people[i],same=role(i)===role(a);
  return castScore(i,goal+a)+(goal==='ally'?rel(a,i)*1.6+p.care*.33:goal==='rival'?-rel(a,i)+(same?1:0)+p.firm*.36:p.direct*.33);
 });
 const staff=[F.fan,F.assistant,F.chair,F.doctor];
 return {D,F,b,ids,staff,coach,rnd,name,rel,age,role,last,take,remember,castScore,side,P:id=>people[id],date};
}
function mark(C,key,a,z){
 const {D,remember}=C;
 D.serial++;D.cast.push(a,z);D.recent.push(key);remember('story',key);
}
function evidence(C,m){
 const {b,F,ids,D,age,role,name:N,rnd,castScore,last}=C;
 const at=i=>m.us.find(r=>r[0]===i),ns=[];
 const add=(i,k,text,base,goals,who=null,source=null)=>{
  if(!ids.includes(i))return;
  const A=C.P(i);
  const urgency=base+castScore(i,'case')+rnd(k+i)*2.4-(D.series.some(v=>v.a===i)?10:0)-(D.series.some(v=>v.fact===k)?7:0)-(last('lead/'+k)<2?2.2:0);
  ns.push({i,k,text,urgency,goals,who,source});
 };
 for(const a of ids){
  const p=b.people[a],n=N(a),r=at(a),q=b.inYear[a],g=r?.[1]||0;
  if(!r&&p.apps.length>=3&&p.apps.slice(-3).every(v=>!v))add(a,'missing',n+'连续三场没出场。',4.8,['attention','proof','defy']);
  if(!r&&q.matches>0)add(a,'dropped',n+'本季已经踢了'+q.matches+'场，这场没上。',3,['proof','defy','freedom']);
  if(r&&p.apps.length>=3&&p.apps.slice(-3,-1).every(v=>!v))add(a,'return',n+'连着两场没上，今天终于踢上了。',5,['attention','proof','luck']);
  if(g&&role(a)===3&&p.priorDry>=4)add(a,'dry',n+'此前连续'+p.priorDry+'次出场没进球，今天打破了进球荒。',6,['luck','defy','credit']);
  if(g&&p.oldOpp?.[m.op])add(a,'nemesis',n+'又攻破了'+F.clubs[m.op]+'的球门，上回是在第'+p.oldOpp[m.op].y+'季。',5,['attention','defy','credit']);
  if(g&&p.g===g)add(a,'first',n+'今天第一次在你手下进球。',5.5,['credit','luck','attention']);
  if(g>=2)add(a,'many',n+'今天一场进了'+g+'个。',5.4,['credit','attention','luck']);
  if(g)add(a,'score',n+'今天为球队进了'+g+'球。',3.9,['attention','credit','freedom']);
  if(r?.[2])add(a,'pass',n+'今天送出了'+r[2]+'次助攻。',4.2,['credit','proof','freedom']);
  if(r&&role(a)===3&&p.dry>=4)add(a,'striker',n+'已经连续'+p.dry+'次出场没进球了。',4.9,['proof','defy','luck']);
  if(r&&role(a)===0)add(a,m.g[1]?'leak':'clean',n+'今天守门，球队'+(m.g[1]?'丢了'+m.g[1]+'球。':'一球没丢。'),4,m.g[1]?['proof','luck','defy']:['credit','luck','freedom']);
  if(r&&p.matches%25===0)add(a,'record','这是'+n+'在你手下第'+p.matches+'次出场。',7,['credit','attention','freedom']);
  if(r&&p.matches===1)add(a,'new',age(a)+'岁的'+n+'第一次为你出场。',4.5,['attention','proof','luck']);
  if(r&&q.matches>=4&&q.matches>=b.games.length*.65)add(a,'regular',n+'已经出场'+q.matches+'次，本赛季球队一共踢了'+b.games.length+'场。',2,['freedom','credit','attention']);
  if(r)add(a,'age',n+'在今天的赛后找到了你。',.25,['freedom','proof','attention']);
 }
 for(const d of b.draft){
  const g=m.them.find(r=>r[0]===d.id)?.[1];
  if(d.y>=F.y||!g||!at(d.a))continue;
  add(d.a,'draft','第'+d.y+'季选秀时，你选了'+N(d.a)+'，同轮没选'+N(d.id)+'。今天'+N(d.id)+'替对手进了'+g+'球。',11,['defy','proof']);
 }
 for(const v of F.acts.slice(-30)){
  if(v.k==='机会'&&last('promise/'+v.y+'-'+v.a)>10&&v.fo?.includes('教练失约')&&at(v.a))add(v.a,'promise','第'+v.y+'季，你没兑现给'+N(v.a)+'的出场承诺。今天他上场了。',7,['defy','proof'],null,v.y);
  if(v.k==='物品'&&last('resent/'+v.y+'-'+v.a)>10&&v.fight&&ids.includes(v.b)&&ids.includes(v.a)&&v.a!==v.b&&C.rel(v.a,v.b)<=0)
   add(v.a,'resent','第'+v.y+'季，'+N(v.a)+'和'+N(v.b)+'曾为'+(v.item||'一件私人物品')+'动过手。两人到现在都不亲近。',6,['defy','proof'],v.b,v.y);
 }
 // A past loser can initiate a new confrontation. Retain both names and the actual action.
 for(const u of D.log.filter(v=>!v.spent&&v.y<F.y&&ids.includes(v.loser)&&ids.includes(v.winner))){
   if(C.rel(u.loser,u.winner)>0||!at(u.loser))continue;
   add(u.loser,'grudge','第'+u.y+'季，'+N(u.loser)+'输给'+N(u.winner)+'，按约'+u.penalty+'。今天两人又在更衣室碰上了。',7.7,['defy','proof'],u.winner);
 }
 return ns;
}
// An action describes the need it can meet and the resources it would touch.
// Every conflict needs a second, independently interested party. We do not roll
// consequences until the coach has answered and the next match has been recorded.
const proposals=[
 ['age regular','visibility','谁在喊我','audio','我想调一下今天的场边录音。热身时有人一直喊我的全名，连我小名都知道。'],
 ['age regular','visibility','更衣室的回声','audio','我在更衣室试唱了两句，怎么刚才球迷在通道里接着唱了下去？能查查麦克风吗？'],
 ['regular age','credit','鞋底的签名','auction','我想把今天穿的鞋拍卖做公益。球迷要我签在鞋底，说怕别人穿。'],
 ['age regular','visibility','全队的表情包','auction','有人想买我今天那张打哈欠的照片做表情包。我能拿它给球迷会筹点钱吗？'],
 ['regular age','rest','一路无声','trip','今天回程大巴让我选一次音乐行吗？我准备了一张专辑，全是雨声。'],
 ['age regular','rest','车窗上的路线','trip','回程想请司机绕一下路。直走是对手的球迷酒吧，我穿这身衣服过去不太方便。'],
 ['age regular','repair','镜子里的号码','print','我想给自己的训练背心印个反过来的号码，这样看镜子练动作才顺眼。'],
 ['regular age','credit','走丢的洗衣袋','print','能在我的洗衣袋上印个大头像吗？今天第三个人跟我说他拿错了。'],
 ['age regular','visibility','小号球衣','gift','能把今天的球衣给场外那个举牌的小孩吗？他的牌子比他本人还高。'],
 ['regular age','rest','被盯上的靠枕','gift','我想拿一只大巴上的队徽靠枕回家。赛后我在车上比在家里睡得熟。'],
 ['age regular','visibility','认错人','correction','场外有球迷管我叫队友的名字，还要我签在他照片上。能帮我澄清一下吗？'],
 ['age regular','visibility','我没退役','correction','今天球迷问我退役后的生活怎么样。我才发现展馆把我放进了名宿墙。能把我摘下来吗？'],
 ['pass','credit','助攻收据','print','每送一次助攻就给我印张收据吧。下次射手说没人给他传球，我好拿给他看。'],
 ['missing dropped','minutes','隐形人','correction','我今天又没上场，可球迷给我的赛后评分排进了前三。能告诉他们我一直坐在场边吗？'],
 ['leak','repair','到底谁喊的','audio','今天守门时我听见有人在喊“出来”，还以为是自家后卫。我能听一下当时的录音吗？'],
 ['clean','credit','一场没用上的东西','auction','我想把刚才没派上用场的备用手套拿去义卖。你说能不能写“零封纪念，九成九新”？'],
 ['missing dropped','visibility','没穿脏的球衣','gift','今天没轮到我上场。那件没穿的比赛球衣能不能给一直在替补席后面给我加油的球迷？'],
 ['striker','escape','越走越远','trip','今天回程能不能从另一道门上车？每回走正门都有人问我下一球是哪年。'],
 ['many first dry score nemesis','credit','签名球去哪了','auction','我想把一颗全队签名的球拿去义卖。今天我进了球，总算可以把名字签在正面了吧？'],

 // Required evidence, goal, distinctive action, resources, first-person request.
 ['missing dropped promise','minutes','借我一件背心','review bench','队内对抗赛让我穿主力背心踢一节吧。我到底跟不跟得上他们，试一次就知道了。'],
 ['missing dropped promise','minutes','替补席的考题','review bench','给我一份和主力一样的战术考题，名字糊上再打分。'],
 ['missing dropped','visibility','比赛日第二现场','screen bench','赛前拍一段替补热身吧。我妈每周都看直播，以为我已经辞职了。'],
 ['missing dropped','minutes','我要踢对面','bench review','下次演练对手的打法让我带那一组。要是主力输了，能听我说五分钟吗？'],
 ['promise','account','白纸黑字','office','以后谈出场能留个双方签字的副本吗？上回您说过的话，我没法拿出来。'],
 ['draft','account','选秀那一页','office screen','能把当年选我的那段球探评语找出来吗？我想知道，您当时看中了我哪一点。'],
 ['draft','proof','同一届的两个人','review','把我俩今天的录像放在一起看吧。他进了球，我想知道除了那一脚还差在哪儿。'],
 ['grudge resent','boundary','两把钥匙','kit bench','给我换个柜子吧。我不想再跟他碰面时还得让他挪一下胳膊。'],
 ['grudge resent','account','签收簿','office kit','以后我俩借东西都得签字，口头说的不算。这回连笔我也自己带。'],
 ['striker','proof','门前的最后一脚','review','把我最近几场在禁区里的跑位剪出来。真是我跑不到点上，我认。'],
 ['striker','escape','别再数了','screen office','能让队刊别再写我多久没进球了吗？我爸一看标题就知道今天该不该给我打电话。'],
 ['striker','luck','那双退役的鞋','kit ritual','我想把旧球鞋从俱乐部展柜里拿回来。哪怕就穿着热身，我也想换换运气。'],
 ['striker','proof','进球才开张','meal pledge','我出钱订个蛋糕，下一场我进了球才能切。先别写日期，拜托了。'],
 ['leak','repair','门后那台机器','review kit','下场热身时把训练摄像机架到门后吧。我想看清楚自己往哪边多迈了那一步。'],
 ['leak','repair','墙从哪儿漏的','review','我想把后防线叫来复盘丢球。我要是喊错了，大家都能听见。'],
 ['leak','proof','零封才下锅','meal pledge','下场我守门不丢球，我亲自给后防线做宵夜。谁帮我把食堂借下来？'],
 ['leak','escape','球门里的麦克风','screen','把球门后那路收音从花絮里关掉行吗？我喊的是人名，听着像在骂人。'],
 ['clean','credit','没人上镜的那半边','screen','这次零封能给后卫们做个集锦吗？每次都从我扑球那一秒开始剪，他们白跑了。'],
 ['clean','credit','手套上还有位置','kit','能把今天这副手套送进展柜吗？后卫们都得签名，地方不够我就只签姓。'],
 ['clean','luck','门将的洗衣袋','kit ritual','这件零封的球衣让我单独保管到下次热身行吗？洗肯定洗，我自己盯着洗。'],
 ['clean','credit','后卫专桌','meal','我想在餐厅请今天帮我零封的队友吃饭。前锋闻着味来了也得自己掏钱。'],
 ['new','visibility','第一次点名','screen','下期队刊能把我的名字标个读音吗？看台上至少喊出了三个版本。'],
 ['new','credit','第一次检票','kit','今天那张出场名单的原件能归我吗？我想裱起来，就挂在闹钟上面。'],
 ['return new','minutes','再踢一遍','review','今天上场时，我总担心自己跑错地方。能把我今天跑过的路线投到战术板上吗？'],
 ['new','visibility','替我介绍一下','bench ritual','能让我在更衣室正式介绍一下自己吗？刚才大家叫我新来的，连我自己都快习惯了。'],
 ['dry','luck','原封不动','ritual kit','下场热身能照今天的顺序摆训练器材吗？好不容易进了一个，我想少改一样算一样。'],
 ['dry','credit','取消倒计时','screen','今天终于进球了。队刊能把我的进球荒专栏换成进球集锦吗？哪怕只够放一遍慢动作。'],
 ['first many dry score nemesis','credit','球衣上的草印','kit','我想把今天这件进球球衣送给看台上的小球迷。洗掉草印他可能就不信是这件了。'],
 ['first many dry score nemesis','credit','谁先抱到我','screen','进球那段录像能多留五秒吗？我答应把第一个冲过来抱我的队友也放进海报里。'],
 ['first many dry score nemesis','visibility','广播员歇一轮','screen ritual','下次我进球，现场广播能让我自己来喊名字吗？我已经录好三种长度了。'],
 ['first many dry score nemesis','credit','进球菜单','meal','今天进球我请客，能借食堂开一桌吗？大家点菜的时候别按我的税前工资算。'],
 ['first many dry score nemesis','proof','再来一个','pledge kit','这双进球的鞋先别收进纪念柜。下一场我再进一个，就把它捐给球迷会。'],
 ['pass','credit','提前三秒','screen review','回放能从我传球时开始吗？每次看集锦，我都像是跑来和射手合影的。'],
 ['pass','credit','最后一传也有份','kit office','进球纪念球上能留个助攻者的签名位吗？我不想再签在气嘴上了。'],
 ['pass','credit','给传球人的茶','meal','我想请今天给队友做球的人喝下午茶。能借餐厅的包间吗？不许只看进球榜发请帖。'],
 ['pass','proof','再喂一脚','review pledge','下场我再助攻一次，就给小队员讲一堂传球课。能先借块战术板备课吗？'],
 ['regular record','rest','免打扰的座位','bench','跟队跑了这么多趟，能在大巴上留个安静的座位吗？我每回睡着都得被叫起来唱歌。'],
 ['regular record','rest','一顿清净饭','meal','最近比赛多，我想在餐厅划一张不谈足球的桌子。连盐罐都别拿来排阵。'],
 ['regular record','rest','耳机公约','office bench','跟队这么多场，我就求一个规定。回程大巴上，想听自己进球解说的必须戴耳机。'],
 ['regular record','rest','把冰桶借我','kit','我想借个折叠冰桶做恢复。公用的那个每次排到我时，那桶水已经适合养鱼了。'],
 ['regular record','credit','出勤奖','office','给经常上场的人留一份盖章的出勤记录行吗？家里人还以为我每周就上九十分钟班。'],
 ['record','credit','一张长票','screen kit','能把我这些场次的比赛票拼成一张海报吗？留点空，我还打算继续踢。'],
 ['new age','visibility','我有名字','bench office','能给更衣室每个柜子贴上名字吗？今天又有人把我叫成了我的号码。'],
 ['age regular','repair','训练场的刻度','review kit','我想借几只标志桶复盘今天的跑位。刚才用矿泉水瓶排了一遍，排到一半让人喝了。'],
 ['age regular','repair','从看台再看一次','review screen','我想听一遍今天的看台录音。场上听不清队友喊话，想知道是哪一段助威声盖过去的。'],
 ['age regular','visibility','球星卡上的身高','office screen','能给我更新一下官网资料吗？今天赛前介绍我的身高，比队医刚量的多了半个头。'],
 ['age regular','rest','给腿留个位置','bench kit','踢完这场我只想伸直腿坐一会儿。能把大巴前排那两箱饮料搬走吗？'],
 ['age regular','rest','散场之后','meal','能给赛后留下来做恢复的人留一锅热饭吗？今天我回来时只剩菜单了。'],
 ['age regular','repair','慢一点的复盘','review','我想把今天的比赛慢放看一遍。上回助教按两倍速放，说这样看我启动快多了。'],
 ['age regular','visibility','球员通道合照','screen','赛前球员通道的照片能重选一张吗？这张我的脸刚好被裁判的旗子挡住了。'],
 ['age regular','rest','最后一班车','office','赛后班车发车时间能写在白板上吗？我今天刚洗完头，司机已经按了三遍喇叭。'],
 ['age regular','repair','另一只脚','kit review','我想借训练用的弹力绳练练弱侧脚。今天两只脚像是临时组的队。'],
 ['age regular','rest','赛后储物柜','kit','能给我的湿球衣找个单独的晾衣架吗？今天收包的时候我的干衣服也能拧出水。']
].map(([facts,goal,id,tags,ask])=>({facts:facts.split(' '),goal,id,tags:tags.split(' '),ask}));

// An actor can oppose a request only if they control or share the resource.
// A mechanism spans all its props. Changing a name or a punchline cannot reset it.
const obstacles=[
 ['audio','audio','assistant','care'],['auction','auction','fan','aim'],['trip','trip','assistant','direct'],['print','print','chair','aim'],['gift','gift','assistant','duty'],['correction','correction','fan','care'],
 ['consent','screen','assistant','duty'],['sponsor','screen','chair','aim'],
 ['voice','screen','fan','direct'],['cut','screen review','assistant','firm'],
 ['schedule','review','assistant','duty'],['blind','review','assistant','firm'],
 ['custody','kit','assistant','duty'],['rent','kit','chair','aim'],
 ['service','meal','chair','duty'],['bill','meal','chair','aim'],
 ['queue','meal bench','assistant','care'],['vote','bench ritual','assistant','direct'],
 ['exception','office bench','chair','firm'],['minutes','office','assistant','duty'],
 ['trial','office ritual','assistant','care'],['pledge','pledge','assistant','firm'],
 ['ritual','ritual','assistant','duty'],['swap','review bench','assistant','care'],
 ['tag','kit','assistant','direct'],['partner','review ritual','assistant','care']
].map(([id,tags,job,trait])=>({id,tags:tags.split(' '),job,trait}));

// Specific restrictions override broad resource classes, e.g. an internal
// video is never a proposed advertisement. An old quarrel involves its two parties.
const narrow={
 '进球才开张':'pledge','零封才下锅':'pledge','再来一个':'pledge','再喂一脚':'pledge',
 '两把钥匙':'exception vote','签收簿':'exception minutes','选秀那一页':'minutes',
 '同一届的两个人':'schedule cut','比赛日第二现场':'sponsor voice','没人上镜的那半边':'cut voice sponsor','一张长票':'sponsor voice','别再数了':'voice minutes','球门里的麦克风':'consent minutes',
 '把冰桶借我':'custody','给腿留个位置':'vote','赛后储物柜':'custody rent',
 '第一次检票':'custody','那双退役的鞋':'custody','球衣上的草印':'custody',
 '手套上还有位置':'tag custody','原封不动':'ritual','广播员歇一轮':'voice sponsor',
 '替我介绍一下':'vote','最后一传也有份':'minutes exception','免打扰的座位':'vote queue',
 '从看台再看一次':'schedule cut','第一次点名':'voice minutes','球星卡上的身高':'minutes',
 '门后那台机器':'custody rent','给传球人的茶':'bill','进球菜单':'bill service',
 '后卫专桌':'bill service','最后一班车':'trial minutes',
 '提前三秒':'cut voice sponsor','取消倒计时':'voice sponsor cut','谁先抱到我':'consent cut sponsor',
 '白纸黑字':'minutes exception','训练场的刻度':'custody schedule partner',
 '另一只脚':'custody partner rent','我有名字':'trial minutes vote',
 '出勤奖':'minutes exception','球员通道合照':'consent voice sponsor','散场之后':'service',
 '耳机公约':'vote trial','一顿清净饭':'vote trial','门将的洗衣袋':'custody ritual',
 '借我一件背心':'schedule swap','替补席的考题':'blind schedule','我要踢对面':'schedule swap',
 '再踢一遍':'schedule cut','墙从哪儿漏的':'cut schedule','门前的最后一脚':'cut schedule',
 '慢一点的复盘':'schedule cut'
};
function compatible(p,r){
 return narrow[p.id]?narrow[p.id].split(' ').includes(r.id):r.tags.some(t=>p.tags.includes(t));
}
const preference={credit:'aim',proof:'firm',rest:'care',repair:'duty',account:'firm',boundary:'firm',visibility:'direct',minutes:'aim',escape:'direct',luck:'duty'};
// A remembered favor is a transferable demand for time, never an automatic yes.
// Resolve against the named ledger row, not a different debt between the same people.
const errands=[
 ['客串','去球迷会扮吉祥物','球迷会','服装按他的身高订好了','光是那个头套就得单买一张车票'],
 ['看店','替球迷商店值一次晚班','店长','收银员还没教他怎么找零','进店的第一位顾客要求他给找回来的零钱签名'],
 ['陪练','给社区点球赛当门将','主办方','对面排了二十个小学生','比赛踢完，小学生给门将颁了一张全勤奖'],
 ['主持','主持球迷会的赛后竞猜','球迷会','答案得提前锁进保险箱','第一题是猜今晚的主持人是谁'],
 ['录音','录一段球迷专线的等候音','电台','一句话得录六种心情','导演最满意的一条是“您到底还要等多久”'],
 ['签售','去旧球衣义卖摊签名','摊主','摊上全是别人的球衣','买主追着问能不能擦掉签名便宜点'],
 ['裁判','当员工食堂包饺子大赛的裁判','厨师长','得把每一盘都尝一遍','最后端上来的是饮水机旁临时成立的代表队'],
 ['叫醒','去给儿童夏令营吹起床哨','营长','凌晨五点半就得报到','营长先收到一张举报哨声扰民的纸条'],
 ['领唱','站在看台最前面领唱新队歌','球迷会','歌词里有四个绕口令','看台上学得最快的是他唱错的那句'],
 ['上镜','给新款雨衣拍淋雨广告','导演','水车只能借到一小时','拍完以后天气预报终于准了一回，出了太阳']
];
// Two independent plans can collide on a single real-world resource. The
// capacity, fallback, and affected parties are fixed before showing the dialog.
const stock=[
 ['替补席后面','比赛日通道的一张家属入场券','每人半场，进出时重新验票','chair',
   ['care','带我爸去看看我平时坐哪儿','他一直想试试那张椅子有没有加热。'],
   ['firm','请我哥近距离听教练指挥','他总觉得自己在家喊战术也管用。'],
   ['direct','带我姐来参观球员通道','她这次保证不把我的小名喊出来。'],
   ['aim','请我舅舅来拍张照','他要挂在自家店里，照片下面写本店赞助过我的第一双球鞋。']],
 ['雨棚下','球场雨棚下最后一块空地','各用半块地','assistant',
   ['care','给等签名的孩子搭个签名台','他们都带了笔，唯独没带纸。'],
   ['firm','给新球鞋喷防水剂','瓶子上写着不能淋雨，我也想问问厂家。'],
   ['direct','给球迷录一段报天气的视频','我得找个背阴的地方，手机屏幕亮度调满了。'],
   ['duty','临时晾一下队里的训练标志衫','我答应队务今天一定还他干的。']],
 ['队刊的摄影棚','摄影棚今天最后一个时段','一人拍十分钟','fan',
   ['care','替队里的小球童拍一套证件照','上次他们全穿同一个号码，认不出来。'],
   ['firm','重拍我的赛季定妆照','大屏幕上那张脸比输了比赛还难过。'],
   ['direct','给俱乐部拍一套表情包','摄影师说我正常发挥就够了。'],
   ['aim','给我自己的二手球鞋拍几张照片','转卖平台非让我证明鞋子和脚都属于我。']],

 ['末班车','球队大巴最后两个空座','两个人得各自腾出一个座位','chair',
   ['care','接刚下夜班的父母','他们把我小时候坐过的折叠凳都带来了。'],
   ['aim','捎上为我拍纪录片的两名摄影师','他们说要拍到我最自然的一面，现在让我重新上车三遍。'],
   ['duty','带两名错过接驳车的球童回去','他们给司机画了张地图，球场比整个城还大。'],
   ['direct','带给我助威的两个老同学参观','我说全队都认识他俩。教练，等会儿麻烦您装一下。']],
 ['空球门','训练结束后唯一没收走的球门','每人只用半段时间','assistant',
   ['firm','跟一台发球机比命中率','我向厂家投诉它不准，厂家让我先证明自己准。'],
   ['care','陪放学赶来的小朋友练点球','孩子自带裁判，就是他亲哥。'],
   ['direct','补拍一条倒钩教学视频','开头和结尾都录好了，就差倒钩。'],
   ['duty','替装备组测一张新球网','厂商说不挂衣服就行。']],
 ['空版面','明天队报最后半页','两篇各砍一半','fan',
   ['aim','登一张自己设计的球星卡','我把缺点也写上了。字体有点小。'],
   ['care','登一份球迷失物招领','一只左脚鞋。右脚那位说他急着回家。'],
   ['direct','登一篇更衣室漫画','我没画名字。画了发际线。'],
   ['firm','公开回应球迷给自己的外号','就一个要求，别把那个外号放在标题里。']],
 ['厨师下班前','厨师收工前最后一锅热水','两个人各分半锅','assistant',
   ['care','给来帮忙的志愿者煮面','他们在外面站了一天，问我能不能多下一个蛋。'],
   ['duty','给全队泡一壶姜茶','感冒我治不了，至少把嗓子辣通。'],
   ['direct','煮一袋从老家带来的饺子','里面有一颗包了辣椒。我也不知道是哪颗。'],
   ['aim','试做自己代言的速食汤','标签写三分钟，我那条广告都播完四遍了。']],
 ['最后一张通行证','今晚唯一还可分配的场边摄影证','两位摄影师分时段入场','chair',
   ['care','让拍了十年球队的老球迷进场','他拍过我第一场比赛，镜头盖忘了摘。'],
   ['aim','请经纪公司来拍个人宣传照','他们要求我看起来很忙。所以我准备拿两部电话。'],
   ['direct','让妹妹交一份摄影课作业','题目叫《劳动的人》。我得先向她证明这是份工作。'],
   ['firm','请一直批评自己的记者近距离看看','他每次说我站着不动。上次给我配了张照片，当然不动。']],
 ['洗衣房','今晚最后一个洗衣时段','两个人的东西分袋同洗','assistant',
   ['care','帮球童洗一批淋湿的背心','我说这事我包了。他们又搬来两袋。'],
   ['firm','把自己的训练服再洗一次','队友说我今天跑得少，衣服闻起来不赞成。'],
   ['direct','洗自己带来的吉祥物外套','上次穿它的人好像在里面吃过火锅。'],
   ['duty','清洗明天训练要用的分队服','我翻了三遍洗衣说明，没找到“混着泥”的选项。']],
 ['球场广播','下一次球迷日广播剩下的三十秒','每人十五秒','fan',
   ['care','感谢专程赶来的老球迷','他们说听完再走。司机也在听。'],
   ['aim','宣传自己的慈善义卖','我连运费都能背出来了。'],
   ['direct','向看台上的家人报平安','我妈总以为我踢球受伤。想让她听我喊一嗓子。'],
   ['duty','替队务招募志愿司机','上次报名的人很多。只有一个带了驾照。']]
];
function clash(C,m){
 const {D,ids,F,name:N,P,rel,rnd,last,remember}=C;
 const pool=[];
 for(const [site,item,split,job,...wants] of stock){
  if(last('site/'+site)<3)continue;
  const free=wants.filter(w=>last('want/'+w[1])>=10);
  if(free.length<2)continue;
  const cast=ids.filter(i=>m.us.some(v=>v[0]===i));
  const pairs=free.flatMap(w=>cast.map(i=>({i,w,rank:P(i)[w[0]]*.48+C.castScore(i,site)*.35+rnd(w[1]+i)})));
  const first=weight(pairs,v=>v.rank);
  if(!first)continue;
  const second=weight(pairs.filter(v=>v.i!==first.i&&v.w!==first.w),v=>v.rank-.18*rel(v.i,first.i));
  if(second)pool.push({site,item,split,job,first,second});
 }
 const q=weight(pool,v=>v.first.rank+v.second.rank+2*rnd(v.site));
 if(!q)return;
 const {site,item,split,job,first:{i:a,w:X},second:{i:z,w:Y}}=q;
 const u=F[job],j=F.jobs[u]+N(u),x=N(a),y=N(z);
 const lines=[say(a,'我想'+X[1]+'。'+X[2]),say(z,'我得'+Y[1]+'。'+Y[2])];
 const modes=['order','error','draw','relay','claim','voteRoom','clock','relinquish','delegate','buddy'].filter(k=>last('booking/'+k)>=3);
 const mode=weight(modes.filter(k=>last('matchup/'+site+'/'+k)>=10),k=>Math.min(10,last('booking/'+k))+rnd('rule/'+k)*3);
 if(!mode)return;
 const choice=rnd('coin')<.5?a:z,second=choice===a?z:a;
 const account={
  order:N(choice)+'先登记，'+N(second)+'晚了两分钟。',
  error:'纸上写着'+N(choice)+'，手机上登记的却是'+N(second)+'。两人都收到了确认通知。',
  draw:'两人登记时间相同。'+N(choice)+'提议用抽签来决定，另一人要求当面抽。',
  relay:N(choice)+'想转给'+N(second)+'，条件是对方下回得帮忙。两人争论这种事到底能不能有条件。',
  claim:N(choice)+'先取得了口头同意，但'+N(second)+'拿着唯一一张盖章的凭证。',
  clock:'登记截止前，系统里只有一份申请。另一份是补交的，补交的人坚持自己发过消息。',
  relinquish:'两人争了半天，各自宣布退出。等旁人走光，两人又分别来问你还来不来得及。',
  delegate:'经办人想按实际需要挑一个，双方都担心私下决定不公平。',
  buddy:N(choice)+'替'+N(second)+'报了名，交完才想起自己也需要。两人现在争着说应该让给对方。',
  voteRoom:'两人都没预约。队友提议由更衣室投票，'+N(second)+'担心会变成比人缘。'
 }[mode];
 const descriptions={clock:'迟到的消息',relinquish:'谁也不要了',delegate:'谁来选',buddy:'你先请',order:'两份预约',error:'谁登错了名字',draw:'同一秒',relay:'有条件的让步',claim:'口头约定',voteRoom:'比人缘吗'};
 remember('booking',mode);remember('matchup',site+'/'+mode);
 const choices=[move('split','试着协调，'+split,'两人和现场负责人都同意才行，否则维持先后顺序。'),
  move('first','照登记顺序，优先给'+N(choice),'你让'+j+'照登记顺序处理，不能临时插队。')];
 if(mode!=='order'){
  const alternative={
    clock:move('deadline','核对截止前的登记，只认系统时间','请经办人调出原始记录。'),
    relinquish:move('exit','尊重两人当众退出的决定','当场通知两人，名额不再保留。'),
    delegate:move('judge','委托经办人评估，事后说明理由','只听取当事人的需求，不许找人游说。'),
    buddy:move('reserve','尊重最早代为登记的那一份','这次不更改登记人。'),
    error:move('check','请经办人核对最初的登记','若无法核实就取消这次分配。'),
    draw:move('draw','让两人当面抽签，结果当场公示','只有两人都接受才抽签。'),
    relay:move('owe','允许当面商量，不能强迫还人情','双方同意才记下这笔人情。'),
    claim:move('stamp','以盖章的凭证为准','由经办人向先取得口头同意的人解释。'),
    voteRoom:move('ballot','请其他队员匿名表决','当事人不投票，票数相同就暂不分配。')
  };
  choices[1]=alternative[mode];
  choices[0]=move('split','让双方试试这个办法，'+split,'谈不拢就暂停这次分配。');
 }
 const audit={a,z,mode,fact:'capacity',base:'clash',shape:'clash/'+mode,official:u,motive:X[0]+'/'+Y[0],action:X[1]+' / '+Y[1]};
 const title=site+' · '+descriptions[mode];
 remember('site',site);remember('want',X[1]);remember('want',Y[1]);mark(C,audit.shape,a,z);D.series.push(audit);
 return {a,b:z,key:audit.action,family:'clash',participants:[u],later:true,title,audit,lines,choices,
 recall:item+'，'+x+'和'+y+'都想要。'+j+'来找你做决定。'+account,
 plan:{...audit,site,choiceId:choice,first:['clock','error'].includes(mode)?(rnd('ledger')<.5?a:z):choice,split,item,X:X[1].replaceAll('我','他'),Y:Y[1].replaceAll('我','他'),reminder:x+'想'+X[1].replaceAll('我','他')+'，'+y+'想'+Y[1].replaceAll('我','他')+'。'}};
}
function allocate(C,o){
 const {F,P,rel,rnd,name:N,D}=C,{a,z,official:u,choiceId:w,policy:k}=o;
 const loser=w===a?z:a,path=[o.mode,k],effects=[],chances=[],lines=[];
 const end=text=>({text,lines:[text],path,chances,effects});
 if(!C.ids.includes(a)||!C.ids.includes(z)||!C.staff.includes(u))return end('申请人或经办人已不在队，预约退回。');
 const check=(i,p)=>{const odds=bound(p),ok=rnd('allow/'+i+o.id)<odds;chances.push([i,Math.round(odds*100),ok]);return ok};
 if(k==='split'){
  const refusal=[a,z,u].find(i=>!check(i,.74+.06*P(i).care+.07*rel(i,F.coach)+(i===u?0:.07*rel(i,i===a?z:a))));
  if(!refusal){
    path.push('share');effects.push([a,z,1]);
    return end(N(u)+'协调成功，'+o.split+'。'+N(a)+'和'+N(z)+'把两张申请订在一起，两个人的事都办了。');
  }
  path.push('blocked');lines.push(N(refusal)+'不同意这个折中办法。');
 }
 if(k==='split'&&o.mode!=='order')return end(lines.join('')+'双方没能共用，这次暂不分配。');
 if(k==='exit'){
   path.push('withdraw');effects.push([a,z,P(a).care+P(z).care>=0?1:-1]);return end('名额取消了。两人这才发现，对方后来也偷偷找过你。');
 }
 if(['deadline','judge','reserve','ballot','draw','stamp','check'].includes(k)){
  let winner;
  if(k==='judge'){
   winner=check(u,.5+.08*(P(a).duty-P(z).duty))?a:z;
   lines.push(N(u)+'比较了双方的准备情况，把评语同时交给两人。');
  }else if(k==='reserve')winner=loser;
  else if(k==='deadline'){winner=o.first;lines.push('系统里只有'+N(winner)+'及时登记。')}
  else if(k==='ballot'){
   const voters=C.ids.filter(i=>i!==a&&i!==z);
   const n=voters.filter(i=>check(i,.5+.11*(rel(i,a)-rel(i,z)))).length;
   lines.push(N(a)+'拿到'+n+'票，'+N(z)+'拿到'+(voters.length-n)+'票。');
   if(n*2===voters.length){path.push('tie');return end(lines.join('')+'平票，这次谁也没拿到。')}
   winner=n*2>voters.length?a:z;
  }else if(k==='draw'){
   if(![a,z].every(i=>check(i,.84+.05*P(i).duty))){path.push('decline');return end('临到抽签有人反悔，两人都没有拿到名额。')}
   winner=check(a,.5)?a:z;
  }else if(k==='stamp')winner=loser;
  else{
   if(!check(u,.86)){path.push('missing');return end('没找到原始记录。两份通知一并撤回。')}
   lines.push('登记簿的底联上有'+N(o.first)+'的签字。');winner=o.first;
  }
  path.push(winner===a?'a':'z');effects.push([winner,F.coach,1]);
  if(k==='stamp')effects.push([w,F.coach,-1]);
  return end(lines.join('')+N(winner)+'拿到了名额，可以'+(winner===a?o.X:o.Y)+'了。');
 }
 const help=(k!=='owe'||check(loser,.68+.09*rel(w,loser)))&&check(w,.42+.12*rel(w,loser)+.08*P(w).care);
 path.push(help?'yield':'queue');
 if(help){
  D.log.push({type:'favor',creditor:w,debtor:loser,y:F.y,what:o.site+'让位'});
  effects.push([w,loser,1]);
  lines.push(N(w)+'有优先权，却主动让了出来。'+N(loser)+'得以'+(loser===a?o.X:o.Y)+'，欠了他一次人情。');
 }else{
  lines.push(N(w)+'按登记计划办成了自己的事，得以'+(w===a?o.X:o.Y)+'。'+N(loser)+'只能另想办法。');
  if(P(loser).firm>0)effects.push([loser,F.coach,-1]);
 }
 return end(lines.join(''));
}

// Keep the proposition and its speaker when shifting from dialogue to
// narration. No new event or relationship roll during rendering.
function speakOnce(C,key,id,words,summary){
 const last=C.last('quote/'+key);
 C.remember('quote',key);
 return last>=10?say(id,words):summary;
}
function collect(C,m){
 const {D,F,P,ids,name:N,rel,rnd,last}=C;
 const debts=D.log.filter(v=>v.type==='favor'&&!v.spent&&!v.called&&!v.tried&&ids.includes(v.debtor)&&ids.includes(v.creditor)&&v.y<F.y);
 const row=weight(debts,v=>P(v.creditor).firm*.18+rnd(v.what+v.creditor));
 if(!row)return;
 const a=row.creditor,z=row.debtor,x=N(a),y=N(z),h=C.side(z,'ally',[a]),w=N(h);
 if(!h)return;
 const job=C.take(errands.filter(v=>!['看店','叫醒'].includes(v[0])&&last('errand2/'+v[0])>=10),'errand2');
 if(!job)return;
 const [noun,task,host,catch0]=job;
 const played=m.us.some(l=>l[0]===z);
 const options=[
  ['proxy',P(h).care+rel(h,z),rel(h,z)>=0],
  ['terms',P(z).firm-rel(a,z),true],
  ['doubleDebt',P(a).direct,D.log.some(v=>v.type==='favor'&&v.creditor===z&&v.debtor===a&&!v.spent&&!v.called)],
  ['witness',P(h).direct-rel(z,a),true],
  ['splitBill',P(z).care+P(a).duty,played]
 ].filter(([k,,yes])=>yes&&last('core/'+k)>=3);
 if(!options.length)return;
 const mode=weight(options,([k,n])=>n*.4+rnd(k)*2)[0];
 const recall='第'+row.y+'季那次“'+row.what+'”，'+x+'帮了'+y+'的忙。'+y+'还欠他一次人情。';
 const lines=[x+'原定'+task+'，现在才知道，'+catch0+'。',speakOnce(C,'ask-back',a,y+'，上回那件事，咱们今天结账怎么样？',x+'想请'+y+'替自己'+task+'，用这件事还掉当年的人情。')];
 const choices=[],offer=(...q)=>choices.push(move(...q));
 const assistant=F.assistant;
 let alt;
 if(mode==='proxy'){
  lines.push(speakOnce(C,'third',z,'我问过'+w+'了，他愿意替我去。',y+'私下联系了'+w+'，商量由他代为出席。'),speakOnce(C,'transfer',h,'我是答应了。可做完以后，你俩谁欠我？',w+'肯接下这件差事，条件是'+y+'下次也得帮他一次。'));
  offer('pass','三人都同意才能转手，由'+y+'欠'+w+'一次','先由本人和主办人确认，再算这笔账。');
 }else if(mode==='terms'){
  lines.push(say(z,'我答应的时候可没听说过“'+catch0+'”。'),N(assistant)+'拿出当初的记录，只写了四个字。“下回帮忙”。');
  offer('release','原约定不含这件差事，允许拒绝','让两个人亲自谈，拒绝也不强行销账。');
 }else if(mode==='doubleDebt'){
  alt=D.log.find(v=>v.type==='favor'&&v.creditor===z&&v.debtor===a&&!v.spent&&!v.called);
  lines.push(say(z,'第'+alt.y+'季“'+alt.what+'”那回呢？是你欠我！'),N(assistant)+'把两条记录并排写在了战术板上。');
  offer('cancel','征求双方同意，两笔抵消','同意抵消就各自负责原来的安排。');
 }else if(mode==='witness'){
  lines.push(y+'把这段请求转发给了'+w+'，请他评理。',speakOnce(C,'charge',h,'我就问一下，借他一天，要算利息吗？',w+'拿不准这次帮忙能不能抵掉当年那一笔，把两人又带回了你面前。'));
  offer('witness','请'+w+'当面调解，不公开细节','由当事人决定是否接受调解。');
 }else{
  lines.push(speakOnce(C,'share-job',z,'我刚踢完一场，能不能两个人一块儿去？',y+'想和'+x+'一起去，一个人恐怕应付不来。'),N(assistant)+'说得先和'+host+'确认，名单上只有一个名额。');
  offer('share','申请两人同去，办完就算两清','任何一方不同意，就按原名单办。');
 }
 offer('keep','维持原名单，这次不还人情','你让'+x+'履行自己接下的差事。');
 if(rnd('first')<.5)choices.reverse();
 const audit={mode,a,z,base:'favor',fact:'debt',source:row.y,shape:'favor/'+mode,motive:'repay',action:noun};
 mark(C,audit.shape,a,z);D.series.push(audit);C.remember('core',mode);C.remember('errand2',noun);
 row.called=F.y;
 return {a,b:z,title:'人情账 · '+noun,key:audit.shape+'/'+noun,recall,lines,choices,later:true,family:'favor',audit,
 participants:['proxy','witness'].includes(mode)?[h]:[assistant],
 plan:{...audit,h,job,what:row.what,alt:alt&&[alt.y,alt.what],reminder:x+'请'+y+'替他'+task+'。'}};
}
function repay(C,o){
 const {F,D,P,name:N,rel,rnd}=C,{a,z,h,policy:k,mode,job:[noun,task,host,,surprise]}=o;
 const row=D.log.find(r=>r.type==='favor'&&r.creditor===a&&r.debtor===z&&r.y===o.source&&r.what===o.what&&!r.spent);
 const alt=o.alt&&D.log.find(r=>r.type==='favor'&&r.creditor===z&&r.debtor===a&&r.y===o.alt[0]&&r.what===o.alt[1]&&!r.spent);
 const people=k==='pass'||k==='witness'?[a,z,h]:[a,z];
 const path=[mode,k],effects=[],chances=[],x=N(a),y=N(z),w=N(h);
 const end=text=>({text,lines:[text],path,effects,chances});
 if(!row||!people.every(i=>C.ids.includes(i))||k==='cancel'&&!alt){
  if(row){delete row.called;row.tried=F.y}
  return end('名单或人情账有了变化。这一次不找人顶替，也不改账。');
 }
 const agrees=people.every(i=>{
  const odds=bound(.67+.07*P(i).care+.09*rel(i,i===a?z:a)+.05*rel(i,F.coach));
  const yes=rnd('debt/'+i+o.id)<odds;chances.push([i,Math.round(100*odds),yes]);return yes;
 });
 const accept=agrees&&rnd('host/'+o.id)<.85;
 if(k==='keep'||!agrees||!accept&&k!=='cancel'){
  path.push(k==='keep'?'kept':!agrees?'declined':'refused');
  delete row.called;row.tried=F.y;
  if(k!=='keep'&&!agrees)effects.push([a,z,-1]);
  return end((k==='keep'?'名单没改。':!agrees?'几个人没谈拢。':host+'不愿意改名单。')+x+'亲自'+task+'。'+surprise+'。这笔人情还在。');
 }
 row.spent=true;path.push('settled');effects.push([a,z,1]);
 if(k==='cancel'){alt.spent=true;return end('两人当场把两笔账都划掉了。'+x+'自己'+task+'。'+surprise+'。')}
 if(k==='pass'){
  D.log.push({type:'favor',y:F.y,what:noun+'顶班',debtor:z,creditor:h});
  effects.push([z,h,1]);
 }
 const person=k==='pass'?w:k==='share'?x+'和'+y:y;
 return end(person+task+'。'+surprise+'。'+x+'和'+y+'两清了。'+(k==='pass'?'现在轮到'+y+'欠'+w+'一次。':''));
}

function propose(C,m){
 const {F,D,name:N,rel,P,rnd,remember,last}=C;
 const facts=evidence(C,m);
 const pool=[];
 for(const p of proposals){
  if(last('ask/'+p.id)<10)continue;
  const candidates=facts.filter(t=>p.facts.includes(t.k));
  if(!candidates.length)continue;
  const f=weight(candidates,t=>t.urgency+P(t.i)[preference[p.goal]]*(p.goal==='escape'||p.goal==='luck'?-.65:.65));
  const a=f.i;
  for(const r of obstacles){
   if(!compatible(p,r)||last('core/'+r.id)<(['audio','auction','trip','print','gift','correction','sponsor','voice','tag','blind'].includes(r.id)?10:3))continue;
   const u=F[r.job];
   if(!P(u))continue;
   const need=P(a)[preference[p.goal]]*(['escape','luck'].includes(p.goal)?-.65:.65);
   const recency=D.series.some(t=>t.motive===p.goal)?5:0;
   const equity=Math.min(6,last('core/'+r.id))*.27;
   const score=f.urgency+need+P(u)[r.trait]*.48+equity-recency+rnd(p.id+r.id)*3.2;
   pool.push({p,f,r,u,score});
  }
 }
 const chosen=weight(pool,o=>o.score);
 if(!chosen)return;
 const {p,f,r,u}=chosen,a=f.i,x=N(a),j=F.jobs[u]+N(u),mode=r.id;
 const second=['audio','trip','gift','swap','partner','queue','vote','blind','consent','service','ritual'].includes(mode)||f.who;
 const z=f.who||(second?C.side(a,['partner','service','ritual'].includes(mode)?'ally':'rival'):u);
 const y=N(z);
 const lines=[say(a,p.ask)],choices=[];
 const line=(who,s)=>lines.push(say(who,s));
 const pick=(code,s,result)=>choices.push(move(code,s,result));
 const precedent=D.rulings?.[mode];
 const inStock=mode==='gift'?rnd('supply/'+p.id)<.54:undefined;
 const predicate=f.k==='leak'?'guard':f.k==='pass'?'assist':'score';
 const target={guard:'出场守门并且球队零封',assist:'送出助攻',score:'进球'}[predicate];
 const prior=D.log.find(v=>v.type==='favor'&&!v.called&&!v.spent&&v.debtor===z&&v.creditor===a);
 const conflict=rel(a,z)<0;
 if(f.who)line(z,conflict?'上回就各说各的。这次规矩得当面讲。':'别只听他那一半。我也得有一份。');
 switch(mode){
 case 'audio':{
  const from=z,near=N(from);
  lines.push(j+'查到一条现场录音，里面还有'+near+'在跟家里打电话。');
  line(from,'要查可以。先把我跟我妈说我在队里当队长那段剪掉。');
  pick('listen','让助教戴耳机核实，只讲结论','不公开录音，助教负责辨认。');
  pick('mute','请当事人到场，一起确认删除范围','全体同意才回放，不保留副本。');break;
 }
 case 'auction':
  lines.push(j+'找来两份竞价。最高价的人要求球员亲自送货，地址在老对手的球迷酒吧。');
  line(a,'我能不能叫几个人一起去？');
  pick('deliver','球员愿意就安排人陪同送去','行程先交由俱乐部确认。');
  pick('post','坚持只寄送，允许对方撤回报价','改用邮寄，等新报价。');break;
 case 'trip':
  lines.push(j+'打开了车队的安排表。'+y+'正准备在车上跟全队视频连线，给他爸庆生。');
  line(z,'我爸还在等。能不能让我先打完这个电话？');
  pick('call','先让全车人一起祝寿，再协调他的要求','先向司机确认发车安排。');
  pick('leave','按原计划发车，两人自己商量','不得影响司机和其他队友。');break;
 case 'print':
  lines.push(j+'联系了印刷厂。对方说最少印一百张，问剩下九十九张怎么办。');
  line(a,'其实我刚才问的是能不能手写。');
  pick('sample','请厂商只做一份样品','先看对方肯不肯破例。');
  pick('pen','借他一支笔，自己解决','只许在个人用品上写。');break;
 case 'gift':
  lines.push(j+'查到这件东西已经被'+y+'列进了球迷日的抽奖清单。');
  line(z,'等等，我登记的时候明明还有两份。');
  pick('list','核对物资，真有多的才答应','以实物清点结果为准。');
  pick('replace','请登记的人协商换一份奖品','球迷会同意才改清单。');break;
 case 'correction':
  line(u,'我们可以在看台上公开更正。不过上次更正一个名字，大家反倒把错的那个记住了。');
  pick('announce','本人同意才公开澄清','请他先读一遍稿子。');
  pick('discreet','只联系负责这件事的人','不做公开说明。');break;
 case 'consent':
  lines.push(j+'核对后发现，原始材料里也有'+y+'的个人信息。');
  line(z,conflict?'他可以替我决定？':'给他看可以，传到队群里可就收不回来了。');
  pick('redact','隐去其他人的部分再交给本人','助教只保留与本人有关的部分。');
  pick('joint','请两个人一起审，缺一人同意就封存','两人都可以叫停。');break;
 case 'sponsor':
  line(u,'赞助商愿意出制作费。条件是每次出现球员名字，都得带上他们的新洗衣液。');
  line(a,'我的名字一口气就念完了。他们那一瓶得念到下半场吧？');
  pick('ad','让他自己决定接不接受冠名','球员看完样稿再签字。');
  pick('plain','不接广告，问俱乐部能否自己制作','董事长重新核算制作费用。');break;
 case 'voice':
  lines.push(x+'请球迷会帮忙传话。'+j+'说看台上也有个条件。');
  line(u,'想让我们帮忙，来一趟球迷电台吧。最后五分钟不许念稿。');
  pick('radio','让他决定是否亲自上节目解释','他得先看过节目单，再决定是否接受。');
  pick('quiet','谢绝节目，由俱乐部私下处理','不借球迷会造势。');break;
 case 'cut':
  line(u,'剪出来没问题。但前因后果都得留着，不能光挑他想看的那几秒。');
  line(a,'那能先给我一个人看吗？');
  pick('whole','放完整片段，队内一起看','助教保留上下文，先在队内放映。');
  pick('private','只给他本人看，禁止转发','助教准备单独放映。');break;
 case 'schedule':
  line(u,'训练场和录像室的时间排满了。只有我午休那半小时还空着。');
  pick('lunch','问助教愿不愿意让出半小时','不强迫加班，两人自己约时间。');
  pick('rotate','挪出一次集体复盘，征求全队同意','要用大家的时间，就让大家一起决定。');break;
 case 'blind':
  lines.push(j+'打算隐去号码，请队友互评。'+y+'看了一眼表格。');
  line(z,'不写名字就认不出来？他连画箭头都要先往右带两步。');
  pick('peer','让两名队友独立打分，再公开署名','两份评分分开提交，谁也看不见对方写了什么。');
  pick('expert','交给助教独自评，写清判断理由','助教须把理由交给本人。');break;
 case 'custody':
  line(u,'东西进出都要有人签收。上次丢了一个训练桶，盘点到最后，我自己赔了两个。');
  pick('owner','让申请人负责登记和交接','助教把签收单交给本人，签了才可以动。');
  pick('staff','由助教代管，球员只能在场时使用','不允许私自带走。');break;
 case 'rent':
  line(u,'现有器材都排了班。另租一套的钱，谁出？');
  pick('personal','愿意自费就帮他联系租借','球员先看报价。');
  pick('shared','申请全队共用，交给董事会决定','董事会只审共用方案。');break;
 case 'service':
  lines.push(j+'同意借餐厅，厨房却已经下班了。'+y+'拿到了后门钥匙。');
  line(z,'我能帮忙开门。洗碗这事，我刚才没听见。');
  pick('help','两人分工做饭和收拾，自愿才开门','谁洗碗得先定下来。');
  pick('box','改问厨房能否提前做好盒饭','不让球员进厨房。');break;
 case 'bill':
  line(u,'上回球员说请客，最后账单写的是我的名字。这回先把账说清楚。');
  pick('limit','先看菜单和人数，由他自己确认是否请客','报价交给本人，确认后开席。');
  pick('normal','只提供正常队餐，不另开席','球队按原安排供餐。');break;
 case 'queue':
  lines.push(j+'翻开预约本。时间最合适的那一栏已经写着'+y+'的名字。');
  line(z,conflict?'又要我让？':'我也等了好几天。能给我留下一次吗？');
  pick('trade','让两人协商先后，愿意让位就记个人情','不准直接涂掉原来的名字。');
  pick('first','先到先得，维持原预约','助教保留原顺序。');break;
 case 'vote':
  line(z,'牵涉到大家，让大家来定。没意见的人也得有个地方写没意见。');
  lines.push(j+'带来了投票箱。');
  pick('poll','全队匿名表决，过半才试行','每名在队球员一票，平票维持原状。');
  pick('veto','不改集体安排，私下协商','任何人都不能被强制参加。');break;
 case 'exception':
  line(u,'我可以为他开这个口子。明天其余人排队来找我，您也得在场。');
  pick('all','同样条件对全队开放，交俱乐部评估','董事会先算需要多少人手。');
  pick('one','只受理这次申请，不改全队规则','只研究这一次的实际情况。');break;
 case 'minutes':
  line(u,'可以给他一个书面答复。需要把您的意见一起写进去吗？');
  pick('sign','实名支持，留下可追查的签字记录','助教把你的意见写进申请。');
  pick('talk','先约当事人面谈，不代他签字','他可以在谈完后自己决定要不要递交。');break;
 case 'trial':
  line(u,'先试到下一场赛后？真不合适，到时候您得负责叫停。');
  pick('pilot','只试到下场赛后，到期听取反馈','助教记下试行截止日。');
  pick('paper','暂不试行，先征集队内意见','有支持再往下办。');break;
 case 'pledge':
  line(u,({'进球才开张':'他要是没上场，蛋糕还得在冰箱里占多久？','再喂一脚':'得跟孩子们说清楚。下场要是没上，课还开不开？','零封才下锅':'万一是替补门将零封，这顿宵夜还算不算？','再来一个':'球迷会等着回信呢。他如果没上场，那双鞋归谁？'})[p.id]);
  pick('play','只算下一场，没上场就取消约定','助教写明条件。下一场'+target+'才履约，未出场作废。');
  pick('gift','不押成绩，问他是否愿意无条件兑现','球员有权收回承诺。');break;
 case 'ritual':
  lines.push(j+'提醒，更改准备流程还得有人提前到场。');
  line(z,'我帮他一次可以。下场要是赢了，以后我是不是都得早起？');
  pick('once','只试一次，提前说好不再续期','助教在流程表上写了“仅限本场”。');
  pick('same','维持原流程，不让队友迁就','不占大家的准备时间。');break;
 case 'swap':
  line(u,'只有一组名额。'+y+'已经约好了。');
  line(z,'让给他可以。那我练什么？');
  pick('yield','让本人去谈，队友可以拒绝','助教等两人共同确认。');
  pick('split','把这段时间分成两半','两人各用半段，原本的计划得压缩。');break;
 case 'tag':
  line(u,'俱乐部要先留个展品档案。他写的说明里，自己的名字占了三行。');
  pick('write','让本人署名，交由队史馆审核','馆方可以退稿，不能替他改字。');
  pick('neutral','只留比赛日期和物品名称','不用球员自己写的说明。');break;
 case 'partner':
  lines.push(j+'要求找个队友陪练。'+y+'看完安排，指了指自己。');
  line(z,'到底是陪他练，还是留下来帮他收器材？');
  pick('pair','两人自愿结伴，轮流收拾','助教等对方亲自答复。');
  pick('solo','批准个人练习，自己负责收拾','不占队友时间。');break;
 }
 if(prior&&['partner','ritual','swap','service','queue'].includes(mode)){
  lines.unshift('第'+prior.y+'季那次“'+prior.what+'”，'+x+'帮过'+y+'。今天他提起了那个人情。');
 }
 // A decision can set a precedent. Tell the player whose case it was;
 // don't have a new staff member repeat an old joke word for word.
 if(precedent&&mode!=='pledge'){
  const then='第'+precedent.y+'季处理'+precedent.name+'的“'+precedent.title+'”时，你选了“'+precedent.choice+'”。';
  const subject={
   consent:y+'也出现在原始资料里，想先确认自己的部分能不能公开。',
   sponsor:'赞助商提出交换条件。做这件事，就得让他们在成品里插一段广告。',
   voice:'球迷会愿意帮忙，条件是'+x+'自己上一次球迷电台。',
   cut:'助教怕剪辑造成误解，要求在队内放原片。'+x+'更愿意自己先看。',
   schedule:'现有的时间都排满了。只剩午休和集体复盘两个时段。',
   blind:'助教想请队友匿名打分。'+y+'觉得这样很容易猜到是谁。',
   custody:'助教拿来一张签收单，要求事先定好保管人。',
   rent:'现有器材不够用。另租一套，费用该由谁承担？',
   service:'厨房已经下班。'+y+'愿意帮忙，但得先定好谁收尾。',
   bill:'董事长要求席间的开销事先说清，他不想再收到一张意外账单。',
   queue:y+'已经预订了这个位置，正等着听你怎么安排。',
   vote:y+'认为全队都有发言权，已经去借投票箱了。',
   exception:'董事长担心其他人也会要求同等待遇。',
   minutes:'助教想知道这回你会不会在申请上签字。',
   trial:'助教担心直接定下来会有人不服，建议只试一场。',
   ritual:y+'得提早到场才能配合，担心从此每天都要早起。',
   swap:y+'已经约了这段时间。两个人都不想少练。',
   tag:'队史馆需要一段说明，球员想自己执笔。',
   partner:y+'愿意陪练，前提是有人帮忙收拾。'
  }[mode];
  lines.splice(1,lines.length-1,...(precedent.goal===p.goal||precedent.a===a?[then]:[]),j+'看完了这次的要求。'+subject);
 }
 const audit={mode,base:'request',shape:'request/'+mode,a,z,official:u,fact:f.k,motive:p.goal,action:p.id,source:f.source};
 const key='request/'+p.id;
 remember('core',mode);remember('ask',p.id);remember('lead',f.k);
 if(f.source)remember(f.k,f.source+'-'+a);
 if(f.k==='grudge')for(const v of D.log)if(v.loser===a&&v.winner===z)v.spent=true;
 D.series.push(audit);mark(C,key,a,z);
 if(rnd('order')<.5)choices.reverse();
 return {a,b:z,participants:[u],title:p.id,recall:f.text,lines,choices,key,family:'request',later:true,audit,
  plan:{...audit,inStock,precedent:precedent&&(precedent.goal===p.goal||precedent.a===a)?precedent.code:undefined,predicate,reminder:x+'当时说：“'+p.ask+'”',collect:!!prior&&['partner','ritual','swap','service','queue'].includes(mode)}};
}

const decisions={
 listen:['助教听完录音，单独告诉了他答案。关于队长的事，助教只字没提。','背景声太大，助教听了三遍，只认出卖水的小贩。'],
 mute:['两人一起剪掉了私人通话，终于能听清事情的来龙去脉。','两人对哪句话算私人通话争了半天，最后直接删了录音。'],
 deliver:['交接顺利。酒吧老板请他签名，特意把笔拴在桌上。','俱乐部没批准这趟行程，最高报价作废。'],
 post:['寄送成交。买家要求把快递单也签上名。','最高报价撤回，余下的钱刚好够付邮费，义卖只好改期。'],
 call:['司机同意了。全车唱完生日歌，寿星把镜头转向电视，正在看另一队的比赛。','司机催着发车，两件事都没办成。'],
 leave:['两人商量好了先后，司机准时出发。','两人没商量好。司机按原计划发车。'],
 sample:['工厂同意做样品，包裹里附了九十九份订货单。','厂家坚持起订量，他决定自己想办法。'],
 pen:['他自己写完了，还特意加了一行“仅此一份”。','墨水还没干就蹭花了。他放弃了这个主意。'],
 list:['确实有两份。助教拍了张合照，免得下次又对不上数。','同一件东西登记了两遍。抽奖清单保留，申请没通过。'],
 replace:['球迷会接受替代品，原物交给了申请人。','抽奖海报都印好了。球迷会不肯换，原物留给抽奖。'],
 announce:['本人同意了。更正念完，看台上有人要求从头再听一遍。','稿子比原来的误会还绕，他谢绝了公开澄清。'],
 discreet:['误会私下澄清，没有再惊动看台。','消息没传到当事人那里，误会暂时没解开。'],

 redact:['他拿到一份删节版，其他人的资料全部遮住了。','删完只剩日期。他把材料还了回来。'],
 joint:['两人逐条看过，划掉一处后一起签了字。','第二支笔一直没动，材料封存。'],
 ad:['他接受了冠名。赞助商把他的名字念错了，产品名倒一字不差。','他念到第三种香型就放弃了。合作取消。'],
 plain:['俱乐部找了内部人手，成品没广告，也没特效。','预算没批下来。球员决定先把这主意收起来。'],
 radio:['他在电台把事情讲清了。最后一个问题是，能不能帮听众催一下季票退款。','看到“听众自由提问”，他把节目单推了回去。'],
 quiet:['俱乐部私下办妥，球迷会也没往外传。','缺少球迷会支持，申请搁置了。'],
 whole:['队里看完原片，终于听明白他为什么提这个要求。','全队看完各执一词，助教把遥控器收了回去。'],
 private:['助教单独放给他看。他又申请倒回去看了两遍。','素材里找不到他要的细节，两人白忙一场。'],
 lunch:['助教带了两个饭盒。两人边吃边把事情办了。','助教保住了自己的午休。计划暂时搁置。'],
 rotate:['队友同意了。轮到他讲的时候，第一排居然有人掏出了笔记本。','队友想保留正常复盘，只好另找时间。'],
 peer:['两人给出的意见出奇一致，连最后一个错字都一样。助教决定自己再看一遍。','两个评分一个最高一个最低，助教拒绝采纳。'],
 expert:['助教交回了整整三页意见。球员原本只带了一支笔，没带眼镜。','助教要求补一次测试，现有材料没法下结论。'],
 owner:['他签完字接过东西，又给签收单拍了张照。','看到遗失赔偿那一栏，他把笔帽盖了回去。'],
 staff:['助教全程盯着，连放回原处的时间都记到了秒。','助教腾不出手来，东西暂时没有出库。'],
 personal:['他自己租下器材，特意把发票抬头写成了自己的名字。','他把日租金看成了月租金。问清楚后决定不租了。'],
 shared:['俱乐部批了共用，预约表当天就写满了。','董事会没批。现有器材继续轮用。'],
 help:['两个人一起把饭做完了。最后一个碗谁都没碰，各自等着对方先走。','没人肯负责收尾，钥匙退回去了。'],
 box:['厨房留了盒饭。在盖子上写名字的人先给自己留了两份。','厨房已经封灶，只好取消这顿加餐。'],
 limit:['他看完总价，亲手把菜单上的“随便点”划掉，还是请了这顿。','他一看报价改了主意。饭没吃成，菜单倒是传遍了全队。'],
 normal:['大家吃了正常队餐。他把自己的甜点也分了出去。','他看了一眼原来的队餐，没再提这件事。'],
 trade:['对方把预约让了出来，特意拍下那一栏作证。','对方不肯换，原预约保留。'],
 first:['原来的预约没动。他自己找到了另一个空当。','预约排满了，他只好作罢。'],
 veto:['几个人自己商量出了办法，没动集体安排。','谁也不肯让步，原安排不变。'],
 all:['俱乐部同意一视同仁。第二天申请表就用完了。','一算全队的人数，董事长把批示改成了“再议”。'],
 one:['申请单独通过。董事长提醒他别把批复当成队规。','董事长担心开先例，没给特批。'],
 sign:['他拿到了有你签名的正式答复，郑重地收进了证件袋。','申请被退回。他指着你的签字，问下一次该找谁。'],
 talk:['谈完他自己递了申请，还把其中一条措辞改得更硬了。','他选择不递交。文件夹里只留下了空白表格。'],
 pilot:['试行结束，队友愿意保留这项安排。','试行到期，第一位要求恢复原样的正是申请人。'],
 paper:['助教收齐了支持意见，开始安排试行。','征集箱里只有一张纸，上面写着“建议换个箱子”。'],
 once:['队友提前到了。助教在流程表上把“仅限本场”圈了三遍。','队友没能早到，最后仍按原流程准备。'],
 same:['他自己想办法解决了，队友不用早到。','他没再折腾，只是把申请夹进了自己的赛程表。'],
 yield:['队友让出名额。助教把原预约保留下来当作凭据。','队友不愿退让，原名额没动。'],
 split:['两个人各用一半时间，都比原计划更准时。','轮到第二个人时只剩五分钟。两人争起了计时器。'],
 write:['队史馆照原文收录了说明，把他的名字另起了一页。','馆方退回了说明，批注只有三个字。“再短点。”'],
 neutral:['归档顺利。球员站在标签前，默默读了两遍。','他嫌说明太短，决定暂不办理。'],
 pair:['队友答应陪练。收拾器材时，两人各抬了箱子的一头。','队友没空，结伴练习取消。'],
 solo:['他练完独自收好器材，助教清点后一件也不少。','没人搭手，他试了几分钟就放弃了。']
};
function payoff(C,o,m){
 const {D,F,rnd,rel,P,name:N}=C,{a,z,official:u,policy:k,mode,action}=o;
 const path=[mode,k],chances=[],effects=[],lines=[];
 const tell=t=>lines.push(t),change=(i,j,d)=>{if(i!==j&&P(i)&&P(j))effects.push([i,j,d])};
 const done=()=>({text:lines.join(' '),lines,path,chances,effects});
 if(!C.ids.includes(a)||!C.ids.includes(z)&&z!==u||!C.staff.includes(u)){
  path.push('unavailable');tell('原来参与这件事的人没能到齐，“'+action+'”暂时搁置。');return done();
 }
 (D.rulings??={})[mode]={a,goal:o.motive,name:N(a),title:action,code:k,choice:o.choice||action,y:F.y};
 const who=['call','leave','replace','mute','help','trade','yield','pair','once','joint','peer','split'].includes(k)?z:
 ['announce','deliver','pen','limit','owner','gift','ad','personal','radio','talk','normal','same','solo','write','neutral'].includes(k)?a:u;
 const R=(i,j)=>rel(i,j)*.075;
 const debt=o.collect&&D.log.find(v=>v.type==='favor'&&!v.spent&&!v.called&&v.debtor===z&&v.creditor===a);
 const roll=(tag,p)=>{
  const prob=bound(p),yes=rnd('pay/'+o.id+'/'+tag)<prob;
  chances.push([tag,Math.round(prob*100),yes]);return yes;
 };
 let ok;
 if(k==='play'){
  const row=m.us.find(l=>l[0]===a);
  if(!row){tell(N(a)+'没有出场，按约作废，谁也不欠谁。');path.push('absent');return done()}
  ok=o.predicate==='guard'?m.g[1]===0:o.predicate==='assist'?row[2]>0:row[1]>0;
  tell(N(a)+(o.predicate==='guard'?'出场守门，球队丢了'+m.g[1]+'球。':'本场进球'+row[1]+'个，助攻'+row[2]+'次。'));
 }else if(k==='poll'){
  const count=C.ids.reduce((n,i)=>n+Number(i===a||roll('vote/'+i,.45+R(i,a)+P(i).care*.055)),0);
  ok=count>C.ids.length/2;
  tell(C.ids.length+'人中有'+count+'票赞成。'+(ok?'通过，开始试行。':'没过半，原安排不动。'));
 }else{
  const chance=.59+(o.precedent?(o.precedent===k?.07:-.04):0)+R(who,F.coach)+(who!==a?R(who,a):0)+P(who).care*.06+P(who).duty*.04+(debt&&who===z?.18:0);
  ok=k==='list'?o.inStock:roll(k,chance);
  if(k!=='gift'){
   const ending=decisions[k][ok?0:1],repeat=C.last('ending/'+k+ok)<10;
   C.remember('ending',k+ok);
   tell(repeat?N(a)+'的“'+action+'”有了下文。'+ending.split(/[。！]/)[0]+'。':ending);
  }
 }
 if(mode==='pledge'){
  if(k==='gift')tell(N(a)+(ok?'决定不看成绩，照样兑现。':'不愿改成无条件承诺，约定取消。'));
  if(ok)tell(({'进球才开张':'蛋糕端上桌，厨师问了一句：“这回可以写日期了吧？”','零封才下锅':'后防线吃上了他做的宵夜。队友坚持门将的双手还是只适合戴手套。','再来一个':'球迷会收到那双鞋，又打来电话确认左右脚是不是同一个尺码。','再喂一脚':'传球课开讲了。第一排小球员问：“接球的人踢飞了，也算你教得不好吗？”'})[action]);
  else if(k==='play')tell('没有达到约定的条件，这次不用兑现。');
 }
 path.push(ok?'accepted':'refused');
 if(who===z&&z!==u){
  if(debt)debt.called=F.y;
  if(ok&&debt){debt.spent=true;tell('两人说好，上回的人情这次算还清了。')}
  else if(ok&&['trade','yield','pair','help','once'].includes(k)){
   D.log.push({type:'favor',y:F.y,creditor:z,debtor:a,what:action});
   tell(N(a)+'记下了这次帮忙，欠'+N(z)+'一个人情。');
  }
  change(a,z,ok?1:-1);
 }else if(k!=='play'||ok)change(a,F.coach,ok?1:-1);
 return done();
}

function verdict(t,m,o){
 const {a,z}=o;const arow=m.us.find(v=>v[0]===a),brow=m.us.find(v=>v[0]===z);
 const [u,v]=m.g,win=u>v||u===v&&m.pen===o.team,lose=u<v||u===v&&m.pen!=null&&m.pen!==o.team;
 const pass={win,two:u>=2,clean:!v,lead:u-v>=2,draw:!lose,both:arow&&brow,play:arow,score:arow?.[1],use:arow&&(arow[1]||arow[2]),guard:arow&&!v,rival:(arow?.[1]||0)>(brow?.[1]||0)}[t.kind];
 const solo=['score','use','guard','rival','play','both'].includes(t.kind);
 const desc=solo?o.x+(arow?'上场，进球'+arow[1]+'、助攻'+arow[2]:'没出场')+(['both','rival'].includes(t.kind)?'，'+o.y+(brow?'上场，进球'+brow[1]:'没出场'):'')+'。':m.pen!=null&&u===v?'点球大战'+(win?'赢了。':'输了。'):'';
 return {pass:!!pass,desc};
}
// Finish legacy V6.6 pending conflicts without opening new ones.
function resolve(C,o,m){
 const {F,D,P,rnd,rel,name:N,b}=C;
 const {a,z,official:u,helper:h,claim:q,test,other:p,policy:rule,mode}=o;
 const x=N(a),y=N(z),who=N(u),j=F.jobs[u]+who,f=F.coach;
 if(!C.ids.includes(a)||!C.ids.includes(z)){
  const active=i=>F.squad[i]?.[0]===F.team;
  if(!active(a)||!active(z))return {text:'人员变动后，'+j+'退回了原申请。双方的约定作废，没有人需要代替离队的人履约。',effects:[],path:['departed']};
 }
 const chances=[],effects=[],path=[mode,rule],lines=[];
 const tell=(str)=>lines.push(str);
 const act=(id,str)=>lines.push(say(id,str));
 const adjust=(i,k,d)=>{if(i!==k&&P(i)&&P(k))effects.push([i,k,d])};
 const attempt=(tag,score)=>{
  const r=rnd('follow/'+o.id+'/'+tag),p=bound(score),ok=r<p;
  chances.push([tag,Math.round(100*p),ok]);path.push(tag+(ok?'+':'-'));return ok;
 };
 const willing=(i,k,tag,offset=0)=>attempt(tag,.52+.11*rel(i,k)+.07*P(i).care+.045*P(i).duty+offset);
 const team=F.team;
 const {pass,desc}=verdict(test,m,{...o,team,x,y});
 const live=['duel','warrant','release','solo','back','double','match','safe','coach'].includes(rule);
 if(live){
  path.push(pass?'qualified':'missed');
  tell(desc+(pass?'条件达成。':'没达到约定条件。'));
 }
 const award=(i,alt=false)=>{
   const action=alt?q.second:q.first;
   path.push(alt?'counterproposal':'original');
   if(q.kind==='chore')tell(N(i)+'这回免了值日。'+q.detail);
   else tell(N(i)+'拿到了决定权，可以'+action+'。'+q.detail);
 };
 const owed=(debtor,creditor,what)=>{
   D.log.push({type:'favor',y:F.y,debtor,creditor,what});
   path.push('favor');
 };
 const pay=(i,against,plural=false)=>{
   const n=i===f?'你':N(i);
   if(i!==f&&!plural&&against!==f&&P(i).firm>0&&attempt('bargain',.20+.09*P(i).firm+.06*rel(i,against))){
    if(willing(against,i,'letOff',-.12)){
     tell(n+'跑去求情，'+N(against)+'把“'+p.do+'”改成了欠自己一个人情。');
     owed(i,against,p.do);adjust(i,against,1);return;
    }
    act(against,'上回说好了的。别想临时改。');
   }
   tell(n+(plural?'和'+y:'')+'按约'+p.do+'。'+p.detail);
   path.push('paid');
   if(i!==f&&against!==f&&!plural){
    D.log.push({type:'rival',y:F.y,loser:i,winner:against,penalty:p.do});
    if(P(i).firm>0&&rel(i,against)<1)adjust(i,against,-1);
   }
 };
 const vote=()=>{
   const voters=F.jobs[u]==='球迷会代表'?[u,...C.ids.filter(i=>i!==a&&i!==z)]:[u,...C.staff.filter(i=>i!==u).slice(0,2)];
   const votes=voters.filter(i=>rnd('voter/'+i)<bound(.50+(rel(i,a)-rel(i,z))*.105+P(i).direct*.05+(P(a).aim-P(z).aim)*.035));
   const answer=votes.length*2===voters.length? votes.includes(u):votes.length*2>voters.length;
   path.push('poll'+(answer?'A':'B'));
   tell(j+'公布票数。'+votes.length+'票给'+x+'，'+(voters.length-votes.length)+'票给'+y+'。'+(votes.length*2===voters.length?'同票，由'+who+'投的那一票决定。':''));
   return answer;
 };
 if(rule==='ballot'||rule==='vote'||rule==='duel'){
  const first=rule==='duel'?pass:vote();
  const i=first?a:z,k=first?z:a;
  if(mode==='ruse'&&!first)act(z,'我就是随手写的，怎么还得我自己上？');
  award(i,!first);
  if(P(k).firm>0&&rel(k,i)<1){adjust(k,i,-1);path.push('resent')}
  else if(P(k).care>0){adjust(k,i,1);path.push('support')}
 }else if(rule==='joint'){
  if(willing(z,a,'join',-.04)){
   tell(y+'答应替'+x+'出镜，两人合作的内容是'+q.first+'。'+q.detail);adjust(a,z,1);
  }else{
   act(z,'说好两个人做，怎么主意全是他的？');
   tell('两人没交出联合方案，'+who+'收回了这次机会。');adjust(z,f,-1);
  }
 }else if(rule==='lock'||rule==='consent'||rule==='shield'){
  if(rule==='shield'){
   if(willing(z,f,'replace')){
    tell(y+'带着自己做的版本回来，内容变成了由他来'+q.second+'。'+x+'的原件被退了回来。');
    adjust(a,z,1);
   }else{
    tell(y+'拒绝出面。'+who+'撤下了整项安排，原件也退回了。');adjust(z,f,-1);adjust(a,z,-1);
   }
  }else if(rule==='consent'&&willing(z,a,'apologize')){
    act(z,'没问过你就把东西给人看了，是我不对。');
    adjust(a,z,1);
    if(attempt('authorize',.5+P(a).direct*.12+rel(a,z)*.12)){
     tell(x+'坚持自己按发送键。'+q.detail);adjust(a,f,1);
    }else act(a,'道歉我接受。公开就免了。');
  }else{
   if(rule==='consent'){tell(y+'没肯低头。'+who+'开始追查材料的去向。');adjust(a,z,-1)}
   if(attempt('retrieve',.71+.09*P(u).duty+.06*rel(u,f))){
    tell(who+'拿到了每一位收件人的删除确认。'+x+'亲手收好原件。');adjust(a,f,1);
   }else{
    tell('外面已经有人看过了。'+who+'撤回了能找到的副本，没能拦住最后一次转发。');
    if(P(a).firm>0){act(a,'你们下次要是还想拍我，先让他把手机放下。');adjust(a,z,-1)}
    else {act(a,'既然大家都知道了，至少别告诉我播放量。');adjust(a,u,-1)}
   }
  }
 }else if(rule==='audit'||rule==='own'){
  const pool=C.ids.filter(i=>i!==a&&i!==z);
  const supporters=pool.filter(i=>rnd('petition/'+i)<bound(.43+.10*rel(i,a)-.075*rel(i,z)+.055*P(i).care));
  const ok=rule==='audit'?supporters.length>=pool.length/2:supporters.length>0;
  path.push(ok?'support':'oppose');
  if(rule==='audit'){
    tell('除去当事人，'+pool.length+'人里有'+(pool.length-supporters.length)+'人反对。'+(supporters.length?'“全体队员”的落款被当场划掉了。':'这回还真是全票。'));
    if(supporters.length)adjust(z,u,-1);
  }else if(ok){
    const first=weight(supporters,i=>P(i).care+rel(i,a)+rnd('ally'+i));
    tell(N(first)+'第一个签了名。'+y+'检查了两次，确认没人代签。');
    adjust(a,first,1);owed(a,first,q.asset);
  }else tell('报名表在更衣室转了一圈，还是空白。');
  if(ok)award(a);else{tell('照旧执行。'+x+'把申请揉成一团。');adjust(a,z,-1)}
 }else if(rule==='reverse'){
  if(willing(z,f,'ownPrank',.13)){tell(y+'亲自去'+q.second+'。'+q.detail);adjust(a,f,1)}
  else {tell(y+'只肯当众更正通知，不肯照做。'+who+'把两份通知都撤了。');adjust(z,f,-1)}
 }else if(rule==='restore'){
  if(willing(u,a,'approve',.10)){award(a);adjust(a,f,1)}
  else{tell(j+'说，准备工作已经取消，现在重办也来不及。');adjust(a,z,-1)}
 }else if(rule==='accept'||rule==='friend'){
   const k=rule==='friend'?h:z;
   if(!C.ids.includes(k)||!willing(k,a,'assist',.16)){
    tell(N(k)+'没能办成。'+x+'的要求被退回，交换也随之取消。');adjust(k,a,-1);
   }else{
    award(a);
    if(k===h){owed(a,h,q.asset);adjust(a,k,1);act(h,'下次我开口，你可不能装没听见。')}
    else pay(a,z);
   }
 }else if(rule==='back'||rule==='double'){
  award(a);
  if(pass){act(z,rule==='double'?'以后咱俩再一起担保，记得让我先看一眼赌注。':'我这回是一个人替你扛的。记住啊。');adjust(a,z,1)}
  else if(rule==='back'){pay(z,a);owed(a,z,p.do);adjust(a,z,1)}
  else{pay(a,z,true);adjust(a,z,1)}
 }else{
  if(pass){award(a);adjust(a,f,1)}
  else tell(x+'的申请作废。');
  if(rule==='coach'&&pass&&willing(a,f,'thanks',.05))act(a,'教练，刚才我可比你更怕你输。');
  if(rule==='match'||rule==='coach')pay(pass?z:rule==='coach'?f:a,pass?a:z);
  else if(!pass&&P(a).firm>0&&rel(a,f)<0)adjust(a,f,-1);
 }
 return {lines,text:lines.map(v=>typeof v==='string'?v:N(v.id)+'：“'+v.text+'”').join(' '),effects,path,chances};
}


// Side stories start from an object or an obligation. Custody is physical: the same
// prop cannot be on sale, returned and missing. A promise survives between seasons.
const things=[
 ['那双镀金的旧鞋','一双喷了金漆的旧球鞋','金漆还没干','金色脚印一直通到食堂'],
 ['手办长得像谁','一个照着自己做的等身立牌','底座上还印着旧身高','人脸打卡机竟替立牌打了一次卡'],
 ['不要碰那个箱子','一箱自制的辣椒酱','瓶身印着本人的大头照','队医尝了一滴就开始找牛奶'],
 ['签名只值三块钱','一摞自己的签名照','上面有两张把名字签错了','队友开价三块，还问包不包邮'],
 ['大号吉祥物','一件自己缝的吉祥物服','尾巴上还挂着价签','原来的吉祥物发来一封措辞严厉的信'],
 ['收音机的秘密','一台只能收到体育台的老收音机','旋钮卡在了最大音量','隔壁小区也听清了赛后点评'],
 ['会说话的抱枕','一只按一下就会喊越位的抱枕','开关坏了','安保人员已经把它移到了隔音室'],
 ['借来的跑车','一辆限量版遥控跑车','遥控器只有一个按键','试车的人一路小跑着追到了门卫室'],
 ['私人珍藏','一箱没拆封的绝版球星卡','封条上写着“不许抽”','开价最高的是俱乐部的会计'],
 ['另一座奖杯','一座自己订做的金靴奖杯','底座上没刻年份','真拿过奖的几个人轮流过来掂了一下'],
 ['球衣上的二维码','一件印着二维码的球衣','扫出来是自家面馆的点单页','半小时内多了二十份外卖订单'],
 ['备用的那颗头','一个按自己脑袋大小做的面具','眉毛一高一低','保安说这个版本看着反倒更精神'],
 ['谁订的蛋糕','一个球场形状的翻糖蛋糕','两扇球门都是饼干做的','厨师坚持两边的球门一样宽'],
 ['客场神器','一把带扩音器的折叠椅','扶手上装了三个杯架','队长问能不能把替补席也改成这样'],
 ['战术板的背面','一块会亮灯的磁力战术板','背后贴着一张游戏厅的积分兑换单','助教正在打听还差多少分能再换一个'],
 ['桌上德比','一台桌上足球机','两边全是同一个人的脸','看热闹的人想了半天才决定支持哪一边'],
 ['限量版香水','一瓶自己调的草皮味香水','瓶盖拧不紧','园丁问今天是不是有人偷偷割过草'],
 ['玉米大炮','一台迷你爆米花机','外壳酷似一门礼炮','响第一声的时候保安先趴下了'],
 ['有人在录音','一个会模仿人声的玩具鹦鹉','只学会了一句“再来一遍”','助教问能不能把它带进训练场'],
 ['大巴专座','一把印着自己背号的按摩椅','震动档关不掉','坐上去采访的记者一句整话也没说出来'],
 ['幸运手套','一副大得能装进足球的手套','缝了六根手指','守门员教练要求先量一量球门'],
 ['球队盲盒','一套全队的盲盒','教练被做成了隐藏款','已经有人问能不能只买盒子'],
 ['黑胶唱片','一张自己灌录的球迷歌曲唱片','封面上写着全球限量一张','音响师说一张也有点多'],
 ['五米长的围巾','一条五米长的球队围巾','两端印的是不同赛季的队徽','队务折到第五次还在找另一头']
];
const excursions=[
 ['婚宴','给朋友的婚礼当伴郎','新郎说自己已经找了两名替补伴郎','合影时还得按身高站位'],
 ['生日派对','去球迷会的生日宴唱压轴','寿星坚持把开场时间写成开球时间','主持人手里有一张黄牌'],
 ['店铺开张','去表哥的新店剪彩','店主已经把剪刀换成了金色的','门口还贴着他的比赛照'],
 ['电竞决赛','参加街坊办的足球游戏决赛','对手是个只会用一套阵型的理发师','赢的人能免费理发一年'],
 ['厨房救火','替亲戚去夜市卖一晚炒饭','摊位招牌已经改成了“越炒越有”','客人可以凭球票加蛋'],
 ['抢人大战','去参加本地摔跤节的开幕表演','主持人以为来的是个重量级选手','海报画得像要参加决赛'],
 ['同学聚会','去参加同学聚会','以前的体育老师也去','班长准备了一张当年的替补名单'],
 ['社区评委','给社区宠物运动会当裁判','邻居已经为了自家的狗来打听规则','最难判的是狗先到还是主人先到'],
 ['录节目','参加一档蒙面唱歌节目','导演担心球迷听口音就能认出人来','节目组连字幕都要变声'],
 ['冒名上课','回学校给孩子们上体育课','老师要求这次别再和孩子们计较比分','校工特意换了小一号的球门'],
 ['直播拍卖','帮球迷会主持一场慈善拍卖','底价最低的一件是教练签名的围巾','拍卖师问能不能把底价保密'],
 ['戏份很重','去本地剧组客串守门员','要求是面对点球纹丝不动','导演把这一幕叫作内心戏'],
 ['脱口秀','去讲一场开放麦','节目单把主教练写成了创作素材','第一排已经被球队工作人员包了'],
 ['家长日','替亲戚去参加亲子运动会','学校正在研究职业球员要不要让三秒','拔河那组抢先报了他的名字']
];
function incident(C,m,kind){
 const {D,ids,F,name:N,rnd,side,rel,P,take,remember,castScore}=C;
 const a=weight(ids,i=>castScore(i,'prop')+P(i).direct*.26-(D.series.some(e=>e.a===i)?10:0));
 const z=side(a,rnd('partner')<.45?'ally':'joker');
 if(!z)return;
 const x=N(a),y=N(z),A=P(a),B=P(z),bond=rel(a,z);
 const h=side(z,'ally',[a]),w=N(h);
 const u=kind==='visit'?F.assistant:F.chair;
 const j=F.jobs[u]+N(u);
 const lines=[],choices=[];
 let mode,recall,title,item,goal;
 const offer=(...v)=>choices.push(move(...v));
 if(kind==='visit'){
  const [event,task,note,extra]=take(excursions.filter(v=>!['店铺开张','厨房救火','冒名上课','戏份很重'].includes(v[0])),'errand',v=>v[0],12);
  title=event;remember('errand',title);item={event,task,note,extra};
  const [session]=take([['新球衣广告的第一次合照'],['赞助商的球星卡拍摄'],['球队全家福补拍'],['客场宣传海报的拍摄'],['公益日历的封面拍摄'],['球队新大巴的揭幕合影'],['赞助商年会的全队合影'],['新款球鞋广告的集体拍摄']],'shoot',v=>v[0],8);
  remember('shoot',session);
  recall=x+'早就答应'+task+'，偏偏跟'+session+'撞了时间。';
  goal=A.duty>0?'compromise':A.direct>0?'leave':'escape';
  mode=weight(['double','cover','invite','argue'],g=>
    rnd('v'+g)*2+(g==='cover'?B.care*.4+bond*.25:g==='argue'?B.firm*.32-bond*.3:g==='double'?B.direct*.4:P(u).aim*.4)-(C.last('mode/'+g)<10?20:0));
  lines.push(note+'。'+extra+'。');
  lines.push(speakOnce(C,'visit-'+goal,a,goal==='leave'?'人家等着我呢。能不能让我先走？':goal==='escape'?'照片里少一个人，有人看得出来吗？':'两边都答应了，我不想放谁鸽子。',x+(goal==='leave'?'想先去履约，回来再补拍。':goal==='escape'?'打听起了这场合照能不能缺席。':'摊开两张时间表，问你能不能把拍摄挪一挪。')));
  if(mode==='double'){
   lines.push(say(z,'我开车送你，拍完就走。前提是摄影师别让咱们再来二十遍。'));
   offer('dash','拍完第一张就让两人走',j+'把两人排在第一组，车在门外等。');
  }else if(mode==='invite'){
   lines.push(j+'提议，干脆带上摄影师一起去，把花絮也拍了。',say(z,'这就从请假变成出差了？'));
   offer('film','让主办人决定接不接受摄影师','你让'+y+'去跟主办人谈，谈不成仍以球队安排为先。');
  }else if(mode==='argue'){
   lines.push(say(z,'他能请假，我下次是不是也能走？'),j+'问能不能给所有人一个准话。');
   offer('equal','两人都另约时间补拍',j+'去找摄影师改约，费用和档期都还要谈。');
  }else{
   lines.push(say(z,'我替你去一趟吧，就是不知道他们要的是咱们队，还是你本人。'));
   offer('sub','让'+y+'代为出席活动','先让主办人确认换人，'+x+'照常拍照。');
  }
  if(goal==='compromise'||rnd('backup')<.5)
   offer('reschedule','替他向主办人申请改时间','你让'+j+'出面协调，没谈妥就优先拍照。');
  else offer('excuse','准假，另约他单独补拍','球队这边批了假，拍摄方那边由你解释。');
 }else{
  const [title0,thing,marking,gag]=take(things,'object',v=>v[0],11);
  item={thing,marking,gag};title=title0;
  goal=weight(C.last('mode/price')>=10?['show','sell']:['show','keep','share','sell'],g=>rnd('a'+g)*2+({show:A.direct,keep:A.firm,share:A.care,sell:A.aim}[g])*.43);
  const why={show:'打算在下一次球迷见面会上拿出来显摆',keep:'特意叮嘱别人别碰',share:'想抽奖送给一名球迷',sell:'打算签上名拍卖'}[goal];
  recall=x+'带来'+thing+'，'+why+'。'+marking+'。';
  const candidate=[
   ['replica',B.aim*.34+B.direct*.2],['price',B.firm*.21+A.direct*.12,goal==='sell'||goal==='show'],
   ['rights',B.care*.2+P(u).aim*.24],['customs',B.duty*.35],['lucky',-B.duty*.3,goal!=='sell'],
   ['loan',B.care*.2+bond*.2],['flip',B.aim*.37,goal!=='sell'],['fake',B.direct*.32],['public',B.direct*.3+P(u).care*.2,goal!=='share'],['hide',-bond*.4+B.firm*.28]
  ];
  const fresh=candidate.filter(v=>v[2]!==false&&C.last('mode/'+v[0])>=10);
  if(!fresh.length)return;
  mode=weight(fresh,([g,t])=>rnd('mode'+g)*1.8+t)[0];
  remember('object',title0);
  if(mode==='customs')item.movedBy=rnd('custody/'+a+'/'+z)<bound(.44+.08*A.duty)?z:a;
  if(mode==='replica'){
   lines.push(y+'把照片做成了一套贴纸，已经收了第一笔订金。',say(a,'他还把我名字也印上去了。这生意到底算谁的？'));
   offer('license','让两人谈分成，谈不拢就退订','你要求先把订金封存。两个人得坐到一起谈。');
  }else if(mode==='price'){
   lines.push(y+'替它开了个价。'+w+'当场把钱转了过来。',say(a,'我不是不卖。可他把数字后面那个“万”字漏了。'));
   offer('price','让'+w+'自己决定是否按原价买','你退回了那笔零钱，把物主的真实要价告诉了他。');
  }else if(mode==='rights'){
   lines.push(y+'请'+w+'来拍了段开箱视频。',say(a,'我自己还没发过照片，他倒先给全网看完了。'),j+'已经接到了赞助商的合作邀请。');
   offer('edit','由物主决定视频去留和是否接广告','原视频暂时下架。'+x+'亲自跟赞助商谈条件。');
  }else if(mode==='customs'){
   lines.push(y+'在帮俱乐部清点捐赠品，给它贴了一张“俱乐部资产”的标签。'+j+'在捐赠清单上签了字。',say(z,'谁让你摆在那堆捐赠品里？'));
   offer('proof','请'+N(u)+'调出入库录像','你让双方都先别动东西，看是谁把它放过去的。');
  }else if(mode==='lucky'){
   lines.push(y+'认定这是球队的吉祥物，提议在下场比赛时把它摆进更衣室。',say(a,'要是输了，谁负责拦着他们别往垃圾桶里扔？'));
   offer('charm','借球队一场，先找物主征求同意','你让'+y+'签收保管，赢了也得归还。');
  }else if(mode==='loan'){
   lines.push(say(z,'我只是借给'+w+'用一下，他说他跟你说好了。'),say(h,'我说的是，见了面我会跟他说。'));
   offer('fetch','让'+w+'直接归还，并解释清楚',w+'答应下次见面带回来。');
  }else if(mode==='flip'){
   lines.push(y+'没问物主就把东西挂到了二手平台。'+j+'已经收到一张成交截图。',say(z,'我把价格多写了两个零，谁知道真有人买！'));
   offer('sell','问物主愿不愿意按这个价格成交','钱归物主。'+x+'不点头就由'+y+'向买家退款。');
  }else if(mode==='fake'){
   lines.push(y+'拍了张照片发到队群，说抽奖就能赢这个。'+w+'已经截了图。',say(h,'我中了。你们现在告诉我是开玩笑的？'));
   offer('make','让'+y+'自己找一样的东西兑付','原件归'+x+'。'+y+'得自己去找第二件，找不到就当面说明。');
  }else if(mode==='public'){
   lines.push(y+'擅自把东西借给了'+j+'。俱乐部已经把它列为下一场的抽奖奖品。',say(a,'你们连兑奖时间都定了，没人记得问我？'));
   offer('ask','请'+N(u)+'当面征求同意','只有物主点头，俱乐部才能继续抽奖。');
  }else{
   lines.push(y+'把东西藏了起来，后来发现藏东西的纸箱已被运走。',say(z,'我记得箱子上写着更衣室。'),j+'指着单子说：“客队更衣室。”');
   offer('rival','请俱乐部联系客队',j+'带着物主提供的照片去问对方队务。');
  }
  const stop={
   replica:['立即停印，退还订金','贴纸全部收回，谁也不能私下拿球员的名字做生意。'],
   price:['退钱，不再议价','你让两名队友当面说清，这笔买卖取消。'],
   rights:['删除视频，谢绝广告','你让拍视频的两人亲自向物主解释。'],
   customs:['先还给物主，再补手续','你要求撤销入库记录，谁贴的标签谁去说明。'],
   lucky:['东西归物主，让他自己收好','你拒绝把私人财物变成全队的护身符。'],
   fake:['取消抽奖，向中奖人道歉','你让'+y+'亲自去跟'+w+'解释。'],
   flip:['取消订单，给买家退款','你让'+y+'收拾残局，不能拿队友的东西开价。'],
   public:['撤下奖品，另找替代','你把换奖品的差事交给了'+y+'。'],
   loan:['谁借出去谁取回','你让'+y+'跑一趟，亲自把东西拿回来。'],
   hide:['让'+y+'负责追回，追不回就照价赔','你让'+y+'自己联系客队，也给了他一次当面道歉的机会。']};
  offer('undo',...stop[mode]);
 }
 remember('mode',mode);
 const shape=[kind,goal,mode].join('/'),key=kind+'/'+title+'/'+mode;
 const arc={mode,fact:kind,motive:goal,a,z,official:u,shape,base:kind};
 D.series.push(arc);mark(C,key,a,z);
 if(rnd('first')<.5)choices.reverse();
 return {a,b:z,key,title,recall,lines,choices,later:true,family:kind,participants:[...new Set([...(lines.some(v=>typeof v==='string'&&v.includes(j))||choices.some(v=>v.result.includes(j))?[u]:[]),...(['rights','loan','price','fake'].includes(mode)?[h]:[])])],audit:arc,
  plan:{a,z,official:u,helper:h,item,mode,goal,shape,family:kind}};
}
function settleIncident(C,o,m){
 const {D,F,P,name:N,rnd,rel}=C;
 const {a,z,official:u,helper:h,item,mode,policy:k}=o;
 const x=N(a),y=N(z),w=N(h),j=F.jobs[u]+N(u),f=F.coach;
 const path=[mode,k],effects=[],lines=[],chances=[];
 const tell=t=>lines.push(t),speak=(id,t)=>lines.push(say(id,t));
 const tryFor=(name,p)=>{
  const score=bound(p),ok=rnd(o.id+name)<score;
  path.push(name+(ok?'+':'-'));chances.push([name,Math.round(score*100),ok]);return ok;
 };
 const friend=(i,v,d)=>effects.push([i,v,d]);
 const favor=(who,by,what)=>D.log.push({type:'favor',y:F.y,debtor:who,creditor:by,what});
 const social=.09*rel(a,z)+.05*P(z).care;
 if(o.family==='visit'){
  let ok=false,player=a;
  if(k==='dash'){
    ok=tryFor('traffic',.59+social+.04*P(z).duty);
    if(ok){tell(y+'提前把车头调了过来。拍完第一张，两人就赶上了活动。');favor(a,z,item.event+'接送');friend(a,z,1)}
    else {tell('第一张照片里，'+x+'闭着眼。等到摄影师满意，活动已经散了。');speak(z,'第一次见有人闭着眼都能把路堵死。')}
  }else if(k==='film'){
    ok=tryFor('host',.49+.06*P(u).direct+social);
    if(ok){tell('主办人同意了，'+j+'带着摄影师一起赶到。');friend(a,u,1)}
    else tell('主办人听说还有摄影师，婉拒了。'+x+'留下来拍合照。');
  }else if(k==='sub'){
    ok=tryFor('standin',.58+social+.05*P(z).direct);player=z;
    if(ok){tell(y+'代替'+x+'去了现场，'+x+'留在队里拍照。');friend(a,z,1);favor(a,z,item.event+'顶班')}
    else {tell('主办人只肯等'+x+'本人。'+y+'刚换好衣服就被叫了回来。两人都留下拍照。');if(P(z).firm>0)friend(z,f,-1)}
  }else if(k==='reschedule'||k==='equal'){
    const contact=k==='equal'?'摄影师':'主办人';
    ok=tryFor('schedule',.54+.05*P(u).care+.05*rel(a,u));
    tell(ok?contact+'愿意另约时间，'+x+'两头都没耽误。':contact+'没能改期。'+x+'留队拍照，亲自打电话向活动那边道歉。');
    if(ok)friend(a,u,1);
  }else{
    ok=true;tell(x+'获准离开。');
    if(tryFor('edit',.56+.07*P(u).care))tell('摄影师把补拍的人像放进了合照。没人发现多出来的那只手，直到队医开始数。');
    else{tell('摄影师抽不出时间补拍，'+j+'只好把合照改成了半身拼图。');friend(u,f,-1)}
    if(mode==='argue')friend(z,f,-1);
  }
  if(ok){
   const tag=sides[item.event];
   tell(N(player)+'回来的时候，'+tag);
   friend(a,f,1);
  }else if(P(a).firm>=1&&!tryFor('accept',.55+.1*rel(a,f))){friend(a,f,-1);speak(a,'以后有集体安排，能不能提前告诉我？')}
  else speak(a,'至少照片里我得站前排吧。');
 }else{
  const value=.54+.1*rel(a,f)+.06*P(a).care-.06*P(a).firm;
  let back=true,peace=false,publicity=false;
  if(['replica','rights','customs','lucky','price'].includes(mode)){
   const win=m.g[0]>m.g[1]||m.g[0]===m.g[1]&&m.pen===F.team;
   const who=mode==='rights'?h:z;
   if(k==='undo'){
    const done=tryFor('makeRight',.75+.09*P(who).duty+.06*rel(who,f));
    tell(done?({replica:'买家全部拿到了退款。有人专门问，那张通知能不能也做成贴纸。',price:w+'拿到退款后，认真数了一遍小数点。',customs:y+'亲手撕下标签，发现底下还贴着一张去年的。',rights:w+'删了视频。赞助商最后决定只拍一个空箱子。',lucky:y+'悄悄在柜门上画了个缩小版，说画出来也算。'})[mode]:who===h?w+'删掉了视频，却没向物主道歉。':y+'照办了，但不肯承认自己有错。');
    if(done)friend(a,f,1);else friend(a,who,-1);
   }else if(k==='license'){
    const deal=tryFor('bargain',value+social);
    tell(deal?x+'要走了六成。'+y+'说好，转头把他讨价还价的表情也印进了下一版。':'双方都要七成。'+j+'拿来一台计算器，没能说服任何人。订金原路退回。');
    friend(a,z,deal?1:-1);
   }else if(k==='price'){
    const bid=tryFor('buy',.18+.07*P(h).aim);
    tell(bid?w+'真付了钱。'+x+'抱着收款记录看了好几遍，开始后悔卖便宜了。':w+'认真看了看报价，问能不能先买个包装盒。东西留在了'+x+'手里。');
    if(bid)friend(a,h,1);
   }else if(k==='proof'){
    const mix=item.movedBy?item.movedBy===z:draw([F.seed,o.id,a,z,'legacy-custody'].join('/'))<.5;
    tell(mix?'录像里，'+y+'为了腾地方，把东西搬进了捐赠区。随后他自己来贴了标签。':'画面里是'+x+'亲手放进去的。'+y+'要求他倒回去再看一次。');
    tell('更正了登记后，东西归还物主。');friend(a,z,mix?-1:1);path.push(mix?'labeler':'owner');
   }else if(k==='edit'){
    const agree=tryFor('edit',value+.07*P(a).aim);
    tell(agree?x+'同意接广告，条件是'+y+'和'+w+'按原样把东西装回去，让他再拆一次。':'视频删了。'+x+'拒绝了广告，请两人当面把东西装回原样。');
    friend(a,f,1);friend(a,z,agree?1:-1);
   }else{
    const lent=tryFor('lend',value+.09*rel(a,z));
    tell(lent?(win?'球队赢了。'+y+'按约把东西还回去，随后抱着空盒子问能不能只借包装。':'球队没赢。'+y+'把东西完好交还，悄悄划掉了自己写的使用说明。'):x+'没同意。'+y+'只能对着照片许愿。');
    if(lent)friend(a,z,1);
   }
  }else{
  if(k==='sell'||k==='ask'){
   const approved=tryFor('consent',value+(o.goal==='keep'?-.25:.08));
   if(approved){
     tell(x+'点了头。'+(k==='sell'?'买家付清了款，钱一分不少交给了他。':'球迷会照常开奖，中奖者领走了奖品。'));
     back=false;peace=true;publicity=true;
   }else tell(x+'不同意，'+(k==='sell'?y+'给买家退了款。':j+'临时换了一份奖品。'));
  }else if(k==='make'){
   if(tryFor('duplicate',.47+social)){tell(y+'还真做出了第二件。'+w+'抱着新做的那份走了。');friend(z,h,1);peace=true;publicity=true}
   else{tell(y+'没找到第二件，向'+w+'承认抽奖是自己编的。');friend(z,h,-1)}
  }else if(k==='fetch'){
   tell(w+'亲手把东西交还给'+x+'。');peace=tryFor('trust',value+.08*rel(a,h));
   if(peace)friend(a,h,1);else friend(a,h,-1);
  }else if(mode==='hide'){
   back=tryFor('parcel',k==='rival'?.85:.52+social);
   tell(back?(k==='rival'?'客队回了信。“东西已经寄回。下次想交换，送球衣就行。”':y+'把快递费的账单塞进了自己的鞋里，假装这趟什么也没花。'):y+'没找回来，只能自己掏钱赔了。');
   if(!back&&k==='rival')tell('丢东西的责任仍在他。');
  }else{
   tell(({public:j+'撤了抽奖预告。',flip:y+'取消了订单并全额退款。',fake:y+'承认抽奖是假的，'+w+'把截图贴在了他柜门上。',loan:w+'把东西还给了'+y+'。'})[mode]);
  }
  if(back&&k!=='fetch'&&mode!=='fake'&&mode!=='flip')tell('东西回到了'+x+'手里。');
  if(!peace&&k!=='fetch')peace=tryFor('apology',value+social+(back?0:-.24));
  if(peace){friend(a,z,1);if(!publicity&&P(a).direct>0)speak(a,mode==='loan'?'下回借东西，三个人同时在场。':mode==='hide'?'再藏一次，连你也一起寄走。':'下次先问。我的电话你总有吧。')}
  else {friend(a,z,-1);speak(a,mode==='hide'?'下场别坐我旁边，我今天不想再听你解释了。':mode==='loan'?'我到底得给几个人打电话才能找回自己的东西？':'你们全都商量好了。唯独忘了跟我商量。')}
  if(publicity||back&&peace)tell(item.gag+'。');
  }
 }
 return {lines,text:lines.map(v=>typeof v==='string'?v:N(v.id)+'：“'+v.text+'”').join(' '),effects,path,chances};
}
const sides={
 婚宴:'怀里多了一束捧花。新郎问他有没有兴趣直接续约到下一场婚礼。',
 生日派对:'声音比唱完队歌还哑。寿星坦白，订包间时把他算进了演出预算。',
 店铺开张:'手里还拎着半截彩带。店主说另一半等他下回进球再剪。',
 电竞决赛:'头发短了一截。没人敢问是赢了免费剪的，还是输了付的钱。',
 厨房救火:'衣服上一股葱花味。桌上多了十几份写着队友名字的外卖。',
 抢人大战:'胳膊下面夹着一条充气金腰带，非说这也算本季冠军。',
 同学聚会:'带回了一张小学比赛名单。他的名字还真在上面，写在“搬球门”那栏。',
 社区评委:'裤腿上多了一排牙印。他坚持说那只狗越位在先。',
 录节目:'拿回了面具。节目还没播，理发师已经从后脑勺认出了他。',
 冒名上课:'球鞋上多了一颗小红花。孩子们投票选他当了最佳防守队员。',
 直播拍卖:'围着那条围巾。他说出价太快，没收住手。',
 戏份很重:'接到了导演的电话。第一次拍得太像真扑，明天还得补一个不动的镜头。',
 脱口秀:'试图抢走助教的手机。前排已经把全程录下来了。',
 家长日:'还在喘气。家长们认真给他布置了一套下届比赛的体能计划。'
};


// Brief encounters: someone starts an activity and another person decides how to respond.
const daily={
 match:[
  ['电梯里的一场球','等电梯时拿纸团当球，拿两只鞋摆了个球门','电梯到了，门一开，纸团滚了进去'],
  ['乒乓球拍','在餐厅拿锅铲打起了乒乓球','厨师把球拍收回去炒菜了'],
  ['迷你高尔夫','用吸管把糖球往空杯子里吹','隔壁桌以为是餐厅的新节目'],
  ['抢车位','把两个纸箱摆成车库，给玩具车练倒库','保安说玩具车也得登记'],
  ['奶茶杯赛','把喝空的奶茶杯摆成一排，练习投瓶盖','保洁阿姨过来直接收走了整排球门'],
  ['泡沫大战','把洗车用的海绵扔进远处的桶里','司机把车倒了过来，问他们什么时候正式开工'],
  ['点球研究','用桌上的筷子搭球门，拿鹌鹑蛋罚点球','最后一颗球被队医吃了'],
  ['门将热身','把配餐的面包扔起来，练习单手接球','厨师看了三轮，给面包涨了身价'],
  ['雨天新项目','把伞倒过来放在地上，往里丢松果','园丁把那把伞连同松果一块拿走了'],
  ['脚法大赛','站在走廊另一头，想一脚把拖鞋踢进自己屋','对面客房先把门关上了'],
  ['顶级联赛','试着用头顶住一只气球不让它落地','气球飘到了吊灯上'],
  ['纸杯门将','在训练场用纸杯接弹起来的网球','助教过来问这算哪门子专项训练']
 ],
 boast:[
  ['导航失灵','自己闭着眼睛都能从球场走回基地','手机里的步行导航还开着'],
  ['口音鉴定','光听两声咳嗽就知道是哪位教练','连助教都没听出那是他自己上周的录音'],
  ['识人绝活','只看跑步姿势就能认出每位队友','认错的第一个人是刚跑过的快递员'],
  ['天生适合','自己要是踢门将，肯定能扑出队里一半的点球','守门员已经把手套和一份免责书放在桌上'],
  ['祖传手艺','只要材料齐全，三分钟就能做出一桌菜','他带来的材料是一张外卖券'],
  ['超强记忆','记得自己踢过的每一场比赛的比分','提问刚到第二场，他就要求把友谊赛单列'],
  ['体重之谜','刚刚轻了整整两公斤','脚边放着刚脱下来的加重背心'],
  ['节奏感','自己能听脚步声判断队友在想什么','他说完就听见了十几双脚同时往外走'],
  ['睡眠冠军','自己从来不打呼噜','室友有一个以他名字命名的录音文件夹'],
  ['数学天才','脑子转得比计算器还快','刚才分摊饭钱，他一个人付了三次'],
  ['全勤奖','自己从来没迟到过','助教翻出那天他在停车场连上会议的视频'],
  ['外语天赋','在国外餐厅点菜从来不用翻译','上次他点了三份牙签']
 ],
 favors:[
  ['代收快递','代收几个快递','一个小包裹，外加一台跑步机'],
  ['帮忙遛狗','下楼帮忙遛狗','两条狗和一张按公里计的路线图'],
  ['借条毛巾','借条干毛巾','一只刚从泥坑里爬出来的大狗'],
  ['行李互助','分一点行李重量','六罐蛋白粉和一副哑铃'],
  ['试菜员','帮忙试一口新菜','一锅还在冒烟的巧克力炖牛肉'],
  ['门票谁拿','保管几张票','一大摞需要按姓氏排好顺序的团体票'],
  ['签名任务','帮忙给亲戚签几个名','装满整辆小推车的足球'],
  ['拼车','顺路捎上一件小东西','一人高的招财猫'],
  ['看店十分钟','替亲戚看十分钟店','正在排队的两辆旅游大巴'],
  ['拍个视频','客串一下自己拍的短片','一本装订好的剧本和两套打斗护具'],
  ['陪练','去楼下给孩子当十分钟陪练','整支小学代表队'],
  ['代买礼物','顺路买个礼物','列着二十多个收货地址的清单']
 ],
 sale:[
  ['私人教练','一节如何在镜头扫过前整理好发型的课','已经有教练来问团购价了'],
  ['有偿叫早','早上准点把人拉出被窝的服务','报价单最后一栏还要另收楼层费'],
  ['球场代跑','帮队友在家长运动会上跑接力的服务','校长打来电话说需要出示户口本'],
  ['站位指南','一本合影时怎样站在正中间的小册子','封面上作者被挤在最边上'],
  ['战术笔记','一份声称能看懂教练每个手势的图解','翻到最后一页，写的是“看不懂就回防”'],
  ['代写检讨','帮队友把道歉信写到两千字的服务','第一份样稿连名字都忘了改'],
  ['独家路线','一张从停车场绕过所有记者的路线图','卖出去的第一张就到了记者手里'],
  ['私人铃声','用自己的声音录一段叫起床的服务','演示的时候隔壁房间的灯亮了'],
  ['签名鉴定','一堂分辨假签名的课','样本里唯一一个真签名是队医开的假条'],
  ['粉丝福利','一张可以跟本人共进午餐的餐券','小字写着两个人的饭钱都由持券人出'],
  ['幸运草皮','一小袋刚剪下来的幸运草皮','园丁推来一车同款'],
  ['私人定制','一次替队友起绰号的服务','不满意可以重起，前一个绰号概不收回']
 ],
 rule:[
  ['防止迟到','把更衣室的钟拨快十分钟','队务说那只钟本来就快了十五分钟'],
  ['手机保管','吃饭时所有手机交给第一个吃完的人','平时吃得最快的门将已经在热身'],
  ['点歌权','跑圈第一的人负责选大巴上的音乐','音响师把插头拔了'],
  ['集体减负','所有人按发量轮流带洗发水','最先举手的是个队务'],
  ['省电建议','每个人洗澡时只能唱完一首歌','队里突然开始流行二十分钟的现场版'],
  ['安静训练','午休时谁先说话谁收拾更衣室','队务学会了四种骂人的手势'],
  ['公平排队','每天按姓氏笔画排队打饭','队友们开始向门卫咨询改名手续'],
  ['新队规','每次有人说“我最后说一句”就开始计时','开会的人全都看向了助教'],
  ['保密原则','战术会上只用代号称呼球员','十分钟后只有负责起代号的人知道谁是谁'],
  ['轮值看门','最后一个进更衣室的人负责关灯','训练结束半小时了，门口还站着三个人'],
  ['自助取餐','给每份甜点贴上名字','贴纸被调换了三次，布丁已经不见了'],
  ['轻装上阵','客场每人只能带一双鞋','器材员在走廊里排了十二双写着自己名字的鞋']
 ],
 prop:[
  ['失物招领','在更衣室捡到一只写着自己名字的袜子','上面还绣着“左脚”，偏偏是只右脚袜'],
  ['签错地方','给小球迷签完球衣，又发现他递过来一本作业','家长签字栏已经用铅笔画了个圈'],
  ['现场换人','在球迷寄来的阵型图上找了两遍自己的名字','最后在主教练的位置上找到了'],
  ['体检报告','在队医桌上看见一份自己的体检报告','建议运动项目是“每周适量踢球”'],
  ['新品试穿','领到一双印着自己名字的新球鞋','厂商把鞋码和背号填反了'],
  ['菜单改版','发现餐厅把自己的名字写进了菜单','菜名后面标着“今日状态一般，半价”'],
  ['照片出错','收到了球迷画的全队合照','画里他站了两次，一次在场上，一次在替补席上生气'],
  ['假期计划','翻开酒店送的旅游指南','必去景点的第一项就是明天要去的球场'],
  ['拼错了','发现自己名字被印错了一个字','负责更正的人拿着错版球衣找了他半天'],
  ['旧报纸','在旧报纸里看见对自己的预测','文章的作者坚信他最后会去当裁判'],
  ['天气预报','收到一条本地的暴雨预警','点开配图，是他上次滑倒的比赛照片'],
  ['训练打卡','发现自己的训练软件把今天记成了散步','推荐路线正好经过对手的球门']
 ]
};
const answers={
 match:['没问规则就挤进来，说刚才那局不算。','默默掏出记分本，把第一分判给了自己。','宣布这属于加练，应该另算奖金。','找来粉笔画了个禁区，要求重新开始。','站到旁边收起了门票，第一排必须拿饮料换。','掏出手机点开慢放，要求查一下有没有犯规。','提议输了的人负责收拾现场。','从背包里摸出一只哨子，宣布自己执法。','叫来了刚下班的队友，说今晚有决赛。','伸手拦住围观的人，主动给他拉起了警戒线。'],
 boast:['请再说一次，我刚才忘按录音了。','这句能写进你的合同吗？','要不给你五分钟，现在就试？','我就爱听你这么一本正经地胡说。','下次采访能不能也这么自信？','我来给你作证。前提是别让我签字。','大伙都在，你还有最后一次修改的机会。','这个我得跟队长核实一下。','我们赌瓶水吧，我先选不信。','等会儿，我给你找个观众多的地方。'],
 favors:['他连细节都没问就答应了。','他想了半天，只肯帮一半。','他问能不能算作今天的力量训练。','他问这回能不能算个人情。','他犹豫了一下，觉得事情没那么简单。','他第一反应是看了看表。','他先要求把“小事”两个字写下来。','他问还有没有别人能一起帮忙。','他穿外套的手停了一下。','他刚点头就后悔了。'],
 sale:['有员工价吗？','这事儿算不算你在外面接的第二份工作？','教练知道你在卖这个吗？','能开发票我就考虑。','我能不能用食堂的餐券抵？','你以后退役了肯定饿不死。','收钱之前能不能先演示一下？','能试用到赛季结束再付钱吗？','你这生意到底是谁想出来的？','先说好，不满意找谁退钱？'],
 rule:['我投反对票，顺便替明天的我也投一票。','能不能从明年开始？','我赞成。不过你得先试一周。','这条你敢当着队长的面再说一遍吗？','听着像有人昨晚输了个赌。','你有本事把它贴到门口去。','我想先看看是谁起草的。','你先写下来，咱们到时候别赖账。','我来收集意见。你先去外头等。','这条算不算只针对某个人？'],
 prop:['这要是我，我就把它裱起来。','你转过去一下，我实在憋不住了。','别动，我得拍下来发给队长。','要不要我装作没看见，咱们重新来一次？','下次开会我知道聊什么了。','千万别让记者看见。','你确定这事儿跟助教没关系？','我向你保证，只告诉一个人。','这事你打算怎么跟家里解释？','光靠我说，队里肯定没人信。']
};
const warm=[
 ['提前站起来','在比赛录像里找到一帧画面。球还没到他脚下，替补席上的队友已经站起来等着庆祝了。','他没要进球集锦，只把这一帧存在了手机里。'],
 ['多印一张','发现球场的工作人员每天偷偷多印一张出场名单，便去问了原因。','门口卖水的大爷眼睛不好。两张名单拼在一起，才够他把字放大。'],
 ['同一张椅子','发现替补席换了新椅子，摸了摸底下那张写给后来人的纸条。','队务把它移到了新椅子底下。上面只有五个字，鞋带先系好。'],
 ['只听一个人','每次赛后都要借一份录像，给眼睛不好的爷爷录解说。','整段解说几乎不提足球。老爷子说，球又不是他孙子。'],
 ['开门时间','总是最后一个离开球场。有人问他是不是在加练。','原来他在等最后一班公交车。开车的是他爸。'],
 ['一个空位','每次签完名，总会多写一张塞给负责维护秩序的保安。','保安的小儿子也来过几回，每次都被爸爸安排在队尾。']
];
export function quick(b,F,date){
 const C=room(b,F,date);
 const {D,rnd,P,ids,side,castScore,take,remember,rel,name:N}=C;
 if(ids.length<3)return null;
 if(F.schedule){
  const grounded=squadMoment(C);
  if(grounded)return grounded;
  if(!F.schedule.training&&!F.schedule.free)return null;
 }
 const a=weight(ids.filter(i=>!D.briefs.some(v=>v.a===i)),i=>castScore(i,'daily'))||weight(ids,i=>castScore(i,'extra'));
 const x=N(a),ego=P(a);
 const off=F.schedule?.free;
 const safeRows=(g)=>daily[g].filter(([title])=>{
  if(C.last('daily/'+title)<10)return false;
  if(['假期计划','脚法大赛','睡眠冠军','行李互助','看店十分钟','借条毛巾'].includes(title))return false;
  if(g==='favors')return off?['帮忙遛狗','代买礼物','拼车','代收快递','签名任务','陪练'].includes(title):['签名任务','门票谁拿'].includes(title);
  if(off)return ['口音鉴定','超强记忆','数学天才','外语天赋','签错地方','现场换人','照片出错','旧报纸','天气预报'].includes(title);
  return true;
 });
 const pool=Object.keys(daily).filter(g=>g!=='sale'&&safeRows(g).length&&(!off||['prop','favors','boast'].includes(g)));
 if(!pool.length)return off||D.briefs.filter(v=>v.mode==='game').length>=3?null:festival(C,a,side(a,'ally'));
 const styles={match:ego.firm,boast:ego.direct,sale:ego.aim,rule:ego.duty,prop:0,favors:ego.care};
 let mode=weight(pool,g=>rnd('short'+g)*2.1+Math.min(10,Math.max(...safeRows(g).map(v=>C.last('daily/'+v[0]))))*5+styles[g]*.27-D.briefs.filter(v=>v.mode===g).length*3-(D.briefs.at(-1)?.mode===g?5:0));
 const z=side(a,mode==='favors'?'ally':mode==='match'?'rival':'joker'),y=N(z),Z=P(z);
 if(!off&&D.briefs.at(-1)?.mode!=='game'&&D.briefs.filter(v=>v.mode==='game').length<3&&(
    rnd('game')<.21||Math.max(...daily[mode].map(v=>C.last('daily/'+v[0])))<10))return festival(C,a,z);
 const options=warm.filter(([s],i)=>C.last('daily/'+s)>=10&&(i!==0||b.inYear?.[a]?.g)&&(i!==2||b.people[a]?.apps.includes(false)));
 if(!off&&!D.warm&&rnd('warm')<.052&&options.length){mode='warm';D.warm++}
 const [title,l1,l2]=take(mode==='warm'?options:safeRows(mode),'daily',v=>v[0],10);
 remember('daily',title);
 const key='brief/'+title;
 const lines=[],effects=[];
 let reaction='',choice=[];
 if(mode==='warm')lines.push(x+l1,l2);
 else{
  const mix=Z.care+rel(a,z)-Z.firm;
  const replies=answers[mode];
  const t=weight(replies.map((_,i)=>i),i=>rnd('retort'+i)*1.5+(i%2===0?1:-1)*mix*.08-Math.max(0,10-C.last('retort/'+mode+i))*2);
  remember('retort',mode+t);reaction=replies[t];
  if(mode==='favors'){
   lines.push(x+'请'+y+l1+'。',y+'听完，往门口看了一眼。'+reaction,'到了门口，等着他的是'+l2+'。');
   if(mix>0){lines.push(y+'还是帮了忙。'+x+'欠下一个人情。');effects.push([a,z,1]);D.log.push({type:'favor',y:F.y,debtor:a,creditor:z,what:title})}
   else{lines.push(y+'转身就走。'+x+'只好自己来。');if(mix< -1)effects.push([a,z,-1])}
  }else if(mode==='match'){
   lines.push(x+l1+'。'+y+reaction,l2+'。');
   if(ego.firm>0&&Z.firm>0){lines.push('两人对谁赢了各执一词，回程路上一句话都没说。');effects.push([a,z,-1])}
  }else if(mode==='rule'){
   lines.push(x+'提议，'+l1+'。',say(z,reaction),l2+'。');
  }else if(mode==='sale'){
   lines.push(x+'正向队友推销'+l1+'。',say(z,reaction),l2+'。');
  }else if(mode==='boast'){
   lines.push(x+'当着全队的面说，'+l1+'。',say(z,reaction),l2+'。');
  }else lines.push(x+l1+'。'+l2+'。',say(z,reaction));
 }
 const shape=mode+'/'+title+'/'+reaction;
 const audit={mode,a,z,shape,base:title};
 D.briefs.push(audit);mark(C,key,a,z);
 return {a,b:mode==='warm'?null:z,key,family:'short',title,recall:'',lines,choices:choice,effects0:effects,audit,
    fixture:F.clubs[F.team],stamp:'第'+F.y+'季 · 场外',date};
}


export function produce(b,F,m,fixture,stamp){
 const C=room(b,F,m.date),{D}=C;
 const o=b.pending;
 if(o){
  b.pending=null;
  const v=o.family==='clash'?allocate(C,o):o.family==='favor'?repay(C,o):o.family==='request'?payoff(C,o,m):o.family==='network'?account(C,o):o.family==='forecast'?reveal(C,o,m):o.family==='conflict'?resolve(C,o,m):settleIncident(C,o,m);
  return {follow:o.id,fixture,stamp,date:m.date,...v};
 }
 if(C.ids.length<3||m.kind!=='league'||m.r>17)return;
 if(!D.calendar||D.calendar.year!==F.y){
  const R=tag=>draw([F.seed,F.team,F.y,'window',tag].join('/'));
  const size=6+Math.floor(2*R('busy')),slack=17-(size*2-1);
  const gaps=Array(size+1).fill(0);
  for(let i=0;i<slack;i++)gaps[Math.floor(R(i)*(size+1))]++;
  let r=-1;
  D.calendar={year:F.y,days:gaps.slice(0,-1).map(g=>r+=2+g)};
  // All openers must leave at least one further game on the calendar.
  if(D.calendar.days.at(-1)>17)D.calendar.days=D.calendar.days.map(d=>d-1);
 }
 if(!D.calendar.days.includes(m.r))return;
 // Plan only legal episodes. A rejected alternative cannot consume a remembered favor.
 const fresh=key=>C.last('format/'+key);
 const has=k=>D.series.some(v=>v.base===k);
 const obligation=D.log.some(v=>v.type==='favor'&&!v.spent&&!v.called&&!v.tried&&C.ids.includes(v.creditor)&&C.ids.includes(v.debtor));
 const kinds=['request'];
 if(!has('clash')&&fresh('clash')>=2)kinds.push('clash');
 if(!has('object'))kinds.push('object');
 if(!has('favor')&&!has('network')&&fresh('favor')>=2&&obligation)kinds.push('favor');
 if(!has('forecast')&&(fresh('forecast')>1||C.rnd('predictYear')<.55))kinds.push('forecast');
 if(!has('network')&&!has('visit')&&!has('favor')){
  if(fresh('network')>=3&&fresh('visit')>=2&&obligation)kinds.push('network');
  if(fresh('visit')>=3&&fresh('network')>=2)kinds.push('visit');
 }
 const score=k=>C.rnd('start'+k)*3+(k==='request'?0:1.6)+(k==='favor'?3:k==='network'?1.8:k==='clash'?-.7:0)-(D.lastFamily===k?1:0);
 kinds.sort((a,b)=>score(b)-score(a));
 let e;
 for(const family of kinds){
  const outside=['visit','network','favor'].includes(family);
  if(F.schedule&&outside&&(F.breakDay==null||F.freeIds.length<4))continue;
  const cast=outside&&F.freeIds?room(b,{...F,present:F.freeIds},m.date):C;
  e=family==='clash'?clash(C,m):family==='favor'?collect(cast,m):family==='request'?propose(C,m):family==='network'?network(cast,m):family==='forecast'?prediction(C,m):incident(cast,m,family);
  if(e&&e.family!==family)throw Error('事件类型不匹配');
  if(e)break;
 }
 if(!e)e=clash(C,m);
 if(!e)return;
 C.remember('format',e.family);D.lastFamily=e.family;
 b.leads.push(e.a);b.count++;
 return {...e,fixture,stamp,date:m.date};
}
export function direct(b,e,j,id){
 if(e.plan)b.pending={...e.plan,id,family:e.family,choice:e.options[j].text,policy:e.options[j].code};
}


// Three people react to a football claim. The forecast is irrevocable before
// kickoff. A secret can become public through a witness, or get buried by its author.
function prediction(C,m){
 const {D,F,remember,side,rel,name:N,P,rnd,role}=C;
 const fact=weight(evidence(C,m).filter(t=>!['grudge','resent','draft','promise','age','regular','record'].includes(t.k)),t=>t.urgency);if(!fact)return;
 const a=fact.i,x=N(a),ally=!!(!fact.who&&rnd('stance')<.44);
 const z=fact.who||side(a,ally?'ally':'rival'),y=N(z),A=P(a),Z=P(z);
 const friend=rel(a,z)>0||rel(a,z)===0&&ally;
 const u=F.assistant;
 const j=F.jobs[u]+N(u);
 const list=[];
 function add(id,belief,setup,line,cond=1){
   if(cond)list.push({id,belief,setup,line});
 }
 const idle=!m.us.some(l=>l[0]===a);
 add('bench','下一场连一分钟都踢不上','在队群里发起了一次投票','你把球鞋借我一天吧。反正你也用不上。',idle||fact.k==='promise');
 add('return','下一场会重新上场','特意替他留了一份赛前餐','你那份我替你订了。吃完上场。',idle);
 add('finish','下一场会进球','给球迷会写好了一段进球播报','我把你名字录好了。到时候可别让我白等。',role(a)!==0);
 add('zero','下一场一个球也进不了','把他庆祝进球的动作拍下来做成了慢放','不如今天先庆祝吧。下回用得上还不知道是哪天。',role(a)!==0);
 add('pass','下一场会有助攻','提前把一条感谢词写在护腿板上','下一场你给我喂球。我万一没吃着，你就换个人喂。',role(a)>0);
 add('more','下一场进球数会超过'+y,'从桌上拿走两枚筹码，一人分了一枚','你敢不敢跟我比进球？我押你赢。',role(a)>0&&role(z)>0);
 add('better','下一场进球数会少于'+y,'把自己的射门集锦推到了他面前','下场我进的球要是没超过你，我自己把这段删掉。',role(a)>0&&role(z)>0);
 add('pair','下一场能和'+y+'一起出场','在平板上排出了一套阵容','你在这儿，我在这儿。教练不这么排，真是可惜了我这块平板。');
 add('guard','下一场会出场且球队能零封','跟球迷会预订了一块零封纪念牌','我订的时候没刻日期。你争取别让我等到下赛季。',role(a)===0);
 add('win','下一场会上场，球队也会赢','把他列为球队的必胜条件','我翻完录像了。咱们现在缺的就是你。');
 add('scoreline','会在球队进两个球以上的比赛里出场','从队务那里拿了两张进球奖励券','下场咱们起码进俩，场上肯定有你。别辜负我这两张券。');
 add('lose','就算上场也帮不了球队取胜','把下场比赛划进了自己的休假日历','你上不上都一样。下一场赢不了。',!friend);
 add('tie','下场要踢成平局','从包里掏出一件印着零比零的球衣','下场咱们九十分钟踢完是平局。你不信就让他们记下来。',m.g[0]===m.g[1]);
 add('safe','下场会跟球队一起零封对手','给自己的球鞋贴了两道封条','下回咱们一个都不会丢，你也得在场上出份力。',role(a)===1);
 add('pairgoal','会和'+y+'一起为进球出力，两人都得有进球或助攻','把两个人的球星卡粘到了一起','下场咱俩都得有进球或者助攻。这东西分开就不灵了。',role(a)>0&&role(z)>0);
 const allowed={missing:['bench','return','pair'],dropped:['bench','return','pair'],leak:['guard','win'],clean:['guard','win'],pass:['pass','pairgoal','scoreline'],new:['pair','win','finish'],return:['pair','win','return'],striker:['finish','zero','better','more'],dry:['finish','zero','more'],nemesis:['finish','more','pairgoal'],many:['better','more','pairgoal','scoreline'],score:['finish','more','pairgoal','scoreline','zero'],first:['finish','more','pairgoal','zero']};
 const candidates=list.filter(v=>C.last('bet/'+v.id)>=10&&(allowed[fact.k]?.includes(v.id)||v.id==='safe'&&role(a)===1||v.id==='tie'&&m.g[0]===m.g[1]));
 if(!candidates.length)return;
 const t=weight(candidates,v=>rnd('bet'+v.id)*2.2+
    (friend===!['bench','zero','better'].includes(v.id)?.8:0)+(idle&&['return','bench'].includes(v.id)?.9:0));
 remember('bet',t.id);
 
 const lines=[y+t.setup+'。',say(z,t.line)];
 const label=(t.id==='lose'?'下一场就算'+x+'上场我们也赢不了':t.id==='tie'?'下场九十分钟是平局':x+t.belief)+'。';
 const issues=[
  ['broadcast','想把这条预测发给球迷。',P(u).aim*.32+Z.direct*.21],
  ['edit','想把它写进赛前专题，标题已经写成了“教练的决定”。',P(u).direct*.32-P(u).care*.15],
  ['agent','把这事告诉了'+x+'。'+x+'担心这会影响你选人。',A.firm*.36-P(u).direct*.2],
  ['cabinet','提议把这句话封进柜子，下场踢完再拿出来。',P(u).care*.36+Z.duty*.16]
 ];
 const [mode,incident]=weight(issues.filter(([k])=>C.last('trial/'+k)>=3),([k,,t])=>rnd('issue'+k)*1.7+t+Math.min(C.last('trial/'+k),4));
 remember('trial',mode);
 lines.push(j+'在更衣室听见了这段话，记下了'+y+'的预测。“'+label+'”'+incident.replace(/^想|^提议|^把/,s=>N(u)+s));
 const options=[];
 const option=(...args)=>options.push(move(...args));
 if(mode==='edit')option('correct','把标题改成“'+y+'的预测”，要求署名','你划掉了自己的名字。愿不愿意公开，由'+y+'签字。');
 else if(mode==='agent')option('witness','让两个人当面说清，禁止拿它干涉排兵布阵',x+'和'+y+'知道了你的态度。'+j+'保留了原话。');
 else if(mode==='broadcast')option('authorize','两人都同意才公开，注明与教练无关','要收齐两个人的签名才能发，少一个就只在队内核对。');
 else option('seal','封好，等下一场结束再看',N(u)+'在封口处签字。下一场赛后当着两人拆开。');
 if(rnd('voiceAlt')<.57){
  option('right','给'+x+'回应的权利，让他也预测一次','你只给当事人看。'+x+'在背面写了自己的判断。“我押他'+(A.firm>0||!friend?'猜错':'猜对')+'。”');
 }else{
  option('private','让'+y+'私下对本人负责，谢绝外传','你让'+y+'把这句话写给'+x+'，赛后两个人自己对。');
 }
 if(rnd('flip')<.5)options.reverse();
 const shape=['forecast',t.id,mode].join('/');
 const arc={a,z,base:'forecast',mode,shape,fact:fact.k,official:u};
 D.series.push(arc);remember('lead',fact.k);mark(C,shape,a,z);
 if(fact.k==='grudge')for(const r of D.log)if(r.loser===a&&r.winner===z)r.spent=true;
 return {a,b:z,family:'forecast',title:({scoreline:'多领了两张券',lose:'提前放假',tie:'球衣有预言功能',safe:'封条灵不灵',pairgoal:'不能分开的两张卡',bench:'球鞋能不能外借',return:'多订的那份饭',finish:'提前录好的进球播报',zero:'提前庆祝',pass:'护腿板上的谢词',more:'我押你赢',better:'集锦留不留',pair:'平板上的首发',guard:'空着日期的奖牌',win:'所谓必胜条件'})[t.id],
  key:shape,lines,recall:fact.text,choices:options,participants:[u],later:true,audit:arc,
  plan:{a,z,official:u,mode,bet:t.id,against:A.firm>0||!friend,label,shape}};
}
function reveal(C,o,m){
 const {name:N,rel,P,rnd,D,F}=C;
 const {a,z,official:u,policy:k,bet:t}=o,x=N(a),y=N(z),w=N(u);
 const left=m.us.find(l=>l[0]===a),right=m.us.find(l=>l[0]===z);
 const [gf,ga]=m.g,g=left?.[1]||0,n=right?.[1]||0;
 const won=gf>ga||gf===ga&&m.pen===F.team;
 const correct=!!({scoreline:left&&gf>=2,lose:!won,tie:gf===ga,safe:left&&!ga,pairgoal:(g||left?.[2])&&(n||right?.[2]),bench:!left,return:left,finish:g,zero:left&&!g,pass:left?.[2],more:g>n,better:g<n,pair:left&&right,guard:left&&!ga,win:left&&won}[t]);
 const lines=[],path=[o.mode,k],effects=[],chances=[];
 const test=(i,r,p)=>{
    const odds=bound(p+rel(i,r)*.10+P(i).direct*.055);
    const yes=rnd('speak'+o.id+i)<odds;
    chances.push([i,Math.round(odds*100),yes]);return yes;
 };
 const known=k==='correct'?test(z,F.coach,.62):k==='authorize'?test(z,a,.68)&&test(a,z,.59):false;
 const supervised=k==='witness';
 const mediated=supervised&&test(z,F.coach,.65+rel(z,a)*.08);
 const leaked=!known&&!mediated&&k!=='seal'&&k!=='right'&&P(z).direct>0&&test(z,u,.12-P(z).duty*.05);
 const publicClaim=leaked||known;
 path.push(leaked?'leak':known?'public':'private');
 if(supervised){
   if(mediated){
    lines.push(y+'当面确认，预测只是自己的猜测，没跟教练打过招呼。'+x+'请他下次先来问自己。');
    effects.push([a,F.coach,1]);path.push('settled');
   }else{
    lines.push(y+'当着教练的面不肯重复原话。'+w+'把记录递给了'+x+'。');
    if(P(z).firm>0)effects.push([z,F.coach,-1]);path.push('resisted');
   }
 }else if(k==='private'&&!leaked){
  if(rel(a,z)<0||P(a).firm>1){lines.push(x+'把纸条原封不动退了回来。他不喜欢别人拿自己的表现打赌。');effects.push([a,z,-1]);path.push('rejected')}
  else{lines.push('两人找了个没人的地方，把原话对了一遍。');path.push('kept')}
 }
 if(leaked){lines.push(y+'自己把原话说漏了。球迷在散场的通道口等着听下文。');effects.push([z,F.coach,-1])}
 else if(known)lines.push('赛前获准公开的那条预测被球迷举到了看台上。');
 else if(k==='seal')lines.push(w+'当着两人的面拆开了信封。');
 else if(k==='correct'||k==='authorize')lines.push(k==='correct'?y+'没敢署名，专题撤下了。':'签名没收齐。只有当事人知道这条预测。');
 const status=t==='tie'?'九十分钟结束，比分是'+gf+'比'+ga:left?x+'上场了'+(['finish','zero','more','better','pairgoal'].includes(t)?'，进了'+g+'球'+(t==='pairgoal'?'，助攻'+left[2]+'次':''):t==='pass'?'，有'+left[2]+'次助攻':''):x+'没有出场';
 lines.push(status+(['pair','more','better','pairgoal'].includes(t)?'，'+y+(right?'出场'+(t==='pair'?'':'进了'+n+'球'+(t==='pairgoal'?'，助攻'+right[2]+'次':'')):'没上'):'')+'。'+(['win','lose'].includes(t)&&gf===ga&&m.pen!=null?'点球大战'+(won?'赢了。':'输了。'):'')+y+(correct?'猜中了。':'猜错了。'));
 path.push(correct?'hit':'miss');
 if(k==='right'){
  lines.push('翻到背面，'+x+(correct===o.against?'输了这次判断。':'反倒押中了。'));
 }
 const barbs={
  scoreline:['券呢？我替球队保管，先替自己领一张。','一张能退吗？两张都退呢？'],
  lose:['你就那么想赢这个赌？','可惜。你这假得改成庆功宴了。'],
  tie:['球衣借我，我想看看明天几点下雨。','洗一下吧，这件衣服有点不准。'],
  safe:['下场换胶带，别浪费鞋。','鞋你封住了。球门呢？'],
  pairgoal:['先说好，新卡卖的钱五五分。','拿吹风机来。咱们还是拆开单卖吧。'],
  bench:['我没上场，可我得用鞋走回去。','我只带了一双鞋，你得空着脚回去了。'],
  return:['下回再点，替我加个蛋。','饭倒是没浪费。替补席上我一个人吃完的。'],
  finish:['录得挺好。我妈想拿这段当来电铃声。','先别删。录音总没有保质期吧？'],
  zero:['行，刚才那段算我这个礼拜唯一的庆祝。','庆祝动作换了。刚才那一版，是专门做给你看的。'],
  pass:['谢词上的字写大点，我隔这么远看不清。','你先别擦。写在护腿板上总比写在冰块上好。'],
  more:['你押我赢，你还真赢了。我算半个庄家吗？','筹码先收好。咱们俩这算谁赔谁？'],
  better:['行，视频留下。我想看看你到底剪掉了多少脚。','说好要删。别忘了清空回收站。'],
  pair:['猜中我们都上了。至于是不是照你排的，先别问。','平板还在吗？你去设置里找找有没有恢复出厂。'],
  guard:['日期能刻了。记得先看好今天几号。','先别刻。你说得对，留白也好看。'],
  win:['我上场，球队也赢了？那你替我跟教练说说轮休的事。','你再翻翻录像，咱们可能还缺点别的。']
 };
 const harsh=['bench','zero','better','lose'].includes(t),shaky=rel(a,z)<0&&P(a).firm>0;
 if(path.includes('rejected')){
  lines.push(y+'把那张纸折起来，没再追问。');
 }else if(shaky&&harsh&&correct){
  lines.push(say(a,'拿我的出场和进球当笑话，这回你满意了？'));effects.push([a,z,-1]);path.push('offended');
 }else{
  lines.push(say(a,barbs[t][correct?0:1]));path.push('reply');
  if(!harsh&&correct)effects.push([a,z,1]);
  if(harsh&&!correct&&publicClaim&&P(z).firm>0)effects.push([z,a,-1]);
 }
 if(!correct&&publicClaim){const retort=C.take([['球迷会把原话印在了下一期的竞猜券背面，标题是“上期错误示范”。'],['散场前有人举了块纸板。“麻烦你预测一下我们的对手能夺冠。”'],['球迷会给他寄来一支能擦掉的笔。'],['俱乐部官号置顶了一条留言。“下次什么时候猜？我准备反着填。”'],['主持人递来话筒。“请问您还看好哪支球队？替他们问的。”']], 'laugh',v=>v[0],5)[0];C.remember('laugh',retort);lines.push(retort)}
 return {lines,text:lines.map(v=>typeof v==='string'?v:N(v.id)+'：“'+v.text+'”').join(' '),path,effects,chances};
}


// Search a real chain of obligations. Each player can volunteer, ask a friend,
// call in a previous favor or pass on the duty. Cycles are not allowed.
const jobs=[
 ['球迷见面会','替球队去球迷见面会签名','签到最后，连桌布都被拿去拍卖了。'],
 ['裁判培训','给新裁判示范什么叫假摔','他还没开始倒，前排就齐刷刷亮了黄牌。'],
 ['试吃','替全队试吃运动餐','他交回来一张问卷。每一栏都填了“再来点盐”。'],
 ['博物馆','到俱乐部展馆当讲解员','讲到自己的照片时，他让参观团自由活动了二十分钟。'],
 ['赞助商直播','去直播间卖球队周边','卖得最快的是那套据说能让教练闭嘴的战术板。'],
 ['幼儿园训练课','给幼儿园大班教停球','课后他给助教发了条语音。“咱们队的纪律真好。”'],
 ['吉祥物体检','陪吉祥物去试新服装','回来时他拿着一条尾巴，说少发了一颗扣子。'],
 ['战术讲座','给球迷讲什么是越位','回来以后，他自己也开始不确定了。'],
 ['新球衣试装','替球队去试穿新球衣','厂商说号码可以改，肩膀得靠他自己练。'],
 ['清晨电台','去电台上早间节目','主持人问他平常几点起。他答，节目结束以后。'],
 ['研究对手','陪助教看两小时对手的录像','他看得很认真，连对方替补席上喝什么口味的水都记了下来。'],
 ['招募球童','帮忙挑选下一批球童','最后变成孩子们举手表决，下次想牵谁的手。'],
 ['广告配音','为俱乐部的广告配音','录了十遍。导演最后用了他试音时那句“这东西真有人买吗”。'],
 ['社区联赛','去社区联赛做现场解说','中场休息时，两队都邀请他下去踢两脚试试。'],
 ['看台值班','陪球迷会清点助威旗','他从一堆旗子下面翻出了上赛季失踪的大鼓。']
];
function network(C,m){
 const {D,ids,F,name:N,rel,P,rnd,take,remember}=C;
 const all=D.log.filter(v=>v.type==='favor'&&!v.spent&&v.called==null&&!v.tried&&ids.includes(v.debtor)&&ids.includes(v.creditor)&&v.creditor!==v.debtor);
 const favors=(i,k)=>all.find(d=>d.creditor===i&&d.debtor===k);
 const e=take(excursions.filter(v=>!['店铺开张','厨房救火','冒名上课','戏份很重'].includes(v[0])),'errand',v=>v[0],12),d=take(jobs.filter(v=>!['清晨电台','看台值班'].includes(v[0])),'work',v=>v[0],12);
 if(!all.length)return;
 const debt=weight(all,v=>rnd('collector'+v.creditor)+P(v.creditor).firm*.12-(D.series.some(s=>s.a===v.creditor)?1.4:0));
 const a=debt?.creditor||weight(ids,i=>C.castScore(i,'urgent')+P(i).direct*.3-(D.series.some(s=>s.a===i)?4:0));
 const x=N(a),pool=ids.filter(i=>i!==a);
 const off=F.assistant,chief=F.jobs[off]+N(off);
 const willingness=(from,to)=>.43+.14*rel(from,to)+.085*P(to).care+.048*P(to).duty-.04*P(to).aim+(favors(from,to)?.33:0);
 const rank=(from,i)=>willingness(from,i)+rnd('mood'+from+i)*.55+(favors(from,i)?.43:0);
 const edges=[],cast=[a];
 for(let step=0;step<3;step++){
  const from=cast.at(-1);
  const to=weight(pool.filter(i=>!cast.includes(i)),i=>rank(from,i));
  if(!to)break;
  const prior=favors(from,to),appeal=prior?'collect':rel(from,to)>0?'friend':from===a&&P(from).aim>0?'bribe':'ask';
  const willingnessHere=willingness(from,to)+(appeal==='bribe'?.1:0);
  const accepted=rnd('accept'+from+to)<bound(willingnessHere-.31);
  const go=step<2&&cast.length<ids.length-1&&!accepted&&(step===0||P(to).direct>0||rnd('chain')<.6);
  const act=accepted?'help':go?'relay':'decline';
  edges.push({from,to,appeal,prior:prior?{y:prior.y,what:prior.what}:null,act});
  cast.push(to);if(!go)break;
 }
 if(!edges.length)return;
 const shape=edges.map(v=>v.appeal+'.'+v.act).join('/');
 // Do not consume a favor for a discarded pitch. A competing time conflict can
 // take this slot when the same chain of requests ran last season.
 if(C.last('chain/'+shape)<3||C.last('relay/'+edges.at(-1).act+'/'+edges.length)<10)return;
 remember('relay',edges.at(-1).act+'/'+edges.length);
 remember('chain',shape);
 const z=cast[1],y=N(z),final=cast.at(-1),end=N(final),last=edges.at(-1);
 const distance=d[0]==='清晨电台'||e[0]==='厨房救火'||e[0]==='脱口秀';
 const recall=x+'答应'+e[1]+'。'+(distance?'球队同一天要派他随团去外地，任务是'+d[1]+'。当天赶不回来。':'他翻了遍日程，才发现那个时间还得'+d[1]+'。')+e[2]+'。';
 const lines=[];
 for(const edge of edges){
  const {from,to,appeal,prior,act}=edge;
  if(prior){
   const row=favors(from,to);row.called=F.y;
   lines.push('第'+prior.y+'季，'+N(to)+'欠了'+N(from)+'一次人情，起因是“'+prior.what+'”。这次'+N(from)+'请他接班。');
  }
  else if(from===a)lines.push(say(from,({friend:N(to)+'，这事儿我只好找你了。能替我去一趟吗？',bribe:N(to)+'，帮我把队里的活接过去，晚饭我包一周。',ask:N(to)+'，能替我把球队的差事办了吗？'})[appeal]));
  else lines.push(N(from)+'转头去找'+N(to)+(appeal==='bribe'?'，还开出一周晚饭的价码。':'帮忙。'));
  if(act==='relay'){
   const line=from===a?(P(to).care>0?'我不一定赶得上，我替你再找个人。':'等等，我知道谁有空。'):
     (P(to).care>0?'你俩都走不开？先别急，我手头还有个号码。':'这事都传到我这儿了？我再问最后一个人。');
   lines.push(speakOnce(C,'relay/'+(from===a)+'/'+(P(to).care>0),to,line,N(to)+'也没答应，打算再替'+x+'找人接班。'));
  }
  else if(act==='decline')lines.push(speakOnce(C,'decline/'+(from===a)+'/'+!!prior,to,prior?'人情我认。但不是这么还的。':from===a?'那天我也有事，别替我答应。':'先告诉我，谁才是最初接下这件事的人？',N(to)+'听完才知道要'+d[1]+'，当场回绝了。'));
  else{
    const answer=take((cast.length>2?['行，我去。不过最后到底算谁欠我的？','我能去。先给我讲讲，这事儿绕几个人了？','行，别再往下传了。谁把地址给我？']:['替你去可以，别下次又忘了。','发我一份日程。我可不想再找一次替班。','行。我只管这一次。','我去吧。衣服穿哪套？','成，你得亲自跟教练说清楚。','正好我有空。你现在就把这事从日历上划了吧。','算我一个。下回别拖到最后才说。','我看看……去倒是能去。你确认时间了吗？']).map(t=>[t]),'accept',v=>v[0],8)[0];
    remember('accept',answer);lines.push(say(to,answer));
  }
 }
 const choices=[];
 const duty=d[1];
 
 const mode=last.act==='help'?'accept':last.prior?'refuse':'stalled';
 if(mode==='accept')choices.push(move('confirm','让'+end+'接班，'+x+'跟他当面算清人情',chief+'去核实接班资格。必须得到对方认可才能换人。'));
 else choices.push(move('request','请'+chief+'替'+x+'跟'+y+'再谈一次','只有'+y+'自愿接手，'+x+'才能去参加私人活动。'));
 if(edges.length>1&&rnd('pair')>.48)
  choices.push(move('together','让'+y+'和'+end+'结伴去，谁都不单独顶班','两人得先同意，再由'+chief+'确认名单。'));
 else if(rnd('personal')<.55)
  choices.push(move('boss','我亲自替'+x+'去，其他人不用接班','你出面申请代班。主办人不同意的话，仍由'+x+'履行原定安排。'));
 else choices.push(move('deny','不许私下转手，'+x+'自己去','球队安排优先。'+x+'要亲自取消另一边的约定。'));
 const arc={a,z,base:'network',mode,shape,fact:edges.some(v=>v.prior)?'debt':'calendar',official:off};
 D.series.push(arc);mark(C,shape,a,z);remember('work',d[0]);remember('errand',e[0]);
 if(rnd('coin')>.5)choices.reverse();
 return {family:'network',a,b:z,participants:[...cast,off],title:d[0]+'撞上了'+e[0],lines,recall,choices,
   later:true,audit:arc,key:shape+'/'+d[0],plan:{a,z,official:off,edges,cast,job:d,event:e,mode,shape}};
}
function account(C,o){
 const {P,rel,F,D,rnd,name:N}=C;
 const {a,z,official:u,edges,cast,policy:k,job:d,event:e}=o;
 const effects=[],lines=[],path=[o.shape,k],chances=[];
 const last=cast.at(-1),x=N(a),y=N(z);
 const candidates=k==='boss'?[F.coach]:k==='deny'?[]:k==='together'?[z,last]:[k==='request'?z:last];
 const agreed=[];
 for(const i of candidates){
  const prior=D.log.find(v=>v.type==='favor'&&!v.spent&&v.debtor===i&&v.creditor===a);
  const odds=bound(.48+P(i).care*.07+rel(i,a)*.10+rel(i,F.coach)*.07+(prior?.23:0)-(edges.find(v=>v.to===i)?.act==='decline'?.18:0));
  const ok=i===F.coach||edges.find(v=>v.to===i)?.act==='help'||rnd('helper'+o.id+i)<odds;
  chances.push([i,ok]);if(ok)agreed.push(i);
 }
 const ok=candidates.length>0&&agreed.length===candidates.length;
 const allowed=ok&&rnd('terms'+o.id)<bound(.82+P(u).care*.04+.06*rel(u,F.coach)-(k==='together'?.1:0));
 if(!allowed){
  path.push(ok?'denied':k==='deny'?'coachVeto':'withdrew');
  if(ok)lines.push(N(u)+'问过了，'+(k==='boss'?'主办人说教练也不能替球员签到。':'主办人只认原名单。'));
  else if(k!=='deny')lines.push(N(candidates.find(i=>!agreed.includes(i)))+(k==='together'?'拒绝了两个人搭班的提议。':'最后还是拒绝了。'));
  lines.push(x+'推掉了私人安排，按时'+d[1]+'。'+d[2]);
  if(k==='deny'&&P(a).firm>0)effects.push([a,F.coach,-1]);
  if(edges[0].prior&&edges[0].act==='decline')effects.push([a,z,-1]);
 }else{
  path.push('handoff');
  const who=candidates.map(i=>i===F.coach?'你':N(i)).join('和');
  lines.push(who+'接了'+x+'的班，负责'+(d[1].replace(/^替球队去|^替全队|^去/,''))+'。'+(k==='boss'&&d[0]==='幼儿园训练课'?'课后你给助教发了条语音。“咱们队的纪律真好。”':d[2].replaceAll('他',k==='boss'?'你':candidates.length>1?'他们':'他')));
  if(k==='boss')effects.push([a,F.coach,1]);
  for(const i of candidates.filter(i=>i!==F.coach)){
   const row=D.log.find(v=>v.type==='favor'&&!v.spent&&v.debtor===i&&v.creditor===a);
   if(row){
    row.spent=true;path.push('repaid');lines.push(say(i,'上回欠你的，今天咱们两清了。'));
   }else if(edges[0].appeal==='bribe'&&i===z){
    lines.push(say(i,'晚饭从今天算。菜单发你了。'));path.push('dinner');
   }else{
    D.log.push({y:F.y,type:'favor',debtor:a,creditor:i,what:d[0]+'代班'});
    lines.push(x+'欠下了'+N(i)+'一次人情。');path.push('newDebt');
   }
   effects.push([a,i,1]);
  }
  lines.push(x+'从另一边回来时，'+sides[e[0]]);
 }
 return {effects,path,chances,lines,text:lines.map(v=>typeof v==='string'?v:N(v.id)+'：“'+v.text+'”').join(' ')};
}


// Public challenges draw different competitors and adjudicators. Their bids,
// taste for risk, the rules and the actual results decide who walks away with what.
const games=[
 ['一字不差','背出教练上一次讲话','个字','记性','中途说“最后我再补充两句”也得算进去'],
 ['谁能忍住','看自己的失误集锦不笑','秒','定力','笑出声才算输'],
 ['解说速度','一口气念完球员名单','个人名','肺活量','把教练念成球员得重来'],
 ['盲画战术','闭眼画出球队阵型','个位置','记性','位置重合只算一个'],
 ['耳力测试','只听脚步声认对队友','人','耳力','不许喊名字试探'],
 ['辨认发型','只看后脑勺认队友','人','眼力','不戴帽子'],
 ['默契考试','猜中队友的外卖订单','份','眼力','猜中主食才算'],
 ['单脚平衡','单脚站着接电话','秒','定力','没信号的时间不算'],
 ['签名冲刺','十秒钟给纸杯签名','只','手速','名字至少得看出姓'],
 ['抢答赛','十秒内说出没踢过的位置','个','记性','中锋和正中锋只能算一个'],
 ['谁是卧底','十秒内在助教手机里找出自己的表情包','个','眼力','重复的只算一个'],
 ['叠毛巾','单手叠好毛巾','条','手速','叠成一团的不算'],
 ['拼图','两分钟拼好全队的合影','张脸','眼力','少半张脸也不算'],
 ['看台指路','报出球场出口的位置','个','记性','员工通道不算'],
 ['跳绳','穿大衣跳绳','下','肺活量','衣扣不许解开'],
 ['排队艺术','把训练用的标志碟摞起来','层','手速','倒了就停'],
 ['即兴广告','给一瓶水想广告词','句','肺活量','不许提解渴'],
 ['快问快答','给教练起绰号','个','记性','教练拥有一票否决权'],
 ['队歌接龙','倒着唱队歌','句','肺活量','唱回正序就停'],
 ['场边摄影','用旧相机抓拍队友腾空的瞬间','张','手速','两脚都得离地'],
 ['球衣辨认','蒙眼摸球衣认出赛季','件','眼力','不许摸水洗标签'],
 ['屏住呼吸','看一段教练发火的录像不眨眼','秒','定力','快进不算'],
 ['早餐塔','用吐司搭一座塔','层','手速','不许用果酱粘'],
 ['动作捕捉','靠动作模仿队里的人','人','眼力','要有第三个人认出来']
];
const prizes=[
 ['下次大巴的靠窗座位','司机提醒他们，那扇窗刚贴了广告，什么都看不见。'],
 ['队长珍藏的零食','队长刚刚才知道这件事。'],
 ['球迷送的一箱汽水','队医当场收走，宣布按月发放。'],
 ['一张食堂免排队券','食堂说周末才有效。球队周末都在外面踢球。'],
 ['助教的一张签名照','助教认真问了一句，能不能再办一次。'],
 ['采访时第一个回答问题的资格','记者们一字排开，第一句就是怎么看待教练的用人。'],
 ['一张游戏厅的年卡','卡背面还写着禁止在上班时间使用。'],
 ['球迷商店的八折卡','老板说纪念球衣除外。店里目前只卖纪念球衣。'],
 ['球队唯一一台筋膜枪的优先使用权','队医正到处找那台机器。'],
 ['选择训练结束音乐的权利','音响还在维修。'],
 ['球队冰箱最后一格','队务说冰箱明天除霜。'],
 ['门口咖啡车的代金券','代金券刚好够付纸杯的钱。'],
 ['俱乐部顶楼停车位','上顶楼的电梯坏了。'],
 ['新闻发布厅第一排的座椅','董事长说可以坐，不能搬走。'],
 ['一张双人电影票','电影讲的是加时赛，时长三个小时。'],
 ['一块刻着第一名的奖牌','翻过来才看见背面刻着“社区亲子组”。'],
 ['大巴上的充电插座','司机已经在上面插了导航仪。'],
 ['全队合照的正中间位置','摄影师提醒，正中间通常蹲着吉祥物。'],
 ['球童们投票选出的神秘大奖','一包恐龙贴纸，还是拆过封的。'],
 ['一双定制拖鞋','鞋底印着球队队徽，走过湿地全是证据。'],
 ['队里最宽的衣柜','衣柜里有一根不能拆的承重柱。'],
 ['进场音乐的十秒独奏','乐器由球迷会提供，只有锣。'],
 ['餐厅橱窗里那只烤鸡','厨师说那只是模型。'],
 ['酒店房间升级券','升级之后能正对训练场，教练也能看见窗户。']
];
function festival(C,a,z){
 const {F,name:N,rnd,P,D,rel,take,remember}=C;
 const h=C.side(a,'joker',[z]),judge=weight([F.assistant],i=>rnd('judge'+i)+P(i).duty*.15);
 const possible=games.filter(v=>!['单脚平衡','跳绳','场边摄影'].includes(v[0])&&C.last('game/'+v[0])>=10);
 if(!possible.length)return null;
 const [title,task,unit,skill,extra]=take(possible,'game',v=>v[0],10);
 const [prize,tail]=take(prizes.filter(v=>!v[0].includes('酒店')),'prize',v=>v[0],10);
 remember('game',title);remember('prize',prize);
 const field=[a,z];
 if(P(h).firm>0&&rnd('third')<.56)field.push(h);
 const x=N(a),u=N(judge),j=F.jobs[judge]+u;
 const results=field.map(i=>{
   const p=P(i),confidence=p.firm+p.direct;
   const n=Math.max(0,Math.min(9,Math.floor(rnd('result'+i)*7+1+p.duty*.33+confidence*.21)));
   const bid=Math.min(10,Math.max(1,Math.round(5+confidence+3*rnd('bid'+i))));
   return {i,n,bid,show:bid>n+3};
 }).sort((l,r)=>r.n-l.n);
 const top=results[0],second=results[1],low=results.at(-1),lines=[],effects=[];
 const disputed=top.n===second.n,obsessed=P(low.i).firm>1;
 lines.push(field.map(N).join('、')+'要比'+skill+'，项目是'+task+'。奖品是'+prize+'。');
 if(rnd('rule')>.55)lines.push(say(judge,extra+'。'));
 if(results.some(t=>t.show)){
  const brag=results.find(t=>t.show);
  lines.push(N(brag.i)+'赛前说至少能拿下'+brag.bid+unit+'。');
 }
 lines.push(j+'报出成绩。'+results.map(v=>N(v.i)+' '+v.n+unit).join('，')+'。');
 let result;
 if(disputed){
  if(P(judge).firm>0){
   result='withhold';lines.push('并列第一。'+u+'宣布择日重赛，奖品先由他保管。');
  }else{
   result='share';lines.push('并列第一。几个人得自己商量怎么分。');effects.push([top.i,second.i,1]);
  }
 }else if(obsessed&&rel(top.i,low.i)<0&&rnd('challenge')<.6){
   result='protest';lines.push(say(low.i,'我申请重赛。裁判跟他认识。'),say(judge,'我跟你也认识。'));effects.push([judge,low.i,-1]);
 }else if(P(top.i).care>1&&rel(top.i,low.i)>0){
  result='gift';lines.push(N(top.i)+'赢了，却把奖品塞给了最后一名。');effects.push([top.i,low.i,1]);
 }else{result='win';lines.push(N(top.i)+'拿了第一。')}
 lines.push(tail);
 const shape='play/'+skill+'/'+result;
 const audit={mode:'game',shape,a,z,base:title,official:judge};
 D.briefs.push(audit);mark(C,title,a,z);
 return {a,b:z,key:title,title,recall:'',lines,family:'short',effects0:effects,choices:[],participants:[...field,judge],audit,fixture:F.clubs[F.team],stamp:'第'+F.y+'季 · 场外',date:C.date};
}

// Named test seam, discarded by tree shaking in the browser build.
export const directorChecks={collect,repay,incident,settleIncident,proposals,obstacles,compatible,room,payoff,propose};

// Shared time is a prerequisite. A remembered favour uses the same log as the
// existing director, so it can be called in by another scene in a later year.
function squadMoment(C){
 const {F,D,b,rnd,rel,P,name:N,ids,castScore,last,remember,date}=C;
 const q=F.schedule;if(!q)return;
 const plays=i=>b.inYear?.[i]?.matches||0;
 const options=[];
 const prev=F.recent||[];
 function offer(tag,a,z,weight,create){
  if(!a||!z||a===z||!ids.includes(a)||!ids.includes(z)||last('moment/'+tag)<10)return;
  options.push({tag,a,z,create,score:weight+.16*castScore(a,tag)+rnd(tag+a+z)});
 }
 const favor=(a,z,what)=>{if(!D.log.some(l=>l.type==='favor'&&l.creditor===z&&l.debtor===a&&!l.spent))
  D.log.push({type:'favor',y:F.y,creditor:z,debtor:a,what})};
 if(q.road){
   for(const [i,j] of F.rooms){
    const [a,z]=plays(i)<plays(j)?[i,j]:[j,i];
    const x=N(a),y=N(z),opp=F.clubs[q.after.op];
    const old=D.log.find(l=>l.type==='favor'&&l.creditor===a&&l.debtor===z&&!l.spent&&!l.called&&!l.tried);
    const score=F.record[a],goals=score?.prevGoals||0;
    if(old)offer('payback',a,z,4,()=>{
      old.spent=true;
      return ['旧人情，新的室友',['第'+old.y+'季的“'+old.what+'”，'+x+'帮过'+y+'。今晚在'+opp+'的客场，两人分到同一间房。',say(z,'靠窗那张床归你，明早我叫你起床。'),say(a,'那笔人情倒也不用五点半就还。')],1];
    });
    if(plays(z)-plays(a)>=3&&plays(a)<=6)offer('roomVideo',a,z,2,()=>{
      const willing=rnd('help/'+z)<bound(.51+P(z).care*.13+.14*rel(a,z));
      const lines=['明天客战'+opp+'。'+x+'这赛季只出场了'+plays(a)+'次。他把手机推到室友'+y+'面前。',say(a,'你帮我看眼录像？训练里这个人一转身，我就跟丢了。')];
      if(willing){
       favor(a,z,'客场帮忙看录像');
       lines.push(say(z,'你刚才一直在看球。倒回去，先把球挡住。'),x+'拿房卡盖住屏幕上的球。两人这才发现，画面里喊着要球的正是'+y+'。');
      }else lines.push(say(z,'灯都关了。你把那一段发给我，别再从头放了。'));
      return ['熄灯前的十分钟',lines,willing?1:0];
    });
    if(goals&&score.latest===q.before?.day)offer('goalAlarm',a,z,2,()=>{
     const grumpy=P(z).firm>0||rel(a,z)<0;
     return ['客场闹钟',[x+'把上场对'+score.oppo+'进球的解说设成了铃声。室友'+y+'刚躺下，他就开始试音。',say(z,grumpy?'这一球你已经进了八遍。该关声音了。':'借我用一下。我想听听解说有没有提到我。')],grumpy?-1:0];
    });
    if(P(a).direct>=1)offer('room',a,z,1,()=>{
     const early=P(z).duty>=0;
     return ['谁拿房卡',['明天客战'+opp+'，'+x+'和'+y+'住一间。两人都以为对方拿了房卡，穿着球队拖鞋在门口站了五分钟。',say(a,'你去前台吧。'),say(z,early?'说好了我去。要是点名迟了，这回你跟助教解释。':'我刚去过了。前台说第二张卡就在你手机壳里。')],0];
    });
   }
 }
 if(q.recovery){
   const played=ids.filter(a=>prev.some(t=>t[0]===a));
   const missed=ids.filter(a=>!played.includes(a)&&F.eligible[a]);
   for(const [a,g,ass] of prev){
    if(!ids.includes(a))continue;
    const z=played.find(v=>v!==a&&rel(v,a)>0)||played.find(v=>v!==a);
    if(!z)continue;
    const x=N(a),y=N(z);
    if(g>=2)offer('brace',a,z,2,()=>['集锦的片尾',['昨天对'+F.clubs[q.before.op]+'，'+x+'进了'+g+'球。今天做恢复，他请'+y+'给进球集锦配个音。',say(z,'从哪儿开始？从你热身时把球踢上看台那脚？'),say(a,'那段放片尾，别剪。')],0]);
    if(ass>=1&&C.role(z)>1)offer('freeze',a,z,1,()=>['把镜头往前倒',['昨天'+x+'有'+ass+'次助攻。恢复室里，'+y+'把进球回放暂停在传球之前。',say(z,'你出脚前在看什么？'),say(a,'看边裁。你倒回去看看，连我都替你着急。')],0]);
    if((F.record[a]?.streak||0)>=4&&missed.length){
     const h=missed.find(t=>C.role(t)===C.role(a));
     if(h)offer('recovery',a,h,2,()=>{
      const close=rel(a,h)>0||P(h).care>0;
      const lines=[x+'连续踢了'+F.record[a].streak+'场。昨天同位置的'+N(h)+'没上，今天一个在做恢复，一个要补训练量。',say(a,'我连上楼都得扶着栏杆。')];
      if(close)lines.push(say(h,'下场分我半场，楼梯我也替你爬。'));
      else lines.push(say(h,'要不你跟教练也说一遍？我昨天在场边等了一整场。'));
      return ['两张训练表',lines,close?0:-1];
     });
    }
   }
 }
 if(q.training&&!q.tight){
   for(const a of ids){
    const h=F.record[a],x=N(a);
    if(!h)continue;
    const z=ids.find(i=>i!==a&&C.role(i)===0&&P(i).care>=0&&!P(i).rest);
    if(z&&C.role(a)===3&&h.dry>=3&&!P(a).rest&&F.fit.includes(a)&&F.fit.includes(z))offer('finishing',a,z,2,()=>{
     const help=rnd('finish'+z)<bound(.52+.1*P(z).care+.16*rel(a,z));
     const lines=[x+'连续'+h.dry+'次出场没进球。射门训练最后一组，他找到门将'+N(z)+'。',say(a,'最后三个球，能不能别提前动？')];
     if(help){lines.push(say(z,'行。你也答应我，别每次起脚都先看一眼要打的那个角。'));favor(a,z,'训练后点拨射门习惯')}
     else lines.push(say(z,'我不动，你回头又说我放水。'));
     return ['门将看出来了',lines,help?1:0];
    });
    const peer=ids.find(i=>C.role(i)===C.role(a)&&i!==a&&plays(i)>plays(a)+2);
    if(peer&&h.last.length>=3&&h.last.slice(-3).every(g=>!g.g))offer('reserve',a,peer,1,()=>{
      const hard=P(a).firm>0&&rel(a,peer)<=0;
      return ['分组背心',[x+'连续三场有资格出场却没上。分组训练时，'+N(peer)+'顺手把替补组的背心递给了他。',say(a,hard?'你什么时候也开始定名单了？':'今天换你穿这件，让我试试你的。'),say(peer,hard?'我就站在袋子边上，谁来我都递。':'拿去。等会儿你跟我对位。')],hard?-1:0];
    });
   }
 }
 // Real tape, not a predicted result. Only use the last completed meeting
 // and the players who actually appeared in it.
 if(q.training&&q.after){
  const op=q.after.op,against=F.clubs[op];
  const film=b.games.findLast(g=>g.op===op&&g.lineup&&g.date<date);
  if(film&&!D.briefs.some(t=>t.op===op)){
   const rows=film.lineup.filter(([i])=>ids.includes(i));
   const prefix='下场对'+against+'。录像室里放的是双方上次交手，本队'+film.gf+'比'+film.ga+'。';
   const keeper=rows.find(([i])=>C.role(i)===0)?.[0];
   const mate=(a,test=()=>true)=>rows.find(([i])=>i!==a&&test(i))?.[0];
   for(const [a,g,assist] of rows){
    const z=mate(a),x=N(a);if(!z)continue;
    const y=N(z);
    if(g>0&&film.gf<film.ga)offer('consolation',a,z,1,()=>['从中圈开球看起',[prefix,say(a,'我的进球可以快进。'),say(z,'什么时候这么谦虚了？'),say(a,'那球我看过几十遍了。可再开球以后，我们怎么又把球丢了？')],0]);
    if(g>=2)offer('marked',a,z,1,()=>['这回谁盯谁',[prefix,x+'上次进了'+g+'球。助教在战术板上把两块对手的磁铁挪到他身边。',say(a,'还没踢呢，先给我上双保险？'),say(z,'先别挪开。教练，我从他旁边插进去。')],0]);
    if(assist>0)offer('pause',a,z,1,()=>['录像里漏掉的一秒',[prefix,x+'上次有'+assist+'次助攻。录像从他出球的一刻开始。',say(a,'往前倒一秒。'),say(z,'想看你怎么抬头观察的？'),say(a,'我想知道当时身后有没有人。那一脚我是真没敢回头。')],0]);
    const waiting=ids.find(i=>C.role(i)===C.role(a)&&!rows.some(([v])=>v===i));
    if(waiting)offer('standin',waiting,a,1,()=>['这次我演谁',[prefix,N(waiting)+'上次没出场，助教让他在分组时模仿对手。',say(waiting,'我能先问清楚吗？这是在帮他备战，还是我自己也有机会？'),say(a,rel(a,waiting)>0?'咱俩轮流来，我也想知道你看到了什么。':'这话你得问教练。')],0]);
    if(keeper&&a!==keeper&&C.role(a)===1&&film.ga===0)offer('sound',keeper,a,1,()=>['零封的原声',[prefix,x+'请助教打开原声，想听上回站位是谁喊的。',say(keeper,'算了吧。'),say(a,'怎么了？'),say(keeper,'那场我一直叫错你的名字。')],0]);
    if(C.role(a)===1&&film.ga>=3)offer('board',a,z,1,()=>['两块磁铁',[prefix,'助教让大家把丢球前的位置摆回去。'+x+'和'+y+'把磁铁放在了同一个地方。',say(a,'你也觉得那儿缺人？'),say(z,'我以为那儿有你。')],0]);
    if(film.gf===0&&C.role(a)===3)offer('blank',a,z,1,()=>['从没拿到球的人看起',[prefix,'上次没进球，'+x+'要看自己跑到位却没接到球的片段。',say(z,'你把时间报给我。'),say(a,'先暂停。你看，这一脚再晚半秒，我就越位了。')],0]);
   }
  }
 }
 if(q.recovery&&prev.length){
  const game=b.games.at(-1);
  if(game&&game.date===q.before?.day){
   const rival=F.clubs[game.op];
   for(const [a,g,as] of prev){
    if(!ids.includes(a))continue;
    const h=F.record[a],x=N(a),p=b.people[a];
    const z=prev.find(([i])=>i!==a&&ids.includes(i))?.[0];if(!z)continue;
    const y=N(z);
    if(h.now.played===1&&q.d>21)offer('firstShift',a,z,1,()=>['终于能拿走的背心',['昨天对'+rival+'是'+x+'本季第一次出场。队务催着回收热身背心。',say(a,'能不能给我留这件？'),say(z,'比赛球衣不留，留背心？'),say(a,'这件穿的时间更长。')],0]);
    if(g&&h.lastScoringGap>=4)offer('drought',a,z,2,()=>['那张纸终于撕了',[x+'连续'+h.lastScoringGap+'次出场没进球，昨天对'+rival+'终于进了。'+y+'撕下了柜门里的纸。',say(a,'你替我记着呢？'),say(z,'我记的是哪几句话不能再拿来安慰你。')],0]);
    if(g&&as)offer('both',a,z,1,()=>['两个文件夹',['昨天对'+rival+'，'+x+'进了'+g+'球，还有'+as+'次助攻。今天助教让他挑一段给队友复盘。',say(z,'先讲助攻吧。'),say(a,'怎么不讲进球？'),say(z,'进球那段，你从更衣室到大巴已经讲三遍了。')],0]);
    if(p.matches>0&&p.matches%25===0)offer('round',a,z,2,()=>['数字印在哪里',['昨天对'+rival+'后，'+x+'在球队的出场记录到了'+p.matches+'场。'+y+'提议送他一件印着数字的球衣。',say(a,'印背后吧。印前面的话，下次合影他们又要举我当比分牌。')],0]);
    if(game.ga===0&&C.role(a)===0)offer('kit',a,z,1,()=>['不许洗的手套',['昨天零封了'+rival+'，'+x+'打算下一场照旧用这副手套。',say(z,'用哪副都行。你先从我包里拿出去。'),say(a,'我说要接着用，没说不洗。')],0]);
    if(h.streak>=6&&C.role(a)!==0)offer('steps',a,z,1,()=>['恢复日的最后一段路',[x+'连续踢了'+h.streak+'场。队医让他今天少走些路。',say(z,'怎么停在这里了？'),say(a,'我在等电梯。昨天跑了一整场，今天就不跟楼梯较劲了。')],0]);
    if(game.kind==='cup'&&game.gf===game.ga)offer('pens',a,z,2,()=>['没敢看完的点球',['昨天对'+rival+'的杯赛踢到了点球大战。'+x+'今天才把录像看完。',say(a,'我当时背过身去，靠听看台的声音猜。'),say(z,'猜得准吗？'),say(a,'不知道，两边的球迷都坐我后面。')],0]);
   }
  }
 }
 const best=weight(options,v=>v.score);
 if(!best)return;
 const {a,z,create,tag}=best,[title,lines,effect]=create();
 const key='moment/'+tag;
 remember('moment',tag);mark(C,key,a,z);
 const audit={mode:'squad',a,z,shape:key,base:title,op:q.training?q.after?.op:undefined};
 D.briefs.push(audit);
 return {a,b:z,key,family:'short',title,recall:'',lines,choices:[],effects0:effect?[[a,z,effect]]:[],audit,
   fixture:F.clubs[F.team],stamp:'第'+F.y+'季 · '+q.kind,date};
}
