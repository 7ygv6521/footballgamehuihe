import {warm} from './fast.js';
import {currentWeek,recordResult,CLUBS,label} from './season.js';
import {read,change} from './save.js';
import {configureFixture,fixtureResult,planFrom} from './fixture.js';

export function mountCareerMatch(game){
 const q=new URLSearchParams(location.search);
 if(!q.has('fixture'))return;
 const slot=Number(q.get('slot')),token=q.get('token');
 if(![1,2,3].includes(slot)||!token){location.replace('./career.html');return}
 const s=read(slot),w=s&&currentWeek(s),f=w?.games.find(x=>x.id===q.get('fixture')&&!x.result&&x.away!==null);
 if(!f||s.matchToken!==token||!([f.home,f.away].includes(s.club))||Number(q.get('season'))!==s.season){
   location.replace('./career.html');return;
 }
 const back='./career.html?return='+slot;
 document.body?.classList?.add('career-match');
 game.state.isHumanCoached=true;
 const ids=configureFixture(game,s,w,f);
 try{warm(s,w,token)}catch{}
 const nav=document.querySelector('.app-nav'),info=document.createElement('strong');
 nav.prepend(info);
 const control=document.getElementById('discipline-0');
 if(control){
   control.disabled=true;
   const label=control.closest('label');
   if(label)label.hidden=true;
   const p=document.querySelector('#coaching-dialog p');
   if(p)p.textContent='生涯中，我方纪律由球员个人纪律和主教练威望共同决定。中场鼓励受双方关系和球员精神影响。阵容熟悉程度决定战术落实与跑位协调。';
 }
 const title=label(w)+' · '+CLUBS[s.club]+' 对 '+CLUBS[ids[1]];
 info.textContent=title;
 const restart=document.getElementById('restart-match');
 restart.textContent='返回办公室';restart.onclick=()=>location.assign(back);
 let failed=false;let last=planFrom(game,s,w),queue=Promise.resolve(),finalized=false;
 function capture(){
   if(finalized)return queue;
   const ended=game.state.phase==='end';
   const next=game.state.phase==='setup'?planFrom(game,s,w):{...last,
     formation:game.state.formationIndex,order:game.state.coachOrders[0],lane:game.state.focusLane[0]};
   if(!ended&&JSON.stringify(next)===JSON.stringify(last))return queue;
   const prev=last;last=next;
   if(ended)finalized=true;
   const result=ended?fixtureResult(game,ids,w,f):null;
   queue=queue.then(()=>change(live=>{
     if(!live||live.matchToken!==token||live.session!==s.session||live.season!==s.season||live.club!==s.club||currentWeek(live)?.games.find(x=>x.id===f.id)?.result!==null)return;
     const key=w.kind+'-'+w.round;
     const base=live.matchday?.key===key?live.matchday:{key,...structuredClone(live.plan)};
     const starters=base.starters.slice();
     next.starters.forEach((uid,i)=>{if(uid&&uid!==prev.starters[i])starters[i]=uid});
     live.matchday={key,...next,starters:new Set(starters).size===11?starters:next.starters};
     if(result){if(!recordResult(live,f.id,result))return null;live.warmToken=token;delete live.matchToken}
     return live;
   },slot,null,true)).then(saved=>{
     failed=false;if(!saved){clearInterval(watch);info.textContent=title+' · 此场次已失效，请返回办公室';return}
     if(ended){clearInterval(watch);info.textContent=title+' · 已结算';}
   }).catch(()=>{failed=true;finalized=false;last=prev;info.textContent=title+' · 存档失败，正在重试'});
   return queue;
 }
 const watch=setInterval(capture,200);
 document.addEventListener('click',capture);
 async function leave(e){e.stopImmediatePropagation();e.preventDefault();await capture();if(failed&&!confirm('还未保存本场，仍要返回吗？'))return;location.assign(back)}
 restart.addEventListener('click',leave,true);
 nav.querySelector('a')?.addEventListener('click',leave,true);
}
