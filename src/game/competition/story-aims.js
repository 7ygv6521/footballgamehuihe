// These targets belong to players. They never change selection or constitute
// an additional promise by the coach. Count only fixtures the player could play.
export function startAim(e,L,s){
 const A=L.people[e.a];
 if(!A||e.c!==L.focus||e.day>95||e.year!==s.season)return;
 const history=L.history.slice(-80).filter(v=>v.aimLog&&v.c===e.c);
 if(history.some(v=>v.a===e.a&&e.year-v.year<2))return;
 const type=e.k==='机会'?'place':e.k==='低谷'?(e.assistReview?'involve':'finish'):null;
 if(!type||history.some(v=>v.aimLog.type===type&&v.year===e.year))return;
 const target=type==='place'?2:1,span=type==='place'?5:3;
 const label=type==='place'?'接下来有资格上的五场里，至少踢两场':type==='involve'?'接下来有资格上的三场里，至少进一球或送出一次助攻':'接下来有资格上的三场里，至少进一球';
 e.aimLog={type,target,span,label,checks:[]};
 (L.aims??=[]).push(e.id);
}
export function checkAims(L,s,c,f,day){
 if(!L.aims?.length)return;
 L.aims=L.aims.filter(id=>{
  const e=L.history[id-1],g=e?.aimLog;
  if(!g||g.status||e.year!==s.season||e.c!==c)return false;
  if(!s.world.clubs[c].shirts.includes(e.a)){g.status='left';g.note='球员已离队。';return false}
  if(e.day>=day||!L.elig?.[e.a]||g.checks.some(r=>r.id===f.id))return true;
  const line=f.lineups[c].find(r=>r[0]===e.a);
  const hit=!!line&&(g.type==='place'||line[1]>0||g.type==='involve'&&line[2]>0);
  g.checks.push({id:f.id,day,played:!!line,hit});
  const got=g.checks.filter(r=>r.hit).length;
  if(got<g.target&&g.checks.length<g.span)return true;
  g.status=got>=g.target?'met':'missed';g.day=day;
  const played=g.checks.filter(r=>r.played).length;
  g.note=g.type==='place'?'有资格上场的前'+g.checks.length+'场里，实际出场'+played+'次。':
   '有资格上场的前'+g.checks.length+'场里，出场'+played+'次，'+(hit?(line[1]?'进了球。':'送出了助攻。'):g.type==='finish'?'没进球。':'没有进球或助攻。');
  return false;
 });
}
export function finishAims(L){
 for(const id of L.aims||[]){
  const g=L.history[id-1]?.aimLog;
  if(g&&!g.status){g.status='ended';g.note='赛季结束，可参赛场次不足。'}
 }
 L.aims=[];
}
// Produce a development only if the personal aim was settled on the pitch.
// The player's proposal depends on what the coach promised, who actually played
// and the player's temperament. Showing the proposal cannot force team selection.
export function nextIntent(L,F,day,draw,heavy){
 const q=F.schedule;
 if(q.road||q.free||!(q.training||q.recovery))return;
 const prior=L.history.filter(v=>v.c===F.team&&F.y-v.year<10);
 const posts=prior.filter(v=>v.thread);
 if(posts.some(v=>v.year===F.y&&day-v.day<24))return;
 const has=id=>posts.some(v=>v.thread.reason===id);
 const choices=[];
 for(const e of prior.slice(-36)){
  const g=e.aimLog,{a,b}=e;
  if(e.year!==F.y||!g?.day||g.day>=day||day-g.day>18||!F.present.includes(a)||!F.present.includes(b)||a===b)continue;
  if(prior.some(v=>v.thread?.id===e.id||v.origin===e.id)||L.open.includes(e.id))continue;
  const A=F.people[a],B=F.people[b],pair=F.rel(a,b);
  const acted=g.checks.filter(c=>c.played).length,place=g.type==='place',met=g.status==='met';
  const kept=!!e.checks?.some(t=>t[1]);
  const personal=e.effects.some(t=>[t.a,t.b].includes(b)&&t.now>t.was);
  const want=(reason,fit)=>{if(!has(reason)&&fit>0)choices.push({e,reason,score:fit+draw(F.seed+'/'+e.id+'/'+reason)+.02*(day-g.day)})};
  if(place){
   if(!met&&kept)want('one',5+A.firm);
   if(!met&&!e.track&&acted===0)want('extra',4+A.duty);
   if(met&&F.record[b]?.last.slice(-3).length===3&&F.record[b].last.slice(-3).every(r=>!r.g))want('bench',6+B.firm);
   if(met&&!e.track)want('earned',3+A.direct);
   if(met&&kept&&pair>=0)want('chart',3+B.care);
  }else{
   if(met&&g.type==='involve'&&!e.scored&&g.checks.length===1)want('assist',6);
   if(met&&g.type==='finish'&&g.checks.length>1&&!e.scored)want('later',4+A.direct);
   if(met&&g.type==='finish'&&personal&&['dry:assist','stake:duo','stake:swap','support:finish'].includes(e.policy))want('credit',5+B.care);
   if(!met&&acted>=2)want('change',4+A.firm);
   if(!met&&acted===0)want('absent',4+A.direct);
  }
 }
 const candidate=choices.sort((a,b)=>b.score-a.score)[0];
 if(!candidate)return;
 const {e,reason}=candidate,{a,b}=e,g=e.aimLog;
 const A=F.people[a],B=F.people[b],x=A.name,y=B.name,op=F.assistant;
 const P=text=>({id:a,text}),Q=text=>({id:b,text});
 const lines=[],opts=[];
 const option=(code,text)=>opts.push({code,text,result:''});
 let title;
 switch(reason){
  case 'one':
   title='说好的那一场';
   lines.push('你答应给'+x+'一次机会，也兑现了。后面几场他没再上。',P('我知道您没食言。我想问，我哪儿没踢好？'));
   if(!heavy){
    option('coach','你亲自陪他复盘那次出场');
    option('compare','让他自己挑片段，和'+y+'对照');
   }else lines.push(Q('看那场录像？我手头有。'));
   break;
  case 'extra':
   title='替补席也有作业';
   lines.push(x+'又等了五场，一次也没上。他给助教交了五份对手报告。',Q('你这是要抢我的位置，还是抢助教的位置？'),P('助教好歹每场都能来。'));
   break;
  case 'bench':
   title='这回换他来问';
   lines.push(x+'争取到了出场机会。同位置的'+y+'最近三场有资格上，却一场没踢。',Q('他上次来找您，说了哪句话？我照着说一遍。'));
   if(!heavy){option('alone','跟'+y+'单独谈，不透露队友的谈话');option('pair','征求两人同意，一起谈轮换标准')}
   break;
  case 'earned':
   title='没要来的保证';
   lines.push('你当时没许诺。'+x+'在随后的五场之内踢上了两场。',Q('还去教练办公室吗？'),P('去。上次没敢问，这次想看看我哪儿踢得好。'));
   break;
  case 'chart':
   title='两个人的出场表';
   lines.push(x+'原来只求上一次，后来五场之内踢上了两场。',Q('你把我的出场也记下了？'),P('当然。下回教练说要轮换，我得知道轮到谁了。'));
   break;
  case 'assist':
   title='这球算谁的';
   lines.push('你答应复盘时也算助攻。'+x+'下次出场没进球，倒是送出了助攻。',P('今天这张统计表我能拍照吗？'),Q('你又没进。'),P('所以趁教练还没改口。'));
   break;
  case 'later':
   title='多留了几秒';
   lines.push(x+'找你聊过进球荒。后来总算进了。',P('录像别停。'),Q('球都进了。'),P('我想看看自己跑了几步才想起要庆祝。'));
   break;
  case 'credit':
   title='这球怎么谢';
   lines.push('之前'+y+'陪'+x+'一起找过问题。'+x+'这回想把他也写进赛后手记。',Q(B.direct<0?'把名字删了。我不想上队报。':'我能自己写一句吗？'));
   break;
  case 'absent':
   title='没有新录像';
   lines.push('谈过进球荒以后，'+x+'连着三场能上却没上。',Q('怎么还在看上回那场？'),P('没新的。'));
   break;
  case 'change':
   title='把球传出去算不算';
   lines.push('你和'+x+'谈过进球荒。他接下来三场能上，实际踢了'+g.checks.filter(t=>t.played).length+'场，还是没进。',P('下次先看我给队友做了几次球，行吗？'));
   if(!heavy&&g.type!=='involve'){option('pass','下次出场后，单独看助攻');option('shot','照旧先看进球')}
   else lines.push(Q('先把我跑空了的那几次剪掉。'));
   break;
 }
 return {a,b,title,lines,choices:opts,key:'intent/'+reason,family:'short',date:day,stamp:'第'+F.y+'季 · '+q.kind,
  fixture:F.clubs[F.team],thread:{id:e.id,reason},audit:{mode:'squad',base:title},effects0:[]};
}

export function replyIntent(s,e,code,draw,change){
 const L=s.life,{a,b,c,coach}=e;
 const A=L.people[a],B=L.people[b],x=A.name,y=B.name;
 const accepts=(p,i)=>draw([s.world.seed,e.id,code,i].join('/'))<.63+.07*p.care-.06*p.firm;
 const answer=(who,ok)=>change(L,s,e,who,coach,ok?1:-1);
 e.thread.answer=code;
 if(code==='pass'||code==='shot'){
  e.track=true;e.scout=code;
  L.open.push(e.id);
  return code==='pass'?'助教会单独记录'+x+'下次出场的助攻。':'你和'+x+'约好下次出场后再看进球。';
 }
 if(code==='coach'||code==='alone'){
  const who=code==='coach'?a:b,yes=accepts(L.people[who],who);
  answer(who,yes);
  return code==='coach'?yes?x+'把自己最犹豫的一次接球倒回去看了三遍。':x+'只想知道下次什么时候上，没留下看录像。':yes?y+'接受了你的解释，没再追问队友说过什么。':y+'还是觉得你有事瞒着他。';
 }
 const lead=accepts(A,a),other=accepts(B,b);
 if(!lead||!other){
  const who=!lead?a:b;
  return L.people[who].name+'想单独谈。你没有把两人叫到一起。';
 }
 change(L,s,e,a,b,1);
 return code==='compare'?x+'挑了自己丢球的片段。'+y+'按下暂停：“先别怪自己，这会儿我应该过来接你。”':'两人听完轮换标准，一起去找助教要最近的比赛记录。谁都没拿到出场保证。';
}
