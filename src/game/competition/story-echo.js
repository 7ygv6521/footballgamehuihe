// Revisit only when a new, independently recorded fact answers an old question.
// At most once per source and with a different dramatic turn each time.
export function nextBeat(L,F,b,d,draw){
 const q=F.schedule,game=b.games?.at(-1);
 if(!game||q.road||!q.before||game.date!==q.before.day||d-game.date>5||d<=game.date||!(q.training||q.recovery||q.free))return;
 const recent=L.history.slice(-60).filter(e=>e.c===F.team);
 const past=recent.filter(v=>v.origin);
 if(past.filter(v=>v.year===F.y).length>=2||past.some(v=>v.year===F.y&&d-v.day<30))return;
 const pool=[],op=F.clubs[game.op],prev=b.games.slice(0,-1);
 const say=(id,text)=>({id,text});
 for(const e of recent){
  const a=e.a,z=e.b,lag=(F.y-e.year)*130+game.date-e.day;
  if(!z||!F.present.includes(a)||!F.present.includes(z)||a===z||lag<4||lag>125||(past.some(v=>v.origin===e.id)||recent.some(v=>v.thread?.id===e.id)))continue;
  const row=game.lineup.find(v=>v[0]===a),mate=game.lineup.find(v=>v[0]===z);
  const x=F.people[a].name,y=F.people[z].name,A=F.people[a],B=F.people[z];
  const after=prev.filter(g=>e.year!==F.y||g.date>e.day);
  const P=t=>say(a,t),Q=t=>say(z,t);
  const score=game.gf+'比'+game.ga;
  const add=(id,yes,title,recall,...lines)=>{
   if(!yes||L.history.some(o=>o.origin&&o.key==='reply/'+id))return;
   pool.push({a,b:z,origin:e.id,title,recall,lines,key:'reply/'+id,score:draw([F.seed,F.y,d,e.id,id].join('/'))+.1*F.rel(a,z)});
  };
  if(!row||e.year!==F.y)continue;
  const [,goals,assists]=row;
  const promised=e.k==='机会'&&e.track&&e.checks?.length;
  const missed=promised&&!e.checks.some(t=>t[1]);
  if(missed&&(!e.followDay||e.year===F.y&&e.followDay>=game.date))continue;
  if(missed&&e.year===F.y&&!after.some(g=>g.lineup.some(v=>v[0]===a))){
   add('late',goals||assists,'等来的机会','上回你答应让'+x+'上场，后来没兑现。',
     '这次对'+op+'，'+x+'终于上了，'+(goals?'进了'+goals+'球。':'送出'+assists+'次助攻。'),
     Q('今天这场还算上次的吗？'),P(A.firm>0?'这是今天的。上回那场我还记着呢。':'先别问教练。问问他下场还用不用我。'));
  }
  if(e.k==='低谷'&&e.track){
   const before=after.filter(g=>g.lineup.some(v=>v[0]===a));
   if(e.year===F.y&&!before.some(g=>g.lineup.find(v=>v[0]===a)?.[1])){
    const setup=x+'找你谈进球荒时，已经连续'+e.story.dry+'次出场没进球。';
    add('finally',goals&&before.length,'这次留着原声',setup,'对'+op+'，'+x+'打破了进球荒。'+y+'帮他把进球视频剪了出来。',P('怎么只有画面？'),Q('你自己听听，我喊得都破音了。'));
    add('switch',!goals&&assists&&mate?.[1],'先替别人高兴',setup,'对'+op+'，'+x+'还是没进球，但送出了助攻。'+y+'进了球。',Q('你进球时想怎么庆祝？'),P('本来想滑跪。刚才看你进了，我已经滑过了。'));
   }
  }
  if(e.k==='续约'&&e.year===F.y&&!e.review){
   const debut=!after.some(g=>g.lineup.some(v=>v[0]===a));
   add('renew',debut&&goals,'合同里的小字',x+'刚刚和球队按原薪续约一年。','续约后第一次出场，'+x+'就攻破了'+op+'的球门。',Q('后悔了吧？再晚两天签。'),P(A.aim>0?'别说了，经纪人刚给我发了三个问号。':'我想着今天能安心踢球，没想着明天再谈价。'));
  }
  if(e.support?.accepted&&e.support.route==='bench'&&!after.some(g=>g.lineup.some(v=>v[0]===a))){
   add('board',goals||assists,'两张跑位图',x+'上次没拿到出场保证，跟'+y+'重新分了跑位。',
    '对'+op+'，'+x+(goals?'进了球。':'送出了助攻。'),Q('你跑的是谁画的路线？'),P('你那张。你签个名，我怕下次又分不清。'));
  }
  if(e.feedback&&!after.some(g=>g.lineup.some(v=>v[0]===a))){
   add('mark',goals||assists,'又看了一遍',x+'上回找你要上场机会。你没许诺，陪他看了跑位录像。',
    '对'+op+'，'+x+(goals?'进了球。':'送出了助攻。'),P('今天能再陪我看一次吗？'),Q('又跑错了？'),P('没，这回我想看教练的表情。'));
  }
  if(e.together&&mate&&!after.some(g=>[a,z].every(id=>g.lineup.some(v=>v[0]===id)))){
   add('partners',true,'新搭档',F.people[e.absent]?.name?F.people[e.absent].name+'离队后，你让'+x+'和'+y+'试着一起准备比赛。':'老队友离开后，'+x+'和'+y+'开始一起准备比赛。',
    '对'+op+'，两人终于一起上场了。',P('我一喊名字他就跑。'),Q('下场能喊对吗？'));
  }
  if(e.k==='闪光'&&!e.policy&&e.j>0&&mate&&mate[1]&&e.effects.some(t=>t.now>t.was)){
   add('reverse',!after.some(g=>g.lineup.find(t=>t[0]===z)?.[1]),'换你来回答',e.j===1?x+'进球后，曾和'+y+'一起接受采访。':x+'进球后，曾在队报上感谢'+y+'。',
    '这次对'+op+'，进球的是'+y+'。记者拦住了他。',Q('先等一下。'),P('我去给你拿毛巾？'),Q('过来。上回你帮我上了队报，这回换我。'));
  }
  if(e.k==='身体'&&e.policy==='rest:self'&&e.load==='light'&&!after.length){
   add('fresh',assists||goals,'留了一点力气','连着踢了好几场，'+x+'上回自己要求少练一组。',
     '对'+op+'，'+x+(goals?'进了'+goals+'球。':'有'+assists+'次助攻。'),Q('把你那套训练计划发给我。'),P('我那天是怎么练的，你也看见了。'),Q('看见了。我是想知道你怎么跟教练说的。'));
  }
  if(e.k==='机会'&&e.policy==='chance:peer'&&e.effects.some(t=>t.now>t.was)&&!after.some(g=>g.lineup.some(v=>v[0]===a))){
   add('swap',!mate,'教完以后',x+'想多踢几场，你请同位置的'+y+'教他跑位。',
    '这次对'+op+'，'+x+'上了，'+y+'没上。',P('下次能不能再教我一招？'),Q(B.firm>0?'先教教我怎么把位置要回来。':'可以。你先帮我把下场的录像要来。'));
  }
  if(e.k==='破冰'&&mate&&!after.some(g=>[a,z].every(i=>g.lineup.some(v=>v[0]===i)))){
   const bad=F.rel(a,z)<0;
   add('truce',goals&&mate[2]||assists&&mate[1],'他俩又说话了',x+'和'+y+'之前闹翻了，你选了“'+e.answer+'”。',
     '对'+op+'，两人一起上场。'+(goals?x:y)+'进了球，'+(goals?y:x)+'也有助攻。',
     P('下场你还往那边跑吗？'),Q(bad?'场上的事可以谈。场下的事，等我想好了再说。':'你传我就跑。'));
  }
 }
 const best=pool.sort((x,y)=>y.score-x.score)[0];
 if(!best)return;
 const {score,...e}=best;
 return {...e,family:'short',date:d,stamp:'第'+F.y+'季 · '+q.kind,fixture:F.clubs[F.team],choices:[],effects0:[],audit:{mode:'squad',base:e.title,fixtureDay:game.date}};
}
