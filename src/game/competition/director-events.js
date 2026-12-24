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
  if(v.k==='机会'&&last('promise/'+v.y+'-'+v.a)>10&&v.fo?.includes('教练失约')&&at(v.a))add(v.a,'promise','第'+v.y+'季，你没兑现给'+N(v.a)+'的出场承诺。今天他上场了。',7,['defy','proof'],null,v.y);
  if(v.k==='物品'&&last('resent/'+v.y+'-'+v.a)>10&&v.fight&&ids.includes(v.b)&&ids.includes(v.a)&&v.a!==v.b&&C.rel(v.a,v.b)<=0)
   add(v.a,'resent','第'+v.y+'季，'+N(v.a)+'和'+N(v.b)+'曾为'+(v.item||'一件私人物品')+'动过手。两人到现在都不亲近。',6,['defy','proof'],v.b,v.y);
 }
 // A past loser can initiate a new confrontation. Retain both names and the actual action.
 for(const u of D.log.filter(v=>!v.spent&&v.y<F.y&&ids.includes(v.loser)&&ids.includes(v.winner))){
   if(C.rel(u.loser,u.winner)>0||!at(u.loser))continue;
   add(u.loser,'grudge','第'+u.y+'季，'+N(u.loser)+'输给'+N(u.winner)+'，按约'+u.penalty+'。今天两人又在更衣室碰上了。',7.7,['defy','proof'],u.winner);
 }
 const chosen=weight(ns,v=>v.urgency);if(chosen?.source)C.remember(chosen.k,chosen.source+'-'+chosen.i);return chosen;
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
 const key=shape+'/'+claim.id;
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
 ['称呼问题','下次更衣室里的称呼','让大家互相称呼对方为老板','让大家按儿时的绰号叫人','还没到中午，队务已经写了张对照表贴在门口。'],
 ['新暗号','下一次球队合影的口令','让全队齐声喊自己的名字','让全队齐声报出早餐吃了什么','摄影师没按快门，光顾着听了。'],
 ['幸运颜色','下一次出发时的着装要求','让所有人戴同一种颜色的帽子','让每个人穿两只不同颜色的袜子','门口保安数了两遍，才确认来的真是职业队。'],
 ['饭前规矩','下一次聚餐的开场规矩','让每个人先夸右边的人一句','让所有人用一句话评价自己的球技','服务员第三次来问到底能不能上菜。']
 ],
 treat:[
 ['今天谁点菜','下次全队聚餐的菜单','点一桌只有一道菜的全席','照着自己小时候的食谱点菜','队医要走了菜单，说次日称重前得先有个心理准备。'],
 ['大巴往哪开','下一次团建的目的地','带全队去密室逃脱','带全队去学插花','董事长问发票上能不能写团队战术研讨。'],
 ['午休不安静','下次午休的活动室','开一场只许用门将踢前锋的游戏比赛','办一场限时拼图大赛','最后来催大家归队的助教也没忍住，坐下玩了一局。'],
 ['空着的橱窗','俱乐部商店的一格橱窗','展出自己收藏的盗版球星卡','展出队友们小时候的手工作品','店员挂了块牌子，反复解释这批东西真的不卖。'],
 ['更衣室装修权','更衣室里新空出来的墙','画一张自己的巨幅自画像','画一张从更衣室到食堂的战术图','第二天，墙边多了个专门让人合照的脚印标记。'],
 ['那半天假','下个休息日的自愿活动','组织一场钓鱼比赛','带人去参加广场舞比赛','报名表上第一个签字的是平日最严肃的队医。']
 ],
 chore:[
 ['消失的钥匙','器材室的值日轮班','请人替自己整理一回器材','请人替自己数一回训练球','队务拿着一串钥匙站在门口等交接。'],
 ['讲战术的人','下次赛后复盘的白板记录','找人替自己抄战术图','让人替自己擦干净所有白板','助教在白板上画了一个比平时复杂三倍的角球战术。'],
 ['打包带走','下一次出发前的行李轮班','找人替自己给全队的行李称重','请人替自己贴好全队的行李签','队务认真提醒，工作人员的箱子也算在内。'],
 ['全队的咖啡','下次咖啡轮班','让人替自己去买全队的咖啡','请人替自己把十几杯咖啡送到各屋','队医递来一张纸，光是牛奶就分了四种。'],
 ['点名册','下次早上的点名差事','请人替自己举着喇叭叫人起床','请人替自己挨个敲门叫醒队友','钥匙还没交接，走廊最远那间就挂出了请勿打扰。']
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
 ['负责给队务拎一天包','队务临时把包换成了带轮子的行李箱，算是手下留情。'],
 ['用脚推着球去买菜','菜摊老板先伸脚把球停了，再问他要几斤。'],
 ['去给社区赛当一次边裁','他举旗之后才发现，两边教练都是自己队的球迷。'],
 ['早到一小时摆训练用的标志碟','助教赶到的时候，标志碟摆成了一只生气的猫。'],
 ['给队务写一首藏头诗','队务读了三遍，把每行第一个字连起来念，是“下回别找我”。'],
 ['在基地门口站一班迎宾岗','董事长经过时，他条件反射喊了一声欢迎下次光临。']
];
function initiative(C,o){
 const {D,rnd,last,remember,take}=C;
 const kinds={attention:['screen','voice','treat'],proof:['screen','voice','rule'],defy:['voice','rule','screen'],luck:['rule','treat'],freedom:['chore','treat','rule'],credit:['treat','voice','screen','chore']}[o.motive];
 const kind=weight(kinds,k=>rnd('object'+k)*2+Math.min(10,Math.max(...spaces[k].map(v=>last('asset/'+v[0]))))*4-D.series.filter(s=>s.base===k).length*2.6-(last('desire/'+o.motive+k)<3?1:0));
 const [title,asset,first,second,detail]=take(spaces[kind],'asset',v=>v[0],10);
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
  if(ok)intent.push([name,score+rnd('try'+name)*2.5-D.series.filter(v=>v.mode===name).length*12-(C.last('method/'+motive+name)<4?1.2:0)]);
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
 const lead={luck:'我算过了，换个规矩能转运。',defy:'你等着，我也有主意。',credit:'教练，我想挑个奖励。',freedom:'我想跟您商量件小事。',attention:'下次能让我露个脸吗？',proof:'我想争口气。'};
 const intro=motive==='defy'?y+'刚拿这件事挖苦了他。':'';
 if(intro)lines.push(intro);
 if(A.direct>0||rnd('talk')>.55)lines.push(say(a,lead[motive]+request));
 else lines.push(x+'来找你，想'+q.first+'。'+(isWork?'这次正好轮到他值日。':'他争取的是'+q.asset+'。')+(intro?'':reasons[motive]));
 const helper=C.side(a,'ally',[z]),h=N(helper);
 const actors=[u];
 const rights=isWork?'免一次值日':'按自己的主意办';
 const neutral=test.line.replace('下场','下一场');
 if(mode==='compete'){
  lines.push(say(z,'我也报了名。我想'+q.second+'。'),subject+'提醒你，'+q.asset+'只能由一个人决定。');
  option('duel','给'+x+'一次挑战机会，达标归他，否则归'+y,neutral+'做不到就由'+y+'接手。');
  option('ballot','让'+subject+'牵头投票，赛后揭晓',subject+'收走两份方案。两人都开始找熟人说情。');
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
  option('warrant','按下一场表现决定是否破例',neutral+'达标就给他一次特例，没达标就按原规矩。');
 }else if(mode==='ruse'){
  lines.push('申请还在你桌上，'+subject+'却拿来一份“已批准”的通知。上面写着，'+x+'准备'+q.second+'。',say(z,'那是我做来逗他的，怎么还真有人去准备了？'));
  option('reverse','请'+y+'自己完成他编的那一版','假通知撤回了。'+y+'得亲自向'+N(u)+'解释，还得把玩笑做完。');
  option('restore','撤回通知，替'+x+'恢复原申请','你把原件交给'+N(u)+'重新审核，'+y+'负责去叫停准备工作。');
  option('vote','公开两份内容，请'+subject+'组织投票，谁写谁做','两份通知都抹去了名字。'+N(u)+'拿走了原件。');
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
 const u=weight(C.staff,i=>rnd('staff'+i)+P(i).aim*.17+P(i).direct*.12-(D.series.at(-1)?.official===i?1:0));
 const j=F.jobs[u]+N(u);
 const lines=[],choices=[];
 let mode,recall,title,item,goal;
 const offer=(...v)=>choices.push(move(...v));
 if(kind==='visit'){
  const [event,task,note,extra]=take(excursions,'errand',v=>v[0],12);
  title=event;remember('errand',title);item={event,task,note,extra};
  const [session]=take([['新球衣广告的第一次合照'],['赞助商的球星卡拍摄'],['球队全家福补拍'],['客场宣传海报的拍摄'],['公益日历的封面拍摄'],['球队新大巴的揭幕合影'],['赞助商年会的全队合影'],['新款球鞋广告的集体拍摄']],'shoot',v=>v[0],8);
  remember('shoot',session);
  recall=x+'早就答应'+task+'，偏偏跟'+session+'撞了时间。';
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
  else offer('excuse','准假，另约他单独补拍','球队这边批了假，拍摄方那边由你解释。');
 }else{
  const [title0,thing,marking,gag]=take(things,'object',v=>v[0],11);remember('object',title0);
  item={thing,marking,gag};title=title0;
  goal=weight(['show','keep','share','sell'],g=>rnd('a'+g)*2+({show:A.direct,keep:A.firm,share:A.care,sell:A.aim}[g])*.43);
  const why={show:'打算在下一次球迷见面会上拿出来显摆',keep:'特意叮嘱别人别碰',share:'想抽奖送给一名球迷',sell:'打算签上名拍卖'}[goal];
  recall=x+'带来'+thing+'，'+why+'。'+marking+'。';
  const candidate=[
   ['replica',B.aim*.34+B.direct*.2],['price',B.firm*.21+A.direct*.12,goal==='sell'||goal==='show'],
   ['rights',B.care*.2+P(u).aim*.24],['customs',B.duty*.35],['lucky',-B.duty*.3,goal!=='sell'],
   ['loan',B.care*.2+bond*.2],['flip',B.aim*.37,goal!=='sell'],['fake',B.direct*.32],['public',B.direct*.3+P(u).care*.2,goal!=='share'],['hide',-bond*.4+B.firm*.28]
  ];
  mode=weight(candidate.filter(v=>v[2]!==false),([g,t])=>rnd('mode'+g)*1.8+t-Math.max(0,3-C.last('mode/'+g))*3)[0];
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
   lines.push(y+'给它贴了一张“俱乐部资产”的标签。'+j+'已经登记入库。',say(z,'谁让你摆在那堆捐赠品里？'));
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
 return {a,b:z,key,title,recall,lines,choices,later:true,family:kind,participants:[u,h],audit:arc,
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
    const mix=tryFor('relocate',.44+.08*P(a).duty);
    tell(mix?'录像里，'+y+'为了腾地方，把东西搬进了捐赠区。随后他自己来贴了标签。':'画面里是'+x+'亲手放进去的。'+y+'要求他倒回去再看一次。');
    tell('更正了登记后，东西归还物主。');friend(mix?z:a,u,-1);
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
 const a=weight(ids.filter(i=>!D.briefs.some(v=>v.a===i)),i=>castScore(i,'daily'))||weight(ids,i=>castScore(i,'extra'));
 const x=N(a),ego=P(a);
 const pool=Object.keys(daily);
 const styles={match:ego.firm,boast:ego.direct,sale:ego.aim,rule:ego.duty,prop:0,favors:ego.care};
 let mode=weight(pool,g=>rnd('short'+g)*2.1+Math.min(10,Math.max(...daily[g].map(v=>C.last('daily/'+v[0]))))*5+styles[g]*.27-D.briefs.filter(v=>v.mode===g).length*3-(D.briefs.at(-1)?.mode===g?5:0));
 const z=side(a,mode==='favors'?'ally':mode==='match'?'rival':'joker'),y=N(z),Z=P(z);
 if(D.briefs.at(-1)?.mode!=='game'&&D.briefs.filter(v=>v.mode==='game').length<3&&(
    rnd('game')<.21||Math.max(...daily[mode].map(v=>C.last('daily/'+v[0])))<10))return festival(C,a,z);
 const options=warm.filter(([s],i)=>C.last('daily/'+s)>=10&&(i!==0||b.inYear?.[a]?.g)&&(i!==2||b.people[a]?.apps.includes(false)));
 if(!D.warm&&rnd('warm')<.052&&options.length){mode='warm';D.warm++}
 const [title,l1,l2]=take(mode==='warm'?options:daily[mode],'daily',v=>v[0],10);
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
  const v=o.family==='network'?account(C,o):o.family==='forecast'?reveal(C,o,m):o.family==='conflict'?resolve(C,o,m):settleIncident(C,o,m);
  return {follow:o.id,fixture,stamp,date:m.date,...v};
 }
 if(C.ids.length<3||m.kind!=='league'||m.r>17)return;
 if(!D.calendar||D.calendar.year!==F.y){
  const R=tag=>draw([F.seed,F.team,F.y,'window',tag].join('/'));
  const size=5+Math.floor(3*R('busy')),slack=17-(size*2-1);
  const gaps=Array(size+1).fill(0);
  for(let i=0;i<slack;i++)gaps[Math.floor(R(i)*(size+1))]++;
  let r=-1;
  D.calendar={year:F.y,days:gaps.slice(0,-1).map(g=>r+=2+g)};
  // All openers must leave at least one further game on the calendar.
  if(D.calendar.days.at(-1)>17)D.calendar.days=D.calendar.days.map(d=>d-1);
 }
 if(!D.calendar.days.includes(m.r))return;
 const invites=['network','visit'].filter(k=>!D.series.some(v=>['network','visit'].includes(v.base)));
 // Select in response to current conditions and uncollected favors; do not replay a plot in the same year.
 const count=k=>D.series.filter(s=>s.base===k||k==='conflict'&&!['object','visit','network','forecast'].includes(s.base)).length;
 const obligation=D.log.some(v=>v.type==='favor'&&!v.spent&&!v.called&&C.ids.includes(v.creditor)&&C.ids.includes(v.debtor));
 const available=['conflict','object','forecast',...invites].filter(k=>count(k)<(k==='conflict'?3:k==='forecast'?1:2));
 const family=weight(available,k=>C.rnd('start'+k)*2.5-count(k)*(k==='conflict'?1.2:2.2)-(D.lastFamily===k?2.5:0)+(k==='network'&&obligation?1.4:0)-(k==='visit'&&C.last('format/visit')<3?8:0));
 const e=family==='network'?network(C,m):family==='forecast'?prediction(C,m):family==='conflict'?contest(C,m):incident(C,m,family);
 C.remember('format',family);
 if(!e)return;
 D.lastFamily=e.family;
 b.leads.push(e.a);b.count++;
 return {...e,fixture,stamp,date:m.date};
}
export function direct(b,e,j,id){
 if(e.plan)b.pending={...e.plan,id,family:e.family,policy:e.options[j].code};
}


// Three people react to a football claim. The forecast is irrevocable before
// kickoff. A secret can become public through a witness, or get buried by its author.
function prediction(C,m){
 const {D,F,remember,side,rel,name:N,P,rnd,role}=C;
 const fact=evidence(C,m);if(!fact)return;
 const a=fact.i,x=N(a),ally=!!(!fact.who&&rnd('stance')<.44);
 const z=fact.who||side(a,ally?'ally':'rival'),y=N(z),A=P(a),Z=P(z);
 const friend=rel(a,z)>0||rel(a,z)===0&&ally;
 const u=weight([F.assistant,F.chair,F.fan],i=>rnd('speaker'+i)+P(i).direct*.2+.14*rel(i,z));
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
 const t=weight(list,v=>rnd('bet'+v.id)*2.2+Math.min(C.last('bet/'+v.id),10)*4+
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
 const [mode,incident]=weight(issues,([k,,t])=>rnd('issue'+k)*1.7+t+Math.min(C.last('trial/'+k),4));
 remember('trial',mode);
 lines.push(j+'记下了'+y+'的预测。“'+label+'”'+incident.replace(/^想|^提议|^把/,s=>N(u)+s));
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
 const correct=!!({scoreline:left&&gf>=2,lose:!won,tie:gf===ga,safe:left&&!ga,pairgoal:(g||left?.[2])&&(n||right?.[2]),bench:!left,return:left,finish:g,zero:!g,pass:left?.[2],more:g>n,better:g<n,pair:left&&right,guard:left&&!ga,win:left&&won}[t]);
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
 const all=D.log.filter(v=>v.type==='favor'&&!v.spent&&v.called==null&&ids.includes(v.debtor)&&ids.includes(v.creditor)&&v.creditor!==v.debtor);
 const favors=(i,k)=>all.find(d=>d.creditor===i&&d.debtor===k);
 const e=take(excursions,'errand',v=>v[0],12),d=take(jobs,'work',v=>v[0],12);
 const debt=weight(all,v=>rnd('collector'+v.creditor)+P(v.creditor).firm*.12-(D.series.some(s=>s.a===v.creditor)?1.4:0));
 const a=debt?.creditor||weight(ids,i=>C.castScore(i,'urgent')+P(i).direct*.3-(D.series.some(s=>s.a===i)?4:0));
 const x=N(a),pool=ids.filter(i=>i!==a);
 const off=[F.assistant,F.fan,F.chair][Math.floor(rnd('boss')*3)],chief=F.jobs[off]+N(off);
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
 if(C.last('chain/'+shape)<2)return incident(C,m,'visit');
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
   lines.push(say(to,line));
  }
  else if(act==='decline')lines.push(say(to,prior?'人情我认。但不是这么还的。':'等一下，这本来是谁的活？'));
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
 const h=C.side(a,'joker',[z]),judge=weight([F.doctor,F.assistant,F.chair,F.fan],i=>rnd('judge'+i)+P(i).duty*.15);
 const [title,task,unit,skill,extra]=take(games,'game',v=>v[0],10);
 const [prize,tail]=take(prizes,'prize',v=>v[0],10);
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
