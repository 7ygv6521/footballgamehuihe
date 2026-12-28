// This scene is an adapter for a pinned simulation, never a second decision engine.
// Rotate both axes 180 degrees to put the team in possession on screen left.
import record from './shot-13.json';
const {sin,cos,atan2,PI,hypot,min,max}=Math;
export const clamp=(x,lo=0,hi=1)=>min(hi,max(lo,x)),mix=(a,b,t)=>a+(b-a)*t;
export const smooth=t=>(t=clamp(t),t*t*(3-2*t));
export const ids=Object.keys(record.squad).map(Number);
export const actions=record.list, names=record.squad;
export const angle=(a,b,u)=>a+atan2(sin(b-a),cos(b-a))*u;
export const goalTime=9.94, shotTime=9.38, restartTime=16, hero=actions[5].actor;
const stages=[0,1.98,2.56,4.55,6.68,9.09,11.5,16,18.6];
const contacts=[.28,0,2.93,4.91,0,shotTime,0,16.85],arrive=[1.98,0,4.55,6.68,0,goalTime,0,17.72];
const actionAt=t=>t<1.98?0:t<2.56?1:t<4.55?2:t<6.68?3:t<9.09?4:t<16?5:7;
const sidePoint=a=>[105-a[0],68-a[1]];
export const goalPoint=[105,actions[5].height,68-actions[5].ball[1]];
function lerp(a,b,t){return a.map((x,j)=>mix(x,b[j],t))}
function route(points,u){
 const q=clamp(u)*(points.length-1),j=Math.floor(q);
 return lerp(points[j],points[Math.min(j+1,points.length-1)],q-j)
}
const runs=Object.fromEntries(ids.map(n=>[n,actions.map(a=>[...a.samples.map(s=>sidePoint(s.players[n])),sidePoint(a.end[n])])]));
// Allocate speed along the observed polyline. This preserves each run, while limiting
// grid bursts that would otherwise require a sprinter to move at >15 m/s.
const curves=Object.fromEntries(ids.map(n=>[n,runs[n].map(path=>{
 const d=[0];for(let j=1;j<path.length;j++)d.push(d[j-1]+hypot(path[j][0]-path[j-1][0],path[j][1]-path[j-1][1]));
 return d
})]));
function runner(n,i,u){
 const path=runs[n][i],d=curves[n][i],length=d.at(-1);
 if(length<.02)return route(path,u);
 const target=length*(u-.065*sin(2*PI*u)*Math.min(1,Math.max(0,(9-length/(stages[i+1]-stages[i]))*.42)));
 let j=1;while(j<d.length-1&&d[j]<target)j++;
 const along=lerp(path[j-1],path[j],clamp((target-d[j-1])/(d[j]-d[j-1]||1)));
 return lerp(along,route(path,u),i===5&&n===1?.52:.065)
}
// Film time is stretched on long runs. Preserve the sampled route and both endpoints.
function location(n,t){
 const i=actionAt(t),start=stages[i],span=stages[i+1]-start;
 let u=clamp((t-start)/span);
 if(i===5&&n===1)u=clamp((t-9.23)/1.44);
 const point=runner(n,i,u);
 if(i===5&&t>10.08){
  // Once play is dead, celebration blocking is presentation only.
  if(n===110){
   const dt=t-10.08,k=dt*smooth(dt/.86);
   return [point[0]+k*1.55,point[1]+k*3.23];
  }
  if(n===107||n===112){
   const k=clamp((t-10.1)/5.9);
   return lerp(point,n===107?[98,50]:[90,47],k*k*(2-k))
  }
 }
 return point
}
function center(n,t){
 const offset=t>=16?16:0,end=t>=16?18.6:15.99;
 const at=d=>location(n,clamp(t+d,offset,end));
 const a=at(-.13),b=at(-.062),c=at(0),d=at(.062),e=at(.13);
 return [0,1].map(j=>(a[j]+3*b[j]+6*c[j]+3*d[j]+e[j])/14)
}
function rawBall(t){
 const i=actionAt(t),a=actions[i];
 if(i===1||i===4){
  let u=clamp((t-stages[i])/(stages[i+1]-stages[i]));
  const samples=ballPaths[i],p=route(samples,u);
  return [105-p[0],.11+p[2]*.5,68-p[1]]
 }
 if(i===5&&t>=goalTime){
  // From the goal line onward only the net and rebound remain.
  let d=t-goalTime;
  const depth=d<.125?d*19.2:2.4-1.08*(1-Math.exp(-(d-.125)*4.1));
  return [105+depth,.111+max(0,.339-2.5*d*d)+max(0,sin((d-.37)*12))*.11*clamp(1-(d-.37)*2),goalPoint[2]+min(d,.125)*3.1-min(.68,max(0,d-.125)*1.6)]
 }
 let u=clamp((t-contacts[i])/(arrive[i]-contacts[i])),p=route(a.curve,u);
 const q=lerp(p,[a.ball[0],a.ball[1],a.height],smooth((u-.82)/.18));
 return [105-q[0],.11+q[2]*.77,68-q[1]]
}
const ballPaths=actions.map(a=>[...a.samples.map(s=>s.ball),[...a.ball,a.height]]);
const kicks=contacts.map((time,i)=>{
 if(!time)return null;
 const a=actions[i],src=sidePoint(a.curve[0]),dest=sidePoint(a.curve[6]);
 const yaw=atan2(dest[0]-src[0],dest[1]-src[1]);
 return {time,id:a.actor,yaw,power:i===5?1:i===7?.57:.81}
}).filter(Boolean);
const hz=90;
const frames=Array.from({length:18.6*hz+1},(_,i)=>({t:i/hz,p:{}}));
for(const n of ids){
 let phase=n*.137,yaw=n>100?PI/2:-PI/2;
 for(const f of frames){
  const t=f.t,seg=t>=16?16:0,limit=seg?18.6:15.99;
  const [x,z]=center(n,t),a=center(n,max(seg,t-.07)),b=center(n,min(limit,t+.07)),v=hypot(b[0]-a[0],b[1]-a[1])/.14;
  const bl=rawBall(t),toward=atan2(bl[0]-x,bl[2]-z);
  let facing=v>.8?atan2(b[0]-a[0],b[1]-a[1]):toward;
  if(n===1)facing=-PI/2;
  if(n===101)facing=PI/2;
  let hit=null;
  for(const k of kicks)if(n===k.id&&Math.abs(t-k.time)<.55){
   facing=angle(facing,k.yaw,smooth((.55-Math.abs(t-k.time))/.24));hit=k
  }
  if(t===0||t===16)yaw=facing;
  yaw+=clamp(atan2(sin(facing-yaw),cos(facing-yaw)),-.079,.079);
  const prev=frames[Math.round(t*hz)-1]?.p[n];
  const distance=(!prev||t===16)?0:hypot(x-prev.x,z-prev.z);
  const length=mix(1.38,3.93,clamp(v/6.8));
  phase+=distance/length;
  const dive=n===1&&t<16?smooth((t-9.59)/.56):0;
  const ready=n===1&&t<16?smooth((t-6.83)/1.6)*(1-dive):0;
  const cheer=n===110&&t<16?smooth((t-10.49)/.6):0;
  const look=clamp(atan2(sin(toward-yaw),cos(toward-yaw)),-.96,.96)*(1-cheer);
  f.p[n]={x,z,yaw,look,phase,speed:v,ready,dive,cheer,hit}
 }
}
function ballAt(t,p){
 let ball=rawBall(t);
 if(t<16&&t>=6.68&&t<=shotTime){
  const q=p[110],phi=(q.phase%1)*PI*2,dist=.61+.33*(1+sin(phi*2-.4)),fade=smooth((t-6.68)/.26)*(1-smooth((t-8.82)/.4));
  ball=lerp(ball,[q.x+sin(q.yaw)*dist,.127+.077*Math.abs(cos(phi)),q.z+cos(q.yaw)*dist],fade);
 }
 for(let k of kicks){
  const dt=t-k.time;
  if(dt<-.45||dt>.27)continue;
  const a=p[k.id],w=dt<=0?smooth((dt+.45)/.34):1-smooth(dt/.27);
  const from=rawBall(k.time),d=.57;
  const off=[a.x+sin(a.yaw)*d-.117*cos(a.yaw),.113,a.z+cos(a.yaw)*d+.117*sin(a.yaw)];
  ball=dt<=0?lerp(ball,off,w):ball.map((x,i)=>x+w*(off[i]-from[i]));
 }
 return ball
}
const channels=['x','z','yaw','look','phase','speed','ready','dive','cheer'];
export function sample(t){
 t=clamp(t,0,18.6);const q=t*hz,j=Math.floor(q),a=frames[j],b=frames[min(j+1,frames.length-1)],p={};
 const u=b.t===16?0:q-j;
 for(const n of ids){
  const x=a.p[n],y=b.p[n],v=p[n]={hit:x.hit};
  for(const k of channels)v[k]=mix(x[k],y[k],u)
 }
 const i=actionAt(t),act=actions[i],focus=t>goalTime&&t<16?hero:(t>17.72?8:act.actor);
 return {t,p,ball:ballAt(t,p),focus,index:act.index,energy:act.stamina[focus]||95}
}
// Slow motion and all replays sample the exact same film time.
export const chapters=[
 {name:'现场转播',from:0,to:10.92,rate:1},
 {name:'进球庆祝',from:10.92,to:15.95,rate:1},
 {name:'回放 · 禁区侧面',from:7.43,to:10.65,rate:.66},
 {name:'回放 · 射手身后',from:8.12,to:10.59,rate:.53},
 {name:'回放 · 球门后方',from:8.59,to:10.7,rate:.46},
 {name:'中圈开球',from:16,to:18.59,rate:1}
];
export let duration=0;
for(let c of chapters){c.start=duration;duration+=(c.to-c.from)/c.rate;c.end=duration}
export function moment(time){
 const index=chapters.findIndex(c=>time<c.end),i=index<0?5:index,c=chapters[i];
 const film=c.from+(clamp(time,c.start,c.end)-c.start)*c.rate;
 return {...sample(film),index:i,chapter:c,clock:time}
}
