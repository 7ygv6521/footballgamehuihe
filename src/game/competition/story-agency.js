// A player can volunteer only from a shared, resolved experience. A new
// story holds the original ID, never a synthetic biography or a debt balance.
export function volunteers(L,club,year,kind,lead,eligible,rel){
 if(!['机会','低谷','交棒','公益','身体'].includes(kind))return;
 const past=L.history.slice(-100).filter(e=>e.c===club&&year-e.year<=3);
 const spent=new Set(past.map(e=>e.support?.source));
 const routes=L.history.filter(e=>e.c===club&&e.support&&year-e.year<10).map(e=>e.support.route);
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
   if(!e.actions?.[1]||e.actions?.[1]==='rest:delegate'||e.actions?.[1]==='rest:involve'){
    e.actions??=[null,null,null];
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

// Derive a second person's stake from *observed* appearances. No plan, result
// forecast or future lineup is available here. Each stake has a different cost.
export function interest(L,club,year,k,a,eligible,rel,same){
 if(!['身体','机会','低谷','交棒'].includes(k))return;
 const past=L.history.filter(v=>v.c===club&&year-v.year<10);
 const has=t=>past.some(e=>e.stake?.type===t);
 const count=h=>h.last.filter(r=>r.g).length,A=L.H[a];
 const table=[];
 for(const {id:b} of eligible){
  const B=L.H[b],p=L.people[b];if(!B||!p||p.out||p.rest||p.chance||a===b)continue;
  const tie=rel(a,b),near=same(a,b),pb=count(B),pa=count(A);
  const add=(type,v)=>{if(v>0&&!has(type))table.push({type,b,v,pa,pb})};
  if(k==='身体'&&near&&B.last.length===5&&pb<=1)
   add('replace',A.streak-pb+p.aim);
  if(k==='机会'&&near&&B.last.length===5&&pb>=4){
   if(tie>0||p.care>0&&tie===0)add('share',pb+tie+p.care);
   if(tie<=0||p.firm>0)add('compete',pb-tie+p.firm);
  }
  if(k==='交棒'&&B.now.played>A.now.played)add('reverse',B.now.played-A.now.played+p.direct+1);
  if(k==='低谷'&&B.latest===A.latest&&B.prevGoals>0&&tie>=0)add('swap',B.prevGoals+tie+p.care+2);
  if(k==='低谷'&&near&&B.dry>=4&&tie>=0)add('duo',B.dry+tie+p.care);
 }
 return table.sort((p,q)=>q.v-p.v)[0];
}
export function raise(e,L,z){
 const {a,b}=e,x=L.people[a].name,y=L.people[b].name;
 const A=L.H[a],B=L.H[b],{type,pa,pb}=z;
 const say=(p,t)=>p+'：“'+t+'”';
 const base=e.lines[0],slot=(i,id,label)=>{e.actions??=[null,null,null];e.actions[i]='stake:'+id;e.choices[i]=label};
 e.stake={type,pa,pb};
 const appearances=n=>n?'踢了'+n+'场':'一场没踢';
 if(type==='replace'){
  e.title='谁替他跑';
  e.lines=[base,'同位置的'+y+'最近五场有资格上的比赛，'+appearances(pb)+'。',say(y,'最后一组我来吧。下场要轮换，您先看看我。'),say(x,'我就知道，他想替的可不止这一组。')];
  slot(0,'test','让'+y+'接替最后一组，不保证出场');
  slot(1,'rest','两人都做恢复，不借今天选人');
  slot(2,'call','先听队医意见，再问本人愿不愿换');
 }else if(type==='compete'||type==='share'){
  e.title=type==='compete'?'如果换我下来':'把位置让出来？';
  e.lines=['两人踢同一位置。最近各自有资格上的五场比赛，'+x+appearances(pa)+'，'+y+appearances(pb)+'。',
   say(x,'我想知道，下一次机会得等多久？'),say(y,type==='compete'?'您要是已经答应他了，能不能也让我知道？':'要不我陪他练一组？先说好，我没答应把位置让出来。')];
  e.actions=[null,null,null];
  e.choices=['保证'+x+'下次有资格时出场，替补也算','保证'+x+'接下来两次有资格时至少出场一次',''];
  slot(2,type,type==='share'?'两人自愿合练，不许诺名额':'单独告诉两人各自的不足，不许诺出场');
  if(type==='compete'&&e.story.angle!=='weeks')slot(1,'public','当面说明两人都要竞争，不保证谁上场');
 }else if(type==='reverse'){
  e.title='今天谁教谁';
  e.lines=['这赛季，老将'+x+'出场'+A.now.played+'次，年轻的'+y+'出场'+B.now.played+'次。',say(x,'助教让我给他讲讲最近的比赛。'),say(y,'要不我先讲？您在场下看到的，可能跟我不一样。')];
  slot(0,'student','让年轻人先讲，老将挑一处补充');
  slot(1,'lead','让老将挑一段自己踢过的录像');
  if(!A.now.played)slot(1,'lead','让老将从场边视角复盘');
  slot(2,'notes','两人各自写下看法，由助教匿名对照');
 }else{
  const swap=type==='swap';
  e.title=swap?'进球的人来提问':'两个没进球的人';
  e.lines=[base,swap?y+'在这场进了'+B.prevGoals+'球。':y+'也已经连续'+B.dry+'次出场没进球。',
   say(y,swap?'能让我问他一个问题吗？换成他接那个球，他会直接打吗？':'我能跟他一起看吗？反正咱俩谁也笑话不了谁。')];
  slot(1,type,swap?'重看这次进球，先请没进球的人来讲':'一人挑一次射门，互相找问题');
  slot(2,'private','分别复盘，不让两人互相比较');
 }
}
export function handleStake({e,peer:B,person:A,coach,official,friends,chance,pair,trust,staff:U,L}){
 const id=e.policy.slice(6),x=A.name,y=B.name;
 const consent=()=>chance(.59+.09*trust-.05*A.firm);
 const partner=()=>chance(.6+.09*pair+.05*B.care-.04*B.firm);
 const join=(ok,t)=>{e.stake.together=ok;if(ok)friends(1);return t};
 if(e.k==='低谷')e.track=true;
 if(id==='rest'){official(1);if(B.aim>0)friends(-1);return '两人都改做恢复。'+y+'把刚穿上的训练背心又脱了。'}
 if(id==='test'||id==='call'){
  if(id==='call'&&!chance(.55+.06*U.care)){official(1);return '队医叫停了这组对抗。两人一起去做拉伸。'}
  if(!consent()){if(chance(.25+.03*(L.H[e.a].streak-8)))A.rest=1;
   coach(-1);return x+'不想退出，咬牙跟完了训练。'+(A.rest?'队医建议下场少用他。':'')}
  return join(true,y+'顶上去，'+x+'在场边给他指位置。助教记下了这次试训，没有承诺名额。');
 }
 if(id==='private'){const yes=consent();coach(yes?1:-1);return yes?x+'看完自己的录像，把遥控器留给了'+y+'。':x+'嫌单独看更像挨批，没坐到最后。'}
 if(id==='notes'){const yes=partner();official(yes?1:-1);return yes?'两张纸都画了同一个空当。助教把名字盖住，两人还是认出了对方的字。':y+'交了白卷。他想当面演示，不想写作业。'}
 if(id==='lead'){const yes=consent();coach(yes?1:-1);return yes?x+'把画面停在丢球权之前，问'+y+'会怎么传。':x+'把笔递还给助教，说今天只想听。'}
 if(id==='public'||id==='compete'){
  const yes=consent();coach(yes?1:-1);
  if(id==='public'&&!partner()){friends(-1);return y+'不愿当着队友的面谈谁该上。两人分开走了。'}
  return yes?x+'记下了竞争要求。两个人都没得到上场保证。':x+'只想知道自己还得等几场，没等到答案。';
 }
 if(!partner())return join(false,y+'临时改了主意，想自己准备下一场。');
 if(!consent()){coach(-1);return join(false,x+'不想让队友来教自己。两人各自准备。')}
 return join(true,({
  share:y+'把自己的跑位画给'+x+'。画到最后一个箭头，两个人都抢着当接球的那个。',
  student:y+'刚把录像点开，'+x+'就举手。助教说：“您先把手放下，他还没按播放。”',
  swap:x+'说他会再停一下。'+y+'笑了：“我也想停，没停住。”',
  duo:'两人各挑了一段录像。'+x+'刚想说对方起脚太慢，发现助教放的是自己那段。'
 })[id]);
}

// Carry an agreement forward only when both players consent. It limits
// decisions for this pair, never for every other player in the club.
export function boundary(parent,e,L){
 const scope=parent.family==='object'?'property':parent.family==='forecast'?'prediction':parent.k==='采访'?'quote':null;
 if(!scope)return;
 const x=L.people[e.a].name,y=L.people[e.b].name;
 const why=scope==='quote'?x+'受访时那句“'+parent.clip.cut+'”只播了一半，'+y+'还在生气。':
 scope==='prediction'?y+'拿'+x+'的比赛表现打赌，两人后来闹翻了。':
 ({flip:y+'没问过'+x+'，就把东西挂上了二手平台。',loan:y+'没问'+x+'就把东西借了出去。',public:y+'擅自把'+x+'的东西借给俱乐部抽奖。',hide:y+'藏起了'+x+'的东西。',fake:y+'拿'+x+'的东西开了个假抽奖。',replica:y+'把照片做成了贴纸，和'+x+'闹翻了。',rights:'两人为了拍开箱视频的事吵了起来。',customs:'两人为捐赠品的归属吵了一架。'})[parent.audit?.mode]||'两人为物品的使用权吵了一架。';
 e.lines[0]='上次闹翻是因为「'+parent.title+'」。'+why;
 const proposals={property:['以后两人都不能替对方处置物品','各自保管自己的东西，谁也不能替对方外借、出售或抽奖。'],prediction:['双方约定不再拿彼此的表现打赌','以后谁也不拿对方的表现打赌。'],quote:['两人约好，采访里不再点对方的名','两人以后接受采访都避开对方的名字。']};
 e.terms={scope,rule:proposals[scope][1]};
 e.choices[0]=proposals[scope][0]+'，两人同意才算';
}
export const boundPair=(history,c,a,b,scope)=>history.some(v=>v.c===c&&v.agreed===scope&&
 ((v.a===a&&v.b===b)||(v.a===b&&v.b===a)));
