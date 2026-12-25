import {subject,recentTopics,cost} from './story-memory.js';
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
 const spotlight=(F.rhythm||[]).slice(-4);
 const castScore=(i,k)=>rnd(k+i)*3-(spotlight.some(v=>v[2]===i)?3:0)-(D.cast.slice(-3).includes(i)?6:0)-D.cast.filter(x=>x===i).length*1.25;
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
 '第一次检票':'custody','那双退役的鞋':'custody','球衣上的草印':'gift',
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

 ['末班车','球队大巴最后两个空座','每人带一位，另两位一起叫车','chair',
   ['care','接刚下夜班的父母','他们把我小时候坐过的折叠凳都带来了。'],
   ['aim','捎上为我拍纪录片的两名摄影师','他们说要拍到我最自然的一面，现在让我重新上车三遍。'],
   ['duty','带两名错过接驳车的球童回去','他们给司机画了张地图，球场比整个城还大。'],
   ['direct','捎上两个来看球的老同学','我说全队都认识他俩。教练，等会儿麻烦您装一下。']],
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
   ['firm','请一直批评我的记者近距离看看','他每次说我站着不动。上次给我配了张照片，当然不动。']],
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
 // Only the player whose wish was selected can supply its reason.
 const explain=w=>w[2].replaceAll('“','「').replaceAll('”','」');
 const lines=[say(a,'我想'+X[1]+'。'+explain(X)),say(z,'我得'+Y[1]+'。'+explain(Y))];
 const modes=['order','error','draw','relay','claim','voteRoom','clock','relinquish','delegate','buddy'].filter(k=>last('booking/'+k)>=3);
 const mode=weight(modes.filter(k=>last('matchup/'+site+'/'+k)>=10),k=>Math.min(10,last('booking/'+k))+rnd('rule/'+k)*3);
 if(!mode)return;
 const choice=rnd('coin')<.5?a:z,second=choice===a?z:a;
 const account={
  order:N(choice)+'先登记，'+N(second)+'晚了两分钟。',
  error:'纸上写着'+N(choice)+'，手机上登记的却是'+N(second)+'。两人都收到了确认通知。',
  draw:'两人登记时间相同。'+N(choice)+'提议用抽签来决定，另一人要求当面抽。',
  relay:N(choice)+'愿意退让，却担心以后谁都能随便改他的预约。',
  claim:N(choice)+'先取得了口头同意，但'+N(second)+'拿着唯一一张盖章的凭证。',
  clock:'登记截止前，系统里只有一份申请。另一份是补交的，补交的人坚持自己发过消息。',
  relinquish:'两人争了半天，各自宣布退出。等旁人走光，两人又分别来问你还来不来得及。',
  delegate:'经办人想按实际需要挑一个，双方都担心私下决定不公平。',
  buddy:N(choice)+'替'+N(second)+'报了名，交完才想起自己也需要。两人现在争着说应该让给对方。',
  voteRoom:'两人都没预约。队友提议由更衣室投票，'+N(second)+'担心会变成比人缘。'
 }[mode];
 const descriptions={clock:'迟到的消息',relinquish:'谁也不要了',delegate:'谁来选',buddy:'你先请',order:'两份预约',error:'谁登错了名字',draw:'同一秒',relay:'谁能改预约',claim:'口头约定',voteRoom:'比人缘吗'};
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
    relay:move('volunteer','只接受双方当面确认的调整','不同意就按原预约来。'),
    claim:move('stamp','以盖章的凭证为准','由经办人向先取得口头同意的人解释。'),
    voteRoom:move('ballot','请其他队员匿名表决','当事人不投票，票数相同就暂不分配。')
  };
  choices[1]=alternative[mode];
  choices[0]=move('split','商量一下，'+split,'谈不拢就暂停这次分配。');
 }
 const audit={a,z,mode,fact:'capacity',base:'clash',shape:'clash/'+mode,official:u,motive:X[0]+'/'+Y[0],action:X[1]+' / '+Y[1]};
 const title=site+' · '+descriptions[mode];
 // A private proposal is possible before escalation. No disputed records are bypassed.
 const negotiable=['order','relay','delegate','buddy','voteRoom','relinquish'].includes(mode);
 if(negotiable&&rel(a,z)>=0&&P(a).care+P(z).care+rel(a,z)>=1){
   const open=i=>rnd('cooperate/'+site+'/'+i)<bound(.78+.06*P(i).care+.06*rel(i,i===a?z:a)-.04*P(i).firm);
   const ready=open(a)&&open(z),approval=rnd('venue/'+u)<bound(.79+.06*P(u).care);
   if(ready&&approval){
     lines.push(N(u)+'同意了两人的提议，'+split+'。');
     return {a,b:z,key:audit.action,family:'clash',participants:[u],title:site+' · 两人分着用',
       audit:{...audit,autonomous:true},lines,choices:[],recall:item+'，两人都想用。',effects0:[[a,z,1]]};
   }
 }
 remember('site',site);remember('want',X[1]);remember('want',Y[1]);mark(C,audit.shape,a,z);D.series.push(audit);
 return {a,b:z,key:audit.action,family:'clash',participants:[u],later:true,title,audit,lines,choices,
 recall:item+'，'+x+'和'+y+'都想要。'+account,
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
 const help=(o.mode!=='relay'||check(loser,.68+.09*rel(w,loser)))&&check(w,.42+.12*rel(w,loser)+.08*P(w).care);
 path.push(help?'yield':'queue');
 if(help){

  effects.push([w,loser,1]);
  lines.push(N(w)+'有优先权，却主动让了出来。'+N(loser)+'得以'+(loser===a?o.X:o.Y)+'。');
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

// A repeated constraint gets a new way out. Keep a working arrangement available,
// and retire the failed one. Never infer a prior outcome from a legacy save.
function remedyKey(mode,goal){
 if(mode==='cut'&&goal==='credit')return 'publish';
 if(mode==='schedule'&&goal==='minutes')return 'group';
 return mode;
}
const remedies={
 publish:['请剪辑师先出样片，拍到的人都同意才发布','样片只给出镜的人看。','大家看完都点了头，剪辑师交出了成片。','没收齐同意，样片没有公开。','consent'],
 group:['在下次集体练习里调换一组，先问全队意见','有一半以上的人同意才调。','全队有@人同意，下次训练给他留一组。','只有@人同意，训练分组照旧。','majority'],
 schedule:['借用午休的场地，你陪他，不用助教加班','你把自己的午休留给了他。','两个人准时碰了面，半小时全用上了。','他宁愿改天再约，也不想占你的午休。','coach'],
 cut:['你先看原片，单独给他讲，不发录像','原片留在录像室。','你把前后几秒讲给他听，他同意录像留在队里。','他坚持要自己看原片，没接受你的解释。','coach'],
 custody:['两人共同签收，少一个人就不外借','助教把签收单交给两个人。','两人一起签了字，一人领，一人还。','两人没能同时到场，东西留在了器材室。','pair'],
 rent:['请队友让出一次预约，不另外租','原预约人点头才换。','队友让出了一次预约，没花租金。','队友自己也要用，预约没动。','pair'],
 minutes:['由球员自己写申请，你只负责递交','你把笔交给了他。','他交来一页亲笔申请，俱乐部正式收件。','他写了两行，又把纸揉了。申请没有递交。','solo'],
 consent:['只在现场查阅，不能复制带走','两人都点头才打开原件。','两人看完就把材料还了，没人留副本。','另一位当事人不同意，材料没打开。','pair'],
 service:['你去问餐厅能否只借地方，大家自带吃的','餐厅只需要留门。','餐厅答应了。桌上有六份炒饭，没一双筷子。','餐厅打烊后不能留人，聚餐没办成。','staff'],
 bill:['先问大家愿不愿意平摊，没人垫钱','报名时说清每人要出多少钱。','一共@人愿意平摊，凑成了一桌。','只有@人报名，没凑够一桌，照常吃队餐。','table'],
 exception:['让队友联署，过半才转交董事会','先收签名，再谈破例。','全队有@人签了名，董事会同意受理。','只有@人愿意签字，没过半，照旧办理。','majority'],
 vote:['只问愿意先试的人，凑够半队才开小组','不参加的人照旧。','@人报名，先在这几个人中试行。','只凑到@人，试行计划取消。','half'],
 pledge:['改押全队下场赢球，没上场也算','先问本人愿不愿意改赌约。','','','wager'],
 swap:['请助教另排一次练习，保留原预约','原来的名额不动。','助教另排了时间，两个人都练上了。','助教没能加开一组，预约照旧。','staff']
};
function reopen(C,mode,old,a,z,u,lines,choices,goal){
 mode=remedyKey(mode,goal);
 if(!old||typeof old.ok!=='boolean'||!remedies[mode]||C.F.y-old.y>7)return;
 const [label,receipt,,,method]=remedies[mode];
 const partner=method==='pair'?(z===u?C.side(a,'ally'):z):null;
 if(method==='pair'&&!partner)return;
 const slot=choices.findIndex(v=>v.code===old.code);
 if(slot===-1)return;
 lines.push('上回选的“'+old.choice+'”'+(old.ok?'管用。':'没办成。'));
 choices[old.ok?1-slot:slot]=move('reopen',partner?label.replace('队友',C.name(partner)).replace('两人',C.name(a)+'和'+C.name(partner)):label,receipt);
 return partner;
}
function settleRemedy(C,o,m,roll,change,tell){
 const {a,official:u,partner:i,mode}=o,{F,rel,P,name:N,ids}=C;
 const [,,yes,no,method]=remedies[remedyKey(mode,o.motive)];
 const person=method==='staff'?u:method==='pair'?i:a;
 if(method==='pair'&&!ids.includes(i)){tell('另一名球员没能到场，原安排不变。');return false}
 const accept=j=>roll('agree/'+j,.54+.07*rel(j,F.coach)+(j===a?0:.08*rel(j,a))+.06*P(j).care-.03*P(j).firm);
 let ok,n=0;
 if(method==='consent'){
  ok=accept(a)&&roll('release',.67+.05*P(u).care+.05*rel(u,F.coach));
  if(ok)change(a,u,1);
 }else if(['majority','half','table'].includes(method)){
  const supporters=ids.filter(j=>j===a||accept(j));n=supporters.length;
  ok=method==='table'?n>=6:method==='half'?n*2>=ids.length:n*2>ids.length;
  if(ok){const supporter=supporters.find(j=>j!==a);if(supporter){tell(N(supporter)+'第一个响应。');change(a,supporter,1)}}
 }else if(method==='wager'){
  if(!accept(a)){tell(N(a)+'不想改赌约，这次作罢。');return false}
  ok=m.g[0]>m.g[1]||m.g[0]===m.g[1]&&m.pen===o.team;
  tell(N(a)+'同意改押全队胜负。'+(ok?'球队赢了。':'球队没赢，约定取消。'));return ok;
 }else{
  ok=accept(person);
  if(ok)change(a,person===a?F.coach:person,1);
 }
 tell((ok?yes:no).replace('@',n));return ok;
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
   const score=f.urgency+need-((['gift','auction','tag','custody'].includes(r.id))?11:6)*cost(F.topics,subject({family:'request',audit:{mode:r.id}}),25)+P(u)[r.trait]*.48+equity-recency+rnd(p.id+r.id)*3.2;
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

 const conflict=rel(a,z)<0;
 if(f.who)line(z,p.id==='签收簿'?'行，借给谁、什么时候还，咱俩都签字。':'我也想换柜子，省得每天都得错开时间来。');
 switch(mode){
 case 'audio':{
  const from=z,near=N(from);
  lines.push(j+'找到了当天的录音，里面还录进了队友'+near+'和家人通话的声音。');
  line(from,'先把我跟我妈说我在队里当队长那段剪掉。她一直信着呢。');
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
  line(a,p.id==='走丢的洗衣袋'?'要不先画一张试试？我只要队友能认出来就行。':'我只要一份，手写也行。');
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
  lines.push(x+'请球迷会帮忙传话。');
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
  pick('trade','请两人协商先后顺序','未达成一致前，保留原预约。');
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

 const partner=reopen(C,mode,precedent,a,z,u,lines,choices,p.goal);
 const audit={mode,base:'request',shape:'request/'+mode,a,z,official:u,fact:f.k,motive:p.goal,action:p.id,source:f.source};
 const key='request/'+p.id;
 remember('core',mode);remember('ask',p.id);remember('lead',f.k);
 if(f.source)remember(f.k,f.source+'-'+a);
 if(f.k==='grudge')for(const v of D.log)if(v.loser===a&&v.winner===z)v.spent=true;
 D.series.push(audit);mark(C,key,a,z);
 if(rnd('order')<.5)choices.reverse();
 return {a,b:z,participants:partner&&partner!==z?[u,partner]:[u],title:p.id,recall:['regular','age','record'].includes(f.k)?'':f.text,lines,choices,key,family:'request',later:true,audit,
  plan:{...audit,inStock,partner,precedent:choices.some(v=>v.code==='reopen')&&precedent?.ok?precedent.code:undefined,predicate,reminder:x+'当时说：“'+p.ask+'”'}};
}

// Close the specific request. A signature, a vote or an appointment alone
// is not proof of delivery, so an intermediate step is described as such.
const deliverables={
 '选秀那一页':['球探把当年的评语交给了@。他翻到最后，圈出了“性子急”三个字。','@没能看到当年的球探评语。'],
 '最后一班车':['现在大巴发车时间写在更衣室门口。@洗头之前总要过去看一眼。','司机还是得挨个儿催人上车。'],
 '我有名字':['@领到了写着全名的柜门贴。','柜门上仍然只贴着号码。'],
 '替我介绍一下':['@站到队友面前，从自己的名字开始讲起。'],
 '耳机公约':['回程大巴上终于安静了。@第一次听见后排有人打呼噜。'],
 '一顿清净饭':['@在餐桌上立了块牌子，上面写着“今天不聊球”。'],
 '免打扰的座位':['@终于睡到了终点站。'],
 '给腿留个位置':['那两箱饮料挪进了行李舱，@终于能把腿伸直了。'],
 '出勤奖':['@把盖过章的出场记录拍给了家里人。'],
 '白纸黑字':['@收好自己那份谈话记录。上面只写了双方说过的话，没有新的出场承诺。'],
 '两把钥匙':['队务给@换了柜子。'],
 '签收簿':['两人今后借用对方的东西都要签字。'],
 '球星卡上的身高':['官网上的身高改成了最近一次体检的数字。'],
 '最后一传也有份':['球上给助攻队员留了一整块空白。'],
 '另一只脚':['@拿到弹力绳，先练了平时不常用的那只脚。'],
 '散场之后':['这回@做完恢复回来，饭还是热的。'],
 '给传球人的茶':['@照着助攻名单发出了邀请。'],
 '门后那台机器':['@在录像里看清了自己移动的第一步。'],
 '门将的洗衣袋':['@把那件零封的球衣单独收进了包里。'],
 '我要踢对面':['@终于轮到带队模仿下一个对手的打法。'],
 '借我一件背心':['队内对抗赛，@分到了主力组。'],
 '第一次检票':['@把那张名单装进了透明文件袋。'],
 '球衣上的草印':['小球迷收到球衣，特意问@能不能把草印也一起留着。'],
 '没穿脏的球衣':['@亲自把干净的球衣送到了球迷手里。'],
 '被盯上的靠枕':['@抱着靠枕上了车。']
};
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

 const roll=(tag,p)=>{
  const prob=bound(p),yes=rnd('pay/'+o.id+'/'+tag)<prob;
  chances.push([tag,Math.round(prob*100),yes]);return yes;
 };
 let ok;
 if(k==='reopen'){
  ok=settleRemedy(C,o,m,roll,change,tell);
 }else if(k==='play'){
  const row=m.us.find(l=>l[0]===a);
  if(!row){tell(N(a)+'没有出场，按约作废。');path.push('absent');return done()}
  ok=o.predicate==='guard'?m.g[1]===0:o.predicate==='assist'?row[2]>0:row[1]>0;
  tell(N(a)+(o.predicate==='guard'?'出场守门，球队丢了'+m.g[1]+'球。':'本场进球'+row[1]+'个，助攻'+row[2]+'次。'));
 }else if(k==='poll'){
  const count=C.ids.reduce((n,i)=>n+Number(i===a||roll('vote/'+i,.45+R(i,a)+P(i).care*.055)),0);
  ok=count>C.ids.length/2;
  tell(C.ids.length+'人中有'+count+'票赞成。'+(ok?'通过，开始试行。':'没过半，原安排不动。'));
 }else{
  const chance=.59+(o.precedent?(o.precedent===k?.07:-.04):0)+R(who,F.coach)+(who!==a?R(who,a):0)+P(who).care*.06+P(who).duty*.04;
  ok=k==='list'?o.inStock:roll(k,chance);
  if(k!=='gift'){
   const ending=decisions[k][ok?0:1];
   C.remember('ending',k+ok);
   const subject=deliverables[action];
   if(!ok||!subject||!['help','limit','box','lunch','owner','personal','shared','pair','solo'].includes(k))tell(ending);
   if(subject&&ok&&!['talk','paper','expert','peer','normal','veto','first','same'].includes(k))tell(subject[0].replaceAll('@',N(a)));
   if(subject&&!ok&&subject[1])tell(subject[1].replaceAll('@',N(a)));
  }
 }
 if(mode==='pledge'){
  if(k==='gift')tell(N(a)+(ok?'决定不看成绩，照样兑现。':'不愿改成无条件承诺，约定取消。'));
  if(ok)tell(({'进球才开张':'蛋糕端上桌，厨师问了一句：“这回可以写日期了吧？”','零封才下锅':'后防线吃上了他做的宵夜。队友坚持门将的双手还是只适合戴手套。','再来一个':'球迷会收到那双鞋，又打来电话确认左右脚是不是同一个尺码。','再喂一脚':'传球课开讲了。第一排小球员问：“接球的人踢飞了，也算你教得不好吗？”'})[action]);
  else if(k==='play')tell('没有达到约定的条件，这次不用兑现。');
 }
 D.rulings[mode].ok=ok;
 path.push(ok?'accepted':'refused');
 // Resolve the relationship with the person who made (or refused) a concession.
 if(who===z&&z!==u&&ok&&['replace','help','trade','yield','pair','once','joint','split'].includes(k)){
  change(a,z,1);
 }else if(who===z&&z!==u&&!ok&&['split','joint'].includes(k)&&P(a).firm>0){
  tell(N(a)+'埋怨'+N(z)+'没按说好的办。');change(a,z,-1);
 }else if(ok&&who===u&&['pilot','list','private','staff','sample','shared','lunch','box','plain','redact'].includes(k)){
  change(a,u,1);
 }else if(ok&&['sign','one','solo'].includes(k)){
  change(a,F.coach,1);
 }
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

 const pay=(i,against,plural=false)=>{
   const n=i===f?'你':N(i);
   if(i!==f&&!plural&&against!==f&&P(i).firm>0&&attempt('bargain',.20+.09*P(i).firm+.06*rel(i,against))){
    if(willing(against,i,'letOff',-.12)){
     tell(n+'去跟'+N(against)+'解释了情况。对方同意这次免了“'+p.do+'”。');
     adjust(i,against,1);return;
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
    adjust(a,first,1);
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
    if(k===h){adjust(a,k,1);act(h,'行，这次就照这个办。')}
    else pay(a,z);
   }
 }else if(rule==='back'||rule==='double'){
  award(a);
  if(pass){act(z,rule==='double'?'以后咱俩再一起担保，记得让我先看一眼赌注。':'我这回是一个人替你扛的。记住啊。');adjust(a,z,1)}
  else if(rule==='back'){pay(z,a);adjust(a,z,1)}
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
 ['签名照标错了价','一摞自己的签名照','上面有两张把名字签错了','队友开价三块，还问包不包邮'],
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
 ['录节目','参加一档蒙面唱歌节目','导演担心球迷听口音就能认出人来','节目组让他从进门起就别开口'],
 ['冒名上课','回学校给孩子们上体育课','老师要求这次别再和孩子们计较比分','校工特意换了小一号的球门'],
 ['直播拍卖','帮球迷会主持一场慈善拍卖','底价最低的一件是教练签名的围巾','拍卖师问能不能把底价保密'],
 ['戏份很重','去本地剧组客串守门员','要求是面对点球纹丝不动','导演把这一幕叫作内心戏'],
 ['脱口秀','去讲一场开放麦','节目单把主教练写成了创作素材','第一排已经被球队工作人员包了'],
 ['家长日','替亲戚去参加亲子运动会','学校正在研究职业球员要不要让三秒','拔河那组抢先报了他的名字']
];
// A prop is not a cause. In particular a raffle and a resale both turn
// into a fight over who had permission to dispose of somebody else's things.
export const disputeClass=mode=>({
 flip:'disposal',loan:'disposal',public:'disposal',fake:'disposal',
 price:'trade',replica:'trade',rights:'trade',
 hide:'lost',customs:'inventory',lucky:'ritual'
})[mode];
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
  mode=weight(['double','cover','invite','argue'].filter(v=>v==='cover'?['生日派对','抢人大战','社区评委','直播拍卖'].includes(event):v==='invite'?!['婚宴','同学聚会','录节目','家长日'].includes(event):true),g=>
    rnd('v'+g)*2+(g==='cover'?B.care*.4+bond*.25:g==='argue'?B.firm*.32-bond*.3:g==='double'?B.direct*.4:P(u).aim*.4)-(C.last('mode/'+g)<10?20:0));
  lines.push(note+'。'+extra+'。');
  if(mode==='double'){
   lines.push(say(z,'咱俩先拍，我叫车送你过去。'));
   offer('dash','拍完第一张就让两人走',j+'把两人排在第一组，车在门外等。');
  }else if(mode==='invite'){
   lines.push(j+'提议，干脆带上摄影师一起去，把花絮也拍了。',say(z,'这就从请假变成出差了？'));
   offer('film','让主办人决定接不接受摄影师','你让'+y+'去跟主办人谈，谈不成仍以球队安排为先。');
  }else if(mode==='argue'){
   lines.push(say(z,'他能请假，我下次是不是也能走？'),j+'问能不能给所有人一个准话。');
   offer('equal','请摄影师另约全队拍摄时间',j+'去问摄影师能不能把合影改期。');
  }else{
   lines.push(say(z,'我替你去，他们肯吗？'));
   offer('sub','让'+y+'代为出席活动','先让主办人确认换人，'+x+'照常拍照。');
  }
  if(goal==='compromise'||rnd('backup')<.5)
   offer('reschedule','替他向主办人申请改时间','你让'+j+'出面协调，没谈妥就优先拍照。');
  else offer('excuse','准假，另约他单独补拍','球队这边批了假，拍摄方那边由你解释。');
 }else{
  const [title0,thing,marking,gag]=take(things,'object',v=>v[0],11);
  item={thing,marking,gag};title=title0;
  goal=weight(['show','keep','share','sell'],g=>rnd('a'+g)*2+({show:A.direct,keep:A.firm,share:A.care,sell:A.aim}[g])*.43);
  const why={show:'打算在下一次球迷见面会上拿出来显摆',keep:'特意叮嘱别人别碰',share:'想抽奖送给一名球迷',sell:'打算拿去拍卖'}[goal];
  recall=x+'带来'+thing+'，'+why+'。';
  const candidate=[
   ['replica',B.aim*.34+B.direct*.2],['price',B.firm*.21+A.direct*.12,goal==='sell'],
   ['rights',B.care*.2+P(u).aim*.24],['customs',B.duty*.35],['lucky',-B.duty*.3,goal!=='sell'],
   ['loan',B.care*.2+bond*.2],['flip',B.aim*.37,goal!=='sell'],['fake',B.direct*.32],['public',B.direct*.3+P(u).care*.2,goal!=='share'],['hide',-bond*.4+B.firm*.28]
  ];
  if(F.agreements?.some(e=>e.agreed==='property'&&[a,z].includes(e.a)&&[a,z].includes(e.b)))return;
  const perishables=['谁订的蛋糕','不要碰那个箱子'].includes(title0);
  // Avoid a transaction incompatible with the current owner's purpose.
  const fits=id=>{
   if(C.last('dispute/'+disputeClass(id))<10)return false;
   if(perishables&&['loan','hide','customs','lucky'].includes(id))return false;
   if(id==='rights')return goal==='show'&&title0==='私人珍藏';
   if(id==='replica')return goal==='show'&&B.aim>0;
   if(id==='hide')return B.direct>0&&bond>=0;
   if(id==='customs')return goal!=='share'&&goal!=='sell';
   if(id==='loan')return bond>=0&&['玉米大炮','老收音机','桌上德比','收音机的秘密','黑胶唱片','客场神器','大巴专座','战术板的背面'].includes(title0);
   if(id==='flip'||id==='public'||id==='fake')return goal!=='share'&&goal!=='sell';
   return true;
  };
  const fresh=candidate.filter(v=>v[2]!==false&&C.last('mode/'+v[0])>=10&&fits(v[0]));
  if(!fresh.length)return;
  mode=weight(fresh,([g,t])=>rnd('mode'+g)*1.8+t-5*cost(F.topics,subject({family:'object',audit:{mode:g}}),38))[0];
  remember('dispute',disputeClass(mode));
  remember('object',title0);
  title=({flip:'谁把它挂上网了',loan:'还没开口就借走了',fake:'抽奖截图',public:'已经写进了奖品清单',hide:'寄到客队去了',price:'起拍价还是一口价',customs:'捐赠箱上的名字',replica:'谁收了订金',rights:'谁先拆的箱子',lucky:'只借一场'})[mode]||title0;
  if(mode==='customs')item.movedBy=rnd('custody/'+a+'/'+z)<bound(.44+.08*A.duty)?z:a;
  if(mode==='replica'){
   lines.push(y+'拍了照，把照片做成了一套贴纸，已经收了第一笔订金。',say(a,'他还把我名字也印上去了。这生意到底算谁的？'));
   offer('license','让两人谈分成，谈不拢就退订','你要求先把订金封存。两个人得坐到一起谈。');
  }else if(mode==='price'){
   lines.push(y+'没问过物主，就在群里发了一口价。'+w+'当场把钱转了过来。',say(a,'我写的是起拍价！'));
   offer('price','问'+w+'能否接受物主的报价','你退回了那笔零钱，把物主的真实要价告诉了他。');
  }else if(mode==='rights'){
   lines.push(y+'请'+w+'来拍了段开箱视频。',say(a,'我自己还没发过照片，他倒先给全网看完了。'),j+'已经接到了赞助商的合作邀请。');
   offer('edit','由物主决定视频去留和是否接广告','原视频暂时下架。'+x+'亲自跟赞助商谈条件。');
  }else if(mode==='customs'){
   lines.push(y+'清点捐赠品时，给它贴了张“俱乐部资产”的标签。',say(a,'谁说我要捐了？'),say(z,'那是谁放进捐赠箱的？'));
   offer('proof','请'+j+'调出入库录像','你让双方都先别动东西，看是谁把它放过去的。');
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

 const social=.09*rel(a,z)+.05*P(z).care;
 if(o.family==='visit'){
  let ok=false,player=a;
  if(k==='dash'){
    ok=tryFor('traffic',.59+social+.04*P(z).duty);
    if(ok){tell(y+'提前叫好了车。拍完第一张，两人就赶上了活动。');friend(a,z,1)}
    else {tell('第一张照片里，'+x+'闭着眼。等到摄影师满意，活动已经散了。');speak(z,'第一次见有人闭着眼都能把路堵死。')}
  }else if(k==='film'){
    ok=tryFor('host',.49+.06*P(u).direct+social);
    if(ok){tell('主办人同意了，'+j+'带着摄影师一起赶到。');friend(a,u,1)}
    else tell('主办人听说还有摄影师，婉拒了。'+x+'留下来拍合照。');
  }else if(k==='sub'){
    ok=tryFor('standin',.58+social+.05*P(z).direct);player=z;
    if(ok){tell(y+'代替'+x+'去了现场，'+x+'留在队里拍照。');friend(a,z,1)}
    else {tell('主办人只肯等'+x+'本人。'+y+'刚换好衣服就被叫了回来。两人都留下拍照。');if(P(z).firm>0)friend(z,f,-1)}
  }else if(k==='reschedule'||k==='equal'){
    const contact=k==='equal'?'摄影师':'主办人';
    ok=tryFor('schedule',.54+.05*P(u).care+.05*rel(a,u));
    tell(ok?contact+'愿意另约时间，'+x+'两头都没耽误。':contact+'没能改期。'+x+'留队拍照，亲自打电话向活动那边道歉。');
    if(ok)friend(a,u,1);
  }else{
    ok=true;tell(x+'获准离开。');
    if(tryFor('edit',.56+.07*P(u).care))tell('摄影师把补拍的人像放进了合照。他站在最后一排，个头比门将高出半米。');
    else{tell('摄影师抽不出时间补拍，'+j+'只好把合照改成了半身拼图。');friend(u,f,-1)}
    if(mode==='argue')friend(z,f,-1);
  }
  if(ok){
   const tag=sides[item.event];
   if(k!=='excuse')tell(N(player)+'回来的时候，'+tag);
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
    tell(mix?'录像里，'+y+'为了腾地方，把东西搬进了捐赠区。随后他自己来贴了标签。':'录像里，'+x+'亲手把东西放进了捐赠箱。'+y+'按了回放。');
    tell(mix?'俱乐部改了登记，把东西还给了'+x+'。':x+'拿回东西，向'+y+'道了歉。');friend(a,z,mix?-1:1);path.push(mix?'labeler':'owner');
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
  else {friend(a,z,-1);speak(a,mode==='hide'?'下场别坐我旁边，我今天不想再听你解释了。':mode==='loan'?'下回往外借之前，能不能先问问我？':'要不是我今天发现了，你打算什么时候告诉我？')}
  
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
 helping:[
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
const warm=[
 ['提前站起来','在比赛录像里找到一帧画面。球还没到他脚下，替补席上的队友已经站起来等着庆祝了。','他没要进球集锦，只把这一帧存在了手机里。'],
 ['多印一张','发现球场的工作人员每天偷偷多印一张出场名单，便去问了原因。','他把一份调成大字，分两张纸打，送给门口卖水的大爷。大爷每次都得拿放大镜看首发。'],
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
  const grounded=(!D.briefs.some(v=>v.mode==='squad')||rnd('ground')<.30||['boast','prop','helping','rule','match'].filter(g=>cost(F.topics,g,20)).length>=3)&&squadMoment(C);
  if(grounded)return grounded;
  if(!F.schedule.training&&!F.schedule.free)return grounded||squadMoment(C);
 }
 const a=weight(ids.filter(i=>!D.briefs.some(v=>v.a===i)),i=>castScore(i,'daily'))||weight(ids,i=>castScore(i,'extra'));
 const x=N(a),ego=P(a);
 const off=F.schedule?.free;
 const safeRows=(g)=>daily[g].filter(([title])=>{
  if(C.last('daily/'+title)<10)return false;
  if(['假期计划','脚法大赛','睡眠冠军','行李互助','看店十分钟','借条毛巾'].includes(title))return false;
  if(g==='helping')return off?['帮忙遛狗','代买礼物','拼车','代收快递','签名任务','陪练'].includes(title):['签名任务','门票谁拿'].includes(title);
  if(off)return ['口音鉴定','超强记忆','数学天才','外语天赋','签错地方','现场换人','照片出错','旧报纸','天气预报'].includes(title);
  return true;
 });
 const pool=Object.keys(daily).filter(g=>g!=='sale'&&safeRows(g).length&&(!off||['prop','helping','boast'].includes(g)));
 if(!pool.length)return squadMoment(C)||(!off&&!D.briefs.some(v=>v.mode==='game')?festival(C,a,side(a,'ally')):null);
 const styles={match:ego.firm,boast:ego.direct,sale:ego.aim,rule:ego.duty,prop:0,helping:ego.care};
 let mode=weight(pool,g=>rnd('short'+g)*2.1+Math.min(10,Math.max(...safeRows(g).map(v=>C.last('daily/'+v[0]))))*5+styles[g]*.42-12*cost(F.topics,g,24)-(F.rhythm||[]).filter(v=>v[1]===g).length*1.1-D.briefs.filter(v=>v.mode===g).length*3-(D.briefs.at(-1)?.mode===g?5:0));
 const z=side(a,mode==='helping'?'ally':mode==='match'?'rival':'joker'),y=N(z),Z=P(z);
 if(!off&&D.briefs.at(-1)?.mode!=='game'&&D.briefs.filter(v=>v.mode==='game').length<1&&(
    rnd('game')<.13||Math.max(...daily[mode].map(v=>C.last('daily/'+v[0])))<10))return festival(C,a,z);
 const options=warm.filter(([s],i)=>C.last('daily/'+s)>=10&&(i!==0||b.inYear?.[a]?.g)&&(i!==2||b.people[a]?.apps.includes(false)));
 if(F.allowWarm!==false&&!off&&!D.warm&&rnd('warm')<.052&&options.length){mode='warm';D.warm++}
 const [title,l1,l2]=take(mode==='warm'?options:safeRows(mode),'daily',v=>v[0],10);
 remember('daily',title);
 const key='brief/'+title;
 const lines=[],effects=[];
 let reaction='',choice=[];
 if(mode==='warm')lines.push(x+l1,l2);
 else{
  const mix=Z.care+rel(a,z)-Z.firm;
  // Only give a witness an action that fits the activity. A short scene
  // can end on the discovery itself; it does not need a stock wisecrack.
  if(mode==='helping'){
   const help=mix>0;
   lines.push(x+'请队友'+y+l1+'。',y+'到了才发现，等着他的是'+l2+'。');
   if(help){
    const quip={'代收快递':'你先别挂电话，告诉我跑步机是送到几楼的。','帮忙遛狗':'你把路线发我吧。遛完这两条，我今天的训练量应该够了。','门票谁拿':'我来排。你去找两把椅子。这点儿活站着怕是干不完。','签名任务':'把笔留下。一支肯定不够。','拼车':'行。你跟它商量一下，谁坐后排中间。','陪练':'我叫两个队友来吧。总不能让孩子们踢十一打一。','代买礼物':'我陪你挑，地址你自己填。'}[title];
    lines.push(quip?say(z,quip):y+'留下来一起干完了。');effects.push([a,z,1])}
   else lines.push(y+'给'+x+'打了个电话，让他赶紧过来一起干。');
  }else if(mode==='match'){
   lines.push(x+'和'+y+'闲着没事，'+l1+'。',l2+'。');
  }else if(mode==='rule'){
   lines.push(x+'提议，'+l1+'。',l2+'。');
  }else if(mode==='boast'){
   lines.push(x+'跟'+y+'夸下海口，说'+l1+'。',l2+'。');
  }else lines.push(x+l1+'。',l2+'。');
 }
 const shape=mode+'/'+title+'/'+reaction;
 const audit={mode,a,z,shape,base:title};
 D.briefs.push(audit);mark(C,key,a,z);
 return {a,b:['warm','prop','rule'].includes(mode)?null:z,key,family:'short',title,recall:'',lines,choices:choice,effects0:effects,audit,
    fixture:F.clubs[F.team],stamp:'第'+F.y+'季 · 场外',date};
}


export function produce(b,F,m,fixture,stamp){
 const C=room(b,F,m.date),{D}=C;
 const o=b.pending;
 if(o){
  b.pending=null;
  // Resolve a commitment made on the previous version without transferring
  // work, adding a future obligation, or changing anyone's selection.
  if(o.family==='favor'||o.family==='network'){
   const k=o.policy,x=C.name(o.a),t=o.cast?.at(-1)||o.z;
   const ids=k==='boss'?[F.coach]:k==='together'?[o.z,t]:k==='share'?[o.a,o.z]:k==='pass'?[o.h]:k==='request'?[o.z]:k==='confirm'?[t]:[];
   const volunteers=[...new Set(ids)].filter(Boolean);
   const consent=volunteers.length&&volunteers.every(i=>i===F.coach||C.ids.includes(i)&&C.rnd('legacy/'+i+o.id)<bound(.55+.09*C.rel(i,o.a)+.07*C.P(i).care));
   const approved=consent&&C.rnd('legacy/host/'+o.id)<.75;
   const names=volunteers.map(i=>i===F.coach?'你':C.name(i)).join('和');
   const text=approved?'主办方确认了名单，由'+names+'出席。':(volunteers.length?'调换没有谈成。':k==='witness'?'经调解，双方决定按原名单办。':'')+(C.ids.includes(o.a)?x+'按原定安排出席。':'原定人员已经离队，活动方自行协调。');
   return {follow:o.id,fixture,stamp,date:m.date,text,lines:[text],path:['legacy','closed'],chances:[],effects:[]};
  }
  const v=o.family==='clash'?allocate(C,o):o.family==='request'?payoff(C,o,m):o.family==='forecast'?reveal(C,o,m):o.family==='conflict'?resolve(C,o,m):settleIncident(C,o,m);
  return {follow:o.id,fixture,stamp,date:m.date,...v};
 }
 if(C.ids.length<3||m.kind!=='league'||m.r>17)return;
 if(!D.calendar||D.calendar.year!==F.y){
  const R=tag=>draw([F.seed,F.team,F.y,'window',tag].join('/'));
  const size=5+Math.floor(2*R('busy')),slack=17-(size*2-1);
  const gaps=Array(size+1).fill(0);
  for(let i=0;i<slack;i++)gaps[Math.floor(R(i)*(size+1))]++;
  let r=-1;
  D.calendar={year:F.y,days:gaps.slice(0,-1).map(g=>r+=2+g)};
  // All openers must leave at least one further game on the calendar.
  if(D.calendar.days.at(-1)>17)D.calendar.days=D.calendar.days.map(d=>d-1);
 }
 if(!D.calendar.days.includes(m.r))return;
 // Open only incidents that have time to resolve this season.
 const fresh=key=>C.last('format/'+key);
 const has=k=>D.series.some(v=>v.base===k);

 const kinds=['request'];
 if(!has('clash')&&fresh('clash')>=2)kinds.push('clash');
 if(!has('object')&&!cost(F.topics,'property',24)&&!cost(F.topics,'giveaway',24))kinds.push('object');

 if(!has('forecast')&&!cost(F.topics,'wager',22)&&(fresh('forecast')>1||C.rnd('predictYear')<.55))kinds.push('forecast');
 if(!has('visit')&&fresh('visit')>=3)kinds.push('visit');

 const score=k=>C.rnd('start'+k)*3-4*cost(F.topics,subject({family:k}),35)-(F.rhythm||[]).slice(-5).filter(v=>v[0]===k).length*.9+(k==='request'?0:1.6)+(k==='clash'?-.7:0)-(D.lastFamily===k?1:0);
 kinds.sort((a,b)=>score(b)-score(a));
 let e;
 for(const family of kinds){
  const outside=family==='visit';
  if(F.schedule&&outside&&(F.breakDay==null||F.freeIds.length<4))continue;
  const cast=outside&&F.freeIds?room(b,{...F,present:F.freeIds},m.date):C;
  e=family==='clash'?clash(C,m):family==='request'?propose(C,m):family==='forecast'?prediction(C,m):incident(cast,m,family);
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
 if(F.agreements?.some(e=>e.agreed==='prediction'&&[a,z].includes(e.a)&&[a,z].includes(e.b)))return;
 const friend=rel(a,z)>0||rel(a,z)===0&&ally;
 const u=F.assistant;
 const j=F.jobs[u]+N(u);
 const list=[];
 function add(id,belief,setup,line,cond=1){
   if(cond)list.push({id,belief,setup,line});
 }
 const idle=!m.us.some(l=>l[0]===a);
 add('bench','下一场连一分钟都踢不上','盯上了'+x+'的球鞋，想借一双','你把球鞋借我一天吧。反正你也用不上。',idle||fact.k==='promise');
 add('return','下一场会重新上场','特意替'+x+'留了一份赛前餐','你那份我替你订了。吃完上场。',idle);
 add('finish','下一场会进球','给球迷会写好了一段进球播报','我把你名字录好了。到时候可别让我白等。',role(a)!==0);
 add('zero','下一场一个球也进不了','把'+x+'庆祝进球的动作剪成了慢放','不如今天先庆祝吧。下回用得上还不知道是哪天。',role(a)!==0);
 add('pass','下一场会有助攻','提前把一条感谢词写在护腿板上','下一场你给我喂球。我万一没吃着，你就换个人喂。',role(a)>0);
 add('more','下一场进球数会超过我','提议下场和'+x+'比进球','你敢不敢跟我比进球？我押你赢。',role(a)>0&&role(z)>0);
 add('better','下一场进球数会少于我','给'+x+'看了自己的射门集锦','下场我进的球要是没超过你，我自己把这段删掉。',role(a)>0&&role(z)>0);
 add('pair','下一场会和我一起出场','在平板上排出了一套阵容','你在这儿，我在这儿。教练不这么排，真是可惜了我这块平板。');
 add('guard','下一场会出场且球队能零封','跟球迷会预订了一块零封纪念牌','我订的时候没刻日期。你争取别让我等到下赛季。',role(a)===0);
 add('win','下一场会上场，球队也会赢','在白板上圈出了'+x+'的名字','我翻完录像了。咱们现在缺的就是你。');
 add('scoreline','下场会上场，全队至少进两个球','从队务那里拿了两张进球奖励券','下场咱们起码进俩，场上肯定有你。别辜负我这两张券。');
 add('lose','就算上场也帮不了球队取胜','摇了摇头','你上不上都一样。下一场赢不了。',!friend);
 add('tie','下场要踢成平局','从包里掏出一件印着零比零的球衣','下场咱们九十分钟踢完是平局。你不信就让他们记下来。',m.g[0]===m.g[1]);
 add('safe','下场会跟球队一起零封对手','给自己的球鞋贴了两道封条','下回咱们一个都不会丢，你也得在场上出份力。',role(a)===1);
 add('pairgoal','和我下一场都会进球或助攻','把两个人的球星卡粘到了一起','下场咱俩都得有进球或者助攻。这东西分开就不灵了。',role(a)>0&&role(z)>0);
 const allowed={missing:['bench','return','pair'],dropped:['bench','return','pair'],leak:['guard','win'],clean:['guard','win'],pass:['pass','pairgoal','scoreline'],new:['pair','win','finish'],return:['pair','win','return'],striker:['finish','zero','better','more'],dry:['finish','zero','more'],nemesis:['finish','more','pairgoal'],many:['better','more','pairgoal','scoreline'],score:['finish','more','pairgoal','scoreline','zero'],first:['finish','more','pairgoal','zero']};
 const candidates=list.filter(v=>C.last('bet/'+v.id)>=10&&(allowed[fact.k]?.includes(v.id)||v.id==='safe'&&role(a)===1||v.id==='tie'&&m.g[0]===m.g[1]));
 if(!candidates.length)return;
 const t=weight(candidates,v=>rnd('bet'+v.id)*2.2+
    (friend===!['bench','zero','better'].includes(v.id)?.8:0)+(idle&&['return','bench'].includes(v.id)?.9:0));
 remember('bet',t.id);
 
 const lines=[];
 const label=(t.id==='lose'?'下一场就算'+x+'上场我们也赢不了':t.id==='tie'?'下场九十分钟是平局':x+t.belief)+'。';
 const issues=[
  ['broadcast','想把这条预测发给球迷。',P(u).aim*.32+Z.direct*.21],
  ['edit','想把它写进赛前专题，标题已经写成了“教练的决定”。',P(u).direct*.32-P(u).care*.15],
  ['agent','来找你确认，队里有人把这句玩笑当成了你的意思。',A.firm*.36-P(u).direct*.2],
  ['cabinet','提议把预测封进信封，下场踢完再拿出来。',P(u).care*.36+Z.duty*.16]
 ];
 const [mode,incident]=weight(issues.filter(([k])=>C.last('trial/'+k)>=3),([k,,t])=>rnd('issue'+k)*1.7+t+Math.min(C.last('trial/'+k),4));
 remember('trial',mode);
 // One claim, one consequence. The wager must specify the same predicate
 // the next fixture checks, including attendance and comparison ties.
 const prediction=t.id==='zero'?x+'下场会上场，但进不了球。':label;
 lines.push(y+t.setup+'。',say(z,'我猜'+prediction));
 lines.push(j+incident);
 const options=[];
 const option=(...args)=>options.push(move(...args));
 if(mode==='edit')option('correct','把标题改成“'+y+'的预测”，要求署名','你划掉了自己的名字。愿不愿意公开，由'+y+'签字。');
 else if(mode==='agent')option('witness','让两人说清楚，别把玩笑当成排阵',x+'和'+y+'知道了你的态度。'+j+'保留了原话。');
 else if(mode==='broadcast')option('authorize','两人都同意才公开，注明与教练无关','要收齐两个人的签名才能发，少一个就只在队内核对。');
 else option('seal','封好，等下一场结束再看',N(u)+'在封口处签字。下一场赛后当着两人拆开。');
 if(rnd('voiceAlt')<.57){
  option('right','让'+x+'也猜一次','你把纸条递给'+x+'。他在背面写道：“我押他'+(A.firm>0||!friend?'猜错':'猜对')+'。”');
 }else{
  option('private','只让两人私下核对结果，不对外公布','你让'+y+'把这句话写给'+x+'，赛后两个人自己对。');
 }
 if(rnd('flip')<.5)options.reverse();
 const shape=['forecast',t.id,mode].join('/');
 const arc={a,z,base:'forecast',mode,shape,fact:fact.k,official:u};
 D.series.push(arc);remember('lead',fact.k);mark(C,shape,a,z);
 if(fact.k==='grudge')for(const r of D.log)if(r.loser===a&&r.winner===z)r.spent=true;
 return {a,b:z,family:'forecast',title:({scoreline:'多领了两张券',lose:'提前放假',tie:'球衣有预言功能',safe:'封条灵不灵',pairgoal:'不能分开的两张卡',bench:'球鞋能不能外借',return:'多订的那份饭',finish:'提前录好的进球播报',zero:'提前庆祝',pass:'护腿板上的谢词',more:'我押你赢',better:'集锦留不留',pair:'平板上的首发',guard:'空着日期的奖牌',win:'所谓必胜条件'})[t.id],
  key:shape,lines,recall:['bench','return','zero'].includes(t.id)?fact.text:'',choices:options,participants:[u],later:true,audit:arc,
  plan:{a,z,official:u,mode,bet:t.id,against:A.firm>0||!friend,label:prediction.replace('我',y),shape}};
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
  lines.push('翻到背面，'+x+(correct===o.against?'没猜中。':'反倒押中了。'));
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
  more:['你下场接着猜，我挺喜欢这个结果。','下次别替我吹了，我自己来。'],
  better:['你的集锦得加长了。','我那段出场镜头，也给剪进去吧。'],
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
  if(!left&&['zero','guard','safe','finish','more','better','pass','pairgoal'].includes(t)){
   lines.push(say(a,'我连上场的机会都没有，下次能不能先猜这个？'));
  }else lines.push(say(a,barbs[t][correct?0:1]));
  path.push('reply');
  if(!harsh&&correct)effects.push([a,z,1]);
  if(harsh&&!correct&&publicClaim&&P(z).firm>0)effects.push([z,a,-1]);
 }
 if(!correct&&publicClaim&&path.includes('reply')&&left){if(typeof lines.at(-1)==='object')lines.pop();const retort=C.take([['球迷会把原话印在了下一期的竞猜券背面，标题是“上期错误示范”。'],['散场前有人举了块纸板。“麻烦你预测一下我们的对手能夺冠。”'],['球迷会给他寄来一支能擦掉的笔。'],['俱乐部官号置顶了一条留言。“下次什么时候猜？我准备反着填。”'],['主持人递来话筒。“请问您还看好哪支球队？替他们问的。”']], 'laugh',v=>v[0],5)[0];C.remember('laugh',retort);lines.push(retort)}
 return {lines,text:lines.map(v=>typeof v==='string'?v:N(v.id)+'：“'+v.text+'”').join(' '),path,effects,chances};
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
 const [title,task,unit,skill]=take(possible,'game',v=>v[0],10);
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
 lines.push('训练后，'+field.map(N).join('、')+'比'+task+'，赢家拿走'+prize+'。');
 if(results.some(t=>t.show)){
  const brag=results.find(t=>t.show);
  lines.push(N(brag.i)+'赛前说至少能拿下'+brag.bid+unit+'。');
 }
 lines.push(results.map(v=>N(v.i)+' '+v.n+unit).join('，')+'。');
 let result;
 if(disputed){
  if(P(judge).firm>0){
   result='withhold';lines.push('并列第一。'+j+'宣布择日重赛，奖品先由他保管。');
  }else{
   result='share';lines.push('并列第一。奖品怎么分，几个人还没商量好。');
  }
 }else if(obsessed&&rel(top.i,low.i)<0&&rnd('challenge')<.6){
   result='protest';lines.push(say(low.i,'我申请重赛。裁判跟他认识。'),say(judge,'我跟你也认识。'));effects.push([judge,low.i,-1]);
 }else if(P(top.i).care>1&&rel(top.i,low.i)>0){
  result='gift';lines.push(N(top.i)+'赢了，却把奖品塞给了最后一名。');effects.push([top.i,low.i,1]);
 }else{result='win';lines.push(N(top.i)+'拿了第一。')}
 if(result==='win')lines.push(tail);
 const shape='play/'+skill+'/'+result;
 const audit={mode:'game',shape,a,z,base:title,official:judge};
 D.briefs.push(audit);mark(C,title,a,z);
 return {a,b:z,key:title,title,recall:'',lines,family:'short',effects0:effects,choices:[],participants:[...field,judge],audit,fixture:F.clubs[F.team],stamp:'第'+F.y+'季 · 场外',date:C.date};
}

// Named test seam, discarded by tree shaking in the browser build.
export const directorChecks={incident,settleIncident,proposals,obstacles,compatible,room,payoff,propose};

function squadMoment(C){
 const {F,D,b,rnd,rel,P,name:N,ids,castScore,last,remember,date}=C;
 const q=F.schedule;if(!q)return;
 const plays=i=>b.inYear?.[i]?.matches||0;
 const options=[];
 const prev=F.recent||[];
 function offer(tag,a,z,weight,create){
  if(!a||!z||a===z||!ids.includes(a)||!ids.includes(z)||last('moment/'+tag)<10)return;
  options.push({tag,a,z,create,score:weight-5*cost(F.topics,subject({family:'short',key:'moment/'+tag,audit:{mode:'squad'}}),18)+.16*castScore(a,tag)+rnd(tag+a+z)});
 }


 if(q.road){
   for(const [i,j] of F.rooms){
    const [a,z]=plays(i)<plays(j)?[i,j]:[j,i];
    const x=N(a),y=N(z),opp=F.clubs[q.after.op];

    const score=F.record[a],goals=score?.prevGoals||0;

    if(plays(z)-plays(a)>=3&&plays(a)<=6)offer('roomVideo',a,z,2,()=>{
      const willing=rnd('help/'+z)<bound(.51+P(z).care*.13+.14*rel(a,z));
      const lines=['明天客战'+opp+'。'+x+'这赛季只出场了'+plays(a)+'次。他把手机推到室友'+y+'面前。',say(a,'你帮我看眼录像？训练里这个人一转身，我就跟丢了。')];
      if(willing){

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
     return ['谁拿房卡',['明天客战'+opp+'，'+x+'和'+y+'住一间。两人都以为对方拿了房卡，穿着球队拖鞋在门口站了五分钟。',say(a,'你去前台吧。'),say(z,early?'行。点名的时候你替我答到，千万别喊两声自己的名字。':'我刚问过了。前台说两张都办给你了。你手机壳里露出来的那张是什么？')],0];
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
    if(ass>=1&&C.role(z)>1)offer('freeze',a,z,1,()=>['把镜头往前倒',['昨天'+x+'有'+ass+'次助攻。恢复室里，'+y+'把进球回放暂停在传球之前。',say(z,'你出脚前在看什么？'),say(a,'看边裁。球传得挺好，我先确认一下旗子没举起来。')],0]);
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
    const mate=ids.find(i=>i!==a&&F.fit.includes(i)&&!P(i).rest);
    if(mate&&F.fit.includes(a)&&!P(a).rest){
     if(P(a).firm>0&&C.role(a)===0)offer('wall',a,mate,1.1,()=>['人墙',['练任意球，门将'+x+'把人墙往左挪了四次。',say(mate,'还往左？'),say(a,'再半步。'),say(mate,'我已经能看见隔壁场的球门了。')],0]);
     if(P(a).direct>0&&h.now.played>0)offer('mic',a,mate,1,()=>['第一个问题',[x+'练习接受采访，让'+N(mate)+'扮记者。',say(mate,'最后一个问题。'),say(a,'这么快？'),say(mate,'你刚才说了六次“最后我再补充一点”。')],0]);
     if(P(a).care>0&&C.age(a)>C.age(mate)+4)offer('pace',a,mate,1,()=>['老队员带跑',[x+'带小他'+(C.age(a)-C.age(mate))+'岁的'+N(mate)+'慢跑。',say(a,'配合一下，咱俩得保持一个速度。'),say(mate,'我已经在走了。')],0]);
    }
    const z=ids.find(i=>i!==a&&C.role(i)===0&&P(i).care>=0&&!P(i).rest);
    if(z&&C.role(a)===3&&h.dry>=3&&!P(a).rest&&F.fit.includes(a)&&F.fit.includes(z))offer('finishing',a,z,2,()=>{
     const help=rnd('finish'+z)<bound(.52+.1*P(z).care+.16*rel(a,z));
     const lines=[x+'连续'+h.dry+'次出场没进球。射门训练最后一组，他找到门将'+N(z)+'。',say(a,'最后三个球，能不能别提前动？')];
     if(help){lines.push(say(z,'行。你也答应我，别每次起脚都先看一眼要打的那个角。'))}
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
    // Match facts and temperament choose which part of the story is funny.
    if(g>=2)offer('autograph',a,z,1.3,()=>['签哪儿',['昨天对'+rival+'，'+x+'进了'+g+'个。一个小球迷今天拿着比赛用球来找他签名。',say(a,'签哪儿？'),P(a).direct>0?'孩子把球翻了一面。空白处只够写个姓。':'孩子说：“别签在气嘴上，上回一打气就没了。”'],0]);
    if(g&&C.role(a)===1)offer('bonus',a,z,2,()=>['后卫的进球奖',['后卫'+x+'昨天对'+rival+'进了球。今天他在群里问，前锋的进球奖是怎么算的。',say(z,'你先说说，零封奖分我们多少？')],0]);
    if(game.gf===0&&C.role(a)===3)offer('lost',a,z,1,()=>['哪儿都能送',['昨天对'+rival+'，球队没进球。恢复训练后，前锋'+x+'点了外卖。','骑手来电：“您在球场哪儿？”',say(a,'门前。'),say(z,'好歹今天有人能送到了。')],0]);
    if(game.gf>game.ga&&game.ga===0&&C.role(a)===0)offer('wash',a,z,2,()=>['洗不洗',['昨天对'+rival+'零封，门将'+x+'说这副手套能带来好运，不许洗。',say(z,'我尊重你的习惯。你也尊重一下我，把它拿出我的柜子。')],0]);
    if(as>1)offer('address',a,z,1.6,()=>['送到脚下',['昨天对'+rival+'，'+x+'送出'+as+'次助攻。今天他让'+y+'递瓶水。',say(z,'要脚下还是给提前量？')],0]);
    if(game.gf>=3&&g===0&&as===0&&C.role(a)>0)offer('stat',a,z,1,()=>['还有一栏',['昨天全队进了'+game.gf+'球。'+x+'翻开统计，自己进球和助攻都是零。',say(a,'这表能再加一栏吗？'),say(z,'加什么？'),say(a,P(a).firm>0?'把后卫带走的次数。':'跑过去抱进球的人，我每次都是第一个。')],0]);
    if(g&&as)offer('both',a,z,1,()=>['两个文件夹',['昨天对'+rival+'，'+x+'进了'+g+'球，还有'+as+'次助攻。今天助教让他挑一段给队友复盘。',say(z,'先讲助攻吧。'),say(a,'怎么不讲进球？'),say(z,'进球那段，你从更衣室到大巴已经讲三遍了。')],0]);
    if(p.matches>0&&p.matches%25===0)offer('round',a,z,2,()=>['数字印在哪里',['昨天对'+rival+'后，'+x+'在球队的出场记录到了'+p.matches+'场。'+y+'提议送他一件印着数字的球衣。',say(a,'印背后吧。印前面的话，下次合影他们又要举我当比分牌。')],0]);
    if(game.ga===0&&C.role(a)===0)offer('kit',a,z,1,()=>['不许洗的手套',['昨天零封了'+rival+'，'+x+'打算下一场照旧用这副手套。',say(z,'用哪副都行。你先从我包里拿出去。'),say(a,'我说要接着用，没说不洗。')],0]);
    if(h.streak>=6&&C.role(a)!==0)offer('steps',a,z,1,()=>['恢复日的最后一段路',[x+'连续踢了'+h.streak+'场。队医让他今天少走些路。',say(z,'怎么停在这里了？'),say(a,'我在等电梯。昨天刚踢完比赛，今天就不跟楼梯较劲了。')],0]);
    if(game.kind==='cup'&&game.gf===game.ga)offer('pens',a,z,2,()=>['没敢看完的点球',['昨天对'+rival+'的杯赛踢到了点球大战。'+x+'今天才把录像看完。',say(a,'我当时背过身去，靠听看台的声音猜。'),say(z,'猜得准吗？'),say(a,'不知道，两边的球迷都坐我后面。')],0]);
   }
  }
 }
 // An off-day message can be sent without gathering a second squad at
 // the training ground. The subject has to have actually been in the game.
 if((q.training||q.free||q.recovery)&&prev.length){
  const match=b.games.at(-1);
  if(match&&match.date===q.before?.day&&date-match.date<=5){
   const opponent=F.clubs[match.op];
   const score=match.gf+'比'+match.ga;
   for(const [a,g,assists] of prev){
    if(!ids.includes(a))continue;
    const x=N(a),p=P(a),h=F.record[a];if(!h)continue;
    const z=weight(ids.filter(i=>i!==a),i=>.6*rel(a,i)+rnd('chat'+a+i)+P(i).direct*.2);
    if(!z)continue;
    const y=N(z),pal=rel(a,z)>0,blunt=P(z).direct>0;
    const season=h.now.goals,played=prev.some(row=>row[0]===z);
    const message=(tag,when,title,...lines)=>{
     if(when)offer('chat-'+tag,a,z,.4,()=>[title,lines,0]);
    };
    message('mute',g&&p.direct>=0,'关掉通知',x+'对'+opponent+'进球后，发了条消息。',say(a,'看台上喊我名字的那段，谁有视频？'),say(z,'你往上翻。'),say(a,'上面九十九条都是啥？'),say(z,'你自己发的进球。'));
    message('dad',g&&C.age(a)<=23,'家长点评',x+'把自己攻破'+opponent+'球门的视频发给他爸。','他爸把画面放大，圈出了松开的鞋带。');
    message('album',g>0&&season===g,'赛季集锦',x+'把本赛季的第一个进球剪成了集锦。',say(z,'一个球剪了两分钟？'),say(a,'八个机位呢。'));
    message('angle',g>0&&played,'最佳角度',x+'发来对'+opponent+'那场的进球照片。'+y+'问能不能要张原图。',say(a,'你也在里面？'),say(z,'球门后面那排，举着围巾的是我妈。'));
    message('caption',assists>0,'谁喂的球',x+'上场有'+assists+'次助攻。赛后海报上只写了进球的人。',say(a,'就没我什么事？'),pal?y+'把照片往左扩了一点，补上了'+x+'伸出来的脚。':say(z,'你看右下角那行小字。'),...pal?[]:[say(a,'那是送餐热线。')]);
    message('gloves',C.role(a)===0&&match.ga===0,'门将的评分',x+'对'+opponent+'没丢球，赛后给自己打了十分。',say(z,'你不是说评分交给球迷吗？'),say(a,'我从小就是。'));
    message('clip',C.role(a)===0&&match.ga>=2,'关评论',x+'对'+opponent+'丢了'+match.ga+'球。手机一响，他就把评论关了。','五分钟后他又打开了。',say(a,'有个人说第二个球能扑。我得问问他怎么扑。'));
    message('bet',!played&&F.eligible?.[z]&&p.direct>0,'被拍到的替补',x+'给上场没踢的'+y+'发来一张转播截图。镜头对着替补席。',say(z,'我在打哈欠？'),say(a,'比那糟。你在给摄像师指旁边那个打哈欠的人。'));
    message('draw',match.ga===match.gf&&match.kind==='league','精准预测',x+'晒出赛前就猜中'+score+'的截图。',say(z,'敢不敢把上面几条也截进来？'),x+'默默删掉了另外十几个比分。');
    message('away',q.before.away&&p.duty>=0,'客场特产',x+'从'+opponent+'的客场回来，行李箱里塞满了当地特产。',say(z,'好吃吗？'),say(a,'没拆。刚发现是咱们基地对面那家厂做的。'));
    message('clean',match.ga===0&&C.role(a)===1,'奖励一顿',x+'说这次零封要请整条后防线吃饭。',say(z,'前锋算吗？'),say(a,'你防住谁了？'),say(z,'我在群里帮你拦住了三个想来的。'));
    message('fans',q.free&&match.gf>match.ga&&p.care>0,'球迷的挑战书',x+'收到一个小球迷的单挑邀请。',say(z,'接了？'),say(a,'接了。到场才知道他是教练，手里有两套阵容。'));
    message('family',match.gf<match.ga&&p.firm>0,'家里人都懂球',x+'正看输给'+opponent+'的录像，家里人发来了战术图。',say(z,'分析得怎么样？'),say(a,'全家都主张换人，就我妈不同意换我。'));
    message('snapshot',C.age(a)>=28&&p.aim>0,'这张能用',x+'换了张上场比赛的照片当头像。',say(z,'怎么还特意裁成这么窄？'),say(a,'再宽一点就看得出我被过了。'));
    message('post',!g&&C.role(a)===3,'差一点',x+'对'+opponent+'没进球。球迷给他发来一张把球门加宽的照片。',say(a,blunt?'你能不能别给他点赞？':'你看，还真就差这么点。'),say(z,blunt?'我以为是你发的。':'别看了，门柱都挪到角旗那儿了。'));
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
