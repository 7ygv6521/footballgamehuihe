import {POSES} from '../../public/animation-v4/legacy-actions.js';

// Presentation-only variants: rotate an already chosen rehearsal around its
// local center. Goal-bound replays shear toward the same physical goal mouth.
// Neither transformation changes a real match cell, owner, result or touch.
const FULL=[['E','→ 右'],['SE','↘ 右下'],['S','↓ 下'],['SW','↙ 左下'],['W','← 左'],['NW','↖ 左上'],['N','↑ 上'],['NE','↗ 右上']];
const GOAL=[['straight','→ 正面'],['top','↘ 上侧斜射'],['bottom','↗ 下侧斜射']];
const CROSS=[['lower','↗ 下侧传中'],['upper','↘ 上侧传中']];
const angles={E:0,SE:Math.PI/4,S:Math.PI/2,SW:3*Math.PI/4,W:Math.PI,NW:-3*Math.PI/4,N:-Math.PI/2,NE:-Math.PI/4};
const fieldActions=new Set(['carry','run','pass','receive','press','tackle','feint','rainbow','loftPass','clearance','intercept','looseBall','aerialReceive','slide','turn','leadReceive','poke','splitDribble','jumpSlide']);
const goalActions=new Set(['shoot','block','header','volley','keeperHands']);
const centers={carry:[45,34],run:[45,34],pass:[40,34],receive:[40,34],press:[54,34],tackle:[54,34],feint:[56,34],rainbow:[64,34],loftPass:[56,34],clearance:[52.5,34],intercept:[55,34],looseBall:[54,34],aerialReceive:[62,34],slide:[56,34],turn:[55,34],leadReceive:[55,34],poke:[55,34],splitDribble:[64,34],jumpSlide:[61,34],oneTouch:[55,34]};
const goalAnchors={shoot:77,block:76,header:78.6,volley:80,keeperHands:76,oneTouch:55};
const clamp=x=>Math.max(-1,Math.min(1,x));
const norm=v=>{const n=Math.hypot(v?.x||0,v?.y||0)||1;return {x:(v?.x||0)/n,y:(v?.y||0)/n};};
export function directionChoices(action,outcome){if(action==='oneTouch')return outcome==='shot'?GOAL:FULL;if(action==='cross')return CROSS;if(goalActions.has(action))return GOAL;if(fieldActions.has(action))return FULL;return FULL;}
export const directionLabel=(action,outcome,key)=>directionChoices(action,outcome).find(([id])=>id===key)?.[1]||'原方向';
export function applyDirectionVariant(source,action,outcome,key){
 const options=directionChoices(action,outcome);if(!options.some(([id])=>id===key))key=options[0][0];
 const kind=action==='cross'?'cross':goalActions.has(action)||action==='oneTouch'&&outcome==='shot'?'goal':'field';
 if(kind==='field'&&key==='E'||kind==='goal'&&key==='straight'||kind==='cross'&&key==='lower')return source;
 const angle=kind==='field'?angles[key]:kind==='goal'?Math.atan2(key==='top'?12:-12,105-(goalAnchors[action]||77)):0;
 const cos=Math.cos(angle),sin=Math.sin(angle),center=centers[action]||[55,34],origin=goalAnchors[action]||77,offset=key==='top'?-12:12;
 const vector=v=>{const n=norm(v);return kind==='cross'?{x:n.x,y:-n.y}:{x:n.x*cos-n.y*sin,y:n.x*sin+n.y*cos};};
 const point=p=>{if(!p)return p;if(kind==='cross')return {...p,y:68-p.y};if(kind==='goal')return {...p,y:p.y+offset*(105-p.x)/(105-origin)};const x=p.x-center[0],y=p.y-center[1];return {...p,x:center[0]+x*cos-y*sin,y:center[1]+x*sin+y*cos};};
 const pose=(raw,fallback)=>{
  const p=typeof raw==='string'?POSES[raw]||POSES.stand:raw||{},base=Number.isFinite(p.bodyFaceX)?{x:p.bodyFaceX,y:Math.sign(p.bodyFaceY||1)*Math.sqrt(Math.max(0,1-p.bodyFaceX*p.bodyFaceX))}:norm(fallback),look=Number.isFinite(p.faceX)?{x:p.faceX,y:Math.sign(p.headFaceY??p.bodyFaceY??1)*Math.sqrt(Math.max(0,1-p.faceX*p.faceX))}:base,body=vector(base),head=vector(look);
  return {...p,bodyFaceX:clamp(body.x),bodyFaceY:body.y,faceX:clamp(head.x),headFaceY:head.y};
 };
 const s={...source};
 if(s.legacy){s.actors=s.actors.map(a=>({...a,...point(a),pose:pose(a.pose,{x:a.dir||1,y:0})}));}
 else{
  if(s.actor)s.actor=point(s.actor);
  if(s.defender)s.defender=point(s.defender);
  const actorDirection=s.target||{x:1,y:0},defenderDirection=s.defenderDirection||{x:-1,y:0};
  if(s.actorPose)s.actorPose=pose(s.actorPose,actorDirection);
  if(s.defenderPose)s.defenderPose=pose(s.defenderPose,defenderDirection);
  if(s.target)s.target=vector(s.target);
  if(s.defenderDirection)s.defenderDirection=vector(s.defenderDirection);
  if(s.extras)s.extras=s.extras.map(a=>({...a,point:point(a.point),pose:pose(a.pose,a.direction||{x:1,y:0}),direction:vector(a.direction||{x:1,y:0})}));
 }
 if(s.ball)s.ball=point(s.ball);
 if(s.kickCue)s.kickCue={...s.kickCue,point:point(s.kickCue.point)};
 if(s.slideTrail)s.slideTrail={...s.slideTrail,point:point(s.slideTrail.point),direction:vector({x:1,y:0})};
 if(s.keeperMotion?.target)s.keeperMotion={...s.keeperMotion,target:point(s.keeperMotion.target)};
 return s;
}
