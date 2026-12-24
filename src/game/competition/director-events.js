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
 const ids=Object.keys(squad).filter(i=>squad[i][0]===team&&people[i]&&!people[i].out);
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
 const add=(i,k,text,base,goals,who=null)=>{
  if(!ids.includes(i))return;
  const A=C.P(i);
  const urgency=base+castScore(i,'case')+rnd(k+i)*2.4-(D.series.some(v=>v.a===i)?10:0)-(D.series.some(v=>v.fact===k)?7:0)-(last('lead/'+k)<2?2.2:0);
  ns.push({i,k,text,urgency,goals,who});
 };
 for(const a of ids){
  const p=b.people[a],n=N(a),r=at(a),q=b.inYear[a],g=r?.[1]||0;
  if(!r&&p.apps.length>=3&&p.apps.slice(-3).every(v=>!v))add(a,'missing',n+'连续三场没出场。',4.8,['attention','proof','defy']);
  if(!r&&q.matches>0)add(a,'dropped',n+'本季已经踢了'+q.matches+'场，这场没上。',3,['proof','defy','freedom']);
  if(r&&p.apps.length>=3&&p.apps.slice(-3,-1).every(v=>!v))add(a,'return',n+'连着两场没上，今天终于踢上了。',5,['attention','proof','luck']);
  if(g&&p.priorDry>=4)add(a,'dry',n+'此前连续'+p.priorDry+'次出场没进球，今天打破了进球荒。',6,['luck','defy','credit']);
  if(g&&p.oldOpp?.[m.op])add(a,'nemesis',n+'又攻破了'+F.clubs[m.op]+'的球门，上回是在第'+p.oldOpp[m.op].y+'季。',5,['attention','defy','credit']);
  if(g&&p.g===g)add(a,'first',n+'今天第一次在你手下进球。',5.5,['credit','luck','attention']);
  if(g>=2)add(a,'many',n+'今天一场进了'+g+'个。',5.4,['credit','attention','luck']);
  if(g)add(a,'score',n+'今天为球队进了'+g+'球。',3.9,['attention','credit','freedom']);
  if(r?.[2])add(a,'pass',n+'今天送出了'+r[2]+'次助攻。',4.2,['credit','proof','freedom']);
  if(r&&role(a)===3&&p.dry>=4)add(a,'striker',n+'已经连续'+p.dry+'次出场没进球了。',4.9,['proof','defy','luck']);
  if(r&&role(a)===0)add(a,m.g[1]?'leak':'clean',n+'今天守门，球队'+(m.g[1]?'丢了'+m.g[1]+'球。':'一球没丢。'),4,m.g[1]?['proof','luck','defy']:['credit','luck','freedom']);
  if(r&&p.matches%25===0)add(a,'record','这是'+n+'在你手下第'+p.matches+'次出场。',7,['credit','attention','freedom']);
  if(r&&p.matches===1)add(a,'new',age(a)+'岁的'+n+'第一次为你出场。',4.5,['attention','proof','luck']);
  if(r&&q.matches>=4)add(a,'regular',n+'已经出场'+q.matches+'次，本赛季球队一共踢了'+b.games.length+'场。',2,['freedom','credit','attention']);
  if(r)add(a,'age',age(a)+'岁的'+n+'今天踢了本赛季第'+q.matches+'场比赛。',1,['freedom','proof','attention']);
 }
 for(const d of b.draft){
  const g=m.them.find(r=>r[0]===d.id)?.[1];
  if(d.y>=F.y||!g||!at(d.a))continue;
  add(d.a,'draft','第'+d.y+'季选秀时，你选了'+N(d.a)+'，同轮没选'+N(d.id)+'。今天'+N(d.id)+'替对手进了'+g+'球。',11,['defy','proof']);
 }
 for(const v of F.acts.slice(-30)){
  if(v.k==='机会'&&v.fo?.includes('教练失约')&&at(v.a))add(v.a,'promise','第'+v.y+'季，你没兑现给'+N(v.a)+'的出场承诺。今天他上场了。',7,['defy','proof']);
  if(v.k==='物品'&&v.fight&&ids.includes(v.b)&&ids.includes(v.a)&&v.a!==v.b&&C.rel(v.a,v.b)<=0)
   add(v.a,'resent','第'+v.y+'季，'+N(v.a)+'和'+N(v.b)+'曾为'+(v.item||'一件私人物品')+'动过手。两人到现在都不亲近。',6,['defy','proof'],v.b);
 }
 // A past loser can initiate a new confrontation. Retain both names and the actual action.
 for(const u of D.log.filter(v=>!v.spent&&v.y<F.y&&ids.includes(v.loser)&&ids.includes(v.winner))){
   if(C.rel(u.loser,u.winner)>0||!at(u.loser))continue;
   add(u.loser,'grudge','第'+u.y+'季，'+N(u.loser)+'输给'+N(u.winner)+'，按约'+u.penalty+'。今天两人又在更衣室碰上了。',7.7,['defy','proof'],u.winner);
 }
 return weight(ns,v=>v.urgency);
}
function contest(C,m){
 const {D,b,F,rnd,name:N,rel,P,side,role,staff,last,remember}=C;
 const fact=evidence(C,m);if(!fact)return;
 const {i:a,k}=fact,A=P(a),x=N(a);
 const motive=weight(fact.goals,g=>rnd(g+'need')*2.8+({attention:A.direct,credit:A.aim,proof:A.firm,freedom:-A.duty,defy:-A.care,luck:-A.direct}[g])*.56-(D.series.some(v=>v.motive===g)?2.4:0));
 const z=fact.who||side(a,motive==='luck'?'ally':motive==='attention'?'joker':'rival');
 if(!z)return;
 const Z=P(z),y=N(z),pair=rel(a,z);
 const actors={a,z,x,y,A,Z,pair,motive,fact};
 const claim=initiative(C,actors);
 const eligible=[
  ['challenge',Z.firm*.36-pair*.27+(motive==='proof'||motive==='defy'?1:0)],
  ['share',Z.care*.45+pair*.45+(motive==='credit'?.65:0)],
  ['hijack',Z.direct*.46+Z.aim*.38-(Z.care*.2)],
  ['veto',Z.duty*.35-Z.direct*.25+(motive==='luck'?1:0)],
  ['trade',Z.aim*.36+Z.firm*.24+(motive==='freedom'?.7:0)],
  ['tease',Z.direct*.35+pair*.22+(motive==='attention'?.6:0)]
 ].filter(([g])=>!(g==='share'&&pair<0)&&!(g==='hijack'&&pair>1));
 const response=weight(eligible,([g,v])=>v+rnd('response'+g)*2.1-(D.series.some(s=>s.response===g)?3.8:0)-(last('reaction/'+claim.kind+g)<4?2:0))[0];
 const official=weight(staff,i=>{
  const o=P(i);return rnd('judge'+i)*1.8+.26*o.firm+.18*rel(i,z)+(claim.public&&i===F.fan?.6:0)-(D.series.at(-1)?.official===i?1.5:0);
 });
 const u=N(official),job=F.jobs[official];
 const test=challenge(C,a,z,motive,claim);
 const other=stake(C,claim,actors);
 const info={...actors,official,u,job,test,claim,other,response};
 const {mode,shape,title,lines,choices,participants,helper}=playOut(C,info);
 const key=shape+'/'+claim.id+'/'+(D.serial+1);
 remember('choice',choices[1].code);
 const atRisk=['swap','stake','rescue'].includes(mode);
 if(atRisk)remember('forfeit',other.id);
 remember('test',test.kind);
 const arc={mode,fact:k,motive,a,z,response,official,shape,base:claim.kind,condition:test.kind};
 D.series.push(arc);remember('lead',k);remember('reaction',claim.kind+response);
 if(k==='grudge')for(const u of D.log)if(u.loser===a&&u.winner===z)u.spent=true;
 mark(C,key,a,z);
 return {a,b:z,key,family:'conflict',title,recall:fact.text,lines,choices,later:true,participants,
  plan:{mode,helper,a,z,official,claim,response,test,other,motive,shape,fact:k,job,pair},audit:arc};
}


// Objects have actual affordances. Only a broadcast can leak, only a shift can be delegated.
const spaces={
 screen:[
 ['大屏幕归谁','下场赛后的大屏幕','放一段自己剪的个人集锦','放一段在训练中被穿裆的慢动作','看台上的孩子齐声要求倒回去再看一遍。'],
 ['封面人物','下一期队刊的封面','登一张自己的全身照','登一张小时候缺门牙的照片','报摊把这一期摆在了最显眼的位置，连找零都用它压着。'],
 ['球迷群里的新头像','官方球迷群的头像','换成自己的证件照','换成自己睡着时的照片','群里开始有人照着头像画表情包。'],
 ['一条置顶','俱乐部账号的置顶位置','挂一段自己模仿教练的短片','挂一段自己学队歌跑调的录音','评论区最忙的人是教练本人。'],
 ['谁有资格当反面教材','下次战术课的开场五分钟','讲自己跑过的最漂亮的一条线路','讲自己比赛里最丢人的一次失误','助教把教案合上了。后排第一次有人主动记起了笔记。'],
 ['宣传片最后三秒','新宣传片的最后三秒','朝镜头眨个眼，顺便亮出自己的电话号码后四位','对着镜头用三种口音说对不起','剪辑师问能不能单独剪成预告片。'],
 ['队徽旁边的空位','球队大巴侧面那块空白','贴一张自己的巨幅照片','贴一张自己刚睡醒的照片','司机第一次发现，洗车也能引来一群人拍照。'],
 ['巨幅横幅','主看台唯一获准挂横幅的位置','挂自己的漫画肖像','挂一幅自己画的全队肖像','球迷会拿着望远镜争论了半个小时。']
 ],
 voice:[
 ['交出话筒','赛后的现场话筒','用解说腔夸自己一分钟','用美声唱完队歌','音响师说他第一次见到有人在散场后往回走。'],
 ['夜班主播','球队深夜电台的一期节目','挑出自己最喜欢的十条球迷留言亲自读','读完球迷写给自己的十条吐槽','电台电话一直占线。最先打进来的是他妈。'],
 ['电梯里也躲不掉','基地电梯里的提示音','用自己的声音给每层楼报站','用播音腔念一遍食堂菜单','好几个队友开始爬楼梯。'],
 ['醒醒，要迟到了','全队住酒店时的叫早铃','录一段自己配音的进球解说','录一段自己扮公鸡打鸣的声音','队医说，最近大家都抢在闹钟之前起床了。'],
 ['一句广告词','赞助商留给球队的广播时段','给自己的理发店师傅打广告','演一遍洗发水广告里的两个角色','赞助商没想到，球迷会打来电话索要原版录音。'],
 ['最后一首歌','回程大巴音响的最后一首歌','放一首自己录的单曲','清唱一遍童年动画片的主题曲','司机拒绝提供车载录音，理由是他也跟唱了。']
 ],
 rule:[
 ['迟到一分钟','下周的迟到处罚','让迟到的人扮成裁判给全队道歉','给每个迟到的人配一段出场音乐','从那天起，队友们提前十分钟到齐，专等最后一个人。'],
 ['大巴第一排','下一次客场的大巴座次','按鞋码大小排座','让最爱打呼噜的两个人坐一起','司机在前排默默给自己留了副耳塞。'],
 ['训练课改名','下次分组训练的队名','用自己的两个绰号给两队命名','用最近输过的两个小游戏命名','助教念到一半，决定还是发两色背心算了。'],
 ['称呼问题','明天更衣室里的称呼','让大家互相称呼对方为老板','让大家按儿时的绰号叫人','还没到中午，队务已经写了张对照表贴在门口。'],
 ['新暗号','下一次球队合影的口令','让全队齐声喊自己的名字','让全队齐声报出早餐吃了什么','摄影师没按快门，光顾着听了。'],
 ['幸运颜色','下一次出发时的着装要求','让所有人戴同一种颜色的帽子','让每个人穿两只不同颜色的袜子','门口保安数了两遍，才确认来的真是职业队。'],
 ['饭前规矩','下一次聚餐的开场规矩','让每个人先夸右边的人一句','让所有人用一句话评价自己的球技','服务员第三次来问到底能不能上菜。']
 ],
 treat:[
 ['今天谁点菜','下次全队聚餐的菜单','点一桌只有一道菜的全席','照着自己小时候的食谱点菜','队医要走了菜单，说次日称重前得先有个心理准备。'],
 ['大巴往哪开','下一次团建的目的地','带全队去密室逃脱','带全队去学插花','董事长问发票上能不能写团队战术研讨。'],
 ['午休不安静','明天午休的活动室','开一场只许用门将踢前锋的游戏比赛','办一场限时拼图大赛','最后来催大家归队的助教也没忍住，坐下玩了一局。'],
 ['空着的橱窗','俱乐部商店的一格橱窗','展出自己收藏的盗版球星卡','展出队友们小时候的手工作品','店员挂了块牌子，反复解释这批东西真的不卖。'],
 ['更衣室装修权','更衣室里新空出来的墙','画一张自己的巨幅自画像','画一张从更衣室到食堂的战术图','第二天，墙边多了个专门让人合照的脚印标记。'],
 ['那半天假','下个休息日的自愿活动','组织一场钓鱼比赛','带人去参加广场舞比赛','报名表上第一个签字的是平日最严肃的队医。']
 ],
 chore:[
 ['消失的钥匙','器材室的值日轮班','请人替自己整理一回器材','请人替自己数一回训练球','队务拿着一串钥匙站在门口等交接。'],
 ['讲战术的人','下次赛后复盘的白板记录','找人替自己抄战术图','让人替自己擦干净所有白板','助教在白板上画了一个比平时复杂三倍的角球战术。'],
 ['打包带走','下一次出发前的行李轮班','找人替自己给全队的行李称重','请人替自己贴好全队的行李签','队务认真提醒，工作人员的箱子也算在内。'],
 ['全队的咖啡','明早的咖啡轮班','让人替自己去买全队的咖啡','请人替自己把十几杯咖啡送到各屋','队医递来一张纸，光是牛奶就分了四种。'],
 ['点名册','明天早上的点名差事','请人替自己举着喇叭叫人起床','请人替自己挨个敲门叫醒队友','钥匙还没交接，走廊最远那间就挂出了请勿打扰。']
 ]
};
const prices=[
 ['学鸭子走完球员通道','走到拐角时碰上来拍广告的吉祥物。两只鸭子互相点了点头。'],
 ['穿吉祥物服去便利店买水','收银员让他摘头套核对会员，他说那就不要积分了。'],
 ['当一天队医的助理','队医先教他怎么撕胶带。练了一上午，桌腿缠好了。'],
 ['在食堂给全队打饭','他打饭的手稳得惊人，平时手抖的师傅在旁边看完了全程。'],
 ['把手机铃声换成教练的训话','下午电话响了。半个更衣室齐刷刷站了起来。'],
 ['穿正装给全队送早餐','酒店领班问他晚上能不能再来一班。'],
 ['在球迷商店当半天导购','第一个顾客就问，能不能把背后的名字洗掉再便宜点。'],
 ['给训练场的每个球打气','他抱着气筒问助教，能不能先把明天的训练改成长跑。'],
 ['给队服绣号码','他把第一件举起来看了一眼，问能不能先从一号练起。'],
 ['给球队大巴洗车','他擦完第一面，司机把车开到太阳底下，指了指另一面。'],
 ['给每位队友画张肖像','队友们最后靠球衣号码认出了自己。'],
 ['用播音腔朗读一页战术笔记','听到第三遍“注意身后”，保安回了两次头。'],
 ['在训练场给队友撑一回遮阳伞','他认真研究了半天太阳的位置，说这比盯人还难。'],
 ['主持一次基地的失物招领','他认领了一把伞、两只袜子和一张过期半年的健身卡。'],
 ['去球迷会当一回鼓手','球迷会给他发了两根鼓槌，又给身边所有人发了耳塞。'],
 ['给全队的球鞋重新穿鞋带','最后两双鞋的主人站在一旁，谁也不敢说自己想要交叉系法。'],
 ['请全队喝一轮奶茶','他一边付款一边问，能不能把珍珠也按粒报销。'],
 ['给全队拍一组证件照','他喊了三遍别笑。第四遍自己先笑了。'],
 ['负责给队长拎一天包','队长临时把包换成了带轮子的行李箱，算是手下留情。'],
 ['用脚推着球去买菜','菜摊老板先伸脚把球停了，再问他要几斤。'],
 ['去给社区赛当一次边裁','他举旗之后才发现，两边教练都是自己队的球迷。'],
 ['早到一小时摆训练用的标志碟','助教赶到的时候，标志碟摆成了一只生气的猫。'],
 ['给队务写一首藏头诗','队务读了三遍，把每行第一个字连起来念，是“下回别找我”。'],
 ['在基地门口站一班迎宾岗','董事长经过时，他条件反射喊了一声欢迎下次光临。']
];
function initiative(C,o){
 const {D,rnd,last,remember,take}=C;
 const kinds={attention:['screen','voice','treat'],proof:['screen','voice','rule'],defy:['voice','rule','screen'],luck:['rule','treat'],freedom:['chore','treat','rule'],credit:['treat','voice','screen','chore']}[o.motive];
 const kind=weight(kinds,k=>rnd('object'+k)*2-D.series.filter(s=>s.base===k).length*2.6-(last('desire/'+o.motive+k)<3?1:0));
 const [title,asset,first,second,detail]=take(spaces[kind],'asset',v=>v[0],9);
 remember('asset',title);remember('desire',o.motive+kind);
 const pub=kind==='screen'||kind==='voice';
 const ask=kind==='chore'?'轮到我值日了。我想'+first+'。':'能把'+asset+'交给我吗？我想'+first+'。';
 return {kind,title,id:title,asset,first,second,detail,public:pub,ask};
}
function stake(C,claim,o){
 const [action,detail]=C.take(prices,'forfeit',v=>v[0],9);
 return {id:action,do:action,detail};
}
function challenge(C,a,z,motive,claim){
 const {D,F,b,rnd,role,name:N,remember}=C;
 const x=N(a),y=N(z);
 const rules=[
  ['win','下场全队得赢。'],['two','下场球队至少进两个。'],['clean','下场全队不能丢球。'],
  ['lead','下场咱们要赢两个球以上。'],['draw','下场我赌球队不会输。'],
  ['both','下场咱俩都得上场。'],['play','下场我得上场，替补也算。']
 ];
 if(role(a)!==0)rules.push(['score','下场我得进球。'],['use','下场我得进球或者助攻。']);
 if(role(a)===0)rules.push(['guard','下场我得出场，而且球队不能丢球。']);
 if(role(z)!==0&&role(a)!==0)rules.push(['rival','下场我得比你进得多。']);
 const [kind,raw]=C.take(rules,'test',v=>v[0],2);
 const line=raw.replace('咱俩',x+'和'+y).replace('我得比你',x+'得比'+y).replace('我得',x+'得').replace('我赌球队不会输','球队不能输');
 return {kind,line};
}
function verdict(t,m,o){
 const {a,z}=o;const arow=m.us.find(v=>v[0]===a),brow=m.us.find(v=>v[0]===z);
 const [u,v]=m.g,win=u>v||u===v&&m.pen===o.team,lose=u<v||u===v&&m.pen!=null&&m.pen!==o.team;
 const pass={win,two:u>=2,clean:!v,lead:u-v>=2,draw:!lose,both:arow&&brow,play:arow,score:arow?.[1],use:arow&&(arow[1]||arow[2]),guard:arow&&!v,rival:(arow?.[1]||0)>(brow?.[1]||0)}[t.kind];
 const solo=['score','use','guard','rival','play','both'].includes(t.kind);
 const desc=solo?o.x+(arow?'上场，进球'+arow[1]+'、助攻'+arow[2]:'没出场')+(['both','rival'].includes(t.kind)?'，'+o.y+(brow?'上场，进球'+brow[1]:'没出场'):'')+'。':m.pen!=null&&u===v?'点球大战'+(win?'赢了。':'输了。'):'';
 return {pass:!!pass,desc};
}


function playOut(C,o){
 const {D,F,rnd,remember,rel,P,name:N}=C;
 const {a,z,x,y,claim:q,motive,official:u,job,test,other:p,response:r}=o;
 const subject=job+N(u),isWork=q.kind==='chore',A=P(a),B=P(z),op=P(u);
 // Select an action by its preconditions and the actor's utility. Same proposal can
 // start a leak, a coalition, a challenge, a competing bid or a quid pro quo.
 const intent=[];
 function bid(name,score,ok=true){
  if(ok)intent.push([name,score+rnd('try'+name)*2.5-D.series.filter(v=>v.mode===name).length*4.4-(C.last('method/'+motive+name)<4?1.2:0)]);
 }
 bid('expose',B.direct*.35+op.aim*.32+(r==='tease'?.7:0),q.public);
 bid('compete',B.aim*.33+(r==='hijack'?1:0),!isWork);
 bid('organize',B.duty*.3+op.firm*.21+(r==='veto'?.8:0),!q.public);
 bid('swap',B.aim*.25+op.care*.25+(r==='trade'?.8:0));
 bid('stake',B.firm*.23+(r==='challenge'?.9:0)+(motive==='proof'?.6:0));
 bid('ruse',B.direct*.33-A.care*.15+(r==='tease'?.75:0),!isWork);
 bid('rescue',op.care*.4+rel(a,z)*.4+(r==='share'?1:0),rel(a,z)>=0);
 const mode=weight(intent,v=>v[1])[0];
 const request=q.ask,lines=[],ideas=[];
 const option=(...args)=>ideas.push(move(...args));
 const sponsor=job==='董事长'?'董事会':job==='球迷会代表'?'球迷会':job==='队医'?'医务室':'教练组';
 const reasons={luck:'他认定这样能给球队转运。',defy:y+'刚拿这件事挖苦了他，他决定扳回一城。',credit:'他想跟你讨一次奖励。',freedom:'他想拿球场上的表现换点方便。',attention:'他不想下次聚光灯又落在别人身上。',proof:'他想让队友看看，自己还有本事。'};
 const lead={luck:'我算过了，换个规矩能转运。',defy:'你等着，这事我要扳回来。',credit:'教练，我想挑个奖励。',freedom:'我想跟您商量件小事。',attention:'下次能让我露个脸吗？',proof:'我要是下场争气，能提个要求吗？'};
 const intro=motive==='defy'?y+'刚拿这件事挖苦了他。':'';
 if(intro)lines.push(intro);
 if(A.direct>0||rnd('talk')>.55)lines.push(say(a,lead[motive]+request));
 else lines.push(x+'来找你，想'+q.first+'。'+(isWork?'今天正好轮到他值日。':'他看上的是'+q.asset+'。')+(intro?'':reasons[motive]));
 const helper=C.side(a,'ally',[z]),h=N(helper);
 const actors=[u];
 const rights=isWork?'免一次值日':'按自己的主意办';
 const neutral=test.line.replace('下场','下一场');
 if(mode==='compete'){
  lines.push(say(z,'我也报了名。我想'+q.second+'。'),subject+'提醒你，'+q.asset+'只能归一个人。');
  option('duel','给'+x+'一次挑战机会，达标归他，否则归'+y,neutral+'做不到就由'+y+'接手。');
  option('ballot','让'+sponsor+'选，赛后揭晓',subject+'收走两份方案。两人都开始找熟人说情。');
  option('joint','只收一份联合方案，由'+x+'出主意、'+y+'出镜',x+'负责内容，'+y+'决定接不接。两人约好下场给答复。');
  if(!q.public)ideas.pop();
 }else if(mode==='expose'){
  const trace=C.take([['语音','一段试录的语音'],['草稿','一张写满修改意见的草稿'],['视频','一段排练视频'],['小样','一份没公开的小样'],['截图','一张他私下征求意见的截图']],'trail');
  remember('trail',trace[0]);
  lines.push(y+'把'+trace[1]+'发给了'+subject+'，原本只想'+(B.care>0?'替他争取机会。':'让对方也笑一回。'),say(u,'我这儿已经有人问了，能不能提前发？'),say(a,'我还没答应给外面看。'));
  option('lock','让'+N(u)+'收回材料，由本人决定','你要求停止转发。'+N(u)+'去逐个联系收到材料的人。');
  option('consent','让'+y+'当面道歉，再向本人争取授权',y+'带着原件去找'+x+'。是否公开，由'+x+'点头。');
  option('shield','请'+y+'自己重做一版，当众担责','原件封存。'+y+'下场赛后要带来自己做的版本。');
 }else if(mode==='organize'){
  const burden=isWork?'他少值一次日，就要有人替他干。':'这主意一旦通过，其他人也得跟着配合。';
  lines.push(say(z,burden+'凭什么他一个人定？'),subject+'收到一份反对意见，落款写着“全体队员”。');
  option('audit','请'+N(u)+'逐个核实，过半反对就取消',N(u)+'带着名单去找人。谁都不许替别人表态。');
  option('own','由'+x+'找志愿者，找不到就作废',x+'拿了一张空白报名表。'+y+'坚持站在旁边看着。');
  option('warrant','拿下一场表现换一次特例',neutral+'达标就给他一次特例，没达标就按原规矩。');
 }else if(mode==='ruse'){
  lines.push('申请还在你桌上，'+subject+'却拿来一份“已批准”的通知。内容变成了让'+x+q.second+'。',say(z,'那是我做来逗他的，怎么还真有人去准备了？'));
  option('reverse','请'+y+'自己完成他编的那一版','假通知撤回了。'+y+'得亲自向'+N(u)+'解释，还得把玩笑做完。');
  option('restore','撤回通知，替'+x+'恢复原申请','你把原件交给'+N(u)+'重新审核，'+y+'负责去叫停准备工作。');
  option('vote','公开两份内容，请'+sponsor+'挑一个，谁写谁做','两份通知都抹去了名字。'+N(u)+'拿走了原件。');
 }else if(mode==='swap'){
  lines.push(say(z,'我可以'+(isWork?'替你干':'替你去说情')+'。条件是你替我'+p.do+'。'),subject+'听见了，追问这笔交易到底算不算数。');
  option('accept','准许交换，两边都得履约',y+'先去办自己的那一半。'+x+'答应事情办妥后兑现交换。');
  option('release','不做交易，给'+x+'一次凭比赛争取的机会',neutral+'达标就能'+rights+'，不用替'+y+'办事。');
  if(helper){
   actors.push(helper);lines.push(say(helper,'谁说非得找他？要不我来帮忙。'));
   option('friend','接受'+h+'的帮忙，记个人情',h+'自愿接手。'+x+'欠他一个人情，'+y+'退出交易。');
  }
 }else if(mode==='rescue'){
  lines.push(say(z,'我去替你担保。要是你下场没做到，我就'+p.do+'。'),subject+'听得很清楚，要求先把条件说准。'+neutral);
  option('back','让'+y+'担保，'+x+'的申请先通过','无论结果如何，'+x+'都能'+rights+'。下场没达标，由'+y+'履约。');
  option('solo','不用队友担保，达标才批准','你让'+y+'退出。'+x+'得靠自己争取，达不到条件就不批。');
  option('double','两人共同担保，失败一起履约','你同意了申请。要是没达标，两人谁也别想溜。');
 }else{
  lines.push(say(z,neutral+'做不到你就'+p.do+'，敢不敢？'),subject+'停下来等你表态。');
  option('match','双向打赌，谁输谁兑现','达标就批申请，'+y+'兑现赌注。没达标则不批，换'+x+'兑现。');
  option('safe','只赌申请，谁都不用受罚','能不能'+rights+'，只看能否达标。你把赌注划掉了。');
  option('coach','我替'+x+'担风险，输了由我兑现','达标就批，'+y+'兑现赌注。没达标则不批，由你替'+x+'兑现。');
 }
 const main=ideas[0],alt=weight(ideas.slice(1),v=>rnd('alt'+v.code)-(C.last('choice/'+v.code)<2?1.3:0));
 let picks=[main,alt];
 if(mode==='compete'||mode==='swap'||mode==='organize'){
  // Show the condition before any coach commits.
  for(const v of picks)if(['duel','release','warrant'].includes(v.code))v.text+='（'+neutral.replace('。','')+'）';
 }
 if(rnd('side')>.5)picks.reverse();
 const title=({organize:'谁签了全队的名',expose:'还没公开的那一版',ruse:'谁替教练签了字',rescue:'有人愿意担保',compete:'只能选一个',swap:'交换条件',stake:'敢不敢押一把'})[mode];
 const key=[motive,q.kind,mode].join('/');
 remember('method',motive+mode);
 return {lines,choices:picks,participants:actors,mode,helper,shape:key,
   title:q.title+' · '+title};
}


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
   const voters=F.jobs[u]==='董事长'?[u,F.assistant,F.doctor]:[u,...C.ids.filter(i=>i!==a&&i!==z)];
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
  if(pass){act(z,'呼，我下次开口之前一定先算算。');adjust(a,z,1)}
  else if(rule==='back'){pay(z,a);owed(a,z,p.do);adjust(a,z,1)}
  else{pay(a,z,true);adjust(a,z,1)}
 }else{
  if(pass){award(a);adjust(a,f,1)}
  else tell(x+'的申请作废。');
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
 const debt=D.log.find(d=>d.type==='favor'&&!d.spent&&ids.includes(d.debtor)&&ids.includes(d.creditor)&&d.y<=F.y);
 const use=debt&&kind==='visit'&&!D.series.some(s=>s.fact==='debt')&&rnd('call')<.88;
 const a=use?debt.creditor:weight(ids,i=>castScore(i,'prop')+P(i).direct*.26-(D.series.some(e=>e.a===i)?10:0));
 const z=use?debt.debtor:side(a,rnd('partner')<.45?'ally':'joker');
 if(!z)return;
 const x=N(a),y=N(z),A=P(a),B=P(z),bond=rel(a,z);
 const h=side(z,'ally',[a]),w=N(h);
 const u=weight(C.staff,i=>rnd('staff'+i)+P(i).aim*.17+P(i).direct*.12-(D.series.at(-1)?.official===i?1:0));
 const j=F.jobs[u]+N(u);
 const lines=[],choices=[],effects=[],hist=use?'第'+debt.y+'季，'+x+'为“'+debt.what+'”帮过'+y+'，这笔人情还没还。':'';
 if(use)debt.spent=true;
 let mode,recall,title,item,goal;
 const offer=(...v)=>choices.push(move(...v));
 if(kind==='visit'){
  const [event,task,note,extra]=take(excursions,'errand',v=>v[0],12);
  title=event;remember('errand',title);item={event,task,note,extra};
  recall=hist+x+'早就答应'+task+'，偏偏跟球队给赞助商拍合照撞了时间。';
  goal=A.duty>0?'compromise':A.direct>0?'leave':'escape';
  mode=weight(['double','cover','invite','argue'],g=>
    rnd('v'+g)*2+(g==='cover'?B.care*.4+bond*.25:g==='argue'?B.firm*.32-bond*.3:g==='double'?B.direct*.4:P(u).aim*.4)-(C.last('mode/'+g)<2?2:0));
  lines.push(note+'。'+extra+'。');
  lines.push(say(a,goal==='leave'?'人家等着我呢。能不能让我先走？':goal==='escape'?'照片里少一个人，有人看得出来吗？':'两边都答应了，我不想放谁鸽子。'));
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
  else offer('excuse','准假，另约他单独补拍','球队这边批了假，赞助商那边由你解释。');
 }else{
  const [title0,thing,marking,gag]=take(things,'object',v=>v[0],11);remember('object',title0);
  item={thing,marking,gag};title=title0;
  goal=weight(['show','keep','share','sell'],g=>rnd('a'+g)*2+({show:A.direct,keep:A.firm,share:A.care,sell:A.aim}[g])*.43);
  const why={show:'打算在下一次球迷见面会上拿出来显摆',keep:'特意叮嘱别人别碰',share:'想抽奖送给一名球迷',sell:'打算签上名拍卖'}[goal];
  recall=x+'带来'+thing+'，'+why+'。'+marking+'。';
  const candidate=[
   ['loan',B.care*.2+bond*.2],['flip',B.aim*.37,goal!=='sell'],['fake',B.direct*.32],['public',B.direct*.3+P(u).care*.2,goal!=='share'],['hide',-bond*.4+B.firm*.28]
  ];
  mode=weight(candidate.filter(v=>v[2]!==false),([g,t])=>rnd('mode'+g)*1.8+t-(C.last('mode/'+g)<2?2.6:0))[0];
  if(mode==='loan'){
   lines.push(say(z,'我只是借给'+w+'用一下，他说他跟你说好了。'),say(h,'我说的是，见了面我会跟他说。'));
   offer('fetch','让'+w+'直接归还，并解释清楚',w+'答应下次见面带回来。');
  }else if(mode==='flip'){
   lines.push(y+'没问物主就把东西挂到了二手平台。'+j+'已经收到一张成交截图。',say(z,'我把价格多写了两个零，谁知道真有人买！'));
   offer('sell','问物主愿不愿意按这个价格成交','钱归物主。'+x+'不点头就由'+y+'向买家退款。');
  }else if(mode==='fake'){
   lines.push(y+'拍了张照片发到队群，说这个归抽奖赢家。'+w+'已经截了图。',say(h,'我中了。你们现在告诉我是开玩笑的？'));
   offer('make','让'+y+'自己找一样的东西兑付','原件归'+x+'。'+y+'得自己去找第二件，找不到就当面说明。');
  }else if(mode==='public'){
   lines.push(y+'擅自把东西借给了'+j+'。俱乐部已经把它列为下一场的抽奖奖品。',say(a,'你们连兑奖时间都定了，没人记得问我？'));
   offer('ask','请'+N(u)+'当面征求同意','只有物主点头，俱乐部才能继续抽奖。');
  }else{
   lines.push(y+'把东西藏了起来，后来发现藏东西的纸箱已被运走。',say(z,'我记得箱子上写着更衣室。'),j+'指着单子说：“客队更衣室。”');
   offer('rival','请俱乐部联系客队',j+'带着物主提供的照片去问对方队务。');
  }
  offer('undo','让'+y+'负责追回，追不回就照价赔','你让'+y+'自己处理，也给了他一次当面道歉的机会。');
 }
 remember('mode',mode);
 const shape=[kind,goal,mode].join('/'),key=kind+'/'+title+'/'+mode;
 const arc={mode,fact:use?'debt':kind,motive:goal,a,z,official:u,shape,base:kind};
 D.series.push(arc);mark(C,key,a,z);
 if(rnd('first')<.5)choices.reverse();
 return {a,b:z,key,title,recall,lines,choices,later:true,family:kind,participants:[u,h],audit:arc,
  plan:{a,z,official:u,helper:h,item,mode,goal,shape,family:kind,owed:!!use}};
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
 const social=.09*rel(a,z)+.05*P(z).care+(o.owed?.12:0);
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
    else{tell('赞助商不肯补拍，'+j+'只好把合照改成了半身拼图。');friend(u,f,-1)}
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
  if(k==='sell'||k==='ask'){
   const approved=tryFor('consent',value+(o.goal==='keep'?-.25:.08));
   if(approved){
     tell(x+'点了头。'+(k==='sell'?'买家付清了款，钱一分不少交给了他。':'球迷会照常开奖，中奖者领走了奖品。'));
     back=false;peace=true;publicity=true;
   }else tell(x+'不同意，'+(k==='sell'?y+'给买家退了款。':j+'临时换了一份奖品。'));
  }else if(k==='make'){
   if(tryFor('duplicate',.47+social)){tell(y+'还真做出了第二件。'+w+'拿着两件比了半天，选了新做的那件。');friend(z,h,1);peace=true;publicity=true}
   else{tell(y+'没找到第二件，向'+w+'承认抽奖是自己编的。');friend(z,h,-1)}
  }else if(k==='fetch'){
   tell(w+'亲手把东西交还给'+x+'。');peace=tryFor('trust',value+.08*rel(a,h));
   if(peace)friend(a,h,1);else friend(a,h,-1);
  }else if(mode==='hide'){
   back=tryFor('parcel',k==='rival'?.85:.52+social);
   tell(back?'客队把原件寄了回来，还随箱附了一张快递到付单。':y+'没找回来，只能自己掏钱赔了。');
   if(!back&&k==='rival')tell('丢东西的责任仍在他。');
  }else{
   tell(({public:j+'撤了抽奖预告。',flip:y+'取消了订单并全额退款。',fake:y+'承认抽奖是假的，'+w+'把截图贴在了他柜门上。',loan:w+'把原件交给了'+y+'。'})[mode]);
  }
  if(back&&k!=='fetch')tell('原件回到了'+x+'手里。');
  if(!peace&&k!=='fetch')peace=tryFor('apology',value+social+(back?0:-.24));
  if(peace){friend(a,z,1);if(!publicity)speak(a,'下次先问。我的电话你总有吧。')}
  else {friend(a,z,-1);speak(a,'我不缺这件东西。我缺的是有人事先问我一句。')}
  if(publicity||back&&peace)tell(item.gag+'。');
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
 同学聚会:'带回了一张小学首发名单。上面果然还有他的名字，写在“搬球门”那栏。',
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
  ['集体减负','所有人按发量轮流带洗发水','最先举手的是个光头球迷'],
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
  ['旧报纸','在旧报纸里看见对自己的预测','十年前的记者认为他今天应该在当裁判'],
  ['天气预报','收到一条本地的暴雨预警','点开配图，是他上次滑倒的比赛照片'],
  ['训练打卡','发现自己的训练软件把今天记成了散步','推荐路线正好经过对手的球门']
 ]
};
const answers={
 match:['没问规则就挤进来，说刚才那局不算。','默默掏出记分本，把第一分判给了自己。','宣布这属于加练，应该另算奖金。','找来粉笔画了个禁区，要求重新开始。','站到旁边收起了门票，第一排必须拿饮料换。','掏出手机点开慢放，要求查一下有没有犯规。','提议输了的人负责收拾现场。','从背包里摸出一只哨子，宣布自己执法。','叫来了刚下班的队友，说今晚有决赛。','伸手拦住围观的人，主动给他拉起了警戒线。'],
 boast:['请再说一次，我刚才忘按录音了。','这句能写进你的合同吗？','要不给你五分钟，现在就试？','我就爱听你这么一本正经地胡说。','下次采访能不能也这么自信？','我来给你作证。前提是别让我签字。','大伙都在，你还有最后一次修改的机会。','这个我得跟队长核实一下。','我们赌瓶水吧，我先选不信。','等会儿，我给你找个观众多的地方。'],
 favors:['他连细节都没问就答应了。','他想了半天，只肯帮一半。','他问能不能算作今天的力量训练。','他一口答应，条件是下次得还两次。','他正要答应，突然想起了上回。','他第一反应是看了看表。','他先要求把“小事”两个字写下来。','他问还有没有别人能一起帮忙。','他打算帮忙，连外套都穿上了。','他刚点头就后悔了。'],
 sale:['有员工价吗？','这事儿算不算你在外面接的第二份工作？','你先给教练试试。','能开发票我就考虑。','我能不能用你上次欠我的饭钱抵？','你以后退役了肯定饿不死。','收钱之前能不能先演示一下？','能试用到赛季结束再付钱吗？','你这生意到底是谁想出来的？','先说好，不满意找谁退钱？'],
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
 const a=weight(ids.filter(i=>!D.briefs.some(v=>v.a===i)),i=>castScore(i,'daily'))||weight(ids,i=>castScore(i,'extra'));
 const x=N(a),ego=P(a);
 const pool=Object.keys(daily);
 const styles={match:ego.firm,boast:ego.direct,sale:ego.aim,rule:ego.duty,prop:0,favors:ego.care};
 let mode=weight(pool,g=>rnd('short'+g)*2.1+styles[g]*.27-D.briefs.filter(v=>v.mode===g).length*3-(D.briefs.at(-1)?.mode===g?5:0));
 const z=side(a,mode==='favors'?'ally':mode==='match'?'rival':'joker'),y=N(z),Z=P(z);
 const options=warm.filter(([s],i)=>C.last('daily/'+s)>7&&(i!==0||b.inYear?.[a]?.g)&&(i!==2||b.people[a]?.apps.includes(false)));
 if(!D.warm&&rnd('warm')<.052&&options.length){mode='warm';D.warm++}
 const [title,l1,l2]=take(mode==='warm'?options:daily[mode],'daily',v=>v[0],7);
 remember('daily',title);
 const key='brief/'+title;
 const lines=[],effects=[];
 let reaction='',choice=[];
 if(mode==='warm')lines.push(x+l1,l2);
 else{
  const mix=Z.care+rel(a,z)-Z.firm;
  const replies=answers[mode];
  const t=weight(replies.map((_,i)=>i),i=>rnd('retort'+i)*1.5+(i%2===0?1:-1)*mix*.08-Math.max(0,5-C.last('retort/'+mode+i))*2);
  remember('retort',mode+t);reaction=replies[t];
  if(mode==='favors'){
   lines.push(x+'请'+y+l1+'。',y+'的反应很快。'+reaction,'到了门口，等着他的是'+l2+'。');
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
  const v=o.family==='conflict'?resolve(C,o,m):settleIncident(C,o,m);
  return {follow:o.id,fixture,stamp,date:m.date,...v};
 }
 if(C.ids.length<3||m.kind!=='league'||m.r>17)return;
 const slot=Math.floor((m.r-1)/3);
 const index=slot*3+1+Math.floor(draw('window/'+F.seed+'/'+F.y+'/'+slot)*2);
 if(m.r!==index)return;
 const available=['conflict','visit','object'];
 const family=weight(available,k=>C.rnd('start'+k)*2.3-(D.series.filter(s=>s.base===k||k==='conflict'&&!['object','visit'].includes(s.base)).length/(k==='conflict'?2.15:1))*2.5-(D.lastFamily===k?1.6:0));
 const e=family==='conflict'?contest(C,m):incident(C,m,family);
 if(!e)return;
 D.lastFamily=family;
 b.leads.push(e.a);b.count++;
 return {...e,fixture,stamp,date:m.date};
}
export function direct(b,e,j,id){
 if(e.plan)b.pending={...e.plan,id,family:e.family,policy:e.options[j].code};
}
