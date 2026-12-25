// Consequences are reconstructed from played matches, the actual roommates
// and resolved episodes. Keep stable person ids across mobile saves and seasons.
import {seeded} from './world.js';
import {bond,hash,retiring} from './talent.js';
import {reserve} from './routine.js';

const roll=(s,...key)=>seeded(hash([s.world.seed,s.club,...key].join('|')))();
const turn=e=>130*e.year+e.day;
const near=(L,s)=>L.history.slice(-100).filter(e=>e.c===s.club);
const pair=(e,a,b)=>e.a===a&&e.b===b||e.a===b&&e.b===a;
const talk=(id,text)=>({id,text});
const act=(code,text)=>({code,text});

const okay=(F,a)=>F.present.includes(a)&&!F.people[a].release;

function make(F,kind,a,b,details){
 return {family:'social',key:'social/'+kind,date:F.schedule.d,a,b,
  stamp:'第'+F.y+'季 · '+F.schedule.kind,fixture:details.choices?.length?'需要你决定':'队内见闻',
  audit:{mode:kind},choices:[],...details};
}

// An explicit refusal only applies to the relevant act and the actual pair.
// Later settlements take precedence. A neutral relationship alone cannot
// cancel a request for privacy.
export function refusal(L,c,a,b,kind){
 for(let i=L.history.length-1;i>=0;i--){
  const e=L.history[i];
  if(e.c!==c||!pair(e,a,b))continue;
  if(e.k==='破冰'&&e.escalation?.failed===false)return null;
  if(e.family==='private'&&e.a===a&&e.b===b&&e.audit.kind===kind&&e.outcome){
   return e.outcome==='unresolved'&&(['dinner','pet','post','landing'].includes(kind)||kind==='car'&&e.issue.channel==='damage')?e:null;
  }
 }
 return null;
}
const reasons={dinner:'替他订桌',pet:'替他照看狗',landing:'帮他接机',post:'和他搭档拍视频',car:'替他挪车'};

function secondAsk(s,F,prior){
 const L=s.life,q=F.schedule;
 if(!q.free)return;
 const already=new Set(prior.map(e=>e.social?.source));
 for(const e of prior.slice().reverse()){
  if(e.family!=='private'||e.outcome!=='unresolved'||already.has(e.id)||F.y-e.year>3||prior.some(v=>v.social?.kind===e.audit.kind))continue;
  const {a,b}=e,kind=e.audit.kind,task=reasons[kind];
  if(!task||!F.fit.includes(a)||!F.fit.includes(b)||F.squad[a][2]<18||F.squad[b][2]<18)continue;
  if(F.y*130+q.d-e.year*130-e.followDay<20||refusal(L,F.team,a,b,kind)!==e)continue;
  if(kind==='pet'&&!L.homeLife?.people[a]?.dog)continue;
  const c=F.fit.filter(i=>i!==a&&i!==b&&F.squad[i][2]>=(kind==='car'?20:18)&&F.rel(i,a)>0&&
    !refusal(L,F.team,a,i,kind)&&(kind!=='car'||L.homeLife?.people[i]?.car))
     .sort((i,j)=>F.rel(j,a)-F.rel(i,a)||F.people[j].care-F.people[i].care)[0];
  if(!c||roll(s,'need',e.id,F.y,q.d)>.46)continue;
  const A=F.people[a],B=F.people[b],C=F.people[c],x=A.name,y=B.name,z=C.name;
  const willing=roll(s,'friend',e.id,c)<.5+.12*F.rel(c,a)+.08*C.care-.06*C.firm;
  const recall='第'+e.year+'季，'+({dinner:x+'用'+y+'的名字订座，给他惹了麻烦。',post:x+'没问过'+y+'就把他的私事发上网。',pet:x+'的狗咬坏了'+y+'的东西，赔偿没谈拢。',landing:y+'帮'+x+'接机，行李丢了，他还被怀疑拿了行李。',car:x+'和'+y+'因为修车费起了争执。'})[kind];
  const intro=({dinner:'这回'+x+'想和恋人安静吃顿饭。',post:'今天'+x+'要拍一条搞笑视频，差一个搭档。',pet:'今天'+x+'出门办事，要找人照看狗。',landing:x+'的亲戚今天到机场，行李多，他一个人拿不下。',car:x+'的车挡住了出口，他一时回不去。'})[kind];
  const answer=({dinner:'拿我的手机订吧。名字写你自己的。',post:'先拍，发之前我得看一眼。',pet:'行。来之前先告诉我，它会开哪几种门？',landing:'把航班号发来。我带辆大点的车。',car:'把钥匙给我。你先用手机拍一圈，省得咱俩说不清。'})[kind];
  const lines=[intro,x+'没再找'+y+'，这回请'+z+task+'。',talk(c,willing?answer:'我今天有安排，得另找人了。')];
  const ids=[a,c];reserve(L,F.y,q.d,ids);
  return make(F,'boundary/'+kind,a,c,{title:'这回换了人',recall,lines,booking:{ids,d:q.d},
   social:{source:e.id,absent:b,willing,kind},effects0:willing?[[a,c,1]]:[]});
 }
}

// A real away draw, a real pair and a reason to need a quiet room.
// A third person cannot decide for their own roommate.
function lodgedBefore(s,F){return s.life.history.some(e=>e.c===F.team&&e.social?.swap&&e.choices.length&&F.y-e.year<10)}
function hotel(s,F,prior,heavy){
 const q=F.schedule;
 if(!q.road||heavy||!F.rooms.length||lodgedBefore(s,F))return;
 if(prior.some(e=>e.social?.swap&&F.y-e.year<2))return;
 const candidates=[];
 for(const room of F.rooms)for(const a of room){
  const b=room.find(i=>i!==a),A=F.people[a],B=F.people[b],H=s.life.homeLife?.people[a];
  if(!H||!okay(F,a)||!okay(F,b)||F.squad[a][2]<18||F.squad[b][2]<18)continue;
  const early=F.record[b]?.streak>=4;
  if(!early||B.firm<0||A.direct<0||F.rel(a,b)>0)continue;
  const before=prior.findLast(e=>e.a===a&&e.family==='private'&&e.outcome==='unresolved'&&e.issue?.channel==='address');
  const cause=before&&H.apart?'move':H.dog&&A.care>0?'dog':A.hobby&&A.direct>0?'live':null;
  if(!cause||cause==='live'&&prior.some(e=>e.outcome==='unresolved'&&e.a===a&&e.issue?.basis)||prior.some(e=>e.social?.swap&&(e.a===a||e.b===b||e.social.cause===cause)))continue;
  for(const [m,n] of F.rooms){
   if(m===a||n===a||![m,n].every(i=>okay(F,i)&&F.squad[i][2]>=18))continue;
   for(const [c,d] of [[m,n],[n,m]]){
    if(F.rel(a,c)<1||F.rel(b,d)<0||F.people[c].care<0)continue;
    candidates.push({a,b,c,d,cause,score:F.rel(a,c)+F.rel(b,d)+B.firm+(cause==='move'?3:0)+roll(s,a,c,F.y,q.d)});
   }
  }
 }
 if(!candidates.length||roll(s,'trip',F.y,q.d)>.35)return;
 const {a,b,c,d,cause}=candidates.sort((x,y)=>y.score-x.score)[0];
 const [x,y,z,w]=[a,b,c,d].map(id=>F.people[id].name),home=s.life.homeLife.people[a];
 const lines=[x+'和'+y+'住一间。'+y+'连踢了'+F.record[b].streak+'场，今晚想早点睡。'];
 if(cause==='move')lines.push(talk(a,'我和'+home.partner.name+'约了视频看房。上回没谈拢，这次中介只能晚上带看。'));
 if(cause==='dog')lines.push(talk(a,'我家狗拆了沙发。家里人要我视频训它。'),talk(b,'你俩谁先叫？我好戴耳塞。'));
 if(cause==='live')lines.push(talk(a,'我答应今晚跟老朋友'+home.friend.name+'连麦直播。球迷已经在等了。'),talk(b,'我可不想明早起来听全网学我打呼噜。'));
 lines.push(talk(c,(cause==='dog'?'我也想看看那条狗。':cause==='live'?'我本来就要看直播。':'我还不睡。')+'我可以跟'+y+'换房。得先问问我室友'+w+'。'));
 return make(F,'rooms/'+cause,a,b,{title:'今晚谁换房',recall:'明天客场对'+F.clubs[q.after.op]+'。',lines,
  participants:[c,d,F.assistant],social:{swap:true,c,d,cause},
  choices:[act('swap','问过'+w+'，同意后再换房'),act('space','请助教腾出会议室半小时，不换房')]});
}

// Track only the player's own eligible appearances, not simulated future odds.
export function observeFixture(s,f,day){
 const L=s.life,c=s.club,y=s.season,roster=s.world.clubs[c].shirts,played=f.lineups[c];
 const P=near(L,s);
 const op=f.home===c?f.away:f.home;
 for(const e of P){
  const a=e.a;
  if(e.consider?.status==='ask'&&played.some(r=>r[0]===a))e.consider.status='back';
  if(e.k!=='机会'||y-e.year>1||!roster.includes(a)||e.coach!==s.world.clubs[c].boss||e.year===y&&day<=e.day||!e.usage&&e.year<y||!L.elig[a]||L.people[a].out===f.id)continue;
  const rows=e.usage??=[];
  if(rows.length>=6||rows.some(t=>t.y===y&&t.id===f.id))continue;
  rows.push({y,id:f.id,day,played:played.some(r=>r[0]===a)});
  if(rows.length===4){
    const n=rows.filter(t=>t.played).length,person=L.people[a];
    const missed=e.track&&e.checks?.length&&e.followDay!=null&&!e.checks.some(x=>x[1]);
    const cause=missed?'broken':e.track&&e.checks?.some(x=>x[1])?'kept':'open';
    const trust=Math.round((bond(s,a,e.coach)-50)/20);
    const p=(n?.18:.45)+.06*person.firm+.04*person.direct-.06*trust+
      (missed?.25:e.track?-.12:0);
    e.consider={cause,n,status:n>=2?'regular':roll(s,'stay',e.year,a,e.day)<p?'thinking':'patient'};
  }
  if(rows.length>4&&e.consider?.status==='thinking'){
   if(rows.at(-1).played)e.consider.status='back';
   else if(rows.length===6)e.consider.status='ask';
  }
 }
 // Keep only the most recent season in this club for each departed player.
 const records=L.clubRecord??={};
 for(const [id,goals,assists] of f.lineups[op]){
   const v=records[id];
   if(!v||v.club!==c||v.y>=y||(!goals&&!assists))continue;
   const last=v.met;
   v.met={y,day,op,goals,assists};
   const echo=last?.y===y&&last.op===op&&last.assists>0&&goals>0;
   const standout=goals>=2&&v.count>=8&&goals>=v.goals;
   if(!echo&&!standout)continue;
   const witness=played.find(([a])=>records[a]?.y===v.y&&records[a]?.club===c);
   if(!witness)continue;
   L.reunion={y,day,id,a:witness[0],former:{...v},op,goals,assists,earlier:echo?last:null,standout};
 }
}
export function archiveSquad(s){
 const L=s.life,club=s.club;
 const records=L.clubRecord??={};
 for(const [id,r] of Object.entries(records))if(s.season-r.y>5||r.club!==club)delete records[id];
 for(const a of s.world.clubs[club].shirts){
   const n=L.H[a]?.now;
   if(n?.played)records[a]={club,y:s.season,count:n.played,goals:n.goals,name:L.people[a].name};
   else delete records[a];
 }
}
function crossroads(s,F,prior,heavy){
 const q=F.schedule;
 if(heavy||!q.training&&!q.recovery||prior.some(v=>v.social?.request&&v.year===F.y))return;
 for(const e of prior.slice().reverse()){
   if(e.consider?.status!=='ask'||F.y-e.year>1||e.coach!==F.coach)continue;
   const a=e.a;
   if(!okay(F,a)||F.people[a].chance||prior.some(v=>v.social?.request&&v.a===a&&F.y-v.year<3)||retiring(s,s.world.people[a])||prior.some(v=>v.id>e.id&&v.a===a&&['机会','转会','续约'].includes(v.k)))continue;
   const x=F.people[a].name,n=e.consider.n;
   const recall='第'+e.year+'季，'+x+'找你要上场机会。'+({broken:'当时你答应了，期限内却没让他上。',kept:'你兑现了当时的出场承诺。',open:'当时你没有保证他能上场。'})[e.consider.cause];
   const end=s.world.contracts[a].until;
   return make(F,'request',a,F.chair,{title:'申请到期离队',recall,participants:[F.chair],social:{request:true,source:e.id,end},
    lines:['那次谈话后，六场他有资格踢的比赛里，'+x+(n?'只上了一场。':'一次也没上。'),
     talk(a,n?'我想找个能经常踢上球的地方。合同到期就让我走吧。':'这六场我都能上。再坐下去，我怕连别的队也不要我了。'),
     talk(F.chair,'他的合同到第'+end+'季结束。要我现在给他答复吗？')],
    choices:[act('board','支持离队，把申请交给董事长决定'),act('retain','请他撤回申请，说明我不能保证出场')]});
 }
}
function reunion(s,F,prior){
 const r=s.life.reunion,q=F.schedule;
 if(!r||r.y!==F.y||q.before?.day!==r.day||q.d-r.day>4||q.road||!F.present.includes(r.a))return;
 if(prior.some(e=>(e.social?.former===r.id||e.social?.visitor===r.id)&&F.y-e.year<6))return;
 const v=r.former,x=v.name;
 const recall='第'+v.y+'季，'+x+'为我们踢了'+v.count+'场，进了'+v.goals+'球。';
 const before=r.earlier?'本季早些时候交手，他已经送过'+r.earlier.assists+'次助攻。':'';
 const lines=[before+'刚结束的比赛里，他替'+F.clubs[r.op]+'进了我们'+r.goals+'个球。'];
 if(r.standout&&v.goals===r.goals)lines.push(talk(F.assistant,'他把以前一年的进球，今天全还给咱们了。'));
 else if(r.standout)lines.push(talk(r.a,'咱们以前练射门，我怎么没见他这么准？'));
 else lines.push(talk(r.a,'以前他在咱们队时，我总喊他多传球。今天我又喊了一遍。'));
 return make(F,'reunion',r.a,F.assistant,{title:'老队友的进球',lines,recall,social:{former:r.id}});
}
export function initiative(s,F,heavy){
 const q=F.schedule,L=s.life,prior=near(L,s);
 if(prior.some(v=>v.social&&F.y*130+q.d-turn(v)<10))return;
 return crossroads(s,F,prior,heavy)||reunion(s,F,prior)||visitors(s,F,prior)||secondAsk(s,F,prior)||hotel(s,F,prior,heavy);
}

export function settleInitiative(s,e,choice,change){
 const L=s.life,o=e.social,{a,b}=e,A=L.people[a],B=L.people[b];
 for(const id of e.actors)if(s.world.clubs[s.club].shirts.includes(id))L.people[id].lastAction=turn(e);
 if(o.former)delete L.reunion;
 if(!choice){e.result=e.lines.at(-1);return}
 const yes=(who,tag,base)=>roll(s,'reaction',e.year,e.day,a,b,who,tag)<Math.max(.05,Math.min(.95,base));
 const rel=(i,k)=>Math.round((bond(s,i,k)-50)/20);
 e.policy=choice.code;
 if(o.request){
  const source=L.history[o.source-1];
  source.consider.status='heard';
  const support=choice.code==='board';
  const withdrawn=!support&&yes(a,'stay',.42+.12*rel(a,e.coach)-.08*A.firm);
  const approved=!withdrawn&&yes(b,'board',(support?.68:.24)-.04*B.care+.04*rel(e.coach,b));
  e.review=approved;
  e.decision=withdrawn?'withdrawn':approved?'release':'declined';
  if(approved)A.release={club:s.club,end:o.end};
  change(L,s,e,a,e.coach,support?1:withdrawn?0:-1);
  e.result=withdrawn?A.name+'撤回了申请，没有要求你保证出场。':
    (support?'你支持他离队。':A.name+'坚持要走，自己把申请交给了董事长。')+
    (approved?'董事长同意，合同到期放人。':'董事长没有批准，合同照旧。');
  if(!withdrawn&&!approved)change(L,s,e,a,b,-1);
  return;
 }
 if(!o.swap)throw Error('Unknown social decision');
 const {c,d}=o,C=L.people[c],D=L.people[d],pairs=L.lodging.pairs;
 const room=(i,j)=>pairs.findIndex(v=>v.includes(i)&&v.includes(j));
 const r=room(a,b),t=room(c,d);
 if(r<0||t<0||r===t||L.lodging.y!==e.year||L.lodging.d!==e.day)throw Error('Room assignment changed');
 if(choice.code==='swap'){
   o.accepted=yes(d,'room',.58+.12*(rel(b,d)-rel(c,d))+.08*D.care-.07*D.firm);
   if(o.accepted){
     pairs[r]=[a,c];pairs[t]=[b,d];
     Object.assign((L.roommates??={}),{[a]:c,[c]:a,[b]:d,[d]:b});
     change(L,s,e,d,b,1);
     e.result=D.name+'同意了。今晚'+A.name+'和'+C.name+'一间，'+B.name+'和'+D.name+'一间。';
   }else e.result=D.name+'不想换室友。房间不动，'+A.name+'另找了地方，没打扰'+B.name+'休息。';
 }else{
   o.accepted=yes(e.u,'space',.76+.08*L.people[e.u].care);
   e.result=o.accepted?'助教给'+A.name+'留了半小时会议室。'+B.name+'照常休息。':'会议室有人用。'+A.name+'把自己的安排改到了明天赛后。';
   if(o.accepted)change(L,s,e,a,e.u,1);
 }
}

// Opponents can only meet when both appear in the same finished fixture.
// Preserve the private decision and its participants, not the rendered text.
function visitors(s,F,prior){
 const L=s.life,q=F.schedule,match=q.before;
 if(!match||q.road||q.d-match.day>3||L.recent?.d!==match.day||L.recent.y!==F.y)return;
 const f=s.weeks.flatMap(w=>w.games).find(g=>g.id===match.id);
 if(!f?.result||!f.lineups?.[match.op])return;
 const choices=[];
 if(prior.some(v=>v.social?.visitor&&v.year===F.y))return;
 for(const [b,g] of f.lineups[match.op]){
  const r=L.clubRecord?.[b];
  if(!r||r.club!==F.team||r.y>=F.y||!F.people[b]||F.squad[b]?.[0]!==match.op)continue;
  if(prior.some(e=>e.social?.former===b||e.social?.visitor===b))continue;
  for(const [a,n] of f.lineups[F.team]){
   const old=L.clubRecord[a];
   if(!F.present.includes(a)||old?.y!==r.y||old.club!==r.club)continue;
   const ties=F.rel(a,b);
   const memory=L.history.findLast(e=>e.year===r.y&&e.c===F.team&&pair(e,a,b)&&e.effects.some(v=>[a,b].includes(v.a)&&[a,b].includes(v.b)));
   if(!ties&&!memory)continue;
   const flag=ties<0?'cold':n&&g?'both':memory?'past':'shirts';
   if(L.history.some(e=>e.c===F.team&&e.social?.visit===flag&&F.y-e.year<8))continue;
   choices.push({a,b,n,g,r,flag,memory,score:(memory?5:0)+Math.abs(ties)+n+g+roll(s,a,b,F.y)});
  }
 }
 if(!choices.length)return;
 const {a,b,n,g,r,flag,memory}=choices.sort((a,b)=>b.score-a.score)[0];
 const x=F.people[a].name,y=F.people[b].name;
 const recall='第'+r.y+'季，'+x+'和'+y+'都在我们队。上一场，'+y+'代表'+F.clubs[match.op]+'出场。';
 const prev=memory?'第'+memory.year+'季的《'+memory.title+'》里，两人'+(memory.effects.some(v=>v.now>v.was&&[a,b].includes(v.a)&&[a,b].includes(v.b))?'关系变好了。':'闹过别扭。'):'';
 const social={visitor:b,visit:flag,match:match.id,formerYear:r.y,related:memory?.id};
 const welcome=roll(s,'shirt',a,b,F.y)<.56+.13*F.rel(a,b)+.08*F.people[b].care;
 const lines=[],effects0=[];
 let title;
 if(flag==='cold'){
   title='合照还拍吗';
   lines.push('两人关系不太好。散场后，球迷会想请他俩穿着各自的球衣合影。',talk(a,'我可以去，别替他答应。'));
   if(welcome){lines.push(talk(b,'我站左边。一起踢了那么久，他知道我哪边脸上镜。'));effects0.push([a,b,1])}
   else lines.push(y+'没答应。两人各在自己的照片上签了名，球迷拿到了两张。');
 }else if(flag==='both'){
   title='进球算谁的';
   lines.push(x+'进了'+n+'球，'+y+'进了'+g+'球。两队散场时，他俩还在对账。',talk(a,'能不能把咱俩进的球加在一起？'),talk(b,'行，加我们那边。'));
 }else if(flag==='past'){
   title='再拍一张';
   lines.push(prev,x+'翻出两人的旧合影，想照原来的姿势再拍一张。');
   if(welcome){lines.push(y+'站回原位，拍完一看，两个人都习惯性地指着胸前的队徽。');effects0.push([a,b,1])}
   else lines.push(y+'没留下拍照，临走时问能不能把旧照片发给他。');
 }else{
   title='差点走错车';
   lines.push('这对老朋友赛后聊得太久。'+y+'一路跟着'+x+'走到了我们的大巴前。',talk(a,'要不你先上车？我问问董事长转会费怎么算。'));
   if(welcome)lines.push(talk(b,'你先问问，买张车票能不能租我一场？'));
   else lines.push(y+'指了指身后自己球队的大巴，整车人都在等他。');
 }
 return make(F,'visit/'+flag,a,b,{title,lines,recall,social,effects0});
}
