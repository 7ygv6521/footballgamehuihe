import {PLAYER_DATA} from '../data/player-data.js';
import {levels,styles} from '../coach/policy.js';
import {extractPlayerTraits} from '../coach/tactical-feedback.js';
import {CLUBS,currentWeek,table,label,banById,availableEnergyById} from './season.js';
import {buildWorld,isKeeper,shirtOf,strength} from './world.js';
import {predictOpponentSetup} from './fixture.js';
import {clubDisplayMeta,squadTop11Avg} from './club-personas.js';
import {clubBasePoolFixed,openingClubCash,playerTargetTier,playerTierWage} from './economy.js';
import {divOfClub,divLabel,clubsInDiv,divPoolCfg} from './pyramid.js';
import {rating,clamp} from './talent.js';
import {dateLabel,matchDay} from './calendar.js';
import {plans} from './life-game.js';
import {careerPlayerContext,nickBadge,torchBadge} from './studio.js';
import {playerXp,seasonBreaksUsed,maxSeasonBreaks} from './progression.js';
import {detectMatchStakes} from './stakes.js';
import {esc,mark,clubName,money,opts,select,btn,orders,lanes} from './club-dialog.js';
import {aceSkillMeta,playerAceSkill,resolveClubDuties} from '../ace-skills.js';
import {injuryOf,preMatchRisk} from './injuries.js';
import {getFarewellForFixture} from './folklore.js';

const previewCache=new Map();
function getPreviewWorld(mode='tiered',seed=12345){
 const key=mode+':'+(mode==='random'?seed:'base');
 if(previewCache.has(key))return previewCache.get(key);
 if(previewCache.size>=6)previewCache.delete(previewCache.keys().next().value);
 const w=buildWorld(CLUBS,0,{mode,seed});
 previewCache.set(key,w);
 return w;
}

export function clubIdentityCard(c,mode='tiered',seed=12345){
 const w=getPreviewWorld(mode,seed);
 const t=w.clubs[c]||w.clubs[0];
 const div=divOfClub(w,c);
 const cfg=divPoolCfg(div);
 const meta=clubDisplayMeta(w,c);
 const peers=clubsInDiv(w,div);
 const ranks=peers.map(i=>({i,str:strength({world:w},i)})).sort((a,b)=>b.str-a.str);
 const rank=ranks.findIndex(x=>x.i===c)+1;
 const avg=squadTop11Avg(w,c);
 const boss=w.people[t.boss];
 const bProf=boss?.profile||{level:1,style:0};
 const star=t.shirts
  .filter(id=>w.people[id])
  .map(id=>({id,p:w.people[id],r:rating(w.people[id]),num:t.numbers[id]}))
  .sort((a,b)=>b.r-a.r)[0];
 const wkWage=t.shirts.reduce((sum,id)=>sum+playerTierWage(playerTargetTier(w.people[id])),0);
 const wageBill=wkWage*18;
 const basePool=clubBasePoolFixed(t,div);
 const openPool=openingClubCash(t.fanHeat||cfg.heatTarget,t,div);
 const target=Math.max(2,Math.min(8,rank+1));
 const tierCls='tier-'+(meta.tierKey||'contender');
 return '<div class="identity identity-rich">'+
  '<div class="identity-head">'+mark(c,'sm')+
  '<div><div class="identity-title"><b>'+CLUBS[c]+'</b><span class="div-badge d'+div+'">'+divLabel(div)+'</span><span class="tier-pill '+tierCls+'">'+esc(meta.tierLabel)+'</span><span class="rank-pill">同级第 '+rank+' / 10</span></div>'+
  '<small>主力均分 <b>'+avg+'</b> · 主帅 '+esc(boss?.name||'')+'（'+levels[bProf.level]+'·'+styles[bProf.style]+' · 招牌 '+esc(meta.formationName)+'）</small></div></div>'+
  '<div class="identity-grid">'+
  '<div><small>头牌球员</small><span>'+(star?star.num+'号 '+esc(star.p.name)+'（'+esc(star.p.primaryPos)+' · '+star.r+'）':'—')+'</span></div>'+
  '<div><small>首季目标 / 球市</small><span>'+divLabel(div)+'前 '+target+' 名 · 热度 '+(t.fanHeat||cfg.heatTarget)+'</span></div>'+
  '<div><small>基本盘 / 预估大盘（全级 '+(cfg.total/100000).toFixed(2)+' 亿）</small><span>'+money(basePool)+' / 约 '+money(openPool)+'（季薪 '+money(wageBill)+'）</span></div>'+
  '<div><small>升降级与三档薪制</small><span>'+(div===0?'后 2 名降级':div===1?'前 2 升超 / 后 2 降乙':'前 2 名升甲')+' · 统一三档死薪</span></div>'+
  '</div>'+
  '<div class="identity-notes"><small>长板：'+esc(meta.strengthText)+'</small><small>短板：'+esc(meta.weaknessText)+'</small></div>'+
  '</div>';
}

function formationRows(preset){
 const backs=Number(preset.name.split('-')[0]),front=Number(preset.name.split('-').at(-1)),frontStart=11-front;
 const byLeft=arr=>arr.slice().sort((a,b)=>preset.cells[a][1]-preset.cells[b][1]||a-b);
 const fronts=byLeft(Array.from({length:front},(_,i)=>frontStart+i));
 const backSlots=byLeft(Array.from({length:backs},(_,i)=>i+1));
 const midsRaw=Array.from({length:frontStart-backs-1},(_,i)=>backs+1+i).sort((a,b)=>preset.cells[b][0]-preset.cells[a][0]||a-b);
 const midGroups=[];
 for(const slot of midsRaw){
  const col=preset.cells[slot][0],last=midGroups.at(-1);
  if(last&&Math.abs(col-last.col)<=1)last.slots.push(slot);
  else midGroups.push({col,slots:[slot]});
 }
 const rows=[fronts,...midGroups.map(g=>byLeft(g.slots)),backSlots,[0]];
 return rows.filter(r=>r.length);
}

function shortTraitTags(tr){
 const out=[];
 for(const t of [...(tr.styleTags||[]),...(tr.mindsetTags||[])]){
  if(out.length<2)out.push(t);
 }
 return out;
}

function contextBadgesHtml(s,uid,w,covers,en,isStarter){
 const ctx=careerPlayerContext(s,uid);
 const p=s.world.people[uid];
 const out=[];
 const inj=injuryOf(s,uid);
 const banned=w?banById(s,w.kind,uid):0;
 const onLeave=Boolean(s.life?.people?.[uid]?.out);
 const ace=aceSkillMeta(playerAceSkill(p));
 if(p?.nickname?.title)out.push('<span class="ctx-b ace" title="'+esc(p.nickname.reason||'')+'">「'+esc(p.nickname.title)+'」</span>');
 if(p?.torchBearer)out.push('<span class="ctx-b focus" title="承接 '+esc(p.torchBearer.fromName)+' #'+p.torchBearer.num+' 衣钵">✨#'+p.torchBearer.num+'</span>');
 if(ace)out.push('<span class="ctx-b ace" title="'+esc(ace.name+'：'+ace.desc)+'">◆'+esc(ace.short)+'</span>');
 if(inj)out.push('<span class="ctx-b inj" title="'+esc(inj.name+' · 预计休战 '+inj.rounds+' 轮')+'">伤'+inj.rounds+'</span>');
 else if(onLeave)out.push('<span class="ctx-b '+( /轮休/.test(s.life?.outReason?.[uid]||'')?'rest">轮休':'bad">请假')+'</span>');
 else if(banned)out.push('<span class="ctx-b bad">停'+banned+'</span>');
 else if(isStarter){
  const risk=preMatchRisk(en);
  if(risk.level==='high')out.push('<span class="ctx-b risk-high" title="'+esc(risk.desc)+'">高危</span>');
  else if(risk.level==='warn')out.push('<span class="ctx-b risk-warn" title="'+esc(risk.desc)+'">疲劳</span>');
 }
 if(covers.includes(uid))out.push('<span class="ctx-b youth">青调</span>');
 if(ctx.promise==='benched_final')out.push('<span class="ctx-b urgent">末限!</span>');
 else if(ctx.promise==='active')out.push('<span class="ctx-b gold">有约</span>');
 else if(ctx.promise==='rest')out.push('<span class="ctx-b rest">轮休</span>');
 if(ctx.formerClub)out.push('<span class="ctx-b sky">旧主</span>');
 if(ctx.focus)out.push('<span class="ctx-b focus">★培养</span>');
 if(s.world.clubs[s.club].shirts.includes(uid)){
  const pl=s.world.people[uid];
  const xp=playerXp(pl);
  if(xp>=80&&seasonBreaksUsed(s,pl)<maxSeasonBreaks(s,pl,s.club)){
   out.push('<span class="ctx-b xp-hot" title="实战成长 '+xp+'%，临近突破">↑'+xp+'%</span>');
  }
 }
 return out.length?'<div class="ctx-badges">'+out.join('')+'</div>':'';
}

function energyCls(en){
 return en<=75?'en-low':en<=86?'en-mid':'en-ok';
}

function playerSlotCard(s,w,covers,uid,role,slotIdx,swapPick,isStarter,captainUid=''){
 const p=s.world.people[uid];
 if(!p)return '';
 const num=shirtOf(s,s.club,uid);
 const en=Math.round(availableEnergyById(s,w,uid));
 const tr=extractPlayerTraits(p,careerPlayerContext(s,uid));
 const tags=shortTraitTags(tr);
 const selected=swapPick===uid;
 const banned=w?banById(s,w.kind,uid):0;
 const unavailable=Boolean(banned||s.life?.people?.[uid]?.out);
 const isCap=captainUid&&captainUid===uid;
 const cls=['slot-card',isStarter?'is-starter':'is-bench',slotIdx===0?'is-gk':'',selected?'is-selected':'',unavailable?'is-unavail':''].filter(Boolean).join(' ');
 return '<div class="'+cls+'">'+
  '<button type="button" class="slot-main" data-do="pickSwap/'+esc(uid)+'">'+
   '<div class="slot-top"><span class="slot-role">'+esc(isStarter?role:p.primaryPos)+'</span><span class="slot-en '+energyCls(en)+'">'+en+'%</span></div>'+
   '<div class="slot-name"><b>'+num+'</b> '+(isCap?'<i class="cap-tag" title="场上队长（逆风抗压护盾）">C</i>':'')+esc(p.name)+'</div>'+
   (tags.length?'<div class="slot-traits">'+tags.map(x=>'<span>'+esc(x)+'</span>').join('')+'</div>':'')+
   contextBadgesHtml(s,uid,w,covers,en,isStarter)+
  '</button>'+
  '<button type="button" class="slot-info" data-do="scout/'+esc(uid)+'" aria-label="查看 '+esc(p.name)+' 属性" title="查看属性">i</button>'+
 '</div>';
}

export function renderLineupBoard(s,state,{mode='plan',showLaunch=false,fixture=null}={}){
 const w=currentWeek(s),t=s.world.clubs[s.club],people=s.world.people;
 const p=mode==='matchday'&&s.matchday?s.matchday:s.plan;
 const formation=PLAYER_DATA.formations[p.formation]||PLAYER_DATA.formations[0];
 const covers=mode==='matchday'?(s.cover||[]).filter(x=>x.c===s.club).map(x=>x.uid):[];
 const pool=[...t.shirts,...covers].sort((a,b)=>(shirtOf(s,s.club,a)||99)-(shirtOf(s,s.club,b)||99));
 const benchIds=pool.filter(uid=>!p.starters.includes(uid));
 const duties=resolveClubDuties(s,s.club,p.starters,p.duties||s.plan?.duties);
 const swapPick=state?.swapPick&&pool.includes(state.swapPick)?state.swapPick:'';
 const pickedP=swapPick?people[swapPick]:null;
 const swapHint=pickedP
  ?'<div class="swap-hint active">已选中 <b>'+shirtOf(s,s.club,swapPick)+'号 '+esc(pickedP.name)+'</b>（'+esc(pickedP.primaryPos)+'）· 再点另一张卡即可互换（门将仅可与门将互换；再点本人取消）</div>'
  :'<div class="swap-hint">换阵、换打法与轮换均零磨合扣分，可自由排兵 · 点击卡片互换位置，点 <b>i</b> 查 12 项属性与王牌绝活</div>';
 const rows=formationRows(formation);
 const pitchHtml='<div class="tactic-board"><div class="tactic-board-mark" aria-hidden="true"></div>'+
  rows.map((slots,ri)=>{
   const rowCls=ri===rows.length-1?'tb-row tb-gk':slots.length>=5?'tb-row tb-five':'tb-row';
   return '<div class="'+rowCls+'">'+slots.map(slot=>playerSlotCard(s,w,covers,p.starters[slot],formation.roles[slot],slot,swapPick,true,duties.captain)).join('')+'</div>';
  }).join('')+'</div>';
 const benchHtml='<div class="bench-wrap"><div class="bench-head"><b>替补席（'+benchIds.length+' 人 · 单场最多换 5 人）</b><small>'+(mode==='matchday'?'点击替补与首发互换，仅本轮有效':'调整常用阵容，下轮默认使用')+'</small></div>'+
  '<div class="bench-grid">'+benchIds.map(uid=>playerSlotCard(s,w,covers,uid,people[uid]?.primaryPos||'',-1,swapPick,false,duties.captain)).join('')+'</div></div>';
 let launchHtml='';
 if(showLaunch&&fixture){
  const activePlans=plans(s);
  const warns=[];
  const farewells=getFarewellForFixture(s,fixture);
  for(const fw of farewells){
   if(!p.starters.includes(fw.uid)){
    warns.push('<div class="launch-warn">💐 功勋告别战提醒：<b>#'+fw.num+' '+esc(fw.name)+'</b> 尚未进入首发；安排他首发或盘中替补登场，赛后将触发黑金告别仪式与球衣封存/传承抉择！</div>');
   }
  }
  for(const q of activePlans){
   const starting=p.starters.includes(q.a);
   if(q.tag.includes('出场承诺')&&!starting){
    warns.push('<div class="launch-warn '+(q.final?'urgent':'')+'">'+(q.final?'末限提醒：':'承诺提醒：')+'<b>'+esc(q.name)+'</b> '+esc(q.tag)+'，目前不在首发中。</div>');
   }else if(q.tag.includes('队医轮休')&&starting){
    warns.push('<div class="launch-warn">轮休提醒：<b>'+esc(q.name)+'</b> '+esc(q.tag)+'，目前仍在首发中。</div>');
   }
  }
  const highRiskStarters=p.starters.filter(uid=>{
   const en=availableEnergyById(s,w,uid);
   return !banById(s,w.kind,uid)&&preMatchRisk(en).level==='high';
  }).map(uid=>shirtOf(s,s.club,uid)+'号'+people[uid]?.name+'('+Math.round(availableEnergyById(s,w,uid))+'%)');
  if(highRiskStarters.length){
   warns.push('<div class="launch-warn">拉伤预警：<b>'+esc(highRiskStarters.join('、'))+'</b> 体能逼近红线，硬上存在拉伤休战风险，可点选替补轮换。</div>');
  }
  launchHtml='<div class="launch-bar">'+
   (warns.length?'<div class="launch-warns">'+warns.join('')+'</div>':'')+
   '<div class="launch-actions">'+
    btn('play','▶ 执教本场','primary')+
    btn('simulate','交给助教并完成本轮')+
    (s.world.parallel?'<small data-warm></small>':'')+
   '</div></div>';
 }
 const toolbar='<div class="tac-bar">'+
  '<label>阵型 '+select('formation',PLAYER_DATA.formations.map(a=>a.name),p.formation)+'</label>'+
  '<label>战术 '+select('order',orders,p.order)+'</label>'+
  '<label>方向 '+select('lane',lanes,p.lane)+'</label>'+
  '<div class="tac-btns">'+btn('suggest','助教推荐')+
   (mode==='matchday'?btn('resetMatchday','恢复常用')+btn('saveAsPlan','存为常用'):'')+
  '</div></div>';
 const dutyLabel=(uid,kind)=>{
  const pl=people[uid];if(!pl)return '';
  const num=shirtOf(s,s.club,uid)||'';
  const ace=playerAceSkill(pl);
  const star=(kind!=='captain'&&ace==='set_piece')?'★':(kind==='corner'&&ace==='whipped_cross')?'◆':'';
  return num+'号 '+pl.name+star;
 };
 const starterAll=p.starters.filter(uid=>people[uid]).sort((a,b)=>(shirtOf(s,s.club,a)||99)-(shirtOf(s,s.club,b)||99));
 const starterOut=starterAll.filter(uid=>!isKeeper(people[uid]));
 const capOpts=Object.fromEntries(starterAll.map(uid=>[uid,dutyLabel(uid,'captain')]));
 const penOpts=Object.fromEntries(starterOut.map(uid=>[uid,dutyLabel(uid,'penalty')]));
 const fkOpts=Object.fromEntries(starterOut.map(uid=>[uid,dutyLabel(uid,'freeKick')]));
 const corOpts=Object.fromEntries(starterOut.map(uid=>[uid,dutyLabel(uid,'corner')]));
 const dutiesStrip='<div class="duties-strip" aria-label="场上队长与定位球主罚指定">'+
  '<label><span>© 队长</span>'+select('duty/captain',capOpts,duties.captain)+'</label>'+
  '<label><span>点球</span>'+select('duty/penalty',penOpts,duties.penalty)+'</label>'+
  '<label><span>任意球</span>'+select('duty/freeKick',fkOpts,duties.freeKick)+'</label>'+
  '<label><span>角球</span>'+select('duty/corner',corOpts,duties.corner)+'</label>'+
  '</div>';
 return '<div class="warroom-tactics-inner">'+toolbar+dutiesStrip+swapHint+pitchHtml+benchHtml+launchHtml+'</div>';
}

function recentResults(s,club){
 const out=[];
 for(const w of s.weeks||[]){
  for(const f of w.games||[]){
   if(!f.result||f.away===null||![f.home,f.away].includes(club))continue;
   const gf=f.home===club?f.result.home:f.result.away;
   const ga=f.home===club?f.result.away:f.result.home;
   out.push(gf>ga?'W':gf<ga?'L':'D');
  }
 }
 return out.slice(-3);
}

function avgOf(list,fn){
 if(!list.length)return '—';
 return (list.reduce((sum,x)=>sum+fn(x),0)/list.length).toFixed(1);
}

export function renderMatchdayWarRoom(s,w,f,state,dailyFoldHtml=''){
 const oppClub=f.home===s.club?f.away:f.home;
 const opp=predictOpponentSetup(s,w,oppClub);
 const rows=table(s);
 const oppRankIdx=rows.findIndex(r=>r.club===oppClub);
 const oppRow=rows[oppRankIdx]||{played:0,pts:0};
 const oppMeta=clubDisplayMeta(s.world,oppClub);
 const formArr=recentResults(s,oppClub);
 const formHtml=formArr.length
  ?formArr.map(r=>'<span class="form-dot '+r+'">'+(r==='W'?'胜':r==='D'?'平':'负')+'</span>').join('')
  :'<small>本季暂未完赛</small>';
 const cLevel=opp.profile?.level??1;
 const cStyle=opp.profile?.style??0;
 const coachNote=cLevel===2
  ?'高级主帅：开场及盘中会随比分和场上态势调整阵型与打法。'
  :cLevel===1
   ?'中级主帅：中场及特定局势会调整阵型与打法。'
   :'初级主帅：开场摆出招牌阵型，盘中很少变阵。';
 const orderLabel=orders[opp.order]||opp.order;
 const oppPreset=PLAYER_DATA.formations[opp.formationIndex]||PLAYER_DATA.formations[0];
 const oppBySlot=new Map(opp.rolePlayers.map(rp=>[rp.slot,rp]));
 const oppRows=formationRows(oppPreset).slice().reverse();
 const miniPitch='<div class="opp-mini-pitch" aria-label="对手预计首发站位">'+
  '<div class="opp-mini-mid" aria-hidden="true"></div>'+
  oppRows.flatMap((slots,ri)=>{
   const top=(11+(ri/Math.max(1,oppRows.length-1))*75).toFixed(1);
   return slots.map((slot,ci)=>{
    const rp=oppBySlot.get(slot);
    if(!rp)return '';
    const left=(slots.length===1?50:12+(ci/(slots.length-1))*76).toFixed(1);
    const low=rp.energy<=82;
    return '<button type="button" class="opp-dot'+(rp.slot===0?' gk':'')+(low?' low':'')+'" style="left:'+left+'%;top:'+top+'%" data-do="scout/'+esc(rp.uid)+'" title="'+esc(rp.num+'号 '+rp.player.name+' · '+rp.role+' · 体能 '+rp.energy+'%')+'"><b>'+rp.num+'</b><small>'+esc(rp.player.name)+'</small></button>';
   });
  }).join('')+
 '</div>';
 const threats=opp.rolePlayers
  .filter(rp=>rp.slot>0)
  .map(rp=>{
   const st=s.stats?.[rp.uid]||{games:0,goals:0,assists:0};
   return {...rp,r:rating(rp.player),goals:st.goals||0,assists:st.assists||0,games:st.games||0};
  })
  .sort((a,b)=>(b.goals*8+b.assists*5+b.r)-(a.goals*8+a.assists*5+a.r))
  .slice(0,3);
 const threatsHtml=threats.map(th=>{
  const tr=extractPlayerTraits(th.player,{});
  const ace=aceSkillMeta(playerAceSkill(th.player));
  const statTxt=th.games?('本季 '+th.games+'场 '+th.goals+'球 '+th.assists+'助'):'评分 '+th.r;
  return '<div class="threat-row">'+
   '<div class="threat-head">'+btn('scout/'+th.uid,th.num+'号 '+esc(th.player.name),'link')+nickBadge(th.player)+(ace?'<span class="ace-chip">◆ '+esc(ace.name)+'</span>':'')+
   '<span class="threat-meta">'+esc(th.role)+' · '+statTxt+'</span></div>'+
   '<small>'+esc(tr.summaryText)+'</small>'+
  '</div>';
 }).join('');
 const absIds=[...new Set([...(opp.injuredIds||[]),...opp.bannedIds,...opp.outIds])];
 const absHtml=absIds.length
  ?absIds.map(uid=>{
   const p=s.world.people[uid];
   const num=shirtOf(s,oppClub,uid);
   const inj=injuryOf(s,uid);
   const why=inj?('伤停 '+inj.rounds+' 轮·'+inj.name):s.life?.people?.[uid]?.out?'请假缺阵':'停赛缺阵';
   return '<span class="intel-chip bad">'+num+'号 '+esc(p?.name||'')+'（'+esc(p?.primaryPos||'')+' · '+esc(why)+'）</span>';
  }).join('')
  :'<span class="intel-chip ok">全员可出战</span>';
 const lowHtml=opp.lowEnergyStarters.length
  ?opp.lowEnergyStarters.map(x=>'<span class="intel-chip warn">'+x.num+'号 '+esc(x.player.name)+'（体能 '+x.energy+'%）</span>').join('')
  :'<span class="intel-chip ok">预计首发体能均高于 82%</span>';
 const defs=opp.rolePlayers.filter(rp=>rp.slot>0&&/卫/.test(rp.role));
 const midsAndAtt=opp.rolePlayers.filter(rp=>rp.slot>0&&!/卫/.test(rp.role));
 const lowMentalCount=opp.rolePlayers.filter(rp=>(rp.player.attributes[9]??5)<=4).length;
 const toughCount=opp.rolePlayers.filter(rp=>(rp.player.preferences?.xTough??0)>=1).length;
 const factStats='<div class="intel-facts">'+
  '<div><small>预计防线（'+defs.length+' 人）</small><b>跑动 '+avgOf(defs,x=>x.player.attributes[0])+' · 抢断 '+avgOf(defs,x=>x.player.attributes[7])+' · 头球 '+avgOf(defs,x=>x.player.attributes[10])+'</b></div>'+
  '<div><small>预计中前场（'+midsAndAtt.length+' 人）</small><b>传球 '+avgOf(midsAndAtt,x=>x.player.attributes[3])+' · 射门 '+avgOf(midsAndAtt,x=>x.player.attributes[6])+' · 体能 '+avgOf(midsAndAtt,x=>x.player.attributes[2])+'</b></div>'+
  '<div><small>预计首发心理与铲抢分布</small><b>精神≤4：'+lowMentalCount+' 人 · 凶狠抢断：'+toughCount+' 人</b></div>'+
 '</div>';
 const venue=s.club===f.home?'主场':'客场';
 const stakes=detectMatchStakes(s,w,f);
 const banner='<div class="warroom-head'+(stakes?' stakes-'+stakes.tier:'')+'">'+
  '<div class="warroom-match-meta"><small>'+label(w,s)+' · '+dateLabel(s,matchDay(w))+' · '+venue+'</small>'+(stakes?'<small class="stakes-sub">'+esc(stakes.subtitle)+'</small>':'')+'</div>'+
  '<div class="warroom-vs"><div>'+mark(f.home,'sm',s)+'<b>'+esc(clubName(s,f.home))+'</b></div><i>VS</i><div>'+mark(f.away,'sm',s)+'<b>'+esc(clubName(s,f.away))+'</b></div></div>'+
  (stakes?'<div class="warroom-stakes-badge '+stakes.tier+'">'+esc(stakes.badge)+'</div>':'<div class="warroom-tag">同屏战前备战室</div>')+
 '</div>';
 const intelCol='<section class="warroom-intel">'+
  '<div class="intel-head">'+mark(oppClub,'sm',s)+
   '<div><div class="identity-title"><h3>对手战前情报 · '+esc(clubName(s,oppClub))+'</h3><span class="tier-pill tier-'+(oppMeta.tierKey||'contender')+'">'+esc(oppMeta.tierLabel)+'</span></div>'+
   '<small>排名第 '+(oppRankIdx+1)+' / 10（'+oppRow.pts+' 分） · 近 3 场：'+formHtml+'</small></div>'+
  '</div>'+
  '<div class="intel-coach"><div><b>'+esc(opp.coach?.name||'主教练')+'</b> · '+levels[cLevel]+'·'+styles[cStyle]+' · 预计 <b>'+esc(opp.formationName)+'</b> · '+esc(orderLabel)+'</div><small>'+coachNote+'</small></div>'+
  miniPitch+
  '<small class="pitch-cap">点击对手圆点可直接查看球员 12 项完整属性与王牌绝活（橙边表示体能≤82%）</small>'+
  '<div class="intel-block"><h4>头号重点人物</h4>'+threatsHtml+'</div>'+
  '<div class="intel-block"><h4>伤停 / 缺阵</h4><div class="intel-chips">'+absHtml+'</div></div>'+
  '<div class="intel-block"><h4>体能低于 82% 预计首发</h4><div class="intel-chips">'+lowHtml+'</div></div>'+
  '<div class="intel-block"><h4>客观数据摘要</h4>'+factStats+'</div>'+
 '</section>';
 const tacticsCol='<section class="warroom-tactics">'+
  '<div class="line"><h3>我方本场排阵与战术</h3><small>仅本轮生效 · 下轮恢复常用</small></div>'+
  renderLineupBoard(s,state,{mode:'matchday',showLaunch:true,fixture:f})+
 '</section>';
 return banner+'<div class="warroom-grid">'+intelCol+tacticsCol+'</div>'+
  (dailyFoldHtml?'<details class="daily-fold"><summary>展开日常看板（球圈热议 · 积分榜 · 上场诊断 · 最新消息）</summary>'+dailyFoldHtml+'</details>':'');
}
