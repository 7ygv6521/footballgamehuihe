const showBond=x=>Math.max(-2,Math.min(2,Math.round((Number(x)-50)/20)))||0;
import {CLUBS,currentWeek,table,availableEnergy} from './season.js';
import {waiting,dateLabel,mine} from './calendar.js';
import {plans} from './life-game.js';
import {extractPlayerTraits} from '../coach/tactical-feedback.js';
import {targets} from './director.js';
import {staffRoles,stay} from './people.js';
import {club,years,group,rating,skills,grades,bond,friends,roster,talentNames,ambition,retiring,clamp} from './talent.js';
import {marketOpen,isWinterWindow,budget,preview,MAX_LISTED} from './deals.js';
import {SPONSORS,sponsorQuote} from './calendar.js';
import {
 clubCash,clubOpCash,clubSalesCash,spendableCash,calcPayrollReserve,buyoutCost,contractRemainingRounds,
 previewBoardInject,summarizeLedger,LEDGER_CATS,staffWeeklyWage,staffTier,staffTierLabel,
 contractTier,tierLabel,playerTierWage,LEAGUE_BASE_POOL,LEAGUE_MID_POOL,LEAGUE_TOTAL_POOL,MAX_SALES_CARRY,clubBasePoolFixed,
} from './economy.js';
import {isFormerPlayer,repLabels} from './jianghu.js';
import {TRAIT_META,STAFF_TITLES,fameTitle,fmtPrestige,honourBadges,honourText,originSummary,staffHireCost,buildJianghuRanking} from './legends.js';
import {styles,levels} from '../coach/policy.js';
import {events,fmt} from './honours.js';
import {matchDiagnosis} from './reports.js';
import {playerXp,seasonBreaksUsed,maxSeasonBreaks,isInGrowthPhase,canShortlist,MAX_SHORTLIST} from './progression.js';
import {esc,money,mark,clubName,opts,select,btn,card,grid,row} from './club-dialog.js';
import {divOfClub,myDivOf,divPoolCfg,divLabel,divShort,clubsInDiv} from './pyramid.js';
import {loadGamePortraits,getGamePortrait} from '../presentation/portrait-catalog.js';
import {aceSkillMeta,playerAceSkill} from '../ace-skills.js';
import {injuryOf,doctorStats,fitnessStats,clubInjuries} from './injuries.js';
import {
 buildBiography,eligibleTorchProteges,MAX_RETIRED_SHIRTS,ACHIEVEMENTS,syncAchievements,
 REGIONAL_DERBIES,getMatchRivalry,
} from './folklore.js';
import {isKeeper} from './world.js';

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
export const nickBadge=p=>p?.nickname?.title?'<span class="nick-chip" title="'+esc(p.nickname.reason||'')+'">「'+esc(p.nickname.title)+'」</span>':'';
export const torchBadge=p=>p?.torchBearer?'<span class="torch-chip" title="承接 '+esc(p.torchBearer.fromName)+' #'+p.torchBearer.num+' 衣钵">✨ #'+p.torchBearer.num+'传人</span>':'';
const bioBoxHtml=(s,uid)=>{const txt=buildBiography(s,uid);return txt?'<div class="bio-box"><small>📜 江湖传记</small><p>'+esc(txt)+'</p></div>':'';};
const who=(s,p)=>'<div class="person">'+head(p)+'<div><h3>'+esc(p.name)+nickBadge(p)+torchBadge(p)+' <strong>'+rating(p)+'</strong></h3><small>'+esc(p.primaryPos)+' · '+years(s,p)+' 岁 · '+ambition(p)+'</small></div></div>';

export const reportLink=(s,id)=>btn('scout/'+id,peopleName(s,id),'link');
const signed=(p,s=null)=>{
 const ace=aceSkillMeta(playerAceSkill(p));
 const inj=s?injuryOf(s,p.id):null;
 const aceHtml=ace?'<div class="ace-banner"><b>◆ 王牌绝活 · '+esc(ace.name)+'</b><small>'+esc(ace.desc)+'</small></div>':'';
 const injHtml=inj?'<div class="inj-banner"><b>🏥 伤停中 · 剩余 '+inj.rounds+' 轮</b><small>'+esc(inj.name)+'（伤停期间休战康复，队医介入理疗中）</small></div>':'';
 return aceHtml+injHtml;
};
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
 const listed=(club(s).listed||[]).includes(p.id)?'<span class="contract-badge listed">挂牌出售</span>':'';
 const unhappy=a.wageUnhappy?'<span class="contract-badge unhappy">渴望加薪</span>':'';
 if(a.leaveAtEnd)return listed+unhappy+'<span class="contract-badge leave">已定季末离队</span>';
 if(retiring({season:s.season+1},p)||retiring(s,p))return listed+unhappy+'<span class="contract-badge exp">本季退役</span>';
 if(a.until<=s.season)return listed+unhappy+'<span class="contract-badge exp">合同年</span>';
 return listed+unhappy;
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
 (a?.club===s.club?'<small>效力 '+(s.season-a.since+1)+' 季 · 队内好友 '+friends(s,p.id).length+' 人 · '+ctText+'</small>'+contractBadge(s,p):'<small>'+esc(a?.club!=null?clubName(s,a.club):'自由球员')+' · '+ctText+'</small>'+jianghuBadges(s,p.id));
}
const PREF_LABELS=['传球 / 带球','稳健 / 冒险','传球 / 射门','留守 / 前插','站位 / 上抢','内收 / 拉边','自主 / 服从','谨慎 / 凶狠'];
const isWatched=(s,id)=>(s.draftWatch||[]).includes(id);
const canWatch=(s,id)=>s.world.clubs.some(t=>t.youth?.includes(id))||(s.draft?.pool||[]).includes(id);
const originLabel=(p,s=null)=>p?.originYouthClub!=null&&CLUBS[p.originYouthClub]?clubName(s,p.originYouthClub)+'青年队':'青年队';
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
  return '本季应急代表'+clubName(s,c)+' '+cur.games+'场'+(cur.goals?' '+cur.goals+'球':'')+(cur.assists?' '+cur.assists+'助':'');
 }
 const prev=p.youthCaps;
 if(prev?.games){
  return '第'+prev.season+'季应急代表'+clubName(s,prev.club)+' '+prev.games+'场'+(prev.goals?' '+prev.goals+'球':'')+(prev.assists?' '+prev.assists+'助':'');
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
 const torchBoost=p.torchBearer&&s.season<=p.torchBearer.bonusUntilSeason?' · ✨衣钵+35%':'';
 const capNote=(focused?'★重点培养 · 本季上限 2 次':isInGrowthPhase(s,p)?'成长期 · 本季上限 2 次':'常规上限 1 次')+torchBoost;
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
  const youthInfo=p.originYouthClub!=null?'<p><small>出身：'+esc(originLabel(p,s))+' · 固定特性：'+skillSummary(p)+(caps?' · '+esc(caps):'')+'</small></p>':'';
  const fameLine='<p><small>生涯总威望 <b>'+fmtPrestige(p.fame)+'</b> · '+esc(fameTitle(p))+(orig?' · '+esc(orig):'')+'</small></p>';
  const btns=[watchBtn(s,id),shortlistBtn(s,id)].filter(Boolean).join('');
  return '<div class="line"><small>球员档案</small>'+btn('close','关闭 ×')+'</div>'+who(s,p)+traitPillsHtml(s,p)+honourPillsHtml(p)+bioBoxHtml(s,id)+fameLine+youthInfo+signed(p,s)+xpBarHtml(s,p,ct?.club)+relationships(s,p)+attributes(p)+prefsBlock(p)+(btns?'<div class="actions">'+btns+'</div>':'')+(v?'<p>本季 '+v.games+' 场 · '+v.goals+' 球 · '+v.assists+' 助攻</p>':'')+trace(s,id);
 }
 const ageTxt=p.born?' · '+years(s,p)+' 岁':'';
 const jobLabel=p.job==='coach'?(w.contracts[id]?.club!=null?clubName(s,w.contracts[id].club)+'主教练':'待业名帅'):p.job==='pundit'?'电视足球评论员':p.job==='staff'?(p.club!=null?clubName(s,p.club)+STAFF_TITLES[p.role]:'待聘'+STAFF_TITLES[p.role]):p.job==='legend'?'荣休足坛泰斗':'江湖人物';
 const av=p.portrait?head(p):'<span class="saka-avatar-fallback staff" aria-hidden="true">'+esc((p.name||'?').slice(0,1))+'</span>';
 const mNick=id===w.managerId&&s.manager?.nickname?.title?'<span class="nick-chip" title="'+esc(s.manager.nickname.reason||'')+'">「'+esc(s.manager.nickname.title)+'」</span>':nickBadge(p);
 let roleDetail='';
 if(p.job==='coach'){
  roleDetail='<p>执教风格：<b>'+(levels[p.profile?.level]||'中级')+' · '+(styles[p.profile?.style]||'均衡')+'</b>'+(w.contracts[id]?.club!=null?' · 执掌'+esc(clubName(s,w.contracts[id].club)):' · 江湖待命，等待俱乐部邀约')+'</p>';
 }else if(p.job==='pundit'){
  const stance=myRel>=1?'力挺护短（输球替你说话稳军心）':myRel<=-1?'毒舌针锋（总爱挑刺带节奏）':'客观中立评述';
  roleDetail='<p>解说席立场：<b>'+stance+'</b></p>';
 }else if(p.job==='staff'){
  const tm=TRAIT_META[p.trait];
  roleDetail='<p>业务岗位：<b>'+esc(STAFF_TITLES[p.role]||'职员')+' · 水平 '+p.level+'</b>'+(tm?'<br>专属标签：<b>'+esc(tm[0])+'</b> — '+esc(tm[1]):'')+'</p>';
 }
 return '<div class="line"><small>人物一生档案</small>'+btn('close','关闭 ×')+'</div><div class="person">'+av+'<div><h3>'+esc(p.name)+mNick+' <strong>'+fmtPrestige(p.fame)+'</strong></h3><small>'+esc(jobLabel)+ageTxt+' · '+esc(fameTitle(p))+'</small></div></div>'+
  bioBoxHtml(s,id)+(orig?'<p><small>'+esc(orig)+'</small></p>':'')+honourPillsHtml(p)+(relBadge?'<div class="connections">'+relBadge+'</div>':'')+roleDetail+'<details open><summary>他的一生轨迹</summary>'+trace(s,id)+'</details>';
}
export function playerCard(s,p){
 const ct=s.world.contracts[p.id],t=club(s);
 const leaveLocked=Boolean(ct?.leaveAtEnd);
 const isRet=retiring(s,p)||retiring({season:s.season+1},p);
 const isListed=(t.listed||[]).includes(p.id);
 const remR=contractRemainingRounds(s,p.id);
 const bCost=buyoutCost(s,p.id);
 const tNum=ct?.tier||contractTier(ct?.wageK||20);
 const canRenew=!leaveLocked&&!isRet&&(ct.until<s.season+2||ct.wageUnhappy);
 const listedCount=(t.listed||[]).length;
 return who(s,p)+honourPillsHtml(p)+bioBoxHtml(s,p.id)+signed(p,s)+relationships(s,p)+
  '<p><small>当前合同：<span class="tier-chip t'+tNum+'">'+tierLabel(tNum)+'</span> <b>'+money(ct?.wageK||0)+'/轮</b> · 剩 <b>'+remR+'</b> 轮'+(bCost>0?' · 解约赔 <b>'+money(bCost)+'</b>':' · 0 解约赔偿')+'</small></p>'+
  (ct?.wageUnhappy?'<p class="warn"><small>⚠️ 该球员认为当前薪档远低于身价，到期留队意愿大幅下降且易遭豪门挖角；可点「一口价续约」升档安抚。</small></p>':'')+
  '<div class="actions">'+
   btn('toggleList/'+p.id,isListed?'取消挂牌':'🏷️ 挂牌出售（'+listedCount+'/'+MAX_LISTED+'）',isListed?'':'ghost',isRet?'disabled':'')+
   btn('intent/keep/'+p.id,ct?.wageUnhappy?'升档续约安抚':'一口价续约','',canRenew?'':'disabled')+
   btn('intent/sell/'+p.id,'解约离队')+
  '</div>'+
  (leaveLocked?'<small>已在事件谈话中定下季末离队，无法绕过事件强留。</small>':'')+
  '<details open><summary>他的经历</summary>'+trace(s,p.id)+'</details>';
}
function list(s,ids,state,selectId,mode){
 const goalGrp=s.life?.recruitGoal&&!s.life.recruitGoal.fulfilled?s.life.recruitGoal.group:-1;
 const slSet=new Set(s.shortlist||[]);
 const preSet=new Set((s.preContracts||[]).map(x=>x.id));
 return '<div class="pick-list">'+ids.map(id=>{
  const p=s.world.people[id],ct=s.world.contracts[id],c=ct?.club;
  const star=(mode==='market'?slSet.has(id):isWatched(s,id))?'★ ':'';
  const goalTag=goalGrp>=0&&group(p)===goalGrp&&(mode==='market'||mode==='youth'||mode==='draft')?' · ★补强目标':'';
  const caps=youthCapsText(s,p);
  const tag=(mode==='youth'||mode==='draft'?originLabel(p,s)+(caps?' · 应急出场':''):(c!=null?clubName(s,c)+'('+divShort(divOfClub(s,c))+')':'自由球员'))+goalTag;
  const ace=aceSkillMeta(playerAceSkill(p));
  let jh=nickBadge(p)+(ace?'<span class="ace-chip">◆'+esc(ace.short)+'</span>':'')+(mode==='market'?jianghuBadges(s,id):'');
  if(mode==='market'&&c!=null){
   if(club(s,c)?.listed?.includes(id))jh+='<span class="contract-badge listed">挂牌8折</span>';
   if(preSet.has(id))jh+='<span class="contract-badge bosman">已预签</span>';
   else if(ct.until<=s.season&&!retiring({season:s.season+1},p))jh+='<span class="contract-badge bosman">合同年</span>';
  }
  return '<button class="pick-row '+(id===selectId?'chosen':'')+'" data-do="target/'+id+'">'+head(p)+'<span><b>'+star+esc(p.name)+jh+'</b><small>'+esc(p.primaryPos)+' · '+years(s,p)+' 岁</small></span><span>'+esc(tag)+'</span><strong>'+rating(p)+'</strong></button>';
 }).join('')+'</div>';
}
const filters=(state,goalie,draft=false)=>goalie?'':select('marketPos',{'-1':'全部位置',1:'后卫',2:'中场',3:'前锋',...(draft?{}:{0:'门将'})},state.pos);
export function draftView(s,state){
 const d=s.draft,k=d.queue[0],m=waiting(s);
 const myDiv=myDivOf(s);
 const divClubs=clubsInDiv(s,myDiv);
 const picks=d.picks.map(a=>row([a.round,esc(clubName(s,a.c)),reportLink(s,a.id),a.n,peopleName(s,a.out)])).reverse();
 const record=card('本届'+divLabel(myDiv)+'选秀记录（'+d.picks.length+' 人）',grid(['轮','球队','新援','号','离队'],picks));
 if(!k){
  const allYouth=divClubs.flatMap(cid=>s.world.clubs[cid]?.youth||[]);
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
  const clubOpts={'-1':'本级全部 '+allYouth.length+' 人','-2':'★ 已关注（'+watchedIds.length+'）',...Object.fromEntries(divClubs.map(cid=>[cid,clubName(s,cid)+'青年队'+(cid===s.club?'（本队）':'')]))};
  const caps=p?youthCapsText(s,p):'';
  const scoutBody=p
   ?who(s,p)+'<p><small>所属：'+esc(originLabel(p,s))+' · 固定特性：'+skillSummary(p)+' · 明年（第 '+(s.season+1)+' 季）进入本级 50 人选秀池</small></p>'+(caps?'<p class="gold">'+esc(caps)+'</p>':'')+signed(p)+attributes(p)+prefsBlock(p)+'<div class="actions">'+watchBtn(s,id)+'</div>'
   :'<p>当前筛选条件下没有符合的青年队球员。</p>';
  return '<section class="draft-title"><small>下届新秀前瞻　 /　第 '+(s.season+1)+' 季'+divLabel(myDiv)+'选秀池（50 人青年队）</small><h2>'+divLabel(myDiv)+' 50 名青年队新苗</h2><p>本级 10 支球队各 5 人（共 10 门将 + 40 外场），全部准确属性公开。下季休赛期升班马享最优先顺位，其余球队按战绩倒序挑选。已关注 '+watchedIds.length+' 人。</p></section>'+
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
 return '<section class="draft-title"><small>'+divLabel(myDiv)+'新秀大会　 /　'+(s.season===1?'首季按实力从弱到强':'升班马优先 · 按上季排名倒序')+'　 /　 每队每轮一人</small><h2>第 '+k.round+' 轮，第 '+(d.picks.length+1)+' 顺位</h2><p>本届本级共 50 名青年队新人（已关注候选优先置顶）。你还有 '+d.queue.filter(v=>v.c===s.club).length+' 个空缺，这次补入'+(k.keeper?'门将':'外场球员')+'（接替 '+peopleName(s,k.out)+'，默认 '+k.n+' 号）。选秀权不能交易。</p><div class="order">'+d.order.map(c=>'<span class="'+(c===s.club?'now':'')+'">'+esc(clubName(s,c))+'</span>').join('')+'</div></section>'+
 '<div class="cols"><div>'+card('可选球员 · '+ids.length,'<div class="actions">'+filterBar+'</div>'+list(s,ids,state,id,'draft'))+'</div><div>'+card('考察报告',who(s,p)+'<p><small>出身：'+esc(originLabel(p,s))+' · 固定特性：'+skillSummary(p)+'</small></p>'+(caps?'<p class="gold">'+esc(caps)+'</p>':'')+signed(p)+attributes(p)+prefsBlock(p)+'<p>入选后自动签约三季，全队 18 人均可进比赛名单，入队后可在球队页自由修改 1–99 号。</p><div class="actions">'+btn('answer/'+m.id+'/'+id,'选中 '+esc(p.name),'primary')+watchBtn(s,id)+'</div>')+record+'</div></div>';
}
export function marketView(s,state){
 const t=club(s),free=s.world.free,myDiv=myDivOf(s),cfg=divPoolCfg(myDiv);
 const pool=[...free,...s.world.clubs.flatMap(x=>x===t?[]:x.shirts)].filter(id=>!retiring(s,s.world.people[id]));
 const goal=s.life?.recruitGoal&&!s.life.recruitGoal.fulfilled?s.life.recruitGoal:null;
 const goalGrp=goal?goal.group:-1;
 const warmSet=new Set(pool.filter(id=>showBond(bond(s,id,s.world.managerId))!==0||isFormerPlayer(s,id)));
 const slSet=new Set((s.shortlist||[]).filter(id=>pool.includes(id)));
 const expSet=new Set(pool.filter(id=>{
  const a=s.world.contracts[id];
  return a?.club!=null&&a.club!==s.club&&a.until<=s.season&&!retiring({season:s.season+1},s.world.people[id]);
 }));
 const aiListedSet=new Set(pool.filter(id=>{
  const c=s.world.contracts[id]?.club;
  return c!=null&&c!==s.club&&club(s,c)?.listed?.includes(id);
 }));
 const sortedAll=pool.slice().sort((a,b)=>{
  const sa=slSet.has(a)?1:0,sb=slSet.has(b)?1:0;
  const ga=goalGrp>=0&&group(s.world.people[a])===goalGrp?1:0;
  const gb=goalGrp>=0&&group(s.world.people[b])===goalGrp?1:0;
  return (sa!==sb&&state.filter===4?sb-sa:0)||(gb-ga)||rating(s.world.people[b])-rating(s.world.people[a]);
 });
 const base=state.filter===1?sortedAll.filter(id=>free.includes(id))
  :state.filter===2?sortedAll.filter(id=>!free.includes(id))
  :state.filter===3?sortedAll.filter(id=>warmSet.has(id))
  :state.filter===4?sortedAll.filter(id=>slSet.has(id))
  :state.filter===5?sortedAll.filter(id=>expSet.has(id))
  :state.filter===6?sortedAll.filter(id=>aiListedSet.has(id))
  :sortedAll;
 const mDiv=state.marketDiv??-1;
 const divFiltered=mDiv>=0?base.filter(id=>{
  const c=s.world.contracts[id]?.club;
  return c!=null&&divOfClub(s,c)===mDiv;
 }):base;
 const ids=divFiltered.filter(id=>state.pos<0||group(s.world.people[id])===state.pos);
 if(state.uid&&pool.includes(state.uid)&&!ids.includes(state.uid)&&state.filter!==4)ids.unshift(state.uid);
 const id=ids.includes(state.uid)?state.uid:ids[0],p=id?s.world.people[id]:null;
 const options=p?roster(s).filter(x=>(group(x)===0)===(group(p)===0)).sort((a,b)=>buyoutCost(s,a.id)-buyoutCost(s,b.id)||rating(a)-rating(b)):[];
 const out=options.find(x=>x.id===state.out)||options[0];
 const openNow=marketOpen(s);
 const winterNow=isWinterWindow(s);

 // Incoming real-cash offers (listed sales & giant poaching bids -> credits cross-season salesCash!)
 const offers=(s.offers||[]).filter(o=>t.shirts.includes(o.uid)&&s.world.people[o.uid]);
 const offersHtml=offers.length
  ?'<section class="offers-panel"><div class="line"><h3>📨 收到外队真实报价（'+offers.length+' 份 · 成交 0 解约赔偿 · 入卖人留存）</h3><small>'+(openNow?'本窗有效':'窗口关闭')+'</small></div>'+
    offers.map(o=>{
     const op=s.world.people[o.uid];
     const isPoach=o.kind==='poach';
     const bDiv=divOfClub(s,o.buyerClub);
     return '<div class="offer-item'+(isPoach?' poach':'')+'"><div class="offer-info"><div><span class="offer-tag">'+(isPoach?'🔥 豪门溢价挖角':'🏷️ 挂牌套现报价')+'</span><b>'+esc(clubName(s,o.buyerClub))+'</b><span class="div-badge d'+bDiv+'">'+divShort(bDiv)+'</span> 求购 '+reportLink(s,op.id)+'（'+esc(op.primaryPos)+' · '+rating(op)+'）· 报价 <b>'+money(o.fee)+'</b></div><p>'+esc(o.note)+'</p></div><div class="actions">'+btn('acceptOffer/'+o.id,'接受套现 +'+money(o.fee),'primary',openNow?'':'disabled')+btn('rejectOffer/'+o.id,isPoach?'强硬留人':'拒绝报价')+'</div></div>';
    }).join('')+'</section>'
  :'';

 // Pending user Bosman pre-contracts for next season
 const myPre=(s.preContracts||[]).filter(x=>x.toClub===s.club&&s.world.people[x.id]);
 const bosmanStrip=myPre.length
  ?'<div class="bosman-strip"><b>⏳ 已锁定下季（第 '+(s.season+1)+' 季）免签强援：</b>'+myPre.map(x=>esc(s.world.people[x.id].name)+'（0转会费 · '+tierLabel(contractTier(x.wageK))+' '+money(x.wageK)+'/轮 · 接替 '+esc(s.world.people[x.outId]?.name||'')+'）').join('；')+'</div>'
  :'';

 // Instant one-price transparent quote card (strict 3-tier fixed wages!)
 const est=p&&out?preview(s,'buy',id,0,out.id,{ignoreWindow:true}):null;
 const isRivalExpiring=Boolean(p&&expSet.has(id));
 const bosEst=isRivalExpiring&&out?preview(s,'bosman',id,0,out.id,{ignoreWindow:true}):null;
 let estHtml='';
 if(est){
  if(est.baseWage==null){
   estHtml='<div class="deal-quote-box"><small>极简一口价明账</small><p class="warn">'+esc(est.reason||'当前阶段暂不能办理引援')+'</p></div>';
  }else{
   const wObj=est.willingness||{status:'willing',label:'—',requiredBump:0};
   const wCls=wObj.status==='willing'?'ok':wObj.status==='refuse'?'bad':'warn';
   const bTier=est.baseTier||contractTier(est.baseWage);
   estHtml='<div class="deal-quote-box">'+
    '<small>极简一口价明账（0 签字费 · 三档死薪 · '+(openNow?'窗口已开，满足条件即刻成交':'关窗期亦可提前预估')+'）</small>'+
    '<div class="deal-quote-grid">'+
     '<div><small>一口价转会费</small><b>'+(est.fee>0?money(est.fee)+(est.sellerListed?'（8折）':''):'0 万（自由身）')+'</b></div>'+
     '<div><small>腾位解约赔偿（'+esc(out.name)+'）</small><b class="'+(est.buyout>0?'warn':'ok')+'">'+money(est.buyout)+'（剩'+(est.remRounds??0)+'轮）</b></div>'+
     '<div><small>球员加盟意愿</small><b class="'+wCls+'">'+esc(wObj.label)+'</b></div>'+
    '</div>'+
    (est.staffBoostNote?'<p class="gold">★ '+esc(est.staffBoostNote)+'</p>':'')+
    '<p>基准薪档 <span class="tier-chip t'+bTier+'">'+tierLabel(bTier)+'</span> <b>'+money(est.baseWage)+'/轮</b>'+(est.rel>=2&&rating(p)<84?'（深交降一档）':'')+' · 即时买断共需 <b>'+money(est.totalCost)+'</b>（优先扣卖人留存）</p>'+
    (est.buyout>0?'<small>提示：不想赔付 '+money(est.buyout)+' 解约金，可先在「阵容与战术」把 '+esc(out.name)+' 挂牌卖给外队套现（转会费存入跨季留存），或改选合同快到期的队友腾位。</small>':'')+
    (isRivalExpiring&&bosEst&&bosEst.nextSeasonCost!=null?'<small class="gold">⏳ 该球员处于合同年：'+(winterNow?'冬窗可 0 转会费预签下季（下季初接替 '+esc(out.name)+'，赔偿 '+money(bosEst.nextSeasonCost)+'）':'第 9 轮后冬窗开放 0 转会费预签下季')+'</small>':'')+
    (est.reason&&wObj.status==='refuse'?'<p class="warn">'+esc(est.reason)+'</p>':'')+
   '</div>';
  }
 }

 const goalBanner=goal?'<p class="gold">★ 当前队内补强承诺：<b>'+esc(goal.posLabel)+'</b>（'+esc(goal.askedByName)+'建言，已为你置顶高亮）</p>':'';
 const filterOpts={
  0:'全部球员 · '+pool.length+' 人',
  1:'自由市场（0 转会费）',
  2:'其他俱乐部',
  3:'★ 与我有交情 / 旧部 · '+warmSet.size+' 人',
  4:'★ 我的引援目标 · '+slSet.size+' 人',
  5:'⏳ 合同年 / 可免签 · '+expSet.size+' 人',
  6:'🏷️ 对手挂牌（8 折） · '+aiListedSet.size+' 人',
 };
 const divOpts={'-1':'全部三级',0:'超级联赛',1:'甲级联赛',2:'乙级联赛'};
 const canBuyNow=openNow&&est&&est.baseWage!=null&&est.willingness?.status!=='refuse';
 const canBosmanNow=winterNow&&isRivalExpiring&&bosEst&&bosEst.baseWage!=null&&bosEst.willingness?.status!=='refuse'&&!(s.preContracts||[]).some(x=>x.id===id);
 const baseP=t.basePool||clubBasePoolFixed(t,myDiv),midP=t.midPool||Math.round(cfg.mid/10);
 const midPct=((midP*100)/cfg.mid).toFixed(1);
 return offersHtml+bosmanStrip+'<div class="cols"><div>'+card('全三级球员名单（已公开全部 '+pool.length+' 人）',goalBanner+'<div class="actions">'+select('marketFilter',filterOpts,state.filter>6?0:state.filter)+select('marketDiv',divOpts,mDiv)+filters(state,false)+'</div>'+(ids.length?list(s,ids,state,id,'market'):state.filter===4?'<p>引援目标清单暂无球员。可在「全部球员」或任意外队球员弹窗点「☆ 加入引援目标」。</p>':'<p>当前筛选下暂无球员。</p>'),openNow?(winterNow?'冬窗已开':'夏窗已开'):'暂时关窗')+'</div><div>'+
 card('引援意向 · 极简一口价',p?who(s,p)+honourPillsHtml(p)+signed(p)+xpBarHtml(s,p,s.world.contracts[id]?.club)+attributes(p)+relationships(s,p)+'<p>若签下他，让谁腾出 18 人名单？（按解约赔偿金由低到高排序）</p>'+select('out',Object.fromEntries(options.map(x=>[x.id,x.name+' · '+x.primaryPos+' · '+rating(x)+'（赔 '+money(buyoutCost(s,x.id))+'）'])),out.id)+'<p>'+reportLink(s,out.id)+' 的档案可供比较。</p>'+estHtml+'<div class="actions">'+btn('intent/buy/'+id+'/'+out.id,openNow?'一口价签约':'一口价签约（待开窗）','primary',canBuyNow?'':'disabled')+(isRivalExpiring?btn('intent/bosman/'+id+'/'+out.id,winterNow?'⏳ 0转会费预签下季':'⏳ 冬窗免签预签','',canBosmanNow?'':'disabled'):'')+shortlistBtn(s,id)+'</div>':'<p>此筛选条件暂无人选。</p>')+
 card('俱乐部金库 · 可自由支配 '+money(spendableCash(s)),'<p>本季'+divLabel(myDiv)+'固定大盘 <b>'+money(baseP+midP)+'</b>（基本盘 '+money(baseP)+' + 中间盘 '+money(midP)+' · 占 '+midPct+'%）。当前账面 <b>'+money(clubCash(s))+'</b> = 本季日常余额 <b>'+money(clubOpCash(s))+'</b>（季末清零） + 跨季卖人留存 <b>'+money(clubSalesCash(s))+'</b>（上限 2,500 万，花钱优先扣），已留发薪预留 <b>'+money(calcPayrollReserve(s))+'</b>。</p><div class="actions">'+btn('go/board','去董事会查固定大盘与账本 →')+'</div>')+'</div></div>';
}
const actions={keep:'一口价续约',sell:'解约送走',buy:'一口价引进',bosman:'冬窗免签预签',upgrade:'职员进修升级',replace:'更换职员',retain:'职员确认留任'};
export function offerSummaryText(q){
 if(!q)return '';
 const parts=[];
 if(q.fee>0)parts.push('转会费 '+money(q.fee));
 if(q.buyout>0)parts.push('解约赔偿 '+money(q.buyout));
 if(q.offerWage>0)parts.push(tierLabel(q.offerTier||contractTier(q.offerWage))+' '+money(q.offerWage)+'/轮');
 if(q.totalCost>0)parts.push('实付现金 '+money(q.totalCost));
 return parts.join(' · ');
}
export function petition(s,action,id,out,tierBump=0){
 const q=preview(s,action,id,tierBump,out),p=s.world.people[id];
 const boostLine=q.staffBoostNote?'<p class="gold">★ '+esc(q.staffBoostNote)+'</p>':'';
 const isWageAction=['buy','bosman','keep'].includes(action)&&q.baseWage!=null&&q.willingness&&q.willingness.status!=='refuse';
 const bTier=q.baseTier||contractTier(q.baseWage||20);
 const reqBump=q.willingness?.requiredBump||0;
 const wageOpts={
  0:'基准合同：'+tierLabel(bTier)+'（'+money(playerTierWage(bTier))+'/轮）'+(reqBump===0?' · ✅ 达标':' · 低于期望'),
 };
 if(bTier>1){
  wageOpts[1]='跨档打动：'+tierLabel(bTier-1)+'（'+money(playerTierWage(bTier-1))+'/轮） · ✅ 达标';
 }
 let body='';
 if(!q.staff&&q.baseWage==null){
  body='';
 }else if(q.staff){
  body='<p>办理费用：<b>'+money(q.fee)+'</b>（优先扣卖人留存再扣日常余额，100% 即刻生效）。</p>';
 }else if(action==='sell'){
  body='<p class="warn">直接解约须按合同全额支付 '+esc(p.name)+' 剩余 '+(q.remRounds??0)+' 轮薪资赔偿金：<b>'+money(q.buyout)+'</b>，并自由签入 '+esc(q.fillName||'替补')+' 补齐 18 人。</p><p><small>建议：若想免赔且把转会费存入跨季卖人留存，请点「取消」改用「🏷️ 挂牌出售」等外队报价。</small></p>';
 }else if(action==='keep'){
  body='<p><b>0 签字费 · 三档死薪</b>，直接续约两年至第 '+Math.max(s.season+2,(s.world.contracts[id]?.until||s.season)+2)+' 季。</p>'+
   '<p>球员意愿：<b>'+esc(q.willingness?.label||'')+'</b> · 新合同 <span class="tier-chip t'+(q.offerTier||bTier)+'">'+tierLabel(q.offerTier||bTier)+'</span> <b>'+money(q.offerWage)+'/轮</b></p>';
 }else if(action==='bosman'){
  body='<p><b>0 转会费 · 0 签字费 · 三档死薪</b>，冬窗提前锁定 '+esc(p.name)+' 于第 '+(s.season+1)+' 季初免签报到，接替 '+peopleName(s,out)+'。</p>'+
   '<p>新合同：<span class="tier-chip t'+(q.offerTier||bTier)+'">'+tierLabel(q.offerTier||bTier)+'</span> <b>'+money(q.offerWage)+'/轮</b> · 下季初腾位解约赔偿：<b>'+money(q.nextSeasonCost)+'</b>'+(q.nextSeasonCost===0?'（合同到期无缝交接！）':'')+'</p>';
 }else{
  body=boostLine+
   '<p><b>0 签字费 · 100% 一口价即刻成交</b>，成功后 '+peopleName(s,out)+' 离队。</p>'+
   '<div class="deal-quote-grid">'+
    '<div><small>转会费（入卖方卖人留存）</small><b>'+money(q.fee)+'</b></div>'+
    '<div><small>解约赔偿（'+peopleName(s,out)+'）</small><b>'+money(q.buyout)+'</b></div>'+
    '<div><small>本次实付（优先扣留存）</small><b>'+money(q.totalCost)+'</b></div>'+
   '</div>'+
   '<p>球员意愿：<b>'+esc(q.willingness?.label||'')+'</b> · 签约合同 <span class="tier-chip t'+(q.offerTier||bTier)+'">'+tierLabel(q.offerTier||bTier)+'</span> <b>'+money(q.offerWage)+'/轮</b></p>';
 }
 const wagePicker=isWageAction
  ?(bTier>1?'<label>三档固定合同方案<select id="wage-boost">'+opts(wageOpts,tierBump?1:0)+'</select></label>':'<p><small>该球员已属一档顶薪（15 万/轮），无更高薪档，靠排名与江湖交情达成一致。</small></p>')
  :'';
 return '<div class="line"><small>极简一口价确认（绝不欠钱 · 三档死薪）</small>'+btn('close','取消 ×')+'</div><h2>'+actions[action]+' · '+esc(p.name)+'</h2>'+
  body+wagePicker+
  '<p><small>当前日常余额 '+money(clubOpCash(s))+' + 卖人留存 '+money(clubSalesCash(s))+' · 可自由支配 '+money(spendableCash(s))+'（已留发薪预留 '+money(calcPayrollReserve(s))+'）</small></p>'+
  (q.reason?'<p class="warn">'+esc(q.reason)+'</p>':btn('send/'+action+'/'+id+'/'+out,'确认一口价成交 →','primary'));
}
export function staffPoolModal(s,roleIdx){
 const roleName=STAFF_TITLES[roleIdx]||'职员';
 const avail=(s.world.staffPool||[]).map(id=>s.world.people[id]).filter(p=>p&&p.job==='staff'&&p.role===roleIdx&&p.club==null)
  .sort((a,b)=>((isFormerPlayer(s,b.id)?100:0)+b.level*10+(b.fame||0))-((isFormerPlayer(s,a.id)?100:0)+a.level*10+(a.fame||0)));
 const rows=avail.map(p=>{
  const av=p.portrait?'<canvas class="saka-avatar" width="112" height="112" data-head="'+esc(p.portrait)+'" aria-hidden="true"></canvas>':'<span class="saka-avatar-fallback staff" aria-hidden="true">'+esc((p.name||'?').slice(0,1))+'</span>';
  const cost=staffHireCost(p),wk=staffWeeklyWage(p),stNum=staffTier(p),tm=TRAIT_META[p.trait],canHire=!s.draft.active&&spendableCash(s)>=cost;
  return '<div class="pool-cand">'+av+'<div class="pool-cand-body"><div class="buzz-head"><span>'+reportLink(s,p.id)+jianghuBadges(s,p.id)+'</span><small>水平 '+p.level+' · <span class="tier-chip t'+stNum+'">'+staffTierLabel(p)+'</span> '+money(wk)+'/轮 · 威望 '+fmtPrestige(p.fame)+'</small></div><small>'+esc(originSummary(p))+'</small>'+honourPillsHtml(p)+(tm?'<p><b>'+esc(tm[0])+'</b> — '+esc(tm[1])+'</p>':'')+'<div class="actions">'+btn('hireStaff/'+roleIdx+'/'+p.id,'聘任（'+money(cost)+'）','primary',canHire?'':'disabled')+'</div></div></div>';
 }).join('');
 return '<div class="line"><small>江湖待聘池 · '+esc(roleName)+'</small>'+btn('close','关闭 ×')+'</div><h3>选择接任「'+esc(roleName)+'」的人选</h3><p><small>当前可自由支配资金 '+money(spendableCash(s))+'（日常 '+money(clubOpCash(s))+' + 留存 '+money(clubSalesCash(s))+'）。原职员卸任后会进入待聘池，仍可能被其他俱乐部聘走或跨界转行。</small></p>'+(rows?'<div class="pool-list">'+rows+'</div>':'<p>暂无待聘人选。</p>');
}
export function ceremonyModal(s){
 const c=s?.ceremonies?.[0];
 if(!c)return '';
 const avatarFor=(uid,ch='★')=>{
  const p=uid?s.world.people[uid]:null;
  return p?.portrait?'<canvas class="saka-avatar gold" width="112" height="112" data-head="'+esc(p.portrait)+'" aria-hidden="true"></canvas>':'<span class="saka-avatar-fallback staff" aria-hidden="true">'+esc(ch)+'</span>';
 };
 if(c.kind==='farewell'){
  const t=s.world.clubs[c.club];
  const vet=s.world.people[c.uid];
  const retiredCount=Object.keys(t?.retiredNumbers||{}).length;
  const alreadyRet=Boolean(t?.retiredNumbers?.[c.num]);
  const blockedNo1=c.num===1&&vet&&!isKeeper(vet);
  const canRetire=!alreadyRet&&!blockedNo1&&retiredCount<MAX_RETIRED_SHIRTS;
  const proteges=eligibleTorchProteges(s,c.club,c.uid);
  const protOpts=Object.fromEntries(proteges.map(pr=>[pr.id,pr.name+'（'+years(s,pr)+'岁 · '+pr.primaryPos+' · 评分 '+rating(pr)+'）']));
  return '<dialog id="ceremony-modal" class="ceremony-dialog farewell-ceremony" aria-label="功勋老将告别仪式"><div class="ceremony-dialog">'+
   '<div class="ceremony-kicker">💐 功勋老将主场告别仪式 · '+esc(clubName(s,c.club))+'</div>'+
   '<h2>#'+c.num+' '+esc(c.name)+(c.nickname?' · 「'+esc(c.nickname)+'」':'')+'</h2>'+
   '<div class="record-hero">'+avatarFor(c.uid,'💐')+'<div><div class="record-val">队史 '+c.apps+' 场 · '+c.goals+' 球 · '+c.assists+' 助</div><b>'+esc(c.pos||'')+(c.honoursCount?' · 荣誉 '+c.honoursCount+' 项':' · 俱乐部功勋老将')+'</b><br><small>全场看台起立致敬，掌声经久不息（球迷热度 +4，威望 +0.2）</small></div></div>'+
   '<p>老将谢幕时刻，请你亲手决定这件传奇 <b>#'+c.num+' 号</b>球衣的最终宿命：</p>'+
   '<div class="farewell-choices">'+
    '<div class="fw-card"><h4>🏛️ 永久封存 #'+c.num+' 号</h4><p><small>将 #'+c.num+' 号刻入俱乐部荣誉墙（当前已封存 '+retiredCount+'/'+MAX_RETIRED_SHIRTS+' 件），此后队内永不再有球员身披此号。</small></p>'+
     (canRetire?btn('retireShirt/'+c.uid+'/'+c.num,'永久封存 #'+c.num+' 号 →','primary'):'<small class="warn">'+(alreadyRet?'该号码已封存':blockedNo1?'1 号门将号受保护':'本队已达 '+MAX_RETIRED_SHIRTS+' 件封存上限')+'</small>')+
    '</div>'+
    '<div class="fw-card"><h4>✨ 衣钵传承给新秀</h4><p><small>亲手将 #'+c.num+' 号传给队内 ≤21 岁同位置新秀，接班人获「#'+c.num+' 传人」印记且<b>下季实战成长 +35%</b>！</small></p>'+
     (proteges.length?'<label><select id="torch-protege">'+opts(protOpts,proteges[0].id)+'</select></label>'+btn('passTorch/'+c.uid,'亲授 #'+c.num+' 号衣钵 →','primary'):'<small>队内暂无 ≤21 岁同位置新秀可接班</small>')+
    '</div>'+
   '</div>'+
   '<div class="ceremony-foot">'+btn('ackCeremony','仅鼓掌致敬谢幕（保留号码常规流通）','ghost')+'</div>'+
   '</div></dialog>';
 }
 if(c.kind==='promotion'){
  return '<dialog id="ceremony-modal" class="ceremony-dialog promo-ceremony" aria-label="升级盛典"><div class="ceremony-dialog">'+
   '<div class="ceremony-kicker">🎉 冲级成功 · '+esc(clubName(s,c.club))+'</div>'+
   '<h2>'+divLabel(c.fromDiv)+' → '+divLabel(c.toDiv)+'</h2>'+
   '<div class="record-hero">'+mark(c.club,'',s)+'<div><div class="record-val">'+(c.toDiv===0?'荣耀冲超！':'成功冲甲！')+'</div><b>'+divLabel(c.fromDiv)+'第 '+c.place+' 名直接升级</b><br><small>下季固定商业大盘跃升至 '+money(c.nextPool||0)+'</small></div></div>'+
   '<p>'+esc(c.headline)+'</p>'+
   '<div class="ceremony-foot">'+btn('ackCeremony','踏上更高级别舞台 →','primary')+'</div>'+
   '</div></dialog>';
 }
 if(c.kind==='relegation'){
  return '<dialog id="ceremony-modal" class="ceremony-dialog releg-ceremony" aria-label="降级与重整"><div class="ceremony-dialog">'+
   '<div class="ceremony-kicker">⬇ 赛季降级 · '+esc(clubName(s,c.club))+'</div>'+
   '<h2>'+divLabel(c.fromDiv)+' → '+divLabel(c.toDiv)+'</h2>'+
   '<div class="record-hero">'+mark(c.club,'',s)+'<div><div class="record-val">卧薪尝胆</div><b>'+divLabel(c.fromDiv)+'第 '+c.place+' 名降级</b><br><small>下季商业大盘调整为 '+money(c.nextPool||0)+' · 董事会力挺不换帅</small></div></div>'+
   '<p>'+esc(c.headline)+'</p>'+
   '<div class="ceremony-foot">'+btn('ackCeremony','带队重整杀回来 →','primary')+'</div>'+
   '</div></dialog>';
 }
 if(c.kind==='record'){
  return '<dialog id="ceremony-modal" class="ceremony-dialog record-ceremony" aria-label="打破队史纪录"><div class="ceremony-dialog">'+
   '<div class="ceremony-kicker">🎉 打破队史里程碑 · '+esc(clubName(s,c.club))+'</div>'+
   '<h2>'+esc(c.recTitle)+'</h2>'+
   '<div class="record-hero">'+avatarFor(c.holderUid,'🏆')+'<div><div class="record-val">'+esc(c.newVal)+'</div><b>'+esc(c.holderName)+'</b><br><small>原纪录：'+esc(c.prevVal)+'</small></div></div>'+
   '<p>'+esc(c.headline)+'</p>'+
   '<div class="ceremony-foot">'+btn('ackCeremony','载入队史荣誉册 →','primary')+'</div>'+
   '</div></dialog>';
 }
 const gDiv=c.div??myDivOf(s);
 const awards=(c.awards||[]).map(a=>'<div class="gala-card'+(a.club===s.club?' mine':'')+'">'+avatarFor(a.uid,'★')+'<small>'+esc(a.label)+'</small><b>'+esc(a.name)+'</b><span>'+esc(clubName(s,a.club))+' · '+esc(a.detail)+'</span></div>').join('');
 const xi=c.bestXI||[];
 const myXiCount=xi.filter(x=>x.club===s.club).length;
 const lineHtml=(g,label)=>{
  const list=xi.filter(x=>x.posGroup===g);
  if(!list.length)return '';
  return '<div class="xi-line" aria-label="'+label+'">'+list.map(x=>'<div class="xi-pill'+(x.club===s.club?' mine':'')+'">'+avatarFor(x.uid,label.slice(0,1))+'<div><b>'+esc(x.name)+'</b><small>'+esc(clubName(s,x.club))+' · '+esc(x.roleLabel)+'</small></div></div>').join('')+'</div>';
 };
 return '<dialog id="ceremony-modal" class="ceremony-dialog gala-ceremony" aria-label="年度颁奖盛典"><div class="ceremony-dialog">'+
  '<div><div class="ceremony-kicker">🏆 第 '+c.season+' 赛季 · '+divLabel(gDiv)+'年度颁奖盛典</div><h2>荣耀之夜 · 群星加冕</h2></div>'+
  '<div class="gala-ribbon"><span>'+divLabel(gDiv)+'冠军：<b>'+esc(clubName(s,c.leagueChamp))+'</b></span><span>全国足协杯：<b>'+esc(clubName(s,c.cupChamp))+'</b></span><span>最佳主帅：<b>'+esc(c.bestCoachName)+'（'+esc(clubName(s,c.bestCoachClub))+'）</b></span></div>'+
  '<div class="gala-awards">'+awards+'</div>'+
  (xi.length?'<div class="gala-xi"><div class="gala-xi-head"><b>赛季最佳阵容（11 人 · 4-3-3）</b><small>本队入选 '+myXiCount+' 人</small></div>'+lineHtml(3,'前锋')+lineHtml(2,'中场')+lineHtml(1,'后卫')+lineHtml(0,'门将')+'</div>':'')+
  '<div class="ceremony-foot">'+btn('ackCeremony','收入荣誉殿堂 →','primary')+'</div>'+
  '</div></dialog>';
}
export function board(s){
 const t=club(s),myDiv=myDivOf(s),cfg=divPoolCfg(myDiv);
 const heat=t.fanHeat??cfg.heatTarget,stars='★'.repeat(clamp(Math.round(heat/20),1,5));
 const sp=t.sponsor?sponsorQuote(t.sponsor,heat,t):null;
 const opNow=clubOpCash(s),salesNow=clubSalesCash(s),spendNow=spendableCash(s),reserveNow=calcPayrollReserve(s);
 const baseP=t.basePool||clubBasePoolFixed(t,myDiv),midP=t.midPool||Math.round(cfg.mid/10),totalPool=baseP+midP;
 const midPct=((midP*100)/cfg.mid).toFixed(1);
 const baseBarPct=Math.round((baseP/Math.max(1,totalPool))*100);
 const paidPool=(t.basePaid||0)+(t.midPaid||0);
 const remPool=Math.max(0,totalPool-paidPool);
 const led=summarizeLedger(t);
 const minPctStr=Math.round(cfg.minShare*100)+'%–'+Math.round(cfg.maxShare*100)+'%';
 const divTotalStr=(cfg.total/100000).toFixed(2)+' 亿';
 const divMidStr=cfg.mid>=100000?(cfg.mid/100000).toFixed(2)+' 亿':money(cfg.mid);

 const docSt=doctorStats(t),fitSt=fitnessStats(t),myInj=clubInjuries(s,s.club);
 const staffHtml=t.staff.map((m,i)=>{
  const mp=s.world.people[m.id]||m;
  const av=mp.portrait?'<canvas class="saka-avatar" width="112" height="112" data-head="'+esc(mp.portrait)+'" aria-hidden="true"></canvas>':'<span class="saka-avatar-fallback staff" aria-hidden="true">'+esc((mp.name||'?').slice(0,1))+'</span>';
  const tm=TRAIT_META[mp.trait];
  const orig=originSummary(mp);
  const stNum=staffTier(mp);
  const extraMed=i===3
   ?'<p class="med-stat-line">当前实效：全队受伤率 <b>−'+docSt.reductionPct+'%</b> · 中伤提前 1 轮复出率 <b>'+docSt.earlyHealPct+'%</b>'+(myInj.length?' · 医疗室在治 <b>'+myInj.length+'</b> 人':' · 当前全员健康')+'</p>'
   :i===4
    ?'<p class="med-stat-line">当前实效：赛间日均回血 <b>+'+fitSt.recoveryPerDay+'</b>（每周多恢复 <b>+'+fitSt.extraPerWeek+'%</b>，助双赛避开拉伤红线）</p>'
    :'';
  return '<article><div class="staff-head">'+av+'<div><small>'+staffRoles[i][0]+'　/　水平 '+mp.level+' · <span class="tier-chip t'+stNum+'">'+staffTierLabel(mp)+'</span> '+money(staffWeeklyWage(mp))+'/轮'+(tm?' · '+esc(tm[0]):'')+'</small><h3>'+reportLink(s,mp.id)+jianghuBadges(s,mp.id)+'</h3>'+(orig?'<small>'+esc(orig)+'</small>':'')+'</div></div>'+honourPillsHtml(mp)+'<p>'+staffRoles[i][1]+(tm?'（'+esc(tm[1])+'）':'')+'</p>'+extraMed+'<div class="actions">'+btn('staffPool/'+i,'选聘江湖人选','primary')+btn('intent/upgrade/'+mp.id,'进修升级')+btn('intent/retain/'+mp.id,'确认留任')+'</div></article>';
 }).join('');

 // Current Division 10-Club Fixed Pool Breakdown (Exact zero-inflation conserved pool!)
 const divClubsSorted=clubsInDiv(s,myDiv).map(cid=>s.world.clubs[cid]).sort((a,b)=>((b.basePool||0)+(b.midPool||0))-((a.basePool||0)+(a.midPool||0)));
 const leaguePoolRows='<div class="pool-table-mini"><div class="pool-table-row head"><span>俱乐部</span><span>基本盘</span><span>中间盘（份额）</span><span>本季总盘</span></div>'+
  divClubsSorted.map(c=>{
   const bp=c.basePool||clubBasePoolFixed(c,myDiv),mp=c.midPool||Math.round(cfg.mid/10);
   const pct=((mp*100)/cfg.mid).toFixed(1);
   return '<div class="pool-table-row'+(c.id===s.club?' mine':'')+'"><b>'+esc(clubName(s,c.id))+'</b><span>'+money(bp)+'</span><span>'+money(mp)+' ('+pct+'%)</span><b>'+money(bp+mp)+'</b></div>';
  }).join('')+'</div>';

 const fiscalHtml=t.lastFiscalClose
  ?'<div class="fiscal-note">上季财年结账（第 '+t.lastFiscalClose.season+' 季）：日常未用余额 <b>'+money(t.lastFiscalClose.clearedOp)+'</b> 已上缴股东清零；卖人留存结转 <b>'+money(t.lastFiscalClose.keptSales)+'</b>'+(t.lastFiscalClose.excessSales>0?'（超 2,500 万上限部分 '+money(t.lastFiscalClose.excessSales)+' 归股东分红）':'')+'。</div>'
  :'<div class="fiscal-note">财年零通胀规则：'+divLabel(myDiv)+'总商业池恒定 '+divTotalStr+' 绝不印钞（超 2.80 亿 / 甲 1.50 亿 / 乙 0.92 亿）；季末未花完的<b>日常余额</b>清零上缴股东，仅<b>卖人转会费</b>进留存专户可跨季结转（上限 2,500 万）。</div>';

 const poolBox='<div class="pool-summary-box">'+
  '<div class="line"><b>本季'+divLabel(myDiv)+'固定大盘：'+money(totalPool)+'</b><small>已到账 '+money(paidPool)+' · 待按轮拨付 '+money(remPool)+'</small></div>'+
  '<div class="pool-bar" aria-label="基本盘与中间盘占比"><div class="base-seg" style="width:'+baseBarPct+'%"></div><div class="mid-seg" style="width:'+(100-baseBarPct)+'%"></div></div>'+
  '<div class="pool-legend"><span><i class="base"></i>死忠基本盘 <b>'+money(baseP)+'</b>（永不流失）</span><span><i class="mid"></i>'+divShort(myDiv)+'中间盘 <b>'+money(midP)+'</b>（占 '+divMidStr+' 的 '+midPct+'%，范围 '+minPctStr+'）</span></div>'+
  fiscalHtml+
  '<details><summary>查看'+divLabel(myDiv)+' 10 队本季商业大盘分配（总盘恒定 '+money(cfg.total)+'）</summary>'+leaguePoolRows+'</details>'+
 '</div>';

 // Shareholder Injection Slider (Prestige's dedicated boardroom role — credits seasonal opCash, clears at fiscal close!)
 const defPts=Math.min(10,previewBoardInject(s,10).maxPoints||0);
 const pvInj=previewBoardInject(s,defPts);
 const injectHtml='<div class="inject-box">'+
  '<div class="line"><b>股东本季威望加拨（威望滑杆）</b><small>本季额度已用 '+money(pvInj.used)+' / 上限 '+money(pvInj.cap)+'</small></div>'+
  '<p><small>威望专用于向股东争取本季应急加拨，资金划入<b>本季日常余额</b>（季末未用完同日常余额清零，绝不造成长期通胀）。额度由球市热度（'+heat+'）与考核系数（'+(t.boardFactor||100)+'%）核定。</small></p>'+
  (pvInj.remCap>0&&s.points>0
   ?'<div class="line"><span>投入本季威望：<b id="inject-pts-label">'+fmt(pvInj.points)+'</b> / '+fmt(s.points)+' 点</span><span>立即拨入日常余额：<b id="inject-amt-label">'+money(pvInj.amount)+'</b></span></div>'+
    '<input id="inject-points" aria-label="申请本季股东加拨威望点" type="range" min="0" max="'+pvInj.maxPoints+'" value="'+pvInj.points+'">'+
    '<div class="actions"><button type="button" id="inject-submit" class="primary" data-do="boardInject"'+(pvInj.amount<=0?' disabled':'')+'>确认说服股东本季加拨 →</button></div>'
   :'<p><small>'+(pvInj.remCap<=0?'本季股东加拨额度已全部用完，下季按战绩与球市刷新。':'本季可用威望点已用完。')+'</small></p>')+
 '</div>';

 // Real-Cash Categorized Ledger Table (Income vs Expense)
 const inCats=['base_pool','mid_pool','transfer_in','inject','sponsor','prize','broadcast','gate','other_in'];
 const outCats=['wage_player','wage_staff','transfer_out','buyout','staff_ops','focus','other_out'];
 const inRows=inCats.filter(k=>led.inc[k]>0||['base_pool','mid_pool','transfer_in','inject'].includes(k))
  .map(k=>'<div class="ledger-row"><span>'+LEDGER_CATS[k].label+'</span><b>+'+money(led.inc[k]||0)+'</b></div>').join('');
 const outRows=outCats.filter(k=>led.exp[k]>0||['wage_player','wage_staff','transfer_out','buyout','focus'].includes(k))
  .map(k=>'<div class="ledger-row"><span>'+LEDGER_CATS[k].label+'</span><b>−'+money(led.exp[k]||0)+'</b></div>').join('');
 const feedRows=(t.ledger||[]).slice(-20).reverse().map(r=>'<div class="ledger-feed-row"><span>'+dateLabel(s,r.day).slice(5)+' · '+esc(r.reason)+'</span><b class="'+(r.amount>=0?'in':'out')+'">'+(r.amount>=0?'+':'−')+money(Math.abs(r.amount))+'</b></div>').join('');
 const ledgerCard=card('本季真实财务收支账本（零虚空 · 绝不欠债 · 预留发薪 '+money(reserveNow)+'）',
  '<div class="ledger-cols">'+
   '<div class="ledger-col"><h4>实收进账</h4>'+inRows+'<div class="ledger-row total"><span>本季总收入</span><b>+'+money(led.totalIn)+'</b></div></div>'+
   '<div class="ledger-col out"><h4>实扣支出</h4>'+outRows+'<div class="ledger-row total"><span>本季总支出</span><b>−'+money(led.totalOut)+'</b></div></div>'+
  '</div>'+
  '<details><summary>查看最近 '+(t.ledger?.length||0)+' 笔真实资金流水</summary><div class="ledger-feed">'+(feedRows||'<p>尚无流水记录</p>')+'</div></details>');

 return '<div class="metrics">'+[
  ['本季固定大盘（'+divShort(myDiv)+' '+midPct+'%）',money(totalPool)],
  ['当前可自由支配',money(spendNow)],
  ['跨季卖人留存（上限 2,500 万）',money(salesNow)],
  ['本季日常余额（季末清零）',money(opNow)],
 ].map(([a,b])=>'<div><small>'+a+'</small><b>'+b+'</b></div>').join('')+'</div>'+
 '<div class="cols"><div>'+
  card('俱乐部经营 · '+divLabel(myDiv)+'固定大盘与股东加拨',
   '<p>球市热度 <b>'+stars+' · '+heat+'</b> · 本季常规目标：'+divLabel(myDiv)+'前 <b>'+t.target+'</b> 名（考核系数 <b>'+(t.boardFactor||100)+'%</b>）。生涯总威望 <b>'+fmtPrestige(s.manager.prestige)+'</b>，本季可用威望点 <b>'+fmt(s.points)+' / '+fmt(s.allowance)+'</b>。</p>'+
   '<p>赞助策略：<b>'+esc(sp?sp.label:'待签约')+'</b>'+(sp?'（'+esc(sp.desc)+'）':'（决定首期大盘拨付比例与下季中间盘权重，绝不凭空印钱）')+'</p>'+
   poolBox+
   injectHtml+
   '<div class="rep-pills"><small>江湖口碑：</small>'+repLabels(s).map(x=>'<span>'+esc(x)+'</span>').join('')+'</div>'+
   '<div class="actions">'+btn('go/team','阵容与挂牌')+btn('go/market','引援与报价')+btn('go/boss','江湖谱')+'</div>')+
  ledgerCard+
 '</div><div>'+
  card('俱乐部职员（统一三档固定周薪：5 / 2.5 / 1 万）',staffHtml)+
  card('本季转会与财务记录',s.requests.slice().reverse().map(q=>'<article><small>'+dateLabel(s,q.day)+(q.points?' · 威望 '+fmt(q.points)+' 点':'')+(q.amount?' · '+money(q.amount):'')+'</small><h4>'+esc(q.title)+'</h4><p>'+esc(q.detail)+'</p></article>').join('')||'<p>尚未办理财务或转会事项</p>')+
 '</div></div>';
}
export function honours(s,state={}){
 syncAchievements(s);
 const c=s.manager,stints=c.stints||[],w=s.world,t=club(s);
 const sub=state.jianghuTab||'all';
 const rankData=buildJianghuRanking(s);
 const formerCount=(s.life?.everCoached||[]).filter(id=>!t.shirts.includes(id)).length;
 const warmCount=Object.keys(w.bonds||{}).filter(k=>k.includes(w.managerId)&&w.bonds[k]>=65).length;
 const achMap=s.achievements||{};
 const unlockedCount=Object.keys(achMap).length;
 const mySubTxt=c.nickname?.title?('尊号「'+c.nickname.title+'」 · '+fameTitle(rankData.myEntry?.p)):fameTitle(rankData.myEntry?.p);
 const metrics='<div class="metrics jh-metrics">'+[
  ['我的江湖地位','第 '+rankData.myRank+' 位',mySubTxt],
  ['生涯总威望',fmtPrestige(c.prestige),'本季可用 '+fmt(s.points)+' / '+fmt(s.allowance)],
  ['生涯成就与封存',unlockedCount+' / '+ACHIEVEMENTS.length+' 徽章','封存球衣 '+Object.keys(t.retiredNumbers||{}).length+'/'+MAX_RETIRED_SHIRTS],
  ['旧部与评论席',formerCount+' 旧部 · '+warmCount+' 熟人',(w.pundits?.length||0)+' 名嘴 · '+(w.staffPool?.length||0)+' 待聘'],
 ].map(([a,b,subText])=>'<div><small>'+a+'</small><b>'+b+'</b><small class="jh-msub">'+esc(subText)+'</small></div>').join('')+'</div>';
 const tabs='<div class="jh-tabs">'+
  btn('jianghuTab/all','足坛名望总谱',sub==='all'?'primary':'')+
  btn('jianghuTab/circle','解说席与名医名助',sub==='circle'?'primary':'')+
  btn('jianghuTab/mine','执教履历与队史功勋',sub==='mine'?'primary':'')+
  btn('jianghuTab/achievements','🏆 生涯成就墙（'+unlockedCount+'/'+ACHIEVEMENTS.length+'）',sub==='achievements'?'primary':'')+
  '</div>';
 if(sub==='achievements'){
  const tiers=[
   ['legend','👑 传说成就（Legend）'],
   ['gold','🥇 黄金成就（Gold）'],
   ['silver','🥈 白银成就（Silver）'],
   ['bronze','🥉 青铜成就（Bronze）'],
  ];
  const tierCounts=tiers.map(([tk])=>{
   const list=ACHIEVEMENTS.filter(a=>a.tier===tk);
   const got=list.filter(a=>achMap[a.id]).length;
   return got+'/'+list.length;
  });
  const sections=tiers.map(([tk,title])=>{
   const items=ACHIEVEMENTS.filter(a=>a.tier===tk).map(a=>{
    const hit=achMap[a.id];
    return '<div class="ach-card '+tk+(hit?' unlocked':' locked')+'">'+
     '<div class="ach-head"><b>'+(hit?'✦ ':'🔒 ')+esc(a.name)+'</b><small>'+(hit?'第 '+hit.season+' 季达成':'未解锁')+'</small></div>'+
     '<p>'+esc(a.desc)+'</p>'+
     (hit?.detail?'<small class="ach-detail">'+esc(hit.detail)+'</small>':'')+
    '</div>';
   }).join('');
   return '<div class="ach-tier-block"><h4>'+title+'</h4><div class="ach-grid">'+items+'</div></div>';
  }).join('');
  return metrics+tabs+card('🏆 生涯成就墙（已解锁 '+unlockedCount+' / '+ACHIEVEMENTS.length+'）',
   '<div class="ach-summary"><span>传说 <b>'+tierCounts[0]+'</b></span><span>黄金 <b>'+tierCounts[1]+'</b></span><span>白银 <b>'+tierCounts[2]+'</b></span><span>青铜 <b>'+tierCounts[3]+'</b></span></div>'+sections);
 }
 if(sub==='circle'){
  const pundits=(w.pundits||[]).map(id=>w.people[id]).filter(p=>p?.job==='pundit').map(p=>{
   const av=p.portrait?'<canvas class="saka-avatar" width="112" height="112" data-head="'+esc(p.portrait)+'" aria-hidden="true"></canvas>':'<span class="saka-avatar-fallback fan" aria-hidden="true">评</span>';
   const rel=showBond(bond(s,p.id,w.managerId));
   const stance=rel>=1?'力挺护短（+'+rel+'）':rel<=-1?'毒舌针锋（'+rel+'）':'客观中立';
   return '<div class="fame-row">'+av+'<div class="fame-body">'+reportLink(s,p.id)+nickBadge(p)+jianghuBadges(s,p.id)+'<small>'+esc(originSummary(p))+' · '+stance+'</small>'+honourPillsHtml(p)+'</div><div class="fame-score"><b>'+fmtPrestige(p.fame)+'</b><small>'+esc(fameTitle(p))+'</small></div></div>';
  }).join('');
  const topStaff=[
   ...t.staff.map(m=>({p:w.people[m.id]||m,tag:t.name+'在任'})),
   ...(w.staffPool||[]).map(id=>w.people[id]).filter(p=>p?.job==='staff').sort((a,b)=>((b.origin==='player'?30:0)+b.level*10)-(a.origin==='player'?30:0)-a.level*10).slice(0,10).map(p=>({p,tag:'待聘'})),
  ].map(({p,tag})=>{
   const av=p.portrait?'<canvas class="saka-avatar" width="112" height="112" data-head="'+esc(p.portrait)+'" aria-hidden="true"></canvas>':'<span class="saka-avatar-fallback staff" aria-hidden="true">'+esc((p.name||'?').slice(0,1))+'</span>';
   const tm=TRAIT_META[p.trait];
   return '<div class="fame-row">'+av+'<div class="fame-body">'+reportLink(s,p.id)+nickBadge(p)+jianghuBadges(s,p.id)+'<small>'+esc(tag)+' · '+esc(STAFF_TITLES[p.role]||'职员')+' 水平 '+p.level+(tm?' · '+esc(tm[0]):'')+'</small><small>'+esc(originSummary(p))+'</small></div><div class="fame-score"><b>'+fmtPrestige(p.fame)+'</b><small>'+esc(fameTitle(p))+'</small></div></div>';
  }).join('');
  return metrics+tabs+'<div class="cols"><div>'+card('电视解说评论席（每周赛后发声）','<div class="fame-list">'+pundits+'</div>')+'</div><div>'+card('名医、助教与职业经理人','<div class="fame-list">'+topStaff+'</div>',btn('go/board','董事会选聘 →','link'))+'</div></div>';
 }
 if(sub==='mine'){
  const fromNow=stints.length?stints.at(-1).to+1:1;
  const stintRows=['<article><small>第 '+fromNow+' 季起 · 执教中（已连续 '+(c.clubStreak||0)+' 季）</small><h4>'+esc(clubName(s,s.club))+'</h4><p>当前球市热度 '+(t.fanHeat??60)+'</p></article>',...stints.slice().reverse().map(x=>'<article><small>第 '+x.from+'–'+x.to+' 季</small><h4>'+esc(clubName(s,x.club))+'</h4><p>'+esc(x.reason)+'</p></article>')].join('');
  const legRows=(t.legends||[]).map(l=>{
   const av=l.portrait?'<canvas class="saka-avatar" width="112" height="112" data-head="'+esc(l.portrait)+'" aria-hidden="true"></canvas>':'<span class="saka-avatar-fallback staff" aria-hidden="true">'+esc((l.name||'?').slice(0,1))+'</span>';
   const lp=w.people[l.id];
   return '<div class="fame-row">'+av+'<div class="fame-body">'+reportLink(s,l.id)+nickBadge(lp)+'<small>'+esc(l.pos)+' · 第 '+l.retired+' 季荣休 · '+l.apps+' 场 '+l.goals+' 球</small>'+(l.honours?'<small class="gold">'+esc(l.honours)+'</small>':'')+'</div></div>';
  }).join('');
  const retEntries=Object.entries(t.retiredNumbers||{}).sort((a,b)=>Number(a[0])-Number(b[0]));
  const retiredWallHtml=retEntries.length
   ?'<div class="retired-wall">'+retEntries.map(([num,info])=>'<div class="retired-plaque"><b>#'+num+'</b><div><strong>'+esc(info.name)+'</strong>'+(info.nickname?'<span class="nick-chip">「'+esc(info.nickname)+'」</span>':'')+'<small>第 '+info.season+' 季永久封存 · '+info.apps+' 场 '+info.goals+' 球</small></div></div>').join('')+'</div>'
   :'<p><small>尚未封存球衣号码。功勋老将在第 17/18 轮主场告别战登场后，可在黑金告别仪式上永久封存其球衣（每队至多 '+MAX_RETIRED_SHIRTS+' 件），或亲授衣钵给 ≤21 岁新秀。</small></p>';
  const regDerbies=REGIONAL_DERBIES.filter(d=>d.a===s.club||d.b===s.club).map(d=>{
   const opp=d.a===s.club?d.b:d.a;
   const riv=getMatchRivalry(s,s.club,opp);
   const same=divOfClub(s,s.club)===divOfClub(s,opp);
   return '<div class="rivalry-item derby"><div class="buzz-head"><span>🔥 <b>'+esc(d.name)+'</b> · '+esc(clubName(s,opp))+' <span class="div-badge d'+divOfClub(s,opp)+'">'+divShort(divOfClub(s,opp))+'</span></span><small>'+(same?'同级激战':'跨级待逢 · 足协杯/升降级唤醒')+'</small></div><small>'+esc(d.region)+(riv?.h2hText?' · '+esc(riv.h2hText):'')+'</small></div>';
  });
  const dynRivals=Object.values(s.rivalries||{}).filter(r=>(r.a===s.club||r.b===s.club)&&r.stage!=='none'&&!REGIONAL_DERBIES.some(d=>(d.a===r.a&&d.b===r.b)||(d.a===r.b&&d.b===r.a))).map(r=>{
   const opp=r.a===s.club?r.b:r.a;
   const riv=getMatchRivalry(s,s.club,opp);
   const stLabel=r.stage==='rival'?'⚔ 当世宿敌':r.stage==='dormant'?'⚡ 跨级休眠':'💢 结怨复仇';
   const lastR=r.incidents?.at(-1)?.reason||'关键硬仗交锋结怨';
   return '<div class="rivalry-item '+r.stage+'"><div class="buzz-head"><span><b>'+stLabel+'</b> · '+esc(clubName(s,opp))+' <span class="div-badge d'+divOfClub(s,opp)+'">'+divShort(divOfClub(s,opp))+'</span></span><small>'+(riv?.h2hText||'动态演化')+'</small></div><small>'+esc(lastR)+'（若连续 3 季无新冲突将随岁月淡去）</small></div>';
  });
  const rivalHtml=[...regDerbies,...dynRivals].length
   ?'<div class="rivalry-list">'+[...regDerbies,...dynRivals].join('')+'</div>'
   :'<p><small>本队目前尚无活跃宿敌。足协杯淘汰/决赛、收官争冠/保级生死战、强挖核心或发布会交锋，都将真实孕育动态时代宿敌。</small></p>';
  const rec=t.records;
  const recHtml=rec?'<div class="record-list">'+
   '<div class="record-item"><div><small>队史总射手王</small>'+esc(rec.topGoals.name)+'（第 '+rec.topGoals.season+' 季）</div><b>'+rec.topGoals.val+' 球</b></div>'+
   '<div class="record-item"><div><small>队史总出场王</small>'+esc(rec.topApps.name)+'（第 '+rec.topApps.season+' 季）</div><b>'+rec.topApps.val+' 场</b></div>'+
   '<div class="record-item"><div><small>单季个人最高进球</small>'+esc(rec.seasonGoals.name)+'（第 '+rec.seasonGoals.season+' 季）</div><b>'+rec.seasonGoals.val+' 球</b></div>'+
   '<div class="record-item"><div><small>队史最大比分胜利</small>对 '+esc(rec.biggestWin.opp)+'（第 '+rec.biggestWin.season+' 季）</div><b>'+esc(rec.biggestWin.score)+'</b></div>'+
   '<div class="record-item"><div><small>最长联赛连胜</small>第 '+rec.winStreak.season+' 季</div><b>'+rec.winStreak.val+' 连胜</b></div>'+
   '</div>':'';
  return metrics+tabs+bioBoxHtml(s,w.managerId)+'<div class="cols"><div>'+card('🏛️ 本队永久封存球衣墙（'+retEntries.length+' / '+MAX_RETIRED_SHIRTS+'）',retiredWallHtml)+card('🔥 传统地域德比与当世宿敌',rivalHtml)+card('执教大事记',c.journal.slice().reverse().map(q=>'<article><small>第 '+q.season+' 季</small><h4>'+esc(events[q.id]?.[0])+'</h4><p>'+esc(q.detail)+'</p></article>').join('')||'<p>重要时刻会记在这里。</p>')+'</div><div>'+card('本队队史五大纪录',recHtml)+card('执教足迹',stintRows)+card('本队功勋名人堂',legRows?'<div class="fame-list">'+legRows+'</div>':'<p>功勋老将退役后将刻名于此。</p>')+card('里程碑威望（总威望 '+fmtPrestige(c.prestige)+' · 无限累加）','<p>每季可用威望点封顶 10.0（专用于向股东申请本季应急加拨）；同一队每连续执教满 3 季额外 +0.4 威望，夺冠/卫冕/带出大奖与最佳阵容均可持续叠加。</p>'+Object.entries(events).map(([id,[title,n]])=>'<p>'+title+'　'+(c.awards.some(a=>a.id===id)?'已达成':'+'+fmt(n))+'</p>').join(''))+'</div></div>';
 }
 const listRows=rankData.list.slice(0,40).map((item,idx)=>{
  const p=item.p,isMe=item.id===w.managerId;
  const av=p.portrait?'<canvas class="saka-avatar" width="112" height="112" data-head="'+esc(p.portrait)+'" aria-hidden="true"></canvas>':'<span class="saka-avatar-fallback staff" aria-hidden="true">'+esc((p.name||'?').slice(0,1))+'</span>';
  const nk=isMe&&c.nickname?.title?'<span class="nick-chip">「'+esc(c.nickname.title)+'」</span>':nickBadge(p);
  return '<div class="fame-row'+(isMe?' me':'')+'"><span class="fame-rank">'+(idx+1)+'</span>'+av+'<div class="fame-body"><div class="buzz-head"><span>'+reportLink(s,item.id)+nk+(isMe?'':' '+jianghuBadges(s,item.id))+'</span><small>'+esc(item.roleLabel)+'</small></div>'+(item.origin?'<small>'+esc(item.origin)+'</small>':'')+honourPillsHtml(p)+'</div><div class="fame-score"><b>'+fmtPrestige(item.fame)+'</b><small>'+esc(fameTitle(p))+'</small></div></div>';
 }).join('');
 return metrics+tabs+card('足坛名望总谱（泰斗、现役名帅、名嘴、名将、名医名助同榜 · 威望无限累加）','<p><small>任何人退役后都能跨界发光发热甚至多次转行，而玩家始终执掌主帅教鞭。点击任意姓名可查看他的自动续写传记与一生轨迹。</small></p><div class="fame-list">'+listRows+'</div>');
}
export function logView(s,state){
 const buzz=(s.buzz||[]).map(b=>{
  const p=b.uid?s.world.people[b.uid]:null;
  const av=p?.portrait?'<canvas class="saka-avatar" width="112" height="112" data-head="'+esc(p.portrait)+'" aria-hidden="true"></canvas>':'<span class="saka-avatar-fallback '+(b.kind==='media'?'staff':'fan')+'" aria-hidden="true">'+(b.kind==='media'?'媒':'圈')+'</span>';
  const authorHtml=p?btn('scout/'+b.uid,esc(b.author),'link'):'<b>'+esc(b.author)+'</b>';
  return '<div class="buzz-item">'+av+'<div class="buzz-body"><div class="buzz-head">'+authorHtml+'<small>'+dateLabel(s,b.day).slice(5)+' · '+esc(b.tag)+'</small></div><p>'+esc(b.text)+'</p></div></div>';
 }).join('');
 const clubOpts={'-1':'全部 30 支球队',...Object.fromEntries(s.world.clubs.map(t=>[t.id,clubName(s,t.id)+'（'+divShort(divOfClub(s,t.id))+'）']))};
 return card('球圈热议 · 媒体与球员社媒','<div class="rep-pills"><small>江湖口碑：</small>'+repLabels(s).map(x=>'<span>'+esc(x)+'</span>').join('')+'</div>'+(buzz?'<div class="buzz-list">'+buzz+'</div>':'<p>首轮赛后将刷出评论员点评与外队球员社媒动态。</p>'))+
 card('足坛官方动态',s.news.filter(v=>state.newsClub<0||state.newsClub===v.c).map(v=>'<article><small>'+dateLabel(s,v.day)+' · '+esc(clubName(s,v.c))+' · '+esc(v.what)+'</small><h4>'+(v.uid&&(s.world.people[v.uid]||s.world.alumni[v.uid])?reportLink(s,v.uid):esc(v.name))+'</h4>'+esc(v.detail)+'</article>').join('')||'<p>暂无消息</p>',select('newsClub',clubOpts,state.newsClub));
}
export function desk(s){
 const t=club(s),q=s.arcs.find(q=>!q.done);
 const offerCard=(marketOpen(s)&&s.offers?.length)
  ?card('📨 待处理转会报价（'+s.offers.length+' 份）',
   '<p>收到来自 '+[...new Set(s.offers.map(o=>esc(clubName(s,o.buyerClub))))].join('、')+' 的真实转会 / 挖角现金报价（成交入卖人留存专户），关窗后将失效。</p>',
   btn('go/market','去市场答复 →','link'))
  :'';
 if(!q){
  return offerCard+(marketOpen(s)?card('转会窗口已开','<p>可自由支配 '+money(spendableCash(s))+'（日常余额 '+money(clubOpCash(s))+' + 卖人留存 '+money(clubSalesCash(s))+' · 本季剩余威望 '+fmt(s.points)+' 点）。</p>',btn('go/market','查看人选','link')):'');
 }
 const [a,b]=q.ids.map(id=>s.world.people[id]);
 return offerCard+card('更衣室 · 第 '+q.due+' 轮再谈','<div class="connections">'+reportLink(s,a.id)+reportLink(s,b.id)+'</div><p>'+esc(q.context)+'</p>'+(q.first?'<p>你选择了 '+esc(s.inbox.find(x=>x.arc===q.k&&!x.back)?.answer)+'</p>':'')+(q.other&&s.world.free.includes(q.other)?btn('compare/'+q.other,'查看 '+peopleName(s,q.other)):''));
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
  if(parts.length)growthHtml='<div class="growth-digest">'+parts.join('')+'</div>';
 }
 const diagHtml=(diag.lines.length||growthHtml)?'<div class="match-diag"><small>战术诊断</small>'+diag.lines.map(l=>'<p>'+esc(l)+'</p>').join('')+(diag.pills.length?'<div class="diag-pills">'+diag.pills.map(x=>'<span>'+esc(x)+'</span>').join('')+'</div>':'')+growthHtml+'</div>':'';
 const plays=report?'<div class="plays">'+['射门','带球','传球'].map((name,i)=>{
  const a=report.counts[0][i],b=report.counts[1][i];
  return '<div><span>'+a+'</span><small>'+name+'动作</small><span>'+b+'</span></div>';
 }).join('')+'</div>'+
 report.goals.map(([r,c,id,a,b,kind,shirt])=>{const mTxt=report.is3d?(r+'′'):(Math.max(1,Math.min(95,Math.ceil((Number(r)||1)*90/80)))+'′');return '<div class="goal-line"><small>'+mTxt+'</small><b>'+a+' – '+b+'</b><span>'+esc(clubName(s,c))+'　'+(id?(shirt?shirt+'号 ':'')+reportLink(s,id)+(kind==='own'?' 乌龙':''):'未记录得分者')+'</span></div>';}).join(''):'';
 const legacy=!report?[f.home,f.away].map(c=>{
  const missing=(f.home===c?f.result.home:f.result.away)-(f.lineups[c]||[]).reduce((a,l)=>a+l[1],0);
  return missing>0?'<small>'+esc(clubName(s,c))+' · 旧记录有 '+missing+' 球未归入个人统计</small>':'';
 }).join(''):'';
 return diagHtml+plays+legacy+[f.home,f.away].map(c=>{
  const players=f.lineups[c]||[];
  if(!players.length)return '';
  const lines=players.filter(([,g,a])=>g||a).map(([id,g,a,shirt])=>(shirt?shirt+'号 ':'')+peopleName(s,id)+(g?' '+g+'球':'')+(a?' '+a+'助':''));
  return '<div class="squad"><b>'+esc(clubName(s,c))+'</b>　'+lines.join('　')+'<small>'+players.map(([id,,,shirt])=>(shirt?shirt+'号 ':'')+reportLink(s,id)).join(' · ')+'</small></div>';
 }).join('');
}
