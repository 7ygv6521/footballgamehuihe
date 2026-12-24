import {benchOffice,desk} from './office62.js';
import {culture} from './people.js';
import {promiseAction} from './retention.js';
import {reportLink} from './retention.js';
import {scenarios} from './digest.js';
import {CLUBS,table,currentWeek,label,ban,availableEnergy,cupWinner} from './season.js';
import {member,age,keep} from './world.js';
import {dateLabel,matchDay,mine,waiting,wages} from './calendar.js';
import {powerRank} from './honours.js';
import {PLAYER_DATA} from '../data/player-data.js';
import {levels,styles} from '../coach/policy.js';
import {slots,active,legacy,read,checkpoint} from './save.js';
import {esc,money,mark,opts,select,btn,card,grid,row,orders,lanes} from './club-dialog.js';
import {playerCard,marketView,training,finances,logView,miniHub,peopleName,scoutView,gameNotes,paintHeads,mandatePanel,inspectPlayer} from './studio.js';
export {esc,paintHeads,inspectPlayer};
const navs={home:'办公室',mail:'收件箱',team:'球队',tactics:'战术',academy:'青训',market:'转会',club:'经营',staff:'教练组',calendar:'日历',league:'赛事',news:'足坛',boss:'履历',save:'存档'};
const logo='<div class="brand"><svg width="32" height="36" viewBox="0 0 32 36" fill="none" aria-hidden="true"><path d="M2 2H30V17Q30 26 16 34Q2 26 2 17Z" fill="#c7f77c"/><path d="M7 9H25M7 14H14V24M25 14H19V24" stroke="#15322b" stroke-width="3.6"/></svg><div>足球战术教练<small>职业生涯　/　6.2</small></div></div>';
function recover(){
 const backup=checkpoint();
 if(!backup)return '';
 return card('最近回退点','<p>'+CLUBS[backup.club]+' · 第 '+backup.season+' 季 · '+dateLabel(backup)+'。跨季或覆盖已有存档前自动保留一份。三个位置共享，下一次覆盖会更新这份备份。</p><div class="actions">'+btn('rescue','导出回退点')+slots.map(n=>btn('restore/'+n,'恢复到 0'+n)).join('')+'</div>');
}
function files(open){
 return slots.map(n=>{
  let t,broken=false;
  try{t=read(n)}catch{broken=true}
  return '<section class="slot"><small>存档 0'+n+(open&&active()===n?' · 当前':'')+'</small><h3>'+(t?CLUBS[t.club]:broken?'存档异常':'空存档')+'</h3>'+
  '<p>'+(t?esc(t.world.people[t.world.managerId].name)+' · 第 '+t.season+' 赛季<br>'+dateLabel(t):'可新建生涯或导入备份')+'</p><div class="actions">'+
  (t?btn('load/'+n,'继续','primary')+btn('export/'+n,'导出'):broken?btn('export/'+n,'导出原文件'):'')+btn('new/'+n,t?'重新开档':'新建生涯',t?'':n===1?'primary':'')+btn('import/'+n,'导入')+'</div></section>';
 }).join('');
}
export function identity(c){
 const [type,how]=culture(c);
 return '<div class="identity">'+mark(c,'sm')+'<div><b>'+CLUBS[c]+' · '+type+'</b><small>'+how+'</small></div></div>';
}
export function lobby(n){
 return '<div class="lobby"><header>'+logo+'<a href="./index.html">友谊赛 ↗</a></header>'+
 (n?'<form id="create"><small>新建生涯　/　存档 0'+n+'</small><h1>签约执教</h1><label>主教练姓名<input required id="coach" maxlength="18" placeholder="输入姓名" value="林教练"></label><label>执教俱乐部<select id="club">'+opts(CLUBS,0)+'</select></label><div id="club-note">'+identity(0)+'</div><label>世界设定<select id="mode"><option value="classic">经典 · 沿用原版比赛名单</option><option value="random">随机 · 球队实力和球员能力有差异</option></select></label>'+
 '<label>执教委托<select id="mission">'+opts(Object.fromEntries(Object.entries(scenarios).map(([k,v])=>[k,v[0]])),'free')+'</select></label><p id="mission-note">'+scenarios.free[1]+'</p><label>世界种子<input type="number" min="1" max="4294967295" id="seed" value="'+(1+Math.floor(Math.random()*999999))+'" required></label><p>10 支球队 · 18 轮联赛 · 单场淘汰杯赛。签约后固定执教，合同、球员成长、球队设施和荣誉跨季保留。</p><div class="actions"><button class="primary" id="start-league">签约并进入办公室</button>'+btn('menu','返回')+'</div></form>':
 '<div class="hero"><small>主教练生涯　　 10 支球队　/　18 轮联赛　/　淘汰杯赛</small><h1>从第一份合同开始</h1><p>是让老将再踢一年，还是把首发留给刚出道的小将？<br>从你签约的那天起，这支球队由你带。</p><div class="crests">'+CLUBS.map((n,c)=>mark(c,"sm")).join("")+'</div></div><div class="slots">'+files(false)+'</div>'+recover()+
 '<p>本机自动存档。更换浏览器或文件位置前，请导出备份。</p>'+ (legacy()?btn('legacy','复制旧版生涯到空档'):''))
 +'</div>';
}
function nextAction(s){
 if(waiting(s))return btn('go/mail','处理决定　→','primary');
 const w=currentWeek(s);
 if(!w)return btn('next','进入下一赛季　→','primary');
 if(s.prepared!==w.kind+'-'+w.round)return btn('advance','推进日历　→','primary');
 return mine(s,w)?btn('play','执教本场　→','primary'):btn('simulate','完成本轮　→','primary');
}
function score(f){
 if(f.away===null)return '轮空';
 return f.result?f.result.home+' – '+f.result.away+(f.result.penalties?'（点球 '+f.result.penalties.join('–')+'）':''):'VS';
}
function standings(s,short=false){
 const rows=table(s),pos=rows.findIndex(t=>t.club===s.club);
 const lo=short?Math.max(0,Math.min(pos-2,5)):0;
 return grid(short?['#','球队','赛','净胜','分']:['#','球队','赛','胜','平','负','得','失','净胜','分'],rows.slice(lo,short?lo+5:10).map((t,i)=>row([lo+i+1,btn('clubNews/'+t.club,CLUBS[t.club],'link'),t.played,...(short?[]:[t.w,t.d,t.l,t.gf,t.ga]),t.gf-t.ga,'<b>'+t.pts+'</b>'],s.club===t.club)));
}
function mail(s,short,only=false){
 const list=[...s.inbox].sort((a,b)=>Number(Boolean(b.choices&&!b.answer))-Number(Boolean(a.choices&&!a.answer))).slice(0,only?1:short?3:undefined);
 return list.map(m=>'<article><small>'+dateLabel(s,m.day)+'</small><h4>'+esc(m.title)+'</h4><p>'+esc(m.body)+'</p>'+(m.uid&&s.world.clubs[s.club].shirts.includes(m.uid)?btn('profile/'+(s.world.clubs[s.club].shirts.indexOf(m.uid)+1),'查看球员','link'):'')+
 (m.answer?'<strong>已选择　'+esc(m.answer)+'</strong>'+(m.follow?'<p>'+esc(m.follow)+'</p>':''):m.choices&&m!==waiting(s)?'<small>请先处理上方的决定</small>':m.choices?'<div class="actions">'+m.choices.map(([k,t])=>btn('answer/'+m.id+'/'+k,esc(t))).join('')+'</div>':'')+'</article>').join('')||'<p>暂无消息</p>';
}
function home(s){
 const w=currentWeek(s),f=mine(s,w),t=s.world.clubs[s.club],rows=table(s),rank=rows.findIndex(r=>r.club===s.club);
 const action=s.prepared===w?.kind+'-'+w?.round;
 const headline=w?'<div class="line"><small>'+label(w)+'　 /　'+dateLabel(s,matchDay(w))+'</small><small>'+ (f?(s.club===f.home?'主场':'客场'):'本轮')+'</small></div>'+
 (f?'<div class="versus"><div>'+mark(f.home)+'<b>'+CLUBS[f.home]+'</b></div><i>VS</i><div>'+mark(f.away)+'<b>'+CLUBS[f.away]+'</b></div></div>':
 '<h2>'+(w.games.some(g=>g.result&&[g.home,g.away].includes(s.club))?'本队比赛已结束':'本轮没有本队比赛')+'</h2>')+
 '<div class="actions">'+nextAction(s)+(f&&action?btn('simulate','交给助教并完成本轮'):'')+btn('go/tactics','调整战术')+'</div>':
 '<small>赛季回顾</small><h2>联赛第 '+(rank+1)+' 名</h2><p>联赛冠军　'+CLUBS[rows[0].club]+'　 /　 杯赛冠军　'+CLUBS[cupWinner(s)]+'</p><p>年度最佳教练　'+esc(s.bestName||s.world.people[s.world.clubs[s.best].boss]?.name)+'</p>'+nextAction(s);
 const games=s.weeks.flatMap(w=>w.games.filter(g=>g.result&&[g.home,g.away].includes(s.club))).slice(-5).reverse();
 return '<div class="metrics">'+[['联赛排名',rows[rank].played?(rank+1)+' / 10':'未赛'],['联赛积分',rows[rank].pts],['赛季目标','前 '+t.target+' 名'],['可用资金',money(t.balance)]].map(([a,b])=>'<div><small>'+a+'</small><b>'+b+'</b></div>').join('')+'</div>'+
 '<div class="cols"><div>'+(waiting(s)?'<section class="urgent"><small>等待你的决定</small>'+mail(s,true,true)+'</section>':'')+'<div class="match">'+headline+(action&&s.world.parallel?'<small data-warm></small>':'')+'</div>'+desk(s,promiseAction)+miniHub(s)+(waiting(s)?'':card('最新消息',mail(s,true),btn('go/mail','收件箱 ↗','link')))+'</div><div>'+
 mandatePanel(s)+scoutView(s)+card('联赛排名',standings(s,true),btn('go/league','全榜 ↗','link'))+
 card('近期赛果',games.length?games.map(g=>'<div class="result"><span>'+CLUBS[g.home]+'</span><b>'+score(g)+'</b><span>'+CLUBS[g.away]+'</span></div>').join(''):'<p>新赛季尚未开赛</p>')+'</div></div>';
}
function tactics(s){
 const p=s.plan,formation=PLAYER_DATA.formations[p.formation],w=currentWeek(s);
 const choices=Array.from({length:16},(_,i)=>i+1);
 const roster=p.starters.map((n,i)=>{
  const players=Object.fromEntries(choices.filter(m=>keep(m)===(i===0)).map(m=>[m,m+' '+member(s,s.club,m).name+(w&&ban(s,w.kind,s.club,m)?' · 停赛':'')]));
  return '<div class="line starter"><small>'+formation.roles[i]+'</small>'+select('starter/'+i,players,n)+'</div>';
 }).join('');
 const pitch='<div class="pitch"><div class="circle"></div>'+formation.cells.map(([x,y],i)=>'<div class="dot" style="left:'+(10+y*10)+'%;top:'+(92-x*7.6)+'%"><b>'+p.starters[i]+'</b><small>'+esc(member(s,s.club,p.starters[i]).name)+'</small></div>').join('')+'</div>';
 return card('比赛计划','<div class="actions">阵型 '+select('formation',PLAYER_DATA.formations.map(a=>a.name),p.formation)+' 战术 '+select('order',orders,p.order)+' 方向 '+select('lane',lanes,p.lane)+'</div>')+
 '<div class="cols">'+pitch+card('首发阵容',roster+'<p>选择首发队员会交换位置。停赛球员由助教临时替补。</p>')+'</div>';
}

function team(s,pick){
 const t=s.world.clubs[s.club],w=currentWeek(s);
 const uid=t.shirts[pick-1],p=s.world.people[uid];
 const alternatives=Object.fromEntries(t.shirts.map((id,i)=>[i+1,(i+1)+' '+s.world.people[id].name]).filter(([n])=>n!==pick&&keep(n)===keep(pick)));
 const rows=t.shirts.map((id,i)=>{
  const n=i+1,a=s.world.people[id],stats=s.stats[id],banCount=w?ban(s,w.kind,s.club,n):0;
  return row([n,btn('player/'+n,esc(a.name),'link'),esc(a.primaryPos),age(a,s.season),Math.round(availableEnergy(s,w,s.club,n))+'%',banCount?'停 '+banCount:n>16?'储备':s.plan.starters.includes(n)?'首发':'替补',stats?.games||0,stats?.goals||0,stats?.assists||0],n===pick);
 });
 const attrs=['跑动','带球','体能','传球','停球','盘带','射门','抢断','身体','精神','头球','守门'];
 const prefs=['传球 / 带球','稳健 / 冒险','传球 / 射门','留守 / 前插','站位 / 上抢','内收 / 拉边','自主 / 服从','谨慎 / 凶狠'];
 const stats=s.history.slice().reverse().flatMap(h=>(h.stats||[]).filter(a=>a[0]===uid).map(([,c,n,g,go,as])=>row([h.season,CLUBS[c],n,g,go,as])));
 return '<div class="teamcols">'+card('注册名单',grid(['号','姓名','位置','年龄','下场体能','角色','场','球','助'],rows)+'<p>1–16 号进入比赛名单。选择队员后可交换号码，门将只能与门将互换。出场、进球与直接助攻统计含杯赛。</p>')+
 '<div>'+card('球员档案 · '+pick+' 号',playerCard(s,p)+'<div class="attrs">'+p.attributes.map((a,i)=>'<div>'+attrs[i]+' <b>'+a+'</b></div>').join('')+'</div>'+
 '<details><summary>个人偏好</summary>'+Object.entries(p.preferences).map(([k,val],i)=>'<p>'+prefs[i]+'　'+(val>0?'+':'')+val+'</p>').join('')+'</details>'+
 '<div class="actions"><select id="swap">'+opts(alternatives,null)+'</select>'+btn('swap','交换号码')+'</div><small>与储备队员交换时，接替对方的名单位置。</small>')+
 (stats.length?card('历年表现',grid(['季','球队','号','场','球','助'],stats)):'')+'</div></div>';
}
function calendar(s){
 const w=currentWeek(s);
 return card('赛季日历',s.weeks.map(a=>{
  const f=a.games.find(g=>[g.home,g.away].includes(s.club));
  const line=!f?(a.games.length?'无本队比赛':'对阵待定'):f.away===null?'本轮轮空':CLUBS[f.home]+'　'+score(f)+'　'+CLUBS[f.away];
  return '<details class="fixture '+(w===a?'today':'')+'"><summary>'+dateLabel(s,matchDay(a)).slice(5)+'　'+label(a)+'　'+line+'</summary>'+
   a.games.map(g=>'<p>'+CLUBS[g.home]+'　'+score(g)+'　'+(CLUBS[g.away]||'')+'</p>'+gameNotes(s,g)).join('')+'</details>';
 }).join(''),nextAction(s));
}
function league(s){
 const cups=s.weeks.filter(w=>w.kind==='cup').map(w=>'<h4>'+label(w)+'</h4>'+w.games.filter(f=>f.away!==null).map(f=>'<div class="result"><span>'+CLUBS[f.home]+'</span><b>'+score(f)+'</b><span>'+CLUBS[f.away]+'</span></div>').join('')).join('');
 const scorers=Object.entries(s.stats).sort(([,a],[,b])=>b.goals-a.goals||b.assists-a.assists).slice(0,8);
 const history=s.history.slice().reverse().map(h=>'<details><summary>第 '+h.season+' 赛季　联赛 '+CLUBS[h.league]+'　杯赛 '+CLUBS[h.cup]+'</summary>'+
 (h.table?grid(['#','球队','赛','胜','平','负','分'],h.table.map((r,i)=>row([i+1,CLUBS[r.club],r.played,r.w,r.d,r.l,r.pts],r.club===s.club))):'<p>旧版只保留冠军资料。</p>')+'</details>').join('');
 return '<div class="cols"><div>'+card('联赛积分榜',standings(s))+
 card('历届赛事',history||'<p>第一赛季进行中</p>')+'</div><div>'+card('杯赛',cups)+
 card('射手榜 · 含杯赛',grid(['球员','球队','场','球','助'],scorers.map(([uid,a])=>row([reportLink(s,uid),Object.keys(a.teams).map(k=>CLUBS[k]).join(' / '),a.games,a.goals,a.assists]))))+'</div></div>'+
 card('赛制说明','<p>联赛主客场各交手一次。胜 3 分，平 1 分。依次比较积分、净胜球、进球、同分队之间的积分、净胜球、进球、总胜场、固定编号。杯赛打平直接点球。</p><p>联赛累计五场领黄停下一场联赛。红牌停下一场同项赛事，轮空不抵停赛。体能每天恢复 7.5。年度最佳教练取前三名中较开季实力排名提升最多者，提升相同时取联赛名次较高者。</p>');
}
function club(s){
 const t=s.world.clubs[s.club],rows=s.world.clubs.map(c=>{
  const coach=s.world.people[c.boss];
  return row([CLUBS[c.id],culture(c.id)[0],c.reputation,esc(coach.name),coach.human?'本人':levels[coach.profile.level]+' · '+styles[coach.profile.style],powerRank(s,c.id),c.target,c.moves,money(c.balance)],c===t);
 });
 return card('俱乐部概况',grid(['球队','经营取向','声望','主教练','执教风格','开季实力','目标名次','自动调入','资金'],rows))+
 card('财务明细','<p>赛季初 '+money(s.startBalance[s.club])+'　 /　 每周工资 '+money(wages(s,t))+'　 /　 当前 '+money(t.balance)+'</p>'+
 grid(['日期','项目','金额'],t.ledger.slice().reverse().map(({day,reason:why,amount:n})=>row([dateLabel(s,day),esc(why),(n>0?'+':'')+money(n)]))));
}
export function office(s,tab,slot,pick,state){
 const me=s.world.people[s.world.managerId],t=s.world.clubs[s.club];
 const main=()=>({staff:()=>benchOffice(s),academy:()=>training(s),market:()=>marketView(s,state),news:()=>logView(s,state),home:()=>home(s),team:()=>team(s,pick),mail:()=>card('收件箱',mail(s,false)),tactics:()=>tactics(s),calendar:()=>calendar(s),league:()=>league(s),club:()=>finances(s)+club(s),boss:()=>mandatePanel(s,true)+card(esc(me.name)+'　'+t.name+'主教练','<div id="manager"></div>'),save:()=>'<div class="slots">'+files(true)+'</div>'+recover()+card('演算设置','<p>进入比赛日后，空闲时提前演算其他球队的比赛。不会替你踢本队比赛，点击完成本轮后才保存结果。若设备发热或比赛不流畅，可随时回到这里关闭。</p>'+btn('parallel',s.world.parallel?'同步演算 · 已开':'同步演算 · 已关'))+card('本机存档','<p>每场赛果和管理决定自动保存。比赛中退出会回到赛前。导入前可先导出当前进度。</p><div class="actions">'+btn('copy','另存到空档')+btn('menu','返回主菜单')+'</div>')})[tab]();
 const pending=s.manager.awards.filter(a=>a.amount&&!a.choice).length;
 const unread=s.inbox.filter(m=>!m.read||m.choices&&!m.answer).length;
 return '<div class="shell"><aside>'+logo+'<nav>'+Object.entries(navs).map(([key,label])=>{
  const n=key==='mail'?unread:key==='boss'?pending:0;
  return btn('go/'+key,label+(n?' <em>'+n+'</em>':''),tab===key?'chosen':'');
 }).join('')+'</nav><a href="./index.html">友谊赛 ↗</a><small>存档 0'+slot+' · 自动保存</small></aside>'+
 '<main><header><div class="club">'+mark(s.club,'sm')+'<div><b>'+esc(t.name)+'</b><small>'+esc(me.name)+' · 第 '+s.season+' 赛季</small></div></div><div class="actions"><div class="date">'+dateLabel(s)+'</div>'+nextAction(s)+'</div></header>'+
 '<div class="line title"><h2>'+navs[tab]+'</h2>'+(pending&&tab!=='boss'?btn('go/boss',pending+' 笔成长可选择 ↗','link'):'')+'</div>'+
 '<div id="body">'+main()+'</div></main><dialog id="player-info" aria-label="球员履历"></dialog></div>';
}
