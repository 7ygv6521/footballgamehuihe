import {warm} from './fast.js';
import {currentWeek,recordResult,CLUBS,label} from './season.js';
import {read,change} from './save.js';
import {configureFixture,fixtureResult,planFrom} from './fixture.js';
import {cohesionMeta} from './progression.js';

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
 }
 for(const lockId of ['familiarity-0','familiarity-1','discipline-1']){
   const el=document.getElementById(lockId);
   if(el)el.disabled=true;
 }
 const coachDlgP=document.querySelector('#coaching-dialog p');
 if(coachDlgP){
   const myCoh=game.state.careerCohesion?.[0];
   coachDlgP.textContent='生涯中，双方熟悉程度由球队「阵容战术磨合度」实时驱动'+(myCoh?'（本场我方 '+myCoh.effective+'% · '+myCoh.tierLabel+' · 战术落实 '+myCoh.implPct+'%）':'')+'。我方纪律由球员个人纪律和主教练威望共同决定。';
 }
 const title=label(w)+' · '+CLUBS[s.club]+' 对 '+CLUBS[ids[1]];
 info.textContent=title;
 const restart=document.getElementById('restart-match');
 restart.textContent='返回办公室';restart.onclick=()=>location.assign(back);
 function showGrowthDigest(live){
   const g=live?.lastGrowth;
   if(!g||g.fixtureId!==f.id)return;
   const box=document.getElementById('coaching-review');
   if(!box)return;
   box.hidden=false;
   if(box.querySelector('.career-growth-digest'))return;
   const wrap=document.createElement('div');
   wrap.className='career-growth-digest';
   if(g.top?.length){
     const p1=document.createElement('p');
     p1.textContent='实战成长：'+g.top.map(x=>(x.num?x.num+'号 ':'')+x.name+' +'+x.gain+'%（'+(x.broke?'★突破·'+x.detail:x.xp+'%')+'）').join(' · ');
     wrap.append(p1);
   }
   if(g.cohesion){
     const cm=cohesionMeta(g.cohesion.after);
     const p2=document.createElement('p');
     p2.textContent='阵容磨合：'+g.cohesion.before+'% → '+g.cohesion.after+'%（'+(g.cohesion.delta>=0?'+':'')+g.cohesion.delta+'% · '+cm.tierLabel+' · 战术落实 '+cm.implPct+'%）';
     wrap.append(p2);
   }
   if(g.breaks?.length){
     const p3=document.createElement('p');
     p3.style.color='#f5d57d';
     p3.style.fontWeight='700';
     p3.textContent='🎉 满 100% 突破：'+g.breaks.map(x=>(x.num?x.num+'号 ':'')+x.name+'（'+x.detail+'）').join('、');
     wrap.append(p3);
   }
   box.append(wrap);
 }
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
     if(ended){clearInterval(watch);info.textContent=title+' · 已结算';setTimeout(()=>showGrowthDigest(saved),400);}
   }).catch(()=>{failed=true;finalized=false;last=prev;info.textContent=title+' · 存档失败，正在重试'});
   return queue;
 }
 const watch=setInterval(capture,200);
 document.addEventListener('click',capture);
 async function leave(e){e.stopImmediatePropagation();e.preventDefault();await capture();if(failed&&!confirm('还未保存本场，仍要返回吗？'))return;location.assign(back)}
 restart.addEventListener('click',leave,true);
 nav.querySelector('a')?.addEventListener('click',leave,true);
}
