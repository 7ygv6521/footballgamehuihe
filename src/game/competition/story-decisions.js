import {supportReply,handleStake} from './story-agency.js';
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
 }else if(k==='闪光'){
   // Keep the keepsake branch. Let the recorded match determine what else can be done.
   const angle=e.story.angle;
   const [code,label]={
    brace:['film','把几个进球都剪进去，交给本人收藏'],
    first:['narrate','让他给赛季首球配解说，队内首映'],
    assist:['pass','请'+y+'主讲助攻，'+x+'来提问'],
    drought:['review','请他挑一次没进的球，和这次对照着讲'],
    both:['pass','只讲助攻，交给'+x+'画出传球路线'],
    loss:['cancel','替他挡掉采访，照片只给本人'],
    team:['bench','让'+y+'去找替补席的反应镜头'],
    press:['questions','让'+y+'当记者，把提问权交给队友'],
    replay:['family','先征得转播组许可，留一份给家里']
   }[angle];
   offer(2,'goal:'+code,label,true,6);
   if(angle==='loss')offer(1,'goal:captain','你代他接受采访，解释昨天的失利',true,6);
 }else if(k==='告别'){
   // A departed player's registered club decides whether a reunion is possible.
   const old=L.people[e.absent],away=s.world.clubs.findIndex(team=>team.shirts.includes(e.absent));
   if(old&&away>=0&&away!==c&&s.weeks.some(w=>w.games.some(g=>!g.result&&
    (g.home===away&&g.away===c||g.home===c&&g.away===away))))
    offer(1,'bye:rival','请他和'+y+'一起研究老队友的新球队',true,7);
   offer(2,'bye:partner','让'+y+'陪他练，试试两人能否搭档',partner,2+B.care);
   offer(1,'bye:talk','单独问他是否也想离队',veteran||angry,2+A.direct);
 }else if(k==='机会'){
   const topic=e.story.angle;
   // A two-game request must keep the two-game promise available.
   // In a selection dispute, keep both time limits and talk to both contenders.
   const slot=['weeks','fixture','played'].includes(topic)?0:1;
   offer(2,'chance:meeting','当面说清轮换标准，不许诺出场',topic==='partner'&&!angry,6);
   offer(slot,'chance:feedback','你陪他复盘，暂不承诺出场',!angry&&topic!=='partner',topic==='weeks'?6:1+A.duty);
   offer(slot,'chance:peer','请'+y+'分享经验，不保证上场',partner&&played>0&&!angry&&topic!=='partner',1+B.care);
   offer(0,'chance:limit','不再给新承诺，先兑现队友的',crowd,6);
   offer(2,'chance:apology','为上次失约道歉，不再许诺',angry,6);
 }else if(k==='身体'){
   const angle=e.story.angle;
   // Only one medical opinion. If the player insists on training, consider
   // a split session or a stop signal rather than always offering a full load.
   offer(2,'rest:watch','先跟队练，队医发现异常就叫停', ['walk','boot','minutes','recheck'].includes(angle),6);
   offer(0,'rest:cover','问'+y+'愿不愿意接替最后一组',partner&&['prior','choice','fresh'].includes(angle),6);
   offer(1,'rest:involve','让他旁听战术课，免去体能训练',rest&&A.firm>=0||angle==='bike',angle==='bike'?7:2);
   offer(1,'rest:delegate','交给队医复查，由他决定训练量',h.streak>=10&& !['walk','boot','minutes','recheck'].includes(angle),2+A.duty);
   offer(1,'rest:self','让他自己定训练量，可能逞强',!angry,1+A.firm);
 }else if(k==='低谷'){
   offer(1,'dry:wait','先不加练，下一次出场再看进球和助攻', ['photo','challenge','win','cold'].includes(e.story.angle)&&h.dry<9,3);
   offer(0,'dry:coach','你陪他看录像，找出能起脚的位置',true,1+A.care);
   offer(1,'dry:assist','和'+y+'复盘配合，下次出场也看助攻',partner&&['assist','shape','comparison','draw'].includes(e.story.angle),3);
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
 if(code.startsWith('stake:'))return handleStake(ctx);
 if(code.startsWith('support:'))return supportReply(ctx);
 if(code.startsWith('bye:')){
   L.warmYear=s.season;
   if(code==='bye:talk'){
    const open=accepted(A,.57);
    boss(open?1:-1);
    return open?x+'说想留下，只是担心下一个走的是自己。':x+'不愿谈自己的合同，问你是不是也想送走他。';
   }
   const yes=talk();
   if(yes){friends(1);e.together=true}
   if(code==='bye:rival')return yes?x+'把老队友的习惯画在白板上。'+y+'问他：“他不会也在画咱俩吧？”':x+'不愿拿老队友举例，'+y+'自己看了录像。';
   return yes?x+'和'+y+'约好下一次一起练。':y+'已经约了别人，'+x+'想先自己练几天。';
 }
 if(code.startsWith('goal:')){
   const angle=e.story.angle;
   if(['goal:film','goal:family','goal:bench'].includes(code)){
    const footage=chance(.67+.07*U.care+.05*ctx.boardBond);
    if(!footage)return code==='goal:bench'?'摄影师一直跟着球跑，没拍到替补席。':'转播组只允许队内观看，没给拷贝。';
    const home=code==='goal:family',bench=code==='goal:bench';
    if(bench)friends(1);else boss(1);
    return home?x+'把片子发回家。家里回了条消息：“能发个没有比分的版本吗？你爸还没看。”':bench?y+'找到一段替补席录像。'+x+'看了三遍才发现，最先跳起来的是队医。':x+'把几个进球都存了下来，连解说念错他名字那段也没删。';
   }
   if(code==='goal:cancel'||code==='goal:captain'){
    const personal=code==='goal:cancel',agreed=accepted(A,personal?.73:.56);
    if(agreed)boss(1);else official(-1);
    return (personal?'采访取消了，照片交给了'+x+'。':'你独自回答了记者的问题。')+(agreed?x+'松了口气。':x+'发现报道没提到队友，找助教商量补一段。');
   }
   if(code==='goal:questions'||angle==='assist'){
    const yes=talk();
    if(!yes)return y+'推掉了采访，'+x+'只答了记者一个问题。';
    friends(1);
    return angle==='assist'?x+'问'+y+'传球时看见了谁。'+y+'说：“你的手。你举得比门框还高。”':y+'的第一问是“昨天你怎么没传给我？”'+x+'扭头问你：“我能换个记者吗？”';
   }
   const yes=accepted(A,.62);
   if(!yes)return x+'想了想，还是把话筒还给了助教。';
   boss(1);
   if(code==='goal:narrate')return x+'自己配了解说。球还没传到脚下，他先喊了声“好球”。';
   if(code==='goal:review')return x+'把两次射门放在一起讲。说到踢偏那次，他让助教按了暂停。';
   return x+'画完传球路线，又补了一条虚线。那才是他原本想传的方向。';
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
 case 'chance:meeting':{
   const heard=accepted(A,.63),fair=talk();
   boss(heard?1:-1);
   if(fair)friends(1);
   return (heard?x+'同意按最近的表现竞争。':x+'觉得自己没出场，根本没法证明自己。')+(fair?y+'愿意把自己的比赛录像拿出来一起看。':y+'希望下回单独谈。');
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
 case 'rest:watch':{
   const stop=chance(.4+.025*(L.H[a].streak-8)+.06*U.care);
   if(stop){A.rest=1;official(1);return x+'第二组就跟不上了。'+z+'叫停训练，建议下场少用他。'}
   boss(1);return z+'全程跟着看。'+x+'练完了，没有出现不适。';
 }
 case 'rest:cover':{
   if(!talk()){boss(-1);return y+'也想歇一歇。你取消了最后一组，没让两人硬撑。'}
   friends(1);return y+'替'+x+'跑完了最后一组。'+x+'留下帮忙收器材。';
 }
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
 case 'dry:wait':{
   e.track=true;e.assistReview=true;
   const yes=accepted(A,.58);boss(yes?1:-1);
   return yes?x+'同意下次出场后再谈，把助攻也算上。':x+'想现在就解决，没等到答复就走了。';
 }
 case 'dry:quiet':{
   const yes=accepted(A,.65);e.track=true;
   if(yes)boss(1);else official(-1);
   return yes?'你收起了全队的射门统计表，单独陪'+x+'看了录像。':x+'担心队友觉得你偏心，拒绝了单独复盘。';
 }
 default:throw Error('Unknown intervention '+code);
 }
}
