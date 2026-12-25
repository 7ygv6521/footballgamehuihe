// Persist the offered actions, not a lookup based on the next day's roster.
// An absent slot uses the original handler (also true of previously saved scenes).
export function optionsFor(e,L,s,h){
 const {k,a,b,coach:m,c}=e;
 const A=L.people[a],B=L.people[b],x=A.name,y=B.name;
 const recent=L.history.slice(-80).filter(v=>v.k===k&&v.c===c);
 const used=code=>recent.slice(-2).some(v=>v.actions?.includes(code));
 const candidates=[];
 function offer(slot,code,text,test,fit){
  if(test)candidates.push({slot,code,text,score:fit-(used(code)?3:0)});
 }
 const angry=!!A.scars[m],veteran=s.season-s.world.contracts[a].since>=2;
 const rest=h.streak>=8, played=h.now.played;
 const partner=!B.out&&!B.rest&&!B.chance;
 const crowd=(L.open||[]).some(id=>L.history[id-1]?.k==='机会');
 if(k==='续约'){
   offer(1,'renew:peer','请'+y+'一起挽留，争取原薪续约',partner&&veteran,2+B.care);
   offer(1,'renew:player','先让本人表态，愿留再谈原薪续约',!angry,1+A.direct);
   offer(0,'renew:repair','先处理失约，暂不谈合同',angry,6);
   offer(0,'renew:role','说明仍要竞争位置，再谈原薪续约',played<9,2);
   offer(2,'renew:delay','暂缓举荐，你亲自向球员解释',played>5,1+A.firm);
 }else if(k==='机会'){
   offer(1,'chance:feedback','你陪他复盘，暂不承诺出场',!angry,1+A.duty);
   offer(1,'chance:peer','请'+y+'分享经验，不保证上场',partner&&h.now.played>0&&!angry,1+B.care);
   offer(0,'chance:limit','不再给新承诺，先兑现队友的',crowd,6);
   offer(2,'chance:apology','为上次失约道歉，不再许诺',angry,6);
 }else if(k==='身体'){
   offer(1,'rest:involve','让他旁听战术课，免去体能训练',rest&&A.firm>=0,2);
   offer(2,'rest:delegate','交给队医复查，由他决定训练量',h.streak>=10,2+A.duty);
   offer(1,'rest:self','让他自己定训练量，可能逞强',!angry,1+A.firm);
 }else if(k==='低谷'){
   offer(0,'dry:coach','你陪他看录像，找出能起脚的位置',true,1+A.care);
   offer(1,'dry:assist','和'+y+'复盘配合，下一场也看助攻',partner&&['assist','shape','comparison','draw'].includes(e.story.angle),3);
   offer(2,'dry:quiet','暂停公开点评，私下复盘',h.dry>=8,2+A.firm);
 }
 const taken=new Set();
 for(const v of candidates.sort((a,b)=>b.score-a.score)){
   if(k==='机会'&&v.slot<2&&taken.has(1-v.slot))continue;
   if(taken.has(v.slot)||taken.size>=2||v.score<0&&taken.size)continue;
   e.actions??=[null,null,null];e.actions[v.slot]=v.code;
   e.choices[v.slot]=v.text;taken.add(v.slot);
 }
 return e;
}
export function intervene(ctx){
 const {e,L,s,code,person: A,peer:B,coach:boss,friends,official,chance,trust,pair,staff:U}=ctx;
 const {a,b,c,coach:m,u}=e,x=A.name,y=B.name,z=U.name;
 const accepted=(i,base)=>chance(base+.07*trust+.05*i.care-.04*i.firm);
 const talk=()=>chance(.49+.06*trust+.07*pair+.05*B.care);
 const board=()=>chance(.55+.06*ctx.boardBond+.04*U.care);
 function deal(ok,t){
  if(ok){s.world.contracts[a].until=s.season+1;boss(1);return t+x+'按原薪续约一年。'}
  e.review=true;return t+'合同暂时没签，留到季末再谈。';
 }
 function apology(){
   const ok=accepted(A,.62);if(ok){delete A.scars[m];boss(1)}
   return ok?x+'接受了道歉。':x+'还在等实际行动。';
 }
 switch(code){
 case 'renew:peer':{
  const yes=talk();
  if(yes)friends(1);
  return deal(yes&&accepted(A,.61)&&board(),yes?y+'出面挽留。':y+'不想插手队友的合同。');
 }
 case 'renew:player':{
  const yes=accepted(A,.62);
  const ok=yes&&board();if(ok)official(1);else if(yes)boss(1);
  return deal(ok,yes?x+'愿意留下，董事会收到了回复。':x+'想先听听其他球队的条件。');
 }
 case 'renew:repair':e.review=true;return apology()+'续约的事晚些再谈。';
 case 'renew:role':{
  const yes=chance(.57+.08*trust-.10*A.aim+.04*A.duty);
  if(!yes)boss(-1);
  return deal(yes&&board(),yes?x+'愿意竞争位置。':x+'想找一支能经常上场的球队。');
 }
 case 'renew:delay':e.review=true;
   if(accepted(A,.57)){boss(1);return x+'同意等到赛季末再谈。'}
   boss(-1);return x+'觉得你在拖时间，决定先看看其他球队。';
 case 'chance:feedback':case 'dry:coach':{
   const yes=accepted(A,.65);
   if(code==='dry:coach')e.track=true;
   else if(yes)e.feedback=true;
   boss(yes?1:-1);
   return yes?code==='chance:feedback'?x+'记下了你指出的跑位问题，下次出场再看。':x+'和你一起看完录像，记下了两处跑位。':x+'合上电脑，说今天听不进去了。';
 }
 case 'chance:peer':{
   const yes=talk();if(yes)friends(1);else boss(-1);
   return yes?y+'带着'+x+'逐个看了自己上场时的跑位。':y+'不愿教自己的竞争对手。'+x+'希望下次你亲自来谈。';
 }
 case 'chance:limit':{
   const yes=accepted(A,.46);boss(yes?1:-1);
   return yes?x+'认可你先兑现承诺。':x+'问为什么每回都要他等。';
 }
 case 'chance:apology':return apology();
 case 'rest:involve':{
   const yes=accepted(A,.56);official(1);boss(yes?1:-1);
   return x+'免去体能训练。'+(yes?'他坐在教练席旁，帮队友记下战术。':'他在战术课上一直盯着训练场。');
 }
 case 'rest:delegate':{
   const ease=chance(.48+.1*U.care+.025*(L.H[a].streak-8));official(1);
   if(ease){if(A.firm>0)boss(-1);return '队医'+z+'叫停了加练。'+x+'只做恢复。'}
   return z+'复查后同意'+x+'正常合练。';
 }
 case 'rest:self':{
   const ease=chance(.5+.10*A.duty-.11*A.firm);
   e.load=ease?'light':'full';
   if(ease){boss(1);return x+'主动减量，提前结束了训练。'}
   if(chance(.34+.035*(L.H[a].streak-8))){A.rest=1;official(-1);return x+'坚持练完全程，队医建议下场少用他。'}
   boss(1);return x+'完成了正常训练，感谢你让他自己做决定。';
 }
 case 'dry:assist':{
   const yes=talk();e.track=true;e.assistReview=true;
   if(yes)friends(1);
   return yes?y+'和'+x+'一起看了传球时机。下次出场再看两人的配合。':y+'没能参加，助教改为单独记录'+x+'下次出场的传球。';
 }
 case 'dry:quiet':{
   const yes=accepted(A,.65);e.track=true;
   if(yes)boss(1);else official(-1);
   return yes?'你收起了全队的射门统计表，单独陪'+x+'看了录像。':x+'担心队友觉得你偏心，拒绝了单独复盘。';
 }
 default:throw Error('Unknown intervention '+code);
 }
}
