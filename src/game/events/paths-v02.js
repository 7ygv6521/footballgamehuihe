import {PITCH} from '../config/pitch.default.js';
import {pathLength,pathPosition} from '../ability-engine.js';
const D=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function pointAt(m,t){return pathPosition(m.path,Math.max(0,t-m.startTime),m.speed);}
function conflict(a,b,minDistance=.6){const horizon=Math.max(a.endTime,b.endTime),initial=D(a.path[0],b.path[0]);let separated=initial>=minDistance;for(let t=.05;t<=horizon+.05;t+=.05){const d=D(pointAt(a,t),pointAt(b,t));if(!separated){if(d>=minDistance)separated=true;continue;}if(d<minDistance)return true;}return false;}
function paths(from,to){const dx=to.x-from.x,dy=to.y-from.y,d=Math.hypot(dx,dy);if(d<.01)return [[from]];const out=[[from,to]],px=-dy/d,py=dx/d;for(const n of [.25,-.25,.5,-.5,1,-1,2,-2,4,-4,7,-7,11,-11]){const mid={x:clamp((from.x+to.x)/2+px*n,.12,PITCH.width-.12),y:clamp((from.y+to.y)/2+py*n,.12,PITCH.height-.12)};out.push([from,mid,to]);}return out;}
export function scheduleRestartPaths(players,assignments){
 const map=new Map(assignments.map(a=>[a.id,a])),base=players.map(p=>{const a=map.get(p.id);if(!a)throw Error('站位缺少球员 '+p.id);return {id:p.id,side:p.side,from:{x:p.x,y:p.y},to:{...a.target},task:a.task,running:p.running||5};});
 const order=base.slice().sort((a,b)=>{const da=D(a.from,a.to),db=D(b.from,b.to);return (da<.01?0:1)-(db<.01?0:1)||db-da||a.id.localeCompare(b.id);});let result;
 for(let retry=0;retry<8;retry++){
  const done=[],failures=[];let retryPair=null;
  for(const p of order){const normalSpeed=(3.6+.62*p.running)*1.8,normalTime=D(p.from,p.to)/normalSpeed,speedFactor=Math.min(3,1.3+normalTime*.35),speed=normalSpeed*speedFactor;let chosen=null,bestCost=Infinity;
   for(const path of paths(p.from,p.to)){const len=pathLength(path),direct=D(p.from,p.to);if(len>direct+Math.max(.8,.7*direct))continue;for(let delay=0;delay<=4.8+.001;delay+=.2){const startTime=+delay.toFixed(2),m={...p,path,speed,startTime,endTime:startTime+len/speed,length:len};if(m.endTime+len*.01>=bestCost)continue;if(done.some(q=>conflict(m,q)))continue;chosen=m;bestCost=m.endTime+len*.01;}}
   if(!chosen){failures.push(p.id);const path=[p.from,p.to],length=pathLength(path);chosen={...p,path,speed,startTime:0,endTime:length/speed,length};const blocker=done.find(q=>conflict(chosen,q));if(blocker&&!retryPair)retryPair=[p.id,blocker.id];}done.push(chosen);
  }
  const collisions=[];for(let i=0;i<done.length;i++)for(let j=i+1;j<done.length;j++)if(conflict(done[i],done[j]))collisions.push([done[i].id,done[j].id]);
  const duration=Math.max(.35,...done.map(m=>m.endTime));result={movements:done,duration,failures,collisions,retries:retry,ok:!failures.length&&!collisions.length};if(result.ok||!retryPair)return result;
  const i=order.findIndex(p=>p.id===retryPair[0]),j=order.findIndex(p=>p.id===retryPair[1]);if(i<=j||j<0)return result;order.splice(j,0,order.splice(i,1)[0]);
 }
 return result;
}
