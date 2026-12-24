// One snapshot per finished date. No future fixtures, results or random match draws.
export function roll(s){
 let z=2166136261;
 for(const c of s)z=Math.imul(z^c.charCodeAt(0),16777619);
 return (z>>>0)/4294967296;
}
export function book(){return {round:0,people:{},seen:{},role:{},draft:[],hooks:[],year:0}}
const pos=['门将','后卫','中场','前锋'];
const streak=(arr,test)=>{let n=0;for(let i=arr.length-1;i>=0&&test(arr[i]);i--)n++;return n};
const say=(id,text)=>({id,text});
const opt=(text,result,sign=0)=>({text,result,sign});
const sum=a=>a.reduce((n,x)=>n+x,0);
export function begin(b,F){
 const {y,team,squad,drafts,names}=F;
 if(b.year===y)return;
 b.year=y;b.count=0;b.tones=[];b.leads=[];b.games=[];b.lastYear=b.inYear||{};b.inYear={};b.lastPick=-9;
 for(const [id,row] of Object.entries(squad)){
  const p=b.people[id]??={name:names[id],years:[],matches:0,g:0,a:0,finals:[],dry:0,apps:[],last:0};
  p.name=names[id];p.lastYearApps=p.last===y-1?b.lastYear[id]?.matches:0;p.lastYearGoals=b.lastYear[id]?.g;
  if(row[0]===team){
   if(p.last!==y-1){p.apps=[];p.dry=0}
   p.last=y;p.years.push(y);
   b.inYear[id]={matches:0,g:0,a:0};
  }
 }
 for(const [a,...other] of drafts)for(const id of other){
  if(squad[a]?.[0]===team&&squad[id]&&squad[id][0]!==team&&squad[id][1]===squad[a][1])
   b.draft.push({y,a,id,to:squad[id][0],role:pos[squad[a][1]]});
 }
 b.draft=b.draft.filter(q=>y-q.y<=12);
}
export function readDate(b,F,m){
 begin(b,F);
 const {y,team,squad,names,clubs,seed,assistant,chair,fan,acts}=F;
 const {r,kind,date,g:[gf,ga],op,us,them}=m,league=kind==='league',final=!league&&r===3;
 const P=id=>b.people[id],N=id=>P(id)?.name||names[id],club=clubs[team],rival=clubs[op];
 const fixture=club+' '+gf+'比'+ga+' '+rival;
 const stamp='第'+y+'季 · '+(league?'联赛第'+r+'轮':['杯赛资格赛','杯赛八强','杯赛半决赛','杯赛决赛'][r]);
 const g=id=>us.find(t=>t[0]===id)?.[1]||0,played=id=>us.some(t=>t[0]===id);
 const people=Object.keys(squad).filter(a=>squad[a][0]===team);
 const age=a=>squad[a][2],role=a=>squad[a][1];
 const I=id=>b.inYear[id]??={matches:0,g:0,a:0};
 const random=key=>roll([key,y,team,seed].join('/'));
 b.round++;
 for(const id of people){
  const p=P(id),line=us.find(t=>t[0]===id);
  p.apps=p.apps.slice(-6).concat(!!line);
  if(!line)continue;
  for(const item of [p,I(id)]){item.matches++;item.g+=line[1];item.a+=line[2]}
  p.priorDry=p.dry;p.dry=line[1]?0:p.dry+1;
 }
 const past=b.games.slice();
 b.games.push({r,kind,op,gf,ga,date,keeper:us.find(t=>squad[t[0]]?.[1]===0)?.[0]});
 const won=gf>ga||gf===ga&&m.pen===team,loss=gf<ga||gf===ga&&m.pen!=null&&m.pen!==team;
 const firstKeeper=b.games.at(-1).keeper;
 const recent=acts.filter(e=>e.y===y&&e.d<=date);
 // Payoffs use only the choice actually made and today's completed match.
 if(final&&loss&&firstKeeper)P(firstKeeper).finals.push(y);
 for(const [a,n] of us)if(n&&P(a)){
   const p=P(a);p.lastGoal=p.goalRound;p.goalRound=b.round;
   p.oldOpp=p.opponents||{};p.opponents={...p.oldOpp,[op]:{y}};
 }
 const payoff=b.open;b.open=null;
 if(payoff){
  const {key,a,j}=payoff,x=N(a);
  let text='',sign=0;
  if(key==='console'){
   const [u,v]=payoff.pred;
   text='助教拆开纸条。游戏里是'+u+'比'+v+'，本场是'+gf+'比'+ga+'。';
   if(u===gf&&v===ga)text+=x+'核了两遍，抬头问你：“那……我能领两份工资吗？”';
   else if(j===1&&g(a))text+=x+'今天进了'+g(a)+'球。他把掌机倒扣在桌上：“教练，您比我会用我。”';
   else if(!played(a)&&j===1)text+='游戏和现实都没让他上场。'+x+'把掌机推给你：“要不，您替我跟那个教练谈谈？”';
   else if(!played(a))text+='现实里他没上场。游戏里他连夜给自己办了转会：“教练，现在您要不要读档？”';
   else if(g(a))text+=x+'在自己的进球数下面画了个圈：“比分是猜错了。用人没错吧？”';
   else text+=x+'默默按了重开。'+assistant+'拦住他：“先把主教练聘回来。”';
   sign=played(a)?1:0;
  }else if(key==='barber'){
   text=g(a)?(j===0?'他进了'+g(a)+'个。你刚坐上理发椅，'+x+'就摘了帽子。理发师看一眼他的光头：“和他一样？那我把镜子也转过去吧。”':'他进了'+g(a)+'个。理发店刚开门，队友已经拿着比赛记录，来数你头上该剃几道杠了。'):!played(a)?'这场'+x+'没上。理发师把两张预约单撕了：“踢不上可不能算你输。”':'你保住了头发。'+x+'把预约单揣进兜里：“教练，下次我再拿这张单子找您，别装不认识我啊。”';
  }else if(key==='eggs'){
   text=ga===0?(j===0?'面馆老板打来电话：“您说鸡蛋算您的。刚才客队球迷也拿着会员证来了，咱们认吗？”':'面馆的海报上，门将抱着球，老板抱着一筐鸡蛋。两个人头顶同一行字——今天一个都没漏。'):'球队丢了'+ga+'球。面馆没挂庆祝海报。门将碗里却有两个蛋，老板说：“一个算我的，一个算你教练的。”';
  }else if(key==='mascot'){
   text=m.rank===1?(j===0?'董事长'+chair+'摘下吉祥物头套，眼镜全是雾。“还有多远？”你没告诉他，队员们已经把终点线往后挪了两次。':'冠军庆典上，董事长老老实实穿上了吉祥物服。你刚拿起话筒，里面传来一句：“先帮我拉一下背后的拉链。”'):'联赛最终第'+m.rank+'。董事长把吉祥物服还给了队务。第二天，衣架上多了一张干洗单，背面是他的字：“别退，留着。”';
  }else if(key==='voice'){
   text=g(a)?(j===0?'进球后，妈妈握住话筒，喊了一声他的小名。满场球迷头一回知道，原来'+x+'还叫“小满”。':'他进球了。话筒递到手里，老队友只念了他的姓。剩下的字，全让看台喊完了。'):'他没进球。散场以后，'+(j===0?'妈妈':'老队友')+'一个人走进广播室。空荡荡的看台听见了一次迟到的报幕：“谢谢你，'+x+'。”';
  }else if(key==='rain'){
   text=won?'孩子在车门口接过'+(j?'签满名字的':'那把黄色的')+'伞。爸爸说这次不用等下雨了。“他把下场票也买了。”':'终场后，'+x+'走出去还伞。小球迷摆摆手：“再借你一场。下回赢了你再还。”';
  }else if(key==='bus'){
   text=gf>0?(j?'队歌按约定放了'+gf+'遍。司机把音量调到最小，后排还是齐声唱完了最后一句。':'大巴还没发动，司机已经把歌唱完了。'+x+'抱着吉他问：“您把我们那段也唱了，我们干什么？”'):'球队没进球。回程车里没人开口，司机轻轻哼了一句。最后一排先接上了第二句。';
  }else if(key==='gloves'){
   text=firstKeeper===a?(ga===0?'他把手套翻过来，掌心写着队友的名字。“算他也守了一场。”':'他把手套洗干净还了回去。“球是我丢的，手套没问题。”'):x+'这场没上。他把手套还回去，盒子里多了一张字条。“今天坐在下面，我才知道你每次看着我守门有多着急。”';
  }
  if(!text)throw Error('Missing outcome '+key);
  return {follow:payoff.id,fixture,stamp,date,text,sign};
 }
 const pool=[];
 function put(key,tone,priority,a,buddy,title,recall,lines,choices=[],later=false){
  if(!a||!P(a)||b.seen[key]&&y-b.seen[key]<10||b.leads.includes(a)||b.count>=3)return;
  if(later&&date>=119)return;
  const ageGap=y-(b.seen[key]||-99);
  const weight=priority-(priority<12&&random('chance-'+key)<.45?4.8:0)+random(key+a+date)*1.6-(ageGap<14?1.2:0)-(b.role[a]>=y-1?1:0)-(b.tones?.includes(tone)?1.4:0);
  pool.push({key,tone,weight,a,b:buddy||null,title,recall,lines,choices,later,fixture,stamp,y,date});
 }
 const dramas=people.filter(played),keepers=people.filter(i=>role(i)===0),stars=dramas.filter(a=>g(a)>0).sort((a,z)=>g(z)-g(a)),top=stars[0];
 const leaders=people.slice().sort((a,z)=>P(z).matches-P(a).matches);
 const pick=(a,key)=>a[Math.floor(random(key)*a.length)];
 const history=acts.filter(e=>e.y<y);
 const firstGoal=stars.find(a=>P(a).g===g(a));
 const enough=b.games.length;
 const oldMate=arr=>arr.filter(v=>people.includes(v.a)&&people.includes(v.b));
 const scorer=top&&N(top);

 const table=b.games,unplayed=people.filter(a=>!played(a)),shut=ga===0;
 const streakW=streak(table,v=>v.gf>v.ga),streakL=streak(table,v=>v.gf<v.ga);
 const veteran=leaders.find(a=>squad[a][4]),vacant=unplayed.find(a=>P(a).apps.slice(-3).every(k=>!k)&&P(a).apps.length>=3);
 const grab=(list,k)=>pick(list.filter(a=>!b.leads.includes(a)),k+date);
 const fanId='fans'+team,boardId='board'+team;
 const oldGame=past.find(q=>q.op===op);
 for(const d of b.draft){
  const n=them.find(t=>t[0]===d.id)?.[1];
  if(!n||d.y>=y||!played(d.a))continue;
  const a=d.a,other=N(d.id);
  put('pick','旧账',n+g(a)>=3?13:8,a,d.id,'如果还能选一次',
   '第'+d.y+'季选秀，同一轮里你从两名'+d.role+'中选了'+N(a)+'，没有选'+other+'。今天'+other+'进了'+n+'球，'+N(a)+(g(a)?'进了'+g(a)+'球。':'没有进球。'),
   ['记者把那年的候选名单摊在你面前：“再来一次呢？”',say(a,'先拿手把今天的比分遮上。当年教练可没拿到这一栏。')],
   [opt('把名单推回去，还是选他',N(a)+'把那张纸折好，问记者能不能带回家。',1),opt('我当年不满意的，是那轮只能选一个',other+'从旁边探过头来：“那现在有两个位置了吗？”')]);
  break;
 }
 if(final&&won){
  const a=keepers.find(a=>!played(a)&&P(a).finals.length);
  if(a)put('dad','家人',15,a,firstKeeper,'镜头怎么一直对着替补席',
   '门将'+N(a)+'曾在第'+P(a).finals.join('、第')+'季杯赛决赛出场，'+(P(a).finals.length>1?'都输了。':'那次输了。')+'今天球队夺冠，他没上场。',
   ['决赛前，他托你给父亲留了张票。散场后，他翻遍父亲拍的视频，一秒捧杯的画面都没找到。',
    '终场哨响，镜头一直追着他，从替补席跑到门前，一把抱住了'+(firstKeeper?N(firstKeeper):'队友')+'。',say(a,'爸，您坐那么远，怎么认出我的？'),'父亲把视频又倒回去了一次。“你从那头跑过来，我可一下就找到你了。”']);
 }
 const sulk=recent.slice().reverse().find(e=>e.k==='机会'&&unplayed.includes(e.a));
 const idle=sulk?.a||vacant;
 if(idle)put('console','赌约',sulk?8:6,idle,null,'他在掌机里解雇了你',
   sulk?N(idle)+'最近找你谈过出场机会，今天没上。':N(idle)+'连续三场没出场。',
   ['大巴最后一排，'+N(idle)+'在足球游戏里解雇了你，把自己任命为主教练。',say(idle,'您别生气。下一场我带队，我先看看到底有多难。'),'助教'+assistant+'递过来一个空信封：“跟下场的真实比分比一比？”'],
   [opt('就用他的首发，把游戏比分封起来','他把自己排进首发。助教收起纸条，约好下场赛后再拆。',1),opt('游戏里也让他坐板凳，再封比分','他对着游戏里的自己解释了五分钟。助教封好比分，下场赛后再拆。')],true);
 const drought=dramas.find(a=>role(a)===3&&P(a).dry>=5);
 if(drought)put('barber','赌约',7,drought,null,'理发店的两把椅子',
  N(drought)+'连续'+P(drought).dry+'次出场没进球。',
  [say(drought,'我已经剃了光头，还是不进。教练，下场我要进球了，您也来？'),'理发师看着你，脚已经踩在升降椅的踏板上。'],
  [opt('进一个，我也剃光头','理发师把你们的名字并排写下。他走出店门时笑了。',1),opt('进几个，我剃几道杠','他赶紧问理发师，最多能画几道。')],true);
 if(firstKeeper&&shut)put('eggs','街坊',5,firstKeeper,fanId,'守住这一碗',
   '今天'+N(firstKeeper)+'把球门守住了。球迷会的'+fan+'带来一家面馆的提议。',
   ['下场球队再不丢球，拿球迷会员证吃面就送鸡蛋。老板只算了自家看台的人数。',say(firstKeeper,'教练，客队也有会员证。您要不要先提醒他？')],
   [opt('两边都算，鸡蛋我来请','老板问能不能先看一眼客队订了几辆车。'),opt('只认本队会员证，请门将拍张海报','他找老板借了一个装鸡蛋的筐，说自己有个主意。',1)],true);
 if(league&&r===17&&m.gap<=3)put('mascot','赌约',10,leaders[0],boardId,'谁来穿这身衣服',
   '联赛还有最后一轮，'+(m.rank===1?'我们暂列第一。':'我们距榜首'+m.gap+'分。'),
   [say(boardId,'夺冠那天，我什么都愿意为球队做。'),say(leaders[0],'吉祥物请假了。您头围多少？')],
   [opt('夺冠就请董事长穿着它走完全程','队员们开始在地图上研究最远的路线。'),opt('让他穿着它领唱队歌','董事长试了试，隔着头套几乎听不见自己的声音。')],true);
 if(veteran&&league&&r===17)put('voice','家人',10,veteran,null,'最后一场的报幕员',
   N(veteran)+'本季结束后退役。下一场是联赛收官战。',
   ['广播员想录一条特别的进球播报，给他的告别短片用。',say(veteran,'能不能先别告诉我，谁来念我的名字？')],
   [opt('请他妈妈录','她打来电话，问能不能就按在家里那样喊。'),opt('把话筒交给他的老队友们','队友们决定，留最后半句给看台。')],true);
 const wet=grab(dramas,'rain');
 if(wet&&loss&&streakL>=2)put('rain','街坊',6,wet,null,'球员通道口的小黄伞',
   '球队连输'+streakL+'场，'+N(wet)+'冒雨去给最后几个孩子签名。',
   ['一个小球迷把伞塞给他：“你们下场还输了，我爸就不带我来了。”',say(wet,'伞留给我了，怎么还他？')],
   [opt('请他爸爸下场带他到车边来取','孩子在伞柄上写好了下一场的日期。'),opt('让全队签好名，下场亲手还他','签名从伞骨一直排到了伞尖。',1)],true);
 if(top&&won)put('bus','日常',4,top,null,'进球的人管音乐',
  scorer+'在今天的胜利中进了'+g(top)+'球。',
  ['他把队歌录成了摇篮曲。大巴司机说，再放一遍他就要停车睡了。',say(top,'那下一场有进球，回程总得让我放一次吧？')],
  [opt('唱现场，司机领唱','司机把歌词夹在了遮阳板上。'),opt('进一球放一遍，先听听全队意见','队友同意了，条件是把歌改成快版。',1)],true);
 const otherK=keepers.find(a=>a!==firstKeeper);
 if(firstKeeper&&otherK&&ga>=3)put('gloves','队友',6,firstKeeper,otherK,'手套里有别人的名字',
   '今天球队丢了'+ga+'球。'+N(firstKeeper)+'坐在门口，打算换掉这副手套。',
   [say(otherK,'用我的吧。下场要是还丢球，他们就得连我一起骂。'),say(firstKeeper,'那要是守住了呢？')],
   [opt('你们俩一起领掌声','两个人把名字都签在了掌心。',1),opt('先借一场，赛后当面还','他接过队友的手套，把原来那副收进了包底。')],true);

 const twin=stars[1],young=dramas.slice().sort((a,z)=>age(a)-age(z))[0],senior=dramas.slice().sort((a,z)=>age(z)-age(a))[0];
 const bench=grab(unplayed,'bench'),helper=dramas.find(a=>us.find(t=>t[0]===a)[2]>0);
 const oldest=leaders.find(a=>P(a).years.length>=3&&played(a));
 const former=them.find(([a,n])=>n&&P(a)?.years.length);
 if(former){
  const [id,n]=former,mate=dramas.find(a=>P(id).years.some(v=>P(a).years.includes(v)));
  if(mate)put('locker','旧账',10,mate,id,'门卡失效了',
   N(id)+'上一次穿本队球衣是在第'+P(id).years.at(-1)+'季。今天他为'+rival+'攻进了'+n+'球。',
   ['他边聊边跟着'+N(mate)+'走到我们更衣室门口，刷了三次卡。',say(mate,'还认得门，怎么就不记得往哪边进球了？'),say(id,'换个地方聊吧。好像有人把我开除了。')],
   [opt('把他带进去跟老队友打声招呼','他坐回原来的座位，先跟现在的主人说了句借过。',1),opt('在门口合张影，发给旧队群','他在群里回了张自拍。走回客队那一头，他的卡还是刷不开。')]);
 }
 const pair=oldMate(history.concat(recent)).reverse().find(e=>e.k==='物品'&&e.fight&&g(e.a)&&g(e.b));
 if(pair)put('truce','旧账',12,pair.a,pair.b,'合照里隔了一个球',
  '第'+pair.y+'季，'+N(pair.a)+'和'+N(pair.b)+'曾为'+(pair.item||'一件私人物品')+'闹到要被拉开。今天两人都进了球。',
  ['摄影师请两人挨近点。谁也不肯动。',say(pair.b,'这回球给他。我拿照片。'),say(pair.a,'洗两张吧。这次别为照片打一架。')]);
 const missed=oldMate(history.concat(recent)).reverse().find(e=>e.k==='机会'&&/教练失约/.test(e.fo||'')&&g(e.a));
 if(missed)put('iou','旧账',12,missed.a,null,'退回的欠条',
   '第'+missed.y+'季你答应给'+N(missed.a)+'出场机会，没能兑现。今天他进了球。',
   ['他从护腿板里抽出一张折得发白的日历，那天的日期还被圈着。',say(missed.a,'我进球的时候想了两个庆祝动作。把这个拿给您看，或者撕了。')],
   [opt('欠的是我，日历交给我保管','他把纸交给了你。那张日历后来贴在了你写首发名单的地方。',1),opt('为什么没撕？','“那天是我妈第一次来球场。票根粘在背面呢。”')]);
 if(top&&g(top)>=3)put('ball','家人',9,top,null,'比赛用球只剩一个',
   scorer+'单场进了'+g(top)+'球，拿到了比赛用球。',
   ['他答应把球送给父母。两人分开住，谁也不肯让对方保管。',say(top,'我爸刚发消息来，说他已经问到了能把球切成两半的师傅。')],
   [opt('每人放半年，我来签轮换协议','第二天，两家都把协议寄了回来。两边都勾了春节。',1),opt('问问他小时候第一个球还在不在','父亲沉默了一会儿：“在我这儿。今天这个给她吧。”')]);
 if(top&&age(top)>=26&&g(top)===2)put('twins','家人',6,top,null,'给谁的第二个进球',
   '赛后'+scorer+'刚说完，这两个进球献给家里的双胞胎。',
   ['两个孩子在视频那头吵了起来，都想要第一个。',say(top,'我说第二个也很漂亮，他们说第二个进的时候，爷爷已经带他们去找厕所了。')],
   [opt('把进球回放倒过来放','现在两人都有了第一个。爷爷小声问能不能顺便把找厕所那段剪了。'),opt('让两个人一起解说第二球','两个孩子喊进球的声音盖过了电视。他把那段录音设成了闹钟。',1)]);
 if(firstGoal&&P(firstGoal).matches>=4)put('coin','街坊',7,firstGoal,fanId,'那杯免费饮料',
   '这是'+N(firstGoal)+'在你手下的第一个进球。此前他已经出场'+(P(firstGoal).matches-1)+'次。',
   ['球场旁的饮料店曾说，他进第一球那天，全店免费。店主已经退休两年，今晚却坐在收银台边。','“我是来付钱的。接店的小两口又没跟他打赌。”',say(firstGoal,'他给我留了张小票，教练，您看看背面。'),'背面写着他每一次出场的日期。']);
 const back=stars.find(a=>P(a).priorDry>=5&&P(a).g>g(a));
 if(back)put('blank','队友',9,back,null,'录像里多出来的十秒',
   N(back)+'结束了连续'+P(back).priorDry+'次出场没进球的日子。',
   ['他让录像师剪掉今天的进球，只留出脚前的十秒。','他把画面停在球还没到脚下的一刻。替补席上已经有人站起来准备庆祝。',say(back,'我那时候都不信我能进。您看他们。')]);
 if(top&&role(top)===1)put('wrong','日常',6,top,null,'模型少了一块',
   '后卫'+scorer+'今天进了球，桌上足球厂商请他拍广告。',
   [say(top,'他们让我指一指，我是从哪儿进的球。'),'他把代表自己的小人往前推。铁杆卡住了。厂商把说明书翻到最后，也没找到让后卫跑到前场的办法。'],
   [opt('拿把螺丝刀，帮他拆下来','广告最后一秒，后卫连人带杆被举到了对方门前。'),opt('就拍卡住的这一段','海报上他扶着铁杆笑。下面写着“请看本人比赛，玩具暂时做不到”。',1)]);
 if(twin&&age(top)-age(twin)>=7)put('poster','队友',8,twin,top,'签过名的墙',
   age(twin)+'岁的'+N(twin)+'和'+age(top)+'岁的'+scorer+'今天都进了球。',
   [say(twin,'我小时候，床头墙上全是他的海报。'),say(top,'现在肯让我在上面签个名了？'),'他点开妈妈发来的照片。墙上已经贴成了他自己的。',say(twin,'我妈说您去也行，贴旁边，千万别挡着我。')]);
 if(young&&senior&&age(senior)-age(young)>=12&&I(young).matches<=4)put('ride','队友',7,young,senior,'家长接送区',
   '今天'+age(young)+'岁的'+N(young)+'和'+age(senior)+'岁的'+N(senior)+'一起出场。',
   ['场外有一群等家长的孩子。保安以为老队员是来接人的，把他领到了家长接送区。他干脆朝年轻队友喊了声“儿子”。',say(young,'爸，刚才助教说我踢得不好。'),say(senior,'哪儿不好？'),say(young,'他说我不该老给你传球。现在您去跟他说说，咱家什么情况。')]);
 if(oldest&&P(oldest).matches>=40)put('route','街坊',5,oldest,fanId,'报站录音',
  N(oldest)+'已为你带的球队出场'+P(oldest).matches+'次。球场门口的公交站请他录报站语音。',
  ['录了七遍，司机都说不像。直到一车孩子从训练场出来，趴在车窗上拍玻璃。',say(oldest,'别挤，一个一个来，都有位置！'),'司机按下停止键：“这句留下。早高峰有用。”']);
 if(helper&&I(helper).a>=3)put('assist','街坊',6,helper,null,'颁奖照片上没他',
  N(helper)+'今天又有助攻，本季已经送出'+I(helper).a+'次。',
  ['球迷会给他发了一座“最会帮忙奖”。照片里全队举着奖杯，偏偏少了他。',say(helper,'拍照的人够不到快门，我过去帮了一下。')],
  [opt('再来一张，我拍','第二张照片里少了你。他把两张拼在一起，给你们各留了半边肩膀。',1),opt('连同原话一起发出去','评论最多的一句是：“这奖还真没颁错。”')]);
 if(bench&&won&&gf>=3)put('receipt','队友',5,bench,null,'比分牌坏了',
   '球队进了'+gf+'球。'+N(bench)+'没有出场，却一直忙到散场。',
   ['看台角落的比分牌坏了。他拿白板写比分给后排的孩子看，擦到最后，笔没水了。','一个孩子追上来，要他在球衣上签名。',say(bench,'我又没上去。'),'“我坐得很低。今天几个球，全是你给我看的。”']);
 if(firstKeeper&&shut&&gf===0)put('zeros','街坊',8,firstKeeper,null,'免费洗车券',
  '两边都没进球。赞助商承诺每进一球送一张洗车券。',
  ['两队门将同时把车开到了洗车店。',say(firstKeeper,'我们俩一个球都没让进，店里是省了钱。我们的车呢？'),'店主看看门外的两辆车，递给他们一人一块海绵。“互相洗。谁先漏一块，谁付钱。”']);
 if(firstKeeper&&age(firstKeeper)>=25&&ga>=4&&ga<=9)put('cake','家人',7,firstKeeper,null,'数字蜡烛',
   N(firstKeeper)+'今天随队丢了'+ga+'球。他错过了家里的生日会，孩子给他留了一块蛋糕。',
   ['孩子把盒子里写着“'+ga+'”的数字蜡烛藏进抽屉，怕他想起比分。',say(firstKeeper,'我找了一圈没找到。刚才他睡了，我才看见他给那根蜡烛盖了条毛巾。'),'毛巾下面有张纸条。“今天你也累了。”']);
 if(oldGame&&oldGame.gf<oldGame.ga&&won&&top)put('ticket','旧账',8,top,fanId,'两张票要订在一起',
   '上次对阵'+rival+'，我们'+oldGame.gf+'比'+oldGame.ga+'输了。这次赢了，'+scorer+'也进了球。',
   ['球迷会送来一张上次的球票，要他签名。',say(top,'签今天这张吧？'),'“两张都得签。我儿子上次哭着说再也不来了。”','那孩子从父亲背后探出头：“我没说。我说的是再也不跟他坐一块，他哭得比我还响。”']);
 if(oldGame&&oldGame.gf===gf&&oldGame.ga===ga&&firstKeeper)put('loop','旧账',8,firstKeeper,null,'旧报纸又送来了',
   '上次碰到'+rival+'，从我们这边看也是'+gf+'比'+ga+'。',
   [say(firstKeeper,'报摊老板把两份报纸摆在一块，问我哪个是今天的。'),'他把手指按在合影里自己额头的位置。“这张。上回发际线还在这儿。”']);

 if(!league&&loss&&firstKeeper)put('exit','队友',7,firstKeeper,null,'走错的通道',
   '我们被'+rival+'淘汰了。'+N(firstKeeper)+'留在通道里等最后一名队友。',
   ['球童走过来，问输了球该走哪扇门。',say(firstKeeper,'跟我走。'),'孩子没跟上来。“我问的是你们。外边记者都在左边，我帮你们把右边那扇打开了。”']);
 if(!league&&won&&gf===ga&&firstKeeper)put('pen','队友',10,firstKeeper,null,'罚球顺序的背面',
   '球队通过点球大战赢下了杯赛。'+N(firstKeeper)+'把一张纸塞回袜子。',
   ['记者追问是不是研究过每个罚球手。他把纸展开，朝外那面写满了箭头。','背面只有一行字。“想不起来就随便扑。回来的时候我们都在这里。”']);
 if(top&&loss)put('mute','家人',6,top,null,'静音的进球集锦',
   scorer+'进了球，球队输了。他回家后连手机都不愿意看。',
   ['妹妹剪了一段视频，只留了进球后他做鬼脸的那一秒，反复播放。',say(top,'你不嫌烦？'),'她把手机转给你看。“他一输球就不接电话。我就截下这一秒。我妈问他好不好，我给她看这个。”']);
 if(firstKeeper&&streakW>=3)put('socks','队友',7,firstKeeper,chair?boardId:null,'连胜的秘密',
   '连续赢了'+streakW+'场，门将'+N(firstKeeper)+'坚持那双幸运袜子不能洗。',
   [say(boardId,'你们谁能说服他？明天赞助商来参观。'),'队务偷偷把你拉到一边。“一直是我洗的。他每晚闻一闻，还说运气越来越好了。”'],
   [opt('保密，给队务也留个连胜奖金的名额','队务摇头：“给我一台烘干机吧，阴天我比他紧张。”'),opt('把秘密告诉门将','他松了口气。“那我能亲手洗了吗？我也快受不了了。”',1)]);
 if(young&&age(young)<=20&&I(young).matches===1)put('debut','家人',6,young,null,'比赛证明',
   '这是'+N(young)+'本季第一次上场。家里要一份有教练签名的出场证明。',
   ['你签完，家里又打来电话，说只差一个地方。','“教练，能不能写上几点下班？他跟我们说职业球员踢完比赛都要复盘到凌晨三点。”'],
   [opt('写上今天散会的时间','他默默把背包里的游戏机交给了助教。'),opt('让他亲自打电话解释','他拨通电话，老实交代了复盘的是哪款游戏。',1)]);
 if(bench&&P(bench).matches&&age(bench)>=27)put('tailor','家人',5,bench,null,'袖口多了个扣子',
  '今天'+N(bench)+'没有上场。散场后，他却要走了自己那件没穿过的球衣。',
  ['他把球衣铺平，拆下袖口里多缝的一颗扣子。',say(bench,'我爸手不太听使唤了。医生让他每天练习扣扣子，他嫌丢人。'),'“我就说更衣室的洗衣机老刮坏衣服，队里离不开他。”']);
 if(bench&&P(bench).matches===0&&enough>=5)put('sticker','街坊',6,bench,fanId,'最难抽到的那一张',
  N(bench)+'一直没能在你手下出场。本季的球星卡却已经印好了。',
  ['一个孩子抱着卡册堵在门口，问能不能拿三个队长换一个他。',say(bench,'我有这么值钱？'),'“全班就我相信你真在这支队里。你能陪我去见见他们吗？”'],
  [opt('给他们拍一段更衣室点名视频','他对着镜头连答三声到。第三声，是全队陪他一起喊的。',1),opt('把孩子们请来参观训练','他站到队伍最前面，等着被认出来。')]);
 if(top&&P(top).g>=10&&P(top).g-g(top)<10)put('ten','家人',8,top,null,'第十个结',
   '这是'+scorer+'在你手下进球数达到两位数的那场比赛。',
   ['小时候每进一个球，爷爷就在他的球网上打一个结。后来他去了外地踢球。','今天寄来一小块球网，正好十个结。附信里问：“这边转播只拍进球。被吹掉的，你还算吗？”']);

 // Personal history, with no invented past matches.
 const rookie=stars.find(a=>P(a).years.length>1&&!P(a).lastYearGoals&&P(a).lastYearApps>=5&&I(a).g===g(a));
 if(rookie)put('empty','旧账',9,rookie,null,'这一页终于能交稿了',
   N(rookie)+'上季出场'+P(rookie).lastYearApps+'次，一球没进。今天进了本季第一球。',
   ['俱乐部摄影师交来一张去年的年鉴样稿。“这是去年给他进球照留的位置。”','你把今天的照片放上去，大小正好。',say(rookie,'日期能不能别剪掉？寄给我小学老师看看。她一直说，我写作业只要不催就能拖到明年。')]);
 const meets=dramas.find(a=>P(a).matches===50||P(a).matches===100||P(a).matches===150);
 if(meets)put('count','家人',9,meets,null,'还差一场',
   N(meets)+'在你手下第'+P(meets).matches+'次出场。俱乐部让他举起纪念球衣。',
   ['看台上的母亲也举起一件，背后的数字比他的少一。记者问她是不是记错了。','“有一场我住院没去。这是我陪他踢的场数。”'],
   [opt('给她也拍一张里程碑照片','母子俩站在一起。她把自己的球衣往旁边让了让，怕挡着儿子的数字。',1),opt('把两件球衣挂在一起','工作人员在两件球衣中间贴了张标签。“只缺席一次。”')]);
 const returning=dramas.find(a=>P(a).apps.slice(-4).join()==='false,false,false,true');
 if(returning)put('dent','队友',6,returning,null,'替补席上的凹痕',
   N(returning)+'连续缺席三场后，今天终于上场。',
   ['他趴在替补席底下找东西。队务说，那个被他坐出凹痕的旧座椅已经换掉了。',say(returning,'我知道。下面有张纸，给下一个坐这儿的人。'),'队务拍了拍新椅子。“放心，给你贴回去了。”','上面只有五个字。“鞋带先系好。”']);
 const con=stars.find(a=>P(a).lastGoal===b.round-1);
 if(con)put('alarm','家人',6,con,null,'进球的闹钟',
   N(con)+'连续两场进球。两次庆祝，他都指了指手腕。',
   ['记者以为这是在提醒教练多给他时间。他拿出手机，给大家看了两条发给哥哥的语音。',say(con,'他上夜班，让我进球了再叫醒他。'),'下面是刚收到的回复。“求你了，下一场先攒着。”']);
 const king=stars.find(a=>P(a).oldOpp?.[op]&&P(a).oldOpp[op].y<y);
 if(king)put('flag','旧账',8,king,null,'横幅的另一面',
   '第'+P(king).oldOpp[op].y+'季，'+N(king)+'就攻破过'+rival+'的球门。今天又进了。',
   ['对面看台拉起一条横幅。“求求你，转会来我们这儿吧。”',say(king,'上一次他们写的可不是这个。'),'球迷把横幅翻了个面。背面还是上次那句。“别让我再看见你。”'],
   [opt('请他朝看台鞠个躬','对面把横幅来回翻了好几次，最后还是把邀请那面留在了外头。',1),opt('悄悄问他动心了没有','“有一点。您看，他们连下一回的布料钱都省好了。”')]);
 const a=grab(dramas,'plain'),x=N(a);
 if(a){
  const v=I(a).matches,t='今天是'+x+'本季第'+v+'次上场。';
  if(v>=2)put('map','街坊',3,a,null,'从看台到球场有多远',t+'赛后，一个孩子要他在球场地图上标出自己以前坐的位置。',
   ['他画了个圈。孩子量了量，从那个座位到草皮，沿台阶走只有四十多步。','“你走了多久？”',say(a,'我啊。从小学三年级走到现在。')]);
  if(v>=3)put('audio','家人',3,a,null,'一场只有一个人的转播',t+'他每次踢完都要找助教借录像。',
   ['原来爷爷眼睛看不清，他得把整场解说一遍。助教戴上耳机听了十分钟。','“怎么一直在说你往哪儿跑，球呢？”',say(a,'老爷子说，球又不是他孙子。')]);
  if(v>=4)put('shirt','日常',3,a,null,'签名练习册',t+'他在停车场被孩子拦住，在练习册上签了名字。',
   ['等人走了，助教才看见那页纸上印着“请家长确认”。',say(a,'我刚给谁签了什么？'),'半小时后，那孩子带着妈妈跑了回来。“我妈说她也想要一个。背面空着。”']);
  if(v>=5)put('statue','街坊',3,a,null,'最矮的雕像',t+'街口的孩子用纸箱做了个等身的他。',
   ['第二天只剩下半截，齐腰断了。你陪他去问怎么回事。','“楼上奶奶坐轮椅从窗户看比赛。昨天你挡住她了。”',say(a,'咱们给它做个坐着的吧。就坐奶奶旁边。')]);
  if(v>=6)put('boots','队友',3,a,null,'拍卖会上的左脚',t+'赛后，慈善拍卖把他的球鞋分开卖了。',
   ['左脚的成交价是右脚的五倍。他在更衣室一遍遍看比赛录像，想知道差在哪。','助教'+assistant+'看不下去了。“那只里头，你忘了把车钥匙拿出来。”']);
  if(v>=7)put('bell','家人',3,a,null,'请把终场哨剪掉',t+'有人向俱乐部要了一份没有终场哨的比赛录像。',
   [say(a,'我家的狗认得这声哨。它一听见就叼着牵引绳去门口等我。'),'他把手机递过来。监控里，小狗还蹲在玄关。','“有时客场，回去得坐一晚上的车。”']);
  if(v>=8)put('chalk','街坊',3,a,fanId,'不许擦的白线',t+'散场时，球迷会代表'+fan+'请他去附近的小球场看一眼。',
   ['两个孩子吵了半天，谁也说不清上次那脚球到底进没进。'+x+'问有没有录像。','两个孩子都摇头。“上次您陪我们踢，守门的就是您呀。”',say(a,'教练，我能申请看一下录像吗？')]);
  if(v>=9)put('clock','家人',3,a,null,'快了八分钟的表',t+'他请队医帮父亲把手表调准。',
   ['父亲转身又把表拨快了八分钟。',say(a,'我小时候怕训练迟到，他就这么骗我。现在我都'+age(a)+'了。'),'父亲看了看你。“他昨天是几点到的？”']);
  if(v>=10)put('cafe','日常',3,a,null,'保留座位',t+'他按惯例去街角吃夜宵，老板却把他的老位置让给了别人。',
   ['座位上是个紧张得背不出菜单的年轻人。老板说，今晚是他第一次约会。',say(a,'懂了，我去后厨。'),'老板把围裙递给他。“上回你第一次约会，坐在这儿的人也是这么干的。”']);
  if(v>=11)put('mic','队友',3,a,null,'忘关的话筒',t+'采访结束后，话筒还开着。',
   ['直播间的观众听见他问：“你觉得我刚才回答得怎么样？”','“挺好。就是下回夸教练的时候别看手心。”',say(a,'教练，那上面写的是赞助商的全名。我给您看看。')]);
 }

 // Even when scorers and lineups hardly change, a season leaves a trace.
 const veteranBench=unplayed.filter(id=>!b.leads.includes(id)).sort((u,v)=>I(u).matches-I(v).matches)[0];
 if(veteranBench&&enough>=7){
  const id=veteranBench,n=N(id),k=I(id).matches;
  if(k<enough/2)put('radio','街坊',4,id,fanId,'请替我看十分钟',
    '前'+enough+'场比赛，'+n+'只上了'+k+'场。今天散场后，一位没进场的父亲向他道谢。',
    ['这位父亲在球场外摆摊，没法进去看球。他女儿每次当球童，'+n+'就替他拍十分钟视频。',
     say(id,'今天她坚持让我把镜头转过来。'),'视频里，小姑娘指着替补席说：“叔叔，你下一次上场，我也替你爸拍。”']);
  if(k===0)put('pocket','队友',5,id,null,'不用退了',
    n+'本季还没出过场，客场回来，他问队务能不能换一件大衣。',
    ['原来他每场都替上场的队友保管东西。口袋里有三条项链、两张停车卡，还有一颗刚掉的乳牙。',
     say(id,'这是队友女儿的。说比赛结束前得压在枕头下，我现在怎么走得开？')],
    [opt('我替你看着，你去还牙','第二天你的办公室门口贴了张“贵重物品寄存处”。',1),opt('让孩子来找我们','小姑娘带来一枚硬币。“我听说你一直在等机会。这是我昨天许愿剩的。”')]);
 }
 if(a&&enough>=5){
  const lead='今天'+x+'踢完了本季第'+I(a).matches+'场比赛。';
  put('sleeve','家人',2,a,null,'一条越来越短的围巾',lead+'他让摄影师专门拍了一张自己举着短围巾的照片。',
    ['家里每次有人第一次来现场，就从祖母织的长围巾上拆下一段，织成一双小袜子给孩子。',say(a,'本来以为够用到我退役。'),'他伸手一比。“我姐今天在家族群里说，是双胞胎。”']);
  put('second','日常',2,a,null,'无人认领的最佳球员',lead+'更衣室门口放着一座手工奖杯。',
    ['底座上刻着“跑得最远的人”。队员们争了半天，谁也不服。',say(a,'等等，下面还有一行。'),'“献给今天从七百公里外骑车来看球的爸爸。爸爸，你又坐错看台了。”']);
  put('translation','队友',2,a,null,'请翻译得短一点',lead+'采访前他特地请助教站在身边。',
    ['记者讲的是本地方言。'+x+'从头到尾点头，等人家说完，还是转身看着助教。',
     '“你不是听得懂吗？”',say(a,'听得懂。我刚才答应了教练，碰上这种问题，先在脑子里过一遍。您帮我多争取几秒。')]);
  put('keys','街坊',2,a,fanId,'失物招领处的常客',lead+'失物招领处的工作人员叫住了他。',
    ['看台上有位老人每次都捡到同一张签名照。工作人员以为老人想多要一张，今天特地等他。','老人摊开双手。“我放在隔壁空座上的。老伴走了，她以前最喜欢看他踢。”',
     say(a,'那我再签一张吧。这张写上她的名字。')]);
  if(age(a)>=28)put('letter','家人',2,a,null,'写给十年前的自己',lead+'俱乐部请他给十年前的自己写封信。',
    ['他只写了一行。“周六别坐早班车。”助教问，那天是不是有场不该去的试训。',
     say(a,'晚一班车上有个姑娘。后来我们一起坐了七年。再早一班，我就遇不见她了。')]);
  put('order','日常',2,a,null,'更衣室的菜单',lead+'他抱着一摞球衣冲进餐厅，问今晚谁点的外卖。',
    ['前台把给洗衣店的袋子和给球队的晚餐弄反了。手机刚好响起，洗衣店发来一张照片。','十几盒饭按球衣号码排成了首发阵型。'+assistant+'放大照片：“谁把我调去守门了？”']);
  put('ticketStub','家人',2,a,null,'一张折成飞机的票',lead+'场边飞来一架纸飞机，展开是一张球票。',
    ['背面写着“今天有人夸你，我替你说谢谢了”。',say(a,'我妹听不见。以前看球，大家一喊她就以为在骂我。'),'他把票重新折好。“今天有人教她看口型了。”']);
  put('finger','队友',2,a,null,'合影要重拍',lead+'队里收到了新赛季的全家福，'+x+'说少了一个人。',
    ['所有号码都在，连伤员都到了。他指了指照片右下角，那里只有半截手指。',say(a,'他给我们拍了十年。咱们就不能买个三脚架吗？')],
    [opt('我来按快门，请摄影师入队','摄影师把你拽回来，掏出遥控器。“我一直有。以前没人叫我进来。”',1),opt('下回全队去他家照相馆','摄影师连夜把橱窗里最大的婚纱照撤了，空出一整面墙。')]);
 }
 if(!pool.length)return null;
 const sorted=pool.sort((u,v)=>v.weight-u.weight),best=sorted[0];
 const target=[3+Math.floor(random('open')*4),10+Math.floor(random('middle')*4),16+Math.floor(random('end')*3)][b.count];
 if((best.weight<10&&enough<target)||(best.weight<11&&enough-b.lastPick<3))return null;
 if(best.weight<5.5&&enough<target+2)return null;
 if(best.weight<2&&b.count>=2)return null;
 if(b.count===2&&best.weight<7.9&&random('extra')<.45)return null;
 b.count++;b.lastPick=enough;b.seen[best.key]=y;b.leads.push(best.a);b.tones.push(best.tone);b.role[best.a]=y;
 return best;
}
export function settle(b,e,j,id,seed){
 if(e.later)b.open={id,key:e.key,a:e.a,j,pred:[0,1].map(i=>Math.floor(roll([i,seed,e.y,e.date,e.a,j].join('|'))*4))};
}
