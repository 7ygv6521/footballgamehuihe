const showBond=x=>Math.max(-2,Math.min(2,Math.round((Number(x)-50)/20)))||0;
import {CLUBS,currentWeek,table,availableEnergy} from './season.js';
import {waiting,dateLabel} from './calendar.js';
import {targets} from './director.js';
import {staffRoles,stay} from './people.js';
import {club,years,group,rating,skills,grades,bond,friends,roster,talentNames,ambition,retiring} from './talent.js';
import {marketOpen,budget,preview} from './deals.js';
import {events,fmt} from './honours.js';
import {matchDiagnosis} from './reports.js';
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
const who=(s,p)=>'<div class="person">'+head(p)+'<div><h3>'+esc(p.name)+' <strong>'+rating(p)+'</strong></h3><small>'+esc(p.primaryPos)+' · '+years(s,p)+' 岁 · '+ambition(p)+'</small></div></div>';

export const reportLink=(s,id)=>btn('scout/'+id,peopleName(s,id),'link');
const signed=p=>p.special!=null?'<p class="gold">◆ '+talentNames[p.special]+' · 比赛中'+skills[p.special]+' +1，最高 10</p>':'';
const attributes=p=>'<div class="attrs">'+p.attributes.map((a,i)=>'<div>'+skills[i]+' <b>'+a+'</b></div>').join('')+'</div>';
function trace(s,id){
 const p=s.world.people[id]||s.world.alumni[id];
 const rows=(p?.life||[]).slice().reverse();
 return rows.length?'<div class="trace">'+rows.map(([year,day,line,other])=>'<article><small>第 '+year+' 季 · '+dateLabel({season:year},day).slice(5,10)+'</small>'+esc(String(line).replace(/的关系 (\d+) → (\d+)$/,(_,a,b)=>'的关系 '+showBond(a)+' → '+showBond(b)))+(other&&s.world.people[other]?.job==='player'?reportLink(s,other):'')+'</article>').join('')+'</div>':'<p>还没有留下重要经历。</p>';
}
export function scene(s,m){
 const arc=s.arcs.find(q=>q.k===m.arc);
 if(!arc)return '';
 const participants=arc.ids.map(id=>s.world.people[id]);
 return '<div class="duo">'+participants.map(p=>'<button data-do="scout/'+p.id+'">'+head(p)+'<span>'+esc(p.name)+'<small>'+esc(p.primaryPos)+' · '+years(s,p)+' 岁</small></span></button>').join('')+'</div>'+
 (m.back?'<small>你上次选择了「'+esc(s.inbox.find(a=>a.arc===arc.k&&!a.back)?.answer)+'」</small>':'')+
 (arc.other&&s.world.free.includes(arc.other)&&!m.back?btn('compare/'+arc.other,'关注 '+peopleName(s,arc.other),'link'):'');
}
function contractBadge(s,p){
 const a=s.world.contracts[p.id];
 if(!a||a.club!==s.club)return '';
 if(a.leaveAtEnd)return '<span class="contract-badge leave">已定季末离队</span>';
 if(retiring({season:s.season+1},p)||retiring(s,p))return '<span class="contract-badge exp">本季退役</span>';
 if(a.until<=s.season)return '<span class="contract-badge exp">合同年</span>';
 return '';
}
function relationships(s,p){
 const t=club(s),a=s.world.contracts[p.id],coach=t.boss;
 const known=t.shirts.filter(uid=>p.id!==uid&&showBond(bond(s,p.id,uid))!==0).sort((a,b)=>bond(s,p.id,b)-bond(s,p.id,a));
 const ctText=a?.leaveAtEnd?'已定季末离队（谈话确定）':retiring(s,p)||retiring({season:s.season+1},p)?'本季退役':a?.until<=s.season?'合同年（第 '+a.until+' 季到期）':'合同至第 '+a.until+' 季';
 return '<div class="connections"><span>与你（−2 ～ +2） <b>'+showBond(bond(s,p.id,coach))+'</b></span>'+known.map(uid=>'<span>'+reportLink(s,uid)+' '+showBond(bond(s,p.id,uid))+'</span>').join('')+'</div>'+
 (a?.club===s.club?'<small>效力 '+(s.season-a.since+1)+' 季 · 队内好友 '+friends(s,p.id).length+' 人 · '+ctText+'</small>'+contractBadge(s,p):'');
}
const PREF_LABELS=['传球 / 带球','稳健 / 冒险','传球 / 射门','留守 / 前插','站位 / 上抢','内收 / 拉边','自主 / 服从','谨慎 / 凶狠'];
const isWatched=(s,id)=>(s.draftWatch||[]).includes(id);
const canWatch=(s,id)=>s.world.clubs.some(t=>t.youth?.includes(id))||(s.draft?.pool||[]).includes(id);
const originLabel=p=>p?.originYouthClub!=null&&CLUBS[p.originYouthClub]?CLUBS[p.originYouthClub]+'青年队':'青年队';
function skillSummary(p){
 const out=[];
 if(p?.skills?.combination?.length)out.push('连贯接续');
 if(p?.skills?.offballRun)out.push('无球跑位');
 if(p?.skills?.defensiveBurst)out.push('瞬步补防');
 return out.length?out.join(' · '):'常规技能';
}
function youthCapsText(s,p){
 if(!p)return '';
 const cur=s.stats?.[p.id];
 if(cur?.games){
  const c=Object.keys(cur.teams||{}).map(Number)[0]??p.originYouthClub??0;
  return '本季应急代表'+CLUBS[c]+' '+cur.games+'场'+(cur.goals?' '+cur.goals+'球':'')+(cur.assists?' '+cur.assists+'助':'');
 }
 const prev=p.youthCaps;
 if(prev?.games){
  return '第'+prev.season+'季应急代表'+CLUBS[prev.club]+' '+prev.games+'场'+(prev.goals?' '+prev.goals+'球':'')+(prev.assists?' '+prev.assists+'助':'');
 }
 return '';
}
const watchBtn=(s,id)=>canWatch(s,id)?btn('watch/'+id,isWatched(s,id)?'★ 已关注（取消）':'☆ 加入选秀关注',isWatched(s,id)?'':'primary'):'';
const prefsBlock=p=>p?.preferences?'<details><summary>个人偏好（8 项）</summary>'+Object.entries(p.preferences).map(([,val],i)=>'<p>'+PREF_LABELS[i]+'　'+(val>0?'+':'')+val+'</p>').join('')+'</details>':'';
export function inspectPlayer(s,id){
 const p=s.world.people[id],v=s.stats[id],caps=youthCapsText(s,p);
 const youthInfo=p?.originYouthClub!=null?'<p><small>出身：'+esc(originLabel(p))+' · 固定特性：'+skillSummary(p)+(caps?' · '+esc(caps):'')+'</small></p>':'';
 return '<div class="line"><small>球员档案</small>'+btn('close','关闭 ×')+'</div>'+
 (p?.attributes?who(s,p)+youthInfo+signed(p)+relationships(s,p)+attributes(p)+prefsBlock(p)+(canWatch(s,id)?'<div class="actions">'+watchBtn(s,id)+'</div>':''):'<h3>'+peopleName(s,id)+'</h3>')+
 (v?'<p>本季 '+v.games+' 场 · '+v.goals+' 球 · '+v.assists+' 助攻</p>':'')+trace(s,id);
}
export function playerCard(s,p){
 const ct=s.world.contracts[p.id];
 const leaveLocked=Boolean(ct?.leaveAtEnd);
 return who(s,p)+signed(p)+relationships(s,p)+'<div class="actions">'+btn('intent/keep/'+p.id,'希望留队','',leaveLocked?'disabled':'')+btn('intent/sell/'+p.id,'希望离队')+'</div>'+(leaveLocked?'<small>已在事件谈话中定下季末离队，无法绕过事件强留。</small>':'')+'<details open><summary>他的经历</summary>'+trace(s,p.id)+'</details>';
}
function list(s,ids,state,selectId,mode){
 const goalGrp=s.life?.recruitGoal&&!s.life.recruitGoal.fulfilled?s.life.recruitGoal.group:-1;
 return '<div class="pick-list">'+ids.map(id=>{
  const p=s.world.people[id],c=s.world.contracts[id]?.club,star=isWatched(s,id)?'★ ':'';
  const goalTag=goalGrp>=0&&group(p)===goalGrp&&(mode==='market'||mode==='youth'||mode==='draft')?' · ★补强目标':'';
  const caps=youthCapsText(s,p);
  const tag=(mode==='youth'||mode==='draft'?originLabel(p)+(caps?' · 应急出场':''):(CLUBS[c]||'自由球员'))+goalTag;
  return '<button class="pick-row '+(id===selectId?'chosen':'')+'" data-do="target/'+id+'">'+head(p)+'<span><b>'+star+esc(p.name)+'</b><small>'+esc(p.primaryPos)+' · '+years(s,p)+' 岁</small></span><span>'+esc(tag)+'</span><strong>'+rating(p)+'</strong></button>';
 }).join('')+'</div>';
}
const filters=(state,goalie,draft=false)=>goalie?'':select('marketPos',{'-1':'全部位置',1:'后卫',2:'中场',3:'前锋',...(draft?{}:{0:'门将'})},state.pos);
export function draftView(s,state){
 const d=s.draft,k=d.queue[0],m=waiting(s);
 const picks=d.picks.map(a=>row([a.round,CLUBS[a.c],reportLink(s,a.id),a.n,peopleName(s,a.out)])).reverse();
 const record=card('本届选秀记录（'+d.picks.length+' 人）',grid(['轮','球队','新援','号','离队'],picks));
 if(!k){
  const allYouth=s.world.clubs.flatMap(t=>t.youth||[]);
  const watchedIds=allYouth.filter(id=>isWatched(s,id));
  const clubVal=state.youthClub??-1;
  const filtered=allYouth.filter(id=>{
   const p=s.world.people[id];
   if(clubVal===-2&&!isWatched(s,id))return false;
   if(clubVal>=0&&p.originYouthClub!==clubVal)return false;
   if(state.pos>=0&&group(p)!==state.pos)return false;
   return true;
  }).sort((a,b)=>rating(s.world.people[b])-rating(s.world.people[a]));
  const ids=filtered;
  const id=ids.includes(state.uid)?state.uid:ids[0];
  const p=id?s.world.people[id]:null;
  const clubOpts={'-1':'全部 50 人','-2':'★ 已关注（'+watchedIds.length+'）',...Object.fromEntries(CLUBS.map((name,i)=>[i,name+'青年队'+(i===s.club?'（本队）':'')]))};
  const caps=p?youthCapsText(s,p):'';
  const scoutBody=p
   ?who(s,p)+'<p><small>所属：'+esc(originLabel(p))+' · 固定特性：'+skillSummary(p)+' · 明年（第 '+(s.season+1)+' 季）直接进入 50 人选秀池</small></p>'+(caps?'<p class="gold">'+esc(caps)+'</p>':'')+signed(p)+attributes(p)+prefsBlock(p)+'<div class="actions">'+watchBtn(s,id)+'</div>'
   :'<p>当前筛选条件下没有符合的青年队球员。</p>';
  return '<section class="draft-title"><small>下届新秀前瞻　 /　第 '+(s.season+1)+' 季选秀池（全联盟 50 人青年队）</small><h2>全联盟 50 名青年队新苗</h2><p>10 支球队各 5 人（共 10 门将 + 40 外场），全部准确属性公开。青年队仅在缺员时应急征调，休赛期 100% 公平进入下季选秀池按战绩倒序挑选。已关注 '+watchedIds.length+' 人。</p></section>'+
  '<div class="cols"><div>'+card('青年队榜单 · '+ids.length+' / '+allYouth.length,'<div class="actions">'+select('youthClub',clubOpts,clubVal)+filters(state,false,false)+'</div>'+(ids.length?list(s,ids,state,id,'youth'):'<p>暂无符合条件的新苗</p>'))+'</div><div>'+card('新秀考察报告',scoutBody)+'<details><summary>查看本届（第 '+s.season+' 季）选秀记录（'+d.picks.length+' 人）</summary>'+grid(['轮','球队','新援','号','离队'],picks)+'</details></div></div>';
 }
 const all=targets(s);
 const watchedCount=all.filter(id=>isWatched(s,id)).length;
 const dFilter=state.draftFilter??0;
 const filtered=all.filter(id=>{
  const p=s.world.people[id];
  if(dFilter===1&&!isWatched(s,id))return false;
  if(dFilter===2&&p.originYouthClub!==s.club)return false;
  return state.pos===-1||group(p)===state.pos;
 });
 const ids=filtered.length?filtered:all;
 const id=ids.includes(state.uid)?state.uid:ids[0],p=s.world.people[id];
 if(!filtered.length){state.pos=-1;state.draftFilter=0}
 const filterBar=select('draftFilter',{0:'全部可选（'+all.length+'）',1:'★ 仅看已关注（'+watchedCount+'）',2:'本队青年队出身'},state.draftFilter??0)+filters(state,Boolean(k.keeper),true);
 const caps=youthCapsText(s,p);
 return '<section class="draft-title"><small>新秀大会　 /　'+(s.season===1?'首季按实力从弱到强':'按上季排名倒序')+'　 /　 每队每轮一人</small><h2>第 '+k.round+' 轮，第 '+(d.picks.length+1)+' 顺位</h2><p>本届共 50 名青年队新人（已关注候选优先置顶）。你还有 '+d.queue.filter(v=>v.c===s.club).length+' 个空缺，这次补入'+(k.keeper?'门将':'外场球员')+'（接替 '+peopleName(s,k.out)+'，默认 '+k.n+' 号）。选秀权不能交易。</p><div class="order">'+d.order.map(c=>'<span class="'+(c===s.club?'now':'')+'">'+CLUBS[c]+'</span>').join('')+'</div></section>'+
 '<div class="cols"><div>'+card('可选球员 · '+ids.length,'<div class="actions">'+filterBar+'</div>'+list(s,ids,state,id,'draft'))+'</div><div>'+card('考察报告',who(s,p)+'<p><small>出身：'+esc(originLabel(p))+' · 固定特性：'+skillSummary(p)+'</small></p>'+(caps?'<p class="gold">'+esc(caps)+'</p>':'')+signed(p)+attributes(p)+prefsBlock(p)+'<p>入选后自动签约三季，全队 18 人均可进比赛名单，入队后可在球队页自由修改 1–99 号。</p><div class="actions">'+btn('answer/'+m.id+'/'+id,'选中 '+esc(p.name),'primary')+watchBtn(s,id)+'</div>')+record+'</div></div>';
}
export function marketView(s,state){
 const t=club(s),free=s.world.free;
 const pool=[...free,...s.world.clubs.flatMap(x=>x===t?[]:x.shirts)].filter(id=>!retiring(s,s.world.people[id]));
 const goal=s.life?.recruitGoal&&!s.life.recruitGoal.fulfilled?s.life.recruitGoal:null;
 const goalGrp=goal?goal.group:-1;
 const sortedAll=pool.slice().sort((a,b)=>{
  const ga=goalGrp>=0&&group(s.world.people[a])===goalGrp?1:0;
  const gb=goalGrp>=0&&group(s.world.people[b])===goalGrp?1:0;
  return (gb-ga)||rating(s.world.people[b])-rating(s.world.people[a]);
 });
 const ids=(state.filter===1?sortedAll.filter(id=>free.includes(id)):state.filter===2?sortedAll.filter(id=>!free.includes(id)):sortedAll).filter(id=>state.pos<0||group(s.world.people[id])===state.pos);
 if(state.uid&&pool.includes(state.uid)&&!ids.includes(state.uid))ids.unshift(state.uid);
 const id=ids.includes(state.uid)?state.uid:ids[0],p=s.world.people[id];
 const options=p?roster(s).filter(x=>(group(x)===0)===(group(p)===0)).sort((a,b)=>rating(a)-rating(b)):[];
 const out=options.find(x=>x.id===state.out)||options[0];
 const goalBanner=goal?'<p class="gold">★ 当前队内补强承诺：<b>'+esc(goal.posLabel)+'</b>（'+esc(goal.askedByName)+'建言，已为你置顶高亮）</p>':'';
 return '<div class="cols"><div>'+card('全联盟球员名单（已公开全部 '+pool.length+' 人）',goalBanner+'<div class="actions">'+select('marketFilter',['全部球员 · '+pool.length+' 人','自由市场','其他俱乐部'],state.filter>2?0:state.filter)+filters(state,false)+'</div>'+list(s,ids,state,id,'market'),marketOpen(s)?'窗口已开':'暂时关窗')+'</div><div>'+
 card('引援意向',p?who(s,p)+signed(p)+attributes(p)+relationships(s,p)+'<p>若签下他，让谁离开 18 人名单？</p>'+select('out',Object.fromEntries(options.map(x=>[x.id,x.name+' · '+x.primaryPos+' · '+rating(x)])),out.id)+'<p>'+reportLink(s,out.id)+' 的档案可供比较。费用和薪水由董事会决定。</p>'+btn('intent/buy/'+id+'/'+out.id,'向董事会推荐','primary',marketOpen(s)?'':'disabled'):'<p>此位置暂无人选。</p>')+
 card('本年剩余预算 · '+money(budget(s)),'<p>季前和第九轮结束后可办理转会。全部球员真实属性直接公开，无需球探等待。威望点能提高董事会支持力度。</p>')+'</div></div>';
}
const actions={keep:'留住',sell:'送走',buy:'引进',upgrade:'聘请更强的人接替',replace:'更换',retain:'留任'};
export function petition(s,action,id,out,points=0){
 const q=preview(s,action,id,points,out),p=s.world.people[id];
 return '<div class="line"><small>提交董事会</small>'+btn('close','取消 ×')+'</div><h2>'+actions[action]+' '+esc(p.name)+'</h2>'+
 (out?'<p>成功后，'+peopleName(s,out)+' 将离队。</p>':'')+
 (q.reason?'<p>'+esc(q.reason)+'</p>':'<p>投入本季威望点　<b id="points-label">'+fmt(points)+'</b> / '+fmt(s.points)+'</p><input id="points" aria-label="投入威望点" type="range" min="0" max="'+s.points+'" value="'+points+'" '+(s.points?'':'disabled')+'>'+
 '<div class="line"><span>不使用</span><span id="support">董事会支持 '+Math.round(q.priority*100)+'%</span></div>'+
 '<p>提交即消耗，失败也不退。长期威望不变。预算剩余 '+money(budget(s))+'。</p>'+
 btn('send/'+action+'/'+id+'/'+out,'确认提交','primary'));
}
export function board(s){
 const t=club(s),trust=s.manager.trust??65;
 const trustTag=trust>=75?'稳固':trust>=45?'正常':trust>=25?'警戒':'危急';
 return '<div class="metrics">'+[['赛季目标','前 '+t.target+' 名'],['董事会信任',trust+' / 100 · '+trustTag],['本季威望点',fmt(s.points)+' / '+fmt(s.allowance)],['可用预算',money(budget(s))]].map(([a,b])=>'<div><small>'+a+'</small><b>'+b+'</b></div>').join('')+'</div>'+
 '<div class="cols"><div>'+card('俱乐部职员',t.staff.map((m,i)=>'<article><small>'+staffRoles[i][0]+'　 /　水平 '+m.level+'</small><h3>'+esc(m.name)+'</h3><p>'+staffRoles[i][1]+'</p><div class="actions">'+btn('intent/upgrade/'+m.id,'要求升级')+btn('intent/replace/'+m.id,'不想合作')+btn('intent/retain/'+m.id,'希望留任')+'</div></article>').join(''))+'</div><div>'+
 card('你的决定权','<p>当前长期威望 '+fmt(s.manager.prestige)+'。在球队页点名留人或送走球员，在引援页推荐人选。每个请求都可以投入 0 到全部剩余威望点。长期威望靠重要成就提高，在新赛季换成等额点数，不结转。</p><p>季初选择更高目标可获得更多预算与奖金，但未达标时信任扣分更重；连续大幅不达标或信任跌至 20 以下将面临下课换队。董事会同意升级后，一定会找来水平更高的职员。</p><div class="actions">'+btn('go/team','球队')+btn('go/market','引援')+'</div>')+
 card('董事会答复',s.requests.slice().reverse().map(q=>'<article><small>'+dateLabel(s,q.day)+' · '+fmt(q.points)+' 点</small><h4>'+esc(q.title)+'</h4><p>'+esc(q.detail)+'</p></article>').join('')||'<p>尚未提交申请</p>')+'</div></div>';
}
export function honours(s){
 const c=s.manager,stints=c.stints||[];
 const fromNow=stints.length?stints.at(-1).to+1:1;
 const stintRows=['<article><small>第 '+fromNow+' 季起 · 执教中</small><h4>'+CLUBS[s.club]+'</h4><p>当前董事会信任 '+(c.trust??65)+' / 100</p></article>',...stints.slice().reverse().map(x=>'<article><small>第 '+x.from+'–'+x.to+' 季</small><h4>'+CLUBS[x.club]+'</h4><p>'+esc(x.reason)+'</p></article>')].join('');
 return '<div class="cols"><div>'+card('执教履历 · 威望 '+fmt(c.prestige),c.journal.slice().reverse().map(q=>'<article><small>第 '+q.season+' 季</small><h4>'+esc(events[q.id]?.[0])+'</h4><p>'+esc(q.detail)+'</p></article>').join('')||'<p>重要时刻会记在这里。</p>')+'</div><div>'+card('执教足迹',stintRows)+card('首次达成奖励','<p>每项自动奖励一次。长期威望最高 10.0。赛季中获得的威望会计入下季额度。</p>'+Object.entries(events).map(([id,[title,n]])=>'<p>'+title+'　'+(c.awards.some(a=>a.id===id)?'已获得':'+'+fmt(n))+'</p>').join(''))+'</div></div>';
}
export function logView(s,state){
 return card('足坛动态',s.news.filter(v=>state.newsClub<0||state.newsClub===v.c).map(v=>'<article><small>'+dateLabel(s,v.day)+' · '+CLUBS[v.c]+' · '+esc(v.what)+'</small><h4>'+(v.uid&&s.world.people[v.uid]?.attributes?reportLink(s,v.uid):esc(v.name))+'</h4>'+esc(v.detail)+'</article>').join('')||'<p>暂无消息</p>',select('newsClub',{'-1':'全部球队',...CLUBS},state.newsClub));
}
export function desk(s){
 const t=club(s),q=s.arcs.find(q=>!q.done);
 if(!q)return marketOpen(s)?card('转会窗口已开','<p>可用预算 '+money(budget(s))+'，本季还可使用 '+fmt(s.points)+' 点威望。</p>',btn('go/market','查看人选','link')):'';
 const [a,b]=q.ids.map(id=>s.world.people[id]);
 return card('更衣室 · 第 '+q.due+' 轮再谈','<div class="connections">'+reportLink(s,a.id)+reportLink(s,b.id)+'</div><p>'+esc(q.context)+'</p>'+(q.first?'<p>你选择了 '+esc(s.inbox.find(x=>x.arc===q.k&&!x.back)?.answer)+'</p>':'')+(q.other&&s.world.free.includes(q.other)?btn('compare/'+q.other,'查看 '+peopleName(s,q.other)):''));
}
export function gameNotes(s,f){
 if(!f.lineups)return '';
 const report=f.report;
 const diag=[f.home,f.away].includes(s.club)?matchDiagnosis(s,f,s.club):{lines:[],pills:[]};
 const diagHtml=diag.lines.length?'<div class="match-diag"><small>战术诊断</small>'+diag.lines.map(l=>'<p>'+esc(l)+'</p>').join('')+(diag.pills.length?'<div class="diag-pills">'+diag.pills.map(x=>'<span>'+esc(x)+'</span>').join('')+'</div>':'')+'</div>':'';
 const plays=report?'<div class="plays">'+['射门','带球','传球'].map((name,i)=>{
  const a=report.counts[0][i],b=report.counts[1][i];
  return '<div><span>'+a+'</span><small>'+name+'动作</small><span>'+b+'</span></div>';
 }).join('')+'</div>'+
 report.goals.map(([r,c,id,a,b,kind,shirt])=>'<div class="goal-line"><small>第 '+r+' 回合</small><b>'+a+' – '+b+'</b><span>'+CLUBS[c]+'　'+(id?(shirt?shirt+'号 ':'')+reportLink(s,id)+(kind==='own'?' 乌龙':''):'未记录得分者')+'</span></div>').join(''):'';
 const legacy=!report?[f.home,f.away].map(c=>{
  const missing=(f.home===c?f.result.home:f.result.away)-(f.lineups[c]||[]).reduce((a,l)=>a+l[1],0);
  return missing>0?'<small>'+CLUBS[c]+' · 旧记录有 '+missing+' 球未归入个人统计</small>':'';
 }).join(''):'';
 return diagHtml+plays+legacy+[f.home,f.away].map(c=>{
  const players=f.lineups[c]||[];
  if(!players.length)return '';
  const lines=players.filter(([,g,a])=>g||a).map(([id,g,a,shirt])=>(shirt?shirt+'号 ':'')+peopleName(s,id)+(g?' '+g+'球':'')+(a?' '+a+'助':''));
  return '<div class="squad"><b>'+CLUBS[c]+'</b>　'+lines.join('　')+'<small>'+players.map(([id,,,shirt])=>(shirt?shirt+'号 ':'')+reportLink(s,id)).join(' · ')+'</small></div>';
 }).join('');
}
