import {assignRestartTargets} from '../targets-v02.js';
import {PITCH} from '../../config/pitch.default.js';

const W=PITCH.width,H=PITCH.height,C=PITCH.columns,R=PITCH.rows;
const ownX=(side,point)=>side===0?point.x:W-point.x;
const onField=(side,x,y)=>({x:side===0?x:W-x,y});
const cell=(col,row)=>({x:(col+.5)*W/C,y:(row+.5)*H/R});
const cellKey=point=>Math.floor(point.x*C/W)+','+Math.floor(point.y*R/H);

// V0.3 remains available to saved matches. V0.4 widens short outlets and separates opponent press line.
export function assignGoalKickTargets(scene,spread=false){
 const plan=assignRestartTargets({...scene,kind:'goal_kick'}),players=new Map(plan.players.map(p=>[p.id,p])),used=new Set();
 const kicker=plan.assignments.find(a=>a.id===plan.taker),keepers=plan.assignments.filter(a=>a.id!==plan.taker&&players.get(a.id)?.keeper);
 for(const a of [kicker,...keepers])used.add(cellKey(a.target));
 const own=plan.assignments.filter(a=>a.side===scene.side&&a.id!==plan.taker&&!players.get(a.id)?.keeper);
 const other=plan.assignments.filter(a=>a.side!==scene.side&&!players.get(a.id)?.keeper);
 const rearCount=plan.strategy==='短接应'?3:2;
 const rear=own.slice().sort((a,b)=>{
  const role=p=>/后卫|中卫|边卫|后腰/.test(p.role||'')?1:0;
  const pa=players.get(a.id),pb=players.get(b.id);
  return role(pb)-role(pa)||ownX(scene.side,a.target)-ownX(scene.side,b.target)||a.id.localeCompare(b.id);
 }).slice(0,rearCount);
 const rearIds=new Set(rear.map(a=>a.id));
 const forward=own.filter(a=>!rearIds.has(a.id)).sort((a,b)=>ownX(scene.side,a.target)-ownX(scene.side,b.target)||a.id.localeCompare(b.id));
 const opponents=other.slice().sort((a,b)=>ownX(scene.side,a.target)-ownX(scene.side,b.target)||a.id.localeCompare(b.id));
 const cells=[];for(let row=0;row<R;row++)for(let col=0;col<C;col++)cells.push(cell(col,row));
 const place=(assignment,aim,task)=>{
  const player=players.get(assignment.id),choices=cells.filter(point=>!used.has(cellKey(point))&&plan.legal(player,point));
  choices.sort((a,b)=>Math.hypot(a.x-aim.x,a.y-aim.y)-Math.hypot(b.x-aim.x,b.y-aim.y)||cellKey(a).localeCompare(cellKey(b)));
  if(!choices.length)throw Error('球门球站位无合法格：'+assignment.id);
  assignment.target=choices[0];assignment.task=task;used.add(cellKey(assignment.target));
 };
 const wide=spread?22:13.8,central=spread?30:24.8;
 const nearTop=(scene.point?.y??H/2)<=H/2;
 const rearAims=rearCount===3
  ?(nearTop?[[wide,15.5],[wide,H-15.5],[central,H/2]]:[[wide,H-15.5],[wide,15.5],[central,H/2]])
  :(nearTop?[[wide,15.5],[wide,H-15.5]]:[[wide,H-15.5],[wide,15.5]]);
 for(const [i,a]of rear.entries())place(a,onField(scene.side,...rearAims[i]),'后场接应');
 for(const [i,a]of forward.entries())place(a,onField(scene.side,(spread?49:38)+i*5.5,Math.max(7,Math.min(H-7,a.target.y))),'前移组织');
 for(const [i,a]of opponents.entries())place(a,onField(scene.side,(spread?46.5:30.5)+i*5.5,Math.max(7,Math.min(H-7,a.target.y))),'前移施压');
 return {...plan,strategy:plan.strategy+' · 宽位接应与分层前移（'+rearCount+'人后场接应）',assignments:plan.assignments};
}

export const event=Object.freeze({kind:'goal_kick',label:'球门球',version:'0.4',plannerVersion:'0.4',plan:assignGoalKickTargets});
