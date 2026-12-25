import {refusal} from './story-consequences.js';
import {exposure,evidenceReport} from './story-evidence.js';
// Private lives share the game's people, dates and relationships. Only the
// player's club is narrated. No random draw from the match engine is used.
import {reserve} from './routine.js';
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
 const L=s.life,W=L.homeLife??={people:{},seen:{},last:{},pending:[],season:0};
 if(W.season!==F.y){
   W.season=F.y;W.these=[];W.ends=[];W.cast=[];W.decisions=0;W.routed=0;W.exposed=false;W.asides=0;W.fresh=0;W.startCap=roll('invitations',s.world.seed,F.y)<.27?2:1;W.lastDay=-10;
   for(const [k,n] of Object.entries(W.seen))if(F.y-n>=10)delete W.seen[k];
 }
 return W;
}
const tasks={
 dinner:['两人第一次约会的那家小馆','一家不挂招牌的面馆','一家要排队的火锅店','商场顶楼的旋转餐厅','半夜之前就打烊的海鲜店','老板只接熟客的私房菜馆','两人一直想去的老字号','街角那家露台餐厅'],
 pet:['一只限量版球鞋','一副降噪耳机','一只新买的皮包','一条手工围巾','一双没拆吊牌的手套','一只皮质相机套','一件刚到货的复古球衣','一顶签过名的帽子'],
 car:['一辆双门跑车','一辆加长越野车','一辆只有两个座位的老爷车','一辆贴了哑光车膜的敞篷车','一辆顶着行李箱的旅行车','一辆亮黄色的跑车','一辆比车位还宽的越野车','一辆低得几乎贴地的轿跑'],
 stream:['赛车游戏','双人闯关','格斗游戏','一款做饭游戏','舞蹈游戏','一款推理游戏','钓鱼游戏','足球游戏'],

 party:['生日派对','婚前聚会','新居派对','同学聚会','露台烧烤','小型演唱会的散场聚会','私人电影放映会','化装舞会'],
 tickets:['演唱会内场票','魔术秀前排票','喜剧专场的票','音乐节通票','首映礼邀请函','乐队巡演的票','车展的贵宾票','话剧首演的票'],
 home:['一套靠近训练基地的公寓','一套带院子的小房子','一套能看见江景的房子','一套靠近地铁口的公寓','一套带地下车位的房子','一套有隔音室的公寓','一套能养宠物的房子','一套精装复式'],
 post:['私下给队友起的外号','手机里存的队友头像','队友睡着以后打呼噜的录音','给队友拍的证件照花絮','队友唱到一半就跑调的清唱','队友小时候的发型','队友试穿礼服时的照片','队友在车上说梦话的录音'],
 gift:['一块同款腕表','一套限量音响','一件联名外套','一部折叠手机','一台新游戏机','一副定制耳机','一台新相机','一双绝版球鞋'],
 landing:['家里房门的备用钥匙','公寓的门禁卡','车库的遥控器','装证件的腰包','托运的行李箱','一袋冻得硬邦邦的家乡菜','一只装满易碎品的箱子','装着被褥的真空袋'],
 reunion:['一桌老同学','原来的街坊','以前的室友','一群儿时的玩伴','当年的邻居','以前的同事','小学同学','几位老朋友']
};
const out=new Set(['dinner','pet','car','party','landing','reunion']);
const support={dinner:'partner',pet:'friend',car:'agent',stream:'friend',party:'friend',tickets:'sibling',home:'partner',post:'agent',gift:'agent',landing:'sibling',reunion:'friend'};

const means={dinner:['privacy','credit'],pet:['damage'],car:['privacy','damage'],stream:['late','privacy'],party:['late','privacy'],tickets:['seat'],home:['address'],post:['post'],gift:['ad'],landing:['pickup'],reunion:['bill']};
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
    stream:1.15+(age<24?.6:0)-.09*p.duty,
    party:adult&&visible?1.14+.18*p.direct:0,tickets:visible?1.1+.09*p.care:0,
    home:paired&&(newHere||s.world.contracts[a].until===F.y||h.rise||h.apart)?1.5:0,
    post:visible?1+.15*p.direct:0,gift:adult&&(visible||h.rise)?1.05+.15*p.aim:0,
    landing:newHere&&q.d<68?1.8:0,reunion:adult&&(age>=24||h.rise)?1.1+.12*p.direct:0
  };
  for(const [kind,m] of Object.entries(motives)){
   if((kind==='post')&&W.last[kind]>=F.y-9)continue;
   if(m<=0||W.these.includes(kind)||W.last[kind]>=F.y-1||W.last[kind+'/'+a]>=F.y-4)continue;
   if(out.has(kind)&&(!adult||!q.free))continue;
   if(q.road&&(!room||!['post','stream','tickets'].includes(kind)))continue;
   if(!q.road&&!q.free&&!q.training&&!q.recovery)continue;
   if(kind==='stream'&&(!q.road&&!q.free||age<18))continue;
   const roles=nearby.filter(u=>u.id!==a&&(!['dinner','post','landing','pet','car'].includes(kind)||!refusal(L,F.team,a,u.id,kind))&&!W.cast.slice(-2).includes(u.id)&&
     (!q.road||room.includes(u.id))&&(!out.has(kind)||u.age>=18)&&
     (kind!=='stream'||u.age>=18)&&(kind!=='car'||u.age>=18)&&
     (kind!=='home'||!newHere||s.world.contracts[u.id].since<F.y));
   if(!roles.length)continue;
   const u=best(roles,u=>R('peer'+a+u.id+kind)+.22*F.rel(a,u.id)+.12*u.p.care-.26*W.cast.filter(i=>i===u.id).length);
   // A host forgetting an invoice or posting private pictures is an
   // occasional property of that contact, not every club's checklist.
   const channels=means[kind].filter(t=>roll('incident',s.world.seed,a,kind,t)<.042&&(kind!=='car'||t!=='damage'||u.home.car)&&!W.ends.includes(t)&&(t!=='late'||!q.road||kind==='stream'));
   channels.sort((i,j)=>(W.seen['first/'+kind+i]||0)-(W.seen['first/'+kind+j]||0)+R('topic'+a+i)-R('topic'+a+j));
   if(!channels.length)continue;
   if(W.fresh>=W.startCap||W.seen['first/'+kind+channels[0]])continue;
   const pool=tasks[kind].filter((item,i)=>!W.seen[kind+'/'+i]);
   if(!pool.length)continue;
   const weight=(W.fresh<W.startCap&&!W.seen['first/'+kind+channels[0]]?1.6:0)+m+(h.apart&&kind==='home'?.8:0)+R('want'+kind+a)*1.65+(out.has(kind)?.9:0)-(W.cast.includes(a)?.45:0);
   list.push({a,b:u.id,kind,weight,visible,age,w,mid,high,newHere,item:choose(pool,R('item'+a+kind)),channel:channels[0]});
  }
 }
 return best(list,x=>x.weight);
}


// Old incidents compete with new invitations. Reconsider them only when a
// fact changes. A contact cannot be invented just to resolve an old conflict.
function revisit(s,F,W,R){
 const L=s.life,q=F.schedule,y=F.y,d=q.d;
 if(q.road||W.these.filter(k=>k.startsWith('echo/')).length>=2)return;
 const pool=[];
 W.read??={};
 for(const e of L.history.slice(-120)){
  if(e.family!=='private'||(e.issue?.variant&&e.issue.variant!=='balance'&&e.audit?.kind!=='场外')||(e.issue?.parent&&e.issue.channel!=='echo/balance')||W.read[e.id]||e.year*130+e.day+15>y*130+d)continue;
  const {a,b,id}=e,p=W.people[a],o=e.issue;
  if(!F.fit.includes(a)||!p||!o||L.people[a].lastAction>=y*130+d-2)continue;
  const elapsed=(y-e.year)*130+d-e.day;
  const home=F.fit.includes(b)&&L.people[b].lastAction<y*130+d-2;
  const moved=F.squad[b]&&F.squad[b][0]!==F.team;
  if(!home&&!moved)continue;
  const record=F.record[a],name=L.people[a].name,other=L.people[b].name;
  const recent=record?.latest===q.before?.day&&q.recovery&&record.prevGoals>0;
  const afterRise=p.rise&&y>e.year;
  const prior=e.outcome==='unresolved',k=e.audit.kind;
  const add=(key,score,title,lines,delta=0,flags={})=>{
   // A stale candidate cannot be queued by an earlier branch either.
   const limit=({morning:45,frame:60,twoCircles:120,secondTake:100,goBetween:45,dog:95,blur:80,moved:Infinity,balance:Infinity,clearBalance:Infinity})[key]??150;
   if(elapsed>limit||key==='secondTake'&&!F.allowWarm)return;
   if(W.seen['past/'+key]||!home&&!flags.remote)return;
   pool.push({id,a,b,score:score+R('chance'+key+id),key,title,lines,delta,flags});
  };
  if(k==='场外'){
   // Match or contract evidence, not elapsed time, determines the next beat.
   if(!home)continue;
   const pairPlayed=F.recent.some(row=>row[0]===b)&&F.recent.some(row=>row[0]===a);
   if(o.channel==='life/gesture'&&e.outcome==='video'&&recent&&pairPlayed){
    const together=F.rel(a,b)>=0&&R('copy'+id)<prob(.56+.09*L.people[b].care);
    add('secondTake',4,'这次不用补录了',[
     name+'在对阵'+record.oppo+'时进了球。庆祝之前，他先看了一眼'+other+'。',
     together?say(b,'你往那边站，给我留点位置。'):say(b,'别看我，看镜头！'),
     (together?'两个人一起':name)+o.detail+'。',
     e.j===0?'晚上，孩子家里给他发来一张暂停画面。屏幕前的小孩也摆着同样的姿势。':'球迷会收到了一排模仿视频。'+other+'在其中认出了自己的父母。'
    ],together?1:0);
   }
   if(o.channel==='life/empty'&&y===e.year+1&&s.world.contracts[a].until>e.year&&s.world.contracts[a].since<=e.year&&q.training){
    add('unpacked',4,'续约以后',[name+'新赛季还留在队里，合同已经续上。'+other+'问起他客厅那个箱子。',say(a,'拆了。'),say(b,'总算能摆出来了。'),say(a,'结果才发现，架子还在上一个家里。')]);
   }
   if(o.basis&&prior&&e.followDay!=null&&q.training&&elapsed<=45&&e.story?.resolution?.verified===false&&F.rel(a,b)>=0){
    const f=o.basis;
    // In this branch the only missing link was an absent original.
    if(R('resend/'+e.id+d)<.55&&f.type!=='phone'){
     const explained=f.consent?'按当事人的要求，助教只把经过写成了文字。':'当事人同意公开完整对话，助教把原始材料交给了俱乐部。';
     add('original',4,'终于找到了原件',[
      f.guest+'翻出旧手机，把'+f.record+'发给了'+name+'。'+name+'和'+other+'一起找到了助教。',explained,
      '俱乐部向记者说明，'+f.correction+'。原先发消息的账号补上了更正。',say(b,f.type==='game'?'把自动排阵那段留下，我要发给游戏客服。':'下次录视频，把开头和结尾一起存好。')
     ]);
    }
   }
   if(o.basis&&q.recovery&&q.before?.away&&pairPlayed&&e.followDay!=null&&elapsed<=60){
    const f=o.basis;
    if(f.type==='screen'&&e.outcome==='settled')add('frame',3,'大巴上的首发名单',[
     '这趟客场回来，'+name+'和'+other+'在大巴上看到了新版座位表。队务特意把“大巴座位表”印在了每一行。',
     say(b,'我这回排第几？'),say(a,'你第一。'),say(b,'总算进首发了。'),say(a,'你往旁边看看。第一排，负责发晕车袋。')
    ]);
    if(f.type==='game'&&e.outcome==='settled')add('teamSheet',3,'这次没用自动排阵',[
     '客场回来的路上，'+other+'又找'+name+'玩上次那款足球游戏。'+name+'手动把自己放进了首发。',
     say(b,'你把谁换下去了？'),say(a,'你。'),say(b,'把直播打开。我也有话要说。')]);
    if(f.type==='mic'&&e.outcome==='settled')add('duet',3,'两辆车都没躲过',[
     '客场返程，'+name+'特意跟'+other+'分开坐了两辆车。两辆大巴刚开出球场，队群里就多了一条三分钟的语音。',
     say(b,'怕你听不见，给你录了一遍。'),name+'按下播放键。车里的队友竟然跟着唱了起来。']);
   }
   if(o.channel==='life/clock'&&q.training&&record.streak>=3&&(e.year<y||record.latest>e.day)&&record.now.played>=3&&e.outcome==='settled'){
    add('morning',3,'这回他来开门',[name+'提前半小时到了会议室，队友'+other+'发现他正抱着投影仪等在门口。',say(b,'这回定了几个闹钟？'),say(a,'一个也没定。'),say(a,'我跟助教说，以后每天早上把投影仪放我这儿。'),say(b,'你要是再睡过头呢？'),say(a,'那就全队一起给我打电话了。')]);
   }
   if(o.channel==='life/remote'&&recent&&pairPlayed&&o.third&&F.fit.includes(o.third)&&F.recent.some(row=>row[0]===o.third&&row[1])){
    add('twoCircles',5,'这回两个都圈上',[name+'和'+L.people[o.third].name+'都在刚结束的比赛里进了球。表亲'+p.sibling.name+'又发来一段标记过的视频。',say(b,'看仔细，这次他说保证没圈错。'),say(o.third,'是没错。我俩都圈上了。')],0,{third:o.third});
   }
   continue;
  }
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
  // A reunion may wake up a long memory. A running joke or minor dispute
  // needs a recent cause. Transfers and outstanding money are checked above.
  if(p.apart===e.year&&k==='home'&&prior&&y>e.year){
   const stay=s.world.contracts[a].until>y;
   add('apart',4,'地图上第三个点',[name+'的恋人'+p.partner.name+'发来了新地图。两处工作地点之间，多了一座车站。',say(a,stay?'合同还有一阵。我试着坐车过去，周末不用你一个人来回跑。':'这季合同到期。签之前，这次我会先跟家里商量。'),say(b,'把我上次给你的中介电话删了吧。他昨天还问我算不算成交。')]);
  }
  if(!e.issue.variant&&halfYear(e,y,d)&&o.channel==='address'&&e.outcome==='settled'&&q.free){
   add('key',2,'帮忙搬家的代价',[p.partner.name+'选的新住处离两边的工作地点都不远。搬家那天，'+other+'来帮忙。',say(b,'你们说的是三栋六楼，还是六栋三楼？'),say(a,'三栋六楼。你按了谁家的门铃？'),say(b,'六栋。那家人让我顺便把旧沙发抬走。')],1);
  }
  if(home&&recent&&p.dog&&k==='pet'&&!o.variant){
   add('dog',2,'比分下面那行字',[name+'进球以后，老友'+p.friend.name+'发来一张狗“'+p.dog+'”趴在电视前的照片。',say(b,'把镜头往左移一点。'),say(a,'你要看慢镜头？'),say(b,'我想看看它嘴里那件东西是不是我的。')]);
  }
  if(y===e.year+1&&home&&afterRise&&k==='reunion'&&!o.variant){
   add('raise',2,'涨薪的消息传得多快',[name+'刚涨了工资。'+other+'收到一张聚餐邀请，付款人那栏已经替'+name+'填好了。',say(b,'这次还去吗？'),say(a,'我去。我带了计算器，争取这次精确到每个人吃了几个虾。')]);
  }
  if(home&&W.people[b]?.car&&q.free&&k==='car'&&!o.variant&&o.channel==='damage'&&e.outcome!=='unresolved'){
   add('park',2,'空着的两个车位',[other+'把车停在最远的角落。'+name+'给他发了一张照片，两台车隔着整座停车场。',say(a,'我已经停好了。'),say(b,'好。那我现在敢回去拿东西了。')]);
  }
  if(home&&recent&&['dinner','party','post','stream'].includes(k)&&!o.variant&&o.channel==='privacy'){
   add('blur',2,'全队最安全的一张照片',[name+'进球后，'+other+'把庆祝照传到队里，请他确认能不能发。',say(a,'这回你把我也打码了。'),say(b,'你再仔细看，连球我都没放过。')]);
  }
  if(home&&q.training&&F.rel(a,b)<0&&prior&&e.effects.some(t=>t.now<t.was&&[a,b].includes(t.a)&&[a,b].includes(t.b))&&!L.calls.some(t=>t.parent===id)&&!L.history.some(t=>t.prev===id&&t.k==='破冰'&&t.effects.some(u=>u.now>u.was))){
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
 const x=L.people[a].name,yName=L.people[b].name;
 // Reuse the relevant fact, never the whole previous popup.
 const memo=({
  secondTake:x+'上次没能在进球后做出约好的庆祝动作，只好补录了一段视频。',
  unpacked:x+'怕合同到期又要搬家，一直没拆箱。',
  morning:x+'上回赶到会议室时，战术会已经散了。',
  twoCircles:'上回亲戚给进球视频画圈，认错了人。',
  balance:yName+'帮'+x+'垫了一笔钱，一直没收回来。',
  clearBalance:x+'上次只还了'+yName+'一部分钱。',
  dog:yName+'上回替'+x+'照看过狗。',
  raise:'上次聚餐，老朋友觉得'+x+'踢球赚得多，该他买单。',
  blur:'这两人上回的照片惹了麻烦。'
 })[key]||oSummary(old,L)||old.lines[0];
 const channel='echo/'+key;
 W.seen['past/'+key]=y;W.read[id]=true;
 W.lastDay=d;W.these.push(channel);W.cast.push(...ids);reserve(L,y,d,ids);
 return {a,b,title:r.title,lines:r.lines,key:channel+'/'+id,family:'private',date:d,stamp:'第'+y+'季 · '+q.kind,fixture:'生活后续',participants:third?[third]:[],
   choices:[],recall:'第'+old.year+'季 · '+old.title+'。'+memo,booking:q.free?{ids,d}:undefined,
   issue:{channel,parent:id,third,flags,delta:r.delta,variant:key},audit:{mode:'private',kind:'旧事',route:key,channel,physical:false,road:false}};
}
function oSummary(old,L){
 const f=old.issue?.basis;
 if(f)return f.wrong+(old.outcome==='settled'?'，后来澄清了。':'，当时没找到原件。');
 const x=L.people[old.a].name,y=L.people[old.b].name;
 const settled=old.outcome==='settled';
 const g=old.issue?.guest;
 if(old.issue?.channel==='address')return x+'找'+y+'打听住处，想让伴侣'+g+'一起搬来。'+(settled?'两人选好了都方便上班的街区。':old.outcome?'两人没谈拢，'+g+'决定暂时不搬。':'两人决定一起重新找房。');
 if(old.issue?.ride)return x+'请'+y+'去接亲戚，'+y+'却以为自己也有票。说开以后，'+x+'答应下次换他去接人。';
 if(old.audit?.kind==='car'&&old.issue?.channel==='damage')return x+'提新车当天，倒车蹭到了'+y+'的车。';
 if(old.issue?.match)return old.lines[0];
 if(old.issue?.variant==='clock')return old.lines[0];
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
    if(!test||key==='parents'&&!F.allowWarm||W.seen['aside/'+key])return;
    // Recurring personal habits are stable across seasons. A story must fit
    // this player, even if the club hasn't seen that particular incident yet.
    if(roll('privateHabit',s.world.seed,a,key)>.31)return;
    jobs.push({a,z,key,generate,weight:R('select'+key)+.23*R('cast'+key+a)-.25*W.cast.filter(i=>i===a).length});
   };
   add('move',seen===0&&age>=18&&q.free&&s.world.contracts[z].since<F.y,()=>['空房间的回声',[x+'刚搬来，家里还没桌子。'+y+'帮他把外卖摆在两个行李箱上。',say(a,'房东说家具齐全。'),say(z,'房东是看你签了几年的合同才决定送几把椅子吗？'),P[z].care>0?y+'回去搬了张折叠桌来。':x+'给房东发了一段长达八秒的回声。'],P[z].care>0?1:0]);
   add('dogwalk',q.free&&h.dog&&age>=18&&F.squad[z][2]>=18&&P[a].direct<1,()=>['谁的回头率高',[x+'和'+y+'出门遛狗。路人喊了声“'+h.dog+'”，狗和主人都回了头。',say(z,'认识你的？'),say(a,'不认识。我戴了帽子，忘了给它也戴一顶。'),'对方蹲下去给狗拍了张照，手机递给了'+x+'：“麻烦你帮我们拍张合影。”']]);
   add('muted',q.road&&age>=h.partnerAge,()=>['静音键',['熄灯后，'+x+'和恋人'+partner+'视频。室友'+y+'已经换了三次睡姿。',say(z,'耳机戴了没？'),say(a,'戴了啊。'),say(z,'那我为什么还能听见你们讨论我打不打呼噜？')],P[z].firm>0?-1:0]);
   add('school',age>=18&&age<=20&&rec.now.played>0&&P[a].direct>0,()=>['职业那一栏',[x+'第一次替表亲'+kin+'填紧急联系人，职业写了“职业球员”。学校打来电话核实。',say(z,'怀疑你冒充别人？'),say(a,'他们想请我参加家长接力。我说我不是家长，他们说那更好了。')]]);
   add('date',q.free&&age>=h.partnerAge&&h.partner.private&&rec.now.goals>=3&&F.rel(a,z)>0,()=>['菜单背面',[x+'向'+y+'打听哪家餐馆不容易被认出来。他想带恋人'+partner+'过个安静的纪念日。',say(z,'上次那家不行？'),say(a,'不行。我刚坐下来，服务员就拿菜单背面给我画了套阵型。')]]);
   add('fans',q.free&&rec.now.goals>=3&&age>=18&&F.squad[z][2]>=18&&P[a].direct>=1,()=>['买菜送的葱',[x+'和'+y+'一起买菜，摊主多送了一把葱。',say(a,'这算我最近进球的奖励吗？'),say(z,'你再仔细听听。'),'摊主追过来：“下场别再给我儿子支持的队进球了！”']]);
   add('rent',q.training&&contract.wageK>other.wageK*1.6&&age>=23&&F.squad[z][2]<=21,()=>['离基地十分钟',[y+'让'+x+'帮他打听附近的房租。'+x+'转给他一套熟人的空房。',say(z,'一个月？'),say(a,'一周。'),F.rel(a,z)>0?x+'收回了链接：“我替你问问能不能只租楼上一间。”':y+'把“离基地十分钟”改成了“离地铁十分钟”。']]);
   add('account',q.recovery&&rec.prevGoals>0&&rec.latest===q.before?.day,()=>['家庭群的赛后评分',[x+'昨晚进球后打开家庭群。置顶消息是表亲'+kin+'的投票：“谁把外婆的会员账号挤下去了？”',say(a,'全家都看了，就她没看着。'),say(z,'我手机里有回放。'),say(a,'她不要回放。她要把所有人的密码改了。')]]);
   add('oldmate',q.road&&seen>=3&&P[a].care>=0,()=>['迟到的快递',['客场报到，前台把一个写着'+x+'名字的纸箱交给了室友'+y+'。',say(z,'你连住哪儿都告诉球迷了？'),say(a,'老朋友'+pal+'寄的，说是我落在他家的东西。'),'箱子里是他落下的充电器。手机已经换了三代，插头对不上了。']]);
   add('collector',q.training&&age>=29&&seen>=3,()=>['不对外出售',[x+'的老友'+pal+'在二手平台上发现了他刚入队时送给亲友的签名照。',say(z,'你还认得出是哪张？'),say(a,'背面写着“送给我最好的朋友”。卖家连落款都没遮。'),'卖家又发来消息，问'+x+'能不能证明是真迹。']]);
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
 if(q.road&&!lines[0].includes(P[z].name))lines.unshift('这趟客场，'+P[a].name+'和'+P[z].name+'同住一间。');
 W.seen[id]=F.y;W.asides++;W.lastDay=q.d;W.these.push(id);W.cast.push(a,z);
 reserve(L,F.y,q.d,[a,z]);
 return {a,b:z,key:id+'/'+F.y,title,lines,family:'private',date:q.d,stamp:'第'+F.y+'季 · '+q.kind,fixture:'生活片段',
  choices:[],issue:{variant:'aside',channel:id,delta},audit:{mode:'private',kind:'日常',channel:id,route:key,physical:false,road:q.road},booking:q.free?{ids:[a,z],d:q.d}:undefined};
}


// Private time belongs to the player. Select among situations made possible by
// this date and this player's life. Compose the reaction only after casting.
function encounter(s,F,W,R){
 const q=F.schedule,d=q.d,P=F.people,L=s.life;
 const ids=F.fit.filter(i=>P[i].lastAction<F.y*130+d-1&&!W.cast.slice(-2).includes(i));
 const pool=[];
 for(const a of ids){
  const h=W.people[a],p=P[a],x=p.name,rec=F.record[a],age=F.squad[a][2],pos=F.squad[a][1];
  if(!h||!rec||W.cast.includes(a))continue;
  const b=q.road?F.rooms.find(v=>v.includes(a))?.find(i=>i!==a&&ids.includes(i)):
    best(ids.filter(i=>i!==a),i=>.25*F.rel(a,i)+R('share/'+a+i)+.12*P[i].care);
  if(!b)continue;
  const y=P[b].name,young=age<20,adult=age>=18,familiar=F.rel(a,b)>0;
  const atHome=q.free&&adult&&F.squad[b][2]>=18;
  const played=rec.latest===q.before?.day&&!!F.recent.find(row=>row[0]===a);
  const notable=rec.now.goals>=3||played&&rec.prevGoals>0;
  const busy=q.tight&&q.recovery;
  const pal=h.friend.name,kin=h.sibling.name,agent=h.agent.name;
  const add=(key,eligible,make,priority=0)=>{
   if(!eligible||(['gesture','empty'].includes(key)&&!F.allowWarm)||W.seen['life/'+key]||roll('habit',s.world.seed,a,key)>(['addressBook','pickupTrain','trunk'].includes(key)?.11:.38))return;
   pool.push({a,b,key,make,score:R('window/'+key)+.28*R('actor/'+a+key)+priority});
  };
  const A=t=>say(a,t),B=t=>say(b,t);
  const habit=p.direct>=1,discreet=p.direct<0||p.duty>0;
  const sound=choose(['把两只手举过头顶，做一对兔耳朵','假装拿着方向盘倒车入库','捏着鼻子，假装跳进游泳池'],R('gesture'+a));
  const game=q.after&&F.clubs[q.after.op];
  // Shared photos, chats and clips can spread through the actual squad.
  // A third team-mate must be available and have a reason to join in.
  const c=!q.road&&best(ids.filter(i=>i!==a&&i!==b&&F.rel(i,b)>0&&F.squad[i][2]>=18),
      i=>F.rel(i,a)+P[i].direct*.2+R('chat/'+i+a));
  const meeting=c&&P[c].name;
  add('lecture',c&&q.training&&rec.now.played>1&&young&&P[c].direct>0,()=>{
   const shared=F.rel(a,c)>0;
   return {title:'一分钟的职业介绍',third:c,lines:[
    '表亲'+kin+'要在学校介绍家人的工作，请'+x+'录一分钟视频。队友'+y+'帮忙拍摄，'+meeting+'从旁边探进了头。',
    say(c,'踢职业足球最重要的，是学会在车上睡觉。'),
    A('我准备了两页稿子，你这一句都给我毁了。'),'视频传过去，老师很快回了消息。',
    shared?'老师想让三个人一起录，题目改成了《你们平时几点睡》。':x+'要求重录。'+meeting+'这回没入镜，只在门外举了张写着“记得说要好好学习”的纸。'],delta:shared?1:0};
  });
  add('remote',c&&q.recovery&&played&&F.recent.some(t=>t[0]===c)&&rec.prevGoals>0,()=>{
   return {title:'我家人给你做了个集锦',third:c,lines:[
    x+'昨天进了球。表亲'+kin+'在视频里用红圈标出他，发到了家庭群。',
    B('等一下。你都起脚了，怎么这圈还在往回跑？'),
    say(c,'圈里那个是我。'),A('难怪他们一直夸我，进完球回防还这么快。')]};
  });
  add('groupSeat',c&&atHome&&s.world.contracts[a].since===F.y&&s.world.contracts[b].since<F.y&&P[c].care>0,()=>{
   const moved=F.rel(a,c)>0;
   return {title:'新家离球场五分钟',third:c,lines:[
    x+'约了中介看房。房源介绍写着“步行五分钟到球场”。'+y+'看了定位，叫上住在附近的'+meeting+'一起去。',B('中介说从这儿走到球场只要五分钟，真有这么近？'),
    say(c,'围墙后面。你要是能翻过去，三分钟都用不了。'),A('大门呢？'),
    moved?meeting+'带他们绕到大门，用了半小时。回来的路上，'+x+'在那条街上又看中了一套。':'中介打开导航，把“步行”悄悄换成了“驾车”。'],delta:moved?1:0};
  });
  add('hat',c&&atHome&&notable&&h.friend.bold&&F.rel(a,c)>=0,()=>{
    const talkative=P[c].direct>0;
    return {title:'一眼就认出来了',third:c,lines:[
     '休息日出门买东西，'+x+'怕被认出来，借了'+y+'的鸭舌帽。'+meeting+'在商场门口跟他们碰头。',
     A('刚进门就有个小孩找我签名。'),B('我这帽子有这么出名吗？'),
     say(c,talkative?'我就喊了一声你的名字，谁知道排队的人全回头了。':'你把帽子摘下来。'),
     talkative?x+'把签字笔塞给'+meeting+'：“下一个叫你，你自己签。”':'帽子背后绣着'+y+'的号码。小孩指着'+y+'说：“我是想请他签。”']};
  });
  add('gesture',q.training&&game&&q.after.day-d<=7&&pos>=2&&rec.now.goals>0&&p.care>=0,()=>{
   const crew=F.fan;
   return {title:'进球以后记得做这个动作',lines:[
    '一个小球迷寄给'+x+'一段视频，问他下场对'+game+'要是进了球，能不能学自己'+sound+'。',
    A('我试一下。你先替我看看，像不像？'),
    B(habit?'像。再来一遍，刚才只拍到了我的笑声。':'像。你确定进球以后还能记得住？'),
    say(crew,'家长同意我们联系孩子。公开回应的话，只能拍球员。')],
    choice:['让球员私下回一段视频','由球迷会公开回应，只拍球员'],handles:crew,match:'gesture',detail:sound};
  },.14);
  add('mute',q.road&&young&&p.duty>=0,()=>({
   title:'明天上午九点交',lines:[
    '客场酒店，'+x+'正对着衣柜录外语课作业，室友'+y+'在床上看对手的录像。',
    B('你是怕我笑话你？'),A('我交了两遍，老师说后面一直有人喊“回去，回去”，听不清。'),
    P[b].care>=0?y+'戴上了耳机。第三遍，老师终于听清了敲门查房的助教。':y+'把声音关了，改用枕头比划防线该往哪儿退。']}));
  add('pickupTrain',atHome&&played&&p.care>=0,()=>{
   const gameTalk=rec.prevGoals>0?'电视上刚好在放他的进球。':'电视上在重播他刚踢完的比赛。';
   const reveal=habit||R('chat'+a)<.35;
   return {title:'等下一班车',lines:[
    x+'休息日去见老友'+pal+'，没赶上原定的车。候车时，旁边一家人认出了他，问他要不要凑桌吃点东西。',
    reveal?x+'和他们拼了桌。'+gameTalk:x+'指了指叫号屏，说自己还得赶车。小孩递过来一张纸。',
    B(reveal?'他们跟你聊什么？':'又有人找你签名？'),
    A(reveal?(rec.prevGoals?'他们让我往边上坐坐。我挡着回放了。':'他们问我能不能听见看台上喊换人的声音。'):'他把检票口和车次抄给我了。还画了条路。')
   ]};
  });
  add('clock',q.training&&p.duty<0&&age>=18&&R('late'+a)<.24,()=>{
   const cause=rec.streak>=3?'昨晚定了七点的闹钟。刚才才发现，是晚上七点。':'我把闹钟关了，想着再眯五分钟。再睁眼的时候，群里都在发会议纪要了。';
   const lesson=pos<2?'防角球时谁守前点':'前场丢球后谁先回追';
   return {title:'散会了，他来了',handles:F.assistant,
    lines:['上午的战术会刚散，'+x+'才冲进会议室。队友'+y+'正在帮助教'+P[F.assistant].name+'收投影仪。',
     A(cause),B('你倒是赶上了，正好帮我把幕布卷起来。'),
     say(F.assistant,'今天讲的是'+lesson+'。其他人都练过了，他还得补。您看怎么安排？')],
    choice:['让'+x+'看完录像，下次当着全队讲一遍','请助教单独给'+x+'补课，再考他一次'],
    action:['看完录像，在队友面前画出了站位','给'+x+'单独讲了一遍，随后收起战术板让他自己画'],
    yes:x+'把每个人的位置都标对了。',no:x+'把两名队友的位置画反了。助教让他明天再来一次。'};
  });
  add('addressBook',atHome&&h.partnerAge<=age&&notable&&h.partner.private,()=>({
   title:'餐厅里的暗号',lines:[x+'和恋人'+h.partner.name+'吃饭时，有人举起手机。两个人立刻换了桌。',B('拍到你们了？'),A('人家扫桌上的码点菜。我们坐下才发现，刚才点的菜全送到原来那桌去了。')]}));
  add('empty',q.training&&s.world.contracts[a].until===F.y&&age>=25&&rec.now.played<=5&&d>55,()=>{
   return {title:'没拆封的箱子',lines:[
    '合同到这个赛季结束。'+x+'收到房东的消息，问明年还租不租。经纪人'+agent+'说续约的事暂时给不了准信。',
    B('你客厅里那箱东西怎么一直没拆？'),
    A(p.aim>0?'奖杯。等知道下一站是哪儿再说吧。':'我爸给我寄的书。上回光装箱我就装了两个晚上。'),
    familiar?y+'没有再问。下午他把自己用过的短租房清单发了过来。':x+'把租房网站的收藏夹改名叫“待定”。'],delta:familiar?1:0};
  },.24);
  add('rest',busy&&played&&rec.streak>=2,()=>({
   title:'这也算午睡？',lines:['连续踢了'+rec.streak+'场，'+x+'刚做完恢复。队医'+P[F.doctor].name+'看了一眼他的睡眠记录，把手机递给旁边的队友'+y+'。',
    say(F.doctor,'手环说你下午三点睡了四十分钟。那天你们在干吗？'),
    A('那会儿在开战术会。'),
    P[b].direct>0?B('要不您再查查我的？我们俩可能是同时睡着的。'):y+'默默把自己的手环摘了下来。'],extra:F.doctor}));
  add('oldclub',q.recovery&&played&&s.world.contracts[a].since===F.y&&age>=21&&h.friend.bold,()=>({
   title:'被拉回了老群',lines:['老朋友'+pal+'把'+x+'拉回了儿时踢球的群。'+x+'发了一张赛后合照，几分钟后就收到了十几条一模一样的回复。',
    B('他们说什么？'),A('请把你身上那件球衣退掉。'),'群里一半人支持的都是这场的对手。']}));
  const incident=(key,when)=>add(key,when&&(!W.lastExposure||F.y-W.lastExposure>=2)&&!W.exposed&&W.decisions<3,()=>exposure(F,W,a,b,key,R));
  incident('phone',q.training&&notable&&h.agent.bold);
  incident('screen',q.road&&rec.now.played>1&&game&&h.friend.bold);
  incident('game',atHome&&h.friend.bold&&rec.last.length>=3&&rec.last.slice(-3).some(l=>!l.g));
  incident('boots',q.training&&adult&&h.friend.bold&&F.rel(a,b)>=0);
  incident('mic',q.recovery&&played&&rec.prevGoals>0&&F.recent.some(t=>t[0]===b)&&h.friend.bold&&P[a].direct>0);
  add('trunk',q.free&&adult&&h.car&&p.care>0&&q.before?.away&&F.squad[b][2]>=18,()=>({
   title:'后备箱的味道',lines:[x+'开车带'+y+'去买东西。车门刚打开，'+y+'就把头缩了回来。',B('你是不是把训练服忘车里了？'),A('我早拿出来了。'), '两个人掀开备胎盖板，在下面找到了一盒上个客场带回来的奶酪。']}));
  add('boots',q.training&&young&&rec.now.played>0&&h.sibling.bold,()=>({
   title:'鞋底不能洗',lines:['表亲'+kin+'要把'+x+'穿过的第一双比赛鞋摆在家里。'+x+'刚拍了张洗干净的照片过去，电话就响了。',A('他说土也要留着。'),B('你打算怎么办？'),A(discreet?'把鞋寄过去，土让他自己想办法。':'刚去问了场地师，他说我再敢挖就告诉教练。')]}));
 }
 const event=best(pool,j=>j.score);if(!event)return;
 const {a,b,key,make}=event,t=make(),token='life/'+key;
 const handlers=t.handles||t.extra;
 const choices=t.choice?.map((text,i)=>({text,code:i?'club':'personal'}))||[];
 const ids2=[a,b,...(t.third?[t.third]:[])];reserve(L,F.y,d,ids2);
 if(t.basis||t.contained){W.exposed=true;W.lastExposure=F.y}
 W.routed++;W.lastDay=d;W.these.push(token);W.cast.push(...ids2);W.seen[token]=F.y;
 if(q.road&&key!=='screen'&&!t.lines[0].includes(P[b].name))t.lines.unshift('这趟客场，'+P[a].name+'和'+P[b].name+'同住一间。');
 return {a,b,key:token,title:t.title,lines:t.lines,choices,family:'private',date:d,stamp:'第'+F.y+'季 · '+q.kind,fixture:choices.length?'需要教练决定':'生活片段',
  participants:[handlers,t.third].filter(Boolean),booking:q.free?{ids:ids2,d}:undefined,
  issue:{basis:t.basis,variant:key,channel:token,third:t.third,handles:handlers,actions:t.action,match:t.match,detail:t.detail,fix:t.yes,loss:t.no,delta:t.delta||0,willing:P[b].care+F.rel(a,b)>=0},
  audit:{mode:'private',kind:'场外',route:key,channel:token,road:q.road,physical:q.free,age:F.squad[a][2],fixture:t.match?q.after.id:null}};
}

// A situation supplies the participants, stakes, evidence and competing wishes.
// Escalation and settlement are shared across situations. A private exchange
// is visible to the player as a vignette, never treated as coach knowledge.
function scene(F,W,v,R){
 const {a,b,item:t,kind,channel,visible}=v,P=F.people,A=P[a],B=P[b],x=A.name,y=B.name;
 const h=W.people[a],guest=h[support[kind]],g=guest.name;
 const off=F.schedule.free;
 const helper=F.assistant,fan=F.fan,chair=F.chair;
 const tie=F.rel(a,b);
 const willing=R('loyal')<prob(.50+.11*B.care+.1*tie);
 const vocal=guest.bold||B.direct>0;
 const headline=visible?'有人认出了'+x+'。':'';
 let lines=[],title,need,point,trigger,fix,loss,quiet,official=helper,action;
 let risk=.43+.08*A.firm+.07*B.firm-.10*tie-.07*B.care;
 const echo='';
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
  lines=[loc+x+'想跟恋人'+g+'去'+t+'吃饭，借队友'+y+'的名字订了座。'];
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
   lines.push(y+'拍的交车'+tag+'里，车牌打了码，送车单却拍得一清二楚。',voice(a,'连我住几楼都能看清。'));
   need='尽快撤掉住址信息';point='泄露的地址';trigger='有球迷把截图发给球迷会，问能不能在楼下等签名。';fix='原片和转载都已下架，球迷会也劝大家别去住所。';loss='转发没能全部撤回，'+x+'请经纪人重新安排接送地点。';quiet='经纪人及时发现了送车单，'+y+'撤回原片。这次他只拍了方向盘。';official=fan;
  }else{
   lines.push('倒车时，'+x+'蹭到了'+y+'停在旁边的车。',voice(b,'你说请我当第一个乘客。我的车怎么也得参加？'));
   need='按维修单处理剐蹭';point='修车费用';trigger=x+'希望按私下报价处理，'+y+'坚持去修理厂，争执闹到队务那里。';fix='保险公司收到了双方签字的事故记录，两辆车都定了损。';loss='两人没能就维修方案达成一致，改由各自的保险公司联系。';quiet='两人当场报了保险。'+y+'临走留了句：“下次我坐地铁来陪你提车。”';
  }break;
 case 'stream':
  title=photo?'直播还开着':'最后一局的最后一局';
  lines=[loc+x+'和'+y+'约上老友'+g+'，一起玩'+t+'。'];
  if(photo){
   lines.push('三个人以为语音只有自己听得见。'+g+'的直播却还开着，'+x+'刚念了'+y+'的私人游戏账号。',voice(b,'我这一会儿就收了两百多条好友申请。有一个用的还是教练的照片。'));
   need='关掉回放并说明账号不接待球迷';point='私人账号';trigger='有人冒充队友在群里兜售好友位。';fix=g+'下架了回放，平台封掉了冒充球员收费的账号。';loss='冒充者换了个名字，'+y+'只好把陌生人申请全关了。';quiet=g+'及时关了回放。'+y+'把游戏名改成了“不是本人真的不是”。';official=fan;
  }else{
   // A co-op game has a shared loss. Only an opponent can beat the speaker.
   const coop=/做饭|闯关|推理|钓鱼/.test(t);
   if(coop)lines.push(voice(b,'你不是说最后一局吗？'),voice(a,'我说的是今晚最后一局。过了十二点就算明天了。'));
   else lines.push(voice(b,'刚才谁说输一局就睡？'),voice(a,'我是说我输。你输不算。'));
   lines.push(g+'把战绩发进了群。最后一局打完，已经是凌晨两点。');
   need='核实熬夜情况并恢复作息';point='夜间作息';trigger='助教问起熬夜的事，两人都说自己早就下线了。';fix='两人拿出了对局记录，分别认下自己的在线时间，按约关机。';loss='两人都不肯交出登录记录，谁熬了夜也没问清。';quiet=coop?y+'把游戏卸了。'+x+'问他什么时候装回来。'+y+'说：“明天。”':'两人认了错。队友替他们定了条新规矩，谁先打哈欠谁输。';risk+=.07-.07*A.duty;
  }break;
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
  lines=[loc+x+'在手机上给恋人'+g+'看'+t+'。',outsider('恋人','你在地图上标了训练基地、机场和主场。我的工作地点呢？'),x+'找'+y+'打听住处。',voice(b,'我能帮你看房，可劝不动人搬家。')];
  need='让俱乐部协助两人重新看房';point='安家安排';trigger=x+'请队务把这件事转到你这里。';fix=g+'给了两个合适的街区。'+x+'把通勤路线重新画了，这次先标了两处工作地点。';loss=g+'暂时不打算搬过来。'+x+'决定等合同到期前再考虑去哪座城市。';quiet=y+'把地图转了半圈：“你俩先选中间那个点。”两个人把搜索范围改了。';official=chair;risk+=.12;break;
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
 const contacts={privacy:'请球迷会先联系发布者',damage:'请助教按实际损失调解',credit:'让助教联系店家核对账单',late:'请助教分别核实时间',loan:'请助教见证一次还款约定',seat:'请董事会按赠票登记处理',address:'请董事会协调安家服务',post:'请球迷会协助撤下转载',ad:'请董事会核对赞助条款',pickup:'请助教帮忙还原交接过程',bill:'请董事会要求店家撤单'};
 const handles=photo?fan:official;
 const alternatives={
  privacy:'让当事人自己联系发布者，避免继续扩散',damage:'让双方先商量一个都接受的价格',credit:'让订座人和用餐人一起去核账',
  late:'给当事人一次自己向全队说明的机会',loan:'请两人私下定好还款日',seat:'让两人自己决定谁去',
  address:'给球员时间自己和家里商量',post:'让发布者亲自向队友道歉并联系转发者',ad:'让球员和经纪人先退回礼盒',pickup:'请当事人自己向服务台查询',bill:'让组织聚会的人联系餐厅解决'
 };
 const choices=problem?[{code:'personal',text:alternatives[channel]},{code:'club',text:contacts[channel]}]:[];
 return {title,lines,choices,recall:echo,participants:problem?[handles]:[],reason:point,
  issue:{channel,problem,willing,handles,fix,loss,guest:g,role:support[kind],guestWantsPrivacy:guest.private,
    item:t,visible,off,ride:kind==='tickets'&&!problem}};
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
 if(!W.routed&&(d>38||R('local')<.52)){
  const local=encounter(s,F,W,R);
  if(local)return local;
 }
 const v=candidates(s,F,W,R,profiles);
 if((W.asides===0&&(q.road||R('everyday')<.28||!v))||
    (W.asides===1&&W.these.length<3&&!v&&d>60&&R('spare')<.23)){
  const moment=glimpse(s,F,W,R);if(moment)return moment;
 }
 if(!v)return;
 const {a,b,kind,channel,item}=v;
 const original='first/'+kind+channel;
 const data=scene(F,W,v,R);
 W.seen[original]=F.y;W.fresh++;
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
  if(o.delta)change(L,s,e,o.flags.who||a,b,o.delta);
  L.people[a].lastAction=e.year*130+e.day;
  if(!o.flags.remote)L.people[b].lastAction=L.people[a].lastAction;
  if(o.third)L.people[o.third].lastAction=L.people[a].lastAction;
  e.result=e.lines.at(-1);return;
 }
 if(!o.variant&&kind==='car')W.people[a].car=true;
 if(o.third)L.people[o.third].lastAction=e.year*130+e.day;
 if(!choice){
  if(o.variant){
   if(o.delta)change(L,s,e,a,o.third||b,o.delta);
  }else if(['pet','car','landing'].includes(kind)&&o.willing&&link(s,a,b)<1){
    change(L,s,e,a,b,1);
  }
  e.result=e.lines.at(-1);
 }else{
   W.decisions++;
   const handler=L.people[o.handles].name;
   if(o.match==='gesture'){
     W.promise=id;
     e.result=choice.code==='club'?handler+'确认只拍球员。':x+'给孩子私下回了视频。';
     e.result+='下场赛后再看有没有机会兑现。';
   }else{
   const next=e.day+2+Math.floor(roll('delay',s.world.seed,e.year,id)*4);
   W.pending.push({id,next,policy:choice.code});
   e.result=choice.code==='club'?handler+'会按你的决定处理。':x+'会按你的决定处理。';
   e.result+=(next-e.day)+'天后给你答复。';
   }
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
function kindPrivate(e){return e.audit?.kind==='dinner'&&e.issue?.channel==='privacy'}
export function checkHome(s,d,change){
 const L=s.life,W=L.homeLife;
 if(!W?.pending.length)return;
 W.pending=W.pending.filter(job=>{
  if(job.next>d)return true;
  const e=L.history[job.id-1],o=e.issue,{a,b,coach,year}=e;
  if(e.follow||e.year!==s.season)throw Error('Invalid private follow-up');
  const A=L.people[a],B=L.people[b],boss=o.handles,staff=L.people[boss];
  const club=job.policy==='club',privacy=['post','privacy','address','loan'].includes(o.channel);
  if(o.basis){
   const report=evidenceReport(e,L,club,(tag,base)=>roll('proof',s.world.seed,year,e.id,e.key,tag)<prob(base+.045*link(s,a,coach)+.05*(club?staff.duty:A.direct)));
   e.followDay=d;e.follow=report.text;e.outcome=report.ok?'settled':'unresolved';e.story.resolution={verified:report.needs?report.obtained:null,by:report.actor};
   if(report.ok&&report.beneficiary!==report.actor){
    if(report.beneficiary===e.a)e.follow+=A.name+'特意向'+staff.name+'道了谢。';
    change(L,s,e,report.beneficiary,report.actor,1);
   }
   (W.reports??=[]).push(e.id);return false;
  }
  const p=prob(.49+.065*link(s,a,b)+.045*link(s,a,coach)+.05*A.duty-.045*B.firm+(o.willing?.09:-.06)
    +(club?.06*staff.care+.05*staff.duty+(privacy&&o.guestWantsPrivacy?-.26:.21):.06*B.care+.06*A.direct));
  const ok=roll('resolve',s.world.seed,year,e.id,e.key)<p;
  const who=club?staff.name:A.name;
  const action=(o.actions||actions[o.channel])?.[club?1:0]||'回复了';
  let outcome=ok?o.fix:o.loss;
  if(ok&&o.channel==='post')outcome=club?'原帖和转载都已撤下。'+A.name+'当面向'+B.name+'道歉。':'原帖和转载都撤下了。'+B.name+'同意不再追究。';
  if(!club&&ok&&o.channel==='ad')outcome='礼盒已经寄回，赞助商撤销了宣传要求。';
  if(!club&&ok&&['trade','media'].includes(o.channel))outcome='对方确认取消，没有牵连其他人。';
  if(!club&&ok&&o.channel==='boast')outcome='发布者撤下了宣传页，给报过名的人逐一发了更正。';
  e.followDay=d;e.outcome=ok?'settled':'unresolved';
  e.follow=who+action+'。'+outcome;
  // Assign consequences to the actual parties. An observer is not a
  // party to a contract, a delay or a public denial.
  const mutual=['damage','credit','loan','seat','post','pickup'].includes(o.channel)||o.channel==='late'&&e.audit.kind==='party';
  if(mutual){
    const result=ok?B.name+'说愿意把这件事翻篇。':B.name+'决定最近先和'+A.name+'保持距离。';
    if(!ok||link(s,a,b)<0){e.follow+=result;change(L,s,e,a,b,ok?1:-1)}
  }
  if(club&&ok&&['address','ad','bill','life/clock','privacy','post'].includes(o.channel)){
   e.follow+=A.name+'向'+staff.name+'道了谢。';change(L,s,e,a,boss,1);
  }
  if(!club&&ok&&o.channel==='life/clock'){
   e.follow+=A.name+'主动来找你，问下次能不能也让他上去讲。';change(L,s,e,a,coach,1);
  }
  if(o.channel==='address')W.people[a].apart=ok?null:year;
  if(o.channel==='loan')W.people[a].unpaid=ok?null:e.id;
  if(!ok&&kindPrivate(e)&&!mutual)change(L,s,e,a,b,-1);
  if(!ok&&mutual&&['late','loan','damage','post','pickup','credit','seat'].includes(o.channel)&&link(s,a,b)<0){
    L.calls.push({due:d+2,k:'破冰',parent:e.id});
  }
  if(!ok&&o.channel==='late'&&e.audit.kind==='stream')A.rest=B.rest=1;
  W.reports??=[];W.reports.push(e.id);
  return false;
 });
}

// An invitation to celebrate does not guarantee a goal, appearance or selection.
export function finishGesture(s,f,d,change){
 const L=s.life,W=L.homeLife;
 if(!W?.promise)return;
 const e=L.history[W.promise-1];delete W.promise;
 if(!e||e.follow)return;
 const row=f.lineups[s.club].find(v=>v[0]===e.a);
 const club=e.j===1;
 const ok=!!row?.[1]&&roll('remember',s.world.seed,e.year,e.id)<prob(.77+.07*L.people[e.a].duty+.06*link(s,e.a,e.b));
 const x=L.people[e.a].name,op=s.world.clubs[f.home===s.club?f.away:f.home].name;
 const line=!row?x+'没有出场。':!row[1]?x+'出场了，没进球。':ok?x+'进球后照着视频'+e.issue.detail+'。':x+'进球后被队友团团围住，回到中圈才想起那个动作。';
 e.follow='对'+op+'，'+line+(club?(ok?'球迷会发了庆祝画面，没公开孩子的信息。':'球迷会转发了他赛后在通道里补录的动作。'):(ok?'他把进球片段单独发给了孩子的家人。':'他在更衣室外补录了一遍，只发给了孩子的家人。'));
 e.outcome=ok?'onPitch':'video';e.followDay=d;e.followFixture=f.id;
 if(ok)change(L,s,e,e.a,e.issue.handles,1);
 (W.reports??=[]).push(e.id);
}
