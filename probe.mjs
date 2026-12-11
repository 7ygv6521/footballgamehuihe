// Diagnostic observer. Measures the final continuous quiet-ball stretch of an action.
export function observe(game, seed) {
 const st=game.state, hits=[], seen={eligible:0, formation:0};let active=null;
 function frame(dt) {
  const e=st.event;
  if(e!==active?.e){
   if(active?.eligible){
    seen.eligible++;
    if(active.best>=.25)hits.push({round:active.round,slot:active.slot,type:active.e.type,outcome:active.e.result.outcome,
     seconds:+active.best.toFixed(2),movers:[...active.example],handoff:!!active.e.flowHandoff,gridPickup:!!active.e.gridPickup,collection:!!active.e.v437Collection,
     aerial:!!active.e.result.aerial,peak:active.peak,main:active.owner.side+'-'+active.owner.num,actor:active.e.actor?.side+'-'+active.e.actor?.num});
   }
   active=null;
   if(!e)return;
   if(e.v513FormationReset)seen.formation++;
   const owner=e.v437Collection?.owner||e.gridPickup?.owner||e.motion?.owner;
   active={e,owner,round:st.round,slot:e.actionSlot??st.actionsInRound+1,best:0,run:0,ids:new Set(),example:[],peak:0,
    eligible:!!owner&&!e.v434Preparation&&!e.v513FormationReset&&!e.result?.restart&&!e.rules?.verdict&&!['out','goal','wide','high'].includes(e.result?.outcome)&&!e.v445Static,
    ball:null,prev:new Map()};
  }
  const a=active;
  if(!a?.eligible)return;
  const ball=[st.ball.x,st.ball.y,st.ballZ||0];const all=game.teams.flat();const moving=[];
  for(const p of all){
   const prev=a.prev.get(p);
   if(prev&&Math.hypot(p.x-prev[0],p.y-prev[1])>dt*.6)moving.push(p);
   a.prev.set(p,[p.x,p.y]);
  }
  const settled=a.ball&&dt>0&&dt<=.15&&e.elapsed>=Math.max(e.impactTime||0,e.v437Collection?.touchAt||0,e.gridPickup?.time||0)
    &&ball[2]<.12&&Math.hypot(...ball.map((v,i)=>v-a.ball[i]))<=dt*.6&&!moving.includes(a.owner);
  a.ball=ball;
  if(!settled){a.run=0;a.best=0;a.ids.clear();a.example=[];a.peak=0;return}
  if(moving.length>=1&&moving.length<=3){
   a.run+=dt;moving.forEach(p=>a.ids.add(p.side+'-'+p.num));a.peak=Math.max(a.peak,moving.length);
   if(a.run>a.best){a.best=a.run;a.example=[...a.ids]}
  }else{a.run=0;a.ids.clear()}
 }
 return {frame,report:()=>({seed,...seen,hits:hits.sort((a,b)=>b.seconds-a.seconds)})};
}