import {currentWeek,recordResult,CLUBS,label} from './season.js';
import {read,change} from './save.js';
import {configureFixture,fixtureResult,planFrom} from './fixture.js';

export function mountCareerMatch(game){
 const q=new URLSearchParams(location.search);
 if(!q.has('fixture'))return;
 const s=read(),w=s&&currentWeek(s),f=w?.games.find(x=>x.id===q.get('fixture')&&!x.result&&x.away!==null);
 if(!f||!([f.home,f.away].includes(s.club))||Number(q.get('season'))!==s.season){
   location.replace('./career.html');return;
 }
 const ids=configureFixture(game,s,w,f);
 const nav=document.querySelector('.app-nav'),info=document.createElement('strong');
 nav.prepend(info);
 const title=label(w)+' · '+CLUBS[s.club]+' 对 '+CLUBS[ids[1]];
 info.textContent=title;
 const restart=document.getElementById('restart-match');
 restart.textContent='返回赛季';restart.onclick=()=>location.assign('./career.html');
 let last=planFrom(game,s,w),saving=false,watch;
 async function tick(){
   if(saving)return;
   const ended=game.state.phase==='end';
   const next=game.state.phase==='setup'?planFrom(game,s,w):null;
   if(!ended&&(!next||JSON.stringify(next)===JSON.stringify(last)))return;
   saving=true;
   try{
     const result=ended?fixtureResult(game,ids,w,f):null;
     await change(live=>{
       if(!live||live.season!==s.season||live.club!==s.club||currentWeek(live)?.games.find(x=>x.id===f.id)?.result!==null)return;
       if(result)recordResult(live,f.id,result);
       if(next){
         const starters=live.plan.starters.slice();
         next.starters.forEach((n,i)=>{if(n!==last.starters[i])starters[i]=n});
         live.plan={...next,starters:new Set(starters).size===11?starters:next.starters};
       }
       return live;
     });
     if(next)last=next;
     if(ended){clearInterval(watch);info.textContent=title+' · 已结算';}
   }catch(e){info.textContent=title+' · 存档失败，正在重试'}
   finally{saving=false}
 }
 watch=setInterval(tick,200);
 // Save immediately after a setup click, including a last change just before kick-off.
 document.addEventListener('click',()=>{void tick()});
 restart.addEventListener('click',async e=>{e.stopImmediatePropagation();e.preventDefault();await tick();location.assign('./career.html')},true);
}
