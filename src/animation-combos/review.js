import {combos,excluded} from './data.js';
import {atomicDuration} from '../animation-atomic/clip-runtime.js';
import {sampleComboScene,drawComboScene} from './clip-compositor.js';

const BOARD='7b628885-9959-4b4b-935b-c28523465ea9';
const cards=document.querySelector('#cards'),status=document.querySelector('#cloud-status');
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const runtime=new Map(combos.map(c=>[c.id,{t:0,stamp:performance.now(),playing:true,branch:'good'}]));
const exactTrials=new Set(['K08','K09']);
const displayCombos=[...combos].sort((a,b)=>Number(exactTrials.has(b.id))-Number(exactTrials.has(a.id)));
let comments=[];

function activeSteps(combo,branch){
 const limit=branch==='bad'?combo.branches.bad.truncateTo:undefined;
 const steps=combo.steps.slice(0,limit).map(s=>({...s,actors:{...s.actors},ball:{...s.ball}}));
 if(branch==='bad'){
  const last=steps.at(-1),change=combo.branches.bad;
  last.name=change.label;
  if(change.ball)last.ball={...change.ball};
  if(change.lastAction)last.action=change.lastAction;
  if(change.lastOutcome)last.outcome=change.lastOutcome;
  if(change.lastFocus)last.focus=change.lastFocus;
 }
 for(const step of steps){step.clipFrom=step.action==='leadReceive'?.55:step.action==='oneTouch'?.32:0;step.seconds=atomicDuration(step.action,step.outcome)*(1-step.clipFrom);}
 return steps;
}
function total(steps){return steps.reduce((n,s)=>n+s.seconds,0);}
const sceneAt=sampleComboScene;
const draw=drawComboScene;
function beatLabel(step){
 const names={a:'9号',b:'11号',c:'7号',d:'4号',e:'6号',g:'门将'},actions={run:'跑动',turn:'转身',carry:'带球'};
 const parallel=Object.entries(step.performers||{}).map(([role,value])=>{
  const spec=typeof value==='string'?{action:value}:value;
  return `${names[role]||role}${(spec.start||0)>.05?'出脚后':'同时'}${actions[spec.action]||spec.action}`;
 });
 return `${escape(step.name)} · ${escape(step.action)}${parallel.length?`；${parallel.map(escape).join('、')}`:''}`;
}
function card(combo){
 const steps=activeSteps(combo,'good');
 return `<article class="card" id="combo-${combo.id}"><div class="card-head"><div class="id">${combo.id} · ${exactTrials.has(combo.id)?'基础动作原帧拼接试验':'旧编排，待按原帧重排'}</div><h2>${escape(combo.name)}</h2><p><strong class="rate">${escape(combo.rate)}</strong>　${escape(combo.basis)}</p><div class="trigger"><b>触发条件</b><span>${escape(combo.trigger)}</span></div></div><div class="stage"><canvas width="1280" height="680" aria-label="${escape(combo.name)}试播"></canvas></div><div class="controls"><button data-replay>↺ 重播</button><button data-pause>暂停</button><span class="spacer"></span><button data-branch="good" class="active">${escape(combo.branches.good.label)}</button><button data-branch="bad">${escape(combo.branches.bad.label)}</button></div><div class="timeline"><h3>已预先确定的结果 · <span data-beat>拍 1</span></h3><ol class="beats">${steps.map((step,i)=>`<li data-step="${i}" tabindex="0" role="button"><b>拍 ${i+1}</b><span>${beatLabel(step)}</span></li>`).join('')}</ol></div><div class="feedback"><h3>给 ${escape(combo.name)} 留言</h3><div class="hint">云端保存，可逐条删除。</div><div data-comments></div><form><textarea maxlength="4000" placeholder="直接写哪一拍、哪位球员或哪段球路需要改"></textarea><button type="submit">保存留言</button></form></div></article>`;
}
function renderTimeline(element,steps){element.querySelector('.beats').innerHTML=steps.map((step,i)=>`<li data-step="${i}" tabindex="0" role="button"><b>拍 ${i+1}</b><span>${beatLabel(step)}</span></li>`).join('');}
cards.innerHTML=displayCombos.map(card).join('');
document.querySelector('#excluded').innerHTML=excluded.map(x=>`<li><b>${escape(x.name)} · ${escape(x.rate)}</b><span>${escape(x.reason)}</span></li>`).join('');
const visible=new Set(combos.map(c=>c.id));
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{for(const entry of entries){const id=entry.target.id.slice(6),state=runtime.get(id);if(entry.isIntersecting){visible.add(id);if(state.playing)state.stamp=performance.now()-state.t*1000;}else visible.delete(id);}},{rootMargin:'160px'});for(const combo of combos)observer.observe(document.getElementById('combo-'+combo.id));}
let last=0;
function tick(now){if(now-last<1000/30){requestAnimationFrame(tick);return;}last=now;
 for(const combo of combos){if(!visible.has(combo.id))continue;const state=runtime.get(combo.id),steps=activeSteps(combo,state.branch),length=total(steps),element=document.getElementById('combo-'+combo.id);if(state.playing)state.t=((now-state.stamp)/1000)%(length+.5);const point=sceneAt(combo,steps,Math.min(state.t,length));draw(combo,steps,Math.min(state.t,length),element.querySelector('canvas'));element.querySelector('[data-beat]').textContent=`拍 ${point.index+1}：${point.beat.name}`;element.querySelectorAll('[data-step]').forEach((item,i)=>item.classList.toggle('active',i===point.index));}
 requestAnimationFrame(tick);
}requestAnimationFrame(tick);
cards.addEventListener('click',async event=>{const target=event.target.closest('button,[data-step]');if(!target)return;const el=target.closest('.card'),combo=combos.find(c=>'combo-'+c.id===el?.id),state=combo&&runtime.get(combo.id);if(!state)return;
 if(target.hasAttribute('data-delete')){if(!window.confirm('删除这条云端留言？'))return;target.disabled=true;try{const result=await fetch('/api/animation-review',{method:'DELETE',headers:{'Content-Type':'application/json'},body:JSON.stringify({board:BOARD,id:target.dataset.delete})});if(!result.ok)throw Error();comments=comments.filter(x=>x.id!==target.dataset.delete);showComments();status.textContent='留言已删除';}catch{status.textContent='删除失败';target.disabled=false;}return;}
 if(target.hasAttribute('data-step')){const index=Number(target.dataset.step),steps=activeSteps(combo,state.branch);state.t=steps.slice(0,index).reduce((n,s)=>n+s.seconds,0)+steps[index].seconds*.5;state.playing=false;el.querySelector('[data-pause]').textContent='继续';return;}
 if(target.hasAttribute('data-branch')){state.branch=target.dataset.branch;el.querySelectorAll('[data-branch]').forEach(b=>b.classList.toggle('active',b===target));renderTimeline(el,activeSteps(combo,state.branch));state.t=0;state.stamp=performance.now();state.playing=true;el.querySelector('[data-pause]').textContent='暂停';}
 if(target.hasAttribute('data-replay')){state.t=0;state.stamp=performance.now();state.playing=true;el.querySelector('[data-pause]').textContent='暂停';}
 if(target.hasAttribute('data-pause')){state.playing=!state.playing;if(state.playing)state.stamp=performance.now()-state.t*1000;target.textContent=state.playing?'暂停':'继续';}
});
function showComments(){for(const combo of combos){const slot=document.querySelector(`#combo-${combo.id} [data-comments]`),items=comments.filter(x=>x.sceneId===combo.id);slot.innerHTML=items.length?items.map(x=>`<div class="comment"><p>${escape(x.body)}</p><small>${escape(new Date(x.createdAt).toLocaleString('zh-CN'))}</small><button type="button" data-delete="${escape(x.id)}">删除</button></div>`).join(''):'<p class="hint">还没有留言。</p>';}}
async function loadComments(){try{const r=await fetch(`/api/animation-review?board=${BOARD}`,{cache:'no-store'}),data=await r.json();if(!r.ok)throw Error();comments=data.comments||[];status.textContent='云端留言已同步';showComments();}catch{status.textContent='云端留言暂不可读取';showComments();}}
cards.addEventListener('submit',async event=>{event.preventDefault();const form=event.target,id=form.closest('.card').id.slice(6),area=form.querySelector('textarea'),body=area.value.trim(),button=form.querySelector('button');if(!body)return;button.disabled=true;try{const r=await fetch('/api/animation-review',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({board:BOARD,sceneId:id,body})}),data=await r.json();if(!r.ok)throw Error();comments.push(data.comment);area.value='';status.textContent='留言已保存';showComments();}catch{status.textContent='保存失败，内容仍在输入框';}finally{button.disabled=false;}});
document.querySelector('#export').addEventListener('click',()=>{const body=['# 足球动作组合试播留言','',...combos.flatMap(c=>[`## ${c.id} ${c.name}`,...comments.filter(x=>x.sceneId===c.id).map(x=>`- ${x.createdAt} ${x.body.replace(/\n/g,' ')}`),''])].join('\n'),url=URL.createObjectURL(new Blob([body],{type:'text/markdown;charset=utf-8'})),link=document.createElement('a');link.href=url;link.download='足球动作组合-留言.md';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
loadComments();
export {activeSteps,sceneAt};
