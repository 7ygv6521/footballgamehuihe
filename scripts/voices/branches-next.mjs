export function testCareer(tape,mode='natural'){
 const club=['海港城','江南联','山城竞技','北川','滨海蓝星','松林','河西联','南岭','东湖城','西湾'];
 const h=s=>{let z=2166136261;for(const a of s)z=Math.imul(z^a.charCodeAt(),16777619);return z>>>0};
 const die=(key,n)=>h(tape.seed+'|'+key)%n, name=id=>tape.names[id];
 const released=[],grievance={},archives=[],camera=[],history=new Map();
 const career={},lastTeam={},pass=[],stories=[],used=new Set,letters=[],previews=[],M={keeper:0,farewell:0,wrong:0,checks:0,risk:0};
 const gates=(type,y)=>!used.has(type);
 const add=(type,title,recall,beat,dilemma,end,grade,evidence,who,extra={})=>{
  if(used.has(type))return;
  if(/undefined|NaN|\+club\[|\+n\(/.test([recall,beat,dilemma,end].join(''))||!who.every(id=>name(id))||!evidence.length||JSON.stringify([recall,beat,dilemma,end]).includes('undefined'))throw Error(type+' missing data');
  used.add(type);
  stories.push({seed:tape.seed,y,day,type,title,recall,beat,dilemma,end,grade,evidence,who,...extra});
 };
 let y,day,unpaid=[],prediction,fan,star,flag,shirt,playerGame,barber,ball,pledge,failed=[];
 const mind=(type,words)=>{const pick=mode==='flip'?1-die(type,2):die(type,2);return {pick,says:words[pick],options:words}};
 const stopped={},fired=new Set;
 const past=(id)=>career[id]??={played:0,goals:0,years:[],cup:[],gap:0,late:[],last:0};
 const finals=new Map();
 const retired=(id,v)=>v[2]+1>=34+h(id)%4+(v[1]===0?2:0);
 for(const record of tape.seasons){
  const {y:year,all,draft,staff}=record;y=year;day=-1;
  const ids=Object.keys(all).filter(i=>all[i][0]===0),n=name;
  const manager=n(record.coach),as=staff[0],doctor=staff[3];
  const bypos=i=>['门将','后卫','中场','前锋'][all[i][1]];
  
  const good=ids.filter(i=>!all[i][4]&&retired(i,all[i])&&past(i).played>0);
  M.farewell+=good.length; M.keeper+=good.filter(i=>all[i][1]===0&&past(i).goals===0).length;
  for(const i of ids)past(i).years.push(y);
  for(const [selected,...rest] of draft){
    if(!ids.includes(selected))continue;
    for(const other of rest){
     if(!all[other]||all[other][0]===0||all[selected][1]!==all[other][1])continue;
     pass.push({a:selected,b:other,otherClub:all[other][0],origin:y,quote:'这一次，我签'+n(selected)+'。',pos:bypos(selected)});
    }
  }
  let streak=0,head={},top=[],lastPlayer={},todayCup=0;
  const cold={},scoreless={};let leagueGP=0,goalsFor=0,goalsAgainst=0;
  const first=ids.filter(id=>past(id).played>=20&&all[id][1]===3).sort((a,b)=>past(b).goals-past(a).goals)[0];
  const newPair=ids.filter(id=>past(id).years.length===1&&all[id][2]<=20&&all[id][1]!==0);
  const special=good.slice().sort((a,b)=>past(b).played-past(a).played)[0];
  const waiting=[];
  let resolveFarewell=null;
  let nextActions=record.acts.slice();
  const before=({op,r,kind,date,pre})=>{
   day=date;const rival=club[op],round=kind==='league'?'联赛第'+r+'轮':['杯赛资格赛','杯赛八强','杯赛半决赛','杯赛决赛'][r];
   while(nextActions.length&&nextActions[0][0]<date){
    const [d,k,a,b,e,j,fd,fo,item]=nextActions.shift();
    if(k==='婚礼'&&d===date-1)waiting.push({a,b,e,j,fd,fo,d});
    if(k==='机会'&&j===2)grievance[a]={y,d,b,word:'我没有办法保证你出场。'};
    if(k==='物品'&&item)archives.push({a,b,item,y,d});
    if(k==='兴趣'&&item)camera.push({a,b,item,y,d});
    if(k==='机会'&&j<2)unpaid.push({y,a,b,e,d,j});
    
    
   }
   const gap=pre[0][1]-pre.find(u=>u[0]===0)[1];
   const last=kind==='league'&&r===18;
   const prePressure=last&&gap<=3;
   if(prePressure)M.risk++;
   if(prePressure&&special&&all[special][1]===0)M.inRace=(M.inRace||0)+1;
   const seal={y,date,r,op,round,prePressure,gap};
   if(gates('董事长',y)&&last&&gap<=3){
    seal.flag=mind('flag',['当众答应。如果夺冠，董事长穿吉祥物服，我负责牵着他绕场。','不跟董事长赌冠军。谁在庆功宴上唱歌，让替补席投票。']);
   }
   if(good.some(id=>all[id][1]===0&&past(id).goals===0)&&prePressure)M.keeperRace=(M.keeperRace||0)+1;
   if(special&&gates('告别',y)&&last&&past(special).played>=20){
    seal.farewell={a:special,gp:past(special).played,quote:mind('last',['请家人念他的名字。','把话筒留给他自己。'])};
   }
   if(gates('掌机',y)&&kind==='league'&&r>=5&&r<=16&&!playerGame&&die('device'+y+r,3)===0){
    const a=ids.filter(i=>all[i][1]!==0&&past(i).late.length>=4&&past(i).late.slice(-4).filter(Boolean).length<=2&&grievance[i]&&y-grievance[i].y<=1).sort((a,b)=>all[b][3]-all[a][3])[0];
    if(a){
     const ch=mind('phone',['让他把游戏里的比分写下来，交给助教封好。','请他把他自己从游戏的首发撤下来，再模拟一次。']);
     const pred=[die('pg1'+a+ch.pick,4),die('pg2'+a+ch.pick,3)];
     playerGame={a,y,day,op,pred,ch};
    }
   }
   if(gates('球衣',y)&&!fan&&kind==='league'&&r>=4&&r<=15){
    const pair=ids.filter(i=>past(i).goals>=3&&all[i][1]===3).slice().sort((a,b)=>past(b).goals-past(a).goals);
    if(pair.length&&newPair.length&&die('scarf'+y,3)===0){
      const a=newPair[0],b=pair[0];
      if(a!==b&&!past(a).goals)fan={a,b,y,day,name:rival,consent:mind('kid',['让孩子自己选。','跟家长商量，把两件都给他。'])};
    }
   }
   if(gates('零封',y)&&kind==='league'&&r===6&&goalsAgainst>=8){
    const a=ids.filter(i=>all[i][1]===0).sort((a,b)=>past(b).played-past(a).played)[0];
    seal.cafe={a,ga:goalsAgainst,ch:mind('cafe',['接下赌约，鸡蛋算我的。','不拿门将开赌，零封就让老板上队里的海报。'])};
   }
   if(kind==='league'&&r>=7&&r<=14&&gates('理发店',y)&&!barber){
    const a=ids.find(i=>all[i][1]===3&&past(i).gap>=5&&past(i).goals>=1);
    if(a&&die('shave'+a+y,3)===0)barber={a,y,d:day,gap:past(a).gap,ch:mind('barber',['我陪他剃，进一个就算。','让他拿我打赌，进几个我就在头上剃几道杠。']),left:3};
   }
   if(gates('写真',y)&&!shirt&&kind==='cup'&&r===2&&y>=2){
    const a=ids.filter(i=>all[i][1]!==0&&past(i).played>20).sort((a,b)=>past(a).goals-past(b).goals)[0];
    if(a&&past(a).goals===0)shirt={a,y,d:day,prior:past(a).played,ch:mind('photo',['先给他拍一张庆祝照，洗出来封在相框里。','让全队陪他排练一次。'])};
   }
   if(kind==='league'&&r===1&&gates('同城',y)&&!pledge){
    const a=ids.find(i=>past(i).played>=18&&all[i][1]===0&&!past(i).cup.length);
    if(a&&die('go'+y,2)===1)pledge={a,y,d:day,record:past(a).played,ch:mind('dad',['我保证，真进了决赛，给他爸留张票。','别让他爸一个人去。把我的家属票也给他。'])};
   }
   previews.push(JSON.stringify([seal,fan,playerGame,barber,shirt,pledge]));
   return seal;
  };
  for(const m of record.matches){
   const {op,r,kind,date,pre}=m;
   const seal=before({op,r,kind,date,pre});const {round}=seal;
   const rival=club[op],[gf,ga]=m.g,us=new Map(m.us.map(v=>[v[0],v[1]])),them=new Map(m.them.map(v=>[v[0],v[1]]));
   const score='海港城 '+gf+'比'+ga+' '+rival;
   const fixture='第'+y+'季'+round+'，'+score;
   if([...us.values()].reduce((a,b)=>a+b,0)!==gf||[...them.values()].reduce((a,b)=>a+b,0)!==ga)throw Error('score mismatch');
   M.checks++;
   for(const a of ids){const p=past(a);p.late.push(us.has(a));if(!us.has(a))continue;p.gap=us.get(a)?0:p.gap+1;p.goals+=us.get(a);p.played++}
   for(const [id,g] of them)if(g&&past(id).played&&gates('广播',y)){
    const ex=past(id);
    const cup=kind==='cup'&&r===3, decisive=gf<ga&&gf>=ga-g;
    const quote=mind('announcer',['请以前的队友替他念名字。','让播音员照过去的规矩，只念姓，把名字留给看台。']);
    add('广播','这次，请别跟着喊','第'+ex.years.at(-1)+'季，'+n(id)+'还在海港城。此前他为你出战'+ex.played+'场，进'+ex.goals+'球。','球迷会的播音员把一段集体观赛的录音发给了你。报到对方进球的人时，他嘴比脑子快，又像以前一样拉长了声音。底下几百个人接得一字不差。','有球迷想把这段录音剪掉。给他补录一段吧，最后一句由谁来念？',quote.pick?'播音员：“那我得留半拍。大家喊他名字的时候，根本没看他穿哪件衣服。”':'老队友发来一段语音。头一句是“恭喜”，第二句就让你掐掉。你点开听了一遍：“你小子就不能下周再进？”',decisive||cup?'反转':'回忆',[fixture,n(id)+'为'+rival+'进'+g+'球'],[id],{quote,decisive});
   }
   for(const q of pass){
     if(y-q.origin<2||!them.get(q.b)||!us.has(q.a)||!gates('选秀',y))continue;
     const {a,b,origin,quote,pos,otherClub}=q;
     const both=us.get(a)>0,hat=them.get(b)>1;
     if(!both&&!hat&&gf>=ga)continue;
     add('选秀','重选一次呢','第'+origin+'季的选秀，同一张候选表里有两名'+pos+'。你在那一轮选了'+n(a)+'，'+n(b)+'当季去了'+club[otherClub]+'。',n(b)+'今天为'+rival+'打进'+them.get(b)+'球。'+(both?n(a)+'也为你进了'+us.get(a)+'球。':'赛后发布会最后一排坐着你当年挑中的'+n(a)+'。')+'记者把那张旧表递过来：“重选一次呢？”','你低头看了一眼。有人刚用笔把两个人的名字都圈了起来。',both?'“我当年真正不满意的，是那一轮只能选一个。”':gf>ga?'记者问了两遍。'+n(a)+'把比分牌往他那边转了转：“您要不也问问赢球的那边？”':gf===ga?'“再选一次，我打算把名单往后藏一藏。”'+n(a)+'笑了：“别让隔壁队看见他。”':them.get(b)>=3?'你还没接过话筒，'+n(a)+'先伸手了。“您要把那张纸给教练，得把今天的比分先遮上。当年他可没拿到这一栏。”':n(a)+'接过纸，在自己的名字下面签了字，又把它递回去。“第一年我就想找他换球衣。今天您离他更近，帮我问问？”',both||hat?'反转':'回忆',[fixture,'候选表第'+origin+'季；两人同场'],[a,b],{both,hat});
   }
   if(playerGame&&playerGame.y===y&&playerGame.day===day&&playerGame.op===op){
    const {a,ch,pred}=playerGame;
    const right=gf===pred[0]&&ga===pred[1],scoreA=us.get(a)||0;
    const fired='助教'+as+'把一台掌机放到你桌上。“他把自己调成首发了。”“这有什么？”“他先把您解雇了。”';
    const memory='第'+grievance[a].y+'季第'+grievance[a].d+'天，'+n(a)+'想多踢几场，你没给保证。最近四场他又有至少两场没上。';
    const paper='纸条上是海港城 '+pred.join('比')+' '+rival+'。';
    const result=right?'助教拆开纸条，核了两遍比分。'+n(a)+'没笑：“那……我能领两份工资吗？”':scoreA?'他指着真正的赛后统计：“您再核对一遍。比分我猜错了，可那份首发我没排错吧？”'+(scoreA>1?'他进了'+scoreA+'个。':'海港城的进球里有他一个。'):!us.has(a)?'他在游戏里给自己办了转会。第二天拿着掌机来问你：“这回您要不要读档？”':'他默默按下了重新开始。助教伸手拦住他：“等会儿，先把他聘回来。”';
    add('掌机','教练，你的合同还剩一个存档',memory,fired,ch.says,paper+(ch.pick&&!us.has(a)?'第二天他把两份名单订在一起。游戏和现实都没让他上。他叹了口气：“原来是我当了主教练，也一样。”':ch.pick&&scoreA?'他把掌机倒扣在桌上：“教练，您比我会用我。”':result),right||scoreA?'反转':'日常',[fixture,'海港城赛前在掌机中的比分 '+pred.join('比'),'当事人'+(us.has(a)?'出场':'未出场')], [a],{ch,right,scoreA});
   }
   if(seal.cafe){
    const {a,ga:against,ch}=seal.cafe;
    const kept=ga===0&&us.has(a);
    if(kept){
     add('零封','老板，今天只要清汤','开季头五轮，你们丢了'+against+'球。球场边的面馆挂了张纸：“下场联赛零封，凭球迷证免费加蛋。”','门将'+n(a)+'把纸拍给了你：“老板刚打电话问，能不能改成免费加葱？”',ch.says,ch.pick?'第二天海报上，门将抱着球，老板抱着一筐鸡蛋。海报底下是小字：“都是我一个人守的。”':'老板对着计算器按了半天：“主教练，刚才客队球迷会打电话来，问咱们认不认他们的证。”','反转',[fixture,n(a)+'出场，全队零封'],[a],{ch});
    }
   }
   if(barber&&barber.y===y&&us.has(barber.a)){
    const {a,gap,ch}=barber;barber.left--;
    if(us.get(a)>0||barber.left===0){
     const number=us.get(a);
     const finish=number?(ch.pick?(number===1?'理发师问剃哪边。你说随便。“那不行，他说了，要剃在他进球的那边。”':'理发师把推子关了：“您当时说的是一道杠，还是进一个一道杠？”'):n(a)+'坐上了理发椅，掀开帽子。理发师看了看他的头发，又看了看你：“这单我只能收一个人的钱。”'):'第三场散场，理发师把订金退了。'+n(a)+'没接：“还给教练吧。我还想续三场。”';
     add('理发店','他终于又开始盯着球门了','约定前，'+n(a)+'已连续'+gap+'次出场没有进球。','他在理发店给你留了个位子。“接下来三次出场，我只要进一个，咱俩一起换发型。您敢不敢？”',ch.says,finish,number>1?'反转':'日常',[fixture,n(a)+'本场'+number+'球'],[a],{ch,number});barber=null
    }
   }
   if(fan&&fan.y===y&&us.has(fan.a)&&us.has(fan.b)){
    const {a,b,consent}=fan;
    if(us.get(a)>0&&past(a).goals===us.get(a)){
     add('球衣','两个名字','季初，'+n(a)+'刚进海港城，还没有本队进球。一个小球迷把他的名字印在了'+n(b)+'的球衣上。','家长说是孩子自己挑的，店员以为印错了，问能不能换。',consent.says,'今天'+n(a)+'进球了。孩子跑到场边，把另一件球衣翻过来给你看。上面印的是'+n(b)+'。\n“我没有印错。我就两件衣服，我跟我爸一人一个名字。”','回忆',[fixture,'两人同场'],[a,b],{consent});
    }fan=null;
   }
   if(shirt&&shirt.y===y&&date>=shirt.d&&us.get(shirt.a)){
    const {a,prior,ch}=shirt;
    add('写真','不许临时换动作','杯赛半决赛前，'+n(a)+'已为你踢过'+prior+'场，进球一栏还是空的。','摄影师问他想怎么庆祝第一个球。他愣了半天：“这……我没练过。”',ch.says,'等真的进了球，'+n(a)+'转身就往教练席跑。摄影师来找你：“麻烦再进一个。刚才全是背影。”','反转',[fixture,'生涯记录中的首个本队进球'],[a],{ch});
    shirt=null;
   }
   if(pledge&&!ids.includes(pledge.a))pledge=null;
   if(pledge&&kind==='cup'&&r===3&&gates('家属票',y)&&ids.includes(pledge.a)){
    const {a,ch,record:played}=pledge;
    const previous=finals.get(a)||[];
    if(!us.has(a)&&y>pledge.y){
     add('家属票','决赛里最好的两个座位','第'+pledge.y+'季，门将'+n(a)+'已经为你出场'+played+'次。父亲想现场看儿子踢一场决赛。','他来要一张票。你当时说：“'+ch.says+'”','第'+y+'季，海港城真的进了决赛。可'+n(a)+'没有登场。'+(previous.length?'他之前踢的杯赛决赛是'+previous.join('、')+'。':''),record.cup===0?'他把奖牌翻了个面，低头跟父亲说：“爸，偏偏是我没上的这场。”\n父亲把手机递给他。视频里没拍到举杯，只有终场后他一路跑去抱另一个门将。\n“你从那头跑过来，我可一下就找到你了。”':'他爸坐在看台上，等人都走了才发来消息：“出来吃饭吧，今天你不用跟我复盘了。”','反转',[fixture,n(a)+'未出场'],[a],{ch});
    }
   }
   if(kind==='cup'&&r===3)for(const [id] of us){if(!finals.has(id))finals.set(id,[]);finals.get(id).push('第'+y+'季 '+gf+'比'+ga)}
   if(kind==='cup'&&r===3)pledge=null;
   if(seal.farewell&&us.get(seal.farewell.a)){
    const {a,gp,quote}=seal.farewell;
    add('告别','念慢一点','在你手下踢过'+gp+'场的'+n(a)+'，下赛季就到退役年龄了。','最后一轮联赛，广播员问你，万一今天他进球，谁来念他的名字？',quote.says,quote.pick?'他拿到话筒只说了姓。剩下的字，全让队友喊完了。':'他妈妈念出了他的小名。看台安静了一下，接着全场跟着喊起了那个从没印在球衣上的名字。','反转',[fixture,'老将进'+us.get(a)+'球'],[a],{quote});
   }
   if(kind==='league'){leagueGP++;goalsAgainst+=ga;}
   const seasonGap=kind==='league'?r:0;
   if(gates('口袋',y))for(const q of archives){
     if(q.y>=y||!ids.includes(q.a)||!ids.includes(q.b)||!us.has(q.a)||!us.has(q.b))continue;
     const a=q.a,b=q.b;
     if(!us.get(a)||!us.get(b))continue;
     const two=gf===2&&ga<2;
     const memory='第'+q.y+'季，'+n(a)+'和'+n(b)+'因为'+q.item+'闹过别扭。';
     const man=mind('gift'+a,['让他们自己商量谁拿走比赛用球。','让两个人一起签名，挂在更衣室里。']);
     add('口袋','这回，先问一声',memory,'今天两人都进了球。赛后'+n(b)+'把比赛球捡起来，转身又放下，特意跑回去问'+n(a)+'：“我拿这个，你没意见吧？”',man.says,man.pick?'队务拿来一个玻璃柜。第二天柜门上多了张纸条：“动之前先问过两位，尤其是'+n(a)+'。”':n(a)+'把球往他怀里一塞：“球归你。那件事我可还没忘。”\n隔天，队里收到一个快递，品名栏只写了三个字：“赔你的”。',two?'反转':'回忆',[fixture,n(a)+'进'+us.get(a)+'球，'+n(b)+'进'+us.get(b)+'球'],[a,b],{man});break
   }
   if(gates('作品',y))for(const q of camera){
    const a=q.a,b=q.b;
    if(y<=q.y||!ids.includes(a)||!ids.includes(b)||!us.has(b)||!us.get(a)||past(a).goals>3)continue;
    if(!['剪纸','摄影','水彩','漫画','拼图','素描','油画','书法','国画','速写','手工木雕','折纸','拼豆','木偶戏','乐高积木','陶艺'].includes(q.item))continue;
    add('作品','明天，课照上','第'+q.y+'季，'+n(a)+'和'+n(b)+'聊过办一次'+q.item+'体验课。','今天'+n(a)+'进球了。更衣室里，'+n(b)+'忽然问他那节课收不收插班生。','他没要签名，也没要球衣。','“我想把你进球那一下做出来。别急，下一球之前肯定能完工。”','回忆',[fixture], [a,b]);break
   }
   if(gates('收据',y))for(const q of unpaid){
    const a=q.a,b=q.b;if(q.y>=y||y-q.y<1||!them.get(a)||!past(a).broken)continue;
    add('收据','原来你也记得','第'+past(a).broken.y+'季，你向'+n(a)+'承诺过出场，他等到最后也没上。',n(a)+'今天穿着'+rival+'的球衣，进了你们'+them.get(a)+'个。','他来找你换一张纸。','“那天的名单我留着呢。您在今天这张上面签个字，咱们就两清了。”','反转',[fixture,past(a).broken.fo],[a]);break
   }
   for(const [d,k,a,b,id,j,fd,fo] of record.acts)if(k==='机会'&&fd===date&&fo?.includes('失约'))past(a).broken={y,fo};
   if(kind==='league'&&r===18&&gates('最后一张',y)){
     for(const a of ids){
      if(!all[a]||all[a][1]===0||past(a).years.length<3||!us.has(a)||!us.get(a)||past(a).goals!==us.get(a))continue;
      add('最后一张','这张卡终于能卖了','这位'+bypos(a)+'在你手下踢了'+(past(a).played-1)+'场，一球未进。',n(a)+'终于在收官战破门了。散场后球迷会来收回他的球星卡。','你问他们是不是印错了。','“没印错。上面进球那格是手写的。一直空着，谁来签名他都说还没写完。”',[1,2].includes(gf)&&gf>ga?'反转':'回忆',[fixture],[a]);break
     }
   }
   if(gates('杯赛救场',y)&&kind==='cup'&&gf===ga&&m.pen===0&&r>=1){
     const id=Array.from(us.keys()).find(i=>all[i]?.[1]===0);
     if(id&&past(id).years.length>=2&&past(id).played<=past(id).years.length*8){
      add('杯赛救场','多留十分钟','包括今天在内，这'+past(id).years.length+'个赛季，'+n(id)+'在你的队里合计才出场'+past(id).played+'次。','今天杯赛打平，海港城在点球大战里赢了。助教去敲门，发现他一个人还在更衣室里坐着。','下一场让不让他继续守门？','他把手机举给你看，是家里人的消息：“今天还要不要来接你？”\n“我妈习惯了，我平时比赛没结束就告诉她几点出发。今天忘了。”','回忆',[fixture,'点球大战获胜；出场门将'+n(id)],[id]);}
   }
   if(seal.flag&&record.ranks[0][0]===0){
    const ch=seal.flag;
    add('董事长','这次我来拎尾巴','末轮前'+(seal.gap?'海港城落后榜首'+seal.gap+'分。':'海港城和最高积分持平。'),'董事长林敬之说：“拿了冠军，我穿吉祥物那身衣服绕场一圈。你敢陪我吗？”',ch.says,ch.pick?'替补席投票全票通过。董事长和你要合唱队歌。唯一的练歌房，在吉祥物服装的脑袋里。':'拿到冠军后，林敬之把脑袋摘下来，里面那副眼镜全起了雾。“还有多远？”你没告诉他，队员们已经把终点线往后挪了两次。','反转',[fixture,'联赛最终排名第一'],[record.coach],{ch});
   }
   for(const z of waiting.filter(q=>q.fd===date)){
    const {a,b,fo,j}=z;
    if(j===1&&us.has(a)&&gates('婚礼',y)){
      add('婚礼','哪个才是今天的主场','昨天，'+n(a)+'来请婚假。婚宴和今天对'+rival+'的比赛撞了。',n(b)+'说可以去接他。','教练决定安排接送，尽量两头兼顾。',us.get(a)?'婚礼摄影师追进通道，问这场算不算加时费。'+n(a)+'把比赛用球抱在怀里：“我爱人说，这个也算捧花。”':gf<ga?'更衣室的门开了，新郎把喜糖挨个塞给大家。“我爱人交代，今天家里只许有一个人哭。名额婚礼上我用掉了。”':'终场，他没来得及换球衣就上了婚车。车尾挂着两只球鞋，鞋带是'+n(b)+'系的。',us.get(a)||gf<ga?'反转':'回忆',[fixture,fo],[a,b]);
    }
   }
   for(const q of unpaid){
    if(q.y!==y||q.pay||!us.has(q.a))continue;
    const lookup=record.acts.find(a=>a[4]===q.e);
    if(!lookup[6]||lookup[6]>=date||!lookup[7].includes('失约'))continue;
    q.pay=true;
    if(!us.get(q.a)||!gates('名单',y))continue;
    const {a,b}=q;
    add('名单','这一次，他自己把名字写上去了','第'+y+'季第'+q.d+'天，你答应让'+n(a)+(q.j?'在接下来两场里至少踢一次。':'下一场出战。')+'你食言了。',n(a)+'把两张纸压在办公室的门缝底下。','他终于又踢上了，还进了球。你要不要在发布会上主动提那次失约？','第一张是今天的出场名单。第二张是射手榜。两张纸上都圈着他的名字。','反转',[fixture,lookup[7]],[a,b]);
   }
  }
  for(const a of ids)if(record.cup===0)past(a).cup.push(y);
   
  if(barber&&barber.y===y)barber=null;
  if(fan&&fan.y===y)fan=null;
  if(shirt&&shirt.y===y)shirt=null;
  for(const id of ids)past(id).late=[];
 }
 return {stories,M,previews}
}