import {esc,btn} from './club-dialog.js';
import {dateLabel} from './calendar.js';
import {plans} from './life-game.js';
const clock=e=>dateLabel({season:e.year},e.day);
const names=(L,a)=>esc(L.people[a]?.name);
function effects(L,e){
 return e.effects.map(v=>'<span class="life-delta">'+names(L,v.a)+' × '+names(L,v.b)+'　'+esc(v.was)+' → '+esc(v.now)+'</span>').join('');
}
function story(L,e,history=false){
 const heading=e.prev?'<div class="life-cause">前情　'+esc(L.history[e.prev-1]?.title)+'</div>':e.contextText?'<div class="life-cause">'+esc(e.contextText)+'</div>':'';
 const lines=e.lines.map(l=>{
  const i=l.indexOf('：“');
  return i<0?'<p>'+esc(l)+'</p>':'<p class="life-quote"><b>'+esc(l.slice(0,i))+'</b>'+esc(l.slice(i+1))+'</p>';
 }).join('');
 return heading+lines+(history?'<p class="life-choice">你的决定　'+esc(e.answer)+'</p><p>'+esc(e.result)+'</p>'+effects(L,e)+(e.follow?'<p class="life-follow">'+(e.followDay!=null?dateLabel({season:e.year},e.followDay)+'　':'')+esc(e.follow)+'</p>':'')+'<details><summary>当时的其他选项</summary>'+e.choices.filter(x=>x!==e.answer).map(x=>'<p>'+esc(x)+'</p>').join('')+'</details>':'');
}
export function lifeLog(s){
 const L=s.life;
 return '<section class="life-log"><div class="line"><h3>执教手记 · '+(L?.history?.length||0)+' 件往事</h3>'+btn('exportLife','导出全部文案')+'</div>'+
 (L?.history.length?L.history.slice().reverse().map(e=>'<details><summary><small>第 '+e.year+' 季　'+clock(e)+'</small><strong>'+esc(e.title)+'</strong>　'+names(L,e.a)+' · '+names(L,e.b)+'</summary>'+story(L,e,true)+'</details>').join(''):'<p>推进日历时，球员和俱乐部会主动来找你。决定与结果会保存在这里。</p>')+'</section>';
}
export function alertBar(s){
 const L=s.life;if(!L||s.draft.active)return '';
 const list=plans(s);
 const bars=list.map(v=>'<div class="life-bar '+(v.final?'urgent':'')+'"><div><small>'+(v.out?'人员安排':v.final?'最后一次机会 · 尚未安排首发':'出场承诺 · 还剩 '+v.left+' 场有效比赛')+'</small><b>'+esc(v.name)+'　'+esc(v.message)+'</b></div>'+
 (v.can?btn('fulfil/'+v.id,'安排首发 · 替下'+esc(v.old),'primary'):'')+'</div>');
 for(const id of L.badges||[]){
  const e=L.history[id-1];bars.push('<div class="life-bar"><b>赛后核对　'+esc(e.follow)+'</b>'+btn('ackLife','知道了')+'</div>');
 }
 return bars.join('');
}
export function popup(s){
 const L=s.life;if(!L)return '';
 const e=L.note?L.history[L.note-1]:L.queue[0];if(!e)return '';
 const done=!!L.note;
 const details=e.k==='机会'?'以实际出场为准，首发和替补登场均可。联赛和杯赛都算，停赛和轮空顺延。仅进入名单不算。':e.k==='续约'?'举荐会立即送达董事会，能否续约还要双方同意。':e.k==='转会'?'递交请求会立即得到董事会答复。批准后球员在合同届满时离队。':'';
 return '<dialog id="life-scene" aria-labelledby="life-title"><article><div class="life-top"><small>'+clock(e)+'　·　'+(done?'处理结果':'需要你决定')+'</small><small>'+esc(e.role)+'　'+names(L,e.u)+'</small></div>'+
 '<h2 id="life-title">'+esc(e.title)+'</h2>'+
 (done?'<p class="life-choice">你的决定　'+esc(e.answer)+'</p><p>'+esc(e.result)+'</p>'+effects(L,e)+'<div class="life-buttons">'+btn('lifeOk',L.queue.length?'处理下一件事':'返回办公室','primary')+'</div>':
 story(L,e)+(details?'<p class="life-help">'+details+'</p>':'')+'<div class="life-buttons">'+e.choices.map((x,i)=>btn('lifeReply/'+e.id+'/'+i,'<i>0'+(i+1)+'</i>'+esc(x))).join('')+'</div>')+
 '</article></dialog>';
}
export function exportHistory(s){
 const L=s.life,all=L?.history||[];
 const lines=all.map(e=>['第'+e.year+'季　'+clock(e)+'　'+e.title,'参与人　'+e.actors.map(a=>L.people[a]?.name).join('、'),e.prev?'前情　'+L.history[e.prev-1]?.title:'',e.contextText,...e.lines,...e.choices.map((a,i)=>(i+1)+'　'+a),'决定　'+e.answer,'结果　'+e.result,...e.effects.map(v=>L.people[v.a].name+'与'+L.people[v.b].name+'　'+v.was+' → '+v.now),e.follow,(e.checks||[]).map(([d,g])=>dateLabel({season:e.year},d)+(g?' 已出场':' 未登场')).join('　')].filter(Boolean).join('\n'));
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+lines.join('\n\n')],{type:'text/plain;charset=utf-8'}));a.download='教练手记-第'+s.season+'季.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
}
