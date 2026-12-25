// Private lives share the game's people, dates and relationships. Only the
// player's club is narrated. No random draw from the match engine is used.
import {reserve,available} from './routine.js';
import {hash,years,bond} from './talent.js';
const roll=(...parts)=>(hash(parts.join('|'))>>>0)/4294967296;
const choose=(xs,r)=>xs[Math.floor(r*xs.length)];
const best=(xs,value)=>{let winner,n=-Infinity;for(const x of xs){const v=value(x);if(v>n){winner=x;n=v}}return winner};
const prob=p=>Math.min(.94,Math.max(.06,p));
const say=(id,text)=>({id,text});
const link=(s,a,b)=>Math.max(-2,Math.min(2,Math.round((bond(s,a,b)-50)/20)));
const houses=['周','吕','肖','林','董','赵','裴','孙','高','廖','范','葛','邵','许','陈','郑','魏','梁','戴','江'];
const given=['澄','乐宁','文静','逸然','小满','嘉禾','雅婷','瑞','一凡','林川','玥','可欣','南星','家宁','书远','云','清','辰','嘉树','可可','思敏','珂','晨阳','西西','沐晴','岚','思远'];
const dogs=['点球','包子','大麦','板凳','多多','门柱','饺子','小七','年糕','牛奶','阿黄','饼干','可乐','满分','薯条'];
function household(s,W,id,age,salary,median){
 const R=t=>roll('home',s.world.seed,id,t);
 let p=W.people[id];
 if(!p){
  p=W.people[id]={};
  const names=new Set([...Object.values(W.people).flatMap(h=>['friend','agent','partner','sibling'].map(k=>h[k]?.name)),...Object.values(s.life.people).map(u=>u.name)]);
  for(const role of ['friend','agent','partner','sibling']){
    let name;
    for(let i=0;i<100;i++){
     name=choose(houses,R(role+i))+choose(given,R(i+role));
     if(!names.has(name))break;
    }
    names.add(name);
    p[role]={name,private:R(role+'privacy')<.64,bold:R(role+'bold')<.46};
  }
  p.dog=R('dog')<.39?choose(dogs,R('pet')):null;
  p.car=age>=20&&salary>=median&&R('drive')<.55;
  p.partnerAge=18+Math.floor(R('age')*11);
  p.salary=salary;p.at=s.season;p.rise=false;
 }
 if(p.at!==s.season){p.rise=salary>p.salary;p.at=s.season;p.salary=salary}
 if(s.life.people[id].weddings)p.partnerAge=0;
 return p;
}
function world(s,F){
 const L=s.life,W=L.homeLife??={people:{},seen:{},last:{},bonds:[],pending:[],season:0};
 if(W.season!==F.y){
   W.season=F.y;W.these=[];W.ends=[];W.cast=[];W.decisions=0;W.routed=roll('contacts',s.world.seed,F.y)<.3?1:0;W.asides=0;W.fresh=0;W.startCap=(s.world.seed+F.y)%2?1:2;W.lastDay=-10;
   W.bonds=W.bonds.filter(v=>F.y-v.y<5&&!v.used);
   for(const [k,n] of Object.entries(W.seen))if(F.y-n>=10)delete W.seen[k];
 }
 return W;
}
const tasks={
 dinner:['两人第一次约会的那家小馆','一家不挂招牌的面馆','一家要排队的火锅店','商场顶楼的旋转餐厅','半夜之前就打烊的海鲜店','老板只接熟客的私房菜馆','两人一直想去的老字号','街角那家露台餐厅'],
 pet:['一只限量版球鞋','一副降噪耳机','一只新买的皮包','一条手工围巾','一双没拆吊牌的手套','一只皮质相机套','一件刚到货的复古球衣','一顶签过名的帽子'],
 car:['一辆双门跑车','一辆加长越野车','一辆只有两个座位的老爷车','一辆贴了哑光车膜的敞篷车','一辆顶着行李箱的旅行车','一辆亮黄色的跑车','一辆比车位还宽的越野车','一辆低得几乎贴地的轿跑'],
 stream:['赛车游戏','双人闯关','格斗游戏','一款做饭游戏','舞蹈游戏','一款推理游戏','钓鱼游戏','足球游戏'],
 family:['租房押金','搬家费','第一学期的学费','驾校报名费','换工作期间的房租','新家的家具款','房屋维修费','工作电脑的首付'],
 party:['生日派对','婚前聚会','新居派对','同学聚会','露台烧烤','小型演唱会的散场聚会','私人电影放映会','化装舞会'],
 tickets:['演唱会内场票','魔术秀前排票','喜剧专场的票','音乐节通票','首映礼邀请函','乐队巡演的票','车展的贵宾票','话剧首演的票'],
 home:['一套靠近训练基地的公寓','一套带院子的小房子','一套能看见江景的房子','一套靠近地铁口的公寓','一套带地下车位的房子','一套有隔音室的公寓','一套能养宠物的房子','一套精装复式'],
 post:['私下给队友起的外号','手机里存的队友头像','队友睡着以后打呼噜的录音','给队友拍的证件照花絮','队友唱到一半就跑调的清唱','队友小时候的发型','队友试穿礼服时的照片','队友在车上说梦话的录音'],
 gift:['一块同款腕表','一套限量音响','一件联名外套','一部折叠手机','一台新游戏机','一副定制耳机','一台新相机','一双绝版球鞋'],
 landing:['家里房门的备用钥匙','公寓的门禁卡','车库的遥控器','装证件的腰包','托运的行李箱','一袋冻得硬邦邦的家乡菜','一只装满易碎品的箱子','装着被褥的真空袋'],
 reunion:['一桌老同学','原来的街坊','以前的室友','一群儿时的玩伴','当年的邻居','以前的同事','小学同学','几位老朋友']
};
const out=new Set(['dinner','pet','car','party','landing','reunion']);
const support={dinner:'partner',pet:'friend',car:'agent',stream:'friend',family:'sibling',party:'friend',tickets:'sibling',home:'partner',post:'agent',gift:'agent',landing:'sibling',reunion:'friend'};
const favorKinds=new Set(['pet','landing','dinner','car','home']);
const means={dinner:['privacy','credit'],pet:['damage'],car:['privacy','damage'],stream:['late','privacy'],family:['loan'],party:['late','privacy'],tickets:['seat'],home:['address'],post:['post'],gift:['ad'],landing:['pickup'],reunion:['bill']};
function refreshHouseholds(s,F,W){
 const L=s.life;
 const team=s.world.clubs[s.club],salary=id=>s.world.contracts[id].wageK;
 const pay=team.shirts.map(salary).sort((a,b)=>a-b);
 const mid=pay[Math.floor(pay.length/2)],high=pay[Math.floor(pay.length*.7)];
 const people=team.shirts.map(id=>{
   const age=years(s,s.world.people[id]);
   return {id,age,home:household(s,W,id,age,salary(id),mid),w:salary(id),p:L.people[id]};
 });
 return {people,mid,high};
}
function candidates(s,F,W,R,profiles){
 const L=s.life,q=F.schedule,ids=F.present;
 const {people,mid,high}=profiles;
 const nearby=people.filter(v=>ids.includes(v.id)&&!L.people[v.id].rest&&!L.people[v.id].out&&F.fit.includes(v.id)&&L.people[v.id].lastAction<F.y*130+q.d-1);
 const list=[];
 for(const v of nearby){
  const {id:a,age,p,home:h,w}=v;
  if(W.cast.filter(i=>i===a).length>=2||W.cast.slice(-4).includes(a))continue;
  const was=F.record[a],newHere=s.world.contracts[a].since===F.y;
  const visible=w>=high||was?.prevGoals>0&&q.d-was.latest<=7||was?.now.goals>=4;
  const room=F.rooms.find(g=>g.includes(a));
  const adult=age>=18,paired=adult&&age>=h.partnerAge;
  const motives={
    dinner:paired?1.1+.17*p.care:0,pet:h.dog?1.4:0,
    car:age>=20&&(h.rise||w>=high)&&adult?1.15+(h.rise?.8:0)+.16*p.direct:0,
    stream:1.15+(age<24?.6:0)-.09*p.duty,family:adult&&w>=mid&&h.sibling.bold&&(h.rise||age>=25)?1+.17*p.care:0,
    party:adult&&visible?1.14+.18*p.direct:0,tickets:visible?1.1+.09*p.care:0,
    home:paired&&(newHere||s.world.contracts[a].until===F.y||h.rise||h.apart)?1.5:0,
    post:visible?1+.15*p.direct:0,gift:adult&&(visible||h.rise)?1.05+.15*p.aim:0,
    landing:newHere&&q.d<68?1.8:0,reunion:adult&&(age>=24||h.rise)?1.1+.12*p.direct:0
  };
  for(const [kind,m] of Object.entries(motives)){
   if((kind==='family'||kind==='post')&&W.last[kind]>=F.y-9)continue;
   if(m<=0||W.these.includes(kind)||W.last[kind]>=F.y-1||W.last[kind+'/'+a]>=F.y-4)continue;
   if(out.has(kind)&&(!adult||!q.free))continue;
   if(q.road&&(!room||!['post','stream','tickets','family'].includes(kind)))continue;
   if(!q.road&&!q.free&&!q.training&&!q.recovery)continue;
   if(kind==='stream'&&(!q.road&&!q.free||age<18))continue;
   const roles=nearby.filter(u=>u.id!==a&&!W.cast.slice(-2).includes(u.id)&&
     (!q.road||room.includes(u.id))&&(!out.has(kind)||u.age>=18)&&
     (kind!=='stream'||u.age>=18)&&(kind!=='car'||u.age>=18)&&
     (kind!=='family'||u.w>=mid)&&(kind!=='home'||!newHere||s.world.contracts[u.id].since<F.y));
   if(!roles.length)continue;
   const owed=b=>W.bonds.find(t=>t.from===b&&t.to===a&&!t.used);
   const u=best(roles,u=>R('peer'+a+u.id+kind)+.22*F.rel(a,u.id)+.12*u.p.care+(owed(u.id)?1:0)-.26*W.cast.filter(i=>i===u.id).length);
   if(kind==='family'&&h.unpaid)continue;
   const channels=means[kind].filter(t=>(kind!=='car'||t!=='damage'||u.home.car)&&!W.ends.includes(t)&&(t!=='late'||!q.road||kind==='stream'));
   channels.sort((i,j)=>(W.seen['first/'+kind+i]||0)-(W.seen['first/'+kind+j]||0)+R('topic'+a+i)-R('topic'+a+j));
   if(!channels.length)continue;
   if(W.routed>=1&&(W.fresh>=W.startCap||!channels.some(t=>!W.seen['first/'+kind+t])))continue;
   const pool=tasks[kind].filter((item,i)=>!W.seen[kind+'/'+i]);
   if(!pool.length)continue;
   const weight=(W.fresh<W.startCap&&!W.seen['first/'+kind+channels[0]]?1.6:0)+m+(h.apart&&kind==='home'?.8:0)+R('want'+kind+a)*1.65+(out.has(kind)?.9:0)+(owed(u.id)?.4:0)-(W.cast.includes(a)?.45:0);
   list.push({a,b:u.id,kind,weight,visible,age,w,mid,high,newHere,item:choose(pool,R('item'+a+kind)),channel:channels[0],owed:owed(u.id)});
  }
 }
 return best(list,x=>x.weight);
}


// A player may use a personal connection to secure something for another
// person. Availability, the price of the favour, and who actually gets it
// are resolved separately. This competes with the incident routes above.
const access={
 dinner:['约到一张一直订不到的双人桌','餐厅经理','预订','店里的熟客','包间','约会'],
 car:['拿到新车的首批试驾资格','车行经理','试驾名额','车行的客户','试驾区','新车'],
 tickets:['拿到一张留给演出嘉宾的票','演出方','门票','等候补票的人','内场','演出'],
 pet:['预约一位排到月底的宠物摄影师','摄影师','拍摄名额','排队的宠物主人','摄影棚','宠物照'],
 party:['多要一张私人聚会的请柬','主人','请柬','其他客人','宴会厅','聚会'],
 stream:['拿到游戏内测的一组邀请码','运营方','邀请码','其他玩家','游戏群','内测'],
 home:['争取到一套公寓的优先看房权','中介','看房名额','其他租客','看房群','搬家'],
 gift:['订到一件还没公开发售的新品','品牌经理','预购资格','其他买家','会员群','新品'],
 landing:['约到一辆能放下全部行李的商务车','租车行','用车名额','其他乘客','接机群','接机'],
 reunion:['给老同学聚会订一间独立包房','餐馆老板','包间','店里的其他客人','餐厅','聚餐']
};
const roles={friend:'老友',sibling:'表亲',agent:'经纪人',partner:'恋人'};
function arrange(F,W,v,R){
 const {a,b,kind,owed}=v,{schedule:q,people:P}=F;
 const row=access[kind];if(!row||W.routed>=1)return;
 const [goal,host,thing,others,place,label]=row;
 const guest=W.people[a][support[kind]],g=guest.name,role=roles[support[kind]];
 const x=P[a].name,y=P[b].name,ty=F.y;
 const help=R('help')<prob(.52+.12*P[b].care+.13*F.rel(a,b)+(owed?.23:0));
 const candidates=F.fit.filter(i=>i!==a&&i!==b&&P[i].lastAction<F.y*130+q.d-1&&!W.cast.slice(-2).includes(i)&&F.squad[i][2]>=18);
 const c=!q.road&&best(candidates,i=>R('third'+i)+.2*F.rel(b,i)+.15*P[i].direct);
 const z=c&&P[c].name;
 const fit={borrow:!!c,trade:v.visible&&!['party','stream'].includes(kind),media:v.visible&&guest.private&&!['party','home','dinner'].includes(kind),bid:(guest.bold||P[a].aim>=1)&&!['stream','party'].includes(kind),
  return:!!owed,swap:!!c&&!['party','reunion','landing'].includes(kind)&&F.rel(a,c)>=0,guestbook:P[b].direct>=0&&!['stream','party'].includes(kind),refuse:!help&&!['party','reunion','landing','home'].includes(kind),boast:v.visible&&!['home','dinner','party','landing','gift'].includes(kind),inside:!!c&&P[c].care>=0};
 const options=Object.keys(fit).filter(mode=>fit[mode]&&!W.seen['route/'+kind+'/'+mode]&&!(W.last['route/'+mode]>=ty-9));
 const mode=best(options,i=>R('mode'+i)+(i==='return'?2:i==='refuse'?.22:0)-.4*(W.last['route/'+i]||0));
 if(!mode)return;
 const evidence=owed&&mode==='return'?'第'+owed.y+'季，'+owed.what+'。'+y+'还欠'+x+'一次人情。':'';
 const call=role+g;
 const lead=({dinner:call+'想和'+x+'安静吃顿饭。',car:call+'想安排一次试驾。',tickets:call+'想看一场演出。',pet:x+'想给狗“'+W.people[a].dog+'”拍一套照片。'+call+'挑了一家影棚。',party:call+'想带朋友参加聚会。',stream:call+'听说一款新游戏要内测了。',home:call+'想搬到离工作近一点的地方。',gift:call+'正在打听新品发售的消息。',landing:call+'要来这座城市，光托运就有三个箱子。',reunion:call+'在张罗一次同学聚会。'})[kind];
 const lines=[(q.road?'客场酒店里，':q.free?'休息日，':'')+x+'收到一条消息。'+lead,x+'知道'+y+'认识'+host+'，想请他帮忙'+goal+'。'];
 let problem=false,official=F.assistant,aim,fix,loss,request,first,second,what,end,title,third=null,delta=0;
 switch(mode){
 case 'return':
  title='还人情的机会';lines.push(say(b,'你总算肯开口了。我还以为得等到退役。'));
  end=help?y+'把事情办妥，在两人的聊天里翻出当年的消息，回了个“已还”。':host+'没有松口。'+y+'认真补了一句：“这次不算还了。”';
  delta=help?1:0;break;
 case 'refuse':
  title='企图走后门';lines.push(say(b,'认识。上次找他办事，我现在都没敢点开他的语音。'));
  end=x+'决定自己排队。'+call+'回了一张截图：“早知道不等你了，我刚才排在你前面。”';break;
 case 'borrow':
  title='到底替谁开口';third=c;lines.push(y+'转头又找了'+z+'。原来他和'+host+'只有一面之缘。',say(c,'都说是替朋友问。你俩先告诉我，最后是谁欠我这个人情？'));
  if(F.rel(c,b)+P[c].care>=1){end=z+'帮忙办妥了。'+y+'答应这份人情由自己来还。'+x+'这才知道，原来还有第三个人。';what={from:b,to:c,note:z+'帮'+y+'协调'+thing};}
  else end=z+'没有替他开口。'+x+'看着三个人的聊天记录：“咱们认识的人，好像全在这个群里了。”';break;
 case 'swap':
  title='两个人都在等';third=c;
  lines.push(host+'答应只留一份'+thing+'。'+z+'已经在排队了。',say(c,'我上星期就登记了。怎么你问了一句，排在我前面了？'));
  if(P[a].care+F.rel(a,c)>0){end=x+'主动退出。'+z+'发来截图，特意把那一行申请日期圈了起来。';what={from:c,to:a,note:x+'把'+thing+'让给了'+z};}
  else{end=host+'按登记顺序处理。'+z+'排回原位，转身取消了对'+x+'的关注。';delta=-1}
  break;
 case 'inside':
  title='别再替我打听';third=c;
  lines.push('没等'+y+'回复，'+z+'也去找了同一个人。',say(b,'你还找了几个人？'),say(a,'就你一个。我只是在车上跟他说过这件事。'));
  end=host+'发来一条语音：“给我个准话。是只办一件事，还是全队都要？”';break;
 case 'guestbook':
  title='通讯录撞车';lines.push(say(b,'等我找到电话就行。你别自己联系，显得咱们特着急。'));
  end=y+'刚按下拨号键，'+call+'就发来了消息：“我已经联系上了。对方说有位球员把他存成了外卖，刚问他多久送到。”';break;
 case 'bid':
  title='说好的原价';lines.push(call+'让'+x+'出双倍价钱试试。',say(b,'先别说双倍。我一直跟人家说你挺会过日子。'));
  end=host+'把双倍的提议退了回来：“你们这行我不懂。我们这儿真不竞价。”';break;
 case 'trade':
  title='签一个还是签一箱';lines.push(host+'答应帮忙，条件是拿到全队的签名。',say(b,'我说先把要签的东西送过来。他说可以，问基地能不能进货车。'));
  official=F.chair;request='东西送到基地了，门卫在问收不收。';first='让本人取消这笔交换';second='让俱乐部只接受自愿签名';fix=host+'同意不再把签名当条件。';loss=host+'取消了之前答应的安排。'+y+'以后不愿再做中间人。';
  end=x+'自己回绝了。'+host+'没再提签名，只问他能不能帮忙取消那辆车。';break;
 case 'media':
  title='镜头里的附加条件';lines.push(host+'要求拍一段带家人朋友出镜的宣传片作为交换。',call+'回了四个字：“别算上我。”',say(b,'我只说你会来，没说你们全家都能当演员。'));
  official=F.chair;request='对方在催俱乐部确认出镜名单。';first='由本人撤回申请';second='让俱乐部拒绝捆绑拍摄';fix='对方撤掉了拍摄要求。'+g+'没有出镜。';loss='协商告吹，'+g+'决定自己另找办法。';
  end=x+'谢绝了。'+g+'转发了一张表情包，画面里唯一的脸也打了马赛克。';break;
 case 'boast':
  title='谁都认识我';lines.push(y+'把好消息发进群。随后，'+host+'却把'+x+'的名字贴到了宣传页上。',say(a,'标题写着我亲自带队。我现在连自己能不能去都不知道。'));
  official=F.fan;request='球迷已经在问俱乐部怎么报名。';first='请当事人自己纠正消息';second='由球迷会统一澄清';fix='宣传页已撤下，球迷会通知了报过名的人。';loss='原帖删了，截图还在流传。'+x+'让'+y+'以后别替他答应任何事。';
  end=y+'让对方撤掉宣传页。'+x+'截了张图给他：“我带什么队？排队？”';break;
 }
 const rollProblem=prob(.54+.08*P[a].firm-.14*F.rel(a,b)-.06*P[b].care);
 problem=!!request&&W.decisions<3&&R('petition')<rollProblem;
 const participants=third?[third]:[];
 if(problem){lines.push(say(official,request));participants.push(official)}
 else lines.push(end);
 W.routed++;W.seen['route/'+kind+'/'+mode]=ty;W.last['route/'+mode]=ty;
 return {title:label+' · '+title,lines,choices:problem?[{code:'personal',text:first},{code:'club',text:second}]:[],
   participants,recall:evidence,issue:{variant:mode,channel:mode,problem,willing:help,handles:official,fix,loss,guest:g,role:support[kind],guestWantsPrivacy:guest.private,
    paid:mode==='return'&&help,oldFavor:mode==='return'&&help?owed.id:null,newFavor:what,delta,third}};
}


// Old incidents compete with new invitations. Reconsider them only when a
// fact changes. A contact cannot be invented just to resolve an old conflict.
function revisit(s,F,W,R){
 const L=s.life,q=F.schedule,y=F.y,d=q.d;
 if(q.road||W.these.filter(k=>k.startsWith('echo/')).length>=2)return;
 const pool=[];
 W.read??={};
 for(const e of L.history.slice(-120)){
  if(e.family!=='private'||(e.issue?.parent&&e.issue.channel!=='echo/balance')||W.read[e.id]||e.year*130+e.day+15>y*130+d)continue;
  const {a,b,id}=e,p=W.people[a],o=e.issue;
  if(!F.fit.includes(a)||!p||!o||L.people[a].lastAction>=y*130+d-2)continue;
  const home=F.fit.includes(b)&&L.people[b].lastAction<y*130+d-2;
  const moved=F.squad[b]&&F.squad[b][0]!==F.team;
  if(!home&&!moved)continue;
  const record=F.record[a],name=L.people[a].name,other=L.people[b].name;
  const recent=record?.latest===q.before?.day&&q.recovery&&record.prevGoals>0;
  const helper=W.bonds.find(t=>!t.used&&t.id===id);
  const afterRise=p.rise&&y>e.year;
  const prior=e.outcome==='unresolved',k=e.audit.kind;
  const add=(key,score,title,lines,delta=0,flags={})=>{
   if(W.seen['past/'+key]||!home&&!flags.remote)return;
   pool.push({id,a,b,score:score+R('chance'+key+id),key,title,lines,delta,flags});
  };
  if(p.unpaid===id&&o.channel==='loan'&&(afterRise||recent||y>e.year)){
   const settle=afterRise||R('money'+id)<prob(.6+.11*L.people[a].duty+.06*F.rel(a,b));
   add('balance',5,'一条转账记录',[
     afterRise?name+'的薪水涨了。涨薪后，手机里那笔没还的垫款又被翻出来。':recent?name+'进球后收到一条私信。':'到了新赛季，'+other+'把以前的转账记录发给了'+name+'。',
     say(b,'上次那笔钱我没催。你还记得当时是为了什么吗？'),
     settle?name+'直接补齐了欠款。转账附言只写着“以后家里的事我自己来”。':name+'只还了一部分。'+other+'没再谈钱，把剩下的数记进了备忘录。'
   ],settle?1:-1,{remote:true,paid:settle});
  }
  if(o.channel==='echo/balance'&&p.unpaid===o.parent&&!o.flags.paid&&(afterRise||y>e.year)){
   add('clearBalance',6,'最后一笔转账',[afterRise?name+'涨薪后，给'+other+'补齐了余款。':name+'把分期还的最后一笔转给了'+other+'。',say(b,'收到了。你的名字总算能从我的备忘录里删掉了。'),say(a,'那下次见面我请你吃饭。'),say(b,'先说好，谁也别带亲戚。')],1,{paid:true,remote:true,original:o.parent});
   continue;
  }
  if(o.parent)continue;
  if(moved&&q.before?.op===F.squad[b][0]&&q.recovery&&F.recent.some(v=>v[0]===a)&&s.weeks.some(w=>w.games.some(g=>g.id===q.before.id&&g.lineups?.[q.before.op]?.some(row=>row[0]===b)))){
   const reunion=F.rel(a,b)>=0;
   add('moved',4,'换了队徽，没换号码',[
    '昨天的对手是'+other+'现在效力的'+F.clubs[F.squad[b][0]]+'。赛后，'+name+'在手机上翻到了两人上次的聊天。',
    say(a,reunion?'你手机号还用原来那个吗？':'这条消息要是不回，我就当你换号码了。'),
    say(b,reunion?'不然你猜谁在回你？':'没换。那件事我也没忘。')
   ],reunion?1:0,{remote:true});
  }
  if(p.apart===e.year&&k==='home'&&prior&&y>e.year){
   const stay=s.world.contracts[a].until>y;
   add('apart',4,'地图上第三个点',[name+'的恋人'+p.partner.name+'发来了新地图。两处工作地点之间，多了一座车站。',say(a,stay?'合同还有一阵。我试着坐车过去，周末不用你一个人来回跑。':'这季合同到期。签之前，这次我会先跟家里商量。'),say(b,'把我上次给你的中介电话删了吧。他昨天还问我算不算成交。')]);
  }
  if(o.variant==='borrow'&&o.newFavor&&helper&&F.fit.includes(o.newFavor.to)&&q.training){
   const c=o.newFavor.to;
   add('third',3,'第三个人的名字',[name+'想请'+L.people[c].name+'吃饭，补上上次欠的人情。',say(b,'你别抢。上回是我开口请他帮的忙，说好了我来还。'),say(c,'饭就免了。训练完帮我搬个箱子。'),other+'把箱子拎起来才发现，里面装着整套哑铃。'],1,{who:c,clear:true});
  }
  if(!e.issue.variant&&halfYear(e,y,d)&&o.channel==='address'&&e.outcome==='settled'&&q.free){
   add('key',2,'帮忙搬家的代价',[p.partner.name+'选的新住处离两边的工作地点都不远。搬家那天，'+other+'来帮忙。',say(b,'你们说的是三栋六楼，还是六栋三楼？'),say(a,'三栋六楼。你按了谁家的门铃？'),say(b,'六栋。那家人让我顺便把旧沙发抬走。')],1);
  }
  if(home&&recent&&p.dog&&k==='pet'&&!o.variant){
   add('dog',2,'比分下面那行字',[name+'进球以后，老友'+p.friend.name+'发来一张狗“'+p.dog+'”趴在电视前的照片。',say(b,'把镜头往左移一点。'),say(a,'你要看慢镜头？'),say(b,'我想看看它嘴里那件东西是不是我的。')]);
  }
  if(home&&afterRise&&k==='reunion'&&!o.variant){
   add('raise',2,'涨薪的消息传得多快',[name+'刚涨了工资。'+other+'收到一张聚餐邀请，付款人那栏已经替'+name+'填好了。',say(b,'这次还去吗？'),say(a,'我去。我带了计算器，争取这次精确到每个人吃了几个虾。')]);
  }
  if(home&&W.people[b]?.car&&q.free&&k==='car'&&!o.variant&&o.channel==='damage'&&e.outcome!=='unresolved'){
   add('park',2,'空着的两个车位',[other+'把车停在最远的角落。'+name+'给他发了一张照片，两台车隔着整座停车场。',say(a,'我已经停好了。'),say(b,'好。那我现在敢回去拿东西了。')]);
  }
  if(home&&recent&&['dinner','party','post','stream'].includes(k)&&!o.variant&&o.channel==='privacy'){
   add('blur',2,'全队最安全的一张照片',[name+'进球后，'+other+'把庆祝照传到队里，请他确认能不能发。',say(a,'这回你把我也打码了。'),say(b,'你再仔细看，连球我都没放过。')]);
  }
  if(home&&q.training&&F.rel(a,b)<0&&prior&&!L.calls.some(t=>t.parent===id)&&!L.history.some(t=>t.prev===id&&t.k==='破冰'&&t.effects.some(u=>u.now>u.was))){
   const intermediary=F.fit.find(i=>i!==a&&i!==b&&F.rel(i,b)>0&&F.rel(i,a)>=0);
   if(intermediary){
    const yes=R('agree'+id)<prob(.56+.09*L.people[b].care-.12*L.people[a].firm);
    add('goBetween',2,'别再让我传话了',[L.people[intermediary].name+'给两个人发了同一条语音。',say(intermediary,'你们一个让我问他还生不生气，一个让我问他知不知道自己错在哪儿。现在两位都在群里了。'),yes?name+'主动发出了通话邀请。'+other+'接了。':other+'退了群，单独发来一句：“你还没问他呢。”'],yes?1:0,{third:intermediary});
   }
  }
  if(home&&q.free&&F.squad[a][2]>=18&&k==='tickets'&&o.channel==='seat'&&(o.ride??e.result.includes('只接人'))){
   add('pickup',3,'轮到你来接我',[other+'把自己的车次发给'+name+'。',say(b,'上回可是你说的，下次换你。'),say(a,'接人，不进场。你看，我连群名都没改。'),name+'准时到了车站。'],1);
  }
 }
 const r=best(pool,t=>t.score);
 if(!r)return;
 const {a,b,id,key,flags}=r,old=L.history[id-1],third=flags.third||flags.who;
 const ids=[a,...(F.present.includes(b)?[b]:[]),...(third?[third]:[])];
 const memo=(key==='clearBalance'?'之前，'+L.people[b].name+'曾帮'+L.people[a].name+'垫过一笔亲属借款。':'')+old.lines.slice(0,old.follow?-1:old.lines.length).join(' ')+(old.follow?' 当时你选择了「'+old.answer+'」。'+old.follow:'');
 const channel='echo/'+key;
 W.seen['past/'+key]=y;W.read[id]=true;
 W.lastDay=d;W.these.push(channel);W.cast.push(...ids);reserve(L,y,d,ids);
 return {a,b,title:r.title,lines:r.lines,key:channel+'/'+id,family:'private',date:d,stamp:'第'+y+'季 · '+q.kind,fixture:'生活后续',participants:third?[third]:[],
   choices:[],recall:'第'+old.year+'季 · '+old.title+'。'+memo,booking:q.free?{ids,d}:undefined,
   issue:{channel,parent:id,third,flags,delta:r.delta,variant:key},audit:{mode:'private',kind:'旧事',route:key,channel,physical:false,road:false}};
}
function halfYear(e,y,d){return (y-e.year)*130+d-e.day>=60}


// Small, often unreported moments. An independent eligibility fact is
// required for each one. Avoid recycling an anecdote across the save.
function glimpse(s,F,W,R){
 if(W.asides>=2)return;
 const q=F.schedule,L=s.life,ids=F.fit.filter(i=>L.people[i].lastAction<F.y*130+q.d-1&&!W.cast.slice(-2).includes(i));
 const jobs=[],P=F.people;
 for(const a of ids){
   const h=W.people[a];if(!h)continue;
   const contract=s.world.contracts[a],age=F.squad[a][2],rec=F.record[a]||{now:{goals:0,played:0}},seen=F.y-contract.since;
   const z=q.road?F.rooms.find(v=>v.includes(a))?.find(i=>i!==a&&ids.includes(i)):
    best(ids.filter(i=>i!==a),i=>F.rel(a,i)*.42+R('listener'+i+a)+.15*P[i].care);
   if(!z)continue;
   const other=s.world.contracts[z],x=P[a].name,y=P[z].name;
   const kin=h.sibling.name,pal=h.friend.name,partner=h.partner.name;
   const add=(key,test,generate)=>{
    if(!test||W.seen['aside/'+key])return;
    // Recurring personal habits are stable across seasons. A story must fit
    // this player, even if the club hasn't seen that particular incident yet.
    if(roll('privateHabit',s.world.seed,a,key)>.31)return;
    jobs.push({a,z,key,generate,weight:R('select'+key)+.23*R('cast'+key+a)-.25*W.cast.filter(i=>i===a).length});
   };
   add('tax',h.rise&&contract.wageK>other.wageK,()=>['工资条截图',[x+'把涨薪后的第一张工资条发给老友'+pal+'，原本想问问怎么报税。',say(a,'他回了我四个收款码。'),say(z,'借钱？'),say(a,'以前一起点外卖我欠的。他连满减都给我算清了。')]]);
   add('move',seen===0&&age>=18&&q.free&&s.world.contracts[z].since<F.y,()=>['空房间的回声',[x+'刚搬来，家里还没桌子。'+y+'帮他把外卖摆在两个行李箱上。',say(a,'房东说家具齐全。'),say(z,'房东是看你签了几年的合同才决定送几把椅子吗？'),P[z].care>0?y+'回去搬了张折叠桌来。':x+'给房东发了一段长达八秒的回声。'],P[z].care>0?1:0]);
   add('dogwalk',q.free&&h.dog&&age>=18&&F.squad[z][2]>=18&&P[a].direct<1,()=>['谁的回头率高',[x+'和'+y+'出门遛狗。路人喊了声“'+h.dog+'”，狗和主人都回了头。',say(z,'认识你的？'),say(a,'不认识。我戴了帽子，忘了给它也戴一顶。'),'对方蹲下去给狗拍了张照，手机递给了'+x+'：“麻烦你帮我们拍张合影。”']]);
   add('muted',q.road&&age>=h.partnerAge,()=>['静音键',['熄灯后，'+x+'和恋人'+partner+'视频。室友'+y+'已经换了三次睡姿。',say(z,'耳机戴了没？'),say(a,'戴了啊。'),say(z,'那我为什么还能听见你们讨论我打不打呼噜？')],P[z].firm>0?-1:0]);
   add('school',age>=18&&age<=20&&rec.now.played>0&&P[a].direct>0,()=>['职业那一栏',[x+'第一次替表亲'+kin+'填紧急联系人，职业写了“职业球员”。学校打来电话核实。',say(z,'怀疑你冒充别人？'),say(a,'他们想请我参加家长接力。我说我不是家长，他们说那更好了。')]]);
   add('date',q.free&&age>=h.partnerAge&&h.partner.private&&rec.now.goals>=3&&F.rel(a,z)>0,()=>['菜单背面',[x+'向'+y+'打听哪家餐馆不容易被认出来。他想带恋人'+partner+'过个安静的纪念日。',say(z,'上次那家不行？'),say(a,'不行。我刚坐下来，服务员就拿菜单背面给我画了套阵型。')]]);
   add('fans',q.free&&rec.now.goals>=3&&age>=18&&F.squad[z][2]>=18&&P[a].direct>=1,()=>['买菜送的葱',[x+'和'+y+'一起买菜，摊主多送了一把葱。',say(a,'这算我最近进球的奖励吗？'),say(z,'你再仔细听听。'),'摊主追过来：“下场别再给我儿子支持的队进球了！”']]);
   add('rent',q.training&&contract.wageK>other.wageK*1.6&&age>=23&&F.squad[z][2]<=21,()=>['离基地十分钟',[y+'让'+x+'帮他打听附近的房租。'+x+'转给他一套熟人的空房。',say(z,'一个月？'),say(a,'一周。'),F.rel(a,z)>0?x+'收回了链接：“我替你问问能不能只租楼上一间。”':y+'把“离基地十分钟”改成了“离地铁十分钟”。']]);
   add('account',q.recovery&&rec.prevGoals>0&&rec.latest===q.before?.day,()=>['家庭群的赛后评分',[x+'昨晚进球后打开家庭群。置顶消息是表亲'+kin+'的投票：“谁把外婆的会员账号挤下去了？”',say(a,'全家都看了，就她没看着。'),say(z,'我手机里有回放。'),say(a,'她不要回放。她要把所有人的密码改了。')]]);
   add('oldmate',q.road&&seen>=3&&P[a].care>=0,()=>['快递到付',['客场报到，前台把一个写着'+x+'名字的纸箱交给了室友'+y+'。',say(z,'你连住哪儿都告诉球迷了？'),say(a,'是我老朋友'+pal+'。他知道这次来这边，把我以前落他家的东西寄来了。'),'箱子里是旧充电器，外加一张按年计算的保管费清单。']]);
   add('collector',q.training&&age>=29&&seen>=3,()=>['不对外出售',[x+'的老友'+pal+'在二手平台上发现了他刚入队时送给亲友的签名照。',say(z,'你还认得出是哪张？'),say(a,'背面写着“送给我最好的朋友”。他卖的时候连自己的名字都没遮。'),'卖家又发来消息，问'+x+'能不能证明是真迹。']]);
   add('boxes',q.free&&seen===0&&age>=19&&h.sibling.bold&&contract.wageK<other.wageK,()=>['刚到的新家',[x+'让表亲'+kin+'把他留在家里的换季衣服寄来。快递员在楼下等他，拎着一只鞋盒。',say(z,'装得下？'),say(a,'他说我现在挣得多了，衣服捐了。'),say(z,'那鞋呢？'),x+'掀开盒盖。里面是他从小攒到大的游戏卡。']]);
   add('disguise',q.free&&age>=20&&rec.now.goals>1&&h.partner.private&&h.partnerAge<=age&&P[a].direct<0,()=>['被认出来的原因',[x+'和恋人'+partner+'去逛夜市。帽子、口罩，连平时那件外套都换了。还是有个小孩跟着他们走了半条街。',say(z,'他认得你走路的样子？'),say(a,'我问了，他说街口只有我一个人拿着两串烤鱿鱼还戴口罩。')]]);
   add('auction',q.training&&age>=22&&seen>=2&&rec.now.played>=5&&h.friend.bold,()=>['只要签名',[x+'的老友'+pal+'托他给孩子留一件签名球衣，特意重复了三遍，落款写小名。',say(z,'怕挂到网上卖？'),say(a,'怕我又签错地方。上次我签在了洗涤标签上。'),say(z,'你为什么签在那儿？'),say(a,'他儿子喜欢你。正面得空出来。')],F.rel(a,z)>=0?1:0]);
   add('train',q.road&&seen<2&&P[a].duty>0&&F.rel(a,z)>=0,()=>['站台上的两个人',[x+'收到表亲'+kin+'的消息：“你到哪儿了？我在出站口。”',say(z,'你不是告诉他咱们直接去酒店了吗？'),say(a,'是啊。他刚才给我发了张合照，说已经接到我的背影了。'),y+'把照片放大。站在表亲旁边的人，穿着印有'+x+'名字的球衣。']]);
   add('window',q.training&&age>=24&&seen===0&&h.dog,()=>['谁的房间',[x+'刚在新家安顿好，请老友'+pal+'帮忙看一下监控里的狗有没有适应。',say(z,'它还在门边等你？'),say(a,'不。它在一间我从来没进去过的屋子里。'),x+'收到第二条消息：“你没把老房子的摄像头解绑。那是新房客的狗。”']]);
   add('voice',q.road&&age>=23&&rec.now.played>=3&&P[a].care>0,()=>['睡前故事',[x+'在客场酒店给表亲'+kin+'家的孩子录睡前故事。室友'+y+'正好洗完澡出来。',say(z,'我刚才打喷嚏，是不是把你录的那段毁了？'),say(a,'他们要求重录。'),say(z,'行，我出去。'),say(a,'你得留下。小孩只想听怪兽打喷嚏的那一段。')]]);
   add('parents',q.recovery&&h.rise&&h.sibling.private&&age<27,()=>['调低的音量',[x+'在家庭群里问父母，给家里换的新电视够不够大。表亲'+kin+'回了一张照片，屏幕上贴着两条黑胶带。',say(z,'摔坏了？'),say(a,'我妈说上面那条挡比分，下面那条挡滚动新闻。她现在只看我有没有受伤。')]]);
   add('arrival',q.free&&age>=18&&seen===0&&P[a].aim>0&&F.squad[z][2]>=18,()=>['搬来第一天',[y+'陪新来的'+x+'去超市。结账时，收银员一口叫出了'+x+'的名字。',say(a,'我还没上过本地新闻吧？'),say(z,'你再看一眼你的包。'),x+'把俱乐部发的行李牌从背包正面翻了过去。']]);
   add('same',q.free&&h.car&&age>=20&&W.people[z].car&&F.squad[z][2]>=20,()=>['停车场里的默契',[x+'和'+y+'逛完商场回到停车场。两人分头下楼，谁也没记车位号。',say(z,'其实我知道你的车在哪儿。'),say(a,'那你为什么眼看着我找了十分钟车？'),say(z,'我以为你记得咱俩今天坐的是我的车。')]]);
 }
 const chosen=best(jobs,j=>j.weight);if(!chosen)return;
 const {a,z,key,generate}=chosen,[title,lines,delta=0]=generate(),id='aside/'+key;
 if(q.road)lines.unshift(P[a].name+'和'+P[z].name+'是这趟客场的室友。');
 W.seen[id]=F.y;W.asides++;W.lastDay=q.d;W.these.push(id);W.cast.push(a,z);
 reserve(L,F.y,q.d,[a,z]);
 return {a,b:z,key:id+'/'+F.y,title,lines,family:'private',date:q.d,stamp:'第'+F.y+'季 · '+q.kind,fixture:'生活片段',
  choices:[],issue:{variant:'aside',channel:id,delta},audit:{mode:'private',kind:'日常',channel:id,route:key,physical:false,road:q.road},booking:q.free?{ids:[a,z],d:q.d}:undefined};
}

// A situation supplies the participants, stakes, evidence and competing wishes.
// Escalation and settlement are shared across situations. A private exchange
// is visible to the player as a vignette, never treated as coach knowledge.
function scene(F,W,v,R){
 const {a,b,item:t,kind,channel,visible}=v,P=F.people,A=P[a],B=P[b],x=A.name,y=B.name;
 const h=W.people[a],guest=h[support[kind]],g=guest.name;
 const family=h.sibling.name,off=F.schedule.free;
 const helper=F.assistant,fan=F.fan,chair=F.chair;
 const tie=F.rel(a,b);
 const repay=favorKinds.has(kind)?v.owed:null;
 const willing=R('loyal')<prob(.50+.11*B.care+.1*tie+(repay?.28:0));
 const vocal=guest.bold||B.direct>0;
 const headline=visible?'有人认出了'+x+'。':'';
 let lines=[],title,need,point,trigger,fix,loss,quiet,official=helper,action;
 let risk=.43+.08*A.firm+.07*B.firm-.10*tie-.07*B.care;
 const echo=repay?'第'+v.owed.y+'季，'+v.owed.what+'。'+y+'还欠'+x+'一次人情。':'';
 const loc=F.schedule.road?'客场酒店里，':off?'休息日，':F.schedule.training?'训练结束后，':'做完恢复，';
 const voice=(who,text)=>say(who,text);
 const wealthy=v.w>=v.high;
 const cash=h.rise?'刚涨薪的':wealthy?'收入在队里排前列的':'';
 const photo=channel==='privacy';
 const tag=R('photo')<.5?'合影':'短视频';
 const outsider=(role,line)=>role+g+'说：“'+line+'”';
 switch(kind){
 case 'dinner':{
  title=guest.private?'订位时用的假名':'靠窗还是包间';
  lines=[loc+x+'想跟恋人'+g+'去'+t+'吃饭，托'+y+'帮忙订座。',voice(b,'订位用的是我的名字。要是有人找我签名，你得给我打电话。')];
  if(photo){
   lines.push('店里把客人的'+tag+'发上了同城账号。订座单也拍进去了，标题写的却是“'+y+'约会被偶遇”。',voice(a,guest.private?'我们一直没公开。现在我站出来解释，照片里另一个人怎么办？':'评论都在问他怎么突然长得像我了。'));
   need='替'+y+'澄清，又不公开同行者的身份';point='被认错的人';trigger=y+'的家人开始打电话问他。';fix='店家撤下了原帖，发了认错人的更正，没有放出新照片。';loss='店家只改了标题。截图还在传，'+y+'不愿再帮人订座。';
   quiet=y+'发了张自己在家吃泡面的照片，配文“今晚的另一半，加了两个蛋”。店主认错人，主动删帖。';
  }else{
   lines.push('店员把餐费挂在了订座人名下，还把电子发票发给了'+y+'。',voice(b,'我是订了两人桌，可哪道菜是我吃的？'));
   need='把餐费从订座人名下转走';point='谁来结账';trigger='催款电话打进了俱乐部。';fix=x+'补付了晚饭钱，店家撤掉了挂账。';loss='挂账还没撤，'+y+'先垫了钱，拒绝再帮忙。';quiet=x+'转了餐费，'+y+'退回一小笔：“甜点算我的，下次别再用我的名字谈恋爱。”';
  }
  break}
 case 'pet':
  title='牙印是签名吗';
  lines=[loc+x+'去接来探亲的老朋友'+g+'，把狗“'+h.dog+'”暂时托给了'+y+'。再回来时，地上摆着'+t+'，上面多了两排牙印。',voice(b,'我把它放得够高了。你怎么没告诉我它会开柜门？'),voice(a,'我也是刚知道。')];
  need='赔偿损坏的物品';point='谁负担损失';trigger='两人在全队群里争起赔偿，连助教都被拉去给二手价作证。';fix=x+'承担了维修和补购费用。'+y+'要求下次连笼子一起送来。';loss='两人没谈拢折旧费，'+y+'把寄养地址从自己家改成了宠物店。';quiet=x+'照价赔了。'+y+'把照片发给他：“恭喜，队里第一个有联名款的狗。”';risk-=.17;break;
 case 'car':
  title=h.car?'换车后的第一张照片':'新车还没开出地库';
  lines=[loc+cash+x+'提了'+t+'。经纪人'+g+'让他先别发照片。'+y+'陪他去提车。'];
  if(photo){
   lines.push(y+'拍的交车'+tag+'里，挡住了车牌，却忘了后视镜里的家庭住址标签。',voice(b,'我发之前我把整块车牌都糊了。'),voice(a,'镜子里连我住几楼都能看清。'));
   need='尽快撤掉住址信息';point='泄露的地址';trigger='有球迷把截图发给球迷会，问能不能在楼下等签名。';fix='原片和转载都已下架，球迷会也劝大家别去住所。';loss='转发没能全部撤回，'+x+'请经纪人重新安排接送地点。';quiet='经纪人及时发现镜子里的字，'+y+'撤回原片。这次他只拍了方向盘。';official=fan;
  }else{
   lines.push('倒车时，'+x+'蹭到了'+y+'停在旁边的车。',voice(b,'你说请我当第一个乘客。我的车怎么也得参加？'));
   need='按维修单处理剐蹭';point='修车费用';trigger=x+'希望按私下报价处理，'+y+'坚持去修理厂，争执闹到队务那里。';fix='保险公司收到了双方签字的事故记录，两辆车都定了损。';loss='两人没能就维修方案达成一致，改由各自的保险公司联系。';quiet='两人当场报了保险。'+y+'临走留了句：“下次我坐地铁来陪你提车。”';
  }break;
 case 'stream':
  title=photo?'直播还开着':'最后一局的最后一局';
  lines=[loc+x+'和'+y+'连上老友'+g+'，玩起了'+t+'。'];
  if(photo){
   lines.push('三个人以为语音只有自己听得见。'+g+'的直播却还开着，'+x+'刚念了'+y+'的私人游戏账号。',voice(b,'我这一会儿就收了两百多条好友申请。有一个用的还是教练的照片。'));
   need='关掉回放并说明账号不接待球迷';point='私人账号';trigger='有人冒充队友在群里兜售好友位。';fix=g+'下架了回放，平台封掉了冒充球员收费的账号。';loss='冒充者换了个名字，'+y+'只好把陌生人申请全关了。';quiet=g+'及时关了回放。'+y+'把游戏名改成了“不是本人真的不是”。';official=fan;
  }else{
   lines.push(voice(b,'刚才谁说输一局就睡？'),voice(a,'我是说我输。你输不算。'),'最后一局打完，已经过了约定的关机时间。'+g+'把战绩晒了出来。');
   need='核实熬夜情况并恢复作息';point='夜间作息';trigger='两人的说法对不上。';fix='两人拿出了对局记录，分别认下自己的在线时间，按约关机。';loss='两人互相推说是对方在用自己的账号，之后也没按约关机。';quiet='两人自己交代了熬夜的事。'+g+'收到一条新群规：“从今天起，平局也算输。”';risk+=.07-.07*A.duty;
  }break;
 case 'family':
  title='工资到账的第二分钟';
  lines=[loc+cash+x+'接到家里电话，表亲'+family+'想借一笔钱付'+t+'。',voice(a,'他们知道我挣多少，倒是不知道我已经替家里付过几回钱了。'),y+'把急用的那部分钱先转给了'+x+'。才过两分钟，'+family+'就直接给'+y+'发了借款短信。',voice(b,'我不催你。可你家里人怎么拿到我号码的？')];
  need='结清队友垫款并停止向队友借钱';point='垫款';trigger='家里人直接联系上了队里其他人。';fix=x+'把垫款还清，也亲口跟家里人讲明不能再找队友借钱。';loss='约定的还款日过去了，'+y+'只收到一句“再宽限几天”。';quiet=x+'先还了队友的钱，再把能借的数告诉家里。'+y+'把那串号码存成了“别替他接”。';risk+=.05;break;
 case 'party':
  title=photo?'谁把定位打开了':'离场时的两张车单';
  lines=[loc+'老友'+g+'邀请'+x+'参加'+t+'。'+y+'也去了。'];
  if(photo){
   lines.push(headline+'一段从背后拍的画面被配上了字幕“两人深夜还在狂欢”。',voice(b,'我走的时候太阳还没落。'),voice(a,'那段画面的确是天黑拍的，旁边那个人穿了他的外套。'));
   need='用离场记录澄清，保护其他客人';point='失实报道';trigger='记者已经向俱乐部求证。';fix='场地方提供了离场记录，报道撤下了对'+y+'的指控。';loss='场地方拒绝提供记录，'+y+'不想再跟'+x+'一起参加聚会。';quiet=g+'发出了带时间的离场录像。评论区改成了讨论那件外套是谁的。';official=fan;
  }else{
   lines.push(x+'说自己和'+y+'一起离开。'+y+'把两张相差三个小时的叫车单发给了助教。',voice(b,'我可以帮你叫车，不能帮你提前三个小时到家。'));
   need='把真实的离场时间说清楚';point='请队友作掩护';trigger='助教要核实有没有人故意瞒报。';fix=x+'承认自己留到了最后，并向'+y+'道歉。';loss=x+'坚持说第一辆车是两个人一起坐的，'+y+'退出了聚会群。';quiet=x+'赶在点名之前说了实话。'+y+'把第二张车单的备注改成了“下次各走各的”。';risk+=.08-.09*A.duty;
  }break;

 case 'tickets':
  title='多出来的一位客人';
  lines=[loc+x+'获赠两张'+t+'。他答应带上表亲'+g+'。',voice(b,'你把票发到我们聊天框里，还问我哪天有空。我都推掉别的邀约了。'),voice(a,'我是想问你能不能帮忙接一下人……')];
  need='把两张票的去向讲清楚';point='赠票归属';trigger='赞助商让俱乐部核对赠票名单，两人却给出了三个名字。';fix=x+'把自己那张让给了'+y+'。'+g+'还问：“那我跟他怎么碰头？举个接机牌吗？”';loss='两张票原样退回。'+y+'不再接他发来的行程单。';quiet=y+'退出了取票群，重新建了个三人群，名字叫“只接人，不进场”。'+x+'答应下次换他去接人。';risk-=.18;official=chair;break;
 case 'home':
  title='两张不同的地图';
  lines=[loc+x+'在手机上给恋人'+g+'看'+t+'。',outsider('恋人','你标了训练基地、机场和主场。我的工作地点呢？'),x+'找'+y+'打听住处。',voice(b,'你要问我去基地几分钟，我答得上来。你要问我怎么劝人搬来，我可没这个本事。')];
  need='让俱乐部协助两人重新看房';point='安家安排';trigger=x+'请队务把这件事转到你这里。他担心家人不愿来这座城市。';fix=g+'给了两个合适的街区。'+x+'把通勤路线重新画了，这次先标了两处工作地点。';loss=g+'暂时不打算搬过来。'+x+'决定等合同到期前再考虑去哪座城市。';quiet=y+'把地图转了半圈：“你俩先选中间那个点。”两个人把搜索范围改了。';official=chair;risk+=.12;break;
 case 'post':
  title='只有好友可见';
  lines=[loc+x+'发了一条只给朋友看的动态，内容是'+t+'。',voice(b,'里面那个人是我。你问了所有人的意见，除了我。'),outsider('经纪人','有人把这条动态转到球迷群了。')];
  need='撤下未经同意发布的内容';point='队友的隐私';trigger=y+'要求球队出面联系转发者。';fix=x+'撤掉了原帖，请转发的人一起删除，并当面向'+y+'道歉。';loss='只删了原帖，转载仍在。'+y+'把'+x+'移出了好友列表。';quiet=x+'联系了最早转发的球迷，把内容收了回来。'+y+'这才把他重新加回好友。';official=fan;break;
 case 'gift':
  title='礼盒底下还有一张纸';
  lines=[loc+'经纪人'+g+'给'+x+'送来品牌方寄的'+t+'。'+x+'转手送给了'+y+'。',voice(b,'你说这是送我的。为什么盒底写着要发三条动态，还要露出队徽？'),voice(a,'我以为那张纸是保修卡。')];
  need='取消未经同意的宣传要求';point='商业露出';trigger='品牌方已经催俱乐部交照片。';fix='品牌方收回了宣传要求，明确不使用队徽。';loss='品牌方要收回礼品。'+y+'把整只盒子放回'+x+'柜子里。';quiet=g+'核对了寄件单，收回礼物。'+y+'问：“那保修卡我能留着纪念吗？”';official=chair;break;
 case 'landing':
  title='接机名单上只有一个人';
  lines=[loc+'刚到队不久的'+x+'去接表亲'+g+'，请'+y+'帮忙。',voice(b,'你说就带一件行李。'),voice(a,'是，就一件。不过现在'+t+'找不到了。'),g+'坚持说最后见到东西是在'+y+'身边。'];
  need='查清行李交接经过';point='失物';trigger='两人在球队群里争了起来，助教收到了三段互相矛盾的语音。';fix='服务台发来认领通知。'+g+'向'+y+'道了歉。';loss='失物登记暂时没有下文。'+y+'觉得自己被冤枉了。';quiet='失物招领处打来电话。'+g+'这才想起来自己为腾手合影把东西放在了柜台上。';risk-=.16;break;
 case 'reunion':
  title='饭桌上最贵的签名';
  lines=[loc+x+'带'+y+'和'+t+'吃饭。老友'+g+'在散席时把整桌账单递给了'+x+'。',outsider('老友','你现在的周薪，买下这桌还用得着看账单？'),voice(b,'你们上一次见面的时候，也是这么分的？')];
  need='处理被挂到球队名下的私人餐费';point='私人消费';trigger='有人擅自报了球队名字，餐厅把账单寄到了俱乐部。';fix='餐厅撤回了寄错的账单，聚会的人平摊了费用。';loss=x+'只得自己付清整桌餐费。他退出了老友群。';quiet=x+'在账单背后签了个名，再把付款码推回桌子中间：“签名免费。菜钱照旧。”';official=chair;break;
 }
 if(!lines.length)throw Error('unknown activity '+kind);
 risk+=.08*(guest.bold?1:-1)+(photo&&visible?.12:0)-(willing?.12:0);
 const problem=R('conflict')<prob(risk)&&W.decisions<3;
 const note=problem?trigger:quiet;
 lines.push(note);
 const paid=!!repay&&!problem&&willing;
 if(paid)lines.push(voice(b,'上回你帮我那次，今天算我还上了。'));
 const contacts={privacy:'请球迷会先联系发布者',damage:'请助教按实际损失调解',credit:'让助教联系店家核对账单',late:'请助教分别核实时间',loan:'请助教见证一次还款约定',seat:'请董事会按赠票登记处理',address:'请董事会协调安家服务',post:'请球迷会协助撤下转载',ad:'请董事会核对赞助条款',pickup:'请助教帮忙还原交接过程',bill:'请董事会要求店家撤单'};
 const handles=photo?fan:official;
 const alternatives={
  privacy:'让当事人自己联系发布者，避免继续扩散',damage:'让双方先商量一个都接受的价格',credit:'让订座人和用餐人一起去核账',
  late:'给当事人一次自己向全队说明的机会',loan:'请两人私下定好还款日',seat:'让两人自己决定谁去',
  address:'给球员时间自己和家里商量',post:'让发布者亲自向队友道歉并联系转发者',ad:'让球员和经纪人先退回礼盒',pickup:'请当事人自己向服务台查询',bill:'让组织聚会的人联系餐厅解决'
 };
 if(problem)lines.push(voice(handles,({ad:'我能去谈合同，但礼物归谁退？',loan:'队里已经有三个人来问了。要不要我去做个见证？',privacy:'我先联系转发的人，还是请他们自己出面？',late:'两个人我都能叫来。分开问，还是让他自己说？',address:'要不要让安家服务的人也去听听？'})[channel]||'他们想'+need+'。您希望谁来处理？'));
 const choices=problem?[{code:'personal',text:alternatives[channel]},{code:'club',text:contacts[channel]}]:[];
 return {title,lines,choices,recall:echo,participants:problem?[handles]:[],reason:point,
  issue:{channel,problem,willing,handles,fix,loss,guest:g,role:support[kind],guestWantsPrivacy:guest.private,
    item:t,visible,off,oldFavor:paid?repay.id:null,paid,ride:kind==='tickets'&&!problem}};
}
export function personal(s,F){
 const q=F.schedule;
 if(q.today||q.kind==='赛前准备'||q.kind==='短恢复'||q.d>109||q.d<5)return;
 const W=world(s,F),d=q.d;
 if(d-W.lastDay<10||W.these.length>=5)return;
 const R=tag=>roll('private',F.seed,F.y,F.team,d,tag);
 // Dates open opportunities, they don't guarantee a story.
 if(R('window')>(q.free?.96:q.road?.77:.56))return;
 const profiles=refreshHouseholds(s,F,W);
 const past=revisit(s,F,W,R);if(past)return past;
 const v=candidates(s,F,W,R,profiles);
 if(W.asides===0&&(q.road||R('everyday')<.28||!v)){
  const moment=glimpse(s,F,W,R);if(moment)return moment;
 }
 if(!v)return;
 const {a,b,kind,channel,item}=v;
 const original='first/'+kind+channel;
 const mixed=W.fresh>=W.startCap||W.seen[original]||v.owed||R('origin')<.17;
 const route=mixed&&arrange(F,W,v,R);
 if(!route&&(W.seen[original]||W.fresh>=W.startCap))return;
 const data=route||scene(F,W,v,R);
 if(!route){W.seen[original]=F.y;W.fresh++;}
 const home=W.people[a];
 if(kind==='home'&&home.apart)data.recall='第'+home.apart+'季，'+home.partner.name+'决定暂时不搬来。两人一直没找到合适的住处。'+data.recall;
 if(q.road)data.lines.unshift(F.people[a].name+'和'+F.people[b].name+'在客场同住，明天对'+F.clubs[q.after.op]+'。');
 const slot=tasks[kind].indexOf(item);
 const key='personal/'+kind+'/'+slot;
 const ids=[a,b,...(data.issue.third?[data.issue.third]:[])];reserve(s.life,s.season,d,ids);
 W.these.push(kind);W.ends.push(channel);W.lastDay=d;W.cast.push(...ids);
 W.last[kind]=W.last[kind+'/'+a]=F.y;W.seen[kind+'/'+slot]=F.y;
 return {...data,key,family:'private',a,b,date:d,stamp:'第'+F.y+'季 · '+q.kind,fixture:data.choices.length?'需要教练决定':'生活片段',
    booking:q.free?{ids,d}:undefined,audit:{mode:'private',kind,slot,route:data.issue.variant||channel,channel:data.issue.channel,road:q.road,physical:out.has(kind),age:v.age,newHere:v.newHere}};
}


// Coach actions commit a course of action, not a guaranteed result.
// The pending record lives inside the save. A later date draws the response.
export function agree(s,e,choice,change){
 const L=s.life,W=L.homeLife,{a,b,id,issue:o}=e,kind=e.audit.kind;
 const x=L.people[a].name,y=L.people[b].name;
 if(o.parent){
  if(o.flags.paid&&W.people[a].unpaid===(o.flags.original||o.parent))W.people[a].unpaid=null;
  if(o.flags.clear){const old=W.bonds.find(t=>t.id===o.parent);if(old)old.used=true}
  if(o.delta)change(L,s,e,o.flags.who||a,b,o.delta);
  L.people[a].lastAction=e.year*130+e.day;
  if(!o.flags.remote)L.people[b].lastAction=L.people[a].lastAction;
  if(o.third)L.people[o.third].lastAction=L.people[a].lastAction;
  e.result=e.lines.at(-1);return;
 }
 if(!o.variant&&kind==='car')W.people[a].car=true;
 if(o.oldFavor&&(o.variant==='return'||o.paid)){
   const prior=W.bonds.find(t=>t.id===o.oldFavor&&!t.used&&t.from===b&&t.to===a);
   if(prior)prior.used=true;
 }
 if(o.third)L.people[o.third].lastAction=e.year*130+e.day;
 if(!choice){
  if(o.variant){
   if(o.newFavor){
    const f=o.newFavor;
    W.bonds.push({id,y:e.year,from:f.from,to:f.to,what:f.note});
    change(L,s,e,f.from,f.to,1);
   }
   if(o.delta)change(L,s,e,a,o.third||b,o.delta);
  }else if(o.willing&&favorKinds.has(kind)){
    if(!o.oldFavor&&!W.bonds.some(t=>!t.used&&t.from===a&&t.to===b))
      W.bonds.push({id,y:e.year,from:a,to:b,what:y+({pet:'替'+x+'照看过狗',landing:'替'+x+'接过亲人',dinner:'帮'+x+'订过约会的座位',car:'陪'+x+'提过车',home:'给'+x+'找房出过主意'})[kind]});
    change(L,s,e,a,b,1);
  }else if(!o.willing&&['post','stream','family','pet'].includes(kind))change(L,s,e,a,b,-1);
  e.result=e.lines.at(-1);
 }else{
   W.decisions++;
   const handler=L.people[o.handles].name;
   const next=e.day+2+Math.floor(roll('delay',s.world.seed,e.year,id)*4);
   W.pending.push({id,next,policy:choice.code});
   e.result=choice.code==='club'?handler+'接下了这件事。':x+'和'+y+'先自己解决。';
   e.result+='第'+next+'天回报进展。';
 }
 L.people[a].lastAction=L.people[b].lastAction=e.year*130+e.day;
}
// Report the action actually ordered, even when both options lead to the
// same outcome. Keep the original scenario and decision intact for replay.
const actions={
 privacy:['亲自联系了发布者','请球迷会追查了最早的发布账号'],
 damage:['跟队友当面谈了赔偿','找双方核对了损失和报价'],
 credit:['和队友去店里对了账','向店里调取了订座和结账记录'],
 late:['在全队面前说明了情况','分开找两人核对了时间'],
 loan:['和队友私下约好了还款日','到场见证了还款约定'],
 seat:['找队友重新商量了两张票给谁','查了赠票登记，找两人核对过名单'],
 address:['把家里的意见又问了一遍','联系了负责安家的工作人员'],
 post:['向队友道了歉，又联系了转发者','请球迷会联系了转发者'],
 ad:['和经纪人申请了退货','代表俱乐部核对了赞助条款'],
 pickup:['找服务台报了遗失','找当事人逐一核实了交接经过'],
 bill:['联系了聚会的组织者，请他去找餐厅','代表俱乐部要求撤回账单'],
 trade:['通知对方取消签名交换','明确告诉对方，球员只会自愿签名'],
 media:['联系对方，撤回了申请','拒绝把出镜当作交换条件'],
 boast:['亲自发了澄清，说明自己没答应带队','代表球迷会发布了统一澄清']
};
export function checkHome(s,d,change){
 const L=s.life,W=L.homeLife;
 if(!W?.pending.length)return;
 W.pending=W.pending.filter(job=>{
  if(job.next>d)return true;
  const e=L.history[job.id-1],o=e.issue,{a,b,coach,year}=e;
  if(e.follow||e.year!==s.season)throw Error('Invalid private follow-up');
  const A=L.people[a],B=L.people[b],boss=o.handles,staff=L.people[boss];
  const club=job.policy==='club',privacy=['post','privacy','address','loan'].includes(o.channel);
  const p=prob(.49+.065*link(s,a,b)+.045*link(s,a,coach)+.05*A.duty-.045*B.firm+(o.willing?.09:-.06)
    +(club?.06*staff.care+.05*staff.duty+(privacy&&o.guestWantsPrivacy?-.26:.21):.06*B.care+.06*A.direct));
  const ok=roll('resolve',s.world.seed,year,e.id,e.key)<p;
  const who=club?staff.name:A.name;
  const action=actions[o.channel]?.[club?1:0]||'回复了';
  let outcome=ok?o.fix:o.loss;
  if(ok&&o.channel==='post')outcome=club?'原帖和转载都已撤下。'+A.name+'当面向'+B.name+'道歉。':'原帖和转载都撤下了。'+B.name+'同意不再追究。';
  if(!club&&ok&&o.channel==='ad')outcome='礼盒已经寄回，赞助商撤销了宣传要求。';
  if(!club&&ok&&['trade','media'].includes(o.channel))outcome='对方确认取消，没有牵连其他人。';
  if(!club&&ok&&o.channel==='boast')outcome='发布者撤下了宣传页，给报过名的人逐一发了更正。';
  e.followDay=d;e.outcome=ok?'settled':'unresolved';
  e.follow=who+action+'。'+outcome;
  change(L,s,e,a,b,ok?1:-1);
  if(!ok||club)change(L,s,e,club?b:a,coach,ok?1:-1);
  if(club)change(L,s,e,a,boss,ok?1:-1);
  if(o.channel==='address')W.people[a].apart=ok?null:year;
  if(o.channel==='loan')W.people[a].unpaid=ok?null:e.id;
  if(!ok&&['late','loan','damage','post','pickup','credit','seat'].includes(o.channel)&&link(s,a,b)<0){
    L.calls.push({due:d+2,k:'破冰',parent:e.id});
  }
  if(!ok&&o.channel==='late'&&e.audit.kind==='stream')A.rest=B.rest=1;
  W.reports??=[];W.reports.push(e.id);
  return false;
 });
}
