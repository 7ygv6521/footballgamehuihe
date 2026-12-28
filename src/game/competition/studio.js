const showBond=x=>Math.max(-2,Math.min(2,Math.round((Number(x)-50)/20)))||0;
import {CLUBS,currentWeek,table,availableEnergy} from './season.js';
import {waiting,dateLabel,mine} from './calendar.js';
import {plans} from './life-game.js';
import {extractPlayerTraits} from '../coach/tactical-feedback.js';
import {targets} from './director.js';
import {staffRoles,stay} from './people.js';
import {club,years,group,rating,skills,grades,bond,friends,roster,talentNames,ambition,retiring,clamp} from './talent.js';
import {marketOpen,budget,preview} from './deals.js';
import {SPONSORS} from './calendar.js';
import {isFormerPlayer,repLabels} from './jianghu.js';
import {TRAIT_META,STAFF_TITLES,fameTitle,fmtPrestige,honourBadges,honourText,originSummary,staffHireCost,buildJianghuRanking} from './legends.js';
import {styles,levels} from '../coach/policy.js';
import {events,fmt} from './honours.js';
import {matchDiagnosis} from './reports.js';
import {playerXp,seasonBreaksUsed,maxSeasonBreaks,isInGrowthPhase,canShortlist,MAX_SHORTLIST,cohesionMeta} from './progression.js';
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
function jianghuBadges(s,uid){
 const rel=showBond(bond(s,uid,s.world.managerId));
 const former=isFormerPlayer(s,uid);
 let out='';
 if(former)out+='<span class="contract-badge former">旧部</span>';
 if(rel>=1)out+='<span class="contract-badge warm">交情 +'+rel+'</span>';
 else if(rel<=-1)out+='<span class="contract-badge cold">梁子 '+rel+'</span>';
 return out;
}
function relationships(s,p){
 const t=club(s),a=s.world.contracts[p.id],coach=s.world.managerId;
 const allPlayers=s.world.clubs.flatMap(c=>c.shirts).filter(uid=>p.id!==uid&&showBond(bond(s,p.id,uid))!==0).sort((x,y)=>bond(s,p.id,y)-bond(s,p.id,x)).slice(0,6);
 const myRel=showBond(bond(s,p.id,coach));
 const ctText=a?.leaveAtEnd?'已定季末离队（谈话确定）':retiring(s,p)||retiring({season:s.season+1},p)?'本季退役':a?.until<=s.season?'合同年（第 '+a.until+' 季到期）':'合同至第 '+a.until+' 季';
 return '<div class="connections"><span>与你（−2 ～ +2） <b>'+(myRel>0?'+':'')+myRel+'</b></span>'+allPlayers.map(uid=>'<span>'+reportLink(s,uid)+' '+(showBond(bond(s,p.id,uid))>0?'+':'')+showBond(bond(s,p.id,uid))+'</span>').join('')+'</div>'+
 (a?.club===s.club?'<small>效力 '+(s.season-a.since+1)+' 季 · 队内好友 '+friends(s,p.id).length+' 人 · '+ctText+'</small>'+contractBadge(s,p):'<small>'+esc(CLUBS[a?.club]||'自由球员')+' · '+ctText+'</small>'+jianghuBadges(s,p.id));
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
export function shortlistBtn(s,id){
 if(!canShortlist(s,id))return '';
 const list=s.shortlist||[];
 const inList=list.includes(id);
 return btn('shortlist/'+id,inList?'★ 已在引援目标（移出）':'☆ 加入引援目标（'+list.length+'/'+MAX_SHORTLIST+'）',inList?'':'ghost');
}
export function xpBarHtml(s,p,clubId){
 if(!p||p.job!=='player')return '';
 const xp=playerXp(p);
 const maxB=maxSeasonBreaks(s,p,clubId??-1);
 const usedB=seasonBreaksUsed(s,p);
 const capped=usedB>=maxB;
 const hot=!capped&&xp>=80;
 const focused=clubId===s.club&&Boolean(s.focusTraining?.[p.id]);
 const capNote=focused?'★重点培养 · 本季上限 2 次':isInGrowthPhase(s,p)?'成长期 · 本季上限 2 次':'常规上限 1 次';
 const lcTag=p.lc?.tag?'<span class="lc-tag">'+esc(p.lc.tag)+'</span>':'';
 const label=capped?'本季突破额度已满（'+usedB+'/'+maxB+'），下季继续冲刺':'实战成长突破进度 <b>'+xp+'%</b>'+(hot?' · 临近突破！':'');
 return '<div class="xp-box"><div class="xp-head"><span>'+label+lcTag+'</span><small>本季突破 '+usedB+' / '+maxB+' 次（'+capNote+'）</small></div>'+
  '<div class="xp-track"><div class="xp-fill'+(capped?' capped':hot?' hot':'')+'" style="width:'+(capped?100:xp)+'%"></div></div></div>';
}
const prefsBlock=p=>p?.preferences?'<details><summary>个人偏好（8 项）</summary>'+Object.entries(p.preferences).map(([,val],i)=>'<p>'+PREF_LABELS[i]+'　'+(val>0?'+':'')+val+'</p>').join('')+'</details>':'';
function honourPillsHtml(p){
 const b=honourBadges(p);
 return b.length?'<div class="honour-pills">'+b.map(x=>'<span>★ '+esc(x.label)+(x.count>1?'×'+x.count:'')+'</span>').join('')+'</div>':'';
}
export function careerPlayerContext(s,uid){
 const p=s.world?.people?.[uid];
 if(!p||p.job!=='player')return {};
 const ctx={};
 const w=currentWeek(s),f=w?mine(s,w):null;
 const oppClub=f?(f.home===s.club?f.away:f.home):null;
 if(oppClub!=null&&(p.formerClubs?.includes(oppClub)||s.stats?.[uid]?.teams?.[oppClub]||(s.history||[]).some(h=>(h.stats||[]).some(r=>r[0]===uid&&r[1]===oppClub))))ctx.formerClub=true;
 if(s.focusTraining?.[uid])ctx.focus=true;
 const q=plans(s).find(x=>x.a===uid&&!x.out);
 if(q){
  if(q.tag.includes('队医轮休'))ctx.promise='rest';
  else if(q.final&&!q.starter&&q.tag.includes('出场承诺'))ctx.promise='benched_final';
  else ctx.promise='active';
 }
 return ctx;
}
export function traitPillsHtml(s,p,ctxOverride=null){
 if(!p||p.job!=='player')return '';
 const tr=extractPlayerTraits(p,ctxOverride??careerPlayerContext(s,p.id));
 return '<div class="trait-pills">'+
  tr.styleTags.map(t=>'<span>'+esc(t)+'</span>').join('')+
  tr.mindsetTags.map(t=>'<span class="mind">'+esc(t)+'</span>').join('')+
  tr.contextTags.map(t=>'<span class="ctx">'+esc(t)+'</span>').join('')+
  '</div>';
}
export function inspectPlayer(s,id){
 const w=s.world,p=w.people[id],alum=w.alumni[id];
 if(!p){
  const aName=alum?.name||'已离队人物';
  const aHead=alum?.portrait?head(alum):'';
  const aRole=alum?.position?' · 原'+esc(alum.position):'';
  return '<div class="line"><small>足坛往事档案</small>'+btn('close','关闭 ×')+'</div><div class="person">'+aHead+'<div><h3>'+esc(aName)+'</h3><small>已退役淡出'+aRole+'</small></div></div>'+trace(s,id);
 }
 const myRel=id!==w.managerId?showBond(bond(s,id,w.managerId)):null;
 const relBadge=myRel!=null?'<span>与你（−2 ～ +2） <b>'+(myRel>0?'+':'')+myRel+'</b></span>':'';
 const orig=originSummary(p);
 if(p.job==='player'&&p.attributes){
  const v=s.stats[id],caps=youthCapsText(s,p);
  const ct=w.contracts[id];
  const youthInfo=p.originYouthClub!=null?'<p><small>出身：'+esc(originLabel(p))+' · 固定特性：'+skillSummary(p)+(caps?' · '+esc(caps):'')+'</small></p>':'';
  const fameLine='<p><small>生涯总威望 <b>'+fmtPrestige(p.fame)+'</b> · '+esc(fameTitle(p))+(orig?' · '+esc(orig):'')+'</small></p>';
  const btns=[watchBtn(s,id),shortlistBtn(s,id)].filter(Boolean).join('');
  return '<div class="line"><small>球员档案</small>'+btn('close','关闭 ×')+'</div>'+who(s,p)+traitPillsHtml(s,p)+honourPillsHtml(p)+fameLine+youthInfo+signed(p)+xpBarHtml(s,p,ct?.club)+relationships(s,p)+attributes(p)+prefsBlock(p)+(btns?'<div class="actions">'+btns+'</div>':'')+(v?'<p>本季 '+v.games+' 场 · '+v.goals+' 球 · '+v.assists+' 助攻</p>':'')+trace(s,id);
 }
 const ageTxt=p.born?' · '+years(s,p)+' 岁':'';
 const jobLabel=p.job==='coach'?(w.contracts[id]?.club!=null?CLUBS[w.contracts[id].club]+'主教练':'待业名帅'):p.job==='pundit'?'电视足球评论员':p.job==='staff'?(p.club!=null?CLUBS[p.club]+STAFF_TITLES[p.role]:'待聘'+STAFF_TITLES[p.role]):p.job==='legend'?'荣休足坛泰斗':'江湖人物';
 const av=p.portrait?head(p):'<span class="saka-avatar-fallback staff" aria-hidden="true">'+esc((p.name||'?').slice(0,1))+'</span>';
 let roleDetail='';
 if(p.job==='coach'){
  roleDetail='<p>执教风格：<b>'+(levels[p.profile?.level]||'中级')+' · '+(styles[p.profile?.style]||'均衡')+'</b>'+(w.contracts[id]?.club!=null?' · 执掌'+CLUBS[w.contracts[id].club]:' · 江湖待命，等待俱乐部邀约')+'</p>';
 }else if(p.job==='pundit'){
  const stance=myRel>=1?'力挺护短（输球替你说话稳军心）':myRel<=-1?'毒舌针锋（总爱挑刺带节奏）':'客观中立评述';
  roleDetail='<p>解说席立场：<b>'+stance+'</b></p>';
 }else if(p.job==='staff'){
  const tm=TRAIT_META[p.trait];
  roleDetail='<p>业务岗位：<b>'+esc(STAFF_TITLES[p.role]||'职员')+' · 水平 '+p.level+'</b>'+(tm?'<br>专属标签：<b>'+esc(tm[0])+'</b> — '+esc(tm[1]):'')+'</p>';
 }
 return '<div class="line"><small>人物一生档案</small>'+btn('close','关闭 ×')+'</div><div class="person">'+av+'<div><h3>'+esc(p.name)+' <strong>'+fmtPrestige(p.fame)+'</strong></h3><small>'+esc(jobLabel)+ageTxt+' · '+esc(fameTitle(p))+'</small></div></div>'+
  (orig?'<p><small>'+esc(orig)+'</small></p>':'')+honourPillsHtml(p)+(relBadge?'<div class="connections">'+relBadge+'</div>':'')+roleDetail+'<details open><summary>他的一生轨迹</summary>'+trace(s,id)+'</details>';
}
export function playerCard(s,p){
 const ct=s.world.contracts[p.id];
 const leaveLocked=Boolean(ct?.leaveAtEnd);
 return who(s,p)+honourPillsHtml(p)+signed(p)+relationships(s,p)+'<div class="actions">'+btn('intent/keep/'+p.id,'希望留队','',leaveLocked?'disabled':'')+btn('intent/sell/'+p.id,'希望离队')+'</div>'+(leaveLocked?'<small>已在事件谈话中定下季末离队，无法绕过事件强留。</small>':'')+'<details open><summary>他的经历</summary>'+trace(s,p.id)+'</details>';
}
function list(s,ids,state,selectId,mode){
 const goalGrp=s.life?.recruitGoal&&!s.life.recruitGoal.fulfilled?s.life.recruitGoal.group:-1;
 const slSet=new Set(s.shortlist||[]);
 return '<div class="pick-list">'+ids.map(id=>{
  const p=s.world.people[id],c=s.world.contracts[id]?.club;
  const star=(mode==='market'?slSet.has(id):isWatched(s,id))?'★ ':'';
  const goalTag=goalGrp>=0&&group(p)===goalGrp&&(mode==='market'||mode==='youth'||mode==='draft')?' · ★补强目标':'';
  const caps=youthCapsText(s,p);
  const tag=(mode==='youth'||mode==='draft'?originLabel(p)+(caps?' · 应急出场':''):(CLUBS[c]||'自由球员'))+goalTag;
  const jh=mode==='market'?jianghuBadges(s,id):'';
  return '<button class="pick-row '+(id===selectId?'chosen':'')+'" data-do="target/'+id+'">'+head(p)+'<span><b>'+star+esc(p.name)+jh+'</b><small>'+esc(p.primaryPos)+' · '+years(s,p)+' 岁</small></span><span>'+esc(tag)+'</span><strong>'+rating(p)+'</strong></button>';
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
 const warmSet=new Set(pool.filter(id=>showBond(bond(s,id,s.world.managerId))!==0||isFormerPlayer(s,id)));
 const slSet=new Set((s.shortlist||[]).filter(id=>pool.includes(id)));
 const sortedAll=pool.slice().sort((a,b)=>{
  const sa=slSet.has(a)?1:0,sb=slSet.has(b)?1:0;
  const ga=goalGrp>=0&&group(s.world.people[a])===goalGrp?1:0;
  const gb=goalGrp>=0&&group(s.world.people[b])===goalGrp?1:0;
  return (sa!==sb&&state.filter===4?sb-sa:0)||(gb-ga)||rating(s.world.people[b])-rating(s.world.people[a]);
 });
 const base=state.filter===1?sortedAll.filter(id=>free.includes(id)):state.filter===2?sortedAll.filter(id=>!free.includes(id)):state.filter===3?sortedAll.filter(id=>warmSet.has(id)):state.filter===4?sortedAll.filter(id=>slSet.has(id)):sortedAll;
 const ids=base.filter(id=>state.pos<0||group(s.world.people[id])===state.pos);
 if(state.uid&&pool.includes(state.uid)&&!ids.includes(state.uid)&&state.filter!==4)ids.unshift(state.uid);
 const id=ids.includes(state.uid)?state.uid:ids[0],p=id?s.world.people[id]:null;
 const options=p?roster(s).filter(x=>(group(x)===0)===(group(p)===0)).sort((a,b)=>rating(a)-rating(b)):[];
 const out=options.find(x=>x.id===state.out)||options[0];
 const est=p&&out?preview(s,'buy',id,0,out.id,{ignoreWindow:true}):null;
 const estGate=(lbl,pct)=>pct==null?'<span>'+lbl+' <b>免谈</b></span>':'<span>'+lbl+' <b>'+Math.round(pct*100)+'%</b></span>';
 const estHtml=!est?'':est.boardChance!=null
  ?'<div class="gate-preview-box"><small>三道关与费用实时预估（0 威望点基准 · '+ (marketOpen(s)?'窗口已开':'关窗期亦可提前预估') +'）</small>'+
    '<div class="gate-preview-pills">'+estGate('① 董事会',est.boardChance)+estGate('② 卖方',est.sellerChance)+estGate('③ 球员意愿',est.playerChance)+'</div>'+
    (est.staffBoostNote?'<p class="gold">★ '+esc(est.staffBoostNote)+'</p>':'')+
    (offerSummaryText(est)?'<p>'+esc(offerSummaryText(est))+'</p>':'')+
    (est.reason?'<p class="warn">'+esc(est.reason)+'</p>':'<small>开窗提交时可投入最多 '+fmt(s.points)+' 点威望提升成功率</small>')+
    '</div>'
  :est.reason?'<div class="gate-preview-box"><p class="warn">'+esc(est.reason)+'</p></div>':'';
 const goalBanner=goal?'<p class="gold">★ 当前队内补强承诺：<b>'+esc(goal.posLabel)+'</b>（'+esc(goal.askedByName)+'建言，已为你置顶高亮）</p>':'';
 const filterOpts={0:'全部球员 · '+pool.length+' 人',1:'自由市场',2:'其他俱乐部',3:'★ 与我有交情 / 旧部 · '+warmSet.size+' 人',4:'★ 我的引援目标 · '+slSet.size+' 人'};
 const openNow=marketOpen(s);
 return '<div class="cols"><div>'+card('全联盟球员名单（已公开全部 '+pool.length+' 人）',goalBanner+'<div class="actions">'+select('marketFilter',filterOpts,state.filter>4?0:state.filter)+filters(state,false)+'</div>'+(ids.length?list(s,ids,state,id,'market'):state.filter===4?'<p>引援目标清单暂无球员。可在「全部球员」或任意外队球员弹窗点「☆ 加入引援目标」。</p>':'<p>当前筛选下暂无球员。</p>'),openNow?'窗口已开':'暂时关窗')+'</div><div>'+
 card('引援意向',p?who(s,p)+honourPillsHtml(p)+signed(p)+xpBarHtml(s,p,s.world.contracts[id]?.club)+attributes(p)+relationships(s,p)+'<p>若签下他，让谁离开 18 人名单？</p>'+select('out',Object.fromEntries(options.map(x=>[x.id,x.name+' · '+x.primaryPos+' · '+rating(x)])),out.id)+'<p>'+reportLink(s,out.id)+' 的档案可供比较。</p>'+estHtml+'<div class="actions">'+btn('intent/buy/'+id+'/'+out.id,openNow?'向董事会推荐':'向董事会推荐（待开窗）','primary',openNow?'':'disabled')+shortlistBtn(s,id)+'</div>':'<p>此筛选条件暂无人选。</p>')+
 card('本季剩余活钱 · '+money(budget(s)),'<p>季前和第九轮结束后可办理转会。平时可把心仪球员加入「引援目标清单」（上限 '+MAX_SHORTLIST+' 人），关窗期也能实时查看三道关预估，开窗当天系统会醒目提醒。与你有交情的球员愿降薪来投。</p>')+'</div></div>';
}
const actions={keep:'留住',sell:'送走',buy:'引进',upgrade:'进修升级',replace:'更换',retain:'留任'};
export function offerSummaryText(q){
 if(!q||q.reason)return '';
 const parts=[];
 if(q.offerFee>0)parts.push('报价转会费 '+money(q.offerFee));
 if(q.offerWage>0)parts.push('周薪 '+money(q.offerWage)+(q.rel>=1&&q.offerWage<q.baseWage?'（交情降薪）':''));
 if(q.totalCost>0)parts.push('占用本季活钱 '+money(q.totalCost));
 else if(q.wageSaved>0)parts.push('预计释放活钱 '+money(q.wageSaved));
 return parts.join(' · ');
}
export function petition(s,action,id,out,points=0){
 const q=preview(s,action,id,points,out),p=s.world.people[id];
 const gateHtml=(label,pct,elId)=>pct==null?'':'<div class="gate-row"><span>'+label+'</span><b id="'+elId+'">'+Math.round(pct*100)+'%</b></div>';
 const boostLine=q.staffBoostNote?'<p class="gold">★ '+esc(q.staffBoostNote)+'</p>':'';
 return '<div class="line"><small>提交董事会 · 方式 A 威望攻关</small>'+btn('close','取消 ×')+'</div><h2>'+actions[action]+' '+esc(p.name)+'</h2>'+
 (out?'<p>成功后，'+peopleName(s,out)+' 将离队。</p>':'')+
 (q.reason?'<p class="warn">'+esc(q.reason)+'</p>':
 boostLine+'<div class="gate-grid">'+gateHtml('① 自家董事会支持度',q.boardChance,'gate-board')+gateHtml('② 卖方放人意愿',q.sellerChance,'gate-seller')+gateHtml('③ 球员本人意愿',q.playerChance,'gate-player')+'</div>'+
 '<p id="offer-detail">'+esc(offerSummaryText(q))+'</p>'+
 '<p>投入本季威望点　<b id="points-label">'+fmt(points)+'</b> / '+fmt(s.points)+'</p>'+
 '<input id="points" aria-label="投入威望点" type="range" min="0" max="'+s.points+'" value="'+points+'" '+(s.points?'':'disabled')+'>'+
 '<div class="line"><span>0 点（常规推荐）</span><span>重注砸点（说服董事会溢价强砸）</span></div>'+
 '<p>提交即消耗威望点（失败不退），长期威望不变。本季剩余活钱 '+money(budget(s))+'。</p>'+
 btn('send/'+action+'/'+id+'/'+out,'确认提交申请','primary'));
}
export function staffPoolModal(s,roleIdx){
 const roleName=STAFF_TITLES[roleIdx]||'职员';
 const avail=(s.world.staffPool||[]).map(id=>s.world.people[id]).filter(p=>p&&p.job==='staff'&&p.role===roleIdx&&p.club==null)
  .sort((a,b)=>((isFormerPlayer(s,b.id)?100:0)+b.level*10+(b.fame||0))-((isFormerPlayer(s,a.id)?100:0)+a.level*10+(a.fame||0)));
 const rows=avail.map(p=>{
  const av=p.portrait?'<canvas class="saka-avatar" width="112" height="112" data-head="'+esc(p.portrait)+'" aria-hidden="true"></canvas>':'<span class="saka-avatar-fallback staff" aria-hidden="true">'+esc((p.name||'?').slice(0,1))+'</span>';
  const cost=staffHireCost(p),tm=TRAIT_META[p.trait],canHire=!s.draft.active&&budget(s)>=cost;
  return '<div class="pool-cand">'+av+'<div class="pool-cand-body"><div class="buzz-head"><span>'+reportLink(s,p.id)+jianghuBadges(s,p.id)+'</span><small>水平 '+p.level+' · 威望 '+fmtPrestige(p.fame)+'</small></div><small>'+esc(originSummary(p))+'</small>'+honourPillsHtml(p)+(tm?'<p><b>'+esc(tm[0])+'</b> — '+esc(tm[1])+'</p>':'')+'<div class="actions">'+btn('hireStaff/'+roleIdx+'/'+p.id,'聘任（'+money(cost)+'）','primary',canHire?'':'disabled')+'</div></div></div>';
 }).join('');
 return '<div class="line"><small>江湖待聘池 · '+esc(roleName)+'</small>'+btn('close','关闭 ×')+'</div><h3>选择接任「'+esc(roleName)+'」的人选</h3><p><small>当前本季剩余活钱 '+money(budget(s))+'。原职员卸任后会进入待聘池，仍可能被其他俱乐部聘走或跨界转行。</small></p>'+(rows?'<div class="pool-list">'+rows+'</div>':'<p>暂无待聘人选。</p>');
}
export function ceremonyModal(s){
 const c=s?.ceremonies?.[0];
 if(!c)return '';
 const avatarFor=(uid,ch='★')=>{
  const p=uid?s.world.people[uid]:null;
  return p?.portrait?'<canvas class="saka-avatar gold" width="112" height="112" data-head="'+esc(p.portrait)+'" aria-hidden="true"></canvas>':'<span class="saka-avatar-fallback staff" aria-hidden="true">'+esc(ch)+'</span>';
 };
 if(c.kind==='record'){
  return '<dialog id="ceremony-modal" class="ceremony-dialog record-ceremony" aria-label="打破队史纪录"><div class="ceremony-dialog">'+
   '<div class="ceremony-kicker">🎉 打破队史里程碑 · '+CLUBS[c.club]+'</div>'+
   '<h2>'+esc(c.recTitle)+'</h2>'+
   '<div class="record-hero">'+avatarFor(c.holderUid,'🏆')+'<div><div class="record-val">'+esc(c.newVal)+'</div><b>'+esc(c.holderName)+'</b><br><small>原纪录：'+esc(c.prevVal)+'</small></div></div>'+
   '<p>'+esc(c.headline)+'</p>'+
   '<div class="ceremony-foot">'+btn('ackCeremony','载入队史荣誉册 →','primary')+'</div>'+
   '</div></dialog>';
 }
 const awards=(c.awards||[]).map(a=>'<div class="gala-card'+(a.club===s.club?' mine':'')+'">'+avatarFor(a.uid,'★')+'<small>'+esc(a.label)+'</small><b>'+esc(a.name)+'</b><span>'+CLUBS[a.club]+' · '+esc(a.detail)+'</span></div>').join('');
 const xi=c.bestXI||[];
 const myXiCount=xi.filter(x=>x.club===s.club).length;
 const lineHtml=(g,label)=>{
  const list=xi.filter(x=>x.posGroup===g);
  if(!list.length)return '';
  return '<div class="xi-line" aria-label="'+label+'">'+list.map(x=>'<div class="xi-pill'+(x.club===s.club?' mine':'')+'">'+avatarFor(x.uid,label.slice(0,1))+'<div><b>'+esc(x.name)+'</b><small>'+CLUBS[x.club]+' · '+esc(x.roleLabel)+'</small></div></div>').join('')+'</div>';
 };
 return '<dialog id="ceremony-modal" class="ceremony-dialog gala-ceremony" aria-label="年度颁奖盛典"><div class="ceremony-dialog">'+
  '<div><div class="ceremony-kicker">🏆 第 '+c.season+' 赛季 · 足坛年度颁奖盛典</div><h2>荣耀之夜 · 群星加冕</h2></div>'+
  '<div class="gala-ribbon"><span>联赛冠军：<b>'+CLUBS[c.leagueChamp]+'</b></span><span>杯赛冠军：<b>'+CLUBS[c.cupChamp]+'</b></span><span>最佳主帅：<b>'+esc(c.bestCoachName)+'（'+CLUBS[c.bestCoachClub]+'）</b></span></div>'+
  '<div class="gala-awards">'+awards+'</div>'+
  (xi.length?'<div class="gala-xi"><div class="gala-xi-head"><b>赛季最佳阵容（11 人 · 4-3-3）</b><small>本队入选 '+myXiCount+' 人</small></div>'+lineHtml(3,'前锋')+lineHtml(2,'中场')+lineHtml(1,'后卫')+lineHtml(0,'门将')+'</div>':'')+
  '<div class="ceremony-foot">'+btn('ackCeremony','收入荣誉殿堂 →','primary')+'</div>'+
  '</div></dialog>';
}
export function board(s){
 const t=club(s),heat=t.fanHeat??60,stars='★'.repeat(clamp(Math.round(heat/20),1,5));
 const sp=SPONSORS[t.sponsor];
 const staffHtml=t.staff.map((m,i)=>{
  const mp=s.world.people[m.id]||m;
  const av=mp.portrait?'<canvas class="saka-avatar" width="112" height="112" data-head="'+esc(mp.portrait)+'" aria-hidden="true"></canvas>':'<span class="saka-avatar-fallback staff" aria-hidden="true">'+esc((mp.name||'?').slice(0,1))+'</span>';
  const tm=TRAIT_META[mp.trait];
  const orig=originSummary(mp);
  return '<article><div class="staff-head">'+av+'<div><small>'+staffRoles[i][0]+'　/　水平 '+mp.level+(tm?' · '+esc(tm[0]):'')+'</small><h3>'+reportLink(s,mp.id)+jianghuBadges(s,mp.id)+'</h3>'+(orig?'<small>'+esc(orig)+'</small>':'')+'</div></div>'+honourPillsHtml(mp)+'<p>'+staffRoles[i][1]+(tm?'（'+esc(tm[1])+'）':'')+'</p><div class="actions">'+btn('staffPool/'+i,'选聘江湖人选','primary')+btn('intent/upgrade/'+mp.id,'进修升级')+btn('intent/retain/'+mp.id,'确认留任')+'</div></article>';
 }).join('');
 return '<div class="metrics">'+[['球市商业热度',stars+' · '+heat],['本季总经费盘子',money(t.pool||t.balance)],['18人全季总薪资','-'+money(t.wageBill||0)],['剩余可支配活钱',money(budget(s))]].map(([a,b])=>'<div><small>'+a+'</small><b>'+b+'</b></div>').join('')+'</div>'+
 '<div class="cols"><div>'+card('俱乐部职员',staffHtml)+'</div><div>'+
 card('俱乐部经营与年度经费','<p>本季常规目标：联赛前 <b>'+t.target+'</b> 名（上季考核拨款系数 <b>'+(t.boardFactor||100)+'%</b>）。生涯总威望 <b>'+fmtPrestige(s.manager.prestige)+'</b>（无上限），本季可用威望点 <b>'+fmt(s.points)+' / '+fmt(s.allowance)+'</b>。</p>'+
 '<p>年度赞助商：<b>'+esc(sp?sp.label:'待签约')+'</b>（本季已到账 '+money(t.sponsorEarned||0)+'）。</p>'+
 '<p>每季经费按「球市热度 × 考核系数 + 赞助 − 18 人全季薪资」自动刷新，<b>不跨季积攒</b>。送走高薪冗员或凭交情降薪签人可立即腾出活钱；未达标绝不下课，只会让下季经费收紧。</p>'+
 '<div class="rep-pills"><small>江湖口碑：</small>'+repLabels(s).map(x=>'<span>'+esc(x)+'</span>').join('')+'</div>'+
 '<div class="actions">'+btn('go/team','球队')+btn('go/market','引援')+btn('go/boss','江湖谱')+'</div>')+
 card('本季经费与董事会记录',s.requests.slice().reverse().map(q=>'<article><small>'+dateLabel(s,q.day)+' · '+fmt(q.points)+' 点'+(q.amount?' · '+money(q.amount):'')+'</small><h4>'+esc(q.title)+'</h4><p>'+esc(q.detail)+'</p></article>').join('')||'<p>尚未提交申请</p>')+'</div></div>';
}
export function honours(s,state={}){
 const c=s.manager,stints=c.stints||[],w=s.world,t=club(s);
 const sub=state.jianghuTab||'all';
 const rankData=buildJianghuRanking(s);
 const formerCount=(s.life?.everCoached||[]).filter(id=>!t.shirts.includes(id)).length;
 const warmCount=Object.keys(w.bonds||{}).filter(k=>k.includes(w.managerId)&&w.bonds[k]>=65).length;
 const metrics='<div class="metrics jh-metrics">'+[
  ['我的江湖地位','第 '+rankData.myRank+' 位',fameTitle(rankData.myEntry?.p)],
  ['生涯总威望',fmtPrestige(c.prestige),'本季可用 '+fmt(s.points)+' / '+fmt(s.allowance)],
  ['旧部与江湖熟人',formerCount+' 旧部','江湖交情 '+warmCount+' 人'],
  ['解说与待聘池',(w.pundits?.length||0)+' 名嘴','待聘专才 '+(w.staffPool?.length||0)+' 人'],
 ].map(([a,b,subText])=>'<div><small>'+a+'</small><b>'+b+'</b><small class="jh-msub">'+esc(subText)+'</small></div>').join('')+'</div>';
 const tabs='<div class="jh-tabs">'+
  btn('jianghuTab/all','足坛名望总谱',sub==='all'?'primary':'')+
  btn('jianghuTab/circle','解说席与名医名助',sub==='circle'?'primary':'')+
  btn('jianghuTab/mine','执教履历与队史功勋',sub==='mine'?'primary':'')+
  '</div>';
 if(sub==='circle'){
  const pundits=(w.pundits||[]).map(id=>w.people[id]).filter(p=>p?.job==='pundit').map(p=>{
   const av=p.portrait?'<canvas class="saka-avatar" width="112" height="112" data-head="'+esc(p.portrait)+'" aria-hidden="true"></canvas>':'<span class="saka-avatar-fallback fan" aria-hidden="true">评</span>';
   const rel=showBond(bond(s,p.id,w.managerId));
   const stance=rel>=1?'力挺护短（+'+rel+'）':rel<=-1?'毒舌针锋（'+rel+'）':'客观中立';
   return '<div class="fame-row">'+av+'<div class="fame-body">'+reportLink(s,p.id)+jianghuBadges(s,p.id)+'<small>'+esc(originSummary(p))+' · '+stance+'</small>'+honourPillsHtml(p)+'</div><div class="fame-score"><b>'+fmtPrestige(p.fame)+'</b><small>'+esc(fameTitle(p))+'</small></div></div>';
  }).join('');
  const topStaff=[
   ...t.staff.map(m=>({p:w.people[m.id]||m,tag:t.name+'在任'})),
   ...(w.staffPool||[]).map(id=>w.people[id]).filter(p=>p?.job==='staff').sort((a,b)=>((b.origin==='player'?30:0)+b.level*10)-(a.origin==='player'?30:0)-a.level*10).slice(0,10).map(p=>({p,tag:'待聘'})),
  ].map(({p,tag})=>{
   const av=p.portrait?'<canvas class="saka-avatar" width="112" height="112" data-head="'+esc(p.portrait)+'" aria-hidden="true"></canvas>':'<span class="saka-avatar-fallback staff" aria-hidden="true">'+esc((p.name||'?').slice(0,1))+'</span>';
   const tm=TRAIT_META[p.trait];
   return '<div class="fame-row">'+av+'<div class="fame-body">'+reportLink(s,p.id)+jianghuBadges(s,p.id)+'<small>'+esc(tag)+' · '+esc(STAFF_TITLES[p.role]||'职员')+' 水平 '+p.level+(tm?' · '+esc(tm[0]):'')+'</small><small>'+esc(originSummary(p))+'</small></div><div class="fame-score"><b>'+fmtPrestige(p.fame)+'</b><small>'+esc(fameTitle(p))+'</small></div></div>';
  }).join('');
  return metrics+tabs+'<div class="cols"><div>'+card('电视解说评论席（每周赛后发声）','<div class="fame-list">'+pundits+'</div>')+'</div><div>'+card('名医、助教与职业经理人','<div class="fame-list">'+topStaff+'</div>',btn('go/board','董事会选聘 →','link'))+'</div></div>';
 }
 if(sub==='mine'){
  const fromNow=stints.length?stints.at(-1).to+1:1;
  const stintRows=['<article><small>第 '+fromNow+' 季起 · 执教中（已连续 '+(c.clubStreak||0)+' 季）</small><h4>'+CLUBS[s.club]+'</h4><p>当前球市热度 '+(t.fanHeat??60)+'</p></article>',...stints.slice().reverse().map(x=>'<article><small>第 '+x.from+'–'+x.to+' 季</small><h4>'+CLUBS[x.club]+'</h4><p>'+esc(x.reason)+'</p></article>')].join('');
  const legRows=(t.legends||[]).map(l=>{
   const av=l.portrait?'<canvas class="saka-avatar" width="112" height="112" data-head="'+esc(l.portrait)+'" aria-hidden="true"></canvas>':'<span class="saka-avatar-fallback staff" aria-hidden="true">'+esc((l.name||'?').slice(0,1))+'</span>';
   return '<div class="fame-row">'+av+'<div class="fame-body">'+reportLink(s,l.id)+'<small>'+esc(l.pos)+' · 第 '+l.retired+' 季荣休 · '+l.apps+' 场 '+l.goals+' 球</small>'+(l.honours?'<small class="gold">'+esc(l.honours)+'</small>':'')+'</div></div>';
  }).join('');
  const rec=t.records;
  const recHtml=rec?'<div class="record-list">'+
   '<div class="record-item"><div><small>队史总射手王</small>'+esc(rec.topGoals.name)+'（第 '+rec.topGoals.season+' 季）</div><b>'+rec.topGoals.val+' 球</b></div>'+
   '<div class="record-item"><div><small>队史总出场王</small>'+esc(rec.topApps.name)+'（第 '+rec.topApps.season+' 季）</div><b>'+rec.topApps.val+' 场</b></div>'+
   '<div class="record-item"><div><small>单季个人最高进球</small>'+esc(rec.seasonGoals.name)+'（第 '+rec.seasonGoals.season+' 季）</div><b>'+rec.seasonGoals.val+' 球</b></div>'+
   '<div class="record-item"><div><small>队史最大比分胜利</small>对 '+esc(rec.biggestWin.opp)+'（第 '+rec.biggestWin.season+' 季）</div><b>'+esc(rec.biggestWin.score)+'</b></div>'+
   '<div class="record-item"><div><small>最长联赛连胜</small>第 '+rec.winStreak.season+' 季</div><b>'+rec.winStreak.val+' 连胜</b></div>'+
   '</div>':'';
  return metrics+tabs+'<div class="cols"><div>'+card('执教大事记',c.journal.slice().reverse().map(q=>'<article><small>第 '+q.season+' 季</small><h4>'+esc(events[q.id]?.[0])+'</h4><p>'+esc(q.detail)+'</p></article>').join('')||'<p>重要时刻会记在这里。</p>')+card('执教足迹',stintRows)+card('本队功勋名人堂',legRows?'<div class="fame-list">'+legRows+'</div>':'<p>功勋老将退役后将刻名于此。</p>')+'</div><div>'+card('本队队史五大纪录',recHtml)+card('里程碑威望（总威望 '+fmtPrestige(c.prestige)+' · 无限累加）','<p>每季董事会可用攻关额度封顶 10.0；同一队每连续执教满 3 季额外 +0.4 威望，夺冠/卫冕/带出大奖与最佳阵容均可持续叠加。</p>'+Object.entries(events).map(([id,[title,n]])=>'<p>'+title+'　'+(c.awards.some(a=>a.id===id)?'已达成':'+'+fmt(n))+'</p>').join(''))+'</div></div>';
 }
 const listRows=rankData.list.slice(0,40).map((item,idx)=>{
  const p=item.p,isMe=item.id===w.managerId;
  const av=p.portrait?'<canvas class="saka-avatar" width="112" height="112" data-head="'+esc(p.portrait)+'" aria-hidden="true"></canvas>':'<span class="saka-avatar-fallback staff" aria-hidden="true">'+esc((p.name||'?').slice(0,1))+'</span>';
  return '<div class="fame-row'+(isMe?' me':'')+'"><span class="fame-rank">'+(idx+1)+'</span>'+av+'<div class="fame-body"><div class="buzz-head"><span>'+reportLink(s,item.id)+(isMe?'':' '+jianghuBadges(s,item.id))+'</span><small>'+esc(item.roleLabel)+'</small></div>'+(item.origin?'<small>'+esc(item.origin)+'</small>':'')+honourPillsHtml(p)+'</div><div class="fame-score"><b>'+fmtPrestige(item.fame)+'</b><small>'+esc(fameTitle(p))+'</small></div></div>';
 }).join('');
 return metrics+tabs+card('足坛名望总谱（泰斗、现役名帅、名嘴、名将、名医名助同榜 · 威望无限累加）','<p><small>任何人退役后都能跨界发光发热甚至多次转行，而玩家始终执掌主帅教鞭。点击任意姓名可查看他的一生跨界轨迹。</small></p><div class="fame-list">'+listRows+'</div>');
}
export function logView(s,state){
 const buzz=(s.buzz||[]).map(b=>{
  const p=b.uid?s.world.people[b.uid]:null;
  const av=p?.portrait?'<canvas class="saka-avatar" width="112" height="112" data-head="'+esc(p.portrait)+'" aria-hidden="true"></canvas>':'<span class="saka-avatar-fallback '+(b.kind==='media'?'staff':'fan')+'" aria-hidden="true">'+(b.kind==='media'?'媒':'圈')+'</span>';
  const authorHtml=p?btn('scout/'+b.uid,esc(b.author),'link'):'<b>'+esc(b.author)+'</b>';
  return '<div class="buzz-item">'+av+'<div class="buzz-body"><div class="buzz-head">'+authorHtml+'<small>'+dateLabel(s,b.day).slice(5)+' · '+esc(b.tag)+'</small></div><p>'+esc(b.text)+'</p></div></div>';
 }).join('');
 return card('球圈热议 · 媒体与球员社媒','<div class="rep-pills"><small>江湖口碑：</small>'+repLabels(s).map(x=>'<span>'+esc(x)+'</span>').join('')+'</div>'+(buzz?'<div class="buzz-list">'+buzz+'</div>':'<p>首轮赛后将刷出评论员点评与外队球员社媒动态。</p>'))+
 card('足坛官方动态',s.news.filter(v=>state.newsClub<0||state.newsClub===v.c).map(v=>'<article><small>'+dateLabel(s,v.day)+' · '+CLUBS[v.c]+' · '+esc(v.what)+'</small><h4>'+(v.uid&&(s.world.people[v.uid]||s.world.alumni[v.uid])?reportLink(s,v.uid):esc(v.name))+'</h4>'+esc(v.detail)+'</article>').join('')||'<p>暂无消息</p>',select('newsClub',{'-1':'全部球队',...CLUBS},state.newsClub));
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
 const lg=s.lastGrowth?.fixtureId===f.id&&[f.home,f.away].includes(s.club)?s.lastGrowth:null;
 let growthHtml='';
 if(lg){
  const parts=[];
  if(lg.top?.length){
   parts.push('<div><b>实战成长：</b>'+lg.top.map(x=>(x.num?x.num+'号 ':'')+esc(x.name)+' +'+x.gain+'%（'+(x.broke?'★突破·'+esc(x.detail):x.xp+'%')+'）').join(' · ')+'</div>');
  }
  if(lg.cohesion){
   const cm=cohesionMeta(lg.cohesion.after);
   parts.push('<div class="coh-line">阵容磨合：'+lg.cohesion.before+'% → '+lg.cohesion.after+'%（'+(lg.cohesion.delta>=0?'+':'')+lg.cohesion.delta+'% · '+esc(cm.tierLabel)+' · 战术落实 '+cm.implPct+'%）</div>');
  }
  if(parts.length)growthHtml='<div class="growth-digest">'+parts.join('')+'</div>';
 }
 const diagHtml=(diag.lines.length||growthHtml)?'<div class="match-diag"><small>战术诊断</small>'+diag.lines.map(l=>'<p>'+esc(l)+'</p>').join('')+(diag.pills.length?'<div class="diag-pills">'+diag.pills.map(x=>'<span>'+esc(x)+'</span>').join('')+'</div>':'')+growthHtml+'</div>':'';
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
