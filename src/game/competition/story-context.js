// Shared by the calendar, match chapters, archive and plain text export.
// Narration and direct speech are different beats. Don't assume that a player
// named in yesterday's report is automatically in today's conversation.
const inner=t=>t.replaceAll('“','‘').replaceAll('”','’');
export function quote(name,t){return name+'：“'+inner(t)+'”'}
export function compose(e,F){
 const {people:P, jobs, squad}=F;
 const name=i=>P[i]?.name||F.names[i];
 const q=F.schedule||{}, lines=[];
 const known=new Set();
 const cast=new Set([e.a,e.b,...(e.participants||[]),...e.lines.map(l=>l.id)].filter(Boolean));
 const mention=t=>{for(const id of cast)if(name(id)&&t.includes(name(id)))known.add(id)};
 const remote=e.issue?.flags?.remote;
 const heard=[];
 const place=q.road?'客场酒店':q.recovery?'恢复训练结束后':q.training?'训练间隙':q.free?'休息日':'赛后';
 const chat=e.family==='private'&&(e.audit?.kind==='日常'||e.audit?.kind==='场外'||e.issue?.parent);
 function bridge(id){
  const x=name(e.a),y=name(id);
  if(jobs[id])return '';
  if(id===e.a||!squad[id])return '';
  if(remote)return x+'给老队友'+y+'发了条消息。';
  // A visible speaker label already introduces a teammate. Only explain
  // how they heard it if the medium matters to what happens next.
  if(chat&&e.audit.route==='boots')return x+'开了免提。';
  if(chat&&e.audit.route==='dog')return x+'把照片转给上次帮忙照看狗的'+y+'。';
  return '';
 }
 for(const line of e.lines){
  if(typeof line==='string'){mention(line);lines.push(line);continue}
  const id=line.id;
  if(!known.has(id)&&lines.length){
   const link=bridge(id);
   if(link){lines.push(link);mention(link)}
  }
  const role=jobs[id]||(squad[id]&&id!==e.a&&!known.has(id)?'队友':'');
  heard.push([id,known.has(id)?'introduced':role||'lead']);
  known.add(id);mention(line.text);
  lines.push({...line,job:role||undefined});
 }
 const warm=e.audit?.mode==='warm'||['aside/parents','life/gesture','echo/secondTake','life/empty'].includes(e.issue?.channel);
 e.story={place,heard,tone:warm?'温情':e.choices?.length?'抉择':'日常',source:e.issue?.basis||e.audit?.fact||e.issue?.channel||e.key};
 return lines;
}
// A follow-up may refer only to an actual conversation with this player
// or a completed fixture. Vary the evidence, not just the speaker names.
export function officeScene(e,L,s,h){
 const {a,b,k,coach}=e,A=L.people[a],x=A.name,y=L.people[b].name;
 const prior=e.prev&&L.history[e.prev-1];
 const games=[];
 for(const w of s.weeks){
  for(const g of w.games)if(g.result&&g.away!=null&&[g.home,g.away].includes(e.c)){
   const home=g.home===e.c;
   games.push({id:g.id,op:s.world.clubs[home?g.away:g.home].name,
    gf:home?g.result.home:g.result.away,ga:home?g.result.away:g.result.home,
    player:g.lineups?.[e.c]?.find(v=>v[0]===a),mate:g.lineups?.[e.c]?.find(v=>v[0]===b)});
  }
 }
 const past=games.filter(u=>u.player),last=past.at(-1),recent=games.at(-1);
 const other=L.people[e.u].name,first=e.lines[0],second=e.lines[1],tail=e.lines.at(-1);
 const tone=k==='告别'?'温情':'抉择';
 e.story={place:e.place||e.period,tone,source:prior?.title||k};
 const seen=L.history.filter(v=>v.c===e.c&&v.k===k);
 const personal=seen.findLast(v=>v.a===a);
 const queued=L.queue||[];
 const P=t=>quote(x,t),Q=t=>quote('队友'+y,t);
 const openers=[];
 // Choose the least recently used applicable approach. One branch never
 // borrows the ending or the premise of a different one.
 const add=(id,when,...lines)=>{if(when)openers.push({id,lines})};

 const score=last&&last.gf+'比'+last.ga;
 const want=!!A.scars[coach];
 switch(k){
 case '低谷':{
  if(!last||last!==recent)break;
  const count=h.dry,partner=last.mate;
  const setup='昨天对'+last.op+'的比赛结束后，'+x+'已经连续'+count+'次出场没进球了。';
  const clips=past.slice(-count),assist=clips.reduce((n,g)=>n+(g.player[2]||0),0);
  add('assist',assist>0,P('这几场倒是有'+assist+'次助攻。轮到自己打门，我怎么总想再传一脚？'),Q('咱俩把你最后一次传球前的画面停住，看看到底能不能打。'));
  add('comparison',partner?.[1],P('昨天你那球进得真干脆。换成我，可能还得停一下。'),Q('你把那球调出来，看看我接球前往哪儿看了。'));
  add('win',last.gf>last.ga,P('昨天赢了，群里都在发进球视频。我看完了，又从头找自己跑的路线。'),Q('你要不嫌烦，我陪你一块儿找。'));
  add('draw',last.gf===last.ga,P('差一个球就赢了。昨晚我一直在想，能不能再往门前多跑两步？'),Q('先看看传球的人当时能不能看见你。'));
  add('photo',count>5,P('球迷在我进球的照片底下问，这张是哪年拍的。教练，陪我看看录像吧。'));
  add('blank',last.gf===0,P('昨天全队都没进球。你们等我打破僵局，我也在等。'),Q('咱们从第一次攻进禁区看起，别只盯着最后那一脚。'));
  add('cold',count>=7,P('连我爸现在打电话都只问天气了。教练，我想把这几场的录像从头看看。'),Q('先挑一场吧。全部看完，今天就别想回家了。'));
  add('shape',true,P('先别放射门集锦。我想看看那些我跑了半天也没接到球的回合。'),Q('我来按暂停。你跑到哪儿觉得应该传了，就叫我。'));
  add('reset',true,P('我想找找上次进球那会儿的感觉。队里还有之前的训练录像吗？'),Q('我帮你问问助教。'));
  add('doubt',A.firm<=0,P('今天做恢复，我一闭眼就是昨天那场。能让我单独看会儿录像吗？'),Q('需要的话叫我，我就在隔壁。'));
  add('challenge',true,P('剪一段我的跑位吧，别告诉我是哪场。我想看看自己是不是每次都往同一个地方跑。'),Q('那我先把比分遮上。'));
  if(personal?.follow&&personal.follow.includes('下一次出场打进'))add('memory',true,P('上次我来找您谈这事，下一次出场就进了。您还记得那天是怎么安排的吗？'),'你翻出第'+personal.year+'季的记录。当时你选了“'+personal.answer+'”。');
  e.lines=[setup];e.story.match=last.id;e.story.dry=count;
  if(e.period.includes('恢复'))e.choices=['让'+x+'独自看录像','让'+y+'陪他一起看录像','今天先休息，不安排复盘'];
  break}
 case '闪光':{
  if(!last||last!==recent)break;
  e.lines=[first];e.story.match=last.id;
  const g=last.player[1],ast=last.player[2];
  add('brace',g>=2,P('昨天进了'+g+'个。剪辑师问我最想留哪个，我选了半天，舍不得删。'),Q('那就都留。热身那段要不要也放进去？'));
  add('first',h.now.goals===g,P('我这个赛季的进球集锦终于能开头了。'),Q('要加个片头吗？保证比正片还长。'));
  add('assist',last.mate?.[2]>0,P('昨天我进了球，'+y+'也有助攻。采访能不能让他一起去？'),Q('去可以，记者问起战术归你答。'));
  add('drought',h.lastScoringGap>=4,P('昨晚终于进了。我想留件纪念品，提醒自己那几场是怎么熬过来的。'),Q('要不要连那几场的比分一起写上去？'));
  add('both',ast>0,P('昨晚进球和助攻都有了。今天记者要我挑一个讲，我想听听你们怎么选。'),Q('讲助攻。进球他们已经放了十几遍了。'));
  add('loss',last.gf<last.ga,P('昨天输了，进球的照片我想自己留着。采访要不就算了？'),Q('真要去的话，我陪你。'));
  add('team',true,P('我想看看昨天我进球时，场边都在干什么。'),Q('我去问问摄影师，看他有没有拍到替补席。'));
  add('press',true,P('队报想给我做一期专访。能让'+y+'陪我去吗？'),Q('能说实话吗？比如你赛前连球鞋都穿反了。'));
  add('replay',true,P('我想把昨天的进球存一份，回头给家里人看。'),Q('我替你问过了，转播组能把原片拷出来。要不要？'));
  break}
 case '身体':{
  const doctor=t=>quote('队医'+other,t);
  const n=h.streak;
  e.lines=[x+'连踢了'+n+'场。今天怎么练？'];
  add('recheck',true,doctor('我想先给他做个检查，再决定今天跟哪组练。'),second,tail);
  add('rest',true,doctor('今天先别加练了。休息一天不会把脚法忘了。'),second,tail);
  add('walk',true,doctor('刚才我让他慢走两圈，他走着走着又跑起来了。'),P('我只是想试试腿还有没有劲。'),tail);
  add('prior',!!personal,doctor('上回谈过减量，这次我想听听球员自己怎么说。'),second,tail);
  add('choice',true,doctor('今天有两张训练表。他自己拿了练得最狠的那张。'),P('我不想一个人留在场边。'),tail);
  add('fresh',n>=8&&A.firm>0,doctor('我刚说今天少练一组，他问能不能明天补上。'),P('要不您先告诉我，今天谁跟主力练？'));
  add('boot',true,P('我都换好鞋了，您让我回去？'),doctor('我让你先别系鞋带，等检查结果。'));
  add('bike',true,doctor('今天让他骑车放松一下。'),P('我能把车搬到场边吗？想听听战术。'));
  add('minutes',n>=8,doctor('再这么连着踢，我担心他下一场撑不住。'),second,tail);
  break}
 case '兑现':{
  
  const evidence=prior?.opponents?.join('、');
  e.lines=[x+'在约好的比赛里没能上场。'];
  add('record',true,P('上次您说过会给我出场机会。我想知道，后来是哪里变了？'),Q('这件事他一直没敢来问。'));
  add('other',true,P('我能接受您不用我。可您那天为什么说得那么肯定？'),Q('他等名单的时候还让我帮他看了一遍。'));
  add('reason',true,P('您当时说替补上场也算。我连一分钟都没等到。'),Q('至少跟他说说原因吧。'));
  add('deadline',prior?.checks?.length===2,P('我知道两场里踢一场就算数。现在两场都过去了。'),Q('我们今天过来，就想听一句实话。'));
  add('calendar',true,P('约好的比赛已经踢完了。名单公布那天我一直在等您找我。'),Q('他一直没来问，怕您赛前还要分心。'));
  add('last',true,P('上回我走出这间办公室，还给家里报了个喜。昨天他们问我怎么回事，我没答上来。'));
  add('scar',!!personal,P('上一次也是这样。教练，这回您别再让我等了。'));
  break}
 case '续约':{
  const contract=s.world.contracts[a];
  const played=h.now.played,ago=s.season-contract.since;
  const state=personal?x+'又到了合同年。':x+'的合同将在本赛季结束时到期。';
  e.lines=[state];
  add('wait',played<5,P('今年到现在只踢了'+played+'场。要是明年还这样，我得早点给自己找条出路。'));
  add('agent',true,P('经纪人又让我录一段自我介绍。下赛季还能留在这里的话，我就不录了。'));
  add('home',ago>1,P('我在这儿待了'+ago+'个赛季了。房东问我还租不租，我总不能让他也等到赛季结束吧？'));
  add('interest',h.now.goals>0,P('我这赛季进了'+h.now.goals+'个。有机会继续留在这儿吗？'));
  add('play',played>=6,P('今年您让我上了'+played+'场。下赛季您还打算用我吗？'));
  add('record',!!personal,P('咱们以前谈过续约。这次我想先把下赛季的安排问清楚。'));
  add('choice',true,P('经纪人催我给个准话。我想先听听您的意思。'));
  add('terms',true,P('薪水我可以跟俱乐部谈。您还需要我吗？'));
  add('family',ago>=1,P('家里人已经开始看别处的房子了。教练，我明年还能留下吗？'));
  add('scar',want,P('上次说好给我的机会，后来没等到。续约的事，您能给个准话吗？'));
  add('bench',played>0&&played<10,P('我想多踢几场。下赛季要是没位置，我现在就让经纪人去找队。'));
  add('summer',A.firm>0,P('到期那天我可不想在办公室门口干等。我的名字在续约名单上吗？'));
  add('first',true,P('您愿意替我跟董事长说句话吗？'));
  add('contract',true,P('续约的事现在谈还来得及吗？我不想拖到最后一天。'));
  break}
 case '机会':{
  const lastFive=h.last.slice(-5).filter(v=>v.g).length;
  const fixture=recent?.op;
  const need=lastFive?'最近五场里我只上了'+lastFive+'场。':'五场了，一次都没上过。';
  const meet=x+'最近五场有资格出场的比赛，'+(lastFive?'只踢了'+lastFive+'场。':'一场也没踢。');
  e.lines=[];
  const situation=!h.now.played?x+'本赛季还没出场。':recent?.player?'对'+fixture+'的比赛结束后，'+x+'想知道自己还有没有下一次机会。':'上一场对'+fixture+'，'+x+'没能出场。';
  add('promise',want,meet,P('教练，上次说好让我上场，后来没兑现。您能再给个准话吗？'),Q('咱们三个都在，今天就说清楚吧。'));
  add('fixture',!!fixture,situation,first);
  add('partner',!!recent?.mate,meet,P('我知道'+y+'刚踢了对'+fixture+'那场。我想问问，这个位置还会轮换吗？'),Q('要轮换的话，也让我提前知道。'));
  add('blank',!lastFive,meet,P('教练，停赛不算，该算的我都算了。您准备什么时候再用我？'));
  add('weeks',true,meet,P('要是接下来两场都没机会，我想知道您最希望我改哪一点。'));
  add('played',lastFive>0,meet,P('我在想，您给我的这几次机会，我是不是没把握住？'));
  add('hold',true,situation,P('我把没资格上的场次都去掉了。'+need+'下场能不能让我试试？'));
  break}
 case '家事':e.lines.unshift('明天轮到'+x+'参加球队的社区活动，队友'+y+'也在值班群里。');break;
 case '婚礼':{
  if(!e.awayWedding){e.lines.unshift(x+'带着婚宴请柬来找你，队友'+y+'也来帮他想办法。');break}
  const dest=e.fixture.other;
  e.lines=['明天客场对'+dest+'。球队准备出发，'+x+'的婚礼也定在明天。'];
  add('late',true,P('我知道这个时候来请假让您为难。家里亲戚已经到了，明天我想留下来办婚礼。'),tail);
  add('family',true,P('婚宴订了好几个月了，好多亲戚今天已经上了火车。教练，我能请一天假吗？'),tail);
  add('choice',true,P('这趟我想留下。家里人等了我一个赛季，不想再改日子了。'),tail);
  break}

 }
 if(openers.length){
  const used=seen.concat(queued).reverse();
  const age=id=>{const index=used.findIndex(v=>v.story?.angle===id);return index<0?1e6:index};
  const strip=(arr,actors)=>(actors||[]).reduce((t,id)=>L.people[id]?.name?t.replaceAll(L.people[id].name,'#'):t,arr.join('')).replace(/\d+/g,'N');
  const heard=new Set(used.slice(0,30).map(v=>strip(v.lines,v.actors)));
  // Compare the rendered edition (including optional voices), not the draft.
  const render=v=>{
   const solo=['低谷','兑现','机会'].includes(k)&&
    !['memory','partner','comparison','cold'].includes(v.id);
   if(k==='身体')return v.lines.slice(0,2);
   if(solo)return v.lines.filter(t=>!t.startsWith('队友'+y+'：'));
   return v.lines;
  };
  const repeats=v=>heard.has(strip(e.lines.concat(render(v)),e.actors));
  const selected=openers.sort((p,q)=>Number(repeats(p))-Number(repeats(q))||age(q.id)-age(p.id))[0];
  e.story.angle=selected.id;e.lines.push(...render(selected));
  if(k==='闪光'){
   // Same three commitments. Say explicitly what happens to the player's
   // proposal if the coach prefers another way to mark the game.
   const media=['press','assist','both','loss'].includes(selected.id);
   e.choices=[
    media?'不做专访，让'+x+'挑件纪念品':'让'+x+'挑一件实物留念',
    '安排'+x+'和'+y+'一起接受采访',
    '让'+x+'在队报上公开感谢'+y
   ];
   e.interview=media;
  }
 }
 return e;
}
