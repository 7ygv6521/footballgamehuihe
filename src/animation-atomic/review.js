import {actionBeats} from './atomic-actions.js';
import {NEW_SCENES,isNewAction,newActionBeats} from './basic-scenes.js';
import {COMPLETION_SCENES,isCompletionAction,completionBeats} from './completion-scenes.js';
import {HIGHLIGHT_SCENES,isHighlightAction,highlightBeats} from './highlight-scenes.js';
import {legacyDuration,drawLegacyFigure} from './legacy-basic.js';
import {FIGURE_RADIUS} from './player-figure.js';
import {project,drawProjectedPitch} from './pitch-camera.js';
import {directionChoices,applyDirectionVariant} from './direction-variants.js';
import {atomicDuration,sampleAtomicClip} from './clip-runtime.js';
import {drawAtomicFigure,drawKickCue,drawSlideTrail,drawPitchDepth,drawKeeperImpact} from './clip-renderer.js';

const BOARD='e4d14dc0-8e16-40fa-9540-8a1663b85eaa',view=[
 {id:'1',name:'带球推进',action:'carry',duration:legacyDuration('carry'),description:'沿用已做好的 carryFrame：连续轻推、追球、再触球。',outcomes:[['kept','完成推进']]},
 {id:'2',name:'无球跑动',action:'run',duration:legacyDuration('run'),description:'沿用 runFrame：启动、加速、跑动、停步。',outcomes:[['kept','完成跑动']]},
 {id:'3',name:'传球',action:'pass',duration:legacyDuration('pass'),description:'复用原有传球路线，以共用出脚身体动作完成准备、触球、随势；球从人物下缘离开。',outcomes:[['kept','传球到位'],['intercepted','传球被截'],['misplaced','传球传偏']]},
 {id:'4',name:'接球停球',action:'receive',duration:legacyDuration('receive'),description:'沿用 receiveFrame：迎球、缓冲、转身、顺势领走。',outcomes:[['kept','接球成功']]},
 {id:'5',name:'射门',action:'shoot',duration:legacyDuration('shoot'),description:'沿用射门轨迹与 1.00 秒触球点，身体发力改为连续采样；球在触球瞬间从下缘飞出。',outcomes:[['goal','进球'],['wide','偏出'],['high','打高'],['saved','被扑救'],['blocked','被封堵']]},
 {id:'6',name:'逼抢靠近',action:'press',duration:legacyDuration('press'),description:'示范版：防守者快速接近并封线；不触球，不替下一次决策安排带球离开。四拍分镜与画面共用时间点。',outcomes:[['kept','逼抢到位']]},
 {id:'7',name:'抢断夺球',action:'tackle',duration:legacyDuration('tackle'),description:'沿用旧预览的快速接触节奏：谁先碰到球，谁立即带离。',outcomes:[['kept','抢断夺球'],['loose','捅成松球'],['miss','抢断失败']]},
 {id:'8',name:'变向过人',action:'feint',duration:legacyDuration('feint'),description:'成功分支沿用最终版 dodgeFrame 的上下晃动和带球离开；失败按既定结果演出。',outcomes:[['kept','摆脱成功'],['lost','被识破']]},
 {id:'C01',name:'彩虹过人',action:'rainbow',duration:2.15,description:'成功：挑高、绕人、落地停球；失败：防守者跳起头球解围。进攻者绕人跑动，不跳起。',outcomes:[['kept','成功：绕人停球'],['lost','失败：头球解围']]},
 ...NEW_SCENES,
 ...COMPLETION_SCENES,
 ...HIGHLIGHT_SCENES,
];
const TRIGGERS={
 '1':'预置结果是持球者带球移动，球随其多次轻推到达已定落点。',
 '2':'本行动槽球员有合法的无球跑位终点；包括前插、回接、拉边和回追。',
 '3':{kept:'本次地面传球已判定准确且接应者控制。',intercepted:'传球已判定经过合法拦截者并被其碰到。',misplaced:'本次传球已判定偏离目标落点，无队友在落点直接控制。'},
 '4':'来球到接球者所在位置，且预置结果是接稳；后续是否领走由已定动作决定。',
 '5':{goal:'本次射门已判定进球。',wide:'本次射门已判定从球门侧面偏出。',high:'本次射门已判定高出横梁。',saved:'本次射门已判定门将扑到。',blocked:'本次射门已判定由门前外场球员封堵。'},
 '6':'对方持球且本方球员选择接近施压，预置终点形成封线；本动作不包含抢断。',
 '7':{kept:'本次主动抢断已判定成功，抢断者取得控制并带离。',loose:'本次主动抢断已判定碰到球，但球弹到无人位置。',miss:'本次主动抢断已判定失败，原控球者继续带球。'},
 '8':{kept:'持球者已选变向过人，预置结果是绕开防守并保持控球。',lost:'持球者已选变向过人，预置结果是防守者识破并夺球。'},
 C01:{kept:'持球者正前方有防守者，已预定挑球绕过并重新控制。',lost:'持球者尝试彩虹过人，已预定防守者先顶到球并解围。'},
 '9':{accurate:'本次已选择高球传球，预定落点有接应者且传球到位。',misplaced:'本次高球传球已预定偏离目标落点。'},
 '10':{accurate:'边路持球者选择向禁区传中，预定落点有进攻接应者。',misplaced:'边路传中已预定传偏或传过目标接应区。'},
 '11':{far:'防守者选择大脚解围，球沿已定球路离开危险区域。',out:'防守者选择大脚解围，预置球路最终越过边线。'},
 '12':{control:'地滚球实际经过防守者所在格，预置结果为碰球后控制。',rebound:'地滚球实际经过防守者所在格，预置结果为触球弹开。',miss:'防守者尝试迎球，但预置结果是未碰到。'},
 '13':{blocked:'射门球路经过封堵者合法接触位置，预置结果为挡出。',miss:'封堵者尝试移动但未接触实际射门球路。'},
 '14':{blue:'球在无人格成为松球，预置结果是蓝方先碰到并控制。',red:'球在无人格成为松球，预置结果是红方先碰到并控制。'},
 '15':{controlled:'高球下落到接应者可触及处，预置结果是接稳。',miss:'高球经过接应者附近，预置结果是未接稳。'},
 '16':{attack:'攻守双方都有合法争顶资格，预置结果是进攻者先顶到。',defend:'攻守双方都有合法争顶资格，预置结果是防守者先顶到。',miss:'双方尝试争顶，但预置结果是都未触球。'},
 '17':{win:'防守者选择滑铲，预置结果是碰球并取得控制。',loose:'防守者选择滑铲，预置结果是碰球后形成松球。',miss:'防守者选择滑铲，预置结果是未触球。'},
 '18':{shot:'空中来球尚未落地，射手已预定凌空触球射门。',miss:'空中来球尚未落地，射手尝试凌空但预置结果是踢空。'},
};
function triggerFor(d,outcome){const value=d.triggers||TRIGGERS[d.id];return typeof value==='string'?value:value?.[outcome]||'以比赛预先计算的本次结果为准。';}
const state=new Map(),cards=document.querySelector('#cards'),status=document.querySelector('#cloud-status');let comments=[];
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function directionButtons(d,outcome,current){return directionChoices(d.action,outcome).map(([key,label])=>`<button type="button" data-dir="${key}" class="${key===current?'active':''}" title="${label}">${label}</button>`).join('');}
function card(d){return `<article class="card" id="action-${d.id}"><div class="card-head"><div class="id">${['C01','A01','J01'].includes(d.id)?d.id+' · 精彩个人':'动作 '+d.id+' · 基础动画'}</div><h2>${d.name}</h2><p>${d.description}</p><div class="trigger"><b>触发条件</b><span data-trigger>${escape(triggerFor(d,d.outcomes[0][0]))}</span></div></div><div class="stage"><canvas width="1280" height="680" aria-label="${d.name}动画"></canvas><div class="stage-note">预置结果：<span data-result>${d.outcomes[0][1]}</span> · <span data-second>0.00</span> 秒 · <span data-current-beat>拍 1</span></div></div><div class="controls"><button data-replay>↺ 重播</button><button data-pause>暂停</button><span class="spacer"></span>${d.outcomes.map(([key,label],i)=>`<button data-outcome="${key}" class="${i?'':'active'}">${label}</button>`).join('')}</div><div class="direction-controls"><b>方向试播</b><div data-direction-controls>${directionButtons(d,d.outcomes[0][0],directionChoices(d.action,d.outcomes[0][0])[0][0])}</div></div><div class="timeline"><h3 data-story-title>成功分支 · 四拍分镜</h3><ol class="beats" data-beats></ol></div><div class="feedback"><h3>给 ${d.name} 留言</h3><div class="hint">与之前的动画评审共用云端留言板，可导出；每条留言可以单独删除。</div><div data-comments></div><form><textarea maxlength="4000" placeholder="例如：挑球后球太高；晃动没有带动头部…"></textarea><button type="submit">保存留言</button></form></div></article>`;}
cards.innerHTML=view.map(card).join('');
for(const d of view)state.set(d.id,{t:0,started:performance.now(),playing:true,outcome:d.outcomes[0][0],direction:directionChoices(d.action,d.outcomes[0][0])[0][0]});
const beatsFor=(d,outcome)=>isHighlightAction(d.action)?highlightBeats(d.action,outcome):isCompletionAction(d.action)?completionBeats(d.action,outcome):isNewAction(d.action)?newActionBeats(d.action,outcome):actionBeats(d.action,outcome);
function renderBeats(card,d,outcome){const beats=beatsFor(d,outcome);card.querySelector('[data-story-title]').textContent=`${d.outcomes.find(x=>x[0]===outcome)?.[1]||'预置结果'} · ${beats.length} 拍分镜（点击可定格）`;card.querySelector('[data-beats]').innerHTML=beats.map((b,i)=>`<li data-beat-index="${i}" tabindex="0" role="button" aria-label="定格到第${i+1}拍"><b>拍 ${i+1} · ${escape(b.atom)}</b><span>球[${escape(b.ball)}]，人{${escape(b.people)}}；结束=${escape(b.end)}</span></li>`).join('');}
for(const d of view)renderBeats(document.getElementById('action-'+d.id),d,d.outcomes[0][0]);
const visible=new Set(view.map(d=>d.id));
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{for(const entry of entries){const id=entry.target.id.slice(7),s=state.get(id);if(entry.isIntersecting){visible.add(id);if(s?.playing)s.started=performance.now()-s.t*1000;}else visible.delete(id);}},{rootMargin:'160px'});for(const d of view)observer.observe(document.getElementById('action-'+d.id));}
function pitch(ctx){drawProjectedPitch(ctx);}
function clipDuration(d,outcome){return atomicDuration(d.action,outcome);}
function sample(d,t,outcome,direction){return sampleAtomicClip(d.action,outcome,t/clipDuration(d,outcome),direction);}
function draw(d,canvas,t,outcome,direction){const ctx=canvas.getContext('2d'),s=sample(d,t,outcome,direction);ctx.setTransform(2,0,0,2,0,0);pitch(ctx);
 if(s.legacy){const figures=s.actors.map(actor=>({point:actor,actor}));drawPitchDepth(ctx,figures,s.ball,({actor:a})=>{const p=project(a.x,a.y);drawLegacyFigure(ctx,p.x,p.y,FIGURE_RADIUS*p.s,a.pose,a.dir,a.num,a.color,a.faceScale,a.keeperHands);},d.action==='carry'?figures[0]:null);}
 else {
 if(d.action==='shoot'){
  const guide=applyDirectionVariant({legacy:true,actors:[],ball:{x:80,y:34}},'shoot',outcome,direction);
  const end=applyDirectionVariant({legacy:true,actors:[],ball:{x:105,y:outcome==='goal'?34:17}},'shoot',outcome,direction);
  const a=project(guide.ball.x,guide.ball.y),b=project(end.ball.x,end.ball.y);
  ctx.strokeStyle='#fff4a877';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
 }
 drawSlideTrail(ctx,s.slideTrail);
 const people=[...(s.extras||[]).map(x=>({p:x.point,pose:x.pose,side:x.side,num:x.num,direction:x.direction||{x:1,y:0}}))];
 if(s.defender)people.push({p:s.defender,pose:s.defenderPose,side:1,num:d.action==='shoot'?1:4,direction:s.defenderDirection||{x:d.action==='shoot'?-1:-.6,y:0},goalkeeper:d.action==='shoot',sliding:s.slideDefender});
 if(s.actor)people.push({p:s.actor,pose:s.actorPose,side:0,num:s.actorGoalkeeper?1:9,direction:s.target||{x:1,y:0},goalkeeper:s.actorGoalkeeper,keeperHands:s.actorHands,keeperMotion:s.keeperMotion});
 const figures=people.map(person=>({...person,point:person.p}));
 drawPitchDepth(ctx,figures,s.ball,person=>drawAtomicFigure(ctx,person.p,person.pose,person.side,person.num,person.direction,person.goalkeeper,person.sliding,person.keeperHands,person.keeperMotion),d.action==='carry'?figures.find(person=>person.side===0):null);
 }
 drawKickCue(ctx,s.kickCue);
 drawKeeperImpact(ctx,s.keeperMotion);
 ctx.fillStyle='#071e1bce';ctx.fillRect(16,306,390,23);ctx.fillStyle='#fff';ctx.font='700 11px system-ui';ctx.fillText(s.label||`预先结算：${s.ballOwner==='defender'?'对手控制':'原控球者或射门结果已确定'}`,25,322);
}
let lastFrame=0;
function frame(now){if(now-lastFrame<1000/30){requestAnimationFrame(frame);return;}lastFrame=now;for(const d of view){if(!visible.has(d.id))continue;const s=state.get(d.id),card=document.getElementById('action-'+d.id),duration=clipDuration(d,s.outcome);if(s.playing)s.t=Math.min(((now-s.started)/1000)%(duration+.22),duration);draw(d,card.querySelector('canvas'),s.t,s.outcome,s.direction);card.querySelector('[data-second]').textContent=s.t.toFixed(2);const beats=beatsFor(d,s.outcome),q=s.t/duration,found=beats.findIndex(b=>q<b.until),beat=found<0?beats.length-1:found;card.querySelector('[data-current-beat]').textContent=`拍 ${beat+1} · ${beats[beat].atom}`;card.querySelectorAll('.beats li').forEach((el,i)=>el.classList.toggle('active',i===beat));}requestAnimationFrame(frame);}requestAnimationFrame(frame);
function seekBeat(row){const card=row.closest('.card'),d=view.find(item=>'action-'+item.id===card?.id),s=d&&state.get(d.id);if(!s)return;const beats=beatsFor(d,s.outcome),i=Number(row.dataset.beatIndex),from=i?beats[i-1].until:0;s.t=(from+beats[i].until)/2*clipDuration(d,s.outcome);s.playing=false;card.querySelector('[data-pause]').textContent='继续';}
cards.addEventListener('click',event=>{const row=event.target.closest('[data-beat-index]');if(row)seekBeat(row);});
cards.addEventListener('keydown',event=>{const row=event.target.closest('[data-beat-index]');if(row&&(event.key==='Enter'||event.key===' ')){event.preventDefault();seekBeat(row);}});
cards.addEventListener('click',async event=>{const button=event.target.closest('button');if(!button)return;const card=button.closest('.card'),d=view.find(x=>'action-'+x.id===card?.id),s=d&&state.get(d.id);if(!s)return;
 if(button.hasAttribute('data-delete')){
  const id=button.dataset.delete;
  if(!window.confirm('删除这条云端留言？删除后无法恢复。'))return;
  button.disabled=true;
  try{const r=await fetch('/api/animation-review',{method:'DELETE',headers:{'Content-Type':'application/json'},body:JSON.stringify({board:BOARD,id})}),data=await r.json();if(!r.ok)throw Error(data.error);comments=comments.filter(c=>c.id!==id);showComments();status.textContent='留言已从云端删除';}
  catch{button.disabled=false;status.textContent='删除失败，留言仍在云端';}
  return;
 }
 if(button.hasAttribute('data-dir')){s.direction=button.dataset.dir;s.started=performance.now();s.t=0;s.playing=true;card.querySelectorAll('[data-dir]').forEach(b=>b.classList.toggle('active',b===button));return;}
 if(button.hasAttribute('data-replay')){s.started=performance.now();s.t=0;s.playing=true;card.querySelector('[data-pause]').textContent='暂停';}
 if(button.hasAttribute('data-pause')){s.playing=!s.playing;if(s.playing)s.started=performance.now()-s.t*1000;button.textContent=s.playing?'暂停':'继续';}
 if(button.hasAttribute('data-outcome')){s.outcome=button.dataset.outcome;s.started=performance.now();s.t=0;s.playing=true;card.querySelectorAll('[data-outcome]').forEach(b=>b.classList.toggle('active',b===button));card.querySelector('[data-result]').textContent=button.textContent;card.querySelector('[data-trigger]').textContent=triggerFor(d,s.outcome);const options=directionChoices(d.action,s.outcome);if(!options.some(([key])=>key===s.direction))s.direction=options[0][0];card.querySelector('[data-direction-controls]').innerHTML=directionButtons(d,s.outcome,s.direction);renderBeats(card,d,s.outcome);}
});
function showComments(){for(const d of view){const slot=document.querySelector(`#action-${d.id} [data-comments]`),items=comments.filter(c=>c.sceneId===d.id);slot.innerHTML=items.length?items.map(c=>`<div class="comment"><p>${escape(c.body)}</p><small>${escape(new Date(c.createdAt).toLocaleString('zh-CN'))}</small><button type="button" data-delete="${escape(c.id)}" aria-label="删除这条留言">删除</button></div>`).join(''):'<p class="hint">还没有留言。</p>';}}
async function loadComments(){try{const r=await fetch(`/api/animation-review?board=${BOARD}`,{cache:'no-store'}),data=await r.json();if(!r.ok)throw Error(data.error);comments=data.comments||[];status.textContent='云端留言已同步';showComments();}catch(error){status.textContent='云端留言暂不可读取';showComments();}}
cards.addEventListener('submit',async event=>{event.preventDefault();const form=event.target,card=form.closest('.card'),id=card.id.slice(7),textarea=form.querySelector('textarea'),body=textarea.value.trim(),button=form.querySelector('button');if(!body)return;button.disabled=true;try{const r=await fetch('/api/animation-review',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({board:BOARD,sceneId:id,body})}),data=await r.json();if(!r.ok)throw Error(data.error);comments.push(data.comment);textarea.value='';status.textContent='留言已保存到云端';showComments();}catch(error){status.textContent='保存失败，内容仍在输入框';}finally{button.disabled=false;}});
document.querySelector('#export').addEventListener('click',()=>{const text=['# 原子与单人动作 · 试播留言','',...view.flatMap(d=>[`## ${d.id} ${d.name}`,...comments.filter(c=>c.sceneId===d.id).map(c=>`- ${c.createdAt} ${c.body.replace(/\n/g,' ')}`),''])].join('\n'),blob=new Blob([text],{type:'text/markdown;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='足球动画前两层-留言.md';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
loadComments();
