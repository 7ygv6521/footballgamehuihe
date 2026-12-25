import {startAim,checkAims,finishAims} from './story-aims.js';
import {volunteers,supportScene,interest,raise,boundary,boundPair} from './story-agency.js';
import {intervene,optionsFor} from './story-decisions.js';
import {subject,recentTopics,cost} from './story-memory.js';
import {officeScene,quote} from './story-context.js';
import {timetable,locations,available,reserve} from './routine.js';
import {assets} from './life-assets.js';
import {seeded} from './world.js';
import {hash,bond,group,years,rating,clamp,link,retiring,roster} from './talent.js';
import {matchDay,ban} from './calendar.js';
const {zones,vocab,rows}=assets;
const rng=(...a)=>seeded(hash(a.join('|')));
const take=(a,R)=>a[Math.floor(R()*a.length)];
const p5=x=>clamp(Math.round((x-50)/20),-2,2)||0;
const rel=(s,a,b)=>p5(bond(s,a,b));
export function createLife(){return {people:{},history:[],open:[],seen:{},last:{},pair:{},calls:[],used:{},stats:{},serial:0}}
function profile(L,s,id){
 if(L.people[id])return L.people[id];
 const p=s.world.people[id],R=rng('persona',id,s.world.seed);
 const f=()=>Math.floor(R()*5)-2;
 const attitude=p.preferences?.xObey;
 return L.people[id]={name:p.name,firm:f(),direct:f(),care:f(),aim:p.aim!=null?p.aim-2:f(),duty:Number.isFinite(attitude)?clamp(Math.round(attitude),-2,2):f(),hobby:take(vocab.hobby,R),scars:{},gear:[],weddings:0,rest:0,meet:[],lastAction:-99};
}
export function prepareLife(L,s){
 for(const t of s.world.clubs){
  if(L.focus!=null&&L.focus!==t.id)continue;
  for(const [id,role,name] of [['board','董事长',['高文祥','吴云杉','金敬之','童卓寒','薛靳','艾南','安正岩','林凡江','丁可一','温少云'][t.id]],['fans','球迷会代表',['宋蓉','王小满','张向阳','江悦','丁双','孟良','陈歌','陆齐','方缇','高成'][t.id]]]){
   const key=id+t.id;
   s.world.people[key]??={id:key,job:role,name};
  }
  for(const id of [...t.shirts,t.boss,...t.staff.map(x=>x.id),'board'+t.id,'fans'+t.id])profile(L,s,id);
 }
}
export function change(L,s,e,a,b,by){
 const was=rel(s,a,b),now=clamp(was+by,-2,2);
 if(now===was)return;
 link(s,a,b,now*20+50-bond(s,a,b),e.title);
 e.effects.push({a,b,was,now});
}
const responses={
 物品:['当面把事情说清楚，请当事人补救','先听双方单独解释，交给助教协调','让两个人自己处理'],
 聚餐:['两人都去，约好回程时间','请球迷会把活动改成午餐','我去见球迷，两名球员留队'],
 公益:['让两人自己安排分工','把主讲机会交给后者','改请助教带队参加'],
 兴趣:['让两人一起主持','由发起人来主持','请两个人轮流带一场'],
 采访:['一起出面解释','让当事人自己澄清','请助教出面保护队员'],
 家事:['批准请假，安排队友顶班','先请队友协调时间','不同意缺席，请本人决定'],
 婚礼:['准假，不用赶回来','安排车接送，争取两头兼顾','希望他调整婚期，不强迫'],
 身体:['今天减量训练','先复查再决定','按照平时的安排训练'],
 机会:['承诺下一次有资格参赛时让他出场','承诺接下来两次有资格参赛时至少出场一次','坦白说目前无法保证上场'],
 续约:['今天就向董事长举荐','请董事长和本人面谈','不予举荐，保留正常续约程序'],
 告别:['让两个队友一起打个电话','邀请他聊聊接下来的分工','让他自己消化'],
 闪光:['让球员自己选一件东西留作纪念','请搭档一起接受采访','给幕后队友一次公开致谢'],
 低谷:['给他单独看录像','请队友陪他加练','给他一天时间独处'],
 破冰:['同意队长组织和解','我单独向两人解释','暂时分开安排'],
 转会:['把请求递交董事长','请他给球队一次挽留机会','明确希望他留下'],
 回礼:['让两人一同赴约','让受邀者自己决定','邀请对方来基地见面'],
 兑现:['说明上次没办成的原因','请队长陪同谈话','承认自己失约并道歉'],
 交棒:['安排两个人合作','请本人自己选择搭档','先让助教考察']
};
const quotes={
 机会:['我没要您保我首发，替补上去也行。','至少告诉我什么时候能再踢一场。','我要做点什么，才能从看台回到场上？','您能留一场给我吗？'],
 告别:['连车上坐哪儿我都得重新想了。','我还留着他在队里用的杯子。','我以为走的会是我。','想听他亲口跟我道声别。'],
 闪光:['我想让家里人也高兴一次。','那晚陪我加练的人，得把他也叫来。','采访能不能带上队友？','我不想一个人站在镜头前。'],
 低谷:['我有点怕再拿到那种机会。','是不是该换个办法练了？','我知道大家都盯着我。','再不进球我都快忘了怎么庆祝了。'],
 续约:['我该把房子多租一年吗？','家里问我明年搬不搬，我答不上来。','我想先听听您对我的安排。','我不想从别人嘴里知道自己要走。'],
 身体:['我不想把位置让出去。','让我自己试一试吧。','我不想因为累被换掉。','今天我到底该跟哪组练？'],
 转会:['我想换个地方踢球。','帮我把转会申请递上去吧。','离开对大家都好。','能不能让我去别处试试？']
};
const pool=(L,c,kind,options,R)=>{
 const key=c+'/'+kind;
 let a=L.used[key]??=[];
 if(a.length>=options.length)a=L.used[key]=[];
 const idx=take(options.map((_,i)=>i).filter(i=>!a.includes(i)),R);a.push(idx);return options[idx];
};
function scene(L,s,c,k,a,b,d,h,R,prev){
 const t=s.world.clubs[c],P=id=>profile(L,s,id),A=P(a),B=P(b),p=s.world.people[a],x=A.name,y=B.name;
 const schedule=timetable(s,c,d);
 const bag=(key,list)=>pool(L,c,key,list,R),one=key=>bag(key,vocab[key]),at=z=>bag(z+schedule.kind,locations(schedule,z,zones[z]));
 const say=quote;
 const cast={助教:t.staff[0].id,队医:t.staff[3].id,董事长:'board'+c,球迷会代表:'fans'+c,培养师:t.staff[2].id};
 const role=({聚餐:'球迷会代表',公益:'球迷会代表',回礼:'球迷会代表',续约:'董事长',转会:'董事长',身体:'队医',低谷:'培养师',交棒:'培养师'})[k]||'助教';
 const u=cast[role],z=role+P(u).name;
 const e={id:++L.serial,year:s.season,day:d,c,k,a,b,u,coach:t.boss,role,title:k,period:schedule.kind,effects:[],choices:[...responses[k]],prev:prev?.id,lines:[],actors:[a,b,u,t.boss]};
 const line=(...l)=>e.lines.push(...l);
 const comment=()=>bag('q'+k,quotes[k]);
 const aged=years(s,p)>=30;
 const last=h.last.slice(-5),games=last.filter(g=>g.g).length;
 switch(k){
 case '物品':{
  const old=A.gear.find(g=>!g.used);
  const row=old&&R()<.65?rows[3]:bag('incident/'+schedule.road,rows.filter(v=>locations(schedule,v.z,zones[v.z]).length));
  const prior=row===rows[3]?old:null;
  if(prior){prior.used=true;e.prev=prior.id}
  e.item=prior?.item||bag(row.key,row.items);e.row=row.key;
  const former=prior&&L.history[prior.id-1];
  const value=prior?x+'在第'+prior.year+'季'+(former?.opponent?'对阵'+former.opponent+'后':'')+'留下的':x+'的';
  e.place=at(row.z);e.title=e.item+'风波';
  line(e.place+'，'+value+e.item+row.incident+'。',say(x,row.why+'。'),say(y,row.excuse+'。'));
  if(prior)e.keepsake=prior.id;
  if(rel(s,a,b)<0&&A.firm>0){line(z+'赶到时，两人已经动了手。');e.fight=true}
  break}
 case '聚餐':{
  e.item=one('gather');e.place=at('宴');e.title=P(u).name+'的'+e.item;
  
  line(say(z,'我在'+e.place+'办'+e.item+'，想请'+x+'和'+y+'坐一桌。'),say(y,'听说有'+one('food')+'，能给我留个位置吗？'),say(x,A.duty>0?'我得先把回来的时间定好。':'要是聊得投机，晚点回来行吗？'));break}
 case '公益':
  e.item=one('fans');e.place=at('善');e.title=e.item;
  line(say(z,e.place+'的'+e.item+'想请两名球员出席。'),say(x,'我能把'+y+'也带上吗？'),say(y,B.direct>0?'让我也上台讲两句。':'我愿意帮忙，能别让我拿话筒吗？'));break;
 case '兴趣':
  e.item=A.hobby;e.place=at('兴');e.title='场外的'+e.item+'课';
  line(say(x,'我想在'+e.place+'办一次'+e.item+'体验课。'),say(y,B.firm>0?'能不能让我也当回主持人？':'我替你招人，不过你得教会我。'),say(z,'两人连谁先开场都没商量好。'));break;
 case '采访':
  e.item=one('media');e.place=at('媒');e.title='被截去的半句话';
  // Store the actual cut and its missing context together. Later scenes
  // can refer to the same quote even if the clip was never recovered.
  {
   const remarks={
    '更衣室里谁说了算':['我最怕他开口','每次他说要加练，我们谁也不好意思先走'],
    '谁的薪水最值得涨':['我不想跟他谈工资','真按他的贡献算，俱乐部怕是付不起'],
    '俱乐部该把钱花在哪儿':['给他买双鞋吧','他把自己的新鞋都送给小球员了'],
    '谁该多踢几场':['我看他真是闲不住','有时候我都想把我的体能教练换成他'],
    '主教练最信任谁':['他总在替别人收拾残局','球到他脚下，我们心里就踏实了'],
    '赛前谁最紧张':['我一看他就紧张','他热身比我比赛还认真'],
    '谁该代表球队发言':['我可不敢让他开口','他一讲完，哪还有人愿意听我说'],
    '今年谁最让人意外':['我真没想到他能踢成这样','这赛季他进步最大'],
    '谁的训练最认真':['他又害我晚回家','看他还在练，我也想多练一会儿'],
    '谁是更衣室里最有趣的人':['他一开口我就想走','不走我得笑到明天']
   };
   const [cut,rest]=remarks[e.item]||['这人让我头疼','训练里我从来赢不了他'];
   e.clip={cut,rest};
   line('记者问“'+e.item+'”，'+x+'提到了'+y+'。网上只放了前半句。',say(x,cut+'……'),say(y,'你对我有意见？'),say(x,'后半句呢？'));
   break}
 case '家事':
  e.item=one('family');e.title='明天请半天假';
  line(say(x,'明天我得'+e.item+'，能不能请半天假？'),say(y,'他值的那班社区服务，我可以替他。'));break;
 case '婚礼':
  A.weddings++;e.title='婚宴和比赛撞期';e.fixture=h.next;
  line(say(x,'明天是我的婚礼，还有对'+h.next.other+'的'+h.next.name+'。婚宴已经订了，我想请假。'),say(y,'我能去接他。可堵在路上就难说了。'));break;
 case '身体':
  e.title='额外的休息日';line(say(z,x+'最近连续出场'+h.streak+'次。我想给他减一点量。'),say(x,comment()),say(y,'要分组的话，我替他跑一趟。'));break;
 case '机会':
  e.title=aged?'老将问名单':'下一次机会';e.facts={games};
  line(say(x,'最近五场有资格踢的比赛，我'+(games?'只上了'+games+'场':'一场都没踢')+'。'+comment()),say(z,y+'也在竞争这个位置。'));
  if(A.scars[t.boss])line(say(x,'上回您给了准话，后来我还是没踢上。'));break;
 case '续约':
  e.title='到期前的谈话';line(say(x,'我的合同这季到期。'+comment()),say(z,'先听听教练的意见。'));break;
 case '告别':
  e.title='空出来的位置';e.absent=h.gone;h.gone=null;
  line(say(x,P(e.absent).name+'离队了。'+comment()),say(y,'要不我陪你联系他？'));break;
 case '闪光':
  e.opponent=h.oppo;e.title=h.prevGoals>=3?'帽子戏法之后':h.now.goals===1?'赛季首球':'赛后留念';
  line('对'+h.oppo+'一战，'+x+'打进'+h.prevGoals+'球。',say(x,comment()),say(y,'别光顾着拍照，给我留个签名。'));break;
 case '低谷':
  e.title='找不到射门的感觉';line(say(x,'我出场的最近'+h.dry+'场一个都没进。'+comment()),say(y,'训练完我陪你再练一会儿。'));break;
 case '交棒':
  e.title='两代人一起备战';line(say(x,'我'+years(s,p)+'岁了，想趁还在队里，把我的经验留给'+y+'。'),say(y,'我们能不能一起复盘？'));break;
 case '回礼':
  e.title='一份迟来的回礼';line(say(z,'上次'+prev.item+'那件事，大家还记得'+x+'。这次想请他来领纪念册。'),say(x,'也给'+y+'留一本吧。'));break;
 case '破冰':
  e.title='两人还在冷战';line(say(z,'上次闹得不愉快，'+x+'和'+y+'到现在都不愿意同组。'),say(y,'我想再找他谈一次。'));e.choices[0]='同意助教组织和解';break;
 case '转会':
  e.title='要求转会';
  e.reason=prev.fight?'上次为了'+prev.item+'，'+x+'和'+y+'动了手。':x+'和'+y+'闹翻后，调解也没成功。'+(prev.escalation?.reason||'');
  line(e.reason,say(x,comment()));break;
 case '兑现':
  e.title='落空的承诺';line(say(x,'说好的出场机会，到最后也没等到。'),say(y,'您当时怎么安排的？'));e.choices[1]='请助教陪同谈话';break;
 }
 contextualise(L,s,e,h,prev);
 if(k==='婚礼'&&schedule.road){
   e.awayWedding=true;
   e.lines[e.lines.length-1]=say(z,'客场大巴马上出发。真要留下办婚礼，就赶不上这场了。');
   e.choices=['准假，让他留下办婚礼','请他先问家人能不能改期','把决定交给他，球队接受他的选择'];
 }
 if(k==='低谷'&&schedule.recovery){
  e.lines=[say(x,'这'+h.dry+'场都没进球。今天做恢复，我能借用一下录像吗？'),say(y,'这样吧，你看自己的跑位，我帮你找找哪里有空当。')];
  e.choices[1]='让队友陪他一起看录像';
 }
 if(k==='闪光'){
  e.lines[0]='昨天对'+h.oppo+'，'+x+'打进'+h.prevGoals+'球。';
  e.lines[e.lines.length-1]=say(y,'昨天的比赛集锦出来了，要不要把咱俩那段也存一份？');
 }
 if(k==='破冰'&&!schedule.training){
  e.lines[0]=say(z,prev.clip?x+'说的那句‘'+prev.clip.cut+'’，'+y+'还在生气。':'上次‘'+(prev.item||prev.title)+'’那件事之后，'+x+'和'+y+'至今不肯搭话。');
  e.remote=true;
 }
 if(k==='回礼'&&!schedule.free){
  e.remote=true;e.lines=[say(z,'上次'+prev.item+'的纪念册做好了，寄到基地还是托助教带回去？'),say(x,'还有一本能给'+y+'吗？')];
  e.choices=['寄到基地','让队员选收件方式','请助教代收'];
 }
 if(k==='破冰')boundary(prev,e,L);
 return optionsFor(officeScene(e,L,s,h),L,s,h);
}

// Respond in the other character's own voice. Start with the actual situation.
// A club remembers which lines its players have heard.
function contextualise(L,s,e,h,prev){
 const {a,b,k,c,u,role}=e,A=L.people[a],B=L.people[b],U=L.people[u],x=A.name,y=B.name,z=role+U.name;
 const R=rng('words',a,e.year,e.day,b),pair=rel(s,a,b),p=s.world.people[a],young=years(s,p)<22,back=group(p)<2;
 const choose=(key,list)=>pool(L,c,'dialogue:'+key,list,R);
 const say=quote;
 const calendar=s.weeks.flatMap(w=>w.games.filter(g=>g.away!=null&&[g.home,g.away].includes(c)&&!g.result).map(g=>({other:s.world.clubs[c===g.home?g.away:g.home].name,in:matchDay(w)-e.day})));
 const next=calendar[0]?.other||'下一个对手';
 const tier=(D,soft,plain,strong)=>D<0?soft:D>0?strong:plain;
 const mate=(arr,who=y)=>{e.lines[e.lines.length-1]=say(who,choose(k,arr))};
 switch(k){
 case '机会':
  if(A.scars[e.coach])e.lines.pop();
  mate([x+'想上，我也想上。要不今天咱俩都听个准话？','要是我去踢别的位置，能给他腾个空吗？','对上'+next+'，我俩总得有个人先等着。','轮到他的时候，能提前通知我吗？','您要是换了我，我想知道自己差在哪儿。','能不能先把轮换排出来？我也想准备。','您要调名单我没意见，别到热身才说。','我们踢的位置差不多，我懂他。']);
  if(A.scars[e.coach])e.lines.push(say(x,'上次那句话，我记到名单出来才死心。'));
  break;
 case '续约':
  mate(['我得给阵容里的新人留出预算。','续约这件事，您觉得值得优先办吗？','先说好，我不会为了抢签字把工资开到预算外。','下赛季还用得着他吗？我们得早点知道。','我能坐下来听听他的条件，但今天定不了薪水。','要继续谈，教练组得先给个用人打算。','其他人的合同也在谈，他排在前面还是后面？','我想知道，更衣室里有多少人希望他留下。'],z);
  if(pair>0)e.lines.splice(1,0,say(y,'他想留，我可以陪他去谈。'));break;
 case '闪光':
  mate(['先别回更衣室，外面有个孩子一直喊你的名字。','电话给你，家里人还没看够回放呢。','你准备把今天的球衣送给谁？','你是不是还欠大家一顿宵夜？','给他们讲讲你练这一下练了多久。','我替大家拍张合影，你来站中间。','还有个小记者等着你呢。','这场录像你可得存好了。','回去的大巴上，你来选歌。','刚才我差点把嗓子喊哑了。']);
  if(h.lastScoringGap>=5)e.lines[0]+=' 此前他连续'+h.lastScoringGap+'次出场没进球。';
  break;
 case '身体':
  mate(['我替他跑一组。','把他的加练挪给我吧。','下一场我能帮他分担点。','我不想他硬撑到最后。','这事先问问队医，他自己肯定说还能踢。','他愿意休息的话，我随时能补上。','我看他连水都没顾得上喝。','让他歇一歇，别把训练也当成抢位置。']);
  e.lines[0]=say(z,x+'连着踢了'+h.streak+'场。'+tier(U.firm,'我建议少练一组。','今天的训练量能商量一下吗？','我希望他今天只做恢复。'));break;
 case '低谷':
  mate(['等其他人走了，我陪你练一组。','我来给你喂球，先从最简单的练。','你总想着上回没进的那个球吧？','我以前也有过这种时候。','咱们回去把几场比赛一起看一遍。','别一进更衣室就把手机翻到评分那一页。','下场要不要试试换个跑法？','晚上出去吃点东西？别老一个人待着。']);
  break;
 case '家事':
  mate(['社区活动那班，我可以替他去。','我的安排可以往后挪一挪。','他去忙家里的事，我顶半天。','能把值班表拿过来看看吗？','让我俩换一天值班行不行？','要是能赶上末班车，我就能替他。','我来送他出门，回来还能值班。','家里的事更要紧，别担心我这边。']);break;
 case '交棒':
  mate(['我能把您的笔记借走一晚吗？','先教我怎么准备对'+next+'的比赛吧。','我想跟你坐一趟大巴，路上慢慢聊。','您当年第一场也紧张吗？','下次复盘，我能坐你旁边吗？','可我怕问多了耽误你训练。']);break;
 case '采访':
  e.lines[3]=say(x,'我后面还说了，'+e.clip.rest+'。');break;
 case '告别':{
  const n=L.people[e.absent].name;
  mate(['要不咱俩给'+n+'拨个电话？','我还留着他的号码。','别一个人坐着了，跟我去吃饭吧。','他走之后，旁边那个柜子还空着。','下次客场，你坐我旁边吧。','打给他吧，说不定他也等着呢。','要不要替他收好落下的东西？','我们还能约他一起吃顿饭。','换搭档挺难，我也经历过。','他走了，你有什么事也可以找我。']);
  break}
 case '破冰':{
  const what=prev.item||prev.title||'那段采访';
  e.title=prev.title+'之后';
  e.lines[0]=say(z,prev.clip?x+'那句‘'+prev.clip.cut+'’还没解释清楚。'+y+'不肯跟他同组。':'为了‘'+what+'’的事，'+x+'和'+y+'今天又分开练了。');
  mate(['我想再找他谈一次。','我要是过去，他能听我说完吗？','我写了条消息，删了三回。','这事传得全队都知道了。','我一过去，他就换组了。','我能当着您的面和他说清楚吗？','我不想以后每次都得绕着走。','冷着脸也不是办法。']);break}
 case '回礼':
  e.title=prev.item+'的回礼';
  mate(['给'+y+'也留一本，好吗？','他那份我替他拿吧。','那天'+y+'也在，我不能一个人领。','能不能把我们两个的名字都写上？','我想拉'+y+'一起去。','还有一本吗？我想给'+y+'。','给队友那本能签个名吗？','还有人记得我们俩啊。'],x);break;
 case '公益':
  mate(['让我试试主持？','分给我一件具体的活儿吧。','我能带个相机去吗？','先跟我说说有多少观众。','能让我自己挑个搭档吗？','要提前准备发言稿吗？','我想给现场的人带点小礼物。','别到最后只剩签名拍照就好。']);break;
 case '兴趣':
  e.lines.splice(1,1);mate(['我也想试试，第一节让我来介绍？','你要是肯教，我就帮你招人。','把第一排给我留着。','我连材料都备好了，能一起主持吗？','我可以替你先做一遍示范。','我招了几个人，能让我先挑个题吗？','让我管签到，我怕自己学不会。','大家在问第一堂课几点开始。']);break;
 case '聚餐':
  mate(['怎么回去，您定个时间。','明早还有安排吗？我怕回来太晚。','能不能把聚会稍微提前一点？','我怕去了就走不开了。','能跟球迷坐一桌的机会挺难得。','能先打听一下散席时间吗？','要是得早走，我自己跟主人解释。','我想去，就是不想耽误休息。'],x);break;
 case '婚礼':
  mate(['车我来开，路上得预留一小时。','我去接他，但他家里人同意吗？','我有车，能跑一趟。','我愿意陪他下了婚车就去集合。','我来接他，就怕婚宴拖太久。']);break;
 }
 if(e.k==='物品'&&e.fight)e.choices=['把两人分开，分别调查并要求补救','交由助教立即隔离双方并约谈','暂停两人的合练，分别听取说明'];
}

// Only the decision is fixed. The reaction uses a separate draw, unavailable to the coach.
export function answerLife(L,s,e,j){return decide(L,s,e,()=>j)}
function decide(L,s,e,choose){
 if(!choose){
  L.queue.push(e);L.people[e.a].lastAction=L.people[e.b].lastAction=s.season*130+e.day;
  L.last[e.a+'@'+e.k]=s.season*130+e.day;
  return;
 }
 const P=i=>L.people[i],{a,b,c,u,k,coach:m,day:d}=e,A=P(a),B=P(b),U=P(u),x=A.name,y=B.name,z=U.name,t=s.world.clubs[c];
 const callback=choose({id:e.id,lines:e.lines.slice(),choices:e.choices.slice(),k,c,a,day:d,title:e.title,coach:m});
 if(!Number.isInteger(callback)||!e.choices[callback]) throw Error('A decision is required');
 const j=e.j=callback;e.answer=e.choices[j];
 const rr=rng('resolution',s.world.seed,e.id,d,a,b),chance=(p)=>rr()<clamp(p,.06,.94);
 const trust=rel(s,a,m),pair=rel(s,a,b);
 const p=.54+.07*trust+.07*pair-.04*A.firm+.03*B.care+.025*U.care;
 let ok=chance(p+[.18,.07,-.14][j]),f='',again;
 const friends=n=>change(L,s,e,a,b,n),boss=n=>change(L,s,e,a,m,n),official=n=>change(L,s,e,a,u,n);
 const code=e.actions?.[j];
 if(code){
  e.policy=code;
  f=intervene({e,L,s,code,person:A,peer:B,coach:boss,friends,official,chance,trust,pair,staff:U,boardBond:rel(s,m,u)});
 }else switch(k){
 case '物品':{
  const row=rows.find(w=>w.key===e.row);
  if(ok){
   f=y+row.fix+'。'+take([x+'收下了这份歉意。',x+'说下次可以先问他。','两个人终于愿意坐到一起了。'],rr);
   if(pair<0||chance(.4))friends(1);
   if(j===0&&chance(.3))boss(1);
  }else{
   f=take([y+'坚持自己没有恶意。',x+'不接受这个解释。','两个人各执一词。'],rr);
   friends(-1);if(e.fight||pair<0||chance(.49+.1*A.firm))again=e.fight?'转会':'破冰';
  }break}
 case '聚餐':
  if(j===2){f=ok?z+'给教练也留了座，两名球员照常休息。':z+'嫌安排太迟，退掉了给球队留的那桌。';change(L,s,e,m,u,ok?1:-1);break}
  if(j===1&&!ok){f=z+'改不了预订，两人没去。';change(L,s,e,m,u,-1);break}
  if(ok){f=z+'和两人合了影，'+x+'还帮忙签了一摞球衣。';official(1);again='回礼'}
  else{f=take(vocab.night,rr).replaceAll('他',x)+'，'+x+'回到住处已是深夜。';A.rest=1;boss(-1)}break;
 case '公益':
  if(j===2){f=ok?'助教带回了一沓写给队员的感谢信。':z+'临时另请了嘉宾。';change(L,s,e,m,u,ok?1:-1)}
  else if(ok){f=y+'顺利接过话筒，'+x+'帮忙照顾台下的小球迷。';official(1);again='回礼'}
  else{f=y+'临时怯场，'+x+'独自完成了活动。';change(L,s,e,b,u,-1)}break;
 case '兴趣':
  f=ok?x+'教会了'+y+'入门，两人约好以后一起玩。':y+'中途退出，'+x+'只得自己收拾场地。';friends(ok?1:-1);break;
 case '采访':
  f=ok?'完整采访公布后，'+y+'才相信'+x+'没在挖苦他。':'完整版没找到，'+y+'把群聊静音了。';
  friends(ok?1:-1);if(!ok)again='破冰';break;
 case '家事':
  f=j===0?y+'接下了值班。'+(ok?x+'回来后主动替他多值一次。':x+'临时还要多留半天。'):ok?x+'换好了值班时间。':x+'没能调开时间，请家人另想办法。';
  if(!j)friends(ok?1:-1);else boss(ok?1:-1);break;
 case '婚礼':
  if(e.awayWedding&&j===2){
   const together=chance(.38+.06*A.duty+.05*trust);
   e.leave=!together;
   f=together?x+'跟家里商量后决定随队，婚宴改到休息日。':x+'决定留下办婚礼，亲自向队友解释了缺席的原因。';
   if(e.leave)A.out=e.fixture.id;
   if(A.care>0){boss(1);f+='他特意谢谢你让他自己做决定。'}
   e.track=true;break;
  }
  e.leave=j===0||!ok;
  f=e.leave?x+'决定按原计划参加婚礼。':e.awayWedding?x+'和家人改了婚宴时间，已经随队出发。':j===1?y+'答应开车接他，能否出场等赛后核对。':x+'和家人改了婚宴的时间。';
  if(e.leave)A.out=e.fixture.id;boss(j===0?1:ok?0:-1);e.track=true;break;
 case '身体':
  f=j===0?x+'改做恢复训练。':ok?x+'顺利完成了训练。':x+'没能跟完最后一组，队医建议下场少用他。';
  if(!ok&&j!==0)A.rest=1;change(L,s,e,m,u,j===0?1:ok?0:-1);break;
 case '机会':
  if(j===2){f=ok?x+'接受了教练的解释。':x+'觉得机会分得不公平。';if(!ok)boss(-1)}
  else {f='约定按正式比赛出场记录核对，停赛顺延。';e.left=j+1;e.track=true;A.chance=e.id}break;
 case '续约':{
  const ct=s.world.contracts[a];
  const yes=j!==2&&chance(.53+.05*rel(s,m,u)+.03*U.care+(j===0?.08:0))&&chance(.72+.08*trust+.04*A.care);
  if(yes){ct.until=s.season+1;f=z+'和'+x+'谈妥原薪续约一年。';boss(1)}
  else{f=j===2?'未获教练推荐，合同到期再谈。':'双方暂时没谈拢，留到季末再议。';if(j===2&&!ok)boss(-1);e.review=true}
  break}
 case '告别':
  f=j===0?(ok?x+'终于拨通了电话，把手机也递给了'+y+'。':'电话没人接，'+y+'陪他在门口坐了一会儿。'):j===1?(ok?x+'和'+y+'约好下次一起看比赛录像。':x+'想先自己静一静。'):ok?x+'写了一封告别信。':x+'觉得没人关心这件事。';
  if(j===0||j===1&&ok)friends(1);if(j>0)boss(ok?1:-1);break;
 case '闪光':
  if(j===0){const item=pool(L,c,'纪念',rows[3].items,rr);A.gear.push({item,id:e.id,year:e.year});f=(e.interview?'专访取消了。':'')+x+'选了'+item+'，说要好好留着。';if(ok)boss(1)}
  else{f=j===1?(ok?y+'也走到镜头前，和'+x+'一人回答了一个问题。':y+'谢绝出镜，留在通道里等队友。'):(ok?x+'特意点名感谢了'+y+'。':x+'只说了句感谢全队，没提具体名字。');if(ok)friends(1)}break;
 case '低谷':
  f=[x+'看完了自己几次没能得分的录像。',y+'留下来陪'+x+'练射门。',x+'独自待了一天。'][j];if(j===1)friends(ok?1:0);else if(ok)boss(1);e.track=true;break;
 case '破冰':{
  if(e.terms&&j===0){
   const one=chance(.68+.08*trust+.07*pair-.05*A.firm);
   const two=chance(.68+.07*pair+.05*B.care-.04*B.firm);
   ok=one&&two;
   if(ok)e.agreed=e.terms.scope;
   e.refusal=one?b:a;
  }
  const previous=L.history.filter(v=>v.c===c&&v.id!==e.prev&&v.year>=s.season-1&&
    ((v.a===a&&v.b===b)||(v.b===a&&v.a===b))&&v.effects.some(t=>[a,b].includes(t.a)&&[a,b].includes(t.b)&&t.now<t.was));
  f=ok?y+'先开口道了歉，'+x+'答应回到同一组。':x+'依然拒绝和'+y+'同组。';
  const recent=L.H?.[a]?.last?.slice(-5)||[];
  const reason=pair<=-2?'两人的关系已经跌到谷底。':previous.length?'两人以前就闹过矛盾。':
    A.scars[m]?'你之前还失约过，没给他上场机会。':
    recent.length===5&&!recent.some(v=>v.g)?x+'最近五场有资格上的比赛，一次都没上。':
    trust<0?x+'和你也合不来。':'';
  if(ok)friends(1);
  else if(pair<0&&reason&&!A.release&&
    !L.history.some(v=>v.c===c&&v.a===a&&v.year===s.season&&v.k==='转会')&&chance(.16+.08*A.firm-.05*A.care))again='转会';
  e.escalation={failed:!ok,prior:previous.map(v=>v.id),pair,reason};
  break}
 case '转会':
  if(j===0&&chance(.56-.05*U.care)){
   f=z+'接受了申请，同意在合同届满时放人。';A.release={club:c,end:s.world.contracts[a].until};boss(1);e.review=true;
  }else{f=ok?x+'同意暂时留下再看看。':x+(j===0?'仍然坚持离队，董事会没有同意。':'没有撤回申请，双方还没谈妥。');boss(ok?1:-1)}break;
 case '回礼':
  f=ok?x+'带回两本签名纪念册，给了'+y+'一本。':z+'只准备了一本，'+x+'把自己的那本让给了'+y+'。';friends(1);if(ok)official(1);break;
 case '兑现':
  f=ok?x+'愿意再相信教练一次。':x+'说以后只看比赛名单。';if(ok){boss(1);delete A.scars[m]}break;
 case '交棒':
  f=ok?x+'把自己做的比赛笔记交给了'+y+'。':x+'和'+y+'没能凑到一个合适的时间。';if(ok)friends(1);break;
 }
 if(k==='物品'&&!ok&&again)f+=x+'提出下次别把他俩分在一组。';
 if(!f)throw Error('unresolved '+k);
 e.result=f;
 const comb=(id,M,options)=>pool(L,c,'result:'+id+':'+M,options,rng('var',e.id,s.world.seed));
 if(k==='机会'&&e.track)e.result=j===0?x+'要等下一场名单，停赛顺延。':x+'接受两场内出战一次的约定，停赛不算。';
 if(!code){
 if(k==='物品'&&!ok)e.result='关于'+e.item+'的争执还没结束。'+f;
 if(k==='兑现'){
   const response=[x+'听完你解释上次的用人安排，', '助教和你一起把当时的名单摊在'+x+'面前。'+x, '你当面向'+x+'道了歉。他'][j];
   e.result=response+(ok?'愿意再信你一次。':'说下次只看名单，不听口头保证。');
 }
 if(k==='破冰'&&ok)e.result=comb(k,1,[x+'重新和'+y+'分到一组。',x+'拉开椅子，让'+y+'坐过来。',y+'先说了句对不起，'+x+'总算点头。',y+'主动和'+x+'搭档完成了训练。','两人把误会讲开，散场时'+x+'等了'+y+'一会儿。']);
 if(k==='告别')L.warmYear=s.season;
 if(k==='告别'&&ok)e.result+=comb(k,j,['提起'+L.people[e.absent].name+'时，他终于笑了。','他这才肯把告别的话发给'+L.people[e.absent].name+'。','临走时，他把旧合影翻出来看了一次。','他问起了下次见面的可能。']);
 if(k==='低谷'&&j===1)e.result=comb(k,j,[f,x+'和'+y+'练到最后一盏灯熄灭。',y+'给'+x+'喂了半筐球。',x+'留下'+y+'重练了一遍射门动作。']);
 if(k==='家事'&&j===0&&ok)e.result=comb(k,j,[f,x+'把'+y+'的名字补进值班表，写了句“下次我来”。',y+'值了半天班，'+x+'回来时给他捎了一份夜宵。','社区见到了替班的'+y+'。'+x+'打电话道了谢。']);
 if(k==='身体'&&j===1)e.result='队医给'+x+'做了复查。'+f;
 if(k==='身体'&&j===0)e.result=comb(k,j,[f,x+'提前结束了合练。','队医给'+x+'改了今天的计划，只留下拉伸。',x+'在场边慢走，没跟最后一组。','队医把'+x+'带去了理疗室。']);
 if(k==='婚礼'&&e.awayWedding&&j===1&&e.leave)e.result=x+'打电话问过家人，婚宴实在挪不开。他留下了。';
 if(k==='续约'&&e.review&&j===2&&!ok)e.result+=x+'对你没替他说话有些失望。';
 if(k==='回礼'&&ok)e.result='“'+L.history[e.prev-1].item+'”的纪念册到了。'+f;
 if(k==='聚餐'&&ok&&j!==2)e.result='在'+e.place+'，'+f;
 if(k==='兴趣')e.result=e.item+'体验课结束了。'+f;
 if(k==='公益')e.result=e.item+'当天，'+f;
 if(k==='采访')e.result='关于“'+e.item+'”的采访有了下文。'+f;
 if(k==='闪光'&&j>0)e.result='对'+e.opponent+'的进球上了队内简报。'+f;
 if(k==='低谷'&&e.period?.includes('恢复')){
  const analysis={assist:'他在两次选择分球的画面上做了标记。',comparison:'两人来回看了那次进球前的接球动作。',draw:'两人从传球者的角度重新看了一遍。',cold:'他们从昨天那场看起。',shape:'两个人在战术板上把没接到球的几次跑位画了出来。',challenge:'两人看完才揭开比分，对照了各场的跑位。'};
  e.result=[x+'自己看完了录像，记下了想在训练中再试一遍的动作。',y+'留下来陪'+x+'复盘。'+(analysis[e.story?.angle]||'两人挑了一个回合，约好下次训练再试一遍。'),x+'今天先休息，等下一次训练再谈。'][j];
 }
 if(k==='回礼'&&e.remote)e.result=ok?'两本纪念册都送到了基地。':'只有一本纪念册，'+x+'让助教把它留给了'+y+'。';
 if(k==='破冰'&&e.remote)e.result=ok?x+'在电话里同意下次再和'+y+'搭档。':j===2?'两个人暂时分开练，谁也没先开口。':x+'没接'+(j===0?'助教':'你')+'的电话。';
 }
 if(k==='家事'&&(j===0||ok))reserve(L,s.season,d+1,[a,b]);
 if(again&&d<118)L.calls.push({due:Math.min(120,d+1+Math.floor(rr()*3)),parent:e.id,k:again});
 if(k==='破冰'&&j===0&&e.terms){
  e.result=ok?'两人同意了。'+e.terms.rule:P(e.refusal).name+'没有同意，约定不生效。两人还是分开练。';
  delete e.refusal;
 }
 if(e.track)L.open.push(e.id);
 startAim(e,L,s);
 A.lastAction=s.season*130+d;B.lastAction=A.lastAction;
 L.last[a+'@'+k]=A.lastAction;
 for(const id of [a,b])P(id).meet.push(e.id);
 L.history.push(e);
}
export function afterMatch(L,s,c,f,yearDay){
 const eligible=s.world.clubs[c].shirts,players=f.lineups[c];
 checkAims(L,s,c,f,yearDay);
 for(const a of eligible){const q=L.people[a];if(!q)continue;if(q.out===f.id)delete q.out;if(q.rest)q.rest=0}
 L.open=L.open.filter(id=>{
  const e=L.history[id-1];if(e.c!==c)return true;
  const a=e.a,A=L.people[a],row=players.find(u=>u[0]===a);
  if(e.k==='婚礼'){
    if(e.fixture.id!==f.id)throw Error('different wedding day');
    if(e.leave&&row)throw Error('player on leave played');
    const home=c===f.home,score=home?[f.result.home,f.result.away]:[f.result.away,f.result.home];
    e.follow=s.world.clubs[c].name+' '+score.join('比')+' '+e.fixture.other+'。'+A.name+(row?'出场。':e.leave?'在办婚礼。':'没有出场。');
  }else{
    if(!eligible.includes(a)||L.elig[a]===false)return true;
    if(e.k==='机会'){
     (e.opponents??=[]).push(s.world.clubs[f.home===c?f.away:f.home].name);
     (e.checks??=[]).push([yearDay,!!row]);
     if(!row&&--e.left>0)return true;
     delete A.chance;
     if(row)delete A.scars[e.coach];else A.scars[e.coach]=e.id;
     change(L,s,e,a,e.coach,row?1:-1);
     e.follow=A.name+'在约定的第'+e.checks.length+'场'+(row?'出场，教练兑现承诺。':'仍未出场，教练失约。');
     if(!row&&yearDay<120)L.calls.push({due:yearDay+1,k:'兑现',parent:id});
    }else{
     if(!row)return true;
     if(e.scout){
      const hits=e.scout==='pass'?row[2]:row[1];
      e.follow=A.name+'下次出场，'+(e.scout==='pass'?'助攻':'进球')+(hits||0)+'次。';
      if(hits)change(L,s,e,a,e.coach,1);
      e.followDay=yearDay;return false;
     }
     e.scored=row[1]||0;
     e.follow=A.name+'下一次出场'+(row[1]?'打进'+row[1]+'球。':'仍没有进球。');
     if(e.assistReview){
      e.follow+='助攻'+(row[2]||0)+'次。';
      if(row[2])change(L,s,e,a,e.coach,1);
     }
    }
  }
  e.followDay=yearDay;return false;
 });
}
export function closeLife(L,s){
 finishAims(L);
 for(const id of L.open){
   const e=L.history[id-1];if(e.k==='婚礼')throw Error('missing fixture');
   e.follow='赛季结束前没有足够的后续出场记录，不判失约。';delete L.people[e.a].chance;
 }
 L.open=[];if(L.calls.length)throw Error('lost callback');
 for(const p of Object.values(L.people)){p.rest=0;delete p.out}
}
export function reviewLife(L,s){
 for(const e of L.history)if(e.review&&!e.follow&&e.year<s.season){
   const dest=s.world.clubs.find(t=>t.shirts.includes(e.a));
   const ct=s.world.contracts[e.a];
   if(dest?.id===e.c&&(e.k==='转会'||e.social?.request)&&ct?.until>=s.season&&L.people[e.a].release?.end>=s.season)continue;
   e.follow=dest?.id===e.c?'新季仍在原队，合同至第'+ct.until+'季。':dest?'新季注册在'+dest.name+'。':'新赛季未在联赛名单中。';
   e.reviewYear=s.season;e.destination=dest?.id??null;
 }
}

export function dayLife(L,s,d,H,choose){
 const T=s.season*130+d;
 if(d===0)L.dates={};
 for(const item of L.calls.filter(it=>it.due===d)){
  const prev=L.history[item.parent-1],{a,b,c}=prev;
  if(!s.world.clubs[c].shirts.includes(a)||!s.world.clubs[c].shirts.includes(b))continue;
  if(item.k==='兑现'&&!L.people[a].scars[prev.coach])continue;
  const k=item.k;
  const q=timetable(s,c,d);
  if((q.protected||![a,b].every(i=>available(L,s,c,q,i))||L.queue?.some(e=>e.a===a||e.b===a||e.a===b||e.b===b))&&d<120){
   item.due=d+1;continue;
  }
  if(k==='破冰'&&rel(s,a,b)>0)continue;
  if(k==='转会'&&(L.people[a].release||L.history.some(v=>v.social?.request&&v.year===s.season&&v.a===a)||rel(s,a,b)>=0&&!prev.fight||
    L.history.some(v=>v.year===s.season&&v.c===c&&v.a===a&&v.k==='转会')))continue;
  decide(L,s,scene(L,s,c,k,a,b,d,H[a],rng(prev.id,T),prev),choose);
 }
 L.calls=L.calls.filter(it=>it.due>d);
 if(d>=119)return;
 for(const t of s.world.clubs){
  if(L.focus!=null&&L.focus!==t.id)continue;
  const c=t.id,q=timetable(s,c,d);
  if(q.today)continue;
  const leisure=['聚餐','公益','兴趣'];
  const team=roster(s,c),R=rng(s.world.seed,'daily',T,c);
  const booked=t.shirts.some(a=>L.people[a].out);
  const tomorrow=s.weeks.find(w=>matchDay(w)===d+1);
  const f=tomorrow?.games.find(g=>g.away!=null&&[g.home,g.away].includes(c));
  for(const p of team){
   const a=p.id,A=L.people[a],h=H[a],age=years(s,p);
   if(L.book?.year===s.season&&L.book.leads.includes(a)&&T-(L.lastChapter?.[a]??-999)<8)continue;
   if(!available(L,s,c,q,a)||A.lastAction>T-5||A.chance||A.out||!h)continue;
   const ok=(k,n=180)=>T-(L.last[a+'@'+k]??-999)>n;
   const can=k=>T-(L.last[c+'#'+k]??-999)>43&&ok(k);
   let k,bs=team.filter(v=>v!==p&&available(L,s,c,q,v.id)&&L.people[v.id].lastAction<T-3&&!L.people[v.id].out);
   if(!bs.length)continue;
   if(!q.protected&&L.warmYear!==s.season&&h.gone&&d<=18&&can('告别')&&R()<.055)k='告别';
   else if(h.latest===d-1&&h.prevGoals>0&&can('闪光')&&R()<(h.prevGoals>=3?.34:h.now.goals===1?.09:.032))k='闪光';
   else if(h.latest===d-1&&group(p)===3&&h.dry>=5&&T-(L.last[c+'#低谷']??-999)>90&&can('低谷')&&R()<.38)k='低谷';
   else if(h.latest===d-1&&h.streak>=6&&T-(L.last[c+'#身体']??-999)>90&&can('身体')&&R()<.072)k='身体';
   else if(d>28&&d<108&&h.last.length>=5&&(!L.queue||s.weeks.filter(w=>w.kind==='league'&&matchDay(w)>=d&&w.games.some(g=>!g.result&&[g.home,g.away].includes(c))).length>=2)&&h.last.slice(-5).filter(r=>r.g).length<=2&&can('机会')&&R()<.013+.004*A.firm)k='机会';
   else if(d>63&&s.world.contracts[a].until===s.season&&!retiring(s,p)&&can('续约')&&R()<.014-.002*A.aim&&!A.release)k='续约';
   else if(f&&d>0&&!booked&&!t.shirts.some(id=>L.people[id].out)&&!A.weddings&&age>=22&&age<=36&&group(p)!==0&&!ban(s,tomorrow.kind,c,t.shirts.indexOf(a)+1)&&can('婚礼')&&R()<.00082){
    const dest=f.home===c?f.away:f.home;
    h.next={id:f.id,other:s.world.clubs[dest].name,name:tomorrow.kind==='league'?'联赛':'杯赛'};k='婚礼';
   }
   else if(age>=32&&can('交棒')&&R()<.003)k='交棒';
   else if(R()<(q.free?.006:.0015)){
    k=take(['物品','物品','物品','物品','聚餐','兴趣','公益','家事','采访'],R);
    if(!ok(k,k==='物品'?200:320)||T-(L.last[c+'#'+k]??-999)<(k==='物品'?22:45))continue;
    if(k==='家事'&&!timetable(s,c,d+1).free)continue;
   }
   if(!k)continue;
   // A kept memento is a continuation. Ordinary incidents compete for space.
   if(L.focus===c&&!A.scars[t.boss]&&k!=='婚礼'){
    const topics=recentTopics(L,c);
    if(k==='物品'){
     if(!A.gear.some(v=>!v.used)&&(cost(topics,'property',27)||cost(topics,'giveaway',24)))continue;
    }else if(['身体','低谷','闪光','机会','续约','采访','交棒','兴趣','聚餐','公益'].includes(k)){
     const urgent=k==='低谷'&&h.dry>=10||k==='闪光'&&h.prevGoals>=3||k==='身体'&&h.streak>=12;
     if(!urgent&&cost(topics,subject({k}),k==='续约'?24:19))continue;
    }
   }
   // Only routine requests compete for attention. Never defer a complaint
   // about a broken promise, a family emergency or another scheduled call.
   if(L.focus===c&&['身体','机会','闪光','低谷','续约'].includes(k)&&!A.scars[t.boss]){
    const recent=L.history.slice(-28).filter(v=>v.year===s.season&&v.c===c);
    if(recent.some(v=>v.k===k)||recent.some(v=>v.day>d-4&&v.choices.length))continue;
    // Don't rerun last season's standard consultation on a new name alone.
    if(['身体','低谷'].includes(k)&&L.history.slice(-44).some(v=>v.k===k&&v.year===s.season-1&&v.c===c)
       &&(k==='身体'?h.streak<10:h.dry<8))continue;
    if(k==='身体'&&h.streak<8||k==='低谷'&&h.dry<6||k==='机会'&&h.last.slice(-5).filter(r=>r.g).length>1)continue;
   }
   if(q.protected&&k!=='婚礼'&&!(q.road&&k==='物品'))continue;
   if(k==='交棒'&&!q.training||k==='采访'&&!q.training||k==='物品'&&!q.training&&!q.road)continue;
   if(leisure.includes(k)){
    if(!q.free||!available(L,s,c,q,a,true))continue;
    bs=bs.filter(v=>available(L,s,c,q,v.id,true));
   }
   if(k==='家事'){
    const slot=timetable(s,c,d+1);
    if(!slot.free||!available(L,s,c,slot,a))continue;
    bs=bs.filter(v=>available(L,s,c,slot,v.id));
   }
   if(k==='告别'&&L.warmYear===s.season)continue;
   if(k==='交棒')bs=bs.filter(v=>years(s,v)<=22&&group(v)===group(p));
   if(k==='采访')bs=bs.filter(v=>!boundPair(L.history,c,a,v.id,'quote'));
   if(k==='机会')bs=bs.filter(v=>group(v)===group(p));
   if(!bs.length)continue;
   const fresh=bs.filter(v=>!A.meet.slice(-4).some(id=>L.history[id-1].k===k&&L.history[id-1].actors.includes(v.id)));
   if(fresh.length)bs=fresh;
   const fallback=take(bs,R).id;
   const support=A.scars[t.boss]?null:volunteers(L,c,s.season,k,a,bs,(i,j)=>rel(s,i,j));
   const stake=support||A.scars[t.boss]?null:interest(L,c,s.season,k,a,bs,(i,j)=>rel(s,i,j),
    (i,j)=>group(s.world.people[i])===group(s.world.people[j]));
   const b=support?.b||stake?.b||fallback;
   const e=scene(L,s,c,k,a,b,d,h,R);
   if(support)supportScene(e,L,support);
   else if(stake)raise(e,L,stake);
   if(leisure.includes(k))reserve(L,s.season,d,[a,b]);
   L.last[c+'#'+k]=T;decide(L,s,e,choose);
  }
 }
}
