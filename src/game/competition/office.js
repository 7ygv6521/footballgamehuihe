import {lifeLog,popup,alertBar} from './life-view.js';
import {scene,draftView,board,honours,reportLink,desk,playerCard,marketView,logView,peopleName,gameNotes,paintHeads,inspectPlayer,ceremonyModal,careerPlayerContext,traitPillsHtml,xpBarHtml,nickBadge,torchBadge} from './studio.js';
import {playerXp,seasonBreaksUsed,maxSeasonBreaks} from './progression.js';
import {extractPlayerTraits} from '../coach/tactical-feedback.js';
import {fmt} from './honours.js';
import {matchDiagnosis} from './reports.js';
import {CLUBS,table,currentWeek,label,banById,availableEnergyById,cupWinner} from './season.js';
import {divOfClub,myDivOf,divLabel,divShort,DIV_NAMES,DIV_POOLS} from './pyramid.js';
import {age,isKeeper,shirtOf} from './world.js';
import {rating,MAX_FOCUS_SLOTS,FOCUS_COST} from './talent.js';
import {dateLabel,matchDay,mine,waiting,wages,SPONSORS} from './calendar.js';
import {budget,marketOpen} from './deals.js';
import {clubCash,clubOpCash,clubSalesCash,spendableCash,contractTier} from './economy.js';
import {repLabels} from './jianghu.js';
import {powerRank} from './honours.js';
import {PLAYER_DATA} from '../data/player-data.js';
import {levels,styles} from '../coach/policy.js';
import {slots,active,read,checkpoint} from './save.js';
import {RELEASE} from '../release.js';
import {esc,money,mark,clubName,opts,select,btn,card,grid,row,orders,lanes} from './club-dialog.js';
import {clubIdentityCard,renderLineupBoard,renderMatchdayWarRoom} from './prematch.js';
import {getAudioPrefs} from '../audio/sfx-engine.js';
import {aceSkillMeta,playerAceSkill,resolveClubDuties} from '../ace-skills.js';
import {injuryOf,preMatchRisk} from './injuries.js';
import {CUSTOM_KIT_PRESETS} from './folklore.js';
export {esc,paintHeads,inspectPlayer};
export const NAV_GROUPS=[
 {key:'home',label:'办公室',subs:[['home','办公室']]},
 {key:'team',label:'阵容与战术',subs:[['team','一线队与青训'],['tactics','战术与阵型']]},
 {key:'market',label:'转会与俱乐部',subs:[['market','引援市场'],['board','董事会与职员'],['draft','选秀与青训池']]},
 {key:'calendar',label:'赛程与榜单',subs:[['calendar','赛季日历'],['league','积分与杯赛']]},
 {key:'boss',label:'足坛江湖',subs:[['boss','江湖谱'],['news','足坛动态']]},
 {key:'mail',label:'收件箱',subs:[['mail','收件箱'],['journal','执教手记']]},
];
const ALL_TABS=new Set([...NAV_GROUPS.flatMap(g=>g.subs.map(([k])=>k)),'save']);
const groupOf=t=>NAV_GROUPS.find(g=>g.subs.some(([k])=>k===t))||null;
const saveIcon='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>';
const versionLabel=globalThis.location?.pathname?.includes('/preview/')?'8.5 预览':RELEASE.gameVersion.replace(/^v/i,'');
const logo='<div class="brand"><svg width="32" height="36" viewBox="0 0 32 36" fill="none" aria-hidden="true"><path d="M2 2H30V17Q30 26 16 34Q2 26 2 17Z" fill="#c7f77c"/><path d="M7 9H25M7 14H14V24M25 14H19V24" stroke="#15322b" stroke-width="3.6"/></svg><div>足球战术教练<small>职业生涯　/　'+versionLabel+'</small></div></div>';
const divBadge=(div,short=false)=>'<span class="div-badge d'+div+'">'+(short?divShort(div):divLabel(div))+'</span>';
function lobbyClubOptions(selected=0){
 return [0,1,2].map(d=>{
  const cfg=DIV_POOLS[d];
  const labelText=cfg.name+'（10 队 · '+(cfg.total/100000).toFixed(2)+' 亿大盘'+(d===2?' · 草根冲级':'')+'）';
  const items=[];
  for(let i=d*10;i<d*10+10;i++){
   items.push('<option value="'+i+'"'+(i===selected?' selected':'')+'>'+CLUBS[i]+'（'+cfg.short+'）</option>');
  }
  return '<optgroup label="'+labelText+'">'+items.join('')+'</optgroup>';
 }).join('');
}
function recover(){
 const backup=checkpoint();
 if(!backup)return '';
 const bDiv=divOfClub(backup,backup.club);
 return card('最近回退点','<p>'+esc(clubName(backup,backup.club))+' '+divBadge(bDiv,true)+' · 第 '+backup.season+' 季 · '+dateLabel(backup)+'。跨季或覆盖已有存档前自动保留一份。三个位置共享，下一次覆盖会更新这份备份。</p><div class="actions">'+btn('rescue','导出回退点')+slots.map(n=>btn('restore/'+n,'恢复到 0'+n)).join('')+'</div>');
}
function files(open){
 return slots.map(n=>{
  let t,broken=false;
  try{t=read(n)}catch{broken=true}
  const tDiv=t?divOfClub(t,t.club):0;
  return '<section class="slot"><small>存档 0'+n+(open&&active()===n?' · 当前':'')+'</small><h3>'+(t?esc(clubName(t,t.club))+' '+divBadge(tDiv,true):broken?'存档异常':'空存档')+'</h3>'+
  '<p>'+(t?esc(t.world.people[t.world.managerId].name)+' · 第 '+t.season+' 赛季<br>'+dateLabel(t):'可新建生涯或导入备份')+'</p><div class="actions">'+
  (t?btn('load/'+n,'继续','primary')+btn('export/'+n,'导出'):broken?btn('export/'+n,'导出原文件'):'')+btn('new/'+n,t?'重新开档':'新建生涯',t?'':n===1?'primary':'')+btn('import/'+n,'导入')+'</div></section>';
 }).join('');
}
export function identity(c,mode='tiered',seed=12345){
 return clubIdentityCard(c,mode,seed);
}
function customClubSection(){
 const def=CUSTOM_KIT_PRESETS[0];
 const swatches=CUSTOM_KIT_PRESETS.map((p,i)=>
  '<button type="button" class="kit-swatch'+(i===0?' active':'')+'" data-preset="'+p.id+'" title="'+esc(p.label)+'" style="--sw-p:'+p.shirt+';--sw-t:'+p.trim+'"><i></i><span>'+esc(p.label.slice(0,2))+'</span></button>'
 ).join('');
 return '<div class="custom-club-box">'+
  '<label class="custom-club-toggle"><input type="checkbox" id="custom-club-on"><span>✨ 自建专属俱乐部（自定义队名、3 字母代码与 3D 球场球衣配色）</span></label>'+
  '<div id="custom-club-fields" class="custom-club-fields" hidden>'+
   '<p><small>将替换所选席位的队名与球衣配色，保留该级别的商业大盘与阵容班底，并直接同步至 3D 实时赛场球衣与记分牌。</small></p>'+
   '<div class="custom-club-row">'+
    '<label>专属队名（2–8 字）<input id="custom-name" maxlength="8" placeholder="如：星辰联 / 凤凰城"></label>'+
    '<label>转播代码（3 字母）<input id="custom-code" maxlength="3" placeholder="STR" value="STR"></label>'+
   '</div>'+
   '<div class="custom-preset-label"><small>精选球衣配色（12 套，点击即切）</small></div>'+
   '<div class="kit-swatches" id="kit-swatches">'+swatches+'</div>'+
   '<div class="custom-club-row color-row">'+
    '<label>主场主色<input type="color" id="custom-shirt" value="'+def.shirt+'"></label>'+
    '<label>球衣饰边<input type="color" id="custom-trim" value="'+def.trim+'"></label>'+
    '<div class="kit-preview" id="kit-preview" style="--kp-shirt:'+def.shirt+';--kp-trim:'+def.trim+';--kp-ink:'+def.ink+'"><span class="kp-jersey">10</span><div><b id="kp-name">我的俱乐部</b><small id="kp-code">STR · 3D 主场实景球衣</small></div></div>'+
   '</div>'+
  '</div>'+
 '</div>';
}
export function lobby(n){
 return '<div class="lobby"><header>'+logo+'</header>'+
 (n?'<form id="create"><small>新建生涯　/　存档 0'+n+'</small><h1>签约执教</h1><label>主教练姓名<input required id="coach" maxlength="18" placeholder="输入姓名" value="林教练"></label><label>执教俱乐部（30 队 · 超级 / 甲级 / 乙级任选）<select id="club">'+lobbyClubOptions(0)+'</select></label><div id="club-note">'+identity(0,'tiered',12345)+'</div>'+customClubSection()+'<label>世界设定<select id="mode"><option value="tiered">真实阶梯 · 三级 30 队鲜明风格与梯次强弱</option><option value="random">随机洗牌 · 同级内强弱档位随机重排</option><option value="classic">经典均衡 · 同级各队相近实力起跑</option></select></label>'+
 '<label>世界种子<input type="number" min="1" max="4294967295" id="seed" value="'+(1+Math.floor(Math.random()*999999))+'" required></label><p>30 支球队 · 三级金字塔（超 / 甲 / 乙） · 纯 2 升 2 降 · 6 轮全国足协杯 · 11 对地域德比与动态宿敌。支持自建专属主队并直连 3D 实时赛场球衣！</p><div class="actions"><button class="primary" id="start-league">签约并参加选秀</button>'+btn('menu','返回')+'</div></form>':
 '<div class="hero"><small>主教练生涯　　 30 支球队　/　超·甲·乙三级联赛　/　2升2降　/　全国足协杯</small><h1>从第一份合同开始</h1><p>是接手超联豪门卫冕称王，还是自建专属主队从乙级草根杀上顶级舞台？<br>从你签约的那天起，整个三级江湖由你书写。</p><div class="crests crests-30">'+[0,1,2].map(d=>'<div class="crest-tier"><small>'+DIV_NAMES[d]+'</small><div>'+Array.from({length:10},(_,i)=>mark(d*10+i,'sm')).join('')+'</div></div>').join('')+'</div></div><div class="slots">'+files(false)+'</div>'+recover()+
 '<p>本机自动存档，全面兼容旧版 V8.3 / V8.1 / V8.0 / V6.9 存档自动升级。换设备前请先导出。</p>')
 +'</div>';
}
function nextAction(s){
 if(s.draft.active)return btn('go/draft','参加选秀　→','primary');
 if(waiting(s))return btn('go/mail','处理决定　→','primary');
 const w=currentWeek(s);
 if(!w){
  if(s.offseason?.status==='offers')return btn('go/home','查看经营结算与邀约　→','primary');
  return btn('next','进入下一赛季　→','primary');
 }
 if(s.prepared!==w.kind+'-'+w.round)return btn('advance','推进日历　→','primary');
 return mine(s,w)?btn('play','执教本场　→','primary'):btn('simulate','完成本轮　→','primary');
}
function score(f){
 if(f.away===null)return '轮空';
 return f.result?f.result.home+' – '+f.result.away+(f.result.penalties?'（点球 '+f.result.penalties.join('–')+'）':''):'VS';
}
function standings(s,short=false,div=null){
 const targetDiv=div==null?myDivOf(s):div;
 const rows=table(s,targetDiv);
 const pos=rows.findIndex(t=>t.club===s.club);
 const lo=short?(pos>=0?Math.max(0,Math.min(pos-2,5)):0):0;
 const slice=rows.slice(lo,short?lo+5:10);
 const head=short?['#','球队','赛','净胜','分']:['#','球队','赛','胜','平','负','得','失','净胜','分'];
 const body=slice.map((t,i)=>{
  const rank=lo+i+1;
  const isUp=targetDiv>0&&rank<=2;
  const isDown=targetDiv<2&&rank>=9;
  const rankTxt=isUp?'<span class="zn-up">↑'+rank+'</span>':isDown?'<span class="zn-down">↓'+rank+'</span>':String(rank);
  const cells=[rankTxt,btn('clubNews/'+t.club,esc(clubName(s,t.club)),'link'),t.played,...(short?[]:[t.w,t.d,t.l,t.gf,t.ga]),t.gf-t.ga,'<b>'+t.pts+'</b>'];
  const cls=[s.club===t.club?'me':'',isUp?'zone-up':'',isDown?'zone-down':''].filter(Boolean).join(' ');
  return '<tr'+(cls?' class="'+cls+'"':'')+'>'+cells.map(v=>'<td>'+v+'</td>').join('')+'</tr>';
 }).join('');
 return '<div class="table-wrap"><table><thead><tr>'+head.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+body+'</tbody></table></div>';
}
function mail(s,short,only=false){
 if(s.draft.active)return '<p>请先补齐注册名单。</p>'+nextAction(s);
 const list=[...s.inbox].sort((a,b)=>Number(Boolean(b.choices&&!b.answer))-Number(Boolean(a.choices&&!a.answer))).slice(0,only?1:short?3:undefined);
 return list.map(m=>'<article><small>'+dateLabel(s,m.day)+'</small><h4>'+esc(m.title)+'</h4><p>'+esc(m.body)+'</p>'+(m.arc!=null?scene(s,m):'')+(m.arc==null&&m.uid&&s.world.clubs[s.club].shirts.includes(m.uid)?btn('profile/'+m.uid,'查看球员','link'):'')+
 (m.answer?'<strong>已选择　'+esc(m.answer)+'</strong>'+(m.resolution?'<p>'+esc(m.resolution)+'</p>':''):m.choices&&m!==waiting(s)?'<small>请先处理上方的决定</small>':m.choices?'<div class="actions">'+m.choices.map(([k,t])=>btn('answer/'+m.id+'/'+k,esc(t))).join('')+'</div>':'')+'</article>').join('')||'<p>暂无消息</p>';
}
function offseasonPanel(s){
 const os=s.offseason;
 if(!os)return nextAction(s);
 const moveBanner=os.movement==='promoted'
  ?'<div class="move-banner up">🎉 直接升级：'+divLabel(os.div)+' → '+divLabel(os.nextDiv)+'！下季大盘跃升，选秀优先挑人！</div>'
  :os.movement==='relegated'
   ?'<div class="move-banner down">⬇ 遗憾降级：'+divLabel(os.div)+' → '+divLabel(os.nextDiv)+'（董事会力挺留任，下季初触发高薪核心去留与忠臣降薪抉择）</div>'
   :'';
 const awardsHtml=s.seasonAwards?.length?'<div class="award-strip">'+s.seasonAwards.map(a=>'<div class="award-chip"><small>'+esc(a.label)+'</small>'+reportLink(s,a.uid)+'<span>'+esc(clubName(s,a.club))+' · '+esc(a.detail)+'</span></div>').join('')+'</div>':'';
 const xiLine=s.seasonBestXI?.length?'<small>赛季最佳阵容（11人）：'+s.seasonBestXI.map(x=>esc(x.name)+'（'+esc(clubName(s,x.club))+'）').join(' · ')+'</small><br>':'';
 const galaBtn=s.seasonAwards?.length?btn('openGala','🏆 重温年度颁奖盛典'):'';
 const deltaStr=os.heatDelta>0?'+'+os.heatDelta:String(os.heatDelta||0);
 const deltaCls=os.heatDelta>0?'gain':os.heatDelta<0?'warn':'';
 const midLine=os.midShareNext!=null?' · 下季'+divLabel(os.nextDiv??myDivOf(s))+'中间盘份额 <b>'+os.midShareNext+'%</b>（'+money(os.midNext||0)+'）':'';
 const fiscalLine=os.carrySales!=null?'<br><small>财年结账：卖人留存结转 <b>'+money(os.carrySales)+'</b>（上限 2,500 万） · 本季日常未用余额 '+money(os.clearedOp||0)+' 上缴股东清零（绝不通胀）</small>':'';
 const heatLine=os.heatBefore!=null?'<small>球市热度 '+os.heatBefore+' → '+os.heatAfter+'（<span class="'+deltaCls+'">'+deltaStr+'</span>）'+midLine+'</small>'+fiscalLine:'';
 const offersHtml=os.offers?.length?'<div class="offer-grid">'+os.offers.map(o=>'<div class="offer-card"><div class="club">'+mark(o.club,'sm',s)+'<div><b>'+esc(clubName(s,o.club))+' '+divBadge(o.div??divOfClub(s,o.club),true)+'</b><small>上季第 '+o.rank+' 名 · 实力第 '+o.power+' · 下季固定大盘 '+money(o.budget)+'</small></div></div><p>'+esc(o.reason)+'</p>'+btn('nextClub/'+o.club,'接受邀约前往 '+esc(clubName(s,o.club))+' →')+'</div>').join('')+'</div>':'';
 return '<div class="offseason-box">'+moveBanner+awardsHtml+xiLine+heatLine+'<p>'+esc(os.summary)+'</p>'+offersHtml+'<div class="actions">'+btn('next','继续执教 '+esc(clubName(s,s.club))+'，进入下一赛季 →','primary')+galaBtn+'</div></div>';
}
export function buzzItemsHtml(s,limit=4){
 const list=(s.buzz||[]).slice(0,limit);
 if(!list.length)return '<p>新赛季刚开，首轮赛后将刷出媒体锐评与外队球员社媒动态。</p>';
 return '<div class="buzz-list">'+list.map(b=>{
  const p=b.uid?s.world.people[b.uid]:null;
  const av=p?.portrait?'<canvas class="saka-avatar" width="112" height="112" data-head="'+esc(p.portrait)+'" aria-hidden="true"></canvas>':'<span class="saka-avatar-fallback '+(b.kind==='media'?'staff':'fan')+'" aria-hidden="true">'+(b.kind==='media'?'媒':'圈')+'</span>';
  const authorHtml=p?btn('scout/'+b.uid,esc(b.author),'link'):'<b>'+esc(b.author)+'</b>';
  return '<div class="buzz-item">'+av+'<div class="buzz-body"><div class="buzz-head">'+authorHtml+'<small>'+esc(b.tag)+'</small></div><p>'+esc(b.text)+'</p></div></div>';
 }).join('')+'</div>';
}
function buzzCard(s){
 const pills=repLabels(s).map(x=>'<span>'+esc(x)+'</span>').join('');
 return card('球圈热议 · 本周江湖风声','<div class="rep-pills"><small>江湖口碑：</small>'+pills+'</div>'+buzzItemsHtml(s,4),btn('go/news','足坛 ↗','link'));
}
function home(s,state){
 const w=currentWeek(s),f=mine(s,w),t=s.world.clubs[s.club],myDiv=myDivOf(s),rows=table(s),rank=rows.findIndex(r=>r.club===s.club);
 const action=Boolean(w&&s.prepared===w.kind+'-'+w.round);
 const opNow=clubOpCash(s),salesNow=clubSalesCash(s),spendNow=spendableCash(s);
 const metricsBar='<div class="metrics">'+[[divLabel(myDiv)+'排名',rows[rank].played?(rank+1)+' / 10 · '+rows[rank].pts+' 分':'未赛'],['赛季目标',divShort(myDiv)+'前 '+t.target+' 名'],['可自由支配（日常 '+money(opNow)+' + 留存 '+money(salesNow)+'）',money(spendNow)],['本季威望点',fmt(s.points)]].map(([a,b])=>'<div><small>'+a+'</small><b>'+b+'</b></div>').join('')+'</div>';
 const games=s.weeks.flatMap(wk=>wk.games.filter(g=>g.result&&[g.home,g.away].includes(s.club))).slice(-5).reverse();
 const lastDiag=games[0]?matchDiagnosis(s,games[0],s.club):{lines:[],pills:[]};
 const lg=games[0]&&s.lastGrowth?.fixtureId===games[0].id?s.lastGrowth:null;
 let growthDigestHtml='';
 if(lg){
  const parts=[];
  if(lg.top?.length){
   parts.push('<div><b>实战成长：</b>'+lg.top.map(x=>(x.num?x.num+'号 ':'')+esc(x.name)+' +'+x.gain+'%（'+(x.broke?'★突破·'+esc(x.detail):x.xp+'%')+'）').join(' · ')+'</div>');
  }
  if(parts.length)growthDigestHtml='<div class="growth-digest">'+parts.join('')+'</div>';
 }
 const diagCard=(lastDiag.lines.length||growthDigestHtml)?'<div class="match-diag"><small>上场战术诊断 · '+esc(clubName(s,games[0].home))+' '+score(games[0])+' '+esc(clubName(s,games[0].away))+'</small>'+lastDiag.lines.map(l=>'<p>'+esc(l)+'</p>').join('')+(lastDiag.pills.length?'<div class="diag-pills">'+lastDiag.pills.map(x=>'<span>'+esc(x)+'</span>').join('')+'</div>':'')+growthDigestHtml+'</div>':'';
 const dailyCols='<div class="cols"><div>'+(waiting(s)?'':desk(s))+(waiting(s)?'':card('最新消息',mail(s,true),btn('go/mail','收件箱 ↗','link')))+'</div><div>'+
 buzzCard(s)+
 card(divLabel(myDiv)+'排名',standings(s,true),btn('go/league','三级全榜 ↗','link'))+
 card('近期赛果',games.length?diagCard+games.map(g=>'<div class="result"><span>'+esc(clubName(s,g.home))+'</span><b>'+score(g)+'</b><span>'+esc(clubName(s,g.away))+'</span></div>').join(''):'<p>新赛季尚未开赛</p>')+'</div></div>';
 if(w&&f&&action&&!waiting(s)){
  return metricsBar+renderMatchdayWarRoom(s,w,f,state,dailyCols);
 }
 const headline=w?'<div class="line"><small>'+label(w,s)+'　 /　'+dateLabel(s,matchDay(w))+'</small><small>'+ (f?(s.club===f.home?'主场':'客场'):'本轮')+'</small></div>'+
 (f?'<div class="versus"><div>'+mark(f.home,'',s)+'<b>'+esc(clubName(s,f.home))+'</b></div><i>VS</i><div>'+mark(f.away,'',s)+'<b>'+esc(clubName(s,f.away))+'</b></div></div>':
 '<h2>'+(w.games.some(g=>g.result&&[g.home,g.away].includes(s.club))?'本队比赛已结束':'本轮没有本队比赛')+'</h2>')+
 '<div class="actions">'+nextAction(s)+(f&&action?btn('simulate','交给助教并完成本轮'):'')+btn('go/tactics','常用战术')+'</div>':
 '<small>赛季回顾 · '+divLabel(myDiv)+'</small><h2>'+divLabel(myDiv)+'第 '+(rank+1)+' 名</h2><p>'+divLabel(myDiv)+'冠军　'+esc(clubName(s,rows[0].club))+'　 /　 全国足协杯冠军　'+esc(clubName(s,cupWinner(s)))+'</p><p>年度最佳教练　'+esc(s.bestName||s.world.people[s.world.clubs[s.best].boss]?.name)+'</p>'+offseasonPanel(s);
 return metricsBar+
 '<div class="cols"><div>'+(waiting(s)?'<section class="urgent"><small>等待你的决定</small>'+mail(s,true,true)+'</section>':'')+'<div class="match">'+headline+(action&&s.world.parallel?'<small data-warm></small>':'')+'</div>'+(waiting(s)?'':desk(s))+(waiting(s)?'':card('最新消息',mail(s,true),btn('go/mail','收件箱 ↗','link')))+'</div><div>'+
 buzzCard(s)+
 card(divLabel(myDiv)+'排名',standings(s,true),btn('go/league','三级全榜 ↗','link'))+
 card('近期赛果',games.length?diagCard+games.map(g=>'<div class="result"><span>'+esc(clubName(s,g.home))+'</span><b>'+score(g)+'</b><span>'+esc(clubName(s,g.away))+'</span></div>').join(''):'<p>新赛季尚未开赛</p>')+'</div></div>';
}
function tactics(s,state){
 const w=currentWeek(s);
 const hasMatchday=Boolean(w&&s.prepared===w.kind+'-'+w.round&&s.matchday?.key===w.kind+'-'+w.round);
 const mode=hasMatchday&&state?.lineupMode!=='plan'?'matchday':'plan';
 const modeBar=hasMatchday?'<div class="actions">'+btn('lineupMode/matchday','本场阵容（仅本轮）',mode==='matchday'?'primary':'')+btn('lineupMode/plan','常用阵容（默认）',mode==='plan'?'primary':'')+btn('go/home','前往同屏备战室 ↗')+'</div>':'<p><small>当前编辑的是常用阵容；推进到比赛日后，「办公室」会自动展开为「对手情报 + 我方排阵 + 开球」同屏备战室。</small></p>';
 return card(mode==='matchday'?'本场战术与名单 · '+label(w,s):'常用战术与阵容',modeBar+renderLineupBoard(s,state,{mode,showLaunch:false}));
}

function skillLabels(p){
 const out=[];
 if(p.skills?.combination?.length)out.push('连贯接续');
 if(p.skills?.offballRun)out.push('无球跑位');
 if(p.skills?.defensiveBurst)out.push('瞬步补防');
 return out.length?out.join(' · '):'常规技能';
}
function team(s,pick){
 const t=s.world.clubs[s.club],w=currentWeek(s),people=s.world.people;
 const uid=t.shirts.includes(pick)?pick:t.shirts[0];
 const p=people[uid],curNum=shirtOf(s,s.club,uid);
 const focusMap=s.focusTraining||{};
 const focusCount=Object.keys(focusMap).length;
 const activeStarters=(w&&s.prepared===w.kind+'-'+w.round&&s.matchday?.key===w.kind+'-'+w.round?s.matchday.starters:s.plan.starters)||[];
 const duties=resolveClubDuties(s,s.club,activeStarters,s.plan?.duties);
 const sorted=[...t.shirts].sort((a,b)=>(shirtOf(s,s.club,a)||99)-(shirtOf(s,s.club,b)||99));
 const rows=sorted.map(id=>{
  const n=shirtOf(s,s.club,id),a=people[id],stats=s.stats[id],banCount=w?banById(s,w.kind,id):0;
  const inj=injuryOf(s,id);
  const ct=s.world.contracts[id];
  const tNum=ct?.tier||contractTier(ct?.wageK||20);
  const tierChip='<span class="tier-chip t'+tNum+'">'+tNum+'档 '+(ct?.wageK?ct.wageK/10:2)+'万</span>';
  const ace=aceSkillMeta(playerAceSkill(a));
  const aceChip=ace?'<span class="ace-chip" title="'+esc(ace.name+'：'+ace.desc)+'">◆'+esc(ace.short)+'</span>':'';
  const capChip=duties.captain===id?'<i class="cap-tag" title="场上队长">C</i>':'';
  const listedBadge=(t.listed||[]).includes(id)?'<span class="contract-badge listed">挂牌</span>':'';
  const unhappyBadge=ct?.wageUnhappy?'<span class="contract-badge unhappy">渴望加薪</span>':'';
  const ctBadge=ct?.leaveAtEnd?'<span class="contract-badge leave">季末离队</span>':ct?.until<=s.season?'<span class="contract-badge exp">合同年</span>':'';
  const focusBadge=focusMap[id]?'<span class="contract-badge focus">培养</span>':'';
  const roleLabel=inj?'<span class="inj-pill" title="'+esc(inj.name)+'">伤'+inj.rounds+'</span>':s.life?.people?.[id]?.out?(/轮休/.test(s.life?.outReason?.[id]||'')?'轮休':'请假'):banCount?'停 '+banCount:activeStarters.includes(id)?'首发':'替补';
  const enVal=Math.round(availableEnergyById(s,w,id));
  const risk=preMatchRisk(enVal);
  const enCell=enVal+'%'+(inj?'':risk.level==='high'?' 🔴':risk.level==='warn'?' ⚠':'');
  const xp=playerXp(a),usedB=seasonBreaksUsed(s,a),maxB=maxSeasonBreaks(s,a,s.club);
  const xpCell=usedB>=maxB?'<span class="xp-cell capped">已满 '+usedB+'/'+maxB+'</span>':'<span class="xp-cell'+(xp>=80?' hot':'')+'">'+xp+'%'+(usedB?' · 已'+usedB:'')+'</span>';
  return row([n,capChip+btn('player/'+id,esc(a.name),'link')+nickBadge(a)+torchBadge(a)+aceChip+tierChip+listedBadge+unhappyBadge+focusBadge+ctBadge,esc(a.primaryPos),age(a,s.season),enCell,xpCell,roleLabel,stats?.games||0,stats?.goals||0,stats?.assists||0],id===uid);
 });
 const ownerByNum=new Map(t.shirts.map(id=>[shirtOf(s,s.club,id),id]));
 const retiredNums=t.retiredNumbers||{};
 const numOpts=Object.fromEntries(Array.from({length:99},(_,i)=>i+1).filter(n=>!retiredNums[n]||retiredNums[n].uid===uid).map(n=>{
  const holder=ownerByNum.get(n);
  return [n,n+' 号'+(holder===uid?'（当前）':holder?'（'+people[holder].name+' · 互换）':'（空号）')];
 }));
 const attrs=['跑动','带球','体能','传球','停球','盘带','射门','抢断','身体','精神','头球','守门'];
 const prefs=['传球 / 带球','稳健 / 冒险','传球 / 射门','留守 / 前插','站位 / 上抢','内收 / 拉边','自主 / 服从','谨慎 / 凶狠'];
 const stats=s.history.slice().reverse().flatMap(h=>(h.stats||[]).filter(a=>a[0]===uid).map(([,c,n,g,go,as])=>row([h.season,esc(clubName(s,c)),n,g,go,as])));
 const youthRows=(t.youth||[]).map(yid=>{
  const yp=people[yid],star=(s.draftWatch||[]).includes(yid)?'★ ':'';
  return row([btn('scout/'+yid,star+esc(yp.name),'link'),esc(yp.primaryPos),age(yp,s.season),rating(yp),(isKeeper(yp)?'青年门将':'青年外场')+' · 0 工资']);
 });
 const curFocus=focusMap[uid];
 const canAfford=spendableCash(s)>=FOCUS_COST;
 const disabled=s.draft?.active||focusCount>=MAX_FOCUS_SLOTS||!canAfford;
 const focusBody=curFocus
  ?'<p>★ 本季重点培养中 · 已登场 <b>'+(curFocus.apps||0)+'</b> 场 · 专属点拨 <b>'+(curFocus.events||0)+' / 2</b> 次</p><small>无需选训练科目；继续派他上场将自动加快成长进度并触发专属点拨对话，本季最多突破 2 次。</small>'
  :'<div class="actions">'+btn('focusSet/'+uid,'★ 设为重点培养（'+(FOCUS_COST/10).toFixed(0)+' 万）','primary',disabled?'disabled':'')+'</div><small>'+(!canAfford?'当前可自由支配资金不足（需 '+(FOCUS_COST/10).toFixed(0)+' 万）':focusCount>=MAX_FOCUS_SLOTS?'本季 2 个名额已满':'从金库投入专项培养费锁定名额（本季不可撤回，优先扣卖人留存）。实战成长大幅提速，单季上限升至 2 次并触发专属点拨对话。')+'</small>';
 const focusBox='<div class="focus-box"><div class="line"><b>★ 重点培养（'+focusCount+' / '+MAX_FOCUS_SLOTS+'）</b><small>可支配 '+money(spendableCash(s))+'</small></div>'+focusBody+'</div>';
 const retiredNote=Object.keys(retiredNums).length?'（已永久封存：#'+Object.keys(retiredNums).sort((a,b)=>a-b).join('、#')+'）':'';
 return '<div class="teamcols"><div>'+card('一线队注册名单（18 人 · 三档固定死薪：15 / 7 / 2 万）',grid(['号','姓名','位置','年龄','体能','成长','角色','场','球','助'],rows)+'<p>全队 18 人均可进入比赛大名单（11 首发 + 最多 7 替补）。球衣号码（1–99）与比赛报名分离，修改号码不影响首发/替补与个人技能'+retiredNote+'。</p>')+
 card('本队青年队（'+(t.youth?.length||0)+' 人 · 1 门将 + 4 外场 · 0 工资）',grid(['姓名','位置','年龄','评分','身份'],youthRows)+'<p>青年队不领周薪；一线队因停赛/请假缺员时自动应急征调（临时穿空号，赛后归队）；下赛季本级别 50 名青年队球员 100% 公平进入年度选秀池。</p>',btn('go/draft','本级 50 人选秀前瞻 ↗','link'))+'</div>'+
 '<div>'+card('球员档案 · '+curNum+' 号',playerCard(s,p)+traitPillsHtml(s,p)+xpBarHtml(s,p,s.club)+'<p><small>固定个人特性：'+skillLabels(p)+'（随球员本人，改号或换位不变）</small></p><div class="attrs">'+p.attributes.map((a,i)=>'<div>'+attrs[i]+' <b>'+a+'</b></div>').join('')+'</div>'+
 focusBox+
 '<details><summary>个人偏好</summary>'+Object.entries(p.preferences).map(([k,val],i)=>'<p>'+prefs[i]+'　'+(val>0?'+':'')+val+'</p>').join('')+'</details>'+
 '<div class="actions"><select id="jersey-num">'+opts(numOpts,curNum)+'</select>'+btn('jersey','修改号码（1–99）')+'</div><small>选空号直接改号；选队友已占号码则与对方互换球衣号，不改动首发/替补（永久封存号码不可再选）。</small>')+
 (stats.length?card('历年表现',grid(['季','球队','号','场','球','助'],stats)):'')+'</div></div>';
}
function calendar(s){
 const w=currentWeek(s);
 return card('赛季日历 · '+divLabel(myDivOf(s)),s.weeks.map(a=>{
  const f=a.games.find(g=>[g.home,g.away].includes(s.club));
  const isByeSeed=a.kind==='cup'&&!f&&((a.round===0&&(s.cupSeeds?.q2Byes?.includes(s.club)||s.cupSeeds?.r16Byes?.includes(s.club)))||(a.round===1&&s.cupSeeds?.r16Byes?.includes(s.club)));
  const line=!f?(isByeSeed?'保送轮空（自动结算）':a.games.length?'无本队比赛':'对阵待定'):f.away===null?'本轮轮空':esc(clubName(s,f.home))+'　'+score(f)+'　'+esc(clubName(s,f.away));
  return '<details class="fixture '+(w===a?'today':'')+'"><summary>'+dateLabel(s,matchDay(a)).slice(5)+'　'+label(a,s)+'　'+line+'</summary>'+
   a.games.map(g=>'<p>'+esc(clubName(s,g.home))+'　'+score(g)+'　'+(g.away!=null?esc(clubName(s,g.away)):'')+'</p>'+gameNotes(s,g)).join('')+'</details>';
 }).join(''),nextAction(s));
}
function league(s,state={}){
 const myDiv=myDivOf(s);
 const hasPyramid=(s.world?.clubs?.length||10)>10;
 const activeDiv=hasPyramid&&(state.leagueDiv>=0&&state.leagueDiv<=2)?state.leagueDiv:myDiv;
 const divTabs=hasPyramid
  ?'<div class="div-tabs" role="tablist">'+[0,1,2].map(d=>btn('leagueDiv/'+d,DIV_NAMES[d]+(d===myDiv?'（本队）':''),activeDiv===d?'primary':'')).join('')+'</div>'
  :'';
 const zoneHint=activeDiv===0
  ?'<p class="zone-legend"><span class="zn-down">↓ 第 9–10 名</span> 直接降入甲级联赛 · 商业大盘 2.80 亿</p>'
  :activeDiv===1
   ?'<p class="zone-legend"><span class="zn-up">↑ 第 1–2 名</span> 直接升入超级联赛 · <span class="zn-down">↓ 第 9–10 名</span> 直接降入乙级联赛 · 商业大盘 1.50 亿</p>'
   :'<p class="zone-legend"><span class="zn-up">↑ 第 1–2 名</span> 直接升入甲级联赛 · 商业大盘 0.92 亿</p>';
 const cups=s.weeks.filter(w=>w.kind==='cup').map(w=>{
  const list=w.games.filter(f=>f.away!==null);
  return '<h4>'+label(w,s)+'</h4>'+(list.length
   ?list.map(f=>'<div class="result"><span>'+esc(clubName(s,f.home))+' '+divBadge(divOfClub(s,f.home),true)+'</span><b>'+score(f)+'</b><span>'+esc(clubName(s,f.away))+' '+divBadge(divOfClub(s,f.away),true)+'</span></div>').join('')
   :'<small>待上一轮完赛抽签</small>');
 }).join('');
 const divSet=new Set(s.world.clubs.filter(t=>divOfClub(s,t.id)===activeDiv).map(t=>t.id));
 const scorers=Object.entries(s.stats)
  .filter(([,a])=>Object.keys(a.teams||{}).some(k=>divSet.has(+k)))
  .sort(([,a],[,b])=>b.goals-a.goals||b.assists-a.assists).slice(0,8);
 const history=s.history.slice().reverse().map(h=>{
  const hDiv=h.div??0;
  const mv=h.movements;
  const mvLine=mv?'<p><small>升降级：'+(mv.promotedTo0?.length?'↑升超 '+mv.promotedTo0.map(c=>esc(clubName(s,c))).join('、'):'')+(mv.relegatedTo1?.length?' · ↓降甲 '+mv.relegatedTo1.map(c=>esc(clubName(s,c))).join('、'):'')+(mv.promotedTo1?.length?' · ↑升甲 '+mv.promotedTo1.map(c=>esc(clubName(s,c))).join('、'):'')+(mv.relegatedTo2?.length?' · ↓降乙 '+mv.relegatedTo2.map(c=>esc(clubName(s,c))).join('、'):'')+'</small></p>':'';
  return '<details><summary>第 '+h.season+' 赛季　'+divLabel(hDiv)+' '+esc(clubName(s,h.league))+'　足协杯 '+esc(clubName(s,h.cup))+'</summary>'+
   mvLine+
   (h.awards?.length?'<p><small>个人奖项：'+h.awards.map(a=>esc(a.label)+' '+esc(a.name)).join(' · ')+'</small></p>':'')+
   (h.bestXI?.length?'<p><small>最佳阵容：'+h.bestXI.map(x=>esc(x.name)).join('、')+'</small></p>':'')+
   (h.table?grid(['#','球队','赛','胜','平','负','分'],h.table.map((r,i)=>row([i+1,esc(clubName(s,r.club)),r.played,r.w,r.d,r.l,r.pts],r.club===s.club))):'<p>旧版只保留冠军资料。</p>')+'</details>';
 }).join('');
 const rec=s.world.clubs[s.club]?.records;
 const recLink=x=>x?.uid&&s.world.people[x.uid]?reportLink(s,x.uid):esc(x?.name||'初代纪录');
 const recCard=rec?card('本队队史纪录榜','<div class="record-list">'+
  '<div class="record-item"><div><small>队史总射手王</small>'+recLink(rec.topGoals)+'（第 '+rec.topGoals.season+' 季）</div><b>'+rec.topGoals.val+' 球</b></div>'+
  '<div class="record-item"><div><small>队史总出场王</small>'+recLink(rec.topApps)+'（第 '+rec.topApps.season+' 季）</div><b>'+rec.topApps.val+' 场</b></div>'+
  '<div class="record-item"><div><small>单季个人最高进球</small>'+recLink(rec.seasonGoals)+'（第 '+rec.seasonGoals.season+' 季）</div><b>'+rec.seasonGoals.val+' 球</b></div>'+
  '<div class="record-item"><div><small>队史最大比分胜利</small>对 '+esc(rec.biggestWin.opp)+'（第 '+rec.biggestWin.season+' 季）</div><b>'+esc(rec.biggestWin.score)+'</b></div>'+
  '<div class="record-item"><div><small>最长联赛连胜</small>第 '+rec.winStreak.season+' 季</div><b>'+rec.winStreak.val+' 连胜</b></div>'+
  '</div>'):'';
 return '<div class="cols"><div>'+card(divLabel(activeDiv)+'积分榜',divTabs+standings(s,false,activeDiv)+zoneHint)+
 recCard+
 card('历届赛事与升降级档案',history||'<p>第一赛季进行中</p>')+'</div><div>'+card('全国足协杯（30 队分级保送 · 6 轮淘汰）',cups)+
 card(divLabel(activeDiv)+'射手榜 · 含杯赛',grid(['球员','球队','场','球','助'],scorers.map(([uid,a])=>row([reportLink(s,uid),Object.keys(a.teams).map(k=>esc(clubName(s,+k))).join(' / '),a.games,a.goals,a.assists]))))+'</div></div>'+
 card('三级金字塔与杯赛说明','<p>超级 / 甲级 / 乙级联赛各 10 支球队主客场双循环（18 轮）。赛季末严格执行<b>纯 2 升 2 降</b>：超级后 2 降甲级，甲级前 2 升超级、后 2 降乙级，乙级前 2 升甲级。</p><p>全国足协杯全部 30 队参赛：乙级全员与甲级后 6 名打资格赛一；甲级前 4 资格赛二入场；超级 10 队十六强保送登场（低级别抽签享主场优势）。杯赛打平直接点球决胜。</p><p>三级联赛各自拥有零通胀守恒商业大盘（超 2.80 亿 / 甲 1.50 亿 / 乙 0.92 亿），全联盟统一三档固定薪制（15 / 7 / 2 万/轮）。</p>');
}
export function office(s,tab,slot,pick,state){
 if(!ALL_TABS.has(tab))tab='home';
 const me=s.world.people[s.world.managerId],t=s.world.clubs[s.club],myDiv=myDivOf(s);
 const cw=currentWeek(s);
 if(s.draft.active&&tab!=='save')tab='draft';
 const warRoomActive=tab==='home'&&Boolean(cw&&mine(s,cw)&&!waiting(s)&&s.prepared===cw.kind+'-'+cw.round);
 const main=()=>({journal:()=>lifeLog(s),draft:()=>draftView(s,state),board:()=>board(s),market:()=>marketView(s,state),news:()=>logView(s,state),home:()=>home(s,state),team:()=>team(s,pick),mail:()=>card('收件箱',mail(s,false)),tactics:()=>tactics(s,state),calendar:()=>calendar(s),league:()=>league(s,state),boss:()=>honours(s,state),save:()=>'<div class="slots">'+files(true)+'</div>'+recover()+card('演算设置','<p>进入比赛日后，空闲时提前演算其他球队的比赛。不会替你踢本队比赛，点击完成本轮后才保存结果。若设备发热或比赛不流畅，可随时回到这里关闭。</p>'+btn('parallel',s.world.parallel?'同步演算 · 已开':'同步演算 · 已关'))+card('本机存档','<p>每场赛果和管理决定自动保存。比赛中退出会回到赛前。导入前可先导出当前进度。</p><div class="actions">'+btn('copy','另存到空档')+btn('menu','返回主菜单')+'</div>')})[tab]();
 const unread=s.inbox.filter(m=>!m.read||m.choices&&!m.answer).length;
 const openWin=!s.draft.active&&marketOpen(s);
 const offerN=openWin?(s.offers||[]).filter(o=>t.shirts.includes(o.uid)).length:0;
 const watchedN=(s.draftWatch||[]).length;
 const activeGroup=groupOf(tab);
 const hideHeaderAction=(tab==='draft'&&s.draft.active)||(tab==='home'&&!cw&&s.offseason?.status==='offers')||warRoomActive;
 const pop=popup(s);
 const navHtml=s.draft.active
  ?btn('go/draft','新秀大会',tab==='draft'?'chosen':'')
  :NAV_GROUPS.map(g=>{
    const badge=g.key==='mail'&&unread?' <em>'+unread+'</em>':g.key==='market'&&offerN?' <em class="open-tag">报价 '+offerN+'</em>':g.key==='market'&&openWin?' <em class="open-tag">开窗</em>':'';
    return btn('go/'+g.key,g.label+badge,activeGroup?.key===g.key?'chosen':'');
   }).join('');
 const subTabsHtml=!s.draft.active&&activeGroup&&activeGroup.subs.length>1
  ?'<div class="sub-tabs" role="tablist" aria-label="'+esc(activeGroup.label)+'">'+activeGroup.subs.map(([k,lbl])=>{
    const pill=k==='market'&&offerN?' <em class="sub-pill open">报价 '+offerN+'</em>':k==='market'&&openWin?' <em class="sub-pill open">开窗</em>':k==='draft'&&watchedN?' <em class="sub-pill">'+watchedN+'</em>':k==='mail'&&unread?' <em class="sub-pill warn">'+unread+'</em>':'';
    return btn('go/'+k,lbl+pill,tab===k?'sub-tab active':'sub-tab');
   }).join('')+'</div>'
  :'';
 const heading=warRoomActive?'办公室 · 战前备战':tab==='save'?'存档与演算设置':s.draft.active?'新秀大会':activeGroup.label;
 const sfxOn=getAudioPrefs().sfx;
 const mNick=s.manager?.nickname?.title?' · 「'+esc(s.manager.nickname.title)+'」':'';
 const footHtml='<div class="aside-foot"><button type="button" class="aside-save'+(tab==='save'?' chosen':'')+'" data-do="go/save">'+saveIcon+'<span><b>存档 0'+slot+'</b><small>自动保存 · 切换/导出</small></span></button><div class="aside-links"><button type="button" class="aside-audio" data-do="toggleSfx" aria-pressed="'+sfxOn+'">'+(sfxOn?'🔊 音效':'🔇 静音')+'</button></div></div>';
 return '<div class="shell"><aside>'+logo+'<nav class="main-nav">'+navHtml+'</nav>'+footHtml+'</aside>'+
 '<main><header><div class="club">'+mark(s.club,'sm',s)+'<div><b>'+esc(t.name)+' '+divBadge(myDiv)+'</b><small>'+esc(me.name)+mNick+' · 第 '+s.season+' 赛季</small></div></div><div class="actions"><div class="date">'+dateLabel(s)+'</div>'+(hideHeaderAction?'':nextAction(s))+'</div></header>'+alertBar(s)+
 '<div class="line title"><h2>'+heading+'</h2>'+subTabsHtml+'</div>'+
 '<div id="body">'+main()+'</div></main><dialog id="player-info" aria-label="球员履历"></dialog></div>'+pop+(pop?'':ceremonyModal(s));
}
