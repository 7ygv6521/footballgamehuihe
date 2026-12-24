import {events,fmt,initCoach} from './honours.js';
import {CLUBS} from './season.js';
const names={prestige:'威望',motivation:'激励'};
const past={"podium":"联赛前三","champ":"登顶","final":"决赛之约","cup":"捧杯","double":"双冠王","retain":"卫冕","dynasty":"王朝","unbeaten":"不败之师","perfect":"全胜神话","dark":"黑马奇迹","giant":"巨人杀手","cleanCup":"一球不失","goals":"摧城拔寨","wall":"铜墙铁壁","home":"主场堡垒","away":"客场之王","margin":"一骑绝尘","rivals":"巅峰对决","defendCup":"杯赛卫冕","both":"双冠王朝","strong":"常胜之师","streak":"势如破竹","fort":"固若金汤","gold":"攻守兼备","road":"从头赢到尾"};
const escape=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export function showManager(panel,s,busy,note){
 const c=s?.manager||initCoach();
 const old=panel.querySelector('details');
 const pending=c.awards.filter(a=>a.amount&&!a.choice);
 const effects=((c.motivation-30)/5).toFixed(1);
 function row(entry){
  const a=entry.first&&c.awards.find(x=>x.id===entry.id&&x.season===entry.season);
  const title=events[entry.id]?.[0]||past[entry.id]||'历史荣誉';
  let reward='';
  if(a&&a.amount){
   if(a.choice)reward='<span class="gain">'+names[a.choice]+' +'+fmt(a.amount)+'</span>';
   else reward='<div>'+Object.entries(names).map(([key,name])=>{
    const full=c[key]+a.amount>100;
    return '<button class="primary" data-award="'+escape(entry.id)+'" data-trait="'+key+'" '+(full||busy?'disabled':'')+'>'+name+(full?' 超出上限':' +'+fmt(a.amount))+'</button>';
   }).join('')+'</div>';
  }
  return '<div class="honour"><div><strong>'+escape(title)+'</strong><small>'+
   escape(entry.detail||(entry.legacy?'旧版履历':''))+'</small></div>'+reward+'</div>';
 }
 const years=new Set([s?.season,...c.journal.map(e=>e.season),...(s?.history||[]).map(h=>h.season)]);
 const timeline=s?[...years].sort((a,b)=>b-a).map(year=>{
  const items=c.journal.filter(e=>e.season===year).reverse();
  const rank=s.history.find(h=>h.season===year)?.rank;
  const start=year===1?'<small>签约执教'+CLUBS[s.club]+'</small>':'';
  return '<div class="career-year">第 '+Number(year)+' 赛季 · '+CLUBS[s.club]+(rank?' · 联赛第 '+Number(rank)+' 名':'')+'</div>'+
   items.map(row).join('')+start;
 }).join(''):'<p>签约后，这里会留下你的执教经历。</p>';
 const open=old?.open||pending.length>Number(old?.dataset.pending||0);
 panel.innerHTML='<div class="traits"><div>威望 <b>'+fmt(c.prestige)+'</b><small>个人纪律 +'+((c.prestige-30)/50).toFixed(2)+' 档</small></div>'+
  '<div>激励 <b>'+fmt(c.motivation)+'</b><small>状态上升概率相对 +'+effects+'%，下降概率相对 −'+effects+'%</small></div></div>'+
  '<p id="award-note" role="status"></p><details data-pending="'+pending.length+'" '+(open?'open':'')+'><summary>主教练履历'+
  (pending.length?'　<span class="ready">'+pending.length+' 笔成长待选择</span>':'')+'</summary>'+
  '<p class="muted">首次赢得荣誉或经历重要转折，可任选威望或激励。点击即保存，不能改选。以后再发生，只记入履历。</p>'+
  timeline+'</details>';
 panel.querySelector('#award-note').textContent=note||'';
}
