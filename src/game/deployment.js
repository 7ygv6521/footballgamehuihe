import {PITCH_COLS,PITCH_ROWS,PITCH_CW,PITCH_CH} from './config/pitch.default.js';
import {TACTICAL_POLICY} from './config/tactical-policy.default.js';
// Deployment creates intentions; movement budgets and legal execution remain elsewhere.
const step=80.3636363636364/PITCH_ROWS,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const lateral=(p,side)=>side===0?p.y:80.3636363636364-p.y;
const world=(v,side)=>side===0?v:80.3636363636364-v;
const snapY=y=>clamp(Math.round(y/step-.5)*step+step/2,step/2,80.3636363636364-step/2);
const unique=targets=>[...new Map(targets.map(t=>[t.x.toFixed(3)+','+t.y.toFixed(3),t])).values()];
export function deploymentTargets(p,slot,targets,{attacking,onsideX}){
 const c=p.coachResponse,dir=p.side===0?1:-1,out=[...targets];
 // A useful onside forward intention must exist even when the old anchor lies too far ahead.
 if(attacking&&slot.kind==='FORWARD_RUN')for(const t of targets){
  const x=dir>0?Math.min(t.x,onsideX):Math.max(t.x,onsideX);
  if(dir*(x-p.x)>3.5)out.push({...t,x});
 }
 if(!c?.strength||!['left','center','right'].includes(c.focus)||!(attacking&&['SUPPORT','SUPPORT_WIDE','FORWARD_RUN'].includes(slot.kind)||slot.kind==='COUNTER')||slot.extra.crossingRun)return unique(out);
 const d=TACTICAL_POLICY.deployment,aim=c.focus==='right'?d.innerLane:c.focus==='left'?80.3636363636364-d.innerLane:40.1818181818182;
 const anchor=slot.extra.supportAnchor||p,anchorY=lateral(anchor,p.side),short=slot.purpose==='short-support';
 const ys=short?[anchorY+clamp(aim-anchorY,-d.supportShift*c.strength,d.supportShift*c.strength)]:c.focus==='center'?[40.1818181818182-step,40.1818181818182,40.1818181818182+step]:[aim,aim+(c.focus==='right'?step:-step)];
 for(const t of [...out])for(const y of ys)out.push({x:t.x,y:snapY(world(y,p.side))});
 return unique(out);
}
export function deploymentShape(p,target,{attacking}){
 const c=p.coachResponse;if(!attacking||!c?.strength||/门将|后卫|中卫/.test(p.role)||!['left','center','right'].includes(c.focus))return target;
 const d=TACTICAL_POLICY.deployment,aim=c.focus==='right'?d.innerLane:c.focus==='left'?80.3636363636364-d.innerLane:40.1818181818182;
 const ownLane=lateral({y:p.hy??p.y},p.side),weakSide=c.focus==='right'&&ownLane<80.3636363636364/3||c.focus==='left'&&ownLane>160.727272727273/3;
 const personal=p.preferences||{},conflict=Math.max(0,(personal[c.focus==='right'?'left':c.focus==='left'?'right':'center']||0)-(personal[c.focus]||0));
 const limit=(weakSide?d.weakSideShapeShift:d.shapeShift)*c.strength/(1+conflict*.25),y=lateral(target,p.side);
 return {...target,y:snapY(world(y+clamp(aim-y,-limit,limit),p.side))};
}
