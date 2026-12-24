import {seeded} from '../../src/game/competition/world.js';
import {hash} from '../../src/game/competition/talent.js';
import {performance} from 'node:perf_hooks';
import assert from 'node:assert/strict';
const counts=a=>Object.fromEntries([...new Set(a)].map(k=>[k,a.filter(v=>v===k).length]));
const ratio=a=>[a.length,a.length-new Set(a).size];
const leader=(a,n=5)=>Object.entries(counts(a)).sort((a,b)=>b[1]-a[1]).slice(0,n);
function compose(v,i,events,seed,pass=0){
 const random=seeded(hash([seed,v.uid,v.year,v.r,v.kind,i,pass].join('/')));
 const pick=a=>a[Math.floor(random()*a.length)];
 const {who,peer,age,listener,topic,kind,played,goals,assist,relation,offer}=v;
 const young=age<=22,old=age>=30,voice=hash(v.uid+'/tone')%3;
 const via=v.route==='代言';
 const label=via?listener:who;
 const remembered=v.broken?pick(['上回您答应了，最后我没能上场。','之前那次约定落了空。','我还记得上次等名单的滋味。']):'';
 const fact={
  出场:played?'最近五次能上场的比赛里，我只踢了'+played+'场。':'最近五次能上场的比赛里，我一次都没上。',
  发展:played?'这赛季我总共踢了'+played+'场。':'这个赛季我还没上过场。',
  收入:'这赛季我已经踢了'+played+'场。',
  续约:'我的合同这赛季就到期了。',
  尊重:'在这儿踢了'+v.tenure+'个赛季，最近却连续'+v.miss+'场没有我的份。',
  友情:peer+'已经走了。',
  争冠:'我们现在排第'+v.pos+'。'
 }[topic];
 const direct={
  出场:['下一场能给我一次机会吗？','哪怕只踢最后一段，能不能让我试试？','我想知道，您还打算用我吗？','我想靠比赛把位置争回来。'],
  发展:['我得在比赛里学会处理球。能给我一次机会吗？','让我踢一回吧，我想知道自己差在哪儿。','您看我现在能替谁分担一点？','我不想把这一年都花在等机会上。'],
  收入:['能请董事会重新谈谈我的待遇吗？','您能帮我把薪水的事提一提吗？','我想让合同也反映我在队里的分量。','薪水的事，我想听听俱乐部的打算。'],
  续约:['我想早点知道，下赛季还用不用来报到。','您能替我问问续约的事吗？','我得为明年做准备了，能给个准话吗？','如果还有我的位置，我想先和咱们谈。'],
  尊重:['如果您想换人，能不能先和我说一声？','我能接受竞争，可我想听您亲口讲讲原因。','我想知道我做错了什么。','您可以直说，我在这里还有位置吗？'],
  友情:['我想听您说说，我们接下来怎么安排。','您觉得他走了以后，谁能补上来？','说实话，这几天我有点不习惯。','我知道这是职业足球，可我还是想跟您聊聊他。'],
  争冠:['您觉得我们还有机会冲到第一吗？','我在乎奖杯。您打算怎么追上去？','我还想争一次冠军。咱们准备怎么踢？','如果目标是争冠，我们得想办法了。']
 };
 if(kind==='交涉'){
  if(via){
   const base={
    出场:who+'最近五次能上场时只踢了'+played+'场。',
    发展:who+'这个赛季才踢了'+played+'场。',
    收入:who+'想谈谈薪水。',
    续约:who+'的合同快到期了。',
    友情:peer+'走了，'+who+'心里一直惦记着。',
    争冠:'队里排第'+v.pos+'，'+who+'还想争冠军。',
    尊重:who+'连续'+v.miss+'次能上场却没上。'
   }[topic];
   return listener+'替'+who+'来找教练。“'+base+pick(['他托我问问，您怎么看？','他想和您坐下来聊一次。','能留几分钟听听他的想法吗？','这件事能不能给他一个答复？'])+'”';
  }
  const intro=relation<40?pick(['有句话我得说清楚。','我就直说了。']):relation>62?pick(['咱们聊两句吧。','我想跟您说句心里话。']):pick(young?['教练，','教练，能耽误您一会儿吗？','']:old?['教练，','我就开门见山了。','']:['教练，','']);
  const ask=pick(direct[topic]);
  const extra=topic==='出场'&&goals?'这五场里我进了'+goals+'个球。':'';
  const start=voice===0?'赛后，'+who+'留了下来。':voice===1?who+'找到了主教练。':who+'开口问道。';
  const words=intro+remembered+fact+extra+ask;
  return start+'“'+words+'”';
 }
 if(kind==='倾诉')return who+'把'+topic+'的心事说给了'+listener+'。'+pick(['两人决定先等等。','对方听完了，没替他去找教练。','这次谈话只留在了他们之间。']);
 if(kind==='回避')return who+'想让'+listener+'帮自己争取机会。'+pick(['两人也在竞争同一类位置，'+listener+'没有答应。','两人位置相近，'+listener+'觉得自己不适合出面。']);
 if(kind==='初登场')return who+'在本次记录中首次出场，对手是'+v.opponent+'。';
 if(kind==='首球')return who+'在'+(v.cup?'杯赛':'联赛')+'打进本次记录里的第一球。';
 if(kind==='帽子戏法')return who+'单场打进'+v.goals+'球。';
 if(kind==='质疑')return who+'替'+peer+'争取过机会。得知约定落空后，他对教练也有了意见。';
 if(kind==='兑现')return who+'在约定期内出场'+v.games+'次。“'+pick(['谢谢您还记得咱们说过的话。','等到这个机会，我心里踏实多了。','您说到做到了。','能重新站到场上，我就能跟他们争。'])+'”';
 if(kind==='失约')return who+'等到约定的最后一轮，仍然没有上场。“'+pick(['我等的不是一句下次。','下一次您这么说，我还能当真吗？','我以为我们说好了。','您当时说有机会，我一直记着。'])+'”';
 if(kind==='支持'){
  if(v.raise)return '董事会接受了建议，'+who+'的周薪上调了'+(v.raise/10).toFixed(1)+'万。';
  if(v.until)return who+'拿到了续约合同，留队至第'+v.until+'季。';
  return who+'得到了教练的支持。'+({友情:'他愿意再谈谈老队友离开的事。',争冠:'两人对争冠的目标有了共识。',收入:'薪资方案仍未落实。'}[topic]||'');
 }
 if(kind==='婉拒')return who+'没能就'+({友情:'队友离开后的安排',出场:'上场机会',发展:'比赛锻炼',争冠:'争冠目标',尊重:'队内位置',续约:'续约',收入:'薪资'}[topic])+'得到想要的答复。';
 throw Error(kind);
}

export function writeStories({players,events,ids,league,seed}){
 const clocks=[],cache=new Map(),talks=[],other=[],all=[],owners=new Map(),personRepeat=[],topicRepeat=[],inClub=[],recent=[],raw=[],rawBefore=[],evidence=[];
 const normalize=(e,text)=>{
  for(const word of [e.who,e.listener,e.peer,e.opponent].filter(Boolean).sort((a,b)=>b.length-a.length))text=text.replaceAll(word,'某');
  return text.replace(/\d+(\.\d+)?/g,'N');
 };
 for(const [i,v] of events.entries()){
  const start=performance.now(),pool=cache.get(v.uid)||[];
  const actor=players[v.uid],season=actor.career.find(a=>a.year===v.year);
  assert(season&&season.club===v.club);
  if(v.kind==='交涉'&&v.topic==='出场')assert(v.played>=0&&v.played<4);
  if(v.origin!=null){
   const q=events[v.origin];
   assert(q.year===v.year&&q.r+q.wait===v.r);
   assert(v.kind==='质疑'||q.uid===v.uid);
   if(v.kind==='兑现'||v.kind==='失约')assert(q.offer==='promise'&&(v.kind==='兑现')===(v.games>0));
  }
  for(let attempt=0;attempt<6;attempt++){
   const text=compose(v,i,events,seed,attempt);
   if(text.includes('undefined')||text.includes('NaN'))throw Error(text);
   v.text=text;
   if(!attempt&&v.kind==='交涉')rawBefore.push(normalize(v,text));
   if(!pool.includes(text))break;
  }
  cache.set(v.uid,[...pool.slice(-11),v.text]);
  clocks.push(performance.now()-start);
  const norm=normalize(v,v.text);
  all.push(norm);
  if(v.kind==='交涉'){
   const end=v.text.split('”')[0].split(/[。？]/).filter(Boolean).at(-1);
   if(pool.includes(v.text))personRepeat.push(i);
   talks.push(norm);raw.push(v.text);
   const prior=owners.get(v.uid)||[];
   if(prior.some(e=>e.topic===v.topic))topicRepeat.push(i);
   prior.push(v);owners.set(v.uid,prior);
   if(!v.c)inClub.push({norm,end,topic:v.topic,year:v.year,uid:v.uid,text:v.text,i});
  }else other.push(norm);
 }
 const severity=Object.values(players).map(p=>p.mem.filter(i=>events[i].kind==='交涉').length);
 const qs=events.filter(e=>e.kind==='交涉');
 const byTopic=counts(qs.map(v=>v.topic));
 const talkers=Object.values(players).filter(p=>p.mem.some(i=>events[i].kind==='交涉'));
 const normal=Object.values(players).filter(p=>p.career.length>=5);
 const freq=leader(inClub.map(x=>x.end),4);
 const example=inClub.filter(x=>x.end===freq[0]?.[0]).slice(0,3);
 const sameType=leader(inClub.map(x=>x.uid+'/'+x.topic),3);
 console.log('EXAMPLE',JSON.stringify({freq,example,sameType}));
 clocks.sort((a,b)=>a-b);
 return {wordMs:clocks.reduce((a,b)=>a+b,0),p95Word:clocks[Math.floor(.95*clocks.length)],talkRaw:ratio(raw),normBefore:ratio(rawBefore),talkNormalized:ratio(talks),othersNormalized:ratio(other),every:ratio(all),humanRaw:ratio(inClub.map(t=>t.text)),humanNorm:ratio(inClub.map(t=>t.norm)),humanEnds:ratio(inClub.map(t=>t.end)),humanSubjects:counts(inClub.map(t=>t.topic)),humanKinds:counts(events.filter(v=>v.c===0).map(v=>v.kind)),humanTop:leader(inClub.map(t=>t.norm),2),topics:byTopic,personRepeat:personRepeat.length,topicRepeat:topicRepeat.length,active:Object.keys(players).length,silent5:normal.filter(p=>!owners.has(p.id)).length,total5:normal.length,speakers:talkers.length,back:leader(other,5),maxPerPerson:Math.max(...severity)};
}
