// What actually escaped the room? Keep the full exchange, the fragment
// outsiders saw, who can verify it, and consent separate throughout the save.
const say=(id,text)=>({id,text});
export function exposure(F,W,a,b,type,R){
 const x=F.people[a].name,y=F.people[b].name,h=W.people[a];
 const from=h.friend.name,relative=h.sibling.name;
 const A=t=>say(a,t),B=t=>say(b,t);
 const staff=F.fan;
 const guest=type==='phone'?h.sibling:h.friend;
 // An uncut file can be in the player's hands, or held by the person who posted it.
 const owns=type==='screen'||R('copy/'+a+type)<.49;
 const proof=owns?x:guest.name;
 const consent=guest.private;
 const room=F.schedule.road;
 const game=F.clubs[F.schedule.after?.op];
 const knows=F.rel(a,b)>0;
 let title,lines,record,wrong,correction,fallback,stakes;
 if(type==='phone'){
  title='喊全名得加钱';
  record='原来的聊天记录';
  wrong='有人冒充'+x+'收费录闹铃';
  lines=[x+'给家里的孩子录了句起床铃：“快起床，上学要迟到了！”表亲'+relative+'把孩子赖床的视频发到了网上，背景里正好能听见这句。',
   '有人截下这段声音当样品，自称认识'+x+'，收钱替球迷定制闹铃。队友'+y+'装成买家去问价。',
   B('我问能不能喊我的全名。卖家说可以，一个字加十块。'),
   A('你怎么回的？'),B('我问他，姓能不能免了。')];
  correction='卖家盗用了私人录音，'+x+'从没收钱替人录过闹铃';
  fallback='有人已经付了钱，只收到那句通用的起床铃';
  stakes='球迷会收到了付款截图。';
 }else if(type==='screen'){
  title='明天谁坐替补席';
  record='没裁过的照片';
  wrong='有人把大巴座位表当成了首发名单';
  lines=['明天客场对'+game+'。'+x+'在酒店和老朋友'+from+'视频聊天。'+from+'发了一张通话截图，背景里有一张写满人名的纸。',
   '有人把前十一行圈起来，配上标题《明天首发》。室友'+y+'找到了自己的名字，刚好在圈外。',
   B('我还以为这次能上呢。'),A('往右看，你旁边写的什么？'),B('靠窗。'),
   '两人再看网上那张图，才发现有人裁掉了最上面的“大巴座位表”。'];
  correction='那张表写的是大巴座位，和首发无关';
  fallback='有家媒体没肯更正，还在复盘那张图猜对了几个人';
  stakes='记者拿着图片来向俱乐部求证。';
 }else if(type==='game'){
  title='自己带队也没上';
  record='完整的游戏录像';
  wrong='一段游戏直播被当成了本人对教练的抱怨';
  lines=[(room?'在客场酒店里，':'休息日，')+x+'和队友'+y+'连线参加老友'+from+'的足球游戏直播。轮到'+x+'带自己的球队，他点了一下自动排阵。',
   B('你看看替补席，最右边。'),A('我连在自己队里都踢不上？'),
   '有人把这句话单独剪了出来，配上球场照片。转发最多的标题是《'+x+'公开质疑教练用人》。'];
  correction=x+'当时说的是游戏自动排的阵容';
  fallback='那段只有一句话的剪辑还在传';
  stakes='球迷会来问，你和球员之间是不是闹矛盾了。';
 }else if(type==='boots'){
  title='慢放十遍的偷鞋案';
  record='完整的收纳演示视频';
  wrong='一段玩笑被当成了队友偷鞋的证据';
  lines=['训练结束，'+x+'和队友'+y+'给来探班的老友'+from+'演示怎么把两双球鞋塞进一个小包。'+y+'把其中一只藏进了自己的外套。',A('怪不得我老丢鞋。'),
   from+'发了段花絮，刚好从藏鞋开始，到这句话为止。有人把画面放慢，逐帧分析'+y+'是怎么下手的。',B('他们连我什么时候拉开拉链都标出来了。')];
  correction='两个人在示范怎么收拾行李，藏鞋是拍摄时开的玩笑';
  fallback='还有人追着'+y+'问他把鞋还了没有';
  stakes=y+'请球迷会帮忙说清楚。';
 }else{
  title='他说的是换车';
  record='整段采访的录音';
  wrong='有人以为'+x+'想让队友离队';
  lines=['赛后接受采访时，有人问'+x+'，要是下个客场还让队友'+y+'在大巴上唱歌怎么办。老友'+from+'在现场录下了这段采访。',
   A('我巴不得他赶紧走。坐前面那辆车走，离我远点。'),
   '一段剪辑只留下了第一句。'+y+'把视频发给'+x+'，问他到底怎么回事。',B(knows?'我知道你嫌我唱歌跑调。可我爸刚打来电话，问我转去哪儿了。':'我还没听说球队要卖我。你从哪儿听说的？')];
  correction=x+'说的是换车，跟转会无关';
  fallback='还有球迷来问'+y+'的新东家是哪一家';
  stakes='球迷会收到了不少关于转会的私信。';
 }
 // A misleading edit is not inevitable. In a small audience, an eyewitness
 // can catch the misunderstanding before there is anything for the coach to do.
 const intercepted=type!=='phone'&&type!=='screen'&&knows&&F.people[b].care>=0&&R('reach/'+a+type)<.57;
 if(intercepted){
  if(type==='game'){
    lines.pop();
    lines.push('直播间里有人问，现实里坐替补是不是也这么憋屈。'+y+'接过手柄。',B('我来，我让你首发。'),
     '他把'+x+'拖进首发阵容，又点了一次自动排阵。'+x+'回到了替补席。',
     F.people[a].firm>0?A('把手柄还我。我去看看董事会在哪儿。'):A('行，我给那个替补席买个靠垫。'));
  }else if(type==='boots'){
    lines.splice(2);
    lines.push(from+'准备把藏鞋那一段发出去。'+y+'拦住了他。',B('你得把开头也放上，不然我这辈子都解释不清了。'),
     '视频从头一放，第一个把鞋藏进衣服里的是'+x+'。');
  }else{
    lines.splice(2);
    lines.push('记者准备发稿，先把标题发给了'+y+'。《'+x+'希望队友尽快离开》。',
     B('要不你把车牌号也写上？省得我爸问我转去哪儿了。'),
     '记者把标题换成了《客场大巴该不该装卡拉OK》。');
  }
  return {title:({game:'自动排阵',boots:'先把开头放完',mic:'差点上了头条'})[type],lines,contained:true};
 }
 const data={type,proof,record,owns,consent,wrong,correction,fallback,guest:guest.name};
 const privateMaterial=type==='phone'||type==='screen'||consent;
 const safe=type==='phone'?'孩子的声音和照片都不能公开。':type==='screen'?'其他人的座位和行程不能公开。':consent?guest.name+'不希望自己的声音被公开。':'当事人都同意公开完整对话。';
 // For a public dispute surface the misunderstanding, the evidence
 // holder and the privacy restriction. Keep all proof for resolution.
 lines={
   phone:[x+'给亲戚家的孩子录了起床铃。有人拿录音冒充他，收钱给球迷定制闹铃。',B('我去问了价。喊全名，一个字加十块。')],
   screen:['客场酒店里，'+x+'和朋友视频时拍到了大巴座位表。有人裁掉表头，把前十一行当成了首发名单。',B('我在哪儿？'),A('第三排，靠窗。')],
   game:[x+'直播玩足球游戏，自动排阵把自己排到了替补席。',A('我连在自己队里都踢不上？'),'这句话被单独剪出来，标题是《'+x+'公开质疑教练》。'],
   boots:[x+'和'+y+'拍收拾行李的搞笑视频。有人只发了'+y+'往衣服里藏鞋那段，球迷以为他偷了鞋。',B('他们连我拉拉链的时间都标出来了。')],
   mic:[x+'嫌队友'+y+'在大巴上唱歌跑调。',A('我巴不得他赶紧走。坐前面那辆车走。'),'网上只传了第一句，球迷都在问'+y+'要转去哪儿。']
 }[type];
 const owner=owns?x:(type==='phone'?'表亲':'朋友')+proof;
 lines.push(record+'在'+owner+'手里。'+(privateMaterial?safe:''));
 const personal=type==='phone'?'让'+x+'发文字声明，提醒球迷别付钱':type==='screen'?'让'+x+'只发座位表的表头，自己澄清':privateMaterial?'让'+x+'联系发布者更正，不公开原片':'让'+x+'发出完整对话，公开回应';
 const official=type==='phone'?'由球迷会收集付款凭证，向平台举报':type==='screen'?'让球迷会私下联系转发者撤图':'请球迷会核对原始材料，发文字说明';
 if(F.people[a].direct>0)lines.push(A('教练，我想自己说清楚。'));
 return {title,lines,handles:staff,choice:[personal,official],basis:data};
}

// One actual owner, one verified medium and one intervention. Never let a
// successful correction imply that copies vanished or that a match changed.
export function evidenceReport(e,L,club,pick){
 const f=e.issue.basis, x=L.people[e.a].name,y=L.people[e.b].name,u=L.people[e.issue.handles].name;
 const phone=f.type==='phone',photo=f.type==='screen',actor=club?u:x;
 const needs=club||photo||!f.consent&&!phone;
 const obtained=!needs||f.owns||pick('obtain',f.consent?.66:.88);
 const respond=club?(phone?'把付款凭证和聊天记录交给了平台':'核对了'+f.record+(photo?'，逐一联系发图的人撤图':'，由球迷会发了说明')):phone?'发了文字声明，提醒大家别付钱':photo?'只发了一张写着“大巴座位表”的表头照片，没拍进任何人的名字':f.consent?'私下请发布者补上前因后果':'发出了未经剪辑的完整对话';
 const ok=obtained&&pick('reply',.55+(club?(phone?.17:.05):f.owns?.12:-.02));
 const source=needs&&!f.owns?'从'+f.guest+'那里拿到了'+f.record+'，':'';
 const step=source&&club&&!phone?'核实经过后由球迷会发了文字说明':respond;
 const first=!obtained?actor+'联系了'+f.guest+'。对方没有提供'+f.record+'。':actor+source+step+'。';
 let final=ok?(phone?(club?'平台关停了收费账号，球迷会把退款流程发给了付款的球迷。':'几名差点付款的球迷转发了声明，提醒其他人别上当。'):photo&&club?'最早转发的几个账号已经撤图。':'转发最多的账号补了一条更正，说明'+f.correction+'。'):f.fallback+'。';
 const affected=['boots','mic'].includes(f.type);
 if(affected&&ok)final+=y+'在队群里向'+actor+'道了谢。';
 if(affected&&!ok)final+=y+'暂时关了私信。';
 return {ok,text:first+final,actor:club?e.issue.handles:e.a,beneficiary:affected?e.b:e.a,obtained,needs};
}
