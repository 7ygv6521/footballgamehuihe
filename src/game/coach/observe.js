// Bounded, serializable observations of already settled plays. Live and worker
// planning share this memory. Neither polls the ball nor reads future events.
const lanes=['left','center','right'];
export function channel(y,side){
 const relative=side===0?y:80.3636363636364-y;
 return lanes[relative<26.78788?0:relative>53.57576?2:1];
}
export function observe(state,a){
 if(!state.touchline || !['carry','pass','shoot'].includes(a.action)||!a.start)return;
 const x=a.start.x,side=a.side,depth=side?116.05263-x:x;
 const q=state.touchline.recent;
 const shot=(a.eventFacts||[]).some(f=>f.key==='shots'&&f.count>0);
 const loss=['intercept','tackled','offside','out'].includes(a.result.outcome);
 const high=depth>=77.36;
 const row={round:a.round,side,lane:channel(a.start.y,side),number:a.actorProfile.number,
  // Retain the location and outcome of finished attempts for the next review.
  boxShot:shot&&depth>=102&&Math.abs(a.start.y-40.18)<10,
  blocked:shot&&a.result.outcome==='blocked',scored:shot&&a.result.outcome==='goal',
  penalty:a.rules?.restart?.kind==='penalty',
  high,shot,close:shot&&depth>=96&&Math.abs(a.start.y-40.18)<18,
  loss,carry:a.action==='carry',direct:a.action==='pass'&&Math.abs((a.intendedTarget?.x??x)-x)>30,
  restart:!!a.rules?.restart};
 q.push(row);
 while(q.length&&q[0].round<a.round-14)q.shift();
}
const empty=()=>({plays:0,high:0,shots:0,close:0,loss:0,directLoss:0,counters:0,
 lanes:{left:0,center:0,right:0},danger:{},failures:{}});
export function summarize(rows,round,minutes=15){
 const teams=[empty(),empty()];
 let run=0,team=null,counter=false;
 for(const a of rows){
  if((round-a.round)*90/80>minutes)continue;
  const t=teams[a.side];
  if(a.restart||a.side!==team){
   counter=!a.restart&&team!==null&&team!==a.side&&!a.high;
   run=0;team=a.side;
  }
  run++;
  t.plays++;
  if(a.high)t.high++;
  if(a.shot){
   t.shots++;if(a.close)t.close++;
   if(counter&&run<=5)t.counters++;
   counter=false;
  }
  if(a.loss){t.loss++;if(a.direct)t.directLoss++;t.failures[a.number]=(t.failures[a.number]||0)+1}
  if(a.high||a.shot){
   t.lanes[a.lane]+=a.shot?3:1;
   t.danger[a.number]=(t.danger[a.number]||0)+(a.shot?3:1);
  }
 }
 return teams;
}
