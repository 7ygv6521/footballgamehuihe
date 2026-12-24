import {repair} from './stories.js';
import {hire,applicant,staffRoles} from './people.js';
import {bid,proposal,terms,withdraw} from './deals.js';
import {giveStart} from './retention.js';
import {solve,takeWarm,warm,cancelWarm} from './fast.js';
import {scenarios} from './digest.js';
import {renew,project,recruit,quote,focusPlayer,marketOpen,roster} from './deals.js';
import {retiring} from './talent.js';
const blank=()=>({filter:0,pos:-1,uid:'',out:'',newsClub:-1,newsKind:'all'});
let view=blank();
import {CLUBS,currentWeek,createSeason,table,recordResult} from './season.js';
import {advanceDate,waiting,answer,mine} from './calendar.js';
import {exchange,seeded} from './world.js';
import {showManager} from './manager-view.js';
import {claim,fmt} from './honours.js';
import {read,change,active,select,slots,checkpoint,legacy,decode,install,rawSave,beginFixture} from './save.js';
import {identity,office,lobby,paintHeads,inspectPlayer} from './office.js';

const app=document.getElementById('app'),notice=document.getElementById('notice'),upload=document.getElementById('upload');
let s=null,tab='home',pick=1,busy=false,slot=1,formSlot=0,importSlot,timeout,stop=false;
function tell(message,keep=false){
 clearTimeout(timeout);notice.textContent=message;
 if(!keep)timeout=setTimeout(()=>{notice.textContent=''},4500);
}
let browsing=false;
function render(){
 app.innerHTML=s?office(s,tab,slot,pick,view):lobby(formSlot);paintHeads();
 const m=document.getElementById('manager');
 if(browsing||document.querySelector('.working')){
  for(const el of app.querySelectorAll('select,input,button,a')){
   if(/^(go|profile|scout|close|player|clubNews)(\/|$)/.test(el.dataset.do||''))continue;
   if(el.tagName==='A')el.removeAttribute('href');else el.disabled=true;
  }
 }else try{warm(s,s&&currentWeek(s))}catch{cancelWarm()}
 if(m){showManager(m,s,busy);m.querySelector('details').open=true}
}
function load(n){
 const value=read(n);if(!value)throw Error('此存档不存在');
 select(n);slot=n;view=blank();s=value;formSlot=0;tab='home';pick=1;render();
}
async function commit(edit){
 const next=await change(live=>{edit(live);return live},slot,s);
 s=next;
}
function free(){
 const n=slots.find(k=>!rawSave(k));
 if(!n)throw Error('需要一个空档。可以先导出备份，再选择要覆盖的位置。');
 return n;
}
async function write(n,value){
 const raw=rawSave(n);
 if(raw&&!confirm('将覆盖存档 0'+n+'。可读的旧进度将成为唯一的回退点，确认覆盖？'))return;
 await install(n,value,raw);load(n);
}
async function run(fn){
 if(busy)return;
 busy=true;app.setAttribute('aria-busy','true');
 try{await fn()}
 catch(e){
  if(s)try{s=read(slot);render()}catch{}
  tell('操作未完成。'+e.message,true);
 }finally{
  busy=false;app.removeAttribute('aria-busy');
  if(s&&tab==='boss')render();
 }
}
async function simulate(){
 const w=currentWeek(s);
 if(!w||waiting(s)||s.prepared!==w.kind+'-'+w.round)return;
 if(mine(s,w)&&!confirm('本场由助教按当前阵容和战术带队，结束后自动保存。继续？'))return;
 const games=w.games.filter(f=>f.away!==null&&!f.result);
 const start=structuredClone(s);
 start.history=[];start.inbox=[];start.stats={};
 stop=false;
 let cursor=0,done=0,failed=null,queue=Promise.resolve();
 games.sort((a,b)=>Number([b.home,b.away].includes(s.club))-Number([a.home,a.away].includes(s.club)));
 const supplied=takeWarm(start,w,games);
 const box=document.createElement('div');box.className='working';
 box.innerHTML='<div><small>比赛日</small><h3></h3><progress max="'+games.length+'"></progress><p>每场独立保存，停止后可继续。</p><button>本场结束后停止</button> <button class="browse">边等边查看球队</button></div>';
 const lines=games.map(f=>{
  const item=document.createElement('div');item.className='live-line';
  for(const text of [CLUBS[f.home],'待赛',CLUBS[f.away]]){
   const span=document.createElement('span');span.textContent=text;item.append(span);
  }
  box.querySelector('progress').before(item);return item.children[1];
 });
 document.body.append(box);
 box.querySelector('button').onclick=()=>{stop=true;box.querySelector('button').disabled=true};
 const toggle=box.querySelector('.browse');
 toggle.onclick=()=>{
  browsing=!browsing;box.classList.toggle('small',browsing);
  toggle.textContent=browsing?'查看赛况':'边等边查看球队';
  if(browsing){tab='team';render();window.scrollTo(0,0)}
 };
 function progress(){box.querySelector('h3').textContent='正在演算　'+done+' / '+games.length;box.querySelector('progress').value=done}
 progress();
 async function lane(){
  let worker;
  try{
   while(!stop&&!failed&&cursor<games.length){
    const i=cursor++,fixture=games[i];lines[i].textContent=supplied[i]?.then?'演算中':supplied[i]?'同步中':'比赛中';
    const result=(await supplied[i])||await solve(worker??=new Worker('./career-worker.js'),start,w,fixture);
    queue=queue.then(()=>commit(live=>{
     if(live.season!==start.season||!recordResult(live,fixture.id,result))throw Error('赛程发生变化，已停止');
    }));
    await queue;done++;progress();
    lines[i].textContent=result.home+' – '+result.away;
   }
  }catch(e){failed=e}finally{worker?.terminate()}
 }
 const concurrency=Math.min(games.length,(navigator.hardwareConcurrency||2)>=6?3:2);
 try{await Promise.all(Array.from({length:concurrency},lane));if(failed)throw failed}
 finally{cancelWarm();browsing=false;box.remove()}
 tab='home';render();tell('已保存 '+done+' 场比赛');
}
app.addEventListener('submit',e=>{
 e.preventDefault();if(e.target.id!=='create')return;
 run(async()=>{
  const coach=document.querySelector('#coach').value.trim();
  if(!coach||/[<>]/.test(coach))throw Error('请输入有效姓名');
  const seed=Number(document.querySelector('#seed').value),mode=document.querySelector('#mode').value;
  await write(formSlot,createSeason(Number(document.querySelector('#club').value),seeded(seed),null,{coach,seed,mode,scenario:document.getElementById('mission').value}));
 });
});
app.addEventListener('change',e=>{
 if(e.target.id==='club'){document.getElementById('club-note').innerHTML=identity(+e.target.value);return}
 if(e.target.id==='mission'){document.getElementById('mission-note').textContent=scenarios[e.target.value][1];return}
 const field=e.target.dataset.pick;if(!field||!s)return;
 const val=e.target.value;
 run(async()=>{
  if(field==='scoutGroup'){
   if(![0,1,2,3].includes(+val))return;
   await commit(l=>l.world.clubs[l.club].scoutGroup=+val);
   render();tell('下次考察将按这个位置寻找');return;
  }
  if(field.startsWith('train/')){
   await commit(l=>{if(!focusPlayer(l,field.split('/')[1],+val))throw Error('专项名单已满，请先让另一名队员退出')});
   render();return;
  }
  if(['marketFilter','marketPos','out','newsKind','newsClub'].includes(field)){
   if(field==='marketFilter')view.filter=+val;
   if(field==='marketPos')view.pos=+val;
   if(field==='out')view.out=val;
   if(field==='newsClub')view.newsClub=+val;
   if(field==='newsKind')view.newsKind=val;
   if(field.startsWith('market'))view.out=view.uid='';
   render();return;
  }
  await commit(live=>{
   const plan=live.plan;
   if(field.startsWith('starter/')){
    const i=Number(field.split('/')[1]),j=plan.starters.indexOf(+val);
    if(j>=0)plan.starters[j]=plan.starters[i];
    plan.starters[i]=+val;
   }else if(['formation','order','lane'].includes(field))plan[field]=field==='formation'?+val:val;
  });render();
 });
});
upload.onchange=()=>run(async()=>{
 const file=upload.files[0];upload.value='';if(!file)return;
 if(file.size>5000000)throw Error('文件过大，请选择生涯 JSON');
 await write(importSlot,decode(await file.text()));
});
app.addEventListener('click',e=>{
 const b=e.target.closest('button[data-do],button[data-award]');if(!b)return;
 const [cmd,a,value]=(b.dataset.do||'claim').split('/');
 if(browsing&&busy){
  if(cmd==='scout'){const d=document.getElementById('player-info');d.innerHTML=inspectPlayer(s,a);d.showModal();paintHeads();return}
  if(cmd==='close'){document.getElementById('player-info').close();return}
  if(cmd==='go')tab=a;
  else if(cmd==='player'||cmd==='profile'){tab='team';pick=+a}
  else if(cmd==='clubNews'){tab='news';view.newsClub=+a;view.newsKind='all'}
  else return;
  render();window.scrollTo(0,0);return;
 }
 run(async()=>{
  if(cmd==='menu'){formSlot=0;s=null;render();return}
  if(cmd==='load'){load(+a);return}
  if(cmd==='new'){s=null;formSlot=+a;render();return}
  if(cmd==='legacy'){await write(free(),decode(legacy()));return}
  if(cmd==='copy'){await write(free(),decode(JSON.stringify(s)));return}
  if(cmd==='import'){importSlot=+a;upload.click();return}
  if(cmd==='restore'){const old=checkpoint();if(!old)throw Error('回退点不可用');await write(+a,old);return}
  if(cmd==='export'||cmd==='rescue'){
   const link=document.createElement('a');
   link.href=URL.createObjectURL(new Blob([cmd==='rescue'?JSON.stringify(checkpoint()):rawSave(+a)],{type:'application/json'}));
   link.download=cmd==='rescue'?'Football-V62-previous.json':'Football-V6-save-'+a+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),5000);return;
  }
  if(cmd==='hire'){
   const q=applicant(s,s.club,+a,+value);
   if(!confirm('聘任'+q.name+'担任'+staffRoles[a][0]+'至赛季末，支付 '+q.fee/10+' 万？'))return;
   await commit(l=>{if(!hire(l,+a,+value))throw Error('岗位已满或周转金不足')});
   tell(q.name+' 已加入教练组');render();return;
  }
  if(cmd==='repair'){
   if(!confirm('约定接下来的三轮联赛结束前再出场两次，替补与杯赛也计入。兑现后撤回离队意愿，失信扣 28 点信任。本赛季只能向他提出一次，确定吗？'))return;
   await commit(l=>{if(!repair(l,a))throw Error('暂时无法挽留')});
   tab='home';render();window.scrollTo(0,0);return;
  }
  if(cmd==='withdraw'){
   if(!confirm('拒绝还价后球员将转投对方，退出竞价？'))return;
   await commit(l=>{if(!withdraw(l,a))throw Error('报价已失效')});view=blank();render();tell('已退出竞价，未扣款');return;
  }
  if(cmd==='bid'){
   const k=+b.dataset.do.split('/')[3],d=proposal(s,a,value,k);
   if(d.reason)throw Error(d.reason);
   const name=s.world.people[a].name;
   if(!confirm('以'+terms[k]+'争取'+name+'，周薪 '+d.salary/10+' 万，若签约将由他取代'+s.world.people[value].name+'，签约支出 '+d.cost/10+' 万。'+(k===2?'须按约出场 4 次。':'')+'可能收到还价，落选将由对手签下。确认报价？'))return;
   let result;
   await commit(l=>{result=bid(l,a,value,k);if(!result)throw Error('转会条件有变化，请重新查看')});
   if(result==='counter'){view.uid=a;view.out=value;render();tell('经纪人提出还价，尚未扣款');document.querySelector('.auction')?.scrollIntoView({block:'center'});return}
   view=blank();
   if(result==='won'){tab='team';pick=s.world.clubs[s.club].shirts.indexOf(a)+1}
   window.scrollTo(0,0);render();tell(result==='won'?name+' 接受了合同。'+(k===2?'已登记四次出场承诺。':''):name+' 选择了'+s.world.clubs[d.b.c].name+'，未扣款。');return;
  }
  if(cmd==='give'){
   const shirt=Number(document.getElementById('promise-'+a).value);
   await commit(l=>{if(!giveStart(l,a,shirt))throw Error('首发计划有变化，请重新选择')});
   tell('已调整首发计划，可在战术页继续修改');render();return;
  }
  if(cmd==='scout'){
   const dialog=document.getElementById('player-info');dialog.innerHTML=inspectPlayer(s,a);dialog.showModal();paintHeads();return;
  }
  if(cmd==='close'){document.getElementById('player-info').close();return}
  if(cmd==='clubNews'){
   view.newsClub=+a;view.newsKind='all';tab='news';render();window.scrollTo(0,0);return;
  }
  if(cmd==='target'||cmd==='compare'){
   if(tab!=='market'||cmd==='compare'||b.closest('.bids'))view=blank();
   const top=app.querySelector('.transfers .table')?.scrollTop;
   tab='market';view.uid=a;view.out='';render();
   const list=app.querySelector('.transfers .table');
   if(top!=null)list.scrollTop=top;
   else list?.querySelector('.mine')?.scrollIntoView({block:'nearest'});
   if(innerWidth<=850)document.querySelector('[data-pick=out]')?.closest('section').scrollIntoView();
   return;
  }
  if(cmd==='profile'){pick=+a;tab='team';render();window.scrollTo(0,0);return}
  if(['sign','build','renew'].includes(cmd)){
   const message=cmd==='sign'?'用 '+s.world.people[a].name+' 接替 '+s.world.people[value].name+'，立即变更合同和注册名单？':cmd==='build'?'确认拨款扩建？本季只能建设一项。':'确认支付签字费并续约两季？';
   if(!confirm(message))return;
   await commit(live=>{
    const ok=cmd==='sign'?recruit(live,a,value):cmd==='build'?project(live,a):renew(live,a);
    if(!ok)throw Error('条件已变化，请重新选择');
   });
   if(cmd==='sign'){view=blank();pick=s.world.clubs[s.club].shirts.indexOf(a)+1;tab='team';window.scrollTo(0,0)}
   tell(cmd==='sign'?'新援已进入名单，请检查首发。':cmd==='build'?'设施已升级':'已完成续约');render();return;
  }
  if(cmd==='go'){
   tab=a;
   if(a==='mail'&&s.inbox.some(m=>!m.read))await commit(l=>l.inbox.forEach(m=>m.read=true));
   render();window.scrollTo(0,0);return;
  }
  if(cmd==='player'){pick=+a;render();return}
  if(cmd==='play'){
   const w=currentWeek(s),f=mine(s,w);
   if(!f||waiting(s)||s.prepared!==w.kind+'-'+w.round)return;
   s=await beginFixture(slot,s);
   location.assign('./index.html?season='+s.season+'&fixture='+encodeURIComponent(f.id)+'&slot='+slot+'&token='+encodeURIComponent(s.matchToken));return;
  }
  if(cmd==='parallel'){
   await commit(l=>{l.world.parallel=!l.world.parallel});
   render();return;
  }
  if(cmd==='simulate'){await simulate();return}
  if(cmd==='next'){
   const departures=roster(s,s.club).filter(p=>s.world.contracts[p.id].until===s.season||retiring(s,p));
   if(departures.length&&!confirm('未续约或退役 · '+departures.map(p=>p.name).join('、')+'。进入新赛季后将由青训补入，继续吗？'))return;
   view=blank();s=await change(l=>currentWeek(l)?null:createSeason(l.club,seeded(l.world.seed+l.season*7381),l),slot,s);
   tab='home';render();return;
  }
  if(cmd==='swap'){
   const other=Number(document.querySelector('#swap').value);
   await commit(l=>{if(!exchange(l,l.club,pick,l.club,other))throw Error('无法交换这两名球员')});
   pick=other;tell('名单已更新');render();return;
  }
  if(cmd==='claim'){
   const {award,trait}=b.dataset;
   await commit(l=>{if(!claim(l.manager,award,trait))throw Error('已选择或超出上限')});
   tell((trait==='prestige'?'威望':'激励')+'已提升至 '+fmt(s.manager[trait]));
  }
  if(cmd==='answer'){
   await commit(l=>{if(!answer(l,a,value))throw Error('该决定已处理')});tab='home';
  }
  if(cmd==='advance'){
   if(marketOpen(s)&&s.world.clubs[s.club].trades<2&&!confirm('推进日历将关闭当前转会窗口，继续吗？'))return;
   await commit(l=>advanceDate(l,table(l)));tab=waiting(s)?'mail':'home';
  }
  render();
 });
});
window.addEventListener('storage',e=>{
 if(!busy&&s&&e.key==='football-v62-'+slot){s=read(slot);render()}
});
try{
 const query=new URLSearchParams(location.search);
 const n=slots.includes(+query.get('return'))?+query.get('return'):active();
 if((query.has('return')||query.has('career'))&&read(n))load(n);else render();
}catch(e){s=null;try{render();tell(e.message,true)}catch{app.textContent='无法访问本机存档。请允许浏览器存储后重新打开。'}}
