// A player can volunteer only from a shared, resolved experience. A new
// story holds the original ID, never a synthetic biography or a debt balance.
export function volunteers(L,club,year,kind,lead,eligible,rel){
 if(!['机会','低谷','交棒','公益','身体'].includes(kind))return;
 const past=L.history.slice(-100).filter(e=>e.c===club&&year-e.year<=3);
 const spent=new Set(past.map(e=>e.support?.source));
 const routes=past.filter(e=>e.support&&year-e.year<3).map(e=>e.support.route);
 const actions=[];
 const add=(route,e,b,strength)=>{
  const candidate=eligible.find(p=>p.id===b);
  if(!candidate||b===lead||routes.includes(route)||spent.has(e.id)||rel(lead,b)<0)return;
  const person=L.people[b];
  if(!person||person.chance||person.out||person.rest)return;
  const interest=strength+rel(lead,b)*2+person.care+(year===e.year?1:0);
  if(interest>0)actions.push({b,source:e.id,route,interest});
 };
 for(const e of past){
  const successful=e.effects?.some(x=>x.now>x.was&&[x.a,x.b].includes(e.a)&&[x.a,x.b].includes(e.b));
  if(kind==='机会'&&e.k==='机会'&&e.checks?.length&&e.checks.some(t=>t[1]))
   add('bench',e,e.a,2);
  if(kind==='低谷'&&e.k==='低谷'&&e.scored>0)
   add('finish',e,e.a,2);
  if(kind==='交棒'&&e.k==='机会'&&e.checks?.length&&!e.checks.some(t=>t[1]))add('doubt',e,e.a,3);
  if(kind==='公益'&&e.k==='公益'&&e.result&&!e.policy&&e.j!==2&&e.effects.some(t=>t.now<t.was&&[t.a,t.b].includes(e.b)))add('stage',e,e.b,2);
  if(!successful||![e.a,e.b].includes(lead))continue;
  const other=e.a===lead?e.b:e.a;
  if(kind==='身体'&&L.H[other]?.streak<8&&['交棒','低谷','机会'].includes(e.k))add('cover',e,other,3);
  if(kind==='公益'&&['交棒','低谷','闪光'].includes(e.k))add('guest',e,other,3);
 }
 return actions.sort((a,b)=>b.interest-a.interest||b.source-a.source)[0];
}

export function supportScene(e,L,v){
 const {a,b}=e,x=L.people[a].name,y=L.people[b].name;
 const original=L.history[v.source-1];
 const when=original.year===e.year?'本赛季':'第'+original.year+'季';
 const {route,source}=v;
 e.support={route,source};
 const say=(p,t)=>p+'：“'+t+'”';
 const relevant=e.lines[0];
 let slot=1,opt;
 switch(route){
  case 'bench':
   e.title='替补席上的过来人';
   e.lines=[when+'，'+y+'也找你要过上场机会。后来你兑现了。',say(x,'最近五场能上的比赛，我'+(e.facts.games?'只踢了'+e.facts.games+'场':'一场也没踢')+'。您还会用我吗？'),say(y,'先别急着要保证。我那次上场前，连该站哪边都没问。')];
   opt='让两人一起准备替补任务，不保证出场';slot=2;break;
  case 'finish':
   e.title='先别看进球集锦';
   e.lines=[relevant,when+'，'+y+'找你谈过进球荒，下次出场就进了球。',say(y,'我的录像还在。要看我进的，还是那几个踢飞的？')];
   opt='让他俩各挑一次没进的球，对着看';break;
  case 'doubt':
   e.title='谁来带这堂课';
   e.lines=[when+'你答应让'+y+'上场，没能兑现。',say(x,'今天我带他练一组吧。'),say(y,'练完还是坐替补席？这次我想自己挑练什么。')];
   opt='让年轻人出题，老队员陪练';break;
  case 'stage':
   e.title='这回谁拿话筒';
   e.lines=[when+'参加「'+original.item+'」时，'+y+'临时怯场。',e.lines[0],say(y,'这回让我试着问问题吧。上回我站了半天，台下比我还紧张。')];
   opt='让'+y+'提问，'+x+'回答';break;
  case 'guest':
   e.lines=[e.lines[0],when+'的「'+original.title+'」之后，'+x+'和'+y+'走得更近了。',say(y,'这次能不能把话筒留给台下？我来收问题，他来答。')];
   opt='把时间留给现场提问，两人可以跳过私事';break;
  case 'cover':
   e.lines=[relevant,when+'的「'+original.title+'」让'+x+'和'+y+'熟了起来。',say(y,'我看他最后一组都快走不动了。要不我替他？'),say(x,'教练，少跑一组，下场也少踢一场吗？')];
   opt='先问队医，允许才由'+y+'接替最后一组';slot=0;
   if(e.actions?.[1]==='rest:delegate'||e.actions?.[1]==='rest:involve'){
    e.choices[1]='让他自己定训练量，可能逞强';e.actions[1]='rest:self';
   }
   break;
  default:throw Error('Unknown context');
 }
 e.actions??=[null,null,null];
 e.actions[slot]='support:'+route;e.choices[slot]=opt;
 // Preserve both promises for a returning substitute.
 if(route==='bench'){
  e.actions[0]=e.actions[1]=null;
  e.choices[0]='承诺下次有资格参赛时让他出场';
  e.choices[1]='承诺接下来两次有资格参赛时至少出场一次';
 }
 return e;
}
export function supportReply(ctx){
 const {e,coach,friends,official,trust,pair,person:A,peer:B,staff:U,chance,L}=ctx;
 const {route}=e.support;
 const x=A.name,y=B.name;
 const willing=chance(.66+.09*pair+.05*trust+.04*B.care-.06*A.firm);
 const result=(agreed,t)=>{e.support.accepted=agreed;if(agreed)friends(1);return t};
 if(route==='cover'){
  const safe=L.H[e.b]?.streak<8&&chance(.68+.06*U.care);
  if(!safe){official(1);return result(false,'队医看了两个人的出场记录，把两人的最后一组都划掉了。')}
  if(!willing){coach(-1);return result(false,x+'怕影响出场，坚持自己练完。')}
  return result(true,y+'接过背心，'+x+'在场边帮他计时。');
 }
 if(route==='stage'||route==='guest'){
  if(!willing){official(-1);return result(false,y+'临时改了主意。两人留下签名，主持人接过了话筒。')}
  official(1);
  return result(true,route==='stage'?y+'问了第一个问题就忘了看提词卡。'+x+'举起卡片：“下一题是问我的，你别自己答了。”':x+'跳过了一个问题。'+y+'看了一眼：“谁写的‘你俩谁坐替补席比较合适’？”');
 }
 if(route==='finish')e.track=true;
 if(!willing){
  if(route==='doubt')coach(-1);
  return result(false,route==='finish'?x+'把自己的录像收了回去。他想等下场踢完再看。':route==='doubt'?y+'问能不能先把上次失约的事说清楚。':x+'没接战术板。他想听你亲口说什么时候能上。');
 }
 if(route==='doubt')coach(1);
 return result(true,route==='finish'?x+'停在射门前一秒。'+y+'指着画面说：“我上回也没看见右边还有个人。”':route==='doubt'?y+'让'+x+'扮演最难缠的对手。练完他去找助教，把这一段录像要走了。':x+'和'+y+'一人画了张替补上场后的跑位图。两张图叠在一起，跑的是同一个点。两人又商量了一遍。');
}
