import {direct,produce} from './director-events.js';
// One snapshot per finished date. No future fixtures, results or random match draws.
export function roll(s){
 let z=2166136261;
 for(const c of s)z=Math.imul(z^c.charCodeAt(0),16777619);
 return (z>>>0)/4294967296;
}
export function book(){return {round:0,people:{},seen:{},role:{},draft:[],year:0}}
const pos=['门将','后卫','中场','前锋'];
export function begin(b,F){
 const {y,team,squad,drafts,names}=F;
 if(b.year===y)return;
 b.year=y;b.count=0;b.tones=[];b.leads=[];b.games=[];b.lastYear=b.inYear||{};b.inYear={};b.lastPick=-9;
 for(const [id,row] of Object.entries(squad)){
  const p=b.people[id]??={name:names[id],years:[],matches:0,g:0,a:0,finals:[],dry:0,apps:[],last:0};
  p.name=names[id];p.lastYearApps=p.last===y-1?b.lastYear[id]?.matches:0;p.lastYearGoals=b.lastYear[id]?.g;
  if(row[0]===team){
   if(p.last!==y-1){p.apps=[];p.dry=0}
   p.last=y;p.years.push(y);
   b.inYear[id]={matches:0,g:0,a:0};
  }
 }
 for(const [a,...other] of drafts)for(const id of other){
  if(squad[a]?.[0]===team&&squad[id]&&squad[id][0]!==team&&squad[id][1]===squad[a][1])
   b.draft.push({y,a,id,to:squad[id][0],role:pos[squad[a][1]]});
 }
 b.draft=b.draft.filter(q=>y-q.y<=12);
}
export function readDate(b,F,m){
 begin(b,F);
 const {y,team,squad,names,clubs,seed,assistant,chair,fan,acts}=F;
 const {r,kind,date,g:[gf,ga],op,us,them}=m,league=kind==='league',final=!league&&r===3;
 const P=id=>b.people[id],N=id=>P(id)?.name||names[id],club=clubs[team],rival=clubs[op];
 const fixture=club+' '+gf+'比'+ga+' '+rival;
 const stamp='第'+y+'季 · '+(league?'联赛第'+r+'轮':['杯赛资格赛','杯赛八强','杯赛半决赛','杯赛决赛'][r]);
 const g=id=>us.find(t=>t[0]===id)?.[1]||0,played=id=>us.some(t=>t[0]===id);
 const people=Object.keys(squad).filter(a=>squad[a][0]===team);
 const age=a=>squad[a][2],role=a=>squad[a][1];
 const I=id=>b.inYear[id]??={matches:0,g:0,a:0};
 const random=key=>roll([key,y,team,seed].join('/'));
 b.round++;
 for(const id of people){
  const p=P(id),line=us.find(t=>t[0]===id);
  p.apps=p.apps.slice(-6).concat(!!line);
  if(!line)continue;
  for(const item of [p,I(id)]){item.matches++;item.g+=line[1];item.a+=line[2]}
  p.priorDry=p.dry;p.dry=line[1]?0:p.dry+1;
 }
 const past=b.games.slice();
 b.games.push({r,kind,op,gf,ga,date,lineup:us.map(([id,g,a])=>[id,g,a]),keeper:us.find(t=>squad[t[0]]?.[1]===0)?.[0]});
 const won=gf>ga||gf===ga&&m.pen===team,loss=gf<ga||gf===ga&&m.pen!=null&&m.pen!==team;
 const firstKeeper=b.games.at(-1).keeper;
 const recent=acts.filter(e=>e.y===y&&e.d<=date);
 // Payoffs use only the choice actually made and today's completed match.
 if(final&&loss&&firstKeeper)P(firstKeeper).finals.push(y);
 for(const [a,n] of us)if(n&&P(a)){
   const p=P(a);p.lastGoal=p.goalRound;p.goalRound=b.round;
   p.oldOpp=p.opponents||{};p.opponents={...p.oldOpp,[op]:{y}};
 }
 const payoff=b.open;b.open=null;
 if(payoff){
  const {key,a,j}=payoff,x=N(a);
  let text='',sign=0;
  if(key==='console'){
   const [u,v]=payoff.pred;
   text='助教拆开纸条。游戏里是'+u+'比'+v+'，本场是'+gf+'比'+ga+'。';
   if(u===gf&&v===ga)text+=x+'核了两遍，抬头问你：“那……我能领两份工资吗？”';
   else if(j===1&&g(a))text+=x+'今天进了'+g(a)+'球。他把掌机倒扣在桌上：“教练，您比我会用我。”';
   else if(!played(a)&&j===1)text+='游戏和现实都没让他上场。'+x+'把掌机推给你：“要不，您替我跟那个教练谈谈？”';
   else if(!played(a))text+='现实里他没上场。游戏里他连夜给自己办了转会：“教练，现在您要不要读档？”';
   else if(g(a))text+=x+'在自己的进球数下面画了个圈：“比分是猜错了。用人没错吧？”';
   else text+=x+'默默按了重开。'+assistant+'拦住他：“先把主教练聘回来。”';
   sign=played(a)?1:0;
  }else if(key==='barber'){
   text=g(a)?(j===0?'他进了'+g(a)+'个。你刚坐上理发椅，'+x+'就摘了帽子。理发师看一眼他的光头：“和他一样？那我把镜子也转过去吧。”':'他进了'+g(a)+'个。理发店刚开门，队友已经拿着比赛记录，来数你头上该剃几道杠了。'):!played(a)?'这场'+x+'没上。理发师把两张预约单撕了：“踢不上可不能算你输。”':'你保住了头发。'+x+'把预约单揣进兜里：“教练，下次我再拿这张单子找您，别装不认识我啊。”';
  }else if(key==='eggs'){
   text=ga===0?(j===0?'面馆老板打来电话：“您说鸡蛋算您的。刚才客队球迷也拿着会员证来了，咱们认吗？”':'面馆的海报上，门将抱着球，老板抱着一筐鸡蛋。两个人头顶同一行字——今天一个都没漏。'):'球队丢了'+ga+'球。面馆没挂庆祝海报。门将碗里却有两个蛋，老板说：“一个算我的，一个算你教练的。”';
  }else if(key==='mascot'){
   text=m.rank===1?(j===0?'董事长'+chair+'摘下吉祥物头套，眼镜全是雾。“还有多远？”你没告诉他，队员们已经把终点线往后挪了两次。':'冠军庆典上，董事长老老实实穿上了吉祥物服。你刚拿起话筒，里面传来一句：“先帮我拉一下背后的拉链。”'):'联赛最终第'+m.rank+'。董事长把吉祥物服还给了队务。第二天，衣架上多了一张干洗单，背面是他的字：“别退，留着。”';
  }else if(key==='voice'){
   text=g(a)?(j===0?'进球后，妈妈握住话筒，喊了一声他的小名。满场球迷头一回知道，原来'+x+'还叫“小满”。':'他进球了。话筒递到手里，老队友只念了他的姓。剩下的字，全让看台喊完了。'):'他没进球。散场以后，'+(j===0?'妈妈':'老队友')+'一个人走进广播室。空荡荡的看台听见了一次迟到的报幕：“谢谢你，'+x+'。”';
  }else if(key==='rain'){
   text=won?'孩子在车门口接过'+(j?'签满名字的':'那把黄色的')+'伞。爸爸说这次不用等下雨了。“他把下场票也买了。”':'终场后，'+x+'走出去还伞。小球迷摆摆手：“再借你一场。下回赢了你再还。”';
  }else if(key==='bus'){
   text=gf>0?(j?'队歌按约定放了'+gf+'遍。司机把音量调到最小，后排还是齐声唱完了最后一句。':'大巴还没发动，司机已经把歌唱完了。'+x+'抱着吉他问：“您把我们那段也唱了，我们干什么？”'):'球队没进球。回程车里没人开口，司机轻轻哼了一句。最后一排先接上了第二句。';
  }else if(key==='gloves'){
   text=firstKeeper===a?(ga===0?'他把手套翻过来，掌心写着队友的名字。“算他也守了一场。”':'他把手套洗干净还了回去。“球是我丢的，手套没问题。”'):x+'这场没上。他把手套还回去，盒子里多了一张字条。“今天坐在下面，我才知道你每次看着我守门有多着急。”';
  }
  if(!text)throw Error('Missing outcome '+key);
  return {follow:payoff.id,fixture,stamp,date,text,sign};
 }
 return produce(b,F,m,fixture,stamp);
}
export function settle(b,e,j,id,seed){
 if(e.family)return direct(b,e,j,id);
 if(e.later)b.open={id,key:e.key,a:e.a,j,pred:[0,1].map(i=>Math.floor(roll([i,seed,e.y,e.date,e.a,j].join('|'))*4))};
}