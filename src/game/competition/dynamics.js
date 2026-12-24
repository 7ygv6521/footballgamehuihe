import {library} from './events.js';
import {club,years,group,random,note,clamp,mood,eventLog,pay,scout} from './talent.js';
import {roster,pending} from './deals.js';
import {traits,influence} from './people.js';
import {remember} from './honours.js';

const apps=(s,p)=>s.stats[p.id]?.teams[s.club]?.games||0;
const targets={
 points:['拿到 4 分',4], goals:['打进 3 球',3], clean:['至少一次零封',1], game:['让本人出场一次',1]
};
export const decisions={
 lesson:'单独指导 · 本人积累 +18',school:'青年课 · 22 岁及以下积累 +9',
 frank:'直说竞争 · 本人信任 −4，积累 +14，可能要求离队',elder:'肯定贡献 · 本人信任 +8',
 speak:'让他发声 · 本人信任 +6，有机会带动队友',meet:'内部沟通 · 全队信任 +2',
 ease:'单独减负 · 本人体能 +14，信任 +2',tough:'提高要求 · 本人积累 +24，信任 −3',
 listen:'私下谈心 · 信任 +5，有机会撤回离队意愿',mentor:'传帮带 · 本人信任 +3，最年轻队友积累 +20',
 unit:'位置合练 · 同位置组积累 +7',ad:'参加商业活动 · 收入 18 万，全队信任 −2',
 quiet:'谢绝外务 · 主力体能 +4',rest:'调整负荷 · 全队体能 +6',
 drill:'全队复盘 · 积累 +6，信任 −1',reserves:'替补合练 · 非首发积累 +9',
 fan:'球迷交流 · 声望 +1，出场者体能 −3',dinner:'聚餐 · 花费 15 万，全队信任 +4',
 scout:'专项考察 · 增加一名自由球员，关窗期间须等下个窗口',
 ...Object.fromEntries(Object.entries(targets).map(([k,[title]])=>[k,'两轮内'+title]))
};
function circle(s,p,n){
 if(influence(s,p)<3)return;
 for(const q of roster(s,s.club))if(q!==p&&group(q)===group(p))mood(q,n);
}
export function reaction(s,p,id){
 const a=traits(s,p),rng=random(s,'response/'+id+'/'+p.id);
 let report;
 if(p.trust<50&&rng()<clamp(.12+a.ambition*.08-a.loyalty*.07+(50-p.trust)/100,.03,.85)){
  p.exitCoach=club(s).boss;circle(s,p,-2);
  report='希望离队，暂时拒绝续约。信任恢复到 60 或谈心成功可以挽回。'+(influence(s,p)>=3?'同位置队友信任 −2。':'');
 }else if(rng()<a.work*.14){
  p.xp+=12;report='选择在训练场上回应，训练积累 +12。';
 }else{
  report='暂时接受了安排。';
 }
 eventLog(s,s.club,'回应',p.id,report);
 return report;
}
export function progress(s,q){
 const games=s.weeks.filter(w=>w.kind==='league'&&w.round>q.from&&w.round<=q.end)
  .map(w=>w.games.find(f=>[f.home,f.away].includes(s.club))).filter(f=>f?.result);
 return games.reduce((v,f)=>{
  const a=f.result[f.home===s.club?'home':'away'],b=f.result[f.home===s.club?'away':'home'];
  return v+(q.key==='clean'?+(b===0):q.key==='goals'?a:q.key==='game'?+(f.lineups?.[s.club]?.some(x=>x[0]===q.uid)||false):a>b?3:a===b?1:0);
 },0);
}
function settle(s,r){
 const t=club(s);
 for(const q of s.arcs.filter(q=>!q.done&&r>=q.end)){
  const actual=progress(s,q),ok=actual>=q.need;
  const p=s.world.people[q.uid];
  let body='两轮联赛目标「'+targets[q.key][0]+'」，实际 '+actual+'。';
  if(q.key==='game'){
   if(t.shirts.includes(q.uid)){
    mood(p,ok?10:-12);body+=p.name+(ok?'信任 +10。':'信任 −12。'+reaction(s,p,q.id));
    if(ok&&p.exitCoach===t.boss){delete p.exitCoach;body+='球员撤回了离队意愿。'}
   }else body+='球员已离队，不再调整关系。';
  }else{
   for(const a of roster(s,s.club))mood(a,ok?3:-2);
   t.reputation=clamp(t.reputation+(ok?2:-1),18,96);
   body+=ok?'全队信任 +3，声望 +2。':'全队信任 −2，声望 −1。';
   if(ok&&q.pressure&&q.key==='points')remember(s,'dressingRoom','落后董事会目标时兑现抢分承诺');
  }
  q.done=ok?'达成':'未达成';q.actual=actual;
  note(s,'result-'+q.id,q.title+' · '+q.done,body);eventLog(s,s.club,'回访',q.key==='game'?p?.id:null,q.title+' · '+body);
 }
}
export function resolveIncident(s,m,k){
 const t=club(s),team=roster(s,s.club),p=team.find(a=>a.id===m.uid);
 if(!p){eventLog(s,s.club,'取消',null,'当事人已经离队，取消安排');return true}
 const xp=(a,n)=>{if(a.room)a.xp+=n};
 const energy=(a,n)=>{const d=s.energy?.[a.id];if(d)d.value=clamp(d.value+n,0,100)};
 const starters=s.plan.starters.map(n=>t.shirts[n-1]);
 let result='';
 if(Object.hasOwn(targets,k)){
  s.arcs.push({id:m.id,uid:p.id,title:m.title,key:k,from:m.round,end:m.round+2,need:targets[k][1],pressure:m.pressure});
  result='第 '+(m.round+2)+' 轮后结算。';
 }else switch(k){
  case 'lesson':xp(p,18);break;
  case 'school':team.filter(a=>years(s,a)<=22).forEach(a=>xp(a,9));break;
  case 'frank':mood(p,-4);xp(p,14);result=reaction(s,p,m.id);break;
  case 'elder':mood(p,8);break;
  case 'speak':mood(p,6);circle(s,p,2);if(influence(s,p)>=3)result='同位置队友信任 +2。';break;
  case 'meet':team.forEach(a=>mood(a,2));break;
  case 'ease':energy(p,14);mood(p,2);break;
  case 'tough':xp(p,24);mood(p,-3);break;
  case 'listen':mood(p,5);if(p.exitCoach===t.boss&&random(s,'listen/'+m.id)()<.30+.1*traits(s,p).loyalty){delete p.exitCoach;result='球员愿意留下。'}break;
  case 'mentor':{const q=team.filter(a=>a!==p&&a.room).sort((a,b)=>years(s,a)-years(s,b))[0];mood(p,3);if(q){xp(q,20);result=q.name+' 参加了指导。'}break}
  case 'unit':team.filter(a=>group(a)===group(p)).forEach(a=>xp(a,7));break;
  case 'ad':pay(t,s.day,'商业活动',180);team.forEach(a=>mood(a,-2));break;
  case 'quiet':team.filter(a=>starters.includes(a.id)).forEach(a=>energy(a,4));break;
  case 'rest':team.forEach(a=>energy(a,6));break;
  case 'drill':team.forEach(a=>{xp(a,6);mood(a,-1)});break;
  case 'reserves':team.filter(a=>!starters.includes(a.id)).forEach(a=>xp(a,9));break;
  case 'fan':t.reputation=Math.min(96,t.reputation+1);team.filter(a=>s.energy?.[a.id]?.day===s.day).forEach(a=>energy(a,-3));break;
  case 'dinner':if(t.balance<1650)throw Error('聚餐后要保留 150 万，请选择另一项');pay(t,s.day,'队内聚餐',-150);team.forEach(a=>mood(a,4));break;
  case 'scout':{const q=scout(s,t.scoutGroup);s.world.free.push(q.id);s.discovered.push(q.id);result='发现了'+q.name+'，球员可能收到其他球队报价。';break}
  default:return false;
 }
 m.follow=result;eventLog(s,s.club,m.category,p.id,m.title+' · '+decisions[k]+'。'+result);
 return true;
}
export function situation(s,w,rows){
 const r=w.round,t=club(s),team=roster(s,s.club),rng=random(s,'desk/'+r);
 settle(s,r);
 for(const p of team)if(p.trust>=60&&p.exitCoach===t.boss){delete p.exitCoach;eventLog(s,s.club,'缓和',p.id,'重新愿意谈续约')}
 if(r<=1||r>16||r===11||r===5||r!==9&&rng()<.15)return;
 const rank=rows.findIndex(x=>x.club===s.club)+1;
 const own=f=>f.result&&[f.home,f.away].includes(s.club);
 const net=f=>(f.result.home-f.result.away)*(f.home===s.club?1:-1);
 const f=w.games.find(own),prev=s.weeks.find(k=>k.kind==='league'&&k.round===r-1)?.games.find(own);
 const rival=f.home===s.club?f.away:f.home;
 const a=f.result[f.home===s.club?'home':'away'],b=a-net(f);
 const cups=s.weeks.filter(y=>y.kind==='cup').flatMap(y=>y.games).filter(own);
 const won=g=>net(g)>0||g.result.penaltyWinner===s.club;
 const changes=s.world.changes.at(-1);
 const flags={win:a>b,loss:b>a,draw:a===b,pressure:rank>t.target,top:rank<=3,bottom:rank>=9,
   shut:!b,blank:!a,thriller:a+b>=4,heavy:b-a>=2,big:a-b>=2,upset:a>b&&s.strength[rival]>s.strength[s.club],
   late:r>=14,midseason:r>=9,home:f.home===s.club,away:f.away===s.club,
   cup:s.weeks[s.weeks.indexOf(w)+1]?.kind==='cup'&&s.weeks[s.weeks.indexOf(w)+1].games.some(x=>x.away!==null&&[x.home,x.away].includes(s.club)),
   cupwin:cups.length&&won(cups.at(-1)),cupout:cups.some(x=>!won(x)),derby:Math.abs(s.strength[s.club]-s.strength[rival])<=.03*Math.max(s.strength[s.club],s.strength[rival]),
   streak:a>b&&prev&&net(prev)>0,slump:a<b&&prev&&net(prev)<0,leak:b>=2,hot:a>=2,winter:r===9,prewinter:r>=6&&r<9,
   poor:t.balance<10000,rich:t.balance>18000,other:rows[0].club!==s.club,turnover:changes?.season===s.season-1};
 const roles={young:p=>years(s,p)<=22,bench:p=>apps(s,p)<r/2&&group(p)>0,veteran:p=>years(s,p)>=29,leader:p=>influence(s,p)>=3,
   tired:p=>s.energy?.[p.id]?.value<65,expiring:p=>s.world.contracts[p.id].until===s.season,new:p=>s.signed.includes(p.id),
   unhappy:p=>p.trust<42||p.exitCoach===t.boss,keeper:p=>group(p)===0,back:p=>group(p)===1,mid:p=>group(p)===2,striker:p=>group(p)===3,
   ambitious:p=>traits(s,p).ambition===5,loyal:p=>traits(s,p).loyalty===5,money:p=>traits(s,p).money===5,work:p=>traits(s,p).work===5};
 const candidates=library.flatMap(({condition:k,title,options,category,body},i)=>{
  if(s.world.press[i]===s.season||!(flags[k]||roles[k]))return [];
  if(options.includes('dinner')&&t.balance<1650||options.includes('school')&&!team.some(roles.young))return [];
  const pool=team.filter(p=>(roles[k]?.(p)??true)&&(!options.includes('game')||!pending(s,p.id)&&group(p)!==0&&s.plan.starters.some(n=>n>1)&&!s.arcs.some(q=>!q.done&&q.uid===p.id)));
  if(!pool.length)return [];
  const p=pool[Math.floor(rng()*pool.length)];
  const weight=(s.world.press[i]===s.season-1?.15:1)*(category===s.featured.at(-1)?.2:1)*(['turnover','winter','unhappy','upset','slump'].includes(k)?5:1);
  return [{p,title,body,options,category,i,sort:-Math.log(Math.max(1e-8,rng()))/weight}];
 }).sort((u,v)=>u.sort-v.sort);
 if(!candidates.length)return;
 const {title,p,body,options,category,i}=candidates[0];
 s.world.press[i]=s.season;s.featured.push(category);
 const words={p:p.name,rival:club(s,rival).name,rank,leader:club(s,rows[0].club).name,change:changes?.detail};
 const follow=options.some(k=>targets[k])?' 只计接下来两轮联赛。'+(options.includes('game')?'出场兑现信任 +10，落空 −12。':'达成全队信任 +3、声望 +2，落空 −2、−1。'):'';
 note(s,'desk-'+r,category+' · '+title,body.replace(/\{(\w+)\}/g,(_,name)=>words[name])+follow,options.map(k=>[k,decisions[k]]),
  {story:'incident',round:r,uid:p.id,category,pressure:flags.pressure,index:i});
}
