// The approved figure/effect rendering shared by atomic and composed clips.
import {prepareFootballFigure,drawFootballFigure} from '../game/presentation/figure.js';
import {projectWorldDirection} from '../game/motion-directions.js';
import {FIGURE_RADIUS,drawTorsoAndHead} from './player-figure.js';
import {CAMERA_SCALE,project} from './pitch-camera.js';

export function keeperTarget(motion){
 if(!motion?.target)return null;
 const p=project(motion.target.x,motion.target.y),r=8*CAMERA_SCALE*p.s;
 return {x:p.x+r*.65,y:p.y-(motion.target.z||0)*22*CAMERA_SCALE*p.s-6*CAMERA_SCALE};
}

export function drawAtomicFigure(ctx,p,pose,side,num,direction,goalkeeper=false,sliding=false,keeperHands=null,keeperMotion=null){
 if(!p)return;
 const root=project(p.x,p.y),bodyX=Number.isFinite(pose?.bodyFaceX)?pose.bodyFaceX:null;
 const heading=bodyX===null?direction:{x:bodyX,y:Math.sign((pose.bodyFaceY??direction?.y??1)||1)*Math.sqrt(Math.max(0,1-bodyX*bodyX))};
 const screen=projectWorldDirection(project,p,heading),r=FIGURE_RADIUS*root.s;
 const ready=prepareFootballFigure(root,r,pose,screen,{slide:false});
 if(pose?.controlScan!==undefined){drawFootballFigure(ctx,{radius:r,figure:ready,side,num,controlScan:pose.controlScan});return;}
 const slide=typeof sliding==='number'?sliding:Number(sliding);
 ctx.fillStyle='#072a2488';ctx.beginPath();ctx.ellipse(root.x,root.y+2,r*1.15,r*.39,0,0,Math.PI*2);ctx.fill();
 if(slide>.02){
  const sign=screen.x<0?-1:1;
  drawTorsoAndHead(ctx,{pivot:{x:root.x+sign*r*.75*slide,y:root.y-r*(.75-.57*slide)},r,lean:-sign*72*slide,color:side===0?'#1e6fff':'#e53935',num,mirror:sign<0});
  return;
 }
 drawTorsoAndHead(ctx,{pivot:ready.anchors.pivot,r,lean:ready.oriented.pose.lean||0,headShiftX:(ready.oriented.pose.head||0)*r*.12,color:goalkeeper?'#f5c518':side===0?'#1e6fff':'#e53935',num,mirror:screen.x<-.01,width:1.5*(ready.oriented.pose.width??1),bodyFacing:bodyX,headAngleFactor:ready.oriented.pose.kick?.12:.45,keeperHands:goalkeeper?(keeperHands||'open'):null,keeperMotion:keeperMotion?{...keeperMotion,target:keeperTarget(keeperMotion)}:null});
}

export function drawKickCue(ctx,cue){
 if(!cue)return;
 const p=project(cue.point.x,cue.point.y),x=p.x,y=p.y-(cue.point.z||0)*22*CAMERA_SCALE*p.s-6*CAMERA_SCALE,r=(cue.kind==='shoot'?12:9)*CAMERA_SCALE*p.s;
 ctx.save();ctx.globalAlpha=.75*cue.weight;ctx.strokeStyle=cue.kind==='shoot'?'#fff1aa':'#e9ffda';ctx.lineWidth=Math.max(1,2*CAMERA_SCALE*p.s);ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-r*1.5,y+r*.78);ctx.quadraticCurveTo(x-r*.8,y-r*.55,x+r*.35,y-r*.28);ctx.stroke();ctx.restore();
}

export function drawSlideTrail(ctx,trail){
 if(!trail)return;
 const d=trail.direction||{x:1,y:0},p=project(trail.point.x,trail.point.y),a=project(trail.point.x+d.x*1.3,trail.point.y+d.y*1.3),b=project(trail.point.x+d.x*3.8,trail.point.y+d.y*3.8),r=FIGURE_RADIUS*p.s,dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy)||1,nx=-dy/len,ny=dx/len;
 ctx.save();ctx.globalAlpha=.46*trail.weight;ctx.strokeStyle='#e0f8c9';ctx.lineWidth=Math.max(.7,r*.14);ctx.lineCap='round';for(const offset of [-r*.22,r*.22]){ctx.beginPath();ctx.moveTo(a.x+nx*offset,a.y+ny*offset);ctx.lineTo(b.x+nx*offset,b.y+ny*offset);ctx.stroke();}ctx.restore();
}

export function drawAtomicBall(ctx,b){
 if(!b)return;
 const p=project(b.x,b.y),x=p.x,y=p.y,h=(b.z||0)*22*CAMERA_SCALE*p.s,r=8*CAMERA_SCALE*p.s;
 ctx.fillStyle='#10281a83';ctx.beginPath();ctx.ellipse(x,y+1,9*CAMERA_SCALE*p.s,3.5*CAMERA_SCALE*p.s,0,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#f9fff3';ctx.strokeStyle='#1c3b2d';ctx.lineWidth=1;ctx.beginPath();ctx.arc(x,y-h-6*CAMERA_SCALE,r,0,Math.PI*2);ctx.fill();ctx.stroke();
}

export function drawPitchDepth(ctx,people,ball,drawPerson,carrier=null){
 const layers=people.map(person=>({y:person.point.y,person}));
 // A ground ball travelling upfield is farther from the camera than the
 // carrier. Airborne balls stay visible above the silhouettes.
 let visibleBall=ball;
 if(ball&&carrier&&(ball.z||0)<.35&&ball.y<carrier.point.y-.05&&Math.abs(ball.x-carrier.point.x)<1.65&&Math.hypot(ball.x-carrier.point.x,ball.y-carrier.point.y)<4){
  // At this pitch angle the near foot and an upfield ball project into the
  // same few pixels. A small screen-only foot-side offset keeps it visible.
  const dx=ball.x-carrier.point.x,facing=carrier.pose?.bodyFaceX??carrier.actor?.pose?.bodyFaceX??carrier.actor?.dir??1;
  const side=Math.abs(dx)>.25?Math.sign(dx):facing<0?-1:1;
  visibleBall={...ball,x:carrier.point.x+side*1.65};
 }
 if(visibleBall&&(visibleBall.z||0)<.35)layers.push({y:visibleBall.y+.001,ball:visibleBall});
 layers.sort((a,b)=>a.y-b.y);
 for(const layer of layers){if(layer.ball)drawAtomicBall(ctx,layer.ball);else drawPerson(layer.person);}
 if(visibleBall&&(visibleBall.z||0)>=.35)drawAtomicBall(ctx,visibleBall);
}

export function drawKeeperImpact(ctx,motion){
 if(motion?.impact<=.05||!motion)return;
 const p=keeperTarget(motion),alpha=motion.impact;
 ctx.save();ctx.globalAlpha=alpha;ctx.strokeStyle='#fff7a0';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(p.x,p.y,5+5*(1-alpha),0,Math.PI*2);ctx.stroke();ctx.restore();
}
