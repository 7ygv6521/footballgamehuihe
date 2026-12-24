import {repairPlan} from './stories.js';
import {level,traits,culture} from './people.js';
import {character,candidates,raceList} from './office62.js';
import {liveBid} from './deals.js';
import {styles} from '../coach/policy.js';
import {clubReport,reportLink,race,dossier,promiseAction} from './retention.js';
export const inspectPlayer=(s,id)=>dossier(s,id,who);
import {snapshot,scenarios} from './digest.js';
import {CLUBS,table,currentWeek,cupWinner,label,availableEnergy,ban} from './season.js';
import {matchDay,dateLabel,mine} from './calendar.js';
import {group,grades,club,years,rating,skills,focusNames,badge,wage,retiring,retireAge} from './talent.js';
import {marketOpen,renewal,ceiling,payroll,trainingLimit,grounds,project,roster,quote} from './deals.js';
import {esc,money,mark,opts,select,btn,card,grid,row} from './club-dialog.js';
import {loadGamePortraits,getGamePortrait} from '../presentation/portrait-catalog.js';

let images;
export async function paintHeads(){
 const heads=[...document.querySelectorAll('canvas[data-head]')];
 if(!heads.length)return;
 images??=loadGamePortraits(async name=>{
  const im=new Image();im.src=globalThis.offlineImages?.[name]||'./assets/'+name;await im.decode();return im;
 });
 if(!await images)return;
 for(const el of heads){
  const img=getGamePortrait(...el.dataset.head.split(',').map(Number));
  if(!img||!el.isConnected)continue;
  const size=104/Math.max(img.sw,img.sh);
  el.getContext('2d').drawImage(img.image,img.sx,img.sy,img.sw,img.sh,(112-img.sw*size)/2,108-img.sh*size,img.sw*size,img.sh*size);
 }
}
const head=p=>'<canvas class="avatar" width="112" height="112" data-head="'+esc(p.portrait)+'" aria-hidden="true"></canvas>';
export const peopleName=(s,k)=>esc(s.world.people[k]?.name||s.world.alumni[k]?.name||'已离队');
const who=(s,p)=>'<div class="person">'+head(p)+'<div><h3>'+esc(p.name)+' <strong>'+rating(p)+'</strong></h3><small>'+esc(p.primaryPos)+' · '+years(s,p)+' 岁 · '+esc(p.drive)+'</small></div></div>';
const linkTo=(s,id)=>btn('profile/'+(club(s).shirts.indexOf(id)+1),peopleName(s,id),'link');
const stat=(title,val)=>'<div><small>'+title+'</small><b>'+val+'</b></div>';
const list=(s,arr)=>arr.map(n=>'<article class="ticker"><small>'+dateLabel(s,n.day).slice(5,10)+'　'+esc(n.what)+'</small><div><b>'+CLUBS[n.c]+'　'+esc(n.name)+'</b><p>'+esc(n.detail)+'</p></div></article>').join('')||'<p>暂无变化</p>';
export function playerCard(s,p){
 const t=club(s),a=s.world.contracts[p.id],deal=renewal(s,p);
 return who(s,p)+character(s,p)+'<div class="line"><small>信任 '+p.trust+' · '+badge(p)+'</small><small>成长空间 '+p.room+' 点</small></div>'+
 '<p>周薪 '+money(a.wageK)+'　'+(retiring(s,p)?'本季后退役':'合约至第 '+a.until+' 季')+'</p>'+
 (a.until===s.season&&!retiring(s,p)?deal.reason?'<p class="warn">'+deal.reason+'</p>':btn('renew/'+p.id,'续约两季 · 周薪 '+money(deal.salary)+'<br>签字费 '+money(deal.cost),'primary'):'')+
 '<p>信任影响续约要价，低于 28 拒绝续约。精神仍是独立比赛属性。</p>'+
 (repairPlan(s,p)?btn('repair/'+p.id,'挽留 · 第 '+repairPlan(s,p)+' 轮前再出场 2 次','primary'):'')+
 '<div class="line"><small>专项训练 · '+p.xp+' / 80'+(Object.hasOwn(t.training,p.id)?' · 本期 +'+(24+t.facilities.training*4+level(t,2)*4+2*(traits(s,p).work-3)):'')+'</small>'+focusControl(t,p)+'</div>';
}
const focusControl=(t,p)=>select('train/'+p.id,{'-1':'不参加',...focusNames},t.training[p.id]??-1);
function promises(s){
 const arr=s.promises.map(q=>{
  const v=q.actual??((s.stats[q.uid]?.teams[s.club]?.games||0)-q.start);
  return '<article><div class="line">'+(club(s).shirts.includes(q.uid)?linkTo(s,q.uid):peopleName(s,q.uid))+'<strong>'+(q.done||'第 '+q.deadline+' 轮截止')+'</strong></div><p>'+(q.repair?'挽留 · ':q.contract?'签约 · ':'')+'出场 '+v+' / '+q.need+' 次 · 包含杯赛与替补</p><progress max="'+q.need+'" value="'+v+'"></progress>'+promiseAction(s,q)+'</article>';
 });
 return arr.join('')||'<p>收到出场请求后，可以给球员机会，也可以明确拒绝。</p>';
}
function academyList(s){
 return s.prospects.map(id=>{
  const p=s.world.people[id];
  return '<article>'+who(s,p)+'<div class="line"><small>成长空间 '+p.room+' 点</small>'+btn('target/'+id,'比较并提拔','link')+'</div></article>';
 }).join('')||'<p>本届学员全部进入一队。</p>';
}
export function training(s){
 const t=club(s),players=roster(s,s.club).sort((a,b)=>Number(Object.hasOwn(t.training,b.id))-Number(Object.hasOwn(t.training,a.id))||years(s,a)-years(s,b));
 return '<div class="cols"><div>'+card('专项训练　'+Object.keys(t.training).length+' / '+trainingLimit(t),
 '<p>第 6、12、18 轮结算。每次专项基础积累 '+(24+t.facilities.training*4)+' 点，培养师增加 '+(4*level(t,2))+' 点，自律再调整 −4 至 +4 点。每场出场另加 6 点（≤22 岁）、4 点（23–28 岁）或 1 点（29 岁起）。满 80 点提升一项能力，成长空间消耗 1。每次结算最多提升一次。</p>'+
 grid(['球员','年龄','位置分','积累','空间','训练计划'],players.map(p=>row([linkTo(s,p.id),years(s,p),rating(p),p.xp,p.room,focusControl(t,p)],Object.hasOwn(t.training,p.id))))+
 '<p>门将只练守门专项。精神不靠训练提升。出场和训练积累随球员保留，专项名单每季重选。</p>')+
 card('训练与年龄变化',list(s,s.news.filter(n=>n.c===s.club&&['成长','年龄变化'].includes(n.what))))+
 '</div><div>'+card('本届青训生',academyList(s)+'<p>换掉同组队员即可进入 23 人名单。未签下者会优先填补同位置离队空缺，余下名额季末释放。</p>')+card('更衣室承诺',promises(s))+'</div></div>';
}
const tabNames=['全部','自由球员','交换','青训'];
export function marketView(s,state){
 const t=club(s),w=s.world,open=marketOpen(s);
 const pool=[...s.prospects,...w.free,...s.listed].filter(id=>!s.signed.includes(id));
 const source=id=>s.prospects.includes(id)?3:w.free.includes(id)?1:2;
 const items=pool.map(id=>w.people[id]).filter(p=>(!state.filter||source(p.id)===state.filter)&&(state.pos<0||group(p)===state.pos)).sort((a,b)=>rating(b)-rating(a)||a.id.localeCompare(b.id));
 const player=items.find(p=>p.id===state.uid)||items[0];
 const filters='<div class="actions">'+select('marketFilter',tabNames,state.filter)+select('marketPos',{'-1':'全部位置',...grades},state.pos)+'</div>';
 const intro='<div class="metrics">'+stat('窗口',open?'开放 · '+(2-t.trades)+' 笔':'已关闭')+stat('可用资金',money(t.balance))+stat('周薪总额',money(payroll(s,t)))+stat('签约周薪上限',money(ceiling(t)))+'</div>';
 const names=grid(['候选','位置','岁','评分','空间','来源'],items.map(p=>row([btn('target/'+p.id,esc(p.name),'link'),grades[group(p)],years(s,p),rating(p),p.room,liveBid(s,p.id)?'<span class="warn">竞价</span>':s.discovered.includes(p.id)?'球探':CLUBS[w.contracts[p.id].club]||tabNames[source(p.id)]],player===p)));
 let compare='<p>没有符合要求的人选，请调整筛选条件。</p>';
 if(player){
  const possible=roster(s,s.club).filter(p=>group(p)===group(player)).sort((a,b)=>rating(a)-rating(b));
  const pick=possible.find(p=>p.id===state.out)||possible.find(p=>!quote(s,t.id,player.id,p.id).reason)||possible[0];
  const d=quote(s,t.id,player.id,pick.id);
  const diff=x=>x>0?'<strong>+'+x+'</strong>':x<0?'<span class="warn">'+x+'</span>':'·';
  compare=who(s,player)+character(s,player)+'<small>成长空间 '+player.room+' 点 · 预计 '+retireAge(player)+' 岁退役</small>'+'<p>'+(source(player.id)===2?'与'+CLUBS[d.source]+'互换球员，结算差价。':'空出一个名额，原球员将离队。')+' 新合同三季。</p>'+
  '<div class="line">送出 '+select('out',Object.fromEntries(possible.map(p=>[p.id,p.name+' · '+rating(p)+' 分'])),pick.id)+'</div>'+
  (liveBid(s,player.id)?'<details><summary>展开 12 项能力对比</summary>':'')+
  '<div class="diffs">'+skills.map((x,i)=>'<div><small>'+x+'</small><b>'+player.attributes[i]+'</b> '+diff(player.attributes[i]-pick.attributes[i])+'</div>').join('')+'</div>'+(liveBid(s,player.id)?'</details>':'')+
  '<p>新周薪 '+money(d.salary)+'（净变动 '+money(d.salary-wage(s,pick))+'）<br>签约后资金 '+money(t.balance-d.cost)+' · 含离队补偿 '+money(d.exit)+'</p>'+
  (d.reason?'<p class="warn">'+esc(d.reason)+'</p>':candidates(s,player,pick,btn('sign/'+player.id+'/'+pick.id,'确认'+(source(player.id)===3?'提拔':'签约')+'　'+(d.cost>=0?'支出 ':'收入 ')+money(Math.abs(d.cost)),'primary')));
 }
 const end=roster(s,t.id).filter(p=>w.contracts[p.id].until===s.season||retiring(s,p));
 return intro+raceList(s)+'<div class="cols transfers"><div>'+card('球探名单',names+'<p>季前和联赛第 9 轮后各开放一次。推进到下一轮即关闭，每队每窗两笔。必须同组换人，待兑现承诺的球员不能送走。评分按位置关键能力折算，空间为剩余可成长点数。</p>',filters)+'</div><div>'+card('引援比较',compare)+card('本季合同到期 · '+end.length,end.map(p=>'<div class="line contract">'+linkTo(s,p.id)+'<small>'+esc(p.primaryPos)+' · '+(retiring(s,p)?'退役':renewal(s,p).reason||'可续约')+'</small></div>').join('')||'<p>没有即将到期的合同。</p>')+'</div></div>';
}
export function finances(s){
 const t=club(s),left=18-table(s).find(x=>x.club===s.club).played;
 const home=s.weeks.filter(w=>w.kind==='league').flatMap(w=>w.games.filter(f=>f.home===s.club&&!f.result)).length;
 const budget=t.balance+left*(1360-payroll(s,t))+home*(850+120*t.facilities.stand)-170*Object.values(t.facilities).reduce((a,b)=>a+b,0)*(left>0?1:0);
 return '<div class="metrics">'+stat('可用资金',money(t.balance))+stat('剩余工资',money(left*payroll(s,t)))+stat('基础收支后',money(budget))+stat('未还垫款',money(t.debt||0))+'</div>'+
 card('建设计划 · 每季一项','<div class="slots">'+Object.entries(grounds).map(([k,[title,_,desc]])=>{
  const {reason,cost}=project(s,k,s.club,true);
  return '<article><h4>'+title+'　<strong>'+t.facilities[k]+' / 3</strong></h4><p>'+desc+'</p>'+(reason?'<small>'+reason+'</small>':btn('build/'+k,'扩建 · '+money(cost)))+'</article>';
 }).join('')+'</div><p>基础测算计入剩余联赛分成、门票、工资和每级 17 万维护费，未计奖金、杯赛、续约、董事会及未来交易。联赛结算先归还周转垫款，超过 3,200 万的结余由董事会提取 60%。</p>');
}

export function gameNotes(s,f){
 if(!f.lineups)return '';
 const report=f.report;
 const plays=report?'<div class="plays">'+['射门','带球','传球'].map((name,i)=>{
  const a=report.counts[0][i],b=report.counts[1][i];
  return '<div><span>'+a+'</span><small>'+name+'动作</small><span>'+b+'</span></div>';
 }).join('')+'</div>'+
 report.goals.map(([r,c,id,a,b,kind])=>'<div class="goal-line"><small>第 '+r+' 回合</small><b>'+a+' – '+b+'</b><span>'+CLUBS[c]+'　'+(id?reportLink(s,id)+(kind==='own'?' 乌龙':''):'未记录得分者')+'</span></div>').join(''):'';
 const legacy=!report?[f.home,f.away].map(c=>{
  const missing=(f.home===c?f.result.home:f.result.away)-(f.lineups[c]||[]).reduce((a,l)=>a+l[1],0);
  return missing>0?'<small>'+CLUBS[c]+' · 旧记录有 '+missing+' 球未归入个人统计</small>':'';
 }).join(''):'';
 return plays+legacy+[f.home,f.away].map(c=>{
  const players=f.lineups[c]||[];
  if(!players.length)return '';
  const lines=players.filter(([,g,a])=>g||a).map(([id,g,a])=>peopleName(s,id)+(g?' '+g+'球':'')+(a?' '+a+'助':''));
  return '<div class="squad"><b>'+CLUBS[c]+'</b>　'+lines.join('　')+'<small>'+players.map(([id])=>reportLink(s,id)).join(' · ')+'</small></div>';
 }).join('');
}
export function scoutView(s){
 const w=currentWeek(s),g=mine(s,w);
 if(!g)return '';
 const c=g.home===s.club?g.away:g.home,team=club(s,c);
 const last=s.weeks.flatMap(w=>w.games).filter(f=>f.result&&[f.home,f.away].includes(c));
 const form=last.slice(-5).map(f=>{
  const d=(f.result.home-f.result.away)*(c===f.home?1:-1);
  return '<span class="form f'+Math.sign(d)+'">'+(d>0?'胜':d<0?'负':'平')+'</span>';
 }).join('');
 const stars=roster(s,c).slice(0,16).filter((p,i)=>!ban(s,w.kind,c,i+1)).sort((a,b)=>((s.stats[b.id]?.goals||0)-(s.stats[a.id]?.goals||0))||rating(b)-rating(a)).slice(0,2);
 const h2h=last.filter(f=>[f.home,f.away].includes(s.club)).at(-1);
 const fatigue=s.plan.starters.filter(n=>ban(s,w.kind,s.club,n)||availableEnergy(s,w,s.club,n)<75);
 return card('对手简报 · '+team.name,'<div class="rival">'+mark(c,'sm')+'<div><b>'+esc(s.world.people[team.boss].name)+' · '+styles[s.world.people[team.boss].profile.style]+'</b><small>'+culture(c)[0]+' · 声望 '+team.reputation+'</small></div>'+btn('clubNews/'+c,'球队档案','link')+'</div><div class="line"><small>近五场 · 含杯赛常规时间</small><div>'+(form||'暂无战绩')+'</div></div>'+
 stars.map(p=>'<article class="line">'+who(s,p)+'<small>'+(s.stats[p.id]?.goals||0)+' 球 · '+(s.stats[p.id]?.assists||0)+' 助</small></article>').join('')+
 (h2h?'<p>最近交手　'+CLUBS[h2h.home]+' '+h2h.result.home+' – '+h2h.result.away+' '+CLUBS[h2h.away]+'</p>':'')+
 (fatigue.length?'<p class="warn">本队首发需留意　'+fatigue.map(n=>peopleName(s,club(s).shirts[n-1])+(ban(s,w.kind,s.club,n)?'停赛':'体能 '+Math.round(availableEnergy(s,w,s.club,n)))).join('、')+'</p>':''),
 btn('go/tactics','排兵布阵','link'));
}
export function miniHub(s){
 const t=club(s),urgent=s.promises.some(q=>!q.done);
 const expiring=roster(s,s.club).filter(p=>s.world.contracts[p.id].until===s.season||retiring(s,p));
 const last=s.weeks.flatMap(w=>w.games).filter(g=>g.result&&[g.home,g.away].includes(s.club)).at(-1);
 return (urgent?card('待兑现的出场承诺',promises(s),btn('go/team','调整名单','link')):'')+
 (marketOpen(s)?card(s.day<0?'季前窗口':'冬季窗口','<p>本次还可签 '+(2-t.trades)+' 人。推进日历后关窗，续约和专项训练仍可调整。</p><div class="actions">'+btn('go/market','查看引援')+btn('go/academy','安排训练')+'</div>'):!currentWeek(s)?
 card('季末交接','<p>合同到期或退役的球员共 '+expiring.length+' 人。离队时自动补入同组青训球员，每人支付 35 万或 65 万培养费。</p>',btn('go/market','处理合同','link')):'')+
 (last?card('上场战报 · '+CLUBS[last.home]+'　'+last.result.home+' – '+last.result.away+'　'+CLUBS[last.away],gameNotes(s,last),btn('go/calendar','全部赛果','link')):'')+race(s);
}
export function logView(s,state){
 const rows=table(s);
 const feed=s.news.filter(n=>(state.newsClub<0||state.newsClub===n.c)&&(state.newsKind==='all'||(state.newsKind==='move'?['签约','交换','提拔','离队','退役'].includes(n.what):state.newsKind===n.what)));
 const old=s.history.slice().reverse().map(h=>'<details><summary>第 '+h.season+' 赛季　'+(h.rank?'联赛第 '+h.rank+' 名':'上季记录')+'</summary>'+
 (h.decisions||[]).map(([k,v])=>'<p>'+esc(k)+' · '+esc(v)+'</p>').join('')+list({...s,season:h.season},h.news||[])+'</details>').join('');
 const transfers=s.news.filter(n=>n.c!==s.club&&['签约','交换','提拔'].includes(n.what)).length;
 const highlight=rows[0].played?CLUBS[rows[0].club]+' 以 '+rows[0].pts+' 分领跑，领先次席 '+(rows[0].pts-rows[1].pts)+' 分':'新赛季揭幕在即';
 return '<div class="cols"><div>'+card(highlight,'<p>其他九队已登记 '+transfers+' 次引援。可查看各队的合同与球员变化。</p><div class="actions">'+select('newsClub',{'-1':'所有俱乐部',...CLUBS},state.newsClub)+select('newsKind',{all:'全部动态',move:'人员流动',成长:'训练成长',续约:'续约',基建:'建设',换帅:'换帅',聘任:'员工',回访:'回访',回应:'球员回应'},state.newsKind)+'</div><div class="feed">'+list(s,feed)+'</div>')+'</div><div>'+clubReport(s,state.newsClub)+card('承诺记录',promises(s))+card('历季回顾',old||'<p>完成第一个赛季后，可回顾历年决定和球队变化。</p>')+'</div></div>';
}

export function mandatePanel(s,full=false){
 const m=s.world.mandate,end=!currentWeek(s);
 if((!m||m.type==='free'||m.closed&&m.rows.at(-1)?.season!==s.season)&&!end&&!full)return '';
 const u=snapshot(s,table(s),cupWinner(s)),played=table(s)[0].played;
 const summary=end?card('赛季复盘','<div class="review">'+stat('联赛积分',u.points)+stat('能力提升',u.growth+' 次')+stat('兑现承诺',u.kept+' 次')+stat('资金变化',money(u.net))+'</div>'):'';
 if(!m||m.type==='free')return summary;
 const [title,goal]=scenarios[m.type];
 const detail=m.type==='roots'?'青训出场　'+u.prospects.map(([name,n])=>esc(name)+' '+n).join(' · '):
  m.type==='rebuild'?'现金 '+money(u.cash)+' · 待还 '+money(u.debt):
  '联赛 '+(m.rows.some(r=>r.league)||played===18&&u.league?'已夺冠':'尚未夺冠')+'　杯赛 '+(m.rows.some(r=>r.cup)||u.cup?'已夺冠':'尚未夺冠');
 return summary+card(title+' · '+(m.closed||'第 '+(m.rows.length+1)+' / 3 季'),'<p>'+goal+'</p>'+
 ((!m.closed||m.rows.at(-1).season===s.season)?'<strong>'+detail+'</strong>':'')+
 m.rows.map(r=>'<p>第 '+r.season+' 季　联赛第 '+r.rank+' 名 · '+r.points+' 分'+(r.cup?' · 杯赛冠军':'')+' · 青训主力 '+r.youth+' 人</p>').join(''));
}
