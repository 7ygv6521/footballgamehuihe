const showBond=x=>Math.max(-2,Math.min(2,Math.round((Number(x)-50)/20)))||0;
import {club,roster,random,note,group,years,friends,memory,link,breakthrough,rating,bond,eventLog} from './talent.js';
import {remember} from './honours.js';
import {library} from './events.js';
const games=(s,id)=>s.stats[id]?.games||0;
function days(s){
 const coin=n=>Number(random(s,'day/'+n)()>.5);
 return [1,3+coin(1),5+coin(2),7,9,13+coin(3)];
}
const get=(s,ids)=>ids.map(id=>s.world.people[id]);
function open(s,k,r,f){
 const t=club(s),team=roster(s),rng=random(s,'story'+k);
 const fresh=team.filter(p=>!s.arcs.some(a=>a.ids.includes(p.id)));
 const pool=fresh.length>2?fresh:team;
 const young=[...pool].sort((a,b)=>years(s,a)-years(s,b));
 const draw=arr=>arr[Math.floor(rng()*arr.length)];
 let a=draw(pool),b,other;
 if(k===0)a=young.find(p=>group(p)>0)||young[0];
 if(k===1)a=[...team].sort((a,b)=>games(s,a.id)-games(s,b.id)||years(s,b)-years(s,a))[0];
 if(k===2){
  const id=f?.lineups[s.club]?.slice().sort((a,b)=>b[1]-a[1]||b[2]-a[2])[0]?.[0];
  if(id&&team.some(p=>p.id===id))a=s.world.people[id];
 }
 if(k===3)a=[...team].sort((a,b)=>(s.energy?.[a.id]?.value??100)-(s.energy?.[b.id]?.value??100))[0];
 if(k===4){
  const targets=s.world.free.map(id=>s.world.people[id]).filter(p=>!s.requests.some(r=>r.ok&&(r.out===p.id||r.id===p.id&&r.action==='sell')));
  other=draw(targets.filter(p=>group(p)===group(a)))||targets[0];
 }
 if(k===5)a=young.at(-1);
 const others=team.filter(p=>p!==a);
 b=(k===0?others.slice().sort((a,b)=>years(s,b)-years(s,a))[0]:k===5?young[0]:draw(friends(s,a.id))||draw(others));
 if(k===0)b=others.filter(p=>group(p)===group(a)&&years(s,p)>years(s,a)).sort((x,y)=>years(s,y)-years(s,x))[0]||b;
 if(k===4)b=draw(others.filter(p=>group(p)===group(a)))||b;
 const index=k+(s.season===1||random(s,"variant/"+k)()<.5?0:6);
 const q={k,index,ids:[a.id,b.id],start:r,before:games(s,a.id),due:r+[2,3,2,2,3,3][k],other:other?.id};
 const score=f?f.result.home+'比'+f.result.away:'';
 const bodies=[
  a.name+'把球鞋放在'+b.name+'身边。“教练，我想和他竞争一次。” 老队员愿意分享经验，也担心失去位置。',
  a.name+'本季只出场 '+games(s,a.id)+' 次。“我能得到一个机会吗？” '+b.name+'也在听。接下来三轮联赛期间，杯赛和替补出场也算。',
  '刚刚那场 '+score+' 的比赛后，记者拦住了'+a.name+'。'+b.name+'在通道口等他，手里拿着两人的外套。',
  '体能教练'+t.staff[4].name+'建议给'+a.name+'缓一缓。他却说：“我想和'+b.name+'一起踢。” 轮休需要你安排接下来两轮的名单。',
  a.name+'提起'+(other?.name||'以前的队友')+'，说他们曾在同一块球场踢球。'+b.name+'也踢相近的位置，听说后有点不安。'+(other?'球员还在自由市场。':''),
  a.name+'把合照时站中间的机会留给了'+b.name+'。两个人都想听听你怎么说。'
 ];
 if(index===6)bodies[k]=a.name+'拿着上场录像找来，想分析同位置的跑位。'+b.name+'也留在了休息室，等你开口。';
 if(index===8)bodies[k]='刚刚那场 '+score+' 的比赛后，球迷希望'+a.name+'为他们的孩子回信。'+b.name+'也签了名。';
 if(k===5&&index===5)bodies[k]=a.name+'主动把袖标递给了'+b.name+'，希望他为队友说几句话。老队友们看向了你。';
 const previous=s.history.at(-1);
 if(previous&&a.life.some(([season,,line,peer])=>season===s.season-1&&peer===t.boss)){
  const past=a.life.filter(([season,,line,peer])=>season===s.season-1&&peer===t.boss).at(-1);
  bodies[k]+=' 他还记得上赛季你们谈过的事——'+past[2].split(' · ')[0]+'。';
 }
 q.context=bodies[k];s.arcs.push(q);prompt(s,q,false,q.context);
}
function prompt(s,q,back,body){
 const row=library[q.index],i=back?3:0;
 note(s,'story-'+q.k+'-'+i,row[i],body,[['a',row[i+1]],['b',row[i+2]]],{story:'people',arc:q.k,uid:q.ids[0],back});
}
function revisit(s,q){
 const [a,b]=get(s,q.ids),t=club(s),played=games(s,a.id)-q.before,yes=q.first==='a',rng=random(s,'ending/'+q.k);
 const report=a.name+'在这段时间出场 '+played+' 次。';
 let line;
 if(q.left){
  q.returnText=q.leftName+'已经离开俱乐部。还记得当时那次谈话吗？留下的人想知道你怎么想。';
  const survivor=q.ids.find(id=>id!==q.left);
  note(s,'story-'+q.k+'-3','空出来的位置',q.returnText,[['a','解释离队原因'],['b','让球员直接竞争']],{story:'people',arc:q.k,uid:survivor,back:true});
  return;
 }
 if(q.k===0){
  line=played?'老队员'+b.name+'在赛后留下来，和他复盘了第一脚触球。':'他还没有等到机会。'+b.name+'把比赛笔记递给了他。';
  if(played&&yes){link(s,a.id,b.id,16,'第一次一起复盘');breakthrough(s,a,s.club,'得到老队员点拨并在正式比赛中实践')}
 }else if(q.k===1){
  line=yes?(played?'你兑现了出场承诺。':'你没有兑现出场承诺。'):'你当时没有承诺出场。';
  if(yes){
   link(s,t.boss,a.id,played?10:-17,line);
   if(!played)for(const f of friends(s,a.id))if(rng()<.68)link(s,t.boss,f.id,-5,'替'+a.name+'的落空承诺感到失望');
  }
  q.broken=yes&&!played;
 }else if(q.k===2){
  line=yes?b.name+'说他没有听到自己的名字。':'球迷记住了这对搭档。';
 }else if(q.k===3){
  const rest=played<2,advice=t.staff[3],fit=t.staff[4];
  const ok=rest||rng()<.23+.04*(advice.level+fit.level);
  line=(rest?'他得到了休息。':'他继续参加比赛。')+'队医'+advice.name+'和体能教练'+fit.name+(ok?'确认他恢复得不错。':'提醒你，他仍很疲惫。');
  if(s.energy?.[a.id])s.energy[a.id].value=Math.max(0,Math.min(100,s.energy[a.id].value+(ok?6:-5)));
  memory(s,a.id,line);
 }else if(q.k===4){
  const joined=t.shirts.includes(q.other);
  line=joined?'那位老朋友真的来了。'+b.name+'想知道你对自己的安排。':'窗口已经关闭，他推荐的人没有来。'+b.name+'松了口气。';
  if(joined)link(s,a.id,q.other,20,'重逢在同一家俱乐部');
 }else line=(yes?a:b).name+'问，谁来替全队留下几句话？';
 q.returnText=report+line;prompt(s,q,true,q.returnText);
}
export function storyRound(s,w){
 if(w.kind!=='league')return;
 const r=w.round;
 for(const q of s.arcs)if(!q.done&&q.due===r)revisit(s,q);
 // Only complete arcs already offered on earlier saves.
}
export function resolveStory(s,m,key){
 const q=s.arcs.find(x=>x.k===m.arc);if(!q||q.done)return false;
 const [a,b]=get(s,q.ids),yes=key==='a',coach=club(s).boss;
 const label=m.choices.find(x=>x[0]===key)[1];
 if(m.back&&q.left){
  const survivor=q.ids.find(id=>id!==q.left);
  link(s,coach,survivor,yes?4:-2,label);q.done=true;q.last=key;
 }else if(!m.back){
  q.first=key;
  const favor=[yes,true,yes,!yes,yes,yes][q.k];
  link(s,coach,a.id,q.k===1?(yes?2:-3):favor?6:-2,label);
  if(q.k!==1)link(s,coach,b.id,favor?-2:5,label);
  if(q.k===4&&q.other&&s.world.people[q.other])link(s,a.id,q.other,16,'一起踢过球的老朋友');
 }else{
  link(s,a.id,b.id,yes?10:q.k===2?-4:2,label);
  link(s,coach,yes?b.id:a.id,yes?4:6,label);
  if(q.broken&&yes&&bond(s,coach,a.id)<50)link(s,coach,a.id,5,'三方谈话修复承诺裂痕');
  if(q.broken&&yes&&bond(s,coach,a.id)>=50)remember(s,'dressingRoom','化解'+a.name+'的出场矛盾');
  q.done=true;q.last=key;
 }
 m.resolution='与你的关系　'+a.name+' '+showBond(bond(s,coach,a.id))+'　'+b.name+' '+showBond(bond(s,coach,b.id))+'。两人之间 '+showBond(bond(s,a.id,b.id))+'。';eventLog(s,s.club,'更衣室',a.id,m.title+' · '+label);
 return true;
}
