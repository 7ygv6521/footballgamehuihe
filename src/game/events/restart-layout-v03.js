import {assignRestartTargets} from './targets-v02.js';
import {PITCH} from '../config/pitch.default.js';
const {width:W,height:H,columns:C,rows:R}=PITCH;
const cellKey=p=>Math.min(C-1,Math.floor(p.x*C/W))+','+Math.min(R-1,Math.floor(p.y*R/H));
function assign(scene){
 const plan=assignRestartTargets(scene),up=scene.side===0?1:-1,goalX=up===1?W:0;
 const owned=plan.assignments.filter(a=>a.side===scene.side&&a.id!==plan.taker);
 const opponent=plan.assignments.filter(a=>a.side!==scene.side);
 const person=id=>plan.players.find(p=>p.id===id);
 const keeper=owned.find(a=>person(a.id).keeper),field=owned.filter(a=>a!==keeper);
 function move(assignment,aim,task){
  const occupied=new Set(plan.assignments.filter(other=>other!==assignment).map(a=>cellKey(a.target)));
  const grid=[];
  for(let r=0;r<R;r++)for(let c=0;c<C;c++)grid.push({x:(c+.5)*W/C,y:(r+.5)*H/R});
  const choices=grid.filter(p=>!occupied.has(cellKey(p))&&plan.legal(person(assignment.id),p));
  choices.sort((a,b)=>Math.hypot(a.x-aim.x,a.y-aim.y)-Math.hypot(b.x-aim.x,b.y-aim.y));
  if(choices.length){assignment.target=choices[0];assignment.task=task;}
 }
 if(scene.kind==='corner'){
  const short=plan.strategy==='短角球',keeperUp=Boolean(scene.late&&scene.mustChase&&((Math.imul(scene.seed^0x41c64e6d,2654435761)>>>0)/4294967296)<.5);
  if(short){
   const nearby=field.slice().sort((a,b)=>Math.hypot(a.target.x-scene.point.x,a.target.y-scene.point.y)-Math.hypot(b.target.x-scene.point.x,b.target.y-scene.point.y))[0];
   move(nearby,{x:goalX-9*up,y:scene.point.y<H/2?7:H-7},'短角球接应');
  }
  if(keeperUp){
   const cover=field.filter(a=>a.task!=='短角球接应').sort((a,b)=>up*(a.target.x-b.target.x))[0];
   move(cover,{x:W/2-20*up,y:H/2},'留后保护');
   move(keeper,{x:goalX-10*up,y:H/2+(scene.point.y<H/2?7:-7)},'门将争顶');
  }
  plan.cornerPlan={tactic:short?'短角球':'直接开入禁区',keeperUp};
  plan.strategy=plan.cornerPlan.tactic+(keeperUp?' · 门将上前':' · 门将留后');
 }else{
  const depth=Math.abs(goalX-scene.point.x),offset=Math.abs(scene.point.y-H/2);
  const wall=depth>38?0:offset>19?1:3;
  const defenders=opponent.filter(a=>!person(a.id).keeper);
  const dx=goalX-scene.point.x,dy=H/2-scene.point.y,d=Math.hypot(dx,dy)||1;
  for(let i=0;i<wall;i++){
   const t=(i-(wall-1)/2)*W/C;
   move(defenders[i],{x:scene.point.x+dx/d*12-dy/d*t,y:scene.point.y+dy/d*12+dx/d*t},'人墙');
  }
  if(wall===3){
   // Three neighbouring cells meet at a grid vertex. Stand shoulder-to-shoulder
   // there while retaining distinct occupancy for ordinary play after the kick.
   const members=defenders.slice(0,3),occupied=new Set(plan.assignments.filter(a=>!members.includes(a)).map(a=>cellKey(a.target)));
   const aim={x:scene.point.x+10.6*dx/d,y:scene.point.y+10.6*dy/d};
   let best=null;
   for(let c=1;c<C;c++)for(let r=1;r<R;r++)for(const tilt of [-.28,.28]){
    const vx=c*W/C,vy=r*H/R;
    const line=[-1,0,1].map(t=>({x:vx+.065+t*tilt,y:vy-.065+t*.95}));
    const keys=line.map(cellKey);
    if(new Set(keys).size!==3||keys.some(key=>occupied.has(key)))continue;
    if(line.some((p,i)=>!plan.legal(person(members[i].id),p)||owned.some(a=>Math.hypot(a.target.x-p.x,a.target.y-p.y)<1)))continue;
    const cost=Math.hypot(vx-aim.x,vy-aim.y)+Math.abs((tilt*dx+.95*dy)/d);
    if(!best||cost<best.cost)best={cost,line};
   }
   if(best)members.forEach((a,i)=>{a.target=best.line[i];});
  }
  if(wall===1)for(let i=1;i<3;i++)move(defenders[i],{x:goalX-up*(8+4*i),y:H/2+(i===1?-8:8)},'禁区保护');
  const goalie=opponent.find(a=>person(a.id).keeper);
  move(goalie,{x:goalX-up*2,y:H/2+(dy===0?2:Math.sign(dy)*2)},'门线保护');
  plan.strategy=wall===0?'后场组织 · 无人墙':wall===1?'边路任意球 · 一人封近侧':'正面任意球 · 三人人墙';
 }
 return plan;
}
export const corner=Object.freeze({kind:'corner',label:'角球',version:'0.3',plan:assign});
export const freeKick=Object.freeze({kind:'direct_free',label:'直接任意球',version:'0.3',plan:assign});
