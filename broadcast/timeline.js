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
 if(i===5&&n===1)u=clamp((t-9.09)/1.37);
 const point=runner(n,i,u);
 // The grid puts a carrier and ball on the same point. Place his feet behind
 // the centre spot at the restart, fading the offset as the kick is taken.
 if(i===7&&n===10){
  const w=1-smooth((t-16.95)/.62);
  point[0]-=w*(.615*sin(3.068)-.142*cos(3.068));
  point[1]-=w*(.615*cos(3.068)+.142*sin(3.068))
 }
 if(i===5&&t>10.08){
  // Once play is dead, celebration blocking is presentation only.
  if(n===110){
   const dt=t-10.08,k=dt*smooth(dt/.86);
   return [point[0]+k*1.55,point[1]+k*3.23];
  }
  if(n===107||n===112){
   const k=clamp((t-10.1)/5.9);
   return lerp(point,n===107?[99.15,51.22]:[90,47],n===107?1-Math.pow(1-k*smooth(k/.34),1.3):k*k*(2-k))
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
  return [105+depth,.111+max(0,.339-2.5*d*d)+max(0,sin(max(0,d-.37)*12))*.11*clamp(1-(d-.37)*2),goalPoint[2]+min(d,.125)*3.1-min(.68,max(0,d-.125)*1.6)]
 }
 let u=clamp((t-contacts[i])/(arrive[i]-contacts[i])),p=route(a.curve,u);
 const q=lerp(p,[a.ball[0],a.ball[1],a.height],u*u*.12);
 return [105-q[0],.11+q[2]*.77,68-q[1]]
}
const ballPaths=actions.map(a=>[...a.samples.map(s=>s.ball),[...a.ball,a.height]]);
const kicks=contacts.map((time,i)=>{
 if(!time)return null;
 const a=actions[i],src=sidePoint(a.curve[0]),dest=sidePoint(a.curve[6]);
 const yaw=atan2(dest[0]-src[0],dest[1]-src[1]);
 return {time,id:a.actor,yaw,power:i===5?1:i===7?.57:.81}
}).filter(Boolean);
const traps=[
 {id:106,time:1.98,yaw:-1.08,side:-1},
 {id:107,time:4.55,yaw:2.36,side:1},
 {id:110,time:6.68,yaw:1.27,side:-1},
 {id:8,time:17.72,yaw:-.32,side:-1}
];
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
  let trap=null;
  for(const tr of traps)if(n===tr.id&&t>=tr.time-.51&&t<tr.time+.47){
   let dt=t-tr.time;
   trap=tr;
   facing=angle(facing,tr.yaw,smooth((dt+.51)/.30)*(1-smooth((dt+.015)/.26)))
  }
  if(n===107&&t>=4.41&&t<4.91)facing=angle(2.36,1.568,smooth((t-4.55)/.31));
  if(n===106&&t>=2&&t<2.93)facing=angle(-1.08,.273,smooth((t-2)/.61));
  if(n===10&&t>=16&&t<16.86)facing=3.068;
  if(t===0||t===16)yaw=facing;
  yaw+=clamp(atan2(sin(facing-yaw),cos(facing-yaw)),-.079,.079);
  const prev=frames[Math.round(t*hz)-1]?.p[n];
  const distance=(!prev||t===16)?0:hypot(x-prev.x,z-prev.z);
  const length=mix(1.38,3.93,clamp(v/6.8));
  phase+=distance/length;
  const dive=n===1&&t<16?smooth((t-9.51)/.405):0;
  const ready=n===1&&t<16?smooth((t-6.83)/1.6)*(1-dive):0;
  const cheer=n===110&&t<16?smooth((t-10.49)/.6):n===107&&t<16?.75*smooth((t-12.8)/1.1):0;
  const look=clamp(atan2(sin(toward-yaw),cos(toward-yaw)),-.96,.96)*(1-cheer);
  f.p[n]={x,z,yaw,look,phase,speed:v,ready,dive,cheer,hit,trap}
 }
}
// A clip has only five releases and four traps. Pin ball travel to the two contact
// poses, time by arc length and retain the engine's lateral bend and loft.
const actorAt=(id,t)=>frames[Math.round(t*hz)].p[id];
function boot(a,d,side){
 return [a.x+sin(a.yaw)*d+side*.142*cos(a.yaw),.114,a.z+cos(a.yaw)*d-side*.142*sin(a.yaw)]
}
const flights=contacts.map((time,i)=>{
 if(!time)return null;
 const a=actions[i],k=actorAt(a.actor,time),start=boot(k,.615,-1);
 const tr=traps.find(x=>x.time===arrive[i]);
 const end=tr?boot(actorAt(tr.id,tr.time),.47,tr.side):goalPoint;
 const curve=a.curve,first=curve[0],last=curve.at(-1),dist=[0];
 for(let j=1;j<curve.length;j++)dist.push(dist[j-1]+hypot(curve[j][0]-curve[j-1][0],curve[j][1]-curve[j-1][1]));
 return u=>{
   const w=u+(i===5?.044:.127)*u*(1-u);
   const d=w*dist.at(-1);let j=1;while(j<dist.length-1&&dist[j]<d)j++;
   const k=(d-dist[j-1])/(dist[j]-dist[j-1]||1),q=lerp(curve[j-1],curve[j],k);
   const s=(j-1+k)/(curve.length-1),v=lerp(start,end,w);
   v[0]-=q[0]-mix(first[0],last[0],w);v[2]-=q[1]-mix(first[1],last[1],w);
   v[1]+=i===5?(q[2]-last[2]*s)*.72:.77*max(0,q[2]);
   if(i===3)v[2]+=.47*sin(PI*clamp((w-.74)/.26));
   return v
 }
});
function ballAt(t,p){
 if(t>=goalTime&&t<16)return rawBall(t);
 for(let i of [0,2,3,5,7])if(t>=contacts[i]&&t<arrive[i])return flights[i]((t-contacts[i])/(arrive[i]-contacts[i]));
 if(t<.28)return flights[0](0);
 if(t<2.93){
   const a=p[106],u=clamp((t-1.98)/.95);
   return lerp(boot(a,.47+.24*sin(PI*u),-1),flights[2](0),smooth((u-.55)/.44))
 }
 if(t<4.91)return lerp(flights[2](1),flights[3](0),smooth((t-4.55)/.35));
 if(t<shotTime){
   const a=p[110],u=smooth((t-6.68)/.38),f=a.phase+.04;
   // Short pushes from the kicking foot. Ease into the final plant before the shot.
   const d=.676+.44*(1-cos(2*PI*f))*.5;
   let q=boot(a,d,-1);
   q[1]+=.063*(1-cos(2*PI*f))*.5;
   return lerp(lerp(boot(a,.47,-1),q,u),flights[5](0),smooth((t-8.78)/.40))
 }
 if(t<16.85)return flights[7](0);
 return lerp(flights[7](1),boot(p[8],.5,-1),smooth((t-17.72)/.6))
}
const channels=['x','z','yaw','look','phase','speed','ready','dive','cheer'];
export function sample(t){
 t=clamp(t,0,18.6);const q=t*hz,j=Math.floor(q),a=frames[j],b=frames[min(j+1,frames.length-1)],p={};
 const u=b.t===16?0:q-j;
 for(const n of ids){
  const x=a.p[n],y=b.p[n],v=p[n]={hit:x.hit,trap:x.trap};
  for(const k of channels)v[k]=mix(x[k],y[k],u)
 }
 const i=actionAt(t),act=actions[i],focus=t>=16?(t>17.25?8:10):t>5.73?110:t>3.74?107:t>1.02?106:104;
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
