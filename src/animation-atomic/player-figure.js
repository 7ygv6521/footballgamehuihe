import {drawKeeperArms} from '../game/presentation/keeper-arms.js';
// Review-page figure only. Match rendering and its sizing rules are untouched.
import {CAMERA_SCALE} from './pitch-camera.js';
export const FIGURE_RADIUS=14*CAMERA_SCALE;
export const HEAD_RADIUS=1.5;
export const TORSO_WIDTH=1.5;
export const TORSO_HEIGHT=2.04;
export const HEAD_GAP=.92;
export const NUMBER_SCALE=1.10;

const head=typeof Image==='undefined'?null:new Image();
// This sampler is imported by the game bundle too. Always use the actual
// animation-page asset path; the game has its own correctly scoped image.
if(head)head.src=new URL('../animation-atomic-v471/player-head.png',document.baseURI).href;

export function drawHead(ctx,x,y,r,angle=0,mirror=false,faceScale=1,angleFactor=.45){
 // The approved character has one face image. Mirror it for left/right turns;
 // a synthetic rear view changes its silhouette and apparent head size.
 ctx.save();ctx.translate(x,y);ctx.rotate(angle*angleFactor);ctx.scale(mirror?-faceScale:faceScale,1);
 const size=2*HEAD_RADIUS*r;
 if(head?.complete&&head.naturalWidth)ctx.drawImage(head,-size/2,-size/2,size,size);
 else{ctx.fillStyle='#f1c9a5';ctx.beginPath();ctx.arc(0,0,HEAD_RADIUS*r,0,Math.PI*2);ctx.fill();}
 ctx.restore();
}

export function drawTorsoAndHead(ctx,{pivot,r=FIGURE_RADIUS,lean=0,shiftX=0,headShiftX=0,color='#1e6fff',num='9',mirror=false,width=TORSO_WIDTH,faceScale=1,bodyFacing=null,headAngleFactor=.45,keeperHands=null,keeperMotion=null}){
 const theta=lean*Math.PI/180,torsoHeight=TORSO_HEIGHT*r;
 if(keeperHands)drawKeeperArms(ctx,{x:pivot.x+shiftX,y:pivot.y},r,theta,color,keeperHands,keeperMotion,'#f5d5b4');
 ctx.save();ctx.translate(pivot.x+shiftX,pivot.y);ctx.rotate(theta);
 ctx.fillStyle=color;ctx.fillRect(-width*r/2,-torsoHeight,width*r,torsoHeight);
 // The shirt side turns with the torso. Do not rotate the upright character
 // into the pitch or shrink the whole figure while changing left/right.
 const body=Number.isFinite(bodyFacing)&&Math.abs(bodyFacing)>.08?Math.sign(bodyFacing):(mirror?-1:1);
 ctx.fillStyle='rgba(0,0,0,.16)';ctx.fillRect(body<0?-width*r/2:width*r/2-width*r*.16,-torsoHeight,width*r*.16,torsoHeight);
 ctx.fillStyle='#fff';ctx.textAlign='center';ctx.font=`bold ${NUMBER_SCALE*r}px system-ui`;ctx.fillText(String(num),0,-.73*r);ctx.restore();
 // The head and body use one pivot and one angle, so they cannot drift apart.
 const offset=(TORSO_HEIGHT+HEAD_GAP*HEAD_RADIUS)*r;
 drawHead(ctx,pivot.x+shiftX+Math.sin(theta)*offset+headShiftX+body*r*.18,pivot.y-Math.cos(theta)*offset,r,theta,body<0,faceScale,headAngleFactor);
}
