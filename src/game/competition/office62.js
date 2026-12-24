import {club,grades,group} from './talent.js';
import {staffRoles,applicant,traits,influence,culture} from './people.js';
import {liveBid,terms,proposal,marketOpen} from './deals.js';
import {progress,decisions} from './dynamics.js';
import {btn,card,esc,money,select,mark} from './club-dialog.js';
import {currentWeek} from './season.js';

export function character(s,p){
 const a=traits(s,p),t=club(s);
 const isOwn=t.shirts.includes(p.id);
 const data=[['雄心',a.ambition,'更看重球队声望和出场机会'],['忠诚',a.loyalty,'影响续约要价和失望后的反应'],['薪资',a.money,'影响报价竞争和续约要价'],['自律',a.work,'影响专项训练和失望后的加练'],['影响力',influence(s,p),'达到三级时，情绪可能影响同位置队友']];
 const high=data.slice(0,4).filter(x=>x[1]>=4);
 const bond=p.contacts?.[t.boss];
 const situation=isOwn?p.exitCoach===t.boss&&p.trust<60?'希望离队 · 恢复到 60 信任可挽回':p.trust<28?'暂时拒绝续约':p.trust>=75?'信任两人的合作':'关系稳定':bond!=null?'有共事经历 · 离队时信任 '+bond:'';
 return '<div class="temper">'+data.map(([k,v,tip])=>'<div title="'+tip+'"><small>'+k+'</small><i aria-label="'+v+' / 5">'+Array.from({length:5},(_,i)=>i<v?'<b></b>':'<b class="off"></b>').join('')+'</i></div>').join('')+'</div><small>'+esc([situation,high[0]?.[2]].filter(Boolean).join(' · '))+'</small>';
}
export function candidates(s,p,q,normal){
 const b=liveBid(s,p.id);
 if(!b)return normal;
 const rival=club(s,b.c),turn=s.windowNo===1?6:15;
 return '<div class="auction"><div class="line">'+mark(b.c,'sm')+'<b>'+esc(rival.name)+' 也在报价</b><strong>周薪 '+money(b.salary)+'</strong></div>'+
 (b.ask?'<p class="warn">经纪人还价 · 希望'+terms[b.ask]+'。仍在比较两份合同，关窗前可改报一次。</p>':'<p>球员权衡声望、周薪、位置和共事经历。报价后可能收到还价。落选不扣款，关窗前不出手，对手仍可签下他。</p>')+
 terms.map((term,k)=>{
  if(b.ask&&b.ask!==k)return '';
  const d=proposal(s,p.id,q.id,k);
  return '<div class="offer"><div><b>'+term+'　'+money(d.salary)+'</b><small>'+(d.reason||d.edge)+(k===2?' · 第 '+turn+' 轮前出场 4 次（含当轮和杯赛）':'')+'</small></div>'+
   btn('bid/'+p.id+'/'+q.id+'/'+k,'报价',k===0?'primary':'',d.reason?'disabled':'')+'</div>';
 }).join('')+(b.ask?btn('withdraw/'+p.id,'拒绝还价并退出竞价','link'):'')+'</div>';
}
export function raceList(s){
 const items=Object.keys(s.bids).filter(id=>liveBid(s,id));
 if(!items.length)return '';
 return '<div class="bids"><small>多人争取</small>'+items.map(id=>btn('target/'+id,esc(s.world.people[id].name)+(s.bids[id].ask?' · 待还价':''),'link')).join('')+'</div>';
}
export function benchOffice(s){
 const t=club(s),signed=t.crew.filter(Boolean);
 const payroll=signed.reduce((v,a)=>v+a.fee,0);
 const tally='<div class="metrics">'+[['到岗',signed.length+' / 5'],['本季聘金',money(payroll)],['现金',money(t.balance)],['额外恢复体能',Math.round(t.recovered)]].map(([k,v])=>'<div><small>'+k+'</small><b>'+v+'</b></div>').join('')+'</div>';
 const pick='<div class="line"><small>球探目标位置</small>'+select('scoutGroup',grades,t.scoutGroup)+'</div>';
 const block=staffRoles.map(([title,help],i)=>{
  const a=t.crew[i];
  return '<section class="job"><div><div class="line"><h3>'+title+'</h3><small>'+(a?'本季在职':'待聘')+'</small></div><p>'+help+'</p>'+(i===1?pick:'')+'</div>'+
   (a?'<div class="staffed"><strong>'+esc(a.name)+'</strong><b>'+'★'.repeat(a.level)+'</b><small>聘金 '+money(a.fee)+'</small></div>':
   '<div class="shortlist">'+[1,2,3].map(k=>{
    const q=applicant(s,s.club,i,k);
    return btn('hire/'+i+'/'+k,'<small>'+'★'.repeat(k)+'</small><b>'+q.name+'</b><span>'+money(q.fee)+'</span>','',q.fee+1500>t.balance||!currentWeek(s)?'disabled':'');
   }).join('')+'</div>')+'</section>';
 }).join('');
 const found=s.discovered.filter(id=>s.world.free.includes(id));
 return tally+'<div class="cols"><div>'+block+'</div><div>'+card('本季教练组','<p>每个岗位选一人，签约即付清本季聘金，不可中途替换。保留 150 万周转金，岗位也可以空缺。星级越高，在标明范围内效果越强。</p><p>球探在签约时及冬窗开放时考察指定位置。关窗后签约要等下一窗口，冬窗后请等新赛季重新聘任。</p>')+
 card('球探推荐',found.map(id=>'<div class="line">'+btn('target/'+id,esc(s.world.people[id].name),'link')+'<small>'+grades[group(s.world.people[id])]+'</small></div>').join('')||'<p>暂无可签约的推荐人选。</p>',btn('go/market','转会 ↗','link'))+
 card('球队声望 · '+t.reputation,'<p>'+culture(t.id)[0]+' · '+culture(t.id)[1]+'。你可以自己决定如何经营。新赛季会根据上季名次调整声望，声望越高，越容易吸引有雄心的球员。</p>')+'</div></div>';
}
export function desk(s,action){
 const t=club(s);
 const ongoing=s.arcs.filter(a=>!a.done).map(q=>'<article><div class="line"><b>'+esc(q.title)+'</b><strong>'+progress(s,q)+' / '+q.need+'</strong></div><small>第 '+q.end+' 轮结算 · '+decisions[q.key]+'</small>'+(q.key==='game'?'<p>'+esc(s.world.people[q.uid]?.name)+'</p>'+action(s,q):'')+'</article>').join('');
 const issues=t.shirts.map(id=>s.world.people[id]).filter(p=>p.exitCoach===t.boss&&p.trust<60);
 const concerns=issues.map(p=>btn('profile/'+(t.shirts.indexOf(p.id)+1),esc(p.name)+' 希望离队','link')).join('');
 const n=Object.keys(s.bids).filter(id=>liveBid(s,id)).length;
 const team='<div class="deskline">'+btn('go/staff','教练组　'+t.crew.filter(Boolean).length+' / 5 ↗','link')+
 (marketOpen(s)&&n?btn('go/market',n+' 人有竞争报价 ↗','link'):'<small>声望 '+t.reputation+'</small>')+'</div>';
 return team+(ongoing||concerns?card('需要跟进',ongoing+concerns):'');
}
