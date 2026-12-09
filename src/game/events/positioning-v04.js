import {assignRestartTargets} from './targets-v02.js';
import {assignGoalKickTargets} from './goal_kick/v0_4.js';
import {corner as originalCorner} from './restart-layout-v03.js';
import {PITCH} from '../config/pitch.default.js';
const {width:W,height:H,columns:C,rows:R}=PITCH;
const col=W/C,row=H/R;
const key=p=>Math.min(C-1,Math.max(0,Math.floor(p.x/col)))+','+Math.min(R-1,Math.max(0,Math.floor(p.y/row)));
const D=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function arrange(scene){
 const plan=assignRestartTargets(scene),side=scene.side,dir=side===0?1:-1,gx=side===0?W:0,ball=scene.point;
 const person=id=>plan.players.find(p=>p.id===id);
 const all=plan.assignments,field=s=>all.filter(a=>a.side===s&&!person(a.id).keeper&&a.id!==plan.taker);
 const grid=Array.from({length:C*R},(_,i)=>({x:(i%C+.5)*col,y:(Math.floor(i/C)+.5)*row}));
 const reserved=new Set();
 const move=(a,aim,task,filter=()=>true)=>{
  const occupied=new Set(all.filter(b=>b!==a).map(b=>key(b.target)));
  const cells=grid.filter(p=>!occupied.has(key(p))&&plan.legal(person(a.id),p)&&filter(p)&&all.every(b=>b===a||D(b.target,p)>=3.8));
  cells.sort((p,q)=>D(p,aim)-D(q,aim));if(!cells.length)return false;
  a.target=cells[0];a.task=task;reserved.add(a.id);return true;
 };
 const nearest=(pool,p)=>pool.filter(a=>!reserved.has(a.id)).sort((a,b)=>D(person(a.id),p)-D(person(b.id),p))[0];
 if(scene.kind==='penalty'){
  for(const s of [side,1-side])for(const sign of [-1,1]){
   const aim={x:gx-dir*21,y:H/2+sign*(s===side?8:14)};
   const a=nearest(field(s),aim);move(a,aim,s===side?'等待补射':'等待解围');
  }
 }else{
  const depth=Math.abs(gx-ball.x),offset=Math.abs(ball.y-H/2),wall=depth>38?0:offset>19?1:3;
  const defense=field(1-side),keeper=all.find(a=>a.side!==side&&person(a.id).keeper);
  const dx=gx-ball.x,dy=H/2-ball.y,d=Math.hypot(dx,dy)||1;
  const nearY=ball.y<=H/2?-1:1;
  for(let i=0;i<wall;i++){
   const flank=i-(wall-1)/2,aim={x:ball.x+dx/d*12-dy/d*flank*col,y:ball.y+dy/d*12+dx/d*flank*row};
   move(nearest(defense,aim),aim,'人墙',p=>dir*(p.x-ball.x)>0);
  }
  const lineX=depth>38?Math.min(W*.80,Math.abs(ball.x-(side===0?0:W))+28):W-12;
  const fromOwn=x=>side===0?x:W-x;
  const threats=field(side).sort((a,b)=>dir*(b.target.x-a.target.x));
  for(let i=0;i<Math.min(4,threats.length);i++){
   const target=threats[i].target,aim={x:fromOwn(Math.min(W-5,Math.max(lineX-12,Math.min(lineX+6,(side===0?target.x:W-target.x)+col)))) ,y:target.y};
   move(nearest(defense,aim),aim,'球门侧盯人',p=>depth>38||dir*(p.x-ball.x)>0);
  }
  const rest=defense.filter(a=>!reserved.has(a.id)).sort((a,b)=>a.target.y-b.target.y);
  rest.forEach((a,i)=>move(a,{x:fromOwn(lineX-(i%2?8:15)),y:H*(i+1)/(rest.length+1)},depth>38?'中场保护':'封堵第二点'));
  move(keeper,{x:gx-dir*(depth>38?8:2),y:H/2+(wall===3?-nearY*2:nearY*2)},'门线保护');
  for(const a of field(side))if(D(a.target,ball)<3.8)move(a,a.target,'拉开接应');
  plan.strategy=wall===0?'后场任意球 · 中场防线':wall===1?'边路任意球 · 封近侧与盯人':'禁区前任意球 · 三人分格排墙';
 }
 return plan;
}
export const goalKick={kind:'goal_kick',label:'球门球',version:'0.5',plan:s=>assignGoalKickTargets(s,true)};
export const freeKick={kind:'direct_free',label:'直接任意球',version:'0.4',plan:arrange};
export const penalty={kind:'penalty',label:'点球',version:'0.3',plan:arrange};

export const corner={...originalCorner,version:'0.4',plan(scene){
 const plan=originalCorner.plan(scene),near=plan.assignments.find(a=>a.task==='短角球接应');
 if(!near)return plan;
 const ball=scene.point,foes=plan.assignments.filter(a=>a.side!==scene.side);
 const used=new Set(plan.assignments.filter(a=>a!==near).map(a=>key(a.target)));
 const options=[];
 for(let r=0;r<R;r++)for(let c=0;c<C;c++){
  const at={x:(c+.5)*col,y:(r+.5)*row},distance=D(at,ball);
  if(distance<5||distance>20||used.has(key(at)))continue;
  const nearest=Math.min(...foes.map(a=>D(a.target,at)));
  options.push({at,score:Math.min(24,nearest)-Math.abs(10-distance)*.4});
 }
 options.sort((a,b)=>b.score-a.score);if(options.length)near.target=options[0].at;
 return plan;
}};
