import {goals,fmt,initCoach,maxReward} from './honours.js';

const names={prestige:'威望',motivation:'激励'};
export function showManager(panel,s,busy,note){
 const c=s?.manager||initCoach();
 const expanded=panel.querySelector('details')?.open;
 const pending=c.awards.filter(a=>a.amount&&!a.choice);
 const effects=((c.motivation-30)/5).toFixed(1);
 const awardFor=g=>c.awards.find(a=>a.id===g.id);
 const order=g=>pending.includes(awardFor(g))?0:awardFor(g)?2:1;
 const rank=s?1+s.strength.filter(v=>v>s.strength[s.club]).length:null;
 function row(g){
  const a=awardFor(g);
  const family=goals.filter(h=>h.family===g.family);
  const credited=family.reduce((n,h)=>n+(awardFor(h)?.amount||0),0);
  const flag=family.length>1?' · 同组按最高档计':'';
  let right='<span>+'+fmt(Math.max(0,g.value-credited))+'</span>';
  if(a){
   if(!a.amount)right='<small>已计入同组高档</small>';
   else if(a.choice)right='<span>'+names[a.choice]+' +'+fmt(a.amount)+'</span>';
   else right='<div>'+Object.entries(names).map(([key,title])=>{
    const full=c[key]+a.amount>100;
    return '<button class="primary" data-award="'+g.id+'" data-trait="'+key+'" '+(full||busy?'disabled':'')+'>'+title+(full?' 超出上限':' +'+fmt(a.amount))+'</button>';
   }).join('')+'</div>';
  }
  return '<div class="honour"><div><strong>'+g.title+'</strong>'+(a?'　<small style="display:inline">第 '+Number(a.season)+' 赛季达成</small>':'')+
   '<small>'+g.rule+flag+'</small></div>'+right+'</div>';
 }
 panel.innerHTML='<div class="traits"><div>威望 <b>'+fmt(c.prestige)+'</b><small>个人纪律 +'+((c.prestige-30)/50).toFixed(2)+' 档，球员更愿意执行指令</small></div>'+
  '<div>激励 <b>'+fmt(c.motivation)+'</b><small>状态上升概率相对 +'+effects+'%，下降概率相对 −'+effects+'%</small></div></div>'+
  '<p id="award-note" role="status"></p><details '+(expanded?'open':'')+'><summary>教练成就　'+c.awards.length+' / '+goals.length+
  (pending.length?'　<span class="ready">'+pending.length+' 项待领取</span>':'　查看条件与奖励')+'</summary>'+
  '<p>首次达成即可任选威望或激励，点击后立即生效，无法改选。未领奖励跨季保留。两项初始各 3.0，上限各 10.0。</p>'+
  '<p class="muted">生涯奖励合计至多 '+fmt(maxReward)+'。联赛名次、杯赛名次、连续夺冠、不败与全胜各自成组，升级只补差额。比如已有联赛前三的 0.2，夺冠再得 0.3。</p>'+
  '<p class="muted">开季实力按球队原始首发能力之和排名，门将按守门能力折算。'+(rank?'本季球队实力第 '+rank+' 名。':'')+'</p>'+
  [...goals].sort((a,b)=>order(a)-order(b)).map(row).join('')+'</details>';
 panel.querySelector('#award-note').textContent=note||'';
}
